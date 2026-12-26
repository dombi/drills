"""🚪 Élesítés: próba → kapu → push → a kint lévő oldal ellenőrzése (terv/kod-rendrakas-1-elesites-elotti-proba-tervlap.html).

Használat, miután a munka commitolva van (a drills mappából, háttérben — a gyors próba percekig, a teljes jóval tovább tart):
    python unikornis-centum/probacsapat/elesit.py              a kellő próba, és ha tiszta, kimegy
    … --csak-proba     a próba és a pecsét, push nélkül
    … --teljes         mindenképp teljes próba
    … --hol X,Y        ezeket a gyors próba alaposabban nézi (a módosított fájlok nevét magától hozzáteszi)
    … --atlepes "ok"   ⚠️ CSAK a producer kifejezett szavára: előbb kimegy, a próba utólag fut; a kapu-atlepesek.md-be kerül
    … --telepit        a git-horog beállítása ezen a gépen (egyszer kell)

Mikor mi fut (a producer döntése, 2026-12-26):
  • mindig: gyors próba, a módosított fájlok helyeivel;
  • nyitás (egy probara / hamarosan / zarva: true eltűnt, vagy egy …_NYITVA értéke nőtt): a megnyíló hely alapos végigjátszása is;
  • a térkép vagy az újonc-menet változott: egy osztály első két hete is (≈ 10 perc);
  • az utolsó tiszta teljes 7 napnál régebbi: a teljes próba az élesítés UTÁN fut (≈ 2 óra), az új változat már kint van.
A vX-stabil tag csak teljes próbával megy ki (elesit.py --teljes, utána a tag).

Új 🔴 → nem megy ki, a gyerekeknél a régi változat marad. 🟡 nem állít meg. A próba elakadása sem „tiszta”.
Kilépési kód: 0 kész · 1 új piros · 2 a próba nem futott végig · 3 más ok (nincs commit, lemaradás, push-hiba).
"""
import argparse, hashlib, os, re, subprocess, sys, time, urllib.request

ITT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(ITT, "gepi")); sys.path.insert(0, ITT)
import kapu   # noqa: E402
from kapu import git   # noqa: E402

KINT = "https://dombi.github.io/drills/unikornis-centum/"
NAPLO = "unikornis-centum/probacsapat/kapu-atlepesek.md"
KAPCSOLO = re.compile(r"\b(\w+_NYITVA)\s*=\s*(true|false|\d+)\b")
ZAR = re.compile(r"\b(probara|hamarosan|zarva)\s*:\s*true\b")
AZON = re.compile(r"""\bid\s*:\s*["']([\w-]+)["']""")
# melyik …_NYITVA kapcsoló melyik helyet nyitja (új kapcsoló = új sor; ami itt nincs, annak nyitásakor teljes próba fut)
NYITO = {"MV_LEP_NYITVA": "balterem", "PP_NYITVA": "paripantisz"}
UJONC_FAJL = {"nyitas.js", "nyitokep.js", "hely.js", "helyek.js", "terkep.js", "legelo.js"}
UJONC_MENET = "2. o. (elakadás az 5. napon)"   # a legtöbb helyet ez járja be; a többi osztály a heti teljes próbában
ALAIRAS = "\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
ALTALANOS = {"rajz", "targyak", "terem", "mozgo", "elemek", "kep", "gyarto", "szov", "game", "style", "index"}


def valtozott():
    return [f for f in git("-c", "core.quotepath=off", "diff", "--name-only", "origin/main", "HEAD", "--", "unikornis-centum").splitlines()
            if not kapu.NEM_JATEK.search(f)]


def holok(fajlok):
    """A módosított src-fájlok nevéből a próba --hol szavai (balterem-rajz.js → balterem)."""
    ki = []
    for f in fajlok:
        if "/src/" not in f: continue
        for sz in [os.path.basename(f)[:-3]] + os.path.basename(f)[:-3].split("-"):
            if len(sz) > 3 and sz not in ALTALANOS and sz not in ki: ki.append(sz)
    return ki


def zarak(szovegek):
    """A játék nyitó kapcsolói a forrásból (megjegyzések nélkül): ({kapcsoló: érték}, {(zár, hely)}, {minden id})."""
    ertek, zart, idk = {}, set(), set()
    for sz in szovegek:
        sz = re.sub(r"/\*.*?\*/", "", sz, flags=re.S)
        for k, v in KAPCSOLO.findall(sz): ertek[k] = {"true": 1, "false": 0}.get(v) if v in ("true", "false") else int(v)
        idk.update(AZON.findall(sz))
        for m in ZAR.finditer(sz):
            elotte = AZON.findall(sz[:m.start()])
            zart.add((m.group(1), elotte[-1] if elotte else "?"))
    return ertek, zart, idk


def nyitasok(regi, uj):
    """Mi nyílik meg a gyerekeknek a két forrás között: [hely]; "?" = nyitás, de nem tudni, hol."""
    e0, z0, _ = zarak(regi); e1, z1, idk = zarak(uj)
    ki = [NYITO.get(k, "?") for k, v in e1.items() if v > e0.get(k, 0)]
    return sorted(set(ki + [h for z, h in z0 - z1 if h == "?" or h in idk]))


def forras(commit, fajlok):
    ki = []
    for f in fajlok:
        r = subprocess.run(["git", "show", commit + ":" + f], cwd=kapu.DRILLS, capture_output=True)
        if not r.returncode: ki.append(r.stdout.decode("utf-8", "replace"))   # új / törölt fájl: az egyik oldalon nincs
    return ki


def ujonc_kell(fajlok, regi="origin/main", uj="HEAD"):
    if any(os.path.basename(f) in UJONC_FAJL for f in fajlok): return True
    return any(s[:1] in "+-" and re.search(r"\bnyitas[A-Z]|\bNYITAS_", s)
               for s in git("diff", "-U0", regi, uj, "--", "unikornis-centum/src").splitlines())


def terv(fajlok, regi="origin/main", uj="HEAD"):
    """Mi fusson az élesítés előtt: (miért teljes vagy "", megnyíló helyek, újonc-menet neve vagy "")."""
    src = [f for f in fajlok if "/src/" in f]
    ny = nyitasok(forras(regi, src), forras(uj, src))
    if "?" in ny: return "nyitás van a változásban, de nem tudom, melyik helyé (elesit.py: NYITO)", [], ""
    return "", ny, UJONC_MENET if ujonc_kell(src, regi, uj) else ""


def heti_kell():
    kor = kapu.teljes_kora()
    if kor is None: return "még nem volt tiszta teljes próba"
    return "az utolsó teljes próba %d napos" % kor if kor > kapu.TELJES_NAP else ""


def proba(teljes, hol, ujonc=""):
    """Vissza: kilépési kód; tiszta próbánál pecsét."""
    import gepi_proba
    lny = kapu.lenyomat("HEAD")
    r = gepi_proba.futas(teljes, (), hol, ujonc=ujonc)
    print(r["osszegzes"]); print("(%.0f mp · %s)" % (r["mp"], os.path.relpath(r["fajl"], kapu.DRILLS)))
    if r["kod"]: return r["kod"]
    if kapu.piszkos() or kapu.lenyomat("HEAD") != lny:
        print("⛔ A próba közben változott a játék, ezért nem érvényes. Futtasd újra."); return 3
    kapu.pecsetel(lny, teljes)
    ment([r["fajl"]], "Gépi próba jelentés (%s)" % ("teljes" if teljes else "gyors"))
    return 0


def ment(fajlok, uzenet):
    git("add", "--", *fajlok); git("commit", "-m", uzenet + ALAIRAS, "--", *fajlok)


def kitol(atlepes=False):
    korny = dict(os.environ, UC_KAPU_ATLEPES="1") if atlepes else dict(os.environ)
    if not atlepes: korny.pop("UC_KAPU_ATLEPES", None)
    r = subprocess.run(["git", "push", "origin", "HEAD:main"], cwd=kapu.DRILLS, env=korny)
    return r.returncode == 0


def kint_van(perc=6):
    """A valódi oldal ugyanazt a game.js-t adja-e, ami a commitban van."""
    vart = subprocess.run(["git", "show", "HEAD:unikornis-centum/game.js"], cwd=kapu.DRILLS, capture_output=True).stdout
    vart = hashlib.sha256(vart.replace(b"\r\n", b"\n")).hexdigest()
    lap = git("show", "HEAD:unikornis-centum/index.html")
    v = re.search(r'game\.js\?v=([^"]+)', lap).group(1)
    t0 = time.time()
    while time.time() - t0 < perc * 60:
        try:
            html = urllib.request.urlopen(KINT + "?ell=%d" % time.time(), timeout=20).read().decode("utf-8", "replace")
            if ("game.js?v=" + v) in html:
                js = urllib.request.urlopen(KINT + "game.js?v=%s&ell=%d" % (v, time.time()), timeout=60).read()
                if hashlib.sha256(js.replace(b"\r\n", b"\n")).hexdigest() == vart:
                    print("✅ Kint van: a valódi oldal az új változatot adja (%s)." % v); return True
        except OSError: pass
        time.sleep(15)
    print("⚠️ A push kiment, de %d perc után sem az új változat látszik a valódi oldalon (%s)." % (perc, v)); return False


def main():
    ap = argparse.ArgumentParser()
    for k in ("--teljes", "--csak-proba", "--telepit", "--horog"): ap.add_argument(k, action="store_true")
    ap.add_argument("--hol", default=""); ap.add_argument("--atlepes", default="")
    a = ap.parse_args()
    for f in (sys.stdout, sys.stderr):
        try: f.reconfigure(encoding="utf-8", line_buffering=True)
        except Exception: pass
    if a.horog:
        if os.environ.get("UC_KAPU_ATLEPES"): return 0
        miert = kapu.horog(sys.stdin.read().splitlines())
        if miert: print("⛔ KAPU: nem megy ki.\n  " + "\n  ".join(miert) + "\n  Élesítés: elesit.py", file=sys.stderr)
        return 1 if miert else 0
    if a.telepit:
        print("Horog: " + kapu.telepit(sys.executable, os.path.abspath(__file__))); return 0

    git("fetch", "origin")
    if int(git("rev-list", "--count", "HEAD..origin/main")):
        print("⛔ A kint lévő tárolóban van újabb munka — előbb össze kell fésülni."); return 3
    p = kapu.piszkos()
    if p: print("⛔ Nem mentett (commitolatlan) játékfájl: " + ", ".join(p[:6])); return 3
    fajlok = valtozott()
    if not fajlok and not (a.csak_proba or a.teljes):
        print("A játék nem változott, próba nem kell."); return 0 if kitol() else 3
    hol = holok(fajlok) + [x.strip().lower() for x in a.hol.split(",") if x.strip()]

    if a.atlepes:
        ut = os.path.join(kapu.DRILLS, NAPLO)
        uj = not os.path.exists(ut)
        with open(ut, "a", encoding="utf-8", newline="\n") as f:
            if uj: f.write("# Kapu-átlépések\n\nA producer szavára próba nélkül kiment változatok.\n\n")
            f.write("- %s · %s · %s\n" % (time.strftime("%Y-%m-%d %H:%M"), git("rev-parse", "--short", "HEAD"), a.atlepes))
        ment([ut], "Kapu-átlépés feljegyzése")
        if not kitol(atlepes=True): return 3
        kint_van(); print("Most fut az utólagos próba.")
        return proba(a.teljes, hol)

    ok, nyilik, ujonc = terv(fajlok)
    if a.teljes: ok = "kérésre"
    hol += [h for h in nyilik if h not in hol]
    pec = kapu.pecset(kapu.lenyomat("HEAD"))
    if pec and (pec["teljes"] or not ok):
        print("Ezt a változatot a próba már átnézte (%s)." % pec["nap"])
    else:
        print("🤖 %s próba indul%s" % ("Teljes" if ok else "Gyors", " — " + ok if ok else
              (" · megnyílik: " + ", ".join(nyilik) if nyilik else "") + (" · újonc-menet: " + ujonc if ujonc else "")))
        kod = proba(bool(ok), hol, ujonc)
        if kod: print("⛔ Nem ment ki, a gyerekeknél a régi változat marad."); return kod
    if a.csak_proba: return 0
    if not kitol(): print("⛔ A push nem sikerült."); return 3
    if fajlok: kint_van()
    heti = heti_kell()
    if heti:
        print("📅 Heti teljes próba indul (≈ 2 óra, az új változat már kint van; a játék fájljai addig ne változzanak) — " + heti)
        kod = proba(True, [])
        if kod == 1: print("⚠️ A heti próba új pirosat talált, és ez a változat MÁR KINT VAN: javítani kell.")
        return kod
    return 0


if __name__ == "__main__":
    sys.exit(main())
