/* ═══ 🐉 KISSÁRKÁNY VARÁZSALAKBAN — PROTOTÍPUS (a kódkörben kerül a src/-be) ═══
   Az ALAK végleges: a producer 2026-12-28-án jóváhagyta („ez legyen”). Képregényes fiatal sárkány az unikornis stílusában.
   Hat alapszín (SA_SZINEK) + hat saját tárgy (SA_HOLMI, tárgyanként 10 részlet). saSarkany(szín, saHolmiReszek(lista)).
   Keret: x −70…520, y 0…515, talaj y = 500, jobbra néz. */
/* b alap · f fent · l lent · v fény · s árnyék · m mély · has/hass has · h1–h3, hk szárny · t, t2, ts tüske és szív · sz1, szk, sz2 szarv · szem1–2 */
var SA_SZINEK = {
  smaragd:  { nev: "Smaragd", b: "#5fcf9b", f: "#86e6b6", l: "#49b98a", v: "#c0f7db", s: "#2f9d78", m: "#1c6f5c", has: "#ffedc2", hass: "#e9bd78", h1: "#ff9cc2", hk: "#f56b9e", h2: "#d9487f", h3: "#8f2560", t: "#ff6f9f", t2: "#ffc9dc", ts: "#c93a72", sz1: "#fff6dc", szk: "#ffe3a0", sz2: "#e2a83f", szem1: "#ffd84a", szem2: "#ff8a1f" },
  kvarc:    { nev: "Rózsakvarc", b: "#ff93bb", f: "#ffb4d0", l: "#f277a6", v: "#ffe3ee", s: "#d2558c", m: "#9c3368", has: "#fff3e0", hass: "#efc69c", h1: "#cbb2ff", hk: "#a27df0", h2: "#7d52d6", h3: "#472790", t: "#a37af2", t2: "#e4d6ff", ts: "#6d41c4", sz1: "#fffaf0", szk: "#ffe9bd", sz2: "#e8b45a", szem1: "#8df5e3", szem2: "#1fa3b8" },
  opal:     { nev: "Tűzopál", b: "#ff8245", f: "#ffa362", l: "#ee6630", v: "#ffd9b0", s: "#cb4520", m: "#932c12", has: "#fff0b8", hass: "#f0b545", h1: "#ffd74f", hk: "#ff9a35", h2: "#ec5228", h3: "#961f1c", t: "#ffc52e", t2: "#fff2b0", ts: "#dd8712", sz1: "#ffe9c8", szk: "#c98a62", sz2: "#7c4030", szem1: "#dcff66", szem2: "#3fa83a" },
  zafir:    { nev: "Zafír", b: "#55a6f3", f: "#7fc0ff", l: "#3b8be0", v: "#cbe8ff", s: "#2264bd", m: "#174a91", has: "#f4f8ff", hass: "#abc5ec", h1: "#a2f6e8", hk: "#4fd3cc", h2: "#22a9b3", h3: "#0e5d76", t: "#3ad3ca", t2: "#cbfcf4", ts: "#178d96", sz1: "#ffffff", szk: "#dbe5f6", sz2: "#93a9cf", szem1: "#ffe45c", szem2: "#ff9a1f" },
  ametiszt: { nev: "Ametiszt", b: "#aa7bee", f: "#c49cff", l: "#935fdd", v: "#e9d9ff", s: "#6e3fbd", m: "#4c2790", has: "#ffeccc", hass: "#e4b676", h1: "#a9deff", hk: "#6cb0f5", h2: "#3f7fe0", h3: "#213f96", t: "#62a8f6", t2: "#d3ebff", ts: "#2f62c4", sz1: "#fff6dc", szk: "#ffe3a0", sz2: "#e2a83f", szem1: "#c4ff8f", szem2: "#2fae68" },
  onix:     { nev: "Ónix", b: "#535c88", f: "#6d78aa", l: "#414970", v: "#aebaee", s: "#30365a", m: "#1d213d", has: "#d5dbf3", hass: "#929ecb", h1: "#bd92ff", hk: "#8f58ec", h2: "#6a35d1", h3: "#35177d", t: "#9f70ff", t2: "#dfd0ff", ts: "#5e33c2", sz1: "#ffffff", szk: "#d9dff2", sz2: "#8f9bc4", szem1: "#ffe45c", szem2: "#ff8f1f" }
};
var SA_SOR = ["smaragd", "kvarc", "opal", "zafir", "ametiszt", "onix"], SA_SZIN = SA_SZINEK.smaragd;
SA_SOR.forEach(function (k) { SA_SZINEK[k].k = "#1f1b24"; });
var _saId = 0;
function saN(x) { return Math.round(x * 10) / 10; }
/* cső több Bézier-ívből, tetszőleges vastagsággal: { d, pts } */
function saCso(ivek, w, n) {
  var pts = []; n = n || 18;
  ivek.forEach(function (P, k) { for (var i = k ? 1 : 0; i <= n; i++) { var t = i / n, u = 1 - t;
    var x = u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0], y = u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1];
    var tx = 3 * u * u * (P[1][0] - P[0][0]) + 6 * u * t * (P[2][0] - P[1][0]) + 3 * t * t * (P[3][0] - P[2][0]), ty = 3 * u * u * (P[1][1] - P[0][1]) + 6 * u * t * (P[2][1] - P[1][1]) + 3 * t * t * (P[3][1] - P[2][1]), l = Math.sqrt(tx * tx + ty * ty) || 1;
    pts.push({ x: x, y: y, tx: tx / l, ty: ty / l, nx: -ty / l, ny: tx / l }); } });
  var m = pts.length - 1; pts.forEach(function (p, i) { p.t = i / m; p.w = w(i / m) / 2; });
  function el(j, a) { return a.map(function (p) { return saN(p.x + j * p.nx * p.w) + " " + saN(p.y + j * p.ny * p.w); }).join("L"); }
  return { pts: pts, d: "M" + el(1, pts) + "L" + el(-1, pts.slice().reverse()) + "Z", egy: "M" + el(1, pts), ketto: "M" + el(-1, pts) };
}
function saW(a, b) { return function (t) { return a + (b - a) * t; }; }
/* ecsetvonás: középen vastag, két végén elvékonyodik (a képregényes belső vonal) */
function saEcset(P, w, szin, op) { return '<path d="' + saCso([P], function (t) { return w * Math.pow(Math.sin(Math.PI * Math.min(1, .06 + t * .94)), .8) + .3; }, 14).d + '" fill="' + (szin || SA_SZIN.k) + '"' + (op ? ' opacity="' + op + '"' : "") + "/>"; }
/* testrész éles képregény-árnyékkal: alul árnyékszín, felül ugyanaz az alak elcsúsztatva, világosan */
function saResz(d, g, id, o) {
  o = o || {}; var p = SA_SZIN;
  return '<clipPath id="' + g + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + g + id + ')"><path d="' + d + '" fill="' + (o.arny || p.s) + '"/><path d="' + d + '" fill="' + (o.szin || "url(#" + g + "test)") + '" transform="translate(' + (o.dx === undefined ? 7 : o.dx) + " " + (o.dy === undefined ? -9 : o.dy) + ')"/>' + (o.benn || "") + "</g>" +
    (o.vonal === false ? "" : '<path d="' + (o.vonal || d) + '" fill="none" stroke="' + p.k + '" stroke-width="' + (o.w || 6) + '"/>');
}
/* penge-tüske: a tőtől hátrafelé ívelő, két tónusú */
function saPenge(x, y, fok, h, w) {
  var p = SA_SZIN;
  return '<g transform="translate(' + saN(x) + " " + saN(y) + ") rotate(" + saN(fok) + ')"><path d="M' + -w / 2 + " 5 C" + -w * .5 + " " + -h * .4 + " " + -w * .1 + " " + -h * .8 + " " + w * .55 + " " + -h + " C" + w * .3 + " " + -h * .55 + " " + w * .5 + " " + -h * .2 + " " + w * .62 + ' 5 Z" fill="' + p.t + '" stroke="' + p.k + '" stroke-width="5"/>' +
    '<path d="M' + -w * .22 + " 2 C" + -w * .22 + " " + -h * .36 + " " + w * .02 + " " + -h * .62 + " " + w * .34 + " " + -h * .82 + " C" + w * .06 + " " + -h * .5 + " " + w * .02 + " " + -h * .2 + " " + w * .04 + ' 2 Z" fill="' + p.t2 + '"/></g>';
}
/* karom */
function saKarom(x, y, fok, h, w) {
  var p = SA_SZIN;
  return '<g transform="translate(' + x + " " + y + ") rotate(" + fok + ')"><path d="M-3 ' + -w / 2 + " C" + h * .5 + " " + -w * .62 + " " + h * .9 + " " + -w * .1 + " " + h + " " + w * .5 + " C" + h * .7 + " " + w * .3 + " " + h * .3 + " " + w * .5 + " -3 " + w / 2 + ' Z" fill="' + p.sz1 + '" stroke="' + p.k + '" stroke-width="3.6"/></g>';
}
var SA_TEST = "M330 190C326 232 300 262 268 300C238 336 214 380 212 428C212 462 250 470 290 462C330 456 368 438 388 398C406 360 432 326 420 288C410 262 402 250 412 222Z";
var SA_LAB = "M230 394C238 350 314 340 346 378C364 400 360 426 344 442C334 452 327 457 325 465C326 472 338 474 352 477C376 480 392 488 390 498C389 502 384 502 378 502L298 502C280 502 272 488 281 472C286 461 281 453 266 447C240 438 225 420 230 394Z";
var SA_KAR = "M326 300C334 278 374 280 380 308C383 326 371 340 369 351C381 357 397 360 411 363C427 366 436 375 434 388C432 402 414 406 398 402C371 397 343 389 330 372C317 355 320 324 326 300Z";
var SA_FEJ = "M330 200C322 158 346 120 390 117C407 116 418 124 425 137C433 151 447 155 463 155C486 155 502 168 504 187C505 198 500 205 491 209C493 222 483 232 464 235C436 240 404 247 376 245C350 242 334 226 330 200Z";
/* szárny: S váll, E könyök, W csukló, négy ujj */
function saSzarny(g, tavol) {
  var p = SA_SZIN, W = [196, 92];
  var U = [[W, [152, 58], [104, 38], [50, 30]], [W, [130, 82], [42, 92], [-30, 124]], [W, [146, 118], [46, 150], [-28, 230]], [W, [168, 160], [96, 214], [48, 312]]];
  var h = "M292 292C262 262 214 190 196 92C152 58 104 38 50 30Q58 86 -30 124Q34 160 -28 230Q54 232 48 312Q138 268 246 356Z";
  var o = saResz(h, g, "ha" + (tavol ? "t" : ""), { szin: "url(#" + g + "hart)", arny: p.h2, dx: 0, dy: 0, benn:
    /* az ujjak alatti árnyék és a hártya feszülése */
    [["M196 92C130 82 42 92 -30 124C20 118 96 116 196 118Z"], ["M196 92C146 118 46 150 -28 230C24 184 110 146 200 136Z"], ["M196 92C168 160 96 214 48 312C96 240 168 200 206 158Z"], ["M292 292C262 262 214 190 196 92C190 180 220 260 250 340Z"]].map(function (q) { return '<path d="' + q[0] + '" fill="' + p.h3 + '" opacity=".42"/>'; }).join("") +
    saEcset([[60, 44], [92, 58], [120, 76], [150, 84]], 5, "#fff", .5) + saEcset([[4, 150], [40, 150], [70, 144], [100, 134]], 5, "#fff", .45) + saEcset([[8, 224], [46, 216], [84, 194], [120, 168]], 5, "#fff", .4) + saEcset([[76, 290], [120, 268], [160, 262], [206, 282]], 6, "#fff", .4) });
  U.slice().reverse().forEach(function (u) { var c = saCso([u], saW(13, 3)); o += '<path d="' + c.d + '" fill="' + p.b + '" stroke="' + p.k + '" stroke-width="4.4"/>' + saEcset(u.map(function (q) { return [q[0], q[1] - 1.5]; }), 3.4, p.v, .9); });
  /* felkar + alkar egyben: vastag izom, vékony csukló */
  var kar = "M306 306C318 288 300 262 276 246C254 230 236 206 226 172C220 146 214 122 212 98C210 84 196 78 186 86C178 94 182 106 186 120C192 160 200 204 218 238C236 270 262 306 284 318C294 322 302 316 306 306Z";
  o += saResz(kar, g, "sk" + (tavol ? "t" : ""), { vonal: "M296 288C292 270 284 252 276 246C254 230 236 206 226 172C220 146 214 122 212 98C210 84 196 78 186 86C178 94 182 106 186 120C192 160 200 204 218 238C230 262 246 288 262 304", w: 5.4, dx: 6, dy: -4, benn: saEcset([[204, 110], [210, 160], [226, 206], [262, 246]], 7, p.v, .85) });
  o += '<path d="M190 92C178 78 180 56 200 42C198 58 204 70 212 86Z" fill="' + p.sz1 + '" stroke="' + p.k + '" stroke-width="4"/>';
  return o;
}
function saFarokCso() { return saCso([[[256, 420], [196, 486], [100, 498], [32, 456]], [[32, 456], [-20, 424], [-46, 392], [-26, 350]]], function (t) { return 66 * Math.pow(1 - t, .85) + 11; }); }
function saFarok(g) {
  var p = SA_SZIN, c = saFarokCso(), n = c.pts.length - 1, o = "";
  [[.3, 26, 22], [.44, 25, 21], [.57, 22, 19], [.69, 19, 17], [.8, 16, 14]].forEach(function (q) { var m = c.pts[Math.round(q[0] * n)]; o += saPenge(m.x + m.nx * m.w * .9, m.y + m.ny * m.w * .9, Math.atan2(m.ny, m.nx) * 180 / Math.PI + 90, q[1], q[2]).replace("scale", ""); });
  /* a farok vége: szív, mint a mostanin (a gyerek kérése) */
  var v = c.pts[n], f = Math.atan2(v.ty, v.tx) * 180 / Math.PI + 90, H = "M0 8C-14 -10 -44 -24 -40 -52C-37 -74 -10 -76 0 -54C10 -76 37 -74 40 -52C44 -24 14 -10 0 8Z", sziv = '<g transform="translate(' + saN(v.x) + " " + saN(v.y) + ") rotate(" + saN(f - 14) + ')"><path d="' + H + '" fill="' + p.t + '" stroke="' + p.k + '" stroke-width="5.8"/><path d="M0 2C12 -14 37 -26 35 -52C34 -62 28 -67 22 -66C32 -46 14 -22 -8 -8Z" fill="' + p.ts + '" opacity=".85"/>' + saEcset([[-31, -42], [-34, -58], [-24, -66], [-14, -62]], 8, p.t2) + "</g>";
  o += saResz(c.d, g, "fa", { dx: 3, dy: -13, benn: '<path d="' + saCso([[[256, 396], [196, 466], [104, 480], [40, 444]], [[40, 444], [-10, 414], [-34, 388], [-20, 352]]], function (t) { return 11 * (1 - t) + 2; }).d + '" fill="' + p.v + '" opacity=".8"/>' });
  return o + sziv;
}
function saLab(g, tavol) {
  var o = [[352, 494, 14], [370, 495, 12], [386, 496, 10]].map(function (q) { return saKarom(q[0], q[1], 4, 21, 14); });
  var s = saResz(SA_LAB, g, "la" + (tavol ? "t" : ""), { dx: 6, dy: -10, benn: tavol ? "" : '<ellipse cx="296" cy="378" rx="36" ry="15" transform="rotate(8 296 378)" fill="' + SA_SZIN.v + '" opacity=".75" filter="url(#' + g + 'lagy)"/>' });
  s += saEcset([[338, 498], [334, 490], [336, 484], [344, 480]], 4.4) + saEcset([[358, 499], [354, 492], [356, 487], [362, 484]], 4.2);
  if (!tavol) s += saEcset([[328, 462], [316, 462], [304, 456], [298, 446]], 4.6) + saEcset([[334, 384], [344, 396], [346, 412], [338, 424]], 4, SA_SZIN.k, .55);
  return s + o.join("");
}
function saKar(g, tavol) {
  var v = tavol ? "M364 350C381 357 397 360 411 363C427 366 436 375 434 388C432 402 414 406 398 402C371 397 343 389 330 372" : "M380 306C383 326 371 340 369 351C381 357 397 360 411 363C427 366 436 375 434 388C432 402 414 406 398 402C371 397 343 389 330 372C317 355 319 330 324 308";
  return [[431, 377, 8], [430, 390, 24], [418, 400, 44]].map(function (q) { return saKarom(q[0], q[1], q[2], 19, 12); }).join("") +
    saResz(SA_KAR, g, "ka" + (tavol ? "t" : ""), { vonal: v, w: 5.6, dx: 5, dy: -8, benn: tavol ? "" : '<ellipse cx="352" cy="304" rx="17" ry="11" fill="' + SA_SZIN.v + '" opacity=".85" filter="url(#' + g + 'lagy)"/>' + saEcset([[366, 366], [382, 370], [396, 372], [410, 374]], 5, SA_SZIN.v, .8) }) +
    saEcset([[369, 352], [360, 356], [354, 362], [352, 370]], 4.4);
}
/* a has páncéllemezei */
function saHas(g) {
  var p = SA_SZIN, B = saCso([[[374, 214], [364, 252], [372, 290], [364, 330]], [[364, 330], [356, 376], [330, 416], [296, 462]]], saW(1, 1), 24).pts, F = saCso([[[416, 214], [402, 250], [410, 262], [422, 288]], [[422, 288], [434, 326], [408, 360], [390, 400]], [[390, 400], [376, 430], [350, 450], [320, 466]]], saW(1, 1), 16).pts, o = "", N = 10;
  for (var i = N - 1; i >= 0; i--) {
    var b1 = B[Math.round((i + 1) / N * 48)], f1 = F[Math.round((i + 1) / N * 48)], b0 = B[Math.max(0, Math.round(i / N * 48) - 3)], f0 = F[Math.max(0, Math.round(i / N * 48) - 3)], sx = (b1.x + f1.x) / 2, sy = (b1.y + f1.y) / 2 + 12;
    o += '<path d="M' + saN(b0.x) + " " + saN(b0.y) + "L" + saN(f0.x + 8) + " " + saN(f0.y) + "L" + saN(f1.x + 8) + " " + saN(f1.y) + "Q" + saN(sx) + " " + saN(sy) + " " + saN(b1.x) + " " + saN(b1.y) + 'Z" fill="' + p.hass + '" stroke="' + p.k + '" stroke-width="3.4"/>' +
      '<path d="M' + saN(b0.x + 3) + " " + saN(b0.y) + "L" + saN(f0.x + 8) + " " + saN(f0.y) + "L" + saN(f1.x + 8) + " " + saN(f1.y - 8) + "Q" + saN(sx) + " " + saN(sy - 8) + " " + saN(b1.x + 3) + " " + saN(b1.y - 7) + 'Z" fill="' + p.has + '"/>';
  }
  return o;
}
function saSzarv(P, g, w) {
  var p = SA_SZIN, c = saCso([P], function (t) { return w * Math.pow(1 - t, .8) + 1.5; }), a = c.pts[0], o = '<path d="' + c.d.replace("Z", "Q" + saN(a.x - a.tx * w * .55) + " " + saN(a.y - a.ty * w * .55) + " " + saN(a.x + a.nx * a.w) + " " + saN(a.y + a.ny * a.w) + "Z") + '" fill="url(#' + g + 'szarv)" stroke="' + p.k + '" stroke-width="5"/>';
  [.1, .22, .34, .46, .58].forEach(function (t) { var m = c.pts[Math.round(t * 18)], k = c.pts[Math.min(18, Math.round(t * 18) + 1)]; o += '<path d="M' + saN(m.x + m.nx * m.w) + " " + saN(m.y + m.ny * m.w) + "Q" + saN(k.x + k.tx * 5) + " " + saN(k.y + k.ty * 5) + " " + saN(m.x - m.nx * m.w) + " " + saN(m.y - m.ny * m.w) + '" fill="none" stroke="' + p.k + '" stroke-width="3" opacity=".75"/>'; });
  var f = c.pts.slice(1, 12), F = f.map(function (m) { return [m.x + m.nx * m.w * .42, m.y + m.ny * m.w * .42]; });
  return o + saEcset([F[0], F[3], F[7], F[10]], 5, "#fff", .8);
}
function saFej(g, disz) {
  var p = SA_SZIN, o = "";
  o += saSzarv([[404, 128], [392, 88], [362, 72], [324, 52]], g, 27);
  /* fülhártya: három hegyű, a szárny párja */
  o += saResz("M352 164C320 158 292 146 256 132C268 154 268 168 250 188C272 192 280 204 272 232C296 226 322 232 352 240Z", g, "ful", { szin: "url(#" + g + "ful)", arny: p.h2, dx: 0, dy: 0, w: 5.2, benn: '<path d="M352 190C320 186 280 186 250 188C290 196 322 204 352 212Z" fill="' + p.h3 + '" opacity=".4"/>' });
  o += saEcset([[346, 172], [318, 166], [290, 154], [264, 140]], 5) + saEcset([[346, 196], [318, 190], [290, 188], [258, 188]], 5) + saEcset([[346, 220], [324, 214], [300, 216], [278, 226]], 5);
  o += saResz(SA_FEJ, g, "fe", { dx: 4, dy: -10, benn: '<ellipse cx="376" cy="134" rx="34" ry="11" transform="rotate(-12 376 134)" fill="' + p.v + '" opacity=".95" filter="url(#' + g + 'lagy)"/><ellipse cx="470" cy="164" rx="22" ry="6" fill="' + p.v + '" filter="url(#' + g + 'lagy)"/>' });
  /* száj: magabiztos félmosoly, két szemfog */
  o += '<path d="M466 211l5 14l7 -16Z M438 211l4 9l6 -8Z" fill="#fff" stroke="' + p.k + '" stroke-width="3"/>';
  o += saEcset([[494, 206], [462, 216], [428, 216], [404, 192]], 6.6) + saEcset([[396, 196], [402, 194], [408, 190], [410, 184]], 4.4);
  o += saEcset([[482, 182], [484, 172], [492, 172], [496, 178]], 6);
  /* szem: mandula, borostyán, a felső szemhéj lejt az orr felé */
  var sz = "M384 172C392 148 424 150 440 180C428 197 400 198 384 172Z";
  o += '<clipPath id="' + g + 'sz"><path d="' + sz + '"/></clipPath><path d="' + sz + '" fill="#fff" stroke="' + p.k + '" stroke-width="3"/><g clip-path="url(#' + g + 'sz)"><ellipse cx="415" cy="174" rx="16" ry="20" fill="url(#' + g + 'szem)" stroke="' + p.k + '" stroke-width="2.6"/><ellipse cx="417" cy="174" rx="6.4" ry="14" fill="' + p.k + '"/><path d="M380 172C392 146 426 148 444 182L444 172C426 140 390 138 378 166Z" fill="' + p.k + '" opacity=".25" transform="translate(0 7)"/></g><circle cx="409" cy="166" r="5.6" fill="#fff"/><circle cx="423" cy="184" r="2.6" fill="#fff"/>';
  o += '<path d="M376 168C388 140 426 142 446 184C428 160 402 152 384 174C382 170 380 168 376 168Z" fill="' + p.k + '"/>';
  /* szemöldök-páncél */
  o += '<path d="M372 150C392 126 426 132 448 164C426 150 398 146 372 150Z" fill="' + p.s + '" stroke="' + p.k + '" stroke-width="4"/>' + saEcset([[384, 144], [402, 136], [420, 142], [434, 152]], 4, p.v, .9);
  o += disz || "";
  o += saSzarv([[370, 138], [350, 94], [310, 88], [266, 70]], g, 32);
  o += '<path d="M352 176q6 7 12 0M346 190q6 7 12 0M358 190q6 7 12 0M352 204q6 7 12 0M452 166q4 5 8 0M462 172q4 5 8 0" fill="none" stroke="' + p.m + '" stroke-width="3" opacity=".7"/>';
  return o;
}
function saSarkany(szin, H) {
  SA_SZIN = SA_SZINEK[szin || "smaragd"]; H = H || {};
  var p = SA_SZIN, g = "sa" + (++_saId), o = "";
  function gr(id, a, st) { return '<linearGradient id="' + g + id + '" gradientUnits="userSpaceOnUse" ' + a + ">" + st.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"/>'; }).join("") + "</linearGradient>"; }
  o += "<defs>" + gr("test", 'x1="0" y1="110" x2="0" y2="500"', [[0, p.f], [.5, p.b], [1, p.l]]) + gr("hart", 'x1="250" y1="250" x2="0" y2="110"', [[0, p.h2], [.55, p.hk], [1, p.h1]]) + gr("ful", 'x1="350" y1="190" x2="250" y2="180"', [[0, p.h2], [1, p.h1]]) +
    gr("szarv", 'x1="390" y1="130" x2="270" y2="50"', [[0, p.sz2], [.6, p.szk], [1, p.sz1]]) + gr("szem", 'x1="0" y1="154" x2="0" y2="194"', [[0, p.szem2], [1, p.szem1]]) + '<filter id="' + g + 'lagy" filterUnits="userSpaceOnUse" x="-80" y="0" width="620" height="520"><feGaussianBlur stdDeviation="6"/></filter></defs>';
  o += '<g stroke-linejoin="round" stroke-linecap="round">' + saFarok(g) + (H.farok || "");
  o += '<g transform="translate(40 6)">' + saKar(g, true) + (H.kart || "") + '</g><g transform="translate(66 -5)">' + saLab(g, true) + (H.labt || "") + '</g>';
  [[308, 250, -52, 34, 26], [284, 280, -48, 36, 28], [236, 346, -66, 36, 28], [221, 382, -76, 34, 26], [213, 414, -88, 30, 24]].forEach(function (q) { o += saPenge(q[0], q[1], q[2], q[3], q[4]); });
  o += saResz(SA_TEST, g, "te", { benn: saHas(g) + (H.hat || "") + '<path d="M326 214C350 262 396 262 420 236L420 200L326 200Z" fill="' + p.m + '" opacity=".5"/>' });
  o += saLab(g) + '<path d="M262 392q7 8 14 0M276 392q7 8 14 0M269 404q7 8 14 0M283 404q7 8 14 0M276 416q7 8 14 0" fill="none" stroke="' + p.m + '" stroke-width="3" opacity=".7"/>' + (H.lab || "");
  o += saSzarny(g) + (H.szarny || "") + saKar(g) + (H.kark || "") + (H.nyak || "") + (H.vall || "") + (H.medal || "") + '<g transform="translate(344 224) scale(1.16) translate(-344 -218)">' + saFej(g, H.fej) + "</g>";
  return o.replace(/SAX/g, g) + "</g>";
}

/* ════════════ A HAT SAJÁT TÁRGY — mindegyik 10 részlet (a küldetés 10 darabja), közös anyag: arany + parázskő ════════════
   Egy részlet: [réteg, svg, „mit hoztunk” tárgyeset] — ugyanaz a forma, mint a SH_HOLMI (src/sarkany-holmi.js).
   Rétegek: fej (a két szarv közt) · nyak (lánc), medal · hat (a testre vágva) · vall (a közeli kar fölött) · lab, labt · kark, kart ·
   farok · szarny. A „t” végű a túlsó végtag: ugyanaz a koordináta, a végtag csoportja tolja el. A „SAX” az egyedi azonosító helye. */
var SA_K = "#1f1b24", SA_AR = "#f8c93e", SA_ARV = "#fff3b4", SA_ARS = "#c0801c";
function saCsill(x, y, r, f) { var k = r * .26, d = ""; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4 - Math.PI / 2, q = i % 2 ? k * 1.25 : r; d += (i ? "L" : "M") + saN(x + Math.cos(a) * q) + " " + saN(y + Math.sin(a) * q); } return '<path d="' + d + 'Z" fill="' + (f || "#fff3a8") + '" stroke="' + SA_K + '" stroke-width="2.2"/>'; }
function saKo(x, y, r) {   /* parázskő: belülről izzó, csiszolt */
  function q(a, b) { return saN(x + r * a) + " " + saN(y + r * b); }
  return '<path d="M' + q(-1, -.35) + "L" + q(-.5, -1) + "L" + q(.5, -1) + "L" + q(1, -.35) + "L" + q(0, 1.15) + 'Z" fill="#f2412c" stroke="' + SA_K + '" stroke-width="3.8"/><path d="M' + q(-.85, -.32) + "L" + q(-.44, -.85) + "L" + q(-.3, -.3) + "L" + q(0, .85) + 'Z" fill="#ff9a2e"/><path d="M' + q(-.3, -.3) + "L" + q(.35, -.3) + "L" + q(0, .75) + 'Z" fill="#ffe27a"/><path d="M' + q(-.4, -.88) + "L" + q(.4, -.88) + "L" + q(.32, -.36) + "L" + q(-.3, -.36) + 'Z" fill="#ff7a3c"/><circle cx="' + saN(x + r * .42) + '" cy="' + saN(y - r * .62) + '" r="' + saN(r * .17) + '" fill="#fff"/>';
}
function saGomb(x, y, r, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || SA_AR) + '" stroke="' + SA_K + '" stroke-width="3.6"/><circle cx="' + saN(x - r * .3) + '" cy="' + saN(y - r * .34) + '" r="' + saN(r * .3) + '" fill="#fff" opacity=".9"/>'; }
function saArany(d, w) { return '<path d="' + d + '" fill="none" stroke="' + SA_K + '" stroke-width="' + (w + 7) + '"/><path d="' + d + '" fill="none" stroke="' + SA_ARS + '" stroke-width="' + w + '"/><path d="' + d + '" fill="none" stroke="' + SA_AR + '" stroke-width="' + saN(w * .74) + '" transform="translate(0 ' + saN(-w * .13) + ')"/><path d="' + d + '" fill="none" stroke="' + SA_ARV + '" stroke-width="' + saN(w * .24) + '" transform="translate(0 ' + saN(-w * .26) + ')"/>'; }
function saErme(x, y, r, fok) { return '<g transform="translate(' + x + " " + y + ") rotate(" + fok + ')"><circle r="' + r + '" fill="' + SA_AR + '" stroke="' + SA_K + '" stroke-width="3.8"/><circle r="' + saN(r * .66) + '" fill="' + SA_ARV + '" stroke="' + SA_ARS + '" stroke-width="2.4"/><path d="M0 ' + saN(-r * .5) + "Q" + saN(r * .1) + " " + saN(-r * .1) + " " + saN(r * .5) + " 0Q" + saN(r * .1) + " " + saN(r * .1) + " 0 " + saN(r * .5) + "Q" + saN(-r * .1) + " " + saN(r * .1) + " " + saN(-r * .5) + " 0Q" + saN(-r * .1) + " " + saN(-r * .1) + " 0 " + saN(-r * .5) + 'Z" fill="' + SA_ARS + '"/></g>'; }
function saKor(b) { return '<g transform="translate(401 125) rotate(13) scale(1.5)">' + b + "</g>"; }
function saCsucs(x, h, w) { return saKor('<path d="M' + (x - w) + " -3C" + (x - w * .5) + " " + -h * .5 + " " + (x - w * .3) + " " + -h * .7 + " " + x + " " + -h + "C" + (x + w * .3) + " " + -h * .7 + " " + (x + w * .5) + " " + -h * .5 + " " + (x + w) + ' -3Z" fill="' + SA_AR + '" stroke="' + SA_K + '" stroke-width="2.6"/><path d="M' + (x + w * .2) + " -4C" + (x + w * .3) + " " + -h * .4 + " " + (x + w * .1) + " " + -h * .7 + " " + x + " " + -h * .86 + "C" + (x + w * .3) + " " + -h * .6 + " " + (x + w * .5) + " " + -h * .4 + " " + (x + w * .8) + ' -4Z" fill="' + SA_ARS + '" opacity=".75"/>'); }
function saFarokGyuru(t, w) { var c = saFarokCso(), m = c.pts[Math.round(t * (c.pts.length - 1))], k = m.w + 2; return saArany("M" + saN(m.x + m.nx * k) + " " + saN(m.y + m.ny * k) + "Q" + saN(m.x + m.tx * 9) + " " + saN(m.y + m.ty * 9) + " " + saN(m.x - m.nx * k) + " " + saN(m.y - m.ny * k), w); }
function saPikkelySor(y, x0, n, r, f, f2, f3) {
  var o = ""; for (var i = 0; i < n; i++) { var x = x0 + i * r * 1.9, yy = y + 6 * Math.sin(i / (n - 1) * Math.PI);
    function q(a, b) { return saN(x + r * a) + " " + saN(yy + r * b); }
    o += '<path d="M' + q(-1, -.8) + "C" + q(-1, .5) + " " + q(-.45, .9) + " " + q(0, 1.45) + "C" + q(.45, .9) + " " + q(1, .5) + " " + q(1, -.8) + 'Z" fill="' + f + '" stroke="' + SA_K + '" stroke-width="3.2"/><path d="M' + q(0, 1.15) + "C" + q(.4, .75) + " " + q(.8, .4) + " " + q(.8, -.7) + "L" + q(.3, -.7) + 'Z" fill="' + f3 + '" opacity=".75"/><path d="M' + q(-.6, -.6) + "C" + q(-.6, .3) + " " + q(-.35, .55) + " " + q(-.12, .85) + '" fill="none" stroke="' + f2 + '" stroke-width="3.2"/>'; }
  return o;
}
var SA_MELL = "M292 262C326 300 388 304 420 266L446 270L446 340C392 396 300 392 226 350L232 300Z";
function saMell(b) { return '<clipPath id="SAXmell"><path d="' + SA_MELL + '"/></clipPath><g clip-path="url(#SAXmell)">' + b + "</g>"; }
function saLemez(d, f, f2, f3) { return '<path d="' + d + '" fill="' + f + '" stroke="' + SA_K + '" stroke-width="5"/>'; }
var SA_HOLMI = [
  { id: "sa-fej", hely: "fej", nev: "Parázskő-korona", leir: "a két szarva között ül", r: [
    ["fej", saKor('<path d="M-19 -1C-10 5 10 5 19 -1L18 -9C9 -4 -9 -4 -18 -9Z" fill="' + SA_AR + '" stroke="' + SA_K + '" stroke-width="2.6"/><path d="M-14 -3.4C-6 -.8 6 -.8 14 -3.4" fill="none" stroke="' + SA_ARV + '" stroke-width="2"/>'), "egy aranypántot"],
    ["fej", saCsucs(-12, 22, 6.4), "egy koronacsúcsot"], ["fej", saCsucs(12, 22, 6.4), "még egy koronacsúcsot"], ["fej", saCsucs(0, 31, 8), "a legmagasabb csúcsot"],
    ["fej", saKor(saGomb(-12, -23, 3.2)).replace(/stroke-width="3.6"/g, 'stroke-width="2.4"'), "egy aranygömböt"], ["fej", saKor(saGomb(12, -23, 3.2)).replace(/stroke-width="3.6"/g, 'stroke-width="2.4"'), "még egy aranygömböt"],
    ["fej", saKor(saGomb(0, -33, 4)).replace(/stroke-width="3.6"/g, 'stroke-width="2.4"'), "a legnagyobb aranygömböt"],
    ["fej", saKor(saKo(0, -10, 5.4)).replace(/stroke-width="3.8"/g, 'stroke-width="2.2"'), "egy izzó parázskövet"],
    ["fej", saKor(saKo(-11.4, -7, 3) + saKo(11.4, -7, 3)).replace(/stroke-width="3.8"/g, 'stroke-width="1.8"'), "két apró parázskövet"],
    ["fej", saCsill(442, 92, 10) + saCsill(424, 66, 7, "#ffffff"), "egy kis csillogást"]
  ] },
  { id: "sa-nyak", hely: "nyak", nev: "Kincsőrző-nyaklánc", leir: "aranyérmék a nyakában, középen a parázskő-medál", r: [
    ["nyak", saArany("M302 258C322 296 384 312 414 268", 6), "egy aranyláncot"],
    ["nyak", saErme(321, 285, 11, -20), "egy aranyérmét"], ["nyak", saErme(343, 297, 12, 6), "még egy aranyérmét"], ["nyak", saErme(406, 285, 10, 24), "még egy aranyérmét"], ["nyak", saErme(366, 301, 11, 40), "még egy aranyérmét"],
    ["medal", saArany("M382 298L390 309L398 294", 4.4), "egy medálakasztót"],
    ["medal", '<circle cx="390" cy="328" r="22" fill="' + SA_AR + '" stroke="' + SA_K + '" stroke-width="5"/><path d="M390 350A22 22 0 0 0 409 317A24 24 0 0 1 390 350Z" fill="' + SA_ARS + '"/><circle cx="390" cy="328" r="15" fill="' + SA_ARS + '" stroke="' + SA_K + '" stroke-width="2.4"/>', "egy medálkeretet"],
    ["medal", saKo(390, 327, 11.5), "egy izzó parázskövet"],
    ["medal", [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * Math.PI / 4 + .39; return '<circle cx="' + saN(390 + 18.6 * Math.cos(a)) + '" cy="' + saN(328 + 18.6 * Math.sin(a)) + '" r="2.4" fill="' + SA_ARV + '"/>'; }).join(""), "apró aranyszegecseket"],
    ["medal", saCsill(414, 312, 9) + saCsill(368, 344, 7, "#ffffff"), "egy kis csillogást"]
  ] },
  { id: "sa-hat", hely: "hat", nev: "Csillagpikkely-páncél", leir: "fényes pikkelyekből vert mellvért és vállvért", r: [
    ["hat", '<path d="' + SA_MELL + '" fill="#2f3f8f" stroke="' + SA_K + '" stroke-width="5"/>', "egy bársonybélést"],
    ["hat", saMell(saPikkelySor(372, 240, 9, 13, "#4a6fe0", "#b9cdff", "#2f4bb0") + saPikkelySor(350, 228, 10, 13, "#5f86f0", "#cbdaff", "#3a5cc6")), "két sor kék pikkelyt"],
    ["hat", saMell(saPikkelySor(328, 240, 9, 13, "#8a86f5", "#dcdcff", "#5d57cf")), "egy sor lila pikkelyt"],
    ["hat", saMell(saPikkelySor(306, 228, 10, 13, "#b196fb", "#ece2ff", "#8560d8") + saPikkelySor(284, 240, 9, 13, "#d3bdff", "#ffffff", "#a585ec")), "két sor világos pikkelyt"],
    ["hat", saArany("M292 262C326 300 388 304 420 266", 7) + saArany("M226 350C300 392 392 396 446 340", 8), "egy arany szegélyt"],
    ["vall", '<path d="M314 330C312 306 334 296 356 298C380 300 394 318 392 342C368 326 340 324 314 330Z" fill="#5f86f0" stroke="' + SA_K + '" stroke-width="5"/><path d="M324 318C336 308 358 306 374 314" fill="none" stroke="#cbdaff" stroke-width="5"/>', "a vállvért alsó lemezét"],
    ["vall", '<path d="M310 308C306 274 338 262 360 268C386 274 398 296 394 320C370 302 338 300 310 308Z" fill="#a58cf8" stroke="' + SA_K + '" stroke-width="5"/><path d="M378 282C390 294 394 306 394 320C386 314 376 309 366 306C380 304 382 292 378 282Z" fill="#7a5bd6"/><path d="M322 290C328 278 344 274 358 277" fill="none" stroke="#efe6ff" stroke-width="6"/>', "a vállvért felső lemezét"],
    ["vall", saArany("M310 308C338 300 370 302 394 320", 6), "még egy arany szegélyt"],
    ["vall", saKo(352, 290, 10), "egy izzó parázskövet"],
    ["vall", saCsill(286, 330, 10) + saCsill(408, 336, 9) + saCsill(296, 296, 7, "#ffffff"), "három csillagot"]
  ] },
  { id: "sa-lab", hely: "lab", nev: "Mancsperecek", leir: "aranyperec a bokáin és a csuklóin, parázskővel", r: [
    ["lab", saArany("M279 460Q304 476 329 459", 12), "egy aranyperecet a bokájára"], ["labt", saArany("M279 460Q304 476 329 459", 12), "még egyet a másik bokájára"],
    ["kark", saArany("M396 360Q406 382 386 401", 11), "egy aranyperecet a csuklójára"], ["kart", saArany("M412 363Q422 384 404 404", 10), "még egyet a másik csuklójára"],
    ["lab", saKo(305, 466, 9.5), "egy izzó parázskövet"], ["labt", saKo(305, 466, 9.5), "még egy parázskövet"], ["kark", saKo(400, 379, 8), "a harmadik parázskövet"], ["kart", saKo(416, 383, 7.6), "a negyedik parázskövet"],
    ["lab", saGomb(286, 473, 5) + saGomb(324, 471, 5), "apró csengőket"], ["lab", saCsill(338, 444, 9) + saCsill(268, 484, 7, "#ffffff"), "egy kis csillogást"]
  ] },
  { id: "sa-farok", hely: "farok", nev: "Csengős farokmasni", leir: "piros masni három aranygyűrűvel és csengővel", r: (function () {
    var c = saFarokCso(), m = c.pts[Math.round(.5 * (c.pts.length - 1))], q = function (b) { return '<g transform="translate(' + saN(m.x) + " " + saN(m.y - 4) + ') rotate(14) scale(1.75)">' + b + "</g>"; };
    var fel = function (i) { return '<g transform="scale(' + i + ' 1)"><path d="M0 0C8 -16 24 -20 28 -10C30 0 29 10 25 13C15 15 7 9 0 0Z" fill="#f0405f" stroke="' + SA_K + '" stroke-width="2.7"/><path d="M4 3C12 8 20 9 27 4C27 9 26 12 24 11C16 13 9 9 4 3Z" fill="#b81f45"/><path d="M8 -4C13 -11 19 -13 23 -10" fill="none" stroke="#ffb9c6" stroke-width="2.6"/></g>'; };
    var veg = function (i) { return '<g transform="scale(' + i + ' 1)"><path d="M1 3C6 9 8 15 8 23L14 19L20 21C19 13 12 6 5 1Z" fill="#cc2b50" stroke="' + SA_K + '" stroke-width="2.6"/></g>'; };
    return [
      ["farok", saFarokGyuru(.34, 10), "egy aranygyűrűt"], ["farok", saFarokGyuru(.76, 8), "még egy aranygyűrűt"], ["farok", saFarokGyuru(.87, 7), "a legkisebb aranygyűrűt"],
      ["farok", q(veg(-1)), "egy szalagvéget"], ["farok", q(veg(1)), "még egy szalagvéget"], ["farok", q(fel(-1)), "egy fél masnit"], ["farok", q(fel(1)), "a masni másik felét"],
      ["farok", q('<rect x="-7" y="-8" width="14" height="14" rx="5" fill="#ff6a84" stroke="' + SA_K + '" stroke-width="2.6"/><path d="M-3 -4.6Q0 -6 3 -4.6" fill="none" stroke="#ffd0d9" stroke-width="2"/>'), "egy masniközepet"],
      ["farok", q('<path d="M0 5C-8 6 -8 15 -10 19H10C8 15 8 6 0 5Z" fill="' + SA_AR + '" stroke="' + SA_K + '" stroke-width="2.6"/><path d="M3 7C6 9 6 15 9 18H4C5 14 5 10 3 7Z" fill="' + SA_ARS + '"/><circle cx="0" cy="21" r="3" fill="' + SA_ARS + '" stroke="' + SA_K + '" stroke-width="2"/><path d="M-4 9C-5.6 12 -5.6 14 -6 16" fill="none" stroke="' + SA_ARV + '" stroke-width="2.2"/>'), "egy csengőt"],
      ["farok", saCsill(92, 430, 10) + saCsill(-30, 468, 8, "#ffffff"), "egy kis csillogást"]
    ];
  })() },
  { id: "sa-szarny", hely: "szarny", nev: "Csillagfény-szárnyékszer", leir: "aranylánc a szárnya élén, kövekkel és csillagokkal", r: (function () {
    var csepp = function (x, y, h) { return '<path d="M' + x + " " + y + "v" + h + '" stroke="' + SA_K + '" stroke-width="7"/><path d="M' + x + " " + y + "v" + h + '" stroke="' + SA_AR + '" stroke-width="3"/>' + saKo(x, y + h + 8, 9.5); };
    return [
      ["szarny", saArany("M272 250C246 222 222 172 210 112", 7), "egy aranyláncot"], ["szarny", saArany("M186 84C150 57 104 38 56 31", 6), "még egy aranyláncot"],
      ["szarny", '<circle cx="201" cy="98" r="15" fill="' + SA_AR + '" stroke="' + SA_K + '" stroke-width="4.6"/>' + saKo(201, 97, 8.6), "egy csuklóékszert"],
      ["szarny", csepp(146, 62, 13), "egy csüngő követ"], ["szarny", csepp(104, 44, 12), "még egy csüngő követ"],
      ["szarny", saGomb(50, 30, 7.4) + saGomb(-30, 124, 7.4) + saGomb(-28, 230, 7.4) + saGomb(48, 312, 7.4), "négy aranygömböt"],
      ["szarny", saCsill(58, 178, 17), "egy fényes csillagot"], ["szarny", saCsill(128, 226, 15), "még egy csillagot"], ["szarny", saCsill(200, 268, 11) + saCsill(48, 86, 11, "#ffffff"), "két kis csillagot"],
      ["szarny", [[20, 122], [92, 140], [18, 214], [96, 250], [160, 190], [190, 216], [168, 250], [86, 84], [90, 206]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3.4" fill="#fff"/>'; }).join(""), "egy marék csillagport"]
    ];
  })() }
];
var SA_HOLMI_BY = {}; SA_HOLMI.forEach(function (h) { SA_HOLMI_BY[h.id] = h; });
/* a hiányzó részlet halvány, szaggatott lila körvonal (mint a mostani küldetéseknél) */
function saHalvany(s) {
  var sc = /scale\(1\.[57]/.test(s) ? .6 : 1;
  return s.replace(/<clipPath[\s\S]*?<\/clipPath>|<(path|circle|rect) [^>]*\/>/g, function (m, t) {
    if (!t) return m;
    if (m.indexOf('stroke="' + SA_K + '"') < 0) return "";
    m = m.replace(/ (fill|stroke|stroke-width|opacity)="[^"]*"/g, "");
    return m.replace("<" + t, "<" + t + ' fill="none" stroke="#ffffff" stroke-width="' + 6 * sc + '" opacity=".75"') + m.replace("<" + t, "<" + t + ' fill="none" stroke="#6a48b8" stroke-width="' + 3 * sc + '" stroke-dasharray="' + 8 * sc + " " + 7 * sc + '"');
  });
}
/* lista: [azonosító | { id, db }] — db = hány részlet van már kész (alap: mind); a készülő tárgy többi része halványan látszik */
function saHolmiReszek(lista) {
  var H = {};
  (lista || []).forEach(function (t) { var h = SA_HOLMI_BY[t.id || t], db = t.db === undefined ? 10 : t.db;
    h.r.forEach(function (r, i) { if (i >= db) H[r[0]] = (H[r[0]] || "") + saHalvany(r[1]); });
    h.r.forEach(function (r, i) { if (i < db) H[r[0]] = (H[r[0]] || "") + r[1]; }); });
  return H;
}
