/* ============ 6j5a7) 🏵️ KASTÉLY-DÍSZEK — a kastély termeinek közös díszítőelemei (Képcsarnok 1. kód-kör, 2026-12-27) ============
   Forrás: terv/utca-rajzok/kastely-bal.js, -bal-targyak.js (✅), VÁLTOZATLAN formákkal, zárt névtérben. Azért külön modul, hogy egyik terem se nyúljon
   a másik belsejébe (terv/kastely-rendszerterv.md 0. pont). A Bálterem egyelőre a saját példányait használja: a kód-rendrakáskor tér át erre. */
var KASTELY_DISZ = (function (E) {
var G = E.G, K = E.K, P = E.P, L = E.L, F = E.F, T = E.T, El = E.El, Sz = E.Sz, Fo = E.Fo, R = E.R, vel = E.vel, mix = E.mix, ARANY = E.ARANY;
var KREM = '#fbf2e8';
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
function balLang() { return P('M-7 0 C-13 -11 -2 -17 0 -33 C8 -20 13 -10 7 0 C4 4 -4 4 -7 0Z', '#f7a654', 1.4) + T('M-3 -1 C-6 -7 0 -11 0 -18 C5 -11 6 -5 3 -1Z', '#fff3b8'); }
function damaszt(x, y, s, c, o) { return Fo(R(x), R(y), 0, s, '<g opacity="' + o + '">' + T('M0 -26 C9 -16 9 -8 0 0 C-9 -8 -9 -16 0 -26Z M-4 2 C-18 -6 -26 2 -24 12 C-22 20 -12 18 -13 11 C-8 18 -6 24 0 30 C6 24 8 18 13 11 C12 18 22 20 24 12 C26 2 18 -6 4 2 C2 5 -2 5 -4 2Z', c) + '</g>'); }
function pilaszter(x, te, al, w) {
  var s = '<rect x="' + (x + w) + '" y="' + te + '" width="12" height="' + (al - te) + '" fill="#4a2f6a" opacity=".1"/>' + P('M' + (x - w) + ' ' + al + ' V' + te + ' H' + (x + w) + ' V' + al + 'Z', KREM, 2.1), i;
  for (i = -1; i < 2; i++) s += L('M' + R(x + i * w * .55) + ' ' + (te + 64) + ' V' + (al - 46), '#b9a0b8', 5, .3) + F('M' + R(x + i * w * .55 + 3.4) + ' ' + (te + 64) + ' V' + (al - 46), 1.8, .9);
  s += P('M' + (x - w - 14) + ' ' + (te - 4) + ' H' + (x + w + 14) + ' C' + (x + w + 12) + ' ' + (te + 8) + ' ' + (x + w + 8) + ' ' + (te + 10) + ' ' + (x + w + 4) + ' ' + (te + 12) + ' H' + (x - w - 4) + ' C' + (x - w - 8) + ' ' + (te + 10) + ' ' + (x - w - 12) + ' ' + (te + 8) + ' ' + (x - w - 14) + ' ' + (te - 4) + 'Z', ARANY, 2);
  [-1, 1].forEach(function (e) {
    s += P('M' + (x + e * 2) + ' ' + (te + 48) + ' C' + (x + e * w * .5) + ' ' + (te + 44) + ' ' + (x + e * w * .7) + ' ' + (te + 26) + ' ' + (x + e * (w + 2)) + ' ' + (te + 20) + ' C' + (x + e * (w + 14)) + ' ' + (te + 18) + ' ' + (x + e * (w + 14)) + ' ' + (te + 34) + ' ' + (x + e * (w + 4)) + ' ' + (te + 32) + ' C' + (x + e * w * .9) + ' ' + (te + 44) + ' ' + (x + e * w * .5) + ' ' + (te + 54) + ' ' + (x + e * 2) + ' ' + (te + 54) + 'Z', ARANY, 1.8);
  });
  s += P('M' + x + ' ' + (te + 12) + ' C' + (x + 13) + ' ' + (te + 24) + ' ' + (x + 10) + ' ' + (te + 46) + ' ' + x + ' ' + (te + 58) + ' C' + (x - 10) + ' ' + (te + 46) + ' ' + (x - 13) + ' ' + (te + 24) + ' ' + x + ' ' + (te + 12) + 'Z', ARANY, 1.9) + F('M' + (x - 4) + ' ' + (te + 26) + ' V' + (te + 44) + ' M' + (x - w - 6) + ' ' + (te + 1) + ' H' + (x + w), 2);
  return s + P('M' + (x - w - 9) + ' ' + (al + 6) + ' V' + (al - 18) + ' C' + (x - w - 2) + ' ' + (al - 22) + ' ' + (x - w) + ' ' + (al - 28) + ' ' + (x - w) + ' ' + (al - 34) + ' H' + (x + w) + ' C' + (x + w) + ' ' + (al - 28) + ' ' + (x + w + 2) + ' ' + (al - 22) + ' ' + (x + w + 9) + ' ' + (al - 18) + ' V' + (al + 6) + 'Z', KREM, 2.1) + P('M' + (x - w - 1) + ' ' + (al - 34) + ' H' + (x + w + 1) + ' V' + (al - 27) + ' H' + (x - w - 1) + 'Z', ARANY, 1.5);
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
function felho(x, y, s, o) { return Fo(x, y, 0, s, T('M-62 14 C-78 10 -72 -10 -54 -8 C-50 -28 -20 -32 -12 -16 C0 -34 34 -28 32 -8 C52 -14 66 4 54 14 C30 20 -40 20 -62 14Z', '#ffffff', o) + T('M-62 14 C-40 8 30 8 54 14 C30 20 -40 20 -62 14Z', '#d9a8c4', R(o * .45))); }
function bezP(p, t) { var u = 1 - t, c = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t], x = 0, y = 0, j; for (j = 0; j < 4; j++) { x += c[j] * p[j * 2]; y += c[j] * p[j * 2 + 1]; } return [x, y]; }
function lampion(x, y, s, c, k) { return Fo(x, y, 0, s, '<circle class="zt-lukt" style="animation-delay:-' + (k || 0) + 's" r="40" fill="url(#ta-zt-feny)"/>' + P('M-7 -19 H7 V-14 H-7Z M-7 14 H7 V19 H-7Z', ARANY, 1.2) + P('M-7 -15 C-22 -11 -22 11 -7 15 H7 C22 11 22 -11 7 -15Z', c, 1.7) + L('M-3 -14 C-10 -6 -10 6 -3 14 M3 -14 C10 -6 10 6 3 14', K(c), 1.1, .4) + F('M-13 -5 C-14 0 -13 4 -11 7', 2)); }
function level(x, y, r, s, c) { return Fo(R(x), R(y), R(r), s, P('M0 0 C5 -12 20 -14 32 -3 C22 9 8 9 0 0Z', c || '#8ecb93', 1.6) + L('M4 -1 C12 -4 20 -4 26 -3', K(c || '#8ecb93'), 1.1, .5)); }
function gyongysor(x0, y0, x1, y1, d, n) {   /* belógó kristályfüzér */
  var p = [x0, y0, x0 + (x1 - x0) * .25, y0 + d, x0 + (x1 - x0) * .7, y1 + d, x1, y1], s = L(iv(p), '#8d93b8', 1.3, .8), i;
  for (i = 1; i < n; i++) {
    var t = i / n, u = 1 - t, x = u * u * u * p[0] + 3 * u * u * t * p[2] + 3 * u * t * t * p[4] + t * t * t * p[6], y = u * u * u * p[1] + 3 * u * u * t * p[3] + 3 * u * t * t * p[5] + t * t * t * p[7], r = i % 3 ? 3.6 : 5.4;
    s += P(El(R(x), R(y), r, r), i % 3 ? '#d6e8f8' : '#f3c3d4', 1.1, '#7d83ac') + T(El(R(x - r * .3), R(y - r * .35), R(r * .34), R(r * .34)), '#ffffff', .95);
  }
  return s;
}
return { gyongysor: gyongysor, szalag: szalag, iv: iv, balLang: balLang, damaszt: damaszt, pilaszter: pilaszter, rozsa: rozsa, fuzer: fuzer, falikar: falikar, felho: felho, bezP: bezP, lampion: lampion, level: level };
})(ZT_RAJZ.eszkoz);
/* A kastély képernyőinek közös apróságai. A gazdájuk ma még más fájlban áll (zaszlofal.js, magyar-ketarcu.js, muvelet.js); új terem csak innen veszi, így a
   kód-rendrakáskor elég ezt az egy sort átírni: tabla = szöveg krém szalagon · tor / ketSor = sorokra tördelés · varj = ms múlva vagy koppintásra tovább ·
   probaLep = a ?kastelyproba=N lépcsője */
var KASTELY_KOZOS = { tabla: zfTabla, tor: zfTor, ketSor: zfKetSor, varj: kcVar, probaLep: mvProbaLep };
