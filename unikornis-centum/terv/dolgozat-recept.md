# 📝 Új dolgozat a Számzár-bódéba — útmutató

Tervlap: `terv/dolgozat-gyakorlo-tervlap.html` · recept-fájl: `src/dolgozatok.js` · kép + feladatok: `src/szamzar.js`

**Szabály:** egy új dolgozathoz CSAK a `src/dolgozatok.js` kap egy új `DOLGOZAT({ … })` sort. Ha a kódhoz is hozzá kellene nyúlni, az vagy egy új forma (lásd lent), vagy hiba.

## Egy sor

```js
DOLGOZAT({ id: "dolg-fanni-1000", nev: "Fanni dolgozatára", ikon: "🔐", regio: "piac", kinek: "Fanni", tema: "Számok 1000-ig",
  nyitva: "2026-12-03", napok: 10, szamkor: 1000,
  formak: ["alak", "talany", "sorba", "valogat", "szomszed", "kerekit"] });
```

⚠️ Az `id`, `nev`, `ikon`, `regio` maradjon EGY sorban, ebben a sorrendben: a pult így olvassa ki a forrásból.

| mező | jelentése |
|---|---|
| `id` | egyedi: `dolg-<kinek>-<téma>` |
| `nev` | a cégéren és az ösvény fejlécén (pl. „Lili dolgozatára”) |
| `kinek` | a gyerek neve: csak kiírjuk, mindenki játszhatja; üres = nincs név |
| `tema` | rövid leírás (pult, felolvasás) |
| `nyitva` | kezdőnap `ÉÉÉÉ-HH-NN` |
| `napok` | ennyi napig nyitva (alap 10); utána látszik, de zárva (ponyva + lakat) |
| `szamkor` | 100 → 2 tárcsa · 1000 → 3 · 10 000 → 4 · 1 000 000 → 7 (5 fölött a kar még kilóg: új elrendezés kell) |
| `formak` | az állomások sorrendben (lásd a táblát); a végén magától jön az Odú-küszöb (vegyes) |
| `muv` | csak a `muvelet` formánál: `osszead` · `kivon` · `vegyes` |
| `rejtett: true` | csak a pultról nyitható (Látszik = igen) |

## A formák (a készlet)

| forma | a gyerek… | alap darab |
|---|---|---|
| `alak` | betűvel írt / „4 sz + 7 t + 1 e” / „400 + 70 + 1” alakból beállítja a zárat | 4 |
| `talany` | tárcsánként egy feltétel (helyi, valódi érték, legkisebb/legnagyobb páros/páratlan) + számjegyösszeg | 3 |
| `sorba` | 6 kis lakatot növekvő / csökkenő sorba rak a láncon | 2 |
| `valogat` | kinyitja a páros / páratlan / nagyobb, mint X / kisebb, mint X lakatokat | 2 |
| `szomszed` | a zárral beállítja a kisebbik, aztán a nagyobbik egyes / tízes / százas szomszédot | 3 |
| `kerekit` | a két szomszéd után a közelebbire koppint (tízesre, százasra) | 3 |
| `muvelet` | a zár az első számon áll, odatekeri az eredményt (± egyjegyűvel, fele átlépéses) | 5 |

A darabszámok összege + Odú-küszöb ≈ 20 feladat (ösvényhossz-szabály) → a jutalom a szokott.

## A pult

- **👁 Látszik:** `nem` = elrejti; a `rejtett` receptnél `igen` = megnyitja.
- **📝 Dolgozat nyitva:** `📝 nyitva` = a 10 nap után is nyitva marad; `🔒 zárva` = azonnal bezár; üres = a recept napjai. A gyerek nem látja, hogy ezt a pult állítja.

## Új forma kell (egyszer), ha…

számok betűvel írása (ötlet: szó-zár, tárcsákon számnév-darabok), törtek, mértékegységek, geometria, maradékos osztás (két zár). Új forma = egy új kulcs a `szamzar.js` `SZZ_GYART`-jában (+ rajz, ha kell) és egy sor a `dolgozatok.js` `DZ_FORMA`-jában.
