/* ═══ 🐉 KISSÁRKÁNY VARÁZSALAKBAN — PROTOTÍPUS, 2. változat (rajzterv, 2026-12-28; a kódkörben kerül a src/-be) ═══
   A gyerek kérése: „legyen olyan, mint a mostani smaragd, csak szebb”, kölyökszerűbben; a farka vége szív marad.
   Alap: a mostani kölyök (leny.js LENY_RAJZ.fioka) testtartása és arányai: kerek nagy fej, kis pocak, két láb, kar.
   Stílus: a fantasy unikornis (src/fantasy.js): fekete, egybefüggő körvonal, felül fény, alul árnyék, nagy színes szem.
   Keret: 300 × 240, talaj y = 230, közép x = 150. A játékban scale(.5) translate(-150 -230) → a régi egység. A fej, a
   nyak, a hát, a láb és a farok horgonypontja a régi helyén van (LENY_HORGONY.oldal), ezért a régi ruhák is ráillenek.
   Ízületek (a régi osztálynevek): sz-farok, sz-lab, sz-test, sz-kar, sz-szarny, sz-fej, sz-szem. */
var SV_K = "#222";
/* a hat alapszín: b test · s árnyék · v fény · has, csik · h1, h2 szárnyhártya (tő, szél) · t, t2 tüskék · sz1, sz2 szarv · szem */
var SV_SZIN = {
  smaragd: { nev: "Smaragd",     b: "#94dfb9", s: "#52b189", v: "#d3f7e4", has: "#fff3cf", csik: "#e2bd72", h1: "#ffd0e2", h2: "#f58fb8", t: "#f79ac0", t2: "#ffd9e8", sz1: "#fff6d6", sz2: "#f1bf55", szem: "#2f9d6e" },
  kvarc:   { nev: "Rózsakvarc",  b: "#ffb3cf", s: "#e07ba6", v: "#ffe4ee", has: "#fff4e2", csik: "#ecc08a", h1: "#e3d6ff", h2: "#b08cec", t: "#b793f0", t2: "#e8dcff", sz1: "#fffaf0", sz2: "#f3c873", szem: "#b0459a" },
  opal:    { nev: "Tűzopál",     b: "#ff9d6b", s: "#d9613a", v: "#ffd9b8", has: "#fff0bf", csik: "#efb350", h1: "#ffe07a", h2: "#ff7a4a", t: "#ffc23d", t2: "#fff0b0", sz1: "#fff3d0", sz2: "#c9784a", szem: "#c9471f" },
  zafir:   { nev: "Zafír",       b: "#7fbdf5", s: "#4483cc", v: "#cfe8ff", has: "#fdf6dc", csik: "#dcc27c", h1: "#c9fbf4", h2: "#4fcfca", t: "#5fd6d0", t2: "#d6fbf7", sz1: "#ffffff", sz2: "#b9c9e6", szem: "#1f66b8" },
  ametiszt:{ nev: "Ametiszt",    b: "#c3a2f0", s: "#8d66cc", v: "#eadcff", has: "#fff0d6", csik: "#e3bb80", h1: "#cdeaff", h2: "#7db8f2", t: "#8cc4f6", t2: "#dcf0ff", sz1: "#fff6d6", sz2: "#f1bf55", szem: "#6f3fc0" },
  onix:    { nev: "Ónix",        b: "#56608f", s: "#333b66", v: "#98a4d6", has: "#dfe4f7", csik: "#a3add6", h1: "#b9a4ff", h2: "#5f49c4", t: "#8f7bf0", t2: "#d3c9ff", sz1: "#ffffff", sz2: "#aab6d8", szem: "#f2b632" }
};
var SV_SOR = ["smaragd", "kvarc", "opal", "zafir", "ametiszt", "onix"];
var _svId = 0;
function svN(n) { return +(+n).toFixed(1); }

/* ── rajz-segédek ── */
function svBez(P, t) { var u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; return [a * P[0][0] + b * P[1][0] + c * P[2][0] + d * P[3][0], a * P[0][1] + b * P[1][1] + c * P[2][1] + d * P[3][1]]; }
/* elvékonyodó, kitöltött végtag egy köbös ív mentén; ki = kitevő (1 = egyenletes, < 1 = sokáig vastag) */
function svCso(P, w0, w1, ki, n) {
  n = n || 30; ki = ki || 1; var pts = [];
  for (var i = 0; i <= n; i++) {
    var t = i / n, a = svBez(P, Math.max(0, t - .01)), b = svBez(P, Math.min(1, t + .01)), q = svBez(P, t), dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
    pts.push({ x: q[0], y: q[1], tx: dx / L, ty: dy / L, nx: -dy / L, ny: dx / L, w: (w1 + (w0 - w1) * Math.pow(1 - t, ki)) / 2 });
  }
  var A = pts.map(function (q) { return svN(q.x + q.nx * q.w) + " " + svN(q.y + q.ny * q.w); });
  var B = pts.map(function (q) { return svN(q.x - q.nx * q.w) + " " + svN(q.y - q.ny * q.w); });
  var q0 = pts[0], kr = svN(q0.w);
  return { d: "M" + A.join("L") + "L" + B.slice().reverse().join("L") + "Z",
    kerek: "M" + A.join("L") + "L" + B.slice().reverse().join("L") + "A" + kr + " " + kr + " 0 0 0 " + A[0] + "Z", nyitott: "M" + A.join("L") + "M" + B.join("L"), pts: pts };
}
/* láng-ívű tüske: a tőtől hátrafelé hajló, kihegyezett levél + egy világos szál (az unikornis tincsének kistestvére) */
function svTuske(x, y, fok, h, w, p) {
  return '<g transform="translate(' + svN(x) + " " + svN(y) + ") rotate(" + svN(fok) + ')">' +
    '<path d="M' + svN(-w / 2) + " 4C" + svN(-w * .62) + " " + svN(-h * .38) + " " + svN(-w * .5) + " " + svN(-h * .72) + " " + svN(-w * .72) + " " + svN(-h) + "C" + svN(w * .02) + " " + svN(-h * .82) + " " + svN(w * .5) + " " + svN(-h * .42) + " " + svN(w / 2) + ' 4Z" fill="' + p.t + '" stroke="' + SV_K + '" stroke-width="2.8"/>' +
    '<path d="M' + svN(-w * .02) + " 1C" + svN(-w * .08) + " " + svN(-h * .35) + " " + svN(-w * .2) + " " + svN(-h * .6) + " " + svN(-w * .46) + " " + svN(-h * .82) + '" fill="none" stroke="' + p.t2 + '" stroke-width="2.4" opacity=".95"/></g>';
}
function svCsill(x, y, r, c) { return csillagSVG(x, y, r, c); }

/* ── a test részei ── */
var SV_TEST = "M109 186 C103 158 118 134 146 130 C178 127 200 146 201.5 176 C202 198 198 212 186 220 C166 226 134 226 120 218 C112 210 110.6 198 109 186 Z";
var SV_TEST_V = "M110 193 C109.4 190 109.2 188 109 186 C103 158 118 134 146 130 C178 127 200 146 201.5 176 C201.8 183 201.4 189 200.4 194 M148 224.4 C154 225 160 224.8 165 224";
var SV_FEJ = "M140 110 C139 73 168 56 197 60 C222 63 236 80 239 101 C255 105 261 127 247 142 C235 155 207 157 188 157 C160 156 141 139 140 110 Z";

/* rövid, puha láb: a közelinek kerek combja van. A talp a régi láb helyén (cx = 132 és 176) */
function svLab(cx, comb, p, g) {
  var d, v, o = '<g class="sz-lab">';
  if (comb) {
    d = "M" + (cx - 21) + " 190 C" + (cx - 22) + " 202 " + (cx - 18) + " 211 " + (cx - 12) + " 214.6 C" + (cx - 16) + " 220 " + (cx - 16) + " 229.6 " + (cx - 9) + " 229.6 L" + (cx + 14) + " 229.6 C" + (cx + 22) + " 229.6 " + (cx + 22) + " 219 " + (cx + 14) + " 214.6 C" + (cx + 23) + " 208 " + (cx + 26) + " 196 " + (cx + 20) + " 185 C" + (cx + 11) + " 172 " + (cx - 16) + " 173 " + (cx - 21) + " 190 Z";
    v = "M" + (cx - 21) + " 196 C" + (cx - 20.6) + " 204 " + (cx - 17) + " 211 " + (cx - 12) + " 214.6 C" + (cx - 16) + " 220 " + (cx - 16) + " 229.6 " + (cx - 9) + " 229.6 L" + (cx + 14) + " 229.6 C" + (cx + 22) + " 229.6 " + (cx + 22) + " 219 " + (cx + 14) + " 214.6 C" + (cx + 21) + " 209 " + (cx + 24.4) + " 201 " + (cx + 23) + " 193";
  } else {
    d = "M" + (cx - 13) + " 206 C" + (cx - 12.6) + " 210 " + (cx - 12) + " 212.6 " + (cx - 11) + " 214.6 C" + (cx - 15) + " 220 " + (cx - 15) + " 229.6 " + (cx - 8) + " 229.6 L" + (cx + 14) + " 229.6 C" + (cx + 22) + " 229.6 " + (cx + 22) + " 219 " + (cx + 14) + " 214.6 C" + (cx + 20) + " 208 " + (cx + 24) + " 200 " + (cx + 24.4) + " 190 C" + (cx + 12) + " 188 " + (cx - 10) + " 192 " + (cx - 13) + " 206 Z";
    v = "M" + (cx - 13) + " 206 C" + (cx - 12.6) + " 210 " + (cx - 12) + " 212.6 " + (cx - 11) + " 214.6 C" + (cx - 15) + " 220 " + (cx - 15) + " 229.6 " + (cx - 8) + " 229.6 L" + (cx + 14) + " 229.6 C" + (cx + 22) + " 229.6 " + (cx + 22) + " 219 " + (cx + 14) + " 214.6 C" + (cx + 20) + " 208 " + (cx + 23.6) + " 201 " + (cx + 24.4) + " 192";
  }
  o += '<path d="' + d + '" fill="' + p.b + '"/><path d="' + d + '" fill="url(#' + g + 'feny)"/>';
  if (comb) o += '<ellipse cx="' + (cx - 1) + '" cy="190" rx="13" ry="9" fill="' + p.v + '" opacity=".75" filter="url(#' + g + 'lagy)"/>';
  o += '<path d="' + v + '" fill="none" stroke="' + SV_K + '" stroke-width="3.6"/>';
  if (comb) o += '<path d="M' + (cx + 22.6) + " 191 C" + (cx + 19) + " 180 " + (cx + 8) + " 175.6 " + (cx - 3) + " 177 C" + (cx - 12) + " 178.4 " + (cx - 18) + " 184 " + (cx - 20.4) + ' 191" fill="none" stroke="' + SV_K + '" stroke-width="2.6" opacity=".3"/>';
  else o += '<path d="M' + (cx - 12.6) + " 203 C" + (cx - 9) + " 194 " + (cx + 6) + " 190 " + (cx + 21) + ' 191" fill="none" stroke="' + SV_K + '" stroke-width="2.4" opacity=".26"/>';
  o += '<path d="M' + (cx + 2.4) + " 228 C" + (cx + 1) + " 224.6 " + (cx + 1.6) + " 221.6 " + (cx + 3.4) + " 220 M" + (cx + 10) + " 228 C" + (cx + 9.2) + " 224.6 " + (cx + 9.6) + " 222 " + (cx + 11) + ' 220.6" fill="none" stroke="' + SV_K + '" stroke-width="2.1" opacity=".7"/>';
  o += [-4, 4, 12].map(function (k) { return '<path d="M' + (cx + k) + " 227 Q" + (cx + k + 5.8) + " 226.4 " + (cx + k + 6.8) + " 231 Q" + (cx + k + 2.4) + " 232 " + (cx + k) + ' 230.4 Z" fill="' + p.sz1 + '" stroke="' + SV_K + '" stroke-width="1.6"/>'; }).join("");
  return o + "</g>";
}
/* pufók kar kis mancsujjakkal; a közeli a vállból nő ki (fent nincs vonal) */
function svKar(P, w0, w1, p, g, tavol) {
  var c = svCso(P, w0, w1, 1, 20), v = c.pts[20], r = w1 * .66, i0 = 0, o = '<g class="sz-kar">';
  function el(j) { return "M" + c.pts.slice(i0).map(function (q) { return svN(q.x + j * q.nx * q.w) + " " + svN(q.y + j * q.ny * q.w); }).join("L"); }
  var ujj = [-1, 0, 1].map(function (k) { var a = Math.atan2(v.ty, v.tx) + k * .72, x = v.x + Math.cos(a) * r * .95, y = v.y + Math.sin(a) * r * .95; return '<g transform="translate(' + svN(x) + " " + svN(y) + ") rotate(" + svN(a * 180 / Math.PI) + ')"><path d="M-1 -2.6 Q6.4 -1.6 7 0 Q6.4 1.6 -1 2.6 Z" fill="' + p.sz1 + '" stroke="' + SV_K + '" stroke-width="1.5"/></g>'; }).join("");
  o += ujj + '<circle cx="' + svN(v.x) + '" cy="' + svN(v.y) + '" r="' + svN(r) + '" fill="' + p.b + '" stroke="' + SV_K + '" stroke-width="3.4"/><path d="' + el(1) + " " + el(-1).replace("M", "M") + '" fill="none" stroke="' + SV_K + '" stroke-width="3.4"/>';
  o += '<path d="' + c.kerek + '" fill="' + p.b + '"/><circle cx="' + svN(v.x) + '" cy="' + svN(v.y) + '" r="' + svN(r - 1.6) + '" fill="' + p.b + '"/>';
  if (tavol) o += '<g opacity=".5"><path d="' + c.kerek + '" fill="' + p.s + '"/><circle cx="' + svN(v.x) + '" cy="' + svN(v.y) + '" r="' + svN(r - 1.6) + '" fill="' + p.s + '"/></g>';
  else o += '<path d="' + "M" + c.pts.slice(3, 17).map(function (q) { return svN(q.x + q.nx * -q.w * .4) + " " + svN(q.y + q.ny * -q.w * .4); }).join("L") + '" fill="none" stroke="' + p.v + '" stroke-width="3.4" opacity=".8"/>';
  return o + "</g>";
}
var SV_KAR_K = [[155, 152], [141, 176], [147, 195], [163, 194]], SV_KAR_T = [[192, 168], [207, 170], [214, 181], [210, 192]];

/* szárny: kar a válltól a csuklóig, onnan három ujj; köztük íves szélű, átmenetes hártya */
var SV_U = [[[102, 112], [88, 100], [72, 91], [50, 85]], [[102, 112], [84, 109], [66, 109], [42, 117]], [[102, 112], [89, 120], [77, 131], [68, 148]]];
function svSzarnyRajz(p, tavol, g) {
  var hd = "M140 170 C136 146 122 126 102 112 C88 100 72 90 50 85 C59 96 58 107 42 117 C60 117 71 127 68 148 C83 139 98 144 108 160 C118 155 130 160 140 170 Z";
  var K = [[141, 171], [137, 149], [122, 128], [101, 111]];
  var o = '<path d="' + hd + '" fill="url(#' + g + 'hart)" stroke="' + SV_K + '" stroke-width="3.4"/>';
  o += '<path d="M118 142 C104 136 90 134 78 136 M108 122 C92 116 76 112 62 112" fill="none" stroke="#fff" stroke-width="6" opacity=".34" filter="url(#' + g + 'lagy)"/>';
  SV_U.slice().reverse().forEach(function (u) { var c = svCso(u, 6.6, .3, .9, 18); o += '<path d="' + c.d + '" fill="' + p.b + '" stroke="' + SV_K + '" stroke-width="2.3"/>'; });
  var kar = svCso(K, 13.6, 8.2, .7, 20);
  o += '<path d="' + kar.kerek + '" fill="' + p.b + '"/><path d="' + kar.kerek + '" fill="url(#' + g + 'feny)"/><path d="' + kar.kerek + '" fill="none" stroke="' + SV_K + '" stroke-width="3.1"/>';
  o += '<path d="M134 152 C130 138 120 127 107 117" fill="none" stroke="' + p.v + '" stroke-width="2.8" opacity=".9"/>';
  o += '<path d="M97 113 C94 106 97 99 104 96 C104 102 106 106 106 112 Z" fill="' + p.sz1 + '" stroke="' + SV_K + '" stroke-width="2.1"/>';
  if (tavol) o += '<path d="' + hd + '" fill="#3a1f5c" opacity=".2"/>';
  return o;
}
function svSzarny(p, tavol, g, disz) {
  return '<g transform="translate(128 163) rotate(9) scale(.95) translate(-143 -176)"><g class="sz-szarny' + (tavol ? " tavol" : "") + '">' + svSzarnyRajz(p, tavol, g) + (disz || "") + "</g></g>";
}

/* farok: a régi ív, felül tüskesor, a végén a szív (a gyerek kérése: maradhat) */
var SV_FAROK = [[122, 202], [76, 234], [30, 216], [44, 170]];
function svFarok(p, g, disz) {
  var c = svCso(SV_FAROK, 32, 7, 1.1, 34), o = '<g class="sz-farok">', n = c.pts.length - 1;
  [[.34, 11, 11], [.55, 10, 10], [.76, 8.6, 8.4]].forEach(function (q) {
    var m = c.pts[Math.round(q[0] * n)];
    o += svTuske(m.x + m.nx * m.w * .82, m.y + m.ny * m.w * .82, Math.atan2(m.ny, m.nx) * 180 / Math.PI + 90, q[1], q[2], p);
  });
  var v = c.pts[n], fok = Math.atan2(v.ty, v.tx) * 180 / Math.PI + 90;
  o += '<path d="' + c.d + '" fill="' + p.b + '"/><path d="' + c.d + '" fill="url(#' + g + 'far)"/><path d="' + c.d + '" fill="none" stroke="' + SV_K + '" stroke-width="3.6"/>';
  var f = svCso(SV_FAROK.map(function (q, i) { return [q[0] + [0, 0, 2, 0][i], q[1] - [5, 6, 5, 0][i]]; }), 6, 1.5, 1, 24);
  o += '<path d="' + f.d + '" fill="' + p.v + '" opacity=".65"/>';
  o += '<g transform="translate(' + svN(v.x) + " " + svN(v.y) + ") rotate(" + svN(fok) + ') scale(.94)"><path d="M0 6 C-19 -4 -20 -25 -9 -26 C-3 -26.4 0 -21 0 -17 C0 -21 3 -26.4 9 -26 C20 -25 19 -4 0 6 Z" fill="' + p.t + '" stroke="' + SV_K + '" stroke-width="3.4"/>' +
    '<path d="M-10 -20 C-13 -14 -10 -7 -5 -3" fill="none" stroke="' + p.t2 + '" stroke-width="3.2"/><circle cx="8" cy="-20" r="2" fill="#fff" opacity=".85"/></g>';
  return o + (disz || "") + "</g>";
}

/* szarv: rövid, pufók kölyökszarv, gyűrűs, a tövétől a hegyéig átmenetes */
function svSzarv(P, w, g) {
  var c = svCso(P, w, 1.2, .8, 20), o = '<path d="' + c.kerek + '" fill="url(#' + g + 'szarv)" stroke="' + SV_K + '" stroke-width="3"/>';
  [.2, .42, .62].forEach(function (t) { var m = c.pts[Math.round(t * 20)]; o += '<path d="M' + svN(m.x + m.nx * m.w * .86) + " " + svN(m.y + m.ny * m.w * .86) + "Q" + svN(m.x + m.tx * 3) + " " + svN(m.y + m.ty * 3) + " " + svN(m.x - m.nx * m.w * .86) + " " + svN(m.y - m.ny * m.w * .86) + '" fill="none" stroke="' + SV_K + '" stroke-width="1.7" opacity=".42"/>'; });
  return o;
}
var SV_SZARV_K = [[173, 68], [170, 57], [166, 47], [156, 37]], SV_SZARV_T = [[208, 66], [208, 54], [206, 44], [199, 34]];

/* a két nagy szem (a régi háromnegyedes nézet): színes szivárványhártya, két fénypont, szempilla-csücsök */
function svSzem(p, alszik) {
  if (alszik) return '<g class="sz-szem-csuk"><path d="M162 108 Q176 119 191 107 M209 105 Q219 113 229 104" fill="none" stroke="' + SV_K + '" stroke-width="3.4"/></g>';
  function egy(cx, cy, rx, ry, dx) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#fff" stroke="' + SV_K + '" stroke-width="2.2"/>' +
      '<ellipse cx="' + (cx + dx) + '" cy="' + (cy + 1.4) + '" rx="' + svN(rx * .74) + '" ry="' + svN(ry * .8) + '" fill="' + p.szem + '"/><ellipse cx="' + (cx + dx) + '" cy="' + svN(cy + ry * .46) + '" rx="' + svN(rx * .52) + '" ry="' + svN(ry * .32) + '" fill="#fff" opacity=".34"/>' +
      '<ellipse cx="' + (cx + dx) + '" cy="' + (cy + .6) + '" rx="' + svN(rx * .47) + '" ry="' + svN(ry * .54) + '" fill="#1d1a26"/><circle cx="' + svN(cx + dx - rx * .24) + '" cy="' + svN(cy - ry * .38) + '" r="' + svN(rx * .29) + '" fill="#fff"/><circle cx="' + svN(cx + dx + rx * .3) + '" cy="' + svN(cy + ry * .42) + '" r="' + svN(rx * .14) + '" fill="#fff"/>';
  }
  function heja(cx, cy, rx, ry, a0, a1, w) { var d = []; for (var a = a0; a <= a1; a += 7) { var r = a * Math.PI / 180; d.push(svN(cx + rx * Math.cos(r)) + " " + svN(cy + ry * Math.sin(r))); } return '<path d="M' + d.join("L") + '" fill="none" stroke="' + SV_K + '" stroke-width="' + w + '"/>'; }
  return '<g class="sz-szem">' + egy(218, 101, 10.6, 16.6, 1.4) + heja(218, 101, 10.6, 16.6, 200, 335, 3.8) + egy(177, 103, 16.4, 19.6, 2) + heja(177, 103, 16.4, 19.6, 190, 332, 4.2) +
    '<path d="M161.4 94 l-5.4 -3 M165 88.4 l-3.8 -4.4" stroke="' + SV_K + '" stroke-width="2.3"/></g>';
}
/* a fej: kerek, nagy, pofacsontos; ruhas = a sapka (a szarvak átbújnak rajta) */
function svFej(p, g, opt) {
  var o = '<g class="sz-fej">';
  if (!opt.sapka) o += svSzarv(SV_SZARV_T, 14, g);
  /* fül-uszony: három hegyű, hártyás */
  o += '<path d="M152 90 C140 85 128 78 117 74 C121 83 121 90 110 97 C121 99 125 104 121 116 C132 113 143 117 152 123 Z" fill="url(#' + g + 'ful)" stroke="' + SV_K + '" stroke-width="3"/>' +
    '<path d="M147 96 C137 90 128 83 120 77 M145 104 C134 101 124 98 115 97 M146 114 C138 111 131 111 124 113" fill="none" stroke="' + SV_K + '" stroke-width="1.8" opacity=".36"/>';
  o += '<path d="' + SV_FEJ + '" fill="' + p.b + '"/><path d="' + SV_FEJ + '" fill="url(#' + g + 'fejf)"/>';
  o += '<g clip-path="url(#' + g + 'cf)"><g filter="url(#' + g + 'lagy)"><ellipse cx="184" cy="68" rx="32" ry="8" fill="' + p.v + '" opacity=".95"/><ellipse cx="242" cy="114" rx="8" ry="5" fill="' + p.v + '" opacity=".95"/>' +
    '<ellipse cx="190" cy="156" rx="46" ry="7" fill="' + p.s + '" opacity=".5"/><path d="M142 104 C144 130 158 146 176 152" fill="none" stroke="' + p.s + '" stroke-width="7" opacity=".35"/></g>' +
    '<ellipse cx="180" cy="134" rx="11.5" ry="7" fill="#ff9ab4" opacity=".82"/><ellipse cx="231" cy="131" rx="6.4" ry="4.8" fill="#ff9ab4" opacity=".72"/></g>';
  o += '<path d="M150 86 C157 73 170 66 186 64.6" fill="none" stroke="#fff" stroke-width="3" opacity=".65"/>';
  o += '<path d="' + SV_FEJ + '" fill="none" stroke="' + SV_K + '" stroke-width="3.7"/>';
  if (!opt.sapka) o += svSzarv(SV_SZARV_K, 15.5, g);
  /* homlok-pikkelyek, orr, mosoly, tejfog */
  o += '<path d="M148 102 q4 4 8 0 M150.6 111 q3.6 3.6 7.2 0 M190 72 q4 4 8 0 M198 78 q3.4 3.4 6.8 0" fill="none" stroke="' + SV_K + '" stroke-width="1.8" opacity=".22"/>';
  o += '<path d="M240 118 q2.6 -2.4 4 .6 M248.6 120 q2.4 -2 3.4 1" fill="none" stroke="' + SV_K + '" stroke-width="2.7"/>';
  o += '<path d="M204 135.6 C210 145.6 230 147.6 240 137.6" fill="none" stroke="' + SV_K + '" stroke-width="3"/><path d="M201.6 137.4 q1.6 -3 4.6 -2.4" fill="none" stroke="' + SV_K + '" stroke-width="2.4"/>' +
    '<path d="M229.4 143 l2.8 4.4 l2.6 -6.4 Z" fill="#fff" stroke="' + SV_K + '" stroke-width="1.6"/>';
  o += svSzem(p, opt.alszik) + (opt.fejDisz || "");
  if (opt.sapka) o += '<g transform="translate(0 -20)">' + svSzarv(SV_SZARV_T, 14, g) + svSzarv(SV_SZARV_K, 15.5, g) + "</g>";
  return o + "</g>";
}
function svDefs(p, g) {
  function gr(id, a, st) { return '<linearGradient id="' + g + id + '" gradientUnits="userSpaceOnUse" ' + a + ">" + st.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] !== undefined ? ' stop-opacity="' + s[2] + '"' : "") + "/>"; }).join("") + "</linearGradient>"; }
  return "<defs>" + gr("feny", 'x1="0" y1="130" x2="0" y2="231"', [[0, "#fff", .22], [.4, "#fff", 0], [1, p.s, .6]]) +
    gr("fejf", 'x1="0" y1="60" x2="0" y2="158"', [[0, "#fff", .32], [.5, "#fff", 0], [1, p.s, .42]]) +
    gr("far", 'x1="0" y1="176" x2="0" y2="230"', [[0, "#fff", .1], [.45, "#fff", 0], [1, p.s, .7]]) +
    gr("hart", 'x1="138" y1="164" x2="52" y2="96"', [[0, p.h2], [.45, p.h1], [1, p.h2]]) +
    gr("ful", 'x1="150" y1="104" x2="112" y2="92"', [[0, p.h2], [1, p.h1]]) +
    gr("szarv", 'x1="0" y1="72" x2="0" y2="34"', [[0, p.sz2], [1, p.sz1]]) +
    '<filter id="' + g + 'lagy" filterUnits="userSpaceOnUse" x="-10" y="-10" width="320" height="260"><feGaussianBlur stdDeviation="3.4"/></filter>' +
    '<clipPath id="' + g + 'ct"><path d="' + SV_TEST + '"/></clipPath><clipPath id="' + g + 'cf"><path d="' + SV_FEJ + '"/></clipPath></defs>';
}
function svTest(p, g) {
  var o = '<g class="sz-test"><path d="' + SV_TEST + '" fill="' + p.b + '"/><path d="' + SV_TEST + '" fill="url(#' + g + 'feny)"/>';
  o += '<g clip-path="url(#' + g + 'ct)"><ellipse cx="174" cy="188" rx="27" ry="39" fill="' + p.has + '"/><ellipse cx="182" cy="180" rx="13" ry="20" fill="#fff" opacity=".5" filter="url(#' + g + 'lagy)"/>' +
    '<path d="M151.6 176 q22 8 45.6 0 M148 188 q26 9 52.6 0 M149 200 q25 9 50 0 M153 211 q21 8 42 0" fill="none" stroke="' + p.csik + '" stroke-width="2.6"/>' +
    '<ellipse cx="124" cy="160" rx="8" ry="16" transform="rotate(24 124 160)" fill="' + p.v + '" opacity=".8" filter="url(#' + g + 'lagy)"/>' +
    '<ellipse cx="176" cy="152" rx="38" ry="9" fill="' + p.s + '" opacity=".55" filter="url(#' + g + 'lagy)"/></g>';
  return o + '<path d="' + SV_TEST_V + '" fill="none" stroke="' + SV_K + '" stroke-width="3.6"/></g>';
}
/* halvány pikkelyek a combon */
function svPikkely() {
  return '<path d="M118 192 q3.8 4 7.6 0 M125.6 192 q3.8 4 7.6 0 M121.8 199 q3.8 4 7.6 0 M129.4 199 q3.8 4 7.6 0" fill="none" stroke="' + SV_K + '" stroke-width="1.8" opacity=".24"/>';
}

/* ════ A KISSÁRKÁNY oldalról. holmik: { helyek szerinti rajz } (svHolmiReszek); opt.regi = régi ruhák rétegei { h, e, f } ════ */
function svSarkany(szin, holmik, opt) {
  var p = SV_SZIN[szin], g = "sv" + (++_svId), H = holmik || {}, o = ""; opt = opt || {}; opt.fejDisz = H.fej || "";
  function regi(k) { return opt.regi && opt.regi[k] ? '<g transform="translate(150 230) scale(2)">' + opt.regi[k] + "</g>" : ""; }
  if (opt.regi && opt.regi.f) opt.fejDisz += '<g transform="translate(184 114) scale(2)">' + opt.regi.f + "</g>";
  o += svDefs(p, g) + '<g class="sarkany sv" stroke-linejoin="round" stroke-linecap="round">';
  o += regi("h");
  o += svFarok(p, g, H.farok) + svKar(SV_KAR_T, 15, 11.6, p, g, true) + (H.kart || "");
  o += svTuske(122, 146, -42, 14, 13, p) + svTuske(111.6, 162, -66, 14, 13, p) + svTuske(108.6, 180, -84, 12.6, 12, p);
  o += svTest(p, g) + svLab(176, false, p, g) + svLab(132, true, p, g) + svPikkely() + (H.lab || "") + (H.hat || "");
  o += (H.nyak || "") + svSzarny(p, false, g, H.szarny) + svKar(SV_KAR_K, 17, 12.6, p, g, false) + '<ellipse cx="156" cy="156" rx="17" ry="7" fill="' + p.s + '" opacity=".6" filter="url(#' + g + 'lagy)"/>' + (H.kark || "");
  o += (opt.regi && opt.regi.f ? "" : "") + svFej(p, g, opt) + regi("e");
  if (!opt.sima) o += svCsill(252, 70, 5.4, "#ffd24d") + svCsill(266, 88, 3.6, p.t) + svCsill(238, 52, 3.4, "#fff");
  return o + "</g>";
}

/* ════════════ A HAT SAJÁT TÁRGY — mindegyik 10 részlet (a küldetés 10 darabja), közös anyag: arany + parázskő ════════════
   Egy részlet: [réteg, svg, „mit hoztunk” tárgyeset] — ugyanaz a forma, mint a SH_HOLMI (src/sarkany-holmi.js). */
var SV_AR = "#f6c945", SV_ARV = "#fff0a8", SV_ARS = "#b07a1c";
function svKo(x, y, r) {   /* parázskő: belülről izzó, csiszolt */
  return '<path d="M' + svN(x - r) + " " + svN(y - r * .35) + "L" + svN(x - r * .5) + " " + svN(y - r) + "H" + svN(x + r * .5) + "L" + svN(x + r) + " " + svN(y - r * .35) + "L" + svN(x) + " " + svN(y + r * 1.1) + 'Z" fill="#ff5a3c" stroke="' + SV_K + '" stroke-width="2"/>' +
    '<path d="M' + svN(x - r * .5) + " " + svN(y - r * .85) + "L" + svN(x - r * .3) + " " + svN(y - r * .3) + "L" + svN(x) + " " + svN(y + r * .8) + "L" + svN(x - r * .85) + " " + svN(y - r * .3) + 'Z" fill="#ffb03a"/><path d="M' + svN(x - r * .3) + " " + svN(y - r * .3) + "H" + svN(x + r * .35) + "L" + svN(x) + " " + svN(y + r * .7) + 'Z" fill="#ffe27a"/><circle cx="' + svN(x + r * .4) + '" cy="' + svN(y - r * .6) + '" r="' + svN(r * .18) + '" fill="#fff"/>';
}
function svGomb(x, y, r, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || SV_AR) + '" stroke="' + SV_K + '" stroke-width="1.9"/><circle cx="' + svN(x - r * .3) + '" cy="' + svN(y - r * .34) + '" r="' + svN(r * .3) + '" fill="#fff" opacity=".9"/>'; }
function svArany(d, w) { return '<path d="' + d + '" fill="none" stroke="' + SV_K + '" stroke-width="' + (w + 3.6) + '"/><path d="' + d + '" fill="none" stroke="' + SV_AR + '" stroke-width="' + w + '"/><path d="' + d + '" fill="none" stroke="' + SV_ARV + '" stroke-width="' + svN(w * .3) + '" transform="translate(0 ' + svN(-w * .2) + ')"/>'; }
function svErme(x, y, r, fok) { return '<g transform="translate(' + x + " " + y + ") rotate(" + (fok || 0) + ')"><circle r="' + r + '" fill="' + SV_AR + '" stroke="' + SV_K + '" stroke-width="2"/><circle r="' + svN(r * .66) + '" fill="none" stroke="' + SV_ARS + '" stroke-width="1.4"/>' + csillagSVG(0, 0, svN(r * .46), SV_ARV) + "</g>"; }

/* korona: a homlok ívén, a két szarv előtt (helyi keret: x −17…17, a pánt alja y = 0, a fej ívéhez döntve) */
function svKor(b) { return '<g transform="translate(188.6 64) rotate(3)">' + b + "</g>"; }
function svKoronaCsucs(x, h, w) { return svKor('<path d="M' + (x - w) + " -3 C" + (x - w * .5) + " " + (-h * .5) + " " + (x - w * .3) + " " + (-h * .7) + " " + x + " " + (-h) + " C" + (x + w * .3) + " " + (-h * .7) + " " + (x + w * .5) + " " + (-h * .5) + " " + (x + w) + ' -3 Z" fill="' + SV_AR + '" stroke="' + SV_K + '" stroke-width="2.4"/><path d="M' + (x - w * .3) + " -5 C" + (x - w * .2) + " " + (-h * .5) + " " + (x - 1) + " " + (-h * .6) + " " + (x - .6) + " " + (-h * .8) + '" fill="none" stroke="' + SV_ARV + '" stroke-width="1.8"/>'); }
/* farok-hely: a farok ívének t pontja (a gyűrű a farokra merőleges) */
function svFarokPont(t) { var c = svCso(SV_FAROK, 32, 7, 1.1, 34); return c.pts[Math.round(t * 34)]; }
function svFarokGyuru(t, w) { var m = svFarokPont(t), k = m.w + 1.4; return svArany("M" + svN(m.x + m.nx * k) + " " + svN(m.y + m.ny * k) + "Q" + svN(m.x + m.tx * 4) + " " + svN(m.y + m.ty * 4) + " " + svN(m.x - m.nx * k) + " " + svN(m.y - m.ny * k), w); }
function svPerec(cx, y, w, tavol) { return svArany("M" + (cx - w) + " " + y + "Q" + cx + " " + (y + 5) + " " + (cx + w) + " " + (y - .6), tavol ? 5.4 : 6.6); }

/* pikkely-sor a hátra: n pikkely a bal széltől a jobbig, enyhén a test ívén */
function svPikkelySor(x0, x1, y0, y1, n, r, f, f2) {
  var o = "";
  for (var i = 0; i < n; i++) {
    var t = n === 1 ? .5 : i / (n - 1), x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
    o += '<path d="M' + svN(x - r) + " " + svN(y - r * .7) + "C" + svN(x - r) + " " + svN(y + r * .5) + " " + svN(x - r * .5) + " " + svN(y + r) + " " + svN(x) + " " + svN(y + r * 1.25) + "C" + svN(x + r * .5) + " " + svN(y + r) + " " + svN(x + r) + " " + svN(y + r * .5) + " " + svN(x + r) + " " + svN(y - r * .7) + 'Z" fill="' + f + '" stroke="' + SV_K + '" stroke-width="2"/>' +
      '<path d="M' + svN(x - r * .5) + " " + svN(y - r * .3) + "C" + svN(x - r * .5) + " " + svN(y + r * .3) + " " + svN(x - r * .25) + " " + svN(y + r * .6) + " " + svN(x) + " " + svN(y + r * .8) + '" fill="none" stroke="' + f2 + '" stroke-width="2"/>';
  }
  return o;
}
var SV_HOLMI = [
  { id: "sv-fej", hely: "fej", nev: "Parázskő-korona", leir: "a feje búbján ül, a két szarva között", vb: "156 20 66 66", r: [
    ["fej", svKor('<path d="M-18 -1 C-10 4.6 10 4.6 18 -1 L17 -8 C9 -3.4 -9 -3.4 -17 -8 Z" fill="' + SV_AR + '" stroke="' + SV_K + '" stroke-width="2.4"/><path d="M-13 -3 C-6 -.6 6 -.6 13 -3" fill="none" stroke="' + SV_ARV + '" stroke-width="1.8"/>'), "egy aranypántot"],
    ["fej", svKoronaCsucs(-12, 19, 6), "egy koronacsúcsot"],
    ["fej", svKoronaCsucs(12, 19, 6), "még egy koronacsúcsot"],
    ["fej", svKoronaCsucs(0, 26, 7.5), "a legmagasabb csúcsot"],
    ["fej", svKor(svGomb(-12, -20.5, 3)), "egy aranygömböt"],
    ["fej", svKor(svGomb(12, -20.5, 3)), "még egy aranygömböt"],
    ["fej", svKor(svGomb(0, -28, 3.6)), "a legnagyobb aranygömböt"],
    ["fej", svKor(svKo(0, -9, 5)), "egy izzó parázskövet"],
    ["fej", svKor(svKo(-11, -6.4, 2.8) + svKo(11, -6.4, 2.8)), "két apró parázskövet"],
    ["fej", svKor(svCsill(-19, -29, 3.4, "#ffd24d") + svCsill(17, -33, 4, "#fff6c8")), "egy kis csillogást"]
  ], sor: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { id: "sv-nyak", hely: "nyak", nev: "Kincsőrző-nyaklánc", leir: "aranyérmék a nyakában, középen a parázskő-medállal", vb: "124 134 84 84", r: (function () {
    var E = [[161, 166, 5], [170.4, 168.6, 5.2], [192.6, 165, 5.2], [199.4, 158, 4.4]], r = [["nyak", svArany("M134 150 C146 174 186 178 202 152", 2.6), "egy aranyláncot"]];
    E.forEach(function (e, i) { r.push(["nyak", svErme(e[0], e[1] + 2.4, e[2], i * 14), i ? "még egy aranyérmét" : "egy aranyérmét"]); });
    r.push(["nyak", '<path d="M178 168.6 l4 5 l4 -5.6" fill="none" stroke="' + SV_K + '" stroke-width="5"/><path d="M178 168.6 l4 5 l4 -5.6" fill="none" stroke="' + SV_AR + '" stroke-width="2.4"/>', "egy medálakasztót"]);
    r.push(["nyak", '<circle cx="182" cy="182" r="10.6" fill="' + SV_AR + '" stroke="' + SV_K + '" stroke-width="2.6"/><circle cx="182" cy="182" r="7.4" fill="' + SV_ARS + '" opacity=".55"/>', "egy medálkeretet"]);
    r.push(["nyak", svKo(182, 181.6, 5.8), "egy izzó parázskövet"]);
    r.push(["nyak", [0, 1, 2, 3, 4, 5].map(function (i) { var a = i * Math.PI / 3; return '<circle cx="' + svN(182 + 9.2 * Math.cos(a)) + '" cy="' + svN(182 + 9.2 * Math.sin(a)) + '" r="1.5" fill="' + SV_ARV + '" stroke="' + SV_K + '" stroke-width=".9"/>'; }).join(""), "apró aranyszegecseket"]);
    r.push(["nyak", svCsill(196, 176, 3.8, "#fff6c8") + svCsill(172, 196, 3, "#ffd24d"), "egy kis csillogást"]);
    return r;
  })(), sor: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { id: "sv-hat", hely: "hat", nev: "Csillagpikkely-mellény", leir: "fényes pikkelyekből varrt mellény, arany szegéllyel", vb: "98 130 112 88", r: (function () {
    var D = "M125 138.6 C110 150 103.4 168 106.4 187 C107.2 194 108.6 199 110.6 203 C124 211.6 143 211.6 157 205 C150.6 190 150.6 166 161 141 Z M186 141 C190.6 164 190.6 186 187.6 203 C191 205.6 196 205.8 200 204 C203 197 204 189 203.6 180 C203 165 199 152 192 142 Z", V = function (b) { return ["hat", '<clipPath id="SVMELL"><path d="' + D + '"/></clipPath><g clip-path="url(#SVMELL)">' + b[0] + "</g>", b[1]]; };
    return [
      ["hat", '<path d="' + D + '" fill="#3f4f9a" stroke="' + SV_K + '" stroke-width="3"/>', "egy bársonybélést"],
      V([svPikkelySor(108, 202, 197, 197, 9, 7.2, "#5d7be0", "#b9c9ff"), "egy sor kék pikkelyt"]),
      V([svPikkelySor(102, 208, 185, 185, 10, 7.4, "#7f9cf2", "#d5deff"), "még egy sor pikkelyt"]),
      V([svPikkelySor(108, 202, 173, 173, 9, 7.4, "#a88cf0", "#e6dcff"), "egy sor lila pikkelyt"]),
      V([svPikkelySor(102, 208, 161, 161, 10, 7.4, "#cdb2ff", "#f5efff") + svPikkelySor(108, 202, 149, 149, 9, 7.4, "#e6d6ff", "#ffffff"), "egy sor világos pikkelyt"]),
      ["hat", svArany("M160 144 C150.6 166 150.6 190 157 205 M186.4 144 C190.6 164 190.6 186 187.6 203", 3.4), "egy arany szegélyt"],
      ["hat", svArany("M110.6 203 C124 211.6 143 211.6 157 205 M187.6 203 C191 205.6 196 205.8 200 204", 3.4), "még egy arany szegélyt"],
      ["hat", svGomb(190.6, 176, 3, "#ff8a5c") + svGomb(190.2, 190, 3, "#ff8a5c"), "két gombot"],
      ["hat", svKo(130, 196, 5.4), "egy izzó parázskövet"],
      ["hat", svCsill(117, 178, 4.6, "#fff6c8") + svCsill(132, 178, 3.6, "#fff6c8") + svCsill(197, 164, 3.4, "#ffd24d"), "három csillagot"]
    ];
  })(), sor: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { id: "sv-lab", hely: "lab", nev: "Mancsperecek", leir: "aranyperec a két bokáján és a két csuklóján, parázskővel", vb: "110 160 112 76", r: (function () {
    function csuklo(P, w0, w1, t, w) { var c = svCso(P, w0, w1, 1, 20), m = c.pts[Math.round(t * 20)], k = m.w + 1.2; return { d: "M" + svN(m.x + m.nx * k) + " " + svN(m.y + m.ny * k) + "Q" + svN(m.x + m.tx * 3.4) + " " + svN(m.y + m.ty * 3.4) + " " + svN(m.x - m.nx * k) + " " + svN(m.y - m.ny * k), x: m.x + m.tx * 1.6, y: m.y + m.ty * 1.6 }; }
    var K = csuklo(SV_KAR_K, 17, 12.6, .8), T = csuklo(SV_KAR_T, 15, 11.6, .72);
    return [
      ["lab", svPerec(133, 213, 14.6), "egy aranyperecet a bokájára"],
      ["lab", svPerec(177.6, 213, 14.4), "még egyet a másik bokájára"],
      ["kark", svArany(K.d, 4.6), "egy aranyperecet a csuklójára"],
      ["kart", svArany(T.d, 4.2), "még egyet a másik csuklójára"],
      ["lab", svKo(134, 215, 4.6), "egy izzó parázskövet"],
      ["lab", svKo(178.6, 215, 4.6), "még egy parázskövet"],
      ["kark", svKo(K.x, K.y, 3.6), "a harmadik parázskövet"],
      ["kart", svKo(T.x, T.y, 3.4), "a negyedik parázskövet"],
      ["lab", [133, 177.6].map(function (x) { return svGomb(x - 9, 219.6, 2.5) + svGomb(x + 10, 219.4, 2.5); }).join(""), "apró csengőket"],
      ["lab", svCsill(156, 206, 3.8, "#fff6c8") + svCsill(204, 214, 3.4, "#ffd24d"), "egy kis csillogást"]
    ];
  })(), sor: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { id: "sv-farok", hely: "farok", nev: "Csengős farokmasni", leir: "piros masni három aranygyűrűvel, a közepén csengővel", vb: "14 150 92 88", r: (function () {
    var m = svFarokPont(.56), T = "translate(" + svN(m.x) + " " + svN(m.y - 1) + ") rotate(8) scale(.84)", q = function (b) { return '<g transform="' + T + '">' + b + "</g>"; };
    var fel = function (i) { return '<g transform="scale(' + i + ' 1)"><path d="M0 0 C8 -16 24 -18 27 -9 C29 0 28 9 24 12 C15 14 7 9 0 0 Z" fill="#f0506a" stroke="' + SV_K + '" stroke-width="2.6"/><path d="M7 -2 C13 -9 19 -11 23 -8" fill="none" stroke="#ffb0bd" stroke-width="2.6"/><path d="M6 1 C12 4 17 5 21 4" fill="none" stroke="' + SV_K + '" stroke-width="1.8" opacity=".35"/></g>'; };
    var veg = function (i) { return '<g transform="scale(' + i + ' 1)"><path d="M1 3 C6 9 8 15 8 21 L13.6 18 L19 20 C18 13 12 6 5 1 Z" fill="#d83a57" stroke="' + SV_K + '" stroke-width="2.4"/></g>'; };
    return [
      ["farok", svFarokGyuru(.3, 4.8), "egy aranygyűrűt"],
      ["farok", svFarokGyuru(.78, 3.8), "még egy aranygyűrűt"],
      ["farok", svFarokGyuru(.9, 3.4), "a legkisebb aranygyűrűt"],
      ["farok", q(veg(-1)), "egy szalagvéget"],
      ["farok", q(veg(1)), "még egy szalagvéget"],
      ["farok", q(fel(-1)), "egy fél masnit"],
      ["farok", q(fel(1)), "a masni másik felét"],
      ["farok", q('<rect x="-6.4" y="-7" width="12.8" height="13" rx="5" fill="#ff7489" stroke="' + SV_K + '" stroke-width="2.4"/>'), "egy masniközepet"],
      ["farok", q('<path d="M0 5 C-8 6 -8 15 -10 19 H10 C8 15 8 6 0 5 Z" fill="' + SV_AR + '" stroke="' + SV_K + '" stroke-width="2.4"/><circle cx="0" cy="21" r="3" fill="' + SV_ARS + '" stroke="' + SV_K + '" stroke-width="1.8"/><path d="M-4 9 C-5.6 12 -5.6 14 -6 16" fill="none" stroke="' + SV_ARV + '" stroke-width="2"/>'), "egy csengőt"],
      ["farok", svCsill(84, 196, 3.8, "#fff6c8") + svCsill(32, 218, 3.4, "#ffd24d"), "egy kis csillogást"]
    ];
  })(), sor: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
  { id: "sv-szarny", hely: "szarny", nev: "Csillagfény-szárnyékszer", leir: "aranylánc a szárnya élén, csüngő kövekkel és csillagokkal", vb: "30 72 116 116", r: (function () {
    var csepp = function (x, y, h) { return '<path d="M' + x + " " + y + "v" + h + '" stroke="' + SV_K + '" stroke-width="3.2"/><path d="M' + x + " " + y + "v" + h + '" stroke="' + SV_AR + '" stroke-width="1.5"/>' + svKo(x, y + h + 4, 4.2); };
    return [
      ["szarny", svArany("M138 160 C134 142 122 126 104 113", 3), "egy aranyláncot"],
      ["szarny", svArany("M100 110 C86 98 72 90 53 86", 2.6), "még egy aranyláncot"],
      ["szarny", '<circle cx="102" cy="112" r="7" fill="' + SV_AR + '" stroke="' + SV_K + '" stroke-width="2.4"/>' + svKo(102, 111.8, 4), "egy csuklóékszert"],
      ["szarny", csepp(86, 100, 6), "egy csüngő követ"],
      ["szarny", csepp(70, 92, 6), "még egy csüngő követ"],
      ["szarny", svGomb(50, 85, 3.5) + svGomb(42, 117, 3.5) + svGomb(68, 148, 3.5), "három aranygömböt"],
      ["szarny", svCsill(80, 122, 5.8, "#fff2a0"), "egy fényes csillagot"],
      ["szarny", svCsill(104, 134, 5, "#fff2a0"), "még egy csillagot"],
      ["szarny", svCsill(122, 150, 4, "#fff2a0") + svCsill(62, 110, 3.6, "#ffffff"), "két kis csillagot"],
      ["szarny", [[60, 98], [92, 122], [112, 146], [80, 136], [94, 140], [116, 136]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="1.7" fill="#fff"/>'; }).join(""), "egy marék csillagport"]
    ];
  })(), sor: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }
];
var SV_HOLMI_BY = {}; SV_HOLMI.forEach(function (h) { SV_HOLMI_BY[h.id] = h; });
/* a hiányzó részlet halvány, szaggatott lila körvonal (mint a mostani küldetéseknél) */
function svHalvany(s) {
  return '<g opacity=".95">' + s.replace(/fill="(?!none)[^"]*"/g, 'fill="none"').replace(/stroke="[^"]*"/g, 'stroke="#8b6fc8"').replace(/stroke-width="[^"]*"/g, 'stroke-width="1.9"').replace(/<circle [^>]*r="[01](\.\d+)?"[^>]*\/>/g, "") .replace(/<(path|circle|rect|polygon) /g, '<$1 stroke="#8b6fc8" stroke-dasharray="4 3.4" ') + "</g>";
}
/* lista: [{ id, db }] — db = hány részlet van már kész (alap: mind); a készülő tárgy többi része halványan látszik */
function svHolmiReszek(lista) {
  var H = {};
  (lista || []).forEach(function (t) {
    var h = SV_HOLMI_BY[t.id || t], db = t.db === undefined ? 10 : t.db, kesz = {};
    h.sor.slice(0, db).forEach(function (i) { kesz[i] = 1; });
    if (db < 10) h.r.forEach(function (r, i) { if (!kesz[i]) H[r[0]] = (H[r[0]] || "") + svHalvany(r[1]); });
    h.r.forEach(function (r, i) { if (kesz[i]) H[r[0]] = (H[r[0]] || "") + r[1]; });
  });
  return H;
}
