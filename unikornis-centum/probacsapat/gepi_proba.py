"""🤖 Gépi próba — token nélküli ellenőrző program (terv: terv/gepi-proba-terv.html, ✅ 1A 2A 3A).

Használat (a drills mappából):
    py -3 unikornis-centum\\probacsapat\\gepi_proba.py            gyors próba (minden kód-kör után, commit előtt)
    py -3 unikornis-centum\\probacsapat\\gepi_proba.py --teljes   teljes próba (hetente és stabil változat előtt)
    … --n 50          kevesebb feladat-minta pályánként (alap: 300)
    … --csak matek,szoveg   csak a megnevezett őrök (verzio, indulas, matek, piac, szoveg, kiskapu, vegig, szabaly, meret, mentes, ujonc, offline)
    … --hol odu,vasar       a gyors próba ② méret-, ⑤ kiskapu- és ⑥ végigjátszás-őre ezeket is nézi (az épp módosított
                            képernyő neve / pálya-id / pályatípus egy darabja, kisbetűvel is jó)

Gyors: ⑤ válaszformánként egy pályán (beírás, felmondás, maradékos, koppintós, dobogó) + bolt, bank, újratöltés;
⑥ végigjátszás egy rövid pályán; ⑥ mentés a legrégebbi és a legújabb kitalált mentéssel, képernyők nélkül;
② csak a --hol helyein.
Teljes: ② minden képernyőn és pályatípuson 4 méreten, ⑤ és ⑥ végigjátszás minden pályatípuson, ⑥ mentés minden
kitalált mentéssel, mindegyikkel a fő képernyők is.

A láthatatlan Edge üres, ideiglenes profillal fut, a felhő elzárva; semmi nem marad utána.
Adagokban fut (gepi\\sav.py); ha a próba maga akad el, az az adag egyszer újrakezdődik.
A teljes próba kész adagjai egy napig megmaradnak (.git\\uc-proba\\adagok): ha a próba megszakad, ugyanarra a játékra onnan folytatódik.
Élesítés: ne ezt indítsd, hanem az elesit.py-t — az futtatja, és csak tiszta próba után enged ki bármit.
Kimenet: egy-két sor összegzés ide, a részletek a gepi-jelentesek\\ mappába.
Kilépési kód: 1 = új 🔴 hiba (a gepi\\ismert.txt-ben nem szereplő) · 2 = a próba nem futott végig (nem a játék hibája).

Az őrök: ① indulás · ② méret · ③ matek · ④ szöveg · ⑤ kiskapu · ⑥ mentés + végigjátszás · ⑦ verzió (1–3. kód-kör, KÉSZ)
· ⑧ 📴 net nélkül (offline 2. kör: service worker, alvó felhőkert, ?friss)
· ⑨ újonc-menet (Újonc-bevezetés 4. kör: 14 szimulált gyakorlós nap minden osztállyal — csak --teljes / --csak ujonc)
· ⑩ piac (🏪 Piactér 2. kör: a bolt.js és a szamkor100.js gyártói, gyártónként n × 10 feladat, minden próbában)
· ⑪ szabály-őr (terv/SZABALYOK-mini-vilag.md D.: a mini világok rajza minden próbában; végigjátszás + 8 kép --teljes / --csak szabaly / --hol).
Új kitalált mentés egy régi változatból: gepi\\mentes_gyarto.py (lásd ott).
"""
import argparse, os, sys, time

ITT = os.path.dirname(os.path.abspath(__file__))
GEPI = os.path.join(ITT, "gepi")
sys.path.insert(0, GEPI)
import motor, sav, szoveg, verzio   # noqa: E402

OROK = ["verzio", "indulas", "matek", "piac", "szoveg", "kiskapu", "vegig", "szabaly", "meret", "mentes", "ujonc", "offline"]
ISMERT = os.path.join(GEPI, "ismert.txt")


def futas(teljes=False, csak=(), hol=(), n=300, ujonc=""):
    """Egy próba. Vissza: {kod, osszegzes, fajl, nemfutott, mp}; kod: 0 tiszta · 1 új piros · 2 nem futott végig."""
    egyedul = bool(csak)
    csak = set(csak) or set(OROK)
    fajta = "teljes" if teljes else "gyors"
    if csak != set(OROK): fajta += " (csak: %s)" % ", ".join(sorted(csak))
    if hol: fajta += " (hol: %s)" % ", ".join(hol)
    if ujonc and not teljes: fajta += " (újonc: %s)" % ujonc
    t0 = time.time(); ido = time.strftime("%Y-%m-%d_%H%M")
    J = motor.Jelentes(ISMERT); nem = []; szovegek = []
    motor.ebren(True)
    try:
        if "verzio" in csak:
            t = time.time(); verzio.futtat(motor.UC, J); J.naplo.append("verzió-őr: %.0f mp" % (time.time() - t))
        # a szöveg-őr a többi őr szövegeit olvassa: ha egyedül hívják, az indulás és a matek is kell hozzá
        kell = csak | ({"indulas", "matek"} if "szoveg" in csak else set())
        L = sav.adagok(kell, teljes, egyedul, hol, n, os.path.join(ITT, "gepi-jelentesek", "kepek", ido), ujonc)
        if L: szovegek, nem = sav.futtat(L, J, ISMERT, sav.raktar(n) if teljes else None)
        if "szoveg" in csak:
            szoveg.futtat(szovegek, J, GEPI); J.naplo.append("szöveg-őr: %d szöveg" % len(szovegek))
    finally:
        motor.ebren(False)
    mp = time.time() - t0
    mappa = os.path.join(ITT, "gepi-jelentesek"); os.makedirs(mappa, exist_ok=True)
    fajl = os.path.join(mappa, ido + "_" + fajta.split()[0] + ("-resz" if "csak" in fajta else "") + ".md")
    ossz = motor.ep(J.osszegzes(fajta))
    if nem: ossz = "⚠️ A próba nem futott végig (ez nem a játék hibája):\n" + "\n".join("  " + x for x in nem) + "\n" + ossz
    with open(fajl, "w", encoding="utf-8", newline="\n") as f:
        f.write(J.markdown(fajta, mp, ossz))
    kod = 1 if any(t["suly"] == "piros" for t in J.uj()) else 2 if nem else 0
    return {"kod": kod, "osszegzes": ossz, "fajl": fajl, "nemfutott": nem, "mp": mp}


def main():
    ap = argparse.ArgumentParser(description="🤖 Gépi próba")
    ap.add_argument("--teljes", action="store_true", help="teljes próba")
    ap.add_argument("--n", type=int, default=300, help="feladat-minta pályánként (alap: 300)")
    ap.add_argument("--csak", default="", help="vesszővel: " + ",".join(OROK))
    ap.add_argument("--hol", default="", help="gyors próbánál a ②⑤⑥⑪ ezeket is nézi (képernyő / pálya / típus darabja, vesszővel)")
    a = ap.parse_args()
    try: sys.stdout.reconfigure(encoding="utf-8")
    except Exception: pass
    csak = [x.strip() for x in a.csak.split(",") if x.strip()]
    if set(csak) - set(OROK): ap.error("ismeretlen őr: " + ", ".join(set(csak) - set(OROK)))
    r = futas(a.teljes, csak, [x.strip().lower() for x in a.hol.split(",") if x.strip()], a.n)
    print(r["osszegzes"])
    print("(%.0f mp · részletek: %s)" % (r["mp"], os.path.relpath(r["fajl"], os.path.dirname(motor.UC))))
    return r["kod"]


if __name__ == "__main__":
    sys.exit(main())
