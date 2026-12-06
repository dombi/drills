#!/usr/bin/env python3
"""fantasy-holmik-build.py — a varázsalak első 6 holmijának rajzterve, a VALÓDI varázsalak-rajzon
(src/renderer.js + src/fantasy.js). A holmik rajza a sablonban még PROTOTÍPUS — a kódkörben kerül át a játékba.

Használat:  py terv/fantasy-holmik-build.py
Kimenet:    terv/fantasy-holmik-rajzterv.html + Matekos\\fantasy-holmik-rajzterv.html
Biztonság: csak rajzol — nem tölti be a játékot, nem ment, nem szól.
"""
import os, re

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.dirname(HERE)
rd = lambda p: open(p, encoding="utf-8").read()
esc = lambda s: s.replace("</script>", "<\\/script>")
konst = rd(os.path.join(SRC, "src", "constants.js"))
lenyek = re.search(r"var LENYEK = \{.*?\n\};", konst, re.S).group(0)
sorrend = re.search(r"var LENY_SORREND = \[.*?\];", konst).group(0)
renderer = esc(rd(os.path.join(SRC, "src", "renderer.js")))
fantasy = esc(rd(os.path.join(SRC, "src", "fantasy.js")))
sablon = rd(os.path.join(HERE, "fantasy-holmik-rajzterv.sablon.html"))
h = sablon.replace("<script>/*__RENDERER__*/</script>",
                   "<script>window.P=function(){return{}};window.nyugiMod=function(){return false};var mentes={profilok:{}};" +
                   lenyek + sorrend + "</script><script>" + renderer + "</script><script>" + fantasy + "</script>")
for dst in (os.path.join(HERE, "fantasy-holmik-rajzterv.html"),
            os.path.join(os.path.expanduser("~"), "Matekos", "fantasy-holmik-rajzterv.html")):
    open(dst, "w", encoding="utf-8").write(h)
    print("kesz:", dst.encode("ascii", "replace").decode())
