/* ============ 10d2) 🏛️ PARIPANTISZ — a víz alól emelkedő lóváros (1–2. kódkör, 2026-12-26) ============
   Terv: terv/paripantisz-tervlap.html · rajz: terv/paripantisz-szabad-resz-rajzterv.html (✅) → paripantisz-rajz.js · a tégla szabálya: tegla.js.
   Itt: bejárat és fény a térképen, a saját város szabad része (Patkó-kapu + 4 épület), tégla-építés, hidak, a jobb felhő eloszlása, odú-makett.
   A közös tér (a főcsatorna vége): paripantisz-ter.js · a csapat közös téglái: csoda.js.
   PP_NYITVA: 2026-12-26 óta nyitva a gyerekeknek. (false: csak a producer MRZS-kódja és a ?paripantiszproba látja, és tégla sem gyűlik.)
   ?paripantiszproba: 130 próba-tégla és kitalált csapat a memóriában; a mentésbe semmi nem kerül belőle. */
var PP_NYITVA = true;
var PP_PROBA = /[?&]paripantiszproba\b/.test(location.search) ? teglaNormal({ teglaOssz: 130 }) : null;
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
var PP_M = null;   /* a nyitott kép: { svg, gorget, vh (a kép magassága), epul (épület-id, amíg az épülés fut), ora; ter: a közös tér (paripantisz-ter.js) } */
var PP_HOVA = null;   /* "ter": a következő belépés rögtön a közös térre visz (az odú makettje állítja) */

/* ── a bejárat a térképen (hely.js jsKep; a talppont a patak forrása): kis hegyorom, ölében tó, a tóban patkó-ív ──
   Halvány fény ragyog fölötte, ha a közös csoda nőtt a legutóbbi látogatás óta, vagy a gyerek még nem járt itt (nincs szám, nincs értesítés). */
function ppFenyE() { return ppNyitva() && (csodaNott() || (!P().bemutatva.paripantisz && !ppDb("kapu") && !PP_PROBA)); }
function ppBejaratRajz() {
  return '<g stroke-linejoin="round" stroke-linecap="round">' +
    '<g class="pp-bejfeny" pointer-events="none"' + (ppFenyE() ? "" : ' style="display:none"') + '><g fill="#fff1a8"><circle cy="-52" cx="-4" r="112" opacity=".16"/><circle cy="-52" cx="-4" r="84" opacity=".22"/><circle cy="-52" cx="-4" r="60" opacity=".3"/></g>' +
      '<g stroke="#fff6c9" stroke-width="7" opacity=".75">' + [-64, -38, -12, 12, 38, 64].map(function (f) { return '<path d="M0,-98 V-' + (Math.abs(f) % 24 ? 124 : 116) + '" transform="translate(-4 -24) rotate(' + f + ' 0 -20)"/>'; }).join("") + '</g></g>' +
    '<path d="M-84,-2 C-64,-34 -48,-66 -24,-86 C-10,-97 4,-88 20,-66 C38,-44 54,-22 74,2 C40,-10 -40,-12 -84,-2 Z" fill="#c9bde3" stroke="#8f80b5" stroke-width="1.6"/>' +
    '<path d="M-34,-76 C-28,-84 -20,-91 -10,-90 C-4,-88 2,-84 8,-78 C0,-74 -4,-79 -10,-74 C-18,-70 -24,-78 -34,-76 Z" fill="#fff" opacity=".9"/>' +
    '<path d="M20,-66 C26,-44 40,-24 74,2 C56,-5 44,-7 30,-8 C28,-30 22,-46 20,-66 Z" fill="#a99bc9" opacity=".55"/>' +
    '<circle cx="-4" cy="-38" r="34" fill="#ffe07a" opacity=".28"/>' +
    '<ellipse cx="-4" cy="-19" rx="42" ry="8" fill="#9ad8e4" stroke="#5b93a8" stroke-width="1.6"/><path d="M-32,-19 q7,-3 14,0 M14,-17 q7,-3 14,0" stroke="#fff" stroke-width="1.5" fill="none"/>' +
    '<path d="M-14,-18 C-25,-32 -21,-55 -4,-56 C13,-55 17,-32 6,-18 L0,-18 C8,-30 7,-47 -4,-48 C-15,-47 -16,-30 -8,-18 Z" fill="#fdf3e2" stroke="#4a3d63" stroke-width="1.8"/>' +
    '<g fill="#e2ae46">' + [[-17, -30], [-16, -44], [-4, -52], [8, -44], [9, -30]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.7"/>'; }).join("") + '</g>' +
    '</g>';
}

/* ── belépés, kilépés ── (hova: "ter" = a közös tér; ha a csoda nőtt a legutóbbi látogatása óta, a térkép fénye is oda visz) */
function ppNyit(hova) {
  mutat("kepernyo-paripantisz");   /* előbb látható legyen, hogy a kép aránya mérhető */
  hova = hova || PP_HOVA; PP_HOVA = null;
  if (hova === "ter" || (ppTeren() && csodaNott())) { terNyit(); return; }
  ppRender();
  var kapu = +ppTar().paripantisz.ep.kapu || 0;
  if (!P().bemutatva.paripantisz && kapu === 0) setTimeout(function () { if (ppAktiv()) ppOregSzol(); }, 700);
}
function ppAktiv() { return !!PP_M && $("kepernyo-paripantisz").classList.contains("aktiv"); }
function ppZar() {
  if (PP_M && PP_M.ter) { ppAt(ppRender); return; }   /* a közös térről a saját városba */
  ppTerkepre();
}
function ppTerkepre() {
  if (PP_M) clearTimeout(PP_M.ora);
  PP_M = null; $("pp-szinter").innerHTML = "";   /* a sok mozgó rajz ne fusson a háttérben */
  visszaUgrik("paripantisz");
}

/* ── a kép ── (a közös váz: a város és a közös tér is ezen áll) */
function ppKep(belso, koppint) {
  var host = $("pp-szinter");
  if (PP_M) clearTimeout(PP_M.ora);
  host.innerHTML = '<div class="pp-gorget"><svg id="pp-svg" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">' + belso +
    '</svg></div><button class="pp-nyil pp-nyil-b" aria-label="Balra">‹</button><button class="pp-nyil pp-nyil-j" aria-label="Jobbra">›</button>';
  PP_M = { svg: $("pp-svg"), gorget: host.querySelector(".pp-gorget"), vh: 640, epul: null, ora: null };
  PP_M.svg.addEventListener("click", koppint);
  PP_M.svg.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); koppint(e); } });
  PP_M.gorget.addEventListener("scroll", function () { ppNyilak(); if (!PP_M || PP_M.gordul) return; if (PP_M.ter) terGordult(); else buborekZar(host); });
  [["b", -1], ["j", 1]].forEach(function (n) {
    host.querySelector(".pp-nyil-" + n[0]).addEventListener("click", function () { if (!PP_M.ter) buborekZar(host); ppGordul(PP_M.gorget.scrollLeft + n[1] * PP_M.gorget.clientWidth * .7, true); });
  });
}
function ppFejlec(cim, vissza) { $("kepernyo-paripantisz").querySelector(".fej-cim").textContent = cim; $("pp-vissza").textContent = vissza; }
function ppRender() {
  var R = ppRajz(), a = csodaAll(csodaOssz());
  ppKep(R.defs() + R.hatter({ id: a.cs.id, lepes: a.lepes }) + R.tavol() + ppCimke("Közös tér", 505, R.tavTeto(a.lepes) - 12, "pp-terjel") + R.hidak() + R.SOR.map(R.keret).join("") + R.part() +
    '<g transform="translate(92 626)">' + unikornisSVG("pp-uni", LENYEK[mentes.leny], 0.62, P().oltozet) + '</g>' + R.oreg() + R.eloter(), ppKoppint);
  ppFejlec("Paripantisz", VISSZA.paripantisz.felirat);
  R.SOR.forEach(function (k) { ppEpuletRajz(k, false); });
  ppKornyezet();
  ppMeret(true);
}
/* felirat a képen, ami kis képernyőn sem lesz olvashatatlan (a méretét a ppMeret állítja); x, y: a tábla aljának közepe */
function ppCimke(szoveg, x, y, osztaly, emel) {   /* emel: kis képernyőn egy sorral feljebb (a szomszéd tábla fölé) */
  var w = Math.round(String(szoveg).length * 8.6 + 26);
  return '<g class="pp-cimke ' + (osztaly || "") + '" data-x="' + x + '" data-y="' + y + '"' + (emel ? ' data-emel="1"' : "") + (/pp-terjel|pp-en/.test(osztaly || "") ? ' role="button" tabindex="0"' : "") + '><rect x="' + -w / 2 + '" y="-28" width="' + w + '" height="25" rx="12.5"/>' +
    '<path d="M-6,-4 L0,4 L6,-4 Z"/><text y="-10" text-anchor="middle">' + bubVed(szoveg) + '</text></g>';
}
/* váltás a város és a közös tér között: a kép elhalványul, a másik előjön */
function ppAt(kesz) {
  var M = PP_M; if (!M || M.megy) return;
  M.megy = true; clearTimeout(M.ora); buborekZar($("pp-szinter"));
  if (nyugiMod() || window.__UC_GYORS) { kesz(); return; }
  M.gorget.classList.add(M.ter ? "pp-ki" : "pp-be");
  M.ora = setTimeout(function () { if (PP_M !== M || !ppAktiv()) return; kesz(); if (PP_M) PP_M.gorget.classList.add("pp-jon"); }, 420);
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
  PP_M.svg.querySelectorAll(".pp-tavcs, .pp-terjel").forEach(function (e) { e.classList.toggle("pp-uj-fent", !ppTeren() || csodaNott()); });
  $("pp-tegla").textContent = teglaVan(ppTar());
}
/* a felhőből jött változás (másik gép, vagy egy csapattárs téglája), miközben a kép nyitva van */
function ppFrissit() {
  if (!ppAktiv() || PP_M.epul || PP_M.megy) return;
  if (PP_M.ter) { $("pp-tegla").textContent = teglaVan(ppTar()); terFrissit(); } else ppRender();
}
function ppCsodaValtozott() {
  var f = document.querySelector("#kepernyo-fomenu .pp-bejfeny"); if (f) f.style.display = ppFenyE() ? "" : "none";
  if (ppAktiv() && (PP_M.ter || !document.querySelector("#pp-szinter > .kbub"))) ppFrissit();   /* a gyerek nyitott buborékját a városban nem csukja be */
}

/* ── méret: fekvő képernyőn az egész kép; álló telefonon magasságra illesztve, oldalra gördíthető ── */
function ppMeret(kozepre) {
  if (!PP_M) return;
  var G = PP_M.gorget, W = G.clientWidth, H = G.clientHeight, magas = W / H < 1.2;
  if (!W || !H) return;   /* rejtett képernyőn nincs mit mérni */
  if (PP_M.ter) PP_M.vh = terMagas(W, H, magas);
  var VH = PP_M.vh, k = magas ? H / VH : Math.min(W / 1000, H / VH), cm = Math.max(1, .86 / k);
  PP_M.svg.setAttribute("viewBox", "0 0 1000 " + VH);
  PP_M.svg.style.width = magas ? Math.round(H * 1000 / VH) + "px" : "100%";
  PP_M.svg.querySelectorAll(".pp-cimke").forEach(function (c) { c.setAttribute("transform", "translate(" + c.getAttribute("data-x") + " " + (c.getAttribute("data-y") - (cm > 1.15 && c.getAttribute("data-emel") ? 27 * cm : 0)) + ") scale(" + cm.toFixed(3) + ")"); });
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
window.addEventListener("resize", function () { if (ppAktiv()) { if (!PP_M.ter) buborekZar($("pp-szinter")); ppMeret(false); if (PP_M.ter) terSavHely(); } });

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
    else { o.szoveg = "Vigyél végig egy pályát, és hozhatsz egy téglát!"; o.helyek = [{ nev: "🐴 Pályát keresek", fn: ppTerkepre }]; }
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
  if (!PP_M || PP_M.epul || PP_M.megy) return;   /* épülés közben a kép a gyereké: nézi */
  if (e.target.closest(".pp-tavcs, .pp-terjel")) { hangGomb(); ppAt(function () { terNyit(); }); return; }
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

/* ── 🏠 az odú makettje (odu.js): a közös csoda kicsiben egy falipolcon, vele együtt nő; ha nőtt a legutóbbi látogatás óta, egyszer felcsillan ──
   Akkor kerül a polcra, ha a gyerek már járt a közös téren (addig nem tudná, mi az). */
var PP_MAKETT = { x: 728, y: 420, csillant: null };
function ppMakettVan() { return ppNyitva() && ppTeren(); }
function ppMakettSVG() {
  if (!ppMakettVan()) return "";
  var o = csodaOssz(), a = csodaAll(o), X = PP_MAKETT.x, Y = PP_MAKETT.y, kulcs = mentes.leny + "|" + o, uj = csodaNott() && PP_MAKETT.csillant !== kulcs;
  if (uj) PP_MAKETT.csillant = kulcs;
  return '<g id="odu-t-makett" class="odu-targy pp-makett' + (uj ? " csillan" : "") + '">' +
    '<path d="M' + (X - 26) + ' ' + (Y + 7) + ' l7 13 M' + (X + 26) + ' ' + (Y + 7) + ' l-7 13" stroke="#a86f42" stroke-width="3.4" stroke-linecap="round"/>' +
    '<rect x="' + (X - 40) + '" y="' + Y + '" width="80" height="8" rx="3" fill="#c98d5a"/><rect x="' + (X - 40) + '" y="' + Y + '" width="80" height="3" rx="1.5" fill="#e3ad7c"/>' +
    '<g transform="translate(' + X + ' ' + (Y - 9) + ') scale(.125)"><clipPath id="ppm-lap"><rect x="-290" y="-560" width="580" height="632"/></clipPath><g clip-path="url(#ppm-lap)" class="pp-l' + a.lepes + '">' + ppRajz().makett(a.cs.id, a.lepes) + '</g></g>' +
    '<rect x="' + (X - 36) + '" y="' + (Y - 4) + '" width="72" height="6" rx="3" fill="#8fd6f2" stroke="#5b93a8" stroke-width="1"/>' +
    '<g class="pp-makett-szikra" pointer-events="none">' + [[-26, -30, 5], [24, -46, 6], [4, -62, 5], [30, -14, 4]].map(function (c, i) { return '<g style="animation-delay:' + (.3 + i * .25) + 's">' + csillagSVG(X + c[0], Y + c[1], c[2], "#fff2a8") + '</g>'; }).join("") + '</g></g>';
}
