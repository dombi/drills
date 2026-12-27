# 🧪 Agent-próbacsapat — futtatási kézikönyv (Claude-nak)

Tervlap (jóváhagyva 2026-10-10): `Matekos\agent-probacsapat-terv.html`.
Az agentek **előszűrők az élő próba előtt**: a működést mérik, nem azt, hogy tetszik-e.
A siker fő mérője a gyerekek viselkedése (játékadatok + élő próba).

## ⭐ Új rend (a producer döntése, 2026-10-13) — ez felülírja az alábbi szint-táblát

1. **Gépi próba + kapu** (token nélkül) — tervlap: `terv/kod-rendrakas-1-elesites-elotti-proba-tervlap.html`, az őröké: `terv/gepi-proba-terv.html`.
   ⭐ **Élesítés kizárólag így:** commit, aztán a `drills` mappából: `python unikornis-centum/probacsapat/elesit.py`.
   Rövid ellenőrzés (≈ 15 mp), tiszta eredménynél push, végül megnézi, hogy a valódi oldal az új változatot adja-e.
   ⭐ **A producer döntése (2026-12-27): kitétel előtt nincs hosszú próba.** Előtte böngészőben próbáld ki, amit módosítottál; ezt a gép nem pótolja.
   Egy kivétel: ha a mentés vagy a belépés változott (`VEDETT`, `VEDETT_SOR` az `elesit.py`-ban; új ilyen fájl = új név oda), előtte az
   indulás-, a mentés- és a net nélküli őr is lefut (1–2 perc). Ezt az `elesit.py` magától eldönti.
   ⭐ **Péntekenként 12:00-kor** fut a teljes próba (≈ 2 óra) a kint lévő változaton: `elesit.py --heti`, az alkalmazás időzített feladatából
   (`uc-penteki-nagy-proba`). Külön másolatban fut, közben lehet dolgozni; de más próbát közben ne indíts. Csak hibánál ír a producernek.
   Új 🔴 vagy elakadt ellenőrzés → nem megy ki semmi. A `git push` magában a horgon akad fenn, ha a játék változott és nincs rá pecsét
   (tervlap, jelentés, `probacsapat/` szabadon mehet). Új gépen egyszer: `elesit.py --telepit`.
   `vX-stabil` tag csak teljes próbával átnézett változatra kerülhet (a pénteki próba után, vagy `elesit.py --teljes`).
   Próba önmagában, kódolás közben: `PYTHONIOENCODING=utf-8 python unikornis-centum/probacsapat/gepi_proba.py`
   (`--teljes` · `--n 50` kevesebb minta · `--csak matek,szoveg` ·
   `--hol odu,vasar-3` = a gyors próba ②⑤⑥⑪ őre az épp módosított képernyőt / pályát is nézze).
   Adagokban fut (`gepi/sav.py`): tiszta lappal induló adagok; elakadt adag egyszer újrakezdődik friss Edge-dzsel, és ha akkor sem megy:
   „a próba nem futott végig” (kilépési kód 2), ami nem a játék hibája, de nem is tiszta. Egyszerre csak EGY próbát indíts (kettő már túlterheli a laptopot: ≈ 10 perc helyett 13–16, és álhibák).
   Nem nyit fület, nem foglal portot. A végén 1–2 sor összegzés; a részletek
   a `gepi-jelentesek/` mappába kerülnek (a méret-őr képei a `kepek/` almappába — nincs a git-ben).
   🐞 2026-12-20: az elnyelt hibák (`src/hibajelzo.js`, `elnyelt("terület:mi", e, {piros, tar})`) minden őrben figyelve: mentés / belépés = 🔴, a többi 🟡.
   A verzió-őr 🔴-t ad a néma `catch`-re (kell bele `elnyelt(…)` vagy `/* csendes: miért */`) és arra a területre, amelynek nincs mondata a pulton.
   Kilépési kód 1 = új 🔴. Ismert („maradjon így” és rajz-tartozás) hibák kulcsa: `gepi/ismert.txt`.
   ✅ 1. kód-kör: ① indulás (26 képernyő, `gepi/kepernyok.py` — **új helyszín = új sor**) · ③ matek (minden pálya
   300 feladat) · ④ szöveg (`gepi/tiltolista.txt`) · ⑦ verzió.
   ✅ 2. kód-kör: ② méret (`gepi/meret.js`: kilóg / levágva / eltakarja / oldalra görget, 4 méret; szándékos
   kivétel: `MERET_KIVETEL` a `kepernyok.py`-ban) · ⑤ kiskapu (`gepi/kiskapu.py`+`.js`: valódi billentyű és dupla
   kattintás pályatípusonként, 5 rossz válasz, kilépés-visszalépés, újratöltés, bolt, bank). A teszt-lap game.js-ét
   a szerver egy „kémlelővel” adja (`__GEPI_EVAL`: a zárt csomag belseje elérhető), a fájl nem változik.
   Az őrök próbája: `GEPI_BEULTET=hibak.json` ([[régi, új], …]) → szándékosan elrontott game.js a teszt-lapon.
   ✅ 3. kód-kör: ⑥ mentés (`gepi/mentes.py`+`.js`: a `gepi/mentesek/` kitalált teli mentései — a játék régi
   változataival gyártva, `gepi/mentes_gyarto.py 2026-11-20` → új mentés; betöltés, mentés + 2× újratöltés, ☁️ felhő-alak
   és összefésülés, friss mentés 3 unikornissal; ami eltűnik / csökken = 🔴; szándékos átalakítás: `ENGEDETT` a
   `mentes.js`-ben, indokkal) · ⑥b végigjátszás (`gepi/vegig.py`: a vége-képernyőig, ✨ a terv szerint, 💧, kész/arany,
   újratöltés után is; a játék órája ×5 gyorsítva) · 📌 dobogó a kiskapu-őrben (üres / félig rakott / felcserélt tábla).
   Az Edge leállításkor a teljes folyamatfát zárja (`taskkill /T`) — régen a láthatatlan lapok tovább futottak.
   ✅ 2026-10-20 (offline 2. kör): ⑧ 📴 net nélkül (`gepi/offline.py`, a gyors próbában is, ≈20–50 mp): `?sw`-vel
   betölt, a worker eltesz mindent → a próba-szerver leáll (= nincs net) → elindul-e a tárolt példányból (stílus,
   profilválasztó, első pálya, konzol) → Tüneménykert alvó felhő → `?friss` után üres tár, nincs worker.
   ✅ 2026-10-21 (Újonc-bevezetés 4. kör): ⑨ újonc-menet (`gepi/ujonc.py`+`.js`, csak `--teljes` / `--csak ujonc`, ≈1 óra): üres mentés →
   első perc az osztály lufijával → 14 gyakorlós nap (a játék órája napokkal eltolva; 1–6. o. + 2. o. február + elakadás + kihagyás);
   napi 1 nyílás, sárkány-nap, köd/fény, alvó pálya/liget, felfelé csak „megy” után, 💧 rejtett zseb, pult-nap, régi játékos.
   ⭐ Új kitalált mentést érdemes gyártani, ha a mentés szerkezete változik (új mező a `profilNormal`-ban).
   Ha agent / élő próba olyat talál, amit gép is megfoghatott volna → új szabály az őrbe.
2. **Lektor** (olcsó, bevált): ha új szöveg született. **Ördögügyvéd**: nagy tervlapnál.
3. **Gyerek-agent** csak teljesen ÚJ képernyő-típusnál, akkor is legfeljebb EGY; a hibavadász-agentet a gépi próba váltja ki.
4. **A döntő próba a gyerekeké**: egy funkció akkor kész, ha élő próbán volt. Az agent csak előszűrő.
5. Egyszerre legfeljebb 2 agent fusson (5 párhuzamos agent elvitte a munkamenet-keretet).

## Szint (régi rend) — minden élesítés előtt egy mondatban megmondom a producernek, ő rábólint

| Változás | Ki fut |
|---|---|
| 🟢 apró (szín, egy szó, egy szám) | senki |
| 🟡 új szöveg / kártya | `lektor.md` |
| 🟠 közepes (egy pálya módosul, új gomb) | `hibavadasz.md` (+ `lektor.md`, ha új szöveg) |
| 🔴 nagy (új pálya, új helyszín) | Dani + Bence + Zsófi + hibavadász (+ lektor, ha új szöveg) |

Ördögügyvéd (`ordogugyved.md`, Opus): tervlapnál, ha a producer kéri (ellenvéleményt mondhatok), ha én
javaslom, és emlékeztetem, ha ~1 hónapja / 3 jóváhagyott tervlap óta nem futott.

## Menet

1. `git fetch` + pull a `drills` repóban.
2. Teszt-build: `py -3 unikornis-centum\probacsapat\build_teszt.py` → `unikornis-centum\_teszt_uc.html`
   (gitignore-ban). (`python` nincs a gépen, `py -3` kell; konzolhoz `PYTHONIOENCODING=utf-8`.)
3. Szerverek (Matekos `.claude\launch.json`): `preview_start` `uc-proba-1` … `uc-proba-4`
   (8811–8814). ⚠️ **A böngészőben legfeljebb ~9 fül lehet** („tab cap reached”): a `preview_start`
   által nyitott füleket (és minden más fölösleges fület) zárd be az indítás előtt, egyet hagyj meg,
   különben a pane bezárul. Egyszerre legfeljebb 5 agent fusson. **Minden játékos-agent saját portot kap** → külön localStorage, nem írják felül
   egymás mentését. A lektor a `127.0.0.1:8811`-et használja (az is külön origin).

   | Agent | Cím | Válaszmód |
   |---|---|---|
   | Dani | `http://localhost:8811/_teszt_uc.html` | beszéd (`__say`) |
   | Bence | `http://localhost:8812/_teszt_uc.html` | beírás |
   | Zsófi | `http://localhost:8813/_teszt_uc.html` | beszéd (`__say`) |
   | Hibavadász | `http://localhost:8814/_teszt_uc.html` | mindkettő |
   | Lektor | `http://127.0.0.1:8811/_teszt_uc.html` | — (csak generátor + szöveg) |

4. Agentek indítása **egyszerre, háttérben**, `Agent` eszközzel, `subagent_type: general-purpose`,
   `model: sonnet` (az ördögügyvéd: `opus`). A prompt összerakása:
   `kozos-szabalyok.md` + (játékosnál `jatekos-alap.md` + a személy-kártya) / a szerep fájlja
   + a **feladatlap**: melyik pálya (id), mi változott, melyik port, mire figyeljen külön.
   A fájlokat olvastasd be az agenttel (abszolút útvonal), ne másold be — így rövidebb a prompt.
5. Összefésülés (én, Opus): duplikátumok össze, súly szerint sorba, „biztos / feltételezés” megtartva.
   Producernek: egy rövid lista (🔴 → 🟡 → 🟢) + javaslat, mit javítsunk. Ő dönt.
6. Mérés: minden agent `subagent_tokens` értékét feljegyzem (`meresek.md`).
7. Zárás: `preview_stop` mind, `_teszt_uc.html` törlése, fülek bezárva.

## Az első próba kérdése (2026-10-10, Bújócska-rét)

Találnak-e a gyerek-játékosok olyat, amit a hibavadász nem? Ha nem → a gyerek-játékosokat elhagyjuk.

## Fájlok

- `kozos-szabalyok.md` — mindenkinek
- `jatekos-alap.md` — a gyerek-játékosok közös játékszabálya
- `dani.md`, `bence.md`, `zsofi.md` — személy-kártyák („most tudja” sor: a producer szólására frissítendő)
- `hibavadasz.md`, `lektor.md`, `ordogugyved.md` — szerepek
- `build_teszt.py` — a teszt-build (hamis beszéd, néma hang, rAF→setTimeout)
- `meresek.md` — token-mérések futásonként
