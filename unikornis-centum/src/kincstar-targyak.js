/* ============ 6j5a12) 💰 A KINCSTÁR TÁRGYAI ÉS FALA (1. kód-kör, 2027-01-02) ============
   Forrás: terv/utca-rajzok/kastely-kin.js, -kin-targyak.js, -kin-muhely.js (rajzterv ✅), VÁLTOZATLAN formákkal, zárt névtérben. A tárgyak leírása ugyanaz, mint a
   Képcsarnokban (kepcsarnok-targyak.js): KT[k].r(kesz) → [[melyik darab 1–5, rajz], …] hátulról előre; kesz = az 5. darab is a helyén van (a mérleg ekkor leng ki).
   Most két tárgy van kész: ① óriás számzáras kincsesláda ② aranymérleg; a többi a következő kód-körökben jön. A FAL egyszer rajzolódik ki, utána kép (falKep). */
var KIN_TARGYAK = (function (E, D, C, B, N) {
var G = E.G, K = E.K, P = E.P, L = E.L, F = E.F, T = E.T, El = E.El, Sz = E.Sz, Fo = E.Fo, R = E.R, vel = E.vel, mix = E.mix, ARANY = E.ARANY;
var szalag = D.szalag, gyongysor = D.gyongysor, korona = C.korona, rr = B.rr, gomb = B.gomb, arny = B.arny, MELY = B.MELY;
var KI = N.KI, def = N.def, mezko = N.mezko, ivd = N.ivd, szakasz = N.szakasz, korkoves = N.korkoves, zomok = N.zomok, kablak = N.kablak, kgyertya = N.kgyertya, hatpadlo = N.hatpadlo, drago = N.drago, erme2 = N.erme2, betu = N.betu;
var PADLO = '#dcb398', FELUL = '#d9b08c';   /* a fal képén túl sima színnel folytatódik a padló és a fal */
var MARV = '#f2e6ef', EKK = ['#e87f93', '#8fd0e8', '#a78be0', '#8fd6a8', '#ffb65c'];
function foglalt(x, y, rx, ry, c) { return P(El(x, y, rx + 3, ry + 3), ARANY, 1.5) + P(El(x, y, rx, ry), c, 1.3) + T(El(R(x - rx * .3), R(y - ry * .35), R(rx * .32), R(ry * .28)), '#ffffff', .9); }
function lanc(x0, y0, x1, y1) { return L('M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1, K(ARANY), 4, 1) + '<path d="M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1 + '" fill="none" stroke="#ffe08a" stroke-width="2.2" stroke-dasharray="5 3"/>'; }
function cseppko(x, y, s, c) { return Fo(x, y, 0, s, P('M0 -16 C7 -4 12 4 12 12 C12 21 6 26 0 26 C-6 26 -12 21 -12 12 C-12 4 -7 -4 0 -16Z', c, 1.7) + T('M0 -16 C4 -6 4 8 0 26 C-6 26 -12 21 -12 12 C-12 4 -7 -4 0 -16Z', '#ffffff', .26) + F('M-7 12 C-7 7 -5 2 -3 -2', 2, .95)); }
function kupac(w, h, db, mag) {                                 /* érmekupac; (0,0) = az aljának közepe */
  var s = P('M' + -w + ' 0 C' + -w * .8 + ' ' + -h * .62 + ' ' + -w * .4 + ' ' + -h + ' 0 ' + -h + ' C' + w * .4 + ' ' + -h + ' ' + w * .8 + ' ' + -h * .62 + ' ' + w + ' 0 C' + w * .5 + ' ' + h * .16 + ' ' + -w * .5 + ' ' + h * .16 + ' ' + -w + ' 0Z', '#eeb23c', 1.9), l = [], i, u;
  for (i = 0; i < db; i++) { u = vel(i * 5 + mag) * 2 - 1; l.push([u * (w - 13), -(h - 4) * (1 - u * u) * vel(i * 7 + mag + 1) - 2, vel(i * 11 + mag) * 60 - 30]); }
  l.sort(function (a, b) { return a[1] - b[1]; }).forEach(function (q) { s += Fo(R(q[0]), R(q[1]), R(q[2]), .62, erme2(.62)); });
  return s;
}
function inda(x, y, s, t) { return '<g transform="translate(' + x + ',' + y + ') scale(' + (t ? -s : s) + ',' + s + ')">' + P(szalag([0, 0, 14, -26, 46, -26, 44, -4], 5, 2.4), ARANY, 1.5) + P(szalag([44, -4, 42, 10, 26, 8, 29, -3], 2.6, 2), ARANY, 1.3) + P('M10 -12 C4 -24 10 -34 18 -36 C20 -28 20 -18 10 -12Z', ARANY, 1.3) + '</g>'; }
/* ═════ ① az óriás számzáras kincsesláda ═════ */
function fadeszka(x0, x1, y0, y1, n, c) { var i, h = (y1 - y0) / n, s = ''; for (i = 0; i < n; i++) s += P(rr(x0, R(y0 + i * h), x1 - x0, R(h), 5), i % 2 ? mix(c, '#ffffff', .1) : c, 1.9) + L('M' + (x0 + 24) + ' ' + R(y0 + (i + .62) * h) + ' C' + R(x0 + (x1 - x0) * .3) + ' ' + R(y0 + (i + .5) * h) + ' ' + R(x0 + (x1 - x0) * .6) + ' ' + R(y0 + (i + .75) * h) + ' ' + (x1 - 30) + ' ' + R(y0 + (i + .56) * h), K(c), 1.3, .32) + F('M' + (x0 + 10) + ' ' + R(y0 + i * h + 5) + ' H' + (x1 - 16), 2, .45); return s; }
function pant(x, y0, y1, w) { var s = P(rr(x - w / 2, y0, w, y1 - y0, 5), ARANY, 2) + F('M' + (x - w / 2 + 5) + ' ' + (y0 + 8) + ' V' + (y1 - 8), 2, .8), n = Math.max(2, Math.round((y1 - y0) / 44)), i; for (i = 0; i < n; i++) s += gomb(x + 1, R(y0 + (i + .5) * (y1 - y0) / n), w * .17, mix(ARANY, '#ffffff', .25)); return s; }
function kincsHalom() {
  var s = P('M-176 -148 C-168 -182 -126 -190 -96 -206 C-62 -226 -30 -236 6 -232 C48 -228 76 -208 108 -200 C142 -192 168 -180 176 -148 C120 -132 -120 -132 -176 -148Z', '#eeb23c', 2), i, l = [];
  for (i = 0; i < 46; i++) { var u = vel(i * 5 + 2) * 2 - 1, t = vel(i * 7 + 3), te = -222 + 62 * u * u; l.push([u * 160, te + (-152 - te) * t + 6, vel(i * 11) * 70 - 35]); }
  l.sort(function (a, b) { return a[1] - b[1]; }).forEach(function (q) { s += Fo(R(q[0]), R(q[1]), R(q[2]), .92, erme2(.62)); });
  return s;
}
function oriasLada() {
  var E = ['', '', '', '', ''], i;
  E[0] = arny(214) + P('M-196 -150 H196 L188 -14 C188 -4 182 0 174 0 H-174 C-182 0 -188 -4 -188 -14Z', KI.fa, 2.6) + '<g clip-path="url(#' + def('ta-kin-Lt', '<clipPath id="ta-kin-Lt"><path d="M-196 -150 H196 L188 -14 C188 -4 182 0 174 0 H-174 C-182 0 -188 -4 -188 -14Z"/></clipPath>') + ')">' + fadeszka(-198, 198, -150, 2, 4, KI.fa) + '<rect x="-198" y="-150" width="396" height="22" fill="#4a1f2a" opacity=".18"/></g>';
  E[1] = ''; [-120, 120].forEach(function (x) { E[1] += pant(x, -152, 1, 30); });
  E[1] += [-1, 1].map(function (e) { return '<g transform="scale(' + e + ',1)">' + P('M200 -156 V-96 C186 -98 174 -112 168 -156Z M194 -56 L189 -10 C188 2 180 6 172 6 H134 C146 -24 168 -44 194 -56Z', ARANY, 2) + gomb(189, -138, 5) + gomb(176, -12, 5) + P('M150 4 H196 C200 14 194 22 184 22 H162 C152 22 148 14 150 4Z', ARANY, 2) + '</g>'; }).join('') + P(rr(-202, -162, 404, 20, 8), ARANY, 2.1) + F('M-190 -157 H186', 2.4, .85);
  /* nyitott fedél, belül párnázott bársony */
  E[2] = P('M-200 -160 C-214 -262 -188 -350 -132 -360 C-50 -372 50 -372 132 -360 C188 -350 214 -262 200 -160Z', KI.fa, 2.6) + P('M-200 -160 C-214 -262 -188 -350 -132 -360 C-50 -372 50 -372 132 -360 C188 -350 214 -262 200 -160 H178 C186 -250 168 -322 122 -336 C50 -346 -50 -346 -122 -336 C-168 -322 -186 -250 -178 -160Z', ARANY, 2.1) + F('M-194 -220 C-192 -290 -172 -342 -128 -350 C-60 -361 20 -363 84 -358', 2.8, .8) + P('M-178 -160 C-186 -250 -168 -322 -122 -336 C-50 -346 50 -346 122 -336 C168 -322 186 -250 178 -160Z', KI.bor, 2);
  E[2] += '<g clip-path="url(#' + def('ta-kin-Lf', '<clipPath id="ta-kin-Lf"><path d="M-178 -160 C-186 -250 -168 -322 -122 -336 C-50 -346 50 -346 122 -336 C168 -322 186 -250 178 -160Z"/></clipPath>') + ')">';
  for (i = -6; i < 7; i++) E[2] += L('M' + (i * 46 - 120) + ' -150 L' + (i * 46 + 90) + ' -350 M' + (i * 46 + 120) + ' -150 L' + (i * 46 - 90) + ' -350', '#7a2f4a', 1.6, .42);
  for (i = 0; i < 5; i++) for (var j = -4; j < 5; j++) E[2] += T(El(j * 46 + (i % 2 ? 23 : 0), -172 - i * 43.8 / 2 * 2, 3.2, 3.2), '#ffe7a8', .9);
  E[2] += '<rect x="-200" y="-262" width="400" height="110" fill="url(#ta-kin-ArF)"/></g>' + [-120, 120].map(function (x) { return P('M' + (x - 15) + ' -' + (x ? 334 : 340) + ' L' + (x - 13) + ' -361 H' + (x + 13) + ' L' + (x + 15) + ' -334Z', ARANY, 1.8) + gomb(x, -347, 4.6); }).join('');
  /* számzár: három tekerhető számtárcsa */
  E[3] = P('M-78 -152 H78 C84 -152 88 -146 88 -140 V-70 C88 -44 44 -30 0 -18 C-44 -30 -88 -44 -88 -70 V-140 C-88 -146 -84 -152 -78 -152Z', ARANY, 2.4) + F('M-80 -140 V-74 C-76 -58 -48 -46 -20 -36', 2.6, .8) + L('M-74 -140 H74 V-72 C74 -54 38 -42 0 -32 C-38 -42 -74 -54 -74 -72Z', K(ARANY), 1.3, .45);
  ['7', '3', '5'].forEach(function (t, k) { var x = (k - 1) * 47; E[3] += P(rr(x - 20, -134, 40, 58, 9), '#fffaf0', 2.1, '#6a4a5a') + '<rect x="' + (x - 18) + '" y="-132" width="36" height="13" rx="6" fill="#6a4a7a" opacity=".22"/><rect x="' + (x - 18) + '" y="-90" width="36" height="12" rx="6" fill="#6a4a7a" opacity=".22"/>' + betu(t, x, -92, 38, '#5a3a78'); });
  E[3] += P('M-11 -58 a11 11 0 1 1 22 0 C11 -51 7 -49 6 -47 L10 -34 H-10 L-6 -47 C-7 -49 -11 -51 -11 -58Z', '#6a3f5f', 1.6) + T(El(-3, -62, 3, 3), '#fff', .5);
  /* kincs: érmehalom, ékkövek, korona, gyöngysor, fény */
  E[4] = '<circle cx="0" cy="-214" r="230" fill="url(#ta-zt-feny)" class="zt-lukt"/>' + kincsHalom() + Fo(-62, -218, -14, 1.9, korona(20, 19, '#e87f93', 1)) + drago(44, -232, 1.5, '#8fd0e8', 12) + drago(104, -196, 1.15, '#e87f93', -16) + drago(-132, -184, 1.1, '#a78be0', 18) + drago(10, -196, .95, '#8fd6a8', -8) + gyongysor(52, -204, 158, -176, 26, 13) +
    Sz(-20, -262, 13, 0) + Sz(84, -262, 9, .9) + Sz(-112, -250, 8, 1.6) + Sz(140, -226, 8, 2.1);
  return E;
}
var KT = [null,
/* 1. Óriás számzáras kincsesláda: Nagy faláda · Aranypántok és lábak · Nyitott fedél bársonnyal · Számzár · Megtelik kinccsel */ { r: function () { var E = oriasLada(); return [[3, E[2]], [5, E[4]], [1, E[0]], [2, E[1]], [4, E[3]]]; } },
/* 2. Aranymérleg: Márványtalp · Aranyoszlop · Mérlegkar · Két serpenyő · Érmék és ékkövek: a mérleg kileng */ { r: function (kesz) {
  var b = function (x) { return '<g transform="translate(0,-310)"><g' + (kesz ? ' class="kin-billen"' : '') + '>' + x + '</g></g>'; }, p = function (e, x) { return '<g transform="translate(' + e * 124 + ',8)"><g' + (kesz ? ' class="kin-billenv"' : '') + '>' + x + '</g></g>'; };
  function tal() { return lanc(0, 0, -46, 132) + lanc(0, 0, 46, 132) + lanc(0, 0, 4, 128); }
  function tal2() { return P('M-54 130 H54 C50 158 26 168 0 168 C-26 168 -50 158 -54 130Z', ARANY, 2.2) + P('M-58 126 H58 C60 132 58 136 54 136 H-54 C-58 136 -60 132 -58 126Z', mix(ARANY, '#ffffff', .25), 1.7) + F('M-44 142 C-38 154 -26 160 -12 161', 2.6, .8) + foglalt(0, 151, 6, 6, '#e87f93') + gomb(0, 171, 5) + gomb(0, -1, 5.5); }
  return [[1, arny(104) + P('M-96 0 C-100 -14 -94 -24 -82 -26 H82 C94 -24 100 -14 96 0 C60 10 -60 10 -96 0Z', MARV, 2.3) + L('M-70 -16 C-50 -8 -30 -18 -10 -8 M20 -20 C34 -10 52 -14 64 -6', '#a88ab8', 1.5, .5) + F('M-84 -20 H50', 2.6, .9) + P('M-68 -26 C-70 -40 -56 -46 -42 -48 H42 C56 -46 70 -40 68 -26 C40 -18 -40 -18 -68 -26Z', ARANY, 2.1) + F('M-56 -36 C-46 -42 -30 -44 -14 -44', 2.2, .85) + [-44, 0, 44].map(function (x, i) { return foglalt(x, -32 + (x ? 0 : 2), 5, 4.6, EKK[i]); }).join('')],
    [2, P('M-20 -46 C-16 -62 -8 -66 -8 -84 C-10 -150 -8 -220 -5 -300 H5 C8 -220 10 -150 8 -84 C8 -66 16 -62 20 -46Z', ARANY, 2.1) + P(El(0, -92, 17, 11), ARANY, 1.9) + P(El(0, -200, 13, 9), ARANY, 1.8) + foglalt(0, -146, 9, 13, '#8fd0e8') + F('M-3 -108 V-128 M-3 -212 V-286', 2, .8) + inda(8, -86, .78) + inda(-8, -86, .78, 1)],
    [4, b(p(-1, tal()) + p(1, tal()))],
    [5, b(p(-1, '<g transform="translate(0,131)">' + kupac(44, 46, 15, 4) + '</g>') + p(1, drago(-26, 116, 1.05, '#e87f93', -12) + drago(24, 118, 1, '#a78be0', 16) + cseppko(2, 104, .9, '#8fd6a8') + drago(-4, 122, 1.15, '#8fd0e8', 4) + drago(38, 126, .7, '#ffb65c', 20)))],
    [4, b(p(-1, tal2()) + p(1, tal2()))],
    [3, b(P('M0 -12 C40 -18 80 -14 108 -2 C118 2 130 -2 128 -10 C126 -18 114 -16 116 -9 C106 -8 108 -24 122 -24 C140 -24 142 0 126 8 C104 16 70 4 0 12 C-70 4 -104 16 -126 8 C-142 0 -140 -24 -122 -24 C-108 -24 -106 -8 -116 -9 C-114 -16 -126 -18 -128 -10 C-130 -2 -118 2 -108 -2 C-80 -14 -40 -18 0 -12Z', ARANY, 2.1) + F('M-92 -2 C-60 -10 -30 -12 -6 -8 M14 -9 C40 -12 66 -9 88 -3', 2.2, .8)) + P(El(0, -310, 17, 17), ARANY, 2) + foglalt(0, -310, 8, 8, '#e87f93') + P('M-9 -326 C-7 -340 7 -340 9 -326Z', ARANY, 1.7) + Fo(0, -338, 0, .86, korona(20, 22, '#8fd0e8', 1))],
    [5, Sz(-122, -208, 10, 0) + Sz(136, -214, 11, .9) + Sz(104, -192, 7, 1.7) + Sz(34, -350, 8, 1.3)]]; } }
];
function falgyertya(x, y, k) { return P(El(x, y, 15, 19), ARANY, 1.9) + foglalt(x, y - 2, 6, 7, '#e87f93') + P('M' + (x - 5) + ' ' + (y + 12) + ' C' + (x - 6) + ' ' + (y + 34) + ' ' + (x - 20) + ' ' + (y + 30) + ' ' + (x - 19) + ' ' + (y + 20) + ' M' + (x - 5) + ' ' + (y + 10) + ' H' + (x + 5) + ' V' + (y + 30) + ' H' + (x - 5) + 'Z', ARANY, 1.6) + P('M' + (x - 19) + ' ' + (y + 30) + ' H' + (x + 19) + ' C' + (x + 17) + ' ' + (y + 42) + ' ' + (x + 8) + ' ' + (y + 46) + ' ' + x + ' ' + (y + 50) + ' C' + (x - 8) + ' ' + (y + 46) + ' ' + (x - 17) + ' ' + (y + 42) + ' ' + (x - 19) + ' ' + (y + 30) + 'Z', ARANY, 1.9) + F('M' + (x - 12) + ' ' + (y + 34) + ' H' + (x + 6), 1.9, .85) + kgyertya(x, y + 31, 1, k); }
/* ═════ a helyek: a hátsó sor előrébb rajzolódik ki, az első sor később (a 3–8. helye már megvan, a tárgyaik a következő kód-körökben jönnek) ═════ */
var HELYE = { 1: [1200, 640, .93], 2: [1566, 652, .86], 3: [598, 634, .9], 4: [148, 636, .92], 5: [1816, 654, .87], 6: [390, 676, .84], 7: [836, 674, .84], 8: [2172, 606, .97] };
/* ═════ a fal: öt csillagos boltszakasz kőfalban, két kerek ablak, hatszögletű kőpadló, piros szőnyeg, pódium ═════ */
var FENT = 420;   /* ennyi kőfal van a párkány fölött is (álló telefonon és egész terem nézetben látszik) */
function falRajz() {
  var W = 2400, al = 590, sp = 252, B5 = [[36, 434, 190], [514, 912, 190], [988, 1412, 214], [1488, 1886, 190], [1966, 2364, 190]], lyuk = B5.map(function (b) { return ivd(b[0], b[1], sp, b[2], al + 4); }).join(' '), s = '';
  def('ta-kin-padvege', '<linearGradient id="ta-kin-padvege" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + PADLO + '" stop-opacity="0"/><stop offset="1" stop-color="' + PADLO + '"/></linearGradient>');
  def('ta-kin-falteto', '<linearGradient id="ta-kin-falteto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + FELUL + '"/><stop offset="1" stop-color="' + FELUL + '" stop-opacity="0"/></linearGradient>');
  s += mezko(-10, -FENT, 2410, 0, 46, 511) + '<rect x="-10" y="' + -FENT + '" width="2420" height="' + FENT + '" fill="url(#ta-kin-falteto)"/>';
  B5.forEach(function (b, j) { s += szakasz(b[0], b[1], sp, b[2], al, j === 2 ? 44 : 38); });
  s += kablak(713, 226, 54, 1) + kablak(1687, 226, 54, 0);
  s += '<circle cx="1200" cy="170" r="92" fill="url(#ta-zt-feny)"/>' + P(El(1200, 172, 56, 56) + El(1200, 172, 47, 47), ARANY, 2) + P(El(1200, 172, 47, 47), mix(KI.bor, '#ffffff', .25), 1.6) + Fo(1200, 190, 0, 1, korona(30, 30, '#8fd0e8', 1));
  def('ta-kin-E2', '<clipPath id="ta-kin-E2"><path clip-rule="evenodd" d="M-10 -10 H2410 V' + (al + 4) + ' H-10Z ' + lyuk + '"/></clipPath>');
  s += '<g clip-path="url(#ta-kin-E2)">' + mezko(-10, -6, 2410, al, 46, 301) + '</g>'; B5.forEach(function (b) { s += korkoves(b[0], b[1], sp, b[2], 30); });
  s += P('M-10 -10 H2410 V12 H-10Z', ARANY, 2) + F('M0 4 H2400', 2.4) + hatpadlo(W, al, MELY, 1200, 92) + '<rect y="' + (MELY - 180) + '" width="' + W + '" height="180" fill="url(#ta-kin-padvege)"/>';
  s += P('M1070 612 H1330 L1412 722 H988Z', KI.bor, 2.2) + L('M1084 612 L1008 722 M1316 612 L1392 722', ARANY, 7, 1);
  s += P('M930 634 C930 602 1070 588 1200 588 C1330 588 1470 602 1470 634 V648 C1470 680 1330 692 1200 692 C1070 692 930 680 930 648Z', '#eec6a4', 2.3) + P(El(1200, 632, 270, 43), '#fae6cd', 2) + F('M944 622 C972 602 1070 592 1160 590', 2.6, .9) + L('M952 640 C980 668 1100 678 1200 678 C1300 678 1420 668 1448 640', ARANY, 3.4, .9);
  [-4, 474, 950, 1450, 1926, 2404].forEach(function (x) { s += zomok(x, sp - 2, al, 33); });
  return s;
}
var fal = B.falKep('kin-fal', falRajz, N.defs, FENT);
var KIFUT = B.kifut([[-3000, -FENT + 10, FELUL], [-FENT - 2, 592, '#efd0ae'], [590, 4000, PADLO]]);
/* a gyertyák a falkép fölött élnek (lobognak); a meleg fény mindennek az ELEJÉN van, ezért a tárgyak is benne állnak */
function terem() { return { hatul: KIFUT + fal() + [474, 950, 1450, 1926].map(function (x, k) { return falgyertya(x, 352, R(k * .7 + .2)); }).join(''), elol: '<rect x="-1500" y="-3000" width="5400" height="7000" fill="url(#ta-kin-FenyF)" pointer-events="none"/>' }; }
return { targy: B.targyak(KT), terem: terem, HELYE: HELYE };
})(ZT_RAJZ.eszkoz, KASTELY_DISZ, KPC_RAJZ.eszkoz, KPC_TARGYAK.eszkoz, KIN_RAJZ.eszkoz);
