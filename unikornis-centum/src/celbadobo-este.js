/* ============ 🎯 CÉLBADOBÓ — a 16 tárgy, 2. rész: az esti búcsú (rajzterv: 2026-12-29, a játékban: 2027-01-01) ============
   A Fénykapun át jut ide. Ugyanaz a forma, mint a celbadobo-targyak.js-ben (CBT): egy tárgy = { nev, dn, vb, el, r(uni, n) → [[darab, rajz], …] }.
   Új építőkockák: kacsa, dodzsi (kisautó), kabin, tok (töklámpás), szellem, serleg. A lila esti ég pasztell, a tárgyak fényben állnak. */
var CBE = (function (C, B) {
var P = C.P, L = C.L, F = C.F, T = C.T, E = C.E, H = C.H, M = C.M, R = C.R, mix = C.mix, K = C.K, G = C.G, vel = C.vel, gomb = C.gomb, csillag = C.csillag, feny = C.feny, arnyek = C.arnyek, tincs = C.tincs;
var ket = B.ket, sziv = B.sziv, hold = B.hold, ego = B.ego, masni = B.masni, rr = B.rr, mz = B.mz, szelet = B.szelet;
var S = C.SZIN, ARANY = S.ARANY, FA = S.FA, KREM = S.KREM, KORALL = S.KORALL, MENTA = S.MENTA, LILA = S.LILA, KEK = S.KEK, ROZSA = "#f6a5c0", NAP = "#ffd76e", EZUST = "#cfd8ea", SOT = "#4a2f4c", IBOLYA = "#7a68c4";
var SOR5 = [KORALL, NAP, MENTA, KEK, LILA];

/* ═════════════ ÉPÍTŐKOCKÁK ═════════════ */
function kacsa(c, kor) {
  return P("M-19 0C-31 -6 -35 -20 -28 -25C-21 -18 -11 -17 -4 -19C-11 -25 -10 -38 0 -42C11 -44 19 -35 18 -26C17 -20 15 -18 17 -11C18 -1 10 5 -2 5C-10 5 -15 3 -19 0Z", c, 1.8) + P("M16 -31C23 -34 29 -32 32 -28C28 -23 21 -22 16 -24Z", "#f59a4a", 1.4) + B.szem(8, -31, 2.6) + P("M-16 -11C-12 -17 0 -17 6 -13C4 -4 -10 -2 -16 -11Z", mix(c, "#ffffff", .3), 1.3, K(c)) + F("M-6 -35C-4 -38 -1 -39 2 -39", 1.8, .8) +
    (kor ? P("M-7 -41L-9 -53L-2 -47L2 -56L6 -47L12 -52L11 -40C5 -44 -1 -44 -7 -41Z", ARANY, 1.4) : '<circle cx="1" cy="-47" r="4.6" fill="none" stroke="' + K(ARANY) + '" stroke-width="3.4"/><circle cx="1" cy="-47" r="4.6" fill="none" stroke="' + ARANY + '" stroke-width="1.8"/>');
}
/* dodzsem: orra jobbra néz; t: "uni" szarvval, "sark" taréjjal; h: a rúd magassága a tetőig */
function dodzsi(c, t, h) {
  var k = K(c), s = L("M-42 -44V" + -h, "#6a6480", 4, 1) + L("M-43 -44V" + -h, "#dfe5f2", 1.4, .9) + H(0, 2, 0, 1, arnyek(76, 10));
  s += P("M-60 -20C-64 -52 -52 -62 -40 -60C-28 -58 -26 -44 -22 -34H8C14 -48 40 -52 56 -40C68 -32 70 -22 66 -14C30 -4 -34 -4 -60 -20Z", c, 2.4) + T("M-24 -34H6C2 -30 -18 -30 -24 -34Z", SOT, .5) + P("M-22 -36C-20 -50 -28 -60 -40 -60C-34 -52 -36 -40 -30 -32Z", mix(c, "#ffffff", .55), 1.6, k) + L("M2 -34L-6 -46", SOT, 3.4, 1) + P(E(-7, -48, 9, 4.6), SOT, 1.4) + F("M20 -42C30 -46 42 -44 50 -38", 3, .7);
  s += P("M-70 -20C-74 -8 -70 2 -60 4C-30 12 40 12 66 4C76 0 78 -10 72 -20C40 -8 -40 -8 -70 -20Z", "#54466e", 2.2, "#2c2140") + F("M-64 -8C-30 0 30 0 64 -8", 2, .4) + P(E(62, -25, 7, 6), "#fff6cf", 1.6, K(ARANY)) + H(12, -20, 0, 1, P(csillag(10), NAP, 1.5));
  if (t === "uni") s += P("M44 -44L58 -78L58 -40Z", ARANY, 1.8) + L("M48 -52L58 -56M52 -62L59 -65", K(ARANY), 1.4, .6) + tincs(-52, -34, -84, -46, 12, LILA, 1.4) + tincs(-54, -28, -86, -26, 11, "#8fc4ee", 1.4) + tincs(-52, -22, -82, -8, 10, NAP, 1.4);
  else s += [[10, -44, -8], [24, -48, 2], [38, -46, 12]].map(function (q) { return H(q[0], q[1] + 3, q[2], 1, P("M-7 0C-5 -8 -3 -12 1 -17C5 -12 7 -6 7 0Z", "#ffb46a", 1.5)); }).join("") + P("M-54 -34C-72 -38 -84 -52 -80 -66L-92 -64L-76 -86L-66 -62L-74 -64C-74 -54 -64 -46 -52 -44Z", c, 1.8);
  return s;
}
function kabin(c) { return L("M0 0V-14", K(ARANY), 4, 1) + P("M-24 -8C-22 -26 22 -26 24 -8C16 -4 -16 -4 -24 -8Z", c, 1.8) + L("M-19 -6V20M19 -6V20", ARANY, 3, 1) + P("M-23 14H23C24 32 14 40 0 40C-14 40 -24 32 -23 14Z", mix(c, "#ffffff", .22), 1.9, K(c)) + H(0, 26, 0, 1, P(csillag(7), NAP, 1.1)) + F("M-17 -13C-12 -19 -6 -20 0 -20", 1.8, .8) + gomb(0, -20, 3.4); }
function tok(s0) { return H(0, 0, 0, s0 || 1, feny(0, -18, 46, .9, "cb-lukt") + P("M-6 -34C-8 -42 -4 -48 4 -50L8 -44C4 -42 4 -38 5 -34Z", "#7fae62", 1.5) + P("M-26 -2C-38 -12 -36 -32 -22 -35C-14 -38 -8 -36 0 -34C8 -36 14 -38 22 -35C36 -32 38 -12 26 -2C14 3 -14 3 -26 -2Z", "#f7a04c", 2) + L("M-12 -34C-20 -24 -20 -10 -12 0M12 -34C20 -24 20 -10 12 0", K("#f7a04c"), 1.4, .4) + ket(T("M-15 -20C-13 -27 -7 -27 -5 -20C-8 -18 -12 -18 -15 -20Z", "#fff3b0")) + T("M-15 -13C-8 -10 8 -10 15 -13C12 -3 -12 -3 -15 -13Z", "#fff3b0") + F("M-27 -22C-26 -27 -23 -30 -19 -31", 2, .7)); }
function szellem() { return P("M-34 20C-40 -10 -40 -62 0 -64C40 -62 40 -10 34 20C30 28 24 16 18 20C12 28 6 28 0 20C-6 28 -12 28 -18 20C-24 16 -30 28 -34 20Z", "#f4f1ff", 2.2, "#8d82b8") + ket(P("M-32 -20C-46 -24 -56 -34 -52 -42C-46 -46 -38 -38 -30 -36Z", "#f4f1ff", 2, "#8d82b8") + B.szem(-12, -36, 5) + T(E(-20, -24, 6, 4), "#f79ab4", .6)) + P("M-9 -24C-4 -20 4 -20 9 -24C8 -12 -8 -12 -9 -24Z", "#e2607f", 1.5, "#5a3f7c") + F("M-24 -42C-20 -52 -12 -57 -4 -58", 3, .9) + masni(0, -66, .5, KORALL); }

/* ═════════════ A NYOLC ESTI TÁRGY ═════════════ */
var TARGY = [null,

/* 1. hajóhinta: (0,0) = a talaj közepe, a tengely (0, −336) */
{ nev: "Hajóhinta", dn: ["csillagos állvány", "hajótest", "unikornisfej és sárkányfarok", "padok és lobogók", "aranycsillag a tengelyre"], vb: [-240, -420, 480, 440], el: "a hajó lengeni kezd",
  r: function (uni, n) {
    var Q = -336, i, a, h, o, z, cs;
    a = H(0, 2, 0, 1, arnyek(220, 16)) + ket(P("M-6 " + (Q + 4) + "L-150 -10H-126L10 " + (Q + 26) + "Z", IBOLYA, 2.4) + L("M-14 -300L-134 -24", "#d9cdf6", 2.4, .6) + [0, 1, 2, 3, 4].map(function (j) { return ego(-29 - j * 24, -276 + j * 55, j, j % 2 ? "#ff9db0" : NAP, 5.4); }).join("")) + P("M-196 -16C-70 -22 70 -22 196 -16V2C70 9 -70 9 -196 2Z", KORALL, 2.5) + F("M-186 -11C-70 -17 40 -17 120 -14", 2.4, .6) + [-160, -96, -32, 32, 96, 160].map(function (x) { return H(x, -7, 0, 1, P(csillag(7), NAP, 1.2)); }).join("");
    h = ket(L("M-2 " + Q + "L-96 -136", K(ARANY), 8, 1) + L("M-2 " + Q + "L-96 -136", ARANY, 4.6, 1)) + P("M-160 -150C-152 -98 -112 -52 -50 -46H50C112 -52 152 -98 160 -150C120 -138 60 -132 0 -132C-60 -132 -120 -138 -160 -150Z", "#6fb0dc", 2.7) + T("M-128 -84C-108 -58 -82 -48 -50 -46H50C82 -48 108 -58 128 -84C80 -68 -80 -68 -128 -84Z", SOT, .15) + P("M-164 -156C-120 -142 -60 -137 0 -137C60 -137 120 -142 164 -156L160 -140C120 -127 60 -122 0 -122C-60 -122 -120 -127 -160 -140Z", ARANY, 2) + [-96, -48, 0, 48, 96].map(function (x, j) { return H(x, -92 + Math.abs(x) * -.05, 0, 1, P(E(0, 0, 14), "#fff8ea", 1.7, K(ARANY)) + P(sziv(7.5), SOR5[j], 1.2)); }).join("") + F("M-140 -120C-124 -94 -104 -78 -80 -70", 3, .5);
    o = tincs(-148, -196, -118, -152, 16, LILA, 1.5) + tincs(-158, -214, -120, -188, 14, ROZSA, 1.5) + P("M-160 -148C-166 -166 -168 -184 -180 -194C-190 -188 -198 -180 -207 -176C-215 -176 -217 -186 -212 -193C-206 -208 -196 -220 -184 -226L-182 -238L-171 -227C-152 -218 -142 -196 -138 -172C-136 -160 -134 -152 -130 -140Z", "#fdf4fb", 2.2, "#5a4470") + P("M-190 -224L-206 -260L-180 -230Z", ARANY, 1.7) + L("M-196 -234L-187 -236M-200 -244L-192 -245", K(ARANY), 1.4, .6) + B.szem(-187, -206, 3) + L("M-208 -182C-204 -182 -201 -184 -199 -187", "#5a4470", 1.6, .8) + tincs(-176, -228, -156, -206, 9, LILA, 1.3) +
      P("M128 -141C146 -152 160 -166 160 -188C160 -206 146 -214 140 -204C136 -196 146 -192 150 -198C152 -180 140 -168 118 -158Z", MENTA, 2) + H(143, -211, 20, 1, P(sziv(13), KORALL, 1.7)) + [[156, -166, 60], [160, -184, 84]].map(function (q) { return H(q[0], q[1], q[2], 1, P("M-5 0L0 -10L5 0Z", "#ffb46a", 1.2)); }).join("");
    z = [-84, -42, 0, 42, 84].map(function (x, j) { var y = -138 - Math.abs(x) * .06; return P("M" + (x - 17) + " " + (y + 2) + "V" + (y - 14) + "C" + (x - 16) + " " + (y - 28) + " " + (x + 16) + " " + (y - 28) + " " + (x + 17) + " " + (y - 14) + "V" + (y + 2) + "Z", SOR5[(j + 1) % 5], 1.8) + F("M" + (x - 10) + " " + (y - 13) + "C" + (x - 8) + " " + (y - 19) + " " + (x - 4) + " " + (y - 20) + " " + x + " " + (y - 20), 2, .7); }).join("") + H(-116, -146, -6, .82, C.zaszlo(KORALL, .3)) + H(112, -146, 6, .82, C.zaszlo(NAP, 1.1));
    cs = H(0, Q, 0, 1, P(E(0, 0, 30), IBOLYA, 2.2) + P(csillag(27), ARANY, 2.2) + gomb(0, 0, 6, KORALL)) ;
    var W = function (b) { return H(0, Q, 0, 1, mz(n, "cbt-hinta", H(0, -Q, 0, 1, b))); };
    return [[4, W(z)], [2, W(h)], [3, W(o)], [1, a], [5, feny(0, Q, 90, .95, "cb-lukt") + cs + C.csill(-40, Q - 34, 9, 0) + C.csill(44, Q - 20, 8, 1)]];
  } },

/* 2. dodzsem: (0,0) = az eleje közepe */
{ nev: "Dodzsem", dn: ["fényes pálya", "unikornisos kocsi", "sárkányos kocsi", "csíkos tető oszlopokon", "villámos csillag"], vb: [-250, -396, 500, 418], el: "a kocsik elindulnak, a rudak csúcsán szikra pattan",
  r: function (uni, n) {
    var a, i, x, t1, t2, vi, s = "";
    a = H(0, 2, 0, 1, arnyek(246, 18)) + P("M-222 -26L-176 -122H176L222 -26Z", C.lin("cbt-dod", [[0, "#b9c9ee"], [.55, "#dbe6fb"], [1, "#a9b6e2"]]), 2.5, "#4c4a78") + L("M-116 -122L-146 -26M-58 -122L-73 -26M0 -122V-26M58 -122L73 -26M116 -122L146 -26M-190 -92H190M-206 -58H206", "#ffffff", 1.6, .55);
    for (i = 0; i < 12; i++) { x = -222 + i * 37; s += P("M" + x + " -28H" + (x + 37) + "V0H" + x + "Z", i % 2 ? KREM : KORALL, 1.8); } a += s + F("M-216 -23H200", 2, .5);
    t1 = ket(P("M-182 -118H-168V-288H-182Z", IBOLYA, 1.9, null, "v")) + P("M-216 -296H216L186 -268H-186Z", "#5f4c9c", 2) + L("M-150 -290L-134 -270M-90 -290L-80 -270M-30 -290L-27 -270M30 -290L27 -270M90 -290L80 -270M150 -290L134 -270", "#c9bdf0", 1.4, .5);
    t2 = ket(P("M-226 -8H-206V-290H-226Z", IBOLYA, 2.3, null, "v") + P("M-232 -26H-200V-2H-232ZM-232 -296H-200V-284H-232Z", ARANY, 1.8) + L("M-225 -250C-216 -242 -210 -240 -206 -236M-225 -200C-216 -192 -210 -190 -206 -186M-225 -150C-216 -142 -210 -140 -206 -136M-225 -100C-216 -92 -210 -90 -206 -86", "#ffe3a0", 4, .9)); s = "";
    for (i = 0; i < 11; i++) { x = -238 + i * 476 / 11; var c = i % 2 ? KREM : "#8fb4ee", x2 = x + 476 / 11; s += '<path d="M' + R(x * .72) + " -362L" + R(x) + " -304H" + R(x2) + "L" + R(x2 * .72) + ' -362Z" fill="' + G(c) + '" stroke="' + K(c) + '" stroke-width="1.8" stroke-linejoin="round"/>'; }
    for (i = 0; i < 11; i++) { x = -238 + i * 476 / 11; x2 = x + 476 / 11; c = i % 2 ? "#8fb4ee" : KREM; s += P("M" + R(x) + " -304H" + R(x2) + "V-292Q" + R((x + x2) / 2) + " -262 " + R(x) + " -292Z", c, 1.7); }
    t2 += s + L("M-238 -304H238", ARANY, 5, 1) + F("M-160 -352L-198 -314", 3.6, .55); for (i = 0; i < 12; i++) t2 += ego(-226 + i * 41.1, -304, i % 6, i % 2 ? "#ff9db0" : NAP, 5.6);
    vi = H(0, -340, 0, 1, feny(0, 0, 90, .95, "cb-lukt") + P(csillag(42, .55), ARANY, 2.4) + P("M6 -22L-13 4H-2L-7 22L13 -5H2Z", "#fffbe8", 1.8, K(ARANY)) + F("M-14 -20L-4 -34", 2.4, .8));
    var szik = n >= 5 ? H(-126, -272, 0, 1, C.csill(0, 0, 12, 0, "#fffbd0") + C.csill(9, 8, 7, .7, "#bfe6ff")) + H(118, -274, 0, 1, C.csill(0, 0, 12, 1.1, "#fffbd0") + C.csill(-9, 8, 7, 1.7, "#bfe6ff")) : "";
    return [[1, a], [4, t1], [3, H(84, -66, 0, 1, mz(n, "cbt-dodzsi2", '<g transform="scale(-.92 .92)">' + dodzsi(MENTA, "sark", n >= 4 ? 224 : 70) + "</g>"))], [2, H(-84, -40, 0, 1, mz(n, "cbt-dodzsi1", dodzsi("#f39ab4", "uni", n >= 4 ? 232 : 70)))], [4, t2], [5, vi + szik]];
  } },

/* 3. kacsahorgász-medence: (0,0) = a talaj közepe */
{ nev: "Kacsahorgász-medence", dn: ["csíkos medence", "sárga kacsák", "koronás kacsák", "horgászbotok", "lótuszos szökőkút"], vb: [-184, -250, 408, 290], el: "megindul a víz, és a kacsák körbeúsznak",
  r: function (uni, n) {
    var a = H(0, 8, 0, 1, arnyek(176, 24)), i, q, b, sz;
    a += P("M-154 -62V-16C-154 32 154 32 154 -16V-62Z", KREM, 2.6); for (i = 0; i < 9; i++) if (i % 2 === 0) { var a0 = Math.PI * i / 9, a1 = Math.PI * (i + 1) / 9, x0 = -154 * Math.cos(a0), x1 = -154 * Math.cos(a1), d0 = 36 * Math.sin(a0), d1 = 36 * Math.sin(a1); a += T("M" + R(x0) + " " + R(-60 + d0) + "Q" + R((x0 + x1) / 2) + " " + R(-60 + (d0 + d1) / 2 + 2) + " " + R(x1) + " " + R(-60 + d1) + "V" + R(-16 + d1) + "Q" + R((x0 + x1) / 2) + " " + R(-16 + (d0 + d1) / 2 + 2) + " " + R(x0) + " " + R(-16 + d0) + "Z", KORALL, .95); }
    a += T("M-154 -30C-154 18 154 18 154 -30V-16C154 32 -154 32 -154 -16Z", "#2a1f3c", .16) + L("M-154 -62V-16C-154 32 154 32 154 -16V-62", "#6a4148", 2.6, 1) + P(E(0, -62, 160, 40), MENTA, 2.6) + P(E(0, -62, 142, 32), C.lin("cbt-viz", [[0, "#7cc6ea"], [1, "#b9e6f6"]]), 2.2, "#35708f") + F("M-150 -72C-132 -90 -80 -99 -30 -101", 3, .7) + L("M-104 -66C-94 -70 -84 -62 -74 -66M50 -48C60 -52 70 -44 80 -48M-30 -42C-20 -46 -10 -38 0 -42M70 -76C80 -80 90 -72 100 -76", "#ffffff", 2.2, .8);
    var ka = function (x, y, c, kor, s, k) { return H(x, y, 0, s, mz(n, "cbt-uszo", T(E(0, 3, 26, 5), "#ffffff", .5) + kacsa(c, kor), "animation-delay:-" + k + "s")); };
    b = H(168, 4, 0, 1, P("M-20 0H20V-10H-20Z", FA, 1.9) + P("M-7 -8H7V-66H-7Z", FA, 1.9, null, "v") + P("M-18 -66C-18 -80 18 -80 18 -66C12 -58 -12 -58 -18 -66Z", ARANY, 1.8)) + [[162, -66, 118, -196, KORALL], [168, -68, 160, -212, KEK], [174, -66, 196, -190, NAP]].map(function (z) { return L("M" + z[0] + " " + z[1] + "L" + z[2] + " " + z[3], K(z[4]), 6, 1) + L("M" + z[0] + " " + z[1] + "L" + z[2] + " " + z[3], z[4], 3.4, 1) + gomb(z[2], z[3], 4); }).join("") + L("M118 -196C96 -186 78 -150 70 -108", "#5a4a70", 1.5, .9) + '<path d="M70 -108V-98C70 -91 61 -91 61 -98" fill="none" stroke="#5a4a70" stroke-width="2.6" stroke-linecap="round"/>';
    sz = H(0, -58, 0, 1, T(E(0, 2, 44, 9), "#ffffff", .55) + P("M-6 0V-40H6V0Z", "#fdf4fb", 1.7, "#7a5f96") + ket(P("M0 -2C-22 -2 -40 -14 -44 -28C-28 -30 -10 -24 0 -8Z", ROZSA, 1.8) + P("M0 -4C-14 -10 -22 -26 -20 -40C-8 -36 0 -24 2 -10Z", "#ffc7d8", 1.8)) + P("M-20 -40C-8 -34 8 -34 20 -40C16 -50 -16 -50 -20 -40Z", ROZSA, 1.7) + P("M0 -44C-9 -52 -8 -64 0 -74C8 -64 9 -52 0 -44Z", "#8fd6f2", 1.7)) + (n >= 5 ? ket(L("M-4 -128C-30 -150 -48 -120 -52 -72", "#c9efff", 4, .9) + L("M-4 -128C-18 -146 -30 -124 -32 -92", "#ffffff", 2.4, .9)) + M("cbt-szal", ket(L("M-4 -130C-34 -160 -60 -124 -66 -70", "#ffffff", 2, .9))) : "");
    return [[1, a], [3, ka(-52, -72, "#c9b2f0", 1, .9, .6) + ka(60, -74, "#ffb9cd", 1, .9, 1.9)], [5, sz + C.csill(-34, -140, 7, 0, "#ffffff") + C.csill(30, -128, 8, 1.2, "#ffffff")], [2, ka(-96, -52, NAP, 0, 1.05, 0) + ka(-34, -38, NAP, 0, 1.12, 1.2) + ka(84, -42, NAP, 0, 1.08, 2.2)], [4, b]];
  } },

/* 4. erőmérő: (0,0) = a talaj közepe. A skálán képek vannak, szám nincs */
{ nev: "Erőmérő", dn: ["talp piros párnával", "színes torony", "csillagos harang", "csíkos kalapács", "szárnyas szív"], vb: [-140, -530, 340, 550], el: "a szív felszalad a toronyban, és megszólal a harang",
  r: function (uni, n) {
    var a, i, t = "", ha, ka, sv, SZ = ["#9cc9f0", "#8fd3b4", "#ffe08a", "#ffb68a", "#f28ba0"], KEP;
    a = H(0, 2, 0, 1, arnyek(120, 14)) + P("M-104 -30H104L114 0C40 8 -40 8 -114 0Z", IBOLYA, 2.5) + P("M-104 -30C-90 -42 90 -42 104 -30C60 -22 -60 -22 -104 -30Z", mix(IBOLYA, "#ffffff", .3), 2.1, K(IBOLYA)) + H(-56, -32, 0, 1, P("M-32 0V-10C-32 -20 32 -20 32 -10V0C32 8 -32 8 -32 0Z", "#e2476a", 2.2) + P(E(0, -11, 32, 8), "#ff8fa6", 1.7, "#7b2447") + F("M-20 -14C-12 -17 -4 -17 4 -17", 2, .8)) + [-84, -28, 28, 84].map(function (x) { return H(x, -12, 0, 1, P(csillag(8), NAP, 1.3)); }).join("");
    KEP = [P("M-16 7C-6 10 8 10 16 7C18 2 16 -4 12 -5C12 -14 -4 -18 -8 -7C-9 -2 -12 2 -16 7Z", "#fff4dc", 1.5, "#5a6a8a") + L("M8 -4C8 -10 -2 -11 -2 -4C-2 0 4 0 4 -3M13 -5L17 -12M12 -5L12 -13", "#5a6a8a", 1.5, .9), H(0, 4, 0, .24, H(0, 60, 0, 1, B.plus("nyuszi", "#fff4f8"))), P(sziv(12), KORALL, 1.5), P(csillag(15), ARANY, 1.6), P("M-16 9L-19 -9L-8 -1L0 -14L8 -1L19 -9L16 9C6 6 -6 6 -16 9Z", ARANY, 1.7)];
    t = P("M-46 -34V-420C-46 -440 46 -440 46 -420V-34Z", "#fff6e2", 2.6, "#6a4148"); for (i = 0; i < 5; i++) { var y = -40 - i * 74; t += P(rr(-38, y - 70, 76, 66, 9), SZ[i], 1.8) + H(-19, y - 36, 0, .86, KEP[i]) + F("M-32 " + (y - 58) + "C-28 " + (y - 64) + " -20 " + (y - 65) + " -10 " + (y - 65), 2, .7); }
    t += P(rr(6, -410, 16, 368, 8), "#5a4a78", 1.9, "#2c2140") + L("M11 -402V-50", "#ffffff", 1.6, .35); for (i = 0; i < 7; i++) t += ego(-46, -70 - i * 56, i, i % 2 ? "#ff9db0" : NAP, 5.4) + ego(46, -70 - i * 56, i, i % 2 ? "#ff9db0" : NAP, 5.4);
    ha = H(14, -452, 0, 1, mz(n, "cbt-csong", P("M0 -36C28 -36 26 -4 36 14C38 22 -38 22 -36 14C-26 -4 -28 -36 0 -36Z", ARANY, 2.5) + P(E(0, 21, 8), "#e8a63a", 1.7) + P("M-38 12H38V20H-38Z", "#ffdf8a", 1.8, K(ARANY)) + F("M-18 -12C-16 -22 -10 -27 -4 -28", 3.4, .9))) + H(14, -496, 0, 1, P(csillag(17), KORALL, 2));
    ka = H(104, -4, 14, 1, P("M-5 0H5V-150H-5Z", FA, 2, null, "v") + P("M-6 -28H6V-6H-6Z", KORALL, 1.6) + H(0, -164, 0, 1, P("M-46 -24H46C52 -14 52 14 46 24H-46C-52 14 -52 -14 -46 -24Z", KREM, 2.4) + T("M-30 -23H-14V23H-30ZM14 -23H30V23H14Z", KORALL, .95) + P("M-46 -24C-52 -14 -52 14 -46 24H-38C-43 14 -43 -14 -38 -24ZM46 -24C52 -14 52 14 46 24H38C43 14 43 -14 38 -24Z", ARANY, 1.8) + F("M-34 -17H30", 2.6, .7)));
    sv = H(14, 0, 0, 1, mz(n, "cbt-csuszka", H(0, -62, 0, 1, feny(0, 0, 46, .9) + ket(P("M-10 -4C-22 -20 -38 -20 -44 -12C-38 -10 -38 -6 -42 -2C-34 -2 -32 2 -34 8C-24 8 -14 6 -8 4Z", "#ffffff", 1.7, "#7a6a9c")) + P(sziv(17), "#e2476a", 2.1) + F("M-10 -8C-10 -12 -7 -13 -5 -13", 2.2, .9))));
    return [[1, a], [2, t], [3, ha], [5, sv + C.csill(-34, -470, 9, 0) + C.csill(62, -480, 9, 1)], [4, ka]];
  } },

/* 5. tükörlabirintus: (0,0) = a küszöb közepe. A két görbe tükörben a gyerek saját unikornisa látszik */
{ nev: "Tükörlabirintus", dn: ["hullámos homlokzat", "két görbe tükör", "csillagfüggöny", "hagymakupolák", "kaleidoszkóp-rózsa"], vb: [-200, -470, 400, 490], el: "forogni kezd a rózsa, és színes fények szaladnak a falon",
  r: function (uni, n) {
    var i, a, tu, fu = "", ku, ro = "", c = "#f2a9c4", u = function (id) { return (uni || "").split("u1").join(id); };
    a = H(0, 2, 0, 1, arnyek(196, 16)) + P("M-172 0V-236C-150 -262 -122 -262 -104 -246C-84 -300 84 -300 104 -246C122 -262 150 -262 172 -236V0Z", c, 2.8) + F("M-160 -226C-146 -246 -126 -248 -112 -238M-88 -258C-70 -280 -30 -286 0 -286", 3.6, .6);
    for (i = 0; i < 6; i++) a += T("M" + (-166 + i * 60) + " -8L" + (-136 + i * 60) + " -48L" + (-106 + i * 60) + " -8Z", "#ffffff", .26); a += P("M-182 -14C-60 -20 60 -20 182 -14V2C60 8 -60 8 -182 2Z", IBOLYA, 2.3) + F("M-172 -9C-60 -15 40 -15 110 -12", 2, .6);
    a += P("M-52 -12V-150C-52 -208 52 -208 52 -150V-12Z", ARANY, 2.3) + P("M-42 -12V-148C-42 -194 42 -194 42 -148V-12Z", C.lin("cbt-bej", [[0, "#5b4a94"], [1, "#8a6fc0"]]), 2, "#3b2a56") + ket(P("M-152 -30V-190C-150 -218 -74 -218 -72 -190V-30Z", mix(c, "#5a3a78", .2), 2, K(c)));
    var tuk = function (x, id, sx, sy, d) { return '<clipPath id="cbt-t' + id + '"><path d="' + d + '"/></clipPath>' + H(x, 0, 0, 1, P(d, C.lin("cbt-tuk", [[0, "#dff1ff"], [.5, "#bcdcf6"], [1, "#d9ccf6"]]), 0.1) + '<g clip-path="url(#cbt-t' + id + ')">' + T("M-60 -40H60V-20H-60Z", "#a9b6e2", .5) + '<g transform="translate(' + (id === "a" ? 1 : -5) + ' -40) scale(' + sx + " " + sy + ')">' + u("ut" + id) + "</g>" + T("M-34 -60L-8 -204H8L-18 -40Z", "#ffffff", .28) + "</g>" + '<path d="' + d + '" fill="none" stroke="' + K(ARANY) + '" stroke-width="10" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + ARANY + '" stroke-width="6" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="#fff3cf" stroke-width="1.6" transform="translate(-1.4 -1.4)"/>' + H(0, -209, 0, 1, P(csillag(9), KORALL, 1.4))); };
    tu = tuk(-112, "a", .34, 1.02, "M-31 -36C-38 -80 -22 -110 -30 -150C-36 -190 -22 -204 0 -204C22 -204 36 -190 30 -150C22 -110 38 -80 31 -36Z") + tuk(112, "b", .47, .5, "M-34 -36C-26 -76 -38 -104 -32 -140C-26 -190 -20 -204 0 -204C20 -204 26 -190 32 -140C38 -104 26 -76 34 -36Z");
    for (i = 0; i < 6; i++) { var x = -35 + i * 14, h = i % 2 ? 92 : 112, y0 = -184 + Math.abs(x) * .55; fu += mz(n, "cbt-himba", L("M" + x + " " + R(y0) + "V" + R(y0 + h), "#ffe9b0", 1.6, .9) + [0, 1, 2, 3].map(function (j) { return H(x, R(y0 + 14 + j * (h - 14) / 3), 0, 1, (i + j) % 2 ? P(csillag(6.6), NAP, 1.1) : P(E(0, 0, 4.2), SOR5[(i + j) % 5], 1.1)); }).join(""), "transform-origin:" + x + "px " + R(y0) + "px;animation-delay:-" + R(i * .4) + "s"); } fu = P("M-46 -152C-46 -206 46 -206 46 -152C40 -172 -40 -172 -46 -152Z", KORALL, 1.9) + fu;
    ku = ket(H(-138, -246, 0, 1, P("M-26 0V-26H26V0Z", KREM, 2) + P("M-12 -4V-20H12V-4Z", "#fff3b0", 1.4, K(ARANY)) + P("M-32 -26C-50 -58 -22 -76 -8 -92C-3 -98 -1 -104 0 -112C1 -104 3 -98 8 -92C22 -76 50 -58 32 -26C14 -20 -14 -20 -32 -26Z", MENTA, 2.3) + L("M-12 -23C-24 -50 -10 -76 -2 -96M12 -23C24 -50 10 -76 2 -96", K(MENTA), 1.5, .4) + F("M-31 -42C-32 -56 -22 -68 -14 -76", 2.8, .7) + gomb(0, -114, 6) + H(0, -112, 0, .6, C.zaszlo(NAP, .6))));
    for (i = 0; i < 12; i++) ro += '<path d="' + szelet(12, 38, i * 30, i * 30 + 30) + '" fill="' + G(SOR5[i % 5]) + '" stroke="#fff3cf" stroke-width="1.5"/>' + '<g transform="rotate(' + (i * 30 + 15) + ')">' + P("M38 -9L54 0L38 9Z", [KEK, ROZSA, NAP][i % 3], 1.3) + "</g>";
    ro = H(0, -262, 0, 1, feny(0, 0, 110, .95, "cb-lukt") + P(E(0, 0, 62), ARANY, 2.5) + P(E(0, 0, 55), "#4d3d86", 1.8, "#3b2a56") + mz(n, "cbt-porget2", ro + P(csillag(15), NAP, 1.5)) + F("M-44 -36C-36 -48 -24 -54 -12 -56", 3, .8));
    var fol = n >= 5 ? [[-150, -120, KORALL], [-60, -226, NAP], [150, -150, MENTA], [66, -60, KEK], [-78, -40, LILA], [120, -232, NAP]].map(function (q, j) { return '<ellipse class="cb-lukt" style="animation-delay:-' + R(j * .6) + 's" cx="' + q[0] + '" cy="' + q[1] + '" rx="17" ry="12" fill="' + mix(q[2], "#ffffff", .3) + '" opacity=".5"/>'; }).join("") : "";
    return [[4, ku], [1, a], [2, tu], [3, fu], [5, fol + ro + C.csill(-68, -310, 9, 0) + C.csill(70, -300, 9, 1.2)]];
  } },

/* 6. kísértetvasút: (0,0) = az eleje közepe. Kedves, nem ijesztő */
{ nev: "Kísértetvasút", dn: ["ferde tornyú kastély", "kanyargó sín", "denevérkocsi", "töklámpások", "mosolygós szellem"], vb: [-240, -440, 480, 460], el: "elindul a kocsi, és a szellem ki-kikukucskál",
  r: function (uni, n) {
    var c = "#8f86d0", c2 = "#7a9fd6", i, a, si, ko, to, abl = function (x, y, f) { return H(x, y, f || 0, 1, P("M-13 14V-6C-13 -20 13 -20 13 -6V14Z", "#ffe9a0", 1.9, "#4c3f78") + L("M0 -16V14M-13 0H13", "#4c3f78", 1.8, .9)); };
    a = H(0, -20, 0, 1, arnyek(226, 18)) + P("M-196 -20L-204 -250L-212 -262V-292H-196V-280H-180V-292H-164V-280H-148V-292H-132V-262L-128 -20Z", c2, 2.5) + P("M130 -20L140 -270L132 -284V-314H148V-302H164V-314H180V-302H196V-314H212V-284L202 -270L198 -20Z", c2, 2.5) +
      P("M-150 -20V-216C-110 -226 -90 -230 -74 -262L-82 -276V-306H-62V-294H-42V-306H-20V-294H0V-306H22V-294H42V-306H62V-276L56 -262C70 -230 110 -226 150 -216V-20Z", c, 2.7) + P("M-88 -304C-60 -330 -40 -360 -14 -408C10 -362 40 -330 68 -304C20 -312 -40 -312 -88 -304Z", "#5fb3a8", 2.5) + F("M-58 -318C-40 -338 -26 -358 -16 -378", 3, .6) + H(-13, -404, 0, .8, C.zaszlo(KORALL, .8));
    for (i = 0; i < 20; i++) { var x = -140 + vel(i) * 270, y = -200 + vel(i + 30) * 80; a += L("M" + R(x) + " " + R(y) + "h16M" + R(x + 6) + " " + R(y + 7) + "h16", K(c), 1.5, .28); }
    a += abl(-172, -210, -3) + abl(170, -232, 3) + abl(-172, -140, -2) + abl(168, -160, 2) + ket(P("M-134 -20V-112C-134 -164 -44 -164 -44 -112V-20Z", ARANY, 2.2) + P("M-125 -20V-110C-125 -152 -53 -152 -53 -110V-20Z", C.lin("cbt-alag", [[0, "#3f3468"], [1, "#6a569c"]]), 2, "#2c2140")) + P("M-34 -206C-34 -262 34 -262 34 -206V-176H-34Z", ARANY, 2.1) + P("M-26 -180V-206C-26 -250 26 -250 26 -206V-180Z", "#4a3d78", 1.8, "#2c2140") + P("M-42 -178H42V-166H-42Z", FA, 1.9);
    a += ket(P("M-206 -20C-214 -40 -196 -52 -184 -44C-180 -58 -160 -56 -158 -42C-146 -44 -140 -30 -146 -20Z", "#6fae98", 1.9));
    si = P("M-226 0C-226 -18 226 -18 226 0C160 10 -160 10 -226 0Z", "#d9b8a4", 1.8, "#8a6a68"); var sz = ""; for (i = 0; i < 15; i++) { x = -196 + i * 28; y = -2 + 0 * x; sz += P("M" + (x - 5) + " -17H" + (x + 5) + "L" + (x + 7) + " 5H" + (x - 7) + "Z", FA, 1.4); } si += sz + L("M-212 -13H212", "#5d5678", 5, 1) + L("M-212 -14H212", "#dfe5f2", 2.4, 1) + L("M-216 0H216", "#5d5678", 6, 1) + L("M-216 -1H216", "#dfe5f2", 2.8, 1) + ket(P("M-228 4H-212V-24H-228Z", KORALL, 1.8) + gomb(-220, -28, 5));
    ko = H(-6, -14, 0, 1, mz(n, "cbt-vonat", ket(P("M-40 -52C-62 -78 -84 -76 -96 -64C-88 -62 -86 -56 -88 -50C-78 -54 -72 -48 -70 -42C-62 -48 -52 -44 -44 -34Z", "#7a5fb0", 2.1)) + P("M-52 -56C-40 -48 40 -48 52 -56C58 -30 50 -10 34 -4H-34C-50 -10 -58 -30 -52 -56Z", "#9a7bd0", 2.5) + ket(P("M-40 -52L-36 -72L-22 -53Z", "#9a7bd0", 1.9) + P(E(-17, -34, 9.5, 10.5), "#fffbea", 1.6, "#4c3f78") + B.szem(-15, -33, 4.6) + T(E(-32, -23, 6, 4), "#f79ab4", .7)) + L("M-12 -18C-6 -12 6 -12 12 -18", "#3b2a56", 2.4, 1) + T("M-8 -15.4L-5.6 -9L-3 -14Z M8 -15.4L5.6 -9L3 -14Z", "#ffffff") + F("M-44 -42C-44 -30 -42 -22 -38 -16", 2.4, .6) + ket(B.kerek(-28, 0, 11, ARANY, 6))));
    to = H(-176, 6, 0, .9, tok()) + H(-146, 10, 0, .62, tok()) + H(176, 6, 0, .9, tok()) + H(0, -96, 0, .6, tok()) + P("M-20 -96H20V-88H-20Z", FA, 1.6);
    var sze = '<clipPath id="cbt-sze"><path d="M-60 -300H60V-178H-60Z"/></clipPath><g clip-path="url(#cbt-sze)">' + H(0, -196, 0, .72, mz(n, "cbt-kukucs", szellem())) + "</g>";
    return [[1, a], [5, feny(0, -214, 76, .9, "cb-lukt") + sze + C.csill(-46, -246, 8, 0) + C.csill(48, -236, 8, 1)], [2, si], [3, ko], [4, to]];
  } },

/* 7. óriáskerék: (0,0) = a talaj közepe, a tengely (0, −306) */
{ nev: "Óriáskerék", dn: ["magas állvány", "küllős kerék", "tíz színes kabin", "fénysorok", "aranycsillag a közepére"], vb: [-290, -590, 580, 610], el: "lassan forogni kezd, a kabinok közben egyenesen maradnak", kivul: 15,
  r: function (uni, n) {
    var Q = -306, RR = 206, i, a, k = "", kb = "", fe = "", cs, W = function (b) { return H(0, Q, 0, 1, mz(n, "cbt-okerek", b)); };
    a = H(0, 2, 0, 1, arnyek(210, 18)) + ket(P("M-10 " + Q + "L-138 -14H-110L12 " + (Q + 24) + "Z", KEK, 2.5) + L("M-16 -280L-122 -22", "#e6f0ff", 2.4, .6)) + P("M-86 -104C-30 -110 30 -110 86 -104V-90C30 -96 -30 -96 -86 -90Z", KEK, 2.1) + P("M-172 -18C-60 -24 60 -24 172 -18V2C60 9 -60 9 -172 2Z", IBOLYA, 2.5) + F("M-162 -13C-60 -19 40 -19 100 -16", 2.2, .6);
    k = [RR, RR - 26, 74].map(function (r) { return '<circle r="' + r + '" fill="none" stroke="#5a4490" stroke-width="9"/><circle r="' + r + '" fill="none" stroke="#c9b2f0" stroke-width="5"/><circle r="' + (r + 1) + '" fill="none" stroke="#ffffff" stroke-width="1.4" opacity=".7"/>'; }).join("");
    for (i = 0; i < 20; i++) { var d = i * 18; k += '<g transform="rotate(' + d + ')">' + (i % 2 ? L("M" + (RR - 26) + " 0L" + RR + " 0", "#5a4490", 4, 1) : L("M10 0H" + RR, "#5a4490", 7, 1) + L("M10 0H" + RR, "#e3d5fa", 3.6, 1)) + "</g>"; }
    for (i = 0; i < 10; i++) { var p = C.pont(RR, i * 36 - 90); kb += H(R(p[0]), R(p[1]), 0, 1, mz(n, "cbt-okerek-v", H(0, 14, 0, 1.12, kabin([KORALL, NAP, MENTA, KEK, "#f7a0c0"][i % 5])))); }
    for (i = 0; i < 40; i++) { p = C.pont(RR - 13, i * 9); fe += ego(R(p[0]), R(p[1]), i % 5, ["#ffd76e", "#ff9db0", "#a9e0ff"][i % 3], 4.6); } for (i = 0; i < 10; i++) { [104, 136].forEach(function (r, j) { p = C.pont(r, i * 36 - 90); fe += ego(R(p[0]), R(p[1]), i + j, i % 2 ? "#ff9db0" : NAP, 4.4); }); }
    cs = H(0, Q, 0, 1, feny(0, 0, 130, .95, "cb-lukt") + P(E(0, 0, 44), IBOLYA, 2.4) + mz(n, "cbt-okerek", P(csillag(41), ARANY, 2.5) + gomb(0, 0, 9, KORALL)) + F("M-32 -22C-27 -31 -18 -37 -8 -39", 3, .7));
    return [[2, W(k)], [4, W(fe)], [1, a], [3, W(kb)], [5, cs + C.csill(-66, Q - 40, 12, 0) + C.csill(70, Q + 30, 10, 1)]];
  } },

/* 8. bajnoki emelvény: (0,0) = az eleje közepe. A fokokon kép van, szám nincs */
{ nev: "Bajnoki emelvény", dn: ["háromfokú dobogó", "szőnyeg és virágkosarak", "két lobogó", "arany serleg", "aranynyíl a serlegbe"], vb: [-250, -480, 500, 500], el: "konfetti hullik, és tűzijáték nyílik az égen", kivul: 16,
  r: function (uni, n) {
    var i, a, sz, z, se, ny, tf = "";
    var fok = function (x, w, h, c, k) { return P("M" + (x - w / 2) + " 0V" + -h + "H" + (x + w / 2) + "V0Z", c, 2.6) + P("M" + (x - w / 2 - 6) + " " + (-h - 14) + "H" + (x + w / 2 + 6) + "V" + -h + "H" + (x - w / 2 - 6) + "Z", mix(c, "#ffffff", .4), 2.2, K(c)) + T("M" + (x - w / 2) + " " + -h + "H" + (x + w / 2) + "V" + (-h + 9) + "H" + (x - w / 2) + "Z", SOT, .16) + F("M" + (x - w / 2) + " " + (-h - 9) + "H" + (x + w / 2 - 20), 2, .7) + H(x, -h / 2, 0, 1, P(E(0, 0, 25), KREM, 1.9, K(c)) + k); };
    a = H(0, 2, 0, 1, arnyek(212, 18)) + fok(-118, 116, 74, KEK, P(hold(14), ARANY, 1.7)) + fok(118, 116, 56, MENTA, H(0, 1, 0, .8, P(sziv(17), KORALL, 1.9))) + fok(0, 124, 124, LILA, P(csillag(19), ARANY, 1.8));
    sz = P("M-30 -138H30V-126C32 -60 38 -20 46 6H-46C-38 -20 -32 -60 -30 -126Z", "#dc5572", 2.3) + L("M-23 -134V-124C-24 -60 -30 -20 -36 4M23 -134V-124C24 -60 30 -20 36 4", NAP, 2.8, 1) + ket(H(-196, 0, 0, 1, P("M-26 -36H26L20 0C8 4 -8 4 -20 0Z", FA, 2) + L("M-22 -24H22M-21 -12H21", K(FA), 1.4, .45) + [[-18, -44], [0, -54], [18, -44], [-8, -38], [10, -37]].map(function (q, j) { return H(q[0], q[1], j * 25, .95, C.virag(["#f6a5c0", "#ffd76e", "#ffffff", "#c9a8e6", "#ee8296"][j])); }).join("") + L("M-26 -36H26", K(FA), 2, 1)));
    var lob = function (c, kep) { return P("M-4 0V-300H4V0Z", ARANY, 1.7, null, "v") + gomb(0, -306, 8) + mz(n, "cb-lobog", P("M4 -294C30 -302 48 -284 82 -294C76 -274 76 -262 82 -238C52 -228 30 -246 4 -238Z", c, 2.3) + F("M10 -288C26 -292 40 -284 56 -284", 2.2, .6) + H(40, -266, 0, .9, kep), "transform-origin:4px -266px"); };
    z = H(-150, -86, 0, 1, '<g transform="scale(-1 1)">' + lob(KEK, P("M-15 14C-20 -8 -14 -20 0 -20C14 -20 20 -8 15 14L7 14C11 -4 8 -11 0 -11C-8 -11 -11 -4 -7 14Z", "#fff6dc", 1.7, K(ARANY))) + "</g>") + H(150, -68, 0, 1, lob(MENTA, P("M0 17C-9 17 -13 9 -9 3L-17 -7L-6 -4L-2 -19L5 -5L16 -10L9 3C13 9 9 17 0 17Z", "#fff6dc", 1.7, "#2f6b5c")));
    se = H(0, -138, 0, 1, ket('<path d="M-46 -122C-80 -124 -78 -76 -34 -66" fill="none" stroke="' + K(ARANY) + '" stroke-width="13" stroke-linecap="round"/><path d="M-46 -122C-80 -124 -78 -76 -34 -66" fill="none" stroke="' + ARANY + '" stroke-width="8.4" stroke-linecap="round"/>') + P("M-36 0C-34 -12 -18 -14 -12 -20C-6 -28 -7 -40 -9 -46H9C7 -40 6 -28 12 -20C18 -14 34 -12 36 0C16 5 -16 5 -36 0Z", ARANY, 2.4) + P("M-52 -138H52C54 -84 34 -50 0 -44C-34 -50 -54 -84 -52 -138Z", ARANY, 2.7) + P(E(0, -138, 53, 11), "#ffe79c", 2.2, K(ARANY)) + P(E(0, -138, 43, 7), "#b9822a", 1.4, K(ARANY)) + F("M-40 -120C-38 -96 -30 -78 -18 -68", 5, .7) + H(0, -96, 0, .092, C.tabla({ kicsi: 1 })) + F("M-22 -4C-20 -8 -14 -10 -10 -12", 2, .8));
    ny = H(0, -138, 0, 1, H(-10, -128, -64, .98, C.nyil("u").split("#f3e2ff").join("#ffe28a").split("#a98be0").join("#f3bf45")) + '<g clip-path="url(#cbt-ser)">' + "</g>");
    ny = '<clipPath id="cbt-nye"><path d="M-200 -600H200V-272C54 -262 -54 -262 -200 -272Z"/></clipPath><g clip-path="url(#cbt-nye)">' + ny + "</g>";
    if (n >= 5) { for (i = 0; i < 34; i++) { var x = -200 + vel(i) * 400, y = -430 + vel(i + 60) * 330; tf += M("cbt-konf", H(R(x), R(y), R(vel(i + 9) * 180), 1, i % 3 ? P(rr(-5, -3, 10, 6, 1.6), SOR5[i % 5], .9) : P(csillag(6), SOR5[(i + 2) % 5], .9)), "animation-delay:-" + R(vel(i + 20) * 4) + "s"); } }
    return [[1, a], [3, z], [2, sz], [5, feny(0, -250, 150, .95, "cb-lukt") + ny], [4, se], [5, tf + C.csill(-70, -300, 12, 0) + C.csill(76, -318, 11, .9)]];
  } }
];

/* ═════════════ AZ ESTI BÚCSÚ HELYE ═════════════ 2400 × 720 */
var HELYE = { 1: [566, 654, 1], 2: [1806, 672, .96], 3: [190, 678, .95], 4: [1494, 654, .96], 5: [890, 642, .96], 6: [2186, 642, 1], 7: [1204, 610, .97], 8: [1204, 696, .84] };
/* egy tűzijáték-virág: a sugarak, a nagy és a kis pöttyök egy-egy közös vonal, mert mozgás közben a sok apró rajz akadozna */
function raketa_(x, y, r, c, k) {
  var sug = "", nagy = "", kis = "", i, q = function (t) { var p = C.pont(R(t), i * 360 / 14 - 90); return [R(p[0]), R(p[1])]; }, a;
  for (i = 0; i < 14; i++) { sug += "M" + q(r * .3).join(" ") + "L" + q(r * .8).join(" "); a = q(r); nagy += E(a[0], a[1], 3.4); if (i % 2 === 0) { a = q(r * .62); kis += E(a[0], a[1], 2.4); } }
  return H(x, y, 0, 1, M("cbt-rak", feny(0, 0, r, .6) + L(sug, c, 2.4, .85) + P(nagy, mix(c, "#ffffff", .4), .8, c) + P(kis, "#fffbe0", .6, c), "animation-delay:-" + k + "s"));
}
function rakatak() { return raketa_(700, 170, 84, "#ff9db0", 0) + raketa_(1560, 160, 96, "#ffd76e", 1.1) + raketa_(1850, 230, 66, "#a9e0ff", 2) + raketa_(980, 170, 62, "#c9a8f6", 2.6) + raketa_(1330, 56, 64, "#b6f0d0", 1.7); }   /* 🎆 ha mind a 8 tárgy kész */
/* az ég külön: a játékban a hold és a felhők élő rajzok, mert a tér képe két oldalt tükrözve folytatódik (két hold látszana), és fent véget ér */
function eg(ki) {
  var s = "", d = "", i, x, y;
  s += '<rect x="' + (ki ? -1500 : -20) + '" y="-20" width="' + (ki ? 5400 : 2440) + '" height="620" fill="' + C.lin("cbt-este", [[0, "#7f7ccb"], [.38, "#a992d6"], [.66, "#e3a9c9"], [.86, "#ffcdb0"], [1, "#ffe2b8"]]) + '"/>';
  for (i = 0; i < 46; i++) { x = vel(i * 3) * 2400; y = vel(i * 5 + 2) * 270; if (i % 4) d += E(R(x), R(y), R(1.8 + vel(i) * 1.4)); else s += C.csill(R(x), R(y), 7, vel(i) * 3, "#fffbe8"); }
  if (ki) for (i = 0; i < 30; i++) d += E(R(i % 2 ? -30 - vel(i + 70) * 1300 : 2430 + vel(i + 70) * 1300), R(vel(i * 5 + 3) * 270), R(1.8 + vel(i) * 1.4));
  s += T(d, "#fff8dc", .85);
  s += feny(420, 120, 230, .85, "cb-lukt") + H(420, 120, 0, 1, P(hold(56), "#fff1c0", 2.2, "#d9a860") + T(E(-22, 14, 7, 6), "#e8c98a", .6) + T(E(-10, 36, 4.6, 4), "#e8c98a", .6));
  s += '<g opacity=".7">' + H(760, 150, 0, .5, C.felho(1, 3)) + H(1700, 110, 0, .62, C.felho(1, 8)) + H(2230, 170, 0, .42, C.felho(1, 15)) + "</g>";
  return s;
}
function hatul(o) {
  o = o || {}; var s = o.egNelkul ? "" : eg(), i, x, y;
  if (o.raketa) s += rakatak();
  s += P("M-30 430C120 340 260 320 420 372C640 300 860 300 1040 380C1300 310 1560 320 1760 384C1960 300 2200 300 2430 372V560H-30Z", C.lin("cbt-eh", [[0, "#b9a4dc"], [1, "#d8b3d2"]]), 2, "#9482c4") + '<g opacity=".9">';
  for (i = 0; i < 20; i++) { x = 30 + i * 124 + vel(i) * 50; s += H(R(x), 444 + vel(i + 9) * 20, 0, R(.5 + vel(i + 3) * .24), i % 3 === 1 ? C.nyarfa("#7f9fb8") : C.fa(["#86a9b4", "#7c9cb4", "#93b0b0"][i % 3])); if (i % 2) s += ego(R(x - 14), 402, i, NAP, 4) + ego(R(x + 16), 414, i + 2, "#ff9db0", 4); }
  s += "</g>" + P("M-30 520C260 476 560 484 860 508C1240 532 1700 480 2430 510V760H-30Z", C.lin("cbt-ef", [[0, "#8fbfa4"], [.4, "#78ab98"], [1, "#5d8f8a"]]), 2, "#5b8a86");
  /* távoli, kivilágított sátrak */
  [[320, "#e3879c"], [744, "#7fb7d8"], [1640, "#a98be0"], [2010, "#7ccaaa"]].forEach(function (q, j) { s += H(q[0], 530, 0, .34, feny(0, -90, 230, .8, "cb-lukt") + C.sator(q[1], KREM, j)); });
  /* lampionsor két oszlopsor között */
  [[-40, 640], [640, 1204], [1204, 1768], [1768, 2440]].forEach(function (q, j) { var x0 = q[0], x1 = q[1], n = 9, u, X, Y, cx = (x0 + x1) / 2, d = "M" + x0 + " 34Q" + cx + " 132 " + x1 + " 34"; s += L(d, "#5a4478", 2.4, .9); for (i = 1; i < n; i++) { u = i / n; X = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * cx + u * u * x1; Y = (1 - u) * (1 - u) * 34 + 2 * u * (1 - u) * 132 + u * u * 34; s += feny(R(X), R(Y + 14), 40, .55, "cb-lukt") + H(R(X), R(Y + 13), 0, .86, M("cb-leng", C.lampion(SOR5[(i + j) % 5]), "animation-delay:-" + R(i * .5) + "s")); } });
  /* a kikövezett tér */
  var ut = "M-30 596C300 566 700 574 1100 576C1600 566 2000 570 2430 590V740H-30Z";
  s += P(ut, C.lin("cbt-eut", [[0, "#f7dcc6"], [.5, "#e6c2b4"], [1, "#c79aa4"]]), 2.4, "#9a7288") + '<clipPath id="cbt-eutc"><path d="' + ut + '"/></clipPath><g clip-path="url(#cbt-eutc)">';
  for (i = 0; i < 300; i++) { x = vel(i * 3 + 20) * 2400; y = 580 + vel(i * 7 + 30) * 150; var k = .6 + (y - 580) / 220; s += '<path d="' + E(R(x), R(y), R(12 * k), R(4.6 * k)) + '" fill="' + ["#fff0dd", "#dcb6ac", "#f3d3c2", "#cfa3a6"][i % 4] + '" stroke="#a87d8c" stroke-width="1" stroke-opacity=".5"/>'; }
  s += [200, 900, 1204, 1800, 2176].map(function (q) { return feny(q, 664, 260, .6, "", 60); }).join("") + "</g>";
  return s;
}
function elol(o) {
  /* a két fűdomb a képen túl is lefut (egész búcsú, széles képernyő): csak a felső ívük kap körvonalat */
  var s = "", i, x, V = ["#f6a5c0", "#ffd76e", "#c9a8e6", "#ffffff"];
  [["M-620 742C-460 712 -200 700 -30 703C60 696 130 702 210 712C280 718 320 722 380 742", C.lin("cbt-eel", [[0, "#7fb79c"], [1, "#4f8480"]])], ["M1990 742C2060 716 2200 706 2300 704C2360 702 2400 701 2430 702C2620 706 2860 716 3010 742", "url(#cbt-eel)"]].forEach(function (d) { s += '<path d="' + d[0] + 'Z" fill="' + d[1] + '"/><path d="' + d[0] + '" fill="none" stroke="#426e70" stroke-width="2" stroke-linecap="round"/>'; });
  for (i = 0; i < 18; i++) { x = i % 2 ? 10 + vel(i) * 320 : 2070 + vel(i) * 320; s += H(R(x), 720 + vel(i + 5) * 6, 0, R(.7 + vel(i + 7) * .3), i % 3 ? C.virags(V[i % 4], 18 + vel(i + 5) * 10) : C.fu("#6ba88e")); }
  for (i = 0; i < 14; i++) s += M("cb-repul", C.csill(R(120 + vel(i + 4) * 2160), R(360 + vel(i + 8) * 240), 6, vel(i) * 3, "#fff6b0"), "animation-delay:-" + R(vel(i) * 8) + "s");   /* szentjánosbogarak */
  return s;
}
return { TARGY: TARGY, HELYE: HELYE, eg: eg, hatul: hatul, elol: elol, RAK: [7, 6, 5, 1, 4, 2, 3, 8], kacsa: kacsa, dodzsi: dodzsi, kabin: kabin, tok: tok, szellem: szellem, raketa: raketa_, rakatak: rakatak };
})(CB, CBT);
