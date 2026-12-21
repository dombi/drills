/* ============ 6j5d2) 🪜 VÉGIGVEZETÉS — „hányféle?” lépésről lépésre, oszlopos táblával (Bálterem; 1–2. kód-kör, 2026-12-19) ============
   Terv: terv/kastely-balterem-vegigvezetes-tervlap.html (✅ mind A). A játék nem tanítással kezd: a 2. tévedés vagy a „Segíts!” indítja (kottaallvany.js).
   Itt a MONDATOK (vzSzov), a tévedés oka (vzOka), a LÉPÉSEK (vzKoppint, vzKesz) és a KÉP (vzRajz) van; az elbírálás a muvelet.js-é.
   A lépések, mindet a gyerek csinálja:
     rak   — egyetlen lehetőséget kirak (ebből látja, MIT számolunk) · egy: „hány ilyen van összesen?”
     kenyes — csak a ③ lépcsőn: melyik helyre nem kerülhet akármi? Arra koppint, és ott kezdi
     elso  — hányan lehetnek elsők → mindegyik kap egy oszlopot, ködben
     mind  — az első oszlopot koppintva tölti meg, és beírja, hányan vannak (aki beért, nem koppintható: kimondja, miért)
     jos   — másik elsőnél ELŐRE mondja meg; tévedésre ezt is kirakhatja
     muv   — felírja a műveletet; ha összeadja a két számot, bekeretezve látszik, mi maradt ki
     tobb  — 3. és 4. hely: egy párhoz hány harmadik, és újra a művelet
     ugyan — csak a ④–⑤ lépcsőn: „Hányan gondoltak ugyanarra?” Ha ketten: a tábláról elhalványul, ami kétszer volt, és felírja az egész műveletet
             (V.vegso = 1); két gombócnál jön még a kulon: hány olyan van, ahol a kettő egyforma (utána V.vegso = 2)
     vege  — elv-mondat, „Tovább”
   A ⑥–⑦ lépcső új feladatai (m.eset) más úton mennek: vegigvezetes-eset.js; az itteni függvények adják tovább nekik.
   ÁLLAPOT (x.vez): { fazis, szint: hányadik helyről van szó, all: kik állnak a helyeken, o: [oszlopok], osz, kod, most, kopp, kiem, fuz: [füzetlap], be, ker } */
var VZ_NEV = { bab: ["piros", "kék", "sárga", "zöld", "lila", "fehér"], ruha: ["rózsaszín", "kék", "lila", "zöld"], kalap: ["lila", "rózsaszín", "zöld"], maszk: ["róka", "bagoly", "kék róka"], gomboc: ["csoki", "eper", "vanília", "pisztácia", "áfonya"] };
function vzNev(m, i) { var q = m.sz[0]; return (q.nev || VZ_NEV[q.m] || VZ_NEV.bab)[i]; }
function vzNagy(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function vzAz(s) { return (/^([aáeéiíoóöőuúüű]|[15](\D|$)|5)/i.test(String(s)) ? "az " : "a ") + s; }

/* ═════════════════ A MONDATOK ═════════════════ m: a feladat (mvFeladat); h: hány helyre kell valaki vagy valami */
function vzSzov(m) {   /* a ③–⑤ lépcsőé: vegigvezetes-szov.js */
  var h = m.t.length, fajta = m.fajta, S;
  if (m.rend) S = vzSzamSzov(m); else if (fajta === "csik") S = vzCsikSzov(m); else if (m.oszt) S = vzParSzov(m);
  else if (fajta === "futok") S = {
    hely: ["1.", "2.", "3."],
    rak: ["Rakj ki egy lehetséges eredményt! Koppints arra, aki első lett!", "Ki lett a második? Koppints rá!", "Ki lett a harmadik? Koppints rá!"],
    foglalt: "Ő már beért. Válassz valaki mást!", egy: "Ez egy lehetséges eredmény. Azt keressük, hány ilyen van összesen.",
    elso: "Hányan lehettek elsők?", elsoH: "Bárki nyerhetett. Számold meg, hányan futottak!",
    mind: function (s) { return "Most " + vzAz(s) + " az első. Koppints mindenkire, aki második lehet! Aztán írd be, hányan vannak!"; },
    tilos: function (s) { return vzNagy(vzAz(s)) + " már beért elsőnek, ezért nem lehet második is."; },
    jos: function (s) { return "Most " + vzAz(s) + " az első. Hányan lehetnek másodikok?"; },
    josH: function (s, r) { return vzNagy(vzAz(s)) + " már beért. " + vzNagy(vzAz(r)) + " viszont most lehet második. Koppints mindenkire, aki lehet!"; },
    ossz: "Hány eredmény van összesen?", plusz: "az elsőket és egyetlen oszlopot",
    tobb: [0, 0, "Most a piros az első, a kék a második. Hányan lehetnek harmadikok?"], tobbH: [0, 0, "Ketten már beértek. Hányan maradtak?"], tag: ["első", "második", "harmadik"],
    fuz: [h > 2 ? "Egy eredmény: ki az első, a második és a harmadik" : "Egy eredmény: ki az első és ki a második", "Elsők: ", "Egy elsőhöz ennyi második: "],
    elv: m.t[0] + " gyerek lehet első, és mindegyikhez " + m.t[1] + " második jöhet.",
    sug: { ossze: "Egy eredményhez első is kell, és második is. Egy elsőhöz hány második jöhet?", nemesik: "Aki első lett, lehet második is?", sok: "Hány helyről szól a kérdés?",
           mas: "Hányan lehettek elsők? És ha ő már beért, hányan lehetnek másodikok?" } };
  else if (fajta === "sor") S = {
    hely: ["1.", "2.", "3.", "4."],
    rak: ["Rakj ki egy lehetséges sort! Koppints arra, aki az első helyre áll!", "Ki áll a második helyre? Koppints rá!", "Ki áll a harmadik helyre? Koppints rá!", "Ki áll a negyedik helyre? Koppints rá!"],
    foglalt: "Ő már áll. Válassz valaki mást!", egy: "Ez egy lehetséges sorrend. Azt keressük, hány ilyen van összesen.",
    elso: "Hányan állhatnak az első helyre?", elsoH: "Bárki állhat az első helyre. Számold meg a bábokat!",
    mind: function (s) { return "Most " + vzAz(s) + " áll az első helyen. Koppints mindenkire, aki második lehet! Aztán írd be, hányan vannak!"; },
    tilos: function (s) { return vzNagy(vzAz(s)) + " már az első helyen áll, ezért nem lehet második is."; },
    jos: function (s) { return "Most " + vzAz(s) + " áll az első helyen. Hányan állhatnak a másodikra?"; },
    josH: function (s, r) { return vzNagy(vzAz(s)) + " már áll. " + vzNagy(vzAz(r)) + " viszont most lehet második. Koppints mindenkire, aki lehet!"; },
    ossz: "Hány sorrend van összesen?", plusz: "az elsőket és egyetlen oszlopot",
    tobb: [0, 0, "Most a piros az első, a kék a második. Hányan állhatnak a harmadik helyre?", "Már a sárga is áll. Hányan maradtak a negyedik helyre?"],
    tobbH: [0, 0, "Ketten már állnak. Hányan maradtak?", "Hárman már állnak. Hányan maradtak?"], tag: ["első", "második", "harmadik", "negyedik"],
    fuz: ["Egy sorrend: ki hányadik helyen áll", "Elsők: ", "Egy elsőhöz ennyi második: "],
    elv: m.t[0] + " báb lehet első, és mindegyikhez " + m.t[1] + " második jöhet.",
    sug: { ossze: "Egy sorhoz első is kell, és második is. Egy elsőhöz hány második jöhet?", nemesik: "Aki az első helyen áll, lehet második is?", sok: "Hány helyre kell állnia valakinek?",
           mas: "Hányan állhatnak az első helyre? És ha ő már áll, hányan jöhetnek a másodikra?" } };
  else if (fajta === "torony") { var ide = h > 2 ? "középre" : "felülre"; S = {
    hely: h > 2 ? ["alul", "középen", "felül"] : ["alul", "felül"],
    rak: ["Építs egy tornyot! Koppints arra, ami alulra kerül!", "Mi kerüljön " + ide + "? Ugyanaz a szín is lehet!", "Mi kerüljön felülre? Ugyanaz a szín is lehet!"],
    egy: "Ez egy torony. Azt keressük, hány ilyen van összesen.", elso: "Hány szín kerülhet alulra?", elsoH: "Bármelyik szín lehet alul. Számold meg őket!",
    mind: function (s) { return "Most " + vzAz(s) + " van alul. Koppints mindenre, ami " + ide + " kerülhet! Aztán írd be, hány van!"; },
    jos: function (s) { return "Most " + vzAz(s) + " van alul. Hány szín kerülhet " + ide + "?"; },
    josH: function (s) { return "Egy szín többször is lehet, ezért " + (h > 2 ? "középen " : "felül ") + vzAz(s) + " is jó. Koppints mindre, ami lehet!"; },
    ossz: "Hány torony van összesen?", plusz: "az alsó színeket és egyetlen oszlopot",
    tobb: [0, 0, "Most a piros van alul, a kék középen. Hány szín kerülhet felülre?"], tobbH: [0, 0, "Egy szín többször is lehet. Számold meg az összes színt!"], tag: ["alsó", h > 2 ? "középső" : "felső", "felső"],
    fuz: [h > 2 ? "Egy torony: egy alsó, egy középső és egy felső szín" : "Egy torony: egy alsó és egy felső szín", "Alsó színek: ", "Egy alsóhoz ennyi " + (h > 2 ? "középső: " : "felső: ")],
    elv: m.t[0] + " szín lehet alul, és mindegyikhez " + m.t[1] + " szín jöhet " + ide + ".",
    sug: { ossze: h > 2 ? "Egy toronyhoz alsó, középső és felső is kell. Egy alsóhoz hány középső jöhet?" : "Egy toronyhoz alsó is kell, és felső is. Egy alsóhoz hány felső jöhet?", fogy: "Ha a piros alul van, lehet piros " + (h > 2 ? "középen" : "felül") + " is?", sok: "Hány szintje van egy toronynak?",
           mas: "Tedd le az alsót! Hány szín jöhet fölé?" } }; }
  else {   /* ruha + cipő, kalap + maszk (+ öv): mindenhez minden jöhet */
    var R = fajta === "ruhacipo", a = R ? "ruha" : "kalap", at = R ? "ruhát" : "kalapot", b = R ? "pár cipő" : "maszk";
    S = {
      hely: R ? ["ruha", "cipő"] : ["kalap", "maszk", "öv"],
      rak: [R ? "Rakj össze egy öltözetet! Koppints egy ruhára!" : "Öltöztess fel egy bábot! Koppints egy kalapra!", R ? "Koppints egy pár cipőre is!" : "Koppints egy maszkra is!", "Koppints egy övre is!"],
      egy: "Ez egy öltözet. Azt keressük, hány ilyen van összesen.", elso: "Hány " + a + " közül választhatsz?", elsoH: R ? "Számold meg a ruhákat!" : "Számold meg a kalapokat!",
      mind: function (s) { return "Most " + vzAz(s) + " " + a + " van a bábon. Koppints minden " + (R ? "cipőre" : "maszkra") + ", ami jöhet hozzá! Aztán írd be, hány van!"; },
      jos: function (s) { return "Most " + vzAz(s) + " " + at + " veszi fel. Hány " + b + " jöhet hozzá?"; },
      josH: function () { return "Ehhez a " + (R ? "ruhához is bármelyik cipő" : "kalaphoz is bármelyik maszk") + " jöhet. Koppints mindre!"; },
      ossz: "Hány öltözet van összesen?", plusz: R ? "a ruhákat és egyetlen oszlopot" : "a kalapokat és egyetlen oszlopot",
      tobb: [0, 0, "Most a lila kalap és a bagoly maszk van a bábon. Hány öv jöhet hozzájuk?"], tobbH: [0, 0, "Bármelyik öv jöhet. Számold meg őket!"], tag: [a, b, "öv"],
      fuz: [R ? "Egy öltözet: egy ruha és egy pár cipő" : h > 2 ? "Egy öltözet: egy kalap, egy maszk és egy öv" : "Egy öltözet: egy kalap és egy maszk", R ? "Ruhák: " : "Kalapok: ", R ? "Egy ruhához ennyi pár cipő: " : "Egy kalaphoz ennyi maszk: "],
      elv: m.t[0] + " " + a + " van, és mindegyikhez " + m.t[1] + " " + b + " jöhet.",
      sug: { ossze: "Egy öltözethez " + (R ? "ruha is kell, és cipő is. Egy ruhához hány pár cipő" : (h > 2 ? "kalap, maszk és öv is kell" : "kalap is kell, és maszk is") + ". Egy kalaphoz hány maszk") + " jöhet?", sok: "Hány dolog kell egy öltözethez?",
             mas: R ? "Vegyél fel egy ruhát! Hány pár cipő jöhet hozzá?" : "Tegyél a bábra egy kalapot! Hány maszk jöhet hozzá?" } };
  }
  return S;
}
/* mi lehet a tévedés oka? a = a beírt művelet jelei → a sug egyik kulcsa */
function vzOka(m, a) {
  var s = a.filter(function (x) { return /\d/.test(x); }).map(Number), j = a.filter(function (x) { return !/\d/.test(x); }), t = m.t;
  var mind = function (c) { return j.length > 0 && j.every(function (x) { return x === c; }); }, rend = function (L) { return L.slice().sort(function (p, q) { return p - q; }).join(); };
  if (mind("+") && rend(s) === rend(t)) return "ossze";
  var e = t.reduce(function (p, q) { return p * q; }, 1), er = mvErtek(a), N = m.sz[0].n;
  if (m.plusz && (er === e / m.oszt || er === e)) return er === e ? "nemoszt" : "egyforma";
  if (m.oszt === 2 && mvJoMuvelet({ t: t }, a)) return "nemoszt";
  if (m.oszt === 1 && er === e / 2) return "feloszt";
  if (m.rend && mind("·") && s.length === t.length) return s.every(function (x) { return x === N; }) ? "nemesik" : rend(s) === rend(t.map(function (q, i) { return N - i; })) ? "kenyes" : "mas";
  if (mind("·")) {
    if (m.kies && s.length === t.length && s.every(function (x) { return x === t[0]; })) return "nemesik";
    if (s.length !== t.length && s.every(function (x, i) { return x === (i < t.length ? t[i] : m.kies ? t[0] - i : x); })) return "sok";   /* több vagy kevesebb helyet számol */
    if (!m.kies && m.sz[0].m === "kocka" && s[0] === t[0] && s[1] === t[0] - 1) return "fogy";
  }
  return "mas";
}

/* ═════════════════ A MENET ═════════════════ a vz… függvények a feladat x állapotát (kottaallvany.js) léptetik, és a kimondandó mondatot adják vissza */
function vzIndul(x) {
  x.a = []; x.e = null; if (x.m.eset) return esIndul(x);
  x.vez = { fazis: "rak", szint: 0, all: [], o: [], fuz: [], kopp: true, be: "", latott: {}, uj: {} };
  return "Nézzük meg együtt! " + vzSzov(x.m).rak[0];
}
function vzMuv(x) { return !!x.vez && x.vez.fazis === "muv"; }
function vzSzam(x) { return !!x.vez && /^(elso|mind|jos|tobb|ugyan|kulon|szam)$/.test(x.vez.fazis); }   /* egyetlen számot vár */
function vzVart(x) { var f = x.vez.fazis; return x.m.eset ? esMost(x).v : f === "ugyan" ? x.m.oszt : f === "kulon" ? x.m.plusz : x.m.t[{ elso: 0, mind: 1, jos: 1, tobb: x.vez.szint }[f]]; }
function vzMasodik(m, o) { var r = []; for (var i = 0; i < m.sz[1].n; i++) if ((!m.kies || i !== o) && !(m.nem && m.nem(o, i))) r.push(i); return r; }   /* o: az első, i: ami mellé jöhet */
/* egy kirakott példa a gondolat sorrendjében; a ③ lépcsőn a kényes hely az első */
function vzPeld(m) { var r = [m.elsok[0], vzMasodik(m, m.elsok[0])[m.kies ? 0 : 1]], i; while (r.length < m.t.length) { for (i = 0; m.kies && r.indexOf(i) >= 0;) i++; r.push(i); } return r; }
function vzHova(m, p) { return m.rend ? m.rend.indexOf(p) : p; }   /* a p. hely hányadik a gondolatban */
function vzFeltar(x) { for (var i = 0; i < x.m.t[0]; i++) x.vez.o[i] = vzMasodik(x.m, x.m.elsok[i]); x.vez.kod = false; }
function vzResz(x) { for (var e = 1, i = 0; i <= x.vez.szint; i++) e *= x.m.t[i]; return e; }   /* ennyi van a mostani helyig */
/* amit most fel kell írnia: a mostani helyig, vagy az egész (V.vegso) */
function vzCel(x) {
  if (x.m.eset) return x.m;
  var V = x.vez, m = x.m, t = m.t.slice(0, V.szint + 1), e = vzResz(x);
  if (!V.vegso) return { t: t, e: e, jelek: t.join(" · ").split(" ") };
  return V.vegso > 1 || !m.plusz ? m : { t: m.t, e: m.e - m.plusz, jok: [[{ s: 1, t: m.t, d: 2 }], m.jok[2].slice(1)], jelek: m.jelek.slice(0, -2) };
}
function vzKerd(x, t) { x.vez.ker = t; x.vez.be = ""; x.a = []; x.e = null; return t; }
/* egy koppintás a fölső soron; "" = nincs mit mondani (a kérdés marad) */
function vzKoppint(x, i) {
  if (x.m.eset) return esKoppint(x, i);
  var V = x.vez, S = vzSzov(x.m), l = V.szint, L;
  if (!V.kopp) return null;
  if (V.fazis === "kenyes") {   /* i = 100 + a hely */
    if (i - 100 !== x.m.rend[0]) return S.kenyesH;
    V.kopp = false; V.fazis = "elso"; V.szint = 0; V.all = []; return vzKerd(x, S.elso + vzIrd());
  }
  if (i > 99) return null;
  if (V.fazis === "rak" && x.m.rend) { var rossz = S.rossz(V.all, i); if (rossz) return rossz; }
  if (x.m.kies && V.all.indexOf(i) >= 0) return V.fazis === "rak" ? S.foglalt : S.tilos(vzNev(x.m, i));
  if (x.m.nem && V.all.length && x.m.nem(V.all[0], i)) return S.tilos(vzNev(x.m, i));
  if (V.fazis === "rak") {
    V.all.push(i); V.szint++;
    if (V.szint < x.m.t.length) return S.rak[V.szint];
    V.szint = x.m.t.length - 1; V.kopp = false; V.fazis = "egy"; V.fuz.push(S.fuz[0]); return S.egy;
  }
  L = V.o[V.most] || (V.o[V.most] = []);
  if (l === 1 && L.indexOf(i) < 0) { L.push(i); L.sort(); }
  x.uzen = V.ker; return "";
}
/* „Kész” / „Tovább”: { t: mondat } · { nem: igaz } = rossz volt (megrázza) · { vege: igaz } = a gyerek a végére ért, és továbbment */
function vzKesz(x) {
  if (x.m.eset) return esKesz(x);
  var V = x.vez, m = x.m, S = vzSzov(m), jo, nev = function (i) { return vzNev(m, m.elsok[i]); };
  if (V.fazis === "rak") return { t: S.rak[V.szint] };
  if (V.fazis === "egy" && m.rend) { V.fazis = "kenyes"; V.kopp = true; return { t: vzKerd(x, S.kenyes) }; }
  if (V.fazis === "kenyes") return { t: V.ker };
  if (V.fazis === "egy") { V.fazis = "elso"; V.szint = 0; V.all = []; return { t: vzKerd(x, S.elso + vzIrd()) }; }
  if (V.fazis === "vege") return { vege: true };
  if (V.fazis === "muv") return vzMuvelet(x, S);
  if (!V.be) return { t: V.ker };
  jo = +V.be === vzVart(x);
  if (V.fazis === "elso") {
    if (!jo) { V.athuz = true; return { nem: true, t: vzKerd(x, S.elsoH) }; }
    V.fuz.push(S.fuz[1] + m.t[0]); V.osz = V.kod = true; vzOszlop(V, 0, m); V.kopp = true; V.fazis = "mind"; return { t: vzKerd(x, S.mind(nev(0))) };
  }
  if (V.fazis === "mind") {
    if (!jo) return { nem: true, t: vzKerd(x, /bab|gyalog|mez/.test(m.sz[1].m) ? "Koppints mindenkire, aki jöhet, és számold meg őket az oszlopban!" : "Koppints mindenre, ami jöhet, és számold meg az oszlopban!") };
    V.o[0] = vzMasodik(m, m.elsok[0]); V.fuz.push(S.fuz[2] + m.t[1]); vzOszlop(V, 1, m); V.kopp = false; V.fazis = "jos"; return { t: vzKerd(x, S.jos(nev(1))) };
  }
  if (V.fazis === "jos") {
    if (!jo) { V.kopp = true; return { nem: true, t: vzKerd(x, S.josH(nev(1), nev(0))) }; }
    V.o[1] = vzMasodik(m, m.elsok[1]); V.kopp = false; V.most = null; V.all = []; V.szint = 1; V.fazis = "muv";
    return { t: vzKerd(x, "Ugyanannyi! " + m.t[0] + " oszlop van, mindegyikben " + m.t[1] + ". Ez szorzás! " + (m.t.length > 2 ? "Hány pár van összesen?" : S.ossz) + " Írd fel a műveletet is!") };
  }
  if (V.fazis === "ugyan") {
    if (!jo) return { nem: true, t: vzKerd(x, S.ugyanH) };
    V.fuz.push(S.fuz[3] + m.oszt); if (m.oszt === 1) return vzVege(x, S);
    V.vegso = 1; V.fazis = "muv"; return { t: vzKerd(x, S.vegso) };
  }
  if (V.fazis === "kulon") {
    if (!jo) return { nem: true, t: vzKerd(x, S.kulonH) };
    V.fuz.push(S.fuz[4] + m.plusz); V.vegso = 2; V.fazis = "muv"; return { t: vzKerd(x, S.vegso2) };
  }
  /* tobb: a 3. vagy a 4. hely */
  if (!jo) return { nem: true, t: vzKerd(x, S.tobbH[V.szint]) };
  V.fuz.push((V.szint > 2 ? "Egy ilyen hármashoz ennyi " : "Egy ilyen párhoz ennyi ") + S.tag[V.szint] + ": " + m.t[V.szint]);
  if (m.t[V.szint] === 1) return vzTablaKesz(x, S);   /* az utolsó helyre már csak egy maradt: az ·1 nem változtat */
  var elozo = vzResz(x) / m.t[V.szint]; V.fazis = "muv";
  return { t: vzKerd(x, elozo + (V.szint > 2 ? " hármas" : " pár") + " van, és mindegyikhez ugyanannyi " + S.tag[V.szint] + " jöhet. " + (V.szint < m.t.length - 1 ? "Hány hármas van összesen?" : S.ossz) + " Írd fel a műveletet is!") };
}
function vzIrd() { return kaErint() ? " Koppints a sárga mezőre, és írd be!" : " Írd be!"; }
function vzOszlop(V, i, m) { V.most = i; V.szint = 1; V.all = [m.elsok[i]]; }
function vzTablaKesz(x, S) {   /* minden hely megvan: ④–⑤ lépcsőn még hátravan, hányan gondoltak ugyanarra */
  var V = x.vez; if (!x.m.oszt) return vzVege(x, S);
  V.fazis = "ugyan"; V.szint = 0; V.all = []; return { t: vzKerd(x, "Igaz! " + S.ugyan) };
}
function vzMuvelet(x, S) {
  var V = x.vez, m = x.m, l = V.szint, T = m.t.slice(0, l + 1), e = vzResz(x), g = vzCel(x), elozo = e / m.t[l];
  if (!x.e || x.a.length < 3) return { t: "Írd fel a műveletet is, és az eredményt is!" };
  var b = mvBiral(g, x.a, x.e), sz = x.a.filter(function (q) { return /\d/.test(q); }).map(Number);
  if (b === "szamol") return { nem: true, t: vzKerd(x, "A művelet jó. Számold ki újra!") };
  if (V.vegso) {
    if (b === "jo") {
      V.fuz.push(x.a.join(" ") + " = " + x.e);
      if (V.vegso === 1 && m.plusz) { V.fazis = "kulon"; V.hibas = 0; return { t: vzKerd(x, "Igaz! " + S.kulon) }; }
      return vzVege(x, S);
    }
    V.hibas = (V.hibas || 0) + 1;
    return { nem: true, t: vzKerd(x, b === "hogyan" ? "Ennyi! Milyen művelettel jött ki?" : V.hibas > 1 ? "Így írd fel: " + g.jelek.join(" ") + " = ?" : V.vegso > 1 ? S.vegso2 : S.vegsoH) };
  }
  if (b === "jo") {
    if (l === 1) { var sor = []; for (var i = 0; i < T[0]; i++) sor.push(T[1]); V.fuz.push(sor.join(" + ") + " = " + T.join(" · ") + " = " + e); }
    else V.fuz.push(elozo + " · " + m.t[l] + " = " + T.join(" · ") + " = " + e);
    V.kiem = null; vzFeltar(x);
    if (l + 1 >= m.t.length) return vzTablaKesz(x, S);
    V.szint = l + 1; V.fazis = "tobb"; V.all = vzPeld(m).slice(0, V.szint);
    return { t: vzKerd(x, "Igaz! " + (l === 1 ? "Ez még csak az első kettő. " : "") + S.tobb[V.szint]) };
  }
  vzFeltar(x);
  if (l === 1 && x.a.length === 3 && x.a[1] === "+" && b === "kep" && (sz[0] === T[0] && sz[1] === T[1] || sz[0] === T[1] && sz[1] === T[0])) {
    V.kiem = "plusz"; return { nem: true, t: vzKerd(x, vzNagy(vzAz(x.a.join(" "))) + " csak " + S.plusz + " számolja meg (rózsaszín keret). Írd fel úgy, hogy minden oszlop benne legyen!") };
  }
  return { nem: true, t: vzKerd(x, b === "hogyan" ? "Ennyi! Milyen művelettel jött ki?" : l > 1 ? (l > 2 ? "Minden hármashoz " : "Minden párhoz ") + m.t[l] + " " + S.tag[l] + " jöhet, és " + elozo + (l > 2 ? " hármas" : " pár") + " van. Írd fel újra!" : "Nézd meg: hány oszlop van, és egy oszlopban hány kártya? Írd fel újra!") };
}
function vzVege(x, S) {
  var V = x.vez, t = x.m.t; V.fazis = "vege"; V.kopp = false; V.all = []; V.szint = 0;
  if (x.m.oszt) return { t: "Igaz! " + S.elv };
  if (x.m.rend) return { t: "Igaz! " + S.elv };
  return { t: "Igaz! " + S.elv + (t.length > 2 && t[2] > 1 ? " Minden párhoz " + t[2] + " " + S.tag[2] + " jöhet." : "") + (t[t.length - 1] === 1 ? " Az utolsó helyre már csak egy marad." : "") + (t.length > 3 ? " Ezért szorzunk." : " Minden oszlopban ugyanannyi van, ezért szorzunk.") };
}

/* ═════════════════ A KÉP ═════════════════ fölül, akik közül választani lehet, és a helyek; alul minden elsőnek egy oszlop. Telefonon saját elrendezés */
var VZ_ELR = {
  teljes:  { w: 900, h: 460, r: 16, val: [12, 548, 96, 76, 1, 42], hely: [890, 88, 124, 43, .92, 18], von: 160, al: 450, fej: [34, .56, 72], par: 24, szel: 108, betu: 20, hez: 5 },
  keskeny: { w: 348, h: 352, r: 12, val: [4, 340, 62, 36, .52, 24], hely: [0, 84, 118, 21, .46, 14], von: 138, al: 346, fej: [20, .33, 42], par: 13, szel: 56, betu: 14, hez: 2 } };
var VZ_FOK = ["#f6d98a", "#fbf2e8"], VZ_SZIN = ["#2f74c4", "#c8631a", "#7a3fa8", "#2f8a5a"];   /* a dobogó fokai · a tényezők színe: a képen és a műveletben ugyanaz */
/* egy fok a báb lába alatt, rajta a helye: futóknál dobogó (az 1. magasabb), a sornál egyforma magas */
function vzFok(i, x, y, w, h, dob, fs) {
  return '<rect x="' + pcF(x - w / 2) + '" y="' + pcF(y) + '" width="' + pcF(w) + '" height="' + pcF(h) + '" rx="2.5" fill="' + VZ_FOK[i || !dob ? 1 : 0] + '" stroke="#8a5f3a" stroke-width="1.3"/>' + vzSzoveg(x, y + h / 2 + fs * .36, dob === "kap" ? i ? "" : "★" : (i + 1) + ".", pcF(fs));   /* „kap”: kapitány és helyettes */
}
/* egy pár kártyája (közép: cx, cy; belül w × h): számkártyánál a szám a még üres hellyel, csíknál a két fölső csík, különben a pár rajza */
function vzKartya(m, a, b, cx, cy, w, h) {
  if (m.rend) {
    var k = m.t.length, c = Math.min(w / k, h * .8), s = "";
    for (var p = 0; p < k; p++) {
      var q = [a, b][m.rend.indexOf(p)], X = cx + c * (p - (k - 1) / 2);
      s += '<rect x="' + pcF(X - c * .44) + '" y="' + pcF(cy - h * .42) + '" width="' + pcF(c * .88) + '" height="' + pcF(h * .84) + '" rx="3" fill="' + (q == null ? "#efe6f7" : "#fff6da") + '" stroke="#b9a8d8" stroke-width="1"/>' + (q == null ? "" : vzSzoveg(X, cy + c * .3, m.sz[0].v[q], pcF(c * .84)));
    }
    return s;
  }
  if (m.fajta === "csik") { var ch = h * .4; return [a, b].map(function (q, i) { return '<g transform="translate(' + pcF(cx) + ' ' + pcF(cy + (i - .5) * ch * 1.08) + ')">' + BT_RAJZ.csik(m.sz[0].v[q], w * .8, ch, true) + '</g>'; }).join(""); }
  return '<g transform="translate(' + pcF(cx) + ' ' + pcF(cy) + ') scale(' + pcF(Math.min(w / 132, h / 86) * 100) / 100 + ')">' + BT_RAJZ.jel(m.fajta, a, b) + '</g>';
}
/* a pár másik kártyája, amit már egyszer számoltunk: elhalványul, miután kiderült, hogy ketten gondoltak rá */
function vzHalv(x, a, b) { var V = x.vez; return x.m.oszt === 2 && x.m.fajta !== "csik" && (!!V.vegso || V.fazis === "vege") && b < a; }
/* „Hányan gondoltak ugyanarra?”: a két kártya nagyban, a fölső sor mellett (bal: laptopon eddig ér a sor) */
function vzIker(x, keskeny, bal) {
  var V = x.vez, m = x.m, kul = V.fazis === "kulon" || V.vegso > 1, p = vzPeld(m), lap = kul ? [[0, 0]] : m.fajta === "tanc" ? [[p[0], p[1]]] : [[p[0], p[1]], [p[1], p[0]]];
  var x0 = keskeny ? 4 : bal, x1 = keskeny ? 344 : 888, w = Math.min(keskeny ? 108 : 150, (x1 - x0) / 2 - 12), h = keskeny ? 58 : 122, cy = keskeny ? 103 : 76;
  return '<g class="vz-uj">' + lap.map(function (q, i) {
    var cx = (x0 + x1) / 2 + (w + 16) * (i - (lap.length - 1) / 2), s = '<rect class="zt-lukt" x="' + pcF(cx - w / 2 - 4) + '" y="' + (cy - h / 2 - 4) + '" width="' + pcF(w + 8) + '" height="' + (h + 8) + '" rx="12" fill="#ffd95e"/><rect x="' + pcF(cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + pcF(w) + '" height="' + h + '" rx="9" fill="#fffdf8" stroke="#e0417a" stroke-width="' + (keskeny ? 2 : 3) + '"/>';
    if (m.fajta === "csik") { [q[0], 2, q[1], 3].forEach(function (v, j) { s += '<g transform="translate(' + pcF(cx) + ' ' + pcF(cy + (j - 1.5) * h * .212) + ')">' + BT_RAJZ.csik(m.sz[0].v[v], w * .72, h * .2, false) + '</g>'; }); return s; }
    return s + (m.fajta === "kapitany" ? vzPar(m, q[0], q[1], cx, cy, Math.min(w - 10, h), h - 12, true) : vzKartya(m, q[0], q[1], cx, cy, w - 12, h - 8));
  }).join("") + '</g>';
}
/* két báb a fokán, egy kis kártyán (közép: cx, cy; a kártya belseje: w × h) */
function vzPar(m, a, b, cx, cy, w, h, dob) {
  if (m.fajta === "kapitany") dob = "kap";
  var als = cy + h / 2, f = [h * .38, h * (dob ? .25 : .38)], z = Math.min(h * .63 / 86, w / 2 / 46), bw = w / 2 - 3, fs = h * (dob ? .25 : .3);
  return [a, b].map(function (q, i) { var x = cx + (i ? 1 : -1) * bw / 2; return vzFok(i, x, als - f[i], bw, f[i], dob, fs) + vzElem(m, i, q, x, als - f[i] - 42 * z, z); }).join("");
}
/* a kép maga a szorzás: a kék szám a kék keretesek, a narancs a narancs keretesek száma. Az első két helynél csak a két tényező, a végén az egész */
function vzSzorzas(x, keskeny, S, bal) {   /* bal: laptopon eddig ér a fölső sor */
  var V = x.vez, t = x.m.t, kesz = V.fazis === "vege", l = kesz ? t.length - 1 : V.szint, T = kesz ? t.slice() : [vzResz(x) / t[l], t[l]], nev = kesz ? S.tag : [l > 2 ? "hármas" : l > 1 ? "pár" : S.tag[0], S.tag[l]];
  var w = keskeny ? 340 : Math.min(kesz ? 440 : 318, 862 - bal), x0 = keskeny ? 4 : 890 - w, c = w / (T.length + (kesz ? 1.3 : 0)), fs = Math.min(keskeny ? 30 : 56, c * .62), y = keskeny ? 112 : 84, s = "", veg = kesz ? (x.m.oszt > 1 ? " : 2" : "") + (x.m.plusz ? " + " + x.m.plusz : "") : "";
  if (veg) { c = w / (T.length + 1.3 + veg.length * .26); fs = Math.min(fs, c * .62); }
  T.forEach(function (q, i) {
    var cx = x0 + c * (i + .5), sz = VZ_SZIN[i];
    s += '<g fill="' + sz + '" font-family="Fredoka,sans-serif" font-weight="600" text-anchor="middle"><text x="' + pcF(cx) + '" y="' + y + '" font-size="' + pcF(fs) + '">' + q + '</text><text x="' + pcF(cx) + '" y="' + (y + (keskeny ? 17 : 28)) + '" font-size="' + (keskeny ? 14 : Math.min(21, c * .2)) + '">' + nev[i] + '</text></g>';
    if (i) s += vzSzoveg(x0 + c * i, y, "·", pcF(fs));
  });
  if (kesz) s += '<text x="' + pcF(x0 + c * (T.length - .5) + fs * (String(T[T.length - 1]).length * .3 + .24)) + '" y="' + y + '" font-family="Fredoka,sans-serif" font-weight="600" font-size="' + pcF(fs) + '" fill="#4a3a6e">' + veg.trim() + (veg ? " " : "") + "= " + x.m.e + '</text>';
  return '<g class="vz-uj">' + s + '</g>';
}
function vzElem(m, l, i, x, y, s) { return '<g transform="translate(' + pcF(x) + ' ' + pcF(y) + ') scale(' + pcF(s * 100) / 100 + ')">' + BT_RAJZ.elem(m.sz[l].m, m.sz[l].v ? m.sz[l].v[i] : i) + '</g>'; }
function vzSzoveg(x, y, t, fs) { return '<text x="' + pcF(x) + '" y="' + pcF(y) + '" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="' + fs + '" fill="#4a3a6e">' + t + '</text>'; }
function vzLukt(x, y, rx, ry) { return '<ellipse class="zt-lukt" cx="' + pcF(x) + '" cy="' + pcF(y) + '" rx="' + pcF(rx) + '" ry="' + ry + '" fill="#ffd95e"/>'; }
function vzTabla(x, keskeny) {
  if (x.m.eset) return esTabla(x, keskeny);
  var G = VZ_ELR[keskeny ? "keskeny" : "teljes"], V = x.vez, m = x.m, N = m.t[0], k = m.t.length, i, uj = {};
  var cl = function (q) { uj[q] = 1; return V.latott[q] ? "" : ' class="vz-uj"'; };   /* csak az úszik be, ami most került a képre */
  var s = '<rect x="2" y="2" width="' + (G.w - 4) + '" height="' + (G.h - 4) + '" rx="' + G.r + '" fill="#fdf8ff" stroke="#c9a24f" stroke-width="' + (keskeny ? 2 : 3) + '"/>';
  /* akik közül választani lehet */
  var szor = V.fazis === "muv" || V.fazis === "vege", l = szor && V.szint < 2 ? 0 : Math.min(V.szint, k - 1), db = m.sz[l].n, A = G.val, koz = Math.min(A[2], A[1] / db), bal = keskeny ? A[0] + (A[1] - koz * db) / 2 : A[0];
  var sokszog = m.sz[0].m === "pont", ta = A[3] + A[5], iker = /^(ugyan|kulon)$/.test(V.fazis) || !!V.vegso && V.fazis === "muv", csakElso = m.rend && szor && !l;
  var csucs = function (j) { var sz = (j / db - .25) * 2 * Math.PI; return [bal + koz * db / 2 + (keskeny ? 62 : 100) * Math.cos(sz), (keskeny ? 34 : 68) + (keskeny ? 23 : 44) * Math.sin(sz)]; };
  if (sokszog) {   /* a csúcsok a sokszögben állnak: látszik, ki kinek a szomszédja */
    s += '<path d="M' + mvSor(db).map(function (j) { return csucs(j).map(pcF).join(" "); }).join(" L") + 'Z" fill="#fffaf0" stroke="#8a7ab0" stroke-width="' + (keskeny ? 2 : 3.5) + '"/>';
    var at = V.all.length > 1 ? V.all : iker ? vzPeld(m) : null, honnan = V.most != null && V.fazis !== "muv" ? V.o[V.most] || [] : [];
    (at ? [at] : honnan.map(function (q) { return [V.most, q]; })).forEach(function (q) { s += '<path d="M' + csucs(q[0]).map(pcF).join(" ") + ' L' + csucs(q[1]).map(pcF).join(" ") + '" stroke="#e0417a" stroke-width="' + (keskeny ? 2.5 : 4.5) + '"/>'; });
  }
  for (i = 0; i < db; i++) {
    if (csakElso && m.elsok.indexOf(i) < 0) continue;   /* a kék tényező: csak akik az első helyre kerülhetnek */
    var vx = bal + koz * (i + .5), el = m.kies && V.all.indexOf(i) >= 0;
    if (sokszog) {
      var cs = csucs(i), cr = keskeny ? 9 : 16;
      s += '<g class="vz-v' + (V.kopp ? " vz-elo" : "") + '" data-i="' + i + '"><circle cx="' + pcF(cs[0]) + '" cy="' + pcF(cs[1]) + '" r="' + cr * 1.7 + '" fill="#fff" opacity="0"/>' + (V.kopp && !el ? vzLukt(cs[0], cs[1], cr * 1.5, cr * 1.5) : "") +
        (el ? '<circle cx="' + pcF(cs[0]) + '" cy="' + pcF(cs[1]) + '" r="' + cr * 1.35 + '" fill="none" stroke="#e0417a" stroke-width="3"/>' : "") + vzElem(m, 0, i, cs[0], cs[1], cr / 24) + '</g>';
      continue;
    }
    s += '<g class="vz-v' + (V.kopp ? " vz-elo" : "") + '" data-i="' + i + '"><rect x="' + pcF(vx - koz / 2) + '" y="6" width="' + pcF(koz) + '" height="' + (ta + 8) + '" fill="#fff" opacity="0"/>' +
      (V.kopp && !el ? vzLukt(vx, ta, koz * .38, keskeny ? 6 : 10) : "") +
      (el ? '<ellipse cx="' + pcF(vx) + '" cy="' + ta + '" rx="' + pcF(koz * .3) + '" ry="' + (keskeny ? 5 : 8) + '" fill="none" stroke="#b9a8d8" stroke-width="2.2" stroke-dasharray="6 6"/>' : vzElem(m, l, i, vx, A[3], A[4] * Math.min(1, koz / (keskeny ? 46 : 84)))) +
      (m.rend && V.fazis === "elso" && V.athuz && m.elsok.indexOf(i) < 0 ? '<path d="M' + pcF(vx - koz * .3) + ' ' + pcF(A[3] + koz * .36) + ' L' + pcF(vx + koz * .3) + ' ' + pcF(A[3] - koz * .36) + '" stroke="#d0566a" stroke-width="' + (keskeny ? 3.5 : 6) + '" stroke-linecap="round"/>' : "") + '</g>';
  }
  if (szor && !iker) { var sorSz = VZ_SZIN[l ? 1 : 0]; s += '<rect x="' + pcF(Math.max(6, bal - 3)) + '" y="6" width="' + pcF(Math.min(koz * db + (keskeny ? 6 : 18), G.w - 12)) + '" height="' + (ta + (keskeny ? 10 : 22)) + '" rx="' + (G.r - 2) + '" fill="none" stroke="' + sorSz + '" stroke-width="' + (keskeny ? 2.5 : 4) + '"/>'; }
  /* a helyek: futóknál dobogó */
  var H = G.hely, hk = Math.min(H[1], keskeny ? 340 / k : 330 / k), dob = m.minta.indexOf("futok") === 0, S = vzSzov(m);
  if (iker) s += vzIker(x, keskeny, bal + koz * db + 10);
  else if (szor) s += vzSzorzas(x, keskeny, S, bal + koz * db); else for (i = 0; i < k; i++) {
    var ken = V.fazis === "kenyes", gi = ken || V.fazis === "rak" || V.fazis === "egy" ? i : vzHova(m, i);   /* hányadik a gondolatban (kirakáskor a hely a sorrend) */
    var hx = keskeny ? 174 + hk * (i - (k - 1) / 2) : H[0] - hk * (k - i - .5), lej = dob ? [8, -5, -14][i] * (keskeny ? .5 : 1) : 0, fent = H[2] - lej - (keskeny ? 0 : 2), als = H[2] + H[5] + (keskeny ? 2 : 6) + (dob ? keskeny ? 7 : 9 : 0);
    if (ken) s += '<g class="vz-v vz-elo" data-i="' + (100 + i) + '">' + vzLukt(hx, (fent + als) / 2, hk * .52, keskeny ? 14 : 24) + '<rect x="' + pcF(hx - hk * .46) + '" y="' + pcF(fent - (keskeny ? 42 : 84)) + '" width="' + pcF(hk * .92) + '" height="' + pcF(als - fent + (keskeny ? 44 : 88)) + '" fill="#fff" opacity="0"/>';
    s += '<rect x="' + pcF(hx - hk * .46) + '" y="' + pcF(fent) + '" width="' + pcF(hk * .92) + '" height="' + pcF(als - fent) + '" rx="4" fill="' + (i || !dob ? VZ_FOK[1] : VZ_FOK[0]) + '" stroke="#8a5f3a" stroke-width="' + (keskeny ? 1.5 : 2) + '"/>' + vzSzoveg(hx, als - (keskeny ? 4 : 5), S.hely[i], keskeny ? 13 : S.hely[i].length > 3 ? 17 : 19) + (ken ? "</g>" : "");
    if (V.all[gi] != null) s += '<g pointer-events="none"' + cl("h" + i + "-" + V.all[gi]) + '>' + vzElem(m, gi, V.all[gi], hx, fent - H[3], H[4] * Math.min(1, hk / (keskeny ? 44 : 82))) + '</g>';
    else if (V.all.length === gi && V.kopp && !ken) s += vzLukt(hx, fent - 3, hk * .36, keskeny ? 5 : 8);
  }
  s += '<path d="M' + G.hez * 3 + ' ' + G.von + 'H' + (G.w - G.hez * 3) + '" stroke="#e0cfee" stroke-width="2"/>';
  /* minden elsőnek egy oszlop */
  if (V.osz) {
    var w = (G.w - G.hez * 6) / N, pl = vzPeld(m), sorok = vzMasodik(m, pl[0]).length, all = dob || m.minta.indexOf("sor") === 0, fy = G.von + G.fej[0] + G.hez - (all && keskeny ? 1 : 0), y0 = G.von + G.fej[2] + G.hez + (all ? keskeny ? 9 : 12 : 0), sh = Math.min(keskeny ? 44 : all ? 66 : 62, (G.al - y0 - 4) / sorok), pw = Math.min(w - G.hez * 4 + 2, G.szel), kocka = m.sz[0].m === "kocka";
    for (i = 0; i < N; i++) {
      var cx = G.hez * 3 + w * (i + .5), L = V.o[i] || [], E = m.elsok[i], kiem = V.kiem === "plusz", most = V.most === i;
      s += '<rect x="' + pcF(cx - w / 2 + G.hez) + '" y="' + (G.von + 5) + '" width="' + pcF(w - 2 * G.hez) + '" height="' + (G.al - G.von - 5) + '" rx="' + (G.r - 4) + '" fill="' + (most ? "#fff1c4" : "#f4ecfb") + '" stroke="' + (kiem && !i ? "#e0417a" : most ? "#e0a92e" : "#ddcdee") + '" stroke-width="' + (kiem && !i ? G.hez / 2 + 2.5 : 2.2) + '"/>' +
        (kiem ? '<ellipse cx="' + pcF(cx) + '" cy="' + fy + '" rx="' + pcF(Math.min(G.fej[0] * 1.25, w * .44)) + '" ry="' + pcF(G.fej[0] * .95) + '" fill="#ffe3ee" stroke="#e0417a" stroke-width="' + (G.hez / 2 + 2.5) + '"/>' : "") +
        '<g' + cl("f" + i) + '>' + (all ? vzFok(0, cx, fy + 42 * G.fej[1], keskeny ? 26 : 50, keskeny ? 12 : 19, dob, keskeny ? 10 : 15) : "") + vzElem(m, 0, E, cx, fy, G.fej[1]) + '</g>';
      if (szor && !kiem) s += l ? "" : '<rect x="' + pcF(cx - (keskeny ? 17 : 38)) + '" y="' + (G.von + 8) + '" width="' + (keskeny ? 34 : 76) + '" height="' + (y0 - G.von - 11) + '" rx="' + (keskeny ? 7 : 13) + '" fill="none" stroke="' + VZ_SZIN[0] + '" stroke-width="' + (keskeny ? 2 : 3.5) + '"/>';
      L.forEach(function (q, r) {   /* egy lehetőség (az első két hely) egy kis kártyán */
        var y = y0 + sh * (r + .5), z = kocka ? sh / 116 : Math.min(sh / 112, pw / 2 / (keskeny ? 80 : 58));
        var hv = vzHalv(x, E, q), kk = "q" + i + "-" + q; if (hv) uj[kk] = 1;
        s += '<g' + (!hv ? cl("p" + i + "-" + q) : V.latott[kk] ? ' opacity=".16"' : ' class="vz-halv"') + '><rect x="' + pcF(cx - pw / 2) + '" y="' + pcF(y - sh / 2 + 1.5) + '" width="' + pcF(pw) + '" height="' + pcF(sh - 3) + '" rx="' + (keskeny ? 5 : 9) + '" fill="#fffdf8" stroke="#c9b8e0" stroke-width="1.4"/>' +
          (m.rend || m.oszt && m.fajta !== "kapitany" ? vzKartya(m, E, q, cx, y, pw - 4, sh - 6) : kocka ? vzElem(m, 0, i, cx, y + 17 * z, z * .78) + vzElem(m, 1, q, cx, y - 23 * z, z * .78) : all || m.oszt ? vzPar(m, i, q, cx, y, Math.min(pw, keskeny ? 56 : 92), sh - 5, dob) : vzElem(m, 0, i, cx - Math.min(G.par, pw / 4), y, z * .82) + vzElem(m, 1, q, cx + Math.min(G.par, pw / 4), y, z * .82)) + '</g>';
        if (V.szint > 1 && !szor && !i && q === pl[1] || V.fazis === "ugyan" && m.fajta !== "csik" && (E === pl[0] && q === pl[1] || m.kies && E === pl[1] && q === pl[0])) s += '<rect class="zt-lukt" x="' + pcF(cx - pw / 2 - 2) + '" y="' + pcF(y - sh / 2) + '" width="' + pcF(pw + 4) + '" height="' + pcF(sh) + '" rx="' + (keskeny ? 6 : 11) + '" fill="none" stroke="#e0417a" stroke-width="' + (keskeny ? 3 : 4) + '"/>';
      });
      if (V.kod && !L.length) s += BT_RAJZ.suruKod(cx, (y0 + G.al) / 2, w * .95, (G.al - y0) * .95);
      if (szor && !iker && !vzHalv(x, 1, 0)) {   /* egy oszlop = a második tényező; a 3. helynél a kártyák együtt az elsők */
        var ks = VZ_SZIN[l ? 0 : 1], kr = keskeny ? 8 : 15, kx = cx + pw / 2 - (keskeny ? 1 : 3);
        s += '<rect x="' + pcF(cx - pw / 2 - 2) + '" y="' + pcF(y0) + '" width="' + pcF(pw + 4) + '" height="' + pcF(sh * sorok) + '" rx="' + (keskeny ? 6 : 11) + '" fill="none" stroke="' + ks + '" stroke-width="' + (keskeny ? 2 : 3.5) + '"/>';
        if (!l) s += '<circle cx="' + pcF(kx) + '" cy="' + pcF(y0 + 2) + '" r="' + kr + '" fill="#fffdf8" stroke="' + ks + '" stroke-width="' + (keskeny ? 1.6 : 2.5) + '"/><g fill="' + ks + '"><text x="' + pcF(kx) + '" y="' + pcF(y0 + 2 + kr * .46) + '" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="' + pcF(kr * 1.3) + '">' + sorok + '</text></g>';
      }
    }
  }
  V.uj = uj; return s;
}
/* hol mi van a végigvezetés képén; fent: a feladat szalagjának alja. Telefonon minden egymás alatt, a füzetlap legalul (a billentyűzet azt takarja) */
function vzHely(x, keskeny, fent) {
  var V = x.vez, sorok = function (w, fs) { var r = []; V.fuz.forEach(function (t) { r = r.concat(zfTor(t.replace(/: (\d+)$/, ":\u00a0$1").replace(/ · /g, "\u00a0·\u00a0").replace(/ = (\d+)$/, "\u00a0=\u00a0$1"), w, fs)); }); return r; }, be = vzSzam(x) ? 1 : vzMuv(x) ? 2 : 0, r, y;
  if (!keskeny) {
    r = { h: 500, tab: [10, 74, .69], fuz: [642, 74, 248, 317], fs: 16, sor: 23, uzen: [535, 420, 720, 18], gomb: [be === 1 ? 590 : be ? 700 : 535, 477, 152, 42] };
    r.be = be === 1 ? [460, 477, 84, 42] : be ? [460, 477, 300, 42] : null; r.fl = sorok(r.fuz[2] - 30, r.fs); return r;
  }
  r = { tab: [6, fent + 6, 1], fs: 14, sor: 18 }; y = fent + 6 + VZ_ELR.keskeny.h + 5;
  var uh = Math.max(3, zfTor(x.uzen || "", 314, 16).length) * 16 * 1.18 + 13;
  r.uzen = [180, y + uh / 2, 344, 16]; y += uh + 6;
  r.be = be === 1 ? [120, y + 22, 84, 44] : be ? [116, y + 22, 206, 44] : null; r.gomb = [be === 1 ? 240 : be ? 290 : 180, y + 22, 120, 44]; y += 52;
  r.fl = sorok(316, r.fs); r.fuz = [8, y, 344, r.fl.length ? r.fl.length * r.sor + 14 : 0]; r.h = Math.ceil(y + r.fuz[3] + 8); return r;
}
function vzRajz(x, keskeny, Q) {   /* Q = vzHely(…) */
  var F = Q.fuz, be = Q.be, s = '<g transform="translate(' + Q.tab[0] + ' ' + pcF(Q.tab[1]) + ') scale(' + Q.tab[2] + ')">' + vzTabla(x, keskeny) + '</g>';
  if (F[3]) {   /* a füzetlap: amit már kitalált */
    s += '<g pointer-events="none"><rect x="' + F[0] + '" y="' + pcF(F[1]) + '" width="' + F[2] + '" height="' + F[3] + '" rx="8" fill="#fffef9" stroke="#b9c9dc" stroke-width="1.6"/><path d="M' + (F[0] + 5) + ' ' + pcF(F[1] + 3) + 'V' + pcF(F[1] + F[3] - 3) + '" stroke="#e58fa0" stroke-width="3"/>';
    for (var y = F[1] + 8 + Q.sor; y < F[1] + F[3] - 3; y += Q.sor) s += '<path d="M' + (F[0] + 9) + ' ' + pcF(y) + 'H' + (F[0] + F[2] - 4) + '" stroke="#cfe0f3" stroke-width="1"/>';
    Q.fl.forEach(function (t, i) { s += '<text x="' + (F[0] + 15) + '" y="' + pcF(F[1] + 3 + Q.sor * (i + 1)) + '" font-family="Fredoka,sans-serif" font-size="' + Q.fs + '" fill="#2f4f8a">' + t + '</text>'; });
    s += '</g>';
  }
  if (be) {   /* a sárga mező: egy szám vagy az egész művelet */
    var t = vzMuv(x) ? x.a.join(" ") + (x.e === null ? "" : " = " + x.e) : x.vez.be, ket = t.length > 26 ? zfKetSor(t.split(" ")) : null, hossz = ket ? Math.max(ket[0].length, ket[1].length) : t.length, fs = Math.min(ket ? 17 : 28, (be[2] - 14) / Math.max(1, hossz * (ket ? .5 : .56)));   /* a hosszú összeadás két sorban */
    s += '<g pointer-events="none"><g' + (x.raz ? ' class="zt-raz"' : "") + '><rect' + (t ? "" : ' class="zt-lukt"') + ' x="' + (be[0] - be[2] / 2) + '" y="' + pcF(be[1] - be[3] / 2) + '" width="' + be[2] + '" height="' + be[3] + '" rx="11" fill="#fff1b8" stroke="#e0a92e" stroke-width="3"/>' + (ket ? vzSzoveg(be[0], be[1] - 3, ket[0], pcF(fs)) + vzSzoveg(be[0], be[1] + 15, ket[1], pcF(fs)) : vzSzoveg(be[0], be[1] + fs * .35, t, pcF(fs))) + '</g></g>';
  }
  return s;
}
