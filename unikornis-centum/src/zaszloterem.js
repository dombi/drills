/* ============ 6j5c) 🏰 ZÁSZLÓTEREM — a Matekász-kastély 1. terme, a „Mindet kirakom” pálya mini világa (1–3. kód-kör, 2026-12-19) ============
   Rajzterv: terv/kastely-zaszloterem-rajzterv.html (✅ mind a 3 döntés A); a rajz a ZT_RAJZ és a ZT_TARGYAK készletből, változatlan formákkal.
   A VÁZ a termek közös váza (kastely-terem.js), alatta a Lámpásházé (babhaz.js, BH_HAZ.zaszloterem). ELTÉRÉS (jóváhagyva): a terem 2400 × 720-as, a kép egy ablakot mutat belőle, és az
   épülő tárgyhoz megy (ztCam). A vázhoz adott számok (hova, lebeg, uni) már az ablak koordinátái, ezért a váz nem változott.
   MARADANDÓ: 8 tárgy × 5 elem: ① címerpajzs ② üvegablak ③ kandalló ④ páncél ⑤ trónszék ⑥ asztal ⑦ falikárpit ⑧ toronyajtó (kinyílik).
   2. RÉSZ az ajtó mögött: ugyanez a 8 tárgy más színekkel, tükrözött elrendezésben (rajzterv ③). 16 után nem épül új, a fal játszható marad.
   A 2. részből vissza lehet nézni az elsőbe („Az első terem” gomb, ztMasik): amit a gyerek ott épített, nem tűnik el.
   KÖRÜLNÉZÉS (ztLapoz), amíg a kép a gyerekre vár („Koppints…”, „Tedd a helyére!”): a nyilakkal a már kész tárgyakhoz lehet átnézni (ami még
   nincs meg, arra nem mutat nyíl), az „Egész terem” gombbal egyben látszik a terem (a producer, 2026-12-19: „nem látja, mit épített, csak egy
   részét”). Belépéskor és egy tárgy elkészültekor magától is egyben látszik, ha már van kész tárgy; a koppintás visz közel (ztHaza).
   Lakó nincs; mozog: lángok, porszemek, ragyogás, csillanás, rojtok, tollbokréta, zászló. A hátralévő nem látszik (sem üres hely, sem szám). */
TA_HAZ.zaszlofal = "zaszloterem";
var ZT_NEV = ["a címerpajzs", "a színes üvegablak", "a kandalló", "a lovagi páncél", "a trónszék", "az ünnepi asztal", "a falikárpit", "a toronyajtó"];
/* két ablak: laptop és 📱 telefon, álló (dy: a terem lejjebb ül, fölötte a fal és a boltív folytatódik) */
var ZT_ELR = { teljes: { w: 1200, h: 720, dy: 0, uni: [215, 694, 1.02], fekszik: [640, 690] }, keskeny: { w: 480, h: 900, dy: 130, uni: [84, 850, .74], fekszik: [270, 846] } };
/* hol lebeg az új darab ([x, y, legnagyobb méret]), és hol áll / fekszik az unikornis: tárgyanként, hogy az épülő tárgyat ne takarja */
var ZT_LEBEG = { teljes: { 0: [172, 330, 210], 3: [640, 330, 210], 4: [930, 330, 210], 5: [350, 330, 190], 6: [330, 330, 210], 7: [900, 330, 210], 8: [760, 320, 190] },
                 keskeny: { 0: [240, 610, 170], 3: [240, 230, 170], 4: [240, 230, 170], 5: [370, 820, 130], 6: [370, 820, 130], 7: [300, 760, 150], 8: [240, 230, 160] } };
var ZT_UNI = { 2: [[215, 694], [370, 692]], 3: [[760, 694], [500, 690]], 4: [[215, 694], [860, 690]], 5: [[215, 694], [400, 692]], 6: [[330, 694], [400, 696]], 7: [[840, 694], [690, 690]], 8: [[640, 694], [520, 690]] };   /* laptop: [áll, fekszik] */
/* 📱 egyben nézve a terem alacsonyabb a képernyőnél: a fal és a padló fölül-alul lágyan folytatódik */
var ZT_SZEL = '<defs><linearGradient id="zt-szel-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe4d6"/><stop offset="1" stop-color="#efe4d6" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="zt-szel-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a878" stop-opacity="0"/><stop offset="1" stop-color="#d9a878"/></linearGradient></defs>' +
  '<path d="M-500 -3000H2900V-400H-500Z" fill="#efe4d6"/><path d="M-500 -402H2900V-60H-500Z" fill="url(#zt-szel-f)"/><path d="M-500 800H2900V1142H-500Z" fill="url(#zt-szel-a)"/><path d="M-500 1140H2900V4000H-500Z" fill="#d9a878"/>';
BH_HAZ.zaszloterem = kastelyTerem({
  haz: "zaszloterem", palya: "zaszlofal", max: 16, nevek: ZT_NEV.concat(ZT_NEV), nyit: "Kinyílt a toronyajtó!", elr: ZT_ELR, uni: ZT_UNI, lebeg: ZT_LEBEG,
  helye: function (r) { return r ? ZT_RAJZ.HELYE2 : ZT_RAJZ.HELYE; }, terem: ZT_RAJZ.terem,
  szel: function (r) { return r ? ZT_SZEL.replace(/#d9a878/g, "#cfa9a0") : ZT_SZEL; },
  /* egy tárgy: d = az 5 elem rajza · z = hátulról előre milyen sorrendben · elol = ami a kész tárgyon még csillan */
  targy: function (i) {
    if (i) { var T = ZT_TARGYAK(i + 1); return { d: T.d, z: T.sor, elol: T.elo || "" }; }
    var D = ZT_RAJZ.cimer();
    return { d: [D[0], D[1], D[2], D[3], D[4]], z: [4, 0, 1, 2, 3], elol: D.csillag };
  },
  rak: function (targy, TR, a) {   /* a kész üvegablak színes fénye a padlón */
    return (a.lak > 1 || (a.lak === 1 && a.d === 5 && !a.hely) ? ZT_RAJZ.szinfolt(a.H[2][0] + 190, 668) : "") +
      targy(1) + targy(6) + targy(2) + targy(7) + TR.elol + targy(4) + targy(0) + targy(3) + targy(5);
  } });
