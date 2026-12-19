"""🤖 Gépi próba — ⑪ Szabály-őr: a mini világok szabályai (terv/SZABALYOK-mini-vilag.md, D. pont).

Minden mini világos pályán (TA_HAZ → BH_HAZ: Lámpásház, Égig érő létra, Csengőkert, és ami ezután jön):
  rajz (mindig, gyors): szabaly.js — minden építési állapot kirajzolva, laptop + telefon:
     5. nincs firka-szűrő a belső rajzban; az épülő tárgyon van fény-átmenet (B. rész).
  végigjátszás (teljes próba / --csak szabaly / --hol <pálya>):
     1. belépéskor a mini világ látszik, nem ösvény;
     2. az állomás végén kilép a matekból: lebegő darab + „Tedd a helyére!”;
     3. egy valódi koppintás után a darab a helyén marad, a pálya végén a kész tárgy újratöltés után is megvan;
     4. a 8. tárgy után kinyílik az új ajtó (a próba a 7 kész tárgyú állapotból indul, hogy egy végigjátszás elég legyen).
  + az E. pont négy képernyőképe (belépés · matek · „Tedd a helyére!” · kész tárgy), laptop és telefon:
     gepi-jelentesek\\kepek\\<idő>_szabaly\\<pálya>-<n>-<mi>-<méret>.png
A próba a saját, ideiglenes profilján fut: a lakott-számot ott állítja 7-re.
"""
import json, os, time
import indulas, kiskapu, vegig

OR = "szabály"
ITT = os.path.dirname(os.path.abspath(__file__))
SZ_JS = open(os.path.join(ITT, "szabaly.js"), encoding="utf-8").read()
LAPTOP, TELEFON = (1366, 768, False), (375, 812, True)
VILAGOK = "(function(){ var r = {}; Object.keys(TA_HAZ).forEach(function(p){ if (BH_HAZ[TA_HAZ[p]]) r[p] = TA_HAZ[p]; }); return r; })()"
FELIRAT_FIGYEL = ("(function(){ if (window.__SZO_F) { window.__SZO_F.length = 0; return; } window.__SZO_F = [];"
                  " var o = bhFelirat; bhFelirat = function(sz){ if (sz) window.__SZO_F.push(sz); return o.apply(this, arguments); }; })()")
LATSZIK = ("(function(){ var r = document.getElementById('bh-vilag'); if (!r) return false; var b = r.getBoundingClientRect();"
           " return getComputedStyle(r).display !== 'none' && b.width > 100 && b.height > 100 && r.innerHTML.length > 500; })()")
HELYERE = "(function(){ var f = document.getElementById('bh-felirat'); return !!f && !f.hidden && /Tedd a helyére/.test(f.textContent); })()"
LEBEG = ("(function(){ var b = document.querySelector('#bh-vilag .bh-lebego-in'), h = document.querySelector('#bh-vilag .bh-hely');"
         " if (!b || !h) return null; var q = b.getBoundingClientRect(); return [Math.round(q.width), Math.round(q.height)]; })()")


def lakott(l, pid):
    return l.belul("taLakas(%s).lakott" % json.dumps(pid))


def lakott_allit(l, pid, n):
    l.belul("(function(){ var L = taLakas(%s); L.lakott = %d; ment(); })()" % (json.dumps(pid), n))


def kilep(l):
    l.js(vegig.GYORSIT % 1)
    try:
        if l.js("!!document.querySelector('#kepernyo-jatek.aktiv')"): l.katt("#jatek-haza"); l.pihen(0.5)
        if l.js("!!document.querySelector('#kepernyo-vege.aktiv')"): l.katt("#vege-terkep"); l.pihen(0.4)
    except Exception: pass


def ujra(l, cim, meret):
    l.meret(*meret); l.betolt(cim); kiskapu.telepit(l); indulas.profil_valaszt(l); l.belul(FELIRAT_FIGYEL)
    l.js("window.__UC_GYORS = false")   # a gépi gyors mód a lebegő darabot magától a helyére tenné: itt a gyerek keze koppint


def belepes(l, pid, J, kepek, nev):
    """A pálya indul (rendes tempóval): a mini világ látszik-e, és nem ösvény (1. szabály). Kép: belépés + matek."""
    l.js(vegig.GYORSIT % 1)
    l.js(kiskapu.INDIT % json.dumps(pid))
    ok = l.varj(LATSZIK, 6)
    l.pihen(0.4); kepek(1, "belepes", nev)
    if not ok:
        J.hiba(OR, "piros", "szabaly:belep:" + pid, "SZABÁLY 1: belépéskor nem a mini világ látszik — " + pid,
               "%s: a #bh-vilag réteg 6 mp alatt se jelent meg (ösvény vagy üres kép)" % nev)
        return False
    if not kiskapu.kesz(l, 12):
        J.hiba(OR, "piros", "szabaly:matek:" + pid, "A mini világban nem jön a matek — " + pid, nev)
        return False
    l.pihen(0.3); kepek(2, "matek", nev)
    return True


def elso_helyere(l, pid, J, kepek, nev, mp=150):
    """Játszik az első „Tedd a helyére!”-ig (2. szabály), ott megnézi és lefényképezi, aztán EGY valódi koppintással a helyére teszi
    (3. szabály). Vissza: True, ha minden rendben."""
    l.js(vegig.GYORSIT % vegig.TEMPO)
    t0 = time.time()
    while time.time() - t0 < mp:
        if l.js(HELYERE): break
        if l.js(vegig.VEGE): break
        if l.varj("window.__KK && __KK.valaszKesz() || %s" % HELYERE, 1.5):
            if l.js(HELYERE): break
            h = l.js("__KK.helyes()")
            if not h: break
            e = kiskapu.allapot(l)["ossz"]; kiskapu.bevisz(l, h)
            l.varj("window.__KK && __KK.allapot().ossz > %d || %s" % (e, HELYERE), 3)
    l.js(vegig.GYORSIT % 1)
    if not l.js(HELYERE):
        J.hiba(OR, "piros", "szabaly:helyere:" + pid, "SZABÁLY 2: az állomás végén nem jön a „Tedd a helyére!” — " + pid,
               "%s: %s" % (nev, json.dumps(kiskapu.allapot(l), ensure_ascii=False)[:300]))
        return False
    meret = l.js(LEBEG)
    l.pihen(0.5); kepek(3, "tedd-a-helyere", nev)
    if not meret or min(meret) < 12:
        J.hiba(OR, "piros", "szabaly:lebeg:" + pid, "SZABÁLY 2: a „Tedd a helyére!” alatt nincs (jól látható) lebegő darab — " + pid,
               "%s: a lebegő darab mérete %s" % (nev, meret))
        return False
    if not l.katt("#bh-vilag .bh-lebego-in") or not l.varj("!document.querySelector('#bh-vilag .bh-lebego')", 4):
        J.hiba(OR, "piros", "szabaly:koppint:" + pid, "SZABÁLY 2: egy koppintásra nem kerül a helyére a darab — " + pid, nev)
        return False
    if not l.js("!!document.querySelector('#bh-vilag .bh-uj') && !document.querySelector('#bh-vilag .bh-lebego')"):
        J.hiba(OR, "piros", "szabaly:helyen:" + pid, "SZABÁLY 3: a koppintás után a darab nincs a helyén — " + pid, nev)
        return False
    return True


def vegig_hetbol(l, pid, haz, J, naplo, cel=8):
    """7 kész tárgyból a 8. végigjátszása: minden állomás végén a lebegő darab a helyére (a vegig.jatszik keze koppint rá),
    a végén „Kész …!” és az ajtó felirata (4. szabály)."""
    l.js(vegig.GYORSIT % vegig.TEMPO)
    ok, lepes, megj = vegig.jatszik_tovabb(l)
    l.js(vegig.GYORSIT % 1)
    f = l.js("window.__SZO_F || []")
    nyit = l.belul("BH_HAZ[%s].nyit" % json.dumps(haz))
    helyere = sum(1 for s in f if "Tedd a helyére" in s)
    if not ok:
        J.hiba(OR, "piros", "szabaly:vegig:" + pid, "A mini világ végigjátszása elakadt — " + pid, "%d válasz után: %s" % (lepes, megj))
        return False
    if helyere < 4:   # az első darabot az elso_helyere() már a helyére tette; utána még 4 jár
        J.hiba(OR, "piros", "szabaly:darabok:" + pid, "SZABÁLY 2: nem minden állomás végén épül egy darab — " + pid,
               "„Tedd a helyére!” %d-szer (várt: 4 + az első) · feliratok: %s" % (helyere, " | ".join(f)[:300]))
    if not any(s.startswith("Kész ") for s in f):
        J.hiba(OR, "piros", "szabaly:kesz:" + pid, "SZABÁLY 3: a pálya végén nincs „Kész …!” — " + pid, " | ".join(f)[:300])
    if cel == 8 and nyit not in f:
        J.hiba(OR, "piros", "szabaly:ajto:" + pid, "SZABÁLY 4: a 8. tárgy után nem nyílik az új ajtó — " + pid,
               "várt felirat: „%s” · volt: %s" % (nyit, " | ".join(f)[:300]))
    naplo.append("szabály-őr: %s — 8. tárgy %d válasszal, feliratok: %s" % (pid, lepes, " | ".join(f)[:200]))
    return True


def egy_vilag(l, cim, pid, haz, J, mappa):
    def kepek(n, mi, nev):
        try: l.kep(os.path.join(mappa, "%s-%d-%s-%s.png" % (pid, n, mi, nev)))
        except Exception as e: J.naplo.append("szabály-őr: a kép nem készült el (%s %s): %s" % (pid, mi, e))
    # telefon: belépés, matek, „Tedd a helyére!” (7 kész tárggyal) — utána kilép, a lakott-szám 7 marad
    cel = min(8, l.belul("bhMax({ bhHaz: %s })" % json.dumps(haz)) or 8)   # épülő terem (BH_HAZ max): az utolsó kész tárgyig
    ujra(l, cim, TELEFON); lakott_allit(l, pid, cel - 1)
    if belepes(l, pid, J, kepek, "telefon"): elso_helyere(l, pid, J, kepek, "telefon")
    kilep(l)
    # laptop: ugyanez + végig a 8. tárgyig
    ujra(l, cim, LAPTOP); lakott_allit(l, pid, cel - 1)
    t0 = len(l.hibak)
    if belepes(l, pid, J, kepek, "laptop") and elso_helyere(l, pid, J, kepek, "laptop"):
        vegig_hetbol(l, pid, haz, J, J.naplo, cel)
    for h in l.hibak[t0:]:
        J.hiba(OR, "piros", "szabaly:konzol:%s:%s" % (pid, h["szoveg"][:60]), "Konzolhiba a mini világban — %s: %s" % (pid, h["szoveg"][:140]),
               h.get("verem", h["szoveg"])[:600])
    kilep(l)
    # újratöltés: a 8 kész tárgy megmaradt-e (3. szabály); kép: kész tárgy, laptop + telefon
    for meret, nev in ((LAPTOP, "laptop"), (TELEFON, "telefon")):
        ujra(l, cim, meret)
        n = lakott(l, pid)
        if n != cel and nev == "laptop":
            J.hiba(OR, "piros", "szabaly:megmarad:" + pid, "SZABÁLY 3: újratöltés után nincs meg a kész tárgy — " + pid,
                   "a lakott-szám a 8. tárgy után %s (várt: %d)" % (n, cel))
        l.js(kiskapu.INDIT % json.dumps(pid)); l.varj(LATSZIK, 6); l.pihen(0.8)
        kepek(4, "kesz-targy", nev)
        kilep(l)
    l.meret(*LAPTOP[:2]); l.js("window.__UC_GYORS = true")


def futtat(l, cim, J, jatszva=True, hol=(), kepmappa=None, resz=(0, 1)):
    """resz = (i, n): a végigjátszandó világok n részéből az i-edik (a rajzot csak a 0. nézi)."""
    if not l.js("!!(window.UC && UC.PALYAK)"): l.betolt(cim)
    if not l.js("!!document.querySelector('#kepernyo-fomenu.aktiv')"): indulas.profil_valaszt(l)
    vilagok = l.belul(VILAGOK)
    for pid, haz in sorted(vilagok.items()) if resz[0] == 0 else ():   # rajz: mindig, minden mini világ
        r = l.belul(SZ_JS.replace("SZ_HAZ", json.dumps(haz)).replace("SZ_PID", json.dumps(pid)))
        for h in r["hibak"]: J.hiba(OR, h["suly"], h["kulcs"], h["szoveg"], h["pelda"])
        s = r["stat"]
        J.naplo.append("szabály-őr (rajz): %s / %s — %d állapot, %d épülő darab, ebből %d fény-átmenetes, firka-szűrős elem: %d"
                       % (pid, haz, s["allapot"], s["darab"], s["atmenetes"], s["firka"]))
    ki = [p for p in sorted(vilagok) if jatszva or any(h in p.lower() or h in vilagok[p].lower() for h in hol)]
    ki = ki[resz[0]::resz[1]]
    if not ki:
        J.naplo.append("szabály-őr: végigjátszás kimaradt (gyors próba; --hol <pálya> vagy --csak szabaly vagy --teljes)")
        return
    mappa = kepmappa or os.path.join(ITT, "..", "gepi-jelentesek", "kepek", time.strftime("%Y-%m-%d_%H%M") + "_szabaly")
    os.makedirs(mappa, exist_ok=True)
    for pid in ki:
        try:
            egy_vilag(l, cim, pid, vilagok[pid], J, mappa)
        except Exception as e:
            J.hiba(OR, "sarga", "szabaly:motor:" + pid, "A szabály-őr elakadt — " + pid, str(e)[:200])
            try: ujra(l, cim, LAPTOP)
            except Exception: pass
    J.naplo.append("szabály-őr: %d mini világ végigjátszva, képek: %s" % (len(ki), os.path.relpath(mappa, os.path.join(ITT, ".."))))
