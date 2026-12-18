/* ============ 6j5d) 🚩 ZÁSZLÓFAL — „Rakj ki minden zászlót!” · „Nincs több!” (Matekász-kastély, Zászlóterem; 1. kód-kör, 2026-12-18) ============
   Tervlap: terv/kastely-zaszloterem-tervlap.html (✅ D1–D4 A). A számolás a mindet.js-é, a lépcsők és a visszatérés a visszater.js-é, a terem a
   zaszloterem.js-é; itt a fal KÉPE és MENETE van (GEN.zaszlofal, JELENETEK.zaszlofal). Egy játék = 5 fal.
   A gyerek a vásznakra koppint, felülről telik a zászló; a kész felszáll a falra és ott marad. A zászlóra koppintva az utolsó csík lejön.
   Ismétlés: a régi megvillan (nem hiba). Feltételt sértő zászló nem megy fel (nem hiba). „Nincs több!”:
     • igaza van → „Igaz!”, a csoportok sorban felfénylenek; ha össze-vissza rakta ki (mkVoltRend), az is ugyanúgy jó, de utána REND-MUTATÓ
       (zfRendMutat, a producer kérése, 12-18): a zászlók csoportokba repülnek, és látszik, mi marad és mi cserél. Koppintásra továbbmegy;
     • korai → a zászlók csoportokba rendeződnek, a lyuk lüktet: 1. „Valami még hiányzik.” 2. egy kész csoport a minta („cseréld meg az alsó
       kettőt”), vagy a lyuk megkapja az elejét 3. végigvezetés, de a zászlót akkor is ő rakja ki. Utána a KÖVETKEZŐ fal kicsi, ugyanerről a lépcsőről.
   A falon sehol nincs szám. Kiskapu: a korai „Nincs több!” semmit nem ad; a végigvezetett fal nem léptet és nem ad jelvényt. */
["#9cc4ef", "#f0a3a3", "#f7e08a", "#c3aee8"].forEach(function (c, i) { VS_SZIN["zaszlofal" + (i + 1)] = { teto: c, csik: "#fff", sotet: "#6a4f7c", cimer: "🚩" }; });

/* a játék következő fala: a terv (vtTerv) a pálya elején készül, a J-n él; a mentésbe csak a kész fal kerül (vtKonyvel) */
GEN.zaszlofal = function () {
  var t = vtTar("zaszlofal"), terv = J.zfTerv || (J.zfTerv = vtTerv(t, 5)), regi = terv[Math.max(0, (J.allomasIdx || 1) - 1)] || 0;
  var lep = J.zfKicsi || (regi && regi < t.lep ? regi : Math.min(t.lep, MK_LEP_MAX));
  var kicsi = !!J.zfKicsi || (lep === t.lep && !vtLep(t, lep).ut);   /* új lépcső első fala: kicsi */
  var fal = mkFal(lep, kicsi, J.zfSzin); J.zfSzin = fal.szin.slice().sort().join("");
  var mind = mkMind(fal), sorok = mkFeladat(fal), sz = sorok.join(" ");
  return { csalad: "jelenet", jelenet: "zaszlofal", zf: { fal: fal, mind: mind, csop: mkCsoportok(mind), sorok: sorok, fent: [], most: "", rend: false, lyuk: null, tev: 0 },
           kartyaHTML: '<span class="bk-kerdes">' + sz + '</span>', szoveg: sz, felolvas: sz,
           helyes: "Nincs több!", joKiir: "Igaz!", keplet: sz + " (" + fal.szin.map(function (c) { return MK_SZIN[c]; }).join(", ") + ")", tipp: "",
           naplo: { tipus: "zaszlofal", kerdes: "lépcső " + lep + (kicsi ? " kicsi" : "") + " · " + mind.length + " zászló", forma: "j" } };
};

/* ═════════════════ A KÉP ═════════════════ */
/* pult: az asztal éle · szov / uzen: [x, y, szélesség, (magasság, betű)] · rud: a felső rúd y-ja · sor: a fal bal és jobb széle, zászló-nagyság ·
   egy: a csoportok egymás mellett (laptop) vagy egymás alatt (📱) · most: az épülő zászló · gomb · vaszon: [közép x, y, nagyság, köz] */
var ZF_ELR = {
  teljes:  { w: 900, h: 520, pult: 396, uni: [96, 408, .8], szov: [450, 30, 640, 46, 23], rud: 92, sor: [80, 820, 1], egy: 1, most: [450, 238, 1.3], gomb: [762, 318, 200, 64], vaszon: [450, 444, 1, 148], uzen: [196, 262, 270] },
  keskeny: { w: 360, h: 590, pult: 506, uni: [0, 0, .1], szov: [180, 32, 344, 56, 18], rud: 78, sor: [22, 338, .76], egy: 0, most: [86, 382, 1], gomb: [254, 452, 176, 62], vaszon: [180, 546, .66, 86], uzen: [254, 374, 190] } };
function zfElr(JL) { return ZF_ELR[JL.keskeny ? "keskeny" : "teljes"]; }
function zfTabla(x, y, w, h, sorok, fs, szin, cl) {   /* szöveg egy krém szalagon */
  var s = '<g transform="translate(' + x + ' ' + y + ')"><g class="' + (cl || "") + '"><rect x="' + -w / 2 + '" y="' + pcF(-h / 2) + '" width="' + w + '" height="' + pcF(h) + '" rx="22" fill="' + szin + '" stroke="#c9a24f" stroke-width="2.4"/>';
  sorok.forEach(function (t, i) { s += '<text y="' + pcF((i - (sorok.length - 1) / 2) * fs * 1.18 + fs * .35) + '" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="' + fs + '" fill="#5a3f66">' + t + '</text>'; });
  return s + '</g></g>';
}
function zfTor(t, w, fs) { var S = [], s = ""; t.split(" ").forEach(function (z) { if (s && (s + " " + z).length * fs * .52 > w) { S.push(s); s = z; } else s = s ? s + " " + z : z; }); S.push(s); return S; }
/* hol áll egy zászló: rendezetlenül a kirakás sorrendjében, rendezve a csoportja rúdján: h[sor] = [x, y, nagyság] */
function zfRend(JL) {
  var x = JL.f.zf, E = zfElr(JL), h = {}, rudak = [], a = E.sor[0], b = E.sor[1], m = E.sor[2];
  if (!x.rend) {
    var n = E.egy ? 6 : 3, r, db = Math.max(1, Math.ceil(x.fent.length / n));
    for (r = 0; r < db; r++) rudak.push([a, b, E.rud + r * 124]);
    x.fent.forEach(function (s, i) { h[s] = [a + (b - a) * (i % n + .5) / n, E.rud + Math.floor(i / n) * 124 + 13 * m, m]; });
    return { h: h, rudak: rudak };
  }
  x.csop.forEach(function (g, i) {
    var cw = (b - a) / x.csop.length, x0 = E.egy ? a + i * cw + 10 : a + 30, x1 = E.egy ? a + (i + 1) * cw - 10 : b - 30, y = E.egy ? E.rud : E.rud + i * 98, kb = Math.min(118, (x1 - x0) / g.mind.length);
    if (g.mind.some(function (s) { return x.fent.indexOf(s) >= 0 || (x.lyuk && x.lyuk.sor === s); })) rudak.push([x0, x1, y]);   /* egészen hiányzó csoport rúdja csak akkor, ha ott a lyuk */
    g.mind.forEach(function (s, j) { h[s] = [(x0 + x1) / 2 + (j - (g.mind.length - 1) / 2) * kb, y + 13 * m, E.egy ? m : .72]; });
  });
  return { h: h, rudak: rudak };
}
function zfRajz(JL) {
  var x = JL.f.zf, E = zfElr(JL), F = x.fal, R = zfRend(JL), Z = ZT_RAJZ, csopOf = {}, s = '<g pointer-events="none">' + Z.fal(E.w, E.pult);
  x.csop.forEach(function (g, i) { g.mind.forEach(function (m) { csopOf[m] = i; }); });
  var allit = function (p, b, cl, st) { return '<g transform="translate(' + pcF(p[0]) + ' ' + pcF(p[1]) + ') scale(' + p[2] + ')"><g class="' + (cl || "") + '"' + (st ? ' style="' + st + '"' : "") + '>' + b + '</g></g>'; };
  R.rudak.forEach(function (r) { s += Z.rud(r[0], r[1], r[2]); });
  var D = x.demo, regi = D && D.regi;
  x.fent.forEach(function (z, i) {
    if (D) {   /* rend-mutató: repülés a régi helyről, aztán csoportonként: a megtartott csík arany keretben */
      var p = R.h[z], cs = csopOf[z], g = x.csop[cs], m = 102 / F.csik, st = "", k = "";
      if (D.cs < 0) st = "--dx:" + pcF((regi[z][0] - p[0]) / p[2]) + "px;--dy:" + pcF((regi[z][1] - p[1]) / p[2]) + "px;animation-delay:" + (i * .12).toFixed(2) + "s";
      else if (cs > D.cs) st = "opacity:.35";
      if (cs === D.cs) k = '<rect x="-49" y="' + pcF(g.hely * m - 2) + '" width="98" height="' + pcF(m + 4) + '" rx="6" fill="none" stroke="#e8a800" stroke-width="6"/>';
      s += allit(p, Z.zaszlo(z, F.csik, D.cs === cs ? "zt-all" : "zt-leng", i * .7) + k, D.cs < 0 ? "zt-atrepul" : cs === D.cs ? "zt-minta" : "", st);
      return;
    }
    var cl = x.kesz ? "zt-sorfeny" : x.villan === z ? "zt-villan" : x.friss === z ? "zt-felszall" : x.minta === csopOf[z] ? "zt-minta" : "";
    s += allit(R.h[z], Z.zaszlo(z, F.csik, "zt-leng", i * .7), cl, x.kesz ? "animation-delay:" + (csopOf[z] * .35).toFixed(2) + "s" : "");
  });
  if (D && D.cs >= 0 && x.csop[D.cs].mind.length === 2) {   /* a két zászló között: az alsó kettő helyet cserél */
    var q = x.csop[D.cs].mind, q0 = R.h[q[0]], q1 = R.h[q[1]];
    s += '<g transform="translate(' + pcF((q0[0] + q1[0]) / 2) + ' ' + pcF(q0[1] + (102 - 102 / F.csik) * q0[2]) + ')"><g class="zt-sejt"><circle r="17" fill="#fffaf0" stroke="#e8a800" stroke-width="3"/><path d="M-5 9 V-8 M-9.5 -3.5 L-5 -9 L-.5 -3.5 M5 -9 V8 M.5 3.5 L5 9 L9.5 3.5" fill="none" stroke="#5a3f66" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></g></g>';
  }
  if (x.lyuk && !x.kesz) s += allit(R.h[x.lyuk.sor], Z.zaszlo(x.lyuk.mutat || "", F.csik, "zt-sejt", 0, true));
  s += '</g>';
  /* az épülő zászló */
  if (!x.kesz) s += Z.rud(E.most[0] - 62 * E.most[2], E.most[0] + 62 * E.most[2], E.most[1] - 12) + '<g class="zf-most">' + allit(E.most, Z.zaszlo(x.most, F.csik, "zt-all", 0), x.raz ? "zt-raz" : "") + '</g>';
  /* a vásznak (végigvezetésnél a következő lüktet) */
  var kov = x.vez && x.lyuk ? x.lyuk.sor.charAt(x.most.length) : null;
  F.szin.forEach(function (c, i) {
    var px = E.vaszon[0] + (i - (F.szin.length - 1) / 2) * E.vaszon[3];
    s += '<g class="zf-vaszon" data-szin="' + c + '" transform="translate(' + pcF(px) + ' ' + E.vaszon[1] + ') scale(' + E.vaszon[2] + ')"' + (x.most.indexOf(c) >= 0 || x.kesz ? ' opacity=".38"' : '') + '><rect x="-65" y="-46" width="130" height="96" fill="transparent"/><g class="' + (kov === c ? "zt-sejt" : "") + '">' + Z.vaszon(c) + '</g></g>';
  });
  if (!x.kesz) {
    var G = E.gomb;
    s += '<g class="zf-nincs" transform="translate(' + G[0] + ' ' + G[1] + ')"><g class="' + (x.vez && !x.lyuk ? "zt-sejt" : "") + '"><rect x="' + -G[2] / 2 + '" y="' + -G[3] / 2 + '" width="' + G[2] + '" height="' + G[3] + '" rx="' + G[3] / 2 + '" fill="#8a5fb0" stroke="#5a3f78" stroke-width="3"/><path d="M' + (-G[2] / 2 + 26) + ' ' + (-G[3] / 2 + 9) + ' H' + (G[2] / 2 - 26) + '" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"/><text y="9" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="26" fill="#fff">Nincs több!</text></g></g>';
  }
  /* a feladat (lüktet, ha épp a feltételt sértette meg) és az üzenet */
  var T = E.szov;
  s += '<g pointer-events="none">' + zfTabla(T[0], T[1], T[2], T[3], JL.keskeny ? x.sorok : [x.sorok.join(" ")], T[4], "#fffaf0", x.feltHiba ? "zt-sejt" : "");
  if (x.uzen && D) { var dw = JL.keskeny ? 336 : 520, df = JL.keskeny ? 18 : 23, ds = []; x.uzen.replace(/\. /g, ".|").split("|").forEach(function (t) { ds = ds.concat(zfTor(t, dw - 30, df)); }); s += zfTabla(E.w / 2, JL.keskeny ? 440 : 290, dw, ds.length * df * 1.18 + 24, ds, df, "#fff3c8"); }
  else if (x.uzen) { var U = E.uzen, uf = JL.keskeny ? 18 : 22, us = zfTor(x.uzen, U[2] - 30, uf); s += zfTabla(JL.keskeny && x.kesz ? 180 : U[0], JL.keskeny && x.kesz ? 440 : U[1], U[2], us.length * uf * 1.18 + 20, us, uf, "#fff3c8"); }
  return s + '</g>' + Z.defs();
}

/* ═════════════════ A MENET ═════════════════ */
function zfSzol(x, t, tart) { x.uzen = t; x.uzenTart = !!tart; jlRajz(); mondd(t); }   /* tart: a felirat a következő koppintásnál is marad */
function zfVar(L, ms, k) { L.lezart = true; kcVar(L.f, ms, function () { L.lezart = false; k(); jlRajz(); }); }   /* ms múlva vagy koppintásra tovább */
function zfLyuk(x) { x.lyuk = mkHiany(x.csop, x.fent); x.minta = null; if (x.lyuk && x.vez) x.lyuk.mutat = x.lyuk.sor; }
function zfSzin(L, c) {
  var x = L.f.zf, F = x.fal, kell = x.vez && x.lyuk ? x.lyuk.sor.charAt(x.most.length) : null;
  if (x.most.indexOf(c) >= 0) { zfSzol(x, "Ez a szín már rajta van."); return; }
  if (x.vez && !x.lyuk) return;                                                           /* már mind fent van: a gomb lüktet */
  if (kell && kell !== c) { zfSzol(x, "Most a " + MK_SZIN[kell] + " jön.", true); return; }
  if (!x.uzenTart) x.uzen = "";
  x.friss = null; hangGomb();
  x.most += c;
  if (x.most.length < F.csik) { jlRajz(); return; }
  var z = x.most;
  if (!mkJo(F, z)) {
    x.raz = true; x.feltHiba = true; zfSzol(x, mkFeltHiba(F));
    zfVar(L, 2000, function () { x.raz = false; x.feltHiba = false; x.most = ""; x.uzen = ""; }); return;
  }
  if (x.fent.indexOf(z) >= 0) {
    x.villan = z; zfSzol(x, "Ez már fent van.");
    zfVar(L, 1700, function () { x.villan = null; x.most = ""; x.uzen = ""; }); return;
  }
  x.fent.push(z); x.most = ""; x.friss = z; hangCsilla();
  if (x.vez) { zfLyuk(x); x.uzen = x.lyuk ? "" : "Most már mind fent van!"; if (x.uzen) mondd(x.uzen); }
  else if (x.lyuk && x.lyuk.sor === z) { x.lyuk = null; x.minta = null; x.uzen = ""; }
  jlRajz();
}
function zfNincs(L) {
  var f = L.f, x = f.zf;
  x.friss = null; hangGomb();
  if (!x.fent.length) { zfSzol(x, "Előbb rakj ki egyet!"); return; }
  if (x.fent.length === x.mind.length) { zfIgaz(L); return; }
  if (x.vez) { zfSzol(x, "Itt még hiányzik egy.", true); return; }   /* végigvezetés közben: nem új tévedés */
  x.tev++; x.most = ""; x.rend = true;
  jlRossz("Nincs több! (" + x.fent.length + "/" + x.mind.length + ")", f.naplo);
  if (x.tev >= 3) x.vez = true;
  zfLyuk(x);
  if (x.vez) { zfSzol(x, "Nézzük meg együtt, lépésről lépésre!", true); return; }
  if (x.tev === 1) { zfSzol(x, "Valami még hiányzik.", true); return; }
  var m = mkMinta(x.csop, x.fent, x.lyuk);
  if (m >= 0) { x.minta = m; zfSzol(x, "Itt is cseréld meg az alsó kettőt!", true); return; }
  x.lyuk.mutat = x.lyuk.sor.slice(0, x.csop[x.lyuk.cs].hely + 1);
  zfSzol(x, "Így kezdődik. Folytasd!", true);
}
/* a rend-mutató: ⓪ repülés a csoportokba → csoportonként egy mondat. Egy játékban egyszer teljes, utána csak a rendeződés látszik.
   Csak kép: a válasz már el van könyvelve, semmit nem vesz el és nem ad. Minden lépés koppintásra továbbmegy. */
function zfRendMutat(L, regi, kesz) {
  var f = L.f, x = f.zf, teljes = !J.zfRendVolt, el = function () { return JL === L && J && J.feladat === f; };
  J.zfRendVolt = true; x.rend = true;
  (function lep(cs) {
    if (!el()) return;
    if (cs >= (teljes ? x.csop.length : 0)) { x.demo = null; x.uzen = "Igaz!"; kesz(); return; }
    x.demo = { cs: cs, regi: regi }; x.uzen = cs < 0 ? "Nézd, rendben kirakva nem marad ki egy sem!" : mkRendMondat(x.csop, cs);
    jlRajz(); mondd(x.uzen);
    kcVar(f, cs < 0 ? 3600 : x.uzen.length > 30 ? 4600 : 2800, function () { lep(cs + 1); });
  })(-1);
}
function zfIgaz(L) {
  var f = L.f, x = f.zf, t = vtTar("zaszlofal");
  if (!J.zfVolt) { J.zfVolt = true; t.jatek++; }
  vtKonyvel(t, { lep: x.fal.lep, kicsi: x.fal.kicsi, elsore: !x.tev, vezetett: !!x.vez }, MK_LEP_MAX);
  J.zfKicsi = x.vez ? x.fal.lep : 0;   /* végigvezetés után a következő fal ugyanerről a lépcsőről, kicsiben */
  ment();
  var mutat = !x.vez && !mkVoltRend(x.fent), regi = mutat ? zfRend(L).h : null;   /* a végigvezetés már megmutatta a rendet */
  x.kesz = true; if (!mutat) x.rend = true; x.lyuk = null; x.minta = null; x.most = ""; x.uzen = "Igaz!";
  hangCsilla(); mondd("Igaz!");
  var allVege = taModE() && taAllomasVege();   /* a jó válasz pillanatában kell eldönteni (az értékelés lépteti a számlálót) */
  jlJo("Igaz!", null, function (tovabb) {
    var veg = allVege ? function () { L.zfAll = true; if (taUtolso()) bhVege(L, tovabb); else bhAllomas(L, tovabb); } : tovabb;
    if (mutat) kcVar(f, 1400, function () { zfRendMutat(L, regi, veg); }); else kcVar(f, 2400, veg);
  });
}
JELENETEK.zaszlofal = {
  kep: function (L) { var E = zfElr(L); return { vb: "0 0 " + E.w + " " + E.h, tabla: null, uni: E.uni }; },
  indit: function (L) { return bhBelep(L, "zaszloterem"); },
  utan: function (L) { if (L.uni && L.keskeny) L.uni.style.display = "none"; },   /* telefonon nincs hely az asztal mellett */
  rajz: function (L) { return bhRajz(L, zfRajz(L), "zaszloterem"); },
  katt: function (L, t) {
    var x = L.f.zf, v; if (x.kesz || !t.closest) return;
    if ((v = t.closest(".zf-vaszon"))) zfSzin(L, v.getAttribute("data-szin"));
    else if (t.closest(".zf-nincs")) zfNincs(L);
    else if (t.closest(".zf-most") && x.most) { x.most = x.most.slice(0, -1); hangGomb(); jlRajz(); }
  },
  gepi: function (L) {   /* a hiányzó zászlók csíkonként, a végén „Nincs több!”; rossz: a korai „Nincs több!” */
    var x = L.f.zf, k = [], fent = x.fent.slice(), h, i; if (x.kesz) return { katt: [] };
    for (i = 0; i < x.most.length; i++) k.push("#jl-svg .zf-most");
    while ((h = mkHiany(x.csop, fent))) { h.sor.split("").forEach(function (c) { k.push('#jl-svg .zf-vaszon[data-szin="' + c + '"]'); }); fent.push(h.sor); }
    return { katt: k.concat("#jl-svg .zf-nincs"), rossz: x.fent.length < x.mind.length ? "#jl-svg .zf-nincs" : null };
  }
};
