/* ============ 0) 🐞 HIBAJELZŐ — az elnyelt hibák a pultra ============
   Terv: terv/kod-rendrakas-2-elnyelt-hibak-tervlap.html (✅ 2026-12-20, mindkét döntés A). A gyerek ebből semmit nem lát.
   Ahol a játék hiba után továbbmegy, ott a catch-ben ez áll:  elnyelt("terület:mi", e, { piros: 1, tar: 1 })
     • terület = a pult HIBA_TERULET táblájának egy sora (admin/index.html; a verzió-őr ellenőrzi, hogy megvan-e)
     • piros: a mentés vagy a belépés érintett · tar: a gép tárhelye nem fogadta → a gép sorába sem férne, a felhőt várja meg
   Üres catch csak indokkal maradhat: catch (e) { /* csendes: miért *\/ }
   Ugyanaz a hiba egy játék alatt az 1., 10., 100., 1000. előfordulásnál megy fel, a közben gyűlt darabszámmal. */
var HIBAJEL = { max: 20, l: {}, fajta: 0, var: [], kuld: false,
  v: (function () { var s = document.currentScript, m = s && /[?&]v=([^&]+)/.exec(s.src || ""); return m ? m[1] : ""; })() };

function elnyelt(hol, e, opc) {
  opc = opc || {};
  hibaJel({ hol: hol, szint: opc.piros ? "piros" : "sarga", elnyelt: 1 }, e, !!opc.tar);
}
/* felhő-művelet hibája: ha csak a net hiányzik, az nem hiba (a Firestore később magától elküldi) */
function elnyeltFelho(hol, e, opc) {
  var c = String(e && e.code || ""), m = String(e && e.message || e || "");
  if (navigator.onLine === false || /unavailable|network|offline|cancelled/i.test(c) || /client is offline|failed to fetch/i.test(m)) return;
  elnyelt(hol, e, opc);
}
function hibaJel(d, e, tar) {
  try {
    var nev = e && e.name && e.name !== "Error" ? e.name + ": " : "", uz = String(e && (e.message || e.code) || e || "?");
    d.msg = (uz.indexOf(nev) === 0 ? uz : nev + uz).slice(0, 300);
    var k = d.hol + "|" + d.msg, r = HIBAJEL.l[k];
    if (!r) {
      if (HIBAJEL.fajta >= HIBAJEL.max) return;   /* egy játék alatt legfeljebb ennyi különböző hiba */
      HIBAJEL.fajta++;
      r = HIBAJEL.l[k] = { n: 0, ment: 0 };
      if (d.elnyelt) console.warn("[elnyelt:" + d.szint + "] " + d.hol + " · " + d.msg);   /* ezt olvassa a gépi próba is */
    }
    r.n++;
    if (!/^10*$/.test(String(r.n))) return;
    d.db = r.n - r.ment; r.ment = r.n;
    d.v = HIBAJEL.v;
    var kep = document.querySelector(".kepernyo.aktiv"); if (kep) d.kep = kep.id.replace("kepernyo-", "");
    if (d.kep === "jatek" && typeof J !== "undefined" && J && J.palya) d.hp = String(J.palya.id);   /* nem palyaId: a naplók a pálya-eseményeket arról ismerik fel */
    if (e && e.stack) d.verem = String(e.stack).split("\n").slice(0, 5).join(" ⏎ ").slice(0, 500);
    HIBAJEL.var.push({ g: hibaGazda(), t: Date.now(), tar: !!tar, d: d });
    hibaKuld();
  } catch (x) { /* csendes: a hibajelző hibája nem akaszthatja meg a játékot */ }
}
function hibaGazda() { return typeof FELHO === "undefined" ? null : FELHO.aktiv ? FELHO.uid : FELHO.offline ? FELHO.offline.uid : felhoGazda(); }
/* ami már elküldhető, elmegy: belépve a felhőbe, net nélkül a gép sorába; a többi a memóriában vár a belépésre
   (hívja: hibaJel, main.js induláskor, db.js az első felhő-állapot után) */
function hibaKuld() {
  if (HIBAJEL.kuld || typeof FELHO === "undefined" || !mentes) return;   /* betöltés közben még nincs kinek */
  HIBAJEL.kuld = true;
  var l = HIBAJEL.var; HIBAJEL.var = [];   /* (küldés közben is jöhet új) */
  try {
    l = l.filter(function (x) {
      if (FELHO.aktiv && FELHO.db && (!x.g || x.g === FELHO.uid)) { x.d.ido = x.t; esemeny("error", x.d); return false; }
      if (x.tar || !FELHO.be || !x.g) return true;
      esemenySorba("error", x.d, x.g, x.t);   /* (közös gépen az előző gyerek hibája az ő sorába) */
      return false;
    });
  } finally { HIBAJEL.var = l.concat(HIBAJEL.var).slice(-HIBAJEL.max); HIBAJEL.kuld = false; }
}
/* amit semmi nem nyelt el: a játék ott valószínűleg megakadt → piros */
window.addEventListener("error", function (e) {
  if (!e.message || /^Script error|ResizeObserver/.test(e.message) || /^[a-z]+-extension:/.test(e.filename || "")) return;   /* letöltés, böngésző-bővítmény: nem a játék hibája */
  hibaJel({ hol: "program:hiba", szint: "piros", fajl: String(e.filename || "").split("/").pop().split("?")[0], sor: e.lineno || 0 }, e.error || e.message);
});
/* háttérben futó művelet el nem kapott hibája ("stop" = átugrott mozgókép, AbortError = félbehagyott hang) */
window.addEventListener("unhandledrejection", function (e) {
  var r = e.reason;
  if (r === "stop" || (r && r.name === "AbortError")) return;
  if (r && r.code) elnyeltFelho("program:hatter", r); else elnyelt("program:hatter", r);
});
