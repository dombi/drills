/* ============ 6j5e) 🎼 KOTTAÁLLVÁNY — „Írd fel, milyen művelettel számolod ki!” (Matekász-kastély, Bálterem; 1. kód-kör, 2026-12-19) ============
   Képernyő: terv/kastely-balterem-szamolos-kepernyo.html (✅ mind A). A feladatok és az elbírálás a muvelet.js-é, a lépcsők a visszater.js-é, a
   terem a balterem.js-é; itt a KÉP és a MENET van (GEN.balterem, JELENETEK.balterem). Egy játék = 5 feladat.
   A gyerek üres lapra írja fel az egész műveletet és az eredményt (BILLENTYŰZETEN, mint minden pályán; telefonon a lapra koppintva a telefon billentyűzete jön fel. Képernyős számgomb NINCS: a producer, 12-19); a lap nem árulja el, hány szám kell.
     • jó → „Igaz!”, és jön a következő (magyarázat nincs) · jó művelet, rossz eredmény → „A művelet jó. Számold ki újra!” (végigvezetés ebből nem lesz)
     • jó szám, más művelet → „Ennyi! Milyen művelettel jött ki?” (elsőre nem hiba)
     • 1. tévedés → egy kérdés a saját hibájához (vzOka) · 2. tévedés vagy „Segíts!” → VÉGIGVEZETÉS (vegigvezetes.js)
     • végigvezetés után a következő feladat a TESTVÉRE: ugyanilyen, más számokkal, kép nélkül (P().visszater.balterem.testver: kilépés után is megvan)
   Képet magától semmi nem nyit. Feljebb lépni csak segítség nélküli, elsőre jó válasszal lehet, kétszer egymás után (visszater.js). */
["#f3b4cb", "#a9c8f0", "#f6df9a", "#cdb8f0"].forEach(function (c, i) { VS_SZIN["balterem" + (i + 1)] = { teto: c, csik: "#fff", sotet: "#6a4f7c", cimer: "💃" }; });

function kaMinta(lep, kicsi, t) {   /* egy játékon belül előbb minden fajta sorra kerül; az ⑤ lépcsőn felváltva jön, ahol felezni kell, és ahol nem */
  var L = MV_LEPCSO[lep][kicsi ? "kicsi" : "rendes"], ut = lep === 5 && !kicsi ? t.felez : null, mas = function (i) { return typeof ut !== "boolean" || mvFelez(L[i]) !== ut; }, v = J.kaVolt || (J.kaVolt = {}), k = lep + (kicsi ? "k" : ""), jo = [], i;
  if (!v[k]) v[k] = [];
  for (i = 0; i < L.length; i++) if (v[k].indexOf(i) < 0 && !v[k].some(function (u) { return v[k].length < 2 && L[u][0] === L[i][0]; })) jo.push(i);
  jo = jo.filter(mas);
  if (!jo.length) { v[k] = v[k].slice(-1); for (i = 0; i < L.length; i++) if ((L.length < 2 || v[k].indexOf(i) < 0) && mas(i)) jo.push(i); }
  i = jo[veletlen(0, jo.length - 1)]; v[k].push(i); if (lep === 5) t.felez = mvFelez(L[i]); return L[i];
}
/* a ④ és az ⑤ együtt számít biztosnak: ha bármelyik visszajön, a párja is jön vele, egy feladat, ahol felezni kell, és egy, ahol nem (tervlap 5. pont) */
function kaParban(t, terv) {
  if (t.lep < 6 || !terv.some(function (l) { return (l === 4 || l === 5) && vtAllapot(t, l) !== "stabil"; })) return terv;
  var h = [[1, 3], [2, 4], [1, 4]][veletlen(0, 2)], p = veletlen(0, 1) ? [4, 5] : [5, 4]; t.felez = true;   /* true: az ⑤ most olyat ad, ahol nem kell felezni */
  return terv.map(function (_, i) { var k = h.indexOf(i); return k < 0 ? 0 : p[k]; });
}
function kaErint() { return !!(window.matchMedia && matchMedia("(pointer: coarse)").matches); }
function kaKer() { return kaErint() ? "Koppints a lapra, és írd fel, milyen művelettel számolod ki!" : "Írd fel, milyen művelettel számolod ki!"; }
GEN.balterem = function () {
  var t = vtTar("balterem"), terv = J.kaTerv || (J.kaTerv = kaParban(t, vtTerv(t, 5, +palyaFelulir("balterem").regi || 0))), regi = terv[Math.max(0, (J.allomasIdx || 1) - 1)] || 0;
  var T = t.testver && t.testver.m && MV_LEPCSO[t.testver.lep] ? t.testver : null;
  var lep = T ? T.lep : regi && regi < t.lep ? regi : Math.min(t.lep, mvLepMax()), pr = T ? 0 : Math.min(mvProbaLep(), MV_LEP_KESZ); if (pr) { lep = pr; regi = 0; }
  var kicsi = T ? MV_LEPCSO[lep].kicsi.some(function (q) { return q.join() === T.m.join(); }) : (pr || lep === t.lep) && !vtLep(t, lep).ut;   /* új gondolat első feladata: kicsi */
  var m = mvFeladat(lep, kicsi, T ? T.m : kaMinta(lep, kicsi, t)), sz = m.sorok.join(" ");
  return { csalad: "jelenet", jelenet: "balterem", ka: { m: m, a: [], e: null, tev: 0, hogy: 0, szam: 0, vez: null, kesz: false, uzen: (T ? "Most egy ilyen egyedül! " : "") + kaKer() },
           kartyaHTML: '<span class="bk-kerdes">' + sz + '</span>', szoveg: sz, felolvas: sz, helyes: m.e, joKiir: "Igaz!", keplet: m.jelek.join(" "), tipp: "",
           naplo: { tipus: "balterem", kerdes: "lépcső " + lep + (kicsi ? " kicsi" : "") + (T ? " testvér" : "") + " · " + m.minta + " = " + m.e, forma: "j" } };
};

/* ═════════════════ A KÉP ═════════════════ */
/* fal: a padló éle · lap: a kottaállvány [közép x, felső y, nagyság] · uzen: [x, y, szélesség, betű]; a végigvezetés elrendezése: vzHely */
var KA_ELR = {
  teljes:  { w: 900, h: 500, pult: 300, uni: [98, 484, .74], uniVez: .5, szov: [450, 34, 840, 22], lap: [450, 60, .86], uzen: [535, 364, 660, 21] },
  keskeny: { w: 360, h: 534, pult: 330, uni: [0, 0, .1], uniVez: .1, szov: [180, 8, 348, 16], lap: [180, 170, .46], uzen: [180, 390, 344, 16] } };
function kaElr(L) { return KA_ELR[L.keskeny ? "keskeny" : "teljes"]; }
/* a feladat szalagja: a sorai és a méretei */
function kaSzalag(L) {
  var m = L.f.ka.m, S = kaElr(L).szov, fs = S[3], sor = [], egy = m.sorok.join(" ");
  if (L.keskeny) m.sorok.forEach(function (t) { sor = sor.concat(zfTor(t, S[2] - 22, fs)); }); else sor = egy.length > 74 ? zfKetSor(m.sorok) : [egy];
  var h = sor.length * fs * 1.18 + (L.keskeny ? 12 : 14);
  return { sor: sor, w: L.keskeny ? S[2] : Math.max(420, Math.min(S[2], Math.max.apply(null, sor.map(function (t) { return t.length; })) * fs * .52 + 44)), h: h, y: L.keskeny ? S[1] + h / 2 : S[1], al: S[1] + h };
}
function kaHely(L) { return vzHely(L.f.ka, L.keskeny, kaSzalag(L).al); }   /* csak végigvezetés közben */
/* a gombok: [jel, x, y, szélesség, magasság, felirat] */
function kaGombok(L) {
  var x = L.f.ka, V = x.vez;
  if (V) { if (/^(rak|kenyes|kopp)$/.test(V.fazis)) return []; return [["kesz"].concat(kaHely(L).gomb, /^(egy|vege)$/.test(V.fazis) ? "Tovább ▶" : "Kész ✓")]; }
  return L.keskeny ? [["seg", 106, 504, 130, 42, "Segíts!"], ["kesz", 254, 504, 140, 42, "Kész ✓"]] : [["seg", 450, 466, 152, 50, "Segíts!"], ["kesz", 636, 466, 152, 50, "Kész ✓"]];
}
function kaGomb(g, x, L) {
  var kesz = g[0] === "kesz";
  return '<g class="ka-gomb" data-t="' + g[0] + '" transform="translate(' + g[1] + ' ' + pcF(g[2]) + ')"' + (x.kesz ? ' opacity=".35"' : '') + '><rect x="' + -g[3] / 2 + '" y="' + -g[4] / 2 + '" width="' + g[3] + '" height="' + g[4] + '" rx="13" fill="' + (kesz ? "#8a5fb0" : "#fffaf0") + '" stroke="' + (kesz ? "#5a3f78" : "#8a5fb0") + '" stroke-width="2.6"/>' +
    '<text y="7" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="' + (L.keskeny ? 20 : 23) + '" fill="' + (kesz ? "#fff" : "#5a3f66") + '">' + g[5] + '</text></g>';
}
/* melyik billentyű melyik művelet (mind a négy, hogy ne súgja meg, melyik kell) */
function kaJelek(L) {
  var n = L.keskeny;
  return [["x", "szorzás"], [":", "osztás"], ["+", "összeadás"], ["−", "kivonás"]].map(function (j, i) {
    var X = n ? 62 + (i % 2) * 140 : 276 + i * 140, Y = n ? 438 + (i > 1 ? 24 : 0) : 412;
    return '<g transform="translate(' + X + ' ' + Y + ')"><rect x="-11" y="-10" width="22" height="20" rx="4" fill="#fffdf8" stroke="#a99abb" stroke-width="1.4"/><text y="5" text-anchor="middle" font-size="16" font-weight="600" font-family="Fredoka,sans-serif" fill="#5a3f66">' + j[0] + '</text><text x="18" y="5" font-size="' + (n ? 14 : 16) + '" font-family="Fredoka,sans-serif" fill="#5a4a70">' + j[1] + '</text></g>';
  }).join("");
}
function kaRajz(L) {
  var x = L.f.ka, E = kaElr(L), B = BT_RAJZ, A = E.lap, Z = kaSzalag(L), Q = x.vez ? kaHely(L) : null, U = Q ? Q.uzen : E.uzen, s = '<g pointer-events="none">' + B.hatter(E.w, Q && x.m.fal ? Math.round(Q.tab[1] + VZ_ELR[L.keskeny ? "keskeny" : "teljes"].h * Q.tab[2]) : E.pult) + '</g>';
  if (Q) s += vzRajz(x, L.keskeny, Q);
  else s += '<g pointer-events="none">' + (x.kesz ? "" : kaJelek(L)) + '<g transform="translate(' + A[0] + ' ' + A[1] + ') scale(' + A[2] + ')">' + B.lap(x.a, x.e, x.kesz, { raz: x.raz }) + '</g></g>';
  kaGombok(L).forEach(function (g) { s += kaGomb(g, x, L); });
  /* a feladat fönt, az üzenet a kép és a gombok között */
  s += '<g pointer-events="none">' + zfTabla(E.szov[0], Z.y, Z.w, Z.h, Z.sor, E.szov[3], "#fffaf0");
  if (x.uzen) { var us = zfTor(x.uzen, U[2] - 30, U[3]), uw = Math.min(U[2], Math.max.apply(null, us.map(function (t) { return t.length; })) * U[3] * .54 + 40); s += zfTabla(U[0], U[1], uw, us.length * U[3] * 1.18 + 13, us, U[3], "#fff3c8"); }
  return s + '</g>' + ZT_RAJZ.defs() + B.defs;
}

/* ═════════════════ A MENET ═════════════════ */
function kaSzol(x, t) { x.uzen = t; jlRajz(); mondd(t); }
/* egy jel a lapra; "nem": ide nem írható · "kell": az egyenlőségjelhez előbb művelet kell */
function kaJel(x, t) {
  var v = x.a[x.a.length - 1], sz = /\d/.test(v || "");
  if (x.vez && !vzMuv(x)) {
    if (!vzSzam(x)) return "nem";
    if (t === "torol") x.vez.be = x.vez.be.slice(0, -1);
    else if (/^\d$/.test(t) && x.vez.be.length < 3) x.vez.be = x.vez.be === "0" ? t : x.vez.be + t;
    else return "nem";
  } else if (/^\d$/.test(t)) {
    if (x.e !== null) { if (x.e.length > 3) return "nem"; x.e = x.e === "0" ? t : x.e + t; }
    else if (sz) { if (v.length > 2) return "nem"; x.a[x.a.length - 1] = v === "0" ? t : v + t; }
    else { if (x.a.length > 16) return "nem"; x.a.push(t); }
  } else if (t === "=") { if (x.e !== null) return "nem"; if (!sz || x.a.length < 3) return "kell"; x.e = ""; }
  else if (t === "torol") { if (x.e) x.e = x.e.slice(0, -1); else if (x.e === "") x.e = null; else if (sz && v.length > 1) x.a[x.a.length - 1] = v.slice(0, -1); else x.a.pop(); }
  else if (x.e !== null) return "nem";
  else if (sz) { if (x.a.length > 16) return "nem"; x.a.push(t); }
  else if (x.a.length) x.a[x.a.length - 1] = t;   /* két jel egymás után: a második érvényes */
  else return "nem";
  return "";
}
function kaNyom(L, t) {
  var x = L.f.ka; if (x.kesz) return; x.raz = false;
  if (t === "kesz") { hangGomb(); if (x.vez) kaVezKesz(L); else kaKesz(L); return; }
  if (t === "seg") { if (x.vez) return; hangGomb(); kaVezet(L); return; }
  var m = kaJel(x, t);
  if (m === "kell") kaSzol(x, "Előbb egy művelet kell a lapra."); else if (!m) { hangGomb(); jlRajz(); }
}
/* 📱 a telefon billentyűzete a láthatatlan mezőbe ír: a mező teljes szövege kerül a lapra */
function kaMezo(x) { return x.vez && !vzMuv(x) ? x.vez.be : x.a.join("") + (x.e === null ? "" : "=" + x.e); }
function kaBeir(L, be, ir) {
  var x = L.f.ka; if (x.kesz) { be.value = ""; return; }
  x.raz = false; if (x.vez && !vzMuv(x)) x.vez.be = ""; else { x.a = []; x.e = null; }
  be.value.split("").forEach(function (c) { c = /\d/.test(c) ? c : JL_JELEK[c]; if (c) kaJel(x, c); });
  hangGomb(); L.kaIr = ir; jlRajz(); L.kaIr = false;
}
function kaKesz(L) {
  var f = L.f, x = f.ka, m = x.m;
  if (!x.e) { kaSzol(x, x.a.length > 2 ? "Írd oda az egyenlőségjelet és az eredményt is!" : "Írj fel egy műveletet!"); return; }
  var b = mvBiral(m, x.a, x.e), mit = mvNev(x.a) + " = " + x.e;
  if (b === "jo") { kaIgaz(L); return; }
  x.raz = true;
  if (b === "hogyan" && !x.hogy++) { x.a = []; x.e = null; kaSzol(x, "Ennyi! Milyen művelettel jött ki?"); return; }
  jlRossz(mit, f.naplo);
  if (b === "szamol") { x.szam++; x.e = ""; kaSzol(x, "A művelet jó. Számold ki újra!"); return; }   /* a gondolat jó: ebből nem lesz végigvezetés */
  if (++x.tev > 1) { kaVezet(L); return; }
  var S = m.eset ? null : vzSzov(m).sug, t = S ? S[vzOka(m, x.a)] || S.mas : esSug(m, x.a); x.a = []; x.e = null; kaSzol(x, t);
}
/* ── végigvezetés: a lépések a vegigvezetes.js-ben ── */
function kaVezet(L) { var x = L.f.ka; x.raz = false; kaSzol(x, vzIndul(x)); }
function kaVezKesz(L) {
  var x = L.f.ka, r = vzKesz(x);
  if (r.vege) { kaIgaz(L); return; }
  x.raz = !!r.nem; kaSzol(x, r.t);
}
function kaVezKoppint(L, i) {
  var x = L.f.ka, t = x.kesz ? null : vzKoppint(x, i); if (t === null) return;
  hangGomb(); x.raz = false; if (t) kaSzol(x, t); else jlRajz();   /* a kérdés marad: nem mondja el újra */
}
function kaIgaz(L) {
  var f = L.f, x = f.ka, t = vtTar("balterem"), vezetett = !!x.vez;
  if (!J.kaJatek) { J.kaJatek = true; t.jatek++; }
  vtKonyvel(t, { lep: x.m.lep, kicsi: x.m.kicsi, elsore: !x.tev && !x.szam && !x.hogy, vezetett: vezetett, semleges: !vezetett && !x.tev && !x.szam && x.hogy > 0 }, mvLepMax());
  if (vezetett) t.testver = { lep: x.m.lep, m: mvTestver(x.m.lep, x.m.m) }; else delete t.testver;   /* a következő feladat */
  ment();
  x.kesz = true; x.raz = false; if (!vezetett) x.uzen = "Igaz!";
  hangCsilla(); if (!vezetett) mondd("Igaz!");
  var allVege = taModE() && taAllomasVege();   /* a jó válasz pillanatában kell eldönteni (az értékelés lépteti a számlálót) */
  jlJo("Igaz!", null, function (tovabb) {
    var veg = allVege ? function () { L.allKesz = true; if (taUtolso()) bhVege(L, tovabb); else bhAllomas(L, tovabb); } : tovabb;
    kcVar(f, vezetett ? 200 : 1300, veg);
  });
}
function kaMezoHely(L, E) {   /* ahová írni lehet: a nyitott könyv a lapon, végigvezetésnél a sárga mező */
  var x = L.f.ka, A = E.lap, b; if (x.kesz) return null;
  if (x.vez) { b = kaHely(L).be; return b ? [b[0], b[1], b[2], b[3], vzMuv(x) ? "text" : "numeric"] : null; }
  return [A[0], A[1] + 115 * A[2], 760 * A[2], 180 * A[2], "text"];
}
JELENETEK.balterem = {
  kep: function (L) { var E = kaElr(L), V = L.f.ka.vez; return { vb: "0 0 " + E.w + " " + (V ? kaHely(L).h : E.h), tabla: null, uni: V ? [E.uni[0], E.uni[1], E.uniVez] : E.uni, mezo: kaMezoHely(L, E) }; },
  jegyek: function () { return 24; },
  indit: function (L) { return bhBelep(L, "balterem"); },
  beir: kaBeir,
  utan: function (L) {
    var V = L.f.ka.vez, p = $("jl-panel"); if (p) p.classList.toggle("ka-vez", !!V);
    if (V) { V.latott = V.uj; }   /* ami már a képen volt, nem úszik be újra */
    if (L.uni && L.keskeny) L.uni.style.display = "none";
    var be = $("jl-beiras"), m = L.f.ka.kesz ? "" : kaMezo(L.f.ka); if (!L.kaIr && be.value !== m) be.value = m;   /* a lap a mérvadó; szó közbeni írást nem szakít meg */
  },   /* 📱 telefonon nincs hely a gombok mellett */
  rajz: function (L) { return bhRajz(L, kaRajz(L), "balterem"); },
  katt: function (L, t) { var g = t.closest && t.closest(".ka-gomb"), v = t.closest && t.closest(".vz-v"); if (g) kaNyom(L, g.getAttribute("data-t")); else if (v && L.f.ka.vez) kaVezKoppint(L, +v.getAttribute("data-i")); },
  bill: function (L, d) {   /* Enter: ha a művelet megvan, előbb az egyenlőségjelet teszi ki */
    var x = L.f.ka; if (x.kesz) return false;
    kaNyom(L, d === "Backspace" ? "torol" : d !== "Enter" ? d : (!x.vez || vzMuv(x)) && x.e === null && x.a.length > 2 && /\d/.test(x.a[x.a.length - 1]) ? "=" : "kesz"); return true;
  },
  billJel: function (L, j) { if (L.f.ka.kesz) return false; kaNyom(L, j); return true; },
  gepi: function (L) {   /* Enter a művelet után kiteszi az egyenlőségjelet */
    var x = L.f.ka, jegy = function (n) { return String(n).split("").join(" "); }, t = new Array(21).join("Backspace "), jelsor = function (J) { return J.map(function (c) { return c === "·" ? "x" : c === "−" ? "-" : jegy(c); }).join(" "); };
    if (x.kesz) return { katt: [] };
    if (x.vez) {   /* végigvezetés: koppint · egy szám · a művelet eddig a helyig */
      var V = x.vez, r;
      if (V.fazis === "kopp") return { katt: esKellKopp(x).map(function (i) { return '#jl-svg .vz-v[data-i="' + i + '"]'; }) };
      if (V.fazis === "rak") { for (r = []; V.all.length + r.length < x.m.t.length;) r.push('#jl-svg .vz-v[data-i="' + vzPeld(x.m)[vzHova(x.m, V.all.length + r.length)] + '"]'); return { katt: r }; }
      if (V.fazis === "kenyes") return { katt: ['#jl-svg .vz-v[data-i="' + (100 + x.m.rend[0]) + '"]'] };
      if (vzSzam(x)) return { gepel: vzVart(x), sor: t + jegy(vzVart(x)) };
      if (!vzMuv(x)) return { katt: ['#jl-svg .ka-gomb[data-t="kesz"]'] };
      var C = vzCel(x); return { gepel: C.e, sor: t + jelsor(C.jelek) + " Enter " + jegy(C.e) };
    }
    return { gepel: x.m.e, sor: t + jelsor(x.m.jelek) + " Enter " + jegy(x.m.e) };
  }
};
