/* ============ 6j5b) 🚩 „MINDET KIRAKOM” MOTOR — sorold fel mind, és honnan tudod, hogy kész? (1–2. kód-kör, 2026-12-18) ============
   Terv: terv/kastely-zaszloterem-tervlap.html 2., 4. pont · terv/kastely-rendszerterv.md. CSAK SZÁMOL, nem rajzol: a képe a zaszlofal.js.
   Egy FAL: { lep, kicsi, fajta, csik (egy elem hossza), szin: [betűk], … }. A megoldásokat minden falnál a gép számolja ki (mkMind).
   Egy ELEM mindig betűsor, és ami ugyanannak számít, az ugyanaz a betűsor (mkKanon):
     csik    „kpf” — csíkok felülről; fal.tekercs: a csíkok mint készlet („ppf”: két piros, egy fehér); fal.felt: { t: "felul"|"nemalul"|"mellett", a, b }
     valaszt „Hk1” — forma (N négyszög, H háromszög, F fecskefarkú) + szín + (jel: 1 csillag, 2 hold); fal.sor: csak egy formát rak ki (fal.alak[0]),
             aztán „Hány zászló lesz összesen?” (mkOsszes)
     par     „kp” — két különböző, a sorrend nem számít; fal.mi: "kapu" (két zászló a kapun) | "lovag" (kézfogás)
     lada    „3110” — melyik ládában hány kendő; a ládák egyformák, ezért csökkenő sorrendben; fal.kendo: hány kendő
   Épülő elem: ugyanilyen betűsor, az üres: mkUres. Lépcsők: ① sorrend · ② feltétel · ③ választás · ④ új vagy ugyanaz? (⑤ számkártyák: 3. kör). */
var MK_SZIN = { k: "kék", p: "piros", f: "fehér", s: "sárga", z: "zöld", l: "lila" };
var MK_ALAK = { N: ["négyszögletes", "négyszögletesek", "négyszögletest"], H: ["háromszögű", "háromszögűek", "háromszögűt"], F: ["fecskefarkú", "fecskefarkúak", "fecskefarkút"] };
var MK_JEL = { 1: "csillag", 2: "hold" };
var MK_LEPCSO = {
  1: { kicsi: [{ csik: 2 }], rendes: [{ csik: 3 }] },
  2: { kicsi: [{ csik: 3, felt: "felul" }], rendes: [{ csik: 3, felt: "nemalul" }, { csik: 3, felt: "mellett" }, { csik: 4, felt: "felul" }] },
  3: { kicsi: [{ fajta: "valaszt", alak: 2, db: 2 }], rendes: [{ fajta: "valaszt", alak: 2, db: 3 }, { fajta: "valaszt", alak: 2, db: 2, jel: 2 }, { fajta: "valaszt", alak: 3, db: 4, sor: true }] },
  4: { kicsi: [{ keszlet: [2, 1] }, { fajta: "lada", kendo: 3, lada: 2 }], rendes: [{ keszlet: [2, 2] }, { fajta: "par", mi: "kapu", db: 4 }, { fajta: "par", mi: "lovag", db: 4 }, { fajta: "lada", kendo: 5, lada: 4 }] }
};
var MK_LEP_MAX = 4, MK_LEP_OSSZ = 5;   /* ennyi lépcső van kész · ennyi lesz (a közepes és a nagy jelvényhez mind kell) */

/* ── egy elem: üres, kész, mi ugyanaz ── */
function mkIsm(ch, n) { var s = ""; while (s.length < n) s += ch; return s; }
function mkUres(fal) { return fal.fajta === "valaszt" ? (fal.sor ? fal.alak[0] + "_" : mkIsm("_", fal.csik)) : fal.fajta === "lada" ? mkIsm("0", fal.csik) : ""; }
function mkSum(s) { return s.split("").reduce(function (a, c) { return a + +c; }, 0); }
function mkKesz(fal, m) { return fal.fajta === "valaszt" ? m.indexOf("_") < 0 : fal.fajta === "lada" ? mkSum(m) === fal.kendo : m.length === fal.csik; }
function mkKanon(fal, m) {
  if (fal.fajta === "lada") return m.split("").sort().reverse().join("");
  if (fal.fajta === "par") return m.split("").sort(function (a, b) { return fal.szin.indexOf(a) - fal.szin.indexOf(b); }).join("");
  return m;
}
/* hányadik hely a forma / szín / jel */
function mkHelyOf(k) { return MK_ALAK[k] ? 0 : MK_SZIN[k] ? 1 : 2; }
/* mire koppinthat (betűk; a készletben annyiszor, ahány van belőle) */
function mkGombok(fal) {
  if (fal.fajta === "valaszt") return (fal.sor ? [] : fal.alak).concat(fal.szin, fal.jel || []);
  if (fal.fajta === "lada") return mkIsm("0", fal.csik).split("").map(function (c, i) { return String(i); });
  return fal.tekercs || fal.szin;
}
/* van-e még belőle (csík, pár): hányat használt el, és hány van */
function mkMaradt(fal, m, k) {
  if (fal.fajta === "valaszt" || fal.fajta === "lada") return 1;
  return mkGombok(fal).filter(function (c) { return c === k; }).length - m.split(k).length + 1;
}
/* k rákerül az épülő elemre; null: nem fér rá */
function mkTesz(fal, m, k) {
  if (fal.fajta === "valaszt") { var h = mkHelyOf(k); return m.slice(0, h) + k + m.slice(h + 1); }
  if (fal.fajta === "lada") return m.slice(0, +k) + (+m.charAt(+k) + 1) + m.slice(+k + 1);
  return mkMaradt(fal, m, k) > 0 ? m + k : null;
}
/* végigvezetés: mire koppinthat most, hogy a cel legyen belőle */
function mkKov(fal, cel, m) {
  return mkGombok(fal).filter(function (k, i, t) {
    if (t.indexOf(k) !== i) return false;
    if (fal.fajta === "valaszt") return m.charAt(mkHelyOf(k)) !== k && cel.charAt(mkHelyOf(k)) === k;
    if (fal.fajta === "lada") { var u = mkKanon(fal, mkTesz(fal, m, k)); return u.split("").every(function (c, j) { return +c <= +cel.charAt(j); }); }
    return fal.fajta === "par" ? cel.indexOf(k) >= 0 && m.indexOf(k) < 0 : cel.charAt(m.length) === k;
  });
}
/* megfelel-e a (teljes) zászló a feltételnek */
function mkJo(fal, sor) {
  var F = fal.felt; if (!F) return true;
  var a = sor.indexOf(F.a), b = F.b ? sor.indexOf(F.b) : -1;
  return F.t === "felul" ? a === 0 : F.t === "nemalul" ? a !== fal.csik - 1 : Math.abs(a - b) === 1;
}
/* az összes megoldás, rendben: mindent kirak, amit a gyerek is kirakhatna, és egyformából egyet tart meg */
function mkMind(fal) {
  var ki = [], volt = {};
  (function rak(m) {
    if (volt[m]) return; volt[m] = true;
    if (mkKesz(fal, m)) { var c = mkKanon(fal, m); if (mkJo(fal, c) && ki.indexOf(c) < 0) ki.push(c); return; }
    var g = mkGombok(fal), h = fal.fajta === "valaszt" ? m.indexOf("_") : -1;
    g.forEach(function (k) { if (h >= 0 && mkHelyOf(k) !== h) return; var u = mkTesz(fal, m, k); if (u != null) rak(u); });
  })(mkUres(fal));
  return fal.fajta === "lada" ? ki.sort().reverse() : ki;
}
/* „Hány zászló lesz összesen?” (csak ha egy formát rakott ki) */
function mkOsszes(fal, mind) { return fal.sor ? fal.alak.length * mind.length : 0; }
/* a rend: az első hely, ahol a megoldások eltérnek, adja a csoportot („a felsőt megtartom, a többit cserélem”) */
function mkCsoportok(mind) {
  var h = 0, sor = [], T = {};
  while (h < mind[0].length - 1 && mind.every(function (m) { return m.charAt(h) === mind[0].charAt(h); })) h++;
  mind.forEach(function (m) { var c = m.charAt(h); if (!T[c]) { T[c] = { szin: c, hely: h, mind: [] }; sor.push(T[c]); } T[c].mind.push(m); });
  return sor;
}
/* mi hiányzik még, és melyik legyen a lyuk: előbb egy elkezdett csoportban (ott látszik a rend), különben az első üresben */
function mkHiany(csop, fent) {
  var leg = null;
  csop.forEach(function (g, i) {
    var hi = g.mind.filter(function (m) { return fent.indexOf(m) < 0; }); if (!hi.length) return;
    var kezdett = hi.length < g.mind.length;
    if (!leg || (kezdett && !leg.kezdett)) leg = { cs: i, sor: hi[0], kezdett: kezdett };
  });
  return leg;
}
/* két zászló, ahol csak az alsó kettő cserél helyet */
function mkParos(fal, g) { var a = g.mind[0], b = g.mind[1]; return fal.fajta === "csik" && g.mind.length === 2 && a.slice(0, -2) === b.slice(0, -2); }
/* van-e kész csoport, amelyikről leolvasható, mi kell a lyukba; -1: nincs */
function mkMinta(fal, csop, fent, lyuk) {
  var jo = function (g) { return fal.fajta === "valaszt" ? g.mind.length > 1 : mkParos(fal, g); };
  if (!lyuk || !lyuk.kezdett || !jo(csop[lyuk.cs])) return -1;
  for (var i = 0; i < csop.length; i++) if (i !== lyuk.cs && jo(csop[i]) && csop[i].mind.every(function (m) { return fent.indexOf(m) >= 0; })) return i;
  return -1;
}
/* 2. tévedés: [mondat, a lyuk mintája (mi látszik belőle)] */
function mkSegit(fal, csop, lyuk, minta) {
  if (minta >= 0) return [fal.fajta === "valaszt" ? "Itt is ugyanazok a színek kellenek!" : "Itt is cseréld meg az alsó kettőt!", null];
  if (fal.sor) return ["Melyik szín hiányzik még?", fal.alak[0]];
  if (fal.fajta === "lada") return ["Itt ennyi van együtt. Folytasd!", lyuk.sor.charAt(0)];
  return ["Így kezdődik. Folytasd!", lyuk.sor.slice(0, csop[lyuk.cs].hely + 1)];
}
/* volt-e rend a kirakásban: valamelyik helyen (felül, középen vagy alul) sorban végigvette a színeket, vagyis az egy színhez tartozó elemek
   egymás után jöttek. Bármelyik hely jó — nem csak a „felsőt megtartom”. Pároknál: egy elem összes párja, aztán a következőé (vagy épp fordítva),
   vagy mindig a kimaradó kettő. Ha nincs mit rendezni (két elem, vagy csupa egyes csoport), igaz. */
function mkVoltRend(fal, fent, csop) {
  if (fent.length < 3 || csop.every(function (g) { return g.mind.length === 1; })) return true;
  if (fal.fajta === "par") {
    var kozos = function (t) { return fal.szin.some(function (c) { return t.every(function (m) { return m.indexOf(c) >= 0; }); }); };
    var kulon = function (a, b) { return !a.split("").some(function (c) { return b.indexOf(c) >= 0; }); };
    return (kozos(fent.slice(0, 3)) && kozos(fent.slice(3, 5))) || (kozos(fent.slice(3, 6)) && kozos(fent.slice(1, 3))) ||
      (kulon(fent[0], fent[1]) && kulon(fent[2], fent[3]) && kulon(fent[4], fent[5]));
  }
  var sorok = fent;
  if (fal.fajta === "lada") sorok = fent.map(function (m) { return m + m.split("0").length; });   /* a használt ládák száma szerint is lehet rend */
  for (var h = 0; h < sorok[0].length; h++) {
    var volt = "", valt = 0;
    sorok.forEach(function (m, i) { var c = m.charAt(h); if (!i || c !== sorok[i - 1].charAt(h)) valt++; if (volt.indexOf(c) < 0) volt += c; });
    if (volt.length > 1 && valt === volt.length && volt.length < fent.length) return true;
  }
  return false;
}
/* a rend-mutató mondatai, csoportonként egy („Először a zöld van felül. Az alsó kettő helyet cserél.”) */
function mkRendMondat(fal, csop, i) {
  var g = csop[i], n = g.mind.length, hol = !i ? "Először" : i === csop.length - 1 ? "Végül" : "Aztán";
  if (fal.fajta === "valaszt") return hol + " a " + MK_ALAK[g.szin][1] + "." + (i ? "" : fal.jel ? " Minden szín, mindkét jellel." : " Minden színből egy.");
  if (fal.fajta === "lada") return hol + (+g.szin === fal.kendo ? " az összes egy ládában." : i === csop.length - 1 ? " legfeljebb " + g.szin + " van együtt." : " " + g.szin + " van együtt.");
  if (fal.fajta === "par") {
    if (fal.mi === "lovag") return hol + " a " + MK_SZIN[g.szin] + (!i ? " fog kezet mindenkivel." : n > 1 ? ", akivel még nem fogott." : " és a " + MK_SZIN[g.mind[0].charAt(1)] + ".");
    return hol + " a " + MK_SZIN[g.szin] + (!i ? " minden párja." : n > 1 ? " új párjai." : " új párja.");
  }
  var s = hol + " a " + MK_SZIN[g.szin] + (g.hely ? " a második." : " van felül.");
  if (n === 1) return s + " Itt csak egyféle jó.";
  if (csop.slice(0, i).some(function (e) { return e.mind.length > 1; })) return s;
  return s + (mkParos(fal, g) ? " Az alsó kettő helyet cserél." : " A másik " + MK_SZIN[g.szin] + " egyre lejjebb kerül.");
}
/* új fal a lépcsőről; elozo: az előző fal színei betűrendben (a régi gondolat más színekkel tér vissza). sorszam: próbához, melyik fajta */
function mkFal(lep, kicsi, elozo, sorszam) {
  var S = MK_LEPCSO[lep][kicsi ? "kicsi" : "rendes"], m = S[sorszam == null ? veletlen(0, S.length - 1) : sorszam], szin, proba = 0;
  var db = m.keszlet ? m.keszlet.length : m.fajta === "lada" ? 1 : m.db || m.csik;
  do { szin = keverTomb(Object.keys(MK_SZIN)).slice(0, db); proba++; }
  while (proba < 200 && ((szin.indexOf("p") >= 0 && szin.indexOf("z") >= 0) || szin.slice().sort().join("") === elozo ||   /* piros és zöld együtt nem (nehéz megkülönböztetni) */
    (m.jel && szin.indexOf("s") >= 0) || (m.fajta === "lada" && szin[0] === "f")));   /* sárgán nem látszik az arany jel, világos ládán a fehér kendő */
  var fal = { lep: lep, kicsi: !!kicsi, fajta: m.fajta || "csik", csik: m.csik, szin: szin, felt: null };
  if (m.felt) {
    fal.felt = m.felt === "mellett" ? { t: m.felt, a: szin[0], b: szin[1] } : { t: m.felt, a: szin[0] };
    fal.szin = keverTomb(szin);   /* a feltétel színe ne mindig az első tekercs legyen */
  }
  if (m.keszlet) { fal.tekercs = []; szin.forEach(function (c, i) { for (var k = 0; k < m.keszlet[i]; k++) fal.tekercs.push(c); }); fal.csik = fal.tekercs.length; }
  if (fal.fajta === "valaszt") { fal.alak = keverTomb(Object.keys(MK_ALAK)).slice(0, m.alak); if (m.jel) fal.jel = ["1", "2"]; fal.sor = !!m.sor; fal.csik = m.jel ? 3 : 2; }
  if (fal.fajta === "par") { fal.mi = m.mi; fal.csik = 2; }
  if (fal.fajta === "lada") { fal.kendo = m.kendo; fal.csik = m.lada; }
  return fal;
}
/* a feladat két-három rövid mondata (a „mi számít ugyanannak” mindig benne van: a sorrend nem számít), és amit a feltételt sértő zászlónál mondunk */
function mkFeladat(fal) {
  var F = fal.felt, a = F && MK_SZIN[F.a], b = F && MK_SZIN[F.b], mind = "Rakj ki minden zászlót!";
  if (fal.sor) return ["Rakj ki minden " + MK_ALAK[fal.alak[0]][2] + "!", "Mindegyik más színű legyen."];
  if (fal.fajta === "valaszt") return [mind, fal.jel ? "Egy forma, egy szín, egy jel." : "Egy forma, egy szín."];
  if (fal.fajta === "lada") return ["Rakd szét a" + (fal.kendo === 5 ? "z 5" : " " + fal.kendo) + " kendőt minden módon!", "A ládák sorrendje nem számít.", "Üres is lehet."];
  if (fal.mi === "kapu") return ["Rakj ki minden párt!", "A sorrend nem számít."];
  if (fal.mi === "lovag") return ["Mindenki mindenkivel kezet fog.", "Rakj ki minden kézfogást!"];
  if (fal.tekercs) return [mind, ("Két " + MK_SZIN[fal.szin[0]] + " és " + (fal.csik === 4 ? "két " : "egy ") + MK_SZIN[fal.szin[1]] + " csík kell.")];
  return [mind, !F ? "Mindegyik szín egyszer kell." : F.t === "felul" ? "Mindig a " + a + " legyen felül." : F.t === "nemalul" ? "A " + a + " ne legyen alul." : "A " + a + " és a " + b + " érjen össze."];
}
function mkFeltHiba(fal) {
  var F = fal.felt, a = MK_SZIN[F.a], b = MK_SZIN[F.b];
  return F.t === "felul" ? "Itt nem a " + a + " van felül." : F.t === "nemalul" ? "Itt a " + a + " alul van." : "Itt a " + a + " és a " + b + " nem ér össze.";
}
/* ismétlés: ha ugyanaz, csak másképp van kirakva, azt mondjuk ki */
function mkMarVan(fal, m) {
  if (mkKanon(fal, m) === m) return "Ez már fent van.";
  return fal.fajta === "lada" ? "Ez ugyanaz, csak más a sorrend." : fal.mi === "lovag" ? "Ez ugyanaz a kézfogás." : "Ez ugyanaz a pár, csak más a sorrend.";
}
/* a végigvezetés mondata, és amit akkor mondunk, ha egy szín elfogyott */
function mkMostJon(fal, k) { return fal.fajta === "lada" ? "Most a villogó ládába tedd!" : "Most a " + (MK_ALAK[k] ? MK_ALAK[k][0] : MK_SZIN[k] || MK_JEL[k]) + (fal.mi === "lovag" ? " lovag" : "") + " jön."; }
function mkElfogyott(fal) { return fal.mi === "lovag" ? "Magával nem fog kezet." : fal.tekercs ? "Ebből nincs több csík." : fal.mi ? "Ez a zászló már fent van." : "Ez a szín már rajta van."; }
