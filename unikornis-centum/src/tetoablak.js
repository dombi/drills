/* ============ 6h2b) 🪟 TETŐABLAKOS HÁZAK — a jelenet-motoron futó „játszószobák” közös része (Kanyargó utca, 12-12) ============
   Rajzterv: Matekos\allomasok-kanyargo-utca-ket-haz-rajzterv.html (✅ mind A, 12-12). Két ház használja:
     🪟 Sokablakos ház (szamcsalad, csalad.js) → bent a Lámpásház · 🪜 Égig érő létra (rokon-letra, letra.js) → bent az üreges fa.
   A közös jel a csillagos kerek tetőablak: kint a tetőn (kepek/osszeado-utca/*-*.svg), bent a cél, a pálya végén ezt kell megkoppintani.
   MI KÖZÖS (ez a fájl):
     taTetoablak(cx, cy, r, nyitva, fenyes) — a jel rajza · taGyuru(cx, cy, r) — a „koppints ide” karika
     taLakas(pid) → { lakott } — teljes végigjátszások (kerülővel is), P().lakas[TA_HAZ[pid]]-ben; az első olvasáskor a megfigyelő
       naplóból (P().mf, 60 nap) beszámítja a meglévő végigjátszásokat (a producer döntése, 12-12: „a meglévők beszámítanak”)
     taPalyaVege(pid) — az engine-logic.js palyaVege hívja: +1 végigjátszás
     taVar(cx, cy, r, tovabb) — a jelenet-képen koppintásra vár a tetőablakon (vagy Enter); gyors módban azonnal
     taAllomasVege() — ez a feladat zárja-e az állomást (a cél ilyenkor lép) · taUtolso() — ez az utolsó állomás-e (a pálya vége)
   A MARADANDÓ: végigjátszásonként EGY kis változás (8 lépés, a ház saját listája); 8 után a hely variált változata
   (Csillagpadlás / Felhőpadlás: ugyanaz a hely más fényben, a holmik más színben és helyen — szabály: nyolc-utan-uj-ajto-variacio). */

var TA_HAZ = { szamcsalad: "lampashaz", "rokon-letra": "egigfa" };
var TA_DEFS = '<defs><radialGradient id="ta-mez" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient>' +
  '<filter id="ta-elmos" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="ta-kek"><feColorMatrix type="hueRotate" values="190"/></filter></defs>';   /* 🌙 a variált hely (Csillagpadlás) holmijai */
var TA_CSS = '<style>.ta-ragyog{animation:taRag 2.6s ease-in-out infinite}@keyframes taRag{0%,100%{opacity:.5}50%{opacity:1}}' +
  '.ta-lebeg{animation:taLeb 3s ease-in-out infinite}@keyframes taLeb{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}' +
  '.ta-gyuru{animation:taGy 1.3s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes taGy{0%,100%{opacity:.95;transform:scale(1)}50%{opacity:.4;transform:scale(1.15)}}' +
  '.ta-lukt{animation:taLu 0.9s ease-in-out 3;transform-box:fill-box;transform-origin:center}@keyframes taLu{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}' +
  '@media (prefers-reduced-motion:reduce){.ta-ragyog,.ta-lebeg,.ta-gyuru,.ta-lukt{animation:none}}</style>';

/* ── a jel: kerek ablak nyolcágú csillag-osztással; nyitva: a szárny félrecsapódik, kilátszik az ég ── */
function taTetoablak(cx, cy, r, nyitva, fenyes, eg) {
  var F = pcF, s = '<g class="ta-ablak">';
  s += '<circle cx="' + F(cx) + '" cy="' + F(cy) + '" r="' + F(r * 1.9) + '" fill="url(#ta-mez)" class="ta-ragyog" opacity="' + (fenyes ? .95 : .55) + '"/>';
  s += '<circle cx="' + F(cx) + '" cy="' + F(cy) + '" r="' + F(r + 5) + '" fill="#c98f5a" stroke="#6b4632" stroke-width="2.4"/>';
  s += '<circle cx="' + F(cx) + '" cy="' + F(cy) + '" r="' + F(r) + '" fill="' + (nyitva ? (eg || '#cfe6ff') : '#fff3c4') + '" stroke="#6b4632" stroke-width="1.6"/>';
  if (!nyitva) {
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += '<line x1="' + F(cx) + '" y1="' + F(cy) + '" x2="' + F(cx + Math.cos(a) * r) + '" y2="' + F(cy + Math.sin(a) * r) + '" stroke="#6b4632" stroke-width="' + (i % 2 ? 1.2 : 2.2) + '"/>';
    }
    s += '<circle cx="' + F(cx) + '" cy="' + F(cy) + '" r="' + F(r * .24) + '" fill="#ffd76a" stroke="#6b4632" stroke-width="1.2"/>';
  } else {   /* a nyitott szárny: félhold-alak az ablak bal szélén, a csillag-osztással */
    s += '<path d="M' + F(cx - r) + ' ' + F(cy) + 'A' + F(r) + ' ' + F(r) + ' 0 0 1 ' + F(cx) + ' ' + F(cy - r) + 'Q' + F(cx - r * .55) + ' ' + F(cy - r * .45) + ' ' + F(cx - r) + ' ' + F(cy) + 'Z" fill="#fff3c4" stroke="#6b4632" stroke-width="1.4"/>';
    s += '<circle cx="' + F(cx + r * .3) + '" cy="' + F(cy - r * .1) + '" r="' + F(r * .14) + '" fill="#fff" opacity=".9"/>';
  }
  return s + '</g>';
}
function taFenyfolt(x, y, r, c, o) { return '<circle class="ta-ragyog" cx="' + pcF(x) + '" cy="' + pcF(y) + '" r="' + pcF(r) + '" fill="' + c + '" opacity="' + (o || .6) + '" filter="url(#ta-elmos)"/>'; }
function taGyuru(cx, cy, r) { return '<circle class="ta-gyuru" cx="' + pcF(cx) + '" cy="' + pcF(cy) + '" r="' + pcF(r) + '" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="7 5" pointer-events="none"/>'; }

/* ── a végigjátszások száma (a maradandó lépések). Az első olvasáskor beszámítja a meglévőket. ── */
function taLakas(pid) {
  var kulcs = TA_HAZ[pid], p = P(); if (!kulcs || !p) return { lakott: 0 };
  if (!p.lakas) p.lakas = {};
  var L = p.lakas[kulcs] || (p.lakas[kulcs] = { lakott: 0, benezett: true });
  if (typeof L.lakott !== "number") L.lakott = 0;
  if (!L.taBe) {
    var n = 0, mf = (p.mf && typeof p.mf === "object") ? p.mf : {};
    Object.keys(mf).forEach(function (nap) { var v = mf[nap] && mf[nap].v && mf[nap].v[pid]; if (v && v.n) n += v.n; });
    if (!n && p.palyak && p.palyak[pid] && p.palyak[pid].kesz) n = 1;   /* a 60 napnál régebbi: legalább egy */
    L.lakott = Math.max(L.lakott, Math.min(8, n));
    L.taBe = true;
  }
  /* 🌳 az Égig érő létra új fája (12-13) a gyerek saját építése: a régi végigjátszások NEM számítanak bele (különben aki már 8-szor
     járt itt, kész fát és Felhőpadlást kap, és nem épít semmit — a producer élő próbája, 12-13). Egyszer, profilonként nulláról. */
  if (kulcs === "egigfa" && !L.fa13) { L.lakott = 0; L.fa13 = true; }
  if (kulcs === "csengokert" && !L.ck13) { L.lakott = 0; L.ck13 = true; }   /* 🔔 a Csengőkert is a gyerek saját építése (12-13), ugyanígy nulláról */
  return L;
}
function taPalyaVege(pid) { if (!TA_HAZ[pid]) return; var L = taLakas(pid), D = BH_HAZ[TA_HAZ[pid]]; if (D && D.max && L.lakott >= D.max) return; L.lakott++; }   /* 🏰 épülő terem: a még meg nem rajzolt tárgy ne számítson késznek */
function taVarialt(pid) { return taLakas(pid).lakott >= 8; }

/* ── az állomás vége / a pálya vége (a jó válasz pillanatában, az ertekel előtt: a J.feladatKesz még a régi) ── */
function taAllomasVege() { return !!J && J.feladatKesz + 1 >= J.feladatDb; }
function taUtolso() { var a = J && J.allomasok[J.allomasIdx]; return !!(a && a.cel); }

/* ── koppintásra vár a tetőablakon (a kép koordinátáiban, r sugarú körön belül), vagy Enterre. A felirat a feladat-sorban áll. ── */
function taVar(cx, cy, r, tovabb) {
  var svg = JL && JL.svg, kesz = false, f = JL && JL.f;
  var le = function () { kesz = true; if (svg) svg.removeEventListener("click", kopp); document.removeEventListener("keydown", bill); };
  var vege = function () { if (kesz) return; le(); hangGomb(); tovabb(); };
  var kopp = function (e) {
    if (!JL || JL.f !== f) { le(); return; }
    var m = svg.getScreenCTM && svg.getScreenCTM(); if (!m) { vege(); return; }
    var q = svg.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; q = q.matrixTransform(m.inverse());
    if (Math.abs(q.x - cx) < r && Math.abs(q.y - cy) < r) vege();
    else { var g = svg.querySelector(".ta-gyuru"); if (g && g.animate && !lkCsokkent()) g.animate([{ opacity: 1 }, { opacity: .2 }, { opacity: 1 }], { duration: 500 }); }
  };
  var bill = function (e) { if ((e.key === "Enter" || e.code === "NumpadEnter") && !e.repeat) { e.preventDefault(); vege(); } };
  if (window.__UC_GYORS) { setTimeout(vege, 0); return; }
  setTimeout(function () { if (kesz) return; if (svg) svg.addEventListener("click", kopp); document.addEventListener("keydown", bill); }, 500);
}
/* egy SVG-elem mozgatása a → b (ms alatt, ívben); gyors / nyugi módban azonnal a végén. kesz mindig lefut. */
function taRepit(el, a, b, ms, ivmag, kesz) {
  var vege = function () { if (el) el.setAttribute("transform", "translate(" + pcF(b[0]) + " " + pcF(b[1]) + ")"); if (kesz) kesz(); };
  if (!el || window.__UC_GYORS || lkCsokkent()) { vege(); return; }
  var t0 = performance.now();
  requestAnimationFrame(function lep(most) {
    if (!el.isConnected) { if (kesz) kesz(); return; }
    var t = Math.min(1, (most - t0) / ms), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    var x = a[0] + (b[0] - a[0]) * e, y = a[1] + (b[1] - a[1]) * e - Math.sin(t * Math.PI) * (ivmag || 0);
    el.setAttribute("transform", "translate(" + pcF(x) + " " + pcF(y) + ")");
    if (t < 1) requestAnimationFrame(lep); else vege();
  });
}
function taVar_ms(ms) { return window.__UC_GYORS || lkCsokkent() ? 0 : ms; }

/* ── 🪟 ta-mod: a két házban nincs ösvény (a producer, 12-12: „megmaradt az eredeti ösvény”). Az ösvény-motor rejtve fut
   (osvenyRejtve: a séták azonnal célba érnek, nincs odú-séta), a háttér a ház színe (style.css .ta-mod), a kép az állomások
   között is kint marad (allomasKesz), és nincs „Ügyes! Mehetünk tovább.” — az állomás végét a cél-animáció mutatja. ── */
function taMod(pa) {
  var k = $("kepernyo-jatek"); if (!k) return;
  var h = pa && TA_HAZ[pa.id];
  k.classList.toggle("ta-mod", !!h);
  k.classList.toggle("ta-lampashaz", h === "lampashaz");
  k.classList.toggle("ta-egigfa", h === "egigfa");
  k.classList.toggle("ta-csengokert", h === "csengokert");   /* 🔔 a Csengős lugas kertje (csengokert.js, 12-13) */
  k.classList.toggle("ta-ketarcu", h === "ketarcu");   /* 💎 a Kétarcú kristály terme (ketarcu-terem.js, 12-15) */
  k.classList.toggle("ta-kastely", h === "zaszloterem" || h === "balterem" || h === "kepcsarnok");   /* 🏰 a kastély termeinek közös stílusa */
  k.classList.toggle("ta-balterem", h === "balterem");
  k.classList.toggle("ta-kepcsarnok", h === "kepcsarnok");
  k.classList.toggle("ta-zaszloterem", h === "zaszloterem");   /* 🏰 a Matekász-kastély Zászlóterme (zaszloterem.js, 12-18) */
  bhVilagTorol();   /* 🏠 a babház-szoba teljes képernyős rétege üresen indul (babhaz.js; a Lámpásházban a bhBelep rajzolja újra) */
}
function taModE() { var k = $("kepernyo-jatek"); return !!(k && k.classList.contains("ta-mod")); }
