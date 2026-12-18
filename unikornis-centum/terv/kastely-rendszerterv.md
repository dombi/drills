# 🏰 Matekász-kastély — rendszerterv (1. kód-kör, 2026-12-18)

Alap: `SZABALYOK-mini-vilag.md`, `kastely-zaszloterem-tervlap.html` (D1–D4 A), `-stilusminta.html`, `-rajzterv.html` (mind ✅).
Ebben a körben: hasadék · átmenet · völgy · Zászlóterem 1. tárgya (címerpajzs) · ①–② lépcső · visszatérés · fa jelvény.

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
A váz mértana (`hova`, `lebeg`, `uni`) már az ablak koordinátáiban számol, ezért a `babhaz.js` nem változik. Kézi lapozás: 2. kör (most egy tárgy van).

## 3. Mennyi tárgy épül
`BH_HAZ[…].max` = ennyi tárgy van kész kódban (most 1). Utána a fal játszható marad, de új darab nem jön; a számláló megáll a `max`-nál, így a 2. körben a 2. tárgy elölről épül.

## 4. Zárás
A `zaszlofal` pálya `probara: true`: a gyereknek rejtve. Látszik: a pulton „Látszik = igen”, a producer MRZS kódjánál, vagy `?kastelyproba` címmel. Nyitás = a `probara` sor törlése.
A völgy és a Zrínyi-bástya mindenkinek él; a zárt kastély kapuja csukott: „A kapu még zárva van.”

## 5. Vissza-út
A „fejtoro” egyszerre világ-hely és régi liget-belső. `ligetKozelkep(regio)` mondja meg, melyik közelkép melyik helye viszi a ligetet:
Zrínyi-kártyák → „← Fejtörő-völgy” → a bástya elé → „Ki a hegyből!” → térkép. A pálya végi „🐴” gomb és az odavisz továbbra is a térképre megy.

## 6. Kiskapuk
Korai „Nincs több!” nem ad semmit; üres falnál csak szól; végigvezetett fal nem léptet és nem ad jelvényt; a hosszú úttal kihagyott fal nincs könyvelve.
