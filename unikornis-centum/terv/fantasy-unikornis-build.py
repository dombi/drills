#!/usr/bin/env python3
"""fantasy-unikornis-build.py — a fantasy unikornis-forma rajzterve, mellette a VALÓDI mostani rajzzal (src/renderer.js).

A sablonba (fantasy-unikornis-rajzterv.sablon.html) beilleszti a renderer.js-t és a LENYEK táblát.
Az új test a sablonban még PROTOTÍPUS — a kódolás körében kerül át a renderer.js-be.

Használat:  python terv/fantasy-unikornis-build.py
Kimenet:    terv/fantasy-unikornis-rajzterv.html + Matekos\\fantasy-unikornis-rajzterv.html
Biztonság: csak rajzol — nem tölti be a játékot, nem ment, nem szól.
"""
import os, re

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.dirname(HERE)
rd = lambda p: open(p, encoding="utf-8").read()
renderer = rd(os.path.join(SRC, "src", "renderer.js")).replace("</script>", "<\\/script>")
lenyek = re.search(r"var LENYEK = \{.*?\n\};", rd(os.path.join(SRC, "src", "constants.js")), re.S).group(0)
sablon = rd(os.path.join(HERE, "fantasy-unikornis-rajzterv.sablon.html"))
h = sablon.replace("<script>/*__RENDERER__*/</script>",
                   "<script>window.P=function(){return{}};window.nyugiMod=function(){return false};" + lenyek +
                   "</script><script>" + renderer + "</script>")
for dst in (os.path.join(HERE, "fantasy-unikornis-rajzterv.html"),
            os.path.join(os.path.expanduser("~"), "Matekos", "fantasy-unikornis-rajzterv.html")):
    open(dst, "w", encoding="utf-8").write(h)
    print("kesz:", dst)
