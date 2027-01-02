"""🤖 Gépi próba — ⑦ Verzió-őr (terv/gepi-proba-terv.html).

1. A game.js tényleg a friss src/ modulokból készült-e (a build.py osszerak()-ja, fájlírás nélkül),
   és minden src/*.js benne van-e a build listájában.
2. Ha egy betöltött fájl (game.js, style.css, …) változott, lépett-e a ?v= száma az index.html-ben —
   különben a gyerekek gépén a régi változat marad. Az alap: az a commit, amelyik a mostani ?v=-t bevezette.
"""
import importlib.util, os, re, subprocess

import recept
import szol

OR = "verzió"


def git(uc, *args):
    r = subprocess.run(["git"] + list(args), cwd=uc, capture_output=True, text=True, encoding="utf-8")
    return r.returncode, r.stdout.strip()


def futtat(uc, jelentes):
    # 1) a game.js a src/-ből
    spec = importlib.util.spec_from_file_location("uc_build", os.path.join(uc, "build.py"))
    build = importlib.util.module_from_spec(spec); spec.loader.exec_module(build)
    friss = build.osszerak()
    meglevo = open(os.path.join(uc, "game.js"), encoding="utf-8", newline="").read()
    if friss.replace("\r\n", "\n") != meglevo.replace("\r\n", "\n"):   # a friss másolat CRLF-fel is kijöhet a gitből
        jelentes.hiba(OR, "piros", "verzio:build", "A game.js nem a mostani src/ modulokból készült — futtasd: py -3 build.py", "")
    kimaradt = sorted(set(f for f in os.listdir(os.path.join(uc, "src")) if f.endswith(".js")) - set(build.MODULES))
    for f in kimaradt:
        jelentes.hiba(OR, "sarga", "verzio:modul:" + f, "src/%s nincs a build.py listájában (nem kerül a játékba)" % f, "")

    # 2) ?v= léptetés
    index = open(os.path.join(uc, "index.html"), encoding="utf-8").read()
    for fajl, v in re.findall(r'(?:src|href)="([\w./-]+\.(?:js|css))\?v=([^"]+)"', index):
        minta = "%s?v=%s" % (fajl, v)
        _, c = git(uc, "log", "-n1", "--format=%H", "-S", minta, "--", "index.html")
        if not c:
            continue                                  # a ?v= még nincs commitolva → épp most léptettük
        kod, _ = git(uc, "diff", "--quiet", c, "--", fajl)
        if kod == 1:
            jelentes.hiba(OR, "sarga", "verzio:v:" + fajl,
                          "A %s változott, de a ?v= (%s) nem lépett — a gyerekek gépén a régi maradna" % (fajl, v),
                          "alap: %s" % c[:7])

    # 3) 🐞 elnyelt hibák (src/hibajelzo.js): minden terület ismert a pulton, és néma catch csak indokkal maradhat
    pult = open(os.path.join(uc, "admin", "index.html"), encoding="utf-8").read()
    tabla = re.search(r"var HIBA_TERULET = \{(.*?)\n\};", pult, re.S)
    ismert = set(re.findall(r'^  "?([\w-]+)"?: \[', tabla.group(1), re.M)) if tabla else set()
    for f in build.MODULES:
        js = open(os.path.join(uc, "src", f), encoding="utf-8").read()
        for ter in sorted(set(re.findall(r'elnyelt(?:Felho)?\("([\w-]+):', js)) - ismert):
            if ter == "terület": continue                  # a hibajelzo.js leírásának mintája
            jelentes.hiba(OR, "piros", "verzio:hibaterulet:" + ter, "A „%s” hibaterületnek nincs mondata a pulton (HIBA_TERULET)" % ter, f)
        for m in re.finditer(r"catch \(\w+\) \{\s*\}|\.catch\(function \(\w*\) \{\s*\}\)", js):
            jelentes.hiba(OR, "piros", "verzio:nema:" + f, "Néma catch: elnyelt(…) vagy „csendes: miért” kell bele — " + f, "%s:%d" % (f, js.count("\n", 0, m.start()) + 1))

    # 4) névütközés: a src/ fájlok egy közös térbe kerülnek, ezért két azonos külső név közül a későbbi csendben felülírja a korábbit
    #    (2026-12-18: két MK_LEPCSO → elakadt a mérés-pályák mozgóképe; 12-12: két bkRossz → a boltban nem jött visszajelzés)
    hol = {}
    for f in build.MODULES:
        burok = False                                     # a „var X = (function … })(…)” burok belseje saját tér
        for i, s in enumerate(open(os.path.join(uc, "src", f), encoding="utf-8").read().splitlines(), 1):
            if burok:
                if s.startswith("})("): burok = False
                continue
            nevek = re.findall(r"^(?:async )?(?:function|var|let|const) +([\w$]+)", s)
            if s.startswith("var "): nevek += re.findall(r", ([A-Z][A-Z0-9_]+) = ", s)
            if re.match(r"(?:var [\w$]+ = )?\(function\b", s) and "})(" not in s: burok = True
            for n in set(nevek): hol.setdefault(n, []).append("%s:%d" % (f, i))
    for n, L in sorted(hol.items()):
        if len(L) > 1: jelentes.hiba(OR, "piros", "verzio:nev:" + n, "Két helyen van ugyanaz a külső név, az egyik felülírja a másikat — " + n, " · ".join(L))

    # 5) 🦄 az unikornis szól: új pálya, ház vagy hely ne maradhasson mondat nélkül (gepi/szol.py)
    szol.futtat(uc, jelentes)

    # 6) 🧱 új pálya csak pályacéllal, hanggal és a „hány feladat beszélhet” mezővel mehet ki (gepi/recept.py)
    recept.futtat(uc, jelentes)
