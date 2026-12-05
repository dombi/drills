/* ============ 10e1) ÉGI KORONÁK + KÖPENYEK (terv/korona-kopeny-rajzterv.html, jóváhagyva 2026-12-05) ============
   7 korona (a Hold-korona ÚJ RAJZA a régi fej-r helyén + 6 új) és 7 hozzáillő köpeny (a hát-helyre, mint a Csillagköpeny:
   a takaróval együtt nem vehető fel). A rajz a renderer ruhaSVG-jébe kerül (ruhaSVG előbb itt néz), szemből és hátulról a
   NEZET_DISZ-be, a polcon (odú-szekrény) a POLC_POZ-ba. A tételek a RUHAK fej/hat sorának végére (a Szabóságban vehetők).
   SZETT-CSILLOGÁS: ha a korona és a hozzá illő köpeny is rajtad van, a korona ékköve lassan csillog (egiSzettCsillog). */
var KK_KOPENY = {};   /* köpeny-id → { fo, belso, szegely, redo, minta } (kkKopenyId tölti) */
function kkF1(v) { return (+v).toFixed(1); }
function kkCs5(cx, cy, R, r) { var s = ""; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; s += (i ? "L" : "M") + kkF1(cx + q * Math.cos(a)) + " " + kkF1(cy + q * Math.sin(a)) + " "; } return s + "Z"; }
function kkSugar(cx, cy, R, r, n) { var s = ""; for (var i = 0; i < 2 * n; i++) { var a = -Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r : R; s += (i ? "L" : "M") + kkF1(cx + q * Math.cos(a)) + " " + kkF1(cy + q * Math.sin(a)) + " "; } return s + "Z"; }
function kkSzikra(x, y, r, c) { return '<path d="M' + x + ' ' + (y - r) + ' Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) + ' Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + ' Z" fill="' + c + '" stroke="none"/>'; }
function kkHoldfazis(x, y, r, f) {   /* f: 0 újhold … 1 telihold; jobbról világos */
  var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#2a3366" stroke="#e8ecf8" stroke-width="1"/>';
  if (f <= 0) return s;
  if (f >= 1) return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff2c0" stroke="#222" stroke-width="1"/>';
  var rx = kkF1(r * Math.abs(1 - 2 * f));
  return s + '<path d="M' + x + ' ' + (y - r) + ' A' + r + ' ' + r + ' 0 0 1 ' + x + ' ' + (y + r) + ' A' + rx + ' ' + r + ' 0 0 ' + (f < 0.5 ? 0 : 1) + ' ' + x + ' ' + (y - r) + ' Z" fill="#fff2c0" stroke="none"/>';
}
/* A korona a fej TETEJÉN ül (fej-körvonal: x262→y78, x292→y72, x322→y80), a szarv (tő 268–285, csúcs 306,24) a pántból nő ki.
   A rajz a régi Hold-korona keretében készült: a pánt-rész eltolása (5,-20), a dísz (embléma) a szarv ELÉ kerül: (23,-17). */
var KK_PANT = "M258 100 Q261 88 268 86 L308 86 Q315 88 318 100 Q288 93 258 100 Z";   /* alja a fej ívét követi */
function kkKorona(pant, embl, szikrak) {
  return '<g stroke="#222" stroke-width="1.3" stroke-linejoin="round"><g transform="translate(5 -20)">' + pant + '</g>' +
    (embl ? '<g transform="translate(23 -17)">' + embl + '</g>' : '') + '</g>' + (szikrak || "");
}

var EGI_RUHA = {
  /* Hold-korona, ÚJ RAJZ (a régi fej-r helyére; aki megvette, ezt látja): recés lila pánt, előtte nagy holdsarló, a sarló öblében csillag */
  "fej-r": kkKorona(
    '<path d="M258 100 Q262 84 270 82 l5 6 l6 -9 l7 7 l7 -7 l6 9 l5 -6 Q316 84 318 100 Q288 93 258 100 Z" fill="#d9c7ec"/>' +
    '<g stroke="none"><circle cx="281" cy="78" r="1.8" fill="#fff"/><circle cx="295" cy="78" r="1.8" fill="#fff"/></g>' +
    '<circle cx="268" cy="94.5" r="2.4" fill="#9ec9f0"/><circle cx="288" cy="93.5" r="2.8" fill="#f6a5c0"/><circle cx="308" cy="94.5" r="2.4" fill="#9ec9f0"/>',
    '<circle cx="290" cy="72" r="15" fill="#f4ecff" opacity=".6" stroke="none"/>' +
    '<path d="M285 57 a15 15 0 1 0 10.3 25.7 a12 12 0 1 1 -10.3 -25.7 Z" fill="#fff2b0" stroke="#222" stroke-width="1.4"/>' +
    '<path d="' + kkCs5(295, 69, 5, 2.2) + '" fill="#ffd24d" stroke="#222" stroke-width="1"/>' +
    '<path d="M279 64 Q277 70 279 77" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>',
    kkSzikra(325, 47, 2.6, "#f4ecff") + kkSzikra(318, 74, 2, "#ffd24d")),
  "fej-telihold": kkKorona(
    '<path d="M268 86 l4 -8 l4 8 Z M300 86 l4 -8 l4 8 Z" fill="#dfe3f4"/><path d="' + KK_PANT + '" fill="#dfe3f4"/>' +
    '<circle cx="270" cy="94" r="2.4" fill="#9ec9f0"/><circle cx="288" cy="93.5" r="2.6" fill="#c9a8e6"/><circle cx="306" cy="94" r="2.4" fill="#9ec9f0"/>',
    '<circle cx="288" cy="73" r="15" fill="#fff6d8" opacity=".55" stroke="none"/><circle cx="288" cy="74" r="11" fill="#fff2c0"/>' +
    '<g stroke="none" fill="#ead79a"><circle cx="284" cy="71" r="2.8"/><circle cx="292.5" cy="78" r="2"/><circle cx="292" cy="68.5" r="1.4"/></g>' +
    '<path d="M281 68 Q283 65 287 64.5" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>',
    kkSzikra(326, 46, 2.8, "#fff6d8")),
  "fej-fogyatkozas": kkKorona(
    '<path d="' + KK_PANT + '" fill="#3a3070"/><path d="M262 92 Q288 87 314 92" fill="none" stroke="#ffd24d" stroke-width="2.4"/>' +
    '<circle cx="272" cy="95.5" r="2.2" fill="#ffb347"/><circle cx="304" cy="95.5" r="2.2" fill="#ffb347"/>',
    '<path d="' + kkSugar(288, 73, 16, 10.5, 12) + '" fill="#ffd24d"/>' +
    '<circle cx="288" cy="73" r="9.5" fill="#241d48"/><circle cx="288" cy="73" r="9.5" fill="none" stroke="#fff3b0" stroke-width="1.4"/>',
    kkSzikra(318, 48, 4, "#ffffff")),
  "fej-csillag": kkKorona(
    '<path d="M258 100 L259 84 L267 92 L273 79 L281 90 L288 80 L295 90 L303 79 L309 92 L317 84 L318 100 Q288 93 258 100 Z" fill="#ffd24d"/>' +
    '<path d="' + kkCs5(273, 74, 4.4, 1.9) + '" fill="#9ec9f0"/><path d="' + kkCs5(303, 74, 4.4, 1.9) + '" fill="#9ec9f0"/>' +
    '<circle cx="268" cy="95" r="2.4" fill="#5b8de0"/><circle cx="288" cy="94" r="2.8" fill="#e0417a"/><circle cx="308" cy="95" r="2.4" fill="#5b8de0"/>',
    '<path d="' + kkCs5(288, 74, 9, 4) + '" fill="#fff2a0"/>',
    kkSzikra(309, 53, 1.8, "#fff")),
  "fej-mars": kkKorona(
    '<path d="' + KK_PANT + '" fill="#d98a5a"/><path d="M266 90 l3 4 M278 89 l3 4 M296 89 l3 4 M308 90 l3 4" stroke="#a5532c" stroke-width="1.2"/>',
    '<ellipse cx="288" cy="74" rx="16" ry="4.5" fill="none" stroke="#8a8aa0" stroke-width="1" stroke-dasharray="2 2"/>' +
    '<circle cx="288" cy="73" r="10" fill="#d9643a"/>' +
    '<path d="M281 74 q4 -3 8 0 q3 3 7 1 M283 79 q3 2 7 0" fill="none" stroke="#a8432c" stroke-width="1.6" stroke-linecap="round"/>' +
    '<ellipse cx="288" cy="64.5" rx="4.6" ry="2" fill="#fff" stroke-width="1"/>' +
    '<path d="M272 74 Q288 81 304 74" fill="none" stroke="#8a8aa0" stroke-width="1" stroke-dasharray="2 2"/>' +
    '<circle cx="303" cy="77" r="2.3" fill="#b9b2a8"/><circle cx="300" cy="67" r="1.6" fill="#cfc8be"/>'),
  "fej-szaturnusz": kkKorona(
    '<path d="' + KK_PANT + '" fill="#f2d38a"/><path d="M262 92 Q288 88 314 92" fill="none" stroke="#c9883e" stroke-width="1.6"/>' +
    '<circle cx="270" cy="95" r="2.3" fill="#e0417a"/><circle cx="306" cy="95" r="2.3" fill="#e0417a"/>',
    '<g transform="rotate(-14 288 74)"><ellipse cx="288" cy="74" rx="17" ry="4.6" fill="none" stroke="#c9a86a" stroke-width="3"/>' +
    '<circle cx="288" cy="74" r="9.5" fill="#f2c46b"/><path d="M279.5 71 L296.5 71 M279 76 L297 76" stroke="#d9a24a" stroke-width="1.6"/>' +
    '<path d="M271 74 A17 4.6 0 0 0 305 74" fill="none" stroke="#e8d6a8" stroke-width="3"/></g>'),
  /* sarki fény: a függönyök a szarv KÉT OLDALÁN lobognak (közvetlenül a végső helyen rajzolva), a szarv szabad marad */
  "fej-sarkifeny": '<g stroke="#222" stroke-width="1.3" stroke-linejoin="round">' +
    '<path d="M266 72 C260 62 270 56 264 44 C274 52 280 62 279 72 Z" fill="#7fe0b0" opacity=".92"/>' +
    '<path d="M299 70 C295 60 305 54 303 40 C313 50 313 62 310 70 Z" fill="#b89cf0" opacity=".92"/>' +
    '<path d="M311 72 C309 63 319 59 317 48 C326 56 327 66 323 74 Z" fill="#f6a5c0" opacity=".92"/>' +
    '<g transform="translate(5 -20)"><path d="' + KK_PANT + '" fill="#2f6f7a"/><path d="M262 92 Q288 88 314 92" fill="none" stroke="#e8f7ff" stroke-width="2" stroke-dasharray="1 3" stroke-linecap="round"/>' +
    '<circle cx="288" cy="94" r="2.8" fill="#7fe0b0"/></g></g>' +
    kkSzikra(262, 40, 2.4, "#fff") + kkSzikra(322, 42, 2, "#fff")
};

/* köpeny: a Csillagköpeny formája (hát-hely), saját színnel és mintával */
var KK_KF = "M100 121 C112 110 140 103.5 172 103.5 C196 103.5 214 106.5 231 114 L218 160 L204 202 Q194 214 182 208 Q170 220 156 212 Q142 224 128 214 Q114 224 102 214 Q90 222 80 212 C78 180 82 142 100 121 Z";
var KK_KB = "M100 121 C84 142 80 180 80 212 Q86 216 91 216 C88 184 92 146 106 124 Z";
var KK_GALLER = "M104 121 C116 112 142 107 172 107 C196 107 212 110 228 116.5";
var KK_SZEGELY = "M84 206 Q92 214 102 208 Q114 218 128 208 Q142 218 156 206 Q170 214 182 202 Q194 208 204 198";
function kkKopeny(fo, belso, szegely, redo, minta, csat) {
  return '<g stroke="#222" stroke-width="1.6" stroke-linejoin="round"><path d="' + KK_KF + '" fill="' + fo + '"/><path d="' + KK_KB + '" fill="' + belso + '"/></g>' +
    '<g fill="none" stroke="' + redo + '" stroke-width="2" stroke-linecap="round"><path d="M122 150 Q118 180 116 210 M190 150 Q188 176 184 204"/></g>' +
    minta +
    '<path d="' + KK_GALLER + '" fill="none" stroke="' + szegely + '" stroke-width="3.4" stroke-linecap="round"/>' +
    '<path d="' + KK_SZEGELY + '" fill="none" stroke="' + szegely + '" stroke-width="2.4" stroke-linecap="round"/>' +
    '<g stroke="#222" stroke-width="1.2">' + csat + '</g>';
}
EGI_RUHA["hat-hold"] = kkKopenyId("hat-hold", "#a68bd8", "#e6dbfa", "#f4ecff", "#8a70c4",
  '<circle cx="150" cy="150" r="21" fill="#f4ecff" opacity=".35"/>' +
  '<path d="M146 132 a19 19 0 1 0 13 32.5 a15 15 0 1 1 -13 -32.5 Z" fill="#fdf0d0" stroke="#222" stroke-width="1.3"/>' +
  '<path d="' + kkCs5(158, 146, 6, 2.6) + '" fill="#ffd24d" stroke="#222" stroke-width="1"/>' +
  [[112, 190], [134, 196], [156, 194], [178, 186]].map(function (p) { return '<path d="M' + p[0] + ' ' + (p[1] - 5) + ' a5 5 0 1 0 3.4 8.6 a4 4 0 1 1 -3.4 -8.6 Z" fill="#f4ecff" stroke="#6f58b0" stroke-width=".9"/>'; }).join("") +
  kkSzikra(120, 136, 3, "#fff") + kkSzikra(194, 140, 3, "#ffd24d") + kkSzikra(188, 166, 2.4, "#fff") + kkSzikra(116, 162, 2.2, "#ffd24d"),
  '<path d="M102 115 a6.5 6.5 0 1 0 4.5 11.2 a5.2 5.2 0 1 1 -4.5 -11.2 Z" fill="#fdf0d0"/><circle cx="106" cy="121" r="1.6" fill="#ffd24d" stroke="none"/>');
EGI_RUHA["hat-telihold"] = kkKopenyId("hat-telihold", "#3d4a8c", "#9fb0e8", "#e8ecf8", "#2f3a72",
  '<circle cx="152" cy="148" r="20" fill="#fff6d8" opacity=".25"/><circle cx="152" cy="148" r="15" fill="#fff2c0" stroke="#222" stroke-width="1.2"/>' +
  '<g fill="#ead79a"><circle cx="147" cy="144" r="3.4"/><circle cx="158" cy="153" r="2.4"/><circle cx="157" cy="141" r="1.6"/></g>' +
  '<g>' + [0, 0.25, 0.5, 0.75, 1].map(function (f, i) { return kkHoldfazis(110 + i * 19, 186 - i * 1.5, 5.2, f); }).join("") + '</g>' +
  kkSzikra(124, 130, 3, "#fff6d8") + kkSzikra(192, 140, 3, "#fff6d8") + kkSzikra(186, 172, 2.4, "#fff6d8"),
  '<circle cx="104" cy="121" r="6" fill="#fff2c0"/><circle cx="104" cy="121" r="2.4" fill="#c9a8e6" stroke="none"/>');
EGI_RUHA["hat-fogyatkozas"] = kkKopenyId("hat-fogyatkozas", "#2b2450", "#f0b84a", "#ffd24d", "#1d1838",
  '<path d="' + kkSugar(152, 154, 28, 17, 14) + '" fill="#ffd24d" stroke="#222" stroke-width="1"/>' +
  '<circle cx="152" cy="154" r="15" fill="#1c1838" stroke="#fff3b0" stroke-width="1.6"/>' + kkSzikra(162, 143, 5.5, "#fff") +
  '<g fill="#ffd24d"><circle cx="112" cy="140" r="1.6"/><circle cx="196" cy="136" r="1.6"/><circle cx="190" cy="182" r="1.4"/><circle cx="114" cy="190" r="1.4"/></g>',
  '<circle cx="104" cy="121" r="6" fill="#ffd24d"/><circle cx="104" cy="121" r="3" fill="#241d48" stroke="none"/>');
EGI_RUHA["hat-csillag"] = kkKopenyId("hat-csillag", "#4a63b8", "#bcd0f5", "#fff2a0", "#3a4f98",
  '<path d="M110 142 L130 132 L150 138 L168 128 L178 150 L198 146 L192 172" fill="none" stroke="#dfe8ff" stroke-width="1.3" stroke-dasharray="3 2.5"/>' +
  '<g fill="#fff2a0" stroke="#222" stroke-width="1">' +
  [[110, 142, 4.5], [130, 132, 5], [150, 138, 4], [168, 128, 5.5], [178, 150, 5], [198, 146, 4], [192, 172, 6.5]].map(function (p) { return '<path d="' + kkCs5(p[0], p[1], p[2], p[2] * 0.44) + '"/>'; }).join("") + '</g>' +
  '<path d="M112 190 L140 174" stroke="#fff2a0" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>' + kkSzikra(142, 173, 4, "#fff"),
  '<path d="' + kkCs5(104, 121, 7.5, 3.3) + '" fill="#fff2a0"/>');
EGI_RUHA["hat-mars"] = kkKopenyId("hat-mars", "#c8553a", "#f0a07a", "#f7d2a8", "#a8432c",
  '<g fill="none" stroke="#a8432c" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M98 160 Q120 152 142 160 Q164 168 186 158 Q200 152 212 156"/><path d="M92 184 Q114 176 136 184 Q158 192 180 182 Q192 177 202 180"/></g>' +
  '<g fill="#e07650" stroke="#a8432c" stroke-width="1"><circle cx="128" cy="140" r="4"/><circle cx="176" cy="172" r="3"/><circle cx="150" cy="196" r="2.6"/></g>' +
  '<g stroke="#222" stroke-width="1"><circle cx="188" cy="128" r="5" fill="#b9b2a8"/><circle cx="204" cy="140" r="3.4" fill="#cfc8be"/></g>',
  '<circle cx="104" cy="121" r="6" fill="#d9643a"/><ellipse cx="104" cy="117.5" rx="3" ry="1.4" fill="#fff" stroke="none"/>');
EGI_RUHA["hat-szaturnusz"] = kkKopenyId("hat-szaturnusz", "#e3a95a", "#f7e2b0", "#fff2c8", "#c9883e",
  '<g transform="rotate(-14 152 154)"><ellipse cx="152" cy="154" rx="32" ry="8" fill="none" stroke="#c9a86a" stroke-width="5"/>' +
  '<circle cx="152" cy="154" r="15" fill="#f2c46b" stroke="#222" stroke-width="1.2"/><path d="M139 150 L165 150 M138.5 158 L165.5 158" stroke="#d9a24a" stroke-width="2.2"/>' +
  '<path d="M120 154 A32 8 0 0 0 184 154" fill="none" stroke="#fff2c8" stroke-width="5"/></g>' +
  '<g fill="#fff2c8"><circle cx="112" cy="134" r="2"/><circle cx="198" cy="132" r="2"/><circle cx="114" cy="192" r="1.6"/><circle cx="192" cy="184" r="1.6"/></g>',
  '<circle cx="104" cy="121" r="6" fill="#f2c46b"/><ellipse cx="104" cy="121" rx="8.5" ry="2.4" fill="none" stroke="#c9883e" stroke-width="1.4"/>');
EGI_RUHA["hat-sarkifeny"] = kkKopenyId("hat-sarkifeny", "#1f3d55", "#7fe0b0", "#e8f7ff", "#16304a",
  '<g fill="none" stroke-linecap="round" opacity=".85">' +
  '<path d="M110 126 Q104 144 112 160 Q118 172 112 182" stroke="#7fe0b0" stroke-width="7"/>' +
  '<path d="M134 118 Q128 138 136 154 Q142 168 136 180" stroke="#b89cf0" stroke-width="7"/>' +
  '<path d="M158 116 Q152 136 160 152 Q166 166 160 178" stroke="#7fe0b0" stroke-width="7"/>' +
  '<path d="M182 118 Q176 136 184 150 Q190 162 184 172" stroke="#f6a5c0" stroke-width="7"/></g>' +
  '<path d="M90 198 Q110 184 130 196 Q150 184 172 196 Q188 186 204 194 L202 204 L88 210 Z" fill="#f4fbff" stroke="#222" stroke-width="1.2"/>' +
  kkSzikra(122, 186, 2.4, "#fff") + kkSzikra(198, 132, 2.8, "#fff"),
  '<circle cx="104" cy="121" r="6" fill="#7fe0b0"/><circle cx="104" cy="121" r="2.6" fill="#f6a5c0" stroke="none"/>');
/* ── a köpenyek részei (a szemből/hátulról nézethez; a KK_KOPENY a fájl elején) ── */
function kkKopenyId(id, fo, belso, szegely, redo, minta, csat) {
  KK_KOPENY[id] = { fo: fo, belso: belso, szegely: szegely, redo: redo, minta: minta };
  return kkKopeny(fo, belso, szegely, redo, minta, csat);
}

/* ── a tételek: a RUHAK fej/hat sorának végére (a régi „alap/különleges/ritka” hármas után; a talált tárgyak közé nem esnek) ── */
var EGI_SZETT = [   /* [id, név, korona-ár, köpeny-ár] — a Hold-korona a régi fej-r (ára marad) */
  ["hold", "Hold", 140, 200], ["telihold", "Telihold", 150, 210], ["fogyatkozas", "Napfogyatkozás", 200, 260], ["csillag", "Csillag", 150, 210],
  ["mars", "Mars", 170, 230], ["szaturnusz", "Szaturnusz", 170, 230], ["sarkifeny", "Sarki fény", 200, 260]
];
function egiKoronaId(k) { return k === "hold" ? "fej-r" : "fej-" + k; }
var EGI_PAR = {};   /* korona-id → köpeny-id (szett) */
EGI_SZETT.forEach(function (z) {
  var kid = egiKoronaId(z[0]);
  EGI_PAR[kid] = "hat-" + z[0];
  if (z[0] !== "hold") RUHAK.fej.push({ id: kid, nev: z[1] + "-korona", ar: z[2], nincsDrop: true });
  RUHAK.hat.push({ id: "hat-" + z[0], nev: z[1] + "-köpeny", ar: z[3], nincsDrop: true });
});
(function () {
  var T = {
    "fej-r": "Holdsarló-korona, az öblében csillag.", "fej-telihold": "Ezüst pánt, közepén ragyogó telihold.", "fej-fogyatkozas": "Sötét korong arany napkoronával.",
    "fej-csillag": "Ötágú arany csillagkorona.", "fej-mars": "Rozsdavörös bolygó két kis holddal.", "fej-szaturnusz": "Gyűrűs, aranysárga bolygó.",
    "fej-sarkifeny": "Lobogó, színes fény-függönyök.", "hat-hold": "Halványlila köpeny holdsarlókkal.", "hat-telihold": "Éjkék köpeny a hold fázisaival.",
    "hat-fogyatkozas": "Éjfekete köpeny arany sugárkoszorúval.", "hat-csillag": "Világoskék köpeny csillagképpel.", "hat-mars": "Vörös dűnék, kráterek, két hold.",
    "hat-szaturnusz": "Homokarany köpeny gyűrűs bolygóval.", "hat-sarkifeny": "Éjkék köpeny hullámzó fényekkel."
  };
  for (var k in T) BOLT_TIPP[k] = T[k];
})();

/* ── SZEMBŐL ÉS HÁTULRÓL (a NEZET_DISZ rétegeibe: a korona a „veg”, a köpeny a „test” rétegbe) ──
   A korona oldalnézeti rajzából a pántot és a díszt külön kivesszük: szemből a pánt a fej tetején, előtte a dísz;
   hátulról csak a pánt látszik. A köpeny szemből két lelógó szárny (mint a Csillagköpeny), hátulról a hát, rajta a minta. */
(function () {
  var TUKOR = "matrix(-1 0 0 1 380 0)";
  function ketoldal(bal) { return bal + '<g transform="' + TUKOR + '">' + bal + '</g>'; }
  function resz(s, ele, veg) { var a = s.indexOf(ele); if (a < 0) return ""; a += ele.length; var b = s.indexOf(veg, a); return b < 0 ? "" : s.slice(a, b); }
  var PANT_E = 'transform="translate(190 68) scale(1.1) translate(-288 -93)"', DISZ_E = 'transform="translate(190 50) scale(.9) translate(-288 -73)"';
  var OLDAL_HOSSZU = "M146 122 C120 124 100 142 96 172 L92 216 Q100 222 108 216 Q118 222 128 214 L134 200 C126 172 130 144 152 128 Z";
  var BELSO = "M146 122 C120 124 100 142 96 172 L92 216 Q96 219 100 219 C100 186 108 150 138 127 Z";
  var HAT_HOSSZU = "M116 150 C120 130 150 121 190 121 C230 121 260 130 264 150 L272 222 Q260 232 248 224 Q236 234 222 226 Q206 236 190 228 Q174 236 158 226 Q144 234 132 224 Q120 232 108 222 Z";
  EGI_SZETT.forEach(function (z) {
    var kid = egiKoronaId(z[0]), side = EGI_RUHA[kid], elol, hatul;
    if (z[0] === "sarkifeny") {   /* a fény-függönyök a szarv két oldalán: szemből mindkét oldalon */
      var fugg = resz(side, '<g stroke="#222" stroke-width="1.3" stroke-linejoin="round">', '<g transform="translate(5 -20)">');
      var pant = resz(side, '<g transform="translate(5 -20)">', '</g></g>');
      elol = '<g stroke="#222" stroke-width="1.3" stroke-linejoin="round"><g ' + PANT_E + '>' + pant + '</g>' +
        ketoldal('<g transform="translate(140 18) scale(.8) translate(-266 -44)">' + fugg + '</g>') + '</g>';
      hatul = '<g stroke="#222" stroke-width="1.3" stroke-linejoin="round"><g ' + PANT_E + '>' + pant + '</g>' +
        ketoldal('<g transform="translate(140 18) scale(.8) translate(-266 -44)">' + fugg + '</g>') + '</g>';
    } else {
      var p = resz(side, '<g transform="translate(5 -20)">', '</g><g transform="translate(23 -17)">');
      var a = side.indexOf('<g transform="translate(23 -17)">') + 33, b = side.lastIndexOf('</g></g>');
      var d = a > 32 && b > a ? side.slice(a, b) : "";
      elol = '<g stroke="#222" stroke-width="1.3" stroke-linejoin="round"><g ' + PANT_E + '>' + p + '</g><g ' + DISZ_E + '>' + d + '</g></g>';
      hatul = '<g stroke="#222" stroke-width="1.3" stroke-linejoin="round"><g ' + PANT_E + '>' + p + '</g></g>';
    }
    NEZET_DISZ.elol[kid] = { veg: elol };
    NEZET_DISZ.hatul[kid] = { veg: hatul };
    var k = KK_KOPENY["hat-" + z[0]]; if (!k) return;
    NEZET_DISZ.elol["hat-" + z[0]] = { test: ketoldal('<g stroke="#222" stroke-width="1.6" stroke-linejoin="round"><path d="' + OLDAL_HOSSZU + '" fill="' + k.fo + '"/>' +
        '<path d="' + BELSO + '" fill="' + k.belso + '"/></g>' +
        '<path d="M94 212 Q100 220 108 214 Q118 220 128 212" fill="none" stroke="' + k.szegely + '" stroke-width="2.4" stroke-linecap="round"/>' +
        kkSzikra(114, 166, 4, k.szegely) + kkSzikra(108, 192, 2.6, "#fff")) };
    NEZET_DISZ.hatul["hat-" + z[0]] = { test: '<g stroke="#222" stroke-width="1.6" stroke-linejoin="round"><path d="' + HAT_HOSSZU + '" fill="' + k.fo + '"/></g>' +
        '<g fill="none" stroke="' + k.redo + '" stroke-width="2" stroke-linecap="round"><path d="M134 160 Q130 190 128 218 M246 160 Q250 190 252 218"/></g>' +
        '<defs><clipPath id="kk-hat-' + z[0] + '"><path d="' + HAT_HOSSZU + '"/></clipPath></defs>' +
        '<g clip-path="url(#kk-hat-' + z[0] + ')"><g transform="translate(38 21)">' + k.minta + '</g></g>' +
        '<path d="M120 146 C126 132 152 125 190 125 C228 125 254 132 260 146" fill="none" stroke="' + k.szegely + '" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M110 218 Q120 228 132 220 Q144 230 158 222 Q174 232 190 224 Q206 232 222 222 Q236 230 248 220 Q260 228 270 218" fill="none" stroke="' + k.szegely + '" stroke-width="2.4" stroke-linecap="round"/>' };
  });
})();

/* ── a polcon (odú-szekrény bélyegképe): a korona a fej-tartón, a köpeny a rúdon — mint a régiek (POLC_POZ, kert.js) ── */
(function () {
  var TARTO = '<path d="M84 172 Q74 172 74 148 Q74 106 105 96 Q136 106 136 148 Q136 172 126 172 Z" fill="#d7c4ee" stroke="#222" stroke-width="1.3"/>';
  var RUD = '<rect x="14" y="30" width="182" height="8" rx="4" fill="#d9b48a" stroke="#222" stroke-width="1.4"/><circle cx="18" cy="34" r="6" fill="#c9a07a" stroke="#222" stroke-width="1.2"/><circle cx="192" cy="34" r="6" fill="#c9a07a" stroke="#222" stroke-width="1.2"/>';
  EGI_SZETT.forEach(function (z) {
    var kid = egiKoronaId(z[0]);
    POLC_POZ[kid] = TARTO + '<g transform="translate(105 86) scale(1.2) translate(-296 -62)">' + EGI_RUHA[kid] + '</g>';
    POLC_POZ["hat-" + z[0]] = RUD + '<g transform="translate(105 36) scale(1.2) translate(-155 -103)">' + EGI_RUHA["hat-" + z[0]] + '</g>';
  });
})();

/* ── SZETT-CSILLOGÁS: korona + a hozzá illő köpeny → a korona dísze lassan csillog (a fej keretében, oldalnézet) ── */
function egiSzett(oltozet) { return !!(oltozet && oltozet.fej && EGI_PAR[oltozet.fej] && oltozet.hat === EGI_PAR[oltozet.fej]); }
function egiSzettCsillog(oltozet) {
  if (!egiSzett(oltozet)) return "";
  return '<g class="uni-szett" pointer-events="none">' +
    '<circle cx="311" cy="56" r="15" fill="#fff6c8" opacity="0"><animate attributeName="opacity" values="0;.55;0" dur="2.6s" repeatCount="indefinite"/></circle>' +
    '<g opacity="0">' + kkSzikra(322, 44, 6, "#ffffff") + '<animate attributeName="opacity" values="0;1;0" dur="2.6s" begin=".5s" repeatCount="indefinite"/></g>' +
    '<g opacity="0">' + kkSzikra(300, 48, 3.6, "#ffd24d") + '<animate attributeName="opacity" values="0;1;0" dur="2.6s" begin="1.4s" repeatCount="indefinite"/></g></g>';
}
