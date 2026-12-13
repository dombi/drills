# HANDOVER — új ház-belső bekötése (16a, ösvény → ház-belső)


> ⛔ **Előbb olvasd el: `terv/SZABALYOK-mini-vilag.md`** (a mini világ általános szabályai, 2026-12-13). Ha ez a recept bármiben eltér tőle, a szabálylista az érvényes.
Recept a Sonnet-subagentnek. A fő (Opus) beszélgetés indítja, és utána átnézi.
Minta: a Kis és a Nagy gombaház (`src/belso.js` eleje, `BELSO.kisgomba` / `BELSO.nagygomba`).
Ez a recept a **gombaház-módhoz** készült: 5 tárgy, 4 szentjánosbogár állomásonként, 8 apróság.
Nem erre való a darabos mód (tölgy) és a szabadtéri mód (rét): azokat Opus csinálja.

## Mikor használható

Csak akkor, ha a pályán **Rajt + 4 állomás + Odú-küszöb, mindegyik `darab: 4`** (constants.js), ÉS
a producer már jóváhagyta a ház **rajztervét** (`Matekos\allomasok-16a-<ház>-rajzterv.html`).
A rajzterv SVG-je a forrás: a subagent csak átülteti a kódba, nem tervez újat.

## A fő beszélgetés teendői (Opus), a subagent előtt

1. `git fetch` + `git status` a `drills`-ben (tiszta legyen). Stabil tag, ha az előző élő megnézés jó volt.
2. Döntsd el, és írd be a promptba: ház-id (pl. `favago`), pálya-id (pl. `tizesek`), a rajzterv fájl útja és
   a jóváhagyott változat száma.
3. Indítsd: `Agent`, `model: "sonnet"`, a lenti prompttal (a `<…>` részeket kitöltve).

## PROMPT a subagentnek (ezt másold be)

```
Feladat: az Unikornis Centum játékban a(z) <PÁLYA-ID> pálya ne a kanyargós ösvényen fusson, hanem a(z) <HÁZ-ID>
ház belsejében, pontosan úgy, mint a Kis gombaház (BELSO.kisgomba). Ne tervezz semmit: a kinézet a jóváhagyott
rajztervből jön: <RAJZTERV ÚTJA>, <N>. változat. A játék a C:\Users\Dombi-NyárádiGabriel\drills\unikornis-centum mappában van.

Olvass célzottan (Grep + sor-tartomány), ne egész fájlokat:
- src/belso.js 1–160. sor (BELSO.kisgomba = a minta), 143–200. sor (ablakok, aprosagok formája).
- a rajzterv HTML-ből csak a jóváhagyott változat SVG-jét.
Ne olvasd és ne módosítsd: engine-logic.js, renderer.js, osveny.js, a belso.js közös motorját (a BELSO tábla utáni
függvényeket), game.js (generált).

Pontosan ezt csináld:
1. src/belso.js: új sor a BELSO táblában, a BELSO.nagygomba után, egy fejléc-kommenttel (ház neve, pálya-id,
   a rajzterv útja, a változat). Mezők: fal, padlo (ha van), opcionálisan hideg/meleg/feny (ha a rajzterv
   hűvösből melegbe vált), hatter() (a háttér SVG-je 1200×560-as vásznon, a padló teteje y≈340–365 körül;
   a bejárati ajtó egy <g id="bl-ajto"> csoportban), ajto: [x,y] (az unikornis helye bent az ajtó előtt),
   kint: [x,y] (az ajtónyílás), lampa: [x,y] (a cél tárgy pontja), cel() (a cél rajza; a fénylő rész
   id="bl-izzo", az egész id="bl-lampa", mint a Kis gombaháznál; ha a rajzterv mást mond, kérdezz vissza,
   ne találj ki új id-t), targyak: pontosan 5 elem {nev, x, y, rx, ry, all:[x,y], rajz(m)}, az 5. elem
   fekhely: true. rajz(m)-ben a fő forma blAttr(m, szín)-t kap, a részletek csak akkor, ha m !== "korv".
2. Ugyanott, a BELSO.nagygomba.ablakok sor után: BELSO.<HÁZ-ID>.ablakok = [[x, y, r, keretszín], …] a rajzterv
   ablakai szerint (ha nincs ablak, kérdezz vissza).
3. A nagygomba.aprosagok után: BELSO.<HÁZ-ID>.aprosagok = 8 db {nev, x, y, rajz()} a rajzterv sorrendjében,
   egy egysoros kommenttel a nevek sorával. Mozgás az ismert osztályokkal: bl-leng, bl-ring, bl-goz, bl-pislog, bl-madar.
4. src/constants.js: a(z) <PÁLYA-ID> pálya objektumába (az `id:` sor után) ugyanolyan sor, mint a kisgombánál:
   belso: "<HÁZ-ID>",   /* 🏠 16a: … (belso.js); ha kiveszed, a régi ösvény jön vissza */
5. src/helyek.js: a(z) <HÁZ-ID> hely sorába ajto: [x, y] — a ház ajtajának helye a közelkép-képen, 0–1 törtben
   (a kép: kepek/<a hely kep mezője>.*; nézd meg a képet). Ha nem tudod pontosan, írj 2 tizedesre egy jó
   tippet, és jelezd a jelentésben.
6. A 2. szoba (ajto2, szobak) MOST NEM kell.
7. index.html: a game.js?v= számát emeld (ÉÉÉÉHHNN-n, mai dátum, n = a mai következő).
8. Építés és ellenőrzés: `python build.py` a unikornis-centum mappában, aztán `node --check game.js`.
   Hibánál javítsd, amíg tiszta nem lesz.
9. NE commitolj, ne pusholj, ne nyiss böngészőt.

Jelentés (rövid, max 15 sor): mely fájlokat és sorokat módosítottad; ahol eltértél a rajztervtől vagy
bizonytalan voltál (helyek.js ajtó-pont, színek, koordináták); a build és a node --check eredménye.
```

## Átnézés (Opus), a subagent után

1. `git diff --stat`, majd a diff célzottan: csak belso.js (új sor + ablakok + aprosagok), constants.js (1 sor),
   helyek.js (1 mező), index.html (`?v=`), game.js (generált). Ha máshoz is hozzányúlt, vissza.
2. Ellenőrizd: 5 tárgy, az utolsó `fekhely: true`; a tárgyak `all` pontjai a padlón, a válasz-sáv fölött
   (laptopon a kép alsó harmadát takarja → semmi fontos ne legyen y > ~420 alatt); 8 apróság; `id="bl-ajto"`,
   `bl-lampa`, `bl-izzo` megvan; a rajzterv színei.
3. Csendes gépi próba ([[uc-teszt-modszer]], némítva, háttérben): egy teljes végigjátszás + egy kerülő (lilás bogár),
   a 2. belépés (új napszak, apróság csillan). A Kis gombaház is induljon.
4. Commit (szerző mrzslf), push. Memória: `allomasok-megjelenitese-palyan-belul` 1 sor.
5. Producernek: nyitómondat az élő megnézéshez: „<Ház>: élő megnézés. Ezt láttam: …”

## Napló (subagent-próbák)

| Dátum | Ház / pálya | Javítás az átnézéskor | Tanulság |
|---|---|---|---|
| 2026-12-05 | Pince / erdo-melye (rajzterv: csak az áttekintő vázlat) | semmi kódhiba; a lépcső rajza nyers | Sonnet jól beköt; a gépen nincs node → a `node --check` elmarad; build: `PYTHONIOENCODING=utf-8 py -3 build.py`; gépi próbán a tárgy letétele = kattintás a `[data-bl=targy]`-ra |
| | | | |
