/* ============ 6j5e) 🎼 KOTTAÁLLVÁNY — „Írd fel, milyen művelettel számolod ki!” (Matekász-kastély, Bálterem; 1. kód-kör, 2026-12-19) ============
   Képernyő: terv/kastely-balterem-szamolos-kepernyo.html (✅ mind A). A feladatok és az elbírálás a muvelet.js-é, a lépcsők a visszater.js-é, a
   terem a balterem.js-é; itt a KÉP és a MENET van (GEN.balterem, JELENETEK.balterem). Egy játék = 5 feladat.
   A gyerek üres lapra írja fel az egész műveletet és az eredményt (képernyőn vagy billentyűzeten); a lap nem árulja el, hány szám kell.
     • jó → „Igaz!”, aztán az elv egy mondatban · jó művelet, rossz eredmény → „A művelet jó. Számold ki újra!” (kép nem jön)
     • jó szám, más művelet → „Ennyi! Milyen művelettel jött ki?” (elsőre nem hiba, másodszor a kép is kinyílik)
     • rossz művelet → kinyílik a segítő kép, másodszorra több látszik belőle; harmadszorra VÉGIGVEZETÉS a feladat saját képén: egyenként
       kérdezi a számokat, de mindet a gyerek írja be. Utána a következő feladat kicsi, ugyanerről a lépcsőről.
   Segítő kép: új gondolat első feladatánál magától nyitva, különben a „Mutass képet!” gombbal. A kérése nem hiba, de feljebb lépni csak kép
   nélküli, elsőre jó válasszal lehet, kétszer egymás után (visszater.js: semleges könyvelés). */
["#f3b4cb", "#a9c8f0", "#f6df9a", "#cdb8f0"].forEach(function (c, i) { VS_SZIN["balterem" + (i + 1)] = { teto: c, csik: "#fff", sotet: "#6a4f7c", cimer: "💃" }; });

function kaMinta(lep, kicsi) {   /* egy játékon belül előbb minden fajta sorra kerül */
  var L = MV_LEPCSO[lep][kicsi ? "kicsi" : "rendes"], v = J.kaVolt || (J.kaVolt = {}), k = lep + (kicsi ? "k" : ""), jo = [], i;
  if (!v[k]) v[k] = [];
  for (i = 0; i < L.length; i++) if (v[k].indexOf(i) < 0 && !v[k].some(function (u) { return v[k].length < 2 && L[u][0] === L[i][0]; })) jo.push(i);
  if (!jo.length) { v[k] = v[k].slice(-1); for (i = 0; i < L.length; i++) if (L.length < 2 || v[k].indexOf(i) < 0) jo.push(i); }
  i = jo[veletlen(0, jo.length - 1)]; v[k].push(i); return L[i];
}
GEN.balterem = function () {
  var t = vtTar("balterem"), terv = J.kaTerv || (J.kaTerv = vtTerv(t, 5, +palyaFelulir("balterem").regi || 0)), regi = terv[Math.max(0, (J.allomasIdx || 1) - 1)] || 0;
  var lep = J.kaKicsi || (regi && regi < t.lep ? regi : Math.min(t.lep, MV_LEP_MAX));
  var uj = lep === t.lep && !vtLep(t, lep).ut, kicsi = !!J.kaKicsi || uj;   /* új gondolat első feladata: kicsi, nyitott képpel */
  var m = mvFeladat(lep, kicsi, kaMinta(lep, kicsi)), sz = m.sorok.join(" ");
  return { csalad: "jelenet", jelenet: "balterem", ka: { m: m, a: [], e: null, tev: 0, hogy: 0, kep: kicsi ? 1 : 0, kert: false, vez: null, kesz: false, uzen: kicsi ? "Nézd meg a képet, és írd fel a műveletet!" : "Írd fel, milyen művelettel számolod ki!" },
           kartyaHTML: '<span class="bk-kerdes">' + sz + '</span>', szoveg: sz, felolvas: sz, helyes: m.e, joKiir: "Igaz!", keplet: m.t.join(" · "), tipp: "",
           naplo: { tipus: "balterem", kerdes: "lépcső " + lep + (kicsi ? " kicsi" : "") + " · " + m.minta + " = " + m.e, forma: "j" } };
};

/* ═════════════════ A KÉP ═════════════════ */
/* fal: a padló éle · lap: a kottaállvány [közép x, felső y, nagyság], nyitott képnél lapK · kep: a segítő kép [bal x, felső y, szélesség] · uzen: [x, y, szélesség, betű] */
var KA_ELR = {
  teljes:  { w: 900, h: 520, pult: 300, uni: [98, 500, .74], szov: [450, 34, 840, 22], lap: [450, 60, .86], lapK: [702, 94, .5], kep: [12, 74, 466], uzen: [535, 364, 660, 21] },
  keskeny: { w: 360, h: 600, pult: 330, uni: [0, 0, .1], szov: [180, 8, 348, 16], lap: [180, 170, .46], lapK: [180, 272, .44], kep: [14, 102, 332], uzen: [180, 390, 344, 16] } };
function kaElr(L) { return KA_ELR[L.keskeny ? "keskeny" : "teljes"]; }
/* a gombok: [jel, x, y, szélesség, magasság] */
function kaGombok(L) {
  var g = [], M = ["·", ":", "+", "−", "="], i;
  if (!L.keskeny) {
    "1234567890".split("").forEach(function (n, k) { g.push([n, 225 + k * 62, 420, 54, 50]); }); g.push(["torol", 845, 420, 54, 50]);
    M.forEach(function (n, k) { g.push([n, 225 + k * 62, 480, 54, 50]); });
    return g.concat([["kep", 612, 480, 194, 50], ["kesz", 796, 480, 152, 50]]);
  }
  for (i = 0; i < 10; i++) g.push([String((i + 1) % 10), 36 + (i % 5) * 72, i < 5 ? 438 : 482, 64, 39]);
  M.forEach(function (n, k) { g.push([n, 36 + k * 72, 526, 64, 39]); });
  return g.concat([["torol", 36, 570, 64, 41], ["kep", 144, 570, 136, 41], ["kesz", 288, 570, 136, 41]]);
}
function kaGomb(g, x, L) {
  var t = g[0], szam = /\d/.test(t), jel = "·:+−=".indexOf(t) >= 0, kesz = t === "kesz", halvany = x.kesz || (x.vez && (jel || t === "kep")) || (t === "kep" && x.kep > 0);
  var s = '<g class="ka-gomb" data-t="' + t + '" transform="translate(' + g[1] + ' ' + g[2] + ')"' + (halvany ? ' opacity=".35"' : '') + '><rect x="' + -g[3] / 2 + '" y="' + -g[4] / 2 + '" width="' + g[3] + '" height="' + g[4] + '" rx="13" fill="' + (kesz ? "#8a5fb0" : jel ? "#f3e6fb" : "#fffaf0") + '" stroke="' + (kesz ? "#5a3f78" : "#8a5fb0") + '" stroke-width="2.6"/>';
  if (t === "torol") s += '<path d="M-14 0 L-5 -10 H14 V10 H-5Z M0 -4 L8 4 M8 -4 L0 4" fill="none" stroke="#8a5fb0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>';
  else s += '<text y="' + (szam || jel ? 10 : 7) + '" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="' + (szam ? 28 : jel ? 32 : kesz ? (L.keskeny ? 21 : 24) : L.keskeny ? 17 : 22) + '" fill="' + (kesz ? "#fff" : jel ? "#7a3f98" : "#5a3f66") + '">' + (kesz ? "Kész ✓" : t === "kep" ? "Mutass képet!" : t) + '</text>';
  return s + '</g>';
}
function kaRajz(L) {
  var x = L.f.ka, m = x.m, E = kaElr(L), B = BT_RAJZ, V = x.vez, s = '<g pointer-events="none">' + B.hatter(E.w, E.pult), S = E.szov, A = x.kep ? E.lapK : E.lap;
  if (x.kep) {
    var q = B.kep(m.kep, x.kep), k = E.kep, r = k[2] / 900, kh = q.h * r, ky = k[1] + (L.keskeny ? (188 - kh) / 2 : (262 - kh) / 2);
    s += '<g transform="translate(' + k[0] + ' ' + pcF(ky) + ')"><rect x="-3" y="-3" width="' + (k[2] + 6) + '" height="' + pcF(kh + 6) + '" rx="12" fill="#fffaf0" stroke="#c9a24f" stroke-width="2.4"/><svg width="' + k[2] + '" height="' + pcF(kh) + '" viewBox="0 0 900 ' + q.h + '">' + q.s + '</svg></g>';
  }
  var a = x.a, e = x.e;
  if (V) { a = V.a.concat(V.be && !V.szoroz ? [V.be] : []); e = V.szoroz ? V.be : null; }
  s += '<g transform="translate(' + A[0] + ' ' + A[1] + ') scale(' + A[2] + ')">' + B.lap(a, e, x.kesz, { raz: x.raz }) + '</g></g>';
  kaGombok(L).forEach(function (g) { s += kaGomb(g, x, L); });
  /* a feladat fönt, az üzenet az állvány és a gombok között */
  var sor = [], fs = S[3]; s += '<g pointer-events="none">';
  if (L.keskeny) m.sorok.forEach(function (t) { sor = sor.concat(zfTor(t, S[2] - 22, fs)); });
  else { var egy = m.sorok.join(" "); sor = egy.length > 74 ? zfKetSor(m.sorok) : [egy]; }
  var sw = L.keskeny ? S[2] : Math.max(420, Math.min(S[2], Math.max.apply(null, sor.map(function (t) { return t.length; })) * fs * .52 + 44)), sh = sor.length * fs * 1.18 + (L.keskeny ? 12 : 14);
  s += zfTabla(S[0], L.keskeny ? S[1] + sh / 2 : S[1], sw, sh, sor, fs, "#fffaf0");
  if (x.uzen) { var U = E.uzen, us = zfTor(x.uzen, U[2] - 30, U[3]), uw = Math.min(U[2], Math.max.apply(null, us.map(function (t) { return t.length; })) * U[3] * .54 + 40); s += zfTabla(U[0], U[1], uw, us.length * U[3] * 1.18 + 13, us, U[3], "#fff3c8"); }
  return s + '</g>' + ZT_RAJZ.defs() + B.defs;
}

/* ═════════════════ A MENET ═════════════════ */
function kaSzol(x, t) { x.uzen = t; jlRajz(); mondd(t); }
function kaNyom(L, t) {
  var x = L.f.ka, v = x.a[x.a.length - 1], sz = /\d/.test(v || "");
  if (x.kesz) return; x.raz = false;
  if (x.vez) { kaVezNyom(L, t); return; }
  if (t === "kesz") { hangGomb(); kaKesz(L); return; }
  if (t === "kep") { if (x.kep) return; hangGomb(); x.kert = true; x.kep = 1; kaSzol(x, "Nézd meg a képet, és írd fel a műveletet!"); return; }
  if (/^\d$/.test(t)) {
    if (x.e !== null) { if (x.e.length > 3) return; x.e = x.e === "0" ? t : x.e + t; }
    else if (sz) { if (v.length > 2) return; x.a[x.a.length - 1] = v === "0" ? t : v + t; }
    else { if (x.a.length > 14) return; x.a.push(t); }
  } else if (t === "=") { if (x.e !== null) return; if (sz && x.a.length > 2) x.e = ""; else { kaSzol(x, "Előbb egy művelet kell a lapra."); return; } }
  else if (t === "torol") { if (x.e) x.e = x.e.slice(0, -1); else if (x.e === "") x.e = null; else if (sz && v.length > 1) x.a[x.a.length - 1] = v.slice(0, -1); else x.a.pop(); }
  else if (x.e !== null) return;
  else if (sz) { if (x.a.length > 13) return; x.a.push(t); }
  else if (x.a.length) x.a[x.a.length - 1] = t;   /* két jel egymás után: a második érvényes */
  else return;
  hangGomb(); jlRajz();
}
function kaKesz(L) {
  var f = L.f, x = f.ka, m = x.m;
  if (!x.e) { kaSzol(x, x.a.length > 2 ? "Írd oda az egyenlőségjelet és az eredményt is!" : "Írj fel egy műveletet!"); return; }
  var b = mvBiral(m, x.a, x.e), mit = mvNev(x.a) + " = " + x.e;
  if (b === "jo") { kaIgaz(L); return; }
  x.raz = true;
  if (b === "hogyan" && !x.hogy++) { x.a = []; x.e = null; kaSzol(x, "Ennyi! Milyen művelettel jött ki?"); return; }
  x.tev++; jlRossz(mit, f.naplo);
  if (x.tev >= 3) { kaVezet(L); return; }
  if (b === "szamol") { x.e = ""; kaSzol(x, "A művelet jó. Számold ki újra!"); return; }
  x.a = []; x.e = null; x.kep = Math.min(3, x.kep + 1); if (x.kep > 2 && x.tev < 2) x.kep = 2;
  kaSzol(x, b === "hogyan" ? "Ennyi! Milyen művelettel jött ki?" : "Nézd meg a képen, és írd fel újra a műveletet!");
}
/* ── végigvezetés: előbb a számok egyenként, aztán a szorzás lépésenként; mindet a gyerek írja be ── */
function kaVezet(L) {
  var x = L.f.ka;
  x.a = []; x.e = null; x.vez = { i: 0, a: [], be: "", szoroz: false };
  x.uzen = "Nézzük meg együtt, lépésről lépésre!"; kaVezKep(x); jlRajz(); mondd(x.uzen);
  L.lezart = true; kcVar(L.f, 2400, function () { L.lezart = false; kaVezKerd(L); });
}
function kaVezKep(x) { var V = x.vez; x.kep = V.szoroz ? 3 : x.m.kep.fajta === "futok" ? V.i + 1 : 2; }
function kaVezKerd(L) {
  var x = L.f.ka, V = x.vez; kaVezKep(x);
  kaSzol(x, V.szoroz ? "Mennyi " + V.a.join(" ") + "?" : x.m.kerd[V.i]);
}
function kaVezVar(x) { var V = x.vez; return V.szoroz ? +V.a[0] * +V.a[2] : x.m.t[V.i]; }   /* a várt szám */
function kaVezNyom(L, t) {
  var f = L.f, x = f.ka, V = x.vez, T = x.m.t;
  if (/^\d$/.test(t)) { if (V.be.length > 2) return; V.be = V.be === "0" ? t : V.be + t; hangGomb(); jlRajz(); return; }
  if (t === "torol") { V.be = V.be.slice(0, -1); hangGomb(); jlRajz(); return; }
  if (t !== "kesz" || !V.be) return;
  hangGomb();
  if (+V.be !== kaVezVar(x)) { V.be = ""; x.raz = true; kaSzol(x, V.szoroz ? "Számold ki újra! Mennyi " + V.a.join(" ") + "?" : "Számold meg a képen! " + x.m.kerd[V.i]); return; }
  var jo = V.be; V.be = "";
  if (!V.szoroz) {
    V.a.push(jo); V.i++;
    if (V.i < T.length) { V.a.push("·"); kaVezKerd(L); return; }
    V.szoroz = true; V.i = 2; V.a = [String(T[0]), "·", String(T[1])];
  } else {
    while (V.i < T.length && T[V.i] === 1) V.i++;   /* az ·1 már nem változtat */
    if (V.i >= T.length) { x.a = T.join(" · ").split(" "); x.e = String(x.m.e); kaIgaz(L); return; }
    V.a = [jo, "·", String(T[V.i++])];
  }
  kaVezKerd(L);
}
function kaIgaz(L) {
  var f = L.f, x = f.ka, t = vtTar("balterem"), vezetett = !!x.vez;
  if (!J.kaJatek) { J.kaJatek = true; t.jatek++; }
  vtKonyvel(t, { lep: x.m.lep, kicsi: x.m.kicsi, elsore: !x.tev && !x.hogy, vezetett: vezetett, semleges: !x.tev && (x.kert || x.hogy > 0) }, MV_LEP_MAX);
  J.kaKicsi = vezetett ? x.m.lep : 0;   /* végigvezetés után a következő feladat ugyanerről a lépcsőről, kicsiben */
  ment();
  if (x.kep) x.kep = 3;
  x.vez = null; x.kesz = true; x.raz = false; x.uzen = "Igaz!";
  hangCsilla(); mondd("Igaz!");
  var allVege = taModE() && taAllomasVege();   /* a jó válasz pillanatában kell eldönteni (az értékelés lépteti a számlálót) */
  jlJo("Igaz!", null, function (tovabb) {
    var veg = allVege ? function () { L.allKesz = true; if (taUtolso()) bhVege(L, tovabb); else bhAllomas(L, tovabb); } : tovabb;
    kcVar(f, 1500, function () { kaSzol(x, x.m.elv); kcVar(f, 5200, veg); });
  });
}
JELENETEK.balterem = {
  kep: function (L) { var E = kaElr(L); return { vb: "0 0 " + E.w + " " + E.h, tabla: null, uni: E.uni }; },
  indit: function (L) { return bhBelep(L, "balterem"); },
  utan: function (L) { if (L.uni && L.keskeny) L.uni.style.display = "none"; },   /* 📱 telefonon nincs hely a gombok mellett */
  rajz: function (L) { return bhRajz(L, kaRajz(L), "balterem"); },
  katt: function (L, t) { var g = t.closest && t.closest(".ka-gomb"); if (g) kaNyom(L, g.getAttribute("data-t")); },
  bill: function (L, d) {   /* Enter: ha a művelet megvan, előbb az egyenlőségjelet teszi ki */
    var x = L.f.ka; if (x.kesz) return false;
    kaNyom(L, d === "Backspace" ? "torol" : d !== "Enter" ? d : !x.vez && x.e === null && x.a.length > 2 && /\d/.test(x.a[x.a.length - 1]) ? "=" : "kesz"); return true;
  },
  billJel: function (L, j) { if (L.f.ka.kesz) return false; kaNyom(L, j); return true; },
  gepi: function (L) {
    var x = L.f.ka, k = [], i, ir = function (n) { String(n).split("").forEach(function (d) { k.push('#jl-svg .ka-gomb[data-t="' + d + '"]'); }); };
    if (x.kesz) return { katt: [] };
    if (x.vez) { for (i = 0; i < x.vez.be.length; i++) k.push('#jl-svg .ka-gomb[data-t="torol"]'); ir(kaVezVar(x)); k.push('#jl-svg .ka-gomb[data-t="kesz"]'); return { katt: k }; }
    for (i = (x.e === null ? 0 : x.e.length + 1) + x.a.join("").length; i > 0; i--) k.push('#jl-svg .ka-gomb[data-t="torol"]');
    x.m.t.forEach(function (n, j) { if (j) k.push('#jl-svg .ka-gomb[data-t="·"]'); ir(n); });
    k.push('#jl-svg .ka-gomb[data-t="="]'); ir(x.m.e); k.push('#jl-svg .ka-gomb[data-t="kesz"]');
    return { katt: k };
  }
};
