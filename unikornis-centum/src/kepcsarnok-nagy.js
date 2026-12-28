/* ============ 6j5a8b) 🖼️ KÉPCSARNOK, A 6–8. LÉPCSŐ RAJZAI (KPC_NAGY; csak rajz, 3. kód-kör, 2026-12-28) ============
   A képkészlet a kepcsarnok-rajz.js-é (KPC_RAJZ); itt: az „együtt” szalag, a számgyertya, a négy mese tárgyai, és a táblázat fölötti három rajz:
     szetSav: ⑥ a sárga rész mindenkinél egyforma, a piros az, amennyivel idősebb; leválik, majd visszajön (a hossz nem számolható meg, a számot a gyerek írja)
     hianySav: ⑦ mennyi van most, mennyi hiányzik, egy év mennyit hoz · osszeKep: ⑦ a három gyerek együtt és a felnőtt, évről évre
     dobozSav: ⑧ a keresett év: a kisebb kora egy doboz, a nagyobbé három (négy, öt) ugyanakkora
   x a tortaasztal állapota, T a táblázat helye (T.sv: a rajz teteje), k: telefon. */
var KPC_NAGY = (function (B, E) {
var P = E.P, T = E.T, F = E.F, L = E.L, El = E.El, Fo = E.Fo, R = E.R, mix = E.mix, FA = E.FA;
var EGYUTT = "#dccdf7", PIROS = "#f27a72", SARGA = B.KK.sarga, ZOLD = B.KK.uj;
function betu(x, y, t, fs, c, b, hol) { return '<text x="' + R(x) + '" y="' + R(y + fs * .35) + '" text-anchor="' + (hol || "middle") + '" font-family="Fredoka,sans-serif" font-weight="' + (b || 600) + '" font-size="' + fs + '" fill="' + (c || "#3f3260") + '">' + t + "</text>"; }
/* egy szalagdarab, rajta nagyobb szám (telefonon is olvasható) */
function darab(x, y, h, w, szin, t, fel) { return B.szalagdb(x, y, h, [[1, szin, "", fel]], w) + (t !== "" ? betu(x + w / 2, y + h / 2 + 1, t, Math.min(h * .62, w * .72), "#33224a", 700) : ""); }
/* ennyi van együtt: egy szalag a szereplők fölött */
function egyutt(cx, y, w, h, t) {
  var x = cx - w / 2, v = h * .5;
  return P("M" + (x - v) + " " + (y + 5) + " H" + (x + 6) + " V" + (y + h + 5) + " H" + (x - v) + " L" + (x - v * .4) + " " + (y + h / 2 + 5) + "Z M" + (x + w + v) + " " + (y + 5) + " H" + (x + w - 6) + " V" + (y + h + 5) + " H" + (x + w + v) + " L" + (x + w + v * .4) + " " + (y + h / 2 + 5) + "Z", mix(EGYUTT, "#6a4a9a", .3), 1.6) +
    P("M" + x + " " + y + " H" + (x + w) + " V" + (y + h) + " H" + x + "Z", EGYUTT, 2) + F("M" + (x + 7) + " " + (y + 5) + " H" + (x + w - 8), 2.4) + betu(cx, y + h / 2 + 1, t, h * .62, "#3f3260", 700);
}
/* számgyertya: a kész tortán két számjegy, fölöttük láng */
function szamgyertya(n, m) {
  var J = String(n).split(""), s = "", i, w = 25;
  J.forEach(function (c, j) {
    var x = (j - (J.length - 1) / 2) * w;
    s += L("M" + x + " 4 V-6", "#ffffff", 5, 1) + L("M" + x + " 4 V-6", "#c08a3a", 2.2, 1);
    for (i = 0; i < 2; i++) s += '<text x="' + x + '" y="-6" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="40" ' + (i ? 'fill="' + (j % 2 ? "#ff9ab8" : "#ffd25a") + '"' : 'fill="none" stroke="#8a4a5a" stroke-width="5.6" stroke-linejoin="round"') + ">" + c + "</text>";
    s += '<g transform="translate(' + x + ',-38) scale(.5,.56)"><g class="zt-lang" style="animation-delay:-' + j * .7 + 's">' + P("M0 0 C-9 -6 -8 -18 0 -30 C8 -18 9 -6 0 0Z", "#ffb23e", 1.8, "#c8661a") + T("M0 -2 C-4 -6 -3 -13 0 -18 C3 -13 4 -6 0 -2Z", "#fff2b0", .95) + "</g></g>";
  });
  return '<g transform="scale(' + m + ')">' + s + "</g>";
}
/* ── a négy mese tárgyai ── (0,0) az alja közepén; i: 0 = a kisebb, 1 = a nagyobb. A mennyiség egyiken sem számolható meg */
function alma(x, y, c, k) { return P(El(x, y, 17, 16), c, 2) + T("M" + (x + 4) + " " + (y - 14) + " C" + (x + 18) + " " + (y - 10) + " " + (x + 18) + " " + (y + 10) + " " + (x + 2) + " " + (y + 15) + " C" + (x + 9) + " " + (y + 4) + " " + (x + 9) + " " + (y - 6) + " " + (x + 4) + " " + (y - 14) + "Z", "#6a1f3a", .16) + F("M" + (x - 10) + " " + (y - 3) + " C" + (x - 9) + " " + (y - 8) + " " + (x - 6) + " " + (y - 10) + " " + (x - 3) + " " + (y - 11), 2.6) + L("M" + x + " " + (y - 14) + " C" + x + " " + (y - 19) + " " + (x + 2) + " " + (y - 21) + " " + (x + 4) + " " + (y - 22), "#6a4228", 2.4, 1) + (k ? P("M" + (x + 3) + " " + (y - 19) + " C" + (x + 8) + " " + (y - 27) + " " + (x + 16) + " " + (y - 25) + " " + (x + 18) + " " + (y - 21) + " C" + (x + 13) + " " + (y - 16) + " " + (x + 7) + " " + (y - 16) + " " + (x + 3) + " " + (y - 19) + "Z", "#7fc36a", 1.5) : ""); }
var TARGY = {
  alma: function (i) {
    var s = "", sz = ["#e8574f", "#f0b04a", "#d9474a", "#a9cc5c"], j, db = i ? [[-34, -74], [0, -80], [35, -73], [-50, -60], [-17, -62], [18, -62], [51, -59]] : [[-46, -60], [-14, -64], [18, -63], [48, -58]];
    db.forEach(function (a, n) { s += alma(a[0], a[1], sz[(n + i) % 4], n % 2); });
    s += P("M-72 -54 H72 L65 0 H-65Z", FA, 2.6) + T("M30 -54 H72 L65 0 H34Z", "#4a2a1a", .12);
    for (j = 1; j < 3; j++) s += L("M" + (-72 + j * 2.4) + " " + (-54 + j * 18) + " H" + (72 - j * 2.4), "#7a4a24", 2.6, .75) + F("M" + (-66 + j * 2) + " " + (-50 + j * 18) + " H20", 1.8, .4);
    return s + F("M-66 -50 H30", 2, .6) + P("M-62 -54 H-50 L-46 0 H-57Z M62 -54 H50 L46 0 H57Z", mix(FA, "#5a3010", .18), 1.8);
  },
  szalag: function (i) {   /* szalagtekercs, a vége lelóg */
    var c = i ? "#6fa3e8" : "#ee6a78", s = P("M18 -14 C44 -20 58 -6 78 -12 C92 -16 100 -10 106 -12 L98 -1 L108 9 C90 14 84 4 66 8 C48 12 34 2 18 6Z", c, 2) + F("M26 -10 C44 -14 56 -2 76 -7", 2.2, .6);
    s += P("M-46 -8 C-46 6 46 6 46 -8 V-14 H-46Z", FA, 2.2) + P(El(0, -14, 46, 13), mix(FA, "#ffffff", .3), 1.8);
    s += P("M-34 -16 C-34 -6 34 -6 34 -16 V-66 H-34Z", c, 2.2) + T("M14 -10 C26 -11 34 -13 34 -16 V-66 H14Z", "#3a2050", .15);
    for (var j = 0; j < 4; j++) s += L("M-34 " + (-26 - j * 11) + " C-30 " + (-18 - j * 11) + " 30 " + (-18 - j * 11) + " 34 " + (-26 - j * 11), mix(c, "#3a2050", .35), 1.5, .7);
    return s + F("M-28 -62 V-22", 3, .55) + P("M-46 -72 C-46 -58 46 -58 46 -72 V-78 H-46Z", FA, 2.2) + P(El(0, -78, 46, 13), mix(FA, "#ffffff", .3), 2) + P(El(0, -78, 11, 4), "#6a4228", 1.2);
  },
  dio: function (i) {   /* bekötött száj, foltvarrás, rajta egy dió képe */
    var c = i ? "#e57f76" : "#86aee6", s = P("M-50 0 C-70 -26 -58 -72 -20 -88 C-30 -98 -34 -106 -26 -114 C-14 -108 14 -108 26 -114 C34 -106 30 -98 20 -88 C58 -72 70 -26 50 0 C30 9 -30 9 -50 0Z", c, 2.6);
    s += T("M20 -88 C58 -72 70 -26 50 0 C40 5 28 7 16 7 C40 -18 38 -62 8 -86Z", "#3a2050", .15) + F("M-46 -20 C-50 -44 -38 -66 -20 -76", 4, .6) + L("M-14 -84 C-10 -70 -12 -60 -16 -50 M14 -84 C10 -72 12 -62 18 -52", mix(c, "#3a2050", .45), 1.8, .7);
    s += P("M-23 -92 C-10 -86 10 -86 23 -92 L22 -84 C10 -78 -10 -78 -22 -84Z", E.ARANY, 1.8) + P("M20 -88 C30 -86 34 -78 32 -70 L25 -73 C25 -79 22 -82 18 -83Z", E.ARANY, 1.5);
    s += P(El(0, -36, 25, 24), "#fff6e4", 1.8, "#b98a34") + P("M0 -54 C15 -54 18 -40 16 -32 C13 -22 5 -19 0 -19 C-5 -19 -13 -22 -16 -32 C-18 -40 -15 -54 0 -54Z", "#c8915a", 1.9);
    return s + L("M0 -53 V-20 M-8 -46 C-12 -40 -5 -36 -10 -29 M8 -46 C12 -40 5 -36 10 -29", "#7a4a24", 1.6, .85);
  },
  persely: function (i) {   /* malacpersely, felül pénzbedobó */
    var c = i ? "#8fb6ea" : "#f5a3bd", s = P("M-34 -10 L-30 4 H-18 L-16 -8Z M16 -8 L18 4 H30 L34 -10Z", mix(c, "#5a2a5a", .18), 2) + L("M-50 -42 C-62 -44 -64 -56 -55 -57 C-48 -57 -50 -47 -58 -46", c, 4.4, 1) + L("M-50 -42 C-62 -44 -64 -56 -55 -57 C-48 -57 -50 -47 -58 -46", mix(c, "#5a2a5a", .5), 1.4, .8);
    s += P("M-52 -36 C-52 -66 -24 -76 2 -76 C32 -76 54 -62 54 -36 C54 -10 30 -2 2 -2 C-26 -2 -52 -10 -52 -36Z", c, 2.6) + T("M34 -68 C48 -60 54 -50 54 -36 C54 -10 30 -2 2 -2 C-12 -2 -24 -4 -34 -9 C10 -6 40 -26 34 -68Z", "#5a2a5a", .13) + F("M-42 -40 C-42 -56 -28 -66 -10 -68", 4, .7);
    s += P("M14 -72 C12 -86 20 -94 27 -92 C33 -88 34 -78 31 -69Z", mix(c, "#ffffff", .15), 2) + P("M36 -66 C40 -80 48 -84 53 -80 C56 -74 52 -64 46 -58Z", mix(c, "#ffffff", .15), 2);
    s += P(El(46, -36, 12, 15), mix(c, "#ffffff", .3), 2) + T(El(43, -36, 2, 4), "#6a2f5a", .8) + T(El(50, -36, 2, 4), "#6a2f5a", .8) + T(El(26, -46, 3.4, 4.6), "#3a2440", 1) + T(El(27, -48, 1.2, 1.4), "#ffffff", 1) + T(El(20, -32, 6, 4), "#f0708f", .4);
    return s + P("M-22 -74 C-14 -78 -4 -79 4 -78 L4 -74 C-4 -75 -14 -74 -21 -70Z", "#6a3a5a", 1.4) + Fo(-9, -92, -12, 1, P(El(0, 0, 11, 11), E.ARANY, 1.8) + L("M-4 0 H4 M0 -4 V4", "#a8741a", 1.8, .9));
  }
};
function ikon(mi, i, x, y, r) {   /* a táblázat fejléce és a szalagok eleje: a tárgy aranykeretes körben */
  var id = "ta-kpc-mese" + mi + i + Math.round(r);
  return '<clipPath id="' + id + '"><path d="' + El(x, y, r, r) + '"/></clipPath>' + P(El(x, y, r + 5 * Math.min(1, r / 24), r + 5 * Math.min(1, r / 24)), E.ARANY, 2) + '<circle cx="' + R(x) + '" cy="' + R(y) + '" r="' + r + '" fill="#fff6e4"/><g clip-path="url(#' + id + ')"><g transform="translate(' + R(x - (mi === "szalag" ? r * .1 : 0)) + "," + R(y + r * .66) + ") scale(" + R(r / 62 * (mi === "dio" ? .92 : 1) * 100) / 100 + ')">' + TARGY[mi](i) + "</g></g>";
}
/* a mese képe: két tárgy az asztalon; a perselyek mögött ott a gazdájuk */
function meseKep(x, Q, k) {
  var m = x.m, al = Q.al, s = "", e = "", i, z = k ? .52 : 1;
  for (i = 0; i < 2; i++) {
    var cx = Q.cx[i], my = al + (k ? 36 : 60), sc = z * (m.mi === "persely" ? 1.02 : 1.16) * (i ? 1.16 : 1);
    if (m.mese.kik) s += B.alak(m.mese.kik[i], cx, al - (k ? 58 : 118), (k ? .5 : .97) * B.termet(8 + 2 * i), i * 1.3);
    e += T(El(cx, my + 2 * z, 84 * sc, 9 * sc), "#4a2f5a", .15) + '<g transform="translate(' + (cx - (m.mi === "szalag" ? 22 * sc : 0)) + "," + my + ") scale(" + R(sc * 100) / 100 + ')">' + TARGY[m.mi](i) + "</g>";
    if (x.kesz) e += cedula(cx, m.mi === "persely" ? my - 40 * sc : my - (k ? 74 : m.mi === "dio" ? 176 : 142) * (i ? 1.1 : 1) + (k ? 0 : 4), m.most[i] + " " + m.egyseg, k);
    e += B.tabla(cx, k ? 221 : 442, m.mese.fej[i], k ? .62 : .92);
  }
  return { hatul: s, elol: e };
}
function cedula(x, y, t, k) { var fs = k ? 15 : 24, w = t.length * fs * .56 + fs; return '<g transform="translate(' + R(x) + " " + R(y) + ')"><rect x="' + R(-w / 2) + '" y="' + -fs * .75 + '" width="' + R(w) + '" height="' + fs * 1.5 + '" rx="' + fs * .4 + '" fill="#c9efc6" stroke="#3f9a5a" stroke-width="2.2"/>' + betu(0, 0, t, fs, "#256e3c", 700) + "</g>"; }

/* ── ⑥ a táblázat fölött ── S.sav = [a sárga felirata, a piros: 0 levéve · 1 ott van · 2 ott van és lüktet, „felirat|szám” jobbra] */
function kapocs(x, y1, y2, k) { var m = (y1 + y2) / 2, w = k ? 6 : 10; return '<path d="M' + x + " " + y1 + " C" + (x + w) + " " + y1 + " " + x + " " + m + " " + (x + w) + " " + m + " C" + x + " " + m + " " + (x + w) + " " + y2 + " " + x + " " + y2 + '" fill="none" stroke="#6a5a8a" stroke-width="' + (k ? 2 : 3) + '" stroke-linecap="round"/>'; }
function arc(m, S, i, x, y, r) { return m.mi && !S.ki ? ikon(m.mi, i, x, y, r) : B.erem((S.ki || m.ki)[i], x, y, r); }
function szetMagas(k, n) { return k ? (n > 2 ? 86 : 69) : n > 2 ? 138 : 124; }
function szetSav(x, S, T0, k) {
  var m = x.m, ki = S.ki || m.ki, most = S.most || m.most, n = ki.length, X = k ? 62 : 156, h = n > 2 ? (k ? 18 : 30) : k ? 21 : 36, koz = n > 2 ? (k ? 27 : 44) : k ? 36 : 62, W = k ? 218 : 340, max = most[n - 1], s = "", i, V = S.sav, e = W / max, r = Math.round(h * .62);
  for (i = 0; i < n; i++) {
    var y = T0.sv + i * koz, tb = most[i] - most[0], xe = X + most[0] * e;
    s += darab(X, y, h, most[0] * e, SARGA, V[0]);
    if (tb && V[1]) s += darab(xe, y, h, tb * e, PIROS, tb, V[1] > 1);
    else if (tb) s += '<g opacity=".5"><rect x="' + R(xe + (k ? 7 : 12)) + '" y="' + y + '" width="' + R(tb * e) + '" height="' + h + '" rx="4" fill="' + PIROS + '" fill-opacity=".35" stroke="#a8443c" stroke-width="2" stroke-dasharray="6 5"/></g>' + betu(xe + (k ? 7 : 12) + tb * e / 2, y + h / 2, tb, h * .46, "#8a3a34", 700);
    s += arc(m, S, i, X - r - (k ? 14 : 30), y + h / 2, r);
  }
  if (V[2]) { var q = V[2].split("|"), kx = X + W + (k ? 13 : 24), y2 = T0.sv + (n - 1) * koz + h, ym = (T0.sv + y2) / 2; s += kapocs(kx, T0.sv, y2, k) + betu(kx + (k ? 30 : 58), ym - (k ? 10 : 18), q[0], k ? 12 : 17, "#6a5a8a") + betu(kx + (k ? 30 : 58), ym + (k ? 7 : 12), q[1], k ? 21 : 34, "#3f3260", 700); }
  return s;
}

/* mérce egy szalag vagy dobozsor alatt (fel: fölött), a közepén felirat */
function mercefel(x1, x2, yy, fel, t, k) { var d = (k ? 4 : 7) * (fel ? 1 : -1); return '<path d="M' + R(x1 + 1) + " " + (yy + d) + " V" + yy + " H" + R(x2 - 1) + " V" + (yy + d) + '" fill="none" stroke="#6a5a8a" stroke-width="' + (k ? 1.8 : 2.4) + '"/>' + '<rect x="' + R((x1 + x2) / 2 - t.length * (k ? 3.7 : 5.2) - 4) + '" y="' + (yy - 5) + '" width="' + R(t.length * (k ? 7.4 : 10.4) + 8) + '" height="10" fill="#f4efe2"/>' + betu((x1 + x2) / 2, yy, t, k ? 13 : 18, "#4a3a6e", 700); }
/* ── ⑦ a táblázat fölött ── S.sav: 1 mennyi most · 2 mennyi hiányzik · 3 egy év mennyit hoz · 4 hány év · 5 kész */
function hianyMagas(k, u) { return u ? (k ? 69 : 124) : k ? 67 : 106; }
function hianySav(x, S, T0, k) {
  var m = x.m, u = m.fajta === "utoler", a = S.sav, elore = m.cel > 0, X = k ? 62 : 156, W = k ? 298 : 474, h = k ? 21 : 36, kis = Math.min(m.ossz, m.kell), nagy = Math.max(m.ossz, m.kell), kesz = u && a > 4, max = kesz ? m.kell + m.cel : nagy, e = W / (u ? m.kell + m.cel : nagy), y = T0.sv + (u ? 0 : k ? 17 : 27), s = "", i, p = X, n = u ? 3 : m.ki.length, r = k ? 9 : 17;
  for (i = 0; i < n; i++) s += B.erem(m.ki[i], n > 2 ? (k ? 11 : 27) + i * (k ? 19 : 41) : (k ? 15 : 45) + i * (k ? 24 : 54), y + h / 2, n > 2 ? r * .82 : r);
  if (elore && a < 2) for (i = 0; i < n; i++) { s += darab(p, y, h, m.most[i] * e, B.SZIN[m.ki[i]], m.most[i]); p += m.most[i] * e; }   /* amíg össze nem adta, külön színnel áll mindenki kora */
  else if (elore) { s += darab(X, y, h, kis * e, SARGA, u ? m.ossz : "most " + m.ossz); p = X + kis * e; }
  else { s += darab(X, y, h, kis * e, SARGA, a > 1 ? kis : ""); p = X + kis * e; }
  /* a hiányzó rész: szaggatott; egy év darabja zöld; a végén mind */
  var g = (nagy - kis) * e, db = a > 4 ? m.e : a > 2 ? 1 : 0, w1 = m.hoz * e;
  s += '<rect x="' + R(p) + '" y="' + y + '" width="' + R(g) + '" height="' + h + '" fill="' + (elore ? "#fffaf0" : "#f7c9c4") + '" stroke="#8a6a4a" stroke-width="2" stroke-dasharray="6 5"/>';
  for (i = 0; i < db; i++) { var gx = elore ? p + i * w1 : p + g - (i + 1) * w1; s += '<rect x="' + R(gx) + '" y="' + y + '" width="' + R(w1) + '" height="' + h + '" fill="' + (elore ? ZOLD : "#fffaf0") + '" stroke="#4a7a3a" stroke-width="1.8"/>' + (w1 > (k ? 12 : 17) ? betu(gx + w1 / 2, y + h / 2, a < 4 ? "?" : m.hoz, h * .46, "#2f5a26", 700) : ""); }
  if (a === 2) s += betu(p + g / 2, y + h / 2, "?", h * .56, "#7a4a3a", 700);
  if (u) {
    var y2 = T0.sv + (k ? 36 : 62); s += B.erem(m.ki[3], X - (k ? 27 : 53), y2 + h / 2, k ? 13 : 23) + darab(X, y2, h, m.kell * e, B.SZIN[m.ki[3]], m.kell);
    if (kesz) for (i = 0; i < m.cel; i++) s += '<rect x="' + R(X + (m.kell + i) * e) + '" y="' + y2 + '" width="' + R(e) + '" height="' + h + '" fill="' + ZOLD + '" stroke="#4a7a3a" stroke-width="1.6"/><rect x="' + R(X + (m.kell + i) * e) + '" y="' + y + '" width="' + R(e) + '" height="' + h + '" fill="' + ZOLD + '" stroke="#4a7a3a" stroke-width="1.6"/>';
    else s += '<path d="M' + R(X + m.kell * e) + " " + (y - 4) + " V" + (y2 + h + 4) + '" stroke="#8a6a4a" stroke-width="2" stroke-dasharray="5 6" opacity=".7"/>';
    return s;
  }
  function merce(x1, x2, yy, fel, t) { return mercefel(x1, x2, yy, fel, t, k); }
  s += merce(X, X + nagy * e, y + h + (k ? 13 : 20), false, elore ? m.kell + " kell" : a > 1 ? "most " + m.ossz : "most");
  if (!elore) s += merce(X, X + kis * e, y - (k ? 8 : 13), true, "akkor " + m.kell);
  if (a > 2) s += merce(X + kis * e, X + nagy * e, y - (k ? 8 : 13), true, a > 4 ? m.e + " év" : String(m.hiany));
  return s;
}
/* ── ⑦ utolérés, nagy kép ── fent a három gyerek kora egymás után, lent a felnőtté; egy rovátka egy év */
function osszeKep(x, k, fz, hatar) {
  var m = x.m, X = k ? 84 : 136, max = Math.max(m.kell + hatar, m.gyerek + 3 * m.cel), e = (k ? 276 : 520) / max, h = k ? 27 : 44, y = fz ? [74, 162] : k ? [58, 156] : [122, 276], r = k ? 27 : 48, ex = X - r - (k ? 12 : 22), s = "", i, p = X;
  s += '<path d="M' + X + " " + (y[0] - (k ? 16 : 26)) + " V" + (y[1] + h + (k ? 12 : 18)) + '" stroke="#8a6a4a" stroke-width="2" opacity=".6"/>';
  if (x.kep) {
    s += B.szalagdb(X, y[0], h, [0, 1, 2].map(function (j) { return [m.most[j] + x.t, B.SZIN[m.ki[j]], String(m.most[j] + x.t)]; }), e) + B.szalagdb(X, y[1], h, [[m.most[3] + x.t, B.SZIN[m.ki[3]], String(m.most[3] + x.t)]], e);
    s += '<path d="M' + R(X + (m.most[3] + x.t) * e) + " " + (y[0] - (k ? 10 : 16)) + " V" + (y[1] + h) + '" stroke="#8a6a4a" stroke-width="2" stroke-dasharray="5 6" opacity=".7"/>';
    for (i = 0; i < 3; i++) { var w = (m.most[i] + x.t) * e; s += B.tabla(p + w / 2, y[0] - (k ? 14 : 22), B.NEV[m.ki[i]], k ? .44 : .74); p += w; }
  }
  [[-.55, -.42], [.55, -.42], [0, .5]].forEach(function (a, j) { s += B.erem(m.ki[j], ex + a[0] * r, y[0] + h / 2 + a[1] * r, r * .48); });
  s += B.erem(m.ki[3], ex, y[1] + h / 2 - (k ? 6 : 8), r) + B.tabla(Math.max(ex, k ? 39 : 68), y[1] + h / 2 + r + (k ? 4 : 8), B.NEV[m.ki[3]], k ? .58 : .9);
  return s;
}
/* ── ⑧ a táblázat fölött ── a KERESETT év: fent a kisebb, egy doboz, lent a nagyobb, annyi ugyanakkora doboz, ahányszor annyi idős.
   S.dob = [mi áll a dobozokban, honnan tart a mérce (1: a piros dobozok, 0: mind), a mérce felirata, lüktetnek-e a pirosak] */
function dobozMagas(k) { return k ? 86 : 144; }
function doboz(x, y, w, h, szin, t, fel) {
  var f = R(h * .24), s = fel ? '<rect class="kpc-lukt3" x="' + R(x) + '" y="' + (y - 1) + '" width="' + R(w) + '" height="' + (h + 2) + '" rx="4" fill="none" stroke="#ffffff" stroke-width="6"/>' : "";
  s += P("M" + R(x + 4) + " " + (y + f) + " H" + R(x + w - 4) + " V" + (y + h) + " H" + R(x + 4) + "Z", szin, 2) + T("M" + R(x + w - 4 - w * .16) + " " + (y + f) + " H" + R(x + w - 4) + " V" + (y + h) + " H" + R(x + w - 4 - w * .16) + "Z", "#4a2f5a", .1);
  s += P("M" + R(x + 1) + " " + y + " H" + R(x + w - 1) + " V" + (y + f) + " H" + R(x + 1) + "Z", mix(szin, "#ffffff", .32), 2);
  return s + betu(x + w / 2, y + f + (h - f) / 2 + 1, t, h * .56, "#33224a", 700);
}
function dobozSav(x, S, T0, k) {
  var m = x.m, D = S.dob, X = k ? 62 : 156, h = k ? 24 : 42, koz = k ? 29 : 52, w = Math.min(k ? 84 : 128, (k ? 300 : 478) / m.szor), r = k ? 11 : 20, s = "", i, j, y;
  for (i = 0; i < 2; i++) {
    y = T0.sv + i * koz; s += B.erem(m.ki[i], X - r - (k ? 16 : 32), y + h / 2, r);
    for (j = 0; j < (i ? m.szor : 1); j++) s += doboz(X + j * w, y, w, h, j ? PIROS : SARGA, D[0], j && D[3]);
  }
  return s + (D[2] ? mercefel(X + D[1] * w + 3, X + m.szor * w - 3, T0.sv + koz + h + (k ? 13 : 21), false, D[2], k) : "");
}
var SZIN = { alma: ["#f0b04a", "#e8574f"], szalag: ["#ee6a78", "#6fa3e8"], dio: ["#86aee6", "#e57f76"], persely: ["#f190ae", "#74a7e6"] };
return { SZIN: SZIN, egyutt: egyutt, szamgyertya: szamgyertya, ikon: ikon, meseKep: meseKep, szetSav: szetSav, szetMagas: szetMagas, hianySav: hianySav, hianyMagas: hianyMagas, osszeKep: osszeKep, dobozSav: dobozSav, dobozMagas: dobozMagas };
})(KPC_RAJZ, ZT_RAJZ.eszkoz);
