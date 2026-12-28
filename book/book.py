#!/usr/bin/env python3
"""The Super Harness Book: keep every language in step with the English page. See README.md.

  book.py status          what each language is missing
  book.py todo [lang...]  write work/<lang>.txt, only the lines that changed
  book.py take <lang>...  check work/<lang>.txt and save it into translations/
  book.py build           make site/ (index.html and lang/*.html), ready to test and publish
"""
import difflib, hashlib, html, json, os, re, sys, unicodedata
import cols

os.chdir(os.path.dirname(os.path.abspath(__file__)))
LANGS = json.load(open('langs.json', encoding='utf8'))
PAGE = open('index.html', encoding='utf8').read()
MAIN = PAGE[PAGE.rindex('<script>') + 8:PAGE.rindex('</script>')]
EN = PAGE[PAGE.index('<div data-lang="en"'):PAGE.rindex('<script>')]
SCR = re.compile(r'<script>(.*?)</script>', re.S)
PRE = re.compile(r'(<pre[^>]*>)(.*?)(</pre>)', re.S)
TAG = re.compile(r'<[^>]+>')
PROMPTS = 'APPLY AUDIT RERUN APPLY_SH2 APPLY_SH3 APPLY_UH AUDIT_ANY PLUG_SH1 PLUG_SH2 PLUG_SH3 PLUG_UH'.split()
# Status messages in the English page's own inline scripts. The loader reads them by position.
UI = ["Copied. Paste it into Claude Code on the machine to check.", "Copy failed. Copy this into Claude Code:",
      "Copied. Paste it into Claude Code.", "Copy this and paste it into Claude Code:",
      "Copied. Paste it into your agent.", "Copy this and paste it into your agent:",
      "Copy failed. Select the text on this page and copy it.", "Copied. Paste it into Claude Code on the mini.",
      "Copied. Paste it into Claude Code on your laptop.", "Copied. Paste it into your agent or your notes."]
NAMES = set("scout critic ledger design marketer operator goals build db review compliance observer uh recap objective "
            "discovery directions verb-sweep deck build-hub speed-test funnel-sheet omi-score observe kickoff hygiene "
            "sh-propose sh-sync crm-setup".split())
WORDS = {'design', 'build', 'review', 'objective', 'discovery', 'directions', 'goals', 'uh'}


def die(m): sys.exit('STOP: ' + m)
def key(t): return hashlib.sha1(t.encode()).hexdigest()[:12]
def needs(t): return bool(re.search(r'[A-Za-z]{2}', TAG.sub('', html.unescape(t))))


# ---------- the English page as a list of strings ----------
def tok(line):
    "tags become {1} {2}, so a translator can move words round them"
    tags = []
    def f(m): tags.append(m.group(0)); return '{%d}' % len(tags)
    return TAG.sub(f, line), tags

def untok(t, tags):
    for i, g in enumerate(tags, 1): t = t.replace('{%d}' % i, g)
    return t

def walk(src, fn):
    "calls fn(text, kind) on every string and rebuilds src from what it returns"
    out = []; pos = 0
    def nonpre(s):
        def attr(m):
            v = m.group(2); return m.group(1) + (fn(v, 'attr') if needs(v) else v) + '"'
        res = []; insvg = False
        for p in re.split(r'(<[^>]+>)', s):
            if p.startswith('<'):
                if p.startswith('<svg'): insvg = True
                if p.startswith('</svg'): insvg = False
                res.append(re.sub(r'(\b(?:aria-label|title|alt)=")([^"]*)"', attr, p))
            else:
                c = p.strip()
                if c and needs(c):
                    a = p.index(c); res.append(p[:a] + fn(c, 'svg' if insvg else 'text') + p[a + len(c):])
                else: res.append(p)
        return ''.join(res)
    for m in PRE.finditer(src):
        out.append(nonpre(src[pos:m.start()]))
        if 'class="w"' in m.group(1):  # wrapped prose: one string per line
            ls = []
            for l in m.group(2).split('\n'):
                ind = l[:len(l) - len(l.lstrip())]; b = l[len(ind):]
                if not needs(b): ls.append(l); continue
                t, tags = tok(b); ls.append(ind + untok(fn(t, 'line'), tags))
            out.append(nonpre(m.group(1)) + '\n'.join(ls) + m.group(3))
        else:  # column-aligned: one string for the whole block
            out.append(m.group(1) + fn(m.group(2), 'block') + m.group(3))
        pos = m.end()
    out.append(nonpre(src[pos:])); return ''.join(out)

def prompts():
    P = {}
    # the inline scripts are found by the button they wire, not by their order on the page
    for name, btn in (('hygiene', 'hygiene-run'), ('install', 'install-plugin'), ('starter', 'l1-starter')):
        hit = [s for s in SCR.findall(EN) if '"%s"' % btn in s or "'%s'" % btn in s]
        if len(hit) != 1: die('expected one inline script for the button %s, found %d' % (btn, len(hit)))
        P[name] = json.loads(re.search(r'var t=(?:window\.\w+=)?("(?:[^"\\]|\\.)*")', hit[0]).group(1))
    for k in PROMPTS:
        m = re.search(r'^const ' + k + r'=`(.*?)`', MAIN, re.S | re.M)
        if not m: die('prompt %s is gone from index.html' % k)
        P[k] = m.group(1)
    return P

def keep(t, k):
    "names, codes and file names that stay English"
    x = t.replace('&lt;', '<').replace('&gt;', '>').strip()
    if k not in ('attr', 'text'): return bool(re.fullmatch(r'mh\d', x))
    ps = re.split(r'\s*[,·]\s*', x)
    def ok(p):
        return bool(re.fullmatch(r'[\w<>./-]+\.(md|json|m4a|html|py|sh)|(SH\d |UH)?(mh)?\d[\d.]*\w?|SH\d mh[\d.]+\w?'
                                 r'|/?[a-z-]+:[a-z-]+|/[a-z-]+', p)) or (p in NAMES and (p not in WORDS or len(ps) > 1))
    return all(ok(p) for p in ps)

BODY = re.sub(r'<style.*?</style>', '', SCR.sub('', EN), flags=re.S)
P = prompts()

def strings():
    "{key: [kind, english]} in page order, only what gets translated"
    S = {}; seen = {}
    def add(t, k):
        if t not in seen: seen[t] = k
        return t
    if walk(BODY, add) != BODY: die('the page did not rebuild from its own strings')
    for v in P.values():
        for l in v.split('\n'):
            if needs(l): add(l.strip(), 'prompt')
    for u in UI:
        if u not in PAGE: die('status message changed in index.html, update UI in book.py: ' + u)
        add(u, 'ui')
    for t, k in seen.items():
        if not keep(t, k): S[key(t)] = [k, t]
    if len(S) != sum(not keep(t, k) for t, k in seen.items()): die('two strings share a key')
    return S

S = strings()


# ---------- translations ----------
def dump(p, d):  # one entry per line, so a git diff shows the lines that changed
    with open(p, 'w', encoding='utf8') as f:
        f.write('{\n' + ',\n'.join(json.dumps(k) + ': ' + json.dumps(v, ensure_ascii=False) for k, v in d.items()) + '\n}\n')

def load(l):
    p = f'translations/{l}.json'
    return json.load(open(p, encoding='utf8')) if os.path.exists(p) else {}

def codes(t):
    c = re.findall(r'\{\d+\}|`[^`]+`|https?://[^\s<)"]+|(?<![A-Za-z])mh\d(?:\.\d\w*)?|UH\d(?:\.\d\w*)?|SH\d'
                   r'|\b[\w-]+\.(?:md|json|sh|env|py|m4a)\b|&\w+;', t, re.A)
    return sorted(x.rstrip('.,;:') for x in c)

def nums(t):
    return sorted(re.sub(r'\D', '', x) for x in re.findall(r'\d[\d.,\u00a0\u202f ]*\d|\d', re.sub(r'`[^`]*`', '', t)))

def width(t):
    return sum(2 if unicodedata.east_asian_width(c) in 'WF' else 0 if unicodedata.combining(c) else 1 for c in t)

def check(l, d, warn=False):
    "errors in the entries of d; prints them"
    e = 0
    for i, t in d.items():
        if i not in S or t == '=': continue
        k, s = S[i]; E = []; W = []
        if not t.strip(): E.append('empty')
        if '\n' in t and k != 'block': E.append('line break added')
        if k == 'block' and t.count('\n') != s.count('\n'): E.append('block line count')
        a, b = codes(s), codes(t)
        if a != b: E.append('codes: missing %s extra %s' % ([x for x in a if a.count(x) > b.count(x)], [x for x in b if b.count(x) > a.count(x)]))
        if re.search('[\u2013\u2014]', t): E.append('em or en dash')
        if '<' in t and '<' not in s: E.append('raw <')
        if k == 'attr' and '"' in t: E.append('raw " in an attribute, use &quot;')
        if nums(s) != nums(t): W.append('numbers %s vs %s' % ([x for x in nums(s) if x not in nums(t)], [x for x in nums(t) if x not in nums(s)]))
        if k == 'svg' and width(t) > max(width(s) * 1.5, width(s) + 6): W.append('label long, %d vs %d' % (width(t), width(s)))
        if t == s and k in ('line', 'prompt') and len(s) > 60: W.append('identical to the English')
        e += bool(E)
        if E: print(f'ERR  {l} #{i} {"; ".join(E)} | {t[:90]}')
        elif W and warn: print(f'warn {l} #{i} {"; ".join(W)} | {t[:90]}')
    return e

def missing(d): return [i for i in S if i not in d]

def status():
    old = json.load(open('strings.json', encoding='utf8'))
    print('English: %d strings, %d new or changed since the last build, %d gone' % (len(S), len([i for i in S if i not in old]), len([i for i in old if i not in S])))
    for l in LANGS:
        d = load(l); print(l, '%d missing' % len(missing(d)) if missing(d) else 'complete', '| %d errors' % check(l, d))

def todo(ls):
    old = json.load(open('strings.json', encoding='utf8')); gone = {v[1]: i for i, v in old.items() if i not in S}
    os.makedirs('work', exist_ok=True)
    near = {}
    for l in ls:
        d = load(l); m = missing(d); p = f'work/{l}.txt'
        if not m: print(l, 'nothing to do'); continue
        if os.path.exists(p): print(l, 'SKIPPED:', p, 'is already there; take it or delete it first'); continue
        with open(p, 'w', encoding='utf8') as f:
            f.write(f'Language: {LANGS[l]["name"]} ({l}). Rules: BRIEF.md. Write each translation after its ">>> " line.\n')
            for i in m:
                k, t = S[i]
                if i not in near: near[i] = (difflib.get_close_matches(t, gone, 1, 0.6) or [None])[0]
                f.write(f'\n#{i} [{k}]\n')
                if near[i] and gone[near[i]] in d:
                    f.write(f'WAS EN: {near[i]}\nWAS {l}: {d[gone[near[i]]]}\n')
                f.write(f'EN: {t}\n>>> \n')
        print(l, len(m), 'to translate:', p)

def take(ls):
    bad = 0
    for l in ls:
        d = load(l); new = {}; p = f'work/{l}.txt'
        for part in re.split(r'(?m)^#(?=[0-9a-f]{12} \[\w+\]$)', open(p, encoding='utf8').read())[1:]:
            i = part[:12]; t = part.split('\n>>>', 1)[1].strip('\n') if '\n>>>' in part else ''
            t = t[1:] if t.startswith(' ') else t
            if i in new: die(f'{p} has #{i} twice')
            if i not in S: print(l, f'#{i} is not on the page any more, skipped'); continue
            if t.strip(): new[i] = t if S[i][0] == 'block' else t.strip()
        e = check(l, new, warn=True)
        if e: bad += e; print(l, 'NOT saved,', e, 'errors'); continue
        d.update(new); dump(f'translations/{l}.json', {**{i: d[i] for i in S if i in d}, **{i: v for i, v in d.items() if i not in S}})
        print(l, 'saved', len(new), '|', len(missing(d)), 'still missing')
    if bad: sys.exit(1)

# ---------- pages ----------
def page(l, d):
    T = {S[i][1]: (S[i][1] if d[i] == '=' else d[i]) for i in S}
    pre = l + '-'; ans = LANGS[l]['answer']
    # a table's skill name stays English even when a diagram label with the same word is translated
    tr = lambda t, k: t if k in ('attr', 'text') and t in NAMES else T.get(t, t)
    fn = tr
    if l in ('zh', 'ja', 'ko', 'hi'):  # these fonts aren't exactly 1 or 2 cells wide: pin each column
        fn = lambda t, k=None: cols.pin(T.get(t, t), 4 if l == 'hi' else 2) if k == 'block' else tr(t, k)
    b = walk(BODY, fn)
    def tag(m):
        g = re.sub(r'(\s(?:id|aria-controls)=")', r'\g<1>' + pre, m.group(0))
        g = re.sub(r'(\shref="#)', r'\g<1>' + pre, g)
        return re.sub(r'url\(#', 'url(#' + pre, g)
    b = TAG.sub(tag, b).replace('<div data-lang="en" lang="en">', f'<div data-lang="{l}" lang="{l}">', 1).rstrip()
    for i in ('setupprompt', 'setupwinprompt', 'ra-mini', 'ra-laptop'):  # every copied prompt ends with "answer in my language"
        b, n = re.subn(r'(<pre[^>]*id="' + pre + i + r'"[^>]*>)(.*?)(</pre>)', lambda m: m[1] + m[2].rstrip() + '\n\n' + ans + m[3], b, flags=re.S)
        if n != 1: die(f'{l}: prompt {i} found {n} times')
    J = {'ans': ans, 'ui': [T.get(u, u) for u in UI]}
    for k, v in P.items():
        t = '\n'.join(x[:len(x) - len(x.lstrip())] + T.get(x.strip(), x.strip()) for x in v.split('\n')).rstrip() + '\n' + ans
        J[k] = t + '\n\n' if k.isupper() else t
    def tags(s):
        s = re.sub(r'<span style="display:inline-block;width:-?\d+ch">(.*?)</span>', r'\1', s, flags=re.S)
        return sorted(re.sub(r'\s(?:aria-label|title|alt)="[^"]*"', '', x).replace('#' + pre, '#').replace('="' + pre, '="') for x in TAG.findall(s) if 'data-lang=' not in x)
    if tags(BODY) != tags(b): die(f'{l}: tags differ from the English page')
    js = json.dumps(J, ensure_ascii=False).replace('<', '\\u003c')
    return b + f'\n<script type="application/json" data-strings="{l}">{js}</script>\n'

def build():
    D = {l: load(l) for l in LANGS}
    short = [f'{l} ({len(missing(d))})' for l, d in D.items() if missing(d)]
    if short: die('lines still to translate: ' + ', '.join(short) + '. Run todo.')
    if sum(check(l, d) for l, d in D.items()): die('fix the errors above')
    for l in LANGS:
        if f'value="{l}"' not in PAGE: die(l + ' is not in the language picker')
    pages = {l: page(l, d) for l, d in D.items()}
    os.makedirs('site/lang', exist_ok=True)
    open('site/index.html', 'w', encoding='utf8').write(PAGE)
    for l, h in pages.items(): open(f'site/lang/{l}.html', 'w', encoding='utf8').write(h)
    for l, d in D.items(): dump(f'translations/{l}.json', {i: d[i] for i in S})  # drops lines the page no longer has
    dump('strings.json', S)
    print('built site/index.html and', len(pages), 'languages,', len(S), 'strings each')

if __name__ == '__main__':
    a = sys.argv[1:] or ['help']; c, ls = a[0], a[1:]
    if [l for l in ls if l not in LANGS]: die('unknown language: ' + ' '.join(l for l in ls if l not in LANGS))
    if c == 'status': status()
    elif c == 'todo': todo(ls or list(LANGS))
    elif c == 'take' and ls: take(ls)
    elif c == 'build': build()
    else: sys.exit(__doc__)
