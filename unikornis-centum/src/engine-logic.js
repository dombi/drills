/* ============ 8) JÁTÉK-LOGIKA ============ */
var J = null;

/* ── KAPU + DARABKORLÁT A PULTRÓL (2026-09-27; eredete: rendszerterv 6.4, a régi fix 12 órás kapu) ──
   A producer gyerekenként / csoportonként választja ki a kulcs-pályákat (overrides[id].kulcs = true)
   és a kapu óraszámát (kapuOrak, alap 12). Ha van kulcs-pálya: a többi (nem egyéni) pálya alszik, amíg
   a gyerek MINDEN kulcsot KERÜLŐ NÉLKÜL végig nem visz → ekkor kapuOrak órára minden nyílik, utána újra
   kell mind. 0 kulcs-pálya = nincs kapu, minden nyitva (ez az alap). Rejtett pálya nem lehet kulcs.
   Darabkorlát (overrides[id].korlat = N): egy szakaszban ennyiszer vihető végig a pálya (csak a VÉGIGVITT
   számít). Szakasz: kapus gyereknél a kapunyitástól a következő nyitásig; kapu nélkül a naptári nap. */
var KAPU_ALAP_ORAK = 12;
function kapuKulcsok() {
  var ki = [];
  egyeniPalyak().concat(PALYAK).forEach(function (pa) {
    if (!pa.hamarosan && palyaFelulir(pa.id).kulcs === true && !palyaRejtve(pa)) ki.push(pa.id);
  });
  return ki;
}
function kapuVan() { return kapuKulcsok().length > 0; }
function kapuMs() { var o = +FELULIR.kapuOrak; return (o >= 1 && o <= 168 ? o : KAPU_ALAP_ORAK) * 3600 * 1000; }
function kapuKulcsPalya(id) { return kapuKulcsok().indexOf(id) >= 0; }
function kapuNyitva() { var k = P().kapu; return !!(k && k.nyitvaEddig > Date.now()); }
function palyaZarva(pa) { if (nyitasPalyaAlszik(pa)) return true;   /* 🚪 újonc-menet: alvó liget, ill. a világító ligetben még nem ő jön (nyitas.js) */
  if (pa.szerszam || pa.polc) return false;   /* 🧰 szerszám-létra: lakat nélkül, a kapu sem zárja */
  if (pa.konyvtar) return !!ekLakat(pa);   /* 📚 Bagolykönyvtár: szárnyon belül sorban nyílnak, a 12 órás kapu nem zárja */
  return !pa.hamarosan && (!pa.egyeni || pa.teny) && kapuVan() && !kapuKulcsPalya(pa.id) && !kapuNyitva(); }   /* nem-kulcs egyéni pálya (4b): mindig nyitva — a 🌸 Neked szóló ösvényt viszont a kapu is zárja */
function kapuAllapot() { var k = P().kapu || {}; return { van: kapuVan(), kulcsok: kapuKulcsok(), orak: kapuMs() / 3600000, nyitva: kapuNyitva(), nyitvaEddig: k.nyitvaEddig || 0, kulcsKesz: k.kulcsKesz || {}, darab: korlatSzamlalo() }; }
/* egy kulcs-pálya kerülő nélküli teljesítése → élesítés; ha mind éles → nyílik a kapu.
   Ha a producer közben másik kulcs-készletet állított, a félkész élesítés elvész (újrakezdés).
   Visszaadja, hogy MOST nyílt-e ki (az ünneplő üzenethez). */
function kapuKulcsTeljesult(id) {
  var k = P().kapu || (P().kapu = alapKapu()), L = kapuKulcsok(), sig = L.slice().sort().join(",");
  if (!k.kulcsKesz || k.kulcsSig !== sig) { k.kulcsKesz = {}; k.kulcsSig = sig; }
  k.kulcsKesz[id] = true;
  if (L.every(function (x) { return k.kulcsKesz[x]; })) {
    k.nyitvaEddig = Date.now() + kapuMs();
    k.kulcsKesz = {};   /* legközelebb újra kell mind */
    return true;
  }
  return false;
}
/* ── darabkorlát ── */
function palyaKorlat(pa) { var n = +palyaFelulir(pa.id).korlat; return n >= 1 && n <= 99 ? Math.floor(n) : 0; }
function helyiNap() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
function korlatSzakasz() { return kapuVan() ? "k" + ((P().kapu || {}).nyitvaEddig || 0) : "d" + helyiNap(); }
function korlatSzamlalo() {
  var k = P().kapu || (P().kapu = alapKapu()), sz = korlatSzakasz();
  if (!k.darab || k.darab.szakasz !== sz) k.darab = { szakasz: sz, n: {} };   /* új szakasz → nulláról */
  return k.darab.n;
}
function palyaElfogyott(pa) { var n = palyaKorlat(pa); return !!n && !pa.hamarosan && (korlatSzamlalo()[pa.id] || 0) >= n; }
function korlatSzamol(id) { var c = korlatSzamlalo(); c[id] = (c[id] || 0) + 1; }
function elfogyottMondat() { return "Ügyes voltál, ezt " + (kapuVan() ? "most" : "ma") + " már eleget gyakoroltad! Nézd meg a többi ösvényt!"; }
function zarvaMondat() {
  var nevek = kapuKulcsok().map(function (id) { var p = palyaKeres(id); return p ? p.nev : id; });
  var lista = nevek.length > 1 ? nevek.slice(0, -1).join(", ") + " és " + nevek[nevek.length - 1] : nevek[0];
  return "Ez az ösvény most alszik. Járd végig kerülő nélkül: " + lista + ", és kinyílik az egész erdő!";
}

function palyaInditas(id) {
  var pa = palyaKeres(id);                          /* beépített vagy egyéni (4b) */
  if (!pa || pa.hamarosan) return;
  if (palyaZarva(pa) || palyaElfogyott(pa)) return;   /* zárt kapu (csak a kulcsok játszhatók) / elfogyott darabkorlát */
  if (!helyPalyaVissza(pa)) ligetJegyez(pa.piacHely ? "piac" : palyaLiget(pa));   /* pálya után ebbe a ligetbe tér vissza (ui.js); 🐴 közelkép-ház pályája: a közelképbe, a ház elé (hely.js) */
  var rovid = nyitasRovidElso(pa);                 /* 🚪 az újonc első pályája rövidebb: Rajt → 2 szakasz → küszöb (nyitas.js) */
  if (rovid) { var ra = pa.allomasok, rp = {}, rk; for (rk in pa) rp[rk] = pa[rk]; rp.allomasok = [ra[0], ra[1], ra[2], ra[ra.length - 1]]; pa = rp; }
  var maJelv = new Date().toISOString().slice(0, 10);   /* jelvény: Visszatérő – hány külön napon játszott */
  if (!P().napok) P().napok = {};
  if (!P().napok[maJelv]) { P().napok[maJelv] = 1; ment(); }
  if (pa.meres) { if (!P().meresNapok) P().meresNapok = {}; P().meresNapok[maJelv] = 1; }   /* jelvény: Hűséges inas */
  var allomasok = pa.allomasok.map(function (a) {
    var o = {}, k; for (k in (pa.alap || {})) o[k] = pa.alap[k];
    for (k in a) o[k] = a[k]; return o;
  });
  allomasok = nehezsegAlkalmaz(pa, allomasok);     /* producer nehézség-állítása (config.js) */
  if (pa.piac) allomasok = bkAllomasok(allomasok);  /* 🏪 újoncnak a róka blokkja az Erdő mélye után ébred (bolt-kep.js) */
  /* ── sorozat erre a futásra (7.2): a ✨-szorzó megszűnt; a sorozat már csak a tündérharmat +1-hez számít ── */
  var s = P().sorozat || (P().sorozat = { hossz: 0, utolsoPalya: null });
  if (id === s.utolsoPalya) { s.hossz = 0; s.utolsoPalya = null; }   /* farmolás-védelem: ugyanaz a pálya nem viszi tovább */
  var sorozatBan = (s.hossz >= 1);   /* ez a pálya sorozatban van (2. vagy további egymás után) */

  J = { palya: pa, allomasok: allomasok, allomasIdx: 0, feladat: null, feladatDb: 0, feladatKesz: 0,
        probak: 0, kerultKulcsok: {}, futoElsore: 0, futoOssz: 0, futoCsilla: 0, lepesSor: 0, beirt: "",
        kezCsend: 0, kezBeiras: false, keruloVolt: false, sorozatBan: sorozatBan, indultMs: Date.now(), rovid: rovid };
  if (pa.konyvtar) ekIndit();                       /* 📚 Bagolykönyvtár: pötty- és csapda-számlálók (konyvtar.js) */
  if (pa.vasar) vsIndit();                          /* 🧺 Tündérvásár: csapda-számláló, üres füzet (vasar.js) */
  $("kepernyo-jatek").classList.toggle("vs-mod", !!pa.vasar);
  $("kepernyo-jatek").classList.toggle("bk-mod", !!pa.piac);   /* 🏪 Tüske néni boltja: a bolt képe a buborékban (bolt-kep.js) */
  opMod(!!pa.szerszam || !!pa.polc);               /* 🧰 szerszám-létra + 📚 olvasó-polc: olvasópult-mód (szerszam-palya.js) */
  taMod(pa);                                         /* 🪟 tetőablakos házak: nincs ösvény, a pálya végig a ház képén (tetoablak.js) */
  taFelVissza();                                   /* 🧩 a félkész tárgy: a pálya onnan folytatódik, ahol a gyerek abbahagyta (tetoablak.js) */
  esemeny("palya_start", { palyaId: id });
  szolPalyaIndul(id);                              /* 🦄 új pályán járt: már nem újdonság (szol.js) */
  $("jatek-palyanev").textContent = pa.nev;
  $("jatek-csillampor").textContent = P().csillampor;
  $("szinpad").innerHTML = jelenetSVG(pa, mentes.leny);
  var mhT = pa.muhely && MR.LIGA[pa.muhely];   /* mérés-ligetek: a jelenet fölött fal, alatta padló (keskeny/magas kijelzőn) */
  $("szinpad").style.background = mhT ? "linear-gradient(" + mhT.fal1 + " 50%, " + mhT.padlo + " 50%)"
    : pa.belso ? blSzinpadHatter(pa.belso) : pa.konyvtar ? "linear-gradient(#f3e3cb 30%, #e3c29a 30%)" : (pa.vasar || pa.piac || pa.jelenet) ? "linear-gradient(#f9dcc0 40%, #eee4c8 40%)" : "";
  if (pa.belso) belsoIndul(); else osvenyIndul();   /* az unikornis a Rajtnál (osveny.js) · 🍄 a ház belsejében az ajtó előtt (belso.js) */
  $("bagoly-buborek").hidden = true;
  $("valaszter").style.visibility = "hidden";
  $("kerulo-gomb").style.display = "none";
  var tovabbMehet0 = tovabbMehetE();
  $("tovabb-megoldas-nelkul").hidden = !tovabbMehet0;
  $("tovabb-megoldas-nelkul-f").hidden = !tovabbMehet0;
  var szil = $("jatek-szilank"); if (szil) { szil.classList.toggle("halvany", J.keruloVolt); szil.hidden = !!pa.egyeni; }   /* egyéni pályán nincs égi szilánk */
  var szB = $("jatek-szorzo"); if (szB) szB.hidden = true;   /* a ✨ sorozat-szorzó megszűnt (7.2) */
  mutat("kepernyo-jatek");
  /* REJTETT ÖSVÉNY (🪟 tetőablakos házak: ta-mod · 📚 Bagolykönyvtár szerszám-létrái és olvasó-polcai: op-mod): a kép csak az első
     feladattal jelenik meg → NE várjunk a 400 ms-ra és az „Induljunk!” felolvasására, mert addig csak az üres háttér látszik
     (a producer, 12-12: „1–2 mp-ig csak a háttér”). Új rejtett-ösvényes mód is ide fusson: az osvenyRejtve()-t bővítsd. */
  if (osvenyRejtve()) { kovAllomas(); return; }
  /* ösvény-indító szöveg: a gyerekek únták a hosszú bevezetőt → csak ennyi (2026-09-14) */
  setTimeout(function () { (pa.belso ? belsoElore : function (k) { k(); })(function () { mondd("Induljunk!", function () { kovAllomas(); }); }); }, 400);   /* 🍄 16a: ha van újabb szoba, előbb átbújik a kis ajtón (belso.js) */
}
function kovAllomas() {
  J.allomasIdx++;
  var i = J.allomasIdx, a = J.allomasok[i];
  (J.palya.belso ? function (i, k) { belsoAllomasra(i, a.darab || 5, k); } : osvenyAllomasra)(i, function () {   /* az út görbéjén, a közös járással (osveny.js) · 🍄 belső: a mostani tárgy mellé (belso.js) */
    J.probak = 0; J.feladatKesz = 0; J.kerultKulcsok = {};
    J.allomasHibatlan = true;                 /* jelvény: „Hibátlan állomás" – egy hibás válasz kikapcsolja */
    J.allomasKerult = false; J.pottyLila = {};   /* volt-e kerülő ezen az állomáson (akkor nincs állomás-jutalom, lila a pipa); melyik pötty lila */
    var felmondosE = (a.tipus === "szambontas" || a.tipus === "szorzotabla-felmondas");
    J.feladatDb = felmondosE ? 1 : TA_DARAB[J.palya.id] ? TA_DARAB[J.palya.id]() : (a.darab || 5);
    /* állomás-szintű sorsolás: a „nehéz" állomás egy fókusz-számot kap az egész állomásra */
    J.allomasSzorzo = a.szorzo_keszlet ? veletlenElem(a.szorzo_keszlet) : null;
    J.lancKov = null;                         /* mérés: a félbemaradt kérdés-lánc nem folytatódik a következő állomáson */
    taPottyVissza();                          /* 🎯 a darts a megkezdett darabot is onnan folytatja, ahol abbamaradt (tetoablak.js) */
    if (J.palya.polc) polcFolytat();          /* 📚 olvasó-polc: kilépés után ugyanazon a napon ott folytatja (olvaso-polc.js) */
    $("kerulo-gomb").style.display = "block";
    ujFeladat();
  });
}
function ujFeladat() {
  var a = J.allomasok[J.allomasIdx];
  J.probak = 0; J.lepesSor = 0; J.lepesMezo = 0; J.lepesAktiv = false;
  if (J.lancKov) { J.feladat = J.lancKov; J.lancKov = null; J.feladat.sfFolytat = true; }   /* mérés: ugyanannak a feladatnak a következő kérdése (📓 a saját füzet lapja marad) */
  else if (a.tipus === "szambontas") J.feladat = GEN.szambontas(a);
  else if (a.tipus === "szorzotabla-felmondas") J.feladat = GEN["szorzotabla-felmondas"](a);
  else {
    var eff = a;
    if (a.szorzo_keszlet != null && J.allomasSzorzo != null) {
      eff = {}; for (var kk in a) eff[kk] = a[kk]; eff.szorzo = J.allomasSzorzo;
    }
    J.feladat = tenyCsempesz(eff, J.kerultKulcsok) || GEN[a.tipus](eff, J.kerultKulcsok);   /* 🌸 állomásonként ≤1 esedékes tény (teny.js) */
  }
  var f = J.feladat;
  /* mérés: az egységpár első előfordulásakor előbb a szemléltető mozgókép (meres-mozgo.js), utána a feladat;
     📚 könyvtár: a kocka első feladata előtt gyerekenként egyszer a bemutató (konyvtar-mozgo.js) */
  var tovabbF = function () { if (J && J.feladat === f) feladatMutat(f); };
  if (mkElottKell(f, tovabbF) || ekElottKell(f, tovabbF) || fpmElottKell(f, tovabbF)) { $("bagoly-buborek").hidden = true; return; }
  feladatMutat(f);
}
function feladatMutat(f) {
  J.parokKesz = 0; J.joVolt = null;
  sfFeladat(f);                              /* 📓 a saját füzet: új feladatnál tiszta lap; ahol nem kell, a tárgy sincs ott (sajat-fuzet.js) */
  oeTorol();                                 /* 🔎/✋ az előző feladat jelzései le (olvaso-ellenor.js) */
  if (!f.ek && $("ek-fuzet")) $("ek-fuzet").hidden = true;   /* 📓 a régi könyvtári pálya füzete ne maradjon a következő pálya kérdésén (2026-10-10) */
  tenyOraElo(f);                             /* 🌸 a rejtett óra ehhez a feladathoz (teny.js) */
  mKoppRejt(); J.kopp = null;                /* mérés: a koppintós kártya-panel csak a saját feladatánál látszik */
  bkRejt();                                  /* 🏪 a bolt képe is (bolt-kep.js) */
  jlRejt();                                  /* 🎬 a jelenet-motor képe is (jelenet.js — 🏡 Számcsalád, 🪜 Rokon-létra) */
  dobogoRejt();                              /* 🏆 a dobogó is (dobogo.js) */
  $("bagoly-buborek").hidden = false;
  $("buborek-cim").hidden = true;
  $("buborek-feladat").hidden = false;
  kvHaza();                                  /* ▢ az előző feladat négyzete vissza a helyére, mielőtt a kártya újraíródik */
  $("buborek-feladat").innerHTML = kvKartya(f.kartyaHTML || kiiras(f.szoveg));
  $("felmond-lista").hidden = true; $("felmond-lista").innerHTML = "";
  $("felmond-megvan").hidden = true;
  if (FB.aktiv) bontasEloElhallgat();
  $("pipa-sor").hidden = true;
  $("hallgat-e").hidden = true; $("hallgat-f").hidden = true;
  $("bontas-kesz-gomb").hidden = true;
  $("valaszter").style.visibility = "visible";
  $("visszajelzes").textContent = ""; $("visszajelzes").className = "visszajelzes";
  $("visszajelzes-f").textContent = ""; $("visszajelzes-f").className = "visszajelzes";
  var tovabbMehet = tovabbMehetE();
  $("tovabb-megoldas-nelkul").hidden = !tovabbMehet;
  $("tovabb-megoldas-nelkul-f").hidden = !tovabbMehet;
  if (f.csalad === "felmondas") {
    if (J.palya.belso) belsoBontasIndul(f.N);   /* 🌳 a tölgyben N bogár ül a darab mellett (belso.js) */
    $("valasz-egyenkent").hidden = true;
    $("valasz-felmondas").hidden = false;
    $("bontas-lepes").hidden = true;
    $("szambillentyuzet").hidden = true;
    $("beiro-doboz").hidden = true;
    var felKn = felmondKezNelkulE();
    $("mondom-bontas-gomb").style.display = (beszedTamogatott && !felKn) ? "" : "none";
    $("mondom-bontas-gomb").textContent = felmondMondomSzo();
    $("halld-ujra-f").style.display = beszedTamogatott ? "" : "none";
    var bbUj = $("bontas-beiras");
    bbUj.textContent = "⌨ Beírom lépésenként";
    bbUj.style.display = beszedTamogatott ? "" : "none";
    if (!beszedTamogatott || mentes.valaszmod === "beiras") { mondd(f.felolvas, function () { if (J && J.feladat === f && !f.tovabbMent) bontasLepesNyit(); }); return; }
    if (felKn) { felmondKezNelkulKor(); return; }
  } else {
    $("valasz-felmondas").hidden = true;
    $("valasz-egyenkent").hidden = false;
    renderPottyok(); beiroReset();
    if (f.polc) { figyelStop(); polcMutat(f); return; }                                         /* 📚 olvasó-polc: olvasópult + beírás / kártyák (olvaso-polc.js) */
    if (f.bolt) { figyelStop(); bkMutat(f); mondd(f.felolvas); return; }                       /* 🏪 Tüske néni boltja: érmék, szalag, pecsét a képen (bolt-kep.js) */
    if (f.jelenet) { figyelStop(); jelenetMutat(f); return; }                                  /* 🎬 receptes pálya képe (jelenet.js; a felolvasást ő indítja) */
    if (f.csalad === "koppint") { figyelStop(); mKoppMutat(f); mondd(f.felolvas); return; }   /* mérés: koppintós kártyák (meres.js) */
    if (f.csalad === "dobogo") { figyelStop(); szMutat(f); return; }                           /* 🧰 szerszám-létra: olvasópult + 🏆 dobogó */
    var bmz = $("beiro-mezo"); if (bmz) bmz.maxLength = beirMax();
    $("beiro-doboz").classList.toggle("hosszu", beirMax() > 3);   /* mérés: 6 jegyű válasz is beírható */
    J.kezCsend = 0; J.kezBeiras = false;
    if (f.csalad === "maradekos") maradekosBekosd();
    if (kezNelkulE()) { kezNelkulModUI(); kezNelkulKor(); return; }
    modBeallit();
    kvSync();                                  /* ▢ a négyzet a „?” helyére (ha a doboz már látszott, a figyelő nem szól) */
  }
  mondd(f.felolvas, function () { tenyOraIndit(f); });   /* 🌸 az óra a felolvasás végén indul */
}
/* bontás: átváltás a VÁLASZ (hallgatás) állapotra */
function frissitMegvan() {
  var rows = lepesSorok(), minta = lepesMintaDb(), kesz = J.lepesSor || 0, p = "";
  for (var i = 0; i < rows; i++) {
    var cls = i < minta ? "minta" : (i < kesz ? "zold" : (i === kesz ? "most" : ""));
    p += '<i class="' + cls + '"></i>';
  }
  var teMar = Math.max(0, kesz - minta), teOssz = rows - minta;
  $("felmond-megvan").innerHTML = minta + " minta · " + teMar + " / " + teOssz +
    " sort te töltesz ki <span class=\"pontok\">" + p + "</span>";
}
function bagolyMondat(txt, kep) {   /* kep: egy szereplő rajza (pl. Tüske néni) a mondat elé */
  var b = $("bagoly-mondat");
  b.textContent = txt; if (kep) b.insertAdjacentHTML("afterbegin", kep + " "); b.hidden = false;
  clearTimeout(bagolyMondat._t);
  bagolyMondat._t = setTimeout(function () { b.hidden = true; }, 2200);
}
function csillagRepul(honnanEl) {
  var cel = $("jatek-csillampor");
  if (!cel || !honnanEl) return;
  var r1 = honnanEl.getBoundingClientRect(), r2 = cel.getBoundingClientRect();
  var s = el("div", "repulo-csillag", "✨");
  s.style.left = (r1.left + r1.width / 2) + "px";
  s.style.top = (r1.top + 20) + "px";
  document.body.appendChild(s);
  requestAnimationFrame(function () {
    s.style.left = (r2.left + r2.width / 2) + "px";
    s.style.top = (r2.top + r2.height / 2) + "px";
    s.style.transform = "scale(.4)"; s.style.opacity = "0.2";
  });
  setTimeout(function () { s.remove(); }, 950);
}
function renderPottyok() {
  var box = $("haladas-pottyok"); box.innerHTML = "";
  box.style.display = J.palya.belso ? "none" : "";   /* 🍄 a ház belsejében a szentjánosbogarak mutatják (tervlap 1A) */
  for (var i = 0; i < J.feladatDb; i++)
    box.appendChild(el("span", "potty" + (i < J.feladatKesz ? (J.pottyLila && J.pottyLila[i] ? " kesz lila" : " kesz") : (i === J.feladatKesz ? " most" : ""))));
}
/* ── lépésenkénti beírás segédei (2026-09-14) ──────────────────────────────
   Az 1. és 2. sor MINTA (készen adva, az irány megmutatása); onnantól a sorban
   csak a művelet jele marad, minden számot a gyerek ír be, balról jobbra.
   A megoldó-ellenőrzés ugyanaz; csak a megjelenés változott. */
function lepesSorok() { return (J.feladat.felmod === "szorzotabla") ? 10 : (J.feladat.N + 1); }
function lepesMintaDb() { return Math.min(2, lepesSorok() - 1); }   /* mindig marad legalább 1 megoldandó sor */
function lepesErtekek(i) {
  var N = J.feladat.N;
  if (J.feladat.felmod === "szorzotabla") { var k = i + 1; return [k, N, k * N]; }
  return [i, N - i, N];               /* bontás: bal + jobb = N (az eredmény is beírandó) */
}
function lepesJelek() { return (J.feladat.felmod === "szorzotabla") ? ["×", "="] : ["+", "="]; }
function lepesSorSzoveg(i) {
  var e = lepesErtekek(i), j = lepesJelek();
  return e[0] + " " + j[0] + " " + e[1] + " " + j[1] + " " + e[2];
}
/* egy sor DOM-ban: minta/kész → kiírt számok; aktív → igazi beíró-mezők (fizikai
   billentyűzet, Enter ellenőrzi az egész sort); jövő → üres helyőrzők */
function lepesSorEl(allapot, ertekek, jelek) {
  var sorEl = el("div", "felmond-sor " + allapot);
  for (var b = 0; b < ertekek.length; b++) {
    if (b > 0) sorEl.appendChild(el("span", "jel", jelek[b - 1]));
    if (allapot === "pelda" || allapot === "kesz") {
      sorEl.appendChild(el("span", "dob", "" + ertekek[b]));
    } else if (allapot === "most") {
      var inp = document.createElement("input");
      inp.className = "dob-be"; inp.type = "text"; inp.inputMode = "numeric";
      inp.setAttribute("maxlength", "3"); inp.setAttribute("aria-label", "beírómező");
      inp.setAttribute("data-idx", b);
      inp.setAttribute("data-jegy", String(ertekek[b]).length);   /* hány számjegy a jó válasz → csak utána ugrik */
      inp.addEventListener("input", lepesInputAdvance);
      sorEl.appendChild(inp);
    } else {
      sorEl.appendChild(el("span", "ub", ""));   /* jövő: üres helyőrző */
    }
  }
  if (allapot === "pelda") sorEl.appendChild(el("span", "tag", "minta"));
  else if (allapot === "kesz") sorEl.appendChild(el("span", "pipa", ""));
  return sorEl;
}
function renderFelmondLista(sor) {
  var box = $("felmond-lista"); box.innerHTML = "";
  var rows = lepesSorok(), minta = lepesMintaDb(), jelek = lepesJelek();
  for (var i = 0; i < rows; i++) {
    var allapot = i < minta ? "pelda" : (i < sor ? "kesz" : (i === sor ? "most" : "jovo"));
    box.appendChild(lepesSorEl(allapot, lepesErtekek(i), jelek));
  }
}
/* egy számjegy beírása után: ha a mező megkapta a kellő számjegyet (kétjegyűnél
   2-t), ugrás a következő mezőre; az utolsó mező kitöltésekor a sor ellenőrzése */
function lepesInputAdvance(e) {
  var inp = e.target;
  inp.value = inp.value.replace(/[^0-9]/g, "").slice(0, 3);
  inp.classList.remove("hibas");
  var kell = parseInt(inp.getAttribute("data-jegy"), 10) || 1;
  if (inp.value.length < kell) return;
  var mezok = $("felmond-lista").querySelectorAll(".felmond-sor.most .dob-be");
  var idx = parseInt(inp.getAttribute("data-idx"), 10);
  if (idx < mezok.length - 1) { var kov = mezok[idx + 1]; mezoFokusz(kov); }
  else bontasSorEllenoriz();
}
/* Fókuszáljunk AZONNAL (a legtöbb böngésző elfogadja → nincs elcsúszás gyors
   gépelésnél) ÉS késleltetve is (tartalék: egyes böngészők az `input` eseményen
   belüli focus()-t figyelmen kívül hagyják, ettől „nem ugrott" a mező). */
function mezoFokusz(el) {
  if (!el) return;
  try { el.focus(); el.select && el.select(); } catch (e) { /* csendes: csak a kurzor helye */ }
  setTimeout(function () { try { el.focus(); el.select && el.select(); } catch (e) { /* csendes: csak a kurzor helye */ } }, 0);
}
/* az aktív sor összes mezőjének ellenőrzése (auto az utolsó mezőnél, vagy Enter) */
function bontasSorEllenoriz() {
  var mezok = $("felmond-lista").querySelectorAll(".felmond-sor.most .dob-be");
  if (!mezok.length) return;
  var ertekek = lepesErtekek(J.lepesSor), rows = lepesSorok(), i, ures = -1;
  for (i = 0; i < mezok.length; i++) { mezok[i].classList.remove("hibas"); if (mezok[i].value === "" && ures < 0) ures = i; }
  if (ures >= 0) {
    mezoFokusz(mezok[ures]);
    $("visszajelzes-f").className = "visszajelzes";
    $("visszajelzes-f").textContent = "Írd be a hiányzó számot!";
    return;
  }
  var jo = true, elsoHibas = -1;
  for (i = 0; i < mezok.length; i++) {
    if (parseInt(mezok[i].value, 10) !== ertekek[i]) { jo = false; mezok[i].classList.add("hibas"); if (elsoHibas < 0) elsoHibas = i; }
  }
  if (jo) {
    J.mezoHiba = 0; hangCsilla();
    $("visszajelzes-f").textContent = ""; $("visszajelzes-f").className = "visszajelzes";
    J.lepesSor++;
    if (J.palya.belso) belsoAtrop(J.lepesSor);   /* 🌳 egy bogár átröppen */
    if (J.lepesSor >= rows) { felmondSiker(); return; }
    bontasLepesMutat();
  } else {
    J.mezoHiba = (J.mezoHiba || 0) + 1;
    hangHiba();
    var mostRow = $("felmond-lista").querySelector(".felmond-sor.most");
    if (mostRow) { mostRow.classList.remove("razas"); void mostRow.offsetWidth; mostRow.classList.add("razas"); }
    $("visszajelzes-f").className = "visszajelzes rossz";
    $("visszajelzes-f").textContent = (J.mezoHiba >= 2) ? ("A jó sor: " + lepesSorSzoveg(J.lepesSor)) : "Nézd meg még egyszer!";
    for (i = 0; i < mezok.length; i++) { mezok[i].value = ""; mezok[i].classList.remove("hibas"); }
    mezoFokusz(mezok[0]);                             /* tiszta lappal, az első mezőtől */
  }
}
function modBeallit() {
  var beiras = (mentes.valaszmod === "beiras") || !beszedTamogatott;
  $("mondom-gomb").style.display = (beszedTamogatott && !beiras) ? "" : "none";
  $("beiras-valt").style.display = beszedTamogatott ? "" : "none";
  $("beiras-valt").textContent = beiras ? "🎤 Inkább mondom" : "⌨ Inkább beírom";
  $("szambillentyuzet").hidden = true;             /* a képernyős számgrid megszűnt – üres négyzet van helyette */
  if (J && J.feladat && J.feladat.csalad === "maradekos") {
    $("beiro-doboz").hidden = true;
    maradekosBeirosMod(beiras);
  } else {
    $("beiro-doboz").hidden = !beiras;
    if (beiras) beiroReset();
  }
}
function beiroReset() { J.beirt = ""; if ($("beiro-kijelzo")) $("beiro-kijelzo").textContent = ""; if ($("beiro-mezo")) $("beiro-mezo").value = ""; }
function billentyuzetEpit() {
  var box = $("szambillentyuzet"); box.innerHTML = "";
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0", "✓"].forEach(function (k) {
    var b = el("button", (k === "⌫" || k === "✓") ? "spec" : "", k);
    b.addEventListener("click", function () {
      hangGomb();
      if (k === "⌫") J.beirt = J.beirt.slice(0, -1);
      else if (k === "✓") { billentyuBekuld(); return; }
      else if (J.beirt.length < beirMax()) { J.beirt += k; tenyOraAll(); }
      $("beiro-kijelzo").textContent = J.beirt;
    });
    box.appendChild(b);
  });
}
function billentyuBekuld() {
  if (J.feladat.csalad === "felmondas") { bontasSorEllenoriz(); return; }
  if (J.feladat.csalad === "maradekos") { maradekosBekuld(); return; }
  if (J.feladat.csalad === "koppint") return;
  if (J.beirt === "") return;
  var v = parseInt(J.beirt, 10);
  J.beirt = ""; $("beiro-kijelzo").textContent = "";
  if ($("beiro-mezo")) $("beiro-mezo").value = "";
  ertekel(v);
}
/* üres négyzet (2026-09-18): a fizikai billentyűzetet a fenti document-keydown kezeli
   (magyar-kiosztás-biztos). Ez a mező CSAK a tabletet szolgálja: a négyzetre koppintva
   feljön a rendszer-számbillentyűzete, és ide gépel; onnan tükrözzük a kijelzőre. */
function bekotUresNegyzet() {
  var mezo = $("beiro-mezo"), box = $("beiro-box");
  if (mezo) {
    mezo.addEventListener("input", function () {
      J.beirt = mezo.value.replace(/[^0-9]/g, "").slice(0, beirMax());
      if (J.beirt) tenyOraAll();                 /* 🌸 az első számjegy megállítja a rejtett órát */
      mezo.value = J.beirt;
      $("beiro-kijelzo").textContent = J.beirt;
    });
    mezo.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); billentyuBekuld(); }
    });
  }
  if (box) {
    box.addEventListener("click", function () {
      /* csak érintőn kérjük a rendszer-billentyűzetet; egéren a fizikai billentyűzet megy */
      try { if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) $("beiro-mezo").focus(); } catch (e) { /* csendes: csak a kurzor helye */ }
    });
  }
}
/* egy rossz válasz könyvelése — közös a szóbeli válasznak (ertekel) és a koppintós feladatoknak (meres.js mKoppRossz,
   konyvtar.js ekKoppRossz): próbaszám, az állomás már nem hibátlan, sorozat megszakad, napló, hiba-hang.
   A visszajelzés (mit mond, mit mutat) és a mentés a hívó dolga. */
function rosszValaszKonyvel(f, cimke) {
  meresTanulNez(f, false);                   /* mérés: „Tanultam belőle” figyelése (meres.js); más feladatnál nem csinál semmit */
  J.probak++;
  J.pottyHibas = true;                       /* 📚 a pötty már nem önálló (a csíkon és a közös végképernyőn lila) */
  J.allomasHibatlan = false;                 /* egy hibás válasz → az állomás már nem hibátlan */
  streakLep(false);
  naplozz(f.naplo, false, cimke);
  hangHiba();
  if (J.palya && J.palya.belso && typeof belsoRossz === "function") belsoRossz();   /* 🐈‍⬛ a ház halk jelzése (a réten Bogyó füle rezzen; nincs csúfolás) */
  sfRossz(f);                                /* 📓 2 rossz válasz egy írásbeli méretű feladaton: a füzet-tárgy egyszer megbillen */
}
/* ── a jó válasz könyvelése (mentésbe megy; a képernyőn semmi). Az ertekel hívja, a mini világokban az eloreKonyvel ── */
function joKonyvel(f, elsore, valasz) {   /* vissza: hány ✨ járt */
  naplozz(f.naplo, elsore, valasz);
  J.futoOssz++; if (elsore) J.futoElsore++;
  streakLep(elsore);
  var jar = (J.probak >= 2 || f.vezet) ? jutalom("tipp") : jutalom("feladat");   /* tipp / végigvezetés után 1, egyébként 1+szint (7.1a) */
  P().csillampor += jar; J.futoCsilla += jar;
  return jar;
}
function pottyKesz(f) {
  (J.bktP || (J.bktP = [])).push(!(J.pottyHibas || f.vezet || f.vegigVolt)); J.pottyHibas = false;   /* 📚 pöttyönként: önálló (arany) vagy segítséggel (lila) */
  J.feladatKesz++;
}
function joSzamlal(f, elsore) {   /* jelvény-számlálók */
  if (!P().jelvSzam) return;
  if (mentes.valaszmod === "beszed") P().jelvSzam.beszedFeladat = (P().jelvSzam.beszedFeladat || 0) + 1;
  if (J.probak >= 2) P().jelvSzam.kuzdottGyozelem = 1;
  if (f.naplo && /^meres-/.test(f.naplo.tipus || "")) meresJelvSzamol(f, elsore);   /* mérés-jelvények (meres.js) */
}
/* 🧩 ELŐRE KÖNYVELÉS (12-28; a producer: „a félkész tárgy is maradjon meg”) — a mini világokban az állomás utolsó jó válasza után még
   sokáig megy a jelenet („Tedd a helyére!”, „Kész a …!”, lefekvés). Aki közben kilép vagy bezárja a lapot, annak se vesszen el semmi:
   minden, ami a mentésbe megy, már a jó válasz pillanatában beíródik (a kép-motor jlJo-ja hívja): a ✨, az állomás, a félkész tárgy; az utolsó
   állomáson az egész pályavég (kész tárgy, 💧, 🧱). A jelenet és a kiírások a régi helyükön maradnak: az ertekel, az allomasKesz és a
   palyaVege ilyenkor már csak mutat, és semmi nem könyvelődik kétszer (J.elore · J.allKonyvelt · J.vegeK). */
function eloreKonyvel(f) {
  var vege = taAllomasVege();   /* 🎯 a dartsnál az állomás közben is: minden feladat a jó válasz pillanatában íródik be (taPottyonkent, tetoablak.js) */
  if (!taModE() || (!vege && !taPottyonkent()) || (f.lanc && f.lanc.length) || J.joVolt === f) return;
  var E = { f: f, elsore: J.probak === 0 && !f.vezet, jelv: [] };
  J.joVolt = f; J.elore = E; J.jelvVar = E.jelv;   /* jelvVar: az új jelvény beíródik, de csak a jelenet után szólunk róla (badges.js) */
  try {
    E.jar = joKonyvel(f, E.elsore, f.helyes);
    pottyKesz(f); taPottyMent(); joSzamlal(f, E.elsore);
    E.drop = dropProbal(0.15);
    jelvenyEllenoriz();
    if (vege) { allomasKonyvel(); if (J.allomasok[J.allomasIdx].cel) palyaKonyvel(); }
  } finally { J.jelvVar = null; ment(); }
}
/* a talált tárgy és az új jelvény híre, egyszer: a jelenet után, a pálya végén, vagy ha közben kilép */
function eloreSzol() {
  var E = J && J.elore; if (!E || E.szolt) return;
  E.szolt = true; dropUnnepel(E.drop); if (E.jelv.length) jelvenySzol(E.jelv);
}
function kovetkezoFeladat(f) { if (f.tovabbMent) return; f.tovabbMent = true; if (J.feladatKesz >= J.feladatDb) allomasKesz(); else ujFeladat(); }
function ertekel(valasz) {
  var f = J.feladat;
  if (f.vsKesz) return;                        /* 🧺 vásár: a jó válasz után (füzet-írás / Tovább-várás) nem értékelünk újra */
  if (f.polc && !f.atugrott && polcZar(f)) return;            /* 📚 olvasó-polc: amíg a 🔎 kérdés-keret vár, nem lehet válaszolni */
  var elo = J.elore && J.elore.f === f && !J.elore.mutatva ? J.elore : null;   /* 🧩 mini világ: ez a válasz már könyvelve van, itt csak a kiírása jön */
  if (J.joVolt === f && !elo) return;          /* a jó válasz után a továbblépésig nincs második értékelés (dupla Enter / beszéd + gomb → dupla jutalom, kihagyott feladat — próbacsapat 2026-10-10) */
  var mar = (f.csalad === "maradekos");
  var helyesE = mar ? (valasz.h === f.helyes.h && valasz.m === f.helyes.m) : (valasz === f.helyes);
  if (helyesE) {
    J.joVolt = f; if (elo) elo.mutatva = true;
    var elsore = elo ? elo.elsore : (J.probak === 0 && !f.vezet);   /* mérés: a végigvezetett lépés nem „elsőre jó” */
    if (f.polc) { polcVezetJo(f); polcJo(f, elsore); }   /* 📚 olvasó-polc: lift / láda / folytatás, mielőtt a láncot nézzük (olvaso-polc.js) */
    var jar = elo ? elo.jar : joKonyvel(f, elsore, mar ? (valasz.h + "m" + valasz.m) : valasz);
    if (!f.atugrott && !f.sajatHang) { hangJo(); hangCsilla(); }   /* sajatHang: a hely a saját „jó válasz” hangját már megszólaltatta (Kincstár) */
    $("jatek-csillampor").textContent = P().csillampor;
    $("visszajelzes").className = "visszajelzes jo";
    $("visszajelzes").textContent = mar
      ? ("Ez az! " + f.helyes.h + " maradék " + f.helyes.m + "  (+" + jar + " ✨)")
      : ((f.ek ? ekDicser(f, elsore) : f.polc ? polcDicser(f, elsore) : f.vs ? vsDicser(f, elsore) : "Ez az!") + " " + (f.joKiir != null ? f.joKiir : f.helyes) + "  (+" + jar + " ✨)");
    if (mar) maradekosKitolt(true);
    figArc("ujjong");                          /* 🎨 a szereplők ujjonganak (figurak.js) */
    if (f.hianyzo) bujJo();                    /* 🐭 Cincin előugrik a számmal (bujocska.js) */
    if (!f.atugrott) osvenyOrom();             /* az unikornis örömében ugrik egyet (osveny.js) */
    csillagRepul($("bagoly-buborek"));
    if (f.ek && !f.atugrott) ekFuzetJo(f);                    /* 📚 könyvtár: több lépéses pöttynél a lépés beíródik a füzetbe (konyvtar-fuzet.js) */
    if (elo) { /* a pötty már kész */ }
    else if (f.lanc && f.lanc.length) {        /* mérés: a lánc következő kérdése ugyanennek a feladatnak a része (nem új pötty) */
      J.lancKov = f.lanc[0];
      if (f.lanc.length > 1) J.lancKov.lanc = f.lanc.slice(1);
    } else {
      pottyKesz(f); taPottyMent(); if (f.ek) ekPottyKesz();
      if (J.palya.belso) belsoBogar(J.feladatKesz);   /* 🍄 egy szentjánosbogár beröppen (belso.js) */
    }   /* 📚 könyvtár: a pötty kész (elsőre jó-e → kocka-nap) */
    if (!elo) { joSzamlal(f, elsore); dropUnnepel(dropProbal(0.15)); jelvenyEllenoriz(); }
    else if (!J.vegeK) eloreSzol();            /* a pálya végén az eredménylap szól róla */
    ment();
    var Jmost = J;
    var tovabb = function () { if (J && J === Jmost && J.feladat === f) kovetkezoFeladat(f); };   /* közben kilépett / új pályát indított: a késleltetett lépés ne fusson az új pályán */
    if (f.atugrott) { tovabb(); return; }        /* ⏭️ a producer próba-gombja (atugras.js) */
    if (f.vs && vsJoTovabb(f, tovabb)) return;   /* 🧺 vásár: a megoldás a füzetbe, és a füzet a „Tovább ▶” gombig marad (vasar.js) */
    var fv = f.fuzetVar || 0; f.fuzetVar = 0;   /* 📓 könyvtár: a füzet kész lapja beíródik, mielőtt továbblépünk (konyvtar-fuzet.js) */
    if (f.utoMondat) { var um = f.utoMondat; f.utoMondat = null; figyelStop(); setTimeout(function () { mondd(ekKiejt(um), fv ? function () { setTimeout(tovabb, EKF_NEZI); } : tovabb); }, Math.max(500, fv)); }   /* 📚 könyvtár: magyarázó mondat a jó válasz után */
    else setTimeout(tovabb, Math.max(f.hianyzo ? 1300 : 900, fv));   /* 🐭 bújós feladatnál a mozdulat végigér */
  } else {
    if (f.vs && vsResz(f, valasz)) return;     /* 🧺 vásár: részeredmény = „jó lépés”, nem hiba (vasar.js) */
    if (!mar && (f.ek || f.oe) && oeJelzes(f, valasz, kezNelkulUjra)) { ment(); return; }   /* 🔎/✋ köztes szám vagy másik mennyiség: nem hiba, csak jelzés — nem fogy próba (olvaso-ellenor.js) */
    rosszValaszKonyvel(f, mar ? (valasz.h + "m" + valasz.m) : valasz);
    $("visszajelzes").className = "visszajelzes rossz";
    if (mar) {
      maradekosKitolt(false);
      if (J.probak === 1) { $("visszajelzes").textContent = "Nem talált. Próbáld újra!"; mondd("Nem talált. Próbáld újra!", maradekosUjra); }
      else { $("visszajelzes").textContent = "💡 " + f.tipp; mondd(f.tipp, maradekosUjra); }
    } else if (f.vs) {
      vsHiba(f, valasz);                      /* 🧺 vásár: 1. → csapda-mondat, 2. → (mozgókép) + lépésenként (vasar.js) */
    } else if (f.polc) {
      polcHiba(f, valasz);                    /* 📚 olvasó-polc: konkrét tipp → 🛗 lift → végigvezetés (olvaso-polc.js) */
    } else if (f.ek) {
      ekHiba(f, valasz);                      /* 📚 könyvtár: 1. → csapda-mondat, 2. → végigvezetés „Mit kérdeznek?”-kel (konyvtar.js) */
    } else if (f.vegig && !f.vezet) {
      meresVegigvezet(f, valasz);             /* mérés, szöveges: lépésenkénti végigvezetés (meres.js) */
    } else if ((f.mk || f.mkk || f.mkd) && J.probak === 1) {
      mkHiba(f, valasz);                      /* mérés, átváltás / „Mennyi hiányzik?” / „Mennyivel több?”: mozgókép a feladat számaival, aztán újra (meres-mozgo.js) */
    } else {
      var hi = f.hianyzo;                     /* 🐭 bújós feladat: a kérdés a levél mögötti szám (próbacsapat, 2026-10-10) */
      if (J.probak === 1 && hi && valasz === hi.c) { $("visszajelzes").textContent = "Ez az eredmény. Melyik szám bújt el?"; mondd("Ez az eredmény. Melyik szám bújt el?", kezNelkulUjra); }
      else if (J.probak === 1 && hi) { $("visszajelzes").textContent = "Nem " + valasz + ". Melyik szám bújt el? Nézd meg még egyszer!"; mondd("Nem talált. Melyik szám bújt el?", kezNelkulUjra); }
      else if (J.probak === 1) { $("visszajelzes").textContent = "Nem " + valasz + ". Nézd meg még egyszer!"; mondd("Nem talált. Próbáld újra!", kezNelkulUjra); }
      else { $("visszajelzes").textContent = "Semmi baj! Nézd: " + (f.megoldas || (f.keplet + " = " + f.helyes)); mondd(f.tipp, kezNelkulUjra); }   /* a nyers „✘ 7 + 3 = 10” szidásnak hatott */
    }
    figArc("gondol");                          /* 🎨 rossz válasznál a szereplők gondolkodnak, nem szomorúak (figurak.js) */
    if (f.hianyzo) bujRossz();                 /* 🐭 Cincin kikukucskál, megrázza a fejét, visszabújik (bujocska.js) */
    ment();
  }
}
/* ── maradékos osztás segédfüggvények (mi-maradt pálya) ── */
function maradekosBekosd() {
  var mh = document.getElementById("mar-h"), mm = document.getElementById("mar-m");
  if (!mh || !mm) return;
  function szur(e) { e.target.value = e.target.value.replace(/[^0-9]/g, "").slice(0, 2); }
  mh.addEventListener("input", szur);
  mm.addEventListener("input", szur);
  mh.addEventListener("input", function () { if (mh.value.length >= 2) mezoFokusz(mm); });
  mh.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); maradekosBekuld(); }
    else if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); mezoFokusz(mm); }
  });
  mm.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); maradekosBekuld(); }
    else if (e.key === "Tab" && e.shiftKey) { e.preventDefault(); mezoFokusz(mh); }
  });
}
function maradekosBeirosMod(aktival) {
  var mh = document.getElementById("mar-h"), mm = document.getElementById("mar-m");
  if (!mh || !mm) return;
  mh.readOnly = !aktival; mm.readOnly = !aktival;
  if (aktival) { mh.value = ""; mm.value = ""; mezoFokusz(mh); }
}
function maradekosKitolt(jo) {
  var mh = document.getElementById("mar-h"), mm = document.getElementById("mar-m");
  if (!mh || !mm) return;
  if (jo) {
    mh.value = J.feladat.helyes.h; mm.value = J.feladat.helyes.m;
    mh.className = "mar-mezo jo"; mm.className = "mar-mezo mar-m-off jo";
    mh.readOnly = true; mm.readOnly = true;
  } else {
    mh.classList.add("rossz"); mm.classList.add("rossz");
    setTimeout(function () {
      mh.classList.remove("rossz"); mm.classList.remove("rossz");
      mh.value = ""; mm.value = "";
    }, 500);
  }
}
function maradekosUjra() {
  var mh = document.getElementById("mar-h");
  if (mh && !mh.readOnly) mezoFokusz(mh);
}
function maradekosBekuld() {
  var mh = document.getElementById("mar-h"), mm = document.getElementById("mar-m");
  if (!mh || !mm) return;
  var vh = mh.value.trim(), vm = mm.value.trim();
  if (vh === "" || vm === "") {
    if (vh === "") mezoFokusz(mh); else mezoFokusz(mm);
    return;
  }
  ertekel({ h: parseInt(vh, 10), m: parseInt(vm, 10) });
}
/* hibás válasz után kézmentes pályán: pittyentés + újra figyelés (máshol no-op) */
function kezNelkulUjra() {
  if (!kezNelkulE()) return;
  beep(1046, 0.1, "sine", 0, 0.16);
  setTimeout(kezNelkulFigyel, 240);
}
/* ═══════════════════════════════════════════════════════════════════════════════
   A „MONDD EL A BONTÁST" FELADAT ELFOGADÁSI SZABÁLYA
   ═══════════════════════════════════════════════════════════════════════════════
   A gép ad egy N számot (1 ≤ N ≤ 10). A gyereknek EGYBEN, EGYFOLYTÁBAN,
   LENTRŐL FÖLFELÉ fel kell mondania N minden bontását:

        0 + N,  1 + (N−1),  2 + (N−2),  … ,  N + 0        →  összesen N+1 sor

   Csak a KIMONDOTT SZÁMOK és a SORRENDJÜK számít. Minden más szó – „meg",
   „plusz", „és", „hozzá", „egyenlő", „az", „lesz", „is", szünet, vessző –
   figyelmen kívül marad (a szamokKinyer() eleve csak a számokat szedi ki).

   EGY SOR elfogadható alakjai (a gyerek szabadon választ, soronként külön):
        „nulla meg öt"              →  csak a két tag              →  [0, 5]
        „nulla meg öt az öt"        →  két tag + kimondott összeg  →  [0, 5, 5]
        „nulla plusz öt egyenlő öt" →  bármilyen kötőszóval        →  [0, 5, 5]
   A kimondott összeg (mindig N) elhagyható, soronként vegyesen is.

   A teljes felmondás AKKOR JÓ, ha a kimondott számlista pontosan ez:
        i = 0 … N-re egymás után:   [ i , N−i ]   és utána OPCIONÁLISAN   [ N ]
   Tehát: egyetlen sor sem hiányozhat, a sorrend kötött (lentről), a két tag
   összege minden sorban N, és nem lóghat ki „idegen" szám.

   Visszatérés: { ok, sorok } – a `sorok` az elejéről hibátlanul elmondott sorok
   száma (ez megy a „Eddig 3 sor jó volt" visszajelzésbe).
   ═══════════════════════════════════════════════════════════════════════════════ */
function bontasFelmondOk(nums, N) {
  var p = 0;
  for (var i = 0; i <= N; i++) {
    // a sor két kötelező tagja, ebben a sorrendben:  i , majd  N−i
    if (nums[p] !== i)     return { ok: false, sorok: i };
    p++;
    if (nums[p] !== N - i) return { ok: false, sorok: i };
    p++;
    // a sor végén OPCIONÁLISAN elhangozhat a kimondott összeg (N):
    if (i < N - 1) {
      // a következő sor első tagja (i+1) biztosan nem N → minden itt álló N csak összeg
      while (nums[p] === N) p++;
    } else if (i === N - 1) {
      // az utolsó előtti sor: a következő sor első tagja épp N, ezért abból
      // az egymást követő N-ekből egyet meg kell hagyni a záró „N + 0" sornak
      var db = 0; while (nums[p + db] === N) db++;
      while (db-- > 1) p++;
    }
  }
  while (nums[p] === N) p++;              // a legutolsó sor kimondott összege
  if (p !== nums.length) return { ok: false, sorok: N };   // idegen szám maradt a végén
  return { ok: true, sorok: N + 1 };
}
function felmondErtekel(altList) {
  var N = J.feladat.N, legjobbSor = 0, siker = false;
  altList.forEach(function (sz) {
    var r = bontasFelmondOk(szamokKinyer(sz), N);
    if (r.ok) siker = true;
    if (r.sorok > legjobbSor) legjobbSor = r.sorok;
  });
  $("hallgat-f").hidden = true;

  if (siker) { felmondSiker(); return; }

  J.probak++;
  var jutott = Math.min(legjobbSor, N);      // hány sort mondott jól a felmondás elejéről
  J.parokKesz = jutott;                       // csak visszajelzésnek, nem gyűlik
  $("felmond-lista").hidden = false; $("felmond-megvan").hidden = true;
  renderFelmondLista(jutott);
  naplozz(J.feladat.naplo, false, "hiányos felmondás");
  $("visszajelzes-f").className = "visszajelzes rossz";
  if (J.probak >= 2) {
    $("visszajelzes-f").textContent = "Nézzük lépésenként!";
    mondd("Nézzük lépésenként. " + J.feladat.tipp, function () { bontasLepesNyit(); });
  } else {
    hangHiba();
    $("visszajelzes-f").textContent = jutott > 0
      ? ("Eddig jó volt " + jutott + " sor. Mondd el újra az egészet, lentről kezdve!")
      : "Kezdd lentről: nulla meg " + N + ", egy meg " + (N - 1) + " …";
    mondd("Majdnem! Mondd el az egész bontást még egyszer, lentről kezdve.");
  }
  ment();
}
function felmondSiker() {
  if (J.joVolt === J.feladat) return;          /* gyors Enter a kész lista után: ne jutalmazzunk / számoljunk kétszer (mint ertekel-ben) */
  J.joVolt = J.feladat;
  naplozz(J.feladat.naplo, J.probak === 0, "helyes felmondás");
  J.futoOssz++; if (J.probak === 0) J.futoElsore++;
  streakLep(J.probak === 0);
  if (P().jelvSzam) {                          /* jelvény: Bontás-mester + hibátlan állomás + küzdés */
    if (J.probak === 0) P().jelvSzam.felmondasOk = (P().jelvSzam.felmondasOk || 0) + 1;
    else J.allomasHibatlan = false;
    if (J.probak >= 2) P().jelvSzam.kuzdottGyozelem = 1;
  }
  hangJo(); hangCsilla(); osvenyOrom();
  dropUnnepel(dropProbal(0.30));
  jelvenyEllenoriz();
  var szt = (J.feladat.felmod === "szorzotabla");
  var keszSzo = szt ? "Kész a szorzótábla!" : "Kész a bontás!";
  var jar = jutalom("felmondas");        /* egy teljes felmondás = 9 ✨ (7.1a) */
  P().csillampor += jar; J.futoCsilla += jar;
  $("hallgat-f").hidden = true; $("bontas-kesz-gomb").hidden = true;
  J.parokKesz = szt ? 10 : (J.feladat.N + 1);
  if (J.palya.belso && !szt) belsoAtrop(J.feladat.N + 1, true);   /* 🌳 a felmondás visszhangja: sorban átröppennek */
  /* a piros-kék gyöngyös lista jutalomként jelenik meg (nem a szöveges);
     a gyereknek NEM kell újra felmondania — a Tovább gomb visz tovább */
  $("felmond-lista").hidden = true;
  $("felmond-megvan").hidden = true;
  renderGolyoLista();
  $("pipa-sor").hidden = false;
  $("visszajelzes-f").className = "visszajelzes jo";
  $("visszajelzes-f").textContent = keszSzo + "  (+" + jar + " ✨)";
  csillagRepul($("bagoly-buborek"));
  setTimeout(function () { $("jatek-csillampor").textContent = P().csillampor; }, 500);
  J.feladatKesz++; ment();
  /* NEM lépünk tovább magunktól — a Tovább gomb vár a gyerekre. */
  var tg = $("bontas-kesz-gomb");
  tg.textContent = "Tovább →"; tg.className = "nagy-gomb tovabb-kesz"; tg.hidden = false;
  bagolyMondat("Szuper! " + keszSzo + " 🌟");
  mondd("Szuper! " + keszSzo);
}
function bontasLepesNyit() {
  J.lepesAktiv = true;                             /* AZONNAL: innentől tilos a hang-visszakapcsolás */
  bontasEloElhallgat();                            /* állítsuk le a folyamatban lévő hangfigyelést */
  try { speechSynthesis.cancel(); } catch (e) { /* csendes: nincs mit elhallgattatni */ }   /* és a folyamatban lévő felolvasást is */
  $("hallgat-f").hidden = true; $("bontas-kesz-gomb").hidden = true;
  $("mondom-bontas-gomb").style.display = "none";
  $("halld-ujra-f").style.display = beszedTamogatott ? "" : "none";
  $("buborek-feladat").hidden = true;
  $("buborek-cim").hidden = false;
  $("buborek-cim").innerHTML = (J.feladat.felmod === "szorzotabla")
    ? ('A <b>' + J.feladat.N + '</b>-es szorzótábla – lépésenként')
    : ('A <b>' + J.feladat.N + '</b> bontásai – lépésenként');
  $("felmond-lista").hidden = false; $("felmond-megvan").hidden = false;
  $("bontas-lepes").hidden = true;               /* a régi külön beíró-sor megszűnt */
  $("szambillentyuzet").hidden = true;           /* nincs képernyős számológép */
  $("beiro-doboz").hidden = true;
  J.lepesAktiv = true; J.mezoHiba = 0;
  var rows = lepesSorok(), minta = lepesMintaDb();
  J.lepesSor = Math.max(minta, J.parokKesz || 0);
  if (J.palya.belso) belsoAtrop(J.lepesSor);   /* 🌳 a minta sorai már átröppentek */
  var bb = $("bontas-beiras");                    /* a kapcsoló: most vissza a hangra */
  if (beszedTamogatott) { bb.style.display = ""; bb.textContent = "🎤 Inkább mondom"; }
  else bb.style.display = "none";
  if (J.lepesSor >= rows) { felmondSiker(); return; }   /* minden sor kész volt már */
  bontasLepesMutat();
}
function bontasLepesMutat() {
  renderFelmondLista(J.lepesSor);
  J.parokKesz = J.lepesSor;
  frissitMegvan();
  $("bontas-lepes").hidden = true;
  $("szambillentyuzet").hidden = true;           /* nincs képernyős számológép */
  $("beiro-doboz").hidden = true;
  var elso = $("felmond-lista").querySelector(".felmond-sor.most .dob-be");
  if (elso) mezoFokusz(elso);                       /* rögtön a sor első mezőjébe (késleltetve) */
}
/* beírásból vissza a hangos módba (⌨ ⇄ 🎤 kapcsoló, 2026-09-14) */
function felmondHangVissza() {
  J.lepesAktiv = false;
  figyelStop();
  $("szambillentyuzet").hidden = true;
  $("beiro-doboz").hidden = true;
  $("bontas-lepes").hidden = true;
  $("felmond-lista").hidden = true;
  $("felmond-megvan").hidden = true;
  $("buborek-cim").hidden = true;
  $("buborek-feladat").hidden = false;
  $("visszajelzes-f").textContent = ""; $("visszajelzes-f").className = "visszajelzes";
  var bb = $("bontas-beiras");
  bb.textContent = "⌨ Beírom lépésenként"; bb.style.display = "";
  var felKn = felmondKezNelkulE();
  $("mondom-bontas-gomb").style.display = (beszedTamogatott && !felKn) ? "" : "none";
  $("mondom-bontas-gomb").textContent = felmondMondomSzo();
  $("halld-ujra-f").style.display = beszedTamogatott ? "" : "none";
  J.parokKesz = 0;
  if (felKn) felmondKezNelkulKor();
  else mondd(J.feladat.felolvas);
}
function allomasKesz() {
  var a = J.allomasok[J.allomasIdx];
  var pipa = $("pipa-" + J.allomasIdx); if (pipa) { pipa.setAttribute("opacity", "1"); if (J.allomasKerult) { var kr = pipa.querySelector("circle"); if (kr) kr.setAttribute("fill", "#cdbfe0"); } }   /* kerülővel: lila pipa */
  if (J.feladat) J.feladat.tovabbMent = true;   /* a feladat lezárva: egy függőben lévő Tovább (pl. a vásár füzetéé) ne léptessen még egy állomást */
  if (J.palya && J.palya.vasar) { vsTovabbRejt(); var vf = $("ek-fuzet"); if (vf) vf.hidden = true; }   /* 🧺 vásár: az állomás végén a füzet + a Tovább ▶ eltűnik (vasar.js) */
  if (!taModE()) $("bagoly-buborek").hidden = true;   /* 🪟 a ház képe az állomások között is kint marad */
  $("valaszter").style.visibility = "hidden";
  $("kerulo-gomb").style.display = "none";
  hangAllomas();
  allomasKonyvel(); if (!a.cel) eloreSzol();
  $("jatek-csillampor").textContent = P().csillampor;
  if (J.palya.belso) { belsoKesz(function () { if (a.cel) belsoLefekves(palyaVege); else kovAllomas(); }); return; }   /* 🍄 „Tedd a helyére!”, utána tovább (belso.js) */
  if (a.cel) { osvenyOduba(palyaVege); return; }   /* besétál az odúba, aztán a jutalom (🪟 ta-mod: azonnal, osvenyRejtve) */
  if (taModE()) { kovAllomas(); return; }          /* 🪟 a házban nincs „Mehetünk tovább”: a cél-animáció már lezárta az állomást */
  mondd("Ügyes! Mehetünk tovább.", function () { kovAllomas(); });
}
/* az állomás könyvelése, állomásonként egyszer (a mini világokban már a jó válasznál: eloreKonyvel) */
function allomasKonyvel() {
  if (J.allKonyvelt === J.allomasIdx) return;
  J.allKonyvelt = J.allomasIdx;
  var allJar = J.allomasKerult ? 0 : jutalom("allomas"); P().csillampor += allJar; J.futoCsilla += allJar;   /* +3, állandó (7.1a); 🍄 belső: hosszú úttal nincs (mint az ösvényen a kerülő állomásnál) */
  if (!J.allomasok[J.allomasIdx].cel) taFelMent();   /* 🧩 a félkész tárgy (tetoablak.js); az utolsó állomáson a kész tárgy íródik be (palyaKonyvel) */
  ment();
  if (J.allomasHibatlan && P().jelvSzam) P().jelvSzam.hibatlanAllomas = 1;   /* jelvény: minden feladat elsőre jó volt */
  jelvenyEllenoriz();
}
/* HOSSZÚ ÚT („kerülő”): EGY feladatot vált ki, nem az egész állomást (producer, 11-27 — előbb a 🍄 gombaházban, aztán mindenhol).
   Ösvényen: kis kitérő a fűben, vissza ugyanoda (osvenyKitero, osveny.js); 🍄 ház belsejében: ki az ajtón, vissza (belso.js).
   A kihagyott feladat: lila pötty / lilás bogár, nem jutalmaz; ha az állomáson volt kerülő, az állomás +3 ✨ sem jár, és a pipa lila.
   A talált tárgy esélye feladatonként 25% / feladatszám (állomásonként összesen ugyanannyi, mint régen) — így nem kiskapu.
   A „teljes ösvény” egyetlen kerülővel elvész (7.1c), ahogy eddig. */
function keruloUt() {
  hangGomb(); figyelStop();
  J.keruloVolt = true;                 /* teljes ösvény: egyetlen kerülő is elrontja (7.1c) */
  keruloSzilankHalvanyit();
  if (taModE() && JL) JL.lezart = true;   /* 🪟 a házban a kép kint marad, de lezárva: a félbehagyott feladatra már nem lehet felelni */
  else $("bagoly-buborek").hidden = true;
  $("valaszter").style.visibility = "hidden";
  $("kerulo-gomb").style.display = "none";
  var f = J.feladat; if (f) f.tovabbMent = true;   /* a félbehagyott feladat késleltetett lépése ne fusson */
  J.lancKov = null;                                 /* mérés: a félbehagyott kérdés-lánc nem folytatódik */
  if (J.palya.vasar) { vsTovabbRejt(); var vf = $("ek-fuzet"); if (vf) vf.hidden = true; }   /* 🧺 vásár: a füzet + a Tovább ▶ el */
  J.allomasKerult = true; J.allomasHibatlan = false;
  mondd("Menjünk a hosszú úton.");
  var Jmost = J;
  var utan = function () {
    if (J !== Jmost) return;
    var kd = dropProbal(0.25 / Math.max(1, J.feladatDb));   /* kerülőn: feladatonként 25% / feladatszám talált tárgy */
    if (kd && kd.talalt && P().jelvSzam) P().jelvSzam.keruloTargy = (P().jelvSzam.keruloTargy || 0) + 1;
    dropUnnepel(kd);
    jelvenyEllenoriz();
    (J.bktP || (J.bktP = [])).push(false); J.pottyHibas = false;   /* 📚 a pötty „segítséggel” (lila) */
    (J.pottyLila || (J.pottyLila = {}))[J.feladatKesz] = true;
    J.feladatKesz++; if (taPottyonkent()) { taPottyMent(); ment(); }
    if (J.palya.belso) belsoBogar(J.feladatKesz, true);   /* 🍄 lilás bogár a következő helyre */
    renderPottyok();
    setTimeout(function () {
      if (J !== Jmost) return;
      if (J.feladatKesz >= J.feladatDb) { allomasKesz(); return; }
      $("kerulo-gomb").style.display = "block";
      ujFeladat();
    }, J.palya.belso ? 900 : 400);
  };
  if (J.palya.belso) belsoKerulo(utan); else osvenyKitero(utan);
}
/* A PÁLYA VÉGE két lépésben: palyaKonyvel (minden, ami a mentésbe megy, pályánként egyszer) → palyaVege (az eredménylap).
   A mini világokban a könyvelés már az utolsó jó válasznál megtörténik (eloreKonyvel), az eredménylap a záró jelenet után jön. */
function palyaKonyvel() {
  var id = J.palya.id;
  if (!P().palyak[id]) P().palyak[id] = { kesz: false, rekordElsore: 0 };
  var pr = P().palyak[id];
  if (!pr.kesz && !pr.keszIdo) pr.keszIdo = Date.now();   /* 🌌 az első kész időpontja (odú-ég visszajátszás); a régi, már kész pályáknál üres marad */
  pr.kesz = true;
  var ujRekord = J.futoElsore > (pr.rekordElsore || 0);
  if (ujRekord) pr.rekordElsore = J.futoElsore;

  /* ── záró jutalom (7.2): pálya-vége bónusz + teljes-ösvény extra; a ✨ sorozat-szorzó MEGSZŰNT ── */
  var zaroBonusz = jutalom("palyavege");
  var teljes = !J.keruloVolt;                       /* egyetlen kerülő sem volt → teljes ösvény */
  var teljesExtra = teljes ? zaroBonusz : 0;        /* a záró bónusz kétszerezése */
  var zaroOssz = zaroBonusz + teljesExtra;
  P().csillampor += zaroOssz; J.futoCsilla += zaroOssz;
  if (teljes && !pr.arany) pr.aranyIdo = Date.now();   /* 🌌 mikor lett arany (a visszajátszásban ekkor vált színt) */
  if (teljes) pr.arany = true;                      /* ami egyszer arany, az arany marad */

  /* ── tündérharmat (kitartás-valuta, 7.2): 1 minden befejezett pályáért, +1 ha sorozatban VAGY teljes ösvényen ── */
  var harmat = 1 + ((J.sorozatBan || teljes) ? 1 : 0);

  /* ── napi kiemelt pálya: +3 💧 extra, naponta 1× ── */
  var napiId = napiKiemeltId(), napiMa = napiKiemeltMa();
  var napiExtra = 0;
  if (id === napiId) {
    var nk = P().napiKiemelt || (P().napiKiemelt = { datum: "", teljesitve: false });
    if (nk.datum !== napiMa || !nk.teljesitve) {
      napiExtra = NAPI_KIEMELT_HARMAT;
      nk.datum = napiMa; nk.teljesitve = true;
    }
  }
  harmat += napiExtra;
  var ajanlottExtra = palyaAjanlott(J.palya) ? AJANLOTT_HARMAT : 0;   /* 💖 producer ajánlása: minden alkalommal */
  harmat += ajanlottExtra;
  P().tunderharmat = (P().tunderharmat || 0) + harmat;
  tkNapPalya();   /* Égi Tüneménykert: napi ösvény-számláló (belépési feltétel) */
  gyakPalyaVege();   /* 🌱 gyakorlós nap (gondozas.js): a nap első végigjátszott pályája után kinyílnak a bimbók */
  if (!J.rovid) tudasPalyaVege(id, teljes);   /* 📒 tudás-napló: tiszta (kerülő nélküli) nap — láthatatlan (tudas.js) */
  fotoPalyaVege();              /* 🎞️ film-küldetés: 3 végigjárt pálya → 6 kocka (foto.js) */
  szolPalyaVege(id);    /* 🦄 az unikornis szól: hány pálya van a következő ajánlásig (szol.js) */
  teglaPalyaVege(id);   /* 🧱 Paripantisz: egy végigvitt pálya = egy tégla (tegla.js); a hír a visszaHir-ben */
  kuldPalyaVege(id);            /* 🐉 sárkány-küldetés: a kért pálya hoz egy darabot (kuldetes.js); a hír a visszaHir-ben */
  var kertV = visszaHir({ hajt: J.tvHajt || 0 });   /* 🌱 közös hír-sor (gondozas.js): „🌸 Két új virág nyílt a kertedben!”, később tojás, felhő, levél */
  var bankJegy = nyitasEbren("bank") ? bankPalyaKesz(id) : 0;   /* 🏦 Tündérbank: kijelölt pálya → +1 váltás (megmarad); az újoncnál csak, ha a bank már ébren (nyitas.js) */

  /* ── darabkorlát: ez a végigvitel számít (a kapunyitás előtt, így nyitáskor tiszta lappal indul) ── */
  korlatSzamol(id);
  taPalyaVege(id);   /* 🪟 tetőablakos házak (tetoablak.js): +1 végigjátszás → a ház egy lépéssel jobban él */
  /* ── kapu: kulcs-pálya kerülő nélkül → élesítés; ha mind éles → nyílik ── */
  var kapuMostNyilt = false;
  if (teljes && kapuKulcsPalya(id)) kapuMostNyilt = kapuKulcsTeljesult(id);

  /* ── sorozat frissítése a KÖVETKEZŐ pályához ── */
  P().sorozat.hossz = (P().sorozat.hossz || 0) + 1;
  P().sorozat.utolsoPalya = id;

  if ((J.palya.polc || J.palya.szerszam) && J.palya.fok !== "mester") mvJatekVege();   /* 🏅 visszatérés-számláló: egy végigjárt könyvtári pálya (mester-valtozat.js) */
  var ekV = J.palya.konyvtar ? ekPalyaVege() : J.palya.vasar ? vsPalyaVege() : J.palya.szerszam ? szPalyaVege() : J.palya.polc ? polcPalyaVege() : null;   /* 📚 könyvtár: kocka-nap + csapdák · 🧺 vásár: csapdák + búcsú */
  $("jatek-csillampor").textContent = P().csillampor;
  ment();
  var vegeAdat = { palyaId: id, feladat: J.futoOssz, elsore: J.futoElsore, idoMp: Math.round((Date.now() - (J.indultMs || Date.now())) / 1000),
    teljes: teljes, csillampor: J.futoCsilla, harmat: harmat };
  if (ekV) vegeAdat[J.palya.vasar ? "vs" : J.palya.szerszam ? "sz" : J.palya.polc ? "polc" : "ek"] = ekV.adat;
  esemeny("palya_end", vegeAdat);
  var ujJelv = jelvenyEllenoriz();
  J.vegeK = { teljes: teljes, teljesExtra: teljesExtra, napiExtra: napiExtra, ajanlottExtra: ajanlottExtra, harmat: harmat, kapuMostNyilt: kapuMostNyilt,
              bankJegy: bankJegy, ekV: ekV, kertV: kertV, ujRekord: ujRekord, ujJelv: ujJelv };
}
/* a „← vissza” gomb, ha már minden megvan, csak a záró jelenet megy még: az eredménylapra visz. Igaz, ha odavitt */
function palyaVegeElore() {
  if (!J || !J.vegeK || J.vegeMutatva) return false;
  if (J.feladat) J.feladat.tovabbMent = true;   /* a jelenet késleltetett lépése már ne fusson */
  bhElhagy(); palyaVege();
  return true;
}
function palyaVege() {
  if (J.vegeMutatva) return;
  if (!J.vegeK) palyaKonyvel();
  J.vegeMutatva = true; J.vegeLak = null;
  var id = J.palya.id, K = J.vegeK, teljes = K.teljes, teljesExtra = K.teljesExtra, napiExtra = K.napiExtra, ajanlottExtra = K.ajanlottExtra, harmat = K.harmat,
      kapuMostNyilt = K.kapuMostNyilt, bankJegy = K.bankJegy, ekV = K.ekV, kertV = K.kertV, ujRekord = K.ujRekord, ujJelv = K.ujJelv;
  $("jatek-csillampor").textContent = P().csillampor;
  eloreSzol();

  var egyeniP = !!J.palya.egyeni;                   /* egyéni pálya (4b): ✨ + 💧 jár, égi szilánk nem */
  var teljesSor = teljes
    ? '<br><span style="color:#8a6a1e;font-weight:800">🌟 Teljes ösvény! +' + teljesExtra + ' ✨' + (egyeniP ? '' : ', arany szilánk az égedre') + '</span>'
    : "";
  var napiSor = napiExtra
    ? '<br><span style="color:#6a3bc0;font-weight:800">🌟 Napi kiemelt pálya!<span class="harmat-jel"> +' + napiExtra + ' 💧</span></span>'
    : "";
  var ajanlottSor = ajanlottExtra
    ? '<br><span style="color:#c0447e;font-weight:800">💖 Neked ajánlott pálya!<span class="harmat-jel"> +' + ajanlottExtra + ' 💧</span></span>'
    : "";
  /* 💧 class="harmat-jel": az újoncnál a „harmat” napjáig rejtve (style.css body.harmat-rejtett, nyitas.js) */
  var harmatSor ='<span class="harmat-jel"><br><span style="color:#2f7fb0;font-weight:800">💧 +' + harmat + ' tündérharmat</span>'
    + (napiExtra ? '' : '<br><span style="color:#6a8296;font-size:13px">Gyűlik a tündérharmat! Hamarosan különleges tárgyakra költheted.</span>') + '</span>';
  var kapuSor = kapuMostNyilt
    ? '<br><span style="color:#5a3d8a;font-weight:800">🗝️ ' + (nyitasMenet() ? 'Kinyílt a kapu!' : 'Kinyílt az egész erdő! Most minden ösvényt bejárhatsz!') + '</span>'
    : "";
  var bankSor = bankJegy
    ? '<br><span style="color:#a24aa3;font-weight:800">🏦 A Tündérbankban most válthatsz ' + bankJegy + ' tündérharmatot!</span>'
    : "";
  $("vege-szoveg").innerHTML =
    "<b>" + J.futoOssz + "</b> feladatból <b>" + J.futoElsore + "</b> sikerült elsőre.<br>" +
    "Gyűjtöttél: <b>" + J.futoCsilla + " ✨</b> csillámport." +
    teljesSor + napiSor + ajanlottSor + harmatSor + kapuSor + bankSor + (ekV ? ekV.html : "") + (kertV ? kertV.html : "") +
    (ujRekord ? '<br><span style="color:#c86bb0;font-weight:800">✨ ÚJ SAJÁT REKORD! ✨</span>' : "") +
    (egyeniP ? '' : '<br>Megvan egy újabb <b>' + (teljes ? "arany " : "") + 'csillagszilánk</b> 🌟') +
    (ujJelv.length ? '<br><span style="color:#8a6a1e;font-weight:800">🏅 Új jelvény: ' + ujJelv.map(function (j) { return j.nev; }).join(", ") + '</span>' : "");
  if (ekV && (J.palya.polc || J.palya.szerszam)) {   /* 📚 közös végképernyő minden könyvtári pályán (konyvtar-terem.js): ≤ 3 sor + jutalom + 2 gomb */
    var extra = [];
    if (ujJelv.length) extra.push("🏅 Új jelvény: " + ujJelv.map(function (j) { return j.nev; }).join(", "));
    if (kertV) String(kertV.html).split(/<br\s*\/?>|<\/div>|<\/p>/i).forEach(function (h) { var t = ekSima(h).replace(/\s+/g, " ").trim(); if (t) extra.push(t); });
    if (bankJegy) extra.push("🏦 A Tündérbankban most válthatsz!");
    if (kapuMostNyilt) extra.push("🗝️ Kinyílt az egész erdő!");
    bktVege(ekV, { csilla: J.futoCsilla, harmat: harmat + (ekV.harmat || 0), extra: extra, potty: J.bktP || [] });
  }
  hetVegeMutat();   /* 📅 ma új pecsét jött: a heti kártya felúszik, és a pecsét ráüt (het.js) */
  var kov = J.palya.szerszam ? szKovetkezo(id) : J.palya.polc ? polcKovetkezo(id) : kovetkezoJatszhato(id);   /* 🧰 📚 📖 → 📜 → 🏅 */
  /* 🏅 egy régi Mesterpróba visszatért (mester-valtozat.js): a „Következő” helyén kiemelt meghívás — nem kötelező, megvárja */
  var mvMeg = (J.palya.polc || J.palya.szerszam) && J.palya.fok !== "mester" ? mvMeghivas() : null;
  if (mvMeg && ekV) { var jut = document.querySelector("#vege-szoveg .bkt-jut"); if (jut) jut.insertAdjacentHTML("beforebegin", '<span class="bkt-sor mv-meghivas-sor">🏅 Emlékszel még a trükkre?</span>'); }
  $("vege-kovetkezo").textContent = mvMeg ? MV_MEGHIV_GOMB : "➡ Következő pálya";
  $("vege-kovetkezo").classList.toggle("mv-meghivas", !!mvMeg);
  $("vege-kovetkezo").style.display = kov || mvMeg ? "" : "none";
  $("vege-kovetkezo").onclick = function () { hangGomb(); if (mvMeg) mvMeghivasIndit(mvMeg); else if (kov) palyaInditas(kov); };
  konfettiSzor(); hangVege();
  mutat("kepernyo-vege");
  if (ekV && ekV.kocka) ekKockaBerepul();           /* 📚 olvasó-polc Mesterpróba: a kocka berepül a Kockavárba */
  if (ekV && ekV.fenyes != null) hangCsilla();      /* 🏅 visszatérő jól: a kocka kifényesedik */
  /* bagoly: a következő pálya szorzóját mondja, hogy a gyerek dönthessen (7.1b) */
  var rejt = nyitasHarmatRejtett();   /* 💧 újonc: a harmatot még nem emlegetjük (nyitas.js) */
  var buzd = mvMeg ? " " + MV_MEGHIV_MONDAT : kov && !rejt ? " Ha most rögtön nekiindulsz egy másik pályának, még több tündérharmatot gyűjtesz!" : "";
  if (kapuMostNyilt) buzd = (nyitasMenet() ? " Kinyílt a kapu!" : " Kinyílt az egész erdő! Most minden ösvényt bejárhatsz.") + buzd;   /* 🚪 az újoncnál sok liget még alszik */
  var napiSzov = napiExtra ? " Ez volt a mai kiemelt pálya" + (rejt ? "!" : ", kaptál plusz " + napiExtra + " tündérharmatot!") : "";
  var ajanlottSzov = ajanlottExtra ? " Ezt a pályát neked ajánlottam" + (rejt ? "!" : ", kaptál plusz " + ajanlottExtra + " tündérharmatot!") : "";
  if (bankJegy) ajanlottSzov += " A Tündérbankban most válthatsz!";
  mondd("Megérkeztünk! " + J.futoOssz + " feladatot oldottál meg." + (ekV ? ekV.mondat : "") + napiSzov + ajanlottSzov + (kertV ? kertV.mondat : "") + buzd);
}
function keruloSzilankHalvanyit() { var s = $("jatek-szilank"); if (s) s.classList.add("halvany"); }
/* a sorozat megtörése (pálya félbehagyása cél előtt, profilváltás) — néma, nincs felirat (7.1b) */
function sorozatMegtor() { if (P().sorozat) { P().sorozat.hossz = 0; P().sorozat.utolsoPalya = null; ment(); } }
function kovetkezoJatszhato(id) {
  var L = egyeniPalyak().concat(PALYAK), idx = -1;   /* a menü sorrendje: egyéniek (4b) elöl */
  L.forEach(function (p, i) { if (p.id === id) idx = i; });
  for (var i = idx + 1; i < L.length; i++)
    if (!L[i].hamarosan && !palyaZarva(L[i]) && !palyaRejtve(L[i]) && !palyaElfogyott(L[i])) return L[i].id;
  return null;
}
function naplozz(alap, elsore, valasz) {
  var tj = tenyJegyez(alap, elsore, tenyOraMs(alap));   /* 🌸 tény-motor: csak az első próba számít, láthatatlanul (teny.js) */
  if (tenyKertHajt(tj)) J.tvHajt = (J.tvHajt || 0) + 1;   /* 🌷 Tamagocsi-kert: az első villám-válasz (doboz ≥ 3) → rejtett hajtás (az ösvény végén hír) */
  if (J.palya.teny) tenyKorJegyez(tj);         /* 🌸 Neked szóló ösvény: a botlós tény 3–5 feladattal később visszajön */
  var sor = { t: Date.now(), palya: J.palya.id, kerdes: alap.lathato || alap.kerdes, valasz: String(valasz),
    helyes: alap.helyes, jo: J.joVolt === J.feladat /* a pultnak: ahol nincs egyetlen „helyes” (kastély, bolt), ebből látszik, hogy jó volt */, elsore: !!elsore, atlepes: !!alap.atlepes, tipus: alap.tipus };
  if (alap.forma) sor.forma = alap.forma;
  if (alap.oe) sor.oe = alap.oe;              /* 🔎/✋ előtte jelzés volt (pl. „✋13” köztes szám), utána önjavítás */      /* 🌿 „mi bújt el”: a kérdés a látott alak (7 + ? = 12), a válasz a rejtett szám */
  P().naplo.push(sor);
  if (P().naplo.length > 80) P().naplo.shift();
}
var idomeroTimer = null;
function idomeroInd() { if (idomeroTimer) return; idomeroTimer = setInterval(function () { P().jatekMp += 1; megfMasodperc(); }, 1000); }   /* + napi játékidő (megf-naplo.js) */
function idomeroAll() { if (idomeroTimer) { clearInterval(idomeroTimer); idomeroTimer = null; ment(); } }
function csillaBuborek() {
  var b = el("div", null, "+✨");
  b.style.cssText = "position:absolute;left:50%;top:30%;font-size:30px;font-weight:800;color:#c86bb0;pointer-events:none;transition:all 1s ease;transform:translate(-50%,0);z-index:6";
  var jt = document.querySelector(".jatekter"); if (!jt) return;
  jt.appendChild(b);
  requestAnimationFrame(function () { b.style.top = "10%"; b.style.opacity = "0"; });
  setTimeout(function () { b.remove(); }, 1000);
}
function konfettiSzor() {
  var box = $("konfetti"); box.innerHTML = "";
  var szinek = ["#f6a5c0", "#a7d99a", "#9ec9f0", "#ffe08a", "#c3a5e0"];
  for (var i = 0; i < 46; i++) {
    var s = el("i");
    s.style.left = Math.random() * 100 + "%";
    s.style.background = szinek[i % szinek.length];
    s.style.animationDuration = (2 + Math.random() * 2) + "s";
    s.style.animationDelay = (Math.random() * 0.6) + "s";
    box.appendChild(s);
  }
}


/* ▢ A válasz a „?” helyén (producer, 2026-12-05, „A”): ha a kártya szövegében egyetlen „?” van, a beíró négyzet oda kerül,
   a kártyába; a nagy válasz-sáv helyett a kis gombok közvetlenül a kártya alatt (style.css: .kv-mod).
   A négyzet akkor látszik a kártyán, amikor a #beiro-doboz nem rejtett — ezt egy figyelő követi, így minden meglévő
   „$("beiro-doboz").hidden = …” sor (mód-váltás, kéz nélküli mód, bolt, jelenet…) változatlanul működik. */
function kvKartya(t) {   /* t: a kártya kész HTML-je; csak ha pontosan egy „?” van benne, és nem címke belsejében */
  t = String(t);
  if (t.split("?").length !== 2 || /<[^>]*\?[^>]*>/.test(t)) return t;
  var hely = '<span class="kv-hely"><span class="kv-q">?</span></span>';
  return t.indexOf("<b>?</b>") >= 0 ? t.replace("<b>?</b>", hely) : t.replace("?", hely);
}
function kvHaza() {
  var box = $("beiro-box"), d = $("beiro-doboz");
  if (box && d && box.parentNode !== d) d.insertBefore(box, d.firstChild);
  var k = $("kepernyo-jatek"); if (k) k.classList.remove("kv-mod");
  var vt = $("valaszter"); if (vt) { vt.style.top = ""; vt.style.bottom = ""; }
}
function kvSync() {
  var d = $("beiro-doboz"), hely = document.querySelector("#buborek-feladat .kv-hely");
  var f = J && J.feladat, k0 = $("kepernyo-jatek");
  /* csak a sima kártyás feladat: a maradékos (két mező), a saját képű pályák (bolt, jelenet, polc, koppintós, dobogó)
     és az olvasópult-mód (op-mod: ott a válasz már a könyv alatt van) a régi módon marad */
  var mar = !f || f.csalad === "maradekos" || f.csalad === "koppint" || f.csalad === "dobogo" || f.bolt || f.jelenet || f.polc ||
    (k0 && k0.classList.contains("op-mod"));
  if (!d || !hely || d.hidden || mar) {
    if (hely) hely.classList.remove("van");
    var marad = hely && !mar && $("valasz-egyenkent") && !$("valasz-egyenkent").hidden;   /* 🎤 mondós módban is a kártya alatt maradnak a gombok */
    kvHaza();
    if (marad) { $("kepernyo-jatek").classList.add("kv-mod"); kvIgazit(); }
    return;
  }
  var box = $("beiro-box");
  if (box.parentNode !== hely) hely.appendChild(box);
  hely.classList.add("van");
  hely.classList.toggle("hosszu", d.classList.contains("hosszu"));
  $("kepernyo-jatek").classList.add("kv-mod");
  kvIgazit();
}
/* a gombok a kártya alá: a kártya magassága feladatonként más */
function kvIgazit() {
  var k = $("kepernyo-jatek"), bb = $("bagoly-buborek"), vt = $("valaszter");
  if (!k || !k.classList.contains("kv-mod") || !bb || !vt || bb.hidden) return;
  vt.style.top = (bb.offsetTop + bb.offsetHeight + 4) + "px";
  vt.style.bottom = "auto";
}
(function kvFigyel() {
  var d = document.getElementById("beiro-doboz");
  if (!d || !window.MutationObserver) return;
  new MutationObserver(function () { kvSync(); }).observe(d, { attributes: true, attributeFilter: ["hidden", "class"] });
  var ve = document.getElementById("valasz-egyenkent");
  if (ve) new MutationObserver(function () { kvSync(); }).observe(ve, { attributes: true, attributeFilter: ["hidden"] });
  window.addEventListener("resize", kvIgazit);
})();
