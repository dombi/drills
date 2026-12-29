/* ============ 6k3b) 🐉✨ A KISSÁRKÁNY VARÁZSALAKJA — választható külső, a régi mellett ============
   Rajz: terv/sarkany-varazsalak-{rajzterv,pozok,ruhak}.html (✅ a producer mindet jóváhagyta, 2026-12-29); a prototípus onnan került át.
   ⛔ NEM CSERE (a producer, 2026-12-29): mindenkinél a régi sárkány marad, amíg a gyerek a varázstükörnél (fantasy.js) át nem
   váltja, és bármikor visszaválthat; akkor a régi kinézete (színe, ruhái) pontosan olyan, mint volt. Mentés: P().leny2.forma =
   "varazs" | "regi" (hiányzik = régi) · P().leny2.vszin = a varázsalak színe (SA_SZINEK) · P().kuld.rajtaV = mi van rajta varázsalakban
   (a régi alaké a kuld.rajta). A váltás semmit nem töröl.
   HOL DŐL EL: a paletta viszi magával az alakot. A lenyPal() a mostani ló sárkányának palettája; ha a gyerek átváltotta, a régi
   paletta másolata + varazs: szín (saPal). A lenyRajz, a lenyNezetRajz és a shKolyokRajz ebből tudja, melyik rajzoló kell, ezért
   az odú, a kert, az ösvény, a bolt, a térkép és a fénykép egyszerre vált. Más gyerek sárkánya (dolgozatok.js) a régi marad.
   ÍZÜLETEK: a régi osztálynevek (sz-test, sz-fej, sz-szem, sz-szarny, sz-farok) + sz-lab, sz-kar; a forgáspont a csoporton (saIz).
   1. kör: alak, mozgás, váltás a tükörnél.
   2. kör: SZÍNVÁLASZTÁS az első átváltozás előtt (saSzinLap: hat szín, egyszer; átfesteni később a sárkány fodrászatában lehet majd) ·
   a RUHÁK (sarkany-varazs-ruha.js) minden pózban, a ládából; a készülő ruha is. A karácsonyi szetthez nincs rajz: az a régi alaké.
   3. kör: a hat saját tárgy a küldetésekben (kuldetes.js kuldKerheto): varázsalakban kéri őket. Ha a gyerek közben visszavált, a
   darabok megvárják (saTukorreVar). */

/* 🔓 nyitva: a producer engedélyével, 2026-12-29. Vészfék: false → mindenki a régi alakot látja, a mentés (szín, ruhák) megmarad */
var SA_NYITVA = true;
var SA_PROBA = /[?&]sarkanyproba\b/.test(location.search);
function saElerheto() { return (SA_NYITVA || SA_PROBA) && fantasyNyitva(); }   /* a tükör is csak a varázsalak megnyílása után van */
function saForma(l) { return (l || lenyTar()).forma === "varazs" && saElerheto() ? "varazs" : "regi"; }
var SA_ALAPSZIN = { menta: "smaragd", levendula: "ametiszt", barack: "opal" };   /* a régi szín (LENY_SZIN) legközelebbi párja: a tükör képén, amíg a gyerek nem választott */
/* a varázsalak palettája: a régi paletta (a tojáshéj, a feliratok, a holmik abból színeződnek) + melyik szín, + vissza a régihez */
var _saPalTar = {};
function saPal(regi, nev, szin) {
  var k = SA_SZINEK[szin] ? szin : SA_ALAPSZIN[nev] || "smaragd", t = nev + ":" + k;
  if (!_saPalTar[t]) { var p = _saPalTar[t] = {}; for (var i in regi) p[i] = regi[i]; p.varazs = k; p.regi = regi; }
  return _saPalTar[t];
}

/* ════════════ A RAJZ (a jóváhagyott prototípus) ════════════ keret: x −70…520, y 0…515, talaj y = 500, jobbra néz */
/* b alap · f fent · l lent · v fény · s árnyék · m mély · has/hass has · h1–h3, hk szárny · t, t2, ts tüske és szív · sz1, szk, sz2 szarv · szem1–2 */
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
/* puha fényfolt: a terv elmosás-szűrője helyett színátmenet (ugyanolyan, de mozgás közben a gyenge gépnek is könnyű) */
function saFeny(g, x, y, rx, ry, op, tr) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (rx + 9) + '" ry="' + (ry + 9) + '"' + (tr ? ' transform="' + tr + '"' : "") + ' fill="url(#' + g + 'feny)" opacity="' + saN2(op * Math.min(1, .45 + ry * .045)) + '"/>'; }
function saN2(x) { return Math.round(x * 100) / 100; }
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
var SA_FAROK = [[[256, 420], [196, 486], [100, 498], [32, 456]], [[32, 456], [-20, 424], [-46, 392], [-26, 350]]];
function saFarokCso(ivek, w) { w = w || 66; return saCso(ivek || SA_FAROK, function (t) { return w * Math.pow(1 - t, .85) + 11; }); }
/* ivek: a farok íve · feny: a hátán futó fénycsík · tuske: [hely 0–1, magasság, szélesség] · w: vastagság a tőnél · o: a tüskék oldala */
function saFarok(g, ivek, feny, tuske, w, o0, nyitott) {
  var p = SA_SZIN, c = saFarokCso(ivek, w), n = c.pts.length - 1, o = "", j = o0 || 1;
  (tuske || [[.3, 26, 22], [.44, 25, 21], [.57, 22, 19], [.69, 19, 17], [.8, 16, 14]]).forEach(function (q) { var m = c.pts[Math.round(q[0] * n)]; o += saPenge(m.x + j * m.nx * m.w * .9, m.y + j * m.ny * m.w * .9, Math.atan2(j * m.ny, j * m.nx) * 180 / Math.PI + 90, q[1], q[2]); });
  /* a farok vége: szív, mint a mostanin (a gyerek kérése) */
  var v = c.pts[n], f = Math.atan2(v.ty, v.tx) * 180 / Math.PI + 90, H = "M0 8C-14 -10 -44 -24 -40 -52C-37 -74 -10 -76 0 -54C10 -76 37 -74 40 -52C44 -24 14 -10 0 8Z", sziv = '<g transform="translate(' + saN(v.x) + " " + saN(v.y) + ") rotate(" + saN(f - 14) + ')"><path d="' + H + '" fill="' + p.t + '" stroke="' + p.k + '" stroke-width="5.8"/><path d="M0 2C12 -14 37 -26 35 -52C34 -62 28 -67 22 -66C32 -46 14 -22 -8 -8Z" fill="' + p.ts + '" opacity=".85"/>' + saEcset([[-31, -42], [-34, -58], [-24, -66], [-14, -62]], 8, p.t2) + "</g>";
  o += saResz(c.d, g, "fa", { vonal: nyitott ? c.egy.replace(/^M(?:[^L]*L){2}/, "M") + c.ketto.replace(/^M(?:[^L]*L){7}/, "M") : c.d, dx: 3, dy: -13, benn: '<path d="' + saCso(feny ? [feny] : [[[256, 396], [196, 466], [104, 480], [40, 444]], [[40, 444], [-10, 414], [-34, 388], [-20, 352]]], function (t) { return 11 * (1 - t) + 2; }).d + '" fill="' + p.v + '" opacity=".8"/>' });
  return o + sziv;
}
/* a farok-tárgyak helye pózonként: iv = a farok íve (üres: oldalról), w = vastagság a tőnél */
var SA_FAROK_P = {
  oldal: { gy: [.34, .76, .87], m: [.5, 14, 1.75], cs: [92, 430, -30, 468] },
  elol: { iv: [[[262, 424], [214, 492], [130, 506], [96, 470]], [[96, 470], [80, 448], [78, 424], [96, 402]]], w: 50, gy: [.37, .79, .89], m: [.58, 24, 1.45], cs: [60, 452, 186, 446] },
  hatul: { iv: [[[300, 404], [296, 474], [372, 520], [448, 484]], [[448, 484], [488, 464], [500, 436], [486, 404]]], w: 56, gy: [.3, .78, .89], m: [.52, -20, 1.55], cs: [512, 462, 420, 446] },
  ul: { iv: [[[262, 470], [190, 502], [104, 500], [54, 474]], [[54, 474], [8, 450], [4, 408], [36, 390]]], w: 58, gy: [.36, .76, .87], m: [.52, 14, 1.6], cs: [84, 442, -10, 468] },
  alszik: { iv: [[[133, 428], [66, 488], [138, 498], [226, 482]], [[226, 482], [258, 475], [286, 474], [314, 466]]], w: 48, gy: [.36, .74, .86], m: [.55, -6, 1.35], cs: [92, 500, 280, 442] },
  repul: { iv: [[[232, 372], [160, 430], [78, 420], [22, 372]], [[22, 372], [-14, 342], [-48, 344], [-76, 372]]], w: 60, gy: [.3, .76, .87], m: [.48, 20, 1.65], cs: [104, 446, -60, 326] }
};
function saLab(g, tavol) {
  var o = [[352, 494, 14], [370, 495, 12], [386, 496, 10]].map(function (q) { return saKarom(q[0], q[1], 4, 21, 14); });
  var s = saResz(SA_LAB, g, "la" + (tavol ? "t" : ""), { dx: 6, dy: -10, benn: tavol ? "" : saFeny(g, 296, 378, 36, 15, .75, "rotate(8 296 378)") });
  s += saEcset([[338, 498], [334, 490], [336, 484], [344, 480]], 4.4) + saEcset([[358, 499], [354, 492], [356, 487], [362, 484]], 4.2);
  if (!tavol) s += saEcset([[328, 462], [316, 462], [304, 456], [298, 446]], 4.6) + saEcset([[334, 384], [344, 396], [346, 412], [338, 424]], 4, SA_SZIN.k, .55);
  return s + o.join("");
}
function saKar(g, tavol) {
  var v = tavol ? "M364 350C381 357 397 360 411 363C427 366 436 375 434 388C432 402 414 406 398 402C371 397 343 389 330 372" : "M380 306C383 326 371 340 369 351C381 357 397 360 411 363C427 366 436 375 434 388C432 402 414 406 398 402C371 397 343 389 330 372C317 355 319 330 324 308";
  return [[431, 377, 8], [430, 390, 24], [418, 400, 44]].map(function (q) { return saKarom(q[0], q[1], q[2], 19, 12); }).join("") +
    saResz(SA_KAR, g, "ka" + (tavol ? "t" : ""), { vonal: v, w: 5.6, dx: 5, dy: -8, benn: tavol ? "" : saFeny(g, 352, 304, 17, 11, .85) + saEcset([[366, 366], [382, 370], [396, 372], [410, 374]], 5, SA_SZIN.v, .8) }) +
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
function saSzarv(P, g, w, elol) {
  var p = SA_SZIN, c = saCso([P], function (t) { return w * Math.pow(1 - t, .8) + 1.5; }), a = c.pts[0], o = '<path d="' + c.d.replace("Z", "Q" + saN(a.x - a.tx * w * .55) + " " + saN(a.y - a.ty * w * .55) + " " + saN(a.x + a.nx * a.w) + " " + saN(a.y + a.ny * a.w) + "Z") + '" fill="url(#' + g + (elol ? "szarve" : "szarv") + ')" stroke="' + p.k + '" stroke-width="5"/>';
  [.1, .22, .34, .46, .58].forEach(function (t) { var m = c.pts[Math.round(t * 18)], k = c.pts[Math.min(18, Math.round(t * 18) + 1)]; o += '<path d="M' + saN(m.x + m.nx * m.w) + " " + saN(m.y + m.ny * m.w) + "Q" + saN(k.x + k.tx * 5) + " " + saN(k.y + k.ty * 5) + " " + saN(m.x - m.nx * m.w) + " " + saN(m.y - m.ny * m.w) + '" fill="none" stroke="' + p.k + '" stroke-width="3" opacity=".75"/>'; });
  var f = c.pts.slice(1, 12), F = f.map(function (m) { return [m.x + m.nx * m.w * .42, m.y + m.ny * m.w * .42]; });
  return o + saEcset([F[0], F[3], F[7], F[10]], 5, "#fff", .8);
}
function saFej(g, disz, alszik) {
  var p = SA_SZIN, o = "";
  o += saSzarv([[404, 128], [392, 88], [362, 72], [324, 52]], g, 27);
  /* fülhártya: három hegyű, a szárny párja */
  o += saResz("M352 164C320 158 292 146 256 132C268 154 268 168 250 188C272 192 280 204 272 232C296 226 322 232 352 240Z", g, "ful", { szin: "url(#" + g + "ful)", arny: p.h2, dx: 0, dy: 0, w: 5.2, benn: '<path d="M352 190C320 186 280 186 250 188C290 196 322 204 352 212Z" fill="' + p.h3 + '" opacity=".4"/>' });
  o += saEcset([[346, 172], [318, 166], [290, 154], [264, 140]], 5) + saEcset([[346, 196], [318, 190], [290, 188], [258, 188]], 5) + saEcset([[346, 220], [324, 214], [300, 216], [278, 226]], 5);
  o += saResz(SA_FEJ, g, "fe", { dx: 4, dy: -10, benn: saFeny(g, 376, 134, 34, 11, .95, "rotate(-12 376 134)") + saFeny(g, 470, 164, 22, 6, 1) });
  /* száj: magabiztos félmosoly, két szemfog */
  o += '<path d="M466 211l5 14l7 -16Z M438 211l4 9l6 -8Z" fill="#fff" stroke="' + p.k + '" stroke-width="3"/>';
  o += saEcset([[494, 206], [462, 216], [428, 216], [404, 192]], 6.6) + saEcset([[396, 196], [402, 194], [408, 190], [410, 184]], 4.4);
  o += saEcset([[482, 182], [484, 172], [492, 172], [496, 178]], 6);
  if (alszik) o += saEcset([[380, 168], [392, 188], [424, 194], [444, 178]], 9) + saEcset([[392, 184], [388, 190], [384, 193], [379, 194]], 4.4) + saEcset([[404, 190], [402, 196], [399, 200], [395, 202]], 4.4) + saEcset([[380, 152], [396, 140], [420, 142], [438, 156]], 6, p.s);
  else {
  /* szem: mandula, borostyán, a felső szemhéj lejt az orr felé */
  var sz = "M384 172C392 148 424 150 440 180C428 197 400 198 384 172Z";
  o += '<g class="sz-szem"><clipPath id="' + g + 'sz"><path d="' + sz + '"/></clipPath><path d="' + sz + '" fill="#fff" stroke="' + p.k + '" stroke-width="3"/><g clip-path="url(#' + g + 'sz)"><ellipse cx="415" cy="174" rx="16" ry="20" fill="url(#' + g + 'szem)" stroke="' + p.k + '" stroke-width="2.6"/><ellipse cx="417" cy="174" rx="6.4" ry="14" fill="' + p.k + '"/><path d="M380 172C392 146 426 148 444 182L444 172C426 140 390 138 378 166Z" fill="' + p.k + '" opacity=".25" transform="translate(0 7)"/></g><circle cx="409" cy="166" r="5.6" fill="#fff"/><circle cx="423" cy="184" r="2.6" fill="#fff"/>';
  o += '<path d="M376 168C388 140 426 142 446 184C428 160 402 152 384 174C382 170 380 168 376 168Z" fill="' + p.k + '"/></g>';
  /* szemöldök-páncél */
  o += '<path d="M372 150C392 126 426 132 448 164C426 150 398 146 372 150Z" fill="' + p.s + '" stroke="' + p.k + '" stroke-width="4"/>' + saEcset([[384, 144], [402, 136], [420, 142], [434, 152]], 4, p.v, .9);
  }
  o += '<path d="M352 176q6 7 12 0M346 190q6 7 12 0M358 190q6 7 12 0M352 204q6 7 12 0M452 166q4 5 8 0M462 172q4 5 8 0" fill="none" stroke="' + p.m + '" stroke-width="3" opacity=".7"/>';
  o += disz || "";
  o += saSzarv([[370, 138], [350, 94], [310, 88], [266, 70]], g, 32);
  return o;
}
var SA_HATTUSKE = [[308, 250, -52, 34, 26], [284, 280, -48, 36, 28], [236, 346, -66, 36, 28], [221, 382, -76, 34, 26], [213, 414, -88, 30, 24]];
function SA_NYAKARNY(p) { return '<path d="M326 214C350 262 396 262 420 236L420 200L326 200Z" fill="' + p.m + '" opacity=".5"/>'; }
/* H: lista ([azonosító | { id, db }]) vagy kész rétegek (saHolmiReszek) · poz: (üres) = oldalról · elol · hatul · ul · alszik · repul */
var SA_H = {};
function saRet(r) { return SA_H[r] || ""; }
/* ízület: a csoport a saját forgáspontjával (a CSS ugyanazokat az osztályokat mozgatja, mint a régi sárkánynál) */
function saIz(cls, x, y, s) { return '<g class="' + cls + '" style="transform-origin:' + x + "px " + y + 'px">' + s + "</g>"; }
function saSarkany(szin, H, poz) {
  SA_SZIN = SA_SZINEK[szin || "smaragd"]; H = SA_H = H || {};
  var p = SA_SZIN, g = "sa" + (++_saId), o = "";
  function gr(id, a, st) { return '<linearGradient id="' + g + id + '" gradientUnits="userSpaceOnUse" ' + a + ">" + st.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"/>'; }).join("") + "</linearGradient>"; }
  o += "<defs>" + gr("test", 'x1="0" y1="110" x2="0" y2="500"', [[0, p.f], [.5, p.b], [1, p.l]]) + gr("hart", 'x1="250" y1="250" x2="0" y2="110"', [[0, p.h2], [.55, p.hk], [1, p.h1]]) + gr("ful", 'x1="350" y1="190" x2="250" y2="180"', [[0, p.h2], [1, p.h1]]) +
    gr("szarv", 'x1="390" y1="130" x2="270" y2="50"', [[0, p.sz2], [.6, p.szk], [1, p.sz1]]) + gr("szarve", 'x1="350" y1="122" x2="410" y2="30"', [[0, p.sz2], [.6, p.szk], [1, p.sz1]]) + gr("fule", 'x1="364" y1="190" x2="460" y2="180"', [[0, p.h2], [1, p.h1]]) + gr("szem", 'x1="0" y1="154" x2="0" y2="194"', [[0, p.szem2], [1, p.szem1]]) + '<radialGradient id="' + g + 'feny"><stop offset="0" stop-color="' + p.v + '"/><stop offset=".45" stop-color="' + p.v + '" stop-opacity=".8"/><stop offset="1" stop-color="' + p.v + '" stop-opacity="0"/></radialGradient></defs>';
  o += '<g stroke-linejoin="round" stroke-linecap="round">';
  if (poz) return (o + { elol: saElol, hatul: saHatul, ul: saUl, alszik: saAlszik, repul: saRepul }[poz](g)).replace(/SAX/g, g) + "</g>";
  o += saIz("sz-farok", 256, 420, saFarok(g) + (H.farok || ""));
  o += '<g transform="translate(40 6)">' + saIz("sz-kar tavol", 352, 304, saKar(g, true) + (H.kart || "")) + '</g><g transform="translate(66 -5)">' + saIz("sz-lab tavol", 284, 396, saLab(g, true) + (H.labt || "")) + '</g>';
  o += saIz("sz-test", 300, 480, SA_HATTUSKE.map(function (q) { return saPenge(q[0], q[1], q[2], q[3], q[4]); }).join("") + saResz(SA_TEST, g, "te", { benn: saHas(g) + (H.hat || "") + SA_NYAKARNY(p) }));
  o += saRet("kop") + saIz("sz-lab", 284, 396, saLab(g) + '<path d="M262 392q7 8 14 0M276 392q7 8 14 0M269 404q7 8 14 0M283 404q7 8 14 0M276 416q7 8 14 0" fill="none" stroke="' + p.m + '" stroke-width="3" opacity=".7"/>' + (H.lab || ""));
  o += saIz("sz-szarny", 292, 292, saSzarny(g) + (H.szarny || "")) + saIz("sz-kar", 352, 304, saKar(g) + (H.kark || "")) + (H.nyak || "") + (H.vall || "") + (H.medal || "") + '<g transform="translate(344 224) scale(1.16) translate(-344 -218)">' + saIz("sz-fej", 346, 226, saFej(g, H.fej)) + "</g>";
  return o.replace(/SAX/g, g) + "</g>";
}

/* ════════════ TOVÁBBI NÉZETEK ÉS PÓZOK — ugyanabból a készletből (szárny, farok, fej, pengék, karmok) ════════════
   elol · hatul · ul · alszik · repul. Ugyanaz a talajvonal (y = 500), ugyanaz a méret, mint oldalról. */
function saTukor(s, x) { return '<g transform="translate(' + 2 * x + ' 0) scale(-1 1)">' + s + "</g>"; }
/* szemből nézett penge: két fele két tónus */
function saPengeElol(x, y, h, w) { var p = SA_SZIN, d = "M" + -w / 2 + " 4C" + -w * .55 + " " + -h * .45 + " " + -w * .12 + " " + -h * .7 + " 0 " + -h + "C" + w * .12 + " " + -h * .7 + " " + w * .55 + " " + -h * .45 + " " + w / 2 + " 4Q0 " + h * .16 + " " + -w / 2 + " 4Z"; return '<g transform="translate(' + x + " " + y + ')"><path d="' + d + '" fill="' + p.t + '" stroke="' + p.k + '" stroke-width="5"/><path d="M0 ' + -h * .84 + "C" + -w * .1 + " " + -h * .6 + " " + -w * .36 + " " + -h * .4 + " " + -w * .3 + ' 1L0 3Z" fill="' + p.t2 + '"/></g>'; }
/* összecsukott szárny: a váll (292, 292)-nél, mint a kitárté */
function saSzarnyCsukva(g) {
  var p = SA_SZIN, h = "M304 306C290 262 256 222 214 200C186 250 150 330 118 412Q150 392 172 420Q192 396 218 412Q236 382 270 384C288 362 300 336 304 306Z", o;
  o = saResz(h, g, "cs", { szin: "url(#" + g + "hart)", arny: p.h2, dx: 0, dy: 0, benn: ["M214 200C200 270 182 350 172 420L200 404C204 330 214 260 224 212Z", "M214 200C226 270 228 340 218 412L246 392C250 330 240 260 226 214Z", "M304 306C300 340 288 366 270 384C276 330 262 260 232 212Z"].map(function (d) { return '<path d="' + d + '" fill="' + p.h3 + '" opacity=".42"/>'; }).join("") + saEcset([[190, 270], [172, 320], [152, 360], [138, 394]], 5, "#fff", .45) + saEcset([[212, 290], [208, 330], [202, 364], [196, 396]], 5, "#fff", .4) });
  [[[214, 200], [226, 270], [228, 340], [218, 412]], [[214, 200], [200, 270], [182, 350], [172, 420]], [[214, 200], [186, 250], [150, 330], [118, 412]]].forEach(function (u) { o += '<path d="' + saCso([u], saW(12, 3)).d + '" fill="' + p.b + '" stroke="' + p.k + '" stroke-width="4.4"/>'; });
  var kar = "M320 322C322 292 300 246 262 214C246 200 228 188 212 186C200 188 198 202 208 212C240 232 262 268 274 306C280 326 292 338 306 336C314 334 320 330 320 322Z";
  o += saResz(kar, g, "ck", { vonal: "M318 306C312 278 294 240 262 214C246 200 228 188 212 186C200 188 198 202 208 212C240 232 262 268 272 300", w: 5.4, dx: -4, dy: 6, benn: saEcset([[222, 194], [258, 216], [286, 250], [300, 288]], 7, p.v, .85) });
  return o + '<path d="M212 190C196 184 186 166 194 146C204 160 214 166 226 172Z" fill="' + p.sz1 + '" stroke="' + p.k + '" stroke-width="4"/>';
}
/* ── SZEMBŐL ── */
function saSzemElol(g, m) {   /* m = 1 jobb oldali, −1 bal oldali szem (a fénypötty mindkettőn ugyanott) */
  var p = SA_SZIN, X = function (d) { return m > 0 ? d : d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, function (_, x, y) { return 600 - x + " " + y; }); }, id = g + "se" + (m > 0 ? "j" : "b"), cx = 300 + m * 45;
  var sz = X("M319 180C322 150 360 142 380 168C372 196 332 200 319 180Z");
  return '<g class="sz-szem"><clipPath id="' + id + '"><path d="' + sz + '"/></clipPath><path d="' + sz + '" fill="#fff" stroke="' + p.k + '" stroke-width="3"/><g clip-path="url(#' + id + ')"><ellipse cx="' + cx + '" cy="175" rx="16" ry="20" fill="url(#' + g + 'szem)" stroke="' + p.k + '" stroke-width="2.6"/><ellipse cx="' + (cx - m) + '" cy="175" rx="6.2" ry="14" fill="' + p.k + '"/></g><circle cx="' + (cx - 6) + '" cy="167" r="5.6" fill="#fff"/><circle cx="' + (cx + 7) + '" cy="185" r="2.6" fill="#fff"/>' +
    '<path d="' + X("M313 183C314 144 362 132 389 167C364 147 326 152 319 181C318 185 314 186 313 183Z") + '" fill="' + p.k + '"/></g><path d="' + X("M314 152C330 126 368 120 394 146C368 137 338 138 314 152Z") + '" fill="' + p.s + '" stroke="' + p.k + '" stroke-width="4"/>' +
    '<path d="' + X("M334 139C346 130 364 129 378 135") + '" fill="none" stroke="' + p.v + '" stroke-width="3.6"/>';
}
var SA_FUL_E = "M366 176C398 164 424 150 452 134C442 156 444 170 464 190C440 196 432 208 440 236C414 230 392 236 362 240Z";
function saFulElol(g) { var p = SA_SZIN; return saResz(SA_FUL_E, g, "fue", { szin: "url(#" + g + "fule)", arny: p.h2, dx: 0, dy: 0, w: 5.2 }) + saEcset([[370, 184], [398, 174], [424, 160], [446, 142]], 5) + saEcset([[370, 206], [398, 198], [428, 192], [458, 191]], 5) + saEcset([[370, 226], [392, 218], [416, 220], [434, 230]], 5); }
var SA_FEJ_E = "M300 100C346 100 380 122 388 156C393 180 388 200 372 212C366 240 338 258 300 258C262 258 234 240 228 212C212 200 207 180 212 156C220 122 254 100 300 100Z";
function saFejElol(g) {
  var p = SA_SZIN, f = saFulElol(g), o = saTukor(f, 300) + f;
  o += saResz(SA_FEJ_E, g, "fee", { dx: 0, dy: -10, benn: saFeny(g, 300, 116, 46, 11, .95) + '<path d="M246 214C246 188 272 180 300 180C328 180 354 188 354 214C354 238 330 246 300 246C270 246 246 238 246 214Z" fill="' + p.f + '"/>' + saFeny(g, 300, 188, 30, 6, 1) });
  o += saSzemElol(g, -1) + saSzemElol(g, 1);
  o += '<path d="M260 226l6 14l6 -10Z M340 226l-6 14l-6 -10Z" fill="#fff" stroke="' + p.k + '" stroke-width="3"/>';
  o += '<path d="M236 203C246 228 274 236 300 229C326 236 354 228 364 203" fill="none" stroke="' + p.k + '" stroke-width="6"/><path d="M229 206q5 -6 12 -4M371 206q-5 -6 -12 -4" fill="none" stroke="' + p.k + '" stroke-width="4.4"/>';
  o += saEcset([[276, 204], [278, 194], [286, 194], [290, 201]], 6) + saEcset([[324, 204], [322, 194], [314, 194], [310, 201]], 6);
  o += '<path d="M294 128q6 7 12 0M286 140q6 7 12 0M302 140q6 7 12 0M294 152q6 7 12 0M222 190q6 6 12 0M366 190q6 6 12 0" fill="none" stroke="' + p.m + '" stroke-width="3" opacity=".7"/>';
  var sz = saSzarv([[348, 116], [366, 78], [392, 62], [414, 18]], g, 31, 1);
  return o + saRet("fej") + saTukor(sz, 300) + sz;
}
var SA_TEST_E = "M262 236C258 268 238 280 226 306C214 340 222 392 240 426C256 456 344 456 360 426C378 392 386 340 374 306C362 280 342 268 338 236Z";
var SA_KAR_E = "M352 296C374 284 398 298 402 326C404 348 410 358 406 376C402 398 388 410 372 409C354 408 348 394 353 381C360 368 368 360 366 346C362 330 350 318 352 296Z";
var SA_LAB_E = "M318 424C322 392 370 378 394 404C410 424 404 452 386 466C382 476 394 482 400 491C404 500 398 505 388 505L330 505C318 505 313 495 320 485C328 474 330 466 325 456C318 444 315 436 318 424Z";
function saKarElol(g) { return [[356, 404, 100], [370, 409, 90], [384, 405, 78]].map(function (q) { return saKarom(q[0], q[1], q[2], 19, 12); }).join("") + saResz(SA_KAR_E, g, "kae", { vonal: "M352 318C356 330 364 340 366 346C368 360 360 368 353 381C348 394 354 408 372 409C388 410 402 398 406 376C410 358 404 348 402 326C400 308 388 294 374 291", w: 5.6, dx: 4, dy: -8, benn: saFeny(g, 380, 308, 14, 11, .85) }) + saEcset([[366, 346], [374, 350], [380, 356], [382, 364]], 4.4); }
function saLabElol(g, hat) {
  return saResz(SA_LAB_E, g, "lae", { dx: 4, dy: -10, benn: saFeny(g, 362, 404, 24, 11, .75) }) + (hat ? "" : saEcset([[346, 502], [343, 495], [344, 490], [348, 485]], 4.4) + saEcset([[370, 502], [371, 495], [370, 490], [367, 485]], 4.4) +
    [[334, 500, 96], [357, 502, 90], [381, 500, 82]].map(function (q) { return saKarom(q[0], q[1], q[2], 14, 14); }).join("")) + '<path d="M356 418q6 7 12 0M348 430q6 7 12 0M364 430q6 7 12 0" fill="none" stroke="' + SA_SZIN.m + '" stroke-width="3" opacity=".7"/>';
}
function saHasElol(g) {
  var p = SA_SZIN, o = "", N = 9, Y = function (i) { return 244 + i * 23.5; }, W = function (y) { var t = (y - 244) / 212; return 31 + 26 * Math.sin(Math.PI * Math.min(1, t * 1.02)); };
  for (var i = N - 1; i >= 0; i--) { var a = Y(i) - 8, b = Y(i + 1), wa = W(a), wb = W(b); function lap(q, le) { return "M" + saN(300 - wa + q) + " " + a + "L" + saN(300 + wa - q) + " " + a + "L" + saN(300 + wb - q) + " " + saN(b - le) + "Q300 " + saN(b + 13 - le) + " " + saN(300 - wb + q) + " " + saN(b - le) + "Z"; }
    o += '<path d="' + lap(0, 0) + '" fill="' + p.hass + '" stroke="' + p.k + '" stroke-width="3.4"/><path d="' + lap(3, 8) + '" fill="' + p.has + '"/>'; }
  return o;
}
/* a kitárt szárny a hátközép két oldalán: (bal) és tükrözve (jobb) */
function saSzarnyPar(g, y) { var s = '<g transform="translate(262 ' + y + ') rotate(-7) scale(.8) translate(-292 -292)">' + saIz("sz-szarny", 292, 292, saSzarny(g) + saRet("szarny")) + "</g>"; return s + saTukor(s, 300); }
function saElol(g) {
  var p = SA_SZIN, k = saKarElol(g), l = saLabElol(g);
  return saIz("sz-farok", 262, 424, saFarok(g, [[[262, 424], [214, 492], [130, 506], [96, 470]], [[96, 470], [80, 448], [78, 424], [96, 402]]], [[262, 408], [210, 474], [136, 488], [106, 458]], [[.36, 22, 19], [.5, 20, 17], [.63, 17, 15], [.75, 14, 12]], 50) + saRet("farok")) + saSzarnyPar(g, 300) + saRet("kop") +
    saIz("sz-test", 300, 480, saResz(SA_TEST_E, g, "tee", { dx: 0, dy: -9, benn: saHasElol(g) + saRet("hat") + '<path d="M250 236C262 284 338 284 350 236Z" fill="' + p.m + '" opacity=".5"/>' })) + saTukor(l, 300) + l + saRet("lab") + saTukor(k, 300) + k + saRet("kark") + saRet("nyak") + saRet("vall") + saRet("medal") + '<g transform="translate(300 252) scale(1.12) translate(-300 -252)">' + saIz("sz-fej", 300, 246, saFejElol(g)) + "</g>";
}
/* ── HÁTULRÓL ── */
function saFejHatul(g) {
  var p = SA_SZIN, f = saFulElol(g), sz = saSzarv([[344, 122], [362, 84], [390, 68], [412, 24]], g, 31, 1);
  return saTukor(f, 300) + f + saTukor(sz, 300) + sz + saResz("M300 100C346 100 380 122 388 156C393 186 384 214 362 232C344 246 326 250 300 250C274 250 256 246 238 232C216 214 207 186 212 156C220 122 254 100 300 100Z", g, "feh", { dx: 0, dy: -10, benn: saFeny(g, 300, 118, 48, 11, .95) }) +
    '<path d="M238 150q6 7 12 0M230 163q6 7 12 0M246 163q6 7 12 0M350 150q6 7 12 0M342 163q6 7 12 0M358 163q6 7 12 0" fill="none" stroke="' + p.m + '" stroke-width="3" opacity=".7"/>' + saPengeElol(300, 146, 34, 24) + saPengeElol(300, 186, 38, 28) + saPengeElol(300, 228, 40, 30);
}
function saHatul(g) {
  var p = SA_SZIN, k = saKarElol(g), l = saLabElol(g, true);
  return saTukor(k, 300) + k + saRet("kark") + saRet("vall") + saTukor(l, 300) + l + saRet("lab") + saResz(SA_TEST_E, g, "teh", { dx: 0, dy: -9, benn: '<path d="M250 236C262 284 338 284 350 236Z" fill="' + p.m + '" opacity=".4"/>' + saEcset([[262, 330], [254, 356], [254, 382], [264, 404]], 5, p.s) + saEcset([[338, 330], [346, 356], [346, 382], [336, 404]], 5, p.s) + saRet("hat") }) +
    [[300, 292, 40, 30], [300, 332, 40, 31], [300, 372, 38, 30]].map(function (q) { return saPengeElol(q[0], q[1], q[2], q[3]); }).join("") +
    saIz("sz-farok", 300, 404, saFarok(g, [[[300, 404], [296, 474], [372, 520], [448, 484]], [[448, 484], [488, 464], [500, 436], [486, 404]]], [[300, 404], [310, 462], [376, 500], [440, 470]], [[.52, 21, 18], [.65, 18, 16], [.78, 15, 13]], 56, -1)) + '<path d="M270 392C280 380 320 380 330 392C334 410 328 420 322 428C310 418 290 414 276 420C270 412 268 402 270 392Z" fill="' + p.b + '"/>' + saPengeElol(300, 410, 34, 28) + saRet("farok") +
    saRet("kop") + saSzarnyPar(g, 304) + saRet("zsak") + saRet("nyak") + '<g transform="translate(300 252) scale(1.12) translate(-300 -252)">' + saIz("sz-fej", 300, 246, saFejHatul(g) + saRet("fej")) + "</g>";
}
/* ── ÜLVE: a törzs lejjebb, összecsukott szárny, a farok a földön ── */
var SA_LAB_U = "M224 440C232 392 312 380 348 416C366 438 364 460 354 474C370 476 386 480 396 487C404 494 402 503 392 503L274 503C240 502 218 478 224 440Z";
function saLabUl(g, tavol) {
  return saResz(SA_LAB_U, g, "lu" + (tavol ? "t" : ""), { dx: 6, dy: -10, benn: tavol ? "" : saFeny(g, 292, 414, 38, 14, .75, "rotate(8 292 414)") }) + saEcset([[356, 474], [336, 472], [314, 476], [298, 486]], 5) + saEcset([[350, 501], [346, 495], [348, 489], [354, 485]], 4.4) + saEcset([[370, 502], [366, 496], [368, 491], [373, 488]], 4.2) +
    [[364, 497, 14], [381, 498, 12], [396, 498, 10]].map(function (q) { return saKarom(q[0], q[1], 4, 20, 14); }).join("") + (tavol ? "" : '<path d="M256 432q7 8 14 0M270 432q7 8 14 0M263 444q7 8 14 0M277 444q7 8 14 0M270 456q7 8 14 0" fill="none" stroke="' + SA_SZIN.m + '" stroke-width="3" opacity=".7"/>');
}
function saUl(g) {
  var p = SA_SZIN;
  return saFarok(g, [[[262, 470], [190, 502], [104, 500], [54, 474]], [[54, 474], [8, 450], [4, 408], [36, 390]]], [[262, 452], [190, 484], [110, 482], [62, 460]], [[.3, 22, 19], [.44, 21, 18], [.57, 18, 16], [.7, 16, 14]], 58) + saRet("farok") +
    '<g transform="translate(36 40)">' + saKar(g, true) + saRet("kart") + '</g><g transform="translate(58 -4)">' + saLabUl(g, true) + saRet("labt") + "</g>" + '<g transform="translate(0 34)">' + SA_HATTUSKE.slice(0, 4).map(function (q) { return saPenge(q[0], q[1], q[2], q[3], q[4]); }).join("") + saResz(SA_TEST, g, "teu", { benn: saHas(g) + saRet("hat") + SA_NYAKARNY(p) }) + saRet("kop") + "</g>" + saLabUl(g) + saRet("lab") + '<g transform="translate(0 34)">' + saSzarnyCsukva(g) + saRet("szarny") + saRet("zsak") + saKar(g) + saRet("kark") + saRet("nyak") + saRet("vall") + saRet("medal") + '<g transform="translate(344 224) scale(1.16) translate(-344 -218)">' + saFej(g, saRet("fej")) + "</g></g>";
}
/* ── ALVÁS: összegömbölyödve, a feje a mancsán, a farka maga elé kanyarodik ── */
function saAlszik(g) {
  var p = SA_SZIN, T = "M96 462C84 396 138 344 222 336C306 328 384 352 416 408C436 446 420 502 372 503L150 503C118 503 102 490 96 462Z";
  return saIz("sz-test", 270, 503, (SA_H.takar ? "" : [[128, 372, -52, 30, 25], [168, 346, -32, 34, 27], [216, 334, -12, 34, 28]].map(function (q) { return saPenge(q[0], q[1], q[2], q[3], q[4]); }).join("")) + saRet("zsak") +
    saResz(T, g, "tea", { dx: 6, dy: -12, benn: '<path d="M330 503C300 470 350 430 424 440L430 503Z" fill="' + p.m + '" opacity=".28"/>' + saRet("hat") }) +
    '<g transform="translate(-74 -14)">' + saLabUl(g) + saRet("lab") + "</g>" + saRet("kop") +
    '<g transform="translate(336 408) rotate(6) scale(.76) translate(-304 -310)">' + saSzarnyCsukva(g) + saRet("szarny") + "</g>") +
    /* a mellső mancs a feje alatt */
    [[520, 486, 4], [521, 495, 10]].map(function (q) { return saKarom(q[0], q[1], q[2], 18, 12); }).join("") + saResz("M372 470C400 452 470 462 504 474C526 480 528 502 506 503L380 503C360 502 354 482 372 470Z", g, "kaa", { w: 5.6, dx: 3, dy: -8 }) + saRet("kark") + saRet("nyak") + saRet("medal") +
    '<g transform="translate(402 470) rotate(5) scale(1.12) translate(-352 -240)">' + saFej(g, saRet("fej"), true) + "</g>" +
    saFarok(g, [[[133, 428], [66, 488], [138, 498], [226, 482]], [[226, 482], [258, 475], [286, 474], [314, 466]]], [[112, 448], [84, 474], [146, 482], [222, 471]], [], 48, 1, true) + (SA_H.takar ? '<clipPath id="' + g + 'tk"><path d="M0 200H230L178 470V500H0Z"/></clipPath><g clip-path="url(#' + g + 'tk)">' + saRet("kop") + "</g>" : "") + saRet("farok");   /* a köpeny-takaró alól bújik ki a farok */
}
/* ── REPÜLÉS: előredőlt test, két kitárt szárny, hátranyúló farok, lógó lábak ── */
function saRepul(g) {
  var p = SA_SZIN, F = "rotate(40 320 330)", lab = "rotate(44 284 402)";
  return '<g transform="translate(378 268) rotate(26) scale(.84) translate(-292 -292)">' + saIz("sz-szarny tavol", 292, 292, saSzarny(g, true) + saRet("szarny") + '<path d="M292 292C262 262 214 190 196 92C152 58 104 38 50 30Q58 86 -30 124Q34 160 -28 230Q54 232 48 312Q138 268 246 356Z" fill="' + p.h3 + '" opacity=".34"/>') + "</g>" +
    saIz("sz-farok", 232, 372, saFarok(g, [[[232, 372], [160, 430], [78, 420], [22, 372]], [[22, 372], [-14, 342], [-48, 344], [-76, 372]]], [[232, 356], [160, 412], [84, 402], [30, 358]], [[.26, 24, 20], [.4, 23, 19], [.53, 20, 17], [.66, 17, 15], [.79, 14, 12]], 60) + saRet("farok")) +
    '<g transform="' + F + '"><g transform="translate(40 6) rotate(-34 360 330)">' + saIz("sz-kar tavol", 352, 304, saKar(g, true) + saRet("kart")) + '</g><g transform="translate(38 -14) ' + lab + '">' + saIz("sz-lab tavol", 284, 396, saLab(g, true) + saRet("labt")) + "</g>" + SA_HATTUSKE.slice(0, 5).map(function (q) { return saPenge(q[0], q[1], q[2], q[3], q[4]); }).join("") +
    saResz(SA_TEST, g, "ter", { benn: saHas(g) + saRet("hat") }) + saRet("kop") + '<g transform="' + lab + '">' + saIz("sz-lab", 284, 396, saLab(g) + saRet("lab")) + "</g></g>" +
    '<g transform="translate(322 284) rotate(12) translate(-292 -292)">' + saIz("sz-szarny", 292, 292, saSzarny(g) + saRet("szarny")) + '</g><g transform="' + F + '"><g transform="rotate(-26 350 320)">' + saKar(g) + saRet("kark") + saRet("vall") + "</g>" + saRet("nyak") + saRet("medal") + "</g>" +
    '<g transform="translate(410 262) rotate(4) scale(1.16) translate(-344 -218)">' + saIz("sz-fej", 346, 226, saFej(g, saRet("fej"))) + "</g>";
}

/* ════════════ A JÁTÉKBAN: ugyanaz a mérték, mint a régi fiókáé (talp y = 0, jobbra néz, ≈ 100 egység magas) ════════════ */
var SA_MERET = 0.21, SA_VB = "-90 -112 160 124";   /* SA_VB: a kártyák kerete (sarkany-holmi.js shVb) */
/* pózonként a rajz melyik pontja kerül a (0, 0) talppontra */
var SA_KOZEP = { oldal: [320, 500], elol: [300, 500], hatul: [300, 500], ul: [300, 502], alszik: [282, 503], repul: [345, 500] };
/* az orr (tüsszentés, tűz) a játék mértékében, nézetenként */
var SA_ORR = { oldal: [45, -65], elol: [0, -62], repul: [54, -53] };
/* a lenyRajz alakjai → póz + méret (a „nagy” nincs átrajzolva: az a felnövéssel együtt szünetel, LENY_NAP.kolyok) */
var SA_ALAK = { fioka: ["", 1], kolyok: ["", 1.6], fAlvo: ["alszik", 0.8], alvo: ["alszik", 1.15] };
function saTest(p, poz, ruhak) {   /* a rajz a játék mértékében; a pózváltás (saPozValt) ezt cseréli. ruhak: [{ id, n, uj }] (saRuhaLista) */
  var K = SA_KOZEP[poz || "oldal"];
  return '<g class="sa-alak" transform="scale(' + SA_MERET + ") translate(" + -K[0] + " " + -K[1] + ')">' + saSarkany(p.varazs, saHolmiReszek(ruhak, poz), poz) + "</g>";
}
/* a tüsszentés szikrái és a buborékok (lenyTusszent, lenyKiserOrom ugyanúgy megtalálja) */
function saOrr(nezet) {
  var o = SA_ORR[nezet] || SA_ORR.oldal, e = nezet === "elol", s = '<g class="ln-szikra" data-szikra="1" transform="translate(' + o[0] + " " + o[1] + ')">' +
    (e ? [[0, 10, 5, "#ffd24d"], [9, 6, 4, "#f6a5c0"], [-9, 7, 3.4, "#9ec9f0"], [4, 15, 3, "#fff"]] : [[10, -6, 5, "#ffd24d"], [16, 4, 4, "#f6a5c0"], [6, 8, 3.4, "#9ec9f0"], [18, -12, 3, "#fff"]]).map(function (c) { return lnCsillag(c[0], c[1], c[2], c[3]); }).join("") + "</g>";
  for (var j = 0; j < 3; j++) s += '<circle class="ln-buborek" data-bub="' + j + '" cx="' + (o[0] + (e ? 0 : 4)) + '" cy="' + (o[1] - (e ? 0 : 4)) + '" r="' + (4 + j * 1.5) + '" fill="#e8f6ff" fill-opacity=".55" stroke="#9ec9f0" stroke-width="1.2"/>';
  return s;
}
function saBurok(p, nezet, cls, belso, ruhak) { return '<g class="sarkany varazs ' + (cls || "") + '" data-alak="fioka" data-ruhak="' + saRuhaKod(ruhak) + '"' + (nezet ? ' data-nezet="' + nezet + '"' : "") + ">" + belso + "</g>"; }
/* a lenyRajz párja. A kísérő (cls: kiser) repül: a jóváhagyott repülő pózban */
function saLenyRajz(fazis, p, extra) {
  var A = SA_ALAK[fazis], cls = extra && extra.cls || "", ruhak = extra && extra.ruhak, poz = !A[0] && /\b(kiser|repul)\b/.test(cls) ? "repul" : A[0];
  var s = saBurok(p, "", cls, saTest(p, poz, ruhak) + (poz === "alszik" ? "" : saOrr(poz || "oldal")), ruhak);
  return A[1] === 1 ? s : '<g transform="scale(' + A[1] + ')">' + s + "</g>";
}
/* a lenyNezetRajz párja: szemből, hátulról (a fordulás és a pörgés köztes képe) */
function saNezetRajz(nezet, p, opt) { return saBurok(p, nezet, opt && opt.cls, saTest(p, nezet, opt && opt.ruhak) + (nezet === "elol" ? saOrr("elol") : ""), opt && opt.ruhak); }
/* röptében (lenyRepul: elröppenés, a tetőablakhoz) a repülő póz, leszállva az álló */
function saPozValt(sa, poz) {
  var a = sa.querySelector(".sa-alak"), p = lenyPal();
  if (a && p.varazs) a.outerHTML = saTest(p, poz, saRuhaOlvas(sa));
}

/* ── a bolti kölyök (kolyok-mozdul.js KolyokFig): a saját karja mozog, a forgáspontok a rajz mértékében; SA_KM_KAR = a „lefelé” állás.
   SA_KM_POZ: ahol a hosszabb kar vagy a nagyobb szárny más szöget kíván, mint a régi alaknál (a mancs az arca elé kerülne) */
var SA_KM_PIVOT = { fej: [346, 226], szarny: [292, 292], farok: [256, 420], kar: [352, 304] }, SA_KM_KAR = 30;
var SA_KM_POZ = { koszon: { kar: -25, szarny: 4 }, orul: { kar: -28, szarny: 10 }, gondol: { kar: -30 }, mancs: { kar: -5 }, visszatol: { kar: 0 }, celoz: { kar: -30 }, dob: { kar: -8 } };

/* ════════════ A VARÁZSTÜKÖRNÉL (fantasy.js ufTukorNyit, ufLoValaszt): a sárkány sora — két kép, a gyerek koppint ════════════ */
function saItthon() { return ["fioka", "otthon", "kolyok"].indexOf(lenyOduMod()) >= 0; }
function saTukorSor(host) {
  if (!saElerheto() || !saItthon()) return;
  szolJart("U5");   /* 🦄 látta, hogy választhat: az unikornis már nem szól róla, és az odú fénye kialszik (szol.js) */
  var l = lenyTar(), most = saForma(l), nev = l.nev || "a kissárkány", regi = lenyRegiPal(), sor = el("div", "uf-tukor-sor sa-tukor-sor");
  host.appendChild(el("div", "uf-tukor-cim sa-tukor-cim", "🐉 És " + nev + "? Koppints arra, amelyik legyen!"));
  [["regi", "Eredeti alakja", regi], ["varazs", "✨ Varázsalakja", saPal(regi, lenyPalNev(), l.vszin)]].forEach(function (a) {
    var b = el("button", "uf-tukor-kartya kicsi" + (a[0] === most ? " most" : ""));
    b.setAttribute("data-forma", a[0]);
    b.innerHTML = '<svg viewBox="-88 -108 160 118" xmlns="http://www.w3.org/2000/svg"><ellipse cx="0" cy="1" rx="34" ry="5" fill="#3b2f66" opacity=".14"/>' + shKolyokRajz(a[2], { lista: kuldRajta(false, a[0]) }) + "</svg>" +
      '<span class="uf-tukor-nev">' + a[1] + "</span>" + (a[0] === most ? '<span class="uf-tukor-most">✓ Most ilyen</span>' : "");
    b.onclick = function () {
      hangGomb();
      if (a[0] === "varazs" && !SA_SZINEK[l.vszin]) { saSzinLap(); return; }   /* az első átváltozás előtt a gyerek választ színt */
      $("odu-lap").hidden = true;
      if (a[0] !== saForma()) saAtvaltozik(a[0]);
      oduUniHaza();
    };
    sor.appendChild(b);
  });
  host.appendChild(sor);
  host.appendChild(el("div", "uf-tukor-al", "Bármikor visszaváltozhat, itt, a tükörnél."));
}
/* 🦄 az újdonság mondatához (szol.js U5): itthon van a kissárkánya, a tükör a falon, és még egyik unikornisánál sem váltott */
function saUjE() { return saElerheto() && ufTukorLatszik() && saItthon() && !szolBarmelyik(function (p) { return !!(p.leny2 || {}).forma; }); }
/* a mondatra koppintott: az odúban a tükör lüktet, és felirat mondja, mit tegyen */
function saTukorhoz() {
  szolOdu();
  saTukorFeny("🪞 Koppints a tükörre!");
}
function saTukorFeny(felirat) {
  var t = document.getElementById("odu-t-tukor"); if (!t || document.querySelector(".leny-fedo:not([hidden])")) return;   /* a bezárt fedőlap rejtve ott marad az oldalon */
  t.classList.add("bemutat-ragyog"); setTimeout(function () { t.classList.remove("bemutat-ragyog"); }, 8000);
  ufHivo(felirat, 9000);
}
/* a darab-kupacra koppintott, de a készülő tárgy a varázsalakra való, és a kölyök most a régi alakjában van (kuldTukorKell) */
function saTukorreVar() {
  saMondja("Ez a varázsalakomra való!");
  saTukorFeny("🪞 Koppints a tükörre! Ha átváltozik, felpróbálhatja.");
}
/* 🎨 a színválasztó: hat szín, ruha nélkül, hogy a színe látsszon. Koppintás = kijelöli és kimondja; a gomb véglegesíti.
   Csak egyszer jön fel: a szín a sárkányé marad (átfesteni a fodrászatában lehet majd). */
function saSzinLap() {
  var l = lenyTar(), nev = l.nev || "a kissárkány", regi = lenyRegiPal(), k = null, host = $("odu-lap-tartalom"), sor = el("div", "uf-tukor-sor sa-szin-sor");
  var al = el("div", "uf-tukor-al", "Koppints arra, amelyik a legjobban tetszik!"), gombok = el("div", "sa-szin-gombok"), jo = el("button", "nagy-gomb kiemelt", "✨ Ilyen legyen!"), vissza = el("button", "nagy-gomb", "⬅ Vissza");
  host.innerHTML = "";
  host.appendChild(el("div", "uf-tukor-cim", "🎨 Milyen színű legyen " + nev + "?"));
  SA_SOR.forEach(function (sz) {
    var b = el("button", "uf-tukor-kartya kicsi"); b.setAttribute("data-szin", sz);
    b.innerHTML = '<svg viewBox="-88 -108 160 118" xmlns="http://www.w3.org/2000/svg"><ellipse cx="0" cy="1" rx="34" ry="5" fill="#3b2f66" opacity=".14"/>' + lenyRajz("fioka", saPal(regi, lenyPalNev(), sz)) + "</svg>" +
      '<span class="uf-tukor-nev">' + SA_SZINEK[sz].nev + "</span>";
    b.onclick = function () {
      hangGomb(); k = sz; jo.disabled = false;
      Array.prototype.forEach.call(sor.children, function (x) { x.classList.toggle("most", x === b); });
      al.textContent = SA_SZINEK[sz].nev + "! Ilyen legyen?";
      mondd(SA_SZINEK[sz].nev + "! Ilyen legyen?");
    };
    sor.appendChild(b);
  });
  jo.disabled = true;
  jo.onclick = function () {
    if (!k) return;
    hangGomb(); l.vszin = k; ment();
    $("odu-lap").hidden = true;
    if (saForma() === "varazs") lenyOduFrissit(); else saAtvaltozik("varazs");
    oduUniHaza();
  };
  vissza.onclick = function () { hangGomb(); ufTukorNyit(); };
  gombok.appendChild(vissza); gombok.appendChild(jo);
  host.appendChild(sor); host.appendChild(al); host.appendChild(gombok);
  $("odu-lap").scrollTop = 0;
  mondd("Milyen színű legyen " + nev + "? Koppints arra, amelyik a legjobban tetszik!");
}
/* a sárkány megszólal az odúban: buborék + hang */
function saMondja(m) {
  var h = kuldKolyokHol(), g = document.querySelector("#odu-szoba #leny-odu");
  if (!h || !g || !oduAktiv()) return;
  shBuborek(g, h[0] + 56, h[1] - 100, m, 1, lnIdo);
  mondd((lenyTar().nev || "A kissárkány") + ": " + m);
}
/* a kölyök rajza az odúban, ahogy a lenyOduBelso is rajzolja (leny.js lenyOduKolyok) — a helyén cserélve, nem ugrik el */
function saUjrarajz(r) { lenyNezetMutat(r.closest("#ln-fioka-flip"), null); r.innerHTML = lenyOduKolyok(); }
var _saFut = false;   /* átváltozás közben nem indul új totyogás (leny.js lenyFiokaEl) */
/* átváltozás: szikrák, a régi alak elhalványul, az új kirajzolódik (mint az unikornisé, ufAtvaltozik); nyugodt módban csak csere */
function saAtvaltozik(forma) {
  if (_saFut) return;
  lenyTar().forma = forma;
  if (forma === "varazs") kuldRajtaTar(kuldTar(), true, true);   /* elsőre abban lép elő, ami a régi alakján van; innentől külön öltözik */
  ment();
  if (SH_ALSZIK) { SH_ALSZIK = false; lenyOduFrissit(); }   /* az ágyában aludt: felkel hozzá */
  var f = document.querySelector("#odu-szoba #ln-fioka-poz"), r = f && f.querySelector("#ln-fioka-hop > g");
  if (!r) { lenyOduFrissit(); return; }
  function szol() { saMondja(forma === "varazs" ? "Nézd, milyen lettem!" : "Újra a régi vagyok!"); }
  if (nyugiMod()) { saUjrarajz(r); szol(); return; }
  _saFut = true;
  var fel = document.createElementNS("http://www.w3.org/2000/svg", "g"), s = "";
  for (var i = 0; i < 14; i++) {
    var a = i / 14 * Math.PI * 2, R = 26 + (i % 3) * 15;
    s += '<g class="uf-szikra-repul" style="animation-delay:' + (i % 5) * .12 + 's">' + csillagSVG(Math.cos(a) * R, -42 + Math.sin(a) * R * .85, 4 + (i % 3) * 1.6, ["#ffd24d", "#f6a5c0", "#9fd8ff", "#fff"][i % 4]) + "</g>";
  }
  fel.setAttribute("pointer-events", "none"); fel.innerHTML = s; f.appendChild(fel);
  r.classList.add("uf-elhalvanyul");
  hangCsilla();
  setTimeout(function () {
    if (r.isConnected) { saUjrarajz(r); r.classList.remove("uf-elhalvanyul"); r.classList.add("uf-kirajzol"); }
    setTimeout(function () {
      _saFut = false;
      r.classList.remove("uf-kirajzol"); if (fel.parentNode) fel.parentNode.removeChild(fel);
      if (f.isConnected) szol();
    }, 1100);
  }, 900);
}
