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
  muvelet:  { nev: "Tekerd oda!", darab: 5 }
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
  dzCsoportok(r.formak).forEach(function (g) {
    all.push({ nev: g.map(function (f) { return DZ_FORMA[f].nev; }).join(" · "), forma: "vegyes", formaLista: g, darab: 4 });
  });
  all.push({ nev: "A láda", forma: "vegyes", darab: 4, cel: true, halvany: true });
  var pa = RECEPT({ id: r.id, nev: r.nev, ikon: r.ikon || "🔐", regio: "piac", hely: "dolgozat", palcim: r.tema + (r.kinek ? " · " + r.kinek + " dolgozatára" : ""),
    alap: { tipus: "szamzar" }, darabFix: true, szint: 4, dolgozat: r, belso: "bode", allomasok: all });
  DOLGOZATOK.push(pa);
  return pa;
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
DOLGOZAT({ id: "dolg-fanni-1000", nev: "Fanni dolgozatára", ikon: "🔐", regio: "piac", kinek: "Fanni", tema: "Számok 1000-ig",
  nyitva: "2026-12-03", napok: 10, szamkor: 1000,
  formak: ["alak", "talany", "sorba", "valogat", "szomszed", "kerekit"] });

/* 🧪 próba-recept (tervlap 11/4.): bizonyítja, hogy egy másik dolgozat kódváltozás nélkül megy. Csak a pultról nyitható (Látszik = igen). */
DOLGOZAT({ id: "dolg-proba-100", nev: "Próba: 100-ig", ikon: "🔐", regio: "piac", kinek: "", tema: "Összeadás, kivonás 100-ig",
  nyitva: "2026-12-03", napok: 3650, szamkor: 100, muv: "vegyes", rejtett: true,
  formak: ["muvelet", "alak", "szomszed"] });

/* ══════════ A BÓDÉ A NAGYFA TÉREN (a bal oldali üres telken) ══════════ */
HELY_NEV.dolgozat = "Számzár-bódé";
HELYEK.ter.diszlet = HELYEK.ter.diszlet.filter(function (d) { return !(d.id === "telek" && d.x < .2); });
HELYEK.ter.helyek.push({ id: "dolgozat", x: .085, y: .75, w: .12, h: .22, all: [.17, .79], jel: [.085, .5], kep: "dolgozat", rk: 2.0,
  jsKep: dzBodeRajz, cel: { palyak: DOLGOZATOK.map(function (pa) { return pa.id; }) } });
HELYEK.ter.utak.push(["kapu", "dolgozat", [[.30, .93], [.18, .86]]]);

/* a bódé rajza (talppont 0,0, felfelé; a hely.js nagyítja): csíkos ponyva, pult, nagy lakat, cégér a gyerek nevével,
   a tetején forgó szélkerék. Zárva: leeresztett ponyva + lakat, a cégér marad. */
function dzBodeRajz(hh, j) {
  var pas = (j && j.pas) || [], nyitott = pas.filter(dolgozatNyitva), F = pcF, cs = lkCsokkent();
  var fo = nyitott[0] || pas[0], cim = fo ? (fo.dolgozat.kinek ? fo.dolgozat.kinek + " dolgozatára" : fo.nev) : "Számzár", zar = !nyitott.length;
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
  return s + dzHidRajz();
}
/* 🔒 a Lakat-híd a bódé mellett (2. kör): kis fahíd, a korlátján a gyerek vésett lakatjai (P().lakatok, a bódé ládájából, szamzar.js dzBodeVege).
   Minden gyerek a sajátjait látja; a lakat színe a gyerek színe, az arany fénylik. Ha a gyakorló bezárt, a lakat marad. */
function dzHidRajz() {
  var T = (typeof P === "function" && P() && P().lakatok) || {}, L = Object.keys(T).map(function (k) { return T[k]; });
  var s = '<g transform="translate(-14 18)">' +
    '<path d="M-26 0 Q0 -12 26 0" fill="none" stroke="#7a5532" stroke-width="7" stroke-linecap="round"/><path d="M-26 0 Q0 -12 26 0" fill="none" stroke="#c99a6a" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M-24 -1 V-16 M24 -1 V-16 M-8 -8 V-21 M8 -8 V-21" stroke="#7a5532" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M-24 -16 Q0 -28 24 -16" fill="none" stroke="#7a5532" stroke-width="2.6"/>';
  L.slice(-6).forEach(function (l, i) {
    var x = -18 + i * 7.2, y = -17 - 6 * Math.sin(Math.PI * (x + 24) / 48) + 5;
    s += (l.feny === "arany" ? '<circle cx="' + x.toFixed(1) + '" cy="' + (y + 2).toFixed(1) + '" r="5" fill="#fff3b0" opacity=".8"/>' : '') +
      '<path d="M' + (x - 2).toFixed(1) + ' ' + (y - 1).toFixed(1) + 'q2 -3.5 4 0" fill="none" stroke="#8a8f96" stroke-width="1.3"/>' +
      '<rect x="' + (x - 2.8).toFixed(1) + '" y="' + (y - 1).toFixed(1) + '" width="5.6" height="5" rx="1.2" fill="' + (l.szin || "#c9a8e6") + '" stroke="' + ({ arany: "#c79a1a", ezust: "#8a93a6" }[l.feny] || "#a86a32") + '" stroke-width="1.1"/>';
  });
  return s + '</g>';
}
