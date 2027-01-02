/* ============ 6j5a3) 🏰 KASTÉLYTEREM — a Matekász-kastély termeinek KÖZÖS váza (2026-12-19, a zaszloterem.js-ből kiemelve) ============
   Egy terem = kastelyTerem(C), a visszakapott leíró a BH_HAZ[C.haz] (babhaz.js). A terem 2400 × 720-as, a kép egy ablakot mutat belőle, és az
   épülő tárgyhoz megy (ztCam). Körülnézés (ztLapoz): nyilak a kész tárgyak között, „Egész terem” ⇄ „Közelebb”, „Az első terem” ⇄ „Az új terem”.
   C: { haz, palya, max: hány tárgy épül (16 = két rész), nevek, nyit, elr / uni / lebeg: elrendezések (a 2. rész a tükörképük; ahol az nem jó: lebeg2, uni2: ezek nincsenek tükrözve, a 0 az alap), szinek: a 2. rész saját színtáblája (ha nincs: a Zászlóteremé), masik: [„Az első terem”, „Az új terem”] felirat, egeszTol: hány kész tárgytól mutatja az egész termet, egeszNev: a gomb felirata (egeszNev2: a 2. részben), keret(L, a kép bal széle, elrendezés): hová közelít (ha nem az épülő tárgyra; null: mégis arra), helye(resz): { 1..8: [x, y, méret] },
     terem(resz): { hatul, elol }, targy(i, db: ennyi darabja van meg, resz, lent: az 5. darab is a helyén van-e): { d: [5 darab], z: rajzolási sorrend, elol, reteg?: [[darab 1–5, rajz], …] ha egy darab több rétegben áll }, rak(targy, TR, { lak, d, hely, H, resz }): a tárgyak hátulról
     előre, keszHang: a terem hangja, ha elkészült egy tárgy, szel(resz): 📱 fent és lent a folytatás, defs: saját színátmenetek } */
function kastelyTerem(C) {
var ZT_DB = 8, ZT_MAX = C.max;   /* tárgy egy részben · a két részben együtt */
function ztLakott() { return taLakott(C.palya); }
/* az épülő tárgy; ha mind kész, minden állomásnál másikhoz megy a kép */
function ztTargy() { var l = ztLakott(); return l < ZT_MAX ? l % ZT_DB : Math.max(0, (J ? J.allomasIdx : 1) - 1) % Math.min(ZT_DB, ZT_MAX); }   /* a részen belül, 0–7 */
/* melyik rész látszik (0, 1), hány kész tárgy van benne, és hol vannak a tárgyai */
function ztResz(L) { return ZT_MAX > ZT_DB && ztLakott() >= ZT_DB && !(L && L.ztMasik) ? 1 : 0; }   /* amíg a teremnek csak egy része van kész, mindig az látszik */
function ztKesz(L) { return Math.min(ZT_DB, ztLakott() - ZT_DB * ztResz(L)); }
function ztHelye(L) { return C.helye(ztResz(L)); }
function ztElr(L) {
  var E = C.elr[L && L.bhKesk ? "keskeny" : "teljes"], U = L && !L.bhKesk && (C.uni[ztTargy() + 1] || (C.uni2 && ztResz(L))); if (!U) return E;
  if (ztResz(L) && C.uni2) { U = C.uni2[ztTargy() + 1] || C.uni2[0]; return { w: E.w, h: E.h, dy: E.dy, uni: [U[0][0], U[0][1], E.uni[2]], fekszik: U[1] }; }
  return ztResz(L) ? { w: E.w, h: E.h, dy: E.dy, uni: [E.w - U[0][0], U[0][1], E.uni[2]], fekszik: [E.w - U[1][0], U[1][1]] } :   /* a 2. rész tükrözött */
    { w: E.w, h: E.h, dy: E.dy, uni: [U[0][0], U[0][1], E.uni[2]], fekszik: U[1] };
}
function ztLebeg(m) { var q = C.lebeg2 && ztResz() && (C.lebeg2[m][ztTargy() + 1] || C.lebeg2[m][0]); if (q) return q;   /* a 2. rész saját helye */
  var p = C.lebeg[m][ztTargy() + 1] || C.lebeg[m][0]; return m === "teljes" && ztResz() ? [1200 - p[0], p[1], p[2]] : p; }
function ztKam(i, w, L) { return Math.max(0, Math.min(2400 - w, ztHelye(L)[i + 1][0] - w / 2)); }   /* hol a kép bal széle, ha az i. tárgyat nézzük */
function ztCam(L) { return ztKam(ztTargy(), ztElr(L).w, L); }
function ztHova(L) { var E = ztElr(L), R = ztHelye(L)[ztTargy() + 1]; return [R[0] - ztCam(L), R[1] + E.dy, R[2]]; }
/* egy tárgy: d = az 5 elem rajza · z = hátulról előre milyen sorrendben · elol = ami a kész tárgyon még csillan */
function ztDarabok(i, db, resz, lent) { return C.targy(i, db, resz, lent); }
function ztDarabSzam(L) { return Math.min(5, Math.max(0, J.allomasIdx - 1) + ((L.zfAll || L.allKesz) && L.bhUj ? 1 : 0)); }   /* az új elem csak az állomás végén jelenik meg */
function ztSzoba(L) {
  var resz = ztResz(L), E = ztElr(L), lak = ztKesz(L), tele = lak >= ZT_DB || ztLakott() >= ZT_MAX, cam = ztCam(L), H = ztHelye(L);
  ZT_RAJZ.szinek(resz && C.szinek || resz); var TR = C.terem(resz);
  var d = tele ? 0 : (L.bhVege ? 5 : ztDarabSzam(L)), hely = !!L.bhHelyre && !tele && d > 0, uj = !!L.bhUj && !tele;
  var targy = function (i) {
    var db = i < lak ? 5 : i === lak ? d : 0; if (!db) return "";
    var D = ztDarabok(i, db, resz, db === 5 && !(i === lak && hely)), R = H[i + 1], b = "";
    D.z.forEach(function (j) {
      if (j >= db) return;
      var friss = i === lak && j === db - 1;
      b += friss && hely ? '<g class="bh-hely" opacity=".25">' + D.d[j] + '</g>' : friss && uj ? '<g class="bh-uj">' + D.d[j] + '</g>' : D.d[j];
    });
    if (D.reteg) {   /* egy darab több rétegben is állhat (a festmény kerete a család előtt és mögötte): a lerakandó darab helye egyben dereng */
      var kint = false; b = "";
      D.reteg.forEach(function (q) {
        var j = q[0] - 1, friss = i === lak && j === db - 1; if (j >= db) return;
        if (friss && hely) { if (!kint) b += '<g class="bh-hely" opacity=".25">' + D.d[j] + '</g>'; kint = true; } else b += friss && uj ? '<g class="bh-uj">' + q[1] + '</g>' : q[1];
      });
    }
    if (db === 5 && !(i === lak && hely)) b += D.elol;
    return '<g transform="translate(' + R[0] + ' ' + R[1] + ') scale(' + R[2] + ')">' + b + '</g>';
  };
  L.ztKam = cam;
  var T = ztTranszf(L), s = '<g class="zt-terem" style="transform:' + T[0] + '">' + TR.hatul + (L.bhKesk ? C.szel(resz) : "");
  s += C.rak(targy, TR, { lak: lak, d: d, hely: hely, H: H, resz: resz });
  s += ZT_RAJZ.pihek(16, cam + 40, E.w - 80, 160, 400) + '</g>';
  s += '<g class="zt-uni" style="transform:' + T[1] + '"><g class="bh-uni" transform="translate(' + E.uni[0] + ' ' + E.uni[1] + ')" pointer-events="none"><g class="bh-uni-irany">' + unikornisSVG("bh-uni", LENYEK[mentes.leny], E.uni[2], P().oltozet) + '</g></g></g>';
  if (hely) s += '<g class="bh-lebego"' + (L.ztEgesz ? ' visibility="hidden"' : '') + '><circle r="' + (L.bhKesk ? 105 : 135) + '" fill="url(#bh-feny)" class="ta-ragyog"/><g class="bh-lebeg"><g class="bh-lebego-in">' + ztDarabok(lak, d, resz, false).d[d - 1] + '</g></g></g>';
  s += '<g class="zt-nyilak">' + (L.bhHelyre || L.ztNezelod ? ztNyilak(L) : "") + '</g>';
  ZT_RAJZ.szinek(0);
  return TA_DEFS + TA_CSS + BH_CSS + ZT_RAJZ.defs() + (C.defs || "") + s;   /* a színátmenetek a rajzolás közben gyűlnek: a defs a végén készül */
}
/* ── körülnézés: lapozás a kész tárgyak között, és az egész terem egyben ── */
/* hol a terem és az unikornis: közelről (ablak) vagy egyben. Az unikornis az ablak koordinátáiban áll, ezért a teremmel együtt kicsinyedik */
function ztTranszf(L) {
  var E = ztElr(L); if (!L.ztEgesz) return ["translate(" + -L.ztKam + "px," + E.dy + "px) scale(1)", "translate(0px,0px) scale(1)"];
  var k = E.w / 2400, y = (E.h - 720 * k) / 2;
  return ["translate(0px," + y + "px) scale(" + k + ")", "translate(" + ztCam(L) * k + "px," + (y - E.dy * k) + "px) scale(" + k + ")"];
}
function ztVanKesz() { return ztLakott() >= (C.egeszTol || 1); }   /* van-e már mit egyben megnézni (egeszTol: hány kész tárgytól) */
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
  }).join("") + (ztVanKesz() ? ztNagyito(L, E) : "") + (ZT_MAX > ZT_DB && ztLakott() >= ZT_DB ? ztMasikGomb(L, E) : "");
}
function ztNagyito(L, E) {   /* nagyító jellel és szóval: „Egész terem” ⇄ „Közelebb” */
  var w = L.ztEgesz ? 158 : 188;
  return '<g class="zt-nagyito" transform="translate(' + (E.w - w / 2 - 14) + ' ' + (L.bhKesk ? 100 : 44) + ')"><rect x="' + -w / 2 + '" y="-25" width="' + w + '" height="50" rx="25" fill="#fffaf0" stroke="#c9a24f" stroke-width="4"/><g transform="translate(' + (-w / 2 + 29) + ' -2)" fill="none" stroke="#5a3f66" stroke-width="4" stroke-linecap="round"><circle r="10"/><path d="M7.5 7.5 L14 14 M-4.5 0 H4.5' + (L.ztEgesz ? ' M0 -4.5 V4.5' : '') + '"/></g><text x="20" y="7.5" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="21" fill="#5a3f66">' + (L.ztEgesz ? "Közelebb" : ztResz(L) && C.egeszNev2 || C.egeszNev || "Egész terem") + '</text></g>';
}
function ztMasikGomb(L, E) {   /* kis kapu és szó: „Az első terem” ⇄ „Az új terem” */
  return '<g class="zt-masik" transform="translate(' + (E.w - 118) + ' ' + (L.bhKesk ? 160 : 104) + ')"><rect x="-104" y="-25" width="208" height="50" rx="25" fill="#fffaf0" stroke="#c9a24f" stroke-width="4"/><path d="M-86 14 V-2 C-86 -11 -79 -15 -74 -17 C-69 -15 -62 -11 -62 -2 V14Z M-74 -16 V14" fill="none" stroke="#5a3f66" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/><text x="20" y="7.5" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="21" fill="#5a3f66">' + (C.masik || ["Az első terem", "Az új terem"])[L.ztMasik ? 1 : 0] + '</text></g>';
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
  if (!JL || JL.bhHaz !== C.haz || !(JL.bhHelyre || JL.ztNezelod)) return;
  var n = e.target.closest && e.target.closest(".zt-lapoz"), g = e.target.closest && e.target.closest(".zt-nagyito");
  if (n) { e.stopImmediatePropagation(); var k = ztKovKam(JL, +n.getAttribute("data-ir")); if (k != null) { hangGomb(); ztMegy(JL, k); } return; }
  if (e.target.closest && e.target.closest(".zt-masik")) { e.stopImmediatePropagation(); hangGomb(); ztAtmegy(JL, !JL.ztMasik); return; }
  if (JL.ztMasik && !g && !JL.ztNezelod) { e.stopImmediatePropagation(); hangGomb(); ztAtmegy(JL, false); return; }   /* „Tedd a helyére!” közben: vissza az épülő tárgyhoz */
  if (g || (JL.ztEgesz && !JL.ztNezelod)) { e.stopImmediatePropagation(); hangGomb(); JL.ztEgesz = !JL.ztEgesz; ztMegy(JL, ztCam(JL)); }
}
return {
  lakott: ztLakott, elr: ztElr, max: ZT_MAX,
  szoba: function (L) {   /* a réteg minden háznál ugyanaz, ezért a figyelőt teremenként kell rátenni (egy közös jelzővel csak az elsőnek megnyitott terem gombjai éltek) */
    var r = L.bhReteg, F = r && (r._zt || (r._zt = {}));
    if (F && !F[C.haz]) { F[C.haz] = true; r.addEventListener("click", ztLapoz, true); }
    return ztSzoba(L);
  },
  keret: function (L) {   /* ráközelítés: az épülő tárgy fölötti fal */
    var h = ztHova(L), E = ztElr(L), w = L.bhKesk ? 300 : 660;
    var k = C.keret && C.keret(L, ztCam(L), E); if (k) return k;
    return [Math.max(0, Math.min(E.w - w, h[0] - w / 2)), (L.bhKesk ? 66 : 76) + E.dy, w, L.bhKesk ? 480 : 390];
  },
  hova: ztHova, lebeg: { get teljes() { return ztLebeg("teljes"); }, get keskeny() { return ztLebeg("keskeny"); } }, lebegX: C.lebegX || 1.15, varKopp: true, nezelod: ztNezelod, haza: ztHaza,
  nev: C.nevek, nyit: C.nyit, kulcs: function (L) { return !!(L.zfAll || L.allKesz) + "|" + !!L.ztMasik; }, fejFlip: false, keszHang: C.keszHang };
}
