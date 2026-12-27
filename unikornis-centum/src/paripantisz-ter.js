/* ============ 10d3) 🏛️ PARIPANTISZ: A KÖZÖS TÉR — a csapat itt építi az unikornisok hét csodáját (2. kódkör, 2026-12-26) ============
   Terv: terv/paripantisz-tervlap.html (5. lépés: 7, 7b; „Közös tér: senki ne maradjon ki”) · rajz: terv/paripantisz-het-csoda-rajzterv.html (✅) → paripantisz-rajz.js ter()
   A közös szám: csoda.js csodaOssz(); hogy abból melyik csoda hol tart: tegla.js csodaAll().
   Egy kép, a város közös vázán (ppKep): a csoda a vízben, előtte a rakpart peremén 15 téglahely; ha betelik, a téglák a csodába repülnek, és egy lépést nő.
   A téren ott állnak, akik építenek: az unikornisuk és annak a neve, véletlen sorrendben; hogy ki hány téglát tett be, sehol nem látszik (a gyerek csak a sajátját látja).
   MOZGÁS: M.lat = ennyi tégla látszik most, M.hova = ennyi van valójában; a terLep egyenként utolér (a saját tégla, a „mi épült azóta” és a csapattárs
     élőben érkező téglája ugyanaz a mozgás). A mentés mindig előbb van, mint a látvány. A visszajátszás koppintásra átugorható. */
var TER_OREG = "Együtt építjük fel a várost. Teszel be te is egy téglát?";
var TER_OREG_KESZ = "Nézd, mit épített a csapat!";
var TER_AZOTA = "Ezt építette a csapat, amíg nem voltál itt.";
var TER_FELHO = "Itt is vár valami, a felhő mögött.";
var TER_EN = [112, 632, .62];
var TER_TOBBI = [[880, 634, .58], [792, 616, .48], [962, 611, .44], [30, 608, .42]];   /* a többiek helye: x, talppont y, méret */
var TER_SZIN = ["#ff9db8", "#ffd277", "#8fd6f2", "#a5dfa6", "#c5a4f5"];

function ppTeren() { return typeof ppTar().paripantisz.latta === "number"; }   /* járt-e már a gyerek a közös téren */
function terE() { return !!PP_M && !!PP_M.ter && ppAktiv(); }
function terIdo(ms) { return nyugiMod() || window.__UC_GYORS ? Math.min(ms, 120) : ms; }
function terMajd(fn, ms) { var M = PP_M; clearTimeout(M.ora); M.ora = setTimeout(function () { if (PP_M === M && ppAktiv()) fn(); }, terIdo(ms)); }

/* ── belépés ── */
function terNyit() {
  csodaEbred();
  var R = ppRajz(), o = csodaOssz(), l = ppTar().paripantisz.latta, elso = !ppTeren(), tol = elso ? o : Math.min(l, o), a = csodaAll(tol), en = mentes.leny;
  var tobbi = csodaReszt().filter(function (d) { return !(d.sajat && d.leny === en); }).slice(0, TER_TOBBI.length);
  var sajat = '<g transform="translate(' + TER_EN[0] + ' ' + TER_EN[1] + ')">' + unikornisSVG("pp-uni", LENYEK[en], TER_EN[2], P().oltozet) + '</g>';
  var hatul = "", elol = "", tablak = "";
  tobbi.forEach(function (d, i) {
    var h = TER_TOBBI[i], g = '<g class="pp-tars" data-nev="' + bubVed(d.nev) + '" role="button" aria-label="' + bubVed(d.nev) + '" transform="translate(' + h[0] + ' ' + h[1] + ')"><g class="pp-tars-ugro"><g transform="scale(' + (h[0] > 500 ? -1 : 1) + ' 1)">' + csodaUniSVG("pp-t" + i, d, h[2]) + '</g></g></g>';
    if (h[2] < .5) hatul += g; else elol += g;
    tablak += ppCimke(d.nev, h[0], h[1] - 176 * h[2], "pp-nevjel", i % 3 === 0);
  });
  tablak += ppCimke(csodaNev(P(), en), TER_EN[0], TER_EN[1] - 176 * TER_EN[2], "pp-nevjel pp-en");
  ppKep(R.defs() + R.ter(a.cs.id) + '<g id="pp-sor"></g>' + hatul + R.terOreg() + elol + sajat + tablak, terKoppint);
  PP_M.ter = true; PP_M.lat = tol;
  ppFejlec("Közös tér", "← A városom");
  $("pp-tegla").textContent = teglaVan(ppTar());
  terCsoda(a.lepes, false); terSor(tol);
  ppMeret(true);
  csodaLattam(o);
  if (!(PP_PROBA ? PP_PROBA.pariter : P().bemutatva.pariter)) terMajd(terOregSzol, 700);
  else if (o > tol) terMajd(function () { terJatszd(TER_AZOTA); }, 700);
  else terMajd(function () { terSav(); }, 400);
}
/* a kép magassága (a viewBox alja): az építő sáv a téglahelyek alá férjen; kis képernyőn az unikornisok alá */
function terMagas(W, H, magas) {
  var k = magas ? H / 640 : Math.min(W / 1000, H / 640);
  return Math.max(640, Math.round((magas || 360 / k > 440 ? 638 : 592) / (1 - Math.min(.3, 58 / H))));
}

/* ── a csoda és a téglahelyek ── */
function terCsoda(lepes, uj) {
  var g = PP_M.svg.querySelector(".pp-cshely"), alap = "pp-cshely pp-l" + lepes + (lepes < 7 ? " pp-ures" : "");
  g.setAttribute("class", alap);
  g.setAttribute("aria-label", lepes < 7 ? "Rom" : csodaAll(PP_M.lat).cs.nev);
  g.querySelectorAll(".pp-ep").forEach(function (e) {
    var m = +e.getAttribute("data-n");
    e.classList.remove("pp-uj"); e.classList.toggle("pp-van", m <= lepes);
    if (uj && m === lepes) { void e.getBoundingClientRect(); e.classList.add("pp-uj"); }
  });
  if (uj) { void g.getBoundingClientRect(); g.setAttribute("class", alap + " pp-megy"); }
}
/* a 15 téglahely, ha eddig ossz tégla van; uj: "en" (a gyerek unikornisától repül) | "mas" (fentről); teli: a betelt sor, a csodába repülés előtt */
function terSor(ossz, uj, teli) {
  var a = csodaAll(teli ? ossz - 1 : ossz), n = teli ? CSODA_SOR : a.sor, alap = a.lepes * CSODA_SOR, s = "", i, x;
  if (a.mind && !teli) { PP_M.svg.querySelector("#pp-sor").innerHTML = terKotabla(); return; }
  for (i = 0; i < CSODA_SOR; i++) {
    x = 254 + i * 33;
    s += '<g transform="translate(' + x + ' 566)"><rect width="29" height="19" rx="6" fill="#1d3566" opacity=".55" stroke="#bfe8f2" stroke-width="1.5" stroke-dasharray="4 3"/>';
    if (i < n) {
      var j = alap + i, most = uj && i === n - 1, st = most ? (uj === "en" ? "--x:" + (150 - x) + "px;--y:-40px" : "") : "--x:" + (485 - x) + "px;--y:-120px;animation-delay:" + (i * 28) + "ms";
      s += '<g class="pp-tegl' + (most ? uj === "en" ? " pp-entegla" : " pp-ujtegla" : teli === "repul" ? " pp-repul" : "") + '" style="' + st + '"><rect width="29" height="19" rx="6" fill="' + TER_SZIN[(j * 7 + (j * j) % 11) % 5] + '" stroke="#57305f" stroke-width="2.4"/><path d="M8,15 L18,4 L16,15 Z" fill="#fff" opacity=".9"/></g>';
    }
    s += '</g>';
  }
  PP_M.svg.querySelector("#pp-sor").innerHTML = s;
}
/* a kész csoda kőtáblája a rakparton (koppintásra: terTablaNyit) */
function terKotabla() {
  return '<g class="pp-kotabla-jel" role="button" tabindex="0" aria-label="Kik építették?"><path d="M428,588 L434,546 Q436,536 446,536 H554 Q564,536 566,546 L572,588 Z" fill="#cdbfe0" stroke="#57305f" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M438,580 L442,550 Q443,544 449,544 H551 Q557,544 558,550 L562,580 Z" fill="#e6dcf2" stroke="#9d88bd" stroke-width="1.6"/>' + csillagSVG(500, 555, 8, "#ffd277") +
    '<path d="M454,560 h30 M516,560 h30 M452,570 h96" stroke="#8f7fae" stroke-width="3" stroke-linecap="round"/></g>';
}

/* ── a mozgás: téglánként utoléri a valódi állást ── */
function terJatszd(felirat) {
  var M = PP_M, b = $("pp-szinter").querySelector(":scope > .kbub");
  M.hova = csodaOssz(); csodaLattam(M.hova);
  if (M.lat >= M.hova) return;
  M.epul = "ter"; M.vissza = !!felirat;
  if (felirat) terSavBe({ szoveg: felirat, koppint: terUgor });
  else if (b && !b.classList.contains("pp-tersav")) buborekZar($("pp-szinter"));
  terLep();
}
function terLep() {
  var M = PP_M, e = csodaAll(M.lat), uj = M.sajat ? "en" : "mas", hatra = M.hova - M.lat;
  if (hatra <= 0) { terVege(); return; }
  M.sajat = false; M.lat++;
  var a = csodaAll(M.lat), ido = uj === "en" ? 850 : Math.max(80, Math.min(260, 2600 / hatra));
  if (a.lepes === e.lepes) { terSor(M.lat, uj); terMajd(terLep, ido); return; }
  /* betelt a sor: a 15 tégla a csodába repül, és az egy lépést nő */
  terSor(M.lat, uj, "all");
  terMajd(function () {
    terSor(M.lat, null, "repul");
    terMajd(function () {
      hangCsilla(); terCsoda(a.lepes, true); terSor(M.lat);
      if (a.kesz) M.keszLett = true;
      terMajd(terLep, 2300);
    }, 950);
  }, uj === "en" ? 900 : 420);
}
function terVege() {
  var M = PP_M, b = $("pp-szinter").querySelector(":scope > .pp-tersav"), kesz = M.keszLett;
  M.epul = null; M.vissza = false; M.keszLett = false;
  if (csodaOssz() > M.lat) { if (kesz) M.keszLett = true; terJatszd(); return; }   /* közben is érkezett tégla */
  if (kesz) { hangVege(); terSav(false, true); return; }
  if (!b || !b.querySelector(".kbub-hely")) terSav(true);   /* a csapattárs téglája alatt nyitva maradt sávot nem cseréli ki a gyerek ujja alól */
}
function terUgor() {   /* a visszajátszás átugrása: rögtön a mostani állás */
  var M = PP_M; if (!terE() || !M.epul) return;
  clearTimeout(M.ora);
  if (!csodaAll(M.lat).kesz && csodaAll(M.hova).kesz) M.keszLett = true;
  M.lat = M.hova; terCsoda(csodaAll(M.lat).lepes, false); terSor(M.lat);
  terVege();
}
/* a csapattárs téglája, miközben a gyerek a téren van */
function terFrissit() { if (terE() && !PP_M.epul && !PP_M.megy && csodaOssz() > PP_M.lat) terJatszd(); }

/* ── a gyerek téglája ── */
function terBetesz() {
  if (!terE() || PP_M.megy) return;
  if (PP_M.epul) terUgor();   /* épp egy csapattárs téglája repült */
  if (!csodaBetesz()) { terSav(); return; }
  var M = PP_M;
  $("pp-tegla").textContent = teglaVan(ppTar());
  M.epul = "ter"; M.vissza = false; M.sajat = true; M.hova = csodaOssz();
  hangCsilla(); terLep();
}

/* ── az építő sáv a kép alján (ugyanaz a sáv, mint a saját romok alatt) ── */
function terSavBe(o) {
  var h = $("pp-szinter"), r = h.getBoundingClientRect();
  o.pont = [r.left + r.width / 2, r.top + r.height * .7];
  o.osztaly = "pp-bub pp-sav pp-tersav";
  var b = buborek(h, o); terSavHely(); return b;
}
function terSavHely() {
  var h = $("pp-szinter"), b = h.querySelector(":scope > .pp-tersav"); if (!b) return;
  b.style.left = h.clientWidth / 2 + "px"; b.style.top = h.clientHeight - b.offsetHeight - 6 + "px";
}
/* oldalra gördítve (álló telefon) az építő sáv marad; ami a kép egy pontjára mutatott, az helyet ad neki */
function terGordult() { var b = $("pp-szinter").querySelector(":scope > .kbub:not(.megy)"); if (b && !b.classList.contains("pp-tersav") && !PP_M.epul) terSav(true); }
function terSav(nema, most) {
  if (!terE()) return;
  var p = ppTar(), a = csodaAll(PP_M.lat), en = +p.teglaKozos || 0, o = { nema: nema };
  if (a.mind) {
    o.szoveg = most ? "Ez volt a " + a.cs.nev + "!" : a.cs.nev + ": " + a.cs.kesz.charAt(0).toLowerCase() + a.cs.kesz.slice(1);
    o.helyek = [{ nev: "Kik építették?", fn: terTablaNyit }];
  } else if (teglaVan(p)) {
    o.szoveg = en ? "Eddig " + en + " téglát tettél be." : a.db < CSODA_SOR ? "Mi lehetett itt?" : "Tegyél be te is egy téglát!";
    o.helyek = [{ nev: "🧱 Beteszem", fn: terBetesz }];
  } else {
    o.szoveg = "Vigyél végig egy pályát, és hozhatsz egy téglát!";
    o.helyek = [{ nev: "🐴 Pályát keresek", fn: ppTerkepre }];
  }
  terSavBe(o);
}
function terOregSzol() {
  if (!terE()) return;
  buborek($("pp-szinter"), { pont: ppPont(180, 532), szoveg: csodaAll(PP_M.lat).mind ? TER_OREG_KESZ : TER_OREG, koppint: function () {
    if (PP_PROBA) PP_PROBA.pariter = 1; else if (!P().bemutatva.pariter) { P().bemutatva.pariter = 1; ment(); }
    if (terE() && !PP_M.epul) terSav();
  } });
}
function terKoppint(e) {
  if (!terE() || PP_M.megy) return;
  if (PP_M.epul) { if (PP_M.vissza) terUgor(); return; }
  var tars = e.target.closest(".pp-tars"), f = e.target.closest(".pp-felhohely");
  if (e.target.closest(".pp-kotabla-jel")) { hangGomb(); terTablaNyit(); }
  else if (e.target.closest(".pp-oreg")) { hangGomb(); terOregSzol(); }
  else if (f) { hangGomb(); var r = f.getBoundingClientRect(); buborek($("pp-szinter"), { pont: ppPont(f.querySelector("circle").getAttribute("cx"), 270), szoveg: TER_FELHO, koppint: function () { terSav(true); } }); }
  else if (e.target.closest(".pp-en")) { hangGomb(); terNevhez(); }
  else if (tars) { var u = tars.querySelector(".pp-tars-ugro"); u.classList.remove("pp-ugrik"); void u.getBoundingClientRect(); u.classList.add("pp-ugrik"); hangGomb(); if (mentes.hang) mondd(tars.getAttribute("data-nev")); }
  else if (!$("pp-szinter").querySelector(":scope > .pp-tersav")) terSav(true);
}

/* 🏷️ a saját névcímke: haza az odúba, a névtáblához (becenev.js nevOduNyit). Egyenesen, nem a térképen át: onnan hosszú a séta hazáig */
function terNevhez() {
  clearTimeout(PP_M.ora); buborekZar($("pp-szinter"));
  PP_M = null; $("pp-szinter").innerHTML = "";
  NEV_HOVA = true;
  oduNyit("paripantisz");
}

/* ── a kőtábla közelről: akik ezt a csodát építették, véletlen sorrendben ── */
function terTablaNyit() {
  var h = $("pp-szinter"), regi = h.querySelector(".pp-lap"), a = csodaAll(csodaOssz());
  if (regi) regi.parentNode.removeChild(regi);
  var l = csodaReszt().filter(function (d) { return d.cs.indexOf(a.cs.id) >= 0; });
  var b = el("div", "pp-lap");
  b.innerHTML = '<div class="pp-kotabla" role="dialog" aria-label="' + a.cs.nev + '"><h2>' + a.cs.nev + '</h2><p>Együtt építettük!</p><div class="pp-epitok">' + l.map(function (d, i) {
    return '<div class="pp-epito"><svg viewBox="-82 -128 164 136" aria-hidden="true">' + csodaUniSVG("pp-e" + i, d, .72) + '</svg><b>' + bubVed(d.nev) + '</b></div>'; }).join("") +
    '</div><button type="button" class="pp-lap-zar">Szuper!</button></div>';
  b.addEventListener("click", function (e) { if (e.target === b || e.target.closest(".pp-lap-zar")) { hangGomb(); if (b.parentNode) b.parentNode.removeChild(b); if (terE() && !PP_M.epul) terSav(true); } });
  buborekZar(h); h.appendChild(b);
}
