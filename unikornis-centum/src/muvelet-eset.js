/* ============ 3i4) ✍️ MŰVELET: A ⑥–⑦ LÉPCSŐ FELADATAI (Bálterem, 3. kód-kör, 2026-12-21) ============
   Terv: terv/kastely-balterem-tervlap.html 4. pont (✅). Ugyanolyan feladatot adnak, mint az mvFeladat (muvelet.js, az hívja), de nem egyforma
   oszlopokból állnak, ezért saját végigvezetésük van (vegigvezetes-eset.js; erről ismeri fel: f.eset).
     lepcso n    — kétjegyű szám a 0–n kártyákból, a tízes nagyobb: 1 + 2 + … + n
     legalabb n  — háromszintes torony n színből, legalább 2 színű: n · n · n − n
     otos n      — kétjegyű szám, amiben van 5-ös (n = 10: mind a 90; n < 10: csak az 1–n számjegyekből, n legalább 5): összes − amiben nincs
     csoport k s — k csoport, csoportonként s gyerek fog kezet: k · s · (s − 1) : 2
     csapat n    — n gyerekből háromfős csapat: n · (hány kettes jöhet mellé) : 3
     csik 4 a|b  — (④ lépcső) négy csík, kettő egyforma: a két magányos választ helyet, 4 · 3; a 4 · 3 · 2 : 2 is jó
     otoszt D    — 1000-nél kisebb, 5-tel osztható, csak a D számjegyeivel: egyjegyű + kétjegyű + háromjegyű
   ELTÉRÉS a tervlaptól: a csapatnál 5 gyerek helyett 6, mert 5-nél a rossz gondolat (kettőt választok, 5 · 4 : 2) is 10-et adna. */
function esE(l) { var r = l.map(function (t) { return { s: 1, t: t, d: 1 }; }); return r; }   /* összeadandó tagok */
function esMinusz(a, b) { return [{ s: 1, t: a, d: 1 }, { s: -1, t: b, d: 1 }]; }
function esPerc(t, d) { return [{ s: 1, t: t, d: d }]; }
function esKettes(n) { return n * (n - 1) / 2; }   /* n-ből kettő, sorrend nélkül */
/* a csíkos zászló: ket = a két egyforma, egy és masik = a két magányos csík betűje (mint a Zászlóteremben: ZT_RAJZ.zaszlo, MK_SZIN) */
var ES_CSIK = { a: { ket: "p", masik: "f", egy: "k" }, b: { ket: "k", masik: "f", egy: "p" } };   /* sárga ne legyen: telefonon a „sárga mezőre” kell koppintani */
var ES_FAJTA = {
  csik: function (f, n, k) {   /* a producer, 2026-12-26: a kék választ, a fehér választ, a piros kitölti (a számozott csíkok és a 24 : 2 túl bonyolult volt) */
    var C = ES_CSIK[k]; f.cs = C; f.fal = true;
    f.sorok = ["Négy csíkot teszünk egymás alá: 2 " + MK_SZIN[C.ket] + ", 1 " + MK_SZIN[C.masik] + " és 1 " + MK_SZIN[C.egy] + ".", "A két " + MK_SZIN[C.ket] + " egyforma.", "Hányféle csíkos zászló lehet?"];
    f.e = n * (n - 1); f.t = [n, n - 1]; f.jelek = [String(n), "·", String(n - 1)];
    f.jok = [esPerc([n, n - 1], 1), esPerc([n, n - 1, n - 2], 2)];
  },
  lepcso: function (f, n) {
    f.sorok = ["Kétjegyű számot rakunk ki a 0, " + (n > 4 ? "1, 2, … " + n : mvSor(n).map(function (i) { return i + 1; }).join(", ")) + " számjegyekből.", "A tízes mindig nagyobb, mint az egyes.", "Hány ilyen szám van?"];
    var L = mvSor(n).map(function (i) { return [i + 1]; });
    f.e = n * (n + 1) / 2; f.t = [n]; f.jelek = L.map(function (q) { return q[0]; }).join(" + ").split(" ");
    f.jok = [esE(L), esPerc([n + 1, n], 2), n % 2 ? esPerc([(n + 1) / 2, n], 1) : esPerc([n / 2, n + 1], 1)];
  },
  legalabb: function (f, n) {
    f.sorok = [n + " színből háromszintes tornyot építünk.", "Egy toronyban legalább két szín van.", "Hányféle torony lehet?"];
    f.e = n * n * n - n; f.t = [n, n, n]; f.jelek = [n, "·", n, "·", n, "−", n].map(String);
    f.jok = [esMinusz([n, n, n], [n]), esPerc([n, n * n - 1], 1), n > 2 ? esE([[n, n - 1, 3], [n, n - 1, n - 2]]) : esPerc([n, 3], 1)];
  },
  otos: function (f, n) {
    var a = n > 9 ? 9 : n, b = n;   /* sor: a tízes · oszlop: az egyes */
    f.sorok = n > 9 ? ["Felírjuk az összes kétjegyű számot.", "Hány olyan van köztük, amiben van 5-ös?"] :
      ["Kétjegyű számokat írunk " + vzAz(mvSor(n).map(function (i) { return i + 1; }).join(", ")) + " számjegyekből.", "Egy számban lehet két egyforma számjegy is.", "Hány olyan szám van, amiben van 5-ös?"];
    f.a = a; f.b = b; f.e = a + b - 1; f.t = [a, b]; f.jelek = [String(a * b), "−", String((a - 1) * (b - 1))];
    f.jok = [esMinusz([a, b], [a - 1, b - 1]), esE([[a], [b]]).concat({ s: -1, t: [1], d: 1 }), esE([[b], [a - 1]]), esE([[a], [b - 1]]), esE([[a - 1], [b - 1], [1]])];
  },
  csoport: function (f, k, s) {
    f.sorok = [k * s + " gyerek " + k + " egyforma csoportban játszik.", "Mindenki csak a saját csoportjában fog kezet mindenkivel, egyszer.", "Hány kézfogás lesz?"];
    f.egy = esKettes(s); f.e = k * f.egy; f.t = [k, s, s - 1]; f.jelek = [k, "·", f.egy].map(String);
    f.jok = [esPerc([k, s, s - 1], 2), esPerc([k, f.egy], 1)];
  },
  csapat: function (f, n) {
    f.sorok = [n + " gyerekből háromfős csapatot választunk.", "A csapatban mindenkinek ugyanaz a dolga.", "Hányféle csapat lehet?"];
    f.egy = esKettes(n - 1); f.e = n * f.egy / 3; f.t = [n, f.egy]; f.jelek = [n, "·", f.egy, ":", "3"].map(String);
    f.jok = [esPerc([n, f.egy], 3), esPerc([n, n - 1, n - 2], 6), esE(mvSor(n - 2).map(function (i) { return [esKettes(n - 1 - i)]; }))];
  },
  otoszt: function (f, D) {
    var m = D.length, k = m - 1, ki = ["1", "2", "3", "4"].filter(function (c) { return D.indexOf(c) < 0; }).map(function (c) { return c + { 1: "-es", 2: "-es", 3: "-as", 4: "-es" }[c]; });
    f.sorok = ["0-nál nagyobb, 1000-nél kisebb számokat keresünk, amik oszthatók 5-tel.", "Nincs bennük " + ki.join(", ") + " és 5-nél nagyobb számjegy.", "Hány ilyen szám van?"];
    f.k = k; f.e = 1 + k * 2 + k * m * 2; f.t = [k, m, 2]; f.jelek = [1, "+", k * 2, "+", k * m * 2].map(String);
    f.jok = [esE([[1], [k, 2], [k, m, 2]]), esMinusz([m, m, 2], [1])];
  }
};
function esFeladat(f, m) { ES_FAJTA[m[0]](f, m[1], m[2]); f.eset = true; f.sz = []; return f; }
/* 1. tévedés: egy kérdés a saját hibájához; a = a beírt művelet jelei */
function esSug(f, a) {
  var e = mvErtek(a), n = f.m[1], s = f.m[2], C = {
    csik: function () { var k = MK_SZIN[f.cs.egy], m = MK_SZIN[f.cs.masik]; return e === n * (n - 1) * (n - 2) ? "Ha a két " + MK_SZIN[f.cs.ket] + " helyet cserél, más lesz a zászló?" : e === n * n ? "Ahol a " + k + " van, oda a " + m + " is kerülhet?" :
      "Hány helyre kerülhet a " + k + "? És ha ő már a helyén van, hány helyre kerülhet a " + m + "?"; },
    lepcso: function () { return e === (n + 1) * n || e === n * n ? "Minden tízes mellé ugyanannyi egyes jöhet?" : "Ha a tízes 1, hány egyes jöhet mellé? És ha a tízes 2?"; },
    legalabb: function () { return e === n * n * n ? "Ebben az egyszínű tornyok is benne vannak. Hány ilyen van?" : e === n * (n - 1) * (n - 2) ? "Egy toronyban két egyforma szint is lehet, ha a harmadik más. Így hány torony van?" : "Hány torony lenne, ha mindegyik jó volna? És hány nem kell közülük?"; },
    otos: function () { return e === f.a + f.b ? "Az 55-öt hányszor számoltad meg?" : e === f.a * f.b ? "Ebben azok is benne vannak, amikben nincs 5-ös." : e === f.a || e === f.b ? "Az 5-ös melyik helyen állhat a számban?" : "Hány szám van összesen? És hányban nincs 5-ös?"; },
    csoport: function () { return e === f.egy ? "Ez egyetlen csoport. Hány csoport van?" : e === f.e * 2 ? "A piros kezet fog a kékkel, a kék a pirossal. Ez hány kézfogás?" : e === esKettes(n * s) || e === 2 * esKettes(n * s) ? "Más csoportból is kezet fog valakivel?" : "Nézz meg egyetlen csoportot! Ott hány kézfogás van?"; },
    csapat: function () { return e === n * (n - 1) * (n - 2) ? "Ha ugyanazt a három gyereket más sorrendben mondod, az másik csapat?" : e === n * f.egy ? "Egy csapatra hányan gondoltak?" : e === esKettes(n) || e === n * (n - 1) ? "Hány gyerek kell egy csapatba?" : "Hány csapatban lehet benne a piros? És hányan gondolnak ugyanarra a csapatra?"; },
    otoszt: function () { return e === f.k * f.m[1].length * 2 ? "Ezek a háromjegyűek. Lehet a számnak kevesebb jegye is?" : e === f.e + 1 ? "A 0-t is beleszámoltad? A feladat 0-nál nagyobb számokat kér." : "Mire végződhet egy 5-tel osztható szám? És hány jegye lehet?"; }
  };
  return C[f.fajta]();
}
