#!/usr/bin/env python3
"""sarkany-varazsalak-build.py — a kissárkány új alakja, hat alapszíne és hat saját tárgya: rajzterv.

A prototípus a terv/sarkany-varazsalak-rajz.js-ben van, onnan kerül át a kódkörben a src/-be.

Használat:  python terv/sarkany-varazsalak-build.py
Kimenet:    terv/sarkany-varazsalak-rajzterv.html + Matekos/sarkany-varazsalak-rajzterv.html
Biztonság: csak rajzol — nem tölti be a játékot, nem ment, nem szól.
"""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
rd = lambda n: open(os.path.join(HERE, n), encoding="utf-8").read()
h = rd("sarkany-varazsalak-rajzterv.sablon.html").replace("/*__SARKANY__*/", rd("sarkany-varazsalak-rajz.js"))
for dst in (os.path.join(HERE, "sarkany-varazsalak-rajzterv.html"),
            os.path.join(os.path.expanduser("~"), "Matekos", "sarkany-varazsalak-rajzterv.html")):
    open(dst, "w", encoding="utf-8", newline="\n").write(h)
    print("kesz:", dst.encode("ascii", "replace").decode(), len(h))
