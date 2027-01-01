# ⛔ Szabálylista: mini világ (minden pálya belseje)

*Jóváhagyta a producer 2026-12-13-án, a Csengőkert élő megnézése után. Minden tervlap, rajzterv, kódkör és Sonnet-átadás EZZEL indul és EZZEL zárul.
Egy szabály = mit · miért · hogyan ellenőrizzük. Ha egy pálya bármelyiktől eltérne, azt külön, kimondott kérdésként kell feltenni a producernek, nem egy „mind A” csomagban.*

## A. A szabályok

| # | Szabály | Miért | Hogyan ellenőrizzük |
|---|---|---|---|
| 1 | **Minden pálya mini világ, ösvény soha** (új pályánál sem). Bent 8 tárgy épül, utána új ajtó nyílik. | Az ösvényen a gyerekek azt nézték, mennyi van még hátra. | Tervlap: van-e belső (`BH_HAZ` / `BELSO`). Gépi: a pálya nem ösvény-nézetben indul. |
| 2 | **Állomás végén kilépünk a matekból, és a gyerek maga építi meg elemekből a soron lévő tárgyat** (a 8-ból az aktuálisat; tárgyanként 5 elem). Az elem lebeg, a helye lüktet, „Tedd a helyére!”, egy koppintás, nincs időkorlát. | Általános szabály (a babaháznál kimondva, a producer szerint mindenhol így): a gyerek épít, nem kap. | Gépi szabály-őr (C. pont): kilépés → lebegő elem → koppintás → a helyén marad. Képernyőkép: „Tedd a helyére!”. |
| 3 | **A kirakott tárgy megmarad, és minden kirakás más tárgy.** Újratöltés után is ott van. **A félkész tárgy is megmarad** (12-28): a gyerek onnan folytatja, ahol abbahagyta. | Unalmas mindig ugyanazt kirakni; a gyűlő tárgyból látszik, hogy a gyerek épített. | Gépi: újratöltés után a kész elemek száma ugyanaz. Új teremnél: ami a kirakott darabok kinézetét adja (`J.…`), az a `TA_FEL_TERV` listába is kell (tetoablak.js), és próbáld ki: 2 darab → vissza → újra be. |
| 4 | **8 tárgy után új ajtó, variált tárgyakkal** (szín, hely, elrendezés, méret). Nem mindig éjszakai változat. | Új rész, új látvány. | Gépi: a 8. tárgy után nyitható az ajtó. Rajzterv: a 2. rész ötletei. |
| 5 | **A hátralévő nem látszik.** Csak a meglévő látszik, a következő legfeljebb halványan dereng. Üres helyek, darabszám nincs. | Ugyanaz, mint az 1. pontnál. | Képernyőkép: belépéskor nincs üres keret vagy számláló. |
| 6 | **Kint marad a falu, bent FANTASY = SZÉPEN RAJZOLT.** Valódi tárgy (virág, fa, patak) is lehet. A mérce a varázsalak, Bogyó + Cici és a cica-holmik rajzolt stílusa. | A producer: „a fantasy azt jelenti nálunk, hogy szépen rajzolt”. A Csengőkert a kinti falu technikájával készült, ezért nem volt szép. | Rajzterv: stílusminta a mintarajz mellett, előbb ezt hagyja jóvá a producer. Gépi: a B. pont tiltásai. |
| 7 | **A tárgyak illenek a helyhez; ami épül, az a kép főszereplője:** nagy, középen, minden lépésnél jól látható változás. | Ne legyen összevissza díszlet, a lényeg ne maradjon kicsi. | Rajzterv: minden tárgynál „miért van itt?”. Képernyőkép: a kész elem jól látszik. |
| 8 | **Lakó bent alapból nincs; a végén a varázsalak.** Mozog a világ (lepke, fény, víz, lengés). | A lakó ritkaság; a mozdulatlanságot a gyerekek kinevetik. | Rajzterv + képernyőkép. |
| 9 | **Hang nélkül is érthető:** a felirat kimondja a mozdulatot, a tárgy lüktet. Jó válasznál csak „Igaz!”. | A gyerek egyedül játszik, sokszor némítva. | Csendes böngészős próba. |
| 10 | **A matek a közös modulban marad** (pl. `racs.js`), a mini világ csak horgokon át kapcsolódik. Egy feladattípus = egy sablon. | Stabil alap; ne csússzon szét. | Kódátnézés: a pálya fájlja nem írja újra a vázat. |
| 11 | **Ami ugyanannak számít, az a képen is váljon ugyanazzá**, a gyerek döntése UTÁN, a szeme előtt (pl. az egyforma ládák csökkenő sorba csúsznak). Közben nem rendez. Ahol a sorrend számít, ott a tárgyak legyenek különbözők (színes ládák); ahol nem, ott egyformák. | Ha a felirat és a kép mást mond, a gyerek a képnek hisz (Gergő, 2026-12-19: a ládás képből felnőttként sem látszott, hogy a sorrend nem számít). Ha felnőttnek nem nyilvánvaló, az a kép hibája. | Tervlap: minden „hányféle?” vagy „ugyanaz-e?” feladatnál „mi számít ugyanannak, és ez látszik-e?”; az ábra nem sugallja-e, amit a feladat tagad. **Bálterem:** nem gépiesen, az ottani beszélgetéssel (felezés, kezek, köd) együtt értelmezendő, kimondott kérdésként a producernek. |
| 12 | **Minden segítség egyetlen egyszerű állítást ad át.** Mielőtt a segítség készül, ki kell mondani: mi az az egyszerű állítás, ami megmagyarázza a tanítandó matematikai egység lényegét? A segítség minden kérdése ehhez vezet, a végén a játék ki is mondja. Változatnál (pl. kétszer → háromszor annyi) az állítás a feladathoz igazodik, a lényeg ugyanaz marad. | A producer (2026-12-29, Képcsarnok): a segítség lépésről lépésre jó számokhoz vezetett, de nem derült ki belőle, miért pont azt kell kiszámolni, így más számokkal a gyerek elakadt volna. | Tervlap: minden lépcsőnél az első sor „Az állítás: …”, gyereknyelven, számok nélkül. Próba: minden kérdésnél megválaszolható-e a segítségből, hogy „miért pont ezt számoljuk?”. |
| 13 | **A segítség mondatai egy világszínvonalú matektanár mondatai legyenek,** olyané, aki Róka Sándort tekinti példaképének: rövid, játékos, és inkább jó kérdés, mint magyarázat. A végeredményt a gyerek mondja ki. | A producer (2026-12-29): a mondatok készítésekor ebből kell kiindulni. | Minden mondatnál: elmondaná-e így egy ilyen tanár az osztály előtt? Kérdéssé alakítható-e a magyarázat? Van-e benne kép vagy szó, ami megmarad („előnnyel indult”)? |
| 14 | **Minden pályának van rögzített célja: 2–3 mondat arról, mit akarunk megtanítani vele.** A cél tudásrészekre bomlik, és minden lépcsőnél, minden segítségnél ott áll, melyik tudásrészt adja át. | A producer (2027-01-01): mostantól minden pályánál legyen megfogalmazott cél, és a segítségnél is, hogy melyik tudásrészt akarjuk átadni. Így egyetlen új feladat vagy segítség sem viszi el a pályát más irányba. | Tervlap: legelöl „A pálya célja” (`id="palyacel"`), a lépcsők táblájában „Tudásrész: …”. Kód: a cél a pálya leírásának kötelező mezője (`RECEPT`: `palyacel`), a tudásrész a feladatfajtáé (`tanit`), és a segítség ezt örökli (`jatek-meta-terv.html`, 7–8. pont). A kapu feladata, hogy cél nélküli új pálya ne mehessen ki; ⏳ a mező és az ellenőrzés még nincs kész, addig a fájl fejlécében `PÁLYACÉL: …` áll. A célt a producer hagyja jóvá. Új lépcső, feladat vagy segítség előtt: melyik tudásrészt szolgálja? Ha egyiket sem, kimarad, vagy a célról kell beszélni a producerrel. Régi pályánál akkor pótoljuk, amikor legközelebb hozzányúlunk. Minta: `dupla-kiszallo-tervlap.html`, `src/kiszallo.js`. |

## B. Szépen rajzolt: a rajz ismérvei (a 6. szabályhoz)

Minden belső tárgy, és mindenekelőtt a gyerek által épített, megmaradó tárgy:
- **sima, folyó ívek**, belül **firka-szűrő nélkül** (a firka a KINTI falu technikája);
- **egybefüggő körvonal**, nem egymásra tett körök és ellipszisek (a lomb, a test, a szirom egy alak);
- **fény-átmenet**: felül fény, alul árnyék; **peremfény**;
- **kitöltött, elvékonyodó alakok** (szár, levél, farok, inda), nem egyforma vastag vonal;
- a mintarajz mellé téve ugyanannak a világnak tűnik.

Tilos bent: `filter` firka-szűrő (pl. `ck-firka`, `firka`), a fő tárgy lapos, egyszínű kitöltése, körhalmazból rakott lomb vagy test.

## C. Rajz-építőkockák (közös készlet)

- A belső rajzok **közös építőkockákból** állnak össze: körvonal-réteg, fény-átmenet, peremfény, levél, szirom, inda, csengő, kő, víz, fény, lebegő szikra stb. A közös eszköz eleve a szép változatot adja, így egy új tárgy nem lehet lapos.
- ⚠️ **A készlet mindig bővüljön, ne laposodjon el a képvilág** (a producer, 12-13): az építőkockák már most használhatók, de **nem azon az áron, hogy nem készülnek új tárgyak**. Minden új hely kapjon saját, új rajzokat is; ami jó bennük, az új építőkockaként bekerül a készletbe. Egy új hely soha ne csak a meglévő kockák újrarakása legyen. Rajzterven: tárgyanként jelölve, mi új és mi a készletből jön.
- Kiindulás: `src/cica-holmi.js`, `src/fantasy-holmik.js`, `src/fantasy.js` (varázsalak).

## D. A gépi szabály-őr (a `probacsapat/gepi_proba.py` része lesz)

Minden mini világos pályán, gépi végigjátszással:
1. Belépéskor a mini világ látszik, nem ösvény (1. pont).
2. Az állomás végén kilép a matekból, megjelenik a lebegő elem és a „Tedd a helyére!” (2. pont).
3. Koppintás után az elem a helyén marad; újratöltés után is (3. pont).
4. A 8. tárgy után nyitható az új ajtó (4. pont).
5. A belső rajzban nincs firka-szűrő, és az épülő tárgyon van fény-átmenet (6. pont, B. rész).

Ha bármelyik hiányzik: a próba piros, és ezt jelzem a producernek, mielőtt átadnám a pályát.

## E. Mikor „kész” egy pálya belseje

Csak akkor mondom, hogy kész, ha:
1. a gépi szabály-őr zöld;
2. négy képernyőkép (belépés · matek · „Tedd a helyére!” · kész tárgy) laptopon és telefonon elment a producernek, MIELŐTT élőben megnézi;
3. a konzol tiszta, a `?v=` verziójel a `game.js`-en és a `style.css`-en is emelve.
