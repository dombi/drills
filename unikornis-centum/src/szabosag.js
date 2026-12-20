/* ============ 10e2) 🧵 SZABÓSÁG — a holmik próbája és vétele (terv/korona-kopeny-rajzterv.html 4–5. rész, jóváhagyva 2026-12-05) ============
   Az utcán a fodrász mellett, belépő nélkül. A fodrászat BÚTORAIVAL, ugyanott (Próbafülke, probafulke.js) — a producer,
   2026-12-05: „ami lehet, az hasonlítson”, az elrendezés is: minden fajta holminak saját bútora van.
     fodrászat                         Szabóság
     bal szekrény (festék, lapozós)  → köpenyek, takarók, szárnyak (ami a hátra kerül)
     falipolc fent (lakk, lapozós)   → koronák, fejdíszek
     kis polc jobbra (szőrfesték)    → felső sor nyakdíszek, alsó sor farokdíszek
     pult jobbra (3 kefe)            → 3 lábdísz (ami rajtad van, az világít, mint a kefe)
     🧽 lemosó a padlón              → 🪝 levevő ugyanott
   Menet: egy még meg nem vett holmira koppintva 2 mp-re felveszi („Így néznél ki!”), aztán lent a vásárló-ablak (✨);
   a megvett holmi RÖGTÖN rákerül (egy helye van, nincs ecset-lépés); a már megvettre koppintva felveszi.
   A holmik a RUHAK táblából jönnek (odu.js + egi-ruhak.js); a bolt „Holmik” fülét ez váltja ki (boltFulek, kert.js).
   Az odú szekrénye marad: abban csak a már megvett holmik vannak, ár nélkül. */
var SZAB_HELY = {   /* hely (RUHAK kulcs) → jel + név a gombsoron és a vásárló-ablakban */
  fej: { jel: "👑", nev: "fejdísz" }, nyak: { jel: "📿", nev: "nyakdísz" }, hat: { jel: "🧥", nev: "takaró" },
  lab: { jel: "🧦", nev: "lábdísz" }, oldal: { jel: "🕊️", nev: "szárny" }, farok: { jel: "🎀", nev: "farokdísz" }
};
var SZAB_SOR = ["fej", "nyak", "hat", "lab", "oldal", "farok"];
var SZAB_OLDAL = 8;
var SZAB_LAP = { szekreny: 0, polc: 0 };
var SZAB_PROBA = null;         /* a 2 mp-es próba alatt (és a „Megveszed?” alatt) ezt a holmit viseli */
var SZAB_DLG = null;           /* a megvételre kérdezett holmi id-je */
var SZAB_LEVEVO = false;       /* 🪝 a kézben */
var SZAB_SZOVEG = "Válassz egy holmit!";
/* 🦄 VARÁZSÖLTÖZŐ (fantasy-holmik.js): ugyanez a képernyő a varázsalak holmijaival (P().fOltozet, UF_HOLMIK) */
var SZAB_F = false;
function szabOlt() { return SZAB_F ? ufOlt() : P().oltozet; }

/* 🚪 az újoncnál (a frissítések napjáig) csak a fej és a nyak, mindkettőből a két legolcsóbb — mint régen a bolt polca */
function szabUjonc() { return typeof nyitasBoltFulek === "function" && !!nyitasBoltFulek(); }
function szabTetelek(hely) {
  if (SZAB_F) return UF_HOLMIK.filter(function (t) { return t.hely === hely; }).map(function (t) { return { t: t, hely: hely }; });
  var l = RUHAK[hely] || [];
  if (szabUjonc()) l = hely === "fej" || hely === "nyak" ? l.filter(function (t) { return !t.emlek; }).slice(0, 2) : [];
  return l.map(function (t) { return { t: t, hely: hely }; });
}
function szabTetel(id) {
  if (SZAB_F) { var u = ufHolmi(id); return u ? { t: u, hely: u.hely } : null; }
  var r = null;
  SZAB_SOR.forEach(function (h) { (RUHAK[h] || []).forEach(function (t) { if (t.id === id) r = { t: t, hely: h }; }); });
  return r;
}
function szabVan(id) { return !!szabOlt().van[id] || (!SZAB_F && typeof ufKolcsonbenTol === "function" && ufKolcsonbenTol(id, mentes.leny)); }   /* a kölcsönadott is a lóé */
/* világít: a próbált holmi, és a levevővel a kézben a rajtad lévők */
function szabVilagit(e) { return SZAB_PROBA === e.t.id || (SZAB_LEVEVO && szabOlt()[e.hely] === e.t.id); }

/* a holmi rajza egy w×h dobozba (cx, cy közép) illesztve — a méret a rajzolás után (szabIgazit); a lábdísz és a sál a polc-képpel */
function szabRajz(e, cx, cy, w, h) {
  var t = e.t, r = SZAB_F ? ufhBelyeg(t.id) : (e.hely === "lab" || !ruhaSVG(t.id)) && POLC_POZ[t.id] ? POLC_POZ[t.id] : ruhaSVG(t.id);
  return '<g class="szab-kep" data-x="' + cx + '" data-y="' + cy + '" data-w="' + w + '" data-h="' + h + '" transform="translate(' + cx + ' ' + cy + ') scale(.2) translate(-290 -70)">' + r + '</g>';
}
function szabIgazit(host) {
  host.querySelectorAll(".szab-kep").forEach(function (g) {
    var b; try { g.setAttribute("transform", ""); b = g.getBBox(); } catch (e) { b = null; }
    var x = +g.getAttribute("data-x"), y = +g.getAttribute("data-y"), w = +g.getAttribute("data-w"), h = +g.getAttribute("data-h");
    if (!b || !b.width || !b.height) { g.setAttribute("transform", "translate(" + x + " " + y + ") scale(.2) translate(-290 -70)"); return; }
    var k = Math.min(w / b.width, h / b.height, 0.6);
    g.setAttribute("transform", "translate(" + x + " " + y + ") scale(" + k.toFixed(3) + ") translate(" + (-(b.x + b.width / 2)).toFixed(1) + " " + (-(b.y + b.height / 2)).toFixed(1) + ")");
  });
}
function szabAttr(e) { return 'data-r="' + e.t.id + '"'; }

/* a falipolcon (mint a lakk-üvegcse): x = közép, y = a polc teteje; jobbra a kis árcímke / ✓ */
function szabPolcTetel(e, x, y) {
  var s = '<g class="szab-tetel" ' + szabAttr(e) + '><rect x="' + (x - 17) + '" y="' + (y - 25) + '" width="34" height="26" fill="transparent"/>';
  if (szabVilagit(e)) s += '<circle cx="' + (x - 2) + '" cy="' + (y - 11) + '" r="15" fill="url(#szalon-ecset-feny)"/>';
  s += szabRajz(e, x - 3, y - 12, 27, 20);   /* a korona nagyobb (szélesebb, mint egy üvegcse); a címke a jobb alsó sarkán */
  s += szabVan(e.t.id) ? pfPipa(x + 12, y - 9, 4.6) : pfArCimkeKicsi(x + 2, y - 10, e.t.ar, "csillampor");
  return s + '</g>';
}
/* a kis polcon (mint a szőrfesték-üveg): x = közép, y = a polc teteje; a sarokban a kis árcímke / ✓ */
function szabKisPolcTetel(e, x, y) {
  var s = '<g class="szab-tetel" ' + szabAttr(e) + '><rect x="' + (x - 12) + '" y="' + (y - 26) + '" width="24" height="27" fill="transparent"/>';
  if (szabVilagit(e)) s += '<circle cx="' + x + '" cy="' + (y - 10) + '" r="15" fill="url(#szalon-ecset-feny)"/>';
  s += szabRajz(e, x - 1, y - 8, 18, 15);
  s += szabVan(e.t.id) ? pfPipa(x + 8, y - 18, 4.4) : pfArCimkeKicsi(x - 2, y - 26, e.t.ar, "csillampor");
  return s + '</g>';
}
/* a pulton (mint a kefe): fehér doboz; ami rajtad van, sárga; ár a doboz alatt */
function szabPultTetel(e, x) {
  var rajta = szabOlt()[e.hely] === e.t.id, vil = SZAB_PROBA === e.t.id || (SZAB_LEVEVO && rajta);
  var s = '<g class="szab-tetel" ' + szabAttr(e) + '><rect x="' + (x - 16.5) + '" y="60" width="33" height="46" fill="transparent"/>';
  if (vil) s += '<circle cx="' + x + '" cy="81" r="20" fill="url(#szalon-ecset-feny)"/>';
  s += '<rect x="' + (x - 15) + '" y="66" width="30" height="30" rx="8" fill="' + (rajta ? "#fff6a8" : "#ffffff") + '" stroke="' + (rajta ? "#2f8f57" : "#8a4fd0") + '" stroke-width="' + (rajta ? 2.4 : 1.5) + '"/>';
  s += szabRajz(e, x, 81, 24, 22);
  if (!szabVan(e.t.id)) s += pfArCimke(x, 96, e.t.ar, "csillampor");
  return s + '</g>';
}

/* a nagy unikornis ruhája: a próbált holmi a helyén */
function szabOltozet() {
  var o = szabOlt(), uj = {}, k; for (k in o) uj[k] = o[k];
  if (SZAB_PROBA) { var e = szabTetel(SZAB_PROBA); if (e) uj[e.hely] = SZAB_PROBA; }
  return uj;
}

function szabosagSVG() {
  var c = LENYEK[mentes.leny], olt = szabOltozet(), ujonc = !SZAB_F && szabUjonc();
  var s = '<svg class="szalon-svg szab-svg' + (SZAB_LEVEVO ? " levevo" : "") + '" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">';
  s += '<defs><radialGradient id="szalon-ecset-feny" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff6a8" stop-opacity="0.95"/><stop offset="1" stop-color="#fff6a8" stop-opacity="0"/></radialGradient></defs>';
  s += '<rect x="0" y="0" width="400" height="300" fill="#f3e3f0"/><rect x="0" y="262" width="400" height="38" fill="#e8cfe0"/>';   /* fal + padló */

  /* FALIPOLC fent középen: koronák, fejdíszek (2 sor × 4, lapozós) */
  var fej = szabTetelek("fej"), lapok = pfLapok(fej.length, SZAB_OLDAL);
  SZAB_LAP.polc = pfLapSzorit(SZAB_LAP.polc, lapok);
  s += pfFalipolc(false, SZAB_LAP.polc, lapok, "szab-plapoz");
  fej.slice(SZAB_LAP.polc * SZAB_OLDAL, SZAB_LAP.polc * SZAB_OLDAL + SZAB_OLDAL).forEach(function (e, j) {
    s += szabPolcTetel(e, 147 + (j % 4) * 38, 31 + Math.floor(j / 4) * 25);
  });
  /* KIS POLC jobbra fent: felső sor nyakdíszek, alsó sor farokdíszek */
  s += pfKisPolc(false);
  szabTetelek("nyak").slice(0, 4).forEach(function (e, j) { s += szabKisPolcTetel(e, 313 + j * 24, 29); });
  szabTetelek("farok").slice(0, 4).forEach(function (e, j) { s += szabKisPolcTetel(e, 313 + j * 24, 56); });

  /* SZEKRÉNY balra: ami a hátra kerül — takarók, köpenyek, szárnyak (lapozós) */
  var hat = szabTetelek("hat").concat(szabTetelek("oldal"));
  lapok = pfLapok(hat.length, SZAB_OLDAL);
  SZAB_LAP.szekreny = pfLapSzorit(SZAB_LAP.szekreny, lapok);
  s += pfSzekreny({ cim: SZAB_F ? "takaró, szárny" : "köpenyek, szárnyak", villan: false, cls: "szab-tetel", lapCls: "szab-slapoz", lap: SZAB_LAP.szekreny, lapok: lapok,
    tetelek: hat.slice(SZAB_LAP.szekreny * SZAB_OLDAL, SZAB_LAP.szekreny * SZAB_OLDAL + SZAB_OLDAL).map(function (e) {
      var vil = szabVilagit(e);
      return { id: e.t.id, attr: szabAttr(e), megvan: szabVan(e.t.id), kezben: vil, ar: e.t.ar, penz: "csillampor",
        kep: function (tx, ty) {
          return '<rect x="' + (tx - 18) + '" y="' + (ty - 14) + '" width="36" height="28" rx="6" fill="' + (vil ? "#fff6a8" : "#f4f0f8") + '" stroke="' + (vil ? "#f0a800" : "#5c1010") + '" stroke-width="' + (vil ? 2.6 : 1.5) + '"/>' +
            szabRajz(e, tx, ty, 32, 24);
        } };
    }) });
  /* 🪝 levevő a lemosó helyén */
  s += pfLevevo("akaszto", SZAB_LEVEVO, "szab-levevo", 'data-l="1"');

  /* PULT jobbra (a kefék helye): a 3 lábdísz */
  s += pfPult("lábdíszek");
  szabTetelek("lab").slice(0, 3).forEach(function (e, j) { s += szabPultTetel(e, 311 + j * 33); });

  /* 🚪 újonc: ami még nem nyílt ki, előtte zárt spaletta (mint a fodrászat alvó polcain) */
  if (ujonc) s += szalonAlvo(8, 48, 100, 214, 1) + szalonAlvo(292, 60, 104, 70, 1);

  /* csillag-szőnyeg + a NAGY unikornis (ugyanott és akkora, mint a fodrásznál) */
  s += '<ellipse cx="208" cy="214" rx="92" ry="22" fill="#b98fd8"/>' + csillagSVG(208, 210, 26, "#ecdafb");
  s += '<g transform="translate(208,207)"><g id="szab-uni-forg" style="transform:scale(var(--dir,1),1)">' + (SZAB_F ? ufUnikornisSVG("szab-uni", c.rajz || "korall", 1.12, P().fKinezet || null, olt) : unikornisSVG("szab-uni", c, 1.12, olt, undefined, "regi")) + '</g></g>';
  if (SZAB_PROBA && !SZAB_DLG) s += pfProbaFelirat();

  s += pfBuborek(SZAB_SZOVEG);

  /* a gombsor: a levevővel a kézben a rajtad lévő holmik (koppints arra, amit levennél) — mint a lemosónál a részek */
  if (SZAB_LEVEVO) {
    var rajta = SZAB_SOR.filter(function (h) { return szabOlt()[h]; });
    if (rajta.length) {
      var w = Math.min(64, (270 - (rajta.length - 1) * 5) / rajta.length);
      rajta.forEach(function (h, i) {
        var x = 122 + i * (w + 5);
        s += szalonGomb("szab-lgomb", 'data-hely="' + h + '"', x, 242, w, 46,
          '<text x="' + (x + w / 2) + '" y="263" text-anchor="middle" font-size="15">' + SZAB_HELY[h].jel + '</text>' +
          '<text x="' + (x + w / 2) + '" y="283" text-anchor="middle" font-size="' + (w < 50 ? 8 : 9.5) + '" font-weight="800" fill="#5a3a90">' + SZAB_HELY[h].nev + '</text>', true);
      });
    }
  }
  return s + '</svg>';
}
/* a vásárló-ablak (Próbafülke), lent, hogy a próba látsszon */
function szabDlgHTML() {
  var e = SZAB_DLG && szabTetel(SZAB_DLG); if (!e) return "";
  var rajz = SZAB_F ? ufhBelyeg(e.t.id) : (e.hely === "lab" || !ruhaSVG(e.t.id)) && POLC_POZ[e.t.id] ? POLC_POZ[e.t.id] : ruhaSVG(e.t.id);
  var kep = '<svg width="96" height="81" class="szab-dlg-kep"><g>' + rajz + '</g></svg>';
  return pfDlgHTML({ kep: kep, nev: SZAB_HELY[e.hely].jel + ' ' + e.t.nev, ar: e.t.ar, penz: "csillampor", also: true });
}
function renderSzabosag() {
  var cp = $("szabosag-csillampor"); if (cp) cp.textContent = P().csillampor;
  var hp = $("szabosag-harmat"); if (hp) hp.textContent = (P().tunderharmat || 0);
  var host = $("szabosag-szinter"); if (!host) return;
  host.innerHTML = szabosagSVG() + szabDlgHTML();
  szabIgazit(host);
  var dk = host.querySelector(".szab-dlg-kep");   /* a vásárló-ablak képe: a rajz köré igazított nézet */
  if (dk) { try { var b = dk.firstChild.getBBox(); if (b.width) dk.setAttribute("viewBox", (b.x - 6) + " " + (b.y - 6) + " " + (b.width + 12) + " " + (b.height + 12)); } catch (e) { /* csendes: rejtett rajznak nincs mérete */ } }
  fotoGombTesz("szabosag");   /* 📷 ugyanott, mint a fodrásznál (foto.js) */
  host.querySelectorAll(".szalon-alvo").forEach(function (el) { szalonKot(el, function (e) { e.stopPropagation(); hangGomb(); szabMond(NYITAS_MONDAT.szalonPolc); renderSzabosag(); }); });
  host.querySelectorAll(".szab-tetel").forEach(function (el) { szalonKot(el, function () { szabKoppint(el.getAttribute("data-r")); }); });
  host.querySelectorAll(".szab-slapoz").forEach(function (el) { szalonKot(el, function () { hangGomb(); SZAB_LAP.szekreny += +el.getAttribute("data-d"); renderSzabosag(); }); });
  host.querySelectorAll(".szab-plapoz").forEach(function (el) { szalonKot(el, function () { hangGomb(); SZAB_LAP.polc += +el.getAttribute("data-d"); renderSzabosag(); }); });
  host.querySelectorAll(".szab-levevo").forEach(function (el) { szalonKot(el, szabLevevo); });
  host.querySelectorAll(".szab-lgomb").forEach(function (el) { szalonKot(el, function () { szabLevesz(el.getAttribute("data-hely")); }); });
  pfDlgKot(szabVesz, function () { hangGomb(); SZAB_DLG = null; szabProbaVege(); SZAB_SZOVEG = "Válassz egy holmit!"; renderSzabosag(); });
  var sugo = $("szabosag-sugo");
  if (sugo) sugo.textContent = SZAB_LEVEVO ? "Koppints arra, amit levennél! 🪝" : "Koppints egy holmira! 👗";
}
function szabMond(t) { SZAB_SZOVEG = t; mondd(t); }
function szabosagNyit(varazs) {
  try { speechSynthesis.cancel(); } catch (e) { /* csendes: nincs mit elhallgattatni */ }
  figyelStop();
  SZAB_F = !!varazs;
  var cim = document.querySelector("#kepernyo-szabosag .fej-cim"); if (cim) cim.textContent = SZAB_F ? "Varázsöltöző" : "Szabóság";
  szabProbaVege(); SZAB_DLG = null; SZAB_LEVEVO = false;
  SZAB_SZOVEG = "Válassz egy holmit!";
  mutat("kepernyo-szabosag");   /* előbb látszik: a képek mérete csak a látható képernyőn mérhető */
  renderSzabosag();
}
function szabProbaVege() { pfProbaVege(); SZAB_PROBA = null; }
/* koppintás egy holmira (szekrény, polc vagy pult) */
function szabKoppint(id) {
  hangGomb();
  var e = szabTetel(id); if (!e) return;
  var t = e.t, olt = szabOlt();
  szabProbaVege(); SZAB_DLG = null;
  if (SZAB_F && ufAlak(P()) !== "fantasy") { szabMond("Ez a holmi a varázsalakra való. Az odúban, a tükörnél változhatsz át!"); renderSzabosag(); return; }
  if (!SZAB_F && !olt.van[id] && ufKolcsonbenTol(id, mentes.leny)) {   /* 🎁 kölcsönben van egy másik lovadnál */
    szabMond("Ezt kölcsönadtad " + ufLoNev(ufKolcson()[id].nal) + " lovadnak. A tükörnél visszakérheted!"); renderSzabosag(); return;
  }
  if (SZAB_LEVEVO) {   /* az akasztóval a kézben: a rajtad lévőt leveszi */
    if (olt[e.hely] === id) { szabLevesz(e.hely); return; }
    if (karUnnepi(olt[e.hely])) { szabMond("Ez az ajándékdobozból van. A fodrászatban teheted vissza!"); renderSzabosag(); return; }
    szabMond("Ez nincs rajtad. Mit vegyek le?"); renderSzabosag(); return;
  }
  if (szabVan(id)) {
    if (olt[e.hely] === id) { szabMond("Ez már rajtam van!"); renderSzabosag(); return; }
    olt[e.hely] = id; ment(); hangCsilla();
    szabMond(egiSzett(olt) ? "Hű, összeillenek! Nézd, csillog!" : "Felvettem!");
    renderSzabosag(); return;
  }
  /* még nincs meg: 2 mp próba, aztán a vásárló-ablak */
  SZAB_PROBA = id; szabMond("Így néznél ki!"); hangCsilla(); renderSzabosag();
  pfProbaIndit(function () {
    if (SZAB_PROBA !== id) return;
    SZAB_DLG = id;
    pfDlgMondd(t.nev, t.ar, "csillampor");
    renderSzabosag();
  });
}
function szabVesz() {
  var e = SZAB_DLG && szabTetel(SZAB_DLG); SZAB_DLG = null;
  if (!e || P().csillampor < e.t.ar) { hangGomb(); szabProbaVege(); renderSzabosag(); return; }
  P().csillampor -= e.t.ar; vasarlasNaplo(e.t.id, e.t.ar, "csillampor");
  szabOlt().van[e.t.id] = 1;
  szabOlt()[e.hely] = e.t.id;   /* a megvett holmi rögtön rákerül */
  szabProbaVege();
  hangCsilla(); hangJo(); ment();
  szabMond(egiSzett(szabOlt()) ? "Megvan! És összeillenek, nézd, csillog!" : "Megvan! Már rajtad is van.");
  renderSzabosag();
}
/* 🪝 a levevő: előbb az akasztó, aztán a holmi */
function szabLevevo() {
  hangGomb();
  szabProbaVege(); SZAB_DLG = null;
  if (SZAB_LEVEVO) { SZAB_LEVEVO = false; szabMond("Válassz egy holmit!"); renderSzabosag(); return; }
  if (!SZAB_SOR.some(function (h) { return szabOlt()[h]; })) { szabMond("Most nincs rajtam semmi!"); renderSzabosag(); return; }
  SZAB_LEVEVO = true; szabMond("Mit vegyek le?"); renderSzabosag();
}
function szabLevesz(hely) {
  var olt = szabOlt();
  if (!olt[hely]) { hangGomb(); szabMond("Ez már nincs rajtam!"); renderSzabosag(); return; }
  olt[hely] = null; ment(); hangGomb();
  var marad = SZAB_SOR.some(function (h) { return olt[h]; });
  if (!marad) SZAB_LEVEVO = false;
  szabMond(marad ? "Levettem! Mást is?" : "Levettem!");
  renderSzabosag();
}
