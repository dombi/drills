#!/usr/bin/env python3
"""sarkany-varazsalak-build.py — a kissárkány új alakja: rajzterv, három lap (rajzterv = színek és tárgyak, pozok = nézetek és pózok, ruhak = tárgyak és régi ruhák minden nézetben).

A prototípus a terv/sarkany-varazsalak-rajz.js-ben (sárkány + hat tárgy) és a -ruhak.js-ben (pózrajzok + nyolc régi ruha) van, onnan kerül át a kódkörben a src/-be.

Használat:  python terv/sarkany-varazsalak-build.py
Kimenet:    terv/ és Matekos/ sarkany-varazsalak-rajzterv.html, -pozok.html, -ruhak.html
Biztonság: csak rajzol — nem tölti be a játékot, nem ment, nem szól.
"""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
rd = lambda n: open(os.path.join(HERE, n), encoding="utf-8").read()
rajz = rd("sarkany-varazsalak-rajz.js") + rd("sarkany-varazsalak-ruhak.js")
for lap in ("rajzterv", "pozok", "ruhak"):
    h = rd("sarkany-varazsalak-%s.sablon.html" % lap).replace("/*__SARKANY__*/", rajz)
    for hova in (HERE, os.path.join(os.path.expanduser("~"), "Matekos")):
        open(os.path.join(hova, "sarkany-varazsalak-%s.html" % lap), "w", encoding="utf-8", newline="\n").write(h)
    print("kesz:", lap, len(h))
