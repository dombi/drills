/* ============ 6j5h) 💰 SZÁMOLÓASZTAL — a Kincstár számkártyás képe és menete (1. kód-kör: 1–2. lépcső, 2027-01-02) ============
   Tervlap: terv/kastely-kincstar-tervlap.html, hangos minta: -stilusminta.html (✅ mind). A feladatok, a hibák oka és a végigvezetés mondatai a szamjegy.js-éi, a
   lépcsők a visszater.js-éi, a rajz a kincstar-rajz.js-é, a hang a kincstar-hang.js-é, a terem a kincstar.js-é; itt a KÉP és a MENET van (GEN.kincstar,
   JELENETEK.kincstar). Egy játék = 5 feladat. Fehér kártya = szám, sárga = számjegy, szürke = nem kell. Írni BILLENTYŰZETEN kell, képernyős számgomb nincs.
     ① elszórt kártyák, ugyanarról az asztalról három rövid kérdés (x.resz): hány szám · hány számjegy · hány 2-es számjegy; a kártyák végig látszanak, a
       testvérfeladatnál is; segítségnél a gyerek koppint: a szám számjegyeire válik szét, a 2-eseket ő keresi meg; alattuk gyűlik, amit már tud: „5 szám, 8 számjegy” · ② a gyerek leszedi, ami nem kell, a többi ládába csúszik, ezért nem számolhatja meg: 13 − 5
     • jó → „Igaz!” · 1. tévedés → egy kérdés a saját hibájához · 2. tévedés vagy „Segíts!” → VÉGIGVEZETÉS a saját számaival, a végén kimondja a módszert ·
       utána a TESTVÉRFELADAT, ②-nél kép nélkül (csak a két végszám)
     • kevés szöveg (szabálylista 16.): fajtánként az első egy-két feladat teljes mondat (t.tan számolja, gyerekenként), utána az adatok és egy rövid kérdés
   Segítséggel kijött válasz: az épülő darab jár, de lépcsőbe, jelvénybe nem számít (visszater.js). Zárt névtér. */
(function () {
var N = KIN_RAJZ, KI = N.KI, KZ = KASTELY_KOZOS, SJ = SZAMJEGY, E = ZT_RAJZ.eszkoz, PALYA = "kincstar", LILA = KI.lila, ZOLD = "#2f8757";
["#f3cf7a", "#f0b5a0", "#bfe0c4", "#c9b6ee"].forEach(function (c, i) { VS_SZIN[PALYA + (i + 1)] = { teto: c, csik: "#fff", sotet: "#6a4f7c", cimer: "💰" }; });

/* sorokra tördel, és egyforma hosszúra húzza őket: ne maradjon egyetlen szó az utolsó sorban */
function torSzep(t, w, fs) { var s = KZ.tor(t, w, fs), q, j; if (s.length < 2) return s; for (j = w - 10; j > w * .5; j -= 10) { q = KZ.tor(t, j, fs); if (q.length > s.length) break; s = q; } return s; }
/* a minták sorban jönnek, és a következő játék ott folytatja, ahol ez abbahagyta; a második körben a pár másik fele jön */
function minta(t, lep, kicsi) {
  var L = SJ.LEPCSO[lep][kicsi ? "kicsi" : "rendes"], k = lep + (kicsi ? "k" : ""), i; if (!t.mint || typeof t.mint !== "object") t.mint = {};
  i = +t.mint[k] || 0; t.mint[k] = i + 1; return L[i % L.length][Math.floor(i / L.length) % 2];
}
GEN.kincstar = function () {
  var t = vtTar(PALYA), max = SJ.lepMax(), terv = J.kincsTerv || (J.kincsTerv = vtTerv(t, 5, +palyaFelulir(PALYA).regi || 0)), regi = terv[Math.max(0, (J.allomasIdx || 1) - 1)] || 0;
  var T = t.testver && Array.isArray(t.testver.m) && SJ.testver(t.testver.lep, t.testver.m) ? t.testver : null;
  var lep = T ? T.lep : regi && regi < t.lep ? regi : Math.min(t.lep, max), pr = T ? 0 : Math.min(KZ.probaLep(), max); if (pr) lep = pr;
  var kicsi = T ? SJ.kicsiE(lep, T.m) : (pr || lep === t.lep) && !vtLep(t, lep).ut;   /* új gondolat első feladata: kicsi */
  var m = SJ.feladat(lep, kicsi, T ? T.m : minta(t, lep, kicsi)), volt = ((t.tan || {})[m.fajta] || 0), h = volt < (m.fajta === "hanyas" || m.fajta === "oldal" ? 1 : 2);
  var x = SJ.uj(m, !T || m.fajta === "asztal"), S = sorok(x, h), sz = S.join(" ").replace(/-ig (Hány)/, "-ig. $1"); x.hosszu = h; if (T) x.uzen = "Most egy ilyen egyedül!";
  return { csalad: "jelenet", jelenet: PALYA, kin: x, kartyaHTML: '<span class="bk-kerdes">' + sz + '</span>', szoveg: sz, felolvas: sz, helyes: m.e, joKiir: "Igaz!", keplet: "számjegyek", tipp: "", sajatHang: true,
           naplo: { tipus: PALYA, kerdes: "lépcső " + lep + (kicsi ? " kicsi" : "") + (T ? " testvér" : "") + " · " + m.m.join(" ") + " = " + m.e, forma: "j" } };
};
/* a feladat felirata; ② kép nélkül (testvérfeladat) nincs mit leszedni */
function sorok(x, hosszu) {
  var m = x.m, s = hosszu ? m.hosszu : m.rovid; if (m.fajta === "asztal") return [m.kerd[x.resz]];   /* legfeljebb öt szó: nem kell rövidebb */
  return hosszu && m.szedd && x.kep ? s.concat(m.szedd) : s;
}

/* ═════════════════ AZ ELRENDEZÉS ═════════════════
   Q.l: a kártyák { n, x, y, w, h } · Q.neg: a négyzet · Q.lada: [x, alja, méret] · Q.sav: ① füzet: a két sáv · fz: telefonon a füzet az alsó félben */
function hely(L) {
  var x = L.f.kin, m = x.m, k = L.keskeny, fz = k && sfAlul(), s = sorok(x, x.hosszu), asz = m.fajta === "asztal", fs = k ? (asz ? 18 : x.hosszu ? 16 : 20) : asz || !x.hosszu ? 27 : 23, sor = [];
  s.forEach(function (t) { sor = sor.concat(k && !asz ? KZ.tor(t, 290, fs) : [t]); });
  var szh = sor.length * fs * 1.18 + (k ? 12 : 16), szw = k ? 306 : Math.max(380, Math.min(720, Math.max.apply(null, sor.map(function (t) { return t.length; })) * fs * .52 + 48));
  var Q = { k: k, fz: fz, sor: sor, fs: fs, szal: [k ? 160 : 450, (k ? 5 : 8) + szh / 2, szw, szh], zene: k ? [345, 27] : [860, 42] }, y0 = k ? szh + (fz ? 20 : 34) : 132;
  Q.te = y0 - (k ? (fz ? 10 : 18) : 14); Q.y0 = y0; Q.l = []; Q.also = y0;
  if (x.kep || x.kesz && m.fajta !== "oldal" && x.seg) lapok(x, Q); else vegek(x, Q);
  var ufs = k ? 16.5 : x.uzen.length > 100 ? 19 : 21, us = x.uzen ? torSzep(x.uzen, k ? 330 : 610, ufs) : [], uh = us.length ? us.length * ufs * 1.18 + 16 : 0;
  Q.us = us; Q.ufs = ufs; Q.uh = uh; Q.uw = us.length ? Math.min(k ? 357 : 650, Math.max.apply(null, us.map(function (t) { return t.length; })) * ufs * .54 + 40) : 0;
  if (k) {
    Q.felul = x.kepl && x.kepl.length > 14;   /* hosszú művelet: telefonon a négyzet fölé kerül, mert mellette nem fér el */
    var g = Math.max(Q.also + 12 + (uh ? uh + 10 : 0), fz ? 0 : y0 + 210) + 25 + (Q.felul ? 26 : 0), mell = x.kepl && !Q.felul;
    Q.w = 375; Q.h = g + 46; Q.uzen = [187.5, Q.also + 10 + uh / 2]; Q.seg = [53, g, 90, 46, 18]; Q.kesz = [321, g, 94, 46, 18]; Q.neg = [mell ? 228 : 187.5, g, mell ? 62 : 74, 46]; Q.uni = [0, 0, .1];
  } else {
    Q.w = 900; Q.h = 520; Q.uzen = [366, Math.max(Q.also + 10 + uh / 2, 384)]; if (Q.uzen[1] + uh / 2 > 414) Q.uzen[1] = 414 - uh / 2;
    Q.seg = [116, 464, 132, 50, 22]; Q.kesz = [574, 464, 140, 50, 22]; Q.neg = [416, 458, 98, 62]; Q.uni = [792, 512, .84];
    if (m.fajta === "asztal" && x.resz === 1 && x.S && !x.kesz) { Q.neg[0] += 54; Q.kesz[0] += 54; }   /* hely kell a hosszú műveletnek: 3 + 1 + 2 + 2 + 1 + 2 = */
  }
  return Q;
}
/* kép nélkül: csak a két végszám (a füzetnél az első és az utolsó oldal) */
function vegek(x, Q) {
  var k = Q.k, m = x.m, w = k ? 84 : 104, h = k ? 74 : 96, y = Q.y0 + (k ? 20 : 30), X = k ? 187.5 : 450;
  Q.l = m.fajta === "oldal" ? [{ n: 1, x: X - 1.9 * w, y: y, w: w * .8, h: h * 1.05, lap: true }, { n: "?", x: X + 1.1 * w, y: y, w: w * .8, h: h * 1.05, lap: true }] : [{ n: m.p, x: X - 1.9 * w, y: y, w: w, h: h }, { n: m.u, x: X + .9 * w, y: y, w: w, h: h }];
  Q.pont = [X, y + h / 2]; Q.also = y + h * 1.05 + 12;
}
function lapok(x, Q) {
  var m = x.m, k = Q.k, n, i, X, y, o, l = Q.l, db, W, R, c, fz = Q.fz;
  if (m.fajta === "asztal") {   /* elszórva: kicsit ferdén, nem egy vonalban; telefonon két-három sorban */
    w = k ? [0, 50, 92, 136] : [0, 76, 118, 170]; var hz = k ? 14 : 26, hm = k ? (fz ? 48 : 58) : 104, sk, sz, sorol = function (max) { var S1 = [[]], Z = [-hz]; m.t.forEach(function (q, j) { var v = w[m.jegy[j]]; if (S1[S1.length - 1].length && Z[Z.length - 1] + v + hz > max) { S1.push([]); Z.push(-hz); } S1[S1.length - 1].push(j); Z[Z.length - 1] += v + hz; }); return [S1, Z]; };
    sk = sorol(k ? 351 : 840); for (i = k ? 341 : 0; i > 150 && (n = sorol(i))[0].length === sk[0].length; i -= 10) sk = n; sz = sk[1]; sk = sk[0];   /* egyforma sorok: ne maradjon egy kártya magában */
    y = Q.y0 + (k ? 6 : 24); i = 0;
    sk.forEach(function (q, s1) { X = (k ? 187.5 : 450) - sz[s1] / 2; q.forEach(function (j) { var v = w[m.jegy[j]]; l.push({ n: m.t[j], x: X, y: y + [10, 26, 2, 20, 6, 14][j] * (k ? .3 : 1), w: v, h: hm, r: [-3, 2.5, -2, 3, -2.5, 2][j] * (k ? .7 : 1) }); X += v + hz; }); y += hm + (k ? 30 : 24); });
    y += k ? -4 : 30; Q.ossz = y + (k ? 15 : 18); Q.also = Q.ossz + (k ? 4 : 8);
  } else if (m.fajta === "szj") {
    db = m.N; n = k ? (fz ? (db > 12 ? 7 : 6) : db > 12 ? 5 : 4) : db <= 10 ? db : Math.ceil(db / 2); R = Math.ceil(db / n);
    var w1 = k ? (fz ? 36 : n > 4 ? 44 : 50) : 54, w2 = k ? (fz ? (n > 6 ? 46 : 54) : n > 4 ? 62 : 74) : 80, kz = k ? (fz ? 5 : n > 4 ? 8 : 13) : 12, h = k ? (fz ? 44 : n > 4 ? 50 : 56) : R > 1 ? 62 : 74, ks = k ? 21 : 26;
    y = Q.y0 + (k ? 8 : R > 1 ? 10 : 46);
    for (i = 0; i < R; i++) {
      var s = []; for (c = m.p + i * n; c < m.p + (i + 1) * n && c <= m.u; c++) s.push(c);
      W = s.reduce(function (a, q) { return a + (q < 10 ? w1 : w2) + kz; }, -kz); X = (k ? 187.5 : 450) - W / 2;
      s.forEach(function (q) { var w = q < 10 ? w1 : w2; l.push({ n: q, x: X, y: y, w: w, h: h }); X += w + kz; }); y += h + ks;
    }
    Q.also = y - ks + (x.S > 2 || x.kesz && x.seg ? 20 : 4);
  } else if (m.fajta === "hanyas") {   /* sorok = tízesek, oszlopok = egyesek: a keresett számjegy egy sorban és egy oszlopban áll; telefonon egy tízes két sor */
    o = k ? 5 : 10; var t0 = Math.floor(m.p / o), sdb = Math.floor(m.u / o) - t0 + 1, px = k ? 71 : 80, w = k ? 62 : 70, hh = k ? (fz ? 36 : 42) : sdb > 2 ? 44 : 60, py = hh + (k ? (fz ? 15 : 17) : sdb > 2 ? 18 : 20);
    X = (k ? 187.5 : 450) - (px * o - (px - w)) / 2; y = Q.y0 + (k ? 6 : sdb > 2 ? 4 : 12);
    for (n = m.p; n <= m.u; n++) l.push({ n: n, x: X + n % o * px, y: y + (Math.floor(n / o) - t0) * py, w: w, h: hh });
    Q.also = y + sdb * py;
  } else if (m.fajta === "oldal") {
    y = Q.y0 + (k ? 6 : 10); var lh = k ? (fz ? 44 : 54) : 76; w = k ? 48 : 50; c = k ? 68 : 74;
    for (n = 1; n < 13; n++) {
      if (k) { i = n < 6 ? [0, n - 1, 5] : n < 10 ? [1, n - 6, 4] : [2, n - 10, 3]; db = n < 10 ? w : c; W = i[2] * (db + 10) - 10 + (n > 9 ? 34 : 0); l.push({ n: n, x: 187.5 - W / 2 + i[1] * (db + 10), y: y + i[0] * (lh + 9), w: db, h: lh, lap: true }); }
      else { X = n < 10 ? 42 + (n - 1) * 58 : 42 + 522 + (n - 10) * 82; l.push({ n: n, x: X, y: y, w: n < 10 ? w : c, h: lh, lap: true }); }
    }
    i = l[11]; Q.pont = [i.x + i.w + (k ? 20 : 26), i.y + lh / 2];
    y = i.y + lh + (k ? 10 : 14); h = k ? (fz ? 42 : 50) : 66; Q.sav = k ? [[12, y, 166, h], [186, y, 177, h]] : [[42, y, 514, h], [564, y, 294, h]]; Q.also = y + h + 2;
  } else {
    n = k ? (fz ? 8 : 5) : m.u; px = k ? (fz ? 45 : 69) : Math.min(66, 850 / m.u); w = px - (k ? (fz ? 5 : 11) : 9); hh = k ? (fz ? 38 : 44) : 72; py = hh + (k ? 18 : 0); R = Math.ceil(m.u / n);
    X = (k ? 187.5 : 450) - (px * n - (px - w)) / 2; y = Q.y0 + (k ? 6 : 4);
    for (i = 0; i < m.u; i++) l.push({ n: i + 1, x: X + i % n * px, y: y + Math.floor(i / n) * py, w: w, h: hh });
    y += (R - 1) * py + hh; c = k ? .7 : .78;
    if (!k) { i = (l[m.nem].x + l[m.veg - 1].x + w) / 2; i = Math.max(140, Math.min(700, i)); } else i = 187.5;
    Q.lada = [i, y + (k ? 18 : 25) + 122 * c, c]; Q.also = x.lada ? Q.lada[1] + 6 : k ? y + 8 : Q.lada[1] - 30; if (k && x.lada === 1 && !x.kesz && x.h < 3) Q.also = Q.lada[1] + 4;
  }
}

/* ═════════════════ A RAJZ ═════════════════ */
var HATTER = {};
function hatter(k, te) {   /* mézszínű kőfal és a posztós asztal; a kép két szélén, fölül és alul is folytatódik */
  var W = k ? 375 : 900, X = k ? 88 : 660, K = k ? "k" : "t";
  if (!HATTER[K]) HATTER[K] = '<g transform="translate(' + -X + ',-200)">' + N.mezko(0, 0, W + 2 * X, 340, 46, 91) + '</g><rect x="' + -X + '" y="-200" width="' + (W + 2 * X) + '" height="340" fill="#fffaf0" opacity=".38"/>';
  return '<g pointer-events="none">' + HATTER[K] + '<rect x="' + -X + '" y="' + te + '" width="' + (W + 2 * X) + '" height="1400" fill="#d3dbf8"/><rect x="' + -X + '" y="' + te + '" width="' + (W + 2 * X) + '" height="400" fill="url(#ta-kin-Posz)"/>' +
    E.P("M" + -X + " " + (te - 7) + " H" + (W + X) + " V" + (te + 7) + " H" + -X + "Z", KI.fa, 2) + E.L("M" + -X + " " + (te + 15) + " H" + (W + X), E.ARANY, 3, .9) + '</g>';
}
function gomb(g, t, sz, sotet) {
  return '<g class="ka-gomb" data-t="' + t + '" role="button" transform="translate(' + g[0] + ' ' + pcF(g[1]) + ')"><rect x="' + -g[2] / 2 + '" y="' + -g[3] / 2 + '" width="' + g[2] + '" height="' + g[3] + '" rx="13" fill="' + (sotet ? "#8a5fb0" : "#fffaf0") + '" stroke="' + (sotet ? "#5a3f78" : "#8a5fb0") + '" stroke-width="2.6"/>' +
    N.betu(sz, 0, g[4] * .34, g[4], sotet ? "#fff" : "#5a3f66", 600) + '</g>';
}
function zeneGomb(Q) {
  var van = KINHANG.zene.van();
  return '<g class="ka-gomb" data-t="zene" role="button" aria-label="' + (van ? "Zene kikapcsolása" : "Zene bekapcsolása") + '" transform="translate(' + Q.zene[0] + ' ' + Q.zene[1] + ') scale(' + (Q.k ? .84 : 1) + ')"><circle r="30" fill="transparent"/><circle r="23" fill="#fff6e2" stroke="#8a5a2a" stroke-width="2.6"/><g' + (van ? "" : ' opacity=".38"') + '><path d="M-5 9V-10L10 -14V5" fill="none" stroke="#5a3350" stroke-width="3.4" stroke-linejoin="round"/><ellipse cx="-8.6" cy="9.6" rx="5" ry="4" fill="#5a3350"/><ellipse cx="6.4" cy="5.6" rx="5" ry="4" fill="#5a3350"/></g>' +
    (van ? "" : '<path d="M-13 -13L13 13" stroke="#d2496b" stroke-width="4.4" stroke-linecap="round"/>') + '</g>';
}
function villog(c, k) { var t = k ? 3.5 : 5; return '<rect class="kin-lukt2" x="' + (c.x - t) + '" y="' + (c.y - t) + '" width="' + (c.w + 2 * t) + '" height="' + (c.h + 2 * t) + '" rx="13" fill="none" stroke="' + LILA + '" stroke-width="4" pointer-events="none"/>'; }
function egyKartya(c, o) { return N.szk(c.x, c.y, c.w, c.h, String(c.n), { m: Math.min(c.h * .55, c.w * (String(c.n).length > 1 ? .56 : .72)), c: o && o.c, cl: o && o.cl }); }
/* a szám számjegyei egymás mellett; kell(j): a j. számjegy sárga-e, különben halvány (② az egyik helyet nézzük) */
function szetKartya(c, kell, valik) {
  var t = String(c.n), w = (c.w - 4 * (t.length - 1)) / t.length, m = Math.min(c.h * .55, w * .84), s = "", j;
  for (j = 0; j < t.length; j++) s += N.szk(c.x + j * (w + 4), c.y, w, c.h, t.charAt(j), { m: m, c: kell && !kell(j) ? KI.szurke : KI.sarga, cl: valik ? (t.length > 1 ? "kin-valik" + j : "kin-ugrik") : "" });
  return s;
}
function lapRajz(c) { var v = Math.min(12, c.w * .22); return E.P("M" + c.x + " " + c.y + " H" + (c.x + c.w - v) + " L" + (c.x + c.w) + " " + (c.y + v) + " V" + (c.y + c.h) + " H" + c.x + "Z", "#fffdf8", 2.2, "#6a4a6a") + E.P("M" + (c.x + c.w - v) + " " + c.y + " V" + (c.y + v) + " H" + (c.x + c.w) + "Z", "#e9dfd0", 1.6, "#6a4a6a"); }
function kartyak(x, Q) {
  var m = x.m, k = Q.k, s = "", J0 = SJ.jelol(x), db = 0, j, v = x.ujszet, uj = x.erk === 1;
  if (!x.erk) return "";   /* még nem érkeztek meg */
  Q.l.forEach(function (c, i) {
    var g = "", kopp = false, al = "", szin = LILA;
    if (!x.kep && !(x.kesz && m.fajta !== "oldal" && x.seg)) g = c.lap ? lapRajz(c) + N.betu(c.n, c.x + c.w / 2, c.y + c.h * .62, c.h * .4, c.n === "?" ? LILA : "#3f3260") : egyKartya(c);
    else if (m.fajta === "asztal") {
      var nyit = x.szet[c.n] || x.kesz, A0 = 1000 + i * 10; kopp = x.resz === 1 && x.S === 1 && !x.szet[c.n]; szin = x.kesz ? ZOLD : LILA;
      if (!nyit) { g = egyKartya(c); if (!x.resz && x.h > 1) al = i + 1; }
      else {
        g = asztalKartya(x, c, A0, v === c.n || v === true, J0, k, szin); if (x.resz === 1) { if (x.S === 2 && x.h) for (j = 0; j < m.jegy[i]; j++) g += N.betu(++db, c.x + (j + .5) * c.w / m.jegy[i], c.y + c.h + (k ? 15 : 20), k ? 14 : 18, szin); else al = m.jegy[i]; }
      }
      if (al !== "") { g += N.betu(al, c.x + c.w / 2, c.y + c.h + (k ? 15 : 20), k ? 15 : 20, szin); al = ""; }
      if (kopp && c.n === J0 && !x.fut && x.erk === 2) g += villog(c, k);
      g = '<g transform="rotate(' + c.r + ' ' + pcF(c.x + c.w / 2) + ' ' + pcF(c.y + c.h / 2) + ')">' + g + '</g>';
    } else if (m.fajta === "szj") {
      var mind = x.kesz || x.S === 4 && x.h > 1; g = mind || x.szet[c.n] ? szetKartya(c, null, v === c.n || v === true) : egyKartya(c); kopp = x.S === 1 && !x.szet[c.n];
      if (x.S === 3 && x.h > 1 && c.n > 9 && !x.kesz) al = c.n - 9;
      else if ((x.S > 2 && (x.S > 3 || x.h < 2) || x.kesz && x.seg) && (x.szet[c.n] || mind || (c.n > 9 ? x.S > 3 : x.egyOk))) al = c.n > 9 ? 2 : 1;   /* alatta: hány számjegyből áll; ami egyszer kiderült, a végéig látszik */
      if (x.kesz) szin = ZOLD;
    } else if (m.fajta === "hanyas") {
      var nyitva = x.S > 1 || x.kesz, d = String(c.n), tiz = function (j) { return d.length > 1 && !j; }, jo = function (j) { return +d.charAt(j) === m.j; }, latszik = function (j) { return x.kesz || x.S === 4 ? jo(j) : x.S === 2 ? tiz(j) : !tiz(j); };
      if (nyitva) {
        g = szetKartya(c, latszik, v === c.n || v === true); szin = x.kesz ? ZOLD : LILA;
        if (x.kesz && x.seg || x.h > 1) for (j = 0; j < d.length; j++) if (jo(j) && latszik(j)) g += N.betu(++db, c.x + (d.length > 1 ? (j + .5) * c.w / 2 : c.w / 2), c.y + c.h + (k ? 13 : 16), k ? 13 : 16, szin);
      } else g = egyKartya(c); kopp = x.S === 1;
    } else if (m.fajta === "oldal") {
      var sz = x.szet[c.n] || x.S > 1 && c.n < 10 || x.kesz, b = { n: c.n, w: c.n < 10 ? c.w * .58 : c.w * .78, h: c.h * .56 }; b.x = c.x + (c.w - b.w) / 2; b.y = c.y + c.h * .3;
      g = lapRajz(c) + (sz ? szetKartya(b, null, v === c.n || v === true) : N.betu(c.n, c.x + c.w / 2, c.y + c.h * .68, c.h * .36)); kopp = x.S === 1 && !x.szet[c.n];
    } else {
      var ki = m.nk.indexOf(c.n) >= 0, bent = x.lada && !x.kesz && x.h < 3, le = x.levett[c.n];
      if (ki) g = '<rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="' + c.h + '" rx="9" fill="#ffffff" fill-opacity=".28" stroke="#8f9ccc" stroke-width="2" stroke-dasharray="6 6"/>' + N.betu(c.n, c.x + c.w / 2, c.y + c.h * .63, c.h * .36, "#8a94bd");
      if (ki && le && x.esik === c.n) g += '<g class="kin-leesik">' + egyKartya(c) + '</g>';
      else if (ki ? !le : !bent || x.lada === "be") {
        var csusz = x.lada === "be" ? ' class="kin-ladaba" style="--dx:' + pcF((Q.lada[0] - c.x - c.w / 2) * (.72 + .1 * (i % 3))) + 'px;--dy:' + pcF(Q.lada[1] - 54 * Q.lada[2] - c.y - c.h / 2) + 'px;animation-delay:' + (i - m.nem) * 80 + 'ms"' : x.lada === 1 && x.vissza ? ' class="kin-suhan" style="animation-delay:' + (i - m.nem) * 110 + 'ms"' : "";
        g += "<g" + csusz + ">" + egyKartya(c, { c: x.lada === 1 ? KI.sarga : KI.feher }) + "</g>"; kopp = !x.lada;
      }
      if (x.kesz && !ki) { al = c.n - m.nem; szin = ZOLD; }
      if (x.lada === 1 && bent && c.n === m.u && (!ki || x.h)) g += '<rect' + (x.h === 1 ? ' class="kin-lukt2"' : '') + ' x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="' + c.h + '" rx="9" fill="#ffffff" fill-opacity=".4" stroke="' + LILA + '" stroke-width="' + (x.h ? 3 : 1.8) + '"/>' + N.betu(c.n, c.x + c.w / 2, c.y + c.h * .63, c.h * .42, LILA);   /* az utolsó kártya helye látszik: 1, 2 … 9 */
    }
    if (al !== "") g += N.betu(al, c.x + c.w / 2, c.y + c.h + (k ? 14 : 20), k ? 14 : 18, szin);
    var ut = uj || x.megy ? ' style="animation-delay:' + (x.megy ? i * 30 : i * 75) + 'ms"' : "";
    s += '<g class="kin-k' + (kopp ? " kin-kopp" : "") + (uj ? " kin-suhan" : x.megy ? " kin-szall" : "") + '"' + ut + ' data-n="' + c.n + '"' + (kopp ? ' role="button" aria-label="' + c.n + '"' : "") + '>' + (kopp ? '<rect x="' + (c.x - 4) + '" y="' + (c.y - 4) + '" width="' + (c.w + 8) + '" height="' + (c.h + 8) + '" fill="transparent"/>' : "") + g + (c.n === J0 && !x.fut && x.erk === 2 && m.fajta !== "asztal" ? villog(c, k) : "") + '</g>';
  });
  if (x.lada === 1 && !x.kesz && x.h < 3) { var a = Q.l[m.nem - 1], b = Q.l[m.u - 1]; s += N.betu("…", (a.x + a.w / 2 + b.x + b.w / 2) / 2, (a.y + b.y) / 2 + a.h * .6, k ? 30 : 40, "#8a94bd"); }   /* 1, 2 … 9: a többi a ládában van */
  if (Q.pont) s += N.betu("…", Q.pont[0], Q.pont[1] + 8, k ? 28 : 40);
  return s;
}
/* ① a szétvált szám: sárga számjegyek; a 3. kérdésnél ezekre lehet koppintani: a megtalált lila keretet és sorszámot kap, ami nem az, kiszürkül */
function asztalKartya(x, c, A0, valik, J0, k, szin) {
  var m = x.m, t = String(c.n), w = (c.w - 4 * (t.length - 1)) / t.length, s = "", j, sz, jo, kod, d, keres = x.resz === 2 && !x.kesz;
  for (j = 0; j < t.length; j++) {
    kod = A0 + j; jo = +t.charAt(j) === m.j; d = { x: c.x + j * (w + 4), y: c.y, w: w, h: c.h }; sz = keres && x.talalt[kod] || x.kesz && jo;
    s += '<g class="kin-k' + (keres && x.S === 1 && !x.talalt[kod] ? ' kin-kopp" role="button" aria-label="' + t.charAt(j) : "") + '" data-n="' + kod + '">' + N.szk(d.x, d.y, w, c.h, t.charAt(j), { m: Math.min(c.h * .55, w * .84), c: x.kesz && !jo || keres && (x.kizart[kod] || x.S === 2 && !jo) ? KI.szurke : KI.sarga, cl: valik ? (t.length > 1 ? "kin-valik" + (j ? 1 : 0) : "kin-ugrik") : "" }) +
      (sz ? '<rect x="' + d.x + '" y="' + d.y + '" width="' + w + '" height="' + c.h + '" rx="' + Math.min(10, w * .2) + '" fill="none" stroke="' + szin + '" stroke-width="3.6"/>' + N.betu(x.kesz ? sorszam(m, c.n, j) : x.talalt[kod], d.x + w / 2, c.y + c.h + (k ? 15 : 20), k ? 15 : 20, szin) : "") + (kod === J0 ? villog(d, k) : "") + '</g>';
  }
  return s;
}
function sorszam(m, n, j) { var i, q, t, db = 0; for (i = 0; i < m.N; i++) for (t = String(m.t[i]), q = 0; q < t.length; q++) { if (+t.charAt(q) === m.j) db++; if (m.t[i] === n && q === j) return db; } return db; }
/* ami már kiderült, a kártyák alatt gyűlik: 5 szám, 8 számjegy, köztük 3 darab 2-es */
function osszeg(x, Q) {
  var m = x.m, t = []; if (m.fajta !== "asztal" || !x.erk || x.megy) return ""; if (x.resz || x.kesz) t.push(m.N + " szám"); if (x.resz > 1 || x.kesz) t.push(m.D + " számjegy"); if (x.kesz) t.push("köztük " + m.J + " darab " + SJ.ragok.as(m.j));
  return t.length ? N.betu(t.join(", "), Q.k ? 187.5 : 450, Q.ossz, Q.k ? 15.5 : 25, x.kesz ? ZOLD : "#3f3260", 600) : "";
}
/* füzet: az első 9 oldal és a többi, külön sávban; a sáv akkor telik meg, amikor a gyerek kiszámolta */
function savok(x, Q) {
  var m = x.m, k = Q.k; if (!Q.sav || x.S < 2 && !x.kesz) return "";
  return [[x.S > 2 || x.kesz, "9 számjegy", "9 oldal"], [x.S > 3 || x.kesz, m.M + " számjegy", x.S > 4 || x.kesz ? m.K + " oldal" : "? oldal"]].map(function (q, i) {
    var b = Q.sav[i], X = b[0] + b[2] / 2, fs = k ? 15.5 : 21, t = q[0] ? [q[1], q[2]] : i && x.S < 3 ? [] : ["? számjegy"];
    return '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="11" fill="' + (q[0] ? KI.sarga : "#ffffff") + '" fill-opacity="' + (q[0] ? 1 : .45) + '" stroke="#6a4a6a" stroke-width="2"/>' + t.map(function (z, j) { return N.betu(z, X, b[1] + b[3] / 2 + fs * .35 + (t.length > 1 ? (j ? 1 : -1) * fs * .62 : 0), fs); }).join("");
  }).join("");
}
/* ② a kártyák ládája, a Kincstár ládájának színeivel; (0,0) = az alja közepén; ny: nyitva */
function ladaHat(Z) { return '<g transform="translate(' + pcF(Z[0]) + ' ' + pcF(Z[1]) + ') scale(' + Z[2] + ')"><ellipse cx="0" cy="2" rx="112" ry="9" fill="#3f2f6a" opacity=".2"/>' + E.P("M-98 -62 C-102 -108 -84 -122 -58 -122 H58 C84 -122 102 -108 98 -62Z", KI.fa, 2.4) + E.P("M-88 -62 C-90 -100 -76 -112 -54 -112 H54 C76 -112 90 -100 88 -62Z", KI.bor, 1.9) + E.T("M-96 -62 H96 L90 -40 H-90Z", "#4a2432") + '</g>'; }
function ladaElol(Z, jel, ny) {
  var s = '<g transform="translate(' + pcF(Z[0]) + ' ' + pcF(Z[1]) + ') scale(' + Z[2] + ')">' + (ny ? "" : '<ellipse cx="0" cy="2" rx="112" ry="9" fill="#3f2f6a" opacity=".2"/>') + E.P("M-98 -60 H98 L94 -6 C94 0 90 2 86 2 H-86 C-90 2 -94 0 -94 -6Z", KI.fa, 2.4) + E.L("M-96 -40 H96 M-95 -19 H95", "#6a3f2a", 1.5, .5) + E.F("M-90 -50 H84 M-88 -30 H80", 2, .35);
  s += [-62, 62].map(function (q) { return E.P("M" + (q - 9) + " 2 V-60 H" + (q + 9) + " V2Z", E.ARANY, 1.9) + E.F("M" + (q - 4) + " -54 V-6", 2, .7); }).join("");
  if (!ny) s += '<g class="' + (jel === "csuk" ? "kin-fedel" : "") + '">' + E.P("M-102 -60 C-106 -98 -86 -114 -58 -114 H58 C86 -114 106 -98 102 -60Z", E.mix(KI.fa, "#ffffff", .12), 2.4) + E.F("M-92 -74 C-90 -96 -78 -106 -54 -107 H20", 3, .6) + [-62, 62].map(function (q) { return E.P("M" + (q - 9) + " -60 V-113 H" + (q + 9) + " V-60Z", E.ARANY, 1.9) + E.F("M" + (q - 4) + " -106 V-66", 2, .7); }).join("") + '</g>';
  s += E.P("M-106 -68 H106 V-54 H-106Z", E.ARANY, 2) + E.F("M-98 -64 H92", 2, .8);
  return s + (jel === "?" ? E.P(E.El(0, -34, 23, 23), "#fff6e2", 2.2) + N.betu("?", 0, -22, 34, LILA) : E.P("M-14 -72 H14 V-46 C14 -36 6 -33 0 -30 C-6 -33 -14 -36 -14 -46Z", E.mix(E.ARANY, "#ffffff", .2), 1.9) + E.T(E.El(0, -57, 4, 4) + "M-2 -56 H2 L3.6 -42 H-3.6Z", "#6a3f2a")) + '</g>';
}
function negyzet(x, Q) {   /* ide írja a választ; alatta, mit számol; mellette, ha már ott tart, a művelet */
  var B = Q.neg, k = Q.k, ir = SJ.irhat(x) && !x.fut, v = x.kesz ? String(x.m.e) : x.be, fs = B[3] * .64, mit = x.m.fajta === "tol" ? (x.lada ? "kártya" : "szám") : x.m.fajta === "asztal" ? ["szám", "számjegy", SJ.ragok.as(x.m.j)][x.resz] : x.m.fajta === "oldal" && (!x.S || x.S === 5 || x.S === 4 && x.h !== 1 || x.kesz) ? "oldal" : x.m.fajta === "hanyas" ? SJ.ragok.as(x.m.j) : x.S === 3 && x.m.fajta === "szj" && !x.kesz ? "szám" : "számjegy";
  var s = '<g pointer-events="none"' + (ir || x.kesz ? "" : ' opacity=".45"') + '><rect' + (ir && !x.be ? ' class="kin-lukt2"' : "") + ' x="' + (B[0] - B[2] / 2) + '" y="' + pcF(B[1] - B[3] / 2) + '" width="' + B[2] + '" height="' + B[3] + '" rx="11" fill="#fffef9" stroke="' + (x.kesz ? "#3f9a5a" : "#d8a21e") + '" stroke-width="3.4"/>' + N.betu(v, B[0], B[1] + fs * .36, fs, x.kesz ? "#2f8a4b" : "#3f3260", 600) + N.betu(mit, B[0], B[1] + B[3] / 2 + (k ? 15 : 20), k ? 13.5 : 18, "#4a3a6e", 600);
  if (x.kepl) s += '<text x="' + (Q.felul ? 187.5 : B[0] - B[2] / 2 - (k ? 7 : 12)) + '" y="' + pcF(Q.felul ? B[1] - 35 : B[1] + (k ? 7 : x.kepl.length > 14 ? 8 : 11)) + '" text-anchor="' + (Q.felul ? "middle" : "end") + '" font-family="Fredoka,sans-serif" font-weight="700" font-size="' + (k ? (Q.felul ? 20 : x.kepl.length > 9 ? 16 : 19) : x.kepl.length > 14 ? 23 : x.kepl.length > 9 ? 28 : 32) + '" fill="' + (x.kesz ? ZOLD : "#3f3260") + '">' + x.kepl + '</text>';
  return s + '</g>';
}
/* a művelet a négyzet mellett épül fel: csak az áll ott, amit a gyerek már kiszámolt, de az a végéig látszik */
function keplet(x) {
  var m = x.m, f = m.fajta, S = x.S;
  if (f === "asztal") return x.resz === 1 && S && !x.mell && !x.kesz ? m.t.map(function (n, i) { return x.szet[n] ? m.jegy[i] : 0; }).filter(Boolean).join(" + ") + (S === 2 ? " =" : Object.keys(x.szet).length ? " +" : "") : "";   /* 1 + 2 + 2 … */
  if (x.kesz) return f === "tol" ? (x.kep || x.seg ? m.keplet : "") : x.seg && S > 0 ? m.keplet : "";
  if (x.mell) return "";   /* most egy mellékkérdésre ír választ */
  if (f === "tol") return x.h > 1 && x.lada === 1 ? m.keplet : "";
  if (f === "szj") return S === 4 && x.egyOk ? m.E + " + " + m.K + " · 2 =" : "";
  if (f === "hanyas") return S === 3 ? m.T + " +" : S === 4 ? m.keplet : "";
  return S === 3 && x.h ? m.D + " − 9 =" : S === 4 && x.h > 1 ? m.M + " : 2 =" : S === 5 && x.h ? m.keplet : "";
}
function rajz(L) {
  var x = L.f.kin; x.kepl = keplet(x);
  var Q = hely(L), k = Q.k, tol = x.m.fajta === "tol" && x.kep && x.erk, ny = x.lada === "be" || x.lada === 1 && (x.h > 2 || x.kesz), s = hatter(k, Q.te);
  if (tol && x.lada && ny) s += '<g pointer-events="none">' + ladaHat(Q.lada) + '</g>';
  s += kartyak(x, Q) + '<g pointer-events="none">' + savok(x, Q) + (tol && x.lada ? ladaElol(Q.lada, x.lada === "csuk" ? "csuk" : ny ? "" : "?", ny) : "") + osszeg(x, Q) + (x.ujkerd ? '<g class="kin-ugrik">' : "<g>") + KZ.tabla(Q.szal[0], Q.szal[1], Q.szal[2], Q.szal[3], Q.sor, Q.fs, "#fffaf0") + "</g>"; x.ujkerd = false;
  if (x.uzen) s += KZ.tabla(Q.uzen[0], pcF(Q.uzen[1]), Q.uw, Q.uh, Q.us, Q.ufs, "#fff3c8");
  s += '</g>' + negyzet(x, Q);
  if (!x.kesz) s += (x.S && x.h > 3 ? "" : gomb(Q.seg, "seg", "Segíts!")) + gomb(Q.kesz, "kesz", "Kész ✓", 1); else if (x.seg) s += gomb(Q.kesz, "tovabb", "Tovább ▶", 1);
  s += zeneGomb(Q); x.ujszet = 0; x.vissza = false;
  return s + ZT_RAJZ.defs() + N.defs();
}

/* ═════════════════ A MENET ═════════════════ */
function ido(ms) { return window.__UC_GYORS ? 0 : lkCsokkent() ? Math.min(ms, 250) : ms; }
function kesobb(L, ms, fn) { setTimeout(function () { if (JL === L) fn(); }, ido(ms)); }
function szol(L, t) { var x = L.f.kin; x.be = ""; x.uzen = t; jlRajz(); if (t) mondd(t); jlFokusz(); }
function erkezik(L) {   /* a kártyák egymás után suhannak be */
  var x = L.f.kin, n, i; x.erk = 1; jlRajz(); n = x.kep ? hely(L).l.length : 2; for (i = 0; i < n; i++) KINHANG.szol("suhog", null, i * .075);
  kesobb(L, n * 75 + 430, function () { if (x.erk === 1) { x.erk = 2; if (!x.kesz) jlRajz(); } });
}
function segit(L) {
  var x = L.f.kin, volt = x.kep, asz = x.m.fajta === "asztal", db = Object.keys(x.szet).length, t = SJ.segit(x); if (x.seg) { L.f.vezet = true; J.allomasHibatlan = false; }   /* „Segíts!” után sem számít elsőre jónak (csillámpor, „Hibátlan állomás” jelvény) */
  if (asz ? Object.keys(x.szet).length > db : x.S === 4 && x.h > 1 || x.lada === 1 && x.h === 3) { x.ujszet = true; x.vissza = true; KINHANG.szol(x.lada ? "suhog" : "valik"); }
  if (!volt && x.kep) { x.be = ""; x.uzen = t; mondd(t); erkezik(L); return; }
  szol(L, t);
}
function nyom(L, t) {
  var x = L.f.kin; if (t === "zene") { hangGomb(); KINHANG.zene.valt(); jlRajz(); return; }
  if (x.kesz || x.fut) return;
  if (t === "seg") { hangGomb(); segit(L); return; }
  if (t === "kesz") { bekuld(L); return; }
  if (!SJ.irhat(x)) return;
  if (t === "torol") x.be = x.be.slice(0, -1); else if (x.be.length < 3) x.be = x.be === "0" ? t : x.be + t; else return;
  hangGomb(); jlRajz();
}
function bekuld(L) {
  var x = L.f.kin, v = parseInt(x.be, 10), egyedul = !x.seg, r; hangGomb();
  if (!SJ.irhat(x)) { szol(L, x.m.fajta === "tol" ? SJ.valasz(x, -1).uz : x.uzen); return; }   /* most koppintani kell */
  if (x.be === "") { szol(L, "Írd be a számot a négyzetbe!"); return; }
  r = SJ.valasz(x, v);
  if (r && r.igaz) { igaz(L); return; }
  if (r && r.jo) { KINHANG.szol("erme"); if (!r.ujkerd) { szol(L, r.uz); return; }
    L.f.felolvas = L.f.szoveg = sorok(x, 1)[0]; x.ujkerd = true; x.be = ""; x.uzen = "Igaz!"; jlRajz(); mondd(r.uz); jlFokusz(); return; }   /* fölül cserélődik a kérdés; a „Halld újra” is ezt mondja */
  if (egyedul) { x.tev++; jlRossz(String(v), L.f.naplo); }   /* a végigvezetés kérdéseinél a tévedés nem számít hibának */
  if (r) szol(L, r.uz); else segit(L);
}
function koppint(L, n, el) {
  var x = L.f.kin; if (x.kesz || x.fut) return;
  var r = SJ.kopp(x, n); if (!r) return;
  if (r.raz) { KINHANG.szol("koppan"); szol(L, r.uz); var e = L.svg.querySelector('.kin-k[data-n="' + n + '"]'); if (e) e.classList.add("kin-raz"); return; }
  if (r.le) {   /* ② leesik, ami nem kell */
    KINHANG.szol("suhog"); x.esik = n; x.uzen = ""; x.sugott = false; jlRajz();
    if (r.mind) { x.fut = true; kesobb(L, 650, function () { ladaba(L); }); }
    return;
  }
  x.ujszet = x.m.fajta === "hanyas" ? true : n; KINHANG.szol(r.talalt ? "erme" : "valik");
  if (r.csend) { x.uzen = r.uz; jlRajz(); } else szol(L, r.uz);   /* ugyanaz a mondat nem hangzik el minden koppintásnál */
}
/* ② a megmaradt kártyák becsúsznak a ládába, a fedél lecsukódik */
function ladaba(L) {
  var x = L.f.kin, n = x.m.e, i; x.esik = 0; x.lada = "be"; jlRajz(); for (i = 0; i < n; i++) KINHANG.szol("suhog", null, .1 + i * .08);
  kesobb(L, n * 80 + 720, function () {
    x.lada = "csuk"; jlRajz(); KINHANG.szol("lada", null, .2);
    kesobb(L, 480, function () { x.lada = 1; x.fut = false; x.h = 0; szol(L, "Hány kártya van a ládában?"); });
  });
}
function igaz(L) {
  var f = L.f, x = f.kin, m = x.m, t = vtTar(PALYA); if (!J.kinJatek) { J.kinJatek = true; t.jatek++; }
  if (!t.tan || typeof t.tan !== "object") t.tan = {}; t.tan[m.fajta] = (t.tan[m.fajta] || 0) + 1;
  vtKonyvel(t, { lep: m.lep, kicsi: m.kicsi, elsore: !x.tev, vezetett: x.seg, semleges: !x.tev && !x.seg && x.felre > 1 }, SJ.lepMax());   /* egy félrekoppintás belefér; több nem botlás, de nem is léptet */
  if (x.seg) t.testver = { lep: m.lep, m: SJ.testver(m.lep, m.m) }; else delete t.testver;   /* a következő feladat */
  ment();
  x.kesz = true; x.be = ""; x.erk = 2; x.ujszet = m.fajta === "szj" || m.fajta === "asztal" && !Object.keys(x.szet).length || m.fajta === "oldal" && x.seg; x.vissza = m.fajta === "tol" && x.kep;
  x.uzen = x.seg ? "Igaz! Így megy bármilyen számokkal: " + SJ.szab(x) : "Igaz!"; KINHANG.szol("jo"); KINHANG.zene.szint(1); mondd(x.uzen);
  var allVege = taModE() && taAllomasVege();   /* a jó válasz pillanatában kell eldönteni (az értékelés lépteti a számlálót) */
  jlJo("Igaz!", null, function (tovabb) {
    var veg = function () {
      if (allVege) { sfFelre(); L.allKesz = true; if (taUtolso()) bhVege(L, tovabb); else bhAllomas(L, tovabb); return; }
      x.megy = true; x.uzen = ""; jlRajz(); KINHANG.szol("suhog"); kesobb(L, 380 + 30 * (x.kep ? hely(L).l.length : 2), tovabb);   /* a kártyák elsuhannak, jön a következő feladat */
    };
    KZ.varj(f, x.seg ? 600000 : m.fajta === "tol" && x.kep ? 4200 : m.fajta === "asztal" ? 3000 : 1600, veg);   /* a segítség utolsó mondata a koppintásig marad: olvasható idő */
  });
}
JELENETEK.kincstar = {
  kep: function (L) { var Q = hely(L), B = Q.neg, x = L.f.kin; return { vb: "0 0 " + Q.w + " " + pcF(Q.h), tabla: null, uni: Q.uni, mezo: SJ.irhat(x) && !x.fut ? [B[0], B[1], B[2], B[3], "numeric"] : null }; },
  jegyek: function () { return 3; },
  indit: function (L) {
    var kezd = function () { if (JL !== L) return; KINHANG.zene.kezd(); KINHANG.zene.szint(0); erkezik(L); mondd((L.f.kin.uzen ? L.f.kin.uzen + " " : "") + L.f.felolvas); jlFokusz(); };
    if (!bhBelep(L, PALYA, kezd)) setTimeout(kezd, 0);
    return true;
  },
  beir: function (L, be, ir) {   /* 📱 a telefon billentyűzete */
    var x = L.f.kin; if (!SJ.irhat(x) || x.fut) { be.value = ""; return; }
    x.be = be.value.replace(/[^0-9]/g, "").slice(0, 3); hangGomb(); L.kinIr = ir; jlRajz(); L.kinIr = false;
  },
  utan: function (L) {
    if (L.uni && L.keskeny) L.uni.style.display = "none";   /* 📱 telefonon nincs hely mellette */
    var be = $("jl-beiras"), v = L.f.kin.kesz ? "" : L.f.kin.be; if (!L.kinIr && be.value !== v) be.value = v;
  },
  rajz: function (L) { return bhRajz(L, rajz(L), PALYA); },
  katt: function (L, t) { var g = t.closest && t.closest(".ka-gomb"), c; if (g) { nyom(L, g.getAttribute("data-t")); return; } c = t.closest && t.closest(".kin-kopp"); if (c) koppint(L, +c.getAttribute("data-n"), c); },
  bill: function (L, d) { if (L.f.kin.kesz) return false; nyom(L, d === "Backspace" ? "torol" : d === "Enter" ? "kesz" : d); return true; },
  gepi: function (L) {
    var x = L.f.kin, n, e; if (x.kesz || x.fut || x.erk !== 2) return { katt: [] };
    if (!SJ.irhat(x)) { n = x.m.fajta === "tol" ? x.m.nk.filter(function (q) { return !x.levett[q]; })[0] : SJ.kovetkezo(x); return { katt: n ? ['#jl-svg .kin-k[data-n="' + n + '"]'] : [] }; }
    e = SJ.kell(x); return { gepel: e, sor: "Backspace Backspace Backspace " + String(e).split("").join(" ") };
  }
};
})();
