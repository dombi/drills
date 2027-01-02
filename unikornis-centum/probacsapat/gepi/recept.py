"""🤖 Gépi próba — ⑫ Recept-őr: új pálya csak a közös szabályok kötelező mezőivel mehet ki (terv/SZABALYOK-mini-vilag.md 14–16. pont).

A verzió-őr hívja, ezért minden élesítés előtt lefut (böngésző nem kell hozzá). Minden RECEPT a src/receptek.js-ben, amelyik nincs a REGI listán:
  palyacel: "2–3 mondat"                    14. mit akarunk megtanítani vele
  hang: { zene: "…", mozdulat: "…", jo: "…" }   15. a hely zenéje, a mozdulat hangja, a jó válasz hangja (a közös hangkészlet nevei)
  tanito: 1 vagy 2                          16. hány feladat vagy bevezető beszélhet hosszabban; utána a kép vezet, és rövid utasítás marad
Hiányzó mező = piros, a pálya nem megy ki. Azt, hogy a hang szép-e, és a kép tényleg elég-e, ember nézi meg.
A REGI lista csak fogyhat: ha egy régi pályához hozzányúlunk, megkapja a mezőket, és lekerül innen.
"""
import os, re

OR = "recept"
REGI = {"rokon-letra", "zsibvasar", "fizess-pontosan", "szamcsalad", "irasbeli-szorzas", "irasbeli-osztas", "josda-eloszoba", "josda-1em",
        "szalag-eloszoba", "csengos-lugas", "ketarcu", "zaszlofal", "balterem", "kepcsarnok", "kiszallo"}


def hianyok(blokk):
    """Egy recept szövegéből: mi hiányzik belőle."""
    h, cel = [], re.search(r'\bpalyacel:\s*"((?:[^"\\]|\\.)*)"', blokk)
    if not cel or len(cel.group(1)) < 40: h.append("palyacel (2–3 mondat: mit tanít)")
    hang = re.search(r"\bhang:\s*\{([^}]*)\}", blokk)
    for m, mi in (("zene", "a hely zenéje"), ("mozdulat", "a mozdulat hangja"), ("jo", "a jó válasz hangja")):
        if not hang or not re.search(r'\b%s:\s*"[^"]+"' % m, hang.group(1)): h.append("hang.%s (%s)" % (m, mi))
    if not re.search(r"\btanito:\s*[12]\b", blokk): h.append("tanito (1 vagy 2: hány feladatnál beszélhet hosszabban)")
    return h


def receptek(js):
    for b in re.split(r"^RECEPT\(\{", js, flags=re.M)[1:]:
        b = b.split("\n});", 1)[0]; m = re.search(r'\bid:\s*"([^"]+)"', b)
        if m: yield m.group(1), b


def futtat(uc, jelentes):
    for pid, b in receptek(open(os.path.join(uc, "src", "receptek.js"), encoding="utf-8").read()):
        h = [] if pid in REGI else hianyok(b)
        if h: jelentes.hiba(OR, "piros", "recept:mezo:" + pid, "Új pálya a kötelező mezők nélkül — " + pid + ": " + " · ".join(h), "terv/SZABALYOK-mini-vilag.md 14–16. pont")
