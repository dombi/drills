/* ============ 7) KÉPERNYŐK ============ */
function mutat(id) {
  var volt = document.querySelector(".kepernyo.aktiv");
  if (volt) volt.classList.remove("aktiv");
  $(id).classList.add("aktiv");
  document.body.classList.toggle("harmat-rejtett", nyitasHarmatRejtett());   /* 💧 újonc: a harmat a „harmat” napjáig nem látszik (nyitas.js) */
  if (id === "kepernyo-jatek" || id === "kepernyo-fejtoro") idomeroInd(); else idomeroAll();
  if (id === "kepernyo-vege") vegeGombok();
  if (id === "kepernyo-jatek") $("jatek-haza").textContent = "← " + (visszaCelNev() || "Vissza");   /* 🐴 8. hullám: a hely neve, ahová visszamegy */
  megfKepernyo(id);   /* 🔍 pálya után hová ment (megf-naplo.js, láthatatlan) */
  if (FELHO.offline && HATIZSAK_BIZTOS[id]) felhoCsendesBelep();   /* 📴 net nélkül belépve: a térképen / profilválasztón próbál visszalépni a felhőbe */
}
/* (a kártyás unikornis-választó — renderProfil — 2026-10-23-án megszűnt: a választó a Belépő legelő, legelo.js) */
/* ── A főképernyő két szintje ──
   FOMENU_LIGET = null → a világkép és a közelképei (hely.js renderVilag); különben a RÉGI BELSŐ, ami még megmaradt:
   📚 Bagolykönyvtár ("konyvtar") és 🏔️ Fejtörő-hegy ("fejtoro") — saját közelképet később kapnak (8. hullám, 1. döntés A).
   A többi liget belseje (kártyák, bódé-sor, a régi Piactér) a 8. hullám 2. kódkörében kikerült: más érték itt → a világkép.
   Pálya / Fejtörő után ugyanide jön vissza (a palyaInditas / fejtoroInditas jegyzi fel); odúból, utcáról, profilváltás
   után a világkép jön (terkepNyit). A P().utolsoLiget gyerekenként mentve: ott áll az unikornis. */
var FOMENU_BELSO = { konyvtar: true, fejtoro: true };
var FOMENU_LIGET = null;
var LIGET_NEV = { egyeni: ["💖", "Neked készült"], fejtoro: ["🏔️", "Fejtörő-hegy"], osszeado: ["🌳", "Összeadó liget"], szorzo: ["🌙", "Szorzós liget"],
                  szabo: ["🧵", "Szabóműhely"], bajital: ["🧪", "Bájitalkonyha"], pekseg: ["🧁", "Mézes pékség"], konyvtar: ["📚", "Bagolykönyvtár"], vasar: ["🧺", "Tündérvásár"],
                  piac: ["🏪", "Piactér"], magyar: ["🔮", "Visszhang-barlang"], matekasz: ["🏰", "Matekász-kastély"] };   /* a falu csírája (piac.js) */
function palyaLiget(pa) { return pa.egyeni ? "egyeni" : (pa.regio || "osszeado"); }
function ligetJegyez(r) {
  FOMENU_LIGET = r; TERKEP_HOL = { leny: mentes.leny, id: r };   /* a térképen is itt áll majd */
  if (P().utolsoLiget !== r) { P().utolsoLiget = r; ment(); }
}
/* 🏔️ a régi belső (Fejtörő-hegy) egy közelkép háza mögött van-e: { tabla, hely } — vagy null (egyenesen a tájról nyílik: Bagolykönyvtár) */
function ligetKozelkep(r) {
  var ki = null;
  if (FOMENU_BELSO[r]) Object.keys(HELYEK).forEach(function (t) { if (t !== "vilag") HELYEK[t].helyek.forEach(function (h) { if (h.cel.regio === r) ki = { tabla: t, hely: h.id }; }); });
  return ki;
}
/* a régi belsőből egy szinttel feljebb: a közelképbe, a háza elé (Zrínyi-bástya → Fejtörő-völgy), vagy a tájra */
function ligetbolVissza() {
  var r = FOMENU_LIGET, k = ligetKozelkep(r);
  VILAG_KIZOOM = r; FOMENU_LIGET = null;
  if (k) TERKEP_HOL = { leny: mentes.leny, id: k.hely, kozel: k.tabla };
  renderFomenu(); fomenuFelulre();
}
/* a térkép; ha hol adott (odu / utca / kert / egy liget), az unikornis ott áll majd — onnan jött ki (TERKEP_HOL) */
function terkepNyit(hol) {
  if (hol) TERKEP_HOL = { leny: mentes.leny, id: hol };
  VILAG_KIZOOM = hol || null;   /* 🐴 a táj onnan nagyít ki (hely.js) */
  FOMENU_LIGET = null; renderFomenu(); mutat("kepernyo-fomenu");
}
/* ── KÖZÖS „VISSZA” SZABÁLY (Térkép mint központ, 1. kör): minden helynek egy sor — ki a szülője, és mi a
   gomb felirata. A „Vissza” mindig egy szinttel feljebb visz, a felirat a célt mondja. Új helynél ide kerül egy sor.
   (A kivonulás-animációk — odú: szivárványhíd, utca: szivárványkapu, felhőkert: kilépés — a végén visszaUgrik-ot hívnak.) */
var VISSZA = {
  liget:   { szulo: "terkep", felirat: "← " + VILAG_NEV, gomb: "fomenu-vissza" },   /* a liget belseje (a gomb a térképen „🦄 Váltás”) */
  palya:   { szulo: "liget",  felirat: "← Vissza",  gomb: "jatek-haza" },   /* a pálya indulásakor a hely neve kerül rá (visszaCelNev) */
  fejtoro: { szulo: "liget",  felirat: "← " + LIGET_NEV.fejtoro[1],  gomb: "ft-haza" },
  odu:     { szulo: "terkep", felirat: "← " + VILAG_NEV, gomb: "odu-vissza" },
  kert:    { szulo: "terkep", felirat: "← " + VILAG_NEV, gomb: "kert-vissza" },
  utca:    { szulo: "terkep", felirat: "← " + VILAG_NEV, gomb: "utca-vissza" },
  paripantisz: { szulo: "terkep", felirat: "← " + VILAG_NEV, gomb: "pp-vissza" },
  szalon:  { szulo: "utca",   felirat: "← Utca",   gomb: "szalon-vissza" },
  bank:    { szulo: "utca",   felirat: "← Utca",   gomb: "bank-vissza" },
  szabosag: { szulo: "utca",  felirat: "← Utca",   gomb: "szabosag-vissza" },
  tunemenykert: { szulo: "utca", felirat: "← Utca", gomb: "tk-vissza" }
};
function visszaFeliratok() {   /* indításkor: minden vissza-gomb a táblából kapja a feliratát */
  Object.keys(VISSZA).forEach(function (h) { var g = $(VISSZA[h].gomb); if (g && h !== "liget") g.textContent = VISSZA[h].felirat; });
  if ($("vege-terkep")) $("vege-terkep").textContent = "🐴 " + VILAG_NEV;   /* a pálya végén (Világkép 1. kör) */
}
/* egy szinttel feljebb a helyről: a térképen a hely mellett áll az unikornis, a ligetbe / utcára / odúba vissza */
function visszaUgrik(hely) {
  var sz = (VISSZA[hely] || {}).szulo || "terkep";
  if (sz === "liget") { renderFomenu(); mutat("kepernyo-fomenu"); }   /* FOMENU_LIGET még az a liget, ahonnan indult */
  else if (sz === "utca") utcaNyit();
  else if (sz === "odu") oduNyit(hely);
  else terkepNyit(hely === "liget" ? FOMENU_LIGET : hely);
}
/* ── EGYSZERI BEMUTATÁS (Térkép mint központ, 4. kör): az unikornis egyszer elmondja, mi változott, közben a
   szóban forgó hely felragyog. Gyerekenként mentve (P().bemutatva). Új bemutatás: egy sor ide + egy bemutat(kulcs) hívás. */
var BEMUTATAS = {
  terkep:   { kepernyo: "kepernyo-fomenu", ragyog: ['.terkep-hely[data-id="kert"] .hb', '.terkep-hely[data-id="utca"] .hb'],
              mondat: "Nézd, a kertünk mostantól itt van, a házunk mellett! A boltot az utcán találod." },
  szekreny: { kepernyo: "kepernyo-odu", ragyog: ["#odu-szekreny"],
              mondat: "Itt vannak a holmijaid. Vásárolni az utcai boltban lehet!" },
  /* 🚪 újonc (tervlap 4.③): az első végigjátszott pálya után az utca felragyog, az utcán a Bolt — a ✨ így kap értelmet */
  ujoncBolt: { kepernyo: "kepernyo-fomenu", ragyog: ['.terkep-hely[data-id="utca"] .hb'], feltetel: ujoncElsoBolt,
               mondat: "Gyere, vegyünk valamit a csillámporodból!" },
  ujoncBoltUtca: { kepernyo: "kepernyo-utca", ragyog: ["#utca-szabo"], feltetel: ujoncElsoBolt,   /* a holmik a Szabóságban (2026-12-05) */
                   mondat: "Itt a Szabóság! Itt fel is próbálhatod a holmikat. Koppints rá!" },
  /* 🏷️ 2026-12-27: aki már játszik, egyszer megtudja; az újonc az első percben ad nevet, neki nem szól */
  nevtabla: { kepernyo: "kepernyo-odu", ragyog: ["#odu-t-nev"], feltetel: function () { return !nyitasMenet() && !ufAjandekKell() && $("odu-lap").hidden; },
              mondat: "Ez itt a névtáblám. Koppints rá, ha új nevet adnál nekem!" },
  /* 🧺 2026-10-24: a Tündérvásár a Piactérre költözött (piac.js) — annak szól, aki eddig a térképen látta (újoncnak nem) */
  vasarKoltozott: { kepernyo: "kepernyo-fomenu", ragyog: ['.terkep-hely[data-id="ter"] .hb'],
                    feltetel: function () { return !nyitasMenet() && !!fomenuLigetek().regiok.vasar; },
                    mondat: "Nézd! A Tündérvásár beköltözött a Nagyfa térre. Ott találod a sátrát!" }
};
/* az újonc már végigvitt egy pályát, és van ✨-je (nyitas.js) */
function ujoncElsoBolt() {
  var m = nyitasMenet(); if (!m || !(P().csillampor >= 15)) return false;
  var pk = P().palyak || {};
  return Object.keys(pk).some(function (id) { return pk[id] && pk[id].kesz; });
}
function bemutat(kulcs) {
  var b = BEMUTATAS[kulcs], leny = mentes.leny;
  if (!b || P().bemutatva[kulcs] || (b.feltetel && !b.feltetel())) return;
  setTimeout(function () {   /* előbb rendeződjön be a kép (és elhallgasson a belépő mondat) */
    if (!$(b.kepernyo).classList.contains("aktiv") || mentes.leny !== leny || P().bemutatva[kulcs]) return;
    if (b.feltetel && !b.feltetel()) return;
    if (kulcs === "terkep" && FOMENU_LIGET) return;   /* a liget belsejében nem — majd a térképen */
    P().bemutatva[kulcs] = 1; ment();
    b.ragyog.forEach(function (sel) {
      Array.prototype.forEach.call(document.querySelectorAll(sel), function (e) {
        e.classList.add("bemutat-ragyog"); setTimeout(function () { e.classList.remove("bemutat-ragyog"); }, 6500);
      });
    });
    mondd(typeof b.mondat === "function" ? b.mondat(P()) : b.mondat);
  }, 900);
}
/* 🚪 újonc-menet: ha ezen a képernyőn ma kinyílt valami, az unikornis egyszer elmondja, és a hely felragyog (nyitas.js NYITAS_BEMUTAT).
   hol: "terkep" | "odu" | "utca". Igaz, ha szólt (akkor más bemutatás ne szóljon egyszerre). */
function nyitasJelenet(hol, kepernyo) {
  var k = nyitasBemutatKell(hol); if (!k) return false;
  var leny = mentes.leny;
  setTimeout(function () {
    if (!$(kepernyo).classList.contains("aktiv") || mentes.leny !== leny) return;
    nyitasBemutatLatta(k);   /* csak ha tényleg elhangzik (ha közben elkoppintott, legközelebb újra) */
    (k.b.ragyog || []).forEach(function (sel) {
      Array.prototype.forEach.call(document.querySelectorAll(sel), function (e) {
        e.classList.add("bemutat-ragyog"); setTimeout(function () { e.classList.remove("bemutat-ragyog"); }, 6500);
      });
    });
    mondd(typeof k.b.mondat === "function" ? k.b.mondat(P()) : k.b.mondat);
    if (k.id === "harmat") document.body.classList.remove("harmat-rejtett");   /* most bukkan elő a zsebből */
  }, 900);
  return true;
}
/* 🐴 8. hullám: a hely neve, ahová a pálya után visszamegy — közelkép-ház pályája: a közelkép neve (helyPalyaHol);
   a régi belsős helyeké (Bagolykönyvtár, Fejtörő-hegy) a LIGET_NEV-ből. Az állapotból számol (palyaInditas / fejtoroInditas jegyzi). */
function visszaCelNev() {
  if (FOMENU_LIGET) return (LIGET_NEV[FOMENU_LIGET] || [])[1] || "";
  var h = TERKEP_HOL && TERKEP_HOL.leny === mentes.leny && palyaKeres(TERKEP_HOL.id) ? helyPalyaHol(TERKEP_HOL.id) : null;
  return h ? HELYEK[h.tabla || "vilag"].nev : "";
}
/* a pálya vége: „Tovább: <helynév>” + „🐴 Thinking horses” */
function vegeGombok() {
  var cel = visszaCelNev(), bkt = BKT_VEGE;
  BKT_VEGE = false;                                /* 📚 a közös könyvtári végképernyő csak arra az egy megjelenésre (bktVege) */
  $("kepernyo-vege").classList.toggle("bkt-vege", bkt);
  $("vege-meg").hidden = !bkt;
  $("vege-terkep").hidden = bkt;
  if (!bkt) document.querySelector("#kepernyo-vege h2").textContent = "Megérkeztél!";
  $("vege-fomenu").textContent = bkt ? "📚 Vissza a polchoz" : (cel ? "Tovább: " + cel : "Tovább");
}
function ligetbeLep(r) { ligetJegyez(r); renderFomenu(); fomenuFelulre(); }
function fomenuFelulre() { var r = $("palya-racs"); if (r) r.scrollTop = 0; }
/* a fomenü pályái ligetenként, a megjelenítés sorrendjében (a választó és a liget-belső is ezt használja) */
function fomenuLigetek() {
  /* régiónként csoportosítunk, a PALYAK sorrendjét megtartva; a producer által elrejtett pálya nincs ott,
     a sorszámozás folyamatos marad (a gyerek ne lásson hézagot). Az egyéni pályák (4b) a saját ligetükben
     legfölül vannak, sorszám nélkül — így a közös pályák számai nem tolódnak el. */
  var regiok = {}, regioSorrend = [], lathato = 0;
  egyeniPalyak().concat(PALYAK).forEach(function (pa) {
    if (palyaRejtve(pa)) return;
    var idx = (pa.egyeni || pa.konyvtar || pa.szerszam || pa.polc) ? null : lathato++, r = palyaLiget(pa);   /* könyvtár: szárnyonként saját sorszám (ekKartyaDisz) */
    if (!regiok[r]) { regiok[r] = []; regioSorrend.push(r); }
    regiok[r].push({ pa: pa, idx: idx });
  });
  /* 🏔️ Fejtörő-hegy (versenyfeladatok, csak belépve): a „Neked készült” után, mindig nyitva, sorszám nélkül */
  var ftL = fejtoroPalyak();
  if (ftL.length) {
    regiok.fejtoro = ftL.map(function (pa) { return { pa: pa, idx: null }; });
    regioSorrend.splice(regioSorrend[0] === "egyeni" ? 1 : 0, 0, "fejtoro");
  }
  /* 📚 Bagolykönyvtár közvetlenül a Fejtörő-hegy előtt („itt tanulunk, ott versenyzünk”) */
  var kvI = regioSorrend.indexOf("konyvtar");
  if (kvI >= 0) {
    regioSorrend.splice(kvI, 1);
    var ftI = regioSorrend.indexOf("fejtoro");
    regioSorrend.splice(ftI >= 0 ? ftI : (regioSorrend[0] === "egyeni" ? 1 : 0), 0, "konyvtar");
  }
  return { regiok: regiok, sorrend: regioSorrend };
}
/* egy liget összesítője a térképhez: ⭐ kész/összes, legfeljebb 2 jelzés, alszik-e (minden ösvénye zárva) */
function ligetOsszegzo(r, lista) {
  var napiId = napiKiemeltId(), napiKesz = napiKiemeltTeljesitve();
  var kesz = 0, ossz = 0, nyitott = 0, j = { napi: false, ajanlott: false, bank: false };
  lista.forEach(function (rec) {
    var pa = rec.pa;
    if (r === "fejtoro") { ossz++; nyitott++; if ((ftAllapot().palyak[pa.id] || {}).kesz) kesz++; return; }
    if (pa.hamarosan) return;
    ossz++;
    var prc = P().palyak[pa.id]; if (prc && prc.kesz) kesz++;
    if (!palyaZarva(pa) && !palyaElfogyott(pa)) nyitott++;
    if (pa.id === napiId && !napiKesz) j.napi = true;
    if (palyaAjanlott(pa)) j.ajanlott = true;
    if (bankPalyaNyit(pa.id) && nyitasEbren("bank")) j.bank = true;
  });
  var jelzes = [];   /* fontossági sorrend (tervlap 2.): 💧 napi → 💖 ajánlott → 🏦 bank → 💖 egyéni */
  if (j.napi && !nyitasHarmatRejtett()) jelzes.push("💧");
  if (j.ajanlott) jelzes.push("💖");
  if (j.bank) jelzes.push("🏦");
  if (r === "egyeni" && jelzes.indexOf("💖") < 0) jelzes.push("💖");
  return { kesz: kesz, ossz: ossz, alszik: ossz > 0 && nyitott === 0, jelzes: jelzes.slice(0, 2) };
}
/* 🧺 két liget összesítője egy térkép-helyen (a beköltözött liget a gazdájánál, TERKEP_GAZDA — piac.js) */
function ligetOsszegzoOssze(a, b) {
  if (!a) return b;
  var jelzes = a.jelzes.concat(b.jelzes).filter(function (j, i, t) { return t.indexOf(j) === i; });
  return { kesz: a.kesz + b.kesz, ossz: a.ossz + b.ossz, alszik: (a.alszik || !a.ossz) && (b.alszik || !b.ossz) && a.ossz + b.ossz > 0, jelzes: jelzes.slice(0, 2) };
}
function renderFomenu() {
  $("fomenu-csillampor").textContent = P().csillampor;
  var hb = $("fomenu-hatter"); if (hb && !hb.innerHTML) hb.innerHTML = FOMENU_HATTER;
  var racs = $("palya-racs"); racs.innerHTML = "";
  var L = fomenuLigetek(), regiok = L.regiok;
  if (FOMENU_LIGET && !regiok[FOMENU_LIGET]) FOMENU_LIGET = null;   /* közben elrejtették a pulton → vissza a világképre */
  if (FOMENU_LIGET && !FOMENU_BELSO[FOMENU_LIGET]) {   /* 🐴 régi belső már csak a Bagolykönyvtárnak és a Fejtörő-hegynek van: a többi a világkép közelképe (hely.js) */
    VILAG_KIZOOM = (TERKEP_HOL && TERKEP_HOL.leny === mentes.leny && TERKEP_HOL.id) || FOMENU_LIGET; FOMENU_LIGET = null;
  }
  var bent = FOMENU_LIGET;
  $("kepernyo-fomenu").classList.toggle("liget-bent", !!bent);
  $("kepernyo-fomenu").classList.toggle("terkep-mod", !bent);
  if (!bent) $("kepernyo-fomenu").classList.remove("bkt-mod");
  var bentK = bent && ligetKozelkep(bent);
  $("fomenu-vissza").textContent = bentK ? "← " + HELYEK[bentK.tabla].nev : bent ? VISSZA.liget.felirat : "🦄 Váltás";
  $("fomenu-cim").textContent = bent ? (LIGET_NEV[bent] || ["", ""]).join(" ").trim() : "Hová menjünk ma?";
  var ossz = 0, jo = 0;
  (P().naplo || []).forEach(function (r) { ossz++; if (r.elsore) jo++; });
  $("ma-statisztika").textContent = ossz ? ("Eddig " + ossz + " feladatot próbáltál, " + jo + " sikerült elsőre.") : "";
  ligetUniReteg();                               /* bent: az unikornis a belső alján (terkep.js); a világképen nincs réteg */
  if (!bent) { renderVilag(racs, L); return; }   /* 🐴 a világkép (hely.js) */
  var szek = el("div", "palya-regio r-" + bent);   /* a régi belső: 📚 a terem / 🏔️ a hegy kártyái */
  $("kepernyo-fomenu").classList.toggle("bkt-mod", bent === "konyvtar");   /* 📚 a terem kitölti a képernyőt */
  if (bent === "fejtoro") { var bgEl = el("div", "palya-regio-hatter"); bgEl.innerHTML = FEJTORO_HATTER; szek.appendChild(bgEl); }
  szek.appendChild(el("div", "palya-regio-cim", (LIGET_NEV[bent] || ["", ""]).join(" ").trim()));
  if (bent === "konyvtar") {                     /* 📚 egy terem: olvasó-polc · ablak + Kockavár + olvasópult · szekrény + láda · Csillagtorony-ajtó (konyvtar-terem.js) */
    szek.querySelector(".palya-regio-cim").textContent = "📚 Bagolykönyvtár · 🌙 Holdfény-terem";
    szek.appendChild(bktTerem());
    racs.appendChild(szek);
    setTimeout(ligetUniAlap, 0);                 /* az unikornis az olvasópult mellé áll (terkep.js) */
    return;
  }
  var grid = el("div", "palya-regio-grid");
  regiok[bent].forEach(function (rec) { grid.appendChild(fejtoroKartya(rec.pa)); });
  szek.appendChild(grid);
  racs.appendChild(szek);
}
