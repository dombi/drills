/* ============ 6j5a11) 💰 KINCSTÁR-RAJZKÉSZLET — a jóváhagyott rajzok (1. kód-kör, 2027-01-02) ============
   Forrás: terv/utca-rajzok/kastely-kin.js (stílusminta ✅, rajzterv ✅), VÁLTOZATLAN formákkal, zárt névtérben: kőfal, ablak, oszlop, padló, érme, ékkő, a posztós
   számolóasztal és a számkártyák (fehér = szám, sárga = számjegy, lila = letakart, szürke = ez nem kell). Azonosítók: ta-kin-…, mozgások: zt-… és kin-… (style.css).
   A színátmenetek rajzolás közben gyűlnek: defs() a rajz UTÁN. A tárgyak és a fal: kincstar-targyak.js. */
var KIN_RAJZ = (function (E, D, C, B) {
var G = E.G, K = E.K, P = E.P, L = E.L, F = E.F, T = E.T, El = E.El, Sz = E.Sz, Fo = E.Fo, R = E.R, vel = E.vel, mix = E.mix, ARANY = E.ARANY, balLang = D.balLang, rr = B.rr, gomb = B.gomb, korona = C.korona;
var GR = {}, DEFS = '<linearGradient id="ta-kin-Bolt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f83d2"/><stop offset=".3" stop-color="#a6a2e2"/><stop offset=".5" stop-color="#cdbdea"/></linearGradient><linearGradient id="ta-kin-Este" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ea4ea"/><stop offset=".55" stop-color="#d9bfe8"/><stop offset="1" stop-color="#fbd2c0"/></linearGradient><linearGradient id="ta-kin-PadF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3d0" stop-opacity=".35"/><stop offset=".6" stop-color="#fff3d0" stop-opacity="0"/><stop offset="1" stop-color="#7a3f5a" stop-opacity=".16"/></linearGradient><linearGradient id="ta-kin-ArF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffdf8a" stop-opacity="0"/><stop offset="1" stop-color="#ffdf8a" stop-opacity=".6"/></linearGradient><linearGradient id="ta-kin-Posz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9c5f0"/><stop offset="1" stop-color="#d3dbf8"/></linearGradient><radialGradient id="ta-kin-FenyF" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(1200 446.4) scale(1800 540)"><stop offset="0" stop-color="#ffedb0" stop-opacity=".22"/><stop offset=".55" stop-color="#ffedb0" stop-opacity="0"/><stop offset="1" stop-color="#6a3a7a" stop-opacity=".16"/></radialGradient>';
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
  var id = def('ta-kin-B' + x0, '<clipPath id="ta-kin-B' + x0 + '"><path d="' + ivd(x0, x1, sp, ry, al) + '"/></clipPath>'), b0 = x0 + be, b1 = x1 - be, br = ry - be * .8, bs = sp + 14, i, s, p, q, n = Math.round((x1 - x0) / 7);
  def('ta-kin-H' + x0, '<clipPath id="ta-kin-H' + x0 + '"><path d="' + ivd(b0, b1, bs, br, al) + '"/></clipPath>');
  s = '<g clip-path="url(#' + id + ')"><rect x="' + x0 + '" y="0" width="' + (x1 - x0) + '" height="' + al + '" fill="url(#ta-kin-Bolt)"/>';
  for (i = 0; i < n; i++) { p = ivp(x0, x1, sp, ry, (i + .5) / n * Math.PI); q = ivp(b0, b1, bs, br, (i + .5) / n * Math.PI); var t = .16 + vel(i * 3 + x0) * .68; s += Fo(R(p[0] + (q[0] - p[0]) * t), R(p[1] + (q[1] - p[1]) * t), 0, R((.5 + vel(i + 9) * .5) * 10) / 10, T('M0 -9 Q0 0 9 0 Q0 0 0 9 Q0 0 -9 0 Q0 0 0 -9Z', '#ffe9a0', .95)); }
  s += '<path d="M' + x0 + ' ' + sp + ' H' + b0 + ' V' + al + ' H' + x0 + 'Z M' + b1 + ' ' + sp + ' H' + x1 + ' V' + al + ' H' + b1 + 'Z" fill="#dfb592"/>' + L('M' + b0 + ' ' + bs + ' V' + al + ' M' + b1 + ' ' + bs + ' V' + al, '#8a5a48', 2, .45);
  [0, .2, .5, .8, 1].forEach(function (k) { p = ivp(x0, x1, sp, ry, k * Math.PI); q = ivp(b0, b1, bs, br, k * Math.PI); s += L('M' + p[0] + ' ' + p[1] + ' L' + q[0] + ' ' + q[1], '#7a5548', 10, 1) + L('M' + p[0] + ' ' + p[1] + ' L' + q[0] + ' ' + q[1], KI.ko, 7, 1); });
  s += '<g clip-path="url(#ta-kin-H' + x0 + ')">' + mezko(b0 - 10, bs - br - 6, b1 + 10, al, 46, Math.abs(x0) + 7) + '<path d="' + ivd(b0, b1, bs, br, al + 30) + '" fill="none" stroke="#7a4a5a" stroke-width="30" opacity=".13"/></g>';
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
  var id = def('ta-kin-A' + x, '<clipPath id="ta-kin-A' + x + '"><path d="' + El(x, y, r, r) + '"/></clipPath>'), s = P(El(x, y, r + 13, r + 13), KI.ko, 2.1), i, a;
  for (i = 0; i < 16; i++) { a = i * Math.PI / 8; s += L('M' + R(x + Math.cos(a) * (r + 3)) + ' ' + R(y + Math.sin(a) * (r + 3)) + ' L' + R(x + Math.cos(a) * (r + 12)) + ' ' + R(y + Math.sin(a) * (r + 12)), '#8a5a4a', 1.4, .6); }
  s += '<g clip-path="url(#' + id + ')"><rect x="' + (x - r) + '" y="' + (y - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="url(#ta-kin-Este)"/>';
  s += hold ? '<circle cx="' + (x + 12) + '" cy="' + (y - 16) + '" r="34" fill="url(#ta-zt-feny)"/>' + P('M' + (x + 20) + ' ' + (y - 36) + ' a20 20 0 1 0 8 33 a16 16 0 0 1 -8 -33Z', '#fff3c4', 1.4, '#c9a24a') : Sz(x - 20, y - 22, 7, .2) + Sz(x + 24, y - 8, 5, 1.3) + Sz(x + 4, y - 38, 5, 2);
  s += T('M' + (x - r) + ' ' + (y + r) + ' V' + (y + 24) + ' C' + (x - 30) + ' ' + (y + 6) + ' ' + (x - 12) + ' ' + (y + 30) + ' ' + (x + 6) + ' ' + (y + 20) + ' C' + (x + 24) + ' ' + (y + 8) + ' ' + (x + 40) + ' ' + (y + 22) + ' ' + (x + r) + ' ' + (y + 16) + ' V' + (y + r) + 'Z', '#7f7cc4', .75) + '</g>';
  var d = ''; for (i = 0; i < 4; i++) { a = i * Math.PI / 4 + Math.PI / 8; d += 'M' + R(x + Math.cos(a) * 17) + ' ' + R(y + Math.sin(a) * 17) + ' L' + R(x + Math.cos(a) * r) + ' ' + R(y + Math.sin(a) * r) + ' M' + R(x - Math.cos(a) * 17) + ' ' + R(y - Math.sin(a) * 17) + ' L' + R(x - Math.cos(a) * r) + ' ' + R(y - Math.sin(a) * r) + ' '; }
  d += El(x, y, 17, 17); return s + L(d, K(ARANY), 6, 1) + L(d, ARANY, 3.6, 1) + P(El(x, y, r + 3, r + 3) + El(x, y, r - 4, r - 4), ARANY, 1.8) + F('M' + R(x - r * .8) + ' ' + R(y - r * .62) + ' A' + r + ' ' + r + ' 0 0 1 ' + R(x - r * .2) + ' ' + R(y - r * .99), 2);
}
function kgyertya(x, y, s, k) { return Fo(x, y, 0, s, P('M-7 0 V-40 C-4 -45 5 -44 7 -39 V0 C4 4 -4 4 -7 0Z', '#fff6e4', 1.7, '#a5805a') + T('M2 -40 H7 V0 C5 2 3 3 2 3Z', '#c98a5a', .25) + T('M-7 -38 C-4 -44 5 -43 7 -38 L6 -26 C4 -20 2 -24 2 -30 C0 -27 -2 -22 -4 -28Z', '#ffffff', .9) + '<g transform="translate(0,-43)"><circle cy="-12" r="44" fill="url(#ta-zt-feny)" class="zt-lukt" style="animation-delay:-' + k + 's"/><g class="zt-lang" style="animation-delay:-' + k + 's">' + balLang() + '</g></g>'); }
function hatpadlo(W, al, H, cx, m) {                            /* hatszöges kőpadló, távlattal */
  var c = 230, yh = al - c, k = .062, r = .62, i, j, a, s = '<rect x="0" y="' + al + '" width="' + W + '" height="' + (H - al) + '" fill="#c98f72"/>', id = def('ta-kin-P' + W + '_' + al, '<clipPath id="ta-kin-P' + W + '_' + al + '"><rect x="0" y="' + al + '" width="' + W + '" height="' + (H - al) + '"/></clipPath>'), sz = ['#f2cda4', '#ecbf96', '#f6d9b5', '#e9b694', '#f0c8ac'];
  function pt(u, v) { var q = 1 - v * k, y = yh + c / q; return [R(cx + u * m * (y - yh) / c), R(y)]; }
  s += '<g clip-path="url(#' + id + ')">';
  for (i = 0; i < (H > 720 ? 13 : 9); i++) for (j = -13; j < 14; j++) {
    var d = '', u = (j + (i % 2) / 2) * r * 1.732, v = i * r * 1.5 - .2; if (pt(u - 1, v)[0] > W || pt(u + 1, v)[0] < 0) continue;
    for (a = 0; a < 6; a++) { var p = pt(u + r * .95 * Math.sin(a * Math.PI / 3), v + r * .95 * Math.cos(a * Math.PI / 3)); d += (a ? ' L' : 'M') + p; }
    s += '<path d="' + d + 'Z" fill="' + sz[Math.floor(vel(i * 31 + j * 7 + 50) * 5)] + '" stroke="#fff1dc" stroke-opacity=".55" stroke-width="1.4" stroke-linejoin="round"/>';
  }
  return s + '</g><rect x="0" y="' + al + '" width="' + W + '" height="' + (Math.min(H, 720) - al) + '" fill="url(#ta-kin-PadF)"/>' + (H > 720 ? '<rect x="0" y="720" width="' + W + '" height="' + (H - 720) + '" fill="#7a3f5a" opacity=".16"/>' : '') + '<rect x="0" y="' + al + '" width="' + W + '" height="20" fill="#5a2f4a" opacity=".14"/>';
}
/* ═════ ékkő, érme ═════ */
function drago(x, y, s, c, r) { return Fo(x, y, r || 0, s, P('M-16 -6 L-9 -15 H9 L16 -6 L0 15Z', c, 1.8) + T('M-9 -15 L-5 -6 H-16Z M9 -15 L5 -6 L0 15 L16 -6Z', '#ffffff', .34) + L('M-16 -6 H16 M-9 -15 L-5 -6 L0 15 L5 -6 L9 -15 L0 -6', K(c), 1.1, .5) + F('M-10 -11 L-12 -8', 2, .95)); }
function erme2(l) {                                             /* l = lapultság (1 = szemből); sugár 20 */
  var y = l || 1, s, i, v = y < .9 ? 4.6 : 2.6;
  s = P('M-20 0 V' + v + ' A20 ' + R(20 * y) + ' 0 0 0 20 ' + v + ' V0Z', '#c98a24', 1.7, '#7a4e12') + P(El(0, 0, 20, R(20 * y)), '#ffcb45', 1.9, '#7a4e12') + '<ellipse rx="14.6" ry="' + R(14.6 * y) + '" fill="#ffe08a" stroke="#c48a22" stroke-width="1.5"/>';
  s += '<g transform="scale(1,' + y + ')">' + T('M-8.5 7 L-10.5 -5.5 L-4.6 -1 L0 -9.5 L4.6 -1 L10.5 -5.5 L8.5 7 C3 9 -3 9 -8.5 7Z', '#b87716') + '</g>';
  return s + F('M-16 ' + R(-6 * y) + ' A17.5 ' + R(17.5 * y) + ' 0 0 1 ' + '-3 ' + R(-17 * y), 2.4, .95);
}
/* ═════ a posztós számolóasztal és a számkártyák ═════ */
function szamasztal(W, te, H) {
  var s = '<svg x="0" y="0" width="' + W + '" height="' + (te + 2) + '" viewBox="0 0 ' + W + ' ' + (te + 2) + '">' + mezko(-10, -20, W + 90, te + 20, 46, 91) + '</svg><rect width="' + W + '" height="' + te + '" fill="#fffaf0" opacity=".38"/>';
  return s + '<rect x="0" y="' + te + '" width="' + W + '" height="' + (H - te) + '" fill="url(#ta-kin-Posz)"/>' + P('M-10 ' + (te - 7) + ' H' + (W + 10) + ' V' + (te + 7) + ' H-10Z', '#b87442', 2) + F('M0 ' + (te - 3) + ' H' + W, 2, .5) + L('M0 ' + (te + 15) + ' H' + W, ARANY, 3, .9);
}
function szk(x, y, w, h, t, o) {
  o = o || {}; var c = o.c || KI.feher, v = c === KI.lila ? '#4a2a7a' : c === KI.szurke ? '#a99bb0' : '#6a4a6a', m = o.m || h * .55, r = Math.min(10, w * .2);
  return '<g' + (o.cl ? ' class="' + o.cl + '"' : '') + '><path d="' + rr(R(x + 1), R(y + 3.5), R(w), R(h), r) + '" fill="#3f2f6a" opacity=".2"/><path d="' + rr(R(x), R(y), R(w), R(h), r) + '" fill="' + c + '" stroke="' + v + '" stroke-width="2.2"/>' + F('M' + R(x + 5) + ' ' + R(y + h * .55) + ' V' + R(y + r + 2) + ' Q' + R(x + 5) + ' ' + R(y + 5) + ' ' + R(x + r + 3) + ' ' + R(y + 5) + ' H' + R(x + w * .6), 2, c === KI.lila ? .5 : .9) + betu(t, x + w / 2, y + h / 2 + m * .355, R(m), c === KI.lila ? '#fff' : c === KI.szurke ? '#8f8398' : '#3f3260') + '</g>';
}
function defs() { var s = '<defs>' + DEFS, k; for (k in GR) s += GR[k]; return s + '</defs>'; }
return { defs: defs, KI: KI, betu: betu, szamasztal: szamasztal, mezko: mezko, szk: szk,
  eszkoz: { defs: defs, KI: KI, def: def, mezko: mezko, ivd: ivd, szakasz: szakasz, korkoves: korkoves, zomok: zomok, kablak: kablak, kgyertya: kgyertya, hatpadlo: hatpadlo, drago: drago, erme2: erme2, betu: betu } };
})(ZT_RAJZ.eszkoz, KASTELY_DISZ, KPC_RAJZ.eszkoz, KPC_TARGYAK.eszkoz);
