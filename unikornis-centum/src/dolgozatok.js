/* ============ 1d) 📝 DOLGOZATOK — a Dolgozat-gyakorló receptjei (1. kódkör, 2026-12-03) ============
   Terv: terv/dolgozat-gyakorlo-tervlap.html (✅ mind A) · útmutató új dolgozathoz: terv/dolgozat-recept.md · a kép és a feladatok: src/szamzar.js
   EGY DOLGOZAT = EGY DOLGOZAT({…}) sor. A mezők:
     id (egyedi, „dolg-<kinek>-<téma>”), nev (a cégéren és az ösvényen), ikon, regio: "piac" (a pult így sorolja be),
     kinek (a gyerek neve — csak kiírjuk, mindenki játszhatja), tema (rövid leírás: a pult és a felolvasás), nyitva (kezdőnap, ÉÉÉÉ-HH-NN),
     napok (ennyi napig nyitva, alap 10; utána látszik, de zárva — a pult 📝 oszlopa újranyithatja), szamkor (100 → 2 tárcsa, 1000 → 3 …),
     formak (a szamzar.js SZZ_GYART kulcsai, sorrendben: alak · talany · sorba · valogat · szomszed · kerekit · muvelet),
     muv (csak a muvelet formánál: osszead · kivon · vegyes), rejtett: true (csak a pultról nyitható: Látszik = igen).
   A DOLGOZAT() állítja össze a pályát (RECEPT) — 2. kör (12-04): a pálya a BÓDÉ BELSEJÉBEN (belso: "bode", szamzar.js BELSO.bode), ösvény nélkül:
   Rajt + 4 LAKAT × 4 zár (a formák sorban, témánként 4 csoportba osztva: 6 formánál 1·1·2·2) + a LÁDA (cél, 4 zár, minden forma vegyesen)
   = 20 feladat (ösvényhossz-szabály) → a jutalom a szokott: ✨ feladatonként, lakatonként, pálya végén; 💧 a pálya végén. */

var DZ_FORMA = {
  alak:     { nev: "Állítsd be a zárat!", darab: 4 },
  talany:   { nev: "Talány", darab: 3 },
  sorba:    { nev: "Lakatok a láncon", darab: 2 },
  valogat:  { nev: "Melyik lakat nyílik?", darab: 2 },
  szomszed: { nev: "Szomszédok", darab: 3 },
  kerekit:  { nev: "Kerekítés", darab: 3 },
  muvelet:  { nev: "Tekerd oda!", darab: 5 },
  /* Fanni 7 új formája (12-04, terv/dolgozat-fanni-7-forma-tervlap.html) */
  szamegyenes: { nev: "Számegyenes" },
  relacio:     { nev: "Melyik nagyobb?" },
  visszakerek: { nev: "Kerekítés visszafelé" },
  kartya:      { nev: "Számkártyák" },
  helyiertek:  { nev: "Hol áll?" },
  valtas:      { nev: "Váltás" },
  /* 📐 térgeometria (src/terzar.js, Lili Alakzatok, 12-04) */
  alaprajz:  { nev: "Alaprajz" },
  kockaszam: { nev: "Hány kocka?" },
  hiany:     { nev: "Mennyi hiányzik?" },
  nezet:     { nev: "Szemből" },
  lec:       { nev: "Lap, él, csúcs" },
  elpar:     { nev: "Élpárok" },
  szog:      { nev: "Szögek" },
  "halo-el": { nev: "Háló" },
  szakasz:     { nev: "Szakaszpárok" },   /* 2. kódkör (12-04) */
  sokszog:     { nev: "Igaz vagy hamis?" },
  racsrajz:    { nev: "Rajzolj!" },
  "halo-hajt": { nev: "Kocka lesz?" }
};
var DOLGOZATOK = [];
/* a formák 4 egymás utáni csoportba (a későbbiek kapják a többletet); 4-nél kevesebb formánál körbe ismétlődnek */
function dzCsoportok(F) {
  var n = F.length, G = [], i = 0;
  if (n < 4) { for (var k = 0; k < 4; k++) G.push([F[k % n]]); return G; }
  for (var c = 0; c < 4; c++) { var db = Math.floor(n / 4) + (c >= 4 - n % 4 ? 1 : 0); G.push(F.slice(i, i + db)); i += db; }
  return G;
}
function DOLGOZAT(r) {
  var all = [{ nev: "Rajt" }];
  /* a recept maga is megadhatja a 4 lakat formáit (lakatok) és a ládáét (lada); sorban: a formák a lista rendjében, nem véletlenül */
  /* zsak: minden lakat a saját készletéből húz (véletlen keverék, ismétlés csak ha a készlet kisebb a 4-nél); lakatNev: a lakatok neve, ha a formák listája túl hosszú */
  (r.lakatok || dzCsoportok(r.formak)).forEach(function (g, j) {
    all.push({ nev: (r.lakatNev && r.lakatNev[j]) || g.map(function (f) { return DZ_FORMA[f].nev; }).join(" · "), forma: "vegyes", formaLista: g, darab: 4, sorban: !!r.sorban, zsak: !!r.zsak });
  });
  all.push({ nev: "A láda", forma: "vegyes", darab: 4, cel: true, halvany: true, formaLista: r.lada, sorban: !!r.sorban, zsak: !!r.zsak });
  var pa = RECEPT({ id: r.id, nev: r.nev, ikon: r.ikon || "🔐", regio: "piac", hely: "dolgozat", palcim: r.tema + (r.kinek ? " · " + r.kinek + " dolgozatára" : ""),
    alap: { tipus: "szamzar" }, darabFix: true, szint: 4, dolgozat: r, belso: "bode", allomasok: all });
  DOLGOZATOK.push(pa);
  return pa;
}
/* KÉT FÉL (felek, 12-04): melyik fél jön most — P().dzFel[id] (a láda kinyitásakor lép: szamzar.js dzBodeVege). A pálya első feladatánál
   eldől (J.dzFel), a lakatok neve is átíródik; a GEN.szamzar innen veszi a lakat formaListáját. */
function dzFelIdx(dz) { var p = typeof P === "function" && P(); return ((p && p.dzFel && p.dzFel[dz.id]) || 0) % dz.felek.length; }
function dzFelLista(dz, cfg) {
  if (!dz || !dz.felek || !J || !J.palya) return null;
  if (J.dzFel == null) {
    J.dzFel = dzFelIdx(dz);
    var F0 = dz.felek[J.dzFel];
    J.palya.allomasok.forEach(function (a, k) { if (k >= 1 && k <= 4) a.nev = F0.lakatNev[k - 1]; });
  }
  var F = dz.felek[J.dzFel];
  return cfg.cel ? F.lada : F.lakatok[Math.max(0, Math.min(3, (J.allomasIdx || 1) - 1))];
}
/* nyitva van-e: a pult 📝 mezője nyer (igen / nem), különben a kezdőnaptól számolt napok */
function dolgozatNyitva(pa) {
  var f = palyaFelulir(pa.id).nyitva;
  if (f === "igen") return true;
  if (f === "nem") return false;
  var d = pa.dolgozat, p = String(d.nyitva).split("-");
  return Date.now() < new Date(+p[0], +p[1] - 1, +p[2] + (d.napok || 10)).getTime();
}
var DZ_ZARVA_MONDAT = "A bódé most zárva. Ez a gyakorló véget ért.";

/* ══════════ A DOLGOZATOK ══════════ */

/* Fanni dolgozata (3. o., felmérő A2/B2 — Matekos\Spéci pályák anyagai\rendkívüligyakorló.pdf, a 🏠/♡ feladatok) */
/* 12-04: + a könyv-összevetés 7 új formája (terv/dolgozat-fanni-7-forma-tervlap.html, ✅ mind A): 4 lakat = a röpdolgozat 4 témája,
   zsákból húzva; az ismétlés = súly (ami alap és csapdás, az jön többször); a láda = a négy csapda (0 a kártyán, kerekítés-határ, jel, váltás).
   (a szomszed minden 3. feladata kerek szám — szamzar.js) */
DOLGOZAT({ id: "dolg-fanni-1000", nev: "Fanni dolgozatára", ikon: "🔐", regio: "piac", kinek: "Fanni", tema: "Számok 1000-ig",
  nyitva: "2026-12-03", napok: 10, szamkor: 1000, zsak: true,
  formak: ["alak", "valtas", "talany", "kartya", "helyiertek", "relacio", "sorba", "szamegyenes", "valogat", "szomszed", "kerekit", "visszakerek"],
  lakatNev: ["Helyi érték", "Melyik nagyobb?", "Szomszédok", "Kerekítés"],
  lakatok: [["alak", "valtas", "talany", "kartya", "helyiertek"], ["relacio", "relacio", "sorba", "szamegyenes", "valogat"],
    ["szomszed", "szomszed", "szamegyenes", "kartya"], ["kerekit", "kerekit", "visszakerek", "visszakerek"]],
  lada: ["kartya", "visszakerek", "relacio", "valtas"] });

/* 🧪 próba-recept (tervlap 11/4.): bizonyítja, hogy egy másik dolgozat kódváltozás nélkül megy. Csak a pultról nyitható (Látszik = igen). */
DOLGOZAT({ id: "dolg-proba-100", nev: "Próba: 100-ig", ikon: "🔐", regio: "piac", kinek: "", tema: "Összeadás, kivonás 100-ig",
  nyitva: "2026-12-03", napok: 3650, szamkor: 100, muv: "vegyes", rejtett: true,
  formak: ["muvelet", "alak", "szomszed"],
  /* 12-04: a próba-recept minden új formát egyszer megkap (tervlap 6. pont) — 100-as körben, két tárcsán */
  lakatok: [["muvelet", "alak"], ["szomszed", "szamegyenes"], ["relacio", "kartya"], ["visszakerek", "valtas", "helyiertek"]], sorban: true });

/* Lili dolgozata (5. o., Alakzatok, témazáró 12-15 — OH-MAT05TB 48–82. o., Tudáspróba 82. o.; tervlap: terv/dolgozat-lili-alakzatok-tervlap.html)
   Az első térgeometriás recept (src/terzar.js). 2. kódkör (12-04, terv/dolgozat-lili-alakzatok-2kor.md): + szakasz, sokszog, racsrajz, halo-hajt.
   12-04, Gabi: „legyen a 20/20, és a játék adja” → KÉT FÉL (felek): egy leülés = egy fél (20 feladat), a bódé magától a soron következőt adja
   (a láda kinyitásakor lép tovább; ha félbehagyja, legközelebb ugyanaz jön). A listákban az ISMÉTLÉS = SÚLY, matematikai alapon
   (memória: feladat-sulyozas-matematikai-alapon — alap, ráépül, hibaforrás, felvételi, verseny-csapda/szerszám):
   A) Építmények és hálók: alaprajz 4 · kockaszám 4 · kocka lesz? 4 · háló-él 3 · szemből 3 · hiány 2
   B) Vonalak és szögek:   lap–él–csúcs 4 · rácsrajz 4 · élpár 3 · szakasz 3 · szög 3 · igaz–hamis 3
   forgat: lakatonként hányszor fordítható az építmény (9 = szabadon, 0 = álló kép, mint a felvételin); a láda mindig álló. */
var DZ_LILI_FELEK = [
  { nev: "Építmények és hálók", lakatNev: ["Alaprajz", "Építmények", "Hálók", "Vegyesen"],
    lakatok: [["alaprajz", "alaprajz", "alaprajz", "kockaszam"], ["kockaszam", "kockaszam", "hiany", "nezet"], ["halo-hajt", "halo-hajt", "halo-el", "halo-el"],
      ["halo-hajt", "nezet", "hiany", "halo-el"]],
    lada: ["alaprajz", "kockaszam", "halo-hajt", "nezet"] },
  { nev: "Vonalak és szögek", lakatNev: ["Testek", "Vonalak", "Szögek", "Síkidomok"],
    lakatok: [["lec", "lec", "elpar", "elpar"], ["szakasz", "szakasz", "racsrajz", "elpar"], ["szog", "szog", "sokszog", "racsrajz"],
      ["sokszog", "racsrajz", "lec", "szakasz"]],
    lada: ["lec", "racsrajz", "szog", "sokszog"] }
];
DOLGOZAT({ id: "dolg-lili-alakzatok", nev: "Lili dolgozatára", ikon: "🔐", regio: "piac", kinek: "Lili", tema: "Alakzatok",
  nyitva: "2026-12-04", napok: 12, szamkor: 100, zsak: true, forgat: [9, 2, 1, 0],
  formak: ["alaprajz", "kockaszam", "hiany", "nezet", "lec", "elpar", "halo-el", "halo-hajt", "szakasz", "szog", "sokszog", "racsrajz"],
  felek: DZ_LILI_FELEK, lakatNev: DZ_LILI_FELEK[0].lakatNev, lakatok: DZ_LILI_FELEK[0].lakatok, lada: DZ_LILI_FELEK[0].lada });

/* ══════════ A BÓDÉ A POSTA-KERTBEN (12-04, a producer: minden, ami „neked készült”, egy helyen) ══════════
   A Postafa közelképének bal oldalán, a kapu mellett áll; a vésett lakatok a patak hídjára kerülnek (a híd díszlete, dzHidLakatok).
   A pálya-csoport (regio) marad "piac": a nyitás és a pult besorolása nem változik. (Előtte: a Nagyfa tér bal telkén, 12-03.) */
HELY_NEV.dolgozat = "Számzár-bódé";
HELYEK.postafa.helyek.push({ id: "dolgozat", x: .155, y: .86, w: .12, h: .24, all: [.235, .90], jel: [.155, .57], kep: "dolgozat", rk: 1.9,
  jsKep: dzBodeRajz, cel: { palyak: DOLGOZATOK.map(function (pa) { return pa.id; }) } });
HELYEK.postafa.utak.push(["kapu", "dolgozat", []]);
HELYEK.postafa.diszlet.forEach(function (d) {
  if (d.id === "hid") { d.mondat = "A Lakat-híd. Arra van a falu!"; d.jsKep = dzHidLakatok; }
});

/* a bódé rajza (talppont 0,0, felfelé; a hely.js nagyítja): csíkos ponyva, pult, nagy lakat, cégér a gyerek nevével,
   a tetején forgó szélkerék. Zárva: leeresztett ponyva + lakat, a cégér marad. */
function dzBodeRajz(hh, j) {
  var pas = (j && j.pas) || [], nyitott = pas.filter(dolgozatNyitva), F = pcF, cs = lkCsokkent();
  var fo = nyitott[0] || pas[0], cim = fo ? (fo.dolgozat.kinek ? fo.dolgozat.kinek + " dolgozatára" : fo.nev) : "Számzár", zar = !nyitott.length;
  var nevek = nyitott.map(function (pa) { return pa.dolgozat.kinek; }).filter(function (k, i, T) { return k && T.indexOf(k) === i; });
  if (nevek.length > 1) cim = nevek.join(" és ") + " dolgozatára";   /* egyszerre több gyereké is nyitva (12-04: Fanni és Lili) */
  var s = ltArnyek(44);
  s += '<rect x="-38" y="-46" width="76" height="46" fill="#c99a6a" stroke="#7a5532" stroke-width="2"/>';   /* a bódé teste */
  s += '<rect x="-34" y="-30" width="68" height="8" fill="#a8784a"/>';   /* pult */
  if (zar) {
    s += '<path d="M-38 -60H38V-2H-38Z" fill="#e8d2a6" stroke="#9a7a4a" stroke-width="2"/>';
    for (var k = -30; k <= 30; k += 12) s += '<path d="M' + k + ' -58V-4" stroke="#d2b885" stroke-width="2"/>';
    s += '<g transform="translate(0 -26)"><path d="M-6 -4V-10Q-6 -16 0 -16Q6 -16 6 -10V-4" fill="none" stroke="#8a8f96" stroke-width="2.6"/><rect x="-9" y="-5" width="18" height="14" rx="3" fill="#9aa3ad" stroke="#5f666e" stroke-width="1.6"/></g>';
  } else {
    s += '<g transform="translate(0 -40)"><path d="M-9 -6V-13Q-9 -22 0 -22Q9 -22 9 -13V-6" fill="none" stroke="#9aa3ad" stroke-width="3.4"/><rect x="-13" y="-7" width="26" height="20" rx="5" fill="#e9c46a" stroke="#8a5a1e" stroke-width="2"/><circle cy="2" r="2.4" fill="#6b4416"/></g>';
  }
  /* ponyva-tető csíkokkal */
  var t = '';
  for (var i = 0; i < 6; i++) t += '<path d="M' + (-42 + i * 14) + ' -64H' + (-28 + i * 14) + 'V-56Q' + (-35 + i * 14) + ' -50 ' + (-42 + i * 14) + ' -56Z" fill="' + (i % 2 ? "#fff6e0" : "#f3b23a") + '" stroke="#b07a1a" stroke-width="1.2"/>';
  s += '<path d="M-44 -64L-34 -80H34L44 -64Z" fill="#f3b23a" stroke="#b07a1a" stroke-width="1.6"/>' + t;
  /* szélkerék a tetőn */
  s += '<path d="M24 -80V-98" stroke="#7a5532" stroke-width="2"/><g transform="translate(24 -100)"><g>' +
    [0, 90, 180, 270].map(function (a, q) { return '<path d="M0 0L9 -3L7 2Z" transform="rotate(' + a + ')" fill="' + ["#e0417a", "#4f9fd8", "#f3b23a", "#5eb36a"][q] + '"/>'; }).join("") +
    (cs || zar ? '' : '<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="2.4s" repeatCount="indefinite"/>') + '</g><circle r="1.8" fill="#7a5532"/></g>';
  /* cégér két lábon */
  var w = Math.max(56, cim.length * 5.2 + 12);
  s += '<path d="M' + F(-w / 2 + 8) + ' -80V-88M' + F(w / 2 - 8) + ' -80V-88" stroke="#7a5532" stroke-width="2"/>';
  s += '<rect x="' + F(-w / 2) + '" y="-104" width="' + F(w) + '" height="17" rx="4" fill="#fff3d6" stroke="#8a5a32" stroke-width="1.8"/>';
  s += '<text x="0" y="-91.5" text-anchor="middle" font-size="9.5" fill="#5a3a1a" font-family="Fredoka,sans-serif" font-weight="600">' + kiiras(cim) + '</text>';
  return s;
}
/* 🔒 a Lakat-híd = a Posta-kert patakhídja (12-04): a korlátján a gyerek vésett lakatjai. Talppont: a híd díszletének pontja (helyek.js). */
function dzHidLakatok() {
  var T = (typeof P === "function" && P() && P().lakatok) || {}, L = Object.keys(T).map(function (k) { return T[k]; });
  if (!L.length) return "";
  return '<g transform="translate(0 -4) scale(1.7)">' + dzLakatSor(L.slice(-8), -26, 26, function (x) { return -36 - 5 * Math.cos(Math.PI * x / 52) + 5; }) + '</g>';
}
/* a vésett lakatok sora (L: P().lakatok elemei): x0 → x1 között egyenletesen, yFn(x) a korlát magassága; a lakat színe a gyerek színe, az arany fénylik */
function dzLakatSor(L, x0, x1, yFn) {
  var s = '', n = L.length, d = n > 1 ? (x1 - x0) / (n - 1) : 0;
  L.forEach(function (l, i) {
    var x = n > 1 ? x0 + i * d : (x0 + x1) / 2, y = yFn(x);
    s += (l.feny === "arany" ? '<circle cx="' + x.toFixed(1) + '" cy="' + (y + 2).toFixed(1) + '" r="5" fill="#fff3b0" opacity=".8"/>' : '') +
      '<path d="M' + (x - 2).toFixed(1) + ' ' + (y - 1).toFixed(1) + 'q2 -3.5 4 0" fill="none" stroke="#8a8f96" stroke-width="1.3"/>' +
      '<rect x="' + (x - 2.8).toFixed(1) + '" y="' + (y - 1).toFixed(1) + '" width="5.6" height="5" rx="1.2" fill="' + (l.szin || "#c9a8e6") + '" stroke="' + ({ arany: "#c79a1a", ezust: "#8a93a6" }[l.feny] || "#a86a32") + '" stroke-width="1.1"/>';
  });
  return s;
}
