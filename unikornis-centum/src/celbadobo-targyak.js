/* ============ 🎯 CÉLBADOBÓ — a 16 tárgy, 1. rész: nappal, a bódé (rajzterv, 2026-12-29) ============
   A CB készletre épül (celbadobo-rajz.js). Egy tárgy = CBT.TARGY[i]: { nev, dn: [5 darab neve], vb: a kártya kerete, el: mi történik az 5. darabnál,
   r(uni): [[darab 1–5, rajz], …] hátulról előre, kez(uni): az 5 lebegő darab rajza és középpontja }. (0,0) = a talppont (a falon lógóknál a felső közép).
   Új építőkockák: ego, sziv, masni, plus (plüssállat), lufi, vatta, meszi (mézeskalács), kerek (küllős), ernyo, szelet. */
var CBT = (function (C) {
var P = C.P, L = C.L, F = C.F, T = C.T, E = C.E, H = C.H, M = C.M, R = C.R, mix = C.mix, K = C.K, G = C.G, vel = C.vel, gomb = C.gomb, csillag = C.csillag, feny = C.feny, arnyek = C.arnyek, tincs = C.tincs;
var S = C.SZIN, ARANY = S.ARANY, FA = S.FA, KREM = S.KREM, KORALL = S.KORALL, MENTA = S.MENTA, LILA = S.LILA, KEK = S.KEK, ROZSA = "#f6a5c0", NAP = "#ffd76e", FAS = "#a26a42", EZUST = "#cfd8ea", SOT = "#4a2f4c";

/* ═════════════ ÉPÍTŐKOCKÁK ═════════════ */
function rr(x, y, w, h, r) { return "M" + R(x + r) + " " + R(y) + "H" + R(x + w - r) + "Q" + R(x + w) + " " + R(y) + " " + R(x + w) + " " + R(y + r) + "V" + R(y + h - r) + "Q" + R(x + w) + " " + R(y + h) + " " + R(x + w - r) + " " + R(y + h) + "H" + R(x + r) + "Q" + R(x) + " " + R(y + h) + " " + R(x) + " " + R(y + h - r) + "V" + R(y + r) + "Q" + R(x) + " " + R(y) + " " + R(x + r) + " " + R(y) + "Z"; }
function ket(f) { return f + '<g transform="scale(-1 1)">' + f + "</g>"; }   /* tükrös pár */
function sziv(r) { var q = function (a) { return R(a * r); }; return "M0 " + q(1) + "C" + q(-1.3) + " " + q(.2) + " " + q(-1.3) + " " + q(-.82) + " " + q(-.58) + " " + q(-.86) + "C" + q(-.26) + " " + q(-.88) + " " + q(-.06) + " " + q(-.66) + " 0 " + q(-.44) + "C" + q(.06) + " " + q(-.66) + " " + q(.26) + " " + q(-.88) + " " + q(.58) + " " + q(-.86) + "C" + q(1.3) + " " + q(-.82) + " " + q(1.3) + " " + q(.2) + " 0 " + q(1) + "Z"; }
function hold(r) { return "M" + R(r * .3) + " " + -r + "C" + R(-r * 1.1) + " " + R(-r * 1.05) + " " + R(-r * 1.3) + " " + R(r * .7) + " " + R(-r * .1) + " " + r + "C" + R(r * .4) + " " + R(r * 1.05) + " " + R(r * .75) + " " + R(r * .75) + " " + R(r * .9) + " " + R(r * .45) + "C" + R(-r * .1) + " " + R(r * .7) + " " + R(-r * .5) + " " + R(-r * .5) + " " + R(r * .3) + " " + -r + "Z"; }
function ego(x, y, k, c, r) { r = r || 6; c = c || NAP; return H(x, y, 0, 1, M("cbt-ego", feny(0, 0, R(r * 3.6), .95) + P(E(0, 0, r), mix(c, "#ffffff", .25), 1.5, K(c)) + T(E(-r * .3, -r * .35, r * .34, r * .28), "#ffffff", .95), "animation-delay:-" + R((k || 0) * .3) + "s")); }
function masni(x, y, s, c) { return H(x, y, 0, s, P("M-3 2C-8 14 -17 27 -27 36L-14 35L-9 44C-3 30 3 16 5 3Z", mix(c, "#5a3a78", .1), 1.7, K(c)) + P("M3 2C8 14 17 27 27 36L14 35L9 44C3 30 -3 16 -5 3Z", c, 1.7) + ket(P("M0 0C-9 -17 -34 -24 -41 -11C-46 0 -41 15 -30 15C-18 15 -6 9 0 0Z", c, 1.9) + L("M-6 -2C-16 -6 -24 -7 -31 -5M-7 2C-15 4 -21 6 -27 6", K(c), 1.3, .4) + F("M-36 -9C-31 -16 -22 -14 -15 -10", 2, .7)) + P("M-8 -8C-4 -11 4 -11 8 -8C11 -3 11 4 8 9C4 12 -4 12 -8 9C-11 4 -11 -3 -8 -8Z", c, 1.8) + F("M-5 -4C-3 -6 1 -6 4 -5", 1.6, .8)); }
function szelet(r0, r1, a, b) { var p = C.pont, q = function (z) { return R(z[0]) + " " + R(z[1]); }, n = b - a > 180 ? 1 : 0; return "M" + q(p(r1, a)) + "A" + r1 + " " + r1 + " 0 " + n + " 1 " + q(p(r1, b)) + "L" + q(p(r0, b)) + (r0 ? "A" + r0 + " " + r0 + " 0 " + n + " 0 " + q(p(r0, a)) : "") + "Z"; }
function kerek(x, y, r, c, n) { var s = P(E(0, 0, r) + E(0, 0, R(r * .8)), c, 2), i; n = n || 8; for (i = 0; i < n; i++) s = '<g transform="rotate(' + i * 360 / n + ')">' + P("M-2.4 0C-3.4 " + R(-r * .3) + " -3.4 " + R(-r * .5) + " -2 " + R(-r * .84) + "H2C3.4 " + R(-r * .5) + " 3.4 " + R(-r * .3) + " 2.4 0Z", c, 1.3) + "</g>" + s; return H(x, y, 0, 1, s + P(E(0, 0, R(r * .22)), ARANY, 1.7) + F("M" + R(-r * .66) + " " + R(-r * .6) + "A" + R(r * .9) + " " + R(r * .9) + " 0 0 1 " + R(-r * .1) + " " + R(-r * .89), 2, .7)); }
/* csíkos ernyő: (0,0) = a karimája közepe */
function ernyo(w, h, n, c, c2) { var s = "", i, X = function (i) { return -w + 2 * w / n * i; }, Y = function (x) { return R(9 * (1 - x * x / w / w)); };
  for (i = 0; i < n; i++) { var a = X(i), b = X(i + 1), cc = i % 2 ? c2 : c; s += '<path d="M0 ' + -h + "C" + R(a * .55) + " " + R(-h * .96) + " " + R(a * .96) + " " + R(-h * .5) + " " + R(a) + " " + Y(a) + "Q" + R((a + b) / 2) + " " + (Y((a + b) / 2) + 3) + " " + R(b) + " " + Y(b) + "C" + R(b * .96) + " " + R(-h * .5) + " " + R(b * .55) + " " + R(-h * .96) + " 0 " + -h + 'Z" fill="' + G(cc) + '" stroke="' + K(cc) + '" stroke-width="1.5" stroke-linejoin="round"/>'; }
  for (i = 0; i < n; i++) { a = X(i); b = X(i + 1); cc = i % 2 ? c : c2; s += P("M" + R(a) + " " + Y(a) + "Q" + R((a + b) / 2) + " " + (Y((a + b) / 2) + 3) + " " + R(b) + " " + Y(b) + "V" + (Y(b) + 7) + "Q" + R((a + b) / 2) + " " + (Y((a + b) / 2) + 27) + " " + R(a) + " " + (Y(a) + 7) + "Z", cc, 1.6); }
  return s + F("M" + R(-w * .74) + " " + R(-h * .44) + "C" + R(-w * .6) + " " + R(-h * .74) + " " + R(-w * .4) + " " + R(-h * .88) + " " + R(-w * .2) + " " + R(-h * .94), 3.4, .55) + gomb(0, -h - 5, 7); }
function lufi(c, f) { return P(f === "sziv" ? "M0 0C-34 -20 -42 -52 -28 -66C-16 -76 -4 -70 0 -58C4 -70 16 -76 28 -66C42 -52 34 -20 0 0Z" : "M0 0C-28 -14 -36 -46 -25 -64C-14 -80 14 -80 25 -64C36 -46 28 -14 0 0Z", c, 1.9) + P("M-4 5L0 -1L4 5Z", c, 1.4) + F("M-21 -44C-21 -56 -16 -64 -9 -67", 3.2, .8) + T("M22 -30C16 -16 8 -6 0 -1C-4 -3 -8 -6 -11 -9C2 -10 14 -18 22 -30Z", K(c), .13); }
/* vattacukor papírtölcséren; c2: a tölcsér csíkja */
function vatta(c, tolcs) { return (tolcs ? P("M-11 -2L0 52L11 -2Z", KREM, 1.7) + T("M-9 8L-2 42L1 48L6 24Z", tolcs, .75) + L("M-11 -2L0 52L11 -2Z", K(KREM), 1.7, 1) : "") + P("M-6 6C-32 9 -47 -14 -36 -31C-46 -51 -25 -70 -10 -62C-1 -81 30 -76 32 -56C51 -50 48 -24 34 -17C36 3 14 12 -6 6Z", c, 2) + L("M-24 -18C-30 -34 -14 -48 2 -44C18 -40 20 -22 6 -18C-4 -16 -8 -26 0 -30M14 -56C24 -54 28 -46 26 -38M-18 -4C-6 2 10 2 20 -6", K(c), 1.6, .3) + F("M-33 -42C-32 -52 -22 -58 -14 -55M-4 -64C2 -70 14 -70 20 -64", 3.2, .8); }

/* ── plüssállat: ül, varrott; (0,0) = az ülőkéje közepe, ~90 × 110. t: nyuszi, bagoly, cica, elefant, roka, uni, macko ── */
function szem(x, y, r) { return T(E(x, y, r, r * 1.22), "#3b2a3f") + T(E(x - r * .3, y - r * .45, r * .36), "#ffffff"); }
function plus(t, c) {
  var v = mix(c, "#ffffff", .62), k = K(c), s = "", fej = "M-31 -76C-33 -96 -17 -106 0 -106C17 -106 33 -96 31 -76C29 -57 15 -51 0 -51C-15 -51 -29 -57 -31 -76Z", pir = ket(T(E(-20, -68, 5.4, 3.6), "#ee7f9a", .5));
  if (t === "cica") s += P("M20 -6C36 -2 48 -14 44 -30C42 -40 32 -38 34 -28C36 -18 30 -12 20 -14Z", c, 1.7); if (t === "roka") s += P("M18 -4C38 4 58 -12 54 -36C48 -30 44 -32 38 -30C30 -28 24 -18 18 -14Z", c, 1.7) + P("M54 -36C48 -30 44 -32 41 -30C44 -24 48 -20 53 -20C55 -26 55 -32 54 -36Z", "#fff6ea", 1.2, k);
  if (t === "uni") s += tincs(20, -14, 52, 4, 12, LILA, 1.4) + tincs(20, -18, 54, -14, 10, ROZSA, 1.4);
  s += P("M-24 -4C-35 -18 -29 -46 -16 -54C-8 -58 8 -58 16 -54C29 -46 35 -18 24 -4C12 3 -12 3 -24 -4Z", c, 1.9) + T("M-14 -9C-18 -26 -12 -43 0 -44C12 -43 18 -26 14 -9C6 -4 -6 -4 -14 -9Z", v, .85) + L("M0 -42V-10", k, 1, .3);
  s += ket(P("M-19 -51C-34 -47 -42 -31 -36 -22C-30 -17 -22 -24 -17 -36Z", t === "bagoly" ? mix(c, "#5a3a78", .16) : c, 1.7));
  s += ket(P("M-37 -4C-40 -19 -21 -24 -12 -13C-7 -4 -12 3 -22 4C-31 5 -36 2 -37 -4Z", t === "bagoly" ? ARANY : c, 1.8) + (t === "bagoly" ? "" : T(E(-24, -7, 7.4, 6), v, .95)));
  if (t === "nyuszi") s += P("M-20 -98C-33 -122 -33 -148 -21 -150C-8 -150 -3 -124 -5 -103Z", c, 1.8) + T("M-18 -104C-26 -122 -26 -140 -20 -141C-12 -140 -10 -122 -11 -106Z", "#f7b6c6", .9) + P("M5 -103C6 -124 16 -146 28 -146C42 -144 50 -126 46 -112C42 -106 34 -110 32 -118C30 -112 26 -104 20 -98Z", c, 1.8);
  if (t === "cica") s += ket(P("M-29 -88C-32 -102 -31 -114 -27 -119C-18 -117 -10 -110 -6 -104Z", c, 1.8) + T("M-24 -96C-26 -104 -25 -109 -24 -111C-19 -110 -15 -106 -13 -103Z", "#f7b6c6", .9));
  if (t === "roka") s += ket(P("M-30 -86C-35 -104 -34 -118 -30 -124C-20 -120 -11 -112 -6 -104Z", c, 1.8) + T("M-25 -96C-28 -106 -27 -113 -26 -115C-20 -112 -15 -107 -13 -103Z", "#4a3040", .85));
  if (t === "elefant") s += ket(P("M-24 -98C-44 -108 -60 -92 -56 -72C-52 -56 -36 -56 -26 -66Z", c, 1.8) + T("M-28 -92C-42 -98 -50 -88 -48 -74C-45 -64 -36 -64 -29 -70Z", "#f7b6c6", .75));
  if (t === "macko") s += ket(P("M-28 -90C-38 -98 -36 -112 -25 -113C-15 -113 -11 -105 -12 -99Z", c, 1.8) + T(E(-24, -103, 5.4), v, .9));
  if (t === "bagoly") s += ket(P("M-30 -86C-34 -100 -34 -112 -32 -118C-24 -112 -15 -108 -8 -106Z", c, 1.8));
  if (t === "uni") s += ket(P("M-22 -98C-28 -108 -27 -116 -24 -120C-16 -116 -11 -110 -9 -104Z", c, 1.7)) + P("M-6 -102L0 -136L6 -102Z", ARANY, 1.7) + L("M-4 -110L4 -114M-3 -118L3 -122", K(ARANY), 1.3, .6);
  if (t === "uni") { s += tincs(10, -104, 38, -44, 15, LILA, 1.5) + tincs(-10, -104, -38, -48, -15, ROZSA, 1.5); fej = "M-27 -84C-28 -101 -15 -108 0 -108C15 -108 28 -101 27 -84C25 -72 21 -64 18 -55C13 -44 -13 -44 -18 -55C-21 -64 -25 -72 -27 -84Z"; }
  s += P(fej, c, 1.9) + F("M-24 -86C-22 -96 -13 -100 -5 -101", 2.6, .6);
  if (t === "bagoly") s += ket(P(E(-13, -80, 14), "#fff8ea", 1.6, k) + szem(-12, -80, 5.6)) + P("M-5 -74C-2 -77 2 -77 5 -74C4 -67 2 -64 0 -62C-2 -64 -4 -67 -5 -74Z", ARANY, 1.4) + L("M-8 -36C-5 -32 -3 -32 0 -36C3 -32 5 -32 8 -36M-8 -24C-5 -20 -3 -20 0 -24C3 -20 5 -20 8 -24", k, 1.5, .5);
  else if (t === "elefant") s += ket(szem(-13, -83, 3.8)) + P("M-9 -76C-10 -62 -10 -50 -4 -44C4 -38 14 -42 14 -50C12 -54 7 -53 5 -51C2 -54 5 -64 9 -76Z", c, 1.7) + L("M-8 -66C-4 -64 2 -64 6 -66M-8 -58C-5 -56 0 -56 4 -58", k, 1.2, .45) + pir;
  else {
    if (t === "roka") s += ket(T("M0 -66C-8 -74 -22 -74 -30 -70C-28 -58 -14 -52 0 -52Z", "#fff6ea", .98));
    else if (t === "uni") s += P("M-17 -56C-15 -65 15 -65 17 -56C18 -47 10 -43 0 -43C-10 -43 -18 -47 -17 -56Z", "#eddcf8", 1.2, k) + ket(T(E(-6, -55, 1.6, 2), k)) + L("M-6 -49C-2 -46 2 -46 6 -49", k, 1.4, .9);
    else s += P("M-15 -66C-14 -75 -6 -77 0 -77C6 -77 14 -75 15 -66C14 -57 6 -54 0 -54C-6 -54 -14 -57 -15 -66Z", v, 1.2, k);
    s += ket(szem(-14, -83, 4)) + (t === "uni" ? "" : P("M-4.6 -73C-2 -75 2 -75 4.6 -73C4 -69 2 -67 0 -66.4C-2 -67 -4 -69 -4.6 -73Z", t === "cica" || t === "nyuszi" ? "#ee7f9a" : "#4a3040", 1) + L("M0 -66V-63M-6 -62C-4 -59 -1 -59 0 -62.4C1 -59 4 -59 6 -62", k, 1.5, .9)) + pir;
    if (t === "cica") s += ket(L("M-22 -68L-38 -71M-22 -64L-37 -62", k, 1.1, .55)) + L("M-7 -103C-6 -99 -6 -96 -7 -93M0 -104V-92M7 -103C6 -99 6 -96 7 -93", mix(c, "#7a3a1a", .5), 2.4, .8);
    if (t === "uni") s += tincs(2, -108, -17, -88, 8, LILA, 1.3) + tincs(5, -108, 17, -92, 8, ROZSA, 1.3);
  }
  return s;
}

/* ── mézeskalács: barna tészta fehér cukormázzal ── */
var MESZ = "#b8683f";
function hullam(d, w) { return '<path d="' + d + '" fill="none" stroke="#fff8ee" stroke-width="' + (w || 3.4) + '" stroke-linecap="round" stroke-dasharray="' + (w ? w * .1 : .4) + " " + (w ? w * 1.7 : 6.2) + '"/>'; }
function mezSziv(r, c, disz) {   /* disz: "tukor" = a nagy, tükrös szív */
  var s = P(sziv(r), MESZ, 2) + '<g transform="scale(.86)">' + L(sziv(r), "#fff8ee", 2, .95) + "</g>" + '<g transform="scale(.93)">' + hullam(sziv(r), R(r * .1 + 1)) + "</g>";
  if (disz === "tukor") { s += H(0, -r * .1, 0, 1, P(E(0, 0, r * .4), "#fff8ee", 2, K(MESZ)) + P(E(0, 0, r * .32), "#cfe6f8", 1.6, "#a07f3a") + T("M" + R(-r * .2) + " " + R(r * .1) + "L" + R(r * .08) + " " + R(-r * .24) + "L" + R(r * .17) + " " + R(-r * .18) + "L" + R(-r * .1) + " " + R(r * .18) + "Z", "#ffffff", .85)); for (var i = 0; i < 9; i++) { var a = i * 40 * Math.PI / 180; s += H(r * .4 * Math.sin(a), -r * .1 - r * .4 * Math.cos(a), i * 40, r / 86, P(sziv(9), i % 2 ? "#fff8ee" : ROZSA, 1.2, K(KORALL))); }
    s += ket(H(-r * .6, -r * .42, -20, r / 90, C.virag("#ff9fb6")) + L("M" + R(-r * .5) + " " + R(r * .16) + "C" + R(-r * .44) + " " + R(r * .34) + " " + R(-r * .28) + " " + R(r * .5) + " " + R(-r * .12) + " " + R(r * .6), "#8fd39a", 3.4, 1) + H(-r * .32, r * .4, -30, r / 110, P("M0 0C-9 -6 -9 -17 0 -23C9 -17 9 -6 0 0Z", "#8fd39a", 1.2))) + H(0, r * .66, 0, r / 100, P(sziv(10), KORALL, 1.3)); }
  else s += H(0, -r * .12, 0, 1, P(sziv(r * .42), c, 1.4)) + ket(H(-r * .55, -r * .4, 0, r / 74, C.virag("#fff8ee"))) + H(0, r * .52, 0, r / 80, C.virag("#fff8ee"));
  return s;
}
function mezLo() {   /* mézeskalács lovacska, szarvval */
  return P("M-34 0C-38 -14 -36 -26 -40 -34C-50 -34 -58 -26 -62 -14C-66 -30 -58 -50 -40 -52C-24 -56 -8 -52 6 -54C16 -58 20 -72 28 -82L24 -96L36 -90C46 -88 58 -76 64 -66C66 -58 58 -52 50 -56C44 -58 40 -58 38 -54C38 -44 36 -36 32 -28C32 -18 34 -8 32 0H20C18 -10 16 -18 12 -24C2 -20 -10 -20 -18 -24C-22 -16 -22 -8 -22 0Z", MESZ, 2) + P("M34 -90L42 -88L50 -110Z", "#ffe7a6", 1.3, K(ARANY)) + hullam("M-52 -26C-50 -40 -42 -46 -30 -47C-14 -48 0 -46 12 -48C22 -54 26 -68 33 -80", 3) + P("M-22 -46C-14 -42 -2 -42 6 -47C8 -38 4 -30 -4 -28C-12 -28 -20 -32 -22 -46Z", KORALL, 1.3) + hullam("M-20 -42C-16 -32 0 -30 5 -43", 2.6) + T(E(47, -73, 2.4, 3), "#fff8ee") + L("M28 -84C22 -76 24 -70 18 -62M32 -78C28 -70 30 -64 25 -56", "#fff8ee", 2.6, 1) + ket("") + L("M-32 -4H-24M22 -4H30", "#fff8ee", 2.8, 1);
}
function mezSark() {   /* mézeskalács kissárkány */
  return P("M-30 0C-34 -14 -32 -24 -30 -34C-36 -42 -38 -50 -36 -57C-46 -53 -60 -53 -66 -60C-70 -66 -68 -74 -60 -76C-54 -84 -44 -90 -36 -90L-33 -105L-24 -91L-13 -103L-14 -86C-8 -80 -6 -70 -8 -62L3 -62L0 -52L13 -49L10 -42C24 -40 34 -32 38 -20C46 -16 54 -22 52 -32L43 -33L58 -48L68 -30L60 -31C62 -14 50 -2 34 0H20C18 -8 12 -12 4 -12C-4 -12 -8 -8 -10 0Z", MESZ, 2) + P("M0 -40C-6 -60 8 -82 30 -88C27 -80 31 -74 39 -72C33 -68 33 -62 37 -55C29 -56 24 -51 22 -43C15 -47 7 -46 0 -40Z", MENTA, 1.4) + hullam("M26 -80C16 -74 8 -62 6 -50", 2.6) +
    P(E(-40, -76, 4, 5), "#fff8ee", 1, K(MESZ)) + T(E(-41, -75, 1.9, 2.6), "#3b2a3f") + L("M-62 -62C-56 -59 -48 -60 -43 -64", "#fff8ee", 2.2, 1) + T(E(-61, -71, 1.8), "#fff8ee") + L("M-26 -50C-28 -38 -24 -28 -25 -14M-18 -48C-20 -36 -16 -28 -17 -16", "#fff8ee", 2.6, 1) + hullam("M8 -34C20 -32 28 -24 32 -12", 3) + L("M-28 -4H-14M23 -4H32", "#fff8ee", 2.8, 1);
}

/* ═════════════ A NYOLC NAPPALI TÁRGY ═════════════ */
var TARGY = [null,

/* 1. csíkos ponyvatető: (0,0) = a gerenda közepe */
{ nev: "Csíkos ponyvatető", dn: ["aranyozott gerenda", "csíkos ponyva", "csipkés szegély", "zászlófüzérek", "cégér két nyíllal"], vb: [-640, -118, 1280, 270], el: "a szegély lengeni kezd, a cégér felragyog", kivul: 1,
  r: function (uni, n) {
    var db = n, X = function (i) { return -600 + 1200 / n * i; }, i, c, ge = "", po = "", sz = "", fu = "", ce; n = 13;
    ge = P("M-598 -14C-200 -20 200 -20 598 -14V16C200 10 -200 10 -598 16Z", ARANY, 2.6) + F("M-588 -8C-200 -14 100 -14 420 -11", 2.6, .75) + ket(P("M-612 -22H-560V24C-570 34 -602 34 -612 24Z", ARANY, 2.3) + P("M-586 -8L-576 3L-586 14L-596 3Z", KORALL, 1.6)) + [-440, -330, -220, 220, 330, 440].map(function (x) { return H(x, 0, 0, 1, P(csillag(9), KREM, 1.4)); }).join("");
    for (i = 0; i < n; i++) { c = i % 2 ? KREM : KORALL; po += '<path d="M' + R(X(i) * .9) + " -116C" + R(X(i) * .93) + " -70 " + R(X(i) * .97) + " -34 " + R(X(i)) + " -4H" + R(X(i + 1)) + "C" + R(X(i + 1) * .97) + " -34 " + R(X(i + 1) * .93) + " -70 " + R(X(i + 1) * .9) + ' -116Z" fill="' + G(c) + '" stroke="' + K(c) + '" stroke-width="2" stroke-linejoin="round"/>'; }
    po += F("M-520 -100C-534 -66 -546 -40 -560 -20", 4.6, .55) + T("M300 -116C330 -70 350 -34 362 -4H600C582 -34 556 -80 540 -116Z", SOT, .08);
    for (i = 0; i < n; i++) { c = i % 2 ? KORALL : KREM; sz += mz(db, "cbt-fodor", P("M" + R(X(i)) + " -8H" + R(X(i + 1)) + "V14Q" + R((X(i) + X(i + 1)) / 2) + " 66 " + R(X(i)) + " 14Z", c, 2) + F("M" + R(X(i) + 12) + " 14Q" + R(X(i) + 22) + " 30 " + R((X(i) + X(i + 1)) / 2 - 6) + " 36", 2.4, .6) + gomb(R((X(i) + X(i + 1)) / 2), 43, 5.4), "animation-delay:-" + R(i * .23) + "s"); }
    sz = T("M-590 14H590V62C300 40 -300 40 -590 62Z", SOT, .14) + sz + L("M-600 -8H600", ARANY, 6, 1) + L("M-600 -10H600", "#fff3cf", 1.6, .8);
    fu = C.fuzer(-590, 22, -214, 26, 40, 9) + C.fuzer(214, 26, 590, 22, 40, 9) + gomb(-214, 24, 7) + gomb(214, 24, 7);
    ce = P(E(0, 0, 56), ARANY, 2.8) + P(E(0, 0, 45), "#fffaf0", 2, "#a07f3a") + H(-30, 20, -38, .74, C.nyil("u")) + '<g transform="scale(-1 1)">' + H(-30, 20, -38, .74, C.nyil("s")) + "</g>" + H(0, 30, 0, 1, P(csillag(9), KORALL, 1.4)) + F("M-43 -26C-36 -40 -24 -47 -10 -49", 3.2, .8);
    return [[2, po], [1, ge], [3, sz], [4, fu], [5, feny(0, 4, 120, .9, "cb-lukt") + ce + C.csill(-62, -34, 10, 0) + C.csill(64, 30, 8, 1.2)]];
  } },

/* 2. nyereménypolc: (0,0) = a talpa közepe */
{ nev: "Nyereménypolc", dn: ["faragott polc", "két nyuszi", "bagoly és cica", "elefánt és róka", "plüssunikornis a tetején"], vb: [-190, -500, 380, 520], el: "az unikornis köré fény gyúl, és bólogatni kezd",
  r: function (uni, n) {
    var p = H(0, 2, 0, 1, arnyek(168, 16)), y, c = "#b58ad0";
    p += P("M-140 -342C-100 -352 -60 -350 -40 -366C-20 -384 20 -384 40 -366C60 -350 100 -352 140 -342V-6H-140Z", mix(FA, "#ffffff", .12), 2.6, "#6a4148") + P("M-124 -326H124V-20H-124Z", "#7e5a8e", 2, "#4a2f4c") + T("M-124 -326H124V-300C40 -290 -40 -290 -124 -300Z", "#2a1f3c", .28);
    for (y = 0; y < 5; y++) p += L("M" + (-99 + y * 49.5) + " -322V-24", "#5c3f70", 1.8, .55);
    p += H(0, -346, 0, 1, P(sziv(14), KORALL, 1.8)) + ket(L("M-22 -350C-40 -340 -60 -338 -80 -340C-96 -342 -104 -336 -100 -330", ARANY, 3.4, 1));
    var polc = function (y) { return T("M-122 " + (y + 12) + "H122V" + (y + 24) + "C40 " + (y + 32) + " -40 " + (y + 32) + " -122 " + (y + 24) + "Z", "#2a1f3c", .22) + P("M-146 " + y + "C-60 " + (y - 3) + " 60 " + (y - 3) + " 146 " + y + "V" + (y + 14) + "C60 " + (y + 11) + " -60 " + (y + 11) + " -146 " + (y + 14) + "Z", FA, 2.2) + F("M-138 " + (y + 4) + "C-60 " + (y + 1) + " 20 " + (y + 1) + " 80 " + (y + 2), 2, .6) + [-118, -59, 0, 59, 118].map(function (x) { return gomb(x, y + 7, 3); }).join(""); };
    p += P("M-152 -18H152V0H132V-6H-132V0H-152Z", FA, 2.4);
    var al = function (x, y, s, t, c, k) { return H(x, y, 0, s, mz(n, "cbt-bolint", plus(t, c), "animation-delay:-" + k + "s")); };
    return [[1, p + polc(-226) + polc(-122) + polc(-22)], [2, al(-60, -24, .66, "nyuszi", "#f7bfd0", 0) + al(58, -24, .66, "nyuszi", "#b5d4f3", 1.1)], [3, al(-58, -124, .72, "bagoly", "#b79ae2", .5) + al(58, -124, .74, "cica", "#f5b877", 1.7)], [4, al(-60, -228, .72, "elefant", "#a9c6ea", .9) + al(56, -228, .7, "roka", "#ee9460", 2.1)],
      [5, feny(0, -432, 104, .95, "cb-lukt") + H(0, -372, 0, 1, P("M-46 6C-46 -10 46 -10 46 6C40 14 -40 14 -46 6Z", KORALL, 2)) + al(0, -374, .9, "uni", "#fdf4fb", .3) + C.csill(-64, -440, 11, 0) + C.csill(62, -466, 9, .9) + C.csill(58, -396, 7, 1.7)]];
  } },

/* 3. eredménytábla: (0,0) = a felső közepe, a falon lóg. Szám nincs rajta: patkó és sárkányláb alatt csillagok */
{ nev: "Eredménytábla égősorral", dn: ["krétatábla fakeretben", "patkó és sárkányláb címer", "csillagsorok", "égősor", "rézcsengő"], vb: [-190, -70, 380, 400], el: "megszólal a csengő, és körbefutnak a fények", kivul: 3,
  r: function (uni, n) {
    var a = L("M-84 -62L-96 8M84 -62L96 8", "#54324a", 6, 1) + L("M-84 -62L-96 8M84 -62L96 8", "#e6c78e", 3, 1) + '<path d="' + rr(-138, 12, 292, 262, 20) + '" fill="' + SOT + '" opacity=".2"/>', i, x, y, eg = "", cs = "", q = [];
    a += P(rr(-148, 0, 296, 262, 20), FA, 2.8) + F("M-128 9H70", 2.8, .55) + P(rr(-124, 24, 248, 214, 11), C.lin("cb-pala", [[0, "#4d6a68"], [1, "#354c4f"]]), 2.4, "#54324a") + L("M0 40V222", "#fdf8ea", 2.6, .7) + L("M-108 92H-14M14 92H108", "#fdf8ea", 2.2, .55) + T("M-100 190C-60 160 40 214 104 172C80 220 -50 224 -100 190Z", "#ffffff", .05) +
      P("M-128 262H128V274C60 278 -60 278 -128 274Z", mix(FA, "#ffffff", .12), 2.2) + P(rr(-70, 254, 34, 9, 4), "#fffaf0", 1.4, "#a58a9a") + P(rr(-28, 254, 24, 9, 4), ROZSA, 1.4);
    var cimer = H(-61, 58, 0, 1, P(E(0, 0, 27), KEK, 2) + P("M-15 12C-20 -8 -14 -20 0 -20C14 -20 20 -8 15 12L7 12C11 -4 8 -12 0 -12C-8 -12 -11 -4 -7 12Z", "#fff6dc", 1.7, K(ARANY)) + [[-12, 4], [-12, -7], [12, 4], [12, -7], [0, -16]].map(function (z) { return T(E(z[0], z[1], 1.6), K(ARANY)); }).join("") + F("M-20 -10C-17 -17 -12 -21 -7 -22", 2, .7)) +
      H(61, 58, 0, 1, P(E(0, 0, 27), MENTA, 2) + P("M0 17C-9 17 -13 9 -9 3L-17 -7L-6 -4L-2 -19L5 -5L16 -10L9 3C13 9 9 17 0 17Z", "#fff6dc", 1.7, "#2f6b5c") + F("M-20 -10C-17 -17 -12 -21 -7 -22", 2, .7));
    [[-61, 5], [61, 4]].forEach(function (o) { for (i = 0; i < o[1]; i++) { x = o[0] + (i % 3 - 1) * 32; y = 122 + Math.floor(i / 3) * 40; cs += H(x, y, i * 8 - 10, 1, P(csillag(15), o[0] < 0 ? NAP : "#ffb27a", 1.7) + F("M-4 -6L-1 -10", 2, .8)); } });
    for (i = 0; i < 9; i++) { q.push([-124 + i * 31, 12]); } for (i = 1; i < 8; i++) q.push([136, 12 + i * 30]); for (i = 0; i < 9; i++) q.push([124 - i * 31, 250]); for (i = 7; i > 0; i--) q.push([-136, 12 + i * 30]);
    q.forEach(function (z, k) { eg += ego(z[0], z[1], k % 6, k % 2 ? "#ff9db0" : NAP, 6.4); });
    var csengo = H(0, -8, 0, 1, M("cbt-csong", L("M0 -26V-12", K(ARANY), 4, 1) + P("M0 -20C20 -20 20 2 25 16C28 22 -28 22 -25 16C-20 2 -20 -20 0 -20Z", ARANY, 2.2) + P(E(0, 23, 6), "#e8a63a", 1.6) + P("M-28 15H28V21H-28Z", "#ffdf8a", 1.6, K(ARANY)) + F("M-13 -4C-12 -10 -8 -14 -3 -15", 2.8, .9) + masni(0, -20, .62, KORALL)));
    return [[1, a], [2, cimer], [3, cs], [4, eg], [5, feny(0, 0, 70, .9, "cb-lukt") + csengo + C.csill(-44, -22, 9, 0) + C.csill(46, -16, 8, 1)]];
  } },

/* 4. mézeskalács szívek állványa: (0,0) = a talpa közepe */
{ nev: "Mézeskalács szívek állványa", dn: ["fenyőállvány", "nagy, tükrös szív", "kis szívek sora", "lovacska és kissárkány", "szalagcsokor"], vb: [-180, -452, 360, 472], el: "a szívek himbálózni kezdenek, a tükör megcsillan", kivul: 4,
  r: function (uni, n) {
    var a = H(0, 2, 0, 1, arnyek(150, 15)) + ket(P("M-138 0L-128 -372H-112L-114 0Z", FA, 2.3, null, "v") + P("M-152 0C-150 -14 -140 -18 -126 -18C-112 -18 -102 -14 -100 0Z", FA, 2.2) + gomb(-120, -380, 10, KORALL)) + P("M-146 -350C-60 -358 60 -358 146 -350V-332C60 -340 -60 -340 -146 -332Z", FA, 2.3) + F("M-138 -345C-60 -352 30 -352 90 -349", 2.2, .6) + P("M-132 -178C-60 -184 60 -184 132 -178V-164C60 -170 -60 -170 -132 -164Z", mix(FA, "#ffffff", .1), 2) + P("M-126 -40C-60 -44 60 -44 126 -40V-26C60 -30 -60 -30 -126 -26Z", mix(FA, "#ffffff", .1), 2);
    a += [-84, -28, 28, 84].map(function (x) { return gomb(x, -341, 3.6) + gomb(x * 1.02, -171, 3.4); }).join("") + P("M-150 -376C-100 -436 100 -436 150 -376C100 -392 -100 -392 -150 -376Z", MENTA, 2.4) + hullam("M-138 -382C-90 -404 90 -404 138 -382", 4.4) + F("M-112 -398C-80 -414 -40 -420 0 -420", 2.8, .6);
    var log = function (x, y0, y, s, k) { return mz(n, "cbt-himba", L("M" + x + " " + y0 + "V" + (y - 14), KORALL, 3, 1) + H(x, y, 0, 1, s), "transform-origin:" + x + "px " + y0 + "px;animation-delay:-" + k + "s"); };
    var nagy = log(0, -338, -262, mezSziv(66, ROZSA, "tukor"), .4), kis = [[-84, ROZSA], [-28, NAP], [28, "#a9d8f2"], [84, "#c9b2f0"]].map(function (q, i) { return log(q[0], -170, -136 + (i % 2) * 9, mezSziv(23, q[1]), i * .5); }).join("") + log(-92, -338, -268, mezSziv(24, "#a9d8f2"), 1) + log(92, -338, -268, mezSziv(24, NAP), 1.6);
    var allat = H(-58, -42, 0, .68, mezLo()) + H(62, -42, 0, .7, mezSark());
    var csokor = ket(L("M-10 -404C-40 -396 -70 -380 -92 -352C-100 -338 -92 -330 -98 -316", KORALL, 5, 1) + L("M-6 -402C-26 -388 -46 -372 -56 -350", ROZSA, 4.4, 1)) + masni(0, -414, 1.25, KORALL) + P(E(0, -414, 9), ARANY, 1.6);
    return [[1, a], [2, nagy], [3, kis], [4, allat], [5, csokor + C.csill(12, -282, 13, 0) + C.csill(-112, -300, 8, 1.1) + C.csill(104, -140, 8, 2)]];
  } },

/* 5. vattacukorgép: (0,0) = a talaj közepe */
{ nev: "Vattacukorgép", dn: ["kerekes kocsi", "ezüst üst", "csíkos napernyő", "kész vattacukrok", "óriás vattacukor a pálcán"], vb: [-170, -430, 340, 450], el: "forogni kezd az üst, és szállnak a cukorszálak",
  r: function (uni, n) {
    var c = "#f39ab4", i, a = H(0, 2, 0, 1, arnyek(140, 14)), po, ust, er, ke = "", na;
    a += P("M-100 -140C-124 -146 -146 -142 -152 -124L-154 -104H-143L-141 -120C-138 -132 -122 -134 -98 -128Z", ARANY, 1.8) + P("M-158 -108H-139V-86C-143 -82 -154 -82 -158 -86Z", LILA, 1.7) + P("M-110 -152H110L98 -64C40 -52 -40 -52 -98 -64Z", c, 2.5) + P("M-90 -138H90L82 -76C36 -68 -36 -68 -82 -76Z", mix(c, "#ffffff", .5), 1.8, K(c)) + H(0, -106, 0, 1, P("M-24 14C-40 14 -44 0 -34 -6C-34 -18 -18 -24 -10 -16C-4 -26 16 -26 20 -14C32 -18 42 -8 36 2C36 12 26 16 18 14Z", "#ffffff", 1.6, K(c)) + F("M-28 -6C-26 -12 -20 -14 -14 -12", 2, .9)) + ket(H(-62, -106, 0, 1, P(csillag(11), ARANY, 1.5)));
    a += kerek(-66, -40, 40, "#7ea9e0") + kerek(66, -40, 40, "#7ea9e0") + P("M-126 -166C-40 -161 40 -161 126 -166V-149C40 -144 -40 -144 -126 -149Z", "#f1c790", 2.3, "#6a4148") + F("M-118 -161C-40 -157 30 -157 80 -159", 2.2, .7);
    po = P("M-4 -160H4V-350H-4Z", ARANY, 1.8, null, "v"); er = po + H(0, -330, 0, 1, ernyo(140, 74, 8, "#a98be0", KREM));
    ust = P("M-64 -210H64C68 -194 62 -174 50 -164C20 -158 -20 -158 -50 -164C-62 -174 -68 -194 -64 -210Z", EZUST, 2.3, "#4a4560") + F("M-54 -198C-54 -186 -50 -176 -44 -170", 3, .9) + P(E(0, -210, 66, 14), "#eef2fb", 2.2, "#4a4560") + P(E(0, -209, 56, 10), "#f7bcd0", 1.6, "#a5607c") + L("M-40 -186H40", "#8b93b0", 1.6, .6) + gomb(0, -184, 5, KORALL);
    [[-98, ROZSA, KORALL, -9], [-76, "#bfe0f5", KEK, 6], [82, "#fff0b0", ARANY, -6], [104, "#d9c6f6", LILA, 9]].forEach(function (q) { ke += H(q[0], -204, q[3], .62, vatta(q[1], q[2])); }); ke += ket(P("M-116 -180H-60V-164H-116Z", MENTA, 1.8) + L("M-112 -174H-64", "#fff8ee", 2, .8));
    na = M("cbt-lebeg", L("M0 -206V-250", KREM, 6, 1) + L("M-3 -206V-250", "#c79a6a", 1.4, .8) + H(0, -252, 0, 1.06, vatta("#fbaecb")));
    var szal = ""; for (i = 0; i < 5; i++) szal += M("cbt-szal", L("M-50 " + (-216 - i * 3) + "C-30 " + (-232 - i * 7) + " 30 " + (-228 - i * 7) + " 50 " + (-214 - i * 4), "#fbc6da", 2.2, .9), "animation-delay:-" + i * .4 + "s");
    return [[1, a], [3, er], [2, ust], [4, ke], [5, na + szal + C.csill(-52, -262, 8, 0, "#fff0f6") + C.csill(56, -240, 9, 1.1, "#fff0f6") + C.csill(30, -318, 7, 1.8, "#fff0f6")]];
  } },

/* 6. szerencsekerék: (0,0) = a talpa közepe. A mezőin képek vannak, szám nincs */
{ nev: "Szerencsekerék", dn: ["csillagos állvány", "színes kerék", "képek a mezőkre", "arany perem szegecsekkel", "mutató"], vb: [-180, -420, 360, 440], el: "megpördül a kerék, kattog a mutató",
  r: function (uni, n) {
    var a = H(0, 2, 0, 1, arnyek(128, 14)), i, k = "", kp = "", pe = "", Q = -222, SZ = [KORALL, "#ffd98a", "#7ccaaa", "#fdf3df", "#a98be0", "#9cc9f0"];
    a += ket(P("M-14 -236L-104 -8H-80L6 -222Z", FA, 2.4) + L("M-24 -190L-88 -26", "#fff2d6", 2.2, .5)) + P("M-62 -96C-20 -102 20 -102 62 -96V-80C20 -86 -20 -86 -62 -80Z", FA, 2.2) + P("M-124 -16C-40 -20 40 -20 124 -16V2C40 8 -40 8 -124 2Z", LILA, 2.4) + F("M-114 -11C-40 -15 20 -15 70 -13", 2.2, .6) + [-88, -44, 0, 44, 88].map(function (x) { return H(x, -7, 0, 1, P(csillag(7.5), ARANY, 1.2)); }).join("");
    for (i = 0; i < 12; i++) k += '<path d="' + szelet(0, 118, -105 + i * 30, -75 + i * 30) + '" fill="' + C.rad("cbt-k" + SZ[i % 6].slice(1), [[0, mix(SZ[i % 6], "#ffffff", .45)], [.7, SZ[i % 6]], [1, mix(SZ[i % 6], "#4a2f6c", .22)]], 'gradientUnits="userSpaceOnUse" cx="-20" cy="-30" r="140"') + '" stroke="' + K(SZ[i % 6]) + '" stroke-width="1.8" stroke-linejoin="round"/>';
    k = P(E(0, 0, 124), FA, 2.4) + k;
    var KEP = [P(csillag(17), ARANY, 1.6), P(sziv(14), KORALL, 1.6), C.virag(ROZSA) + "", P(hold(15), "#fff3c4", 1.6, K(ARANY)), P("M0 -16L14 -3L0 17L-14 -3Z", "#8fd0f0", 1.6) + L("M-14 -3H14M0 -16L-5 -3L0 17M0 -16L5 -3", K("#8fd0f0"), 1.1, .6), [0, 120, 240].map(function (d) { return '<g transform="rotate(' + d + ')">' + H(0, -8, 180, 1, P(sziv(8), "#7fc77e", 1.3)) + "</g>"; }).join("") + L("M0 4C1 9 3 13 6 16", "#3f7f52", 2.6, 1)];
    for (i = 0; i < 12; i++) kp += '<g transform="rotate(' + i * 30 + ') translate(0 -84)">' + KEP[(i * 5 + (i > 5 ? 1 : 0)) % 6] + "</g>";
    pe = P(E(0, 0, 134) + E(0, 0, 118), ARANY, 2.4) + F("M-96 -82A126 126 0 0 1 -20 -124", 3, .8); for (i = 0; i < 12; i++) { var q = C.pont(126, -105 + i * 30); pe += gomb(R(q[0]), R(q[1]), 6, i % 2 ? KORALL : "#fff3c4"); }
    var W = function (b) { return H(0, Q, 0, 1, mz(n, "cbt-porget", b)); };
    var mu = H(0, Q - 136, 0, 1, M("cbt-kattog", P("M-17 -34C-6 -40 6 -40 17 -34C18 -12 8 6 0 22C-8 6 -18 -12 -17 -34Z", "#e2476a", 2.2) + F("M-10 -28C-10 -16 -7 -6 -4 2", 2.4, .7) + gomb(0, -24, 6))) + W(P(E(0, 0, 25), ARANY, 2.2) + P(csillag(17), "#fff6dc", 1.6, K(ARANY)) + F("M-17 -11C-13 -18 -7 -20 -2 -20", 2, .9));
    return [[1, a], [2, W(k)], [3, W(kp)], [4, W(pe)], [5, mu + C.csill(-104, -330, 9, 0) + C.csill(112, -300, 10, 1.3)]];
  } },

/* 7. óriás plüssmackó: (0,0) = a dobogó alja */
{ nev: "Óriás plüssmackó", dn: ["csillagos dobogó", "a mackó", "nagy masni", "kismackó az ölébe", "lufik a mancsába"], vb: [-190, -620, 380, 640], el: "a lufik felszállnak, a mackó bólogat", kivul: 7,
  r: function (uni, n) {
    var c = "#dc9f63", v = "#f7dcb0", k = K(c), D = -40;
    var d = H(0, 2, 0, 1, arnyek(168, 18)) + P("M-150 -40V-6C-150 18 150 18 150 -6V-40Z", LILA, 2.6) + T("M-150 -14C-150 10 150 10 150 -14V-6C150 18 -150 18 -150 -6Z", "#2a1f3c", .16) + P(E(0, -40, 150, 23), "#fbe6c8", 2.4, "#6a4148") + F("M-128 -46C-90 -58 -40 -61 0 -61", 3, .8) + [-112, -58, 0, 58, 112].map(function (x) { return H(x, -14 + (x ? (Math.abs(x) > 80 ? -5 : 0) : 2), 0, 1, P(csillag(12), ARANY, 1.6)); }).join("");
    var m = H(0, -44, 0, 1, arnyek(130, 14)) +
      P("M-78 -10C-106 -60 -94 -132 -58 -162C-30 -178 30 -178 58 -162C94 -132 106 -60 78 -10C40 9 -40 9 -78 -10Z", c, 2.6) + T("M-46 -22C-62 -60 -52 -112 -26 -130C-8 -138 8 -138 26 -130C52 -112 62 -60 46 -22C22 -8 -22 -8 -46 -22Z", v, .9) +
      T("M-60 -154C-98 -148 -126 -112 -121 -80C-116 -60 -94 -58 -81 -73C-72 -86 -62 -104 -54 -120C-46 -134 -48 -150 -60 -154Z", G(c)) + L("M-66 -152C-100 -146 -126 -112 -121 -80C-116 -60 -94 -58 -81 -73C-74 -83 -66 -96 -60 -108", k, 2.4, 1) + L("M-112 -74C-108 -70 -104 -68 -100 -68", k, 1.8, .6) +
      ket(P("M-130 -22C-140 -62 -106 -86 -74 -71C-46 -58 -42 -22 -58 -2C-76 13 -124 12 -130 -22Z", c, 2.5) + P("M-120 -28C-124 -52 -106 -64 -88 -58C-68 -50 -66 -26 -76 -12C-90 0 -116 -4 -120 -28Z", v, 1.6, k) + H(-95, -26, 0, 1, P(sziv(12), "#ef9fb0", 1.3)) + [[-108, -48], [-94, -53], [-80, -46]].map(function (q) { return T(E(q[0], q[1], 4.6, 5.4), "#ef9fb0"); }).join("")) +
      ket(P("M-72 -274C-102 -284 -106 -322 -78 -333C-54 -340 -38 -320 -40 -300Z", c, 2.4) + T("M-70 -288C-88 -294 -90 -314 -74 -320C-60 -323 -52 -312 -52 -302Z", "#ef9fb0", .75)) +
      P("M-84 -234C-88 -288 -46 -312 0 -312C46 -312 88 -288 84 -234C80 -188 42 -164 0 -164C-42 -164 -80 -188 -84 -234Z", c, 2.6) + T("M84 -234C80 -188 42 -164 0 -164C-20 -164 -40 -170 -56 -181C-10 -176 52 -190 74 -262C82 -254 85 -244 84 -234Z", k, .13) + F("M-70 -256C-64 -284 -40 -296 -18 -299", 5, .55) +
      P("M-38 -214C-38 -238 -17 -245 0 -245C17 -245 38 -238 38 -214C36 -193 17 -184 0 -184C-17 -184 -36 -193 -38 -214Z", v, 1.8, k) + P("M-14 -235C-8 -241 8 -241 14 -235C13 -224 4 -218 0 -217C-4 -218 -13 -224 -14 -235Z", "#5a3448", 1.6) + F("M-7 -236C-3 -238 1 -238 4 -237", 2, .8) + L("M0 -217V-208M-16 -206C-11 -197 -3 -198 0 -207C3 -198 11 -197 16 -206", k, 2.6, 1) + ket(szem(-33, -250, 7.4) + L("M-46 -268C-40 -274 -32 -274 -27 -271", k, 2.4, .7) + T(E(-55, -222, 12, 8), "#ee7f9a", .42)) + L("M-6 -308C-4 -300 -4 -294 -6 -288M4 -309C7 -302 7 -296 6 -290", k, 1.8, .5);
    var jobb = T("M48 -134C88 -142 120 -190 126 -226C127 -248 104 -254 92 -236C84 -214 74 -200 60 -188C44 -176 34 -146 48 -134Z", G(c)) + L("M66 -140C98 -158 121 -194 126 -226C127 -248 104 -254 92 -236C86 -220 80 -208 72 -199", k, 2.4, 1) + L("M97 -238C101 -233 106 -230 112 -230", k, 1.8, .6);
    var lf = [[30, -430, KORALL, "", -14], [84, -470, NAP, "sziv", -4], [138, -432, "#8fc4ee", "", 12], [58, -384, "#7ccaaa", "", -8], [112, -388, LILA, "", 8]], zs = "", lu = "";
    lf.forEach(function (q) { zs += L("M110 -236C" + R((110 + q[0]) / 2 + q[4]) + " -290 " + q[0] + " -330 " + q[0] + " " + q[1], "#7a5f86", 1.7, .85); lu += H(q[0], q[1], q[4], 1.04, lufi(q[2], q[3])); });
    var B = function (b) { return H(0, D, 0, 1, mz(n, "cbt-bolint", b)); };
    return [[1, d], [2, B(m)], [4, H(-4, D - 16, 0, .92, mz(n, "cbt-bolint", plus("macko", "#a9745a"), "animation-delay:-1s"))], [2, B(jobb)], [3, B(masni(0, -160, 1.32, "#e2577c") + P(E(0, -160, 9), ARANY, 1.6))], [5, H(0, D, 0, 1, M("cbt-lebeg", zs + lu)) + C.csill(-40, -420, 9, .4) + C.csill(150, -400, 9, 1.4)]];
  } },

/* 8. fénykapu: (0,0) = a küszöb közepe. A kulcsa az arany hold: attól nyílik ki, mögötte az esti búcsú */
{ nev: "Fénykapu", dn: ["két csavart oszlop", "csillagos ív", "kétszárnyú ajtó", "égősor", "arany hold"], vb: [-190, -500, 380, 520], el: "kigyúlnak az égők, kinyílik a kapu, és mögötte ott az esti búcsú", elt: 3,
  r: function (uni, n) {
    var IV = "M-88 4V-302C-88 -386 88 -386 88 -302V4Z", i, q, osz, iv, aj, eg = "", ho, nyit;
    osz = H(0, 2, 0, 1, arnyek(166, 14)) + ket(H(-112, 0, 0, 1, P("M-15 -20C-15 -100 -13 -200 -13 -286H13C13 -200 15 -100 15 -20Z", "#8d7bd0", 2.4, null, "v") + [0, 1, 2, 3, 4, 5, 6].map(function (j) { return L("M-14 " + (-34 - j * 36) + "C-4 " + (-40 - j * 36) + " 8 " + (-52 - j * 36) + " 14 " + (-62 - j * 36), "#ffe3a0", 5, .95); }).join("") + P("M-26 0C-26 -14 -20 -24 -15 -26H15C20 -24 26 -14 26 0C10 5 -10 5 -26 0Z", ARANY, 2.2) + P("M-15 -282C-20 -288 -24 -296 -24 -304H24C24 -296 20 -288 15 -282Z", ARANY, 2.2) + F("M-18 -10C-16 -16 -13 -19 -10 -20", 2.2, .8)));
    iv = P("M-136 -302C-136 -470 136 -470 136 -302H88C88 -386 -88 -386 -88 -302Z", "#8d7bd0", 2.6) + F("M-122 -316C-114 -400 -40 -424 10 -424", 4, .55) + L("M-88 -304C-88 -386 88 -386 88 -304", "#ffe3a0", 4, 1) + [-66, -48, 48, 66].map(function (d) { q = [118 * Math.sin(d * Math.PI / 180), -300 - 104 * Math.cos(d * Math.PI / 180)]; return H(R(q[0]), R(q[1]), d, 1, P(csillag(10), ARANY, 1.5)); }).join("");
    var lap = function (k) { return P("M-87 2V-302C-87 -344 -44 -365 0 -365V2Z", "#7ea9e0", 2.4) + P("M-74 -10V-300C-74 -330 -40 -347 -11 -349V-10Z", "#a9c9f0", 1.8, "#4a5f94") + H(-42, -262, 0, 1, P(csillag(20), NAP, 1.8)) + H(-42, -192, 0, 1, P(hold(17), KREM, 1.6)) + H(-42, -122, 0, 1, P(csillag(14), NAP, 1.6)) + H(-42, -54, 0, 1, P(csillag(20), NAP, 1.8)) + F("M-68 -30V-240", 3, .5) + gomb(-14, -140, 7); };
    aj = ket(lap()) + L("M0 -364V2", "#33477a", 3, 1);
    for (i = 0; i < 15; i++) { q = C.pont(1, -180 + i * 180 / 14); eg += ego(R(q[0] * 142), R(-304 + q[1] * 132), i % 5, ["#ffd76e", "#ff9db0", "#a9e0ff"][i % 3], 7); } for (i = 0; i < 6; i++) eg += ego(-135, -262 + i * 42, i, i % 2 ? "#ff9db0" : NAP, 6.4) + ego(135, -262 + i * 42, i + 2, i % 2 ? "#ff9db0" : NAP, 6.4);
    /* nyitva: a két szárny kifordul, mögötte alkonyi ég és az óriáskerék */
    var ok = "", a; for (i = 0; i < 10; i++) { a = i * 36 * Math.PI / 180; ok += L("M0 0L" + R(50 * Math.cos(a)) + " " + R(50 * Math.sin(a)), "#6a4f9c", 2, .9) + P(E(R(50 * Math.cos(a)), R(50 * Math.sin(a)), 7), [KORALL, NAP, MENTA, LILA, KEK][i % 5], 1.2); }
    nyit = '<clipPath id="cbt-fk"><path d="' + IV + '"/></clipPath><g clip-path="url(#cbt-fk)"><path d="M-92 -380H92V6H-92Z" fill="' + C.lin("cbt-alk", [[0, "#7a74c0"], [.42, "#c79ad0"], [.7, "#ffc9b0"], [.71, "#8f86c4"], [1, "#6fa58f"]]) + '"/>' + H(10, -178, 0, 1.06, M("cbt-forog", L(E(0, 0, 50), "#6a4f9c", 3.4, 1) + ok)) + L("M10 -178L-14 -92M10 -178L36 -92", "#6a4f9c", 4, 1) + T("M-46 6C-34 -40 -14 -70 0 -94H16C22 -70 40 -40 62 6Z", "#f3dcb2") + feny(8, -60, 80, .8, "cb-lukt") + [[-60, -300], [-30, -274], [50, -296], [-66, -236]].map(function (z, j) { return C.csill(z[0], z[1], 7, j * .5); }).join("") + [-70, -36, 44, 76].map(function (x, j) { return ego(x, -112 + Math.abs(x) * .2, j, "#ffd76e", 4); }).join("") + "</g>" +
      '<g transform="translate(-86 0) scale(.42 1) skewY(-5) translate(86 0)">' + lap() + '</g><g transform="scale(-1 1) translate(-86 0) scale(.42 1) skewY(-5) translate(86 0)">' + lap() + "</g>";
    ho = H(0, -414, 0, 1, feny(0, 0, 96, .95, "cb-lukt") + P(hold(34), ARANY, 2.4) + F("M-24 -8C-22 -20 -14 -27 -6 -30", 3.4, .85) + H(16, -2, 0, 1, P(csillag(11), "#fff6dc", 1.5, K(ARANY))));
    return [[6, nyit], [3, aj], [1, osz], [2, iv], [4, eg], [5, ho + C.csill(-56, -452, 10, 0) + C.csill(58, -440, 9, 1)]];   /* 6: csak készen; a 3. (csukott ajtó) ilyenkor nem látszik */
  } }
];

/* ═════════════ AZ UDVAR ═════════════ 2400 × 720; a tárgyak helye: [x, y, méret] */
var HELYE = { 1: [1180, 92, 1], 2: [826, 606, .86], 3: [1532, 236, .92], 4: [500, 652, .96], 5: [1998, 662, .86], 6: [1814, 636, .84], 7: [212, 668, .92], 8: [2236, 640, 1.02] };
function eg(w, st) { return '<rect x="-20" y="-20" width="' + (w + 40) + '" height="600" fill="' + st + '"/>'; }
function udvar(o) {
  o = o || {}; var s = "", i, x;
  s += eg(2400, C.lin("cbt-eg", [[0, "#9cc9f0"], [.5, "#cfe6f8"], [.85, "#fdf0dc"], [1, "#fde6cf"]]));
  s += (o.napNelkul ? "" : feny(330, 90, 300, .9, "cb-lukt")) + H(150, 110, 0, .62, C.felho(1, 2)) + H(420, 190, 0, .42, C.felho(1, 9)) + H(1960, 90, 0, .6, C.felho(1, 5)) + H(2280, 160, 0, .45, C.felho(1, 14));
  s += P("M1700 420C1800 330 1880 230 1960 200C2060 250 2140 330 2200 360C2270 300 2320 270 2420 250V470H1700Z", C.lin("cb-hegy", [[0, "#d9cdf2"], [1, "#efe3f4"]]), 2, "#b7a6d8");
  s += P("M-30 400C160 340 380 330 660 380C1100 420 1500 380 1760 372C2000 350 2220 350 2430 390V600H-30Z", C.lin("cb-d1", [[0, "#d5edbd"], [1, "#b5dea0"]]), 2, "#8fc088") + '<g opacity=".8">';
  [30, 118, 300, 372, 452, 566, 1766, 1850, 1930, 2060, 2130, 2330].forEach(function (q, i) { s += H(q, 412 + vel(i) * 22, 0, R(.46 + vel(i + 3) * .22), i % 3 === 1 ? C.nyarfa("#8cc79a") : C.fa(["#a5d79a", "#94cf95", "#b3dea0"][i % 3])); });
  s += "</g>" + P("M-30 500C180 450 420 460 700 486C1200 520 1600 490 1800 478C2050 456 2260 470 2430 492V760H-30Z", C.lin("cb-d2", [[0, "#c6e8ab"], [.3, "#a9d994"], [1, "#84c67c"]]), 2, "#7ab077");
  /* kerítés és bokrok a két szélen */
  [[-20, 640], [1730, 2420]].forEach(function (q) { for (x = q[0]; x < q[1]; x += 44) s += P("M" + x + " 548V500L" + (x + 12) + " 488L" + (x + 24) + " 500V548Z", "#fff6e6", 1.8, "#a98a8a"); s += P("M" + q[0] + " 512H" + q[1] + "V521H" + q[0] + "Z", "#fff6e6", 1.6, "#a98a8a"); });
  s += H(66, 560, 0, .8, C.bokor()) + H(366, 556, 0, .7, C.bokor("#93cf8e")) + H(2110, 556, 0, .8, C.bokor()) + H(1900, 552, 0, .6, C.bokor("#93cf8e"));
  /* a homokos udvar */
  var ut = "M-30 588C200 566 480 572 640 580H1740C1980 566 2240 566 2430 584V740H-30Z";
  s += P(ut, C.lin("cb-ut", [[0, "#fbedcb"], [.5, "#f3dcb2"], [1, "#e3c193"]]), 2.4, "#b8946a") + '<clipPath id="cbt-ut"><path d="' + ut + '"/></clipPath><g clip-path="url(#cbt-ut)">';
  for (i = 0; i < 260; i++) { x = vel(i * 3 + 20) * 2400; var y = 584 + vel(i * 7 + 30) * 140, k = .5 + (y - 584) / 260; s += '<path d="' + E(R(x), R(y), R(9 * k), R(3.8 * k)) + '" fill="' + ["#fff6df", "#e6cba0", "#f8e6c4", "#dcbf95"][i % 4] + '" stroke="#c7a57a" stroke-width="1" stroke-opacity=".5"/>'; }
  s += "</g>";
  /* a bódé: deszkafal, oszlopok, padló, vászontető (az 1. tárgy előtt) */
  s += H(1180, 700, 0, 1, arnyek(640, 26)) + '<rect x="640" y="40" width="1080" height="566" fill="' + C.lin("cb-fal", [[0, "#ffe9c6"], [.6, "#fbdcb0"], [1, "#edc393"]]) + '"/><g opacity=".62">' + C.deszka(640, 40, 1080, 566, 13, "#fae0b8") + "</g>" + feny(1180, 372, 520, 1, "cb-lukt", 330);
  s += '<rect x="640" y="60" width="1080" height="120" fill="' + C.lin("cb-felso", [[0, "#7a4a5c", .42], [1, "#7a4a5c", 0]]) + '"/>';
  s += P("M628 604H1732L1764 690C1400 702 960 702 596 690Z", C.lin("cb-padlo", [[0, "#c98f63"], [.25, "#e0ae7c"], [1, "#c9906a"]]), 2.6, "#6a4148"); for (i = -8; i <= 8; i++) s += L("M" + (1180 + i * 65) + " 606L" + (1180 + i * 70) + " 694", "#8a5a4c", 1.8, .45); s += P("M640 592H1720V610H640Z", FA, 2.2) + F("M650 598H1700", 2, .5);
  s += H(1180, 372, 0, .78, '<circle cx="9" cy="17" r="248" fill="' + SOT + '" opacity=".22"/>' + C.tabla());
  [636, 1724].forEach(function (x) { s += P("M" + (x - 18) + " 30H" + (x + 18) + "V612H" + (x - 18) + "Z", FA, 2.6, null, "v") + P("M" + (x - 25) + " 560H" + (x + 25) + "V624C" + (x + 8) + " 628 " + (x - 8) + " 628 " + (x - 25) + " 624Z", mix(FA, "#ffffff", .1), 2.4) + P("M" + (x - 22) + " 548H" + (x + 22) + "V560H" + (x - 22) + "Z", ARANY, 1.9); });
  if (!o.ponyva) s += P("M556 -20H1804C1800 30 1790 70 1776 96C1690 118 1610 84 1500 104C1400 122 1290 92 1180 106C1070 120 960 90 850 106C750 120 660 92 584 98C572 70 562 30 556 -20Z", "#f3e2c4", 2.6, "#7a5a52") + F("M590 0C592 34 598 60 606 80", 4.4, .7) + L("M800 -10C798 30 800 70 806 96M1100 -10C1098 40 1100 70 1104 100M1400 -10C1404 40 1406 70 1404 102M1660 -10C1666 40 1676 64 1684 92", "#8a6a5c", 1.9, .4) + H(960, 48, -7, 1.3, P("M-20 -16C-8 -18 8 -18 20 -15C22 -4 22 6 19 16C6 18 -8 18 -20 15C-22 4 -22 -6 -20 -16Z", "#b9d6ee", 1.8) + L("M-24 -8H-15M-24 4H-15M15 -8H24M15 5H24M-8 -21V-12M6 -21V-12M-7 12V21M8 12V21", "#6a4f7c", 1.8, .8));
  return s;
}
function eloter() {
  /* a két fűdomb a képen túl is lefut (egész udvar, széles képernyő): csak a felső ívük kap körvonalat */
  var s = "", D = [["M-620 742C-460 706 -250 692 0 698C150 700 190 701 300 708C400 714 470 712 560 742", C.lin("cb-elo", [[0, "#9bd68c"], [1, "#5fae6c"]])], ["M1840 742C1930 712 2060 706 2180 704C2290 702 2420 694 2560 700C2720 706 2860 716 3010 742", "url(#cb-elo)"]], i, x, V = ["#f6a5c0", "#ffd76e", "#c9a8e6", "#ffffff", "#ee8296", "#86b4ea"];
  D.forEach(function (d) { s += '<path d="' + d[0] + 'Z" fill="' + d[1] + '"/><path d="' + d[0] + '" fill="none" stroke="#5b9a62" stroke-width="2" stroke-linecap="round"/>'; });
  for (i = 0; i < 26; i++) { x = i % 2 ? 10 + vel(i) * 480 : 1920 + vel(i) * 470; s += i % 3 ? H(x, 716 + vel(i + 5) * 8, 0, R(.7 + vel(i + 7) * .3), C.virags(V[i % 6], 18 + vel(i + 5) * 10)) : H(x, 716, 0, .9, C.fu()); }
  return s + H(620, 470, 0, .8, M("cb-repul", C.lepke("#f6a5c0"))) + H(1760, 430, 0, .75, M("cb-repul", C.lepke("#a98be0"), "animation-delay:-4s"));
}
function mz(n, cls, b, st) { return n >= 5 ? M(cls, b, st) : b; }   /* csak készen mozog */
return { mz: mz, rr: rr, ket: ket, sziv: sziv, hold: hold, ego: ego, masni: masni, szelet: szelet, kerek: kerek, ernyo: ernyo, lufi: lufi, vatta: vatta, plus: plus, szem: szem, mezSziv: mezSziv, mezLo: mezLo, mezSark: mezSark, hullam: hullam,
  /* egy tárgy rajza n darabbal; a 6-os réteg csak a kész tárgyon látszik, az „elt” darab készen eltűnik (a nyitott kapu csukott szárnyai) */
  rajz: function (t, n, uni) { return t.r(uni, n).filter(function (q) { return q[0] <= n || (q[0] === 6 && n >= 5); }).filter(function (q) { return !(t.elt === q[0] && n >= 5); }).map(function (q) { return q[1]; }).join(""); },
  TARGY: TARGY, HELYE: HELYE, hatul: udvar, elol: eloter, RAK: [8, 1, 3, 2, 6, 5, 4, 7],
  SZ: { ROZSA: ROZSA, NAP: NAP, FAS: FAS, EZUST: EZUST, SOT: SOT } };
})(CB);
