#!/usr/bin/env python3
"""sarkany-varazsalak-build.py — a kissárkány új (varázsalak-stílusú) teste, 6 alapszíne és 6 saját tárgya: rajzterv.

A régi sárkány és a ruhái (src/leny.js, src/sarkany-holmi.js) és a varázsalakú unikornis (src/fantasy.js) a VALÓDI játékrajz; az új sárkány
prototípusa a terv/sarkany-varazsalak-rajz.js-ben van, onnan kerül át a kódkörben a src/-be.

Használat:  python terv/sarkany-varazsalak-build.py
Kimenet:    terv/sarkany-varazsalak-rajzterv.html + Matekos/sarkany-varazsalak-rajzterv.html
Biztonság: csak rajzol — nem tölti be a játékot, nem ment, nem szól.
"""
import os, re

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.dirname(HERE)
rd = lambda p: open(p, encoding="utf-8").read()
js = lambda *p: rd(os.path.join(SRC, *p)).replace("</script>", "<\\/script>")
konst = js("src", "constants.js")
lenyek = re.search(r"var LENYEK = \{.*?\n\};", konst, re.S).group(0)
sorrend = re.search(r"var LENY_SORREND = \[.*?\];", konst).group(0)
alap = ("window.P=function(){return{}};window.nyugiMod=function(){return false};window.karUf=function(){return''};"
        "window.karUfLab=function(){return''};var KAR_HOLMI={};var mentes={profilok:{}};" + lenyek + sorrend)
jatek = "</script><script>".join([alap, js("src", "renderer.js"), js("src", "fantasy-holmik.js"), js("src", "fantasy.js"), js("src", "leny.js"), js("src", "sarkany-holmi.js")])
h = rd(os.path.join(HERE, "sarkany-varazsalak-rajzterv.sablon.html"))
h = h.replace("/*__JATEK__*/", jatek).replace("/*__SARKANY__*/", js("terv", "sarkany-varazsalak-rajz.js"))
for dst in (os.path.join(HERE, "sarkany-varazsalak-rajzterv.html"),
            os.path.join(os.path.expanduser("~"), "Matekos", "sarkany-varazsalak-rajzterv.html")):
    open(dst, "w", encoding="utf-8", newline="\n").write(h)
    print("kesz:", dst.encode("ascii", "replace").decode(), len(h))
