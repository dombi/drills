#!/usr/bin/env python3
"""dolgozat-posta-kert-2-build.py — a Posta-kert KINÉZET-KÖR 2. rajzterve (lánchíd, széles folyó, lehajló krétatábla,
díj a kampón, díjcsere, 2 új különdíj) a VALÓDI kissárkány-rajzzal.

Mit csinál: a terv/dolgozat-posta-kert-2-rajzterv.sablon.html-be beilleszti
  - a src/leny.js-t és a src/sarkany-holmi.js-t (a sárkány és a ruhák),
  - a style.css sárkány-mozgásait,
  - az 1. kör rajztervének rajzoló segédjeit (tutaj, lakat, lánc, cölöp ... — EGY helyen, a régi sablonban élnek).

Használat:  python terv/dolgozat-posta-kert-2-build.py
Kimenet:    terv/dolgozat-posta-kert-2-rajzterv.html + C:\\Users\\Dombi-NyárádiGabriel\\Matekos\\dolgozat-posta-kert-2-rajzterv.html

Biztonság: csak rajzol — nem tölti be a játékot, nem ment, nem szól.
"""
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.dirname(HERE)
rd = lambda p: open(p, encoding="utf-8").read()
js = lambda n: rd(os.path.join(SRC, "src", n)).replace("</script>", "<\\/script>")
css = rd(os.path.join(SRC, "style.css"))
m = re.search(r"/\* ── 🐣 A KIS LÉNY[\s\S]*?@keyframes lnHop[^\n]*\n", css)
leny_css = m.group(0) if m else ""
regi = rd(os.path.join(HERE, "dolgozat-posta-kert-rajzterv.sablon.html"))
m = re.search(r"<script>\n(var NS = [\s\S]*?)/\* ══ 1\. ÖSSZKÉP ══ \*/", regi)
seged = m.group(1)
sablon = rd(os.path.join(HERE, "dolgozat-posta-kert-2-rajzterv.sablon.html"))
h = (sablon.replace("<style>/*__LENY_CSS__*/</style>", "<style>" + leny_css + "</style>")
           .replace("<script>/*__LENY__*/</script>", "<script>" + js("leny.js") + "</script><script>" + js("sarkany-holmi.js") + "</script>")
           .replace("/*__SEGED__*/", seged))
for dst in (os.path.join(HERE, "dolgozat-posta-kert-2-rajzterv.html"), r"C:\Users\Dombi-NyárádiGabriel\Matekos\dolgozat-posta-kert-2-rajzterv.html"):
    open(dst, "w", encoding="utf-8", newline="\n").write(h)
    print("kesz:", dst, len(h), "bajt")
