#!/usr/bin/env python3
"""
Build discovery deliverables from an engagement JSON.

Usage:
  python3 build.py <engagement.json>          # builds the verdict report
  python3 build.py --explainer <out.html>     # builds the page that explains discovery

Engagement JSON shape:
{
  "client": "Acme Plumbing",
  "slug": "acme-plumbing",            # optional; derived from client if absent
  "date": "August 2026",
  "crm": "ServiceTitan",
  "summary": "One or two sentences framing the findings.",
  "total": 18,                         # optional; defaults to keep+clutter+cut count
  "keep":    [{"feat": "...", "why": "...", "signal": "..."}, ...],
  "clutter": [{"feat": "...", "why": "...", "signal": "..."}, ...],
  "deductive": [{"feat": "...", "why": "...", "signal": "..."}, ...],  # or "cut" (old name)
  "reco":    [{"title": "...", "desc": "..."}, ...],
  "next":    "One line on the next move.",
  "out":     "path/to/output.html"     # optional; defaults beside the json
}
Output HTML is plain black and white and is ready to publish as an Artifact.
"""
import json, sys, re, os

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.environ.get("SH_FONTS_CSS", "")  # optional @font-face CSS for your brand
REPORT_TPL = os.path.join(HERE, "assets", "verdict-report-template.html")
PITCH_TPL  = os.path.join(HERE, "assets", "protocol-pitch.html")


def inject_fonts(html):
    fonts = ""
    if FONTS and os.path.exists(FONTS):
        with open(FONTS) as f:
            fonts = f.read()
    if "/*FONTS_HERE*/" not in html:
        return html  # black and white templates use system fonts and carry no marker
    return html.replace("/*FONTS_HERE*/", fonts, 1)


def esc(s):
    return (str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))


def row(item, cls):
    sig = item.get("signal", "").strip()
    sig_html = f'<span class="sig">Signal: {esc(sig)}</span>' if sig else ""
    return (f'<div class="row {cls}">'
            f'<p class="feat">{esc(item.get("feat",""))}</p>'
            f'<p class="why">{esc(item.get("why",""))}</p>'
            f'{sig_html}</div>')


def reco_row(item):
    return f'<li><b>{esc(item.get("title",""))}.</b> {esc(item.get("desc",""))}</li>'


def slugify(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def build_report(path):
    with open(path) as f:
        d = json.load(f)
    with open(REPORT_TPL) as f:
        tpl = f.read()

    keep, clutter = d.get("keep", []), d.get("clutter", [])
    cut = d.get("deductive") or d.get("cut", [])  # "deductive" is the bucket name; "cut" kept for old files
    reco = d.get("reco", [])
    total = d.get("total", len(keep) + len(clutter) + len(cut))

    def rows(items, cls, empty):
        return "\n".join(row(i, cls) for i in items) if items else \
            f'<div class="row {cls}"><p class="why">{empty}</p></div>'

    repl = {
        "{{CLIENT}}": esc(d.get("client", "Client")),
        "{{DATE}}": esc(d.get("date", "")),
        "{{CRM}}": esc(d.get("crm", "")),
        "{{SUMMARY}}": esc(d.get("summary", "")),
        "{{TOTAL}}": str(total),
        "{{KEEP_COUNT}}": str(len(keep)),
        "{{CLUTTER_COUNT}}": str(len(clutter)),
        "{{CUT_COUNT}}": str(len(cut)),
        "{{KEEP_ROWS}}": rows(keep, "keep", "None recorded yet."),
        "{{CLUTTER_ROWS}}": rows(clutter, "clutter", "None recorded yet."),
        "{{CUT_ROWS}}": rows(cut, "cut", "None recorded yet."),
        "{{RECO_ROWS}}": "\n".join(reco_row(r) for r in reco) or "<li>None yet.</li>",
        "{{NEXT}}": esc(d.get("next", "We turn this verdict into the build spec and scope the work.")),
    }
    html = tpl
    for k, v in repl.items():
        html = html.replace(k, v)
    html = inject_fonts(html)

    out = d.get("out")
    if out and not os.path.isabs(out):
        # a relative "out" is read from the JSON's folder, so the build runs from anywhere
        out = os.path.join(os.path.dirname(os.path.abspath(path)), out)
    if not out:
        slug = d.get("slug") or slugify(d.get("client", "client"))
        out = os.path.join(os.path.dirname(os.path.abspath(path)), f"{slug}-verdict.html")
    with open(out, "w") as f:
        f.write(html)
    print(out)


def build_pitch(out):
    with open(PITCH_TPL) as f:
        html = inject_fonts(f.read())
    with open(out, "w") as f:
        f.write(html)
    print(out)


if __name__ == "__main__":
    args = sys.argv[1:]
    if not args:
        raise SystemExit(__doc__)
    if args[0] in ("--explainer", "--pitch"):  # --pitch is the old name
        build_pitch(args[1] if len(args) > 1 else "protocol-pitch.html")
    else:
        build_report(args[0])
