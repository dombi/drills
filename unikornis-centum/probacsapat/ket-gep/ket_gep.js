
var HIBAK = [];
var ORA = { most: 0, sor: [], n: 0, be: function (f, ms, g) { var e = { t: ORA.most + (ms || 0), n: ++ORA.n, f: f, w: g || null }; ORA.sor.push(e); return e.n; }, ki: function (n) { ORA.sor = ORA.sor.filter(function (e) { return e.n !== n; }); } };
async function mikro() { for (var i = 0; i < 12; i++) await null; }
async function var_(ms) { var cel = ORA.most + ms; await mikro(); for (;;) { var e = null; ORA.sor.forEach(function (x) { if (x.t <= cel && (!e || x.t < e.t || x.t === e.t && x.n < e.n)) e = x; }); if (!e) break; ORA.sor.splice(ORA.sor.indexOf(e), 1); ORA.most = Math.max(ORA.most, e.t); if (!e.w || !e.w.halott) e.f(); await mikro(); } ORA.most = cel; }
async function amig(f, ms, mi) { for (var t = 0; t < (ms || 8000); t += 10) { var j = false; try { j = f(); } catch (e) {} if (j) return; await var_(10); } throw new Error("nem jött el: " + mi); }
var FF = (function () {
  var S = 1, szerver = {}, gepek = {}, KODOK = { "egyik-1111": "uEGYIK", "masik-1111": "uMASIK" };
  var KES = 280, TAR = 60;   /* hálózat (≈ 0,3 mp a játék órájával), a gép tárába írás ideje */
  function kl(x) { return x === undefined ? undefined : JSON.parse(JSON.stringify(x)); }
  function kan(x) { if (Array.isArray(x)) return "[" + x.map(kan).join() + "]"; if (x && typeof x === "object") return "{" + Object.keys(x).sort().map(function (k) { return k + ":" + kan(x[k]); }).join() + "}"; return JSON.stringify(x); }
  function gep(n) { return gepek[n] || (gepek[n] = { n: n, ls: {}, ss: {}, cache: {}, sor: [], fig: [], user: null, net: true, frame: null, win: null, au: [] }); }
  function tar(o) {
    var t = { getItem: function (k) { return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null; }, setItem: function (k, v) { o[k] = String(v); }, removeItem: function (k) { delete o[k]; }, key: function (i) { return Object.keys(o)[i] || null; }, clear: function () { Object.keys(o).forEach(function (k) { delete o[k]; }); } };
    Object.defineProperty(t, "length", { get: function () { return Object.keys(o).length; } }); return t;
  }
  function fv(x) { return x && typeof x === "object" && x.__fv; }
  function masol(x) { if (fv(x)) return x; if (Array.isArray(x)) return kl(x); if (x && typeof x === "object") { var r = {}; for (var k in x) if (x[k] !== undefined) r[k] = masol(x[k]); return r; } return x; }
  /* set + merge: az üres térkép is levél (a Firestore-ban is: a mező üresre íródik) */
  function ir(cel, d) {
    Object.keys(d).forEach(function (k) {
      var v = d[k];
      if (fv(v)) { if (v.__fv === "del") delete cel[k]; else if (v.__fv === "inc") cel[k] = (typeof cel[k] === "number" ? cel[k] : 0) + v.n; else cel[k] = "TS"; return; }
      if (v && typeof v === "object" && !Array.isArray(v)) {
        if (!Object.keys(v).length) { cel[k] = {}; return; }
        if (!cel[k] || typeof cel[k] !== "object" || Array.isArray(cel[k])) cel[k] = {};
        ir(cel[k], v); return;
      }
      cel[k] = kl(v);
    });
  }
  function alkalmaz(doc, m) { var d = m.merge ? (doc ? kl(doc) : {}) : {}; ir(d, m.d); return d; }
  function lat(g, p) { var d = g.cache[p] ? kl(g.cache[p]) : undefined; g.sor.forEach(function (m) { if (m.p === p) d = alkalmaz(d, m); }); return d; }
  function benne(p, col) { return p.indexOf(col + "/") === 0 && p.slice(col.length + 1).indexOf("/") < 0; }
  function utak(g, f) {
    if (f.doc) return [f.p];
    var u = {}; Object.keys(g.cache).forEach(function (p) { if (benne(p, f.p)) u[p] = 1; }); g.sor.forEach(function (m) { if (benne(m.p, f.p)) u[m.p] = 1; });
    return Object.keys(u).filter(function (p) { return !f.szur || f.szur(lat(g, p) || {}); }).sort();
  }
  function kuld(g, f, kell) {
    if (f.le || f.win !== g.win) return;
    var most = {}, fc = !f.szink, valt = [];
    utak(g, f).forEach(function (p) { var d = lat(g, p); if (d) most[p] = d; });
    Object.keys(most).forEach(function (p) { if (!f.elozo || !f.elozo[p]) valt.push({ type: "added", p: p }); else if (kan(f.elozo[p]) !== kan(most[p])) valt.push({ type: "modified", p: p }); });
    var meta = f.meta && f.fc !== fc;
    if (!valt.length && !kell && !meta) return;
    f.elozo = most; f.fc = fc;
    function ds(p) { return { id: p.split("/").pop(), exists: !!most[p], data: function () { return kl(most[p]); }, metadata: { fromCache: fc } }; }
    if (f.doc) { f.cb(ds(f.p)); return; }
    var docs = Object.keys(most).map(ds);
    f.cb({ empty: !docs.length, docs: docs, size: docs.length, metadata: { fromCache: fc }, forEach: function (h) { docs.forEach(h); }, docChanges: function () { return valt.map(function (v) { return { type: v.type, doc: ds(v.p) }; }); } });
  }
  function mind(g) { g.fig.slice().forEach(function (f) { if (f.indult) kuld(g, f); }); }
  function lehuz(g, f) {   /* a szerver állása a gép tárába */
    if (f.doc) { if (szerver[f.p]) g.cache[f.p] = kl(szerver[f.p]); else delete g.cache[f.p]; }
    else { Object.keys(g.cache).forEach(function (p) { if (benne(p, f.p) && !szerver[p]) delete g.cache[p]; }); Object.keys(szerver).forEach(function (p) { if (benne(p, f.p) && (!f.szur || f.szur(szerver[p]))) g.cache[p] = kl(szerver[p]); }); }
  }
  function figyel(g, f) {
    f.win = g.win; g.fig.push(f);
    ORA.be(function () { if (f.le || f.win !== g.win) return; f.indult = true; var van = utak(g, f).some(function (p) { return lat(g, p); }); if (van || !g.net) kuld(g, f, true), f.volt = true; }, 40);
    if (g.net) szinkron(g, f);
    return function () { f.le = true; g.fig = g.fig.filter(function (x) { return x !== f; }); };
  }
  function szinkron(g, f) { ORA.be(function () { if (f.le || f.win !== g.win || !g.net) return; lehuz(g, f); f.szink = true; f.indult = true; kuld(g, f, !f.volt); f.volt = true; }, (FF.lassu && FF.lassu(g)) || KES); }
  function szetszor(p) {   /* a szerver változása a többi gépre */
    Object.keys(gepek).forEach(function (n) { var g = gepek[n]; if (!g.win || !g.net) return;
      ORA.be(function () { if (!g.win || !g.net) return; var v = false; g.fig.forEach(function (f) { if (f.szink && (f.doc ? f.p === p : benne(p, f.p)) && (!f.szur || f.szur(szerver[p]))) v = true; }); if (v) { g.cache[p] = kl(szerver[p]); mind(g); } }, KES); });
  }
  function urit(g) {
    if (g.megy || !g.net || !g.win || !g.sor.length || !g.user) return; g.megy = true; var w = g.win;
    ORA.be(function () {
      g.megy = false; if (g.win !== w || !g.net) { if (g.win) urit(g); return; }
      var m = g.sor.filter(function (x) { return x.uid === g.user.uid; })[0]; if (!m) return;
      szerver[m.p] = alkalmaz(szerver[m.p], m); FF.naplo.push([g.n, m.p, m.d]);
      g.sor.splice(g.sor.indexOf(m), 1); g.cache[m.p] = kl(szerver[m.p]); if (m.ok) m.ok(); mind(g); szetszor(m.p); urit(g);
    }, KES);
  }
  function irj(g, p, d, merge) {
    return new Promise(function (ok) {
      var m = { p: p, d: masol(d), merge: merge, uid: g.user && g.user.uid, ok: ok, tart: !!FF.azonnal }; g.sor.push(m);
      ORA.be(function () { m.tart = true; }, TAR);
      ORA.be(function () { mind(g); }, 0); urit(g);
    });
  }
  var ids = 0;
  function docRef(g, p) { return { path: p, id: p.split("/").pop(), collection: function (c) { return colRef(g, p + "/" + c); }, set: function (d, o) { return irj(g, p, d, !!(o && o.merge)); },
    get: function (o) { return new Promise(function (ok, nem) { ORA.be(function () { if (!g.net) { if (o && o.source === "server") { nem({ code: "unavailable" }); return; } } else if (szerver[p]) g.cache[p] = kl(szerver[p]); var d = lat(g, p); ok({ id: p.split("/").pop(), exists: !!d, data: function () { return d; } }); }, KES); }); },
    onSnapshot: function (a, b) { var o = typeof a === "object" ? a : {}; return figyel(g, { doc: true, p: p, meta: o.includeMetadataChanges, cb: typeof a === "function" ? a : b }); } }; }
  function colRef(g, p, szur) { return { doc: function (i) { return docRef(g, p + "/" + (i || "auto" + (++ids))); }, add: function (d) { return p === "events" ? Promise.resolve() : irj(g, p + "/auto" + (++ids), d, false); }, orderBy: function () { return this; }, limit: function () { return this; },
    where: function (m, op, v) { return colRef(g, p, function (d) { return op === "array-contains" ? (d[m] || []).indexOf(v) >= 0 : true; }); },
    get: function (o) { return new Promise(function (ok, nem) { ORA.be(function () { if (!g.net && o && o.source === "server") { nem({ code: "unavailable" }); return; } var f = { p: p, szur: szur }; if (g.net) lehuz(g, f); var ds = utak(g, f).map(function (x) { var d = lat(g, x); return { id: x.split("/").pop(), exists: true, data: function () { return d; } }; }); ok({ empty: !ds.length, docs: ds, size: ds.length, metadata: { fromCache: !g.net }, forEach: function (h) { ds.forEach(h); } }); }, KES); }); },
    onSnapshot: function (a, b) { var o = typeof a === "object" ? a : {}; return figyel(g, { p: p, szur: szur, meta: o.includeMetadataChanges, cb: typeof a === "function" ? a : b }); } }; }
  function firebase(g) {
    var db = { collection: function (c) { return colRef(g, c); }, enablePersistence: function () { return Promise.resolve(); },
      batch: function () { var l = []; return { set: function (r, d, o) { l.push([r, d, o]); }, commit: function () { return Promise.all(l.map(function (x) { return /^events/.test(x[0].path) ? 0 : x[0].set(x[1], x[2]); })); } }; },
      waitForPendingWrites: function () { return new Promise(function (ok) { (function v() { if (!g.sor.length) ok(); else ORA.be(v, 50); })(); }); } };
    var auth = { get currentUser() { return g.user; }, setPersistence: function (p) { g.munkamenet = p === "S"; return Promise.resolve(); },
      onAuthStateChanged: function (f) { g.au = [f]; ORA.be(function () { f(g.user); }, 3); },
      signInWithEmailAndPassword: function (e) { return new Promise(function (ok, nem) { ORA.be(function () { var k = e.split("@")[0]; if (!g.net) { nem({ code: "auth/network-request-failed" }); return; } if (!KODOK[k]) { nem({ code: "auth/x" }); return; } g.user = { uid: KODOK[k], email: e }; ok({ user: g.user }); g.au.forEach(function (f) { f(g.user); }); urit(g); }, KES); }); },
      signOut: function () { g.user = null; return Promise.resolve(); } };
    var a = function () { return auth; }; a.Auth = { Persistence: { SESSION: "S", LOCAL: "L" } };
    var f = function () { return db; }; f.FieldValue = { increment: function (n) { return { __fv: "inc", n: n }; }, delete: function () { return { __fv: "del" }; }, serverTimestamp: function () { return { __fv: "ts" }; } };
    return { apps: [1], initializeApp: function () {}, auth: a, firestore: f, database: function () { return { ref: function () { return { on: function () {}, off: function () {}, set: function () { return Promise.resolve(); }, remove: function () {}, onDisconnect: function () { return { remove: function () {} }; } }; } }; } };
  }
  var FF = { kod: '_tt_game_uj.js', S: S, KES: KES, szerver: szerver, gepek: gepek, gep: gep, tar: tar, firebase: firebase, naplo: [],
    indul: function (w) { var g = gep(new URLSearchParams(w.location.search).get("gep")); g.win = w; g.fig = []; g.megy = false; return g; },
    nullaz: function () { Object.keys(gepek).forEach(function (n) { delete gepek[n]; }); Object.keys(szerver).forEach(function (k) { delete szerver[k]; }); FF.naplo.length = 0; },
    urit: urit, szinkron: szinkron };
  return FF;
})();

var PO = { hiany: 0, potolt: 0 };
var KODNEV = "uj", GYARTO = {};
function indit(n) {   /* a játék elindul a gépen: a valódi forrás új példánya, a gép saját tárával */
  var g = FF.gep(n), w = { halott: false, esem: {}, addEventListener: function (t, f) { (w.esem[t] = w.esem[t] || []).push(f); } };
  g.ls.uc_felho = "1"; g.win = w; g.fig = []; g.megy = false; g.au = [];
  w.setTimeout = function (f, ms) { return ORA.be(f, ms, w); };
  w.firebase = FF.firebase(g);
  var dok = { addEventListener: w.addEventListener, visibilityState: "visible", querySelector: function () { return null; }, head: { appendChild: function () {} } };
  var hely = { search: "", href: "", reload: function () { w.halott = true; indit(n); } };
  var nav = { get onLine() { return g.net; }, userAgent: "" };
  var hiany = new Proxy({}, { has: function (t, k) { return typeof k === "string" && !(k in globalThis) && ["__k", "firebase", "HIBAK", "__hiany"].indexOf(k) < 0; }, get: function (t, k) { return k === Symbol.unscopables ? undefined : function () {}; } });
  var gy = GYARTO[KODNEV] || (GYARTO[KODNEV] = new Function("window", "localStorage", "sessionStorage", "document", "location", "navigator", "firebase", "setTimeout", "clearTimeout", "setInterval", "HIBAK", "__hiany", "with (__hiany) { return (function () {" + KOD[KODNEV] + "\n})(); }"));
  w.__EV = gy(w, FF.tar(g.ls), FF.tar(g.ss), dok, hely, nav, w.firebase, w.setTimeout, ORA.ki, function () { return 0; }, HIBAK, hiany);
  return g;
}
function ev(n, k) { return FF.gep(n).win.__EV(k); }
async function nyit(n, kod) { indit(n); await belep(n, kod); }
async function belep(n, kod) {
  var g = FF.gep(n); await var_(20);
  if (!g.user && kod) { if (g.net) { var h = ev(n, "kodBelep('" + kod + "')"), kesz = 0, hiba = null; h.then(function () { kesz = 1; }, function (e) { kesz = 1; hiba = e; }); await amig(function () { return kesz; }, 5000, "belépés"); if (hiba) throw hiba; } else ev(n, "felhoOfflineBelep(gepJatekos('" + kod + "'), '" + kod + "')"); }
  if (g.net) await amig(function () { return ev(n, "FELHO.kesz"); }, 8000, "FELHO.kesz");
}
function zar(n, bongeszo) { var g = FF.gep(n), w = g.win; if (!w) return; (w.esem.pagehide || []).forEach(function (f) { f(); }); w.halott = true; g.win = null; g.sor = g.sor.filter(function (m) { return m.tart; }); g.fig = []; g.megy = false; if (bongeszo) { Object.keys(g.ss).forEach(function (k) { delete g.ss[k]; }); if (g.munkamenet) g.user = null; } }
function net(n, van) { var g = FF.gep(n); g.net = van; if (van && g.win) { g.fig.forEach(function (f) { f.szink = false; FF.szinkron(g, f); }); FF.urit(g); (g.win.esem.online || []).forEach(function (f) { f(); }); } }
var _pid = 0;
function kap(n) { ev(n, "P().jatekMp += 60; teglaPalyaVege('proba-" + (++_pid) + "'); ment(); (function () { var v = megfAl(megfMa(), 'v'); v['proba-" + _pid + "'] = { n: 1 }; })()"); }
function felbe(n) { ev(n, "P().jatekMp += 20; P().csillampor += 1; ment();"); }
function epit(n) { return ev(n, "(function(){ var j = teglaBetesz(P(), 'kapu') || teglaBetesz(P(), 'istallo') || teglaBetesz(P(), 'korall'); if (j) ment(); return j; })()"); }
function van(n) { return ev(n, "teglaVan(P())"); }
function felho(leny) { var d = FF.szerver["users/uEGYIK/unicorns/" + (leny || "ragyogas")] || {}; return { ossz: d.teglaOssz, koz: d.teglaKozos, ep: d.paripantisz && d.paripantisz.ep }; }
async function csend(ms) { await var_(ms || 3200); }
async function kilep(n) { var g = FF.gep(n), w = g.win; ev(n, "felhoKilep()"); await amig(function () { return g.win !== w; }, 6000, "kilépés"); }
/* ── a tégla előtti (12-26 előtti) állapot egy gépen és a felhőben ── */
function regi(o) { ["teglaOssz", "teglaKozos", "paripantisz"].forEach(function (k) { delete o[k]; }); return o; }
function regiGep(n, csakGep) {
  var g = FF.gep(n);
  Object.keys(g.cache).forEach(function (p) { if (/unicorns/.test(p)) regi(g.cache[p]); });
  if (!csakGep) Object.keys(FF.szerver).forEach(function (p) { if (/unicorns/.test(p)) regi(FF.szerver[p]); });
  Object.keys(g.ls).forEach(function (k) {
    if (k === "unikornis_centum_v1") { var m = JSON.parse(g.ls[k]); Object.keys(m.profilok).forEach(function (l) { regi(m.profilok[l]); }); g.ls[k] = JSON.stringify(m); }
    if (/^uc_felho_alap_/.test(k)) { var a = JSON.parse(g.ls[k]); Object.keys(a).forEach(function (l) { regi(a[l]); }); g.ls[k] = JSON.stringify(a); }
  });
}
function kozos(n) { return ev(n, "csodaBetesz()"); }
/* véletlen próba: egy gyerek két gépen, közben néha a testvére is; a végén a felhő = amennyit szerzett */
function vel(mag) { var a = mag >>> 0; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
async function veletlenProba(mag, o) {
  o = o || {}; ORA.sor = []; FF.nullaz(); var r = vel(mag), L = [], sz = 0, bent = {}, kb = 0, gepek = o.egygep ? ["A"] : ["A", "B"];
  FF.szerver["groups/g1"] = { members: ["uEGYIK", "uMASIK"] };
  if (o.regi && !o.egygep) { await nyit("B", "EGYIK-1111"); await csend(); zar("B"); regiGep("B"); }
  else { await nyit("A", "EGYIK-1111"); await csend(); zar("A"); }
  for (var i = 0; i < (o.lepes || 14); i++) {
    var n = gepek[Math.floor(r() * gepek.length)], g = FF.gep(n), x = r();
    if (!g.win) { if (!g.user && !g.net) { net(n, true); L.push(n + " net be"); } await nyit(n, "EGYIK-1111"); L.push(n + " nyit" + (g.net ? "" : " (net nélkül)")); bent[n] = 1; await var_(r() < .4 ? 0 : 2400); continue; }
    if (x < .34) { kap(n); sz++; L.push(n + " tégla"); }
    else if (x < .48) { felbe(n); L.push(n + " félbe"); }
    else if (x < .56) { if (epit(n)) { kb++; L.push(n + " épít"); } }
    else if (x < .62) { if (kozos(n)) { kb++; L.push(n + " közös"); } }
    else if (x < .86) { zar(n, r() < .5); L.push(n + " bezár"); }
    else if (x < .92 && !o.nincsnet) { net(n, !g.net); L.push(n + (g.net ? " net be" : " net ki")); }
    else if (g.net) { await kilep(n); L.push(n + " kilép"); if (r() < .5) { await belep(n, "MASIK-1111"); await var_(800); await kilep(n); L.push(n + " testvér ki-be"); } zar(n, true); }
    var v = r(); await var_(v < .3 ? 0 : v < .6 ? 600 : 3000); if (o.nyom) L.push(allapot(gepek));
  }
  var elott = felho().ossz; if (o.vegul) { gepek.forEach(function (h) { zar(h); }); KODNEV = o.vegul; }
  for (var j = 0; j < 2; j++) for (var q = 0; q < gepek.length; q++) { var h = gepek[q]; if (!FF.gep(h).net) net(h, true); if (!FF.gep(h).win) await nyit(h, "EGYIK-1111"); await csend(4000); if (j < 1) { zar(h); } }
  await csend(5000);
  var f = felho(), zseb = gepek.map(function (h) { return van(h); });
  if (o.vegul && elott < sz) PO.hiany++; if (o.vegul && elott < sz && f.ossz === sz) PO.potolt++; return { mag: mag, szerzett: sz, felho: f.ossz, zseb: zseb, betett: kb, felhoBetett: (f.koz || 0) + Object.keys(f.ep || {}).reduce(function (s, k) { return s + f.ep[k]; }, 0), jo: f.ossz === sz, lepesek: L.join(" · ") };
}
var EREDM = [], FUT = false;
async function sorozat(tol, db, o) { FUT = true; for (var m = tol; m < tol + db && FUT; m++) { try { EREDM.push(await veletlenProba(m, o)); } catch (e) { EREDM.push({ mag: m, hiba: ((e && (e.message || e.code)) || String(e)) + ' ' + String(e && e.stack || '').slice(0, 260) }); } } FUT = false; }
function ossz() { return { db: EREDM.length, fut: FUT, jo: EREDM.filter(function (x) { return x.jo; }).length, hiba: EREDM.filter(function (x) { return x.hiba; }).slice(0, 5), kevesebb: EREDM.filter(function (x) { return x.felho < x.szerzett; }).slice(0, 4), tobb: EREDM.filter(function (x) { return x.felho > x.szerzett; }).slice(0, 3), kevDb: EREDM.filter(function (x) { return x.felho < x.szerzett; }).length, tobbDb: EREDM.filter(function (x) { return x.felho > x.szerzett; }).length }; }

async function kor(kod, o, tol, db) { KODNEV = kod; EREDM = []; HIBAK.length = 0; await sorozat(tol, db, o); var x = ossz(); x.jelzett = HIBAK.filter(function (h, i) { return HIBAK.indexOf(h) === i; }).slice(0, 5); return x; }

function allapot(gepek) { return "{t" + ORA.most + " felhő:" + felho().ossz + gepek.map(function (n) { var g = FF.gep(n); if (!g.win) return " " + n + ":zárva" + (g.sor.length ? "(sor " + g.sor.length + ")" : ""); return " " + n + ":" + ev(n, "P().teglaOssz + '/alap ' + ((FELHO.alap.ragyogas||{}).teglaOssz) + (FELHO.kesz ? '' : ' !kesz') + ' ' + (FELHO.kod||'-') + (felhoKuldetlen() ? ' küldetlen' : '')") + (g.sor.length ? "(sor " + g.sor.length + ")" : ""); }).join("") + "}"; }
async function nyomoz(kod, mag, o) { KODNEV = kod; EREDM = []; return (await veletlenProba(mag, Object.assign({ nyom: 1 }, o || {}))).lepesek; }

/* háttér-futás: a # utáni feladat, körönként db lépéssor (vagy amíg az idő tart); a végén visszaküldi az eredményt */
if (location.hash.length > 5) (async function () {
  var f = JSON.parse(decodeURIComponent(location.hash.slice(1))), t0 = Date.now(), ki = {};
  for (var i = 0; i < f.korok.length; i++) {
    var k = f.korok[i], vege = t0 + f.mp * 1000 * (i + 1) / f.korok.length; FF.azonnal = !!k.azonnal; PO.hiany = PO.potolt = 0; EREDM = []; HIBAK.length = 0;
    for (var m = k.tol; m < k.tol + k.db && Date.now() < vege; m++) { KODNEV = k.kod; await sorozat(m, 1, k.o || {}); }
    var x = ossz(), rov = function (y) { return [y.mag, y.szerzett, y.felho, y.lepesek]; };
    ki[k.nev] = { potlas: k.o && k.o.vegul ? PO.potolt + '/' + PO.hiany : undefined, db: x.db + "/" + k.db, jo: x.jo, kevesebb: x.kevDb, tobb: x.tobbDb, hiba: x.hiba.slice(0, 2), pelda: x.kevesebb.slice(0, 2).map(rov), peldaTobb: x.tobb.slice(0, 1).map(rov), jelzett: HIBAK.filter(function (h, i) { return HIBAK.indexOf(h) === i; }).slice(0, 3) };
  }
  fetch("/e", { method: "POST", body: JSON.stringify({ i: f.i, ki: ki }) });
})();
