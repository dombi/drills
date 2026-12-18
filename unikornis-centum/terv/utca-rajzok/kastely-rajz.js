/* 🏰 Matekász-kastély, 1. terem: Zászlóterem — stílusminta + hasadék + völgy (rajzforrás, 2026-12-18).
   A cica-holmik stílusa: színátmenet, színes körvonal, peremfény, elvékonyodó alakok; bent nincs firka. A hasadék KINT van → a falu (térkép) technikája. */
function hx(c) { return [1, 3, 5].map(function (i) { return parseInt(c.slice(i, i + 2), 16); }); }
function mix(a, b, t) { a = hx(a); b = hx(b); return '#' + a.map(function (v, i) { return ('0' + Math.round(v + (b[i] - v) * t).toString(16)).slice(-2); }).join(''); }
var GR = {};
function G(c) { var id = 'kz' + c.slice(1); GR[id] = '<linearGradient id="' + id + '" x1="0.2" y1="0" x2="0.45" y2="1"><stop offset="0" stop-color="' + mix(c, '#ffffff', .5) + '"/><stop offset=".45" stop-color="' + c + '"/><stop offset="1" stop-color="' + mix(c, '#5a3a78', .36) + '"/></linearGradient>'; return 'url(#' + id + ')'; }
function K(c) { return mix(c, '#2a1f3c', .74); }
function P(d, c, w, r) { return '<path d="' + d + '" fill="' + G(c) + '" stroke="' + (r || K(c)) + '" stroke-width="' + (w || 2.3) + '" stroke-linejoin="round" stroke-linecap="round" fill-rule="evenodd"/>'; }
function L(d, c, w, o) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 1.5) + '" stroke-linecap="round" stroke-linejoin="round" opacity="' + (o || .8) + '"/>'; }
function F(d, w, o) { return L(d, '#ffffff', w || 2.4, o || .65); }
function T(d, c, o) { return '<path d="' + d + '" fill="' + c + '" opacity="' + (o || 1) + '"/>'; }
function El(x, y, rx, ry) { return 'M' + (x - rx) + ' ' + y + ' A' + rx + ' ' + ry + ' 0 1 0 ' + (x + rx) + ' ' + y + ' A' + rx + ' ' + ry + ' 0 1 0 ' + (x - rx) + ' ' + y + 'Z'; }
function Sz(x, y, r, k) { return '<g transform="translate(' + x + ',' + y + ')"><path class="csillan" style="animation-delay:-' + (k || 0) + 's" d="M0 ' + -r + ' Q0 0 ' + r + ' 0 Q0 0 0 ' + r + ' Q0 0 ' + -r + ' 0 Q0 0 0 ' + -r + 'Z" fill="#fffbe0" stroke="#f3cf6a" stroke-width=".7"/></g>'; }
function Fo(x, y, r, s, b) { return '<g transform="translate(' + x + ',' + y + ') rotate(' + r + ') scale(' + s + ')">' + b + '</g>'; }
function R(v) { return Math.round(v * 10) / 10; }
function vel(n) { var x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }
var ARANY = '#f3bf45', KO = '#eadccb', FA = '#b9794a', BOR = '#c9657f', KEK = '#7f9be0', LILA = '#b79ae0';

/* ═════ címerpajzs — 5 darab: pajzs · szegély · unikornis-alak · korona · ragyogás; (0,0) = a pajzs közepe, ~300 × 360 ═════ */
var PAJZS = 'M-104 -116 C-66 -106 -30 -110 0 -128 C30 -110 66 -106 104 -116 C112 -36 100 62 0 142 C-100 62 -112 -36 -104 -116Z';
function tincs(bx, by, tx, ty, w, c) {   /* elvékonyodó, S-ívű tincs */
  var dx = tx - bx, dy = ty - by, h = Math.sqrt(dx * dx + dy * dy), nx = -dy / h * w, ny = dx / h * w, q = function (t, k) { return R(bx + dx * t + nx * k) + ' ' + R(by + dy * t + ny * k); };
  return P('M' + q(0, .35) + ' C' + q(.3, 1.15) + ' ' + q(.62, .95) + ' ' + q(1, 0) + ' C' + q(.72, .15) + ' ' + q(.4, -.7) + ' ' + q(0, -.5) + 'Z', c, 1.6) + F('M' + q(.12, .45) + ' C' + q(.35, .75) + ' ' + q(.55, .65) + ' ' + q(.78, .3), 1.5, .6);
}
function cimer() {
  var D = ['', '', '', '', ''], i, a;
  D[0] = P(PAJZS, KEK, 2.6) + '<g clip-path="url(#kzPajzs)"><path d="M0 -130 V145 H120 V-130Z" fill="' + G(LILA) + '"/>' +
    T('M-110 -10 C-60 -34 -30 12 0 -8 C30 -28 60 14 110 -12 V150 H-110Z', '#5a3a78', .13) + T('M-104 -116 C-66 -106 -30 -110 0 -128 C30 -110 66 -106 104 -116 V-70 C40 -96 -40 -50 -106 -66Z', '#ffffff', .24);
  for (i = 0; i < 13; i++) { a = [[-72, -78], [-38, -84], [70, -82], [84, -40], [-84, -30], [-74, 18], [78, 10], [60, 52], [-54, 60], [-22, 96], [24, 98], [0, 120], [36, -88]][i]; D[0] += Fo(a[0], a[1], 0, .9, T('M0 -6 Q0 0 6 0 Q0 0 0 6 Q0 0 -6 0 Q0 0 0 -6Z', '#ffffff', .42)); }
  D[0] += '</g>' + F('M-96 -104 C-100 -50 -92 10 -62 56', 3.2);
  /* szegély: arany keret, drágakövek, levélcsigák */
  function csiga(s) {
    return '<g transform="scale(' + s + ',1)">' + P('M104 -96 C130 -112 152 -96 146 -76 C142 -64 126 -66 128 -78 C114 -70 112 -56 110 -44 C134 -60 158 -40 148 -16 C142 -2 124 -8 130 -22 C116 -14 108 2 104 20 C128 4 146 24 134 46 C126 58 110 50 118 38 C102 44 92 58 80 74 C92 40 104 -30 104 -96Z', ARANY, 2) +
      F('M112 -94 C128 -102 142 -92 140 -78 M114 -42 C134 -52 148 -36 142 -18 M110 18 C126 10 136 26 128 42', 1.9) + '</g>';
  }
  D[1] = csiga(1) + csiga(-1) + P('M-116 -130 C-70 -118 -34 -122 0 -144 C34 -122 70 -118 116 -130 C126 -38 112 72 0 160 C-112 72 -126 -38 -116 -130Z ' + 'M-96 -105 C-60 -97 -28 -101 0 -116 C28 -101 60 -97 96 -105 C102 -34 90 56 0 127 C-90 56 -102 -34 -96 -105Z', ARANY, 2.3) +
    F('M-109 -121 C-68 -111 -32 -115 0 -134 C32 -115 68 -111 106 -120 M-112 -110 C-115 -40 -102 44 -34 110', 2.2, .75);
  [[-105, -62, '#e87f93'], [-99, 0, '#8fd0e8'], [-66, 70, '#e87f93'], [0, 142, '#8fd0e8'], [66, 70, '#e87f93'], [99, 0, '#8fd0e8'], [105, -62, '#e87f93']].forEach(function (q) { D[1] += P(El(q[0], q[1], 6.2, 7), q[2], 1.6) + T(El(q[0] - 1.8, q[1] - 2.4, 1.8, 1.8), '#ffffff', .9); });
  /* unikornis-alak: a varázsalak feje-nyaka (fantasy.js UF_FEJ, UF_NYAK), sörénnyel */
  var f = '', sor = [[280, 44, 244, 58, 11], [268, 50, 216, 78, 15], [256, 64, 198, 102, 16], [247, 80, 188, 128, 17], [238, 98, 182, 154, 16], [228, 116, 184, 182, 14]], szin = ['#f6a5c0', '#c9a8e6', '#9fc4f5', '#f6a5c0', '#c9a8e6', '#9fc4f5'];
  f += P('M206 170 C208 146 218 120 228 104 C236 92 240 82 246 72 C254 56 266 46 280 44 L296 76 C280 86 268 102 264 124 C262 146 268 166 282 180 C268 174 258 182 252 198 C246 182 236 180 226 192 C224 178 216 170 206 170Z', '#fdf3f6', 2.6, '#6a4f7c') + T('M264 124 C262 146 268 166 282 180 C268 174 258 182 252 198 C256 160 248 132 264 124Z', '#b79ae0', .28);
  for (i = 5; i >= 0; i--) f += tincs(sor[i][0], sor[i][1], sor[i][2], sor[i][3], sor[i][4], szin[i]);
  f += P('M272 48 C262 36 262 20 270 10 C282 18 288 34 288 46Z', '#fdf3f6', 2.2, '#6a4f7c') + T('M275 42 C269 34 268 25 271 18 C277 25 280 34 281 42Z', '#f6a5c0', .8);
  f += P('M294 44 L308 50 L340 -14Z', ARANY, 2.1) + L('M300 36 L312 41 M308 24 L319 28 M317 10 L327 13', K(ARANY), 1.5, .75) + F('M299 41 L333 -4', 1.5);
  f += P('M266 60 C270 44 288 38 302 46 C314 56 326 72 336 88 C342 96 343 104 338 108 C334 112 328 112 324 110 C322 114 316 114 312 110 C304 104 298 100 292 98 C280 98 268 90 266 76 C265 70 265 64 266 60Z', '#fdf3f6', 2.6, '#6a4f7c') + T('M269 78 C272 90 284 94 294 94 C302 97 310 103 316 108 C300 104 276 108 269 78Z', '#b79ae0', .25);
  f += T(El(301, 66, 5.4, 7.4), '#3b2a56') + T(El(302.6, 63, 2, 2.6), '#ffffff') + L('M293 62 C296 55 305 54 310 62 M293 62 L288 59 M295 58 L291 54', '#3b2a56', 2.2, 1) + T(El(332, 100, 1.9, 2.5), '#6a4f7c') + L('M322 110 C320 106 316 104 312 104', '#6a4f7c', 1.7, .8) + T(El(304, 84, 6, 3.6), '#f6a5c0', .55);
  f += tincs(286, 42, 298, 74, 9, '#f6a5c0');
  D[2] = '<g transform="translate(-6,-4) scale(1.02) translate(-262,-90)">' + f + '</g>';
  /* korona */
  D[3] = '<g transform="translate(0,-138)">' + P('M-50 -6 C-46 -30 46 -30 50 -6 C30 4 -30 4 -50 -6Z', BOR, 1.8) +
    P('M-58 10 L-70 -44 C-58 -36 -48 -32 -38 -24 L-32 -62 C-24 -52 -18 -44 -12 -34 L0 -78 L12 -34 C18 -44 24 -52 32 -62 L38 -24 C48 -32 58 -36 70 -44 L58 10 C30 22 -30 22 -58 10Z', ARANY, 2.3) +
    P('M-58 8 C-30 20 30 20 58 8 L60 -4 C30 8 -30 8 -60 -4Z', mix(ARANY, '#ffffff', .2), 1.8) + F('M-60 -30 L-52 2 M-29 -48 L-27 -14 M0 -62 V-18 M29 -48 L27 -14', 2);
  [[-70, -46, '#e87f93'], [-32, -66, '#8fd0e8'], [0, -84, '#e87f93'], [32, -66, '#8fd0e8'], [70, -46, '#e87f93']].forEach(function (q) { D[3] += P(El(q[0], q[1], 6, 6), q[2], 1.6) + T(El(q[0] - 1.8, q[1] - 2, 1.6, 1.6), '#fff', .9); });
  D[3] += P('M0 0 L7 7 L0 15 L-7 7Z', '#8fd0e8', 1.4) + P(El(-34, 4, 4.4, 4.4), '#e87f93', 1.3) + P(El(34, 4, 4.4, 4.4), '#e87f93', 1.3) + '</g>';
  /* ragyogás: a pajzs MÖGÉ kerül */
  var s = '<circle cx="0" cy="-6" r="262" fill="url(#kzFeny)"/><g class="forog">';
  for (i = 0; i < 18; i++) { var h = i % 2 ? 205 : 250, sz = i % 2 ? 9 : 13; s += '<path transform="rotate(' + i * 20 + ')" d="M' + -sz + ' -120 Q0 ' + -h * .7 + ' 0 ' + -h + ' Q0 ' + -h * .7 + ' ' + sz + ' -120Z" fill="url(#kzSugar)"/>'; }
  D[4] = s + '</g>';
  D.csillag = Sz(-158, -128, 12, 0) + Sz(164, -110, 10, .8) + Sz(-150, 96, 9, 1.5) + Sz(138, 112, 12, 2) + Sz(96, -196, 8, .4) + Sz(-98, -206, 9, 1.1);
  return D;
}
function cimerKep(n, uj) {   /* n darab a helyén; uj = az éppen letett fénylik */
  var D = cimer(), g = function (i, b) { return i < n ? '<g' + (uj && i === n - 1 ? ' class="uj"' : '') + '>' + b + '</g>' : ''; };
  return g(4, D[4]) + g(0, D[0]) + g(1, D[1]) + g(2, D[2]) + g(3, D[3]) + g(4, D.csillag);
}

/* ═════ a terem fala ═════ */
function kofal(x0, y0, x1, y1, m, mag) {   /* rakott, kerekített kövek: halk, krém, peremfénnyel */
  var s = '<rect x="' + x0 + '" y="' + y0 + '" width="' + (x1 - x0) + '" height="' + (y1 - y0) + '" fill="#dccab8"/>', y = y0, j = 0, n = mag || 1, sz = ['#f1e6d8', '#ede0d0', '#f4eade', '#e9dbcd', '#efe1dc'];
  for (; y < y1; y += m, j++) {
    var x = x0 - (j % 2 ? m * .9 : 0);
    while (x < x1) {
      var w = m * (1.5 + vel(n++) * .9), a = Math.max(x, x0) + 1.2, b = Math.min(x + w, x1) - 1.2, t = y + 1.2, l = Math.min(y + m, y1) - 1.2, r = 7; x += w;
      if (b - a < 12) continue;
      var c = sz[Math.floor(vel(n * 3.3) * 5)];
      s += '<path d="M' + R(a + r) + ' ' + t + ' H' + R(b - r) + ' Q' + R(b) + ' ' + t + ' ' + R(b) + ' ' + (t + r) + ' V' + (l - r) + ' Q' + R(b) + ' ' + l + ' ' + R(b - r) + ' ' + l + ' H' + R(a + r) + ' Q' + R(a) + ' ' + l + ' ' + R(a) + ' ' + (l - r) + ' V' + (t + r) + ' Q' + R(a) + ' ' + t + ' ' + R(a + r) + ' ' + t + 'Z" fill="' + c + '"/>' + F('M' + R(a + 8) + ' ' + (t + 3) + ' H' + R(b - 12), 1.8, .75);
    }
  }
  return s;
}
function oszlop(x, te, al, w) {
  var s = P('M' + (x - w) + ' ' + al + ' C' + (x - w + 3) + ' ' + (al - 60) + ' ' + (x - w + 3) + ' ' + (te + 80) + ' ' + (x - w + 2) + ' ' + (te + 20) + ' H' + (x + w - 2) + ' C' + (x + w - 3) + ' ' + (te + 80) + ' ' + (x + w - 3) + ' ' + (al - 60) + ' ' + (x + w) + ' ' + al + 'Z', KO, 2.2) +
    T('M' + (x + w * .3) + ' ' + (te + 22) + ' H' + (x + w - 3) + ' V' + (al - 4) + ' H' + (x + w * .3) + 'Z', '#8a6a9a', .16) + F('M' + (x - w * .55) + ' ' + (te + 34) + ' V' + (al - 16), 4, .7) + L('M' + x + ' ' + (te + 30) + ' V' + (al - 12), K(KO), 1.2, .25);
  s += P('M' + (x - w - 12) + ' ' + (te - 4) + ' H' + (x + w + 12) + ' C' + (x + w + 10) + ' ' + (te + 10) + ' ' + (x + w + 2) + ' ' + (te + 16) + ' ' + (x + w - 1) + ' ' + (te + 30) + ' H' + (x - w + 1) + ' C' + (x - w - 2) + ' ' + (te + 16) + ' ' + (x - w - 10) + ' ' + (te + 10) + ' ' + (x - w - 12) + ' ' + (te - 4) + 'Z', ARANY, 2) + F('M' + (x - w - 4) + ' ' + (te + 1) + ' H' + (x + w), 2);
  s += P('M' + (x - w - 10) + ' ' + (al + 8) + ' C' + (x - w - 8) + ' ' + (al - 14) + ' ' + (x - w) + ' ' + (al - 18) + ' ' + (x - w) + ' ' + (al - 24) + ' H' + (x + w) + ' C' + (x + w) + ' ' + (al - 18) + ' ' + (x + w + 8) + ' ' + (al - 14) + ' ' + (x + w + 10) + ' ' + (al + 8) + 'Z', KO, 2.2);
  return s;
}
function lampas(x, y, k) {   /* falikar élő lánggal */
  return '<circle cx="' + x + '" cy="' + (y - 30) + '" r="66" fill="url(#kzFeny)" class="lukt" style="animation-delay:-' + k + 's"/>' + P('M' + (x - 4) + ' ' + (y + 34) + ' C' + (x - 10) + ' ' + (y + 12) + ' ' + (x - 16) + ' ' + (y + 6) + ' ' + (x - 17) + ' ' + (y - 8) + ' H' + (x + 17) + ' C' + (x + 16) + ' ' + (y + 6) + ' ' + (x + 10) + ' ' + (y + 12) + ' ' + (x + 4) + ' ' + (y + 34) + 'Z', ARANY, 2) + F('M' + (x - 10) + ' ' + (y - 2) + ' C' + (x - 9) + ' ' + (y + 6) + ' ' + (x - 5) + ' ' + (y + 12) + ' ' + (x - 3) + ' ' + (y + 22), 1.8) +
    '<g transform="translate(' + x + ',' + (y - 8) + ')"><g class="lang" style="animation-delay:-' + k + 's">' + P('M-9 0 C-16 -14 -4 -22 -2 -40 C8 -30 16 -14 9 0 C4 4 -4 4 -9 0Z', '#f7a654', 1.4) + T('M-4 0 C-8 -8 -1 -13 0 -24 C5 -16 8 -8 4 0Z', '#fff3b8') + '</g></g>';
}
function padlo(W, y, H) {
  var s = '<rect x="0" y="' + y + '" width="' + W + '" height="' + (H - y) + '" fill="' + G('#d9a878') + '"/>', i, cx = W / 2;
  for (i = -14; i <= 14; i++) s += L('M' + R(cx + i * 62) + ' ' + y + ' L' + R(cx + i * 104) + ' ' + H, '#7a4a3a', 1.5, .38) + F('M' + R(cx + i * 62 + 4) + ' ' + (y + 3) + ' L' + R(cx + i * 104 + 5) + ' ' + H, 1.2, .3);
  for (i = -13; i < 14; i++) { var t = .15 + vel(i + 40) * .7, yy = y + (H - y) * t, k = 62 + 42 * t; s += L('M' + R(cx + i * k) + ' ' + R(yy) + ' H' + R(cx + (i + 1) * k), '#7a4a3a', 1.4, .34); }
  return s + '<rect x="0" y="' + y + '" width="' + W + '" height="26" fill="#5a3a58" opacity=".13"/>';
}
function boltiv(x0, x1, te, v, cs) {   /* csúcsíves boltív-borda */
  var m = (x0 + x1) / 2, d = 'M' + x0 + ' ' + te + ' C' + x0 + ' ' + (te - v * .62) + ' ' + (m - (x1 - x0) * .2) + ' ' + (te - v * .9) + ' ' + m + ' ' + (te - v) + ' C' + (m + (x1 - x0) * .2) + ' ' + (te - v * .9) + ' ' + x1 + ' ' + (te - v * .62) + ' ' + x1 + ' ' + te;
  return '<path d="' + d + '" fill="none" stroke="' + K(KO) + '" stroke-width="' + (cs + 4) + '"/><path d="' + d + '" fill="none" stroke="' + KO + '" stroke-width="' + cs + '"/><path d="' + d + '" fill="none" stroke="#fffaf2" stroke-width="' + cs * .28 + '" transform="translate(-3,-3)" opacity=".85"/>';
}
function terem(n, uj) {   /* 1200 × 720; n = a címerpajzs kész darabjai */
  var W = 1200, H = 720, al = 590, te = 214, s = kofal(0, 0, W + 90, al, 50, 5), i;
  /* középső fülke: világosabb, rózsás vakolat a pajzs mögött */
  var ful = 'M352 ' + al + ' V230 C352 110 480 44 600 22 C720 44 848 110 848 230 V' + al + 'Z';
  s += '<path d="' + ful + '" fill="' + G('#f2d9d6') + '"/><g clip-path="url(#kzFulke)">';
  for (i = 0; i < 60; i++) { var fx = 380 + (i % 9) * 55 + (Math.floor(i / 9) % 2) * 27, fy = 92 + Math.floor(i / 9) * 76; s += Fo(fx, fy, 0, .9, T('M0 -11 C5 -5 5 -3 0 0 C-5 -3 -5 -5 0 -11Z M0 11 C5 5 5 3 0 0 C-5 3 -5 5 0 11Z M-11 0 C-5 -5 -3 -5 0 0 C-3 5 -5 5 -11 0Z M11 0 C5 -5 3 -5 0 0 C3 5 5 5 11 0Z', '#d9a0ac', .3)); }
  s += '<path d="' + ful + '" fill="none" stroke="#8a5a7a" stroke-width="34" opacity=".14"/></g>';
  s += boltiv(352, 848, te + 10, 196, 22) + boltiv(-20, 352, te + 10, 170, 18) + boltiv(848, 1220, te + 10, 170, 18) + P('M600 8 C616 14 624 26 622 42 L600 58 L578 42 C576 26 584 14 600 8Z', ARANY, 2) + P(El(600, 32, 8, 9), '#e87f93', 1.6);
  /* ferde napfény balról */
  s += '<path d="M-20 -10 L210 -10 L700 ' + al + ' L330 ' + al + 'Z" fill="url(#kzNap)"/>';
  /* lábazat */
  s += P('M-10 ' + (al - 34) + ' H' + (W + 10) + ' V' + (al + 4) + ' H-10Z', '#b9855c', 2) + F('M0 ' + (al - 28) + ' H' + W, 2.4, .5);
  for (i = 0; i < 20; i++) s += L('M' + i * 62 + ' ' + (al - 30) + ' V' + al, '#6a4230', 1.3, .4);
  s += padlo(W, al, H) + oszlop(352, te, al, 27) + oszlop(848, te, al, 27) + lampas(250, 330, .3) + lampas(950, 330, 1.2);
  /* padlófény a pajzs alatt */
  s += '<ellipse cx="600" cy="650" rx="290" ry="42" fill="#fff6dc" opacity=".42"/>';
  if (n) s += '<ellipse cx="612" cy="356" rx="140" ry="172" fill="#6a3f5f" opacity="' + (n ? .13 : 0) + '"/>' + '<g transform="translate(600,342) scale(1.16)">' + cimerKep(n, uj) + '</g>';
  for (i = 0; i < 12; i++) s += '<circle class="pihe" style="animation-delay:-' + R(i * .9) + 's" cx="' + R(160 + vel(i + 3) * 560) + '" cy="' + R(200 + vel(i + 9) * 380) + '" r="' + R(1.8 + vel(i) * 2) + '" fill="#fffbe6"/>';
  return s;
}

/* ═════ a zászlófal (matek-nézet): a zászló egyszerű és egyforma, mert azon gondolkodik a gyerek ═════ */
var ZSZ = { k: '#6fa8e0', p: '#ec7a7a', f: '#fffaf0' };
function zaszlo(x, y, sor, cl, k) {
  var w = 92, m = 34, s = '<g transform="translate(' + x + ',' + y + ')"><g class="' + (cl || 'leng') + '" style="animation-delay:-' + (k || 0) + 's">', i;
  s += L('M-34 -14 V2 M0 -14 V2 M34 -14 V2', '#8a5a3a', 6, 1) + L('M-34 -14 V2 M0 -14 V2 M34 -14 V2', ARANY, 3.4, 1);
  for (i = 0; i < 3; i++) s += '<rect x="' + -w / 2 + '" y="' + i * m + '" width="' + w + '" height="' + m + '" fill="' + (sor[i] ? ZSZ[sor[i]] : '#fff') + '" ' + (sor[i] ? '' : 'fill-opacity=".35"') + '/>';
  s += T('M-46 0 H-26 C-30 34 -22 68 -28 102 H-46Z M14 0 H26 C20 34 30 68 24 102 H10 C16 68 8 34 14 0Z', '#4a2f5a', .07) + T('M-18 0 H2 C-4 34 4 68 -2 102 H-20 C-14 68 -22 34 -18 0Z', '#ffffff', .26);
  s += '<rect x="-46" y="0" width="92" height="102" rx="4" fill="none" stroke="#5a3f66" stroke-width="2.6"/>' + L('M-46 34 H46 M-46 68 H46', '#5a3f66', 1.3, .4);
  return s + '</g></g>';
}
function rud(x0, x1, y) { return P('M' + x0 + ' ' + (y - 6) + ' H' + x1 + ' C' + (x1 + 4) + ' ' + (y - 3) + ' ' + (x1 + 4) + ' ' + (y + 3) + ' ' + x1 + ' ' + (y + 6) + ' H' + x0 + ' C' + (x0 - 4) + ' ' + (y + 3) + ' ' + (x0 - 4) + ' ' + (y - 3) + ' ' + x0 + ' ' + (y - 6) + 'Z', FA, 2) + F('M' + (x0 + 8) + ' ' + (y - 3) + ' H' + (x1 - 8), 1.8) + P(El(x0 - 8, y, 10, 10), ARANY, 1.9) + P(El(x1 + 8, y, 10, 10), ARANY, 1.9); }
function vaszon(x, y, c) {   /* vászontekercs: erre koppint */
  var b = ZSZ[c]; return '<g transform="translate(' + x + ',' + y + ')"><ellipse cx="0" cy="30" rx="60" ry="8" fill="#5a3a58" opacity=".16"/>' + P('M-52 -24 H42 C54 -20 54 22 42 26 H-52 C-64 20 -64 -18 -52 -24Z', b, 2.4, c === 'f' ? '#8a7a86' : 0) + P(El(-52, 1, 10, 25), mix(b, '#ffffff', .25), 2, c === 'f' ? '#8a7a86' : 0) + L('M-52 -12 C-46 -10 -46 12 -52 13 C-57 12 -57 -4 -52 -5', c === 'f' ? '#8a7a86' : K(b), 1.5, .7) + F('M-34 -17 H34', 3) + P('M-14 -25 C-11 -8 -11 10 -14 27 H-4 C-1 10 -1 -8 -4 -25Z', ARANY, 1.5) + '</g>';
}
function zaszlofal() {
  var s = kofal(0, 0, 990, 470, 50, 77) + '<rect width="900" height="470" fill="url(#kzNap2)"/>';
  s += rud(150, 750, 52) + rud(150, 750, 200);
  s += zaszlo(230, 66, 'kpf', 0, .2) + zaszlo(376, 66, 'fkp', 0, 1) + zaszlo(522, 66, 'pkf', 0, 1.7) + zaszlo(668, 66, 'kfp', 0, .6);
  s += '<rect x="0" y="372" width="900" height="98" fill="' + G('#d9a878') + '"/>' + L('M0 372 H900', '#6a4230', 2.4, .9) + F('M0 377 H900', 2, .5);
  s += zaszlo(450, 214, ['p', '', ''], 'lebeg', 0);
  return s + vaszon(250, 420, 'k') + vaszon(450, 420, 'p') + vaszon(650, 420, 'f');
}
