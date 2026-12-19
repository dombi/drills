/* 🏰 Matekász-kastély — ELŐCSARNOK (rajzforrás, 2026-12-18). 1600 × 900, a közös közelkép-motor mérete (mint a völgy és a barlang).
   A kastely-rajz.js, kastely-kint.js, kastely-targyak.js után töltődik. Bent: nincs firka, minden alak színátmenetes.
   ÚJ rajz: ajtók az öt jellel, lépcső, korlát, csillár, rózsaablak, csobogó, fácska, lobogó, pad. Készletből: fal, oszlop, boltív, lámpás, padló, csillanás. */

/* ── a termek jelei (kb. 80 × 80, közép = 0,0) ── */
var JEL = {
  zaszlo: function () { return P('M-27 -32 H-21 V36 H-27Z', FA, 1.6) + P('M-21 -28 C-6 -36 8 -20 32 -28 C26 -18 26 -12 32 -2 C8 6 -6 -10 -21 -2Z', '#ec7a7a', 2) + P('M-21 -2 C-6 -10 8 6 32 -2 C28 8 28 12 32 22 C8 30 -6 14 -21 22Z', '#7cc48a', 2) + F('M-15 -24 C-4 -28 6 -20 18 -20', 2) + P(El(-24, -36, 5, 5), ARANY, 1.5); },
  ladika: function () { return P('M-33 -2 C-35 -28 -22 -32 0 -32 C22 -32 35 -28 33 -2Z', FA, 2.2) + P('M-33 -2 H33 V28 C20 32 -20 32 -33 28Z', '#c98a58', 2.2) + P('M-36 -6 H36 V4 H-36Z', ARANY, 1.8) + P('M-23 -31 H-15 V29 H-23Z M15 -31 H23 V29 H15Z', ARANY, 1.6) + P('M-9 -5 H9 V10 C6 17 -6 17 -9 10Z', ARANY, 1.8) + T(El(0, 3, 2.8, 3.2) + 'M-1.6 4 H1.6 L2.4 11 H-2.4Z', '#5a3a30') + F('M-28 -10 C-28 -24 -20 -27 -6 -28', 2.2); },
  suti: function () {
    var s = P('M-34 6 C-38 -8 -30 -18 -20 -18 C-18 -32 -4 -38 6 -32 C18 -36 30 -26 28 -14 C38 -8 38 2 33 6Z', '#f6a5c0', 2.2) + P('M-31 6 H31 L23 33 C10 37 -10 37 -23 33Z', '#e9b878', 2.2) + L('M-17 9 L-13 32 M-6 9 L-5 34 M6 9 L5 34 M17 9 L13 32', K('#e9b878'), 1.5, .5) + F('M-26 -4 C-26 -12 -18 -14 -14 -14 C-12 -24 -4 -29 2 -28', 2.4);
    return s + P(El(4, -36, 7, 7), '#e8736f', 1.7) + T(El(2, -38, 2, 2), '#ffffff', .9) + [[-18, -5, '#8fd0e8'], [-2, -14, '#fbd77a'], [14, -8, '#a5dba0'], [24, -1, '#fbd77a']].map(function (q) { return T(El(q[0], q[1], 3, 3), q[2]); }).join('');
  },
  uveg: function () { for (var s = P(El(0, 0, 36, 36), KO, 2.2) + '<circle r="30" fill="' + G('#7f9be0') + '" stroke="' + OLOM + '" stroke-width="2"/>', i = 0; i < 6; i++) s += '<g transform="rotate(' + i * 60 + ')">' + P('M0 -6 C-11 -12 -10 -24 0 -28 C10 -24 11 -12 0 -6Z', ['#f09ab0', '#fbd77a', '#a5dba0'][i % 3], 1.7, OLOM) + '</g>'; return s + P(El(0, 0, 6.5, 6.5), '#fffaf0', 1.7, OLOM) + F('M-31 -8 C-28 -22 -18 -30 -6 -32', 2); },
  kep: function () { return P('M-30 -36 H30 C36 -36 36 -30 36 -30 V30 C36 36 30 36 30 36 H-30 C-36 36 -36 30 -36 30 V-30 C-36 -36 -30 -36 -30 -36Z', ARANY, 2.2) + '<rect x="-27" y="-27" width="54" height="54" rx="3" fill="' + G('#cfe0f4') + '" stroke="' + K(ARANY) + '" stroke-width="1.6"/><svg x="-26" y="-26" width="52" height="52" viewBox="234 -22 124 124">' + fejecske() + '</svg>' + F('M-32 28 V-28 C-32 -32 -28 -32 -28 -32 H22', 2); },
  pajzs: function () { return '<g transform="scale(.27)">' + cimerKep(4) + '</g>'; }
};
function fejecske() { var d = cimer()[2]; return d.slice(d.indexOf('>') + 1, d.lastIndexOf('</g>')); }   /* a címerpajzs unikornis-feje, a saját helyén */

/* ── ajtó: (0,0) a küszöb közepe, kb. 270 × 400; szin = a szárny színe, beny = ami bentről kiszűrődik ── */
function csAjto(szin, beny, jel, o) {
  o = o || {};
  var i, be = 'M-96 0 V-210 C-96 -274 -46 -318 0 -340 C46 -318 96 -274 96 -210 V0Z', tk = function (f) { return f + '<g transform="scale(-1,1)">' + f + '</g>'; };
  var s = '<ellipse cx="0" cy="6" rx="176" ry="14" fill="#4a2f5a" opacity=".16"/>';
  if (o.vil) s += '<circle class="lukt" cx="0" cy="-190" r="330" fill="url(#kzFeny)"/><circle cx="0" cy="-200" r="300" fill="url(#kzFeny)"/><path class="lukt" d="M-134 4 V-214 C-134 -300 -66 -356 0 -388 C66 -356 134 -300 134 -214 V4" fill="none" stroke="#ffd95e" stroke-width="34" stroke-linejoin="round" opacity=".9"/><circle class="lukt" cx="0" cy="-372" r="80" fill="#ffd95e"/>';
  s += '<path d="' + be + '" fill="' + G(beny) + '"/><path d="' + be + '" fill="url(#kzHasad)" opacity=".55"/><ellipse class="lukt" cx="0" cy="-120" rx="92" ry="130" fill="url(#kzFeny)"/>' + (o.bent || '');
  s += T('M-96 0 L-60 -34 H60 L96 0Z', '#d9a878', .85) + F('M-58 -33 H58', 1.6, .6);
  s += P('M-134 4 V-214 C-134 -300 -66 -356 0 -388 C66 -356 134 -300 134 -214 V4 H96 V-210 C96 -274 46 -318 0 -340 C-46 -318 -96 -274 -96 -210 V4Z', '#f0e3da', 2.7);
  for (i = 0; i < 4; i++) s += L('M-134 ' + (-40 - i * 50) + ' H-96 M134 ' + (-40 - i * 50) + ' H96', K(KO), 1.6, .4);
  s += F('M-124 -10 V-212 C-123 -290 -64 -340 -6 -370', 3.4) + P('M-146 8 C-146 -6 -140 -8 -136 -8 H136 C140 -8 146 -6 146 8 C100 14 -100 14 -146 8Z', '#d8cad6', 2.4);
  /* a két szárny kifelé nyitva */
  s += tk(P('M96 4 V-210 C96 -240 92 -262 84 -280 L130 -300 C148 -270 152 -240 152 -206 V22Z', szin, 2.6) + L('M114 -290 V10 M134 -290 V14', K(szin), 1.7, .45) + P('M98 -78 L148 -68 V-52 L98 -64Z M98 -222 L150 -216 V-200 L98 -208Z', ARANY, 1.9) + P(El(142, -132, 6, 9), ARANY, 1.8) + F('M104 -6 V-272', 2.4));
  /* a jel a boltív csúcsán */
  s += '<g transform="translate(0,-372)">' + P(El(0, 0, 66, 66), ARANY, 2.6) + '<circle r="55" fill="' + G('#fff4e6') + '" stroke="' + K(ARANY) + '" stroke-width="1.8"/>' + F('M-60 -10 C-56 -38 -36 -56 -10 -60', 3) + '<g transform="scale(1.12)">' + jel + '</g></g>';
  if (o.jv) s += csJelveny(o.jv);
  if (o.vil) s += Sz(-92, -330, 13, 0) + Sz(98, -318, 11, .9) + Sz(0, -468, 12, 1.6);
  return s;
}
/* a megszerzett jelvény a jobb ajtófélfán: MINDIG arany, három méretben (a producer, 2026-12-18) */
function csJelveny(m) {
  var c = ARANY, n = { kicsi: .95, kozepes: 1.4, nagy: 1.95 }[m];
  return '<g transform="translate(116,-176) scale(' + n + ')">' + P('M-13 12 L-19 46 L-6 37 L0 50 L6 37 L19 46 L13 12Z', BOR, 1.9) + P('M0 -27 L8 -22 L17 -23 L20 -14 L27 -8 L23 0 L27 8 L20 14 L17 23 L8 22 L0 27 L-8 22 L-17 23 L-20 14 L-27 8 L-23 0 L-27 -8 L-20 -14 L-17 -23 L-8 -22Z', c, 2.2) + '<circle r="14" fill="' + mix(c, '#ffffff', .35) + '" stroke="' + K(c) + '" stroke-width="1.4"/>' + csillag5(0, 0, 10, mix(c, '#ffffff', .1)) + F('M-18 -12 C-14 -18 -8 -20 -2 -21', 2) + '</g>';
}

/* ── a csarnok saját berendezése ── */
function csFacska(x, y, s, v) {   /* dézsás fácska; v = virágszín */
  var f = '<ellipse cx="0" cy="4" rx="62" ry="10" fill="#4a2f5a" opacity=".16"/>' + P('M-5 -60 C-9 -92 -6 -112 -8 -136 H8 C6 -112 9 -92 5 -60Z', FA, 2);
  f += '<g class="leng">' + P('M0 -272 C20 -280 38 -262 38 -248 C58 -246 68 -224 58 -208 C74 -194 68 -166 50 -162 C48 -142 22 -132 8 -144 C-4 -132 -30 -136 -36 -152 C-58 -150 -72 -174 -60 -192 C-76 -208 -64 -234 -44 -236 C-44 -258 -20 -276 0 -272Z', '#8ccb8a', 2.5) + T('M58 -208 C74 -194 68 -166 50 -162 C48 -142 22 -132 8 -144 C-4 -132 -30 -136 -36 -152 C0 -150 44 -168 58 -208Z', '#3f7f72', .22) + F('M-50 -216 C-48 -234 -36 -240 -30 -246 C-24 -260 -12 -266 2 -264', 3.2) + L('M-22 -206 q8 8 18 2 M14 -232 q8 8 18 0 M-32 -172 q8 8 18 2 M18 -180 q8 8 18 2', '#4f9a72', 2, .55);
  [[-30, -224], [12, -250], [38, -214], [4, -204], [-44, -184], [-10, -168], [32, -174]].forEach(function (q) { for (var i = 0, b = ''; i < 5; i++) b += '<g transform="rotate(' + i * 72 + ')">' + P('M0 -1 C-6 -4 -5 -11 0 -12 C5 -11 6 -4 0 -1Z', v, 1.1) + '</g>'; f += Fo(q[0], q[1], q[0], 1, b + T(El(0, 0, 3, 3), '#fbd77a')); });
  f += '</g>' + P('M-40 -62 H40 L32 -2 C18 4 -18 4 -32 -2Z', '#7f9be0', 2.4) + P('M-46 -74 H46 C50 -70 50 -62 46 -58 H-46 C-50 -62 -50 -70 -46 -74Z', ARANY, 2.1) + csillag5(0, -30, 12) + F('M-33 -50 L-27 -10', 2.6);
  return Fo(x, y, 0, s, f);
}
function csLobogo(x, y, s, c) {   /* hosszú lobogó egy arany rúdon */
  return Fo(x, y, 0, s, P('M-58 -8 H58 C63 -4 63 4 58 8 H-58 C-63 4 -63 -4 -58 -8Z', FA, 2) + P(El(-64, 0, 8, 8) + El(64, 0, 8, 8), ARANY, 1.8) + '<g class="leng">' + P('M-46 6 C-16 10 16 10 46 6 C42 70 50 120 46 178 L0 212 L-46 178 C-42 120 -50 70 -46 6Z', c, 2.5) + T('M14 9 C22 60 8 130 20 198 L46 178 C50 120 42 70 46 6Z', '#4a2f5a', .13) + L('M-37 14 C-34 70 -40 120 -37 172 L0 200 L37 172 C40 120 34 70 37 14', ARANY, 3.2, 1) + csillag5(0, 76, 24) + csillag5(0, 130, 11) + csillag5(0, 34, 9) + F('M-41 18 C-38 70 -44 116 -41 160', 2) + P(El(0, 217, 6, 6), ARANY, 1.6) + '</g>');
}
function csPad(x, y, s) {   /* bársonypad a lobogó alatt */
  return Fo(x, y, 0, s, '<ellipse cx="0" cy="5" rx="104" ry="10" fill="#4a2f5a" opacity=".16"/>' + P('M-84 -30 C-92 -14 -78 -8 -86 4 H-72 C-66 -10 -72 -18 -68 -30Z M84 -30 C92 -14 78 -8 86 4 H72 C66 -10 72 -18 68 -30Z', ARANY, 2) + P('M-96 -38 H96 V-28 C60 -22 -60 -22 -96 -28Z', ARANY, 2.2) + P('M-90 -38 C-100 -56 -84 -64 -70 -62 C-30 -68 30 -68 70 -62 C84 -64 100 -56 90 -38Z', BOR, 2.4) + F('M-74 -56 C-30 -61 30 -61 70 -56', 2.6) + P(El(0, -49, 5, 5) + El(-42, -50, 5, 5) + El(42, -50, 5, 5), ARANY, 1.2));
}
function csAblak(x, y, s) {   /* magas ablak, kint az ég és a hegyek */
  var be = 'M-62 0 V-190 C-62 -240 -28 -262 0 -280 C28 -262 62 -240 62 -190 V0Z';
  return Fo(x, y, 0, s, P('M-82 6 V-192 C-82 -258 -36 -286 0 -306 C36 -286 82 -258 82 -192 V6Z', '#f0e3da', 2.5) + '<path d="' + be + '" fill="url(#kzEg)" stroke="' + OLOM + '" stroke-width="2.6"/>' + T('M-61 0 V-60 C-44 -84 -34 -98 -22 -114 C-10 -94 0 -80 8 -72 C18 -88 26 -100 36 -110 C46 -94 54 -84 61 -76 V0Z', '#b7abe0') + T('M-22 -114 C-18 -107 -12 -98 -8 -92 C-16 -96 -20 -88 -26 -92 C-32 -86 -34 -92 -38 -91Z M36 -110 C40 -104 46 -96 49 -91 C42 -94 38 -88 34 -92 C30 -88 26 -92 22 -91Z', '#ffffff', .95) + T('M-61 0 V-34 C-20 -50 24 -24 61 -42 V0Z', '#a9d795') + '<g class="uszik">' + T('M-34 -186 C-32 -198 -14 -200 -10 -190 C0 -196 10 -186 2 -180 H-32 C-40 -180 -40 -186 -34 -186Z', '#ffffff', .95) + '</g>' + L('M0 0 V-278 M-61 -92 H61 M-62 -186 H62', OLOM, 3, .85) + F('M-74 0 V-192 C-72 -246 -36 -270 -6 -290', 2.8) + P('M-92 2 H92 V16 C88 22 -88 22 -92 16Z', KO, 2.3));
}
function csCsillar(x, y, s) {   /* csillár, hat élő lánggal */
  var b = L('M0 -420 V-58', K(ARANY), 5, 1) + L('M0 -420 V-58', ARANY, 2.6, 1) + '<circle class="lukt" cx="0" cy="-8" r="170" fill="url(#kzFeny)"/>', i;
  b += P('M-8 -62 C-20 -44 -12 -30 -8 -18 C-20 -6 -16 14 0 26 C16 14 20 -6 8 -18 C12 -30 20 -44 8 -62Z', ARANY, 2.2) + F('M-8 -50 C-11 -42 -8 -34 -5 -26', 2);
  [-104, -66, -26, 26, 66, 104].forEach(function (u, k) {
    var f = Math.abs(u) === 66 ? 12 : Math.abs(u) === 26 ? 20 : 0;
    b += L('M' + (u < 0 ? -6 : 6) + ' 2 C' + u * .45 + ' ' + (34 + f) + ' ' + u + ' ' + (32 + f) + ' ' + u + ' ' + (4 + f), K(ARANY), 7, 1) + L('M' + (u < 0 ? -6 : 6) + ' 2 C' + u * .45 + ' ' + (34 + f) + ' ' + u + ' ' + (32 + f) + ' ' + u + ' ' + (4 + f), ARANY, 4, 1);
    b += '<g transform="translate(' + u + ',' + f + ')">' + P('M-13 2 H13 C10 11 -10 11 -13 2Z', ARANY, 1.7) + P('M-5 2 V-24 C-3 -28 3 -28 5 -24 V2Z', '#fff6e6', 1.5, '#9a7c8a') + '<g transform="translate(0,-27)"><g class="lang" style="animation-delay:-' + k * .3 + 's">' + P('M-6 0 C-11 -10 -2 -15 0 -28 C7 -16 11 -9 6 0 C3 3 -3 3 -6 0Z', '#f7a654', 1.2) + T('M-2.6 -1 C-5 -6 0 -9 0 -15 C4 -9 5 -5 2.6 -1Z', '#fff3b8') + '</g></g></g>';
  });
  b += P('M0 26 L8 40 L0 56 L-8 40Z', '#8fd0e8', 1.7) + F('M-3 34 L-5 40', 1.6);
  return Fo(x, y, 0, s, b);
}
function csRozsa(x, y, r) {   /* rózsaablak a lépcső fölött */
  var cs = ['#f09ab0', '#8fc4f2', '#fbd77a', '#c5a5ec'], s = '<circle class="lukt" r="' + r * 1.9 + '" fill="url(#kzFeny)"/>' + P(El(0, 0, r, r), '#f0e3da', 2.6) + '<circle r="' + r * .86 + '" fill="' + G('#7f9be0') + '" stroke="' + OLOM + '" stroke-width="3"/>', i;
  for (i = 0; i < 12; i++) s += '<g transform="rotate(' + i * 30 + ') scale(' + r / 100 + ')">' + P('M0 -46 C-12 -56 -12 -74 0 -82 C12 -74 12 -56 0 -46Z', cs[i % 4], 2, OLOM) + '</g>';
  for (i = 0; i < 8; i++) s += '<g transform="rotate(' + i * 45 + ') scale(' + r / 100 + ')">' + P('M0 -10 C-12 -18 -11 -36 0 -42 C11 -36 12 -18 0 -10Z', cs[(i + 1) % 4], 2, OLOM) + '</g>';
  return '<g transform="translate(' + x + ',' + y + ')">' + s + P(El(0, 0, r * .12, r * .12), '#fbd77a', 2, OLOM) + F('M' + -r * .93 + ' ' + -r * .1 + ' C' + -r * .88 + ' ' + -r * .55 + ' ' + -r * .5 + ' ' + -r * .88 + ' ' + -r * .1 + ' ' + -r * .93, 3) + '</g>';
}
function csCsobogo(x, y, s) {   /* csobogó a lépcsőfordulóban (a Lovagterem kapuja előtt ez áll ott) */
  return Fo(x, y, 0, s, '<ellipse cx="0" cy="4" rx="96" ry="10" fill="#4a2f5a" opacity=".16"/>' + P('M-30 4 C-22 -16 -18 -22 -18 -40 H18 C18 -22 22 -16 30 4Z', KO, 2.3) + P('M-82 -70 H82 C76 -44 40 -34 0 -34 C-40 -34 -76 -44 -82 -70Z', '#efe3e2', 2.5) + P(El(0, -70, 82, 13), '#8fd0e8', 2.2) + P('M-11 -70 C-7 -90 -9 -104 -13 -118 H13 C9 -104 7 -90 11 -70Z', KO, 2.1) + P('M-42 -134 H42 C38 -118 20 -112 0 -112 C-20 -112 -38 -118 -42 -134Z', '#efe3e2', 2.2) + P(El(0, -134, 42, 8), '#8fd0e8', 1.9) +
    '<g class="lukt">' + L('M-38 -130 C-52 -122 -54 -98 -54 -74 M38 -130 C52 -122 54 -98 54 -74', '#8fd0e8', 7, .85) + L('M-39 -130 C-51 -120 -53 -98 -53 -76 M37 -130 C51 -120 53 -98 53 -76', '#ffffff', 2.4, .9) + '</g>' + P('M0 -186 C12 -166 16 -158 16 -150 C16 -138 -16 -138 -16 -150 C-16 -158 -12 -166 0 -186Z', '#bfe6f5', 2) + F('M-72 -60 C-60 -46 -40 -42 -20 -40 M-8 -154 C-7 -162 -3 -168 0 -173', 2.4) + Sz(-30, -78, 7, .4) + Sz(34, -72, 8, 1.4));
}
function csKorlat(x0, x1, y) {   /* kőkorlát az emeleten */
  var s = '', n = Math.round((x1 - x0) / 30), i, x;
  for (i = 0; i < n; i++) { x = R(x0 + (i + .5) * (x1 - x0) / n); s += P('M' + (x - 6) + ' ' + y + ' C' + (x - 4) + ' ' + (y - 10) + ' ' + (x - 11) + ' ' + (y - 16) + ' ' + (x - 9) + ' ' + (y - 26) + ' C' + (x - 7) + ' ' + (y - 36) + ' ' + (x - 3) + ' ' + (y - 38) + ' ' + (x - 5) + ' ' + (y - 48) + ' H' + (x + 5) + ' C' + (x + 3) + ' ' + (y - 38) + ' ' + (x + 7) + ' ' + (y - 36) + ' ' + (x + 9) + ' ' + (y - 26) + ' C' + (x + 11) + ' ' + (y - 16) + ' ' + (x + 4) + ' ' + (y - 10) + ' ' + (x + 6) + ' ' + y + 'Z', '#f4eae2', 1.7); }
  return s + P('M' + x0 + ' ' + (y - 60) + ' H' + x1 + ' V' + (y - 47) + ' H' + x0 + 'Z', '#f4eae2', 2.1) + F('M' + (x0 + 4) + ' ' + (y - 56) + ' H' + (x1 - 4), 2.2);
}
function csLepcso() {   /* széles lépcső az emeletre, rajta szőnyeg */
  var s = '<path d="M566 808 H1034 L1060 826 H540Z" fill="#4a2f5a" opacity=".16"/>', n = 10, i, kx = function (t) { return 104 + 116 * t; }, ky = function (t) { return 404 + 400 * Math.pow(t, 1.12); };
  for (i = 0; i < n; i++) {
    var a = i / n, b = (i + 1) / n, y0 = ky(a), y1 = ky(b), w0 = kx(a), w1 = kx(b), m = y0 + (y1 - y0) * .52;
    s += P('M' + R(800 - w0) + ' ' + R(y0) + ' H' + R(800 + w0) + ' L' + R(800 + w1) + ' ' + R(m) + ' H' + R(800 - w1) + 'Z', '#f6ede4', 1.8) + P('M' + R(800 - w1) + ' ' + R(m) + ' H' + R(800 + w1) + ' V' + R(y1) + ' H' + R(800 - w1) + 'Z', '#dccbd0', 1.8) + F('M' + R(804 - w1) + ' ' + R(m + 2) + ' H' + R(796 + w1), 1.8);
    var c0 = w0 * .52, c1 = w1 * .52;
    s += '<path d="M' + R(800 - c0) + ' ' + R(y0) + ' H' + R(800 + c0) + ' L' + R(800 + c1) + ' ' + R(m) + ' V' + R(y1) + ' H' + R(800 - c1) + ' V' + R(m) + 'Z" fill="' + G('#d9738c') + '" stroke="' + K(BOR) + '" stroke-width="1.5"/>' + T('M' + R(800 - c1) + ' ' + R(m) + ' H' + R(800 + c1) + ' V' + R(y1) + ' H' + R(800 - c1) + 'Z', '#5a2a5a', .2) + L('M' + R(800 - c0 + 8) + ' ' + R(y0) + ' L' + R(800 - c1 + 8) + ' ' + R(m) + ' V' + R(y1) + ' M' + R(800 + c0 - 8) + ' ' + R(y0) + ' L' + R(800 + c1 - 8) + ' ' + R(m) + ' V' + R(y1), ARANY, 2.6, 1);
  }
  /* a szőnyeg a padlón előre fut */
  s += '<path d="M686 804 H914 L962 910 H638Z" fill="' + G('#d9738c') + '" stroke="' + K(BOR) + '" stroke-width="2"/>' + L('M696 804 L650 908 M904 804 L950 908', ARANY, 3.4, 1);
  /* oldalsó kőkorlát: ívelt, vastagodó, végén gömb */
  [-1, 1].forEach(function (o) { s += '<g transform="translate(800,0) scale(' + o + ',1)">' + P('M100 346 C112 420 150 600 206 716 C214 734 232 740 246 738 V812 H206 C170 720 116 560 100 408Z', '#f0e3da', 2.6) + F('M106 356 C120 440 160 610 212 722 C220 736 232 742 242 742', 3.2) + P('M204 742 H256 V816 C244 822 216 822 204 816Z', KO, 2.4) + P('M198 734 H262 V746 H198Z', ARANY, 2) + P(El(230, 712, 24, 24), '#f4eae2', 2.4) + F('M214 706 C216 698 222 694 230 692', 3) + '</g>'; });
  return s;
}

/* ── a termek adatai: hely az előcsarnokban, szín, jel ── */
var TEREM = {
  zaszlo: { x: 430, y: 702, s: .66, c: '#7f9be0', b: '#cfdcf6', j: 'zaszlo' },
  kincs: { x: 1170, y: 702, s: .66, c: '#c98a58', b: '#fbe0a0', j: 'ladika' },
  konyha: { x: 170, y: 702, s: .66, c: '#e28aa2', b: '#fbd3c4', j: 'suti' },
  uveg: { x: 1430, y: 702, s: .66, c: '#69b3a8', b: '#cdeee2', j: 'uveg' },
  kepek: { x: 330, y: 400, s: .66, c: '#b79ae0', b: '#e4d6f6', j: 'kep' },
  lovag: { x: 800, y: 404, s: .6, c: BOR, b: '#fbe3b4', j: 'pajzs' }
};
/* mi = { teremnév: 1 vagy { vil, jv } } — csak a kész termek ajtaja van ott; a többi helyen a csarnok saját berendezése áll */
function csarnok(mi) {
  mi = mi || {};
  var W = 1600, s = kofal(-40, -20, W + 60, 400, 50, 11) + kofal(-40, 400, W + 60, 704, 50, 41), i;
  var aj = function (k) { var t = TEREM[k], o = mi[k]; return o ? '<g transform="translate(' + t.x + ',' + t.y + ') scale(' + t.s + ')">' + csAjto(t.c, t.b, JEL[t.j](), o === 1 ? {} : o) + '</g>' : ''; };
  /* emelet: középen világos fülke, két oldalt boltívek */
  s += '<path d="M624 400 V150 C624 60 730 10 800 -14 C870 10 976 60 976 150 V400Z" fill="' + G('#f2d9d6') + '"/>';
  s += boltiv(624, 976, 150, 160, 18) + boltiv(-60, 624, 150, 158, 16) + boltiv(976, 1660, 150, 158, 16);
  s += csAblak(1270, 356, .84) + (mi.kepek ? '' : csAblak(330, 356, .84));
  s += csLobogo(140, 130, .74, '#e28aa2') + csLobogo(1460, 130, .74, '#7f9be0');
  if (mi.lovag) s += csRozsa(800, 66, 54) + aj("lovag"); else s += csRozsa(800, 128, 84);
  s += aj('kepek');
  [624, 976].forEach(function (x) { s += oszlop(x, 140, 392, 17); });
  /* az emelet padlója és korlátja */
  s += '<rect x="-40" y="418" width="1700" height="34" fill="#5a3a58" opacity=".13"/>' + P('M-40 396 H1660 V420 H-40Z', '#e8d8d2', 2.4) + F('M-30 401 H1640', 2.4) + P('M-40 420 H1660 V428 H-40Z', ARANY, 1.8);
  s += csKorlat(-40, 692, 396) + csKorlat(908, 1640, 396);
  /* földszint */
  s += P('M-40 668 H1660 V706 H-40Z', '#b9855c', 2) + F('M-30 674 H1640', 2.4, .5); for (i = 0; i < 28; i++) s += L('M' + (-20 + i * 62) + ' 672 V702', '#6a4230', 1.3, .4);
  s += '<g transform="translate(-40,0)">' + padlo(1680, 704, 900) + '</g>';
  s += '<path d="M1060 60 L1250 60 L900 900 H420Z" fill="url(#kzNap2)" opacity=".5"/>';
  [26, 300, 1300, 1574].forEach(function (x) { s += oszlop(x, 440, 704, 20); });
  s += lampas(300, 540, .3) + lampas(1300, 540, 1.1);
  s += mi.konyha ? aj('konyha') : csFacska(170, 712, .98, '#f6a5c0');
  s += mi.kincs ? aj('kincs') : csLobogo(1170, 452, .82, '#b79ae0') + csPad(1170, 712, .98);
  s += mi.uveg ? aj('uveg') : csCsobogo(1430, 712, 1.2);
  s += aj('zaszlo');
  /* a nyitott ajtókból fény ömlik a padlóra */
  ['zaszlo', 'kincs', 'konyha', 'uveg'].forEach(function (k) { if (mi[k]) { var x = TEREM[k].x; s += '<path class="lukt" d="M' + (x - 60) + ' 708 H' + (x + 60) + ' L' + (x + 104) + ' 780 H' + (x - 104) + 'Z" fill="#fff3c8" opacity=".5"/>'; } });
  s += csLepcso() + csCsillar(560, 236, .8) + csCsillar(1040, 236, .8);
  for (i = 0; i < 18; i++) s += '<circle class="pihe" style="animation-delay:-' + R(i * .7) + 's" cx="' + R(160 + vel(i + 3) * 1280) + '" cy="' + R(200 + vel(i + 9) * 520) + '" r="' + R(2 + vel(i) * 2) + '" fill="#fffbe6"/>';
  return s;
}
