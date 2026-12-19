"""🤖 Gépi próba — ③ matek- és ⑩ piac-őr: a böngészőben futó matek.js / piac.js indítása és az eredmény átvétele."""
import os
import indulas

GEPI = os.path.dirname(os.path.abspath(__file__))


def _be(nev): return open(os.path.join(GEPI, nev), encoding="utf-8").read()


TIPUS_JS = _be("tipus.js")


def matek(l, cim, J, n):
    l.betolt(cim)
    r = l.js(indulas.BLOKK_JS + "\n" + TIPUS_JS + "\n" + _be("matek.js").replace("MATEK_N", str(n)))
    for h in r["hibak"]: J.hiba("matek", h["suly"], h["kulcs"], h["szoveg"], h["pelda"])
    for h in l.hibak:   # a pályák indítása közben jött konzolhibák
        J.hiba("indulás", "piros", "indulas:konzol:%s:%s" % (h["hol"], h["szoveg"][:60]),
               "Konzolhiba — %s: %s" % (h["hol"], h["szoveg"][:140]), h.get("verem", h["szoveg"])[:600])
    J.naplo.append("matek-őr: %d pálya, %d feladat" % (len(r["stat"]), sum(r["stat"].values())))
    return r["szovegek"]


def piac(l, cim, J, n):   # a Piactér láthatatlan gyártói (bolt.js, szamkor100.js): gyártónként n × 10 feladat
    l.betolt(cim)
    r = l.js(_be("piac.js").replace("PIAC_N", str(n * 10)))
    for h in r["hibak"]: J.hiba("piac", h["suly"], h["kulcs"], h["szoveg"], h["pelda"])
    J.naplo.append("⑩ piac-őr: %d feladat (%s)" % (sum(r["stat"].values()), ", ".join("%s %d" % (g, d) for g, d in r["stat"].items())))
