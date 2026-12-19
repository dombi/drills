# 📝 Új dolgozat a Posta-kertbe (tutaj a stégen) — útmutató

> A bódé helye (12-04-től): a **Posta-kert** (a Postafa közelképe, bal oldal); a vésett lakatok a patak hídján. Új dolgozathoz a helyen semmit nem kell állítani.

Tervlap: `terv/dolgozat-gyakorlo-tervlap.html` · recept-fájl: `src/dolgozatok.js` · kép + feladatok: `src/szamzar.js`

**Szabály:** egy új dolgozathoz CSAK a `src/dolgozatok.js` kap egy új `DOLGOZAT({ … })` sort. Ha a kódhoz is hozzá kellene nyúlni, az vagy egy új forma (lásd lent), vagy hiba.

## Egy sor

```js
DOLGOZAT({ id: "dolg-fanni-1000", nev: "Fanni dolgozatára", ikon: "🔐", regio: "piac", kinek: "Fanni", tema: "Számok 1000-ig",
  gazda: "FANNI", szin: "rozsa", nyitva: "2026-12-03", napok: 10, szamkor: 1000,
  formak: ["alak", "talany", "sorba", "valogat", "szomszed", "kerekit"] });
```

⚠️ Az `id`, `nev`, `ikon`, `regio` maradjon EGY sorban, ebben a sorrendben: a pult így olvassa ki a forrásból.

| mező | jelentése |
|---|---|
| `id` | egyedi: `dolg-<kinek>-<téma>` |
| `nev` | a cégéren és a bódé belsejében (a krétatáblán a `kinek` áll) (pl. „Lili dolgozatára”) |
| `kinek` | a gyerek neve: csak kiírjuk, mindenki játszhatja; üres = nincs név |
| `tema` | rövid leírás (pult, felolvasás) — a tutaj krétatábláján NAGY betűvel ez áll, alatta kicsiben a `kinek` |
| `gazda` | a gazda neve ékezet nélkül, nagybetűvel (pl. `FANNI`; ⛔ belépőkód soha, a kód nyilvános): csak az ő gépén evez át a zárt tutaj a kikötőbe, ott kapja a 9 zászlós Révész-sapkát; másoknál a tutaj 3 nappal a zárás után magától a kikötőben áll |
| `szin` | a dolgozat színe (tutaj, lakat a hídon): `rozsa` · `menta` · `citrom` · … (`DZ_SZIN` a `src/dolgozatok.js`-ben); ha nincs, magától választ |
| `nyitva` | kezdőnap `ÉÉÉÉ-HH-NN` |
| `napok` | ennyi napig nyitva (alap 10); utána látszik, de zárva (ponyva + lakat) |
| `szamkor` | 100 → 2 tárcsa · 1000 → 3 · 10 000 → 4 · 1 000 000 → 7 (5 fölött a kar még kilóg: új elrendezés kell) |
| `formak` | a formák sorrendben (lásd a táblát) → 4 lakatba osztva (6 formánál 1·1·2·2, 4-nél kevesebbnél körbe ismétlődnek), a végén magától jön a láda (minden forma vegyesen) |
| `muv` | csak a `muvelet` formánál: `osszead` · `kivon` · `vegyes` |
| `rejtett: true` | csak a pultról nyitható (Látszik = igen) |
| `lakatok` | (nem kötelező) a 4 lakat formái kézzel: `[["alaprajz"], ["lec", "kockaszam"], …]` — ha nincs, a `formak`-ból osztja el |
| `lada` | (nem kötelező) a láda 4 zárjának formái; ha nincs, minden forma vegyesen |
| `sorban: true` | egy lakaton belül a formák a lista sorrendjében váltakoznak (nem véletlenül) |
| `zsak: true` | ⭐ minden lakat (és a láda) a saját formakészletéből húz, mint egy zsákból: minden végigjátszás más keverék, ugyanannyi feladat; egy lakaton belül nincs ismétlés, amíg van új. Ha a készlet nagyobb 4-nél, nem kerül sorra mind — így nem mindig ugyanazt és ugyanannyit kérdez (Gabi, 12-04) |
| `lakatNev: [..]` | a 4 lakat neve, ha a formák listája túl hosszú a felirathoz |
| `dij` | (nem kötelező) a kilences díj holmija (`sarkany-holmi.js`, `kulon: true`); ha nincs: Révész-sapka. Lili Alakzatok sjö: `kockamedal` |
| `racsFajtak` | (nem kötelező) a `racsrajz` fajtái: `teglalap` · `par` · `mero` (alap: mind); Lili Alakzatok sjö: `["par", "mero"]` |
| `forgat` | (térgeometria) lakatonként hányszor fordítható az építmény: `[9, 2, 1, 0]` (9 = szabadon, 0 = álló kép); a láda mindig álló |

## A formák (a készlet)

| forma | a gyerek… | (régi darab, már nem számít) |
|---|---|---|
| `alak` | betűvel írt / „4 sz + 7 t + 1 e” / „400 + 70 + 1” alakból beállítja a zárat | 4 |
| `talany` | tárcsánként egy feltétel (helyi, valódi érték, legkisebb/legnagyobb páros/páratlan) + számjegyösszeg | 3 |
| `sorba` | 6 kis lakatot növekvő / csökkenő sorba rak a láncon | 2 |
| `valogat` | kinyitja a páros / páratlan / nagyobb, mint X / kisebb, mint X lakatokat | 2 |
| `szomszed` | a zárral beállítja a kisebbik, aztán a nagyobbik egyes / tízes / százas szomszédot | 3 |
| `kerekit` | a két szomszéd után a közelebbire koppint (tízesre, százasra) | 3 |
| `muvelet` | a zár az első számon áll, odatekeri az eredményt (± egyjegyűvel, fele átlépéses) | 5 |
| `szamegyenes` | 📏 léc 10 szakasszal, csak a két vége felírva: a) melyik számnál áll a zászló → zár · b) a zár mutatja a számot (nem tekerhető), koppint a rovátkára → kar. Lépték a lakatban 10/100, a ládában 1 is | — |
| `relacio` | ⚖️ három sor egyszerre (bal cetli · jel-tárcsa · jobb cetli), a jel-tárcsa: üres · < · = · >, egy kar; párok: azonos jegyek (329 ? 392), bontott (3 sz + 9 t + 5 e ? 4 százas), váltásos (5 sz + 12 t ? 620), kevesebb jegy (98 ? 201) | — |
| `visszakerek` | 🔙 „…kerekítve 600: mi a legkisebb? És a legnagyobb?” → 550, 649 (tízesre / százasra); a zár 0-ról indul | — |
| `kartya` | 🃏 a kártyákból (a felében 0) a legnagyobb / legkisebb szám; a ládában (cél) legnagyobb páros / legkisebb páratlan is | — |
| `helyiertek` | 🔎 a válogatás képén: „amelyekben a százasok helyén 9 áll” / „van 70 valódi értékű számjegy”; csalik: a jegy máshol áll | — |
| `valtas` | 🔄 az alak képén: 3 sz + 15 t + 25 e · 47 tízes + 8 egyes · 36 tízes → a zárra | — |

A `szomszed` 12-04 óta minden 3. alkalommal KEREK számot ad (a 250 tízes szomszédai: 240, 260 — a csapda a 250). Az új formák pályánként számolják, hányadik jön (`szzSorszam`), így a zsákos lakatokban is váltakoznak a fajták. A kattintás-szám nem számít bele az értékelésbe.

**📐 Térgeometria (`src/terzar.js`, 12-04, Lili Alakzatok):**

| forma | a gyerek… |
|---|---|
| `alaprajz` | a térhatású kiskocka-építményről betekeri a 3 × 3-as alaprajzot (tárcsák 0–4; a ★ mutatja a sarkot) |
| `kockaszam` | hány kockából áll az építmény (a bújtatottakkal) — kétjegyű zár |
| `hiany` | hány kiskocka hiányzik, hogy 3 × 3 × 3-as (néha 2 × 2 × 2-es) kocka legyen |
| `nezet` | négyzetrácson beszínezi, amit a szem szemből lát, Kész |
| `lec` | megjelöli a test lapjait / csúcsait / éleit (a pályán sorban: lap → csúcs → él), a számot a zárra |
| `elpar` | téglatest két kiemelt éle: kinyitja az igaz szavak lakatját (nincs közös pontjuk · egy közös pontjuk van · párhuzamosak · metszők · merőlegesek · kitérők) |
| `szog` | felváltva: szöget állít be a pöttyökkel / a szög nevét nyitja ki (hegyes … teljes) |
| `halo-el` | téglatest hálójáról a három színes él hossza cm-ben (négyzet = 1 vagy 2 cm) |
| `halo-hajt` | kocka lesz-e a 6 négyzetből (Igen / Nem lakat); a 11 kockaháló + nem-hálók, könnyebbtől a nehezebbig; a 3D hajtogatás csak a válasz után |
| `szakasz` | két szakasz négyzetrácson: az élpárok szavai a „kitérők” nélkül (párhuzamos · merőleges · metsző · nincs közös pont) |
| `sokszog` | 4 állítás kis rajzzal (négyzet–téglalap, határoló szakaszok, kör, szemközti/szomszédos oldalak, derékszögek, konvex/konkáv): „Nyisd ki az igazakat!” |
| `racsrajz` | koppintós rajzlap: téglalap a × b cm-ből (4 sarok), vagy párhuzamos / merőleges az A ponton át (1 pont); visszakoppintás töröl |

Építmény-hiba: rétegenként szétnyílik, a bújtatott kocka rózsaszínen felvillan. 2. kódkör (jön): `halo-hajt` (összehajtható-e + hajtogatás-animáció).

**2. kör (12-04): a pálya a bódé belsejében fut, ösvény nélkül** (`belso: "bode"`, a kép `szamzar.js` `BELSO.bode`): 4 lakat × 4 zár + a láda 4 zárja = 20 feladat (ösvényhossz-szabály) → a jutalom a szokott. A lakat fénye: arany = hibátlan és kevés kattintás (legfeljebb +1 a legkevesebbhez, csak a zár-formáknál számít), ezüst = legfeljebb 1 hiba, bronz = megoldva. A végén a vésett lakat a gyerek mentésébe kerül (`P().lakatok[id]`, a legjobb fény marad), és megjelenik a Lakat-hídon a bódé előtt.

## A pult

- **👁 Látszik:** `nem` = elrejti; a `rejtett` receptnél `igen` = megnyitja.
- **📝 Dolgozat nyitva:** `📝 nyitva` = a 10 nap után is nyitva marad; `🔒 zárva` = azonnal bezár; üres = a recept napjai. A gyerek nem látja, hogy ezt a pult állítja.

## Új forma kell (egyszer), ha…

számok betűvel írása (ötlet: szó-zár, tárcsákon számnév-darabok), törtek, mértékegységek, geometria, maradékos osztás (két zár). Új forma = egy új kulcs a `szamzar.js` `SZZ_GYART`-jában (+ rajz, ha kell) és egy sor a `dolgozatok.js` `DZ_FORMA`-jában.

## Két fél (felek) és súlyozás (12-04, Gabi)
- `felek: [{ nev, lakatNev, lakatok, lada }, …]` — egy leülés = egy fél (20 feladat); a bódé magától a soron következőt adja (`P().dzFel[id]`, a láda kinyitásakor lép; félbehagyva ugyanaz jön újra). Minta: Lili, `DZ_LILI_FELEK`.
- A lakat-listákban az **ismétlés = súly** (zsák: pontosan ezt húzza, keverve).
- A súly **matematikai alapon** dől el (általános szabály): alapfogalom · ráépül a következő anyag · gyakori hibaforrás · ⭐ felbukkan a felvételiben · ⭐ versenyfeladat-csapda vagy visszatérő verseny-szerszám. A tankönyvi Tudáspróba és a gyerek beszámolója csak másodlagos.

