"""🤖 Élesítés előtti kapu — a pecsétek és a git pre-push horog (elesit.py használja).

Lenyomat: a játék kint lévő fájljainak (terv/, probacsapat/ és *.md nélkül) összege egy commitban. A próba a lenyomatra ad
pecsétet (.git/uc-proba/<lenyomat>.json), ezért bármilyen utólagos változás új próbát kér; egy tervlap vagy jelentés nem.
A horog a main ágra és a …-stabil tagekre figyel, és fájlt nem módosít.
"""
import hashlib, json, os, re, subprocess, time

UC = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DRILLS = os.path.dirname(UC)
NEM_JATEK = re.compile(r"^unikornis-centum/(terv/|probacsapat/)|\.md$")
TELJES_NAP = 7


def git(*args, hiba=True):
    r = subprocess.run(["git"] + list(args), cwd=DRILLS, capture_output=True)
    if r.returncode and hiba: raise RuntimeError("git %s: %s" % (args[0], r.stderr.decode("utf-8", "replace").strip()))
    return r.stdout.decode("utf-8", "replace").strip()


def lenyomat(commit):
    sorok = git("-c", "core.quotepath=off", "ls-tree", "-r", commit, "--", "unikornis-centum").splitlines()
    return hashlib.sha256("\n".join(s for s in sorok if not NEM_JATEK.search(s.split("\t", 1)[1])).encode("utf-8")).hexdigest()[:24]


def piszkos():
    """A játék nem mentett (commitolatlan) fájljai."""
    sorok = git("-c", "core.quotepath=off", "status", "--porcelain", "-uall", "--", "unikornis-centum").splitlines()
    fajlok = [s.strip().split(" ", 1)[1].strip().split(" -> ")[-1].strip('"') for s in sorok if s.strip()]
    return [f for f in fajlok if not NEM_JATEK.search(f)]


# ── pecsétek ──
def _mappa():
    m = os.path.join(git("rev-parse", "--absolute-git-dir"), "uc-proba"); os.makedirs(m, exist_ok=True)
    return m


def pecset(lny):
    try: return json.load(open(os.path.join(_mappa(), lny + ".json"), encoding="utf-8"))
    except (OSError, ValueError): return None


def pecsetel(lny, teljes):
    regi = pecset(lny) or {}
    p = {"mikor": time.time(), "nap": time.strftime("%Y-%m-%d %H:%M"), "teljes": teljes or regi.get("teljes", False)}
    with open(os.path.join(_mappa(), lny + ".json"), "w", encoding="utf-8") as f: json.dump(p, f)
    if teljes:
        with open(os.path.join(_mappa(), "utolso-teljes.txt"), "w") as f: f.write(str(time.time()))


def teljes_kora():
    """Hány napja volt az utolsó tiszta teljes próba (None: még nem volt)."""
    try: return (time.time() - float(open(os.path.join(_mappa(), "utolso-teljes.txt")).read())) / 86400
    except (OSError, ValueError): return None


# ── git pre-push horog ──
NOREPLY = "@users.noreply.github.com"


def valodi_cim(helyi):
    """🔒 A még ki nem tolt commitok (és az annotált tag), ahol a szerző / commitoló / címkéző valódi e-mail címmel szerepel.
    A producer címe soha nem látszhat (2026-12-20); magát a címet itt se írd le."""
    ki = []
    for s in git("log", "--format=%h|%ae|%ce", helyi, "--not", "--remotes=origin").splitlines():
        h, a, c = s.split("|")
        if not (a.endswith(NOREPLY) and c.endswith(NOREPLY)): ki.append(h)
    if git("cat-file", "-t", helyi) == "tag":
        m = re.search(r"^tagger .*<([^>]*)>", git("cat-file", "-p", helyi), re.M)
        if m and not m.group(1).endswith(NOREPLY): ki.append("tag " + helyi[:7])
    return ki


def horog(sorok):
    """A git által adott sorok: <helyi ref> <helyi sha> <távoli ref> <távoli sha>. Vissza: miért nem mehet ki (üres: mehet)."""
    miert = []
    for s in sorok:
        if len(s.split()) != 4: continue
        _, helyi, tavoli_ref, tavoli = s.split()
        if not helyi.strip("0"): continue                       # törlés: nem visz ki új változatot
        cimes = valodi_cim(helyi)
        if cimes: miert.append("%s: valódi e-mail cím van a szerzőnél (%s) — csak …%s cím mehet ki" % (tavoli_ref, ", ".join(cimes[:5]), NOREPLY))
        stabil = tavoli_ref.startswith("refs/tags/") and tavoli_ref.endswith("-stabil")
        if tavoli_ref != "refs/heads/main" and not stabil: continue
        lny = lenyomat(helyi + "^{commit}")
        if tavoli.strip("0"):
            try:
                if lenyomat(tavoli + "^{commit}") == lny: continue   # a kint lévő játék nem változik (tervlap, jelentés, áthelyezett tag)
            except RuntimeError: pass                            # a távoli commit itt nincs meg: a git úgyis elutasítja
        p = pecset(lny)
        if not p: miert.append("%s: ezt a játék-változatot a gépi próba még nem nézte át" % tavoli_ref)
        elif stabil and not p["teljes"]: miert.append("%s: stabil jelöléshez TELJES próba kell" % tavoli_ref)
    return miert


def telepit(python, program):
    ut = os.path.join(git("rev-parse", "--absolute-git-dir"), "hooks", "pre-push")
    if os.path.exists(ut) and "elesit.py" not in open(ut, encoding="utf-8").read():
        raise RuntimeError("már van más pre-push horog, nem írom felül: " + ut)
    with open(ut, "w", encoding="utf-8", newline="\n") as f:
        f.write('#!/bin/sh\n# Unikornis Centum: élesítés előtti kapu (elesit.py --telepit)\n'
                'PYTHONIOENCODING=utf-8 exec "%s" "%s" --horog\n' % (python.replace("\\", "/"), program.replace("\\", "/")))
    try: os.chmod(ut, 0o755)
    except OSError: pass
    return ut
