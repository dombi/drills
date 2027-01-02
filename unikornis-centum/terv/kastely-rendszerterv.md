# 🏰 Matekász-kastély — rendszerterv (1–3. kód-kör, 2026-12-19)

Alap: `SZABALYOK-mini-vilag.md`, `kastely-zaszloterem-tervlap.html` (D1–D4 A), `-stilusminta.html`, `-rajzterv.html` (mind ✅).
1. kör: hasadék · átmenet · völgy · Zászlóterem 1. tárgya (címerpajzs) · ①–② lépcső · visszatérés · kis jelvény. 2. kör: lásd a 6. pontot.

## 0. ⚠️ Új terem falakkal készül (a producer, 2026-12-19)
**A Lovagteremtől kezdve minden új terem zárt kóddal épül.** A Zászlóterem és a Bálterem még nem ilyen: azok a kód-rendrakáskor kapnak falat, addig nem bontjuk szét őket.
- **Mit:** a terem fájljai zárt névtérben vannak (`(function () { … })()`), kifelé csak a szükséges bejárat látszik (`BH_HAZ.<terem>`, `GEN.<pálya>`, `JELENETEK.<pálya>`, a rajzkészlet egyetlen neve). Minta: a `ZT_RAJZ` a `kastely-rajz.js`-ben.
- **Befelé:** a terem csak a közös modulokat használja (`kastelyTerem`, `jelenet.js`, …), másik terem belső nevét soha. Ami két teremnek kell, az közös modulba kerül.
- **Elnyelt hiba nincs:** üres `catch` új teremben nem maradhat.
- **Miért:** a `build.py` minden fájlt egy közös térbe fűz, ezért egy névütközés vagy átírás másik termet is elronthat.
- **Ellenőrzés a kód-kör végén:** a terem fájljaiban a legfelső szinten csak a fenti bejáratok állnak.
- **Sorrend:** a Lovagterem előtt jön a kód-rendrakás (automatikus próba élesítés előtt → elnyelt hibák a pultra → kódellenőrző → falak).

## 1. Modulok (`build.py` sorrend)
| fájl | mi van benne | mire épül |
|---|---|---|
| `src/kastely-rajz.js` | a jóváhagyott rajzkészlet (`ZT_RAJZ`, zárt névtérben: a forrás rövid nevei ütköznének) | `terv/utca-rajzok/kastely-*.js` |
| `src/volgy.js` | `HELY_ATMENET.hasadek` („Be a hegybe!” / „Ki a hegyből!”), `kastelyNyitva()` | hely.js horog, barlang.js minta |
| `src/mindet.js` | „mindet kirakom” motor: megoldások, sorok, hiányzó, lépcső-adatok, következő fal. Csak számol, nem rajzol | — |
| `src/visszater.js` | friss / ingadozik / stabil lépcsőnként, kulcsonként (`P().visszater[kulcs]`) | tudas.js nap-kulcsa (`tenyNap`) |
| `src/zaszloterem.js` | a mini világ: `BH_HAZ.zaszloterem`, kamera, címerpajzs | babhaz.js váz |
| `src/zaszlofal.js` | `GEN.zaszlofal`, `JELENETEK.zaszlofal`: a fal képe és menete | a fentiek + jelenet.js |

## 2. Mozgó kép (eltérés a többi háztól, jóváhagyva)
A terem 2400 × 720. A váz 1200 × 720-as (telefonon 480 × 720) ablakot lát: `translate(-camX)`, `camX` = az épülő tárgy helye − fél ablak, a terem szélén belül.
A váz mértana (`hova`, `lebeg`, `uni`) már az ablak koordinátáiban számol, ezért a `babhaz.js` nem változik. Kézi lapozás: 6. pont.

## 3. Mennyi tárgy épül
`BH_HAZ[…].max` = ennyi tárgy van kész kódban (most 16: két rész, 8–8). Utána a fal játszható marad, de új darab nem jön; a számláló megáll a `max`-nál, így a következő körben az új tárgy elölről épül.

## 4. Zárás
✅ NYITVA a gyerekeknek 2026-12-19 óta (a producer kérésére; a `probara` sor törölve). A következő, próbára váró teremhez ugyanez a zár használható: `probara: true` a receptben. Ekkor látszik: a pulton „Látszik = igen”, a producer MRZS kódjánál, vagy `?kastelyproba` címmel. Nyitás = a `probara` sor törlése.
A völgy és a Zrínyi-bástya mindenkinek él; ha a pulton a Zászlóterem „Látszik = nem”, a kapu csukott: „A kapu még zárva van.”

## 5. Vissza-út
A „fejtoro” egyszerre világ-hely és régi liget-belső. `ligetKozelkep(regio)` mondja meg, melyik közelkép melyik helye viszi a ligetet:
Zrínyi-kártyák → „← Fejtörő-völgy” → a bástya elé → „Ki a hegyből!” → térkép. A pálya végi „🐴” gomb és az odavisz továbbra is a térképre megy.

## 6. Kiskapuk
Korai „Nincs több!” nem ad semmit; üres falnál csak szól; végigvezetett fal nem léptet és nem ad jelvényt; a hosszú úttal kihagyott fal nincs könyvelve.

## 6. 2. kód-kör: ③–④ lépcső, 2–7. tárgy, jelvények, pult
- **Motor (`mindet.js`)**: minden elem betűsor; ami ugyanannak számít, ugyanaz a betűsor (`mkKanon`). Fajták: `csik` (készlettel is: két piros, egy fehér), `valaszt` (forma + szín + jel), `par` (kapu, lovag), `lada` (egyforma ládák). Új fajtához: `mkUres`, `mkKesz`, `mkTesz`, `mkKov` és egy rajz a `ZF_ELEM`-ben.
- **③ 12-es fal**: csak egy formát rak ki (4), aztán „Hány zászló lesz összesen?”. Rossz számnál megjelenik a többi sor helye, azon megszámolható; ez már nem elsőre jó.
- **Tárgyak (`kastely-targyak.js`, `ZT_TARGYAK`)**: a rajzterv formái. Eltérés: a falikárpiton a gyerek saját unikornisa van.
- **Lapozás**: csak „Tedd a helyére!” közben, csak kész tárgyhoz (`ztLapoz`). Ha minden kész, állomásonként más tárgyhoz megy a kép.
- **Jelvény**: mindig arany, három méret (`badges.js`, `meret`). A közepes és a nagy mind az 5 lépcsőt kéri, a 3. kör óta megszerezhető.
- **Pult**: gyereklap „🏰 Matekász-kastély” rovat (lépcsőnként friss / ingadozik / stabil) és a mátrixban „🏰 Ismétlés” (`overrides[pálya].regi`, 1–2).

## 7. Élő megnézés után (2026-12-19)
- **A sorrend nem számít**: a ládás és a kapus feladat ki is mondja; ismétlésnél: „Ez ugyanaz, csak más a sorrend.”
- **Egész terem**: a 2. pont ablaka mellé egy kicsinyített nézet (`ztEgesz`, `ztTranszf`). Magától: belépéskor és egy tárgy elkészültekor, ha már van kész tárgy. Gombbal („Egész terem” ⇄ „Közelebb”): „Tedd a helyére!” és „Koppints…” közben; ugyanekkor a nyilakkal sétálni is lehet. Matek közben nincs.
- A váz két új horga (`babhaz.js`): `nezelod(L, sz)` és `haza(L)`. Új kastélyteremnél ugyanez használható.

## 8. 3. kód-kör (2026-12-19)
- **⑤ számkártyák** (`fajta: "szam"`): az elem számjegyek balról jobbra, álló sávokon; 0 nem állhat elöl. Szabályok (`fal.szab.t`): `egyszer`, `paros`, `osszeg`, `szorzat`, `tizes`. Számbillentyűvel is megy.
  - `tizes` (10 | 20, 21 | 30, 31, 32): a producerrel megbeszélt új fal, ellenpélda a ③-hoz: a sorok nem egyforma hosszúak, nem lehet szorozni.
  - Egy játékban előbb minden fajta sorra kerül (`zfSzamFajta`); a négyjegyű csak akkor jön, ha a lépcső egyszer már segítség nélkül ment.
- **8. tárgy**: toronyajtó, az 5. darabnál kinyílik. A „Kinyílt a toronyajtó!” is koppintásra vár.
- **2. rész**: `ztResz` (0, 1), `ZT_RAJZ.HELYE2` (tükrözött helyek), `ZT_RAJZ.szinek(1)` (színcsere a `G` és `K` színezőben; rajzolás után mindig vissza 0-ra). 16 tárgy után nem épül új.
- **Vissza az első terembe**: a 2. részben „Az első terem” gomb (`ztMasik`, `ztAtmegy`), hogy ne tűnjön el, amit a gyerek épített.

## 9. A rendezési elv (2026-12-19, tervlap: `terv/kastely-zaszloterem-rendezesi-elv-tervlap.html`, D1–D5 A)
- **Fő cél** (a producer): a gyerek minden leszámlálásnál tanulja meg, milyen rendezési elv szerint számol le. Minden falon ugyanaz az elv: *mint a névsorban, előbb az „eleje” dönt*. A megoldások listája (`mkMind`) eleve névsorban van; a színek ábécéje az asztal sora balról jobbra.
- **Motor** (`mindet.js`): `mkRendHely` (melyik hely szerint haladt; -1 = nem volt rend; `mkVoltRend` erre épül) · `mkEleje`, `mkElvMondat` („Mint a névsorban: előbb a felső csík dönt.”) · `mkSorKov`, `mkElejeMinta` (⑥).
- **Minden fal után** (`zfRendMutat`, `zaszlofal.js`): rendben haladt / végigvezetés → egy lépés: „Rendben haladtál! + elv-mondat”, a csoportok eleje arany keretben (`demo.minden`, `demo.h`) · összevissza, először: repülés → elv-mondat → csoportonként mondat · máskor: repülés az elv-mondattal.
- **⑥ „Sorban!”** (`MK_LEPCSO[6]`, `fal.sorban`): mindig a névsorban következőt kell kirakni (`zfSorHiba`): 1. „Ez még nem a következő.” 2. + a következőből a közös eleje és az első eltérő hely dereng 3. végigvezetés. A feladat utolsó sora: „Névsorban! Előbb … dönt.” `MK_LEP_MAX = MK_LEP_OSSZ = 6`: a közepes és a nagy jelvényhez a ⑥ is kell (a már megkapott jelvény megmarad). Pult: `VT_NEVEK` + „Sorban!”.

### ⑦ lépcső: „akiből csak egy van, az választ helyet” (2026-12-22)
- **Miért** (a producer, 12-22): a Bálterem 2 piros + 1 fehér + 1 kék zászlóját (④ `csik`) a gyerek előbb itt rakja ki, és csak ott számolja ki.
- **Falak**: kicsi 2 + 1 (3 zászló); rendes felváltva 3 + 1 (4) és 2 + 1 + 1 (12). A felváltás oka: a 12 zászlós fal 48 koppintás.
- **`fal.egy`**: a magányos csík színe; a csoport nem a felső csík, hanem az ő helye (`mkCsoportok(mind, fal)`). A ④ lépcső 2 + 1-es fala is így áll rendbe.
- **Kész fal** (`zfEgyMutat`): egy magányosnál egy sor („A fehér mindig eggyel lejjebb kerül.”), kettőnél 4 oszlop × 3 (`x.oszl`; laptopon a mondat a feladat helyén). Ha a gyerek a másik magányos szerint haladt rendben, az oszlopok aszerint állnak.
- **Próba**: `?kastelyproba=7` a Zászlóteremben is arról a lépcsőről ad falat. A közepes és a nagy jelvényhez innentől 7 lépcső kell; a már megszerzett marad.

## 10. Bálterem és előcsarnok (1–3. kód-kör, 2026-12-19 … 12-21; tervlap, stílusminta, rajzterv, számolós képernyő: `terv/kastely-balterem-*.html`, ✅)
- **A termek közös váza**: `src/kastely-terem.js`, `kastelyTerem(C)`. A 2., 6. és 7. pontban leírt kamera, lapozás, „Egész terem” és a két rész innen jön; a `zaszloterem.js` és a `balterem.js` csak adat és rajz. Stílus: közös `.ta-kastely` osztály.
  - `egeszTol`: hány kész tárgytól mutatja magától az egész termet (Bálterem: 2, mert egyetlen tárgynál csak üres termet mutatna).
- **Bálterem**: `BT_RAJZ` (`balterem-rajz.js`, zárt névtér, saját `ta-bt-` azonosítók). 2–7. tárgy: `BT_TARGYAK` (`balterem-targyak.js`); a 8. (kertajtó) és a 2. rész: `BT_KERT` (`balterem-kert.js`); `max: 16`. **A gyerekeknek NYITVA** (a producer), mind a 7 lépcsővel (2026-12-21).
- **Motor** (`muvelet.js`, csak számol): `mvFeladat(lep, kicsi, minta)`; ① egyforma ágak, ② elfogy vagy nem. `mvBiral` → `jo` · `szamol` (a művelet jó, az eredmény nem) · `hogyan` (csak az eredmény van, vagy „24”) · `kep` (a művelet nem illik). A számok sorrendje mindegy; az összevont (6 · 4) és az ismételt összeadás (4 + 4 + 4) is jó.
- **Kottaállvány** (`kottaallvany.js`): a gyerek maga írja fel az egész műveletet. Képet magától semmi nem nyit; a „Segíts!” a végigvezetést indítja (lásd lent). **Nincs képernyős számgomb** (a producer, 12-19): mint minden pályán, billentyűzetről írnak. Laptopon `bill`, `billJel`; telefonon a lapra koppintva a közös láthatatlan mező (`#jl-beiras`, a kép `mezo` adata) hozza fel a telefon billentyűzetét, a szövegét a `beir` horog teszi a lapra. Az Enter a művelet után kiteszi az egyenlőségjelet.
- **Végigvezetés** (`vegigvezetes.js`, 2026-12-19; tervlap: `terv/kastely-balterem-vegigvezetes-tervlap.html`, ✅ mind A). A játék nem tanítással kezd.
  - Elsőre jó: „Igaz!”, jön a következő, elv-mondat nélkül. 1. tévedés: egy kérdés a saját hibájához (`vzOka` → `sug`: `ossze` · `nemesik` · `sok` · `fogy` · `mas`). 2. tévedés vagy „Segíts!”: végigvezetés. Jó művelet + rossz eredmény: csak újraszámolás, ebből végigvezetés nem lesz (`x.szam`).
  - Lépések (`x.vez.fazis`): `rak` → `egy` → `elso` → `mind` → `jos` → `muv` → (3–4. helynél `tobb` → `muv`) → `vege`. Mindet a gyerek csinálja; a kép az oszlopos tábla, mellette füzetlap. A régi ágrajz (`BT_RAJZ.kep`) és a „Mutass képet!” megszűnt.
  - **A helyek a kártyákon is látszanak** (a producer, 12-19): futóknál minden pár dobogón áll (`vzPar`, `vzFok`; az 1. fok magasabb), a sornál egyforma, számozott fokon.
  - **A kép maga a szorzás** (a producer, 12-19): a művelet kérdésénél a kék keretesek száma a kék tényező, egy oszlop narancs kerete a narancs tényező (`vzSzorzas`, `VZ_SZIN`). Az eredményt és a műveletet a gyerek írja be; a testvérfeladatban már nincs kép.
  - Mind a hat feladatfajtára működik (futók, sor, torony, ruha–cipő, kalap–maszk, kalap–maszk–öv). Új fajta: a mondatai a `vzSzov`-ba, a tárgyai az `mvFeladat` `sz` listájába.
  - Utána testvérfeladat (`mvTestver`): ugyanaz a fajta, ugyanannyi hely, más számok. A mentésben várja a gyereket (`P().visszater.balterem.testver`), amíg meg nem oldja: kilépés vagy a pálya vége után is ez jön.
  - Telefonon saját elrendezés (`VZ_ELR.keskeny`, `vzHely`): minden egymás alatt, a kép a teljes szélességet kapja.
- **Előcsarnok**: `HELYEK["kastely-csarnok"]`, közelkép a közelképben (`helyGazda`, `helyLegbelso`). Rajz: `csarnok-export.py` → `kepek/csarnok/` (háttér · mozgó réteg · `elol` = a korlát az unikornis előtt · ajtók jelvény szerint). Nincs benne matek és számláló.
  - **Csak akkor nyílik, ha a Bálterem látszik** (`csarnokNyilik`): amíg egy terem van, a kapu egyenesen a Zászlóterembe visz.
  - **ELTÉRÉS a tervtől**: a Lovagterem nincs benne. A belsejéről még nem készült terv és rajz; a lépcső tetején addig a rózsaablak áll.
- **Oldalra nézés álló telefonon** (`hely-tolas.js`): minden tájon és közelképen. Nyíl vagy húzás; a kép az unikornissal megy; a nyíl világít, ha arra van a következő hely. Ahol a zóna kifér (laptop, fekvő telefon), nem csinál semmit.
- **Jelvények**: „Ködoszlató” (kicsi), „Bálmester”, „A Bálterem őre”. Az utóbbi kettőhöz mind a 7 lépcső kell (`MV_LEP_OSSZ`), 2026-12-21 óta megszerezhető.

### 2. kód-kör: ③–⑤ lépcső, 2–7. tárgy (2026-12-19)
- **Mi látszik a gyereknek**: a ③–⑤ nyitva (a producer élőben megnézte, 12-20). A még zárt lépcső csak a producernek jön (MRZS-kód vagy `?kastelyproba`, közös függvény: `kastelyProba()` a `volgy.js`-ben). `?kastelyproba=3` (4, 5): a feladatok rögtön arról a lépcsőről jönnek, a mentett lépcső nem változik.
- **③ A kényes hely előre** (számkártyák: `nullas`, `paros`, `paratlan`). Új fázis, `kenyes`: a gyerek koppint arra a helyre, ahová nem kerülhet akármi, és onnan kezd. `rend`: hányadik hely az 1., 2., 3. gondolat; `elsok`: kik állhatnak ott.
- **④ Osztva kettővel** (`kez`, `foci`, `kendo`, `atlo`, `sakk`, `csik`). Új fázis, `ugyan`: „Hányan gondoltak ugyanarra?” Ha ketten, a tábláról elhalványul, ami kétszer volt (`vzHalv`), és a gyerek felírja az egész műveletet (`V.vegso = 1`). A csíknál a két egyforma szám nélkül ugyanaz a zászló.
- **⑤ Felezhetek?** (`ajandek`, `kapitany`, `tanc`: nem · `orseg`, `kez`: igen · `gomboc`: igen, és külön hozzá a két egyforma, `kulon` fázis, `V.vegso = 2`). Felváltva jön felezős és nem felezős (`t.felez` a mentésben).
  - ELTÉRÉS a tervlaptól: a fagyinál 3 íz helyett 4 (testvér: 5), mert 3 ízzel a rossz 3 · 2 is 6-ot adna.
- **Elbírálás** tagokra bontva (`mvTagok`, `mvEgyezik`, `jok`): jó a 4 · 3 : 2 és a 3 + 2 + 1 is, nullánál az „összes mínusz a 0-val kezdődők” is.
- **Mondatok**: `vegigvezetes-szov.js`. Új feladatfajta = egy sor a `VZ_PAR`-ban és egy a `MV_PAR`-ban.
- **Matek-őr**: a Bálterem minden mintáját (`mvMind`, a zártakat is) egyenként végigszámolja, szorzás nélkül.

### 3. kód-kör: ⑥–⑦ lépcső, kertajtó, kerti bál (2026-12-21)
- **Mi látszik a gyereknek**: minden, `MV_LEP_NYITVA = 7` (a producer, 12-21, élő megnézés nélkül). Megnézéshez: `?kastelyproba=6`, `=7`.
- **Új feladatfajták** (`muvelet-eset.js`, `ES_FAJTA`; a feladaton `f.eset`): ⑥ `lepcso` (a tízes nagyobb az egyesnél) · `legalabb` (legalább két szín) · `otos` (van benne 5-ös); ⑦ `csoport` (kézfogás csoportonként) · `csapat` (háromfős csapat, osztás 3-mal) · `otoszt` (5-tel osztható, 1–2–3 jegyű), és a korábbi fajták keverve. Az 1. tévedés kérdése: `esSug`.
  - ELTÉRÉS a tervlaptól: a csapatnál 5 helyett 6 gyerek (testvér: 4), mert 5-nél a rossz 5 · 4 : 2 is 10-et adna.
- **Végigvezetésük** (`vegigvezetes-eset.js`): fajtánként egy lépéslista (`esLepesek`) és egy kép (`ES_KEP`). Fázisok: `kopp` (koppintás a képre) · `szam` · `muv` · `vege`. Új fajta = egy sor az `ES_FAJTA`-ban, egy lépéslista, egy kép.
- **④ + ⑤ együtt**: ha a ⑥-tól bármelyik nem stabil, párban jönnek vissza, egy felezős és egy nem felezős (`kaParban`).
- **A lap** 16 jelig enged (1 + 2 + … + 9 kifér); a végigvezetés mezőjében a hosszú összeadás két sorban áll.
- **Kerti bál** (`balterem-kert.js`): a forma a rajztervé, változatlanul. A színcsere saját táblával megy (`ZT_RAJZ.szinek(tábla)`, `C.szinek`); a közös váz új kapcsolói: `masik` (a két rész gombfelirata), `lebeg2` (a 2. rész saját lebegő helye), a `targy()` `resz` és `lent` bemenete (a nyitott ajtónál a csukott szárnyak eltűnnek).

### A ④ csíkos zászlója újra (2026-12-26; a producer: „túl bonyolult, én is elveszek benne”, a képek: ✅)
- **A gondolat**: a magányos kék választ helyet (4), a fehér választ helyet (3), a két piros kitölti a többit → 4 · 3. Nincs számozott csík, félkész zászló, 24 : 2. Aki 4 · 3 · 2 : 2-t ír, annak is jó.
- **Út**: a `csik` a `muvelet-eset.js` feladatfajtája lett (`ES_FAJTA`, `f.eset`), lépései és képe a `vegigvezetes-eset.js`-ben. A lépcsője maradt a ④. A régi ág (`vzCsikSzov`, `MV_CSIK`, `BT_RAJZ.csik`) megszűnt.
- **A kép**: `f.fal` = nincs tábla és füzetlap, a zászlók a bálterem falán lógnak (`ZT_RAJZ.zaszlo`, `rud`, `vaszon`, ugyanaz, mint a Zászlóteremben). A gyerek a sávokra koppintva próbálgat; a kék ott marad, ahová tette; a kész zászló átrepül a kis rúdra. A művelethez 4 oszlop × 3 zászló, a kék helye bekeretezve.
- A `b` változat: 2 kék, 1 fehér, 1 piros. Sárga ne legyen: telefonon a „sárga mezőre” kell koppintani.
- Telefonon a bálteremi végigvezetés doboza 6vw-vel jobbra csúszott, és levágta a kép szélét (`left:0` hiányzott, `style.css`).

## 11. Képcsarnok (1. kód-kör, 2026-12-27; tervlap, stílusminta, rajzterv: `terv/kastely-kepcsarnok-*.html`, ✅)
- **Mi látszik a gyereknek**: a terem NYITVA van 2026-12-27 óta (a producer kérése). Ha a pulton elrejtik, az előcsarnokban az ajtaja helyén ablak áll (`helyek.js` `zarva: "ablak"`), és a neve sem íródik ki (`hely.js` `helyRejtve`). `?kastelyproba=1` … `=9`: a feladatok arról a lépcsőről jönnek.
- **Modulok**: `eletkor.js` (`ELETKOR`: csak számol; feladatok, hiba-ok, végigvezetés lépései) · `tortaasztal.js` (a feladat képe és menete, `GEN` / `JELENETEK.kepcsarnok`) · `kepcsarnok-rajz.js` (`KPC_RAJZ`: család, torta, gyertya, szalag, asztal) · `kepcsarnok-targyak.js` (`KPC_TARGYAK`: a fal és a tárgyak) · `kepcsarnok.js` (a terem, a közös `kastelyTerem` vázon) · `kastely-diszek.js` (`KASTELY_DISZ`: díszek; `KASTELY_KOZOS`: ami a többi teremből kell, egy helyen kiadva).
- **Előtag**: `kpc` / `KPC_` / `ta-kpc-` (a `kc` a Kétarcú kristályé).
- **① lépcső**: egy torta (n év múlva, n éve, és visszafelé: most hány éves). **② lépcső**: két torta. **Fő gondolat (a producer, 2026-12-27): nem az, hogy ki hány éves, hanem hogy MINDIG ugyanannyival idősebb vagy fiatalabb.** A különbség piros-fehér csíkos gyertya, széles fehér szegéllyel, fehér emeleten (a korábbi lila elveszett a ruha és a haj előtt); nagy számoknál gyertya helyett szalag, a különbség ott is piros. Amikor a különbségről van szó, a piros rész lüktet. Új feladat = egy sor a `LEPCSO`-ban, mindig párban (feladat + testvére).
- **Tévedés**: az 1. után kérdés a saját hibájához (`ELETKOR.oka`, `sug`) és bejön a lapozó (a ②-nél a gyerek saját válaszából számolt különbséggel: „Így Hanna 10 évvel lett volna idősebb. Most is ennyivel idősebb?”); a 2. után, vagy a „Segíts!”-re végigvezetés, utána testvérfeladat kép nélkül. A ② végigvezetése: mennyivel idősebb most → lapozás → mennyivel idősebb ekkor (a gyerek veszi észre, hogy ugyanannyival; a szám közben nem látszik) → a kérdezett kor → **életszerű zárómondat** (`eletbol`: testvér, egyidős osztálytárs, versenyzők korosztálya, „amikor te születtél”). Végigvezetés után a válasz nem számít elsőre jónak (`f.vezet`, `J.allomasHibatlan`).
- **Tárgyak**: 4 kész (családi festmény, festőállvány a gyerek saját unikornisával, állóóra, éggömb), az 5–8. a 2. kód-körben (lent), az esti díszterem a 3.-ban.
- **A közös váz új kapcsolója**: `reteg` (egy darab több rétegben állhat: a festmény kerete a család előtt és mögött is).
- **A fal**: egyszer rajzolódik, utána egyetlen kép (`kepul`), két oldalt tükörben, lent 1000-ig folytatva, ezért egész terem nézetben, széles képernyőn és álló telefonon sincs vágott széle.
- **Matek-őr** (`probacsapat/gepi/matek.js`): a feladat szövegéből, a játék számítása nélkül is kiszámolja a választ, és minden mintát (`eletkorMind`) végignéz.

### 2. kód-kör: ③–⑤ lépcső füzettel, 5–8. tárgy (2026-12-27)
- **Modul**: `eletkor-egyutt.js` (`ELETKOR_EGYUTT`): a három új gondolat szövege, hibái, végigvezetése; a minták az `eletkor.js` `LEPCSO`-jában, a közös belépő is az.
- **③ együtt**: *egy év alatt annyival nő, ahányan vannak*. Az új gyertyák zöldek, visszafelé az eltűnők halvány helye látszik. Nagy koroknál szalagos kép.
- **④ és ⑤**: a segítségük a javító körben (lent) megújult.
- **Füzet**: a ③-tól az első ilyen feladatnál magától bejön (`sfBejon`), a teremben félreáll (`sfFelre`). Nyitott füzet mellett a kép telefonon is kicsi elrendezésre vált (`Q.fz`), a torták a füzet fölött maradnak. A füzet sosem válaszhely.
- **Tárgyak**: bársonykanapé · hintaló + játékpolc · unikornisszobor · aranyajtó, `max: 8`. Az 5. darab indítja el a tárgyat, ezért az `r(kesz)` tudja, hogy lent van-e már: a **felhúzókulcstól** indul a hintaló és a vonat, az **aranykulcstól** nyílik ki az ajtó (**eltérés a rajztervtől**). A `kezben` rajz: így látszik az 5. darab, amíg a gyereknél van.
- **8 tárgy után** a nyitott ajtón át az esti díszteremben folytatódik az építés (3. kód-kör, lent).
- **A közös váz**: a „2. rész” (`ztResz`, `ztMasikGomb`) csak ott számít, ahol `max` nagyobb 8-nál.
- **Az új darab** ebben a teremben csak nő-csökken, nem halványul (`kpc-uj`): a nyitott ajtón átlátszana a fal.

### Javító kör: a ④–⑤ lépcső segítsége (2026-12-27; `terv/kastely-kepcsarnok-segitseg-tervlap.html`, ✅ mind A)
- **Miért**: a producer szerint a gyertyák és a „lapozz, amíg jó nem lesz” nem módszer, mert a gyerek nem tudja máshol használni.
- **④ együtt ennyi: táblázat** (`x.tab`, `tablaHely`, `tablaRajz`): két oszlop, középen felül a közös életkor, jobbra „mennyivel idősebb?”. A gyerek a kérdezett oszlopba ír, a másik kor magától kijön, minden próbája ott marad (ha nem fér ki, a legrégebbi esik ki). Itt a **próbálgatás teljes értékű megoldás**: a nem talált szám próba, nem tévedés, a naplóba sem kerül.
  - 1. tévedés: kinyílik a táblázat, az első sorban az ő száma. A 2. próbától, vagy „Segíts!” után azt is megmondja, merre próbálkozzon („Írj Lucának kisebb számot!”). A mondat a beírt számokról szól, ezért „Így Róza lenne az idősebb. De Vince az idősebb!”, nem „Itt Róza az idősebb”.
  - A legelső feladat („Hány éves lehet?”) végig a táblázatban van; a két lehetséges pár után jelenik meg a harmadik oszlop. Itt a próbálgatás nem számít botlásnak (`semleges`).
  - Legfeljebb 25-ig, két emberrel.
- **⑤ kétszer annyi**: a legelső feladat az **élő példa** (`szulo`: Luca anyukája 29 éves volt, amikor Luca született → 58; testvére a királynő és Róza, 30 → 60). Az 1. tévedés után a kép arra az évre áll, amit a gyerek mondott (`tippEv`), lapozó nincs. A végigvezetés három kérdés egy táblázatban, fölötte két szalag: hány éves volt a nagyobb a kisebb születésekor → hány éves lesz, amikor a kisebb is ennyi → hány év múlva. A „korkülönbség” szó nem hangzik el.
- **Ami kikerült innen, és a 3. kód-körben külön lépcső lesz**: ⑥ nagy számok (királyi pár 35, 41 · Áron és a szomszéd király 9, 37 · a három testvér 10, 12, 16 / 7, 9, 13), a rövid úttal: a többletet leveszem, a maradékot egyformán elosztom; más mesével is. ⑦ háromszor, négyszer, ötször annyi (10, 40 ×3 · 10, 38 ×3 · 7, 37 ×4 · 5, 33 ×5). A korábbi ⑥–⑦ a ⑧–⑨ lesz, ezért `ELETKOR.OSSZ` = 9.
- **Régi mentés**: ha egy félbehagyott testvérfeladat már nincs a lépcsőn, a játék elengedi, és rendes feladatot ad.
- **Új figura**: Luca anyukája (`CSAL.anyu`), a királynő váza gallér és korona nélkül, Luca hajszínével, szalagjával és rózsájával.

### 3. kód-kör (2026-12-28): 6–9. lépcső és az esti díszterem
- **Modulok**: `eletkor-nagy.js` (`ELETKOR_NAGY`: a ⑥ és a ⑦ szövege, hibái, végigvezetése) · `kepcsarnok-nagy.js` (`KPC_NAGY`: „együtt N” szalag, számgyertya, a mesék tárgyai, a táblázat fölötti szalagok) · `kepcsarnok-este.js` (`KPC_ESTE`: a díszterem tárgyai és fala). Az `eletkor.js` `GON` táblája mondja meg, melyik feladatfajta melyik gondolathoz tartozik (`f.gon`); a ⑨ ebből keveri a régieket.
- **⑥ nagy számok: EGY utat tanít, a különbség levételét** (a producer döntése). A segítség kis számokkal kezd (Luca 4, Áron 7; csak az első alkalommal, `visszater.kepcsarnok.kicsiben`), utána a feladat számaival: a többlet → marad → egyformán → hány éves. A táblázat fölötti szalagokról látszik, hogy a piros többlet levétele után egyforma részek maradnak. A tévedés után itt is lehet próbálkozni a táblázatban, mint a ④-en. A testvérek hárman is lehetnek; négy feladat más mesével szól (almásládák, szalagok, diós zsákok, perselyek).
  - A tervlap könyvespolca és gesztenyéje helyett zsák és persely áll: azokon a képről leszámolható lett volna a válasz.
- **⑦ hány év múlva együtt ennyi**: most együtt → hiányzik → egy év ennyit hoz → hány év. A második fajta az **utolérés**: a három gyerek együtt évente 3-mal nő, a felnőtt 1-gyel, tehát 2-t hoznak be.
- **⑧ háromszor, négyszer, ötször annyi**: dobozokkal (lent, „javító kör”). Van „mint most” és múlt idejű változata is.
- **⑨ vegyesen**: az első feladat után ugyanazokkal a számokkal jön a másik kérdés (`J.taEllen`): mennyivel lesz idősebb (nem változik) ↔ hány évesek lesznek együtt (nő). Utána minden korábbi gondolatból egy-egy.
- **Esti díszterem** (`max: 16`): emeletes torta · ajándékhegy · lampionsor · cukrászkocsi · körhinta · lufikapu · bábszínház · erkély. A formák a rajztervéi. **Eltérés**: ott az 5. elem fény vagy mozgás volt; itt kézbe fogható darab, és attól éled meg a tárgy (cukorkorona · masni, kipattan a doboz · aranycsillag, kigyúlnak a lampionok · kakaóskanna, kigyúl a füzér · fényfüzér, elindul a körhinta · csillaglufi · két báb, fölmegy a függöny · rakéta, indul a tűzijáték).
- **A közös váz új kapcsolói**: `uni2`, `lebeg2` (0 = alaphely): a 2. rész saját, nem tükrözött helyei. A gombok felirata: „A képcsarnok” / „A díszterem”.
- **A fal képpé alakítása** közös (`KPC_TARGYAK.eszkoz.falKep`): mindkét terem fala egyszer rajzolódik ki, utána kép; a csillagos ég él, előtte áll a fal képe. A díszterem 16 tárggyal kb. 2700 rajzelem, a Bálterem kertje kb. 5000.
- **A halvány hely** („Tedd a helyére!”) a tárgy ELŐTT látszik mindkét teremben: korábban a bábszínház függönye és az aranyajtó eltakarta.
- **Matek-őr** (`matek.js`): az összes új mondatot a szövegéből számolja újra; a 114 mintán lefuttatva 0 hiba, és mind a 114-nél szól, ha a válasz eggyel eltér.

#### Javító kör a 6–8. lépcsőn (2026-12-28, a producer élő megnézése után)
- **A 7. és a 8. lépcső helyet cserélt** (a „hány év múlva együtt” könnyebb): `LEPCSO` sorrendje, `GON`, `mas()`, a pult `VT_NEVEK`-je. A `tobbszor`, `dupla`, `kora` gondolata (`gon`) továbbra is 5. Régi mentésben a félbehagyott testvérfeladat, ha már nincs azon a lépcsőn, elmarad, és rendes feladat jön.
- **⑥ mondatai**: „vond le” (nem „vedd le”); a „visszakapja” helyett: „Luca 9 éves. Az anyukája 29 évvel idősebb. Hány éves az anyukája?”; a végén a mostani feladat lényege: „Előbb levontad azoknak az éveknek a számát, amennyivel az anyukája idősebb, így két egyforma rész maradt.” A mesékben ugyanígy (`MESE.*.masik`, `.le`, `.sor`).
- **⑧ képe** (`f.szamos`): két torta számgyertyával, a szalag elmaradt, mert a MOSTANI arányt rajzolta (10 és 40: négyszeres), a kérdés meg háromszorosról szólt. Az első feladat ezért 9 és 39. Tévedés után a gyertyák a gyerek által mondott évet mutatják.
- **⑧ segítsége** (`f.doboz`, `lepDoboz`, `KPC_NAGY.dobozSav`): a rajz a KERESETT évet mutatja: a kisebb kora egy doboz, a nagyobbé három ugyanakkora. Hány dobozzal több → hány évvel idősebb most (ez mindig ennyi marad) → egy doboz hány év → hány év múlva → „6 év múlva Róza 15, a királynő 45 éves lesz. A 45 háromszor annyi, mint a 15.” A mostani korok csak a táblázat első sorában állnak.
- Az ⑤ és a ⑨ felnőttes „kétszer annyi” feladatainál (10 és 40 · 9 és 37 · 8 és 42) is számgyertyás torta áll a szalag helyett, ugyanezért. Az ⑤ végigvezetése (a születéstől indulva) nem változott.
- **Elv**: a végigvezetés rajza és táblázata ugyanarról az évről szóljon; a záró mondat a mostani feladat lényegét mondja ki, ne távoli hétköznapi példát.

#### Az ⑤ és a ⑧ segítsége: az „előny” (2026-12-29, a producer kérése)
- **Miért**: a ⑤ végigvezetése jó számokhoz vezetett, de nem derült ki, miért pont azt az életkort kell keresni. A fenti ⑤- és ⑧-leírás szövegei ezzel elavultak.
- **Az állítás** (`allitas`, SZABALYOK 12–13.): ahány éves a nagyobbik volt a kisebbik születésekor, az az előnye, és soha nem változik, mert egyszerre öregszenek. Kétszer annyi akkor, amikor a kisebbik is megélt annyi évet, amennyi az előny; háromszor annyi, amikor az előny felét (négyszer: a harmadát, ötször: a negyedét). Ez a záró mondat is.
- **⑤** (`lepSzor`): hány éves volt a nagyobbik a kisebbik születésekor → „Hanna 6 év előnnyel indult, és ennyi is marad, mert egyszerre öregszenek. Hány éves legyen Róza, hogy Hanna évei két egyforma részből álljanak?” (ezt a gyerek mondja ki, a sor utána kiegészül: 6 | 12) → hány év múlva. A `kora` fajtánál a 2. kérdés maga a válasz, ott két kérdés van.
- **⑧** (`lepDoboz`): a piros dobozok az előny; a 2. kérdés a születéskori kor (eddig: „hány évvel idősebb”), a 3.: hány év jut egy dobozba. A rajz és a lépések száma nem változott.

## 12. Kincstár (1. kód-kör, 2027-01-02; tervlap, stílusminta, rajzterv: `terv/kastely-kincstar-*.html`, ✅)
**Állapot:** próbára vár (`RECEPT.kincstar.probara: true`): csak a producer MRZS-kódja, a pult „Látszik = igen” vagy a `?kastelyproba=1`, `=2` mutatja. A gyerekek az előcsarnokban egy lobogót és egy padot látnak az ajtó helyén, a Kincstár neve sehol nem jelenik meg. Nyitáskor: a `probara` sor kikerül, és a `szol.js`-ben (SZOL_KIHAGY) dönteni kell, szóljon-e róla az unikornis.
| fájl | mi van benne |
|---|---|
| `hangkeszlet.js` | a közös hangmotor (hangszerek, zene-lejátszó, mérés); a `dobo-hang.js` is erre épül |
| `kincstar-hang.js` | `KINHANG`: a terem zenéje és hangjai (kártya, érme, láda, jó válasz, kész tárgy) |
| `kincstar-rajz.js`, `kincstar-targyak.js` | rajzkészlet · fal (kő, csillagos ívek) és a tárgyak: 1. kincsesláda, 2. aranymérleg, 5-5 elem |
| `kincstar.js` | a terem a `kastelyTerem` modulból, `max: 2` (új tárgynál emelni) |
| `szamjegy.js` | `SZAMJEGY`: a lépcsők feladatai, testvérfeladatai, a segítség lépései (rajz nélkül) |
| `szamasztal.js` | a számolóasztal: kép és menet (kártyák, láda, buborék, a művelet a négyzet mellett) |
- **Lépcsők a kódban:** 1. Számjegy vagy szám? (`asztal`: elszórt kártyák, ugyanarról az asztalról három kérdés, `x.resz` 0–2: hány szám · hány számjegy · hány 2-es; a kártyák a testvérfeladatnál is látszanak) · 2. Szedd le, ami nem kell! (`tol`, `koz`). Összesen 15 lépcső lesz (`SZAMJEGY.OSSZ`).
- **Félretéve** (`SZAMJEGY.KESOBB`, kész és ellenőrzött): `sorban` (6-tól 15-ig hány számjegy, hány 2-es) a „Hány szám van?” utáni lépcsőre, `fuzet` (hány oldalas) a felezés utánra. A képük és a segítségük a kódban megmaradt.
- **Képlet (12/b szabály):** a művelet a négyzet mellett épül fel, a számok alatt végig látszik, hány számjegyből állnak; mellékkérdésnél nincs képlet.
- **Egy félrekoppintás belefér** a 2. lépcsőn („A 7 kell, azt hagyd ott!”), nem számít hibának.
- **Saját „jó válasz” hang:** a feladat `sajatHang` jelzője elhallgattatja az általános csilingelést; a kész tárgy hangja a `keszHang` horog (`babhaz.js`).
- **Ellenőrzés:** `probacsapat/gepi/matek.js`, `jelenet: "kincstar"`: minden feladatot és testvért a gyereknek szóló szövegből számol újra.
- **Még nincs:** 3–13. lépcső, 3–8. tárgy, a királyi ékszerműhely (2. rész).
