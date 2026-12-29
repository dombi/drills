/* ============ 6j5d1) 🎯 DUPLA KISZÁLLÓ — a feladat maga: lépcsők, minták, elbírálás, segítség, bemutató (csak számol és mond; 1. kód-kör, 2026-12-29) ============
   Terv: terv/dupla-kiszallo-tervlap.html (✅ mind). A kép: dobas.js, a hang: dobo-hang.js, a mini liget: celbadobo.js.
   Egy dobás = [gyűrű, szám]: "S" szimpla · "D" dupla · "T" tripla; 25: S = külső közép, D = bull (50).
   LÉPCSŐK: egy nyíl, mindig dupla: 1. 2–20 · 2. huszas + páros · 3. harmincas + bull · 4–5. a sárkány dobása után a maradékot is ő számolja ki.
   (2. kör: 6–9. két nyíl · 3. kör: 10–12. három nyíl.) A lépcső-léptetés: visszater.js (három egymás utáni kiszálló az első nyílból). */
var KISZALLO = (function () {
var LEP_MAX = 5, SORBAN = 3, DARAB = 4;   /* ennyi lépcső kész · ennyi egymás utáni első nyilas kiszálló nyitja a következőt · feladat egy darabért */
var GYN = { S: "szimpla", D: "dupla", T: "tripla" };
function egyik(l) { return l[veletlen(0, l.length - 1)]; }
function sor(a, b, f) { var l = [], i; for (i = a; i <= b; i++) if (!f || f(i)) l.push(i); return l; }
function szorzo(gy) { return gy === "D" ? 2 : gy === "T" ? 3 : 1; }
function ertek(d) { return d[1] * szorzo(d[0]); }
function van(gy, n) { return n === 25 ? gy !== "T" : n >= 1 && n <= 20; }
function kisz(r) { return r === 50 || (r >= 2 && r <= 40 && r % 2 === 0); }
var KISZ = sor(2, 50, kisz);
var LEP = [null, { sz: sor(2, 20, kisz) }, { sz: [22, 24, 26, 28, 40] }, { sz: [30, 32, 34, 36, 38, 50] }, { sz: KISZ, ir: true }, { sz: KISZ, ir: true }];   /* ir: a maradékot a gyerek számolja ki */
function nev(d) { return d[0] === "S" ? String(d[1]) : d[0] === "D" && d[1] === 25 ? "bull" : GYN[d[0]] + " " + d[1]; }

/* ── ragok (a teljes tartományra ellenőrizve: 1–170) ── */
function rol(n) {   /* 32-ről, 40-ről, 16-ról, 100-ról */
  var e = n % 10, t = n % 100;
  if (e === 0) return n + (/^(10|40|50|70|90)$/.test(t) ? "-ről" : "-ról");
  return n + (e === 3 || e === 6 || e === 8 ? "-ról" : "-ről");
}
function ra(n) { return rol(n).replace("ról", "ra").replace("ről", "re"); }   /* 8-ra, 7-re */
function nevelo(n) { return n === 1 || n === 5 || (n >= 50 && n < 60) ? "az" : "a"; }
function nagy(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

/* ── egy feladat: { lep, r: innen kell kiszállni, d: a sárkány beállító dobása, kezd: r + d, ir, mit: 🔍 „Mit dobott?” } ── */
function beallito(lep, r) {
  var d, i;
  if (lep === 5) { for (i = 0; i < 200; i++) { d = [egyik(["D", "T"]), veletlen(6, 20)]; if (r + ertek(d) <= 110) return d; } return ["D", 10]; }
  return ["S", lep === 4 ? veletlen(5, 20) : veletlen(1, 20)];
}
/* volt: a játékban már volt számok (nem ismétlődnek, amíg van más) · r: ha megvan, melyik szám legyen */
function uj(lep, volt, r, mitLehet) {
  var l = LEP[lep].sz, szabad = l.filter(function (x) { return (volt || []).indexOf(x) < 0; });
  if (!r) r = egyik(szabad.length ? szabad : l.filter(function (x) { return x !== volt[volt.length - 1]; }));
  var d = beallito(lep, r);
  return { lep: lep, r: r, d: d, kezd: r + ertek(d), ir: !!LEP[lep].ir, mit: !!mitLehet && lep > 3 && veletlen(1, 4) === 1 };
}
/* a végigvezetés után: ugyanolyan feladat más számmal (ugyanaz a lépcső, és ugyanúgy felezhető: a tízes fele kerek-e) */
function testver(m) {
  var g = function (r) { return r === 50 ? "bull" : r <= 10 ? "kicsi" : Math.floor(r / 10) % 2 ? "tizes" : "huszas"; };
  var l = LEP[m.lep].sz.filter(function (x) { return x !== m.r && g(x) === g(m.r); });
  if (!l.length) l = LEP[m.lep].sz.filter(function (x) { return x !== m.r; });
  return uj(m.lep, [], egyik(l));
}

/* ── elbírálás: a gyerek az n-re koppintott, a nyíl a dupla gyűrűbe megy ── vissza: { f: "nincs" | "ki" | "marad" | "sok", ertek, marad } */
function dob(r, gy, n) {
  if (!van(gy, n)) return { f: "nincs" };
  var v = ertek([gy, n]), m = r - v;
  return { f: m === 0 && gy === "D" ? "ki" : m < 2 ? "sok" : "marad", ertek: v, marad: m };
}
function sokMondat(x, kor) { return (x.marad < 0 ? "Besokallt! A dobás " + x.ertek + ", az több, mint ami maradt." : "Besokallt! 1 maradna, onnan nem lehet kiszállni.") + " Újra " + rol(kor) + " indulsz."; }
/* a több nyílból összejött kiszálló egyben: „14 + 2 = 16. Egy nyíllal: dupla 16.” */
function egyben(l, ered) { return l.length > 1 ? " " + l.join(" + ") + " = " + ered / 2 + ". Egy nyíllal: " + (ered === 50 ? "bull" : "dupla " + ered / 2) + "." : ""; }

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
function bemKinal(m) { return m.lep === 5 ? "t" : m.r === 50 && m.lep !== 4 ? "b" : "d"; }   /* a „Segíts!” ezt kínálja újra */
function bemJo(te, gy, n) { return te === "B" ? gy === "D" && n === 25 : gy === te && n !== 25; }
function bemNem(te) { return te === "B" ? "Nem az. A bull a tábla legközepén a piros kör." : "Nem az. A villogó, keskeny gyűrűre koppints!"; }

return { LEP: LEP, LEP_MAX: LEP_MAX, SORBAN: SORBAN, DARAB: DARAB, GYN: GYN, BEMUT: BEMUT, BEM_NEV: BEM_NEV, uj: uj, testver: testver, dob: dob, ertek: ertek, szorzo: szorzo, nev: nev, nagy: nagy, nevelo: nevelo, rol: rol, kisz: kisz,
  sokMondat: sokMondat, egyben: egyben, kerdes: kerdes, elsoKerdes: elsoKerdes, lepesek: lepesek, bemutatoja: bemutatoja, bemKinal: bemKinal, bemJo: bemJo, bemNem: bemNem };
})();
