/* ============ 3i8) 💰 SZÁMJEGY — a Kincstár feladatai (1–2. lépcső; 1. kód-kör, 2027-01-02) ============
   Tervlap: terv/kastely-kincstar-tervlap.html 4., 7. és 7/b. pont (✅). Csak számol és mondatot ad: a minták, a hibák oka és a végigvezetés lépései. A képet és a
   menetet a szamasztal.js rajzolja. Zárt névtér, kifelé: SZAMJEGY. Egy minta tömb, hogy a mentésben (testvérfeladat) is megálljon:
     ① Számjegy vagy szám?  ["asztal", j, számok…] elszórt kártyák, egymás után három kérdés: hány szám · hány számjegy · hány j számjegy (x.resz: 0, 1, 2)
        (a producer, 2027-01-02: a „12-től 25-ig” olyat feltételezett, amit csak a 2–3. lépcső tanít; ezért itt nincs „-tól -ig”, és a kártyák végig látszanak)
     KESOBB: ["szj", p, u] p-től u-ig hány számjegy · ["hanyas", j, p, u] hány j számjegy (a „Hány szám?” UTÁNI új lépcsőre várnak) ·
             ["oldal", D] visszafelé: D számjegyből hány oldal (még későbbre)
     ② Szedd le, ami nem kell!  ["tol", p, u] hány szám p-től u-ig · ["koz", p, u] nagyobb p-nél, de kisebb u-nál
   x (a feladat állása): S: 0 egyedül · 1 koppint · 2– a végigvezetés kérdései; h: hányadik kis súgásnál tart; maj: volt már rávezető kérdés; mell: a mellékkérdés válasza;
   szet: a szétvált számok; levett, lada: ② a levett kártyák, és a ládába kerültek-e már. */
var SZAMJEGY = (function () {
var OSSZ = 15;   /* ennyi lépcsője lesz a Kincstárnak (jelvények) */
/* párok: [feladat, testvére]. A jó válasz sehol sem egyezik egy közbülső válasszal (probacsapat/gepi/matek.js is nézi) */
var LEPCSO = {
  /* minden készletben van szám, amelyikben kétszer áll a keresett számjegy, ezért a három válasz és a „hány kártyán van” mind más szám */
  1: { kicsi: [[["asztal", 2, 7, 12, 30, 5, 22], ["asztal", 4, 41, 6, 44, 9, 20, 14]]],
       rendes: [[["asztal", 3, 35, 8, 53, 33, 60], ["asztal", 7, 71, 77, 4, 9, 60, 8]], [["asztal", 8, 18, 5, 88, 2, 40, 81], ["asztal", 6, 66, 3, 16, 70]],
                [["asztal", 5, 205, 7, 50, 55, 4, 15], ["asztal", 9, 94, 2, 300, 99, 28]], [["asztal", 1, 4, 101, 31, 60, 8, 11], ["asztal", 1, 121, 7, 10, 45]],
                [["asztal", 2, 220, 9, 36, 52, 2], ["asztal", 2, 12, 8, 202, 45, 6, 22]], [["asztal", 3, 33, 130, 7, 47, 23, 3], ["asztal", 3, 303, 62, 5, 13]]] },
  2: { kicsi: [[["tol", 3, 9], ["tol", 4, 11]]],
       rendes: [[["tol", 6, 13], ["tol", 5, 11]], [["koz", 4, 12], ["koz", 5, 14]], [["tol", 7, 15], ["tol", 4, 14]], [["koz", 3, 12], ["koz", 2, 13]],
                [["tol", 5, 14], ["tol", 7, 14]], [["koz", 5, 15], ["koz", 4, 13]]] }
};
/* kész, kipróbált feladatok, amelyek későbbi lépcsőre várnak (terv/kastely-kincstar-tervlap.html, „Az új sorrend”) */
var KESOBB = {
  sorban: [[["szj", 6, 15], ["szj", 8, 21]], [["hanyas", 2, 12, 25], ["hanyas", 3, 23, 42]], [["szj", 5, 17], ["szj", 7, 14]], [["hanyas", 4, 34, 47], ["hanyas", 1, 8, 21]],
           [["szj", 4, 13], ["szj", 9, 20]], [["hanyas", 5, 45, 58], ["hanyas", 6, 56, 71]]],
  fuzet: [[["oldal", 41], ["oldal", 57]], [["oldal", 35], ["oldal", 49]], [["oldal", 29], ["oldal", 63]]]
};
function lepMax() { var n = 0; while (LEPCSO[n + 1]) n++; return n; }
/* ── ragok ── */
function mely(n) { var d = n % 10; return d ? d === 3 || d === 6 || d === 8 : [2, 3, 6, 8].indexOf(Math.floor(n / 10) % 10) >= 0; }
function rag(n, m, v) { return n + "-" + (mely(n) ? m : v); }
function tol(n) { return rag(n, "tól", "től"); } function ra(n) { return rag(n, "ra", "re"); } function ben(n) { return rag(n, "ban", "ben"); } function bol(n) { return rag(n, "ból", "ből"); } function nal(n) { return rag(n, "nál", "nél"); }
function az(n) { return n === 1 || String(n).charAt(0) === "5" ? "az " : "a "; } function a(n) { return az(n) + n; }   /* az(55) + ben(55) = „az 55-ben” */
function A(n) { return a(n).charAt(0).toUpperCase() + a(n).slice(1); }
function szor(n) { var d = n % 10; return n + "-" + (d === 5 ? "ször" : mely(n) ? "szor" : "szer"); }
function asra(j) { return as(j) + (mely(j) ? "ra" : "re"); } function asokat(j) { return as(j) + (j === 5 ? "öket" : mely(j) ? "okat" : "eket"); }
function as(j) { return j + "-" + ["", "es", "es", "as", "es", "ös", "os", "es", "as", "es"][j]; }

function feladat(lep, kicsi, M) {
  var q = { lep: lep, kicsi: !!kicsi, m: M, mod: M[0], fajta: M[0] === "koz" ? "tol" : M[0] }, n, tolig;
  if (q.fajta === "asztal") {
    q.j = M[1]; q.t = M.slice(2); q.N = q.t.length; q.jegy = q.t.map(function (k) { return String(k).length; }); q.D = q.jegy.reduce(function (b, c) { return b + c; }, 0);
    q.db = q.t.map(function (k) { return String(k).split(String(q.j)).length - 1; }); q.J = q.db.reduce(function (b, c) { return b + c; }, 0); q.C = q.db.filter(Boolean).length;
    q.dupla = q.t[q.db.indexOf(Math.max.apply(null, q.db))]; q.duplaDb = Math.max.apply(null, q.db); q.ketj = q.t.filter(function (k) { return k > 9 && k < 100; })[0];
    q.fele = Object.keys(q.t.join("").split("").reduce(function (b, c) { b[c] = 1; return b; }, {})).length; q.r = [q.N, q.D, q.J]; q.e = q.J;
    q.kerd = ["Hány szám van az asztalon?", "Hány számjegy van rajtuk?", "Hány " + as(q.j) + " számjegy van rajtuk?"];
    q.szabok = ["egy kártya egy szám, akárhány számjegy áll rajta.", "az egyjegyű szám egy számjegy, a kétjegyű kettő, a háromjegyű három.", "egy számban többször is állhat ugyanaz a számjegy, ezért minden számjegyet külön nézz meg!"];
  } else if (q.fajta === "szj") {
    q.p = M[1]; q.u = M[2]; q.N = q.u - q.p + 1; q.E = 10 - q.p; q.K = q.u - 9; q.e = q.E + 2 * q.K; tolig = tol(q.p) + " " + q.u + "-ig";
    q.hosszu = ["Leírom a számokat " + tolig + ".", "Hány számjegyet írtam le?"]; q.rovid = [tolig, "Hány számjegy?"];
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
/* ① az elszórt kártyák: S 1: koppint (a számokra, a 3. kérdésnél a számjegyekre) · 2: már csak meg kell mondania. Egy számjegy kódja: 1000 + 10 · kártya + hányadik */
function lepKerd(x, m, r) { x.resz = r; x.S = 0; x.h = 0; x.mell = 0; x.maj = false; return { uz: "Igaz! " + m.kerd[r].replace("Hány", "És hány"), jo: true, ujkerd: true }; }
function keresett(x, m) { var i, j, t; for (i = 0; i < m.N; i++) for (t = String(m.t[i]), j = 0; j < t.length; j++) if (+t.charAt(j) === m.j && !x.talalt[1000 + i * 10 + j]) return 1000 + i * 10 + j; return 0; }
function zart(x, m) { if (!x.szet[m.ketj]) return m.ketj; return m.t.filter(function (n) { return !x.szet[n]; })[0] || 0; }
var FK = {
  asztal: {
    segit: function (x, m) {
      x.segR[x.resz] = true; x.mell = 0;
      if (!x.resz) return ++x.h === 1 ? "Egy fehér kártya egy szám. Hány kártya van?" : "Megszámoztam őket. Hány van?";
      if (x.resz === 1) {
        if (x.S < 2 && zart(x, m)) { x.S = 1; return Object.keys(x.szet).length ? "Koppints a többire is!" : "Koppints " + az(m.ketj) + ra(m.ketj) + "!"; }
        x.S = 2; x.h++; return "Megszámoztam a sárga kártyákat. Hány van?";
      }
      if (x.S < 2) { m.t.forEach(function (n) { x.szet[n] = true; }); if (!x.S) { x.S = 1; return "Koppints minden " + asra(m.j) + "!"; } x.sug = true; return "Koppints arra, amelyik lüktet!"; }
      x.h++; return "Nézd a számokat a sárga kártyák alatt! Hány " + as(m.j) + " van?";
    },
    valasz: function (x, m, v) {
      if (x.mell && v === x.mell) { x.mell = 0; return { uz: "Igaz! Akkor hány " + (x.resz === 1 ? "számjegy" : as(m.j)) + " van rajtuk összesen?", jo: true }; }
      if (v === m.r[x.resz]) return x.resz < 2 ? lepKerd(x, m, x.resz + 1) : null;   /* a harmadik jó válasza a feladaté: { igaz } */
      if (x.S || x.maj) return null;
      x.maj = true;
      if (!x.resz) return v === m.D ? { uz: "Ennyi számjegy van rajtuk. Egy fehér kártya egy szám. Hány van?" } : Math.abs(v - m.N) === 1 ? { uz: "Majdnem! Számold meg még egyszer a kártyákat!" } : null;
      if (x.resz === 1) {
        if (v === m.N) { x.mell = 2; return { uz: "Ennyi szám van. Hány számjegy van " + az(m.ketj) + ben(m.ketj) + "?" }; }
        if (v === m.fele) { x.mell = String(m.dupla).length; return { uz: "Ennyiféle számjegy van. De hány számjegy áll " + az(m.dupla) + ben(m.dupla) + "?" }; }
        if (v === 2 * m.N) return { uz: "Mindegyik számban két számjegy van?" };
        return Math.abs(v - m.D) === 1 ? { uz: "Majdnem! Menj sorban, kártyáról kártyára!" } : null;
      }
      if (v === m.C) { x.mell = m.duplaDb; return { uz: "Ennyi kártyán van " + as(m.j) + ". De hány " + as(m.j) + " van " + az(m.dupla) + ben(m.dupla) + "?" }; }
      return v === m.D ? { uz: "Ennyi számjegy van összesen. Hány " + as(m.j) + " van köztük?" } : null;
    },
    kopp: function (x, m, n) {
      if (x.S !== 1) return null;
      if (x.resz === 1) {
        if (x.szet[n] || m.t.indexOf(n) < 0) return null; var elsoKopp = !Object.keys(x.szet).length; x.szet[n] = true;
        if (!zart(x, m)) { x.S = 2; x.h = 0; return { uz: "Hány számjegy van összesen?" }; }
        return elsoKopp ? { uz: ["Egy szám, és egy számjegy.", "Egy szám, de két számjegy!", "Egy szám, de három számjegy!"][String(n).length - 1] + " Koppints a többire is!" } : { uz: "Koppints a többire is!", csend: true };
      }
      if (n < 1000 || x.talalt[n]) return null; var d = +String(m.t[Math.floor((n - 1000) / 10)]).charAt(n % 10);
      if (d !== m.j) { x.kizart[n] = true; return { uz: (d ? "Ez " + as(d) : "Ez nulla") + ". Most " + az(m.j) + asokat(m.j) + " keresd!", raz: true }; }
      x.talalt[n] = Object.keys(x.talalt).length + 1; x.sug = false;
      return keresett(x, m) ? { uz: "Van még " + as(m.j) + "?", csend: true, talalt: true } : (x.S = 2, x.h = 0, { uz: "Megvan mind! Hány " + as(m.j) + " van rajtuk?", talalt: true });
    },
    kell: function (x, m) { return m.r[x.resz]; },
    jelol: function (x, m) { return x.S !== 1 ? 0 : x.resz === 1 ? zart(x, m) : x.sug ? keresett(x, m) : 0; },
    kovetkezo: function (x, m) { return x.S !== 1 ? 0 : x.resz === 1 ? zart(x, m) : keresett(x, m); }
  },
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
return {
  OSSZ: OSSZ, LEPCSO: LEPCSO, KESOBB: KESOBB, lepMax: lepMax, feladat: feladat, testver: testver, kicsiE: kicsiE, ragok: { az: az, tol: tol, ra: ra, ben: ben, bol: bol, nal: nal, a: a, szor: szor, as: as },
  uj: function (m, kep) { return { m: m, be: "", kep: kep, S: 0, h: 0, maj: false, mell: 0, szet: {}, egy: 0, ket: 0, resz: 0, levett: {}, lada: 0, felre: 0, segR: {}, talalt: {}, kizart: {}, sug: false, sugott: false, tev: 0, seg: false, uzen: "", kesz: false }; },
  segit: function (x) { x.seg = x.seg || x.m.fajta !== "tol" || !x.kep || !!x.lada; x.kep = x.m.fajta === "tol" ? x.kep : true; return FK[x.m.fajta].segit(x, x.m); },
  /* → { igaz } · { uz, jo: jó részválasz } · null: nem ismerős hiba, jön a segít() */
  valasz: function (x, v) { if (v === x.m.e && !(x.m.fajta === "tol" && x.kep && !x.lada) && !(x.m.fajta === "asztal" && x.resz < 2)) return { igaz: true }; return FK[x.m.fajta].valasz(x, x.m, v); },
  kopp: function (x, n) { return FK[x.m.fajta].kopp(x, x.m, n); },
  kell: function (x) { return FK[x.m.fajta].kell(x, x.m); },
  jelol: function (x) { return FK[x.m.fajta].jelol(x, x.m); },
  /* a gépi próbának: hová koppintson (a képen nem mindig lüktet) */
  kovetkezo: function (x) { var f = FK[x.m.fajta]; return (f.kovetkezo || f.jelol)(x, x.m); },
  /* a segítség végén kimondott módszer */
  szab: function (x) { var m = x.m; return m.fajta !== "asztal" ? m.szab : m.szabok[x.segR[1] ? 1 : x.segR[2] ? 2 : 0]; },
  /* most számot várunk-e (különben koppintást) */
  irhat: function (x) { return !x.kesz && (x.m.fajta === "tol" ? !x.kep || x.lada === 1 : x.S !== 1); }
};
})();
