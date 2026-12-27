/* ============ 6j5f) 🎂 TORTAASZTAL — „Lapozd az éveket!” (Matekász-kastély, Képcsarnok; 1–2. kód-kör, 2026-12-27) ============
   Tervlap: terv/kastely-kepcsarnok-tervlap.html 3–7. pont, stílusminta 4–6. pont (✅ mind A). A feladatok és az elbírálás az eletkor.js-é, a lépcsők a
   visszater.js-é, a rajz a kepcsarnok-rajz.js-é, a terem a kepcsarnok.js-é; itt a KÉP és a MENET van (GEN.kepcsarnok, JELENETEK.kepcsarnok). Egy játék = 5 feladat.
   Egy gyertya = egy év. Sárga: a legkisebb kora, minden tortán ugyanannyi; piros csíkos: a korkülönbség, sosem változik (ez a terem fő gondolata: mindig ugyanannyival). Felnőttnél szalag: egy rovátka egy év.
   A gyerek csak a végeredményt írja a négyzetbe (BILLENTYŰZETEN; képernyős számgomb nincs).
     • jó → „Igaz!”, és a kép a kérdezett évre áll · 1. tévedés → egy kérdés a saját hibájához, és kinyílik a LAPOZÁS (egy koppintás = egy év, mindenkinél)
     • 2. tévedés vagy „Segíts!” → VÉGIGVEZETÉS (ELETKOR.lepesek): a számokat ott is a gyerek írja · utána a TESTVÉRFELADAT, kép nélkül
   ③ együtt hány évesek: ami lapozáskor jön, zöld, ami eltűnik, halvány · ④ együtt ennyi, ennyivel idősebb: a gyertyák a SÍNEN állnak (a korok nem látszanak); 1. tévedés után a
   gyerek saját tippje kerül a tortákra („együtt 28 · kell 24”), és onnan lapoz · ⑤ kétszer annyi: végigvezetéskor ő keresi meg az évet, és ő mondja meg, hogy ott van-e (keres).
   A ③-tól a 📓 füzet magától bejön (sfBejon); telefonon az alsó felébe, olyankor a kép tömörebb (Q.fz). A teremben félrecsúszik (sfFelre).
   Lapozással kijött válasz: az épülő darab jár, de lépcsőbe, jelvénybe nem számít (visszater.js: elsore = hamis). Zárt névtér. */
(function () {
var B = KPC_RAJZ, KZ = KASTELY_KOZOS, PALYA = "kepcsarnok", SARGA = B.KK.sarga, ZOLD = B.KK.uj, PIROS = "#f27a72", EE = ELETKOR_EGYUTT;
["#f3cf7a", "#bfe0c4", "#f0b5c8", "#c9b6ee"].forEach(function (c, i) { VS_SZIN[PALYA + (i + 1)] = { teto: c, csik: "#fff", sotet: "#6a4f7c", cimer: "🎂" }; });

/* egy játékon belül előbb minden feladatfajta sorra kerül; egy pár (feladat + testvére) közül véletlenszerűen az egyik jön */
function minta(lep, kicsi) {
  var L = ELETKOR.LEPCSO[lep][kicsi ? "kicsi" : "rendes"], v = J.taTorta || (J.taTorta = {}), k = lep + (kicsi ? "k" : ""), jo = [], i;
  if (!v[k]) v[k] = [];
  for (i = 0; i < L.length; i++) if (v[k].indexOf(i) < 0) jo.push(i);
  if (!jo.length) { v[k] = v[k].slice(-1); for (i = 0; i < L.length; i++) if (L.length < 2 || v[k].indexOf(i) < 0) jo.push(i); }
  i = jo[veletlen(0, jo.length - 1)]; v[k].push(i);
  return L[i][veletlen(0, 1)];
}
function kicsiE(lep, m) { return ELETKOR.LEPCSO[lep].kicsi.some(function (p) { return p.some(function (q) { return JSON.stringify(q) === JSON.stringify(m); }); }); }
GEN.kepcsarnok = function () {
  var t = vtTar(PALYA), max = ELETKOR.lepMax(), terv = J.tortaTerv || (J.tortaTerv = vtTerv(t, 5, +palyaFelulir(PALYA).regi || 0)), regi = terv[Math.max(0, (J.allomasIdx || 1) - 1)] || 0;
  var T = t.testver && Array.isArray(t.testver.m) && ELETKOR.LEPCSO[t.testver.lep] ? t.testver : null;
  var lep = T ? T.lep : regi && regi < t.lep ? regi : Math.min(t.lep, max), pr = T ? 0 : Math.min(KZ.probaLep(), max); if (pr) lep = pr;
  var kicsi = T ? kicsiE(lep, T.m) : (pr || lep === t.lep) && !vtLep(t, lep).ut;   /* új gondolat első feladata: kicsi */
  var m = ELETKOR.feladat(lep, kicsi, T ? T.m : minta(lep, kicsi)), nyitva = !!m.nyitott && !T, sz = (nyitva ? m.nyitott : m.sorok).join(" "), nyit = lep === 1 && kicsi && !T;
  return { csalad: "jelenet", jelenet: PALYA, torta: { m: m, be: "", t: m.t0, lap: nyit, kep: !T, tev: 0, vez: null, uj: false, kesz: false, nyitva: nyitva, parok: [], proba: false, uzen: T ? "Most egy ilyen egyedül!" : nyit ? "Lapozhatsz! Egy koppintás egy év." : "" },
           kartyaHTML: '<span class="bk-kerdes">' + sz + '</span>', szoveg: sz, felolvas: sz, helyes: m.e, joKiir: "Igaz!", keplet: "életkor", tipp: "",
           naplo: { tipus: PALYA, kerdes: "lépcső " + lep + (kicsi ? " kicsi" : "") + (T ? " testvér" : "") + " · " + m.fajta + " " + m.ki.join("+") + " " + m.most.join(",") + " = " + m.e, forma: "j" } };
};

/* ═════════════════ A KÉP ═════════════════ */
function lapozhat(x) { return !x.kesz && (x.vez ? !!(lepes(x).l || lepes(x).keres) : x.lap); }
function lepes(x) { return x.vez.L[x.vez.i]; }
function celja(x) { var S = x.vez && lepes(x); return S && S.cel != null ? S.cel : x.m.cel; }   /* a végigvezetés lapozása eddig tart */
function figyel(x) { return !!(x.vez && !x.kesz && x.m.kul && !x.m.egyutt && !x.m.oszt && (lepes(x).kul || lepes(x).l || lepes(x).keres)); }   /* a különbségről van szó: a piros gyertyák lüktetnek */
function hatarok(x) {   /* a legkisebb megszületéséig, előre néhány évvel túl is; a tortára 20 gyertya fér */
  var m = x.m, k = Math.min.apply(null, m.most), f = x.proba ? x.tf : Math.max(m.cel, m.t0, 0) + 4;
  return [k > 20 ? Math.min(m.cel, m.t0, 0) - 4 : -k, m.szalag && (k > 16 || x.proba) ? f : Math.min(20 - k, f)];
}
function evNev(t) { return t === 0 ? "most" : t > 0 ? t + " év múlva" : -t + " évvel ezelőtt"; }
function sorok(x) { return x.nyitva ? x.m.nyitott : x.m.sorok; }
/* ④: hol állnak a gyertyák: 0 = mind a sínen, 1 = a piros már a tortán, 2 = mind a tortán; más feladatnál mindig 2 */
function allas(x) { return !x.m.oszt || x.kesz ? 2 : x.vez ? x.vez.oszt : x.proba || x.par ? 2 : 0; }
function zoldTol(x) { return x.m.egyutt || x.m.fajta === "dupla" ? x.m.most[0] + x.m.t0 : null; }   /* innen új (zöld) a gyertya */
/* az elrendezés: hol a szereplők, a négyzet, a gombok */
function hely(L) {
  var x = L.f.torta, m = x.m, n = m.ki.length, k = L.keskeny, fz = k && sfAlul(), fs = k ? 15.5 : 22, sor = [], s = sorok(x), egy = s.join(" "), jobb = m.kie !== 0;   /* jobb: a négyzet a képtől jobbra áll */
  if (k) s.forEach(function (t) { var u = KZ.tor(t, 340, fs); sor = sor.concat(u.length === 2 && u[1].length < 14 ? KZ.ketSor(t.split(" ")) : u); }); else sor = egy.length > 74 ? KZ.ketSor(s.length > 1 && s[0].length < 78 && s[1].length < 78 ? s : egy.split(" ")) : [egy];
  var szh = sor.length * fs * 1.18 + (k ? 12 : 14), szw = k ? 351 : Math.max(420, Math.min(860, Math.max.apply(null, sor.map(function (t) { return t.length; })) * fs * .52 + 44));
  var Q = { fz: fz, sor: sor, fs: fs, al: k ? 156 : 322 }, U = k ? [350, 16] : [220, 20], us = x.uzen ? KZ.tor(x.uzen, U[0] - 24, U[1]) : [], uh = us.length ? us.length * U[1] * 1.18 + 16 : 0;
  Q.us = us; Q.uh = uh; Q.uw = us.length ? Math.min(U[0], Math.max.apply(null, us.map(function (t) { return t.length; })) * U[1] * .54 + 36) : 0;
  if (k) {
    var y0 = fz ? szh + 10 : Math.max(74, 12 + szh), g = fz ? y0 + 236 + (uh ? uh + 10 : 6) + 21 : y0 + 380, ny = fz ? 42 : 46;
    Q.w = 375; Q.h = fz ? g + 40 : y0 + 430; Q.szal = [187.5, (fz ? 3 : 6) + szh / 2, szw, szh]; Q.y0 = y0; Q.cx = n > 2 ? [64, 187, 311] : n > 1 ? [96, 280] : [187.5];
    Q.ev = fz || n > 1 && !m.szalag ? [187.5, y0 + (fz ? 16 : 20)] : [m.szalag ? 260 : 66, y0 + (m.szalag ? 12 : 24)];
    Q.lap = fz ? [[52, y0 + 17, 50, 34, 19], [323, y0 + 17, 50, 34, 19]] : [[88, y0 + 321, 156, 42, 15.5], [283, y0 + 321, 144, 42, 15.5]];
    Q.uzen = [187.5, fz ? y0 + 238 + uh / 2 : lapozhat(x) ? Math.min(y0 + 268, y0 + 297 - uh / 2) : Math.max(y0 + 268, y0 + 236 + uh / 2)];
    Q.seg = [66, g, 104, ny, 19]; Q.kesz = [309, g, 104, ny, 19]; Q.neg = [187.5, g, 76, ny]; Q.uni = [0, 0, .1];
    return Q;
  }
  var N = m.szalag ? [250, 396] : n > 2 ? [655, 404] : n > 1 ? (jobb ? [604, 396] : [310, 396]) : [452, 396];
  Q.w = 900; Q.h = 520; Q.szal = [450, Math.max(34, 7 + szh / 2), szw, szh]; Q.y0 = 0; Q.cx = n > 2 ? [100, 304, 508] : n > 1 ? (jobb ? [136, 420] : [136, 524]) : [280];
  Q.ev = m.szalag ? [520, 398] : n > 2 ? [304, 92] : n > 1 ? [jobb ? 278 : 330, 104] : [92, 130];
  Q.lap = [[98, 492, 184, 44, 18.5], [290, 492, 170, 44, 18.5]]; Q.seg = [452, 492, 116, 44, 21]; Q.kesz = [592, 492, 128, 44, 21]; Q.neg = [N[0], N[1], 80, 60]; Q.uni = [806, 512, .84];
  Q.uzen = [782, Math.max(Q.szal[1] + Q.szal[3] / 2 + 10 + uh / 2, 306 - uh / 2)];
  return Q;
}
var HATTER = {};
function hatter(k, H) {   /* zöld selyemfal és parketta; a kép két szélén és alján túl is folytatódik (nyitott füzet mellett a kép alatt nagy hely marad) */
  var kulcs = k ? "k" : "t"; if (HATTER[kulcs]) return HATTER[kulcs];
  var W = k ? 375 : 900, al = k ? 540 : 452, X = k ? 78 : 624;
  return HATTER[kulcs] = '<g pointer-events="none"><g transform="translate(' + -X + ',-198)">' + B.selyemfal(W + 2 * X, al + 198) + '</g><rect x="' + -X + '" y="-198" width="' + (W + 2 * X) + '" height="' + (al + 198) + '" fill="#fffaf0" opacity=".42"/>' +
    '<g transform="translate(' + -X + ',0)">' + B.eszkoz.parketta(W + 2 * X, al, al + 760, W / 2 + X) + '</g><rect x="' + -X + '" y="' + al + '" width="' + (W + 2 * X) + '" height="7" fill="#f0cf74" stroke="#a87a1e" stroke-width="1.4"/></g>';
}
function cimke(x, y, t, m, c) {   /* egy szám a torta emelete mellett: a már kiszámolt rész */
  return '<g transform="translate(' + x + ' ' + y + ')"><rect x="' + -m + '" y="' + -m * .72 + '" width="' + 2 * m + '" height="' + m * 1.44 + '" rx="' + m * .5 + '" fill="' + c + '" stroke="#fffaf0" stroke-width="2.4"/><text y="' + m * .36 + '" text-anchor="middle" font-size="' + m + '" font-weight="700" font-family="Fredoka,sans-serif" fill="#33224a">' + t + '</text></g>';
}
/* tortás kép: a szereplők az asztal mögött, előttük a tortájuk */
function tortaKep(L, Q) {
  var x = L.f.torta, m = x.m, n = m.ki.length, k = L.keskeny, al = Q.al, kis = m.most[0] + x.t, s = "", e = "", V = x.vez, fig = figyel(x), A = allas(x), P2 = A === 2 && x.par && !x.vez && !x.kesz && !x.proba ? x.par : null, sin = A < 2 && x.kep;
  var o = k ? (n > 2 ? { R: 50, ry: 23, h: 24, h2: 22, sor: 5, koz: 16, gs: .66, lep: .56 } : { R: 76, ry: 29, h: 25, h2: 22, sor: 10, koz: 12.6, gs: .7, lep: .56 }) : n > 2 ? { R: 82, ry: 29, h: 38, h2: 36, sor: 10, koz: 13.8, gs: .86, lep: .55 } : { R: 112, ry: 36, h: 44, h2: 44, sor: 10, koz: 18.6, gs: 1.06, lep: .52 };
  o.uj = x.uj; o.fig = fig; o.alap = zoldTol(x); if (m.fajta === "dupla") { o.sor = m.most[0]; o.lep = .66; }   /* a zöld sor a sárga alá kerül: látszik, mikor ugyanannyi */
  if (k && n > 2 && kis > 15) { o.sor = 7; o.koz = 12; }
  m.ki.forEach(function (q, i) {
    var cx = Q.cx[i], kul = m.most[i] - m.most[0], kor = A < 2 || P2 ? 8 + Math.min(6, kul) : m.most[i] + x.t, b = P2 ? P2[i] : A < 2 ? 0 : kis, m3 = n > 2 ? .88 : 1;   /* a sínnél a termet sem árulja el a kort */
    if (!kor) s += B.bolcso(cx, al - (k ? 34 : 104 * m3), (k ? .62 : 1.2) * m3);
    else s += B.alak(q, cx, al - (sin && k ? 50 : k ? (62 + kor * 2.3) * (n > 2 ? .96 : 1) : (112 + kor * 3.4) * m3), (k ? (sin ? .5 : .56) : sin ? .97 : 1.06) * m3 * B.termet(kor), i * 1.3);
    if (x.kep) {
      e += '<g transform="translate(' + cx + ',' + (al + (k ? 10 : 20)) + ')">' + B.torta(b, A && !P2 ? kul : 0, B.SZIN[q], o) + '</g>';
      if (V && V.kulTud && i && kul) e += cimke(cx + (k ? 64 : 96), al - (k ? 26 : 44), kul, k ? 13 : 19, "#ffc9c4");
      if (V && V.reszek && A === 2) e += cimke(cx - o.R * 1.05, al + (k ? 22 : 42), kis, k ? 13 : 19, "#ffe38f");
    }
    e += B.tabla(cx, k ? 221 : 442, B.NEV[q], k ? .74 : 1.1);
  });
  var X = k ? 88 : 660;   /* a kép szélén túl is folytatódik */
  s += '<g transform="translate(' + -X + ',0)">' + B.asztal((k ? 375 : 900) + 2 * X, al, k ? 236 : 462) + '</g>' + e;
  if (sin) { var S = EE.ossz(m, 0), D = A ? EE.kulossz(m) : 0; s += B.gyertyasin(k ? 187.5 : (Q.cx[0] + Q.cx[n - 1]) / 2, k ? (S > 20 ? 26 : 40) : 102, [S - D, D], k ? { w: 330, koz: 17, sor: 20, s: .6, tav: 30 } : { w: 590, koz: 19, sor: 40, s: .86, tav: 40 }); }
  return s;
}
/* szalagos kép: közös kezdővonal, egy rovátka egy év; a rövid szalagon ott állnak a gyertyák is. ④-nél fölül az „együtt” szalag áll, a két ember sora még üres */
function szalagKep(L, Q) {
  var x = L.f.torta, m = x.m, k = L.keskeny, V = x.vez, A = allas(x), kis = m.most[0] + x.t, S = m.oszt ? EE.ossz(m, 0) : 0, max = A < 2 ? S : m.most[1] + hatarok(x)[1], X = k ? 84 : 136, e = (k ? 262 : 500) / max, h = k ? 27 : 44, y = k ? [58, 156] : [122, 276], r = k ? 27 : 48, s = "", i, ny = A < 2 && x.kep;
  if (ny) { y = k ? [78, 162] : [150, 284]; r = k ? 24 : 42; } else if (Q.fz) y = [74, 162];   /* telefonon, füzettel: az érmek a lapozó nyilak alatt */
  var ex = X - r - (k ? 12 : 22), z = zoldTol(x), u = z == null ? 0 : x.t - m.t0, alap = u > 0 ? z : kis;   /* u: ennyi az új (zöld) rovátka, vagy ennyi tűnt el */
  function sav(kul, a, b, f) { return [[alap, SARGA, a], [Math.max(0, u), ZOLD, ""], [Math.max(0, -u), "#fffaf0", ""], [kul, PIROS, b, f]]; }
  s += '<path d="M' + X + ' ' + (y[0] - (k ? 34 : 56)) + ' V' + (y[1] + h + (k ? 12 : 18)) + '" stroke="#8a6a4a" stroke-width="2" opacity=".6"/>';
  if (ny) {
    var H = k ? 24 : 36, Y = k ? 12 : 78, D = A ? m.kul : 0;
    s += B.szalagdb(X, Y, H, [[S - D, SARGA, A ? "" : String(S)], [D, "#fffaf0", ""]], e) + B.tabla(X - (k ? 40 : 66), Y + H / 2, "Együtt", k ? .58 : .9);
    if (A) s += B.szalagdb(X, y[1], h, [[m.kul, PIROS, k && m.kul < 12 ? "" : String(m.kul)]], e);
  } else if (x.kep) {
    s += '<path d="M' + pcF(X + kis * e) + ' ' + (y[0] + h) + ' V' + (y[1] + h) + '" stroke="#8a6a4a" stroke-width="2" stroke-dasharray="5 6" opacity=".7"/>';
    s += B.szalagdb(X, y[0], h, sav(0, V && V.reszek ? String(kis) : ""), e) + B.szalagdb(X, y[1], h, sav(m.kul, V && V.reszek && kis ? String(kis) : "", V && V.kulTud ? String(m.kul) : "", figyel(x)), e);
    if (max <= 60 && kis <= 20) for (i = 0; i < kis; i++) s += B.gyertya(X + (i + .5) * e, y[0] - 1, k ? .5 : .84, x.uj && i === kis - 1, i, z != null && i >= z ? ZOLD : "");
    if (m.szor > 2 && kis && (V && !lepes(x).kul || x.kesz)) for (i = 1; i < m.szor; i++) s += '<path d="M' + pcF(X + kis * e * i) + ' ' + (y[1] + h + 3) + ' q' + pcF(kis * e / 2) + ' ' + (k ? 16 : 26) + ' ' + pcF(kis * e) + ' 0" fill="none" stroke="#c98a1a" stroke-width="' + (k ? 2.6 : 4) + '" stroke-linecap="round"/>';   /* a sárga ennyiszer fér a pirosba */
  }
  m.ki.forEach(function (q, j) {
    var ey = y[j] + h / 2 - (k ? 6 : 8);
    s += A === 2 && !(m.most[j] + x.t) ? B.bolcso(ex, ey - (k ? 6 : 10), k ? .42 : .72) : B.erem(q, ex, ey, r);
    s += B.tabla(Math.max(ex, k ? (B.NEV[q].length * 5.6 + 20) * .58 + 2 : (B.NEV[q].length * 5.6 + 20) * .9 + 4), y[j] + h / 2 + r + (k ? 4 : 8), B.NEV[q], k ? .58 : .9);
  });
  return s;
}
function gomb(g, t, sz, sotet, hiv) {
  return '<g class="ka-gomb" data-t="' + t + '" transform="translate(' + g[0] + ' ' + pcF(g[1]) + ')"><rect' + (hiv ? ' class="kpc-lukt2"' : '') + ' x="' + -g[2] / 2 + '" y="' + -g[3] / 2 + '" width="' + g[2] + '" height="' + g[3] + '" rx="13" fill="' + (sotet ? "#8a5fb0" : "#fffaf0") + '" stroke="' + (hiv ? "#d8a21e" : sotet ? "#5a3f78" : "#8a5fb0") + '" stroke-width="2.6"/>' +
    '<text y="' + g[4] * .33 + '" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="' + g[4] + '" fill="' + (sotet ? "#fff" : "#5a3f66") + '">' + sz + '</text></g>';
}
function negyzet(N, x, k) {   /* ide írja a választ */
  var ir = irhat(x), fs = N[3] * .66, S = x.vez && !x.kesz ? lepes(x) : null, meg = x.kesz || !!(S && S.vege), v = meg ? String(x.m.e) : x.be;   /* meg: megvan a válasz, a négyzetben marad */
  var alatt = S && !S.vege ? S.egys || (S.kul ? "évvel" : x.m.egyutt ? "évesek" : S.e !== undefined ? "éves" : x.m.egyseg || "éves") : x.m.egyseg || "éves";
  var fol = k ? "" : x.m.egyutt && !(S && S.egys) ? "Együtt" : x.m.oszt && x.m.ki.length > 2 && !(S && S.egys) ? B.NEV[x.m.ki[x.m.kie]] : "", szo = function (t, y) { return '<text y="' + y + '" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="' + (k ? 13.5 : 18) + '" fill="#4a3a6e">' + t + '</text>'; };
  return '<g pointer-events="none" transform="translate(' + N[0] + ' ' + pcF(N[1]) + ')"' + (ir || meg ? "" : ' opacity=".45"') + '><rect' + (ir && !x.be ? ' class="kpc-lukt2"' : '') + ' x="' + -N[2] / 2 + '" y="' + -N[3] / 2 + '" width="' + N[2] + '" height="' + N[3] + '" rx="10" fill="#fffef9" stroke="' + (meg ? "#3f9a5a" : "#d8a21e") + '" stroke-width="3.4"/>' +
    '<text y="' + fs * .36 + '" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="' + fs + '" fill="' + (meg ? "#2f8a4b" : "#3f3260") + '">' + v + '</text>' + szo(alatt, N[3] / 2 + (k ? 15 : 21)) + (fol ? szo(fol, -N[3] / 2 - 9) : "") + '</g>';
}
function irhat(x) { return !x.kesz && (!x.vez || lepes(x).e !== undefined); }   /* most számot várunk-e */
function rajz(L) {
  var x = L.f.torta, k = L.keskeny, Q = hely(L), V = x.vez, s = hatter(k, Q.h), S = V ? lepes(x) : null, elore = V && S.l && celja(x) > x.t;
  s += '<g pointer-events="none"' + (k ? ' transform="translate(0 ' + pcF(Q.y0) + ')"' : '') + '>' + (x.m.szalag ? szalagKep(L, Q) : tortaKep(L, Q)) + '</g>';
  if (lapozhat(x)) {
    var H = hatarok(x), lf = Q.fz ? ["◀", "▶"] : x.proba ? ["◀ Fiatalabbak", "Idősebbek ▶"] : ["◀ Egy évvel vissza", "Eltelik egy év ▶"];
    if (x.t > H[0]) s += gomb(Q.lap[0], "vissza", lf[0], 0, V && S.l && !elore); if (x.t < H[1]) s += gomb(Q.lap[1], "elore", lf[1], 0, elore);
  }
  if (x.proba) s += '<g pointer-events="none">' + KZ.tabla(Q.ev[0], Q.ev[1], k ? 176 : 232, k ? 26 : 36, ["együtt " + EE.ossz(x.m, x.t) + " · kell " + EE.ossz(x.m, 0)], k ? 15 : 19, "#ffe9b0") + '</g>';
  else if (lapozhat(x) || x.t !== 0 || x.lap) s += '<g pointer-events="none">' + KZ.tabla(Q.ev[0], Q.ev[1], k ? 112 : 158, k ? 26 : 36, [evNev(x.t)], k ? 15 : 19, "#ffe9b0") + '</g>';
  if (!x.kesz) {
    if (!V) s += gomb(Q.seg, "seg", "Segíts!");
    if (!V || !S.l) s += gomb(Q.kesz, "kesz", V && S.vege ? "Tovább ▶" : V && S.keres ? "Itt van ✓" : "Kész ✓", 1);
  }
  s += negyzet(Q.neg, x, k) + '<g pointer-events="none">' + KZ.tabla(Q.szal[0], Q.szal[1], Q.szal[2], Q.szal[3], Q.sor, Q.fs, "#fffaf0");
  if (x.uzen) s += KZ.tabla(Q.uzen[0], Q.uzen[1], Q.uw, Q.uh, Q.us, k ? 16 : 20, "#fff3c8");
  x.uj = false;
  return s + '</g>' + ZT_RAJZ.defs() + B.defs();
}

/* ═════════════════ A MENET ═════════════════ */
function szol(x, t) { x.uzen = t; jlRajz(); mondd(t); }
function lapoz(L, d) {
  var x = L.f.torta, H = hatarok(x), t = x.t + d; if (!lapozhat(x) || t < H[0] || t > H[1]) return;
  x.t = t; x.uj = d > 0; x.kep = true; hangGomb();
  if (x.vez && lepes(x).l && t === celja(x)) { lep(L); return; }   /* megérkezett a kérdezett évbe */
  jlRajz();
}
function nyom(L, t) {
  var x = L.f.torta; if (x.kesz) return;
  if (t === "vissza" || t === "elore") { lapoz(L, t === "elore" ? 1 : -1); return; }
  if (t === "seg") { if (!x.vez) { hangGomb(); vezet(L); } return; }
  if (t === "kesz") { if (x.vez) vezKesz(L); else kesz(L); return; }
  if (!irhat(x)) return;
  if (t === "torol") x.be = x.be.slice(0, -1); else if (x.be.length < 3) x.be = x.be === "0" ? t : x.be + t; else return;
  hangGomb(); jlRajz();
}
function kesz(L) {
  var x = L.f.torta, v = parseInt(x.be, 10); hangGomb();
  if (x.be === "") { szol(x, "Írd be a választ a négyzetbe!"); return; }
  if (x.nyitva) { par(L, v); return; }
  if (v === x.m.e) { igaz(L); return; }
  x.be = ""; jlRossz(String(v), L.f.naplo);
  if (++x.tev > 1) { vezet(L); return; }
  x.kep = true;
  if (!x.m.oszt) x.lap = true;
  else if (!EE.masik(x.m, v)) {   /* ④: a saját tippje kerül a tortákra; ha az nem rakható ki, az egyforma korok */
    x.proba = x.lap = true; x.par = null;
    x.t = (EE.tippJo(x.m, v) ? EE.tippKis(x.m, v) : Math.floor(EE.ossz(x.m, 0) / x.m.ki.length)) - x.m.most[0]; x.tf = Math.max(x.t, 0) + 4;
  }
  szol(x, ELETKOR.sug(x.m, v));
}
/* ④ legelső feladata: „Hány éves lehet?” Két lehetséges pár után derül ki a különbség */
function par(L, v) {
  var x = L.f.torta, m = x.m, S = EE.ossz(m, 0), kor = function (i, n) { return ELETKOR.nev(m.ki[i]) + (n ? " " + n + " éves" : " most született"); }; x.be = "";
  if (v > S) { szol(x, "Együtt csak " + S + " évesek! Írj kisebbet!"); return; }
  if (x.parok.indexOf(v) >= 0) { szol(x, "Ezt már írtad. Írj egy másikat!"); return; }
  x.parok.push(v); x.par = [v, S - v]; hangCsilla();
  if (x.parok.length < 2) { szol(x, "Lehet: " + kor(0, v) + ", " + kor(1, S - v) + ". Írj egy másikat is!"); return; }
  x.nyitva = false; x.uzen = "Ez is lehet: " + kor(0, v) + ", " + kor(1, S - v) + ". Sok jó pár van!"; jlRajz(); mondd(x.uzen + " " + m.sorok.join(" "));
}
/* ── végigvezetés: a lépések az eletkor.js-ben ── */
function vezet(L) {
  var x = L.f.torta; x.vez = { L: ELETKOR.lepesek(x.m), i: -1, hiba: 0, kulTud: false, reszek: false, oszt: 0 }; x.proba = x.nyitva = false; x.par = null;
  L.f.vezet = true; J.allomasHibatlan = false;   /* „Segíts!” után sem számít elsőre jónak (csillámpor, „Hibátlan állomás” jelvény) */
  x.kep = true; x.lap = false; x.be = ""; x.t = x.m.t0; lep(L);
}
function lep(L) {
  var x = L.f.torta, V = x.vez, S; V.i++; V.hiba = 0; x.be = ""; S = lepes(x);
  if (S.l && x.t === celja(x)) { lep(L); return; }
  if (S.oszt != null) V.oszt = S.oszt;
  if (S.kul || S.l) V.kulTud = false;   /* lapozás közben és utána a gyerek veszi észre, hogy ugyanannyi; a szám csak a válasza után látszik */
  szol(x, S.sz);
}
function vezKesz(L) {
  var x = L.f.torta, V = x.vez, S = lepes(x), v = parseInt(x.be, 10), sz = x.m.szalag; hangGomb();
  if (S.l) return;
  if (S.keres) { if (x.t === x.m.cel) { hangCsilla(); lep(L); } else szol(x, EE.megNem(x.m, x.t)); return; }
  if (S.vege) { igaz(L); return; }
  if (x.be === "") { szol(x, "Írd be a számot a négyzetbe!"); return; }
  if (v === S.e) { if (S.kul) V.kulTud = true; hangCsilla(); lep(L); return; }
  x.be = ""; V.hiba++;
  if (S.kul) { szol(x, sz ? "Számold meg a piros rész rovátkáit! A hosszú rovátka tíz." : "Számold meg a piros gyertyákat!"); return; }
  if (S.hint) { if (V.hiba > 1) { if (S.mutat != null) V.oszt = S.mutat; if (S.resz) V.reszek = true; } szol(x, S.hint); return; }
  if (x.m.lep > 1 && !x.m.kie) { szol(x, "Számold meg a sárga gyertyákat!"); return; }   /* a fiatalabb tortáján csak sárga van */
  if (V.hiba > 1) V.reszek = true;   /* a részek számmal is látszanak; összeadni neki kell */
  szol(x, x.m.lep === 1 ? "Számold meg a gyertyákat!" : "A sárga és a piros " + (sz ? "rész" : "gyertya") + " együtt mennyi?");
}
function igaz(L) {
  var f = L.f, x = f.torta, t = vtTar(PALYA), vezetett = !!x.vez;
  if (!J.tortaJatek) { J.tortaJatek = true; t.jatek++; }
  vtKonyvel(t, { lep: x.m.lep, kicsi: x.m.kicsi, elsore: !x.tev, vezetett: vezetett }, ELETKOR.lepMax());
  if (vezetett) t.testver = { lep: x.m.lep, m: ELETKOR.testver(x.m.lep, x.m.m) }; else delete t.testver;   /* a következő feladat */
  ment();
  x.kesz = true; x.kep = true; x.proba = false; x.t = x.m.cel; if (!vezetett) x.uzen = "Igaz!";
  hangCsilla(); if (!vezetett) mondd("Igaz!");
  var allVege = taModE() && taAllomasVege();   /* a jó válasz pillanatában kell eldönteni (az értékelés lépteti a számlálót) */
  jlJo("Igaz!", null, function (tovabb) {
    var veg = allVege ? function () { sfFelre(); L.allKesz = true; if (taUtolso()) bhVege(L, tovabb); else bhAllomas(L, tovabb); } : tovabb;
    KZ.varj(f, vezetett ? 200 : 1500, veg);
  });
}
JELENETEK.kepcsarnok = {
  kep: function (L) { var Q = hely(L), N = Q.neg; return { vb: "0 0 " + Q.w + " " + pcF(Q.h), tabla: null, uni: Q.uni, mezo: irhat(L.f.torta) ? [N[0], N[1], N[2], N[3], "numeric"] : null }; },
  jegyek: function () { return 3; },
  indit: function (L) {
    var kezd = function () { if (JL !== L) return; jlRajz(); mondd(L.f.felolvas); sfBejon(L.f.torta.m.lep > 2); jlFokusz(); };
    if (!bhBelep(L, PALYA, kezd)) setTimeout(kezd, 0);
    return true;
  },
  beir: function (L, be, ir) {   /* 📱 a telefon billentyűzete */
    var x = L.f.torta; if (!irhat(x)) { be.value = ""; return; }
    x.be = be.value.replace(/[^0-9]/g, "").slice(0, 3); hangGomb(); L.tortaIr = ir; jlRajz(); L.tortaIr = false;
  },
  utan: function (L) {
    if (L.uni && L.keskeny) L.uni.style.display = "none";   /* 📱 telefonon nincs hely mellette */
    var be = $("jl-beiras"), m = L.f.torta.kesz ? "" : L.f.torta.be; if (!L.tortaIr && be.value !== m) be.value = m;
  },
  rajz: function (L) { return bhRajz(L, rajz(L), PALYA); },
  katt: function (L, t) { var g = t.closest && t.closest(".ka-gomb"); if (g) nyom(L, g.getAttribute("data-t")); },
  bill: function (L, d) { if (L.f.torta.kesz) return false; nyom(L, d === "Backspace" ? "torol" : d === "Enter" ? "kesz" : d); return true; },
  gepi: function (L) {
    var x = L.f.torta, V = x.vez, g = function (t) { return '#jl-svg .ka-gomb[data-t="' + t + '"]'; }, r = [], i; if (x.kesz) return { katt: [] };
    if (x.nyitva) return { gepel: x.parok.length + 1, sor: "Backspace Backspace Backspace " + (x.parok.length + 1) };
    if (V) {
      var S = lepes(x);
      if (S.keres) { for (i = Math.abs(x.m.cel - x.t); i > 0; i--) r.push(g(x.m.cel > x.t ? "elore" : "vissza")); return { katt: r.concat(g("kesz")) }; }
      if (S.l) { for (i = Math.abs(celja(x) - x.t); i > 0; i--) r.push(g(celja(x) > x.t ? "elore" : "vissza")); return { katt: r }; }
      if (S.vege) return { katt: [g("kesz")] };
    }
    var e = V ? lepes(x).e : x.m.e; return { gepel: e, sor: "Backspace Backspace Backspace " + String(e).split("").join(" ") };
  }
};
})();
