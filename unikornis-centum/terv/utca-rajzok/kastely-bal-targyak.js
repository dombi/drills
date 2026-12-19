/* 💃 Bálterem — a 2–8. tárgy, a széles terem, a 2. rész (kerti bál este), a 7. csarnok-ajtó jele, kétféle fejdísz, összecsukott ágrajz (rajzforrás, 2026-12-19).
   Sorrend: kastely-rajz, -kint, -targyak, -csarnok, -bal, majd ez. Minden tárgy: { d: 5 darab, sor: rajzolási sorrend, nev, dn, vb }. */
function tuk(f) { return f + '<g transform="scale(-1,1)">' + f + '</g>'; }
function bezP(p, t) { var u = 1 - t, c = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t], x = 0, y = 0, j; for (j = 0; j < 4; j++) { x += c[j] * p[j * 2]; y += c[j] * p[j * 2 + 1]; } return [x, y]; }
function bezY(p, x) { for (var t = 0, q; t <= 1; t += .005) { q = bezP(p, t); if (q[0] >= x) return q[1]; } return q[1]; }   /* balról jobbra futó íven az adott x-hez tartozó y */
function level(x, y, r, s, c) { return Fo(R(x), R(y), R(r), s, P('M0 0 C5 -12 20 -14 32 -3 C22 9 8 9 0 0Z', c || '#8ecb93', 1.6) + L('M4 -1 C12 -4 20 -4 26 -3', K(c || '#8ecb93'), 1.1, .5)); }
function arnyek(rx) { return '<ellipse cx="0" cy="4" rx="' + rx + '" ry="11" fill="#4a2f6a" opacity=".17"/>'; }
var BALR = 1;   /* melyik részben vagyunk: a 2. részben mást látni a kertajtón át */

/* 2. tükörfal — (0,0) a közepe, 400 × 350 */
var TUKB = 'M-172 146 V-62 C-172 -118 -134 -142 -95 -142 C-52 -142 -16 -118 -16 -62 V146Z';
function bTukor() {
  var D = ['', '', '', '', ''], i, jb = 'M172 146 V-62 C172 -118 134 -142 95 -142 C52 -142 16 -118 16 -62 V146Z', ki = 'M-196 168 V-66 C-196 -138 -146 -168 -95 -168 C-50 -168 -20 -152 0 -126 C20 -152 50 -168 95 -168 C146 -168 196 -138 196 -66 V168Z';
  D[0] = '<path d="' + ki + '" transform="translate(7,8)" fill="#4a2f6a" opacity=".14"/><path d="' + TUKB + jb + '" fill="#cfc6de"/>' + P(ki + TUKB + jb, ARANY, 2.6) + L('M-184 156 V-64 C-184 -128 -140 -155 -95 -155 C-46 -155 -14 -134 0 -104 C14 -134 46 -155 95 -155 C140 -155 184 -128 184 -64 V156Z', K(ARANY), 1.4, .45) +
    F('M-191 158 V-66 C-190 -132 -144 -163 -97 -164 M-8 140 V-60', 2.6) + P('M-206 160 H206 C212 166 212 176 204 180 H-204 C-212 176 -212 166 -206 160Z', BAL.krem, 2.2) + F('M-198 166 H196', 2.2);
  function uveg(d, e) {
    return '<path d="' + d + '" fill="url(#kbTukor)" stroke="' + K(ARANY) + '" stroke-width="1.8"/><g clip-path="url(#kbTuk' + (e < 0 ? 'B' : 'J') + ')">' +
      /* a terem halvány tükörképe: pilaszter, párkány, padló */
      T('M-200 98 H200 V150 H-200Z', '#cdbfe4', .6) + T('M-200 -84 H200 V-74 H-200Z', '#f3cf7a', .55) + T('M' + (e * 140 - 9) + ' -74 H' + (e * 140 + 9) + ' V100 H' + (e * 140 - 9) + 'Z', '#fff6ec', .75) + '<circle cx="' + e * 64 + '" cy="-40" r="74" fill="url(#kzFeny)" opacity=".7"/>' +
      T('M' + (e * 95 - 62) + ' 150 L' + (e * 95 + 24) + ' -150 H' + (e * 95 + 56) + ' L' + (e * 95 - 30) + ' 150Z M' + (e * 95 - 16) + ' 150 L' + (e * 95 + 70) + ' -150 H' + (e * 95 + 80) + ' L' + (e * 95 - 6) + ' 150Z', '#ffffff', .36) + '</g>';
  }
  D[1] = uveg(TUKB, -1); D[2] = uveg(jb, 1);
  D[3] = tuk([[196, 150, 236, 110, 170, 70, 206, 20, 1], [200, 40, 238, 4, 172, -40, 196, -84, -1], [186, -100, 214, -150, 150, -166, 112, -176, 1]].map(function (q) {
    var p = q.slice(0, 8), a = bezP(p, .3), b = bezP(p, .62), c = bezP(p, 1);
    return P(szalag(p, 6.5, 2.4), ARANY, 1.8) + P(szalag([a[0], a[1], a[0] + 22, a[1] - 10, a[0] + 26, a[1] + 18, a[0] + 12, a[1] + 14], 3.4, 1.4), ARANY, 1.4) + level(a[0], a[1], -60, .72, '#f6d98a') + level(b[0], b[1], 160, .66, '#f6d98a') + P(El(R(c[0]), R(c[1]), 5, 5), '#f3b4cb', 1.4);
  }).join('')) + P('M0 -116 C-12 -128 -34 -134 -42 -156 C-46 -172 -28 -180 -20 -168 C-18 -186 -8 -196 0 -206 C8 -196 18 -186 20 -168 C28 -180 46 -172 42 -156 C34 -134 12 -128 0 -116Z', ARANY, 2.2) + F('M-34 -164 C-30 -146 -16 -138 -6 -130 M-8 -186 C-11 -176 -12 -168 -12 -160', 2) + rozsa(0, -154, 1.1, '#f09ab0') + level(10, 150, -20, .8, '#f6d98a') + Fo(0, 0, 0, '-1,1', level(10, 150, -20, .8, '#f6d98a')) + rozsa(0, 150, .8, '#f7c3b4');
  D[4] = '<g clip-path="url(#kbTukB)"><g opacity=".62"><use href="#kzUniF" transform="translate(-98,146) scale(-.98,.98)"/></g></g><g clip-path="url(#kbTukJ)">';
  for (i = 0; i < 11; i++) D[4] += '<circle class="lukt" style="animation-delay:-' + R(i * .4) + 's" cx="' + R(28 + vel(i + 21) * 134) + '" cy="' + R(-120 + vel(i + 40) * 236) + '" r="' + R(3.5 + vel(i + 3) * 5) + '" fill="' + ['#fff3b0', '#ffffff', '#ffd9e6'][i % 3] + '"/>';
  D[4] += '</g>' + Sz(-150, -92, 15, 0) + Sz(-40, 30, 11, .9) + Sz(148, -70, 13, 1.6) + Sz(52, 96, 12, .5) + Sz(92, -124, 9, 2.1);
  return { d: D, sor: [0, 1, 2, 4, 3], nev: 'Tükörfal', dn: ['Keret', 'Bal tükör', 'Jobb tükör', 'Aranyindák', 'Csillogás'], vb: '-250 -226 500 432' };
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
    D[3] += '<g class="hur" style="animation-delay:-' + R(i * .13) + 's">' + L('M' + R(x) + ' ' + R(a) + ' V' + R(b), '#6a4a5a', 3, .55) + L('M' + R(x) + ' ' + R(a) + ' V' + R(b), sz[i % 7], 1.9, 1) + '</g>' + P(El(R(x), R(a - 4), 2.7, 2.7), BAL.krem, 1);
  }
  function hang(x, y, s, c, k, ket) { return '<g class="hangj" style="animation-delay:-' + k + 's">' + Fo(x, y, 8, s, ket ? P('M-16 12 C-16 4 -4 2 -3 8 V-24 L23 -31 V4 C23 14 8 16 8 8 C8 1 17 0 18 1 V-18 L2 -14 V12 C2 22 -16 22 -16 12Z', c, 1.7) : P('M-10 12 C-10 4 2 2 4 6 V-30 C8 -20 22 -18 18 -2 C17 -10 12 -12 9 -12 V12 C8 22 -10 22 -10 12Z', c, 1.7)) + '</g>'; }
  D[4] = '<circle class="lukt" cx="10" cy="-190" r="190" fill="url(#kzFeny)"/>' + hang(20, -396, 1.1, '#f09ab0', 0, 1) + hang(122, -356, 1, '#8fb8ee', 1.3) + hang(150, -230, 1.2, '#c0a2ea', 2.4, 1) + hang(-138, -300, 1, '#f3bf45', 3.1) + hang(128, -120, .9, '#f09ab0', 1.9) + hang(-136, -170, 1.1, '#8fb8ee', .7, 1);
  return { d: D, sor: [4, 3, 2, 1, 0], nev: 'Zenélő hárfa', dn: ['Talp', 'Oszlop', 'Nyak', 'Húrok', 'Magától megszólal'], vb: '-215 -440 430 462' };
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
  [[-62, -304, 38], [0, -330, 56], [62, -304, 38]].forEach(function (g, k) { D[3] += '<g transform="translate(' + g[0] + ',' + g[1] + ')"><g class="leng" style="animation-delay:-' + k + 's">' + P(szalag([0, 0, 5, g[2] * .3, -5, g[2] * .7, 0, g[2]], 2.6, 1.2), '#7dbb84', 1.2) + level(0, g[2] * .5, 30, .5) + rozsa(0, g[2] + 6, .9, '#f7c3b4') + '</g></g>'; });
  D[4] = '<ellipse class="lukt" cx="0" cy="-170" rx="120" ry="180" fill="url(#kzFeny)"/>' + [[-52, -196, '#f3a8c8', 0, 1.5], [44, -250, '#a9c8f3', 2.6, 1.3], [8, -126, '#f7cf7a', 4.8, 1.4], [-190, -270, '#c9a8e6', 6.4, 1.2], [186, -150, '#f3a8c8', 1.4, 1.3]].map(function (l) { return Fo(l[0], l[1], 0, l[4], lepke(0, 0, l[2], l[3])); }).join('') + Sz(-70, -120, 9, .4) + Sz(64, -164, 10, 1.5) + Sz(0, -230, 8, 2.2);
  return { d: D, sor: [0, 1, 2, 3, 4], nev: 'Rózsalugas', dn: ['Rácsív', 'Indák', 'Levelek', 'Rózsák', 'Lepkék'], vb: '-235 -436 470 458' };
}

/* 5. maszkos állvány — (0,0) a talp közepe, 260 × 400 */
function rokaMaszk() {
  var c = '#f09a5e';
  return P('M0 40 C-10 30 -26 18 -44 12 C-64 4 -68 -20 -62 -36 L-64 -86 C-48 -78 -34 -64 -26 -50 C-10 -56 10 -56 26 -50 C34 -64 48 -78 64 -86 L62 -36 C68 -20 64 4 44 12 C26 18 10 30 0 40Z M-42 -18 C-34 -32 -16 -26 -12 -10 C-22 -4 -36 -6 -42 -18Z M42 -18 C34 -32 16 -26 12 -10 C22 -4 36 -6 42 -18Z', c, 2.5) +
    tuk(P('M58 -74 C50 -68 42 -60 36 -50 C44 -46 52 -42 56 -36Z', '#fbd7c4', 1.5)) + P('M0 38 C-10 28 -26 17 -44 10 C-54 6 -60 -2 -62 -10 C-46 2 -20 2 -7 -4 C-3 6 3 6 7 -4 C20 2 46 2 62 -10 C60 -2 54 6 44 10 C26 17 10 28 0 38Z', '#fff4ea', 1.7) + P('M-8 26 C-6 20 6 20 8 26 C8 34 3 40 0 42 C-3 40 -8 34 -8 26Z', '#5a3a58', 1.5) +
    tuk(L('M46 -19 C36 -38 14 -31 9 -10', ARANY, 3, 1)) + P('M0 -48 L6 -36 L0 -24 L-6 -36Z', ARANY, 1.5) + F('M-56 -34 C-58 -24 -57 -16 -53 -10 M-58 -74 L-56 -44', 2.4);
}
function bagolyMaszk() {
  var c = '#a98fe0', s = P('M0 42 C-8 30 -16 26 -24 28 C-54 32 -70 6 -64 -20 C-63 -38 -68 -56 -76 -72 C-54 -70 -34 -62 -22 -50 C-8 -55 8 -55 22 -50 C34 -62 54 -70 76 -72 C68 -56 63 -38 64 -20 C70 6 54 32 24 28 C16 26 8 30 0 42Z M-45 -10 C-45 -23 -17 -23 -17 -10 C-17 3 -45 3 -45 -10Z M45 -10 C45 -23 17 -23 17 -10 C17 3 45 3 45 -10Z', c, 2.5);
  s += tuk(P('M31 -36 C48 -36 57 -24 57 -10 C57 6 46 16 31 16 C16 16 6 6 6 -10 C6 -24 16 -36 31 -36Z M45 -10 C45 -23 17 -23 17 -10 C17 3 45 3 45 -10Z', '#f6ecff', 1.8) + L('M31 -32 V-25 M47 -27 L42 -21 M15 -27 L20 -21 M53 -10 H48 M47 8 L42 3', K(c), 1.4, .45) + L('M46 -10 C46 -25 16 -25 16 -10 C16 5 46 5 46 -10Z', ARANY, 2.6, 1) + P('M68 -66 C54 -62 42 -54 33 -42 C44 -44 54 -42 60 -36 C62 -46 64 -56 68 -66Z', mix(c, '#4a2f7a', .25), 1.5));
  return s + P('M0 -8 C9 -2 10 12 0 26 C-10 12 -9 -2 0 -8Z', ARANY, 1.8) + F('M-2 0 C-5 6 -4 12 -2 17 M-70 -66 C-64 -52 -62 -40 -62 -26', 2.2) + tuk(L('M26 22 q5 5 10 0 q5 4 10 -2', K(c), 1.5, .55));
}
function toll(x, y, r, s, c) { return Fo(x, y, r, s, P('M0 0 C-12 -28 -24 -58 -18 -94 C-13 -120 8 -138 30 -132 C43 -128 45 -113 36 -109 C42 -101 35 -93 27 -96 C32 -86 24 -78 17 -82 C21 -70 14 -62 8 -66 C12 -52 8 -44 3 -46 C5 -30 3 -12 0 0Z', c, 2) + L('M0 0 C-4 -34 -10 -66 -4 -94 C0 -110 12 -122 28 -122', K(c), 1.6, .55) + L('M-7 -62 L-17 -78 M-6 -84 L-14 -100 M-2 -102 L-4 -116 M-5 -70 L6 -74 M-4 -90 L12 -90 M4 -106 L22 -104', K(c), 1.1, .35) + F('M-14 -88 C-10 -110 6 -126 24 -127', 2.4)); }
function bMaszk() {
  var D = ['', '', '', '', ''], sz = function (p, c) { return P(szalag(p, 6, 4), c, 1.6); };
  D[0] = arnyek(96) + tuk(P(szalag([8, -54, 20, -10, 60, -38, 88, -6], 8, 5), ARANY, 2) + P(El(90, -5, 8, 8), ARANY, 1.8)) + P('M-9 -40 C-16 -52 -12 -62 -8 -70 V-300 H8 V-70 C12 -62 16 -52 9 -40 C4 -30 -4 -30 -9 -40Z', BAL.krem, 2.3) + P('M-14 -126 H14 C18 -120 18 -114 14 -108 H-14 C-18 -114 -18 -120 -14 -126Z', ARANY, 1.8) + F('M-4 -76 V-290', 2.2);
  D[0] += tuk(P(szalag([4, -262, 34, -306, 84, -306, 92, -262], 7, 4.4), ARANY, 2) + P(El(92, -258, 7, 7), ARANY, 1.7)) + P('M-12 -300 C-18 -312 -8 -318 0 -336 C8 -318 18 -312 12 -300 C6 -294 -6 -294 -12 -300Z', ARANY, 2) + F('M-6 -306 C-6 -314 -2 -320 0 -324', 1.8);
  D[1] = L('M-92 -262 L-70 -206', BOR, 3, 1) + Fo(-70, -152, -6, 1.06, rokaMaszk());
  D[2] = L('M92 -262 L72 -226', '#8a72c8', 3, 1) + Fo(72, -178, 6, 1.02, bagolyMaszk());
  D[3] = toll(-10, -300, -34, .98, '#f3a8c0') + toll(10, -300, 30, .98, '#9fc4f2') + toll(0, -304, -2, 1.12, '#fdf3ee') + toll(-118, -226, -38, .52, '#f7cf7a') + toll(132, -240, 44, .52, '#f3a8c0') + P(El(0, -302, 10, 10), '#e87f93', 1.8) + T(El(-3, -306, 3, 3), '#ffffff', .85);
  D[4] = '<g class="leng">' + sz([-122, -178, -146, -130, -104, -96, -128, -44], '#e87f93') + sz([-116, -178, -120, -136, -92, -110, -106, -70], '#f7b9c6') + '</g><g class="leng" style="animation-delay:-1.4s">' + sz([128, -196, 150, -146, 108, -108, 132, -52], '#7fa8ea') + sz([122, -196, 124, -150, 98, -122, 112, -80], '#bcd3f8') + '</g><g class="leng" style="animation-delay:-2.3s">' + sz([-4, -114, -26, -88, 4, -70, -16, -34], '#c9a8e6') + sz([4, -114, 24, -90, -2, -66, 18, -30], '#e2cdf6') + '</g>' + P('M0 -116 C-16 -136 -30 -120 -20 -110 C-14 -106 -6 -110 0 -116Z M0 -116 C16 -136 30 -120 20 -110 C14 -106 6 -110 0 -116Z', '#c9a8e6', 1.8) + Sz(-34, -232, 10, .2) + Sz(128, -286, 11, 1.1) + Sz(0, -420, 10, 1.9);
  return { d: D, sor: [3, 0, 1, 2, 4], nev: 'Maszkos állvány', dn: ['Állvány', 'Rókamaszk', 'Bagolymaszk', 'Tollak', 'Szalagok'], vb: '-200 -456 400 478' };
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
  function sugar(p, w, k) { return P(szalag(p, w, w * 1.5), '#b5e2f7', 1.3, '#5f9cc8') + '<path class="foly" style="animation-delay:-' + k + 's" d="' + iv(p) + '" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="12 15" opacity=".95"/>'; }
  D[4] = tuk(sugar([88, -184, 122, -180, 132, -126, 130, -68], 5, .2) + sugar([58, -178, 86, -164, 92, -112, 90, -54], 5.4, .7)) + sugar([-26, -174, -40, -152, -44, -100, -42, -48], 5, 1.1) + sugar([26, -174, 40, -152, 44, -100, 42, -48], 5, .4) + sugar([-72, -286, -98, -292, -100, -238, -80, -194], 2.4, .9);
  [[-130, -68, 26], [130, -68, 26], [-90, -54, 24], [90, -54, 24], [-42, -48, 24], [42, -48, 24]].forEach(function (q, k) { D[4] += '<ellipse class="lukt" style="animation-delay:-' + k * .5 + 's" cx="' + q[0] + '" cy="' + q[1] + '" rx="' + q[2] + '" ry="6" fill="none" stroke="#ffffff" stroke-width="2.6"/>'; });
  for (i = 0; i < 9; i++) D[4] += P(El(R(-120 + vel(i + 4) * 240), R(-84 - vel(i + 14) * 80), 2.8, 3.8), '#b5e2f7', 1, '#5f9cc8');
  D[4] += Sz(-112, -150, 10, .3) + Sz(108, -118, 12, 1.2) + Sz(6, -214, 9, 2) + Sz(-64, -70, 9, 1.6);
  return { d: D, sor: [0, 1, 2, 3, 4], nev: 'Szökőkút', dn: ['Medence', 'Oszlop', 'Tál', 'Hattyú', 'Megindul a víz'], vb: '-200 -350 400 374' };
}

/* 7. bársonyfüggöny — (0,0) a közepe, 420 × 400; a 4. elem összeköti a szárnyakat, az 5. mögött kigyúl az ég */
function bFuggony(n) {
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
  D[3] = tuk(P(szalag([144, 30, 160, 60, 190, 62, 212, 34], 6, 6), ARANY, 1.9) + L('M152 42 l6 8 M166 50 l5 8 M182 51 l3 8 M196 46 l1 8', K(ARANY), 1.4, .5) + P(szalag([160, 54, 150, 74, 158, 84, 152, 98], 3, 2.4), ARANY, 1.3) + '<g transform="translate(152,96)"><g class="leng">' + P(El(0, 4, 8, 8), ARANY, 1.7) + P('M-8 11 C-11 26 -12 38 -13 48 C-5 53 5 53 13 48 C12 38 11 26 8 11Z', '#f6cf6a', 1.7) + L('M-4 16 L-6 47 M0 16 V49 M4 16 L6 47', K(ARANY), 1.1, .5) + '</g></g>');
  /* fodros drapéria felül */
  D[3] += [-140, 0, 140].map(function (x) { return P('M' + (x - 72) + ' -174 H' + (x + 72) + ' C' + (x + 56) + ' -126 ' + (x + 26) + ' -112 ' + x + ' -112 C' + (x - 26) + ' -112 ' + (x - 56) + ' -126 ' + (x - 72) + ' -174Z', mix(CSERE[c] || c, '#ffffff', .1), 2.2) + L('M' + (x - 60) + ' -148 C' + (x - 46) + ' -122 ' + (x - 24) + ' -113 ' + x + ' -113 C' + (x + 24) + ' -113 ' + (x + 46) + ' -122 ' + (x + 60) + ' -148', ARANY, 4, 1) + L('M' + (x - 44) + ' -170 C' + (x - 34) + ' -144 ' + (x - 16) + ' -134 ' + x + ' -134 C' + (x + 16) + ' -134 ' + (x + 34) + ' -144 ' + (x + 44) + ' -170', K(c), 1.6, .35); }).join('');
  if (BALR === 1) {
    D[4] = '<path d="' + ab + '" fill="url(#kbEj)"/><g clip-path="url(#kbAbl)"><circle class="lukt" cx="34" cy="-30" r="74" fill="url(#kzFeny)" opacity=".8"/>' + Fo(-8, 54, 0, 1, P('M38 -112 C14 -104 10 -70 34 -58 C50 -50 68 -58 74 -70 C50 -66 34 -86 38 -112Z', '#fbe3a0', 1.6)) + T('M-110 176 V96 C-70 70 -40 92 -8 104 C30 84 70 66 110 92 V176Z', '#6f6bb4', .8) + T('M-110 176 V128 C-50 106 30 130 110 116 V176Z', '#57559c', .9);
    for (i = 0; i < 26; i++) D[4] += Sz(R(-98 + vel(i + 7) * 196), R(-146 + vel(i + 51) * 216), R(3 + vel(i + 2) * 5), R(vel(i) * 3));
  } else {   /* a 2. részben az ablak a reggelt mutatja (kint már van hold) */
    D[4] = '<path d="' + ab + '" fill="url(#kbEg)"/><g clip-path="url(#kbAbl)"><circle class="lukt" cx="0" cy="40" r="120" fill="url(#kzFeny)"/>' + P(El(0, 46, 34, 34), '#fbd77a', 2) + '<g class="uszik">' + felho(-34, -26, .62, .95) + felho(46, -62, .5, .9) + '</g>' + T('M-110 176 V84 C-70 56 -40 78 -8 92 C30 72 70 54 110 80 V176Z', '#a9d795') + T('M-110 176 V122 C-50 98 30 124 110 108 V176Z', '#8cc97c') + viragok(9, -90, 90, 132, 168, 12);
  }
  D[4] += '</g>' + L('M0 -160 V176 M-104 8 H104', K(BAL.krem), 5.6, .8) + L('M0 -160 V176 M-104 8 H104', BAL.krem, 3.4, 1);
  return { d: D, sor: [0, 4, 1, 2, 3], nev: 'Bársonyfüggöny', dn: ['Rúd és ablakív', 'Bal szárny', 'Jobb szárny', 'Aranyzsinór', 'Csillagos ég mögötte'], vb: '-250 -214 500 430' };
}

/* 8. kertajtó — (0,0) a küszöb közepe; az 5. elem: kinyílik az esti kertre */
var KERTB = 'M-100 0 V-236 C-100 -306 -54 -340 0 -340 C54 -340 100 -306 100 -236 V0Z';
function lampion(x, y, s, c, k) { return Fo(x, y, 0, s, '<circle class="lukt" style="animation-delay:-' + (k || 0) + 's" r="40" fill="url(#kzFeny)"/>' + P('M-7 -19 H7 V-14 H-7Z M-7 14 H7 V19 H-7Z', ARANY, 1.2) + P('M-7 -15 C-22 -11 -22 11 -7 15 H7 C22 11 22 -11 7 -15Z', c, 1.7) + L('M-3 -14 C-10 -6 -10 6 -3 14 M3 -14 C10 -6 10 6 3 14', K(c), 1.1, .4) + F('M-13 -5 C-14 0 -13 4 -11 7', 2)); }
function bKertajto() {
  var D = ['', '', '', '', ''], i, zold = '#74b98c';
  D[0] = arnyek(168) + '<path d="' + KERTB + '" fill="#cfd4ea"/>' + P('M-138 4 V-238 C-138 -330 -74 -380 0 -380 C74 -380 138 -330 138 -238 V4 H100 V-236 C100 -306 54 -340 0 -340 C-54 -340 -100 -306 -100 -236 V4Z', BAL.krem, 2.7) + tuk(L('M100 -50 H138 M100 -106 H138 M100 -162 H138 M100 -218 H138 M96 -270 L130 -286 M74 -310 L96 -338 M38 -332 L48 -370', K(KO), 1.5, .35)) + P('M-22 -390 C-16 -402 16 -402 22 -390 L15 -336 C5 -330 -5 -330 -15 -336Z', ARANY, 2.2) + rozsa(0, -366, .95, '#f09ab0') + P('M-150 8 C-150 -6 -144 -8 -140 -8 H140 C144 -8 150 -6 150 8 C100 14 -100 14 -150 8Z', '#e3d6e6', 2.4) + F('M-130 -10 V-238 C-128 -320 -70 -370 -30 -374 M-140 -2 H120', 3);
  D[1] = tuk(P('M2 -6 V-338 C54 -338 97 -304 97 -236 V-6Z M16 -62 V-196 H82 V-62Z M16 -210 V-322 C50 -318 82 -290 82 -236 V-210Z', '#fdf6f0', 2.2) + '<path d="M16 -62 V-196 H82 V-62Z M16 -210 V-322 C50 -318 82 -290 82 -236 V-210Z" fill="url(#kbTukor)" stroke="' + K(BAL.krem) + '" stroke-width="1.4"/>' + T('M22 -64 L62 -194 H76 L36 -64Z M24 -212 L48 -304 L60 -296 L38 -212Z', '#ffffff', .5) + P('M18 -50 H80 V-18 H18Z', mix('#fdf6f0', '#c9a8e6', .16), 1.6) + F('M7 -14 V-330', 2.2));
  D[2] = tuk(L('M49 -64 V-194 M49 -212 V-308', ARANY, 3.4, 1) + [-92, -164].map(function (y) { return P(szalag([49, y + 26, 10, y + 18, 16, y - 18, 40, y - 10], 2.8, 1.8) + szalag([49, y + 26, 88, y + 18, 82, y - 18, 58, y - 10], 2.8, 1.8), ARANY, 1.2) + P(El(49, y + 26, 5, 5), ARANY, 1.3); }).join('') + P(szalag([49, -216, 8, -232, 16, -276, 40, -262], 2.8, 1.8) + szalag([49, -216, 86, -232, 80, -276, 58, -262], 2.8, 1.8), ARANY, 1.2) + rozsa(49, -236, .62, '#f3b4cb') + P('M49 -44 C57 -40 57 -28 49 -24 C41 -28 41 -40 49 -44Z', ARANY, 1.3));
  D[3] = tuk(P('M4 -150 H15 C18 -140 18 -112 15 -102 H4 C1 -112 1 -140 4 -150Z', ARANY, 1.7) + P('M8 -132 C16 -138 32 -136 40 -128 C44 -122 36 -118 33 -122 C28 -127 18 -126 10 -123 C6 -125 5 -130 8 -132Z', ARANY, 1.8) + T(El(9.5, -111, 1.8, 2.6), '#5a3a30')) + F('M-30 -131 C-24 -133 -18 -133 -14 -131 M14 -131 C18 -133 24 -133 30 -131', 1.8);
  /* nyitva */
  var s = '<g clip-path="url(#kbKert)">';
  if (BALR === 1) {
    s += '<rect x="-110" y="-350" width="220" height="360" fill="url(#kbEste)"/><circle cx="36" cy="-268" r="60" fill="url(#kzFeny)"/>' + P(El(36, -268, 18, 18), '#fff0c4', 1.5) + Sz(-60, -290, 7, 0) + Sz(-22, -312, 5, 1) + Sz(-72, -234, 5, 1.7) + T('M-110 -120 C-80 -170 -60 -150 -44 -172 C-20 -150 0 -150 20 -166 C50 -190 70 -150 110 -160 V0 H-110Z', '#7f86c0', .8) + P('M-110 6 V-118 C-92 -140 -66 -136 -58 -112 C-46 -96 -50 -40 -42 6Z M110 6 V-118 C92 -140 66 -136 58 -112 C46 -96 50 -40 42 6Z', '#6fae9a', 2) + T('M-46 6 C-40 -50 -20 -90 -8 -118 H8 C20 -90 40 -50 46 6Z', '#f3dcd8') + T('M-46 6 C-40 -50 -20 -90 -8 -118 H0 C-10 -80 -20 -40 -18 6Z', '#ffffff', .35) + L('M-110 -210 C-60 -168 50 -168 110 -214', '#5a4a86', 1.8, .8) + lampion(-66, -172, .8, '#f7b487', 0) + lampion(-14, -160, .8, '#f09ab0', .9) + lampion(40, -166, .8, '#fbd77a', 1.7) + [[-72, -74], [-84, -30], [74, -84], [86, -38], [-58, -20], [62, -18]].map(function (q) { return rozsa(q[0], q[1], .7, '#f3b4cb'); }).join('');
  } else s += '<rect x="-110" y="-350" width="220" height="360" fill="url(#kzHasad)"/>' + T('M-110 6 L-60 -60 H60 L110 6Z', '#e9d6ee', .9) + T('M-100 -60 H100 V-66 H-100Z', ARANY, .8) + Fo(0, -236, 0, .34, csillarKep(5)) + '<circle class="lukt" cx="0" cy="-170" r="130" fill="url(#kzFeny)"/>';
  s += '</g><path d="' + KERTB + '" fill="none" stroke="' + K(BAL.krem) + '" stroke-width="2"/>';
  s += tuk(P('M98 2 V-238 C98 -270 92 -292 84 -306 L136 -336 C150 -310 156 -276 156 -240 V24Z M108 -58 V-192 L146 -200 V-50Z M108 -208 L146 -216 V-240 C146 -268 142 -294 132 -314 L104 -296 C107 -280 108 -262 108 -244Z', '#fdf6f0', 2.3) + '<path d="M108 -58 V-192 L146 -200 V-50Z M108 -208 L146 -216 V-240 C146 -268 142 -294 132 -314 L104 -296 C107 -280 108 -262 108 -244Z" fill="url(#kbTukor)" stroke="' + K(BAL.krem) + '" stroke-width="1.4"/>' + P(szalag([127, -66, 106, -90, 112, -130, 127, -122], 2.6, 1.6) + szalag([127, -66, 148, -90, 142, -134, 127, -122], 2.6, 1.6) + szalag([127, -128, 106, -150, 112, -186, 127, -178], 2.6, 1.6) + szalag([127, -128, 148, -150, 142, -190, 127, -178], 2.6, 1.6), ARANY, 1.2) + P(El(150, -128, 5, 8), ARANY, 1.6) + F('M103 -6 V-238', 2.2));
  D[4] = s + Sz(-30, -226, 10, 0) + Sz(54, -130, 9, 1) + Sz(-8, -70, 7, 1.8);
  return { d: D, sor: [0, 1, 2, 3, 4], nev: 'Kertajtó', dn: ['Kőív', 'Üvegszárnyak', 'Rács', 'Kilincs', 'Kinyílik'], vb: '-235 -415 470 440' };
}
var BTARGY = [null, null, bTukor, bHarfa, bLugas, bMaszk, bKut, bFuggony, bKertajto];
function balTargy(k, n, uj) {
  if (k === 1) return csillarKep(n, uj);
  var t = BTARGY[k](n); return t.sor.map(function (i) { return i < n && !(k === 8 && n === 5 && i > 0 && i < 4) ? '<g' + (uj && i === n - 1 ? ' class="uj"' : '') + '>' + t.d[i] + '</g>' : ''; }).join('');
}

/* ═════ a széles terem, 2400 × 720 (a Zászlóterem mérete, ugyanaz a mozgó kép viszi); kesz = hány tárgy áll, resz = az épülő tárgy kész darabjai ═════ */
var BHELY = { 1: [1200, 334, .96], 2: [588, 354, .94], 3: [862, 640, .92], 4: [199, 606, .84], 5: [1556, 640, .94], 6: [1988, 678, .8], 7: [1832, 356, .8], 8: [2212, 604, .98] };
function balRak(H, kesz, resz) { return function (j) { var n = j <= kesz ? 5 : j === kesz + 1 ? (resz || 0) : 0, h = H[j]; return n ? '<g transform="translate(' + h[0] + ',' + h[1] + ') scale(' + h[2] + ')">' + balTargy(j, n, resz && j === kesz + 1) + '</g>' : ''; }; }
function balszeles(kesz, resz) {
  var W = 2400, H = 720, al = 590, pk = 122, i, r = balRak(BHELY, kesz, resz), s = balfal(W, al);
  BALR = 1;
  s += '<rect width="' + W + '" height="' + pk + '" fill="url(#kbEg)"/><g class="uszik">' + [[150, 60, 1.05], [520, 34, .8], [880, 74, 1.1], [1520, 60, 1.1], [1900, 36, .85], [2240, 70, 1]].map(function (q) { return felho(q[0], q[1], q[2], .85); }).join('') + '</g>';
  for (i = 0; i < 18; i++) s += Sz(40 + i * 138, 24 + (i * 37) % 66, 5 + i % 3, R(i * .5));
  s += P('M1070 0 C1086 34 1148 52 1200 52 C1252 52 1314 34 1330 0Z', ARANY, 2.4) + P('M1100 0 C1114 24 1160 38 1200 38 C1240 38 1286 24 1300 0Z', BAL.krem, 1.8);
  /* középső selyemfülke */
  s += '<g transform="translate(600,0)"><path d="M398 550 V300 C398 208 486 176 600 170 C714 176 802 208 802 300 V550Z" fill="url(#kbSelyem)"/><g clip-path="url(#kbFulke)">';
  for (i = 0; i < 48; i++) s += damaszt(420 + (i % 6) * 72 + (Math.floor(i / 6) % 2) * 36, 190 + Math.floor(i / 6) * 50, .72, '#d995aa', .26);
  s += '</g><ellipse cx="600" cy="372" rx="150" ry="168" fill="url(#kbSelyemF)"/>' + damaszt(600, 366, 4.4, '#d995aa', .5) + damaszt(600, 366, 4, '#fbeef0', .9) + P('M398 550 V300 C398 208 486 176 600 170 C714 176 802 208 802 300 V550Z M410 538 V302 C410 220 494 188 600 182 C706 188 790 220 790 302 V538Z', ARANY, 2.1) + '</g>';
  /* keret nincs az üres falon (szabálylista 5.): a tárgyak helyét semmi nem jelöli */
  s += P('M-10 ' + (al - 30) + ' H' + (W + 10) + ' V' + (al + 3) + ' H-10Z', '#efe3ee', 1.9) + P('M-10 ' + (al - 36) + ' H' + (W + 10) + ' V' + (al - 28) + ' H-10Z', ARANY, 1.5);
  s += P('M-10 ' + pk + ' H' + (W + 10) + ' V' + (pk + 26) + ' H-10Z', BAL.krem, 2) + P('M-10 ' + (pk - 8) + ' H' + (W + 10) + ' V' + (pk + 4) + ' H-10Z', ARANY, 1.8) + F('M0 ' + (pk - 5) + ' H' + W, 2);
  for (i = 0; i < 100; i++) s += '<path d="M' + (i * 24 + 4) + ' ' + (pk + 9) + ' h13 v12 h-13Z" fill="' + G('#e9d9ea') + '" stroke="#a58aae" stroke-width="1"/>';
  s += '<rect y="' + (pk + 27) + '" width="' + W + '" height="10" fill="#4a2f6a" opacity=".1"/>' + marvany(W, al, H, 1200, '<ellipse cx="1200" cy="654" rx="400" ry="62" fill="url(#' + (kesz ? 'kzFeny' : 'kbKod') + ')"/>');
  [[34, 364], [392, 786], [1642, 2024], [2052, 2370]].forEach(function (q) { s += fuzer(q[0], q[1], pk + 34, 26); });
  s += r(2) + r(7) + r(4) + r(8);
  [20, 378, 800, 944, 1456, 1628, 2038, 2384].forEach(function (x) { s += pilaszter(x, pk + 30, al, x === 944 || x === 1456 ? 28 : 18); });
  [378, 944, 1456, 2038].forEach(function (x, k) { s += '<g transform="translate(' + x + ',300) scale(.62)">' + falikar(0, 0, R(k * .7 + .2)) + '</g>'; });
  if (kesz) for (i = 0; i < 50; i++) { var y = 175 + vel(i + 60) * 500; s += '<circle class="lukt" style="animation-delay:-' + R(vel(i) * 3) + 's" cx="' + R(30 + vel(i + 2) * 2340) + '" cy="' + R(y) + '" r="' + R(3 + vel(i + 5) * 4) + '" fill="' + ['#fff3b0', '#ffffff', '#ffd9e6', '#d8ecff'][i % 4] + '"/>'; }
  s += r(1) + r(3) + r(5) + r(6);
  for (i = 0; i < 16; i++) s += '<circle class="pihe" style="animation-delay:-' + R(i * .7) + 's" cx="' + R(160 + vel(i + 3) * 2080) + '" cy="' + R(240 + vel(i + 9) * 330) + '" r="' + R(1.8 + vel(i) * 2) + '" fill="#fffbe6"/>';
  return s;
}

/* ═════ a 2. rész: kerti bál este. Új háttér; ugyanaz a 8 tárgy más színnel, mérettel, tükrözött sorrendben ═════ */
var BHELY2 = { 1: [1200, 318, 1], 2: [1860, 366, .86], 3: [1584, 640, .9], 4: [2222, 606, .98], 5: [856, 640, .88], 6: [446, 690, .92], 7: [640, 346, .78], 8: [165, 604, 1] };
function gombfa(x, y, s) { return Fo(x, y, 0, s, arnyek(44) + P('M-5 -44 C-7 -70 -5 -96 -6 -120 H6 C5 -96 7 -70 5 -44Z', FA, 1.8) + P('M0 -226 C40 -228 62 -196 56 -166 C52 -130 24 -114 0 -114 C-24 -114 -52 -130 -56 -166 C-62 -196 -40 -228 0 -226Z', '#7dbb98', 2.3) + T('M56 -166 C52 -130 24 -114 0 -114 C-24 -114 -52 -130 -56 -166 C-30 -136 26 -136 56 -166Z', '#3f5f86', .26) + F('M-42 -182 C-38 -204 -22 -214 -6 -215', 3) + [[-24, -184], [16, -198], [34, -164], [-4, -154], [-32, -150]].map(function (q) { return rozsa(q[0], q[1], .62, '#fbe3e0'); }).join('') + P('M-30 -46 H30 L24 0 C10 6 -10 6 -24 0Z', BAL.krem, 2.2) + P('M-34 -54 H34 C38 -50 38 -44 34 -42 H-34 C-38 -44 -38 -50 -34 -54Z', ARANY, 1.8)); }
function kertibal(kesz, resz) {
  var W = 2400, H = 720, al = 590, i, s, r, zold = '#79b89c';
  BALR = 2; CSERE = {}; CSERE[BOR] = '#5f86c4'; CSERE[BAL.krem] = '#f6ecf6'; CSERE['#f09a5e'] = '#8fb8ee'; CSERE['#a98fe0'] = '#e89ab4'; CSERE['#d79a72'] = '#b98ac0'; CSERE['#f09ab0'] = '#fbf0d8'; CSERE['#f7c3b4'] = '#f3b4cb'; CSERE['#e87f93'] = '#b79ae0'; CSERE['#efe3ea'] = '#d8dcf4'; CSERE['#a9d3f3'] = '#f7cf8a'; CSERE['#cdb8f0'] = '#a5dbc8'; CSERE['#f3b4cb'] = '#f7b487';
  s = '<rect width="' + W + '" height="' + al + '" fill="url(#kbEste)"/><circle cx="2010" cy="112" r="190" fill="url(#kzFeny)"/>' + P(El(2010, 112, 46, 46), '#fff0c4', 2) + T(El(1996, 100, 9, 8) + El(2024, 124, 12, 10) + El(2014, 90, 5, 5), '#e9cf9a', .5) + '<g class="uszik">' + felho(330, 150, 1.5, .5) + felho(980, 90, 1.2, .45) + felho(1640, 170, 1.4, .5) + '</g>';
  for (i = 0; i < 46; i++) s += Sz(R(20 + vel(i + 5) * 2360), R(16 + vel(i + 33) * 210), R(3 + vel(i + 8) * 5), R(vel(i) * 3));
  s += T('M0 360 C200 260 380 330 560 290 C760 250 900 330 1100 300 C1300 260 1500 330 1700 280 C1900 240 2160 330 2400 280 V590 H0Z', '#a58fce', .6) + T('M0 420 C260 330 460 400 700 360 C980 320 1200 400 1460 350 C1760 310 2060 400 2400 340 V590 H0Z', '#7f86c0', .6);
  /* nyírott sövényfal: egyetlen, sima alak, boltíves mélyedésekkel a két fali tárgy mögött */
  s += P('M-10 592 V254 C80 236 150 250 240 244 C330 238 400 168 596 164 C780 168 850 240 930 246 H1470 C1550 240 1620 172 1800 168 C1980 172 2040 240 2130 246 C2230 250 2330 238 2410 252 V592Z', zold, 2.6) + T('M-10 592 V470 C400 420 800 500 1200 470 C1600 440 2000 500 2410 460 V592Z', '#3f4f86', .24) + F('M0 264 C80 246 160 260 244 252 C340 246 410 178 596 174 M1480 256 C1560 248 1630 182 1800 178', 4, .5);
  for (i = 0; i < 130; i++) s += level(R(vel(i + 3) * 2400), R(290 + vel(i + 71) * 270), R(vel(i) * 360), .62, i % 2 ? '#8cc8a8' : '#6aab92').replace(/<path/g, '<path opacity=".5"');
  for (i = 0; i < 30; i++) s += rozsa(R(30 + i * 80 + vel(i) * 40), R(300 + vel(i + 19) * 230), .7, ['#f3b4cb', '#fbe3e0'][i % 2]);
  s += '<g transform="translate(0,4)">' + csKorlat(-10, 2410, al) + '</g>' + marvany(W, al, H, 1200, '<ellipse cx="1200" cy="654" rx="430" ry="62" fill="url(#kzFeny)"/>') + '<rect y="' + al + '" width="' + W + '" height="130" fill="#7a6ac0" opacity=".16"/>';
  r = balRak(BHELY2, kesz, resz);
  s += r(2) + r(7) + r(4) + r(8);
  /* rózsás pavilon középen: ebben lóg a csillár */
  s += T('M940 590 V90 H1460 V590Z', '#fff3dc', .16) + P('M900 64 C960 -30 1080 -60 1200 -60 C1320 -60 1440 -30 1500 64Z', '#e9a9bd', 2.5) + [-200, -100, 0, 100, 200].map(function (u) { return L('M' + (1200 + u * .3) + ' -10 Q' + (1200 + u * 1.1) + ' 10 ' + (1200 + u * 1.3) + ' 62', K('#e9a9bd'), 1.8, .4); }).join('') + F('M930 50 C960 14 1000 -4 1040 -14', 4) + P('M884 62 H1516 C1524 70 1524 84 1516 90 H884 C876 84 876 70 884 62Z', ARANY, 2.2);
  [936, 1464].forEach(function (x) { s += pilaszter(x, 94, al, 22); });
  s += fuzer(950, 1200, 92, 40) + fuzer(1200, 1450, 92, 40);
  /* lampionsorok a pavilontól a kert széléig */
  [[-20, 92, 884, 78], [1516, 78, 2420, 92]].forEach(function (q, k) { var p = [q[0], q[1], q[0] + 260, q[1] + 62, q[2] - 260, q[3] + 62, q[2], q[3]]; s += L(iv(p), '#5a4a86', 2.2, .9); for (i = 1; i < 8; i++) { var a = bezP(p, i / 8); s += lampion(R(a[0]), R(a[1] + 20), .92, ['#f7b487', '#f6a0b8', '#fbd77a', '#b9d8f6'][(i + k) % 4], R(i * .5)); } });
  s += gombfa(1080, 606, .62) + gombfa(1320, 606, .62);
  s += r(1) + r(3) + r(5) + r(6);
  for (i = 0; i < 30; i++) s += '<circle class="pihe" style="animation-delay:-' + R(i * .5) + 's" cx="' + R(60 + vel(i + 3) * 2280) + '" cy="' + R(260 + vel(i + 9) * 380) + '" r="' + R(2.4 + vel(i) * 2.4) + '" fill="#fff6a8"/>';
  CSERE = {}; BALR = 1; return s;
}

/* ═════ a 7. ajtó a csarnokban: jele egy kinyitott legyező (nincs a terem tárgyai között, így nem lövi le őket) ═════ */
JEL.legyezo = function () {
  var s = '', i, cs = ['#f6a5c0', '#fdf3ee'];
  for (i = 0; i < 9; i++) { var a = (-72 + i * 16) * Math.PI / 180, b = a + 16 * Math.PI / 180, q = function (r, t) { return R(r * Math.sin(t)) + ' ' + R(26 - r * Math.cos(t)); }; s += P('M' + q(26, a) + ' L' + q(58, a) + ' Q' + q(66, (a + b) / 2) + ' ' + q(58, b) + ' L' + q(26, b) + 'Z', cs[i % 2], 1.5) + P('M0 26 L' + q(27, a + .05) + ' L' + q(27, b - .05) + 'Z', ARANY, 1.2); }
  return s + P(El(0, 26, 5, 5), '#e87f93', 1.5) + P(szalag([0, 30, 10, 36, -8, 40, 2, 46], 2.4, 1.4), '#b79ae0', 1.2) + F('M-46 2 C-40 -14 -28 -26 -12 -31', 2);
};
TEREM.bal = { x: 1270, y: 400, s: .66, c: '#f3e2ec', b: '#dcd6f6', j: 'legyezo' };
TEREM.kincsfent = { x: 1270, y: 400, s: .66, c: '#c98a58', b: '#fbe0a0', j: 'ladika' };
TEREM.ballent = { x: 1170, y: 702, s: .66, c: '#f3e2ec', b: '#dcd6f6', j: 'legyezo' };
/* a jóváhagyott csarnok() emelet-jobb ablaka helyére ajtó kerül (mi.bal) */
function csarnok7(mi, hol) {
  var t = TEREM[hol || 'bal'], o = mi.bal, regi = csAblak, s;
  if (t.y < 500) csAblak = function (x, y, m) { return x === 1270 ? '<g transform="translate(' + t.x + ',' + t.y + ') scale(' + t.s + ')">' + csAjto(t.c, t.b, JEL[t.j](), o === 1 ? {} : o) + '</g>' : regi(x, y, m); };
  s = csarnok(mi); csAblak = regi; return s;
}

/* ═════ kétféle fejdísz a táncpár-feladathoz: virágkoszorú és tollas kalap; a bábok továbbra is egyformák ═════ */
function koszoru() { var s = P('M-29 -104 C-20 -116 20 -116 29 -104 C30 -98 26 -94 22 -97 C10 -105 -10 -105 -22 -97 C-26 -94 -30 -98 -29 -104Z', '#8ecb93', 1.8); return s + [[-24, -102, '#f09ab0'], [-12, -108, '#fbe3e0'], [0, -110, '#f09ab0'], [12, -108, '#fbe3e0'], [24, -102, '#f09ab0']].map(function (q) { return rozsa(q[0], q[1], .58, q[2]); }).join(''); }
function kalap() { return toll(17, -118, 34, .42, '#fdf3ee') + P('M-23 -106 C-24 -132 -18 -146 0 -146 C18 -146 24 -132 23 -106Z', '#7a6ac0', 2.1) + P('M-40 -103 C-30 -112 30 -112 40 -103 C42 -96 22 -94 0 -94 C-22 -94 -42 -96 -40 -103Z', '#7a6ac0', 2.1) + P('M-23.5 -116 C-10 -112 10 -112 23.5 -116 V-107 C10 -103 -10 -103 -23.5 -107Z', ARANY, 1.5) + F('M-16 -134 C-14 -139 -9 -141 -4 -141 M-32 -103 C-20 -107 -8 -107 2 -107', 2.2); }
function diszBab(i, f) { return bab(KENDO[i]) + (f ? kalap() : koszoru()); }

/* ═════ 12 ág fölött: egy ág nyitva, a többi egyforma bimbóba csukva ═════ */
function bimbo(x, y, s) {   /* csukott rózsabimbó: egymásra hajló szirmok, vékony csészelevelek */
  return Fo(x, y, 0, s, P('M-9 -16 C-22 0 -18 20 -5 31 C0 34 5 33 8 29 C20 18 20 -2 9 -16Z', '#f09ab0', 2) + P('M-9 -16 C-20 0 -17 18 -8 28 C4 20 10 2 4 -16Z', '#fbd9e3', 1.6) + P('M9 -16 C20 -2 20 14 10 27 C0 18 -4 2 0 -16Z', '#f7bccd', 1.6) + F('M-12 -2 C-13 8 -11 15 -8 20', 2) +
    P('M-5 -24 H5 C9 -22 11 -17 10 -13 C14 -8 17 -3 17 4 C11 1 7 -5 4 -10 C3 -5 2 -1 0 3 C-2 -1 -3 -5 -4 -10 C-7 -5 -11 1 -17 4 C-17 -3 -14 -8 -10 -13 C-11 -17 -9 -22 -5 -24Z', '#8ecb93', 1.6));
}
function agSzal(x0, y0, x1, y1, w) { var m = (y0 + y1) / 2; return P(szalag([x0, y0, x0, m, x1, m - 8, x1, y1], w, w * .5), ARANY, 1.6); }
function futok(n) {   /* 5 futóból az 1., 2., 3. hely; n: 1 = ködben · 2 = bimbók */
  var W = 900, H = 470, s = balfal(W, H) + '<rect width="900" height="470" fill="#fffaf4" opacity=".45"/>' + keretlec(10, 10, 890, 460, 18), i, j = 0, x2 = [80, 190, 300, 410], f = function (x, y, m, k) { return Fo(x, y, 0, m, bab(KENDO[k])); };
  for (i = 1; i < 5; i++) { var bx = 370 + i * 112; s += agSzal(bx, 128, bx, 218, 4) + (n === 2 ? bimbo(bx, 240, 1.25) : ''); }
  s += x2.map(function (x) { return agSzal(245, 128, x, 178, 4.4); }).join('');
  for (i = 1; i < 4; i++) s += agSzal(x2[i], 258, x2[i] + 20, 318, 3.4) + (n === 2 ? bimbo(x2[i] + 20, 338, .95) : '');
  s += [46, 106, 166].map(function (x) { return agSzal(80, 258, x, 340, 3.4); }).join('');
  s += f(245, 124, .7, 0) + [1, 2, 3, 4].map(function (k) { return f(370 + k * 112, 124, .7, k) + f(x2[k - 1], 256, .6, k); }).join('') + [2, 3, 4].map(function (k) { return f(46 + j++ * 60, 418, .56, k); }).join('');
  if (n === 1) s += kod(656, 240, 480, 190, 5, true) + kod(345, 335, 340, 215, 41, true) + [1, 2, 3, 4].map(function (k) { return f(370 + k * 112, 124, .7, k); }).join('') + [2, 3, 4].map(function (k) { return f(x2[k - 1], 256, .6, k); }).join('');
  return s;
}
/* ═════ kézfogás-jel a bajnoki táblához (kastely-bal-elv.js) ═════ */
function fog(c1, c2) { return Fo(-34, 0, 0, 1, kez(c1)) + '<g transform="translate(34,2) scale(-1,1)">' + kez(c2) + '</g>'; }
