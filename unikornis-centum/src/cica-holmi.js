/* 🐈‍⬛ BOGYÓ RÉTJE — 8 CICA-HOLMI (rajzterv: Matekos\allomasok-kanyargo-utca-bogyoret-8-cica-holmi-rajzterv.html, mind A, producer 12-11).
   A rajzok forrása és a rajzterv-építő: Matekos\utca-rajzok\cica-holmi-rajz.js (ott P/V/L/F/T, itt ch-előtaggal).
   Fantasy rajzolt stílus; minden holmi önállóan áll (a cica később magával viheti). A belso.js UTÁN töltődik. */
/* ===== Bogyó rétje: 8 cica-holmi, fantasy rajzolt stílus (színátmenet, színes kontúr, peremfény) =====
   Rajzterv: Matekos\allomasok-kanyargo-utca-bogyoret-8-cica-holmi-rajzterv.html. A játék game.js-ébe injektálva fut (tlA, blAttr, bc*, bgHatter).
   Minden holmi önállóan álló rajz, origó = alja-közepe → a cica később magával viheti. d = az 5 darab, dn = a nevük, elo() = a cica ELŐTTI rész. */
function chHex(c) { return [1, 3, 5].map(function (i) { return parseInt(c.slice(i, i + 2), 16); }); }
function chMix(a, b, t) { a = chHex(a); b = chHex(b); return '#' + a.map(function (v, i) { return ('0' + Math.round(v + (b[i] - v) * t).toString(16)).slice(-2); }).join(''); }
var CH_G = {};
function chG(c) {
  var id = 'cg' + c.slice(1);
  CH_G[id] = '<linearGradient id="' + id + '" x1="0.2" y1="0" x2="0.45" y2="1"><stop offset="0" stop-color="' + chMix(c, '#ffffff', .5) + '"/><stop offset=".45" stop-color="' + c + '"/><stop offset="1" stop-color="' + chMix(c, '#5a3a78', .36) + '"/></linearGradient>';
  return 'url(#' + id + ')';
}
function chK(c) { return chMix(c, '#2a1f3c', .74); }
function chP(m, d, c, w) { return m === 'korv' ? '<path d="' + d + '" ' + tlA(m, c) + '/>' : '<path d="' + d + '" fill="' + chG(c) + '" stroke="' + chK(c) + '" stroke-width="' + (w || 2.3) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
function chEl(x, y, rx, ry) { return 'M' + (x - rx) + ' ' + y + ' A' + rx + ' ' + ry + ' 0 1 0 ' + (x + rx) + ' ' + y + ' A' + rx + ' ' + ry + ' 0 1 0 ' + (x - rx) + ' ' + y + 'Z'; }
function chV(d, c, w) {
  return '<path d="' + d + '" fill="none" stroke="' + chK(c) + '" stroke-width="' + (w + 3) + '" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="' + d + '" fill="none" stroke="' + chMix(c, '#ffffff', .55) + '" stroke-width="' + (w * .3).toFixed(1) + '" stroke-linecap="round" transform="translate(-.6,-.8)"/>';
}
function chL(d, c, w, o) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 1.5) + '" stroke-linecap="round" stroke-linejoin="round" opacity="' + (o || .8) + '"/>'; }
function chF(d, w) { return chL(d, '#ffffff', w || 2.4, .65); }
function chT(d, c, o) { return '<path d="' + d + '" fill="' + c + '" opacity="' + (o || 1) + '"/>'; }
function chCs(x, y, r) { var s = ''; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .48 : r; s += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); } return s + 'Z'; }
function chSz(x, y, r) { return chT('M' + x + ' ' + (y - r) + ' Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) + ' Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + 'Z', '#fffbe0'); }
function chForg(x, y, r, s, b) { return '<g transform="translate(' + x + ',' + y + ') rotate(' + r + ') scale(' + s + ')">' + b + '</g>'; }
function chLev(x, y, r, s, c) { c = c || '#7fbf6a'; return chForg(x, y, r, s, chP('k', 'M0 0 C-10 -4 -12 -16 0 -26 C12 -16 10 -4 0 0Z', c, 1.8) + chL('M0 -2 V-20 M0 -8 L-5 -12 M0 -8 L5 -12', chK(c), 1, .55)); }
function chVir(x, y, s, c) { var b = ''; for (var i = 0; i < 5; i++) b += '<g transform="rotate(' + i * 72 + ')">' + chP('k', 'M0 0 C-6 -3 -6 -11 0 -11 C6 -11 6 -3 0 0Z', c, 1.5) + '</g>'; return chForg(x, y, 8, s, b + chT(chEl(0, 0, 2.8, 2.8), '#ffd75a')); }
function chGomba(x, y, s, c) { return chForg(x, y, 0, s, chP('k', 'M-3 0 C-2 -5 -2 -8 -3 -11 H3 C2 -8 2 -5 4 0Z', '#fff1d8', 1.6) + chP('k', 'M-10 -9 C-9 -19 9 -19 10 -9 C5 -7 -5 -7 -10 -9Z', c, 1.8) + chT(chEl(-3, -13, 1.6, 1.3) + chEl(4, -12, 1.3, 1.1), '#ffffff')); }
function chHal(x, y, s, c) {
  return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ',' + Math.abs(s) + ')">' +
    chP('k', 'M8 0 C14 -6 20 -12 27 -11 C23 -5 23 -1 26 4 C28 9 24 12 20 10 C15 8 11 4 8 0Z', chMix(c, '#ffffff', .3), 1.6) + chP('k', 'M-4 -6 C0 -14 8 -13 11 -9 C9 -6 6 -5 4 -4Z', chMix(c, '#ffffff', .25), 1.5) +
    chP('k', 'M-14 1 C-9 -8 2 -9 11 -1 C4 8 -8 9 -14 1Z', c, 1.8) + chP('k', 'M-2 4 C-1 10 5 12 8 10 C7 7 5 5 2 3Z', chMix(c, '#ffffff', .3), 1.3) + chL('M-5 -4 C-3 -1 -3 2 -5 5', chK(c), 1.1, .6) +
    '<circle cx="-9" cy="-.8" r="2" fill="#2a1f3c"/><circle cx="-9.6" cy="-1.5" r=".7" fill="#fff"/></g>';
}
function kr(m, d, f) { return m === 'korv' ? '<path d="' + d + '" ' + tlA(m, '#ffffff') + '/>' : f(); }
var CH_ARANY = '#f3bf45', CH_FA = '#b9794a', CH_FAV = '#dba766';

/* 1. kosárágy */
function kosTest() {
  var s = chP('k', 'M-47 -27 C-52 -12 -45 0 -33 2 C-12 6 12 6 33 2 C45 0 52 -12 47 -27 C28 -12 -28 -12 -47 -27Z', CH_FAV), i, j;
  for (j = 0; j < 3; j++) for (i = -4; i <= 4; i++) {
    var x = i * 9.5 + (j % 2 ? 4 : 0), y = -12 + j * 5.6 + 3.5 - x * x * .0042;
    if (Math.abs(x) < 41 - j * 4) s += chL('M' + (x - 4.5) + ' ' + y.toFixed(1) + ' q4.5 -4 9 0', '#8a5430', 1.5, .75) + chL('M' + (x - 3.5) + ' ' + (y - 2).toFixed(1) + ' q3.5 -2.5 6 0', '#ffe6b8', 1, .7);
  }
  return s;
}
function kosPerem(a, b) {
  var s = '';
  for (var i = a; i <= b; i++) {
    var f = i * Math.PI / 13, x = 47 * Math.cos(f), y = -27 + 13 * Math.sin(f);
    s += '<g transform="translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') rotate(' + (Math.atan2(13 * Math.cos(f), -47 * Math.sin(f)) * 57.3 + 24).toFixed(0) + ')">' + chP('k', 'M-8 0 C-5 -5 5 -5 8 0 C5 5 -5 5 -8 0Z', '#e8bd7c', 1.6) + chF('M-4 -1.8 Q0 -3 3 -1.8', 1.2) + '</g>';
  }
  return s;
}
/* 5. függőágy: pásztorbot, vászon · 8. felhő */
var CH_BOT = 'M-63 1 C-58 -30 -64 -58 -60 -82 C-57 -102 -36 -103 -35 -89 C-35 -79 -48 -77 -49 -86 C-49 -90 -43 -91 -42 -87 C-43 -93 -52 -92 -53 -80 C-55 -54 -50 -26 -51 1Z';
function bot() { return chP('k', CH_BOT, CH_FA) + chL('M-58 -10 C-55 -32 -60 -52 -57 -74', '#7a4a2c', 1.4, .6) + chF('M-57 -84 C-54 -95 -43 -97 -39 -92', 1.8) + chLev(-60, -46, -60, .5); }
var CH_VASZON = 'M-39 -60 C-22 -42 22 -42 39 -60 C40 -28 22 -14 0 -14 C-22 -14 -40 -28 -39 -60Z';
function vaszon() {
  return chP('k', CH_VASZON, '#8fa9ec') + chT('M-28 -48 C-28 -30 -18 -18 -8 -15 C-14 -26 -17 -36 -17 -43Z M28 -48 C28 -30 18 -18 8 -15 C14 -26 17 -36 17 -43Z', '#d9c4f6', .85) +
    chL('M-8 -40 C-8 -30 -5 -22 -2 -16 M8 -40 C8 -30 5 -22 2 -16', '#4c5a9c', 1.3, .5) + chT(chCs(0, -29, 5), '#ffe08a') + chF('M-34 -52 C-18 -40 18 -40 34 -52', 1.8);
}
var CH_FELHO = 'M-35 1 C-45 0 -45 -14 -35 -15 C-35 -25 -21 -28 -14 -21 C-8 -30 10 -30 14 -21 C22 -28 35 -25 35 -15 C45 -14 45 0 35 1 C20 5 -20 5 -35 1Z';
function felho(elol) {
  var d = elol ? 'M-35 1 C-45 0 -45 -14 -35 -15 C-28 -18 -22 -14 -18 -11 C-10 -15 8 -15 16 -11 C22 -15 30 -18 35 -15 C45 -14 45 0 35 1 C20 5 -20 5 -35 1Z' : CH_FELHO;
  return chP('k', d, '#f3ecfb') + chL('M-30 -6 C-26 -10 -20 -9 -18 -5 M4 -3 C9 -8 17 -7 19 -2 M27 -7 C31 -9 35 -7 36 -4', '#b9a3d8', 1.8, .8) + chF('M-39 -9 C-39 -12 -36 -13 -34 -13', 2);
}
/* 6. levéllépcső egy levele */
function nagyLevel(x, y, t, c) {
  return function (m) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + t + ',1)">' + chP(m, 'M4 2 C-8 -12 -38 -13 -64 -4 C-70 -2 -70 1 -64 2 C-42 12 -14 14 4 2Z', c) +
      chL('M2 1 C-16 -3 -40 -4 -60 -1 M-14 -1 C-18 -6 -22 -8 -27 -9 M-30 -3 C-34 -7 -39 -8 -44 -8 M-16 0 C-22 4 -26 6 -31 7 M-34 -2 C-40 2 -44 4 -49 4', chK(c), 1.2, .5) + chF('M-52 -6 C-36 -11 -18 -9 -8 -5', 1.8) + '</g>';
  };
}

var CICA_HOLMI = [
  { nev: "Kosárágy", x: 446, y: 396, w: 112, h: 62, dn: ["a kosár", "a fonott perem", "a puha párna", "a csillagos takaró", "a hold-medál"], d: [
    function (m) { return chP(m, chEl(0, -27, 47, 13), '#8a5a3c') + chT(chEl(0, -24, 40, 9), '#4a2f3c', .4) + kosTest(); },
    function () { return kosPerem(0, 25); },
    function (m) { return chP(m, 'M-37 -28 C-39 -38 -18 -40 0 -38 C18 -40 39 -38 37 -28 C38 -18 16 -17 0 -18 C-16 -17 -38 -18 -37 -28Z', '#f2a3c0') + chF('M-29 -33 C-18 -37 -4 -35 8 -35') + chL('M-31 -24 C-24 -22 -20 -24 -17 -28 M30 -25 C24 -22 20 -25 18 -29', '#a8507c', 1.4, .6); },
    function (m) { return chP(m, 'M6 -20 C18 -17 32 -20 45 -29 C50 -18 48 -6 43 4 C39 0 36 7 31 4 C27 9 22 4 18 8 C13 8 14 2 9 5 C5 -3 8 -12 6 -20Z', '#7d7fd6') + chT(chCs(18, -8, 4) + chCs(32, -11, 4.5) + chCs(28, -1, 2.6) + chCs(41, -17, 2.8), '#ffe08a') +
      chL('M14 -17 C12 -8 14 -2 16 4 M36 -21 C38 -12 36 -4 34 2', '#3c3a86', 1.2, .5) + chF('M10 -18 C20 -16 32 -19 42 -25', 1.6); },
    function (m) { return chV('M-22 -16 C-26 -12 -26 -8 -24 -6', '#c9a8e6', 2) + chP(m, 'M-20 -8 C-32 -8 -34 9 -21 10 C-15 10 -11 6 -11 3 C-20 5 -25 -2 -20 -8Z', CH_ARANY) + chF('M-27 -2 C-28 2 -26 6 -23 7', 1.5) + chP(m, chCs(-12, -5, 4), '#fff0a8', 1.2); }],
    elo: function () { return kosTest() + kosPerem(0, 13); } },

  { nev: "Varázsfa", x: 884, y: 394, w: 116, h: 152, dn: ["a mohás talp", "a törzs", "a kaparókötél", "a gomba-kilátó", "az arany gombolyag"], d: [
    function (m) { return chP(m, 'M-45 0 C-52 -10 -40 -18 -27 -15 C-14 -23 16 -23 28 -15 C42 -18 52 -9 45 0 C22 6 -22 6 -45 0Z', '#8cc674') + chL('M-34 -7 q4 -5 8 0 M-12 -3 q4 -5 8 0 M14 -6 q4 -5 8 0 M30 -3 q3 -4 7 0', '#4b8a4c', 1.6) + chF('M-36 -11 C-30 -14 -22 -11 -16 -15') +
      chGomba(-33, -8, .9, '#e8746a') + chVir(34, -10, .55, '#c9a8e6'); },
    function (m) { return chP(m, 'M-17 -14 C-9 -34 -16 -70 -9 -120 H11 C6 -100 8 -92 12 -88 C24 -90 34 -98 37 -109 C39 -115 46 -112 44 -104 C40 -88 26 -76 12 -74 C10 -50 14 -30 20 -14 C10 -10 -8 -10 -17 -14Z', CH_FA) +
      chL('M-8 -20 C-2 -50 -8 -80 -3 -114 M6 -20 C2 -40 4 -60 5 -72 M4 -104 C4 -98 5 -94 7 -90 M18 -82 C28 -86 36 -94 40 -104', '#74452a', 1.5, .65) + chF('M-9 -62 C-11 -80 -8 -98 -6 -114', 1.8) +
      chL('M-1 -84 c-5 -1 -5 8 0 8 c6 0 6 -11 -1 -12', '#74452a', 1.5) + chLev(26, -84, 60, .45) + chLev(42, -106, 20, .5); },
    function () { var s = ''; for (var i = 0; i < 6; i++) { var y = -22 - i * 7; s += chV('M' + (-14 + (i > 2 ? 1 : 0)) + ' ' + y + ' C-5 ' + (y + 5) + ' 7 ' + (y + 4) + ' ' + (15 - i * .6) + ' ' + (y - 2), '#f0d9a2', 5); for (var k = 0; k < 4; k++) s += chL('M' + (-9 + k * 6) + ' ' + (y + 4) + ' l2.5 -4', '#b08a4a', 1.2, .8); } return s; },
    function (m) { return chP(m, 'M-47 -116 C-49 -138 -22 -148 0 -148 C22 -148 49 -138 47 -116 C42 -108 -42 -108 -47 -116Z', '#ee7f9d') + chP('k', 'M-44 -114 C-24 -120 24 -120 44 -114 C30 -107 -30 -107 -44 -114Z', '#ffe9d2', 1.6) +
      chL('M-26 -112 l3 -4 M-12 -110 l1 -6 M2 -110 v-6 M16 -110 l-1 -6 M28 -112 l-3 -4', '#c99a86', 1.2) + chT(chEl(-25, -129, 6, 4.5) + chEl(2, -136, 7, 4.5) + chEl(27, -128, 5.5, 4) + chEl(-5, -124, 3.5, 2.5), '#fff4ea', .95) + chF('M-38 -128 C-34 -137 -24 -142 -14 -144'); },
    function (m) { return chV('M41 -104 C42 -96 41 -90 40 -82', CH_ARANY, 1.6) + chP(m, chEl(40, -70, 12.5, 12.5), CH_ARANY) + chL('M30 -76 C38 -80 48 -74 51 -66 M28 -70 C37 -73 45 -67 48 -60 M33 -81 C42 -78 48 -70 48 -62 M30 -64 C36 -60 42 -60 47 -62', '#b06f1c', 1.5) +
      chF('M32 -76 C34 -79 37 -80 39 -80', 1.8) + chV('M47 -60 C54 -56 48 -50 56 -46', CH_ARANY, 1.4) + chSz(54, -80, 6); }] },

  { nev: "Halas gömb", x: 246, y: 342, w: 116, h: 112, dn: ["a faragott állvány", "az üveggömb", "a kristály és a hínár", "a halak", "az arany perem"], d: [
    function (m) { return chP(m, 'M-36 1 C-46 -1 -45 -13 -35 -12 C-29 -12 -30 -5 -34 -6 C-28 -3 -24 -10 -25 -24 H25 C24 -10 28 -3 34 -6 C30 -5 29 -12 35 -12 C45 -13 46 -1 36 1 C25 4 18 -8 10 -9 H-10 C-18 -8 -25 4 -36 1Z', CH_FA) +
      chL('M-19 -19 C-19 -12 -22 -5 -28 -2 M19 -19 C19 -12 22 -5 28 -2', '#74452a', 1.4, .6) + chF('M-19 -20 H8', 1.8) + chT(chCs(0, -15, 4.5), CH_ARANY); },
    function (m) { return kr(m, 'M-22 -100 C-52 -88 -58 -48 -34 -28 C-18 -16 18 -16 34 -28 C58 -48 52 -88 22 -100Z', function () {
      return '<path d="M-22 -100 C-52 -88 -58 -48 -34 -28 C-18 -16 18 -16 34 -28 C58 -48 52 -88 22 -100Z" fill="#eaf6fd" fill-opacity=".75" stroke="#4a6c96" stroke-width="2.4"/>' +
        '<path d="M-46 -72 C-28 -66 -14 -78 2 -72 C18 -67 32 -77 46 -72 C49 -54 43 -38 32 -30 C17 -19 -17 -19 -32 -30 C-43 -38 -49 -54 -46 -72Z" fill="' + chG('#79c3ea') + '" opacity=".88"/>' +
        chF('M-46 -72 C-28 -66 -14 -78 2 -72 C18 -67 32 -77 46 -72', 2) + chF('M-40 -76 C-36 -84 -31 -89 -25 -92', 3.6); }); },
    function (m) { return chP(m, 'M-33 -30 C-28 -36 -22 -33 -16 -36 C-8 -32 4 -37 12 -34 C20 -37 28 -35 33 -30 C18 -19 -18 -19 -33 -30Z', '#e6cfa8', 1.6) + chP('k', 'M8 -34 L5 -52 L11 -62 L17 -51 L16 -34Z', '#c79af0', 1.8) + chP('k', 'M16 -34 L19 -46 L24 -50 L27 -43 L24 -33Z', '#f3a6d4', 1.6) +
      chF('M9 -50 L11 -57 M10 -38 L9 -48', 1.4) + chV('M-25 -32 C-31 -42 -21 -48 -27 -60', '#69b978', 3) + chV('M-17 -33 C-13 -42 -21 -46 -16 -54', '#8ad08a', 2.6); },
    function () { return chHal(-6, -62, .82, '#f58a3c') + chHal(23, -59, -.52, '#f7cf4a') + '<g fill="#fff" fill-opacity=".5" stroke="#fff" stroke-width="1.2"><circle cx="-24" cy="-68" r="2.6"/><circle cx="-27" cy="-75" r="1.7"/></g>'; },
    function (m) { return chV(chEl(0, -101, 23, 5), CH_ARANY, 3.4) + chP(m, chCs(0, -94, 7), '#ffe98a', 1.6) + chV('M-22 -98 C-28 -94 -30 -90 -27 -86', CH_ARANY, 1.8) + chV('M22 -98 C28 -94 30 -90 27 -86', CH_ARANY, 1.8) + chSz(34, -90, 7); }] },

  { nev: "Csillag-alagút", x: 482, y: 324, w: 146, h: 78, dn: ["a karikák", "a vászon", "a csillagminta", "a füles bejárat", "a pompon"], d: [
    function () { return [-50, 0, 50].map(function (x) { return chV(chEl(x, -24, 10, 24), CH_ARANY, 2.6); }).join(''); },
    function (m) { return chP(m, 'M-50 -49 C-36 -44 -14 -44 0 -49 C14 -44 36 -44 50 -49 C64 -44 64 -4 50 1 C36 -3 14 -3 0 1 C-14 -3 -36 -3 -50 1 C-40 -10 -40 -38 -50 -49Z', '#8d84dc') + chL('M0 -48 C11 -40 11 -8 0 0 M50 -48 C61 -40 61 -8 50 0', '#f3cf6a', 3, 1) +
      chL('M-24 -44 C-16 -34 -16 -14 -24 -4 M24 -44 C32 -34 32 -14 24 -4', '#4b4398', 1.4, .45) + chF('M-38 -42 C-28 -40 -16 -41 -6 -44 M14 -42 C24 -40 36 -41 46 -44'); },
    function () { return chT(chCs(-19, -28, 5.5) + chCs(-29, -12, 3.4) + chCs(30, -20, 6) + chCs(20, -34, 3) + chCs(43, -33, 3.6) + chCs(44, -10, 3.2) + chCs(-8, -11, 2.8), '#ffe08a') + chT('M25 -8 a5 5 0 1 0 5 5 a4 4 0 0 1 -5 -5Z', '#fff4c8'); },
    function (m) { return chP(m, 'M-58 -42 C-62 -52 -62 -58 -60 -64 C-54 -61 -50 -56 -48 -50Z M-46 -50 C-42 -57 -37 -61 -32 -62 C-32 -55 -34 -47 -38 -41Z', '#8d84dc') + chT('M-56 -47 C-58 -52 -58 -55 -57.5 -58 C-54 -56 -52 -53 -51 -50Z M-43 -49 C-41 -53 -38 -56 -35 -57 C-35 -53 -37 -48 -39 -45Z', '#f4b0cc') +
      chP('k', chEl(-50, -24, 14, 26), '#4a3a78') + chV(chEl(-50, -24, 14, 26), '#f2a3c0', 3); },
    function (m) { return chV('M60 -24 C68 -26 72 -20 70 -12', CH_ARANY, 1.8) + chP(m, chEl(69, -4, 8, 8), '#f2a3c0') + chL('M63 -7 l4 2 M66 -11 l2 5 M72 -10 l-2 5 M75 -5 l-5 1 M72 2 l-2 -4 M65 1 l3 -3', '#ffffff', 1.4); }] },

  { nev: "Függőágy", x: 798, y: 342, w: 144, h: 108, dn: ["a két pásztorbot", "az aranykötelek", "a csíkos vászon", "a rojtok", "a hold-párna"], d: [
    function (m) { return kr(m, CH_BOT, bot) + '<g transform="scale(-1,1)">' + kr(m, CH_BOT, bot) + '</g>'; },
    function () { return chV('M-41 -84 L-37 -60 M-41 -84 C-38 -70 -34 -60 -26 -52 M41 -84 L37 -60 M41 -84 C38 -70 34 -60 26 -52', CH_ARANY, 1.8); },
    function () { return vaszon(); },
    function () { return [[-30, -27], [-22, -20], [-13, -16], [-4, -14], [5, -14], [14, -16], [23, -20], [31, -28]].map(function (p, i) { return chV('M' + p[0] + ' ' + p[1] + ' v6', '#f2a3c0', 2.6) + '<circle cx="' + p[0] + '" cy="' + (p[1] + 9) + '" r="2.8" fill="' + (i % 2 ? '#ffe08a' : '#f7c3d8') + '" stroke="#7a4a78" stroke-width="1.2"/>'; }).join(''); },
    function (m) { return chP(m, 'M27 -68 C12 -68 10 -47 25 -45 C31 -44 37 -48 38 -53 C28 -50 21 -59 27 -68Z', '#ffe28a') + chF('M18 -61 C16 -56 18 -51 22 -49', 1.8); }],
    elo: function () { return vaszon(); } },

  { nev: "Levéllépcső", x: 1058, y: 392, w: 146, h: 142, dn: ["az inda", "az alsó levél", "a középső levél", "a felső levél", "a harangvirágok"], d: [
    function (m) { return chP(m, 'M-26 2 C-38 3 -42 -6 -34 -9 C-28 -10 -29 -4 -32 -5 C-24 -3 -16 -10 -14 -24 C-12 -44 -18 -52 -8 -68 C2 -84 -6 -98 6 -116 C16 -130 36 -124 32 -110 C29 -101 18 -105 21 -112 C22 -115 26 -114 26 -112 C24 -118 15 -114 14 -104 C12 -90 12 -82 4 -68 C-4 -54 2 -42 2 -26 C4 -10 14 -4 22 -6 C18 -5 18 -11 24 -10 C33 -8 30 3 20 3 C6 4 -12 4 -26 2Z', '#6fae68') +
      chL('M-8 -8 C-4 -30 -10 -46 -3 -64 C6 -82 0 -96 10 -112', '#366b43', 1.4, .55) + chF('M-12 -30 C-11 -44 -14 -52 -6 -66 M0 -84 C0 -96 3 -106 8 -114', 1.8) + chLev(0, -40, 70, .4, '#8ccc74') + chLev(9, -92, 60, .4, '#8ccc74'); },
    nagyLevel(-10, -28, 1, '#9ad77c'), nagyLevel(2, -62, -1, '#7ccf9a'), nagyLevel(0, -96, 1, '#b4dc74'),
    function () { return [[27, -108, 1, '#c79af0'], [37, -100, .85, '#f2a3c0'], [17, -98, .75, '#9fb6f4']].map(function (v) {
      return chV('M28 -116 Q' + (v[0] + 2) + ' ' + (v[1] - 8) + ' ' + v[0] + ' ' + v[1], '#6fae68', 1.5) + chForg(v[0], v[1], 0, v[2], chP('k', 'M0 0 C-7 2 -7 10 -11 17 C-7 15 -5 19 -3.5 16 C-1 20 1 20 3.5 16 C5 19 7 15 11 17 C7 10 7 2 0 0Z', v[3], 1.8) + chT(chEl(0, 19, 1.8, 2.4), '#ffd75a') + chF('M-4 5 C-5 8 -5 10 -6 12', 1.3)); }).join(''); }] },

  { nev: "Cicaház", x: 104, y: 352, w: 146, h: 146, dn: ["a kerek falak", "a varázskalap-tető", "a füles ajtó", "a hold-ablak", "a lámpás és a virágok"], d: [
    function (m) { return chP(m, 'M-44 0 C-54 -22 -50 -50 -42 -68 H42 C50 -50 54 -22 44 0 C22 5 -22 5 -44 0Z', '#fbe3c4') + chL('M-46 -30 q5 -4 11 0 M34 -14 q5 -4 11 0 M30 -56 q5 -4 10 0 M8 -10 q5 -4 10 0 M38 -38 q4 -3 8 0', '#c9976a', 1.6) +
      chP('k', 'M-46 2 C-52 -4 -42 -12 -36 -7 C-32 -13 -22 -10 -22 -3 C-20 4 -38 7 -46 2Z M22 4 C20 -4 30 -10 35 -5 C42 -11 52 -4 46 2 C40 7 26 8 22 4Z', '#b9aecb', 1.8) + chF('M-44 -40 C-44 -48 -42 -56 -39 -62'); },
    function (m) { return chP(m, 'M-66 -58 C-44 -68 -26 -92 -12 -124 C-5 -142 22 -144 20 -127 C18 -117 6 -120 9 -127 C10 -130 14 -129 14 -127 C12 -132 4 -130 5 -121 C12 -94 40 -66 66 -58 C70 -54 64 -50 58 -50 C20 -44 -20 -44 -58 -50 C-64 -50 -70 -54 -66 -58Z', '#8a6fd0') +
      chL('M-46 -58 q7 7 14 0 q7 7 14 0 q7 7 14 0 q7 7 14 0 q7 7 14 0 q7 7 14 0 M-30 -76 q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0 q5 5 9 1 M-18 -94 q5 5 10 0 q5 5 10 0 q5 5 9 0', '#4a3690', 1.7, .65) + chF('M-40 -72 C-26 -86 -16 -104 -8 -122') + chT(chCs(-10, -84, 5) + chCs(20, -68, 4) + chCs(2, -106, 3.2), '#ffe08a'); },
    function (m) { var d = 'M-36 1 C-38 -16 -37 -28 -35 -42 C-30 -40 -27 -38 -24 -35 C-20 -36 -16 -36 -13 -35 C-10 -38 -7 -40 -2 -42 C0 -28 0 -16 -1 2'; return chP(m, d + 'Z', '#54407c') + chL(d, CH_ARANY, 2.6, 1); },
    function (m) { return chP(m, chEl(24, -33, 13, 13), '#ffe9a0') + chT('M27 -42 C17 -42 14 -27 25 -24 C30 -23 33 -26 34 -29 C27 -28 22 -35 27 -42Z', '#f0a83c') + chL(chEl(24, -33, 13, 13), '#b9794a', 3, 1) + chF('M15 -38 C17 -42 20 -43 22 -43', 1.6); },
    function (m) { return chV('M-42 -50 C-52 -52 -56 -48 -56 -42', '#8a5a3c', 2) + chP(m, 'M-62 -40 H-50 L-48 -26 C-52 -23 -60 -23 -64 -26Z', '#ffd75a', 2) + chT(chEl(-56, -31, 3, 4), '#fffbe0') + chV('M14 2 C10 -8 18 -10 16 -16 M34 0 C40 -8 34 -12 38 -18', '#69b978', 2) +
      chVir(15, -14, .62, '#f2a3c0') + chVir(27, -8, .6, '#fcd24a') + chVir(39, -16, .62, '#9fb6f4'); }] },

  { nev: "Felhőágy", x: 346, y: 398, w: 96, h: 104, dn: ["a felhő", "a kispárna", "az aranyhold", "a tündérfüggöny", "a csillag"], d: [
    function (m) { return kr(m, CH_FELHO, function () { return felho(); }); },
    function (m) { return chP(m, 'M-26 -21 C-28 -28 -14 -29 0 -28 C14 -29 28 -28 26 -21 C27 -14 12 -14 0 -14 C-12 -14 -27 -14 -26 -21Z', '#a9cdf5', 2) + chF('M-19 -24 C-10 -26 0 -25 6 -25', 1.6); },
    function (m) { return chP(m, 'M18 -15 C56 -28 52 -88 2 -92 C32 -76 36 -40 18 -15Z', CH_ARANY) + chF('M18 -82 C32 -72 38 -56 35 -42', 2.4) + chL('M28 -70 C34 -58 33 -42 27 -28', '#c98a1e', 1.4, .5); },
    function (m) { return kr(m, 'M4 -90 C26 -80 24 -44 40 -8 H18 C20 -40 14 -70 4 -90Z', function () {
      return '<path d="M4 -91 C28 -82 34 -46 46 -8 C42 -4 38 -10 34 -7 C30 -3 27 -9 22 -7 C24 -40 16 -70 4 -91Z" fill="' + chG('#dcc3f7') + '" fill-opacity=".82" stroke="#7b5fa8" stroke-width="2" stroke-linejoin="round"/>' +
        chL('M14 -78 C26 -56 28 -32 32 -10 M22 -74 C32 -54 36 -32 41 -10', '#9a7cc8', 1.3, .6) + chT(chCs(27, -44, 3) + chCs(34, -24, 2.6), '#fff4c8'); }); },
    function (m) { return chV('M3 -90 C2 -84 2 -80 2 -76', CH_ARANY, 1.4) + chP(m, chCs(2, -66, 10), '#ffe06a', 2) + chF('M-2 -68 L1 -73', 1.6) + chSz(-13, -78, 5.5); }],
    elo: function () { return felho(true); } }
];

/* ═════ A RÉTEN: a 8 holmi + a virágoskert a darabos motorban (producer 12-11: „Mind A, mehet”) ═════
   • Játékonként EGY holmi épül, az 5 állomáson egy-egy darab; a kész holmi a rét aprósága, örökre marad.
   • A régi apróságok (a 12-11 előtti végigjátszásokból) megmaradnak (lakas.bogyoret.regi = ennyi volt, max 8; a lapos kosár
     nem, azt a Kosárágy váltja). A holmik számlálója: lakott − regi (H.alap getter). Cici: lakott ≥ 8 (régi + új együtt).
   • A 8 holmi után: virágoskert, játékonként egy új virágbokor 5 virágból (mindig más fajta/szín), az is marad (2A). */
/* virágágyás a rét elején, két sorban, eltolva; középről kifelé telik (a 2. sor kicsit nagyobb: közelebb van) */
var CH_VIRAG_HELY = [[590, 450], [720, 450], [460, 450], [850, 450], [330, 450], [980, 450], [200, 450], [1110, 450], [70, 450],
  [655, 500], [525, 500], [785, 500], [395, 500], [915, 500], [265, 500], [1045, 500]];
var CH_VIRAG_SZIN = ["#f2a3c0", "#9fb6f4", "#fcd24a", "#c79af0", "#f58a6a", "#8fd6c4", "#ffffff", "#f7b267"];
function chViragFej(f, s, c) {   /* 4 virágfajta: ötszirmú · tulipán · harangvirág · csillagvirág */
  if (f === 0) return chVir(0, 0, s, c);
  if (f === 1) return chForg(0, 0, 0, s, chP('k', 'M-7 0 C-9 -8 -8 -14 -6 -16 L-3 -11 L0 -17 L3 -11 L6 -16 C8 -14 9 -8 7 0 C4 3 -4 3 -7 0Z', c, 1.6) + chF('M-4 -9 C-4 -5 -3 -2 -2 -1', 1.2));
  if (f === 2) return chForg(0, 0, 0, s, chP('k', 'M0 -14 C-7 -12 -7 -4 -10 2 C-6 1 -4 4 -2.5 2 C-1 5 1 5 2.5 2 C4 4 6 1 10 2 C7 -4 7 -12 0 -14Z', c, 1.6) + chT(chEl(0, 3.5, 1.6, 2), '#ffd75a'));
  return chForg(0, 0, 0, s, chP('k', chCs(0, -6, 9), c, 1.6) + chT(chEl(0, -6, 2.4, 2.4), '#fff4c8') + chSz(8, -14, 4));
}
function chBokor(i) {
  var h = CH_VIRAG_HELY[i % CH_VIRAG_HELY.length], sk = h[1] > 480 ? 1.1 : .95, f = i % 4, c = CH_VIRAG_SZIN[(i * 3) % CH_VIRAG_SZIN.length];
  var V5 = [[-14, -30], [10, -34], [-2, -44], [22, -22], [-26, -18]];
  var d = V5.map(function (p, k) {
    return function () {
      var s = '<g transform="scale(' + sk + ')">';
      if (k === 0) s += chP('k', 'M-34 0 C-42 -6 -36 -18 -26 -16 C-26 -28 -12 -32 -4 -24 C2 -34 20 -32 22 -20 C34 -22 40 -10 32 0 C12 4 -14 4 -34 0Z', '#7fbf6a') +
        chL('M-24 -6 q5 -5 10 0 M2 -8 q5 -5 10 0 M18 -4 q4 -4 8 0', '#3f7a48', 1.5) + chF('M-30 -10 C-28 -16 -22 -18 -18 -16');
      s += chV('M' + (p[0] * .6).toFixed(1) + ' -10 Q' + (p[0] * .8).toFixed(1) + ' ' + ((p[1] - 10) / 2).toFixed(1) + ' ' + p[0] + ' ' + (p[1] + 6), '#5fa462', 1.6) +
        '<g transform="translate(' + p[0] + ',' + p[1] + ')">' + chViragFej(f, 1, c) + '</g>';
      return s + '</g>';
    };
  });
  return { nev: "virágbokor", x: h[0], y: h[1], w: 80 * sk, h: 60 * sk, all: [Math.max(120, Math.min(1080, h[0] + (h[0] < 600 ? 110 : -110))), 388], d: d, virag: true };
}
/* A RÉT RENDJE (producer 12-11: „ne legyen összedobált”) — három sáv:
   • hátul a dombon (0,88×, a távolság miatt): Cicaház (bal szél) · Halas gömb · Csillag-alagút · Függőágy Bogyó köve MÖGÖTT, középen (keretezi)
   • középen, a kő két oldalán az alvóhelyek: Kosárágy (bal) · Felhőágy (jobb); jobbra a játszósarok: Varázsfa; a ház falánál
     a Levéllépcső (az ablakpárkány felé vezet)
   • elöl a virágágyás (8 holmi után). A szénaágy (az unikornis fekhelye) a bal első sarokban marad.
   all = hol áll mellette az unikornis (az y≈388-as úton). */
var CH_HELY = [
  { x: 446, y: 398, s: 1, all: [330, 390] },     /* Kosárágy */
  { x: 910, y: 396, s: 1, all: [800, 390] },     /* Varázsfa */
  { x: 300, y: 318, s: .88, all: [410, 388] },   /* Halas gömb */
  { x: 452, y: 316, s: .88, all: [520, 388] },   /* Csillag-alagút: a gömb és a függőágy között */
  { x: 604, y: 322, s: .88, all: [720, 390] },   /* Függőágy */
  { x: 1058, y: 394, s: 1, all: [950, 390] },    /* Levéllépcső */
  { x: 104, y: 330, s: .92, all: [240, 388] },   /* Cicaház */
  { x: 772, y: 398, s: 1, all: [650, 392] }      /* Felhőágy */
];
CICA_HOLMI.forEach(function (o, i) { var h = CH_HELY[i]; o.x = h.x; o.y = h.y; o.s = h.s; o.w = Math.round(o.w * h.s); o.h = Math.round(o.h * h.s); o.all = h.all; });
var CH_TARGYAK = CICA_HOLMI.concat([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(chBokor));
/* a darabos motor formája: { nev, x, y, oy, w, h, all, kor, d[5] } — m: "korv" = halvány előkép, "lila" = lilás (hosszú úton hozta) */
CH_TARGYAK.forEach(function (o) {
  o.oy = -o.h / 2;
  o.kor = [o.x, o.y + 4, Math.round(o.w * .42)];
  var sk = o.s || 1, arnyek = '<ellipse cy="2" rx="' + Math.round(o.w * .44) + '" ry="' + Math.max(4, Math.round(o.w * .06)) + '" fill="#3c2a50" opacity=".13"/>';
  o.d = o.d.map(function (f, k) {
    return function (m) {
      var s = (k === 0 && m !== "korv" ? arnyek : '') + (sk !== 1 ? '<g transform="scale(' + sk + ')">' + f("kesz") + '</g>' : f("kesz"));   /* az első darabbal az árnyék: a holmi a fűben áll */
      return m === "korv" ? '<g opacity=".38">' + s + '</g>' : m === "lila" ? '<g filter="url(#ch-lila)">' + s + '</g>' : s;
    };
  });
  o.d.forEach(function (f) { f("kesz"); });   /* a színátmenetek most kerülnek a CH_G-be (a defs a háttérrel együtt megy ki) */
});
function chDefsJatek() {
  return '<defs>' + Object.keys(CH_G).map(function (k) { return CH_G[k]; }).join('') +
    '<filter id="ch-lila"><feColorMatrix type="matrix" values=".45 .25 .3 0 .22  .3 .4 .3 0 .16  .3 .25 .55 0 .3  0 0 0 1 0"/></filter></defs>';
}
/* a régi apróságok (12-11 előtt gyűjtve): a lapos kosár (4.) helyett a Kosárágy van */
var BG_REGI_APRO = BELSO.bogyoret.aprosagok;
var BG_REGI_ARREB = { 1: [-560, 14], 6: [88, 8], 7: [-238, 10] };   /* tálka · takaró · egérke: a holmik ne takarják */
function bgRegi() { var L = blLakas("bogyoret"); if (L.regi == null) L.regi = Math.min(L.lakott || 0, 8); return L.regi; }
(function (H) {
  var hatter = H.hatter;
  H.hatter = function (v) {
    var s = hatter(v) + chDefsJatek(), n = bgRegi();
    for (var i = 0; i < n; i++) if (i !== 4) { var e = BG_REGI_ARREB[i]; s += e ? '<g transform="translate(' + e[0] + ',' + e[1] + ')">' + BG_REGI_APRO[i].rajz() + '</g>' : BG_REGI_APRO[i].rajz(); }
    s += '<g transform="translate(230,386) scale(.78)">' + H.targyak[4].rajz("kesz") + '</g>';   /* a szénaágy: az elejétől kész fekhely (3A) */
    return s;
  };
  H.darabos = true;
  H.darabTargyak = CH_TARGYAK;
  H.fekhely = { x: 230, y: 380 };
  H.aprosagok = CH_TARGYAK.map(function (o) {
    return { nev: o.nev, x: o.x, y: o.y + o.oy, rajz: function () { return '<g transform="translate(' + o.x + ',' + o.y + ')">' + o.d.map(function (f) { return f("kesz"); }).join('') + '</g>'; } };
  });
  Object.defineProperty(H, "alap", { get: function () { return P() ? bgRegi() : 0; }, set: function () {}, configurable: true });   /* blSzobak 0-t írna */
})(BELSO.bogyoret);
