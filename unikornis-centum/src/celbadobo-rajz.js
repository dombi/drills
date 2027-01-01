/* ============ 🎯 CÉLBADOBÓ — rajzkészlet (stílusminta, 2026-12-29) ============
   A mini liget látképe + a dartstábla + a két nyíl. A tervlapok is innen építkeznek (terv/celbadobo-build.py, -rajzterv-build.py); a látkép mozdulatlan része kép-fájl (terv/celbadobo-export.py → kepek/celbadobo/).
   Stílus: a kastély rajzolt vonala (terv/SZABALYOK-mini-vilag.md B. pont): folyó ív, egybefüggő körvonal, fény felül, árnyék alul, firka-szűrő nincs.
   LEGÓ: CB.bode, CB.sator, CB.korhinta, CB.ballon, CB.kapu, CB.fa, CB.felho, CB.virag, CB.tabla, CB.nyil — mind (0,0) talpponttal, a helyét a kép adja.
   A színátmenetek rajzolás közben gyűlnek: a kép UTÁN CB.defs() írja ki őket. Mozgás: cb-… osztályok (a lap / style.css). */
var CB = (function () {
function hx(c) { return [1, 3, 5].map(function (i) { return parseInt(c.slice(i, i + 2), 16); }); }
function mix(a, b, t) { a = hx(a); b = hx(b); return "#" + a.map(function (v, i) { return ("0" + Math.round(v + (b[i] - v) * t).toString(16)).slice(-2); }).join(""); }
var GR = {};
function arny(c, t) { var h = hx(c), v = Math.min(h[0], h[1], h[2]); return v > 205 ? mix(c, "#c98f9c", t * 1.15) : mix(c, "#5a3a78", t); }   /* világos szín árnyéka meleg, nem szürke */
function G(c, e) {   /* e: erősebb (nagy felület: lágyabb átmenet) */
  var id = "cb-" + (e || "") + c.slice(1);
  GR[id] = e === "v" ? '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + arny(c, .16) + '"/><stop offset=".3" stop-color="' + mix(c, "#ffffff", .45) + '"/><stop offset=".62" stop-color="' + c + '"/><stop offset="1" stop-color="' + arny(c, .32) + '"/></linearGradient>'
    : '<linearGradient id="' + id + '" x1=".2" y1="0" x2=".45" y2="1"><stop offset="0" stop-color="' + mix(c, "#ffffff", .5) + '"/><stop offset=".45" stop-color="' + c + '"/><stop offset="1" stop-color="' + arny(c, .32) + '"/></linearGradient>';
  return "url(#" + id + ")";
}
function lin(id, st, irany) { GR[id] = '<linearGradient id="' + id + '" ' + (irany || 'x1="0" y1="0" x2="0" y2="1"') + ">" + st.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] === undefined ? "" : ' stop-opacity="' + s[2] + '"') + "/>"; }).join("") + "</linearGradient>"; return "url(#" + id + ")"; }
function rad(id, st, a) { GR[id] = '<radialGradient id="' + id + '" ' + (a || "") + ">" + st.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] === undefined ? "" : ' stop-opacity="' + s[2] + '"') + "/>"; }).join("") + "</radialGradient>"; return "url(#" + id + ")"; }
function K(c) { return mix(c, "#2a1f3c", .72); }
function R(v) { return Math.round(v * 10) / 10; }
function P(d, c, w, r, e) { return '<path d="' + d + '" fill="' + (c.charAt(0) === "#" ? G(c, e) : c) + '" stroke="' + (r || (c.charAt(0) === "#" ? K(c) : "#4a3a5c")) + '" stroke-width="' + (w || 2.3) + '" stroke-linejoin="round" stroke-linecap="round" fill-rule="evenodd"/>'; }
function L(d, c, w, o) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 1.5) + '" stroke-linecap="round" stroke-linejoin="round" opacity="' + (o || .8) + '"/>'; }
function F(d, w, o) { return L(d, "#ffffff", w || 2.4, o || .65); }
function T(d, c, o) { return '<path d="' + d + '" fill="' + c + '"' + (o ? ' opacity="' + o + '"' : "") + "/>"; }
function E(x, y, rx, ry) { ry = ry || rx; return "M" + R(x - rx) + " " + R(y) + " A" + rx + " " + ry + " 0 1 0 " + R(x + rx) + " " + R(y) + " A" + rx + " " + ry + " 0 1 0 " + R(x - rx) + " " + R(y) + "Z"; }
function H(x, y, r, s, b, sy) { return '<g transform="translate(' + R(x) + "," + R(y) + ")" + (r ? " rotate(" + r + ")" : "") + (s !== undefined && (s !== 1 || sy) ? " scale(" + s + (sy ? "," + sy : "") + ")" : "") + '">' + b + "</g>"; }
function M(cls, b, st) { return '<g class="' + cls + '"' + (st ? ' style="' + st + '"' : "") + ">" + b + "</g>"; }
function vel(n) { var x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }
function csill(x, y, r, k, c) { return H(x, y, 0, 1, '<path class="cb-csillan" style="animation-delay:-' + (k || 0) + 's" d="M0 ' + -r + "Q0 0 " + r + " 0Q0 0 0 " + r + "Q0 0 " + -r + " 0Q0 0 0 " + -r + 'Z" fill="' + (c || "#fffbe0") + '" stroke="#f3cf6a" stroke-width=".7"/>'); }
function csillag(r, b) { var d = "", i, a, q; for (i = 0; i < 10; i++) { a = i * Math.PI / 5 - Math.PI / 2; q = i % 2 ? r * (b || .46) : r; d += (i ? "L" : "M") + R(q * Math.cos(a)) + " " + R(q * Math.sin(a)); } return d + "Z"; }
/* elvékonyodó, S-ívű tincs (sörény, farok, láng, szalag) */
function tincs(bx, by, tx, ty, w, c, sw) {
  var dx = tx - bx, dy = ty - by, h = Math.sqrt(dx * dx + dy * dy), nx = -dy / h * w, ny = dx / h * w, q = function (t, k) { return R(bx + dx * t + nx * k) + " " + R(by + dy * t + ny * k); };
  return P("M" + q(0, .35) + "C" + q(.3, 1.15) + " " + q(.62, .95) + " " + q(1, 0) + "C" + q(.72, .15) + " " + q(.4, -.7) + " " + q(0, -.5) + "Z", c, sw || 1.6) + F("M" + q(.12, .45) + "C" + q(.35, .75) + " " + q(.55, .65) + " " + q(.78, .3), 1.4, .6);
}
var ARANY = "#f3bf45", FA = "#c48a58", FAS = "#a26a42", KREM = "#fbeed3", KORALL = "#ee8296", MENTA = "#5fbf9f", LILA = "#a98be0", KEK = "#86b4ea", IBOLYA = "#5f4c9c";
var gomb = function (x, y, r, c) { return P(E(x, y, r), c || ARANY, 1.8) + T(E(x - r * .3, y - r * .35, r * .32, r * .26), "#ffffff", .9); };
function arnyek(rx, ry, o) { return '<ellipse rx="' + rx + '" ry="' + ry + '" fill="' + rad("cb-arny", [[0, "#3f3358", .42], [.65, "#3f3358", .24], [1, "#3f3358", 0]]) + '" opacity="' + (o || 1) + '"/>'; }
function feny(x, y, r, o, cls, ry) { return '<ellipse' + (cls ? ' class="' + cls + '"' : "") + ' cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + (ry || r) + '" fill="' + rad("cb-feny", [[0, "#fff6cf", .95], [.3, "#fff0bd", .6], [.6, "#ffe9a8", .24], [.82, "#ffe9a8", .07], [1, "#ffe9a8", 0]]) + '" opacity="' + (o || 1) + '"/>'; }

/* ═════════════ TÁJ-DARABKÁK ═════════════ */
function felho(s, k) {
  return M("cb-uszik", P("M-118 24C-150 22 -152 -14 -120 -20C-122 -52 -76 -66 -56 -44C-42 -82 24 -84 36 -46C62 -66 104 -46 98 -14C134 -16 138 24 104 26C60 32 -70 30 -118 24Z", lin("cb-felho", [[0, "#ffffff"], [.6, "#fbf6ff"], [1, "#e3d9f2"]]), 1.6, "#cfc3e6") + F("M-112 -12C-108 -36 -80 -46 -62 -32M-46 -44C-30 -66 14 -66 26 -42M44 -40C62 -50 86 -38 86 -18", 3, .95), "animation-delay:-" + (k || 0) + "s");
}
/* egybefüggő lombú fa: k = lomb színe */
function fa(c, v) {
  c = c || "#8fcf8a"; var tz = FAS;
  return H(0, 2, 0, 1, arnyek(62, 10, .8)) + P("M-13 2C-9 -16 -9 -40 -12 -62L-2 -52L6 -66L10 -50C9 -32 10 -14 15 2C8 6 -7 6 -13 2Z", tz, 2) + L("M-3 -8C-4 -22 -3 -36 -5 -48", K(tz), 1.3, .5) +
    P("M-54 -54C-80 -58 -84 -92 -60 -102C-66 -132 -34 -150 -14 -138C2 -164 44 -156 46 -128C72 -126 82 -96 62 -82C66 -58 34 -44 18 -54C4 -42 -36 -40 -54 -54Z", c, 2.4) +
    T("M62 -82C66 -58 34 -44 18 -54C4 -42 -36 -40 -54 -54C-20 -52 -10 -62 6 -66C26 -58 48 -64 62 -82Z", K(c), .16) +
    F("M-54 -98C-56 -122 -34 -138 -18 -130M-6 -140C8 -152 32 -146 36 -130", 3.4, .6) + L("M-30 -84C-24 -78 -14 -78 -8 -84M14 -104C20 -98 30 -98 36 -104M-24 -112C-18 -106 -10 -106 -4 -112M24 -78C30 -74 38 -75 42 -80", K(c), 1.7, .34) +
    (v ? [[-44, -84], [-14, -122], [20, -132], [48, -106], [10, -84], [-26, -64]].map(function (q, i) { return H(q[0], q[1], i * 31, .72, virag(v)); }).join("") : "");
}
/* tölcsérciprus / fenyő: távoli */
function nyarfa(c) { c = c || "#7dbd8c"; return P("M-4 0V-14H4V0Z", FAS, 1.4) + P("M0 -96C16 -72 22 -40 15 -18C10 -8 -10 -8 -15 -18C-22 -40 -16 -72 0 -96Z", c, 1.8) + T("M0 -96C16 -72 22 -40 15 -18C10 -8 0 -9 -4 -10C10 -30 10 -64 0 -96Z", K(c), .15) + F("M-8 -34C-10 -50 -8 -64 -3 -76", 2.4, .5); }
function bokor(c) { c = c || "#83c886"; return P("M-58 2C-78 -4 -74 -32 -50 -32C-48 -54 -14 -62 0 -44C16 -62 50 -52 50 -30C74 -30 78 -2 58 2C30 7 -30 7 -58 2Z", c, 2.2) + T("M58 2C30 7 -30 7 -58 2C-20 -2 20 -4 40 -16C58 -14 66 -20 66 -18C68 -8 66 0 58 2Z", K(c), .16) + F("M-50 -22C-46 -42 -22 -48 -8 -38M8 -42C20 -52 40 -46 42 -32", 2.8, .6) + L("M-22 -18C-16 -12 -8 -12 -2 -18M18 -22C24 -16 32 -16 38 -22", K(c), 1.6, .35); }
function virag(c) { var s = "", i; for (i = 0; i < 5; i++) s += '<path transform="rotate(' + i * 72 + ')" d="M0 -1C-7 -5 -6 -13 0 -13C6 -13 7 -5 0 -1Z" fill="' + G(c) + '" stroke="' + K(c) + '" stroke-width="1.3" stroke-linejoin="round"/>'; return s + P(E(0, 0, 3.6), "#ffd45e", 1.2); }
function virags(c, h) { h = h || 26; return P("M-1.4 0C-2 " + -h * .4 + " 0 " + -h * .7 + " 0 " + -h + "L2 " + -h + "C2 " + -h * .7 + " 2.4 " + -h * .3 + " 1.6 0Z", "#6fb878", 1) + P("M0 " + -h * .2 + "C-8 " + -h * .3 + " -12 " + -h * .5 + " -13 " + -h * .7 + "C-6 " + -h * .66 + " -1 " + -h * .5 + " 0 " + -h * .2 + "Z", "#8acb82", 1.1) + H(0, -h, 0, .82, virag(c)); }
function fu(c) { c = c || "#7dc27c"; return P("M-13 0C-14 -9 -17 -15 -22 -19C-13 -18 -8 -11 -7 -4C-7 -14 -5 -23 0 -30C2 -20 2 -12 2 -4C5 -12 10 -18 18 -20C13 -14 11 -7 10 0C4 2 -8 2 -13 0Z", c, 1.3); }
function lampion(c) { return L("M0 -13V-8", "#6a4f7c", 1.6, 1) + P("M0 -9C12 -9 15 0 11 9C8 14 -8 14 -11 9C-15 0 -12 -9 0 -9Z", c, 1.6) + P("M-5 -11H5L4 -7H-4ZM-5 12H5L3 16H-3Z", ARANY, 1.1) + F("M-7 -1C-7 4 -6 7 -4 9", 1.8, .8); }
/* zászlófüzér két pont között; t: lelógás, n: zászlók száma */
function fuzer(x0, y0, x1, y1, t, n, sz) {
  var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + t * 2, s = L("M" + x0 + " " + y0 + "Q" + cx + " " + cy + " " + x1 + " " + y1, "#7a5f86", 2, 1), i, u, v, x, y;
  sz = sz || [KORALL, "#ffd76e", MENTA, KEK, LILA];
  for (i = 1; i <= n; i++) { u = i / (n + 1); v = 1 - u; x = v * v * x0 + 2 * u * v * cx + u * u * x1; y = v * v * y0 + 2 * u * v * cy + u * u * y1;
    s += H(x, y, R(Math.atan2(2 * v * (cy - y0) + 2 * u * (y1 - cy), 2 * v * (cx - x0) + 2 * u * (x1 - cx)) * 40), 1, M("cb-leng", P("M-9 0H9C7 9 4 17 0 23C-4 17 -7 9 -9 0Z", sz[i % sz.length], 1.5) + F("M-5 3C-4 8 -3 11 -1 15", 1.5, .7), "animation-delay:-" + R(i * .37) + "s")); }
  return s;
}
function zaszlo(c, k) { return P("M-2 0V-46H2V0Z", ARANY, 1.4) + gomb(0, -48, 4) + M("cb-lobog", P("M2 -44C14 -50 22 -38 36 -43C32 -36 32 -30 36 -23C22 -18 14 -30 2 -24Z", c, 1.8) + F("M5 -40C14 -44 20 -36 29 -38", 1.7, .65), "transform-origin:2px -34px;animation-delay:-" + (k || 0) + "s"); }

/* ═════════════ HŐLÉGBALLON ═════════════ */
function ballon() {
  var sz = [KORALL, KREM, LILA, KREM, KORALL], x = [-74, -46, -17, 17, 46, 74], s = "", i;
  s += L("M-26 74L-17 112M26 74L17 112M-9 80L-7 112M9 80L7 112", FAS, 2, 1);
  s += T("M0 -112C58 -112 88 -70 78 -24C70 14 40 48 28 78C12 84 -12 84 -28 78C-40 48 -70 14 -78 -24C-88 -70 -58 -112 0 -112Z", "#ffffff");
  for (i = 0; i < 5; i++) { var a = x[i], b = x[i + 1]; s += '<path d="M' + R(a * .04) + " -112C" + R(a * .95) + " -108 " + R(a * 1.18) + " -66 " + R(a * 1.06) + " -24C" + R(a * .95) + " 14 " + R(a * .54) + " 48 " + R(a * .38) + " 79C" + R(a * .3) + " 82 " + R(b * .3) + " 82 " + R(b * .38) + " 79C" + R(b * .54) + " 48 " + R(b * .95) + " 14 " + R(b * 1.06) + " -24C" + R(b * 1.18) + " -66 " + R(b * .95) + " -108 " + R(b * .04) + ' -112Z" fill="' + G(sz[i]) + '" stroke="' + K(sz[i]) + '" stroke-width="1.4" stroke-opacity=".55"/>'; }
  s += T("M78 -24C70 14 40 48 28 78C20 81 10 82 4 82C34 40 60 -30 34 -104C76 -92 88 -62 78 -24Z", "#4a2f6c", .14) + F("M-58 -58C-52 -82 -34 -96 -16 -101", 6, .55) +
    L("M0 -112C58 -112 88 -70 78 -24C70 14 40 48 28 78C12 84 -12 84 -28 78C-40 48 -70 14 -78 -24C-88 -70 -58 -112 0 -112Z", "#5b3f6e", 2.6, 1);
  s += P("M-81 -30C-50 -16 50 -16 81 -30C81 -20 79 -12 76 -5C48 8 -48 8 -76 -5C-79 -12 -81 -20 -81 -30Z", ARANY, 1.9) + [-52, -18, 18, 52].map(function (q) { return H(q, Math.abs(q) > 40 ? -9 : -6, 0, 1, P(csillag(7.5), KREM, 1.2)); }).join("");
  s += P("M-20 110H20L16 138C8 142 -8 142 -16 138Z", FA, 2.2) + L("M-18 119H18M-17 128H17M-8 111L-7 139M6 111L5 139", K(FA), 1.3, .5) + P("M-23 106C-10 111 10 111 23 106L22 114C10 118 -10 118 -22 114Z", ARANY, 1.7);
  return s;
}

/* ═════════════ KÖRHINTA ═════════════ (0,0) = a talapzat elejének közepe; ~360 széles, 370 magas */
function paripa(c, s1, s2) {
  var o = "";
  o += tincs(-33, -2, -60, 26, 13, s2, 1.4) + tincs(-34, -4, -64, 10, 12, s1, 1.4);
  o += P("M20 4C28 14 27 24 37 33L31 38C20 30 17 18 13 8ZM-24 6C-26 18 -17 26 -23 40H-30C-31 28 -37 20 -35 8Z", mix(c, "#6a4f9c", .28), 1.8);
  o += P("M-36 -3C-32 -17 -16 -13 -2 -13C9 -13 15 -18 19 -28C21 -38 28 -46 36 -47C44 -46 50 -38 56 -31C59 -26 55 -21 50 -22C45 -23 42 -25 38 -25C36 -15 37 -8 35 0C42 2 50 1 56 8C57 13 53 20 48 25L42 22C46 16 46 13 44 12C36 14 29 14 24 12C8 18 -8 16 -18 12C-22 21 -31 24 -39 27C-43 29 -47 34 -51 39L-57 35C-53 26 -46 18 -39 14C-43 8 -40 1 -36 -3Z", c, 2.2, "#5a4470");
  o += T("M35 0C42 2 50 1 56 8C57 13 53 20 48 25L42 22C46 16 46 13 44 12C36 14 29 14 24 12C8 18 -8 16 -18 12C-10 8 10 10 35 0Z", "#6a4f9c", .16);
  o += tincs(34, -45, 14, -18, 11, s1, 1.4) + tincs(29, -38, 10, -8, 10, s2, 1.4) + tincs(36, -47, 43, -34, 6, s1, 1.2);
  o += P("M34 -46L30 -56L38 -49Z", c, 1.6, "#5a4470") + P("M39 -47L45 -45L55 -66Z", ARANY, 1.4) + T(E(44, -35, 2, 2.7), "#3b2a56") + L("M52 -26C50 -28 48 -28 46 -28", "#5a4470", 1.2, .8);
  o += P("M-17 -14C-9 -10 7 -10 13 -15C15 -5 12 2 8 5C0 8 -9 8 -15 5C-19 0 -19 -8 -17 -14Z", KORALL, 1.7) + L("M-15 1C-8 5 2 5 9 1", ARANY, 2.4, 1) + P("M-20 -16C-12 -21 8 -21 16 -17C10 -11 -12 -11 -20 -16Z", ARANY, 1.5);
  return o;
}
function rud(m) { return P("M-3 " + -m + "H3V46H-3Z", ARANY, 1.3, null, "v"); }
function korhinta() {
  var s = "", i, a, x, y, SZ = [["#fdf6fb", "#f6a5c0", "#c9a8e6"], ["#fff3dc", "#9fd8c4", "#86b4ea"], ["#eef3ff", "#c9a8e6", "#f6a5c0"], ["#fdf6fb", "#ffd28a", "#ee8296"], ["#f4eeff", "#86b4ea", "#9fd8c4"], ["#fff3dc", "#f6a5c0", "#a98be0"]];
  function lo(i, elol) { var q = SZ[i]; return M(elol ? "cb-kh-elol" : "cb-kh-hatul", M("cb-kh-emel", rud(elol ? 150 : 128) + paripa(q[0], q[1], q[2]), "animation-delay:-" + R(i * .9) + "s"), "animation-delay:-" + R(i * 24 / 6) + "s"); }
  s += H(0, 8, 0, 1, arnyek(226, 30));
  /* talapzat */
  s += P("M-196 -18C-196 -46 196 -46 196 -18V-2C196 26 -196 26 -196 -2Z", "#d98ba8", 2.6) + P(E(0, -20, 196, 27), "#f7dfc4", 2.4) + T("M-196 -4C-196 22 196 22 196 -4V-10C196 16 -196 16 -196 -10Z", "#ffffff", .22);
  for (i = 0; i < 11; i++) { a = Math.PI * (i + .5) / 11; x = -190 * Math.cos(a); y = 1 + 20 * Math.sin(a); s += H(x, y - 3, 0, R(.55 + .45 * Math.sin(a)), P(csillag(8.5), ARANY, 1.3), 1); }
  /* hátsó sor, középső oszlop tükrökkel */
  s += '<g transform="translate(0 -62)">' + [0, 1, 2, 3, 4, 5].map(function (i) { return lo(i, 0); }).join("") + "</g>";
  s += P("M-50 -232H50V-26C30 -18 -30 -18 -50 -26Z", "#e9d9f6", 2.4, null, "v") + [-32, 0, 32].map(function (x) { return P("M" + (x - 12) + " -196C" + (x - 12) + " -216 " + (x + 12) + " -216 " + (x + 12) + " -196V-52C" + (x + 4) + " -49 " + (x - 4) + " -49 " + (x - 12) + " -52Z", x ? "#b8d5f4" : "#cfe4fa", 1.6, "#a07f3a") + F("M" + (x - 6) + " -186V-96", 2.6, .7) + gomb(x, -38, 4.6, KORALL); }).join("") + P("M-54 -232H54V-220H-54ZM-54 -34C-30 -26 30 -26 54 -34V-24C30 -15 -30 -15 -54 -24Z", ARANY, 1.8);
  /* első sor */
  s += '<g transform="translate(0 -46)">' + [0, 1, 2, 3, 4, 5].map(function (i) { return lo(i, 1); }).join("") + "</g>";
  /* tető: csíkos kúp, csipkés szegély */
  var n = 10, rx = 214, ry = 26, ty = -238, cs = [0, -352], q = []; for (i = 0; i <= n; i++) { a = Math.PI * (1 - i / n); q.push([rx * Math.cos(a), ty + ry * Math.sin(a)]); }
  s += T("M-214 -238C-214 -266 214 -266 214 -238C214 -206 -214 -206 -214 -238Z", "#4a2f6c", .5);
  for (i = 0; i < n; i++) { var c = i % 2 ? KREM : KORALL, p0 = q[i], p1 = q[i + 1];
    s += '<path d="M' + cs[0] + " " + cs[1] + "Q" + R(p0[0] * .38) + " " + R(ty - 38) + " " + R(p0[0]) + " " + R(p0[1]) + "Q" + R((p0[0] + p1[0]) / 2) + " " + R((p0[1] + p1[1]) / 2 + 2) + " " + R(p1[0]) + " " + R(p1[1]) + "Q" + R(p1[0] * .38) + " " + R(ty - 38) + " " + cs[0] + " " + cs[1] + 'Z" fill="' + G(c) + '" stroke="' + K(c) + '" stroke-width="1.5" stroke-linejoin="round"/>'; }
  s += F("M-14 -330C-46 -292 -106 -262 -164 -244", 4, .5);
  for (i = 0; i < n; i++) { c = i % 2 ? KORALL : KREM; p0 = q[i]; p1 = q[i + 1]; s += P("M" + R(p0[0]) + " " + R(p0[1]) + "Q" + R((p0[0] + p1[0]) / 2) + " " + R((p0[1] + p1[1]) / 2 + 2) + " " + R(p1[0]) + " " + R(p1[1]) + "V" + R(p1[1] + 13) + "Q" + R((p0[0] + p1[0]) / 2) + " " + R((p0[1] + p1[1]) / 2 + 38) + " " + R(p0[0]) + " " + R(p0[1] + 13) + "Z", c, 1.7) + gomb(R(p1[0]), R(p1[1] + 3), i === n - 1 ? 0.1 : 4.4); }
  s += L("M" + q.map(function (p) { return R(p[0]) + " " + R(p[1]); }).join("L"), ARANY, 4.5, 1) + H(0, -350, 0, 1, zaszlo(LILA, 1)) + gomb(0, -352, 11);
  return s;
}

/* ═════════════ ZÁRT SÁTOR ═════════════ (0,0) = a küszöb közepe; ~300 × 320. Név és szám nélkül, lakattal */
function lakat() {   /* szív alakú arany lakat */
  return '<path d="M-8 -9V-18C-8 -30 8 -30 8 -18V-9" fill="none" stroke="' + K(ARANY) + '" stroke-width="7.4"/><path d="M-8 -9V-18C-8 -30 8 -30 8 -18V-9" fill="none" stroke="#dfe5f2" stroke-width="3.6"/>' + P("M0 16C-20 3 -20 -13 -9 -13C-4 -13 -1 -10 0 -7C1 -10 4 -13 9 -13C20 -13 20 3 0 16Z", ARANY, 2) + F("M-12 -4C-12 -8 -10 -9 -7 -9", 2, .9) + T("M0 -4C3.4 -4 3.4 1 1.4 2L2.4 8H-2.4L-1.4 2C-3.4 1 -3.4 -4 0 -4Z", K(ARANY));
}
function sator(c, c2, k) {
  c2 = c2 || KREM; var s = "", i, n = 8, x0 = -150, w = 300 / n, X = function (i) { return x0 + w * i; };
  s += H(0, 4, 0, 1, arnyek(184, 24));
  /* fal: enyhén kifelé dőlő csíkok */
  for (i = 0; i < n; i++) s += '<path d="M' + R(X(i) * .9) + " -150L" + X(i) + " 0Q" + R(X(i) + w / 2) + " 5 " + X(i + 1) + " 0L" + R(X(i + 1) * .9) + ' -150Z" fill="' + G(i % 2 ? c2 : c) + '" stroke="' + K(i % 2 ? c2 : c) + '" stroke-width="1.5" stroke-linejoin="round"/>';
  s += T("M60 -150H135L150 0Q110 5 76 2Z", "#4a2f6c", .13) + T("M-140 -152H140L142 -128C60 -112 -60 -112 -142 -128Z", "#4a2f6c", .2);
  /* összehúzott függöny */
  s += P("M-4 -146C-34 -122 -44 -60 -52 3C-34 8 -14 6 0 1C14 6 34 8 52 3C44 -60 34 -122 4 -146Z", mix(c, "#ffffff", .22), 2.2, K(c)) + L("M0 -140C-3 -90 -3 -40 0 2M-12 -118C-20 -84 -26 -40 -30 4M12 -118C20 -84 26 -40 30 4", K(c), 1.6, .45) + F("M-20 -92C-28 -60 -34 -34 -38 -8M9 -110C13 -84 17 -60 18 -34", 2.2, .55);
  /* tető: beívelő kúp */
  var cs = [0, -312], q = []; for (i = 0; i <= n; i++) q.push([X(i) * 1.13, -150 + 11 * Math.sin(Math.PI * i / n)]);
  for (i = 0; i < n; i++) { var p0 = q[i], p1 = q[i + 1], cc = i % 2 ? c2 : c; s += '<path d="M' + cs[0] + " " + cs[1] + "Q" + R(p0[0] * .26) + " -196 " + R(p0[0]) + " " + R(p0[1]) + "L" + R(p1[0]) + " " + R(p1[1]) + "Q" + R(p1[0] * .26) + " -196 " + cs[0] + " " + cs[1] + 'Z" fill="' + G(cc) + '" stroke="' + K(cc) + '" stroke-width="1.5" stroke-linejoin="round"/>'; }
  s += T("M0 -312Q22 -196 76 -141L170 -150Q44 -196 0 -312Z", "#4a2f6c", .13) + F("M-10 -272C-26 -218 -66 -184 -118 -162", 4, .5);
  for (i = 0; i < n; i++) { p0 = q[i]; p1 = q[i + 1]; cc = i % 2 ? c : c2; s += P("M" + R(p0[0]) + " " + R(p0[1]) + "L" + R(p1[0]) + " " + R(p1[1]) + "V" + R(p1[1] + 9) + "Q" + R((p0[0] + p1[0]) / 2) + " " + R(p0[1] + 33) + " " + R(p0[0]) + " " + R(p0[1] + 9) + "Z", cc, 1.7); }
  s += L("M" + q.map(function (p) { return R(p[0]) + " " + R(p[1]); }).join("L"), ARANY, 4.2, 1) + H(0, -308, 0, 1, zaszlo(c, k || 0)) + gomb(0, -311, 8);
  /* zsinór + lakat */
  s += '<path d="M-46 -52C-24 -40 24 -40 46 -52" fill="none" stroke="' + K(ARANY) + '" stroke-width="9" stroke-linecap="round"/><path d="M-46 -52C-24 -40 24 -40 46 -52" fill="none" stroke="' + ARANY + '" stroke-width="5" stroke-linecap="round"/>' + gomb(-47, -53, 7) + gomb(47, -53, 7) + H(0, -24, 0, 1.12, M("cb-leng", lakat(), "transform-origin:0 -20px"));
  return s;
}

/* ═════════════ A DARTSTÁBLA ═════════════ (0,0) = a közepe */
var SOR = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
var TR = { bull: 15, kozep: 31, t0: 84, t1: 113, d0: 143, d1: 174, szam: 195, perem: 214, keret: 246 };
var TSZ = { sot: "#66529f", vil: "#fdf3df", gyP: "#ef7f98", gyZ: "#4fb596", bull: "#e2456b" };
function pont(r, fok) { var t = fok * Math.PI / 180; return [r * Math.cos(t), r * Math.sin(t)]; }
function p2(p) { return p[0].toFixed(2) + " " + p[1].toFixed(2); }
function cikk(r0, r1, i) { var a = -99 + i * 18, b = a + 18; return "M" + p2(pont(r1, a)) + "A" + r1 + " " + r1 + " 0 0 1 " + p2(pont(r1, b)) + "L" + p2(pont(r0, b)) + "A" + r0 + " " + r0 + " 0 0 0 " + p2(pont(r0, a)) + "Z"; }
/* hová esik a mező közepe */
function hova(gy, n) { if (n === 25) return gy === "D" ? [0, 0] : [0, 23]; return pont(gy === "D" ? (TR.d0 + TR.d1) / 2 : gy === "T" ? (TR.t0 + TR.t1) / 2 : (TR.t1 + TR.d0) / 2, -90 + SOR.indexOf(n) * 18); }
function mezoD(gy, n) { if (n === 25) return gy === "D" ? E(0, 0, TR.bull) : E(0, 0, TR.kozep) + E(0, 0, TR.bull); var i = SOR.indexOf(n), r = gy === "D" ? [TR.d0, TR.d1] : gy === "T" ? [TR.t0, TR.t1] : [TR.t1, TR.d0]; return cikk(r[0], r[1], i); }
function mezoSzin(c) { return rad("cb-m" + c.slice(1), [[0, mix(c, "#ffffff", .34)], [.42, mix(c, "#ffffff", .1)], [.75, c], [1, mix(c, "#4a2f6c", .24)]], 'gradientUnits="userSpaceOnUse" cx="-62" cy="-78" r="272"'); }
function keret() {   /* faragott fakeret, arany pántokkal és drágakövekkel */
  var s = "", i, r = TR.keret, b = TR.perem;
  s += '<circle r="' + r + '" fill="' + lin("cb-keret", [[0, "#e6b482"], [.45, "#c48a58"], [1, "#8a5570"]], 'x1=".25" y1="0" x2=".7" y2="1"') + '" stroke="#54324a" stroke-width="3.4"/>';
  s += '<circle r="' + (r - 6) + '" fill="none" stroke="#fff3d8" stroke-width="2.4" opacity=".5"/><circle r="' + (b + 5) + '" fill="none" stroke="#54324a" stroke-width="2" opacity=".55"/>';
  for (i = 0; i < 40; i++) { if (i % 5 === 0) continue; s += '<g transform="rotate(' + i * 9 + ')"><path d="M-9 ' + -(b + 11) + "C-5 " + -(b + 24) + " 5 " + -(b + 24) + " 9 " + -(b + 11) + '" fill="none" stroke="#6d4152" stroke-width="2" opacity=".45" stroke-linecap="round"/></g>'; }
  for (i = 0; i < 8; i++) s += '<g transform="rotate(' + (i * 45) + ') translate(0 ' + -((r + b) / 2) + ')">' + P("M-15 -17C-6 -20 6 -20 15 -17L12 17C5 15 -5 15 -12 17Z", ARANY, 1.9) + P("M0 -9L7 0L0 9L-7 0Z", i % 2 ? KEK : KORALL, 1.5) + T("M0 -7L-4.6 0L0 0Z", "#ffffff", .75) + "</g>";
  return s;
}
function tabla(o) {   /* o.kicsi: a látképre, számok nélkül · o.koronas */
  o = o || {}; var s = "", i, S = TSZ;
  s += o.kicsi ? '<circle r="' + TR.keret + '" fill="' + G(FA) + '" stroke="#54324a" stroke-width="8"/>' : keret();
  s += '<circle r="' + TR.perem + '" fill="' + rad("cb-perem", [[0, "#fffaf0"], [.8, "#fff3dc"], [1, "#ecd3b4"]], 'gradientUnits="userSpaceOnUse" cx="-50" cy="-70" r="290"') + '" stroke="#54324a" stroke-width="' + (o.kicsi ? 6 : 2.6) + '"/>';
  SOR.forEach(function (n, i) { var v = i % 2 ? S.vil : S.sot, g = i % 2 ? S.gyZ : S.gyP;
    [["S", TR.kozep, TR.t0, v], ["T", TR.t0, TR.t1, g], ["S", TR.t1, TR.d0, v], ["D", TR.d0, TR.d1, g]].forEach(function (m) { s += '<path class="mezo" data-gy="' + m[0] + '" data-n="' + n + '" d="' + cikk(m[1], m[2], i) + '" fill="' + mezoSzin(m[3]) + '"/>'; }); });
  s += '<circle class="mezo" data-gy="S" data-n="25" r="' + TR.kozep + '" fill="' + mezoSzin(S.gyZ) + '"/>';
  if (!o.kicsi) {   /* finom szálas felület + a „pók”: arany drót fénnyel */
    for (i = 0; i < 120; i++) { var a = i * 3 + vel(i) * 2.4, r0 = 36 + vel(i + 40) * 90; s += '<path d="M' + p2(pont(r0, a)) + "L" + p2(pont(r0 + 14 + vel(i + 80) * 26, a)) + '" stroke="' + (i % 3 ? "#ffffff" : "#3b2a56") + '" stroke-width="1" opacity=".13" pointer-events="none"/>'; }
    var d = "", k; for (i = 0; i < 20; i++) { a = -99 + i * 18; d += "M" + p2(pont(TR.kozep, a)) + "L" + p2(pont(TR.d1 + 5, a)); }
    k = [TR.kozep, TR.t0, TR.t1, TR.d0, TR.d1]; k.forEach(function (r) { d += E(0, 0, r); });
    s += '<g fill="none" pointer-events="none"><path d="' + d + '" stroke="#7b5733" stroke-width="3.4" opacity=".85"/><path d="' + d + '" stroke="#f9d67c" stroke-width="1.7"/><path d="' + d + '" stroke="#fffbe8" stroke-width=".7" transform="translate(-.6 -.7)" opacity=".9"/></g>';
  } else s += '<g fill="none" stroke="#f3cf7a" stroke-width="4">' + [TR.kozep, TR.t0, TR.t1, TR.d0, TR.d1].map(function (r) { return '<circle r="' + r + '"/>'; }).join("") + "</g>";
  /* a bull: csiszolt rubin */
  s += '<circle class="mezo" data-gy="D" data-n="25" r="' + TR.bull + '" fill="' + G(S.bull) + '" stroke="#7b2447" stroke-width="' + (o.kicsi ? 5 : 2.4) + '"/>';
  if (!o.kicsi) s += '<g pointer-events="none">' + T("M-13 0L-6 -6L0 -14L6 -6L13 0L6 6L0 14L-6 6Z", "#ffffff", .16) + T("M-6 -6L0 -14L6 -6Z", "#ffffff", .5) + T("M-13 0L-6 -6L-6 6Z", "#ffffff", .3) + L("M-6 -6H6V6H-6Z", "#ffd3de", 1, .8) + "</g>" +
    '<path d="M-150 -60A162 162 0 0 1 -40 -157" fill="none" stroke="#ffffff" stroke-width="15" opacity=".16" stroke-linecap="round" pointer-events="none"/>' +
    '<circle r="' + (TR.d1 + 1) + '" fill="none" stroke="#3f2b58" stroke-width="5" opacity=".12" pointer-events="none"/>';
  return s;
}
function szamok(m) { return '<g class="cb-szamok" font-size="' + (m || 25) + '">' + SOR.map(function (n, i) { var p = pont(TR.szam, -90 + i * 18); return '<text x="' + R(p[0]) + '" y="' + R(p[1]) + '">' + n + "</text>"; }).join("") + "</g>"; }
/* gyűrű-kiemelés: a választandó gyűrű közepe és szélessége */
var GYURU = { D: [[(TR.d0 + TR.d1) / 2, TR.d1 - TR.d0]], T: [[(TR.t0 + TR.t1) / 2, TR.t1 - TR.t0]], S: [[(TR.t1 + TR.d0) / 2, TR.d0 - TR.t1], [(TR.kozep + TR.t0) / 2, TR.t0 - TR.kozep]] };

/* ═════════════ A KÉT NYÍL ═════════════ a hegye a (0,0), a szára +x felé; ~98 hosszú */
function nyil(ki) {
  var s = "", i;
  s += P("M0 0C8 -1.6 18 -2.8 27 -3V3C18 2.8 8 1.6 0 0Z", "#cfd6ea", 1.5, "#4a4560") + F("M7 -.8L24 -1.6", 1, .9);
  if (ki === "s") {   /* 🐉 sárkány: rovátkolt parázs-markolat, lángtoll */
    s += P("M25 -5C33 -8 47 -8 55 -4.5V4.5C47 8 33 8 25 5Z", "#e8792b", 1.8) + L("M32 -6.4C34 -2 34 2 32 6.4M39 -7C41 -2 41 2 39 7M46 -6.6C48 -2 48 2 46 6.6", "#7a3312", 1.7, .75) + F("M29 -4C37 -5.6 45 -5.4 51 -3.6", 1.5, .8);
    s += P("M54 -2.2H68V2.2H54Z", "#6b5a7a", 1.3) + P("M62 0C66 -12 78 -19 100 -20C94 -15 92 -12 92 -10C97 -10 102 -8 106 -5C98 -4 94 -2 91 0C94 2 98 4 106 5C102 8 97 10 92 10C92 12 94 15 100 20C78 19 66 12 62 0Z", "#ff9a3d", 1.9) + T("M70 0C75 -7 82 -11 92 -13C86 -7 84 -3 84 0C84 3 86 7 92 13C82 11 75 7 70 0Z", "#ffe07a", .95) + L("M64 0H90", "#a33d12", 1.4, .7);
  } else {   /* 🦄 unikornis: csavart szarv-markolat, csillagos szivárványtoll */
    s += P("M25 -4.6C35 -8 48 -7.6 56 -4V4C48 7.6 35 8 25 4.6Z", "#f3e2ff", 1.8, "#5b4488") + L("M31 6.4C34 2 35 -3 36 -7M39 7.2C42 2 43 -3 44 -7M47 6.4C50 2 51 -2 52 -5.6", "#a98be0", 2.3, 1) + F("M29 -3.8C37 -5.6 46 -5.4 52 -3.4", 1.5, .95);
    s += P("M55 -2.2H68V2.2H55Z", ARANY, 1.3) + P("M62 0C68 -10 78 -17 94 -20C102 -20 106 -15 104 -9C102 -4 98 -1 92 0C98 1 102 4 104 9C106 15 102 20 94 20C78 17 68 10 62 0Z", "#a98be0", 1.9) + P("M68 0C74 -7 82 -12 94 -14C96 -9 93 -3 84 0C93 3 96 9 94 14C82 12 74 7 68 0Z", "#f6a5c0", 1) + T("M74 0C78 -4 83 -7 90 -8C90 -5 87 -1 82 0C87 1 90 5 90 8C83 7 78 4 74 0Z", "#fff0a8", .95) + H(98, 0, 0, 1, P(csillag(7.5), "#ffd45e", 1.4));
  }
  return s;
}

/* ═════════════ A BÓDÉ ═════════════ (0,0) = a pult elejének közepe a földön; ~470 × 440. o.ponyva: kész-e az 1. tárgy; o.db: ha még épül, hány darabja van fent */
function bode(o) {
  o = o || {}; var s = "", i, x, db = o.ponyva ? 5 : o.db || 0;
  s += H(0, 2, 0, 1, arnyek(282, 28));
  /* hátfal: meleg deszka, belül fény */
  s += P("M-196 -300H196V-60H-196Z", "#e9bd8c", 2.4, "#6a4148"); for (i = 1; i < 8; i++) { x = -196 + 49 * i; s += L("M" + x + " -298V-62", "#8a5a4c", 1.8, .42) + F("M" + (x + 3) + " -296V-120", 1.3, .4); }
  s += L("M-160 -240C-154 -232 -154 -222 -160 -214M150 -170C156 -162 156 -152 150 -144M-168 -130C-162 -124 -162 -116 -168 -110M106 -256C112 -250 112 -240 106 -234", "#8a5a4c", 1.7, .4);
  s += feny(0, -176, 190, .95, "cb-lukt", 150) + T("M-196 -300H196V-262C100 -240 -100 -240 -196 -262Z", "#5a2f58", .26);
  s += H(-6, -178, 0, .345, '<circle r="262" cy="16" cx="10" fill="#4a2f4c" opacity=".24"/>' + tabla({ kicsi: 1 }));
  s += H(-10, -182, -150, .56, nyil("u")) + H(-44, -146, 148, .56, nyil("s"));
  /* oszlopok */
  [-1, 1].forEach(function (k) { s += H(k * 208, 0, 0, 1, P("M-13 -318H13V-6H-13Z", FA, 2.4, null, "v") + P("M-18 -66H18V0C8 3 -8 3 -18 0ZM-18 -318H18V-296H-18Z", mix(FA, "#ffffff", .1), 2.2) + P("M-15 -76H15V-66H-15ZM-15 -296H15V-287H-15Z", ARANY, 1.7) + L("M-6 -280C2 -262 2 -250 -6 -236C2 -220 2 -206 -6 -192C2 -176 2 -162 -6 -148C2 -132 2 -118 -6 -104", "#7a4a3c", 1.8, .45)); });
  /* pult */
  s += P("M-218 -76H218V0C120 6 -120 6 -218 0Z", "#a98be0", 2.6);
  for (i = 0; i < 6; i++) { x = -181 + i * 72.4; s += P("M" + (x - 28) + " -62H" + (x + 28) + "V-14H" + (x - 28) + "Z", i % 2 ? "#c9b2f0" : "#b99ce8", 1.8, "#5b4488") + H(x, -38, 0, 1, i % 2 ? P(csillag(14), ARANY, 1.7) : P(E(0, 0, 14), KREM, 1.6) + P(E(0, 0, 9), KORALL, 1.3) + P(E(0, 0, 4), KREM, 1.1)); }
  s += T("M-218 -12C-120 -6 120 -6 218 -12V0C120 6 -120 6 -218 0Z", "#3b2a56", .18) + P("M-234 -92C-120 -88 120 -88 234 -92V-74C120 -69 -120 -69 -234 -74Z", "#f1c790", 2.5, "#6a4148") + F("M-226 -88C-120 -84 60 -84 180 -87", 2.4, .75);
  /* a pulton: nyíltartó */
  s += H(140, -90, 0, 1, H(-13, -20, -101, .62, nyil("s")) + H(2, -22, -88, .62, nyil("u")) + H(15, -19, -76, .62, nyil("s")) + P("M-26 -34C-10 -30 10 -30 26 -34L21 1C8 5 -8 5 -21 1Z", MENTA, 2.1) + P("M-28 -37C-10 -32 10 -32 28 -37L27 -28C10 -23 -10 -23 -27 -28Z", ARANY, 1.7) + F("M-18 -22L-15 -4", 2.4, .7));
  /* tető */
  if (db > 1) {
    var n = 9, X = function (i) { return -262 + 524 / n * i; }, Y = function (i) { return -292 + 14 * Math.sin(Math.PI * i / n); }, c;
    s += T("M-196 -286C-90 -262 90 -262 196 -286V-268C90 -236 -90 -236 -196 -268Z", "#3b2a56", .22);
    for (i = 0; i < n; i++) { c = i % 2 ? KREM : KORALL; s += '<path d="M' + R(X(i) * .62) + " -404Q" + R(X(i) * .74) + " -338 " + R(X(i)) + " " + R(Y(i)) + "L" + R(X(i + 1)) + " " + R(Y(i + 1)) + "Q" + R(X(i + 1) * .74) + " -338 " + R(X(i + 1) * .62) + ' -404Z" fill="' + G(c) + '" stroke="' + K(c) + '" stroke-width="1.8" stroke-linejoin="round"/>'; }
    s += T("M70 -404Q92 -338 120 -281L262 -292Q194 -338 162 -404Z", "#4a2f6c", .1) + F("M-150 -392C-170 -350 -196 -324 -226 -306", 4.4, .55);
    if (db > 2) for (i = 0; i < n; i++) { c = i % 2 ? KORALL : KREM; s += P("M" + R(X(i)) + " " + R(Y(i)) + "L" + R(X(i + 1)) + " " + R(Y(i + 1)) + "V" + R(Y(i + 1) + 13) + "Q" + R((X(i) + X(i + 1)) / 2) + " " + R(Y(i) + 50) + " " + R(X(i)) + " " + R(Y(i) + 13) + "Z", c, 1.9); }
    s += L("M" + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return R(X(i)) + " " + R(Y(i)); }).join("L"), ARANY, 5, 1) + P("M-170 -414C-60 -420 60 -420 170 -414V-400C60 -406 -60 -406 -170 -400Z", ARANY, 2);
    if (db > 3) s += H(-166, -410, 0, 1, zaszlo(LILA, .4)) + H(166, -410, 0, 1, zaszlo(MENTA, 1.2));
  } else {   /* az elején: egyszerű nyersvászon, foltozva */
    var v = "#f3e2c4";
    s += T("M-196 -286C-90 -262 90 -262 196 -286V-268C90 -236 -90 -236 -196 -268Z", "#3b2a56", .22);
    s += P("M-158 -398C-60 -388 60 -388 158 -398C176 -350 206 -316 250 -294C226 -272 204 -282 184 -274C160 -262 138 -276 112 -268C84 -258 60 -272 34 -266C8 -260 -14 -272 -42 -266C-70 -260 -96 -274 -122 -268C-148 -262 -168 -278 -192 -274C-214 -270 -232 -278 -250 -294C-206 -316 -176 -350 -158 -398Z", v, 2.6, "#7a5a52");
    s += T("M158 -398C176 -350 206 -316 250 -294C226 -272 204 -282 184 -274C160 -262 138 -276 112 -268C96 -262 82 -264 68 -267C120 -300 142 -350 130 -396Z", "#6a4f7c", .14) + F("M-146 -384C-162 -344 -186 -318 -218 -300", 4, .7) + L("M-96 -392C-104 -350 -116 -312 -128 -280M-10 -390C-12 -350 -14 -310 -18 -280M84 -392C92 -352 102 -314 112 -282", "#8a6a5c", 1.8, .4);
    s += H(-62, -336, -8, 1, P("M-20 -16C-8 -18 8 -18 20 -15C22 -4 22 6 19 16C6 18 -8 18 -20 15C-22 4 -22 -6 -20 -16Z", "#b9d6ee", 1.8) + L("M-24 -8H-15M-24 4H-15M15 -8H24M15 5H24M-8 -21V-12M6 -21V-12M-7 12V21M8 12V21", "#6a4f7c", 1.8, .8)) + P("M-166 -406C-60 -398 60 -398 166 -406V-394C60 -386 -60 -386 -166 -394Z", db ? ARANY : FA, 2);
    if (db) s += L("M-250 -294C-120 -280 120 -280 250 -294", ARANY, 7, 1);
  }
  /* cégér: érem a tetőn, mint a kastély ajtói fölött */
  s += H(0, -404, 0, 1, P(E(0, 0, 47), ARANY, 2.6) + P(E(0, 0, 38), "#fffaf0", 1.9, "#a07f3a") + H(0, 0, 0, .137, tabla({ kicsi: 1 })) + H(3, -2, -40, .5, nyil("u")) + F("M-36 -22C-30 -34 -20 -40 -8 -42", 3, .8));
  return s + (o.disz || "");
}

/* ═════════════ A KAPU BELÜLRŐL ═════════════ (0,0) = a küszöb közepe; ~230 × 300; átlátni rajta a Nagyfa térre */
function kapu() {
  var s = "", k;
  s += '<clipPath id="cb-kapuny"><path d="M-74 4V-150C-74 -214 74 -214 74 -150V4Z"/></clipPath><g clip-path="url(#cb-kapuny)"><path d="M-80 -220H80V10H-80Z" fill="' + lin("cb-kapueg", [[0, "#bfe0f7"], [.62, "#fdf3dc"], [.63, "#cdeab8"], [1, "#a5d696"]]) + '"/>' +
    H(8, -60, 0, .62, fa("#86c983", "#fbd0dd")) + H(-46, -66, 0, .22, P("M-60 0V-70H60V0Z", KREM, 5) + P("M-78 -66L0 -130L78 -66Z", KORALL, 5)) + T("M-20 10C-14 -24 -4 -44 6 -58H14C14 -40 24 -20 40 10Z", "#f3e2bd") + "</g>";
  for (k = -1; k < 2; k += 2) s += H(k * 88, 0, 0, 1, H(0, 2, 0, 1, arnyek(34, 8)) + P("M-13 0C-15 -8 -13 -14 -11 -18V-196H11V-18C13 -14 15 -8 13 0C5 3 -5 3 -13 0Z", FA, 2.3, null, "v") + P("M-16 -30H16V-20H-16ZM-16 -200H16V-188H-16Z", ARANY, 1.7) + L("M-10 -174C-2 -162 8 -158 11 -150M-10 -136C-2 -124 8 -120 11 -112M-10 -98C-2 -86 8 -82 11 -74M-10 -60C-2 -48 8 -44 11 -36", KORALL, 5, .85) + gomb(0, -210, 13, LILA));
  s += P("M-98 -190C-92 -262 92 -262 98 -190L78 -186C70 -234 -70 -234 -78 -186Z", FA, 2.4) + F("M-86 -200C-70 -244 40 -250 74 -214", 2.6, .55);
  s += H(0, -246, 0, 1, P(E(0, 0, 29), ARANY, 2.2) + P(E(0, 0, 22), KREM, 1.6) + P(csillag(16), KORALL, 1.7) + F("M-20 -14C-16 -21 -9 -25 -2 -26", 2, .8));
  return s;
}

/* ═════════════ A MINI LIGET LÁTKÉPE ═════════════ 1600 × 900 · o.ponyva: az 1. tárgy után · o.uni: az unikornis rajza (a játék rajzolója adja)
   A játékban képfájl (terv/celbadobo-export.py → kepek/celbadobo/): o.ki = a kép a széleken túl is folytatódik; a nyitott bódé külön, élő rajz. */
function liget(o) {
  var r = ligetReteg(o || {});
  return r.hatul + r.elo + r.kozep + H(516, 802, 0, .98, bode(o)) + (o.elol || "") + (o.uni ? H(866, 800, 0, 1, H(0, 2, 0, 1, arnyek(92, 13)) + H(0, 0, 0, -1.24, o.uni, 1.24)) : "") + r.eloter;
}
function ligetReteg(o) {
  var s = "", i, x, y, ki = o.ki, be = function (a, c) { return ki ? c : a; }, r = {};
  if (ki) s += '<rect x="-560" y="-160" width="2720" height="150" fill="#9cc9f0"/>';
  s += '<rect x="' + be(-20, -560) + '" y="-20" width="' + be(1640, 2720) + '" height="560" fill="' + lin("cb-eg", [[0, "#9cc9f0"], [.45, "#cfe6f8"], [.8, "#fdf0dc"], [1, "#fde6cf"]]) + '"/>';
  s += feny(250, 96, 330, .95, "cb-lukt") + P(E(250, 96, 46), rad("cb-nap", [[0, "#fffbe0"], [.6, "#ffedA0".toLowerCase()], [1, "#ffd766"]], 'cx=".4" cy=".35" r=".75"'), 2, "#f3c65a") + F("M222 78C228 66 240 59 252 58", 4, .8);
  s += H(1330, 96, 0, .92, felho(1, 3)) + H(640, 82, 0, .66, felho(1, 11)) + H(1010, 226, 0, .5, felho(1, 7)) + H(70, 250, 0, .5, felho(1, 16)) + (ki ? H(-250, 130, 0, .7, felho(1, 5)) + H(1850, 190, 0, .74, felho(1, 13)) + H(-470, 300, 0, .5, felho(1, 8)) : "");
  /* távoli hegyek */
  s += P("M860 420C930 330 990 262 1052 214C1066 204 1080 204 1092 216C1134 262 1164 300 1204 326C1260 262 1318 190 1376 142C1392 130 1408 130 1422 144C1488 220 1560 300 1640 346" + be("V460H860Z", "C1720 392 1790 404 1870 420V460H860Z"), lin("cb-hegy", [[0, "#d9cdf2"], [1, "#efe3f4"]]), 2, "#b7a6d8") +
    P("M1052 214C1066 204 1080 204 1092 216C1106 232 1120 248 1134 262C1118 268 1110 256 1098 264C1086 274 1076 254 1062 264C1050 272 1040 262 1022 246C1032 234 1042 222 1052 214Z", "#ffffff", 1.6, "#c5b8e2") + P("M1376 142C1392 130 1408 130 1422 144C1438 162 1452 178 1466 194C1446 202 1436 186 1420 198C1406 208 1394 186 1376 200C1362 210 1346 196 1330 186C1346 170 1362 154 1376 142Z", "#ffffff", 1.6, "#c5b8e2") + T("M1092 216C1134 262 1164 300 1204 326L1180 380C1140 330 1110 280 1078 208ZM1422 144C1488 220 1560 300 1640 346" + be("V400", "C1720 392 1790 404 1870 420") + "C1540 340 1460 250 1400 134Z", "#8d78bd", .16);
  /* dombok */
  s += P(be("M-30 420", "M-560 392C-420 350 -180 510 -30 420") + "C120 330 270 326 430 372C600 418 760 356 930 360C1120 364 1300 336 1640 398" + be("V560H-30Z", "C1760 420 1980 340 2160 392V560H-560Z"), lin("cb-d1", [[0, "#d5edbd"], [1, "#b5dea0"]]), 2, "#8fc088");
  s += '<g opacity=".78">'; for (i = 0; i < 17; i++) { x = 40 + i * 97 + vel(i) * 46; y = 402 + vel(i + 9) * 22 + (x > 380 && x < 700 ? 8 : -8); s += H(x, y, 0, R(.38 + vel(i + 3) * .22), i % 3 === 1 ? nyarfa(i % 2 ? "#8cc79a" : "#7dbd8c") : fa(["#a5d79a", "#94cf95", "#b3dea0"][i % 3])); }
  if (ki) [-520, -430, -330, -240, -150, -70, 1700, 1780, 1880, 1960, 2050, 2130].forEach(function (q, j) { s += H(q, 414 + vel(j + 40) * 20, 0, R(.42 + vel(j + 60) * .2), j % 3 === 1 ? nyarfa("#8cc79a") : fa(["#a5d79a", "#94cf95", "#b3dea0"][j % 3])); });
  s += "</g>" + (o.hatul || "") + P(be("M-30 492", "M-560 470C-420 440 -190 546 -30 492") + "C160 428 380 424 620 452C880 482 1160 420 1640 470" + be("V920H-30Z", "C1800 487 2000 440 2160 480V1080H-560Z"), lin("cb-d2", [[0, "#c6e8ab"], [.3, "#a9d994"], [1, "#84c67c"]]), 2, "#7ab077");
  s += T(be("M-30 560", "M-560 540C-400 520 -170 596 -30 560") + "C200 500 420 520 640 540C900 562 1200 500 1640 540" + be("V600", "C1800 555 2000 520 2160 550V600C2000 580 1800 614 1640 600") + "C1200 560 900 620 640 596C420 580 200 566 -30 622" + be("Z", "C-190 660 -400 600 -560 610Z"), "#ffffff", .13);
  /* a tér és az utak: egy összefüggő, homokszínű alak */
  var ut = be("M-30 742", "M-560 790C-400 804 -190 768 -30 742") + "C70 726 150 706 236 700C300 696 330 672 420 648C500 628 560 616 640 604C660 588 664 574 660 560L1000 560C1004 580 1020 592 1052 600C1120 606 1230 600 1300 590L1500 592C1470 620 1400 634 1330 652C1390 690 1450 716 1470 748C1480 792 1400 806 1300 800C1240 798 1180 800 1130 806C1040 836 1000 872 980 920" + be("H640", "C958 970 950 1020 944 1080H676C666 1020 642 970 640 920") + "C640 880 620 846 560 826C420 838 240 832 170 806C110 786 40 790 -30 800" + be("Z", "C-190 822 -400 866 -560 850Z");
  s += '<path d="' + ut + '" fill="#8fb26f" opacity=".55" transform="translate(0 7)"/>' + P(ut, lin("cb-ut", [[0, "#fbedcb"], [.5, "#f3dcb2"], [1, "#e3c193"]]), 2.4, "#b8946a");
  s += '<clipPath id="cb-utv"><path d="' + ut + '"/></clipPath><g clip-path="url(#cb-utv)">' + T(be("M-30 736", "M-560 784C-400 798 -190 762 -30 736") + "C70 720 150 700 236 694C300 690 330 666 420 642C500 622 560 610 640 598L660 552H1000C1004 574 1020 586 1052 594L1500 586V604C1300 606 1120 622 1040 614C1000 604 986 590 980 580H690C680 604 660 618 640 624C540 640 480 654 420 672C340 696 300 716 240 720C150 724 60 744 -30 762" + be("Z", "C-190 788 -400 824 -560 812Z"), "#ffffff", .3);
  for (i = 0; i < 330; i++) { x = vel(i * 3 + 200) * 1600; y = 566 + vel(i * 7 + 300) * 340; var k = .42 + (y - 560) / 400; s += '<path d="' + E(R(x), R(y), R(9 * k), R(3.8 * k)) + '" fill="' + ["#fff6df", "#e6cba0", "#f8e6c4", "#dcbf95"][i % 4] + '" stroke="#c7a57a" stroke-width="1" stroke-opacity=".5"/>'; }
  if (ki) for (i = 0; i < 90; i++) { x = i % 3 ? -550 + vel(i * 3 + 50) * 520 : 660 + vel(i * 3 + 50) * 300; y = i % 3 ? 760 + vel(i * 7 + 90) * 100 : 905 + vel(i * 7 + 90) * 160; s += '<path d="' + E(R(x), R(y), 9, 3.8) + '" fill="' + ["#fff6df", "#e6cba0", "#f8e6c4", "#dcbf95"][i % 4] + '" stroke="#c7a57a" stroke-width="1" stroke-opacity=".5"/>'; }
  s += feny(820, 700, 330, .55, "", 110) + "</g>";
  /* hátsó sor */
  s += H(1500, 566, 0, 1.12, fa("#8fd08c", "#fbd0dd")) + H(1392, 560, 0, .8, nyarfa()) + H(30, 566, 0, 1.2, fa("#97d392")) + H(300, 530, 0, .82, nyarfa("#8cc79a")) + H(352, 536, 0, .62, nyarfa());
  if (ki) s += H(-110, 590, 0, 1.05, fa("#8fd08c", "#fbd0dd")) + H(-215, 574, 0, .84, nyarfa()) + H(-330, 600, 0, 1.24, fa("#97d392")) + H(-470, 584, 0, 1, fa("#a5d79a")) + H(1660, 596, 0, 1.2, fa("#97d392")) + H(1768, 574, 0, .86, nyarfa("#8cc79a")) + H(1890, 604, 0, 1.26, fa("#8fd08c", "#fbd0dd")) + H(2040, 584, 0, 1.04, fa("#a5d79a")) + H(2130, 570, 0, .8, nyarfa()) + H(-400, 690, 0, .9, bokor()) + H(-90, 700, 0, .8, bokor("#93cf8e")) + H(1730, 716, 0, 1, bokor()) + H(1980, 740, 0, 1.1, bokor("#93cf8e"));
  s += [[22, 640], [262, 640], [1130, 652], [1008, 860], [1478, 706], [1560, 690], [1500, 812], [596, 852], [40, 826]].map(function (q, j) {   /* virágcsokrok az út szélén */
    var t = "", n; for (n = 0; n < 5; n++) t += H((n - 2) * 15 + vel(j * 9 + n) * 8, vel(j + n * 5) * 10, 0, .7, n % 2 ? fu("#8ccb84") : virags(["#f6a5c0", "#ffd76e", "#c9a8e6", "#ffffff"][(j + n) % 4], 22)); return H(q[0], q[1], 0, 1, t); }).join("");
  r.hatul = s; r.elo = H(1140, 186, 0, .92, M("cb-lebeg", ballon())) + H(884, 600, 0, .95, korhinta()); s = "";
  s += H(1120, 588, 0, .6, bokor());
  s += H(1424, 640, 0, .8, sator("#7fb7d8", KREM, 2));
  s += H(122, 738, 0, .92, kapu());
  s += fuzer(204, 548, 372, 418, 24, 6);
  s += H(1216, 796, 0, 1.06, sator("#7ccaaa", KREM, .6));
  /* a főszereplő: a nyitott bódé */
  r.kozep = s + feny(516, 560, 430, .8, "cb-lukt", 330); s = "";
  /* előtér: fű, virág, lepke */
  s += P(be("M-30 920V846", "M-560 1080V862C-420 834 -150 880 -30 846") + "C60 822 130 846 210 862C330 882 420 858 520 876C580 886 620 900 650 920" + be("Z", "C672 962 684 1020 690 1080Z"), lin("cb-elo", [[0, "#9bd68c"], [1, "#5fae6c"]]), 2.2, "#5b9a62") + P(be("M970 920", "M930 1080C934 1020 948 962 970 920") + "C1010 890 1080 872 1160 878C1290 886 1380 850 1480 838C1540 832 1590 838 1640 850" + be("V920Z", "C1780 884 2000 830 2160 856V1080Z"), "url(#cb-elo)", 2.2, "#5b9a62");
  s += H(40, 862, 0, 1.15, bokor("#74bd7c")) + H(1556, 862, 0, 1.25, bokor("#74bd7c"));
  var V = ["#f6a5c0", "#ffd76e", "#c9a8e6", "#ffffff", "#ee8296", "#86b4ea"];
  for (i = 0; i < 34; i++) { x = i % 2 ? 100 + vel(i) * 500 : 1010 + vel(i) * 500; y = (i % 2 ? 884 : 882) + vel(i + 50) * 18 - (i % 2 ? 0 : Math.max(0, (x - 1200) * .07)); s += i % 3 ? H(x, y, 0, R(.8 + vel(i + 7) * .4), virags(V[i % 6], 20 + vel(i + 5) * 14)) : H(x, y, 0, 1, fu()); }
  if (ki) for (i = 0; i < 70; i++) { x = -550 + vel(i * 3 + 7) * 2700; y = 900 + vel(i * 5 + 3) * 150; if (x > 600 && x < 1010) continue; s += i % 3 ? H(x, y, 0, R(.9 + vel(i + 7) * .5), virags(V[i % 6], 20 + vel(i + 5) * 14)) : H(x, y, 0, 1.2, fu()); }
  s += [[640, 420, 0], [1010, 480, 2], [390, 470, 1], [1240, 560, 3], [850, 640, 1.6]].map(function (q) { return csill(q[0], q[1], 9, q[2]); }).join("");
  s += H(770, 560, 0, .9, M("cb-repul", lepke("#f6a5c0"))) + H(1010, 700, 0, .85, M("cb-repul", lepke("#a98be0"), "animation-delay:-4s"));
  r.eloter = s; return r;
}
/* ═════════════ A DOBÁS KÉPE ═════════════ a tábla közelről, a bódé deszkafalán. Két elrendezés: laptop 1600 × 900, telefon 390 × 760.
   A változó részek üres csoportok (azonosító-végek: -hiv, -gy, -cim, -nyil, -szamok, -ugro, -pala, -uz), a lap (később a pálya) tölti ki őket. */
function deszka(x, y, w, h, n, c) {   /* álló deszkafal, erezettel */
  var s = "", i, d = w / n, X; for (i = 0; i < n; i++) { X = x + d * i; s += '<rect x="' + R(X) + '" y="' + y + '" width="' + R(d + .6) + '" height="' + h + '" fill="' + (i % 3 === 1 ? mix(c, "#ffffff", .1) : i % 3 === 2 ? mix(c, "#b9784a", .07) : c) + '"/>' + L("M" + R(X) + " " + y + "V" + (y + h), "#a87350", 2, .5) + F("M" + R(X + 3) + " " + y + "V" + (y + h), 1.5, .38);
    for (var k = 0; k < 2; k++) { var ex = X + d * (.3 + .4 * vel(i * 5 + k)), ey = y + h * (.12 + .7 * vel(i * 7 + k * 3)), v = 26 + 40 * vel(i + k); s += L("M" + R(ex) + " " + R(ey) + "C" + R(ex + 9) + " " + R(ey + v * .3) + " " + R(ex + 9) + " " + R(ey + v * .7) + " " + R(ex) + " " + R(ey + v) + "M" + R(ex + 12) + " " + R(ey + v * .2) + "C" + R(ex + 19) + " " + R(ey + v * .4) + " " + R(ex + 19) + " " + R(ey + v * .6) + " " + R(ex + 12) + " " + R(ey + v * .8), "#a87350", 1.6, .15); } }
  return s;
}
function pala(w, h) {   /* krétatábla fakeretben; (0,0) = bal felső sarok */
  var f = function (x, y, a, b, r) { return "M" + (x + r) + " " + y + "H" + (x + a - r) + "Q" + (x + a) + " " + y + " " + (x + a) + " " + (y + r) + "V" + (y + b - r) + "Q" + (x + a) + " " + (y + b) + " " + (x + a - r) + " " + (y + b) + "H" + (x + r) + "Q" + x + " " + (y + b) + " " + x + " " + (y + b - r) + "V" + (y + r) + "Q" + x + " " + y + " " + (x + r) + " " + y + "Z"; };
  return '<path d="' + f(5, 9, w, h, 16) + '" fill="#4a2f4c" opacity=".2"/>' + P(f(0, 0, w, h, 16), FA, 2.8) + F("M16 7H" + (w - 60), 2.6, .55) + '<path d="' + f(13, 13, w - 26, h - 26, 9) + '" fill="' + lin("cb-pala", [[0, "#4d6a68"], [1, "#354c4f"]]) + '" stroke="#54324a" stroke-width="2.4"/>' +
    T("M" + w * .16 + " " + h * .74 + "C" + w * .34 + " " + h * .58 + " " + w * .6 + " " + h * .86 + " " + w * .84 + " " + h * .66 + "C" + w * .7 + " " + h * .9 + " " + w * .34 + " " + h * .86 + " " + w * .16 + " " + h * .74 + "Z", "#ffffff", .05) + [[9, 9], [w - 9, 9], [9, h - 9], [w - 9, h - 9]].map(function (q) { return gomb(q[0], q[1], 3.6); }).join("");
}
function szalag(x, y, w, h, m) {   /* felirat-szalag; (x, y) = közepe; h: a fél magassága */
  var a = w / 2, v = m ? 14 : 34;
  return H(x, y, 0, 1, P("M" + (-a + 14) + " " + (-h + 12) + "L" + (-a - v) + " " + (-h + 14) + "L" + (-a - v + 15) + " 8L" + (-a - v) + " " + (h + 8) + "L" + (-a + 24) + " " + (h + 4) + "ZM" + (a - 14) + " " + (-h + 12) + "L" + (a + v) + " " + (-h + 14) + "L" + (a + v - 15) + " 8L" + (a + v) + " " + (h + 8) + "L" + (a - 24) + " " + (h + 4) + "Z", "#d9718c", 2.2) + P("M" + -a + " " + (-h + 3) + "C" + -a * .4 + " " + (-h - 3) + " " + a * .4 + " " + (-h - 3) + " " + a + " " + (-h + 3) + "V" + (h - 3) + "C" + a * .4 + " " + (h - 9) + " " + -a * .4 + " " + (h - 9) + " " + -a + " " + (h - 3) + "Z", "#fff6e2", 2.4, "#8a4a62"));
}
function hordo() {   /* a kissárkány dobogója: festett láda */
  return H(0, 4, 0, 1, arnyek(98, 14)) + P("M-78 -74H78V0C30 6 -30 6 -78 0Z", MENTA, 2.6) + P("M-66 -62H66V-12H-66Z", mix(MENTA, "#ffffff", .3), 1.8, "#2f6b5c") + H(0, -37, 0, 1, P(csillag(20), ARANY, 1.9)) + T("M-78 -10C-30 -4 30 -4 78 -10V0C30 6 -30 6 -78 0Z", "#2a1f3c", .16) + P("M-86 -86C-30 -82 30 -82 86 -86V-72C30 -68 -30 -68 -86 -72Z", "#f1c790", 2.4, "#6a4148") + F("M-78 -82C-30 -78 20 -78 60 -80", 2, .75);
}
var DOB = { laptop: { w: 1600, h: 900, t: [800, 366, 1.33], sark: [300, 768, 2.05], uni: [1372, 862, 2.3] }, telefon: { w: 390, h: 760, t: [195, 300, .77], sark: [90, 708, 1], uni: [300, 744, 1.06] } };
function dobasHat(nez, ki) {   /* a mozdulatlan rész: ebből a játékban egyszer kép készül. ki: [x, y, szél., mag.] — a játékban a kép a látható részen túl is folytatódik */
  var N = DOB[nez], t = nez === "telefon", s = "", i, W = N.w, F0 = t ? 590 : 752, X0 = ki ? ki[0] : 0, Y0 = ki ? ki[1] : 0, X1 = ki ? ki[0] + ki[2] : W, Y1 = ki ? ki[1] + ki[3] : N.h, dw = t ? 65 : 1364 / 15;
  if (t) s += '<rect x="' + X0 + '" y="' + Y0 + '" width="' + (X1 - X0) + '" height="' + (F0 - Y0) + '" fill="' + lin("cb-fal", [[0, "#ffe9c6"], [.6, "#fbdcb0"], [1, "#edc393"]]) + '"/><g opacity=".62">' + deszka(X0, Y0, X1 - X0, F0 - Y0, Math.round((X1 - X0) / dw), "#fae0b8") + "</g>";
  else {   /* oldalt kilátni a ligetre */
    s += '<rect x="' + X0 + '" y="' + Y0 + '" width="' + (X1 - X0) + '" height="' + (780 - Y0) + '" fill="' + lin("cb-eg2", [[0, "#a9d2f3"], [.62, "#fdf0dc"], [.63, "#cdeab5"], [1, "#9dd38d"]], 'gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="780"') + '"/>' +
      (ki ? [[-120, 1.5, 0], [-300, 1.9, 1], [-500, 1.6, 2], [-660, 1.8, 0], [1730, 1.8, 1], [1900, 1.5, 2], [2090, 1.9, 0], [2260, 1.6, 1]].map(function (q) { return H(q[0], 742, 0, q[1], fa(["#97d392", "#8fd08c", "#a5d79a"][q[2]], q[2] === 1 ? "#fbd0dd" : undefined)) + H(q[0] + 86, 756, 0, .8, bokor()); }).join("") + [[-190, 90, .6], [-470, 190, .8], [1760, 60, .6], [2060, 190, .8]].map(function (q) { return H(q[0], q[1], 0, q[2], felho(1, 6)); }).join("") : "") + H(58, 742, 0, 1.75, fa("#8fd08c", "#fbd0dd")) + H(1552, 742, 0, 1.6, fa("#97d392")) + H(52, 170, 0, .42, felho(1, 4)) + H(1560, 120, 0, .42, felho(1, 9)) + H(120, 756, 0, .9, bokor()) + H(1490, 756, 0, .9, bokor()) +
      fuzer(-10, 120, 118, 70, 20, 4) + fuzer(1482, 70, 1610, 124, 20, 4);
    s += '<rect x="118" y="' + Y0 + '" width="1364" height="' + (F0 - Y0) + '" fill="' + lin("cb-fal", [[0, "#ffe9c6"], [.6, "#fbdcb0"], [1, "#edc393"]]) + '"/><g opacity=".62">' + deszka(118, Y0, 1364, F0 - Y0, 15, "#fae0b8") + "</g>";
  }
  s += feny(N.t[0], N.t[1], t ? 250 : 560, 1, "cb-lukt", t ? 270 : 430);
  s += '<rect ' + (t ? 'x="' + X0 + '" y="' + Y0 + '" width="' + (X1 - X0) + '" height="60"' : 'x="118" y="' + Y0 + '" width="1364" height="96"') + ' fill="' + lin("cb-felso", [[0, "#7a4a5c", .42], [1, "#7a4a5c", 0]]) + '"/>';
  /* padló */
  s += '<rect x="' + X0 + '" y="' + F0 + '" width="' + (X1 - X0) + '" height="' + (Y1 - F0) + '" fill="' + lin("cb-padlo", [[0, "#c98f63"], [.25, "#e0ae7c"], [1, "#c9906a"]]) + '"/>';
  for (i = ki ? -26 : -9; i <= (ki ? 26 : 9); i++) s += L("M" + R(W / 2 + i * W * .075) + " " + F0 + "L" + R(W / 2 + i * W * (.075 + .06 * (Y1 - F0) / (N.h - F0))) + " " + Y1, "#8a5a4c", t ? 1.3 : 2, .45);
  s += P("M" + (X0 - 6) + " " + (F0 - (t ? 9 : 16)) + "H" + (X1 + 6) + "V" + (F0 + (t ? 3 : 6)) + "H" + (X0 - 6) + "Z", FA, t ? 1.6 : 2.6) + F("M" + X0 + " " + (F0 - (t ? 6 : 11)) + "H" + X1, t ? 1.4 : 2.2, .5);
  if (!t) {
    [118, 1482].forEach(function (x) { s += P("M" + (x - 22) + " " + (Y0 - 8) + "H" + (x + 22) + "V" + (F0 + 12) + "H" + (x - 22) + "Z", FA, 2.8, null, "v") + P("M" + (x - 29) + " " + (F0 - 54) + "H" + (x + 29) + "V" + (F0 + 16) + "C" + (x + 10) + " " + (F0 + 20) + " " + (x - 10) + " " + (F0 + 20) + " " + (x - 29) + " " + (F0 + 16) + "Z", mix(FA, "#ffffff", .1), 2.6) + P("M" + (x - 26) + " " + (F0 - 68) + "H" + (x + 26) + "V" + (F0 - 54) + "H" + (x - 26) + "Z", ARANY, 2); var d = "M" + (x - 9) + " 30", j; for (j = 0; j < 5; j++) d += "C" + (x + 6) + " " + (56 + j * 124) + " " + (x + 6) + " " + (76 + j * 124) + " " + (x - 9) + " " + (92 + j * 124) + "C" + (x + 6) + " " + (108 + j * 124) + " " + (x + 6) + " " + (132 + j * 124) + " " + (x - 9) + " " + (154 + j * 124); s += L(d, "#7a4a3c", 2.4, .42); });
  }
  /* kötél + tábla */
  var tx = N.t[0], ty = N.t[1], m = N.t[2], top = ty - 236 * m;
  if (!t) s += L("M" + (tx - 88) + " " + (Y0 - 6) + "L" + (tx - 70) + " " + R(top + 26) + "M" + (tx + 88) + " " + (Y0 - 6) + "L" + (tx + 70) + " " + R(top + 26), "#54324a", 9, 1) + L("M" + (tx - 88) + " " + (Y0 - 6) + "L" + (tx - 70) + " " + R(top + 26) + "M" + (tx + 88) + " " + (Y0 - 6) + "L" + (tx + 70) + " " + R(top + 26), "#e6c78e", 5, 1);
  s += H(tx, ty, 0, m, '<circle cx="9" cy="17" r="' + (TR.keret + 2) + '" fill="#4a2f4c" opacity=".22"/>' + tabla());
  if (t) s += H(12, 10, 0, 1, pala(366, 84)); else s += L("M1214 " + (Y0 - 4) + "L1248 114M1380 " + (Y0 - 4) + "L1346 114", "#54324a", 5.5, 1) + L("M1214 " + (Y0 - 4) + "L1248 114M1380 " + (Y0 - 4) + "L1346 114", "#e6c78e", 2.8, 1) + H(1148, 112, 0, 1, pala(298, 290));   /* a krétatábla a jobb oldalon, minden adattal (a producer, 2027-01-01) */
  if (!t) s += H(N.sark[0], N.sark[1] + 82, 0, 1, hordo()); else s += H(N.sark[0], N.sark[1] + 36, 0, .44, hordo());
  s += H(N.uni[0], N.uni[1] + 2, 0, 1, arnyek(74 * N.uni[2], 9 * N.uni[2]));
  return s;
}
/* az élő réteg: üres csoportok, a pálya tölti ki őket. o.lec: kell-e a nyíltartó léc (egynyilas lépcsőn nem) · o.uni, o.sark: a két figura rajza */
function dobasElo(nez, id, o) {
  var N = DOB[nez], t = nez === "telefon", g = function (n, b) { return '<g id="' + id + "-" + n + '">' + (b || "") + "</g>"; }, s = "";
  s += H(t ? 12 : 1148, t ? 10 : 112, 0, 1, g("pala")) + H(N.t[0], N.t[1], 0, N.t[2], g("hiv") + g("gy") + g("nyil") + szamok(27) + g("cim") + g("ugro") + g("kopp"));
  /* nyíltartó léc: ennyi nyila van MÉG a gyereknek (a soron lévő a szarvánál lebeg) */
  if (o.lec && !t) s += g("lec", L("M227 -420V-50L249 68M383 -420V-50L361 68", "#54324a", 5.5, 1) + L("M227 -420V-50L249 68M383 -420V-50L361 68", "#e6c78e", 2.8, 1) + H(305, 68, 0, 1, '<path d="M-82 8H92V46H-82Z" fill="#4a2f4c" opacity=".18"/>' + P("M-88 0C-30 -4 30 -4 88 0V34C30 38 -30 38 -88 34Z", FA, 2.6) + F("M-80 6C-30 3 30 3 60 5", 2.2, .55) + gomb(-74, 17, 5) + gomb(74, 17, 5) + g("tarto")));
  else if (o.lec) s += g("lec", H(349, 97, 0, .46, L("M-34 -12V6M34 -12V6", "#54324a", 6, 1) + P("M-56 0C-20 -4 20 -4 56 0V34C20 38 -20 38 -56 34Z", FA, 3.4) + F("M-48 7C-20 4 20 4 36 6", 3, .55) + g("tarto")));   /* telefonon a jobb felső sarokban, a kerek tábla mellett */
  s += g("sark", o.sark ? H(N.sark[0], N.sark[1], 0, N.sark[2], o.sark) : "") + g("uni", o.uni ? H(N.uni[0], N.uni[1], 0, 1, H(0, 0, 0, -N.uni[2], o.uni, N.uni[2])) : "") + g("ered") + g("leb") + g("repul");   /* ered: a dobás eredménye, a tábla jobb oldalán */
  return s + g("szalag", t ? szalag(195, 529, 334, 30, 1) : szalag(800, 828, 720, 39)) + H(t ? 195 : 800, t ? 527 : 825, 0, 1, g("uz")) + g("gomb");
}
/* a tervlapoknak egyben */
function dobas(nez, id, o) { o.lec = true; return dobasHat(nez) + dobasElo(nez, id, o); }
function lepke(c) { var f = P("M0 0C6 -18 26 -20 24 -6C23 2 12 4 0 0ZM0 0C12 0 20 6 16 13C11 19 2 12 0 0Z", c, 1.6) + T(E(16, -9, 3.4, 3), "#fff4c4", .95); return M("cb-szarny", f) + M("cb-szarny", '<g transform="scale(-1 1)">' + f + "</g>") + P("M-1.6 -8C-1 -11 1 -11 1.6 -8L1.4 9C.6 11 -.6 11 -1.4 9Z", "#6a4f7c", 1) + L("M-1 -10C-2 -15 -5 -17 -7 -17M1 -10C2 -15 5 -17 7 -17", "#4a3a5c", 1.2, 1); }

return { defs: function () { var k, s = ""; for (k in GR) s += GR[k]; return s; }, G: G, K: K, P: P, L: L, F: F, T: T, E: E, H: H, M: M, R: R, mix: mix, lin: lin, rad: rad, vel: vel, csill: csill, csillag: csillag, tincs: tincs, gomb: gomb, arnyek: arnyek, feny: feny,
  felho: felho, fa: fa, nyarfa: nyarfa, bokor: bokor, virag: virag, virags: virags, fu: fu, lampion: lampion, fuzer: fuzer, zaszlo: zaszlo, ballon: ballon, paripa: paripa, korhinta: korhinta, lakat: lakat, sator: sator,
  SOR: SOR, TR: TR, TSZ: TSZ, GYURU: GYURU, pont: pont, cikk: cikk, hova: hova, mezoD: mezoD, tabla: tabla, szamok: szamok, nyil: nyil, bode: bode, kapu: kapu, liget: liget, ligetReteg: ligetReteg, lepke: lepke, dobas: dobas, dobasHat: dobasHat, dobasElo: dobasElo, szalag: szalag, sajat: function (s, e) { return s.replace(/id="cb/g, 'id="' + e + "cb").replace(/url\(#cb/g, "url(#" + e + "cb"); }, DOB: DOB, pala: pala, hordo: hordo, deszka: deszka,
  SZIN: { ARANY: ARANY, FA: FA, KREM: KREM, KORALL: KORALL, MENTA: MENTA, LILA: LILA, KEK: KEK } };
})();
