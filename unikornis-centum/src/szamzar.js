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
function szzRezeg(ms) { try { if (mentes.hang && navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* csendes: hang vagy rezgés nélkül is játszható */ } }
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
  x.kulcs = forma; x.forma = x.forma || forma; x.n = x.n || n; x.katt = 0;   /* a valtas az alak, a helyiertek a valogat képén él */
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
    /* 🎯 minden 3. feladat KEREK szám (Fanni 7 formája ④, 12-04): a 250 tízes szomszédai 240 és 260 — a csapda: a 250-et tekeri be */
    var kerek = n > 1 && szzSorszam("szomszed-kerek") % 3 === 2, k = kerek ? 1 + (Math.floor(i / 3) % Math.max(1, Math.min(n - 1, 2))) : i % Math.min(n, 3), p = Math.pow(10, k), v, kis, nagy;
    if (kerek) do { v = Math.floor(szzVeletlen(n) / p) * p; kis = v - p; nagy = v + p; } while (nagy > szzMax(dz) || kis < Math.pow(10, n - 1));
    else do { v = szzVeletlen(n); kis = k ? Math.floor(v / p) * p : v - 1; nagy = k ? kis + p : v + 1; } while ((k && v % p === 0) || nagy > szzMax(dz) || kis < Math.pow(10, n - 1));
    return { start: v, alap: v, k: k, kis: kis, nagy: nagy, fazis: "kis", talalt: {}, cel: kis, helyes: v, kerekSzam: kerek,
      kerdes: "Állítsd be a kisebbik " + SZZ_HELYI[k] + " szomszédját!", naplo: SZZ_HELYI[k] + " szomszéd " + v,
      felolvas: "Mik " + nevelo(v) + " " + szo(v) + " " + SZZ_HELYI[k] + " szomszédai? Előbb a kisebbiket állítsd be a zárra, aztán húzd meg a kart!" };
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
  },

  /* ══════ Fanni 7 új formája (terv/dolgozat-fanni-7-forma-tervlap.html, ✅ mind A, 12-04) — mind a számkörből dolgozik ══════ */

  /* ① 📏 számegyenes: léc 10 egyenlő szakasszal, csak a két vége felírva. a) hová mutat a zászló → zár · b) a zár a számot mutatja
     (nem tekerhető), koppints a rovátkára → kar. Lépték: a lakatban 10 és 100, a ládában 1 is (döntés 1/A) */
  szamegyenes: function (dz, n, i, cfg) {
    i = szzSorszam("szamegyenes");
    var kk = []; for (var q = cfg.cel ? 0 : 1; q <= Math.min(n - 1, 2); q++) kk.push(q);
    if (!kk.length) kk = [0];
    var k = cfg.cel ? veletlenElem(kk) : kk[Math.floor(i / 2) % kk.length], lep = Math.pow(10, k), hossz = 10 * lep;
    var A = hossz * veletlen(0, Math.max(0, Math.floor((dz.szamkor - hossz) / hossz))), j = veletlen(1, 9), v = A + j * lep;
    if (i % 2 === 1) return { lec: { A: A, lep: lep }, cel: v, start: v, v: v, zarol: true, zaszlo: 0, zaszlo0: 0, jo: j, helyes: v,
      kerdes: "Koppints oda, ahol " + nevelo(v) + " " + szzSzamKiir(v) + " lakik! Aztán húzd meg a kart!", naplo: "számegyenes hová " + v + " (" + A + "–" + (A + hossz) + ")",
      felolvas: "Hol van a számegyenesen " + nevelo(v) + " " + szo(v) + "? Koppints oda, aztán húzd meg a kart!" };
    return { lec: { A: A, lep: lep }, cel: v, start: A, zaszlo: j, jo: j,
      kerdes: "Melyik számnál áll a zászló? Tekerd a zárra!", naplo: "számegyenes melyik " + v + " (" + A + "–" + (A + hossz) + ")",
      felolvas: "Melyik számnál áll a zászló? Számold meg a rovátkákat, tekerd be a zárra, és húzd meg a kart!" };
  },

  /* ② ⚖️ relációs jel: három sor egyszerre (döntés 2/A, kiskapu 1/27), soronként egy jel-tárcsa (üres · < · = · >), egy kar */
  relacio: function (dz, n) {
    var fajtak = keverTomb(["csere", "bontott", "valtas", "kevesebb"]), sorok = [];
    for (var r = 0; r < 3; r++) sorok.push(szzRelPar(fajtak[r], n, dz));
    if (sorok.every(function (s) { return s.jo === sorok[0].jo; })) sorok[2] = szzRelPar("csere", n, dz);   /* ne legyen mindhárom ugyanaz a jel */
    return { sorok: sorok, jelek: [0, 0, 0], rosszSor: [], cel: "rel", helyes: "rel",
      kerdes: "Tekerd a jó jelet mindhárom sorba, aztán húzd meg a kart!", naplo: "relációs jel " + sorok.map(function (s) { return s.bal + " ? " + s.jobb; }).join(" | "),
      felolvas: "Melyik nagyobb? Tekerd a jó jelet mindhárom sorba: kisebb, egyenlő vagy nagyobb. Aztán húzd meg a kart!" };
  },

  /* ③ 🔙 kerekítés visszafelé: „…kerekítve 600. Mi lehet a legkisebb? És a legnagyobb?” → 550 · 649. A zár 0-ról indul. */
  visszakerek: function (dz, n, i) {
    i = szzSorszam("visszakerek");
    var k = Math.max(1, Math.min(n - 1, 1 + (i % 2))), p = Math.pow(10, k), R, kis, nagy;
    do { R = p * veletlen(1, Math.floor(szzMax(dz) / p)); kis = R - p / 2; nagy = R + p / 2 - 1; } while (nagy > szzMax(dz) || kis < Math.pow(10, n - 1));
    return { start: 0, v: 0, alap: R, k: k, kis: kis, nagy: nagy, fazis: "kis", talalt: {}, cel: kis, helyes: R,
      kerdes: "Gondoltam egy számot. " + szzNagy(SZZ_RA[k]) + " kerekítve " + szzSzamKiir(R) + ". Mi lehet a legkisebb? Tekerd be!", naplo: "kerekítés visszafelé " + SZZ_RA[k] + " " + R,
      felolvas: "Gondoltam egy számot. " + SZZ_RA[k] + " kerekítve " + szo(R) + ". Mi lehet a legkisebb? Tekerd be a zárra, és húzd meg a kart!" };
  },

  /* ⑤ 🃏 számkártya: a kártyákból a legnagyobb / legkisebb szám (a ládában páros / páratlan is, döntés 3/A); a 0 a feladatok felében */
  kartya: function (dz, n, i, cfg) {
    i = szzSorszam("kartya");
    var fajtak = cfg.cel ? ["legnagyobb", "legkisebb", "legnagyobb páros", "legkisebb páratlan"] : ["legnagyobb", "legkisebb"];
    var fajta = cfg.cel ? veletlenElem(fajtak) : fajtak[i % 2], nulla = n > 1 && (cfg.cel || Math.floor(i / 2) % 2 === 0), d, c;
    for (var t = 0; t < 80; t++) {
      d = keverTomb([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, n);
      if (nulla) d[veletlen(0, n - 1)] = 0;
      c = szzKartyaCel(d, fajta);
      if (c != null && +d.join("") === c) d.push(d.shift());   /* a kártyák sorrendje ne legyen maga a megoldás (kiskapu) */
      if (c != null && +d.join("") !== c) break;
    }
    return { kartyak: d, fajta: fajta, cel: c, start: 0, v: 0,
      kerdes: "Ezekből a kártyákból mi a " + fajta + " " + szo(n) + "jegyű szám? Tekerd a zárra!", naplo: "kártya " + fajta + " " + d.join(","),
      felolvas: "Ezekből a kártyákból rakd ki a " + fajta + " " + szo(n) + "jegyű számot! Mindet egyszer használd. Tekerd be a zárra, és húzd meg a kart!" };
  },

  /* ⑥ 🔎 válogatás helyi érték szerint (a valogat képén): „…amelyekben a százasok helyén 9 áll!” — csalik: a 9 máshol áll */
  helyiertek: function (dz, n) {
    var h = n > 1 ? veletlen(0, n - 1) : 0, d = veletlen(h === n - 1 ? 1 : 0, 9), ertek = h > 0 && d > 0 && Math.random() < .35;
    var szoveg = ertek ? "valódi érték " + szzSzamKiir(d * Math.pow(10, h)) : SZZ_HELYEN[h] + " helyén " + d, sz = [], igaz = 0, az = /^[aeiouáéíóöőúüű]/i.test(SZZ_HELYEN[h]) ? "az " : "a ";
    var jo = function (v) { return szzJegy(v, h) === d; };
    for (var t = 0; t < 60; t++) {
      sz = [];
      for (var probak = 0; sz.length < 8 && probak < 400; probak++) {
        var v = szzVeletlen(n), r = Math.random(), m;
        if (r < .4) v = v - szzJegy(v, h) * Math.pow(10, h) + d * Math.pow(10, h);   /* jó */
        else if (r < .8 && n > 1) {   /* csali: a d máshol áll */
          do { m = veletlen(0, n - 1); } while (m === h);
          if (!(m === n - 1 && d === 0)) v = v - szzJegy(v, m) * Math.pow(10, m) + d * Math.pow(10, m);
          if (jo(v)) continue;
        }
        if (v >= Math.pow(10, n - 1) && v <= szzMax(dz) && sz.indexOf(v) < 0) sz.push(v);
      }
      igaz = sz.filter(jo).length; if (sz.length === 8 && igaz >= 2 && igaz <= 6) break;
    }
    var mit = ertek ? "van " + szzSzamKiir(d * Math.pow(10, h)) + " valódi értékű számjegy" : az + SZZ_HELYEN[h] + " helyén " + d + " áll";
    return { forma: "valogat", lakatok: sz.map(function (s, j) { return { id: "l" + j, n: s, nyit: false, jo: jo(s) }; }), szo: szoveg, cel: "valogat", helyes: "valogat",
      tipp2: "Nézd meg mindegyikben csak " + az + SZZ_HELYEN[h] + " helyét!",
      kerdes: "Nyisd ki azokat a lakatokat, amelyekben " + mit + "!", naplo: "helyi érték: " + szoveg + " " + sz.join(","),
      felolvas: "Koppints azokra a lakatokra, amelyekben " + (ertek ? "van " + szo(d * Math.pow(10, h)) + " valódi értékű számjegy" : az + SZZ_HELYEN[h] + " helyén " + szo(d) + " áll") + "! Aztán a nagy lakatra!" };
  },

  /* ⑦ 🔄 váltásos bontás (az alak képén): 3 sz + 15 t + 25 e → 475 · 47 tízes + 8 egyes → 478 · 36 tízes → 360 */
  valtas: function (dz, n, i) {
    i = szzSorszam("valtas");
    var fajta = n < 3 ? 0 : i % 3, max = szzMax(dz), v, cetli, mond, tipp, h;
    for (var t = 0; t < 200; t++) {
      if (fajta === 0) {   /* minden helyen darabszám, legalább egy 10-nél több */
        var db = [], hely = veletlen(0, n - 2);
        for (h = 0; h < n; h++) db[h] = h === n - 1 ? veletlen(1, 8) : h === hely ? veletlen(10, 19) : veletlen(0, h === 0 ? 29 : 9);
        v = 0; for (h = 0; h < n; h++) v += db[h] * Math.pow(10, h);
        if (v > max || v < Math.pow(10, n - 1)) continue;
        var tag = [], mt = []; for (h = n - 1; h >= 0; h--) if (db[h]) { tag.push(db[h] + " " + SZZ_JEL[h]); mt.push(szo(db[h]) + " " + SZZ_HELYI[h]); }
        cetli = tag.join(" + "); mond = mt.join(", ");
        var ht = 0; for (h = 0; h < n - 1; h++) if (db[h] >= 10) { ht = h; break; }
        tipp = db[ht] + " " + SZZ_HELYI[ht] + " = " + Math.floor(db[ht] / 10) + " " + SZZ_HELYI[ht + 1] + " + " + db[ht] % 10 + " " + SZZ_HELYI[ht] + ".";
      } else {   /* 47 tízes + 8 egyes · 36 tízes */
        var p = veletlen(1, n - 2), P10 = Math.pow(10, p);
        v = szzVeletlen(n); if (fajta === 2) v = Math.floor(v / P10) * P10;
        var sokat = Math.floor(v / P10), mar = v % P10;
        if (sokat < 10 || (fajta === 1 && !mar)) continue;
        cetli = sokat + " " + SZZ_HELYI[p] + (mar ? " + " + mar + " " + SZZ_HELYI[0] : "");
        mond = szo(sokat) + " " + SZZ_HELYI[p] + (mar ? ", meg " + szo(mar) + " " + SZZ_HELYI[0] : "");
        tipp = sokat + " " + SZZ_HELYI[p] + " = " + Math.floor(sokat / 10) + " " + SZZ_HELYI[p + 1] + " + " + sokat % 10 + " " + SZZ_HELYI[p] + ".";
      }
      break;
    }
    return { forma: "alak", uj: true, cel: v, cetli: cetli, tipp2: tipp, kerdes: "Melyik szám ez? Állítsd be a zárat, aztán húzd meg a kart!", naplo: "váltás " + cetli + " = " + v,
      felolvas: "Melyik szám ez: " + mond + "? Állítsd be a zárat, és húzd meg a kart!" };
  }
};
/* hányadik ilyen feladat ezen a pályán (0-tól) — a zsákból húzott lakatokban a feladat sorszáma nem mondja meg, hányadik kártya, számegyenes … */
function szzSorszam(f) {
  if (!J.szzDb || J.szzDb.palya !== J.palya) J.szzDb = { palya: J.palya };
  return (J.szzDb[f] = J.szzDb[f] == null ? 0 : J.szzDb[f] + 1);
}
function szzNagy(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
/* a relációs jel egy sora: bal ? jobb (a cetlin bontott alak is lehet) */
function szzRelPar(fajta, n, dz) {
  var max = szzMax(dz), N = Math.pow(10, n - 1), a, b, bal, jobb;
  for (var t = 0; t < 200; t++) {
    if (fajta === "csere" && n > 1) {   /* 329 ? 392 — ugyanazok a jegyek */
      a = szzVeletlen(n); b = szzSzamCsere(a, n); if (a === b) continue; bal = String(a); jobb = String(b);
    } else if (fajta === "bontott" && n > 1) {   /* 3 sz + 9 t + 5 e ? 4 százas */
      a = szzVeletlen(n); var d = szzJegy(a, n - 1), e = Math.min(9, d + (Math.random() < .6 ? 1 : 0)); b = e * N;
      if (a === b) continue; bal = szzSzte(a, n); jobb = e + " " + SZZ_HELYI[n - 1];
    } else if (fajta === "valtas" && n > 1) {   /* 5 sz + 12 t ? 620 (gyakran egyenlő) */
      var M = N / 10, fo = veletlen(1, 8), al = veletlen(10, 19), ma = n > 2 ? veletlen(0, 9) : 0;
      a = fo * N + al * M + ma; if (a > max) continue;
      b = Math.random() < .5 ? a : a + (Math.random() < .5 ? -1 : 1) * M * veletlen(1, 3);
      if (b < N || b > max) continue;
      bal = fo + " " + SZZ_JEL[n - 1] + " + " + al + " " + SZZ_JEL[n - 2] + (ma ? " + " + ma + " " + SZZ_JEL[0] : ""); jobb = String(b);
    } else if (n < 2) {
      a = veletlen(1, 9); b = veletlen(1, 9); if (a === b) continue; bal = String(a); jobb = String(b);
    } else {   /* 98 ? 201 — kevesebb jegy, de nagyobb jegyek */
      a = N - veletlen(1, Math.max(1, N / 5)); b = N + veletlen(0, N / 2);
      bal = String(a); jobb = String(b);
    }
    break;
  }
  if (Math.random() < .5) { var c = a; a = b; b = c; c = bal; bal = jobb; jobb = c; }
  return { bal: bal, jobb: jobb, a: a, b: b, jo: a < b ? 1 : a === b ? 2 : 3 };
}
var SZZ_RELJEL = ["", "&lt;", "=", "&gt;"], SZZ_RELSZO = ["", "<", "=", ">"];
/* a kártyákból a kért szám (minden kártya egyszer, 0 nem állhat elöl); null, ha nincs ilyen */
function szzKartyaCel(d, fajta) {
  var L = [];
  (function perm(m, rest) {
    if (!rest.length) { if (m[0] !== 0 || m.length === 1) L.push(+m.join("")); return; }
    rest.forEach(function (x, j) { perm(m.concat([x]), rest.slice(0, j).concat(rest.slice(j + 1))); });
  })([], d);
  if (/páros/.test(fajta)) L = L.filter(function (v) { return v % 2 === 0; });
  if (/páratlan/.test(fajta)) L = L.filter(function (v) { return v % 2 === 1; });
  if (!L.length) return null;
  return /legnagyobb/.test(fajta) ? Math.max.apply(null, L) : Math.min.apply(null, L);
}
function szzKartya(d, m) {   /* egy fa számkártya (a közepe 0,0) */
  return '<g transform="scale(' + m + ')"><rect x="-28" y="-38" width="56" height="76" rx="8" fill="#f3d9a8" stroke="#8a5a32" stroke-width="3"/>' +
    '<rect x="-21" y="-31" width="42" height="62" rx="5" fill="none" stroke="#d8b47a" stroke-width="2"/>' +
    '<text y="17" text-anchor="middle" font-size="46" fill="#5a3a1a"' + SZZ_FR + '>' + d + '</text></g>';
}
/* 📏 a léc a bódé falán (bal felül, a kengyel mellett): 10 szakasz, a két vége felírva, zászló a rovátkán */
function szzLecSvg(x) {
  var L = x.lec, x0 = 26, dx = 34, y = 60, s = '', j;
  s += '<rect x="8" y="' + (y - 9) + '" width="376" height="18" rx="4" fill="#c99a6a" stroke="#7a5532" stroke-width="2.5"/>';
  for (j = 0; j <= 10; j++) {
    var veg = j === 0 || j === 10;
    s += '<path d="M' + (x0 + j * dx) + ' ' + (y - (veg ? 19 : 13)) + 'V' + (y + (veg ? 19 : 13)) + '" stroke="#5a3a1a" stroke-width="' + (veg ? 3.5 : 2.5) + '"/>';
  }
  var cimke = function (j, v, sz) { return '<text x="' + (x0 + j * dx) + '" y="' + (y + 42) + '" text-anchor="middle" font-size="23" fill="' + (sz || "#3b2f4a") + '"' + SZZ_FR + '>' + (v >= 10000 ? szzSzamKiir(v) : v) + '</text>'; };
  s += cimke(0, L.A) + cimke(10, L.A + 10 * L.lep);
  if (x.kozep) s += cimke(5, L.A + 5 * L.lep, "#a8781f");   /* 2. hiba: a középső szám — mankó, nem megoldás */
  var zx = x0 + x.zaszlo * dx;
  s += '<path d="M' + zx + ' ' + (y - 2) + 'V' + (y - 44) + '" stroke="#5a3a1a" stroke-width="3"/><path d="M' + zx + ' ' + (y - 44) + 'L' + (zx + 22) + ' ' + (y - 36) + 'L' + zx + ' ' + (y - 28) + 'Z" fill="#e0417a" stroke="#8a1f45" stroke-width="2"/>';
  if (x.zarol && !x.nyitva) for (j = 0; j <= 10; j++) s += '<rect class="szz-rov" data-r="' + j + '" x="' + (x0 + j * dx - dx / 2) + '" y="' + (y - 50) + '" width="' + dx + '" height="96" fill="#fff" fill-opacity=".001" style="cursor:pointer"/>';
  return s;
}
/* ═════ 📏 SZÁMSZOMSZÉD-FILM (12-05, a producer: „ha rossz a válasz, jöjjön oktató animáció, a számegyenes mutassa a szomszédokat”; ✅ mind A)
   A Térzár fogalom-filmje (tzFilmLep / tzFilmUgrik: 2 lépés, magától lép, koppintásra előbbre ugrik, a végén súgóként kint marad)
   a számegyenes-feladat fa lécén. ① a szomszéd számát NEM írja ki: csak a rovátka világít, a gyerek a lécről olvassa le (kiskapu ellen)
   ② már az első hibánál · ③ a rossz szám piros pötty a lécen · ④ a kerekítésnél is; a „melyikhez közelebb” hibánál két ív a két távolsággal.
   Elrendezés: a léc bal felül (mint a számegyenesnél), alatta kisebben a szomszéd-cetli, alatta a film táblája; a zár 80-nal jobbra lép. */
function szzFilmIndit(x, mod) { x.film = { mod: mod, rossz: mod === "kozel" ? null : x.v }; szzPopIndit(x); }
function szzFilmKicsi(x) { x.mutat = Date.now() - 2 * TZ_LEP; x.filmK = null; }   /* a kis léc a végső állapotában (súgó) */

/* ═════ 🦄 FELUGRÓ SZÁMEGYENES (12-05, a producer: „animációsabb legyen — ugorjon elő egy kép, azon mutassa a számegyenes a szomszédokat;
   ha értelmesen mozoghat rajta valami, mozogjon; érződjön, mennyit, hova távolodik”; ✅ mind A)
   ① a kép a zárból ugrik elő, a jelenet fölött · ② a sarokban álló unikornis felugrik a lécre, és rovátkánként lépked: balra a kisebbik
   szomszédig, aztán jobbra a nagyobbikig; lépésenként kopp + számláló (a távolság), a cél-rovátka felvillan (szám nélkül), a nyom a lécen marad
   ③ a végén a kép összezsugorodik a kis léccé a sarokba; a kis lécre koppintva újra előugrik · ④ a rossz szám piros pötty, oda nem megy
   ⑤ minden hibánál; koppintásra háromszoros tempó. Az idő „virtuális” (x.film.pop.t): az újrarajzolás ugyanazt a képkockát rajzolja. */
var SZZ_POP = { lx: 90, lw: 620, ly: 292, tik: 40 };
function szzPopIndit(x) {
  if (lkCsokkent() || window.__UC_GYORS) { x.film.pop = null; szzFilmKicsi(x); return; }   /* kevesebb mozgás: rögtön a kis súgó */
  x.film.pop = { t: 0, gyors: false, terv: szzPopTerv(x) };
  szzFilmKicsi(x);
  clearInterval(SZZ_POP.id);
  SZZ_POP.id = setInterval(function () {
    var pop = x.film && x.film.pop;
    if (!pop || !JL || !JL.f || JL.f.szz !== x || x.nyitva || !JL.svg.isConnected) { clearInterval(SZZ_POP.id); return; }
    var elozo = szzPopKocka(x, pop.t);
    pop.t += SZZ_POP.tik * (pop.gyors ? 3 : 1);
    if (pop.t >= pop.terv.vege) { clearInterval(SZZ_POP.id); x.film.pop = null; szzFilmKicsi(x); jlRajz(); var k = JL.def.kep(JL).uni; jlUniSetal(k[0], k[1], function () {}); return; }
    var most = szzPopKocka(x, pop.t);
    if (most.lepes !== elozo.lepes && most.lepes > 0) beep(980, .03, "triangle", 0, .05);   /* kopp: egy rovátka */
    if (most.erk !== elozo.erk) szzCseng();
    szzPopFrissit(x);
  }, SZZ_POP.tik);
}
function szzPopTerv(x) {   /* a léc tartománya, a kis lépés, a két út állomásai és az idővonal */
  var p = Math.pow(10, x.k), kozel = x.film.mod === "kozel", kis = kozel || x.k === 0 ? (kozel ? p / 10 : 1) : p / 10, lo, hi;
  if (kozel) { lo = x.kis; hi = x.nagy; }
  else if (x.k === 0) { lo = Math.max(0, x.alap - 5); hi = lo + 10; }
  else { lo = Math.max(0, x.kis - p); hi = x.nagy + p; }
  var ut = function (cel) {   /* a számtól a célig: előbb a legközelebbi kis rovátkára, aztán rovátkánként */
    var a = [], v = x.alap, d = cel < v ? -1 : 1;
    while (v !== cel && a.length < 80) { var m = ((v % kis) + kis) % kis; v = d < 0 ? (m ? v - m : v - kis) : (m ? v - m + kis : v + kis); if (d < 0 ? v < cel : v > cel) v = cel; a.push(v); }
    return a;
  };
  var L = ut(x.kis), R = ut(x.nagy), S = Math.min(330, 2600 / Math.max(L.length, R.length, 1)), t = 0, T = {};
  T.be = t; t += 600; T.fel = t; t += 500; T.bal = t; t += L.length * S; T.balEr = t; t += 800; T.vissza = t; t += 450; T.jobb = t; t += R.length * S; T.jobbEr = t; t += 800; T.ki = t; t += 1000; T.zsug = t; t += 600;
  return { lo: lo, hi: hi, kis: kis, p: p, kozel: kozel, L: L, R: R, S: S, T: T, vege: t };
}
function szzPopX(P, v) { return SZZ_POP.lx + (v - P.lo) / (P.hi - P.lo) * SZZ_POP.lw; }
function szzPopKocka(x, t) {   /* egy pillanat: hol az unikornis, merre néz, hány lépést tett, mi villan, mi a felirat */
  var P = x.film.pop.terv, T = P.T, ly = SZZ_POP.ly - 6, ax = szzPopX(P, x.alap), k = { lepes: 0, erk: 0, bal: null, jobb: null, dir: -1, szamlalo: null };
  var ugras = function (x0, y0, x1, y1, f, h) { return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f - Math.sin(Math.PI * f) * h]; };
  var otthon = JL.def.kep(JL).uni;
  if (t < T.fel) { k.uni = [otthon[0], otthon[1]]; k.fazis = "be"; }
  else if (t < T.bal) { k.uni = ugras(otthon[0], otthon[1], ax, ly, (t - T.fel) / 500, 120); k.fazis = "fel"; }
  else if (t < T.vissza) {
    var i = Math.min(P.L.length, Math.floor((t - T.bal) / P.S)), f = t < T.balEr ? ((t - T.bal) % P.S) / P.S : 0, hol = i ? P.L[i - 1] : x.alap;
    var kov = P.L[Math.min(i, P.L.length - 1)], hx = szzPopX(P, hol);
    k.uni = t < T.balEr ? ugras(hx, ly, szzPopX(P, kov), ly, f, 14) : [szzPopX(P, x.kis), ly];
    k.lepes = i; k.bal = t < T.balEr ? hol : x.kis; k.erk = t >= T.balEr ? 1 : 0; k.fazis = t < T.balEr ? "bal" : "balEr";
    k.szamlalo = Math.abs(x.alap - k.bal);
  } else {
    k.bal = x.kis; k.erk = 1; k.dir = 1;
    if (t < T.jobb) { k.uni = ugras(szzPopX(P, x.kis), ly, ax, ly, (t - T.vissza) / 450, 30); k.fazis = "vissza"; }
    else {
      var j = Math.min(P.R.length, Math.floor((t - T.jobb) / P.S)), g = t < T.jobbEr ? ((t - T.jobb) % P.S) / P.S : 0, hj = j ? P.R[j - 1] : x.alap;
      k.uni = t < T.jobbEr ? ugras(szzPopX(P, hj), ly, szzPopX(P, P.R[Math.min(j, P.R.length - 1)]), ly, g, 14) : [szzPopX(P, x.nagy), ly];
      k.lepes = 100 + j; k.jobb = t < T.jobbEr ? hj : x.nagy; k.erk = t >= T.jobbEr ? 2 : 1; k.fazis = t < T.jobbEr ? "jobb" : t < T.zsug ? "jobbEr" : "zsug";
      if (t >= T.zsug) { k.uni = ugras(szzPopX(P, x.nagy), ly, otthon[0], otthon[1], Math.min(1, (t - T.zsug) / 600), 80); k.dir = 1; }   /* a végén hazaugrik a sarokba */
      k.szamlalo = Math.abs(k.jobb - x.alap);
    }
  }
  return k;
}
function szzPopSvg(x) {
  var pop = x.film.pop, P = pop.terv, T = P.T, t = pop.t, K = szzPopKocka(x, t), ly = SZZ_POP.ly, s = '', v, H = SZZ_HELYI[x.k], A = szzSzamKiir(x.alap);
  var px = function (v) { return szzPopX(P, v); };
  var zsug = t >= T.zsug ? Math.min(1, (t - T.zsug) / 600) : 0, be = Math.min(1, t / 600);
  var e = be < 1 ? 1 - Math.pow(1 - be, 3) * Math.cos(be * 6) : 1;   /* rugós előugrás */
  var sc = zsug ? 1 - zsug * .5 : .35 + .65 * e, tx = zsug ? -204 * zsug : 80 * (1 - sc), ty = zsug ? -168 * zsug : 30 * (1 - sc);
  s += '<g class="szz-pop" style="cursor:pointer"><rect width="' + SZZ_W + '" height="' + SZZ_H + '" fill="#3b2f4a" opacity="' + (.32 * Math.min(be * 2, 1) * (1 - zsug)).toFixed(2) + '"/>';
  s += '<g transform="translate(' + (400 + tx).toFixed(1) + ' ' + (235 + ty).toFixed(1) + ') scale(' + sc.toFixed(3) + ') translate(-400 -235)" opacity="' + (1 - zsug * .7).toFixed(2) + '">';
  s += '<rect x="40" y="36" width="720" height="360" rx="28" fill="#fffaf0" stroke="#a8781f" stroke-width="5"/><rect x="52" y="48" width="696" height="336" rx="20" fill="none" stroke="#f2dca0" stroke-width="3"/>';
  /* a felirat: mit csinál most */
  var sz = K.fazis === "be" || K.fazis === "fel" ? (P.kozel ? "Melyikhez van közelebb a " + A + "?" : x.kerekSzam ? "A " + A + " kerek " + H + ". Hol vannak a szomszédai?" : "Itt a " + A + ". Hol vannak a " + H + " szomszédai?") :
    K.fazis === "bal" ? "Balra: a kisebb számok felé…" : K.fazis === "balEr" || K.fazis === "vissza" ? (P.kozel ? "Ennyit lépett balra." : "Ez a kisebbik " + H + " szomszéd!") :
    K.fazis === "jobb" ? "Jobbra: a nagyobb számok felé…" : P.kozel ? (x.alap - x.kis === x.nagy - x.alap ? "Pont középen: a nagyobbikra kerekítünk." : "Melyik felé kellett kevesebbet lépni?") : "Ez a nagyobbik " + H + " szomszéd!";
  s += '<text x="400" y="104" text-anchor="middle" font-size="' + (sz.length > 34 ? 25 : 29) + '" fill="#3b2f4a"' + SZZ_FR + '>' + kiiras(sz) + '</text>';
  /* a léc: kis rovátkák, a kerek ' + H + '-ek nagyobbak; felirat csak a két végén (és a zászló száma) */
  s += '<rect x="' + (SZZ_POP.lx - 14) + '" y="' + (ly - 11) + '" width="' + (SZZ_POP.lw + 28) + '" height="22" rx="5" fill="#c99a6a" stroke="#7a5532" stroke-width="3"/>';
  /* a nyom: a megtett út a lécen (rózsaszín sáv) + alatta a távolság */
  [[K.bal, "#f6a5c0"], [K.jobb, "#a9d4f0"]].forEach(function (n) {
    if (n[0] == null || n[0] === x.alap) return;
    var a = Math.min(px(n[0]), px(x.alap)), b = Math.max(px(n[0]), px(x.alap));
    s += '<rect x="' + a.toFixed(1) + '" y="' + (ly - 8) + '" width="' + (b - a).toFixed(1) + '" height="16" rx="4" fill="' + n[1] + '"/>';
    s += '<text x="' + ((a + b) / 2).toFixed(1) + '" y="' + (ly + 76) + '" text-anchor="middle" font-size="24" fill="' + (n[1] === "#f6a5c0" ? "#c0567f" : "#4f7fa8") + '"' + SZZ_FR + '>' + szzSzamKiir(Math.abs(n[0] - x.alap)) + '</text>';
  });
  for (v = P.lo; v <= P.hi; v += P.kis) {
    var nagy = v === P.lo || v === P.hi || (!P.kozel && x.k > 0 && v % P.p === 0) || (P.kozel && v === P.lo + 5 * P.kis) || (x.k === 0 && !P.kozel && v % 5 === 0);
    s += '<path d="M' + px(v).toFixed(1) + ' ' + (ly - (nagy ? 22 : 13)) + 'V' + (ly + (nagy ? 22 : 13)) + '" stroke="#5a3a1a" stroke-width="' + (nagy ? 3.5 : 2) + '"/>';
  }
  /* a cél-rovátka villan, ha odaért (szám nélkül: a gyerek olvassa le) */
  [[1, x.kis], [2, x.nagy]].forEach(function (c) {
    if (K.erk < c[0]) return;
    s += '<path class="szz-hiv" d="M' + px(c[1]).toFixed(1) + ' ' + (ly - 30) + 'V' + (ly + 30) + '" stroke="#f2c94c" stroke-width="12" stroke-linecap="round"/><path d="M' + px(c[1]).toFixed(1) + ' ' + (ly - 30) + 'V' + (ly + 30) + '" stroke="#a8781f" stroke-width="3.5"/>';
  });
  [P.lo, P.hi].forEach(function (v) { s += '<text x="' + px(v).toFixed(1) + '" y="' + (ly + 50) + '" text-anchor="middle" font-size="24" fill="#3b2f4a"' + SZZ_FR + '>' + szzSzamKiir(v) + '</text>'; });
  /* a rossz szám: piros pötty (oda nem megy) */
  var r = x.film.rossz;
  if (r != null && r !== x.alap && r >= P.lo && r <= P.hi) s += '<circle cx="' + px(r).toFixed(1) + '" cy="' + ly + '" r="10" fill="#e0417a" stroke="#fff" stroke-width="3"/>';
  /* a zászló a számnál, alatta a száma */
  var zx = px(x.alap);
  s += '<path d="M' + zx.toFixed(1) + ' ' + (ly + 2) + 'V' + (ly + 34) + '" stroke="#a8781f" stroke-width="2" stroke-dasharray="3 3"/><text x="' + zx.toFixed(1) + '" y="' + (ly + 50) + '" text-anchor="middle" font-size="22" fill="#a8781f"' + SZZ_FR + '>' + A + '</text>';
  /* a számláló az unikornis feje fölött */
  if (K.szamlalo && (K.fazis === "bal" || K.fazis === "jobb")) s += '<g transform="translate(' + K.uni[0].toFixed(1) + ' ' + (ly - 128) + ')"><circle r="21" fill="#fff" stroke="' + (K.fazis === "bal" ? "#c0567f" : "#4f7fa8") + '" stroke-width="3"/><text y="8" text-anchor="middle" font-size="' + (K.szamlalo > 99 ? 16 : 22) + '" fill="#3b2f4a"' + SZZ_FR + '>' + szzSzamKiir(K.szamlalo) + '</text></g>';
  if (t > T.ki && t < T.zsug) s += '<text x="400" y="372" text-anchor="middle" font-size="18" fill="#a07a3a"' + SZZ_FR + '>Koppints, ha újra látni szeretnéd: a kis lécen.</text>';
  return s + '</g></g>';
}
function szzPopFrissit(x) {   /* egy képkocka: a kép + az unikornis (egész újrarajzolás nélkül) */
  var g = JL.svg.querySelector(".szz-pop-hely"); if (!g || !x.film || !x.film.pop) return;
  g.innerHTML = szzPopSvg(x);
  var K = szzPopKocka(x, x.film.pop.t), ir = JL.svg.querySelector(".pc-uni-irany");
  jlUniAllit(K.uni[0], K.uni[1]);
  /* a képen nagyobb az unikornis: felugráskor nő, hazaugráskor visszakisebbedik */
  var T = x.film.pop.terv.T, t = x.film.pop.t, n = t < T.fel ? 0 : t < T.bal ? (t - T.fel) / 500 : t < T.zsug ? 1 : 1 - Math.min(1, (t - T.zsug) / 600);
  if (JL.uni) JL.uni.setAttribute("transform", "translate(" + pcF(K.uni[0]) + " " + pcF(K.uni[1]) + ") scale(" + (1 + .9 * n).toFixed(3) + ")");
  if (ir) ir.style.setProperty("--dir", K.fazis === "be" || K.fazis === "fel" ? -1 : K.dir);
}
function szzFilmLec(x) {   /* 10 szakasz; szomszédnál egy lépés = a szomszéd fajtája (1 · 10 · 100), a „közelebb”-nél a tizede, a két szomszéd között */
  var p = Math.pow(10, x.k);
  if (x.film.mod === "kozel") return { A: x.kis, lep: p / 10 };
  return { A: Math.max(0, Math.floor((x.alap - 5 * p) / (5 * p)) * 5 * p), lep: p };
}
function szzFilmSvg(x) {
  var F = tzFilmLep(x, 2), L = szzFilmLec(x), x0 = 26, dx = 34, y = 60, s = '', j, kozel = x.film.mod === "kozel", veg = L.A + 10 * L.lep;
  var px = function (v) { return x0 + (v - L.A) / L.lep * dx; };
  var ses = function (v, h, kes) { var a = px(x.alap), b = px(v), m = (a + b) / 2; return '<path class="szz-fbe" d="M' + a.toFixed(1) + ' ' + (y - 16) + 'Q' + m.toFixed(1) + ' ' + (y - 16 - h) + ' ' + b.toFixed(1) + ' ' + (y - 16) + '" fill="none" stroke="#e0417a" stroke-width="3.5" stroke-dasharray="7 5" stroke-linecap="round"' + kes + '/>'; };
  s += '<g class="szz-film" style="cursor:pointer"><rect x="0" y="0" width="396" height="112" fill="#fff" fill-opacity=".001"/>';
  s += '<rect x="8" y="' + (y - 9) + '" width="376" height="18" rx="4" fill="#c99a6a" stroke="#7a5532" stroke-width="2.5"/>';
  for (j = 0; j <= 10; j++) { var v0 = j === 0 || j === 10; s += '<path d="M' + (x0 + j * dx) + ' ' + (y - (v0 ? 19 : 13)) + 'V' + (y + (v0 ? 19 : 13)) + '" stroke="#5a3a1a" stroke-width="' + (v0 ? 3.5 : 2.5) + '"/>'; }
  [L.A, veg].forEach(function (v) { s += '<text x="' + px(v) + '" y="' + (y + 42) + '" text-anchor="middle" font-size="23" fill="#3b2f4a"' + SZZ_FR + '>' + szzSzamKiir(v) + '</text>'; });
  /* ③ a gyerek rossz száma: piros pötty (ha a lécen kívül esik: piros nyíl a léc végén, arra van) */
  var r = x.film.rossz;
  if (r != null && r !== x.alap) {
    if (r >= L.A && r <= veg) s += '<circle cx="' + px(r).toFixed(1) + '" cy="' + y + '" r="9" fill="#e0417a" stroke="#fff" stroke-width="2.5"/>';
    else { var nx = r < L.A ? 4 : 388, ir = r < L.A ? -1 : 1; s += '<path d="M' + (nx - ir * 14) + ' ' + (y - 11) + 'L' + nx + ' ' + y + 'L' + (nx - ir * 14) + ' ' + (y + 11) + 'Z" fill="#e0417a" stroke="#fff" stroke-width="2"/>'; }
  }
  /* 2. lépés: a két szomszéd rovátkája világít (szám nélkül), ívek ugranak oda a zászlótól; „közelebb”-nél az ívek fölött a távolság */
  if (F.k >= 1) [x.kis, x.nagy].forEach(function (v) {
    var vx = px(v).toFixed(1), h = kozel ? 16 + Math.min(18, Math.abs(v - x.alap) / L.lep * 3) : 30;   /* a hosszabb ugrás magasabb, de a kép tetején belül marad */
    s += '<g class="szz-fbe"' + F.kesik(1) + '><path class="szz-hiv" d="M' + vx + ' ' + (y - 22) + 'V' + (y + 22) + '" stroke="#f2c94c" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M' + vx + ' ' + (y - 22) + 'V' + (y + 22) + '" stroke="#a8781f" stroke-width="3"/></g>';
    s += ses(v, h, F.kesik(1));
    if (kozel) s += '<text class="szz-fbe" x="' + ((px(x.alap) + px(v)) / 2).toFixed(1) + '" y="' + (y - 20 - h / 2 - 6).toFixed(1) + '" text-anchor="middle" font-size="19" fill="#c0567f"' + SZZ_FR + F.kesik(1) + '>' + szzSzamKiir(Math.abs(v - x.alap)) + '</text>';
  });
  /* a zászló a számnál (két rovátka között is állhat: épp ez a lényeg) */
  var zx = px(x.alap);
  s += '<path d="M' + zx.toFixed(1) + ' ' + (y - 2) + 'V' + (y - 44) + '" stroke="#5a3a1a" stroke-width="3"/><path d="M' + zx.toFixed(1) + ' ' + (y - 44) + 'L' + (zx + 22).toFixed(1) + ' ' + (y - 36) + 'L' + zx.toFixed(1) + ' ' + (y - 28) + 'Z" fill="#ffe9a8" stroke="#a8781f" stroke-width="2"/>';
  /* a tábla: a lépés mondata */
  var A = szzSzamKiir(x.alap), H = SZZ_HELYI[x.k], t0, t1;
  if (kozel) { t0 = "Itt a " + A + ", a két|" + H + " szomszéd között."; t1 = x.alap - x.kis === x.nagy - x.alap ? "Pont középen van:|ilyenkor a nagyobbikra|kerekítünk." : "Melyikhez kell|kevesebbet lépni?"; }
  else {
    t0 = "Itt a " + A + "|a számegyenesen." + (r != null && r !== x.alap ? "|A piros: a te számod." : "");
    t1 = x.kerekSzam ? "A " + A + " kerek " + H + ".|A szomszédai: egy lépés|balra, egy jobbra." : x.k === 0 ? "Egyes szomszéd:|egy lépés balra,|egy lépés jobbra." : szzNagy(H) + " szomszéd: a két|legközelebbi kerek " + H + ".";
  }
  var sorok = (F.k ? t1 : t0).split("|"), w = 268, th = 14 + sorok.length * 21;
  s += '<g class="szz-fbe" pointer-events="none"' + F.kesik(F.k) + '><rect x="8" y="214" width="' + w + '" height="' + th + '" rx="14" fill="#fffdf4" stroke="#a8781f" stroke-width="2.5"/>';
  sorok.forEach(function (q, i) { s += '<text x="' + (8 + w / 2) + '" y="' + (236 + i * 21) + '" text-anchor="middle" font-size="16" fill="#3b2f4a"' + SZZ_FR + '>' + kiiras(q) + '</text>'; });
  return s + '</g></g>';
}
/* ⚖️ a relációs zár: ugyanaz a kengyel, test és kar; benne három sor: bal cetli · jel-tárcsa · jobb cetli */
function szzRelSvg(x) {
  var G = { bx: 96, bw: 608, by: 124, bh: 300 }, s = '<g class="szz-zar' + (x.akad ? ' szz-razkod' : '') + '">' + szzTestSvg(G, x.nyitva);
  x.sorok.forEach(function (r, k) {
    var cy = G.by + 58 + k * 92, piros = x.rosszSor[k];
    var cetli = function (cx, t) {
      var fs = t.length > 12 ? 22 : 28;
      return '<path d="' + phLap(cx - 118, cy - 32, cx + 118, cy + 32, 10) + '" fill="' + (piros ? "#fde2e2" : "#fffdf4") + '" stroke="' + (piros ? "#c0567f" : "#c9ad85") + '" stroke-width="2.5"/>' +
        '<text x="' + cx + '" y="' + (cy + fs * .36).toFixed(1) + '" text-anchor="middle" font-size="' + fs + '" fill="#3b2f4a"' + SZZ_FR + '>' + kiiras(t) + '</text>';
    };
    s += cetli(236, r.bal) + cetli(564, r.jobb);
    s += '<g class="szz-jtar"><rect x="366" y="' + (cy - 40) + '" width="68" height="80" rx="12" fill="#3b2f4a" stroke="#6b4416" stroke-width="4"/>' +
      '<rect x="372" y="' + (cy - 34) + '" width="56" height="68" rx="8" fill="url(#szz-gTar)"/>' +
      '<path d="M392 ' + (cy - 24) + 'L400 ' + (cy - 32) + 'L408 ' + (cy - 24) + 'Z M392 ' + (cy + 24) + 'L400 ' + (cy + 32) + 'L408 ' + (cy + 24) + 'Z" fill="#ffe9a8" opacity=".75"/>' +
      '<text x="400" y="' + (cy + 15) + '" text-anchor="middle" font-size="44" fill="#ffe9a8"' + SZZ_FR + '>' + SZZ_RELJEL[x.jelek[k]] + '</text>' +
      '<rect class="szz-jfel" data-r="' + k + '" data-d="1" x="366" y="' + (cy - 40) + '" width="68" height="40" fill="#fff" fill-opacity=".001"/>' +
      '<rect class="szz-jle" data-r="' + k + '" data-d="-1" x="366" y="' + cy + '" width="68" height="40" fill="#fff" fill-opacity=".001"/></g>';
  });
  return s + szzKarSvg(G, x) + '</g>';
}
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
function szzHatter(x) {
  var s = '<rect width="' + SZZ_W + '" height="' + SZZ_H + '" fill="#f7ecd6"/>';
  s += '<rect y="372" width="' + SZZ_W + '" height="98" fill="#d9b98a"/><path d="M0 372H800" stroke="#b08a5a" stroke-width="3"/>';
  for (var i = 0; i < 6; i++) s += '<path d="M' + (i * 150 - 20) + ' 372L' + (i * 150 - 60) + ' 470" stroke="#c4a073" stroke-width="2"/>';
  if (!x || x.forma !== "szamegyenes" && !x.film) s += '<path d="M24 40Q60 26 96 40" stroke="#c9a875" stroke-width="3" fill="none"/>';   /* a számegyenesnél ott a léc */   /* a bódé ponyvája a kép tetején */
  return s;
}
/* a nagy zár: kengyel, test, tárcsák, valódi értékek, kar */
function szzZarSvg(JL, x) {
  var G = szzZarGeom(x.n), F = pcF, s = '<g class="szz-zar' + (x.akad ? ' szz-razkod' : '') + '">' + szzTestSvg(G, x.nyitva);
  /* tárcsák */
  for (var i = 0; i < x.n; i++) {
    var h = x.n - 1 - i, rx = G.x0 + i * (G.rw + SZZ_RK), d = szzJegy(x.v, h), jel = x.jelol && x.jelol[h];
    s += '<text x="' + F(rx + G.rw / 2) + '" y="' + (G.ry - 12) + '" text-anchor="middle" font-size="24" fill="#6b4416"' + SZZ_FR + '>' + SZZ_JEL[h] + '</text>';
    s += '<g class="szz-tar" data-h="' + h + '" style="cursor:pointer">';
    s += '<rect x="' + F(rx) + '" y="' + G.ry + '" width="' + G.rw + '" height="' + G.rh + '" rx="14" fill="#3b2f4a" stroke="' + (jel ? "#e0417a" : "#6b4416") + '" stroke-width="' + (jel ? 6 : 4) + '"/>';
    s += '<rect x="' + F(rx + 6) + '" y="' + (G.ry + 6) + '" width="' + (G.rw - 12) + '" height="' + (G.rh - 12) + '" rx="10" fill="url(#szz-gTar)"/>';
    if (!x.zarol) {   /* 📏 számegyenes b): a zár a számot mutatja, nem tekerhető — nincs nyíl */
      s += '<path d="M' + F(rx + G.rw / 2 - 13) + ' ' + (G.ry + 28) + 'L' + F(rx + G.rw / 2) + ' ' + (G.ry + 14) + 'L' + F(rx + G.rw / 2 + 13) + ' ' + (G.ry + 28) + 'Z" fill="#ffe9a8" opacity=".75"/>';
      s += '<path d="M' + F(rx + G.rw / 2 - 13) + ' ' + (G.ry + G.rh - 28) + 'L' + F(rx + G.rw / 2) + ' ' + (G.ry + G.rh - 14) + 'L' + F(rx + G.rw / 2 + 13) + ' ' + (G.ry + G.rh - 28) + 'Z" fill="#ffe9a8" opacity=".75"/>';
    }
    s += '<text class="szz-jegy' + (x.gorget && x.gorget[h] ? " szz-g" + x.gorget[h] : "") + '" x="' + F(rx + G.rw / 2) + '" y="' + (G.ry + G.rh / 2 + 25) + '" text-anchor="middle" font-size="' + (G.rw > 90 ? 72 : 58) + '" fill="#ffe9a8"' + SZZ_FR + '>' + d + '</text>';
    s += '<rect class="szz-fel" data-h="' + h + '" data-d="1" x="' + F(rx) + '" y="' + G.ry + '" width="' + G.rw + '" height="' + (G.rh / 2) + '" fill="#fff" fill-opacity=".001"/>';
    s += '<rect class="szz-le" data-h="' + h + '" data-d="-1" x="' + F(rx) + '" y="' + (G.ry + G.rh / 2) + '" width="' + G.rw + '" height="' + (G.rh / 2) + '" fill="#fff" fill-opacity=".001"/>';
    s += '</g>';
    s += '<text x="' + F(rx + G.rw / 2) + '" y="' + (G.ry + G.rh + 34) + '" text-anchor="middle" font-size="' + (G.rw > 90 ? 22 : 17) + '" fill="#6b4416"' + SZZ_FR + '>' + szzSzamKiir(d * Math.pow(10, h)) + '</text>';
    if (i < x.n - 1) s += '<text x="' + F(rx + G.rw + SZZ_RK / 2) + '" y="' + (G.ry + G.rh + 34) + '" text-anchor="middle" font-size="18" fill="#a07a3a"' + SZZ_FR + '>+</text>';
  }
  /* 🃏 számkártya: jó válasznál a kártyák a tárcsák fölé szállnak, a helyükre (látszik, hova került a 0) */
  if (x.forma === "kartya" && x.nyitva) for (var q = 0; q < x.n; q++) {
    var qx = G.x0 + q * (G.rw + SZZ_RK) + G.rw / 2;
    s += '<g class="szz-kbe" style="animation-delay:' + q * .08 + 's"><g transform="translate(' + F(qx) + ' ' + (G.ry - 22) + ')">' + szzKartya(szzJegy(x.cel, x.n - 1 - q), .7) + '</g></g>';
  }
  /* kulcslyuk */
  s += '<g transform="translate(400 ' + (G.by + G.bh - 30) + ')"><circle cy="-6" r="8" fill="#6b4416"/><path d="M-4 -4L-7 12H7L4 -4Z" fill="#6b4416"/></g>';
  return s + szzKarSvg(G, x) + '</g>';
}
/* a zár kengyele és teste (a számzár és a relációs zár közös része) */
function szzTestSvg(G, nyit) {
  var F = pcF, s = '', cx = 400, kt = nyit ? -26 : 0;
  /* kengyel */
  s += '<path d="M' + F(cx - 70) + ' ' + F(G.by + 6 + kt) + 'V' + F(66 + kt) + 'Q' + F(cx - 70) + ' ' + F(14 + kt) + ' ' + cx + ' ' + F(14 + kt) + 'Q' + F(cx + 70) + ' ' + F(14 + kt) + ' ' + F(cx + 70) + ' ' + F(66 + kt) + 'V' + F(G.by + (nyit ? -10 : 6)) + '" fill="none" stroke="#9aa3ad" stroke-width="26" stroke-linecap="round"/>';
  s += '<path d="M' + F(cx - 70) + ' ' + F(G.by + 6 + kt) + 'V' + F(66 + kt) + 'Q' + F(cx - 70) + ' ' + F(14 + kt) + ' ' + cx + ' ' + F(14 + kt) + 'Q' + F(cx + 70) + ' ' + F(14 + kt) + ' ' + F(cx + 70) + ' ' + F(66 + kt) + 'V' + F(G.by + (nyit ? -10 : 6)) + '" fill="none" stroke="#d6dce2" stroke-width="10" stroke-linecap="round"/>';
  /* test */
  s += '<rect x="' + F(G.bx) + '" y="' + G.by + '" width="' + F(G.bw) + '" height="' + G.bh + '" rx="34" fill="#e9c46a" stroke="#8a5a1e" stroke-width="5"/>';
  s += '<rect x="' + F(G.bx + 12) + '" y="' + (G.by + 12) + '" width="' + F(G.bw - 24) + '" height="' + (G.bh - 24) + '" rx="26" fill="none" stroke="#f6dc94" stroke-width="3"/>';
  for (var c = 0; c < 4; c++) s += '<circle cx="' + F(c % 2 ? G.bx + G.bw - 22 : G.bx + 22) + '" cy="' + (c < 2 ? G.by + 22 : G.by + G.bh - 22) + '" r="5" fill="#b8862e"/>';
  return s;
}
/* a kar (a zár jobb oldalán) */
function szzKarSvg(G, x) {
  var F = pcF, s = '', kx = G.bx + G.bw + 6, kl = x.huz ? 34 : 0;
  s += '<g class="szz-kar" style="cursor:pointer"><rect x="' + F(kx - 4) + '" y="' + (G.by + 40) + '" width="76" height="210" fill="#fff" fill-opacity=".001"/>';
  s += '<rect x="' + F(kx) + '" y="' + (G.by + 120) + '" width="20" height="60" rx="8" fill="#b8862e" stroke="#6b4416" stroke-width="3"/>';
  s += '<path d="M' + F(kx + 14) + ' ' + (G.by + 150) + 'L' + F(kx + 48) + ' ' + (G.by + 96 + kl * 2.2) + '" stroke="#6b4416" stroke-width="12" stroke-linecap="round"/>';
  s += '<circle class="' + (szzKarHiv(x) ? "szz-hiv" : "") + '" cx="' + F(kx + 50) + '" cy="' + (G.by + 90 + kl * 2.3) + '" r="20" fill="#e0417a" stroke="#8a1f45" stroke-width="3"/>';
  s += '<circle cx="' + F(kx + 44) + '" cy="' + (G.by + 84 + kl * 2.3) + '" r="6" fill="#fff" opacity=".6"/></g>';
  return s;
}
function szzKarHiv(x) {
  if (x.forma === "relacio") return x.jelek.every(function (j) { return j; });
  if (x.zarol) return x.zaszlo !== x.zaszlo0;
  return x.v !== x.start || x.forma === "talany" && x.v;
}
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
  if (x.forma === "szamegyenes") return szzLecSvg(x);
  if (x.forma === "kartya") {   /* 🃏 fa kártyák bal felül (jó válasznál a tárcsák fölé szállnak: szzZarSvg) */
    if (x.nyitva) return s;
    x.kartyak.forEach(function (d, j) { s += '<g transform="translate(' + (52 + j * 74) + ' 62)">' + szzKartya(d, 1) + '</g>'; });
    return s;
  }
  if (x.forma === "szomszed" || x.forma === "kerekit" || x.forma === "visszakerek") {
    var vk = x.forma === "visszakerek", koz = vk ? "…" : x.kerek ? "·" : "&lt;";
    var dob = function (cx, ertek, aktiv, k) {
      var koppint = x.fazis === "valaszt";
      return '<g class="' + (koppint ? "szz-valaszt" : "") + '" data-k="' + k + '" style="' + (koppint ? "cursor:pointer" : "") + '"><path class="' + (aktiv || koppint ? "szz-hiv" : "") + '" d="' + phLap(cx - 50, 10, cx + 50, 62, 10) + '" fill="' + (ertek != null ? "#fffdf4" : "#fff6e0") + '" stroke="' + (aktiv ? "#e0417a" : koppint ? "#4f7fa8" : "#c9ad85") + '" stroke-width="' + (aktiv || koppint ? 3.5 : 2.5) + '" stroke-dasharray="' + (ertek != null ? "none" : "7 5") + '"/>' +
        '<text x="' + cx + '" y="45" text-anchor="middle" font-size="24" fill="#3b2f4a"' + SZZ_FR + '>' + (ertek != null ? szzSzamKiir(ertek) : "?") + '</text></g>';
    };
    /* bal felül, a kengyel (x 330–470) mellett: [kis] < szám < [nagy] */
    s += dob(58, x.talalt.kis, x.fazis === "kis", "kis");
    s += '<text x="114" y="45" text-anchor="middle" font-size="24" fill="#6b4416"' + SZZ_FR + '>' + koz + '</text>';
    s += '<g transform="translate(170 0)"><path d="' + phLap(-44, 6, 44, 66, 10) + '" fill="#ffe9a8" stroke="#a8781f" stroke-width="3"/><text x="0" y="47" text-anchor="middle" font-size="27" fill="#3b2f4a"' + SZZ_FR + '>' + szzSzamKiir(x.alap) + '</text></g>';
    s += '<text x="226" y="45" text-anchor="middle" font-size="24" fill="#6b4416"' + SZZ_FR + '>' + koz + '</text>';
    s += dob(282, x.talalt.nagy, x.fazis === "nagy", "nagy");
    if (vk) s += '<text x="170" y="92" text-anchor="middle" font-size="17" fill="#6b4416"' + SZZ_FR + '>' + SZZ_RA[x.k] + ' kerekítve ennyi</text>';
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
/* 🕹️ kinézet-kör (12-04, 1. pont, mind A): a „Kész” lakat-gomb helyett itt is KAR — mint a zár oldalán. A class marad (szz-kesz):
   a terzar.js és a gépi próba így változatlanul megy. Húzáskor mindig látványosan lemegy (szzKarLe) és klakkan. */
var SZZ_KAR_T = 0;
function szzKeszGomb(kesz) {
  var le = Date.now() - SZZ_KAR_T < 600;
  return '<g class="szz-kesz' + (le ? " szz-kar-le" : "") + '" style="cursor:pointer" transform="translate(716 100) scale(1.3)"><rect x="-44" y="-56" width="90" height="110" fill="#fff" fill-opacity=".001"/>' +
    '<rect x="-16" y="16" width="32" height="34" rx="9" fill="#b8862e" stroke="#6b4416" stroke-width="3"/>' +
    '<g class="szz-kar-kar"><path d="M0 32L28 -24" stroke="#6b4416" stroke-width="11" stroke-linecap="round"/>' +
    '<g class="' + (kesz ? "szz-hiv" : "") + '" opacity="' + (kesz ? 1 : .55) + '"><circle cx="30" cy="-30" r="18" fill="#e0417a" stroke="#8a1f45" stroke-width="3"/><circle cx="25" cy="-35" r="5.5" fill="#fff" opacity=".6"/></g></g></g>';
}
function szzKarLe(el) {   /* a kis kar lemegy (a DOM-on rögtön, és az újrarajzolt képen is) */
  SZZ_KAR_T = Date.now(); szzKlikk();
  if (el) { el.classList.remove("szz-kar-le"); void el.getBoundingClientRect(); el.classList.add("szz-kar-le"); }
}

JELENETEK.szamzar = {
  kep: function () { return { vb: "0 0 " + SZZ_W + " " + SZZ_H, tabla: null, uni: [740, 466, .24, -1] }; },
  indit: function (JL) { var x = szzX(JL); if (x.forma !== "sorba" && x.forma !== "valogat") x.v = x.v == null ? x.start || 0 : x.v; return false; },
  rajz: function (JL) {
    var x = szzX(JL), s = '<defs><linearGradient id="szz-gTar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f1830"/><stop offset=".25" stop-color="#4a3c5e"/><stop offset=".75" stop-color="#4a3c5e"/><stop offset="1" stop-color="#1f1830"/></linearGradient></defs>' + szzHatter(x);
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
    if (x.forma === "relacio") return s + szzRelSvg(x);
    var film = x.film && (x.forma === "szomszed" || x.forma === "kerekit");   /* 📏 számszomszéd-film: a léc bal felül, a cetli alá kerül kisebben */
    if (film) s += szzFilmSvg(x);
    s += '<g class="szz-cetli-hely"' + (film ? ' transform="translate(4 116) scale(.8)"' : '') + '>' + szzCetliSvg(JL, x) + '</g><g class="szz-zar-hely"' + (x.forma === "szamegyenes" || film ? ' transform="translate(80 0)"' : '') + '>' + szzZarSvg(JL, x) + '</g>';
    if (film && x.film.pop) s += '<g class="szz-pop-hely">' + szzPopSvg(x) + '</g>';   /* 🦄 a felugró kép, minden fölött (csak az unikornis van fölötte) */   /* 📏 a léc helyéért a zár jobbra lép */
    return s;
  },
  utan: function (JL) { szzEsemenyek(JL); var x = szzX(JL); if (x && x.film && x.film.pop) szzPopFrissit(x); },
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
    if (x.film && x.film.pop && t.closest(".szz-pop")) { x.film.pop.gyors = true; return; }   /* 🦄 koppintás a képre: háromszoros tempó */
    if (x.film && !x.film.pop && t.closest(".szz-film")) { szzPopIndit(x); jlRajz(); return; }   /* 📏 a kis lécre koppintva újra előugrik */
    if ((e = t.closest(".szz-kar"))) { szzHuz(JL, x); return; }
    if (x.forma === "relacio" && (e = t.closest(".szz-jfel, .szz-jle"))) {   /* ⚖️ jel-tárcsa: üres → < → = → > */
      if (x.nyitva) return;
      var r = +e.getAttribute("data-r"); x.jelek[r] = (x.jelek[r] + +e.getAttribute("data-d") + 4) % 4; x.rosszSor[r] = false; x.akad = false; szzKlikk(); jlRajz(); return;
    }
    if (x.zarol && (e = t.closest(".szz-rov"))) { x.zaszlo = +e.getAttribute("data-r"); x.akad = false; szzKlikk(); jlRajz(); return; }   /* 📏 a zászló a rovátkára ugrik */
    if (x.forma === "valogat" && (e = t.closest(".szz-kis"))) { var l = x.lakatok[+e.getAttribute("data-l")]; l.nyit = !l.nyit; l.rossz = false; szzKlikk(); jlRajz(); return; }
    if ((e = t.closest(".szz-kesz"))) { szzKarLe(e); szzKeszEll(JL, x); return; }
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
    if (x.forma === "relacio") {
      x.sorok.forEach(function (r, k) { for (var q = 0; q < (r.jo - x.jelek[k] + 4) % 4; q++) sel.push('#jl-svg .szz-jfel[data-r="' + k + '"]'); });
      return { katt: sel.concat(['#jl-svg .szz-kar']) };
    }
    if (x.zarol) return { katt: ['#jl-svg .szz-rov[data-r="' + x.jo + '"]', '#jl-svg .szz-kar'] };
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
  if (x.nyitva || x.fazis === "valaszt" || x.zarol) return;
  x.v += (ujJ - regiJ) * p; x.katt++; x.akad = false; x.jelol = null;
  x.gorget = {}; x.gorget[h] = d > 0 ? "fel" : "le";
  szzKlikk();
  var g = JL.svg.querySelector(".szz-zar-hely"); if (g) g.innerHTML = szzZarSvg(JL, x);
  x.gorget = null;
}
function szzRazkod() { var z = JL && JL.svg.querySelector(".szz-zar"); if (!z) return; z.classList.remove("szz-razkod"); void z.getBoundingClientRect(); z.classList.add("szz-razkod"); }

/* ═════════════════ A KAR: próbálja kinyitni ═════════════════ */
function szzHuz(JL, x) {
  if (x.nyitva) return;
  x.huz = true; szzKlikk(); jlRajz(); setTimeout(function () { if (JL && JL.f && JL.f.szz === x) { x.huz = false; if (!x.nyitva) jlRajz(); } }, 520);
  if (x.fazis === "valaszt") { szzAkad(); jlSzol("Koppints arra a számra, amelyikhez közelebb van!", true); return; }   /* 🕹️ nem hiba: csak megmutatja, mit vár */
  if (x.forma === "talany") {
    x.zold = x.cetlik.map(function (c) { return c.h < 0 ? String(x.v).split("").reduce(function (a, b) { return a + +b; }, 0) === c.ossz && x.v >= Math.pow(10, x.n - 1) : szzJegy(x.v, c.h) === c.d; });
    if (x.v === x.cel) { szzNyit(JL, x, szzSzamKiir(x.v)); return; }
    szzRossz(JL, x, String(x.v), JL.seg >= 1 ? "Nézd meg a piros cetliket: ott nem stimmel!" : "Még nem nyílik. A piros cetlik még nem igazak.");
    return;
  }
  if (x.forma === "relacio") {   /* ⚖️ mindhárom sor egyszerre; a rossz sorok cetlije piros (mint a talánynál) */
    if (x.jelek.some(function (j) { return !j; })) { szzAkad(); szzRazkod(); jlSzol("Minden sorba tekerj egy jelet!", true); return; }
    x.rosszSor = x.sorok.map(function (r, k) { return x.jelek[k] !== r.jo; });
    if (!x.rosszSor.some(Boolean)) { szzNyit(JL, x, x.sorok.map(function (r) { return r.bal + " " + SZZ_RELSZO[r.jo] + " " + r.jobb; }).join("   ")); return; }
    szzRossz(JL, x, x.jelek.map(function (j) { return SZZ_RELSZO[j]; }).join(""), JL.seg >= 1 ? "A piros sorban írd át fejben mindkét oldalt számmá, és úgy hasonlítsd össze!" : "Még nem nyílik. A piros sorban nem jó a jel.");
    return;
  }
  if (x.forma === "szamegyenes") {   /* 📏 a) a zár a zászló száma · b) a zászló a zár számánál */
    if (x.zarol ? x.zaszlo === x.jo : x.v === x.cel) { szzNyit(JL, x, szzSzamKiir(x.cel)); return; }
    var L = x.lec, koz = L.A + 5 * L.lep;
    if (JL.seg >= 1) x.kozep = true;   /* 2. hiba: a léc közepén felvillan a középső szám */
    szzRossz(JL, x, x.zarol ? "r" + x.zaszlo : String(x.v), JL.seg >= 1 ? "Nézd: középen " + nevelo(koz) + " " + szzSzamKiir(koz) + " áll. Egy lépés " + szzSzamKiir(L.lep) + "." :
      x.zarol ? "Még nem nyílik. Számold a rovátkákat a léc elejétől!" : "Még nem nyílik. Hány rovátkát lépett a zászló, és mennyit ér egy lépés?");
    return;
  }
  if (x.forma === "kartya" && x.v !== x.cel) {   /* 🃏 csak ezek a kártyák, mindegyik egyszer */
    var tele = ("0000000" + x.v).slice(-x.n), kj = x.kartyak.slice().sort().join(), mj = tele.split("").sort().join(), nagy = /legnagyobb/.test(x.fajta);
    var paritas = /páros/.test(x.fajta) && x.v % 2 ? "Ez páratlan szám! A végére páros jegy kell." : /páratlan/.test(x.fajta) && x.v % 2 === 0 ? "Ez páros szám! A végére páratlan jegy kell." : "";
    szzRossz(JL, x, String(x.v), mj !== kj ? "Csak ezeket a kártyákat használhatod, mindet egyszer." : tele.charAt(0) === "0" ? "A 0 nem állhat elöl: akkor nem lenne " + szo(x.n) + "jegyű!" :
      paritas || (JL.seg >= 1 ? (nagy ? "A nagyobb jegyek kerüljenek előre!" : "A kisebb jegyek kerüljenek előre, de a 0 nem állhat elöl!") : "Még nem nyílik. Van " + (nagy ? "nagyobb" : "kisebb") + " is!"));
    return;
  }
  if (x.forma === "visszakerek") {   /* 🔙 két határ: a legkisebb és a legnagyobb, ami a gondolt kerek számra kerekít */
    var vc = x.fazis === "kis" ? x.kis : x.nagy, pk = Math.pow(10, x.k);
    if (x.v === vc) {
      x.talalt[x.fazis] = vc; szzKlakk(); hangCsilla();
      if (x.fazis === "kis") {
        x.fazis = "nagy"; x.cel = x.nagy;
        szzFelirat("És mi lehet a legnagyobb? Tekerd be!"); jlRajz(); mondd("Igaz! És a legnagyobb?");
        return;
      }
      szzNyit(JL, x, szzSzamKiir(x.kis) + " … " + szzSzamKiir(x.nagy) + " ≈ " + szzSzamKiir(x.alap)); return;
    }
    var kv = Math.floor((x.v + pk / 2) / pk) * pk;
    szzRossz(JL, x, String(x.v), JL.seg >= 1 ? (x.fazis === "kis" ? "Ha pont középen van, felfelé kerekítünk." : "Merre kerekítjük ezt: " + szzSzamKiir(x.alap + pk / 2) + "?") :
      kv !== x.alap ? "A " + szzSzamKiir(x.v) + " " + SZZ_RA[x.k] + " kerekítve " + szzSzamKiir(kv) + ", nem " + szzSzamKiir(x.alap) + "." : "Ez is jó lenne, de van " + (x.fazis === "kis" ? "kisebb" : "nagyobb") + " is!");
    return;
  }
  if (x.forma === "szomszed" || x.forma === "kerekit") {
    var cel = x.fazis === "kis" ? x.kis : x.nagy;
    if (x.v === cel) {
      x.talalt[x.fazis] = cel; szzKlakk(); hangCsilla();
      if (x.film) x.film.rossz = null;   /* 📏 a film súgóként kint marad, a régi piros pötty eltűnik */
      if (x.fazis === "kis") {
        x.fazis = "nagy"; x.v = x.alap; x.cel = x.nagy;
        szzFelirat("Most a nagyobbik " + SZZ_HELYI[x.k] + " szomszédot!"); jlRajz(); mondd("Igaz! Most a nagyobbikat!");
        return;
      }
      if (!x.kerek) { szzNyit(JL, x, x.kis + " < " + x.alap + " < " + x.nagy); return; }
      x.fazis = "valaszt"; x.v = x.alap;
      szzFelirat("Melyikhez van közelebb " + nevelo(x.alap) + " " + szzSzamKiir(x.alap) + "? Koppints rá!"); jlRajz(); mondd("Igaz! Melyikhez van közelebb? Koppints rá!");
      return;
    }
    var mit = x.fazis === "kis" ? "kisebbik" : "nagyobbik";
    szzFilmIndit(x, "szomszed");   /* 📏 hiba → számszomszéd-film (a piros pötty: a gyerek száma) */
    szzRossz(JL, x, String(x.v), JL.seg >= 1 && x.kerekSzam ? "A " + szzSzamKiir(x.alap) + " már kerek " + SZZ_HELYI[x.k] + ". A szomszédja a " + (x.fazis === "kis" ? "előző" : "következő") + " kerek " + SZZ_HELYI[x.k] + "." :
      JL.seg >= 1 ? (x.k === 0 ? "Az egyes szomszéd eggyel " + (x.fazis === "kis" ? "kisebb." : "nagyobb.") : "A " + SZZ_HELYI[x.k] + " szomszéd kerek " + SZZ_HELYI[x.k] + ": a " + (x.fazis === "kis" ? "jobb oldali tárcsák nullán állnak." : "jobb oldali tárcsák nullán állnak, és nagyobb a számnál.")) : "Még nem nyílik. Ez a " + mit + " " + SZZ_HELYI[x.k] + " szomszéd?");
    return;
  }
  if (x.v === x.cel) { szzNyit(JL, x, x.forma === "muvelet" ? x.cetli.replace("?", x.cel) : szzSzamKiir(x.cel)); return; }
  if (x.forma === "alak" && JL.seg >= 1) { x.jelol = {}; for (var i = 0; i < x.n; i++) if (szzJegy(x.v, i) !== szzJegy(x.cel, i)) x.jelol[i] = true; }
  szzRossz(JL, x, String(x.v), x.tipp2 && JL.seg >= 1 ? x.tipp2 : x.forma === "muvelet" ? (JL.seg >= 1 ? "Számold a kattanásokat! Ha átlépi a tízest, a tízes tárcsát is tekerd!" : "Még nem nyílik. Számold újra!") :
    JL.seg >= 1 ? "Nézd meg a tárcsák alatt a valódi értékeket! A piros tárcsán nem stimmel." : "Még nem nyílik. Nézd meg újra a cetlit!");
}
function szzValaszt(JL, x, k) {
  var v = k === "kis" ? x.kis : x.nagy;
  if (v === x.helyes) { szzNyit(JL, x, szzSzamKiir(x.alap) + " ≈ " + szzSzamKiir(v)); return; }
  var kozep = x.kis + Math.pow(10, x.k) / 2;
  szzFilmIndit(x, "kozel");   /* 📏 hiba → film: két ív a két távolsággal */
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
  jlSzol(JL.seg >= 2 && x.tipp2 ? x.tipp2 : JL.seg >= 2 ? (/páro|páratl/.test(x.szo) ? "Csak az utolsó számjegyet nézd: 0, 2, 4, 6, 8 a páros!" : "Előbb az első számjegyeket hasonlítsd össze!") : rossz === 1 ? "Majdnem! Egy lakat nem stimmel. Kezdd újra!" : "Még nem jó. Kezdd újra!", true);
}

/* ═════════════════ 📝 A BÓDÉ BELSEJE (2. kör, 2026-12-04) — a pálya a bódéban, ösvény nélkül ═════════════════
   Rajzterv: Matekos\dolgozat-bode-belso-rajzterv.html (mind A) · tervlap 6. pont. A 16a ház-belső motorján (belso.js), `belso: "bode"`:
   állomás = egy lakat (a pulton a körvonala + 4 csillag-hely; a jó zár csillaga a zár felől röppen be), kész → „Tedd fel a rúdra!”
   (egy koppintás) → a lakat felakad a kampó nélküli rúdra, a FÉNYE az értékelés: arany = hibátlan és kevés kattintás, ezüst = legfeljebb
   1 hiba, bronz = megoldva. A cél az elejétől a láda (saját nagy lakatja = az utolsó, vegyes kör); a végén kinyílik, és kiemelkedik a
   vésett lakat → P().lakatok (a Lakat-híd a bódé mellett, dolgozatok.js). A szélkerék az ablakban a zsinórral gyorsul. */
var DZ_FENY = { bronz: "#c98a4a", ezust: "#cfd4de", arany: "#f2c94c", kesz: "#e9c46a", lila: "#cdb6ea" };
/* ⚠️ 12-04 (a producer): a kerülő tekerés NEM hiba → nincs kattintás-számláló; csak a valódi hiba lassítja a szélkereket */
var DZ_ERT = { hiba: 0 }, DZ_ZS = 0;
function dzErtJo() { DZ_ZS++; dzKerek(); }
function dzErtHiba() { DZ_ERT.hiba++; DZ_ZS = 0; dzKerek(); }
function dzKerek() {   /* zsinór: a szélkerék gyorsul (4 mp → 0,6 mp / fordulat); hibánál lelassul */
  var k = document.getElementById("bode-kerek"); if (k) k.style.animationDuration = Math.max(.6, 4 - DZ_ZS * .6).toFixed(2) + "s";
}
/* 🎨 kinézet-kör: a lakat a DOLGOZAT SZÍNÉBEN (receptben: szin), nem bronz/ezüst/arany; az értékelés a csillag-helyeken marad */
function dzSzinMost() { var dz = J && J.palya && J.palya.dolgozat; return dz ? dzSzin(dz) : DZ_FENY.kesz; }
function dzGyerekSzin() {   /* a gyerek színe: a profil nevéből, mindig ugyanaz */
  var n = String(mentes.leny || ""), h = 0; for (var i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) % 997;
  return ["#c9a8e6", "#7cc4e8", "#f59bb0", "#9ad08a", "#f0a86a", "#8fd4c8"][h % 6];
}
/* egy lakat (a középpontja körül, a test közepe 0,0): m = korv | kesz | lila | bronz | ezust | arany; nyit: felpattant kengyel */
function dzLakat(m, sk, nyit, szin) {
  var t = 'transform="scale(' + (sk || 1) + ')"', kg = nyit ? 'translate(14 -16)' : '';
  if (m === "korv") return '<g ' + t + '><path d="M-22 -10 V-30 A22 22 0 0 1 22 -30 V-10" fill="none" stroke="#7a6a8a" stroke-width="7" stroke-dasharray="9 7"/>' +
    '<rect x="-34" y="-12" width="68" height="56" rx="10" fill="#fff6ea" fill-opacity=".4" stroke="#7a6a8a" stroke-width="3.5" stroke-dasharray="9 7"/></g>';
  var c = szin || (m === "szin" ? dzSzinMost() : DZ_FENY[m]) || DZ_FENY.kesz;
  return '<g ' + t + '>' +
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
  allomasra: function (ti) { DZ_ERT = { hiba: 0 }; if (!ti) { DZ_ZS = 0; dzKerek(); } },
  keszMod: function () { return "szin"; },
  targyak: DZ_RUD.map(function (x, i) {
    return { nev: "lakat " + (i + 1), x: x, y: 150, rx: 36, ry: 46, mx: 530, my: 240, all: [250, 398], felirat: "Tedd fel a rúdra!",
      rajz: function (m) { return dzLakat(m, .9); } };
  }).concat([{ nev: "a láda lakatja", x: 880, y: 336, rx: 40, ry: 48, all: [1080, 402], fekhely: true, felirat: "Nyisd ki a ládát!",
    rajz: function (m) { return dzLakat(m, .95, m !== "korv"); } }]),
  ablakok: [[1068, 186, 56, "#a8764f"]],
  vege: dzBodeVege
};
/* a láda kinyílik: a fedél felpattan, fény ömlik ki, kiemelkedik a vésett lakat (a dolgozat színe, dátum) → P().lakatok
   kinézet-kör: minden kinyitás +1 fényfok (max. 5, soha nem fakul) és +1 kör (a 9 zászló, a kilences díj) — dolgozatok.js dzLakatKor */
function dzBodeVege() {
  var dz = (J && J.palya && J.palya.dolgozat) || null, d = new Date(), datum = (d.getMonth() + 1) + "." + (d.getDate() < 10 ? "0" : "") + d.getDate() + ".";
  if (dz) {
    dzLakatKor(dz, datum);
    if (dz.felek && J.dzFel != null) (P().dzFel || (P().dzFel = {}))[dz.id] = (J.dzFel + 1) % dz.felek.length;   /* a következő leülés a másik fél */
    ment();
  }
  var l = document.getElementById("bode-lada"); if (l) l.innerHTML = dzLada(true);
  var sz = document.getElementById("bode-szellem"); if (sz) sz.remove();
  var k5 = document.querySelector('#bl-kesz [data-targy="4"]'); if (k5) k5.setAttribute("opacity", "0");   /* a felpattant lakat helyén a fény */
  var rep = document.getElementById("bl-repul"); if (!rep) return;
  rep.insertAdjacentHTML("beforeend", '<g class="bode-emel" style="transform:translate(880px,170px) scale(1.15)">' + dzLakat("szin", 1) +
    '<text y="36" text-anchor="middle" font-size="12" fill="' + BL_K + '" font-family="Fredoka,sans-serif">' + datum + '</text></g>');
  hangCsilla(); szzKlakk();
}
