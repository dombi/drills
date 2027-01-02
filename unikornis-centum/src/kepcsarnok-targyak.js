/* ============ 6j5a9) 🖼️ A KÉPCSARNOK TÁRGYAI ÉS FALA (1–3. kód-kör, 2026-12-28) ============
   Forrás: terv/utca-rajzok/kastely-kep-targyak.js (rajzterv ✅), VÁLTOZATLAN formákkal, zárt névtérben. Egy tárgy: { d: [5 darab], z, elol, reteg: [[melyik darab, rajz], …] }
   (egy darab több rétegben is állhat: a festmény kerete a család előtt és a háttér mögötte ugyanaz a darab). r(kesz): kesz = az 5. darab is a helyén van (a hintaló és a
   vonat ekkor indul el, az ajtó ekkor nyílik ki). { kezben: rajz } a sor végén: így látszik az 5. darab, amíg a gyerek a helyére nem teszi. Az esti díszterem tárgyai: kepcsarnok-este.js.
   A FAL egyszer rajzolódik ki, utána kép (falKep): ha minden mozdulatnál a selymet és a parkettát is újra kellene rajzolni, a széles terem akadozna. */
var KPC_TARGYAK = (function (E, D, C) {
var G = E.G, K = E.K, P = E.P, L = E.L, F = E.F, T = E.T, El = E.El, Sz = E.Sz, Fo = E.Fo, R = E.R, vel = E.vel, mix = E.mix, ARANY = E.ARANY, FA = E.FA;
var szalag = D.szalag, damaszt = D.damaszt, felho = D.felho, pilaszter = D.pilaszter, iv = D.iv, bezP = D.bezP, lampion = D.lampion, fuzer = D.fuzer, rozsa = D.rozsa, tincs = E.tincs,
    GR = C.GR, KK = C.KK, ket = C.ket, Bo = C.Bo, masni = C.masni, korona = C.korona, torta = C.torta, alak = C.alak, ablak = C.ablak, lambi = C.lambi, parketta = C.parketta, selyemfal = C.selyemfal;
var FA2 = '#a8643f', BARS = '#dd7f9c', EST = '#8f7fd0';
function rr(x, y, w, h, r) { return 'M' + (x + r) + ' ' + y + ' H' + (x + w - r) + ' Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + r) + ' V' + (y + h - r) + ' Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w - r) + ' ' + (y + h) + ' H' + (x + r) + ' Q' + x + ' ' + (y + h) + ' ' + x + ' ' + (y + h - r) + ' V' + (y + r) + ' Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'Z'; }
function arny(rx, x) { return '<ellipse cx="' + (x || 0) + '" cy="3" rx="' + rx + '" ry="11" fill="#4a2f4a" opacity=".18"/>'; }
function gomb(x, y, r, c) { return P(El(x, y, r, r), c || ARANY, 1.6) + T(El(x - r * .32, y - r * .36, r * .28, r * .26), '#ffffff', .9); }
/* a gyerek saját unikornisa a festőállvány vásznán */
function uni(x, y, s) { return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' + unikornisSVG('kpc-vaszon', LENYEK[mentes.leny], .74, mentes.profilok[mentes.leny].oltozet) + '</g>'; }
function csillag(x, y, r, c, w) { var d = '', i, a, q; for (i = 0; i < 10; i++) { a = i * Math.PI / 5; q = i % 2 ? r * .5 : r; d += (i ? ' L' : 'M') + R(x + q * Math.sin(a)) + ' ' + R(y - q * Math.cos(a)); } return P(d + 'Z', c || ARANY, w || 1.6); }
function lepke(x, y, s, c) { return Fo(x, y, 0, s, '<g class="kpc-szarny">' + P('M0 0 C-6 -16 -22 -14 -18 -2 C-22 8 -8 12 0 2Z M0 0 C6 -16 22 -14 18 -2 C22 8 8 12 0 2Z', c, 1.5) + '</g>' + L('M0 -5 V8', '#5a3a4a', 2.4, 1)); }
/* játékló oldalról, jobbra néz; (0,0) a hasa alatt a földön */
function lo(c, sor, nyereg) {
  return P('M-62 -58 C-66 -50 -70 -40 -72 -26 L-56 -22 C-50 -36 -38 -50 -32 -60Z M36 -62 C48 -56 62 -44 72 -26 L56 -20 C48 -36 38 -48 26 -58Z', mix(c, '#5a3a5a', .2), 2) + tincs(-62, -92, -96, -44, 11, sor) + tincs(-62, -88, -84, -34, 8, sor) +
    P('M-62 -78 C-66 -104 -40 -112 -14 -106 C4 -104 16 -110 24 -126 C30 -144 44 -158 62 -158 L66 -171 L75 -156 C86 -150 95 -136 105 -126 C109 -117 100 -107 90 -110 C80 -111 72 -114 64 -114 C61 -100 58 -88 52 -76 C48 -62 52 -40 58 -20 L42 -16 C36 -34 30 -50 24 -60 C6 -53 -14 -53 -30 -60 C-38 -46 -44 -30 -46 -16 L-62 -20 C-62 -42 -62 -58 -62 -78Z', c, 2.4) +
    T('M-60 -66 C-30 -52 20 -52 50 -72 C48 -62 50 -48 54 -32 L42 -30 C36 -42 30 -52 24 -60 C6 -53 -14 -53 -30 -60 C-38 -46 -42 -36 -44 -26 L-60 -30Z', '#4a2f5a', .14) + F('M-54 -86 C-50 -98 -34 -101 -18 -98 M36 -140 C42 -148 50 -151 58 -151', 2.8, .7) +
    tincs(56, -160, 18, -122, 9, sor) + tincs(48, -152, 8, -108, 9, sor) + tincs(38, -142, 6, -96, 8, sor) + tincs(66, -160, 82, -138, 5, sor) +
    T(El(79, -138, 3.6, 4.6), '#3b2a56') + T(El(78, -140, 1.5, 1.7), '#ffffff') + L('M97 -114 C93 -112 89 -112 86 -114', '#7a4a4a', 1.8, .9) + T(El(82, -124, 5, 3), '#f58a8f', .55) +
    (nyereg ? P('M-34 -108 C-22 -98 0 -98 14 -110 C18 -92 14 -78 4 -72 C-8 -68 -20 -70 -28 -76 C-36 -86 -38 -98 -34 -108Z', nyereg, 2) + L('M-28 -84 C-16 -76 0 -76 10 -86', ARANY, 2.6, 1) + F('M-28 -100 C-20 -94 -10 -92 -2 -93', 2, .7) + L('M62 -154 C66 -138 72 -124 80 -112 M70 -132 C80 -134 90 -132 98 -126', '#c9566a', 3, .95) : '');
}
function hang(x, y, k, c) { return '<g transform="translate(' + x + ',' + y + ')"><g class="bt-hangj" style="animation-delay:-' + k + 's">' + P('M-9 8 C-9 2 1 0 3 5 V-16 L17 -20 V2 C17 9 7 11 6 5 C6 1 11 -1 14 0 V-12 L6 -10 V9 C5 15 -8 15 -9 8Z', c, 1.4) + '</g></g>'; }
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
    [5, P('M0 ' + (y - 96) + ' C56 ' + (y - 96) + ' 98 ' + (y - 50) + ' 98 ' + y + ' H88 C88 ' + (y - 46) + ' 50 ' + (y - 86) + ' 0 ' + (y - 86) + ' C-50 ' + (y - 86) + ' -88 ' + (y - 46) + ' -88 ' + y + ' H-98 C-98 ' + (y - 50) + ' -56 ' + (y - 96) + ' 0 ' + (y - 96) + 'Z', ARANY, 1.9) + F('M-90 ' + (y - 20) + ' C-84 ' + (y - 58) + ' -50 ' + (y - 88) + ' -10 ' + (y - 92), 2) + P('M-5 ' + (y - 96) + ' L0 ' + (y - 116) + ' L5 ' + (y - 96) + 'Z', ARANY, 1.5) + csillag(0, y - 122, 11) + '<circle class="zt-lukt" cy="' + y + '" r="120" fill="url(#ta-zt-feny)" opacity=".2"/>' + Sz(-60, y - 90, 9, 0) + Sz(74, y - 74, 8, 1) + Sz(-24, y + 30, 7, 1.7) + Sz(36, y - 20, 8, .5)]]; } },
/* 5 */ { r: function (kesz) {
  var c = BARS, i, gm = '';
  for (i = 0; i < 9; i++) { var gx = -112 + (i % 5) * 56 + (i > 4 ? 28 : 0), gy = i > 4 ? -138 : -170; gm += L('M' + gx + ' ' + gy + ' L' + (gx - 27) + ' ' + (gy + 30) + ' M' + gx + ' ' + gy + ' L' + (gx + 27) + ' ' + (gy + 30), K(c), 1.4, .28) + gomb(gx, gy, 4.4); }
  var zsamoly = '<g transform="translate(0,2)">' + P('M-38 -22 L-44 -2 H-34 L-28 -22Z M38 -22 L44 -2 H34 L28 -22Z', ARANY, 1.6) + P('M-52 -24 C-56 -48 -40 -52 0 -52 C40 -52 56 -48 52 -24 C30 -18 -30 -18 -52 -24Z', mix(c, '#ffffff', .25), 2.2) + P('M-53 -28 C-30 -20 30 -20 53 -28 L52 -20 C30 -12 -30 -12 -52 -20Z', ARANY, 1.6) + F('M-42 -40 C-30 -46 -10 -47 10 -46', 2.6, .7) + '</g><g class="kpc-lebeg">' + lepke(4, -62, 1.05, '#ffd27a') + '</g>';
  return [[1, arny(196) + [-150, -52, 52, 150].map(function (x) { var e = x < 0 ? -1 : 1; return P('M' + (x - 10) + ' -44 H' + (x + 10) + ' C' + (x + 12) + ' -28 ' + (x + e * 12) + ' -16 ' + (x + e * 14) + ' -4 C' + (x + e * 14) + ' 4 ' + (x + e * 2) + ' 4 ' + (x + e * 3) + ' -4 C' + (x + 2) + ' -18 ' + (x - 10) + ' -28 ' + (x - 10) + ' -44Z', ARANY, 1.8); }).join('') + P('M-172 -58 H172 C174 -44 160 -38 140 -40 C90 -44 50 -32 0 -32 C-50 -32 -90 -44 -140 -40 C-160 -38 -174 -44 -172 -58Z', ARANY, 2) + gomb(0, -46, 7, '#e4636a') + F('M-160 -53 H120', 2)],
    [3, P('M-164 -70 V-150 C-164 -186 -128 -194 -96 -186 C-60 -178 -44 -210 0 -212 C44 -210 60 -178 96 -186 C128 -194 164 -186 164 -150 V-70Z', c, 2.5) + gm + P('M-172 -140 C-176 -192 -130 -204 -96 -196 C-60 -188 -44 -222 0 -224 C44 -222 60 -188 96 -196 C130 -204 176 -192 172 -140 L163 -142 C164 -182 128 -194 96 -186 C60 -178 44 -210 0 -212 C-44 -210 -60 -178 -96 -186 C-128 -194 -164 -182 -163 -142Z', ARANY, 1.9) + gomb(0, -219, 8, '#e4636a') + F('M-152 -120 V-148 C-150 -168 -134 -176 -114 -176', 3, .45)],
    [2, P('M-158 -56 C-162 -84 -156 -94 -140 -94 H140 C156 -94 162 -84 158 -56 C100 -50 -100 -50 -158 -56Z', mix(c, '#ffffff', .16), 2.3) + L('M0 -92 V-54', K(c), 1.6, .4) + F('M-146 -84 C-120 -89 -60 -89 -10 -88 M10 -88 C50 -89 90 -89 116 -88', 3, .6)],
    [4, [-1, 1].map(function (e) { return '<g transform="scale(' + e + ',1)">' + P('M138 -56 C136 -84 136 -106 146 -118 C152 -134 186 -136 190 -114 C192 -98 180 -94 178 -84 C176 -72 178 -64 176 -54Z', c, 2.4) + P(El(168, -116, 14, 13), mix(c, '#ffffff', .2), 1.8) + gomb(168, -116, 4.6) + F('M146 -66 C145 -84 146 -98 152 -108', 2.6, .5) + '</g>'; }).join('') + Fo(-104, -96, -12, 1, P('M-28 -28 C-10 -22 10 -22 28 -28 C22 -10 22 10 28 28 C10 22 -10 22 -28 28 C-22 10 -22 -10 -28 -28Z', '#8f8ad8', 2.1) + damaszt(0, -2, .6, '#fff1c9', .9) + F('M-20 -20 C-16 -8 -16 6 -19 16', 2.2, .6)) + Fo(102, -94, 10, 1, P(El(0, 0, 29, 27), '#7fc9a8', 2.1) + L('M0 0 C-10 -8 -18 -14 -22 -16 M0 0 C2 -12 2 -20 0 -26 M0 0 C10 -8 18 -12 23 -15 M0 0 C-12 6 -20 10 -24 14 M0 0 C2 12 2 20 0 26 M0 0 C12 6 18 10 23 14', K('#7fc9a8'), 1.3, .4) + gomb(0, 0, 5))],
    [5, zsamoly + Sz(-168, -194, 8, .2) + Sz(150, -196, 8, 1.2)]].concat({ kezben: zsamoly }); } },
/* 6 */ { r: function (kesz) {   /* az 5. darab a vonat felhúzókulcsa: amíg nincs a helyén, a ló és a vonat áll */
  var c = '#c98a58', moz = function (n) { return '<g' + (kesz ? ' class="' + n + '"' : '') + '>'; }, kulcs = Fo(-84, -24, 0, 1, P('M-3 0 H3 V-26 H-3Z', ARANY, 1.6) + P(El(-13, -34, 12, 10) + El(13, -34, 12, 10), ARANY, 1.9) + P(El(-13, -34, 5, 4) + El(13, -34, 5, 4), '#fff1c4', 1.3) + gomb(0, -32, 6, '#e4636a') + F('M-21 -39 C-18 -42 -14 -43 -10 -42', 1.8)), lv = Fo(66, -4, 0, 1, lo('#fdf3ee', '#e78fae', '#74a7e6') + P('M-104 -22 C-64 6 54 6 104 -24 L108 -14 C58 18 -66 18 -108 -12Z', ARANY, 2) + F('M-92 -12 C-50 6 20 7 60 -1', 2));
  return [[1, arny(172) + P('M-172 0 V-262 C-172 -300 -20 -300 -20 -262 V0 H-34 V-8 H-158 V0Z', c, 2.4) + ['M-160 -254 C-156 -282 -36 -282 -32 -254 V-206 H-160Z', rr(-160, -196, 128, 82, 3), rr(-160, -104, 128, 88, 3)].map(function (d) { return P(d, mix(c, '#4a2a4a', .34), 1.8); }).join('') + F('M-166 -10 V-258 C-164 -280 -130 -288 -100 -289', 2.4, .6) + csillag(-96, -296, 13)],
    [2, /* baba, labda, torony, maci */ Fo(-132, -208, 0, 1, P('M-14 0 C-14 -14 -8 -22 0 -24 C8 -22 14 -14 14 0Z', '#f190ae', 1.6) + Bo('M-10 -32 C-10 -46 10 -46 10 -32 C10 -20 -10 -20 -10 -32Z', 1.6) + P('M-11 -30 C-14 -48 14 -48 11 -30 C6 -40 -6 -40 -11 -30Z', '#d99a4e', 1.4) + T(El(-4, -31, 1.3, 1.6) + El(4, -31, 1.3, 1.6), '#3b2a56')) + Fo(-64, -226, 0, 1, P(El(0, 0, 19, 19), '#ffcf45', 1.8) + P('M0 -19 C10 -8 10 8 0 19 C-10 8 -10 -8 0 -19Z', '#e8736f', 1.4) + F('M-13 -7 C-11 -12 -7 -14 -4 -15', 2)) + Fo(-134, -114, 0, 1, P(rr(-17, -20, 34, 20, 4), '#74a7e6', 1.6) + P(rr(-13, -38, 26, 18, 4), '#7fc9a8', 1.6) + P('M-11 -38 L0 -56 L11 -38Z', '#e8736f', 1.6)) + Fo(-68, -114, 0, 1, P('M-20 0 C-24 -18 -14 -28 0 -28 C14 -28 24 -18 20 0 C12 4 -12 4 -20 0Z', '#b9794a', 1.8) + P('M-18 -40 C-26 -54 -12 -60 -8 -52 C-4 -54 4 -54 8 -52 C12 -60 26 -54 18 -40 C18 -26 -18 -26 -18 -40Z', '#c98a58', 1.8) + T(El(-6, -42, 1.8, 2.2) + El(6, -42, 1.8, 2.2), '#3b2a56') + P(El(0, -35, 5, 3.6), '#f3dcc0', 1.1) + masni(0, -26, .5, '#e4636a'))],
    [2, moz('kpc-vonat') + Fo(-96, -18, 0, 1, P(rr(-46, -34, 34, 26, 4), '#e8736f', 1.7) + P(rr(-6, -26, 44, 18, 6), '#7fc9a8', 1.7) + P('M20 -26 V-38 H30 V-26Z', ARANY, 1.4) + P(rr(-10, -42, 20, 34, 4), '#8f8ad8', 1.7) + [-36, -20, 2, 26].map(function (x) { return gomb(x, -5, 6); }).join('')) + '</g>'],
    [3, moz('kpc-hintal') + lv + '</g>'],
    [4, (function () { var p = [-22, -262, 20, -210, 110, -210, 160, -262], s = L(iv(p), ARANY, 2, 1), k; for (k = 1; k < 7; k++) { var u = bezP(p, k / 7); s += L('M' + R(u[0]) + ' ' + R(u[1]) + ' v8', ARANY, 1.5, 1) + csillag(u[0], u[1] + 18, 11, ['#ffcf45', '#f190ae', '#8fd0e8'][k % 3]); } return s + gomb(160, -262, 6); })()],
    [5, moz('kpc-vonat') + kulcs + '</g>' + Sz(66, -196, 10, 0) + Sz(150, -140, 8, .8) + Sz(-96, -322, 8, 1.5) + hang(-14, -30, .5, '#f190ae') + hang(150, -190, 2.6, '#8f8ad8')]].concat({ kezben: kulcs }); } },
/* 7 */ { r: function (kesz) {
  var m = '#ece6f2', sz, i;
  function szarny(x, y, s, t) { var a = ''; for (i = 0; i < 6; i++) a += Fo(0, 0, -78 + i * 17, 1 - i * .085, P('M0 6 C-14 -20 -16 -66 -2 -112 C12 -70 14 -22 8 4Z', i % 2 ? m : mix(m, '#ffffff', .4), 1.8, '#8f86a8') + L('M2 -8 C-2 -40 -2 -70 -2 -98', '#a59cc0', 1.2, .5)); return Fo(x, y, t, s, a + P('M-10 10 C-22 -6 -14 -26 4 -26 C18 -22 18 0 10 12Z', m, 1.8, '#8f86a8')); }
  sz = '<g class="kpc-ko" filter="url(#ta-kpc-ktMarv)"><g transform="translate(0,-128) scale(1.24)">' + ufUnikornisSVG('kpc-szobor', 'korall', 1, null, null) + '</g></g>';
  var szarv = /* a varázsalak saját szarva, ugyanabban a rendszerben, csak arannyal */ '<g transform="translate(0,-128) scale(1.24) scale(.5) translate(-190,-272)" stroke-linejoin="round" stroke-linecap="round"><path d="M288 45 L300 48 L322 3 Z" fill="#ffd65c" stroke="#a5701a" stroke-width="2.4"/><path d="M293.3 38.4 L305.4 36.9 M298.6 31.9 L308.9 29.9 M303.9 25.3 L312.3 22.9 M309.3 18.8 L315.7 15.8 M314.6 12.2 L319.2 8.8" fill="none" stroke="#c98a1a" stroke-width="1.7"/></g>';
  return [[1, arny(116) + P('M-104 0 V-18 C-96 -20 -92 -24 -90 -32 H90 C92 -24 96 -20 104 -18 V0 C60 6 -60 6 -104 0Z', m, 2.3, '#83799c') + P('M-82 -32 V-104 H82 V-32Z', m, 2.3, '#83799c') + P('M-98 -104 C-96 -118 -90 -122 -84 -126 H84 C90 -122 96 -118 98 -104Z', m, 2.3, '#83799c') + P(rr(-62, -92, 124, 48, 5), mix(m, '#ffffff', .5), 1.6, '#9a90b4') + P('M-90 -32 H90 V-26 H-90Z', ARANY, 1.3) + F('M-76 -38 V-98 M-88 -114 H60', 2.4, .9) + L('M30 -36 C40 -50 34 -64 46 -78 M-50 -8 C-30 -14 -10 -6 14 -12', '#b8aed0', 1.5, .6)],
    [3, '<g class="kpc-billen">' + szarny(-4, -236, .92, -14) + '</g>'], [2, sz], [3, '<g class="kpc-billen">' + szarny(-12, -226, 1.06, -4) + '</g>'],
    [4, '<g transform="translate(0,-104)">' + fuzer(-78, 78, 0, 26) + '</g>' + [[-96, 0], [98, 2]].map(function (q) { return Fo(q[0], q[1], 0, 1, rozsa(-8, -8, .8, '#f7c3b4') + rozsa(8, -10, .9, '#f09ab0')); }).join('')],
    [5, '<circle class="zt-lukt" cx="71" cy="-281" r="56" fill="url(#ta-zt-feny)" opacity=".8"/>' + szarv + Sz(82, -297, 11, 0) + Sz(-84, -330, 9, .8) + Sz(96, -236, 8, 1.5) + Sz(-30, -196, 7, 2)]].concat({ kezben: szarv }); } },
/* 8 */ { r: function (kesz) {   /* az 5. darab az aranykulcs: a zárba kerül, és az ajtó kinyílik; mögötte az esti díszterem */
  var be = 'M-104 0 V-236 C-104 -306 -56 -340 0 -340 C56 -340 104 -306 104 -236 V0Z', i, kij;
  kij = vago('ta-kpc-ktAj', be) + '<g clip-path="url(#ta-kpc-ktAj)"><rect x="-110" y="-345" width="220" height="350" fill="url(#ta-kpc-ktEstf)"/><circle cy="-150" r="130" fill="url(#ta-zt-feny)"/>' + P('M-110 -60 H110 V5 H-110Z', '#b48ac8', 1.6) + T('M-60 5 L-24 -60 H24 L60 5Z', '#f2a6bf', .9) + [[-62, -250, 0], [0, -226, .7], [62, -250, 1.3]].map(function (q, k) { return L('M' + q[0] + ' -340 V' + (q[1] - 22), ARANY, 1.5, 1) + lampion(q[0], q[1], .95, ['#f190ae', '#ffcf45', '#8fd0e8'][k], q[2]); }).join('') + Fo(0, -62, 0, .52, torta(0, 0, KK.roza, { R: 70, ry: 22, h: 34, h2: 30, sor: 5, sor2: 5, koz: 10, gs: 1, lep: .5 })) + '</g>';
  function szar(e, ny) { return '<g transform="scale(' + e + ',1)">' + (ny ? P('M104 0 V-236 C104 -262 98 -284 88 -300 L136 -318 C150 -290 152 -262 152 -230 V18Z', ARANY, 2.4) + P('M112 -24 V-120 L142 -122 V-10Z M112 -140 V-240 L141 -246 V-142Z', mix(ARANY, '#ffffff', .3), 1.7) + gomb(143, -132, 5, '#e4636a') + F('M108 -8 V-230', 2.4) : P('M0 0 V-340 C56 -340 104 -306 104 -236 V0Z', ARANY, 2.4) + F('M8 -8 V-326', 2.4)) + '</g>'; }
  function dom(e) { return '<g transform="scale(' + e + ',1)">' + P(rr(16, -118, 74, 98, 6), mix(ARANY, '#ffffff', .28), 1.8) + P('M16 -140 V-296 C52 -292 90 -274 90 -232 V-140Z', mix(ARANY, '#ffffff', .28), 1.8) + damaszt(53, -70, 1, mix(ARANY, '#8a4a1a', .35), .9) + damaszt(52, -210, 1.5, mix(ARANY, '#8a4a1a', .35), .9) + P(El(10, -132, 5.5, 9), '#e4636a', 1.6) + '</g>'; }
  function kulcs(x, y, m) { return Fo(x, y, 0, m, P('M-5 8 H5 V70 H20 V80 H5 V88 H16 V98 H-5Z', ARANY, 2.1) + P(El(-15, -4, 14, 14), ARANY, 2.1) + P(El(15, -4, 14, 14), ARANY, 2.1) + P(El(0, -22, 15, 15), ARANY, 2.1) + gomb(0, -7, 10, '#e4636a') + F('M-24 -10 C-22 -15 -18 -16 -14 -15 M-8 -30 C-5 -34 0 -35 4 -33', 2)); }
  return [[5, kij], [3, kesz ? '' : szar(1) + szar(-1)], [4, kesz ? '' : dom(1) + dom(-1)],
    [1, arny(168) + ket(function (e) { return '<g transform="scale(' + e + ',1)">' + P('M104 6 V-236 H140 V6Z', '#fffaf0', 2.3, '#8a6a52') + P('M98 8 V-14 H146 V8Z M98 -236 H146 V-250 H98Z', ARANY, 1.8) + L('M116 -20 V-228 M128 -20 V-228', '#c9b196', 3, .5) + '</g>'; }) + P('M-156 10 C-156 -2 156 -2 156 10 C100 16 -100 16 -156 10Z', '#e8d9c8', 2, '#8a6a52')],
    [2, P('M-140 -250 C-140 -330 -72 -378 0 -378 C72 -378 140 -330 140 -250 H104 C100 -306 56 -340 0 -340 C-56 -340 -100 -306 -104 -250Z', '#fffaf0', 2.4, '#8a6a52') + F('M-128 -262 C-122 -324 -66 -364 -6 -367', 2.6) + Fo(0, -376, 0, 1.25, korona(34, 34, '#b07be6', 1))],
    [5, szar(1, 1) + szar(-1, 1) + kulcs(127, -112, .62) + '<path class="zt-lukt" d="M-104 6 H104 L150 24 H-150Z" fill="#ffe08a" opacity=".6"/>' + Sz(-120, -350, 11, 0) + Sz(124, -340, 10, 1) + Sz(0, -436, 9, 1.7)]].concat({ kezben: kulcs(0, -132, 1) }); } }
];
/* helyük a 2400 × 720-as teremben: [x, y, méret] */
var HELYE = { 1: [1200, 326, 1], 2: [686, 652, .94], 3: [918, 612, .94], 4: [1700, 652, .98], 5: [1200, 676, .9], 6: [232, 664, .98], 7: [1490, 640, .84], 8: [2180, 604, 1] };
/* egy terem tárgyai a táblájukból: targy(sorszám 1–8, kesz: az 5. darab is a helyén van-e). Amíg nincs a helyén, a halvány helye a tárgy ELÉ kerül, hogy látszódjon */
function targyak(tabla) {
  return function (k, kesz) {
    var r = tabla[k].r(kesz), d = ['', '', '', '', ''], kezben = r[r.length - 1].kezben;
    if (kezben) r = r.slice(0, -1);
    r.forEach(function (q) { d[q[0] - 1] += q[1]; });
    if (kezben) d[4] = kezben;
    if (!kesz) r = r.filter(function (q) { return q[0] !== 5; }).concat([[5, d[4]]]);
    return { d: d, z: [0, 1, 2, 3, 4], elol: '', reteg: r };
  };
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
/* egy terem fala: egyszer rajzolódik ki, utána kép (data:). oszt: a fal rétegének osztálya · rajzol: a fal rajza · defs: a terem saját színátmenetei (szöveg vagy függvény) ·
   fent: a kép ennyivel nyúlik a 0 fölé (a Kincstárnál a párkány fölött is kőfal van) */
function falKep(oszt, rajzol, defs, fent) {
  var KEP = '', keszul = false, FT = fent || 6;
  function kepul(rajz) {
    if (keszul) return; keszul = true;
    try {
      var u = URL.createObjectURL(new Blob(['<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="' + (MELY + FT) + '" viewBox="0 ' + -FT + ' 2400 ' + (MELY + FT) + '">' + ZT_RAJZ.defs() + KPC_RAJZ.defs() + (typeof defs === 'function' ? defs() : defs || '') + rajz + '</svg>'], { type: 'image/svg+xml' })), k = new Image();
      k.onload = function () {
        try { var c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 2400 + 2 * SZEL; c.height = MELY + FT;
          g.setTransform(-1, 0, 0, 1, SZEL, 0); g.drawImage(k, 0, 0); g.setTransform(-1, 0, 0, 1, SZEL + 4800, 0); g.drawImage(k, 0, 0); g.setTransform(1, 0, 0, 1, SZEL, 0); g.drawImage(k, 0, 0); KEP = c.toDataURL('image/webp', .92); csere(); }
        catch (e) { elnyelt('kastely:fal', e); }   /* marad a rajzolt fal: szép, csak lassabb */
        URL.revokeObjectURL(u);
      };
      k.onerror = function () { URL.revokeObjectURL(u); elnyelt('kastely:fal', new Error('a képcsarnok fala nem lett kép: ' + oszt)); };
      k.src = u;
    } catch (e) { elnyelt('kastely:fal', e); }
  }
  function image() { return '<image x="' + -SZEL + '" y="' + -FT + '" width="' + (2400 + 2 * SZEL) + '" height="' + (MELY + FT) + '" href="' + KEP + '"/>'; }
  function csere() { [].forEach.call(document.querySelectorAll('.' + oszt), function (g) { g.innerHTML = image(); }); }   /* a már kint lévő terem fala is képre vált */
  return function () { if (KEP) return '<g class="' + oszt + '">' + image() + '</g>'; var r = rajzol(); setTimeout(function () { kepul(r); }, 0); return '<g class="' + oszt + '">' + r + '</g>'; };
}
var fal = falKep('kpc-fal', falRajz);
/* a terem a képen túl is folytatódik (egész terem nézet, széles képernyő, álló telefon): a fal képe két oldalt tükörben, lent a parkettával tart 1000-ig; azon túl sima színek */
function kifut(savok) { return savok.map(function (q) { return '<rect x="-1500" y="' + q[0] + '" width="5400" height="' + (q[1] - q[0]) + '" fill="' + q[2] + '"/>'; }).join(''); }
var KIFUT = kifut([[-3000, 122, '#9fd0f2'], [120, 512, '#d3e6d6'], [500, 594, '#d9a878'], [592, 4000, '#cfa27a']]);
function terem() { return { hatul: KIFUT + eg() + fal(), elol: '<g transform="translate(460,300)"><g class="kpc-repul">' + lepke(0, 0, 1, '#ffd27a') + '</g></g>' }; }
return { targy: targyak(KT), terem: terem, HELYE: HELYE,
  eszkoz: { FA2: FA2, MELY: MELY, rr: rr, arny: arny, gomb: gomb, csillag: csillag, lo: lo, hang: hang, vago: vago, targyak: targyak, falKep: falKep, kifut: kifut } };   /* a díszteremnek (kepcsarnok-este.js) */
})(ZT_RAJZ.eszkoz, KASTELY_DISZ, KPC_RAJZ.eszkoz);
