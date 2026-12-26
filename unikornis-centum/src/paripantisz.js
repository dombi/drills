/* ============ 10d2) 🏛️ PARIPANTISZ — a víz alól emelkedő lóváros (1. kódkör, 2026-12-26) ============
   Terv: terv/paripantisz-tervlap.html · rajz: terv/paripantisz-szabad-resz-rajzterv.html (✅) → paripantisz-rajz.js · a tégla szabálya: tegla.js.
   Ebben a körben: bejárat a térképen, a saját város szabad része (Patkó-kapu + 4 épület), tégla-építés, hidak, a jobb felhő eloszlása.
   A 2. körben jön: a közös tér, a közös számláló, az első csoda (most csak a sziklája látszik a távolban), térkép-fény, odú-makett.
   ⚠️ A gyerekek a két kört EGYÜTT kapják meg (tervlap, Körök): addig csak a producer MRZS-kódja és a ?paripantiszproba látja, és addig tégla sem gyűlik.
     Megnyitás a 2. kör végén: PP_NYITVA = true.
   ?paripantiszproba: 45 próba-tégla a memóriában; a mentésbe semmi nem kerül belőle. */
var PP_NYITVA = false;
var PP_PROBA = /[?&]paripantiszproba\b/.test(location.search) ? teglaNormal({ teglaOssz: 45 }) : null;
function ppNyitva() { return PP_NYITVA || !!PP_PROBA || !!(FELHO.aktiv && /^MRZS/.test(FELHO.kod || "")); }
function ppTar() { return PP_PROBA || P(); }
HELY_KAPU.paripantisz = ppNyitva;

/* a lakók egy-egy mondata a saját életükről (a kész épületre koppintva) */
var PP_LAKO = {
  kapu: "Ezen a kapun jöttem be minden reggel, amikor még kiscsikó voltam.",
  istallo: "Nagyapám ebben az istállóban született.",
  korall: "Este a medúzák világítanak nekünk.",
  kut: "Minden reggel innen viszek vizet az egész utcának.",
  furdo: "Jó meleg a víz. Itt tudnék ülni egész délután."
};
var PP_OREG = "Valaha itt állt a városunk. Segítesz felhozni?";
var PP_FELHO = "Eloszlott egy felhő! Ott is állt valamikor egy városrész.";
var PP_M = null;   /* a nyitott kép: { svg, gorget, epul (épület-id, amíg az épülés fut), ora } */

/* ── a bejárat a térképen (hely.js jsKep; a talppont a patak forrása): kis hegyorom, ölében tó, a tóban patkó-ív ── */
function ppBejaratRajz() {
  return '<g stroke-linejoin="round" stroke-linecap="round">' +
    '<path d="M-84,-2 C-64,-34 -48,-66 -24,-86 C-10,-97 4,-88 20,-66 C38,-44 54,-22 74,2 C40,-10 -40,-12 -84,-2 Z" fill="#c9bde3" stroke="#8f80b5" stroke-width="1.6"/>' +
    '<path d="M-34,-76 C-28,-84 -20,-91 -10,-90 C-4,-88 2,-84 8,-78 C0,-74 -4,-79 -10,-74 C-18,-70 -24,-78 -34,-76 Z" fill="#fff" opacity=".9"/>' +
    '<path d="M20,-66 C26,-44 40,-24 74,2 C56,-5 44,-7 30,-8 C28,-30 22,-46 20,-66 Z" fill="#a99bc9" opacity=".55"/>' +
    '<circle cx="-4" cy="-38" r="34" fill="#ffe07a" opacity=".28"/>' +
    '<ellipse cx="-4" cy="-19" rx="42" ry="8" fill="#9ad8e4" stroke="#5b93a8" stroke-width="1.6"/><path d="M-32,-19 q7,-3 14,0 M14,-17 q7,-3 14,0" stroke="#fff" stroke-width="1.5" fill="none"/>' +
    '<path d="M-14,-18 C-25,-32 -21,-55 -4,-56 C13,-55 17,-32 6,-18 L0,-18 C8,-30 7,-47 -4,-48 C-15,-47 -16,-30 -8,-18 Z" fill="#fdf3e2" stroke="#4a3d63" stroke-width="1.8"/>' +
    '<g fill="#e2ae46">' + [[-17, -30], [-16, -44], [-4, -52], [8, -44], [9, -30]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.7"/>'; }).join("") + '</g>' +
    '</g>';
}

/* ── belépés, kilépés ── */
function ppNyit() {
  mutat("kepernyo-paripantisz");   /* előbb látható legyen, hogy a kép aránya mérhető */
  ppRender();
  var kapu = +ppTar().paripantisz.ep.kapu || 0;
  if (!P().bemutatva.paripantisz && kapu === 0) setTimeout(function () { if (ppAktiv()) ppOregSzol(); }, 700);
}
function ppAktiv() { return !!PP_M && $("kepernyo-paripantisz").classList.contains("aktiv"); }
function ppZar() {
  if (PP_M) clearTimeout(PP_M.ora);
  PP_M = null; $("pp-szinter").innerHTML = "";   /* a sok mozgó rajz ne fusson a háttérben */
  visszaUgrik("paripantisz");
}

/* ── a kép ── */
function ppRender() {
  var R = ppRajz(), host = $("pp-szinter"), ep = ppTar().paripantisz.ep;
  if (PP_M) clearTimeout(PP_M.ora);
  host.innerHTML = '<div class="pp-gorget"><svg id="pp-svg" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">' +
    R.defs() + R.hatter(1) + R.tavol() + R.hidak() + R.SOR.map(R.keret).join("") + R.part() +
    '<g transform="translate(92 626)">' + unikornisSVG("pp-uni", LENYEK[mentes.leny], 0.62, P().oltozet) + '</g>' + R.oreg() + R.eloter() +
    '</svg></div><button class="pp-nyil pp-nyil-b" aria-label="Balra">‹</button><button class="pp-nyil pp-nyil-j" aria-label="Jobbra">›</button>';
  PP_M = { svg: $("pp-svg"), gorget: host.querySelector(".pp-gorget"), epul: null, ora: null };
  R.SOR.forEach(function (k) { ppEpuletRajz(k, false); });
  ppKornyezet();
  ppMeret(true);
  PP_M.svg.addEventListener("click", ppKoppint);
  PP_M.svg.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ppKoppint(e); } });
  PP_M.gorget.addEventListener("scroll", function () { ppNyilak(); if (PP_M && !PP_M.gordul) buborekZar(host); });
  [["b", -1], ["j", 1]].forEach(function (n) {
    host.querySelector(".pp-nyil-" + n[0]).addEventListener("click", function () { buborekZar(host); ppGordul(PP_M.gorget.scrollLeft + n[1] * PP_M.gorget.clientWidth * .7, true); });
  });
}
function ppKeret(k) { return PP_M.svg.querySelector('.pp-hely[data-k="' + k + '"]'); }
function ppDb(k) { return Math.min(TEGLA_EPULET, +ppTar().paripantisz.ep[k] || 0); }
/* egy épület a betett téglák szerint; uj: a legutóbbi lépés most épül be a gyerek szeme előtt */
function ppEpuletRajz(k, uj) {
  var R = ppRajz(), n = ppDb(k), g = ppKeret(k), t = g.querySelector(".pp-test"), i;
  g.setAttribute("class", "pp-hely pp-l" + n + (uj && n === 1 ? " pp-megy" : ""));
  g.setAttribute("aria-label", n >= TEGLA_EPULET ? R.HELY[k].n : "Rom");
  t.innerHTML = n ? R.epulet(k) : R.rom(k);
  if (n) {
    var l = t.querySelectorAll(".pp-ep");
    for (i = 0; i < l.length; i++) {
      var m = +l[i].getAttribute("data-n");
      if (m > n) l[i].parentNode.removeChild(l[i]);
      else { l[i].classList.add("pp-van"); if (uj && m === n) l[i].classList.add("pp-uj"); }
    }
    if (n < TEGLA_EPULET) t.querySelectorAll(".pp-fenyek,.pp-elet").forEach(function (e) { e.parentNode.removeChild(e); });
    if (!uj) t.querySelectorAll(".pp-ko").forEach(function (e) { e.parentNode.removeChild(e); });   /* a repülő kövek csak épülés közben */
  }
  g.querySelector(".pp-elo").innerHTML = n >= TEGLA_EPULET && !uj ? R.elo(k) : "";
}
function ppMindKesz() { return ppRajz().SOR.every(function (k) { return ppDb(k) >= TEGLA_EPULET; }); }
/* hidak, felhő, az öreg póni, a téglák száma */
function ppKornyezet() {
  PP_M.svg.querySelectorAll(".pp-hid").forEach(function (h) {
    h.classList.toggle("pp-all", ppDb(h.getAttribute("data-a")) >= TEGLA_EPULET && ppDb(h.getAttribute("data-b")) >= TEGLA_EPULET);
  });
  PP_M.svg.querySelector(".pp-felhoJ").classList.toggle("pp-oszlik", ppMindKesz());
  PP_M.svg.querySelector(".pp-oreg").style.display = ppDb("kapu") >= TEGLA_EPULET ? "none" : "";   /* a kész kapuban áll tovább */
  $("pp-tegla").textContent = teglaVan(ppTar());
}

/* ── méret: fekvő képernyőn az egész kép; álló telefonon magasságra illesztve, oldalra gördíthető ── */
function ppMeret(kozepre) {
  if (!PP_M) return;
  var G = PP_M.gorget, W = G.clientWidth, H = G.clientHeight, magas = W / H < 1.2;
  PP_M.svg.style.width = magas ? Math.round(H * 1000 / 640) + "px" : "100%";
  if (kozepre && magas) G.scrollLeft = (G.scrollWidth - W) / 2;
  ppNyilak();
}
function ppNyilak() {
  if (!PP_M) return;
  var G = PP_M.gorget, h = $("pp-szinter"), v = G.scrollWidth - G.clientWidth;
  h.querySelector(".pp-nyil-b").hidden = !(v > 8 && G.scrollLeft > 8);
  h.querySelector(".pp-nyil-j").hidden = !(v > 8 && G.scrollLeft < v - 8);
}
function ppGordul(x, lagyan) {
  var M = PP_M; M.gordul = true;
  M.gorget.scrollTo({ left: x, behavior: lagyan && !nyugiMod() ? "smooth" : "auto" });
  setTimeout(function () { M.gordul = false; }, lagyan ? 600 : 250);
}
window.addEventListener("resize", function () { if (ppAktiv()) { buborekZar($("pp-szinter")); ppMeret(false); } });

/* ── buborékok (buborek.js) ── */
function ppPont(x, y) {   /* a kép pontja a képernyőn; ha álló telefonon kilógna, előbb odagördül */
  var G = PP_M.gorget, m = PP_M.svg.getScreenCTM(), r = G.getBoundingClientRect(), px = m.a * x + m.e;
  if (G.scrollWidth > G.clientWidth + 8 && (px < r.left + 90 || px > r.right - 90)) { ppGordul(G.scrollLeft + px - r.left - r.width / 2); m = PP_M.svg.getScreenCTM(); }
  return [m.a * x + m.e, m.d * y + m.f];
}
function ppTeglaSor(n) {   /* a 8 téglahely: a betett színes, a hátralévő üres */
  var sz = ["#ff9db8", "#ffd277", "#8fd6f2", "#a5dfa6", "#c5a4f5"], s = "";
  for (var i = 0; i < TEGLA_EPULET; i++) s += '<rect x="' + (2 + i * 25) + '" y="2" width="21" height="13" rx="4.5" ' +
    (i < n ? 'fill="' + sz[i % 5] + '" stroke="#57305f" stroke-width="2"' : 'fill="#efe6f4" stroke="#b9a8cf" stroke-width="1.4" stroke-dasharray="3 2"') + '/>';
  return s;
}
function ppBuborek(k, nema) {
  var R = ppRajz(), h = R.HELY[k], n = ppDb(k), van = teglaVan(ppTar());
  var o = { pont: ppPont(h.x, R.teteje(k, n) - 6), nema: nema, osztaly: "pp-bub" };
  if (n >= TEGLA_EPULET) o.szoveg = PP_LAKO[k];
  else {
    o.osztaly += " pp-sav" + (PP_IV[k] ? " pp-kes" : ""); o.kep = ppTeglaSor(n); o.kepVb = "0 0 200 17";
    if (van) { o.szoveg = n ? "" : "Mi lehetett itt?"; o.nema = nema || !!n; o.helyek = [{ nev: "🧱 Építem", fn: function () { ppEpit(k); } }]; }
    else { o.szoveg = "Vigyél végig egy pályát, és hozhatsz egy téglát!"; o.helyek = [{ nev: "🐴 Pályát keresek", fn: ppZar }]; }
  }
  var b = buborek($("pp-szinter"), o);
  if (b && n < TEGLA_EPULET) ppSavHely(b, k);
}
/* az építő sáv a rom ALATT, a vízen ül, hogy ne takarja, ami a rom mögött van (a producer kérése, 2026-12-26);
   a két hátsó romnál kétsoros (pp-kes) és oldalra húzódik, hogy az előttük álló házakat és a Patkó-kapu ívét alig érje */
var PP_IV = { korall: [385, -1], furdo: [625, 1] };   /* az ív széle a képen, és merre térjen ki a sáv */
function ppSavHely(b, k) {
  var h = ppRajz().HELY[k], r = $("pp-szinter").getBoundingClientRect(), fel = b.offsetWidth / 2, iv = PP_IV[k];
  var p = ppPont(h.x, h.y + h.s * 72), x = p[0] - r.left;
  if (iv) { var sz = ppKepX(iv[0]) - r.left + iv[1] * (fel + 4); x = iv[1] < 0 ? Math.min(x, sz) : Math.max(x, sz); }
  b.style.left = Math.max(fel + 6, Math.min(r.width - fel - 6, x)) + "px";
  b.style.top = Math.min(p[1] - r.top + 6, r.height - b.offsetHeight - 6) + "px";
}
function ppKepX(x) { var m = PP_M.svg.getScreenCTM(); return m.a * x + m.e; }
function ppOregSzol() {
  buborek($("pp-szinter"), { pont: ppPont(178, 524), szoveg: PP_OREG, koppint: function () { if (!PP_PROBA) { P().bemutatva.paripantisz = 1; ment(); } } });
}
function ppKoppint(e) {
  if (!PP_M || PP_M.epul) return;   /* épülés közben a kép a gyereké: nézi */
  var g = e.target.closest(".pp-hely"), o = e.target.closest(".pp-oreg");
  if (g) { hangGomb(); ppBuborek(g.getAttribute("data-k")); }
  else if (o) { hangGomb(); ppOregSzol(); }
  else buborekZar($("pp-szinter"));
}

/* ── EGY TÉGLA A HELYÉRE: előbb a mentés, aztán a látvány (ha közben bezárja a lapot, a tégla akkor is bent van) ── */
function ppEpit(k) {
  if (!PP_M || PP_M.epul) return;
  if (!teglaBetesz(ppTar(), k)) { ppBuborek(k); return; }
  if (!PP_PROBA) ment();
  var M = PP_M, n = ppDb(k);
  M.epul = k; hangCsilla();
  ppEpuletRajz(k, true);
  $("pp-tegla").textContent = teglaVan(ppTar());
  M.ora = setTimeout(function () {
    if (PP_M !== M || !ppAktiv()) return;
    M.epul = null;
    if (n < TEGLA_EPULET) { ppBuborek(k, true); return; }
    ppKeszLett(k);
  }, nyugiMod() || window.__UC_GYORS ? 300 : 2300);
}
/* az utolsó tégla: kigyúl a fény, megjön a lakó, és kimondja, mi volt ez; kinyúlnak a hidak, a 40. téglánál eloszlik a felhő */
function ppKeszLett(k) {
  var R = ppRajz(), h = R.HELY[k], mind = ppMindKesz();
  ppKeret(k).querySelector(".pp-elo").innerHTML = R.elo(k);
  ppKornyezet(); hangVege();
  buborek($("pp-szinter"), { pont: ppPont(h.x, R.teteje(k, TEGLA_EPULET) - 6), osztaly: "pp-bub", szoveg: "Ez volt a " + h.n + "!",
    koppint: mind ? function () { if (ppAktiv()) setTimeout(function () { if (ppAktiv()) buborek($("pp-szinter"), { pont: ppPont(900, 200), szoveg: PP_FELHO }); }, 260); } : null });
}
