/* ============ 6j5c2) 💃 BÁLTEREM — a Matekász-kastély 2. terme, a „Számold ki, hányféle!” pálya mini világa (1. kód-kör, 2026-12-19) ============
   Rajzterv: terv/kastely-balterem-rajzterv.html (✅). A rajz a BT_RAJZ készletből, a váz a termek közös váza (kastely-terem.js).
   MARADANDÓ: most 1 tárgy, 5 darab: a nagy csillár (lánc, aranykarok, kristályok, gyertyák, felragyog). Az 5. darabtól az egész terem ragyog.
   A hátralévő nem látszik (sem üres hely, sem szám). Új tárgy: a BT_RAJZ-ba a rajza, ide a neve, a helye és a max. */
TA_HAZ.balterem = "balterem";
var BT_NEV = ["a csillár"];
var BT_ELR = { teljes: { w: 1200, h: 720, dy: 0, uni: [250, 694, 1.02], fekszik: [420, 690] }, keskeny: { w: 480, h: 900, dy: 130, uni: [84, 850, .74], fekszik: [270, 846] } };
var BT_LEBEG = { teljes: { 0: [215, 350, 210] }, keskeny: { 0: [240, 690, 190] } };
/* 📱 egyben nézve a terem alacsonyabb a képernyőnél: az ég fölfelé, a padló lefelé folytatódik */
var BT_SZEL = '<path d="M-500 -3000H2900V-418H-500Z" fill="#a9c8f0"/><path d="M-500 1148H2900V4000H-500Z" fill="#cdbfe0"/>';
BH_HAZ.balterem = kastelyTerem({
  haz: "balterem", palya: "balterem", max: 1, egeszTol: 2, nevek: BT_NEV, nyit: "", elr: BT_ELR, uni: {}, lebeg: BT_LEBEG, defs: BT_RAJZ.defs,
  helye: function () { return BT_RAJZ.BHELY; }, terem: BT_RAJZ.terem, szel: function () { return BT_SZEL; },
  /* a csillár darabjai több rétegben állnak: a hátsó gyertyák a karok mögé, a lángok legelőre kerülnek. Egy darab = egy rajz, ezért a 4. darabhoz
     a hátsó gyertyák is tartoznak, az 5.-hez a hátsó és az első lángok (elol) */
  targy: function () { var D = BT_RAJZ.csillar(); return { d: [D[0], D[1], D[2], D.hatgy + D[3], D[4]], z: [4, 0, 3, 1, 2], elol: D.langH + D.lang }; },
  rak: function (targy, TR, a) { return BT_RAJZ.feny(a.lak > 0 || (a.d === 5 && !a.hely)) + TR.elol + targy(0); }
});
