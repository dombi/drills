/* ============ 6j5c) 🏰 ZÁSZLÓTEREM — a Matekász-kastély 1. terme, a „Mindet kirakom” pálya mini világa (1. kód-kör, 2026-12-18) ============
   Rajzterv: terv/kastely-zaszloterem-rajzterv.html (✅ mind a 3 döntés A); a rajz a ZT_RAJZ készletből (kastely-rajz.js), változatlan formákkal.
   A VÁZ a Lámpásházé (babhaz.js, BH_HAZ.zaszloterem). ELTÉRÉS (jóváhagyva): a terem 2400 × 720-as, a kép egy ablakot mutat belőle, és az
   épülő tárgyhoz megy (ztCam). A vázhoz adott számok (hova, lebeg, uni) már az ablak koordinátái, ezért a váz nem változott.
   MARADANDÓ: 8 tárgy × 5 elem; ebben a körben az 1.: ① a címerpajzs (pajzs · szegély · unikornis-alak · korona · ragyogás). max = ennyi van kész.
   Lakó nincs; mozog: láng, porszemek, a pajzs ragyogása, csillanás. A hátralévő nem látszik (sem üres hely, sem szám). */
TA_HAZ.zaszlofal = "zaszloterem";
var ZT_NEV = ["a címerpajzs"];
/* két ablak: laptop és 📱 telefon, álló (dy: a terem lejjebb ül, fölötte a fal és a boltív folytatódik) */
var ZT_ELR = { teljes: { w: 1200, h: 720, dy: 0, uni: [215, 694, 1.02], fekszik: [640, 690] }, keskeny: { w: 480, h: 900, dy: 130, uni: [84, 850, .74], fekszik: [270, 846] } };
var ZT_LEBEG = { teljes: [172, 330, 210], keskeny: [240, 610, 170] };
function ztElr(L) { return ZT_ELR[L && L.bhKesk ? "keskeny" : "teljes"]; }
function ztLakott() { return taLakas("zaszlofal").lakott; }
function ztTargy() { return Math.min(ZT_NEV.length - 1, ztLakott()); }   /* az épülő (vagy az utoljára kész) tárgy */
function ztCam(L) { var E = ztElr(L); return Math.max(0, Math.min(2400 - E.w, ZT_RAJZ.HELYE[ztTargy() + 1][0] - E.w / 2)); }
function ztHova(L) { var E = ztElr(L), R = ZT_RAJZ.HELYE[ztTargy() + 1]; return [R[0] - ztCam(L), R[1] + E.dy, R[2]]; }
/* egy tárgy: d = az 5 elem rajza · z = hátulról előre milyen sorrendben · elol = ami a kész tárgyon még csillan (2. kör: ide jön a többi hét) */
function ztDarabok(i) {
  var D = ZT_RAJZ.cimer();
  return { d: [D[0], D[1], D[2], D[3], D[4]], z: [4, 0, 1, 2, 3], elol: D.csillag };
}
function ztDarabSzam(L) { return Math.min(5, Math.max(0, J.allomasIdx - 1) + (L.zfAll && L.bhUj ? 1 : 0)); }   /* az új elem csak az állomás végén jelenik meg */
function ztSzoba(L) {
  var E = ztElr(L), lak = ztLakott(), tele = lak >= ZT_NEV.length, cam = ztCam(L), TR = ZT_RAJZ.terem();
  var d = tele ? 0 : (L.bhVege ? 5 : ztDarabSzam(L)), hely = !!L.bhHelyre && !tele && d > 0, uj = !!L.bhUj && !tele;
  var s = '<g transform="translate(' + -cam + ' ' + E.dy + ')">' + TR.hatul;
  for (var i = 0; i < ZT_NEV.length; i++) {
    var db = i < lak ? 5 : i === lak ? d : 0; if (!db) continue;
    var D = ztDarabok(i), R = ZT_RAJZ.HELYE[i + 1], b = "";
    D.z.forEach(function (j) {
      if (j >= db) return;
      var friss = i === lak && j === db - 1;
      b += friss && hely ? '<g class="bh-hely" opacity=".25">' + D.d[j] + '</g>' : friss && uj ? '<g class="bh-uj">' + D.d[j] + '</g>' : D.d[j];
    });
    if (db === 5 && !hely) b += D.elol;
    s += '<g transform="translate(' + R[0] + ' ' + R[1] + ') scale(' + R[2] + ')">' + b + '</g>';
  }
  s += TR.elol + ZT_RAJZ.pihek(16, cam + 40, E.w - 80, 160, 400) + '</g>';
  if (hely) s += '<g class="bh-lebego"><circle r="' + (L.bhKesk ? 105 : 135) + '" fill="url(#bh-feny)" class="ta-ragyog"/><g class="bh-lebeg"><g class="bh-lebego-in">' + ztDarabok(lak).d[d - 1] + '</g></g></g>';
  s += '<g class="bh-uni" transform="translate(' + E.uni[0] + ' ' + E.uni[1] + ')" pointer-events="none"><g class="bh-uni-irany">' + unikornisSVG("bh-uni", LENYEK[mentes.leny], E.uni[2], P().oltozet) + '</g></g>';
  return TA_DEFS + TA_CSS + BH_CSS + ZT_RAJZ.defs() + s;   /* a színátmenetek a rajzolás közben gyűlnek: a defs a végén készül */
}
BH_HAZ.zaszloterem = {
  lakott: ztLakott, elr: ztElr, szoba: ztSzoba, max: ZT_NEV.length,
  keret: function (L) { var h = ztHova(L); return L.bhKesk ? [h[0] - 150, h[1] - 190, 300, 480] : [h[0] - 330, h[1] - 180, 660, 390]; },   /* ráközelítés: a fülke fala */
  hova: ztHova, lebeg: ZT_LEBEG, lebegX: 1.15, nev: ZT_NEV, nyit: "Kinyílt a toronyajtó!", kulcs: function (L) { return !!L.zfAll; }, fejFlip: false };
