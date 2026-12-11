/* ═════════════════ 🍄 A HÁZ BELSEJE: a pálya képe a ház belsejében (16a, Matekos\allomasok-16a-tervlap.html) ═════════════════
   A kanyargós ösvény helyett (osveny.js): a pálya a ház szobájában játszódik. Csak a MOSTANI tárgy szaggatott körvonala és
   4 szentjánosbogár-hely látszik; a kész tárgyak a szobában maradnak (a megszerzett nő, a hátralévő sehogy nem látszik).
   A cél EGY tárgy az elejétől: a gomba-lámpa, ami minden letett tárgytól fényesebb; az utolsó (fekhely) után teljesen ég,
   az unikornis lefekszik, a kissárkány mellé gömbölyödik.
   Kapcsoló: a pályán `belso: "kisgomba"` (constants.js). A pálya-motor (engine-logic.js) ágazik el ide:
     belsoSVG (renderer.js jelenetSVG) · belsoIndul · belsoAllomasra · belsoBogar (jó válasz) · belsoKesz (állomás vége →
     „Tedd a helyére!”, egy koppintás vagy Enter → a helyére röppen) · belsoKerulo (hosszú út = EGY feladat: kimegy, lilás bogarat hoz) · belsoLefekves (pálya vége).
   A séta a közös osvenyMegy (osveny.js) — ugyanaz a járás, ugyanaz az OSV hely, a kölyök is ugyanúgy követ (leny-kiser.js).
   Új ház belseje = egy új sor a BELSO táblában (hatter + ajtó + lámpa-pont + cel() saját cél-rajz + 5 tárgy; opcionális: feny, hideg, meleg)
   + ablakok + 8 aprosagok (16a gyarapodó szoba + napszak, lent a közös motor).
   🌳 Darabos mód (`darabos: true` + `darabTargyak`, most az Öreg tölgy): végigjátszásonként EGY új tárgy épül állomásonként
   egy darabból, és az marad meg aprósághoz; a fekhely kész, a cél a csillagboltozat (lent: „ÖREG TÖLGY”, „DARABOS MÓD”).
   🍃 Szabadtéri ház (most a Bújócska-rét, a fájl végén): hatter(v) rajzolja az eget (nincs ablak), esoAlatt, celAllit(f) / vege()
   a saját cél-állapothoz, bogarRajz (nappal katica), keszlet (belépésenként más tárgyak, blKeszletValaszt). */
var BL_K = "#3b2f4a";
var BL_UNI = 0.85;   /* a szobában közelebbről látjuk, mint az ösvényen (0.62) */
function blKesz(c) { return 'fill="' + c + '" stroke="' + BL_K + '" stroke-width="3"'; }
/* egy tárgy rajza a saját középpontja körül; m: "korv" (szaggatott körvonal) | "kesz" | "lila" (hosszú úton hozta) */
function blAttr(m, c) {
  if (m === "korv") return 'fill="#fff6ea" fill-opacity=".35" stroke="#7a6a8a" stroke-width="3" stroke-dasharray="8 7"';
  return blKesz(m === "lila" ? "#cdb6ea" : c);
}
var BELSO = {
  kisgomba: {
    fal: "#fde6d8",
    hatter: function () {   /* a piros pöttyös kalap-kupola belülről, bordás mennyezet, krém fal, fapadló, kerek ajtó és ablak */
      var s = '<rect width="1200" height="560" fill="#fde6d8"/>' +
        '<path d="M0 260 Q600 -150 1200 260 L1200 0 L0 0Z" fill="#f0766a"/>';
      for (var i = 1; i < 12; i++) {   /* a kalap bordái a lámpa felől sugárban */
        var x = i * 100, dx = x - 600, y = 260 - 205 * (1 - Math.pow(dx / 600, 2));
        s += '<path d="M600 55 Q' + (600 + dx * .55).toFixed(0) + ' ' + ((55 + y) / 2).toFixed(0) + ' ' + x + ' ' + y.toFixed(0) + '" stroke="#f6d9c4" stroke-width="3" fill="none" opacity=".75"/>';
      }
      [[170, 70], [420, 24], [760, 30], [1030, 80], [290, 128], [900, 118]].forEach(function (p) {
        s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="26" ry="16" fill="#fffaf2" opacity=".9"/>'; });
      s += '<path d="M0 260 Q600 -150 1200 260" fill="none" stroke="' + BL_K + '" stroke-width="5"/>' +
        '<path d="M0 365 Q600 340 1200 365 L1200 560 L0 560Z" fill="#c99a6a"/>' +
        '<path d="M0 405 Q600 382 1200 405 M0 450 Q600 428 1200 450 M0 500 Q600 480 1200 500" stroke="#b5875a" stroke-width="3" fill="none"/>' +
        '<path d="M0 365 Q600 340 1200 365" stroke="' + BL_K + '" stroke-width="4" fill="none"/>' +
        '<g id="bl-ajto"><path d="M40 366 L40 230 Q95 170 150 230 L150 366Z" fill="#7a5ac0" stroke="' + BL_K + '" stroke-width="4"/>' +
        '<path d="M95 196 V366" stroke="#6648a8" stroke-width="3"/><circle cx="130" cy="300" r="6" fill="#f2c14e"/></g>' +
        '<circle cx="1080" cy="225" r="48" fill="#cdeaf7" stroke="#f59bb0" stroke-width="10"/>' +
        '<path d="M1046 252 q14 -34 30 -6 q12 -30 34 4 Z" fill="#a7d99a" opacity=".8"/>' +
        '<path d="M1080 177 V273 M1032 225 H1128" stroke="#f59bb0" stroke-width="5"/>';
      return s;
    },
    ajto: [180, 374],   /* bent, az ajtó előtt: itt áll az unikornis belépéskor */
    kint: [96, 364],    /* az ajtónyílás (hosszú út: itt megy ki és jön be) */
    lampa: [600, 172],
    cel: function () {   /* 2A: a ház saját cél-rajza — itt a gomba-lámpa (a fény/izzó id-k közösek: blFenyAllit) */
      var L = this.lampa;
      return '<line x1="' + L[0] + '" y1="55" x2="' + L[0] + '" y2="' + (L[1] - 46) + '" stroke="' + BL_K + '" stroke-width="3"/>' +
        '<g id="bl-lampa" transform="translate(' + L[0] + ',' + L[1] + ')"><path d="M-48 -8 Q0 -78 48 -8Z" fill="#f0766a" stroke="' + BL_K + '" stroke-width="3"/>' +
        '<circle cx="-16" cy="-30" r="6" fill="#fffaf2"/><circle cx="16" cy="-26" r="5" fill="#fffaf2"/><circle cx="0" cy="-48" r="4" fill="#fffaf2"/>' +
        '<ellipse id="bl-izzo" cx="0" cy="4" rx="26" ry="18" fill="#e4d2a6" stroke="' + BL_K + '" stroke-width="3"/></g>';
    },
    targyak: [
      { nev: "szőnyeg", x: 670, y: 374, rx: 170, ry: 30, all: [300, 372], rajz: function (m) {
        return '<ellipse rx="170" ry="30" ' + blAttr(m, "#f59bb0") + '/>' +
          ''; } },   /* a fehér szaggatott belső kör lekerült (producer, 11-28) */
      { nev: "kosár", x: 222, y: 340, rx: 60, ry: 40, all: [372, 376], rajz: function (m) {
        return '<path d="M-55 20 L-40 -30 H40 L55 20Z" ' + blAttr(m, "#e8b36a") + '/>' +
          (m === "korv" ? '' : '<path d="M-48 -4 H48 M-44 -18 H44" stroke="#c48f4a" stroke-width="3"/><circle cx="-15" cy="-38" r="14" fill="#f0766a" stroke="' + BL_K + '" stroke-width="2"/><circle cx="15" cy="-40" r="13" fill="#fcd24a" stroke="' + BL_K + '" stroke-width="2"/>'); } },
      { nev: "virágcserép", x: 930, y: 322, rx: 40, ry: 60, all: [770, 376], rajz: function (m) {
        return (m === "korv" ? '' : '<path d="M0 2 V-48" stroke="#5a9a4a" stroke-width="4"/><path d="M0 -20 q-18 -6 -22 -20 q16 0 22 14" fill="#a7d99a" stroke="' + BL_K + '" stroke-width="2"/><circle cx="0" cy="-58" r="14" fill="' + (m === "lila" ? "#d9c4f0" : "#f59bb0") + '" stroke="' + BL_K + '" stroke-width="2"/><circle cx="0" cy="-58" r="5" fill="#fcd24a"/>') +
          '<path d="M-30 40 L-22 0 H22 L30 40Z" ' + blAttr(m, "#c97a5a") + '/>'; } },
      { nev: "bögrés polc", x: 840, y: 180, rx: 90, ry: 34, all: [680, 376], rajz: function (m) {
        return (m === "korv" ? '' : '<path d="M-60 22 l10 22 M60 22 l-10 22" stroke="#a9805e" stroke-width="6" stroke-linecap="round"/>' +
          '<rect x="-62" y="-18" width="24" height="28" rx="5" fill="#c9a8e6" stroke="' + BL_K + '" stroke-width="2"/><rect x="-20" y="-14" width="22" height="24" rx="5" fill="#a7d99a" stroke="' + BL_K + '" stroke-width="2"/><rect x="20" y="-20" width="26" height="30" rx="5" fill="#f59bb0" stroke="' + BL_K + '" stroke-width="2"/>') +
          '<rect x="-80" y="10" width="160" height="12" rx="4" ' + blAttr(m, "#a9805e") + '/>'; } },
      { nev: "párnás fekhely", x: 432, y: 372, rx: 120, ry: 28, all: [660, 378], fekhely: true, rajz: function (m) {
        return '<ellipse rx="120" ry="30" ' + blAttr(m, "#c9a8e6") + '/>' +
          (m === "korv" ? '' : '<ellipse cx="0" cy="-6" rx="96" ry="18" fill="none" stroke="#fffaf2" stroke-width="3" opacity=".7"/><ellipse cx="-70" cy="-14" rx="36" ry="16" fill="#fffaf2" stroke="' + BL_K + '" stroke-width="2"/>'); } }
    ]
  },
  /* 🍄 a Nagy gombaház (oszkiv-20) — rajzterv: Matekos\allomasok-16a-nagy-gombahaz-rajzterv.html, 1. változat (1A 2A 3A 4A, 11-27):
     a cél a zsályazöld cserépkályha (a kinti kémény füstje bentről is értelmet kap); a láng és a fénykör nő,
     a szoba az elején hűvös, kékes, a végén meleg, mézszínű (hideg → meleg réteg). */
  nagygomba: {
    fal: "#fff4e0", padlo: "#dcb27a",
    hideg: ["#8aa6c8", 0.22],   /* [szín, kezdő átlátszatlanság] — 0-ra fogy */
    meleg: ["#ffc870", 0.20],   /* 0-ról nő a végére */
    hatter: function () {   /* a kalap alja (lemezek), vanília tönk-fal, mézszínű padló, magas deszkaajtó, két kerek ablak */
      var s = '<rect width="1200" height="560" fill="#fff4e0"/>';
      for (var i = 0; i < 14; i++) { var x = 40 + i * 86; s += '<path d="M' + x + ' 250 Q' + (x + 8) + ' 310 ' + (x - 4) + ' 362" stroke="#f1dfbc" stroke-width="3" fill="none"/>'; }
      s += '<path d="M0 266 Q600 -170 1200 266 L1200 0 L0 0Z" fill="#f6d9c4"/>';
      for (var g = 0; g <= 26; g++) {
        var x2 = g / 26 * 1200, dx = x2 - 600, y2 = 262 - 218 * (1 - Math.pow(dx / 600, 2));
        s += '<path d="M600 34 Q' + (600 + dx * .5).toFixed(0) + ' ' + ((34 + y2) / 2 - 6).toFixed(0) + ' ' + x2.toFixed(0) + ' ' + y2.toFixed(0) + '" stroke="#d9a890" stroke-width="2.4" fill="none" opacity=".8"/>';
      }
      return s + '<circle cx="600" cy="34" r="26" fill="#f1dfbc" stroke="' + BL_K + '" stroke-width="3"/>' +
        '<path d="M0 266 Q600 -170 1200 266" fill="none" stroke="#d9555f" stroke-width="16"/>' +
        '<path d="M0 274 Q600 -162 1200 274" fill="none" stroke="' + BL_K + '" stroke-width="4"/>' +
        '<path d="M0 364 Q600 342 1200 364 L1200 560 L0 560Z" fill="#dcb27a"/>' +
        '<path d="M0 404 Q600 384 1200 404 M0 450 Q600 430 1200 450 M0 500 Q600 482 1200 500" stroke="#c4955c" stroke-width="3" fill="none"/>' +
        '<path d="M0 364 Q600 342 1200 364" stroke="' + BL_K + '" stroke-width="4" fill="none"/>' +
        '<g id="bl-ajto"><path d="M34 368 L34 214 Q100 150 166 214 L166 368Z" fill="#a8764f" stroke="' + BL_K + '" stroke-width="4"/>' +
        '<path d="M67 196 V368 M100 182 V368 M133 196 V368" stroke="#8a5a3a" stroke-width="3"/><circle cx="146" cy="296" r="6" fill="#f2c14e" stroke="' + BL_K + '" stroke-width="1.5"/></g>' +
        blAblak(330, 206, 40) + blAblak(1080, 204, 52);
    },
    ajto: [196, 376],
    kint: [100, 366],
    lampa: [600, 318],   /* a tűztér szája: innen röppennek ki a bogarak */
    feny: { x: 600, y: 302, r: 370, sk: 0.19 },
    cel: function () {   /* a cserépkályha; a láng (#bl-lang) a letett tárgyakkal nő (blFenyAllit) */
      var x = 600, y = 362, s = '<rect x="' + (x - 22) + '" y="40" width="44" height="' + (y - 190) + '" fill="#8a6a52" stroke="' + BL_K + '" stroke-width="3"/>' +
        '<path d="M' + (x - 22) + ' 120 H' + (x + 22) + '" stroke="' + BL_K + '" stroke-width="2"/>' +
        '<path d="M' + (x - 70) + ' ' + y + ' V' + (y - 142) + ' Q' + x + ' ' + (y - 170) + ' ' + (x + 70) + ' ' + (y - 142) + ' V' + y + 'Z" fill="#a9d4b4" stroke="' + BL_K + '" stroke-width="4"/>';
      for (var r = 1; r < 5; r++) s += '<path d="M' + (x - 70) + ' ' + (y - r * 32) + ' H' + (x + 70) + '" stroke="#7fb593" stroke-width="2.5"/>';
      for (var r2 = 0; r2 < 5; r2++) { var o = r2 % 2 ? 0 : 23; for (var c = -46; c <= 46; c += 46) s += '<path d="M' + (x + c + o) + ' ' + (y - r2 * 32) + ' v-32" stroke="#7fb593" stroke-width="2"/>'; }
      return s + '<rect x="' + (x - 80) + '" y="' + (y - 158) + '" width="160" height="16" rx="6" fill="#8fc4a0" stroke="' + BL_K + '" stroke-width="3"/>' +
        '<path d="M' + (x - 36) + ' ' + (y - 8) + ' V' + (y - 60) + ' Q' + x + ' ' + (y - 96) + ' ' + (x + 36) + ' ' + (y - 60) + ' V' + (y - 8) + 'Z" fill="#5a4048" stroke="' + BL_K + '" stroke-width="3"/>' +
        '<g transform="translate(' + x + ',' + (y - 12) + ')"><g id="bl-lang" style="transform:scale(.22)"><g class="bl-lobog">' +
          '<path d="M-30 0 Q-38 -40 -14 -62 Q-12 -36 0 -48 Q4 -80 22 -88 Q16 -56 34 -38 Q40 -16 30 0Z" fill="#ff9a4a" stroke="' + BL_K + '" stroke-width="2.5"/>' +
          '<path d="M-14 0 Q-18 -24 -4 -36 Q0 -20 8 -28 Q14 -14 14 0Z" fill="#ffe27a"/></g></g></g>' +
        '<path d="M' + (x - 30) + ' ' + (y - 6) + ' h60" stroke="#8a5a3a" stroke-width="7" stroke-linecap="round"/>';
    },
    targyak: [
      { nev: "farakás", x: 740, y: 345, rx: 62, ry: 40, all: [900, 378], rajz: function (m) {
        return m === "korv" ? '<path d="M-62 30 L-62 6 L-40 -18 L-20 -40 H20 L40 -18 L62 6 L62 30Z" ' + blAttr(m) + '/>' :
          [[-40, 14], [0, 14], [40, 14], [-20, -12], [20, -12], [0, -36]].map(function (p) {
            return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="19" ' + blAttr(m, "#d9a070") + '/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="none" stroke="#a8764f" stroke-width="2.5"/>'; }).join(''); } },
      { nev: "tönk-asztal", x: 872, y: 332, rx: 62, ry: 44, all: [720, 380], rajz: function (m) {
        return m === "korv" ? '<path d="M-48 32 V-8 H-62 Q0 -30 62 -8 H48 V32Z M-24 -18 V-56 H24 V-18" ' + blAttr(m) + '/>' :
          '<path d="M-44 32 V-6 H44 V32Z" ' + blAttr(m, "#c9a070") + '/><path d="M-30 32 V0 M0 32 V-2 M28 32 V0" stroke="#a8764f" stroke-width="2.5"/><ellipse cx="0" cy="-8" rx="60" ry="13" ' + blAttr(m, "#e8c48a") + '/><ellipse cx="0" cy="-8" rx="34" ry="6" fill="none" stroke="#c9a070" stroke-width="2"/>' +
          '<path d="M-20 -14 Q-26 -40 -14 -50 H14 Q26 -40 20 -14Z" ' + blAttr(m, "#f2c14e") + '/><path d="M-16 -50 h32 v-6 h-32z" fill="#f6d9c4" stroke="' + BL_K + '" stroke-width="2"/><path d="M-18 -36 q8 6 16 0 q8 6 18 0" stroke="#d99a2a" stroke-width="2.5" fill="none"/>'; } },
      { nev: "könyvespolc", x: 900, y: 200, rx: 90, ry: 30, all: [700, 380], rajz: function (m) {
        return m === "korv" ? '<path d="M-90 6 V-28 H70 V6 H90 V20 H-90Z" ' + blAttr(m) + '/>' :
          '<path d="M-70 20 l12 22 M70 20 l-12 22" stroke="#a8764f" stroke-width="6" stroke-linecap="round"/>' +
          '<rect x="-80" y="-26" width="18" height="34" rx="3" ' + blAttr(m, "#8fc4a0") + '/><rect x="-60" y="-20" width="16" height="28" rx="3" ' + blAttr(m, "#f2c14e") + '/><rect x="-42" y="-30" width="20" height="38" rx="3" ' + blAttr(m, "#8aa6c8") + '/><path d="M-18 8 L-4 -24 L10 -20 L-2 8Z" ' + blAttr(m, "#e88a6a") + '/><rect x="20" y="-14" width="34" height="22" rx="10" ' + blAttr(m, "#f6d9c4") + '/>' +
          '<rect x="-90" y="8" width="180" height="12" rx="4" ' + blAttr(m, "#a8764f") + '/>'; } },
      { nev: "virágos ablakláda", x: 1080, y: 292, rx: 64, ry: 40, all: [880, 380], rajz: function (m) {
        return m === "korv" ? '<path d="M-64 22 V-6 H-50 Q-40 -44 0 -48 Q40 -44 50 -6 H64 V22Z" ' + blAttr(m) + '/>' :
          [[-40, -26, "#e88a6a"], [-12, -38, "#f2c14e"], [16, -30, "#fffaf2"], [42, -24, "#e88a6a"]].map(function (p) {
            return '<path d="M' + p[0] + ' -6 V' + (p[1] + 8) + '" stroke="#5a9a4a" stroke-width="3"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="' + (m === "lila" ? "#d9c4f0" : p[2]) + '" stroke="' + BL_K + '" stroke-width="2"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#d99a2a"/>'; }).join('') +
          '<rect x="-62" y="-8" width="124" height="30" rx="5" ' + blAttr(m, "#8fc4a0") + '/><path d="M-62 6 H62" stroke="#6aa080" stroke-width="2.5"/>'; } },
      { nev: "mohás fészekágy", x: 380, y: 376, rx: 124, ry: 30, all: [200, 380], fekhely: true, rajz: function (m) {
        return '<ellipse rx="124" ry="30" ' + blAttr(m, "#8fc48a") + '/>' + (m === "korv" ? '' :
          '<path d="M-110 -6 q10 -14 22 -4 q12 -16 24 -2 q12 -14 26 -2 q14 -14 26 0 q14 -12 26 0 q14 -12 26 2 q10 -8 16 6" stroke="#5f9a5a" stroke-width="3" fill="none"/><ellipse cx="6" cy="-4" rx="86" ry="17" fill="#fff4e0" stroke="' + BL_K + '" stroke-width="2.5"/><path d="M-60 -6 h20 M-20 -8 h20 M20 -6 h20" stroke="#e8c48a" stroke-width="4" stroke-linecap="round"/>'); } }
    ]
  },
  /* 🐻 A Nagy ház pincéje (Kanyargó utca, erdo-melye) — a rajzterv útja: Matekos\allomasok-kanyargo-utca-attekinto-rajzterv.html, 6. kártya
     (400×225 → 1200×560: x ×3, y ×2.4): boltíves lilásbarna kőfal, balra fent a lépcső (teteje a bejárat, onnan szűrődik a fény),
     középen-jobbra a nagy hordó, tetején a CÉL: a nagy mézes köcsög, ami a letett tárgyakkal egyre aranyabb (bl-izzo = a méz, bl-lampa = az egész
     köcsög). A pince hűvösből melegbe vált; a fény a köcsög körül nő. Brumi most nincs benne. */
  pince: {
    fal: "#6e5a74", padlo: "#a39280",
    hideg: ["#4a5a8c", 0.28],
    meleg: ["#ffb050", 0.22],
    hatter: function () {   /* boltozat, kőtömbök, lépcső, döngölt föld padló, hordók, lógó lámpás, magas pinceablak */
      var s = '<rect width="1200" height="560" fill="#6e5a74"/>' +
        '<path d="M0 0 H1200 V96 Q600 -24 0 96Z" fill="#5a4862"/>' +
        /* halk falkövek (a régi nagy szürke kőtömbök helyett, 12-06) */
        '<g fill="#76627c" stroke="#5e4c66" stroke-width="2"><rect x="200" y="44" width="62" height="26" rx="8"/><rect x="560" y="150" width="64" height="28" rx="9"/><rect x="636" y="182" width="56" height="25" rx="8"/><rect x="520" y="70" width="70" height="28" rx="9"/><rect x="880" y="150" width="72" height="30" rx="9"/><rect x="962" y="192" width="58" height="25" rx="8"/><rect x="1110" y="214" width="66" height="28" rx="9"/><rect x="500" y="300" width="58" height="26" rx="8"/></g>' +
        '<rect y="360" width="1200" height="200" fill="#8f7a66"/><rect y="360" width="1200" height="200" fill="#fff" opacity=".25"/>' +
        blPinceLepcso() +
        '<path d="M0 424 Q300 410 600 424 T1200 424 M0 486 Q300 472 600 486 T1200 486" stroke="#7a6654" stroke-width="3" fill="none" opacity=".6"/>' +
        '<path d="M0 360 H1200" stroke="#3c2f5e" stroke-width="4"/>' +
        '<g stroke="#3c2f5e" stroke-width="4"><ellipse cx="750" cy="360" rx="120" ry="38" fill="#b9824c"/><rect x="630" y="250" width="240" height="110" fill="#c89458"/>' +
        '<path d="M690 253 V360 M750 279 V360 M810 253 V360" stroke="#a8763c" stroke-width="2.5" opacity=".7" fill="none"/>' +
        '<ellipse cx="750" cy="250" rx="120" ry="29" fill="#d9a86a"/><path d="M636 288 h228 M636 326 h228" fill="none"/>' +
        '<ellipse cx="1050" cy="365" rx="90" ry="22" fill="#b9824c"/><rect x="960" y="283" width="180" height="82" fill="#c89458"/><path d="M964 306 h172 M964 340 h172" fill="none"/><ellipse cx="1050" cy="283" rx="90" ry="22" fill="#d9a86a"/></g>' +
        '<g stroke="#3c2f5e" stroke-width="3"><path d="M360 0 V106" fill="none"/><rect x="336" y="106" width="48" height="48" rx="8" fill="#ffe7a0"/><path d="M360 106 V154 M336 130 H384" stroke-width="2" fill="none"/></g>' +
        '<circle cx="360" cy="130" r="78" fill="#ffe7a0" opacity=".22"/>' +
        /* a magas pinceablak: kőszínű keret, halvány fényes üveg */
        '<circle cx="1040" cy="120" r="30" fill="#e9f4fb" stroke="#8a7a6a" stroke-width="10"/><path d="M1040 90 V150 M1010 120 H1070" stroke="#8a7a6a" stroke-width="4"/><circle cx="1040" cy="120" r="30" fill="none" stroke="#3c2f5e" stroke-width="2.5"/>' +
        /* a bejárat: a lépcső tetején világos nyílás, fénysávval */
        '<g id="bl-ajto"><path d="M40 140 H150 L412 326 H322Z" fill="#fff3c4" opacity=".26"/>' +
        '<path d="M20 144 V84 Q75 22 130 84 V144Z" fill="#fff3c4" stroke="#3c2f5e" stroke-width="4"/><path d="M75 52 V144" stroke="#e8cf86" stroke-width="3"/><circle cx="75" cy="92" r="26" fill="#fffbe6" opacity=".7"/></g>';
      return s;
    },
    ajto: [470, 386],   /* bent, a lépcső alján */
    kint: [75, 146],    /* a nyílás a lépcső tetején (hosszú út: itt megy ki és jön be) */
    lampa: [750, 212],  /* a köcsög pontja */
    feny: { x: 750, y: 205, r: 420, sk: 0.19 },
    cel: function () {   /* a nagy mézes köcsög a hordó tetején: a méze (bl-izzo) egyre aranyabb; a fény/izzó id-k közösek (blFenyAllit) */
      var L = this.lampa;
      return '<g id="bl-lampa" transform="translate(' + L[0] + ',' + L[1] + ')">' +
        '<path d="M-54 40 Q-66 -24 -36 -32 h72 Q66 -24 54 40Z" id="bl-izzo" fill="#e4d2a6" stroke="' + BL_K + '" stroke-width="4"/>' +
        '<path d="M-34 -4 q16 -10 34 0 q16 10 32 0" fill="none" stroke="#b97a1a" stroke-width="4"/>' +
        '<rect x="-42" y="-51" width="84" height="22" rx="8" fill="#e9dcc8" stroke="' + BL_K + '" stroke-width="4"/>' +
        '<path d="M-24 -29 v20 q0 9 -8 9 q-8 0 -8 -9 v-20z" fill="#f2b63a" stroke="' + BL_K + '" stroke-width="2.5"/>' +
        '<path d="M50 44 q16 6 14 22 q-2 12 -12 10 q-8 -2 -6 -12 q2 -10 -4 -14z" fill="#f2b63a" stroke="' + BL_K + '" stroke-width="2.5"/></g>';
    },
    targyak: [
      { nev: "polc befőttekkel", x: 590, y: 190, rx: 90, ry: 34, all: [560, 394], rajz: function (m) {
        return (m === "korv" ? '' : '<path d="M-60 22 l10 22 M60 22 l-10 22" stroke="#a9805e" stroke-width="6" stroke-linecap="round"/>' +
          [[-68, "#d9555f"], [-34, "#8a6ab0"], [0, "#f2a65a"], [34, "#a7c96a"]].map(function (j) {
            return '<rect x="' + (j[0] - 12) + '" y="-20" width="26" height="30" rx="6" fill="' + j[1] + '" stroke="' + BL_K + '" stroke-width="2"/><rect x="' + (j[0] - 12) + '" y="-26" width="26" height="8" rx="3" fill="#e9dcc8" stroke="' + BL_K + '" stroke-width="2"/>'; }).join('') +
          '<rect x="62" y="-14" width="16" height="24" rx="5" fill="#8a6ab0" stroke="' + BL_K + '" stroke-width="2"/>') +
          '<rect x="-80" y="10" width="160" height="12" rx="4" ' + blAttr(m, "#a9805e") + '/>'; } },
      { nev: "almás láda", x: 90, y: 330, rx: 62, ry: 42, all: [180, 392], rajz: function (m) {
        return '<path d="M-60 40 V-10 H60 V40Z" ' + blAttr(m, "#c89458") + '/>' + (m === "korv" ? '' :
          '<path d="M-60 6 H60 M-60 24 H60 M-20 -10 V40 M20 -10 V40" stroke="#a8763c" stroke-width="3"/>' +
          [[-34, "#d9555f"], [-8, "#a7c96a"], [18, "#d9555f"], [42, "#f2c14e"], [-20, "#f2c14e"], [6, "#d9555f"]].map(function (a, i) {
            return '<circle cx="' + a[0] + '" cy="' + (i < 4 ? -16 : -28) + '" r="14" fill="' + (m === "lila" ? "#d9c4f0" : a[1]) + '" stroke="' + BL_K + '" stroke-width="2"/>'; }).join('')); } },
      { nev: "kötélgombolyag", x: 450, y: 340, rx: 40, ry: 40, all: [390, 396], rajz: function (m) {
        return '<circle r="36" ' + blAttr(m, "#d9bc84") + '/>' + (m === "korv" ? '' :
          '<path d="M-30 -10 Q0 10 30 -14 M-34 6 Q0 26 34 4 M-20 -28 Q8 -8 28 -26" stroke="#b08e56" stroke-width="3" fill="none"/><path d="M26 26 q24 10 40 -6 q10 -10 22 0" stroke="#b08e56" stroke-width="5" fill="none" stroke-linecap="round"/>'); } },
      { nev: "kis szék", x: 270, y: 318, rx: 44, ry: 62, all: [265, 404], rajz: function (m) {
        return (m === "korv" ? '' : '<path d="M-30 -2 V-56 M30 -2 V-56 M-30 -44 H30 M-30 -28 H30" stroke="#8a5a3a" stroke-width="6" stroke-linecap="round"/><path d="M-30 10 V56 M30 10 V56" stroke="#8a5a3a" stroke-width="6" stroke-linecap="round"/>') +
          '<rect x="-38" y="-6" width="76" height="16" rx="5" ' + blAttr(m, "#c4a06a") + '/>'; } },
      { nev: "szalmazsák", x: 1010, y: 398, rx: 120, ry: 30, all: [900, 404], fekhely: true, rajz: function (m) {
        return '<ellipse rx="120" ry="30" ' + blAttr(m, "#e6c86a") + '/>' + (m === "korv" ? '' :
          '<path d="M-92 -4 l14 -8 M-56 -12 l16 -6 M-14 -16 l14 -6 M30 -14 l16 -6 M66 -6 l16 -8 M-70 8 l12 6 M-20 12 l14 6 M38 10 l14 6" stroke="#c9a24a" stroke-width="3" stroke-linecap="round"/><path d="M-80 0 Q0 -22 80 0" stroke="#a8823a" stroke-width="2.5" stroke-dasharray="6 6" fill="none"/>'); } }
    ]
  }
};
function blAblak(x, y, r) {   /* kerek ablak, mint kint: halványkék üveg, zöld domb, fa-keret, kereszt */
  return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#e9f4fb" stroke="#a8764f" stroke-width="10"/>' +
    '<path d="M' + (x - r * .7) + ' ' + (y + r * .55) + ' q' + r * .3 + ' ' + (-r * .7) + ' ' + r * .6 + ' -' + r * .12 + ' q' + r * .25 + ' ' + (-r * .6) + ' ' + r * .75 + ' ' + r * .1 + ' Z" fill="#a7d99a" opacity=".85"/>' +
    '<path d="M' + x + ' ' + (y - r) + ' V' + (y + r) + ' M' + (x - r) + ' ' + y + ' H' + (x + r) + '" stroke="#a8764f" stroke-width="5"/>' +
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + BL_K + '" stroke-width="2.5"/>';
}

/* ═════ 16a GYARAPODÓ SZOBA + NAPSZAK (Matekos\allomasok-16a-gyarapodo-szoba-rajzterv.html, mind A, 11-28) ═════
   Közös motor minden házra. Egy háznak csak ennyi kell a saját sorában:
     ablakok:   [[x, y, r, keretszín], …]  — itt látszik a napszak és az időjárás (az Öreg tölgynél majd a göcsörtlyuk)
     aprosagok: [{ nev, x, y, rajz() }, …] — 8 db, sorrendben; teljes végigjátszásonként (kerülővel is) 1 marad meg
   A 8. után kis ajtó + 2. szoba: lent, „16a KIS AJTÓ + 2. SZOBA” (ajto2 + szobak).
   Napszak: belépésenként a következő (reggel → dél → délután → este); időjárás: véletlen, sosem ugyanaz kétszer egymás után;
   évszak a valódi naptárból (tél: hó, ősz: falevél, tavasz: szirom). A pálya alatt NEM változik. Este is világos.
   Mentés: P().lakas[ház] = { lakott (teljes végigjátszások), ns, ido (a legutóbbi), csillan (a legújabb apróság indexe, egyszer csillan) }
   + benezett (a kis ajtón az első átbújás megvolt) — a profil része, így a felhőbe is megy (sync.js). */
function blQ(p0, p1, p2, t) { var u = 1 - t; return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]; }
BELSO.kisgomba.ablakok = [[1080, 225, 48, "#f59bb0"]];
BELSO.nagygomba.ablakok = [[330, 206, 40, "#a8764f"], [1080, 204, 52, "#a8764f"]];
BELSO.pince.ablakok = [[1040, 120, 30, "#8a7a6a"]];   /* kicsi, magas pinceablak a falban (a kerek ablak-motorral: lehet, hogy kicsit furán néz ki) */
/* a Kis gombaház 8 apróság: függöny → virágfüzér → falikép → párkány csigaházakkal → lampionok → szélcsengő → tükör → zsámoly teával */
BELSO.kisgomba.aprosagok = [
  { nev: "pöttyös függöny", x: 1080, y: 228, rajz: function () { var s = '<path d="M1010 168 H1150" stroke="#a9805e" stroke-width="5" stroke-linecap="round"/>';
      [[1016, 1046, 1022], [1144, 1114, 1138]].forEach(function (c) { s += '<path d="M' + c[0] + ' 168 Q' + (c[0] + (c[1] - c[0]) * .3) + ' 228 ' + c[2] + ' 290 L' + c[1] + ' 270 Q' + (c[1] + (c[0] - c[1]) * .1) + ' 222 ' + c[1] + ' 168Z" ' + blKesz("#f59bb0") + '/>' +
        '<circle cx="' + (c[0] + c[1]) / 2 + '" cy="200" r="4" fill="#fffaf2"/><circle cx="' + ((c[0] + c[1]) / 2 + 2) + '" cy="240" r="4" fill="#fffaf2"/>'; }); return s; } },
  { nev: "virágfüzér", x: 380, y: 150, rajz: function () { var p0 = [240, 150], p1 = [380, 215], p2 = [520, 108], s = '<path d="M240 150 Q380 215 520 108" stroke="#5a9a4a" stroke-width="3" fill="none"/>';
      for (var i = 1; i < 8; i++) { var p = blQ(p0, p1, p2, i / 8); s += '<circle cx="' + p[0].toFixed(0) + '" cy="' + p[1].toFixed(0) + '" r="9" fill="' + ["#f59bb0", "#fcd24a", "#c9a8e6"][i % 3] + '" stroke="' + BL_K + '" stroke-width="2"/><circle cx="' + p[0].toFixed(0) + '" cy="' + p[1].toFixed(0) + '" r="3" fill="#fffaf2"/>'; } return s; } },
  { nev: "falikép", x: 300, y: 255, rajz: function () { return '<rect x="266" y="226" width="68" height="54" rx="4" fill="#e9f4fb" stroke="#e8b36a" stroke-width="7"/><path d="M270 276 Q290 250 306 262 Q318 248 330 262 V276Z" fill="#a7d99a"/><circle cx="314" cy="242" r="8" fill="#fcd24a"/><rect x="266" y="226" width="68" height="54" rx="4" fill="none" stroke="' + BL_K + '" stroke-width="2.5"/>'; } },
  { nev: "ablakpárkány csigaházakkal", x: 1080, y: 280, rajz: function () { var s = '<rect x="1026" y="280" width="108" height="12" rx="4" ' + blKesz("#e8b36a") + '/>';
      [[1050, "#f6d9c4"], [1080, "#fcd24a"], [1110, "#c9a8e6"]].forEach(function (c) { s += '<circle cx="' + c[0] + '" cy="270" r="10" ' + blKesz(c[1]) + '/><path d="M' + c[0] + ' 270 m-5 0 a5 5 0 1 1 5 5" stroke="' + BL_K + '" stroke-width="2" fill="none"/>'; }); return s; } },
  { nev: "lampionfüzér", x: 850, y: 135, rajz: function () { var p0 = [680, 100], p1 = [850, 160], p2 = [1010, 110], s = '<path d="M680 100 Q850 160 1010 110" stroke="' + BL_K + '" stroke-width="2" fill="none"/>';
      for (var i = 1; i < 6; i++) { var p = blQ(p0, p1, p2, i / 6); s += '<ellipse class="bl-pislog" style="animation-delay:-' + (i * .7).toFixed(1) + 's" cx="' + p[0].toFixed(0) + '" cy="' + (p[1] + 14).toFixed(0) + '" rx="11" ry="14" fill="' + ["#fcd24a", "#f0766a", "#a7d99a", "#c9a8e6", "#f59bb0"][i - 1] + '" stroke="' + BL_K + '" stroke-width="2"/>'; } return s; } },
  { nev: "szélcsengő", x: 230, y: 165, rajz: function () { return '<g class="bl-leng"><path d="M230 133 V150" stroke="' + BL_K + '" stroke-width="2"/><path d="M212 158 Q230 140 248 158Z" ' + blKesz("#f0766a") + '/>' +
      '<path d="M220 158 v26 M230 158 v34 M240 158 v22" stroke="#c9a8e6" stroke-width="5" stroke-linecap="round"/><path d="M230 192 l-6 10 h12z" fill="#fcd24a" stroke="' + BL_K + '" stroke-width="1.5"/></g>'; } },
  { nev: "kerek tükör", x: 470, y: 250, rajz: function () { return '<circle cx="470" cy="250" r="28" fill="#e9f4fb" stroke="#c9a8e6" stroke-width="8"/><path d="M458 238 l14 -6 M456 250 l22 -10" stroke="#fffaf2" stroke-width="4" stroke-linecap="round"/><circle cx="470" cy="250" r="32" fill="none" stroke="' + BL_K + '" stroke-width="2.5"/>'; } },
  { nev: "gomba-zsámoly teáscsészével", x: 1110, y: 325, rajz: function () { return '<rect x="1098" y="318" width="24" height="44" rx="6" ' + blKesz("#fffaf2") + '/><path d="M1072 322 Q1110 280 1148 322Z" ' + blKesz("#f0766a") + '/><circle cx="1098" cy="308" r="5" fill="#fffaf2"/><circle cx="1124" cy="306" r="4" fill="#fffaf2"/>' +
      '<path d="M1100 300 h20 v-14 h-20z" ' + blKesz("#a7d99a") + '/><path d="M1120 290 q8 0 8 6 q0 6 -8 6" stroke="' + BL_K + '" stroke-width="2" fill="none"/><path class="bl-goz" d="M1106 280 q-4 -8 2 -14 M1114 280 q-4 -8 2 -14" stroke="#fffaf2" stroke-width="2.5" fill="none"/>'; } }
];
/* a Nagy gombaház 8 apróság: zoknik → teáskanna → gyógynövények → tobozfüzér → bögresor → madáretető → fonott szőnyeg → hintaszék */
BELSO.nagygomba.aprosagok = [
  { nev: "zoknik a zsinóron", x: 495, y: 170, rajz: function () { var s = '<path d="M430 150 Q500 170 560 150" stroke="' + BL_K + '" stroke-width="2" fill="none"/>';
      [[455, "#e88a6a"], [495, "#8aa6c8"], [532, "#f2c14e"]].forEach(function (c) { s += '<path d="M' + (c[0] - 8) + ' 158 v26 q0 8 10 8 h10 v-10 h-8 v-24z" ' + blKesz(c[1]) + '/>'; }); return s; } },
  { nev: "teáskanna", x: 610, y: 180, rajz: function () { return '<path d="M626 190 q16 -4 20 -18" stroke="' + BL_K + '" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="600" cy="188" rx="28" ry="18" ' + blKesz("#e88a6a") + '/><path d="M586 172 h28 v-6 h-28z" ' + blKesz("#f6d9c4") + '/><path d="M586 188 h28" stroke="#fffaf2" stroke-width="3"/>' +
      '<path class="bl-goz" d="M646 166 q-6 -10 2 -18 q8 -8 0 -18" stroke="#fffaf2" stroke-width="4" fill="none" opacity=".9"/>'; } },
  { nev: "gyógynövény-csokrok", x: 808, y: 110, rajz: function () { var s = ''; [[760, 98], [810, 92], [856, 100]].forEach(function (c) { s += '<path d="M' + c[0] + ' ' + (c[1] - 36) + ' V' + c[1] + '" stroke="' + BL_K + '" stroke-width="2"/><path d="M' + (c[0] - 4) + ' ' + c[1] + ' h8 l12 40 h-32z" ' + blKesz("#8fc48a") + '/><path d="M' + (c[0] - 6) + ' ' + (c[1] + 4) + ' h12" stroke="#d9555f" stroke-width="4"/>'; }); return s; } },
  { nev: "tobozfüzér", x: 100, y: 190, rajz: function () { var s = '<path d="M34 214 Q100 160 166 214" stroke="#5f9a5a" stroke-width="4" fill="none"/>';
      for (var i = 1; i < 6; i++) { var p = blQ([34, 214], [100, 160], [166, 214], i / 6); s += '<ellipse cx="' + p[0].toFixed(0) + '" cy="' + (p[1] + 12).toFixed(0) + '" rx="8" ry="12" ' + blKesz("#a8764f") + '/><path d="M' + (p[0] - 6).toFixed(0) + ' ' + (p[1] + 10).toFixed(0) + ' h12 M' + (p[0] - 5).toFixed(0) + ' ' + (p[1] + 16).toFixed(0) + ' h10" stroke="#7a5a3a" stroke-width="2"/>'; } return s; } },
  { nev: "bögresor", x: 470, y: 250, rajz: function () { var s = '<rect x="410" y="258" width="120" height="10" rx="4" ' + blKesz("#a8764f") + '/>';
      [[428, "#e88a6a"], [456, "#8fc4a0"], [484, "#f2c14e"], [512, "#8aa6c8"]].forEach(function (c) { s += '<rect x="' + (c[0] - 10) + '" y="236" width="20" height="22" rx="4" ' + blKesz(c[1]) + '/>'; }); return s; } },
  { nev: "madáretető", x: 1080, y: 186, rajz: function () { return '<path d="M1080 152 V176" stroke="' + BL_K + '" stroke-width="2"/><path d="M1058 186 L1080 168 L1102 186Z" ' + blKesz("#d9555f") + '/><rect x="1064" y="186" width="32" height="22" ' + blKesz("#f1dfbc") + '/><path d="M1060 208 h40" stroke="' + BL_K + '" stroke-width="4"/>' +
      '<g class="bl-madar"><circle cx="1098" cy="200" r="9" ' + blKesz("#e88a6a") + '/><path d="M1105 198 l7 2 l-7 2z" fill="#f2c14e"/><circle cx="1100" cy="197" r="1.8" fill="' + BL_K + '"/></g>'; } },
  { nev: "fonott szőnyeg", x: 600, y: 392, rajz: function () { return '<ellipse cx="600" cy="392" rx="120" ry="20" ' + blKesz("#e8c48a") + '/><ellipse cx="600" cy="392" rx="84" ry="13" fill="none" stroke="#c9a070" stroke-width="3"/><ellipse cx="600" cy="392" rx="46" ry="7" fill="none" stroke="#c9a070" stroke-width="3"/>'; } },
  { nev: "hintaszék", x: 1150, y: 330, rajz: function () { return '<g class="bl-ring"><path d="M1112 372 Q1150 384 1188 368" stroke="#8a5a3a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M1120 372 V320 M1180 368 V330" stroke="#a8764f" stroke-width="6"/>' +
      '<path d="M1118 336 h66 v10 h-66z" ' + blKesz("#c9a070") + '/><path d="M1120 336 V284 Q1132 272 1146 284 V336" ' + blKesz("#c9a070") + '/><path d="M1124 300 h18 M1124 316 h18" stroke="#a8764f" stroke-width="2"/></g>'; } }
];
/* 🐻 a pince kőlépcsője (12-06, a „lebegő szürke tömb” helyett): a boltíves nyílástól (balra fent) le a padlóig, a falhoz simulva;
   5 fok + felső pihenő, minden fokon világos kőlap, alatta a lépcső oldalfala falazott kövekkel és egy kis boltíves zug (ott áll az almás láda),
   a fokok fölött fa korlát 3 oszloppal. Fok: 52 széles, 36 magas; a legalsó a padlón (y 360) áll. */
function blPinceLepcso() {
  var K = "#3c2f5e", d = "M0 144 H150", i, x, y;
  for (i = 1; i <= 5; i++) { x = 150 + 52 * (i - 1); y = 144 + 36 * i; d += " V" + y + " H" + (x + 52); }
  d += " V360 H0Z";
  var s = '<path d="' + d + '" fill="#8c7660" stroke="' + K + '" stroke-width="4" stroke-linejoin="round"/>' +
    /* falazás az oldalfalon */
    '<path d="M10 190 H70 M96 190 H140 M40 226 H120 M150 226 H186 M14 262 H60 M190 262 H240 M210 298 H290 M260 334 H340 M300 298 H330" stroke="#75604c" stroke-width="3" stroke-linecap="round" fill="none"/>' +
    '<path d="M70 190 V226 M120 226 V262 M186 226 V262 M240 262 V298 M290 298 V334" stroke="#75604c" stroke-width="3" fill="none"/>' +
    /* kis boltíves zug a pihenő alatt */
    '<path d="M22 360 V306 Q86 252 150 306 V360Z" fill="#4a3c52" stroke="' + K + '" stroke-width="3"/>';
  /* a fokok kőlapjai (a pihenő is), kicsit kiállnak */
  s += '<rect x="-4" y="140" width="158" height="10" rx="4" fill="#cdb89c" stroke="' + K + '" stroke-width="2.5"/>';
  for (i = 1; i <= 5; i++) { x = 150 + 52 * (i - 1); y = 144 + 36 * i;
    s += '<rect x="' + (x - 4) + '" y="' + (y - 4) + '" width="60" height="10" rx="4" fill="#cdb89c" stroke="' + K + '" stroke-width="2.5"/>'; }
  /* fa korlát: 3 oszlop a fokokon, rajta a kapaszkodó */
  [[162, 180], [266, 252], [370, 324]].forEach(function (o) {
    s += '<path d="M' + o[0] + ' ' + (o[1] - 4) + ' V' + (o[1] - 72) + '" stroke="' + K + '" stroke-width="10" stroke-linecap="round"/><path d="M' + o[0] + ' ' + (o[1] - 4) + ' V' + (o[1] - 72) + '" stroke="#b08860" stroke-width="5" stroke-linecap="round"/>'; });
  s += '<path d="M140 93 L392 267" stroke="' + K + '" stroke-width="13" stroke-linecap="round"/><path d="M140 93 L392 267" stroke="#c09468" stroke-width="7" stroke-linecap="round"/>';
  return s;
}
/* a Nagy ház pincéje 8 apróság: hagymafüzér → pók a hálójában → egérke az egérlyukban → gyertya a lépcsőfokon → kis mézes csupor → gombás kosár → seprű → címkés lekváros üveg */
BELSO.pince.aprosagok = [
  { nev: "hagymafüzér", x: 460, y: 170, rajz: function () { var s = '<g class="bl-leng"><path d="M460 110 V232" stroke="#a08a6e" stroke-width="3"/><path d="M450 116 h20" stroke="' + BL_K + '" stroke-width="4" stroke-linecap="round"/>';
      [[150, 14], [180, 16], [212, 14]].forEach(function (c, i) { s += '<path d="M' + (460 - c[1]) + ' ' + c[0] + ' Q' + (460 - c[1]) + ' ' + (c[0] + 32) + ' 460 ' + (c[0] + 32) + ' Q' + (460 + c[1]) + ' ' + (c[0] + 32) + ' ' + (460 + c[1]) + ' ' + c[0] + ' Q460 ' + (c[0] - 10) + ' ' + (460 - c[1]) + ' ' + c[0] + 'Z" ' + blKesz(i === 1 ? "#d9a05a" : "#e0b86a") + '/>'; });
      return s + '</g>'; } },
  { nev: "pók a hálójában", x: 1150, y: 130, rajz: function () { return '<path d="M1200 100 L1120 104 M1200 100 L1132 148 M1200 100 L1170 176 M1200 100 L1200 180" stroke="#e9dcc8" stroke-width="2" fill="none" opacity=".85"/>' +
      '<path d="M1170 102 Q1166 128 1148 138 M1146 104 Q1146 134 1128 142 M1190 106 Q1186 134 1168 150" stroke="#e9dcc8" stroke-width="1.8" fill="none" opacity=".85"/>' +
      '<g class="bl-leng"><path d="M1150 106 V138" stroke="#e9dcc8" stroke-width="2"/><circle cx="1150" cy="146" r="8" fill="#3c2f5e" stroke="' + BL_K + '" stroke-width="1.5"/><circle cx="1150" cy="138" r="5" fill="#3c2f5e"/>' +
      '<path d="M1143 144 l-10 -6 M1143 148 l-11 2 M1157 144 l10 -6 M1157 148 l11 2" stroke="#3c2f5e" stroke-width="2" stroke-linecap="round"/></g>'; } },
  { nev: "egérke az egérlyukban", x: 915, y: 335, rajz: function () { return '<path d="M893 360 V338 Q915 308 937 338 V360Z" fill="#2e2438" stroke="' + BL_K + '" stroke-width="3"/>' +
      '<g class="bl-pislog"><circle cx="908" cy="334" r="8" fill="#b9a8bc" stroke="' + BL_K + '" stroke-width="2"/><circle cx="923" cy="334" r="8" fill="#b9a8bc" stroke="' + BL_K + '" stroke-width="2"/>' +
      '<ellipse cx="915" cy="346" rx="12" ry="10" fill="#d8c8d8" stroke="' + BL_K + '" stroke-width="2"/><circle cx="911" cy="344" r="2" fill="' + BL_K + '"/><circle cx="919" cy="344" r="2" fill="' + BL_K + '"/><circle cx="915" cy="350" r="2.4" fill="#f59bb0"/></g>'; } },
  { nev: "gyertya a lépcsőfokon", x: 230, y: 196, rajz: function () { return '<g transform="translate(-170 -24)"><ellipse cx="400" cy="240" rx="18" ry="5" fill="#d8c8b0" stroke="' + BL_K + '" stroke-width="2"/>' +
      '<rect x="391" y="214" width="18" height="26" rx="3" fill="#fffaf2" stroke="' + BL_K + '" stroke-width="2.5"/><path d="M393 224 q4 8 6 0" fill="#f5e6c8"/><path d="M400 214 v-5" stroke="' + BL_K + '" stroke-width="2"/>' +
      '<g class="bl-pislog"><path d="M400 208 Q390 196 400 182 Q410 196 400 208Z" fill="#ffc94a" stroke="#d97a2a" stroke-width="2"/></g></g>'; } },
  { nev: "kis mézes csupor", x: 1050, y: 262, rajz: function () { return '<path d="M1030 280 Q1024 256 1036 250 h28 Q1076 256 1070 280 Q1050 288 1030 280Z" fill="#f2b63a" stroke="' + BL_K + '" stroke-width="3"/>' +
      '<rect x="1034" y="240" width="32" height="11" rx="4" fill="#e9dcc8" stroke="' + BL_K + '" stroke-width="2.5"/><path d="M1036 262 q14 8 28 0" fill="none" stroke="#b97a1a" stroke-width="2.5"/>'; } },
  { nev: "gombás kosár", x: 1168, y: 342, rajz: function () { var s = '<path d="M1144 362 L1150 332 H1186 L1192 362Z" ' + blKesz("#e8b36a") + '/><path d="M1147 346 H1189" stroke="#c48f4a" stroke-width="2.5"/>';
      [[1156, 322, "#e9dcc8"], [1170, 318, "#d9555f"], [1183, 324, "#e9dcc8"]].forEach(function (g) { s += '<path d="M' + (g[0] - 9) + ' 334 Q' + g[0] + ' ' + (g[1] - 8) + ' ' + (g[0] + 9) + ' 334Z" fill="' + g[2] + '" stroke="' + BL_K + '" stroke-width="2"/>'; }); return s; } },
  { nev: "seprű", x: 620, y: 300, rajz: function () { return '<g transform="translate(620 300) rotate(12)"><path d="M0 -72 V32" stroke="#a9805e" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M-14 28 h28 l9 30 h-46Z" ' + blKesz("#d9bc84") + '/><path d="M-5 32 l-3 24 M5 32 l3 24" stroke="#b08e56" stroke-width="2.5"/><path d="M-12 30 h24" stroke="#8a5a3a" stroke-width="4"/></g>'; } },
  { nev: "címkés lekváros üveg", x: 275, y: 168, rajz: function () { return '<rect x="262" y="160" width="26" height="32" rx="6" fill="#d9555f" stroke="' + BL_K + '" stroke-width="2.5"/><rect x="262" y="153" width="26" height="9" rx="3" fill="#e9dcc8" stroke="' + BL_K + '" stroke-width="2"/>' +
      '<rect x="266" y="168" width="18" height="12" rx="2" fill="#fffaf2" stroke="' + BL_K + '" stroke-width="1.5"/><path d="M269 172 h12 M269 176 h8" stroke="#8a6ab0" stroke-width="1.5"/>'; } }
];

/* ═════ 16a KIS AJTÓ + 2. SZOBA (Matekos\allomasok-16a-kis-ajto-2-szoba-rajzterv.html, mind A, 11-28) — közös motor, lent ═════
   Egy háznak ennyi kell: ajto2 (a kis ajtó az 1. szobában, nyitva: { x, y, rajz() }) + szobak: [ { nev, fal, padlo, hatter, ablakok,
   ajto, kint (itt a visszaajtó), lampa, cel, targyak (5, az utolsó a fekhely), aprosagok (8) } ]. A 2. szobában nincs ajto2 (6A: nincs 3.). */
/* a kis ajtó az 1. szobában, nyitva: fény a nyílásban, belátni a 2. szobába */
BELSO.kisgomba.ajto2 = { x: 740, y: 300, rajz: function () {
  return '<clipPath id="ny-k"><path d="M690 358 V272 Q740 214 790 272 V358Z"/></clipPath>' +
    '<path d="M690 358 V272 Q740 214 790 272 V358Z" fill="#e6f4e4"/>' +
    '<g clip-path="url(#ny-k)"><path d="M670 262 Q740 222 810 262 L810 200 L670 200Z" fill="#fcd24a"/><circle cx="722" cy="244" r="6" fill="#fffaf2"/><circle cx="760" cy="238" r="5" fill="#fffaf2"/>' +
    '<rect x="680" y="336" width="120" height="30" fill="#d9b27e"/><rect x="680" y="200" width="120" height="170" fill="#fff6c0" opacity=".35"/></g>' +
    '<path d="M690 358 V272 Q740 214 790 272 V358" fill="none" stroke="#7a5ac0" stroke-width="7"/><path d="M690 358 V272 Q740 214 790 272 V358" fill="none" stroke="' + BL_K + '" stroke-width="2.5"/>' +
    '<path d="M690 358 L664 366 L664 280 Q672 258 690 272Z" ' + blKesz("#9a7ad0") + '/><circle cx="672" cy="318" r="4" fill="#f2c14e"/>' +
    '<path d="M690 360 L620 420 L860 420 L790 360Z" fill="#fff3b0" opacity=".35"/>'; } };
BELSO.nagygomba.ajto2 = { x: 970, y: 300, rajz: function () {
  return '<clipPath id="ny-n"><path d="M930 358 V270 Q970 222 1010 270 V358Z"/></clipPath>' +
    '<path d="M930 358 V270 Q970 222 1010 270 V358Z" fill="#fff0d6"/>' +
    '<g clip-path="url(#ny-n)"><rect x="920" y="200" width="100" height="50" fill="#e8c48a"/><path d="M920 252 H1020" stroke="#d9555f" stroke-width="10"/><rect x="920" y="336" width="100" height="30" fill="#e9dcc4"/>' +
    '<path d="M985 358 V318 Q1000 296 1015 318 V358Z" fill="#fbf3e6" stroke="' + BL_K + '" stroke-width="2"/><rect x="920" y="200" width="100" height="170" fill="#ffd9a0" opacity=".35"/></g>' +
    '<path d="M930 358 V270 Q970 222 1010 270 V358" fill="none" stroke="#a8764f" stroke-width="7"/><path d="M930 358 V270 Q970 222 1010 270 V358" fill="none" stroke="' + BL_K + '" stroke-width="2.5"/>' +
    '<path d="M1010 358 L1036 366 L1036 278 Q1028 256 1010 270Z" ' + blKesz("#a8764f") + '/><path d="M1023 268 V362" stroke="#8a5a3a" stroke-width="2"/>' +
    '<path d="M930 360 L870 420 L1070 420 L1010 360Z" fill="#ffe2b0" opacity=".35"/>'; } };

/* visszaajtó a 2. szobában (bal oldalt): nyitva, belátni az 1. szobába */
function visszaAjto(x0, x1, top, fal, kalap, keret, id) {
  var m = (x0 + x1) / 2, d = 'M' + x0 + ' 364 V' + (top + 50) + ' Q' + m + ' ' + (top - 10) + ' ' + x1 + ' ' + (top + 50) + ' V364Z';
  return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><path d="' + d + '" fill="' + fal + '"/>' +
    '<g clip-path="url(#' + id + ')"><path d="M' + (x0 - 20) + ' ' + (top + 40) + ' Q' + m + ' ' + top + ' ' + (x1 + 20) + ' ' + (top + 40) + ' L' + (x1 + 20) + ' ' + (top - 20) + ' L' + (x0 - 20) + ' ' + (top - 20) + 'Z" fill="' + kalap + '"/>' +
    '<rect x="' + (x0 - 10) + '" y="338" width="' + (x1 - x0 + 20) + '" height="30" fill="#c99a6a"/></g>' +
    '<path d="' + d + '" fill="none" stroke="' + keret + '" stroke-width="8"/><path d="' + d + '" fill="none" stroke="' + BL_K + '" stroke-width="2.5"/>';
}

/* ── 🟡 a Sárga kuckó (BELSO.kisgomba.szobak[0]) ── */
BELSO.kisgomba.szobak = [{
  nev: "Sárga kuckó", fal: "#e6f4e4", padlo: "#d9b27e", hideg: ["#4a2a3a", 0.22],   /* a rajzterv félhomálya */
  hatter: function () {
    var s = '<rect width="1200" height="560" fill="#e6f4e4"/><path d="M0 250 Q600 -140 1200 250 L1200 0 L0 0Z" fill="#fcd24a"/>';
    for (var i = 1; i < 12; i++) { var x = i * 100, dx = x - 600, y = 250 - 195 * (1 - Math.pow(dx / 600, 2));
      s += '<path d="M600 55 Q' + (600 + dx * .55).toFixed(0) + ' ' + ((55 + y) / 2).toFixed(0) + ' ' + x + ' ' + y.toFixed(0) + '" stroke="#fff1b8" stroke-width="3" fill="none" opacity=".8"/>'; }
    [[150, 80], [400, 30], [790, 36], [1050, 92], [270, 140], [930, 130]].forEach(function (p) { s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="22" ry="14" fill="#fffaf2" opacity=".95"/>'; });
    s += '<path d="M0 250 Q600 -140 1200 250" fill="none" stroke="' + BL_K + '" stroke-width="5"/>' +
      '<path d="M0 365 Q600 340 1200 365 L1200 560 L0 560Z" fill="#d9b27e"/>' +
      '<path d="M0 405 Q600 382 1200 405 M0 450 Q600 428 1200 450 M0 500 Q600 480 1200 500" stroke="#c49a62" stroke-width="3" fill="none"/>' +
      '<path d="M0 365 Q600 340 1200 365" stroke="' + BL_K + '" stroke-width="4" fill="none"/>';
    return s + visszaAjto(40, 150, 190, "#fde6d8", "#f0766a", "#9a7ad0", "va-k");
  },
  ablakok: [[300, 205, 34, "#8fc4a0"], [960, 205, 58, "#8fc4a0"]],
  ajto: [180, 374], kint: [96, 364], lampa: [600, 172],
  cel: function () { return '<line x1="600" y1="55" x2="600" y2="116" stroke="' + BL_K + '" stroke-width="3"/><g id="bl-lampa" transform="translate(600,172)">' +
    '<path d="M-24 -56 H24 L34 -40 H-34Z" ' + blKesz("#8fc4a0") + '/><rect id="bl-izzo" x="-28" y="-40" width="56" height="66" rx="16" fill="#e4d2a6" stroke="' + BL_K + '" stroke-width="3"/>' +
    '<path d="M-12 -40 V26 M12 -40 V26" stroke="#fffaf2" stroke-width="2" opacity=".5"/><path d="M-34 26 H34 L24 40 H-24Z" ' + blKesz("#8fc4a0") + '/></g>'; },
  targyak: [
    { nev: "pöttyös puff", x: 300, y: 350, rx: 52, ry: 30, all: [420, 374], rajz: function (m) { return '<path d="M-46 22 Q-54 -14 0 -20 Q54 -14 46 22Z" ' + blAttr(m, "#f59bb0") + '/>' +
      (m === "korv" ? '' : '<ellipse cy="-16" rx="40" ry="9" fill="#f7c6d4" stroke="' + BL_K + '" stroke-width="2"/><circle cx="-22" cy="4" r="5" fill="#fffaf2"/><circle cx="8" cy="10" r="5" fill="#fffaf2"/><circle cx="28" cy="-2" r="4" fill="#fffaf2"/>'); } },
    { nev: "gombolyagos kosár", x: 840, y: 346, rx: 56, ry: 40, all: [720, 376], rajz: function (m) { return (m === "korv" ? '' :
      [[-22, "#8aa6c8"], [4, "#f0766a"], [28, "#a7d99a"]].map(function (c, i) { return '<circle cx="' + c[0] + '" cy="' + (-22 - (i % 2) * 6) + '" r="14" ' + blKesz(c[1]) + '/><path d="M' + (c[0] - 9) + ' ' + (-26 - (i % 2) * 6) + ' q9 8 18 0" stroke="' + BL_K + '" stroke-width="1.5" fill="none"/>'; }).join('') + '<path d="M28 -16 q30 10 24 34" stroke="#a7d99a" stroke-width="3" fill="none"/>') +
      '<path d="M-48 20 L-38 -14 H38 L48 20Z" ' + blAttr(m, "#e8b36a") + '/>' + (m === "korv" ? '' : '<path d="M-42 2 H42" stroke="#c48f4a" stroke-width="3"/>'); } },
    { nev: "festőállvány", x: 1090, y: 300, rx: 50, ry: 70, all: [960, 376], rajz: function (m) { return (m === "korv" ? '' : '<path d="M-26 66 L-6 -40 M26 66 L6 -40 M0 -40 V70" stroke="#a9805e" stroke-width="6" stroke-linecap="round"/>') +
      '<rect x="-40" y="-66" width="80" height="62" rx="3" ' + blAttr(m, "#fffaf2") + '/>' + (m === "korv" ? '' : '<path d="M-36 -10 Q-16 -36 4 -22 Q20 -40 36 -24 V-8 H-36Z" fill="#a7d99a"/><circle cx="16" cy="-48" r="9" fill="#fcd24a"/><path d="M-30 -50 q6 -6 12 0" stroke="#8aa6c8" stroke-width="3" fill="none"/>'); } },
    { nev: "falipolc játékokkal", x: 470, y: 205, rx: 80, ry: 34, all: [520, 376], rajz: function (m) { return (m === "korv" ? '' :
      '<rect x="-60" y="-14" width="24" height="24" rx="3" ' + blKesz("#f0766a") + '/><rect x="-48" y="-36" width="22" height="22" rx="3" ' + blKesz("#8aa6c8") + '/>' +
      '<path d="M-6 10 L6 -26 L18 10Z" ' + blKesz("#fcd24a") + '/><path d="M6 -26 V-34" stroke="' + BL_K + '" stroke-width="3"/>' +
      '<path d="M30 10 Q30 -10 46 -10 Q62 -10 62 10Z" ' + blKesz("#c9a8e6") + '/><circle cx="46" cy="-16" r="7" ' + blKesz("#f7c6d4") + '/>' +
      '<path d="M-60 22 l10 20 M60 22 l-10 20" stroke="#a9805e" stroke-width="6" stroke-linecap="round"/>') +
      '<rect x="-80" y="10" width="160" height="12" rx="4" ' + blAttr(m, "#a9805e") + '/>'; } },
    { nev: "kosárágy pöttyös takaróval", x: 640, y: 376, rx: 128, ry: 30, all: [440, 378], fekhely: true, rajz: function (m) { return '<ellipse rx="128" ry="30" ' + blAttr(m, "#e8b36a") + '/>' +
      (m === "korv" ? '' : '<path d="M-118 -2 q20 8 40 0 q20 8 40 0 q20 8 40 0 q20 8 40 0 q20 8 40 0 q20 8 38 0" stroke="#c48f4a" stroke-width="3" fill="none"/>' +
      '<path d="M-60 -16 Q0 -34 96 -14 Q100 6 40 10 Q-30 12 -60 -16Z" fill="#a7d99a" stroke="' + BL_K + '" stroke-width="2.5"/><circle cx="0" cy="-10" r="4" fill="#fffaf2"/><circle cx="40" cy="-14" r="4" fill="#fffaf2"/><circle cx="70" cy="-4" r="4" fill="#fffaf2"/>' +
      '<ellipse cx="-86" cy="-16" rx="30" ry="14" fill="#fffaf2" stroke="' + BL_K + '" stroke-width="2"/>'); } }
  ],
  aprosagok: [
    { nev: "lepke-mobil", x: 800, y: 120, rajz: function () { var s = '<path d="M800 52 V84 M748 84 H852" stroke="' + BL_K + '" stroke-width="2"/>';
      [[752, 118, "#f59bb0"], [800, 128, "#8aa6c8"], [848, 114, "#fcd24a"]].forEach(function (c) { s += '<path d="M' + c[0] + ' 84 V' + (c[1] - 10) + '" stroke="' + BL_K + '" stroke-width="1.5"/><ellipse cx="' + (c[0] - 8) + '" cy="' + c[1] + '" rx="9" ry="12" ' + blKesz(c[2]) + '/><ellipse cx="' + (c[0] + 8) + '" cy="' + c[1] + '" rx="9" ry="12" ' + blKesz(c[2]) + '/>'; }); return s; } },
    { nev: "kagylófüzér", x: 960, y: 150, rajz: function () { var s = ''; for (var a = 200; a <= 340; a += 20) { var r = a * Math.PI / 180, x = 960 + Math.cos(r) * 74, y = 205 + Math.sin(r) * 74;
      s += '<path d="M' + x.toFixed(0) + ' ' + (y + 8).toFixed(0) + ' l-9 -14 q9 -8 18 0z" ' + blKesz(["#f7c6d4", "#fffaf2", "#f6d9c4"][a / 20 % 3]) + '/>'; } return s; } },
    { nev: "festett kavicsok", x: 960, y: 270, rajz: function () { var s = '<rect x="896" y="268" width="128" height="12" rx="4" ' + blKesz("#e8b36a") + '/>';
      [[926, "#f0766a"], [958, "#8aa6c8"], [992, "#c9a8e6"]].forEach(function (c) { s += '<ellipse cx="' + c[0] + '" cy="260" rx="13" ry="9" ' + blKesz(c[1]) + '/><circle cx="' + (c[0] - 3) + '" cy="258" r="3" fill="#fffaf2"/>'; }); return s; } },
    { nev: "papírsárkány", x: 230, y: 250, rajz: function () { return '<path d="M230 212 L256 250 L230 296 L204 250Z" ' + blKesz("#f0766a") + '/><path d="M230 212 V296 M204 250 H256" stroke="#fcd24a" stroke-width="3"/>' +
      '<path d="M230 296 q-10 16 4 26 q12 10 -2 24" stroke="' + BL_K + '" stroke-width="2" fill="none"/><path d="M226 318 l-8 -5 v10z M232 338 l8 -5 v10z" fill="#fcd24a" stroke="' + BL_K + '" stroke-width="1.5"/>'; } },
    { nev: "cserepes pitypang", x: 300, y: 250, rajz: function () { return '<rect x="262" y="246" width="76" height="10" rx="4" ' + blKesz("#e8b36a") + '/><path d="M300 238 V206" stroke="#5a9a4a" stroke-width="3"/><circle cx="300" cy="200" r="12" fill="#fffaf2" stroke="#c9d3e0" stroke-width="2"/><path d="M286 246 L290 230 H310 L314 246Z" ' + blKesz("#c97a5a") + '/>'; } },
    { nev: "kis dob", x: 1000, y: 350, rajz: function () { return '<rect x="978" y="330" width="44" height="34" rx="4" ' + blKesz("#f0766a") + '/><ellipse cx="1000" cy="330" rx="22" ry="7" ' + blKesz("#fffaf2") + '/><path d="M980 336 L1000 360 L1020 336" stroke="#fcd24a" stroke-width="3" fill="none"/>'; } },
    { nev: "hintaló", x: 1150, y: 350, rajz: function () { return '<path d="M1112 372 Q1150 386 1188 372" stroke="#a9805e" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M1130 372 V350 M1168 372 V350" stroke="#a9805e" stroke-width="5"/>' +
      '<ellipse cx="1150" cy="344" rx="26" ry="12" ' + blKesz("#fffaf2") + '/><path d="M1170 340 L1182 316 L1192 322 L1180 344Z" ' + blKesz("#fffaf2") + '/><path d="M1176 318 q-8 6 -6 16" stroke="#f59bb0" stroke-width="5" fill="none"/><circle cx="1186" cy="322" r="1.8" fill="' + BL_K + '"/>'; } },
    { nev: "gyöngyfüggöny a visszaajtón", x: 95, y: 260, rajz: function () { var s = '<path d="M50 236 H140" stroke="#a9805e" stroke-width="5" stroke-linecap="round"/>';
      for (var x = 58; x <= 132; x += 15) for (var y = 248; y < 340; y += 16) s += '<circle cx="' + x + '" cy="' + (y + (x % 2) * 6) + '" r="4" fill="' + ["#f59bb0", "#fcd24a", "#c9a8e6", "#a7d99a"][(x + y) % 4] + '" stroke="' + BL_K + '" stroke-width="1"/>'; return s; } }
  ]
}];

/* ── 🔥 a Kemencés konyha (BELSO.nagygomba.szobak[0]) ── */
BELSO.nagygomba.szobak = [{
  nev: "Kemencés konyha", fal: "#fff0d6", padlo: "#e9dcc4", hideg: ["#8aa6c8", 0.22], meleg: ["#ffc870", 0.20],
  hatter: function () {
    var s = '<rect width="1200" height="560" fill="#fff0d6"/><path d="M0 236 Q600 -130 1200 236 L1200 0 L0 0Z" fill="#e8c48a"/>';
    for (var g = 0; g <= 22; g++) { var x2 = g / 22 * 1200, dx = x2 - 600, y2 = 232 - 190 * (1 - Math.pow(dx / 600, 2));
      s += '<path d="M600 40 Q' + (600 + dx * .5).toFixed(0) + ' ' + ((40 + y2) / 2 - 6).toFixed(0) + ' ' + x2.toFixed(0) + ' ' + y2.toFixed(0) + '" stroke="#c9a070" stroke-width="2.4" fill="none" opacity=".8"/>'; }
    s += '<path d="M0 236 Q600 -130 1200 236" fill="none" stroke="#d9555f" stroke-width="14"/><path d="M0 244 Q600 -122 1200 244" fill="none" stroke="' + BL_K + '" stroke-width="4"/>' +
      '<path d="M0 364 Q600 342 1200 364 L1200 560 L0 560Z" fill="#e9dcc4"/>';
    for (var r = 0; r < 4; r++) { var y = 390 + r * 44; s += '<path d="M0 ' + y + ' Q600 ' + (y - 20) + ' 1200 ' + y + '" stroke="#d2c2a4" stroke-width="3" fill="none"/>';
      for (var c = 0; c < 9; c++) { var x = (c + (r % 2) * .5) * 150; s += '<path d="M' + x + ' ' + (y - 40) + ' l-6 40" stroke="#d2c2a4" stroke-width="3"/>'; } }
    s += '<path d="M0 364 Q600 342 1200 364" stroke="' + BL_K + '" stroke-width="4" fill="none"/>';
    return s + visszaAjto(34, 166, 176, "#fff4e0", "#f6d9c4", "#a8764f", "va-n");
  },
  ablakok: [[880, 200, 50, "#a8764f"]],
  ajto: [196, 376], kint: [100, 366], lampa: [600, 330], feny: { x: 600, y: 300, r: 370, sk: 0.19 },
  cel: function () { var x = 600, y = 364;
    return '<rect x="' + (x - 20) + '" y="40" width="40" height="160" fill="#c9a070" stroke="' + BL_K + '" stroke-width="3"/>' +
      '<rect x="' + (x - 150) + '" y="' + (y - 26) + '" width="300" height="26" rx="6" ' + blKesz("#e8c48a") + '/>' +
      '<path d="M' + (x - 118) + ' ' + (y - 26) + ' V' + (y - 90) + ' Q' + (x - 118) + ' ' + (y - 186) + ' ' + x + ' ' + (y - 186) + ' Q' + (x + 118) + ' ' + (y - 186) + ' ' + (x + 118) + ' ' + (y - 90) + ' V' + (y - 26) + 'Z" ' + blKesz("#fbf3e6") + '/>' +
      '<path d="M' + (x - 80) + ' ' + (y - 130) + ' q20 -10 40 0 M' + (x + 30) + ' ' + (y - 150) + ' q20 -10 40 0" stroke="#e8dcc8" stroke-width="3" fill="none"/>' +
      '<path d="M' + (x - 44) + ' ' + (y - 26) + ' V' + (y - 66) + ' Q' + x + ' ' + (y - 110) + ' ' + (x + 44) + ' ' + (y - 66) + ' V' + (y - 26) + 'Z" fill="#5a4048" stroke="' + BL_K + '" stroke-width="3"/>' +
      '<g transform="translate(' + x + ',' + (y - 30) + ')"><g id="bl-lang" style="transform:scale(.22)"><g class="bl-lobog">' +
        '<path d="M-30 0 Q-38 -40 -14 -62 Q-12 -36 0 -48 Q4 -80 22 -88 Q16 -56 34 -38 Q40 -16 30 0Z" fill="#ff9a4a" stroke="' + BL_K + '" stroke-width="2.5"/>' +
        '<path d="M-14 0 Q-18 -24 -4 -36 Q0 -20 8 -28 Q14 -14 14 0Z" fill="#ffe27a"/></g></g></g>'; },
  targyak: [
    { nev: "lisztes zsák", x: 790, y: 336, rx: 40, ry: 46, all: [860, 380], rajz: function (m) { return '<path d="M-34 34 Q-42 -10 -22 -30 L-12 -40 H12 L22 -30 Q42 -10 34 34Z" ' + blAttr(m, "#f6ead6") + '/>' +
      (m === "korv" ? '' : '<path d="M-14 -34 H14" stroke="#c48f4a" stroke-width="4"/><circle cx="-6" cy="-48" r="7" fill="#fffaf2" opacity=".9"/><circle cx="6" cy="-54" r="5" fill="#fffaf2" opacity=".8"/><path d="M-12 4 q12 -10 24 0" stroke="#e8dcc8" stroke-width="3" fill="none"/>'); } },
    { nev: "kenyereskosár", x: 920, y: 352, rx: 52, ry: 30, all: [800, 380], rajz: function (m) { return (m === "korv" ? '' : '<ellipse cx="-14" cy="-10" rx="24" ry="13" ' + blKesz("#d99a4a") + '/><ellipse cx="16" cy="-14" rx="22" ry="12" ' + blKesz("#e8b36a") + '/><path d="M-22 -14 l6 -4 M-10 -16 l6 -4 M10 -18 l6 -4" stroke="#a8764f" stroke-width="2"/>') +
      '<path d="M-48 -2 Q-44 22 0 22 Q44 22 48 -2Z" ' + blAttr(m, "#c9a070") + '/>'; } },
    { nev: "tányéros polc", x: 1080, y: 196, rx: 90, ry: 36, all: [980, 380], rajz: function (m) { return (m === "korv" ? '' :
      [[-56, "#8aa6c8"], [-20, "#fffaf2"], [16, "#e88a6a"], [52, "#fffaf2"]].map(function (c) { return '<circle cx="' + c[0] + '" cy="-12" r="17" ' + blKesz(c[1]) + '/><circle cx="' + c[0] + '" cy="-12" r="8" fill="none" stroke="' + BL_K + '" stroke-width="1.5"/>'; }).join('') +
      '<path d="M-70 18 l12 20 M70 18 l-12 20" stroke="#a8764f" stroke-width="6" stroke-linecap="round"/>') + '<rect x="-90" y="6" width="180" height="12" rx="4" ' + blAttr(m, "#a8764f") + '/>'; } },
    { nev: "dagasztóteknő", x: 1080, y: 340, rx: 66, ry: 34, all: [1000, 380], rajz: function (m) { return (m === "korv" ? '' : '<path d="M-44 0 L-52 34 M44 0 L52 34" stroke="#a8764f" stroke-width="6" stroke-linecap="round"/><ellipse cx="0" cy="-12" rx="34" ry="8" fill="#f6ead6" stroke="' + BL_K + '" stroke-width="2"/>') +
      '<path d="M-62 -14 Q-50 10 0 10 Q50 10 62 -14Z" ' + blAttr(m, "#c9a070") + '/>'; } },
    { nev: "szalmazsák kockás pléddel", x: 330, y: 378, rx: 124, ry: 28, all: [500, 380], fekhely: true, rajz: function (m) { return '<ellipse rx="124" ry="28" ' + blAttr(m, "#f2d58a") + '/>' +
      (m === "korv" ? '' : '<path d="M-114 4 l10 -6 M-90 10 l8 -8 M100 6 l8 -8" stroke="#d9b24a" stroke-width="3"/>' +
      '<path d="M-50 -18 H100 Q108 0 96 12 H-40 Q-56 0 -50 -18Z" fill="#f59bb0" stroke="' + BL_K + '" stroke-width="2.5"/><path d="M-30 -18 V12 M0 -18 V12 M30 -18 V12 M60 -18 V12 M-50 -4 H104" stroke="#d9555f" stroke-width="3"/>' +
      '<ellipse cx="-84" cy="-12" rx="30" ry="13" fill="#fffaf2" stroke="' + BL_K + '" stroke-width="2"/>'); } }
  ],
  aprosagok: [
    { nev: "fokhagymafüzér", x: 450, y: 170, rajz: function () { var s = '<path d="M450 96 V230" stroke="#c9a070" stroke-width="3"/>'; for (var y = 120; y < 230; y += 22) s += '<path d="M' + (450 + (y % 44 ? -10 : 10)) + ' ' + y + ' q-12 0 -12 10 q0 12 12 12 q12 0 12 -12 q0 -10 -12 -10z" ' + blKesz("#fffaf2") + '/>'; return s; } },
    { nev: "fakanalak a csuporban", x: 728, y: 318, rajz: function () { return '<path d="M712 304 l-10 -40 M728 302 V256 M744 304 l10 -40" stroke="#a8764f" stroke-width="5" stroke-linecap="round"/><ellipse cx="702" cy="262" rx="6" ry="9" fill="#c9a070" stroke="' + BL_K + '" stroke-width="1.5"/><ellipse cx="754" cy="262" rx="6" ry="9" fill="#c9a070" stroke="' + BL_K + '" stroke-width="1.5"/>' +
      '<path d="M710 338 L706 300 H750 L746 338Z" ' + blKesz("#8fc4a0") + '/>'; } },
    { nev: "kötény a szögön", x: 250, y: 260, rajz: function () { return '<circle cx="250" cy="214" r="4" fill="' + BL_K + '"/><path d="M250 214 L234 232 M250 214 L266 232" stroke="' + BL_K + '" stroke-width="2"/><path d="M234 232 H266 L276 250 L270 306 H230 L224 250Z" ' + blKesz("#f59bb0") + '/><rect x="238" y="270" width="24" height="18" rx="3" fill="#fffaf2" stroke="' + BL_K + '" stroke-width="2"/><circle cx="244" cy="246" r="3" fill="#fffaf2"/><circle cx="258" cy="252" r="3" fill="#fffaf2"/>'; } },
    { nev: "mézes csuprok", x: 880, y: 264, rajz: function () { var s = '<rect x="818" y="262" width="124" height="12" rx="4" ' + blKesz("#c9a070") + '/>';
      [[846, 22], [880, 28], [914, 20]].forEach(function (c) { s += '<path d="M' + (c[0] - 12) + ' 262 V' + (262 - c[1] + 6) + ' Q' + c[0] + ' ' + (262 - c[1] - 4) + ' ' + (c[0] + 12) + ' ' + (262 - c[1] + 6) + ' V262Z" ' + blKesz("#f2c14e") + '/><path d="M' + (c[0] - 12) + ' ' + (262 - c[1] + 6) + ' h24" stroke="#fffaf2" stroke-width="3"/>'; }); return s; } },
    { nev: "paprikafüzér", x: 760, y: 150, rajz: function () { var s = '<path d="M760 70 V220" stroke="#5f9a5a" stroke-width="3"/>'; for (var y = 90; y < 220; y += 18) s += '<path d="M760 ' + y + ' q' + (y % 36 ? -16 : 16) + ' 4 ' + (y % 36 ? -10 : 10) + ' 22 q' + (y % 36 ? 2 : -2) + ' -12 0 -22z" ' + blKesz("#d9555f") + '/>'; return s; } },
    { nev: "kockás függöny", x: 880, y: 196, rajz: function () { var s = '<path d="M810 140 H950" stroke="#a8764f" stroke-width="5" stroke-linecap="round"/>';
      [[814, 846, 820], [946, 914, 940]].forEach(function (c) { s += '<path d="M' + c[0] + ' 140 Q' + (c[0] + (c[1] - c[0]) * .3) + ' 200 ' + c[2] + ' 258 L' + c[1] + ' 240 Q' + (c[1] + (c[0] - c[1]) * .1) + ' 196 ' + c[1] + ' 140Z" ' + blKesz("#fffaf2") + '/>' +
        '<path d="M' + ((c[0] + c[1]) / 2) + ' 142 V246 M' + c[0] + ' 170 H' + c[1] + ' M' + c[0] + ' 205 H' + c[1] + '" stroke="#d9555f" stroke-width="4" opacity=".8"/>'; }); return s; } },
    { nev: "rézlábas", x: 370, y: 230, rajz: function () { return '<circle cx="370" cy="200" r="4" fill="' + BL_K + '"/><path d="M370 204 V214" stroke="' + BL_K + '" stroke-width="2"/><path d="M370 214 V196" stroke="#c9733a" stroke-width="7" stroke-linecap="round"/><circle cx="370" cy="244" r="28" ' + blKesz("#e8904a") + '/><path d="M356 232 q8 -8 18 -6" stroke="#ffd9a0" stroke-width="4" fill="none" stroke-linecap="round"/>'; } },
    { nev: "seprű a sarokban", x: 1170, y: 300, rajz: function () { return '<path d="M1150 210 L1176 330" stroke="#a8764f" stroke-width="6" stroke-linecap="round"/><path d="M1162 322 L1192 316 L1206 372 L1164 378Z" ' + blKesz("#f2d58a") + '/><path d="M1172 330 l4 44 M1184 326 l8 46 M1194 322 l10 48" stroke="#d9b24a" stroke-width="2"/>'; } }
  ]
}];
/* ═════ 🌳 AZ ÖREG TÖLGY (bontas-felmondas) — DARABOS MÓD (Matekos\allomasok-16a-tolgy-rajzterv.html 1A 2A 3A 4A +
   Matekos\allomasok-16a-tolgy-darabos-rajzterv.html 1A 2A, producer 11-28) ═════
   `darabos: true`: nincs 5 visszatérő tárgy. Teljes végigjátszásonként EGY új tárgy épül, állomásonként egy darab
   (4 állomás = 4 darab; az újonc rövid pályáján 3, a 4. darab csak díszítés). A kész tárgy a szobában marad: ez a
   szoba aprósága (8 db, sorrendben; utána kis ajtó, ha lesz 2. szoba). Félbehagyott tárgy nem marad meg (6A).
   A fekhely (mohás fészek) az elejétől kész, a cél a csillagboltozat: a felmondás bogarai a kész darab után a
   boltozatra szállnak és ott maradnak. A felmondás alatt: annyi bogár ül jobbra, amennyi a szám, minden jó sorra
   egy átröppen balra (beírásnál soronként, hangos felmondásnál a siker után, ~0,6 mp/sor). Hibánál semmi nem mozdul.
   Kerülő: a bogarak lilák lesznek, a darab lilás (nem röppennek át). */
function tlA(m, c) {   /* a darabok kicsik: a körvonaluk erősebb, mint a gombaházak bútoraié */
  return m === "korv" ? 'fill="#fff6ea" fill-opacity=".6" stroke="#5a4a7a" stroke-width="3" stroke-dasharray="5 4"' : blAttr(m, c);
}
function tlV(m, c, w) {   /* vonal-darab (kötél, fül, zsinór): körvonalként szaggatott */
  return m === "korv" ? 'fill="none" stroke="#5a4a7a" stroke-opacity=".85" stroke-width="' + Math.max(3, w * .6).toFixed(1) + '" stroke-dasharray="6 5" stroke-linecap="round"'
    : 'fill="none" stroke="' + (m === "lila" ? "#b89ae0" : c) + '" stroke-width="' + w + '" stroke-linecap="round"';
}
function tlR(m, s) { return m === "korv" ? '' : s; }   /* részlet: körvonalnál nincs */
function tlMakk(m, x, y, s) { return '<g transform="translate(' + x + ',' + y + ') scale(' + (s || 1) + ')"><ellipse rx="9" ry="12" ' + tlA(m, "#c98a5a") + '/>' + tlR(m, '<path d="M-10 -5 q10 -12 20 0Z" fill="#8a5e40" stroke="' + BL_K + '" stroke-width="2.5"/>') + '</g>'; }
function tlLevel(m, x, y, r, c) { return '<path transform="translate(' + x + ',' + y + ') rotate(' + r + ')" d="M0 0 q-12 -8 -8 -18 q6 2 8 -8 q2 10 8 8 q4 10 -8 18Z" ' + tlA(m, c || "#8fc48a") + '/>'; }
/* a 8 tárgy: x,y = a darabok közös origója (alja-közepe), ox/oy = a közép eltolása, w/h = méret, all = itt áll az unikornis */
var TOLGY_TARGY = [
  { nev: "makk-kosár", x: 285, y: 372, oy: -52, w: 130, h: 104, all: [410, 382], d: [
    function (m) { return '<path d="M-50 0 Q-58 -26 -50 -40 H50 Q58 -26 50 0Z" ' + tlA(m, "#d8b48a") + '/>' + tlR(m, '<path d="M-52 -20 H52 M-30 -40 V0 M0 -40 V0 M30 -40 V0" stroke="#b5804a" stroke-width="2.5" fill="none"/>'); },
    function (m) { return '<path d="M-40 -40 Q0 -104 40 -40" ' + tlV(m, "#a8764f", 8) + '/>'; },
    function (m) { return tlMakk(m, -24, -46) + tlMakk(m, 0, -52) + tlMakk(m, 24, -46); },
    function (m) { return tlLevel(m, 50, -30, 30) + tlLevel(m, 60, -22, 80, "#e8b04a"); }] },
  { nev: "kéreg-polc", x: 850, y: 252, oy: -7, w: 200, h: 102, all: [720, 382], d: [
    function (m) { return '<path d="M-95 0 H95 V-14 H-95Z" ' + tlA(m, "#a8764f") + '/>'; },
    function (m) { return '<path d="M-60 0 Q-62 30 -40 44 M60 0 Q62 30 40 44" ' + tlV(m, "#8a5e40", 8) + '/>'; },
    function (m) { return [-55, 0, 55].map(function (x) { return '<path d="M' + (x - 6) + ' -14 V-32 H' + (x + 6) + ' V-14Z" ' + tlA(m, "#fff3d8") + '/><path d="M' + (x - 20) + ' -30 Q' + x + ' -58 ' + (x + 20) + ' -30Z" ' + tlA(m, "#e8913a") + '/>'; }).join(''); },
    function (m) { return '<path d="M-90 0 q6 30 -4 44 M-70 0 q-2 22 6 30 M88 0 q4 26 -4 38" ' + tlV(m, "#7fbf6a", 7) + '/>'; }] },
  { nev: "kötélhinta", x: 1070, y: 318, oy: -98, w: 110, h: 200, bog: 284, all: [960, 382], d: [
    function (m) { return '<path d="M-36 -10 V-196 M36 -10 V-196" ' + tlV(m, "#c99a6a", 5) + '/><path d="M-50 -196 H50" ' + tlV(m, "#8a5e40", 12) + '/>'; },
    function (m) { return '<path d="M-50 0 H50 V-12 H-50Z" ' + tlA(m, "#c99a6a") + '/>'; },
    function (m) { return '<ellipse cx="0" cy="-16" rx="40" ry="10" ' + tlA(m, "#a7d99a") + '/>'; },
    function (m) { return [-150, -110, -70].map(function (y) { return '<circle cx="-36" cy="' + y + '" r="7" ' + tlA(m, "#f59bb0") + '/><circle cx="36" cy="' + (y + 20) + '" r="7" ' + tlA(m, "#fcd24a") + '/>'; }).join(''); }] },
  { nev: "tönk-asztal", x: 830, y: 372, oy: -43, w: 130, h: 86, all: [700, 382], d: [
    function (m) { return '<path d="M-26 0 V-50 H26 V0 Q40 2 44 0 H-44 Q-40 2 -26 0Z" ' + tlA(m, "#a8764f") + '/>' + tlR(m, '<path d="M-12 -44 V-6 M10 -46 V-8" stroke="#8a5e40" stroke-width="2"/>'); },
    function (m) { return '<ellipse cx="0" cy="-54" rx="60" ry="12" ' + tlA(m, "#d8b48a") + '/>' + tlR(m, '<ellipse cx="0" cy="-55" rx="34" ry="6" fill="none" stroke="#b5804a" stroke-width="2"/>'); },
    function (m) { return [-30, 8].map(function (x) { return '<path d="M' + (x - 10) + ' -62 h20 q0 14 -10 14 q-10 0 -10 -14Z" ' + tlA(m, "#8a5e40") + '/>'; }).join(''); },
    function (m) { return tlR(m, '<path d="M38 -60 V-78" stroke="#6fae6a" stroke-width="3"/>') + '<circle cx="38" cy="-82" r="7" ' + tlA(m, "#f59bb0") + '/><path d="M32 -66 h12 v8 h-12Z" ' + tlA(m, "#cfe6f4") + '/>'; }] },
  { nev: "gomba-szék", x: 395, y: 372, oy: -44, w: 96, h: 88, all: [510, 382], d: [
    function (m) { return '<path d="M-14 0 V-44 H14 V0Z" ' + tlA(m, "#fff3d8") + '/>'; },
    function (m) { return '<path d="M-44 -42 Q-40 -80 0 -82 Q40 -80 44 -42Z" ' + tlA(m, "#e8746a") + '/>'; },
    function (m) { return '<ellipse cx="0" cy="-80" rx="26" ry="8" ' + tlA(m, "#fff6ea") + '/>'; },
    function (m) { return '<circle cx="-24" cy="-56" r="6" ' + tlA(m, "#fff") + '/><circle cx="22" cy="-60" r="5" ' + tlA(m, "#fff") + '/><circle cx="0" cy="-50" r="4" ' + tlA(m, "#fff") + '/>'; }] },
  { nev: "lampion-füzér", x: 330, y: 236, ox: 115, oy: 25, w: 260, h: 70, all: [480, 382], d: [
    function (m) { return '<path d="M0 0 Q115 40 230 0" ' + tlV(m, "#a8764f", 4) + '/>'; },
    function (m) { return [40, 95, 150, 200].map(function (x) { var y = Math.round(40 * (1 - Math.pow((x - 115) / 115, 2)) * .9);
      return tlR(m, '<path d="M' + x + ' ' + y + ' v8" stroke="#a8764f" stroke-width="2"/>') + '<ellipse class="bl-pislog" cx="' + x + '" cy="' + (y + 22) + '" rx="12" ry="15" ' + tlA(m, "#fcd24a") + '/>'; }).join(''); },
    function (m) { return tlLevel(m, 68, 20, 160) + tlLevel(m, 122, 30, 200, "#e8b04a") + tlLevel(m, 175, 22, 150); },
    function (m) { return '<path d="M0 0 l-10 22 l10 -6 l8 8Z M230 0 l10 22 l-10 -6 l-8 8Z" ' + tlA(m, "#c9a8e6") + '/>'; }] },
  { nev: "kéreg-komód", x: 980, y: 372, oy: -46, w: 120, h: 100, all: [860, 382], d: [
    function (m) { return '<path d="M-55 0 V-78 H55 V0Z" ' + tlA(m, "#a8764f") + '/>'; },
    function (m) { return '<path d="M-46 -70 H46 V-44 H-46Z M-46 -36 H46 V-8 H-46Z" ' + tlA(m, "#c99a6a") + '/>'; },
    function (m) { return tlMakk(m, 0, -56, .75) + tlMakk(m, 0, -21, .75); },
    function (m) { return '<path d="M-58 -78 Q0 -92 58 -78 L52 -70 Q0 -80 -52 -70Z" ' + tlA(m, "#a7d99a") + '/>' + tlR(m, '<path d="M30 -84 v-10" stroke="#fff3d8" stroke-width="5"/><path d="M22 -94 q8 -12 16 0Z" fill="#e8746a" stroke="' + BL_K + '" stroke-width="2.5"/>'); }] },
  { nev: "falikép", x: 250, y: 252, oy: -46, w: 90, h: 92, all: [380, 382], d: [
    function (m) { return '<path d="M-40 0 V-62 H40 V0Z M-30 -10 V-52 H30 V-10Z" fill-rule="evenodd" ' + tlA(m, "#8a5e40") + '/>'; },
    function (m) { return '<path d="M-30 -10 V-52 H30 V-10Z" ' + tlA(m, "#e4f2dc") + '/>'; },
    function (m) { return tlR(m, '<path d="M0 -14 V-28" stroke="#8a5e40" stroke-width="5"/><path d="M-26 -12 H26" stroke="#a7d99a" stroke-width="4"/>') + '<circle cx="0" cy="-36" r="12" ' + tlA(m, "#6fae6a") + '/>'; },
    function (m) { return '<path d="M-16 -62 L0 -84 L16 -62" ' + tlV(m, "#c9a8e6", 4) + '/><circle cx="0" cy="-86" r="6" ' + tlA(m, "#c9a8e6") + '/>'; }] }
];
/* a boltozat csillag-helyei (a szentjánosbogarak itt maradnak); az első 3 az elejétől pislog */
var TOLGY_CS = [[360, 110], [860, 100], [540, 100], [260, 160], [990, 195], [420, 140], [780, 140], [660, 112], [600, 140], [320, 190], [840, 196], [500, 170], [700, 176], [220, 206],
  [1010, 165], [400, 200], [770, 206], [560, 196], [300, 130], [740, 70], [460, 190], [640, 66], [620, 180], [380, 84], [810, 84], [480, 110], [720, 100], [200, 190], [460, 60], [600, 90]];
function tlCsillag(x, y) { return '<g class="bl-pislog" style="animation-delay:-' + ((x * 7 + y) % 35 / 10).toFixed(1) + 's"><circle cx="' + x + '" cy="' + y + '" r="11" fill="#fff3b0" opacity=".55"/><circle cx="' + x + '" cy="' + y + '" r="4.5" fill="#fcd24a"/></g>'; }
var TOLGY_URES = 'M40 395 Q20 230 200 110 Q420 -20 600 -20 Q780 -20 1000 110 Q1180 230 1160 395Z';
BELSO.tolgy = {
  darabos: true, bontasos: true,   /* bontasos: a felmondás bogarai a boltozatra (a réten nincs, ott a szokásos bogarak) */
  fal: "#f0d6ac", padlo: "#b07a50",
  hideg: ["#3c2f5e", 0.30], meleg: ["#ffd27a", 0.16],
  hatter: function () {   /* a törzs ürege: kéreg-ív körben, világos belső fa, sötét boltozat fönt, gyökér-moha padló, boltíves ajtó, kész mohás fészek */
    var s = '<rect width="1200" height="560" fill="#8a5e40"/>';
    for (var i = 0; i < 10; i++) s += '<path d="M' + (i * 130 + 20) + ' 0 q-14 140 6 280 q10 140 -4 280" stroke="#6e4630" stroke-width="4" fill="none" opacity=".6"/>';
    s += '<path d="' + TOLGY_URES + '" fill="#f0d6ac" stroke="' + BL_K + '" stroke-width="5"/>';
    for (var g = 0; g < 9; g++) { var x = 150 + g * 112; s += '<path d="M' + x + ' 395 Q' + (x + (g % 2 ? 18 : -18)) + ' 260 ' + (x + (g - 4) * 14) + ' 110" stroke="#dcb886" stroke-width="3" fill="none"/>'; }
    s += '<path d="M150 230 Q160 120 320 60 Q460 6 600 6 Q740 6 880 60 Q1040 120 1050 230 Q600 150 150 230Z" fill="#43375e" stroke="' + BL_K + '" stroke-width="3"/>' +
      '<path d="M40 395 Q160 352 300 366 Q420 346 600 360 Q780 344 900 364 Q1040 350 1160 395 V560 H40Z" fill="#b07a50" stroke="' + BL_K + '" stroke-width="4"/>' +
      '<path d="M70 392 q60 -24 120 -6 M420 380 q70 -20 140 -2 M760 378 q80 -22 160 0 M1010 388 q50 -16 110 0" stroke="#a7d99a" stroke-width="12" fill="none" stroke-linecap="round"/>' +
      '<g id="bl-ajto"><path d="M70 372 V250 Q125 196 180 250 V372Z" fill="#c98a5a" stroke="' + BL_K + '" stroke-width="4"/><path d="M125 222 V372" stroke="#a8764f" stroke-width="3"/><circle cx="160" cy="312" r="6" fill="#f2c14e" stroke="' + BL_K + '" stroke-width="1.5"/></g>' +
      '<g transform="translate(600,378)"><ellipse cx="0" cy="-14" rx="140" ry="30" ' + blKesz("#8fc48a") + '/><path d="M-120 -24 q30 -18 60 -4 q30 -16 60 0 q30 -16 60 0 q24 -12 54 4" stroke="#6fae6a" stroke-width="7" fill="none" stroke-linecap="round"/></g>';
    return s;
  },
  ablakok: [[930, 128, 44, "#8a5e40"]],   /* a kerek odú-ablak: kintről a sötét odú */
  ajto: [200, 380], kint: [125, 372],
  lampa: [600, 120], feny: { x: 600, y: 170, r: 430, sk: 0.18 },
  fekhely: { x: 600, y: 372 },   /* a mohás fészek (a hátterben, kész) */
  cel: function () {   /* a csillagboltozat: az első 3 bogár, a többi a pálya alatt száll ide (#bl-csillagok) */
    var s = '<g id="bl-csillagok">';
    for (var i = 0; i < 3; i++) s += tlCsillag(TOLGY_CS[i][0], TOLGY_CS[i][1]);
    return s + '</g>';
  },
  targyak: [],
  darabTargyak: TOLGY_TARGY,
  aprosagok: TOLGY_TARGY.map(function (o, i) {   /* a kész tárgy = a szoba aprósága (mind a 4 darab) */
    return { nev: o.nev, x: o.x + (o.ox || 0), y: o.y + o.oy, rajz: function () {
      return '<g transform="translate(' + o.x + ',' + o.y + ')">' + o.d.map(function (f) { return f("kesz"); }).join('') + '</g>'; } };
  })
};
/* napszakok: az ablak ege, a nap/hold, a szoba színezése (tint), a napfolt hossza; este a cél körül meleg fény (izzik) */
var BL_NAPSZAK = ["reggel", "del", "delutan", "este"];
var BL_EG = {
  reggel:  { eg: "#ffe9c9", nap: [-.45, .2], napc: "#ffd36a", tint: ["#fff2c0", .14], folt: 1 },
  del:     { eg: "#cfe9f7", nap: [.1, -.45], napc: "#ffe27a", tint: null },
  delutan: { eg: "#ffdcae", nap: [.45, .1], napc: "#ffb85a", tint: ["#ffcf80", .13], folt: 1.4 },
  este:    { eg: "#d9c4f0", eg2: "#ffc89a", hold: 1, tint: ["#9a7ac8", .16], izzik: 1 }   /* arany-lila alkony, világos marad (6A) */
};
/* az évszak a valódi naptárból: tél (dec–feb) hó, tavasz szirom, ősz falevél; nyáron csak tiszta / felhős / eső */
function blIdoKeszlet(d) {
  var h = (d || new Date()).getMonth() + 1, k = ["tiszta", "felhos", "eso"];
  if (h === 12 || h <= 2) k.push("ho", "ho"); else if (h >= 9 && h <= 11) k.push("level", "level"); else if (h >= 3 && h <= 5) k.push("szirom", "szirom");
  return k;
}
function blLakas(kulcs) {
  var p = P(); if (!p.lakas) p.lakas = {};
  var L = p.lakas[kulcs] || (p.lakas[kulcs] = { lakott: 0, ns: "", ido: "", csillan: null, benezett: false });
  if (typeof L.lakott !== "number") L.lakott = 0;
  if (typeof L.benezett !== "boolean") L.benezett = false;   /* 16a kis ajtó: az első átbújás megvolt-e („Nézzünk be!”) */
  return L;
}
/* egyszer, a pálya indulásakor (belsoSVG): a következő napszak + egy MÁSIK időjárás, mint legutóbb; elmenti */
function blNapValaszt(kulcs) {
  if (J && J.blNap && J.blNap.haz === kulcs) return J.blNap;
  var L = blLakas(kulcs), ns, ido;
  if (!L.ns) { ns = "del"; ido = "tiszta"; }   /* az első belépés olyan, mint eddig */
  else {
    ns = BL_NAPSZAK[(BL_NAPSZAK.indexOf(L.ns) + 1) % BL_NAPSZAK.length];
    var k = blIdoKeszlet().filter(function (x) { return x !== L.ido; });
    ido = k[Math.floor(Math.random() * k.length)];
  }
  L.ns = ns; L.ido = ido;
  var v = { haz: kulcs, ns: ns, ido: ido };
  if (J) J.blNap = v;
  return v;
}
/* egy ablak a napszakkal és az időjárással; az eső/hó/levél apró, nyugodt mozgás (nem óra: a pálya alatt nem változik) */
function blAblakIdo(a, ns, ido, id) {
  var x = a[0], y = a[1], r = a[2], E = BL_EG[ns], mozog = !nyugiMod(), s = '<clipPath id="' + id + '"><circle cx="' + x + '" cy="' + y + '" r="' + (r - 4) + '"/></clipPath><g clip-path="url(#' + id + ')" pointer-events="none">';
  var eg = ido === "eso" ? "#c3ced9" : ido === "ho" ? "#e3e9f1" : E.eg;
  s += '<rect x="' + (x - r) + '" y="' + (y - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="' + eg + '"/>';
  if (E.eg2 && ido !== "eso") s += '<rect x="' + (x - r) + '" y="' + (y + r * .1) + '" width="' + 2 * r + '" height="' + r + '" fill="' + E.eg2 + '" opacity=".8"/>';
  if (E.nap && ido !== "eso") s += '<circle cx="' + (x + E.nap[0] * r).toFixed(1) + '" cy="' + (y + E.nap[1] * r).toFixed(1) + '" r="' + (r * .26).toFixed(1) + '" fill="' + E.napc + '"/>';
  if (E.hold) { s += '<circle cx="' + (x + r * .35) + '" cy="' + (y - r * .4) + '" r="' + r * .18 + '" fill="#fffaf2"/><circle cx="' + (x + r * .43) + '" cy="' + (y - r * .46) + '" r="' + r * .16 + '" fill="' + (ido === "eso" ? eg : E.eg) + '"/>';
    [[-.4, -.5], [-.1, -.2], [.1, -.6]].forEach(function (p) { s += '<circle cx="' + (x + p[0] * r) + '" cy="' + (y + p[1] * r) + '" r="2.2" fill="#fffaf2"/>'; }); }
  if (ido === "felhos") [[-.35, -.35, 1], [.3, -.1, .8]].forEach(function (c, i) {
    var cx = x + c[0] * r, cy = y + c[1] * r, m = r * .22 * c[2];
    s += '<g>' + (mozog ? '<animateTransform attributeName="transform" type="translate" values="0 0;' + (i ? -6 : 6) + ' 0;0 0" dur="' + (9 + i * 3) + 's" repeatCount="indefinite"/>' : '') +
      '<ellipse cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" rx="' + (m * 2).toFixed(1) + '" ry="' + m.toFixed(1) + '" fill="#fffaf2"/><circle cx="' + (cx - m * .5).toFixed(1) + '" cy="' + (cy - m * .5).toFixed(1) + '" r="' + (m * .9).toFixed(1) + '" fill="#fffaf2"/></g>'; });
  s += '<path d="M' + (x - r) + ' ' + (y + r * .55) + ' Q' + (x - r * .3) + ' ' + (y + r * .05) + ' ' + (x + r * .2) + ' ' + (y + r * .4) + ' Q' + (x + r * .6) + ' ' + (y + r * .1) + ' ' + (x + r) + ' ' + (y + r * .45) + ' V' + (y + r) + ' H' + (x - r) + 'Z" fill="' + (ido === "ho" ? "#fffaf2" : ns === "este" ? "#8fb48a" : "#a7d99a") + '"/>';
  /* hulló dolgok: a pont fölülről lefelé (vagy ferdén) vándorol, eltolt kezdéssel; mozgás nélkül csak állnak */
  var hull = function (db, dur, dx, rajz) {
    for (var i = 0; i < db; i++) {
      var hx = x - r + ((i * 37 + 11) % (2 * r)), hy = y - r + ((i * 53 + 7) % (2 * r));
      s += '<g>' + (mozog ? '<animateTransform attributeName="transform" type="translate" from="' + (-dx / 2) + ' ' + (-r) + '" to="' + (dx / 2) + ' ' + r + '" dur="' + dur + 's" begin="-' + (i * dur / db).toFixed(2) + 's" repeatCount="indefinite"/>' : '') + rajz(hx, hy, i) + '</g>';
    }
  };
  if (ido === "eso") hull(9, 1.1, -10, function (hx, hy) { return '<path d="M' + hx + ' ' + hy + ' l-5 14" stroke="#7d93ad" stroke-width="3" stroke-linecap="round"/>'; });
  if (ido === "ho") hull(12, 4.5, 14, function (hx, hy) { return '<circle cx="' + hx + '" cy="' + hy + '" r="3.4" fill="#fff" stroke="#c9d3e0" stroke-width="1"/>'; });
  if (ido === "level" || ido === "szirom") hull(4, 5.5, 40, function (hx, hy, i) {
    var c = ido === "level" ? ["#e88a4a", "#f2c14e", "#d9555f", "#e8b36a"][i] : ["#f59bb0", "#fffaf2", "#f7c6d4", "#f59bb0"][i];
    return '<path d="M' + hx + ' ' + hy + ' q8 -10 14 0 q-6 10 -14 0z" fill="' + c + '" stroke="' + BL_K + '" stroke-width="1.5"/>'; });
  s += '</g><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + a[3] + '" stroke-width="10"/>' +
    '<path d="M' + x + ' ' + (y - r) + ' V' + (y + r) + ' M' + (x - r) + ' ' + y + ' H' + (x + r) + '" stroke="' + a[3] + '" stroke-width="5"/>' +
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + BL_K + '" stroke-width="2.5"/>';
  return s;
}
function blFenyfolt(a, E) {   /* napfolt: az ablakból a padlóra */
  var x = a[0], y = a[1], r = a[2], d = x > 600 ? -1 : 1, L = 260 * E.folt;
  return '<path d="M' + x + ' ' + (y - r * .8) + ' L' + x + ' ' + (y + r * .8) + ' L' + (x + d * L) + ' 470 L' + (x + d * (L + 150)) + ' 430 Z" fill="#fff6c8" opacity=".33"/>' +
    '<ellipse cx="' + (x + d * (L + 60)) + '" cy="448" rx="95" ry="20" fill="#fff6c8" opacity=".5"/>';
}
/* az ablakok + a szoba napszak-fénye (a háttér fölé, a cél alá) */
function blNapRetegek(H, v, kulcs) {
  var E = BL_EG[v.ns], A = H.ablakok || [], s = '';
  A.forEach(function (a, i) { s += blAblakIdo(a, v.ns, v.ido, "bl-ab-" + kulcs + i); });
  s += '<g pointer-events="none">';
  if (E.tint) s += '<rect width="1200" height="560" fill="' + E.tint[0] + '" opacity="' + E.tint[1] + '"/>';
  if (v.ido === "eso") s += '<rect width="1200" height="560" fill="#8aa0b8" opacity="' + (v.ns === "este" ? ".05" : ".10") + '"/>';   /* este + eső: ne legyen szürke (este is világos) */
  if (v.ido === "ho") s += '<rect width="1200" height="560" fill="#e8f0fa" opacity=".08"/>';
  if (E.folt && A.length && v.ido !== "eso") s += blFenyfolt(A[A.length - 1], E);
  return s + '</g>';
}
function blEstiFeny(H, v) {   /* este a cél körül meleg fény: a lámpa és a kályha ilyenkor a legszebb */
  if (!BL_EG[v.ns].izzik) return '';
  return '<circle cx="' + H.lampa[0] + '" cy="' + H.lampa[1] + '" r="230" fill="url(#bl-este-g)" pointer-events="none"/>';
}
/* a már megszerzett apróságok (a hátralévő helye nem látszik) */
/* ebben a szobában hány van: a teljes végigjátszások, mínusz az előző szobák apróságai (H.alap), legfeljebb 8 */
function blAproSzam(H, L) { return Math.max(0, Math.min(L.lakott - (H.alap || 0), (H.aprosagok || []).length)); }
function blAproSVG(H, L, kihagy) {   /* kihagy: 🌳 a most újraépülő tárgy (ha mind a 8 kész, és nincs újabb szoba) */
  var s = '', n = blAproSzam(H, L);
  for (var i = 0; i < n; i++) if (i !== kihagy) s += '<g data-apro="' + i + '">' + H.aprosagok[i].rajz() + '</g>';
  return s;
}
function blCsillanGyuru(x, y) {
  return '<g class="bl-csillan" pointer-events="none" transform="translate(' + x + ',' + y + ')"><g class="bl-csillan-a"><circle r="62" fill="none" stroke="#fff3b0" stroke-width="10" opacity=".75"/><circle r="62" fill="none" stroke="#f2c14e" stroke-width="2.5" stroke-dasharray="4 8"/></g></g>';   /* az animáció a belső g-n: a CSS-transform nem írja felül a helyét (eddig a bal felső sarokban villant) */
}
/* belépéskor: a legújabb apróság egyszer megcsillan („megmaradt!”) */
function blBelepCsillan() {
  var L = blLakas(J.palya.belso), H = BL.haz, i = L.csillan == null ? null : L.csillan - (H.alap || 0);   /* csillan: a ház-szintű sorszám */
  if (i == null) return;
  if (i < 0 || i >= blAproSzam(H, L)) { if (i < 0) L.csillan = null; return; }   /* egy előző szobáé volt: már nem csillan */
  L.csillan = null;
  var A = H.aprosagok[i], g = blEl("bl-apro"); if (!g) return;
  setTimeout(function () { if (g.isConnected) { g.insertAdjacentHTML("beforeend", blCsillanGyuru(A.x, A.y)); hangCsilla(); setTimeout(function () { var c = g.querySelector(".bl-csillan"); if (c) c.remove(); }, 2600); } }, 900);
}
/* 🐉 esőben a kissárkány az ablakhoz repül és kinéz, aztán visszajön */
function blKolyokAblakhoz() {
  var A = BL.haz.ablakok; if (!A || !A.length) return;
  var a = A[A.length - 1];
  setTimeout(function () {
    if (typeof _ks === "undefined" || !_ks || !_ks.el.isConnected || _ks.oduba) return;
    var ks = _ks; ks.oduba = { x: a[0] - a[2] - 40, y: a[1] + 30, t0: Infinity, ablak: true };
    setTimeout(function () { if (ks.oduba && ks.oduba.ablak) ks.oduba = null; }, 4200);
  }, 1400);
}
/* 🍃 esőben (szabadtéren) a kissárkány a nagy levél alá száll, és ott marad; az unikornis is ott áll (blAll) */
function blEsoAlatt(H) {
  setTimeout(function () {
    if (typeof _ks === "undefined" || !_ks || !_ks.el.isConnected || _ks.oduba) return;
    _ks.oduba = { x: H.esoAlatt[0] + 84, y: H.esoAlatt[1] - 56, t0: Infinity };
  }, blGyors() ? 0 : 1400);
}
/* 🍃 TÁRGYKÉSZLET belépésenként (közös motor): a ház sorában keszlet: { fajtak: [...], db, targyak(negyes) → a futás tárgy-sora }.
   Egyszer, a pálya indulásakor választ db fajtát; amelyik legutóbb volt, az most kimarad (így a négyes sosem ismétlődik).
   Mentés: P().lakas[ház].keszlet = a legutóbbi négyes. */
function blKever(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
function blKeszletValaszt(kulcs, H) {
  if (J && J.blKeszlet && J.blKeszlet.haz === kulcs) return J.blKeszlet.negyes;
  var L = blLakas(kulcs), K = H.keszlet, elozo = Array.isArray(L.keszlet) ? L.keszlet : [];
  var friss = K.fajtak.filter(function (f) { return elozo.indexOf(f) < 0; });
  if (friss.length < K.db) friss = K.fajtak.slice();
  var n = blKever(friss).slice(0, K.db);
  L.keszlet = n;
  if (J) J.blKeszlet = { haz: kulcs, negyes: n };
  return n;
}
/* PÁLYA VÉGE, a lefekvés után: +1 teljes végigjátszás; ha van még apróság, egy szentjánosbogár berepíti, csillanással a helyére kerül.
   Csak utána jön a jutalomkép (kesz). */
function blUjApro(kesz) {
  var kulcs = J.palya.belso, H = BL.haz, L = blLakas(kulcs), i = blAproSzam(H, L), N = (H.aprosagok || []).length, S = blSzobak(kulcs);
  L.lakott++;
  var van = i < N;
  if (H.darabos) {   /* 🌳 a tárgy már a helyén van (a gyerek rakta ki): nincs berepülés, csak megmarad */
    if (van) L.csillan = (H.alap || 0) + i;
    ment();
    if (van && i === N - 1 && H.ajto2 && S.indexOf(H) + 1 < S.length) blAjtoNyilik(kesz); else if (kesz) kesz();
    return;
  }
  if (van) L.csillan = (H.alap || 0) + i;
  var nyit = van && i === N - 1 && H.ajto2 && S.indexOf(H) + 1 < S.length;   /* 1A: a szoba utolsó apróságával kinyílik a kis ajtó */
  ment();
  if (!van) { if (kesz) kesz(); return; }
  var tovabb = kesz;
  if (nyit) kesz = function () { blAjtoNyilik(tovabb); };
  var A = H.aprosagok[i], hova = blEl("bl-apro"), rep = blEl("bl-repul");
  var helyere = function () {
    if (!hova || !hova.isConnected) return;
    hova.insertAdjacentHTML("beforeend", '<g data-apro="' + i + '" class="bl-be">' + A.rajz() + '</g>' + blCsillanGyuru(A.x, A.y));
    hangCsilla();
    setTimeout(function () { if (kesz) kesz(); }, nyugiMod() || window.__UC_GYORS ? 200 : 1800);
  };
  if (!rep || nyugiMod() || window.__UC_GYORS) { helyere(); return; }
  var ab = (H.ablakok && H.ablakok.length) ? H.ablakok[H.ablakok.length - 1] : H.lampa;
  var g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.innerHTML = '<g transform="translate(' + (-A.x) + ',' + (-A.y) + ')" opacity=".9">' + A.rajz() + '</g>' + blBogarSVG(0, -46, true);
  rep.appendChild(g);
  blRepit(g, [ab[0], ab[1]], [A.x, A.y], 1300, function () { g.remove(); helyere(); }, [0.25, 1]);
}
var BL_CSS = '<style>' +
  '#bl-sotet{transition:opacity 1.2s ease}#bl-feny{transform-box:fill-box;transform-origin:center;transition:transform 1.2s ease,opacity 1.2s ease}' +
  '#bl-izzo{transition:fill 1s}#bl-meleg{transition:opacity 1.2s ease}' +
  '#bl-lang{transform-box:fill-box;transform-origin:50% 100%;transition:transform 1.2s ease}' +
  '.bl-lobog{animation:blLob 1.3s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes blLob{0%,100%{transform:scale(1,1)}50%{transform:scale(.95,1.07)}}' +
  '.bl-be{animation:blBe .6s ease-out}@keyframes blBe{from{opacity:0}to{opacity:1}}' +
  '.bl-lukt{animation:blLukt 1.1s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes blLukt{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}' +
  '.bl-dereng{animation:blDer 1.6s ease-in-out infinite}@keyframes blDer{0%,100%{opacity:.55}50%{opacity:1}}' +
  '.bl-villan{animation:blVil .9s ease-out}@keyframes blVil{0%{opacity:.4}30%{opacity:1;filter:drop-shadow(0 0 10px #fff3b0)}100%{opacity:.6}}' +
  '.bl-bogar-fenylik{animation:blBog 2.4s ease-in-out infinite}@keyframes blBog{0%,100%{opacity:.75}50%{opacity:1}}' +
  '.bl-ugrik{animation:blUgr .45s ease-out;transform-box:fill-box;transform-origin:center}@keyframes blUgr{0%{transform:translateY(0)}40%{transform:translateY(-14px)}100%{transform:translateY(0)}}' +
  '.bl-felirat{animation:blBe .4s ease-out}.bl-nyilik{animation:blBe 1.6s ease-out}' +
  '.bl-csillan-a{animation:blCs 1.2s ease-in-out 2;transform-box:fill-box;transform-origin:center}@keyframes blCs{0%{opacity:0;transform:scale(.6)}40%{opacity:1;transform:scale(1.05)}100%{opacity:0;transform:scale(1.2)}}' +
  '.bl-leng{animation:blLeng 3.2s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0}@keyframes blLeng{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}' +
  '.bl-ring{animation:blRing 4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes blRing{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}' +
  '.bl-goz{animation:blGoz 2.6s ease-in-out infinite}@keyframes blGoz{0%,100%{opacity:.25}50%{opacity:.9}}' +
  '.bl-pislog{animation:blPis 3.5s ease-in-out infinite}@keyframes blPis{0%,100%{opacity:1}50%{opacity:.78}}' +
  '.bl-madar{animation:blMad 7s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes blMad{0%,80%,100%{transform:translateY(0)}86%{transform:translateY(-5px)}92%{transform:translateY(0)}}' +
  '@media (prefers-reduced-motion:reduce){.bl-lukt,.bl-dereng,.bl-bogar-fenylik,.bl-be,.bl-lobog,.bl-leng,.bl-ring,.bl-goz,.bl-pislog,.bl-madar{animation:none}}' +
  '</style>';

/* ── állapot a futó pályán ── */
var BL = null;   /* { haz, n (tárgyak száma ezen a futáson), fenyes (letett db), t (mostani tárgy indexe), bogar, var: {...} } */
var BL_RAJZ = null;   /* amit a belsoSVG legutóbb rajzolt: { kulcs, H (a szoba), elo (a teli előző szoba, átbújás előtt), a (hol áll) } */
/* a mostani szoba (a futó pályán BL.haz; előtte a legújabb szoba a mentésből) */
function blHaz() { if (BL && BL.haz) return BL.haz; var k = (J && J.palya && J.palya.belso) || "kisgomba"; return blSzobak(k)[blSzobaIdx(k)]; }
function blSvg() { return document.querySelector("#szinpad svg"); }
function blEl(id) { return document.getElementById(id); }
/* a futás tárgy-sora: a nem-cél állomások sorban az első 4 tárgyat kapják, a cél (Odú-küszöb) mindig a fekhelyet
   — így az újonc rövid pályája (Rajt → 2 szakasz → küszöb) magától szőnyeg → kosár → fekhely */
function blTargyIdx(i) {
  var a = J.allomasok[i], H = blHaz(), T = H.targyak;   /* a legújabb szoba tárgyai */
  if (H.darabos) return Math.min(i - 1, H.darabTargyak[0].d.length - 1);   /* 🌳 darabos: állomásonként a következő darab (újoncnál 3) */
  return a && a.cel ? T.length - 1 : Math.min(i - 1, T.length - 2);
}
/* van: false = üres hely · true = sárga (megoldotta) · "lila" = a hosszú útról hozta (mint a lila pipa: segítséggel) */
function blBogarSVG(x, y, van) {
  if (!van && BL && BL.haz && BL.haz.bogarUres) return BL.haz.bogarUres(x, y);   /* 📝 a bódéban üres csillag-mélyedés */
  if (van && BL && BL.haz && BL.haz.bogarRajz) { var sajat = BL.haz.bogarRajz(x, y, van); if (sajat) return sajat; }   /* 🍃 a réten nappal katica */
  var lila = van === "lila";
  return van ? '<g transform="translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')"><g class="bl-bogar-fenylik"><circle r="17" fill="' + (lila ? "#e6d9f5" : "#fff3b0") + '" opacity=".6"/>' +
      '<ellipse cx="-6" cy="-6" rx="6" ry="4" fill="#fff" opacity=".85"/><ellipse cx="6" cy="-6" rx="6" ry="4" fill="#fff" opacity=".85"/>' +
      '<circle r="7" fill="' + (lila ? "#b48ee0" : "#fcd24a") + '" stroke="' + BL_K + '" stroke-width="1.5"/></g></g>'
    : '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="11" fill="#fff8e0" fill-opacity=".35" stroke="#8a74a8" stroke-width="2.5" stroke-dasharray="4 4"/>';
}
/* a k. bogár helye (n darab ív mentén a tárgy fölött) */
/* 📝 a mostani tárgy pontja: ahol a körvonal és a bogarak vannak (mx/my: a bódéban a pulton) — a kész tárgy a t.x/t.y helyére kerül */
function blMostPont(t) { return [t.mx != null ? t.mx : t.x, t.my != null ? t.my : t.y]; }
function blBogarHely(t, k, n) {
  if (BL && BL.haz && BL.haz.bogarHely) return BL.haz.bogarHely(blMostPont(t), k, n, t);   /* 📝 a bódéban 4 csillag-hely a lakat két oldalán */
  var a = Math.PI * (1.12 + 0.76 * (n > 1 ? k / (n - 1) : .5));
  return [t.x + Math.cos(a) * (t.rx + 34), t.y + Math.sin(a) * (t.ry + 46) - 12];
}

/* ═════ A KÉP (renderer.js jelenetSVG hívja, ha a pályán belso van) ═════ */
function belsoSVG(palya, c) {
  var kulcs = BELSO[palya.belso] ? palya.belso : "kisgomba", S = blSzobak(kulcs), si = blSzobaIdx(kulcs);
  var elo = si > 0 && !(J && J.blAt === "kesz");   /* 3A: van újabb szoba → előbb a teli előző szoba, onnan bújik át (belsoElore) */
  if (J) J.blAt = elo ? "var" : "kesz";
  var H = elo ? S[si - 1] : S[si], a = (!elo && J && J.blBelep) || H.ajto, F = blFeny(H), hd = blHideg(H);
  BL_RAJZ = { kulcs: kulcs, H: H, elo: elo, a: a };
  var v = blNapValaszt(kulcs), L = blLakas(kulcs);   /* 16a gyarapodó szoba + napszak: a pálya alatt nem változik; a napszak közös a házban */
  return '<svg class="bl-be" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">' + BL_CSS + '<defs><radialGradient id="bl-feny-g"><stop offset="0" stop-color="#fff6c0" stop-opacity="1"/><stop offset=".45" stop-color="#fff3b0" stop-opacity=".55"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="bl-este-g"><stop offset="0" stop-color="#ffd98a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>' + H.hatter(v) +   /* 🍃 a szabadtéri rét az égre rajzolja a napszakot (v) */
    blNapRetegek(H, v, kulcs) +
    '<rect id="bl-sotet" width="1200" height="560" fill="' + hd[0] + '" opacity="' + hd[1] + '"/>' +
    (H.meleg ? '<rect id="bl-meleg" width="1200" height="560" fill="' + H.meleg[0] + '" opacity="0"/>' : '') +
    '<circle id="bl-feny" cx="' + F.x + '" cy="' + F.y + '" r="' + F.r + '" fill="url(#bl-feny-g)" opacity=".5" style="transform:scale(' + F.sk + ')"/>' +
    H.cel() + blEstiFeny(H, v) +
    '<g id="bl-ajto2">' + (elo ? blAjto2SVG(H, !L.benezett) : '') + '</g>' +
    '<g id="bl-apro">' + blAproSVG(H, L, H.darabos && !elo ? blDarabKihagy(H, L) : -1) + '</g>' +
    (H.elol ? H.elol() : '') +   /* 🐈‍⬛ a ház saját előtere: az apróságok fölött, a tárgyak alatt (Bogyó a párnáján) */
    '<g id="kamera"><g id="bl-kesz">' + (elo ? (H.targyak || []).map(function (t, i) { return '<g data-targy="' + i + '" transform="translate(' + t.x + ',' + t.y + ')">' + t.rajz("kesz") + '</g>'; }).join('') : '') + '</g><g id="bl-most"></g>' +
    (H.felso ? H.felso() : '') +   /* 🐈‍⬛ a ház saját rétege a tárgyak ELŐTT, az unikornis mögött (a körbejáró cica elöl halad el) */
    lenyKiserSVG(a[0], a[1]) +
    '<g id="unikornis-hely" transform="translate(' + a[0] + ',' + a[1] + ')">' +
      '<g id="uni-irany" style="--dir:1;transform:scale(var(--dir,1),1)">' + unikornisSVG("uni", c, BL_UNI, P().oltozet) + '</g></g>' +
    '<g id="bl-viszi"></g><g id="bl-repul"></g>' +
    '<g id="bl-felirat" style="display:none"><rect x="430" y="18" width="340" height="52" rx="24" fill="#fffaf2" stroke="#c9a8e6" stroke-width="3"/>' +
      '<text id="bl-felirat-t" x="600" y="53" font-size="28" font-family="Fredoka,sans-serif" fill="#6a4a8a" text-anchor="middle">Tedd a helyére!</text></g>' +
    '</g></svg>';
}
/* pálya-indításkor (engine-logic palyaInditas, az osvenyIndul helyett) */
function belsoIndul() {
  var R = BL_RAJZ || { H: blHaz(), elo: false }, H = R.H, n = J.allomasok.length - 1;
  BL = { haz: H, n: n, fenyes: R.elo ? n : 0, t: null, bogar: 0, var: null, ido: null, kulcs: R.kulcs || J.palya.belso, at: null };   /* elo: a teli előző szoba */
  if (H.darabos && !R.elo) blDarabIndul(H);   /* 🌳 a ma épülő tárgy darabjai */
  if (H.keszlet && !R.elo) BL.targyak = H.keszlet.targyak(blKeszletValaszt(BL.kulcs, H));   /* 🍃 belépésenként más tárgykészlet (a rét levelei) */
  BL.eso = !!(J.blNap && J.blNap.ido === "eso");
  OSV.x = (R.a || H.ajto)[0]; OSV.y = (R.a || H.ajto)[1];
  var u = osvenyUni();
  if (u.el) uniNezoAdat(u.el, { rajz: LENYEK[mentes.leny].rajz, kinezet: P().kinezet || null, oltozet: P().oltozet });
  lenyKiserIndul();
  blFenyAllit(true);
  var svg = blSvg();
  if (R.elo) { if (svg) svg.addEventListener("click", blAtKopp); ment(); return; }   /* 4A: az átbújás a belsoElore-ben (engine-logic, az „Induljunk!” előtt) */
  if (svg) svg.addEventListener("click", blKopp);
  blBelepCsillan();
  if (BL.eso) { if (H.esoAlatt) blEsoAlatt(H); else blKolyokAblakhoz(); }
  ment();   /* a mostani napszak/időjárás (legközelebb más legyen) */
}
/* a lámpa: 0 = pislákol … 1 = teljesen ég; a szoba vele világosodik (folyamatos fény, nem megszámolható) */
/* a ház fénykör-adatai (alap: a lámpa pontja, r 300, .18-ról nő) és a hűvös/sötét rétege (alap: a kis ház lilás sötétje) */
function blFeny(H) { var F = H.feny || {}; return { x: F.x != null ? F.x : H.lampa[0], y: F.y != null ? F.y : H.lampa[1], r: F.r || 300, sk: F.sk || 0.18 }; }
function blHideg(H) { return H.hideg || ["#4a2a3a", 0.3]; }
function blFenyAllit(azonnal) {
  var f = BL.n ? BL.fenyes / BL.n : 0, sot = blEl("bl-sotet"), feny = blEl("bl-feny"), iz = blEl("bl-izzo"), mel = blEl("bl-meleg"), lang = blEl("bl-lang");
  if (!sot) return;
  var F = blFeny(BL.haz), hd = blHideg(BL.haz), el = [sot, feny, iz, mel, lang].filter(Boolean);
  if (azonnal) el.forEach(function (e) { e.style.transition = "none"; });
  sot.setAttribute("opacity", (hd[1] * (1 - f)).toFixed(3));
  if (mel) mel.setAttribute("opacity", (BL.haz.meleg[1] * f).toFixed(3));   /* 3A: hűvösből mézszínű */
  feny.style.transform = "scale(" + (F.sk + (1 - F.sk) * f).toFixed(3) + ")";
  feny.setAttribute("opacity", (0.5 + 0.5 * f).toFixed(3));
  if (iz) iz.setAttribute("fill", f >= 1 ? "#fff3b0" : f > 0 ? "#fcd24a" : "#e4d2a6");
  if (lang) lang.style.transform = "scale(" + (0.22 + 0.78 * f).toFixed(3) + ")";   /* a kályha lángja: parázsból lobogó tűz */
  if (azonnal) setTimeout(function () { el.forEach(function (e) { e.style.transition = ""; }); }, 30);
  if (BL.haz.celAllit) BL.haz.celAllit(f, azonnal);   /* 🍃 a ház saját cél-állapota (a rét pitypangja nyílik) */
}
/* szakasz eleje: a mostani tárgy halvány körvonala + n bogár-hely; az unikornis rövid, egyenes sétával mellé megy */
function belsoAllomasra(i, n, kesz) {
  var ti = blTargyIdx(i), t = blT(ti);
  BL.t = ti; BL.bogar = 0; BL.bogarN = BL.darabos && BL.haz.bontasos ? 0 : n; BL.var = null; BL.lila = {}; BL.bontas = null; BL.lilaDarab = false;
  if (BL.haz.allomasra) BL.haz.allomasra(ti);   /* 📝 a bódé: új lakat → új értékelés */
  blMostRajz();
  osvenyMegy([[OSV.x, OSV.y], blAll(t)], null, function () { blFelem(); if (kesz) kesz(); });
}
/* hova áll a tárgy mellett; 🍃 esőben a nagy levél alatt marad (H.esoAlatt), a tárgy magától röppen a helyére */
function blAll(t) { return (BL.eso && BL.haz.esoAlatt) || t.all; }
function blFelem() {   /* a mostani tárgy felé fordul */
  var u = osvenyUni(), t = blT(), d = t.x < OSV.x ? -1 : 1;
  if (u.el && uniIrany(u.el) !== d) uniFordul(u.el, d);
}
function blMostRajz() {
  var t = blT(), mp = blMostPont(t), s = '<g id="bl-hely" data-bl="hely" class="bl-dereng" transform="translate(' + mp[0] + ',' + mp[1] + ')">' + t.rajz("korv") +
    '<rect x="' + (-t.rx - 20) + '" y="' + (-t.ry - 30) + '" width="' + (2 * t.rx + 40) + '" height="' + (2 * t.ry + 50) + '" fill="transparent"/></g>';
  for (var k = 0; k < BL.bogarN; k++) { var h = blBogarHely(t, k, BL.bogarN); s += '<g id="bl-bog-' + k + '">' + blBogarSVG(h[0], h[1], k < BL.bogar && (BL.lila[k] ? "lila" : true)) + '</g>'; }
  blEl("bl-most").innerHTML = s;
}
/* egy pont-pont mozgás (rAF), a g transform-jával */
function blRepit(el, a, b, ms, kesz, sk) {
  if (nyugiMod() || window.__UC_GYORS) { el.setAttribute("transform", "translate(" + b[0] + "," + b[1] + ")" + (sk ? " scale(" + sk[1] + ")" : "")); if (kesz) kesz(); return; }
  var t0 = performance.now();
  requestAnimationFrame(function lep(most) {
    if (!el.isConnected) return;
    var t = Math.min(1, (most - t0) / ms), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    var x = a[0] + (b[0] - a[0]) * e, y = a[1] + (b[1] - a[1]) * e - Math.sin(Math.PI * t) * 40;
    el.setAttribute("transform", "translate(" + x.toFixed(1) + "," + y.toFixed(1) + ")" + (sk ? " scale(" + (sk[0] + (sk[1] - sk[0]) * e).toFixed(3) + ")" : ""));
    if (t < 1) requestAnimationFrame(lep); else if (kesz) kesz();
  });
}
/* JÓ VÁLASZ (ertekel, a J.feladatKesz++ után): egy szentjánosbogár beröppen a következő helyre és felragyog.
   Hibás válaszra a képen semmi (tervlap 2A). */
function belsoBogar(k, lila) {
  if (BL && BL.darabos && BL.haz.bontasos) { if (lila) blBontasLila(); return; }   /* 🌳 kerülő: a bogarak lilák, nem röppennek át */
  if (!BL || BL.t == null || k < 1 || k > BL.bogarN) return;
  var t = blT(), h = blBogarHely(t, k - 1, BL.bogarN), rep = blEl("bl-repul"), v = lila ? "lila" : true;
  BL.bogar = k; if (lila) BL.lila[k - 1] = true;
  if (!rep) return;
  var g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.innerHTML = blBogarSVG(0, 0, v); rep.appendChild(g);
  var hon = lila ? [OSV.x, OSV.y - 120] : BL.haz.bogarHonnan ? BL.haz.bogarHonnan.slice() : k % 2 ? [1100, 300] : [BL.haz.lampa[0], BL.haz.lampa[1] + 20];   /* 📝 a csillag a zár felől */   /* az ablak felől / a lámpa alól röppen be; a lilát az unikornis hozza */
  blRepit(g, hon, h, 750, function () { g.remove(); var hely = blEl("bl-bog-" + (k - 1)); if (hely) hely.innerHTML = blBogarSVG(h[0], h[1], v); });
}
/* ÁLLOMÁS VÉGE (allomasKesz): a bogarak a körvonalba gyűlnek, a tárgy elkészül és lüktetve lebeg a helye fölött;
   „Tedd a helyére!” — EGY koppintás a tárgyra vagy a helyére, és a tárgy magától a helyére röppen (producer, 11-28;
   előtte felvesz – letesz, két koppintás). Nincs időkorlát (8A). */
function belsoKesz(kesz) {
  if (BL.darabos && BL.haz.bontasos) { blBontasBoltozatra(function () { blTargyLebeg(BL.lilaDarab ? "lila" : "kesz", kesz); }); return; }   /* 🌳 a bogarak a boltozatra, a darab kész */
  var t = blT(), most = blEl("bl-most"), mp = blMostPont(t);
  [].forEach.call(most.querySelectorAll("[id^=bl-bog-] > g"), function (g) {   /* a bogarak a tárgyba szállnak */
    var m = /translate\(([-\d.]+),([-\d.]+)\)/.exec(g.getAttribute("transform") || ""); if (!m) return;
    blRepit(g, [+m[1], +m[2]], mp, 500, function () { g.remove(); });
  });
  var km = BL.haz.keszMod ? BL.haz.keszMod() : "kesz";   /* 📝 a bódéban a lakat fénye: bronz · ezüst · arany */
  setTimeout(function () { blTargyLebeg(km, kesz); }, nyugiMod() ? 0 : 560);
}
function blTargyLebeg(m, kesz) {
  var t = blT(), most = blEl("bl-most"), mp = blMostPont(t), lx = mp[0], ly = mp[1] - (t.mx != null ? 0 : 34);
  most.innerHTML = '<g id="bl-hely" data-bl="hely" class="bl-dereng" transform="translate(' + t.x + ',' + t.y + ')">' + t.rajz("korv") +
    '<rect x="' + (-t.rx - 20) + '" y="' + (-t.ry - 30) + '" width="' + (2 * t.rx + 40) + '" height="' + (2 * t.ry + 50) + '" fill="transparent"/></g>' +
    '<g id="bl-targy" data-bl="targy" transform="translate(' + lx + ',' + ly + ')"><g class="bl-lukt">' + t.rajz(m) +
    '<rect x="' + (-t.rx - 10) + '" y="' + (-t.ry - 40) + '" width="' + (2 * t.rx + 20) + '" height="' + (2 * t.ry + 60) + '" fill="transparent"/></g></g>';
  BL.var = { m: m, viszi: false, kesz: kesz, honnan: [lx, ly] };
  blFelirat(true, t.felirat);
  mondd(t.felirat || "Tedd a helyére!");
  blEmlekIndit();
}
function blFelirat(be, szoveg) { var f = blEl("bl-felirat"), t = blEl("bl-felirat-t"); if (t && be) t.textContent = szoveg || "Tedd a helyére!"; if (f) { f.style.display = be ? "" : "none"; if (be) { f.classList.remove("bl-felirat"); void f.getBBox(); f.classList.add("bl-felirat"); } } }
/* 6 mp tétlenség után a hely egyet villan (7A); minden koppintás újraindítja */
function blEmlekIndit() {
  clearTimeout(BL.ido);
  BL.ido = setTimeout(function () {
    if (!BL || !BL.var) return;
    var h = blEl("bl-hely"); if (h) { h.classList.remove("bl-villan"); void h.getBBox(); h.classList.add("bl-villan"); setTimeout(function () { h.classList.remove("bl-villan"); }, 950); }
    blEmlekIndit();
  }, 6000);
}
/* a vitt tárgy az unikornis szarva fölött lebeg (követi, ha sétál) */
function blViszPont() { var d = uniIrany(osvenyUni().el); return [OSV.x + d * 26, OSV.y - 150]; }
function blFelvesz(m) {
  var t = blT(), v = blEl("bl-viszi"), tg = blEl("bl-targy");
  if (tg) tg.remove();
  v.innerHTML = '<g id="bl-vitt"><g class="bl-lukt">' + t.rajz(m) + '</g></g>';
  var g = v.firstChild, sk = 0.38;
  g.setAttribute("transform", "translate(" + blViszPont().join(",") + ") scale(" + sk + ")");
  BL.var.viszi = true;
  (function kov() {   /* amíg viszi, a szarv fölött marad */
    requestAnimationFrame(function () {
      if (!BL || !BL.var || !BL.var.viszi || !g.isConnected || g._repul) return;
      g.setAttribute("transform", "translate(" + blViszPont().map(function (n) { return n.toFixed(1); }).join(",") + ") scale(" + sk + ")");
      kov();
    });
  })();
}
function blKopp(e) {
  if (!BL || !BL.var) return;
  var svg = blSvg(), V = BL.var;
  blEmlekIndit();
  if (!V.viszi) {
    if (e.target.closest && e.target.closest("[data-bl=targy],[data-bl=hely]")) {   /* EGY koppintás: a tárgy magától a helyére röppen (producer, 11-28) */
      blTeddHelyre(); return;
    }
    var tg = blEl("bl-targy"); if (tg) { var l = tg.firstChild; l.classList.remove("bl-ugrik"); void l.getBBox(); l.classList.add("bl-ugrik"); }   /* „engem vegyél fel” */
    return;
  }
  var hely = (e.target.closest && e.target.closest("[data-bl=hely]")) ? "hely" : fvLegkozelebbi(svg, "[data-bl=hely]", "data-bl", e);
  var vitt = blEl("bl-vitt");
  if (hely !== "hely") {   /* rossz helyre: a tárgy finoman visszaugrik a szarv fölé, nincs hibajel */
    if (vitt) { var l2 = vitt.firstChild; l2.classList.remove("bl-ugrik"); void l2.getBBox(); l2.classList.add("bl-ugrik"); }
    return;
  }
  blLetesz(vitt);
}
/* EGY koppintás vagy Enter (producer, 11-28): a lebegő tárgy magától a helyére röppen */
function blTeddHelyre() {
  if (!BL || !BL.var || BL.var.viszi || !blEl("bl-targy")) return false;
  hangGomb(); blLetesz(blEl("bl-targy"), BL.var.honnan, [1, 1]); return true;
}
document.addEventListener("keydown", function (e) {
  if ((e.key === "Enter" || e.code === "NumpadEnter") && !e.repeat && (blTeddHelyre() || blAtEnter())) e.preventDefault();
});
function blLetesz(vitt, honnan, sk) {   /* honnan/sk: egy koppintásnál a lebegő tárgy helyéről, teljes méretben */
  var t = blT(), V = BL.var;
  BL.var = null; clearTimeout(BL.ido);
  blFelirat(false);
  var hon = honnan || blViszPont();
  if (vitt) vitt._repul = true;
  var vege = function () {
    if (vitt) vitt.remove();
    blEl("bl-most").innerHTML = "";
    var k = blEl("bl-kesz"); if (!k) return;
    k.insertAdjacentHTML("beforeend", '<g data-targy="' + BL.t + '" transform="translate(' + t.x + ',' + t.y + ')">' + t.rajz(V.m) + '</g>');
    BL.fenyes++; blFenyAllit();
    if (BL.haz.lerakva) BL.haz.lerakva(t);   /* 🐈‍⬛ a ház saját reakciója a most kirakott tárgyra (a réten Bogyó körbejárja) — nem tartja fel a következő feladatot */
    hangCsilla();
    setTimeout(function () { if (V.kesz) V.kesz(); }, nyugiMod() ? 300 : 1100);
  };
  if (vitt) blRepit(vitt, hon, [t.x, t.y], 520, vege, sk || [0.38, 1]); else vege();
}
/* HOSSZÚ ÚT (engine-logic keruloUt): EGY feladatot vált ki (a producer, 11-27 — nem az egész tárgyat): kimegy a kis ajtón,
   rövid kör odakint, visszajön a tárgy mellé; utána a motor egy LILÁS bogarat tesz a következő helyre (belsoBogar(k, true)). */
function belsoKerulo(kesz) {
  var H = BL.haz, u = osvenyUni();
  var vissza = function () {
    if (!u.hely || !u.hely.isConnected) return;
    u.hely.setAttribute("opacity", "1"); u.hely.removeAttribute("transform"); osvenyAllit(H.kint[0], H.kint[1]);
    uniNezetMutat(u.el, null);
    if (typeof _ks !== "undefined" && _ks && _ks.el.isConnected) { _ks.oduba = null; _ks.el.setAttribute("opacity", "1"); }   /* 🐉 a kölyök is visszajön */
    osvenyMegy([[OSV.x, OSV.y], blAll(blT())], null, function () { blFelem(); if (kesz) kesz(); });
  };
  osvenyMegy([[OSV.x, OSV.y], H.ajto, H.kint], null, function () {
    if (!u.hely || !u.hely.isConnected) return;
    lenyKiserOduba(H.kint[0] + 20, H.kint[1]);
    if (nyugiMod() || window.__UC_GYORS) { u.hely.setAttribute("opacity", "0"); setTimeout(vissza, window.__UC_GYORS ? 0 : 900); return; }
    uniNezetMutat(u.el, "hatul");
    var t0 = performance.now(), MS = 600;
    requestAnimationFrame(function lep(most) {
      if (!u.hely.isConnected) return;
      var t = Math.min(1, (most - t0) / MS);
      u.hely.setAttribute("opacity", (1 - t).toFixed(3));
      if (t < 1) requestAnimationFrame(lep); else setTimeout(vissza, 1800);   /* odakint: egy kör a fák között */
    });
  });
}
/* PÁLYA VÉGE (a fekhely letétele után): a lámpa teljesen ég, az unikornis lefekszik, a kissárkány mellé gömbölyödik; utána a mai jutalom */
function belsoLefekves(kesz) {
  var t = BL.haz.fekhely || BL.haz.targyak[BL.haz.targyak.length - 1], u = osvenyUni();
  BL.fenyes = BL.n; blFenyAllit();
  if (BL.darabos) blCsillagTolt();
  if (BL.haz.vege) BL.haz.vege();   /* 🍃 a ház saját pálya-vége (a réten: bóbita, Cincin elfújja) */   /* 🌳 a boltozat csillagos ég lesz */
  var hely = BL.haz.allva ? t.all : [t.x + 10, t.y - 4];
  osvenyMegy([[OSV.x, OSV.y], hely], null, function () {
    if (!u.el || !u.el.isConnected) return;
    if (BL.haz.allva) { blFelem(); setTimeout(function () { blVegeUtan(kesz); }, nyugiMod() || window.__UC_GYORS ? 100 : 2600); return; }   /* 📝 a bódéban nem fekszik le: a láda mellett áll, nézi */
    var ks = (typeof _ks !== "undefined" && _ks && _ks.el.isConnected) ? _ks : null;
    if (ks) ks.oduba = { x: hely[0] + 96, y: hely[1] - 6, t0: Infinity };   /* mellé száll a földre, és ott marad */
    uniFordul(u.el, -1);   /* fejjel a párna felé */
    setTimeout(function () { if (u.el.isConnected) u.el.classList.add("fekszik-all"); }, 350);
    setTimeout(function () { if (u.el.isConnected) u.el.classList.add("uni-alszik"); }, 1500);
    if (nyugiMod() || window.__UC_GYORS) { if (ks) blKolyokAlszik(ks); setTimeout(function () { blVegeUtan(kesz); }, 200); return; }
    /* a jutalomkép csak akkor jön, ha a kölyök is leszállt és összegömbölyödött (producer, 11-28: eddig közbevágott) */
    var t0 = performance.now();
    (function var1() {
      if (!u.el.isConnected) return;
      var ott = !ks || (Math.abs(ks.x - ks.oduba.x) < 5 && Math.abs(ks.y - ks.oduba.y) < 5);
      if (ott || performance.now() - t0 > 4000) {
        if (ks) blKolyokAlszik(ks);
        setTimeout(function () { blVegeUtan(kesz); }, ks ? 2200 : Math.max(0, 2600 - (performance.now() - t0)));   /* 16a: előbb az új apróság, csak utána a jutalomkép */
        return;
      }
      setTimeout(var1, 100);
    })();
  });
}
/* 🌿 a ház saját vége-jelenete a lefekvés után (H.vegeVar, pl. a Bokros kertben „Megvagy, Cincin!”): maga hívja k-t; utána az apróság + jutalomkép */
function blVegeUtan(kesz) { var H = BL && BL.haz; if (H && H.vegeVar) H.vegeVar(function () { blUjApro(kesz); }); else blUjApro(kesz); }
/* a kísérő kölyök összegömbölyödik és alszik (a fióka alvó pózával, LENY_RAJZ.fAlvo), nem lebeg tovább */
function blKolyokAlszik(ks) {
  var r = ks.el.querySelector("#kiser-rebben"), l = ks.el.querySelector(".kiser-lebeg");
  if (l) l.classList.remove("kiser-lebeg");
  if (r && typeof lenyRajz === "function" && LENY_RAJZ.fAlvo) r.innerHTML = '<g transform="scale(' + KISER.meret + ')">' + lenyRajz("fAlvo", lenyPal(), { cls: "kiser" }) + '</g>';
}

/* ═════ 🌳 DARABOS MÓD — a közös motor része (a ház sorában `darabos: true` + darabTargyak; most csak az Öreg tölgy) ═════ */
/* a mostani (vagy az i.) „tárgy”: darabos módban a ma épülő tárgy egy darabja, máskor a szoba tárgya */
function blT(i) { var T = BL.targyak || BL.haz.targyak; return T[i == null ? BL.t : i]; }
/* a ma épülő tárgy: a következő még nem kész; ha mind kész (és nincs újabb szoba), sorban újraépül egy meglévő */
function blDarabIdx(H, L) { var n = blAproSzam(H, L), N = H.darabTargyak.length; return n < N ? n : L.lakott % N; }
function blDarabKihagy(H, L) { return blAproSzam(H, L) >= H.darabTargyak.length ? blDarabIdx(H, L) : -1; }
/* egy darab a motor szemével: középpont, méret, hol áll mellette az unikornis; a rajz a tárgy közös origójához igazítva */
function blDarabCel(o, d) {
  var ox = o.ox || 0;
  return { nev: o.nev, x: o.x + ox, y: o.y + o.oy, rx: o.w / 2, ry: o.h / 2, all: o.all, kor: o.kor,   /* kor: a réten a cicák ezt járják körbe */
    rajz: function (m) { return '<g transform="translate(' + (-ox) + ',' + (-o.oy) + ')">' + o.d[d](m) + '</g>'; } };
}
function blDarabIndul(H) {
  var L = blLakas(BL.kulcs);
  BL.darabos = true; BL.dt = blDarabIdx(H, L); BL.csillag = 3;
  var o = H.darabTargyak[BL.dt];
  BL.targyak = o.d.map(function (f, d) { return blDarabCel(o, d); });
}
/* a bontás-bogarak helye: side 1 = vár (fönt), -1 = már átröppent (lent, a darab fölött); 5-ösével sorokban.
   A középső feladat-buborék alá nem kerülhetnek (laptopon kb. x 430–770), ezért a sor oldalra húzódik. */
function blBontasHely(i, side) {
  var t = blT(), o = BL.targyak && BL.haz.darabTargyak[BL.dt], cx = Math.max(110, Math.min(1090, t.x));
  if (cx < 600 && cx + 85 > 430) cx = 345; else if (cx >= 600 && cx - 85 < 770) cx = 855;
  var alap = (o && o.bog) || (t.y - t.ry - 28), r = Math.floor(i / 5);
  return [cx - 68 + (i % 5) * 34, side < 0 ? alap - r * 32 : alap - 84 - r * 32];
}
/* a felmondás eleje (engine-logic ujFeladat): N bogár ül jobbra — „nulla meg N” */
function belsoBontasIndul(N) {
  if (!BL || !BL.darabos || BL.bontas || !blEl("bl-most")) return;
  var g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.id = "bl-bontas";
  blEl("bl-most").appendChild(g);
  var B = BL.bontas = { N: N, bal: 0, el: [], ido: [], vege: 0, lila: false };
  for (var j = 0; j < N; j++) {
    var h = blBontasHely(j, 1), e = document.createElementNS("http://www.w3.org/2000/svg", "g");
    e.setAttribute("transform", "translate(" + h[0].toFixed(1) + "," + h[1].toFixed(1) + ")");
    e.innerHTML = blBogarSVG(0, 0, true); g.appendChild(e); B.el.push(e);
  }
}
/* k sor kész (a minta is) → k−1 bogár van balra; utem: hangos felmondás után sorban, ~0,6 mp-enként (a felmondás visszhangja) */
function belsoAtrop(k, utem) {
  var B = BL && BL.darabos && BL.bontas; if (!B || B.lila) return;
  var cel = Math.max(0, Math.min(B.N, k - 1)), most = performance.now();
  while (B.bal < cel) {
    var m = B.bal++, e = B.el[B.N - 1 - m], a = blBontasHely(B.N - 1 - m, 1), b = blBontasHely(m, -1);
    if (blGyors()) { e.setAttribute("transform", "translate(" + b[0].toFixed(1) + "," + b[1].toFixed(1) + ")"); continue; }
    var kezd = utem ? Math.max(B.vege, most) + 600 : Math.max(B.vege, most);
    B.vege = kezd + (utem ? 0 : 300);
    (function (e, a, b, var1) { B.ido.push(setTimeout(function () { if (e.isConnected) { blRepit(e, a, b, 520); hangCsilla(); } }, var1)); })(e, a, b, kezd - most);
  }
}
/* kerülő: a bogarak lilák lesznek, a darab lilás (nem ő mondta el, nem röppennek át) */
function blBontasLila() {
  BL.lilaDarab = true;
  var B = BL.bontas; if (!B) return;
  B.lila = true; B.ido.forEach(clearTimeout);
  B.el.forEach(function (e) { e.innerHTML = blBogarSVG(0, 0, "lila"); });
}
/* az állomás vége: a felmondás minden bogara a boltozatra száll (ott marad, csillag lesz); utána k */
function blBontasBoltozatra(k) {
  var B = BL.bontas, cs = blEl("bl-csillagok");
  if (!B || !cs) { k(); return; }
  B.ido.forEach(clearTimeout); BL.bontas = null;
  var gy = blGyors();
  B.el.forEach(function (e, i) {
    var m = /translate\(([-\d.]+),([-\d.]+)\)/.exec(e.getAttribute("transform") || ""), hova = TOLGY_CS[BL.csillag++ % TOLGY_CS.length];
    var le = function () { e.remove(); cs.insertAdjacentHTML("beforeend", B.lila ? tlCsillag(hova[0], hova[1]).replace(/#fcd24a/, "#b89ae0").replace(/#fff3b0/, "#e4d6f6") : tlCsillag(hova[0], hova[1])); };
    if (gy || !m) { le(); return; }
    setTimeout(function () { if (e.isConnected) blRepit(e, [+m[1], +m[2]], hova, 900, le); }, i * 70);
  });
  setTimeout(k, gy ? 0 : 900 + B.el.length * 70 + 200);
}
/* a pálya végén a boltozat csillagos ég lesz (a hiányzó helyek halkan kigyúlnak) */
function blCsillagTolt() {
  var cs = blEl("bl-csillagok"); if (!cs) return;
  for (var i = BL.csillag; i < TOLGY_CS.length; i++) (function (p, d) {
    setTimeout(function () { if (cs.isConnected) cs.insertAdjacentHTML("beforeend", '<g class="bl-be">' + tlCsillag(p[0], p[1]) + '</g>'); }, blGyors() ? 0 : d);
  })(TOLGY_CS[i], (i - BL.csillag) * 90);
  BL.csillag = Math.max(BL.csillag, TOLGY_CS.length);
}

/* ═════ 16a KIS AJTÓ + 2. SZOBA — a közös motor (rajzterv: Matekos\allomasok-16a-kis-ajto-2-szoba-rajzterv.html, mind A, 11-28) ═════
   • A ház szobái sorban: [az 1. szoba (a BELSO sor maga), szobak[0], …]; H.alap = hány teljes végigjátszás után nyílik
     (az előző szobák apróságai összesen: a 2. szoba 8 után). A pálya mindig a LEGÚJABB szobában fut, mintha az lenne az egyetlen.
   • 1A: a szoba 8. apróságának berepülése után, a jutalomkép előtt kinyílik a kis ajtó (blAjtoNyilik, blUjApro hívja).
   • 3A + 4A: ha már van újabb szoba, belépéskor a teli előző szoba látszik (5 tárgy, ég a lámpa, 8 apróság); az unikornis az
     ajto2-höz megy, lehajtott fejjel átbújik (a kölyök utána), és a kép átvált (blAtValt). Az első alkalommal (lakas.benezett
     hamis) az ajtó lüktet, felirat + hang: „Nézzünk be!”, és a gyerek koppint az ajtóra (vagy Enter). Később magától megy,
     egy koppintás (bárhol) vagy Enter: azonnal átér.
   • 6A: a 2. szobában nincs ajto2 → ott marad (a 8 apróság után sincs több ajtó). */
function blSzobak(kulcs) {
  var R = BELSO[kulcs] || BELSO.kisgomba, S = [R].concat(R.szobak || []), a = 0;
  S.forEach(function (H) { H.alap = a; a += (H.aprosagok || []).length; });
  return S;
}
function blSzobaIdx(kulcs) {   /* a legújabb szoba: továbblép, amíg a szobában van kis ajtó, és az apróságai mind megvannak */
  var S = blSzobak(kulcs), L = blLakas(kulcs), i = 0;
  while (i + 1 < S.length && S[i].ajto2 && L.lakott >= S[i + 1].alap) i++;
  return i;
}
for (var blK0 in BELSO) blSzobak(blK0);   /* az alap-ok már a betöltéskor (blAproSzam használja) */
/* a nyitott kis ajtó + egy láthatatlan koppintó-felület (data-bl="ajto2"); luktet: az első alkalommal lüktet */
function blAjto2SVG(H, luktet) {
  var D = H.ajto2;
  return '<g data-bl="ajto2"><g id="bl-ajto2-k"' + (luktet ? ' class="bl-lukt"' : '') + '>' + D.rajz() + '</g>' +
    '<rect x="' + (D.x - 80) + '" y="' + (D.y - 100) + '" width="160" height="190" fill="transparent"/></g>';
}
function blGyors() { return nyugiMod() || window.__UC_GYORS; }
/* 1A: a szoba 8. apróságával a kis ajtó kinyílik: fény szűrődik ki, egyet csendül; utána a jutalomkép (kesz) */
function blAjtoNyilik(kesz) {
  var g = blEl("bl-ajto2"), D = BL && BL.haz.ajto2;
  if (!g || !g.isConnected || !D) { if (kesz) kesz(); return; }
  setTimeout(function () {
    if (!g.isConnected) return;
    g.innerHTML = '<g class="bl-nyilik">' + blAjto2SVG(BL.haz, false) + '</g>' + blCsillanGyuru(D.x, D.y + 10);
    hangCsilla();
    if (D.felirat) { blFelirat(true, D.felirat); mondd(D.felirat); }   /* 🌿 pl. „Kinyílt a holdkapu!” */
    setTimeout(function () { var c = g.querySelector(".bl-csillan"); if (c) c.remove(); if (D.felirat) blFelirat(false); if (kesz) kesz(); }, blGyors() ? 200 : D.felirat ? 3000 : 2600);
  }, blGyors() ? 0 : 500);
}
/* az engine-logic hívja az „Induljunk!” előtt: ha van újabb szoba, előbb átbújik (k = utána) */
function belsoElore(k) {
  if (BL && J && J.blAt !== "var" && BL.haz.bevezet) { BL.haz.bevezet(k); return; }   /* 🐈‍⬛ a ház saját bevezetője az „Induljunk!” előtt (a réten Cici érkezése); maga hívja k-t */
  if (!BL || !J || J.blAt !== "var" || !BL.haz.ajto2) { k(); return; }
  var L = blLakas(BL.kulcs), D = BL.haz.ajto2, g = blEl("bl-ajto2");
  BL.at = { k: k, var: false, megy: false, kesz: false, ido: null };
  if (g) {
    g.insertAdjacentHTML("beforeend", blCsillanGyuru(D.x, D.y + 10));
    setTimeout(function () { var c = g.querySelector(".bl-csillan"); if (c) c.remove(); }, 2600);
  }
  if (!L.benezett) {   /* az első alkalom: az ajtó lüktet, „Nézzünk be!” — felirat is, és koppintásra vár (nem a felolvasás végére) */
    var kk = blEl("bl-ajto2-k"); if (kk) kk.classList.add("bl-lukt");
    BL.at.var = true;
    blFelirat(true, "Nézzünk be!");
    mondd("Nézzünk be!");
    return;
  }
  BL.at.ido = setTimeout(blAtMegy, blGyors() ? 0 : 900);   /* később magától megy */
}
function blAtKopp(e) {
  var A = BL && BL.at; if (!A || A.kesz) return;
  if (A.var) {
    if (e && e.target.closest && !e.target.closest("[data-bl=ajto2]")) {   /* máshová koppintott: az ajtó egyet ugrik („itt vagyok”) */
      var kk = blEl("bl-ajto2-k"); if (kk) { kk.classList.remove("bl-ugrik", "bl-lukt"); void kk.getBBox(); kk.classList.add("bl-ugrik"); setTimeout(function () { kk.classList.remove("bl-ugrik"); kk.classList.add("bl-lukt"); }, 460); }
      return;
    }
    hangGomb(); blAtMegy(); return;
  }
  blAtValt();   /* később: egy koppintás = azonnal átér */
}
function blAtEnter() { if (!BL || !BL.at || BL.at.kesz) return false; blAtKopp(null); return true; }
function blAtMegy() {
  var A = BL && BL.at; if (!A || A.megy || A.kesz) return;
  A.var = false; A.megy = true; clearTimeout(A.ido);
  blFelirat(false);
  var L = blLakas(BL.kulcs); if (!L.benezett) { L.benezett = true; ment(); }
  var kk = blEl("bl-ajto2-k"); if (kk) kk.classList.remove("bl-lukt");
  var D = BL.haz.ajto2, u = osvenyUni(), cel = [D.x, 366];
  osvenyMegy([[OSV.x, OSV.y], cel], null, function () {
    if (!u.hely || !u.hely.isConnected || !BL || BL.at !== A || A.kesz) return;
    lenyKiserOduba(D.x + 10, cel[1]);   /* 🐉 a kölyök utána */
    if (blGyors()) { blAtValt(); return; }
    uniNezetMutat(u.el, "hatul");   /* háttal, lehajtott fejjel bebújik: kicsit lejjebb, kisebb, elhalványul */
    var t0 = performance.now(), MS = 750;
    requestAnimationFrame(function lep(most) {
      if (!u.hely.isConnected || A.kesz) return;
      var t = Math.min(1, (most - t0) / MS);
      u.hely.setAttribute("transform", "translate(" + cel[0] + "," + (cel[1] + 10 * t).toFixed(1) + ") scale(" + (1 - 0.12 * t).toFixed(3) + ")");
      u.hely.setAttribute("opacity", (1 - t).toFixed(3));
      if (t < 1) requestAnimationFrame(lep); else setTimeout(blAtValt, 450);
    });
  });
}
/* a kép átvált a legújabb szobára: az unikornis a visszaajtóban jelenik meg (kint), és a helyére sétál; utána tovább (k) */
function blAtValt() {
  var A = BL && BL.at; if (!A || A.kesz) return;
  A.kesz = true; clearTimeout(A.ido);
  var kulcs = BL.kulcs, H2 = blSzobak(kulcs)[blSzobaIdx(kulcs)], sz = document.getElementById("szinpad");
  if (!sz || !J) return;
  var L = blLakas(kulcs); if (!L.benezett) { L.benezett = true; }
  J.blAt = "kesz"; J.blBelep = H2.kint;
  sz.innerHTML = belsoSVG(J.palya, LENYEK[mentes.leny]);
  sz.style.background = blSzinpadHatter(kulcs);
  belsoIndul();
  osvenyMegy([[OSV.x, OSV.y], H2.ajto], null, function () { if (!A.k) return; if (BL && BL.haz.bevezet) BL.haz.bevezet(A.k); else A.k(); });   /* 🌿 az új szobában is a ház bevezetője (Cincin elbújik) */
}
/* a színpad háttere (fal fölül, padló alul) a most rajzolt szobáé — engine-logic palyaInditas */
function blSzinpadHatter(kulcs) {
  var H = (BL_RAJZ && BL_RAJZ.kulcs === kulcs && BL_RAJZ.H) || BELSO[kulcs] || {};
  return "linear-gradient(" + (H.fal || "#fde6d8") + " 80%, " + (H.padlo || "#c99a6a") + " 80%)";
}
/* 5A: kint a ház oldalán kinő egy kis toldalék-gomba, ha a 2. szoba megnyílt (lakott >= 8); előtte semmi sincs ott.
   A közelképen (HELYEK.erdoszel: a Kis a bal oldalán a lámpa mellett, a Nagy a jobb oldalán — balra a palló) és a falu-tájon (HELYEK.vilag, az Erdőszél kis képén)
   is — hely.js helyRajzol hívja a ház képe után. Koordináták a 1600×900-as képek rendszerében (kepek/erdoszel, kepek/vilag). */
var BL_TOLDALEK = {
  kisgomba:  { kalap: "#fcd24a", potty: true, kemeny: false, erdoszel: [402, 800, 0.85], vilag: [119, 672, 0.11] },   /* sárga, pöttyös */
  nagygomba: { kalap: "#f2c14e", potty: false, kemeny: true, erdoszel: [1522, 562, 1.05], vilag: [226, 644, 0.13] },  /* mézszínű, kéményes */
  ret:       { buzogany: true, erdoszel: [1505, 840, 0.9] }   /* 🌊 a Patak-zug nyitva: kis buzogány-csokor a nagy levél mellett (vilag nincs; a hely bizonytalan, élő megnézés) */
};
function blToldalekSVG(T, x, y, s) {
  var k = BL_K;
  if (T.buzogany) return '<g class="bl-toldalek" pointer-events="none" transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +   /* 3 buzogány + 2 keskeny levél */
    '<ellipse cx="2" cy="2" rx="40" ry="6" fill="#3c2a50" opacity=".13"/>' +
    '<path d="M-20 0 Q-34 -40 -44 -78 Q-24 -44 -14 0Z M20 0 Q36 -34 46 -66 Q22 -38 14 0Z" fill="#8fcd78" stroke="' + k + '" stroke-width="2.5"/>' +
    [[-14, -86], [2, -112], [18, -92]].map(function (b) { return '<path d="M' + (b[0] > 0 ? b[0] - 3 : b[0]) + ' 0 Q' + (b[0] - 2) + ' ' + (b[1] / 2) + ' ' + b[0] + ' ' + (b[1] + 26) + '" stroke="#7a9a4a" stroke-width="3" fill="none"/>' +
      '<rect x="' + (b[0] - 6) + '" y="' + b[1] + '" width="12" height="34" rx="6" fill="#9a6a3a" stroke="' + k + '" stroke-width="2.5"/><path d="M' + b[0] + ' ' + (b[1] - 2) + ' v-8" stroke="' + k + '" stroke-width="2"/>'; }).join('') +
    '</g>';
  return '<g class="bl-toldalek" pointer-events="none" transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
    '<ellipse cx="2" cy="2" rx="40" ry="6" fill="#3c2a50" opacity=".13"/>' +
    (T.kemeny ? '<path d="M14 -70 V-92 H26 V-62" fill="#a8764f" stroke="' + k + '" stroke-width="2.5"/><circle cx="24" cy="-102" r="5" fill="#fffaf2" opacity=".7"/><circle cx="30" cy="-112" r="4" fill="#fffaf2" opacity=".55"/>' : '') +
    '<path d="M-22 0 C-25 -16 -22 -30 -19 -38 H19 C22 -30 25 -16 22 0 Z" fill="#fffaf0" stroke="' + k + '" stroke-width="2.5"/>' +
    '<path d="M-8 0 V-15 Q0 -24 8 -15 V0 Z" fill="#a8764f" stroke="' + k + '" stroke-width="2"/><circle cx="4" cy="-8" r="1.6" fill="#f2c14e"/>' +
    '<path d="M-42 -34 C-42 -88 42 -88 42 -34 Q0 -26 -42 -34 Z" fill="' + T.kalap + '" stroke="' + k + '" stroke-width="2.5"/>' +
    (T.potty ? '<ellipse cx="-18" cy="-58" rx="7" ry="5" fill="#fffaf2"/><ellipse cx="8" cy="-70" rx="8" ry="5" fill="#fffaf2"/><ellipse cx="24" cy="-48" rx="5" ry="4" fill="#fffaf2"/>'
             : '<path d="M-30 -44 Q0 -36 30 -44" stroke="#d99a2a" stroke-width="2.5" fill="none"/><circle cx="-6" cy="-58" r="7" fill="#fff3b0" stroke="' + k + '" stroke-width="2"/>') +
    '</g>';
}
function blToldalek(tabla, helyId) {
  var p = P(), la = (p && p.lakas) || {}, s = '';
  ["kisgomba", "nagygomba", "ret"].forEach(function (kulcs) {
    var T = BL_TOLDALEK[kulcs], L = la[kulcs], hol = tabla === "erdoszel" && helyId === kulcs ? T.erdoszel : tabla === "vilag" && helyId === "erdoszel" ? T.vilag : null;
    if (hol && L && L.lakott >= (BELSO[kulcs].aprosagok || []).length) s += blToldalekSVG(T, hol[0], hol[1], hol[2]);
  });
  return s;
}

/* ═════ 🍃 A BÚJÓCSKA-RÉT (bujocska-ret) — rajzterv: Matekos\allomasok-16a-ret-rajzterv.html, 1. változat, mind A (11-29) ═════
   Szabadtéri „szoba”: egy rétsarok közelről a NAGY LEVÉL alatt (a levél a tető). Ablak nincs: az ÉG maga a napszak és az
   időjárás (a hatter(v) rajzolja). Gombaház-mód: 5 tárgy × 4 bogár + 8 apróság; nappal KATICA gyűlik, este szentjánosbogár.
   A cél a nagy PITYPANG: bimbó → nyílik → aranylik (celAllit); a pálya végén bóbita, Cincin előbújik a levél mögül és elfújja (vege).
   Az első 4 tárgy egy-egy LEVÉL, mindegyik a saját dolgát végzi a rét más-más pontján (SZÉTSZÓRVA, nem sorban):
   zászló a magas fűszál tetején · tálka a kavicson (harmatcsepp) · csónak a pocsolyán · napernyő a pocsolya partján.
   A levélfajta belépésenként más (12 fajtás készlet, blKeszletValaszt), a színe az évszakot követi; az 5. a mohapárna (fekhely).
   Esőben az unikornis és a kissárkány a nagy levél alatt marad (esoAlatt). A segédek neve rt* (ütközés ellen). */
var RT_LF = {   /* levélformák: szár fönt (0,-42 → 0,-30), a lemez lefelé */
  tolgy: 'M0 -30 C14 -30 10 -18 20 -14 C30 -10 16 0 24 6 C32 12 16 20 18 28 C20 38 6 34 0 44 C-6 34 -20 38 -18 28 C-16 20 -32 12 -24 6 C-16 0 -30 -10 -20 -14 C-10 -18 -14 -30 0 -30Z',
  juhar: 'M0 -30 L8 -14 L26 -22 L20 -4 L36 2 L18 12 L22 30 L4 22 L0 44 L-4 22 L-22 30 L-18 12 L-36 2 L-20 -4 L-26 -22 L-8 -14Z',
  nyir: 'M0 -30 C24 -20 22 18 0 42 C-22 18 -24 -20 0 -30Z',
  utifu: 'M0 -32 C18 -20 18 26 0 44 C-18 26 -18 -20 0 -32Z',
  lohere: 'M0 -26 C-26 -46 -40 -6 -6 -4 C-36 14 -10 44 0 12 C10 44 36 14 6 -4 C40 -6 26 -46 0 -26Z',
  gesztenye: 'M0 -28 C-4 -6 -40 -10 -34 6 C-28 18 -8 4 0 -8 C-14 14 -20 40 -4 42 L0 14 L4 42 C20 40 14 14 0 -8 C8 4 28 18 34 6 C40 -10 4 -6 0 -28Z',
  pafrany: 'M0 -30 C10 -20 16 -6 10 6 C16 16 12 30 0 44 C-12 30 -16 16 -10 6 C-16 -6 -10 -20 0 -30Z',
  hars: 'M0 -24 C14 -40 40 -22 32 2 C26 20 10 32 0 44 C-10 32 -26 20 -32 2 C-40 -22 -14 -40 0 -24Z',
  bukk: 'M0 -30 C26 -24 30 14 0 44 C-30 14 -26 -24 0 -30Z',
  szolo: 'M0 -30 C10 -34 18 -22 14 -14 C26 -20 38 -8 28 2 C40 6 36 22 24 20 C26 32 14 40 0 44 C-14 40 -26 32 -24 20 C-36 22 -40 6 -28 2 C-38 -8 -26 -20 -14 -14 C-18 -22 -10 -34 0 -30Z'
};
(function () {   /* a fogazott szélű formák: rózsa (egy fogazott ovális), eper (három fogazott levélke) */
  function fogas(cx, cy, rx, ry, rot, n) {
    var p = [], c = Math.cos(rot), s = Math.sin(rot);
    for (var i = 0; i < n; i++) { var a = i / n * 2 * Math.PI - Math.PI / 2, k = i % 2 ? .86 : 1, x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
      p.push((cx + x * c - y * s).toFixed(1) + ' ' + (cy + x * s + y * c).toFixed(1)); }
    return 'M' + p.join(' L') + 'Z';
  }
  RT_LF.rozsa = fogas(0, 7, 21, 36, 0, 30);
  RT_LF.eper = fogas(-15, 6, 11, 19, .55, 20) + ' ' + fogas(15, 6, 11, 19, -.55, 20) + ' ' + fogas(0, 16, 12, 22, 0, 22);
})();
var RT_FAJTAK = ["tolgy", "juhar", "nyir", "utifu", "lohere", "gesztenye", "pafrany", "hars", "bukk", "szolo", "rozsa", "eper"];
/* az évszak a valódi naptárból: tavasz üde, nyár mély zöld, ősz sárga-vörös-barna, tél deres */
function rtEvszak(d) { var h = (d || new Date()).getMonth() + 1; return h === 12 || h <= 2 ? "tel" : h <= 5 ? "tavasz" : h <= 8 ? "nyar" : "osz"; }
var RT_SZIN = {
  tavasz: ["#a8dc7a", "#9bd88a", "#bfe58a", "#8fd08a"], nyar: ["#5fae5a", "#4f9a4e", "#6bb862", "#3f8a48"],
  osz: ["#e0674e", "#f2a04a", "#f4cf4f", "#c98a4f"], tel: ["#b9d3c8", "#c6d9d0", "#aac6bf", "#d0dccf"]
};
function rtEste() { return !!(J && J.blNap && J.blNap.ns === "este"); }
/* egy levél a saját koordinátáiban; m: "korv" | "kesz" | "lila" */
function rtLev(fajta, szin, m) {
  var d = RT_LF[fajta] || RT_LF.nyir, s = '<path d="M0 -42 L0 -30" stroke="#6b8a4a" stroke-width="3"/>';
  if (m === "korv") return s + '<path d="' + d + '" fill="#fff6ea" fill-opacity=".4" stroke="#7a6a8a" stroke-width="3" stroke-dasharray="7 6"/>';
  s += '<path d="' + d + '" fill="' + (m === "lila" ? "#d9c4ee" : szin) + '" stroke="' + BL_K + '" stroke-width="2.5"/>';
  if (m !== "lila" && rtEvszak() === "tel") s += '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="2 5" opacity=".9"/>';   /* dér a szélén */
  if (fajta === "pafrany") for (var i = -18; i < 40; i += 9) s += '<path d="M0 ' + i + ' l-9 6 M0 ' + i + ' l9 6" stroke="' + BL_K + '" stroke-width="1.5" opacity=".55"/>';
  else s += '<path d="M0 -28 L0 36" stroke="' + BL_K + '" stroke-width="1.6" opacity=".5"/>';
  return s;
}
/* a 4 szerep-hely (a tárgy középpontja, a levél állása, hol áll mellette az unikornis) — mindig ugyanott, a rét négy pontján */
var RT_SZEREP = [
  { nev: "zászló", x: 245, y: 128, rx: 46, ry: 36, all: [150, 386], tr: 'translate(-7,0) rotate(-90)', mozg: '<animateTransform attributeName="transform" type="rotate" values="-7 -49 0;6 -49 0;-7 -49 0" dur="2.8s" repeatCount="indefinite"/>' },
  { nev: "tálka", x: 300, y: 330, rx: 52, ry: 20, all: [110, 386], tr: 'translate(-7,0) scale(1.05,.55) rotate(-90)',
    disz: '<path d="M0 -24 q7 9 0 13 q-7 -4 0 -13z" fill="#e6f4ff" stroke="#7d9ab6" stroke-width="2"/><circle cx="-1.5" cy="-17" r="1.8" fill="#fff"/>' },
  { nev: "csónak", x: 640, y: 346, rx: 54, ry: 18, all: [790, 386], tr: 'translate(-8,0) scale(1.1,.48) rotate(-90)',
    mozg: '<animateTransform attributeName="transform" type="rotate" values="-3 0 6;3 0 6;-3 0 6" dur="3.4s" repeatCount="indefinite"/>',
    ala: '<path d="M-66 12 q14 -5 28 0 M38 12 q14 -5 28 0" stroke="#fff" stroke-width="2.5" fill="none" opacity=".8"/>' },
  { nev: "napernyő", x: 520, y: 270, rx: 50, ry: 22, all: [462, 386], tr: 'translate(-9,0) scale(1.25,.75) rotate(-90)',
    ala: '<path d="M0 6 V92" stroke="#8a6a4a" stroke-width="4" stroke-linecap="round"/>' }
];
function rtLevTargy(sz, fajta, szin) {
  return { nev: sz.nev, x: sz.x, y: sz.y, rx: sz.rx, ry: sz.ry, all: sz.all, fajta: fajta, rajz: function (m) {
    var mozog = m !== "korv" && !blGyors(), s = '';
    if (m !== "korv" && rtEste()) s += '<ellipse rx="' + (sz.rx + 10) + '" ry="' + (sz.ry + 12) + '" fill="#fff3b0" opacity=".35"/>';   /* este: halvány fény a levél szélén */
    if (m !== "korv" && sz.ala) s += sz.ala;
    s += '<g>' + (mozog && sz.mozg ? sz.mozg : '') + '<g transform="' + sz.tr + '">' + rtLev(fajta, szin, m) + '</g>' + (m !== "korv" && sz.disz ? sz.disz : '') + '</g>';
    return s;
  } };
}
var RT_PARNA = { nev: "mohapárna", x: 870, y: 372, rx: 96, ry: 30, all: [700, 386], fekhely: true, rajz: function (m) {
  return '<ellipse rx="96" ry="30" ' + blAttr(m, "#9fcf7e") + '/>' + (m === "korv" ? '' :
    '<path d="M-84 -6 q10 -14 22 -4 q12 -16 24 -2 q12 -14 26 -2 q14 -14 26 0 q14 -12 26 0 q14 -10 24 6" stroke="#6fae6a" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '<circle cx="-40" cy="-12" r="5" fill="#f3c6d8" stroke="' + BL_K + '" stroke-width="1.5"/><circle cx="30" cy="-16" r="4" fill="#fffaf2" stroke="' + BL_K + '" stroke-width="1.5"/><circle cx="56" cy="-4" r="4" fill="#f3c6d8" stroke="' + BL_K + '" stroke-width="1.5"/>'); } };
/* a futás tárgy-sora: a 4 levél a 4 szerep-helyen + a mohapárna */
function rtTargyak(negyes) {
  var P4 = RT_SZIN[rtEvszak()];
  return RT_SZEREP.map(function (sz, i) { var f = negyes[i] || RT_FAJTAK[i]; return rtLevTargy(sz, f, P4[(i + RT_FAJTAK.indexOf(f)) % 4]); }).concat([RT_PARNA]);
}
/* az ég: napszak (BL_EG nevei) és időjárás; a nagy levél a jobb felső részen tető */
var RT_EG = {
  reggel: ["#d8eefa", "#fdf2dc"], del: ["#cfe9f7", "#eef7fb"], delutan: ["#cfe6f5", "#ffe9c8"], este: ["#d9c8ee", "#fbd4b6"],
  eso: ["#dfe6ee", "#f2efe6"], ho: ["#e6edf5", "#f7f6f2"]
};
var RT_FU = { tavasz: ["#d6ecb8", "#bfe3a0", "#8cc679"], nyar: ["#cde6a8", "#b2da8e", "#7cbf6a"], osz: ["#e2e6b0", "#cfe0a0", "#9cc47a"], tel: ["#e4eee0", "#d4e6cc", "#a9c9a4"] };
var RT_LEVEL_TETO = 'M1210 40 C1120 -20 760 0 560 170 C700 200 900 230 1010 180 C1120 150 1210 120 1210 40Z';
function rtHatter(v) {
  v = v || { ns: "del", ido: "tiszta" };
  var ns = v.ns || "del", ido = v.ido || "tiszta", E = RT_EG[ido === "eso" || ido === "ho" ? ido : ns] || RT_EG.del, ev = rtEvszak(), G = RT_FU[ev], mozog = !nyugiMod();
  var s = '<defs><linearGradient id="rt-eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + E[0] + '"/><stop offset="1" stop-color="' + E[1] + '"/></linearGradient></defs>' +
    '<rect width="1200" height="560" fill="url(#rt-eg)"/>';
  if (ido !== "eso") {   /* nap / hold — a bal, szabad égen (jobbra a levél) */
    if (ns === "este") s += '<circle cx="250" cy="86" r="26" fill="#fffaf2"/><circle cx="262" cy="78" r="23" fill="' + E[0] + '"/>' +
      [[120, 60], [380, 40], [460, 110], [60, 140], [330, 150]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.6" fill="#fffaf2"/>'; }).join('');
    else { var N = { reggel: [170, 120, "#ffe7a0"], del: [300, 70, "#ffe27a"], delutan: [130, 170, "#ffc870"] }[ns] || [300, 70, "#ffe27a"];
      s += '<circle cx="' + N[0] + '" cy="' + N[1] + '" r="54" fill="' + N[2] + '" opacity=".35"/><circle cx="' + N[0] + '" cy="' + N[1] + '" r="34" fill="' + N[2] + '"/>'; }
  }
  if (ido === "felhos" || ido === "eso" || ido === "ho") [[230, 74, 1], [470, 120, .8], [90, 40, .7]].forEach(function (c, i) {
    var m = 40 * c[2], f = ido === "eso" ? "#eef1f5" : "#fffaf2";
    s += '<g>' + (mozog ? '<animateTransform attributeName="transform" type="translate" values="0 0;' + (i % 2 ? -14 : 14) + ' 0;0 0" dur="' + (12 + i * 3) + 's" repeatCount="indefinite"/>' : '') +
      '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + 2.2 * m + '" ry="' + .7 * m + '" fill="' + f + '"/><circle cx="' + (c[0] - .5 * m) + '" cy="' + (c[1] - .4 * m) + '" r="' + .8 * m + '" fill="' + f + '"/><circle cx="' + (c[0] + .6 * m) + '" cy="' + (c[1] - .3 * m) + '" r="' + .6 * m + '" fill="' + f + '"/></g>';
  });
  s += '<path d="M0 270 Q300 220 620 258 T1200 240 L1200 560 L0 560Z" fill="' + G[0] + '"/>' +
    '<path d="M0 330 Q400 300 800 324 T1200 318 L1200 560 L0 560Z" fill="' + G[1] + '"/>';
  if (ido === "ho") s += '<ellipse cx="180" cy="336" rx="120" ry="10" fill="#fff" opacity=".8"/><ellipse cx="760" cy="330" rx="90" ry="8" fill="#fff" opacity=".8"/><ellipse cx="1060" cy="340" rx="110" ry="9" fill="#fff" opacity=".6"/>';
  for (var i = 0; i < 26; i++) { var x = i * 48 + 10, h = 40 + (i * 37 % 50); s += '<path d="M' + x + ' 404 q6 -' + h / 2 + ' ' + (i % 2 ? 10 : -8) + ' -' + h + '" stroke="' + G[2] + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; }
  /* a két magas fűszál a bal szélen: a jobb oldali tetején lesz a zászló */
  s += '<path d="M60 404 Q70 220 40 90" stroke="#7cbf6a" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M110 404 Q130 260 196 130" stroke="#8fcd78" stroke-width="10" fill="none" stroke-linecap="round"/>';
  /* a kavics és a pocsolya: a rét része (amíg nincs rajta levél, csak kavics és pocsolya) */
  s += '<ellipse cx="300" cy="352" rx="44" ry="22" fill="#d9d2c6" stroke="' + BL_K + '" stroke-width="2.5"/><path d="M276 344 q12 -8 26 -6" stroke="#fff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>' +
    '<ellipse cx="640" cy="358" rx="86" ry="18" fill="' + (ido === "ho" ? "#e3eef7" : "#cfe6f5") + '" stroke="#9fb6cc" stroke-width="2.5"/><path d="M590 360 q20 -5 40 0 M660 362 q20 -5 40 0" stroke="#fff" stroke-width="2" fill="none"/>';
  /* hulló dolgok a szabad ég alatt (a levél alá nem esik) */
  var hull = function (db, dur, dx, rajz) {
    for (var j = 0; j < db; j++) { var hx = 10 + (j * 97) % 540, hy = 20 + (j * 53) % 330;
      s += '<g pointer-events="none">' + (mozog ? '<animateTransform attributeName="transform" type="translate" from="' + (-dx / 2) + ' -60" to="' + (dx / 2) + ' 60" dur="' + dur + 's" begin="-' + (j * dur / db).toFixed(2) + 's" repeatCount="indefinite"/>' : '') + rajz(hx, hy, j) + '</g>'; }
  };
  if (ido === "eso") hull(34, .9, -12, function (hx, hy) { return '<path d="M' + hx + ' ' + hy + ' l-5 16" stroke="#8fa8c2" stroke-width="2.5" stroke-linecap="round"/>'; });
  if (ido === "ho") hull(22, 6, 18, function (hx, hy) { return '<circle cx="' + hx + '" cy="' + hy + '" r="4" fill="#fff" stroke="#c9d3e0" stroke-width="1"/>'; });
  if (ido === "level" || ido === "szirom") hull(6, 7, 60, function (hx, hy, j) {
    var c = ido === "level" ? ["#e88a4a", "#f2c14e", "#d9555f"][j % 3] : ["#f59bb0", "#fffaf2", "#f7c6d4"][j % 3];
    return '<path d="M' + hx + ' ' + hy + ' q8 -10 14 0 q-6 10 -14 0z" fill="' + c + '" stroke="' + BL_K + '" stroke-width="1.5"/>'; });
  /* a rés a fűben (16a, ajto2 lent): a zárt fűcsomó a rét része, mindig ott áll; a nyitott (ajto2) CSS-sel eltünteti */
  s += '<g id="rt-csomo">' + ptTuft(815, false) + '</g>';
  /* a nagy levél: szár jobbról, a lemez tetőként a jobb felső részen */
  s += '<path d="M1200 424 Q1120 300 1010 180" stroke="#4f8f42" stroke-width="12" fill="none" stroke-linecap="round"/>' +
    '<path d="' + RT_LEVEL_TETO + '" fill="' + (ido === "ho" ? "#bfe0ae" : "#9ed686") + '" stroke="' + BL_K + '" stroke-width="3"/>' +
    '<path d="M1010 180 Q860 120 600 166" stroke="#4f8f42" stroke-width="4" fill="none"/>';
  [[920, 150, 880, 90], [820, 148, 770, 96], [720, 156, 690, 118], [1000, 170, 1010, 80]].forEach(function (w) { s += '<path d="M' + w[0] + ' ' + w[1] + ' Q' + (w[0] - 10) + ' ' + (w[1] - 30) + ' ' + w[2] + ' ' + w[3] + '" stroke="#4f8f42" stroke-width="2.5" fill="none"/>'; });
  if (ido === "ho") s += '<path d="M600 150 C760 20 1060 -6 1190 40" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".9"/>';
  if (ido === "eso") [[700, 120], [860, 80], [980, 60], [780, 150], [1100, 70]].forEach(function (p, j) {   /* a cseppek a levélen koppannak */
    s += '<g pointer-events="none"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#e3eef7" stroke="#9fb6cc" stroke-width="1.5"/>' +
      '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="none" stroke="#e3eef7" stroke-width="2">' + (mozog ? '<animate attributeName="r" values="4;14" dur="1.3s" begin="-' + (j * .27).toFixed(2) + 's" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.3s" begin="-' + (j * .27).toFixed(2) + 's" repeatCount="indefinite"/>' : '') + '</circle></g>';
  });
  return s;
}
/* a cél: a nagy pitypang (a fény/folt a lampa pontján); a virág a letett tárgyakkal nő (celAllit), a végén bóbita (rtBobita) */
var RT_CSS = '<style>#rt-virag{transform-box:fill-box;transform-origin:center;transition:transform 1.2s ease,opacity .8s,fill 1s}#rt-bimbo,#rt-arany{transition:opacity 1s}' +
  '.rt-lebeg{animation:rtLeb 3s ease-in-out infinite}@keyframes rtLeb{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}' +
  '.rt-csapkod{animation:rtCsap 1.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes rtCsap{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.45)}}' +
  '.rt-elobuj{animation:rtBuj 1s ease-out}@keyframes rtBuj{from{transform:translate(70px,-20px);opacity:0}to{transform:none;opacity:1}}' +
  '.rt-szall{animation:rtSzall 3.2s ease-out forwards}@keyframes rtSzall{0%{transform:none;opacity:1}80%{opacity:1}100%{transform:translate(var(--dx),var(--dy)) rotate(var(--r));opacity:0}}' +
  '.rt-fuj{animation:blBe .3s ease-out}' +
  '@media (prefers-reduced-motion:reduce){.rt-lebeg,.rt-csapkod,.rt-elobuj{animation:none}}</style>';
function rtPitSVG() {
  var x = 430, y = 392, top = 150, s = RT_CSS + '<g id="rt-pit">';
  s += '<path d="M' + x + ' ' + y + ' Q' + (x - 14) + ' 280 ' + x + ' ' + top + '" stroke="#7fb86a" stroke-width="7" fill="none"/>' +
    '<path d="M' + x + ' ' + y + ' l-70 -20 l18 -6 l-24 -14 l22 -2 l-14 -18 l40 22Z M' + x + ' ' + y + ' l66 -24 l-16 -4 l22 -16 l-22 0 l12 -18 l-40 26Z" fill="#8fcd78" stroke="' + BL_K + '" stroke-width="2"/>';
  s += '<circle id="rt-arany" cx="' + x + '" cy="' + top + '" r="72" fill="#ffe98a" opacity="0"/>';
  s += '<g id="rt-bimbo"><ellipse cx="' + x + '" cy="' + (top + 4) + '" rx="14" ry="22" fill="#8fcd78" stroke="' + BL_K + '" stroke-width="2.5"/><path d="M' + (x - 5) + ' ' + (top - 16) + ' l5 -7 l5 7" fill="#ffe14a" stroke="' + BL_K + '" stroke-width="1.5"/></g>';
  s += '<g id="rt-virag" style="fill:#ffe14a;opacity:0;transform:scale(.3)">';
  for (var b = 0; b < 22; b++) { var q = b * Math.PI / 11, cx = x + 24 * Math.cos(q), cy = top + 24 * Math.sin(q);
    s += '<ellipse cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" rx="17" ry="6" transform="rotate(' + (b * 180 / 11).toFixed(1) + ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')" stroke="#d9a520" stroke-width="1"/>'; }
  for (var b2 = 0; b2 < 14; b2++) { var q2 = b2 * Math.PI / 7 + .2, cx2 = x + 12 * Math.cos(q2), cy2 = top + 12 * Math.sin(q2);
    s += '<ellipse cx="' + cx2.toFixed(1) + '" cy="' + cy2.toFixed(1) + '" rx="10" ry="4.5" transform="rotate(' + (b2 * 180 / 7 + 11).toFixed(1) + ' ' + cx2.toFixed(1) + ' ' + cy2.toFixed(1) + ')" stroke="#d9a520" stroke-width="1"/>'; }
  s += '<circle cx="' + x + '" cy="' + top + '" r="8" fill="#f3b42a"/></g>';
  s += '<g id="rt-bobita" style="display:none"><circle cx="' + x + '" cy="' + top + '" r="44" fill="#fff" opacity=".8" stroke="#d9d2e6" stroke-width="2"/>';
  for (var a = 0; a < 24; a++) { var r = a * Math.PI / 12; s += '<path d="M' + x + ' ' + top + ' l' + (42 * Math.cos(r)).toFixed(1) + ' ' + (42 * Math.sin(r)).toFixed(1) + '" stroke="#e6e0ee" stroke-width="1.5"/>'; }
  s += '<circle cx="' + x + '" cy="' + top + '" r="6" fill="#c9b48a"/></g></g>';
  return s;
}
function rtMag() { return '<path d="M0 0 L0 14" stroke="#b9a98a" stroke-width="1.5"/><path d="M-9 -2 Q0 -12 9 -2" stroke="#fff" stroke-width="3.5" fill="none"/><path d="M-9 -2 Q0 -12 9 -2" stroke="#c9c0da" stroke-width="1" fill="none"/>'; }
/* PÁLYA VÉGE: a pitypang bóbita lesz, Cincin előbújik a nagy levél mögül, elfújja, a magok szállnak */
function rtBobita() {
  var gy = blGyors(), p = blEl("rt-pit"); if (!p) return;
  setTimeout(function () {
    if (!p.isConnected) return;
    var vi = blEl("rt-virag"), ar = blEl("rt-arany"), bo = blEl("rt-bobita");
    if (vi) vi.style.opacity = "0"; if (ar) ar.setAttribute("opacity", "0");
    if (bo) { bo.style.display = ""; bo.classList.add("bl-be"); }
    var c = document.createElementNS("http://www.w3.org/2000/svg", "g");
    c.id = "rt-cincin"; if (!gy) c.setAttribute("class", "rt-elobuj");
    c.innerHTML = (typeof figuraSVG === "function" ? figuraSVG("cincin", "vidam", "alak") : '').replace('<svg ', '<svg x="500" y="112" width="84" height="105" ');
    p.appendChild(c);
    setTimeout(function () {
      if (!p.isConnected) return;
      c.insertAdjacentHTML("beforeend", '<g class="rt-fuj"><path d="M498 150 q-10 -4 -20 0 M500 160 q-12 2 -22 8 M498 140 q-10 -8 -20 -6" stroke="#9fb6cc" stroke-width="3" fill="none" stroke-linecap="round"/></g>');
      var bk = bo && bo.querySelector("circle"); if (bk) bk.setAttribute("opacity", ".35");
      var m = '';
      for (var i = 0; i < 9; i++) {
        var dx = -(90 + i * 34), dy = -(40 + (i * 37) % 110), x0 = 430 + ((i * 23) % 50) - 25, y0 = 150 + ((i * 17) % 40) - 20;
        m += '<g transform="translate(' + x0 + ',' + y0 + ')"><g class="rt-szall" style="--dx:' + dx + 'px;--dy:' + dy + 'px;--r:' + (i % 2 ? 40 : -30) + 'deg;animation-delay:' + (i * .12).toFixed(2) + 's">' + rtMag() + '</g></g>';
      }
      if (!gy) p.insertAdjacentHTML("beforeend", m);
      hangCsilla();
    }, gy ? 0 : 1300);
  }, gy ? 0 : 700);
}
/* nappal katica, este nincs saját (a közös szentjánosbogár jön) */
function rtKatica(x, y, van) {
  if (rtEste()) return null;
  var c = van === "lila" ? "#c9a8e6" : "#e8564e";
  return '<g transform="translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')"><g class="bl-bogar-fenylik"><ellipse rx="12" ry="11" fill="' + c + '" stroke="' + BL_K + '" stroke-width="2"/><path d="M0 -11 V11" stroke="' + BL_K + '" stroke-width="1.5"/>' +
    '<circle cx="-5" cy="1" r="2.4" fill="' + BL_K + '"/><circle cx="5" cy="3" r="2.4" fill="' + BL_K + '"/><circle cx="-4" cy="-6" r="1.8" fill="' + BL_K + '"/><circle cx="5" cy="-5" r="1.8" fill="' + BL_K + '"/><circle cy="-13" r="5" fill="' + BL_K + '"/><circle cx="-2" cy="-14" r="1.2" fill="#fff"/></g></g>';
}
BELSO.ret = {
  szabad: true,   /* szabadtéri: nincs ablak, az ég maga a napszak */
  fal: "#dcecf6", padlo: "#bfe3a0",
  hideg: ["#8aa6c8", 0.10], meleg: ["#ffe08a", 0.10],
  hatter: rtHatter,
  ajto: [1060, 386], kint: [1190, 380],   /* a nagy levél alól indul; a hosszú úton jobbra ki, a magas fű közé */
  esoAlatt: [1060, 386],
  lampa: [430, 150], feny: { x: 430, y: 160, r: 260, sk: 0.25 },
  cel: rtPitSVG,
  celAllit: function (f) {   /* 0 bimbó … 1 aranylik — folyamatosan nő, nem megszámolható */
    var bi = blEl("rt-bimbo"), vi = blEl("rt-virag"), ar = blEl("rt-arany"); if (!vi) return;
    if (bi) bi.style.opacity = f > 0 ? "0" : "1";
    vi.style.opacity = f > 0 ? "1" : "0";
    vi.style.transform = "scale(" + (f > 0 ? 0.45 + 0.55 * f : 0.3).toFixed(3) + ")";
    vi.style.fill = f >= 1 ? "#ffc93a" : "#ffe14a";
    if (ar) ar.setAttribute("opacity", f >= 1 ? ".5" : "0");
  },
  vege: rtBobita,
  bogarRajz: rtKatica,
  targyak: rtTargyak(["tolgy", "lohere", "nyir", "pafrany"]),   /* alap (a futás a keszlet-ből kapja) */
  keszlet: { fajtak: RT_FAJTAK, db: 4, targyak: rtTargyak },
  ablakok: [],
  /* 8 apróság a réten, sorban (teljes végigjátszásonként 1 marad meg) */
  aprosagok: [
    { nev: "csigaház", x: 1000, y: 360, rajz: function () { return '<ellipse cx="1000" cy="374" rx="20" ry="4" fill="#3c2a50" opacity=".1"/><circle cx="1000" cy="358" r="15" ' + blKesz("#f3c6a0") + '/><path d="M1000 358 m-7 0 a7 7 0 1 1 7 7 a4 4 0 0 1 -3 -5" stroke="' + BL_K + '" stroke-width="2" fill="none"/>'; } },
    { nev: "kavicskupac", x: 140, y: 372, rajz: function () { return '<circle cx="128" cy="376" r="10" ' + blKesz("#d9d2c6") + '/><circle cx="150" cy="378" r="8" ' + blKesz("#e8e2d6") + '/><circle cx="139" cy="362" r="7" ' + blKesz("#cfc6b8") + '/>'; } },
    { nev: "gombacsalád", x: 748, y: 330, rajz: function () { var s = ''; [[734, 340, 1], [756, 334, 1.3], [774, 342, .8]].forEach(function (g) { var k = g[2];
        s += '<rect x="' + (g[0] - 3 * k) + '" y="' + (g[1] - 4 * k) + '" width="' + 6 * k + '" height="' + 14 * k + '" rx="2" ' + blKesz("#fffaf2") + '/><path d="M' + (g[0] - 11 * k) + ' ' + (g[1] - 3 * k) + ' Q' + g[0] + ' ' + (g[1] - 20 * k) + ' ' + (g[0] + 11 * k) + ' ' + (g[1] - 3 * k) + 'Z" ' + blKesz("#f0766a") + '/><circle cx="' + (g[0] - 3 * k) + '" cy="' + (g[1] - 9 * k) + '" r="' + 2 * k + '" fill="#fffaf2"/>'; }); return s; } },
    { nev: "harangvirág", x: 1150, y: 336, rajz: function () { var s = '<path d="M1150 384 Q1146 340 1160 306" stroke="#5a9a4a" stroke-width="3" fill="none"/>';
        [[1160, 306], [1150, 330], [1146, 354]].forEach(function (b) { s += '<path d="M' + b[0] + ' ' + b[1] + ' q-10 2 -10 14 h20 q0 -12 -10 -14z" ' + blKesz("#a8b8f0") + '/>'; }); return s; } },
    { nev: "szitakötő", x: 700, y: 290, rajz: function () { return '<g class="rt-lebeg"><ellipse cx="686" cy="284" rx="16" ry="6" fill="#e6f4ff" opacity=".85" stroke="' + BL_K + '" stroke-width="1.5"/><ellipse cx="714" cy="284" rx="16" ry="6" fill="#e6f4ff" opacity=".85" stroke="' + BL_K + '" stroke-width="1.5"/>' +
        '<ellipse cx="688" cy="296" rx="13" ry="5" fill="#e6f4ff" opacity=".85" stroke="' + BL_K + '" stroke-width="1.5"/><ellipse cx="712" cy="296" rx="13" ry="5" fill="#e6f4ff" opacity=".85" stroke="' + BL_K + '" stroke-width="1.5"/><path d="M700 280 V316" stroke="#5aa8c8" stroke-width="5" stroke-linecap="round"/><circle cx="700" cy="278" r="5" ' + blKesz("#5aa8c8") + '/></g>'; } },
    { nev: "pókháló harmattal", x: 150, y: 190, rajz: function () { var s = '<g opacity=".85">', c = [150, 190];
        for (var a = 0; a < 8; a++) { var r = a * Math.PI / 4; s += '<path d="M150 190 l' + (40 * Math.cos(r)).toFixed(1) + ' ' + (40 * Math.sin(r)).toFixed(1) + '" stroke="#fff" stroke-width="1.6"/>'; }
        [14, 26, 38].forEach(function (rr) { var pt = []; for (var a2 = 0; a2 < 8; a2++) { var q = a2 * Math.PI / 4; pt.push((c[0] + rr * Math.cos(q)).toFixed(1) + ' ' + (c[1] + rr * Math.sin(q)).toFixed(1)); } s += '<path d="M' + pt.join(' L') + 'Z" stroke="#fff" stroke-width="1.4" fill="none"/>'; });
        return s + '<circle class="bl-pislog" cx="176" cy="180" r="3.5" fill="#e6f4ff" stroke="#9fb6cc"/><circle class="bl-pislog" style="animation-delay:-1.4s" cx="132" cy="210" r="3" fill="#e6f4ff" stroke="#9fb6cc"/></g>'; } },
    { nev: "lepke a fűszálon", x: 72, y: 214, rajz: function () { return '<g transform="translate(70,214)"><g class="rt-csapkod"><path d="M0 0 C-22 -22 -30 4 -4 6 C-24 14 -12 30 0 8 C12 30 24 14 4 6 C30 4 22 -22 0 0Z" ' + blKesz("#f59bb0") + '/><circle cx="-12" cy="-4" r="3" fill="#fffaf2"/><circle cx="12" cy="-4" r="3" fill="#fffaf2"/></g><path d="M0 -6 V12" stroke="' + BL_K + '" stroke-width="3" stroke-linecap="round"/></g>'; } },
    { nev: "szamóca", x: 905, y: 318, rajz: function () { return '<path d="M896 340 Q892 322 898 312 M914 340 Q918 326 912 318" stroke="#5a9a4a" stroke-width="2.5" fill="none"/><path d="M880 340 q8 -14 18 -2 q8 -12 18 0" fill="#8fcd78" stroke="' + BL_K + '" stroke-width="1.5"/>' +
        '<path d="M892 312 q6 -4 12 0 q0 12 -6 16 q-6 -4 -6 -16z" ' + blKesz("#e8564e") + '/><path d="M906 318 q6 -4 12 0 q0 12 -6 16 q-6 -4 -6 -16z" ' + blKesz("#e8564e") + '/><circle cx="897" cy="318" r="1" fill="#fffaf2"/><circle cx="912" cy="324" r="1" fill="#fffaf2"/>'; } }
  ]
};
/* ═════ 🌊 A PATAK-ZUG (a Bújócska-rét 2. szobája) + a rés a fűben — rajzterv: Matekos\allomasok-16a-ret-2-zug-rajzterv.html, mind A (11-29) ═════
   A rés: az 1. zugban a mohapárna mögött áll egy fűcsomó (rtHatter, #rt-csomo, mindig ott), a 8. apróság után az ajto2 szétnyitja.
   A Patak-zug szabadtéri szoba (mint a rét): hatter(v) = ég + patak, ablak nincs; 4 levél = csúszda / híd / vitorla / függőágy, 5. a pihefészek;
   cél: tündérrózsa a vízen; vége: Cincin a rönkből a kőre, le a csúszdán, loccs, a kis rózsalevélre; bogár: kék boglárka (este a közös). A segédek neve pt-/PT_ kezdetű.
   Az 1. zug segédeit (rtLev, RT_EG, RT_FU, RT_CSS, rtEvszak, rtEste, RT_SZIN, RT_FAJTAK) használja, azokat nem változtatja. */
var PT_KILAT = '<ellipse cx="815" cy="350" rx="24" ry="6" fill="#bfe0f5"/><path d="M803 350 q8 -3 16 0" stroke="#fff" stroke-width="2" fill="none"/><path d="M830 352 V288" stroke="#7a9a4a" stroke-width="2.5"/><rect x="826" y="280" width="8" height="22" rx="4" fill="#9a6a3a"/>';
var PT_PIT = '<path d="M100 362 Q96 320 102 298" stroke="#7fb86a" stroke-width="3" fill="none"/><circle cx="102" cy="292" r="12" fill="#ffe14a" stroke="#d9a520" stroke-width="1.5"/>';
/* fűcsomó: C = közép; nyit = szétnyílt (belso: a résen át látszó dolgok); a zárt csomó 8 szál, B = 362 */
function ptTuft(C, nyit, belso) {
  var s = '', B = 362;
  if (nyit) s += '<path d="M' + (C - 31) + ' ' + B + ' Q' + (C - 33) + ' 276 ' + C + ' 250 Q' + (C + 33) + ' 276 ' + (C + 31) + ' ' + B + 'Z" fill="#fff4c4"/>' + (belso || '') +
    '<path d="M' + (C - 29) + ' ' + (B + 2) + ' L' + (C - 75) + ' 400 L' + (C + 75) + ' 400 L' + (C + 29) + ' ' + (B + 2) + 'Z" fill="#fff3b0" opacity=".45"/>';
  [-44, -32, -20, -8, 8, 20, 32, 44].forEach(function (d, i) {
    var h = 118 + ((i * 37) % 32), x0 = C + d, k = d < 0 ? -1 : 1, cx, tx;
    if (nyit) { cx = x0 + k * 14; tx = x0 + k * (40 + Math.abs(d) * .4); } else { tx = x0 + (i % 2 ? 6 : -6); cx = x0 + (i % 2 ? 3 : -3); }
    s += '<path d="M' + x0 + ' ' + B + ' Q' + cx + ' ' + (B - h * .55) + ' ' + tx + ' ' + (B - h) + '" stroke="' + (i % 2 ? "#7cbf6a" : "#8fcd78") + '" stroke-width="9" fill="none" stroke-linecap="round"/>';
  });
  return s;
}
/* a kis ajtó a rét 1. zugában: a zárt csomót eltünteti, a szétnyílt szálak közt fény, víz, buzogány */
BELSO.ret.ajto2 = { x: 815, y: 300, rajz: function () {
  return '<style>#rt-csomo{display:none}</style>' + ptTuft(815, true, PT_KILAT) +
    '<path d="M786 364 L748 420 L882 420 L844 364Z" fill="#fff3b0" opacity=".3"/>'; } };

/* ── a Patak-zug háttere: ég (az rtHatter logikája), patak, kő, híd-kövek, tutaj, nád, rönk, visszarés ── */
function ptHatter(v) {
  v = v || { ns: "del", ido: "tiszta" };
  var ns = v.ns || "del", ido = v.ido || "tiszta", E = RT_EG[ido === "eso" || ido === "ho" ? ido : ns] || RT_EG.del, ev = rtEvszak(), G = RT_FU[ev], mozog = !nyugiMod(), este = ns === "este";
  var Tf = ev === "osz" ? ["#d9c98a", "#bfae6a"] : ev === "tel" ? ["#d8e6d6", "#b8cdb4"] : ["#b6d99a", "#9cc883"];   /* fák: lomb, lelógó levelek */
  var s = '<defs><linearGradient id="pt-eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + E[0] + '"/><stop offset="1" stop-color="' + E[1] + '"/></linearGradient></defs>' +
    '<rect width="1200" height="560" fill="url(#pt-eg)"/>';
  if (ido !== "eso") {   /* nap / hold */
    if (este) s += '<circle cx="250" cy="86" r="26" fill="#fffaf2"/><circle cx="262" cy="78" r="23" fill="' + E[0] + '"/>' +
      [[120, 60], [380, 40], [460, 110], [640, 34], [880, 40], [1040, 60]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.6" fill="#fffaf2"/>'; }).join('') +
      '<circle cx="200" cy="200" r="34" fill="#ffc98a" opacity=".9"/>';   /* a lemenő nap a domb mögött (a patak tükrözi) */
    else { var N = { reggel: [170, 120, "#ffe7a0"], del: [300, 70, "#ffe27a"], delutan: [130, 170, "#ffc870"] }[ns] || [300, 70, "#ffe27a"];
      s += '<circle cx="' + N[0] + '" cy="' + N[1] + '" r="54" fill="' + N[2] + '" opacity=".35"/><circle cx="' + N[0] + '" cy="' + N[1] + '" r="34" fill="' + N[2] + '"/>'; }
  }
  if (ido === "felhos" || ido === "eso" || ido === "ho") [[230, 74, 1], [600, 56, 1.1], [470, 120, .8], [90, 40, .7], [900, 70, .9]].forEach(function (c, i) {
    var m = 40 * c[2], f = ido === "eso" ? "#eef1f5" : "#fffaf2";
    s += '<g>' + (mozog ? '<animateTransform attributeName="transform" type="translate" values="0 0;' + (i % 2 ? -14 : 14) + ' 0;0 0" dur="' + (12 + i * 3) + 's" repeatCount="indefinite"/>' : '') +
      '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="' + 2.2 * m + '" ry="' + .7 * m + '" fill="' + f + '"/><circle cx="' + (c[0] - .5 * m) + '" cy="' + (c[1] - .4 * m) + '" r="' + .8 * m + '" fill="' + f + '"/><circle cx="' + (c[0] + .6 * m) + '" cy="' + (c[1] - .3 * m) + '" r="' + .6 * m + '" fill="' + f + '"/></g>';
  });
  s += '<path d="M0 250 Q220 206 440 236 T880 224 T1200 240 L1200 560 L0 560Z" fill="' + G[0] + '"/>';
  [[540, 214, 34], [600, 204, 46], [668, 216, 32]].forEach(function (f) {   /* három távoli fa */
    s += '<path d="M' + f[0] + ' ' + (f[1] + 30) + ' V' + (f[1] + 8) + '" stroke="#a88a6a" stroke-width="5"/><ellipse cx="' + f[0] + '" cy="' + f[1] + '" rx="' + f[2] + '" ry="' + (f[2] * .8) + '" fill="' + Tf[0] + '"/>';
    for (var j = -2; j <= 2; j++) s += '<path d="M' + (f[0] + j * f[2] * .35) + ' ' + (f[1] + 4) + ' q2 18 -2 30" stroke="' + Tf[1] + '" stroke-width="3" fill="none"/>';
  });
  s += '<path d="M0 286 Q400 262 800 282 T1200 274 L1200 560 L0 560Z" fill="' + G[1] + '"/>';
  if (ido === "ho") [[200, 238, 120, 10], [760, 236, 90, 8], [1110, 290, 80, 7], [560, 392, 110, 9]].forEach(function (e) { s += '<ellipse cx="' + e[0] + '" cy="' + e[1] + '" rx="' + e[2] + '" ry="' + e[3] + '" fill="#fff" opacity=".8"/>'; });
  for (var i = 0; i < 26; i++) { var x = i * 48 + 10; if (x > 780 && x < 930) continue; var h = 34 + (i * 37 % 44);
    s += '<path d="M' + x + ' 400 q6 -' + h / 2 + ' ' + (i % 2 ? 10 : -8) + ' -' + h + '" stroke="' + G[2] + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; }
  /* a patak: a távolból jön, elöl a híd alatt kifolyik */
  s += '<path d="M140 268 Q300 264 420 284 Q600 302 740 302 Q880 302 900 336 L912 400 L798 400 Q792 352 700 340 Q480 332 400 306 Q280 286 140 274Z" fill="' + (ido === "ho" ? "#e3eef7" : este ? "#cbc6e8" : "#cfe6f5") + '" stroke="#9fb6cc" stroke-width="2.5"/>' +
    '<path d="M330 286 q14 -3 28 0 M520 318 q18 -4 36 0 M760 326 q16 -4 32 0 M836 378 q14 -4 28 0" stroke="#fff" stroke-width="2" fill="none" opacity=".85"/>';
  if (este && ido !== "eso") s += '<ellipse cx="330" cy="282" rx="34" ry="4" fill="#ffd9a0" opacity=".75"/>';
  /* a helyek, amíg nincs rajtuk levél: a nagy kő, a híd két köve, a tutaj árboccal, a nádpár */
  s += '<path d="M424 354 Q416 304 452 292 Q498 284 512 318 Q522 352 502 358Z" fill="#d9d2c6" stroke="' + BL_K + '" stroke-width="2.5"/><path d="M440 306 q12 -8 26 -6" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>' +
    '<ellipse cx="790" cy="368" rx="20" ry="11" fill="#d9d2c6" stroke="' + BL_K + '" stroke-width="2.5"/><ellipse cx="918" cy="368" rx="20" ry="11" fill="#d9d2c6" stroke="' + BL_K + '" stroke-width="2.5"/>' +
    '<rect x="302" y="280" width="56" height="10" rx="4" fill="#b07a4a" stroke="' + BL_K + '" stroke-width="2"/><path d="M330 282 V228" stroke="#8a5a3a" stroke-width="3"/>';
  [[990, 150], [1110, 138]].forEach(function (n) {
    s += '<path d="M' + n[0] + ' 372 Q' + (n[0] - 6) + ' 260 ' + n[0] + ' ' + n[1] + '" stroke="#7a9a4a" stroke-width="4" fill="none"/><rect x="' + (n[0] - 7) + '" y="' + (n[1] + 6) + '" width="14" height="40" rx="7" fill="#9a6a3a" stroke="' + BL_K + '" stroke-width="2"/>' +
      '<path d="M' + n[0] + ' 360 Q' + (n[0] - 30) + ' 300 ' + (n[0] - 40) + ' 250 M' + n[0] + ' 350 Q' + (n[0] + 26) + ' 300 ' + (n[0] + 34) + ' 262" stroke="#8fcd78" stroke-width="6" fill="none" stroke-linecap="round"/>';
  });
  /* az odvas rönk jobbra (esőben ide bújnak; ide nem esik) */
  s += '<rect x="1030" y="292" width="200" height="100" rx="46" fill="#c99a6a" stroke="' + BL_K + '" stroke-width="3"/><path d="M1080 300 q40 -12 120 0" stroke="#9fcf7e" stroke-width="10" fill="none" stroke-linecap="round"/>' +
    '<path d="M1090 330 h80 M1100 356 h90" stroke="#a8764f" stroke-width="2.5"/><ellipse cx="1046" cy="342" rx="30" ry="46" fill="#a8764f" stroke="' + BL_K + '" stroke-width="3"/><ellipse cx="1048" cy="344" rx="20" ry="34" fill="#5a4030"/>';
  /* a visszarés bal szélen: átlátni az 1. zug pitypangjára */
  s += ptTuft(95, true, PT_PIT);
  /* hulló dolgok (a rönkre nem esik) */
  var hull = function (db, dur, dx, rajz) {
    for (var j = 0; j < db; j++) { var hx = 10 + (j * 97) % 1180, hy = 20 + (j * 53) % 330; if (hx > 1000 && hy > 190) continue;
      s += '<g pointer-events="none">' + (mozog ? '<animateTransform attributeName="transform" type="translate" from="' + (-dx / 2) + ' -60" to="' + (dx / 2) + ' 60" dur="' + dur + 's" begin="-' + (j * dur / db).toFixed(2) + 's" repeatCount="indefinite"/>' : '') + rajz(hx, hy, j) + '</g>'; }
  };
  if (ido === "eso") {
    hull(40, .9, -12, function (hx, hy) { return '<path d="M' + hx + ' ' + hy + ' l-5 16" stroke="#8fa8c2" stroke-width="2.5" stroke-linecap="round"/>'; });
    [[360, 290], [580, 322], [700, 330], [850, 384], [470, 300], [760, 340]].forEach(function (p, j) {   /* a cseppek karikákat vetnek a patakon */
      var b = (j * .22).toFixed(2), an = function (a, v) { return mozog ? '<animate attributeName="' + a + '" values="' + v + '" dur="1.4s" begin="-' + b + 's" repeatCount="indefinite"/>' : ''; };
      s += '<g pointer-events="none"><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + (mozog ? 12 : 14) + '" ry="3.5" fill="none" stroke="#fff" stroke-width="2">' + an("rx", "4;24") + an("ry", "1.2;7") + an("opacity", "1;0") + '</ellipse>' +
        (mozog ? '' : '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="22" ry="6" fill="none" stroke="#fff" stroke-width="1.2" opacity=".6"/>') + '</g>';
    });
  }
  if (ido === "ho") hull(22, 6, 18, function (hx, hy) { return '<circle cx="' + hx + '" cy="' + hy + '" r="4" fill="#fff" stroke="#c9d3e0" stroke-width="1"/>'; });
  if (ido === "level" || ido === "szirom") hull(6, 7, 60, function (hx, hy, j) {
    var c = ido === "level" ? ["#e88a4a", "#f2c14e", "#d9555f"][j % 3] : ["#f59bb0", "#fffaf2", "#f7c6d4"][j % 3];
    return '<path d="M' + hx + ' ' + hy + ' q8 -10 14 0 q-6 10 -14 0z" fill="' + c + '" stroke="' + BL_K + '" stroke-width="1.5"/>'; });
  return s;
}

/* ── a 4 szerep-hely (a rajzterv H3-ja): csúszda, híd, vitorla, függőágy; a levél-rajz az rtLev; mind megmozdul a helyén ── */
var PT_SZEREP = [
  { nev: "csúszda", x: 518, y: 312, rx: 56, ry: 44, all: [560, 386], tr: 'rotate(-64) scale(.8,1.05)',
    disz: '<circle class="bl-pislog" cx="48" cy="12" r="3" fill="#e6f4ff" stroke="#9fb6cc"/><circle class="bl-pislog" style="animation-delay:-1.6s" cx="60" cy="4" r="2.5" fill="#e6f4ff" stroke="#9fb6cc"/>' },   /* a cseppek pislognak a végén */
  { nev: "híd", x: 854, y: 358, rx: 58, ry: 20, all: [720, 386], tr: 'rotate(-90) scale(.42,1.35)',
    mozg: '<animateTransform attributeName="transform" type="translate" values="0 0;0 2.5;0 0;0 -1;0 0" dur="2.2s" repeatCount="indefinite"/>' },   /* kicsit rugózik */
  { nev: "vitorla", x: 330, y: 252, rx: 34, ry: 36, all: [190, 386], tr: 'rotate(180) scale(.7,.7)',
    ibe: '<rect x="-28" y="28" width="56" height="10" rx="4" fill="#b07a4a" stroke="' + BL_K + '" stroke-width="2"/><path d="M0 30 V-24" stroke="#8a5a3a" stroke-width="3"/>',   /* a tutaj a levéllel ring */
    mozg: '<animateTransform attributeName="transform" type="rotate" values="-4 0 33;4 0 33;-4 0 33" dur="4.5s" repeatCount="indefinite"/>' },
  { nev: "függőágy", x: 1050, y: 236, rx: 56, ry: 26, all: [960, 386], tr: 'rotate(-90) scale(.5,1.3)',
    ibe: '<path d="M-60 -22 L-56 0 M60 -32 L56 0" stroke="#8a6a4a" stroke-width="2.5"/>',   /* a két kötél (a rajzterv disz2-je) */
    mozg: '<animateTransform attributeName="transform" type="rotate" values="-3 0 -27;3 0 -27;-3 0 -27" dur="3.8s" repeatCount="indefinite"/>' }
];
/* az rtLevTargy mása: az ibe a mozgó csoportba kerül a levél ELÉ/mellé (tutaj, kötél), a disz utána */
function ptLevTargy(sz, fajta, szin) {
  return { nev: sz.nev, x: sz.x, y: sz.y, rx: sz.rx, ry: sz.ry, all: sz.all, fajta: fajta, rajz: function (m) {
    var mozog = m !== "korv" && !blGyors(), s = '';
    if (m !== "korv" && rtEste()) s += '<ellipse rx="' + (sz.rx + 10) + '" ry="' + (sz.ry + 12) + '" fill="#fff3b0" opacity=".35"/>';
    s += '<g>' + (mozog && sz.mozg ? sz.mozg : '') + (m !== "korv" && sz.ibe ? sz.ibe : '') + '<g transform="' + sz.tr + '">' + rtLev(fajta, szin, m) + '</g>' + (m !== "korv" && sz.disz ? sz.disz : '') + '</g>';
    return s;
  } };
}
var PT_FESZEK = { nev: "pihefészek", x: 250, y: 378, rx: 90, ry: 28, all: [400, 386], fekhely: true, rajz: function (m) {   /* a pitypang pihéi (az 1. zugban Cincin elfújta) */
  var s = '<ellipse rx="90" ry="28" ' + blAttr(m, "#e8d6a6") + '/>';
  if (m === "korv") return s;
  s += '<path d="M-80 -4 q40 -14 80 -4 q40 -12 76 2 M-70 10 q50 10 140 -2" stroke="#b08a5a" stroke-width="3" fill="none"/>';
  [[-50, -14], [-14, -20], [24, -16], [58, -10], [0, -4]].forEach(function (p) {
    s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="#fff" opacity=".9" stroke="#d9d2e6"/>';
    for (var a = 0; a < 6; a++) { var r = a * Math.PI / 3; s += '<path d="M' + p[0] + ' ' + p[1] + ' l' + (8 * Math.cos(r)).toFixed(1) + ' ' + (8 * Math.sin(r)).toFixed(1) + '" stroke="#e6e0ee" stroke-width="1"/>'; }
  });
  return s;
} };
function ptTargyak(negyes) {
  var P4 = RT_SZIN[rtEvszak()];
  return PT_SZEREP.map(function (sz, i) { var f = negyes[i] || RT_FAJTAK[i]; return ptLevTargy(sz, f, P4[(i + RT_FAJTAK.indexOf(f)) % 4]); }).concat([PT_FESZEK]);
}

/* ── a cél: tündérrózsa a vízen (bimbó → nyílik → aranylik); a vége Cincin (ptVege) ── */
var PT_CSS = '<style>#pt-virag{transform-box:fill-box;transform-origin:center;transition:transform 1.2s ease,opacity .8s,fill 1s}#pt-bimbo,#pt-arany{transition:opacity 1s}' +
  '.pt-cin{animation:ptCin 4.4s ease-in-out forwards;opacity:0}' +
  '@keyframes ptCin{0%{transform:translate(1046px,372px);opacity:0}6%{transform:translate(1046px,372px);opacity:1}18%{transform:translate(918px,352px)}28%{transform:translate(790px,352px)}' +
    '44%{transform:translate(468px,292px)}47%{transform:translate(468px,292px)}66%{transform:translate(572px,332px);animation-timing-function:ease-out}74%{transform:translate(640px,300px)}86%{transform:translate(724px,332px)}100%{transform:translate(724px,334px);opacity:1}}' +
  '.pt-locs{animation:ptLocs 4.4s linear forwards;opacity:0;transform-box:fill-box;transform-origin:center}@keyframes ptLocs{0%,64%{opacity:0;transform:scale(.3)}72%{opacity:1;transform:scale(1)}90%,100%{opacity:0;transform:scale(1.6)}}' +
  '.pt-ugr{animation:ptUgr 6.5s ease-in-out infinite;opacity:0;transform-box:fill-box;transform-origin:center}@keyframes ptUgr{0%,58%{opacity:0;transform:translate(0,0) rotate(-65deg)}60%{opacity:1;transform:translate(0,0) rotate(-65deg)}69%{transform:translate(18px,-28px) rotate(0)}78%{opacity:1;transform:translate(36px,0) rotate(65deg)}80%,100%{opacity:0;transform:translate(36px,0) rotate(65deg)}}' +
  '@media (prefers-reduced-motion:reduce){.pt-cin{animation:none;opacity:1;transform:translate(724px,334px)}.pt-locs,.pt-ugr{animation:none;opacity:0}}</style>';
function ptSzirom(x, y, a, L, rx, ry, f, st) {
  var r = a * Math.PI / 180, cx = x + L * Math.sin(r), cy = y - L * Math.cos(r);
  return '<ellipse cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" rx="' + rx.toFixed(1) + '" ry="' + ry.toFixed(1) + '" transform="rotate(' + a + ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')" fill="' + f + '" stroke="' + st + '" stroke-width="1.5"/>';
}
function ptRozsaSVG() {
  var x = 640, y = 314, k = 1.1, s = RT_CSS + PT_CSS + '<g id="pt-rozsa">';
  s += '<ellipse cx="' + x + '" cy="' + (y + 10) + '" rx="48" ry="13" fill="#8fcd78" stroke="' + BL_K + '" stroke-width="2.5"/><path d="M' + x + ' ' + (y + 10) + ' L' + (x + 46) + ' ' + (y + 4) + ' L' + (x + 46) + ' ' + (y + 14) + 'Z" fill="#cfe6f5"/>' +
    '<ellipse cx="724" cy="338" rx="36" ry="10" fill="#9fd68a" stroke="' + BL_K + '" stroke-width="2"/>';
  s += '<circle id="pt-arany" cx="' + x + '" cy="' + (y - 10) + '" r="62" fill="#ffe98a" opacity="0"/>';
  s += '<g id="pt-bimbo"><path d="M' + x + ' ' + (y + 6) + ' Q' + (x - 12) + ' ' + (y - 10) + ' ' + x + ' ' + (y - 28) + ' Q' + (x + 12) + ' ' + (y - 10) + ' ' + x + ' ' + (y + 6) + 'Z" fill="#f3c6d8" stroke="' + BL_K + '" stroke-width="2"/>' +
    '<path d="M' + (x - 10) + ' ' + (y + 4) + ' Q' + x + ' ' + (y - 14) + ' ' + (x + 10) + ' ' + (y + 4) + '" fill="#8fcd78" stroke="' + BL_K + '" stroke-width="1.5"/></g>';
  s += '<g id="pt-virag" style="opacity:0;transform:scale(.3);fill:#f3b42a">';
  for (var a = -80; a <= 80; a += 20) s += ptSzirom(x, y, a, 16 * k, 7 * k, 17 * k, "#fffaf2", "#f0a8c0");
  for (var a2 = -50; a2 <= 50; a2 += 25) s += ptSzirom(x, y, a2, 10 * k, 5 * k, 12 * k, "#f7c6d4", "#e890b0");
  s += '<circle cx="' + x + '" cy="' + (y - 4) + '" r="' + (6 * k).toFixed(1) + '" fill="#f3b42a" stroke="#d9a520" stroke-width="1"/></g></g>';
  return s;
}
/* a cél állapota: 0 bimbó … 1 aranylik — folyamatosan nő (mint az rtHatter pitypangja) */
function ptCelAllit(f) {
  var bi = blEl("pt-bimbo"), vi = blEl("pt-virag"), ar = blEl("pt-arany"); if (!vi) return;
  if (bi) bi.style.opacity = f > 0 ? "0" : "1";
  vi.style.opacity = f > 0 ? "1" : "0";
  vi.style.transform = "scale(" + (f > 0 ? 0.45 + 0.55 * f : 0.3).toFixed(3) + ")";
  if (ar) ar.setAttribute("opacity", f >= 1 ? ".5" : "0");
}
/* PÁLYA VÉGE: Cincin kibújik a rönkből, a kőre ugrik, lecsúszik a csúszdán, loccs, felül a kis tündérrózsa-levélre és ott marad (~4,4 s) */
function ptVege() {
  var gy = blGyors(), p = blEl("pt-rozsa"); if (!p) return;
  setTimeout(function () {
    if (!p.isConnected) return;
    var c = document.createElementNS("http://www.w3.org/2000/svg", "g");
    c.id = "pt-cincin";
    if (gy) c.setAttribute("style", "transform:translate(724px,334px)"); else c.setAttribute("class", "pt-cin");
    c.innerHTML = (typeof figuraSVG === "function" ? figuraSVG("cincin", "vidam", "alak") : '').replace('<svg ', '<svg x="-42" y="-100" width="84" height="105" ');
    p.appendChild(c);
    if (!gy) {
      p.insertAdjacentHTML("beforeend", '<g class="pt-locs" pointer-events="none"><ellipse cx="572" cy="336" rx="26" ry="7" fill="none" stroke="#fff" stroke-width="2.5"/><ellipse cx="572" cy="336" rx="14" ry="4" fill="none" stroke="#fff" stroke-width="2"/>' +
        '<circle cx="556" cy="318" r="4" fill="#e6f4ff" stroke="#9fb6cc" stroke-width="1.5"/><circle cx="572" cy="308" r="3.5" fill="#e6f4ff" stroke="#9fb6cc" stroke-width="1.5"/><circle cx="590" cy="318" r="4" fill="#e6f4ff" stroke="#9fb6cc" stroke-width="1.5"/></g>');
      setTimeout(function () { if (p.isConnected) hangCsilla(); }, 2900);   /* a loccs (66% × 4,4 s) */
    } else hangCsilla();
  }, gy ? 0 : 700);
}
/* nappal kék boglárka (kerülőnél lilás), este nincs saját (a közös szentjánosbogár jön); a szárnyak lassan csukódnak */
function ptBoglarka(x, y, van) {
  if (rtEste()) return null;
  var c = van === "lila" ? "#c9a8e6" : "#8fb8f0";
  return '<g transform="translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')"><g class="bl-bogar-fenylik"><g class="rt-csapkod" style="animation-duration:3.4s">' +
    '<ellipse cx="-7" cy="0" rx="8" ry="12" fill="' + c + '" stroke="' + BL_K + '" stroke-width="1.8" transform="rotate(-22 -7 0)"/><ellipse cx="7" cy="0" rx="8" ry="12" fill="' + c + '" stroke="' + BL_K + '" stroke-width="1.8" transform="rotate(22 7 0)"/>' +
    '<circle cx="-7" cy="-3" r="2" fill="#fffaf2"/><circle cx="7" cy="-3" r="2" fill="#fffaf2"/></g><path d="M0 -10 V10" stroke="' + BL_K + '" stroke-width="3" stroke-linecap="round"/></g></g>';
}

BELSO.ret.szobak = [{
  nev: "Patak-zug", szabad: true,
  fal: "#e0eef6", padlo: "#bfe3a0",
  hideg: ["#8aa6c8", 0.10], meleg: ["#ffe08a", 0.10],
  hatter: ptHatter,
  ablakok: [],
  ajto: [190, 386], kint: [95, 380],   /* a visszarés bal szélen: onnan jönnek, oda mennek vissza */
  esoAlatt: [1050, 386],               /* esőben az odvas rönk szájánál */
  lampa: [640, 300], feny: { x: 640, y: 300, r: 260, sk: 0.25 },
  cel: ptRozsaSVG, celAllit: ptCelAllit, vege: ptVege, bogarRajz: ptBoglarka,
  targyak: ptTargyak(["tolgy", "lohere", "nyir", "pafrany"]),   /* alap (a futás a keszlet-ből kapja) */
  keszlet: { fajtak: RT_FAJTAK, db: 4, targyak: ptTargyak },
  /* 8 apróság (mind mozog vagy csillan): nefelejcs a parton · béka a híd kövén · kavicsgát a patakban · kagylóhéj a parton · kiugró kishal · toll a nádban · barkaág a visszarésnél · kis vízimalom */
  aprosagok: [
    { nev: "nefelejcs", x: 612, y: 380, rajz: function () { var s = '<g class="bl-ring"><path d="M606 394 Q604 380 610 368 M622 394 Q626 382 622 374 M594 394 Q592 384 598 376" stroke="#5a9a4a" stroke-width="3" fill="none"/>';
        [[610, 366], [622, 372], [598, 374]].forEach(function (f) { for (var a = 0; a < 5; a++) { var r = a * 2 * Math.PI / 5; s += '<circle cx="' + (f[0] + 4.6 * Math.cos(r)).toFixed(1) + '" cy="' + (f[1] + 4.6 * Math.sin(r)).toFixed(1) + '" r="3.6" fill="#8fb8f0" stroke="' + BL_K + '" stroke-width="1.2"/>'; } s += '<circle cx="' + f[0] + '" cy="' + f[1] + '" r="2.4" fill="#ffe14a"/>'; });
        return s + '</g>'; } },
    { nev: "béka", x: 918, y: 352, rajz: function () { var m = !nyugiMod();
        return '<g transform="translate(918,352)"><ellipse rx="14" ry="9" ' + blKesz("#8fcd78") + '/><circle cx="-6" cy="-8" r="4.5" fill="#fffaf2" stroke="' + BL_K + '" stroke-width="1.5"/><circle cx="6" cy="-8" r="4.5" fill="#fffaf2" stroke="' + BL_K + '" stroke-width="1.5"/><circle cx="-6" cy="-8" r="2" fill="' + BL_K + '"/><circle cx="6" cy="-8" r="2" fill="' + BL_K + '"/>' +
          '<ellipse cy="4" rx="5" ry="3" fill="#e4f3c4">' + (m ? '<animate attributeName="ry" values="3;5.5;3" dur="1.1s" repeatCount="indefinite"/><animate attributeName="rx" values="5;7;5" dur="1.1s" repeatCount="indefinite"/>' : '') + '</ellipse></g>'; } },
    { nev: "kavicsgát", x: 217, y: 272, rajz: function () { var s = '';
        [[196, 273, 6], [209, 271, 7], [223, 273, 6], [236, 271, 5]].forEach(function (c) { s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" ' + blKesz("#d9d2c6") + '/>'; });
        return s + '<path class="bl-pislog" d="M245 270 q8 -3 16 0 M245 276 q8 3 16 0" stroke="#fff" stroke-width="2" fill="none"/><path class="bl-pislog" style="animation-delay:-1.7s" d="M176 270 q-6 -2 -12 0" stroke="#fff" stroke-width="2" fill="none"/>'; } },
    { nev: "kagylóhéj", x: 700, y: 380, rajz: function () { return '<g transform="translate(700,380)"><path d="M-14 6 Q-16 -10 0 -14 Q16 -10 14 6Z" ' + blKesz("#f7c6d4") + '/><path d="M0 -14 V6 M-7 -12 L-8 6 M7 -12 L8 6" stroke="' + BL_K + '" stroke-width="1.5" opacity=".6"/><circle class="bl-pislog" cx="8" cy="-10" r="3" fill="#fff" opacity=".9"/></g>'; } },
    { nev: "kiugró kishal", x: 372, y: 292, rajz: function () { return '<g transform="translate(372,292)"><ellipse class="bl-pislog" cx="0" cy="2" rx="9" ry="2.5" fill="none" stroke="#fff" stroke-width="1.5"/><ellipse class="bl-pislog" cx="36" cy="2" rx="9" ry="2.5" fill="none" stroke="#fff" stroke-width="1.5"/>' +
        '<g class="pt-ugr"><ellipse rx="10" ry="5" ' + blKesz("#f3a06a") + '/><path d="M-9 0 L-18 -6 L-18 6Z" ' + blKesz("#f3a06a") + '/><circle cx="5" cy="-1.5" r="1.5" fill="' + BL_K + '"/></g></g>'; } },
    { nev: "toll a nádban", x: 1082, y: 290, rajz: function () { return '<g class="bl-leng"><path d="M1080 340 Q1079 312 1082 288" stroke="#b9a98a" stroke-width="2.5" fill="none"/><ellipse cx="1083" cy="280" rx="8" ry="27" transform="rotate(8 1083 280)" ' + blKesz("#fffaf2") + '/><path d="M1086 256 Q1081 280 1081 308" stroke="#8fb8f0" stroke-width="3" fill="none" stroke-linecap="round"/></g>'; } },
    { nev: "barkaág", x: 28, y: 215, rajz: function () { var s = '<g class="bl-leng"><path d="M0 196 Q26 204 52 236" stroke="#8a5a3a" stroke-width="4" fill="none" stroke-linecap="round"/>';
        [[14, 202], [29, 211], [43, 224]].forEach(function (b) { s += '<path d="M' + b[0] + ' ' + b[1] + ' v6" stroke="#8a5a3a" stroke-width="2"/><ellipse cx="' + b[0] + '" cy="' + (b[1] + 16) + '" rx="5.5" ry="10" ' + blKesz("#e8e2d6") + '/><circle cx="' + (b[0] + 1) + '" cy="' + (b[1] + 14) + '" r="1.6" fill="#ffe14a"/>'; });
        return s + '</g>'; } },
    { nev: "vízimalom", x: 812, y: 384, rajz: function () { var m = !nyugiMod();
        return '<g transform="translate(812,384)"><path d="M-9 14 L0 0 L9 14Z" ' + blKesz("#c9a070") + '/><circle r="14" fill="none" stroke="#a8764f" stroke-width="3"/><g>' + (m ? '<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="4s" repeatCount="indefinite"/>' : '') +
          [0, 45, 90, 135].map(function (a) { return '<path d="M0 0 l0 -14 M0 0 l0 14" stroke="#a8764f" stroke-width="3" transform="rotate(' + a + ')"/>'; }).join('') + '</g><circle r="3.5" ' + blKesz("#c9a070") + '/></g>'; } }
  ]
}];

blSzobak("ret");

/* ═════ 🐈‍⬛ BOGYÓ RÉTJE (Kanyargó utca, erdo-szive) — rajzterv: Matekos\allomasok-kanyargo-utca-attekinto-rajzterv.html, 7. kártya, mind A (11-29) ═════
   Szabadtéri szoba (mint a rét): napos domboldal a nagy ház mögött, lapos meleg kő, rajta Bogyó összegömbölyödve, körben pipacs.
   A cél a napfolt a kövön: ahogy a tárgyak a helyükre kerülnek, a felhők elvonulnak a nap elől, a folt egyre nagyobb és melegebb.
   🐈‍⬛ Mozgó Bogyó + Cici (rajzterv: Matekosllomasok-kanyargo-utca-bogyoret-mozgo-bogyo-cica-rajzterv.html, 3. változat, mind A, 12-06):
   Bogyó a réten a varázsalak rajzolt stílusában (a falu padján a régi kicsi marad). Kérdezéskor fejet emel, szemet nyit, a mostani tárgy
   felé néz; minden kirakott tárgyat felkelve körbejár (~3 mp, „Miau!” felirat + hang), rossz válasznál csak a füle rezzen; köztes időben
   lélegzik, farka rándul, füle rezzen. A 8. apróság után (lakás.cici) megjön Cici, a hófehér kölyök: lepkére les, Bogyó után szalad,
   a végén hozzábújik — itt a 2. szoba helyett (producer, 12-06). A végén visszagömbölyödik és dorombol (felirat + hullámvonalak). A 4 bogár helyett lepke (este a közös szentjánosbogár).
   5 tárgy: fatönk · szélforgó · locsolókanna · muskátli az ablakpárkányon · szénaágy (fekhely).
   8 apróság = Bogyó tárgyai, szétszórva: gombolyag · tálka · párna (Bogyó alá) · csengő · kosár · tollas játék · takaró · egérke. */
var BG_CSS = '<style>#bg-folt{transform-box:fill-box;transform-origin:center;transition:transform 1.4s ease,opacity 1.4s ease}' +
  '.bg-felho{transition:transform 2.2s ease,opacity 2.2s ease}' +
  '#bg-zzz,#bg-dorombol{transition:opacity .5s}' +
  '#bg-bogyo.bg-ebren #bg-zzz,#bg-bogyo.bg-orr #bg-zzz,#bg-bogyo.bg-dorombol #bg-zzz,#bg-bogyo.bg-ul #bg-zzz{opacity:0}#bg-dorombol{opacity:0}#bg-bogyo.bg-dorombol #bg-dorombol{opacity:1}' +
  '.bg-hullam{animation:bgHul 1.2s ease-in-out infinite}@keyframes bgHul{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}' +
  '.bg-csapkod{animation:bgCsap 1.5s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes bgCsap{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.4)}}' +
  '.bg-porog{animation:bgPor 3.5s linear infinite;transform-box:fill-box;transform-origin:center}@keyframes bgPor{to{transform:rotate(360deg)}}' +
  '@media (prefers-reduced-motion:reduce){.bg-hullam,.bg-csapkod,.bg-porog{animation:none}}</style>';
/* az ég, a domboldal, a nagy ház hátsó fala (jobbra), a pipacsok és a lapos meleg kő; a napszakot az ég mutatja (mint a réten) */
function bgHatter(v) {
  v = v || { ns: "del", ido: "tiszta" };
  var ns = v.ns || "del", ido = v.ido || "tiszta", E = RT_EG[ido === "eso" || ido === "ho" ? ido : ns] || RT_EG.del, G = RT_FU[rtEvszak()], mozog = !nyugiMod();
  var s = '<defs><linearGradient id="bg-eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + E[0] + '"/><stop offset="1" stop-color="' + E[1] + '"/></linearGradient>' +
    '<filter id="bg-firka" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="1" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></defs>' +
    '<rect width="1200" height="560" fill="url(#bg-eg)"/>';
  if (ido !== "eso") {   /* a nap (a felhők a cél-rétegben takarják) / este a hold — a bal, szabad égen */
    if (ns === "este") s += '<circle cx="250" cy="86" r="26" fill="#fffaf2"/><circle cx="262" cy="78" r="23" fill="' + E[0] + '"/>' +
      [[120, 60], [380, 40], [460, 110], [60, 140], [560, 70]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.6" fill="#fffaf2"/>'; }).join('');
    else s += '<circle cx="250" cy="92" r="58" fill="#ffe27a" opacity=".35"/><circle cx="250" cy="92" r="36" fill="#ffd94a"/>';
  }
  /* a domboldal: hátul magasabb, a ház felé lejt */
  s += '<path d="M0 196 Q260 150 560 200 T1000 250 L1200 260 L1200 560 L0 560Z" fill="' + G[0] + '"/>' +
    '<path d="M0 300 Q380 262 760 304 T1200 330 L1200 560 L0 560Z" fill="' + G[1] + '"/>';
  if (ido === "ho") s += '<path d="M0 196 Q260 150 560 200 T1000 250 L1000 262 Q600 214 0 210Z" fill="#fff" opacity=".85"/><ellipse cx="240" cy="330" rx="120" ry="9" fill="#fff" opacity=".8"/>';
  /* a nagy ház hátsó fala: vakolat, kőlábazat, gerenda, eresz, ablak párkánnyal (oda kerül a muskátli) */
  s += '<path d="M940 76 L1200 40 L1200 392 L960 392 L960 92Z" fill="#f3e6cf" stroke="' + BL_K + '" stroke-width="3"/>' +
    '<path d="M960 340 H1200 V392 H960Z" fill="#cbbfae" stroke="' + BL_K + '" stroke-width="2.5"/>' +
    [[990, 356], [1040, 372], [1092, 354], [1150, 370], [1010, 378], [1120, 380]].map(function (k) { return '<ellipse cx="' + k[0] + '" cy="' + k[1] + '" rx="16" ry="7" fill="#b5a896" stroke="' + BL_K + '" stroke-width="1.5"/>'; }).join('') +
    '<path d="M960 112 L1200 84" stroke="#a8764f" stroke-width="10"/><path d="M960 112 L1200 84" stroke="' + BL_K + '" stroke-width="1.5" opacity=".5"/>' +
    '<path d="M910 82 L1200 34 L1200 4 L900 60Z" fill="#c8664e" stroke="' + BL_K + '" stroke-width="3"/>' +
    [960, 1010, 1060, 1110, 1160].map(function (x) { var y = 82 - (x - 910) * .165; return '<path d="M' + x + ' ' + y.toFixed(1) + ' l-8 -22" stroke="' + BL_K + '" stroke-width="1.5" opacity=".45"/>'; }).join('') +
    /* az ablak: üveg, kereszt, zsalugáter, párkány */
    '<rect x="1018" y="130" width="104" height="96" rx="6" fill="' + (ns === "este" ? "#ffe6a8" : "#cfe6f5") + '" stroke="#8a5e40" stroke-width="7"/>' +
    '<path d="M1070 130 V226 M1018 178 H1122" stroke="#8a5e40" stroke-width="5"/><rect x="1018" y="130" width="104" height="96" rx="6" fill="none" stroke="' + BL_K + '" stroke-width="2"/>' +
    '<path d="M994 128 h22 v100 h-22Z M1124 128 h22 v100 h-22Z" fill="#7fae8a" stroke="' + BL_K + '" stroke-width="2.5"/>' +
    '<path d="M999 142 h12 M999 160 h12 M999 178 h12 M999 196 h12 M999 214 h12 M1129 142 h12 M1129 160 h12 M1129 178 h12 M1129 196 h12 M1129 214 h12" stroke="' + BL_K + '" stroke-width="1.5" opacity=".5"/>' +
    '<rect x="1004" y="228" width="132" height="12" rx="3" fill="#c99a6a" stroke="' + BL_K + '" stroke-width="2.5"/>';
  /* fű a lábunk előtt */
  for (var i = 0; i < 20; i++) { var x = i * 48 + 10, h = 36 + (i * 37 % 46); s += '<path d="M' + x + ' 404 q6 -' + h / 2 + ' ' + (i % 2 ? 10 : -8) + ' -' + h + '" stroke="' + G[2] + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; }
  /* pipacsok a domboldalon (télen nincs; ősszel kevesebb) */
  var ev = rtEvszak(), P = [[60, 258, 1], [150, 236, .8], [330, 228, .9], [420, 290, 1], [760, 292, 1], [850, 270, .8], [905, 316, 1], [40, 330, 1.1], [230, 316, 1], [480, 238, .7]];
  if (ev !== "tel") P.slice(0, ev === "osz" ? 4 : P.length).forEach(function (p, j) {
    var k = p[2];
    s += '<g' + (mozog && j % 3 === 0 ? ' class="bl-ring"' : '') + '><path d="M' + p[0] + ' ' + (p[1] + 26 * k) + ' Q' + (p[0] - 3) + ' ' + (p[1] + 12 * k) + ' ' + p[0] + ' ' + p[1] + '" stroke="#6b9a4a" stroke-width="2.5" fill="none"/>' +
      '<circle cx="' + (p[0] - 4 * k) + '" cy="' + p[1] + '" r="' + 6 * k + '" fill="#e8463e" stroke="' + BL_K + '" stroke-width="1.5"/><circle cx="' + (p[0] + 4 * k) + '" cy="' + p[1] + '" r="' + 6 * k + '" fill="#f05a4a" stroke="' + BL_K + '" stroke-width="1.5"/>' +
      '<circle cx="' + p[0] + '" cy="' + (p[1] - 3 * k) + '" r="' + 5.5 * k + '" fill="#f26a56" stroke="' + BL_K + '" stroke-width="1.5"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + 2.2 * k + '" fill="' + BL_K + '"/></g>';
  });
  /* a lapos meleg kő (Bogyó helye) */
  s += '<path d="M498 366 Q500 392 600 396 Q704 392 706 366Z" fill="#b8ab98" stroke="' + BL_K + '" stroke-width="3"/>' +
    '<ellipse cx="602" cy="364" rx="104" ry="24" fill="#d9cdb8" stroke="' + BL_K + '" stroke-width="3"/>' +
    '<path d="M530 360 q30 -10 64 -8 M630 370 q24 2 44 -6" stroke="#fffaf2" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/>';
  /* hulló dolgok a szabad ég alatt (a ház elé nem) */
  var hull = function (db, dur, dx, rajz) {
    for (var j = 0; j < db; j++) { var hx = 10 + (j * 97) % 880, hy = 20 + (j * 53) % 330;
      s += '<g pointer-events="none">' + (mozog ? '<animateTransform attributeName="transform" type="translate" from="' + (-dx / 2) + ' -60" to="' + (dx / 2) + ' 60" dur="' + dur + 's" begin="-' + (j * dur / db).toFixed(2) + 's" repeatCount="indefinite"/>' : '') + rajz(hx, hy, j) + '</g>'; }
  };
  if (ido === "eso") hull(34, .9, -12, function (hx, hy) { return '<path d="M' + hx + ' ' + hy + ' l-5 16" stroke="#8fa8c2" stroke-width="2.5" stroke-linecap="round"/>'; });
  if (ido === "ho") hull(22, 6, 18, function (hx, hy) { return '<circle cx="' + hx + '" cy="' + hy + '" r="4" fill="#fff" stroke="#c9d3e0" stroke-width="1"/>'; });
  if (ido === "level" || ido === "szirom") hull(6, 7, 60, function (hx, hy, j) {
    var c = ido === "level" ? ["#e88a4a", "#f2c14e", "#d9555f"][j % 3] : ["#f59bb0", "#fffaf2", "#f7c6d4"][j % 3];
    return '<path d="M' + hx + ' ' + hy + ' q8 -10 14 0 q-6 10 -14 0z" fill="' + c + '" stroke="' + BL_K + '" stroke-width="1.5"/>'; });
  return s;
}
/* ── 🐈‍⬛ A CICÁK RAJZA a réten — rajzterv 3. változat, mind A (12-06): Matekos\allomasok-kanyargo-utca-bogyoret-mozgo-bogyo-cica-rajzterv.html
   A varázsalak rajzolt stílusában: egybefüggő körvonal (előbb minden testrész vastag körvonallal, aztán kitöltve), felül fény, alul árnyék,
   halvány izomvonal, mandulaszem fénypöttyel. Rajzkeret 200×160; bcPoz: scale(.4) translate(-100 -150) → origó = a talp közepe; a fej balra néz.
   A réten Bogyó minden póza ez (1A); a falu padján a régi kis bogyo.svg marad (7A). Cici (hófehér, kék szem) ugyanez a test, kisebben.
   A mozgó részek (láb, farok, fül, riszálás) CSS-sel mozognak; a forgáspont a rajzkeret saját egységében (style transform-origin, px). */
var BC_BOGYO = { test: "#4f4858", kont: "#2a2532", tav: "#3f3947", szem: "#b8e07a", ful: "#e8b4c8", csuk: "#cfc6dc", belso: "#8a819c", bajusz: "#bdb4cc", perem: "#8f86a3", orr: "#e8b4c8" };
var BC_CICI = { test: "#fffdf8", kont: "#6f6874", tav: "#f1edf3", szem: "#8fc9e6", ful: "#f4b6c6", csuk: "#8a8290", belso: "#b3abba", bajusz: "#a8a0ae", perem: "#ffffff", orr: "#f2a7bb", nagy: 1, bunda: 1 };
var BC_DEFS = '<defs><linearGradient id="bc-feny" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a2140" stop-opacity=".18"/></linearGradient>' +
  '<radialGradient id="bc-pofa" cx=".5" cy=".35" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>';
var BC_CSS = '<style>.bc-m{transform-box:view-box}' +
  '.bc-jar .bc-lab{animation:bcLep .84s ease-in-out infinite}.bc-jar .bc-lab2{animation-delay:-.42s}@keyframes bcLep{0%,100%{transform:rotate(-13deg)}50%{transform:rotate(13deg)}}' +
  '.bc-farok{animation:bcFarA 1.4s ease-in-out infinite}@keyframes bcFarA{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(8deg)}}' +
  '.bc-farok-ul{animation:bcFarU 1.8s ease-in-out infinite}@keyframes bcFarU{0%,100%{transform:rotate(0)}50%{transform:rotate(-8deg)}}' +
  '.bc-farok-les{animation:bcFarL .5s ease-in-out infinite}@keyframes bcFarL{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg)}}' +
  '.bc-risz{animation:bcRisz .35s ease-in-out infinite alternate}@keyframes bcRisz{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}' +
  '.bc-farok-fek{animation:bcFarF 4.6s ease-in-out infinite}@keyframes bcFarF{0%,70%,100%{transform:rotate(0)}78%{transform:rotate(-7deg)}86%{transform:rotate(2deg)}92%{transform:rotate(-3deg)}}' +
  '.bc-legzik{animation:bcLeg 3.2s ease-in-out infinite}@keyframes bcLeg{0%,100%{transform:scale(1,1)}50%{transform:scale(1.012,1.03)}}' +
  '.bc-ful{animation:bcFul 5s ease-in-out infinite}@keyframes bcFul{0%,84%,94%,100%{transform:rotate(0)}89%{transform:rotate(-16deg)}}' +
  '.bc-rezzen .bc-ful{animation:bcFul1 .5s ease-in-out}@keyframes bcFul1{0%,100%{transform:rotate(0)}30%{transform:rotate(-20deg)}60%{transform:rotate(5deg)}}' +
  '.bc-fej{transition:transform .6s ease}.bc-szagol .bc-fej{transform:translate(-4px,10px)}.bc-felnez .bc-fej{transform:translate(4px,-10px)}' +
  '#bg-bogyo.bg-ebren .bc-fej{transform:translate(-4px,-16px)}#bg-bogyo.bg-orr .bc-fej{transform:translate(-10px,-14px)}' +
  '.bc-nyit,.bc-csuk{transition:opacity .4s}.bc-nyit{opacity:0}.bg-ebren .bc-nyit,.bg-orr .bc-nyit{opacity:1}.bg-ebren .bc-csuk,.bg-orr .bc-csuk{opacity:0}' +
  '.bc-pup{transition:transform .6s ease}' +
  '.bc-nyujt{animation:bcNyujt .8s ease-in-out}@keyframes bcNyujt{0%,100%{transform:scale(1,1)}50%{transform:scale(1.12,.86)}}' +
  '.bc-orr-be{animation:bcOrr 1.4s ease-in-out}@keyframes bcOrr{0%,100%{transform:translate(0,0)}40%,60%{transform:translate(-9px,-2px)}}' +
  '#bg-cici-lepke{transition:transform 1.1s ease-out,opacity 1.1s ease-out}#bg-cici-lepke.bc-elszall{transform:translate(-60px,-170px);opacity:0}' +
  '@media (prefers-reduced-motion:reduce){.bc-lab,.bc-farok,.bc-farok-ul,.bc-farok-les,.bc-risz,.bc-farok-fek,.bc-legzik,.bc-ful,.bc-nyujt,.bc-orr-be{animation:none!important}}</style>';
/* testrészek: előbb mind vastag körvonallal, aztán kitöltve (+ fény-átmenet), végül a belső rajzvonal → egyetlen folyó körvonal.
   r: { d, fill, nofeny, vonal, cls (mozgó rész), o: [forgáspont] } */
function bcOssze(c, R) {
  var o = '', f = '', v = '';
  R.forEach(function (r) {
    var a = r.cls ? ' class="bc-m ' + r.cls + '" style="transform-origin:' + r.o[0] + 'px ' + r.o[1] + 'px"' : '';
    o += '<g' + a + '><path d="' + r.d + '" fill="' + c.kont + '" stroke="' + c.kont + '" stroke-width="6" stroke-linejoin="round"/></g>';
    f += '<g' + a + '><path d="' + r.d + '" fill="' + (r.fill || c.test) + '"/>' + (r.nofeny ? '' : '<path d="' + r.d + '" fill="url(#bc-feny)"/>') + '</g>';
    if (r.vonal) v += '<g' + a + '><path d="' + r.vonal + '" fill="none" stroke="' + c.belso + '" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>';
  });
  return o + f + v;
}
function bcPoz(belul) { return '<g transform="scale(.4) translate(-100 -150)">' + belul + '</g>'; }
/* mandulaszem: a pupilla a fénypöttyökkel együtt mozdul (bc-pup: oda néz, ahol a mostani tárgy van) */
function bcSzem(cx, cy, w, h, c) {
  return '<path d="M' + (cx - w) + ',' + cy + ' C' + (cx - w * .6) + ',' + (cy - h) + ' ' + (cx + w * .6) + ',' + (cy - h) + ' ' + (cx + w) + ',' + cy + ' C' + (cx + w * .6) + ',' + (cy + h * .85) + ' ' + (cx - w * .6) + ',' + (cy + h * .85) + ' ' + (cx - w) + ',' + cy + ' Z" fill="' + c.szem + '" stroke="' + c.kont + '" stroke-width="1.6"/>' +
    '<g class="bc-pup"><ellipse cx="' + cx + '" cy="' + (cy + .3) + '" rx="' + (w * .3) + '" ry="' + (h * .78) + '" fill="#1f1a26"/>' +
    '<circle cx="' + (cx + w * .32) + '" cy="' + (cy - h * .32) + '" r="' + (w * .24) + '" fill="#fff"/><circle cx="' + (cx - w * .35) + '" cy="' + (cy + h * .3) + '" r="' + (w * .1) + '" fill="#fff" opacity=".8"/></g>' +
    '<path d="M' + (cx - w - 1) + ',' + (cy + .5) + ' C' + (cx - w * .6) + ',' + (cy - h - .6) + ' ' + (cx + w * .6) + ',' + (cy - h - .6) + ' ' + (cx + w + 1) + ',' + (cy + .5) + '" fill="none" stroke="' + c.kont + '" stroke-width="2.6" stroke-linecap="round"/>';
}
/* fej: középpont (50,55); fülek + fej egy körvonal; nyitva: 0 alszik · 1 nyitott szem · 2 mindkettő (a bg-ebren osztály vált) */
function bcFej(c, nyitva, tx, ty, rot) {
  var s = '<g class="bc-fej"><g transform="translate(' + tx + ' ' + ty + ') rotate(' + rot + ' 50 55)">' +
    bcOssze(c, [{ d: "M33,48 C30,36 30,27 33,19 C39,22 45,29 48,36 Z" }, { d: "M55,35 C60,28 66,22 73,20 C73,28 71,38 68,47 Z", cls: "bc-ful", o: [64, 40] },
      { d: "M30,54 C29,41 38,34 50,34 C62,34 71,41 70,54 C71,61 69,67 66,70 C68,72 66,74 63,73 C58,77 42,77 37,73 C34,74 32,72 34,70 C31,67 29,61 30,54 Z" }]) +
    '<path d="M35,44 C34,36 34,30 35,25 C39,29 42,33 44,37 Z" fill="' + c.ful + '"/>' +
    '<g class="bc-m bc-ful" style="transform-origin:64px 40px"><path d="M58,37 C62,32 66,28 70,26 C70,32 69,38 67,43 Z" fill="' + c.ful + '"/><path d="M63,40 l2,-6 M66,41 l1,-6" stroke="' + c.belso + '" stroke-width="1.2" opacity=".8"/></g>' +
    '<path d="M38,42 l2,-6 M41,42 l1,-6" stroke="' + c.belso + '" stroke-width="1.2" opacity=".8"/><ellipse cx="50" cy="52" rx="18" ry="15" fill="url(#bc-pofa)"/>';
  var w = c.nagy ? 7 : 6, h = c.nagy ? 6.6 : 5, nyit = bcSzem(41, 55, w, h, c) + bcSzem(60, 55, w, h, c),
    csuk = '<path d="M35,56 C38,60 44,60 47,56 M54,56 C57,60 63,60 66,56" fill="none" stroke="' + c.csuk + '" stroke-width="2.4" stroke-linecap="round"/>';
  s += nyitva === 2 ? '<g class="bc-nyit">' + nyit + '</g><g class="bc-csuk">' + csuk + '</g>' : nyitva ? nyit : csuk;
  s += '<path d="M48,63 C49,61.6 53,61.6 54,63 C53.4,64.8 52,65.6 51,65.6 C50,65.6 48.6,64.8 48,63 Z" fill="' + c.orr + '" stroke="' + c.kont + '" stroke-width="1"/>' +
    '<path d="M51,65.6 C51,68 49,69.4 46.5,68.6 M51,65.6 C51,68 53,69.4 55.5,68.6" fill="none" stroke="' + c.kont + '" stroke-width="1.4" stroke-linecap="round"/>' +
    '<path d="M41,65 L22,62 M41,67.5 L23,69.5 M61,65 L79,61 M61,67.5 L79,69" stroke="' + c.bajusz + '" stroke-width="1" stroke-linecap="round" opacity=".85"/>' +
    (c.bunda ? '<path d="M34,70 l-3,4 l5,-1 M66,70 l3,4 l-5,-1" fill="none" stroke="' + c.belso + '" stroke-width="1.2" stroke-linejoin="round"/>' : '');
  return s + '</g></g>';
}
/* ÁLL / LÉPKED: a láb a vállból és a combból nő ki (a bc-jar osztály lépteti) */
var BC_EL = "M64,84 C66,74 82,74 86,84 C88,96 82,112 80,126 C79,134 80,142 81,146 C82,150 76,151 70,151 C62,151 60,147 64,144 C68,140 69,132 69,124 C68,110 62,96 64,84 Z",
  BC_EL_V = "M68,84 C72,80 80,80 82,88 M66,148 L67,145 M71,149 L72,146",
  BC_HA = "M124,84 C124,70 146,66 156,78 C164,88 160,104 152,114 C150,120 152,128 154,136 C156,142 156,148 152,150 C146,152 136,152 134,148 C132,144 140,142 142,138 C142,130 138,122 132,116 C124,108 122,96 124,84 Z",
  BC_HA_V = "M128,82 C136,74 150,78 152,92 C153,102 146,110 140,114 M138,149 L139,146 M143,150 L144,147";
function bcEltol(d, dx) { return d.replace(/(-?\d+\.?\d*),(-?\d+\.?\d*)/g, function (m, x, y) { return (parseFloat(x) + dx) + ',' + y; }); }
function bcAllo(c) {
  var L = function (d, v, dx, fill, kes, px) { return { d: bcEltol(d, dx), vonal: v ? bcEltol(v, dx) : null, fill: fill, cls: "bc-lab" + (kes ? " bc-lab2" : ""), o: [px + dx, 80] }; };
  return bcOssze(c, [L(BC_EL, null, 12, c.tav, 1, 75), L(BC_HA, null, -12, c.tav, 0, 140)]) +
    bcOssze(c, [{ d: "M150,78 C166,66 172,50 166,36 C162,26 168,17 177,20 C182,23 180,29 175,31 C171,36 177,52 173,65 C169,77 161,85 154,88 Z", cls: "bc-farok", o: [152, 82] }]) +
    bcOssze(c, [{ d: "M60,84 C62,70 78,64 96,66 C112,68 126,64 140,66 C156,68 164,82 160,96 C157,106 148,110 136,110 C118,112 96,112 80,110 C66,108 58,98 60,84 Z", vonal: "M88,104 C104,108 120,108 132,104" },
      { d: "M44,64 C46,80 54,92 66,96 L78,80 C72,72 66,64 60,60 Z", nofeny: 1 }, L(BC_EL, BC_EL_V, 0, null, 0, 75), L(BC_HA, BC_HA_V, 0, null, 1, 140)]) +
    '<path d="M72,70 C90,64 118,66 146,66" fill="none" stroke="' + c.perem + '" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>' +
    (c.bunda ? '<path d="M60,82 l4,5 l2,-5 l4,6 l2,-5" fill="none" stroke="' + c.belso + '" stroke-width="1.4" stroke-linejoin="round"/>' : '') +
    bcFej(c, 1, 0, 0, -4);
}
/* ÜL */
function bcUl(c) {
  return bcOssze(c, [{ d: "M130,146 C150,151 168,147 171,134 C173,125 166,120 161,125 C164,133 156,139 130,139 Z", cls: "bc-farok-ul", o: [132, 144] }]) +
    bcOssze(c, [{ d: "M96,146 C80,132 72,104 82,90 C90,80 104,78 114,86 C126,96 130,116 132,134 L128,148 Z" },
      { d: "M100,110 C116,98 140,104 146,124 C150,138 146,150 132,150 L100,150 C94,138 92,120 100,110 Z", vonal: "M104,112 C118,104 136,110 140,126 C142,136 140,144 134,148" },
      { d: "M106,151 C108,144 128,144 136,151 Z", vonal: "M124,150 l1,-3 M129,150 l1,-3" },
      { d: "M72,98 C76,82 90,72 100,76 L106,92 C96,94 86,98 80,106 Z", nofeny: 1 },
      { d: "M90,114 C96,112 101,114 101,120 L101,146 C101,151 89,152 89,148 C89,138 89,126 90,114 Z", fill: c.tav },
      { d: "M78,112 C84,110 90,112 90,118 L90,146 C90,151 77,152 77,148 C77,138 77,124 78,112 Z", vonal: "M90,120 L90,146 M81,149 l.6,-3 M85,149 l.6,-3" }]) +
    (c.bunda ? '<path d="M76,96 l4,6 l3,-5 l3,7 l3,-6 l3,6" fill="none" stroke="' + c.belso + '" stroke-width="1.4" stroke-linejoin="round"/>' : '') +
    bcFej(c, 1, 36, 12, 6);
}
/* LESBEN: a hátsó rész riszál, a farok ide-oda csap */
function bcLes(c) {
  return bcOssze(c, [{ d: "M60,138 C52,142 42,146 36,148 C30,150 32,153 40,152 C52,151 64,148 74,142 Z", fill: c.tav }]) +
    '<g class="bc-m bc-risz" style="transform-origin:120px 130px">' +
    bcOssze(c, [{ d: "M152,104 C166,92 170,76 164,64 C162,57 168,53 173,58 C177,64 173,80 169,92 C165,102 160,108 156,112 Z", cls: "bc-farok-les", o: [154, 108] }]) +
    bcOssze(c, [{ d: "M60,128 C70,118 96,108 120,100 C136,94 152,96 156,110 C158,122 150,134 134,136 C110,140 82,142 64,142 C56,140 54,132 60,128 Z", vonal: "M76,138 C96,138 116,136 130,132" },
      { d: "M128,102 C142,92 160,100 160,116 C160,128 154,138 152,144 C152,151 138,152 137,148 C137,142 142,138 140,132 C134,126 126,116 128,102 Z", vonal: "M132,104 C144,98 156,106 156,118 C156,126 150,134 146,138" }]) + '</g>' +
    bcOssze(c, [{ d: "M70,130 C60,136 48,142 40,145 C33,148 34,152 42,151 C54,150 66,146 78,140 Z", vonal: "M38,150 l1,-3 M43,150 l1,-3" }]) +
    bcFej(c, 1, 4, 64, -6);
}
/* FEKVŐ (összegömbölyödve): lélegzik, a farka néha megrándul */
function bcFekvo(c, nyitva) {
  return '<g class="bc-m bc-legzik" style="transform-origin:100px 150px">' +
    bcOssze(c, [{ d: "M40,140 C36,112 60,88 96,88 C132,88 162,102 164,126 C166,142 156,150 140,150 L56,150 C46,150 41,146 40,140 Z", vonal: "M118,96 C142,98 158,114 154,134 C152,144 144,148 136,150" }]) + '</g>' +
    '<path d="M70,96 C92,89 124,90 146,100" fill="none" stroke="' + c.perem + '" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>' +
    bcOssze(c, [{ d: "M160,128 C170,146 150,157 120,156 C100,155 84,153 74,148 C78,143 100,146 118,146 C138,146 152,141 154,128 Z", cls: "bc-farok-fek", o: [158, 130] },
      { d: "M44,146 C52,141 68,141 76,146 C74,152 50,153 44,150 Z", vonal: "M60,151 l.6,-3 M65,151 l.6,-3" }]) +
    bcFej(c, nyitva, 2, 62, -10);
}

/* ── a cicák a réten ── */
var BG_KO = [604, 366], BG_SK = 0.8;    /* Bogyó helye a kövön (talp-közép) és mérete: állva (füllel) kb. a varázsalak hasa aljáig ér (producer, 12-06; előtte 2,0) */
var BG_CH = [558, 370], BG_CSK = 0.56;  /* Cici helye: a kövön, Bogyó feje előtt (felé fordulva); ~0,7-szeres */
var BG_CVEGE = [560, 372];              /* a pálya végén Cici Bogyóhoz bújik a napfoltban: fejjel a feje felé */
var BG = null;   /* a futó réten: { jar, ciciJar (körbejár), vege, erkezik, vadasz, vadIdo, miauIdo } */
/* ── 🛏️ HOL PIHENNEK MA (producer 12-11: „ahogy egyre több tárgya van, úgy változzon, mikor hol van — néha az új ágyában, néha máshol”, és Cici is)
   Játékonként (belépéskor) Bogyó és Cici is választ egy pihenőhelyet: a meleg kő, vagy egy kész cica-holmi. Az épp elkészült holmit Bogyó
   a következő játékban biztosan kipróbálja; utána sorsol (nem ugyanott, ahol legutóbb; este inkább ágyban). Cici másik helyet választ,
   a Felhőágyat szereti. Onnan indulnak körbejárni, oda térnek vissza; a végén, amikor kisüt a nap, lesétálnak a kőre a napfoltba.
   b = a talp közepe; poz: "fek" (összegömbölyödve) / "ul"; dir: 1 = balra néz, -1 = jobbra; fold = a földi pont (ha magasan van: onnan ugrik);
   elo = a holmi elülső része a cica előtt (kosár pereme, felhő, függőágy-vászon). */
var BG_KOHELY = { i: -1, b: [604, 366], poz: "fek", dir: 1 }, BG_CKOHELY = { i: -1, b: [558, 370], poz: "ul", dir: -1 };
var BG_HELYEK = [
  { b: [446, 374], poz: "fek", dir: 1, elo: 1 },                 /* Kosárágy: a párnán */
  { b: [906, 254], poz: "ul", dir: 1, fold: [868, 402] },        /* Varázsfa: fönt a gomba-kilátón */
  { b: [356, 330], poz: "ul", dir: 1 },                          /* Halas gömb: mellette ül, a halakat nézi */
  { b: [452, 270], poz: "fek", dir: 1, fold: [452, 334] },       /* Csillag-alagút: a tetején */
  { b: [604, 292], poz: "fek", dir: 1, fold: [604, 338], elo: 1 }, /* Függőágy: benne ringatózik */
  { b: [1024, 298], poz: "ul", dir: 1, fold: [990, 402] },       /* Levéllépcső: a legfelső levélen */
  { b: [88, 334], poz: "ul", dir: -1 },                          /* Cicaház: az ajtóban */
  { b: [776, 384], poz: "fek", dir: 1, elo: 1 }                  /* Felhőágy */
];
var BG_BH = BG_KOHELY, BG_CHH = BG_CKOHELY, BG_VAL = null;   /* a mai helyek (BG_VAL: melyik játékra sorsoltuk) */
function bgHely(i, cici) { if (i < 0) return cici ? BG_CKOHELY : BG_KOHELY; var h = BG_HELYEK[i]; return { i: i, b: h.b, poz: h.poz, dir: h.dir, fold: h.fold, elo: h.elo }; }
function bgSors(lista, suly) {   /* súlyozott sorsolás */
  var ossz = 0; lista.forEach(function (i) { ossz += suly(i); });
  var r = Math.random() * ossz;
  for (var k = 0; k < lista.length; k++) { r -= suly(lista[k]); if (r < 0) return lista[k]; }
  return lista[lista.length - 1];
}
function bgHelyValaszt() {
  if (BG_VAL && BG_VAL === J) return;
  BG_VAL = J;
  var L = blLakas("bogyoret"), H = BELSO.bogyoret, n = Math.min(8, blAproSzam(H, L)), kih = blDarabKihagy(H, L), kesz = [], este = rtEste();
  for (var i = 0; i < n; i++) if (i !== kih) kesz.push(i);
  var b = -1, c = -1, ciciMa = !L.cici && (L.lakott || 0) >= 8;   /* ma érkezik Cici: a kövön találkoznak */
  if (!ciciMa && kesz.length) {
    var uj = kesz[kesz.length - 1];
    if (uj === n - 1 && L.bgUj !== uj) { b = uj; L.bgUj = uj; }   /* az új holmit kipróbálja */
    else b = bgSors([-1].concat(kesz), function (i) { return i === L.bgHely && kesz.length > 1 ? 0.2 : i < 0 ? 2 : este && BG_HELYEK[i].poz === "fek" ? 3 : 1; });
    if (L.cici) c = bgSors([-1].concat(kesz).filter(function (i) { return i < 0 || i !== b; }),
      function (i) { return i === L.ciHely && kesz.length > 1 ? 0.3 : i < 0 ? 2 : i === 7 ? 3 : este && BG_HELYEK[i].poz === "fek" ? 2 : 1; });
  }
  L.bgHely = b; L.ciHely = c;
  BG_BH = bgHely(b); BG_CHH = bgHely(c, true); BG_CH = BG_CHH.b;
}
function bgCiciVan() { return !!blLakas("bogyoret").cici; }
function bgCiciAll() { return "translate(" + BG_CH[0] + " " + BG_CH[1] + ") scale(" + (BG_CHH.dir * BG_CSK) + " " + BG_CSK + ")"; }
/* a holmi elülső része (a cica előtt), a holmi helyén és méretében */
function bgHolmiElo(h) { var o = h && h.elo && CICA_HOLMI[h.i]; return o && o.elo ? '<g transform="translate(' + o.x + ',' + o.y + ') scale(' + (o.s || 1) + ')">' + o.elo() + '</g>' : ''; }
function bgCiciElo(h) {   /* ugyanez Cici csoportjában: vissza a nagyításból és az eltolásból */
  var s = bgHolmiElo(h); if (!s) return '';
  return '<g transform="scale(' + (1 / (h.dir * BG_CSK)).toFixed(4) + ' ' + (1 / BG_CSK).toFixed(4) + ') translate(' + (-h.b[0]) + ' ' + (-h.b[1]) + ')">' + s + '</g>';
}
/* Bogyó pihenő alakja a helyén (a #bg-bogyo belseje a kőhöz van rajzolva: a csoport eltolva) */
function bgBogyoHelyre(h) {
  var b = blEl("bg-bogyo"); if (!b) return;
  BG_BH = h;
  var dx = h.b[0] - BG_KO[0], dy = h.b[1] - BG_KO[1], tr = function (id) { var e = blEl(id); if (e) e.setAttribute("transform", "translate(" + BG_KO[0] + " " + BG_KO[1] + ") scale(" + (h.dir * BG_SK) + " " + BG_SK + ")"); };
  b.setAttribute("transform", "translate(" + dx + " " + dy + ")");
  tr("bg-fekvo"); tr("bg-ulo");
  blEl("bg-fekvo").style.display = h.poz === "fek" ? "" : "none"; blEl("bg-ulo").style.display = h.poz === "ul" ? "" : "none";
  b.classList.toggle("bg-ul", h.poz === "ul");
  var e = blEl("bg-b-elo"); if (e) { e.setAttribute("transform", "translate(" + (-dx) + " " + (-dy) + ")"); e.innerHTML = bgHolmiElo(h); }
}
/* Cici saját lepkéje (nappal, a szélforgó tövénél): ezt lesi, erre ugrik, és sosem kapja el */
function bgCiciLepke() {
  return '<g>' + (nyugiMod() ? '' : '<animateTransform attributeName="transform" type="translate" values="0 0;8 -10;-6 -4;0 0" dur="3.4s" repeatCount="indefinite"/>') +
    '<g transform="scale(.7)"><g class="bg-csapkod" style="animation-duration:1.1s"><path d="M0 0 C-18 -18 -24 4 -3 5 C-19 12 -9 24 0 7 C9 24 19 12 3 5 C24 4 18 -18 0 0Z" fill="#f6c6dc" stroke="' + BL_K + '" stroke-width="1.8"/></g>' +
    '<path d="M0 -6 V10" stroke="' + BL_K + '" stroke-width="3" stroke-linecap="round"/></g></g>';
}
/* Bogyó, Cici és a vége-felirat az előtérben (H.elol): az apróságok fölött, a tárgyak MÖGÖTT (a körbejárás hátsó fele is itt halad) */
function bgElolSVG() {
  bgHelyValaszt();
  var cici = bgCiciVan(), zz = '', jaro = function (id, c) { return '<g id="' + id + '" style="display:none"><g class="bc-test">' + bcPoz(bcAllo(c)) + '</g></g>'; };
  var B = BG_BH, bdx = B.b[0] - BG_KO[0], bdy = B.b[1] - BG_KO[1], btr = 'translate(' + BG_KO[0] + ' ' + BG_KO[1] + ') scale(' + (B.dir * BG_SK) + ' ' + BG_SK + ')';
  var C = BG_CHH, cVad = C.poz === "ul" && !C.fold;   /* lepke csak ott, ahol a földön ül */
  if (!nyugiMod()) [0, 1.2, 2.4].forEach(function (b, i) {
    zz += '<text x="-6" y="-30" font-size="' + (12 + 3 * i) + '" fill="#7a6f93" font-family="Fredoka,sans-serif" opacity="0">z<animate attributeName="y" values="-30;-62" dur="3.6s" begin="' + b + 's" repeatCount="indefinite"/>' +
      '<animate attributeName="x" values="-6;8" dur="3.6s" begin="' + b + 's" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="3.6s" begin="' + b + 's" repeatCount="indefinite"/></text>'; });
  return '<g pointer-events="none">' + BC_DEFS + BC_CSS +
    '<g transform="translate(' + (BG_CH[0] - 36) + ' ' + (BG_CH[1] - 34) + ')"><g id="bg-cici-lepke"' + (cici && cVad && !rtEste() ? '' : ' style="display:none"') + '>' + bgCiciLepke() + '</g></g>' +
    jaro("bg-jc-h", BC_CICI) + jaro("bg-jb-h", BC_BOGYO) +
    '<g id="bg-bogyo"' + (B.poz === "ul" ? ' class="bg-ul"' : '') + ' transform="translate(' + bdx + ' ' + bdy + ')"><g id="bg-fekvo" transform="' + btr + '"' + (B.poz === "fek" ? '' : ' style="display:none"') + '>' + bcPoz(bcFekvo(BC_BOGYO, 2)) + '</g>' +
      '<g id="bg-ulo" transform="' + btr + '"' + (B.poz === "ul" ? '' : ' style="display:none"') + '><g class="bc-test">' + bcPoz(bcUl(BC_BOGYO)) + '</g></g>' +
      '<g id="bg-b-elo" transform="translate(' + (-bdx) + ' ' + (-bdy) + ')">' + bgHolmiElo(B) + '</g>' +
      '<g transform="translate(' + BG_KO[0] + ' ' + BG_KO[1] + ') scale(' + (BG_SK / 2).toFixed(3) + ') translate(2 -10) scale(2.1)"><g id="bg-zzz">' + zz + '</g>' +   /* a zzz és a dorombolás Bogyó méretével együtt kisebb */
      '<g id="bg-dorombol" stroke="#7a6f93" stroke-width="1.6" fill="none" stroke-linecap="round">' +
        '<path class="bg-hullam" d="M28,-30 q3,-3 6,0 q3,3 6,0"/><path class="bg-hullam" style="animation-delay:-.4s" d="M32,-20 q3,-3 6,0 q3,3 6,0"/><path class="bg-hullam" style="animation-delay:-.8s" d="M-40,-24 q3,-3 6,0 q3,3 6,0"/></g></g></g>' +
    '<g id="bg-cici"' + (cici ? '' : ' style="display:none"') + ' transform="' + bgCiciAll() + '">' +
      '<g id="bg-cici-ul"' + (C.poz === "ul" ? '' : ' style="display:none"') + '><g class="bc-test">' + bcPoz(bcUl(BC_CICI)) + '</g></g>' +
      '<g id="bg-cici-les" style="display:none"><g transform="scale(-1 1)">' + bcPoz(bcLes(BC_CICI)) + '</g></g>' +
      '<g id="bg-cici-fek"' + (C.poz === "fek" ? '' : ' style="display:none"') + '>' + bcPoz(bcFekvo(BC_CICI, 0)) +
        '<g stroke="#7a6f93" stroke-width="1.2" fill="none" stroke-linecap="round"><path class="bg-hullam" style="animation-delay:-.6s" d="M-12,-52 q3,-3 6,0 q3,3 6,0"/></g></g>' +
      '<g id="bg-c-elo">' + bgCiciElo(C) + '</g></g>' +
    '<g id="bg-felirat" style="display:none"><rect id="bg-felirat-r" x="500" y="214" width="300" height="48" rx="22" fill="#fffaf2" stroke="#c9a8e6" stroke-width="3"/>' +
      '<text id="bg-felirat-t" x="650" y="246" font-size="24" font-family="Fredoka,sans-serif" fill="#6a4a8a" text-anchor="middle">Rrr… Bogyó dorombol.</text></g></g>';
}
/* a tárgyak ELŐTT (H.felso): a körbejárás elülső fele + a „Miau!” buborék */
function bgFelsoSVG() {
  var jaro = function (id, c) { return '<g id="' + id + '" style="display:none"><g class="bc-test">' + bcPoz(bcAllo(c)) + '</g></g>'; };
  return '<g pointer-events="none">' + jaro("bg-jc-e", BC_CICI) + jaro("bg-jb-e", BC_BOGYO) +
    '<g id="bg-miau" style="display:none"><path d="M-46,-16 Q-46,-32 -26,-32 L26,-32 Q44,-32 44,-16 Q44,0 26,0 L2,0 L-8,12 L-8,0 L-26,0 Q-46,0 -46,-16 Z" fill="#fffaf2" stroke="#7a6f93" stroke-width="2.5"/>' +
      '<text x="-1" y="-9" text-anchor="middle" font-size="20" fill="#4a3d63" font-family="Fredoka,sans-serif">Miau!</text></g></g>';
}
/* „Miau!” — felirat buborékban (mindig) + a nyávogás hangja */
function bgMiau(p, kicsi) {
  var m = blEl("bg-miau"); if (!m) return;
  m.setAttribute("transform", "translate(" + p[0].toFixed(0) + "," + p[1].toFixed(0) + ")");
  m.style.display = ""; m.classList.remove("bl-be"); void m.getBBox(); m.classList.add("bl-be");
  hangMiau(kicsi);
  if (BG) { clearTimeout(BG.miauIdo); BG.miauIdo = setTimeout(function () { if (m.isConnected) m.style.display = "none"; }, 1400); }
}
/* a körbejárás szakaszai egy tárgy körül. t.kor = [talp x, talp y, félszélesség, "fel" = párkányon van: csak odamegy és felnéz].
   hon = honnan indul és hova tér vissza; tav = ennyivel tágabb körön jár (Cici kívül, Bogyó után) */
function bgIdo(a, b) { return Math.max(900, Math.min(2600, Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])) * 5.5)); }   /* nyugodt séta, nem rohanás (producer, 12-11) */
function bgUgras(a, b) { return { d: 700, a: a, m: [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 40], b: b }; }   /* le/fel a magas helyről (ív) */
function bgKorUt(t, h, tav) {   /* h = a cica mai pihenőhelye (bgHely) */
  var hon = h.b, fo = h.fold || hon, K = t.kor, gx = K[0], gy = K[1], r = K[2] + (tav || 0), o = gx < fo[0] ? 1 : -1;
  var A = [gx + o * (r + 30), gy + 10], B = [gx - o * (r + 30), gy - 4];
  var S = [{ d: 800, a: hon, b: hon, cls: "bc-nyujt" }];                                   /* felkel, nyújtózik */
  if (h.fold) S.push(bgUgras(hon, fo));                                                     /* leugrik */
  S.push({ d: bgIdo(fo, A), a: fo, b: A, jar: 1 },                                          /* odasétál */
    { d: 1300, a: A, b: A, dir: o, cls: K[3] ? "bc-felnez" : "bc-szagol", miau: 1 });      /* megszagolja (a párkánynál felnéz): „Miau!” */
  if (!K[3]) S.push({ d: 1300, a: A, m: [gx, gy - 30], b: B, jar: 1, reteg: "h" },          /* a tárgy mögött el */
    { d: 1300, a: B, m: [gx, gy + 34], b: A, jar: 1 });                                      /* elöl vissza */
  S.push({ d: bgIdo(A, fo), a: A, b: fo, jar: 1 });                                         /* vissza a helyére */
  if (h.fold) S.push(bgUgras(fo, hon));                                                     /* felugrik */
  return S;
}
/* a pálya végén a napfoltba: a helyéről a kőre (cel) */
function bgHazaUt(h, cel) {
  var fo = h.fold || h.b, S = [{ d: 700, a: h.b, b: h.b, cls: "bc-nyujt" }];
  if (h.fold) S.push(bgUgras(h.b, fo));
  S.push({ d: bgIdo(fo, cel), a: fo, b: cel, jar: 1 });
  return S;
}
/* egy cica végigmegy a szakaszokon (rAF). M: { e, h (a járó alak a tárgyak előtt / mögött), sk, el (a pihenő alak: közben rejtve), miau(p) } */
function bgFut(M, S, kesl, kesz) {
  var ossz = 0; S.forEach(function (s) { ossz += s.d; });
  var t0 = performance.now() + (kesl || 0), dir = 1, mi = -1, be = false;
  requestAnimationFrame(function lep(most) {
    if (!M.e.isConnected) return;
    var el = most - t0;
    if (el < 0) { requestAnimationFrame(lep); return; }
    if (!be) { be = true; if (M.el) M.el.style.display = "none"; }
    if (el >= ossz) { M.e.style.display = M.h.style.display = "none"; if (M.el) M.el.style.display = ""; if (kesz) kesz(); return; }
    var i = 0; while (i < S.length - 1 && el > S[i].d) { el -= S[i].d; i++; }
    var s = S[i], u = Math.min(1, el / s.d), p = s.m ? blQ(s.a, s.m, s.b, u) : [s.a[0] + (s.b[0] - s.a[0]) * u, s.a[1] + (s.b[1] - s.a[1]) * u];
    var g = s.reteg === "h" ? M.h : M.e;
    if (i !== mi) {
      mi = i; (g === M.h ? M.e : M.h).style.display = "none"; g.style.display = "";
      [M.e, M.h].forEach(function (x) { x.firstChild.setAttribute("class", "bc-test" + (s.jar ? " bc-jar" : "") + (s.cls ? " " + s.cls : "")); });
      if (s.miau && M.miau) M.miau(p, s.dir || dir);
    }
    if (s.dir) dir = s.dir;
    else { var dx = s.m ? blQ(s.a, s.m, s.b, Math.min(1, u + .03))[0] - p[0] : s.b[0] - s.a[0]; if (Math.abs(dx) > .05) dir = dx < 0 ? 1 : -1; }   /* a fej balra néz: jobbra menet tükör */
    g.setAttribute("transform", "translate(" + p[0].toFixed(1) + "," + p[1].toFixed(1) + ") scale(" + (dir * M.sk) + "," + M.sk + ")");
    requestAnimationFrame(lep);
  });
}
/* Cici vissza az ülő helyére (a vadászatból is) */
function bgCiciAlap() {
  var c = blEl("bg-cici"); if (!c) return;
  if (BG) BG.vadasz = false;
  c.setAttribute("transform", bgCiciAll());
  blEl("bg-cici-ul").style.display = BG_CHH.poz === "ul" ? "" : "none"; blEl("bg-cici-les").style.display = "none"; blEl("bg-cici-fek").style.display = BG_CHH.poz === "fek" ? "" : "none";
  var e = blEl("bg-c-elo"); if (e) e.innerHTML = bgCiciElo(BG_CHH);
}
/* 2A. JÓ VÁLASZ UTÁN (a tárgy a helyén, H.lerakva): a cica felkel, nyújtózik, odasétál, megszagolja („Miau!”), körbejárja (mögötte el),
   és visszamegy a helyére, kb. 7–9 mp, nyugodt séta. Ha Cici már megjött, FELVÁLTVA vezetnek (egyenrangúak, producer 12-11): egyszer Bogyó megy elöl
   és nyávog, egyszer Cici; a másik utána, tágabb körön. A következő feladat közben már indulhat, nem vár rájuk.
   A fekhelynél (utolsó tárgy) nem indulnak el: onnan nyávognak, mert jön a pálya vége és a dorombolás. */
function bgLerakva(t) {
  if (!t.kor && !t.fekhely || window.__UC_GYORS) return;
  if (!BG) BG = {};
  if (BG.jar || BG.ciciJar || BG.vege || !blEl("bg-bogyo")) return;
  var c = blEl("bg-cici"), ketten = !!(c && bgCiciVan() && c.style.display !== "none");
  var cv = ketten && !!BG.ciciJon;   /* most Cici vezet */
  BG.ciciJon = !cv;
  if (nyugiMod() || !t.kor || (BL && BL.darabos && BL.t === BL.n - 1)) {   /* mozgás nélkül: csak a „Miau!” (a holmi utolsó darabjánál is: jön a pálya vége) */
    var hh = cv ? BG_CHH : BG_BH, h = hh.b, m = cv ? BG_CSK : BG_SK, ul = hh.poz === "ul";   /* a buborék a feje fölött, ahol épp pihen */
    bgMiau([h[0] - hh.dir * 20 * m, h[1] - (ul ? 54 : 30) * m - (ul ? 16 : 24)], cv); return;
  }
  var miau = function (sk, kicsi) { return function (p, d) { bgMiau([p[0] - d * 20 * sk, p[1] - 54 * sk - 16], kicsi); }; };   /* a buborék a fülek fölött */
  BG.jar = true;
  bgFut({ e: blEl("bg-jb-e"), h: blEl("bg-jb-h"), sk: BG_SK, el: blEl("bg-bogyo"), miau: cv ? null : miau(BG_SK) },
    bgKorUt(t, BG_BH, cv ? 46 : 0), cv ? 1100 : 0, function () { BG.jar = false; });
  if (ketten) {
    bgCiciAlap(); BG.ciciJar = true;
    bgFut({ e: blEl("bg-jc-e"), h: blEl("bg-jc-h"), sk: BG_CSK, el: c, miau: cv ? miau(BG_CSK, true) : null },
      bgKorUt(t, BG_CHH, cv ? -8 : 46), cv ? 0 : 1100, function () { BG.ciciJar = false; });
  }
}
/* 3A. rossz válasznál Bogyó nem kel fel, csak a füle rezzen (nincs csúfolás) */
function bgRossz() {
  var b = blEl("bg-bogyo"); if (!b || (BG && BG.jar)) return;
  b.classList.remove("bc-rezzen"); void b.getBBox(); b.classList.add("bc-rezzen");
  setTimeout(function () { b.classList.remove("bc-rezzen"); }, 600);
}
function belsoRossz() { if (BL && BL.haz && BL.haz.rossz) BL.haz.rossz(); }
/* Cici köztes élete: néha lesbe áll (riszál), és a lepkére ugrik — a lepke mindig elszáll, aztán visszajön */
function bgCiciVadasz(elso) {
  if (!BG) return;
  clearTimeout(BG.vadIdo);
  BG.vadIdo = setTimeout(function () {
    var c = blEl("bg-cici"), lp = blEl("bg-cici-lepke");
    if (!c || !c.isConnected) return;
    if (BG.jar || BG.ciciJar || BG.vege || BG.erkezik || rtEste() || nyugiMod() || c.style.display === "none") { bgCiciVadasz(); return; }
    if (BG_CHH.poz !== "ul" || BG_CHH.fold) return;   /* ágyban alszik / magasan ül: ma nem vadászik */
    BG.vadasz = true;
    blEl("bg-cici-ul").style.display = "none"; blEl("bg-cici-les").style.display = "";
    setTimeout(function () {
      if (!c.isConnected || !BG.vadasz) return;
      if (lp) lp.classList.add("bc-elszall");
      var t0 = performance.now();
      requestAnimationFrame(function lep(most) {
        if (!c.isConnected || !BG.vadasz) return;
        var u = Math.min(1, (most - t0) / 1100), h = Math.sin(Math.PI * u);
        c.setAttribute("transform", "translate(" + (BG_CH[0] - 22 * h).toFixed(1) + " " + (BG_CH[1] - 40 * h).toFixed(1) + ") scale(" + (BG_CHH.dir * BG_CSK) + " " + BG_CSK + ")");
        if (u < 1) { requestAnimationFrame(lep); return; }
        setTimeout(function () { if (c.isConnected && BG.vadasz) bgCiciAlap(); }, 400);
        setTimeout(function () { if (lp && lp.isConnected) lp.classList.remove("bc-elszall"); }, 3500);
        bgCiciVadasz();
      });
    }, 1300);
  }, elso ? 5000 : 9000 + Math.random() * 5000);
}
/* 6A. A PÁLYA ELEJÉN (H.bevezet, az „Induljunk!” előtt): a 8. apróság utáni első belépéskor Cici előbújik a pipacsok közül, Bogyó felemeli
   a fejét, összeérintik az orrukat; „Megjött Cici!” koppintásig. Onnantól minden játékban ott van. Egyébként azonnal tovább. */
function bgBevezet(k) {
  BG = { jar: false, vege: false };
  if (typeof kertHangokBetolt === "function") kertHangokBetolt();   /* a nyávogás-felvétel dekódolása (a pálya indítása már koppintás volt) */
  var L = blLakas("bogyoret"), c = blEl("bg-cici");
  if (L.cici || L.lakott < 8 || !c) { if (L.cici) bgCiciVadasz(true); k(); return; }
  L.cici = true; ment();
  BG.erkezik = true;
  var b = blEl("bg-bogyo"), w = blEl("bg-jc-e"), gy = window.__UC_GYORS;
  var meg = function () {
    if (!c.isConnected) return;
    c.style.display = ""; bgCiciAlap();
    var lp = blEl("bg-cici-lepke"); if (lp && !rtEste()) lp.style.display = "";
    b.classList.add("bg-orr");
    [].forEach.call(b.querySelectorAll(".bc-pup"), function (p) { p.style.transform = "translate(-1.6px,0)"; });
    var ul = c.querySelector("#bg-cici-ul > .bc-test"); if (ul) ul.classList.add("bc-orr-be");
    hangMiau(true);
    blFelirat(true, "Megjött Cici!"); mondd("Megjött Cici!");
    var svg = blSvg(), tovabb = function (e) {
      if (e && e.type === "keydown" && e.key !== "Enter" && e.code !== "NumpadEnter") return;
      if (svg) svg.removeEventListener("click", tovabb); document.removeEventListener("keydown", tovabb);
      blFelirat(false); b.classList.remove("bg-orr"); if (ul) ul.classList.remove("bc-orr-be");
      BG.erkezik = false; bgCiciVadasz(true); k();
    };
    if (gy) { setTimeout(tovabb, 0); return; }
    setTimeout(function () { if (svg) svg.addEventListener("click", tovabb); document.addEventListener("keydown", tovabb); }, 700);   /* koppintásig (nem a felolvasás végéig) */
  };
  if (gy || nyugiMod()) { meg(); return; }
  w.classList.add("bl-be");
  bgFut({ e: w, h: blEl("bg-jc-h"), sk: BG_CSK, el: null }, [{ d: 1600, a: [420, 304], b: BG_CH, jar: 1 }], 500, meg);   /* a pipacsok közül (télen a fűből) */
}
/* a cél: a napfolt a kövön + a nap előtti felhők */
function bgCelSVG() {
  var mozog = !nyugiMod(), felho = function (cx, cy, m, id, dur) {
    return '<g id="' + id + '" class="bg-felho"><g>' + (mozog ? '<animateTransform attributeName="transform" type="translate" values="0 0;10 0;0 0" dur="' + dur + 's" repeatCount="indefinite"/>' : '') +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + 2.2 * m + '" ry="' + .72 * m + '" fill="#fffaf2" stroke="#d9d2e6" stroke-width="2"/><circle cx="' + (cx - .5 * m) + '" cy="' + (cy - .42 * m) + '" r="' + .8 * m + '" fill="#fffaf2"/>' +
      '<circle cx="' + (cx + .6 * m) + '" cy="' + (cy - .3 * m) + '" r="' + .62 * m + '" fill="#fffaf2"/></g></g>';
  };
  return BG_CSS + '<g id="bg-cel" pointer-events="none">' +
    '<ellipse id="bg-folt" cx="604" cy="372" rx="300" ry="64" fill="#fff1a8" opacity=".15" style="transform:scale(.3)"/>' +
    felho(250, 104, 46, "bg-felho1", 11) + felho(196, 78, 34, "bg-felho2", 14) + '</g>';
}
/* 0 = felhős, kis folt … 1 = tiszta nap, nagy meleg folt (folyamatosan, nem megszámolható) */
function bgCelAllit(f, azonnal) {
  var fo = blEl("bg-folt"), f1 = blEl("bg-felho1"), f2 = blEl("bg-felho2"); if (!fo) return;
  var el = [fo, f1, f2].filter(Boolean);
  if (azonnal) el.forEach(function (e) { e.style.transition = "none"; });
  fo.style.transform = "scale(" + (0.3 + 0.7 * f).toFixed(3) + ")";
  fo.setAttribute("opacity", (0.15 + 0.5 * f).toFixed(3));
  if (f1) { f1.style.transform = "translate(" + (-380 * f).toFixed(0) + "px," + (-16 * f).toFixed(0) + "px)"; f1.style.opacity = (1 - 0.4 * f).toFixed(2); }
  if (f2) { f2.style.transform = "translate(" + (-300 * f).toFixed(0) + "px," + (-40 * f).toFixed(0) + "px)"; f2.style.opacity = (1 - 0.4 * f).toFixed(2); }
  if (azonnal) setTimeout(function () { el.forEach(function (e) { e.style.transition = ""; }); }, 30);
}
/* kérdezéskor (állomásonként): Bogyó felemeli a fejét, kinyitja a szemét, és a mostani tárgy felé néz — oda szállnak a lepkék */
function bgAllomasra(ti) {
  var b = blEl("bg-bogyo"), t = blT(ti); if (!b || !t) return;
  b.classList.remove("bg-dorombol"); b.classList.add("bg-ebren");
  var bx = BG_BH.b[0], dx = (t.x < bx - 45 ? -1.6 : t.x > bx + 45 ? 1.6 : 0) * BG_BH.dir, dy = t.y < BG_BH.b[1] - 66 ? -1.2 : .6;   /* tükrözve fordítva */
  [].forEach.call(b.querySelectorAll(".bc-pup"), function (p) { p.style.transform = "translate(" + dx + "px," + dy + "px)"; });
}
/* 🛏️ a pálya végén a mai helyükről a kőre (a napfoltba); true = sétálnak, a végén újra hívja k-t */
function bgNapfoltba(k) {
  var b = blEl("bg-bogyo"), c = blEl("bg-cici"), ci = !!(c && bgCiciVan() && c.style.display !== "none");
  var bk = BG_BH.i >= 0, ck = ci && BG_CHH.i >= 0;
  if (!bk && !ck) return false;
  var helyre = function () { if (bk) { bk = false; bgBogyoHelyre(BG_KOHELY); } if (ck) { ck = false; BG_CHH = BG_CKOHELY; BG_CH = BG_CKOHELY.b; bgCiciAlap(); } };
  if (blGyors() || nyugiMod()) { helyre(); return false; }
  var var2 = (bk ? 1 : 0) + (ck ? 1 : 0), jott = function () { if (--var2 === 0) setTimeout(k, 300); };
  if (bk) { BG.jar = true; bgFut({ e: blEl("bg-jb-e"), h: blEl("bg-jb-h"), sk: BG_SK, el: b }, bgHazaUt(BG_BH, BG_KO), 0,
    function () { BG.jar = false; bgBogyoHelyre(BG_KOHELY); jott(); }); }
  if (ck) { BG.ciciJar = true; bgCiciAlap(); bgFut({ e: blEl("bg-jc-e"), h: blEl("bg-jc-h"), sk: BG_CSK, el: c }, bgHazaUt(BG_CHH, BG_CVEGE), 500,
    function () { BG.ciciJar = false; BG_CHH = BG_CKOHELY; BG_CH = BG_CKOHELY.b; bgCiciAlap(); jott(); }); }
  return true;
}
/* PÁLYA VÉGE: tiszta nap, Bogyó visszagömbölyödik a napfoltban és dorombol (felirat + hullámvonalak); ha már megjött, Cici hozzábújik */
function bgVege() {
  var gy = blGyors(), b = blEl("bg-bogyo"); if (!b) return;
  if (BG) BG.vege = true;
  setTimeout(function bujj() {
    if (!b.isConnected) return;
    if (BG && (BG.jar || BG.ciciJar)) { setTimeout(bujj, 150); return; }   /* előbb hazaérnek a helyükre */
    if (bgNapfoltba(bujj)) return;   /* 🛏️ ha máshol pihentek: kisüt a nap, lesétálnak a kőre */
    b.classList.remove("bg-ebren"); b.classList.add("bg-dorombol");
    var c = blEl("bg-cici"), ketten = !!(c && bgCiciVan());
    if (ketten) {
      bgCiciAlap(); c.style.display = "";
      c.setAttribute("transform", "translate(" + BG_CVEGE[0] + " " + BG_CVEGE[1] + ") scale(" + (-BG_CSK) + " " + BG_CSK + ")");
      blEl("bg-cici-ul").style.display = "none"; var fk = blEl("bg-cici-fek"); fk.style.display = ""; fk.classList.add("bl-be");
      var r = blEl("bg-felirat-r"), tx = blEl("bg-felirat-t");
      if (r) { r.setAttribute("x", "440"); r.setAttribute("width", "420"); }
      if (tx) tx.textContent = "Rrr… Bogyó és Cici dorombol.";
    }
    var f = blEl("bg-felirat"); if (f) { f.style.display = ""; f.classList.add("bl-be"); }
    hangCsilla();
  }, gy ? 0 : 900);
}
/* nappal lepke (kerülőnél lilás), este nincs saját (a közös szentjánosbogár jön) */
function bgLepke(x, y, van) {
  if (rtEste()) return null;
  var c = van === "lila" ? "#c9a8e6" : (Math.round(x + y) % 2 ? "#f7b84a" : "#f59bb0");
  return '<g transform="translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')"><g class="bl-bogar-fenylik"><g class="bg-csapkod" style="animation-duration:' + (1.3 + (Math.round(x) % 5) * .2).toFixed(1) + 's">' +
    '<path d="M0 0 C-18 -18 -24 4 -3 5 C-19 12 -9 24 0 7 C9 24 19 12 3 5 C24 4 18 -18 0 0Z" fill="' + c + '" stroke="' + BL_K + '" stroke-width="1.8"/>' +
    '<circle cx="-9" cy="-3" r="2.4" fill="#fffaf2"/><circle cx="9" cy="-3" r="2.4" fill="#fffaf2"/></g><path d="M0 -6 V10" stroke="' + BL_K + '" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M0 -6 l-4 -6 M0 -6 l4 -6" stroke="' + BL_K + '" stroke-width="1.3"/></g></g>';
}
var BG_LAPAT = ["#f59bb0", "#8fc4f0", "#f7d36a", "#9fd98a"];
BELSO.bogyoret = {
  szabad: true,   /* szabadtéri: nincs ablak, az ég maga a napszak (a ház ablaka a háttér része) */
  fal: "#dcecf6", padlo: "#bfe3a0",
  hideg: ["#7f93b8", 0.16], meleg: ["#ffd27a", 0.12],   /* felhős árnyékból mézszínű napsütés */
  hatter: bgHatter,
  ajto: [1080, 386], kint: [1195, 380],   /* a ház sarka mögül jön; a hosszú úton a sarok mögé, ki */
  esoAlatt: [1040, 386],                  /* esőben az eresz alatt, a fal mellett */
  lampa: [604, 330], feny: { x: 604, y: 340, r: 280, sk: 0.25 },
  cel: bgCelSVG, elol: bgElolSVG, celAllit: bgCelAllit, vege: bgVege, allomasra: bgAllomasra, bogarRajz: bgLepke,
  felso: bgFelsoSVG, lerakva: bgLerakva, rossz: bgRossz, bevezet: bgBevezet,   /* 🐈‍⬛ mozgó Bogyó + Cici (12-06) */
  ablakok: [],
  targyak: [
    { nev: "fatönk", x: 170, y: 350, rx: 42, ry: 34, all: [320, 386], kor: [170, 380, 40], rajz: function (m) {
      return '<path d="M-38 -14 V20 Q0 36 38 20 V-14Z" ' + blAttr(m, "#b07a4e") + '/><ellipse cy="-14" rx="38" ry="12" ' + blAttr(m, "#e6c08a") + '/>' + (m === "korv" ? '' :
        '<ellipse cy="-14" rx="24" ry="7" fill="none" stroke="#b07a4e" stroke-width="2"/><ellipse cy="-14" rx="11" ry="3.5" fill="none" stroke="#b07a4e" stroke-width="2"/>' +
        '<path d="M-26 -2 v18 M-8 2 v22 M14 0 v20 M30 -4 v16" stroke="' + BL_K + '" stroke-width="1.6" opacity=".45"/>' +
        '<path d="M-38 16 q10 -10 20 0 q-10 6 -20 0Z" fill="#8fcd78" stroke="' + BL_K + '" stroke-width="1.5"/>'); } },
    { nev: "szélforgó", x: 450, y: 232, rx: 36, ry: 36, all: [330, 386], kor: [450, 386, 12], rajz: function (m) {
      var lap = [0, 90, 180, 270].map(function (a, i) { return '<path transform="rotate(' + a + ')" d="M0 0 L0 -32 Q20 -30 22 -8Z" ' + blAttr(m, BG_LAPAT[i]) + '/>'; }).join('');
      return '<rect x="-3" y="4" width="6" height="148" rx="2" ' + blAttr(m, "#c99a6a") + '/>' +
        '<g' + (m !== "korv" && !blGyors() ? ' class="bg-porog"' : '') + '>' + lap + '</g><circle r="5" ' + blAttr(m, "#fffaf2") + '/>'; } },
    { nev: "locsolókanna", x: 840, y: 352, rx: 48, ry: 30, all: [960, 386], kor: [834, 382, 52], rajz: function (m) {
      return '<path d="M-26 -22 L-30 26 Q0 34 30 26 L26 -22Z" ' + blAttr(m, "#8fb8d8") + '/>' +
        '<path d="M-26 6 L-58 -26 L-52 -32 L-20 -6Z" ' + blAttr(m, "#8fb8d8") + '/>' +
        (m === "korv" ? '' : '<path d="M-60 -24 l-6 -6 l10 -8 l6 6Z" fill="#6f98b8" stroke="' + BL_K + '" stroke-width="2"/>' +
          '<path d="M24 -18 Q50 -16 44 10 Q40 20 28 16" fill="none" stroke="' + BL_K + '" stroke-width="7" stroke-linecap="round"/><path d="M24 -18 Q50 -16 44 10 Q40 20 28 16" fill="none" stroke="#8fb8d8" stroke-width="4" stroke-linecap="round"/>' +
          '<ellipse cy="-22" rx="26" ry="6" fill="#6f98b8" stroke="' + BL_K + '" stroke-width="2"/><path d="M-20 -8 h40 M-22 12 h44" stroke="#fffaf2" stroke-width="2" opacity=".6"/>'); } },
    { nev: "muskátli", x: 1070, y: 206, rx: 42, ry: 32, all: [990, 386], kor: [1064, 394, 0, "fel"], rajz: function (m) {
      var s = '<path d="M-26 2 L-20 24 H20 L26 2Z" ' + blAttr(m, "#d9825a") + '/>';
      if (m === "korv") return s + '<ellipse cy="-14" rx="38" ry="18" ' + blAttr(m, "#7fbf6a") + '/>';
      s += '<rect x="-28" y="-2" width="56" height="7" rx="2" fill="#c66e48" stroke="' + BL_K + '" stroke-width="2"/>';
      [[-24, -8], [-6, -14], [14, -10], [28, -4]].forEach(function (l) { s += '<ellipse cx="' + l[0] + '" cy="' + l[1] + '" rx="12" ry="9" fill="#7fbf6a" stroke="' + BL_K + '" stroke-width="2"/>'; });
      [[-16, -26], [6, -32], [24, -22]].forEach(function (v) { for (var a = 0; a < 5; a++) { var r = a * 2 * Math.PI / 5; s += '<circle cx="' + (v[0] + 5.5 * Math.cos(r)).toFixed(1) + '" cy="' + (v[1] + 5.5 * Math.sin(r)).toFixed(1) + '" r="4.6" fill="#e8463e" stroke="' + BL_K + '" stroke-width="1.2"/>'; }
        s += '<circle cx="' + v[0] + '" cy="' + v[1] + '" r="2.4" fill="#ffd36a"/>'; });
      return s; } },
    { nev: "szénaágy", x: 330, y: 374, rx: 90, ry: 24, all: [190, 386], fekhely: true,   /* a fatönk elé áll, ne Bogyó elé */ rajz: function (m) {
      return '<ellipse rx="90" ry="24" ' + blAttr(m, "#e8cf7a") + '/>' + (m === "korv" ? '' :
        '<path d="M-80 -4 q12 -16 24 -4 q12 -18 26 -2 q12 -16 28 -2 q14 -16 28 0 q14 -14 26 2 q12 -10 22 8" stroke="#c9a94a" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '<path d="M-60 6 l14 -6 M-20 8 l16 -8 M24 6 l14 -6 M58 4 l12 -6" stroke="#c9a94a" stroke-width="2.5" stroke-linecap="round"/>' +
        '<circle cx="-34" cy="-12" r="4.5" fill="#f3c6d8" stroke="' + BL_K + '" stroke-width="1.5"/><circle cx="40" cy="-10" r="4" fill="#fffaf2" stroke="' + BL_K + '" stroke-width="1.5"/>'); } }
  ],
  /* 8 apróság: Bogyó tárgyai, szétszórva (teljes végigjátszásonként 1 marad meg): gombolyag · tálka · párna · csengő · kosár · tollas játék · takaró · egérke */
  aprosagok: [
    { nev: "gombolyag", x: 520, y: 398, rajz: function () { return '<path d="M532 404 q20 6 34 -2 q10 -6 22 2" stroke="#f59bb0" stroke-width="2.5" fill="none"/><circle cx="520" cy="396" r="13" ' + blKesz("#f59bb0") + '/>' +
        '<path d="M510 390 q10 -6 20 4 M508 398 q12 -4 22 6 M514 386 q8 8 4 20" stroke="#d9708e" stroke-width="1.8" fill="none"/>'; } },
    { nev: "tálka", x: 726, y: 398, rajz: function () { return '<ellipse cx="726" cy="406" rx="22" ry="4" fill="#3c2a50" opacity=".1"/><path d="M706 392 Q708 406 726 406 Q744 406 746 392Z" ' + blKesz("#8fc4f0") + '/>' +
        '<ellipse cx="726" cy="392" rx="20" ry="5" fill="#fffaf2" stroke="' + BL_K + '" stroke-width="2"/><path d="M714 398 h24" stroke="#fffaf2" stroke-width="2" opacity=".7"/>'; } },
    { nev: "párna", x: 604, y: 356, rajz: function () { return '<path d="M564 358 Q563 345 582 346 Q604 342 626 346 Q645 345 644 358 Q644 368 604 368 Q564 368 564 358Z" ' + blKesz("#c9a8e6") + '/>' +   /* a kisebb Bogyóhoz (12-06) */
        '<path d="M574 354 q30 -6 60 0" stroke="#fffaf2" stroke-width="2" fill="none" opacity=".6"/><circle cx="565" cy="348" r="2.5" fill="#a07ac8"/><circle cx="643" cy="348" r="2.5" fill="#a07ac8"/>'; } },
    { nev: "csengő", x: 1166, y: 270, rajz: function () { return '<path d="M1166 240 v10" stroke="' + BL_K + '" stroke-width="2.5"/><circle cx="1166" cy="238" r="3.5" fill="#8a5e40" stroke="' + BL_K + '" stroke-width="1.5"/>' +
        '<g class="bl-leng"><path d="M1160 250 q6 4 12 0 l-2 6 h-8Z" fill="#e8463e" stroke="' + BL_K + '" stroke-width="1.5"/><circle cx="1166" cy="268" r="10" ' + blKesz("#f2c14e") + '/>' +
        '<path d="M1158 272 h16" stroke="' + BL_K + '" stroke-width="1.5"/><circle cx="1166" cy="276" r="2.2" fill="' + BL_K + '"/></g>'; } },
    { nev: "kosár", x: 70, y: 380, rajz: function () { return '<ellipse cx="70" cy="398" rx="44" ry="6" fill="#3c2a50" opacity=".1"/><path d="M30 370 Q32 398 70 398 Q108 398 110 370Z" ' + blKesz("#d9a86a") + '/>' +
        '<path d="M36 380 q34 8 68 0 M40 390 q30 6 60 0" stroke="#a8764f" stroke-width="2" fill="none"/><ellipse cx="70" cy="370" rx="40" ry="9" fill="#e9d3e6" stroke="' + BL_K + '" stroke-width="2.5"/>' +
        '<path d="M44 368 q26 -8 52 0" stroke="#c9a8e6" stroke-width="2" fill="none"/>'; } },
    { nev: "tollas játék", x: 716, y: 330, rajz: function () { return '<path d="M700 372 L728 300" stroke="#a8764f" stroke-width="4" stroke-linecap="round"/><path d="M728 300 q10 -6 12 -16" stroke="' + BL_K + '" stroke-width="1.5" fill="none"/>' +
        '<g class="bl-leng"><path d="M740 284 q-12 -14 -2 -30 q12 12 2 30Z" ' + blKesz("#8fc4f0") + '/><path d="M740 284 q12 -10 16 -26 q-16 4 -16 26Z" ' + blKesz("#f7d36a") + '/></g>'; } },
    { nev: "takaró", x: 372, y: 306, rajz: function () { return '<path d="M330 300 L408 292 L414 316 L336 324Z" ' + blKesz("#f2a04a") + '/>' +
        '<path d="M346 298 l6 24 M366 296 l6 24 M386 294 l6 24 M333 312 l78 -8" stroke="#fffaf2" stroke-width="2.5" opacity=".75"/>'; } },
    { nev: "egérke", x: 790, y: 398, rajz: function () { return '<path d="M806 400 q16 2 20 -8" stroke="#a99fb6" stroke-width="2" fill="none"/><ellipse cx="792" cy="398" rx="15" ry="9" ' + blKesz("#c9c0da") + '/>' +
        '<circle cx="780" cy="390" r="4.5" fill="#f3c6d8" stroke="' + BL_K + '" stroke-width="1.5"/><circle cx="778" cy="398" r="1.6" fill="' + BL_K + '"/><circle cx="772" cy="400" r="1.8" fill="#e8b4c8"/>'; } }
  ]
};
blSzobak("bogyoret");
