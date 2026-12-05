/* ============ 10e2) 🧵 SZABÓSÁG — a holmik próbája és vétele (terv/korona-kopeny-rajzterv.html 4–5. rész, jóváhagyva 2026-12-05) ============
   Az utcán a fodrász mellett, belépő nélkül. A fodrászat elemeiből épül (Próbafülke, probafulke.js), ugyanott és ugyanúgy:
     • balra a szekrény 2×4 holmival, ✓ vagy ✨-árcímke, lapozó; a tetején FÜLEK (fej, nyak, hát, láb, szárny, farok)
     • koppintás egy még meg nem vett holmira: 2 mp-re felveszi („Így néznél ki!”), aztán a vásárló-ablak (lent)
     • a megvett holmi RÖGTÖN rákerül (egy helye van, nincs ecset-lépés); a már megvettre koppintva felveszi
     • 🪝 levevő a lemosó helyén: előbb az akasztó, aztán a holmi (a gombsoron vagy a szekrényben)
     • jobbra fönt a tükör (benne a tükörkép) + 📷; a buborék a fej magasságában
   A holmik a RUHAK táblából jönnek (odu.js + egi-ruhak.js); a bolt „Holmik” fülét ez váltja ki (boltFulek, kert.js).
   Az odú szekrénye marad: abban csak a már megvett holmik vannak, ár nélkül. */
var SZAB_FULEK = [
  { id: "fej", jel: "👑", cim: "fejdíszek", nev: "fejdísz" }, { id: "nyak", jel: "📿", cim: "nyakdíszek", nev: "nyakdísz" },
  { id: "hat", jel: "🧥", cim: "takarók, köpenyek", nev: "takaró" }, { id: "lab", jel: "🧦", cim: "lábdíszek", nev: "lábdísz" },
  { id: "oldal", jel: "🕊️", cim: "szárnyak", nev: "szárny" }, { id: "farok", jel: "🎀", cim: "farokdíszek", nev: "farokdísz" }
];
var SZAB_OLDAL = 8;
var SZAB_FUL = "fej";
var SZAB_LAP = {};             /* fülenként a lap */
var SZAB_PROBA = null;         /* a 2 mp-es próba alatt (és a „Megveszed?” alatt) ezt a holmit viseli */
var SZAB_DLG = null;           /* a megvételre kérdezett holmi id-je */
var SZAB_LEVEVO = false;       /* 🪝 a kézben */
var SZAB_VILLAN = false;       /* a szekrény egyszer felvillan */
var SZAB_SZOVEG = "Válassz egy holmit!";

/* az újoncnál (a frissítések napjáig) csak a fej és a nyak, mindkettőből a két legolcsóbb — mint régen a bolt polca */
function szabFulek() {
  if (typeof nyitasBoltFulek === "function" && nyitasBoltFulek()) return SZAB_FULEK.filter(function (f) { return f.id === "fej" || f.id === "nyak"; });
  return SZAB_FULEK;
}
function szabTetelek(ful) {
  var l = RUHAK[ful] || [];
  if (typeof nyitasBoltFulek === "function" && nyitasBoltFulek()) l = l.filter(function (t) { return !t.emlek; }).slice(0, 2);
  return l;
}
function szabTetel(id) {
  var r = null;
  SZAB_FULEK.forEach(function (f) { (RUHAK[f.id] || []).forEach(function (t) { if (t.id === id) r = { t: t, ful: f.id }; }); });
  return r;
}
function szabVan(id) { return !!P().oltozet.van[id]; }

/* a holmi képe a szekrényben: a rajza (ruhaSVG), a dobozba illesztve (szabIgazit a rajzolás után); a lábdísz és a sál a polc-képpel */
function szabKep(t, ful, tx, ty, kiemel) {
  var rajz = (ful === "lab" || !ruhaSVG(t.id)) && POLC_POZ[t.id] ? '<g data-polc="1">' + POLC_POZ[t.id] + '</g>' : ruhaSVG(t.id);
  return '<rect x="' + (tx - 18) + '" y="' + (ty - 14) + '" width="36" height="28" rx="6" fill="' + (kiemel ? "#fff6a8" : "#f4f0f8") + '" stroke="' + (kiemel ? "#f0a800" : "#5c1010") + '" stroke-width="' + (kiemel ? 2.6 : 1.5) + '"/>' +
    '<g class="szab-kep" data-x="' + tx + '" data-y="' + ty + '" transform="translate(' + tx + ' ' + ty + ') scale(.3) translate(-290 -70)">' + rajz + '</g>';
}
/* a képek a dobozukba: a rajz befoglaló téglalapja a 32×24-es belső részre (csak látható képernyőn mérhető) */
function szabIgazit(host) {
  host.querySelectorAll(".szab-kep").forEach(function (g) {
    var b; try { g.setAttribute("transform", ""); b = g.getBBox(); } catch (e) { b = null; }
    var x = +g.getAttribute("data-x"), y = +g.getAttribute("data-y");
    if (!b || !b.width || !b.height) { g.setAttribute("transform", "translate(" + x + " " + y + ") scale(.3) translate(-290 -70)"); return; }
    var k = Math.min(32 / b.width, 24 / b.height, 0.6);
    g.setAttribute("transform", "translate(" + x + " " + y + ") scale(" + k.toFixed(3) + ") translate(" + (-(b.x + b.width / 2)).toFixed(1) + " " + (-(b.y + b.height / 2)).toFixed(1) + ")");
  });
}

/* a nagy unikornis ruhája: a próbált holmi a helyén */
function szabOltozet() {
  var o = P().oltozet, uj = {}, k; for (k in o) uj[k] = o[k];
  if (SZAB_PROBA) { var e = szabTetel(SZAB_PROBA); if (e) uj[e.ful] = SZAB_PROBA; }
  return uj;
}

function szabosagSVG() {
  var c = LENYEK[mentes.leny], olt = szabOltozet(), fl = szabFulek();
  if (!fl.some(function (f) { return f.id === SZAB_FUL; })) SZAB_FUL = fl[0].id;
  var ful = SZAB_FUL, fd = SZAB_FULEK.filter(function (f) { return f.id === ful; })[0];
  var s = '<svg class="szalon-svg szab-svg' + (SZAB_LEVEVO ? " levevo" : "") + '" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">';
  s += '<defs><radialGradient id="szalon-ecset-feny" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff6a8" stop-opacity="0.95"/><stop offset="1" stop-color="#fff6a8" stop-opacity="0"/></radialGradient>' +
    '<clipPath id="szab-tukor-clip"><ellipse cx="348" cy="64" rx="32" ry="54"/></clipPath></defs>';
  s += '<rect x="0" y="0" width="400" height="300" fill="#f3e3f0"/><rect x="0" y="262" width="400" height="38" fill="#e8cfe0"/>';   /* fal + padló */
  s += '<g fill="#e6cfe2"><path d="' + kkCs5(160, 24, 6, 2.6) + '"/><path d="' + kkCs5(250, 40, 4.5, 2) + '"/><path d="' + kkCs5(208, 14, 3.5, 1.5) + '"/></g>';

  /* SZEKRÉNY (közös Próbafülke-szekrény) a fülekkel */
  var lista = szabTetelek(ful), lapok = pfLapok(lista.length, SZAB_OLDAL), lap = SZAB_LAP[ful] = pfLapSzorit(SZAB_LAP[ful] || 0, lapok);
  s += pfSzekreny({ cim: fd.cim, villan: SZAB_VILLAN, cls: "szab-tetel", lapCls: "szab-lapoz", lap: lap, lapok: lapok,
    fulek: fl.map(function (f) { return { id: f.id, jel: f.jel, aktiv: f.id === ful }; }),
    tetelek: lista.slice(lap * SZAB_OLDAL, lap * SZAB_OLDAL + SZAB_OLDAL).map(function (t) {
      var jelolt = SZAB_PROBA === t.id || (SZAB_LEVEVO && P().oltozet[ful] === t.id);
      return { id: t.id, attr: 'data-r="' + t.id + '"', megvan: szabVan(t.id), kezben: jelolt, ar: t.ar, penz: "csillampor",
        kep: function (tx, ty) { return szabKep(t, ful, tx, ty, jelolt); } };
    }) });
  /* 🪝 levevő a lemosó helyén */
  s += pfLevevo("akaszto", SZAB_LEVEVO, "szab-levevo", 'data-l="1"');

  /* TÜKÖR a falon, jobbra fönt (benne a tükörkép) */
  s += '<ellipse cx="348" cy="64" rx="36" ry="58" fill="#e0b24a" stroke="#a07a20" stroke-width="2"/><ellipse cx="348" cy="64" rx="32" ry="54" fill="#e3f3fa"/>';
  s += '<g clip-path="url(#szab-tukor-clip)"><g transform="translate(350,100) scale(-1,1)">' + unikornisSVG("szab-tukor-uni", c, 0.36, olt) + '</g>' +
    '<path d="M326 30 L338 18 M326 46 L346 26" stroke="#fff" stroke-width="3.5" opacity=".6" stroke-linecap="round"/></g>';

  /* csillag-szőnyeg + a NAGY unikornis (ugyanott és akkora, mint a fodrásznál) */
  s += '<ellipse cx="208" cy="214" rx="92" ry="22" fill="#b98fd8"/>' + csillagSVG(208, 210, 26, "#ecdafb");
  s += '<g transform="translate(208,207)"><g id="szab-uni-forg" style="transform:scale(var(--dir,1),1)">' + unikornisSVG("szab-uni", c, 1.12, olt) + '</g></g>';
  if (SZAB_PROBA && !SZAB_DLG) s += pfProbaFelirat();

  s += pfBuborek(SZAB_SZOVEG);

  /* a gombsor: a levevővel a kézben a rajtad lévő holmik (koppints arra, amit levennél) */
  if (SZAB_LEVEVO) {
    var rajta = SZAB_FULEK.filter(function (f) { return P().oltozet[f.id]; });
    if (rajta.length) {
      var w = Math.min(64, (270 - (rajta.length - 1) * 5) / rajta.length);
      rajta.forEach(function (f, i) {
        var x = 122 + i * (w + 5), t = szabTetel(P().oltozet[f.id]);
        s += szalonGomb("szab-lgomb", 'data-ful="' + f.id + '"', x, 242, w, 46,
          '<text x="' + (x + w / 2) + '" y="' + 263 + '" text-anchor="middle" font-size="15">' + f.jel + '</text>' +
          '<text x="' + (x + w / 2) + '" y="' + 283 + '" text-anchor="middle" font-size="' + (w < 50 ? 8 : 9.5) + '" font-weight="800" fill="#5a3a90">' + (t ? f.nev : "") + '</text>', true);
      });
    }
  }
  return s + '</svg>';
}
/* a vásárló-ablak (Próbafülke), lent, hogy a próba látsszon */
function szabDlgHTML() {
  var e = SZAB_DLG && szabTetel(SZAB_DLG); if (!e) return "";
  var rajz = (e.ful === "lab" || !ruhaSVG(e.t.id)) && POLC_POZ[e.t.id] ? POLC_POZ[e.t.id] : ruhaSVG(e.t.id);
  var kep = '<svg width="96" height="81" class="szab-dlg-kep"><g>' + rajz + '</g></svg>';
  var fd = SZAB_FULEK.filter(function (f) { return f.id === e.ful; })[0];
  return pfDlgHTML({ kep: kep, nev: fd.jel + ' ' + e.t.nev, ar: e.t.ar, penz: "csillampor", also: true });
}
function renderSzabosag() {
  var cp = $("szabosag-csillampor"); if (cp) cp.textContent = P().csillampor;
  var hp = $("szabosag-harmat"); if (hp) hp.textContent = (P().tunderharmat || 0);
  var host = $("szabosag-szinter"); if (!host) return;
  host.innerHTML = szabosagSVG() + szabDlgHTML();
  szabIgazit(host);
  var dk = host.querySelector(".szab-dlg-kep");   /* a vásárló-ablak képe: a rajz köré igazított nézet */
  if (dk) { try { var b = dk.firstChild.getBBox(); if (b.width) dk.setAttribute("viewBox", (b.x - 6) + " " + (b.y - 6) + " " + (b.width + 12) + " " + (b.height + 12)); } catch (e) {} }
  fotoGombTesz("szabosag");   /* 📷 a tükörnél (foto.js) */
  host.querySelectorAll(".pf-ful").forEach(function (el) { szalonKot(el, function () { szabFul(el.getAttribute("data-ful")); }); });
  host.querySelectorAll(".szab-tetel").forEach(function (el) { szalonKot(el, function () { szabKoppint(el.getAttribute("data-r")); }); });
  host.querySelectorAll(".szab-lapoz").forEach(function (el) { szalonKot(el, function () { hangGomb(); SZAB_LAP[SZAB_FUL] = (SZAB_LAP[SZAB_FUL] || 0) + (+el.getAttribute("data-d")); renderSzabosag(); }); });
  host.querySelectorAll(".szab-levevo").forEach(function (el) { szalonKot(el, szabLevevo); });
  host.querySelectorAll(".szab-lgomb").forEach(function (el) { szalonKot(el, function () { szabLevesz(el.getAttribute("data-ful")); }); });
  pfDlgKot(szabVesz, function () { hangGomb(); SZAB_DLG = null; szabProbaVege(); SZAB_SZOVEG = "Válassz egy holmit!"; renderSzabosag(); });
  SZAB_VILLAN = false;
  var sugo = $("szabosag-sugo");
  if (sugo) sugo.textContent = SZAB_LEVEVO ? "Koppints arra, amit levennél! 🪝" : "Koppints egy holmira! 👗";
}
function szabMond(t) { SZAB_SZOVEG = t; mondd(t); }
function szabosagNyit() {
  try { speechSynthesis.cancel(); } catch (e) {}
  figyelStop();
  szabProbaVege(); SZAB_DLG = null; SZAB_LEVEVO = false;
  SZAB_SZOVEG = "Válassz egy holmit!";
  mutat("kepernyo-szabosag");   /* előbb látszik: a képek mérete csak a látható képernyőn mérhető */
  renderSzabosag();
}
function szabProbaVege() { pfProbaVege(); SZAB_PROBA = null; }
function szabFul(id) {
  hangGomb();
  if (id === SZAB_FUL) return;
  szabProbaVege(); SZAB_DLG = null;
  SZAB_FUL = id;
  renderSzabosag();
}
/* koppintás egy holmira a szekrényben */
function szabKoppint(id) {
  hangGomb();
  var e = szabTetel(id); if (!e) return;
  var t = e.t, olt = P().oltozet;
  szabProbaVege(); SZAB_DLG = null;
  if (SZAB_LEVEVO) {   /* az akasztóval a kézben: a rajtad lévőt leveszi */
    if (olt[e.ful] === id) { szabLevesz(e.ful); return; }
    szabMond("Ez nincs rajtad. Mit vegyek le?"); renderSzabosag(); return;
  }
  if (szabVan(id)) {
    if (olt[e.ful] === id) { szabMond("Ez már rajtam van!"); renderSzabosag(); return; }
    olt[e.ful] = id; ment(); hangCsilla();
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
  P().oltozet.van[e.t.id] = 1;
  P().oltozet[e.ful] = e.t.id;   /* a megvett holmi rögtön rákerül */
  szabProbaVege();
  hangCsilla(); hangJo(); ment();
  szabMond(egiSzett(P().oltozet) ? "Megvan! És összeillenek, nézd, csillog!" : "Megvan! Már rajtad is van.");
  renderSzabosag();
}
/* 🪝 a levevő: előbb az akasztó, aztán a holmi */
function szabLevevo() {
  hangGomb();
  szabProbaVege(); SZAB_DLG = null;
  if (SZAB_LEVEVO) { SZAB_LEVEVO = false; szabMond("Válassz egy holmit!"); renderSzabosag(); return; }
  if (!SZAB_FULEK.some(function (f) { return P().oltozet[f.id]; })) { szabMond("Most nincs rajtam semmi!"); renderSzabosag(); return; }
  SZAB_LEVEVO = true; szabMond("Mit vegyek le?"); renderSzabosag();
}
function szabLevesz(ful) {
  var olt = P().oltozet;
  if (!olt[ful]) { hangGomb(); szabMond("Ez már nincs rajtam!"); renderSzabosag(); return; }
  olt[ful] = null; ment(); hangGomb();
  var marad = SZAB_FULEK.some(function (f) { return olt[f.id]; });
  if (!marad) SZAB_LEVEVO = false;
  szabMond(marad ? "Levettem! Mást is?" : "Levettem!");
  renderSzabosag();
}
