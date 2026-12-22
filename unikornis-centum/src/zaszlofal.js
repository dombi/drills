/* ============ 6j5d) 🚩 ZÁSZLÓFAL — „Rakj ki minden zászlót!” · „Nincs több!” (Matekász-kastély, Zászlóterem; 1–3. kód-kör, 2026-12-19) ============
   Tervlap: terv/kastely-zaszloterem-tervlap.html (✅ D1–D4 A). A számolás a mindet.js-é, a lépcsők és a visszatérés a visszater.js-é, a terem a
   zaszloterem.js-é; itt a fal KÉPE és MENETE van (GEN.zaszlofal, JELENETEK.zaszlofal). Egy játék = 5 fal.
   A gyerek a vásznakra koppint, felülről telik a zászló; a kész felszáll a falra és ott marad. A zászlóra koppintva az utolsó csík lejön.
   Ismétlés: a régi megvillan (nem hiba). Feltételt sértő zászló nem megy fel (nem hiba). „Nincs több!”:
     • igaza van → „Igaz!”, a csoportok sorban felfénylenek; ha össze-vissza rakta ki (mkVoltRend), az is ugyanúgy jó, de utána REND-MUTATÓ
       (zfRendMutat, a producer kérése, 12-18): a zászlók csoportokba repülnek, és látszik, mi marad és mi cserél. Koppintásra továbbmegy;
     • korai → a zászlók csoportokba rendeződnek, a lyuk lüktet: 1. „Valami még hiányzik.” 2. egy kész csoport a minta („cseréld meg az alsó
       kettőt”), vagy a lyuk megkapja az elejét 3. végigvezetés, de a zászlót akkor is ő rakja ki. Utána a KÖVETKEZŐ fal kicsi, ugyanerről a lépcsőről.
   ③–④ lépcső (2. kör): ugyanez a menet más elemekkel (mindet.js): forma + szín (+ jel) · pár a kapun · kézfogás · kendők egyforma ládákban.
   Ami csak másképp van kirakva („pk” a „kp” után), az ismétlés: a régi villan meg. Ha csak egy formát rakott ki, a „Nincs több!” után jön a kérdés:
   „Hány zászló lesz összesen?” (zfKerd) — rossz számnál megjelenik a többi sor helye, azon már meg is lehet számolni.
   ⑤ lépcső (3. kör): a zászló sávjai állnak, és számjegyek vannak rajtuk, balról jobbra olvasva; számbillentyűvel is megy.
   A darabszám sehol nincs a falon. Kiskapu: a korai „Nincs több!” semmit nem ad; a végigvezetett fal nem léptet és nem ad jelvényt. */
["#9cc4ef", "#f0a3a3", "#f7e08a", "#c3aee8"].forEach(function (c, i) { VS_SZIN["zaszlofal" + (i + 1)] = { teto: c, csik: "#fff", sotet: "#6a4f7c", cimer: "🚩" }; });

/* a játék következő fala: a terv (vtTerv) a pálya elején készül, a J-n él; a mentésbe csak a kész fal kerül (vtKonyvel) */
/* ⑤: egy játékban előbb mindegyik fajta számfal sorra kerül; a négyjegyű csak akkor, ha a lépcső egyszer már segítség nélkül ment */
function zfSzamFajta(t) {
  var n = MINDET_LEPCSO[5].rendes.length - (vtLep(t, 5).napok.length ? 0 : 1), v = J.zfSzamVolt || (J.zfSzamVolt = []), jo = [], i;
  for (i = 0; i < n; i++) if (v.indexOf(i) < 0) jo.push(i);
  if (!jo.length) { var u = v[v.length - 1]; v.length = 0; for (i = 0; i < n; i++) if (i !== u) jo.push(i); }
  i = jo[veletlen(0, jo.length - 1)]; v.push(i); return i;
}
GEN.zaszlofal = function () {
  var t = vtTar("zaszlofal"), terv = J.zfTerv || (J.zfTerv = vtTerv(t, 5, +palyaFelulir("zaszlofal").regi || 0)), regi = terv[Math.max(0, (J.allomasIdx || 1) - 1)] || 0;
  var lep = J.zfKicsi || Math.min(mvProbaLep(), MK_LEP_MAX) || (regi && regi < t.lep ? regi : Math.min(t.lep, MK_LEP_MAX));
  var kicsi = !!J.zfKicsi || (lep >= t.lep && !vtLep(t, lep).ut);   /* új lépcső első fala: kicsi */
  var fal = mkFal(lep, kicsi, J.zfSzin, kicsi ? null : lep === 5 ? zfSzamFajta(t) : lep === 7 ? (J.zfEgySor = (J.zfEgySor || 0) + 1) % 2 ^ 1 : null); J.zfSzin = fal.szin.slice().sort().join("");
  var mind = mkMind(fal), sorok = mkFeladat(fal), csop = mkCsoportok(mind, fal);
  if (fal.sorban) sorok = sorok.filter(function (t) { return t !== "Üres is lehet."; }).concat("Névsorban! Előbb " + mkEleje(fal, csop[0].hely) + " dönt.");   /* ⑥: a feladat megmondja, mi az „eleje” (telefonon max. 3 sor) */
  var sz = sorok.join(" ");
  return { csalad: "jelenet", jelenet: "zaszlofal", zf: { fal: fal, mind: mind, csop: csop, sorok: sorok, fent: [], most: mkUres(fal), tort: [], rend: false, lyuk: null, tev: 0 },
           kartyaHTML: '<span class="bk-kerdes">' + sz + '</span>', szoveg: sz, felolvas: sz,
           helyes: "Nincs több!", joKiir: "Igaz!", keplet: sz + " (" + fal.szin.map(function (c) { return MK_SZIN[c] || c; }).join(", ") + ")", tipp: "",
           naplo: { tipus: "zaszlofal", kerdes: "lépcső " + lep + (kicsi ? " kicsi" : "") + " · " + mind.length + " " + (fal.mi || fal.fajta), forma: "j" } };
};

/* ═════════════════ A KÉP ═════════════════ */
/* pult: az asztal éle · szov / uzen: [x, y, szélesség, (magasság, betű)] · rud: a felső rúd y-ja · sor: a fal bal és jobb széle, zászló-nagyság ·
   egy: a csoportok egymás mellett (laptop) vagy egymás alatt (📱) · most: az épülő zászló · gomb · vaszon: [közép x, y, nagyság, köz] */
var ZF_ELR = {
  teljes:  { w: 900, h: 520, pult: 396, uni: [96, 408, .8], szov: [450, 30, 640, 46, 23], rud: 92, sor: [80, 820, 1], egy: 1, most: [450, 238, 1.3], gomb: [762, 318, 200, 64], vaszon: [450, 444, 1, 148], sok: [196, 872], uzen: [196, 262, 270], oszl: [190, 830, 100, 97, .76],
             kerd: { sor: [176, 560, .72], rud: 92, koz: 96, jel: [126, .4], ir: [700, 200, 130, 78], gomb: [762, 318, 200, 64], szam: [534, 446, 11, 61, 54, 0], uzen: [734, 106, 292] } },
  keskeny: { w: 360, h: 590, pult: 506, uni: [0, 0, .1], szov: [180, 32, 344, 56, 18], rud: 78, sor: [22, 338, .76], egy: 0, most: [86, 382, 1], gomb: [254, 452, 176, 62], vaszon: [180, 546, .66, 86], sok: [6, 354], uzen: [254, 374, 190], oszl: [22, 338, 78, 104, .72],
             kerd: { sor: [72, 342, .6], rud: 78, koz: 80, jel: [34, .34], ir: [92, 408, 100, 62], gomb: [252, 408, 176, 58], szam: [180, 480, 6, 57, 50, 56], uzen: [180, 340, 340] } } };
function zfElr(JL) { return ZF_ELR[JL.keskeny ? "keskeny" : "teljes"]; }
function zfTabla(x, y, w, h, sorok, fs, szin, cl) {   /* szöveg egy krém szalagon (a hosszú mondat kisebb betűvel fér el) */
  var hossz = sorok.reduce(function (a, t) { return Math.max(a, t.length); }, 1); fs = Math.min(fs, (w - 24) / (hossz * .5), sorok.length > 2 ? (h - 2) / (sorok.length * 1.18) : fs);
  var s = '<g transform="translate(' + x + ' ' + y + ')"><g class="' + (cl || "") + '"><rect x="' + -w / 2 + '" y="' + pcF(-h / 2) + '" width="' + w + '" height="' + pcF(h) + '" rx="22" fill="' + szin + '" stroke="#c9a24f" stroke-width="2.4"/>';
  sorok.forEach(function (t, i) { s += '<text y="' + pcF((i - (sorok.length - 1) / 2) * fs * 1.18 + fs * .35) + '" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="' + fs + '" fill="#5a3f66">' + t + '</text>'; });
  return s + '</g></g>';
}
function zfKetSor(S) {   /* mondathatáron két, nagyjából egyforma sorba */
  var jo = null, k, a, b, h; for (k = 1; k < S.length; k++) { a = S.slice(0, k).join(" "); b = S.slice(k).join(" "); h = Math.max(a.length, b.length); if (!jo || h < jo.h) jo = { h: h, s: [a, b] }; }
  return jo ? jo.s : S;
}
function zfTor(t, w, fs) { var S = [], s = ""; t.split(" ").forEach(function (z) { if (s && (s + " " + z).length * fs * .52 > w) { S.push(s); s = z; } else s = s ? s + " " + z : z; }); S.push(s); return S; }
/* ── EGY ELEM KÉPE ── a 92 × 102-es helyen (a zászló mérete); lyuk: csak a minta sejlik. A csíkos zászló a ZT_RAJZ-é (stílusminta), a többi ugyanazzal az
   eszközkészlettel: formás zászló · kapu két lobogóval · kézfogás (két sisakos lovag) · polc ládákkal. gomb(): amire az asztalon koppint. */
var ZF_ELEM = (function (E, Z) {
  var P = E.P, L = E.L, F = E.F, T = E.T, El = E.El, K = E.K, mix = E.mix, SZ = E.SZIN, KON = "#5a3f66", VAS = "#aeb9d2";
  var ALAK = { N: "M-46 0 H46 V102 H-46Z", H: "M-46 0 H46 L0 104Z", F: "M-46 0 H46 V102 L0 70 L-46 102Z" };
  function bojt(y) { return L("M-34 " + (y - 14) + " V" + (y + 2) + " M34 " + (y - 14) + " V" + (y + 2), "#8a5a3a", 6, 1) + L("M-34 " + (y - 14) + " V" + (y + 2) + " M34 " + (y - 14) + " V" + (y + 2), E.ARANY, 3.4, 1); }
  function keret(d, lyuk) { return '<path d="' + d + '" fill="' + (lyuk ? "#ffffff" : "none") + '" fill-opacity=".3" stroke="' + (lyuk ? "#c8871f" : KON) + '" stroke-width="' + (lyuk ? 4 : 2.6) + '" stroke-linejoin="round"' + (lyuk ? ' stroke-dasharray="11 8"' : "") + "/>"; }
  function jel(j, y, m) {   /* arany csillag vagy hold */
    var s = "", i, a, q;
    if (j === "2") s = P("M8 -19 C-12 -19 -22 -4 -18 8 C-14 21 4 25 16 14 C4 14 -5 7 -5 -3 C-5 -11 1 -17 8 -19Z", E.ARANY, 2.2);
    else { for (i = 0; i < 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; q = i % 2 ? 9.5 : 21; s += (i ? "L" : "M") + E.R(q * Math.cos(a)) + " " + E.R(q * Math.sin(a)); } s = P(s + "Z", E.ARANY, 2.2); }
    return '<g transform="translate(0 ' + y + ') scale(' + m + ')">' + s + "</g>";
  }
  function formas(sor, lyuk) {
    var a = ALAK[sor.charAt(0)], c = SZ[sor.charAt(1)], j = sor.charAt(2), s = lyuk ? "" : bojt(0), d = a || ALAK.N;
    if (c) s += '<path d="' + d + '" fill="' + c + '" fill-opacity="' + (lyuk ? .55 : 1) + '"/>';
    else if (!lyuk) s += '<path d="' + d + '" fill="#fff" fill-opacity="' + (a ? .6 : .3) + '"/>';
    if (!lyuk && c) s += T("M-30 2 H-12 C-14 22 -8 40 -8 56 L-16 58 C-24 40 -24 20 -30 2Z", "#ffffff", .3) + T("M16 2 H30 C26 20 18 36 12 52 L6 50 C12 34 16 18 16 2Z", "#4a2f5a", .07);
    return s + keret(d, lyuk || !a) + (j === "1" || j === "2" ? jel(j, 37, .95) : "");
  }
  function lobogo(c, m, lyuk) {   /* a kapu egyik lobogója, (0,0) a felső közepe */
    var d = "M-17 0 H17 V62 L0 50 L-17 62Z";
    return '<g transform="scale(' + m + ')">' + (c ? '<path d="' + d + '" fill="' + SZ[c] + '"' + (lyuk ? ' fill-opacity=".55"' : "") + "/>" + T("M-11 1 H-4 C-5 20 -2 36 -4 50 L-10 54 C-8 36 -11 18 -11 1Z", "#ffffff", .32) : "") + keret(d, lyuk || !c) + (c && !lyuk ? P("M-20 -5 H20 V2 H-20Z", E.FA, 1.6) : "") + "</g>";
  }
  function kapu(sor, lyuk) {
    if (lyuk) return keret("M-46 0 H46 V102 H-46Z", true) + '<g transform="translate(-24 18)">' + lobogo(sor.charAt(0), 1, true) + '</g><g transform="translate(24 18)">' + lobogo(sor.charAt(1), 1, true) + "</g>";
    return bojt(4) + P("M-47 102 V14 H-41 V4 H-32 V14 H-27 V4 H-18 V14 H-12 V22 H12 V14 H18 V4 H27 V14 H32 V4 H41 V14 H47 V102Z", E.KO, 2.4) + '<path d="M-8 102 V62 C-8 50 8 50 8 62 V102Z" fill="#6a4a5f" stroke="' + K(E.KO) + '" stroke-width="1.8"/>' + F("M-42 96 V20", 2) +
      '<g transform="translate(-27 28)">' + lobogo(sor.charAt(0), 1.02) + '</g><g transform="translate(27 28)">' + lobogo(sor.charAt(1), 1.02) + "</g>";
  }
  function sisak(c, lyuk) {   /* (0,0) a nyak; jobbra néz; tollbokréta és köpeny a saját színével */
    if (!c) return keret("M-20 24 C-20 2 -18 -34 0 -40 C18 -34 20 2 20 24Z", true);
    var b = SZ[c], vil = c === "f" ? "#8a7a86" : 0;
    return '<g' + (lyuk ? ' opacity=".55"' : "") + ">" + P("M-4 -38 C-10 -54 -26 -56 -30 -42 C-33 -30 -27 -20 -25 -10 C-21 -20 -18 -28 -8 -32Z", b, 2, vil) + P("M-22 28 C-22 8 -14 2 0 2 C14 2 22 8 22 28Z", b, 2.2, vil) +
      P("M-17 2 C-23 -20 -15 -38 1 -40 C17 -38 24 -20 17 2 C8 8 -8 8 -17 2Z", mix(VAS, "#ffffff", .25), 2.2) + P("M-8 -20 C2 -26 16 -24 22 -18 C23 -10 20 -4 16 0 C6 3 -4 1 -9 -3Z", VAS, 1.8) + L("M-3 -15 C4 -18 12 -17 18 -13", "#3d3558", 3.4, 1) + F("M-11 -28 C-8 -33 -3 -35 2 -35", 2) + "</g>";
  }
  function kezfogas(sor, lyuk) {
    if (lyuk) return keret("M-46 0 H46 V102 H-46Z", true) + '<g transform="translate(-23 60) scale(.86)">' + sisak(sor.charAt(0), true) + '</g><g transform="translate(23 60) scale(-.86 .86)">' + sisak(sor.charAt(1), true) + "</g>";
    return bojt(2) + P("M-47 0 H47 V102 H-47Z", "#f6ead2", 2.6, K(E.FA)) + '<g transform="translate(-23 58) scale(.9)">' + sisak(sor.charAt(0)) + '</g><g transform="translate(23 58) scale(-.9 .9)">' + sisak(sor.charAt(1)) + "</g>" +
      (sor.length > 1 ? P("M-30 84 C-20 78 -10 80 0 84 C10 80 20 78 30 84 V94 C20 92 12 94 4 97 C-2 99 -8 97 -12 94 C-18 92 -24 93 -30 94Z", VAS, 2) + L("M-4 85 C2 88 8 90 11 94 M-10 92 C-6 90 -2 88 0 84", K(VAS), 1.6, .8) : "");
  }
  function kendok(n, c, w, h, lyuk) { for (var s = "", i = 0; i < n; i++) s += P("M" + -w / 2 + " " + -i * h + " C" + (-w / 2 - 3) + " " + (-i * h - h) + " " + -w / 2 + " " + (-i * h - h) + " " + (-w / 2 + 3) + " " + (-i * h - h) + " H" + (w / 2 - 3) + " C" + w / 2 + " " + (-i * h - h) + " " + (w / 2 + 3) + " " + (-i * h - h) + " " + w / 2 + " " + -i * h + "Z", SZ[c], 1.7, c === "f" ? "#8a7a86" : 0); return lyuk ? '<g opacity=".55">' + s + "</g>" : s; }
  function lada1(w, h) { return P("M" + -w / 2 + " 0 H" + w / 2 + " L" + (w / 2 - 2) + " " + h + " H" + (-w / 2 + 2) + "Z", E.FA, 2) + F("M" + (-w / 2 + 4) + " 4 H" + (w / 2 - 5), 1.4) + P(El(0, h * .45, w * .12, w * .13), E.ARANY, 1.3); }
  function polc(fal, sor, lyuk) {
    var n = fal.csik, w = Math.min(30, 82 / n), s = lyuk ? keret("M-46 0 H46 V102 H-46Z", true) : bojt(2) + P("M-47 0 H47 V102 H-47Z", "#f6ead2", 2.6, K(E.FA));
    for (var i = 0; i < n; i++) s += '<g transform="translate(' + E.R((i - (n - 1) / 2) * (82 / n)) + ' 74)">' + kendok(+sor.charAt(i) || 0, fal.szin[0], w - 6, 12, lyuk) + (lyuk ? '<g opacity=".5">' + lada1(w - 2, 22) + "</g>" : lada1(w - 2, 22)) + "</g>";
    return s;
  }
  var SAV = ["#fff3d6", "#e6effb"];   /* ⑤ számzászló: álló sávok, mindegyiken egy számjegy */
  function szam(fal, sor, lyuk) {
    var n = fal.csik, w = 92 / n, i, s = lyuk ? "" : bojt(0);
    for (i = 0; i < n; i++) s += '<rect x="' + E.R(-46 + i * w) + '" y="0" width="' + E.R(w) + '" height="102" fill="' + (lyuk ? "#fff" : SAV[i % 2]) + '" fill-opacity="' + (lyuk ? .3 : sor.charAt(i) ? 1 : .45) + '"/>';
    if (!lyuk) s += T("M-46 0 H-30 C-34 34 -26 68 -32 102 H-46Z M26 0 H38 C32 34 42 68 36 102 H22 C28 68 20 34 26 0Z", "#4a2f5a", .06);
    for (i = 1; i < n; i++) s += L("M" + E.R(-46 + i * w) + " 0 V102", KON, 1.3, .4);
    s += keret("M-46 0 H46 V102 H-46Z", lyuk);
    for (i = 0; i < sor.length; i++) s += jegy(sor.charAt(i), -46 + (i + .5) * w, 51, n > 3 ? 32 : n > 2 ? 44 : 54, lyuk);
    return s;
  }
  function jegy(c, x, y, fs, halk) { return '<text x="' + E.R(x) + '" y="' + E.R(y + fs * .35) + '" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="' + fs + '" fill="#5a3f66"' + (halk ? ' opacity=".6"' : "") + ">" + c + "</text>"; }
  function elem(fal, sor, cl, k, lyuk) {
    if (fal.fajta === "csik") return Z.zaszlo(sor, fal.csik, cl, k, lyuk);
    return '<g class="' + (cl || "zt-leng") + '" style="animation-delay:-' + (k || 0) + 's">' + (fal.fajta === "szam" ? szam(fal, sor, lyuk) : fal.fajta === "valaszt" ? formas(sor, lyuk) : fal.fajta === "lada" ? polc(fal, sor, lyuk) : fal.mi === "lovag" ? kezfogas(sor, lyuk) : kapu(sor, lyuk)) + "</g>";
  }
  /* ami az asztal fölött épül: a ládáknál a még szét nem rakott kendők lógnak a rúdon */
  function epul(fal, m) {
    if (fal.fajta !== "lada") return elem(fal, m, "zt-all", 0);
    for (var n = fal.kendo - mkSum(m), s = "", i = 0; i < n; i++) s += '<g transform="translate(' + E.R((i - (n - 1) / 2) * 23) + ' -14)"><g class="zt-leng" style="animation-delay:-' + i * .6 + 's">' + P("M-13 0 H13 C10 18 13 34 9 50 L0 40 L-9 50 C-13 34 -10 18 -13 0Z", SZ[fal.szin[0]], 2) + F("M-6 6 C-5 20 -6 30 -6 38", 1.8) + "</g></g>";
    return '<rect x="-60" y="-20" width="120" height="90" fill="transparent"/>' + s;
  }
  function gomb(fal, k, m) {
    var arny = '<ellipse cx="0" cy="46" rx="46" ry="6" fill="#5a3a58" opacity=".16"/>';
    if (fal.fajta === "lada") return '<ellipse cx="0" cy="46" rx="62" ry="7" fill="#5a3a58" opacity=".16"/><g transform="translate(0 6)">' + kendok(+m.charAt(+k), fal.szin[0], 74, 10) + lada1(104, 38) + "</g>";
    if (fal.fajta === "szam") return arny + P("M-33 -42 H33 C40 -42 42 -38 42 -33 V35 C42 41 39 44 33 44 H-33 C-39 44 -42 41 -42 35 V-33 C-42 -38 -40 -42 -33 -42Z", "#fff3d6", 2.6, K(E.FA)) + F("M-32 -35 H30", 2.4) + jegy(k, 0, 2, 58);
    if (fal.mi === "lovag") return arny + '<g transform="translate(0 16) scale(1.06)">' + sisak(k) + "</g>";
    if (fal.mi === "kapu") return arny + '<g transform="translate(0 -38)">' + lobogo(k, 1.3) + "</g>";
    if (MK_ALAK[k]) return arny + '<g transform="translate(0 -40) scale(.8)">' + '<path d="' + ALAK[k] + '" fill="#fffaf0"/>' + keret(ALAK[k]) + P("M-50 -6 H50 V2 H-50Z", E.FA, 1.8) + "</g>";
    if (MK_JEL[k]) return arny + jel(k, 2, 1.75);
    return Z.vaszon(k);
  }
  return { elem: elem, epul: epul, gomb: gomb, forma: function (a) { return '<path d="' + ALAK[a] + '" fill="#fffaf0"/>' + keret(ALAK[a]); } };
})(ZT_RAJZ.eszkoz, ZT_RAJZ);
/* az asztalon lévő gombok helye: [{ k, x, y, m, hasznalt }] */
function zfGombHelyek(JL) {
  var x = JL.f.zf, E = zfElr(JL), V = E.vaszon, g = mkGombok(x.fal), n = g.length, bal = V[0] - (n - 1) / 2 * V[3], koz = V[3], volt = {};
  if (n > 4) { koz = (E.sok[1] - E.sok[0]) / n; bal = E.sok[0] + koz / 2; }
  return g.map(function (k, i) { volt[k] = (volt[k] || 0) + 1; return { k: k, x: bal + (x.ladaHely ? x.ladaHely[+k] : i) * koz, y: V[1], m: V[2] * Math.min(1, koz / V[3]), hasznalt: x.fal.fajta === "csik" || x.fal.fajta === "par" || mkEgyszer(x.fal) ? x.most.split(k).length - 1 >= volt[k] : x.fal.fajta === "valaszt" && x.most.charAt(mkHelyOf(k)) === k }; });
}
/* hol áll egy zászló: rendezetlenül a kirakás sorrendjében, rendezve a csoportja rúdján: h[sor] = [x, y, nagyság] */
function zfRend(JL) {
  var x = JL.f.zf, E = zfElr(JL), h = {}, rudak = [], a = E.sor[0], b = E.sor[1], m = E.sor[2];
  if (x.kerd) {   /* „Hány zászló lesz összesen?”: formánként egy sor; az elsőt ő rakta ki */
    var Q = E.kerd, kw = (Q.sor[1] - Q.sor[0]) / x.mind.length;
    x.fal.alak.forEach(function (al, i) {
      var y = Q.rud + i * Q.koz; rudak.push([Q.sor[0], Q.sor[1], y]);
      x.mind.forEach(function (s, j) { h[al + s.charAt(1)] = [Q.sor[0] + kw * (j + .5), y + 13 * Q.sor[2], Q.sor[2]]; });
    });
    return { h: h, rudak: rudak };
  }
  if (!x.rend) {
    var N = x.mind.length, n = E.egy ? Math.max(6, N) : N > 8 ? 6 : N > 6 ? 4 : 3, r, db = Math.max(1, Math.ceil(x.fent.length / n)); m = Math.min(m, (b - a) / n / 104);
    for (r = 0; r < db; r++) rudak.push([a, b, E.rud + r * 124]);
    x.fent.forEach(function (s, i) { h[s] = [a + (b - a) * (i % n + .5) / n, E.rud + Math.floor(i / n) * 124 + 13 * m, m]; });
    return { h: h, rudak: rudak };
  }
  if (x.oszl) {   /* egyforma csíkok, kész fal: a magányos csík helye = egy oszlop */
    var O = E.oszl, ow = (O[1] - O[0]) / x.csop.length;
    x.csop[0].mind.forEach(function (s, j) { rudak.push([O[0], O[1], O[2] + j * O[3]]); });
    x.csop.forEach(function (g, i) { g.mind.forEach(function (s, j) { h[s] = [O[0] + ow * (i + .5), O[2] + j * O[3] + 13 * O[4], O[4]]; }); });
    return { h: h, rudak: rudak };
  }
  if (x.fal.egy && x.fal.szin.length === 2) {   /* helyenként egy zászló: egy sorban, balról jobbra lejjebb */
    rudak.push([a, b, E.rud]); var ek = Math.min(160, (b - a) / x.csop.length), em = Math.min(m, ek / 104);
    x.csop.forEach(function (g, j) { h[g.mind[0]] = [(a + b) / 2 + (j - (x.csop.length - 1) / 2) * ek, E.rud + 13 * em, em]; });
    return { h: h, rudak: rudak };
  }
  if (x.fal.sor) {   /* egy forma, csupa egyes csoport: egy sorban, a helyükön */
    rudak.push([a, b, E.rud]); var sk = Math.min(118, (b - a) / x.mind.length), sm = Math.min(m, sk / 104);
    x.mind.forEach(function (s, j) { h[s] = [(a + b) / 2 + (j - (x.mind.length - 1) / 2) * sk, E.rud + 13 * sm, sm]; });
    return { h: h, rudak: rudak };
  }
  /* laptop: a csoportok egymás mellett · telefon: egymás alatt, négy csoportnál 2 × 2 */
  var G = x.csop.length, oszl = E.egy ? G : G > 3 ? 2 : 1, koz = G > 2 && oszl === 1 ? 90 : 98, cw = (b - a) / oszl, be = E.egy || oszl > 1 ? 10 : 30, leg = x.csop.reduce(function (n, g) { return Math.max(n, g.mind.length); }, 1);
  var kb = Math.min(118, (cw - 2 * be) / leg), mm = Math.min(E.egy ? m : .72 * koz / 98, kb / 104);
  x.csop.forEach(function (g, i) {
    var x0 = a + (i % oszl) * cw + be, x1 = a + (i % oszl + 1) * cw - be, y = E.rud + Math.floor(i / oszl) * koz;
    if (g.mind.some(function (s) { return x.fent.indexOf(s) >= 0 || (x.lyuk && x.lyuk.sor === s); })) rudak.push([x0, x1, y]);   /* egészen hiányzó csoport rúdja csak akkor, ha ott a lyuk */
    g.mind.forEach(function (s, j) { h[s] = [(x0 + x1) / 2 + (j - (g.mind.length - 1) / 2) * kb, y + 13 * mm, mm]; });
  });
  return { h: h, rudak: rudak };
}
function zfRajz(JL) {
  var x = JL.f.zf, E = zfElr(JL), F = x.fal, R = zfRend(JL), Z = ZT_RAJZ, El = ZF_ELEM.elem, Q = x.kerd ? E.kerd : null, csopOf = {}, s = '<g pointer-events="none">' + Z.fal(E.w, E.pult);
  x.csop.forEach(function (g, i) { g.mind.forEach(function (m) { csopOf[m] = i; }); });
  var allit = function (p, b, cl, st) { return '<g transform="translate(' + pcF(p[0]) + ' ' + pcF(p[1]) + ') scale(' + p[2] + ')"><g class="' + (cl || "") + '"' + (st ? ' style="' + st + '"' : "") + '>' + b + '</g></g>'; };
  R.rudak.forEach(function (r) { s += Z.rud(r[0], r[1], r[2]); });
  var D = x.demo, regi = D && D.regi;
  x.fent.forEach(function (z, i) {
    if (D) {   /* rend-mutató: repülés a régi helyről, aztán csoportonként: a megtartott csík arany keretben */
      var p = R.h[z], cs = csopOf[z], g = x.csop[cs], m = 102 / F.csik, st = "", k = "";
      if (D.cs < 0) st = "--dx:" + pcF((regi[z][0] - p[0]) / p[2]) + "px;--dy:" + pcF((regi[z][1] - p[1]) / p[2]) + "px;animation-delay:" + (i * .12).toFixed(2) + "s";
      else if (cs > D.cs) st = "opacity:.35";
      var itt = D.minden || cs === D.cs, hh = D.h != null ? D.h : g.hely;   /* D.minden: az elv-mondatnál minden csoport eleje arany keretben (D.h: ami dönt) */
      if (itt && F.fajta === "csik" && hh < F.csik) k = '<rect x="-49" y="' + pcF(hh * m - 2) + '" width="98" height="' + pcF(m + 4) + '" rx="6" fill="none" stroke="#e8a800" stroke-width="6"/>';
      if (itt && F.fajta === "szam") k = '<rect x="' + pcF(-48 + hh * 92 / F.csik) + '" y="-2" width="' + pcF(92 / F.csik + 4) + '" height="106" rx="6" fill="none" stroke="#e8a800" stroke-width="6"/>';
      s += allit(p, El(F, z, D.cs === cs ? "zt-all" : "zt-leng", i * .7) + k, D.cs < 0 ? "zt-atrepul" : itt ? "zt-minta" : "", st);
      return;
    }
    var cl = x.kesz ? "zt-sorfeny" : x.villan === z ? "zt-villan" : x.friss === z ? "zt-felszall" : x.minta === csopOf[z] ? "zt-minta" : "";
    s += allit(R.h[z], El(F, z, "zt-leng", i * .7), cl, x.kesz ? "animation-delay:" + (csopOf[z] * .35).toFixed(2) + "s" : "");
  });
  if (D && D.cs >= 0 && x.csop[D.cs] && mkParos(F, x.csop[D.cs])) {   /* a két zászló között: az alsó kettő helyet cserél */
    var q = x.csop[D.cs].mind, q0 = R.h[q[0]], q1 = R.h[q[1]];
    s += '<g transform="translate(' + pcF((q0[0] + q1[0]) / 2) + ' ' + pcF(q0[1] + (F.fajta === "szam" ? 51 : 102 - 102 / F.csik) * q0[2]) + ')' + (F.fajta === "szam" ? ' rotate(90)' : '') + '"><g class="zt-sejt"><circle r="17" fill="#fffaf0" stroke="#e8a800" stroke-width="3"/><path d="M-5 9 V-8 M-9.5 -3.5 L-5 -9 L-.5 -3.5 M5 -9 V8 M.5 3.5 L5 9 L9.5 3.5" fill="none" stroke="#5a3f66" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></g></g>';
  }
  if (x.lyuk && !x.kesz) s += allit(R.h[x.lyuk.sor], El(F, x.lyuk.mutat || "", "zt-sejt", 0, true));
  if (Q) F.alak.forEach(function (al, i) {   /* a sorok elején a forma; a többi sor helye csak rossz szám után látszik, a zászlók a jó válasznál repülnek fel */
    s += '<g transform="translate(' + Q.jel[0] + ' ' + (Q.rud + i * Q.koz + 13 * Q.sor[2]) + ') scale(' + Q.jel[1] + ')">' + ZF_ELEM.forma(al) + '</g>';
    if (i) x.mind.forEach(function (m, j) { var z = al + m.charAt(1); if (x.kesz) s += allit(R.h[z], El(F, z, "zt-leng", j * .7), "zt-felszall", "animation-delay:" + (i * .4 + j * .1).toFixed(1) + "s"); else if (x.kerd.hiba) s += allit(R.h[z], El(F, al, "", 0, true)); });
  });
  s += '</g>';
  /* az épülő zászló és az asztal (végigvezetésnél a következő lüktet); a kérdésnél a szám és a számjegyek */
  if (Q) { if (!x.kesz) s += zfSzamok(x, Q); }
  else {
    if (!x.kesz) s += Z.rud(E.most[0] - 62 * E.most[2], E.most[0] + 62 * E.most[2], E.most[1] - 12) + '<g class="zf-most">' + allit(E.most, ZF_ELEM.epul(F, x.most), x.raz ? "zt-raz" : "") + '</g>';
    var kov = x.vez && x.lyuk ? mkKov(F, x.lyuk.sor, x.most)[0] : null;
    zfGombHelyek(JL).forEach(function (g) {
      s += '<g class="zf-vaszon" data-szin="' + g.k + '" transform="translate(' + pcF(g.x) + ' ' + g.y + ') scale(' + pcF(g.m * 100) / 100 + ')"' + (g.hasznalt || x.kesz ? ' opacity=".38"' : '') + '><rect x="-65" y="-46" width="130" height="96" fill="transparent"/><g class="' + (kov === g.k ? "zt-sejt" : x.csusz ? "zt-atrepul" : "") + '"' + (x.csusz ? ' style="--dx:' + pcF((x.csusz[+g.k] - g.x) / g.m) + 'px;--dy:0px"' : '') + '>' + ZF_ELEM.gomb(F, g.k, x.most) + '</g></g>';
    });
  }
  if (!x.kesz) {
    var G = Q ? Q.gomb : E.gomb;
    s += '<g class="' + (Q ? "zf-kesz" : "zf-nincs") + '" transform="translate(' + G[0] + ' ' + G[1] + ')"><g class="' + (x.vez && !x.lyuk ? "zt-sejt" : "") + '"><rect x="' + -G[2] / 2 + '" y="' + -G[3] / 2 + '" width="' + G[2] + '" height="' + G[3] + '" rx="' + G[3] / 2 + '" fill="#8a5fb0" stroke="#5a3f78" stroke-width="3"/><path d="M' + (-G[2] / 2 + 26) + ' ' + (-G[3] / 2 + 9) + ' H' + (G[2] / 2 - 26) + '" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"/><text y="9" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="26" fill="#fff">' + (Q ? "Kész ✓" : "Nincs több!") + '</text></g></g>';
  }
  /* a feladat (lüktet, ha épp a feltételt sértette meg) és az üzenet */
  var T = E.szov, egy = x.sorok.join(" "), ket = E.egy && egy.length > 92, SOR = !E.egy ? x.sorok : ket ? zfKetSor(x.sorok) : [egy];   /* laptopon a hosszú feladat két sor, hogy a betű nagy maradjon */
  var TW = E.egy ? Math.max(T[2], Math.min(860, Math.max.apply(null, SOR.map(function (t) { return t.length; })) * T[4] * .5 + 40)) : T[2];
  if (x.oszl && E.egy) return s + '<g pointer-events="none">' + (x.uzen ? zfTabla(T[0], T[1] + 4, Math.max(200, x.uzen.length * 12 + 60), T[3], [x.uzen], T[4], "#fff3c8") : "") + '</g>' + Z.defs();   /* a kész fal kitölti a helyet: a mondat a feladat helyén */
  s += '<g pointer-events="none">' + zfTabla(T[0], T[1] + (ket ? 6 : 0), TW, T[3] + (ket ? 16 : 0), SOR, ket ? 21 : T[4], "#fffaf0", x.feltHiba ? "zt-sejt" : "");
  if (x.uzen && D) { var dw = JL.keskeny ? 336 : 520, df = JL.keskeny ? 18 : 23, ds = []; x.uzen.replace(/\. /g, ".|").split("|").forEach(function (t) { ds = ds.concat(zfTor(t, dw - 30, df)); }); s += zfTabla(E.w / 2, JL.keskeny ? 440 : 290, dw, ds.length * df * 1.18 + 24, ds, df, "#fff3c8"); }
  else if (x.uzen) { var U = Q ? Q.uzen : E.uzen, uf = JL.keskeny ? 18 : 22, us = zfTor(x.uzen, U[2] - 30, uf); s += zfTabla(JL.keskeny && x.kesz ? 180 : U[0], JL.keskeny && x.kesz ? 440 : U[1], U[2], us.length * uf * 1.18 + 20, us, uf, "#fff3c8"); }
  return s + '</g>' + Z.defs();
}

/* a kérdés táblája és a számjegyek az asztalon (⌫ az utolsó) */
function zfSzamok(x, Q) {
  var I = Q.ir, D = Q.szam, s = '<g pointer-events="none" transform="translate(' + I[0] + ' ' + I[1] + ')"><g class="' + (x.raz ? "zt-raz" : "") + '"><rect x="' + -I[2] / 2 + '" y="' + -I[3] / 2 + '" width="' + I[2] + '" height="' + I[3] + '" rx="14" fill="#fffaf0" stroke="#c9a24f" stroke-width="4"/><text y="16" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="46" fill="' + (x.kerd.ir ? "#5a3f66" : "#c3b3cc") + '">' + (x.kerd.ir || "?") + '</text></g></g>';
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "x"].forEach(function (d, i) {
    var sor = Math.floor(i / D[2]), n = Math.min(D[2], 11 - sor * D[2]), px = D[0] + (i % D[2] - (n - 1) / 2) * D[3], py = D[1] + sor * D[5], f = D[4] / 2;
    s += '<g class="zf-szam" data-n="' + d + '" transform="translate(' + pcF(px) + ' ' + py + ')"><rect x="' + -f + '" y="' + -f + '" width="' + D[4] + '" height="' + D[4] + '" rx="13" fill="#fffaf0" stroke="#8a5fb0" stroke-width="2.6"/>' +
      (d === "x" ? '<path d="M-14 0 L-5 -10 H14 V10 H-5Z M0 -4 L8 4 M8 -4 L0 4" fill="none" stroke="#8a5fb0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>' : '<text y="10" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="29" fill="#5a3f66">' + d + '</text>') + '</g>';
  });
  return s;
}

/* ═════════════════ A MENET ═════════════════ */
function zfSzol(x, t, tart) { x.uzen = t; x.uzenTart = !!tart; jlRajz(); mondd(t); }   /* tart: a felirat a következő koppintásnál is marad */
function zfVar(L, ms, k) { L.lezart = true; kcVar(L.f, ms, function () { L.lezart = false; k(); jlRajz(); }); }   /* ms múlva vagy koppintásra tovább */
function zfLyuk(x) { x.lyuk = mkHiany(x.csop, x.fent); x.minta = null; if (x.lyuk && x.vez) x.lyuk.mutat = x.lyuk.sor; }
function zfUjra(x) { x.most = mkUres(x.fal); x.tort = []; x.ladaHely = null; x.csusz = null; }
function zfSzin(L, c) {
  var x = L.f.zf, F = x.fal, kell = x.vez && x.lyuk ? mkKov(F, x.lyuk.sor, x.most) : null;
  if (x.vez && !x.lyuk) return;                                                           /* már mind fent van: a gomb lüktet */
  var uj = mkTesz(F, x.most, c); if (uj === x.most) return;                                /* ugyanaz a forma / szín még egyszer */
  if (uj == null) { zfSzol(x, mkElfogyott(F, x.most)); return; }
  if (kell && kell.indexOf(c) < 0) { zfSzol(x, mkMostJon(F, kell[0]), true); return; }
  if (!x.uzenTart) x.uzen = "";
  x.friss = null; hangGomb();
  x.tort.push(x.most); x.most = uj;
  if (!mkKesz(F, uj)) { jlRajz(); return; }
  var z = mkKanon(F, uj);
  if (F.fajta === "lada" && z !== uj) { zfSorba(L, uj); return; }
  zfKeszElem(L, uj, z);
}
/* egyforma ládák: ha mind a kendő bent van, a ládák a szem láttára csökkenő sorba csúsznak (a legtelibb előre), és csak utána kerül fel a falra.
   Pakolás közben nem rendez: az „új vagy ugyanaz?” a gyerek gondolata marad. (Gergő visszajelzése, 2026-12-19: a képből nem látszott, hogy a sorrend nem számít) */
function zfSorba(L, uj) {
  var x = L.f.zf, regi = {}, rend = uj.split("").map(function (c, i) { return i; }).sort(function (a, b) { return +uj.charAt(b) - +uj.charAt(a) || a - b; });
  zfGombHelyek(L).forEach(function (g) { regi[+g.k] = g.x; });
  x.ladaHely = []; rend.forEach(function (k, h) { x.ladaHely[k] = h; });
  x.csusz = regi; zfSzol(x, "A legtelibb láda áll előre.");
  zfVar(L, 2200, function () { x.csusz = null; x.uzen = ""; zfKeszElem(L, uj, mkKanon(x.fal, uj)); });
}
function zfKeszElem(L, uj, z) {
  var x = L.f.zf, F = x.fal;
  if (!mkJo(F, z)) {
    x.raz = true; x.feltHiba = true; zfSzol(x, mkFeltHiba(F, z));
    zfVar(L, F.fajta === "szam" ? 2800 : 2000, function () { x.raz = false; x.feltHiba = false; zfUjra(x); x.uzen = ""; }); return;
  }
  if (x.fent.indexOf(z) >= 0) {
    x.villan = z; zfSzol(x, mkMarVan(F, uj));
    zfVar(L, mkKanon(F, uj) === uj ? 1700 : 2600, function () { x.villan = null; zfUjra(x); x.uzen = ""; }); return;
  }
  if (F.sorban && !x.vez && z !== mkSorKov(F, x.mind, x.fent)) { zfSorHiba(L); return; }
  x.fent.push(z); zfUjra(x); x.friss = z; hangCsilla();
  if (x.vez) { zfLyuk(x); x.uzen = x.lyuk ? "" : "Most már mind fent van!"; if (x.uzen) mondd(x.uzen); }
  else if (x.lyuk && x.lyuk.sor === z) { x.lyuk = null; x.minta = null; x.uzen = ""; }
  jlRajz();
}
/* ⑥ „Sorban!”: nem a névsorban következőt rakta ki. Nem hiba, nem vesz el semmit, csak nem kerül fel. 2.: a következő eleje dereng · 3.: végigvezetés */
function zfSorHiba(L) {
  var x = L.f.zf, F = x.fal; x.sorTev = (x.sorTev || 0) + 1; x.rend = true;
  if (x.sorTev >= 3) { x.vez = true; zfUjra(x); zfLyuk(x); zfSzol(x, "Nézzük meg együtt, lépésről lépésre!", true); return; }
  if (x.sorTev === 2) { zfLyuk(x); if (x.lyuk) x.lyuk.mutat = mkElejeMinta(F, x.lyuk.sor, x.fent[x.fent.length - 1]); }
  x.raz = true; zfSzol(x, x.sorTev === 2 ? "Ez még nem a következő. Így kezdődik a következő." : "Ez még nem a következő.");   /* a következő koppintás leveszi */
  zfVar(L, 2200, function () { x.raz = false; zfUjra(x); });
}
function zfNincs(L) {
  var f = L.f, x = f.zf;
  x.friss = null; hangGomb();
  if (!x.fent.length) { zfSzol(x, "Előbb rakj ki egyet!"); return; }
  if (x.fent.length === x.mind.length) { if (x.fal.sor) zfKerd(L); else zfIgaz(L); return; }
  if (x.vez) { zfSzol(x, "Itt még hiányzik egy.", true); return; }   /* végigvezetés közben: nem új tévedés */
  x.tev++; zfUjra(x); x.rend = true;
  jlRossz("Nincs több! (" + x.fent.length + "/" + x.mind.length + ")", f.naplo);
  if (x.tev >= 3) x.vez = true;
  zfLyuk(x);
  if (x.vez) { zfSzol(x, "Nézzük meg együtt, lépésről lépésre!", true); return; }
  if (x.tev === 1) { zfSzol(x, "Valami még hiányzik.", true); return; }
  var m = mkMinta(x.fal, x.csop, x.fent, x.lyuk), S = mkSegit(x.fal, x.csop, x.lyuk, m);
  if (m >= 0) x.minta = m; else x.lyuk.mutat = S[1];
  zfSzol(x, S[0], true);
}
/* csak egy formát rakott ki, és mind megvan: „Hány zászló lesz összesen?” — számjegyekkel (a billentyűzet is jó) */
function zfKerd(L) {
  var x = L.f.zf;
  x.kerd = { ir: "", hiba: 0 }; x.rend = false; x.lyuk = null; x.minta = null; x.friss = null; x.uzen = "";
  x.sorok = ["Mindhárom formából kell minden szín.", "Hány zászló lesz összesen?"];
  hangCsilla(); jlRajz(); mondd(x.sorok.join(" "));
}
function zfSzamjegy(L, d) {
  var k = L.f.zf.kerd; if (L.f.zf.kesz) return;
  if (d === "x") k.ir = k.ir.slice(0, -1); else if (k.ir.length < 3) k.ir += d; else return;
  hangGomb(); jlRajz();
}
function zfSzamKesz(L) {
  var f = L.f, x = f.zf, k = x.kerd; if (!k.ir || x.kesz) return;
  if (+k.ir === mkOsszes(x.fal, x.mind)) { hangGomb(); zfIgaz(L); return; }
  x.tev++; k.hiba++;
  jlRossz("összesen " + k.ir, f.naplo);
  if (x.tev >= 3) x.vez = true;   /* a helyeken megszámolhatja, de ez már nem önálló megoldás */
  k.ir = ""; zfSzol(x, k.hiba === 1 ? "Minden formához ennyi szín jár." : "Számold meg a zászlók helyét!", true);
}
/* a rend-mutató és a RENDEZÉSI ELV (tervlap: kastely-zaszloterem-rendezesi-elv, D1–D5 A). Minden fal után elhangzik az elv-mondat
   („Mint a névsorban: előbb a felső csík dönt.”), és a csoportok eleje arany keretet kap:
     • rendben haladt (vagy végigvezettük): „Rendben haladtál! …” — egy lépés, a zászlók nem mozdulnak (D2);
     • össze-vissza, a játékban először: ⓪ repülés a csoportokba → az elv-mondat → csoportonként egy mondat;
     • össze-vissza, máskor: repülés, közben az elv-mondat.
   regi: a zászlók régi helye (null: nem repülnek) · h: melyik hely dönt (D3). Csak kép: a válasz már el van könyvelve. Koppintásra továbbmegy. */
function zfRendMutat(L, regi, kesz, h) {
  var f = L.f, x = f.zf, elv = mkElvMondat(x.fal, h), lep = [], el = function () { return JL === L && J && J.feladat === f; };
  if (!regi) lep.push({ d: { cs: 1e3, minden: true, h: h }, t: (x.vez ? "" : "Rendben haladtál! ") + elv });
  else if (J.zfRendVolt) lep.push({ d: { cs: -1, regi: regi }, t: elv });
  else {
    lep.push({ d: { cs: -1, regi: regi }, t: "Nézd, rendben kirakva nem marad ki egy sem!" }, { d: { cs: 1e3, minden: true }, t: elv });
    x.csop.forEach(function (g, i) { lep.push({ d: { cs: i }, t: mkRendMondat(x.fal, x.csop, i) }); });
  }
  if (regi) J.zfRendVolt = true;
  x.rend = true;
  (function lepes(i) {
    if (!el()) return;
    if (i >= lep.length) { x.demo = null; x.uzen = "Igaz!"; kesz(); return; }
    x.demo = lep[i].d; x.uzen = lep[i].t;
    jlRajz(); mondd(x.uzen);
    kcVar(f, x.demo.cs < 0 ? 3600 : x.uzen.length > 30 ? 4600 : 2800, function () { lepes(i + 1); });
  })(0);
}
/* ugyanez, ha egyforma csíkok közt van egy magányos: a zászlók az ő helye szerint állnak rendbe. A játékban először azt is megmutatja, mi történik egy oszlopban */
function zfEgyMutat(L, rendben, kesz) {
  var f = L.f, x = f.zf, F = x.fal, regi = zfRend(L).h, el = function () { return JL === L && J && J.feladat === f; };
  if (rendben) { F.egy = rendben; x.csop = mkCsoportok(x.mind, F); }   /* a gyerek saját rendje: az ő magányos csíkja szerint */
  x.rend = true; x.oszl = F.szin.length > 2;
  var lep = [{ d: { cs: -1, regi: regi }, t: rendben ? "Rendben haladtál!" : "Nézd, rendben kirakva nem marad ki egy sem!" }, { d: { cs: 1e3, minden: true }, t: mkEgyMondat(F) }];
  if (x.oszl && !J.zfEgyVolt) {
    var masik = F.szin.filter(function (c) { return c !== F.szin[0] && c !== F.egy; })[0];
    lep.push({ d: { cs: 0 }, t: "Itt a " + MK_SZIN[F.egy] + " marad, a " + MK_SZIN[masik] + " lép egyre lejjebb." }, { d: { cs: 1e3, minden: true }, t: "A két " + MK_SZIN[F.szin[0]] + " kitölti a többi helyet." });
    J.zfEgyVolt = true;
  }
  (function lepes(i) {
    if (!el()) return;
    if (i >= lep.length) { x.demo = null; x.uzen = "Igaz!"; kesz(); return; }
    x.demo = lep[i].d; x.uzen = lep[i].t; jlRajz(); mondd(x.uzen);
    kcVar(f, x.demo.cs < 0 ? 3600 : 4600, function () { lepes(i + 1); });
  })(0);
}
function zfIgaz(L) {
  var f = L.f, x = f.zf, t = vtTar("zaszlofal");
  if (!J.zfVolt) { J.zfVolt = true; t.jatek++; }
  vtKonyvel(t, { lep: x.fal.lep, kicsi: x.fal.kicsi, elsore: !x.tev, vezetett: !!x.vez }, MK_LEP_MAX);
  J.zfKicsi = x.vez ? x.fal.lep : 0;   /* végigvezetés után a következő fal ugyanerről a lépcsőről, kicsiben */
  ment();
  var egy = x.fal.egy ? { rend: x.vez ? null : mkEgyRend(x.fal, x.fent) } : null;
  var h = mkRendHely(x.fal, x.fent, x.csop), mutat = !x.vez && h < 0, regi = mutat ? zfRend(L).h : null;   /* a végigvezetés már megmutatta a rendet */
  if (h < 0 || x.vez) h = x.csop[0] ? x.csop[0].hely : 0;
  x.kesz = true; if (!mutat && !egy) x.rend = true; x.lyuk = null; x.minta = null; x.uzen = "Igaz!";
  hangCsilla(); mondd("Igaz!");
  var allVege = taModE() && taAllomasVege();   /* a jó válasz pillanatában kell eldönteni (az értékelés lépteti a számlálót) */
  jlJo("Igaz!", null, function (tovabb) {
    var veg = allVege ? function () { L.zfAll = true; if (taUtolso()) bhVege(L, tovabb); else bhAllomas(L, tovabb); } : tovabb;
    kcVar(f, mutat || egy ? 1400 : 1800, function () { if (egy) zfEgyMutat(L, egy.rend, veg); else zfRendMutat(L, regi, veg, h); });
  });
}
JELENETEK.zaszlofal = {
  kep: function (L) { var E = zfElr(L); return { vb: "0 0 " + E.w + " " + E.h, tabla: null, uni: E.uni }; },
  indit: function (L) { return bhBelep(L, "zaszloterem"); },
  utan: function (L) {   /* telefonon nincs hely az asztal mellett; a kérdésnél lejjebb áll, hogy a 3. sor elejét ne takarja */
    if (!L.uni) return; if (L.keskeny) { L.uni.style.display = "none"; return; }
    var u = zfElr(L).uni; jlUniAllit(u[0], L.f.zf.kerd ? 508 : u[1]);
  },
  rajz: function (L) { return bhRajz(L, zfRajz(L), "zaszloterem"); },
  katt: function (L, t) {
    var x = L.f.zf, v; if (x.kesz || !t.closest) return;
    if ((v = t.closest(".zf-vaszon"))) zfSzin(L, v.getAttribute("data-szin"));
    else if ((v = t.closest(".zf-szam"))) zfSzamjegy(L, v.getAttribute("data-n"));
    else if (t.closest(".zf-kesz")) zfSzamKesz(L);
    else if (t.closest(".zf-nincs")) zfNincs(L);
    else if (t.closest(".zf-most") && x.tort.length) { x.most = x.tort.pop(); hangGomb(); jlRajz(); }
  },
  bill: function (L, d) {
    var x = L.f.zf;
    if (x.fal.fajta === "szam" && !x.kesz) { if (d === "Backspace" && x.tort.length) { x.most = x.tort.pop(); hangGomb(); jlRajz(); return true; } if (x.fal.szin.indexOf(d) >= 0) { zfSzin(L, d); return true; } return false; }
    if (!x.kerd) return false; if (d === "Enter") zfSzamKesz(L); else zfSzamjegy(L, d === "Backspace" ? "x" : d); return true; },   /* fizikai billentyűk a kérdésnél és a számkártyáknál */
  gepi: function (L) {   /* a hiányzó zászlók darabonként, a végén „Nincs több!” (és a szám); rossz: a korai „Nincs több!”, illetve a rossz szám */
    var x = L.f.zf, F = x.fal, k = [], fent = x.fent.slice(), h, i, m, q, jegy = function (n) { return String(n).split("").map(function (d) { return '#jl-svg .zf-szam[data-n="' + d + '"]'; }).concat("#jl-svg .zf-kesz"); };
    if (x.kesz) return { katt: [] };
    if (x.kerd) { for (i = 0; i < x.kerd.ir.length; i++) k.push('#jl-svg .zf-szam[data-n="x"]'); return { katt: k.concat(jegy(mkOsszes(F, x.mind))) }; }
    for (i = 0; i < x.tort.length; i++) k.push("#jl-svg .zf-most");
    while ((h = mkHiany(x.csop, fent))) { m = mkUres(F); while (!mkKesz(F, m)) { q = mkKov(F, h.sor, m)[0]; k.push('#jl-svg .zf-vaszon[data-szin="' + q + '"]'); m = mkTesz(F, m, q); } fent.push(h.sor); }
    return { katt: k.concat("#jl-svg .zf-nincs", F.sor ? jegy(mkOsszes(F, x.mind)) : []), rossz: x.fent.length < x.mind.length ? "#jl-svg .zf-nincs" : null };
  }
};
