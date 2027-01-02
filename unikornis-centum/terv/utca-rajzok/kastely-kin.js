/* 💰 Kincstár — stílusminta (rajzforrás, 2027-01-02). A kastely-rajz.js, kastely-bal.js, kastely-kep.js és kastely-kep-targyak.js után töltődik.
   ÚJ rajz: mézszínű kőfal, csillagos boltozat, ékköves körív, zömök oszlop, kerek rácsos ablak, álló gyertyatartó, hatszöges kőpadló, óriás számzáras kincsesláda,
   az arany négy alakja (érme, zacskó, láda, szekér), posztós számolóasztal, számkártyák.
   Készletből: színátmenet (G), körvonal (K), peremfény (F), csillanás (Sz), láng (balLang), korona, füzetke, telefonkeret.
   ELV: 10 érme = 1 zacskó, 10 zacskó = 1 láda, 10 láda = 1 szekér, és ezt a rajz is igazul mutatja. Az érmén korona van, szám soha (a játék tallérján szám van). */
var KI = { ko: '#f6dfc2', posz: '#c3cdf3', bor: '#c95f78', fa: '#b87442', lila: '#8f66c9', sarga: '#ffe9a6', feher: '#fffdf8', szurke: '#e6dfe4' }, BETU = 'Fredoka,Segoe UI,sans-serif';
function betu(t, x, y, m, c, v) { return '<text x="' + R(x) + '" y="' + R(y) + '" text-anchor="middle" font-size="' + m + '" font-weight="' + (v || 700) + '" font-family="' + BETU + '" fill="' + (c || '#3f3260') + '">' + t + '</text>'; }
function def(id, s) { GR[id] = s; return id; }

/* ═════ falak ═════ */
function mezko(x0, y0, x1, y1, m, mag) {                       /* mézszínű, rakott kövek */
  var s = '<rect x="' + x0 + '" y="' + y0 + '" width="' + (x1 - x0) + '" height="' + (y1 - y0) + '" fill="#ddb791"/>', y = y0, j = 0, n = mag || 1, sz = ['#f6dcbd', '#f2d3b0', '#f9e5cc', '#efcdac', '#f5d6c0'];
  for (; y < y1; y += m, j++) for (var x = x0 - (j % 2 ? m * .9 : 0); x < x1;) {
    var w = m * (1.5 + vel(n++) * .9), a = Math.max(x, x0) + 1.2, b = Math.min(x + w, x1) - 1.2, t = y + 1.2, l = Math.min(y + m, y1) - 1.2; x += w;
    if (b - a < 14 || l - t < 14) continue;
    s += '<path d="' + rr(R(a), R(t), R(b - a), R(l - t), 7) + '" fill="' + sz[Math.floor(vel(n * 3.3) * 5)] + '"/>' + F('M' + R(a + 8) + ' ' + R(t + 3) + ' H' + R(b - 12), 1.8, .7);
  }
  return s;
}
function ivp(x0, x1, sp, ry, a) { var rx = (x1 - x0) / 2; return [R((x0 + x1) / 2 - rx * Math.cos(a)), R(sp - ry * Math.sin(a))]; }   /* pont a köríven, a: 0…π balról jobbra */
function ivd(x0, x1, sp, ry, al) { return 'M' + x0 + ' ' + al + ' V' + sp + ' A' + (x1 - x0) / 2 + ' ' + ry + ' 0 0 1 ' + x1 + ' ' + sp + ' V' + al + 'Z'; }
function szakasz(x0, x1, sp, ry, al, be) {                      /* egy boltszakasz: csillagos boltozat, mögötte a hátsó fal íve */
  var id = def('kiB' + x0, '<clipPath id="kiB' + x0 + '"><path d="' + ivd(x0, x1, sp, ry, al) + '"/></clipPath>'), b0 = x0 + be, b1 = x1 - be, br = ry - be * .8, bs = sp + 14, i, s, p, q, n = Math.round((x1 - x0) / 7);
  def('kiH' + x0, '<clipPath id="kiH' + x0 + '"><path d="' + ivd(b0, b1, bs, br, al) + '"/></clipPath>');
  s = '<g clip-path="url(#' + id + ')"><rect x="' + x0 + '" y="0" width="' + (x1 - x0) + '" height="' + al + '" fill="url(#kiBolt)"/>';
  for (i = 0; i < n; i++) { p = ivp(x0, x1, sp, ry, (i + .5) / n * Math.PI); q = ivp(b0, b1, bs, br, (i + .5) / n * Math.PI); var t = .16 + vel(i * 3 + x0) * .68; s += Fo(R(p[0] + (q[0] - p[0]) * t), R(p[1] + (q[1] - p[1]) * t), 0, R((.5 + vel(i + 9) * .5) * 10) / 10, T('M0 -9 Q0 0 9 0 Q0 0 0 9 Q0 0 -9 0 Q0 0 0 -9Z', '#ffe9a0', .95)); }
  s += '<path d="M' + x0 + ' ' + sp + ' H' + b0 + ' V' + al + ' H' + x0 + 'Z M' + b1 + ' ' + sp + ' H' + x1 + ' V' + al + ' H' + b1 + 'Z" fill="#dfb592"/>' + L('M' + b0 + ' ' + bs + ' V' + al + ' M' + b1 + ' ' + bs + ' V' + al, '#8a5a48', 2, .45);
  [0, .2, .5, .8, 1].forEach(function (k) { p = ivp(x0, x1, sp, ry, k * Math.PI); q = ivp(b0, b1, bs, br, k * Math.PI); s += L('M' + p[0] + ' ' + p[1] + ' L' + q[0] + ' ' + q[1], '#7a5548', 10, 1) + L('M' + p[0] + ' ' + p[1] + ' L' + q[0] + ' ' + q[1], KI.ko, 7, 1); });
  s += '<g clip-path="url(#kiH' + x0 + ')">' + mezko(b0 - 10, bs - br - 6, b1 + 10, al, 46, Math.abs(x0) + 7) + '<path d="' + ivd(b0, b1, bs, br, al + 30) + '" fill="none" stroke="#7a4a5a" stroke-width="30" opacity=".13"/></g>';
  return s + L('M' + b0 + ' ' + bs + ' A' + (b1 - b0) / 2 + ' ' + br + ' 0 0 1 ' + b1 + ' ' + bs, '#7a5548', 13, 1) + L('M' + b0 + ' ' + bs + ' A' + (b1 - b0) / 2 + ' ' + br + ' 0 0 1 ' + b1 + ' ' + bs, KI.ko, 9.5, 1) + '</g>';
}
function korkoves(x0, x1, sp, ry, v) {                          /* faragott ékkövek az ív körül, arany peremmel */
  var n = Math.round((x1 - x0) / 27) | 1, i, s = '', a, b, p, q, r, u;
  for (i = 0; i < n; i++) { a = i / n * Math.PI; b = (i + 1) / n * Math.PI; p = ivp(x0, x1, sp, ry, a); q = ivp(x0, x1, sp, ry, b); r = ivp(x0 - v, x1 + v, sp, ry + v, a); u = ivp(x0 - v, x1 + v, sp, ry + v, b); s += P('M' + p + ' L' + r + ' L' + u + ' L' + q + 'Z', i % 2 ? '#fbeedd' : '#f0bfa4', 1.7, '#8a5a4a'); }
  var d = 'M' + x0 + ' ' + sp + ' A' + (x1 - x0) / 2 + ' ' + ry + ' 0 0 1 ' + x1 + ' ' + sp;
  return s + L(d, K(ARANY), 8, 1) + L(d, ARANY, 5, 1) + L(d, '#fff3c8', 1.6, .9);
}
function zomok(x, te, al, w) {                                  /* zömök oszlop: kötött kőgyűrűk, arany fejezet */
  var s = '<rect x="' + (x + w) + '" y="' + te + '" width="13" height="' + (al - te) + '" fill="#6a3a4a" opacity=".12"/>', h = al - te - 62, i, n = 5, m = h / n;
  for (i = 0; i < n; i++) { var y = te + 32 + i * m, k = i % 2 ? 0 : 3; s += P('M' + (x - w - k) + ' ' + R(y + 7) + ' Q' + (x - w - k) + ' ' + R(y) + ' ' + (x - w + 7) + ' ' + R(y) + ' H' + (x + w - 7) + ' Q' + (x + w + k) + ' ' + R(y) + ' ' + (x + w + k) + ' ' + R(y + 7) + ' V' + R(y + m - 7) + ' Q' + (x + w + k) + ' ' + R(y + m) + ' ' + (x + w - 7) + ' ' + R(y + m) + ' H' + (x - w + 7) + ' Q' + (x - w - k) + ' ' + R(y + m) + ' ' + (x - w - k) + ' ' + R(y + m - 7) + 'Z', i % 2 ? '#f3cfb0' : KI.ko, 2) + F('M' + (x - w + 7) + ' ' + R(y + 9) + ' V' + R(y + m - 12), 3.4, .7); }
  s += P('M' + (x - w - 15) + ' ' + (te - 6) + ' H' + (x + w + 15) + ' C' + (x + w + 16) + ' ' + (te + 14) + ' ' + (x + w + 4) + ' ' + (te + 18) + ' ' + (x + w + 1) + ' ' + (te + 33) + ' H' + (x - w - 1) + ' C' + (x - w - 4) + ' ' + (te + 18) + ' ' + (x - w - 16) + ' ' + (te + 14) + ' ' + (x - w - 15) + ' ' + (te - 6) + 'Z', ARANY, 2.1) + F('M' + (x - w - 7) + ' ' + te + ' H' + (x + w + 2), 2.4);
  s += P(El(x, te + 13, 7, 7.5), '#e87f93', 1.6) + T(El(x - 2, te + 10, 2, 2), '#fff', .9) + [-1, 1].map(function (e) { return P(El(x + e * 20, te + 13, 4.4, 5), '#8fd0e8', 1.4); }).join('');
  return s + P('M' + (x - w - 12) + ' ' + (al + 8) + ' V' + (al - 18) + ' Q' + (x - w - 10) + ' ' + (al - 30) + ' ' + (x - w) + ' ' + (al - 30) + ' H' + (x + w) + ' Q' + (x + w + 10) + ' ' + (al - 30) + ' ' + (x + w + 12) + ' ' + (al - 18) + ' V' + (al + 8) + 'Z', KI.ko, 2.1) + P('M' + (x - w - 6) + ' ' + (al - 36) + ' H' + (x + w + 6) + ' V' + (al - 27) + ' H' + (x - w - 6) + 'Z', ARANY, 1.6);
}
function kablak(x, y, r, hold) {                                /* kerek, aranyrácsos ablak, kint alkony */
  var id = def('kiA' + x, '<clipPath id="kiA' + x + '"><path d="' + El(x, y, r, r) + '"/></clipPath>'), s = P(El(x, y, r + 13, r + 13), KI.ko, 2.1), i, a;
  for (i = 0; i < 16; i++) { a = i * Math.PI / 8; s += L('M' + R(x + Math.cos(a) * (r + 3)) + ' ' + R(y + Math.sin(a) * (r + 3)) + ' L' + R(x + Math.cos(a) * (r + 12)) + ' ' + R(y + Math.sin(a) * (r + 12)), '#8a5a4a', 1.4, .6); }
  s += '<g clip-path="url(#' + id + ')"><rect x="' + (x - r) + '" y="' + (y - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="url(#kiEste)"/>';
  s += hold ? '<circle cx="' + (x + 12) + '" cy="' + (y - 16) + '" r="34" fill="url(#kzFeny)"/>' + P('M' + (x + 20) + ' ' + (y - 36) + ' a20 20 0 1 0 8 33 a16 16 0 0 1 -8 -33Z', '#fff3c4', 1.4, '#c9a24a') : Sz(x - 20, y - 22, 7, .2) + Sz(x + 24, y - 8, 5, 1.3) + Sz(x + 4, y - 38, 5, 2);
  s += T('M' + (x - r) + ' ' + (y + r) + ' V' + (y + 24) + ' C' + (x - 30) + ' ' + (y + 6) + ' ' + (x - 12) + ' ' + (y + 30) + ' ' + (x + 6) + ' ' + (y + 20) + ' C' + (x + 24) + ' ' + (y + 8) + ' ' + (x + 40) + ' ' + (y + 22) + ' ' + (x + r) + ' ' + (y + 16) + ' V' + (y + r) + 'Z', '#7f7cc4', .75) + '</g>';
  var d = ''; for (i = 0; i < 4; i++) { a = i * Math.PI / 4 + Math.PI / 8; d += 'M' + R(x + Math.cos(a) * 17) + ' ' + R(y + Math.sin(a) * 17) + ' L' + R(x + Math.cos(a) * r) + ' ' + R(y + Math.sin(a) * r) + ' M' + R(x - Math.cos(a) * 17) + ' ' + R(y - Math.sin(a) * 17) + ' L' + R(x - Math.cos(a) * r) + ' ' + R(y - Math.sin(a) * r) + ' '; }
  d += El(x, y, 17, 17); return s + L(d, K(ARANY), 6, 1) + L(d, ARANY, 3.6, 1) + P(El(x, y, r + 3, r + 3) + El(x, y, r - 4, r - 4), ARANY, 1.8) + F('M' + R(x - r * .8) + ' ' + R(y - r * .62) + ' A' + r + ' ' + r + ' 0 0 1 ' + R(x - r * .2) + ' ' + R(y - r * .99), 2);
}
function kgyertya(x, y, s, k) { return Fo(x, y, 0, s, P('M-7 0 V-40 C-4 -45 5 -44 7 -39 V0 C4 4 -4 4 -7 0Z', '#fff6e4', 1.7, '#a5805a') + T('M2 -40 H7 V0 C5 2 3 3 2 3Z', '#c98a5a', .25) + T('M-7 -38 C-4 -44 5 -43 7 -38 L6 -26 C4 -20 2 -24 2 -30 C0 -27 -2 -22 -4 -28Z', '#ffffff', .9) + '<g transform="translate(0,-43)"><circle cy="-12" r="44" fill="url(#kzFeny)" class="lukt" style="animation-delay:-' + k + 's"/><g class="lang" style="animation-delay:-' + k + 's">' + balLang() + '</g></g>'); }
function gyertyatarto(x, y, s, k) {                             /* álló, háromágú; (0,0) = a talpa a földön */
  return Fo(x, y, 0, s, arnyek(50) + P('M-44 2 C-40 -14 -20 -10 -12 -24 C-8 -34 -6 -60 -6 -84 H6 C6 -60 8 -34 12 -24 C20 -10 40 -14 44 2 C30 8 -30 8 -44 2Z', ARANY, 2) + P('M-5 -84 C-7 -130 -7 -160 -4 -206 H4 C7 -160 7 -130 5 -84Z', ARANY, 1.9) + P(El(0, -88, 12, 9), ARANY, 1.8) + P(El(0, -146, 10, 12), '#e87f93', 1.7) + T(El(-3, -150, 3, 3.4), '#fff', .9) + P(El(0, -204, 11, 8), ARANY, 1.8) +
    [-1, 1].map(function (e) { return '<g transform="scale(' + e + ',1)">' + P('M2 -198 C24 -186 52 -188 56 -218 C57 -226 65 -226 64 -216 C61 -176 24 -172 0 -188Z', ARANY, 1.8) + P('M18 -184 C26 -174 20 -164 12 -168 C18 -170 18 -176 12 -180Z', ARANY, 1.4) + P('M44 -222 H76 C74 -212 68 -208 60 -208 C52 -208 46 -212 44 -222Z', ARANY, 1.8) + '</g>'; }).join('') + P('M-17 -224 H17 C15 -213 8 -208 0 -208 C-8 -208 -15 -213 -17 -224Z', ARANY, 1.8) + F('M-2 -96 V-136 M-2 -160 V-194 M-34 -4 C-26 -8 -20 -8 -16 -12', 1.8) +
    kgyertya(0, -225, 1.05, k) + kgyertya(-60, -223, .9, k + .5) + kgyertya(60, -223, .9, k + .9));
}
function hatpadlo(W, al, H, cx, m) {                            /* hatszöges kőpadló, távlattal */
  var c = 230, yh = al - c, k = .062, r = .62, i, j, a, s = '<rect x="0" y="' + al + '" width="' + W + '" height="' + (H - al) + '" fill="#c98f72"/>', id = def('kiP' + W + '_' + al, '<clipPath id="kiP' + W + '_' + al + '"><rect x="0" y="' + al + '" width="' + W + '" height="' + (H - al) + '"/></clipPath>'), sz = ['#f2cda4', '#ecbf96', '#f6d9b5', '#e9b694', '#f0c8ac'];
  function pt(u, v) { var q = 1 - v * k, y = yh + c / q; return [R(cx + u * m * (y - yh) / c), R(y)]; }
  s += '<g clip-path="url(#' + id + ')">';
  for (i = 0; i < 9; i++) for (j = -13; j < 14; j++) {
    var d = '', u = (j + (i % 2) / 2) * r * 1.732, v = i * r * 1.5 - .2; if (pt(u - 1, v)[0] > W || pt(u + 1, v)[0] < 0) continue;
    for (a = 0; a < 6; a++) { var p = pt(u + r * .95 * Math.sin(a * Math.PI / 3), v + r * .95 * Math.cos(a * Math.PI / 3)); d += (a ? ' L' : 'M') + p; }
    s += '<path d="' + d + 'Z" fill="' + sz[Math.floor(vel(i * 31 + j * 7 + 50) * 5)] + '" stroke="#fff1dc" stroke-opacity=".55" stroke-width="1.4" stroke-linejoin="round"/>';
  }
  return s + '</g><rect x="0" y="' + al + '" width="' + W + '" height="' + (H - al) + '" fill="url(#kiPadF)"/><rect x="0" y="' + al + '" width="' + W + '" height="20" fill="#5a2f4a" opacity=".14"/>';
}

/* ═════ ékkövek ═════ */
function drago(x, y, s, c, r) { return Fo(x, y, r || 0, s, P('M-16 -6 L-9 -15 H9 L16 -6 L0 15Z', c, 1.8) + T('M-9 -15 L-5 -6 H-16Z M9 -15 L5 -6 L0 15 L16 -6Z', '#ffffff', .34) + L('M-16 -6 H16 M-9 -15 L-5 -6 L0 15 L5 -6 L9 -15 L0 -6', K(c), 1.1, .5) + F('M-10 -11 L-12 -8', 2, .95)); }

/* ═════ az óriás számzáras kincsesláda — 5 elem; (0,0) = a talaj közepe, kb. 430 × 370 ═════ */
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
  E[0] = arnyek(214) + P('M-196 -150 H196 L188 -14 C188 -4 182 0 174 0 H-174 C-182 0 -188 -4 -188 -14Z', KI.fa, 2.6) + '<g clip-path="url(#' + def('kiLt', '<clipPath id="kiLt"><path d="M-196 -150 H196 L188 -14 C188 -4 182 0 174 0 H-174 C-182 0 -188 -4 -188 -14Z"/></clipPath>') + ')">' + fadeszka(-198, 198, -150, 2, 4, KI.fa) + '<rect x="-198" y="-150" width="396" height="22" fill="#4a1f2a" opacity=".18"/></g>';
  E[1] = ''; [-120, 120].forEach(function (x) { E[1] += pant(x, -152, 1, 30); });
  E[1] += [-1, 1].map(function (e) { return '<g transform="scale(' + e + ',1)">' + P('M200 -156 V-96 C186 -98 174 -112 168 -156Z M194 -56 L189 -10 C188 2 180 6 172 6 H134 C146 -24 168 -44 194 -56Z', ARANY, 2) + gomb(189, -138, 5) + gomb(176, -12, 5) + P('M150 4 H196 C200 14 194 22 184 22 H162 C152 22 148 14 150 4Z', ARANY, 2) + '</g>'; }).join('') + P(rr(-202, -162, 404, 20, 8), ARANY, 2.1) + F('M-190 -157 H186', 2.4, .85);
  /* nyitott fedél, belül párnázott bársony */
  E[2] = P('M-200 -160 C-214 -262 -188 -350 -132 -360 C-50 -372 50 -372 132 -360 C188 -350 214 -262 200 -160Z', KI.fa, 2.6) + P('M-200 -160 C-214 -262 -188 -350 -132 -360 C-50 -372 50 -372 132 -360 C188 -350 214 -262 200 -160 H178 C186 -250 168 -322 122 -336 C50 -346 -50 -346 -122 -336 C-168 -322 -186 -250 -178 -160Z', ARANY, 2.1) + F('M-194 -220 C-192 -290 -172 -342 -128 -350 C-60 -361 20 -363 84 -358', 2.8, .8) + P('M-178 -160 C-186 -250 -168 -322 -122 -336 C-50 -346 50 -346 122 -336 C168 -322 186 -250 178 -160Z', KI.bor, 2);
  E[2] += '<g clip-path="url(#' + def('kiLf', '<clipPath id="kiLf"><path d="M-178 -160 C-186 -250 -168 -322 -122 -336 C-50 -346 50 -346 122 -336 C168 -322 186 -250 178 -160Z"/></clipPath>') + ')">';
  for (i = -6; i < 7; i++) E[2] += L('M' + (i * 46 - 120) + ' -150 L' + (i * 46 + 90) + ' -350 M' + (i * 46 + 120) + ' -150 L' + (i * 46 - 90) + ' -350', '#7a2f4a', 1.6, .42);
  for (i = 0; i < 5; i++) for (var j = -4; j < 5; j++) E[2] += T(El(j * 46 + (i % 2 ? 23 : 0), -172 - i * 43.8 / 2 * 2, 3.2, 3.2), '#ffe7a8', .9);
  E[2] += '<rect x="-200" y="-262" width="400" height="110" fill="url(#kiArF)"/></g>' + [-120, 120].map(function (x) { return P('M' + (x - 15) + ' -' + (x ? 334 : 340) + ' L' + (x - 13) + ' -361 H' + (x + 13) + ' L' + (x + 15) + ' -334Z', ARANY, 1.8) + gomb(x, -347, 4.6); }).join('');
  /* számzár: három tekerhető számtárcsa */
  E[3] = P('M-78 -152 H78 C84 -152 88 -146 88 -140 V-70 C88 -44 44 -30 0 -18 C-44 -30 -88 -44 -88 -70 V-140 C-88 -146 -84 -152 -78 -152Z', ARANY, 2.4) + F('M-80 -140 V-74 C-76 -58 -48 -46 -20 -36', 2.6, .8) + L('M-74 -140 H74 V-72 C74 -54 38 -42 0 -32 C-38 -42 -74 -54 -74 -72Z', K(ARANY), 1.3, .45);
  ['7', '3', '5'].forEach(function (t, k) { var x = (k - 1) * 47; E[3] += P(rr(x - 20, -134, 40, 58, 9), '#fffaf0', 2.1, '#6a4a5a') + '<rect x="' + (x - 18) + '" y="-132" width="36" height="13" rx="6" fill="#6a4a7a" opacity=".22"/><rect x="' + (x - 18) + '" y="-90" width="36" height="12" rx="6" fill="#6a4a7a" opacity=".22"/>' + betu(t, x, -92, 38, '#5a3a78'); });
  E[3] += P('M-11 -58 a11 11 0 1 1 22 0 C11 -51 7 -49 6 -47 L10 -34 H-10 L-6 -47 C-7 -49 -11 -51 -11 -58Z', '#6a3f5f', 1.6) + T(El(-3, -62, 3, 3), '#fff', .5);
  /* kincs: érmehalom, ékkövek, korona, gyöngysor, fény */
  E[4] = '<circle cx="0" cy="-214" r="230" fill="url(#kzFeny)" class="lukt"/>' + kincsHalom() + Fo(-62, -218, -14, 1.9, korona(20, 19, '#e87f93', 1)) + drago(44, -232, 1.5, '#8fd0e8', 12) + drago(104, -196, 1.15, '#e87f93', -16) + drago(-132, -184, 1.1, '#a78be0', 18) + drago(10, -196, .95, '#8fd6a8', -8) + gyongysor(52, -204, 158, -176, 26, 13) +
    Sz(-20, -262, 13, 0) + Sz(84, -262, 9, .9) + Sz(-112, -250, 8, 1.6) + Sz(140, -226, 8, 2.1);
  return E;
}
function oriasKep(n, uj) { var E = oriasLada(); return [2, 4, 0, 1, 3].map(function (i) { return i < n ? '<g' + (uj && i === n - 1 ? ' class="uj"' : '') + '>' + E[i] + '</g>' : ''; }).join(''); }

/* ═════ a terem: 1200 × 720; n = a láda kész elemei ═════ */
function kincstar(n, uj) {
  var W = 1200, H = 720, al = 590, sp = 252, s = '', i, B3 = [[36, 316, 176], [388, 812, 214], [884, 1164, 176]], lyuk = B3.map(function (b) { return ivd(b[0], b[1], sp, b[2], al + 4); }).join(' ');
  B3.forEach(function (b, j) { s += szakasz(b[0], b[1], sp, b[2], al, j === 1 ? 44 : 34); });
  s += kablak(176, 232, 56, 1) + kablak(1024, 232, 56, 0);
  /* korona-dombormű a középső ív alatt */
  s += '<circle cx="600" cy="170" r="92" fill="url(#kzFeny)" class="lukt"/>' + P(El(600, 172, 56, 56) + El(600, 172, 47, 47), ARANY, 2) + P(El(600, 172, 47, 47), mix(KI.bor, '#ffffff', .25), 1.6) + Fo(600, 190, 0, 1, korona(30, 30, '#8fd0e8', 1)) + F('M560 146 A48 48 0 0 1 584 128', 2.4);
  def('kiEl', '<clipPath id="kiEl"><path clip-rule="evenodd" d="M-10 -10 H1210 V' + (al + 4) + ' H-10Z ' + lyuk + '"/></clipPath>');
  s += '<g clip-path="url(#kiEl)">' + mezko(-10, -6, 1210, al, 46, 301) + '</g>';
  B3.forEach(function (b) { s += korkoves(b[0], b[1], sp, b[2], 30); });
  s += P('M-10 -10 H1210 V12 H-10Z', ARANY, 2) + F('M0 4 H1200', 2.4);
  s += hatpadlo(W, al, H, 600, 92);
  /* szőnyeg és kőpódium */
  s += P('M470 612 H730 L812 722 H388Z', KI.bor, 2.2) + L('M484 612 L408 722 M716 612 L792 722', ARANY, 7, 1) + F('M500 614 L430 720', 2, .4);
  s += P('M330 634 C330 602 470 588 600 588 C730 588 870 602 870 634 V648 C870 680 730 692 600 692 C470 692 330 680 330 648Z', '#eec6a4', 2.3) + P(El(600, 632, 270, 43), '#fae6cd', 2) + F('M344 622 C372 602 470 592 560 590', 2.6, .9) + L('M352 640 C380 668 500 678 600 678 C700 678 820 668 848 640', ARANY, 3.4, .9);
  [-4, 352, 848, 1204].forEach(function (x) { s += zomok(x, sp - 2, al, 33); });
  s += gyertyatarto(262, 626, .96, .2) + gyertyatarto(938, 626, .96, 1.1);
  if (n) s += '<g transform="translate(600,640) scale(.93)">' + oriasKep(n, uj) + '</g>';
  s += '<path d="M0 0 H1200 V720 H0Z" fill="url(#kiFenyF)"/>';
  for (i = 0; i < 14; i++) s += '<circle class="pihe" style="animation-delay:-' + R(i * .7) + 's" cx="' + R(240 + vel(i + 3) * 720) + '" cy="' + R(280 + vel(i + 9) * 320) + '" r="' + R(1.6 + vel(i) * 1.8) + '" fill="#fff1b8"/>';
  return s;
}

/* ═════ az arany négy alakja. Mindegyiknél (0,0) = a talpa közepe, kivéve az érmét: ott a közepe ═════ */
function erme2(l) {                                             /* l = lapultság (1 = szemből); sugár 20 */
  var y = l || 1, s, i, v = y < .9 ? 4.6 : 2.6;
  s = P('M-20 0 V' + v + ' A20 ' + R(20 * y) + ' 0 0 0 20 ' + v + ' V0Z', '#c98a24', 1.7, '#7a4e12') + P(El(0, 0, 20, R(20 * y)), '#ffcb45', 1.9, '#7a4e12') + '<ellipse rx="14.6" ry="' + R(14.6 * y) + '" fill="#ffe08a" stroke="#c48a22" stroke-width="1.5"/>';
  s += '<g transform="scale(1,' + y + ')">' + T('M-8.5 7 L-10.5 -5.5 L-4.6 -1 L0 -9.5 L4.6 -1 L10.5 -5.5 L8.5 7 C3 9 -3 9 -8.5 7Z', '#b87716') + '</g>';
  return s + F('M-16 ' + R(-6 * y) + ' A17.5 ' + R(17.5 * y) + ' 0 0 1 ' + '-3 ' + R(-17 * y), 2.4, .95);
}
function zacsko(c) {                                            /* kb. 56 × 66 */
  c = c || KI.bor;
  return '<ellipse cx="0" cy="1" rx="27" ry="5" fill="#3f2f6a" opacity=".2"/>' + P('M-15 -46 C-20 -54 -23 -60 -18 -66 C-12 -62 -9 -68 -3 -64 C2 -69 7 -62 12 -66 C18 -66 20 -58 15 -46Z', mix(c, '#ffffff', .16), 2) +
    P('M-11 -45 H11 C21 -36 29 -24 29 -12 C29 0 16 2 0 2 C-16 2 -29 0 -29 -12 C-29 -24 -21 -36 -11 -45Z', c, 2.2) + T('M9 -43 C20 -32 27 -22 27 -12 C26 -2 14 0 2 1 C20 -8 18 -28 9 -43Z', '#4a1f4a', .16) + F('M-15 -36 C-22 -28 -25 -20 -24 -11', 2.8, .65) +
    P('M-14 -50 C-6 -46 6 -46 14 -50 L13 -42 C6 -39 -6 -39 -13 -42Z', ARANY, 1.7) + P('M10 -45 C18 -42 19 -34 16 -28 L12 -29 C14 -34 13 -39 7 -42Z', ARANY, 1.3) + P(El(0, -19, 10, 10), '#ffd563', 1.6, '#7a4e12') + T('M-5.2 -14.5 L-6.5 -22.5 L-2.8 -19.6 L0 -25 L2.8 -19.6 L6.5 -22.5 L5.2 -14.5Z', '#b87716');
}
function kisLada(c) {                                           /* kb. 84 × 66, csukva */
  c = c || KI.fa;
  return '<ellipse cx="0" cy="1" rx="44" ry="6" fill="#3f2f6a" opacity=".2"/>' + P('M-40 -34 H40 L38 -3 C38 0 36 2 33 2 H-33 C-36 2 -38 0 -38 -3Z', c, 2.2) + L('M-38 -18 H38', K(c), 1.5, .5) + F('M-34 -28 H32 M-33 -13 H30', 1.8, .4) +
    P('M-42 -34 C-44 -56 -34 -66 -22 -66 H22 C34 -66 44 -56 42 -34Z', mix(c, '#ffffff', .12), 2.2) + F('M-36 -42 C-36 -54 -30 -60 -20 -61 H8', 2.6, .6) +
    [-25, 25].map(function (x) { return P('M' + (x - 5) + ' 2 V-66 H' + (x + 5) + ' V2Z', ARANY, 1.7) + F('M' + (x - 2) + ' -60 V-4', 1.5, .7); }).join('') + P(rr(-43, -39, 86, 9, 4), ARANY, 1.8) + F('M-38 -36 H34', 1.6, .8) + P('M-10 -43 H10 V-27 C10 -20 4 -18 0 -16 C-4 -18 -10 -20 -10 -27Z', mix(ARANY, '#ffffff', .2), 1.8) + T(El(0, -33, 3, 3) + 'M-1.6 -32 H1.6 L2.6 -23 H-2.6Z', '#6a3f2a');
}
function kerek(x, y, r) { var s = P(El(x, y, r, r) + El(x, y, r * .74, r * .74), '#a8643f', 2.1), i; for (i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += L('M' + R(x + Math.cos(a) * r * .2) + ' ' + R(y + Math.sin(a) * r * .2) + ' L' + R(x + Math.cos(a) * r * .8) + ' ' + R(y + Math.sin(a) * r * .8), '#6a3a24', 6.4, 1) + L('M' + R(x + Math.cos(a) * r * .2) + ' ' + R(y + Math.sin(a) * r * .2) + ' L' + R(x + Math.cos(a) * r * .8) + ' ' + R(y + Math.sin(a) * r * .8), '#d79a66', 3.4, 1); } return s + L('M' + R(x - r * .8) + ' ' + R(y - r * .36) + ' A' + R(r * .88) + ' ' + R(r * .88) + ' 0 0 1 ' + R(x - r * .2) + ' ' + R(y - r * .86), '#fff', 2.2, .6) + gomb(x, y, r * .24); }
var PIRA = (function () { var l = [], s, i; for (s = 0; s < 4; s++) for (i = 0; i < 4 - s; i++) l.push([(i - (3 - s) / 2) * 45, -s * 34]); return l; })();   /* 4 + 3 + 2 + 1 = 10 láda */
function szeker() {                                             /* kb. 250 × 215, rajta pontosan 10 láda */
  var s = '<ellipse cx="0" cy="1" rx="112" ry="9" fill="#3f2f6a" opacity=".2"/>';
  PIRA.forEach(function (q) { s += Fo(R(q[0]), R(-66 + q[1]), 0, .52, kisLada()); });
  s += P('M96 -56 C118 -54 132 -46 150 -28 L143 -21 C128 -38 114 -44 96 -46Z', '#a8643f', 2) + P('M-104 -66 H104 L98 -40 H-98Z', '#c98a55', 2.3) + F('M-94 -60 H92', 2.2, .6) + L('M-60 -65 L-58 -41 M0 -65 V-41 M60 -65 L58 -41', K('#c98a55'), 1.5, .5) + P(rr(-110, -72, 220, 9, 4), ARANY, 1.8);
  return s + kerek(-56, -27, 27) + kerek(56, -27, 27);
}
var ARAK = [{ n: 'érme', e: 1, r: function () { return '<g transform="translate(0,-22)">' + erme2(1) + '</g>'; }, w: 44, h: 46 }, { n: 'zacskó', e: 10, r: zacsko, w: 60, h: 70 }, { n: 'láda', e: 100, r: kisLada, w: 90, h: 70 }, { n: 'szekér', e: 1000, r: szeker, w: 264, h: 215 }];
function cedula(x, y, t, m) { var w = t.length * m * .6 + 22; return P('M' + R(x - w / 2) + ' ' + R(y - m * .78) + ' H' + R(x + w / 2 - 9) + ' L' + R(x + w / 2) + ' ' + y + ' L' + R(x + w / 2 - 9) + ' ' + R(y + m * .78) + ' H' + R(x - w / 2) + 'Z', '#fffaf0', 1.8, '#8a6a4a') + betu(t, x - 3, y + m * .36, m, '#4a3a6e'); }

/* ═════ számolóasztal: világoskék posztó, mert azon jól látszik az arany ═════ */
function szamasztal(W, te, H) {
  var s = '<svg x="0" y="0" width="' + W + '" height="' + (te + 2) + '" viewBox="0 0 ' + W + ' ' + (te + 2) + '">' + mezko(-10, -20, W + 90, te + 20, 46, 91) + '</svg><rect width="' + W + '" height="' + te + '" fill="#fffaf0" opacity=".38"/>';
  return s + '<rect x="0" y="' + te + '" width="' + W + '" height="' + (H - te) + '" fill="url(#kiPosz)"/>' + P('M-10 ' + (te - 7) + ' H' + (W + 10) + ' V' + (te + 7) + ' H-10Z', '#b87442', 2) + F('M0 ' + (te - 3) + ' H' + W, 2, .5) + L('M0 ' + (te + 15) + ' H' + W, ARANY, 3, .9);
}
/* a négy alak egymás mellett; k = melyik van kibontva (1…3), t = 0…1 a kibontás állása */
var NEGY = [[92, 1.5], [222, 1.35], [398, 1.45], [688, 1.02]];
function negyalak(k, t) {
  var s = szamasztal(900, 76, 560), i, z = k ? ARAK[k - 1] : 0, m, c, r;
  NEGY.forEach(function (q, j) {
    var A = ARAK[j], ki = k && j === k;
    s += '<g class="kk" data-k="' + j + '"' + (j ? ' style="cursor:pointer" role="button" tabindex="0" aria-label="' + A.n + '"' : '') + '><rect x="' + (q[0] - Math.max(A.w * q[1] / 2, 50)) + '" y="96" width="' + Math.max(A.w * q[1], 100) + '" height="266" fill="transparent"/>' + (ki ? '<ellipse cx="' + q[0] + '" cy="300" rx="' + R(A.w * q[1] * .62) + '" ry="20" fill="#fff3b8" stroke="' + ARANY + '" stroke-width="3"/>' : '') + Fo(q[0], 300, 0, q[1], A.r()) + cedula(q[0], 340, String(A.e), 22) + '</g>';
  });
  if (k) for (m = k === 3 ? 1 : k === 2 ? 1.02 : 1.2, i = 0; i < 10; i++) { c = i % 5; r = Math.floor(i / 5); var x1 = 450 + (c - 2) * 116, y1 = 452 + r * 88, y0 = 296 - ARAK[k].h * .5, u = Math.max(0, Math.min(1, t * 1.9 - i * .1)), e = 1 - Math.pow(1 - u, 3); s += Fo(R(NEGY[k][0] + (x1 - NEGY[k][0]) * e), R(y0 + (y1 - y0) * e - Math.sin(e * Math.PI) * 46), 0, R(m * (.3 + .7 * e) * 100) / 100, u ? z.r() : ''); }
  return s;
}
/* egy szám kirakva: db = [százas, tízes, egyes]; sor = hány fér egymás mellé */
function kirakva(db, o) {
  var s = '', n = db.length, w = o.W / n;
  db.forEach(function (d, j) {
    var A = ARAK[n - 1 - j], m = o.m[n - 1 - j], cx = o.x + w * (j + .5), lx = o.lx[n - 1 - j], i, c, r, sorok = Math.ceil(d / o.sor);
    for (i = 0; i < d; i++) { r = Math.floor(i / o.sor); c = i % o.sor; var tele = Math.min(d, o.sor); s += Fo(R(cx + (c - (tele - 1) / 2) * lx), R(o.y - (sorok - 1 - r) * o.ly), 0, m, A.r()); }
  });
  return s;
}
function szamkep(db, o) {                                       /* arany + alatta a számjegykártyák */
  var s = kirakva(db, o), w = o.W / db.length; if (o.kartya) db.forEach(function (d, j) { s += szk(o.x + w * (j + .5) - o.kw / 2, o.ky, o.kw, o.kh, d, { c: KI.sarga, m: o.kh * .62 }); }); return s;
}

/* ═════ számkártyák ═════ (x, y = bal felső sarok) */
function szk(x, y, w, h, t, o) {
  o = o || {}; var c = o.c || KI.feher, v = c === KI.lila ? '#4a2a7a' : c === KI.szurke ? '#a99bb0' : '#6a4a6a', m = o.m || h * .55, r = Math.min(10, w * .2);
  return '<g' + (o.cl ? ' class="' + o.cl + '"' : '') + '><path d="' + rr(R(x + 1), R(y + 3.5), R(w), R(h), r) + '" fill="#3f2f6a" opacity=".2"/><path d="' + rr(R(x), R(y), R(w), R(h), r) + '" fill="' + c + '" stroke="' + v + '" stroke-width="2.2"/>' + F('M' + R(x + 5) + ' ' + R(y + h * .55) + ' V' + R(y + r + 2) + ' Q' + R(x + 5) + ' ' + R(y + 5) + ' ' + R(x + r + 3) + ' ' + R(y + 5) + ' H' + R(x + w * .6), 2, c === KI.lila ? .5 : .9) + betu(t, x + w / 2, y + h / 2 + m * .355, R(m), c === KI.lila ? '#fff' : c === KI.szurke ? '#8f8398' : '#3f3260') + '</g>';
}
function villog(x, y, w, h, t) { t = t || 5; return '<path class="lukt2" d="' + rr(R(x - t), R(y - t), R(w + 2 * t), R(h + 2 * t), 13) + '" fill="none" stroke="' + KI.lila + '" stroke-width="4"/>'; }
function kartyasor(a, b, o) {                                   /* számok a-tól b-ig; o.szet[n] = szétvált; o.v = villogó; o.sorba = db egy sorban (telefon) */
  var s = '', n, x = o.x, y = o.y, i = 0, l = [], W = 0;
  for (n = a; n <= b; n++) l.push([n, String(n).length > 1 ? o.w2 : o.w1]);
  var sorok = []; l.forEach(function (q) { var u = sorok[sorok.length - 1]; if (!u || u.length >= o.sorba) sorok.push(u = []); u.push(q); });
  sorok.forEach(function (u) {
    W = u.reduce(function (p, q) { return p + q[1] + o.k; }, -o.k); x = o.x + (o.W - W) / 2;
    u.forEach(function (q) {
      var t = String(q[0]), w = q[1], e = o.szet && o.szet[q[0]], j, jw = (w - 4 * (t.length - 1)) / t.length;
      s += '<g class="kk" data-n="' + q[0] + '" style="cursor:pointer" role="button" tabindex="0" aria-label="' + t + '">'; if (e) for (j = 0; j < t.length; j++) s += szk(x + j * (jw + 4), y, jw, o.h, t[j], { c: KI.sarga, m: o.m, cl: e === 2 ? 'valik' + j : '' }); else s += szk(x, y, w, o.h, t, { m: o.m });
      s += '</g>'; if (o.v === q[0]) s += villog(x, y, w, o.h, o.vt); x += w + o.k;
    }); y += o.h + o.ks;
  });
  return s;
}
function kartyafajtak() {
  var s = szamasztal(900, 40, 232), y = 78, l = [['szám', function (x) { return szk(x - 36, y, 72, 72, '12', { m: 40 }); }], ['számjegyek', function (x) { return szk(x - 46, y, 44, 72, '1', { c: KI.sarga, m: 40 }) + szk(x + 2, y, 44, 72, '2', { c: KI.sarga, m: 40 }); }], ['letakart számjegy', function (x) { return szk(x - 46, y, 44, 72, '4', { c: KI.sarga, m: 40 }) + szk(x + 2, y, 44, 72, '?', { c: KI.lila, m: 40 }); }], ['ez nem kell', function (x) { return szk(x - 36, y, 72, 72, '12', { c: KI.szurke, m: 40 }); }], ['ide koppints!', function (x) { return szk(x - 36, y, 72, 72, '12', { m: 40 }) + villog(x - 36, y, 72, 72); }]];
  l.forEach(function (q, i) { var x = 92 + i * 179; s += q[1](x) + betu(q[0], x, 196, 19, '#3f3260', 600); }); return s;
}

/* ═════ álló telefon: 375 × 812 ═════ */
function kinTel(mod, fuzet) {
  var s = '<rect width="375" height="812" fill="#fbeedd"/><rect width="375" height="78" fill="#f7ecd8"/><rect x="0" y="76" width="375" height="2.5" fill="#dcc79c"/><rect x="13" y="12" width="158" height="54" rx="14" fill="#fdeec4" stroke="#dcc79c" stroke-width="2"/>' + sorok(['← Matekász-', 'kastély'], 92, 35, 15.5, 700) + sorok(['Kincstár'], 246, 45, 17, 700) + '<rect x="304" y="12" width="58" height="54" rx="14" fill="#fde39a"/>' + Sz(333, 29, 9, 0) + sorok(['0'], 333, 56, 16, 700);
  s += '<svg x="0" y="78" width="375" height="734" viewBox="0 78 375 734">' + mezko(-10, 78, 470, 812, 46, 13) + '<rect y="78" width="375" height="734" fill="#fffaf0" opacity=".42"/></svg>';
  var ky = fuzet ? 150 : 186, kh = fuzet ? 236 : 340, sv = mod === 'kartya' ? ['Leírom a számokat 6-tól 15-ig.', 'Hány számjegyet írtam le?'] : ['2 láda, 15 zacskó és 4 érme.', 'Melyik szám ez?'], i;
  s += '<rect x="12" y="' + (fuzet ? 84 : 94) + '" width="351" height="' + (fuzet ? 58 : 78) + '" rx="15" fill="#fffaf0" stroke="#c9a24a" stroke-width="2"/>' + sorok(sv, 187, fuzet ? 108 : 125, fuzet ? 17 : 19, 600);
  s += '<svg x="0" y="' + ky + '" width="375" height="' + kh + '" viewBox="0 0 375 ' + kh + '"><rect width="375" height="' + kh + '" fill="url(#kiPosz)"/>' + L('M0 6 H375 M0 ' + (kh - 6) + ' H375', ARANY, 3, .9);
  if (mod === 'kartya') s += kartyasor(6, 15, { x: 0, W: 375, y: fuzet ? 24 : 30, w1: 50, w2: 74, h: fuzet ? 52 : 62, k: 13, vt: 3.5, ks: fuzet ? 15 : 22, m: 32, sorba: 4, szet: { 10: 1 }, v: 9 });
  else s += kirakva([2, 15, 4], { x: 8, W: 359, y: kh - 24, sor: 3, ly: fuzet ? 40 : 58, m: fuzet ? [.74, .56, .58] : [.9, .78, .62], lx: fuzet ? [37, 37, 54] : [41, 41, 57] });
  s += '</svg>';
  var gy = ky + kh + (fuzet ? 6 : 22), gh = fuzet ? 44 : 50;
  s += gombr(14, gy, 104, gh, 'Segíts!') + '<rect x="151" y="' + gy + '" width="72" height="' + gh + '" rx="9" fill="#fff" stroke="#d8a21e" stroke-width="3"/>' + gombr(256, gy, 104, gh, 'Kész ✓', 1);
  if (!fuzet) return s + hatpadlo(375, 640, 812, 187, 74) + P('M-10 628 H385 V644 H-10Z', KI.ko, 2) + L('M0 634 H375', ARANY, 3, .9) + fuzetke(6, 738, .8);
  s += '<rect x="0" y="446" width="375" height="366" fill="#fff8e8"/><rect x="0" y="444" width="375" height="3.5" fill="#d9c9a8"/><rect x="14" y="462" width="300" height="300" rx="6" fill="#fffef9" stroke="#d9c9a8" stroke-width="1.5"/>';
  for (i = 1; i < 8; i++) s += L('M' + (14 + i * 37.5) + ' 462 V762', '#a9cbe8', 1, .8) + L('M14 ' + (462 + i * 37.5) + ' H314', '#a9cbe8', 1, .8);
  return s + fuzetke(318, 452, .58);
}
