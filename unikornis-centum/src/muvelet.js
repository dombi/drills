/* ============ 3i3) ✍️ MŰVELET — „Milyen művelettel számolod ki?” (a Bálterem számolós feladatai; 1–3. kód-kör, 2026-12-21) ============
   Tervlap: terv/kastely-balterem-tervlap.html, képernyő: terv/kastely-balterem-szamolos-kepernyo.html (✅ mind A). Csak számol, képet nem rajzol
   (a kép és a menet: kottaallvany.js). A gyerek az egész műveletet maga írja fel: jelek tömbje, pl. ["5", "·", "4", "·", "3"], és az eredmény.
   EGY FELADAT: { lep, kicsi, fajta, m: a minta, sorok: [mondatok], t: [tényezők a gondolat sorrendjében], e: eredmény, jelek: a várt művelet jelei,
     sz: helyenként { m: mi, n: hányféle, v: [mit rajzoljon], nev: [nevek] }, kies: aki már áll, nem jöhet újra,
     elsok: [kik lehetnek az első helyen], rend: ③ hányadik hely az 1., 2., 3. gondolat, nem(o, i): o mellé i nem jöhet (átló: a szomszéd),
     oszt: ④–⑤ hányan gondoltak ugyanarra (1 vagy 2), plusz: amit külön adunk hozzá (két egyforma gombóc), jok: [elfogadott műveletek] }.
   Lépcsők: ① egyforma ágak · ② elfogy vagy nem · ③ a kényes hely előre · ④ osztva kettővel · ⑤ felezhetek? · ⑥ nem egyforma ágak · ⑦ melyik kell (vegyesen, sok
   ugyanazzal az 5-össel). A ⑥–⑦ új feladatfajtái: muvelet-eset.js.
   Elfogadott művelet = tagok listája: { s: 1 vagy −1, t: [szorzók], d: osztó }. A számok sorrendje mindegy, az ·1 elhagyható, a részeredmény is jó
   (3 · 2 · 4 helyett 6 · 4), és az ismételt összeadás is (4 + 4 + 4). A magyarázat a vegigvezetes.js-é. */
var MV_LEP_KESZ = 7, MV_LEP_NYITVA = 7, MV_LEP_OSSZ = 7;   /* kész lépcsők · ennyi nyílik a gyerekeknek (a többi a producer élő megnézésére vár) · ennyi lesz (a közepes és a nagy jelvényhez mind kell) */
function mvLepMax() { return kastelyProba() ? MV_LEP_KESZ : MV_LEP_NYITVA; }
/* 🔍 megnézéshez: ?kastelyproba=4 → a feladatok a 4. lépcsőről jönnek (a gyerek saját lépcsője nem változik) */
function mvProbaLep() { var r = /[?&]kastelyproba=([1-9])/.exec(location.search); return r ? Math.min(+r[1], MV_LEP_KESZ) : 0; }
var MV_LEPCSO = {
  1: { kicsi: [["kalapmaszk", 2, 3], ["ruhacipo", 2, 3]], rendes: [["ruhacipo", 3, 4], ["harmas", 3, 2, 4], ["ruhacipo", 4, 3], ["harmas", 2, 3, 3], ["kalapmaszk", 3, 3], ["harmas", 2, 2, 4]] },
  2: { kicsi: [["sor", 3]], rendes: [["futok", 5, 3], ["torony", 3, 3], ["sor", 4], ["futok", 4, 2], ["torony", 2, 3], ["futok", 6, 2], ["torony", 4, 2]] },
  3: { kicsi: [["nullas", "025", 3]], rendes: [["nullas", "0123", 3], ["paros", "12345", 3], ["nullas", "01234", 2], ["paratlan", "12345", 3], ["nullas", "01234", 3], ["paros", "12345", 2], ["paros", "1234", 3]] },
  4: { kicsi: [["kez", 3]], rendes: [["kez", 4], ["foci", 5], ["kendo", 6], ["atlo", 6], ["csik", 4, "a"], ["sakk", 4]] },
  5: { kicsi: [["ajandek", 3]], rendes: [["ajandek", 4], ["orseg", 5], ["kapitany", 5], ["gomboc", 4], ["tanc", 4, 5], ["kez", 4], ["tanc", 3, 4], ["orseg", 4]] },
  6: { kicsi: [["lepcso", 4]], rendes: [["legalabb", 3], ["otos", 10], ["lepcso", 9], ["otos", 5], ["lepcso", 6], ["legalabb", 4]] },
  7: { kicsi: [["kez", 5], ["futok", 5, 2]], rendes: [["futok", 5, 2], ["csoport", 5, 4], ["kez", 5], ["csapat", 6], ["torony", 5, 2], ["otoszt", "0345"], ["kapitany", 5], ["otos", 5]] }
};
/* végigvezetés után: ugyanilyen feladat más számokkal (m: minta) — a lépcső listáiból, és ahol ott nincs másik, innen */
var MV_TESTVER = [["futok", 4, 3], ["torony", 3, 2], ["torony", 5, 2], ["nullas", "0123", 2], ["paratlan", "12345", 2], ["kez", 5], ["foci", 4], ["kendo", 5], ["atlo", 5], ["csik", 4, "b"], ["sakk", 5],
  ["kapitany", 4], ["gomboc", 5], ["futok", 4, 2], ["kez", 4], ["legalabb", 2], ["otos", 6], ["csoport", 3, 4], ["csoport", 4, 5], ["csapat", 4], ["otoszt", "035"], ["otoszt", "01345"]];   /* 3 ízzel a rossz 3 · 2 is kiadná a 6-ot */
function mvTestver(lep, m) {
  var hely = function (q) { return q[0] === "sor" ? "sor" : /paros|paratlan/.test(q[0]) ? "vege" + q[2] : q[0] + (/futok|torony|nullas/.test(q[0]) ? q[2] : ""); }, L = MV_LEPCSO[lep];   /* ugyanannyi hely */
  var jo = L.rendes.concat(L.kicsi, MV_TESTVER).filter(function (q) { return hely(q) === hely(m) && q.join() !== m.join(); });
  return jo.length ? jo[veletlen(0, jo.length - 1)] : m;
}
function mvMind() {   /* minden feladatminta egyszer, a még zárt lépcsőké is (a gépi próba matek-őrének) */
  var M = {}; Object.keys(MV_LEPCSO).forEach(function (l) { MV_LEPCSO[l].kicsi.concat(MV_LEPCSO[l].rendes).forEach(function (m) { M[m.join("-")] = mvFeladat(+l, false, m); }); });
  MV_TESTVER.forEach(function (m) { M[m.join("-")] = M[m.join("-")] || mvFeladat(2, false, m); });
  return Object.keys(M).map(function (k) { return M[k]; });
}
function mvHelyek(mi, n, k) { var r = []; while (k-- > 0) r.push({ m: mi, n: n }); return r; }   /* k hely, mindegyikre n közül */
function mvSor(n) { var r = []; for (var i = 0; i < n; i++) r.push(i); return r; }
function mvFelez(m) { return /^(kez|foci|sakk|kendo|atlo|csik|orseg|gomboc)$/.test(m[0]); }   /* kell-e kettővel osztani */
var MV_PAR = {   /* két helyre választunk; b: a báb helyett mi */
  kez: { b: "bab", s: function (n) { return [n + " vendég érkezik a bálra.", "Mindenki mindenkivel kezet fog, egyszer.", "Hány kézfogás lesz?"]; } },
  foci: { b: "mez", s: function (n) { return [n + " csapat játszik a bajnokságon.", "Mindenki mindenkivel egyszer játszik.", "Hány meccs lesz?"]; } },
  sakk: { b: "gyalog", s: function (n) { return [n + " gyerek sakkozik.", "Mindenki mindenkivel egyszer játszik.", "Hány játszma lesz?"]; } },
  kendo: { b: "kendo", s: function (n) { return [n + " különböző színű kendőből kettőt viszünk el.", "Nem számít, melyiket választottuk előbb.", "Hányféle lehet a két kendő?"]; } },
  atlo: { b: "pont", s: function (n) { return ["Egy " + (n === 5 ? "ötszög" : "hatszög") + " minden csúcsát összekötjük a nem szomszédos csúcsokkal.", "Ezek a vonalak az átlók.", "Hány átló van?"]; } },
  orseg: { b: "bab", s: function (n) { return [n + " gyerek közül kettő őrködik a kapuban.", "A két őrnek ugyanaz a dolga.", "Hányféleképpen választhatjuk ki őket?"]; } },
  ajandek: { b: "bab", s: function (n) { return [n + " barát megajándékozza egymást.", "Mindenki ad mindenkinek egy ajándékot.", "Hány ajándék kell?"]; } },
  kapitany: { b: "bab", s: function (n) { return [n + " gyerek közül választunk egy kapitányt és egy helyettest.", "Hányféleképpen lehet?"]; } },
  gomboc: { b: "gomboc", s: function (n) { return [n + " ízből kérünk két gombóc fagyit.", "Lehet két egyforma gombóc is, és a sorrend nem számít.", "Hányféle fagyit kérhetünk?"]; } }
};
var MV_CSIK = { a: { v: ["01", "02", "5", "1"], nev: ["egyik piros", "másik piros", "fehér", "kék"], sz: "2 piros, 1 fehér és 1 kék", ket: "piros" },
                b: { v: ["11", "12", "2", "0"], nev: ["egyik kék", "másik kék", "sárga", "piros"], sz: "2 kék, 1 sárga és 1 piros", ket: "kék" } };
function mvFeladat(lep, kicsi, m) {
  var f = { lep: lep, kicsi: !!kicsi, fajta: m[0], minta: m.join("-"), m: m, kies: false }, n = m[1], k = m[2], par = MV_PAR[m[0]], i;
  if (ES_FAJTA[m[0]]) return esFeladat(f, m);
  if (m[0] === "kalapmaszk") {
    f.sorok = [n + " kalap és " + k + " maszk van.", "Egy báb egy kalapot és egy maszkot kap.", "Hányféleképpen lehet?"];
    f.sz = [{ m: "kalap", n: n }, { m: "maszk", n: k }];
  } else if (m[0] === "ruhacipo") {
    f.sorok = [n + " ruha és " + k + " pár cipő van a bálra.", "Egy öltözet egy ruha és egy pár cipő.", "Hányféle öltözet lehet?"];
    f.sz = [{ m: "ruha", n: n }, { m: "cipo", n: k }];
  } else if (m[0] === "harmas") {
    f.sorok = [n + " kalap, " + k + " maszk és " + m[3] + " öv van.", "Mindegyikből egyet választunk.", "Hányféleképpen lehet?"];
    f.sz = [{ m: "kalap", n: n }, { m: "maszk", n: k }, { m: "ov", n: m[3] }];
  } else if (m[0] === "sor") {
    f.sorok = [n + " báb egymás mellé áll a tánchoz.", "Hányféle sorrendben állhatnak?"];
    f.kies = true; f.sz = mvHelyek("bab", n, n);
  } else if (m[0] === "futok") {
    f.sorok = [n + " gyerek fut versenyt, és nincs holtverseny.", k === 3 ? "Hányféleképpen lehet meg az első, a második és a harmadik?" : "Hányféleképpen lehet meg az első és a második?"];
    f.kies = true; f.sz = mvHelyek("bab", n, k);
  } else if (m[0] === "torony") {   /* n szín, k szint, ismétlődhet */
    f.sorok = [n + " színből építünk " + (k === 3 ? "háromszintes" : "kétszintes") + " tornyot.", "Egy szín többször is lehet.", "Hányféle torony van?"];
    f.sz = mvHelyek("kocka", n, k);
  } else if (/nullas|paros|paratlan/.test(m[0])) {   /* számkártyák: a kényes hely az első (nem lehet 0) vagy az utolsó (páros, páratlan) */
    var D = n.split(""), N = D.length, nev = k === 3 ? "háromjegyű" : "kétjegyű";
    f.sorok = [vzNagy(vzAz(D.slice(0, -1).join(", "))) + " és " + vzAz(D[N - 1]) + " számkártyából " + nev + (m[0] === "nullas" ? "" : m[0] === "paros" ? " páros" : " páratlan") + " számot rakunk ki.", "Minden kártyából egy van.", "Hány ilyen szám lehet?"];
    f.kies = true; f.rend = m[0] === "nullas" ? mvSor(k) : [k - 1].concat(mvSor(k - 1));
    f.elsok = mvSor(N).filter(function (q) { return m[0] === "nullas" ? D[q] !== "0" : +D[q] % 2 === (m[0] === "paros" ? 0 : 1); });
    f.sz = mvSor(k).map(function () { return { m: "szk", n: N, v: D, nev: D }; });
    f.t = [f.elsok.length]; for (i = 1; i < k; i++) f.t.push(N - i);
    if (m[0] === "nullas") { var T = []; for (i = 0; i < k; i++) T.push(N - i); f.jok = [[{ s: 1, t: f.t, d: 1 }], [{ s: 1, t: T, d: 1 }, { s: -1, t: T.slice(1), d: 1 }]]; }   /* az összesből elvesszük a 0-val kezdődőket */
  } else if (m[0] === "csik") {
    var C = MV_CSIK[k];
    f.sorok = ["Négy csíkot teszünk egymás alá: " + C.sz + ".", "A két " + C.ket + " egyforma.", "Hányféle csíkos zászló lehet?"];
    f.kies = true; f.ket = C.ket; f.sz = mvSor(n).map(function () { return { m: "csik", n: n, v: C.v, nev: C.nev }; });
    f.oszt = 2; f.jok = [[{ s: 1, t: [4, 3, 2], d: 2 }], [{ s: 1, t: [4, 3], d: 1 }]];
  } else if (m[0] === "tanc") {
    f.sorok = [n + " lány és " + k + " fiú van a bálon.", "Egy lány és egy fiú együtt táncol.", "Hányféle pár lehet?"];
    f.sz = [{ m: "lany", n: n }, { m: "fiu", n: k }]; f.oszt = 1;
  } else {
    f.sorok = par.s(n); f.kies = true; f.sz = mvHelyek(par.b, n, 2); f.oszt = mvFelez(m) ? 2 : 1;
    if (m[0] === "atlo") { f.nem = function (o, q) { var d = Math.abs(o - q); return d === 1 || d === n - 1; }; f.t = [n, n - 3]; }
    var lepcso = []; for (i = n - 1; i > 0; i--) lepcso.push({ s: 1, t: [i], d: 1 });   /* 3 + 2 + 1 */
    if (m[0] === "atlo") f.jok = [[{ s: 1, t: f.t, d: 2 }], [{ s: 1, t: [n - 3], d: 1 }].concat(lepcso.slice(2)), [{ s: 1, t: [n, n - 1], d: 2 }, { s: -1, t: [n], d: 1 }], [{ s: 1, t: [n * (n - 1) / 2], d: 1 }, { s: -1, t: [n], d: 1 }]];
    else if (m[0] === "gomboc") { f.plusz = n; f.jok = [[{ s: 1, t: [n, n - 1], d: 2 }, { s: 1, t: [n], d: 1 }], [{ s: 1, t: [n * (n - 1) / 2], d: 1 }, { s: 1, t: [n], d: 1 }], [{ s: 1, t: [n], d: 1 }].concat(lepcso)]; }
    else if (f.oszt === 2) f.jok = [[{ s: 1, t: [n, n - 1], d: 2 }], lepcso];
  }
  f.t = f.t || f.sz.map(function (q, j) { return f.kies ? q.n - j : q.n; });
  f.elsok = f.elsok || mvSor(f.t[0]);
  f.e = f.t.reduce(function (a, b) { return a * b; }, 1) / (f.oszt || 1) + (f.plusz || 0);
  f.jelek = f.t.join(" · ").split(" "); if (f.oszt > 1) f.jelek.push(":", "2"); if (f.plusz) f.jelek.push("+", String(f.plusz));
  return f;
}
/* a művelet értéke (balról jobbra, a szorzás-osztás előbb) */
function mvErtek(a) { var s = 0, j = 1, p = null, o = "·"; a.forEach(function (x) { if (/\d/.test(x)) p = p === null ? +x : o === "·" ? p * +x : p / +x; else if (x === "+" || x === "−") { s += j * p; p = null; j = x === "+" ? 1 : -1; } else o = x; }); return s + j * p; }
/* a tényezők összevonhatók-e épp ezekké a számokká (3, 2, 4 → 6, 4 igen; 3, 4 → 2, 6 nem) */
function mvOsszevont(t, cel) {
  if (!t.length) return cel.every(function (c) { return c === 1; });
  for (var i = 0; i < cel.length; i++) if (cel[i] % t[0] === 0) { var u = cel.slice(); u[i] /= t[0]; if (mvOsszevont(t.slice(1), u)) return true; }
  return false;
}
/* a lap jelei → tagok: { s: előjel, t: [szorzók], d: osztó } */
function mvTagok(a) {
  var T = [], q = { s: 1, t: [], d: 1 }, o = "·";
  a.forEach(function (x) { if (/\d/.test(x)) { if (o === ":") q.d *= +x; else q.t.push(+x); } else if (x === "+" || x === "−") { T.push(q); q = { s: x === "+" ? 1 : -1, t: [], d: 1 }; o = "·"; } else o = x; });
  T.push(q); return T;
}
function mvTag(p, q) { var ne1 = function (x) { return x !== 1; }; return p.s === q.s && p.d === q.d && mvOsszevont(p.t.filter(ne1), q.t.filter(ne1).concat(p.t.some(ne1) || q.t.some(ne1) ? [] : 1)); }
function mvEgyezik(P, T) {   /* P: az elfogadott, T: a beírt tagok; a sorrend mindegy */
  if (P.length !== T.length) return false; if (!P.length) return true;
  return T.some(function (q, i) { return mvTag(P[0], q) && mvEgyezik(P.slice(1), T.filter(function (_, j) { return j !== i; })); });
}
function mvJoMuvelet(f, a) {
  var db = a.filter(function (x) { return /\d/.test(x); }).length, j = a.length - db; if (db < 2 || db !== j + 1) return false;
  var T = mvTagok(a), e = T[0], J = f.jok || [[{ s: 1, t: f.t, d: 1 }]], egy = null;
  if (T.length > 1 && T.every(function (q) { return q.s === 1 && q.d === e.d && q.t.join() === e.t.join(); })) egy = { s: 1, t: e.t.concat(T.length), d: e.d };   /* ismételt összeadás */
  var ertelmes = function (q) { return q.d > 1 || q.t.filter(function (x) { return x !== 1; }).length > 1; };   /* a „24 · 1” nem művelet */
  return J.some(function (P) { return (T.length > 1 || ertelmes(e)) && mvEgyezik(P, T) || !!egy && ertelmes(egy) && mvEgyezik(P, [egy]); });
}
/* mit felel a játék: jo · szamol (jó művelet, rossz eredmény) · hogyan (jó szám, más művelet) · kep (rossz művelet: kérdés vagy végigvezetés jön) */
function mvBiral(f, a, e) { return mvJoMuvelet(f, a) ? (+e === f.e ? "jo" : "szamol") : +e === f.e ? "hogyan" : "kep"; }
function mvNev(a) { return a.join(" "); }
