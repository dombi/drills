/* ============ 6m) 🔐 SZÁMZÁR — a Dolgozat-gyakorló képe és feladatai (1. kódkör, 2026-12-03) ============
   Terv: terv/dolgozat-gyakorlo-tervlap.html (✅ mind A, 2026-12-03) · a receptek: src/dolgozatok.js (DOLGOZAT) · útmutató: terv/dolgozat-recept.md
   A KÓD NEM TUD KONKRÉT DOLGOZATRÓL: a számkör (→ a tárcsák száma), a formák és minden szám a receptből jön (J.palya.dolgozat).
   A gyerek a képen: a pörgethető tárcsákat (sz · t · e …) tekeri — koppintás a tárcsa felső felére = +1, az alsóra = −1, tartva pörög —,
   a tárcsák függetlenek (9 után 0 ugyanazon a tárcsán; a producer, 12-04), alattuk a valódi értékek; a kart meghúzva próbálja kinyitni a zárat.
   Formák (állomás.forma): alak · talany · szomszed · kerekit · muvelet (a záron) · sorba · valogat (kis lakatokon) · vegyes (Odú-küszöb).
   ⚠️ Kiskapu (tervlap 4. pont pontosítva): a talány cetlijei NEM zöldülnek tekerés közben (akkor tárcsánként kipróbálható lenne),
   csak a kar meghúzásakor mutatják, melyik teljesül. A kerekítésnél a közelebbi cetli csak a két szomszéd beállítása után koppintható. */

var SZZ_JEL = ["e", "t", "sz", "E", "tE", "szE", "M"];
var SZZ_HELYEN = ["egyesek", "tízesek", "százasok", "ezresek", "tízezresek", "százezresek", "milliósok"];
var SZZ_HELYI = ["egyes", "tízes", "százas", "ezres", "tízezres", "százezres", "milliós"];
var SZZ_RA = ["egyesekre", "tízesekre", "százasokra", "ezresekre", "tízezresekre", "százezresekre", "milliósokra"];
VS_SZIN.szamzar1 = { teto: "#f3d27a", csik: "#fff", sotet: "#a8781f", cimer: "🔐" };
VS_SZIN.szamzar2 = { teto: "#b9d7ef", csik: "#fff", sotet: "#4f7fa8", cimer: "🔐" };
VS_SZIN.szamzar3 = { teto: "#c9e7d4", csik: "#fff", sotet: "#5e9a72", cimer: "🔐" };
VS_SZIN.szamzar4 = { teto: "#f6c4d2", csik: "#fff", sotet: "#b5607e", cimer: "🔐" };
VS_SZIN.szamzar5 = { teto: "#dccbf0", csik: "#fff", sotet: "#7a5ea8", cimer: "🔐" };
VS_SZIN.szamzar6 = { teto: "#ffd3a8", csik: "#fff", sotet: "#c0702a", cimer: "🔐" };
VS_SZIN.szamzar7 = { teto: "#d8e8a8", csik: "#fff", sotet: "#7a9a3a", cimer: "🔐" };

/* ═════════════════ HANG (kattog, zörög, cseng, klakk) — a beep (audio.js) csak bekapcsolt hangnál szól ═════════════════ */
var SZZ_UTOLSO = 0;
function szzRezeg(ms) { try { if (mentes.hang && navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }
function szzKlikk() {
  var most = Date.now(), gyors = most - SZZ_UTOLSO < 170; SZZ_UTOLSO = most;
  beep(1900 + Math.random() * 300, .025, "square", 0, .045); beep(700, .02, "square", .012, .035);
  if (gyors) { beep(420 + Math.random() * 200, .03, "sawtooth", .02, .03); beep(1300, .02, "square", .045, .025); }   /* zörgés */
  szzRezeg(5);
}
function szzCseng() { beep(2350, .16, "triangle", .02, .11); beep(3100, .12, "triangle", .07, .06); }
function szzKlakk() { beep(260, .05, "square", 0, .12); beep(150, .14, "sawtooth", .045, .09); beep(1250, .07, "triangle", .16, .1); szzRezeg(25); }
function szzAkad() { beep(140, .07, "sawtooth", 0, .12); beep(118, .08, "sawtooth", .09, .1); szzRezeg([18, 40, 18]); }

/* ═════════════════ SZÁMOK ═════════════════ */
function szzRecept() { return (J && J.palya && J.palya.dolgozat) || { szamkor: 1000, formak: ["alak"] }; }
function szzN(dz) { return String((dz || szzRecept()).szamkor - 1).length; }   /* tárcsák száma: 1000 → 3, 100 → 2 */
function szzMax(dz) { return (dz || szzRecept()).szamkor - 1; }
function szzJegy(v, i) { return Math.floor(v / Math.pow(10, i)) % 10; }
function szzVeletlen(n, nulla) {   /* n-jegyű szám; nulla: legyen benne (nem elöl) 0 */
  var v = veletlen(Math.pow(10, n - 1), Math.pow(10, n) - 1);
  if (nulla && n > 1) { var i = veletlen(0, n - 2), p = Math.pow(10, i); v = v - szzJegy(v, i) * p; }
  return v;
}
function szzSzte(v, n) {   /* „4 sz + 7 t + 1 e” — a 0 jegyek kimaradnak */
  var r = []; for (var i = n - 1; i >= 0; i--) { var d = szzJegy(v, i); if (d) r.push(d + " " + SZZ_JEL[i]); } return r.join(" + ");
}
function szzBontott(v, n) { var r = []; for (var i = n - 1; i >= 0; i--) { var d = szzJegy(v, i); if (d) r.push(String(d * Math.pow(10, i))); } return r.join(" + "); }
function szzSzteMond(v, n) { var r = []; for (var i = n - 1; i >= 0; i--) { var d = szzJegy(v, i); if (d) r.push(szo(d) + " " + SZZ_HELYI[i]); } return r.join(", "); }
function szzNaplo(k) { return { tipus: "szamzar", kerdes: k, forma: "z" }; }
function szzSzamKiir(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }   /* 10 000 fölött ezres tagolás */

/* ═════════════════ FELADAT (GEN.szamzar) ═════════════════ */
GEN.szamzar = function (cfg) {
  var dz = szzRecept(), n = szzN(dz), i = J.feladatKesz, forma = cfg.forma;
  if (forma === "vegyes") {   /* sorban (a recept „sorban” mezője): a lista sorrendjében körbe; különben véletlenül */
    var fl = (dzFelLista(dz, cfg) || cfg.formaLista || dz.formak || ["alak"]).filter(function (f) { return SZZ_GYART[f]; });   /* két fél: dolgozatok.js */
    if (cfg.zsak) {   /* zsák (12-04, Gabi): a lakat a készletéből húz — minden végigjátszás más keverék, egy lakaton belül nincs ismétlés, amíg van új */
      if (i === 0 || !cfg._zsak) {
        var z = [];
        while (z.length < (cfg.darab || 4)) { var k = keverTomb(fl.slice()); if (z.length && k[0] === z[z.length - 1] && k.length > 1) k.push(k.shift()); z = z.concat(k); }
        cfg._zsak = z;
      }
      forma = cfg._zsak[i % cfg._zsak.length];
    } else forma = cfg.sorban ? fl[i % fl.length] : fl[(i + veletlen(0, fl.length - 1)) % fl.length];
  }
  var x = SZZ_GYART[forma](dz, n, i, cfg);
  x.forma = forma; x.n = x.n || n; x.katt = 0;
  if (x.v == null) x.v = x.start || 0;
  x.v0 = x.v;   /* 📝 innen indul: a lakat fényéhez a legkevesebb kattintás (dzErtJo) */
  return { csalad: "jelenet", jelenet: "szamzar", szz: x, kartyaHTML: '<span class="bk-kerdes">' + kiiras(x.kerdes) + '</span>', szoveg: x.kerdes, felolvas: x.felolvas,
    helyes: x.helyes != null ? x.helyes : x.cel, keplet: x.kerdes, tipp: "", naplo: szzNaplo(x.naplo || x.kerdes) };
};
var SZZ_GYART = {
  /* ① a szám egy alakjából a zárra: betűvel · 4 sz + 7 t + 1 e · 400 + 70 + 1 */
  alak: function (dz, n, i) {
    var v = szzVeletlen(n, Math.random() < .3), fajta = i < 3 ? i : veletlen(0, 2);
    var cetli = fajta === 0 ? szamSzoval(v) : fajta === 1 ? szzSzte(v, n) : szzBontott(v, n);
    var mond = fajta === 0 ? szamSzoval(v) : fajta === 1 ? szzSzteMond(v, n) : szzBontott(v, n).split(" + ").map(function (s) { return szo(+s); }).join(", meg ");
    return { cel: v, cetli: cetli, cetliKicsi: fajta === 0, kerdes: "Állítsd be a zárat, aztán húzd meg a kart!", naplo: "alak " + v,
      felolvas: "Állítsd be a zárat erre: " + mond + "! Aztán húzd meg a kart!" };
  },
  /* ② talány: tárcsánként egy cetli (helyi érték · valódi érték · legkisebb/legnagyobb páros/páratlan), az utolsó a számjegyek összege */
  talany: function (dz, n) {
    for (var proba = 0; proba < 60; proba++) {
      var sor = keverTomb(Array.apply(null, { length: n }).map(function (_, k) { return k; })), osszHely = sor.pop(), jegy = [], cetlik = [];
      sor.forEach(function (h) {
        var fajta = veletlen(0, 2), d;
        if (fajta === 2) {
          var E = veletlenElem([["legkisebb", "páratlan", 1], ["legnagyobb", "páratlan", 9], ["legnagyobb", "páros", 8], ["legkisebb", "páros", 0]]);
          if (E[2] === 0 && h === n - 1) E = ["legkisebb", "páratlan", 1];
          d = E[2]; cetlik.push({ h: h, d: d, sz: "A " + SZZ_HELYEN[h] + " helyén a " + E[0] + " alaki értékű " + E[1] + " szám áll." });
        } else {
          d = veletlen(h === n - 1 ? 1 : 0, 9);
          cetlik.push({ h: h, d: d, sz: fajta === 0 || h === 0 ? "A " + SZZ_HELYI[h] + " helyi értéken " + d + " áll." : "A " + SZZ_HELYEN[h] + " helyén álló szám valódi értéke " + szzSzamKiir(d * Math.pow(10, h)) + "." });
        }
        jegy[h] = d;
      });
      var dO = veletlen(osszHely === n - 1 ? 1 : 0, 9); jegy[osszHely] = dO;
      var ossz = jegy.reduce(function (a, b) { return a + b; }, 0), v = 0;
      jegy.forEach(function (d, h) { v += d * Math.pow(10, h); });
      if (v < Math.pow(10, n - 1)) continue;
      cetlik.push({ h: -1, ossz: ossz, sz: "A számjegyeinek összege " + ossz + "." });
      return { cel: v, cetlik: cetlik, zold: [], kerdes: "Melyik ez a " + szo(n) + "jegyű szám? Állítsd be, és húzd meg a kart!", naplo: "talány " + v,
        felolvas: "Találd ki a számot! " + cetlik.map(function (c) { return c.sz; }).join(" ") + " Állítsd be a zárat, és húzd meg a kart!" };
    }
    return SZZ_GYART.alak(dz, n, 0);
  },
  /* ③ szomszédok: a zár a számon áll; előbb a kisebbik, aztán a nagyobbik szomszéd (egyes · tízes · százas …) */
  szomszed: function (dz, n, i) {
    var k = i % Math.min(n, 3), p = Math.pow(10, k), v, kis, nagy;
    do { v = szzVeletlen(n); kis = k ? Math.floor(v / p) * p : v - 1; nagy = k ? kis + p : v + 1; } while ((k && v % p === 0) || nagy > szzMax(dz) || kis < Math.pow(10, n - 1));
    return { start: v, alap: v, k: k, kis: kis, nagy: nagy, fazis: "kis", talalt: {}, cel: kis, helyes: v,
      kerdes: "Állítsd be a kisebbik " + SZZ_HELYI[k] + " szomszédját!", naplo: SZZ_HELYI[k] + " szomszéd " + v,
      felolvas: "Mik a " + szo(v) + " " + SZZ_HELYI[k] + " szomszédai? Előbb a kisebbiket állítsd be a zárra, aztán húzd meg a kart!" };
  },
  /* ④ kerekítés: a két szomszéd a zárral, aztán koppintás a közelebbire (ha pont középen van: a nagyobbik) */
  kerekit: function (dz, n, i) {
    var k = 1 + (i % Math.max(1, Math.min(n - 1, 2))), p = Math.pow(10, k), v, kis;
    do { v = szzVeletlen(n); if (Math.random() < .2) v = Math.floor(v / p) * p + p / 2; kis = Math.floor(v / p) * p; } while (v % p === 0 || kis + p > szzMax(dz) || kis < Math.pow(10, n - 1));
    return { start: v, alap: v, k: k, kis: kis, nagy: kis + p, fazis: "kis", talalt: {}, cel: kis, helyes: Math.floor((v + p / 2) / p) * p, kerek: true,
      kerdes: "Kerekítsd " + SZZ_RA[k] + "! Előbb: melyik a kisebbik " + SZZ_HELYI[k] + " szomszéd?", naplo: "kerekítés " + SZZ_RA[k] + " " + v,
      felolvas: "Kerekítsd ezt a számot " + SZZ_RA[k] + ": " + szo(v) + "! Előbb keresd meg a két " + SZZ_HELYI[k] + " szomszédját. Állítsd a zárat a kisebbikre!" };
  },
  /* ⑤ művelet a záron (a próba-recept: 100-as kör): a zár az első számon áll, a gyerek odatekeri az eredményt */
  muvelet: function (dz, n, i, cfg) {
    var max = szzMax(dz), m = cfg.muv || dz.muv || "vegyes", kivon = m === "kivon" || (m === "vegyes" && i % 2 === 1), a, b, at = Math.random() < .5;
    for (var t = 0; t < 50; t++) {
      b = veletlen(2, 9); a = veletlen(10, max - 10);
      var e = kivon ? a - b : a + b, atl = Math.floor(a / 10) !== Math.floor(e / 10);
      if (e > 0 && e <= max && atl === at && a % 10) break;
    }
    var e2 = kivon ? a - b : a + b, jel = kivon ? "−" : "+";
    return { start: a, cel: e2, cetli: a + " " + jel + " " + b + " = ?", kerdes: "Tekerd a zárat: " + a + " " + jel + " " + b + "!", naplo: a + (kivon ? "-" : "+") + b,
      felolvas: szo(a) + (kivon ? " meg mínusz " : " meg plusz ") + szo(b) + ". Tekerd oda a zárat, és húzd meg a kart!" };
  },
  /* ⑥ sorba rakás: 6 kis lakat a láncra (növekvő vagy csökkenő) */
  sorba: function (dz, n, i) {
    var db = 6, sz = [], v, lead = szzVeletlen(n);
    while (sz.length < db) {
      v = Math.random() < .5 && n > 1 ? szzSzamCsere(lead, n) : szzVeletlen(n);
      if (sz.indexOf(v) < 0) sz.push(v);
    }
    var csokk = (i + (J.allomasIdx % 2)) % 2 === 0;
    return { lakatok: sz.map(function (s, j) { return { id: "l" + j, n: s, hol: null }; }), csokk: csokk, helyek: [], cel: "sor", helyes: "sor",
      kerdes: "Rakd a lakatokat " + (csokk ? "csökkenő" : "növekvő") + " sorrendbe a láncon!", naplo: (csokk ? "csökkenő " : "növekvő ") + sz.join(","),
      felolvas: "Rakd a lakatokat " + (csokk ? "csökkenő sorrendbe: balra a legnagyobb!" : "növekvő sorrendbe: balra a legkisebb!") + " Koppints egy lakatra, aztán a lánc egy szemére!" };
  },
  /* ⑦ válogatás: koppintással kinyitja azokat a lakatokat, amelyekre igaz (páros · páratlan · nagyobb · kisebb) */
  valogat: function (dz, n, i) {
    var fajta = i < 2 ? i : veletlen(0, 3), X = Math.pow(10, n - 1) * veletlen(2, 8), sz = [], igaz;
    var F = [["páros", function (v) { return v % 2 === 0; }], ["páratlan", function (v) { return v % 2 === 1; }],
             ["nagyobb, mint " + szzSzamKiir(X), function (v) { return v > X; }], ["kisebb, mint " + szzSzamKiir(X), function (v) { return v < X; }]][fajta];
    for (var t = 0; t < 40; t++) {
      sz = []; while (sz.length < 8) { var v = szzVeletlen(n); if (fajta > 1 && Math.random() < .4) v = X + veletlen(-9, 9) * Math.pow(10, Math.max(0, n - 3)); if (v !== X && sz.indexOf(v) < 0 && v >= Math.pow(10, n - 1) && v <= szzMax(dz)) sz.push(v); }
      igaz = sz.filter(F[1]).length; if (igaz >= 2 && igaz <= 6) break;
    }
    return { lakatok: sz.map(function (s, j) { return { id: "l" + j, n: s, nyit: false, jo: F[1](s) }; }), szo: F[0], cel: "valogat", helyes: "valogat",
      kerdes: "Nyisd ki a " + F[0] + " számok lakatját!", naplo: F[0] + " " + sz.join(","),
      felolvas: "Koppints azokra a lakatokra, amelyeken " + (fajta < 2 ? F[0] + " szám van" : "a szám " + F[0]) + "! Aztán a nagy lakatra!" };
  }
};
function szzSzamCsere(v, n) {   /* a számjegyei más sorrendben (329 → 392, 932): a sorba rakás legyen gondolkodós */
  var d = String(v).split(""); keverTomb(d); if (d[0] === "0") d.push(d.shift());
  return +d.join("") >= Math.pow(10, n - 1) ? +d.join("") : v;
}

/* ═════════════════ A KÉP ═════════════════ */
var SZZ_FR = ' font-family="Fredoka,sans-serif" font-weight="600"';
var SZZ_W = 800, SZZ_H = 470, SZZ_RW = 104, SZZ_RK = 12;
function szzX(JL) { return JL.f.szz; }
function szzZarGeom(n) {
  var rw = n > 4 ? 80 : SZZ_RW, tot = n * rw + (n - 1) * SZZ_RK, x0 = 400 - tot / 2;
  return { rw: rw, x0: x0, bx: x0 - 28, bw: tot + 56, by: 124, bh: 300, ry: 168, rh: 136 };
}
function szzHatter() {
  var s = '<rect width="' + SZZ_W + '" height="' + SZZ_H + '" fill="#f7ecd6"/>';
  s += '<rect y="372" width="' + SZZ_W + '" height="98" fill="#d9b98a"/><path d="M0 372H800" stroke="#b08a5a" stroke-width="3"/>';
  for (var i = 0; i < 6; i++) s += '<path d="M' + (i * 150 - 20) + ' 372L' + (i * 150 - 60) + ' 470" stroke="#c4a073" stroke-width="2"/>';
  s += '<path d="M24 40Q60 26 96 40" stroke="#c9a875" stroke-width="3" fill="none"/>';   /* a bódé ponyvája a kép tetején */
  return s;
}
/* a nagy zár: kengyel, test, tárcsák, valódi értékek, kar */
function szzZarSvg(JL, x) {
  var G = szzZarGeom(x.n), F = pcF, s = '', nyit = x.nyitva, akad = x.akad;
  var cx = 400, kt = nyit ? -26 : 0;
  s += '<g class="szz-zar' + (akad ? ' szz-razkod' : '') + '">';
  /* kengyel */
  s += '<path d="M' + F(cx - 70) + ' ' + F(G.by + 6 + kt) + 'V' + F(66 + kt) + 'Q' + F(cx - 70) + ' ' + F(14 + kt) + ' ' + cx + ' ' + F(14 + kt) + 'Q' + F(cx + 70) + ' ' + F(14 + kt) + ' ' + F(cx + 70) + ' ' + F(66 + kt) + 'V' + F(G.by + (nyit ? -10 : 6)) + '" fill="none" stroke="#9aa3ad" stroke-width="26" stroke-linecap="round"/>';
  s += '<path d="M' + F(cx - 70) + ' ' + F(G.by + 6 + kt) + 'V' + F(66 + kt) + 'Q' + F(cx - 70) + ' ' + F(14 + kt) + ' ' + cx + ' ' + F(14 + kt) + 'Q' + F(cx + 70) + ' ' + F(14 + kt) + ' ' + F(cx + 70) + ' ' + F(66 + kt) + 'V' + F(G.by + (nyit ? -10 : 6)) + '" fill="none" stroke="#d6dce2" stroke-width="10" stroke-linecap="round"/>';
  /* test */
  s += '<rect x="' + F(G.bx) + '" y="' + G.by + '" width="' + F(G.bw) + '" height="' + G.bh + '" rx="34" fill="#e9c46a" stroke="#8a5a1e" stroke-width="5"/>';
  s += '<rect x="' + F(G.bx + 12) + '" y="' + (G.by + 12) + '" width="' + F(G.bw - 24) + '" height="' + (G.bh - 24) + '" rx="26" fill="none" stroke="#f6dc94" stroke-width="3"/>';
  for (var c = 0; c < 4; c++) s += '<circle cx="' + F(c % 2 ? G.bx + G.bw - 22 : G.bx + 22) + '" cy="' + (c < 2 ? G.by + 22 : G.by + G.bh - 22) + '" r="5" fill="#b8862e"/>';
  /* tárcsák */
  for (var i = 0; i < x.n; i++) {
    var h = x.n - 1 - i, rx = G.x0 + i * (G.rw + SZZ_RK), d = szzJegy(x.v, h), jel = x.jelol && x.jelol[h];
    s += '<text x="' + F(rx + G.rw / 2) + '" y="' + (G.ry - 12) + '" text-anchor="middle" font-size="24" fill="#6b4416"' + SZZ_FR + '>' + SZZ_JEL[h] + '</text>';
    s += '<g class="szz-tar" data-h="' + h + '" style="cursor:pointer">';
    s += '<rect x="' + F(rx) + '" y="' + G.ry + '" width="' + G.rw + '" height="' + G.rh + '" rx="14" fill="#3b2f4a" stroke="' + (jel ? "#e0417a" : "#6b4416") + '" stroke-width="' + (jel ? 6 : 4) + '"/>';
    s += '<rect x="' + F(rx + 6) + '" y="' + (G.ry + 6) + '" width="' + (G.rw - 12) + '" height="' + (G.rh - 12) + '" rx="10" fill="url(#szz-gTar)"/>';
    s += '<path d="M' + F(rx + G.rw / 2 - 13) + ' ' + (G.ry + 28) + 'L' + F(rx + G.rw / 2) + ' ' + (G.ry + 14) + 'L' + F(rx + G.rw / 2 + 13) + ' ' + (G.ry + 28) + 'Z" fill="#ffe9a8" opacity=".75"/>';
    s += '<path d="M' + F(rx + G.rw / 2 - 13) + ' ' + (G.ry + G.rh - 28) + 'L' + F(rx + G.rw / 2) + ' ' + (G.ry + G.rh - 14) + 'L' + F(rx + G.rw / 2 + 13) + ' ' + (G.ry + G.rh - 28) + 'Z" fill="#ffe9a8" opacity=".75"/>';
    s += '<text class="szz-jegy' + (x.gorget && x.gorget[h] ? " szz-g" + x.gorget[h] : "") + '" x="' + F(rx + G.rw / 2) + '" y="' + (G.ry + G.rh / 2 + 25) + '" text-anchor="middle" font-size="' + (G.rw > 90 ? 72 : 58) + '" fill="#ffe9a8"' + SZZ_FR + '>' + d + '</text>';
    s += '<rect class="szz-fel" data-h="' + h + '" data-d="1" x="' + F(rx) + '" y="' + G.ry + '" width="' + G.rw + '" height="' + (G.rh / 2) + '" fill="#fff" fill-opacity=".001"/>';
    s += '<rect class="szz-le" data-h="' + h + '" data-d="-1" x="' + F(rx) + '" y="' + (G.ry + G.rh / 2) + '" width="' + G.rw + '" height="' + (G.rh / 2) + '" fill="#fff" fill-opacity=".001"/>';
    s += '</g>';
    s += '<text x="' + F(rx + G.rw / 2) + '" y="' + (G.ry + G.rh + 34) + '" text-anchor="middle" font-size="' + (G.rw > 90 ? 22 : 17) + '" fill="#6b4416"' + SZZ_FR + '>' + szzSzamKiir(d * Math.pow(10, h)) + '</text>';
    if (i < x.n - 1) s += '<text x="' + F(rx + G.rw + SZZ_RK / 2) + '" y="' + (G.ry + G.rh + 34) + '" text-anchor="middle" font-size="18" fill="#a07a3a"' + SZZ_FR + '>+</text>';
  }
  /* kulcslyuk */
  s += '<g transform="translate(' + cx + ' ' + (G.by + G.bh - 30) + ')"><circle cy="-6" r="8" fill="#6b4416"/><path d="M-4 -4L-7 12H7L4 -4Z" fill="#6b4416"/></g>';
  /* kar (jobbra) */
  var kx = G.bx + G.bw + 6, kl = x.huz ? 34 : 0;
  s += '<g class="szz-kar" style="cursor:pointer"><rect x="' + F(kx - 4) + '" y="' + (G.by + 40) + '" width="76" height="210" fill="#fff" fill-opacity=".001"/>';
  s += '<rect x="' + F(kx) + '" y="' + (G.by + 120) + '" width="20" height="60" rx="8" fill="#b8862e" stroke="#6b4416" stroke-width="3"/>';
  s += '<path d="M' + F(kx + 14) + ' ' + (G.by + 150) + 'L' + F(kx + 48) + ' ' + (G.by + 96 + kl * 2.2) + '" stroke="#6b4416" stroke-width="12" stroke-linecap="round"/>';
  s += '<circle class="' + (szzKarHiv(x) ? "szz-hiv" : "") + '" cx="' + F(kx + 50) + '" cy="' + (G.by + 90 + kl * 2.3) + '" r="20" fill="#e0417a" stroke="#8a1f45" stroke-width="3"/>';
  s += '<circle cx="' + F(kx + 44) + '" cy="' + (G.by + 84 + kl * 2.3) + '" r="6" fill="#fff" opacity=".6"/></g>';
  s += '</g>';
  return s;
}
function szzKarHiv(x) { return x.v !== x.start || x.forma === "talany" && x.v; }
/* a felső cetli: a feladat alakja · szomszédok [?] < 252 < [?] · kerekítés · művelet */
function szzCetliSvg(JL, x) {
  var F = pcF, s = '';
  if (x.forma === "alak" || x.forma === "muvelet") {
    var t = x.cetli, fs = t.length > 18 ? 20 : 26, w = Math.min(312, Math.max(150, t.length * fs * .56 + 36));   /* bal felül: a kengyel (x 330–470) mellett */
    s += '<g transform="translate(' + pcF(10 + w / 2) + ' 8)"><path d="' + phLap(-w / 2, 0, w / 2, 60, 10) + '" fill="#fffdf4" stroke="#c9ad85" stroke-width="2.5"/>';
    s += '<text x="0" y="' + (fs > 22 ? 40 : 38) + '" text-anchor="middle" font-size="' + fs + '" fill="#3b2f4a"' + SZZ_FR + '>' + kiiras(t) + '</text></g>';
    return s;
  }
  if (x.forma === "talany") {
    x.cetlik.forEach(function (c, j) {
      var sorok = szzTord(c.sz, 21), y0 = 10 + j * (x.n > 3 ? 72 : 104), z = x.zold[j], hh = 16 + sorok.length * 21;
      s += '<g transform="translate(8 ' + y0 + ')"><path d="' + phLap(0, 0, 188, hh, 8) + '" fill="' + (z === true ? "#dff3d6" : z === false ? "#fde2e2" : "#fffdf4") + '" stroke="' + (z === true ? "#5e9a52" : z === false ? "#c0567f" : "#c9ad85") + '" stroke-width="2.5"/>';
      sorok.forEach(function (so, k) { s += '<text x="10" y="' + (27 + k * 21) + '" font-size="16.5" fill="#3b2f4a"' + SZZ_FR + '>' + kiiras(so) + '</text>'; });
      if (z != null) s += '<text x="180" y="22" text-anchor="end" font-size="18">' + (z ? "✓" : "✗") + '</text>';
      s += '</g>';
    });
    return s;
  }
  if (x.forma === "szomszed" || x.forma === "kerekit") {
    var dob = function (cx, ertek, aktiv, k) {
      var koppint = x.fazis === "valaszt";
      return '<g class="' + (koppint ? "szz-valaszt" : "") + '" data-k="' + k + '" style="' + (koppint ? "cursor:pointer" : "") + '"><path class="' + (aktiv || koppint ? "szz-hiv" : "") + '" d="' + phLap(cx - 50, 10, cx + 50, 62, 10) + '" fill="' + (ertek != null ? "#fffdf4" : "#fff6e0") + '" stroke="' + (aktiv ? "#e0417a" : koppint ? "#4f7fa8" : "#c9ad85") + '" stroke-width="' + (aktiv || koppint ? 3.5 : 2.5) + '" stroke-dasharray="' + (ertek != null ? "none" : "7 5") + '"/>' +
        '<text x="' + cx + '" y="45" text-anchor="middle" font-size="24" fill="#3b2f4a"' + SZZ_FR + '>' + (ertek != null ? szzSzamKiir(ertek) : "?") + '</text></g>';
    };
    /* bal felül, a kengyel (x 330–470) mellett: [kis] < szám < [nagy] */
    s += dob(58, x.talalt.kis, x.fazis === "kis", "kis");
    s += '<text x="114" y="45" text-anchor="middle" font-size="24" fill="#6b4416"' + SZZ_FR + '>' + (x.kerek ? "·" : "&lt;") + '</text>';
    s += '<g transform="translate(170 0)"><path d="' + phLap(-44, 6, 44, 66, 10) + '" fill="#ffe9a8" stroke="#a8781f" stroke-width="3"/><text x="0" y="47" text-anchor="middle" font-size="27" fill="#3b2f4a"' + SZZ_FR + '>' + szzSzamKiir(x.alap) + '</text></g>';
    s += '<text x="226" y="45" text-anchor="middle" font-size="24" fill="#6b4416"' + SZZ_FR + '>' + (x.kerek ? "·" : "&lt;") + '</text>';
    s += dob(282, x.talalt.nagy, x.fazis === "nagy", "nagy");
    if (x.kerek) s += '<text x="170" y="92" text-anchor="middle" font-size="17" fill="#6b4416"' + SZZ_FR + '>' + (x.fazis === "valaszt" ? "melyikhez van közelebb?" : "≈ " + SZZ_RA[x.k]) + '</text>';
    return s;
  }
  return s;
}
function szzTord(t, n) { var sz = t.split(" "), sor = [], m = ""; sz.forEach(function (w) { if ((m + " " + w).trim().length > n && m) { sor.push(m); m = w; } else m = (m + " " + w).trim(); }); if (m) sor.push(m); return sor; }

/* kis lakat (sorba rakás, válogatás) */
function szzKisLakat(cx, cy, n, o) {
  o = o || {}; var F = pcF, m = o.m || 1, nyit = o.nyit, w = 92 * m, h = 64 * m, kt = nyit ? -14 * m : 0, sz = szzSzamKiir(n);
  var s = '<g class="' + (o.cls || "") + '"' + (o.attr || "") + ' transform="translate(' + F(cx) + ' ' + F(cy) + ')">';
  s += '<path d="M' + F(-22 * m) + ' ' + F(-h / 2 + 4 + kt) + 'V' + F(-h / 2 - 16 * m + kt) + 'Q' + F(-22 * m) + ' ' + F(-h / 2 - 40 * m + kt) + ' 0 ' + F(-h / 2 - 40 * m + kt) + 'Q' + F(22 * m) + ' ' + F(-h / 2 - 40 * m + kt) + ' ' + F(22 * m) + ' ' + F(-h / 2 - 16 * m + kt) + 'V' + F(-h / 2 + (nyit ? -6 * m : 4)) + '" fill="none" stroke="#9aa3ad" stroke-width="' + F(9 * m) + '" stroke-linecap="round"/>';
  s += '<rect x="' + F(-w / 2) + '" y="' + F(-h / 2) + '" width="' + F(w) + '" height="' + F(h) + '" rx="' + F(14 * m) + '" fill="' + (o.szin || (nyit ? "#bfe3b4" : "#e9c46a")) + '" stroke="' + (o.keret || "#8a5a1e") + '" stroke-width="' + F(3.5 * m) + '"/>';
  s += '<text x="0" y="' + F(10 * m) + '" text-anchor="middle" font-size="' + F((sz.length > 4 ? 22 : 28) * m) + '" fill="#3b2f4a"' + SZZ_FR + '>' + sz + '</text></g>';
  return s;
}
function szzLanc(x) {   /* a lánc szemei (6 hely) + a két vég jele */
  var F = pcF, s = '', db = x.lakatok.length, x0 = 110, dx = (690 - x0) / (db - 1), y = 300;
  s += '<path d="M60 ' + y + 'H740" stroke="#9aa3ad" stroke-width="7" stroke-dasharray="20 9" stroke-linecap="round"/>';
  s += '<text x="40" y="' + (y + 74) + '" text-anchor="middle" font-size="18" fill="#6b4416"' + SZZ_FR + '>' + (x.csokk ? "legnagyobb" : "legkisebb") + '</text>';
  s += '<text x="760" y="' + (y + 74) + '" text-anchor="middle" font-size="18" fill="#6b4416"' + SZZ_FR + '>' + (x.csokk ? "legkisebb" : "legnagyobb") + '</text>';
  s += '<text x="400" y="' + (y + 82) + '" text-anchor="middle" font-size="26" fill="#a8781f"' + SZZ_FR + '>' + (x.csokk ? "&gt;  &gt;  &gt;  &gt;  &gt;" : "&lt;  &lt;  &lt;  &lt;  &lt;") + '</text>';
  for (var j = 0; j < db; j++) {
    var hx = x0 + j * dx;
    s += '<g class="jl-hely" data-hely="s' + j + '"><ellipse cx="' + F(hx) + '" cy="' + y + '" rx="50" ry="40" fill="#fff" fill-opacity=".5"/><path d="M' + F(hx - 44) + ' ' + y + 'a44 34 0 1 0 88 0a44 34 0 1 0 -88 0" fill="none" stroke="#b08a5a" stroke-width="2.5" stroke-dasharray="7 5"/></g>';
  }
  x.lakatok.forEach(function (l) {
    if (l.hol == null) return;
    s += szzKisLakat(x0 + l.hol * dx, y + 4, l.n, { m: .9, cls: "jl-fog", attr: ' data-fog="' + l.id + '"', szin: l.rossz ? "#fde2e2" : null });
  });
  return s;
}
function szzKeszGomb(kesz) {   /* a nagy lakat-gomb: ezzel kéri az ellenőrzést */
  return '<g class="szz-kesz" style="cursor:pointer" transform="translate(722 106)"><circle r="54" fill="#fff" fill-opacity=".001"/>' +
    '<g class="' + (kesz ? "szz-hiv" : "") + '" opacity="' + (kesz ? 1 : .45) + '"><path d="M-20 -8V-26Q-20 -46 0 -46Q20 -46 20 -26V-8" fill="none" stroke="#9aa3ad" stroke-width="9" stroke-linecap="round"/>' +
    '<rect x="-34" y="-10" width="68" height="52" rx="12" fill="#e0417a" stroke="#8a1f45" stroke-width="3.5"/><text x="0" y="24" text-anchor="middle" font-size="20" fill="#fff"' + SZZ_FR + '>Kész</text></g></g>';
}

JELENETEK.szamzar = {
  kep: function () { return { vb: "0 0 " + SZZ_W + " " + SZZ_H, tabla: null, uni: [740, 466, .24, -1] }; },
  indit: function (JL) { var x = szzX(JL); if (x.forma !== "sorba" && x.forma !== "valogat") x.v = x.v == null ? x.start || 0 : x.v; return false; },
  rajz: function (JL) {
    var x = szzX(JL), s = '<defs><linearGradient id="szz-gTar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f1830"/><stop offset=".25" stop-color="#4a3c5e"/><stop offset=".75" stop-color="#4a3c5e"/><stop offset="1" stop-color="#1f1830"/></linearGradient></defs>' + szzHatter();
    if (x.forma === "sorba") {
      x.lakatok.forEach(function (l, j) { if (l.hol == null && (!JL.fog || JL.fog.id !== l.id)) s += szzKisLakat(150 + (j % 6) * 100, 150, l.n, { cls: "jl-fog szz-lukt", attr: ' data-fog="' + l.id + '"' }); });
      s += szzLanc(x) + szzKeszGomb(x.lakatok.every(function (l) { return l.hol != null; }));
      return s;
    }
    if (x.forma === "valogat") {
      x.lakatok.forEach(function (l, j) {
        var cx = 110 + (j % 4) * 160, cy = j < 4 ? 170 : 330;
        s += szzKisLakat(cx, cy, l.n, { m: 1.1, nyit: l.nyit, cls: "szz-kis", attr: ' data-l="' + j + '" style="cursor:pointer"', keret: l.rossz ? "#c0567f" : null });
      });
      s += szzKeszGomb(x.lakatok.some(function (l) { return l.nyit; }));
      return s;
    }
    s += '<g class="szz-cetli-hely">' + szzCetliSvg(JL, x) + '</g><g class="szz-zar-hely">' + szzZarSvg(JL, x) + '</g>';
    return s;
  },
  utan: function (JL) { szzEsemenyek(JL); },
  fogRajz: function (JL, F) { var l = szzX(JL).lakatok.filter(function (q) { return q.id === F.id; })[0]; return szzKisLakat(F.x, F.y - 10, l ? l.n : F.n, { m: 1.05 }); },
  felvesz: function (JL, id) {
    var x = szzX(JL); if (x.forma !== "sorba") return null;
    var l = x.lakatok.filter(function (q) { return q.id === id; })[0]; if (!l) return null;
    l.rossz = false; l.hol = null; return l.n;
  },
  letesz: function (JL, id, n, hova) {
    var x = szzX(JL), l = x.lakatok.filter(function (q) { return q.id === id; })[0];
    if (l && hova) {
      var j = +hova.slice(1), ott = x.lakatok.filter(function (q) { return q.hol === j; })[0];
      if (ott) ott.hol = null;   /* aki ott ült, visszamegy a többi közé */
      l.hol = j; szzKlikk();
    }
    jlRajz();
  },
  katt: function (JL, t) {
    var x = szzX(JL), e;
    if ((e = t.closest(".szz-fel, .szz-le"))) {   /* a tárcsát a pointerdown kezeli (tartva pörög); pointerdown nélküli kattintás (gépi próba): egy lépés */
      if (Date.now() - (JL.svg._szzPD || 0) > 600) szzLep(+e.getAttribute("data-h"), +e.getAttribute("data-d"));
      return;
    }
    if (t.closest(".szz-tar")) return;
    if ((e = t.closest(".szz-kar"))) { szzHuz(JL, x); return; }
    if (x.forma === "valogat" && (e = t.closest(".szz-kis"))) { var l = x.lakatok[+e.getAttribute("data-l")]; l.nyit = !l.nyit; l.rossz = false; szzKlikk(); jlRajz(); return; }
    if ((e = t.closest(".szz-kesz"))) { szzKeszEll(JL, x); return; }
    if (x.fazis === "valaszt" && (e = t.closest(".szz-valaszt"))) { szzValaszt(JL, x, e.getAttribute("data-k")); return; }
  },
  gepi: function (JL) {   /* a gépi próba (kiskapu-őr) helyes bevitele: a tárcsák a célig, aztán a kar */
    var x = szzX(JL), sel = [];
    if (x.forma === "sorba") {
      var s = x.lakatok.slice().sort(function (a, b) { return x.csokk ? b.n - a.n : a.n - b.n; });
      s.forEach(function (l, j) { sel.push('#jl-svg .jl-fog[data-fog="' + l.id + '"]', '#jl-svg .jl-hely[data-hely="s' + j + '"]'); });
      return { katt: sel.concat(['#jl-svg .szz-kesz']) };
    }
    if (x.forma === "valogat") { x.lakatok.forEach(function (l, j) { if (l.jo !== l.nyit) sel.push('#jl-svg .szz-kis[data-l="' + j + '"]'); }); return { katt: sel.concat(['#jl-svg .szz-kesz']) }; }
    if (x.fazis === "valaszt") return { katt: ['#jl-svg .szz-valaszt[data-k="' + (x.helyes === x.kis ? "kis" : "nagy") + '"]'] };
    var v = x.v;   /* tárcsánként a célig, a nagyobb helyiértéktől: egy tárcsán belül nincs átfordulás */
    for (var h = x.n - 1; h >= 0; h--) { var a = szzJegy(v, h), b = szzJegy(x.cel, h); for (var q = 0; q < Math.abs(b - a); q++) sel.push('#jl-svg .szz-' + (b > a ? "fel" : "le") + '[data-h="' + h + '"]'); v += (b - a) * Math.pow(10, h); }
    return { katt: sel.concat(['#jl-svg .szz-kar']) };
  }
};

/* ═════════════════ TEKERÉS (tartva pörög) ═════════════════ */
function szzEsemenyek(L) {   /* egyszer kötjük az SVG-re; a belsejében a MOSTANI JL-t nézzük (a global), nem a régit */
  var svg = L.svg; if (svg._szz) return; svg._szz = true;
  var idozito = null, ismet = null;
  function stop() { clearTimeout(idozito); clearInterval(ismet); idozito = ismet = null; }
  svg.addEventListener("pointerdown", function (e) {
    var r = e.target.closest && e.target.closest(".szz-fel, .szz-le");
    if (!r || !jlAktiv() || !JL.f || JL.f.jelenet !== "szamzar") return;
    e.preventDefault(); svg._szzPD = Date.now();
    var h = +r.getAttribute("data-h"), d = +r.getAttribute("data-d");
    szzLep(h, d); stop();
    idozito = setTimeout(function () { ismet = setInterval(function () { if (!jlAktiv()) { stop(); return; } szzLep(h, d); }, 95); }, 380);
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) { svg.addEventListener(ev, function () { if (idozito || ismet) svg._szzPD = Date.now(); stop(); }); });
}
function szzLep(h, d) {
  if (!JL || !JL.f || !JL.f.szz) return;
  /* ✅ a producer (12-04, a gyerek kérése): a tárcsák FÜGGETLENEK, mint egy igazi számzáron — 9 után 0 jön ugyanazon a tárcsán,
     a többi tárcsa nem mozdul (nincs kilométeróra-átfordulás) */
  var x = JL.f.szz, p = Math.pow(10, h), regiJ = szzJegy(x.v, h), ujJ = (regiJ + d + 10) % 10;
  if (x.nyitva || x.fazis === "valaszt") return;
  x.v += (ujJ - regiJ) * p; x.katt++; x.akad = false; x.jelol = null;
  x.gorget = {}; x.gorget[h] = d > 0 ? "fel" : "le";
  szzKlikk();
  var g = JL.svg.querySelector(".szz-zar-hely"); if (g) g.innerHTML = szzZarSvg(JL, x);
  x.gorget = null;
}
function szzRazkod() { var z = JL && JL.svg.querySelector(".szz-zar"); if (!z) return; z.classList.remove("szz-razkod"); void z.getBoundingClientRect(); z.classList.add("szz-razkod"); }

/* ═════════════════ A KAR: próbálja kinyitni ═════════════════ */
function szzHuz(JL, x) {
  if (x.nyitva || x.fazis === "valaszt") return;
  x.huz = true; jlRajz(); setTimeout(function () { if (JL && JL.f && JL.f.szz === x) { x.huz = false; if (!x.nyitva) jlRajz(); } }, 260);
  if (x.forma === "talany") {
    x.zold = x.cetlik.map(function (c) { return c.h < 0 ? String(x.v).split("").reduce(function (a, b) { return a + +b; }, 0) === c.ossz && x.v >= Math.pow(10, x.n - 1) : szzJegy(x.v, c.h) === c.d; });
    if (x.v === x.cel) { szzNyit(JL, x, szzSzamKiir(x.v)); return; }
    szzRossz(JL, x, String(x.v), JL.seg >= 1 ? "Nézd meg a piros cetliket: ott nem stimmel!" : "Még nem nyílik. A piros cetlik még nem igazak.");
    return;
  }
  if (x.forma === "szomszed" || x.forma === "kerekit") {
    var cel = x.fazis === "kis" ? x.kis : x.nagy;
    if (x.v === cel) {
      x.talalt[x.fazis] = cel; szzKlakk(); hangCsilla();
      if (x.fazis === "kis") {
        x.fazis = "nagy"; x.v = x.alap; x.cel = x.nagy;
        szzFelirat("Most a nagyobbik " + SZZ_HELYI[x.k] + " szomszédot!"); jlRajz(); mondd("Igaz! Most a nagyobbikat!");
        return;
      }
      if (!x.kerek) { szzNyit(JL, x, x.kis + " < " + x.alap + " < " + x.nagy); return; }
      x.fazis = "valaszt"; x.v = x.alap;
      szzFelirat("Melyikhez van közelebb a " + szzSzamKiir(x.alap) + "? Koppints rá!"); jlRajz(); mondd("Igaz! Melyikhez van közelebb? Koppints rá!");
      return;
    }
    var mit = x.fazis === "kis" ? "kisebbik" : "nagyobbik";
    szzRossz(JL, x, String(x.v), JL.seg >= 1 ? (x.k === 0 ? "Az egyes szomszéd eggyel " + (x.fazis === "kis" ? "kisebb." : "nagyobb.") : "A " + SZZ_HELYI[x.k] + " szomszéd kerek " + SZZ_HELYI[x.k] + ": a " + (x.fazis === "kis" ? "jobb oldali tárcsák nullán állnak." : "jobb oldali tárcsák nullán állnak, és nagyobb a számnál.")) : "Még nem nyílik. Ez a " + mit + " " + SZZ_HELYI[x.k] + " szomszéd?");
    return;
  }
  if (x.v === x.cel) { szzNyit(JL, x, x.forma === "muvelet" ? x.cetli.replace("?", x.cel) : szzSzamKiir(x.cel)); return; }
  if (x.forma === "alak" && JL.seg >= 1) { x.jelol = {}; for (var i = 0; i < x.n; i++) if (szzJegy(x.v, i) !== szzJegy(x.cel, i)) x.jelol[i] = true; }
  szzRossz(JL, x, String(x.v), x.forma === "muvelet" ? (JL.seg >= 1 ? "Számold a kattanásokat! Ha átlépi a tízest, a tízes tárcsát is tekerd!" : "Még nem nyílik. Számold újra!") :
    JL.seg >= 1 ? "Nézd meg a tárcsák alatt a valódi értékeket! A piros tárcsán nem stimmel." : "Még nem nyílik. Nézd meg újra a cetlit!");
}
function szzValaszt(JL, x, k) {
  var v = k === "kis" ? x.kis : x.nagy;
  if (v === x.helyes) { szzNyit(JL, x, szzSzamKiir(x.alap) + " ≈ " + szzSzamKiir(v)); return; }
  var kozep = x.kis + Math.pow(10, x.k) / 2;
  szzRossz(JL, x, String(v), x.alap === kozep ? "Pont középen van! Ilyenkor a nagyobbikra kerekítünk." : JL.seg >= 1 ? "Számold meg, hány lépés az egyikig, és hány a másikig!" : "Hm. Melyik van közelebb?");
}
function szzNyit(JL, x, kiir) {
  x.nyitva = true; x.huz = false; szzKlakk(); dzErtJo(x);
  jlJo(kiir, null, function (tovabb) { setTimeout(tovabb, lkCsokkent() || window.__UC_GYORS ? 0 : 900); });
}
function szzRossz(JL, x, cimke, mondat) {
  szzAkad(); dzErtHiba();
  jlRossz(cimke); jlRajz(); szzRazkod();
  jlSzol(mondat, true);
}
function szzFelirat(szoveg) { JL.f.szoveg = JL.f.keplet = szoveg; $("buborek-feladat").innerHTML = '<span class="bk-kerdes">' + kiiras(szoveg) + '</span>'; }

/* ═════════════════ SORBA RAKÁS + VÁLOGATÁS: a nagy lakat-gomb ═════════════════ */
function szzKeszEll(JL, x) {
  if (x.forma === "sorba") {
    if (x.lakatok.some(function (l) { return l.hol == null; })) { mondd("Előbb rakd fel mind a láncra!"); return; }
    var sor = x.lakatok.slice().sort(function (a, b) { return a.hol - b.hol; }), jo = true;
    for (var j = 1; j < sor.length; j++) if (x.csokk ? sor[j].n > sor[j - 1].n : sor[j].n < sor[j - 1].n) jo = false;
    if (jo) { szzKlakk(); hangCsilla(); dzErtJo(x); jlJo(sor.map(function (l) { return szzSzamKiir(l.n); }).join(x.csokk ? " > " : " < "), null, function (t) { setTimeout(t, lkCsokkent() || window.__UC_GYORS ? 0 : 700); }); return; }
    x.lakatok.forEach(function (l) { l.hol = null; });   /* 🔒 mind visszajön: nem árulja el, melyik volt jó helyen */
    szzAkad(); dzErtHiba(); jlRossz(sor.map(function (l) { return l.n; }).join(",")); jlRajz();
    jlSzol(JL.seg >= 2 ? (x.csokk ? "Keresd meg előbb a legnagyobbat: annak a legnagyobb az első számjegye! Az kerül balra." : "Keresd meg előbb a legkisebbet: annak a legkisebb az első számjegye! Az kerül balra.") : "Még nem jó a sorrend. Próbáld újra!", true);
    return;
  }
  if (!x.lakatok.some(function (l) { return l.nyit; })) { mondd("Előbb nyisd ki a jó lakatokat!"); return; }
  if (x.lakatok.every(function (l) { return l.nyit === l.jo; })) { szzKlakk(); hangCsilla(); dzErtJo(x); jlJo(x.szo + ": " + x.lakatok.filter(function (l) { return l.jo; }).map(function (l) { return szzSzamKiir(l.n); }).join(", "), null, function (t) { setTimeout(t, lkCsokkent() || window.__UC_GYORS ? 0 : 700); }); return; }
  var rossz = x.lakatok.filter(function (l) { return l.nyit !== l.jo; }).length;
  x.lakatok.forEach(function (l) { l.nyit = false; });
  szzAkad(); dzErtHiba(); jlRossz(x.szo); jlRajz();
  jlSzol(JL.seg >= 2 ? (/páro|páratl/.test(x.szo) ? "Csak az utolsó számjegyet nézd: 0, 2, 4, 6, 8 a páros!" : "Előbb az első számjegyeket hasonlítsd össze!") : rossz === 1 ? "Majdnem! Egy lakat nem stimmel. Kezdd újra!" : "Még nem jó. Kezdd újra!", true);
}

/* ═════════════════ 📝 A BÓDÉ BELSEJE (2. kör, 2026-12-04) — a pálya a bódéban, ösvény nélkül ═════════════════
   Rajzterv: Matekos\dolgozat-bode-belso-rajzterv.html (mind A) · tervlap 6. pont. A 16a ház-belső motorján (belso.js), `belso: "bode"`:
   állomás = egy lakat (a pulton a körvonala + 4 csillag-hely; a jó zár csillaga a zár felől röppen be), kész → „Tedd fel a rúdra!”
   (egy koppintás) → a lakat felakad a kampó nélküli rúdra, a FÉNYE az értékelés: arany = hibátlan és kevés kattintás, ezüst = legfeljebb
   1 hiba, bronz = megoldva. A cél az elejétől a láda (saját nagy lakatja = az utolsó, vegyes kör); a végén kinyílik, és kiemelkedik a
   vésett lakat → P().lakatok (a Lakat-híd a bódé mellett, dolgozatok.js). A szélkerék az ablakban a zsinórral gyorsul. */
var DZ_FENY = { bronz: "#c98a4a", ezust: "#cfd4de", arany: "#f2c94c", kesz: "#e9c46a", lila: "#cdb6ea" };
var DZ_ERT = { hiba: 0, tobb: 0 }, DZ_ZS = 0;
function dzMinKatt(x) {   /* a független tárcsákon a legkevesebb kattintás a kiinduló számtól a célig */
  var m = 0; for (var h = 0; h < x.n; h++) { var d = Math.abs(szzJegy(x.v0 || 0, h) - szzJegy(x.cel, h)); m += Math.min(d, 10 - d); }
  return m;
}
function dzErtJo(x) {
  if (x && x.v0 != null && x.cel != null && /^(alak|talany|muvelet)$/.test(x.forma) && x.katt > dzMinKatt(x) + 1) DZ_ERT.tobb++;
  DZ_ZS++; dzKerek();
}
function dzErtHiba() { DZ_ERT.hiba++; DZ_ZS = 0; dzKerek(); }
function dzKerek() {   /* zsinór: a szélkerék gyorsul (4 mp → 0,6 mp / fordulat); hibánál lelassul */
  var k = document.getElementById("bode-kerek"); if (k) k.style.animationDuration = Math.max(.6, 4 - DZ_ZS * .6).toFixed(2) + "s";
}
function dzFenyMost() { return DZ_ERT.hiba === 0 && DZ_ERT.tobb === 0 ? "arany" : DZ_ERT.hiba <= 1 ? "ezust" : "bronz"; }
function dzGyerekSzin() {   /* a gyerek színe: a profil nevéből, mindig ugyanaz */
  var n = String(mentes.leny || ""), h = 0; for (var i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) % 997;
  return ["#c9a8e6", "#7cc4e8", "#f59bb0", "#9ad08a", "#f0a86a", "#8fd4c8"][h % 6];
}
/* egy lakat (a középpontja körül, a test közepe 0,0): m = korv | kesz | lila | bronz | ezust | arany; nyit: felpattant kengyel */
function dzLakat(m, sk, nyit, szin) {
  var t = 'transform="scale(' + (sk || 1) + ')"', kg = nyit ? 'translate(14 -16)' : '';
  if (m === "korv") return '<g ' + t + '><path d="M-22 -10 V-30 A22 22 0 0 1 22 -30 V-10" fill="none" stroke="#7a6a8a" stroke-width="7" stroke-dasharray="9 7"/>' +
    '<rect x="-34" y="-12" width="68" height="56" rx="10" fill="#fff6ea" fill-opacity=".4" stroke="#7a6a8a" stroke-width="3.5" stroke-dasharray="9 7"/></g>';
  var c = szin || DZ_FENY[m] || DZ_FENY.kesz;
  return '<g ' + t + '>' + (m === "arany" ? '<circle r="54" cy="12" fill="#fff3b0" opacity=".5"/>' : '') +
    '<g transform="' + kg + '"><path d="M-22 -10 V-30 A22 22 0 0 1 22 -30 V-10" fill="none" stroke="' + BL_K + '" stroke-width="11"/><path d="M-22 -10 V-30 A22 22 0 0 1 22 -30 V-10" fill="none" stroke="#b9bfca" stroke-width="5"/></g>' +
    '<rect x="-34" y="-12" width="68" height="56" rx="10" fill="' + c + '" stroke="' + BL_K + '" stroke-width="3.5"/>' +
    '<path d="M-24 -2 h22" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>' +
    '<circle cy="14" r="6" fill="' + BL_K + '"/><path d="M0 16 v12" stroke="' + BL_K + '" stroke-width="5" stroke-linecap="round"/></g>';
}
function dzCsillag(x, y, r, f, s) {
  var p = [];
  for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; p.push((x + rr * Math.cos(a)).toFixed(1) + "," + (y + rr * Math.sin(a)).toFixed(1)); }
  return '<polygon points="' + p.join(" ") + '" fill="' + f + '" stroke="' + (s || BL_K) + '" stroke-width="2.5" stroke-linejoin="round"/>';
}
function dzLada(nyit) {   /* a láda a pult mellett; a nagy lakatja az 5. „tárgy” (bl-kesz) */
  var s = '<rect x="-100" y="-92" width="200" height="92" rx="10" fill="#a8744a" stroke="' + BL_K + '" stroke-width="4"/>' +
    '<path d="M-100 -54 H100" stroke="#6e4a30" stroke-width="9"/><rect x="-76" y="-92" width="14" height="92" fill="#8a93a6" stroke="' + BL_K + '" stroke-width="2"/><rect x="62" y="-92" width="14" height="92" fill="#8a93a6" stroke="' + BL_K + '" stroke-width="2"/>';
  return s + (nyit ? '<ellipse cy="-110" rx="150" ry="90" fill="#fff3b0" opacity=".55"/><path d="M-104 -94 L-90 -160 H90 L104 -94Z" fill="#c98a5a" stroke="' + BL_K + '" stroke-width="4"/><path d="M-84 -94 H84" stroke="#fff3b0" stroke-width="8"/>'
    : '<path d="M-104 -92 Q0 -136 104 -92Z" fill="#c98a5a" stroke="' + BL_K + '" stroke-width="4"/>');
}
var DZ_RUD = [360, 440, 520, 600];
BELSO.bode = {
  fal: "#ecd0a4", padlo: "#c99a6a",
  hideg: ["#6a4a3a", 0.16],
  allva: true,   /* a végén nem fekszik le: a láda mellett áll */
  bogarHonnan: [600, 120],   /* a csillag a zár felől (a kép közepe fölül) röppen be */
  hatter: function () {
    var s = '<style>#bode-kerek{transform-box:fill-box;transform-origin:center;animation:bodeForog 4s linear infinite}@keyframes bodeForog{to{transform:rotate(360deg)}}' +
      '.bode-emel{animation:bodeEmel 1.6s ease-out both}@keyframes bodeEmel{from{transform:translate(880px,330px) scale(.4)}to{transform:translate(880px,170px) scale(1.15)}}' +
      '@media (prefers-reduced-motion:reduce){#bode-kerek,.bode-emel{animation:none}}</style>' +
      '<rect width="1200" height="560" fill="#e9c99a"/>';
    for (var x = 0; x < 1200; x += 80) s += '<rect x="' + x + '" y="0" width="80" height="372" fill="' + (x / 80 % 2 ? "#e4c290" : "#ecd0a4") + '"/><path d="M' + x + ' 0 V372" stroke="#c9a16e" stroke-width="3"/>';
    for (var i = 0; i < 15; i++) s += '<path d="M' + i * 80 + ' 0 h80 v40 q-40 22 -80 0Z" fill="' + (i % 2 ? "#fffaf2" : "#f0766a") + '" stroke="' + BL_K + '" stroke-width="3"/>';
    s += '<path d="M0 372 H1200 V560 H0Z" fill="#c99a6a"/><path d="M0 412 H1200 M0 460 H1200 M0 512 H1200" stroke="#b5875a" stroke-width="3"/><path d="M0 372 H1200" stroke="' + BL_K + '" stroke-width="4"/>';
    s += '<g id="bl-ajto"><path d="M20 60 H150 V374 H20Z" fill="#7a5ac0" stroke="' + BL_K + '" stroke-width="4"/><path d="M85 60 Q60 220 100 374 M50 60 Q40 200 60 374" stroke="#5e43a0" stroke-width="4" fill="none"/><path d="M150 60 Q120 200 150 374" stroke="#fffaf2" stroke-width="10" fill="none" opacity=".5"/></g>';
    s += '<rect x="300" y="88" width="360" height="16" rx="8" fill="#8a5e40" stroke="' + BL_K + '" stroke-width="3"/><circle cx="306" cy="96" r="11" fill="#6e4a30" stroke="' + BL_K + '" stroke-width="3"/><circle cx="654" cy="96" r="11" fill="#6e4a30" stroke="' + BL_K + '" stroke-width="3"/>';
    s += '<path d="M300 300 H760 V374 H300Z" fill="#a8744a" stroke="' + BL_K + '" stroke-width="4"/><path d="M284 284 H776 V304 H284Z" fill="#c98a5a" stroke="' + BL_K + '" stroke-width="4"/>';
    var dz = (J && J.palya && J.palya.dolgozat) || {}, cim = dz.kinek ? dz.kinek + " dolgozatára" : (J && J.palya && J.palya.nev) || "Számzár";
    s += '<g transform="translate(860,140)"><rect x="-96" y="-32" width="192" height="58" rx="8" fill="#3f5a4a" stroke="#8a5e40" stroke-width="7"/><text y="5" text-anchor="middle" font-size="20" fill="#fffaf2" font-family="Fredoka,sans-serif">' + kiiras(cim) + '</text></g>';
    return s;
  },
  ajto: [200, 398],
  kint: [86, 380],
  lampa: [880, 330],   /* a láda: a fény innen dereng, minden felakasztott lakattal jobban */
  feny: { x: 880, y: 320, r: 280, sk: 0.2 },
  cel: function () {
    var s = '<g transform="translate(1068,268)"><path d="M0 0 V-48" stroke="#8a5e40" stroke-width="5"/><g transform="translate(0 -52)"><g id="bode-kerek">';
    ["#f0766a", "#7cc4e8", "#f2c94c", "#9ad08a"].forEach(function (c, i) { s += '<path transform="rotate(' + i * 90 + ')" d="M0 0 L0 -30 Q20 -27 0 0Z" fill="' + c + '" stroke="' + BL_K + '" stroke-width="2.5"/>'; });
    s += '<circle r="4.5" fill="' + BL_K + '"/></g></g></g>';
    return s + '<g id="bode-lada" transform="translate(880,392)">' + dzLada(false) + '</g>' +
      '<g id="bode-szellem" transform="translate(880,336)" opacity=".55">' + dzLakat("kesz", .95, false, "#b9bfca") + '</g>';
  },
  bogarUres: function (x, y) { return dzCsillag(x, y, 16, "#e7d3b4", "#a8744a"); },
  bogarRajz: function (x, y, van) {
    return '<g transform="translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')"><g class="bl-bogar-fenylik"><circle r="21" fill="' + (van === "lila" ? "#e6d9f5" : "#fff3b0") + '" opacity=".7"/>' +
      dzCsillag(0, 0, 17, van === "lila" ? "#b48ee0" : "#f2c94c") + '</g></g>';
  },
  bogarHely: function (p, k) { var o = [[-96, -34], [96, -34], [-96, 26], [96, 26]][k % 4]; return [p[0] + o[0], p[1] + o[1]]; },
  allomasra: function (ti) { DZ_ERT = { hiba: 0, tobb: 0 }; if (!ti) { DZ_ZS = 0; dzKerek(); } },
  keszMod: function () { var m = dzFenyMost(); (BL.fenyek || (BL.fenyek = [])).push(m); return m; },
  targyak: DZ_RUD.map(function (x, i) {
    return { nev: "lakat " + (i + 1), x: x, y: 150, rx: 36, ry: 46, mx: 530, my: 240, all: [250, 398], felirat: "Tedd fel a rúdra!",
      rajz: function (m) { return dzLakat(m, .9); } };
  }).concat([{ nev: "a láda lakatja", x: 880, y: 336, rx: 40, ry: 48, all: [1080, 402], fekhely: true, felirat: "Nyisd ki a ládát!",
    rajz: function (m) { return dzLakat(m, .95, m !== "korv"); } }]),
  ablakok: [[1068, 186, 56, "#a8764f"]],
  vege: dzBodeVege
};
/* a láda kinyílik: a fedél felpattan, fény ömlik ki, kiemelkedik a vésett lakat (a gyerek színe, dátum) → P().lakatok */
function dzBodeVege() {
  var F = { bronz: 1, ezust: 2, arany: 3 }, L = (BL && BL.fenyek) || [], atl = L.length ? L.reduce(function (a, m) { return a + (F[m] || 1); }, 0) / L.length : 1;
  var feny = atl >= 2.6 ? "arany" : atl >= 1.8 ? "ezust" : "bronz", dz = (J && J.palya && J.palya.dolgozat) || null, szin = dzGyerekSzin();
  var d = new Date(), datum = (d.getMonth() + 1) + "." + (d.getDate() < 10 ? "0" : "") + d.getDate() + ".";
  if (dz) {
    var p = P(), T = p.lakatok || (p.lakatok = {}), r = T[dz.id];
    if (!r) T[dz.id] = { tema: dz.tema || dz.nev || "", kinek: dz.kinek || "", datum: datum, feny: feny, szin: szin };
    else if (F[feny] > (F[r.feny] || 0)) r.feny = feny;   /* a legjobb fény marad */
    if (dz.felek && J.dzFel != null) (p.dzFel || (p.dzFel = {}))[dz.id] = (J.dzFel + 1) % dz.felek.length;   /* a következő leülés a másik fél */
    ment();
  }
  var l = document.getElementById("bode-lada"); if (l) l.innerHTML = dzLada(true);
  var sz = document.getElementById("bode-szellem"); if (sz) sz.remove();
  var k5 = document.querySelector('#bl-kesz [data-targy="4"]'); if (k5) k5.setAttribute("opacity", "0");   /* a felpattant lakat helyén a fény */
  var rep = document.getElementById("bl-repul"); if (!rep) return;
  rep.insertAdjacentHTML("beforeend", '<g class="bode-emel" style="transform:translate(880px,170px) scale(1.15)">' + dzLakat(feny === "arany" ? "arany" : "kesz", 1, false, szin) +
    '<text y="36" text-anchor="middle" font-size="12" fill="' + BL_K + '" font-family="Fredoka,sans-serif">' + datum + '</text></g>');
  hangCsilla(); szzKlakk();
}
