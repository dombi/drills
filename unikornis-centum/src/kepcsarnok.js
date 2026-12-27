/* ============ 6j5c3) 🖼️ KÉPCSARNOK — a Matekász-kastély 3. terme, az életkoros pálya mini világa (1. kód-kör, 2026-12-27) ============
   Tervek (✅ mind): terv/kastely-kepcsarnok-tervlap.html, -stilusminta.html, -rajzterv.html. A rajz a KPC_TARGYAK és a KPC_RAJZ készletből, a váz a termek közös
   váza (kastely-terem.js), a feladat képe: tortaasztal.js, a számolás: eletkor.js. Zárt névtér: kifelé csak a BH_HAZ.kepcsarnok és a TA_HAZ.kepcsarnok látszik.
   MARADANDÓ, tárgyanként 5 darab: ① családi festmény ② festőállvány (a vásznán a gyerek saját unikornisa) ③ állóóra ④ éggömb. Az 5–8. tárgy a 2., az esti
   díszterem (2. rész, más tárgyakkal) a 3. kód-körben jön: addig max = 4. A hátralévő nem látszik. */
(function () {
var NEV = ["a családi festmény", "a festőállvány", "az állóóra", "az éggömb"];
var ELR = { teljes: { w: 1200, h: 720, dy: 0, uni: [250, 694, 1.02], fekszik: [420, 690] }, keskeny: { w: 480, h: 900, dy: 130, uni: [84, 850, .74], fekszik: [270, 846] } };
/* hol lebeg az új darab, és hol áll / fekszik az unikornis: tárgyanként, hogy az épülő tárgyat és a családi festményt (az arcokat) ne takarja */
var LEBEG = { teljes: { 0: [215, 350, 210], 3: [860, 600, 190], 4: [1060, 350, 210] }, keskeny: { 0: [240, 690, 190] } };
var UNI = { 3: [[110, 694], [860, 690]] };
TA_HAZ.kepcsarnok = "kepcsarnok";
BH_HAZ.kepcsarnok = kastelyTerem({
  haz: "kepcsarnok", palya: "kepcsarnok", max: 4, egeszTol: 2, nevek: NEV, nyit: "", elr: ELR, uni: UNI, lebeg: LEBEG,
  helye: function () { return KPC_TARGYAK.HELYE; }, terem: KPC_TARGYAK.terem, szel: function () { return ""; },   /* a kifutó fal a KPC_TARGYAK.terem része */
  targy: function (i) { return KPC_TARGYAK.targy(i + 1); },
  rak: function (targy, TR) { return targy(0) + targy(2) + targy(3) + targy(1) + TR.elol; },
  get defs() { return KPC_RAJZ.defs(); }   /* a színátmenetek rajzolás közben gyűlnek */
});
})();
