/* ============ 6j5e) 🎼 KOTTAÁLLVÁNY — „Írd fel, milyen művelettel számolod ki!” (Matekász-kastély, Bálterem; 1. kód-kör, 2026-12-19) ============
   Képernyő: terv/kastely-balterem-szamolos-kepernyo.html (✅ mind A). A feladatok és az elbírálás a muvelet.js-é, a lépcsők a visszater.js-é, a
   terem a balterem.js-é; itt a KÉP és a MENET van (GEN.balterem, JELENETEK.balterem). Egy játék = 5 feladat.
   A gyerek üres lapra írja fel az egész műveletet és az eredményt (BILLENTYŰZETEN, mint minden pályán; telefonon a lapra koppintva a telefon billentyűzete jön fel. Képernyős számgomb NINCS: a producer, 12-19); a lap nem árulja el, hány szám kell.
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
function kaErint() { return !!(window.matchMedia && matchMedia("(pointer: coarse)").matches); }
function kaKer(kep) { return kaErint() ? (kep ? "Nézd meg a képet! Aztán koppints a lapra, és írd fel a műveletet!" : "Koppints a lapra, és írd fel, milyen művelettel számolod ki!") : kep ? "Nézd meg a képet, és írd fel a műveletet!" : "Írd fel, milyen művelettel számolod ki!"; }
GEN.balterem = function () {
  var t = vtTar("balterem"), terv = J.kaTerv || (J.kaTerv = vtTerv(t, 5, +palyaFelulir("balterem").regi || 0)), regi = terv[Math.max(0, (J.allomasIdx || 1) - 1)] || 0;
  var lep = J.kaKicsi || (regi && regi < t.lep ? regi : Math.min(t.lep, MV_LEP_MAX));
  var uj = lep === t.lep && !vtLep(t, lep).ut, kicsi = !!J.kaKicsi || uj;   /* új gondolat első feladata: kicsi, nyitott képpel */
  var m = mvFeladat(lep, kicsi, kaMinta(lep, kicsi)), sz = m.sorok.join(" ");
  return { csalad: "jelenet", jelenet: "balterem", ka: { m: m, a: [], e: null, tev: 0, hogy: 0, kep: kicsi ? 1 : 0, kert: false, vez: null, kesz: false, uzen: kaKer(kicsi) },
           kartyaHTML: '<span class="bk-kerdes">' + sz + '</span>', szoveg: sz, felolvas: sz, helyes: m.e, joKiir: "Igaz!", keplet: m.t.join(" · "), tipp: "",
           naplo: { tipus: "balterem", kerdes: "lépcső " + lep + (kicsi ? " kicsi" : "") + " · " + m.minta + " = " + m.e, forma: "j" } };
};

/* ═════════════════ A KÉP ═════════════════ */
/* fal: a padló éle · lap: a kottaállvány [közép x, felső y, nagyság], nyitott képnél lapK · kep: a segítő kép [bal x, felső y, szélesség] · uzen: [x, y, szélesség, betű] */
var KA_ELR = {
  teljes:  { w: 900, h: 500, pult: 300, uni: [98, 484, .74], szov: [450, 34, 840, 22], lap: [450, 60, .86], lapK: [702, 94, .5], kep: [12, 74, 466], uzen: [535, 364, 660, 21] },
  keskeny: { w: 360, h: 534, pult: 330, uni: [0, 0, .1], szov: [180, 8, 348, 16], lap: [180, 170, .46], lapK: [180, 272, .44], kep: [14, 102, 332], uzen: [180, 390, 344, 16] } };
function kaElr(L) { return KA_ELR[L.keskeny ? "keskeny" : "teljes"]; }
/* a gombok: [jel, x, y, szélesség, magasság] */
function kaGombok(L) { return L.keskeny ? [["kep", 106, 504, 150, 42], ["kesz", 264, 504, 140, 42]] : [["kep", 434, 466, 194, 50], ["kesz", 636, 466, 152, 50]]; }
function kaGomb(g, x, L) {
  var t = g[0], kesz = t === "kesz", halvany = x.kesz || (t === "kep" && (x.vez || x.kep > 0));
  return '<g class="ka-gomb" data-t="' + t + '" transform="translate(' + g[1] + ' ' + g[2] + ')"' + (halvany ? ' opacity=".35"' : '') + '><rect x="' + -g[3] / 2 + '" y="' + -g[4] / 2 + '" width="' + g[3] + '" height="' + g[4] + '" rx="13" fill="' + (kesz ? "#8a5fb0" : "#fffaf0") + '" stroke="' + (kesz ? "#5a3f78" : "#8a5fb0") + '" stroke-width="2.6"/>' +
    '<text y="7" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="' + (kesz ? (L.keskeny ? 21 : 24) : L.keskeny ? 18 : 22) + '" fill="' + (kesz ? "#fff" : "#5a3f66") + '">' + (kesz ? "Kész ✓" : "Mutass képet!") + '</text></g>';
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
  var x = L.f.ka, m = x.m, E = kaElr(L), B = BT_RAJZ, V = x.vez, s = '<g pointer-events="none">' + B.hatter(E.w, E.pult), S = E.szov, A = x.kep ? E.lapK : E.lap;
  if (x.kep) {
    var q = B.kep(m.kep, x.kep), k = E.kep, r = k[2] / 900, kh = q.h * r, ky = k[1] + (L.keskeny ? (188 - kh) / 2 : (262 - kh) / 2);
    s += '<g transform="translate(' + k[0] + ' ' + pcF(ky) + ')"><rect x="-3" y="-3" width="' + (k[2] + 6) + '" height="' + pcF(kh + 6) + '" rx="12" fill="#fffaf0" stroke="#c9a24f" stroke-width="2.4"/><svg width="' + k[2] + '" height="' + pcF(kh) + '" viewBox="0 0 900 ' + q.h + '">' + q.s + '</svg></g>';
  }
  var a = x.a, e = x.e;
  if (V) { a = V.a.concat(V.be && !V.szoroz ? [V.be] : []); e = V.szoroz ? V.be : null; }
  if (!x.vez && !x.kesz) s += kaJelek(L);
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
/* egy jel a lapra; "nem": ide nem írható · "kell": az egyenlőségjelhez előbb művelet kell */
function kaJel(x, t) {
  var v = x.a[x.a.length - 1], sz = /\d/.test(v || "");
  if (x.vez) {
    if (t === "torol") x.vez.be = x.vez.be.slice(0, -1);
    else if (/^\d$/.test(t) && x.vez.be.length < 3) x.vez.be = x.vez.be === "0" ? t : x.vez.be + t;
    else return "nem";
  } else if (/^\d$/.test(t)) {
    if (x.e !== null) { if (x.e.length > 3) return "nem"; x.e = x.e === "0" ? t : x.e + t; }
    else if (sz) { if (v.length > 2) return "nem"; x.a[x.a.length - 1] = v === "0" ? t : v + t; }
    else { if (x.a.length > 14) return "nem"; x.a.push(t); }
  } else if (t === "=") { if (x.e !== null) return "nem"; if (!sz || x.a.length < 3) return "kell"; x.e = ""; }
  else if (t === "torol") { if (x.e) x.e = x.e.slice(0, -1); else if (x.e === "") x.e = null; else if (sz && v.length > 1) x.a[x.a.length - 1] = v.slice(0, -1); else x.a.pop(); }
  else if (x.e !== null) return "nem";
  else if (sz) { if (x.a.length > 13) return "nem"; x.a.push(t); }
  else if (x.a.length) x.a[x.a.length - 1] = t;   /* két jel egymás után: a második érvényes */
  else return "nem";
  return "";
}
function kaNyom(L, t) {
  var x = L.f.ka; if (x.kesz) return; x.raz = false;
  if (t === "kesz") { if (x.vez) kaVezKesz(L); else { hangGomb(); kaKesz(L); } return; }
  if (t === "kep") { if (x.kep || x.vez) return; hangGomb(); x.kert = true; x.kep = 1; kaSzol(x, kaKer(true)); return; }
  var m = kaJel(x, t);
  if (m === "kell") kaSzol(x, "Előbb egy művelet kell a lapra."); else if (!m) { hangGomb(); jlRajz(); }
}
/* 📱 a telefon billentyűzete a láthatatlan mezőbe ír: a mező teljes szövege kerül a lapra */
function kaMezo(x) { return x.vez ? x.vez.be : x.a.join("") + (x.e === null ? "" : "=" + x.e); }
function kaBeir(L, be, ir) {
  var x = L.f.ka; if (x.kesz) { be.value = ""; return; }
  x.raz = false; if (x.vez) x.vez.be = ""; else { x.a = []; x.e = null; }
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
function kaVezKesz(L) {
  var f = L.f, x = f.ka, V = x.vez, T = x.m.t;
  if (!V.be) return;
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
function kaMezoHely(L, E) {   /* a nyitott könyv a lapon */
  var x = L.f.ka, A = x.kep ? E.lapK : E.lap; if (x.kesz) return null;
  return [A[0], A[1] + 115 * A[2], 760 * A[2], 180 * A[2], x.vez ? "numeric" : "text"];
}
JELENETEK.balterem = {
  kep: function (L) { var E = kaElr(L); return { vb: "0 0 " + E.w + " " + E.h, tabla: null, uni: E.uni, mezo: kaMezoHely(L, E) }; },
  jegyek: function () { return 24; },
  indit: function (L) { return bhBelep(L, "balterem"); },
  beir: kaBeir,
  utan: function (L) {
    if (L.uni && L.keskeny) L.uni.style.display = "none";
    var be = $("jl-beiras"), m = L.f.ka.kesz ? "" : kaMezo(L.f.ka); if (!L.kaIr && be.value !== m) be.value = m;   /* a lap a mérvadó; szó közbeni írást nem szakít meg */
  },   /* 📱 telefonon nincs hely a gombok mellett */
  rajz: function (L) { return bhRajz(L, kaRajz(L), "balterem"); },
  katt: function (L, t) { var g = t.closest && t.closest(".ka-gomb"); if (g) kaNyom(L, g.getAttribute("data-t")); },
  bill: function (L, d) {   /* Enter: ha a művelet megvan, előbb az egyenlőségjelet teszi ki */
    var x = L.f.ka; if (x.kesz) return false;
    kaNyom(L, d === "Backspace" ? "torol" : d !== "Enter" ? d : !x.vez && x.e === null && x.a.length > 2 && /\d/.test(x.a[x.a.length - 1]) ? "=" : "kesz"); return true;
  },
  billJel: function (L, j) { if (L.f.ka.kesz) return false; kaNyom(L, j); return true; },
  gepi: function (L) {   /* Enter a művelet után kiteszi az egyenlőségjelet */
    var x = L.f.ka, jegy = function (n) { return String(n).split("").join(" "); }, t = new Array(21).join("Backspace ");
    if (x.kesz) return { katt: [] };
    if (x.vez) return { gepel: kaVezVar(x), sor: t + jegy(kaVezVar(x)) };
    return { gepel: x.m.e, sor: t + x.m.t.map(jegy).join(" x ") + " Enter " + jegy(x.m.e) };
  }
};
