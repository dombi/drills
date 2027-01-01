/* ============ 🎯 CÉLBADOBÓ — ami kívülről látszik (rajzterv, 2026-12-29) ============
   A mini liget látképe a kész tárgyak szerint, a méhecske, és a kapu a Nagyfa téren (a tér saját, firkás rajzstílusában).
   CBK.liget({ kesz: [tárgyszámok 1–16], uni }) · CBK.LEPCSO: mikor változik a látkép · CBK.meh() · CBK.kapu() */
var CBK = (function (C, T, Es) {
"use strict";
var P = C.P, L = C.L, F = C.F, H = C.H, M = C.M, E = C.E, R = C.R, feny = C.feny, arnyek = C.arnyek, ARANY = C.SZIN.ARANY;
var LEPCSO = [[0, "Amikor először belép"], [1, "1. tárgy: csíkos ponyva"], [3, "3. tárgy: égősor az ereszen"], [4, "4. tárgy: mézeskalács szívek"], [7, "7. tárgy: a plüssmackó"], [15, "15. tárgy: az óriáskerék"], [16, "16. tárgy: az arany serleg"]];
/* a serleg az emelvényről, talpán áll a (0,0) ponton */
function serleg() {
  var f = "M-46 -122C-80 -124 -78 -76 -34 -66", s = [1, -1].map(function (k) { return '<g transform="scale(' + k + ' 1)"><path d="' + f + '" fill="none" stroke="' + C.K(ARANY) + '" stroke-width="13" stroke-linecap="round"/><path d="' + f + '" fill="none" stroke="' + ARANY + '" stroke-width="8.4" stroke-linecap="round"/></g>'; }).join("");
  return s + P("M-36 0C-34 -12 -18 -14 -12 -20C-6 -28 -7 -40 -9 -46H9C7 -40 6 -28 12 -20C18 -14 34 -12 36 0C16 5 -16 5 -36 0Z", ARANY, 2.8) + P("M-52 -138H52C54 -84 34 -50 0 -44C-34 -50 -54 -84 -52 -138Z", ARANY, 3) + P(E(0, -138, 53, 11), "#ffe79c", 2.6, C.K(ARANY)) + P(E(0, -138, 43, 7), "#b9822a", 1.6, C.K(ARANY)) + F("M-40 -120C-38 -96 -30 -78 -18 -68", 5, .7) + H(0, -92, 0, 1, P(C.csillag(20), "#fff3c4", 2, C.K(ARANY)));
}
/* ami a bódén a kész tárgyakból kívülről látszik */
function diszek(o) {
  var van = function (k) { return o.kesz.indexOf(k) >= 0; }, d = "", i, x, u, SZ = ["#ffe07a", "#ff9db0", "#a9e0ff", "#b6efc0"];
  if (van(3)) { for (i = 0; i < 9; i++) { x = -262 + 524 / 9 * (i + .5); u = Math.sin(Math.PI * (i + .5) / 9) * 14; d += T.ego(R(x), R(-292 + u + 46), i, SZ[i % 4], 7); } d = L("M-262 -278" + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (k) { var a = -262 + 524 / 9 * k, v = Math.sin(Math.PI * (k + .5) / 9) * 14; return "Q" + R(a + 29) + " " + R(-292 + v + 68) + " " + R(a + 58.2) + " " + R(-278 + Math.sin(Math.PI * (k + 1) / 9) * 14); }).join(""), "#5a4478", 2, .9) + d; }
  if (van(4)) [[-166, 52, 23, "#ee8296", 0], [-122, 34, 18, "#5fbf9f", 1.1], [124, 36, 18, "#a98be0", .6], [168, 54, 23, "#ffd76e", 1.7]].forEach(function (q) { d += H(q[0], -258, 0, 1, M("cb-leng", L("M0 0L-7 " + q[1] + "M0 0L7 " + q[1], "#e2456b", 2.6, 1) + H(0, q[1] + q[2] * .62, 0, 1, T.mezSziv(q[2], q[3])), "animation-delay:-" + q[4] + "s")); });
  if (van(16)) d += feny(-150, -128, 84, .95, "cb-lukt") + H(-150, -90, 0, .5, serleg()) + C.csill(-184, -150, 9, 0, "#fffbe0") + C.csill(-116, -166, 7, 1.2, "#fffbe0");
  return d;
}
/* a bódé egymagában, a kész tárgyak szerint; (0,0) = a talpa közepe (a mini liget képén) */
function bode(o) { return C.bode({ ponyva: o.kesz.indexOf(1) >= 0, db: o.db, disz: diszek(o) }) + (o.kesz.indexOf(7) >= 0 ? H(-264 / .98, 44 / .98, 0, .46 / .98, T.rajz(T.TARGY[7], 5, "")) : ""); }
function liget(o) {
  var van = function (k) { return o.kesz.indexOf(k) >= 0; }, d = diszek(o);
  var hat = van(15) ? H(300, 486, 0, .66, T.rajz(Es.TARGY[7], 5, o.uni)) : "";
  var el = van(7) ? H(252, 846, 0, .46, T.rajz(T.TARGY[7], 5, o.uni)) : "";
  return C.liget({ ponyva: van(1), uni: o.uni, hatul: hat, elol: el, disz: d });
}
/* 🎡 az óriáskerék a játék térképén: a háttér ott egyetlen kép, ezért a kereket a domb vonala vágja le, és a kép előtte álló jegenyéi és zászlófüzére újra elé kerülnek.
   (0,0) = a mini liget képének bal felső sarka */
function kerek() {
  return '<clipPath id="cbk-domb"><path d="M-30 -300H700V461C672 458 646 455 620 452C380 424 160 428 -30 492Z"/></clipPath><g clip-path="url(#cbk-domb)">' + H(300, 486, 0, .66, T.rajz(Es.TARGY[7], 5, "")) + "</g>" +
    H(300, 530, 0, .82, C.nyarfa("#8cc79a")) + H(352, 536, 0, .62, C.nyarfa()) + C.fuzer(204, 548, 372, 418, 24, 6);
}
/* 🐝 a foglalt mező őre: kövér, mosolygós méhecske; (0,0) = a potroha közepe, ~64 × 56 */
function meh() {
  var SZ = "#7a4a2c", s = "";
  s += M("cb-szarny", P("M-4 -14C-22 -26 -34 -44 -22 -52C-8 -58 2 -36 2 -16Z", "#e6f4ff", 1.6, "#7f9cc4") + F("M-18 -46C-12 -48 -6 -40 -4 -30", 2, .9)) + M("cb-szarny", P("M4 -14C6 -34 18 -54 30 -46C40 -38 24 -22 10 -12Z", "#e6f4ff", 1.6, "#7f9cc4") + F("M26 -42C20 -42 14 -34 12 -26", 2, .9), "animation-delay:-.2s");
  s += P("M30 2L41 6L30 10Z", "#6a4f7c", 1.4) + P("M-30 2C-30 -14 -14 -19 2 -18C20 -17 33 -8 33 4C33 16 18 22 2 22C-16 22 -30 16 -30 2Z", "#ffcf4d", 2.2, SZ);
  s += '<clipPath id="cbk-meh"><path d="M-30 2C-30 -14 -14 -19 2 -18C20 -17 33 -8 33 4C33 16 18 22 2 22C-16 22 -30 16 -30 2Z"/></clipPath><g clip-path="url(#cbk-meh)">' + C.T("M-1 -22C5 -10 5 14 -1 26H9C15 14 15 -10 9 -22ZM16 -22C22 -10 22 14 16 26H25C30 14 30 -8 25 -22Z", SZ, .92) + C.T("M-30 10C-10 22 16 22 34 8V24H-30Z", "#8a4a1c", .16) + "</g>" + F("M-22 -7C-14 -13 -6 -14 2 -14", 3, .75);
  s += C.T(E(-20, -1, 3.2, 4.2), "#3b2a3f") + C.T(E(-19, -2.6, 1.2, 1.5), "#ffffff") + C.T(E(-9, -1, 3.2, 4.2), "#3b2a3f") + C.T(E(-8, -2.6, 1.2, 1.5), "#ffffff") + C.T(E(-25, 7, 4, 2.6), "#ff9d8a", .8) + C.T(E(-4, 8, 4, 2.6), "#ff9d8a", .8) + L("M-19 7C-17 11 -12 11 -10 7", "#5f3837", 2, 1);
  s += L("M-20 -14C-23 -22 -29 -25 -33 -24M-13 -16C-13 -24 -17 -30 -21 -31", "#5f3837", 1.9, 1) + C.T(E(-34, -24, 2.8), "#5f3837") + C.T(E(-22, -32, 2.8), "#5f3837");
  return s;
}
/* a kissárkány nyíltartó kosara (ha ő nincs itthon) — a bódé pultjáról való; (0,0) = az alja közepe */
function kosar() { var n = C.nyil("s"), Z = C.SZIN.MENTA; return H(0, 2, 0, .3, arnyek(98, 14)) + H(-12, -22, -104, .7, n) + H(2, -24, -89, .7, n) + H(15, -21, -74, .7, n) + P("M-26 -34C-10 -30 10 -30 26 -34L21 1C8 5 -8 5 -21 1Z", Z, 2.1) + P("M-28 -37C-10 -32 10 -32 28 -37L27 -28C10 -23 -10 -23 -27 -28Z", ARANY, 1.7) + F("M-18 -22L-15 -4", 2.4, .7); }
/* 🎪 a kapu a Nagyfa téren: a tér rajzstílusa (INK körvonal, lapos szín, firka-szűrő); (0,0) = a küszöb közepe, ~250 × 262 */
function kapu() {
  var I = "#5a4a7a", s = "", i;
  s += '<ellipse cx="0" cy="4" rx="122" ry="13" fill="#3c2a50" opacity=".13"/><g filter="url(#cbk-firka)" stroke="' + I + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">';
  s += '<clipPath id="cbk-ny"><path d="M-66 2V-124C-66 -178 66 -178 66 -124V2Z"/></clipPath><g clip-path="url(#cbk-ny)"><path d="M-70 -180H70V6H-70Z" fill="#cfe6f8" stroke="none"/><path d="M-70 -58Q-20 -78 30 -62T70 -66V6H-70Z" fill="#c3e3ab" stroke="#8fc088" stroke-width="1.4"/><path d="M-26 6C-14 -20 6 -34 10 -46H20C20 -30 24 -12 44 6Z" fill="#f3e2bd" stroke="none"/>' +
    '<g stroke-width="1.5"><path d="M-46 -34V-60H-6V-34Z" fill="#e9bd8c"/><path d="M-52 -58L-40 -80H-12L0 -58Z" fill="#e8505b"/><path d="M-42 -58L-34 -80H-26L-26 -58ZM-14 -58L-18 -80H-12L-4 -58Z" fill="#fff6ee"/><circle cx="-26" cy="-47" r="8" fill="#a98be0"/><circle cx="-26" cy="-47" r="4.6" fill="#fff6ee"/><circle cx="-26" cy="-47" r="1.8" fill="#e8505b"/></g>' +
    '<g class="cbt-lebeg"><path d="M34 -140C52 -140 58 -122 50 -110L41 -98H27L18 -110C10 -122 16 -140 34 -140Z" fill="#f6a5c0" stroke-width="1.6"/><path d="M34 -140C42 -128 42 -112 38 -98H30C26 -112 26 -128 34 -140Z" fill="#fff6ee" stroke-width="1.2"/><path d="M28 -88H40V-80H28ZM28 -98V-88M40 -98V-88" fill="#c98f6e" stroke-width="1.3"/></g></g>';
  for (i = -1; i < 2; i += 2) s += '<g transform="translate(' + i * 78 + ' 0)"><path d="M-11 0V-132H11V0Z" fill="#fff6ee"/><path d="M-11 -112L11 -126V-108L-11 -94ZM-11 -76L11 -90V-72L-11 -58ZM-11 -40L11 -54V-36L-11 -22Z" fill="#e8505b" stroke-width="1.2"/><path d="M-16 0H16L13 -12H-13Z" fill="#a9784f"/><circle cx="0" cy="-140" r="9" fill="#fce49a"/></g>';
  s += '<path d="M-90 -132C-88 -212 88 -212 90 -132L70 -130C64 -186 -64 -186 -70 -130Z" fill="#c9a8e6"/><path d="M-78 -148C-66 -190 -30 -197 -6 -198" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/>';
  for (i = 0; i < 7; i++) { var a = (-66 + i * 22) * Math.PI / 180; if (i !== 3) s += '<circle class="cbt-ego" style="animation-delay:-' + i * .3 + 's" cx="' + R(80 * Math.sin(a)) + '" cy="' + R(-132 - 58 * Math.cos(a)) + '" r="4.6" fill="#fce49a" stroke-width="1.4"/>'; }
  s += '<g transform="translate(0 -196)"><circle r="31" fill="#fff6ee"/><circle r="24" fill="#a98be0" stroke-width="1.6"/><circle r="17.5" fill="#fff6ee" stroke-width="1.2"/><circle r="11.5" fill="#7cc5a8" stroke-width="1.2"/><circle r="5" fill="#e8505b" stroke-width="1.2"/><path d="M4 -3L30 -25" stroke-width="3" stroke="#8a5a3a"/><path d="M24 -20L27 -33L38 -36L37 -26L27 -18Z" fill="#fce49a" stroke-width="1.5"/></g>';
  s += [-1, 1].map(function (k) { return '<g transform="translate(' + k * 78 + ' -148)"><path d="M0 0V-46" stroke-width="2.6"/><g class="cb-lobog" style="transform-origin:0 -40px"><path d="M0 -46' + (k < 0 ? "L-32 -37L0 -27Z" : "L32 -37L0 -27Z") + '" fill="' + (k < 0 ? "#9ec9f0" : "#a7d99a") + '" stroke-width="1.8"/></g></g>'; }).join("");
  s += [-1, 1].map(function (k) { return '<g transform="translate(' + k * 112 + ' 2)"><path d="M-15 0L-12 -15H12L15 0Z" fill="#c98f6e" stroke-width="1.8"/><ellipse cy="-18" rx="16" ry="8" fill="#8cc685" stroke-width="1.6"/><circle cx="-7" cy="-21" r="3.6" fill="#f6a5c0" stroke-width="1.1"/><circle cx="2" cy="-24" r="3.6" fill="#fce49a" stroke-width="1.1"/><circle cx="9" cy="-20" r="3.6" fill="#fff" stroke-width="1.1"/></g>'; }).join("");
  return '<filter id="cbk-firka" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="1" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter>' + s + "</g>";
}
return { liget: liget, bode: bode, kerek: kerek, LEPCSO: LEPCSO, serleg: serleg, meh: meh, kosar: kosar, kapu: kapu };
})(CB, CBT, CBE);
