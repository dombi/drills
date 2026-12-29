/* ═══ 🐉 A VARÁZSSÁRKÁNY RUHÁI — PROTOTÍPUS (a sarkany-varazsalak-rajz.js folytatása) ═══
   2026-12-29 óta a játékban él: src/sarkany-varazs-ruha.js (ott javítsd).
   1. A hat új tárgy saját rajza azokban a pózokban, ahol más a testrész (h.n; a többi az oldalnézetből öröklődik, saPozReszek).
   2. A nyolc régi ruha (src/sarkany-holmi.js SH_HOLMI) az új testen: ugyanaz az azonosító, ugyanannyi részlet, ugyanaz a sorrend,
      ezért a megszerzett és a félkész ruha is átjön. Új rétegek: kop (a testen, a szárny mögött), zsak (a szárny fölött). */

/* ── apró segédek ── */
var _saAny = 0;
/* egy ruhadarab: alapszín, alul árnyék, körvonal; benn = minta az alakra vágva */
function saAnyag(d, f, s, o) {
  o = o || {}; var id = "SAXan" + (++_saAny);
  return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')"><path d="' + d + '" fill="' + s + '"/><path d="' + d + '" fill="' + f + '" transform="translate(' + (o.dx === undefined ? 4 : o.dx) + " " + (o.dy === undefined ? -7 : o.dy) + ')"/>' + (o.benn || "") + '</g><path d="' + d + '" fill="none" stroke="' + SA_K + '" stroke-width="' + (o.w || 5) + '"/>';
}
/* egy cső darabja a–b között (sál, karima, szalag): alul árnyék, felül fény, o.borda = kötött bordák */
function saDarab(P, w, a, b, f, v, s, o) {
  o = o || {}; var c = saCso([P], typeof w === "function" ? w : saW(w, w), 40), q = c.pts.slice(Math.round(a * 40), Math.round(b * 40) + 1);
  function el(j, l) { return l.map(function (p) { return saN(p.x + j * p.nx * p.w) + " " + saN(p.y + j * p.ny * p.w); }).join("L"); }
  function sav(j, k) { return "M" + el(j, q) + "L" + el(k, q.slice().reverse()) + "Z"; }
  var r = "";
  if (o.borda) q.forEach(function (p, i) { if (i && i < q.length - 1 && i % o.borda === 0) r += "M" + saN(p.x - .8 * p.nx * p.w) + " " + saN(p.y - .8 * p.ny * p.w) + "L" + saN(p.x + .8 * p.nx * p.w) + " " + saN(p.y + .8 * p.ny * p.w); });
  return '<path d="' + sav(1, -1) + '" fill="' + f + '" stroke="' + SA_K + '" stroke-width="' + (o.k || 5) + '"/><path d="' + sav(.3, .88) + '" fill="' + s + '" opacity=".8"/>' + (r ? '<path d="' + r + '" stroke="' + s + '" stroke-width="2.6" fill="none"/>' : "") + '<path d="M' + el(-.52, q.slice(1, -1)) + '" fill="none" stroke="' + v + '" stroke-width="3.6"/>';
}
/* cikkcakk-minta egy cső közepén */
function saCikk(P, w, n, a, b) { var c = saCso([P], saW(w, w), 40).pts, d = ""; for (var i = 0; i <= n; i++) { var p = c[Math.round((a + (b - a) * i / n) * 40)], j = i % 2 ? -.42 : .42; d += (i ? "L" : "M") + saN(p.x + j * p.nx * p.w) + " " + saN(p.y + j * p.ny * p.w); } return '<path data-v="1" d="' + d + '" fill="none" stroke="#fff" stroke-width="3.6"/>'; }
function saVonal(d, sz, w) { return '<path data-v="1" d="' + d + '" fill="none" stroke="' + sz + '" stroke-width="' + (w || 4) + '"/>'; }
function saPar(s) { return saTukor(s, 300) + s; }   /* szemből és hátulról: a két oldal */
/* az oldalnézeti korona ugyanaz szemből is, csak máshol ül */
function saKoronaIde(r, t) { return SA_HOLMI_BY["sa-fej"].r.slice(0, 9).map(function (q, i) { return [i, q[1].split("translate(401 125) rotate(13) scale(1.5)").join(t)]; }).concat([[9, r]]); }

/* ════════════ 1. A HAT ÚJ TÁRGY A TÖBBI PÓZBAN ════════════ */
(function () {
  var T = SA_HOLMI_BY;
  T["sa-fej"].n = { elol: { fej: saKoronaIde(saCsill(330, 50, 10) + saCsill(268, 66, 7, "#ffffff"), "translate(300 107) scale(1.55)") }, hatul: { fej: saKoronaIde(saCsill(330, 48, 10) + saCsill(268, 64, 7, "#ffffff"), "translate(300 108) scale(1.55)") } };
  /* a medál (r5–r9) eltolva és kicsinyítve ugyanaz */
  function medal(x, y, m) { return [5, 6, 7, 8, 9].map(function (i) { return [i, '<g transform="translate(' + x + " " + y + ") scale(" + m + ') translate(-390 -328)">' + T["sa-nyak"].r[i][1] + "</g>"]; }); }
  T["sa-nyak"].n = {
    elol: { nyak: [[0, saArany("M252 252C266 306 334 306 348 252", 6)], [1, saErme(263, 276, 10, -30)], [2, saErme(279, 290, 11, -10)], [3, saErme(337, 276, 10, 30)], [4, saErme(321, 290, 11, 10)]], medal: medal(300, 322, 1) },
    hatul: { nyak: [[0, saArany("M252 254C268 288 332 288 348 254", 6)], [1, saErme(262, 268, 9, -20)], [2, saErme(278, 278, 9, 0)], [3, saErme(338, 268, 9, 20)], [4, saErme(322, 278, 9, 0)]] },
    alszik: { nyak: [[0, saArany("M360 400C346 440 350 472 372 482", 6)], [1, saErme(352, 440, 9, 10)], [2, saErme(353, 460, 9, 30)], [3, saErme(400, 486, 8, 0)], [4, saErme(418, 488, 8, 20)]], medal: medal(376, 484, .8) }
  };
  /* páncél: szemből mellvért, hátulról hátlemez, alva a hátát fedi */
  var EL = "M242 258C262 304 338 304 358 258L384 300L380 368C342 408 258 408 220 368L216 300Z", AL = "M190 330L372 326L384 476L252 476C240 440 210 396 190 330Z";
  function pikk(d, y, x, n) { return [
    [0, '<path d="' + d + '" fill="#2f3f8f" stroke="' + SA_K + '" stroke-width="5"/>'],
    [1, saMell(saPikkelySor(y + 88, x + 12, n - 1, 13, "#4a6fe0", "#b9cdff", "#2f4bb0") + saPikkelySor(y + 66, x, n, 13, "#5f86f0", "#cbdaff", "#3a5cc6"), d)],
    [2, saMell(saPikkelySor(y + 44, x + 12, n - 1, 13, "#8a86f5", "#dcdcff", "#5d57cf"), d)],
    [3, saMell(saPikkelySor(y + 22, x, n, 13, "#b196fb", "#ece2ff", "#8560d8") + saPikkelySor(y, x + 12, n - 1, 13, "#d3bdff", "#ffffff", "#a585ec"), d)]]; }
  var vall = [
    [5, saPar('<path d="M350 330C344 300 362 288 382 292C404 297 414 318 412 346C394 330 374 324 350 330Z" fill="#5f86f0" stroke="' + SA_K + '" stroke-width="5"/><path d="M362 316C372 306 388 306 400 316" fill="none" stroke="#cbdaff" stroke-width="5"/>')],
    [6, saPar('<path d="M344 306C338 272 362 258 384 266C408 274 418 298 414 324C394 306 370 300 344 306Z" fill="#a58cf8" stroke="' + SA_K + '" stroke-width="5"/><path d="M400 284C410 296 414 308 414 324C406 316 396 310 388 306C400 304 402 294 400 284Z" fill="#7a5bd6"/><path d="M354 288C360 276 374 272 386 276" fill="none" stroke="#efe6ff" stroke-width="6"/>')],
    [7, saPar(saArany("M344 306C370 300 394 306 414 324", 6))], [8, saKo(379, 289, 9.5) + saKo(221, 289, 9.5)]];
  T["sa-hat"].n = {
    elol: { hat: pikk(EL, 284, 214, 8).concat([[4, saArany("M242 258C262 304 338 304 358 258", 7) + saArany("M220 368C258 408 342 408 380 368", 8)]]), vall: vall.concat([[9, saCsill(270, 330, 9) + saCsill(336, 356, 10) + saCsill(302, 316, 7, "#ffffff")]]) },
    hatul: { hat: pikk(EL, 284, 214, 8).concat([[4, saArany("M220 368C258 408 342 408 380 368", 8)]]), vall: vall.slice(0, 3), zsak: [[9, saCsill(264, 356, 9) + saCsill(338, 330, 10)]] },
    alszik: { hat: pikk(AL, 350, 176, 9).concat([[4, saArany("M190 330C210 396 240 440 252 476", 8)], [9, saCsill(222, 352, 9)]]) }
  };
  /* perecek: a közeli végtag szemből a kép bal, hátulról a kép jobb oldalán van */
  function parPerec(e) { var B = function (s) { return saTukor(s, 300); }, J = function (s) { return s; }, k = e ? B : J, t = e ? J : B, bk = saArany("M322 459Q354 475 390 459", 12), cs = saArany("M356 368Q382 384 409 367", 11);
    return { lab: [[0, k(bk)], [1, t(bk)]].concat(e ? [[4, saKo(245, 465, 9.5)], [5, saKo(355, 465, 9.5)]] : []).concat([[8, k(saGomb(334, 470, 5) + saGomb(377, 470, 5))], [9, saCsill(404, 444, 9) + saCsill(198, 476, 7, "#ffffff")]]), kark: [[2, k(cs)], [3, t(cs)]].concat(e ? [[6, saKo(217, 374, 8)], [7, saKo(383, 374, 8)]] : []) }; }
  var ulo = saArany("M348 468Q330 486 342 505", 11);
  T["sa-lab"].n = { elol: parPerec(true), hatul: parPerec(false),
    ul: { lab: [[0, ulo], [4, saKo(337, 486, 9)], [8, saGomb(352, 473, 4.6) + saGomb(347, 500, 4.6)], [9, saCsill(362, 452, 8)]], labt: [[1, ulo], [5, saKo(337, 486, 9)]] },
    alszik: { kark: [[2, saArany("M484 468Q500 486 490 505", 11)], [6, saKo(494, 486, 8)]] } };
  /* a csukott szárny lánca, kövei, csillagai */
  function csepp(x, y, h) { return '<path d="M' + x + " " + y + "v" + h + '" stroke="' + SA_K + '" stroke-width="7"/><path d="M' + x + " " + y + "v" + h + '" stroke="' + SA_AR + '" stroke-width="3"/>' + saKo(x, y + h + 8, 9); }
  T["sa-szarny"].n = { ul: { szarny: [
    [0, saArany("M302 286C294 250 268 222 230 200", 7)], [1, saArany("M205 210C182 254 148 328 121 400", 6)],
    [2, '<circle cx="214" cy="198" r="14" fill="' + SA_AR + '" stroke="' + SA_K + '" stroke-width="4.6"/>' + saKo(214, 197, 8)], [3, csepp(252, 216, 12)], [4, csepp(278, 240, 12)],
    [5, saGomb(118, 412, 7) + saGomb(172, 420, 7) + saGomb(218, 412, 7) + saGomb(270, 384, 7)],
    [6, saCsill(194, 310, 15)], [7, saCsill(246, 330, 13)], [8, saCsill(158, 372, 10) + saCsill(204, 372, 9, "#ffffff")],
    [9, [[204, 262], [180, 344], [214, 340], [236, 368], [262, 300], [146, 392], [196, 398]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3.4" fill="#fff"/>'; }).join("")]
  ] } };
})();

/* ════════════ 2. A NYOLC RÉGI RUHA AZ ÚJ TESTEN ════════════ */
var SA_REGI = [];
function saRegi(h) { SA_REGI.push(h); SA_HOLMI_BY[h.id] = h; }

/* 🧣 Csillagos sál: 5 kötött csík a nyakon, 3 darab sálvég, rojt, csillag */
(function () {
  var A = ["#7fd0c8", "#c9f3ee", "#4a9c97"], B = ["#ffd86b", "#fff3c0", "#d99f2c"];
  function nyak(P, w) { return [0, 1, 2, 3, 4].map(function (i) { var c = i % 2 ? B : A; return [i, saDarab(P, w, i / 5, (i + 1) / 5, c[0], c[1], c[2], { borda: 3 })]; }); }
  function veg(P, w) { return [0, 1, 2].map(function (i) { var c = i % 2 ? A : B; return [5 + i, saDarab(P, w, i / 3, (i + 1) / 3, c[0], c[1], c[2], { borda: 4 })]; }); }
  function rojt(d) { return [8, '<path d="' + d + '" fill="none" stroke="' + SA_K + '" stroke-width="9"/><path d="' + d + '" fill="none" stroke="#ffc93c" stroke-width="4.6"/>']; }
  function nevek(r) { var n = ["egy kötött csíkot", "még egy kötött csíkot", "még egy kötött csíkot", "még egy kötött csíkot", "még egy kötött csíkot", "egy sálvéget", "egy sálvéget", "egy sálvéget", "rojtokat", "egy csillagot"], o = []; r.forEach(function (q) { o[q[1][0]] = [q[0], q[1][1], n[q[1][0]]]; }); return o; }
  function R(k, l) { return l.map(function (q) { return [k, q]; }); }
  var V = [[326, 292], [320, 318], [304, 342], [298, 378]];
  saRegi({ id: "sal", hely: "nyak", nev: "Csillagos sál",
    r: nevek(R("medal", nyak([[300, 246], [318, 304], [392, 316], [420, 258]], 28)).concat(R("nyak", veg(V, 27).concat([rojt("M288 382l-4 15M298 384l-1 17M308 383l3 16")])), [["nyak", [9, saCsill(317, 326, 12, "#fff6c0")]]])),
    n: {
      elol: { nyak: veg([[322, 286], [334, 312], [336, 340], [332, 372]], 27).concat([rojt("M322 376l-3 15M332 378v17M342 376l3 15"), [9, saCsill(333, 324, 12, "#fff6c0")]]), medal: nyak([[242, 246], [262, 304], [338, 304], [358, 246]], 28) },
      hatul: { nyak: veg([[326, 276], [338, 300], [344, 326], [342, 354]], 26).concat([rojt("M333 358l-3 15M342 360v16M351 358l3 15")]).concat(nyak([[242, 246], [262, 290], [338, 290], [358, 246]], 27)) },
      alszik: { nyak: veg([[398, 492], [420, 500], [440, 508], [468, 507]], 21).concat([rojt("M472 500l13 -2M473 507l15 1M471 514l12 4"), [9, saCsill(434, 503, 9, "#fff6c0")]]).concat(nyak([[346, 412], [342, 482], [388, 510], [470, 488]], 25)) }
    } });
})();

/* 🧶 Bojtos sapka: a szarvak két lyukon át kibújnak belőle (a közeli szarv a sapka fölött rajzolódik) */
(function () {
  var F = "#f6a5c0", S = "#d9749c", KF = "#c95f86", KV = "#f3a9c3", KS = "#93396a", SO = "#c2588a";
  function karima(P, w) { return saDarab(P, w, 0, 1, KF, KV, KS, { borda: 3 }); }
  function bojt(x, y, r) { var d = ""; for (var i = 0; i < 9; i++) { var a = i * 2 * Math.PI / 9, b = (i + 1) * 2 * Math.PI / 9, m = (a + b) / 2; d += (i ? "" : "M" + saN(x + r * Math.cos(a)) + " " + saN(y + r * Math.sin(a))) + "Q" + saN(x + 1.42 * r * Math.cos(m)) + " " + saN(y + 1.42 * r * Math.sin(m)) + " " + saN(x + r * Math.cos(b)) + " " + saN(y + r * Math.sin(b)); } return saAnyag(d + "Z", "#ffd86b", "#d99f2c", { dx: -3, dy: -4, w: r > 12 ? 5 : 4 }) + '<path d="M' + saN(x - r * .5) + " " + saN(y - r * .1) + "Q" + saN(x - r * .5) + " " + saN(y - r * .6) + " " + saN(x) + " " + saN(y - r * .62) + '" fill="none" stroke="#fff6cf" stroke-width="' + saN(r * .2 + 1) + '"/>'; }
  function sziv(x, y, m) { return '<path transform="translate(' + x + " " + y + ") scale(" + m + ')" d="M0 9C-14 0 -13 -11 -6 -11C-3 -11 -1 -9 0 -6C1 -9 3 -11 6 -11C13 -11 14 0 0 9Z" fill="#fff" stroke="' + SA_K + '" stroke-width="3.4"/>'; }
  function lyuk(x, y, a) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="21" ry="12" transform="rotate(' + a + " " + x + " " + y + ')" fill="' + KS + '" stroke="' + SA_K + '" stroke-width="3.6"/>'; }
  var K = [[326, 194], [342, 164], [384, 146], [440, 143]], E = [[208, 150], [236, 102], [364, 102], [392, 150]], H = [[206, 166], [246, 198], [354, 198], [394, 166]];
  saRegi({ id: "sapka", hely: "fej", nev: "Bojtos sapka", sor: [8, 1, 2, 3, 4, 9, 7, 6, 0, 5],
    r: [["fej", karima(K, 23), "egy sapka-karimát"], ["fej", saAnyag("M330 184C312 122 344 74 392 74C434 76 450 110 442 142C396 146 354 162 330 184Z", F, S) + lyuk(368, 134, 58), "egy sapka-tetőt"],
      ["fej", saVonal("M331 157C352 138 394 123 439 122", SO, 4.4), "egy kötött sort"], ["fej", saVonal("M333 132C354 114 396 103 435 104", SO, 4.4), "még egy kötött sort"], ["fej", saVonal("M349 102C366 92 402 87 422 90", SO, 4.4), "még egy kötött sort"],
      ["fej", saCikk(K, 23, 12, .06, .94), "egy mintát"], ["fej", saAnyag("M328 176C312 204 316 234 334 248C350 236 356 206 354 168Z", KF, KS), "egy fülvédőt"],
      ["fej", '<path d="M334 246v14" stroke="' + SA_K + '" stroke-width="6"/>' + bojt(334, 266, 8), "egy kis bojtot"], ["fej", bojt(408, 64, 18), "egy nagy bojtot"], ["fej", sziv(420, 114, 1.05), "egy szívet"]],
    n: {
      elol: { fej: [[8, bojt(300, 46, 18)], [1, saAnyag("M212 146C202 82 250 56 300 56C350 56 398 82 388 146C348 116 252 116 212 146Z", F, S, { dx: 0 })], [2, saVonal("M214 120C250 90 350 90 386 120", SO, 4.4)], [3, saVonal("M223 98C254 74 346 74 377 98", SO, 4.4)], [4, saVonal("M242 78C268 65 332 65 358 78", SO, 4.4)], [9, sziv(300, 82, 1)],
        [7, saPar('<path d="M404 212v12" stroke="' + SA_K + '" stroke-width="6"/>' + bojt(404, 230, 8))], [6, saPar(saAnyag("M374 128C402 142 418 182 406 216C388 206 376 178 372 148Z", KF, KS))], [0, karima(E, 23)], [5, saCikk(E, 23, 16, .06, .94)]] },
      hatul: { fej: [[8, bojt(300, 48, 18)], [1, saAnyag("M210 172C200 86 250 58 300 58C350 58 400 86 390 172C342 192 258 192 210 172Z", F, S, { dx: 0 })], [2, saVonal("M212 148C252 168 348 168 388 148", SO, 4.4)], [3, saVonal("M216 120C252 138 348 138 384 120", SO, 4.4)], [4, saVonal("M234 91C264 102 336 102 366 91", SO, 4.4)],
        [7, saPar('<path d="M404 222v12" stroke="' + SA_K + '" stroke-width="6"/>' + bojt(404, 240, 8))], [6, saPar(saAnyag("M378 158C404 168 418 198 406 226C388 218 376 196 374 172Z", KF, KS))], [0, karima(H, 25)], [5, saCikk(H, 25, 16, .06, .94)]] }
    } });
  /* ⛵ Révész-sapka (különdíj, egy darab): fehér korona, kék szalag aranyzsinórral, sötét ellenző */
  var N = "#3f5a8a", NV = "#8fa9d8", NS = "#2a3c63";
  function szalag(P, w, a, b) { return saDarab(P, w, 0, 1, N, NV, NS) + '<path d="M' + saCso([P], saW(1, 1), 20).pts.slice(a, b).map(function (p) { return saN(p.x) + " " + saN(p.y + 1); }).join("L") + '" fill="none" stroke="#f3cf6b" stroke-width="4" stroke-dasharray="7 5"/>'; }
  function korona(d, dx) { return saAnyag(d, "#fbf7ee", "#cdc6dd", { dx: dx, dy: -8 }); }
  function ellenzo(d, v) { return saAnyag(d, "#3a4766", "#1f2638", { dy: -5 }) + '<path d="' + v + '" fill="none" stroke="#9fb0d6" stroke-width="3.4"/>'; }
  var R = [[326, 188], [344, 160], [386, 142], [438, 138]];
  saRegi({ id: "revesz", hely: "fej", nev: "Révész-sapka", kulon: true,
    r: [["fej", korona("M326 182C288 138 318 72 388 66C452 62 478 104 442 140C396 142 352 158 326 182Z", 4) + saVonal("M324 125C348 101 400 90 443 97", "#cdc6dd", 3.6) + szalag(R, 23, 2, 19) + ellenzo("M414 142C440 124 478 128 496 150C470 148 438 156 414 142Z", "M430 139C446 133 464 134 478 142"), "a sapkát"]],
    n: { elol: { fej: [[0, korona("M210 142C178 92 236 52 300 52C364 52 422 92 390 142C350 112 250 112 210 142Z", 0) + saVonal("M211 101C252 78 348 78 389 101", "#cdc6dd", 3.6) + szalag([[208, 146], [238, 98], [362, 98], [392, 146]], 23, 2, 19) + ellenzo("M240 122C268 106 332 106 360 122C346 146 254 146 240 122Z", "M262 122C284 116 316 116 338 122")]] },
      hatul: { fej: [[0, korona("M208 166C176 96 236 54 300 54C364 54 424 96 392 166C342 188 258 188 208 166Z", 0) + saVonal("M208 127C252 146 348 146 392 127", "#cdc6dd", 3.6) + szalag([[206, 162], [246, 194], [354, 194], [394, 162]], 24, 2, 19)]] } } });
})();

/* 🥾 Pöttyös csizma és 🐸 békás gumicsizma: a láb alakját követi; a talp a talajon áll */
(function () {
  var P = { f: "#8fc8f0", v: "#d6eeff", s: "#5a92cc", t: "#7a5cb4", ts: "#54398a", p: "#ffffff", pv: "#ffffff", ps: "#c6d6ee" }, Z = { f: "#b8de6e", v: "#e6f8b8", s: "#82b03f", t: "#4d6e2a", ts: "#33491b", p: "#f3d872", pv: "#fff6cf", ps: "#cfa53a" };
  function ov(x, y, a) { return '<g transform="translate(' + x + " " + y + ") rotate(" + a + ')"><rect x="-11" y="-9" width="22" height="18" rx="5" fill="' + SA_AR + '" stroke="' + SA_K + '" stroke-width="3.8"/><rect x="-5" y="-3.6" width="10" height="7.2" rx="2" fill="' + SA_ARS + '"/></g>'; }
  function csiz(c, talp, szar, per, pott, csat) { return [saAnyag(talp, c.t, c.ts, { dy: -5 }), saAnyag(szar, c.f, c.s, { benn: "" }), saDarab(per, 19, 0, 1, c.p, c.pv, c.ps), pott.map(function (q) { return '<circle data-v="1" cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="#fff"/>'; }).join(""), csat ? ov(csat[0], csat[1], csat[2]) : ""]; }
  var OL = ["M268 496L408 496C416 510 406 518 394 518L286 518C270 518 262 508 268 496Z", "M256 438C270 458 276 466 270 482C264 498 272 508 294 508L394 508C418 508 420 488 400 480C378 472 350 475 336 469C332 462 340 454 352 440C326 452 284 452 256 438Z", [[248, 434], [272, 458], [326, 460], [357, 438]], [[298, 476, 5.6], [332, 490, 6], [368, 492, 5.2], [290, 497, 4.6], [390, 492, 4.4]], [316, 472, -8]];
  var EL = ["M302 500L410 500C418 512 408 521 396 521L318 521C304 521 296 512 302 500Z", "M310 446C320 464 316 476 306 488C298 504 308 512 326 512L394 512C412 512 416 500 406 488C396 476 394 464 400 446C374 460 338 460 310 446Z", [[306, 444], [330, 464], [378, 464], [404, 442]], [[330, 482, 5.4], [384, 480, 5.4], [342, 500, 5], [374, 501, 5.4]], [357, 480, 0]];
  var UL = ["M336 498L420 498C428 510 418 518 406 518L350 518C338 518 330 508 336 498Z", "M340 466C332 482 332 498 340 508L406 508C428 508 428 488 408 479C388 471 364 465 340 466Z", [[346, 460], [329, 476], [329, 494], [340, 512]], [[362, 498, 5], [382, 484, 4.6], [398, 498, 5]], [366, 481, 10]];
  function beka(c, l, sz, m) { return c.slice(0, 3).join("") + sz.map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="10" fill="#b8de6e" stroke="' + SA_K + '" stroke-width="4"/><circle cx="' + q[0] + '" cy="' + (q[1] - 1) + '" r="6" fill="#fff"/><circle cx="' + (q[0] + 1.4) + '" cy="' + (q[1] - .6) + '" r="3.2" fill="' + SA_K + '"/>'; }).join("") + '<path d="' + m + '" fill="none" stroke="' + SA_K + '" stroke-width="4"/>'; }
  function K(c, a) { return csiz(c, a[0], a[1], a[2], a[3], a[4]); }
  var nev = ["talpát", "szárát", "peremét", "pöttyeit", "csatját"], o = K(P, OL), e = K(P, EL), u = K(P, UL);
  function ket(d, k0, csat) { var r = []; d.forEach(function (s, i) { if (i === 4 && !csat) return; r.push([i, k0 ? saTukor(s, 300) : s], [5 + i, k0 ? s : saTukor(s, 300)]); }); return r; }
  saRegi({ id: "csizma", hely: "lab", nev: "Pöttyös csizma", r: o.map(function (s, i) { return ["lab", s, "egy csizma " + nev[i]]; }).concat(o.map(function (s, i) { return ["labt", s, "a másik csizma " + nev[i]]; })),
    n: { elol: { lab: ket(e, true, true) }, hatul: { lab: ket(e, false, false) }, ul: { lab: u.map(function (s, i) { return [i, s]; }), labt: u.map(function (s, i) { return [5 + i, s]; }) } } });
  var bo = beka(K(Z, OL), 0, [[362, 474], [388, 478]], "M364 495Q382 505 400 494"), be = beka(K(Z, EL), 0, [[342, 480], [372, 480]], "M340 499Q357 510 374 499"), bu = beka(K(Z, UL), 0, [[372, 473], [397, 477]], "M374 494Q390 503 408 493"), bh = K(Z, EL).slice(0, 3).join("");
  saRegi({ id: "bekacsizma", hely: "lab", nev: "Békás gumicsizma", kulon: true, r: [["lab", bo, "egy csizmát"], ["labt", bo, "a másik csizmát"]],
    n: { elol: { lab: [[0, saTukor(be, 300)], [1, be]] }, hatul: { lab: [[0, bh], [1, saTukor(bh, 300)]] }, ul: { lab: [[0, bu]], labt: [[1, bu]] } } });
})();

/* 🦸 Hőscsillag-köpeny: bélés, öt csík, csillagok, gallér, csillag-csat. L és R a két széle (Bézier), közte a csíkok */
(function () {
  var SZ = [["#e3646f", "#b03350"], ["#f28d93", "#c74e66"]];
  function koz(L, R, t) { return L.map(function (p, i) { return [p[0] + (R[i][0] - p[0]) * t, p[1] + (R[i][1] - p[1]) * t]; }); }
  function s(q) { return saN(q[0]) + " " + saN(q[1]); }
  function lap(L, R, a, b, hx, hy) { var A = koz(L, R, a), B = koz(L, R, b); return "M" + s(A[0]) + "C" + s(A[1]) + " " + s(A[2]) + " " + s(A[3]) + "Q" + s([(A[3][0] + B[3][0]) / 2 + hx, (A[3][1] + B[3][1]) / 2 + hy]) + " " + s(B[3]) + "C" + s(B[2]) + " " + s(B[1]) + " " + s(B[0]) + "Z"; }
  function csik(L, R, i, n, hx, hy, c) { c = SZ[c === undefined ? i % 2 : c]; return '<path d="' + lap(L, R, i / n, (i + 1) / n, hx, hy) + '" fill="' + c[0] + '" stroke="' + SA_K + '" stroke-width="5"/><path d="' + lap(L, R, (i + .62) / n, (i + .95) / n, hx * .3, hy * .3) + '" fill="' + c[1] + '" opacity=".7"/>'; }
  function beles(L, R, hx, hy) { return '<path d="' + lap(L, R, 0, 1, hx, hy) + '" fill="#8a2c4c" stroke="' + SA_K + '" stroke-width="5"/>'; }
  function ot(L, R, hx, hy) { return [1, 2, 3, 4, 5].map(function (i) { return [i, csik(L, R, i - 1, 5, hx, hy)]; }); }
  function gall(P, w) { return saDarab(P, w, 0, 1, "#e3646f", "#ffb3b6", "#a92f4b"); }
  var G = [[302, 250], [320, 300], [390, 312], [420, 260]], AR = "#ffd24d", VI = "#fff6c0";
  var L = [[326, 238], [240, 250], [158, 340], [104, 440]], R = [[352, 296], [314, 340], [290, 400], [270, 456]], LB = [[326, 234], [226, 236], [134, 330], [78, 430]];
  var UL = [[322, 238], [190, 210], [74, 320], [46, 452]], UR = [[344, 300], [304, 350], [276, 410], [262, 462]], UB = [[322, 234], [172, 196], [48, 310], [22, 448]];
  var AL = [[362, 340], [246, 262], [90, 306], [86, 454]], AR2 = [[380, 410], [352, 430], [336, 446], [330, 464]];
  var EB = [[246, 258], [168, 320], [160, 400], [136, 466]], EJ = [[268, 300], [236, 360], [226, 420], [232, 474]];
  var HB = [[258, 256], [208, 292], [196, 370], [176, 446]], HJ = HB.map(function (q) { return [600 - q[0], q[1]]; });
  function elol(i) { var M = koz(EB, EJ, .62); return csik(EB, M, i, 2, -4, 9, i); }
  var nevek = ["egy bélést", "egy köpeny-darabot", "még egy köpeny-darabot", "még egy köpeny-darabot", "még egy köpeny-darabot", "még egy köpeny-darabot", "egy aranycsillagot", "kis csillagokat", "egy gallért", "egy csillag-csatot"];
  var alap = [["kop", beles(LB, R, -4, 10)]].concat(ot(L, R, -3, 12).map(function (q) { return ["kop", q[1]]; }), [["kop", saCsill(176, 384, 15, AR)], ["kop", saCsill(136, 422, 9, VI) + saCsill(214, 424, 10, VI)], ["nyak", gall(G, 21)], ["medal", saCsill(392, 294, 15, AR)]]);
  saRegi({ id: "kopeny", hely: "hat", nev: "Hőscsillag-köpeny", takar: true, r: alap.map(function (q, i) { return [q[0], q[1], nevek[i]]; }),
    n: {
      ul: { kop: [[0, beles(UB, UR, -3, 8)]].concat(ot(UL, UR, -2, 10), [[6, saCsill(112, 392, 14, AR)], [7, saCsill(84, 436, 9, VI) + saCsill(150, 442, 9, VI)]]) },
      alszik: { kop: [[0, beles(AL.map(function (q) { return [q[0] - 8, q[1] - 6]; }), AR2, 0, 18)]].concat(ot(AL, AR2, 0, 13), [[6, saCsill(196, 372, 15, AR)], [7, saCsill(128, 398, 10, VI) + saCsill(232, 432, 10, VI)]]), nyak: [[8, gall([[352, 396], [340, 446], [350, 480], [384, 494]], 20)], [9, saCsill(366, 480, 13, AR)]] },
      elol: { kop: [[0, saPar(beles(EB, EJ, 0, 10))], [1, saTukor(saTukor(elol(0), 300), 300)], [2, elol(1)], [4, saTukor(elol(1), 300)], [5, saTukor(elol(0), 300)], [7, saCsill(172, 426, 9, VI) + saCsill(428, 426, 9, VI)]], nyak: [[8, gall([[244, 250], [264, 300], [336, 300], [356, 250]], 22)]], medal: [[9, saCsill(300, 292, 16, AR)]] },
      hatul: { kop: ot(HB, HJ, 0, 13).concat([[6, saCsill(300, 362, 26, AR)], [7, saCsill(238, 408, 11, VI) + saCsill(362, 408, 11, VI) + saCsill(300, 416, 8, VI)]]), nyak: [[8, gall([[246, 250], [266, 288], [334, 288], [354, 250]], 22)]] }
    } });
})();

/* 🔮 Kristálykocka-medál (különdíj, egy darab) */
(function () {
  function kocka(x, y, s) {
    var w = s * .87, P = function (l) { return "M" + l.map(function (q) { return saN(x + q[0]) + " " + saN(y + q[1]); }).join("L") + "Z"; }, k = '" stroke="' + SA_K + '" stroke-width="3.8"/>';
    return '<circle cx="' + x + '" cy="' + saN(y - s - 4) + '" r="5" fill="' + SA_AR + '" stroke="' + SA_K + '" stroke-width="3.4"/><path d="' + P([[0, -s], [w, -s / 2], [0, 0], [-w, -s / 2]]) + '" fill="#efe6ff' + k + '<path d="' + P([[-w, -s / 2], [0, 0], [0, s], [-w, s / 2]]) + '" fill="#bba5ec' + k + '<path d="' + P([[0, 0], [w, -s / 2], [w, s / 2], [0, s]]) + '" fill="#8a72d2' + k +
      '<path d="M' + saN(x - w * .66) + " " + saN(y - s * .06) + "v" + saN(s * .44) + '" stroke="#fff" stroke-width="4"/>' + saCsill(x + w * .9, y - s * .8, s * .42, "#ffffff");
  }
  function lanc(d) { return '<path d="' + d + '" fill="none" stroke="' + SA_K + '" stroke-width="11"/><path d="' + d + '" fill="none" stroke="' + SA_ARS + '" stroke-width="5.6"/><path d="' + d + '" fill="none" stroke="#ffe48a" stroke-width="5.6" stroke-dasharray="6 5"/>'; }
  saRegi({ id: "kockamedal", hely: "nyak", nev: "Kristálykocka-medál", kulon: true, r: [["medal", lanc("M302 256C322 296 384 312 414 268") + kocka(388, 330, 20), "a medált"]],
    n: { elol: { medal: [[0, lanc("M252 252C266 304 334 304 348 252") + kocka(300, 320, 22)]] }, hatul: { nyak: [[0, lanc("M252 254C268 286 332 286 348 254")]] }, alszik: { nyak: [[0, lanc("M360 400C346 440 350 466 374 468") + kocka(374, 488, 15)]] } } });
})();

/* 🏮 Lámpás-hátizsák (különdíj, egy darab): bőrzsák, az oldalán pislákoló lámpás */
(function () {
  function lampa(x, y) {
    return '<circle cx="' + x + '" cy="' + (y + 24) + '" r="30" fill="#fff0a0" opacity=".55"><animate attributeName="opacity" values=".35;.7;.45;.7;.35" dur="2.2s" repeatCount="indefinite"/></circle><path d="M' + (x - 7) + " " + y + "Q" + x + " " + (y - 14) + " " + (x + 7) + " " + y + '" fill="none" stroke="' + SA_K + '" stroke-width="4"/><path d="M' + (x - 11) + " " + (y + 4) + "H" + (x + 11) + "L" + (x + 14) + " " + (y + 38) + "H" + (x - 14) + 'Z" fill="#ffd95e" stroke="' + SA_K + '" stroke-width="4"/><path d="M' + x + " " + (y + 12) + "Q" + (x + 9) + " " + (y + 24) + " " + x + " " + (y + 34) + "Q" + (x - 9) + " " + (y + 24) + " " + x + " " + (y + 12) + 'Z" fill="#ff9a2e"/><path d="M' + (x - 14) + " " + (y + 2) + "H" + (x + 14) + "M" + (x - 16) + " " + (y + 40) + "H" + (x + 16) + '" stroke="' + SA_K + '" stroke-width="9"/><path d="M' + (x - 13) + " " + (y + 2) + "H" + (x + 13) + "M" + (x - 15) + " " + (y + 40) + "H" + (x + 15) + '" stroke="#8a5a38" stroke-width="4.6"/>';
  }
  /* a zsák középpontja, mérete, dőlése; a lámpás mindig függőlegesen lóg */
  function zsak(x, y, m, a, lx, ly, la) {
    return '<path d="M' + x + " " + y + "L" + lx + " " + (ly - 8) + '" stroke="' + SA_K + '" stroke-width="8"/><path d="M' + x + " " + y + "L" + lx + " " + (ly - 8) + '" stroke="#8a5a38" stroke-width="3.6"/><g transform="rotate(' + (la || 0) + " " + lx + " " + ly + ')">' + lampa(lx, ly) + '</g><g transform="translate(' + x + " " + y + ") rotate(" + a + ") scale(" + m + ')">' +
      saAnyag("M-34 -20C-40 6 -40 28 -32 40C-12 46 12 46 32 40C40 28 40 6 34 -20Z", "#c98b62", "#955f3c") + saAnyag("M-20 12H20C22 24 20 32 16 34H-16C-20 32 -22 24 -20 12Z", "#d9a077", "#a36c46", { w: 4 }) + saAnyag("M-38 -16C-40 -48 40 -48 38 -16C36 4 18 10 0 10C-18 10 -36 4 -38 -16Z", "#b8774c", "#80502f") + '<path d="M-26 -20C-24 -34 -8 -38 6 -37" fill="none" stroke="#e8bb92" stroke-width="5"/><path d="M-30 -8C-18 2 18 2 30 -8" fill="none" stroke="#e8bb92" stroke-width="2.6" stroke-dasharray="6 5"/><rect x="-7" y="-2" width="14" height="18" rx="4" fill="' + SA_AR + '" stroke="' + SA_K + '" stroke-width="4"/></g>';
  }
  function szij(d) { return '<path d="' + d + '" fill="none" stroke="' + SA_K + '" stroke-width="17"/><path d="' + d + '" fill="none" stroke="#8a5a38" stroke-width="10"/><path d="' + d + '" fill="none" stroke="#c98b62" stroke-width="3" stroke-dasharray="7 6"/>'; }
  var SZ = szij("M318 258C346 270 352 300 334 326C312 356 268 372 226 372");
  saRegi({ id: "lampazsak", hely: "hat", nev: "Lámpás-hátizsák", kulon: true, r: [["kop", SZ + zsak(196, 384, 1.1, -12, 142, 384), "a hátizsákot"]],
    n: { ul: { kop: [], zsak: [[0, szij("M316 262C288 262 262 280 244 300") + zsak(214, 322, 1.1, -10, 160, 330)]] },
      repul: { kop: [[0, SZ + zsak(222, 392, 1.05, -26, 176, 420, -40)]] },
      alszik: { zsak: [[0, zsak(204, 312, 1.1, -10, 150, 296)]] },
      elol: { nyak: [[0, szij("M262 262C250 296 250 334 262 372") + szij("M338 262C350 296 350 334 338 372")]] },
      hatul: { zsak: [[0, zsak(300, 338, 1.4, 0, 232, 356)]] } } });
})();
