/* ============ 1b) 🧱 PÁLYA-RECEPTEK — az új pálya egy rövid adatsor (Pálya-recept C kör 1. menet, 2026-10-25) ============
   Terv: terv/palya-recept-terv.html 3. pont (✅ a stúdió döntése). A recept NEM új adatforma: a RECEPT() kitölti az alapértékeket,
   és beteszi a sort a PALYAK-ba — a PALYAK-ot olvasó modulok (mentés, pult, nyitás, jelvények, sárkány…) nem tudnak róla.
   Szabály: a recept csak adat (nincs benne függvény), így később egy lépésben JSON-ná alakítható, ha a pult szerkeszteni akarja.
   A régi pályák maradnak, ahol vannak; a didaktika (mit csinál a gyerek, könyv, húzószó-csíra) a recept-lapon van, nem itt.
   Mezők: id, nev, ikon, palcim · regio + hely (a ház a Piactér falutérképén: piac.js PIAC_HAZAK) · nyit { utan, osztaly } (egy másik
   pálya első végigvitele után ébred, ezekben az osztályokban; feljebb nyitva — nyitas.js) · alap { tipus } (= a gyártó GEN[tipus] és a
   kép JELENETEK[tipus]) · darabFix (a kép szabja a darabszámot, a pult feladatszáma nem írja felül — config.js) · segit (a segítség-lépcsők
   neve, a recept-lapnak) · allomasok (Rajt + állomások; darab = feladat / állomás; cel: true = Odú-küszöb).
   A RECEPT() teszi hozzá: egyutt (a ligettel ébred, nem a liget sorában), szint, osztaly, jelenet, stand (a kép sátor-színei az ösvényen:
   <tipus><sorszám>, a célé odu). A bekötést és az ellenőrzést a betöltés végén a receptBekot() végzi (main.js). */

var RECEPTEK = [];
function RECEPT(r) {
  var pa = {}, k, n = 0;
  for (k in r) pa[k] = r[k];
  pa.recept = true; pa.egyutt = true; pa.jelenet = r.alap.tipus;
  if (pa.szint == null) pa.szint = 6;
  if (pa.osztaly == null) pa.osztaly = r.nyit && r.nyit.osztaly ? r.nyit.osztaly[0] : 1;
  pa.allomasok = r.allomasok.map(function (o, i) {
    var c = {}; for (var kk in o) c[kk] = o[kk];
    if (i > 0 && !c.stand) c.stand = c.cel ? "odu" : r.alap.tipus + (++n);
    return c;
  });
  RECEPTEK.push(pa); PALYAK.push(pa);
  return pa;
}
/* a betöltés végén: a ház a Piactéren a recept pályáját kapja; ami hiányzik (gyártó, kép, ház, sátor-szín), az a konzolba */
function receptBekot() {
  RECEPTEK.forEach(function (pa) {
    var h = [];
    if (!GEN[pa.alap.tipus]) h.push("nincs gyártó: GEN." + pa.alap.tipus);
    if (!JELENETEK[pa.jelenet]) h.push("nincs kép: JELENETEK." + pa.jelenet);
    if (pa.regio === "piac" && !pa.dolgozat) { var hz = PIAC_HAZAK[pa.hely]; if (hz) { hz.palyak = (hz.palyak || []).concat(pa.id); if (!hz.palya) hz.palya = pa.id; } else h.push("nincs ilyen ház a Piactéren: " + pa.hely); }
    if (pa.nyit && !PALYAK.some(function (p) { return p.id === pa.nyit.utan; })) h.push("nincs ilyen pálya a nyitáshoz: " + pa.nyit.utan);
    pa.allomasok.forEach(function (o) { if (o.stand && o.stand !== "odu" && !VS_SZIN[o.stand]) h.push("nincs sátor-szín: " + o.stand); });
    if (h.length && window.console) console.warn("🧱 recept " + pa.id + ": " + h.join(" · "));
  });
}

/* ══ 🪜 ROKON-LÉTRA — receptre állt (C kör 2. menet; kép: letra.js · feladat: szamkor100.js rokonLetraMenet) ══
   A gyerek a képen: a ház oldalán álló létra fokait tölti ki (egy fok = egy tízes: 7 + 5 → 47 + 5); 5 válasz = 1 létra.
   A Piactérrel együtt ébred (2–3. o.), a bolt mellett. Az ösvény sátrai a saját türkiz színek (rl1–rl4, letra.js). */
RECEPT({
  id: "rokon-letra", nev: "Égig érő létra", ikon: "🪜", regio: "piac", hely: "letra", osztaly: 2,
  palcim: "100-ig · ugyanaz az ugrás, egy tízessel arrébb",
  alap: { tipus: "letra" },
  darabFix: true,
  segit: ["ugras", "lepesenkent"],
  allomasok: [
    { nev: "Rajt" },
    { nev: "Összeadás-létra", stand: "rl1", forma: "letra", op: "+", kep: true, darab: 5 },
    { nev: "Más alappal", stand: "rl2", forma: "letra", op: "+", darab: 5 },
    { nev: "Kivonás-létra", stand: "rl3", forma: "letra", op: "-", kep: true, darab: 5 },
    { nev: "Melyik segít?", stand: "rl4", forma: "segit", op: "vegyes", darab: 4 },
    { nev: "Odú-küszöb", stand: "odu", forma: "vegyes", op: "vegyes", darab: 5, cel: true }
  ]
});

/* ══ 🦊 ZSIVÁNY ZSIBVÁSÁRA — a nehezebb bolt, a 2. receptes pálya (kép + feladat: zsib.js · recept-lap: terv/zsibvasar-recept-lap.html) ══
   A gyerek a képen: Zsivány árul, az unikornis vásárol; előbb körülbelül (≈ cetli: a közelebbi tízesre koppint), aztán pontosan.
   Tüske néni boltjának első végigvitele után ébred (2–3. o.), 4. o.-tól nyitva. 1. kör: 🫧 🎒 🧾 + Odú-küszöb · 2. kör: 🪙 Nincs aprópénz.
   Hossz: Rajt → 4 szakasz → Odú-küszöb, mind 4 feladat (ösvényhossz-szabály: 20). */
RECEPT({
  id: "zsibvasar", nev: "Zsivány zsibvására", ikon: "🦊", regio: "piac", hely: "zsib",
  palcim: "100-ig · előbb körülbelül, aztán pontosan",
  nyit: { utan: "tuske-bolt", osztaly: [2, 3] },
  alap: { tipus: "zsib" },
  segit: ["kep", "lepesenkent"],
  allomasok: [
    { nev: "Rajt" },
    { nev: "Maszatos ár", stand: "zsib1", forma: "maszat", darab: 4 },
    { nev: "Elég lesz?", stand: "zsib2", forma: "eleg", darab: 4, hatar: 1 },
    { nev: "Nincs aprópénz", stand: "zsib4", forma: "apro", darab: 4 },
    { nev: "Ravasz blokk", stand: "zsib3", forma: "blokk", darab: 4 },
    { nev: "Odú-küszöb", forma: "vegyes", darab: 4, cel: true, halvany: true }
  ]
});

/* ══ 💰 FIZESS PONTOSAN — Zsivány standján a 2. kártya (kép + feladat: fizess.js · recept-lap: terv/fizess-pontosan-recept-lap.html, ✅ mind A) ══
   A gyerek a képen: reggel üres a kassza, a korlátos erszényéből pontosan kirakja az árat, vagy a cédulát a „Nem lehet” tálba teszi, és
   megmutatja, miért. A Tüske-bolt első végigvitele után ébred, a Zsibvásárral egyszerre (1–3. o.; 4. o.-tól nyitva). Számkör osztály szerint.
   1. kör: ① Csupa egyforma + ② Pontosan, másképp is + Odú-küszöb · 2. kör (11-07): ③ Lehet egyáltalán? + ④ (B/L/N · 1–2. o.: Ennyi érmével)
   → 20 feladat (ösvényhossz-szabály). */
RECEPT({
  id: "fizess-pontosan", nev: "Fizess pontosan", ikon: "💰", regio: "piac", hely: "zsib",
  palcim: "üres a kassza · pontosan, vagy bizonyítsd, hogy nem lehet",
  nyit: { utan: "tuske-bolt", osztaly: [1, 2, 3] },
  alap: { tipus: "fizess" },
  segit: ["kep", "szalag", "pult-szel"],
  allomasok: [
    { nev: "Rajt" },
    { nev: "Csupa egyforma", stand: "fizess1", forma: "egyforma", darab: 4 },
    { nev: "Pontosan, másképp is", stand: "fizess2", forma: "pontos", darab: 4 },
    { nev: "Lehet egyáltalán?", stand: "fizess3", forma: "lehet", darab: 4 },        /* a fele nem lehet · okkártya */
    { nev: "Biztos, lehetséges, lehetetlen", stand: "fizess4", forma: "bln", darab: 4 },  /* 1–2. o.-ban: „Ennyi érmével” (a GEN cseréli) */
    { nev: "Odú-küszöb", forma: "vegyes", darab: 4, cel: true, halvany: true }
  ]
});

/* ══ 🏡 SZÁMCSALÁD — az első receptes pálya (kép: csalad.js · feladat: szamkor100.js) ══
   A gyerek a képen: a háznak 4 ablaka van (+, +, −, −), mindegyikben 3 kavics-hely; koppint egy kavicsra, aztán egy helyre. 1 ház = 4 ablak.
   Könyv: OH 2. o. 85. o. (két kosár), 31. o. (kakukktojás) · húzószó-csíra: előbb az egész. A Rokon-létra első végigvitele után ébred
   (2–3. o.), 4. o.-tól nyitva (a Piactérrel). */
RECEPT({
  id: "szamcsalad", nev: "Sokablakos ház", ikon: "🪟", regio: "piac", hely: "csalad",
  palcim: "100-ig · előbb az egész, aztán a részei",
  nyit: { utan: "rokon-letra", osztaly: [2, 3] },
  alap: { tipus: "csalad" },
  darabFix: true,
  segit: ["kep", "lepesenkent"],
  allomasok: [
    { nev: "Rajt" },
    { nev: "Család 20-ig", max: 20, darab: 4 },
    { nev: "Család 100-ig", max: 100, darab: 4 },
    { nev: "Kakukktojás", max: 100, kakukk: true, darab: 4 },
    { nev: "Két kosár", max: 100, kosar: true, darab: 5 },
    { nev: "Odú-küszöb", max: 100, beir: true, darab: 4, cel: true }
  ]
});

/* ══ ✍️ GARAS TORNYA — ✖️ ÍRÁSBELI SZORZÁS (2. kör, 2026-11-09; kép + feladat: irasbeli.js · füzet: fuzet.js · lap: irasbeli-gen.js) ══
   Recept-lap: terv/irasbeli-haz-recept-lap.html (✅ mind A) · rajz: terv/irasbeli-haz-rajzterv.html (✅).
   A gyerek a képen: Garas pultja előtt a saját füzetébe ír ceruzával (számol → ellenőriz; a becslés 11-13 óta nincs: 🔮 Jósda); az 1–2. asztalnál a tallér-tálcán
   viszi át a 10-es köteget. A torony a Piactér szélén, a domboldalon (a Déli vásár mellett). A Szorzódallam első végigvitele után ébred
   (3. o.-tól), 5. o.-tól nyitva. Rajt: Garas egyszer végigírja a 213 · 3-at (átugorható). 3 feladat / asztal (5. döntés A).
   A kétjegyű szorzó 4. o.-tól: 3. o.-ban ezen az asztalon is egyjegyű szorzó jön (irSzamok). */
RECEPT({
  id: "irasbeli-szorzas", nev: "Írásbeli szorzás", ikon: "✖️", regio: "piac", hely: "irasbeli",
  palcim: "számolj · ellenőrizz",
  nyit: { utan: "szorzo-dallam", osztaly: [3, 4] },
  alap: { tipus: "irszor" },
  darabFix: true,
  segit: ["kep", "tallertalca", "mondoka"],
  allomasok: [
    { nev: "Rajt" },
    { nev: "Átvitel nélkül", forma: "egy", atvitel: 0, darab: 3, talca: true, jelol: true, bemutat: true, teljes: 2 },
    { nev: "Átvitellel", forma: "egy", atvitel: 1, darab: 3, talca: true, jelol: true },
    { nev: "Több helyen átvitel", forma: "tobb", darab: 3 },
    { nev: "Nullák", forma: "nulla", darab: 3 },
    { nev: "Kétjegyű szorzó", forma: "ket", darab: 3 },
    { nev: "Odú-küszöb", forma: "vegyes", darab: 3, cel: true, halvany: true }
  ]
});

/* ══ ✍️ GARAS TORNYA — ➗ ÍRÁSBELI OSZTÁS (3. kör, 2026-11-10; kép + feladat: irasbeli.js GEN.irosz · lap: irasbeli-gen.js irOsztas) ══
   A gyerek a képen: ugyanaz a pult és füzet; kipontozza a hányados helyét, vesszőt tesz, hosszú formában oszt,
   felváltja a megmaradt tallért; a „Röviden” asztalon csak a maradékot írja; a kétjegyű osztónál a lap szélén a mellékszámítás szabad.
   Az írásbeli szorzás első végigvitele után ébred (4. o.), 5. o.-tól nyitva. Rajt: Garas végigírja a 639 : 3-at (TB 100.).
   A kerek tízes és a kétjegyű osztó 5. o. (5TB): 4. o.-ban ezeken az asztalokon is egyjegyű osztó jön (irOszSzamok). */
RECEPT({
  id: "irasbeli-osztas", nev: "Írásbeli osztás", ikon: "➗", regio: "piac", hely: "irasbeli",
  palcim: "pontozz · ossz · ellenőrizz",
  nyit: { utan: "irasbeli-szorzas", osztaly: [4] },
  alap: { tipus: "irosz" },
  darabFix: true,
  segit: ["kep", "tallertalca", "mondoka"],
  allomasok: [
    { nev: "Rajt" },
    { nev: "Maradék nélkül", forma: "egy", darab: 3, talca: true, jelol: true, bemutat: true, teljes: 2 },
    { nev: "Közben marad", forma: "kozmar", darab: 3, talca: true, jelol: true },
    { nev: "Két jegyből", forma: "ketbol", darab: 3 },
    { nev: "Nulla a hányadosban", forma: "nulla", darab: 3 },
    { nev: "Végén is marad", forma: "vegmar", darab: 3 },
    { nev: "Röviden", forma: "rovid", darab: 3 },
    { nev: "Kerek tízes osztó", forma: "tizes", darab: 3 },
    { nev: "Kétjegyű osztó", forma: "ket", darab: 3, mellek: true },
    { nev: "Odú-küszöb", forma: "vegyes", darab: 3, cel: true, halvany: true }
  ]
});

/* ══ 🔭 JÓSDA · ELŐSZOBA — „Lámpás-utca” (1. kör, 2026-11-13; kép + feladat: josda.js · tervlap: terv/josda-tervlap.html, ✅ mind A) ══
   A gyerek a képen: a csillagkövet a közelebbi lámpáshoz viszi (előbb lépegetve), a cetli számát / művelet eredményét a jó két
   lámpás közé teszi, gyöngyszemeket becsül és tízesével fűz, szalagot becsül és mér. A Rokon-létra első végigvitele után ébred
   (2. o.), feljebb nyitva (9. döntés A). Hossz: 5 + 5 + 3 + 3 + Odú-küszöb 4 = 20 (ösvényhossz-szabály).
   ⚠️ az állomás fajtája a „forma” mezőben van: a „cel” a receptben az Odú-küszöb jele. */
RECEPT({
  id: "josda-eloszoba", nev: "Lámpás-utca", ikon: "🔭", regio: "piac", hely: "josda",
  palcim: "100-ig · melyik lámpás van közelebb?",
  nyit: { utan: "rokon-letra", osztaly: [2] },
  alap: { tipus: "josda" },
  darabFix: true,
  segit: ["kep", "lepesenkent"],
  allomasok: [
    { nev: "Rajt" },
    { nev: "Melyik van közelebb?", stand: "josda1", forma: "kozel", darab: 5, lepeget: 2 },
    { nev: "Melyik kettő között?", stand: "josda2", forma: "koze", darab: 5 },
    { nev: "Hány szem van?", stand: "josda3", forma: "darab", darab: 3 },
    { nev: "Milyen hosszú?", stand: "josda4", forma: "meres", darab: 3, keszits: true },
    { nev: "Odú-küszöb", forma: "vegyes", darab: 4, cel: true, halvany: true }
  ]
});

/* ══ 🔭 JÓSDA · 1. EMELET — „Lámpás-ösvény” (2. kör, 2026-11-22; kép + feladat: josda-emelet.js · tervlap: terv/josda-tervlap.html ④ 2. pálya) ══
   A gyerek a képen: a lencse (tízes / százas) szerint a követ a közelebbi lámpáshoz viszi, a ≈ cetlire írja a kerekített számot,
   kijelöli a 400 fényének két szélét, összeadás és szorzás előtt jósol (a pontos érték köve utána jelenik meg), Tüske néni pultjánál
   eldönti, elég-e a pénze, egy égszeletben megszámolja a csillagokat (× 10), és Zsivány cetlijét becslés után pecsételi.
   Az előszoba első végigvitele után ébred (3. o.), feljebb nyitva (9. döntés A). Hossz: 5 + 2 + 2 + 2 + 2 + 2 + 1 + 2 + Odú-küszöb 3 = 21. */
RECEPT({
  id: "josda-1em", nev: "Lámpás-ösvény", ikon: "🔭", regio: "piac", hely: "josda",
  palcim: "1000-ig · kerekíts, jósolj!",
  nyit: { utan: "josda-eloszoba", osztaly: [3] },
  alap: { tipus: "josda" },
  darabFix: true,
  segit: ["kep", "lepesenkent"],
  allomasok: [
    { nev: "Rajt" },
    { nev: "Kerekítsd!", stand: "josda1", forma: "kerek", darab: 5 },
    { nev: "≈ a cetlin", stand: "josda2", forma: "cetli", darab: 2 },
    { nev: "Kik kerekednek 400-ra?", stand: "josda1", forma: "sav", darab: 2 },
    { nev: "Jósolj, mielőtt összeadsz!", stand: "josda2", forma: "jos", darab: 2 },
    { nev: "Elég lesz?", stand: "josda4", forma: "eleg", darab: 2 },
    { nev: "Hova esik a szorzat?", stand: "josda1", forma: "szor", darab: 2 },
    { nev: "Hány csillag van az égen?", stand: "josda3", forma: "eg", darab: 1 },
    { nev: "Zsivány kiszámolta", stand: "josda2", forma: "zsiv", darab: 2 },
    { nev: "Odú-küszöb", forma: "vegyes1", darab: 3, cel: true, halvany: true }
  ]
});

/* ══ 🎀 SZALAGMŰHELY · ELŐSZOBA — „Rudak a sínen” (1. kör, 2026-11-13; kép + feladat: szalag.js · tervlap: terv/szalag-tervlap.html, ✅ mind A) ══
   A gyerek a képen: két szalagot egyformává told / vág (szám nélkül), rudat tesz a kendő alá, a történet mondatait tekercsként /
   kapocsként rakja ki a mérőlécen, kiszínezi, amit kérdeznek, és csak aztán ír számot; a postakocsit visszafelé viszi a megállókon.
   A Rokon-létra első végigvitele után ébred (2. o.), feljebb nyitva (11. döntés A). Hossz: 3 + 4 + 5 + 4 + 2 + Odú-küszöb 2 = 20. */
RECEPT({
  id: "szalag-eloszoba", nev: "Rudak a sínen", ikon: "🎀", regio: "piac", hely: "szalag",
  palcim: "100-ig · rakd ki, amit mond!",
  nyit: { utan: "rokon-letra", osztaly: [2] },
  alap: { tipus: "szalag" },
  darabFix: true,
  segit: ["kep", "lepesenkent"],
  allomasok: [
    { nev: "Rajt" },
    { nev: "Legyenek egyformák!", stand: "szalag1", forma: "egyforma", darab: 3 },
    { nev: "Mi van a kendő alatt?", stand: "szalag2", forma: "kendo", darab: 4 },
    { nev: "Rakd ki, amit mond!", stand: "szalag3", forma: "kirak", darab: 5 },
    { nev: "Melyik a hosszabb?", stand: "szalag4", forma: "hossz", darab: 4 },
    { nev: "Hányan ültek fel?", stand: "szalag5", forma: "busz", darab: 2 },
    { nev: "Odú-küszöb", forma: "vegyes", darab: 2, cel: true, halvany: true }
  ]
});

/* ══ 🔔 CSENGŐS LUGAS — Kettévágott rács, a Dallam-tér 1. megértető pályája (kép + feladat: racs.js · terv: terv/dallam-ter-tervlap.html ①, ✅ mind A) ══
   A gyerek a képen: a lugas csengői sorokban lógnak; elforgatja a lugast (3 × 8 = 8 × 3), aztán szalagot köt egy sorközbe, és a két
   könnyű részből rakja össze a nehezet (7 × 6 = 5 × 6 + 2 × 6). Kint a téren a lugas a tárgy (helyek.js HELYEK["dallam-ter"] lugas).
   Nyitás (újonc-menet): a Szorzódallam első végigvitele után, 2–3. o.-ban (a tervlap „ha a 2-es, 5-ös, 10-es tábla megy” feltételéhez
   még nincs állomásonkénti mérés — addig ez a legközelebbi). */
RECEPT({
  id: "csengos-lugas", nev: "Csengős lugas", ikon: "🔔", regio: "szorzo",
  palcim: "szorzás · két könnyű részből a nehéz",
  nyit: { utan: "szorzo-dallam", osztaly: [2, 3] },
  alap: { tipus: "racs-lugas", mod: "vagas" },
  darabFix: true,
  segit: ["kep", "lepcso"],
  allomasok: [
    { nev: "Rajt" },
    { nev: "Forgasd meg!", forma: "forgat", darab: 4 },
    { nev: "Vágás az ötösnél", forma: "vag5", darab: 4 },
    { nev: "Te vágsz", forma: "vag", darab: 4 },
    { nev: "Van más vágás?", forma: "mas", darab: 4 },
    { nev: "Odú-küszöb", forma: "kuszob", darab: 4, cel: true }
  ]
});

/* ══ 💎 KÉTARCÚ KRISTÁLY — az első magyar pálya, a Visszhang-barlang Kétarcú termében (kép + feladat: magyar-ketarcu.js, ketarcu-terem.js ·
   terv: terv/ketarcu-kristaly-tervlap.html, ✅ D1–D6) ══
   Többjelentésű és azonos alakú szavak. Élesben 2026-12-15 óta: ettől nyílik a térképen a barlang (barlang.js HELY_KAPU). */
RECEPT({
  id: "ketarcu", nev: "Kétarcú kristály", ikon: "💎", regio: "magyar",
  palcim: "egy szó, két jelentés",
  alap: { tipus: "ketarcu", mod: "ketarcu" },
  darabFix: true,
  segit: ["kep"],
  allomasok: [
    { nev: "Rajt" },
    { nev: "A másik arc", forma: "arc", darab: 4 },
    { nev: "Egy szó, két jelentés", forma: "szo", segit: true, darab: 4 },
    { nev: "Közös hely", forma: "hiany", darab: 4 },
    { nev: "Kétarcúak", forma: "vegyes", darab: 4 },
    { nev: "Odú-küszöb", forma: "vegyes", darab: 4, cel: true }
  ]
});

/* ══ 🚩 ZÁSZLÓFAL — a Matekász-kastély 1. terme (kép + menet: zaszlofal.js · számolás: mindet.js · visszatérés: visszater.js · terem: zaszloterem.js ·
   terv: terv/kastely-zaszloterem-tervlap.html, ✅ D1–D4 A) ══
   Egy játék = 5 fal. A lépcsőt a visszatérés-modul adja, nem az állomás. Nyitva a gyerekeknek: 2026-12-19, a producer kérésére.
   (Új, próbára váró pályához: probara: true sor a receptben → volgy.js probaraLatszik.) */
RECEPT({
  id: "zaszlofal", nev: "Zászlóterem", ikon: "🚩", regio: "matekasz",
  palcim: "rakj ki minden zászlót",
  alap: { tipus: "zaszlofal" },
  darabFix: true,
  segit: ["kep", "lepesenkent"],
  allomasok: [
    { nev: "Rajt" },
    { nev: "Zászlófal", darab: 1 },
    { nev: "Zászlófal", darab: 1 },
    { nev: "Zászlófal", darab: 1 },
    { nev: "Zászlófal", darab: 1 },
    { nev: "Odú-küszöb", darab: 1, cel: true }
  ]
});

/* ══ 💃 BÁLTEREM — a Matekász-kastély 2. terme: „Számold ki, hányféle!” (kép + menet: kottaallvany.js · számolás: muvelet.js · terem: balterem.js ·
   terv: terv/kastely-balterem-tervlap.html, ✅) ══
   Egy játék = 5 feladat, a lépcsőt a visszatérés-modul adja. Nyitva a gyerekeknek (2026-12-19); mind a 7 lépcső nyitva 2026-12-21 óta
   (muvelet.js: MV_LEP_NYITVA). */
RECEPT({
  id: "balterem", nev: "Bálterem", ikon: "💃", regio: "matekasz",
  palcim: "írd fel, és számold ki",
  alap: { tipus: "balterem" },
  darabFix: true,
  segit: ["kep", "lepesenkent"],
  allomasok: [
    { nev: "Rajt" },
    { nev: "Kottaállvány", darab: 1 },
    { nev: "Kottaállvány", darab: 1 },
    { nev: "Kottaállvány", darab: 1 },
    { nev: "Kottaállvány", darab: 1 },
    { nev: "Odú-küszöb", darab: 1, cel: true }
  ]
});

/* ══ 🖼️ KÉPCSARNOK — a Matekász-kastély 3. terme: életkorok, „Lapozd az éveket!” (kép + menet: tortaasztal.js · számolás: eletkor.js · terem: kepcsarnok.js ·
   terv: terv/kastely-kepcsarnok-tervlap.html, ✅) ══
   Egy játék = 5 feladat, a lépcsőt a visszatérés-modul adja; mind a 9 lépcső kész. NYITVA a gyerekeknek 2026-12-27 óta (a producer kérése).
   Megnézéshez: ?kastelyproba=1 … =9 → a feladatok arról a lépcsőről jönnek. */
RECEPT({
  id: "kepcsarnok", nev: "Képcsarnok", ikon: "🖼️", regio: "matekasz",
  palcim: "lapozd az éveket",
  alap: { tipus: "kepcsarnok" },
  darabFix: true,
  segit: ["kep", "lepesenkent"],
  allomasok: [
    { nev: "Rajt" },
    { nev: "Tortaasztal", darab: 1 },
    { nev: "Tortaasztal", darab: 1 },
    { nev: "Tortaasztal", darab: 1 },
    { nev: "Tortaasztal", darab: 1 },
    { nev: "Odú-küszöb", darab: 1, cel: true }
  ]
});

/* ══ 💰 KINCSTÁR — a Matekász-kastély 4. terme: számjegyek, helyiérték, hány szám van (kép + menet: szamasztal.js · feladatok: szamjegy.js · terem: kincstar.js ·
   hang: kincstar-hang.js · terv: terv/kastely-kincstar-tervlap.html, ✅) ══
   Egy játék = 5 feladat, a lépcsőt a visszatérés-modul adja. 1. kód-kör (2027-01-02): 1–2. lépcső a 15-ből, 2 tárgy a 8-ból. Próbára vár: csak a producer látja
   (MRZS-kód, a pult „Látszik = igen”, vagy ?kastelyproba=1, =2 → a feladatok arról a lépcsőről jönnek). Nyitáskor: a probara sor kikerül, és szol.js. */
RECEPT({
  id: "kincstar", nev: "Kincstár", ikon: "💰", regio: "matekasz",
  palcim: "számok és számjegyek",
  palyacel: "A gyerek értse meg, hogy ugyanaz a számjegy máshol mást ér, és ebből kitalálja, mennyit változik a szám, ha egy számjegy eltűnik, átkerül vagy helyet cserél. Ha számokat kell megszámolnia, ne egyenként tegye, hanem keressen bennük rendet: vegye el, ami nem kell, rakja őket párokba, vagy haladjon sorban. És mindig tudja, mit számol éppen: számokat vagy számjegyeket.",
  hang: { zene: "KINHANG.zene", mozdulat: "KINHANG suhog, valik, lada", jo: "KINHANG jo" },
  tanito: 2,   /* fajtánként az első egy-két feladat teljes mondat, utána csak az adatok (szamasztal.js: t.tan) */
  alap: { tipus: "kincstar" },
  darabFix: true,
  probara: true,
  segit: ["kep", "lepesenkent"],
  allomasok: [
    { nev: "Rajt" },
    { nev: "Számolóasztal", darab: 1 },
    { nev: "Számolóasztal", darab: 1 },
    { nev: "Számolóasztal", darab: 1 },
    { nev: "Számolóasztal", darab: 1 },
    { nev: "Odú-küszöb", darab: 1, cel: true }
  ]
});

/* ══ 🎯 DUPLA KISZÁLLÓ — a Célbadobó mini liget első pályája (Nagyfa tér): darts, a maradék felét keresi (kép + menet: dobas.js · számolás: kiszallo.js ·
   mini világ: celbadobo.js · hang: dobo-hang.js · terv: terv/dupla-kiszallo-tervlap.html, ✅ mind) ══
   Egy játék = 5 darab × 4 feladat (ösvényhossz-szabály: 20); a két nyilas lépcsőkön egy darab 3 feladat (dobas.js TA_DARAB). A lépcsőt a visszatérés-modul adja;
   1. kód-kör: 1–5. lépcső (egy nyíl) · 2. kód-kör: 6–9. lépcső (két nyíl, méhecske), 3. kód-kör: 10–13. lépcső (előre bemondott dobások, „Ki lehet szállni három nyíllal?”) és az esti búcsú (celbadobo-este.js). Mind nyitva a gyerekeknek 2027-01-01 óta (kiszallo.js LEP_NYITVA).
   ✅ A gyerekeknek nyitva 2026-12-29-től (a producer élőben megnézte). Egy lépcső megnézéséhez: ?kastelyproba=1 … =13 → arról jönnek a feladatok. */
RECEPT({
  id: "kiszallo", nev: "Dupla kiszálló", ikon: "🎯", regio: "celbadobo",
  palcim: "melyik szám duplája?",
  alap: { tipus: "kiszallo" },
  darabFix: true,
  segit: ["kerdes", "lepesenkent"],
  allomasok: [
    { nev: "Rajt" },
    { nev: "Célbadobó", darab: 4 },
    { nev: "Célbadobó", darab: 4 },
    { nev: "Célbadobó", darab: 4 },
    { nev: "Célbadobó", darab: 4 },
    { nev: "Odú-küszöb", darab: 4, cel: true }
  ]
});
