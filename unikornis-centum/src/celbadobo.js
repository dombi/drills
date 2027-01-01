/* ============ 6j5c4) 🎯 CÉLBADOBÓ — a Dupla kiszálló mini világa: a bódé és az udvara, utána az esti búcsú (BH_HAZ.celbadobo; 2026-12-29, este: 2027-01-01) ============
   Terv: terv/dupla-kiszallo-tervlap.html · rajzterv: terv/celbadobo-rajzterv.html (✅). A terem váza közös a kastély termeivel (kastely-terem.js); a tárgyak
   rajza: celbadobo-targyak.js és celbadobo-este.js, a feladat képe: dobas.js, a számolás: kiszallo.js. Zárt névtér: kifelé a BH_HAZ.celbadobo és a CELBADOBO.
   MARADANDÓ, tárgyanként 5 darab: ① csíkos ponyvatető ② nyereménypolc ③ eredménytábla égősorral ④ mézeskalács szívek állványa ⑤ vattacukorgép
   ⑥ szerencsekerék ⑦ óriás plüssmackó ⑧ fénykapu (kinyílik). 2. RÉSZ a kapu mögött, este: ① hajóhinta ② dodzsem ③ kacsahorgász-medence ④ erőmérő
   ⑤ tükörlabirintus (a tükrében a gyerek saját unikornisa) ⑥ kísértetvasút ⑦ óriáskerék ⑧ bajnoki emelvény (tűzijáték). A hátralévő nem látszik.
   A tárgyak kívülről is látszanak: a mini liget képén a bódé a kész tárgyak szerint öltözik (CELBADOBO.bode, helyek.js). */
var CELBADOBO = (function () {
var NEV = ["a csíkos ponyvatető", "a nyereménypolc", "az eredménytábla", "a mézeskalács szívek állványa", "a vattacukorgép", "a szerencsekerék", "az óriás plüssmackó", "a fénykapu",
  "a hajóhinta", "a dodzsem", "a kacsahorgász-medence", "az erőmérő", "a tükörlabirintus", "a kísértetvasút", "az óriáskerék", "a bajnoki emelvény"];
var ELR = { teljes: { w: 1200, h: 720, dy: 0, uni: [230, 690, 1.02], fekszik: [420, 690] }, keskeny: { w: 480, h: 900, dy: 130, uni: [84, 850, .74], fekszik: [270, 846] } };
/* hol lebeg az új darab, és hol áll / fekszik az unikornis: tárgyanként, hogy az épülő tárgyat ne takarja */
var LEBEG = { teljes: { 0: [260, 330, 200], 1: [600, 420, 460], 2: [260, 330, 190], 4: [190, 330, 190], 7: [620, 300, 200], 8: [640, 330, 200] }, keskeny: { 0: [240, 250, 180], 1: [240, 560, 220], 3: [240, 620, 180], 7: [350, 230, 160] } };
var UNI = { 4: [[930, 690], [820, 690]], 7: [[640, 690], [600, 690]] };
/* az esti búcsúban (nem tükrözött helyek) */
var LEBEG2 = { teljes: { 0: [960, 300, 200], 4: [250, 300, 200], 6: [555, 215, 170], 7: [205, 170, 170], 8: [205, 170, 170] }, keskeny: { 0: [240, 262, 150], 7: [345, 822, 140] } };
var UNI2 = { 0: [[170, 694], [960, 690]], 1: [[930, 694], [930, 690]], 3: [[900, 694], [900, 690]], 4: [[170, 694], [330, 690]], 5: [[940, 694], [940, 690]], 6: [[90, 700], [560, 700]], 7: [[84, 700], [300, 700]], 8: [[84, 700], [250, 702]] };
TA_HAZ.kiszallo = "celbadobo";

/* egy tárgy a terem vázának formájában: az 5 darab külön (a lebegőhöz) és rétegenként (hátulról előre) */
function targy(i, db, resz, lent) {
  var T = (resz ? CBE : CBT).TARGY[i + 1], kesz = db >= 5 && lent, r = T.r(resz && i === 4 ? tukorUni() : "", kesz ? 5 : Math.min(4, db)).filter(function (q) { return q[0] < 6 || kesz; }), d = ["", "", "", "", ""];
  r.forEach(function (q) { if (q[0] < 6) d[q[0] - 1] += q[1]; });
  return { d: d.map(sajat), z: [], elol: "", reteg: r.filter(function (q) { return !(kesz && T.elt === q[0]); }).map(function (q) { return [Math.min(5, q[0]), sajat(q[1])]; }) };
}
function tukorUni() { return unikornisSVG("cel-u1", LENYEK[mentes.leny], .9, P().oltozet); }   /* a két görbe tükörben (a rajz az „u1”-et tükrönként a sajátjára cseréli) */
function sajat(s) { return CB.sajat(s, "ta-"); }   /* a szoba rétege a ta-… azonosítókat a sajátjává írja (babhaz.js) */
/* az udvar egyszer rajzolódik ki, utána kép; a ponyvatető előtt vászon fedi a bódét */
var fal = {};
function udvar(ponyva) { var k = ponyva ? "cb-udvar-p" : "cb-udvar"; if (!fal[k]) fal[k] = KPC_TARGYAK.eszkoz.falKep(k, function () { return sajat(CBT.hatul({ ponyva: ponyva, napNelkul: true })); }, function () { return sajat(CB.defs()); }); return fal[k](); }
var este = KPC_TARGYAK.eszkoz.falKep("cb-este", function () { return sajat(CBE.hatul({ egNelkul: true })); }, function () { return sajat(CB.defs()); });
/* a régi vászon addig marad, amíg az új, csíkos ponyva (az 1. tárgy 2. darabja) a helyére nem kerül */
function bajnok() { var l = taLakott("kiszallo"); return l >= 16 || (l === 15 && !!JL && !!JL.bhVege); }   /* mind a 16 kész: tűzijáték */
function ponyvaFenn() { return taLakott("kiszallo") > 0 || (!!J && J.allomasIdx - 1 + (JL && JL.allKesz && JL.bhUj && !JL.bhHelyre ? 1 : 0) >= 2); }
/* a képen túl: fent az ég és a nap fénye, lent a homok és elöl a fű (középen lejjebb, hogy a bódé előtt az udvar látsszon) */
var KIFUT = KPC_TARGYAK.eszkoz.kifut([[-3000, 40, "#9cc9f0"], [560, 4000, "#e3c193"]]);
var FU = '<rect x="520" y="730" width="1360" height="60" fill="#e3c193"/><path d="M-1500 734H540C700 756 900 768 1180 768C1460 768 1690 756 1850 734H3900V4000H-1500Z" fill="#5fae6c"/><path d="M540 734C700 756 900 768 1180 768C1460 768 1690 756 1850 734" fill="none" stroke="#5b9a62" stroke-width="2"/>';
/* a nap fénye külön, az udvar képe fölött: a kép két széle tükrözve folytatódik, benne két nap fénye látszana */
var NAP = CB.feny(330, 90, 300, .9);
/* „Egész udvar” fekvő kijelzőn a bódé előtti rét: két lágy domb és egy sor virág */
function ret(fuSz) { return '<path d="M-1500 900C-700 830 100 822 800 868C1400 908 2100 850 3900 812V4000H-1500Z" fill="#fff" opacity=".09"/><path d="M-1500 1010C-500 960 700 990 1500 958C2300 926 3000 950 3900 970V4000H-1500Z" fill="#2f7a4a" opacity=".1"/>' +
  [[-420, 842], [-190, 930], [-40, 806], [130, 884], [330, 820], [470, 948], [640, 862], [860, 924], [1050, 838], [1240, 902], [1420, 846], [1610, 940], [1760, 818], [1950, 884], [2110, 806], [2290, 926], [2440, 838], [2680, 900]].map(function (q, i) {
    return CB.H(q[0], q[1], 0, (q[1] - 560) / 260, i % 3 === 1 ? CB.fu(fuSz) : CB.virags(["#f6a5c0", "#ffd76e", "#86b4ea", "#ffffff", "#c9a8e6"][i % 5], 20) + CB.H(26, 4, 0, .8, i % 2 ? CB.virags(["#ffffff", "#f6a5c0", "#ffd76e"][i % 3], 16) : CB.fu(fuSz))); }).join(""); }
var RET = ret(), RET2 = ret("#6ba88e");
/* „Egész udvar” álló kijelzőn: a messzi felhők és a közelebb egyre nagyobb virágok, hogy fent és lent se üres szín legyen */
function mezo(fuSz) { return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map(function (i) { var y = 1040 + i * 105; return CB.H(Math.round((i * 1031 + 240) % 2400), y, 0, 1.3 + i * .16, i % 4 === 3 ? CB.fu(fuSz) : CB.virags(["#f6a5c0", "#ffd76e", "#c9a8e6", "#ffffff", "#86b4ea"][i % 5], 20)); }).join(""); }
var MEZO = mezo(), MEZO2 = mezo("#6ba88e");
var FELHOK = [[420, -260, 1.2, 3], [1500, -420, 1.5, 8], [2150, -160, 1, 5], [700, -820, 1.9, 11], [1900, -980, 2, 2]].map(function (q) { return CB.H(q[0], q[1], 0, q[2], CB.felho(1, q[3])); }).join("");
/* 🌙 ugyanez este: fent egyre sötétebb ég csillagokkal és felhőkkel, elöl kékes rét */
var KIFUT2 = '<rect x="-1500" y="-3000" width="5400" height="3100" fill="' + sajat(CB.lin("cbt-efent", [[0, "#3d3a82"], [.55, "#5a56a6"], [.96, "#7f7ccb"], [1, "#7f7ccb"]])) + '"/>' + KPC_TARGYAK.eszkoz.kifut([[560, 4000, "#c79aa4"]]);
var FU2 = '<rect x="360" y="730" width="1660" height="60" fill="#c79aa4"/><path d="M-1500 734H380C560 758 880 770 1204 770C1530 770 1830 758 1990 734H3900V4000H-1500Z" fill="#4f8480"/><path d="M380 734C560 758 880 770 1204 770C1530 770 1830 758 1990 734" fill="none" stroke="#426e70" stroke-width="2"/>';
var CSILLAGOK = (function () { var d = "", s = "", i, x, y; for (i = 0; i < 150; i++) { x = CB.R(-1300 + CB.vel(i * 3 + 7) * 5000); y = CB.R(-30 - CB.vel(i * 5 + 11) * 1950); if (i % 6) d += CB.E(x, y, CB.R(2.2 + CB.vel(i) * 2.6)); else s += CB.csill(x, y, 12, CB.R(CB.vel(i) * 3), "#fffbe8"); } return CB.T(d, "#fff8dc", .85) + s; })();
BH_HAZ.celbadobo = kastelyTerem({
  haz: "celbadobo", palya: "kiszallo", max: 16, masik: ["A bódé", "Az esti búcsú"], szinek: {}, uni2: UNI2, lebeg2: LEBEG2, egeszTol: 2, egeszNev: "Egész udvar", egeszNev2: "Egész búcsú", nevek: NEV, nyit: "Kinyílt a fénykapu!", elr: ELR, uni: UNI, lebeg: LEBEG,
  helye: function (r) { return (r ? CBE : CBT).HELYE; },
  terem: function (r) { return r ? { hatul: KIFUT2 + sajat(CSILLAGOK + '<g opacity=".55">' + FELHOK + "</g>" + CBE.eg(1)) + este() + (bajnok() ? sajat(CBE.rakatak()) : ""), elol: FU2 + sajat(RET2 + MEZO2 + CBE.elol()) } : { hatul: KIFUT + sajat(FELHOK) + udvar(ponyvaFenn()) + sajat(NAP), elol: FU + sajat(RET + MEZO + CBT.elol()) }; }, szel: function () { return ""; },
  targy: targy,
  rak: function (targy, TR, a) { return (a.resz ? CBE : CBT).RAK.map(function (i) { return targy(i - 1); }).join("") + TR.elol; },
  /* a ráközelítés a bódé táblájára megy: a szoba táblája pontosan a dobás képének táblája mögé nagyít. Este nincs ott a bódé: az épülő tárgyra megy */
  keret: function (L, cam, E) { return taLakott("kiszallo") >= 8 ? null : L.bhKesk ? [982 - cam, 68 + E.dy, 395, 770] : [711 - cam, 157 + E.dy, 938, 528]; },
  get defs() { return sajat(CB.defs()); }   /* a színátmenetek rajzolás közben gyűlnek */
});

/* ── kívülről: a bódé és a kapu a térképen ── */
function felkesz() { var F = taLakott("kiszallo") ? null : taFel("kiszallo"); return F ? F.all : 0; }   /* a félkész ponyvatető kívülről is a fent lévő darabjaival látszik (2027-01-01) */
function kesz() { var l = taLakott("kiszallo"), k = [], i; for (i = 1; i <= l; i++) k.push(i); return k; }
HELY_KAPU.celbadobo = function (L) {   /* nyitva, ha a pályája látszik a gyereknek (a pult dönti el) */
  if (!L || !L.regiok) return false;
  return Object.keys(L.regiok).some(function (r) { return (L.regiok[r] || []).some(function (x) { return x && x.pa && x.pa.id === "kiszallo"; }); });
};
/* a rajz a hely rk-jához mérve (helyek.js: kapu 2, bódé 3): ahhoz igazodik a fénykör és az unikornis újdonság-képe is */
return { kesz: kesz,
  /* 🎡 az óriáskerék a domb mögött (15. tárgy); a (0,0) a helye a mini liget képén (helyek.js díszlete, HX · HY) */
  vanKerek: function () { return taLakott("kiszallo") >= 15; },
  kerek: function () { return CB.sajat(CBK.kerek() + "<defs>" + CB.defs() + "</defs>", "cbo-"); },
  kapu: function () { return sajat(CB.H(0, 0, 0, .94 / 2, CBK.kapu())); },
  bode: function () { var r = CB.H(0, 0, 0, .98 / 3, CBK.bode({ kesz: kesz(), db: felkesz() })); return CB.sajat(r + "<defs>" + CB.defs() + "</defs>", "cbh-"); } };
})();
