/* ============ 6j5f) 🎂 TORTAASZTAL — „Lapozd az éveket!” (Matekász-kastély, Képcsarnok; 1–3. kód-kör, 2026-12-28) ============
   Tervlap: terv/kastely-kepcsarnok-tervlap.html 3–7. pont, stílusminta 4–6. pont (✅ mind A). A feladatok és az elbírálás az eletkor.js-é, a lépcsők a
   visszater.js-é, a rajz a kepcsarnok-rajz.js-é, a terem a kepcsarnok.js-é; itt a KÉP és a MENET van (GEN.kepcsarnok, JELENETEK.kepcsarnok). Egy játék = 5 feladat.
   Egy gyertya = egy év. Sárga: a legkisebb kora, minden tortán ugyanannyi; piros csíkos: a korkülönbség, sosem változik (ez a terem fő gondolata: mindig ugyanannyival). Felnőttnél szalag: egy rovátka egy év.
   A gyerek csak a végeredményt írja a négyzetbe (BILLENTYŰZETEN; képernyős számgomb nincs).
     • jó → „Igaz!”, és a kép a kérdezett évre áll · 1. tévedés → egy kérdés a saját hibájához, és kinyílik a LAPOZÁS (egy koppintás = egy év, mindenkinél)
     • 2. tévedés vagy „Segíts!” → VÉGIGVEZETÉS (ELETKOR.lepesek): a számokat ott is a gyerek írja · utána a TESTVÉRFELADAT, kép nélkül
   ③ együtt hány évesek: ami lapozáskor jön, zöld, ami eltűnik, halvány.
   ④ együtt ennyi, ennyivel idősebb: a gyertyák a SÍNEN állnak (a korok nem látszanak). 1. tévedés vagy „Segíts!” → kinyílik a TÁBLÁZAT, az első sorában a gyerek száma; onnan
   próbálgat: a kérdezett oszlopba ír, a másik kor és a különbség magától kijön, minden próbája ott marad. A táblázatban a nem talált szám próba, nem tévedés (a naplóba sem kerül).
   ⑤ kétszer annyi: 1. tévedés után a kép arra az évre áll, amit a gyerek mondott; a végigvezetés két szalag és egy táblázat, a kisebbik születésétől indulva.
   ⑥ nagy számok: a szereplők (vagy a mese tárgyai) fölött az „együtt” szalag; 1. tévedés → a táblázat az ő számával, 2. vagy „Segíts!” → a rövid út három kérdése (egyszer előbb kicsiben).
   ⑦ mint az ⑤, a piros rész egyforma darabokra oszlik · ⑧ 1. tévedés után a mondott évre áll a kép; a végigvezetés: mennyi hiányzik, egy év mennyit hoz · ⑨ kever, és ugyanazokkal a számokkal kérdez kétfélét (taEllen).
   Melyik gondolat: x.m.gon (nem a lépcső!). A ⑥ és a ⑧ külön rajzai: kepcsarnok-nagy.js.
   A ③-tól a 📓 füzet magától bejön (sfBejon); telefonon az alsó felébe, olyankor a kép tömörebb (Q.fz). A teremben félrecsúszik (sfFelre).
   Lapozással, táblázattal kijött válasz: az épülő darab jár, de lépcsőbe, jelvénybe nem számít (visszater.js: elsore = hamis). Zárt névtér. */
(function () {
var B = KPC_RAJZ, KZ = KASTELY_KOZOS, PALYA = "kepcsarnok", SARGA = B.KK.sarga, ZOLD = B.KK.uj, PIROS = "#f27a72", EE = ELETKOR_EGYUTT, EN = ELETKOR_NAGY, NR = KPC_NAGY;
["#f3cf7a", "#bfe0c4", "#f0b5c8", "#c9b6ee"].forEach(function (c, i) { VS_SZIN[PALYA + (i + 1)] = { teto: c, csik: "#fff", sotet: "#6a4f7c", cimer: "🎂" }; });

/* egy játékon belül előbb minden feladatfajta sorra kerül; egy pár (feladat + testvére) közül véletlenszerűen az egyik jön */
function minta(lep, kicsi) {
  var L = ELETKOR.LEPCSO[lep][kicsi ? "kicsi" : "rendes"], v = J.taTorta || (J.taTorta = {}), k = lep + (kicsi ? "k" : ""), jo = [], i;
  if (!v[k]) v[k] = [];
  if (lep === 9 && J.taEllen) { var masik = J.taEllen; J.taEllen = null; return masik; }   /* ⑨: ugyanazok a számok, a másik kérdés */
  for (i = 0; i < L.length; i++) if (v[k].indexOf(i) < 0) jo.push(i);
  if (!jo.length) { v[k] = v[k].slice(-1); for (i = 0; i < L.length; i++) if (L.length < 2 || v[k].indexOf(i) < 0) jo.push(i); }
  i = jo[veletlen(0, jo.length - 1)]; v[k].push(i);
  var m = L[i][kicsi && ELETKOR.LEPCSO[lep].elso ? 0 : veletlen(0, 1)], par = ELETKOR.ellen(m);   /* elso: az ⑤ élő példája mindig ugyanazzal kezd */
  if (par) {
    J.taEllen = par; k = String(lep); v[k] = v[k] || [];
    ELETKOR.LEPCSO[lep].rendes.forEach(function (p, j) { if (v[k].indexOf(j) < 0 && p.some(function (q) { return JSON.stringify(q) === JSON.stringify(par); })) v[k].push(j); });
  }
  return m;
}
function kicsiE(lep, m) { return ELETKOR.LEPCSO[lep].kicsi.some(function (p) { return p.some(function (q) { return JSON.stringify(q) === JSON.stringify(m); }); }); }
GEN.kepcsarnok = function () {
  var t = vtTar(PALYA), max = ELETKOR.lepMax(), terv = J.tortaTerv || (J.tortaTerv = vtTerv(t, 5, +palyaFelulir(PALYA).regi || 0)), regi = terv[Math.max(0, (J.allomasIdx || 1) - 1)] || 0;
  var T = t.testver && Array.isArray(t.testver.m) && ELETKOR.LEPCSO[t.testver.lep] && ELETKOR.testver(t.testver.lep, t.testver.m) ? t.testver : null;   /* régi mentésben lehet olyan is, ami már nincs ezen a lépcsőn */
  var lep = T ? T.lep : regi && regi < t.lep ? regi : Math.min(t.lep, max), pr = T ? 0 : Math.min(KZ.probaLep(), max); if (pr) lep = pr;
  var kicsi = T ? kicsiE(lep, T.m) : (pr || lep === t.lep) && !vtLep(t, lep).ut;   /* új gondolat első feladata: kicsi */
  var m = ELETKOR.feladat(lep, kicsi, T ? T.m : minta(lep, kicsi)), nyitva = !!m.nyitott && !T, sz = (nyitva ? m.nyitott : m.sorok).join(" "), nyit = lep === 1 && kicsi && !T;
  return { csalad: "jelenet", jelenet: PALYA, torta: { m: m, be: "", t: m.t0, lap: nyit, kep: !T, tev: 0, vez: null, uj: false, kesz: false, nyitva: nyitva, tab: nyitva ? { sor: [], ny: 0 } : null, proba: 0, merre: false, segitett: false, uzen: T ? "Most egy ilyen egyedül!" : nyit ? "Lapozhatsz! Egy koppintás egy év." : "" },
           kartyaHTML: '<span class="bk-kerdes">' + sz + '</span>', szoveg: sz, felolvas: EN.hang(sz), helyes: m.e, joKiir: "Igaz!", keplet: "életkor", tipp: "",
           naplo: { tipus: PALYA, kerdes: "lépcső " + lep + (kicsi ? " kicsi" : "") + (T ? " testvér" : "") + " · " + m.fajta + " " + m.m[1].join("+") + " " + m.most.join(",") + " = " + m.e, forma: "j" } };
};

/* ═════════════════ A KÉP ═════════════════ */
function lapozhat(x) { return !x.kesz && (x.vez ? !!lepes(x).l : x.lap); }
function lepes(x) { return x.vez.L[x.vez.i]; }
function tablas(x) { return x.tab || x.vez && (x.m.szor || x.m.nagy || x.m.hany); }   /* ④, ⑥ a próbálgatás, ⑤–⑧ a végigvezetés táblázata */
function szerep(x) {   /* kik (mik) állnak a táblázat oszlopai fölött: a feladat szereplői, a mese tárgyai vagy a kicsi példáé */
  var S = x.vez && lepes(x), ki = S && S.ki || x.m.ki, M = S && S.ki ? null : x.m.mese;
  return { n: ki.length, nev: function (i) { return M ? M.rovid[i] : B.NEV[ki[i]]; }, szin: function (i) { return M ? NR.SZIN[x.m.mi][i] : B.SZIN[ki[i]]; }, arc: function (i, X, Y, r) { return M ? NR.ikon(x.m.mi, i, X, Y, r) : B.erem(ki[i], X, Y, r); } };
}
function celja(x) { var S = x.vez && lepes(x); return S && S.cel != null ? S.cel : x.m.cel; }   /* a végigvezetés lapozása eddig tart */
function figyel(x) { return !!(x.vez && !x.kesz && x.m.kul && !x.m.egyutt && !x.m.oszt && (lepes(x).kul || lepes(x).l)); }   /* a különbségről van szó: a piros gyertyák lüktetnek */
function hatarok(x) {   /* a legkisebb megszületéséig, előre néhány évvel túl is; a tortára 20 gyertya fér */
  var m = x.m, k = Math.min.apply(null, m.most), f = Math.max(m.cel, m.t0, 0) + 4;
  return [k > 20 ? Math.min(m.cel, m.t0, 0) - 4 : -k, m.szalag ? f : Math.min(20 - k, f)];
}
function evNev(x) { var t = x.t; if (x.m.fajta === "szulo") return ELETKOR.nev(x.m.ki[0]) + (t ? " " + t + " éves" : " született"); return t === 0 ? "most" : t > 0 ? t + " év múlva" : -t + " évvel ezelőtt"; }
function sorok(x) { return x.nyitva ? x.m.nyitott : x.m.sorok; }
function zoldTol(x) { return x.m.egyutt || x.m.fajta === "dupla" || x.m.fajta === "mikor" ? x.m.most[0] + x.m.t0 : null; }   /* innen új (zöld) a gyertya */
/* az elrendezés: hol a szereplők, a négyzet, a gombok */
function hely(L) {
  var x = L.f.torta, m = x.m, n = m.ki.length, k = L.keskeny, fz = k && sfAlul(), fs = k ? 15.5 : 22, sor = [], s = sorok(x), egy = s.join(" "), jobb = m.kie !== 0;   /* jobb: a négyzet a képtől jobbra áll */
  if (k) s.forEach(function (t) { t = t.replace(/ (\d+,)/g, "\u00a0$1"); var u = KZ.tor(t, 340, fs); sor = sor.concat(u.length === 2 && u[1].length < 14 ? KZ.ketSor(t.split(" ")) : u); }); else sor = egy.length > 74 ? KZ.ketSor(s.length > 1 && s[0].length < 78 && s[1].length < 78 ? s : egy.split(" ")) : [egy];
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
    if (tablas(x)) tablaHely(x, Q, k);
    return Q;
  }
  var N = m.szalag ? [250, 396] : n > 2 ? [655, 404] : n > 1 ? (jobb ? [604, 396] : [310, 396]) : [452, 396];
  Q.w = 900; Q.h = 520; Q.szal = [450, Math.max(34, 7 + szh / 2), szw, szh]; Q.y0 = 0; Q.cx = n > 2 ? [100, 304, 508] : n > 1 ? (jobb ? [136, 420] : [136, 524]) : [280];
  Q.ev = m.szalag ? [520, 398] : m.hany && n > 2 ? [668, 330] : n > 2 ? [304, 92] : n > 1 ? [jobb ? 278 : 330, 104] : [92, 130];
  Q.lap = [[98, 492, 184, 44, 18.5], [290, 492, 170, 44, 18.5]]; Q.seg = [452, 492, 116, 44, 21]; Q.kesz = [592, 492, 128, 44, 21]; Q.neg = [N[0], N[1], 80, 60]; Q.uni = [806, 512, .84];
  Q.uzen = [782, Math.max(Q.szal[1] + Q.szal[3] / 2 + 10 + uh / 2, 306 - uh / 2)];
  if (tablas(x)) tablaHely(x, Q, k);
  return Q;
}
/* ── A TÁBLÁZAT ── aranykeretben: fent a szereplők, alattuk soronként a számok; a négyzet abban a sorban áll, ahová most ír.
   Q.tb = { x, y, w, h: a keret · fej: az első sor teteje · sh: sormagasság · osz: [közép, szélesség] oszloponként · sor: a sorok } — egy sor: { c: [cellák], ir: hányadik cellába ír, jo } */
function tablaHely(x, Q, k) {
  var m = x.m, h3 = m.fajta === "harom", T = Q.tb = { k: k }, also = k ? Q.y0 + (Q.fz ? 234 : 262) : 462, fel = k ? Q.y0 + 2 : Q.szal[1] + Q.szal[3] / 2 + 20, i, n;
  if (x.tab) {   /* ④, ⑥: két oszlop, középen felül a közös életkor, jobbra: mennyivel idősebb; három testvérnél három oszlop, jobbra: mennyi együtt */
    T.osz = h3 ? (k ? [[48, 78], [128, 78], [208, 78], [308, 116]] : [[130, 120], [254, 120], [378, 120], [536, 190]]) : k ? [[62, 104], [166, 104], [293, 150]] : [[158, 176], [334, 176], [533, 206]]; if (x.nyitva) T.osz.pop();
    T.x = T.osz[0][0] - T.osz[0][1] / 2; n = T.osz[T.osz.length - 1]; T.w = n[0] + n[1] / 2 - T.x; T.y = fel;
    if (x.nyitva) { i = (k ? 187.5 : 350) - (T.x + T.w / 2); T.x += i; T.osz.forEach(function (o) { o[0] += i; }); }
    T.fej = fel + (k ? 60 : 104); T.sh = k ? (Q.fz ? 27 : 31) : 38;
    var fer = Math.floor((also - T.fej) / T.sh), sor = x.tab.sor.map(function (v, j) { return probaSor(x, v, j); });
    if (!x.kesz) sor.push({ c: T.osz.map(function (o, j) { return j === m.kie ? "?" : ""; }), ir: m.kie });
    T.sor = sor.slice(-fer);
  } else {   /* ⑤–⑧: fent a szalagok, alatta a kérdések sorai */
    var V = x.vez, St = lepes(x), db = szerep(x).n, ossz = 0; T.sor = [];
    T.osz = m.nagy && db > 2 ? (k ? [[60, 108], [157, 82], [242, 82], [327, 80]] : [[146, 170], [300, 128], [434, 128], [568, 128]]) : k ? [[72, 134], [198, 118], [312, 110]] : [[172, 224], [376, 184], [553, 170]];
    T.x = k ? 5 : 60; T.w = k ? 362 : 578; T.sv = fel + (k ? 2 : 12); T.y = T.sv + (m.nagy ? NR.szetMagas(k, db) : m.hany ? NR.hianyMagas(k, m.fajta === "utoler") : k ? (db > 1 ? 69 : 38) : db > 1 ? 124 : 76);
    T.fej = T.y + (m.hany ? (k ? 2 : 4) : k ? 24 : 34);
    V.L.forEach(function (S, j) {
      if (!S.sor || (S.f || 0) !== (St.f || 0)) return;   /* a kicsi példa sorai külön táblázat */
      ossz += S.elozo ? 2 : 1; if (j > V.i) return;
      var kesz = j < V.i || x.kesz; if (S.elozo) T.sor.push({ c: S.elozo });
      T.sor.push({ c: kesz && S.tele || S.sor.map(function (c) { return c === "?" && kesz ? S.e : c; }), ir: kesz ? -1 : S.sor.indexOf("?"), jo: kesz && !!(S.jo == null ? S.t != null && S.t === m.cel : S.jo) });
    });
    T.sh = Math.min(k ? 28 : 38, Math.floor((also - (k ? 0 : 10) - T.fej) / ossz));
  }
  T.h = T.fej + T.sor.length * T.sh + (k ? 3 : 6) - T.y;
  T.sor.forEach(function (r, j) { if (r.ir >= 0) Q.neg = [r.c.length === 2 && !x.tab ? kozep(T) : T.osz[r.ir][0], T.fej + (j + .5) * T.sh, k ? 58 : 78, T.sh - (k ? 4 : 5)]; });
  if (k && !Q.fz) Q.uzen[1] = Math.min(Math.max(T.y + T.h + 14 + Q.uh / 2, Q.y0 + 236), Q.kesz[1] - 32 - Q.uh / 2);
  if (k && Q.fz) Q.uzen[1] = Math.max(Q.uzen[1], T.y + T.h + 5 + Q.uh / 2);
}
function kozep(T) { return (T.osz[1][0] + T.osz[T.osz.length - 1][0]) / 2; }   /* a közös (egyetlen) szám helye a sorban */
function probaSor(x, v, j) {
  if (x.m.fajta === "harom") { var a0 = v - x.m.most[x.m.kie] + x.m.most[0], h = x.m.most.map(function (q) { return a0 + q - x.m.most[0]; }), e = h[0] + h[1] + h[2], kell = x.m.ossz; return { c: h.concat(e === kell ? e + " ✓" : e + (e < kell ? ", kevés" : ", sok")), ir: -1, jo: e === kell }; }
  var m = x.m, S = EE.ossz(m, 0), c = m.kie ? [S - v, v] : [v, S - v], k = EE.sorKul(m, v), jo = x.kesz && v === m.e, regi = j < x.tab.ny;
  c.push(x.nyitva ? "" : k < 0 ? (m.mese ? "fordítva" : "így fiatalabb") : k === 0 ? (m.mese ? "egyforma" : "így egyidősek") : jo ? k + " ✓" : regi ? k + " évvel" : k + (k < m.kul ? ", kevés" : ", sok"));
  return { c: c, ir: -1, jo: jo };
}
function betu(x, y, t, fs, c, b) { return '<text x="' + pcF(x) + '" y="' + pcF(y + fs * .35) + '" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="' + (b || 600) + '" font-size="' + fs + '" fill="' + (c || "#3f3260") + '">' + t + '</text>'; }
function tablaRajz(L, Q) {
  var x = L.f.torta, m = x.m, T = Q.tb, k = T.k, r = k ? 11 : 16, p = k ? 5 : 8, S = "", i, j;
  S += '<rect x="' + (T.x - p) + '" y="' + pcF(T.y - p) + '" width="' + (T.w + 2 * p) + '" height="' + pcF(T.h + 2 * p) + '" rx="' + (r + p * .7) + '" fill="' + B.ARANY + '" stroke="#8a5a14" stroke-width="' + (k ? 1.6 : 2.2) + '"/><rect x="' + (T.x - p * .45) + '" y="' + pcF(T.y - p * .45) + '" width="' + (T.w + p * .9) + '" height="' + pcF(T.h + p * .9) + '" rx="' + (r + p * .3) + '" fill="none" stroke="#fff3c4" stroke-width="' + (k ? 1.2 : 2) + '"/>';
  S += '<rect x="' + T.x + '" y="' + pcF(T.y) + '" width="' + T.w + '" height="' + pcF(T.h) + '" rx="' + r + '" fill="#fffdf6" stroke="#b98a34" stroke-width="1.2"/>';
  var elso = x.tab ? 0 : 1, sz = szerep(x), n = m.hany ? 0 : sz.n, h3 = x.tab && n > 2, egy = !x.tab && n === 1, vonal = function (y) { return '<path d="M' + (T.x + 4) + ' ' + pcF(y) + ' H' + (T.x + T.w - 4) + '" stroke="#d9c9a8" stroke-width="1.3"/>'; };
  /* a két szereplő oszlopa a tortájuk színében */
  for (i = 0; i < n && !egy; i++) { var o = T.osz[elso + i], tet = x.tab ? T.fej : T.y + 2, hh = T.fej + T.sor.length * T.sh - tet + (k ? 1 : 3); S += '<rect x="' + pcF(o[0] - o[1] / 2 + 2) + '" y="' + pcF(tet) + '" width="' + (o[1] - 4) + '" height="' + pcF(hh) + '" rx="8" fill="' + sz.szin(i) + '" opacity=".26"/>'; }
  if (x.tab) {
    var kx = (T.osz[0][0] + T.osz[1][0]) / 2, fy = T.y + (k ? 25 : 42), er = k ? 18 : 32;
    for (i = 0; i < n; i++) S += sz.arc(i, T.osz[i][0], fy, er) + B.tabla(T.osz[i][0], fy + er + (k ? 5 : 9), sz.nev(i), (k ? .56 : .84) * (sz.nev(i).length > 9 ? .84 : 1));
    if (!h3) S += betu(kx, fy - (k ? 15 : 24), "együtt", k ? 12 : 17, "#6a5a8a") + betu(kx, fy + (k ? 5 : 9), EE.ossz(m, 0), k ? 27 : 44, "#3f3260", 700);
    if (T.osz[n]) S += betu(T.osz[n][0], fy - (k ? 6 : 8), h3 ? "együtt?" : m.mese ? "mennyivel" : (sz.nev(1).length > 9 ? "mennyivel" : sz.nev(1) + " mennyivel"), k ? 13.5 : 20, "#4a3a6e") + betu(T.osz[n][0], fy + (k ? 11 : 17), h3 ? m.ossz + " kell" : m.mese ? m.mese.mennyivel : "idősebb?", k ? 13.5 : 20, "#4a3a6e");
  } else if (egy) S += betu((T.osz[1][0] + T.osz[2][0]) / 2, T.y + (T.fej - T.y) / 2 + 1, B.NEV[m.ki[0]], k ? 15 : 21, "#4a3a6e", 700);
  else for (i = 0; i < n; i++) S += betu(T.osz[1 + i][0], T.y + (T.fej - T.y) / 2 + 1, sz.nev(i), k ? (sz.nev(i).length > 12 ? 13 : 15) : 21, "#4a3a6e", 700);
  for (j = 0; j < T.sor.length; j++) {
    var R = T.sor[j], y = T.fej + j * T.sh, ky = y + T.sh / 2, ket = !x.tab && R.c.length === 2;
    if (R.jo) S += '<rect x="' + (T.x + 3) + '" y="' + pcF(y + 1.5) + '" width="' + (T.w - 6) + '" height="' + (T.sh - 3) + '" rx="8" fill="#c9efc6" stroke="#3f9a5a" stroke-width="1.8"/>'; else S += vonal(y);
    for (i = 0; i < R.c.length; i++) {
      if (i === R.ir || R.c[i] === "" || !T.osz[i]) continue;
      var szoveg = x.tab ? i === n : i === 0;
      S += betu(ket && i ? kozep(T) : T.osz[i][0], ky, R.c[i], szoveg ? (k ? (x.tab ? 14 : 12.2) : x.tab ? 20 : 18.5) : k ? 19 : 26, R.jo ? "#256e3c" : szoveg ? "#5a4a7a" : "#3f3260", szoveg ? 600 : 700);
    }
  }
  return S;
}
/* ⑤, ⑦ a táblázat fölött: két szalag közös kezdővonallal, egy rovátka egy év; a kisebb kora sárga, a többlet piros (⑦: egyforma darabokban) */
function vezSzalag(L, Q) {
  if (L.f.torta.m.nagy) return NR.szetSav(L.f.torta, lepes(L.f.torta), Q.tb, Q.tb.k);
  if (L.f.torta.m.hany) return NR.hianySav(L.f.torta, lepes(L.f.torta), Q.tb, Q.tb.k);
  var x = L.f.torta, m = x.m, T = Q.tb, k = T.k, St = lepes(x), X = k ? 62 : 156, h = k ? 21 : 36, W = k ? 303 : 478, kis = m.most[0] + x.t, i, s = "";
  var max = m.most[m.ki.length - 1] + Math.max(0, m.cel), e = W / max, koz = k ? 36 : 62, dupla = m.ki.length < 2;
  for (i = 0; i < m.ki.length; i++) {
    var y = T.sv + i * koz, kor = m.most[i] + x.t, r = k ? 13 : 23, sz = St.szam && kis;
    var piros = [[i ? m.kul : 0, PIROS, sz ? String(m.kul) : ""]], db = m.szor - 1;
    if (i && St.oszt) for (piros = []; piros.length < db;) piros.push([m.kul / db, piros.length % 2 ? "#f59a90" : PIROS, sz ? String(m.kul / db) : ""]);
    s += B.szalagdb(X, y, h, dupla ? [[m.most[0], SARGA, sz ? String(m.most[0]) : ""], [x.t, ZOLD, sz ? String(x.t) : ""]] : [[kis, SARGA, sz ? String(kis) : ""]].concat(piros), e);
    s += kor ? B.erem(m.ki[i], X - r - (k ? 14 : 30), y + h / 2, r) : B.bolcso(X - r - (k ? 14 : 30), y + h / 2 - (k ? 0 : 1), k ? .17 : .31);
  }
  if (St.meri) s += '<path d="M' + pcF(X + kis * e) + ' ' + (T.sv - (k ? 3 : 6)) + ' V' + (T.sv + koz + h + (k ? 3 : 6)) + '" stroke="#5a3a2a" stroke-width="2.4" stroke-dasharray="5 5"/>';
  return s;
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
  var x = L.f.torta, m = x.m, n = m.ki.length, k = L.keskeny, al = Q.al, kis = m.most[0] + x.t, s = "", e = "", V = x.vez, fig = figyel(x), all = x.m.oszt && !x.kesz || x.m.nagy, sin = all && x.kep;   /* all: ④, a gyertyák még a sínen állnak · ⑥: gyertya helyett az „együtt” szalag, a végén számgyertya */
  var o = k ? (n > 2 ? { R: 50, ry: 23, h: 24, h2: 22, sor: 5, koz: 16, gs: .66, lep: .56 } : { R: 76, ry: 29, h: 25, h2: 22, sor: 10, koz: 12.6, gs: .7, lep: .56 }) : n > 2 ? { R: 82, ry: 29, h: 38, h2: 36, sor: 10, koz: 13.8, gs: .86, lep: .55 } : { R: 112, ry: 36, h: 44, h2: 44, sor: 10, koz: 18.6, gs: 1.06, lep: .52 };
  o.uj = x.uj; o.fig = fig; o.alap = zoldTol(x); if (m.fajta === "dupla") { o.sor = m.most[0]; o.lep = m.szor > 2 ? .5 : .66; if (m.szor > 2) o.y0 = -.36; }   /* a zöld sor a sárga alá kerül: látszik, mikor ugyanannyi */
  if (k && n > 2 && kis > 15) { o.sor = 7; o.koz = 12; }
  m.ki.forEach(function (q, i) {
    var cx = Q.cx[i], kul = m.most[i] - m.most[0], kor = all ? 8 + Math.min(6, kul) : m.most[i] + x.t, b = all ? 0 : kis, m3 = n > 2 ? .88 : 1;   /* a sínnél a termet sem árulja el a kort */
    if (!kor) s += B.bolcso(cx, al - (k ? 34 : 104 * m3), (k ? .62 : 1.2) * m3);
    else s += B.alak(q, cx, al - (sin && k ? (m.nagy ? 68 : 50) : k ? (62 + kor * 2.3) * (n > 2 ? .96 : 1) : (112 + kor * 3.4) * m3), (k ? (sin ? .5 : .56) : sin ? .97 : 1.06) * m3 * B.termet(kor), i * 1.3);
    if (x.kep) {
      e += '<g transform="translate(' + cx + ',' + (al + (k ? 10 : 20)) + ')">' + B.torta(b, all ? 0 : kul, B.SZIN[q], o) + '</g>';
      if (m.nagy && x.kesz) e += '<g transform="translate(' + cx + ',' + (al + (k ? 8 : 10)) + ')">' + NR.szamgyertya(m.most[i], k ? .8 : n > 2 ? 1.25 : 1.5) + '</g>';
      if (V && V.kulTud && i && kul) e += cimke(cx + (k ? 64 : 96), al - (k ? 26 : 44), kul, k ? 13 : 19, "#ffc9c4");
      if (V && V.reszek) e += cimke(cx - o.R * 1.05, al + (k ? 22 : 42), kis, k ? 13 : 19, "#ffe38f");
    }
    e += B.tabla(cx, k ? 221 : 442, B.NEV[q], k ? .74 : 1.1);
  });
  var X = k ? 88 : 660;   /* a kép szélén túl is folytatódik */
  s += '<g transform="translate(' + -X + ',0)">' + B.asztal((k ? 375 : 900) + 2 * X, al, k ? 236 : 462) + '</g>' + e;
  if (sin && m.nagy) s = egyuttSzalag(Q, k, "együtt " + m.ossz) + s;   /* a falon, a szereplők mögött */
  else if (sin) { var S = EE.ossz(m, 0); s += B.gyertyasin(k ? 187.5 : (Q.cx[0] + Q.cx[n - 1]) / 2, k ? (S > 20 ? 26 : 40) : 102, [S, 0], k ? { w: 330, koz: 17, sor: 20, s: .6, tav: 30 } : { w: 590, koz: 19, sor: 40, s: .86, tav: 40 }); }
  return s;
}
function egyuttSzalag(Q, k, t) { var a = Q.cx[0], b = Q.cx[Q.cx.length - 1]; return NR.egyutt(k ? 187.5 : (a + b) / 2, k ? 5 : Q.szal[1] + Q.szal[3] / 2 + 12, Math.max(k ? 190 : Math.min(300, b - a - 100), t.length * (k ? 8.6 : 13) + (k ? 24 : 34)), k ? 25 : 38, t); }
function meseRajz(L, Q) {   /* ⑥ nem életkoros mese: két tárgy az asztalon */
  var x = L.f.torta, k = L.keskeny, X = k ? 88 : 660, M = NR.meseKep(x, Q, k);
  return (x.kep ? egyuttSzalag(Q, k, (x.m.mi === "alma" || x.m.mi === "szalag" ? "együtt " : "összesen ") + x.m.ossz + " " + x.m.egyseg) : "") + M.hatul + '<g transform="translate(' + -X + ',0)">' + B.asztal((k ? 375 : 900) + 2 * X, Q.al, k ? 236 : 462) + '</g>' + M.elol;
}
/* szalagos kép: közös kezdővonal, egy rovátka egy év; a rövid szalagon ott állnak a gyertyák is */
function szalagKep(L, Q) {
  var x = L.f.torta, m = x.m, k = L.keskeny, V = x.vez, kis = m.most[0] + x.t, max = m.most[1] + hatarok(x)[1], X = k ? 84 : 136, e = (k ? 262 : 500) / max, h = k ? 27 : 44, y = k ? [58, 156] : [122, 276], r = k ? 27 : 48, s = "", i;
  if (Q.fz) y = [74, 162];   /* telefonon, füzettel: az érmek a lapozó nyilak alatt */
  var ex = X - r - (k ? 12 : 22), z = zoldTol(x), u = z == null ? 0 : x.t - m.t0, alap = u > 0 ? z : kis;   /* u: ennyi az új (zöld) rovátka, vagy ennyi tűnt el */
  function sav(kul, a, b, f) { return [[alap, SARGA, a], [Math.max(0, u), ZOLD, ""], [Math.max(0, -u), "#fffaf0", ""], [kul, PIROS, b, f]]; }
  s += '<path d="M' + X + ' ' + (y[0] - (k ? 34 : 56)) + ' V' + (y[1] + h + (k ? 12 : 18)) + '" stroke="#8a6a4a" stroke-width="2" opacity=".6"/>';
  if (x.kep) {
    s += '<path d="M' + pcF(X + kis * e) + ' ' + (y[0] + h) + ' V' + (y[1] + h) + '" stroke="#8a6a4a" stroke-width="2" stroke-dasharray="5 6" opacity=".7"/>';
    s += B.szalagdb(X, y[0], h, sav(0, V && V.reszek ? String(kis) : ""), e) + B.szalagdb(X, y[1], h, sav(m.kul, V && V.reszek && kis ? String(kis) : "", V && V.kulTud ? String(m.kul) : "", figyel(x)), e);
    if (max <= 60 && kis <= 20) for (i = 0; i < kis; i++) s += B.gyertya(X + (i + .5) * e, y[0] - 1, k ? .5 : .84, x.uj && i === kis - 1, i, z != null && i >= z ? ZOLD : "");
  }
  m.ki.forEach(function (q, j) {
    var ey = y[j] + h / 2 - (k ? 6 : 8);
    s += !(m.most[j] + x.t) ? B.bolcso(ex, ey - (k ? 6 : 10), k ? .42 : .72) : B.erem(q, ex, ey, r);
    s += B.tabla(Math.max(ex, k ? (B.NEV[q].length * 5.6 + 20) * .58 + 2 : (B.NEV[q].length * 5.6 + 20) * .9 + 4), y[j] + h / 2 + r + (k ? 4 : 8), B.NEV[q], k ? .58 : .9);
  });
  return s;
}
function gomb(g, t, sz, sotet, hiv) {
  return '<g class="ka-gomb" data-t="' + t + '" transform="translate(' + g[0] + ' ' + pcF(g[1]) + ')"><rect' + (hiv ? ' class="kpc-lukt2"' : '') + ' x="' + -g[2] / 2 + '" y="' + -g[3] / 2 + '" width="' + g[2] + '" height="' + g[3] + '" rx="13" fill="' + (sotet ? "#8a5fb0" : "#fffaf0") + '" stroke="' + (hiv ? "#d8a21e" : sotet ? "#5a3f78" : "#8a5fb0") + '" stroke-width="2.6"/>' +
    '<text y="' + g[4] * .33 + '" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="' + g[4] + '" fill="' + (sotet ? "#fff" : "#5a3f66") + '">' + sz + '</text></g>';
}
function negyzet(N, x, k) {   /* ide írja a választ */
  var ir = irhat(x), fs = N[3] * .66, S = x.vez && !x.kesz ? lepes(x) : null, meg = x.kesz || !!(S && S.vege), v = meg ? String(x.m.e) : x.be, tb = tablas(x);   /* tb: a négyzet a táblázat egyik sorában áll · meg: megvan a válasz, a négyzetben marad */
  var alatt = S && !S.vege ? S.egys || (S.kul ? "évvel" : x.m.egyutt ? "évesek" : S.e !== undefined ? "éves" : x.m.egyseg || "éves") : x.m.egyseg || "éves";
  var fol = k ? "" : x.m.egyutt && !(S && S.egys) ? "Együtt" : "", szo = function (t, y) { return '<text y="' + y + '" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="' + (k ? 13.5 : 18) + '" fill="#4a3a6e">' + t + '</text>'; };
  return '<g pointer-events="none" transform="translate(' + N[0] + ' ' + pcF(N[1]) + ')"' + (ir || meg ? "" : ' opacity=".45"') + '><rect' + (ir && !x.be ? ' class="kpc-lukt2"' : '') + ' x="' + -N[2] / 2 + '" y="' + -N[3] / 2 + '" width="' + N[2] + '" height="' + N[3] + '" rx="10" fill="#fffef9" stroke="' + (meg ? "#3f9a5a" : "#d8a21e") + '" stroke-width="3.4"/>' +
    '<text y="' + fs * .36 + '" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="' + fs + '" fill="' + (meg ? "#2f8a4b" : "#3f3260") + '">' + v + '</text>' + (tb ? "" : szo(alatt, N[3] / 2 + (k ? 15 : 21))) + (fol && !tb ? szo(fol, -N[3] / 2 - 9) : "") + '</g>';
}
function irhat(x) { return !x.kesz && (!x.vez || lepes(x).e !== undefined); }   /* most számot várunk-e */
function rajz(L) {
  var x = L.f.torta, k = L.keskeny, Q = hely(L), V = x.vez, s = hatter(k, Q.h), tb = tablas(x), S = V ? lepes(x) : null, elore = V && S.l && celja(x) > x.t;
  if (tb) s += '<g pointer-events="none">' + (x.vez ? vezSzalag(L, Q) : "") + tablaRajz(L, Q) + '</g>';
  else s += '<g pointer-events="none"' + (k ? ' transform="translate(0 ' + pcF(Q.y0) + ')"' : '') + '>' + (x.m.mese ? meseRajz(L, Q) : x.m.fajta === "utoler" ? NR.osszeKep(x, k, Q.fz, hatarok(x)[1]) : x.m.szalag ? szalagKep(L, Q) : tortaKep(L, Q)) + '</g>';
  if (lapozhat(x)) {
    var H = hatarok(x), lf = Q.fz ? ["◀", "▶"] : ["◀ Egy évvel vissza", "Eltelik egy év ▶"];
    if (x.t > H[0]) s += gomb(Q.lap[0], "vissza", lf[0], 0, V && S.l && !elore); if (x.t < H[1]) s += gomb(Q.lap[1], "elore", lf[1], 0, elore);
  }
  if (!tb && (lapozhat(x) || x.t !== 0 || x.lap || x.m.fajta === "szulo")) s += '<g pointer-events="none">' + KZ.tabla(Q.ev[0], Q.ev[1], k ? 118 : 164, k ? 26 : 36, [evNev(x)], k ? 15 : 19, "#ffe9b0") + '</g>';
  if (!x.kesz) {
    if (!V && !x.segitett) s += gomb(Q.seg, "seg", "Segíts!");
    if (!V || !S.l) s += gomb(Q.kesz, "kesz", V && (S.vege || S.tov) ? "Tovább ▶" : "Kész ✓", 1);
  }
  s += (tb && !irhat(x) ? "" : negyzet(Q.neg, x, k)) + '<g pointer-events="none">' + KZ.tabla(Q.szal[0], Q.szal[1], Q.szal[2], Q.szal[3], Q.sor, Q.fs, "#fffaf0");
  if (x.uzen) s += KZ.tabla(Q.uzen[0], Q.uzen[1], Q.uw, Q.uh, Q.us, k ? 16 : 20, "#fff3c8");
  x.uj = false;
  return s + '</g>' + ZT_RAJZ.defs() + B.defs();
}

/* ═════════════════ A MENET ═════════════════ */
function szol(x, t) { x.uzen = t; jlRajz(); mondd(EN.hang(t)); }
function lapoz(L, d) {
  var x = L.f.torta, H = hatarok(x), t = x.t + d; if (!lapozhat(x) || t < H[0] || t > H[1]) return;
  x.t = t; x.uj = d > 0; x.kep = true; hangGomb();
  if (x.vez && lepes(x).l && t === celja(x)) { lep(L); return; }   /* megérkezett a kérdezett évbe */
  jlRajz();
}
function nyom(L, t) {
  var x = L.f.torta; if (x.kesz) return;
  if (t === "vissza" || t === "elore") { lapoz(L, t === "elore" ? 1 : -1); return; }
  if (t === "seg") { if (!x.vez && !x.segitett) { hangGomb(); if (x.m.oszt) segits(L); else vezet(L); } return; }
  if (t === "kesz") { if (x.vez) vezKesz(L); else kesz(L); return; }
  if (!irhat(x)) return;
  if (t === "torol") x.be = x.be.slice(0, -1); else if (x.be.length < 3) x.be = x.be === "0" ? t : x.be + t; else return;
  hangGomb(); jlRajz();
}
function kesz(L) {
  var x = L.f.torta, v = parseInt(x.be, 10); hangGomb();
  if (x.be === "") { szol(x, "Írd be a választ a négyzetbe!"); return; }
  if (x.nyitva) { par(L, v); return; }
  if (x.tab && x.m.oszt) { proba(L, v); return; }
  if (v === x.m.e) { if (x.tab) x.tab.sor.push(v); igaz(L); return; }
  if (x.tab && x.tab.sor.indexOf(v) >= 0) { x.be = ""; szol(x, "Ezt már kipróbáltad. Írj egy másikat!"); return; }
  x.be = ""; jlRossz(String(v), L.f.naplo);
  if (++x.tev > 1) { vezet(L); return; }
  x.kep = true;
  if (x.m.oszt) { x.tab = { sor: v > EE.ossz(x.m, 0) ? [] : [v], ny: 0 }; szol(x, EE.sug(x.m, v)); return; }   /* ④: kinyílik a táblázat, az első sorban az ő száma */
  if (x.m.nagy) { x.tab = { sor: EN.sorba(x.m, v) ? [v] : [], ny: 0 }; szol(x, EN.sug(x.m, v)); return; }   /* ⑥: a táblázat az ő számával */
  if (x.m.gon < 5) x.lap = true;
  else { var ev = (x.m.hany ? EN : EE).tippEv(x.m, v), H = hatarok(x); x.t = ev != null && ev >= H[0] && ev <= H[1] ? ev : x.m.t0; }   /* ⑤, ⑦, ⑧: a kép arra az évre áll, amit mondott */
  szol(x, ELETKOR.sug(x.m, v));
}
/* ④ legelső feladata: „Hány éves lehet?” Két lehetséges pár után derül ki a különbség; a két sor a táblázatban marad */
function par(L, v) {
  var x = L.f.torta, m = x.m, S = EE.ossz(m, 0), P = x.tab.sor; x.be = "";
  if (v > S) { szol(x, "Együtt csak " + S + " évesek. Írj kisebbet!"); return; }
  if (P.indexOf(v) >= 0) { szol(x, "Ezt már írtad. Írj egy másikat!"); return; }
  P.push(v); hangCsilla();
  if (P.length < 2) { szol(x, "Lehet! Írj egy másikat is!"); return; }
  x.nyitva = false; x.tab.ny = P.length; x.uzen = "Ez is lehet. Sok jó pár van!"; jlRajz(); mondd(x.uzen + " " + m.sorok.join(" "));
}
/* ④ a táblázatban: a nem talált szám próba, nem tévedés; a sora ott marad */
function proba(L, v) {
  var x = L.f.torta, P = x.tab.sor; x.be = "";
  var volt = P.indexOf(v);
  if (v === x.m.e) { if (volt >= 0) P.splice(volt, 1); if (volt >= 0 && volt < x.tab.ny) x.tab.ny--; P.push(v); igaz(L); return; }   /* a „lehet” sorok közül is lehet jó: lekerül a táblázat aljára */
  if (volt >= 0) { szol(x, "Ezt már kipróbáltad. Írj egy másikat!"); return; }
  if (v <= EE.ossz(x.m, 0)) { P.push(v); x.proba++; if (x.tev + x.proba > 1) x.merre = true; }
  szol(x, (x.proba === 1 && EE.sorKul(x.m, v) > 0 ? "Jó próba! " : "") + EE.sug(x.m, v, x.merre));
}
function segits(L) {
  var x = L.f.torta, P, u; x.segitett = x.merre = true; L.f.vezet = true; J.allomasHibatlan = false; x.kep = true; x.be = "";
  if (!x.tab) x.tab = { sor: [], ny: 0 };
  P = x.tab.sor; u = P[P.length - 1];
  szol(x, x.nyitva || u == null || u === x.m.e ? "Írj egy számot " + ELETKOR.nev(x.m.ki[x.m.kie]) + " alá! A másikat a táblázat kiszámolja." : EE.sug(x.m, u, true));
}
/* ── végigvezetés: a lépések az eletkor.js-ben ── */
function vezet(L) {
  var x = L.f.torta; x.vez = { L: ELETKOR.lepesek(x.m, !!vtTar(PALYA).kicsiben), i: -1, hiba: 0, kulTud: false, reszek: false };
  L.f.vezet = true; J.allomasHibatlan = false;   /* „Segíts!” után sem számít elsőre jónak (csillámpor, „Hibátlan állomás” jelvény) */
  x.kep = true; x.lap = false; x.tab = null; x.be = ""; x.t = x.m.t0; lep(L);
}
function lep(L) {
  var x = L.f.torta, V = x.vez, S; V.i++; V.hiba = 0; x.be = ""; S = lepes(x);
  if (S.l && x.t === celja(x)) { lep(L); return; }
  if (S.t != null) x.t = S.t;
  if (S.kul || S.l) V.kulTud = false;   /* lapozás közben és utána a gyerek veszi észre, hogy ugyanannyi; a szám csak a válasza után látszik */
  szol(x, S.sz);
}
function vezKesz(L) {
  var x = L.f.torta, V = x.vez, S = lepes(x), v = parseInt(x.be, 10), sz = x.m.szalag; hangGomb();
  if (S.l) return;
  if (S.vege) { igaz(L); return; }
  if (S.tov) { lep(L); return; }
  if (x.be === "") { szol(x, "Írd be a számot a négyzetbe!"); return; }
  if (v === S.e) { if (S.kul) V.kulTud = true; hangCsilla(); lep(L); return; }
  x.be = ""; V.hiba++;
  if (S.kul) { szol(x, sz ? "Számold meg a piros rész rovátkáit! A hosszú rovátka tíz." : "Számold meg a piros gyertyákat!"); return; }
  if (S.hint) { szol(x, S.hint); return; }
  if (x.m.gon > 1 && !x.m.kie) { szol(x, "Számold meg a sárga gyertyákat!"); return; }   /* a fiatalabb tortáján csak sárga van */
  if (V.hiba > 1) V.reszek = true;   /* a részek számmal is látszanak; összeadni neki kell */
  szol(x, x.m.gon === 1 ? "Számold meg a gyertyákat!" : "A sárga és a piros " + (sz ? "rész" : "gyertya") + " együtt mennyi?");
}
function igaz(L) {
  var f = L.f, x = f.torta, t = vtTar(PALYA), kicsiProba = x.m.fajta === "parok" && x.m.kicsi && !x.segitett && !x.tev, vezetett = !!x.vez || x.segitett || x.merre && !kicsiProba, mondott = !!x.vez;   /* mondott: a végigvezetés utolsó mondata már kint van */
  if (!J.tortaJatek) { J.tortaJatek = true; t.jatek++; }
  if (x.vez && x.m.nagy) t.kicsiben = true;   /* ⑥: a kis számos előzményt már látta, többször nem jön */
  vtKonyvel(t, { lep: x.m.lep, kicsi: x.m.kicsi, elsore: !x.tev && !x.proba, vezetett: vezetett, semleges: kicsiProba && x.proba > 0 }, ELETKOR.lepMax());
  if (vezetett) t.testver = { lep: x.m.lep, m: ELETKOR.testver(x.m.lep, x.m.m) }; else delete t.testver;   /* a következő feladat */
  ment();
  var elo = x.m.fajta === "szulo";   /* az élő példa után a gondolat is elhangzik */
  x.kesz = true; x.kep = true; x.t = x.m.cel; if (!mondott) x.uzen = elo ? "Igaz! " + x.m.kul + " és " + x.m.e + ": kétszer annyi." : "Igaz!";
  hangCsilla(); if (!mondott) mondd(x.uzen);
  var allVege = taModE() && taAllomasVege();   /* a jó válasz pillanatában kell eldönteni (az értékelés lépteti a számlálót) */
  jlJo("Igaz!", null, function (tovabb) {
    var veg = allVege ? function () { sfFelre(); L.allKesz = true; if (taUtolso()) bhVege(L, tovabb); else bhAllomas(L, tovabb); } : tovabb;
    KZ.varj(f, mondott ? 200 : elo ? 4000 : x.tab ? 2600 : 1500, veg);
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
    if (x.nyitva) return { gepel: x.tab.sor.length + 1, sor: "Backspace Backspace Backspace " + (x.tab.sor.length + 1) };
    if (V) {
      var S = lepes(x);
      if (S.l) { for (i = Math.abs(celja(x) - x.t); i > 0; i--) r.push(g(celja(x) > x.t ? "elore" : "vissza")); return { katt: r }; }
      if (S.vege || S.tov) return { katt: [g("kesz")] };
    }
    var e = V ? lepes(x).e : x.m.e; return { gepel: e, sor: "Backspace Backspace Backspace " + String(e).split("").join(" ") };
  }
};
})();
