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

> ⛔ **Előbb olvasd el: `terv/SZABALYOK-mini-vilag.md`** (a mini világ általános szabályai, 2026-12-13). Ha ez a recept bármiben eltér tőle, a szabálylista az érvényes.

- **Hang nélkül is érthető:** ami történik, azt felirat mondja ki (`zgFelirat` + `mondd`). Rövid, rendes mondatok, nincs negédes becézés.
- **A továbblépés ne a felolvasásra várjon:** felirat után olvasható idő (`setTimeout`) VAGY koppintás (`zgVarKopp(null, …)`), amelyik előbb jön.
- **Belépéskor a kép azonnal kint legyen (12-12):** ha egy pályán az ösvény rejtve fut, és a kép csak az első feladattal jelenik meg, a `palyaInditas` ne várjon az „Induljunk!”-ra (a két tetőablakos házban és a könyvtári létrákon/polcokon emiatt 1–2 mp-ig csak az üres háttér látszott). Új rejtett-ösvényes mód → az `osvenyRejtve()`-t bővítsd, és az indítás magától azonnal megy.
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

## 4b. ③ UGRÓKÖVEK → KÖDTÓ — `src/kodto.js`, `BELSO.kodto`, pálya: `lepegeto`

(Opus írta 12-12-én. A 4. rész (Körtefa) a minta: a `src/kortefa.js` szerkezetét kövesd. Előtag: `kt-` / `KT_` / `kt…`.)

Rajzterv (a producer jóváhagyta, mind A; szivárvány **sávonként**, minden kész sáv látszik): `C:\Users\Dombi-NyárádiGabriel\Matekos\allomasok-kanyargo-utca-4-zug-rajzterv.html`, a „③ Ködtó” rész: `ko()`, `SZIV`, `szivarvany()`, `jelenet3()`, `cel3()`, holmik: `HOLMI[2]`, `VALT[2]`. **Innen vedd át a rajzokat** `kt`-előtaggal, 800×400 → 1200×560. **Kint az utcán semmi nem változik.**

### A nappali szoba: „Ködtó”
- **Kép:** hajnal, lila-rózsaszín ég (`#f8d4e0` → `#d8c8f0`), a nap fénye a látóhatár fölött (sugaras fényfolt, mint a `kfFolt`, NE éles korong). A tó víztükre y ≈ 300-tól, halványkék; 2–3 puha ködsáv lebeg rajta (széles, áttetsző fehér görbék, `zg-elmos`, lassú vízszintes lebegés). **Balra a szikla a forrással** (x 0–180, a `jelenet3` sziklája felnagyítva), a lefutó vízben szaggatott csillogás mozog (`stroke-dashoffset` animáció).
- **Hátul 6 lebegő kő** a köd fölött (`ko()`, x ≈ 300…1080, y ≈ 230…290, w ≈ 70–90), lassan lebegnek (`zg-lebeg`, eltolt késleltetés), alattuk csepeg a víz. Díszek, holmi nem áll rajtuk.
- **A padló:** a tó elülső része **lapos ugrókövek mezeje**: elöl (y ≈ 470–560) mohás partszegély; a hátsó holmi-sor (y ≈ 352) és az első sor (y ≈ 488) **széles, lapos, mohás tetejű köveken** áll a vízben (minden holmi alatt egy kő, a talpnál szélesebb ellipszis + oldalfal; a kövek közt csillog a víz). A varázsalak `all` pontjai (y ≈ 392–394) alatt is legyen lapos kő (vagy egy kő-sor y ≈ 392 körül, ami ösvénynek látszik). A hátsó kövek a víz szintjén, nem lebegnek.
- **Bejárat:** `ajto: [178, 392], kint: [80, 384]` — a szikla tövében kőlépcső vezet fel, ki az utcára.
- `fekhely`: mohapárna egy kerek, lapos kövön, kb. `{ x: 640, y: 468 }` (új rajz: puha zöld moha + 2–3 tavirózsa a szélén). `lampa`, `feny`: a szivárvány közepe felé. `fal`, `padlo`, `hideg`, `meleg`: lila-rózsaszín-kék árnyalatok.
- `este`: mélyebb lila ég, rózsaszínebb köd, néhány csillag (mint a `kfHatter` este-ága).

### A cél: a szivárvány íve épül (5 sáv, állomásonként egy)
- A szivárvány **ellipszis-ív (híd)**: bal talp a forrás alján (x ≈ 200, y ≈ 330), jobb talp a legtávolabbi lebegő kövön (x ≈ 1040, y ≈ 300, igazítsd a kőhöz), teteje y ≈ 150. Sávonként ~16 px, 5 sáv (`SZIV`, kívülről befelé). Kis párafelhő mindkét talpnál.
- `celAllit(H, f)`: `n = Math.round(f * 5)` (0…5). **Minden kész sáv látszik.** `n = 0`: halvány fehér pára-ív dereng (`opacity .3`). Ha `n` nőtt: az új sáv **a forrástól a túlsó kő felé rajzolódik ki** (`stroke-dasharray`/`stroke-dashoffset` a `getTotalLength()`-ből, ~900 ms; gyors / nyugi módban azonnal). Ugyanarra az `n`-re ne rajzold újra; első hívásnál (`KT.n < 0`) animáció nélkül.
- `rossz`: a legutóbb kész sáv rezzen (`<g id="kt-sav-uj">`); `n = 0`-nál a forrás vize (`<g id="kt-forras-b">`).
- **Nincs lakó.**
- **`bevezet`:** felirat **„Építsük meg a szivárványt!”** (`zgMondOlvas`, 3000 ms), közben a pára-ív egyszer felfénylik, `k()`.

### A pálya vége: a varázsalak átsétál a szivárványon
- **`vege(H)`**: mind az 5 sáv kész, `hangCsilla()`, a szivárvány felragyog (rejtett, széles, áttetsző fehér fény-ív a sávok fölött: `display:none` → látszik, `zg-ragyog`).
- **`vegeVar(H, k)`** (a varázsalak ekkor már fekszik a mohapárnán): lüktető karika (`zg-lukt`) a szivárvány **bal talpánál**, felirat **„Koppints a szivárványra!”**. Koppintásra (`zgVarKopp(function(e){return zgKozel(e, [200, 330], 90);}, …, null, true)`):
  1. A varázsalak felébred: `var u = osvenyUni(); u.el.classList.remove("uni-alszik", "fekszik-all");`.
  2. 400 ms múlva elsétál a bal talphoz, onnan **végig az íven** a túlsó kőre: `osvenyMegy(uniGorbePontok(uniSimaGorbe(pontok)), { seta: true }, kesz)`; `pontok` = [[OSV.x, OSV.y], bal talp, 5–7 pont az ellipszis mentén (a lábak a legbelső sáv tetején), jobb talp]. Az `osvenyKerulo` (`src/osveny.js:103`) a minta; `uniGorbePontok`/`uniSimaGorbe`: `src/renderer.js:445`.
  3. Közben a lépései nyomán 6 előre beírt, rejtett `zgCsillag` szikrázik fel az ív mentén, időzítve, `bl-be`-vel.
  4. A túlsó kövön: `hangCsilla()`, NINCS felirat (a producer, 12-12: a kép mondja el), 1400 ms múlva `k()`. A varázsalak ott marad állva.
  - Gyors / nyugi mód: `osvenyAllit(jobb talp)`, `k()` azonnal. Ha nincs varázsalak: `k()`.
  - ⚠️ Ha a felébresztés nem megy simán, írd a naplóba, ne találgass hosszan; Opus képpel próbálja.

### A 8 holmi (5 darab, 100×100, talaj y = 92)
4 új, a rajzterv `HOLMI[2]`-ből, öt darabra bontva (váz → … → fény/dísz utoljára); ami „lóg”, kapjon talajt:
1. **Tavirózsa-tutaj** (a levél alja y ≈ 92), szirmok, sárga közép.
2. **Kagylópad**: kagyló-háttámla bordákkal, ülőlap, gyöngy.
3. **Szivárvány-szélforgó**: rúd a földön, 5 színes lapát forog, fehér tengely.
4. **Ködlámpás-bója**: úszótest, lámpás-ház fénnyel, tető, hullámvonal.

4 variált (`VALT[2]`):
5. **Kék lámpás-gomba**: `BK_HOLMI[0]` `zg-kek` szűrővel.
6. **Nádív**: `BK_HOLMI[1]` (Rózsaív), a rózsák helyett nádbugák; ha nehéz: `zg-boros` + az utolsó darabban nádbugák.
7. **Kagyló-itató**: `BK_HOLMI[3]` (Csillagitató), a tál helyett nyitott gyöngyházkagyló.
8. **Ezüst forrás-medence**: `BK_HOLMI[2]` (Kút) `zg-ezust` szűrővel, az utolsó darabban felszökő vízsugár.

Helyek: hátsó sor y ≈ 352 (4), első sor y ≈ 488 (4), mint a `KF_NAP_T`; ne a fekhelyre, ne a bejáratra (x < 230), ne a 2. ajtó elé (x ≈ 1050 ± 70, hátul).

### 8 holmi után: az új ajtó → „Csillagtó”
- `ajto2`: **ködkapu a jobb oldali vízesés mögött**: a jobb szélen (x ≈ 1050) kis vízesés zuhog egy sziklapárkányról (a nappali háttérben ott van, zárt vízfüggöny); 8 holmi után a víz kettéválik, mögötte boltíves ködkapu, benne éjkék ég csillagokkal (`url(#kt-eg-ej)`), fénycsík a vízen. `{ x: 1050, y: 300, felirat: "Kinyílt a ködkapu!", rajz: … }`.
- **Második szoba: „Csillagtó”** (`szobak: [ktSzoba({...})]`, `ej: true`): éjjel, mélykék ég, hold, csillagok, **csillagok a víz tükrében**, sötétebb lebegő kövek. **Ezüst holdszivárvány** (a rajzterv ezüst színei), sávonként. Tükrös elrendezés: a szikla + forrás jobbra, a túlsó kő balra (talppontok az `ej`-ből, mint a `kfX`). Vissza-ajtó: `ajto: [1030, 392], kint: [1104, 380]` (ha a forrás-szikla jobbra kerül, a vissza-ajtó legyen a szikla tövében; a ködkapu belülről, mögötte a hajnali tó fénye). Fekhely máshol (pl. `x: 520`).
- **8 holmi variálva** (`KT_EJ_T`): más hely, méret, tükör, szűrő; 1–2 holmi 2–3 példányban (pl. három kis ködlámpás-bója, két tavirózsa-tutaj).
- A vége-jelenet itt is ugyanaz, az ezüst íven.

### Bekötés
`constants.js`: a `lepegeto` objektumába `belso: "kodto",` · `build.py`: a `"kortefa.js",` után `"kodto.js",` · `index.html`: `game.js?v=20261212-4`.

## 4c. ④ KERÍTÉSEN TÚL → TÜNDÉRLEGELŐ — `src/tunderlegelo.js`, `BELSO.tunderlegelo`, pálya: `atlepo`

(Opus írta 12-12-én. Minta: a `src/kodto.js` (legfrissebb, ugyanilyen vége-séta), szerkezetében szakaszról szakaszra. Előtag: `tl-` / `TL_` / `tl…`. ⚠️ A `src/legelo.js` egy MÁSIK dolog (a belépő legelő) — ne nyúlj hozzá, és ne használd a `lg`/`LEGELO` neveket.)

Rajzterv (a producer jóváhagyta, mind A; **4. döntés A: a teli kosár a polcra kerül, új kosár indul, a teli kosarak sorban ott maradnak**): `C:\Users\Dombi-NyárádiGabriel\Matekos\allomasok-kanyargo-utca-4-zug-rajzterv.html`, a „④ Tündérlegelő” rész: `holdvirag()`, `kosar()`, `viragkapu()`, `polc()`, `jelenet4()`, `cel4()`, holmik: `HOLMI[3]`, `VALT[3]`. **Innen vedd át a rajzokat** `tl`-előtaggal, 800×400 → 1200×560. **Kint az utcán semmi nem változik** (a kecske kint marad).

A pálya: 5 állomás (`atlepo`), a `celAllit(H, f)` állomásonként egyszer lép (`f` = 0, .2, .4 … 1; egy állomás = egy kirakott holmi). Ezért **egy állomás = egy kosár**: az állomás végén a kosár megtelik, a polcra kerül, új üres kosár jön, és a kapun egy inda-szakasz kivirágzik.

### A nappali szoba: „Tündérlegelő”
- **Kép:** napos dél, világoskék ég (`#cfe8ff` → `#eaf4ff`), balra fent a nap **sugaras fényfolttal** (mint a `kfFolt`, NE éles korong), 2–3 puha felhő lassan úszik. Hátul lila tündérfű-domb (`#c8b4e0`), előtte zöld rét (`#b8d890`). A réten **lila tündérfű-szálak hullámzanak** (a `jelenet4` fűszálai, sűrűbben, csoportokban lassan ringanak: `zgForg`, eltolt késleltetéssel — a mozgás fontos). Szétszórva **holdvirág-harangok** (`holdvirag()`, nappal fehér-krém, enyhén bólogatnak), 2–3 lepke vagy fénypötty száll.
- **Hátul középen a virágkapu** (`viragkapu()`, talppont kb. `[640, 330]`, méret ~2×: a kapu kb. 200 px magas): fonott ív lila-zöld indákkal, zárt lila szárnyak. Mögötte (a kapu nyílásában, amikor kinyílik) a túlsó rét fénye.
- **Jobbra a kapu mellett a polc** (`polc()`, kb. `[900, 300]`, felnagyítva; deszka + két láb), ide kerülnek a teli kosarak. A polc elején üres; **csak a már teli kosarak látszanak** (nincs üres hely-jelölés, ne mutassa, mennyi van hátra). 5 kosárnak legyen hely (két sorban vagy szélesebb polc, döntsd el, ne lógjon le).
- **Az aktuális kosár** a kapu bal oldalán, a fűben (kb. `[470, 330]`, `kosar()` ~2.2-szeres), mellette pár holdvirág-tő.
- **Bejárat (bal szél):** a kerítés belülről: fakerítés-darab a bal szélen, rajta **átlépő-lépcső** (két-három fafok a kerítés két oldalán — ez az utca-jel „kerítés-lépcső” párja). `ajto: [170, 392], kint: [70, 384]`.
- **A padló:** a rét elülső része, puha fű; elöl (y ≈ 470–560) virágos szegély holdvirágokkal. A holmik a fűben állnak (alattuk enyhe árnyék-ellipszis).
- `fekhely`: puha **lila fű-fészek** (tündérfű-kupac, 2–3 holdvirággal a szélén), kb. `{ x: 700, y: 470 }`. `lampa`, `feny`: a kapu felé. `fal`, `padlo`, `hideg`, `meleg`: zöld-lila-krém árnyalatok.
- `este`: narancs-rózsaszín alkony az égen, a holdvirágok halványan derengeni kezdenek, néhány csillag (mint a `ktHatter` este-ága).

### A cél: kosár telik → polcra, a kapu indái kivirágoznak (5 állomás)
- `celAllit(H, f)`: `n = Math.round(f * 5)` (0…5); `TL.n` tárolja (első hívásnál `TL.n < 0` → animáció nélkül rajzol).
- **Állapot `n`-nél:** a polcon `n` teli kosár (`kosar(…, 10)`), a kapun `n` inda-szakasz virágzik (`viragkapu(…, n, false)` virágai), a fűben egy **üres** kosár (n < 5 esetén; n = 5-nél nincs új kosár).
- **Ha `n` nőtt (animáció, ~1600 ms; gyors / nyugi módban azonnal a végállapot):**
  1. a fűben álló kosárba 10 holdvirág pottyan egymás után (felülről, `bl-be`-szerűen, ~60 ms-onként),
  2. a teli kosár átsiklik a polcra, a soron következő helyre (íves pálya, `transform` animáció, ~700 ms),
  3. a kapun az új inda-szakasz virágai kinyílnak (`bl-be`), halk `hangCsilla()`,
  4. ha `n < 5`: a fűben megjelenik az új, üres kosár (beúszik).
  Ugyanarra az `n`-re ne rajzold újra. Animáció-ciklusban `if (!el.isConnected) return;`, és a végállapot MINDIG kirajzolódjon.
- `rossz`: a fűben álló aktuális kosár rezzen (`<g id="tl-kosar-most">` belső `<g>`-je); ha nincs (n = 5), a kapu (`tl-kapu-b`).
- **Nincs lakó.**
- **`bevezet`:** felirat **„Szedjünk holdvirágot!”** (`zgMondOlvas`, 3000 ms), közben az üres kosár egyszer megbillen (vagy felfénylik), `k()`.

### A pálya vége: a kapu kinyílik, a varázsalak átlép
- **`vege(H)`**: mind az 5 kosár a polcon, mind az 5 inda-szakasz virágzik, `hangCsilla()`, a kapu **kinyílik** (`viragkapu(…, 5, true)`: a szárnyak kitárulnak, a nyílásban meleg sárga fény + fényfolt, mögötte a túlsó rét fénylik; `bl-be` / `zg-ragyog`).
- **`vegeVar(H, k)`** (a varázsalak ekkor már fekszik a fű-fészekben): lüktető karika (`zg-lukt`) a **nyitott kapu** előtt, felirat **„Koppints a kapura!”**. Koppintásra (`zgVarKopp(function(e){return zgKozel(e, [640, 290], 100);}, …, null, true)`):
  1. A varázsalak felébred: `var u = osvenyUni(); u.el.classList.remove("uni-alszik", "fekszik-all");` — pontosan úgy, ahogy a `kodto.js` vége-sétája csinálja (onnan másold).
  2. 400 ms múlva elsétál a kapuhoz, és **belép a kapu fényes nyílásába** (a kapu küszöbéig, a nyílás közepére): `osvenyMegy(uniGorbePontok(uniSimaGorbe(pontok)), { seta: true }, kesz)`, `pontok` = [[OSV.x, OSV.y], 2–3 köztes pont a fűben, a kapu küszöbe]. Ha a varázsalak a kapunál túl nagy a kapuhoz képest, a kapu legyen nagyobb (ne kicsinyítsd a varázsalakot).
  3. Közben a lépései nyomán 5–6 előre beírt, rejtett `zgCsillag` / holdvirág-szirom villan fel, időzítve, `bl-be`-vel.
  4. A kapuban: `hangCsilla()`, a fény egyszer felerősödik, **NINCS felirat** (a producer, 12-12: ahol a kép megmutatja, mi történt, ott nincs összefoglaló felirat), 1400 ms múlva `k()`. A varázsalak ott marad.
  - Gyors / nyugi mód: `osvenyAllit(küszöb)`, `k()` azonnal. Ha nincs varázsalak: `k()`.
  - ⚠️ Ha valami nem megy simán, írd a naplóba, ne találgass hosszan; Opus képpel próbálja.

### A 8 holmi (5 darab, 100×100, talaj y = 92)
4 új, a rajzterv `HOLMI[3]`-ból, öt darabra bontva (váz → … → fény/dísz utoljára); ami „lóg”, kapjon talajt:
1. **Holdvirág-ágyás**: földkupac-ellipszis, 5 holdvirág (darabonként nőnek ki), a végén fénypöttyök.
2. **Pitypang-lámpasor**: 3 szár, bóbita-gömbök, utolsó darab: a fényfoltok.
3. **Csillámló szénakazal**: kazal-forma, szalma-vonalak, utolsó darab: csillagok (`zg-ragyog`).
4. **Szélcsengős kerítés**: lila léc-kerítés, deszkák, a csengők lengenek (`zgForg`).

4 variált (`VALT[3]`, a `BK_HOLMI` indexei: 0 Lámpás-gomba, 1 Rózsaív, 2 Kút, 3 Csillagitató, 4 Pad, 5 Tündérház, 6 Virágszekér, 7 Hinta):
5. **Kosaras virágszekér**: `BK_HOLMI[6]`, az utolsó darabban a rakomány helyett fonott kosár holdvirágokkal (a `fenykeve.js` „Kéve-szekér” a minta).
6. **Virágfüzér-hinta**: `BK_HOLMI[7]`, a kötelek mellett virágfüzér (holdvirágok, lila tündérfű-virágok) az utolsó darabban.
7. **Kőitató**: `BK_HOLMI[2]` (Kút), kőszínű árnyalattal (pl. `zg-ezust` vagy saját szürke szűrő) + az utolsó darabban víz és két holdvirág.
8. **Fonott pad**: `BK_HOLMI[4]` (Pad), az utolsó darabban fonás-vonalak + lila párna; ha kell: `zg-boros` szűrő.

Helyek (`TL_NAP_T`): hátsó sor y ≈ 352 (4), első sor y ≈ 488 (4), mint a `KT_NAP_T`; ne a fekhelyre (x ≈ 700, elöl), ne a bejáratra (x < 230), ne a kapu elé (x ≈ 640 ± 110, hátul), ne a kosár elé (x ≈ 470, hátul), ne a 2. ajtó elé.

### 8 holmi után: az új ajtó → „Holdlegelő”
- `ajto2`: **sövénykapu a jobb szélen**: a nappali háttérben a jobb szélen (x ≈ 1110) lila virágos sövény áll, benne egy kis, zárt, indákkal benőtt boltív (csak sövénynek látszik); 8 holmi után az indák szétnyílnak, mögötte éjkék ég csillagokkal és teliholddal (`url(#tl-eg-ej)`), ezüst fénycsík a fűre. `{ x: 1110, y: 300, felirat: "Kinyílt a sövénykapu!", rajz: … }`. (A virágkapu marad a pálya célja, mert minden pályán újra csupaszon indul.) Ha a sövény a polccal ütközik, told a polcot balrább.
- **Második szoba: „Holdlegelő”** (`szobak: [tlSzoba({...})]`, `ej: true`): éjjel, mélykék ég (`#16204a` → `#2a2a62`), telihold, csillagok, kék-ezüst fű, **a holdvirágok teljesen kinyílnak és világítanak** (a `holdvirag(…, ej)` fényfoltja), szentjánosbogarak (`zgSzentjanos`). A virágkapu itt ezüst-kék. **Tükrös elrendezés:** a sövénykapu (belülről, mögötte a nappali rét fénye) a bal szélen helyett → vissza-ajtó: `ajto: [1030, 392], kint: [1104, 380]`, a sövény jobbra; a polc balra, a kosár jobbra a kaputól. Fekhely máshol (pl. `x: 520`).
- **8 holmi variálva** (`TL_EJ_T`): más hely, méret, tükör, szűrő (`zg-kek`, `zg-ezust`, `zg-viola`); 1–2 holmi 2–3 példányban (pl. három kis holdvirág-ágyás, két pitypang-lámpasor).
- A vége-jelenet itt is ugyanaz, az ezüst kapunál.

### Bekötés
`constants.js`: az `atlepo` objektumába `belso: "tunderlegelo",` + komment (mint a `lepegeto`-nál) · `build.py`: a `"kodto.js",` után `"tunderlegelo.js",` · `index.html`: `game.js?v=20261212-6` → `20261212-7`.

## 4d. 🍯 A NAGY HÁZ PINCÉJE → LÉPES-PINCE — `src/lepespince.js`, `BELSO.pince` (a kulcs MARAD `pince`!), pálya: `erdo-melye`

(Opus írta 12-12-én. Minta: a `src/tunderlegelo.js` és a `src/kodto.js` (vége-séta), szakaszról szakaszra. Előtag: `lp-` / `LP_` / `lp…`.)

Rajzterv (a producer jóváhagyta, mind A, **lakó NINCS**): `C:\Users\Dombi-NyárádiGabriel\Matekos\allomasok-kanyargo-utca-pince-ujra-rajzterv.html`, a szkriptben: `lep()`, `mehek()`, `pince()`, `vegeKep()`, holmik: `H` tömb (4 új + 4 variált). A `brumi()` NEM kell (a lakó kimaradt). **Innen vedd át a rajzokat** `lp`-előtaggal, 800×400 → 1200×560 (x × 1.5, y × 1.4; a padló a játékban y ≈ 320-tól, mint a többi zugnál).

**⚠️ Különbség a többi zughoz képest:** a régi pince (`BELSO.pince` a `src/belso.js`-ben) helyére jön. **A kulcs `pince` marad**, mert a gyerekek gyűjteménye (`P().lakas.pince.lakott`) így magától átjön: akinek 3 apróság volt a régiben, annak 3 holmi áll az újban (5. döntés A). A `belso.js`-hez NE nyúlj: a te fájlod a `tunderlegelo.js` után töltődik, és felülírja a `BELSO.pince`-t; a régi kódot Opus törli. A `constants.js`-ben az `erdo-melye` már `belso: "pince"` → ott **nincs** teendő.

**Kint az utcán:** a pincebejárat képét Opus rajzolja (kép-fájlok; NEM épül, mindig a kész kép — a producer, 12-12) — ehhez NE nyúlj.

### A nappali szoba: „Lépes-pince”
- **Kép:** boltíves járat a domb belsejében. Meleg mályva-barna fal (`#6b4f62`), sötétebb boltozat (`#56405a`) felül ívben, egy boltív-borda hátul (a `pince()` „boltív-bordák”), néhány halk, lekerekített falkő (csak körvonal, NEM nagy szürke tömbök). A falba nőtt **3 kis világító lép-darab** (hatszög + fényfolt).
- **A szellőző-lyuk** a boltozat közepén fent (kb. `[600, 42]`, ellipszis rx 50, ry 20): **ebben látszik a napszak** (`v.ns`: reggel/del/delutan → világoskék-krém ég, `este` → narancs-rózsaszín + 1–2 csillag), alatta halvány fénycsík a padlóig (`opacity .14`).
- **Fénylő gyökerek** lógnak a boltozatról (5–7 db, a `pince()` gyökerei, hosszabbak): a végükön kis mézsárga gyökér-lámpás (`zg-ragyog`, eltolt késleltetés), és a gyökerek lassan lengenek (`zgForg`, kis szög — a mozgás fontos).
- **Fényméhek** (3 db, a `mehek()`): lassan köröznek a lép körül (saját lassú keringő/lebegő animáció, eltolt fázissal). Mindegyik külön `<g id="lp-meh-0|1|2">`, benne egy belső `<g>` (ez rezzen).
- **Bal: a nyitott ajtó** (boltíves fa ajtó kitárva, mögötte nappali fény), a beeső fény-trapéz a padlón, pár fűszál a küszöbnél. **Lépcső NINCS**, egyenesen besétál. `ajto: [178, 392], kint: [80, 384]`.
- **A padló:** döngölt föld (`#9a7e62`), y ≈ 320-tól, felül vonallal; néhány kavics, szalmaszál.
- **Jobb hátul, a járat végén** (x ≈ 1060, y ≈ 300) egy sima, lekerekített falfelület / árnyékos fülke: itt nyílik majd a lépajtó (8 holmi előtt semmi nem jelzi).
- `fekhely`: szalmaágy (puha szalmakupac, pár kis virággal), kb. `{ x: 640, y: 468 }`. `lampa`, `feny`: a lép felé (`[600, 210]`). `fal`, `padlo`, `hideg`, `meleg`: mályva-barna / mézszín árnyalatok (a mézzel melegebb lesz).
- `este` (`v.ns === "este"`): a szellőző-lyukban alkony, a gyökér-lámpások erősebben fénylenek, a beeső ajtófény narancsosabb.

### A cél: a lép soronként megtelik (5 sor, állomásonként egy)
- **A lép** hátul középen, a boltív alatt: középpont kb. `[600, 215]`, cella-sugár r ≈ 24 (a rajzterv `lep(400,190,17,…)` felnagyítva), 5 sor, oszlopok `[5, 6, 5, 6, 5]`, **alulról fölfelé** telik.
- `celAllit(H, f)`: `n = Math.round(f * 5)` (0…5); `LP.n` tárolja (első hívásnál `LP.n < 0` → animáció nélkül rajzol).
- **Állapot `n`-nél:** az alsó `n` sor **arany mézzel teli** (`#f6c445`, fénypötty minden cellán, a sorok halkan lüktetnek: `zg-ragyog` enyhén), a **soron következő sor halványan dereng** (`#f8e3a4`, `opacity .45`), **a fölötte lévő sorok NEM látszanak** (a szabály: a cél ne mutassa, mennyi van hátra — a lép fölfelé épül és telik). A lép mögött a méz-fényfolt `n`-nel nő (`opacity .25 + n * .12`).
- **Ha `n` nőtt (animáció; gyors / nyugi módban azonnal a végállapot):** az új sor cellái balról jobbra egyenként telnek meg (cellánként ~90 ms, `bl-be`-szerűen), a végén halk `hangCsilla()`, és fölötte megjelenik a következő, derengő sor (ha `n < 5`). Ugyanarra az `n`-re ne rajzold újra. Animáció-ciklusban `if (!el.isConnected) return;`, a végállapot MINDIG kirajzolódjon.
- `rossz`: **egy fényméh rezzen** (`lp-meh-0` belső `<g>`-je). A lép NEM változik.
- **`bevezet`:** felirat **„Töltsük meg a lépet!”** (`zgMondOlvas`, 3000 ms), közben a derengő alsó sor egyszer felfénylik, `k()`.

### A pálya vége: a varázsalak megérinti a lépet, az felragyog
- **`vege(H)`**: mind az 5 sor arany, `hangCsilla()`, a lép körül nagy méz-fényfolt.
- **`vegeVar(H, k)`** (a varázsalak ekkor fekszik a szalmaágyon): lüktető karika (`zg-lukt`) a **lép körül**, felirat **„Koppints a lépre!”**. Koppintásra (`zgVarKopp(function(e){return zgKozel(e, [600, 215], 140);}, …, null, true)`):
  1. A felirat eltűnik. A varázsalak felébred: `var u = osvenyUni(); if (u.el) u.el.classList.remove("uni-alszik", "fekszik-all");` — pontosan úgy, ahogy a `kodto.js` / `tunderlegelo.js` vége-sétája csinálja (onnan másold).
  2. 400 ms múlva odasétál a lép alá, jobbra nézve, úgy, hogy a szarva a lép bal-alsó széléhez érjen: cél kb. `[500, 392]` (ha a szarv nem ér fel, menj közelebb / feljebb a padlón, ne a lépet told le). `osvenyMegy(uniGorbePontok(uniSimaGorbe(pontok)), { seta: true }, kesz)`, `pontok` = [[OSV.x, OSV.y], 1–2 köztes pont, cél].
  3. Odaérve: a lép **felragyog** (egy előre beírt, rejtett csoport a cél-rétegben: 2–3 nagy, puha arany fényfolt + a cellákon fehér csillanás, `display:none` → látszik, `bl-be`), **minden gyökér-lámpás kigyúl** (nagyobb, fényesebb: a lámpások csoportján egy osztály, vagy egy rejtett, nagyobb fényfolt-sor), a **3 fényméh körtáncot jár** a lép körül (a méhek csoportját egy `animateTransform rotate` körpályára teszed a lép közepe körül), és 5–6 rejtett `zgCsillag` szikrázik fel a lép szélén.
  4. `hangCsilla()`, **NINCS felirat** (a producer: a kép mondja el), 1500 ms múlva `k()`. A varázsalak ott marad állva.
  - Gyors / nyugi mód: `osvenyAllit(cél)`, a ragyogás azonnal látszik, `k()` azonnal. Ha nincs varázsalak: a ragyogás + `k()`.
  - ⚠️ Ha valami nem megy simán, írd a naplóba, ne találgass hosszan; Opus képpel próbálja.

### A 8 holmi (5 darab, 100×100, talaj y = 92)
4 új, a rajzterv `H[0]`–`H[3]` rajzából, öt darabra bontva (váz → … → fény/dísz utoljára); ami „lóg”, kapjon talajt:
1. **Fonott méhkas-lámpás**: kas-test, fonás-sávok, ajtónyílás, fényfolt, utolsó darab: 2 kis fényméh / fénypötty.
2. **Gyökérhinta**: két gyökér-oszlop a földön (a rajzterven lógnak: adj nekik földbe nyúló gyökér-talpat és felül ívet, ami összeköti őket), kötelek, ülőlap, utolsó darab: a gyökér-lámpások (`zg-ragyog`).
3. **Borostyán-kristály**: kő-talapzat, kristály-test, élek, a benne ülő kis mag/pötty, utolsó darab: fényfolt.
4. **Mézcsurgató kerék**: állvány-lábak (a földön), kerék, küllők, tengely, utolsó darab: a csurgó méz + a mézes tálka.

4 variált (a `BK_HOLMI` indexei: 0 Lámpás-gomba, 1 Rózsaív, 2 Kút, 3 Csillagitató, 4 Pad, 5 Tündérház, 6 Virágszekér, 7 Hinta):
5. **Borostyán lámpás-gomba**: `BK_HOLMI[0]` `zg-boros` szűrővel.
6. **Hordó-pad**: `BK_HOLMI[4]` (Pad) darabjai, de a lábak helyett két kis hordó (a rajzterv „Hordó-pad”); ha túl nehéz: a Pad darabjai `zg-boros` szűrővel + az utolsó darabban két kis hordó a pad két végén.
7. **Csupor-itató**: `BK_HOLMI[3]` (Csillagitató) első darabjai, a tál helyett mázas csupor (krém, piros szalag), benne méz.
8. **Szalma-függőágy**: a `KF_HOLMI[4]` (Levél-függőágy, `src/kortefa.js`) darabjai, szalmaszínre (`zg-boros`), az utolsó darabban szalma-fonás vonalak.

Helyek (`LP_NAP_T`): **hátsó sor y ≈ 352 (3 holmi): a lép két oldalán** (pl. x ≈ 320, 860, 960) — **a lép elé NE** (x ≈ 600 ± 190, hátul), ne a 2. ajtó elé (x ≈ 1060 ± 70, hátul); **első sor y ≈ 488 (5 holmi)**, ne a fekhelyre (x ≈ 640 ± 90, elöl), ne a bejáratra (x < 230). Az `all` pontok y ≈ 392–394, oldalt (mint a `TL_NAP_T`).

### 8 holmi után: az új ajtó → „Csillagméz-terem”
- `ajto2`: **kerek, lépmintás ajtó a járat végén** (jobb hátul): `{ x: 1060, y: 300, felirat: "Kinyílt a lépajtó!", rajz: … }` — kerek arany keret hatszög-mintával, a közepe nyitva, benne kék-ezüst fény + pár csillag (`url(#lp-eg-ej)`), kék fénycsík a padlón.
- **Második szoba: „Csillagméz-terem”** (`szobak: [lpSzoba({...})]`, `ej: true`): mélyebben a dombban; fal `#3e4a72`, boltozat `#2f3a5e`, padló `#5a6488`. A szellőző-lyukban éjkék ég + csillagok. **Kék-ezüst kristály-lép** (a `lep(…, kek)`: a méz `#9ccaf0`, a derengés `#cfe4f5`), ugyanígy telik soronként. A gyökerek végén **csillagok** fénylenek (`zgCsillag`, halványkék). A fényméhek kékesek. **Tükrös elrendezés:** a vissza-ajtó (a kerek lépajtó belülről, mögötte a meleg nappali pince fénye) jobbra: `ajto: [1030, 392], kint: [1104, 380]`. Fekhely máshol (pl. `x: 520`).
- **8 holmi variálva** (`LP_EJ_T`): más hely, méret, tükör, szűrő (`zg-kek`, `zg-ezust`, `zg-csill`); 1–2 holmi 2–3 példányban (pl. három kis méhkas-lámpás, két borostyán-kristály).
- A vége-jelenet itt is ugyanaz, a kék lépnél.

### Bekötés
`build.py`: a `"tunderlegelo.js",` után `"lepespince.js",` + komment (a `belso.js` UTÁN kell töltődnie — a sorrend így jó) · `index.html`: `game.js?v=20261212-7` → `20261212-8` · `constants.js`: nincs teendő (az `erdo-melye` már `belso: "pince"`).

## 4e. 🪟 TETŐABLAKOS JÁTSZÓSZOBA a JELENET-motoron (nem zug!) — minta: `src/csalad.js` + `src/letra.js` + `src/tetoablak.js`

Opus írta 12-12-én a Sokablakos ház (`szamcsalad` → Lámpásház) és az Égig érő létra (`rokon-letra` → üreges fa) kész kódjából (rajzterv: `Matekos\allomasok-kanyargo-utca-ket-haz-rajzterv.html`, mind A). **Ez akkor kell, ha egy pálya NEM a belső-motoron (`belso:`), hanem a jelenet-motoron fut** (`JELENETEK.<név>`, `csalad: "jelenet"`): a gyerek a képen dolgozik (kavicsot rak, fokot tölt), és mi csak a kép köré teszünk fantasy belsőt + célt + maradandót. A pálya menete, a kezelés, a hiba-lépcső, a kiskapu-őrök **nem változnak**.

**Mit ad a `tetoablak.js` (csak hívod):**
- `taTetoablak(cx, cy, r, nyitva, fenyes, eg)` — a közös jel; `taGyuru(cx, cy, r)` — a „koppints ide” karika; `taFenyfolt(…)`; `TA_DEFS` + `TA_CSS` (ezt a kép `rajz`-a elejére tedd; osztályok: `ta-ragyog`, `ta-lebeg`, `ta-lukt`, szűrő: `ta-elmos`, `ta-kek`). ⚠️ A `zg-…` szűrők a jelenet-képen NINCSENEK meg (a zug-defs nincs benne) → `zgFenyfolt` helyett `taFenyfolt`, `zg-kek` helyett `ta-kek`. A `zgForg`, `zgCsillag` mehet (nincs szűrőjük).
- `taLakas(pid).lakott` — a teljes végigjátszások száma (`P().lakas[TA_HAZ[pid]]`); az első olvasáskor beszámítja a meglévőket a megfigyelő naplóból (`P().mf`, 60 nap). **Új háznál: egy sor a `TA_HAZ`-ba** (`pálya-id: "kulcs"`); a `palyaVege` már hívja a `taPalyaVege(id)`-t.
- `taAllomasVege()` — ez a jó válasz zárja-e az állomást (a `jlJo` `elotte`-jében hívd, az `ertekel` előtt) · `taUtolso()` — ez az utolsó állomás (a pálya vége).
- `taVar(cx, cy, r, tovabb)` — koppintásra vár a képen egy kör körül (vagy Enter; gyors módban azonnal) · `taRepit(el, a, b, ms, ivmag, kesz)` — egy SVG-elem repítése · `taVar_ms(ms)` (gyors / nyugi módban 0).

**A kép oldalán (a mintában így):**
1. **Belső:** a régi ház-rajzot (`csHazRajz` / `rlHaz`) cseréld a fantasy belsőre. A kezelt tárgyak HELYE marad (a kavics-helyek ugyanott, a fokok ugyanott), a keret-rajz lehet új (a Lámpásházban a `kfAblak` helyett `cslSzoba`: ugyanazok a `.jl-hely` / `.jl-fog` jelölések). Ha a tetőablak nem fér a képbe, a `kep()` `vb`-jét bővítsd fölfelé (a létránál `0 -64 800 584`), és nézd meg telefonon is (`JL.keskeny`): ott a kivágás legyen szűk, a feladat olvasható maradjon.
2. **Cél (5 állomás):** a cél állapotát a `J.allomasIdx`-ből rajzold (kész = `J.allomasIdx − 1`, + 1, ha a mostani animáció már lement: `JL.<x>Fel` / `JL.rlInda`). Így a kerülővel lezárt állomás is látszik. Csak a meglévő + a soron következő halványan.
3. **Állomás vége:** a `jlJo(…, elotte)` `elotte`-jében: animáció (felszálló holdkövek / felkúszó inda), utána `taUtolso()` ? vége-jelenet : `tovabb()`. A régi kérdés-feliratot töröld (`" "`, NEM üres szóköz: az üres sor összecsukja a buborékot, és a kép felugrik).
4. **Vége:** felirat „Koppints a tetőablakra!” + `mondd`, karika, `taVar` → az ablak kinyílik, felirat nélkül, 1,5 mp múlva `tovabb()`. A vége alatt a **tábla és a Kész gomb rejtve** (`kep()`: `tabla: JL.<vege> ? null : …`). Ami ott állhat, ne takarja az ablakot (a létrán a varázsalak előbb félreáll, a végén csak az ablak MELLÉ lép).
5. **Maradandó (8):** `taLakas(pid).lakott` lépés látszik mindig (a pálya alatt is). A vége-jelenetben a most járó (`lakott`-adik) már látszik, és `ta-lukt`-tal lüktet. A 8. után (`lakott === 7` a végén): „Kinyílt a …padlás!” felirat, 1,8 mp. **`lakott >= 8`: variált hely** — más ég/fal-szín, a holmik tükrözve + `ta-kek`, MÁS HELYEN (sorrend megfordítva / szobát cserélnek).
6. **Nincs ösvény (a producer, 12-12):** a pálya `id`-je a `TA_HAZ`-ban → a `palyaInditas` `taMod(pa)`-ja `ta-mod` osztályt tesz a játék-képernyőre: a sátras ösvény rejtve fut (`osvenyRejtve`: a séta azonnal célba ér, nincs odú-séta), az állomások között a kép kint marad, nincs „Mehetünk tovább”, a kerülőnél a kép lezárva kint marad. A háttér a ház színe: `style.css` `.ta-mod.ta-<kulcs>` — **új háznál ide is egy sor**.
7. **Kint:** a ház 5 állapot-SVG-jére (`kepek/<liget>/<hely>-*.svg`) a `</svg>` elé egy `<g class="tetoablak" transform="(a ház transzformja)">` a tető világos lapjára; utána `helyek.js` `kep.v` léptetése.

**Gépi próba (Opus):** a `window.UC` fogantyúi: `UC.JL`, `UC.jlRajz()`, `UC.taLakas(pid)`, `UC.cslVege` / `UC.rlVege` (a vége-jelenet önmagában is lejátszható: `UC.rlVege(UC.JL, function(){})`). A helyes bevitelt a kép `gepi(JL)`-je adja (`katt`: szelektorok → kattintás a közepükre; `gepel`: a tábla). A vége-képernyőig: `#kepernyo-vege.aktiv`.

## 5. Ha kész: napló Opusnak (a válaszodban)

| mi | hol (fájl:sor) | megjegyzés |
|---|---|---|

Írd meg: mit vettél át a rajztervből, mit rajzoltál újra, mi az, amiben bizonytalan vagy (pl. a holmik mérete, Pirka helye az ágon, átfedések), és hogy a `python build.py` hiba nélkül lefutott-e.

## 4f. 🔍 RÁKÖZELÍTÉS a matekra (a „nagy matekos” pályák közös logikája, 12-12) — minta: `src/babhaz.js` (Lámpásház)

A producer döntése: a zug ugyanaz, mint máshol (szoba, holmik, épülés, lefekvés, 8 → új ajtó), a matek pedig a zug egy TÁRGYÁN él; a kép rá-közelít, és állomásonként kihúzódik, hogy lássuk, mi épül. A jelenet-motoron:
- **Közös:** `zgKozelit({ szoba, matek, vb, keret, be, ms, kesz })` (zug.js) — a szoba-réteget a `keret`-re nagyítja, a matek-réteg előtűnik (`be: false` = vissza).
- **A kép `rajz`-a** két réteget ad (`bhRajz`): `JL.bhNezet` = `"szoba"` · `"anim"` (mindkettő) · `"matek"` (alap). A `kep()` a táblát elrejti, ha nem matek; az `utan` a motor varázsalakját rejti a szobában (ott a szoba saját varázsalakja áll, mert vele együtt nagyítódik).
- **`indit`** → `bhBelep`: ha `!J.bhBent`, szoba → 1,2 mp vagy koppintás (állomás után azonnal) → ráközelít → `mondd(f.felolvas)`.
- **Állomás vége** (`jlJo` `elotte`-je, a cél-animáció után): `bhAllomas` (kihúzódik, az új darab lüktet, csilingel, 1,2 mp/koppintás, `J.bhBent = false`) · utolsó: `bhVege` („Kész a …!”, 8.: babák + „Kinyílt a Csillagpadlás!”) → `bhLefekszik` (taRepit az ágyhoz, `felnez-all` → `uni-alszik`).
- **🖼️ 12-13 (élő megnézés után) — ÉRVÉNYES, felülírja a fenti „két réteg a buborékban” részt:** a szoba NEM a matek-buborék képén van, hanem a játéktér **saját teljes képernyős rétegén** (`#bh-vilag`, SVG, `meet`, a buborék alatt; `bhVilagRajz`, csak változáskor rajzol újra, a `ta-` azonosítók `bhv-ta-` néven). A `bhRajz` csak a matekot adja a buborékba. Ráközelítés: `bhMozgat` → `bhGeo` (a babház-ablakok közepe → a `.jl-kep` közepe, „cover”), `bhAllit` a réteg belső `<g>`-jén; közben a buborék + válaszsáv átlátszósága (`bhBub`). Ráközelítve a szoba nagyítva látszik a buborék körül. Felirat a szobában: `#bh-felirat` (`bhFelirat`). **Épülés = „Tedd a helyére!”** (`bhHelyre`): az új darab a babház mellett lebeg (`BH_LEBEG`), a helye halványan lüktet; EGY koppintás (darab vagy hely) / Enter → a helyére röppen, csilingel; **nincs időkorlát**. A `taMod` minden pálya elején `bhVilagTorol`-t hív. A `zgKozelit` (zug.js) így most nincs használva — a következő nagy matekos pálya a `bhMozgat`/`bhGeo` mintát kövesse.
- **Darabszám** a `J.allomasIdx`-ből (a kerülő is számít); a rész = `taLakas(pid).lakott`. Az Égig érő létránál ugyanez a váz: más szoba-rajz, más keret, más 8 rész.
- **🌳 12-13: a váz KÖZÖS (`BH_HAZ` leíró, babhaz.js).** Egy új nagy matekos ház = egy leíró: `lakott()`, `elr(L)` (w, h, uni, fekszik), `szoba(L)` (a teljes szoba SVG-je, a `.bh-hely` / `.bh-lebego` / `.bh-lebego-in` / `.bh-uni` / `.bh-uni-irany` osztályokkal), `keret(L)` (a ráközelítés célja), `hova(L)` ([x, y, nagyság]: a darabok csoportjának transzformja), `lebeg` + `lebegX`, `nev` (8), `nyit`, `kulcs(L)`, `fejFlip`, `vege8(L)`. A kép bekötése: `rajz` → `bhRajz(L, matek, "kulcs")` · `indit` → `bhBelep(L, "kulcs", utana)` (az `utana` a ráközelítés után fut a felolvasás helyett, pl. a létra kitöltése) · `utan` rejti a motor varázsalakját · a cél-animáció után `taUtolso() ? bhVege : bhAllomas` · CSS: a `ta-<ház>` osztályra a `.bh-vilag` / `.valaszter` / `.tovabb-link` / `.bh-felirat` szabályok. Példa: `src/gyokerszoba.js` (Égig érő létra, `BH_HAZ.egigfa`).
- **🚂🎈 12-13: a második 8 (9–16. végigjátszás) — `src/masodik8.js`.** A leíró `masodik` mezője: `hova(L)` (a darabok csoportja) · `lebeg` · `lebegX` · `kesz(L, m)` (egy rész elkészültekor: a vonat utat tesz / a léghajó kört repül). A `bhMax(L)` = 16, ha van `masodik`. A szoba-rajz (`bhSzoba` / `egSzoba`) `ej` (≥ 8) esetén rajzolja rá (`kvRajz` / `lhRajz`). A kisvasút minden darabja a saját helyén van a szoba koordinátáiban; a telefonos útvonal külön (`KV_G.keskeny`). 16 után nem épül semmi.
