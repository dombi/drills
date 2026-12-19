/* ============ 3i3) ✍️ MŰVELET — „Milyen művelettel számolod ki?” (a Bálterem számolós feladatai; 1. kód-kör, 2026-12-19) ============
   Tervlap: terv/kastely-balterem-tervlap.html, képernyő: terv/kastely-balterem-szamolos-kepernyo.html (✅ mind A). Csak számol, képet nem rajzol
   (a kép és a menet: kottaallvany.js). A gyerek az egész műveletet maga írja fel: jelek tömbje, pl. ["5", "·", "4", "·", "3"], és az eredmény.
   EGY FELADAT: { lep, kicsi, sorok: [mondatok], t: [tényezők a gondolat sorrendjében], e: eredmény, elv, kerd: [végigvezetés kérdései], kep }
   Lépcsők: ① egyforma ágak (mindegyikhez ugyanannyi) · ② elfogy vagy nem (aki már választott, kiesik — vagy újra jöhet).
   A számok sorrendje mindegy, az ·1 elhagyható, a részeredmény is jó (3 · 2 · 4 helyett 6 · 4), és az ismételt összeadás is (4 + 4 + 4). */
var MV_LEP_MAX = 2, MV_LEP_OSSZ = 7;   /* ennyi lépcső van kész · ennyi lesz (a közepes és a nagy jelvényhez mind kell) */
var MV_LEPCSO = {
  1: { kicsi: [["kalapmaszk", 2, 3], ["ruhacipo", 2, 3]], rendes: [["ruhacipo", 3, 4], ["harmas", 3, 2, 4], ["ruhacipo", 4, 3], ["harmas", 2, 3, 3], ["kalapmaszk", 3, 3], ["harmas", 2, 2, 4]] },
  2: { kicsi: [["sor", 3]], rendes: [["futok", 5, 3], ["torony", 3, 3], ["sor", 4], ["futok", 4, 2], ["torony", 2, 3], ["futok", 6, 2], ["torony", 4, 2]] }
};
var MV_ELV = {
  ag: "Egy ágat megszámolok, és mindegyikből ugyanannyi van.",
  fogy: "Aki beért, kiesik, ezért mindig eggyel kevesebben maradnak.",
  sor: "Aki már áll, kiesik, ezért mindig eggyel kevesebben maradnak.",
  ujra: "Újra választhatom ugyanazt, ezért minden szinten "
};
var MV_SZAM = ["nulla", "egy", "két", "három", "négy", "öt", "hat"];
function mvFeladat(lep, kicsi, m) {
  var f = { lep: lep, kicsi: !!kicsi, minta: m.join("-") }, n = m[1], k = m[2];
  if (m[0] === "kalapmaszk") {
    f.sorok = [n + " kalap és " + k + " maszk van.", "Egy báb egy kalapot és egy maszkot kap.", "Hányféleképpen lehet?"];
    f.t = [n, k]; f.elv = MV_ELV.ag; f.kerd = ["Hány kalap közül választhatsz?", "Egy kalaphoz hány maszk jöhet?"];
    f.kep = { fajta: "fa", sz: [{ m: "kalap", n: n }, { m: "maszk", n: k }] };
  } else if (m[0] === "ruhacipo") {
    f.sorok = [n + " ruha és " + k + " pár cipő van a bálra.", "Egy öltözet egy ruha és egy pár cipő.", "Hányféle öltözet lehet?"];
    f.t = [n, k]; f.elv = MV_ELV.ag; f.kerd = ["Hány ruha közül választhatsz?", "Egy ruhához hány pár cipő jöhet?"];
    f.kep = { fajta: "fa", sz: [{ m: "ruha", n: n }, { m: "cipo", n: k }] };
  } else if (m[0] === "harmas") {
    f.sorok = [n + " kalap, " + k + " maszk és " + m[3] + " öv van.", "Mindegyikből egyet választunk.", "Hányféleképpen lehet?"];
    f.t = [n, k, m[3]]; f.elv = MV_ELV.ag; f.kerd = ["Hány kalap közül választhatsz?", "Egy kalaphoz hány maszk jöhet?", "Egy maszkhoz hány öv jöhet?"];
    f.kep = { fajta: "fa", sz: [{ m: "kalap", n: n }, { m: "maszk", n: k }, { m: "ov", n: m[3] }] };
  } else if (m[0] === "sor") {
    f.sorok = [n + " báb egymás mellé áll a tánchoz.", "Hányféle sorrendben állhatnak?"];
    f.t = []; f.kerd = []; f.kep = { fajta: "fa", kiesik: true, sz: [] };
    for (var i = 0; i < n; i++) { f.t.push(n - i); f.kep.sz.push({ m: "bab", n: n }); f.kerd.push(i === 0 ? "Hányan állhatnak az első helyre?" : i === n - 1 ? "Hányan maradtak az utolsó helyre?" : "Aki áll, kiesett. Hányan jöhetnek most?"); }
    f.elv = MV_ELV.sor;
  } else if (m[0] === "futok") {
    f.sorok = [n + " gyerek fut versenyt, és nincs holtverseny.", k === 3 ? "Hányféleképpen lehet meg az első, a második és a harmadik?" : "Hányféleképpen lehet meg az első és a második?"];
    f.t = []; for (var j = 0; j < k; j++) f.t.push(n - j);
    f.kerd = ["Hányan lehetnek elsők?", "Egy már beért. Hányan lehetnek másodikak?", "Kettő már beért. Hányan lehetnek harmadikak?"].slice(0, k);
    f.elv = MV_ELV.fogy; f.kep = { fajta: "futok", N: n, k: k };
  } else {   /* torony: n szín, k szint, ismétlődhet */
    f.sorok = [n + " színből építünk " + (k === 3 ? "háromszintes" : "kétszintes") + " tornyot.", "Egy szín többször is lehet.", "Hányféle torony van?"];
    f.t = []; f.kerd = []; f.kep = { fajta: "fa", sz: [] };
    for (var q = 0; q < k; q++) { f.t.push(n); f.kep.sz.push({ m: "kocka", n: n }); f.kerd.push(q === 0 ? "Hány szín jöhet az első szintre?" : q === k - 1 ? "Újra jöhet bármelyik. Hány szín jöhet legfelülre?" : "Újra jöhet bármelyik. Hány szín jöhet most?"); }
    f.elv = MV_ELV.ujra + MV_SZAM[n] + " szín jöhet.";
  }
  f.e = f.t.reduce(function (a, b) { return a * b; }, 1);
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
function mvJoMuvelet(f, a) {
  var sz = a.filter(function (x) { return /\d/.test(x); }).map(Number), j = a.filter(function (x) { return !/\d/.test(x); });
  if (sz.length < 2 || sz.length !== j.length + 1) return false;
  if (j.every(function (x) { return x === "·"; })) { var v = sz.filter(function (x) { return x !== 1; }); return v.length > 1 && mvOsszevont(f.t.filter(function (x) { return x !== 1; }), v); }
  if (j.every(function (x) { return x === "+"; }) && sz.every(function (x) { return x === sz[0]; })) return sz[0] > 1 && mvOsszevont(f.t.filter(function (x) { return x !== 1; }), [sz[0], sz.length]);
  return false;
}
/* mit felel a játék: jo · szamol (jó művelet, rossz eredmény) · hogyan (jó szám, más művelet) · kep (rossz művelet) */
function mvBiral(f, a, e) { return mvJoMuvelet(f, a) ? (+e === f.e ? "jo" : "szamol") : +e === f.e ? "hogyan" : "kep"; }
function mvNev(a) { return a.join(" "); }
