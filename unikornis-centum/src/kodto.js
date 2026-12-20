/* ============ 6k2g) 🌈 KÖDTÓ (Kanyargó utca, Tízes-lépegető → lepegeto) — a harmadik zug a közös zug-motoron (zug.js) ============
   Rajzterv: Matekos\allomasok-kanyargo-utca-4-zug-rajzterv.html, ③ (mind A, producer 12-11). Kint az utcán a kövek maradnak;
   a koppintásra nyíló belső fantasy: hajnali ködtó, lapos mohás ugrókövek a vízben, lebegő kövek, balra szikla a forrással.
   • A cél: a szivárvány íve épül (5 sáv, állomásonként egy). Minden kész sáv látszik; n = 0-nál halvány pára-ív dereng.
     Az új sáv a forrástól a túlsó kő felé rajzolódik ki.
   • Nincs lakó. A pálya végén a varázsalak felébred, és átsétál a szivárványon a túlsó kőre.
   • Rossz válasznál a legutóbb kész sáv (n = 0-nál a forrás vize) halkan megrezzen (nincs csúfolás).
   • Darabos mód: játékonként 1 holmi 5 darabból, örökre marad. 4 új (Tavirózsa-tutaj · Kagylópad · Szivárvány-szélforgó ·
     Ködlámpás-bója) + 4 variált (Kék lámpás-gomba · Nádív · Kagyló-itató · Ezüst forrás-medence). A 8. után a jobb oldali
     vízesés mögött kinyílik a ködkapu → Csillagtó: éjjel, tükrös elrendezés, ezüst holdszivárvány, ugyanaz a 8 holmi más színben/helyen.
   Előtag: kt-/KT_ (ütközés ellen). A játék game.js-ébe injektálva fut (zug.js és bokros-kert.js után). */

/* ── a szivárvány íve: ellipszis-híd. A bal talp a forrás alján (x 200, y 330), a jobb a túlsó lebegő kövön (x 930, y 276).
   i = a sáv sorszáma kívülről befelé (0…4), t = 0 (forrás) … 1 (túlsó kő). Az éjszakai szobában tükrözve (ktX). ── */
var KT_SZIV = ['#f4a0a8', '#f8c890', '#f4e890', '#a8dca0', '#a8c0f0'];
var KT_EZUST = ['#f0f2ff', '#dfe4ff', '#cdd6ff', '#bcc8ff', '#aab8ff'];
var KT_CX = 565, KT_A = 365, KT_B = 153, KT_YL = 330, KT_YR = 276;
function ktX(ej, x) { return ej ? 1200 - x : x; }
function ktPt(i, t, ej, dy) {
  var a = KT_A - 16 * i, b = KT_B - 16 * i, th = Math.PI * (1 - t), y0 = KT_YL + (KT_YR - KT_YL) * t;
  return [ktX(ej, KT_CX + a * Math.cos(th)), y0 - b * Math.sin(th) + (dy || 0)];
}
function ktUt(i, ej) { var d = '', k, p; for (k = 0; k <= 40; k++) { p = ktPt(i, k / 40, ej); d += (k ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ' '; } return d; }
/* nagy, lágy fényfolt: kifelé halványuló sugaras átmenet */
function ktFolt(x, y, r, c, o) { var id = "kt-fg-" + c.replace("#", ""); return '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + c + '"/><stop offset=".45" stop-color="' + c + '" stop-opacity=".6"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient><circle class="zg-ragyog" cx="' + x + '" cy="' + y + '" r="' + Math.round(r * 1.4) + '" fill="url(#' + id + ')" opacity="' + (o || .6) + '"/>'; }
function ktAn(s) { return nyugiMod() ? '' : s; }   /* SMIL-animáció, nyugi-módban nincs */

/* ── rajz-segédek ── */
/* lapos, mohás tetejű kő a vízben: x, y = a tető közepe, rx = fél szélesség */
function ktTalp(x, y, rx, ej) {
  var f = ej ? ['#5a5a8a', '#3a3a66', '#4a7a7a', '#3a6a5a'] : ['#c4b8d4', '#8a7a9c', '#9ccc8a', '#6a9a62'], ry = Math.max(6, Math.round(rx * .2));
  return '<ellipse cx="' + x + '" cy="' + (y + 15) + '" rx="' + Math.round(rx * 1.1) + '" ry="6" fill="none" stroke="#fff" stroke-width="2" opacity=".45"/>' +
    '<path d="M' + (x - rx) + ',' + y + ' V' + (y + 10) + ' C' + (x - rx * .5) + ',' + (y + 20) + ' ' + (x + rx * .5) + ',' + (y + 20) + ' ' + (x + rx) + ',' + (y + 10) + ' V' + y + ' Z" fill="' + f[0] + '" stroke="' + f[1] + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f[2] + '" stroke="' + f[3] + '" stroke-width="1.8"/>';
}
/* lebegő kő a köd fölött; alatta csepeg a víz */
function ktKo(x, y, w, ej, kesl, bob) {
  var tet = '<path d="M' + (x - w / 2) + ',' + y + ' C' + (x - w / 2) + ',' + (y + w * .35) + ' ' + (x - w * .1) + ',' + (y + w * .6) + ' ' + x + ',' + (y + w * .62) + ' C' + (x + w * .15) + ',' + (y + w * .55) + ' ' + (x + w / 2) + ',' + (y + w * .3) + ' ' + (x + w / 2) + ',' + y + ' Z" fill="' + (ej ? '#5a5a8a' : '#b4a8c4') + '" stroke="#6a5a7a" stroke-width="2"/>' +
    '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (w / 2) + '" ry="' + Math.round(w * .14) + '" fill="' + (ej ? '#4a7a7a' : '#9ccc8a') + '" stroke="#5a7a5a" stroke-width="1.6"/>' +
    '<circle cx="' + x + '" cy="' + Math.round(y + w * .7) + '" r="2" fill="#bfe0ff">' + ktAn('<animate attributeName="cy" values="' + Math.round(y + w * .62) + ';' + Math.round(y + w * .62 + 30) + '" dur="1.8s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.8s" repeatCount="indefinite"/>') + '</circle>';
  return bob ? '<g class="zg-lebeg" style="animation-delay:-' + (kesl || 0) + 's">' + tet + '</g>' : '<g>' + tet + '</g>';
}
/* a fekhely: mohapárna egy kerek, lapos kövön, a szélén tavirózsákkal */
function ktAgy(x, y, ej) {
  var c = ej ? ['#3c6a62', '#244a44', '#6aa890'] : ['#a8d890', '#5a8a4a', '#d8f0b0'], o = ktTalp(x, y + 8, 100, ej);
  o += '<ellipse cx="' + x + '" cy="' + y + '" rx="78" ry="17" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.4"/>';
  [[-50, -4, 22], [-20, -8, 14], [14, -8, 18], [44, -3, 16], [-34, 5, 12], [30, 6, 10]].forEach(function (p) { o += '<ellipse cx="' + (x + p[0]) + '" cy="' + (y + p[1]) + '" rx="' + p[2] + '" ry="5" fill="' + c[2] + '" opacity=".7"/>'; });
  [[-124, 30], [120, 34], [-96, 46]].forEach(function (p, i) {
    o += '<ellipse cx="' + (x + p[0]) + '" cy="' + (y + p[1]) + '" rx="20" ry="6" fill="' + (ej ? '#3a7a5a' : '#7ac08a') + '" stroke="#3a7a4a" stroke-width="1.6"/>' +
      (i < 2 ? '<circle cx="' + (x + p[0]) + '" cy="' + (y + p[1] - 5) + '" r="6" fill="' + (ej ? '#d8c8f0' : '#fbd0e0') + '" stroke="#c87a9a" stroke-width="1.2"/><circle cx="' + (x + p[0]) + '" cy="' + (y + p[1] - 5) + '" r="2" fill="#f8e070"/>' : ''); });
  return o;
}

/* ── a 8 holmi, mindegyik 5 darab (100×100-as keret, talaj y=92) ── */
function ktBk(s) { return s.replace(/bk-elmos/g, 'zg-elmos').replace(/bk-ragyog/g, 'zg-ragyog').replace(/bk-lebeg/g, 'zg-lebeg'); }   /* a Bokros kert holmijai a saját szűrőjükkel/animációjukkal */
function ktLapat(i) { return '<path d="M50,40 L50,8 Q72,14 50,40 Z" fill="' + KT_SZIV[i] + '" stroke="#8a7a9a" stroke-width="1" transform="rotate(' + (i * 72) + ' 50 40)"/>'; }
function ktForog(s) { return '<g><animateTransform attributeName="transform" type="rotate" values="0 50 40;360 50 40" dur="4s" repeatCount="indefinite"/>' + s + '</g>'; }
var KT_HOLMI = [
 {n: "Tavirózsa-tutaj", d: [
  '<ellipse cx="50" cy="82" rx="42" ry="10" fill="#7ac08a" stroke="#3a7a4a" stroke-width="2"/><path d="M50,82 L14,80 M50,82 L30,90 M50,82 L70,91 M50,82 L90,79" stroke="#4f9a62" stroke-width="1.2" opacity=".7"/><path d="M50,82 L92,76" stroke="#3a7a4a" stroke-width="2"/>',
  [0, 120, 240].map(function (a) { return '<ellipse cx="50" cy="52" rx="7" ry="15" fill="#fbd0e0" stroke="#c87a9a" stroke-width="1.4" transform="rotate(' + a + ' 50 66)"/>'; }).join(''),
  [60, 180, 300].map(function (a) { return '<ellipse cx="50" cy="52" rx="7" ry="15" fill="#fde4ee" stroke="#c87a9a" stroke-width="1.4" transform="rotate(' + a + ' 50 66)"/>'; }).join(''),
  '<circle cx="50" cy="64" r="7" fill="#f8e070" stroke="#c8a02a" stroke-width="1.4"/><circle cx="47" cy="62" r="1.4" fill="#fff6c0"/><circle cx="53" cy="66" r="1.4" fill="#fff6c0"/>',
  zgFenyfolt(50, 60, 17, '#fff6c8', .5) + zgCsillag(70, 38, 4.4) + zgCsillag(30, 44, 3) + '<circle cx="78" cy="78" r="2.6" fill="#fff" opacity=".8"/>']},
 {n: "Kagylópad", d: [
  '<path d="M22,84 V92 M78,84 V92" stroke="#c88a7a" stroke-width="7" stroke-linecap="round"/><rect x="10" y="74" width="80" height="11" rx="5" fill="#e8c0b0" stroke="#c88a7a" stroke-width="2.2"/>',
  '<path d="M14,74 C14,26 86,26 86,74 Z" fill="#fbd8c8" stroke="#c88a7a" stroke-width="2.4" stroke-linejoin="round"/>',
  [[24, 56], [37, 43], [50, 38], [63, 43], [76, 56]].map(function (p) { return '<path d="M50,74 L' + p[0] + ',' + p[1] + '" stroke="#e0a898" stroke-width="1.6"/>'; }).join(''),
  '<path d="M18,70 C18,36 82,36 82,70" fill="none" stroke="#fff" stroke-width="2.2" opacity=".65" stroke-dasharray="6 5"/>',
  zgFenyfolt(50, 64, 11, '#fff', .55) + '<circle cx="50" cy="66" r="4.4" fill="#fff" stroke="#c8c0d8" stroke-width="1.2"/><circle cx="48.6" cy="64.6" r="1.2" fill="#fff"/>' + zgCsillag(74, 44, 3.4)]},
 {n: "Szivárvány-szélforgó", d: [
  '<path d="M50,38 V92" stroke="#8a7a9a" stroke-width="3.4" stroke-linecap="round"/><path d="M38,92 H62" stroke="#6a5a7a" stroke-width="4" stroke-linecap="round"/><path d="M50,70 L42,92 M50,70 L58,92" stroke="#8a7a9a" stroke-width="2"/>',
  ktForog(ktLapat(0) + ktLapat(1)),
  ktForog(ktLapat(2) + ktLapat(3) + ktLapat(4)),
  '<circle cx="50" cy="40" r="5.4" fill="#fff" stroke="#8a7a9a" stroke-width="1.6"/>',
  zgFenyfolt(50, 40, 22, '#fff', .35) + zgCsillag(18, 22, 3.6) + zgCsillag(82, 30, 3) + zgCsillag(76, 70, 2.6)]},
 {n: "Ködlámpás-bója", d: [
  '<path d="M24,82 C28,93 72,93 76,82 L69,68 H31 Z" fill="#a8c0f0" stroke="#5a6a9a" stroke-width="2.2" stroke-linejoin="round"/><path d="M28,78 H72" stroke="#fff" stroke-width="2" opacity=".6"/>',
  '<rect x="39" y="38" width="22" height="31" rx="5" fill="#fff6c8" stroke="#8a7a5a" stroke-width="2.2"/><path d="M50,38 V69 M39,53 H61" stroke="#8a7a5a" stroke-width="1.2" opacity=".6"/>',
  '<path d="M35,40 L50,24 L65,40 Z" fill="#8a7aa8" stroke="#5a4a78" stroke-width="2" stroke-linejoin="round"/><circle cx="50" cy="21" r="3.4" fill="#e8d8f8" stroke="#5a4a78" stroke-width="1.4"/>',
  '<path d="M6,88 Q28,80 50,88 T94,88" stroke="#fff" stroke-width="3.4" fill="none" opacity=".8" stroke-linecap="round"/><path d="M14,92 Q32,87 52,92 T90,92" stroke="#cfe0ff" stroke-width="2.4" fill="none" opacity=".7" stroke-linecap="round"/>',
  zgFenyfolt(50, 54, 24, '#fff3b0', .7) + '<ellipse cx="50" cy="53" rx="5" ry="8" fill="#ffe66a"/>' + zgFenyfolt(22, 72, 12, '#fff', .35) + zgFenyfolt(80, 66, 10, '#fff', .3)]},
 /* variáltak */
 {n: "Kék lámpás-gomba", d: BK_HOLMI[0].d.map(ktBk)},
 {n: "Nádív", d: [ktBk(BK_HOLMI[1].d[0]), ktBk(BK_HOLMI[1].d[1]), ktBk(BK_HOLMI[1].d[2]),
  [[22, 3], [30, -2], [70, 2], [78, -3]].map(function (p) {
    return '<path d="M' + p[0] + ',92 C' + (p[0] - 3) + ',70 ' + (p[0] + 3) + ',52 ' + p[0] + ',34" stroke="#6a8a4a" stroke-width="2.4" fill="none"/>' +
      '<ellipse cx="' + p[0] + '" cy="' + (30 + p[1]) + '" rx="3.4" ry="9" fill="#7a4a2a" stroke="#4a2a14" stroke-width="1.2"/><path d="M' + p[0] + ',' + (19 + p[1]) + ' V' + (14 + p[1]) + '" stroke="#4a2a14" stroke-width="1.4"/>' +
      '<path d="M' + p[0] + ',78 q' + (p[0] < 50 ? -12 : 12) + ',-12 ' + (p[0] < 50 ? -14 : 14) + ',-26" stroke="#7aa05a" stroke-width="2" fill="none" stroke-linecap="round"/>'; }).join(''),
  ktBk(BK_HOLMI[1].d[4]) + '<ellipse cx="38" cy="22" rx="2.8" ry="7" fill="#7a4a2a" stroke="#4a2a14" stroke-width="1"/><ellipse cx="62" cy="22" rx="2.8" ry="7" fill="#7a4a2a" stroke="#4a2a14" stroke-width="1"/>']},
 {n: "Kagyló-itató", d: [ktBk(BK_HOLMI[3].d[0]), ktBk(BK_HOLMI[3].d[1]),
  '<path d="M20,50 C12,22 88,22 80,50 Z" fill="#f4dcea" stroke="#b888a8" stroke-width="2" stroke-linejoin="round"/><path d="M50,50 L28,30 M50,50 L40,26 M50,50 L50,24 M50,50 L60,26 M50,50 L72,30" stroke="#d8a8c8" stroke-width="1.4"/><path d="M20,50 C24,66 76,66 80,50 Z" fill="#fbe8f2" stroke="#b888a8" ' + 'stroke-width="2" stroke-linejoin="round"/><ellipse cx="50" cy="50" rx="30" ry="5" fill="#f0d0e2" stroke="#b888a8" stroke-width="2"/>',
  ktBk(BK_HOLMI[3].d[3]), ktBk(BK_HOLMI[3].d[4])]},
 {n: "Ezüst forrás-medence", d: [ktBk(BK_HOLMI[2].d[0]), ktBk(BK_HOLMI[2].d[1]), ktBk(BK_HOLMI[2].d[2]), ktBk(BK_HOLMI[2].d[3]),
  ktBk(BK_HOLMI[2].d[4]) + '<path d="M36,70 C34,58 30,52 26,54 M64,70 C66,58 70,52 74,54 M50,70 C48,60 50,52 50,48" stroke="#dff0ff" stroke-width="3" fill="none" stroke-linecap="round" class="zg-ragyog"/><circle cx="26" cy="56" r="2" fill="#fff"/><circle cx="74" cy="56" r="2" fill="#fff"/><circle cx="50" cy="46" r="2.2" fill="#fff"/>']}
];

/* ── a futó szivárvány állapota ── */
var KDT = null;   /* { n: hány sáv kész, vege } */
/* az n sáv (n = 0: halvány pára-ív); a legújabb a #kt-sav-uj csoportban */
function ktSavSVG(H, n) {
  var o = '', i, c = H.ej ? KT_EZUST : KT_SZIV;
  if (n === 0) return '<path id="kt-para" d="' + ktUt(0, H.ej) + '" stroke="#fff" stroke-width="16" fill="none" opacity=".3" filter="url(#zg-elmos)" style="transition:opacity .8s"/>';
  for (i = 0; i < n; i++) {
    var p = '<path id="kt-sp-' + i + '" d="' + ktUt(i, H.ej) + '" stroke="' + c[i] + '" stroke-width="16" fill="none" stroke-linejoin="round" opacity=".92"/>';
    o += i === n - 1 ? '<g id="kt-sav-uj">' + p + '</g>' : p;
  }
  return o;
}
var KT_CS_T = [.18, .3, .45, .6, .75, .88];   /* a végi szikrák helye az íven */
function ktCsPoz(ej) { return KT_CS_T.map(function (t) { return ktPt(0, t, ej, -18); }); }
function ktCelSVG(H) {
  KDT = { n: -1, vege: false };
  var o = '<g id="kt-cel" pointer-events="none">' +
    /* a pálya végén felragyog: meleg fényudvar a sávok MÖGÖTT (elöl kifakította a színeket) */
    '<g id="kt-ragyog" style="display:none"><path class="kt-puls" d="' + ktUt(2, H.ej) + '" stroke="#fff4d0" stroke-width="140" fill="none" opacity=".35" filter="url(#zg-elmos)"/></g>' +
    '<g id="kt-szivar"></g>', l = ktPt(0, 0, H.ej), r = ktPt(0, 1, H.ej);
  /* kis párafelhő mindkét talpnál */
  [[l, 0], [r, -7]].forEach(function (q) {
    o += '<g class="kt-drift" style="animation-delay:' + q[1] + 's"><ellipse cx="' + (q[0][0] - 26) + '" cy="' + (q[0][1] + 8) + '" rx="44" ry="15" fill="#fff" opacity=".6" filter="url(#zg-elmos)"/><ellipse cx="' + (q[0][0] + 22) + '" cy="' + (q[0][1] + 2) + '" rx="36" ry="13" fill="#fff" opacity=".55" filter="url(#zg-elmos)"/><ellipse cx="' + q[0][0] + '" cy="' + (q[0][1] - 10) + '" rx="28" ry="12" fill="#fff" opacity=".5" filter="url(#zg-elmos)"/></g>'; });
  /* a pálya végén felragyog (rejtve) + a séta szikrái (rejtve) */
  ktCsPoz(H.ej).forEach(function (p, j) { o += '<g id="kt-cs-' + j + '" style="display:none">' + zgFenyfolt(p[0], p[1], 13, '#fff', .7) + zgCsillag(p[0], p[1], 10, '#fffbe0') + zgCsillag(p[0] + 14, p[1] - 8, 5, '#fff') + '</g>'; });
  return o + '</g>';
}
/* egy sáv a forrástól a túlsó kő felé rajzolódik ki (gyors / nyugi módban azonnal) */
function ktKirajzol(p) {
  if (!p || !p.getTotalLength || blGyors()) return;
  var L = p.getTotalLength(), t0 = performance.now();
  p.setAttribute("stroke-dasharray", L.toFixed(1)); p.setAttribute("stroke-dashoffset", L.toFixed(1));
  requestAnimationFrame(function lep(most) {
    if (!p.isConnected) return;
    var t = Math.min(1, (most - t0) / 900);
    p.setAttribute("stroke-dashoffset", (L * (1 - t)).toFixed(1));
    if (t < 1) requestAnimationFrame(lep); else p.removeAttribute("stroke-dasharray");
  });
}
/* 0 … 1: a letett darabokkal épül az ív (állomásonként egy sáv) */
function ktCelAllit(H, f) {
  var g = blEl("kt-szivar"); if (!g || !KDT) return;
  var n = Math.round(Math.max(0, Math.min(1, f)) * 5);
  if (n === KDT.n && g.firstChild) return;
  var elso = KDT.n < 0, uj = !elso && n > KDT.n;
  KDT.n = n; g.innerHTML = ktSavSVG(H, n);
  if (uj) ktKirajzol(blEl("kt-sp-" + (n - 1)));
}
function ktRossz() { zgRezzen(KDT && KDT.n > 0 ? "kt-sav-uj" : "kt-forras-b"); }
/* a felső réteg: nincs lakó, csak a lüktető karika (hová koppints) */
function ktFelsoSVG(H) {
  return zgFelsoSVG('<g id="kt-lukt" style="display:none"><circle class="zg-lukt" cx="0" cy="0" r="58" fill="none" stroke="#fff" stroke-width="6"/><circle class="zg-lukt" cx="0" cy="0" r="58" fill="none" stroke="#b890e0" stroke-width="2"/></g>');
}
/* A PÁLYA ELEJÉN (H.bevezet): felirat, közben a pára-ív egyszer felfénylik; olvasható idő vagy koppintás után tovább */
function ktBevezet(H, k) {
  var p = blEl("kt-para");
  if (p && !blGyors()) { p.style.opacity = ".85"; setTimeout(function () { if (p.isConnected) p.style.opacity = ""; }, 1300); }
  zgMondOlvas("Építsük meg a szivárványt!", 3000, k);
}
/* PÁLYA VÉGE (a lefekvés elején): mind az 5 sáv kész, a szivárvány felragyog */
function ktVege(H) {
  var volt = KDT && KDT.n === 5;
  if (!KDT) KDT = { n: 5, vege: true };
  KDT.vege = true; KDT.n = 5;
  var g = blEl("kt-szivar"); if (g && (!volt || !g.firstChild)) g.innerHTML = ktSavSVG(H, 5);
  var r = blEl("kt-ragyog"); if (r) { r.style.display = ""; r.classList.add("bl-be"); }
  hangCsilla();
}
function ktCsMutat(j) { var g = blEl("kt-cs-" + j); if (g && g.style.display === "none") { g.style.display = ""; g.classList.add("bl-be"); } }
/* a séta útvonala: az ébredés helyéről a bal talphoz, végig az íven (a lábak a legbelső sáv tetején), a túlsó kőre */
function ktUtPontok(ej) {
  var P = [[OSV.x, OSV.y], [ktX(ej, 236), 372], ktPt(4, 0, ej, -6)];
  [.1, .22, .35, .5, .65, .78, .9].forEach(function (t) { P.push(ktPt(4, t, ej, -6)); });
  P.push(ktPt(4, 1, ej, -6)); P.push([ktX(ej, 925), KT_YR + 2]);
  return P;
}
/* a varázsalak felébred, átsétál a szivárványon; a szikrák a lépései nyomán gyúlnak; a túlsó kövön csilingel → k */
function ktSetal(H, k) {
  var ej = H.ej, u = osvenyUni(), csp = ktCsPoz(ej), si = null;
  var mind = function () { csp.forEach(function (p, j) { ktCsMutat(j); }); };
  var ert = function () { if (si) clearInterval(si); mind(); hangCsilla(); setTimeout(k, nyugiMod() ? 0 : 1400); };   /* felirat nélkül (producer, 12-12): a kép mondja el */
  if (u.el) u.el.classList.remove("uni-alszik", "fekszik-all");
  if (blGyors() || !u.el) { var ve = ktUtPontok(ej); ve = ve[ve.length - 1]; osvenyAllit(ve[0], ve[1]); mind(); k(); return; }
  setTimeout(function () {
    if (!u.el.isConnected) return;
    var ut = ktUtPontok(ej);
    si = setInterval(function () {
      if (!u.el.isConnected) { clearInterval(si); return; }
      csp.forEach(function (p, j) { if (ej ? OSV.x <= p[0] : OSV.x >= p[0]) ktCsMutat(j); });
    }, 90);
    osvenyMegy(uniGorbePontok(uniSimaGorbe(ut)), { seta: true }, ert);
  }, 400);
}
/* a lefekvés után, az új holmi megmaradása ELŐTT (H.vegeVar): „Koppints a szivárványra!” → a varázsalak átsétál → k */
function ktVegeVar(H, k) {
  var u = osvenyUni();
  if (!u.hely || !u.el) { k(); return; }
  var lu = blEl("kt-lukt"), hol = [ktX(H.ej, 200), 322];
  if (lu) { lu.setAttribute("transform", "translate(" + hol[0] + "," + hol[1] + ")"); lu.style.display = ""; }
  zgFelirat("Koppints a szivárványra!"); mondd("Koppints a szivárványra!");
  zgVarKopp(function (e) { return zgKozel(e, hol, 90); }, function () {
    if (lu) lu.style.display = "none";
    zgFelirat(null);
    ktSetal(H, k);
  }, null, true);
}

function ktSzoba(o) {
  return zgSzoba(o, { cel: ktCelSVG, celAllit: ktCelAllit, vege: ktVege, vegeVar: ktVegeVar, rossz: function () { ktRossz(); }, felso: function (H) { return ktFelsoSVG(H); }, bevezet: ktBevezet });
}

/* ═════ a hátterek ═════ */
var KDT_DEFS = '<defs>' + zgEg("kt-eg-nap", "#d8c8f0", "#f8d4e0", "#ffe6cc") + zgEg("kt-eg-este", "#4a3c8c", "#a878b8", "#e8a0b8") +
  zgEg("kt-eg-ej", "#0c1838", "#243a78") + zgEg("kt-viz", "#d6e8f6", "#a8c8e8") + zgEg("kt-viz-este", "#9a8ccc", "#6a7cb4") + zgEg("kt-viz-ej", "#1a2a5a", "#0c1636") + '</defs>';
var KT_CSS = '<style>.kt-drift{animation:ktDrift 14s ease-in-out infinite}@keyframes ktDrift{0%,100%{transform:translateX(-24px)}50%{transform:translateX(24px)}}' +
  '.kt-puls{animation:ktPuls 2.8s ease-in-out infinite}@keyframes ktPuls{0%,100%{opacity:.2}50%{opacity:.5}}' +
  '@media (prefers-reduced-motion:reduce){.kt-drift,.kt-puls{animation:none}}</style>';
/* a tó „szerkezete” a nappali koordinátáiban (az éjszakai szoba tükrözi): szikla + forrás + kőbejárat balra, lebegő kövek, vízesés jobbra.
   mod: 0 nappal · 1 este · 2 éjjel */
function ktSzerk(mod) {
  var ej = mod === 2, s = '', i;
  var rk = ej ? ['#3a3a6a', '#6a5a9a', '#5a5a8a'] : ['#a898b8', '#6a5a7a', '#c8bcd8'], moha = ej ? '#3c6a62' : '#9cc880', viz = ej ? '#bcd0ff' : '#cfe8ff';
  /* a szikla a forrással */
  s += '<path d="M0,90 C40,84 90,96 130,120 C170,150 188,200 190,260 C192,300 196,330 192,400 L0,400 Z" fill="' + rk[0] + '" stroke="' + rk[1] + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M20,150 C40,190 50,240 44,290 M70,130 C88,180 96,230 92,280 M140,170 C150,210 150,250 146,290" stroke="' + rk[1] + '" stroke-width="2" fill="none" opacity=".35"/>' +
    '<path d="M10,112 C40,102 80,108 120,130" stroke="' + rk[2] + '" stroke-width="7" fill="none" stroke-linecap="round" opacity=".6"/>' +
    '<ellipse cx="62" cy="96" rx="64" ry="11" fill="' + moha + '" opacity=".85"/><ellipse cx="136" cy="130" rx="26" ry="8" fill="' + moha + '" opacity=".8"/><ellipse cx="170" cy="200" rx="12" ry="6" fill="' + moha + '" opacity=".7"/>';
  /* a kőbejárat: fényes nyílás, kőlépcső */
  s += '<path d="M40,402 C32,344 66,296 98,296 C130,296 160,344 152,402 Z" fill="' + (ej ? '#ffe9d0' : '#fff6e4') + '" opacity=".95"/>' + ktFolt(98, 360, 46, '#ffffff', .6) +
    '<path d="M40,402 C30,342 66,290 98,290 C132,290 164,342 154,402" stroke="' + rk[1] + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M40,402 C30,342 66,290 98,290 C132,290 164,342 154,402" stroke="' + rk[2] + '" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>' +
    [[60, 404, 190], [44, 416, 198], [28, 428, 206]].map(function (p) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="' + (p[2] - p[0]) + '" height="12" rx="6" fill="' + rk[2] + '" stroke="' + rk[1] + '" stroke-width="2"/>'; }).join('');
  /* a forrás vize: lefut a szikla szélén a kis medencébe (szaggatott csillogás mozog benne) */
  var fd = 'M128,124 C166,150 190,196 192,258 C194,300 200,322 202,340';
  s += '<g id="kt-forras-b"><ellipse cx="120" cy="122" rx="20" ry="6" fill="' + viz + '" stroke="' + rk[1] + '" stroke-width="1.6"/>' +
    '<path d="' + fd + '" stroke="' + viz + '" stroke-width="14" fill="none" stroke-linecap="round" opacity=".92"/>' +
    '<path d="' + fd + '" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="8 10">' + ktAn('<animate attributeName="stroke-dashoffset" values="0;-36" dur="1s" repeatCount="indefinite"/>') + '</path>' +
    '<ellipse cx="210" cy="342" rx="40" ry="8" fill="#e8f4ff" opacity=".9"/><ellipse cx="206" cy="342" rx="22" ry="4" fill="#fff" opacity=".8"/></g>';
  /* a hat lebegő kő (az utolsó a szivárvány túlsó talpa); nem állnak rajtuk holmik */
  [[330, 236, 84], [450, 214, 76], [580, 230, 80], [700, 210, 72], [820, 238, 78], [930, 276, 90]].forEach(function (p, j) { s += ktKo(p[0], p[1], p[2], ej, j * .7, j < 5); });
  /* a vízesés a jobb oldali sziklapárkányról: zárt vízfüggöny (a 8. holmi után a ködkapu nyílik mögötte) */
  s += '<path d="M1000,200 C1040,190 1110,192 1200,190 V348 C1120,352 1050,350 1000,344 C1014,300 1010,240 1000,200 Z" fill="' + rk[0] + '" stroke="' + rk[1] + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<ellipse cx="1090" cy="196" rx="86" ry="9" fill="' + moha + '" opacity=".85"/>' +
    '<path d="M1030,204 H1130 V350 H1030 Z" fill="' + viz + '" opacity=".88"/>' +
    [1044, 1062, 1080, 1098, 1116].map(function (x, j) { return '<path d="M' + x + ',208 V348" stroke="#fff" stroke-width="3" stroke-dasharray="14 12" opacity=".8">' + ktAn('<animate attributeName="stroke-dashoffset" values="0;-26" dur="' + (.8 + j * .1).toFixed(1) + 's" repeatCount="indefinite"/>') + '</path>'; }).join('') +
    '<ellipse cx="1080" cy="350" rx="74" ry="10" fill="#fff" opacity=".7" filter="url(#zg-elmos)"/><ellipse cx="1050" cy="346" rx="30" ry="12" fill="#fff" opacity=".5" filter="url(#zg-elmos)"/>';
  return s;
}
/* a holmik alatti kövek, az ösvény-kövek, a partszegély */
function ktPadlo(mod, T) {
  var ej = mod === 2, s = '', j;
  /* a sor, amin a varázsalak jár (y ≈ 392): lapos kövek */
  for (j = 0; j < 10; j++) s += ktTalp(ktX(ej, 230 + j * 85), 392 + (j % 2) * 3, 40, ej);
  /* minden holmi alatt egy széles, lapos kő */
  T.forEach(function (o) { s += ktTalp(o.x + o.ox, o.y - 1, Math.round(o.w * .5 + 18), ej); });
  return s;
}
function ktBg(mod) {
  var ej = mod === 2, s = ZG_CSS + ZG_DEFS + KDT_DEFS + KT_CSS, j, T = ej ? KT_EJ_T : KT_NAP_T;
  s += '<rect width="1200" height="560" fill="url(#' + ['kt-eg-nap', 'kt-eg-este', 'kt-eg-ej'][mod] + ')"/>';
  if (ej) s += zgCsillagok(80, 0, 1200, 0, 260, 4) + ktFolt(560, 86, 90, '#e8f0ff', .45) + '<circle cx="560" cy="86" r="36" fill="#f4f6ff"/><circle cx="548" cy="78" r="6" fill="#dfe4f8" opacity=".6"/>';
  else s += (mod === 1 ? zgCsillagok(24, 0, 1200, 0, 170, 7) : '') + ktFolt(580, 296, 210, mod ? '#ffc8d8' : '#fff0d0', mod ? .55 : .9);   /* a nap fénye a látóhatár fölött, sugaras folt */
  /* a víztükör */
  s += '<path d="M0,300 Q300,291 600,298 T1200,296 V560 H0 Z" fill="url(#' + ['kt-viz', 'kt-viz-este', 'kt-viz-ej'][mod] + ')"/>';
  if (ej) s += zgCsillagok(36, 0, 1200, 312, 540, 6) + ktFolt(560, 350, 70, '#cfe0ff', .3);
  [[300, 330, 70], [620, 350, 90], [880, 320, 60], [420, 420, 80], [760, 440, 90], [160, 470, 70], [1000, 500, 80], [540, 520, 70], [300, 380, 50]].forEach(function (p, i) {
    s += '<path class="zg-ragyog" d="M' + p[0] + ',' + p[1] + ' h' + p[2] + '" stroke="#fff" stroke-width="2.4" stroke-linecap="round" style="animation-delay:-' + (i * .6).toFixed(1) + 's"/>'; });
  /* 2–3 puha ködsáv lebeg a vízen */
  var kc = ej ? '#aab8e8' : mod ? '#ffd8ea' : '#fff';
  [['M-80,312 Q100,290 280,312 T640,310 T1000,308 T1300,312', 24, .42, 0], ['M-80,350 Q140,330 320,352 T700,350 T1100,346 T1300,350', 30, .34, -5], ['M-80,398 Q200,380 400,400 T800,398 T1300,396', 22, .26, -9]].forEach(function (m) {
    s += '<path class="kt-drift" style="animation-delay:' + m[3] + 's" d="' + m[0] + '" stroke="' + kc + '" stroke-width="' + m[1] + '" fill="none" opacity="' + (ej ? m[2] * .7 : m[2]) + '" filter="url(#zg-elmos)"/>'; });
  s += ej ? '<g transform="translate(1200 0) scale(-1 1)">' + ktSzerk(mod) + '</g>' : ktSzerk(mod);
  s += ktPadlo(mod, T);
  /* mohás partszegély elöl */
  s += '<path d="M0,538 C150,520 330,548 520,534 C720,520 900,546 1200,530 V560 H0 Z" fill="' + (ej ? '#2e5a58' : '#9cc880') + '" stroke="' + (ej ? '#1c3a3c' : '#5a8a4a') + '" stroke-width="2"/>' +
    [[80, 548, 50], [300, 552, 60], [560, 546, 70], [800, 552, 60], [1060, 546, 60]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="7" fill="' + (ej ? '#3c6a62' : '#b4dc98') + '" opacity=".8"/>'; }).join('');
  s += ktAgy(ej ? 520 : 640, 470, ej);
  s += zgSzentjanos(ej ? [[300, 250], [700, 300], [900, 380], [200, 470], [1000, 450]] : [[420, 300], [760, 330], [260, 440], [980, 420]], ej ? "#cfe0ff" : "#fff6d8");
  return s;
}
function ktHatter(v) { return ktBg(v && v.ns === "este" ? 1 : 0); }
function ktEjHatter(v) { return ktBg(2); }

/* a 8 holmi helye a nappali tónál: hátul (y≈352) Tutaj · Kagylópad · Szélforgó · Bója, elöl (y≈488) a többi */
var KT_NAP_T = [
  zgHolmiTargy(KT_HOLMI, 0, 330, 352, [440, 392], [[0, 0, 1.05]]),
  zgHolmiTargy(KT_HOLMI, 1, 440, 352, [330, 392], [[0, 0, 1.05]]),
  zgHolmiTargy(KT_HOLMI, 2, 700, 352, [800, 392], [[0, 0, 1.1]]),
  zgHolmiTargy(KT_HOLMI, 3, 800, 352, [700, 392], [[0, 0, 1.1]]),
  zgHolmiTargy(KT_HOLMI, 4, 270, 488, [380, 394], [[0, 0, 1.15]], "zg-kek"),   /* kék lámpás-gomba */
  zgHolmiTargy(KT_HOLMI, 5, 430, 488, [320, 394], [[0, 0, 1.1]]),
  zgHolmiTargy(KT_HOLMI, 6, 880, 488, [990, 392], [[0, 0, 1.15]]),
  zgHolmiTargy(KT_HOLMI, 7, 1050, 488, [940, 394], [[0, 0, 1.1]], "zg-ezust")   /* ezüst forrás-medence */
];
/* a Csillagtóban ugyanaz a 8 holmi más színben, méretben, helyen, tükörben; 1–2 holmi több példányban */
var KT_EJ_T = [
  zgHolmiTargy(KT_HOLMI, 0, 270, 490, [380, 394], [[-30, 0, .85], [34, 6, .7, 1]], "zg-kek"),             /* két tavirózsa-tutaj, kékes */
  zgHolmiTargy(KT_HOLMI, 1, 270, 356, [380, 392], [[0, 0, .95, 1]], "zg-csill"),                          /* tükrözött, csillagfényű kagylópad */
  zgHolmiTargy(KT_HOLMI, 2, 640, 354, [740, 392], [[0, 0, 1.25]], "zg-viola"),                            /* nagy, lila szélforgó */
  zgHolmiTargy(KT_HOLMI, 3, 820, 356, [730, 392], [[-42, 4, .6], [0, 0, .8], [40, 6, .55]], "zg-ezust"),   /* három kis ködlámpás-bója */
  zgHolmiTargy(KT_HOLMI, 4, 900, 492, [790, 394], [[0, 0, 1.1, 1]], "zg-csill"),                          /* tükrözött lámpás-gomba */
  zgHolmiTargy(KT_HOLMI, 5, 110, 492, [200, 394], [[0, 0, 1]], "zg-ezust"),                               /* ezüst nádív */
  zgHolmiTargy(KT_HOLMI, 6, 440, 356, [550, 392], [[0, 0, 1.2]], "zg-viola"),                             /* nagy, lila kagyló-itató */
  zgHolmiTargy(KT_HOLMI, 7, 730, 490, [830, 394], [[0, 0, 1.15]], "zg-kek")                               /* kék forrás-medence */
];

BELSO.kodto = ktSzoba({
  nev: "Ködtó",
  fal: "#d8c4e4", padlo: "#a8c8d8",
  hideg: ["#3a3560", 0.2], meleg: ["#ffd0b0", 0.1],   /* a szivárvánnyal a tó melegebb lesz (folyamatos) */
  hatter: ktHatter,
  ajto: [178, 392], kint: [80, 384],   /* a szikla tövében a kőlépcső vezet ki az utcára */
  lampa: [565, 200], feny: { x: 565, y: 230, r: 320, sk: 0.25 },
  fekhely: { x: 640, y: 468 },
  darabTargyak: KT_NAP_T,
  /* a 8. holmi után a vízesés kettéválik: mögötte boltíves ködkapu, benne éjkék ég csillagokkal */
  ajto2: { x: 1080, y: 300, felirat: "Kinyílt a ködkapu!", rajz: function () {
    return ktFolt(1080, 300, 70, '#c8d4ff', .45) +
      '<path d="M1048,350 V294 C1048,250 1112,250 1112,294 V350 Z" fill="url(#kt-eg-ej)" stroke="#8a7aa8" stroke-width="5" stroke-linejoin="round"/>' + zgCsillagok(7, 1058, 1102, 266, 340, 5) +
      '<path d="M1090,272 a8,8 0 1 0 5,11 a6,6 0 1 1 -5,-11 z" fill="#fff6d0"/>' +
      '<path d="M1058,352 L1010,396 L1150,396 L1102,352 Z" fill="#cfe0ff" opacity=".28"/>'; } },
  szobak: [ktSzoba({
    nev: "Csillagtó",
    fal: "#2a2a5a", padlo: "#2a3a6a",
    hideg: ["#0e1430", 0.25], meleg: ["#e0e8ff", 0.08],
    hatter: ktEjHatter,
    ajto: [1030, 392], kint: [1104, 380],   /* a visszakapu a szikla tövében (jobbra): mögötte a hajnali tó fénye */
    lampa: [635, 200], feny: { x: 635, y: 230, r: 320, sk: 0.25 },
    ej: true,
    fekhely: { x: 520, y: 468 },
    darabTargyak: KT_EJ_T
  })]
});
blSzobak("kodto");
