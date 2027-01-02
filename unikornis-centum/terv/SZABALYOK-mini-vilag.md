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
| 14 | **Minden pályának van rögzített célja: 2–3 mondat arról, mit akarunk megtanítani vele.** A cél tudásrészekre bomlik, és minden lépcsőnél, minden segítségnél ott áll, melyik tudásrészt adja át. | A producer (2027-01-01): mostantól minden pályánál legyen megfogalmazott cél, és a segítségnél is, hogy melyik tudásrészt akarjuk átadni. Így egyetlen új feladat vagy segítség sem viszi el a pályát más irányba. | Tervlap: legelöl „A pálya célja” (`id="palyacel"`), a lépcsők táblájában „Tudásrész: …”. Kód: a cél a pálya leírásának kötelező mezője (`RECEPT`: `palyacel`), a tudásrész a feladatfajtáé (`tanit`), és a segítség ezt örökli (`jatek-meta-terv.html`, 7–8. pont). ✅ Cél nélküli új pálya nem mehet ki: a recept-őr (`probacsapat/gepi/recept.py`) minden élesítés előtt ellenőrzi a `palyacel` mezőt. A régi pályáknál addig a fájl fejlécében `PÁLYACÉL: …` áll. A célt a producer hagyja jóvá. Új lépcső, feladat vagy segítség előtt: melyik tudásrészt szolgálja? Ha egyiket sem, kimarad, vagy a célról kell beszélni a producerrel. Régi pályánál akkor pótoljuk, amikor legközelebb hozzányúlunk. Minta: `dupla-kiszallo-tervlap.html`, `src/kiszallo.js`. |
| 15 | **Minden pályának saját hangvilága van:** a helyhez illő, halk zene szól, hangja van a mozdulatnak (a kártya suhog, az érme csendül), és hang kíséri a jó megoldást. | A producer (2027-01-02): a darts hanghatásai beváltak, ezek előnyeit a többi pályán is használjuk. | Tervlap: „Hangok” táblázat (zene · mozdulat · jó válasz · elkészült tárgy). Kód: a recept kötelező mezője: `hang: { zene, mozdulat, jo }`; nélküle a recept-őr nem engedi ki a pályát. **Így készül:** a hangot a böngésző állítja elő, a dallam saját szerzemény (stílust követhet, ismert dallamot nem). A zenének külön kapcsolója van, és a játék hang-kapcsolójával együtt hallgat. Számolás közben halkabb, felolvasás alatt elhalkul, kilépéskor elhallgat. Amit a hang jelez, az a képen is látszik (9. pont). **Közös hangkészlet:** a hangmotor egy helyen van, a pálya csak a saját dallamát és hangjait adja hozzá; a második használatkor a `src/dobo-hang.js` motorja közös modulba kerül, másolni nem szabad. Minta: Célbadobó. Régi pályánál akkor pótoljuk, amikor legközelebb hozzányúlunk. |
| 16 | **A kép vezeti a játékot, nem a szöveg.** Legfeljebb egy-két tanító feladat vagy bevezető szólhat hosszabban. Utána nincs felesleges írás és beszéd: a kép mutatja, mi a dolga a gyereknek, és egy rövid utasítás elég. | A producer (2027-01-02): „amikor nem kell, ne legyen felesleges írás vagy beszéd”. Aki már tudja, mi jön, azt a szöveg csak lassítja. | Tervlap: minden lépcsőnél két oszlop: mit ír és mond az első egy-két feladatnál, és mi marad utána. Ami utána marad: a feladat adatai és legfeljebb öt szó („7-től 18-ig. Hány számjegy?”). Szöveges feladatnál a szöveg maga a feladat, az megmarad. Kód: a recept kötelező mezője: `tanito: 1` vagy `2`, gyerekenként számolva; nélküle a recept-őr nem engedi ki a pályát. Próba: a harmadik feladatnál a feliratot letakarva is kiderül-e, hová kell nyúlni? Ami bármikor szólhat: a kért segítség és a hiba magyarázata, de az is röviden. A „Halld újra” mindig az egész feladatot mondja. A rövid utasítás némán is elég (9. pont). A darts a maga három alkalmával marad, a 2-es felső határ az új pályákra szól. |
| 17 | **Ami mozog, annak teste van.** Ha egy tárgy vagy figura forog, fordul vagy kinyílik, közben is tömör marad: látszik az oldala, az eleje és a háta. Soha nem lapul össze csíkká. | A producer (2027-01-02, Kincstár): a zenélő doboz búrájában a forgó ló papírvékonnyá vált. „Ami mozog, annak kell legyen teste.” Az összelapuló figura nem tárgynak, hanem kivágott papírnak látszik. | Rajzterv: minden forgó vagy forduló dolog legalább négy helyzetben lerajzolva (oldalról, félig elfordulva, szemből, hátulról), és az 5. lépés képe akkor is jó legyen, amikor a tárgy a legkeskenyebb. Kód: figurát vagy tárgyat `scaleX`-szel „forgatni” tilos; szögenként újrarajzolva (minta: `forgoLo`, `utca-rajzok/kastely-kin-targyak.js`) vagy részenként mozgatva fordul (minta: a pénzverő karja, `golyoe` / `golyoh`: a golyó kerek marad, és a közelebbi előre kerül). Ami a valóságban is vékony (kártya, papírlap, zászló, lepkeszárny), az elfordulhat laposan. Az új rajzokra szól; régi pályán a producert kérdezzük meg, mielőtt átrajzoljuk. |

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

6. Új pálya csak pályacéllal, hanggal és a beszélős feladatok számával mehet ki (14–16. pont): `gepi/recept.py`, minden élesítés előtt lefut.
7. ⏳ Még nincs kész: végigjátszáskor a harmadik feladattól a felirat legfeljebb öt szó (16. pont), és a jó válasznál tényleg megszólal a hang (15. pont). Addig ezt a kódkör végén kézzel nézem meg.

Ha bármelyik hiányzik: a próba piros, és ezt jelzem a producernek, mielőtt átadnám a pályát.

## E. Mikor „kész” egy pálya belseje

Csak akkor mondom, hogy kész, ha:
1. a gépi szabály-őr zöld;
2. négy képernyőkép (belépés · matek · „Tedd a helyére!” · kész tárgy) laptopon és telefonon elment a producernek, MIELŐTT élőben megnézi;
3. a konzol tiszta, a `?v=` verziójel a `game.js`-en és a `style.css`-en is emelve.
