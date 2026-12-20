/* ============ 6k2f) 🍐 KÖRTEFA KORONA (Kanyargó utca, Aprók a tízeshez → aprok) — a második zug a közös zug-motoron (zug.js) ============
   Rajzterv: Matekos\allomasok-kanyargo-utca-4-zug-rajzterv.html, ② (mind A, producer 12-11). Kint az utcán a körtefa marad;
   a koppintásra nyíló belső fantasy: a korona belülről, zöld-arany lombkupola, ágakból font fészek-padló, hátul a törzs.
   • A cél: a fő ágon lámpás-körték gyúlnak, állomásonként kettő (10 db). Csak a meglévők világítanak, a soron következő halványan dereng,
     a többi nem látszik (tanulság: a cél ne mutasson hátralévő darabszámot).
   • A lakó: Pirka, a mókus (a Cincin-vázból, mézbarna). Mindig az utolsó világító körte mellett ül az ágon; ha új körte gyúl, odaszalad.
   • A pálya vége: mind a 10 körte világít; az unikornis lefekszik; „Koppints Pirkára!” → Pirka körtével a kezében végigszalad az ágon
     (amelyik körte mellett elhalad, felvillan), felakaszt egy nagy arany csúcs-körtét, és felragyog az egész korona.
   • Rossz válasznál a legutóbb kigyulladt körte (n = 0-nál Pirka) halkan megrezzen (nincs csúfolás).
   • Darabos mód: játékonként 1 holmi 5 darabból, örökre marad. 4 új (Odú-ajtó · Függőhíd · Makk-lámpafüzér · Levélcsúszda) +
     4 variált (Levél-függőágy · Ágpad · Makkcsésze-itató · Ágtündérház). A 8. után a törzsben kinyílik egy nagy odú →
     Holdkorona: éjjel, kék körték, holdfény; ugyanaz a 8 holmi más színben, méretben, helyen, tükörben.
   Előtag: kf-/KF_ (ütközés ellen). A játék game.js-ébe injektálva fut (zug.js és bokros-kert.js után). */

/* ── rajz-segédek a rajztervről ── */
/* a lámpás-körte: lit = ég, kek = a Holdkorona kék fénye, hid = a halo id-je (a végi villanáshoz) */
function kfKorte(x, y, s, lit, kek, hid) {
  var c = lit ? (kek ? '#a8d4ff' : '#ffd25a') : '#a8b888';
  var o = '<g transform="translate(' + (+x).toFixed(1) + ' ' + (+y).toFixed(1) + ') scale(' + s + ')"><path d="M0,-24 V-14" stroke="#5a4028" stroke-width="2"/>';
  if (lit) o += '<circle' + (hid != null ? ' id="kf-hal-' + hid + '"' : '') + ' class="zg-ragyog" cx="0" cy="2" r="20" fill="' + (kek ? '#bfe0ff' : '#ffe9a0') + '" opacity=".6" filter="url(#zg-elmos)"/>';
  return o + '<path d="M0,-14 C5,-14 6,-6 9,2 C12,10 8,16 0,16 C-8,16 -12,10 -9,2 C-6,-6 -5,-14 0,-14 Z" fill="' + c + '" stroke="' + (lit ? '#a8781a' : '#6a7a5a') + '" stroke-width="1.6"/>' +
    '<rect x="-4" y="-17" width="8" height="4" rx="1.5" fill="#6a4a2a"/><path d="M-3,-2 V10 M3,-2 V10" stroke="' + (lit ? '#fff6c8' : '#8a9a72') + '" stroke-width="1.2" opacity=".8"/>' +
    '<path d="M1,-20 q6,-4 9,0 q-5,3 -9,0" fill="#7ab060"/></g>';
}
function kfLevel(x, y, r, c) { return '<path d="M' + x + ',' + y + ' c4,-8 12,-8 14,-2 c-2,6 -10,8 -14,2 z" transform="rotate(' + r + ' ' + x + ' ' + y + ')" fill="' + c + '" stroke="#8a3a1a" stroke-width="1"/>'; }
/* a fekhely: levél-ágy, zöld-arany levelekből */
function kfAgy(x, y, ej) {
  var c = ej ? ['#4a7a6a', '#2a4a46', '#8ac0a8'] : ['#b8c860', '#6a7a30', '#e8d870'];
  var o = '<ellipse cx="' + x + '" cy="' + (y + 4) + '" rx="86" ry="14" fill="#1c3028" opacity=".25"/><ellipse cx="' + x + '" cy="' + y + '" rx="80" ry="22" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.5"/>';
  [[-56, -6, 20], [-30, -12, -15], [-4, -14, 30], [24, -12, -25], [50, -6, 10], [-42, 4, -30], [10, 2, 15], [40, 6, -10]].forEach(function (p) {
    o += '<path d="M' + (x + p[0]) + ',' + (y + p[1]) + ' c5,-10 15,-10 17,-2 c-3,7 -13,9 -17,2 z" transform="rotate(' + p[2] + ' ' + (x + p[0]) + ' ' + (y + p[1]) + ')" fill="' + c[2] + '" stroke="' + c[1] + '" stroke-width="1"/>'; });
  return o;
}

/* ── Pirka, a mókus (a fantasy-Cincin vázából: ugyanaz a fej, szem, test; más fül, farok, szín, varázsjegy) ── */
var KF_MOK = { test: "#e2975e", kont: "#6a3a22", has: "#fdebd2", tav: "#c47a4a", szem: "#8fd8a8", ful: "#f6c4a4", csuk: "#6a3a22", belso: "#a8603a", bajusz: "#a8603a", perem: "#fff", orr: "#d47a7a" };
var KF_M_FEJ = "M72,70 C70,52 84,42 100,42 C116,42 130,52 128,70 C128,80 118,88 100,88 C82,88 72,80 72,70 Z";
var KF_M_FUL = "M76,52 C70,40 72,26 80,16 C88,26 92,40 88,52 Z", KF_M_FULB = "M79,48 C76,40 77,30 80,24 C84,30 86,40 84,48 Z";
var KF_M_FAROK = "M112,150 C140,156 170,142 172,112 C174,92 160,80 162,62 C164,42 182,34 194,44 C202,52 198,66 190,66 C194,58 186,52 180,58 C174,66 188,84 190,106 C194,136 170,158 112,156 Z";
var KF_PS = 1.2;   /* Pirka mérete (mint Cincin: BK_CS) */
function kfMokFulek(anim) {
  var a = anim ? zgForg(-6, 6, 82, 50, 1.2, 0) : '', b = anim ? zgForg(6, -6, 118, 50, 1.2, .3) : '';
  var pamacs = function (x) { return '<circle class="zg-ragyog" cx="' + x + '" cy="14" r="8" fill="url(#kf-mokfeny)"/><path d="M' + x + ',18 C' + (x - 4) + ',10 ' + (x - 2) + ',4 ' + (x + 1) + ',0 C' + (x + 2) + ',6 ' + (x + 6) + ',8 ' + (x + 4) + ',14 Z" fill="#ffcf70" stroke="#a86a2a" stroke-width="1"/>'; };
  return zgOssze(KF_MOK, [{ d: KF_M_FUL, anim: a }, { d: zgTukor(KF_M_FUL), anim: b }]) +
    '<g>' + a + '<path d="' + KF_M_FULB + '" fill="' + KF_MOK.ful + '"/>' + pamacs(80) + '</g>' +
    '<g>' + b + '<path d="' + zgTukor(KF_M_FULB) + '" fill="' + KF_MOK.ful + '"/>' + pamacs(120) + '</g>';
}
function kfMokArc() {
  var s = zgOssze(KF_MOK, [{ d: KF_M_FEJ }]) + '<ellipse cx="100" cy="72" rx="20" ry="13" fill="url(#kf-pofa)"/>';
  s += '<path d="M100,72 C92,72 86,78 88,84 C94,88 106,88 112,84 C114,78 108,72 100,72 Z" fill="' + KF_MOK.has + '" opacity=".9"/>';
  s += bkOko(89, 64, 6.6, 7, KF_MOK) + bkOko(111, 64, 6.6, 7, KF_MOK);
  s += '<ellipse cx="100" cy="75" rx="3.6" ry="2.8" fill="' + KF_MOK.orr + '" stroke="' + KF_MOK.kont + '" stroke-width="1"/>' +
    '<path d="M100,77.5 C100,80 98,81 96,80.4 M100,77.5 C100,80 102,81 104,80.4" fill="none" stroke="' + KF_MOK.kont + '" stroke-width="1.3" stroke-linecap="round"/>' +
    '<rect x="98" y="80.6" width="4" height="3.4" rx="1" fill="#fff" stroke="' + KF_MOK.kont + '" stroke-width=".8"/>';
  return s + '<circle cx="82" cy="74" r="3.4" fill="#f69a8a" opacity=".45"/><circle cx="118" cy="74" r="3.4" fill="#f69a8a" opacity=".45"/>';
}
/* x, y = talp-közép; poz: "all" | "integet" | "korte" (körtét tart) */
function kfMokus(x, y, s, poz) {
  var o = '<g transform="translate(' + x + ' ' + y + ') scale(' + (s * .4) + ') translate(-100 -150)">';
  var fa = zgForg(-4, 6, 114, 150, 1.5);
  o += zgOssze(KF_MOK, [{ d: KF_M_FAROK, anim: fa }]) + '<g>' + fa + '<path d="M120,151 C152,150 178,134 180,108 C182,88 170,76 176,60" stroke="#f4c08a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>' +
    zgCsillag(166, 128, 3.4) + zgCsillag(176, 98, 3) + zgCsillag(172, 74, 2.6) + '<circle class="zg-ragyog" cx="192" cy="52" r="10" fill="url(#kf-mokfeny)"/>' + zgCsillag(192, 52, 4, '#fffbe0') + '</g>';
  var test = "M70,140 C64,116 74,92 100,90 C126,92 136,116 130,140 C128,151 72,151 70,140 Z", lab = "M78,151 C76,143 94,141 96,150 Z";
  var karB = "M78,102 C68,110 68,124 76,130 C82,128 84,116 86,108 Z", karJ = zgTukor(karB), ja = '';
  if (poz === "integet") { karJ = "M120,104 C134,98 148,88 150,76 C151,69 144,66 140,70 C134,80 124,92 114,104 Z"; ja = zgForg(-10, 10, 118, 104, .7); }
  if (poz === "korte") { karB = "M78,102 C70,110 76,122 92,122 C96,118 92,112 86,108 Z"; karJ = zgTukor(karB); }
  o += zgOssze(KF_MOK, [{ d: lab, vonal: "M84,150 l.6,-3 M89,150 l.6,-3" }, { d: zgTukor(lab), vonal: "M116,150 l-.6,-3 M111,150 l-.6,-3" }, { d: test }]);
  o += '<path d="M84,138 C80,122 88,106 100,106 C112,106 120,122 116,138 C114,146 86,146 84,138 Z" fill="' + KF_MOK.has + '"/>';
  if (poz === "korte") o += kfKorte(100, 124, .9, 1, false);
  o += zgOssze(KF_MOK, [{ d: karB }, { d: karJ, anim: ja }]);
  o += kfLevel(84, 94, -20, '#e8603a') + kfLevel(100, 98, 10, '#f4a03a') + kfLevel(112, 92, 40, '#d84a3a');
  o += kfMokFulek(poz === "integet") + kfMokArc();
  return o + '</g>';
}

/* ── a fő ág és a körték helye (a nappali szoba koordinátáiban; az éjszakai szoba tükrözve: kfX) ── */
var KF_KS = 1.6;   /* a körték mérete */
function kfBy(xo) { var t = Math.max(0, Math.min(1, (xo - 240) / 770)); return 196 - t * 56 - Math.sin(Math.PI * t) * 14; }   /* a fő ág magassága x-nél */
function kfX(ej, xo) { return ej ? 1200 - xo : xo; }
function kfKortePt(ej, i) { var xo = 300 + i * 73.3; return [kfX(ej, xo), kfBy(xo) + 35]; }
/* Pirka helye: n = 0 → az ág törzs felőli vége; különben az n-edik (utolsó világító) körte mellett */
function kfPirkaHely(ej, n) { var xo = n === 0 ? 250 : 300 + (n - 1) * 73.3 + 40; return [kfX(ej, xo), kfBy(xo) - 6]; }

/* ── a 8 holmi, mindegyik 5 darab (100×100-as keret, talaj y=92) ── */
var KF_VK = 'stroke-width="2" stroke-linejoin="round"';
function kfBk(s) { return s.replace(/bk-elmos/g, 'zg-elmos').replace(/bk-ragyog/g, 'zg-ragyog').replace(/bk-lebeg/g, 'zg-lebeg'); }   /* a Bokros kert holmijai a saját szűrőjükkel/animációjukkal */
function kfPost(x, d) { return '<path d="M' + x + ',92 C' + (x - 2 * d) + ',70 ' + (x + 2 * d) + ',50 ' + x + ',32 M' + x + ',52 l' + (-8 * d) + ',-10 M' + x + ',44 l' + (9 * d) + ',-9" stroke="#7a5a3a" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M' + (x - 8) + ',92 h16" stroke="#5a4028" stroke-width="3" stroke-linecap="round"/>'; }
function kfRail(x) { return 34 + 18 * Math.sin(Math.PI * (x - 14) / 72); }      /* a függőhíd kézfogó kötele */
function kfPlank(x) { return 56 + 20 * Math.sin(Math.PI * (x - 14) / 72); }     /* a függőhíd deszkasora */
var KF_HID_X = [24, 34, 44, 54, 64, 76];
function kfAcorn(x, y) { return '<path d="M' + x + ',' + y + ' V' + (y + 4) + '" stroke="#5a8a3a" stroke-width="1.4"/><ellipse cx="' + x + '" cy="' + (y + 13) + '" rx="5" ry="7" fill="#f8c860" stroke="#8a5a2a" stroke-width="1.2"/><path d="M' + (x - 6) + ',' + (y + 9) + ' Q' + x + ',' + (y + 2) + ' ' + (x + 6) + ',' + (y + 9) + ' Z" fill="#8a5a2a"/>'; }
function kfAcornY(x) { return 34 + 17 * Math.sin(Math.PI * (x - 12) / 76); }
var KF_ACORN_X = [24, 37, 50, 63, 76];
var KF_HOLMI = [
 {n: "Odú-ajtó", d: [
  '<path d="M26,92 C24,70 26,50 30,36 L70,36 C74,50 76,70 74,92 Z" fill="#9a724a" stroke="#5a3a1a" stroke-width="2" stroke-linejoin="round"/><path d="M36,88 V42 M62,88 V42" stroke="#7a5230" stroke-width="1.5" opacity=".6"/>',
  '<ellipse cx="50" cy="64" rx="17" ry="22" fill="#c89a5a" stroke="#5a3a1a" stroke-width="2.4"/>',
  '<path d="M50,42 V86 M34,64 H66" stroke="#8a6030" stroke-width="1.4"/><path d="M30,36 C40,30 60,30 70,36" stroke="#7a5a3a" stroke-width="5" fill="none" stroke-linecap="round"/>',
  '<circle cx="60" cy="66" r="2.8" fill="#f4d060" stroke="#8a6a20" stroke-width="1"/><path d="M32,90 H68" stroke="#6a4a2a" stroke-width="3" stroke-linecap="round"/>',
  kfKorte(50, 22, .55, 1, false)]},
 {n: "Függőhíd", d: [
  '<rect x="9" y="30" width="9" height="62" rx="3" fill="#8e6440" stroke="#5a3e26" stroke-width="1.8"/><rect x="82" y="30" width="9" height="62" rx="3" fill="#8e6440" stroke="#5a3e26" stroke-width="1.8"/><path d="M6,92 h15 M79,92 h15" stroke="#5a4028" stroke-width="3" stroke-linecap="round"/>',
  '<path d="M14,34 C34,58 66,58 86,34" stroke="#8a6a3a" stroke-width="2.6" fill="none"/>',
  '<path d="M14,56 C34,83 66,83 86,56" stroke="#8a6a3a" stroke-width="2" fill="none"/>' + KF_HID_X.map(function (x) { return '<rect x="' + (x - 5) + '" y="' + (kfPlank(x) - 2) + '" width="10" height="5" rx="1" fill="#c89a5a" stroke="#6a4a2a" stroke-width="1"/>'; }).join(''),
  KF_HID_X.map(function (x) { return '<path d="M' + x + ',' + kfRail(x).toFixed(1) + ' V' + (kfPlank(x) - 2).toFixed(1) + '" stroke="#8a6a3a" stroke-width="1.4"/>'; }).join(''),
  '<circle cx="14" cy="28" r="4" fill="#f5a0b8"/><circle cx="86" cy="28" r="4" fill="#f5a0b8"/><circle cx="14" cy="28" r="1.4" fill="#f8e070"/><circle cx="86" cy="28" r="1.4" fill="#f8e070"/>' +
   [30, 44, 58, 72].map(function (x, i) { return '<ellipse cx="' + x + '" cy="' + (kfRail(x) - 2).toFixed(1) + '" rx="4.5" ry="2.6" fill="' + ['#7fb87a', '#e8d870'][i % 2] + '" stroke="#4f8558" stroke-width="1"/>'; }).join('')]},
 {n: "Makk-lámpafüzér", d: [
  kfPost(12, 1),
  kfPost(88, -1),
  '<path d="M12,34 C32,62 68,62 88,34" stroke="#5a8a3a" stroke-width="2.4" fill="none"/><path d="M30,48 q3,-5 7,-1 M60,52 q4,-5 8,-1" fill="#7fb87a" stroke="#4f8558" stroke-width="1"/>',
  KF_ACORN_X.map(function (x) { return kfAcorn(x, kfAcornY(x)); }).join(''),
  KF_ACORN_X.map(function (x) { return zgFenyfolt(x, kfAcornY(x) + 14, 9, '#ffe9a0', .6); }).join('')]},
 {n: "Levélcsúszda", d: [
  '<path d="M12,92 V16 M26,92 V16" stroke="#8e6440" stroke-width="4.5" stroke-linecap="round"/>',
  '<path d="M12,30 H26 M12,46 H26 M12,62 H26 M12,78 H26" stroke="#b98a5c" stroke-width="3" stroke-linecap="round"/><path d="M6,18 H34" stroke="#6e4a2e" stroke-width="5" stroke-linecap="round"/>',
  '<path d="M26,22 C42,30 54,66 92,84" stroke="#c8602a" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M26,22 C42,30 54,66 92,84" stroke="#f4a03a" stroke-width="6" fill="none" stroke-linecap="round"/>',
  '<path d="M50,54 V92 M44,92 h12" stroke="#7a5a3a" stroke-width="4" stroke-linecap="round"/>',
  kfLevel(20, 12, -30, '#e8603a') + kfLevel(84, 80, 20, '#d84a3a') + kfLevel(60, 62, -10, '#f4a03a') + kfLevel(34, 88, 25, '#e8603a')]},
 /* variáltak */
 {n: "Levél-függőágy", d: [
  kfPost(12, 1),
  kfPost(88, -1),
  '<path d="M14,40 C28,78 72,78 86,40 L82,42 C70,64 30,64 18,42 Z" fill="#7fb87a" stroke="#4f8558" stroke-width="2" stroke-linejoin="round"/>',
  [[26, 58, -40], [38, 66, -15], [50, 67, 0], [62, 66, 15], [74, 58, 40]].map(function (p, i) { return kfLevel(p[0], p[1], p[2], ['#e0a850', '#8ac070'][i % 2]); }).join('') + '<path d="M14,40 L12,34 M86,40 L88,34" stroke="#8a6a3a" stroke-width="2"/>',
  '<ellipse cx="58" cy="57" rx="9" ry="5" fill="#f4c870" stroke="#9a6a2a" stroke-width="1.4" transform="rotate(-12 58 57)"/><circle cx="36" cy="58" r="3.4" fill="#f5a0b8"/><circle cx="36" cy="58" r="1.2" fill="#f8e070"/>' + zgCsillag(70, 42, 3)]},
 {n: "Ágpad", d: [BK_HOLMI[4].d[0], BK_HOLMI[4].d[1],
  '<path d="M20,62 C16,48 20,38 30,32 M50,62 C48,46 52,36 50,28 M80,62 C84,48 80,38 70,32" stroke="#7a5a3a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M16,36 C32,22 68,22 84,36" stroke="#8e6440" stroke-width="6" fill="none" stroke-linecap="round"/>',
  kfBk(BK_HOLMI[4].d[3]), kfBk(BK_HOLMI[4].d[4])]},
 {n: "Makkcsésze-itató", d: [kfBk(BK_HOLMI[3].d[0]), kfBk(BK_HOLMI[3].d[1]),
  '<path d="M20,50 C24,76 76,76 80,50 Z" fill="#9a6a3a" stroke="#5a3a1a" ' + KF_VK + '/><path d="M28,58 q4,5 8,0 M40,63 q4,5 8,0 M52,63 q4,5 8,0 M64,58 q4,5 8,0 M34,69 q4,4 8,0 M58,69 q4,4 8,0" stroke="#6a4420" stroke-width="1.5" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="50" rx="31" ry="5.5" fill="#b88a5a" stroke="#5a3a1a" stroke-width="2"/>',
  kfBk(BK_HOLMI[3].d[3]), kfBk(BK_HOLMI[3].d[4])]},
 {n: "Ágtündérház", d: [kfBk(BK_HOLMI[5].d[0]) + '<path d="M8,91 C30,86 70,86 92,91" stroke="#7a5a3a" stroke-width="6" fill="none" stroke-linecap="round"/>',
  kfBk(BK_HOLMI[5].d[1]), kfBk(BK_HOLMI[5].d[2]), kfBk(BK_HOLMI[5].d[3]),
  kfBk(BK_HOLMI[5].d[4]) + kfKorte(50, 62, .5, 1, false)]}
];

/* ── a futó korona állapota ── */
var KF = null;   /* { n: hány körte világít, pp: Pirka helye [x, y], vege } */
/* az n-edik állapot körtéi: 0…n−1 világít, az n-edik halványan dereng, a többi nem látszik; a két legújabb a #kf-korte-uj csoportban */
function kfKorteSVG(H, n, uj) {
  var o = '', ujo = '', i, p, k;
  for (i = 0; i < 10; i++) {
    p = kfKortePt(H.ej, i);
    if (i < n) k = kfKorte(p[0], p[1], KF_KS, 1, H.ej, i);
    else if (i === n) k = '<g class="zg-ragyog" opacity=".35">' + kfKorte(p[0], p[1], KF_KS, 0, H.ej) + '</g>';
    else k = '';
    if (i < n && i >= n - 2) ujo += k; else o += k;
  }
  return o + (n > 0 ? '<g id="kf-korte-uj"' + (uj ? ' class="bl-be"' : '') + '>' + ujo + '</g>' : '');
}
/* a korona fényei a pálya végén (a cél-rétegben előre beírva, rejtve) */
/* nagy, lágy fényfolt: kifelé halványuló sugaras átmenet (a zgFenyfolt 3 px-es elmosása a nagy foltoknál éles korongot hagyott) */
function kfFolt(x, y, r, c, o) { var id = "kf-fg-" + c.replace("#", ""); return '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + c + '"/><stop offset=".45" stop-color="' + c + '" stop-opacity=".6"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient><circle class="zg-ragyog" cx="' + x + '" cy="' + y + '" r="' + Math.round(r * 1.4) + '" fill="url(#' + id + ')" opacity="' + (o || .6) + '"/>'; }
var KF_GLOW = [[180, 110, 80], [400, 60, 90], [640, 70, 100], [860, 60, 90], [1040, 120, 80], [300, 250, 70], [600, 210, 80], [900, 240, 70], [130, 240, 60], [1100, 250, 60]];
function kfCelSVG(H) {
  KF = { n: -1, vege: false, pp: kfPirkaHely(H.ej, 0) };
  return '<g id="kf-cel" pointer-events="none"><g id="kf-glow" style="display:none">' +
    KF_GLOW.map(function (g) { return kfFolt(g[0], g[1], g[2], H.ej ? '#bfe0ff' : '#fff0a0', .55); }).join('') +
    '</g><g id="kf-korte"></g><g id="kf-csucs-h"></g></g>';
}
function kfPirkaTesz(e, b) { if (e) e.setAttribute("transform", "translate(" + b[0].toFixed(1) + "," + b[1].toFixed(1) + ")"); if (KF) KF.pp = b; }
/* 0 … 1: a letett darabokkal gyúlnak a körték (állomásonként kettő), Pirka az utolsó világító mellé ül */
function kfCelAllit(H, f) {
  var g = blEl("kf-korte"); if (!g || !KF) return;
  var n = 2 * Math.round(Math.max(0, Math.min(1, f)) * 5);
  if (n === KF.n && g.firstChild) return;
  var elso = KF.n < 0, uj = !elso && n > KF.n, a = KF.pp, e = blEl("kf-pirka"), b = kfPirkaHely(H.ej, n);
  KF.n = n; g.innerHTML = kfKorteSVG(H, n, uj);
  if (!e) { KF.pp = b; return; }
  if (uj && !blGyors() && !nyugiMod()) { KF.pp = b; zgSzalad(e, a, b, 900); }   /* Pirka odaszalad az új körtéhez */
  else kfPirkaTesz(e, b);
}
function kfRossz() { zgRezzen(KF && KF.n > 0 ? "kf-korte-uj" : "kf-pirka-b"); }
/* Pirka pózt vált (a belső rétegen: a külső a helye, az első gyereke a tükör) */
function kfPoz(poz) { var b = blEl("kf-pirka-b"); if (b) b.innerHTML = kfMokus(0, 0, KF_PS, poz); }
/* a felső réteg: Pirka + a lüktető karika (hová koppints) */
function kfFelsoSVG(H) {
  var p = kfPirkaHely(H.ej, 0);
  return zgFelsoSVG('<g id="kf-pirka" transform="translate(' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ')"><g><g id="kf-pirka-b">' + kfMokus(0, 0, KF_PS, "all") + '</g></g></g>' +
    '<circle id="kf-lukt" class="zg-lukt" cx="0" cy="0" r="58" fill="none" stroke="#fff4c8" stroke-width="5" style="display:none"/>');
}
/* A PÁLYA ELEJÉN (H.bevezet): Pirka integet, felirat; olvasható idő vagy koppintás után tovább */
function kfBevezet(H, k) {
  kfPoz("integet");
  zgMondOlvas("Gyújtsuk meg Pirkával a körtéket!", 3200, function () { kfPoz("all"); k(); });
}
/* PÁLYA VÉGE (a lefekvés elején): mind a 10 körte világít */
function kfVege(H) {
  if (!KF) KF = { n: 10, pp: kfPirkaHely(H.ej, 10) };
  KF.vege = true; KF.n = 10;
  var g = blEl("kf-korte"); if (g) { g.innerHTML = kfKorteSVG(H, 10, false); g.classList.add("bl-be"); }
  kfPirkaTesz(blEl("kf-pirka"), kfPirkaHely(H.ej, 10));
  hangCsilla();
}
/* egy körte villan egyet, amikor Pirka elhalad mellette */
function kfVillan(i) {
  var h = blEl("kf-hal-" + i); if (!h) return;
  h.setAttribute("r", "38");
  setTimeout(function () { if (h.isConnected) h.setAttribute("r", "20"); }, 320);
}
/* a nagy arany csúcs-körte kiakad a korona tetejére, felragyog az egész korona; felirat → koppintás / 1600 ms → k */
function kfCsucs(H, k) {
  kfPoz("all");
  var h = blEl("kf-csucs-h");
  if (h) h.innerHTML = '<g id="kf-csucs" class="bl-be"><path d="M585,0 V38" stroke="#5a4028" stroke-width="3"/>' + kfKorte(585, 112, 3, 1, H.ej) + '</g>';
  var gl = blEl("kf-glow"); if (gl) { gl.style.display = ""; gl.classList.add("bl-be"); }
  hangCsilla();
  zgMondOlvas("Ragyog a korona!", 1600, k);
}
/* Pirka körtével a kezében végigszalad az ágon körtétől körtéig, aztán a csúcs-körte */
function kfFutas(H, k) {
  var e = blEl("kf-pirka"), top = [kfX(H.ej, 600), kfBy(600) - 6];
  kfPoz("korte");
  if (blGyors() || nyugiMod() || !e) { kfPirkaTesz(e, top); kfCsucs(H, k); return; }
  var seq = [], i;
  for (i = 8; i >= 0; i--) seq.push({ p: kfPirkaHely(H.ej, i + 1), i: i });
  seq.push({ p: top, i: -1 });
  var cur = KF && KF.pp ? KF.pp : kfPirkaHely(H.ej, 10);
  kfVillan(9);
  var lep = function (j) {
    if (!e.isConnected) return;
    if (j >= seq.length) { kfCsucs(H, k); return; }
    var q = seq[j]; if (q.i >= 0) kfVillan(q.i);
    zgSzalad(e, cur, q.p, 220, function () { cur = q.p; if (KF) KF.pp = q.p; lep(j + 1); });
  };
  lep(0);
}
/* a lefekvés után, az új holmi megmaradása ELŐTT (H.vegeVar): „Koppints Pirkára!” → végigszalad → ragyog a korona → k */
function kfVegeVar(H, k) {
  if (!blEl("kf-pirka")) { k(); return; }
  var lu = blEl("kf-lukt"), pp = KF && KF.pp ? KF.pp : kfPirkaHely(H.ej, 10), hol = [pp[0], pp[1] - 30];
  if (lu) { lu.setAttribute("cx", hol[0].toFixed(0)); lu.setAttribute("cy", hol[1].toFixed(0)); lu.style.display = ""; }
  zgFelirat("Koppints Pirkára!"); mondd("Koppints Pirkára!");
  zgVarKopp(function (e) { return zgKozel(e, hol, 80); }, function () {
    if (lu) lu.style.display = "none";
    zgFelirat(null);
    kfFutas(H, k);
  }, function () { zgRezzen("kf-pirka-b"); }, true);
}

function kfSzoba(o) {
  return zgSzoba(o, { cel: kfCelSVG, celAllit: kfCelAllit, vege: kfVege, vegeVar: kfVegeVar, rossz: function () { kfRossz(); }, felso: function (H) { return kfFelsoSVG(H); }, bevezet: kfBevezet });
}

/* ═════ a hátterek ═════ */
var KORTE_DEFS = '<defs>' + zgEg("kf-eg-nap", "#e8f4b0", "#a4cc72") + zgEg("kf-eg-este", "#4a4a8c", "#b88aa8", "#f0b890") +
  zgEg("kf-eg-ej", "#0c1838", "#1c4650") + zgEg("kf-padlo", "#c8a86c", "#9a7a48") + zgEg("kf-padlo-ej", "#4a5a5c", "#2c3c44") +
  '<radialGradient id="kf-pofa" cx=".5" cy=".35" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="kf-mokfeny" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c0" stop-opacity=".95"/><stop offset="1" stop-color="#ffd870" stop-opacity="0"/></radialGradient></defs>';
/* a lombkupola: sok áttetsző, egymásba érő levélkör a felső kétharmadban. mod: 0 nappal · 1 este · 2 éjjel */
function kfLomb(mod) {
  var c = [['#7ab452', '#8cc45e', '#6aa848'], ['#3c6a4a', '#2e5a42', '#46725a'], ['#1c4650', '#225a5c', '#183c4a']][mod], s = '', i;
  for (i = 0; i < 10; i++) s += '<circle cx="' + (i * 135) + '" cy="6" r="96" fill="' + c[i % 3] + '" opacity=".6"/>';
  for (i = 0; i < 30; i++) s += '<circle cx="' + (((i * 137) % 1240) - 20) + '" cy="' + (10 + (i * 71) % 240) + '" r="' + (56 + (i % 4) * 14) + '" fill="' + c[i % 3] + '" opacity=".55"/>';
  for (i = 0; i < 18; i++) s += '<circle cx="' + (((i * 211) % 1200) + 10) + '" cy="' + (30 + (i * 97) % 220) + '" r="' + (26 + (i % 3) * 8) + '" fill="' + (mod === 0 ? '#b4dc78' : mod === 1 ? '#5a8a60' : '#2e6a6a') + '" opacity=".35"/>';
  return '<clipPath id="kf-lomb-v"><rect width="1200" height="560"/></clipPath><g clip-path="url(#kf-lomb-v)">' + s + '</g>';   /* a kép fölötti üres sávba ne lógjon ki (ott a sötétítő réteg nem fedi: éles határ lett) */
}
/* a szerkezet: fészek-padló, törzs, ágak, fő ág, kapu. A nappali koordinátáiban; ej: tükrözve (a kapu jobbra, a törzs a 640-nél). */
function kfSzerk(ej) {
  var w = ej ? ['#6a5e78', '#3e3650', '#8a7e9e'] : ['#8a6a46', '#4e3622', '#b8966a'], moha = ej ? '#3c6a62' : '#9cc070', s = '', i, x;
  /* a fészek-padló */
  var pd = "M0,356 C150,326 360,320 600,324 C860,320 1060,328 1200,354";
  s += '<path d="' + pd + ' V560 H0 Z" fill="url(#' + (ej ? 'kf-padlo-ej' : 'kf-padlo') + ')"/><path d="' + pd + '" stroke="' + w[1] + '" stroke-width="14" fill="none" opacity=".8"/><path d="' + pd + '" stroke="' + w[0] + '" stroke-width="8" fill="none"/>';
  [390, 430, 470, 510, 546].forEach(function (y, r) { for (x = -40 + (r % 2) * 70; x < 1200; x += 150) s += '<path d="M' + x + ',' + y + ' q50,-12 100,0" stroke="' + w[0] + '" stroke-width="5" fill="none" stroke-linecap="round" opacity=".5"/>'; });
  [[120, 420, 60, 14], [1060, 450, 70, 16], [300, 520, 80, 16], [880, 524, 70, 14], [600, 544, 90, 12], [40, 480, 50, 12]].forEach(function (p) { s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + p[3] + '" fill="' + moha + '" opacity=".7"/>'; });
  /* a szélén kisebb ágak futnak ki */
  s += '<path d="M1200,356 C1140,334 1100,296 1076,236" stroke="' + w[1] + '" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M1200,356 C1140,334 1100,296 1076,236" stroke="' + w[0] + '" stroke-width="13" fill="none" stroke-linecap="round"/>';
  /* a törzs a padlóból, és a két korona-ág */
  s += '<path d="M548,170 C520,110 480,84 430,56 M574,170 C610,110 660,92 720,58" stroke="' + w[1] + '" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M548,170 C520,110 480,84 430,56 M574,170 C610,110 660,92 720,58" stroke="' + w[0] + '" stroke-width="13" fill="none" stroke-linecap="round"/>';
  s += '<path d="M500,358 C516,330 520,260 524,160 L598,160 C602,260 604,330 622,358 Z" fill="' + w[0] + '" stroke="' + w[1] + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M540,340 C542,280 540,220 542,170 M566,340 C568,270 566,210 568,170 M588,330 C590,270 588,220 586,170" stroke="' + w[1] + '" stroke-width="2" fill="none" opacity=".35"/>' +
    '<path d="M552,340 C554,280 552,210 554,170" stroke="' + w[2] + '" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/><ellipse cx="561" cy="354" rx="74" ry="10" fill="' + moha + '" opacity=".8"/>';
  /* a fő ág (körtéi ezen lógnak): a kfBy görbe mentén */
  var d = '';
  for (x = 215; x <= 1035; x += 30) d += (d ? 'L' : 'M') + x + ',' + kfBy(x).toFixed(1) + ' ';
  s += '<path d="' + d + '" stroke="' + w[1] + '" stroke-width="27" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + w[0] + '" stroke-width="21" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="' + d + '" stroke="' + w[2] + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 -5)" opacity=".6"/>';
  /* a kapu balra: lomb-ív, kint a világos utca; alatta ág-lépcső vezet lefelé */
  s += '<path d="M70,396 C48,300 100,224 160,224 C210,224 236,290 226,396 Z" fill="' + (ej ? '#ffe9a8' : '#f4f0c0') + '" opacity=".85"/>' + kfFolt(150, 330, 46, ej ? '#fff0b0' : '#ffffff', .5) +
    '<path d="M70,398 C46,300 100,218 160,218 C214,218 240,290 228,398" stroke="#3f7a42" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M70,398 C46,300 100,218 160,218 C214,218 240,290 228,398" stroke="#6aa85a" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>' +
    [[62, 340, '#f5a0b8'], [86, 262, '#fff'], [138, 222, '#f8e070'], [200, 240, '#f5a0b8'], [232, 330, '#fff']].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + p[2] + '" stroke="#3f7a42" stroke-width="1.2"/>'; }).join('') +
    [[90, 398, 200], [60, 416, 170], [30, 434, 140]].map(function (p) { return '<rect x="' + (p[0] - 50) + '" y="' + p[1] + '" width="' + (p[2] - p[0] + 50) + '" height="12" rx="6" fill="' + w[0] + '" stroke="' + w[1] + '" stroke-width="2"/>'; }).join('');
  return s;
}
function kfHatter(v) {
  var este = v && v.ns === "este", s = ZG_CSS + ZG_DEFS + KORTE_DEFS;
  s += '<rect width="1200" height="560" fill="url(#' + (este ? "kf-eg-este" : "kf-eg-nap") + ')"/>';
  s += este ? zgCsillagok(40, 0, 1200, 0, 200, 11) : kfFolt(600, 20, 130, '#fff8c8', .8);
  s += kfLomb(este ? 1 : 0);
  /* az átszűrődő fényfoltok */
  [[160, 130], [420, 70], [760, 110], [1040, 160], [300, 260], [900, 270], [640, 150]].forEach(function (p) { s += kfFolt(p[0], p[1], 34, este ? '#ffb888' : '#fffbd8', este ? .4 : .6); });
  s += kfSzerk(false) + kfAgy(640, 470, false);
  s += zgSzentjanos(este ? [[180, 260], [420, 230], [820, 230], [1040, 280], [300, 470], [900, 500]] : [[200, 230], [520, 210], [860, 240], [380, 480], [980, 500]], este ? "#f8ffb0" : "#fff6a8");
  return s;
}
/* a Holdkorona (éjjel): mélykék-zöld lomb, holdfény, csillagok; a kapu jobbra (tükrözve) */
function kfEjHatter(v) {
  var s = ZG_CSS + ZG_DEFS + KORTE_DEFS;
  s += '<rect width="1200" height="560" fill="url(#kf-eg-ej)"/>' + zgCsillagok(70, 0, 1200, 0, 260, 3);
  s += kfFolt(240, 90, 90, '#e8f0ff', .45) + '<circle cx="240" cy="90" r="38" fill="#f4f6ff"/>';
  s += kfLomb(2);
  [[420, 80], [760, 100], [1000, 150], [330, 250], [880, 270], [600, 170]].forEach(function (p) { s += kfFolt(p[0], p[1], 30, '#bfd8ff', .35); });
  s += '<g transform="translate(1200 0) scale(-1 1)">' + kfSzerk(true) + '</g>' + kfAgy(480, 470, true);
  s += zgSzentjanos([[110, 300], [300, 250], [520, 290], [700, 240], [880, 300], [240, 480], [900, 520], [1120, 450]], "#c8ff9a");
  return s;
}

/* a 8 holmi helye a nappali koronában: hátul (y≈352) Odú-ajtó · Függőhíd · Makk-füzér · Levélcsúszda, elöl (y≈488) a többi */
var KF_NAP_T = [
  zgHolmiTargy(KF_HOLMI, 0, 330, 352, [440, 392], [[0, 0, 1.1]]),
  zgHolmiTargy(KF_HOLMI, 1, 440, 352, [330, 392], [[0, 0, 1.1]]),
  zgHolmiTargy(KF_HOLMI, 2, 790, 352, [900, 392], [[0, 0, 1.15]]),
  zgHolmiTargy(KF_HOLMI, 3, 930, 352, [830, 392], [[0, 0, 1.15]]),
  zgHolmiTargy(KF_HOLMI, 4, 270, 488, [380, 394], [[0, 0, 1.2]]),
  zgHolmiTargy(KF_HOLMI, 5, 430, 488, [320, 394], [[0, 0, 1.1]]),
  zgHolmiTargy(KF_HOLMI, 6, 880, 488, [990, 392], [[0, 0, 1.2]]),
  zgHolmiTargy(KF_HOLMI, 7, 1050, 488, [940, 394], [[0, 0, 1.1]])
];
/* a Holdkoronában ugyanaz a 8 holmi más színben, méretben, helyen, tükörben; 1–2 holmi több példányban */
var KF_EJ_T = [
  zgHolmiTargy(KF_HOLMI, 0, 200, 358, [310, 392], [[-34, 4, .6], [0, 0, .8], [36, 6, .55]], "zg-kek"),   /* három kis odú-ajtó, kékes */
  zgHolmiTargy(KF_HOLMI, 1, 250, 490, [360, 394], [[0, 0, 1.2, 1]], "zg-csill"),                          /* tükrözött, csillagfényű függőhíd */
  zgHolmiTargy(KF_HOLMI, 2, 800, 354, [910, 392], [[-30, 0, .75], [34, 6, .7, 1]], "zg-viola"),         /* két kisebb makk-füzér */
  zgHolmiTargy(KF_HOLMI, 3, 700, 490, [800, 394], [[0, 0, 1, 1]], "zg-kek"),                              /* tükrözött, kék levélcsúszda */
  zgHolmiTargy(KF_HOLMI, 4, 340, 356, [450, 392], [[0, 0, 1.1]], "zg-ezust"),                             /* ezüst levél-függőágy */
  zgHolmiTargy(KF_HOLMI, 5, 930, 354, [830, 392], [[0, 0, .9, 1]], "zg-csill"),                           /* kisebb, tükrözött ágpad */
  zgHolmiTargy(KF_HOLMI, 6, 880, 490, [990, 394], [[0, 0, 1.25]], "zg-viola"),                            /* nagy, lila makkcsésze */
  zgHolmiTargy(KF_HOLMI, 7, 1060, 490, [950, 394], [[0, 0, 1]], "zg-ezust")                               /* ezüst ágtündérház */
];

BELSO.kortefa = kfSzoba({
  nev: "Körtefa korona",
  fal: "#a8c070", padlo: "#b89a62",
  hideg: ["#2a3a30", 0.2], meleg: ["#ffcf80", 0.1],   /* a korona a körtékkel aranylóbb lesz (folyamatos) */
  hatter: kfHatter,
  ajto: [178, 392], kint: [80, 384],   /* a lomb-ívből jön; a hosszú úton arra ki, az utcára */
  lampa: [600, 240], feny: { x: 600, y: 250, r: 320, sk: 0.25 },
  fekhely: { x: 640, y: 468 },
  darabTargyak: KF_NAP_T,
  /* a 8. holmi után a törzsben kinyílik egy nagy odú: benne holdfény és csillagok */
  ajto2: { x: 560, y: 296, felirat: "Kinyílt a nagy odú!", rajz: function () {
    return kfFolt(560, 296, 60, '#c8d4ff', .45) +
      '<ellipse cx="560" cy="296" rx="32" ry="48" fill="url(#kf-eg-ej)" stroke="#4e3622" stroke-width="6"/>' + zgCsillagok(7, 540, 580, 262, 330, 5) +
      '<path d="M570,268 a9,9 0 1 0 6,12 a7,7 0 1 1 -6,-12 z" fill="#fff6d0"/>' +
      '<path d="M540,344 L506,376 L614,376 L580,344 Z" fill="#c8d4ff" opacity=".22"/>'; } },
  szobak: [kfSzoba({
    nev: "Holdkorona",
    fal: "#1c3a4a", padlo: "#2e4a4a",
    hideg: ["#0e1430", 0.25], meleg: ["#ffb070", 0.08],
    hatter: kfEjHatter,
    ajto: [1030, 392], kint: [1104, 380],   /* a visszakapu jobbra: lomb-ív, mögötte a nappali korona fénye */
    lampa: [600, 240], feny: { x: 600, y: 250, r: 320, sk: 0.25 },
    ej: true,
    fekhely: { x: 480, y: 468 },
    darabTargyak: KF_EJ_T
  })]
});
blSzobak("kortefa");
