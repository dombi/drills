/* ============ 6j5d1) 🎯 DUPLA KISZÁLLÓ — a feladat maga: lépcsők, minták, elbírálás, segítség, bemutató (csak számol és mond; 1. kód-kör, 2026-12-29 · 2. és 3. kód-kör, 2027-01-01) ============
   Terv: terv/dupla-kiszallo-tervlap.html (✅ mind). A kép: dobas.js, a hang: dobo-hang.js, a mini liget: celbadobo.js.
   ⭐ PÁLYACÉL (a producer, 2027-01-01): a FEJSZÁMOLÁS legyen természetes, mint egy igazi játékosnál, és a 0-ig többféleképpen lehet eljutni. Ezért a lehető legkevesebb szám van kiírva,
   ami nem a dobást mutatja: a krétatáblán az áll, honnan indul a kör, a dobásnak csak a neve látszik („tripla 19”). Művelet, részeredmény, „= ?” játék közben nincs; kivétel a bemutató és a „Segíts!”.
   Egy dobás = [gyűrű, szám]: "S" szimpla · "D" dupla · "T" tripla; 25: S = külső közép, D = bull (50).
   LÉPCSŐK: egy nyíl, mindig dupla: 1. 2–20 · 2. huszas + páros · 3. harmincas + bull · 4–5. a sárkány dobása után a maradékot is ő számolja ki.
   KÉT NYÍL: 6. páratlan számok 39-ig · 7. 41–70 · 8. 70 fölött a párosak, itt a szimpla már kevés · 9. páratlanok és 100 fölött, itt tripla kell. Mindegyiken bármelyik gyűrűbe
   dobhat (a producer, 2027-01-01); az utolsó nyíl a dupla. 🐝 A 7-től néha méhecske ül a 20-ason: az a szelet foglalt.
   ELŐRE BEMONDVA (a producer, 2027-01-01: „az a matek, hogy előre meg kell mondani az összes dobást”): 10. két nyíl, a 7. lépcső számaival · 11. három nyíl, 61–110 ·
   12. három nyíl, 111–170 · 13. „Ki lehet szállni három nyíllal?”: bemondja az utat, vagy „Nem lehet”. Semmi nem repül, amíg az utolsó dobás nincs meg. A lépcső-léptetés: visszater.js (három egymás utáni kiszálló a megadott nyilakból). */
var KISZALLO = (function () {
var LEP_KESZ = 13, LEP_NYITVA = 13, SORBAN = 3;   /* ennyi lépcső kész · ennyi nyílik a gyerekeknek (2027-01-01 óta mind; ha új lépcső készül, az a producer élő megnézésére vár) · ennyi egymás utáni kiszálló nyitja a következőt */
function lepMax() { return kastelyProba() ? LEP_KESZ : LEP_NYITVA; }
var GYN = { S: "szimpla", D: "dupla", T: "tripla" }, GYJE = { D: "duplája", T: "triplája" };
function egyik(l) { return l[veletlen(0, l.length - 1)]; }
function sor(a, b, f) { var l = [], i; for (i = a; i <= b; i++) if (!f || f(i)) l.push(i); return l; }
function szorzo(gy) { return gy === "D" ? 2 : gy === "T" ? 3 : 1; }
function ertek(d) { return d[1] * szorzo(d[0]); }
function van(gy, n) { return n === 25 ? gy !== "T" : n >= 1 && n <= 20; }
function kisz(r) { return r === 50 || (r >= 2 && r <= 40 && r % 2 === 0); }
var KISZ = sor(2, 50, kisz);
var NEMLEHET = [159, 162, 163, 165, 166, 168, 169];   /* 170-ig csak ezekről nem lehet kiszállni három nyíllal */
var LEP = [null, { sz: sor(2, 20, kisz) }, { sz: [22, 24, 26, 28, 40] }, { sz: [30, 32, 34, 36, 38, 50] }, { sz: KISZ, ir: true }, { sz: KISZ, ir: true },   /* ir: a maradékot a gyerek számolja ki */
  /* ny: ennyi nyila van · gy: ezekkel a gyűrűkkel biztosan megoldható, és a segítség is ezeket ajánlja (dobni mindháromba lehet) · meh: ide jöhet a méhecske */
  { ny: 2, gy: ["S"], sz: sor(3, 39, function (x) { return x % 2; }) }, { ny: 2, gy: ["S"], meh: true, sz: sor(41, 70, function (x) { return x !== 50; }) },
  { ny: 2, gy: ["S", "D"], meh: true, sz: sor(72, 90, function (x) { return x % 2 === 0; }).concat(100) },
  { ny: 2, gy: ["S", "D", "T"], meh: true, sz: sor(71, 97, function (x) { return x % 2 && x !== 75; }).concat(101, 104, 107, 110) },
  /* elore: előre mondja be az összes dobást · nem: innen három nyíllal sem lehet kiszállni (13. lépcső) */
  { ny: 2, gy: ["S"], meh: true, elore: true, sz: sor(41, 70, function (x) { return x !== 50; }) },
  { ny: 3, gy: ["S", "D", "T"], meh: true, elore: true, sz: sor(61, 110) },
  { ny: 3, gy: ["S", "D", "T"], elore: true, sz: sor(111, 170, function (x) { return NEMLEHET.indexOf(x) < 0; }) },
  { ny: 3, gy: ["S", "D", "T"], elore: true, sz: [157, 158, 160, 161, 164, 167, 170], nem: NEMLEHET }];
function nyilDb(lep) { return LEP[lep].ny || 1; }
function darab(lep) { return 5 - nyilDb(lep); }   /* feladat egy tárgy egy darabjáért */
function nev(d) { return d[0] === "S" ? String(d[1]) : d[0] === "D" && d[1] === 25 ? "bull" : GYN[d[0]] + " " + d[1]; }

/* ── ragok (a teljes tartományra ellenőrizve: 1–170) ── */
function rol(n) {   /* 32-ről, 40-ről, 16-ról, 100-ról */
  var e = n % 10, t = n % 100;
  if (e === 0) return n + (/^(10|40|50|70|90)$/.test(t) ? "-ről" : "-ról");
  return n + (e === 3 || e === 6 || e === 8 ? "-ról" : "-ről");
}
function ra(n) { return rol(n).replace("ról", "ra").replace("ről", "re"); }   /* 8-ra, 7-re */
function targyE(n) { var e = n % 10; return n + "-" + (e ? targy(e) : { 10: "et", 20: "at", 30: "at", 40: "et", 50: "et", 60: "at" }[n]); }   /* 36-ot, 57-et (60-ig) */
function nevelo(n) { return n === 1 || n === 5 || (n >= 50 && n < 60) ? "az" : "a"; }
function nagy(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

/* ── egy feladat: { lep, r: innen kell kiszállni, d: a sárkány beállító dobása, kezd: r + d, ir, meh, nem: nem lehet kiszállni } ── */
function beallito(lep, r) {
  var d, i;
  if (lep === 5) { for (i = 0; i < 200; i++) { d = [egyik(["D", "T"]), veletlen(6, 20)]; if (r + ertek(d) <= 110) return d; } return ["D", 10]; }
  return ["S", lep === 4 ? veletlen(5, 20) : veletlen(1, 20)];
}
/* volt: a játékban már volt számok (nem ismétlődnek, amíg van más) · r: ha megvan, melyik szám legyen · mehLehet: jöhet-e méhecske (true: néha, 1: biztosan) */
function uj(lep, volt, r, mehLehet) {
  var l = LEP[lep].sz, nem = LEP[lep].nem && !r && veletlen(1, 5) < 3, meh = !!(mehLehet && LEP[lep].meh && (mehLehet === 1 || veletlen(1, 5) === 1)), szabad; if (nem) l = LEP[lep].nem; if (meh) l = l.filter(function (x) { return eler(lep, x, nyilDb(lep), true); });
  if (meh && r && l.indexOf(r) < 0) meh = false;
  szabad = l.filter(function (x) { return (volt || []).indexOf(x) < 0; });
  if (!r) r = egyik(szabad.length ? szabad : l.filter(function (x) { return x !== volt[volt.length - 1]; }));
  var d = beallito(lep, r); if (meh) while (d[1] === 20) d = beallito(lep, r);
  return { lep: lep, r: r, d: d, kezd: r + ertek(d), ir: !!LEP[lep].ir, meh: meh, nem: !!nem };
}
/* a végigvezetés után: ugyanolyan feladat más számmal (ugyanaz a lépcső, és ugyanúgy felezhető: a tízes fele kerek-e; két nyílnál: ugyanaz a kiszálló és ugyanaz a gyűrű) */
function testver(m) {
  if (nyilDb(m.lep) > 1) {
    if (LEP[m.lep].nem) return uj(m.lep, [m.r]);
    var k = function (r) { var T = terv(m.lep, r, m.meh); return T && T.d ? T.cel + T.d[0] : ""; };
    var j = LEP[m.lep].sz.filter(function (x) { return x !== m.r && (!m.meh || eler(m.lep, x, nyilDb(m.lep), true)); }), e = j.filter(function (x) { return k(x) === k(m.r); });
    return uj(m.lep, [], egyik(e.length ? e : j), m.meh ? 1 : false);
  }
  var g = function (r) { return r === 50 ? "bull" : r <= 10 ? "kicsi" : Math.floor(r / 10) % 2 ? "tizes" : "huszas"; };
  var l = LEP[m.lep].sz.filter(function (x) { return x !== m.r && g(x) === g(m.r); });
  if (!l.length) l = LEP[m.lep].sz.filter(function (x) { return x !== m.r; });
  return uj(m.lep, [], egyik(l));
}

/* ── két nyíl: honnan lehet kiszállni? meh: a 20-as szelet foglalt ── */
function egyNyil(r, meh) { return kisz(r) && !(meh && r === 40); }
var MIND = ["S", "D", "T"];
function eler(lep, r, k, meh, mind) {   /* ki lehet-e szállni r-ről k nyíllal (1–3), ennek a lépcsőnek a gyűrűivel, vagy (mind) bármelyikkel (a szimpla 25-re nem építünk: azt nem tanítjuk) */
  if (egyNyil(r, meh)) return true; if (k < 2) return false;
  return (mind ? MIND : LEP[lep].gy).some(function (g) { for (var n = 1; n <= 25; n++) if (van(g, n) && !(g === "S" && n === 25) && !(meh && n === 20) && r - ertek([g, n]) > 1 && eler(lep, r - ertek([g, n]), k - 1, meh, mind)) return true; return false; });
}
/* melyik mező ér ennyit az első nyílnak (a külső közepet, a szimpla 25-öt, nem ajánljuk) */
function mezo(v, gy, meh) {
  var jo = function (n) { return n >= 1 && n <= 20 && n % 1 === 0 && !(meh && n === 20); };
  return jo(v) ? ["S", v] : gy.indexOf("D") >= 0 && (jo(v / 2) || v === 50) ? ["D", v / 2] : gy.indexOf("T") >= 0 && jo(v / 3) ? ["T", v / 3] : null;
}
/* a terv az első nyílhoz: { ki: true } innen már egy nyíl elég · { paros, e } páratlan, kicsi szám: páratlant kell dobni (például e-t) · { probak: [40, 38…], cel, d } melyik
   kiszállókat érdemes sorra próbálni, és a beváltnál mit kell előtte dobni. A 9. lépcsőn a 40, 38, 36 közül az egyik mindig beválik (három egymás utáni páros közül az egyik
   különbség osztható hárommal); ami túl nagy, ott a bull jön (50).
   Ha a lépcső saját gyűrűivel nem megy (a gyerek maga dobott ide), akkor bármelyik gyűrűvel */
function terv(lep, r, meh) { return egyNyil(r, meh) ? { ki: true } : tervGy(LEP[lep].gy, r, meh) || tervGy(MIND, r, meh); }
function tervGy(gy, r, meh) {
  var l, hol = [], i, t, d, v;
  if (r % 2 && r < 41) { for (i = 0, l = [20, 10, 30, 16, 12, 8, 4, 2]; i < l.length; i++) { v = r - l[i]; if (v > 0 && v < 20) return { paros: true, e: v }; } }
  l = meh ? [38, 36, 34] : [40, 38, 36]; if (gy.length < 3) l.length = 1;
  for (i = 0; i < l.length; i++) {
    t = l[i]; v = r - t; if (v === 25 || v < 1) continue;   /* a 25 külön eset: van ilyen szimpla, csak nem ezt tanítjuk */
    hol.push(t); d = mezo(v, gy, meh); if (d) return { probak: hol, cel: t, d: d };
    if (v > (gy.length > 2 ? 60 : gy.length > 1 ? 40 : 20)) break;
  }
  d = r > 50 && mezo(r - 50, gy, meh); if (d) return { probak: hol.concat(50), cel: 50, d: d };
  for (t = 38; t > 1; t -= 2) if ((d = r > t && mezo(r - t, gy, meh))) return { probak: [t], cel: t, d: d };
  return null;
}
/* a következő jó dobás (a gépi próbának): az első nyílnál a terv szerinti, a másodiknál a kiszálló */
function kovDobas(lep, r, meh) { var T = nyilDb(lep) > 1 ? terv(lep, r, meh) : { ki: true }; return !T ? ["S", 1] : T.ki ? ["D", r / 2] : T.paros ? ["S", T.e] : T.d; }
/* ── előre bemondva ── el: a bemondott dobások helyei, [gyűrű, szám] vagy null (még üres) */
function elNez(r, el) {   /* hova visz, ami az első üres helyig be van mondva? f: "ki" | "sok" | "marad" · db: ennyi dobásig számolt · marad */
  for (var i = 0, e; i < el.length && el[i]; i++) { e = dob(r, el[i][0], el[i][1]); if (e.f !== "marad") return { f: e.f, db: i + 1, marad: e.marad }; r = e.marad; }
  return { f: "marad", db: i, marad: r };
}
function elTart(m, el) {   /* a bemondott dobásokból annyi, amennyi után még ki lehet szállni a többi nyíllal */
  for (var c = el.indexOf(null) < 0 ? el.length : el.indexOf(null), e; c >= 0; c--) { e = elNez(m.r, el.slice(0, c)); if (e.f === "marad" && c < el.length && eler(m.lep, e.marad, el.length - c, m.meh, true)) return el.slice(0, c); }
  return [];
}
function nagyDob(meh) { return ["T", meh ? 19 : 20]; }   /* ha két nyíl kevés: ezzel mindig elég közel jut (61–170-ig ellenőrizve) */
function elKov(m, el) {   /* a következő jó dobás (a gépi próbának) */
  var t = elTart(m, el), r = elNez(m.r, t).marad, T = egyNyil(r, m.meh) ? { ki: true } : el.length - t.length > 1 && terv(m.lep, r, m.meh); return !T ? nagyDob(m.meh) : T.ki ? ["D", r / 2] : T.paros ? ["S", T.e] : T.d;
}
/* ha két nyíl is kevés: a sárkány dobása, ami után már elég (lehetőleg a lépcső saját számainak egyikére érkezik) */
function segitoDobas(lep, r, meh) {
  var jo = [], sajat; ["S", "D", "T"].forEach(function (g) { for (var n = 1; n <= 20; n++) if (!(meh && n === 20) && r - ertek([g, n]) > 1 && eler(lep, r - ertek([g, n]), 2, meh, true)) jo.push([g, n]); });
  sajat = jo.filter(function (d) { return LEP[lep].sz.indexOf(r - ertek(d)) >= 0; }); return egyik(sajat.length ? sajat : jo);
}

/* ── elbírálás: a gyerek egy mezőre koppintott ── vissza: { f: "nincs" | "ki" | "marad" | "sok", ertek, marad } */
function dob(r, gy, n) {
  if (!van(gy, n)) return { f: "nincs" };
  var v = ertek([gy, n]), m = r - v;
  return { f: m === 0 && gy === "D" ? "ki" : m < 2 ? "sok" : "marad", ertek: v, marad: m };
}
function sokMondat(x) { return (x.marad === 0 ? "Nullára értél, de kiszállni csak duplával lehet." : x.marad < 0 ? "Besokallt! Többet dobtál, mint ami maradt." : "Besokallt! 1 maradna, onnan nem lehet kiszállni.") + " Újra innen indulsz."; }

/* ── segítség: előbb egy kérdés, aztán a közös végigvezetés ── */
function kerdes(r) {
  if (r === 50) return "A tábla közepe, a bull a dupla 25.";
  if (r <= 20) return "Két egyforma szám összege " + r + ". Melyik az?";
  return r + " = 20 + " + (r - 20) + ". Mennyi a fele az egyiknek, és mennyi a másiknak?";
}
function elsoKerdes(m) { return "Előbb számold ki: mennyi maradt?" + (m.d[0] === "S" ? "" : " Mennyit ér a " + nev(m.d) + "?"); }
/* a végigvezetés lépései. Egy lépés: { t: mondat, a: a krétatábla felső sora, c: a négyzet előtti szó, e: a jó szám, h: [1. hiba, 2. hiba mondata], pont: ennyi pont két egyforma sorban (2. hibánál), dob: ez már maga a dobás: nem beír, hanem a táblára koppint (a pontok rögtön látszanak, a 2. hibánál a mező is) } */
/* húszig csak ez az egy lépés van, beírni nem kell semmit; húsz fölött a két felet beírja, aztán dob */
function lepesek(m, r, maradKell) {
  var l = [], v = ertek(m.d), felez = function (x, a) { return { t: "Mennyi " + nevelo(x) + " " + x + " fele?", a: a, c: x + " fele", e: x / 2, h: ["Két egyforma szám összege " + x + ". Melyik az?", "Itt van " + x + " pont két egyforma sorban. Hány van egy sorban?"], pont: x }; };
  if (maradKell) {
    if (m.d[0] !== "S") {
      var k = szorzo(m.d[0]), n = m.d[1], sz = k === 2 ? "kétszer" : "háromszor";
      l.push({ t: "Mennyit ér a " + nev(m.d) + "?", a: m.kezd + " − " + nev(m.d), c: nev(m.d), e: v, h: [nagy(nev(m.d)) + ": " + sz + " számít " + nevelo(n) + " " + n + ".", n > 10 && n < 20 ? "Mennyi " + k + " × 10, és mennyi " + k + " × " + (n - 10) + "?" : new Array(k + 1).join(" + " + n).slice(3) + " mennyi?"] });
    }
    var ti = v - v % 10, eg = v % 10;
    l.push({ t: "Mennyi maradt?", a: m.kezd + " − " + v, c: "maradt", e: r, h: [ti && eg ? "Vedd el előbb " + nevelo(ti) + " " + ti + "-" + { 10: "et", 20: "at", 30: "at", 40: "et", 50: "et", 60: "at" }[ti] + ", aztán " + nevelo(eg) + " " + eg + "-" + targy(eg) + "!" : "Számolj vissza " + rol(m.kezd) + "!", ti && eg ? m.kezd + " − " + ti + " = " + (m.kezd - ti) + ". Mennyi " + (m.kezd - ti) + " − " + eg + "?" : "Mennyit kell " + nevelo(v) + " " + v + " mellé tenni, hogy " + m.kezd + " legyen?"] });
  }
  if (r === 50) { var B = "A bull a dupla 25. Koppints a tábla közepére!"; l.push({ t: "50-ről a bull visz nullára. " + B, a: "50", e: 25, h: [B, B], dob: true }); }
  else if (r <= 10) l.push({ t: "Itt van " + r + " pont két egyforma sorban. Hány van egy sorban? Annak a duplájára dobj!", a: String(r), e: r / 2, h: ["Számold meg az egyik sort! Azt a számot keresd a táblán!", "Egy sorban " + r / 2 + " pont van. Koppints a dupla " + ra(r / 2) + "!"], pont: r, dob: true });
  else {
    var t = r > 20 ? 20 : 10, b = r - t, A = r + " = " + t + " + " + b, F = t / 2 + " + " + b / 2, H = ["Mennyi " + F + "? Azt a számot keresd a táblán!", F + " = " + r / 2 + ". Koppints a dupla " + ra(r / 2) + "!"];
    if (r > 20) { l.push(felez(t, A)); l[l.length - 1].t = A + ". Mennyi a " + t + " fele?"; if (b !== t) l.push(felez(b, A)); }
    l.push({ t: r > 20 ? t / 2 + " meg " + b / 2 + ". Melyik szám duplája a " + r + "?" : A + ". Egy sorban " + t / 2 + " meg " + b / 2 + " pont van. Melyik szám duplája a " + r + "?", a: r > 20 ? F : A, e: r / 2, h: H, pont: r > 20 ? 0 : r, dob: true });
  }
  return l;
}
/* ── segítség az előre bemondott dobásoknál ── */
function elKerdes(m, el) {
  var db = el.indexOf(null) < 0 ? el.length : el.indexOf(null), t = elTart(m, el); if (LEP[m.lep].nem && !db) return "Kezdd a legnagyobb kiszállóval! Ha a bull-lal szállsz ki, mennyi marad két nyílra?";
  if (t.length && t.length < db) return t.length > 1 ? "Az első két dobásod jó. Számold ki, mennyi marad utánuk, és az utolsót tervezd újra!" : "Az első dobásod jó. Számold ki, mennyi marad utána, és onnan tervezd újra!";
  return t.length ? "Számold ki, mennyi marad " + (db > 1 ? "ezek" : "ez") + " után! Onnan tervezz tovább!" : (db ? "Tervezd újra az elejétől! " : "") + (terv(m.lep, m.r, m.meh) ? kerdes2(m, m.r, null) : ALLIT.nagy);
}
function elMondat(e, nemE) {   /* elrepültek a nyilak, de nem lett belőle kiszálló. k: a kulcsa · t: az egész mondat · r: a rövid felirat. Hogy mennyi maradt, azt ő számolja ki */
  var J = nemE ? " Tervezd újra, vagy döntsd el, hogy nem lehet!" : " Tervezd újra!", k = e.f === "marad" ? "elm" : e.marad < 0 ? "els" : e.marad ? "el1" : "el0";
  return { k: k, t: { elm: "Nem értél nullára, maradt még belőle.", els: "Besokallt! Többet dobtál, mint ami maradt.", el1: "Besokallt! 1 maradna, onnan nem lehet kiszállni.", el0: "Nullára értél, de az utolsó nyílnak duplába kell mennie." }[k] + J,
    r: { elm: "Maradt még belőle.", els: "Besokallt!", el1: "Besokallt!", el0: "Az utolsó dupla legyen!" }[k] + (k === "el0" ? "" : " Tervezd újra!") };
}
/* a végigvezetés a következő dobásig. r: innen megy tovább · bal: ennyi nyíl van még · elo: a dobás, amelyik után a maradékot még nem számolta ki ({ kezd, d } vagy null) · tudja: a maradékot ő tervezte ki */
function elLepesek(m, r, bal, elo, tudja) {
  var l = [], e, N = nagyDob(m.meh);
  if (elo) { l = lepesek(elo, r, true); l.length = elo.d[0] === "S" ? 1 : 2; e = l[l.length - 1]; e.t = "Mennyi marad?"; e.c = "marad"; }
  if (egyNyil(r, m.meh)) l.push(kiLep(r, tudja ? r + " marad, ahogy terveztük. " : ""));
  else if (bal > 1 && terv(m.lep, r, m.meh)) l = l.concat(lepesek2(m, r, null));
  else l.push({ nagy: true, t: "Ez két nyílnak sok. Előbb dobj nagyot: tripla " + N[1] + "-" + targyR(N[1]) + "!", a: String(r), e: N[1], gy: "T", h: ["A tripla gyűrű a belső, keskeny sáv.", "Koppints a tripla " + ra(N[1]) + "!"], dob: true });
  return l;
}
function targyR(n) { return n === 19 ? "et" : "at"; }
function elAllit(m, r) { return LEP[m.lep].nem ? ALLIT.sorban : terv(m.lep, r, m.meh) ? allitas(m.lep, r, m.meh) : ALLIT.nagy; }
/* 13. lépcső: végignézi a kiszállókat; a végén ő dönt. veg: amit utána mond */
function vanLepesek(r) {
  var l = [{ t: "Mennyi a legtöbb, amit két nyíllal dobhatsz?", a: "Két nyíl", c: "legtöbb", e: 120, h: ["A legnagyobb mező a tripla 20. Mennyit ér?", "60 + 60 mennyi?"] }], van = false;
  [[50, "a bull-lal"], [40, "dupla 20-szal"]].forEach(function (K, i) {
    var X = r - K[0]; if (van || X > 120) return;
    l.push({ t: (i ? "És ha " : "Kezdd a legnagyobb kiszállóval! Ha ") + K[1] + " szállsz ki, mennyit kell előtte dobni két nyíllal?", a: r + " − " + K[0], c: "előtte", e: X, h: ["Mennyi " + r + " − " + K[0] + "?", "Mennyit kell " + nevelo(K[0]) + " " + K[0] + " mellé tenni, hogy " + r + " legyen?"] });
    [20, 19].forEach(function (n) {
      var v = 3 * n, y = X - v; if (van || v < y || y > 60) return;
      l.push({ t: (n === 20 ? "Az egyik nyíl legyen tripla 20! Mennyi kell a másikkal?" : "És ha az egyik tripla 19? Mennyi kell a másikkal?"), a: X + " − tripla " + n, c: "másik", e: y, h: ["Mennyit ér a tripla " + n + "? Azt vedd el!", "Mennyi " + X + " − " + v + "?"] });
      van = !!mezo(y, MIND);
    });
  });
  return { l: l, veg: (r > 160 ? "Van ilyen mező? Kisebb kiszálló előtt már több kellene, mint 120. Te döntesz!" : "Van ilyen mező a táblán? Te döntesz!") };
}
/* ── segítség két nyílnál ── elo: null (az első nyíl jön) vagy { kezd, d } (a gyerek első dobása már bent van) */
var ALLIT = { paros: "Páratlan számból csak páratlan dobás után lesz páros.", hatul: "Előbb válaszd ki, honnan szállsz ki, és a különbséget dobd meg!", harom: "Próbáld sorban: 40, 38, 36. Az egyik mindig beválik!", nagy: "Előbb dobj nagyot, hogy két nyíl elég legyen!", sorban: "Nézd végig sorban a kiszállókat, a legnagyobbal kezdve!" };   /* a végigvezetés végén ez hangzik el */
function allitas(lep, r, meh) { var T = terv(lep, r, meh); return !T || T.ki ? "" : T.paros ? ALLIT.paros : !meh && lep === 9 && r < 98 && T.probak.length > 1 && T.cel < 50 ? ALLIT.harom : ALLIT.hatul; }
function kerdes2(m, r, elo) {
  var T = terv(m.lep, r, m.meh);
  if (elo) return T && T.ki ? elsoKerdes(elo) : "Innen egy nyíllal nem lehet kiszállni. Dobj egyet, utána új nyilakat kapsz!";
  if (!T.ki && !T.paros && T.cel < 50 && T.probak.length > 1) { var l = m.meh ? [38, 36, 34] : [40, 38, 36]; return "Próbálj " + rol(l[0]) + " kiszállni! Ha nem jön ki, próbáld " + rol(l[1]) + " vagy " + rol(l[2]) + "!"; }
  return T.ki ? kerdes(r) : T.paros ? nagy(nevelo(r)) + " " + r + " páratlan. Milyen számot dobj, hogy páros maradjon?" : "Szállj ki " + rol(T.cel) + "! Mennyit kell előtte dobni?";
}
function kiLep(r, elol) { return { t: (elol || "") + (r === 50 ? "50-ről a bull visz nullára. Koppints a tábla közepére!" : "Melyik szám duplája " + nevelo(r) + " " + r + "?"), a: String(r), e: r / 2, gy: "D", h: [r === 50 ? "A bull a dupla 25. Koppints a tábla közepére!" : kerdes(r), r === 50 ? "Koppints a tábla közepére!" : "Koppints a dupla " + ra(r / 2) + "!"], dob: true }; }
function lepesek2(m, r, elo) {   /* csak a következő dobásig vezet; utána a pálya újra megkérdezi. Vissza: null, ha innen egy nyíllal nem lehet kiszállni */
  var T = terv(m.lep, r, m.meh), l = [];
  if (elo) { if (!T || !T.ki) return null; l = lepesek(elo, r, true); l.length = elo.d[0] === "S" ? 1 : 2; l.push(kiLep(r)); return l; }
  if (T.ki) return [kiLep(r)];
  if (T.paros) return [{ t: nagy(nevelo(r)) + " " + r + " páratlan, kiszállni pedig csak párosból lehet. Milyen számot dobj, hogy páros maradjon?", a: r + " − ? = páros", paros: true, e: T.e, gy: "S", h: ["", "Dobj például " + targyE(T.e) + "!"], dob: true }];
  T.probak.forEach(function (c, i) {
    var v = r - c, ho = rol(c);
    l.push({ t: i ? "Egy nyíllal " + (r - T.probak[i - 1]) + " nem jön ki. Próbáljuk " + ho + "! Mennyi " + r + " − " + c + "?" : "Tervezzünk hátulról! Ha " + ho + " szállsz ki, mennyit kell előtte dobni?", a: r + " − " + c, c: "előtte", e: v,
      h: ["Mennyi " + r + " − " + c + "?", "Mennyit kell " + nevelo(c) + " " + c + " mellé tenni, hogy " + r + " legyen?"] });
  });
  var v = r - T.cel, g = T.d[0], n = T.d[1], b = v - 30;
  l.push({ t: "Előbb " + targyE(v) + " dobj! " + (n === 25 ? "Az éppen a bull." : g === "S" ? "Hol van a táblán?" : "Melyik szám " + GYJE[g] + " " + nevelo(v) + " " + v + "?"), a: String(v), e: n, gy: g, cel: T.cel, dob: true,
    h: [n === 25 ? "A bull a tábla legközepe." : g === "S" ? "Keresd a számot a tábla szélén!" : g === "D" ? kerdes(v) : b > 0 ? v + " = 30 + " + b + ". Mennyi a harmada az egyiknek, és mennyi a másiknak?" : "Melyik számot kell háromszor venni, hogy " + v + " legyen?",
      n === 25 ? "Koppints a tábla közepére!" : "Koppints a " + GYN[g] + " " + ra(n) + "!"] });
  return l;
}
function targy(n) { return { 1: "et", 2: "t", 3: "at", 4: "et", 5: "öt", 6: "ot", 7: "et", 8: "at", 9: "et" }[n]; }

/* ── bemutató: a gyerek megérinti az új gyűrűt, és látja, hányszor számít. Mindig koppintásra megy tovább.
   dob: a sárkány dob, és összeáll az eredmény · te: a gyerek koppint, az unikornis oda dob, ahányszor csak akarja ── */
var BEMUT = {
  d: [{ jel: "A dartstábla", t: "Ez a dartstábla. Szeletekre van osztva, mint egy torta. Ez itt a hetes szelet.", rajz: "szelet", gomb: "Dobj bele!" },
    { dob: ["S", 7], t: "Dobok a hetes szeletbe!", utan: "Ez a szimpla 7. Egyszer számít." },
    { jel: "A dupla gyűrű", villog: "D", t: "A tábla szélén körbemegy egy keskeny sáv, mint egy gyűrű. Ez a dupla gyűrű.", gomb: "Dobj bele!" },
    { dob: ["D", 7], t: "Most a dupla gyűrűbe dobok!", utan: "Ez a dupla 7. A dupla gyűrűben minden szám kétszer számít." },
    { jel: "Most te dobsz!", villog: "D", te: "D", t: "Koppints a dupla gyűrűben egy számra!", utan: "Kétszer számít. Dobj még egyet, vagy menjünk tovább!" },
    { jel: "Cél: 0", villog: "D", t: "Akkor nyersz, ha pont nullára érsz, és az utolsó nyilad a dupla gyűrűbe megy.", gomb: "Kezdjük!" }],
  b: [{ jel: "A bull", t: "A tábla legközepe a bull. Nézd meg, mennyit ér!", rajz: "bull", gomb: "Dobj bele!" },
    { dob: ["D", 25], t: "Középre dobok!", utan: "A bull a 25 duplája: a 25 kétszer számít." },
    { jel: "Most te dobsz!", te: "B", t: "Koppints a bullra!", rajz: "bull", utan: "A bull is dupla, innen is ki lehet szállni.", gomb: "Kezdjük!" }],
  t: [{ jel: "A tripla gyűrű", villog: "T", t: "Beljebb is körbemegy egy keskeny gyűrű. Ez a tripla gyűrű.", gomb: "Dobj bele!" },
    { dob: ["T", 7], t: "Most a tripla gyűrűbe dobok!", utan: "Ez a tripla 7. A tripla gyűrűben minden szám háromszor számít." },
    { jel: "Most te dobsz!", villog: "T", te: "T", t: "Koppints a tripla gyűrűben egy számra!", utan: "Háromszor számít. Dobj még egyet, vagy menjünk tovább!", gomb: "Kezdjük!" }]
};
var BEM_NEV = { d: "Mi a dupla?", b: "Mi a bull?", t: "Mi a tripla?" };
function bemutatoja(lep) { return lep === 1 ? "d" : lep === 3 ? "b" : lep === 5 ? "t" : null; }   /* melyik jön magától a lépcső első feladata előtt */
function bemKinal(m) { return m.lep === 5 || m.lep > 8 ? "t" : m.r === 50 && m.lep !== 4 ? "b" : "d"; }   /* a „Segíts!” ezt kínálja újra */
function bemJo(te, gy, n) { return te === "B" ? gy === "D" && n === 25 : gy === te && n !== 25; }
function bemNem(te) { return te === "B" ? "Nem az. A bull a tábla legközepén a piros kör." : "Nem az. A villogó, keskeny gyűrűre koppints!"; }

return { LEP: LEP, lepMax: lepMax, LEP_KESZ: LEP_KESZ, SORBAN: SORBAN, nyilDb: nyilDb, darab: darab, GYN: GYN, egyNyil: egyNyil, eler: eler, terv: terv, kovDobas: kovDobas, segitoDobas: segitoDobas,
  kerdes2: kerdes2, lepesek2: lepesek2, kiLep: kiLep, allitas: allitas, BEMUT: BEMUT, BEM_NEV: BEM_NEV, uj: uj, testver: testver, dob: dob, ertek: ertek, szorzo: szorzo, nev: nev, nagy: nagy, nevelo: nevelo, rol: rol, kisz: kisz,
  sokMondat: sokMondat, elNez: elNez, elTart: elTart, elKov: elKov, elKerdes: elKerdes, elMondat: elMondat, elLepesek: elLepesek, elAllit: elAllit, vanLepesek: vanLepesek, kerdes: kerdes, elsoKerdes: elsoKerdes, lepesek: lepesek, bemutatoja: bemutatoja, bemKinal: bemKinal, bemJo: bemJo, bemNem: bemNem };
})();
