/* ============ 6j5b) 🚩 „MINDET KIRAKOM” MOTOR — sorold fel mind, és honnan tudod, hogy kész? (1. kód-kör, 2026-12-18) ============
   Terv: terv/kastely-zaszloterem-tervlap.html 2., 4. pont · terv/kastely-rendszerterv.md. CSAK SZÁMOL, nem rajzol: a képe a zaszlofal.js.
   Egy FAL: { lep, kicsi, csik, szin: [betűk], felt: null | { t: "felul" | "nemalul" | "mellett", a, b } }. A megoldásokat minden falnál
   a gép számolja ki (mkMind), nem kézzel írjuk be. Egy zászló = betűsor felülről lefelé („kpf”), minden szín legfeljebb egyszer.
   Lépcsők (a többi adat ide jön a 2–3. körben): ① sorrend · ② feltétel. Egy falon legfeljebb 6 megoldás van. */
var MK_SZIN = { k: "kék", p: "piros", f: "fehér", s: "sárga", z: "zöld", l: "lila" };
var MK_LEPCSO = {
  1: { kicsi: [{ csik: 2 }], rendes: [{ csik: 3 }] },
  2: { kicsi: [{ csik: 3, felt: "felul" }], rendes: [{ csik: 3, felt: "nemalul" }, { csik: 3, felt: "mellett" }, { csik: 4, felt: "felul" }] }
};
var MK_LEP_MAX = 2;

/* megfelel-e a (teljes) zászló a feltételnek */
function mkJo(fal, sor) {
  var F = fal.felt; if (!F) return true;
  var a = sor.indexOf(F.a), b = F.b ? sor.indexOf(F.b) : -1;
  return F.t === "felul" ? a === 0 : F.t === "nemalul" ? a !== fal.csik - 1 : Math.abs(a - b) === 1;
}
/* az összes megoldás, rendben (a színek sorrendjében) */
function mkMind(fal) {
  var ki = [];
  (function rak(sor) {
    if (sor.length === fal.csik) { if (mkJo(fal, sor)) ki.push(sor); return; }
    fal.szin.forEach(function (c) { if (sor.indexOf(c) < 0) rak(sor + c); });
  })("");
  return ki;
}
/* a rend: az első csík, ahol a megoldások eltérnek, adja a csoportot („a felsőt megtartom, a többit cserélem”) */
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
/* van-e kész csoport, amelyikről leolvasható a csere (az alsó kettő cserél helyet), és a lyuk is ilyen csoportban van-e; -1: nincs */
function mkMinta(csop, fent, lyuk) {
  var paros = function (g) { var a = g.mind[0], b = g.mind[1], n = a.length; return g.mind.length === 2 && a.slice(0, n - 2) === b.slice(0, n - 2); };
  if (!lyuk || !lyuk.kezdett || !paros(csop[lyuk.cs])) return -1;
  for (var i = 0; i < csop.length; i++) if (i !== lyuk.cs && paros(csop[i]) && csop[i].mind.every(function (m) { return fent.indexOf(m) >= 0; })) return i;
  return -1;
}
/* volt-e rend a kirakásban: valamelyik helyen (felül, középen vagy alul) sorban végigvette a színeket, vagyis az egy színhez tartozó zászlók
   egymás után jöttek. Bármelyik hely jó — nem csak a „felsőt megtartom”. Két zászlónál nincs mit nézni (igaz). */
function mkVoltRend(fent) {
  if (fent.length < 3) return true;
  for (var h = 0; h < fent[0].length; h++) {
    var volt = "", valt = 0;
    fent.forEach(function (m, i) { var c = m.charAt(h); if (!i || c !== fent[i - 1].charAt(h)) valt++; if (volt.indexOf(c) < 0) volt += c; });
    if (volt.length > 1 && valt === volt.length && volt.length < fent.length) return true;
  }
  return false;
}
/* a rend-mutató mondatai, csoportonként egy („Először a zöld van felül. Az alsó kettő helyet cserél.”) */
function mkRendMondat(csop, i) {
  var g = csop[i], s = (!i ? "Először" : i === csop.length - 1 ? "Végül" : "Aztán") + " a " + MK_SZIN[g.szin] + (g.hely ? " a második." : " van felül.");
  if (g.mind.length === 1) return s + " Itt csak egyféle jó.";
  return s + (csop.slice(0, i).some(function (e) { return e.mind.length > 1; }) ? "" : " Az alsó kettő helyet cserél.");
}
/* új fal a lépcsőről; elozo: az előző fal színei betűrendben (a régi gondolat más színekkel tér vissza) */
function mkFal(lep, kicsi, elozo) {
  var S = MK_LEPCSO[lep][kicsi ? "kicsi" : "rendes"], m = S[veletlen(0, S.length - 1)], szin, db = 0;
  do { szin = keverTomb(Object.keys(MK_SZIN)).slice(0, m.csik); db++; }
  while (db < 200 && ((szin.indexOf("p") >= 0 && szin.indexOf("z") >= 0) || szin.slice().sort().join("") === elozo));   /* piros és zöld együtt nem (nehéz megkülönböztetni) */
  var fal = { lep: lep, kicsi: !!kicsi, csik: m.csik, szin: szin, felt: null };
  if (m.felt) {
    fal.felt = m.felt === "mellett" ? { t: m.felt, a: szin[0], b: szin[1] } : { t: m.felt, a: szin[0] };
    fal.szin = keverTomb(szin);   /* a feltétel színe ne mindig az első tekercs legyen */
  }
  return fal;
}
/* a feladat két rövid mondata, és amit a feltételt sértő zászlónál mondunk */
function mkFeladat(fal) {
  var F = fal.felt, a = F && MK_SZIN[F.a], b = F && MK_SZIN[F.b];
  return ["Rakj ki minden zászlót!", !F ? "Mindegyik szín egyszer kell." : F.t === "felul" ? "Mindig a " + a + " legyen felül." : F.t === "nemalul" ? "A " + a + " ne legyen alul." : "A " + a + " és a " + b + " érjen össze."];
}
function mkFeltHiba(fal) {
  var F = fal.felt, a = MK_SZIN[F.a], b = MK_SZIN[F.b];
  return F.t === "felul" ? "Itt nem a " + a + " van felül." : F.t === "nemalul" ? "Itt a " + a + " alul van." : "Itt a " + a + " és a " + b + " nem ér össze.";
}
