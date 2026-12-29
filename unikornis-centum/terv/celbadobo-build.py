#!/usr/bin/env python3
"""celbadobo-build.py — a Célbadobó stílusmintája (a mini liget látképe és a tábla).

A rajz: terv/celbadobo-rajz.js (CB); a kissárkány: terv/sarkany-varazsalak-rajz.js; az unikornis: a Képcsarnok stílusmintájából (a játék varázsalakja).
Használat:  python terv/celbadobo-build.py   →   terv/ és Matekos/ celbadobo-stilusminta.html
Biztonság: csak rajzol, nem tölti be a játékot, nem ment, nem szól."""
import os, re, base64

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(os.path.dirname(HERE), "src")   # a rajz (CB, CBT, CBK) a játékban él: src/celbadobo-*.js
rd = lambda n: open(os.path.join(HERE if os.path.exists(os.path.join(HERE, n)) else SRC, n), encoding="utf-8").read()


def unikornis():
    s = rd("kastely-kepcsarnok-stilusminta.html"); i = s.index('<g id="u1"'); d = 0
    for m in re.finditer(r"<g\b|</g>", s[i:]):
        d += -1 if m.group() == "</g>" else 1
        if d == 0: return s[i:i + m.end()]


kep = base64.b64encode(open(os.path.join(HERE, "celbadobo-csarnok-minta.jpg"), "rb").read()).decode()
h = rd("celbadobo-stilusminta.sablon.html")
for hol, mi in (("/*__SARKANY__*/", rd("sarkany-varazsalak-rajz.js")), ("/*__CB__*/", rd("celbadobo-rajz.js")), ("__UNI__", unikornis()), ("__CSARNOK__", "data:image/jpeg;base64," + kep)):
    assert h.count(hol) == 1, hol
    h = h.replace(hol, mi)
for hova in (HERE, os.path.join(os.path.expanduser("~"), "Matekos")):
    open(os.path.join(hova, "celbadobo-stilusminta.html"), "w", encoding="utf-8", newline="\n").write(h)
print("kesz:", len(h))
