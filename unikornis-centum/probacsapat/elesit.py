"""🚪 Élesítés: rövid ellenőrzés → push → a kint lévő oldal megnézése; és a pénteki nagy próba.

Használat, miután a munka commitolva van (a drills mappából):
    python unikornis-centum/probacsapat/elesit.py              rövid ellenőrzés, és ha tiszta, kimegy
    … --csak-proba     az ellenőrzés és a pecsét, push nélkül
    … --teljes         előtte teljes próba (≈ 2 óra; a vX-stabil tag csak ezzel megy ki)
    … --heti           a pénteki nagy próba, push nélkül: a kint lévő változatot nézi, külön másolatban
    … --telepit        a git-horog beállítása ezen a gépen (egyszer kell)

Mikor mi fut (a producer döntése, 2026-12-27, „Igen, péntek 12:00”):
  • mindig: a verzió-őr (≈ 2 mp: friss-e a game.js, lépett-e a ?v=, névütközés, néma catch);
  • a mentés vagy a belépés változott (VEDETT, VEDETT_SOR): az indulás-, a mentés- és a net nélküli őr is (1–2 perc),
    mert ott egy hiba a gyerekek összegyűjtött dolgait viheti el, és azt nehéz visszahozni;
  • péntekenként 12:00-kor: a teljes próba (≈ 2 óra), az alkalmazás időzített feladatából.
Amit módosítottál, azt előtte böngészőben próbáld ki: a rövid ellenőrzés a játék működését nem nézi.

Új 🔴 → nem megy ki, a gyerekeknél a régi változat marad. 🟡 nem állít meg. Az ellenőrzés elakadása sem „tiszta”.
Kilépési kód: 0 kész · 1 új piros · 2 az ellenőrzés nem futott végig · 3 más ok (nincs commit, lemaradás, push-hiba).
"""
import argparse, hashlib, os, re, shutil, subprocess, sys, tempfile, time, urllib.request

ITT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(ITT, "gepi")); sys.path.insert(0, ITT)
import kapu   # noqa: E402
from kapu import git   # noqa: E402

KINT = "https://dombi.github.io/drills/unikornis-centum/"
ALAIRAS = "\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
# a mentés és a belépés: ezek változása előtt a mentés-őr is fut (új ilyen fájl = új név ide)
VEDETT = {"mentes.js", "auth.js", "db.js", "sync.js", "hatizsak.js", "lakat.js", "firebase-config.js", "sw.js", "helyreallitas.html"}
VEDETT_SOR = re.compile(r"localStorage\.(setItem|removeItem|clear)|\bprofilNormal\b|\bsignIn|\bfirestore\(\)")
VEDETT_OROK = ("verzio", "indulas", "mentes", "offline")


def leker():
    """git fetch; a rövid netkiesést kivárja (2026-12-27: kétszer is pár percre eltűnt a net)."""
    for i in range(6):
        if i: time.sleep(10)
        if not subprocess.run(["git", "fetch", "-q", "origin"], cwd=kapu.DRILLS, capture_output=True).returncode: return True
    return False


def valtozott():
    return [f for f in git("-c", "core.quotepath=off", "diff", "--name-only", "origin/main", "HEAD", "--", "unikornis-centum").splitlines()
            if not kapu.NEM_JATEK.search(f)]


def vedett(fajlok, regi="origin/main", uj="HEAD"):
    """Miért kell a mentés-őr is ("" = nem kell)."""
    f = sorted(set(os.path.basename(x) for x in fajlok) & VEDETT)
    if f: return ", ".join(f)
    for s in git("diff", "-U0", regi, uj, "--", "unikornis-centum/src").splitlines():
        if s[:1] in "+-" and s[:3] not in ("+++", "---") and VEDETT_SOR.search(s): return "egy mentést érintő sor"
    return ""


def proba(teljes=False, csak=()):
    """Vissza: kilépési kód; tiszta eredménynél pecsét. Jelentés csak a teljes próbáról és a hibáról marad."""
    import gepi_proba
    lny = kapu.lenyomat("HEAD")
    r = gepi_proba.futas(teljes, csak)
    print(r["osszegzes"]); print("(%.0f mp · %s)" % (r["mp"], os.path.relpath(r["fajl"], kapu.DRILLS)))
    if r["kod"]: return r["kod"]
    if not teljes: os.remove(r["fajl"])
    if kapu.piszkos() or kapu.lenyomat("HEAD") != lny:
        print("⛔ Az ellenőrzés közben változott a játék, ezért nem érvényes. Futtasd újra."); return 3
    kapu.pecsetel(lny, teljes)
    return 0


def heti():
    """A kint lévő változat teljes próbája külön másolatban: közben a drills mappában lehet dolgozni."""
    if not leker(): print("⚠️ Nincs net: az utoljára látott kint lévő változatot nézem.")
    masolat = os.path.join(tempfile.gettempdir(), "uc-heti-proba")
    git("worktree", "prune")
    if os.path.isdir(masolat): git("worktree", "remove", "--force", masolat)
    git("worktree", "add", "--detach", masolat, "origin/main")
    print("📅 Heti nagy próba indul (≈ 2 óra), a kint lévő változaton: " + git("rev-parse", "--short", "origin/main"))
    try:
        r = subprocess.run([sys.executable, "-u", os.path.join(masolat, "unikornis-centum", "probacsapat", "elesit.py"), "--teljes", "--csak-proba"],
                           cwd=masolat, env=dict(os.environ, PYTHONIOENCODING="utf-8"))
        honnan = os.path.join(masolat, "unikornis-centum", "probacsapat", "gepi-jelentesek")
        for f in git("-C", masolat, "ls-files", "--others", "--exclude-standard", "--", honnan).splitlines():
            if f.endswith("_teljes.md"): shutil.copy(os.path.join(masolat, f), os.path.join(ITT, "gepi-jelentesek"))
    finally:
        git("worktree", "remove", "--force", masolat, hiba=False)
    if r.returncode == 1: print("⚠️ A heti próba új pirosat talált, és ez a változat MÁR KINT VAN: javítani kell.")
    return r.returncode


def kitol():
    return subprocess.run(["git", "push", "origin", "HEAD:main"], cwd=kapu.DRILLS).returncode == 0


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
    for k in ("--teljes", "--csak-proba", "--heti", "--telepit", "--horog"): ap.add_argument(k, action="store_true")
    a = ap.parse_args()
    for f in (sys.stdout, sys.stderr):
        try: f.reconfigure(encoding="utf-8", line_buffering=True)
        except Exception: pass
    if a.horog:
        miert = kapu.horog(sys.stdin.read().splitlines())
        if miert: print("⛔ KAPU: nem megy ki.\n  " + "\n  ".join(miert) + "\n  Élesítés: elesit.py", file=sys.stderr)
        return 1 if miert else 0
    if a.telepit:
        print("Horog: " + kapu.telepit(sys.executable, os.path.abspath(__file__))); return 0
    if a.heti: return heti()

    if not leker(): print("⛔ Nincs net, a tároló nem érhető el. Semmi nem ment ki; próbáld újra később."); return 3
    if int(git("rev-list", "--count", "HEAD..origin/main")):
        print("⛔ A kint lévő tárolóban van újabb munka — előbb össze kell fésülni."); return 3
    p = kapu.piszkos()
    if p: print("⛔ Nem mentett (commitolatlan) játékfájl: " + ", ".join(p[:6])); return 3
    fajlok = valtozott()
    if not fajlok and not (a.csak_proba or a.teljes):
        print("A játék nem változott, ellenőrzés nem kell."); return 0 if kitol() else 3

    pec, miert = kapu.pecset(kapu.lenyomat("HEAD")), vedett(fajlok)
    if pec and (pec["teljes"] or not a.teljes):
        print("Ez a változat már át van nézve (%s)." % pec["nap"])
    else:
        print("🤖 " + ("Teljes próba (≈ 2 óra)" if a.teljes else "Mentés-ellenőrzés (1–2 perc) — " + miert if miert else "Rövid ellenőrzés"))
        kod = proba(a.teljes, () if a.teljes else VEDETT_OROK if miert else ("verzio",))
        if kod: print("⛔ Nem ment ki, a gyerekeknél a régi változat marad."); return kod
    if a.csak_proba: return 0
    if not kitol(): print("⛔ A push nem sikerült."); return 3
    if fajlok: kint_van()
    return 0


if __name__ == "__main__":
    sys.exit(main())
