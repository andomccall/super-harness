// node test.mjs [lang...]   Opens site/ in headless Google Chrome and checks every language. Exit 1 on a failure.
// Set CHROME to use another Chrome binary, SHOTS=<folder> to save a screenshot of each language.
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
const here = import.meta.dirname, site = path.join(here, 'site');
const langs = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(JSON.parse(fs.readFileSync(path.join(here, 'langs.json'))));
const srv = http.createServer((q, r) => {
  const f = path.join(site, path.normalize(new URL(q.url, 'http://x').pathname));
  if (!f.startsWith(site) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404).end(); return; }
  r.writeHead(200, {'content-type': 'text/html; charset=utf-8'}).end(fs.readFileSync(f));
});
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${srv.address().port}/index.html`;
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'book-test-'));
const chrome = spawn(process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + prof, '--no-first-run', 'about:blank'], {stdio: 'ignore'});
chrome.on('error', e => { console.error('Chrome did not start: ' + e.message); process.exit(1); });
// The plugin's own lock reads what people paste. A prompt that installs the plugin must not switch the lock on: /kickoff still has files to write.
const lock = await import('../plugins/super-harness/hooks/lock.ts').catch(() => null);
if (!lock) console.log("skip: this Node can't read lock.ts, so the prompts weren't tried on the lock");
const wait = ms => new Promise(r => setTimeout(r, ms));
let fails = 0;
const ok = (name, good, detail = '') => { if (!good) fails++; console.log((good ? 'ok   ' : 'FAIL ') + name + (good ? '' : ' ' + JSON.stringify(detail))); };
try {
  let tab;
  for (let i = 0; i < 60 && !tab; i++) {
    await wait(250);
    try { const port = fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0]; tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x => x.type === 'page'); } catch {}
  }
  if (!tab) throw new Error('Chrome did not open a tab');
  const ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let n = 0; const pending = {}, errors = [];
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) pending[d.id](d); else if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text); };
  const send = (method, params = {}) => new Promise(r => { pending[++n] = r; ws.send(JSON.stringify({id: n, method, params})); });
  const ev = async e => { const r = await send('Runtime.evaluate', {expression: e, awaitPromise: true, returnByValue: true}); if (r.error || r.result.exceptionDetails) throw new Error(JSON.stringify(r.error || r.result.exceptionDetails)); return r.result.result.value; };
  await send('Runtime.enable'); await send('Page.enable');
  const size = (w, h) => send('Emulation.setDeviceMetricsOverride', {width: w, height: h, deviceScaleFactor: 1, mobile: w < 500});
  const until = async (e, what) => { for (let i = 0; i < 100; i++) { try { if (await ev(e)) return; } catch {} await wait(80); } throw new Error('timed out: ' + what); };
  const shown = l => `!!document.querySelector('[data-lang="${l}"]:not([hidden])')&&langpick.value==='${l}'`;
  const open = async (hash, l) => { await send('Page.navigate', {url: 'about:blank'}); await send('Page.navigate', {url: base + hash}); await until(`document.readyState==='complete'&&${shown(l)}`, hash + ' in ' + l); };
  const pick = async l => { await ev(`langpick.value='${l}';langpick.dispatchEvent(new Event('change'));1`); await until(shown(l), 'picking ' + l); };
  const spy = () => ev(`window.__c=[];navigator.clipboard.writeText=async t=>{__c.push(t)};1`);
  const view = `document.querySelector('[data-lang]:not([hidden]) [data-v]:not([hidden])').dataset.v`;
  const copies = l => ev(`(async()=>{const o={};for(const x of document.querySelectorAll('[data-lang="${l}"] button.copy')){__c.length=0;x.click();await new Promise(r=>setTimeout(r,30));o[x.id.replace(/^${l}-/,'')]=(__c[0]||'').length}return o})()`);
  const pluginFirst = async l => { const r = await ev(`(async()=>{const out=[];const has=async id=>{__c.length=0;document.getElementById('${l === 'en' ? '' : l + '-'}'+id).click();await new Promise(r=>setTimeout(r,30));return __c[0]||''};
    for(const k of ['sh1','sh2','sh3','uh']){for(const b of ['apply','rerun']){const t=await has(b+'-'+k);if(!t.includes('claude plugin install super-harness@super-harness')||t.length>4000)return false;out.push(t)}
      const t=await has('text-'+k);if(t.includes('claude plugin install super-harness@super-harness')&&k!=='uh'||t.length<10000)return false}return out})()`);
    return !!r && r.every(t => !lock?.commandIn(t)); };
  await size(1280, 1000); await open('#uh', 'en'); await spy();
  const en = await copies('en'), names = Object.keys(en).sort().join();
  ok('en copy buttons ' + Object.keys(en).length, Object.values(en).every(x => x > 0), en);
  ok('en plugin first', await pluginFirst('en'));
  for (const l of langs) {
    await size(1280, 1000); await open('#uh', 'en'); await spy(); await pick(l);
    const c = await copies(l);
    ok(l + ' copy buttons', Object.keys(c).sort().join() === names && Object.values(c).every(x => x > 0), c);
    ok(l + ' plugin first', await pluginFirst(l), 'Apply and Re-run install the plugin, stay short and leave the lock off; Copy text only carries the play');
    const r = await ev(`(()=>{const b=document.querySelector('[data-lang="${l}"]');
      const dead=[...b.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href').slice(1)).filter(h=>!document.getElementById(h)&&!b.querySelector('[data-v="'+h.replace(/^${l}-/,'')+'"]'));
      const ids=[...document.querySelectorAll('[id]')].map(e=>e.id),dup=ids.filter((x,i)=>ids.indexOf(x)!==i);
      const vs=[...b.querySelectorAll('[data-v]')],was=vs.map(v=>v.hidden),bad=[];vs.forEach(v=>v.hidden=false);
      b.querySelectorAll('svg').forEach((s,si)=>{const W=s.viewBox.baseVal.width,T=[...s.querySelectorAll('text')].map(t=>({t:t.textContent,b:t.getBBox()}));
        T.forEach((a,i)=>{if(a.b.x<-1.5||a.b.x+a.b.width>W+0.5)bad.push('diagram '+si+' off the edge: '+a.t);
          T.slice(i+1).forEach(c=>{const x=Math.min(a.b.x+a.b.width,c.b.x+c.b.width)-Math.max(a.b.x,c.b.x),y=Math.min(a.b.y+a.b.height,c.b.y+c.b.height)-Math.max(a.b.y,c.b.y);if(x>1&&y>3)bad.push('diagram '+si+' overlap: '+a.t+' / '+c.t)})})});
      vs.forEach((v,i)=>v.hidden=was[i]);return {dead,dup,bad}})()`);
    ok(l + ' links', !r.dead.length, r.dead); ok(l + ' ids', !r.dup.length, r.dup); ok(l + ' diagram labels', !r.bad.length, r.bad);
    if (process.env.SHOTS) { fs.mkdirSync(process.env.SHOTS, {recursive: true}); await ev('scrollTo(0,0)'); fs.writeFileSync(path.join(process.env.SHOTS, l + '.png'), Buffer.from((await send('Page.captureScreenshot', {format: 'png'})).result.data, 'base64')); }
    await size(375, 812);
    const wide = await ev(`(()=>{const o={},vs=[...document.querySelectorAll('[data-lang="${l}"] [data-v]')];for(const v of vs){vs.forEach(x=>x.hidden=x!==v);const w=document.documentElement.scrollWidth;if(w>375)o[v.dataset.v]=w}return o})()`);
    ok(l + ' phone width', !Object.keys(wide).length, wide);
  }
  // the Training tab: opened by its link, every answer folded until clicked, no sideways scroll on a phone
  for (const l of ['en', ...langs]) {
    const px = l === 'en' ? '' : l + '-', box = `document.querySelector('[data-lang="${l}"] [data-v="training"]')`;
    await size(360, 800); await open('#' + px + 'training', l);
    const r = await ev(`(async()=>{const b=${box},A=[...b.querySelectorAll('details')],t=()=>new Promise(r=>setTimeout(r,60)),wide=()=>document.documentElement.scrollWidth>360||[...b.querySelectorAll('table')].some(x=>x.scrollWidth>x.clientWidth+1||x.getBoundingClientRect().right>360);
      const o={shown:!b.hidden,lessons:b.querySelectorAll('span[id^="${px}tr"]').length,answers:A.length,folded:A.every(d=>!d.open&&!d.querySelector('pre').checkVisibility()),wide:wide()};
      const s=A[0].querySelector('summary');s.click();await t();o.opens=A[0].open&&A[0].querySelector('pre').checkVisibility();s.click();await t();o.closes=!A[0].open;
      A.forEach(d=>d.open=true);await t();o.wideOpen=wide();A.forEach(d=>d.open=false);return o})()`);
    ok(l + ' training tab', r.shown && r.lessons === 11 && r.answers === 9 && r.folded && r.opens && r.closes && !r.wide && !r.wideOpen, r);
  }
  const l = langs[0]; await size(1280, 1000);
  await open(`#${l}-ch3`, l); ok('deep link into ' + l, await ev('scrollY>0'));
  await open('', l); ok('language remembered', true);
  await open('#uh', 'en');
  await ev(`window.__f=fetch;window.fetch=()=>Promise.reject(new Error('test'));langpick.value='${l}';langpick.dispatchEvent(new Event('change'));1`);
  await until(`langmsg.textContent.includes("didn't load")`, 'load failure message'); ok('failed load falls back to English', await ev(shown('en')));
  await ev('window.fetch=__f;1'); await pick(l); ok('retry loads', await ev(view) !== null);
  ok('no script errors', !errors.length, errors);
} catch (e) { fails++; console.log('FAIL ' + e.message); }
finally {
  chrome.kill(); srv.close(); srv.closeAllConnections(); await wait(500);
  fs.rmSync(prof, {recursive: true, force: true, maxRetries: 5, retryDelay: 200});
}
console.log(fails ? fails + ' FAILED' : 'all passed'); process.exit(fails ? 1 : 0);
