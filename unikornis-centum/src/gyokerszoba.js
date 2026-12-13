/* ============ 6h3b) 🌳 ÉGIG ÉRŐ LÉTRA — GYÖKÉRSZOBA (az Égig érő létra belseje, 12-13, A: ráközelítés a matekra) ============
   Rajzterv: Matekos\allomasok-kanyargo-utca-egig-ero-letra-gyokerszoba-rajzterv.html (✅ mind az 5 pont A, 12-13).
   Világos, nappali gyökérszoba az óriásfa tövében: gyökér-falak és -mennyezet, lelógó gyökérszálak szentjános-fénnyel, kerek ablak
   (kint napos rét), tetőablak fénycsíkkal (a közös jel), levél-függőágy, gomba-lámpa, mohás kő. Középen a gyökér-asztalon a KIS ÉGIG
   ÉRŐ FA (a főszereplő): kezdéskor suhanc (törzs, odú, kis levélcsokor). A MATEK az odúban él: a kép ráközelít az odúra, ott a
   mostani inda-létra kép (letra.js, kicsit világosabban). A VÁZ a babház-szobáé (babhaz.js, BH_HAZ.egigfa): teljes képernyős réteg,
   bhMozgat/bhGeo ráközelítés, állomás végén kihúzódik → „Tedd a helyére!” (bhHelyre) → vissza; a pálya végén „Kész a …!” → lefekvés
   a levél-függőágyba (bhLefekszik). MARADANDÓ: végigjátszásonként egy ág-emelet (8, alulról fölfelé; egy emelet = egy tízes fok),
   emeletenként 5 darab (állomásonként egy). 8 után: „Kinyílt a Felhőpadlás!” → ugyanez a szoba éjjel, ezüst-kék, a függőágy, a
   gomba-lámpa és a kerek ablak máshol; ott (még) nem épül semmi (a felhő-léghajó rajza a fa élő próbája után). */

var EG_SZ = {
  nap: { fal: "#f0dcbc", fal2: "#e6cba3", gyok: "#c99a6a", gyokS: "#9a6b45", padlo: "#d9b98c", moha: "#a9cf8a", asztal: "#c08a5c", asztalS: "#a8744a",
         torzs: "#b5845a", kereg: "#8a5f3e", ureg: "#5a3d2c", level: "#8fcf7a", levelS: "#5ea052", virag: "#f5a3c7", gomba: "#e98a8a", feny: "#ffe08a",
         kont: "#4a3d63", ajto: "#8a5a3a", fem: "#c9953a", kotel: "#c9a57a", deszka: "#d9ae7a", feszek: "#a87a4e", tojas: "#cfeefa", keret: "#fffaf2",
         odu: "#efd3a6", eg: "#cfe8ff", domb: "#9fd47f", felho: "#ffffff", zaszlo: "#f5a3c7" },
  ej:  { fal: "#c9cdea", fal2: "#b9bfe2", gyok: "#8f97c4", gyokS: "#6a72a3", padlo: "#a9afd6", moha: "#8fb8b0", asztal: "#8f8fbf", asztalS: "#7676a8",
         torzs: "#9a8cbf", kereg: "#6a5f99", ureg: "#3a3566", level: "#8fd0c0", levelS: "#5e9a92", virag: "#f0c8f0", gomba: "#b99ae0", feny: "#fff3c4",
         kont: "#26305e", ajto: "#5a5a9e", fem: "#dfe6f5", kotel: "#b7c3e6", deszka: "#c3c9ea", feszek: "#8a86b8", tojas: "#ffffff", keret: "#eef2ff",
         odu: "#d8d4f0", eg: "#26305e", domb: "#4f6a8e", felho: "#e8ecff", zaszlo: "#fff3c4" } };
/* „Kész …!” — a 8 emelet neve, sorban */
var EG_NEV = ["a gyökérkapu", "a gomba-lépcső", "a fészek", "a függőhíd", "az odú-szobácska", "a lámpás-füzér", "a virágzó korona", "az égig érő fa"];
/* a szoba két elrendezése: laptop (800 × 430) és 📱 telefon, álló (400 × 820).
   fa: [x, y, nagyság] — a fa rajza a rajzterv koordinátáiban (talp: 400, 360), a képen x + nagyság · rajz-x · asztal: a lap közepe [x, y, nagyság] ·
   agy: a függőágy levele [x, y, nagyság, a gyökér-oszlopok magassága a levél fölött] · ej: a Felhőpadlás áthelyezett holmijai */
var EG_ELR = {
  teljes: { w: 800, h: 430, padlo: 384, fa: [0, 0, 1], asztal: [400, 362, 1], ablak: [120, 190, 48], teto: [400, 30], agy: [693, 300, 1, 260], lampa: [200, 386], ko: [267, 390],
            uni: [560, 414, .3], fekszik: [690, 306],
            gyoker: [[70, 40, 62, 120], [150, 42, 170, 108], [250, 40, 236, 96], [560, 42, 574, 104], [690, 40, 676, 118], [540, 46, 520, 80]],
            moha: [[160, 404, 60], [560, 414, 80], [320, 420, 50]],
            mennyezet: 'M0 0H800V34Q740 58 680 36Q620 18 560 42Q500 60 444 30H356Q300 60 240 40Q180 20 120 44Q60 60 0 36Z',
            oldal: ['M0 30Q40 120 22 230Q8 330 46 430H0Z', 'M800 30Q760 120 780 230Q794 330 756 430H800Z'],
            csik: 'M60 430Q120 260 80 120M740 430Q690 260 720 110M160 0Q190 90 150 180M640 0Q610 90 650 170',
            ej: { agy: [223, 300, 1, 260], lampa: [640, 386], ablak: [690, 186, 48], fekszik: [220, 306] } },
  keskeny: { w: 400, h: 820, padlo: 648, fa: [-440, 24, 1.6], asztal: [200, 602, 1.2], ablak: [62, 150, 34], teto: [200, 40], agy: [270, 762, .8, 80], lampa: [36, 656], ko: [136, 662],
             uni: [126, 806, .3], fekszik: [268, 768],
             gyoker: [[20, 40, 14, 90], [100, 42, 112, 100], [300, 42, 288, 94], [380, 40, 388, 84]],
             moha: [[90, 694, 46], [300, 706, 56]],
             mennyezet: 'M0 0H400V34Q370 58 340 36Q300 18 262 40Q240 52 222 30H178Q160 52 138 40Q100 18 60 44Q30 60 0 36Z',
             oldal: ['M0 30Q30 240 16 430Q6 640 30 820H0Z', 'M400 30Q370 240 384 430Q394 640 370 820H400Z'],
             csik: 'M40 820Q66 520 44 240M360 820Q336 520 356 230',
             ej: { agy: [130, 762, .8, 80], lampa: [366, 656], ablak: [50, 470, 28], uni: [296, 806, .3], fekszik: [128, 768] } } };   /* 📱 az ablak a bal falon: fent a léghajó (12-13) */
function egElr(L) { var b = EG_ELR[L && L.bhKesk ? "keskeny" : "teljes"]; return rlLakott() >= 8 ? Object.assign({}, b, b.ej) : b; }
/* „Tedd a helyére!”: hol lebeg az új darab [x, y, legnagyobb méret] — a fa mellett, szabad helyen */
var EG_LEBEG = { teljes: [250, 232, 110], keskeny: [335, 150, 80] };
var EG_CSS = '<style>.eg-leng{animation:egLeng 2.6s infinite ease-in-out;transform-box:fill-box;transform-origin:50% 0}@keyframes egLeng{50%{transform:rotate(9deg)}}' +
  '@media (prefers-reduced-motion:reduce){.eg-leng{animation:none}}</style>';

/* ── rajz-segédek (a rajzterv saját rajza) ── */
function egQp(a, b, c, t) { var u = 1 - t; return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]]; }
function egAg(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c.kereg + '" stroke-width="' + (w || 6) + '" stroke-linecap="round"/>'; }
function egGomba(x, y, c) { return '<rect x="' + (x - 3) + '" y="' + y + '" width="6" height="7" rx="2" fill="#f5ead8" stroke="' + c.kont + '" stroke-width="1"/>' +
  '<path d="M' + (x - 11) + ' ' + y + 'Q' + x + ' ' + (y - 12) + ' ' + (x + 11) + ' ' + y + 'Z" fill="' + c.gomba + '" stroke="' + c.kont + '" stroke-width="1.3"/>'; }
function egLampas(x, y, c) { return '<line x1="' + pcF(x) + '" y1="' + pcF(y - 6) + '" x2="' + pcF(x) + '" y2="' + pcF(y - 2) + '" stroke="' + c.kont + '"/>' +
  '<circle cx="' + pcF(x) + '" cy="' + pcF(y + 3) + '" r="9" fill="url(#bh-feny)" class="ta-ragyog"/><rect x="' + pcF(x - 3.5) + '" y="' + pcF(y - 2) + '" width="7" height="9" rx="2.5" fill="' + c.feny + '" stroke="' + c.kont + '" stroke-width="1"/>'; }
function egLomb(x, y, rx, ry, c) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + c.level + '" stroke="' + c.levelS + '" stroke-width="2"/>' +
  '<ellipse cx="' + pcF(x - rx * .3) + '" cy="' + pcF(y - ry * .35) + '" rx="' + pcF(rx * .35) + '" ry="' + pcF(ry * .3) + '" fill="#fff" opacity=".22"/>'; }

/* ── a 8 ág-emelet, mindegyik 5 darab (állomásonként egy). A rajzterv koordinátáiban (a fa talpa: 400, 360) ── */
var EG_EM = [
  function (c) { return [ /* 1 gyökérkapu: gyökér-ív · kerek ajtó · küszöbkő · lámpás-kampó · lámpás */
    '<path d="M381 358Q379 330 400 327Q421 330 419 358" fill="none" stroke="' + c.kereg + '" stroke-width="5"/>',
    '<path d="M388 358V344Q400 331 412 344V358Z" fill="' + c.ajto + '" stroke="' + c.kont + '" stroke-width="1.5"/><circle cx="408" cy="350" r="1.6" fill="' + c.fem + '"/>',
    '<ellipse cx="400" cy="360" rx="17" ry="4" fill="#d6cfc2" stroke="' + c.kont + '" stroke-width="1"/>',
    '<path d="M417 334q11 -3 12 6" fill="none" stroke="' + c.fem + '" stroke-width="2"/>',
    egLampas(429, 344, c) ]; },
  function (c) { return [ /* 2 gomba-lépcső: alsó 2 · középső 2 · felső 2 · inda-korlát · pöttyök */
    egGomba(374, 334, c) + egGomba(366, 320, c), egGomba(374, 306, c) + egGomba(366, 292, c), egGomba(374, 278, c) + egGomba(366, 264, c),
    '<path d="M360 336Q352 300 360 262" fill="none" stroke="' + c.levelS + '" stroke-width="2.5"/><path d="M356 318l-5 -3M355 296l-5 -2M357 276l-5 -3" stroke="' + c.levelS + '" stroke-width="2"/>',
    [[374, 334], [366, 320], [374, 306], [366, 292], [374, 278], [366, 264]].map(function (p) { return '<circle cx="' + (p[0] - 3) + '" cy="' + (p[1] - 5) + '" r="1.8" fill="' + c.feny + '" class="ta-ragyog"/><circle cx="' + (p[0] + 4) + '" cy="' + (p[1] - 4) + '" r="1.5" fill="' + c.feny + '" class="ta-ragyog"/>'; }).join('') ]; },
  function (c) { return [ /* 3 fészek: ág · fészek-alj · 3 tojás · fészek-perem · fény */
    egAg('M416 262Q444 256 474 246', c),
    '<ellipse cx="476" cy="241" rx="17" ry="7" fill="' + c.feszek + '" stroke="' + c.kont + '" stroke-width="1.3"/>',
    '<ellipse cx="468" cy="234" rx="5" ry="6.5" fill="' + c.tojas + '" stroke="' + c.kont + '"/><ellipse cx="477" cy="232" rx="5" ry="6.5" fill="' + c.tojas + '" stroke="' + c.kont + '"/><ellipse cx="486" cy="234" rx="5" ry="6.5" fill="' + c.tojas + '" stroke="' + c.kont + '"/>',
    '<path d="M459 238Q476 246 493 238" fill="none" stroke="' + c.kereg + '" stroke-width="4"/><path d="M462 240l-6 -4M490 240l6 -4M470 243l-3 5" stroke="' + c.kereg + '" stroke-width="1.5"/>',
    '<circle cx="477" cy="232" r="15" fill="url(#bh-feny)" class="ta-ragyog"/>' ]; },
  function (c) { var a = [338, 212], b = [402, 232], e = [464, 206], a2 = [338, 220], b2 = [402, 240], e2 = [464, 214], d = '', z = '', i, p, q;
    for (i = 1; i < 8; i++) { p = egQp(a, b, e, i / 8); q = egQp(a2, b2, e2, i / 8); d += '<line x1="' + pcF(p[0]) + '" y1="' + pcF(p[1]) + '" x2="' + pcF(q[0]) + '" y2="' + pcF(q[1]) + '" stroke="' + c.deszka + '" stroke-width="5"/>'; }
    for (i = 1; i < 7; i++) { p = egQp(a, b, e, i / 7); z += '<path class="eg-leng" d="M' + pcF(p[0]) + ' ' + pcF(p[1]) + 'l-4 9l8 0Z" fill="' + (i % 2 ? c.level : c.virag) + '" stroke="' + c.kont + '" stroke-width=".8"/>'; }
    return [ /* 4 függőhíd: bal ág · jobb ág · két kötél · deszkák · levél-zászlócskák */
      egAg('M386 228Q360 222 334 214', c), egAg('M414 228Q440 222 468 208', c),
      '<path d="M338 212Q402 232 464 206M338 220Q402 240 464 214" fill="none" stroke="' + c.kotel + '" stroke-width="2"/>',
      d, z ]; },
  function (c) { return [ /* 5 odú-szobácska: ág · gömbfal · kerek ablak · gombatető · ablakfény */
    egAg('M389 198Q364 190 340 186', c),
    '<circle cx="328" cy="180" r="16" fill="' + c.odu + '" stroke="' + c.kont + '" stroke-width="1.6"/>',
    '<circle cx="328" cy="182" r="6.5" fill="' + c.keret + '" stroke="' + c.kont + '" stroke-width="1.4"/>',
    '<path d="M308 172Q328 146 348 172Z" fill="' + c.gomba + '" stroke="' + c.kont + '" stroke-width="1.4"/><circle cx="322" cy="162" r="2.2" fill="#fff"/><circle cx="334" cy="164" r="1.8" fill="#fff"/>',
    '<circle cx="328" cy="182" r="5" fill="' + c.feny + '" class="ta-ragyog"/><circle cx="328" cy="182" r="13" fill="url(#bh-feny)" class="ta-ragyog"/>' ]; },
  function (c) { var a = [346, 168], b = [404, 192], e = [466, 168], l1 = '', l2 = '', i, p;
    for (i = 0; i < 3; i++) { p = egQp(a, b, e, .15 + i * .13); l1 += egLampas(p[0], p[1] + 6, c); p = egQp(a, b, e, .6 + i * .13); l2 += egLampas(p[0], p[1] + 6, c); }
    return [ /* 6 lámpás-füzér + szélcsengő: ág · zsinór · 3 lámpás · 3 lámpás · szélcsengő */
      egAg('M411 190Q440 182 470 168', c),
      '<path d="M346 168Q404 192 466 168" fill="none" stroke="' + c.kont + '" stroke-width="1.2"/>', l1, l2,
      '<g class="eg-leng"><line x1="470" y1="168" x2="470" y2="180" stroke="' + c.kont + '"/><rect x="460" y="180" width="20" height="3" rx="1.5" fill="' + c.fem + '"/>' +
        '<rect x="461" y="184" width="3" height="13" rx="1.5" fill="' + c.fem + '"/><rect x="468.5" y="184" width="3" height="17" rx="1.5" fill="' + c.fem + '"/><rect x="476" y="184" width="3" height="11" rx="1.5" fill="' + c.fem + '"/></g>' +
        '<g class="ta-ragyog">' + zgCsillag(488, 196, 5, c.fem) + '</g>' ]; },
  function (c) { var v = '', s = '', P0 = [[332, 114], [352, 128], [372, 108], [388, 90], [408, 80], [424, 96], [440, 116], [462, 106], [470, 128], [396, 112], [344, 104], [418, 124]];
    P0.forEach(function (p) { v += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="' + c.virag + '" stroke="#fff" stroke-width="1.2"/>'; });
    [[340, 152], [452, 150], [372, 160], [430, 144]].forEach(function (p, i) { s += '<ellipse class="ta-ragyog" style="animation-delay:-' + (i * .5) + 's" cx="' + p[0] + '" cy="' + p[1] + '" rx="3" ry="1.8" fill="' + c.virag + '" transform="rotate(' + (i * 40) + ' ' + p[0] + ' ' + p[1] + ')"/>'; });
    return [ /* 7 virágzó korona: bal lomb · jobb lomb · felső lomb · virágok · hulló szirmok */
      egLomb(356, 120, 46, 22, c), egLomb(446, 118, 46, 22, c), egLomb(400, 100, 54, 28, c), v, s ]; },
  function (c) { return [ /* 8 felhőkastély: felhőpárna · fal · két torony · zászlók · kapufény */
    '<path d="M344 76Q348 62 366 66Q376 54 394 60Q410 50 426 60Q446 56 452 70Q462 74 456 82Q400 90 346 84Q338 80 344 76Z" fill="' + c.felho + '" stroke="#b9c6e6" stroke-width="1.5"/>',
    '<path d="M378 66V52H422V66" fill="#f3f0ff" stroke="' + c.kont + '" stroke-width="1.4"/><path d="M378 52v-4h6v4h6v-4h6v4h6v-4h6v4h6v-4h6v4" fill="none" stroke="' + c.kont + '" stroke-width="1.2"/>',
    '<rect x="370" y="40" width="12" height="26" fill="#f3f0ff" stroke="' + c.kont + '" stroke-width="1.4"/><path d="M367 41L376 28L385 41Z" fill="#c9b8f0" stroke="' + c.kont + '" stroke-width="1.2"/>' +
      '<rect x="418" y="40" width="12" height="26" fill="#f3f0ff" stroke="' + c.kont + '" stroke-width="1.4"/><path d="M415 41L424 28L433 41Z" fill="#c9b8f0" stroke="' + c.kont + '" stroke-width="1.2"/>',
    '<path d="M376 28V18l8 3l-8 3" fill="' + c.zaszlo + '" stroke="' + c.kont + '" stroke-width="1"/><path d="M424 28V18l8 3l-8 3" fill="' + c.zaszlo + '" stroke="' + c.kont + '" stroke-width="1"/>',
    '<path d="M393 66V58Q400 51 407 58V66Z" fill="' + c.feny + '" class="ta-ragyog"/><circle cx="400" cy="60" r="16" fill="url(#bh-feny)" class="ta-ragyog"/>' ]; } ];

/* a kis fa: n kész emelet + a soros emeletből d darab; uj: a legutóbbi darab lüktet; hely: a legutóbbi darab még NINCS a helyén,
   csak a halvány helye látszik („Tedd a helyére!”). Az emeletek nem takarják ki az odút (a matek helye mindig szabad). */
function egFa(c, n, d, uj, hely) {
  var s = '<path d="M338 358Q378 342 382 300L392 140H408L418 300Q422 342 462 358Z" fill="' + c.torzs + '" stroke="' + c.kont + '" stroke-width="1.6"/>';
  s += '<path d="M392 330Q396 300 394 270M406 250Q404 210 402 180M397 230Q400 200 398 160" stroke="' + c.kereg + '" stroke-width="1.3" fill="none" opacity=".6"/>';
  s += '<path d="M338 358Q330 352 322 360M462 358Q472 352 480 360" stroke="' + c.kereg + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
  /* az odú: itt él a matek (ide közelít a kép) */
  s += '<ellipse cx="400" cy="292" rx="12" ry="30" fill="' + c.ureg + '" stroke="' + c.kereg + '" stroke-width="3"/>';
  s += '<path d="M396 316V268M404 316V268M396 306h8M396 294h8M396 282h8M396 272h8" stroke="#9fd47f" stroke-width="1.2" opacity=".8"/>';
  s += '<ellipse cx="400" cy="292" rx="10" ry="27" fill="' + c.feny + '" opacity=".22" class="ta-ragyog"/>';
  if (n < 6 || (n === 6 && d < 3)) s += '<ellipse cx="392" cy="140" rx="10" ry="6" fill="' + c.level + '" stroke="' + c.levelS + '"/><ellipse cx="408" cy="138" rx="10" ry="6" fill="' + c.level + '" stroke="' + c.levelS + '"/><ellipse cx="400" cy="131" rx="9" ry="6" fill="' + c.level + '" stroke="' + c.levelS + '"/>';   /* suhanc: kis levélcsokor, amíg nincs korona */
  for (var r = 0; r < 8; r++) {
    var db = r < n ? 5 : (r === n ? d : 0); if (!db) break;
    var R = EG_EM[r](c);
    for (var k = 0; k < db; k++) {
      var t = R[k];
      if (hely && r === n && k === d - 1) t = '<g class="bh-hely" opacity=".25">' + t + '</g>';
      else if (uj && r === n && k === d - 1) t = '<g class="bh-uj">' + t + '</g>';
      s += t;
    }
  }
  return s;
}

/* ── a szoba holmijai (a rajzterv rajza, a saját helyükre téve) ── */
function egAsztal(A, c) {
  return '<g transform="translate(' + A[0] + ' ' + A[1] + ') scale(' + A[2] + ') translate(-400 -362)">' +
    '<path d="M300 398Q330 382 334 366M500 398Q470 382 466 366M358 400Q372 382 370 368M442 400Q428 382 430 368" stroke="' + c.gyokS + '" stroke-width="8" fill="none" stroke-linecap="round"/>' +
    '<path d="M282 362Q282 378 400 380Q518 378 518 362Z" fill="' + c.asztalS + '" stroke="' + c.kont + '" stroke-width="1.4"/>' +
    '<ellipse cx="400" cy="362" rx="118" ry="11" fill="' + c.asztal + '" stroke="' + c.kont + '" stroke-width="1.4"/><ellipse cx="400" cy="362" rx="80" ry="6" fill="none" stroke="' + c.asztalS + '" stroke-width="1.2"/><ellipse cx="400" cy="362" rx="42" ry="3" fill="none" stroke="' + c.asztalS + '" stroke-width="1"/></g>';
}
function egAgy(G, c) {   /* levél-függőágy két gyökér-oszlop között, mohapárnával (a párna a jobb végén: ide kerül a feje) */
  var f = 300 - G[3];
  return '<g transform="translate(' + G[0] + ' ' + G[1] + ') scale(' + G[2] + ') translate(-693 -300)">' +
    '<path d="M614 ' + f + 'Q600 ' + pcF((f + 388) / 2) + ' 616 388M772 ' + f + 'Q786 ' + pcF((f + 388) / 2) + ' 770 388" stroke="' + c.gyokS + '" stroke-width="13" fill="none" stroke-linecap="round"/>' +
    '<path d="M616 250L630 290M770 250L756 290" stroke="' + c.kotel + '" stroke-width="2"/>' +
    '<path d="M626 288Q693 348 760 288Q693 326 626 288Z" fill="' + c.level + '" stroke="' + c.levelS + '" stroke-width="2"/><path d="M630 290Q693 330 756 290" stroke="' + c.levelS + '" stroke-width="1.5" fill="none"/>' +
    '<ellipse cx="736" cy="298" rx="14" ry="6" fill="' + c.moha + '" stroke="' + c.levelS + '"/></g>';
}
function egAblak(A, c, ej) {   /* kerek ablak: kint a rét (éjjel holdfény, csillagok) */
  var s = '<g transform="translate(' + A[0] + ' ' + A[1] + ') scale(' + pcF(A[2] / 48) + ') translate(-120 -190)"><circle cx="120" cy="190" r="48" fill="' + c.eg + '"/>';
  s += '<path d="M74 204Q120 182 166 204A48 48 0 0 1 74 204Z" fill="' + c.domb + '"/>';
  s += ej ? '<circle cx="146" cy="164" r="7" fill="#fff3c4"/><circle cx="100" cy="160" r="1.3" fill="#fff"/><circle cx="124" cy="150" r="1.2" fill="#fff"/>'
          : '<ellipse cx="104" cy="166" rx="16" ry="6" fill="#fff" opacity=".9"/><circle cx="148" cy="164" r="8" fill="#ffe9a0"/>';
  return s + '<path d="M120 142V238M72 190H168" stroke="' + c.gyokS + '" stroke-width="3"/><circle cx="120" cy="190" r="48" fill="none" stroke="' + c.gyokS + '" stroke-width="9"/></g>';
}
function egLampa(x, y, c) {   /* gomba-lámpa a padlón (y: a talpa) */
  return '<rect x="' + (x - 4) + '" y="' + (y - 20) + '" width="8" height="20" rx="3" fill="#f5ead8" stroke="' + c.kont + '"/><circle cx="' + x + '" cy="' + (y - 24) + '" r="26" fill="url(#bh-feny)" class="ta-ragyog"/>' +
    '<path d="M' + (x - 18) + ' ' + (y - 18) + 'Q' + x + ' ' + (y - 44) + ' ' + (x + 18) + ' ' + (y - 18) + 'Z" fill="' + c.gomba + '" stroke="' + c.kont + '" stroke-width="1.4"/><circle cx="' + (x - 6) + '" cy="' + (y - 28) + '" r="2.5" fill="' + c.feny + '"/><circle cx="' + (x + 7) + '" cy="' + (y - 26) + '" r="2" fill="' + c.feny + '"/>';
}
function egKo(x, y, c) {   /* mohás kő */
  return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-23 0Q-21 -20 -1 -22Q21 -22 23 0Z" fill="#c8c0b4" stroke="' + c.kont + '" stroke-width="1.2"/><path d="M-19 -12Q-5 -24 19 -14" stroke="' + c.moha + '" stroke-width="5" fill="none" stroke-linecap="round"/></g>';
}

/* ── a szoba (L: a kép, a JL) ── */
function egDarabSzam(L) { return Math.min(5, Math.max(0, J.allomasIdx - 1) + (L.rlInda && L.bhUj ? 1 : 0)); }   /* az új darab csak kihúzódva jelenik meg */
function egSzoba(L) {
  var E = egElr(L), lak = rlLakott(), ej = lak >= 8, c = ej ? EG_SZ.ej : EG_SZ.nap, W = E.w, H = E.h, s = TA_DEFS + TA_CSS + BH_CSS + EG_CSS;
  var n = Math.min(8, lak), d = ej ? 0 : (L.bhVege ? 5 : egDarabSzam(L)), hely = !!L.bhHelyre && !ej && d > 0, nyit = ej || !!L.bhNyit;
  /* 🎈 a második 8 (9–16.): a felhő-léghajó a Felhőpadláson (masodik8.js) */
  var m = Math.min(8, Math.max(0, lak - 8)), d2 = !ej || lak >= 16 ? 0 : (L.bhVege ? 5 : egDarabSzam(L)), hely2 = !!L.bhHelyre && ej && lak < 16 && d2 > 0;
  var T = E.teto, A = E.asztal, F = E.fa;
  /* fal (a képen túl is: a réteg kitölti a képernyőt), díszítő gyökér-erek */
  s += '<rect x="-1200" y="-1200" width="' + (W + 2400) + '" height="3000" fill="' + c.fal + '"/>';
  s += '<path d="' + E.csik + '" stroke="' + c.fal2 + '" stroke-width="10" fill="none" stroke-linecap="round"/>';
  /* a tetőablak fénycsíkja a fára */
  s += '<path d="M' + (T[0] - 18) + ' ' + (T[1] + 20) + 'H' + (T[0] + 18) + 'L' + pcF(A[0] + 80 * A[2]) + ' ' + A[1] + 'H' + pcF(A[0] - 80 * A[2]) + 'Z" fill="' + c.feny + '" opacity="' + (ej ? .1 : .16) + '"/>';
  /* gyökér-mennyezet és -oldalfalak (a képen túl is) */
  s += '<rect x="-1200" y="-1200" width="' + (W + 2400) + '" height="1206" fill="' + c.gyok + '"/><rect x="-1200" y="0" width="1200" height="' + (H + 1200) + '" fill="' + c.gyok + '"/><rect x="' + W + '" y="0" width="1200" height="' + (H + 1200) + '" fill="' + c.gyok + '"/>';
  s += '<path d="' + E.mennyezet + '" fill="' + c.gyok + '" stroke="' + c.gyokS + '" stroke-width="2"/>';
  E.gyoker.forEach(function (g, k) {   /* lelógó gyökérszálak, a végükön szentjános-fény */
    s += '<path d="M' + g[0] + ' ' + g[1] + 'Q' + (g[0] + (k % 2 ? 14 : -14)) + ' ' + ((g[1] + g[3]) / 2) + ' ' + g[2] + ' ' + g[3] + '" stroke="' + c.gyokS + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    s += '<circle cx="' + g[2] + '" cy="' + (g[3] + 4) + '" r="7" fill="url(#bh-feny)" class="ta-ragyog" style="animation-delay:-' + (k * .4).toFixed(1) + 's"/><circle cx="' + g[2] + '" cy="' + (g[3] + 4) + '" r="2.2" fill="' + c.feny + '"/>';
  });
  E.oldal.forEach(function (d0) { s += '<path d="' + d0 + '" fill="' + c.gyok + '" stroke="' + c.gyokS + '" stroke-width="2"/>'; });
  /* a tetőablak (a közös jel; a Felhőpadláson nyitva, éjjeli ég), körülötte gyökér-gyűrű */
  s += taTetoablak(T[0], T[1], 22, nyit, true, ej ? '#1c2a5e' : '#bfe0ff');
  s += '<circle cx="' + T[0] + '" cy="' + T[1] + '" r="30" fill="none" stroke="' + c.gyokS + '" stroke-width="7"/>';
  if (nyit) s += '<g class="ta-ragyog">' + zgCsillag(T[0] - 8, T[1] - 6, 4, "#fff3b0") + zgCsillag(T[0] + 9, T[1] + 6, 3, "#fff") + '</g>';
  /* kerek ablak */
  s += egAblak(E.ablak, c, ej);
  /* padló, moha */
  s += '<rect x="-1200" y="' + E.padlo + '" width="' + (W + 2400) + '" height="1200" fill="' + c.padlo + '"/><path d="M0 ' + E.padlo + 'Q' + (W / 2) + ' ' + (E.padlo - 14) + ' ' + W + ' ' + E.padlo + 'Z" fill="' + c.padlo + '"/>';
  E.moha.forEach(function (m, k) { s += '<ellipse cx="' + m[0] + '" cy="' + m[1] + '" rx="' + m[2] + '" ry="' + (k ? 7 : 8) + '" fill="' + c.moha + '" opacity=".75"/>'; });
  /* függőágy, gomba-lámpa, mohás kő */
  s += egAgy(E.agy, c) + egLampa(E.lampa[0], E.lampa[1], c) + egKo(E.ko[0], E.ko[1], c);
  /* a gyökér-asztal és rajta a kis égig érő fa */
  s += egAsztal(A, c);
  s += '<g transform="translate(' + F[0] + ' ' + F[1] + ') scale(' + F[2] + ')">' + egFa(c, n, d, !!L.bhUj && !ej, hely) + '</g>';
  if (ej) { s += M8_CSS + lhRajz(L, m, d2, !!L.bhUj && lak < 16, hely2);
    if (hely2) s += '<g class="bh-lebego"><circle r="54" fill="url(#bh-feny)" class="ta-ragyog"/><g class="bh-lebeg"><g class="bh-lebego-in">' + lhReszek()[m][d2 - 1] + '</g></g></g>'; }
  /* „Tedd a helyére!”: az új darab a fa mellett lebeg (a helyét a JS teszi a halvány helye alapján: bhHelyre) */
  if (hely) s += '<g class="bh-lebego"><circle r="60" fill="url(#bh-feny)" class="ta-ragyog"/><g class="bh-lebeg"><g class="bh-lebego-in">' + EG_EM[n](c)[d - 1] + '</g></g></g>';
  /* a varázsalak (a szoba saját rajza: a ráközelítéssel együtt mozog) */
  var U = E.uni;
  s += '<g class="bh-uni" transform="translate(' + U[0] + ' ' + U[1] + ')" pointer-events="none"><g class="bh-uni-irany">' + unikornisSVG("bh-uni", LENYEK[mentes.leny], U[2], P().oltozet) + '</g></g>';
  return s;
}

/* ── a ház leírója a közös vázhoz (babhaz.js BH_HAZ) ── */
BH_HAZ.egigfa = {
  lakott: function () { return rlLakott(); }, elr: egElr, szoba: egSzoba,
  keret: function (L) { var F = egElr(L).fa; return [F[0] + F[2] * 275, F[1] + F[2] * 181, F[2] * 250, F[2] * 222]; },   /* az odú körül a fa közepe (a babház-ablakok méretében): ráközelítve is látszik körben a fa koronája, az asztal és a szoba (12-13) */
  hova: function (L) { return egElr(L).fa; },
  lebeg: EG_LEBEG, lebegX: 2.4, nev: EG_NEV, nyit: "Kinyílt a Felhőpadlás!", kulcs: function (L) { return !!L.rlInda; }, fejFlip: false };
