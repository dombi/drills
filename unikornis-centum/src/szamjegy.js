/* ============ 3i8) 💰 SZÁMJEGY — a Kincstár feladatai (1–2. lépcső; 1. kód-kör, 2027-01-02) ============
   Tervlap: terv/kastely-kincstar-tervlap.html 4., 7. és 7/b. pont (✅). Csak számol és mondatot ad: a minták, a hibák oka és a végigvezetés lépései. A képet és a
   menetet a szamasztal.js rajzolja. Zárt névtér, kifelé: SZAMJEGY. Egy minta tömb, hogy a mentésben (testvérfeladat) is megálljon:
     ① Számjegy vagy szám?  ["ket", p, u] hány számot, aztán hány számjegyet · ["szj", p, u] hány számjegyet · ["hanyas", j, p, u] hány j számjegyet ·
                            ["oldal", D] visszafelé: D számjegyből hány oldal
     ② Szedd le, ami nem kell!  ["tol", p, u] hány szám p-től u-ig · ["koz", p, u] nagyobb p-nél, de kisebb u-nál
   x (a feladat állása): S: 0 egyedül · 1 koppint · 2– a végigvezetés kérdései; h: hányadik kis súgásnál tart; maj: volt már rávezető kérdés; mell: a mellékkérdés válasza;
   szet: a szétvált számok; levett, lada: ② a levett kártyák, és a ládába kerültek-e már. */
var SZAMJEGY = (function () {
var OSSZ = 13;   /* ennyi lépcsője lesz a Kincstárnak (jelvények) */
/* párok: [feladat, testvére]. A jó válasz sehol sem egyezik egy közbülső válasszal (probacsapat/gepi/matek.js is nézi) */
var LEPCSO = {
  1: { kicsi: [[["ket", 9, 12], ["ket", 8, 12]]],
       rendes: [[["szj", 6, 15], ["szj", 8, 21]], [["hanyas", 2, 12, 25], ["hanyas", 3, 23, 42]], [["oldal", 41], ["oldal", 57]],
                [["szj", 5, 17], ["szj", 7, 14]], [["hanyas", 4, 34, 47], ["hanyas", 1, 8, 21]], [["oldal", 35], ["oldal", 49]],
                [["szj", 4, 13], ["szj", 9, 20]], [["hanyas", 5, 45, 58], ["hanyas", 6, 56, 71]], [["oldal", 29], ["oldal", 63]]] },
  2: { kicsi: [[["tol", 3, 9], ["tol", 4, 11]]],
       rendes: [[["tol", 6, 13], ["tol", 5, 11]], [["koz", 4, 12], ["koz", 5, 14]], [["tol", 7, 15], ["tol", 4, 14]], [["koz", 3, 12], ["koz", 2, 13]],
                [["tol", 5, 14], ["tol", 7, 14]], [["koz", 5, 15], ["koz", 4, 13]]] }
};
function lepMax() { var n = 0; while (LEPCSO[n + 1]) n++; return n; }
/* ── ragok ── */
function mely(n) { var d = n % 10; return d ? d === 3 || d === 6 || d === 8 : [2, 3, 6, 8].indexOf(Math.floor(n / 10) % 10) >= 0; }
function rag(n, m, v) { return n + "-" + (mely(n) ? m : v); }
function tol(n) { return rag(n, "tól", "től"); } function ra(n) { return rag(n, "ra", "re"); } function ben(n) { return rag(n, "ban", "ben"); } function bol(n) { return rag(n, "ból", "ből"); } function nal(n) { return rag(n, "nál", "nél"); }
function az(n) { return n === 1 || String(n).charAt(0) === "5" ? "az " : "a "; } function a(n) { return az(n) + n; }   /* az(55) + ben(55) = „az 55-ben” */
function A(n) { return a(n).charAt(0).toUpperCase() + a(n).slice(1); }
function szor(n) { var d = n % 10; return n + "-" + (d === 5 ? "ször" : mely(n) ? "szor" : "szer"); }
function as(j) { return j + "-" + ["", "es", "es", "as", "es", "ös", "os", "es", "as", "es"][j]; }

function feladat(lep, kicsi, M) {
  var q = { lep: lep, kicsi: !!kicsi, m: M, mod: M[0], fajta: M[0] === "ket" ? "szj" : M[0] === "koz" ? "tol" : M[0] }, n, tolig;
  if (q.fajta === "szj") {
    q.p = M[1]; q.u = M[2]; q.N = q.u - q.p + 1; q.E = 10 - q.p; q.K = q.u - 9; q.e = q.E + 2 * q.K; tolig = tol(q.p) + " " + q.u + "-ig";
    q.hosszu = ["Leírom a számokat " + tolig + ".", q.mod === "ket" ? "Hány számot írtam le?" : "Hány számjegyet írtam le?"]; q.rovid = [tolig, q.mod === "ket" ? "Hány szám?" : "Hány számjegy?"];
    q.hosszu2 = [q.hosszu[0], "Hány számjegyet írtam le?"]; q.rovid2 = [tolig, "Hány számjegy?"];
    q.keplet = q.E + " + " + 2 * q.K + " ="; q.szab = "az egyjegyű szám egy számjegy, a kétjegyű kettő, a háromjegyű három. Számold meg őket külön!";
  } else if (q.fajta === "hanyas") {
    q.j = M[1]; q.p = M[2]; q.u = M[3]; q.N = q.u - q.p + 1; q.DD = 11 * q.j; q.T = q.O = 0; for (n = q.p; n <= q.u; n++) { if (Math.floor(n / 10) === q.j) q.T++; if (n % 10 === q.j) q.O++; }
    q.e = q.T + q.O; tolig = tol(q.p) + " " + q.u + "-ig"; q.hosszu = ["Leírom a számokat " + tolig + ".", "Hány " + as(q.j) + " számjegyet írtam le?"]; q.rovid = [tolig, "Hány " + as(q.j) + " számjegy?"];
    q.keplet = q.T + " + " + q.O + " ="; q.szab = "nézd végig a tízesek helyét, aztán az egyesek helyét! Így egy számjegy sem marad ki.";
  } else if (q.fajta === "oldal") {
    q.D = M[1]; q.M = q.D - 9; q.K = q.M / 2; q.e = 9 + q.K;
    q.hosszu = ["1-től kezdve megszámoztam egy füzet oldalait.", "Összesen " + q.D + " számjegyet írtam le. Hány oldalas a füzet?"]; q.rovid = ["Füzet, 1-től számozva: " + q.D + " számjegy", "Hány oldalas a füzet?"];
    q.keplet = "9 + " + q.K + " ="; q.szab = "az egyjegyű oldalak egy-egy számjegyet visznek el. Ami marad, abból minden kétjegyű oldal kettőt.";
  } else {
    q.p = M[1]; q.u = M[2]; q.ki = q.mod === "koz"; q.nem = q.ki ? q.p : q.p - 1; q.veg = q.ki ? q.u - 1 : q.u; q.e = q.veg - q.nem; q.nk = []; for (n = 1; n <= q.u; n++) if (n <= q.nem || n > q.veg) q.nk.push(n);
    q.hosszu = [q.ki ? "Hány egész szám nagyobb " + nal(q.p) + ", de kisebb " + nal(q.u) + "?" : "Hány szám van " + tol(q.p) + " " + q.u + "-ig, ha a két végét is számolod?"];
    q.rovid = [q.ki ? "Nagyobb " + nal(q.p) + ", kisebb " + nal(q.u) : tol(q.p) + " " + q.u + "-ig", "Hány szám?"]; q.szedd = "Szedd le, ami nem kell!";
    q.keplet = q.u + " − " + q.nk.length + " ="; q.szab = "1-től számolva az utolsó szám elárulja, hány szám van. Abból csak azt kell elvenned, ami nem kell.";
  }
  return q;
}
/* a pár másik fele, vagy null, ha a minta már nincs ezen a lépcsőn */
function testver(lep, M) {
  var j = JSON.stringify(M), t = null; if (!LEPCSO[lep]) return null;
  LEPCSO[lep].kicsi.concat(LEPCSO[lep].rendes).forEach(function (p) { if (JSON.stringify(p[0]) === j) t = p[1]; if (JSON.stringify(p[1]) === j) t = p[0]; });
  return t;
}
function kicsiE(lep, M) { var j = JSON.stringify(M); return LEPCSO[lep].kicsi.some(function (p) { return p.some(function (q) { return JSON.stringify(q) === j; }); }); }

/* ═════ a végigvezetés ═════ minden fajtánál: segit(x, m) → a következő mondat · valasz(x, m, v) → { uz, jo } vagy null (nem ismerős hiba: jön a segít) ·
   kopp(x, m, n) → { uz } · kell(x, m): a szám, amit most várunk (a gépi próbának) */
function lepj(x, S, uz) { x.S = S; x.h = 0; x.mell = 0; return { uz: uz, jo: true }; }
var FK = {
  szj: {
    segit: function (x, m) {
      if (x.S < 2) { x.S = 1; return !x.egy ? "Koppints a 9-re" + (x.ket ? "!" : ", aztán a 10-re!") : "Most koppints a 10-re!"; }
      x.h++;
      if (x.S === 2) return "Számold meg a sárga kártyákat " + a(x.ket) + " helyén!";
      if (x.S === 3) return x.h === 1 ? "A 10 az első kétjegyű. Onnan számolj " + m.u + "-ig!" : "Megszámoztam őket. Hány van?";
      x.mell = x.h === 1 && !x.egyOk ? m.E : 0; x.mellE = true;
      if (x.h === 1 && x.egyOk) return "A kétjegyűekben " + szor(m.K) + " 2 számjegy van, az egyjegyűekben " + m.E + ".";
      return x.h === 1 ? "A kétjegyűekben " + szor(m.K) + " 2 számjegy van. És az egyjegyűekben?" : "Szétszedtem mindet. Számold meg a sárga kártyákat!";
    },
    valasz: function (x, m, v) {
      if (x.mell && v === x.mell && (!x.S || x.S === 4)) { x.mell = 0; if (x.S && x.mellE) x.egyOk = true; return { uz: "Igaz! Akkor hány számjegyet írtam le összesen?", jo: true }; }
      if (x.S === 2 && v === 2) return lepj(x, 3, "Igaz! Hány ilyen kétjegyű szám van a sorban?");
      if (x.S === 3 && v === m.K) return lepj(x, 4, "Igaz! Akkor hány számjegyet írtam le összesen?");
      if (x.S === 3 && v === m.N) return { uz: "Ennyi szám van összesen. De mind kétjegyű?" };
      if (x.S === 3 && v === m.K - 1) return { uz: "Majdnem! A 10 is kell, és " + a(m.u) + " is." };
      if (x.S === 4 && !x.egyOk && v === 2 * m.K) { x.mell = m.E; x.mellE = true; return { uz: "Ennyi van a kétjegyűekben. És az egyjegyűekben?" }; }
      if ((!x.S && !x.maj || x.S === 4 && x.h < 1) && v === m.N) { x.maj = true; x.mell = 2; x.mellE = false; if (x.S) x.h = 1; return { uz: "Ennyi számot írtam le. Hány számjegy van a 10-ben?" }; }
      if (!x.S && !x.maj && v === 2 * m.N) { x.maj = true; return { uz: "Mindegyik számban két számjegy van?" }; }
      if (!x.S && !x.maj && v < m.e && v > m.e - 4) { x.maj = true; return { uz: "Majdnem! " + A(m.p) + " is kell, és " + a(m.u) + " is." }; }
      return null;
    },
    kopp: function (x, m, n) {
      if (x.S !== 1 || x.szet[n]) return null; x.szet[n] = true; if (n < 10) x.egy = n; else x.ket = n;
      if (x.egy && x.ket) return lepj(x, 2, "Hány számjegy lett " + az(x.ket) + bol(x.ket) + "?");
      return { uz: x.egy ? "Most koppints a 10-re!" : "Most koppints a 9-re!", jo: true };
    },
    kell: function (x, m) { return x.S === 2 ? 2 : x.S === 3 ? m.K : m.e; }, jelol: function (x) { return x.S === 1 ? (x.egy ? 10 : 9) : 0; }
  },
  hanyas: {
    segit: function (x, m) {
      if (x.S < 2) { x.S = 1; return "Koppints " + az(m.DD) + ra(m.DD) + "!"; }
      x.h++;
      if (x.S < 4) return x.h === 1 ? "Csak a sárga kártyákat nézd! Hány " + as(m.j) + " van köztük?" : "Megszámoztam őket. Hány van?";
      return x.h === 1 ? "A tízesek helyén " + m.T + " van, az egyesek helyén " + m.O + "." : "Megszámoztam mindet. Hány van?";
    },
    valasz: function (x, m, v) {
      if (x.mell && v === x.mell && (!x.S || x.S === 4)) { x.mell = 0; return { uz: "Igaz! Akkor hány " + as(m.j) + "t írtam le összesen?", jo: true }; }
      if (x.S === 2 && v === m.T) return lepj(x, 3, "Igaz! És hány " + as(m.j) + " áll az egyesek helyén?");
      if (x.S === 3 && v === m.O) return lepj(x, 4, "Igaz! Akkor hány " + as(m.j) + "t írtam le összesen?");
      if ((!x.S && !x.maj || x.S === 4 && !x.h) && v === m.e - 1) { x.maj = true; x.mell = 2; if (x.S) x.h = 1; return { uz: "Majdnem! Hány " + as(m.j) + " van " + az(m.DD) + ben(m.DD) + "?" }; }
      if (x.S || x.maj) return null;
      x.maj = true;
      if (v === m.N) return { uz: "Ennyi számot írtam le. Mindegyikben van " + as(m.j) + "?" };
      if (v === m.T) { x.mell = m.O; return { uz: "Ennyi van a tízesek helyén. És az egyesek helyén?" }; }
      if (v === m.O) { x.mell = m.T; return { uz: "Ennyi van az egyesek helyén. És a tízesek helyén?" }; }
      return null;
    },
    kopp: function (x, m, n) { if (x.S !== 1) return null; if (n !== m.DD) return { uz: "Koppints " + az(m.DD) + ra(m.DD) + "!", raz: true }; x.szet[n] = true; return lepj(x, 2, "Hány " + as(m.j) + " áll a tízesek helyén?"); },
    kell: function (x, m) { return x.S === 2 ? m.T : x.S === 3 ? m.O : m.e; }, jelol: function (x, m) { return x.S === 1 ? m.DD : 0; }
  },
  oldal: {
    segit: function (x, m) {
      if (x.S < 2) { x.S = 1; return !x.egy ? "Koppints a 9. oldalra" + (x.ket ? "!" : ", aztán a 10-re!") : "Most koppints a 10. oldalra!"; }
      x.h++;
      if (x.S === 2) return "Mindegyiken egy számjegy áll, 1-től 9-ig.";
      if (x.S === 3) return m.D + " számjegyet írtam le. Ebből 9 már elfogyott.";
      if (x.S === 4) return x.h === 1 ? "Nézd a 10. oldalt! Hány számjegy kell egy ilyen oldalra?" : "Hányszor van meg " + az(m.M) + ben(m.M) + " a 2?";
      return "Az első 9 oldal is a füzethez tartozik!";
    },
    valasz: function (x, m, v) {
      if (x.S === 2 && v === 9) return lepj(x, 3, "Igaz! Hány számjegy maradt a többi oldalra?");
      if (x.S === 3 && v === m.M) return lepj(x, 4, "Igaz! Hány kétjegyű oldalra elég " + a(m.M) + " számjegy?");
      if (x.S === 4 && v === 2 && x.h === 1) return { uz: "Igaz! Akkor hány ilyen oldalra elég " + a(m.M) + " számjegy?", jo: true };
      if (x.S === 4 && v === m.K) return lepj(x, 5, "Igaz! Akkor hány oldalas a füzet?");
      if (x.S || x.maj) return null;
      x.maj = true;
      if (v === m.D) return { uz: "Ennyi számjegyet írtam le. Lehet egy oldalon több számjegy is?" };
      if (v === (m.D - 1) / 2 || v === (m.D + 1) / 2) return { uz: "Minden oldalra két számjegy kell? Nézd meg az elejét!" };
      if (v === m.K) return { uz: "Ennyi a kétjegyű oldal. És az első 9?" };
      return null;
    },
    kopp: function (x, m, n) {
      if (x.S !== 1 || x.szet[n]) return null; x.szet[n] = true; if (n < 10) x.egy = n; else x.ket = n;
      if (x.egy && x.ket) return lepj(x, 2, "Hány számjegy kellett az első 9 oldalra?");
      return { uz: x.egy ? "Most koppints a 10. oldalra!" : "Most koppints a 9. oldalra!", jo: true };
    },
    kell: function (x, m) { return x.S === 2 ? 9 : x.S === 3 ? m.M : x.S === 4 ? m.K : m.e; }, jelol: function (x) { return x.S === 1 ? (x.egy ? 10 : 9) : 0; }
  },
  tol: {   /* itt S helyett a láda vezet: előbb leszedi, ami nem kell, aztán a ládába csúsztak számát kérdezzük */
    segit: function (x, m) {
      if (!x.kep) { x.kep = x.ujra = true; return m.szedd; }   /* a testvérfeladatnál nem volt kép: most előjönnek a kártyák */
      if (!x.lada) return nyit(x, m);
      x.h++; x.S = 1;
      return x.h === 1 ? "Hány kártya volt az elején? Az utolsó szám elárulja!" : x.h === 2 ? m.u + " kártya volt, " + m.nk.length + " kártyát levettél. Hány van a ládában?" : "Kinyitottam a ládát. Számold meg őket!";
    },
    valasz: function (x, m, v) {
      if (x.kep && !x.lada) return { uz: nyit(x, m), jo: true };
      if (x.S || x.maj) return null;
      x.maj = true;
      if (v === m.u - m.p) return { uz: m.ki ? "Majdnem! Kisebb-e " + a(m.u) + " önmagánál?" : "Majdnem! " + A(m.p) + " is kell, és " + a(m.u) + " is." };
      if (m.ki && v === m.u - m.p + 1) return { uz: "Majdnem! Nagyobb-e " + a(m.p) + " önmagánál? És kisebb-e " + a(m.u) + "?" };
      return null;
    },
    kopp: function (x, m, n) {
      if (!x.kep || x.lada || x.levett[n]) return null;
      if (m.nk.indexOf(n) < 0) { x.felre++; return { uz: A(n) + (n === m.nem + 1 ? " is kell, onnan indulunk!" : " kell, azt hagyd ott!"), raz: true }; }
      x.levett[n] = true; return { uz: "", le: true, mind: m.nk.every(function (q) { return x.levett[q]; }) };
    },
    kell: function (x, m) { return m.e; }, jelol: function (x, m) { var i; if (!x.kep || x.lada) return 0; if (!Object.keys(x.levett).length) return m.nk[0]; if (!x.sugott) return 0; for (i = 0; i < m.nk.length; i++) if (!x.levett[m.nk[i]]) return m.nk[i]; return 0; }
  }
};
function nyit(x, m) {
  var q = m.nk.filter(function (n) { return !x.levett[n]; }); x.sugott = true;
  return m.ki && q.every(function (n) { return n === m.p || n === m.u; }) ? (q[0] === m.p ? "Nagyobb-e " + a(m.p) + " önmagánál?" : "Kisebb-e " + a(m.u) + " önmagánál?") : q.length === 1 ? "Egy még maradt, ami nem kell!" : "Koppints azokra, amelyek nem kellenek!";
}
/* ① legelső feladata, az első kérdés: hány SZÁM van */
function elsoKerdes(x, m, v) {
  if (v === m.N) { x.resz = 1; x.maj = false; x.h = 0; return { uz: "Igaz! És hány számjegyet írtam le?", jo: true }; }
  if (!x.maj && v === m.e) { x.maj = true; return { uz: "Ennyi számjegyet írtam le. Egy fehér kártya egy szám. Hány van?" }; }
  if (!x.maj && v === m.N - 1) { x.maj = true; return { uz: "Majdnem! " + A(m.p) + " is kell, és " + a(m.u) + " is." }; }
  return null;
}
function elso(x) { return x.m.mod === "ket" && !x.resz; }
return {
  OSSZ: OSSZ, LEPCSO: LEPCSO, lepMax: lepMax, feladat: feladat, testver: testver, kicsiE: kicsiE, elso: elso, ragok: { az: az, tol: tol, ra: ra, ben: ben, bol: bol, nal: nal, a: a, szor: szor, as: as },
  uj: function (m, kep) { return { m: m, be: "", kep: kep, S: 0, h: 0, maj: false, mell: 0, szet: {}, egy: 0, ket: 0, resz: 0, levett: {}, lada: 0, felre: 0, sugott: false, tev: 0, seg: false, uzen: "", kesz: false }; },
  segit: function (x) { x.seg = x.seg || x.m.fajta !== "tol" || !x.kep || !!x.lada; if (elso(x)) return ++x.h === 1 ? "Egy fehér kártya egy szám. Hány kártya van?" : "Megszámoztam őket. Hány van?"; x.kep = x.m.fajta === "tol" ? x.kep : true; return FK[x.m.fajta].segit(x, x.m); },
  /* → { igaz } · { uz, jo: jó részválasz } · null: nem ismerős hiba, jön a segít() */
  valasz: function (x, v) { if (elso(x)) return elsoKerdes(x, x.m, v); if (v === x.m.e && !(x.m.fajta === "tol" && x.kep && !x.lada)) return { igaz: true }; return FK[x.m.fajta].valasz(x, x.m, v); },
  kopp: function (x, n) { return elso(x) ? null : FK[x.m.fajta].kopp(x, x.m, n); },
  kell: function (x) { return elso(x) ? x.m.N : FK[x.m.fajta].kell(x, x.m); },
  jelol: function (x) { return elso(x) ? 0 : FK[x.m.fajta].jelol(x, x.m); },
  /* most számot várunk-e (különben koppintást) */
  irhat: function (x) { return !x.kesz && (x.m.fajta === "tol" ? !x.kep || x.lada === 1 : x.S !== 1); }
};
})();
