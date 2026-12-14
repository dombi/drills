"""🤖 Gépi próba — token nélküli ellenőrző program (terv: terv/gepi-proba-terv.html, ✅ 1A 2A 3A).

Használat (a drills mappából):
    py -3 unikornis-centum\\probacsapat\\gepi_proba.py            gyors próba (minden kód-kör után, commit előtt)
    py -3 unikornis-centum\\probacsapat\\gepi_proba.py --teljes   teljes próba (élesítés előtt)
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
Kimenet: egy-két sor összegzés ide, a részletek a gepi-jelentesek\\ mappába.
Kilépési kód: 1, ha van új 🔴 hiba (a gepi\\ismert.txt-ben nem szereplő).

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
import motor, indulas, szoveg, verzio, kiskapu, meret, mentes, vegig, offline, ujonc, szabaly   # noqa: E402

OROK = ["verzio", "indulas", "matek", "piac", "szoveg", "kiskapu", "vegig", "szabaly", "meret", "mentes", "ujonc", "offline"]
TIPUS_JS = open(os.path.join(GEPI, "tipus.js"), encoding="utf-8").read()


def main():
    ap = argparse.ArgumentParser(description="🤖 Gépi próba")
    ap.add_argument("--teljes", action="store_true", help="teljes próba (élesítés előtt)")
    ap.add_argument("--n", type=int, default=300, help="feladat-minta pályánként (alap: 300)")
    ap.add_argument("--csak", default="", help="vesszővel: " + ",".join(OROK))
    ap.add_argument("--hol", default="", help="gyors próbánál a ②⑤ ezeket is nézi (képernyő / pálya / típus darabja, vesszővel)")
    a = ap.parse_args()
    try: sys.stdout.reconfigure(encoding="utf-8")
    except Exception: pass
    fajta = "teljes" if a.teljes else "gyors"
    csak = set(x.strip() for x in a.csak.split(",") if x.strip()) or set(OROK)
    if csak != set(OROK): fajta += " (csak: %s)" % ", ".join(sorted(csak))
    hol = [x.strip().lower() for x in a.hol.split(",") if x.strip()]
    if hol: fajta += " (hol: %s)" % ", ".join(hol)
    t0 = time.time()
    J = motor.Jelentes(os.path.join(GEPI, "ismert.txt"))
    szovegek = []

    if "verzio" in csak:
        t = time.time(); verzio.futtat(motor.UC, J); J.naplo.append("verzió-őr: %.0f mp" % (time.time() - t))

    if csak & {"indulas", "matek", "piac", "szoveg", "kiskapu", "vegig", "szabaly", "meret", "mentes", "ujonc", "offline"}:
        k = motor.Kiszolgalo(); e = None
        try:
            e = motor.Edge(); l = e.uj_lap(); l.meret(1366, 768)
            if "indulas" in csak or "szoveg" in csak:
                t = time.time(); szovegek += indulas.futtat(l, k.cim(), J)
                J.naplo.append("indulás-őr: %.0f mp" % (time.time() - t))
            tipusok = None   # {pályaId: pályatípus} — a ② és ⑤ típusonként egy pályát néz
            if "matek" in csak or "szoveg" in csak:
                t = time.time(); tol = len(l.hibak)
                if "indulas" not in csak and "szoveg" not in csak: l.betolt(k.cim())
                kod = indulas.BLOKK_JS + "\n" + TIPUS_JS + "\n" + \
                      open(os.path.join(GEPI, "matek.js"), encoding="utf-8").read().replace("MATEK_N", str(a.n))
                r = l.js(kod)
                for h in r["hibak"]:
                    J.hiba("matek", h["suly"], h["kulcs"], h["szoveg"], h["pelda"])
                for h in l.hibak[tol:]:   # a pályák indítása közben jött konzolhibák
                    J.hiba("indulás", "piros", "indulas:konzol:%s:%s" % (h["hol"], h["szoveg"][:60]),
                           "Konzolhiba — %s: %s" % (h["hol"], h["szoveg"][:140]), h.get("verem", h["szoveg"])[:600])
                szovegek += r["szovegek"]; tipusok = r.get("tipusok")
                J.naplo.append("matek-őr: %d pálya, %d feladat, %.0f mp" % (len(r["stat"]), sum(r["stat"].values()), time.time() - t))
            if "piac" in csak:   # ⑩ a Piactér láthatatlan gyártói (bolt.js, szamkor100.js): gyártónként n × 10 feladat
                t = time.time()
                if not l.js("!!(window.UC && UC.PALYAK)"): l.betolt(k.cim())
                r = l.js(open(os.path.join(GEPI, "piac.js"), encoding="utf-8").read().replace("PIAC_N", str(a.n * 10)))
                for h in r["hibak"]:
                    J.hiba("piac", h["suly"], h["kulcs"], h["szoveg"], h["pelda"])
                J.naplo.append("⑩ piac-őr: %d feladat (%s), %.0f mp" % (sum(r["stat"].values()),
                               ", ".join("%s %d" % (g, d) for g, d in r["stat"].items()), time.time() - t))
            if csak & {"kiskapu", "vegig", "meret"} and not tipusok:
                if not l.js("!!(window.UC && UC.PALYAK)"): l.betolt(k.cim())
                tipusok = l.js(TIPUS_JS + "\ntipusokGyujt()")
            if "kiskapu" in csak:
                t = time.time(); kiskapu.futtat(l, k.cim(), J, tipusok, a.teljes, hol)
                J.naplo.append("kiskapu-őr: %.0f mp" % (time.time() - t))
            if "vegig" in csak:
                t = time.time(); szovegek += vegig.futtat(l, k.cim(), J, tipusok, a.teljes, hol)
                J.naplo.append("végigjátszás: %.0f mp" % (time.time() - t))
            if "szabaly" in csak:   # ⑪ mini világok: rajz mindig; végigjátszás + 8 képernyőkép a teljes próbában / --csak / --hol helyein
                t = time.time(); szabaly.futtat(l, k.cim(), J, a.teljes or (bool(a.csak) and not hol), hol)
                J.naplo.append("⑪ szabály-őr: %.0f mp" % (time.time() - t))
            if "meret" in csak and not a.teljes and not hol:
                J.naplo.append("méret-őr: kimaradt (gyors próba --hol nélkül; a teljes próba mindent néz)")
            elif "meret" in csak:   # utoljára: a méretváltás és a kiskapu-próba vásárlásai a többi őrt ne zavarják
                t = time.time()
                meret.futtat(l, k.cim(), J, tipusok, os.path.join(ITT, "gepi-jelentesek", "kepek", time.strftime("%Y-%m-%d_%H%M")),
                             None if a.teljes else hol)
                J.naplo.append("méret-őr: %.0f mp" % (time.time() - t))
            if "mentes" in csak:   # utoljára: teli mentéseket tölt be (a végén üríti)
                t = time.time(); mentes.futtat(l, k.cim(), J, a.teljes)
                J.naplo.append("mentés-őr: %.0f mp" % (time.time() - t))
            if "ujonc" in csak and (a.teljes or a.csak):   # ⑨ ≈ 8–10 perc: a gyors próbában nem fut
                t = time.time(); szovegek += ujonc.futtat(e, J)
                J.naplo.append("⑨ újonc-menet: %.0f mp" % (time.time() - t))
            if "offline" in csak:   # a legvégén: a saját szerverét leállítja (ez a „nincs net”), egy új lapon
                t = time.time(); offline.futtat(e, J)
                J.naplo.append("📴 net nélkül-őr: %.0f mp" % (time.time() - t))
        except Exception as hiba:
            J.hiba("motor", "piros", "motor:%s" % type(hiba).__name__, "A gépi próba maga akadt el: %s" % str(hiba)[:200], "")
        finally:
            if e: e.leall()
            k.leall()

    if "szoveg" in csak:
        t = time.time(); szoveg.futtat(szovegek, J, GEPI)
        J.naplo.append("szöveg-őr: %d szöveg, %.0f mp" % (len(szovegek), time.time() - t))

    ido = time.time() - t0
    mappa = os.path.join(ITT, "gepi-jelentesek"); os.makedirs(mappa, exist_ok=True)
    fajl = os.path.join(mappa, time.strftime("%Y-%m-%d_%H%M") + "_" + fajta.split()[0] + ("-resz" if "csak" in fajta else "") + ".md")
    with open(fajl, "w", encoding="utf-8", newline="\n") as f:
        f.write(J.markdown(fajta, ido))
    print(J.osszegzes(fajta))
    print("(%.0f mp · részletek: %s)" % (ido, os.path.relpath(fajl, os.path.dirname(motor.UC))))
    return 1 if any(t["suly"] == "piros" for t in J.uj()) else 0


if __name__ == "__main__":
    sys.exit(main())
