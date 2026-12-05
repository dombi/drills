#!/usr/bin/env python3
"""dolgozat-posta-kert-build.py — a Posta-kert (úszó bódék, kikötő, Lakat-híd, tutajos kissárkány, kilences díj)
rajzterve a VALÓDI kissárkány-rajzzal.

Mit csinál: a terv/dolgozat-posta-kert-rajzterv.sablon.html-be beilleszti a src/leny.js-t (a sárkány rajzolója),
a src/sarkany-holmi.js-t (a ruhák) és a style.css sárkány-mozgásait.

Használat:  python terv/dolgozat-posta-kert-build.py
Kimenet:    terv/dolgozat-posta-kert-rajzterv.html + C:\\Users\\Dombi-NyárádiGabriel\\Matekos\\dolgozat-posta-kert-rajzterv.html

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
sablon = rd(os.path.join(HERE, "dolgozat-posta-kert-rajzterv.sablon.html"))
h = (sablon.replace("<style>/*__LENY_CSS__*/</style>", "<style>" + leny_css + "</style>")
           .replace("<script>/*__LENY__*/</script>", "<script>" + js("leny.js") + "</script><script>" + js("sarkany-holmi.js") + "</script>"))
for dst in (os.path.join(HERE, "dolgozat-posta-kert-rajzterv.html"), r"C:\Users\Dombi-NyárádiGabriel\Matekos\dolgozat-posta-kert-rajzterv.html"):
    open(dst, "w", encoding="utf-8", newline="\n").write(h)
    print("kesz:", dst, len(h), "bajt")
