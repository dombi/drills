/* ============ 6j5c3) 🖼️ KÉPCSARNOK — a Matekász-kastély 3. terme, az életkoros pálya mini világa (1–3. kód-kör, 2026-12-28) ============
   Tervek (✅ mind): terv/kastely-kepcsarnok-tervlap.html, -stilusminta.html, -rajzterv.html. A rajz a KPC_TARGYAK és a KPC_RAJZ készletből, a váz a termek közös
   váza (kastely-terem.js), a feladat képe: tortaasztal.js, a számolás: eletkor.js. Zárt névtér: kifelé csak a BH_HAZ.kepcsarnok és a TA_HAZ.kepcsarnok látszik.
   MARADANDÓ, tárgyanként 5 darab: ① családi festmény ② festőállvány (a vásznán a gyerek saját unikornisa) ③ állóóra ④ éggömb ⑤ bársonykanapé
   ⑥ hintaló és játékpolc ⑦ unikornisszobor ⑧ kétszárnyú aranyajtó (kinyílik; mögötte az esti díszterem látszik). 2. RÉSZ az ajtó mögött: születésnapi
   díszterem este (kepcsarnok-este.js), saját 8 tárggyal: ① emeletes torta ② ajándékhegy ③ lampionsor ④ cukrászkocsi ⑤ körhinta ⑥ lufikapu
   ⑦ bábszínház ⑧ erkély (tűzijáték). A hátralévő nem látszik. */
(function () {
var NEV = ["a családi festmény", "a festőállvány", "az állóóra", "az éggömb", "a bársonykanapé", "a hintaló és a játékpolc", "az unikornisszobor", "az aranyajtó",
  "az emeletes torta", "az ajándékhegy", "a lampionsor", "a cukrászkocsi", "a körhinta", "a lufikapu", "a bábszínház", "az erkély"];
var ELR = { teljes: { w: 1200, h: 720, dy: 0, uni: [250, 694, 1.02], fekszik: [420, 690] }, keskeny: { w: 480, h: 900, dy: 130, uni: [84, 850, .74], fekszik: [270, 846] } };
/* hol lebeg az új darab, és hol áll / fekszik az unikornis: tárgyanként, hogy az épülő tárgyat és a családi festményt (az arcokat) ne takarja */
var LEBEG = { teljes: { 0: [215, 350, 210], 3: [860, 600, 190], 4: [1060, 350, 210], 5: [925, 480, 180], 6: [470, 330, 190], 7: [1040, 350, 200], 8: [700, 330, 200] }, keskeny: { 0: [240, 690, 190], 5: [240, 235, 170], 6: [240, 320, 180], 7: [240, 345, 170], 8: [120, 230, 170] } };
var UNI = { 3: [[110, 694], [860, 690]], 5: [[250, 694], [900, 690]], 6: [[560, 694], [820, 690]], 7: [[250, 694], [880, 690]], 8: [[680, 694], [640, 690]] };
/* a díszteremben (nem tükrözött helyek) */
var LEBEG2 = { teljes: { 0: [370, 330, 200], 2: [282, 370, 200], 3: [1010, 380, 200], 4: [930, 380, 200], 5: [905, 325, 300], 6: [965, 400, 200], 7: [402, 190, 150], 8: [646, 510, 185] }, keskeny: { 0: [240, 690, 190], 1: [92, 350, 150], 2: [240, 400, 170], 3: [400, 540, 130], 4: [412, 440, 122], 5: [240, 302, 300], 6: [240, 620, 150], 7: [240, 318, 130], 8: [400, 800, 170] } };
var UNI2 = { 0: [[250, 694], [420, 690]], 3: [[960, 694], [900, 690]], 4: [[920, 694], [880, 690]], 6: [[1030, 694], [1010, 690]], 7: [[395, 694], [790, 690]] };
TA_HAZ.kepcsarnok = "kepcsarnok";
BH_HAZ.kepcsarnok = kastelyTerem({
  haz: "kepcsarnok", palya: "kepcsarnok", max: 16, egeszTol: 2, masik: ["A képcsarnok", "A díszterem"], szinek: {}, uni2: UNI2, lebeg2: LEBEG2, nevek: NEV, nyit: "Kinyílt az aranyajtó!", elr: ELR, uni: UNI, lebeg: LEBEG, lebegX: 2,   /* a kis darabok (kulcs, aranyszarv, zsámoly) a kézben kétszer akkorák, hogy telefonon is jól látszódjanak */
 
  helye: function (r) { return (r ? KPC_ESTE : KPC_TARGYAK).HELYE; }, terem: function (r) { return (r ? KPC_ESTE : KPC_TARGYAK).terem(); }, szel: function () { return ""; },   /* a kifutó fal a KPC_TARGYAK.terem része */
  targy: function (i, db, resz, lent) { return (resz ? KPC_ESTE : KPC_TARGYAK).targy(i + 1, lent); },
  rak: function (targy, TR, a) { if (a.resz) return targy(7) + targy(2) + TR.kozep + targy(6) + targy(4) + targy(1) + targy(3) + targy(5) + targy(0) + TR.elol;
    return targy(7) + targy(0) + targy(2) + targy(6) + targy(4) + targy(3) + targy(1) + targy(5) + TR.elol; },
  get defs() { return KPC_RAJZ.defs() + KPC_ESTE.defs; }   /* a színátmenetek rajzolás közben gyűlnek */
});
})();
