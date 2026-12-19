/* 💃 Bálterem — stílusminta (rajzforrás, 2026-12-19). A kastely-rajz.js után töltődik.
   ÚJ rajz: stukkós bálterem-fal, pilaszter, rózsafüzér, égbolt-mennyezet, márványpadló, nagy csillár (5 darab), kristálycsepp, vendégbáb, kesztyűs kéz, gondolatfelhő, köd, aranyinda-ág, báli ruha, cipő.
   Készletből: színátmenet (G), körvonal (K), peremfény (F), csillanás (Sz), láng, fényfolt (kzFeny). */
var BAL = { krem: '#fbf2e8' };

/* elvékonyodó szál: p = 8 szám (köbös ív), w0 → w1 félvastagság */
function szalag(p, w0, w1) {
  var a = [], b = [], i, N = 16;
  for (i = 0; i <= N; i++) {
    var t = i / N, u = 1 - t, c = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t], x = 0, y = 0, dx, dy, h, w = w0 + (w1 - w0) * t, j;
    for (j = 0; j < 4; j++) { x += c[j] * p[j * 2]; y += c[j] * p[j * 2 + 1]; }
    dx = u * u * (p[2] - p[0]) + 2 * u * t * (p[4] - p[2]) + t * t * (p[6] - p[4]); dy = u * u * (p[3] - p[1]) + 2 * u * t * (p[5] - p[3]) + t * t * (p[7] - p[5]); h = Math.sqrt(dx * dx + dy * dy) || 1;
    a.push(R(x - dy / h * w) + ' ' + R(y + dx / h * w)); b.unshift(R(x + dy / h * w) + ' ' + R(y - dx / h * w));
  }
  return 'M' + a.join(' L') + ' L' + b.join(' L') + 'Z';
}
function iv(p) { p = p.map(R); return 'M' + p[0] + ' ' + p[1] + ' C' + p.slice(2).join(' '); }

/* ═════ a nagy csillár — 5 darab: lánc · aranykarok · kristályok · gyertyák · felragyog; (0,0) = a törzs közepe ═════ */
var CSK = [[-206, -22], [206, -22], [-134, 22], [134, 22], [-58, 46], [58, 46]], CSH = [[-96, -44], [0, -56], [96, -44]];
function csepp(x, y, s, c) { return Fo(x, y, 0, s, L('M0 -6 V0', ARANY, 1.6, 1) + P('M0 0 C4 10 11 17 11 26 C11 35 5 40 0 40 C-5 40 -11 35 -11 26 C-11 17 -4 10 0 0Z', c, 1.5, mix(c, '#3f3a6a', .55)) + T('M0 4 C3 14 5 22 4 38 C9 36 11 31 11 26 C11 17 4 10 0 4Z', '#ffffff', .38) + F('M-5.5 19 C-7 24 -6.5 29 -4 32', 2, .95)); }
function gyongysor(x0, y0, x1, y1, d, n) {   /* belógó kristályfüzér */
  var p = [x0, y0, x0 + (x1 - x0) * .25, y0 + d, x0 + (x1 - x0) * .7, y1 + d, x1, y1], s = L(iv(p), '#8d93b8', 1.3, .8), i;
  for (i = 1; i < n; i++) {
    var t = i / n, u = 1 - t, x = u * u * u * p[0] + 3 * u * u * t * p[2] + 3 * u * t * t * p[4] + t * t * t * p[6], y = u * u * u * p[1] + 3 * u * u * t * p[3] + 3 * u * t * t * p[5] + t * t * t * p[7], r = i % 3 ? 3.6 : 5.4;
    s += P(El(R(x), R(y), r, r), i % 3 ? '#d6e8f8' : '#f3c3d4', 1.1, '#7d83ac') + T(El(R(x - r * .3), R(y - r * .35), R(r * .34), R(r * .34)), '#ffffff', .95);
  }
  return s;
}
function csillar() {
  var D = ['', '', '', '', ''], i;
  /* 1. lánc a mennyezetrózsától, alul kis korona */
  D[0] = P('M-54 -330 C-40 -312 -22 -306 -10 -290 H10 C22 -306 40 -312 54 -330Z', ARANY, 2.2) + F('M-40 -324 C-28 -312 -16 -306 -8 -296', 2);
  for (i = 0; i < 7; i++) {
    var ly = -282 + i * 17;
    D[0] += i % 2 ? P('M-3 ' + ly + ' C-3 ' + (ly - 4) + ' 3 ' + (ly - 4) + ' 3 ' + ly + ' V' + (ly + 16) + ' C3 ' + (ly + 20) + ' -3 ' + (ly + 20) + ' -3 ' + (ly + 16) + 'Z', ARANY, 1.7) :
      P('M0 ' + (ly - 5) + ' C12 ' + (ly - 5) + ' 12 ' + (ly + 21) + ' 0 ' + (ly + 21) + ' C-12 ' + (ly + 21) + ' -12 ' + (ly - 5) + ' 0 ' + (ly - 5) + 'Z M0 ' + (ly + 1) + ' C-5 ' + (ly + 1) + ' -5 ' + (ly + 15) + ' 0 ' + (ly + 15) + ' C5 ' + (ly + 15) + ' 5 ' + (ly + 1) + ' 0 ' + (ly + 1) + 'Z', ARANY, 1.7);
  }
  D[0] += P('M-40 -136 L-50 -174 C-40 -170 -33 -165 -27 -158 L-22 -184 C-14 -176 -9 -170 -6 -163 L0 -190 L6 -163 C9 -170 14 -176 22 -184 L27 -158 C33 -165 40 -170 50 -174 L40 -136 C20 -126 -20 -126 -40 -136Z', ARANY, 2.2) + F('M-42 -164 L-35 -140 M-20 -172 L-17 -138 M1 -176 V-138', 1.9) + P(El(0, -146, 6, 6), '#e87f93', 1.5) + P(El(-22, -147, 4, 4) + El(22, -147, 4, 4), '#8fd0e8', 1.3);
  /* 2. törzs és aranykarok */
  var hat = '', elo = '';
  CSH.forEach(function (q) {
    var x = q[0], y = q[1];
    hat += P(szalag([0, 22, x * .3, 58, x * .9, 40, x, y + 6], 6, 3.4), mix(ARANY, '#8a5a3a', .28), 1.8) + P('M' + (x - 13) + ' ' + y + ' H' + (x + 13) + ' C' + (x + 9) + ' ' + (y + 10) + ' ' + (x - 9) + ' ' + (y + 10) + ' ' + (x - 13) + ' ' + y + 'Z', mix(ARANY, '#8a5a3a', .2), 1.7);
  });
  CSK.forEach(function (q) {
    var e = q[0] < 0 ? -1 : 1, u = q[0], v = q[1], p = [e * 10, 44, u * .42, v + 112, u * 1.02, v + 92, u, v + 8];
    elo += P(szalag([u * .52, v + 78, u * .5, v + 34, u * .74, v + 26, u * .72, v + 50], 4.6, 1.4), ARANY, 1.6) + P(szalag(p, 9.5, 4.6), ARANY, 2.1) + F(iv(p.map(function (z, k) { return k % 2 ? z - 2.4 : z; })), 2, .6);
    elo += P('M' + (u - 22) + ' ' + (v - 2) + ' C' + (u - 10) + ' ' + (v + 3) + ' ' + (u + 10) + ' ' + (v + 3) + ' ' + (u + 22) + ' ' + (v - 2) + ' C' + (u + 18) + ' ' + (v + 13) + ' ' + (u + 7) + ' ' + (v + 13) + ' ' + (u + 5) + ' ' + (v + 20) + ' H' + (u - 5) + ' C' + (u - 7) + ' ' + (v + 13) + ' ' + (u - 18) + ' ' + (v + 13) + ' ' + (u - 22) + ' ' + (v - 2) + 'Z', ARANY, 2) + F('M' + (u - 15) + ' ' + (v + 4) + ' C' + (u - 8) + ' ' + (v + 7) + ' ' + u + ' ' + (v + 7) + ' ' + (u + 7) + ' ' + (v + 6), 1.8);
  });
  D[1] = hat + P('M-9 -134 C-9 -118 -24 -112 -24 -94 C-24 -78 -10 -74 -10 -58 C-10 -42 -32 -34 -32 -6 C-32 22 -16 34 -14 50 C-30 58 -34 76 -22 88 C-12 96 -8 100 0 112 C8 100 12 96 22 88 C34 76 30 58 14 50 C16 34 32 22 32 -6 C32 -34 10 -42 10 -58 C10 -74 24 -78 24 -94 C24 -112 9 -118 9 -134Z', ARANY, 2.4) +
    P('M-26 -8 C-26 -24 -14 -32 0 -32 C14 -32 26 -24 26 -8 C26 8 14 20 0 24 C-14 20 -26 8 -26 -8Z', '#b9a2e6', 1.8) + T('M4 -30 C18 -28 26 -20 26 -8 C26 8 14 20 4 22 C14 8 16 -12 4 -30Z', '#4a2f7a', .2) + F('M-18 -12 C-17 -20 -11 -25 -5 -26', 3, .9) +
    F('M-17 -98 C-17 -106 -11 -110 -7 -116 M-23 66 C-22 60 -17 57 -12 55', 2.2) + L('M-22 -94 C-8 -88 8 -88 22 -94 M-13 50 C-5 54 5 54 13 50', K(ARANY), 1.5, .6) + elo;
  /* 3. kristályok */
  [-1, 1].forEach(function (e) {
    D[2] += gyongysor(e * 34, -134, e * 194, -24, 34, 17) + gyongysor(e * 22, -92, e * 126, 20, 30, 11) + gyongysor(e * 206, 2, e * 134, 46, 34, 7) + gyongysor(e * 134, 46, e * 58, 70, 30, 7);
  });
  D[2] += gyongysor(-58, 70, 58, 70, 44, 10);
  CSK.forEach(function (q, k) { D[2] += csepp(q[0], q[1] + 26, .92, ['#a9d3f3', '#f3b4cb', '#cdb8f0'][k % 3]); });
  D[2] += csepp(-96, 98, .8, '#f3b4cb') + csepp(96, 98, .8, '#a9d3f3') + csepp(-170, 74, .74, '#cdb8f0') + csepp(170, 74, .74, '#cdb8f0') + csepp(0, 116, 1.5, '#a9d3f3');
  /* 4. gyertyák (a kanóc még nem ég) */
  function gy(x, y, s) { return Fo(x, y, 0, s, P('M-7.5 2 V-36 C-5 -41 5 -41 7.5 -36 V2 C4 5 -4 5 -7.5 2Z', '#fff4e2', 1.8, '#9a7c8a') + P('M-7.5 -35 C-9 -26 -5 -24 -5 -18 C-3 -22 -2 -28 0 -33Z', '#ffffff', 1, '#c9aeb4') + L('M0 -39 C0 -43 1.4 -44 1 -48', '#5a4050', 2, 1)); }
  D.hatgy = CSH.map(function (q) { return gy(q[0], q[1], .82); }).join('');
  D[3] = CSK.map(function (q) { return gy(q[0], q[1], 1); }).join('');
  /* 5. felragyog: fény mögötte, lángok elöl */
  D[4] = '<circle cx="0" cy="-20" r="330" fill="url(#kzFeny)" opacity=".85"/><g class="forog">';
  for (i = 0; i < 16; i++) D[4] += '<path transform="rotate(' + i * 22.5 + ')" d="M-12 -90 Q0 -190 0 ' + (i % 2 ? -250 : -300) + ' Q0 -190 12 -90Z" fill="url(#kbSugar)"/>';
  D[4] += '</g>';
  function lg(x, y, s, k) { return '<circle class="lukt" style="animation-delay:-' + R(k * .6) + 's" cx="' + x + '" cy="' + R(y - 58 * s) + '" r="' + R(46 * s) + '" fill="url(#kzFeny)"/>' + Fo(x, R(y - 40 * s), 0, s, '<g class="lang" style="animation-delay:-' + R(k * .37) + 's">' + balLang() + '</g>'); }
  D.langH = CSH.map(function (q, k) { return lg(q[0], q[1], .82, k + 7); }).join('');
  D.lang = CSK.map(function (q, k) { return lg(q[0], q[1], 1, k); }).join('') + Sz(-206, 34, 9, 0) + Sz(134, 78, 10, .7) + Sz(6, 146, 13, 1.4) + Sz(-96, 120, 8, 2) + Sz(60, -96, 8, .4) + Sz(188, 90, 8, 1.8);
  return D;
}
function balLang() { return P('M-7 0 C-13 -11 -2 -17 0 -33 C8 -20 13 -10 7 0 C4 4 -4 4 -7 0Z', '#f7a654', 1.4) + T('M-3 -1 C-6 -7 0 -11 0 -18 C5 -11 6 -5 3 -1Z', '#fff3b8'); }
function csillarKep(n, uj) {
  var D = csillar(), g = function (i, b) { return i < n ? '<g' + (uj && i === n - 1 ? ' class="uj"' : '') + '>' + b + '</g>' : ''; };
  return g(4, D[4]) + g(0, D[0]) + g(3, D.hatgy) + g(4, D.langH) + g(1, D[1]) + g(3, D[3]) + g(2, D[2]) + g(4, D.lang);
}

/* ═════ a bálterem fala ═════ */
function damaszt(x, y, s, c, o) { return Fo(R(x), R(y), 0, s, '<g opacity="' + o + '">' + T('M0 -26 C9 -16 9 -8 0 0 C-9 -8 -9 -16 0 -26Z M-4 2 C-18 -6 -26 2 -24 12 C-22 20 -12 18 -13 11 C-8 18 -6 24 0 30 C6 24 8 18 13 11 C12 18 22 20 24 12 C26 2 18 -6 4 2 C2 5 -2 5 -4 2Z', c) + '</g>'); }
function keretlec(x0, y0, x1, y1, r) {   /* aranystukkó keret, behúzott sarkokkal */
  function d(b) { var a = x0 + b, c = y0 + b, e = x1 - b, f = y1 - b; return 'M' + (a + r) + ' ' + c + ' H' + (e - r) + ' Q' + (e - r) + ' ' + (c + r) + ' ' + e + ' ' + (c + r) + ' V' + (f - r) + ' Q' + (e - r) + ' ' + (f - r) + ' ' + (e - r) + ' ' + f + ' H' + (a + r) + ' Q' + (a + r) + ' ' + (f - r) + ' ' + a + ' ' + (f - r) + ' V' + (c + r) + ' Q' + (a + r) + ' ' + (c + r) + ' ' + (a + r) + ' ' + c + 'Z'; }
  return '<path d="' + d(0) + '" fill="' + BAL.krem + '" fill-opacity=".55"/>' + P(d(0) + d(8), ARANY, 1.8) + F('M' + (x0 + r + 4) + ' ' + (y0 + 3) + ' H' + (x1 - r - 4) + ' M' + (x0 + 3) + ' ' + (y0 + r + 4) + ' V' + (y1 - r - 4), 1.7);
}
function pilaszter(x, te, al, w) {
  var s = '<rect x="' + (x + w) + '" y="' + te + '" width="12" height="' + (al - te) + '" fill="#4a2f6a" opacity=".1"/>' + P('M' + (x - w) + ' ' + al + ' V' + te + ' H' + (x + w) + ' V' + al + 'Z', BAL.krem, 2.1), i;
  for (i = -1; i < 2; i++) s += L('M' + R(x + i * w * .55) + ' ' + (te + 64) + ' V' + (al - 46), '#b9a0b8', 5, .3) + F('M' + R(x + i * w * .55 + 3.4) + ' ' + (te + 64) + ' V' + (al - 46), 1.8, .9);
  s += P('M' + (x - w - 14) + ' ' + (te - 4) + ' H' + (x + w + 14) + ' C' + (x + w + 12) + ' ' + (te + 8) + ' ' + (x + w + 8) + ' ' + (te + 10) + ' ' + (x + w + 4) + ' ' + (te + 12) + ' H' + (x - w - 4) + ' C' + (x - w - 8) + ' ' + (te + 10) + ' ' + (x - w - 12) + ' ' + (te + 8) + ' ' + (x - w - 14) + ' ' + (te - 4) + 'Z', ARANY, 2);
  [-1, 1].forEach(function (e) {
    s += P('M' + (x + e * 2) + ' ' + (te + 48) + ' C' + (x + e * w * .5) + ' ' + (te + 44) + ' ' + (x + e * w * .7) + ' ' + (te + 26) + ' ' + (x + e * (w + 2)) + ' ' + (te + 20) + ' C' + (x + e * (w + 14)) + ' ' + (te + 18) + ' ' + (x + e * (w + 14)) + ' ' + (te + 34) + ' ' + (x + e * (w + 4)) + ' ' + (te + 32) + ' C' + (x + e * w * .9) + ' ' + (te + 44) + ' ' + (x + e * w * .5) + ' ' + (te + 54) + ' ' + (x + e * 2) + ' ' + (te + 54) + 'Z', ARANY, 1.8);
  });
  s += P('M' + x + ' ' + (te + 12) + ' C' + (x + 13) + ' ' + (te + 24) + ' ' + (x + 10) + ' ' + (te + 46) + ' ' + x + ' ' + (te + 58) + ' C' + (x - 10) + ' ' + (te + 46) + ' ' + (x - 13) + ' ' + (te + 24) + ' ' + x + ' ' + (te + 12) + 'Z', ARANY, 1.9) + F('M' + (x - 4) + ' ' + (te + 26) + ' V' + (te + 44) + ' M' + (x - w - 6) + ' ' + (te + 1) + ' H' + (x + w), 2);
  return s + P('M' + (x - w - 9) + ' ' + (al + 6) + ' V' + (al - 18) + ' C' + (x - w - 2) + ' ' + (al - 22) + ' ' + (x - w) + ' ' + (al - 28) + ' ' + (x - w) + ' ' + (al - 34) + ' H' + (x + w) + ' C' + (x + w) + ' ' + (al - 28) + ' ' + (x + w + 2) + ' ' + (al - 22) + ' ' + (x + w + 9) + ' ' + (al - 18) + ' V' + (al + 6) + 'Z', BAL.krem, 2.1) + P('M' + (x - w - 1) + ' ' + (al - 34) + ' H' + (x + w + 1) + ' V' + (al - 27) + ' H' + (x - w - 1) + 'Z', ARANY, 1.5);
}
function rozsa(x, y, s, c) { return Fo(x, y, 0, s, P('M0 -13 C9 -16 15 -8 13 -1 C17 7 9 14 2 12 C-5 17 -14 10 -12 3 C-17 -5 -9 -15 0 -13Z', c, 1.5) + L('M-5 -4 C-3 -10 6 -8 5 -2 C4 4 -4 4 -3 -1 M-9 2 C-6 9 4 10 9 3', K(c), 1.4, .6) + F('M-8 -7 C-5 -11 0 -11 3 -10', 1.8)); }
function fuzer(x0, x1, y, d) {   /* belógó rózsafüzér: kitöltött, középen vastagabb */
  var m = (x0 + x1) / 2, k = (x1 - x0) * .25, i, t, yy, s = P('M' + x0 + ' ' + y + ' C' + (x0 + k * .7) + ' ' + (y + d) + ' ' + (m - k * .5) + ' ' + (y + d + 6) + ' ' + m + ' ' + (y + d + 6) + ' C' + (m + k * .5) + ' ' + (y + d + 6) + ' ' + (x1 - k * .7) + ' ' + (y + d) + ' ' + x1 + ' ' + y + ' C' + (x1 - k * .9) + ' ' + (y + d * .62) + ' ' + (m + k * .5) + ' ' + (y + d - 12) + ' ' + m + ' ' + (y + d - 12) + ' C' + (m - k * .5) + ' ' + (y + d - 12) + ' ' + (x0 + k * .9) + ' ' + (y + d * .62) + ' ' + x0 + ' ' + y + 'Z', '#93c79a', 1.8);
  function mely(t) { return y + (d - 1) * Math.pow(Math.sin(Math.PI * t), .62); }
  for (i = 1; i < 8; i += 2) { t = i / 8; s += Fo(R(x0 + (x1 - x0) * t), R(mely(t) + 7), R((t - .5) * -60), .8, P('M0 0 C-9 4 -9 14 0 20 C9 14 9 4 0 0Z', '#a9d9a4', 1.4)); }
  for (i = 2; i < 8; i += 2) { t = i / 8; yy = mely(t); s += rozsa(R(x0 + (x1 - x0) * t), R(yy), .95, i === 4 ? '#f09ab0' : '#f7c3b4'); }
  [x0, x1].forEach(function (x) { s += P('M' + (x - 2) + ' ' + y + ' C' + (x - 12) + ' ' + (y + 14) + ' ' + (x - 4) + ' ' + (y + 24) + ' ' + (x - 10) + ' ' + (y + 42) + ' L' + x + ' ' + (y + 34) + ' L' + (x + 10) + ' ' + (y + 42) + ' C' + (x + 4) + ' ' + (y + 24) + ' ' + (x + 12) + ' ' + (y + 14) + ' ' + (x + 2) + ' ' + y + 'Z', '#c9a8e6', 1.6) + P(El(x, y, 8, 8), ARANY, 1.7); });
  return s;
}
function falikar(x, y, k) {   /* kétágú báli falikar kagylóval */
  return '<circle class="lukt" style="animation-delay:-' + k + 's" cx="' + x + '" cy="' + (y - 50) + '" r="96" fill="url(#kzFeny)"/>' + Fo(x, y, 0, 1.15, [-1, 1].map(function (e) {
    return P(szalag([0, 24, e * 14, 48, e * 44, 40, e * 40, 2], 5.4, 3), ARANY, 1.8) + P('M' + (e * 40 - 13) + ' -4 H' + (e * 40 + 13) + ' C' + (e * 40 + 9) + ' 8 ' + (e * 40 - 9) + ' 8 ' + (e * 40 - 13) + ' -4Z', ARANY, 1.7) + P('M' + (e * 40 - 5.5) + ' -4 V-30 C' + (e * 40 - 3) + ' -34 ' + (e * 40 + 3) + ' -34 ' + (e * 40 + 5.5) + ' -30 V-4Z', '#fff4e2', 1.5, '#9a7c8a') +
      '<g transform="translate(' + e * 40 + ',-33) scale(.85)"><g class="lang" style="animation-delay:-' + R(k + e * .3 + .4) + 's">' + balLang() + '</g></g>';
  }).join('') + P('M0 48 C-8 38 -26 26 -24 6 C-22 -10 -14 -8 -12 -16 C-6 -24 6 -24 12 -16 C14 -8 22 -10 24 6 C26 26 8 38 0 48Z', ARANY, 2) + L('M0 40 V-16 M-3 38 C-12 22 -14 10 -12 -8 M3 38 C12 22 14 10 12 -8', K(ARANY), 1.5, .55) + F('M-18 4 C-18 -4 -13 -5 -10 -11', 2.2));
}
function marvany(W, al, H, cx, o) {   /* tükörfényes kockás márvány, távlattal */
  var yh = al - 250, s = '<rect x="0" y="' + al + '" width="' + W + '" height="' + (H - al) + '" fill="' + G('#f7ebe4') + '"/>', i, j, z = function (i) { var q = 1 - i * .062; return q > .15 ? yh + 250 / q : 1e4; }, px = function (j, y) { return R(cx + j * 84 * (y - yh) / 250); };
  for (i = 0; i < 14; i++) {
    var a = Math.min(z(i), H), b = Math.min(z(i + 1), H); if (b <= a) break;
    for (j = -12; j < 12; j++) {
      if ((i + j) % 2 || px(j + 1, b) < 0 || px(j, b) > W) continue;
      s += '<path d="M' + px(j, a) + ' ' + R(a) + ' H' + px(j + 1, a) + ' L' + px(j + 1, b) + ' ' + R(b) + ' H' + px(j, b) + 'Z" fill="' + ['#cfc0e6', '#d5c8ea', '#cabbe2'][(i * 5 + j + 24) % 3] + '"/>' + L('M' + px(j + .22, a) + ' ' + R(a + (b - a) * .3) + ' C' + px(j + .4, b) + ' ' + R(a + (b - a) * .2) + ' ' + px(j + .5, b) + ' ' + R(a + (b - a) * .8) + ' ' + px(j + .82, b) + ' ' + R(a + (b - a) * .6), '#ffffff', 1.4, .4);
    }
    s += F('M0 ' + R(a + 1.5) + ' H' + W, 1.3, .55);
  }
  for (j = -12; j <= 12; j++) s += L('M' + px(j, al) + ' ' + al + ' L' + px(j, H) + ' ' + H, '#8f7ab0', 1.1, .3);
  return s + '<rect x="0" y="' + al + '" width="' + W + '" height="' + (H - al) + '" fill="url(#kbFenylo)"/><rect x="0" y="' + al + '" width="' + W + '" height="20" fill="#4a2f6a" opacity=".13"/>' + (o || '');
}
function felho(x, y, s, o) { return Fo(x, y, 0, s, T('M-62 14 C-78 10 -72 -10 -54 -8 C-50 -28 -20 -32 -12 -16 C0 -34 34 -28 32 -8 C52 -14 66 4 54 14 C30 20 -40 20 -62 14Z', '#ffffff', o) + T('M-62 14 C-40 8 30 8 54 14 C30 20 -40 20 -62 14Z', '#d9a8c4', R(o * .45))); }
function balfal(W, al) {   /* a közös fal-alap: vakolat + halvány damaszt */
  var s = '<rect x="0" y="0" width="' + W + '" height="' + al + '" fill="url(#kbFal)"/>', i, j;
  for (j = 0; j * 62 + 30 < al; j++) for (i = -1; i * 74 < W + 40; i++) s += damaszt(i * 74 + (j % 2) * 37, j * 62 + 20, .78, '#ffffff', .34);
  return s;
}
function balterem(n, uj) {   /* 1200 × 720; n = a csillár kész darabjai */
  var W = 1200, H = 720, al = 590, s = balfal(W, al), i, pk = 122;
  /* mennyezet: festett égbolt, középen aranyrózsa */
  s += '<rect x="0" y="0" width="' + W + '" height="' + pk + '" fill="url(#kbEg)"/><g class="uszik">' + felho(150, 60, 1.05, .9) + felho(420, 34, .8, .75) + felho(812, 72, 1.15, .9) + felho(1080, 36, .85, .8) + '</g>';
  for (i = 0; i < 9; i++) s += Sz(40 + i * 142, 24 + (i * 37) % 66, 5 + i % 3, i * .5);
  s += P('M470 0 C486 34 548 52 600 52 C652 52 714 34 730 0Z', ARANY, 2.4) + P('M500 0 C514 24 560 38 600 38 C640 38 686 24 700 0Z', BAL.krem, 1.8);
  for (i = -3; i <= 3; i++) s += P('M' + (600 + i * 10) + ' 0 C' + (600 + i * 24 - 12) + ' 10 ' + (600 + i * 25 - 8) + ' 28 ' + (600 + i * 26) + ' ' + R(36 - Math.abs(i) * 4.4) + ' C' + (600 + i * 25 + 8) + ' 28 ' + (600 + i * 24 + 12) + ' 10 ' + (600 + i * 10) + ' 0Z', ARANY, 1.4);
  /* középső boltíves tükör, rózsás selyemmel */
  var f = 'M398 ' + (al - 40) + ' V300 C398 208 486 176 600 170 C714 176 802 208 802 300 V' + (al - 40) + 'Z', b = 'M410 ' + (al - 52) + ' V302 C410 220 494 188 600 182 C706 188 790 220 790 302 V' + (al - 52) + 'Z';
  s += '<path d="' + f + '" fill="url(#kbSelyem)"/><g clip-path="url(#kbFulke)">';
  for (i = 0; i < 48; i++) s += damaszt(420 + (i % 6) * 72 + (Math.floor(i / 6) % 2) * 36, 190 + Math.floor(i / 6) * 50, .72, '#d995aa', .26);
  s += '</g><ellipse cx="600" cy="372" rx="150" ry="168" fill="url(#kbSelyemF)"/>' + damaszt(600, 366, 4.4, '#d995aa', .5) + damaszt(600, 366, 4, '#fbeef0', .9) + P(f + b, ARANY, 2.1) + F('M402 ' + (al - 46) + ' V300 C403 218 480 182 592 174', 2);
  s += P('M600 150 C616 150 622 162 634 162 C630 178 618 192 600 198 C582 192 570 178 566 162 C578 162 584 150 600 150Z', ARANY, 2) + L('M600 192 V158 M592 190 C584 180 580 172 580 164 M608 190 C616 180 620 172 620 164', K(ARANY), 1.4, .55) + F('M574 168 C582 167 588 158 596 156', 2);
  /* oldalsó stukkókeretek + falikarok */
  s += keretlec(82, 212, 290, al - 52, 20) + keretlec(910, 212, 1118, al - 52, 20);
  [186, 1014].forEach(function (x, k) { s += damaszt(x, 490, 1.3, '#c9a8e6', .55) + falikar(x, 366, k * .9 + .2); });
  /* lábazat */
  s += P('M-10 ' + (al - 30) + ' H' + (W + 10) + ' V' + (al + 3) + ' H-10Z', '#efe3ee', 1.9) + P('M-10 ' + (al - 36) + ' H' + (W + 10) + ' V' + (al - 28) + ' H-10Z', ARANY, 1.5) + F('M0 ' + (al - 22) + ' H' + W, 2.2, .8);
  /* párkány, fogsor, füzérek */
  s += P('M-10 ' + pk + ' H' + (W + 10) + ' V' + (pk + 26) + ' H-10Z', BAL.krem, 2) + P('M-10 ' + (pk - 8) + ' H' + (W + 10) + ' V' + (pk + 4) + ' H-10Z', ARANY, 1.8) + F('M0 ' + (pk - 5) + ' H' + W, 2);
  for (i = 0; i < 50; i++) s += '<path d="M' + (i * 24 + 4) + ' ' + (pk + 9) + ' h13 v12 h-13Z" fill="' + G('#e9d9ea') + '" stroke="#a58aae" stroke-width="1"/>';
  s += '<rect x="0" y="' + (pk + 27) + '" width="' + W + '" height="10" fill="#4a2f6a" opacity=".1"/>' + fuzer(66, 306, pk + 40, 34) + fuzer(894, 1134, pk + 40, 34);
  s += marvany(W, al, H, 600, n > 4 ? '<ellipse cx="600" cy="654" rx="400" ry="66" fill="url(#kzFeny)"/><ellipse class="lukt" cx="600" cy="652" rx="260" ry="42" fill="url(#kzFeny)"/>' : '<ellipse cx="600" cy="652" rx="330" ry="52" fill="url(#kbKod)" opacity=".7"/>');
  [344, 856, 18, 1182].forEach(function (x) { var t = (x - 600) * .16; s += pilaszter(x, pk + 30, al, 28) + '<path d="M' + (x - 26) + ' ' + (al + 8) + ' H' + (x + 26) + ' L' + R(x + 30 + t) + ' ' + (al + 88) + ' H' + R(x - 30 + t) + 'Z" fill="#fffaf2" opacity=".3"/>'; });
  /* az 5. darab után az egész teremben fénypettyek táncolnak */
  if (n > 4) {
    s += '<rect width="' + W + '" height="' + H + '" fill="url(#kbMeleg)"/>';
    for (i = 0; i < 34; i++) { var x = 30 + vel(i + 2) * 1140, y = 175 + vel(i + 60) * 500, r = 5 + vel(i + 5) * 6; s += '<ellipse class="lukt" style="animation-delay:-' + R(vel(i) * 3) + 's" cx="' + R(x) + '" cy="' + R(y) + '" rx="' + R(r) + '" ry="' + (y > al ? 3 : R(r)) + '" fill="' + ['#fff3b0', '#ffffff', '#ffd9e6', '#d8ecff'][i % 4] + '"/>'; }
  }
  if (n) s += '<g transform="translate(600,346)">' + csillarKep(n, uj) + '</g>';
  for (i = 0; i < 12; i++) s += '<circle class="pihe" style="animation-delay:-' + R(i * .9) + 's" cx="' + R(120 + vel(i + 3) * 960) + '" cy="' + R(240 + vel(i + 9) * 330) + '" r="' + R(1.8 + vel(i) * 2) + '" fill="#fffbe6"/>';
  return s;
}

/* ═════ vendégbáb — matek-tárgy, nem lakó: mind egyforma, csak a kendője más. (0,0) = a talpa; a kendő csomója (0,-57) ═════ */
var KENDO = ['#e4636a', '#4f93dc', '#f2bf3f', '#6dbb7c', '#a07fd8', '#fffaf2'];
function kvonal(c) { return c === '#fffaf2' ? '#8a7a96' : 0; }   /* a fehér kendőnek sötétebb körvonal kell */
function bab(c, vil) {
  var f = '#f8dcb8', vk = '#7d5438';
  var s = '<ellipse cx="0" cy="5" rx="42" ry="8" fill="#4a2f6a" opacity=".2"/>' + (vil ? '<ellipse class="lukt" cx="0" cy="4" rx="58" ry="15" fill="#ffd95e" opacity=".9"/><circle class="lukt" cx="0" cy="-62" r="92" fill="url(#kzFeny)"/>' : '');
  s += P('M-33 1 C-36 -22 -22 -42 -15 -60 C-32 -70 -34 -118 0 -120 C34 -118 32 -70 15 -60 C22 -42 36 -22 33 1 C20 9 -20 9 -33 1Z', f, 2.5, vk);
  s += T('M9 -54 C14 -38 18 -18 14 6 C22 6 29 4 33 1 C36 -22 22 -42 15 -60Z', '#a0603f', .25) + F('M-18 -42 C-23 -30 -27 -20 -27 -8', 3.2, .7);
  /* festett haj: egy sima sapka-ív, kis konttyal */
  s += P('M-7 -119 C-8 -130 0 -139 9 -137 C17 -135 17 -125 10 -125 C6 -125 6 -130 9 -131 C3 -131 2 -124 5 -118 C1 -116 -4 -116 -7 -119Z', '#a8704a', 1.9, vk) + P('M-26 -88 C-30 -112 -12 -123 0 -123 C12 -123 30 -112 26 -88 C20 -102 8 -105 -2 -106 C-10 -104 -22 -100 -26 -88Z', '#a8704a', 2, vk) + F('M-18 -107 C-13 -114 -7 -116 -1 -117', 2.6, .6);
  s += T(El(-9, -86, 3.3, 4.6) + El(9, -86, 3.3, 4.6), '#3b2a56') + T(El(-7.8, -88, 1.3, 1.6) + El(10.2, -88, 1.3, 1.6), '#ffffff') + L('M-5 -77 C-2 -73 2 -73 5 -77', '#8a4a3a', 2, .9) + T(El(-16, -79, 4.4, 2.8) + El(16, -79, 4.4, 2.8), '#f28f9c', .6);
  s += P('M-34 1 C-35 -4 -35 -8 -34 -11 C-18 -3 18 -3 34 -11 C35 -8 35 -4 34 1 C20 10 -20 10 -34 1Z', ARANY, 2) + F('M-29 -4 C-18 0 -6 1 2 1', 2);
  /* háromszög-kendő csomóval: ebből indul a szalag is */
  return s + P('M-19 -66 C-8 -60 8 -60 19 -66 C23 -60 22 -55 18 -52 C12 -38 6 -30 0 -26 C-6 -30 -12 -38 -18 -52 C-22 -55 -23 -60 -19 -66Z', c, 2.1, kvonal(c)) + T('M6 -58 C12 -59 16 -61 19 -66 C23 -60 22 -55 18 -52 C12 -38 6 -30 0 -26 C4 -36 7 -46 6 -58Z', '#4a2f5a', .13) + P('M-2 -59 C-12 -70 -20 -62 -15 -55 C-12 -51 -6 -53 -2 -56Z M2 -59 C12 -70 20 -62 15 -55 C12 -51 6 -53 2 -56Z', c, 1.8, kvonal(c)) + csomo(c) + F('M-14 -50 C-10 -42 -6 -37 -3 -34', 2, .6);
}
function csomo(c) { return P(El(0, -57, 5.4, 5.6), mix(c, '#ffffff', .2), 1.7, kvonal(c)); }
function vendegek() { var s = balfal(900, 190) + '<rect width="900" height="190" fill="#fffaf4" opacity=".4"/>' + marvany(900, 190, 270, 450) + P('M-10 180 H910 V192 H-10Z', ARANY, 1.5); KENDO.forEach(function (c, i) { s += Fo(90 + i * 144, 232, 0, 1.3, bab(c)); }); return s; }

/* ═════ köd — puha, a szélén elfogyó; nem árulja el, mennyi van mögötte ═════ */
function kod(x, y, w, h, n, suru) {
  var s = '', i;
  if (suru) [[0, 0, .46, .46], [-.24, -.2, .28, .3], [.24, -.2, .28, .3], [-.24, .2, .28, .3], [.24, .2, .28, .3], [0, -.24, .3, .28], [0, .24, .3, .28]].forEach(function (q) { s += '<ellipse cx="' + R(x + q[0] * w) + '" cy="' + R(y + q[1] * h) + '" rx="' + R(q[2] * w) + '" ry="' + R(q[3] * h) + '" fill="url(#kbKodM)"/>'; });
  for (i = 0; i < 16; i++) { var a = vel(n + i * 3.1), b = vel(n + i * 5.7); s += '<ellipse cx="' + R(x + (a - .5) * w * .66) + '" cy="' + R(y + (b - .5) * h * .7) + '" rx="' + R(w * (.24 + .1 * vel(n + i))) + '" ry="' + R(h * (.22 + .1 * vel(n + i * 2))) + '" fill="url(#' + (i % 3 ? 'kbKod' : 'kbKod2') + ')"/>'; }
  for (i = 0; i < 3; i++) { var kx = x + (i - 1) * w * .24, ky = y + [-.16, .12, -.04][i] * h; s += F('M' + R(kx - 34) + ' ' + R(ky + 4) + ' C' + R(kx - 16) + ' ' + R(ky - 12) + ' ' + R(kx + 10) + ' ' + R(ky + 12) + ' ' + R(kx + 26) + ' ' + R(ky - 2) + ' C' + R(kx + 34) + ' ' + R(ky - 12) + ' ' + R(kx + 18) + ' ' + R(ky - 16) + ' ' + R(kx + 18) + ' ' + R(ky - 7), 3, .85); }
  return '<g class="kodu" style="animation-delay:-' + R(vel(n) * 7) + 's">' + s + '</g>';
}

/* ═════ báli holmi és számkártya az ágrajzra ═════ */
function ruha(c) {   /* (0,0) = közép, kb. 84 × 104 */
  return P('M-13 -50 C-10 -44 10 -44 13 -50 L18 -46 C16 -34 12 -26 10 -16 C26 2 40 26 43 46 C32 54 22 44 14 51 C6 56 -6 56 -14 51 C-22 44 -32 54 -43 46 C-40 26 -26 2 -10 -16 C-12 -26 -16 -34 -18 -46Z', c, 2.4) + T('M4 -14 C12 8 16 30 14 51 C22 44 32 54 43 46 C40 26 26 2 10 -16Z', '#4a2f5a', .15) + L('M-5 -12 C-12 8 -18 28 -18 47 M2 -12 C3 10 2 32 1 53', K(c), 1.5, .45) + P('M-11 -19 H11 L13 -11 C5 -7 -5 -7 -13 -11Z', ARANY, 1.7) + F('M-14 -2 C-24 14 -31 28 -34 40 M-12 -42 C-11 -34 -9 -30 -8 -24', 2.8, .7) + P('M0 -17 C-9 -24 -13 -14 -8 -11 C-5 -10 -2 -12 0 -14 C2 -12 5 -10 8 -11 C13 -14 9 -24 0 -17Z', mix(c, '#ffffff', .35), 1.4);
}
function cipo(c) {   /* báli cipő oldalról, kb. 62 × 44 */
  return P('M-30 -15 C-24 -19 -18 -17 -14 -11 C-6 0 6 4 18 5 C28 6 33 11 31 17 C16 20 2 19 -10 12 C-15 10 -19 7 -21 5 C-22 10 -23 15 -24 20 H-30 C-30 9 -33 -4 -30 -15Z', c, 2.2) + T('M-30 -2 C-24 4 -12 14 4 15 C14 16 24 16 32 14 L31 17 C16 20 2 19 -10 12 C-15 10 -19 7 -21 5 C-22 10 -23 15 -24 20 H-30Z', '#4a2f5a', .17) + F('M-24 -12 C-18 -4 -8 4 4 8', 2.4, .75) + P('M8 2 C2 -6 -3 1 2 5 C4 6 6 5 8 4 C10 6 13 7 15 5 C19 0 13 -6 8 2Z', ARANY, 1.4);
}
function szkartya(t) { return P('M-21 -28 H21 C26 -28 27 -27 27 -22 V22 C27 27 26 28 21 28 H-21 C-26 28 -27 27 -27 22 V-22 C-27 -27 -26 -28 -21 -28Z', '#fffaf0', 2.2, '#6a5484') + F('M-21 20 V-22 H14', 2.2, .95) + '<text x="0" y="12" text-anchor="middle" font-size="34" font-weight="700" font-family="Fredoka,Segoe UI,sans-serif" fill="#4a3a6e">' + t + '</text>'; }

/* ═════ ágrajz ködben: gy = [[gyökér-rajz, [levelek]], …]; lat = ennyi ág látszik ═════ */
function agrajz(gy, lat, o) {
  var W = 900, H = 470, s = balfal(W, H) + '<rect width="900" height="470" fill="#fffaf4" opacity=".45"/>' + keretlec(10, 10, 890, 460, 18), ossz = gy.reduce(function (a, g) { return a + g[1].length; }, 0), ox = 40, ny = 820 / (ossz + (gy.length - 1) * .55), agak = '', kodok = '', fejek = '';
  gy.forEach(function (g, i) {
    var m = g[1].length, cx = ox + ny * m / 2, k = '', v = i < lat;
    g[1].forEach(function (l, j) {
      var x = ox + ny * (j + .5), p = [cx, 138, cx, 236, x, 214, x, 322];
      k += P(szalag(p, 6.5, 2.6), ARANY, 1.8) + F(iv(p.map(function (z, q) { return q % 2 ? z : z - 1.8; })), 1.6, .6);
      k += Fo(R(x), 280, x < cx ? 150 : 30, .62, P('M0 0 C6 -11 20 -11 28 0 C20 9 6 9 0 0Z', '#a9d9a4', 1.8) + L('M4 0 H20', '#4f7f5a', 1.4, .5)) + Fo(R(x), 356, 0, o.ls || 1, l);
    });
    agak += '<g class="ag' + (v ? '' : ' rejt') + '">' + k + P(El(R(cx), 138, 8, 8), ARANY, 1.8) + '</g>';
    fejek += Fo(R(cx), 78, 0, o.gs || 1, g[0]);
    kodok += '<g class="agkod' + (v ? ' el' : '') + '">' + kod(R(cx), 276, o.kw || ny * m * 1.16 + 30, 260, i * 31 + 5, true) + '</g>';
    ox += ny * (m + .55);
  });
  return s + agak + kodok + fejek;
}
function agRuha(lat) { var c = ['#e4636a', '#4f93dc', '#f2bf3f', '#6dbb7c'].map(cipo); return agrajz([[ruha('#f09ab0'), c], [ruha('#8fb8ee'), c], [ruha('#c0a2ea'), c]], lat, { gs: 1.04, ls: .86 }); }
function agSzam(lat) { return agrajz([1, 2, 3, 4].map(function (t) { for (var l = [], i = 0; i < t; i++) l.push(szkartya(i)); return [szkartya(t), l]; }), lat, { gs: 1.1, ls: .98 }); }

/* ═════ kézfogás — két ember gondol egymásra, mégis EGY kézfogás (Gergő ötlete, 2026-12-19) ═════ */
function kez(c) {   /* (0,0) = a csukló, jobbra nyúlik, kb. 43 hosszú */
  return P('M2 -8 C9 -13 14 -12 18 -10 C18 -17 22 -21 26 -19 C29 -17 27 -12 27 -9 C35 -9 43 -7 43 -3 C44 0 42 1 41 1.5 C43 4 41 7 38 7.5 C38 10 35 12 32 12 C22 14 10 13 2 8Z', '#fffdf8', 2, '#6a5484') + L('M30 1 H40 M29 7 H37', '#6a5484', 1.5, .55) + T('M4 4 C14 9 26 8 34 10 C24 14 10 13 2 8Z', '#b79ae0', .35) + P('M-4 -10 C0 -12 5 -11 6 -9 C8 -3 8 4 6 10 C4 12 0 12 -4 10 C-6 4 -6 -4 -4 -10Z', c, 1.9, kvonal(c)) + F('M-1 -7 C0 -3 0 1 -1 4', 1.8, .7);
}
function ajandek(c) { var k = kvonal(c); return P('M-15 -8 H15 V15 C6 18 -6 18 -15 15Z', c, 2, k) + P('M-18 -14 H18 V-5 H-18Z', mix(c, '#ffffff', .25), 1.9, k) + P('M-4 -14 H4 V16.6 H-4Z', ARANY, 1.4) + P('M0 -14 C-12 -26 -18 -14 -8 -13Z M0 -14 C12 -26 18 -14 8 -13Z', ARANY, 1.6) + F('M-11 -2 V10', 2); }
function gondolat(x, y, w, h, fx, fy) {   /* gondolatfelhő, két kis buborékkal a fej felé */
  var a = w / 2, b = h / 2;
  return [[.62, 8], [.88, 5]].map(function (q) { return P(El(R(x + (fx - x) * q[0]), R(y + b + (fy - y - b) * q[0]), q[1], q[1]), '#ffffff', 1.8, '#8a7ab0'); }).join('') +
    P('M' + R(x - a * .72) + ' ' + R(y + b * .78) + ' C' + R(x - a * 1.12) + ' ' + R(y + b * .8) + ' ' + R(x - a * 1.14) + ' ' + R(y - b * .1) + ' ' + R(x - a * .84) + ' ' + R(y - b * .22) + ' C' + R(x - a * .9) + ' ' + R(y - b * 1.02) + ' ' + R(x - a * .34) + ' ' + R(y - b * 1.16) + ' ' + R(x - a * .2) + ' ' + R(y - b * .82) + ' C' + R(x + a * .04) + ' ' + R(y - b * 1.22) + ' ' + R(x + a * .6) + ' ' + R(y - b * 1.14) + ' ' + R(x + a * .6) + ' ' + R(y - b * .66) + ' C' + R(x + a * 1.02) + ' ' + R(y - b * .72) + ' ' + R(x + a * 1.16) + ' ' + R(y) + ' ' + R(x + a * .9) + ' ' + R(y + b * .2) + ' C' + R(x + a * 1.08) + ' ' + R(y + b * .86) + ' ' + R(x + a * .6) + ' ' + R(y + b * 1.1) + ' ' + R(x + a * .34) + ' ' + R(y + b * .84) + ' C' + R(x + a * .1) + ' ' + R(y + b * 1.14) + ' ' + R(x - a * .5) + ' ' + R(y + b * 1.14) + ' ' + R(x - a * .72) + ' ' + R(y + b * .78) + 'Z', '#fbf9ff', 2.2, '#8a7ab0');
}
function palota(W, al, H) { return balfal(W, al) + '<rect width="' + W + '" height="' + al + '" fill="#fffaf4" opacity=".4"/>' + marvany(W, al, H, W / 2) + '<rect y="' + al + '" width="' + W + '" height="' + (H - al) + '" fill="#fffaf4" opacity=".55"/>' + P('M-10 ' + (al - 10) + ' H' + (W + 10) + ' V' + (al + 2) + ' H-10Z', ARANY, 1.5); }
function kar(x, y, e, hx, hy, c, m, kz) {   /* igazi kar a vállból, végén kesztyű */
  return P(szalag([x, y, x + e * 40, y + 34, hx - e * 50, hy + 8, hx, hy], 13, 9.5), '#f8dcb8', 2.3, '#7d5438') + F('M' + R(x + e * 16) + ' ' + R(y + 9) + ' C' + R(x + e * 36) + ' ' + R(y + 24) + ' ' + R(hx - e * 46) + ' ' + R(hy + 2) + ' ' + R(hx - e * 12) + ' ' + R(hy - 4), 2.2, .6) + (kz === false ? '' : '<g transform="translate(' + hx + ',' + hy + ') scale(' + e * m + ',' + m + ')">' + kez(c) + '</g>');
}
function par(n) {   /* 1: a piros gondol · 2: a kék is · 3: kezet fognak · 4: ajándék */
  var W = 760, H = 450, A = [205, 418], B = [555, 418], m = 1.5, cp = KENDO[0], ck = KENDO[1], s = palota(W, 300, H), vy = 418 - 57 * m;
  s += Fo(A[0], A[1], 0, m, bab(cp, n === 1)) + Fo(B[0], B[1], 0, m, bab(ck, n === 2));
  if (n < 4) s += gondolat(205, 92, 170, 138, 205, 206) + Fo(205, 142, 0, .72, bab(ck));
  if (n === 2 || n === 3) s += gondolat(555, 92, 170, 138, 555, 206) + Fo(555, 142, 0, .72, bab(cp));
  if (n === 3) s += '<circle class="lukt" cx="380" cy="352" r="100" fill="url(#kzFeny)"/>' + kar(228, vy + 4, 1, 336, 356, cp, 1.6) + kar(532, vy + 4, -1, 424, 356, ck, 1.6);
  if (n === 4) s += kar(228, vy + 4, 1, 300, 330, cp, 1.5) + kar(532, vy + 4, -1, 460, 330, ck, 1.5) + Fo(334, 288, 0, 1.7, ajandek(cp)) + Fo(426, 288, 0, 1.7, ajandek(ck));
  return s;
}
function negyen(n) {   /* 4 vendég: 1 = egy gondol, a többi ködben · 2 = mindenki gondol · 3 = egy pár kiemelve */
  var W = 900, H = 360, s = palota(W, 250, H), i, j;
  for (i = 0; i < 4; i++) {
    var x = 117 + i * 222, v = n > 1 || i === 0, g = '', k = 0;
    s += '<g' + (v ? '' : ' opacity=".5"') + '>' + Fo(x, 336, 0, 1.12, bab(KENDO[i], n === 1 && !i)) + '</g>';
    if (!v) { s += kod(x, 250, 215, 190, i * 17 + 3); continue; }
    g = gondolat(x, 88, 206, 112, x, 180);
    for (j = 0; j < 4; j++) if (j !== i) {
      var px = x - 60 + 60 * k++, ki = n === 3 && i + j === 1;
      g += (ki ? '<ellipse class="lukt" cx="' + px + '" cy="92" rx="36" ry="46" fill="#ffd95e"/>' : '') + '<g' + (n === 3 && !ki ? ' opacity=".28"' : '') + '>' + Fo(px, 124, 0, .56, bab(KENDO[j])) + '</g>';
    }
    s += g;
  }
  return s;
}
