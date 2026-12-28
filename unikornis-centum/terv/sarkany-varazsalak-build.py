#!/usr/bin/env python3
"""sarkany-varazsalak-build.py — a kissárkány új alakja: rajzterv, két lap (rajzterv = színek és tárgyak, pozok = nézetek és pózok).

A prototípus a terv/sarkany-varazsalak-rajz.js-ben van, onnan kerül át a kódkörben a src/-be.

Használat:  python terv/sarkany-varazsalak-build.py
Kimenet:    terv/ és Matekos/ sarkany-varazsalak-rajzterv.html, sarkany-varazsalak-pozok.html
Biztonság: csak rajzol — nem tölti be a játékot, nem ment, nem szól.
"""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
rd = lambda n: open(os.path.join(HERE, n), encoding="utf-8").read()
for lap in ("rajzterv", "pozok"):
    h = rd("sarkany-varazsalak-%s.sablon.html" % lap).replace("/*__SARKANY__*/", rd("sarkany-varazsalak-rajz.js"))
    for hova in (HERE, os.path.join(os.path.expanduser("~"), "Matekos")):
        open(os.path.join(hova, "sarkany-varazsalak-%s.html" % lap), "w", encoding="utf-8", newline="\n").write(h)
    print("kesz:", lap, len(h))
