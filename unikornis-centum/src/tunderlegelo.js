/* ============ 6k2h) 🌸 TÜNDÉRLEGELŐ (Kanyargó utca, Tízes-átlépő → atlepo) — a negyedik zug a közös zug-motoron (zug.js) ============
   Rajzterv: Matekos\allomasok-kanyargo-utca-4-zug-rajzterv.html, ④ (mind A, producer 12-11; 4. döntés A: a teli kosár a polcra kerül,
   új kosár indul, a teli kosarak sorban ott maradnak). Kint az utcán a kecske marad; a koppintásra nyíló belső fantasy: napos dél,
   lila tündérfű-domb, ringó tündérfű, holdvirág-harangok, hátul a virágkapu, jobbra a polc, balra a kerítés átlépő-lépcsője.
   • A cél: állomásonként egy holdvirág-kosár. A fűben álló kosárba 10 holdvirág pottyan, a teli kosár a polcra siklik, új üres kosár jön,
     a virágkapu egy inda-szakasza kivirágzik (5 szakasz). A polcon csak a már teli kosarak látszanak.
   • Nincs lakó. A pálya végén a kapu kinyílik; a varázsalak felébred, és belép a kapu fényes nyílásába (felirat nélkül).
   • Rossz válasznál a fűben álló kosár (n = 5-nél a kapu) halkan megrezzen (nincs csúfolás).
   • Darabos mód: játékonként 1 holmi 5 darabból, örökre marad. 4 új (Holdvirág-ágyás · Pitypang-lámpasor · Csillámló szénakazal ·
     Szélcsengős kerítés) + 4 variált (Kosaras virágszekér · Virágfüzér-hinta · Kőitató · Fonott pad). A 8. után a jobb szélen a lila
     sövény boltíve kinyílik → Holdlegelő: éjjel, tükrös elrendezés, világító holdvirágok, ezüst-kék kapu, ugyanaz a 8 holmi más színben/helyen.
   Előtag: tl-/TL_ (ütközés ellen; a belso.js tlA/tlV/tlR/tlMakk/tlLevel/tlCsillag nevei foglaltak, azokat nem használom).
   A játék game.js-ébe injektálva fut (zug.js és bokros-kert.js után). */

function tlX(ej, x) { return ej ? 1200 - x : x; }   /* az éjszakai szoba tükrözi a kaput, a polcot, a kosarat */
function tlAn(s) { return nyugiMod() ? '' : s; }     /* SMIL-animáció, nyugi-módban nincs */
/* nagy, lágy fényfolt: kifelé halványuló sugaras átmenet */
function tlFolt(x, y, r, c, o) { var id = "tl-fg-" + c.replace("#", ""); return '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + c + '"/><stop offset=".45" stop-color="' + c + '" stop-opacity=".6"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient><circle class="zg-ragyog" cx="' + x + '" cy="' + y + '" r="' + Math.round(r * 1.4) + '" fill="url(#' + id + ')" opacity="' + (o || .6) + '"/>'; }

/* ── rajz-segédek ── */
/* egy holdvirág-harang (a rajzterv holdvirag-ja). x, y = a szár talpa; s = méret; ej = éjjeli szín; feny = fényfolt-erősség (0 = nincs);
   kesl = ha meg van adva, a virág ringatózik (a talpa körül) */
function tlHold(x, y, s, ej, feny, kesl) {
  var v = '<path d="M0,0 C2,-10 -2,-20 0,-30" stroke="#5a8a4a" stroke-width="2" fill="none"/>' +
    (feny ? zgFenyfolt(0, -30, 10, '#e8f0ff', feny) : '') +
    '<path d="M-7,-30 C-7,-40 7,-40 7,-30 L5,-24 L2,-27 L0,-23 L-2,-27 L-5,-24 Z" fill="' + (ej ? '#f4f8ff' : '#fffaf0') + '" stroke="#9a9ab8" stroke-width="1.2"/>' +
    '<path d="M4,-36 a3,3 0 1 0 2,3 a2.2,2.2 0 1 1 -2,-3z" fill="#f4e08a"/>';
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + (kesl === undefined ? v : '<g>' + zgForg(-6, 6, 0, 0, 2.6, kesl) + v + '</g>') + '</g>';
}
/* a kosár tartalma (helyi koordináták, a rajzterv kosar-ja): n holdvirág + fonott test + fül. azon = a virág-csoport kap id-t (ide pottyannak az újak) */
function tlKosarT(n, ej, azon) {
  var o = '<g' + (azon ? ' id="tl-kosar-v"' : '') + '>', i;
  for (i = 0; i < n; i++) o += tlHold(-14 + (i % 5) * 7, -10 - Math.floor(i / 5) * 7, .55, ej, 0);
  return o + '</g><path d="M-18,-12 L18,-12 L14,6 L-14,6 Z" fill="#c89a5a" stroke="#7a5a2a" stroke-width="1.6"/><path d="M-16,-6 H16 M-15,0 H15" stroke="#9a7038" stroke-width="1.2"/><path d="M-14,-12 C-14,-30 14,-30 14,-12" stroke="#7a5a2a" stroke-width="2.4" fill="none"/>';
}
/* lepke (a szárnya csapkod, lassan kering) */
function tlLepke(x, y, d, c) {
  return '<g transform="translate(' + x + ' ' + y + ')"><g class="tl-lep" style="animation-delay:-' + d + 's"><g>' + tlAn('<animateTransform attributeName="transform" type="scale" values="1 1;.25 1;1 1" dur=".5s" repeatCount="indefinite"/>') +
    '<ellipse cx="-7" cy="-3" rx="7" ry="5" fill="' + c + '" stroke="#7a5a8a" stroke-width="1.2"/><ellipse cx="7" cy="-3" rx="7" ry="5" fill="' + c + '" stroke="#7a5a8a" stroke-width="1.2"/>' +
    '<ellipse cx="-5" cy="4" rx="4" ry="3" fill="' + c + '" stroke="#7a5a8a" stroke-width="1"/><ellipse cx="5" cy="4" rx="4" ry="3" fill="' + c + '" stroke="#7a5a8a" stroke-width="1"/></g>' +
    '<path d="M0,-7 V7" stroke="#5a4a6a" stroke-width="2" stroke-linecap="round"/></g></g>';
}
/* a fekhely: puha lila fű-fészek (tündérfű-kupac), a szélén holdvirágokkal */
function tlAgy(x, y, mod) {
  var ej = mod === 2, c = ej ? ['#4a5a98', '#2a3468', '#7a8ad0'] : ['#c8a8e8', '#8a6aba', '#e8d4f8'], o = '', i;
  o += '<ellipse cx="' + x + '" cy="' + (y + 6) + '" rx="94" ry="15" fill="#1c3028" opacity=".22"/>' +
    '<ellipse cx="' + x + '" cy="' + y + '" rx="84" ry="22" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.5"/>';
  for (i = -4; i <= 4; i++) o += '<path d="M' + (x + i * 17) + ',' + (y + 8) + ' q-7,-20 -15,-26 M' + (x + i * 17 + 6) + ',' + (y + 6) + ' q4,-24 11,-30" stroke="' + c[2] + '" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>';
  o += tlHold(x - 72, y + 12, 1.3, ej, ej ? .6 : 0) + tlHold(x + 68, y + 14, 1.15, ej, ej ? .6 : 0) + tlHold(x + 6, y + 24, 1.0, ej, ej ? .6 : 0);
  return o;
}

/* ── a virágkapu (a rajzterv viragkapu-ja, 2.3-szeresre nagyítva). k = hány inda-szakasz virágzik (0…5); nyitva = a szárnyak kitárva, a nyílásban fény;
   uj = a legutóbbi szakasz beúszik; vAnim = a nyílás fénye beúszik (a pálya végén) ── */
var TL_KAPU_PT = [[-40, -10], [-40, -40], [-40, -70], [-26, -94], [0, -102], [26, -94], [40, -70], [40, -40], [40, -10]];
var TL_KAPU_SZAK = [[0, 1], [2, 3], [4], [5, 6], [7, 8]];
var TL_KAPU_SZIN = ['#f4a0c8', '#f8d070', '#fff', '#c8a0f0', '#a0d8f0'];
function tlKapu(ej, k, nyitva, uj, vAnim) {
  var C = ej ? { fr: '#8a9ad0', sz: '#a8b8e8', sk: '#4a5a98', ln: '#7a8ac8', hat: '#4a5a88', ku: '#8a8ab8', ku2: '#5a5a88' } : { fr: '#6a8a4a', sz: '#b4a0d0', sk: '#6a5a8a', ln: '#8a7aa8', hat: '#9cba7a', ku: '#d8d0c0', ku2: '#9a8a78' };
  var ARCH = 'M-40,0 V-70 C-40,-110 40,-110 40,-70 V0', o, i;
  o = '<g transform="translate(' + tlX(ej, 640) + ' 332) scale(2.3)"><g id="tl-kapu-b">' +
    '<ellipse cx="0" cy="3" rx="52" ry="6" fill="' + C.ku + '" stroke="' + C.ku2 + '" stroke-width="1.4"/>';
  if (nyitva) {   /* a nyílásban meleg fény + a túlsó rét */
    var ib = '<clipPath id="tl-kk"><path d="' + ARCH + ' Z"/></clipPath><path d="' + ARCH + ' Z" fill="url(#' + (ej ? 'tl-kapu-ut-ej' : 'tl-kapu-ut') + ')"/><g clip-path="url(#tl-kk)">' +
      '<path d="M-44,-18 Q-22,-40 0,-26 T44,-22 V4 H-44 Z" fill="' + (ej ? '#a8c0e8' : '#c4e498') + '"/><path d="M-44,-6 Q-10,-24 44,-8 V4 H-44 Z" fill="' + (ej ? '#8aa8d8' : '#a8d880') + '"/>' +
      zgFenyfolt(0, -52, 40, ej ? '#f0f4ff' : '#fff6b0', .75) + zgCsillag(-14, -60, 5, '#fff') + zgCsillag(16, -44, 4, '#fff') + zgCsillag(4, -78, 3.4, '#fff') + '</g>';
    o += vAnim ? '<g class="bl-be">' + ib + '</g>' : '<g>' + ib + '</g>';
  } else o += '<path d="' + ARCH + ' Z" fill="' + C.hat + '" opacity=".5"/>';
  /* a szárnyak: zárva középen összeérnek, nyitva kifelé tárulnak */
  if (!nyitva) o += '<path d="M-36,0 V-68 C-30,-96 0,-100 0,-100 V0 Z M36,0 V-68 C30,-96 0,-100 0,-100 V0 Z" fill="' + C.sz + '" stroke="' + C.sk + '" stroke-width="2"/><path d="M-18,-10 V-80 M18,-10 V-80" stroke="' + C.ln + '" stroke-width="1.6"/>';
  else o += '<path d="M-40,0 V-70 L-60,-64 V4 Z M40,0 V-70 L60,-64 V4 Z" fill="' + C.sz + '" stroke="' + C.sk + '" stroke-width="2"/><path d="M-50,-6 V-62 M50,-6 V-62" stroke="' + C.ln + '" stroke-width="1.4"/>';
  /* a fonott ív: zöld váz, rá lila és zöld inda */
  o += '<path d="' + ARCH + '" stroke="' + C.fr + '" stroke-width="7" fill="none"/>' +
    '<path d="M-44,0 V-70 C-44,-114 44,-114 44,-70 V0" stroke="' + (ej ? '#c8d4ff' : '#a888d0') + '" stroke-width="2.4" stroke-dasharray="9 5" fill="none"/>' +
    '<path d="M-36,0 V-70 C-36,-104 36,-104 36,-70 V0" stroke="' + (ej ? '#9ab0e8' : '#7fb870') + '" stroke-width="2.2" stroke-dasharray="5 7" fill="none"/>';
  TL_KAPU_PT.forEach(function (p) { o += '<ellipse cx="' + (p[0] + (p[0] > 0 ? -6 : 6)) + '" cy="' + (p[1] + 5) + '" rx="6" ry="2.6" fill="' + (ej ? '#7a98d0' : '#7fb870') + '" stroke="' + (ej ? '#4a5a98' : '#4f8a4a') + '" stroke-width=".8" transform="rotate(' + (p[0] > 0 ? -30 : 30) + ' ' + p[0] + ' ' + p[1] + ')"/>'; });
  for (i = 0; i < Math.min(k, 5); i++) {
    var f = '';
    TL_KAPU_SZAK[i].forEach(function (j) { var p = TL_KAPU_PT[j]; f += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="' + TL_KAPU_SZIN[i] + '" stroke="#8a6a8a" stroke-width="1.2"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.4" fill="#f8e070"/>'; });
    o += uj && i === k - 1 ? '<g class="bl-be">' + f + '</g>' : f;
  }
  return o + '</g></g>';
}

/* ── a polc: a fa a háttérben, a teli kosarak a cél-rétegben (5 hely: fent 3, lent 2) ── */
var TL_POLC = [[895, 290], [945, 290], [995, 290], [920, 344], [970, 344]];   /* a kosár talpa a deszka tetején */
var TL_KO = [462, 338];                                                       /* a fűben álló kosár (origó) */
function tlPolcFa(ej) {
  var c = ej ? ['#6a5a8a', '#3a2e5a'] : ['#b8844a', '#7a5a2a'], X = function (x) { return tlX(ej, x); }, s = '';
  s += '<ellipse cx="' + X(945) + '" cy="376" rx="104" ry="8" fill="#1c3028" opacity=".2"/>' +
    '<path d="M' + X(868) + ',286 V374 M' + X(1022) + ',286 V374" stroke="' + c[1] + '" stroke-width="10" stroke-linecap="round"/><path d="M' + X(868) + ',286 V374 M' + X(1022) + ',286 V374" stroke="' + c[0] + '" stroke-width="5" stroke-linecap="round"/>';
  [290, 344].forEach(function (y) { s += '<rect x="' + Math.min(X(858), X(1032)) + '" y="' + y + '" width="174" height="9" rx="3" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.4"/>'; });
  return s;
}
function tlPolcKosarak(ej, n) {
  var o = '', i;
  for (i = 0; i < n; i++) o += '<g transform="translate(' + tlX(ej, TL_POLC[i][0]) + ',' + (TL_POLC[i][1] - 7) + ') scale(1.1)">' + tlKosarT(10, ej, false) + '</g>';
  return o;
}

/* ── a kerítés belülről (bal szél, átlépő-lépcsővel) és a lila sövény (jobb szél, kis boltívvel) ── */
function tlKerites(mod) {
  var c = mod === 1 ? ['#c89a6a', '#7a5230', '#e0b888'] : ['#d8a868', '#8a6030', '#ecc890'], s = '', x;
  [[6, 58], [154, 230]].forEach(function (r) {
    for (x = r[0]; x < r[1]; x += 15) s += '<path d="M' + x + ',406 V302 L' + (x + 5.5) + ',294 L' + (x + 11) + ',302 V406 Z" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.4" stroke-linejoin="round"/>';
  });
  s += '<path d="M0,330 H234 M0,368 H234" stroke="' + c[1] + '" stroke-width="7" stroke-linecap="round"/><path d="M0,330 H234 M0,368 H234" stroke="' + c[2] + '" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="62" y="288" width="13" height="124" rx="3" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.4"/><rect x="143" y="288" width="13" height="124" rx="3" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.4"/>';
  /* az átlépő-lépcső: három fok fel, a tetején egy deszka, három fok le */
  [[34, 392, 38], [52, 372, 36], [74, 352, 70], [138, 372, 36], [156, 392, 38]].forEach(function (p, i) {
    s += '<rect x="' + p[0] + '" y="' + p[1] + '" width="' + p[2] + '" height="12" rx="4" fill="' + (i === 2 ? c[2] : c[0]) + '" stroke="' + c[1] + '" stroke-width="2.4"/>';
  });
  return s;
}
function tlSov(mod) {
  var ej = mod === 2, g = ej ? ['#3c6a62', '#244a46', '#8a7ad0', '#c8c0f8'] : ['#7aa860', '#4a7a3c', '#b890e0', '#ecd4ff'], arch = 'M1076,352 V312 C1076,274 1144,274 1144,312 V352 Z';
  var s = '<path d="M1040,352 C1028,300 1040,262 1076,254 C1092,230 1140,228 1164,246 C1190,244 1206,262 1206,282 V352 Z" fill="' + g[0] + '" stroke="' + g[1] + '" stroke-width="3" stroke-linejoin="round"/>';
  [[1056, 300], [1070, 272], [1096, 250], [1132, 242], [1166, 262], [1186, 300], [1180, 336], [1052, 334], [1100, 266], [1150, 262], [1170, 290], [1064, 314]].forEach(function (p, i) {
    s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 2 ? 5 : 6.5) + '" fill="' + g[i % 3 ? 2 : 3] + '" stroke="' + g[1] + '" stroke-width="1"/>'; });
  if (ej) s += '<path d="' + arch + '" fill="#fff2c8"/><ellipse cx="1110" cy="345" rx="34" ry="7" fill="#c8e498"/>' + tlFolt(1110, 322, 36, '#fff6b0', .7);   /* a nappali rét fénye */
  else s += '<path d="' + arch + '" fill="#5a8a48"/><path d="M1076,340 Q1110,296 1144,340 M1076,312 Q1110,352 1144,312 M1110,282 V352" stroke="#3a6a34" stroke-width="3" fill="none"/>';
  return s + '<path d="M1076,352 V312 C1076,274 1144,274 1144,312 V352" stroke="' + g[1] + '" stroke-width="5" fill="none"/>';
}

/* ── a 8 holmi, mindegyik 5 darab (100×100-as keret, talaj y=92) ── */
function tlBk(s) { return s.replace(/bk-elmos/g, 'zg-elmos').replace(/bk-ragyog/g, 'zg-ragyog').replace(/bk-lebeg/g, 'zg-lebeg'); }   /* a Bokros kert holmijai a saját szűrőjükkel/animációjukkal */
function tlPity(x, y, r) {
  return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fffdf4" stroke="#c8c0a8" stroke-width="1.4"/>' +
    [0, 45, 90, 135].map(function (a) { return '<path d="M' + (x - r + 2) + ',' + y + ' H' + (x + r - 2) + '" stroke="#d8d0b8" stroke-width="1" transform="rotate(' + a + ' ' + x + ' ' + y + ')"/>'; }).join('') +
    '<circle cx="' + x + '" cy="' + y + '" r="2" fill="#f4e08a"/>';
}
function tlCseng(x, kesl) {
  return '<g>' + zgForg(-10, 10, x, 60, 1.4, kesl) + '<path d="M' + x + ',60 V70" stroke="#8a8aa8" stroke-width="1.4"/><path d="M' + (x - 6) + ',82 Q' + x + ',64 ' + (x + 6) + ',82 Z" fill="#f8d070" stroke="#8a6a2a" stroke-width="1.4" stroke-linejoin="round"/><circle cx="' + x + '" cy="83.5" r="1.8" fill="#8a6a2a"/></g>';
}
var TL_HOLMI = [
 {n: "Holdvirág-ágyás", d: [
  '<ellipse cx="50" cy="84" rx="40" ry="8" fill="#8a6a4a" stroke="#5a4028" stroke-width="2"/><ellipse cx="50" cy="81" rx="30" ry="6" fill="#a0805a"/><path d="M22,84 q3,-4 6,0 M68,83 q3,-4 6,0 M44,80 q3,-4 6,0" stroke="#7a5a3a" stroke-width="1.4" fill="none"/>',
  tlHold(50, 82, 1.5, false, 0),
  tlHold(36, 83, 1.3, false, 0) + tlHold(64, 83, 1.3, false, 0),
  tlHold(22, 84, 1.1, false, 0) + tlHold(78, 84, 1.1, false, 0),
  [[50, 37], [36, 44], [64, 44], [22, 51], [78, 51]].map(function (p) { return zgFenyfolt(p[0], p[1], 9, '#fff6c8', .5); }).join('') + zgCsillag(88, 38, 3.4) + zgCsillag(12, 40, 3) + '<circle cx="50" cy="20" r="2" fill="#fff" opacity=".8"/>']},
 {n: "Pitypang-lámpasor", d: [
  '<path d="M20,92 V40 M50,92 V32 M80,92 V44" stroke="#6a9a4a" stroke-width="2.6" stroke-linecap="round"/><path d="M20,80 q-9,-3 -12,-11 M80,82 q9,-3 12,-11 M50,78 q-8,-3 -11,-10 M50,70 q8,-3 11,-10" stroke="#6a9a4a" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="92" rx="40" ry="3" fill="#8ab868" opacity=".8"/>',
  tlPity(50, 28, 13),
  tlPity(20, 36, 11),
  tlPity(80, 40, 11),
  zgFenyfolt(50, 28, 17, '#fffbe0', .6) + zgFenyfolt(20, 36, 14, '#fffbe0', .55) + zgFenyfolt(80, 40, 14, '#fffbe0', .55) + zgCsillag(35, 16, 3) + zgCsillag(66, 20, 2.6) + '<circle cx="64" cy="10" r="1.6" fill="#fff"/><circle cx="34" cy="48" r="1.6" fill="#fff"/>']},
 {n: "Csillámló szénakazal", d: [
  '<ellipse cx="50" cy="90" rx="42" ry="4" fill="#8a7a3a" opacity=".35"/><path d="M12,92 C12,66 28,52 50,52 C72,52 88,66 88,92 Z" fill="#e0c060" stroke="#a8862a" stroke-width="2.4" stroke-linejoin="round"/>',
  '<path d="M20,66 C24,40 36,24 50,24 C64,24 76,40 80,66 C66,58 34,58 20,66 Z" fill="#f0d070" stroke="#a8862a" stroke-width="2.2" stroke-linejoin="round"/>',
  '<path d="M20,80 C32,72 44,84 58,76 C68,70 76,80 82,74 M24,62 C36,56 46,66 60,58 M30,44 C40,40 48,46 58,40" stroke="#c8a040" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
  '<path d="M44,24 q-3,-8 -9,-10 M50,23 q0,-9 0,-13 M56,24 q3,-8 9,-10" stroke="#d8b850" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M16,72 C34,80 66,80 84,72" stroke="#a87a3a" stroke-width="3" fill="none" stroke-linecap="round"/>',
  zgFenyfolt(50, 52, 24, '#fff3b0', .4) + '<g class="zg-ragyog">' + zgCsillag(38, 44, 5) + zgCsillag(66, 58, 4.2) + zgCsillag(48, 78, 3.6) + zgCsillag(76, 38, 3) + zgCsillag(26, 66, 3) + '</g>']},
 {n: "Szélcsengős kerítés", d: [
  [14, 38, 62, 86].map(function (x) { return '<path d="M' + x + ',94 V44 L' + (x - 5) + ',38 M' + x + ',44 L' + (x + 5) + ',38" stroke="#a888c8" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }).join(''),
  '<path d="M6,60 H94 M6,78 H94" stroke="#8a6aaa" stroke-width="7" stroke-linecap="round"/><path d="M6,60 H94 M6,78 H94" stroke="#c8a8e0" stroke-width="4" stroke-linecap="round"/>',
  [26, 50, 74].map(function (x) { return '<rect x="' + (x - 3) + '" y="52" width="6" height="42" rx="2" fill="#d8bcf0" stroke="#8a6aaa" stroke-width="1.6"/>'; }).join(''),
  tlCseng(20, .2) + tlCseng(80, .9),
  tlCseng(50, .5) + zgCsillag(34, 30, 3.2) + zgCsillag(70, 26, 2.8) + '<circle cx="50" cy="20" r="1.8" fill="#fff" opacity=".8"/>']},
 /* variáltak (a Bokros kert holmijaiból) */
 {n: "Kosaras virágszekér", d: [tlBk(BK_HOLMI[6].d[0]), tlBk(BK_HOLMI[6].d[1]), tlBk(BK_HOLMI[6].d[2]),
  tlHold(40, 40, .9, false, 0) + tlHold(50, 38, 1.05, false, 0) + tlHold(60, 40, .9, false, 0) + tlHold(45, 40, .8, false, 0) + tlHold(56, 40, .8, false, 0) +
  '<path d="M28,52 L72,52 L66,36 L34,36 Z" fill="#d8a860" stroke="#8a5a2a" stroke-width="1.8" stroke-linejoin="round"/><path d="M30,47 H70 M32,42 H68" stroke="#a87838" stroke-width="1.4"/><path d="M34,36 C34,22 66,22 66,36" stroke="#8a5a2a" stroke-width="2" fill="none"/>' + zgFenyfolt(50, 24, 14, '#fff', .3),
  tlBk(BK_HOLMI[6].d[4])]},
 {n: "Virágfüzér-hinta", d: [tlBk(BK_HOLMI[7].d[0]), tlBk(BK_HOLMI[7].d[1]), tlBk(BK_HOLMI[7].d[2]), tlBk(BK_HOLMI[7].d[3]),
  tlBk(BK_HOLMI[7].d[4]) + [[38, 30], [38, 44], [38, 58], [62, 30], [62, 44], [62, 58]].map(function (p, i) {
    return i % 2 ? '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.8" fill="#c8a0f0" stroke="#8a6aba" stroke-width="1"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="1" fill="#fff"/>' :
      '<g transform="translate(' + p[0] + ' ' + p[1] + ')"><path d="M-4,4 C-4,-5 4,-5 4,4 L2.4,8 L0.8,5 L-0.8,5 L-2.4,8 Z" fill="#fffaf0" stroke="#9a9ab8" stroke-width="1"/></g>'; }).join('') +
  '<path d="M18,92 q-3,-8 -7,-10 M82,92 q3,-8 7,-10" stroke="#b890e0" stroke-width="2" fill="none" stroke-linecap="round"/>']},
 {n: "Kőitató", d: [tlBk(BK_HOLMI[2].d[0]), tlBk(BK_HOLMI[2].d[1]), tlBk(BK_HOLMI[2].d[2]), tlBk(BK_HOLMI[2].d[3]),
  '<ellipse cx="50" cy="70" rx="24" ry="4" fill="#bfe0f4"/><path d="M36,69 l1,-2 l1,2 l2,1 l-2,1 l-1,2 l-1,-2 l-2,-1 z M62,70 l1,-2 l1,2 l2,1 l-2,1 l-1,2 l-1,-2 l-2,-1 z" fill="#fff"/>' + tlHold(33, 71, .9, false, 0) + tlHold(67, 71, .9, false, 0) + zgFenyfolt(50, 68, 12, '#fff', .3)]},
 {n: "Fonott pad", d: [tlBk(BK_HOLMI[4].d[0]), tlBk(BK_HOLMI[4].d[1]), tlBk(BK_HOLMI[4].d[2]),
  (function () { var o = '', x; for (x = 20; x < 80; x += 8) o += '<path d="M' + x + ',37 l5,14 M' + (x + 5) + ',37 l-5,14" stroke="#8e6440" stroke-width="1.5" stroke-linecap="round"/>'; for (x = 18; x < 84; x += 9) o += '<path d="M' + x + ',62 v6" stroke="#8e6440" stroke-width="1.6" stroke-linecap="round"/>'; return o + '<path d="M16,42 H84 M16,48 H84" stroke="#d8b078" stroke-width="1.2" opacity=".7"/>'; })(),
  tlBk(BK_HOLMI[4].d[4]) + zgCsillag(76, 30, 3.2) + zgCsillag(24, 28, 2.8)]}
];

/* ── a futó pálya állapota ── */
var TL = null;   /* { n: hány kosár van a polcon, vege, t: az animáció-azonosító } */
/* az n állapot: n teli kosár a polcon, n inda-szakasz virágzik, a fűben egy üres kosár (n < 5) */
function tlAllapot(H, n, uj, nyitva, ujKosar, vAnim) {
  var ej = !!H.ej, o = tlPolcKosarak(ej, n) + tlKapu(ej, n, nyitva, uj, vAnim);
  if (n < 5) {
    var kk = '<g id="tl-kosar-most" transform="translate(' + tlX(ej, TL_KO[0]) + ',' + TL_KO[1] + ') scale(2.2)"><g id="tl-kosar-b">' + tlKosarT(0, ej, true) + '</g></g>';
    o += ujKosar ? '<g class="bl-be">' + kk + '</g>' : kk;
  }
  return o;
}
var TL_CS_P = [[684, 424], [672, 402], [660, 382], [652, 362], [644, 344], [640, 322]];   /* a séta szikrái (a nappali koordinátákban) */
function tlCsPoz(ej) { return TL_CS_P.map(function (p) { return [tlX(ej, p[0]), p[1]]; }); }
function tlCelSVG(H) {
  TL = { n: -1, vege: false, t: 0 };
  var ej = !!H.ej, kx = tlX(ej, 640), o = '<g id="tl-cel" pointer-events="none">' +
    /* a pálya végén a kapu körül felragyog (rejtve) — a kapu MÖGÖTT */
    '<g id="tl-ragyog" style="display:none">' + zgFenyfolt(kx, 250, 130, '#fff6b0', .5) + zgFenyfolt(kx, 310, 80, '#fffbe0', .5) + '</g>' +
    '<g id="tl-dinam"></g>';
  /* a séta szikrái: holdvirág-szirmok és csillagok (rejtve) */
  tlCsPoz(ej).forEach(function (p, j) { o += '<g id="tl-cs-' + j + '" style="display:none">' + zgFenyfolt(p[0], p[1], 13, '#fff', .7) + zgCsillag(p[0], p[1], 10, '#fffbe0') + '<ellipse cx="' + (p[0] + 14) + '" cy="' + (p[1] - 8) + '" rx="3" ry="6" fill="#fff" opacity=".9" transform="rotate(30 ' + (p[0] + 14) + ' ' + (p[1] - 8) + ')"/><ellipse cx="' + (p[0] - 13) + '" cy="' + (p[1] - 4) + '" rx="2.6" ry="5.4" fill="#f4e0ff" opacity=".9" transform="rotate(-25 ' + (p[0] - 13) + ' ' + (p[1] - 4) + ')"/></g>'; });
  /* a kapuban a fény egyszer felerősödik (rejtve) */
  o += '<g id="tl-villan" style="display:none">' + zgFenyfolt(kx, 280, 150, '#fffbe0', .85) + zgFenyfolt(kx, 330, 90, '#fff', .7) + zgCsillag(kx, 250, 22, '#fff') + '</g>';
  return o + '</g>';
}
/* 0 … 1: állomásonként egy kosár telik meg (animáció: virágok pottyannak → a kosár a polcra siklik → kivirágzik egy inda-szakasz → új kosár) */
function tlCelAllit(H, f) {
  var g = blEl("tl-dinam"); if (!g || !TL) return;
  var n = Math.round(Math.max(0, Math.min(1, f)) * 5);
  if (n === TL.n && g.firstChild) return;
  var elso = TL.n < 0, uj = !elso && n > TL.n, regi = TL.n;
  TL.n = n; TL.t++;
  if (!uj || blGyors()) { g.innerHTML = tlAllapot(H, n, false, TL.vege, false, false); return; }
  tlLep(H, g, n, regi, TL.t);
}
function tlLep(H, g, n, regi, tok) {
  var ej = !!H.ej, ok = function () { return g.isConnected && TL && TL.t === tok; };
  g.innerHTML = tlAllapot(H, regi, false, TL.vege, false, false);   /* az előző állapot, benne az üres kosárral */
  var v = blEl("tl-kosar-v"), i = 0;
  var befejez = function () {   /* a végállapot: n kosár a polcon, az új inda-szakasz beúszik, az új üres kosár megjelenik */
    if (!ok()) return;
    g.innerHTML = tlAllapot(H, n, true, TL.vege, n < 5, false);
    hangCsilla();
  };
  var repul = function () {   /* a teli kosár íves pályán a polcra siklik */
    if (!ok()) return;
    var most = blEl("tl-kosar-most"); if (most && most.parentNode) most.parentNode.removeChild(most);
    g.insertAdjacentHTML("beforeend", '<g id="tl-ut"></g>');
    var ut = blEl("tl-ut"); if (!ut) { befejez(); return; }
    ut.innerHTML = tlKosarT(10, ej, false);
    var a = [tlX(ej, TL_KO[0]), TL_KO[1], 2.2], b = [tlX(ej, TL_POLC[n - 1][0]), TL_POLC[n - 1][1] - 7, 1.1], t0 = performance.now();
    requestAnimationFrame(function lep(most2) {
      if (!ok() || !ut.isConnected) return;
      var t = Math.min(1, (most2 - t0) / 700), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      ut.setAttribute("transform", "translate(" + (a[0] + (b[0] - a[0]) * e).toFixed(1) + "," + (a[1] + (b[1] - a[1]) * e - Math.sin(Math.PI * e) * 80).toFixed(1) + ") scale(" + (a[2] + (b[2] - a[2]) * e).toFixed(3) + ")");
      if (t < 1) requestAnimationFrame(lep); else befejez();
    });
  };
  var potty = function () {   /* 10 holdvirág pottyan a kosárba, egymás után */
    if (!ok()) return;
    if (!v || !v.isConnected) { befejez(); return; }
    if (i < 10) {
      v.insertAdjacentHTML("beforeend", '<g class="tl-pott">' + tlHold(-14 + (i % 5) * 7, -10 - Math.floor(i / 5) * 7, .55, ej, 0) + '</g>');
      i++; setTimeout(potty, 60);
    } else setTimeout(repul, 260);
  };
  potty();
}
function tlRossz() { zgRezzen(TL && TL.n < 5 ? "tl-kosar-b" : "tl-kapu-b"); }
/* a felső réteg: nincs lakó, csak a lüktető karika (hová koppints) */
function tlFelsoSVG(H) {
  return zgFelsoSVG('<g id="tl-lukt" style="display:none"><circle class="zg-lukt" cx="0" cy="0" r="78" fill="none" stroke="#fff" stroke-width="6"/><circle class="zg-lukt" cx="0" cy="0" r="78" fill="none" stroke="#b890e0" stroke-width="2"/></g>');
}
/* A PÁLYA ELEJÉN (H.bevezet): felirat, közben az üres kosár egyet billen; olvasható idő vagy koppintás után tovább */
function tlBevezet(H, k) {
  if (!blGyors()) zgRezzen("tl-kosar-b");
  zgMondOlvas("Szedjünk holdvirágot!", 3000, k);
}
/* PÁLYA VÉGE (a lefekvés elején): mind az 5 kosár a polcon, mind az 5 inda-szakasz virágzik, a kapu kinyílik */
function tlVege(H) {
  if (!TL) TL = { n: 5, vege: true, t: 0 };
  TL.vege = true; TL.n = 5; TL.t++;
  var g = blEl("tl-dinam"); if (g) g.innerHTML = tlAllapot(H, 5, false, true, false, true);
  var r = blEl("tl-ragyog"); if (r) { r.style.display = ""; r.classList.add("bl-be"); }
  hangCsilla();
}
function tlCsMutat(j) { var g = blEl("tl-cs-" + j); if (g && g.style.display === "none") { g.style.display = ""; g.classList.add("bl-be"); } }
/* a séta útvonala: az ébredés helyéről a fűben a kapuhoz, a küszöbig (a nyílás közepére) */
function tlUtPontok(ej) {
  return [[OSV.x, OSV.y], [tlX(ej, 690), 412], [tlX(ej, 664), 382], [tlX(ej, 648), 358], [tlX(ej, 640), 338]];
}
/* a varázsalak felébred, belép a kapu fényes nyílásába; a szikrák a lépései nyomán gyúlnak; a kapuban csilingel → k */
function tlSetal(H, k) {
  var ej = !!H.ej, u = osvenyUni(), csp = tlCsPoz(ej), si = null;
  var mind = function () { csp.forEach(function (p, j) { tlCsMutat(j); }); };
  var villan = function () { var v = blEl("tl-villan"); if (v) { v.style.display = ""; v.classList.add("tl-vill"); } };
  var ert = function () { if (si) clearInterval(si); mind(); villan(); hangCsilla(); setTimeout(k, nyugiMod() ? 0 : 1400); };   /* felirat nélkül (producer, 12-12): a kép mondja el */
  if (u.el) u.el.classList.remove("uni-alszik", "fekszik-all");
  if (blGyors() || !u.el) { var ve = tlUtPontok(ej); ve = ve[ve.length - 1]; osvenyAllit(ve[0], ve[1]); mind(); villan(); k(); return; }
  setTimeout(function () {
    if (!u.el.isConnected) return;
    var ut = tlUtPontok(ej);
    si = setInterval(function () {
      if (!u.el.isConnected) { clearInterval(si); return; }
      csp.forEach(function (p, j) { if (OSV.y <= p[1] + 14) tlCsMutat(j); });
    }, 90);
    osvenyMegy(uniGorbePontok(uniSimaGorbe(ut)), { seta: true }, ert);
  }, 400);
}
/* a lefekvés után, az új holmi megmaradása ELŐTT (H.vegeVar): „Koppints a kapura!” → a varázsalak belép a kapun → k */
function tlVegeVar(H, k) {
  var u = osvenyUni();
  if (!u.hely || !u.el) { k(); return; }
  var lu = blEl("tl-lukt"), hol = [tlX(H.ej, 640), 300];
  if (lu) { lu.setAttribute("transform", "translate(" + hol[0] + "," + hol[1] + ")"); lu.style.display = ""; }
  zgFelirat("Koppints a kapura!"); mondd("Koppints a kapura!");
  zgVarKopp(function (e) { return zgKozel(e, hol, 100); }, function () {
    if (lu) lu.style.display = "none";
    zgFelirat(null);
    tlSetal(H, k);
  }, null, true);
}

function tlSzoba(o) {
  return zgSzoba(o, { cel: tlCelSVG, celAllit: tlCelAllit, vege: tlVege, vegeVar: tlVegeVar, rossz: function () { tlRossz(); }, felso: function (H) { return tlFelsoSVG(H); }, bevezet: tlBevezet });
}

/* ═════ a hátterek ═════ */
var TL_DEFS = '<defs>' + zgEg("tl-eg-nap", "#cfe8ff", "#eaf4ff") + zgEg("tl-eg-este", "#d8a0c0", "#f6a888", "#fde2b8") + zgEg("tl-eg-ej", "#16204a", "#2a2a62") +
  zgEg("tl-kapu-ut", "#fff2a8", "#fffbe0", "#d8f0a8") + zgEg("tl-kapu-ut-ej", "#dce6ff", "#f6f8ff", "#bcd0f0") + '</defs>';
var TL_CSS = '<style>.tl-drift{animation:tlDrift 22s ease-in-out infinite}@keyframes tlDrift{0%,100%{transform:translateX(-34px)}50%{transform:translateX(34px)}}' +
  '.tl-lep{animation:tlLep 9s ease-in-out infinite}@keyframes tlLep{0%,100%{transform:translate(0,0)}25%{transform:translate(70px,-34px)}50%{transform:translate(140px,8px)}75%{transform:translate(60px,30px)}}' +
  '.tl-pott{animation:tlPott .5s ease-in both}@keyframes tlPott{from{transform:translateY(-46px);opacity:0}to{transform:translateY(0);opacity:1}}' +
  '.tl-vill{animation:tlVill 1.6s ease-out forwards}@keyframes tlVill{0%{opacity:0}35%{opacity:1}100%{opacity:.6}}' +
  '@media (prefers-reduced-motion:reduce){.tl-drift,.tl-lep,.tl-pott,.tl-vill{animation:none}}</style>';
/* tündérfű-szálak csoportokban, lassan ringanak (a mozgás fontos) */
function tlFu(mod) {
  var s = '', c = mod === 2 ? '#5a6aa8' : mod === 1 ? '#9a7ac0' : '#a88ad0', i, x, y;
  for (i = 0; i < 44; i++) {
    x = (i * 137 + 40) % 1180 + 10; y = 322 + (i * 71) % 228;
    s += '<g>' + zgForg(-5, 5, x, y, (2.2 + (i % 4) * .35).toFixed(2), -(i % 6) * .5) + '<path d="M' + x + ',' + y + ' q-5,-18 -12,-28 M' + x + ',' + y + ' q3,-22 10,-32 M' + x + ',' + y + ' q-1,-14 1,-24" stroke="' + c + '" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/></g>';
  }
  return s;
}
/* mod: 0 nappal · 1 este · 2 éjjel */
function tlBg(mod) {
  var ej = mod === 2, s = ZG_CSS + ZG_DEFS + TL_DEFS + TL_CSS, i, feny = ej ? .7 : mod === 1 ? .3 : 0;
  s += '<rect width="1200" height="560" fill="url(#' + ['tl-eg-nap', 'tl-eg-este', 'tl-eg-ej'][mod] + ')"/>';
  if (ej) s += zgCsillagok(90, 0, 1200, 0, 260, 5) + tlFolt(920, 110, 120, '#e8f0ff', .45) + '<circle cx="920" cy="110" r="44" fill="#f8f6e8"/><circle cx="906" cy="100" r="7" fill="#e6e2d0" opacity=".6"/><circle cx="934" cy="124" r="5" fill="#e6e2d0" opacity=".5"/>';
  else s += (mod === 1 ? zgCsillagok(20, 0, 1200, 0, 150, 7) + tlFolt(180, 300, 240, '#ffb878', .75) : tlFolt(190, 100, 150, '#fff6c8', .9) + tlFolt(190, 100, 70, '#ffffff', .7));   /* a nap: sugaras fényfolt, nem éles korong */
  if (!ej) [[330, 90, 1], [700, 60, .8], [1000, 120, 1.1]].forEach(function (p, j) {
    s += '<g class="tl-drift" style="animation-delay:-' + (j * 6) + 's"><g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + p[2] + ')" opacity="' + (mod ? .6 : .85) + '"><ellipse cx="0" cy="0" rx="60" ry="16" fill="' + (mod ? '#ffe4e0' : '#fff') + '"/><ellipse cx="-24" cy="-10" rx="28" ry="14" fill="' + (mod ? '#ffe4e0' : '#fff') + '"/><ellipse cx="22" cy="-14" rx="34" ry="16" fill="' + (mod ? '#ffe4e0' : '#fff') + '"/></g></g>'; });
  /* a lila tündérfű-domb és az elülső zöld rét */
  s += '<path d="M0,250 Q220,196 480,236 T960,222 T1200,240 V560 H0 Z" fill="' + ['#c8b4e0', '#b496c8', '#2e3a6a'][mod] + '"/>' +
    '<path d="M0,306 Q300,278 620,298 T1200,292 V560 H0 Z" fill="' + ['#b8d890', '#a8c080', '#2a4a5a'][mod] + '"/>';
  s += tlFu(mod);
  if (!ej) s += tlKerites(mod);
  s += tlSov(mod) + tlPolcFa(ej);
  /* a kosár mellett pár holdvirág-tő */
  s += tlHold(tlX(ej, 408), 352, 2.0, ej, feny, 0) + tlHold(tlX(ej, 516), 350, 1.8, ej, feny, .8);
  /* szétszórt holdvirág-harangok, enyhén bólogatnak */
  [[135, 452], [225, 496], [360, 470], [565, 520], [795, 486], [1050, 462], [1140, 516], [90, 530], [960, 540]].forEach(function (p, j) { s += tlHold(p[0], p[1], 2.4, ej, feny, (j % 5) * .5); });
  s += ej ? zgSzentjanos([[300, 250], [700, 300], [900, 380], [200, 470], [1000, 450], [450, 420], [820, 240]], "#cfe0ff") :
    tlLepke(230, 330, 0, '#f4a0c8') + tlLepke(760, 400, 4, '#a0d8f0') + zgSzentjanos([[420, 300], [860, 330], [260, 440], [980, 420]], mod ? "#ffe8c0" : "#fff6d8");
  s += tlAgy(ej ? 520 : 700, 470, mod);
  /* elöl virágos szegély holdvirágokkal */
  s += '<path d="M0,536 C150,520 330,546 520,532 C720,518 900,544 1200,528 V560 H0 Z" fill="' + (ej ? '#2e5a58' : mod ? '#98b878' : '#a8d080') + '" stroke="' + (ej ? '#1c3a3c' : '#5a8a4a') + '" stroke-width="2"/>';
  for (i = 0; i < 14; i++) s += tlHold(40 + i * 86, 552 - (i % 2) * 5, 1.7, ej, feny, (i % 4) * .6);
  return s;
}
function tlHatter(v) { return tlBg(v && v.ns === "este" ? 1 : 0); }
function tlEjHatter(v) { return tlBg(2); }

/* a 8 holmi helye a nappali tónál: hátul (y≈352) Holdvirág-ágyás · Pitypang-lámpasor · Szénakazal, elöl (y≈488) a többi.
   (A hátsó sorban csak 3 hely van: a kapu, a kosár, a polc és a sövény elé nem állhat holmi.) */
var TL_NAP_T = [   /* hátul csak 2 fér el (kerítés, kosár, kapu, polc, sövény között), elöl 6, a fű-fészek két oldalán */
  zgHolmiTargy(TL_HOLMI, 0, 1085, 488, [995, 394], [[0, 0, 1.1]]),
  zgHolmiTargy(TL_HOLMI, 1, 345, 352, [255, 392], [[0, 0, 1.05]]),
  zgHolmiTargy(TL_HOLMI, 2, 815, 352, [735, 392], [[0, 0, 1.05]]),
  zgHolmiTargy(TL_HOLMI, 3, 250, 488, [345, 394], [[0, 0, 1.05]]),
  zgHolmiTargy(TL_HOLMI, 4, 380, 488, [470, 394], [[0, 0, 1.1]]),
  zgHolmiTargy(TL_HOLMI, 5, 510, 488, [590, 394], [[0, 0, 1.05]]),
  zgHolmiTargy(TL_HOLMI, 6, 845, 488, [790, 394], [[0, 0, 1.05]], "zg-ezust"),   /* kőszínű itató */
  zgHolmiTargy(TL_HOLMI, 7, 965, 488, [890, 394], [[0, 0, 1.1]])
];
/* a Holdlegelőn ugyanaz a 8 holmi más színben, méretben, helyen, tükörben; 1–2 holmi több példányban */
var TL_EJ_T = [
  zgHolmiTargy(TL_HOLMI, 0, 150, 492, [270, 394], [[-38, 0, .7], [0, 5, .62], [38, -1, .7, 1]], "zg-viola"),   /* három kis holdvirág-ágyás */
  zgHolmiTargy(TL_HOLMI, 1, 850, 356, [940, 394], [[-30, 0, .8], [32, 4, .7, 1]], "zg-ezust"),                  /* két pitypang-lámpasor */
  zgHolmiTargy(TL_HOLMI, 2, 381, 356, [480, 394], [[0, 0, .9, 1]], "zg-csill"),                                 /* tükrözött, csillámló szénakazal */
  zgHolmiTargy(TL_HOLMI, 3, 960, 356, [880, 394], [[0, 0, .85]], "zg-viola"),                                   /* kisebb, lila szélcsengős kerítés */
  zgHolmiTargy(TL_HOLMI, 4, 310, 492, [210, 394], [[0, 0, 1.1, 1]], "zg-csill"),                                /* tükrözött szekér */
  zgHolmiTargy(TL_HOLMI, 5, 735, 492, [830, 394], [[0, 0, 1.1]], "zg-kek"),                                     /* kék virágfüzér-hinta */
  zgHolmiTargy(TL_HOLMI, 6, 890, 492, [800, 394], [[0, 0, 1, 1]], "zg-viola"),                                  /* lila kőitató */
  zgHolmiTargy(TL_HOLMI, 7, 1035, 492, [945, 394], [[0, 0, 1.1]], "zg-csill")                                   /* csillagfényű fonott pad */
];

BELSO.tunderlegelo = tlSzoba({
  nev: "Tündérlegelő",
  fal: "#e0d4f0", padlo: "#b8d890",
  hideg: ["#4a4a80", 0.18], meleg: ["#fff0c0", 0.1],   /* a kapu kinyílásával a rét melegebb lesz (folyamatos) */
  hatter: tlHatter,
  ajto: [170, 392], kint: [70, 384],   /* a kerítés átlépő-lépcsője vezet ki az utcára */
  lampa: [640, 220], feny: { x: 640, y: 250, r: 320, sk: 0.25 },
  fekhely: { x: 700, y: 470 },
  darabTargyak: TL_NAP_T,
  /* a 8. holmi után a jobb szélen a lila sövény indái szétnyílnak: mögötte éjkék ég csillagokkal és teliholddal */
  ajto2: { x: 1110, y: 300, felirat: "Kinyílt a sövénykapu!", rajz: function () {
    return tlFolt(1110, 310, 66, '#c8d4ff', .45) +
      '<path d="M1076,352 V312 C1076,274 1144,274 1144,312 V352 Z" fill="url(#tl-eg-ej)" stroke="#5a8a48" stroke-width="5" stroke-linejoin="round"/>' + zgCsillagok(7, 1086, 1134, 292, 346, 5) +
      '<circle cx="1112" cy="304" r="9" fill="#fff6d0"/><circle cx="1109" cy="301" r="2" fill="#e8e0b8" opacity=".6"/>' +
      '<path d="M1086,354 L1034,400 L1186,400 L1134,354 Z" fill="#cfe0ff" opacity=".28"/>'; } },
  szobak: [tlSzoba({
    nev: "Holdlegelő",
    fal: "#2a2a62", padlo: "#2a4a5a",
    hideg: ["#0e1430", 0.25], meleg: ["#e0e8ff", 0.08],
    hatter: tlEjHatter,
    ajto: [1030, 392], kint: [1104, 380],   /* a visszakapu a sövény boltíve (jobbra): mögötte a nappali rét fénye */
    lampa: [560, 220], feny: { x: 560, y: 250, r: 320, sk: 0.25 },
    ej: true,
    fekhely: { x: 520, y: 470 },
    darabTargyak: TL_EJ_T
  })]
});
blSzobak("tunderlegelo");
