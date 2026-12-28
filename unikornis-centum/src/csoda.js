/* ============ 3b10) 🏛️ KÖZÖS CSODA — a csapat közös téglái (Paripantisz, 2. kódkör, 2026-12-26) ============
   Terv: terv/paripantisz-tervlap.html („Közös tér: senki ne maradjon ki”). A kép: paripantisz-ter.js · melyik csoda hol tart: tegla.js csodaAll.
   KÖZÖS SZÁMLÁLÓ: mindenki csak a SAJÁT számát írja, a közös szám ezek összege. Így nincs mit összeütköztetni, és ismételt küldés sem ad kétszer:
     groups/{gid}/epitok/{uid}_{leny} = { uid, leny, db: ennyi téglát tett be eddig ez az unikornis (csak nő), nev, cs: [csoda-id], alak, kin, olt, t }
   CSAPAT = a gyerek pult-csoportja (több csoportnál a legnagyobb); aki nincs csoportban, a „mindenki” (groups/_alap) közös csapatában épít.
   NÉV: csak az unikornis neve megy fel, a gyerek valódi neve soha (csodaNev). A darabszámot a játék sehol nem mutatja meg másnak.
   NET NÉLKÜL: a tégla azonnal a helyére kerül (P().teglaKozos), a csapathoz akkor jut el, ha újra van net (csodaKozol). Amíg a felhőben a
     szabály nincs kitéve (firestore.rules), vagy nincs belépve, ugyanígy a saját tégláival játszik; amint lehet, minden felmegy.
   A csapat utoljára látott állása gyerekenként a gépen marad (uc_csoda_<uid>): net nélkül sem megy vissza a kép. */
var CSODA_KULCS = "uc_csoda_";
var CSODA = {
  uid: null,       /* kinek az állása van a memóriában */
  gid: null,       /* a csapat (csoport) azonosítója */
  epitok: {},      /* uid_leny → { uid, leny, db, nev, cs, alak, kin, olt } */
  leir: null,      /* az élő figyelés leiratkozója */
  szerver: false,  /* a legutóbbi állás a szerverről jött-e (közzétenni csak ekkor szabad) */
  tilt: false      /* a felhő elutasította az írást → a következő belépésig nem próbálja újra */
};
function csodaUid() { return PP_PROBA ? "proba" : FELHO.uid || (FELHO.offline && FELHO.offline.uid) || felhoGazda() || null; }
function csodaId(k) { return (csodaUid() || "helyi") + "_" + k; }

/* ── a gépen megőrzött állás ── */
function csodaTar() {
  var uid = csodaUid();
  if (CSODA.uid === uid) return CSODA;
  csodaLe();
  CSODA.uid = uid; CSODA.gid = null; CSODA.epitok = PP_PROBA ? csodaProbaCsapat() : {};
  if (PP_PROBA || !uid) return CSODA;
  try {
    var c = JSON.parse(localStorage.getItem(CSODA_KULCS + uid) || "null");
    if (c && c.gid) { CSODA.gid = c.gid; CSODA.epitok = csodaMind(c.e); }
  } catch (e) { elnyelt("paripantisz:gyorsitotar", e); }
  return CSODA;
}
function csodaElrak() {
  if (PP_PROBA || !CSODA.uid) return;
  try { localStorage.setItem(CSODA_KULCS + CSODA.uid, JSON.stringify({ gid: CSODA.gid, e: CSODA.epitok })); } catch (e) { elnyelt("paripantisz:gyorsitotar", e, { tar: 1 }); }
}

/* ── ami másik géptől jön, csak ellenőrizve kerül a képre ── */
function csodaEgyszeru(x, m) {   /* csak szám, igaz/hamis és rövid azonosító maradhat benne */
  if (typeof x === "number") return isFinite(x) ? x : null;
  if (typeof x === "boolean") return x;
  if (typeof x === "string") return /^[#\w-]{0,24}$/.test(x) ? x : null;
  if (!x || typeof x !== "object" || m > 2) return null;
  if (Array.isArray(x)) return x.slice(0, 8).map(function (y) { return Array.isArray(y) ? null : csodaEgyszeru(y, m + 1); });
  var r = {};
  Object.keys(x).slice(0, 16).forEach(function (k) { if (/^\w{1,16}$/.test(k)) { var y = csodaEgyszeru(x[k], m + 1); if (y !== null) r[k] = y; } });
  return r;
}
function csodaTiszta(d) {
  if (!d || typeof d !== "object" || !LENYEK[d.leny] || typeof d.uid !== "string" || !(d.db >= 0 && d.db <= 100000)) return null;
  return { uid: d.uid, leny: d.leny, db: Math.floor(d.db), nev: String(d.nev || LENYEK[d.leny].nev).slice(0, 24),
    cs: (Array.isArray(d.cs) ? d.cs : []).filter(function (c) { return typeof c === "string"; }).slice(0, 12),
    alak: d.alak === "fantasy" ? "fantasy" : "regi", kin: csodaEgyszeru(d.kin || {}, 0) || {}, olt: csodaEgyszeru(d.olt || {}, 0) || {} };
}
function csodaMind(e) {
  var r = {};
  Object.keys(e || {}).forEach(function (id) { var t = csodaTiszta(e[id]); if (t && id === t.uid + "_" + t.leny) r[id] = t; });
  return r;
}

/* ── a saját unikornis, ahogy a többiek látják ── */
function csodaSima(s) { return String(s).toLowerCase().normalize("NFD").replace(/[^a-z0-9 ]/g, ""); }
function csodaNev(p, k) {   /* az unikornis neve; ha a gyerek a saját nevét adta neki (a belépőkódja eleje), akkor a fajta neve */
  var n = uniNev(p, k);   /* becenev.js */
  var gy = csodaSima(String(FELHO.kod || (FELHO.offline && FELHO.offline.kod) || "").split("-")[0]);
  if (gy.length > 1 && csodaSima(n.replace(/-/g, " ")).split(" ").some(function (s) { return s.indexOf(gy) === 0; })) return LENYEK[k].nev;
  return n;
}
function csodaSajatAdat(p, k) {
  var f = ufAlak(p) === "fantasy", o = (f ? ufOltNorm(p) : p.oltozet) || {}, olt = {};
  (f ? UF_HELYEK : ["hat", "farok", "oldal", "lab", "nyak", "fej"]).forEach(function (h) { if (typeof o[h] === "string") olt[h] = o[h]; });
  return csodaTiszta({ uid: csodaUid() || "helyi", leny: k, db: p.teglaKozos || 0, nev: csodaNev(p, k), cs: Object.keys(p.paripantisz.cs).sort(),
    alak: f ? "fantasy" : "regi", kin: (f ? p.fKinezet : p.kinezet) || {}, olt: olt });
}
function csodaSajatP(k) { return PP_PROBA ? (k === mentes.leny ? PP_PROBA : null) : mentes.profilok[k]; }

/* ── a közös szám és a résztvevők ── */
function csodaOssz() {
  var e = csodaTar().epitok, s = 0;
  Object.keys(e).forEach(function (id) { s += e[id].db; });
  LENY_SORREND.forEach(function (k) { var p = csodaSajatP(k), x = e[csodaId(k)]; if (p) s += Math.max(0, (+p.teglaKozos || 0) - (x ? x.db : 0)); });   /* ami még nem jutott el a csapathoz */
  return s;
}
/* akik építenek: a többiek és a gyerek saját unikornisai (a maiak a mostani kinézetükkel), véletlen sorrendben — sosem összeg szerint */
function csodaReszt() {
  var e = csodaTar().epitok, ki = [], sajat = {};
  LENY_SORREND.forEach(function (k) {
    var p = csodaSajatP(k), id = csodaId(k); if (!p) return;
    sajat[id] = 1;
    if (p.teglaKozos > 0) { var d = csodaSajatAdat(PP_PROBA ? Object.assign({}, P(), { teglaKozos: p.teglaKozos, paripantisz: p.paripantisz }) : p, k); d.sajat = true; ki.push(d); }
  });
  Object.keys(e).forEach(function (id) { if (!sajat[id] && e[id].db > 0) ki.push(e[id]); });
  return keverTomb(ki);
}
function csodaUniSVG(id, d, s) {
  var c = LENYEK[d.leny];
  try { return d.alak === "fantasy" ? ufUnikornisSVG(id, c.rajz, s, d.kin, d.olt) : unikornisSVG(id, c, s, d.olt, d.kin, "regi"); }
  catch (e) { elnyelt("rajz:csapat", e); return unikornisSVG(id, c, s, null, null, "regi"); }
}
/* nőtt-e a gyerek legutóbbi látogatása óta (térkép-fény, odú-makett, „mi épült azóta”) */
function csodaNott() { var l = ppTar().paripantisz.latta; return csodaOssz() > (typeof l === "number" ? l : 0); }
function csodaLattam(ossz) {
  var t = ppTar().paripantisz;
  if (t.latta === ossz) return;
  t.latta = ossz; if (!PP_PROBA) ment();
}
/* 🩹 a 2026-12-27 előtti gyors bezárás elvihette a betett tégla mentését, miközben a csapathoz már eljutott: a gyerek a zsebében újra látta,
   de hiába tette be, a közös szám nem nőtt. A saját szám utoléri, amit a csapat már tud róla; a zsebében lévő tégla megmarad, és számít. */
function csodaUtoler(p, k) {
  var x = PP_PROBA ? null : csodaTar().epitok[csodaId(k || mentes.leny)], d = x ? x.db - (+p.teglaKozos || 0) : 0;
  if (d > 0) { p.teglaKozos += d; p.teglaOssz += d; }
}
/* 🩹 a 2026-12-28 előtti hiba (sync.js felhoKuld: egy régen nem használt gép nullára írta a téglákat) pótlása: unikornisonként egyszer, a napi
   naplóból (tegla.js teglaNaplobol). Csak akkor fut, ha a szerver a mentést is, a csapat állását is megerősítette, különben a közös téglát
   kétszer számolná. Kivehető 2027. március után: addigra a napló is túllép ezeken a napokon (MEGF.napok). */
function teglaPotol() {
  if (PP_PROBA || !FELHO.kesz || !FELHO.szerver || !CSODA.szerver || CSODA.uid !== FELHO.uid) return;
  var irni = false, kapott = false;
  LENY_SORREND.forEach(function (k) {
    var p = mentes.profilok[k]; if (!p || p.paripantisz.potolt) return;
    csodaUtoler(p, k);
    var n = teglaNaplobol(p, teglaHatar());
    if (n > p.teglaOssz) { p.teglaOssz = n; kapott = true; }
    p.paripantisz.potolt = 1; irni = true;
  });
  if (irni) ment();
  if (kapott) felhoKepernyoFrissit();
}
/* egy tégla a közös csodába: előbb a mentés, aztán a csapat; igaz, ha sikerült */
function csodaBetesz() {
  var p = ppTar();
  csodaUtoler(p);
  if (!teglaKozosbe(p, csodaOssz())) return false;
  p.paripantisz.latta = csodaOssz();
  if (!PP_PROBA) { ment(); csodaKozol(); }
  return true;
}

/* ── felhő: figyelés, közzététel ── */
/* config.js hívja, ha megjött, melyik csoportoknak tagja: [{ id, db: tagok száma }] */
function csodaCsapat(lista) {
  var l = lista.slice().sort(function (a, b) { return b.db - a.db || (a.id < b.id ? -1 : 1); });
  csodaFigyel(l.length ? l[0].id : ALAP_DOK);
}
function csodaFigyel(gid) {
  if (PP_PROBA || !FELHO.db || !FELHO.uid) return;
  csodaTar();
  if (CSODA.leir && CSODA.gid === gid) return;
  csodaLe();
  if (CSODA.gid !== gid) { CSODA.gid = gid; CSODA.epitok = {}; csodaElrak(); }
  CSODA.tilt = false;
  var uid = CSODA.uid;
  CSODA.leir = FELHO.db.collection("groups").doc(gid).collection("epitok").onSnapshot({ includeMetadataChanges: true }, function (snap) {
    if (CSODA.gid !== gid || CSODA.uid !== uid) return;
    var elott = felhoKanon(CSODA.epitok), jott = {};
    snap.forEach(function (d) { jott[d.id] = d.data(); });
    jott = csodaMind(jott);
    CSODA.szerver = !snap.metadata.fromCache;
    CSODA.epitok = CSODA.szerver ? jott : Object.assign({}, CSODA.epitok, jott);   /* net nélkül a hiányos tárból sem fogy el semmi */
    if (CSODA.szerver) { teglaPotol(); csodaKozol(); }
    if (felhoKanon(CSODA.epitok) !== elott) { csodaElrak(); ppCsodaValtozott(); }
  }, function (e) { CSODA.leir = null; CSODA.szerver = false; elnyeltFelho("paripantisz:csapat", e); });
}
function csodaLe() {
  if (CSODA.leir) { try { CSODA.leir(); } catch (e) { /* csendes: már leiratkozott */ } }
  CSODA.leir = null; CSODA.szerver = false;
}
/* a közös térre lépve: ha a figyelés közben leállt (pl. még nem volt kitéve a szabály), újra próbálja */
function csodaEbred() {
  if (PP_PROBA || !FELHO.aktiv) return;
  CSODA.tilt = false;
  if (!CSODA.leir) csodaFigyel(csodaTar().gid || ALAP_DOK); else csodaKozol();
}
/* a saját számok a csapathoz: csak friss szerver-állás mellett, és a szám sosem csökken */
function csodaKozol() {
  if (PP_PROBA || !FELHO.aktiv || !FELHO.kesz || !CSODA.leir || !CSODA.szerver || CSODA.tilt || CSODA.uid !== FELHO.uid) return;
  LENY_SORREND.forEach(function (k) {
    var p = mentes.profilok[k]; if (!p || !(p.teglaKozos > 0)) return;
    var id = csodaId(k), volt = CSODA.epitok[id], uj = csodaSajatAdat(p, k);
    if (volt) uj.db = Math.max(uj.db, volt.db);
    if (volt && felhoEgyenlo(volt, uj)) return;
    CSODA.epitok[id] = uj;
    FELHO.db.collection("groups").doc(CSODA.gid).collection("epitok").doc(id)
      .set(Object.assign({ t: firebase.firestore.FieldValue.serverTimestamp() }, felhoMasol(uj)))
      .catch(function (e) { CSODA.tilt = true; elnyeltFelho("paripantisz:csapat", e); });
  });
  csodaElrak();
}

/* ── ?paripantiszproba: kitalált csapat a memóriában (UC.csodaProba(n): n tégla a többiektől) ── */
function csodaProbaCsapat() {
  return csodaMind({
    p1_ragyogas: { uid: "p1", leny: "ragyogas", db: 11, nev: "Holdfény", cs: ["torony"] },
    p2_tuz: { uid: "p2", leny: "tuz", db: 9, nev: "Szikra", cs: ["torony"], olt: {} },
    p3_ejfeny: { uid: "p3", leny: "ejfeny", db: 6, nev: "Bogáncs", cs: ["torony"], alak: "fantasy" }
  });
}
function csodaProba(n) { var e = csodaTar().epitok; if (PP_PROBA && e.p1_ragyogas) { e.p1_ragyogas.db += n; ppCsodaValtozott(); } return csodaOssz(); }
