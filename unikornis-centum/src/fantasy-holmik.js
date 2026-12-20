/* ============ 6+b) 🦄 A VARÁZSALAK HOLMIJAI + KÖLCSÖNADÁS (rendszerterv 4. kör, rajzterv: terv/fantasy-holmik-rajzterv.html) ============
   6 holmi, minden helyre egy (a producer, 12-06: „mind az 5 jó”): holdkő + arany anyag.
   Adat: P().fOltozet = { van: { id: 1 }, fej, nyak, hat, lab, farok, oldal } (lovanként; a régi P().oltozet mintájára).
   Rajz: a fantasy.js rajz-függvényei UF_ON alapján teszik a helyére (a nyakon a sörény alatt, a lábszáron a bokaszőr
   fölött, a farok-ízületben, a testen, a fej-ízületben) — így a pózokkal, járással, alvással együtt mozdul.
   Vétel: a Szabóság képernyője varázs-módban (szabosagNyit(true), SZAB_F) — „varázsöltöző” az utcán, a varázsfodrász mellett.
   Kölcsönadás (a tükörnél): a RÉGI holmi átvándorol a gyerek egy másik lovához; a nyilvántartás a fantasy-rekordban
   (fantasyRek().kolcson = { holmiId: { tol, nal } }, az első profilban, hogy a felhő vigye). Nem lesz belőle kettő. */
var UF_HOLMIK = [
  { id: "ff-fej",   hely: "fej",   nev: "Holdkő-diadém",     ar: 60 },
  { id: "ff-nyak",  hely: "nyak",  nev: "Harmatgyöngy-lánc", ar: 50 },
  { id: "ff-hat",   hely: "hat",   nev: "Holdfátyol-takaró", ar: 80 },
  { id: "ff-lab",   hely: "lab",   nev: "Csillagszalag",     ar: 70 },
  { id: "ff-farok", hely: "farok", nev: "Gyöngyfonat-csat",  ar: 55 },
  { id: "ff-oldal", hely: "oldal", nev: "Pegazus-szárny",    ar: 110 }
];
var UF_HELYEK = ["fej", "nyak", "hat", "lab", "farok", "oldal"];
function ufHolmi(id) { for (var i = 0; i < UF_HOLMIK.length; i++) if (UF_HOLMIK[i].id === id) return UF_HOLMIK[i]; return KAR_HOLMI[id] || null; }   /* 🎁 a karácsonyi doboz holmijai viselhetők, de a polcon nincsenek (karacsony.js) */
/* a ló varázsalakjának ruhatára (hiányzó részek pótolva) */
function ufOltNorm(p) {
  if (!p) return null;
  var o = p.fOltozet;
  if (!o || typeof o !== "object") o = p.fOltozet = {};
  if (!o.van || typeof o.van !== "object") o.van = {};
  UF_HELYEK.forEach(function (h) { if (o[h] === undefined || (o[h] && !ufHolmi(o[h]))) o[h] = null; });
  return o;
}
function ufOlt() { return ufOltNorm(P()); }

/* ── a rajz (a jóváhagyott rajzterv prototípusa, változatlanul) ── */
var UFH_K = "#222", UFH_ARANY = "#f4c542", UFH_ARANYS = "#b8861f", UFH_GYONGY = "#fbf3ff", UFH_HOLD = "url(#UFXhold)";
var UFH_DEFS = '<linearGradient id="UFXszg" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#fbf6ff"/><stop offset="1" stop-color="#cdb4ff"/></linearGradient>' +
  '<linearGradient id="UFXszgt" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e9e3f1"/><stop offset="1" stop-color="#c9b8e8"/></linearGradient>' +
  '<radialGradient id="UFXhold" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#cfe6ff"/><stop offset="1" stop-color="#a9b8f0"/></radialGradient>';
function ufhP(n) { return +n.toFixed(1); }
function ufhCsepp(cx, cy, w, h) {   /* lógó holdkő: hegye fent (ott a lánc) */
  return '<path d="M' + cx + " " + ufhP(cy - h / 2) + " C" + ufhP(cx + w / 2) + " " + ufhP(cy - h / 6) + " " + ufhP(cx + w / 2) + " " + ufhP(cy + h / 2) + " " + cx + " " + ufhP(cy + h / 2) +
    " C" + ufhP(cx - w / 2) + " " + ufhP(cy + h / 2) + " " + ufhP(cx - w / 2) + " " + ufhP(cy - h / 6) + " " + cx + " " + ufhP(cy - h / 2) + ' Z" fill="' + UFH_HOLD + '" stroke="' + UFH_K + '" stroke-width="1.6"/>' +
    '<ellipse cx="' + ufhP(cx - w * .15) + '" cy="' + ufhP(cy + h * .05) + '" rx="' + ufhP(w * .12) + '" ry="' + ufhP(h * .16) + '" fill="#fff" opacity=".9"/>';
}
function ufhGyongySor(x0, y0, cx, cy, x1, y1, n, r) {   /* gyöngyök egy másodfokú ív mentén */
  var o = "";
  for (var i = 0; i < n; i++) {
    var t = n === 1 ? 0 : i / (n - 1), a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t;
    var x = a * x0 + b * cx + c * x1, y = a * y0 + b * cy + c * y1;
    o += '<circle cx="' + ufhP(x) + '" cy="' + ufhP(y) + '" r="' + r + '" fill="' + UFH_GYONGY + '" stroke="' + UFH_K + '" stroke-width="1.2"/>' +
         '<circle cx="' + ufhP(x - r * .3) + '" cy="' + ufhP(y - r * .3) + '" r="' + ufhP(r * .32) + '" fill="#fff"/>';
  }
  return o;
}
function ufhPant(d) { return '<path d="' + d + '" fill="none" stroke="' + UFH_K + '" stroke-width="7.6" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + UFH_ARANY + '" stroke-width="4.4" stroke-linecap="round"/>'; }
function ufhKo(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + UFH_HOLD + '" stroke="' + UFH_K + '" stroke-width="1.3"/>'; }
function ufhCsillag(x, y, r, f) { return csillagSVG(x, y, r, f || UFH_ARANY); }
function ufhCakk(x0, y0, x1, y1, n, m) {   /* csipkés alsó szél */
  var d = "";
  for (var i = 0; i < n; i++) {
    var ax = x0 + (x1 - x0) * i / n, ay = y0 + (y1 - y0) * i / n, bx = x0 + (x1 - x0) * (i + 1) / n, by = y0 + (y1 - y0) * (i + 1) / n;
    d += " Q" + ufhP((ax + bx) / 2) + " " + ufhP((ay + by) / 2 + m) + " " + ufhP(bx) + " " + ufhP(by);
  }
  return d;
}
function ufhTukor(belso) { return belso + '<g transform="translate(380 0) scale(-1 1)">' + belso + "</g>"; }

/* 1. FEJ: Holdkő-diadém */
var UFH_FEJ_OLDAL = '<g class="fh-fej">' + ufhPant("M270 62 Q286 51 306 47.5") + ufhKo(280.5, 55.6, 2.6) + ufhKo(294, 49.8, 2.8) + ufhCsepp(309.5, 54, 9, 13) + "</g>";
var UFH_FEJ_ELOL = '<g class="fh-fej">' + ufhPant("M166 58 Q190 45 214 58") + ufhKo(175, 52.6, 2.6) + ufhKo(205, 52.6, 2.6) + ufhCsepp(190, 58.5, 9, 13) + "</g>";
var UFH_FEJ_HATUL = ufhPant("M168 54 Q190 44 212 54") + ufhKo(179, 49.6, 2.4) + ufhKo(201, 49.6, 2.4);
/* 2. NYAK: Harmatgyöngy-lánc (a sörény ALATT) */
var UFH_NYAK_OLDAL = '<g class="fh-nyak">' + ufhGyongySor(231, 99, 244, 118, 266, 112, 7, 3.4) + ufhCsepp(268, 122, 9, 13) + "</g>";
var UFH_NYAK_ELOL = '<g class="fh-nyak">' + ufhGyongySor(156, 118, 190, 172, 224, 118, 11, 3.4) + ufhCsepp(190, 154, 10, 14) + "</g>";
var UFH_NYAK_HATUL = ufhGyongySor(163, 104, 190, 120, 217, 104, 8, 3.4);
/* 3. HÁT: Holdfátyol-takaró */
var UFH_HAT_D = "M136 104 C148 102 158 108 168 113 C182 119 198 122 216 116 L220 158" + ufhCakk(220, 158, 134, 154, 6, 10) + " Z";
var UFH_HAT_OLDAL = '<g class="fh-hat">' +
  '<path d="' + UFH_HAT_D + '" fill="#d9c6f5" fill-opacity=".93" stroke="' + UFH_K + '" stroke-width="2.2" stroke-linejoin="round"/>' +
  '<path d="M218 151' + ufhCakk(218, 151, 136, 147, 6, 10) + '" fill="none" stroke="' + UFH_ARANY + '" stroke-width="1.8" stroke-dasharray="3 3"/>' +
  '<ellipse cx="170" cy="122" rx="26" ry="6" fill="#fff" opacity=".45" transform="rotate(12 170 122)"/>' +
  ufhCsillag(160, 132, 4.2) + ufhCsillag(186, 138, 3.4) + ufhCsillag(206, 130, 3.8) + ufhCsillag(146, 122, 2.8) + "</g>";
var UFH_HAT_ELOL = '<g class="fh-hat">' + ufhTukor('<path d="M152 140 C144 142 138 150 136 164 Q139.5 171 143 166 Q146.5 174 150 168 L156 166 Z" fill="#d9c6f5" stroke="' + UFH_K + '" stroke-width="2" stroke-linejoin="round"/>' + ufhCsillag(145, 156, 2.6)) + "</g>";
var UFH_HAT_HATUL = '<g class="fh-hat">' + ufhTukor('<path d="M142 122 C130 126 124 140 122 156 Q125.5 163 129 158 Q132.5 166 136 160 L142 150 Z" fill="#d9c6f5" stroke="' + UFH_K + '" stroke-width="2" stroke-linejoin="round"/>' + ufhCsillag(130, 146, 2.6)) + "</g>";
/* 4. LÁB: Csillagszalag (a lábszáron, a bokaszőr fölött; a térd-ízületben ül) */
function ufhSzalagOldal(c, hatso) {
  var bal = hatso ? c - 7.5 : c - 6.5, jobb = hatso ? c + 6.5 : c + 7.5;
  return '<g class="fh-lab"><path d="M' + ufhP(bal) + " 238 L" + ufhP(jobb) + " 237 L" + ufhP(c + 6) + " 252.5 L" + ufhP(c - 6) + ' 253.5 Z" fill="#a9d6f7" stroke="' + UFH_K + '" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<path d="M' + ufhP(c - 6) + " 243 L" + ufhP(c + 6.5) + " 241 M" + ufhP(c - 6) + " 248.5 L" + ufhP(c + 6) + ' 246.5" stroke="#fff" stroke-width="1.3" opacity=".85"/>' +
    ufhCsillag(c + 1, 245.2, 3) + "</g>";
}
function ufhSzalagNezet(c) {
  return '<g class="fh-lab"><path d="M' + (c - 9.5) + " 240 L" + (c + 9.5) + " 240 L" + (c + 9) + " 251 L" + (c - 9) + ' 251 Z" fill="#a9d6f7" stroke="' + UFH_K + '" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<path d="M' + (c - 8.5) + " 244 L" + (c + 8.5) + " 243 M" + (c - 8.5) + " 248 L" + (c + 8.5) + ' 247" stroke="#fff" stroke-width="1.3" opacity=".85"/>' + ufhCsillag(c, 245.5, 2.8) + "</g>";
}
/* 5. FAROK: Gyöngyfonat-csat (a farok-ízületben: a farokkal leng) */
var UFH_FAROK_OLDAL = '<g class="fh-farok">' +
  ufhGyongySor(64, 169, 52, 192, 42, 220, 7, 2.6) + ufhGyongySor(74, 171, 68, 200, 62, 232, 7, 2.6) +
  '<g transform="translate(70 164) rotate(25)"><rect x="-13" y="-4.8" width="26" height="9.6" rx="3.5" fill="' + UFH_ARANY + '" stroke="' + UFH_K + '" stroke-width="2"/>' +
  '<path d="M-10 -2 H10" stroke="#fff3b0" stroke-width="1.2"/><circle cx="0" cy="0" r="3.6" fill="' + UFH_HOLD + '" stroke="' + UFH_K + '" stroke-width="1.4"/></g></g>';
var UFH_FAROK_HATUL = '<g class="fh-farok">' + ufhGyongySor(184, 146, 178, 190, 176, 232, 8, 2.4) + ufhGyongySor(196, 146, 202, 192, 206, 236, 8, 2.4) +
  '<rect x="177" y="135" width="26" height="9.6" rx="3.5" fill="' + UFH_ARANY + '" stroke="' + UFH_K + '" stroke-width="2"/>' +
  '<circle cx="190" cy="139.8" r="3.6" fill="' + UFH_HOLD + '" stroke="' + UFH_K + '" stroke-width="1.4"/></g>';
/* 6. OLDAL: Pegazus-szárny (tollas, félig kitárva; a túlsó a test mögött) */
var UFH_SZARNY_D = "M216 124 C214 100 204 76 186 58 C168 40 144 28 112 24 Q120 34 124 42 Q110 42 104 48 Q118 56 122 64 Q108 66 108 72 Q124 76 132 84 Q120 88 122 92 Q138 94 150 100 Q140 104 144 108 Q160 108 174 112 Q166 116 170 118 Q186 116 198 124 Z";
var UFH_SZARNY_TOLL = "M206 112 C196 86 176 64 146 44 M124 42 C140 52 156 62 168 72 M122 64 C140 70 158 80 172 88 M132 84 C148 88 164 96 178 102 M150 100 C162 102 174 108 184 112";
function ufhSzarnyOldal(tavol) {
  return '<g class="fh-oldal" transform="' + (tavol ? "translate(-34 -8)" : "translate(-22 2)") + '">' + SZARNY_FEST_JEL("214,122,112,26,34") + '<path d="' + UFH_SZARNY_D + '" fill="url(#UFXszg' + (tavol ? "t" : "") + ')" stroke="' + UFH_K + '" stroke-width="2.4" stroke-linejoin="round"/>' + SZARNY_FEST_VEG +
    (tavol ? "" : '<path d="' + UFH_SZARNY_TOLL + '" fill="none" stroke="' + UFH_K + '" stroke-width="1.6" opacity=".5" stroke-linecap="round"/>' +
      ufhCsillag(104, 14, 3.6, "#fff6c8") + ufhCsillag(126, 8, 2.4, "#ffd6ec")) + "</g>";
}
var UFH_SZARNY_NEZET = '<g class="fh-oldal">' + ufhTukor(SZARNY_FEST_JEL("160,120,104,46,24") + '<path d="M160 120 C150 96 132 70 104 46 C102 56 104 62 108 68 C102 74 102 82 108 88 C104 96 108 104 116 106 C118 114 126 118 136 116 C144 122 152 124 160 122 Z" fill="url(#UFXszg)" stroke="' + UFH_K + '" stroke-width="2.4" stroke-linejoin="round"/>' + SZARNY_FEST_VEG +
  '<path d="M156 112 C144 96 128 78 108 62 M108 88 C126 92 142 102 152 114 M116 106 C130 108 142 112 150 118 M108 68 C122 74 136 86 148 100" fill="none" stroke="' + UFH_K + '" stroke-width="1.4" opacity=".35" stroke-linecap="round"/>') + "</g>";

/* ── a nézetek (szemből / hátulról): a kész rajzba illesztve, a rajzterv helyein ── */
function ufhElebe(art, jel, mit) { var i = art.indexOf(jel); return i < 0 ? art + mit : art.slice(0, i) + mit + art.slice(i); }
function ufhElebeN(art, jel, n, mit) { var i = -1; while (n-- > 0) { i = art.indexOf(jel, i + 1); if (i < 0) return art + mit; } return art.slice(0, i) + mit + art.slice(i); }
function ufhNezetTesz(art, nezet, ON) {
  var kn = nezet === "hatul" ? "HATUL" : "ELOL", kar = function (h) { return karUf(ON, h, kn); };   /* 🎁 a karácsonyi doboz ugyanezekre a helyekre kerül */
  if (nezet === "hatul") {
    var far = '<path class="uni-szor" d="M134 150';
    if (ON["kar-ff-hat"]) art = ufhElebeN(art, '<g class="ucg">', 2, kar("hat"));   /* a hosszú köpeny a faron, a farok alatt */
    if (ON["ff-nyak"] || ON["kar-ff-nyak"]) art = ufhElebe(art, '<g class="ucg">', kar("nyak") || UFH_NYAK_HATUL);
    if (ON["ff-hat"]) art = ufhElebe(art, far, UFH_HAT_HATUL);
    if (ON["ff-oldal"]) art = ufhElebe(art, far, UFH_SZARNY_NEZET);
    var veg = (ON["ff-farok"] ? UFH_FAROK_HATUL : kar("farok")) + (ON["ff-fej"] ? UFH_FEJ_HATUL : kar("fej"));
    if (veg) art = art.replace(/<\/g>$/, veg + "</g>");
  } else {
    if (ON["ff-oldal"]) art = art.replace("</defs>", "</defs>" + UFH_SZARNY_NEZET);
    if (ON["ff-hat"] || ON["kar-ff-hat"]) art = ufhElebe(art, '<ellipse cx="190" cy="174" rx="52" ry="30" fill="#000"', kar("hat") || UFH_HAT_ELOL);
    if (ON["ff-nyak"] || ON["kar-ff-nyak"]) art = ufhElebeN(art, '<g class="ucg">', 2, kar("nyak") || UFH_NYAK_ELOL);
    if (ON["ff-fej"] || ON["kar-ff-fej"]) art = art.replace(/<\/g>$/, (kar("fej") || UFH_FEJ_ELOL) + "</g>");
  }
  return art;
}
/* az oltozet → { holmiId: 1 } (a fantasy.js rajz-függvényei ezt nézik); kulcs a gyorstárhoz */
function ufhOn(olt) {
  var on = {}; if (!olt) return on;
  UF_HELYEK.forEach(function (h) { if (olt[h] && ufHolmi(olt[h])) on[olt[h]] = 1; });
  return on;
}
function ufhKulcs(on) { return Object.keys(on).sort().join(","); }

/* a polc-bélyegkép: a holmi magában, a saját helyén (a Szabóság szabIgazit-ja méretezi) */
var UFH_BELYEG = {
  "ff-fej": function () { return UFH_FEJ_OLDAL; }, "ff-nyak": function () { return UFH_NYAK_OLDAL; },
  "ff-hat": function () { return UFH_HAT_OLDAL; }, "ff-lab": function () { return ufhSzalagOldal(240, false); },
  "ff-farok": function () { return UFH_FAROK_OLDAL; }, "ff-oldal": function () { return ufhSzarnyOldal(false); }
};
var UFH_BSZ = 0;
function ufhBelyeg(id) {
  var f = UFH_BELYEG[id]; if (!f) return "";
  return ufPeldany('<defs>' + UFH_DEFS + '</defs><g stroke-linejoin="round" stroke-linecap="round">' + f() + "</g>", "hb" + (++UFH_BSZ));
}

/* ── az utcán: a VARÁZSÖLTÖZŐ (rózsaszín iker-torony a varázsfodrász mellett; a kirakatban a ló varázsalakja a holmijaival) ── */
function ufUtcaOltozoRajz() {
  var c = LENYEK[mentes.leny] || {}, kis = ufUnikornisSVG("utca-vo-uni", c.rajz || "korall", .22, P().fKinezet || null, ufOlt());
  return '<rect x="2" y="250" width="104" height="208" fill="transparent"/>' +
    '<path d="M10 304 Q30 296 54 252 Q78 296 98 304 Z" fill="#c2457e" stroke="#7a1f4c" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M30 300 Q44 288 54 262" fill="none" stroke="#ffd0e4" stroke-width="2" stroke-linecap="round" opacity=".7"/>' +
    '<g class="u-pisl" style="animation-duration:3.1s">' + csillagSVG(54, 250, 7, "#ffd24d") + '</g>' +
    '<rect x="14" y="302" width="80" height="130" rx="8" fill="#f2a6c8"/>' +
    '<path d="M14 330 Q54 318 94 330" fill="none" stroke="#ffe0ee" stroke-width="2.4" opacity=".8"/>' +
    '<text x="54" y="320" text-anchor="middle" font-size="12" font-weight="800" fill="#fff2a0" font-style="italic">öltöző</text>' +
    '<g transform="translate(90 312)" stroke="#fff2a0" stroke-width="1.8" fill="none" stroke-linecap="round"><path d="M0 -6 q3 -3 0 -5 q-3 -1 -3 2 M0 -6 L-8 1 H8 Z"/></g>' +
    uCsillam(20, 346, 3, "#fff2a0", .5) + uCsillam(88, 352, 3, "#ffd6ec", 1.6) +
    '<circle class="u-feny" style="animation-delay:.4s" cx="54" cy="372" r="40" fill="url(#u-izz)"/>' +
    '<path d="M28 398 V356 Q28 334 54 334 Q80 334 80 356 V398 Z" fill="#fff0f7" stroke="#7a1f4c" stroke-width="2"/>' +
    '<g transform="translate(55 396)">' + kis + '</g>' +
    '<path d="M28 398 H80" stroke="#7a1f4c" stroke-width="2"/>' +
    '<rect x="22" y="398" width="64" height="8" rx="3" fill="#c2457e"/>';
}
function ufUtcaOltozoKoppint() {
  hangGomb();
  mondd(ufAlak(P()) === "fantasy" ? "Varázsöltöző!" : "Varázsöltöző! Nézelődni bejöhetsz, de a holmik a varázsalakra valók.");
  szabosagNyit(true);
}

/* ══ KÖLCSÖNADÁS a tükörnél (rendszerterv 1. és 4.): a régi holmi egy másik lovadhoz vándorol, és visszakérheted ══ */
function ufKolcson() {
  var r = fantasyRek(true); if (!r) return {};
  if (!r.kolcson || typeof r.kolcson !== "object") r.kolcson = {};
  return r.kolcson;
}
/* a régi holmi helye (RUHAK) */
function ufRuhaHely(id) {
  var r = null;
  if (typeof RUHAK === "object") Object.keys(RUHAK).forEach(function (h) { (RUHAK[h] || []).forEach(function (t) { if (t.id === id) r = { t: t, hely: h }; }); });
  return r;
}
/* a k lóé ez a holmi, de most kölcsönben van máshol */
function ufKolcsonbenTol(id, k) { var e = ufKolcson()[id]; return !!e && e.tol === k; }
function ufLoNev(k) { var p = ufProfil(k), c = LENYEK[k]; return (p && p.alak && p.alak.forma === "fantasy" && p.alak.nev) || (c && c.nev) || k; }
/* átadás: tol → nal */
function ufKolcsonAd(id, tol, nal) {
  var e = ufRuhaHely(id), pt = ufProfil(tol), pn = ufProfil(nal); if (!e || !pt || !pn || !pt.oltozet || !pn.oltozet) return false;
  if (!pt.oltozet.van[id] || pn.oltozet.van[id]) return false;
  delete pt.oltozet.van[id]; if (pt.oltozet[e.hely] === id) pt.oltozet[e.hely] = null;
  pn.oltozet.van[id] = 1;
  ufKolcson()[id] = { tol: tol, nal: nal };
  ment(); return true;
}
/* visszakérés (vagy visszaadás): a holmi lekerül a kölcsönvevőről, és hazamegy */
function ufKolcsonVissza(id) {
  var k = ufKolcson(), e = k[id], h = ufRuhaHely(id); if (!e) return false;
  var pt = ufProfil(e.tol), pn = ufProfil(e.nal);
  if (pn && pn.oltozet) { delete pn.oltozet.van[id]; if (h && pn.oltozet[h.hely] === id) pn.oltozet[h.hely] = null; }
  if (pt && pt.oltozet) pt.oltozet.van[id] = 1;
  delete k[id];
  ment(); return true;
}
/* egy régi holmi kis képe (a vásárló-ablak mintájára: a rajz köré igazított nézet) */
function ufRuhaKep(id) {
  var e = ufRuhaHely(id), r = e && ((e.hely === "lab" || !ruhaSVG(id)) && POLC_POZ[id] ? POLC_POZ[id] : ruhaSVG(id));
  return '<svg class="uf-kk-kep" width="64" height="54"><g>' + (r || "") + "</g></svg>";
}
function ufKepIgazit(host) {
  host.querySelectorAll(".uf-kk-kep").forEach(function (s) {
    try { var b = s.firstChild.getBBox(); if (b.width) s.setAttribute("viewBox", (b.x - 4) + " " + (b.y - 4) + " " + (b.width + 8) + " " + (b.height + 8)); } catch (e) { /* csendes: rejtett rajznak nincs mérete */ }
  });
}
/* van-e mit kölcsönadni / visszakérni ennél a lónál */
function ufKolcsonVanMit() {
  var k = mentes.leny, p = P(), kl = ufKolcson();
  if (Object.keys(p.oltozet && p.oltozet.van || {}).length) return true;
  return Object.keys(kl).some(function (id) { return kl[id].tol === k || kl[id].nal === k; });
}
/* a tükör „Kölcsönadás” lapja */
function ufKolcsonLap() {
  var k = mentes.leny, p = P(), kl = ufKolcson();
  $("odu-lap-cim").textContent = "🎁 Kölcsönadás";
  var host = $("odu-lap-tartalom"); host.innerHTML = "";
  var elott = el("button", "fej-gomb uf-kk-vissza", "← Tükör");
  elott.onclick = function () { hangGomb(); ufTukorNyit(); };
  host.appendChild(elott);
  /* amit kölcsönadott → visszakérheti */
  var kint = Object.keys(kl).filter(function (id) { return kl[id].tol === k && ufRuhaHely(id); });
  var bent = Object.keys(kl).filter(function (id) { return kl[id].nal === k && ufRuhaHely(id); });
  function sorTesz(cim, lista, gombSzoveg, fn) {
    if (!lista.length) return;
    host.appendChild(el("div", "uf-tukor-cim", cim));
    var sor = el("div", "uf-kk-sor");
    lista.forEach(function (id) {
      var b = el("button", "uf-kk-kartya");
      b.innerHTML = ufRuhaKep(id) + '<span class="uf-kk-nev">' + htmlVed(ufRuhaHely(id).t.nev) + "</span>" +
        '<span class="uf-kk-al">' + htmlVed(fn.al(id)) + "</span>" + '<span class="uf-kk-gomb">' + gombSzoveg + "</span>";
      b.onclick = function () { hangGomb(); fn.tesz(id); };
      sor.appendChild(b);
    });
    host.appendChild(sor);
  }
  sorTesz("Kölcsönadtad — visszakérheted:", kint, "↩️ Visszakérem", {
    al: function (id) { return "most nála: " + ufLoNev(kl[id].nal); },
    tesz: function (id) { var n = ufLoNev(kl[id].nal); ufKolcsonVissza(id); hangCsilla(); mondd("Köszönöm, " + n + "! Visszakaptam."); ufKolcsonLap(); }
  });
  sorTesz("Kölcsönben nálad:", bent, "↩️ Visszaadom", {
    al: function (id) { return "gazdája: " + ufLoNev(kl[id].tol); },
    tesz: function (id) { var n = ufLoNev(kl[id].tol); ufKolcsonVissza(id); hangCsilla(); mondd("Visszaadtam " + n + " holmiját. Köszönöm!"); ufKolcsonLap(); }
  });
  /* amit kölcsönadhat: a saját régi holmija (a kölcsönkapottat nem adhatja tovább) */
  var sajat = Object.keys(p.oltozet && p.oltozet.van || {}).filter(function (id) { return ufRuhaHely(id) && !(kl[id] && kl[id].nal === k); });
  host.appendChild(el("div", "uf-tukor-cim", sajat.length ? (ufAlak(p) === "fantasy" ? "Kölcsönadod a régi holmidat egy másik lovadnak?" : "Melyik holmidat adod kölcsön?") : "Nincs több régi holmid, amit kölcsönadhatnál."));
  if (sajat.length) {
    var racs = el("div", "uf-kk-sor");
    sajat.forEach(function (id) {
      var b = el("button", "uf-kk-kartya");
      b.innerHTML = ufRuhaKep(id) + '<span class="uf-kk-nev">' + htmlVed(ufRuhaHely(id).t.nev) + "</span>";
      b.onclick = function () { hangGomb(); ufKolcsonKinek(id); };
      racs.appendChild(b);
    });
    host.appendChild(racs);
    host.appendChild(el("div", "uf-tukor-al", "A holmi a tiéd marad: ennél a tükörnél bármikor visszakérheted."));
  }
  $("odu-lap").hidden = false;
  ufKepIgazit(host);
}
/* 2. lépés: kinek? (a gyerek többi lova; akinek már van ilyen, az nem kaphatja) */
function ufKolcsonKinek(id) {
  var host = $("odu-lap-tartalom"); host.innerHTML = "";
  var vissza = el("button", "fej-gomb uf-kk-vissza", "← Vissza");
  vissza.onclick = function () { hangGomb(); ufKolcsonLap(); };
  host.appendChild(vissza);
  var kep = el("div", "uf-kk-egy"); kep.innerHTML = ufRuhaKep(id) + '<span class="uf-kk-nev">' + htmlVed(ufRuhaHely(id).t.nev) + "</span>";
  host.appendChild(kep);
  host.appendChild(el("div", "uf-tukor-cim", "Melyik lovadnak adod kölcsön?"));
  var sor = el("div", "uf-tukor-sor");
  LENY_SORREND.forEach(function (k) {
    if (k === mentes.leny) return;
    var p = ufProfil(k), c = LENYEK[k]; if (!p || !c || !p.oltozet) return;
    var mar = !!(p.oltozet.van && p.oltozet.van[id]);
    var b = el("button", "uf-tukor-kartya kicsi" + (mar ? " uf-kk-tilt" : ""));
    b.innerHTML = '<svg viewBox="-100 -142 200 160" xmlns="http://www.w3.org/2000/svg">' + unikornisSVG("uf-kk-" + k, c, 1, p.oltozet, p.kinezet || null, "regi") + "</svg>" +
      '<span class="uf-tukor-nev">' + htmlVed(c.nev) + "</span>" + (mar ? '<span class="uf-tukor-most">Neki már van ilyen</span>' : "");
    b.onclick = function () {
      hangGomb();
      if (mar) { mondd(c.nev + " már kapott ilyet."); return; }
      ufKolcsonAtadas(id, mentes.leny, k);
    };
    sor.appendChild(b);
  });
  host.appendChild(sor);
  ufKepIgazit(host);
}
/* a kis átadás-jelenet: a két ló, köztük a holmi átrepül (nyugodt módban csak megjelenik) */
function ufKolcsonAtadas(id, tol, nal) {
  if (!ufKolcsonAd(id, tol, nal)) { mondd("Ezt most nem lehet kölcsönadni."); ufKolcsonLap(); return; }
  var host = $("odu-lap-tartalom"); host.innerHTML = "";
  $("odu-lap-cim").textContent = "🎁 Kölcsönadás";
  var pt = ufProfil(tol), pn = ufProfil(nal), szin = el("div", "uf-kk-szin");
  szin.innerHTML = '<div class="uf-kk-lo"><svg viewBox="-100 -142 200 160" xmlns="http://www.w3.org/2000/svg">' + unikornisSVG("uf-kka-t", LENYEK[tol], 1, pt.oltozet, pt.kinezet || null) + "</svg></div>" +
    '<div class="uf-kk-repul' + (nyugiMod() ? " nyugi" : "") + '">' + ufRuhaKep(id) + "</div>" +
    '<div class="uf-kk-lo"><svg viewBox="-100 -142 200 160" xmlns="http://www.w3.org/2000/svg" style="transform:scaleX(-1)">' + unikornisSVG("uf-kka-n", LENYEK[nal], 1, pn.oltozet, pn.kinezet || null, "regi") + "</svg></div>";
  host.appendChild(szin);
  var nev = ufRuhaHely(id).t.nev, kinek = (LENYEK[nal] || {}).nev || nal;
  host.appendChild(el("div", "uf-tukor-cim", "Tessék, " + kinek + "! " + (nevelo(nev) === "az" ? "Az " : "A ") + nev + " most nálad van."));
  host.appendChild(el("div", "uf-tukor-al", "Az ő odújában, a szekrényben találja. Ennél a tükörnél visszakérheted."));
  var ok = el("button", "nagy-gomb kiemelt uf-most-nem", "✓ Rendben");
  ok.onclick = function () { hangGomb(); ufKolcsonLap(); };
  host.appendChild(ok);
  ufKepIgazit(host);
  hangCsilla(); mondd("Tessék, " + kinek + "! Vigyázz rá!");
}
