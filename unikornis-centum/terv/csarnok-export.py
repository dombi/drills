# Előcsarnok: a jóváhagyott rajz (utca-rajzok/kastely-*.js) kivitele a kepek/csarnok mappába. Futtatás: python terv/csarnok-export.py
# Új kivitel után: helyek.js (kastely-csarnok kep.v) és sw.js KOZEL_SAJAT_V emelése. Új terem = új sor a csarnok-export.js ajtóinál.
import os, sys, base64
H = os.path.dirname(os.path.abspath(__file__)); KEPEK = os.path.join(os.path.dirname(H), "kepek")
be = lambda p: open(os.path.join(H, p), encoding="utf-8").read()
sys.path.insert(0, os.path.join(os.path.dirname(H), "probacsapat", "gepi"))
import motor
kod = "\n".join(be(f) for f in ["utca-rajzok/kastely-%s.js" % n for n in ("rajz", "kint", "targyak", "csarnok", "bal", "bal-targyak")] + ["kastely-export.js", "csarnok-export.js"])
e = motor.Edge()
try: ki = e.uj_lap().js("(function(){" + kod + "\nreturn KI.join('\\n');})()")
finally: e.leall()
os.makedirs(os.path.join(KEPEK, "csarnok"), exist_ok=True)
for sor in ki.split():
    nev, b = sor.split("|"); s = base64.b64decode(b).decode("utf-8").replace("kastely-export.py (2026-12-18)", "csarnok-export.py (2026-12-19)")
    if "undefined" in s or "NaN" in s: sys.exit("HIBA: hibás rajz: " + nev)
    open(os.path.join(KEPEK, nev), "w", encoding="utf-8", newline="\n").write(s); print(nev, len(s))
