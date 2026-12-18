# Hasadék + Fejtörő-völgy: a jóváhagyott rajz (utca-rajzok/kastely-*.js) kivitele SVG-fájlokba. Futtatás: python terv/kastely-export.py
# A rajzot fejlámpás Edge futtatja (nincs node a gépen). Új kivitel után: helyek.js kep.v + sw.js VILAG_V / KOZEL_V emelése.
import os, sys, base64
H = os.path.dirname(os.path.abspath(__file__)); KEPEK = os.path.join(os.path.dirname(H), "kepek")
be = lambda p: open(p, encoding="utf-8").read()
sys.path.insert(0, os.path.join(os.path.dirname(H), "probacsapat", "gepi"))
import motor   # a gépi próba láthatatlan Edge-e
kod = "".join(be(os.path.join(H, f)) for f in ("utca-rajzok/kastely-rajz.js", "utca-rajzok/kastely-kint.js", "kastely-export.js"))
e = motor.Edge()
try: ki = e.uj_lap().js("(function(){" + kod + "\nreturn KI.join('\\n');})()")
finally: e.leall()
for sor in ki.split():
    nev, b = sor.split("|"); s = base64.b64decode(b).decode("utf-8")
    if "undefined" in s or "NaN" in s: sys.exit("HIBA: hibás rajz: " + nev)
    open(os.path.join(KEPEK, nev), "w", encoding="utf-8", newline="\n").write(s); print(nev, len(s))
