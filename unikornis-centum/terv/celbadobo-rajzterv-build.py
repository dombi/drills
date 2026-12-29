#!/usr/bin/env python3
"""celbadobo-rajzterv-build.py — a Célbadobó rajzterve (a 16 tárgy).

A rajz: celbadobo-rajz.js (CB) + celbadobo-targyak.js (CBT, nappal) + celbadobo-este.js (CBE, este) + celbadobo-kint.js (CBK, kívülről, kapu, méhecske) + celbadobo-sarkany.js (CBS, a dobó pózok); a kissárkány: sarkany-varazsalak-rajz.js;
az unikornis: a Képcsarnok stílusmintájából. Használat:  python terv/celbadobo-rajzterv-build.py   →   terv/ és Matekos/ celbadobo-rajzterv.html
Biztonság: csak rajzol, nem tölti be a játékot, nem ment, nem szól."""
import base64, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(os.path.dirname(HERE), "src")   # a rajz (CB, CBT, CBK) a játékban él: src/celbadobo-*.js
rd = lambda n: open(os.path.join(HERE if os.path.exists(os.path.join(HERE, n)) else SRC, n), encoding="utf-8").read()


def unikornis():
    s = rd("kastely-kepcsarnok-stilusminta.html"); i = s.index('<g id="u1"'); d = 0
    for m in re.finditer(r"<g\b|</g>", s[i:]):
        d += -1 if m.group() == "</g>" else 1
        if d == 0: return s[i:i + m.end()]


h = rd("celbadobo-rajzterv.sablon.html")
for hol, mi in (("/*__MOZGAS__*/", "celbadobo-mozgas.css"), ("/*__SARKANY__*/", "sarkany-varazsalak-rajz.js"), ("/*__CB__*/", "celbadobo-rajz.js"), ("/*__CBT__*/", "celbadobo-targyak.js"), ("/*__CBE__*/", "celbadobo-este.js"), ("/*__KINT__*/", "celbadobo-kint.js"), ("/*__CBS__*/", "celbadobo-sarkany.js")):
    assert h.count(hol) == 1, hol
    h = h.replace(hol, rd(mi))
assert h.count("__UNI__") == 1
h = h.replace("__UNI__", unikornis())
assert h.count("__TER__") == 1   # a Nagyfa tér mostani képe (kepek/ter/, a jobb oldali telek köde nélkül)
h = h.replace("__TER__", "data:image/webp;base64," + base64.b64encode(open(os.path.join(HERE, "celbadobo-ter.webp"), "rb").read()).decode())
for hova in (HERE, os.path.join(os.path.expanduser("~"), "Matekos")):
    open(os.path.join(hova, "celbadobo-rajzterv.html"), "w", encoding="utf-8", newline="\n").write(h)
print("kesz:", len(h))
