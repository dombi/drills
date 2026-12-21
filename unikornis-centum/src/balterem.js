/* ============ 6j5c2) 💃 BÁLTEREM — a Matekász-kastély 2. terme, a „Számold ki, hányféle!” pálya mini világa (1–3. kód-kör, 2026-12-21) ============
   Rajzterv: terv/kastely-balterem-rajzterv.html (✅). A rajz a BT_RAJZ készletből, a váz a termek közös váza (kastely-terem.js).
   MARADANDÓ: 8 tárgy × 5 darab: ① csillár (az 5. darabjától az egész terem ragyog) ② tükörfal ③ hárfa ④ rózsalugas ⑤ maszkos állvány
   ⑥ szökőkút ⑦ bársonyfüggöny ⑧ kertajtó (kinyílik).
   2. RÉSZ az ajtó mögött: kerti bál este (balterem-kert.js), ugyanez a 8 tárgy más színnel, méretben és fordított sorrendben. A hátralévő nem látszik
   (sem üres hely, sem szám). */
TA_HAZ.balterem = "balterem";
var BT_NEV = ["a csillár", "a tükörfal", "a zenélő hárfa", "a rózsalugas", "a maszkos állvány", "a szökőkút", "a bársonyfüggöny", "a kertajtó"];
var BT_ELR = { teljes: { w: 1200, h: 720, dy: 0, uni: [250, 694, 1.02], fekszik: [420, 690] }, keskeny: { w: 480, h: 900, dy: 130, uni: [84, 850, .74], fekszik: [270, 846] } };
var BT_LEBEG = { teljes: { 0: [215, 350, 210], 3: [618, 300, 170], 5: [880, 340, 210], 6: [950, 330, 200], 7: [950, 330, 200], 8: [885, 320, 165] }, keskeny: { 0: [240, 690, 190] } };
var BT_LEBEG2 = { teljes: { 8: [389, 300, 165] }, keskeny: {} };
var BT_UNI = { 4: [[560, 694], [560, 690]], 6: [[1030, 694], [1010, 690]], 7: [[1030, 694], [1010, 690]], 8: [[556, 694], [540, 690]] };   /* laptop: [áll, fekszik]; a lebegő darab és az unikornis ne álljon kész tárgy elé */
/* 📱 egyben nézve a terem alacsonyabb a képernyőnél: az ég fölfelé, a padló lefelé folytatódik */
var BT_SZEL = '<path d="M-500 -3000H2900V-418H-500Z" fill="#a9c8f0"/><path d="M-500 1148H2900V4000H-500Z" fill="#cdbfe0"/>';
BH_HAZ.balterem = kastelyTerem({
  haz: "balterem", palya: "balterem", max: 16, egeszTol: 2, nevek: BT_NEV.concat(BT_NEV), nyit: "Kinyílt a kertajtó!", masik: ["A bálterem", "A kert"], szinek: BT_KERT.szinek, elr: BT_ELR, uni: BT_UNI, lebeg: BT_LEBEG, lebeg2: BT_LEBEG2, defs: BT_RAJZ.defs + BT_TARGYAK.defs + BT_KERT.defs,
  helye: function (r) { return r ? BT_KERT.HELYE : BT_RAJZ.BHELY; }, terem: function (r) { return r ? BT_KERT.terem() : BT_RAJZ.terem(); }, szel: function (r) { return r ? BT_KERT.SZEL : BT_SZEL; },
  /* a csillár darabjai több rétegben állnak: a hátsó gyertyák a karok mögé, a lángok legelőre kerülnek. Egy darab = egy rajz, ezért a 4. darabhoz
     a hátsó gyertyák is tartoznak, az 5.-hez a hátsó és az első lángok (elol) */
  targy: function (i, db, resz, lent) {   /* db: hány darabja van meg (a függöny szárnyait a zsinór köti oldalra) */
    if (i === 7) { var A = BT_KERT.ajto(resz).d; return { d: A, z: lent ? [0, 4] : [0, 1, 2, 3, 4], elol: "" }; }   /* a nyitott ajtónál a csukott szárnyak eltűnnek */
    if (i) { var T = BT_TARGYAK(i + 1, db, resz); return { d: T.d, z: T.sor, elol: "" }; }
    var D = BT_RAJZ.csillar(); return { d: [D[0], D[1], D[2], D.hatgy + D[3], D[4]], z: [4, 0, 3, 1, 2], elol: D.langH + D.lang }; },
  rak: function (targy, TR, a) { return (a.resz ? "" : BT_RAJZ.feny(a.lak > 0 || (a.d === 5 && !a.hely))) + targy(1) + targy(6) + targy(3) + targy(7) + TR.elol + targy(0) + targy(2) + targy(4) + targy(5); }
});
