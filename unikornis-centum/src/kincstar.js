/* ============ 6j5c5) 💰 KINCSTÁR — a Matekász-kastély 4. terme, a számjegyes pálya mini világa (1. kód-kör, 2027-01-02) ============
   Tervek (✅ mind): terv/kastely-kincstar-tervlap.html, -stilusminta.html, -rajzterv.html. A rajz a KIN_TARGYAK és a KIN_RAJZ készletből, a váz a termek közös
   váza (kastely-terem.js), a feladat képe: szamasztal.js, a feladatok: szamjegy.js, a hangja: kincstar-hang.js. Kifelé csak a BH_HAZ.kincstar és a TA_HAZ.kincstar.
   MARADANDÓ, tárgyanként 5 darab: ① óriás számzáras kincsesláda ② aranymérleg (kész) · ③ koronás üvegvitrin ④ drágakőfa ⑤ pénzverő gép ⑥ alvó aranysárkány
   ⑦ zenélő ékszerdoboz ⑧ kerek páncélajtó (a következő kód-körökben; akkor a max nő). A hátralévő nem látszik. */
(function () {
var NEV = ["a kincsesláda", "az aranymérleg", "a koronás vitrin", "a drágakőfa", "a pénzverő gép", "az aranysárkány", "az ékszerdoboz", "a páncélajtó"];
var ELR = { teljes: { w: 1200, h: 720, dy: 0, uni: [250, 694, 1.02], fekszik: [420, 690] }, keskeny: { w: 480, h: 900, dy: 130, uni: [84, 850, .74], fekszik: [270, 846] } };
/* hol lebeg az új darab, és hol áll az unikornis: tárgyanként, hogy az épülő és a szomszéd tárgyat ne takarja */
var LEBEG = { teljes: { 0: [215, 350, 210], 2: [930, 330, 200] }, keskeny: { 0: [240, 300, 180], 2: [240, 300, 170] } };
var UNI = { 2: [[930, 694], [820, 690]] };
TA_HAZ.kincstar = "kincstar";
BH_HAZ.kincstar = kastelyTerem({
  haz: "kincstar", palya: "kincstar", max: 2, egeszTol: 2, szinek: {}, nevek: NEV, nyit: "", elr: ELR, uni: UNI, lebeg: LEBEG, lebegX: 1.6, keszHang: function () { KINHANG.szol("veg"); },
  helye: function () { return KIN_TARGYAK.HELYE; }, terem: function () { return KIN_TARGYAK.terem(); }, szel: function () { return ""; },   /* a kifutó fal a KIN_TARGYAK.terem része */
  targy: function (i, db, resz, lent) { return KIN_TARGYAK.targy(i + 1, lent); },
  rak: function (targy, TR) { return targy(7) + targy(2) + targy(3) + targy(4) + targy(1) + targy(0) + targy(6) + targy(5) + TR.elol; },
  get defs() { return KPC_RAJZ.defs() + KIN_RAJZ.defs(); }   /* a színátmenetek rajzolás közben gyűlnek */
});
})();
