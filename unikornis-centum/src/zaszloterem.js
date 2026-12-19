/* ============ 6j5c) 🏰 ZÁSZLÓTEREM — a Matekász-kastély 1. terme, a „Mindet kirakom” pálya mini világa (1–3. kód-kör, 2026-12-19) ============
   Rajzterv: terv/kastely-zaszloterem-rajzterv.html (✅ mind a 3 döntés A); a rajz a ZT_RAJZ és a ZT_TARGYAK készletből, változatlan formákkal.
   A VÁZ a Lámpásházé (babhaz.js, BH_HAZ.zaszloterem). ELTÉRÉS (jóváhagyva): a terem 2400 × 720-as, a kép egy ablakot mutat belőle, és az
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
var ZT_DB = 8, ZT_MAX = 16;   /* tárgy egy részben · a két részben együtt */
/* két ablak: laptop és 📱 telefon, álló (dy: a terem lejjebb ül, fölötte a fal és a boltív folytatódik) */
var ZT_ELR = { teljes: { w: 1200, h: 720, dy: 0, uni: [215, 694, 1.02], fekszik: [640, 690] }, keskeny: { w: 480, h: 900, dy: 130, uni: [84, 850, .74], fekszik: [270, 846] } };
/* hol lebeg az új darab ([x, y, legnagyobb méret]), és hol áll / fekszik az unikornis: tárgyanként, hogy az épülő tárgyat ne takarja */
var ZT_LEBEG = { teljes: { 0: [172, 330, 210], 3: [640, 330, 210], 4: [930, 330, 210], 5: [350, 330, 190], 6: [330, 330, 210], 7: [900, 330, 210], 8: [760, 320, 190] },
                 keskeny: { 0: [240, 610, 170], 3: [240, 230, 170], 4: [240, 230, 170], 5: [370, 820, 130], 6: [370, 820, 130], 7: [300, 760, 150], 8: [240, 230, 160] } };
var ZT_UNI = { 2: [[215, 694], [370, 692]], 3: [[760, 694], [500, 690]], 4: [[215, 694], [860, 690]], 5: [[215, 694], [400, 692]], 6: [[330, 694], [400, 696]], 7: [[840, 694], [690, 690]], 8: [[640, 694], [520, 690]] };   /* laptop: [áll, fekszik] */
function ztLakott() { return taLakas("zaszlofal").lakott; }
/* az épülő tárgy; ha mind kész, minden állomásnál másikhoz megy a kép */
function ztTargy() { var l = ztLakott(); return l < ZT_MAX ? l % ZT_DB : Math.max(0, (J ? J.allomasIdx : 1) - 1) % ZT_DB; }   /* a részen belül, 0–7 */
/* melyik rész látszik (0, 1), hány kész tárgy van benne, és hol vannak a tárgyai */
function ztResz(L) { return ztLakott() >= ZT_DB && !(L && L.ztMasik) ? 1 : 0; }
function ztKesz(L) { return Math.min(ZT_DB, ztLakott() - ZT_DB * ztResz(L)); }
function ztHelye(L) { return ztResz(L) ? ZT_RAJZ.HELYE2 : ZT_RAJZ.HELYE; }
function ztElr(L) {
  var E = ZT_ELR[L && L.bhKesk ? "keskeny" : "teljes"], U = L && !L.bhKesk && ZT_UNI[ztTargy() + 1]; if (!U) return E;
  return ztResz(L) ? { w: E.w, h: E.h, dy: E.dy, uni: [E.w - U[0][0], U[0][1], E.uni[2]], fekszik: [E.w - U[1][0], U[1][1]] } :   /* a 2. rész tükrözött */
    { w: E.w, h: E.h, dy: E.dy, uni: [U[0][0], U[0][1], E.uni[2]], fekszik: U[1] };
}
function ztLebeg(m) { var p = ZT_LEBEG[m][ztTargy() + 1] || ZT_LEBEG[m][0]; return m === "teljes" && ztResz() ? [1200 - p[0], p[1], p[2]] : p; }
function ztKam(i, w, L) { return Math.max(0, Math.min(2400 - w, ztHelye(L)[i + 1][0] - w / 2)); }   /* hol a kép bal széle, ha az i. tárgyat nézzük */
function ztCam(L) { return ztKam(ztTargy(), ztElr(L).w, L); }
function ztHova(L) { var E = ztElr(L), R = ztHelye(L)[ztTargy() + 1]; return [R[0] - ztCam(L), R[1] + E.dy, R[2]]; }
/* egy tárgy: d = az 5 elem rajza · z = hátulról előre milyen sorrendben · elol = ami a kész tárgyon még csillan */
function ztDarabok(i) {
  if (i) { var T = ZT_TARGYAK(i + 1); return { d: T.d, z: T.sor, elol: T.elo || "" }; }
  var D = ZT_RAJZ.cimer();
  return { d: [D[0], D[1], D[2], D[3], D[4]], z: [4, 0, 1, 2, 3], elol: D.csillag };
}
function ztDarabSzam(L) { return Math.min(5, Math.max(0, J.allomasIdx - 1) + (L.zfAll && L.bhUj ? 1 : 0)); }   /* az új elem csak az állomás végén jelenik meg */
/* 📱 egyben nézve a terem alacsonyabb a képernyőnél: a fal és a padló fölül-alul lágyan folytatódik */
var ZT_SZEL = '<defs><linearGradient id="zt-szel-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe4d6"/><stop offset="1" stop-color="#efe4d6" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="zt-szel-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a878" stop-opacity="0"/><stop offset="1" stop-color="#d9a878"/></linearGradient></defs>' +
  '<path d="M-500 -3000H2900V-400H-500Z" fill="#efe4d6"/><path d="M-500 -402H2900V-60H-500Z" fill="url(#zt-szel-f)"/><path d="M-500 800H2900V1142H-500Z" fill="url(#zt-szel-a)"/><path d="M-500 1140H2900V4000H-500Z" fill="#d9a878"/>';
function ztSzoba(L) {
  var resz = ztResz(L), E = ztElr(L), lak = ztKesz(L), tele = lak >= ZT_DB, cam = ztCam(L), H = ztHelye(L);
  ZT_RAJZ.szinek(resz); var TR = ZT_RAJZ.terem(resz);
  var d = tele ? 0 : (L.bhVege ? 5 : ztDarabSzam(L)), hely = !!L.bhHelyre && !tele && d > 0, uj = !!L.bhUj && !tele;
  var targy = function (i) {
    var db = i < lak ? 5 : i === lak ? d : 0; if (!db) return "";
    var D = ztDarabok(i), R = H[i + 1], b = "";
    D.z.forEach(function (j) {
      if (j >= db) return;
      var friss = i === lak && j === db - 1;
      b += friss && hely ? '<g class="bh-hely" opacity=".25">' + D.d[j] + '</g>' : friss && uj ? '<g class="bh-uj">' + D.d[j] + '</g>' : D.d[j];
    });
    if (db === 5 && !(i === lak && hely)) b += D.elol;
    return '<g transform="translate(' + R[0] + ' ' + R[1] + ') scale(' + R[2] + ')">' + b + '</g>';
  };
  L.ztKam = cam;
  var T = ztTranszf(L), s = '<g class="zt-terem" style="transform:' + T[0] + '">' + TR.hatul + (L.bhKesk ? (resz ? ZT_SZEL.replace(/#d9a878/g, "#cfa9a0") : ZT_SZEL) : "");
  if (lak > 1 || (lak === 1 && d === 5 && !hely)) s += ZT_RAJZ.szinfolt(H[2][0] + 190, 668);   /* a kész üvegablak színes fénye a padlón */
  s += targy(1) + targy(6) + targy(2) + targy(7) + TR.elol + targy(4) + targy(0) + targy(3) + targy(5);
  s += ZT_RAJZ.pihek(16, cam + 40, E.w - 80, 160, 400) + '</g>';
  s += '<g class="zt-uni" style="transform:' + T[1] + '"><g class="bh-uni" transform="translate(' + E.uni[0] + ' ' + E.uni[1] + ')" pointer-events="none"><g class="bh-uni-irany">' + unikornisSVG("bh-uni", LENYEK[mentes.leny], E.uni[2], P().oltozet) + '</g></g></g>';
  if (hely) s += '<g class="bh-lebego"' + (L.ztEgesz ? ' visibility="hidden"' : '') + '><circle r="' + (L.bhKesk ? 105 : 135) + '" fill="url(#bh-feny)" class="ta-ragyog"/><g class="bh-lebeg"><g class="bh-lebego-in">' + ztDarabok(lak).d[d - 1] + '</g></g></g>';
  s += '<g class="zt-nyilak">' + (L.bhHelyre || L.ztNezelod ? ztNyilak(L) : "") + '</g>';
  ZT_RAJZ.szinek(0);
  return TA_DEFS + TA_CSS + BH_CSS + ZT_RAJZ.defs() + s;   /* a színátmenetek a rajzolás közben gyűlnek: a defs a végén készül */
}
/* ── körülnézés: lapozás a kész tárgyak között, és az egész terem egyben ── */
/* hol a terem és az unikornis: közelről (ablak) vagy egyben. Az unikornis az ablak koordinátáiban áll, ezért a teremmel együtt kicsinyedik */
function ztTranszf(L) {
  var E = ztElr(L); if (!L.ztEgesz) return ["translate(" + -L.ztKam + "px," + E.dy + "px) scale(1)", "translate(0px,0px) scale(1)"];
  var k = E.w / 2400, y = (E.h - 720 * k) / 2;
  return ["translate(0px," + y + "px) scale(" + k + ")", "translate(" + ztCam(L) * k + "px," + (y - E.dy * k) + "px) scale(" + k + ")"];
}
function ztVanKesz() { return ztLakott() > 0; }   /* van-e már mit egyben megnézni */
function ztKovKam(L, irany) {   /* a legközelebbi megálló balra / jobbra: a kész tárgyak és az épülő; null: arra nincs */
  var w = ztElr(L).w, lak = ztKesz(L), leg = null, i, k;
  for (i = 0; i <= Math.min(lak, ZT_DB - 1); i++) { k = ztKam(i, w, L); if ((k - L.ztKam) * irany > 90 && (leg == null || (k - leg) * irany < 0)) leg = k; }
  return leg;
}
function ztNyilak(L) {
  var E = ztElr(L);
  return (L.ztEgesz ? [] : [-1, 1]).map(function (ir) {
    if (ztKovKam(L, ir) == null) return "";
    return '<g class="zt-lapoz" data-ir="' + ir + '" transform="translate(' + (ir < 0 ? 46 : E.w - 46) + ' ' + E.h * .5 + ') scale(' + ir + ' 1)"><circle r="40" fill="transparent"/><circle r="29" fill="#fffaf0" stroke="#c9a24f" stroke-width="4"/><path d="M-6 -13 L9 0 L-6 13" fill="none" stroke="#5a3f66" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>';
  }).join("") + (ztVanKesz() ? ztNagyito(L, E) : "") + (ztLakott() >= ZT_DB ? ztMasikGomb(L, E) : "");
}
function ztNagyito(L, E) {   /* nagyító jellel és szóval: „Egész terem” ⇄ „Közelebb” */
  var w = L.ztEgesz ? 158 : 188;
  return '<g class="zt-nagyito" transform="translate(' + (E.w - w / 2 - 14) + ' ' + (L.bhKesk ? 100 : 44) + ')"><rect x="' + -w / 2 + '" y="-25" width="' + w + '" height="50" rx="25" fill="#fffaf0" stroke="#c9a24f" stroke-width="4"/><g transform="translate(' + (-w / 2 + 29) + ' -2)" fill="none" stroke="#5a3f66" stroke-width="4" stroke-linecap="round"><circle r="10"/><path d="M7.5 7.5 L14 14 M-4.5 0 H4.5' + (L.ztEgesz ? ' M0 -4.5 V4.5' : '') + '"/></g><text x="20" y="7.5" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="21" fill="#5a3f66">' + (L.ztEgesz ? "Közelebb" : "Egész terem") + '</text></g>';
}
function ztMasikGomb(L, E) {   /* kis kapu és szó: „Az első terem” ⇄ „Az új terem” */
  return '<g class="zt-masik" transform="translate(' + (E.w - 118) + ' ' + (L.bhKesk ? 160 : 104) + ')"><rect x="-104" y="-25" width="208" height="50" rx="25" fill="#fffaf0" stroke="#c9a24f" stroke-width="4"/><path d="M-86 14 V-2 C-86 -11 -79 -15 -74 -17 C-69 -15 -62 -11 -62 -2 V14Z M-74 -16 V14" fill="none" stroke="#5a3f66" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/><text x="20" y="7.5" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="21" fill="#5a3f66">' + (L.ztMasik ? "Az új terem" : "Az első terem") + '</text></g>';
}
function ztAtmegy(L, masik) {   /* a másik rész képe: újra kell rajzolni; a lebegő darab elemeit a váz újra megkeresi (bhUjra) */
  L.ztMasik = masik; L.ztEgesz = masik; L.bhReteg._kulcs = ""; bhVilagRajz(L);
  if (!masik && L.bhHelyre && L.bhUjra) L.bhUjra();
}
function ztMegy(L, kam) {
  L.ztKam = kam; ztAllit(L);
}
function ztAllit(L) {   /* a kép a mostani nézet szerint (a CSS-átmenet viszi oda) */
  var r = L.bhReteg, t = r.querySelector(".zt-terem"), u = r.querySelector(".zt-uni"), n = r.querySelector(".zt-nyilak"), b = r.querySelector(".bh-lebego"), T = ztTranszf(L); if (!t) return;
  t.style.transform = T[0];
  if (u) u.style.transform = T[1];   /* lapozáskor az unikornis is jön: együtt sétálnak */
  if (b) b.setAttribute("visibility", L.ztEgesz ? "hidden" : "visible");
  if (n) n.innerHTML = L.ztNezelod || L.bhHelyre ? ztNyilak(L) : "";
}
function ztNezelod(L, sz) { L.ztNezelod = true; L.ztEgesz = ztVanKesz() && (sz !== BH_TOVABB || !!L.bhVege || ztLakott() >= ZT_MAX); ztAllit(L); }
function ztHaza(L) { L.ztNezelod = false; if (L.ztMasik) ztAtmegy(L, false); L.ztEgesz = false; ztMegy(L, ztCam(L)); var n = L.bhReteg.querySelector(".zt-nyilak"); if (n) n.innerHTML = ""; }
/* a réteg kattintásai előbb ide jönnek: a nyíl lapoz, a nagyító vált. „Tedd a helyére!” közben az egész termen bárhová koppintva a kép visszamegy az
   épülő tárgyhoz; a lerakás és a továbblépés előtt is (ztHaza, a váz hívja) */
function ztLapoz(e) {
  if (!JL || JL.bhHaz !== "zaszloterem" || !(JL.bhHelyre || JL.ztNezelod)) return;
  var n = e.target.closest && e.target.closest(".zt-lapoz"), g = e.target.closest && e.target.closest(".zt-nagyito");
  if (n) { e.stopImmediatePropagation(); var k = ztKovKam(JL, +n.getAttribute("data-ir")); if (k != null) { hangGomb(); ztMegy(JL, k); } return; }
  if (e.target.closest && e.target.closest(".zt-masik")) { e.stopImmediatePropagation(); hangGomb(); ztAtmegy(JL, !JL.ztMasik); return; }
  if (JL.ztMasik && !g && !JL.ztNezelod) { e.stopImmediatePropagation(); hangGomb(); ztAtmegy(JL, false); return; }   /* „Tedd a helyére!” közben: vissza az épülő tárgyhoz */
  if (g || (JL.ztEgesz && !JL.ztNezelod)) { e.stopImmediatePropagation(); hangGomb(); JL.ztEgesz = !JL.ztEgesz; ztMegy(JL, ztCam(JL)); }
}
BH_HAZ.zaszloterem = {
  lakott: ztLakott, elr: ztElr, max: ZT_MAX,
  szoba: function (L) { if (L.bhReteg && !L.bhReteg._zt) { L.bhReteg._zt = true; L.bhReteg.addEventListener("click", ztLapoz, true); } return ztSzoba(L); },
  keret: function (L) {   /* ráközelítés: az épülő tárgy fölötti fal */
    var h = ztHova(L), E = ztElr(L), w = L.bhKesk ? 300 : 660;
    return [Math.max(0, Math.min(E.w - w, h[0] - w / 2)), (L.bhKesk ? 66 : 76) + E.dy, w, L.bhKesk ? 480 : 390];
  },
  hova: ztHova, lebeg: { get teljes() { return ztLebeg("teljes"); }, get keskeny() { return ztLebeg("keskeny"); } }, lebegX: 1.15, varKopp: true, nezelod: ztNezelod, haza: ztHaza,
  nev: ZT_NEV.concat(ZT_NEV), nyit: "Kinyílt a toronyajtó!", kulcs: function (L) { return !!L.zfAll + "|" + !!L.ztMasik; }, fejFlip: false };
