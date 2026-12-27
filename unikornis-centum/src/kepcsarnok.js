/* ============ 6j5c3) 🖼️ KÉPCSARNOK — a Matekász-kastély 3. terme, az életkoros pálya mini világa (1–2. kód-kör, 2026-12-27) ============
   Tervek (✅ mind): terv/kastely-kepcsarnok-tervlap.html, -stilusminta.html, -rajzterv.html. A rajz a KPC_TARGYAK és a KPC_RAJZ készletből, a váz a termek közös
   váza (kastely-terem.js), a feladat képe: tortaasztal.js, a számolás: eletkor.js. Zárt névtér: kifelé csak a BH_HAZ.kepcsarnok és a TA_HAZ.kepcsarnok látszik.
   MARADANDÓ, tárgyanként 5 darab: ① családi festmény ② festőállvány (a vásznán a gyerek saját unikornisa) ③ állóóra ④ éggömb ⑤ bársonykanapé
   ⑥ hintaló és játékpolc ⑦ unikornisszobor ⑧ kétszárnyú aranyajtó (kinyílik; mögötte az esti díszterem látszik). A díszterem, a 2. rész a saját 8 tárgyával a
   3. kód-körben jön: addig max = 8. A hátralévő nem látszik. */
(function () {
var NEV = ["a családi festmény", "a festőállvány", "az állóóra", "az éggömb", "a bársonykanapé", "a hintaló és a játékpolc", "az unikornisszobor", "az aranyajtó"];
var ELR = { teljes: { w: 1200, h: 720, dy: 0, uni: [250, 694, 1.02], fekszik: [420, 690] }, keskeny: { w: 480, h: 900, dy: 130, uni: [84, 850, .74], fekszik: [270, 846] } };
/* hol lebeg az új darab, és hol áll / fekszik az unikornis: tárgyanként, hogy az épülő tárgyat és a családi festményt (az arcokat) ne takarja */
var LEBEG = { teljes: { 0: [215, 350, 210], 3: [860, 600, 190], 4: [1060, 350, 210], 5: [925, 480, 180], 6: [470, 330, 190], 7: [1040, 350, 200], 8: [700, 330, 200] }, keskeny: { 0: [240, 690, 190], 5: [240, 235, 170], 6: [240, 320, 180], 7: [240, 345, 170], 8: [120, 230, 170] } };
var UNI = { 3: [[110, 694], [860, 690]], 5: [[250, 694], [900, 690]], 6: [[560, 694], [820, 690]], 7: [[250, 694], [880, 690]], 8: [[680, 694], [640, 690]] };
TA_HAZ.kepcsarnok = "kepcsarnok";
BH_HAZ.kepcsarnok = kastelyTerem({
  haz: "kepcsarnok", palya: "kepcsarnok", max: 8, egeszTol: 2, nevek: NEV, nyit: "Kinyílt az aranyajtó!", elr: ELR, uni: UNI, lebeg: LEBEG, lebegX: 2,   /* a kis darabok (kulcs, aranyszarv, zsámoly) a kézben kétszer akkorák, hogy telefonon is jól látszódjanak */
 
  helye: function () { return KPC_TARGYAK.HELYE; }, terem: KPC_TARGYAK.terem, szel: function () { return ""; },   /* a kifutó fal a KPC_TARGYAK.terem része */
  targy: function (i, db, resz, lent) { return KPC_TARGYAK.targy(i + 1, lent); },
  rak: function (targy, TR) { return targy(7) + targy(0) + targy(2) + targy(6) + targy(4) + targy(3) + targy(1) + targy(5) + TR.elol; },
  get defs() { return KPC_RAJZ.defs(); }   /* a színátmenetek rajzolás közben gyűlnek */
});
})();
