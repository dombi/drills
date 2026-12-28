/* ═══ 🐉 KISSÁRKÁNY — CSAK AZ ALAK (3. rajzkör, 2026-12-28) ═══
   A producer: „legyen ugyanúgy menő, mint az unikornis”; amíg az alak nem végleges, nincs tárgy és nincs több szín.
   Képregényes fiatal sárkány: két lábon, kihúzott mellkassal, mint a mostani smaragd, de izmos, éles vonalú.
   Keret: x −70…520, y 0…515, talaj y = 500, jobbra néz. */
var SA_SZIN = { k: "#1f1b24", b: "#5fcf9b", v: "#c0f7db", s: "#2f9d78", m: "#1c6f5c", has: "#ffedc2", hass: "#e9bd78", h1: "#ff9cc2", h2: "#d9487f", h3: "#8f2560",
  t: "#ff6f9f", t2: "#ffc9dc", ts: "#c93a72", sz1: "#fff6dc", sz2: "#e2a83f", szem1: "#ffd84a", szem2: "#ff8a1f" };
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
function saFarok(g) {
  var p = SA_SZIN, c = saCso([[[256, 420], [196, 486], [100, 498], [32, 456]], [[32, 456], [-20, 424], [-46, 392], [-26, 350]]], function (t) { return 66 * Math.pow(1 - t, .85) + 11; }), n = c.pts.length - 1, o = "";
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
function saFej(g) {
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
  o += saSzarv([[370, 138], [350, 94], [310, 88], [266, 70]], g, 32);
  o += '<path d="M352 176q6 7 12 0M346 190q6 7 12 0M358 190q6 7 12 0M352 204q6 7 12 0M452 166q4 5 8 0M462 172q4 5 8 0" fill="none" stroke="' + p.m + '" stroke-width="3" opacity=".7"/>';
  return o;
}
function saSarkany(opt) {
  var p = SA_SZIN, g = "sa" + (++_saId), o = ""; opt = opt || {};
  function gr(id, a, st) { return '<linearGradient id="' + g + id + '" gradientUnits="userSpaceOnUse" ' + a + ">" + st.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"/>'; }).join("") + "</linearGradient>"; }
  o += "<defs>" + gr("test", 'x1="0" y1="110" x2="0" y2="500"', [[0, "#86e6b6"], [.5, p.b], [1, "#49b98a"]]) + gr("hart", 'x1="250" y1="250" x2="0" y2="110"', [[0, p.h2], [.55, "#f56b9e"], [1, p.h1]]) + gr("ful", 'x1="350" y1="190" x2="250" y2="180"', [[0, p.h2], [1, p.h1]]) +
    gr("szarv", 'x1="390" y1="130" x2="270" y2="50"', [[0, p.sz2], [.6, "#ffe3a0"], [1, p.sz1]]) + gr("szem", 'x1="0" y1="154" x2="0" y2="194"', [[0, p.szem2], [1, p.szem1]]) + '<filter id="' + g + 'lagy" filterUnits="userSpaceOnUse" x="-80" y="0" width="620" height="520"><feGaussianBlur stdDeviation="6"/></filter></defs>';
  o += '<g stroke-linejoin="round" stroke-linecap="round">' + saFarok(g);
  o += '<g transform="translate(40 6)">' + saKar(g, true) + '</g><g transform="translate(66 -5)">' + saLab(g, true) + '</g>';
  [[308, 250, -52, 34, 26], [284, 280, -48, 36, 28], [236, 346, -66, 36, 28], [221, 382, -76, 34, 26], [213, 414, -88, 30, 24]].forEach(function (q) { o += saPenge(q[0], q[1], q[2], q[3], q[4]); });
  o += saResz(SA_TEST, g, "te", { benn: saHas(g) + '<path d="M326 214C350 262 396 262 420 236L420 200L326 200Z" fill="' + p.m + '" opacity=".5"/>' });
  o += saLab(g) + '<path d="M262 392q7 8 14 0M276 392q7 8 14 0M269 404q7 8 14 0M283 404q7 8 14 0M276 416q7 8 14 0" fill="none" stroke="' + p.m + '" stroke-width="3" opacity=".7"/>';
  o += saSzarny(g) + saKar(g) + '<g transform="translate(344 224) scale(1.16) translate(-344 -218)">' + saFej(g) + "</g>";
  return o + "</g>";
}
