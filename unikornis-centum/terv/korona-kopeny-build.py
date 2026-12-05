#!/usr/bin/env python3
"""korona-kopeny-build.py — az égi koronák, köpenyek és az Öltöző rajzterve a VALÓDI unikornis-rajzzal.

Mit csinál: a terv/korona-kopeny-rajzterv.sablon.html-be beilleszti a munkapéldány src/renderer.js-ét.
Az új koronák/köpenyek rajza a sablonban még PROTOTÍPUS (UJ_RUHA) — a kódkörben kerül át a renderer.js-be.

Használat:  python terv/korona-kopeny-build.py
Kimenet:    terv/korona-kopeny-rajzterv.html + C:\\Users\\Dombi-NyárádiGabriel\\Matekos\\korona-kopeny-rajzterv.html

Biztonság: csak rajzol — nem tölti be a játékot, nem ment, nem szól.
"""
import os, re

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.dirname(HERE)
rd = lambda p: open(p, encoding="utf-8").read()
renderer = rd(os.path.join(SRC, "src", "renderer.js")).replace("</script>", "<\\/script>")
lenyek = re.search(r"var LENYEK = \{.*?\n\};", rd(os.path.join(SRC, "src", "constants.js")), re.S).group(0)
sablon = rd(os.path.join(HERE, "korona-kopeny-rajzterv.sablon.html"))
h = sablon.replace("<script>/*__RENDERER__*/</script>",
                   "<script>window.P=function(){return{}};window.nyugiMod=function(){return false};" + lenyek + "</script><script>" + renderer + "</script>")
for dst in (os.path.join(HERE, "korona-kopeny-rajzterv.html"), r"C:\Users\Dombi-NyárádiGabriel\Matekos\korona-kopeny-rajzterv.html"):
    open(dst, "w", encoding="utf-8", newline="\n").write(h)
    print("kesz:", dst, len(h), "bajt")
