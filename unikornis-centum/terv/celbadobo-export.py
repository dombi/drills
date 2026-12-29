# Célbadobó mini liget: a jóváhagyott látkép (src/celbadobo-rajz.js, ligetReteg) kivitele a kepek/celbadobo mappába. Futtatás: python terv/celbadobo-export.py
# Új kivitel után: helyek.js (celbadobo kep.v) és sw.js KOZEL_SAJAT_V emelése.
import base64, os, sys
H = os.path.dirname(os.path.abspath(__file__)); GYOKER = os.path.dirname(H); HOVA = os.path.join(GYOKER, "kepek", "celbadobo")
be = lambda *p: open(os.path.join(GYOKER, *p), encoding="utf-8").read()
sys.path.insert(0, os.path.join(GYOKER, "probacsapat", "gepi"))
import json, motor
kod = "\n".join([be("src", "celbadobo-rajz.js"), "var MOZGAS = " + json.dumps(be("terv", "celbadobo-mozgas.css")) + ";", be("terv", "celbadobo-export.js")])
e = motor.Edge()
try: ki = e.uj_lap().js("(function(){" + kod + "\nreturn KI.join('\\n');})()")
finally: e.leall()
os.makedirs(HOVA, exist_ok=True)
for sor in ki.split():
    nev, b = sor.split("|"); s = base64.b64decode(b).decode("utf-8")
    if "undefined" in s or "NaN" in s: sys.exit("HIBA: hibás rajz: " + nev)
    open(os.path.join(HOVA, nev), "w", encoding="utf-8", newline="\n").write(s); print(nev, len(s))
