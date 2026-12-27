/* ============ 6j5a9) 🖼️ A KÉPCSARNOK TÁRGYAI ÉS FALA (1. kód-kör, 2026-12-27) ============
   Forrás: terv/utca-rajzok/kastely-kep-targyak.js (rajzterv ✅), VÁLTOZATLAN formákkal, zárt névtérben. Egy tárgy: { d: [5 darab], z, elol, reteg: [[melyik darab, rajz], …] }
   (egy darab több rétegben is állhat: a festmény kerete a család előtt és a háttér mögötte ugyanaz a darab). Kész: 1–4. tárgy; az 5–8. a 2. kód-körben jön.
   A FAL egyszer rajzolódik ki, utána kép (fal()): ha minden mozdulatnál a selymet és a parkettát is újra kellene rajzolni, a széles terem akadozna. */
var KPC_TARGYAK = (function (E, D, C) {
var G = E.G, K = E.K, P = E.P, L = E.L, F = E.F, T = E.T, El = E.El, Sz = E.Sz, Fo = E.Fo, R = E.R, vel = E.vel, mix = E.mix, ARANY = E.ARANY, FA = E.FA;
var szalag = D.szalag, damaszt = D.damaszt, felho = D.felho, pilaszter = D.pilaszter, GR = C.GR, KK = C.KK, alak = C.alak, ablak = C.ablak, lambi = C.lambi, parketta = C.parketta, selyemfal = C.selyemfal;
var FA2 = '#a8643f', BARS = '#dd7f9c', EST = '#8f7fd0';
function rr(x, y, w, h, r) { return 'M' + (x + r) + ' ' + y + ' H' + (x + w - r) + ' Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + r) + ' V' + (y + h - r) + ' Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w - r) + ' ' + (y + h) + ' H' + (x + r) + ' Q' + x + ' ' + (y + h) + ' ' + x + ' ' + (y + h - r) + ' V' + (y + r) + ' Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'Z'; }
function arny(rx, x) { return '<ellipse cx="' + (x || 0) + '" cy="3" rx="' + rx + '" ry="11" fill="#4a2f4a" opacity=".18"/>'; }
function gomb(x, y, r, c) { return P(El(x, y, r, r), c || ARANY, 1.6) + T(El(x - r * .32, y - r * .36, r * .28, r * .26), '#ffffff', .9); }
/* a gyerek saját unikornisa a festőállvány vásznán */
function uni(x, y, s) { return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' + unikornisSVG('kpc-vaszon', LENYEK[mentes.leny], .74, mentes.profilok[mentes.leny].oltozet) + '</g>'; }
function csillag(x, y, r, c, w) { var d = '', i, a, q; for (i = 0; i < 10; i++) { a = i * Math.PI / 5; q = i % 2 ? r * .5 : r; d += (i ? ' L' : 'M') + R(x + q * Math.sin(a)) + ' ' + R(y - q * Math.cos(a)); } return P(d + 'Z', c || ARANY, w || 1.6); }
function lepke(x, y, s, c) { return Fo(x, y, 0, s, '<g class="kpc-szarny">' + P('M0 0 C-6 -16 -22 -14 -18 -2 C-22 8 -8 12 0 2Z M0 0 C6 -16 22 -14 18 -2 C22 8 8 12 0 2Z', c, 1.5) + '</g>' + L('M0 -5 V8', '#5a3a4a', 2.4, 1)); }
function vago(id, d) { GR[id] = '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath>'; return ''; }
function drap(a, b, y, c) { var m = (a + b) / 2, k = (b - a) / 154.6; return P('M' + a + ' ' + y + ' H' + b + ' C' + (b - 18 * k) + ' ' + (y + 40) + ' ' + (m + 40 * k) + ' ' + (y + 52) + ' ' + m + ' ' + (y + 52) + ' C' + (m - 40 * k) + ' ' + (y + 52) + ' ' + (a + 18 * k) + ' ' + (y + 40) + ' ' + a + ' ' + y + 'Z', c, 2) + L('M' + (a + 24 * k) + ' ' + (y + 2) + ' C' + (a + 46 * k) + ' ' + (y + 32) + ' ' + (m + 20 * k) + ' ' + (y + 40) + ' ' + (b - 30 * k) + ' ' + (y + 18), K(c), 1.5, .4) + L('M' + (a + 10 * k) + ' ' + (y + 22) + ' C' + (a + 30 * k) + ' ' + (y + 48) + ' ' + (m - 40 * k) + ' ' + (y + 54) + ' ' + m + ' ' + (y + 54) + ' C' + (m + 40 * k) + ' ' + (y + 54) + ' ' + (b - 30 * k) + ' ' + (y + 48) + ' ' + (b - 10 * k) + ' ' + (y + 22), ARANY, 4, 1); }

var KT = [null,
/* 1 */ { r: function () {
  var w = 184, h = 118, k = function (e) { return 'M' + (-w - e) + ' ' + (-h - e) + ' H' + (w + e) + ' V' + (h + e) + ' H' + (-w - e) + 'Z'; }, b = function (x) { return '<g clip-path="url(#ta-kpc-ktFest)">' + x + '</g>'; }, fk, hv;
  hv = vago('ta-kpc-ktFest', k(0)) + '<path d="M' + (-w - 20) + ' ' + (h + 34) + ' H' + (w + 40) + ' V' + (-h + 10) + ' H' + (w + 20) + ' V' + (h + 20) + ' H' + (-w - 20) + 'Z" fill="#3a2a3a" opacity=".16"/>' + b('<rect x="-184" y="-118" width="368" height="236" fill="url(#ta-kpc-kkVaszon)"/><circle cy="-20" r="166" fill="url(#ta-zt-feny)" opacity=".7"/>' + P('M-194 -128 H-92 C-100 -58 -144 -8 -194 12Z', '#8f6fb8', 2) + L('M-124 -118 C-134 -68 -160 -34 -190 -18', K('#8f6fb8'), 1.6, .4));
  fk = P(k(30) + k(0), ARANY, 2.5) + P(k(22) + k(15), mix(ARANY, '#8a4a1a', .22), 1.4) + F('M-210 142 V-144 H208', 2.4);
  [[-199, -133, 0], [199, -133, 90], [199, 133, 180], [-199, 133, 270]].forEach(function (q) { fk += Fo(q[0], q[1], q[2], .92, P(szalag([-6, -8, 26, -30, 62, -26, 50, -8], 7, 2.2), ARANY, 1.8) + P(szalag([-8, -6, -30, 26, -26, 62, -8, 50], 7, 2.2), ARANY, 1.8) + P(El(48, -9, 5, 5) + El(-9, 48, 5, 5), ARANY, 1.6) + P('M-22 -22 C-6 -26 10 -18 16 -4 C6 -6 0 -2 4 6 C-2 2 -6 6 -4 16 C-18 10 -26 -6 -22 -22Z', mix(ARANY, '#ffffff', .15), 2) + L('M-17 -17 L-2 -2', K(ARANY), 1.3, .55)); });
  fk += Fo(0, -144, 0, 1.25, P('M-46 8 C-34 -4 -24 4 -18 -6 C-10 -20 10 -20 18 -6 C24 4 34 -4 46 8 C30 14 -30 14 -46 8Z', ARANY, 1.9) + gomb(0, -2, 7, '#e4636a') + F('M-34 5 C-26 1 -20 3 -14 -4', 1.8));
  function lampa(x) { return Fo(x, -150, 0, 1, P(szalag([0, 0, 0, -22, 16, -26, 16, -8], 3.4, 2.4), ARANY, 1.5) + P('M2 -8 H30 L36 10 H-4Z', '#fff1c4', 1.8, '#a5762a') + '<path class="zt-lukt" d="M-6 12 H38 L78 150 H-46Z" fill="url(#ta-kpc-ktKup)"/>'); }
  return [[1, hv], [2, b(alak('kiraly', -58, -28, .9, 1) + alak('kiralyno', 62, -18, .88, 2))], [3, b(alak('vince', -146, 54, .74, .5) + alak('hanna', 154, 34, .8, 1.5))], [4, b(alak('roza', 2, 82, .68, 2.4))], [1, fk], [5, lampa(-116) + lampa(84) + Sz(-196, -132, 10, 0) + Sz(198, 124, 9, 1.1) + Sz(190, -140, 7, 1.8)]]; } },
/* 2 */ { r: function () {
  var c = FA, all, i, fest = '';
  all = arny(104) + P('M-5 -300 L30 -8 H40 L6 -300Z', mix(c, '#4a2a3a', .25), 1.8) + P('M-8 -336 L-88 0 H-74 L4 -336Z', c, 2.1) + P('M8 -336 L88 0 H74 L-4 -336Z', c, 2.1) + P(rr(-12, -350, 24, 26, 6), c, 2) + gomb(0, -337, 4.5) + F('M-10 -322 L-78 -36', 2, .6) + P(rr(-92, -128, 184, 14, 4), mix(c, '#ffffff', .15), 2) + F('M-84 -124 H70', 2, .7);
  ['#f190ae', '#74a7e6', '#ffcf45', '#7fc9a8', '#b99be6'].forEach(function (q, k) { var a = -.4 + k * .62; fest += P(El(R(-6 + 21 * Math.cos(a + 2.6)), R(-3 + 12 * Math.sin(a + 2.6)), 6, 4.4), q, 1.1); });
  for (i = 0; i < 3; i++) fest += Fo(-20 + i * 11 + 34, -74, -16 + i * 15, 1, P('M-2.4 0 L-1.6 -44 H1.6 L2.4 0Z', ['#e0a86a', '#c98a58', '#dcb07c'][i], 1.4) + P('M-3 -44 H3 V-52 H-3Z', '#cfd3e0', 1.2) + P('M-4 -52 C-6 -60 -2 -66 1 -70 C5 -64 6 -58 4 -52Z', ['#f190ae', '#74a7e6', '#ffcf45'][i], 1.4));
  return [[1, all], [2, P(rr(-84, -302, 168, 174, 5), '#f1e2cc', 2.3) + '<path d="' + rr(-77, -295, 154, 160, 2) + '" fill="#fffdf6"/>' + F('M-72 -146 V-288 H60', 2.4, .9)], [5, vago('ta-kpc-ktVa', rr(-77, -295, 154, 160, 2)) + '<g clip-path="url(#ta-kpc-ktVa)"><rect x="-77" y="-295" width="154" height="160" fill="url(#ta-kpc-kkEg)"/>' + felho(-34, -262, .42, .95) + felho(44, -276, .32, .9) + '<path d="M-80 -178 C-40 -200 10 -166 80 -192 V-130 H-80Z" fill="url(#ta-kpc-kzRet2)"/>' + uni(0, -146, .82) + '</g>' + Sz(70, -290, 9, 0) + Sz(-72, -146, 7, 1)],
    [3, '<g transform="translate(96,-2)">' + P('M-24 -40 L-31 0 H-23 L-15 -40Z M24 -40 L31 0 H23 L15 -40Z', FA2, 1.8) + P(El(0, -42, 38, 11), mix(FA2, '#ffffff', .15), 2) + F('M-28 -45 C-14 -50 8 -51 22 -48', 2, .6) + Fo(-8, -52, -6, .9, P('M-34 -4 C-36 -20 -8 -28 14 -22 C36 -16 38 4 20 10 C12 12 12 4 4 6 C-2 8 0 14 -10 13 C-24 12 -33 6 -34 -4Z M14 -2 C18 -2 20 -6 16 -8 C11 -9 9 -3 14 -2Z', '#eec28e', 2)) + '</g>'],
    [4, '<g transform="translate(88,-52)">' + fest.replace(/<g transform="translate\((\d+),-74\)/g, '<g transform="translate($1,-30)') + P('M12 -34 H42 L38 -2 C34 2 20 2 16 -2Z', '#8fc4e8', 1.9) + F('M18 -28 L20 -8', 2.2, .8) + '</g>']]; } },
/* 3 */ { r: function () {
  var c = FA2, i, sz = '';
  for (i = 0; i < 12; i++) sz += '<g transform="rotate(' + i * 30 + ')">' + (i % 3 ? T(El(0, -31, 1.7, 1.7), '#6a4a86') : P('M0 -37 L4 -31 L0 -25 L-4 -31Z', ARANY, 1)) + '</g>';
  return [[1, arny(66) + P('M-56 0 C-58 -10 -50 -14 -50 -24 V-60 C-50 -68 50 -68 50 -60 V-24 C50 -14 58 -10 56 0 C46 4 40 -2 34 -8 H-34 C-40 -2 -46 4 -56 0Z', c, 2.3) + P('M-34 -52 H34 V-20 H-34Z', mix(c, '#ffffff', .2), 1.7) + damaszt(0, -36, .42, ARANY, .9) + F('M-46 -58 C-30 -63 0 -64 20 -63', 2.2, .6)],
    [2, P('M-38 -64 V-262 H38 V-64Z', c, 2.3) + P('M-26 -76 V-244 C-26 -254 26 -254 26 -244 V-76Z', '#4d3a5e', 1.9) + P('M-44 -260 H44 V-272 H-44Z M-44 -72 H44 V-60 H-44Z', ARANY, 1.7) + F('M-33 -74 V-254', 2.2, .55)],
    [4, '<g transform="translate(0,-240)">' + [-13, 13].map(function (x, k) { return L('M' + x + ' 0 V' + (52 + k * 22), ARANY, 1.8, 1) + P(rr(x - 5, 52 + k * 22, 10, 32, 4), ARANY, 1.5) + F('M' + (x - 2) + ' ' + (57 + k * 22) + ' v20', 1.6); }).join('') + '<g class="kpc-inga">' + P('M-2 0 H2 V112 H-2Z', ARANY, 1.3) + P(El(0, 122, 15, 15), ARANY, 1.9) + T(El(-4, 117, 5, 4.4), '#ffffff', .7) + '</g></g>'],
    [2, T('M-26 -76 V-244 C-26 -254 -8 -252 -2 -252 L-20 -76Z', '#ffffff', .2) + gomb(31, -160, 3.4)],
    [3, P('M-52 -272 V-362 C-52 -372 52 -372 52 -362 V-272Z', c, 2.3) + F('M-46 -278 V-356', 2.4, .6) + P(El(0, -318, 44, 44), ARANY, 2.1) + '<circle cy="-318" r="37" fill="' + G('#fffaf0') + '" stroke="' + K(ARANY) + '" stroke-width="1.4"/><g transform="translate(0,-318)">' + sz + '</g>'],
    [5, P('M-60 -362 C-52 -368 -34 -372 -26 -392 C-18 -410 18 -410 26 -392 C34 -372 52 -368 60 -362 C62 -354 -62 -354 -60 -362Z', mix(c, '#ffffff', .1), 2.3) + F('M-46 -366 C-30 -372 -24 -386 -18 -394', 2.4, .6) + P('M-13 -366 V-384 C-13 -394 13 -394 13 -384 V-366Z', '#4d3a5e', 1.7) + '<g class="kpc-kandikal">' + P('M-9 -368 C-12 -380 -2 -388 5 -383 C10 -382 11 -378 15 -377 C11 -374 11 -368 8 -366 C3 -363 -6 -363 -9 -368Z', '#ffcf45', 1.6) + P('M10 -379 L20 -376 L10 -373Z', '#f0893c', 1.2) + T(El(4, -378, 1.8, 2), '#3b2a56') + '</g>' + csillag(0, -412, 10) + '<g transform="translate(0,-318)"><g class="kpc-kormut">' + P('M-1.8 5 L-1 -29 H1 L1.8 5Z', '#5a3a7a', 1) + '</g><g class="kpc-kormut2">' + P('M-2.4 4 L-1.6 -19 H1.6 L2.4 4Z', '#5a3a7a', 1) + '</g>' + gomb(0, 0, 3.6) + '</g>' + Sz(-52, -396, 8, .3) + Sz(50, -404, 7, 1.4)]]; } },
/* 4 */ { r: function () {
  var c = FA2, i, ck = '', y = -190;
  function kep(p, v) { return p.map(function (q, k) { return (k && !q[2] ? L('M' + p[k - 1][0] + ' ' + p[k - 1][1] + ' L' + q[0] + ' ' + q[1], '#fff1c0', 1.5, .8) : '') + '<g transform="translate(' + q[0] + ',' + q[1] + ')"><circle class="' + (v || '') + '" r="' + (3.2 + k % 2) + '" fill="#fff3b0"/></g>'; }).join(''); }
  /* unikornis, sárkány, korona csillagképe; a sor kétszer egymás után, így a forgás folytonos */
  for (i = 0; i < 2; i++) ck += '<g transform="translate(' + i * 200 + ',0)">' + kep([[-56, 26], [-52, 2], [-28, -4], [-10, -26], [2, -44], [-10, -26, 1], [6, -18], [-28, -4, 1], [-20, 26]]) + kep([[54, 34], [70, 14], [96, 22], [112, 2], [132, 10]]) + kep([[36, -46], [42, -30], [58, -30], [66, -48], [52, -40], [36, -46]]) + '</g>';
  return [[1, arny(82) + [-1, 1].map(function (e) { return P('M' + e * 74 + ' 0 C' + e * 66 + ' -20 ' + e * 82 + ' -34 ' + e * 70 + ' -54 C' + e * 62 + ' -72 ' + e * 82 + ' -92 ' + e * 78 + ' -120 C' + e * 76 + ' -150 ' + e * 88 + ' -170 ' + e * 92 + ' -190 L' + e * 104 + ' -188 C' + e * 100 + ' -160 ' + e * 92 + ' -140 ' + e * 94 + ' -116 C' + e * 98 + ' -90 ' + e * 80 + ' -72 ' + e * 88 + ' -52 C' + e * 96 + ' -34 ' + e * 82 + ' -20 ' + e * 88 + ' 0Z', c, 2.1) + gomb(e * 81, -4, 7); }).join('') + P('M-80 -60 C-40 -44 40 -44 80 -60 L78 -48 C40 -32 -40 -32 -78 -48Z', c, 2) + P('M-12 -50 H12 L8 -22 H-8Z', c, 1.8) + gomb(0, -20, 8)],
    [2, P('M-106 ' + y + ' C-106 ' + (y - 32) + ' 106 ' + (y - 32) + ' 106 ' + y + ' H94 C90 ' + (y - 20) + ' -90 ' + (y - 20) + ' -94 ' + y + 'Z', mix(c, '#4a2a3a', .2), 2)],
    [3, P(El(0, y, 82, 82), '#5b6cc4', 2.4) + '<circle cy="' + y + '" r="80" fill="url(#ta-kpc-ktGomb)"/>' ],
    [4, vago('ta-kpc-ktGo', El(0, y, 80, 80)) + '<g clip-path="url(#ta-kpc-ktGo)"><g transform="translate(-60,' + y + ')"><g class="kpc-gorog">' + ck + '</g></g></g>'],
    [3, F('M-64 ' + (y - 26) + ' C-56 ' + (y - 48) + ' -40 ' + (y - 62) + ' -22 ' + (y - 68), 5, .6)],
    [2, P('M-106 ' + y + ' C-104 ' + (y + 34) + ' 104 ' + (y + 34) + ' 106 ' + y + ' V' + (y + 12) + ' C104 ' + (y + 48) + ' -104 ' + (y + 48) + ' -106 ' + (y + 12) + 'Z', c, 2.2) + F('M-96 ' + (y + 12) + ' C-70 ' + (y + 28) + ' -30 ' + (y + 33) + ' 10 ' + (y + 32), 2.4, .6) + gomb(0, y + 34, 5)],
    [5, P('M0 ' + (y - 96) + ' C56 ' + (y - 96) + ' 98 ' + (y - 50) + ' 98 ' + y + ' H88 C88 ' + (y - 46) + ' 50 ' + (y - 86) + ' 0 ' + (y - 86) + ' C-50 ' + (y - 86) + ' -88 ' + (y - 46) + ' -88 ' + y + ' H-98 C-98 ' + (y - 50) + ' -56 ' + (y - 96) + ' 0 ' + (y - 96) + 'Z', ARANY, 1.9) + F('M-90 ' + (y - 20) + ' C-84 ' + (y - 58) + ' -50 ' + (y - 88) + ' -10 ' + (y - 92), 2) + P('M-5 ' + (y - 96) + ' L0 ' + (y - 116) + ' L5 ' + (y - 96) + 'Z', ARANY, 1.5) + csillag(0, y - 122, 11) + '<circle class="zt-lukt" cy="' + y + '" r="120" fill="url(#ta-zt-feny)" opacity=".2"/>' + Sz(-60, y - 90, 9, 0) + Sz(74, y - 74, 8, 1) + Sz(-24, y + 30, 7, 1.7) + Sz(36, y - 20, 8, .5)]]; } }
];
/* helyük a 2400 × 720-as teremben: [x, y, méret] */
var HELYE = { 1: [1200, 326, 1], 2: [686, 652, .94], 3: [918, 612, .94], 4: [1700, 652, .98], 5: [1200, 676, .9], 6: [232, 664, .98], 7: [1490, 640, .84], 8: [2180, 604, 1] };
function targy(k) {
  var r = KT[k].r(), d = ['', '', '', '', ''];
  r.forEach(function (q) { d[q[0] - 1] += q[1]; });
  return { d: d, z: [0, 1, 2, 3, 4], elol: '', reteg: r };
}

/* ═════ a fal ═════ */
function eg() { return '<rect x="-600" width="3600" height="120" fill="url(#ta-kpc-kkEg)"/><g class="zt-uszik">' + [[210, 64, 1], [620, 40, .85], [1040, 74, 1.1], [1500, 56, 1], [1880, 40, .85], [2230, 70, 1]].map(function (q) { return felho(q[0], q[1], q[2], .92); }).join('') + '</g>'; }
var MELY = 1000, SZEL = 600;   /* a fal képe eddig tart lefelé, és ennyivel lóg túl két oldalt */
function falRajz() {
  GR.padvege = '<linearGradient id="ta-kpc-padvege" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfa27a" stop-opacity="0"/><stop offset="1" stop-color="#cfa27a"/></linearGradient>';
  GR.falvag = '<clipPath id="ta-kpc-falvag"><path d="M-10 120 H2410 V720 H-10Z"/></clipPath>';
  var W = 2400, H = 720, al = 592, pk = 120, la = 500, s = '<g clip-path="url(#ta-kpc-falvag)">' + selyemfal(W, la + 10) + '</g>', i;
  for (i = -18; i <= 18; i++) { var x0 = 1200 + i * 78, x1 = 1200 + i * 54; s += '<path d="M' + (x0 - 4.5) + ' ' + pk + ' L' + (x1 - 2) + ' 0 H' + (x1 + 2) + ' L' + (x0 + 4.5) + ' ' + pk + 'Z" fill="' + G(ARANY) + '" stroke="' + K(ARANY) + '" stroke-width="1.2"/>' + (i % 2 ? T('M' + (x0 + 16) + ' ' + (pk - 6) + ' L' + (x1 + 12) + ' 0 H' + (x1 + 24) + ' L' + (x0 + 38) + ' ' + (pk - 6) + 'Z', '#ffffff', .3) : ''); }
  s += P('M-10 50 H2410 V56 H-10Z', ARANY, 1.2) + ablak(620, 208, 470, 84, 0) + ablak(1760, 208, 470, 84, 1);
  s += '<rect x="836" y="' + pk + '" width="728" height="' + (la - pk) + '" fill="url(#ta-kpc-kkMezo)"/>';
  for (i = 0; i < 45; i++) { var o = Math.floor(i / 9); if (o % 2 && i % 9 === 8) continue; s += Fo(R(876 + (i % 9) * 81 + (o % 2) * 40), 200 + o * 66, 0, .8, damaszt(0, 0, 1, '#d9a878', .26)); }
  s += '<ellipse cx="1200" cy="330" rx="300" ry="180" fill="url(#ta-kpc-kbSelyemF)" opacity=".8"/>' + lambi(W, la, al);
  for (i = 0; i < 5; i++) s += drap(838 + i * 144.8, 838 + (i + 1) * 144.8, pk + 26, '#9a7fcf');
  s += P('M-10 ' + pk + ' H2410 V' + (pk + 26) + ' H-10Z', '#fffaf0', 2, '#8a6a52') + P('M-10 ' + (pk - 8) + ' H2410 V' + (pk + 4) + ' H-10Z', ARANY, 1.8) + F('M0 ' + (pk - 5) + ' H2400', 2);
  for (i = 0; i < 80; i++) s += Fo(i * 30 + 15, pk + 15, 0, .62, P('M0 -9 C8 -8 11 2 0 10 C-11 2 -8 -8 0 -9Z', ARANY, 1.4));
  s += '<g transform="translate(0,0)">' + parketta(W, al, MELY, W / 2, H) + '</g><rect y="' + (MELY - 160) + '" width="' + W + '" height="160" fill="url(#ta-kpc-padvege)"/>' + P('M-10 -5 H2410 V4 H-10Z', ARANY, 1.4);   /* fent a tető gerince, lent a padló kifutása */
  s += T('M550 484 H690 L900 720 H650Z', 'url(#ta-kpc-kkNap)', .7) + T('M1830 484 H1690 L1500 720 H1750Z', 'url(#ta-kpc-kkNap)', .5);
  [14, 442, 820, 1580, 1960, 2386].forEach(function (x) { s += pilaszter(x, pk + 30, al, 22); });
  return s;
}
var KEP = '', keszul = false;   /* KEP: a fal képként (data:), ha már elkészült */
function kepul(rajz) {
  if (keszul) return; keszul = true;
  try {
    var u = URL.createObjectURL(new Blob(['<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="' + (MELY + 6) + '" viewBox="0 -6 2400 ' + (MELY + 6) + '">' + ZT_RAJZ.defs() + KPC_RAJZ.defs() + rajz + '</svg>'], { type: 'image/svg+xml' })), k = new Image();
    k.onload = function () {
      try { var c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 2400 + 2 * SZEL; c.height = MELY + 6;
        g.setTransform(-1, 0, 0, 1, SZEL, 0); g.drawImage(k, 0, 0); g.setTransform(-1, 0, 0, 1, SZEL + 4800, 0); g.drawImage(k, 0, 0); g.setTransform(1, 0, 0, 1, SZEL, 0); g.drawImage(k, 0, 0); KEP = c.toDataURL('image/webp', .92); csere(); }
      catch (e) { elnyelt('kastely:fal', e); }   /* marad a rajzolt fal: szép, csak lassabb */
      URL.revokeObjectURL(u);
    };
    k.onerror = function () { URL.revokeObjectURL(u); elnyelt('kastely:fal', new Error('a képcsarnok fala nem lett kép')); };
    k.src = u;
  } catch (e) { elnyelt('kastely:fal', e); }
}
function image() { return '<image x="' + -SZEL + '" y="-6" width="' + (2400 + 2 * SZEL) + '" height="' + (MELY + 6) + '" href="' + KEP + '"/>'; }
function csere() { [].forEach.call(document.querySelectorAll('.kpc-fal'), function (g) { g.innerHTML = image(); }); }   /* a már kint lévő terem fala is képre vált */
function fal() { if (KEP) return '<g class="kpc-fal">' + image() + '</g>'; var r = falRajz(); setTimeout(function () { kepul(r); }, 0); return '<g class="kpc-fal">' + r + '</g>'; }
/* a terem a képen túl is folytatódik (egész terem nézet, széles képernyő, álló telefon): a fal képe két oldalt tükörben, lent a parkettával tart 1000-ig; azon túl sima színek */
var KIFUT = [[-3000, 122, '#9fd0f2'], [120, 512, '#d3e6d6'], [500, 594, '#d9a878'], [592, 4000, '#cfa27a']].map(function (q) { return '<rect x="-1500" y="' + q[0] + '" width="5400" height="' + (q[1] - q[0]) + '" fill="' + q[2] + '"/>'; }).join('');
function terem() { return { hatul: KIFUT + eg() + fal(), elol: '<g transform="translate(460,300)"><g class="kpc-repul">' + lepke(0, 0, 1, '#ffd27a') + '</g></g>' }; }
return { targy: targy, terem: terem, HELYE: HELYE };
})(ZT_RAJZ.eszkoz, KASTELY_DISZ, KPC_RAJZ.eszkoz);
