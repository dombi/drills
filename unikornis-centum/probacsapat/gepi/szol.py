"""🤖 Gépi próba — 🦄 Szól-őr (2026-12-27; terv/unikornis-szol-tervlap.html). A verzió-őr hívja, így minden élesítés előtt lefut.

Az unikornis az újdonságokról és a pályákról mondatokat mond (src/szol.js). Az őr azért áll meg, hogy új pálya vagy hely ne maradhasson ki:
  1. minden pályának van sora a SZOL_OSZTALY-ban (hányadikosnak való);
  2. minden pályás háznak van mondata a SZOL_PALYA-ban, vagy indoka a SZOL_KIHAGY-ban — és minden mondat létező házra, pályára mutat;
  3. ami az éles játékhoz (origin/main) képest új ház, hely vagy pálya, annak van sora a SZOL_UJ-ban, vagy indoka a SZOL_KIHAGY-ban;
  4. a mondatok rövidek (≤ 2 mondat, ≤ 100 betű), nincs bennük tiltólistás szó, és nincs két egyforma sorszám.
"""
import os, re, subprocess

import szoveg

OR = "szól"


def olvas(uc, nev):
    return open(os.path.join(uc, "src", nev), encoding="utf-8").read()


def tabla(js, nev, nyit, zar):
    """A „var NEV = [ … ];” belseje (a zárója sor elején áll)."""
    m = re.search(r"^var %s = %s\n(.*?)\n%s;" % (nev, re.escape(nyit), re.escape(zar)), js, re.S | re.M)
    return m.group(1) if m else None


def helyek(js):
    """{ hely-id: a cel pályái } a helyek.js-ből; a megjegyzések nélkül."""
    js = re.sub(r"/\*.*?\*/", "", js, flags=re.S)
    ki, darab = {}, re.split(r"\{ id: \"", js)[1:]
    for d in darab:
        hid = d.split('"', 1)[0]
        if not re.search(r"\bcel(?::|\(\))", d): continue            # nem hely (dísz)
        cel = re.split(r"\bcel(?::|\(\))", d, 1)[1]
        cel = re.split(r"\n    \]|\n  \],", cel, 1)[0]               # a tábla többi sora már nem az övé
        ki.setdefault(hid, set()).update(x for L in re.findall(r"palyak: \[([^\]]*)\]", cel) for x in re.findall(r'"([\w-]+)"', L))
        if re.search(r"\bregio: \"", cel): ki[hid].add("*")          # könyvtár, fejtörő: pályás ház, a pályái máshonnan jönnek
        if re.search(r"\bkozelkep: \"", cel): ki[hid].add(">")         # több házas hely (tér, utca, kastély): a házainak külön soruk van
    return ki


def futtat(uc, jelentes):
    js = olvas(uc, "szol.js")
    T = {n: tabla(js, n, a, b) for n, a, b in (("SZOL_UJ", "[", "]"), ("SZOL_PALYA", "[", "]"), ("SZOL_OSZTALY", "{", "}"),
                                               ("SZOL_KIHAGY", "{", "}"), ("SZOL_HELY", "[", "]"), ("SZOL_GYUJT", "[", "]"))}
    H = helyek(olvas(uc, "helyek.js"))
    nincs = [n for n in T if T[n] is None]
    if nincs or len(H) < 20:                                         # ha a tábla alakja megváltozott, az őr ne hallgasson
        jelentes.hiba(OR, "piros", "szol:olvas", "A szól-őr nem tudja kiolvasni a táblákat (%s) — a gepi/szol.py-t hozzá kell igazítani" % (", ".join(nincs) or "helyek.js"), "")
        return
    osztaly = set(re.findall(r'"([\w-]+)": \[', T["SZOL_OSZTALY"]))
    kihagy = set(re.findall(r'^  "?([\w-]+)"?: "[^"]{8,}"', T["SZOL_KIHAGY"], re.M))
    haz = re.findall(r'\bhaz: "([\w-]+)"', T["SZOL_PALYA"])
    uj = set(re.findall(r'\b(?:palya|hely): "([\w-]+)"', T["SZOL_UJ"]))
    palyak = set(p for L in H.values() for p in L if p not in "*>")

    for p in sorted(palyak - osztaly):
        jelentes.hiba(OR, "piros", "szol:osztaly:" + p, "A „%s” pályának nincs sora a SZOL_OSZTALY-ban (hányadikosnak való?)" % p, "src/szol.js")
    for h in sorted(k for k in H if H[k] and ">" not in H[k] and k not in haz and k not in kihagy):
        jelentes.hiba(OR, "piros", "szol:haz:" + h, "A „%s” háznak nincs mondata a SZOL_PALYA-ban, és indoka sincs a SZOL_KIHAGY-ban" % h, "src/szol.js")
    for h in sorted(set(haz) - set(H)):
        jelentes.hiba(OR, "piros", "szol:nincs:" + h, "A SZOL_PALYA nem létező házra mutat — " + h, "src/szol.js")
    for u in sorted(uj - set(H) - palyak):
        jelentes.hiba(OR, "piros", "szol:nincs:" + u, "A SZOL_UJ nem létező helyre vagy pályára mutat — " + u, "src/szol.js")

    # 3) mi új az éles játékhoz képest
    r = subprocess.run(["git", "show", "origin/main:./src/helyek.js"], cwd=uc, capture_output=True, text=True, encoding="utf-8")
    if r.returncode == 0:
        regi = helyek(r.stdout)
        regi_p = set(p for L in regi.values() for p in L)
        for p in sorted(palyak - regi_p - uj - kihagy):
            jelentes.hiba(OR, "piros", "szol:uj:" + p, "ÚJ PÁLYA: „%s” — szóljon róla az unikornis? Kérdezd meg a producert: egy sor a SZOL_UJ-ba, vagy indok a SZOL_KIHAGY-ba" % p, "src/szol.js")
        for h in sorted(set(H) - set(regi) - uj - kihagy):
            if H[h] and (H[h] & (uj | kihagy | (palyak - regi_p))): continue   # a pályája már szól érte (vagy fent már jelezte)
            jelentes.hiba(OR, "piros", "szol:uj:" + h, "ÚJ HELY: „%s” — szóljon róla az unikornis? Kérdezd meg a producert: egy sor a SZOL_UJ-ba, vagy indok a SZOL_KIHAGY-ba" % h, "src/szol.js")

    # 4) a mondatok
    tiltott = szoveg.tiltott_minták(os.path.join(os.path.dirname(os.path.abspath(__file__)), "tiltolista.txt"))
    latott = set()
    for n in ("SZOL_UJ", "SZOL_PALYA", "SZOL_HELY", "SZOL_GYUJT"):
        sorok = re.split(r'\{ id: "', T[n])[1:]
        for s in sorok:
            sid = s.split('"', 1)[0]
            if sid in latott: jelentes.hiba(OR, "piros", "szol:sorszam:" + sid, "Két sornak ugyanaz a sorszáma — " + sid, "src/szol.js")
            latott.add(sid)
            m = re.search(r'\bszoveg: "([^"]+)"', s)
            if not m:
                jelentes.hiba(OR, "piros", "szol:ures:" + sid, "Nincs mondata a sornak — " + sid, "src/szol.js"); continue
            sz = m.group(1)
            if len(sz) > 100 or len(re.findall(r"[.!?]+(?:\s|$)", sz)) > 2:
                jelentes.hiba(OR, "sarga", "szol:hosszu:" + sid, "Hosszú mondat az unikornisnak (legfeljebb 2 mondat, 100 betű) — " + sid, "„%s”" % sz)
            for t in tiltott:
                if t.search(sz): jelentes.hiba(OR, "piros", "szol:tilos:" + sid, "Tiltólistás szó az unikornis mondatában — " + sid, "„%s”" % sz)
