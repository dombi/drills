/* ============ 6j5a4) 💃 BÁLTEREM-RAJZKÉSZLET — a jóváhagyott rajzok (1. kód-kör, 2026-12-19) ============
   Forrás: terv/utca-rajzok/kastely-bal.js, -bal-targyak.js, -bal-elv.js, -bal-muvelet.js (stílusminta, rajzterv, számolós képernyő ✅), VÁLTOZATLAN
   formákkal, zárt névtérben; az eszközöket (P, L, F, G …) a ZT_RAJZ.eszkoz adja. Azonosítók: ta-bt-…, a mozgások a zt-… osztályok (style.css).
   Kifelé: csillar() · terem() a 2400 × 720-as terem · hatter() a számolós kép fala és márványpadlója · lap() a kottaállvány a művelettel ·
   elem(m, i) egy báb, ruha, cipő, kalap, maszk, öv, kocka, számkártya … · jel(fajta, a, b) egy pár egy kártyán · suruKod() köd, ami nem árulja el, mi van mögötte (a végigvezetés táblája: vegigvezetes.js). */
var BT_RAJZ = (function (E) {
var G = E.G, K = E.K, P = E.P, L = E.L, F = E.F, T = E.T, El = E.El, Sz = E.Sz, Fo = E.Fo, R = E.R, vel = E.vel, mix = E.mix, ARANY = E.ARANY, BOR = E.BOR;
var DEFS = '<linearGradient id="ta-bt-fal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9ebfa"/><stop offset=".6" stop-color="#dddcf2"/><stop offset="1" stop-color="#d2cbe8"/></linearGradient><linearGradient id="ta-bt-eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c8f0"/><stop offset=".7" stop-color="#d9dff6"/><stop offset="1" stop-color="#fbdfe2"/></linearGradient><linearGradient id="ta-bt-fenylo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".5"/><stop offset=".5" stop-color="#ffffff" stop-opacity=".08"/><stop offset="1" stop-color="#7a5a9a" stop-opacity=".18"/></linearGradient><linearGradient id="ta-bt-sugar" gradientUnits="userSpaceOnUse" x1="0" y1="-90" x2="0" y2="-300"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".7"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient><radialGradient id="ta-bt-kod"><stop offset="0" stop-color="#ffffff" stop-opacity=".85"/><stop offset=".55" stop-color="#f6f1ff" stop-opacity=".5"/><stop offset="1" stop-color="#eee8fb" stop-opacity="0"/></radialGradient><radialGradient id="ta-bt-kod2"><stop offset="0" stop-color="#d9cff0" stop-opacity=".8"/><stop offset=".6" stop-color="#e3dbf5" stop-opacity=".4"/><stop offset="1" stop-color="#e3dbf5" stop-opacity="0"/></radialGradient><radialGradient id="ta-bt-kodM"><stop offset="0" stop-color="#ece6f9"/><stop offset=".5" stop-color="#ece6f9" stop-opacity=".95"/><stop offset="1" stop-color="#ece6f9" stop-opacity="0"/></radialGradient><linearGradient id="ta-bt-selyem" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#fdf1f1"/><stop offset=".55" stop-color="#f6dde4"/><stop offset="1" stop-color="#eac9d8"/></linearGradient><radialGradient id="ta-bt-selyemF"><stop offset="0" stop-color="#fff8f4" stop-opacity=".95"/><stop offset="1" stop-color="#fff8f4" stop-opacity="0"/></radialGradient><clipPath id="ta-bt-fulke"><path d="M410 538 V302 C410 220 494 188 600 182 C706 188 790 220 790 302 V538Z"/></clipPath>';
var BAL = { krem: '#fbf2e8' };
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
  D[4] = '<circle cx="0" cy="-20" r="330" fill="url(#ta-zt-feny)" opacity=".85"/><g class="zt-forog">';
  for (i = 0; i < 16; i++) D[4] += '<path transform="rotate(' + i * 22.5 + ')" d="M-12 -90 Q0 -190 0 ' + (i % 2 ? -250 : -300) + ' Q0 -190 12 -90Z" fill="url(#ta-bt-sugar)"/>';
  D[4] += '</g>';
  function lg(x, y, s, k) { return '<circle class="zt-lukt" style="animation-delay:-' + R(k * .6) + 's" cx="' + x + '" cy="' + R(y - 58 * s) + '" r="' + R(46 * s) + '" fill="url(#ta-zt-feny)"/>' + Fo(x, R(y - 40 * s), 0, s, '<g class="zt-lang" style="animation-delay:-' + R(k * .37) + 's">' + balLang() + '</g>'); }
  D.langH = CSH.map(function (q, k) { return lg(q[0], q[1], .82, k + 7); }).join('');
  D.lang = CSK.map(function (q, k) { return lg(q[0], q[1], 1, k); }).join('') + Sz(-206, 34, 9, 0) + Sz(134, 78, 10, .7) + Sz(6, 146, 13, 1.4) + Sz(-96, 120, 8, 2) + Sz(60, -96, 8, .4) + Sz(188, 90, 8, 1.8);
  return D;
}
function balLang() { return P('M-7 0 C-13 -11 -2 -17 0 -33 C8 -20 13 -10 7 0 C4 4 -4 4 -7 0Z', '#f7a654', 1.4) + T('M-3 -1 C-6 -7 0 -11 0 -18 C5 -11 6 -5 3 -1Z', '#fff3b8'); }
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
  return '<circle class="zt-lukt" style="animation-delay:-' + k + 's" cx="' + x + '" cy="' + (y - 50) + '" r="96" fill="url(#ta-zt-feny)"/>' + Fo(x, y, 0, 1.15, [-1, 1].map(function (e) {
    return P(szalag([0, 24, e * 14, 48, e * 44, 40, e * 40, 2], 5.4, 3), ARANY, 1.8) + P('M' + (e * 40 - 13) + ' -4 H' + (e * 40 + 13) + ' C' + (e * 40 + 9) + ' 8 ' + (e * 40 - 9) + ' 8 ' + (e * 40 - 13) + ' -4Z', ARANY, 1.7) + P('M' + (e * 40 - 5.5) + ' -4 V-30 C' + (e * 40 - 3) + ' -34 ' + (e * 40 + 3) + ' -34 ' + (e * 40 + 5.5) + ' -30 V-4Z', '#fff4e2', 1.5, '#9a7c8a') +
      '<g transform="translate(' + e * 40 + ',-33) scale(.85)"><g class="zt-lang" style="animation-delay:-' + R(k + e * .3 + .4) + 's">' + balLang() + '</g></g>';
  }).join('') + P('M0 48 C-8 38 -26 26 -24 6 C-22 -10 -14 -8 -12 -16 C-6 -24 6 -24 12 -16 C14 -8 22 -10 24 6 C26 26 8 38 0 48Z', ARANY, 2) + L('M0 40 V-16 M-3 38 C-12 22 -14 10 -12 -8 M3 38 C12 22 14 10 12 -8', K(ARANY), 1.5, .55) + F('M-18 4 C-18 -4 -13 -5 -10 -11', 2.2));
}
function marvany(W, al, H, cx, o, X) {   /* tükörfényes kockás márvány, távlattal; X: ennyivel a kép két széle után is */
  X = X || 0; var J = Math.ceil((W / 2 + X) / 84) + 3, B = -X, S = W + 2 * X;
  var yh = al - 250, s = '<rect x="' + B + '" y="' + al + '" width="' + S + '" height="' + (H - al) + '" fill="' + G('#f7ebe4') + '"/>', i, j, z = function (i) { var q = 1 - i * .062; return q > .15 ? yh + 250 / q : 1e4; }, px = function (j, y) { return R(cx + j * 84 * (y - yh) / 250); };
  for (i = 0; i < 14; i++) {
    var a = Math.min(z(i), H), b = Math.min(z(i + 1), H); if (b <= a) break;
    for (j = -J; j < J; j++) {
      if ((i + j) % 2 || px(j + 1, b) < B || px(j, b) > W + X) continue;
      s += '<path d="M' + px(j, a) + ' ' + R(a) + ' H' + px(j + 1, a) + ' L' + px(j + 1, b) + ' ' + R(b) + ' H' + px(j, b) + 'Z" fill="' + ['#cfc0e6', '#d5c8ea', '#cabbe2'][(i * 5 + j + 90) % 3] + '"/>' + L('M' + px(j + .22, a) + ' ' + R(a + (b - a) * .3) + ' C' + px(j + .4, b) + ' ' + R(a + (b - a) * .2) + ' ' + px(j + .5, b) + ' ' + R(a + (b - a) * .8) + ' ' + px(j + .82, b) + ' ' + R(a + (b - a) * .6), '#ffffff', 1.4, .4);
    }
    s += F('M' + B + ' ' + R(a + 1.5) + ' H' + (W + X), 1.3, .55);
  }
  for (j = -J; j <= J; j++) s += L('M' + px(j, al) + ' ' + al + ' L' + px(j, H) + ' ' + H, '#8f7ab0', 1.1, .3);
  return s + '<rect x="' + B + '" y="' + al + '" width="' + S + '" height="' + (H - al) + '" fill="url(#ta-bt-fenylo)"/><rect x="' + B + '" y="' + al + '" width="' + S + '" height="20" fill="#4a2f6a" opacity=".13"/>' + (o || '');
}
function felho(x, y, s, o) { return Fo(x, y, 0, s, T('M-62 14 C-78 10 -72 -10 -54 -8 C-50 -28 -20 -32 -12 -16 C0 -34 34 -28 32 -8 C52 -14 66 4 54 14 C30 20 -40 20 -62 14Z', '#ffffff', o) + T('M-62 14 C-40 8 30 8 54 14 C30 20 -40 20 -62 14Z', '#d9a8c4', R(o * .45))); }
function balfal(W, al, X, Y) {   /* a közös fal-alap: vakolat + halvány damaszt; X, Y: ennyivel a kép széle után is */
  X = X || 0; Y = Y || 0; var r = '<rect x="' + -X + '" y="' + -Y + '" width="' + (W + 2 * X) + '" height="' + (al + Y) + '" fill="url(#ta-bt-';
  return r + 'fal)"/>' + r + 'dam)"/>';
}
var KENDO = ['#e4636a', '#4f93dc', '#f2bf3f', '#6dbb7c', '#a07fd8', '#fffaf2'];
function kvonal(c) { return c === '#fffaf2' ? '#8a7a96' : 0; }   /* a fehér kendőnek sötétebb körvonal kell */
function bab(c, vil) {
  var f = '#f8dcb8', vk = '#7d5438';
  var s = '<ellipse cx="0" cy="5" rx="42" ry="8" fill="#4a2f6a" opacity=".2"/>' + (vil ? '<ellipse class="zt-lukt" cx="0" cy="4" rx="58" ry="15" fill="#ffd95e" opacity=".9"/><circle class="zt-lukt" cx="0" cy="-62" r="92" fill="url(#ta-zt-feny)"/>' : '');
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
function suruKod(x, y, w, h) { return '<g class="zt-kodu">' + [[-.25, -.22], [.25, -.22], [0, 0], [-.25, .24], [.25, .24], [0, -.1], [0, .2]].map(function (q) { return '<ellipse cx="' + R(x + q[0] * w) + '" cy="' + R(y + q[1] * h) + '" rx="' + R(w * .42) + '" ry="' + R(h * .34) + '" fill="url(#ta-bt-kodM)"/>'; }).join('') + '</g>'; }
function kod(x, y, w, h, n) {
  var s = '', i;
  for (i = 0; i < 16; i++) { var a = vel(n + i * 3.1), b = vel(n + i * 5.7); s += '<ellipse cx="' + R(x + (a - .5) * w * .66) + '" cy="' + R(y + (b - .5) * h * .7) + '" rx="' + R(w * (.24 + .1 * vel(n + i))) + '" ry="' + R(h * (.22 + .1 * vel(n + i * 2))) + '" fill="url(#' + (i % 3 ? 'ta-bt-kod' : 'ta-bt-kod2') + ')"/>'; }
  for (i = 0; i < 3; i++) { var kx = x + (i - 1) * w * .24, ky = y + [-.16, .12, -.04][i] * h; s += F('M' + R(kx - 34) + ' ' + R(ky + 4) + ' C' + R(kx - 16) + ' ' + R(ky - 12) + ' ' + R(kx + 10) + ' ' + R(ky + 12) + ' ' + R(kx + 26) + ' ' + R(ky - 2) + ' C' + R(kx + 34) + ' ' + R(ky - 12) + ' ' + R(kx + 18) + ' ' + R(ky - 16) + ' ' + R(kx + 18) + ' ' + R(ky - 7), 3, .85); }
  return '<g class="zt-kodu" style="animation-delay:-' + R(vel(n) * 7) + 's">' + s + '</g>';
}
function ruha(c) {   /* (0,0) = közép, kb. 84 × 104 */
  return P('M-13 -50 C-10 -44 10 -44 13 -50 L18 -46 C16 -34 12 -26 10 -16 C26 2 40 26 43 46 C32 54 22 44 14 51 C6 56 -6 56 -14 51 C-22 44 -32 54 -43 46 C-40 26 -26 2 -10 -16 C-12 -26 -16 -34 -18 -46Z', c, 2.4) + T('M4 -14 C12 8 16 30 14 51 C22 44 32 54 43 46 C40 26 26 2 10 -16Z', '#4a2f5a', .15) + L('M-5 -12 C-12 8 -18 28 -18 47 M2 -12 C3 10 2 32 1 53', K(c), 1.5, .45) + P('M-11 -19 H11 L13 -11 C5 -7 -5 -7 -13 -11Z', ARANY, 1.7) + F('M-14 -2 C-24 14 -31 28 -34 40 M-12 -42 C-11 -34 -9 -30 -8 -24', 2.8, .7) + P('M0 -17 C-9 -24 -13 -14 -8 -11 C-5 -10 -2 -12 0 -14 C2 -12 5 -10 8 -11 C13 -14 9 -24 0 -17Z', mix(c, '#ffffff', .35), 1.4);
}
function cipo(c) {   /* báli cipő oldalról, kb. 62 × 44 */
  return P('M-30 -15 C-24 -19 -18 -17 -14 -11 C-6 0 6 4 18 5 C28 6 33 11 31 17 C16 20 2 19 -10 12 C-15 10 -19 7 -21 5 C-22 10 -23 15 -24 20 H-30 C-30 9 -33 -4 -30 -15Z', c, 2.2) + T('M-30 -2 C-24 4 -12 14 4 15 C14 16 24 16 32 14 L31 17 C16 20 2 19 -10 12 C-15 10 -19 7 -21 5 C-22 10 -23 15 -24 20 H-30Z', '#4a2f5a', .17) + F('M-24 -12 C-18 -4 -8 4 4 8', 2.4, .75) + P('M8 2 C2 -6 -3 1 2 5 C4 6 6 5 8 4 C10 6 13 7 15 5 C19 0 13 -6 8 2Z', ARANY, 1.4);
}
function tuk(f) { return f + '<g transform="scale(-1,1)">' + f + '</g>'; }
function toll(x, y, r, s, c) { return Fo(x, y, r, s, P('M0 0 C-12 -28 -24 -58 -18 -94 C-13 -120 8 -138 30 -132 C43 -128 45 -113 36 -109 C42 -101 35 -93 27 -96 C32 -86 24 -78 17 -82 C21 -70 14 -62 8 -66 C12 -52 8 -44 3 -46 C5 -30 3 -12 0 0Z', c, 2) + L('M0 0 C-4 -34 -10 -66 -4 -94 C0 -110 12 -122 28 -122', K(c), 1.6, .55) + L('M-7 -62 L-17 -78 M-6 -84 L-14 -100 M-2 -102 L-4 -116 M-5 -70 L6 -74 M-4 -90 L12 -90 M4 -106 L22 -104', K(c), 1.1, .35) + F('M-14 -88 C-10 -110 6 -126 24 -127', 2.4)); }
function kalap(c) { c = c || '#7a6ac0'; return toll(17, -118, 34, .42, '#fdf3ee') + P('M-23 -106 C-24 -132 -18 -146 0 -146 C18 -146 24 -132 23 -106Z', c, 2.1) + P('M-40 -103 C-30 -112 30 -112 40 -103 C42 -96 22 -94 0 -94 C-22 -94 -42 -96 -40 -103Z', c, 2.1) + P('M-23.5 -116 C-10 -112 10 -112 23.5 -116 V-107 C10 -103 -10 -103 -23.5 -107Z', ARANY, 1.5) + F('M-16 -134 C-14 -139 -9 -141 -4 -141 M-32 -103 C-20 -107 -8 -107 2 -107', 2.2); }
function rokaMaszk(c) {
  c = c || '#f09a5e';
  return P('M0 40 C-10 30 -26 18 -44 12 C-64 4 -68 -20 -62 -36 L-64 -86 C-48 -78 -34 -64 -26 -50 C-10 -56 10 -56 26 -50 C34 -64 48 -78 64 -86 L62 -36 C68 -20 64 4 44 12 C26 18 10 30 0 40Z M-42 -18 C-34 -32 -16 -26 -12 -10 C-22 -4 -36 -6 -42 -18Z M42 -18 C34 -32 16 -26 12 -10 C22 -4 36 -6 42 -18Z', c, 2.5) +
    tuk(P('M58 -74 C50 -68 42 -60 36 -50 C44 -46 52 -42 56 -36Z', '#fbd7c4', 1.5)) + P('M0 38 C-10 28 -26 17 -44 10 C-54 6 -60 -2 -62 -10 C-46 2 -20 2 -7 -4 C-3 6 3 6 7 -4 C20 2 46 2 62 -10 C60 -2 54 6 44 10 C26 17 10 28 0 38Z', '#fff4ea', 1.7) + P('M-8 26 C-6 20 6 20 8 26 C8 34 3 40 0 42 C-3 40 -8 34 -8 26Z', '#5a3a58', 1.5) +
    tuk(L('M46 -19 C36 -38 14 -31 9 -10', ARANY, 3, 1)) + P('M0 -48 L6 -36 L0 -24 L-6 -36Z', ARANY, 1.5) + F('M-56 -34 C-58 -24 -57 -16 -53 -10 M-58 -74 L-56 -44', 2.4);
}
function bagolyMaszk() {
  var c = '#a98fe0', s = P('M0 42 C-8 30 -16 26 -24 28 C-54 32 -70 6 -64 -20 C-63 -38 -68 -56 -76 -72 C-54 -70 -34 -62 -22 -50 C-8 -55 8 -55 22 -50 C34 -62 54 -70 76 -72 C68 -56 63 -38 64 -20 C70 6 54 32 24 28 C16 26 8 30 0 42Z M-45 -10 C-45 -23 -17 -23 -17 -10 C-17 3 -45 3 -45 -10Z M45 -10 C45 -23 17 -23 17 -10 C17 3 45 3 45 -10Z', c, 2.5);
  s += tuk(P('M31 -36 C48 -36 57 -24 57 -10 C57 6 46 16 31 16 C16 16 6 6 6 -10 C6 -24 16 -36 31 -36Z M45 -10 C45 -23 17 -23 17 -10 C17 3 45 3 45 -10Z', '#f6ecff', 1.8) + L('M31 -32 V-25 M47 -27 L42 -21 M15 -27 L20 -21 M53 -10 H48 M47 8 L42 3', K(c), 1.4, .45) + L('M46 -10 C46 -25 16 -25 16 -10 C16 5 46 5 46 -10Z', ARANY, 2.6, 1) + P('M68 -66 C54 -62 42 -54 33 -42 C44 -44 54 -42 60 -36 C62 -46 64 -56 68 -66Z', mix(c, '#4a2f7a', .25), 1.5));
  return s + P('M0 -8 C9 -2 10 12 0 26 C-10 12 -9 -2 0 -8Z', ARANY, 1.8) + F('M-2 0 C-5 6 -4 12 -2 17 M-70 -66 C-64 -52 -62 -40 -62 -26', 2.2) + tuk(L('M26 22 q5 5 10 0 q5 4 10 -2', K(c), 1.5, .55));
}
var BHELY = { 1: [1200, 334, .96], 2: [588, 354, .94], 3: [862, 640, .92], 4: [199, 606, .84], 5: [1556, 640, .94], 6: [1988, 678, .8], 7: [1832, 356, .8], 8: [2212, 604, .98] };
function kocka(c) { return P('M-26 -14 L0 -26 L26 -14 V16 L0 28 L-26 16Z', c, 2.2) + T('M-26 -14 L0 -26 L26 -14 L0 -2Z', '#ffffff', .4) + T('M0 -2 L26 -14 V16 L0 28Z', '#4a2f5a', .18) + L('M-26 -14 L0 -2 L26 -14 M0 -2 V28', K(c), 1.6, .7); }

/* ═════ a széles terem, 2400 × 720, a széleken és fölül-alul is tovább festve; tárgyak nélkül ═════ */
var TEREM = null;
function terem() {
  if (TEREM) return TEREM;
  var W = 2400, al = 590, pk = 122, X = 500, i, s = balfal(W, al, X, 0), fel = '', r = '<rect x="' + -X + '" width="' + (W + 2 * X) + '" y="';
  /* mennyezet: festett égbolt; közelről a teteje nem látszik, egyben nézve fölfelé folytatódik */
  s += r + '-420" height="422" fill="#a9c8f0"/>' + r + '0" height="' + pk + '" fill="url(#ta-bt-eg)"/><g class="zt-uszik">' + [[150, 60, 1.05], [520, 34, .8], [880, 74, 1.1], [1520, 60, 1.1], [1900, 36, .85], [2240, 70, 1], [-220, 50, 1], [2640, 44, 1], [320, -120, 1.5], [900, -230, 1.2], [1620, -150, 1.6], [2180, -260, 1.3], [60, -300, 1.1]].map(function (q) { return felho(q[0], q[1], q[2], .85); }).join('') + '</g>';
  for (i = 0; i < 18; i++) s += Sz(40 + i * 138, 24 + (i * 37) % 66, 5 + i % 3, R(i * .5));
  fel = P('M1070 0 C1086 34 1148 52 1200 52 C1252 52 1314 34 1330 0 C1314 -34 1252 -52 1200 -52 C1148 -52 1086 -34 1070 0Z', ARANY, 2.4) + P('M1100 0 C1114 24 1160 38 1200 38 C1240 38 1286 24 1300 0 C1286 -24 1240 -38 1200 -38 C1160 -38 1114 -24 1100 0Z', BAL.krem, 1.8);
  s += fel;
  /* középső selyemfülke */
  s += '<g transform="translate(600,0)"><path d="M398 550 V300 C398 208 486 176 600 170 C714 176 802 208 802 300 V550Z" fill="url(#ta-bt-selyem)"/><g clip-path="url(#ta-bt-fulke)">';
  for (i = 0; i < 48; i++) s += damaszt(420 + (i % 6) * 72 + (Math.floor(i / 6) % 2) * 36, 190 + Math.floor(i / 6) * 50, .72, '#d995aa', .26);
  s += '</g><ellipse cx="600" cy="372" rx="150" ry="168" fill="url(#ta-bt-selyemF)"/>' + damaszt(600, 366, 4.4, '#d995aa', .5) + damaszt(600, 366, 4, '#fbeef0', .9) + P('M398 550 V300 C398 208 486 176 600 170 C714 176 802 208 802 300 V550Z M410 538 V302 C410 220 494 188 600 182 C706 188 790 220 790 302 V538Z', ARANY, 2.1) + '</g>';
  /* keret nincs az üres falon (szabálylista 5.): a tárgyak helyét semmi nem jelöli */
  var a = -X - 10, b = W + X + 10, sav = function (y0, y1, c, w) { return P('M' + a + ' ' + y0 + ' H' + b + ' V' + y1 + ' H' + a + 'Z', c, w); };
  s += sav(al - 30, al + 3, '#efe3ee', 1.9) + sav(al - 36, al - 28, ARANY, 1.5) + sav(pk, pk + 26, BAL.krem, 2) + sav(pk - 8, pk + 4, ARANY, 1.8) + F('M' + a + ' ' + (pk - 5) + ' H' + b, 2);
  for (i = -20; i < 120; i++) s += '<path d="M' + (i * 24 + 4) + ' ' + (pk + 9) + ' h13 v12 h-13Z" fill="' + G('#e9d9ea') + '" stroke="#a58aae" stroke-width="1"/>';
  s += r + (pk + 27) + '" height="10" fill="#4a2f6a" opacity=".1"/>' + marvany(W, al, 1150, 1200, '', X);
  [[34, 364], [392, 786], [1642, 2024], [2052, 2370]].forEach(function (q) { s += fuzer(q[0], q[1], pk + 34, 26); });
  var e = '';
  [-330, 20, 378, 800, 944, 1456, 1628, 2038, 2384, 2730].forEach(function (x) { e += pilaszter(x, pk + 30, al, x === 944 || x === 1456 ? 28 : 18); });
  [378, 944, 1456, 2038].forEach(function (x, k) { e += '<g transform="translate(' + x + ',300) scale(.62)">' + falikar(0, 0, R(k * .7 + .2)) + '</g>'; });
  return (TEREM = { hatul: s, elol: e });
}
/* a csillár fénye: 0 = köd ül a padlón · 1 = az egész terem ragyog */
function feny(van) {
  if (!van) return '<ellipse cx="1200" cy="654" rx="400" ry="62" fill="url(#ta-bt-kod)"/>';
  var s = '<ellipse cx="1200" cy="654" rx="420" ry="66" fill="url(#ta-zt-feny)"/><ellipse class="zt-lukt" cx="1200" cy="652" rx="260" ry="42" fill="url(#ta-zt-feny)"/><ellipse cx="1200" cy="330" rx="820" ry="470" fill="url(#ta-zt-feny)" opacity=".34"/>', i, y;
  for (i = 0; i < 50; i++) { y = 175 + vel(i + 60) * 500; s += '<circle class="zt-lukt" style="animation-delay:-' + R(vel(i) * 3) + 's" cx="' + R(30 + vel(i + 2) * 2340) + '" cy="' + R(y) + '" r="' + R(3 + vel(i + 5) * 4) + '" fill="' + ['#fff3b0', '#ffffff', '#ffd9e6', '#d8ecff'][i % 4] + '"/>'; }
  return s;
}

/* ═════ a számolós kép: fal + márvány, a képen túl is ═════ */
var HAT = {};
function hatter(W, al) {
  var k = W + '|' + al; if (HAT[k]) return HAT[k];
  return (HAT[k] = balfal(W, al, 900, 700) + '<rect x="-900" y="-700" width="' + (W + 1800) + '" height="' + (al + 700) + '" fill="#fffaf4" opacity=".35"/>' + marvany(W, al, al + 700, W / 2, '', 900) + P('M-910 ' + (al - 10) + ' H' + (W + 910) + ' V' + (al + 2) + ' H-910Z', ARANY, 1.5));
}
/* ── a kottaállvány: (0,0) = a lap felső közepe, 840 × 320. x = { a: a művelet jelei, e: eredmény (null: még nincs egyenlőségjel), jo, raz } ──
   Az üres, lüktető hely oda kerül, ahová most írni lehet; hogy hány szám kell, azt a lap nem árulja el. */
var BETU = 'font-weight="700" font-family="Fredoka,Segoe UI,sans-serif"';
function lap(a, e, jo, o) {
  o = o || {};
  var x = 0, db = '', s = '<ellipse cx="0" cy="318" rx="150" ry="12" fill="#4a2f6a" opacity=".2"/>' + tuk(P(szalag([6, 262, 18, 300, 60, 284, 104, 314], 8, 5), ARANY, 2) + P(El(106, 315, 8, 8), ARANY, 1.7)) + P('M-9 200 H9 V290 C6 300 -6 300 -9 290Z', ARANY, 2.1) +
    tuk(P(szalag([360, 196, 420, 190, 420, 120, 384, 128], 6, 3), ARANY, 1.8) + P(szalag([360, 40, 420, 46, 420, 112, 388, 106], 6, 3), ARANY, 1.8)) +
    P('M-372 34 C-250 20 -110 22 0 38 C110 22 250 20 372 34 V198 C250 186 110 188 0 204 C-110 188 -250 186 -372 198Z', '#fffaf0', 2.6, '#8a5f3a') + L('M0 40 V202', '#b89ac0', 2, .6) + L('M-340 60 C-220 48 -110 50 0 64 C110 50 220 48 340 60 M-340 176 C-220 164 -110 166 0 180 C110 166 220 164 340 176', '#c9b8e0', 1.6, .8) +
    P('M-388 200 C-250 188 -110 190 0 206 C110 190 250 188 388 200 V216 C250 206 110 208 0 224 C-110 208 -250 206 -388 216Z', ARANY, 2.3) + F('M-376 204 C-250 194 -110 196 -6 211', 2.2) + P('M0 10 C14 20 16 34 0 48 C-16 34 -14 20 0 10Z', ARANY, 1.8) + rozsa(0, 30, .6, '#f09ab0');
  function szam(t, c) { var w = Math.max(54, String(t).length * 25 + 28); db += '<g transform="translate(' + (x + w / 2) + ',0)">' + P('M' + (-w / 2 + 4) + ' -34 H' + (w / 2 - 4) + ' L' + w / 2 + ' -30 V30 L' + (w / 2 - 4) + ' 34 H' + (-w / 2 + 4) + ' L' + (-w / 2) + ' 30 V-30Z', c || '#fffdf8', 2.2, '#6a5484') + '<text y="15" text-anchor="middle" font-size="42" ' + BETU + ' fill="#4a3a6e">' + t + '</text></g>'; x += w + 8; }
  function jel(t) { db += '<text x="' + (x + 16) + '" y="15" text-anchor="middle" font-size="44" ' + BETU + ' fill="#8a5aa8">' + t + '</text>'; x += 40; }
  function hely() { db += '<rect class="zt-lukt" x="' + x + '" y="-34" width="54" height="68" rx="10" fill="#fff1b8" stroke="#e0a92e" stroke-width="3"/>'; x += 62; }
  a.forEach(function (t) { if (/\d/.test(t)) szam(t); else jel(t); });
  if (e == null) { if (!o.zart && (!a.length || !/\d/.test(a[a.length - 1]))) hely(); } else { jel('='); if (e === '') hely(); else szam(e, jo ? '#ffe08a' : '#fffdf8'); }
  var sc = Math.min(1, 680 / Math.max(x, 1));
  return s + '<g transform="translate(' + R(-(x - 8) * sc / 2) + ',120) scale(' + R(sc * 100) / 100 + ')"><g class="' + (o.raz ? 'zt-raz' : '') + '">' + db + '</g></g>' + (jo ? Sz(-330, 60, 13, 0) + Sz(330, 70, 12, .8) + Sz(290, 176, 10, 1.5) + Sz(-280, 180, 10, 2) : '');
}

/* ═════ a feladatok tárgyai ═════ */
var SZK = ['#e4636a', '#4f93dc', '#f2bf3f', '#6dbb7c', '#a07fd8', '#fffaf2'];
function ov(c) { return P('M-40 -8 C-20 2 20 2 40 -8 V10 C20 20 -20 20 -40 10Z', c, 2.2) + F('M-34 -2 C-18 5 4 6 16 4', 2) + P('M-13 -8 H13 C17 -8 18 -6 18 -2 V16 C18 20 17 22 13 22 H-13 C-17 22 -18 20 -18 16 V-2 C-18 -6 -17 -8 -13 -8Z M-9 0 V14 H9 V0Z', ARANY, 1.9); }
/* ═════ a ③–⑤ lépcső tárgyai és párjai (2. kód-kör; a rajzterv bajnoki táblájának mezőrajzai) ═════ */
function szkartya(t) { return P('M-21 -28 H21 C26 -28 27 -27 27 -22 V22 C27 27 26 28 21 28 H-21 C-26 28 -27 27 -27 22 V-22 C-27 -27 -26 -28 -21 -28Z', '#fffaf0', 2.2, '#6a5484') + F('M-21 20 V-22 H14', 2.2, .95) + '<text x="0" y="12" text-anchor="middle" font-size="34" font-weight="700" font-family="Fredoka,Segoe UI,sans-serif" fill="#4a3a6e">' + t + '</text>'; }
function kez(c) {   /* (0,0) = a csukló, jobbra nyúlik, kb. 43 hosszú */
  return P('M2 -8 C9 -13 14 -12 18 -10 C18 -17 22 -21 26 -19 C29 -17 27 -12 27 -9 C35 -9 43 -7 43 -3 C44 0 42 1 41 1.5 C43 4 41 7 38 7.5 C38 10 35 12 32 12 C22 14 10 13 2 8Z', '#fffdf8', 2, '#6a5484') + L('M30 1 H40 M29 7 H37', '#6a5484', 1.5, .55) + T('M4 4 C14 9 26 8 34 10 C24 14 10 13 2 8Z', '#b79ae0', .35) + P('M-4 -10 C0 -12 5 -11 6 -9 C8 -3 8 4 6 10 C4 12 0 12 -4 10 C-6 4 -6 -4 -4 -10Z', c, 1.9, kvonal(c)) + F('M-1 -7 C0 -3 0 1 -1 4', 1.8, .7);
}
function ajandek(c) { var k = kvonal(c); return P('M-15 -8 H15 V15 C6 18 -6 18 -15 15Z', c, 2, k) + P('M-18 -14 H18 V-5 H-18Z', mix(c, '#ffffff', .25), 1.9, k) + P('M-4 -14 H4 V16.6 H-4Z', ARANY, 1.4) + P('M0 -14 C-12 -26 -18 -14 -8 -13Z M0 -14 C12 -26 18 -14 8 -13Z', ARANY, 1.6) + F('M-11 -2 V10', 2); }
function koszoru() { var s = P('M-29 -104 C-20 -116 20 -116 29 -104 C30 -98 26 -94 22 -97 C10 -105 -10 -105 -22 -97 C-26 -94 -30 -98 -29 -104Z', '#8ecb93', 1.8); return s + [[-24, -102, '#f09ab0'], [-12, -108, '#fbe3e0'], [0, -110, '#f09ab0'], [12, -108, '#fbe3e0'], [24, -102, '#f09ab0']].map(function (q) { return rozsa(q[0], q[1], .58, q[2]); }).join(''); }
function fog(c1, c2) { return Fo(-34, 0, 0, 1, kez(c1)) + '<g transform="translate(34,2) scale(-1,1)">' + kez(c2) + '</g>'; }
function gyalog(x, c) { return Fo(x, 22, 0, .9, P('M-15 0 C-15 -8 -9 -8 -8 -14 C-5 -22 -6 -28 -6 -32 C-14 -38 -12 -54 0 -54 C12 -54 14 -38 6 -32 C6 -28 5 -22 8 -14 C9 -8 15 -8 15 0Z', c, 1.9) + F('M-6 -44 C-5 -48 -3 -49 0 -50', 2)); }
function mez(x, c) { return Fo(x, 0, 0, .86, P('M-9 -20 C-4 -15 4 -15 9 -20 L24 -11 L18 2 L12 -1 V21 H-12 V-1 L-18 2 L-24 -11Z', c, 1.9) + F('M-8 -10 V14', 2)); }
function labda(s) { var b = P(El(0, 0, 12, 12), '#fffdf8', 1.8, '#5a4a6e') + T('M0 -5.5 L5.3 -1.7 L3.2 4.4 H-3.2 L-5.3 -1.7Z', '#5a4a6e'), i; for (i = 0; i < 5; i++) b += '<g transform="rotate(' + i * 72 + ')">' + L('M0 -5.5 V-11', '#5a4a6e', 1.5, 1) + '</g>'; return Fo(0, 0, 0, s, b); }
function gomboc(x, y, c) { return Fo(x, y, 0, 1, P('M-19 8 C-22 -22 22 -22 19 8 C16 14 11 8 7 13 C3 17 -3 8 -8 13 C-12 16 -17 13 -19 8Z', c, 2) + F('M-12 -4 C-10 -10 -6 -13 0 -13', 2.4)); }
var IZ = ['#a8704a', '#f3a8c0', '#f6df9a', '#a9d9a4', '#9fb0ee'];
function csikKep(v, w, h, szam) {   /* egy csík: v = színindex, és ha van, a két egyforma közül melyik */
  var c = SZK[+v.charAt(0)], s = P('M' + -w / 2 + ' ' + -h / 2 + ' H' + w / 2 + ' V' + h / 2 + ' H' + -w / 2 + 'Z', c, 1.8, kvonal(c));
  return s + (szam && v.length > 1 ? '<circle r="' + R(h * .42) + '" fill="#fffdf8"/><text y="' + R(h * .3) + '" text-anchor="middle" font-size="' + R(h * .8) + '" ' + BETU + ' fill="#4a3a6e">' + v.charAt(1) + '</text>' : '');
}
function kendoKep(c) { return Fo(0, 0, 0, 1, P('M-40 -24 C-18 -14 18 -14 40 -24 C46 -14 44 -6 36 -2 C24 22 12 36 0 42 C-12 36 -24 22 -36 -2 C-44 -6 -46 -14 -40 -24Z', c, 2.4, kvonal(c)) + F('M-32 -12 C-18 -5 -4 -4 10 -5', 2.4) + P(El(0, -15, 8, 8), mix(c, '#ffffff', .25), 1.8, kvonal(c))); }
/* egy pár egy kártyán, kb. 130 × 80; fajta: a feladaté */
function jel(fajta, a, b) {
  var p = SZK[a], q = SZK[b], i, s;
  if (fajta === 'kez') return Fo(0, 2, 0, 1.15, fog(p, q));
  if (fajta === 'foci') return mez(-36, p) + mez(36, q) + labda(.95);
  if (fajta === 'sakk') { for (s = '', i = 0; i < 10; i++) s += '<rect x="' + (-45 + (i % 5) * 18) + '" y="' + (14 + Math.floor(i / 5) * 9) + '" width="18" height="9" fill="' + (i % 2 ? '#fff4e2' : '#b98a6a') + '" stroke="#7d5438" stroke-width=".8"/>'; return s + gyalog(-24, p) + gyalog(24, q); }
  if (fajta === 'atlo') return L('M-38 14 L38 -14', '#5a4a86', 5, 1) + P(El(-38, 14, 13, 13), p, 2, kvonal(p)) + P(El(38, -14, 13, 13), q, 2, kvonal(q));
  if (fajta === 'ajandek') return Fo(-30, 4, 0, 1.5, ajandek(p)) + P('M0 -4 H16 V-13 L32 1 L16 15 V6 H0Z', '#b9a8d8', 1.4) + P(El(50, 1, 13, 13), q, 2, kvonal(q));
  if (fajta === 'kendo') return Fo(-30, -3, 0, .72, kendoKep(p)) + Fo(30, -3, 0, .72, kendoKep(q));
  if (fajta === 'gomboc') return P('M-50 10 H50 C46 34 22 40 0 40 C-22 40 -46 34 -50 10Z', '#cfe0f6', 2) + gomboc(-21, 2, IZ[a]) + gomboc(21, 2, IZ[b]) + F('M-38 18 C-34 27 -26 31 -16 33', 2);
  if (fajta === 'tanc') return Fo(-26, 38, 0, .56, bab(p) + koszoru()) + Fo(26, 38, 0, .56, bab(q) + kalap());
  return Fo(-26, 38, 0, .6, bab(p)) + Fo(26, 38, 0, .6, bab(q));   /* két báb egymás mellett */
}
/* egy elem rajza, középre igazítva, kb. 90 × 90-es helyen; számkártyánál és csíknál i = a felirata */
function elem(m, i) {
  var c = SZK[i];
  if (m === 'ruha') return Fo(0, 0, 0, .86, ruha(['#f09ab0', '#8fb8ee', '#c0a2ea', '#9ad0a8'][i]));
  if (m === 'cipo') return Fo(0, 0, 0, 1.15, cipo(c));
  if (m === 'kalap') return Fo(0, 124, 0, 1.02, kalap(['#7a6ac0', '#e07a8c', '#4fa08c'][i]));
  if (m === 'maszk') return Fo(0, 10, 0, .62, i === 1 ? bagolyMaszk() : rokaMaszk(i ? '#7fb2e6' : 0));
  if (m === 'ov') return Fo(0, -6, 0, 1, ov(c));
  if (m === 'kocka') return Fo(0, 0, 0, 1.25, kocka(c));
  if (m === 'szk') return Fo(0, 0, 0, 1.45, szkartya(i));
  if (m === 'csik') return csikKep(i, 92, 34, true);
  if (m === 'mez') return Fo(0, 0, 0, 1.75, mez(0, c));
  if (m === 'gyalog') return Fo(0, 2, 0, 1.5, gyalog(0, c));
  if (m === 'kendo') return kendoKep(c);
  if (m === 'pont') return P(El(0, 0, 24, 24), c, 2.4, kvonal(c)) + F('M-14 -4 C-12 -12 -6 -16 0 -16', 2.6);
  if (m === 'gomboc') return Fo(0, 4, 0, 1.9, gomboc(0, 4, IZ[i]));
  if (m === 'lany') return Fo(0, 42, 0, .72, bab(c) + koszoru());
  if (m === 'fiu') return Fo(0, 46, 0, .68, bab(c) + kalap());
  return Fo(0, 42, 0, .74, bab(c));   /* báb */
}
var DAM = '<pattern id="ta-bt-dam" width="74" height="124" patternUnits="userSpaceOnUse"><g fill="#ffffff">' + damaszt(37, 30, .78, '#ffffff', .34) + damaszt(0, 92, .78, '#ffffff', .34) + damaszt(74, 92, .78, '#ffffff', .34) + '</g></pattern>';
return { BHELY: BHELY, csillar: csillar, terem: terem, feny: feny, hatter: hatter, lap: lap, elem: elem, jel: jel, csik: csikKep, bab: bab, suruKod: suruKod,
  eszkoz: { BAL: BAL, tuk: tuk, szalag: szalag, iv: iv, rozsa: rozsa, toll: toll, rokaMaszk: rokaMaszk, bagolyMaszk: bagolyMaszk, felho: felho, marvany: marvany, pilaszter: pilaszter, fuzer: fuzer }, defs: '<defs>' + DEFS + DAM + '</defs>' };
})(ZT_RAJZ.eszkoz);
