/* ============ 6j5a5) 💃 A BÁLTEREM 2–7. TÁRGYA — a jóváhagyott rajzterv tárgyai (2. kód-kör, 2026-12-19) ============
   Forrás: terv/utca-rajzok/kastely-bal-targyak.js (terv/kastely-balterem-rajzterv.html ✅), VÁLTOZATLAN formákkal, zárt névtérben; az eszközöket
   a ZT_RAJZ.eszkoz és a BT_RAJZ.eszkoz adja. Egy tárgy: { d: [5 darab], sor: [rajzolási sorrend] }. BT_TARGYAK(k, n, r): k = 2–7, r: 1 = a kertben.
   Eltérés: a tükörben a gyerek SAJÁT unikornisa látszik. A 8. tárgy (a kertajtó) és a 2. rész: balterem-kert.js. */
var BT_TARGYAK = (function (E, B) {
var K = E.K, P = E.P, L = E.L, F = E.F, T = E.T, El = E.El, Sz = E.Sz, Fo = E.Fo, R = E.R, vel = E.vel, mix = E.mix, ARANY = E.ARANY, BOR = E.BOR;
var BAL = B.BAL, tuk = B.tuk, szalag = B.szalag, iv = B.iv, rozsa = B.rozsa, toll = B.toll, rokaMaszk = B.rokaMaszk, bagolyMaszk = B.bagolyMaszk;
function lepke(x, y, c, k) { return '<g class="bt-repul" style="animation-delay:-' + k + 's"><g transform="translate(' + x + ',' + y + ')"><g class="bt-szarny">' + P('M0 0 C-4 -14 -18 -14 -16 -4 C-18 6 -6 8 0 0Z M0 0 C4 -14 18 -14 16 -4 C18 6 6 8 0 0Z', c, 1.3) + '</g>' + L('M0 -5 V6', '#4a2f5a', 2.2, 1) + '</g></g>'; }
function bezP(p, t) { var u = 1 - t, c = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t], x = 0, y = 0, j; for (j = 0; j < 4; j++) { x += c[j] * p[j * 2]; y += c[j] * p[j * 2 + 1]; } return [x, y]; }
function bezY(p, x) { for (var t = 0, q; t <= 1; t += .005) { q = bezP(p, t); if (q[0] >= x) return q[1]; } return q[1]; }   /* balról jobbra futó íven az adott x-hez tartozó y */
function level(x, y, r, s, c) { return Fo(R(x), R(y), R(r), s, P('M0 0 C5 -12 20 -14 32 -3 C22 9 8 9 0 0Z', c || '#8ecb93', 1.6) + L('M4 -1 C12 -4 20 -4 26 -3', K(c || '#8ecb93'), 1.1, .5)); }
function arnyek(rx) { return '<ellipse cx="0" cy="4" rx="' + rx + '" ry="11" fill="#4a2f6a" opacity=".17"/>'; }

/* 2. tükörfal — (0,0) a közepe, 400 × 350 */
var TUKB = 'M-172 146 V-62 C-172 -118 -134 -142 -95 -142 C-52 -142 -16 -118 -16 -62 V146Z';
function bTukor() {
  var D = ['', '', '', '', ''], i, jb = 'M172 146 V-62 C172 -118 134 -142 95 -142 C52 -142 16 -118 16 -62 V146Z', ki = 'M-196 168 V-66 C-196 -138 -146 -168 -95 -168 C-50 -168 -20 -152 0 -126 C20 -152 50 -168 95 -168 C146 -168 196 -138 196 -66 V168Z';
  D[0] = '<path d="' + ki + '" transform="translate(7,8)" fill="#4a2f6a" opacity=".14"/><path d="' + TUKB + jb + '" fill="#cfc6de"/>' + P(ki + TUKB + jb, ARANY, 2.6) + L('M-184 156 V-64 C-184 -128 -140 -155 -95 -155 C-46 -155 -14 -134 0 -104 C14 -134 46 -155 95 -155 C140 -155 184 -128 184 -64 V156Z', K(ARANY), 1.4, .45) +
    F('M-191 158 V-66 C-190 -132 -144 -163 -97 -164 M-8 140 V-60', 2.6) + P('M-206 160 H206 C212 166 212 176 204 180 H-204 C-212 176 -212 166 -206 160Z', BAL.krem, 2.2) + F('M-198 166 H196', 2.2);
  function uveg(d, e) {
    return '<path d="' + d + '" fill="url(#ta-bt-tukor)" stroke="' + K(ARANY) + '" stroke-width="1.8"/><g clip-path="url(#ta-bt-tuk' + (e < 0 ? 'B' : 'J') + ')">' +
      /* a terem halvány tükörképe: pilaszter, párkány, padló */
      T('M-200 98 H200 V150 H-200Z', '#cdbfe4', .6) + T('M-200 -84 H200 V-74 H-200Z', '#f3cf7a', .55) + T('M' + (e * 140 - 9) + ' -74 H' + (e * 140 + 9) + ' V100 H' + (e * 140 - 9) + 'Z', '#fff6ec', .75) + '<circle cx="' + e * 64 + '" cy="-40" r="74" fill="url(#ta-zt-feny)" opacity=".7"/>' +
      T('M' + (e * 95 - 62) + ' 150 L' + (e * 95 + 24) + ' -150 H' + (e * 95 + 56) + ' L' + (e * 95 - 30) + ' 150Z M' + (e * 95 - 16) + ' 150 L' + (e * 95 + 70) + ' -150 H' + (e * 95 + 80) + ' L' + (e * 95 - 6) + ' 150Z', '#ffffff', .36) + '</g>';
  }
  D[1] = uveg(TUKB, -1); D[2] = uveg(jb, 1);
  D[3] = tuk([[196, 150, 236, 110, 170, 70, 206, 20, 1], [200, 40, 238, 4, 172, -40, 196, -84, -1], [186, -100, 214, -150, 150, -166, 112, -176, 1]].map(function (q) {
    var p = q.slice(0, 8), a = bezP(p, .3), b = bezP(p, .62), c = bezP(p, 1);
    return P(szalag(p, 6.5, 2.4), ARANY, 1.8) + P(szalag([a[0], a[1], a[0] + 22, a[1] - 10, a[0] + 26, a[1] + 18, a[0] + 12, a[1] + 14], 3.4, 1.4), ARANY, 1.4) + level(a[0], a[1], -60, .72, '#f6d98a') + level(b[0], b[1], 160, .66, '#f6d98a') + P(El(R(c[0]), R(c[1]), 5, 5), '#f3b4cb', 1.4);
  }).join('')) + P('M0 -116 C-12 -128 -34 -134 -42 -156 C-46 -172 -28 -180 -20 -168 C-18 -186 -8 -196 0 -206 C8 -196 18 -186 20 -168 C28 -180 46 -172 42 -156 C34 -134 12 -128 0 -116Z', ARANY, 2.2) + F('M-34 -164 C-30 -146 -16 -138 -6 -130 M-8 -186 C-11 -176 -12 -168 -12 -160', 2) + rozsa(0, -154, 1.1, '#f09ab0') + level(10, 150, -20, .8, '#f6d98a') + Fo(0, 0, 0, '-1,1', level(10, 150, -20, .8, '#f6d98a')) + rozsa(0, 150, .8, '#f7c3b4');
  D[4] = '<g clip-path="url(#ta-bt-tukB)"><g opacity=".62"><g transform="translate(-98,146) scale(-1,1)">' + unikornisSVG('bt-tukor', LENYEK[mentes.leny], .74, mentes.profilok[mentes.leny].oltozet) + '</g></g></g><g clip-path="url(#ta-bt-tukJ)">';
  for (i = 0; i < 11; i++) D[4] += '<circle class="zt-lukt" style="animation-delay:-' + R(i * .4) + 's" cx="' + R(28 + vel(i + 21) * 134) + '" cy="' + R(-120 + vel(i + 40) * 236) + '" r="' + R(3.5 + vel(i + 3) * 5) + '" fill="' + ['#fff3b0', '#ffffff', '#ffd9e6'][i % 3] + '"/>';
  D[4] += '</g>' + Sz(-150, -92, 15, 0) + Sz(-40, 30, 11, .9) + Sz(148, -70, 13, 1.6) + Sz(52, 96, 12, .5) + Sz(92, -124, 9, 2.1);
  return { d: D, sor: [0, 1, 2, 4, 3] };
}

/* 3. zenélő hárfa — (0,0) a talp közepe, 220 × 380 */
function bHarfa() {
  var D = ['', '', '', '', ''], i, test = [-44, -34, 8, -84, 62, -186, 98, -286], nyak = [-82, -330, -30, -372, 22, -236, 100, -292], sz = ['#e87f93', '#f3d58a', '#f3d58a', '#6f9ee0', '#f3d58a', '#f3d58a', '#f3d58a'];
  D[0] = arnyek(104) + tuk(P('M40 -22 C66 -26 92 -18 94 -4 C95 6 82 8 78 0 C74 -8 60 -6 46 -4Z', ARANY, 2)) + P('M-92 -4 C-92 -18 -78 -22 -70 -34 H66 C74 -22 88 -18 88 -4 C50 6 -50 6 -92 -4Z', ARANY, 2.5) + P('M-66 -42 H62 C70 -40 70 -32 62 -30 H-66 C-74 -32 -74 -40 -66 -42Z', BAL.krem, 2) + P('M-2 -30 C10 -24 12 -12 -2 -4 C-16 -12 -14 -24 -2 -30Z', '#f3b4cb', 1.7) + F('M-80 -10 C-74 -18 -66 -20 -60 -26 M-60 -38 H40', 2.4);
  /* oszlop: csavart arany, felül levélfejezet */
  D[1] = P('M-96 -40 C-96 -54 -92 -58 -91 -70 V-292 C-92 -304 -98 -310 -98 -322 H-66 C-66 -310 -72 -304 -73 -292 V-70 C-72 -58 -68 -54 -68 -40Z', BAL.krem, 2.4);
  for (i = 0; i < 8; i++) D[1] += P('M-91 ' + (-78 - i * 27) + ' C-86 ' + (-88 - i * 27) + ' -78 ' + (-92 - i * 27) + ' -73 ' + (-94 - i * 27) + ' V' + (-86 - i * 27) + ' C-78 ' + (-84 - i * 27) + ' -86 ' + (-80 - i * 27) + ' -91 ' + (-70 - i * 27) + 'Z', ARANY, 1.3);
  D[1] += P('M-102 -318 C-112 -334 -104 -348 -96 -344 C-98 -356 -88 -366 -82 -374 C-76 -366 -66 -356 -68 -344 C-60 -348 -52 -334 -62 -318 C-72 -310 -92 -310 -102 -318Z', ARANY, 2.2) + F('M-96 -324 C-100 -332 -98 -338 -94 -338 M-84 -364 C-88 -356 -88 -348 -86 -340 M-87 -80 V-286', 2) + P(El(-82, -332, 5, 6), '#8fd0e8', 1.4);
  /* hangszekrény és hullámos nyak */
  D[2] = P(szalag(test, 25, 10), '#d79a72', 2.6) + T(szalag(test.map(function (v, k) { return k % 2 ? v + 4 : v + 6; }), 13, 4), '#6a3a5a', .2) + F(iv(test.map(function (v, k) { return k % 2 ? v - 8 : v - 14; })), 2.6, .6);
  [.22, .5, .76].forEach(function (t, k) { var q = bezP(test, t); D[2] += rozsa(R(q[0] + 3), R(q[1] + 2), .82 - k * .14, '#f3b4cb'); });
  D[2] += P(szalag(nyak, 14, 10), ARANY, 2.5) + F(iv(nyak.map(function (v, k) { return k % 2 ? v - 5 : v; })), 2.4) + P('M86 -304 C98 -322 124 -316 122 -296 C120 -278 98 -274 94 -286 C104 -282 110 -290 106 -296 C102 -302 92 -300 86 -304Z', ARANY, 2);
  for (i = 0; i < 13; i++) {
    var x = -62 + i * 11.6, a = bezY(nyak, x) + 9, b = x < -44 ? -42 : bezY(test, x) - 12;
    D[3] += '<g class="bt-hur" style="animation-delay:-' + R(i * .13) + 's">' + L('M' + R(x) + ' ' + R(a) + ' V' + R(b), '#6a4a5a', 3, .55) + L('M' + R(x) + ' ' + R(a) + ' V' + R(b), sz[i % 7], 1.9, 1) + '</g>' + P(El(R(x), R(a - 4), 2.7, 2.7), BAL.krem, 1);
  }
  function hang(x, y, s, c, k, ket) { return '<g class="bt-hangj" style="animation-delay:-' + k + 's">' + Fo(x, y, 8, s, ket ? P('M-16 12 C-16 4 -4 2 -3 8 V-24 L23 -31 V4 C23 14 8 16 8 8 C8 1 17 0 18 1 V-18 L2 -14 V12 C2 22 -16 22 -16 12Z', c, 1.7) : P('M-10 12 C-10 4 2 2 4 6 V-30 C8 -20 22 -18 18 -2 C17 -10 12 -12 9 -12 V12 C8 22 -10 22 -10 12Z', c, 1.7)) + '</g>'; }
  D[4] = '<circle class="zt-lukt" cx="10" cy="-190" r="190" fill="url(#ta-zt-feny)"/>' + hang(20, -396, 1.1, '#f09ab0', 0, 1) + hang(122, -356, 1, '#8fb8ee', 1.3) + hang(150, -230, 1.2, '#c0a2ea', 2.4, 1) + hang(-138, -300, 1, '#f3bf45', 3.1) + hang(128, -120, .9, '#f09ab0', 1.9) + hang(-136, -170, 1.1, '#8fb8ee', .7, 1);
  return { d: D, sor: [4, 3, 2, 1, 0] };
}

/* 4. rózsalugas — (0,0) a küszöb közepe, 340 × 400; a rács közepe: két láb + félkör */
function lugP(u, r) { var h = 220, q = Math.PI * r, t = u * (2 * h + q); return t < h ? [-r, -t, -90] : t > h + q ? [r, t - 2 * h - q, 90] : [-r * Math.cos((t - h) / r), -h - r * Math.sin((t - h) / r), (t - h) / q * 180 - 90]; }
function bLugas() {
  var D = ['', '', '', '', ''], i, kr = '#fdf3ee', iv2 = function (r, w) { return P('M' + (-r - w) + ' 0 V-220 A' + (r + w) + ' ' + (r + w) + ' 0 0 1 ' + (r + w) + ' -220 V0 H' + (r - w) + ' V-220 A' + (r - w) + ' ' + (r - w) + ' 0 0 0 ' + (-r + w) + ' -220 V0Z', kr, 1.9); };
  D[0] = arnyek(176);
  for (i = 1; i < 26; i++) { var a = lugP(i / 26, 156), b = lugP((i - 1) / 26, 116), c = lugP((i - 1) / 26, 156), d = lugP(i / 26, 116); D[0] += [[a, b], [c, d]].map(function (q) { var v = 'M' + R(q[0][0]) + ' ' + R(q[0][1]) + ' L' + R(q[1][0]) + ' ' + R(q[1][1]); return L(v, K(kr), 5.6, .75) + L(v, kr, 3.2, 1); }).join(''); }
  D[0] += iv2(158, 6) + iv2(114, 5) + tuk(P('M100 6 C100 -8 106 -12 108 -20 H164 C166 -12 172 -8 172 6Z', BAL.krem, 2.2) + F('M110 -14 H158', 2)) + P('M0 -420 C10 -410 14 -402 10 -392 C22 -392 22 -376 8 -376 H-8 C-22 -376 -22 -392 -10 -392 C-14 -402 -10 -410 0 -420Z', ARANY, 2) + F('M-152 -10 V-220 C-150 -300 -90 -364 -10 -372', 2.4);
  /* indák: két egymást keresztező, elvékonyodó hajtás */
  function inda(fel, f) { for (var s = '', k = 0, n = 13; k < n; k++) { var u0 = k / n / 2, u1 = (k + 1) / n / 2, m = [u0, u0 + (u1 - u0) * .35, u0 + (u1 - u0) * .65, u1].map(function (u, j) { var r = 136 + ((k + f) % 2 ? 1 : -1) * [-19, -21, 21, 19][j], q = lugP(u, 136), z = lugP(u, r); return u < .256 ? [z[0], q[1]] : z; }); s += P(szalag([m[0][0], m[0][1], m[1][0], m[1][1], m[2][0], m[2][1], m[3][0], m[3][1]], 6 - k * .3, 5.7 - k * .3), '#7dbb84', 1.4); } return s; }
  D[1] = tuk(inda(1, 0) + inda(1, 1));
  for (i = 0; i < 62; i++) { var q = lugP((i + .5) / 62, 136 + (vel(i + 5) - .5) * 60); D[2] += level(q[0], q[1], q[2] + (vel(i + 9) - .5) * 250, .8 + vel(i) * .45, ['#8ecb93', '#a6d99c', '#74b98c'][i % 3]); }
  for (i = 0; i < 23; i++) { var w = lugP((i + .5) / 23, 136 + (i % 2 ? 17 : -17) + (vel(i + 2) - .5) * 14); D[3] += rozsa(R(w[0]), R(w[1]), R((1.05 + vel(i + 31) * .5) * 10) / 10, ['#f09ab0', '#f7c3b4', '#fbe3e0', '#e87f93'][i % 4]); }
  [[-62, -304, 38], [0, -330, 56], [62, -304, 38]].forEach(function (g, k) { D[3] += '<g transform="translate(' + g[0] + ',' + g[1] + ')"><g class="zt-leng" style="animation-delay:-' + k + 's">' + P(szalag([0, 0, 5, g[2] * .3, -5, g[2] * .7, 0, g[2]], 2.6, 1.2), '#7dbb84', 1.2) + level(0, g[2] * .5, 30, .5) + rozsa(0, g[2] + 6, .9, '#f7c3b4') + '</g></g>'; });
  D[4] = '<ellipse class="zt-lukt" cx="0" cy="-170" rx="120" ry="180" fill="url(#ta-zt-feny)"/>' + [[-52, -196, '#f3a8c8', 0, 1.5], [44, -250, '#a9c8f3', 2.6, 1.3], [8, -126, '#f7cf7a', 4.8, 1.4], [-190, -270, '#c9a8e6', 6.4, 1.2], [186, -150, '#f3a8c8', 1.4, 1.3]].map(function (l) { return Fo(l[0], l[1], 0, l[4], lepke(0, 0, l[2], l[3])); }).join('') + Sz(-70, -120, 9, .4) + Sz(64, -164, 10, 1.5) + Sz(0, -230, 8, 2.2);
  return { d: D, sor: [0, 1, 2, 3, 4] };
}

/* 5. maszkos állvány — (0,0) a talp közepe, 260 × 400 */
function bMaszk() {
  var D = ['', '', '', '', ''], sz = function (p, c) { return P(szalag(p, 6, 4), c, 1.6); };
  D[0] = arnyek(96) + tuk(P(szalag([8, -54, 20, -10, 60, -38, 88, -6], 8, 5), ARANY, 2) + P(El(90, -5, 8, 8), ARANY, 1.8)) + P('M-9 -40 C-16 -52 -12 -62 -8 -70 V-300 H8 V-70 C12 -62 16 -52 9 -40 C4 -30 -4 -30 -9 -40Z', BAL.krem, 2.3) + P('M-14 -126 H14 C18 -120 18 -114 14 -108 H-14 C-18 -114 -18 -120 -14 -126Z', ARANY, 1.8) + F('M-4 -76 V-290', 2.2);
  D[0] += tuk(P(szalag([4, -262, 34, -306, 84, -306, 92, -262], 7, 4.4), ARANY, 2) + P(El(92, -258, 7, 7), ARANY, 1.7)) + P('M-12 -300 C-18 -312 -8 -318 0 -336 C8 -318 18 -312 12 -300 C6 -294 -6 -294 -12 -300Z', ARANY, 2) + F('M-6 -306 C-6 -314 -2 -320 0 -324', 1.8);
  D[1] = L('M-92 -262 L-70 -206', BOR, 3, 1) + Fo(-70, -152, -6, 1.06, rokaMaszk());
  D[2] = L('M92 -262 L72 -226', '#8a72c8', 3, 1) + Fo(72, -178, 6, 1.02, bagolyMaszk());
  D[3] = toll(-10, -300, -34, .98, '#f3a8c0') + toll(10, -300, 30, .98, '#9fc4f2') + toll(0, -304, -2, 1.12, '#fdf3ee') + toll(-118, -226, -38, .52, '#f7cf7a') + toll(132, -240, 44, .52, '#f3a8c0') + P(El(0, -302, 10, 10), '#e87f93', 1.8) + T(El(-3, -306, 3, 3), '#ffffff', .85);
  D[4] = '<g class="zt-leng">' + sz([-122, -178, -146, -130, -104, -96, -128, -44], '#e87f93') + sz([-116, -178, -120, -136, -92, -110, -106, -70], '#f7b9c6') + '</g><g class="zt-leng" style="animation-delay:-1.4s">' + sz([128, -196, 150, -146, 108, -108, 132, -52], '#7fa8ea') + sz([122, -196, 124, -150, 98, -122, 112, -80], '#bcd3f8') + '</g><g class="zt-leng" style="animation-delay:-2.3s">' + sz([-4, -114, -26, -88, 4, -70, -16, -34], '#c9a8e6') + sz([4, -114, 24, -90, -2, -66, 18, -30], '#e2cdf6') + '</g>' + P('M0 -116 C-16 -136 -30 -120 -20 -110 C-14 -106 -6 -110 0 -116Z M0 -116 C16 -136 30 -120 20 -110 C14 -106 6 -110 0 -116Z', '#c9a8e6', 1.8) + Sz(-34, -232, 10, .2) + Sz(128, -286, 11, 1.1) + Sz(0, -420, 10, 1.9);
  return { d: D, sor: [3, 0, 1, 2, 4] };
}

/* 6. szökőkút — (0,0) a medence alja, 340 × 350 */
function hattyu() {
  return P('M-38 -14 C-66 -34 -44 -58 -32 -72 C-24 -82 -24 -98 -36 -100 C-44 -101 -50 -96 -52 -92 C-60 -94 -58 -114 -40 -116 C-14 -118 -6 -92 -16 -72 C-24 -56 -30 -46 -18 -40 C4 -34 26 -50 58 -66 C56 -36 44 -4 18 4 C-4 10 -26 4 -38 -14Z', '#fdf8fb', 2.5, '#6a5a86') + T('M-38 -14 C-26 4 -4 10 18 4 C44 -4 56 -36 58 -66 C48 -24 18 -6 -38 -14Z', '#a99ad8', .38) +
    P('M-12 -32 C4 -48 30 -54 48 -82 C56 -50 44 -14 12 -8 C-6 -6 -18 -18 -12 -32Z', '#fdf8fb', 2, '#6a5a86') + L('M2 -20 C20 -24 34 -38 42 -56 M10 -12 C28 -18 40 -32 47 -48', '#8a7ab0', 1.5, .6) + P('M-50 -105 C-60 -104 -70 -98 -74 -92 C-66 -89 -56 -91 -50 -94Z', '#f2a24f', 1.6) + T(El(-42, -105, 2.4, 3), '#3b2a56') + F('M-34 -110 C-24 -106 -20 -92 -25 -80', 2.4, .9) + P('M-44 -116 L-48 -130 L-40 -124 L-35 -134 L-31 -123 L-22 -127 L-27 -114Z', ARANY, 1.5);
}
function bKut() {
  var D = ['', '', '', '', ''], ko = '#efe3ea', viz = '#8fcdec', i;
  D[0] = arnyek(170) + P('M-164 -62 C-160 -26 -128 -18 -118 2 C-60 14 60 14 118 2 C128 -18 160 -26 164 -62Z', ko, 2.6) + tuk(L('M34 -44 C32 -24 28 -6 26 8 M92 -46 C88 -26 76 -10 70 5', K(ko), 1.6, .35) + P('M62 -38 C72 -48 84 -38 74 -28 C70 -24 66 -20 62 -14 C58 -20 54 -24 50 -28 C40 -38 52 -48 62 -38Z', ARANY, 1.5)) + P('M0 -40 C10 -50 22 -40 12 -30 C8 -26 4 -22 0 -16 C-4 -22 -8 -26 -12 -30 C-22 -40 -10 -50 0 -40Z', ARANY, 1.5) + P(El(0, -64, 170, 30), BAL.krem, 2.4) + P(El(0, -66, 152, 23), viz, 2) + F('M-158 -58 C-130 -44 -80 -38 -20 -36 M-100 -70 C-70 -62 -30 -60 0 -61', 2.6);
  D[1] = P(El(0, -62, 40, 9), '#b9e2f5', 1.4) + P('M-30 -62 C-28 -78 -14 -80 -13 -94 C-12 -108 -24 -116 -20 -132 C-17 -144 -12 -146 -14 -160 H14 C12 -146 17 -144 20 -132 C24 -116 12 -108 13 -94 C14 -80 28 -78 30 -62 C16 -56 -16 -56 -30 -62Z', ko, 2.4) + P('M-17 -102 H17 C20 -98 20 -94 17 -90 H-17 C-20 -94 -20 -98 -17 -102Z', ARANY, 1.6) + F('M-13 -134 C-16 -122 -8 -112 -8 -104 M-20 -68 C-16 -78 -9 -80 -8 -88', 2.4);
  D[2] = P('M-92 -188 C-84 -164 -44 -152 0 -152 C44 -152 84 -164 92 -188Z', ko, 2.5) + tuk(L('M18 -156 C20 -168 22 -176 22 -184 M50 -162 C56 -172 60 -178 62 -186', K(ko), 1.5, .35)) + P(El(0, -188, 96, 16), BAL.krem, 2.3) + P(El(0, -189, 83, 11.5), viz, 1.8) + F('M-88 -184 C-70 -174 -40 -170 -10 -169', 2.4);
  D[3] = P('M-34 -190 C-30 -200 30 -200 34 -190 C20 -184 -20 -184 -34 -190Z', ARANY, 1.7) + Fo(0, -194, 0, .98, hattyu());
  function sugar(p, w, k) { return P(szalag(p, w, w * 1.5), '#b5e2f7', 1.3, '#5f9cc8') + '<path class="bt-foly" style="animation-delay:-' + k + 's" d="' + iv(p) + '" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="12 15" opacity=".95"/>'; }
  D[4] = tuk(sugar([88, -184, 122, -180, 132, -126, 130, -68], 5, .2) + sugar([58, -178, 86, -164, 92, -112, 90, -54], 5.4, .7)) + sugar([-26, -174, -40, -152, -44, -100, -42, -48], 5, 1.1) + sugar([26, -174, 40, -152, 44, -100, 42, -48], 5, .4) + sugar([-72, -286, -98, -292, -100, -238, -80, -194], 2.4, .9);
  [[-130, -68, 26], [130, -68, 26], [-90, -54, 24], [90, -54, 24], [-42, -48, 24], [42, -48, 24]].forEach(function (q, k) { D[4] += '<ellipse class="zt-lukt" style="animation-delay:-' + k * .5 + 's" cx="' + q[0] + '" cy="' + q[1] + '" rx="' + q[2] + '" ry="6" fill="none" stroke="#ffffff" stroke-width="2.6"/>'; });
  for (i = 0; i < 9; i++) D[4] += P(El(R(-120 + vel(i + 4) * 240), R(-84 - vel(i + 14) * 80), 2.8, 3.8), '#b5e2f7', 1, '#5f9cc8');
  D[4] += Sz(-112, -150, 10, .3) + Sz(108, -118, 12, 1.2) + Sz(6, -214, 9, 2) + Sz(-64, -70, 9, 1.6);
  return { d: D, sor: [0, 1, 2, 3, 4] };
}

/* 7. bársonyfüggöny — (0,0) a közepe, 420 × 400; a 4. elem összeköti a szárnyakat, az 5. mögött kigyúl az ég */
function bFuggony(n, r) {
  var D = ['', '', '', '', ''], c = BOR, i, ab = 'M-104 176 V-70 C-104 -136 -54 -160 0 -160 C54 -160 104 -136 104 -70 V176Z';
  D[0] = P('M-122 190 V-70 C-122 -150 -62 -178 0 -178 C62 -178 122 -150 122 -70 V190Z' + ab, BAL.krem, 2.3) + '<path d="' + ab + '" fill="#dcd8ee" stroke="' + K(ARANY) + '" stroke-width="1.8"/>' + P('M-204 -182 H204 C210 -178 210 -170 204 -166 H-204 C-210 -170 -210 -178 -204 -182Z', ARANY, 2.2) + tuk(P('M208 -192 C224 -190 232 -174 222 -162 C216 -154 204 -158 204 -166 V-182 C204 -188 204 -192 208 -192Z', ARANY, 2) + P(El(216, -174, 4.6, 5), '#e87f93', 1.3)) + F('M-196 -178 H196 M-114 182 V-70 C-112 -140 -64 -168 -12 -172', 2.4);
  function allo() {   /* leengedve */
    return P('M-2 -172 H196 C200 -60 192 80 200 190 C186 198 176 186 164 194 C150 200 140 188 126 194 C112 200 100 188 88 194 C74 200 62 188 48 194 C34 200 22 190 -2 194 C2 80 -2 -60 -2 -172Z', c, 2.6) + [26, 64, 102, 140, 176].map(function (x, k) { return T('M' + x + ' -170 C' + (x + 12) + ' -60 ' + (x - 2) + ' 70 ' + (x + 10) + ' 192 C' + (x + 18) + ' 196 ' + (x + 22) + ' 192 ' + (x + 24) + ' 190 C' + (x + 14) + ' 70 ' + (x + 22) + ' -60 ' + (x + 8) + ' -170Z', '#4a1f4a', .2) + F('M' + (x - 8) + ' -160 C' + (x - 2) + ' -50 ' + (x - 12) + ' 70 ' + (x - 4) + ' 178', 2.4, .38); }).join('');
  }
  function kotott() {   /* oldalra kötve: fent széles, a zsinórnál keskeny, lent kinyílik */
    return P('M4 -172 H200 C204 -100 206 -30 202 34 C200 60 214 130 208 190 C194 198 184 186 172 194 C158 200 150 188 136 192 C138 130 154 80 160 50 C130 20 40 -40 4 -172Z', c, 2.6) + T('M60 -170 C80 -80 150 0 168 40 C174 10 110 -80 92 -170Z M120 -170 C130 -90 172 -20 180 36 C188 0 160 -90 148 -170Z M166 56 C160 100 150 150 152 193 C162 192 166 192 170 194 C168 150 176 100 178 56Z M188 56 C188 100 192 150 192 192 C198 194 204 192 207 190 C212 140 200 90 198 56Z', '#4a1f4a', .2) + F('M24 -160 C50 -80 110 -20 158 24 M106 -162 C118 -90 160 -30 174 20 M184 -162 C190 -90 194 -30 192 20 M160 80 C152 120 146 150 144 180 M184 80 C182 120 184 150 182 180', 2.4, .42);
  }
  var b = n > 3 ? kotott() : allo();
  D[1] = '<g transform="scale(-1,1)">' + b + '</g>'; D[2] = b;
  D[3] = tuk(P(szalag([144, 30, 160, 60, 190, 62, 212, 34], 6, 6), ARANY, 1.9) + L('M152 42 l6 8 M166 50 l5 8 M182 51 l3 8 M196 46 l1 8', K(ARANY), 1.4, .5) + P(szalag([160, 54, 150, 74, 158, 84, 152, 98], 3, 2.4), ARANY, 1.3) + '<g transform="translate(152,96)"><g class="zt-leng">' + P(El(0, 4, 8, 8), ARANY, 1.7) + P('M-8 11 C-11 26 -12 38 -13 48 C-5 53 5 53 13 48 C12 38 11 26 8 11Z', '#f6cf6a', 1.7) + L('M-4 16 L-6 47 M0 16 V49 M4 16 L6 47', K(ARANY), 1.1, .5) + '</g></g>');
  /* fodros drapéria felül */
  D[3] += [-140, 0, 140].map(function (x) { return P('M' + (x - 72) + ' -174 H' + (x + 72) + ' C' + (x + 56) + ' -126 ' + (x + 26) + ' -112 ' + x + ' -112 C' + (x - 26) + ' -112 ' + (x - 56) + ' -126 ' + (x - 72) + ' -174Z', mix(E.csere(c), '#ffffff', .1), 2.2) + L('M' + (x - 60) + ' -148 C' + (x - 46) + ' -122 ' + (x - 24) + ' -113 ' + x + ' -113 C' + (x + 24) + ' -113 ' + (x + 46) + ' -122 ' + (x + 60) + ' -148', ARANY, 4, 1) + L('M' + (x - 44) + ' -170 C' + (x - 34) + ' -144 ' + (x - 16) + ' -134 ' + x + ' -134 C' + (x + 16) + ' -134 ' + (x + 34) + ' -144 ' + (x + 44) + ' -170', K(c), 1.6, .35); }).join('');
  if (r) {   /* a kertben az ablak a reggelt mutatja (kint már van hold) */
    D[4] = '<path d="' + ab + '" fill="url(#ta-bt-eg)"/><g clip-path="url(#ta-bt-abl)"><circle class="zt-lukt" cx="0" cy="40" r="120" fill="url(#ta-zt-feny)"/>' + P(El(0, 46, 34, 34), '#fbd77a', 2) + '<g class="zt-uszik">' + B.felho(-34, -26, .62, .95) + B.felho(46, -62, .5, .9) + '</g>' + T('M-110 176 V84 C-70 56 -40 78 -8 92 C30 72 70 54 110 80 V176Z', '#a9d795') + T('M-110 176 V122 C-50 98 30 124 110 108 V176Z', '#8cc97c') + [[-70, 150], [-38, 138], [-8, 158], [28, 142], [62, 160], [84, 140]].map(function (q, i) { return rozsa(q[0], q[1], .5, i % 2 ? '#f6a5c0' : '#fce49a'); }).join('');
  } else {
    D[4] = '<path d="' + ab + '" fill="url(#ta-bt-ej)"/><g clip-path="url(#ta-bt-abl)"><circle class="zt-lukt" cx="34" cy="-30" r="74" fill="url(#ta-zt-feny)" opacity=".8"/>' + Fo(-8, 54, 0, 1, P('M38 -112 C14 -104 10 -70 34 -58 C50 -50 68 -58 74 -70 C50 -66 34 -86 38 -112Z', '#fbe3a0', 1.6)) + T('M-110 176 V96 C-70 70 -40 92 -8 104 C30 84 70 66 110 92 V176Z', '#6f6bb4', .8) + T('M-110 176 V128 C-50 106 30 130 110 116 V176Z', '#57559c', .9);
    for (i = 0; i < 26; i++) D[4] += Sz(R(-98 + vel(i + 7) * 196), R(-146 + vel(i + 51) * 216), R(3 + vel(i + 2) * 5), R(vel(i) * 3));
  }
  D[4] += '</g>' + L('M0 -160 V176 M-104 8 H104', K(BAL.krem), 5.6, .8) + L('M0 -160 V176 M-104 8 H104', BAL.krem, 3.4, 1);
  return { d: D, sor: [0, 4, 1, 2, 3] };
}

/* a két rajz-átmenet és a kivágások (a BT_RAJZ.defs mellé) */
var DEFS = '<defs><linearGradient id="ta-bt-tukor" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#f4faff"/><stop offset=".5" stop-color="#cfe3f6"/><stop offset="1" stop-color="#c9c2ea"/></linearGradient><linearGradient id="ta-bt-ej" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d4f9e"/><stop offset=".6" stop-color="#7f78c4"/><stop offset="1" stop-color="#c79ccc"/></linearGradient><clipPath id="ta-bt-tukB"><path d="M-172 146 V-62 C-172 -118 -134 -142 -95 -142 C-52 -142 -16 -118 -16 -62 V146Z"/></clipPath><clipPath id="ta-bt-tukJ"><path d="M172 146 V-62 C172 -118 134 -142 95 -142 C52 -142 16 -118 16 -62 V146Z"/></clipPath><clipPath id="ta-bt-abl"><path d="M-104 176 V-70 C-104 -136 -54 -160 0 -160 C54 -160 104 -136 104 -70 V176Z"/></clipPath></defs>', RAJZ = [bTukor, bHarfa, bLugas, bMaszk, bKut, bFuggony];
/* a függöny szárnyai 3 darabig leengedve, a zsinórtól megkötve; a kész tárgy: n = 5 */
function targy(k, n, r) { return RAJZ[k - 2](n || 5, r); }
targy.defs = DEFS;
return targy;
})(ZT_RAJZ.eszkoz, BT_RAJZ.eszkoz);
