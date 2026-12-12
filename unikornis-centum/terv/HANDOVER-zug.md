# HANDOVER: egy Kanyargó utcai szabadtéri zug a közös zug-motoron (Sonnet-recept)

Opus írta 2026-12-12-én, a Fénykéve-tisztás (`src/fenykeve.js`, commit `1ec5834` + `2009f2a`) mintájára.
A Körtefa koronához készült, de az Ugrókövekhez (`lepegeto`) és a Kerítésen túlhoz (`atlepo`) is ez a recept: csak a 3. rész cserélődik.

## 1. Mit csinálsz, és mihez NE nyúlj

- Egy új fájlt írsz: `src/<zug>.js`, a `src/fenykeve.js` szerkezetét követve, szakaszról szakaszra (fejléc-komment → rajz-segédek → 8 holmi → állapot + cél-réteg → horgok → nappali szoba → éjszakai szoba → `BELSO.<kulcs> = …; blSzobak("<kulcs>");`).
- **Ne módosítsd:** `src/zug.js`, `src/belso.js`, `src/bokros-kert.js`, `src/fenykeve.js`, `game.js` kézzel (generált fájl!).
- **Bekötés (3 sor):**
  1. `src/constants.js`: a pálya objektumába `belso: "<kulcs>",` + komment (mint a `tizesek`-nél: „ha kiveszed, a régi ösvény jön vissza”).
  2. `build.py`: a `"fenykeve.js",` sor után új sor a fájllal + rövid komment.
  3. `index.html`: `game.js?v=…` → a mai dátum + sorszám (pl. `20261212-3`; nézd meg a mostanit, és növeld).
- Utána: `python build.py` (a `drills/unikornis-centum` mappában). Node nincs a gépen, szintaxist nem tudsz futtatni: **olvasd vissza a fájlodat** zárójelek, idézőjelek és vesszők szerint (a hibák fele a `'…' + '…'` láncokban van).
- Előtag: minden globális név saját előtaggal (`kf-` / `KF_` / `kf…`), ütközés ellen. Az SVG-id-k is (`kf-…`).
- Commitot NEM csinálsz: Opus átnézi, kipróbálja, ő commitol.

## 2. A motor, amit használsz (zug.js – csak hívod)

- `zgSzoba(o, {cel, celAllit, vege, vegeVar, rossz, bevezet, felso})`: a szoba. Az `o` mezői: `nev, fal, padlo, hideg, meleg, hatter(v), ajto, kint, lampa, feny, fekhely, darabTargyak, ajto2 {x,y,felirat,rajz}, szobak: [második szoba]` + a zug saját mezői (pl. `tuz`, `ej`).
- `zgHolmiTargy(LISTA, i, x, y, all, peld, szuro)`: egy holmi a darabos motor szemével. `LISTA[i] = {n, d: [5 darab SVG-sztring]}`, 100×100-as keret, **talaj y = 92**, középen x = 50. `peld = [[dx, dy, méret, tükör], …]` (éjjel lehet 2–3 példány). `szuro`: `zg-kek`, `zg-ezust`, `zg-viola`, `zg-boros`, `zg-csill`.
- Rajz-segédek: `zgFenyfolt, zgCsillag, zgCsillagok, zgSzentjanos, zgEg(id,c1,c2[,c3]), zgForg, zgOssze(c, reszek), zgTukor`. CSS-osztályok: `zg-ragyog`, `zg-lebeg`, `zg-lukt`, `bl-be` (beúszás).
- Viselkedés: `zgFelirat(szöveg|null)`, `zgMondOlvas(szöveg, ms, k)` (felirat + kimondás, tovább olvasható idő vagy koppintás után), `zgVarKopp(talal, tovabb, melle, elkap)`, `zgKozel(e, [x,y], r)`, `zgSzalad(el, a, b, ms, kesz)` (az `el` első gyereke tükröződik az irányba), `zgRezzen(id)`, `zgFelsoSVG(belul)` (a felső réteg: a zug figurái + a felirat).
- A motor függvényei, amiket a fenykeve.js is hív: `blEl(id)`, `blGyors()`, `nyugiMod()`, `mondd()`, `hangCsilla()`, `hangGomb()`, `BK_HOLMI` (a Bokros kert holmijai, `BK_HOLMI[i].d` = 5 darab).
- Gyors mód (`blGyors()` / `window.__UC_GYORS`) és nyugi-mód (`nyugiMod()`): minden animáció azonnal a végállapotra ugrik, és a `kesz` visszahívás MINDIG lefut. Animáció-ciklusban `if (!el.isConnected) return;`.

## 3. A szabályok, amik a játékban mindenhol élnek (tartsd be!)

- **Hang nélkül is érthető:** ami történik, azt felirat mondja ki (`zgFelirat` + `mondd`). Rövid, rendes mondatok, nincs negédes becézés.
- **A továbblépés ne a felolvasásra várjon:** felirat után olvasható idő (`setTimeout`) VAGY koppintás (`zgVarKopp(null, …)`), amelyik előbb jön.
- **A cél-tárgy ne mutassa, mennyi van még hátra:** csak a meglévő látszik, plusz legfeljebb a soron következő halványan.
- **Rossz válasznál nincs csúfolás:** csak egy elem halkan megrezzen (`zgRezzen`). Ha a rezzenő elemnek `transform` attribútuma van, a rezzenést egy BELSŐ `<g>`-re tedd (a CSS-animáció felülírja a transformot, és az elem elugrik).
- **Mozgás:** a gyerekek kinevetik a mozdulatlan figurát. A lakó lélegezzen, lengjen a farka (a rajzban `zgForg` / `bkForg`).
- **Varázsalak-stílus:** összenőtt vastag körvonal (`zgOssze`: `kont` szín, 6-os vonal), fény-átmenet, mandulaszem fénypöttyel (`bkOko`). Pasztell, világos.

## 4. ② KÖRTEFA KORONA — `src/kortefa.js`, `BELSO.kortefa`, pálya: `aprok`

Rajzterv (Opus, a producer jóváhagyta, mind A): `C:\Users\Dombi-NyárádiGabriel\Matekos\allomasok-kanyargo-utca-4-zug-rajzterv.html`, a „② Körtefa korona” rész (a `korte()`, `korteAll()`, `korteHelyek()`, `jelenet2()`, `cel2()`, a mókus: `MOK`, `M_FEJ`, `M_FUL`, `M_FULB`, `M_FAROK`, `mokFulek()`, `mokArc()`, `level()`, `mokus()`; a holmik: `HOLMI[1]` és `VALT[1]`). **Innen vedd át a rajzokat**, átnevezve (`kf`-előtag), a 800×400-as jelenetet a játék 1200×560-as képére igazítva.

**Kint az utcán semmi nem változik** (a körtefa kint marad). A koppintásra nyíló belső: a körtefa koronája belülről.

### A nappali szoba: „Körtefa korona”
- **Kép (1200×560):** zöld-arany lombkupola (sok áttetsző, egymásba érő levélkör a felső 2/3-ban, mint a `jelenet2`-ben), átszűrődő fényfoltok (`zgFenyfolt`, sárgás-fehér), fent a nap fénye. A **padló** egy széles, mohás ág-elágazás / ágakból font, kerek „fészek-padló” (y ≈ 330-tól lefelé), mert ezen jár a varázsalak; a szélén kisebb ágak futnak ki. A **törzs** hátul középen-balra (x ≈ 540–600) jön fel a padlóból, és ágakra bomlik. A **fő ág** a törzsből jobbra-balra ível a kép felső részén (kb. x 240 → 1000, y ≈ 230 → 160), ezen lógnak a körték, és ezen ül Pirka. Vastag barna ág, világosabb csíkkal (mint az `AG` a rajztervben). A holmik hátsó sora (y ≈ 352, kb. 90 egység magas) ne takarja a körtéket: a körték az ág alatt lógjanak, y ≈ 150–225 között.
- **Bejárat (`ajto`, `kint`):** balra egy lomb-ív, alatta ág-lépcső vezet lefelé, az utcára. `ajto: [178, 392], kint: [80, 384]` (mint a Fénykévénél).
- `fekhely`: levél-ágy (mint az `fkAgy`, de zöld-arany levelekből), kb. `{ x: 640, y: 468 }`. `lampa`, `feny`: a körték közepe felé. `fal`, `padlo`, `hideg`, `meleg`: zöldes-arany árnyalatok (a Fénykéve mintájára).
- `este` változat (`v.ns === "este"`): mélyebb, alkonyi ég a levelek közt, néhány csillag (mint az `fkHatter`).

### A cél: kigyúlnak a lámpás-körték (10 db, állomásonként 2)
- 10 körte-hely a fő ág mentén (`korteHelyek(10)` mintájára, de a játék méretében; a körte mérete ~1.6–1.8, hogy a laptopon is jól látszódjon).
- `celAllit(H, f)`: `n = 2 * Math.round(f * 5)` (0…10). A **meglévő `n` körte világít** (mézsárga, fényfolttal), a **soron következő (n-edik) halványan dereng** (`<g class="zg-ragyog" opacity=".35">` a sötét körtével), **a többi nem látszik**. Ha `n` nőtt: a két új körte `bl-be` osztállyal úszik be (mint az `fkKevekSVG` `uj`-ja). Ugyanarra az `n`-re ne rajzold újra.
- `rossz`: a legutóbb kigyulladt körte rezzen meg (a körte-csoportnak `id="kf-korte-uj"`; ha `n = 0`, akkor Pirka belső `<g>`-je, `kf-pirka-b`).
- Pirka **mindig az utolsó világító körte mellett ül** az ágon (n = 0-nál az ág bal végén, a törzs közelében). Ha `n` nőtt, Pirka **odaszalad** az új helyre (`zgSzalad`, ~900 ms; gyors módban azonnal). Az első rajzoláskor csak odateszed, nem szalad. (Sorrend a motorban: `H.cel()` és `H.felso()` egy sztringben rajzolódik, utána jön a `celAllit`. Tehát a `cel` állítsa vissza az állapotot, pl. `KF = { n: -1, ... }`, és a `celAllit` az első hívásnál (`KF.n < 0`) animáció nélkül rajzol és tesz.)

### A lakó: Pirka, a mókus (a Cincin-vázból)
- Rajz: a rajzterv `mokus(x, y, s, poz)`, pózok `"all"`, `"integet"`, `"korte"` (körtét tart). A színek a `MOK` (mézbarna). A rajzterv `osszenott` → `zgOssze` (ugyanaz), `oko` → `bkOko`, `forg` → `zgForg`, `tukor` → `zgTukor`, `csillag` → `zgCsillag`, `farokResz(d,a)` → `{d:d, anim:a}`. A `url(#cPofa)` helyett saját gradiens a saját `KF_DEFS`-ben (`kf-pofa`; nézd meg a `bk-pofa`-t a `BK_DEFS`-ben a bokros-kert.js-ben, olyan legyen), a `mokFeny` → `kf-mokfeny`. A `DEFS` és `MOK_DEF` beszúrását a figurából vedd ki: a definíciók egyszer, a háttérben legyenek.
- Méret: kb. `KF_PS = 1.2` (mint Cincin, `BK_CS`). Pirka a **felső rétegben** él: `felso: function () { return zgFelsoSVG('<g id="kf-pirka" transform="translate(…)"><g><g id="kf-pirka-b">…mókus…</g></g></g>' + lüktető karika + …); }`. (A külső `<g>` a hely, az első gyereke tükröződik, a belső `kf-pirka-b` rezzen.)
- **`bevezet` (a pálya elején):** Pirka integet a helyén (`"integet"` póz), felirat: **„Gyújtsuk meg Pirkával a körtéket!”** (`zgMondOlvas`, 3200 ms), utána `"all"` póz, és `k()`.

### A pálya vége
- **`vege(H)`** (a lefekvés elején): mind a 10 körte világít, `hangCsilla()`.
- **`vegeVar(H, k)`** (a lefekvés után, az új holmi előtt): lüktető karika (`zg-lukt`, mint az `fk-lukt`) Pirkán, felirat **„Koppints Pirkára!”**. Koppintásra (`zgVarKopp(function(e){return zgKozel(e, hol, 80);}, …, function(){ zgRezzen("kf-pirka-b"); }, true)`): Pirka `"korte"` pózba vált (körtét tart), és **végigszalad az ágon** körtétől körtéig (egymás után láncolt `zgSzalad`-ok, darabonként ~220 ms); amelyik körte mellett elhalad, az egy pillanatra felvillan (pl. a fényfolt nagyobb lesz, vagy `bl-be`). Az ág végén a korona tetejére **felakaszt egy nagy, arany csúcs-körtét** (`kf-csucs`, `bl-be`), és **felragyog az egész korona**: a lombban 8–10 új, nagy, meleg fényfolt jelenik meg (egy előre beírt, rejtett csoport a cél-rétegben: `display:none` → látszik), `hangCsilla()`. Felirat: **„Ragyog a korona!”**, aztán 1600 ms vagy koppintás, felirat le, `k()`. Gyors / nyugi mód: azonnal a végállapot, `k()` lefut. Ha Pirka nincs a képen (`!blEl("kf-pirka")`): `k()`.

### A 8 holmi (mindegyik 5 darab, 100×100, talaj y = 92)
4 új, a rajzterv `HOLMI[1]` rajzából, öt darabra bontva (minden darab egy látható lépés: váz → … → a fény/dísz utoljára):
1. **Odú-ajtó**: kis fatörzs-darab kerek ajtóval, kilinccsel, fölötte kis lámpás-körte.
2. **Függőhíd**: két oszlop (a földön), kötelek, deszkák, végén virág/levél-dísz.
3. **Makk-lámpafüzér**: két kis ág-oszlop a földön, köztük a füzér, makk-lámpások (fénnyel).
4. **Levélcsúszda**: létra-oszlop, csúszda-ív (őszi levél-színek), a végén levelek.
A rajzterv-rajzok egy része „lóg” (nincs talaja): adj nekik lábat/oszlopot, ami a y = 92-n áll.

4 variált (a rajzterv `VALT[1]` szerint):
5. **Levél-függőágy** (a Bogyó rétjei függőágy variációja): új, egyszerű rajz: két ág-oszlop, közöttük levelekből szőtt függőágy, levél-párna.
6. **Ágpad**: a `BK_HOLMI[4]` (Pad) darabjai, de a darabok közül 1–2 kicserélve ág-formájúra (pl. a háttámla görbe ágakból); ha túl nehéz, a Pad darabjai `zg-boros` szűrővel.
7. **Makkcsésze-itató**: a `BK_HOLMI[3]` (Csillagitató) első darabjai, a tál helyett nagy makkcsésze (barna, pikkelyes).
8. **Ágtündérház**: a `BK_HOLMI[5]` (Tündérház) darabjai, az utolsó darab helyett/mellett körte-lámpás az eresz alatt.

Helyek a nappali szobában: hátsó sor y ≈ 352 (4 holmi), első sor y ≈ 488 (4 holmi), mint az `FK_NAP_T`; ne kerüljön a fekhelyre, a bejáratra (bal szél, x < 230), és a törzs elé, ahol a 2. ajtó nyílik (x ≈ 560 ± 60, hátul). Az `all` pont (ahol a varázsalak áll mellette) a hátsó sornál y ≈ 392, az első sornál y ≈ 392–394, oldalt.

### 8 holmi után: az új ajtó → „Holdkorona”
- `ajto2`: **a törzsben kinyílik egy nagy odú**, benne holdfény és csillagok. `{ x: 560, y: 296, felirat: "Kinyílt a nagy odú!", rajz: … }` (a Fénykéve `ajto2`-jének mintájára: fényfolt + az odú alakja `url(#kf-eg-ej)`-vel + pár csillag + fénycsík a padlón). Előtte semmi nem jelzi (a nappali háttérben a törzs ott sima kéreg).
- **A második szoba: „Holdkorona”** (`szobak: [kfSzoba({...})]`): éjjel; a lomb mélykék-zöld, a levelek közt holdfény és csillagok, hold. A körték **kéken** világítanak (a rajzterv `korte(..., kek)`), a 10 körte ugyanígy gyúl. Pirka ugyanaz (nem kell más színe). Vissza-ajtó jobbra: `ajto: [1030, 392], kint: [1104, 380]` (egy lomb-ív, mögötte a nappali korona fénye, mint az `fkEjHatter` visszakapuja). Fekhely máshol (pl. `x: 480`), a fő ág tükrösen vagy máshogy ível. `ej: true` mező (a körte-szín ebből).
- **A 8 holmi variálva** (`KF_EJ_T`, mint az `FK_EJ_T`): más hely, más méret, tükör, más szűrő (`zg-kek`, `zg-ezust`, `zg-viola`, `zg-csill`); 1–2 holmi 2–3 példányban (pl. két kisebb makk-füzér, három kis odú-ajtó).

## 5. Ha kész: napló Opusnak (a válaszodban)

| mi | hol (fájl:sor) | megjegyzés |
|---|---|---|

Írd meg: mit vettél át a rajztervből, mit rajzoltál újra, mi az, amiben bizonytalan vagy (pl. a holmik mérete, Pirka helye az ágon, átfedések), és hogy a `python build.py` hiba nélkül lefutott-e.
