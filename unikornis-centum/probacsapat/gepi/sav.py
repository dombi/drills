"""🤖 Gépi próba — a futtató: az őrök adagokra bontva (terv/kod-rendrakas-1-elesites-elotti-proba-tervlap.html).

Minden adag tiszta lappal indul: saját helyi szerver (= saját, üres mentés) és új fül. Alapból EGY sáv fut: két sávval mérve
(2026-12-19, 4 magos laptop) az őrök kétszer annyi ideig tartottak, és a túlterheléstől lapok nem töltődtek be. Erősebb gépen: GEPI_SAV=2.

Elakadás (nem a játék hibája, hanem a próbáé: megszakadt kapcsolat, időkorlát): az adag egyszer újrakezdődik friss Edge-dzsel.
Ha másodszor sem megy végig → J.nemfutott, és a próba nem számít lefutottnak.
A képernyő-nyitogató őrök (indulás, méret, net nélkül) új pirosát egy második futás erősíti meg; ami csak egyszer jött elő,
sárga lesz „(csak egyszer fordult elő)” megjegyzéssel. Konzolhibára, matekra, kiskapura, mentésre ez NEM vonatkozik: azok elsőre is pirosak.
"""
import hashlib, json, os, queue, shutil, threading, time
import kapu, motor, indulas, kiskapu, matek_or, meret, mentes, offline, szabaly, ujonc, vegig

SAVOK = max(1, int(os.environ.get("GEPI_SAV", "1")))
ELAKADT = ("kiskapu:motor:", "vegig:motor:", "szabaly:motor:", "mentes:motor:", "ujonc:motor:")
MEGEROSIT = ("indulas", "meret", "offline")


class Adag:
    def __init__(self, orr, nev, fv, suly):
        self.orr, self.nev, self.fv, self.suly = orr, nev, fv, suly   # suly: becsült mp — a hosszúk mennek előre
        self.J, self.szovegek, self.mp, self.hiba, self.regi = None, [], 0, "", False


def adagok(csak, teljes, egyedul, hol, n, kepmappa, egy_ujonc=""):
    """egyedul: a --csak kapcsolóval hívták (ilyenkor a szabály- és az újonc-őr is végigmegy)."""
    L = []

    def uj(orr, nev, fv, suly):
        if orr in csak: L.append(Adag(orr, nev, fv, suly))

    def tipusos(resz, fv):   # a pályatípusok n-ed része (teljes próba), hogy a hosszú őr több adagban fusson
        def fut(e, l, cim, J):
            l.betolt(cim); t = l.js(matek_or.TIPUS_JS + "\ntipusokGyujt()")
            kell = set(sorted(set(t.values()))[resz[0]::resz[1]])
            return fv(l, cim, J, {p: x for p, x in t.items() if x in kell})
        return fut

    uj("indulas", "indulás-őr", lambda e, l, cim, J: indulas.futtat(l, cim, J), 160)
    uj("matek", "matek-őr", lambda e, l, cim, J: matek_or.matek(l, cim, J, n), 60)
    uj("piac", "⑩ piac-őr", lambda e, l, cim, J: matek_or.piac(l, cim, J, n), 25)
    db = 3 if teljes else 1
    for i in range(db):
        jel = " %d/%d" % (i + 1, db) if db > 1 else ""
        uj("kiskapu", "kiskapu-őr" + jel, tipusos((i, db), lambda l, cim, J, t: kiskapu.futtat(l, cim, J, t, teljes, hol)), 600 if teljes else 200)
        uj("vegig", "végigjátszás" + jel, tipusos((i, db), lambda l, cim, J, t: vegig.futtat(l, cim, J, t, teljes, hol)), 500 if teljes else 70)
        uj("szabaly", "⑪ szabály-őr" + jel,
           lambda e, l, cim, J, i=i: szabaly.futtat(l, cim, J, teljes or (egyedul and not hol), hol, resz=(i, db)), 400 if teljes else 150)
    if teljes or hol:
        uj("meret", "méret-őr", tipusos((0, 1), lambda l, cim, J, t: meret.futtat(l, cim, J, t, kepmappa, None if teljes else hol)), 700 if teljes else 20)
    uj("mentes", "mentés-őr", lambda e, l, cim, J: mentes.futtat(l, cim, J, teljes), 400 if teljes else 30)
    uj("offline", "📴 net nélkül-őr", lambda e, l, cim, J: offline.futtat(e, J), 25)
    if teljes or egyedul:
        for nev in [m[0] for m in ujonc.menetek()] + ["regi"]:
            uj("ujonc", "⑨ újonc-menet · " + nev, lambda e, l, cim, J, nev=nev: ujonc.futtat(e, J, nev), 20 if nev == "regi" else 450)
    elif egy_ujonc:   # gyors próba, ha a térkép vagy az újonc-menet változott (elesit.py): egy osztály + a régi játékos
        if egy_ujonc not in [m[0] for m in ujonc.menetek()]: raise ValueError("nincs ilyen újonc-menet: " + egy_ujonc)
        for nev in (egy_ujonc, "regi"):
            uj("ujonc", "⑨ újonc-menet · " + nev, lambda e, l, cim, J, nev=nev: ujonc.futtat(e, J, nev), 20 if nev == "regi" else 630)
    return sorted(L, key=lambda a: -a.suly)


def elnyeltek(l, a, J):
    """🐞 Amit a játék elnyelt (src/hibajelzo.js): a mentést / belépést érintő 🔴, a többi 🟡."""
    for h in l.elnyelt:
        fej, _, uz = h["szoveg"].partition("] ")
        piros = fej == "[elnyelt:piros"
        J.hiba("elnyelt hiba", "piros" if piros else "sarga", "elnyelt:" + uz.split(" · ")[0], "Elnyelt hiba — " + uz[:160], "%s · %s" % (a.nev, h["hol"]))


def egyszer(e, a, ismert):
    k = motor.Kiszolgalo()
    J = motor.Jelentes(ismert)
    try:
        l = e.uj_lap(); l.meret(1366, 768)
        sz = a.fv(e, l, k.cim(), J) or []
        for lap in e.lapok: elnyeltek(lap, a, J)
        return J, sz
    finally:
        e.lapok_zar(); k.leall()


# ── a kész adagok raktára (teljes próba): megszakadás után onnan folytatódik ──
def raktar(n):
    """A mappa, ahová a kész adagok kerülnek; a játék ÉS a próba-kód lenyomata szerint. Nem mentett játékfájlnál: None."""
    if kapu.piszkos(): return None
    h = hashlib.sha256(("%s %d" % (kapu.lenyomat("HEAD"), n)).encode())
    gyoker = os.path.dirname(os.path.abspath(__file__))
    for ut, mappak, fajlok in os.walk(gyoker):
        mappak[:] = sorted(m for m in mappak if m != "__pycache__")
        for f in sorted(fajlok):
            if f == "ismert.txt": continue                       # az ismert hibák listája bővülhet: attól az adag még érvényes
            h.update(f.encode("utf-8")); h.update(open(os.path.join(ut, f), "rb").read())
    fo = os.path.join(kapu._mappa(), "adagok"); os.makedirs(fo, exist_ok=True)
    for m in os.listdir(fo):                                     # egy napnál régebbi raktár: törlés
        if time.time() - os.path.getmtime(os.path.join(fo, m)) > 86400: shutil.rmtree(os.path.join(fo, m), ignore_errors=True)
    r = os.path.join(fo, h.hexdigest()[:24]); os.makedirs(r, exist_ok=True)
    return r


def _ut(r, a): return os.path.join(r, hashlib.sha256(a.nev.encode("utf-8")).hexdigest()[:16] + ".json")


def lerak(r, a):
    if not r or a.hiba or not a.J: return
    ut = _ut(r, a)
    with open(ut + ".uj", "w", encoding="utf-8") as f:
        json.dump({"nev": a.nev, "mp": a.mp, "talalatok": a.J.talalatok, "naplo": a.J.naplo, "szovegek": a.szovegek}, f)
    os.replace(ut + ".uj", ut)


def elovesz(r, a, ismert):
    """Kész adag a raktárból. Ha nem ismert pirosa van, nem számít késznek: újra lefut."""
    if not r: return False
    try: d = json.load(open(_ut(r, a), encoding="utf-8"))
    except (OSError, ValueError): return False
    J = motor.Jelentes(ismert)
    J.talalatok = [dict(t, ismert=t["kulcs"] in J.ismert) for t in d["talalatok"]]; J.naplo = d["naplo"]
    if any(t["suly"] == "piros" for t in J.uj()): return False
    a.J, a.szovegek, a.mp, a.regi = J, d["szovegek"], d["mp"], True
    return True


def _sav(sor, ismert, r=None):
    e = None
    try:
        while True:
            try: a = sor.get_nowait()
            except queue.Empty: return
            t0 = time.time()
            elozo = None
            for kor in (1, 2):
                a.hiba = ""
                try:
                    if e is None: e = motor.Edge()
                    J, sz = egyszer(e, a, ismert)
                except Exception as h:
                    a.hiba = "%s: %s" % (type(h).__name__, str(h)[:200])
                    if e:
                        try: e.leall()
                        except Exception: pass
                    e = None; continue
                elakadt = [t for t in J.talalatok if t["kulcs"].startswith(ELAKADT)]
                if elozo is not None: megerosit(elozo, J)
                a.J, a.szovegek = J, sz
                if elakadt:
                    a.hiba = "; ".join("%s (%s)" % (t["szoveg"], "".join(map(str, t["peldak"][:1]))[:120]) for t in elakadt)
                    continue
                if kor == 1 and a.orr in MEGEROSIT and any(t["suly"] == "piros" and ":konzol:" not in t["kulcs"] for t in J.uj()):
                    elozo = J; continue
                break
            a.mp = time.time() - t0
            lerak(r, a)
    finally:
        if e:
            try: e.leall()
            except Exception: pass


def megerosit(elso, J):
    """Az első futás pirosai közül ami másodszor nem jött elő: sárga. (A konzolhiba piros marad.)"""
    most = set(t["kulcs"] for t in J.talalatok)
    for t in elso.talalatok:
        if t["suly"] != "piros" or t["kulcs"] in most: continue
        if ":konzol:" not in t["kulcs"]: t = dict(t, suly="sarga", szoveg=t["szoveg"] + " (csak egyszer fordult elő)")
        J.talalatok.append(t)


def futtat(L, J, ismert, r=None):
    """Lefuttatja az adagokat, J-be gyűjti az eredményt. Vissza: (szövegek, ami nem futott le)."""
    sor = queue.Queue()
    for a in L:
        if not elovesz(r, a, ismert): sor.put(a)
    hibak = []

    def szal():
        try: _sav(sor, ismert, r)
        except Exception as h: hibak.append("%s: %s" % (type(h).__name__, h))
    szalak = [threading.Thread(target=szal, daemon=True) for _ in range(min(SAVOK, len(L)))]
    for i, s in enumerate(szalak):
        if i: time.sleep(2)
        s.start()
    for s in szalak:
        while s.is_alive(): s.join(1)   # rövid várakozás: a Ctrl+C így is megállítja
    szovegek, nem = [], []
    for a in L:
        if a.J: J.beolvaszt(a.J); szovegek += a.szovegek
        if a.hiba or not a.J: nem.append("%s — %s" % (a.nev, a.hiba or "; ".join(hibak) or "nem került sorra"))
        J.naplo.append("%s: %.0f mp%s" % (a.nev, a.mp, " — ⚠️ NEM FUTOTT LE" if a.hiba or not a.J else " (a megszakadt próbából)" if a.regi else ""))
    return szovegek, nem
