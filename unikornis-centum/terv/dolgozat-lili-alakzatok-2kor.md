# Lili Alakzatok — 2. kódkör: a négy hiányzó forma

> ✅ **KÉSZ (12-04, 2. kódkör):** mind a négy forma a `src/terzar.js`-ben, a recept frissítve (4. lakat = „Sík”, a láda mind a 12-ből húz). Két teljes gépi végigjátszás + a hibafilmek képernyőképen megnézve.

✅ A producer (Gabi) 2026-12-04-én jóváhagyta: „mind a négy”. Határidő: **12-08**, a dolgozat **12-15**-én lesz.
Forrás: OH-MAT05TB 64–82. o., a Tudáspróba a 82. oldalon.

**Közös szabályok (a [[komponens-konzisztencia-review]] szerint):**
- Csak meglévő sablonból építünk: szó-lakatos zár (`tzSzavakSvg`), fogalom-film (`tzFilmLep`, `tzFilmTabla`, `tzVonalzo`), Kész lakat, zsák.
- Új UI csak ott készül, ahol eddig nem volt: a rácsos rajzlap.
- Jó válasznál nincs magyarázat. Hibánál fogalom-film szól, a tankönyvi fél mondattal.
- A „Nézd a filmet” mondat nem kerül a hibaüzenetbe.

## 1. `szakasz` — szakaszpárok négyzetrácson
- **Kép:** négyzetrács, rajta egy piros és egy kék szakasz.
- **Zár:** szó-lakatok, ugyanazok a szavak, mint az élpároknál, csak a „kitérők” nélkül (a síkban nincs kitérő):
  - nincs közös pontjuk;
  - egy közös pontjuk van;
  - párhuzamosak;
  - metszők;
  - merőlegesek.
- **Generátor:**
  - párhuzamos: azonos lépés (dx, dy), ahogy a tankönyv írja: „ugyanúgy emelkednek”;
  - merőleges: (dx, dy) → (−dy, dx), közös ponttal;
  - metsző, de nem merőleges;
  - nincs közös pontjuk, és nem is párhuzamosak.
- **Fogalom-film:**
  - párhuzamos: a lépések kiszámolva, a két szakaszon ugyanannyi lépés jobbra és fel;
  - merőleges: a lépések elfordulnak, és a derékszögű vonalzó beleillik;
  - metsző: a közös pont felvillan;
  - nincs közös pont: a két szakasz nem ér össze.

## 2. `sokszog` — igaz vagy hamis
- **Zár:** szó-lakatok, 4 állítással. A feladat: „Nyisd ki az igazakat!”
- **Állítás-bank a tankönyvből:**
  - minden négyzet téglalap;
  - nem minden téglalap négyzet;
  - a sokszöget szakaszok határolják;
  - a kör nem sokszög;
  - a téglalap szemközti oldalai párhuzamosak;
  - a téglalap szomszédos oldalai merőlegesek;
  - a téglalapnak 4 derékszöge van;
  - konvex és konkáv sokszög (a sziget-kép: a két pontot összekötő szakasz kimegy-e a sokszögből).
- **Kép:** egy kis rajz minden állításhoz.
- **Fogalom-film hibánál:** egy ellenpélda-rajz, a tankönyvi mondattal.

## 3. `racsrajz` — rajzolás négyzetrácson (új UI: koppintós rajzlap)
- **Feladatok:**
  - „Rajzolj egy a × b cm-es téglalapot!” (egy négyzet = 1 cm). A gyerek egymás után koppintja a négy sarkot, a vonal magától húzódik.
  - „Rajzolj az A ponton át párhuzamost” vagy „merőlegest” az adott szakaszhoz: a második végpontra koppint.
- **Működés:**
  - a már elhelyezett pont visszakoppintással törölhető;
  - Kész lakat.
- **Fogalom-film hibánál:** a lépések kiszámolva, például 3 jobbra, 5 fel.

## 4. `halo-hajt` — összehajtható-e kockává
- **Zár:** két lakat, Igen és Nem.
- **Hálók:**
  - a 11 kockaháló;
  - nem-hálók: 6 négyzet, ami nem hajtható össze.
- **Nehézség:** hány lap mozog egy hajtással. A pálya a könnyebbtől halad a nehezebb felé.
- **Hajtogatás csak a válasz UTÁN**, ellenőrzésként (a tervlap döntése): az animáció hajtásonként összehajtja, nem-hálónál megmutatja, hol fedi egymást két lap.

## Recept (Lili)
- **1. lakat, Alaprajz:** alaprajz.
- **2. lakat, Építmények:** kockaszám, hiány, szemből.
- **3. lakat, Testek:** lap–él–csúcs, élpár, háló-él, háló-hajt.
- **4. lakat, Sík:** szakasz, szög, sokszög, rácsrajz.
- **Láda:** mind a 12 formából 4, álló képen (a forgatás itt elfogy).

A pálya marad 20 feladat, zsákból húzva. A `lakatNev` frissül.

## Ellenőrzés
- Minden új formához gépi bevitel (`tzGepi`).
- Teljes gépi végigjátszás, kétszer.
- A hibafilmeket képernyőképen kell megnézni.
- Előtte csendes teszt.
