/* ============ 3c6) 🧱 TÉGLA — a Paripantisz egyetlen építőanyaga: egy végigvitt pálya = egy tégla ============
   Terv: terv/paripantisz-tervlap.html (3. változat, 2026-12-26). A szabály:
     • bármelyik végigvitt pálya egy tégla, nehézségtől függetlenül (palyaVege, a Fejtörő-hegyen ftVege → teglaPalyaVege);
     • naponta akárhány szerezhető, de EGY pálya naponta legfeljebb „napi”-szor ad téglát (alap: 2, a pulton állítható);
     • a félbehagyott pálya nem ad téglát (kiskapu); a producer próba-gombja (MRZS, atugras.js) igen, mert jó megoldásnak számít;
     • amit a gyerek nem tett be, megvár.
   MENTÉS (unikornisonként):
     P().teglaOssz = hány téglát szerzett eddig (csak nő; a felhőbe különbségként megy: FELHO_SZAMLALOK, így két gép téglái összeadódnak)
     P().paripantisz = { ep: { épület-id: betett téglák 0–8 }, nap: { "2026-12-26": { pályaId: ma adott téglák } } }
     P().teglaKozos = hány téglát tett eddig a közös csodákba (csak nő; ez is számláló a felhőben)
     P().paripantisz.cs = { csoda-id: 1 } (melyikbe tett) · .latta = hány közös tégla volt a legutóbbi látogatásakor
     A zsebben lévő tégla SZÁMOLT adat: teglaOssz − a betettek összege (teglaVan). Így ugyanaz a szám nincs két helyen.
   KÖZÖS CSODÁK: CSODAK sorban épülnek; a csapat összes téglájából (csoda.js: csodaOssz) számolt, hogy melyik hol tart (csodaAll).
   PULT: groups/_alap.tegla, groups/{gid}.tegla, producerConfig/{uid}.tegla = { napi: N } (0 = korlátlan); alap < csoport < egyéni,
     több csoportnál az engedékenyebb nyer. A pult (admin/index.html) ugyanezt a fájlt tölti be: itt csak függvény-definíció
     lehet, felső szinten semmi nem futhat, ami a játék globálisaira épül. */
var TEGLA_NAPI_ALAP = 2;
var TEGLA_EPULET = 8;   /* a szabad részen egy épület 8 tégla = 8 épülési lépés */
/* 🗼 az unikornisok hét csodája, sorban (tervlap „Hét csoda”); egy csoda 7 lépés × 15 tégla. Új csoda = egy sor ide + a rajza
   (paripantisz-rajz.js CSODA_RAJZ). A név titok, amíg nincs kész. */
var CSODA_SOR = 15;     /* ennyi téglahely látszik a rakparton; ha betelik, a csoda egy lépést nő */
var CSODAK = [
  { id: "torony", ar: 105, nev: "Csillagfény-torony", kesz: "A fénye körbejár a lagúnán." }
];
/* a csapat összes téglájából: { i, cs, db: ebben a csodában lévő téglák, lepes: 0–7, sor: 0–14 a következő lépésig, kesz, mind } —
   az éppen épülő csoda; ha már nincs következő, az utolsó, készen (mind: true, több tégla nem tehető be). */
function csodaAll(ossz) {
  var m = Math.max(0, Math.floor(+ossz || 0)), i = 0;
  while (i < CSODAK.length - 1 && m >= CSODAK[i].ar) { m -= CSODAK[i].ar; i++; }
  var c = CSODAK[i], db = Math.min(m, c.ar), kesz = db >= c.ar;
  return { i: i, cs: c, db: db, lepes: Math.floor(db / CSODA_SOR), sor: kesz ? CSODA_SOR : db % CSODA_SOR, kesz: kesz, mind: kesz && i === CSODAK.length - 1 };
}

function teglaNapiJo(n) { return typeof n === "number" && n >= 0 && n <= 99 && Math.floor(n) === n; }
function teglaBeallOsszevon(egyeni, csoportok, alap) {
  if (egyeni && teglaNapiJo(egyeni.napi)) return { napi: egyeni.napi };
  var ki = null;
  (csoportok || []).forEach(function (c) {
    if (!c || !teglaNapiJo(c.napi)) return;
    ki = ki === null ? c.napi : (ki === 0 || c.napi === 0 ? 0 : Math.max(ki, c.napi));
  });
  if (ki === null && alap && teglaNapiJo(alap.napi)) ki = alap.napi;
  return ki === null ? {} : { napi: ki };
}
/* a beállításból a határ: hányszor ad egy pálya naponta téglát (Infinity = korlátlan) */
function teglaHatar(f) {
  f = f || (typeof FELULIR !== "undefined" && FELULIR.tegla) || {};
  var n = teglaNapiJo(f.napi) ? f.napi : TEGLA_NAPI_ALAP;
  return n === 0 ? Infinity : n;
}

/* ── a mentés-ág: profilNormal (mentes.js) hívja; a hibás értékeket rendbe teszi ── */
function teglaNormal(p) {
  ["teglaOssz", "teglaKozos"].forEach(function (k) { if (!(typeof p[k] === "number" && p[k] >= 0)) p[k] = 0; });
  var t = p.paripantisz;
  if (!t || typeof t !== "object" || Array.isArray(t)) t = p.paripantisz = {};
  ["ep", "nap", "cs"].forEach(function (k) { if (!t[k] || typeof t[k] !== "object" || Array.isArray(t[k])) t[k] = {}; });
  if ("latta" in t && !(typeof t.latta === "number" && t.latta >= 0)) delete t.latta;   /* a közös csoda utoljára látott állása (paripantisz-ter.js) */
  return p;
}
function teglaBetett(p) {
  var ep = (p.paripantisz || {}).ep || {};
  return Object.keys(ep).reduce(function (s, k) { return s + (+ep[k] || 0); }, 0) + (+p.teglaKozos || 0);
}
function teglaVan(p) { return Math.max(0, (p.teglaOssz || 0) - teglaBetett(p)); }
/* egy tégla az épületbe; igaz, ha sikerült. Mentés: a hívó dolga. */
function teglaBetesz(p, id) {
  var ep = p.paripantisz.ep, n = +ep[id] || 0;
  if (n >= TEGLA_EPULET || teglaVan(p) < 1) return false;
  ep[id] = n + 1;
  return true;
}
/* egy tégla a közös csodába (ossz: a csapat összes téglája most); igaz, ha sikerült. Mentés és felhő: a hívó dolga. */
function teglaKozosbe(p, ossz) {
  var a = csodaAll(ossz);
  if (a.mind || teglaVan(p) < 1) return false;
  p.teglaKozos++; p.paripantisz.cs[a.cs.id] = 1;
  return true;
}
/* egy végigvitt pálya: { uj: kapott-e, hatar } — nap: „2026-12-26” */
function teglaSzerez(p, palyaId, nap, hatar) {
  var N = p.paripantisz.nap;
  Object.keys(N).forEach(function (d) { if (d < nap) delete N[d]; });   /* csak a mai nap számít */
  var ma = N[nap] || (N[nap] = {}), n = +ma[palyaId] || 0;
  if (n >= hatar) return { uj: false, hatar: hatar };
  p.teglaOssz = Math.max(p.teglaOssz, teglaBetett(p));   /* ha két gépen net nélkül ugyanazt a téglát költötte el: az új tégla ne a hiányba tűnjön */
  ma[palyaId] = n + 1; p.teglaOssz++;
  return { uj: true, hatar: hatar };
}

/* ennyi téglának kell lennie a napi napló (megf-naplo.js: P().mf[nap].v[pálya].n) szerint, 2026-12-27-től. A 26-i nap kimarad: aznap este
   nyílt meg a város, és a napló nem tudja, mi volt előtte. A Mesterpróba („mester-…”) nem pálya, nem ad téglát. */
function teglaNaplobol(p, hatar) {
  var mf = p.mf || {}, s = 0;
  Object.keys(mf).forEach(function (nap) {
    var v = nap >= "2026-12-27" && mf[nap] && mf[nap].v || {};
    Object.keys(v).forEach(function (id) { if (id.indexOf("mester-") !== 0) s += Math.min(Math.max(0, +(v[id] || {}).n || 0), hatar); });
  });
  return s;
}

/* ── a játék hívja: pálya vége → tégla, és egy sor a közös hír-sorba (gondozas.js VISSZA_HIR) ── */
var _teglaHir = null;
function teglaPalyaVege(palyaId) {
  _teglaHir = null;
  if (!ppNyitva()) return;
  var p = ppTar(), r = teglaSzerez(p, palyaId, megfNapKulcs(), teglaHatar());
  var van = teglaVan(p);
  _teglaHir = r.uj ? { t: "🧱 Kaptál egy téglát!" + (van > 1 ? " Most " + van + " téglád van." : "") + " Építsünk Paripantiszon!", szin: "#8a4f9c", visz: "paripantisz" }
    : { t: "🧱 Ez a pálya ma már adott " + (r.hatar === 1 ? "" : r.hatar + " ") + "téglát. Egy másik pálya újat ad!", szin: "#7a6f93" };
}
function teglaHirek() { var h = _teglaHir; _teglaHir = null; return h ? [h] : []; }
