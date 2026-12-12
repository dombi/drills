/* ============ 6k2i) 🍯 LÉPES-PINCE (Kanyargó utca, a Nagy ház pincéje → erdo-melye) — az ötödik zug a közös zug-motoron (zug.js) ============
   Rajzterv: Matekos\allomasok-kanyargo-utca-pince-ujra-rajzterv.html (mind A, producer 12-12, lakó NINCS). A régi pince helyére jön:
   a kulcs MARAD `pince` (a gyerekek gyűjteménye így magától átjön); ez a fájl a belso.js UTÁN töltődik, és felülírja a BELSO.pince-t.
   Kint az utcán a présház 5 állapota marad (azt nem ez a fájl rajzolja).
   • A kép: boltíves járat a domb belsejében, mályva-barna fal, fénylő gyökerek lógnak a boltozatról, a szellőző-lyukban látszik a napszak,
     fényméhek köröznek, balra a nyitott ajtó, hátul a nagy lép.
   • A cél: a lép soronként, alulról fölfelé megtelik arany mézzel (5 sor, állomásonként egy). Csak a kész sorok + a soron következő
     halványan dereng látszik (a cél nem mutatja, mennyi van hátra).
   • Nincs lakó. A pálya végén a varázsalak felébred, odasétál a lép alá, és megérinti: a lép felragyog, a gyökér-lámpások kigyúlnak,
     a méhek körtáncot járnak (felirat nélkül).
   • Rossz válasznál egy fényméh halkan megrezzen (nincs csúfolás).
   • Darabos mód: játékonként 1 holmi 5 darabból, örökre marad. 4 új (Fonott méhkas-lámpás · Gyökérhinta · Borostyán-kristály ·
     Mézcsurgató kerék) + 4 variált (Borostyán lámpás-gomba · Hordó-pad · Csupor-itató · Szalma-függőágy). A 8. után a jobb hátsó fülkében
     kinyílik a kerek lépajtó → Csillagméz-terem: kék-ezüst kristály-lép, csillagok a gyökerek végén, tükrös elrendezés.
   Előtag: lp-/LP_ (ütközés ellen). A játék game.js-ébe injektálva fut (zug.js, bokros-kert.js, kortefa.js és belso.js után). */

function lpX(ej, x) { return ej ? 1200 - x : x; }   /* az éjszakai szoba tükrözi a járműpontokat */
function lpAn(s) { return nyugiMod() ? '' : s; }      /* SMIL-animáció, nyugi-módban nincs */
var LP_K = "#3c2f5e";                                 /* a rajzterv körvonal-színe */
/* a lágy fényfoltok színátmenetei (a bg defs-ében; a rejtett csoportok is hivatkozhatnak rájuk) */
function lpGrad(id, c) { return '<radialGradient id="lp-g-' + id + '"><stop offset="0" stop-color="' + c + '"/><stop offset=".45" stop-color="' + c + '" stop-opacity=".6"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient>'; }
/* nagy, lágy fényfolt: key = arany | krem | kek | feher */
function lpFolt(x, y, r, key, o) { return '<circle class="zg-ragyog" cx="' + x + '" cy="' + y + '" r="' + Math.round(r * 1.4) + '" fill="url(#lp-g-' + key + ')" opacity="' + (o || .6) + '"/>'; }
function lpHex(x, y, r) { var p = '', k, a; for (k = 0; k < 6; k++) { a = Math.PI / 3 * k + Math.PI / 6; p += (k ? 'L' : 'M') + (x + r * Math.cos(a)).toFixed(1) + ' ' + (y + r * Math.sin(a)).toFixed(1); } return p + 'Z'; }

/* ── a lép: közép (600, 215), cella-sugár 24, 5 sor (5, 6, 5, 6, 5 cella), alulról fölfelé telik ── */
var LP_OSZL = [5, 6, 5, 6, 5], LP_R = 24, LP_W = 24 * 1.732, LP_CX = 600, LP_CY = 215;
function lpCella(j, i) { return [LP_CX + (i - (LP_OSZL[j] - 1) / 2) * LP_W, LP_CY + (2 - j) * LP_R * 1.5]; }
/* n sor kész; a soron következő (n) halványan dereng (ids = a cellák kapnak id-t: ide gyúl az új sor); ujDer = az új derengő sor beúszik */
function lpLepSVG(ej, n, ids, ujDer) {
  var arany = ej ? '#9ccaf0' : '#f6c445', der = ej ? '#cfe4f5' : '#f8e3a4', ker = ej ? '#6a8ab8' : '#a8763c', j, i, c;
  var o = '<ellipse cx="' + LP_CX + '" cy="' + LP_CY + '" rx="150" ry="125" fill="url(#' + (ej ? 'lp-mf-kek' : 'lp-mf-mez') + ')" opacity="' + (.25 + n * .12).toFixed(2) + '"/>';
  for (j = 0; j < n && j < 5; j++) {   /* a kész sorok: arany méz, fénypötty, halk lüktetés */
    o += '<g class="lp-lukt" style="animation-delay:-' + (j * .7).toFixed(1) + 's">';
    for (i = 0; i < LP_OSZL[j]; i++) {
      c = lpCella(j, i);
      o += '<path d="' + lpHex(c[0], c[1], LP_R) + '" fill="' + arany + '" stroke="' + ker + '" stroke-width="2"/><circle cx="' + (c[0] - LP_R * .3).toFixed(1) + '" cy="' + (c[1] - LP_R * .3).toFixed(1) + '" r="' + (LP_R * .18).toFixed(1) + '" fill="#fffbe6" opacity=".85"/>';
    }
    o += '</g>';
  }
  if (n < 5) {   /* a soron következő sor halványan dereng; a fölötte lévők NEM látszanak */
    o += '<g' + (ujDer ? ' class="bl-be"' : '') + '><g id="lp-der-feny" style="opacity:0;transition:opacity .6s">' + zgFenyfolt(LP_CX, LP_CY + (2 - n) * LP_R * 1.5, 62, ej ? '#cfe4ff' : '#ffe27a', .7) + '</g>';
    for (i = 0; i < LP_OSZL[n]; i++) {
      c = lpCella(n, i);
      o += '<path' + (ids ? ' id="lp-c-' + i + '"' : '') + ' d="' + lpHex(c[0], c[1], LP_R) + '" fill="' + der + '" stroke="' + ker + '" stroke-width="2" opacity=".45"/>' +
        (ids ? '<circle id="lp-h-' + i + '" style="display:none" cx="' + (c[0] - LP_R * .3).toFixed(1) + '" cy="' + (c[1] - LP_R * .3).toFixed(1) + '" r="' + (LP_R * .18).toFixed(1) + '" fill="#fffbe6" opacity=".85"/>' : '');
    }
    o += '</g>';
  }
  return o;
}

/* ── a fénylő gyökerek a boltozatról: [x, hossz, hajlás-irány]; a végükön gyökér-lámpás (éjjel csillag) ── */
var LP_GY = [[300, 112, -1], [372, 84, 1], [436, 58, -1], [770, 66, 1], [836, 100, -1], [905, 124, 1], [1010, 70, -1]];
function lpVy(x) { var t = x / 1200; return 150 * (1 - t) * (1 - t) + 2 * (-20) * t * (1 - t) + 150 * t * t; }   /* a boltozat alsó éle az x-nél */
function lpGyVeg(g) { return [g[0], lpVy(g[0]) - 12 + g[1]]; }
/* a gyökér-lámpás: mod 0 nappal · 1 este (erősebb) · 2 éjjel (halványkék csillag) */
function lpLampa(x, y, mod, i) {
  if (mod === 2) return zgFenyfolt(x, y, 11, '#bcd4ff', .55) + zgCsillag(x, y, 7, '#dff0ff');
  return '<circle class="zg-ragyog" style="animation-delay:-' + (i * .6).toFixed(1) + 's" cx="' + x + '" cy="' + y + '" r="' + (mod === 1 ? 17 : 12) + '" fill="#ffd76a" opacity="' + (mod === 1 ? .85 : .55) + '" filter="url(#zg-elmos)"/>' +
    '<circle cx="' + x + '" cy="' + y + '" r="6.5" fill="#ffd76a" stroke="' + LP_K + '" stroke-width="1.5"/>';
}
function lpGyokSVG(mod) {
  var ej = mod === 2, o = '';
  LP_GY.forEach(function (g, i) {
    var x = g[0], y0 = Math.round(lpVy(x) - 12), L = g[1], d = g[2];
    o += '<g>' + zgForg(-2.6, 2.6, x, y0, (4.2 + i * .45).toFixed(2), -(i * .8).toFixed(1)) +
      '<path d="M' + x + ',' + y0 + ' q' + (8 * d) + ',' + (L / 2) + ' 0,' + L + '" stroke="' + (ej ? '#7a8ab8' : '#8a6a4a') + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>' +
      '<path d="M' + x + ',' + Math.round(y0 + L * .38) + ' q' + (9 * d) + ',8 ' + (15 * d) + ',24" stroke="' + (ej ? '#7a8ab8' : '#8a6a4a') + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      lpLampa(x, y0 + L, mod, i) + '</g>';
  });
  return o;
}

/* ── a fényméhek (a cél rétegében; a rajzterv mehek-je ×1.5): külön külső g (sodródik), benne egy belső g (ez rezzen), abban a méh ── */
function lpMeh(i, x, y, ej, cl, dur, kes) {
  var test = ej ? '#9ccaf0' : '#f6c445', glow = ej ? '#cfe4ff' : '#ffe27a';
  return '<g id="lp-meh-' + i + '" class="' + cl + '" style="animation-duration:' + dur + 's;animation-delay:-' + kes + 's"><g id="lp-mehb-' + i + '"><g transform="translate(' + x + ' ' + y + ')">' +
    '<circle r="13" fill="' + glow + '" opacity=".5" filter="url(#zg-elmos)"/><ellipse rx="8" ry="6" fill="' + test + '" stroke="' + LP_K + '" stroke-width="1.8"/><path d="M-2,-5 V5 M3,-5 V5" stroke="' + LP_K + '" stroke-width="1.4" opacity=".55"/>' +
    '<g>' + lpAn('<animateTransform attributeName="transform" type="scale" values="1 1;1 .55;1 1" dur=".32s" repeatCount="indefinite"/>') + '<path d="M-2,-5 q-6,-12 -12,-3 M2,-5 q6,-12 12,-3" fill="#fff" fill-opacity=".85" stroke="' + LP_K + '" stroke-width="1.2"/></g>' +
    '</g></g></g>';
}
/* kis fényméh a holmikban (100×100-as keret) */
function lpKisMeh(x, y, d) {
  return '<g class="zg-lebeg" style="animation-delay:-' + d + 's"><g transform="translate(' + x + ' ' + y + ')"><circle r="7" fill="#ffe27a" opacity=".5" filter="url(#zg-elmos)"/><ellipse rx="4.2" ry="3.2" fill="#f6c445" stroke="#7a4e24" stroke-width="1.2"/>' +
    '<path d="M-1,-2 q-3,-6 -6,-1 M1,-2 q3,-6 6,-1" fill="#fff" stroke="#7a4e24" stroke-width=".8"/></g></g>';
}

/* ── a fekhely: szalmaágy (puha szalmakupac, pár kis virággal) ── */
function lpAgy(x, y, ej) {
  var c = ej ? ['#aab4d8', '#5a6aa0', '#d4dcf4'] : ['#e8cc78', '#a8863c', '#f6e4a0'], o = '', i;
  o += '<ellipse cx="' + x + '" cy="' + (y + 7) + '" rx="100" ry="16" fill="#1c1428" opacity=".25"/>' +
    '<ellipse cx="' + x + '" cy="' + y + '" rx="90" ry="23" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.5"/>';
  for (i = -4; i <= 4; i++) o += '<path d="M' + (x + i * 18) + ',' + (y + 9) + ' q-8,-18 -18,-24 M' + (x + i * 18 + 6) + ',' + (y + 7) + ' q5,-20 14,-26 M' + (x + i * 18 - 4) + ',' + (y + 2) + ' l16,-8" stroke="' + c[2] + '" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".9"/>';
  [[-76, 12, '#f5a0b8'], [70, 14, '#fff'], [-10, 24, '#b7a0d8']].forEach(function (p) {
    o += '<circle cx="' + (x + p[0]) + '" cy="' + (y + p[1]) + '" r="5.5" fill="' + (ej ? '#d8e4ff' : p[2]) + '" stroke="' + c[1] + '" stroke-width="1.2"/><circle cx="' + (x + p[0]) + '" cy="' + (y + p[1]) + '" r="2" fill="#f8e070"/>'; });
  return o;
}

/* ── a bal oldali nyitott ajtó (nappali szobában; az este narancsosabb fényű) és a jobb hátsó fülke / kerek lépajtó ── */
function lpAjtoBal(mod) {
  var f = mod === 1 ? '#ffd9a0' : '#fff3c4', cs = mod === 1 ? '#ffcf8a' : '#fff3c4';
  return '<path d="M15,320 H165 L390,404 H60 Z" fill="' + cs + '" opacity="' + (mod === 1 ? .45 : .35) + '"/>' +
    '<path d="M15,320 V240 Q90,160 165,240 V320 Z" fill="' + f + '" stroke="' + LP_K + '" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M165,320 V240 Q177,224 192,246 V334 Z" fill="#bd8759" stroke="' + LP_K + '" stroke-width="3.4" stroke-linejoin="round"/>' +
    '<path d="M45,322 q15,-40 30,0 M105,326 q12,-30 24,0" stroke="#7fb86a" stroke-width="4" fill="none" stroke-linecap="round"/>';
}
function lpFulke() {   /* 8 holmi előtt: sima, lekerekített, árnyékos falfelület (semmi nem jelzi az ajtót) */
  return '<path d="M994,322 V250 Q994,190 1060,190 Q1126,190 1126,250 V322 Z" fill="#5a4258" opacity=".22" stroke="none" stroke-linejoin="round"/>';
}
/* a kerek, lépmintás ajtó: arany keret, hatszög-minta; a közepe nyitva. ej: belülről nézve, mögötte a meleg pince-fény; különben mögötte a kék-ezüst éjszaka */
function lpKerekAjto(ej) {
  var o = lpFolt(1060, 258, 74, ej ? 'arany' : 'kek', .45) +
    '<circle cx="1060" cy="256" r="68" fill="#f6c445" stroke="' + LP_K + '" stroke-width="5"/>', i, a;
  for (i = 0; i < 12; i++) { a = i * Math.PI / 6; o += '<path d="' + lpHex(1060 + 57 * Math.cos(a), 256 + 57 * Math.sin(a), 8.5) + '" fill="#f8e3a4" stroke="#a8763c" stroke-width="1.6"/>'; }
  if (ej) o += '<circle cx="1060" cy="256" r="46" fill="#fff0c0" stroke="#a8763c" stroke-width="3"/>' + lpFolt(1060, 262, 40, 'arany', .8) +
    '<path d="M1060,296 q-30,-8 -42,-30 M1060,296 q30,-8 42,-30" stroke="#e8c070" stroke-width="3" fill="none" opacity=".6"/>' +
    '<path d="M1124,322 L1000,402 L1130,402 Z" fill="#fff0c0" opacity=".3"/>';
  else o += '<circle cx="1060" cy="256" r="46" fill="url(#lp-eg-ej)" stroke="#a8763c" stroke-width="3"/>' + zgCsillagok(6, 1030, 1090, 230, 282, 5) +
    '<circle cx="1082" cy="240" r="2.4" fill="#fff"/><path d="M1126,322 L1000,402 L1130,402 Z" fill="#cfe4ff" opacity=".3"/>';
  return o;
}

/* ── a 8 holmi, mindegyik 5 darab (100×100-as keret, talaj y=92) ── */
function lpBk(s) { return s.replace(/bk-elmos/g, 'zg-elmos').replace(/bk-ragyog/g, 'zg-ragyog').replace(/bk-lebeg/g, 'zg-lebeg'); }   /* a Bokros kert holmijai a saját szűrőjükkel/animációjukkal */
var LP_HOLMI = [
 {n: "Fonott méhkas-lámpás", d: [
  '<path d="M24,92 q-6,-54 26,-66 q32,12 26,66 Z" fill="#e8b860" stroke="#7a4e24" stroke-width="2.5" stroke-linejoin="round"/>',
  '<path d="M27,80 H73 M26,66 H74 M31,52 H69 M40,40 H60" stroke="#a8763c" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
  '<path d="M43,92 v-12 q7,-9 14,0 v12 Z" fill="#ffe27a" stroke="#7a4e24" stroke-width="2" stroke-linejoin="round"/>',
  zgFenyfolt(50, 64, 30, '#ffe27a', .4),
  '<circle cx="50" cy="22" r="4.2" fill="#a8763c" stroke="#7a4e24" stroke-width="1.4"/>' + lpKisMeh(24, 50, 0) + lpKisMeh(78, 36, 1.4) + zgCsillag(66, 20, 3) + '<circle cx="34" cy="26" r="1.8" fill="#fff" opacity=".85"/>']},
 {n: "Gyökérhinta", d: [
  '<path d="M26,92 C22,70 30,40 32,16 M74,92 C78,70 70,40 68,16" stroke="#8a6a4a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M26,91 q-8,3 -16,1 M27,92 q8,2 15,0 M74,91 q8,3 16,1 M73,92 q-8,2 -15,0" stroke="#8a6a4a" stroke-width="3" fill="none" stroke-linecap="round"/>',
  '<path d="M32,16 Q50,0 68,16" stroke="#8a6a4a" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="50" cy="6" r="3" fill="#a8845a" stroke="#6a4a2a" stroke-width="1.2"/>',
  '<path d="M40,8 V70 M60,8 V70" stroke="#c8b898" stroke-width="2.4"/>',
  '<rect x="28" y="70" width="44" height="9" rx="4" fill="#bd8759" stroke="#6e4a2e" stroke-width="2.2"/>',
  zgFenyfolt(31, 42, 11, '#ffd76a', .55) + '<circle cx="31" cy="42" r="5" fill="#ffd76a" stroke="#7a4e24" stroke-width="1.4" class="zg-ragyog"/>' + zgFenyfolt(69, 32, 11, '#ffd76a', .55) + '<circle cx="69" cy="32" r="5" fill="#ffd76a" stroke="#7a4e24" stroke-width="1.4" class="zg-ragyog" style="animation-delay:-1.2s"/>' + zgCsillag(50, 30, 3)]},
 {n: "Borostyán-kristály", d: [
  '<path d="M20,92 L29,78 H71 L80,92 Z" fill="#b8aa98" stroke="#6a5a48" stroke-width="2.2" stroke-linejoin="round"/><path d="M34,84 h12 M56,87 h10" stroke="#8a7a68" stroke-width="1.4"/>',
  '<path d="M50,16 L70,48 L62,80 H38 L30,48 Z" fill="#f2a63a" stroke="#8a4a14" stroke-width="2.4" stroke-linejoin="round" opacity=".95"/>',
  '<path d="M50,16 V80 M30,48 H70 M50,16 L38,80 M50,16 L62,80" stroke="#fff3c4" stroke-width="1.8" fill="none" opacity=".85"/>',
  '<circle cx="45" cy="62" r="4.2" fill="#5a3a1a"/><circle cx="43.6" cy="60.6" r="1.2" fill="#fff3c4"/><circle cx="58" cy="40" r="2" fill="#fff3c4" opacity=".9"/>',
  zgFenyfolt(50, 52, 26, '#ffd76a', .5) + zgCsillag(76, 28, 3.6) + zgCsillag(24, 36, 2.8)]},
 {n: "Mézcsurgató kerék", d: [
  '<path d="M22,92 L47,46 M78,92 L53,46 M30,76 H70" stroke="#8a6a4a" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M12,92 H34 M66,92 H88" stroke="#6e4a2e" stroke-width="3" stroke-linecap="round"/>',
  '<circle cx="50" cy="44" r="27" fill="none" stroke="#bd8759" stroke-width="5"/><circle cx="50" cy="44" r="27" fill="none" stroke="#e0b078" stroke-width="1.4" stroke-dasharray="4 5"/>',
  '<g>' + lpAn('<animateTransform attributeName="transform" type="rotate" values="0 50 44;360 50 44" dur="16s" repeatCount="indefinite"/>') + '<path d="M50,19 V69 M25,44 H75 M32,26 L68,62 M68,26 L32,62" stroke="#bd8759" stroke-width="3" stroke-linecap="round"/></g>',
  '<circle cx="50" cy="44" r="6.5" fill="#8a6a4a" stroke="#6e4a2e" stroke-width="2"/><circle cx="48.4" cy="42.4" r="1.6" fill="#e0b078"/>',
  '<path d="M74,50 q6,12 0,28" stroke="#f6c445" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M58,82 h28 l-3,10 h-22 Z" fill="#e9dcc8" stroke="#8a7458" stroke-width="2" stroke-linejoin="round"/><ellipse cx="72" cy="82" rx="14" ry="3.6" fill="#f6c445" stroke="#a8763c" stroke-width="1.4"/>' + zgFenyfolt(72, 82, 12, '#ffe27a', .4) + zgCsillag(18, 30, 3)]},
 /* variáltak (a Bokros kert / a Körtefa korona holmijaiból) */
 {n: "Borostyán lámpás-gomba", d: BK_HOLMI[0].d.map(lpBk)},
 {n: "Hordó-pad", d: [
  '<path d="M17,66 Q9,79 17,92 H37 Q45,79 37,66 Z" fill="#c89458" stroke="#6e4a2e" stroke-width="2.2" stroke-linejoin="round"/><path d="M63,66 Q55,79 63,92 H83 Q91,79 83,66 Z" fill="#c89458" stroke="#6e4a2e" stroke-width="2.2" stroke-linejoin="round"/><path d="M13,73 H41 M12,85 H42 M59,73 H87 M58,85 H88" stroke="#8a5a2e" stroke-width="2" fill="none"/>',
  lpBk(BK_HOLMI[4].d[1]), lpBk(BK_HOLMI[4].d[2]), lpBk(BK_HOLMI[4].d[3]),
  lpBk(BK_HOLMI[4].d[4]) + '<ellipse cx="27" cy="66" rx="9" ry="2.6" fill="#a8763c" stroke="#6e4a2e" stroke-width="1.2"/><ellipse cx="73" cy="66" rx="9" ry="2.6" fill="#a8763c" stroke="#6e4a2e" stroke-width="1.2"/>']},
 {n: "Csupor-itató", d: [lpBk(BK_HOLMI[3].d[0]), lpBk(BK_HOLMI[3].d[1]),
  '<path d="M32,58 C26,44 32,28 50,28 C68,28 74,44 68,58 Z" fill="#f4ecd8" stroke="#8a7458" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="50" cy="28" rx="14" ry="4" fill="#e9dcc8" stroke="#8a7458" stroke-width="2"/>',
  '<path d="M30,44 Q50,54 70,44 L69,51 Q50,61 31,51 Z" fill="#d9555f" stroke="#8a2a34" stroke-width="1.6" stroke-linejoin="round"/><path d="M70,38 C84,38 84,54 68,54" stroke="#8a7458" stroke-width="3" fill="none" stroke-linecap="round"/>',
  '<ellipse cx="50" cy="28" rx="11.5" ry="3" fill="#f6c445"/><path d="M60,29 q4,6 0,14" stroke="#f6c445" stroke-width="3" fill="none" stroke-linecap="round"/>' + zgFenyfolt(50, 28, 11, '#fff3b0', .4) + zgCsillag(28, 26, 2.8)]},
 {n: "Szalma-függőágy", d: [KF_HOLMI[4].d[0], KF_HOLMI[4].d[1], KF_HOLMI[4].d[2], KF_HOLMI[4].d[3],
  KF_HOLMI[4].d[4] + '<path d="M24,54 q8,10 16,6 M44,62 q8,6 16,2 M62,58 q6,2 12,-4 M30,48 l7,5 M56,52 l8,4" stroke="#c9a24a" stroke-width="1.8" fill="none" stroke-linecap="round"/>']}
];

/* ── a futó pálya állapota ── */
var LP = null;   /* { n: hány sor telt meg, vege, t: az animáció-azonosító } */
var LP_CS_P = [[470, 150], [515, 108], [600, 88], [690, 110], [735, 168], [740, 262]];   /* a végi szikrák a lép szélén */
function lpCelSVG(H) {
  LP = { n: -1, vege: false, t: 0 };
  var ej = !!H.ej, o = '<g id="lp-cel" pointer-events="none">' +
    /* a pálya végén a lép körül nagy méz-fényfolt (rejtve) — a lép MÖGÖTT */
    '<g id="lp-ragyog" style="display:none">' + lpFolt(LP_CX, LP_CY, 200, ej ? 'kek' : 'krem', .6) + lpFolt(LP_CX, LP_CY, 120, ej ? 'feher' : 'arany', .55) + '</g>' +
    '<g id="lp-dinam"></g>';
  /* a felragyogás (rejtve): 2–3 nagy, puha arany fényfolt + fehér csillanás minden cellán */
  o += '<g id="lp-fin" style="display:none">' + lpFolt(LP_CX, LP_CY, 160, ej ? 'kek' : 'arany', .6) + lpFolt(540, 250, 90, ej ? 'feher' : 'krem', .55) + lpFolt(665, 180, 84, ej ? 'feher' : 'krem', .5);
  LP_OSZL.forEach(function (db, j) { for (var i = 0; i < db; i++) { var c = lpCella(j, i); o += '<g class="zg-ragyog" style="animation-delay:-' + ((j * 3 + i) * .21).toFixed(2) + 's">' + zgCsillag(c[0], c[1], 7, '#fff') + '</g>'; } });
  o += '</g>';
  /* minden gyökér-lámpás kigyúl (rejtve): nagyobb, fényesebb fényfolt a lámpákon */
  o += '<g id="lp-lampak" style="display:none">';
  LP_GY.forEach(function (g) { var p = lpGyVeg(g); o += zgFenyfolt(p[0], p[1], 26, ej ? '#cfe4ff' : '#ffe27a', .85) + zgFenyfolt(p[0], p[1], 11, '#fff', .8); });
  o += '</g>';
  /* a séta végi szikrák a lép szélén (rejtve) */
  LP_CS_P.forEach(function (p, j) { o += '<g id="lp-cs-' + j + '" style="display:none">' + zgFenyfolt(p[0], p[1], 13, '#fff', .7) + zgCsillag(p[0], p[1], 10, '#fffbe0') + zgCsillag(p[0] + 13, p[1] - 8, 5, '#fff') + '</g>'; });
  /* a 3 fényméh a lép körül (a körtánchoz egy közös csoportban) */
  o += '<g id="lp-mehek"><g id="lp-kor">' + lpMeh(0, 470, 175, ej, 'lp-meh', 8, 0) + lpMeh(1, 740, 118, ej, 'lp-meh lp-meh-b', 9.5, 3) + lpMeh(2, 745, 300, ej, 'lp-meh lp-meh-b', 7.5, 5) + '</g></g>';
  return o + '</g>';
}
/* 0 … 1: állomásonként egy sor telik meg (az új sor cellái balról jobbra egyenként telnek) */
function lpCelAllit(H, f) {
  var g = blEl("lp-dinam"); if (!g || !LP) return;
  var n = Math.round(Math.max(0, Math.min(1, f)) * 5);
  if (n === LP.n && g.firstChild) return;
  var elso = LP.n < 0, uj = !elso && n > LP.n;
  LP.n = n; LP.t++;
  if (!uj || blGyors()) { g.innerHTML = lpLepSVG(!!H.ej, n, false, false); return; }
  lpTolt(H, g, n, LP.t);
}
function lpTolt(H, g, n, tok) {
  var ej = !!H.ej, j = n - 1, i = 0, arany = ej ? '#9ccaf0' : '#f6c445', ok = function () { return g.isConnected && LP && LP.t === tok; };
  g.innerHTML = lpLepSVG(ej, j, true, false);   /* az előző állapot: a j. sor derengő, a cellái id-t kapnak */
  var vegez = function () {   /* a végállapot: n sor arany, fölötte beúszik a következő derengő sor */
    if (!ok()) return;
    g.innerHTML = lpLepSVG(ej, n, false, true);
    hangCsilla();
  };
  var kovi = function () {
    if (!ok()) return;
    if (i < LP_OSZL[j]) {
      var c = blEl("lp-c-" + i), h = blEl("lp-h-" + i);
      if (c) { c.setAttribute("fill", arany); c.setAttribute("opacity", "1"); c.classList.add("bl-be"); }
      if (h) { h.style.display = ""; h.classList.add("bl-be"); }
      i++; setTimeout(kovi, 90);
    } else setTimeout(vegez, 260);
  };
  kovi();
}
function lpRossz() { zgRezzen("lp-mehb-0"); }
/* a felső réteg: nincs lakó, csak a lüktető karika a lép körül (hová koppints) */
function lpFelsoSVG(H) {
  return zgFelsoSVG('<g id="lp-lukt" style="display:none"><circle class="zg-lukt" cx="0" cy="0" r="140" fill="none" stroke="#fff" stroke-width="6"/><circle class="zg-lukt" cx="0" cy="0" r="140" fill="none" stroke="#f6c445" stroke-width="2"/></g>');
}
/* A PÁLYA ELEJÉN (H.bevezet): felirat, közben a derengő alsó sor egyszer felfénylik; olvasható idő vagy koppintás után tovább */
function lpBevezet(H, k) {
  var d = blEl("lp-der-feny");
  if (d && !blGyors()) { d.style.opacity = ".95"; setTimeout(function () { if (d.isConnected) d.style.opacity = "0"; }, 1300); }
  zgMondOlvas("Töltsük meg a lépet!", 3000, k);
}
/* PÁLYA VÉGE (a lefekvés elején): mind az 5 sor arany, nagy méz-fényfolt a lép körül */
function lpVege(H) {
  if (!LP) LP = { n: 5, vege: true, t: 0 };
  LP.vege = true; LP.n = 5; LP.t++;
  var g = blEl("lp-dinam"); if (g) g.innerHTML = lpLepSVG(!!H.ej, 5, false, false);
  var r = blEl("lp-ragyog"); if (r) { r.style.display = ""; r.classList.add("bl-be"); }
  hangCsilla();
}
function lpMutat(id) { var g = blEl(id); if (g && g.style.display === "none") { g.style.display = ""; g.classList.add("bl-be"); } }
/* a lép felragyog: fényfoltok + cella-csillanás, a gyökér-lámpások kigyúlnak, a szikrák felvillannak, a méhek körtáncot járnak */
function lpRagyogas(H) {
  var gy = blGyors() || nyugiMod();
  lpMutat("lp-fin"); lpMutat("lp-lampak");
  LP_CS_P.forEach(function (p, j) { if (gy) lpMutat("lp-cs-" + j); else setTimeout(function () { lpMutat("lp-cs-" + j); }, j * 140); });
  var kor = blEl("lp-kor");
  if (kor && !gy && !kor.querySelector("animateTransform")) kor.insertAdjacentHTML("afterbegin", '<animateTransform attributeName="transform" type="rotate" values="0 ' + LP_CX + ' ' + LP_CY + ';360 ' + LP_CX + ' ' + LP_CY + '" dur="6s" repeatCount="indefinite"/>');
}
/* a séta útvonala: az ébredés helyéről a lép alá (a szarv a lép bal-alsó széléhez ér; az éjszakai szobában tükrözve) */
function lpUtPontok(ej) {
  return [[OSV.x, OSV.y], [lpX(ej, 430), 426], [lpX(ej, 470), 402], [lpX(ej, 500), 392]];
}
/* a varázsalak felébred, odasétál a lép alá; ott a lép felragyog (felirat nélkül: a kép mondja el) → k */
function lpSetal(H, k) {
  var ej = !!H.ej, u = osvenyUni();
  if (u.el) u.el.classList.remove("uni-alszik", "fekszik-all");
  if (!u.el) { lpRagyogas(H); k(); return; }
  var ut = lpUtPontok(ej), ve = ut[ut.length - 1];
  if (blGyors()) { osvenyAllit(ve[0], ve[1]); lpRagyogas(H); k(); return; }
  var ert = function () { lpRagyogas(H); hangCsilla(); setTimeout(k, nyugiMod() ? 0 : 1500); };
  setTimeout(function () {
    if (!u.el.isConnected) return;
    osvenyMegy(uniGorbePontok(uniSimaGorbe(ut)), { seta: true }, ert);
  }, 400);
}
/* a lefekvés után, az új holmi megmaradása ELŐTT (H.vegeVar): „Koppints a lépre!” → a varázsalak a lép alá sétál → k */
function lpVegeVar(H, k) {
  var u = osvenyUni();
  if (!u.hely || !u.el) { lpRagyogas(H); k(); return; }
  var lu = blEl("lp-lukt"), hol = [LP_CX, LP_CY];
  if (lu) { lu.setAttribute("transform", "translate(" + hol[0] + "," + hol[1] + ")"); lu.style.display = ""; }
  zgFelirat("Koppints a lépre!"); mondd("Koppints a lépre!");
  zgVarKopp(function (e) { return zgKozel(e, hol, 140); }, function () {
    if (lu) lu.style.display = "none";
    zgFelirat(null);
    lpSetal(H, k);
  }, null, true);
}

function lpSzoba(o) {
  return zgSzoba(o, { cel: lpCelSVG, celAllit: lpCelAllit, vege: lpVege, vegeVar: lpVegeVar, rossz: function () { lpRossz(); }, felso: function (H) { return lpFelsoSVG(H); }, bevezet: lpBevezet });
}

/* ═════ a hátterek ═════ */
var LP_DEFS = '<defs>' + zgEg("lp-eg-nap", "#cfe9fb", "#eaf6ff") + zgEg("lp-eg-este", "#e8a0b8", "#f6b888", "#fde2b8") + zgEg("lp-eg-ej", "#16204a", "#2a3a72") +
  lpGrad("arany", "#ffd76a") + lpGrad("krem", "#fff3c4") + lpGrad("kek", "#bfe0ff") + lpGrad("feher", "#ffffff") +
  '<radialGradient id="lp-mf-mez"><stop offset="0" stop-color="#ffd76a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="lp-mf-kek"><stop offset="0" stop-color="#bfe0ff" stop-opacity=".9"/><stop offset="1" stop-color="#bfe0ff" stop-opacity="0"/></radialGradient></defs>';
var LP_CSS = '<style>.lp-meh{animation:lpMehA 8s ease-in-out infinite}.lp-meh-b{animation-name:lpMehB}' +
  '@keyframes lpMehA{0%,100%{transform:translate(0,0)}25%{transform:translate(50px,-26px)}50%{transform:translate(96px,10px)}75%{transform:translate(40px,38px)}}' +
  '@keyframes lpMehB{0%,100%{transform:translate(0,0)}25%{transform:translate(-46px,22px)}50%{transform:translate(-92px,-8px)}75%{transform:translate(-36px,-34px)}}' +
  '.lp-lukt{animation:lpLukt 3s ease-in-out infinite}@keyframes lpLukt{0%,100%{opacity:.8}50%{opacity:1}}' +
  '@media (prefers-reduced-motion:reduce){.lp-meh,.lp-lukt{animation:none}}</style>';
/* mod: 0 nappal · 1 este · 2 éjjel (Csillagméz-terem) */
function lpBg(mod) {
  var ej = mod === 2, bolt = ej ? '#232d5e' : '#56405a', gy = ej ? '#cfe4ff' : '#ffd76a', ker = ej ? '#5a78a8' : '#a8763c', i;
  var s = ZG_CSS + ZG_DEFS + LP_DEFS + LP_CSS;
  s += '<rect width="1200" height="560" fill="' + (ej ? '#2f3c78' : '#6b4f62') + '"/>';
  s += '<path d="M0,0 H1200 V150 Q600,-20 0,150 Z" fill="' + bolt + '"/>';
  /* boltív-borda hátul + halk falkő-körvonalak */
  s += '<path d="M250,330 V190 Q600,30 950,190 V330" fill="none" stroke="' + bolt + '" stroke-width="22" opacity=".7"/>';
  [[345, 262, 60, 24], [820, 282, 66, 24], [235, 176, 54, 22], [780, 170, 50, 20]].forEach(function (r) { s += '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="8" fill="none" stroke="' + bolt + '" stroke-width="2.4" opacity=".8"/>'; });
  /* a falba nőtt 3 kis világító lép-darab */
  [[150, 130], [236, 204], [1128, 140]].forEach(function (c) { s += zgFenyfolt(c[0], c[1], 24, gy, .35) + '<path d="M' + (c[0] - 11) + ',' + c[1] + ' l5,-9 h12 l5,9 l-5,9 h-12 z" fill="' + gy + '" stroke="' + ker + '" stroke-width="1.8"/>'; });
  /* a szellőző-lyuk a boltozat közepén: ebben látszik a napszak; alatta halvány fénycsík */
  s += '<ellipse cx="600" cy="42" rx="50" ry="20" fill="url(#' + ['lp-eg-nap', 'lp-eg-este', 'lp-eg-ej'][mod] + ')" stroke="' + LP_K + '" stroke-width="3.4"/>';
  if (mod === 1) s += zgCsillag(588, 38, 3.4, '#fff') + zgCsillag(618, 46, 2.6, '#fff');
  if (ej) s += zgCsillag(580, 38, 3, '#fff') + zgCsillag(612, 48, 2.4, '#fff') + zgCsillag(626, 34, 2, '#fff');
  s += '<path d="M552,52 L500,322 H700 L648,52 Z" fill="' + (ej ? '#bfe0ff' : mod === 1 ? '#ffc89a' : '#fff6d0') + '" opacity=".14"/>';
  /* fénylő gyökerek lógnak a boltozatról, lassan lengenek */
  s += lpGyokSVG(mod);
  /* a padló: döngölt föld, felül vonallal, kavicsok, szalmaszálak */
  s += '<rect y="320" width="1200" height="240" fill="' + (ej ? '#48548e' : '#9a7e62') + '"/><path d="M0,320 H1200" stroke="' + LP_K + '" stroke-width="3"/>';
  [[470, 440, 9, 4], [760, 372, 7, 3], [1010, 446, 10, 4], [200, 424, 8, 3], [880, 512, 9, 4], [330, 530, 7, 3], [600, 350, 6, 2.6]].forEach(function (p) { s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + p[3] + '" fill="' + (ej ? '#7a86aa' : '#b8a086') + '" stroke="' + (ej ? '#44507a' : '#7a6248') + '" stroke-width="1.2"/>'; });
  [[420, 480], [700, 420], [980, 500], [150, 500], [560, 535], [840, 450]].forEach(function (p) { s += '<path d="M' + p[0] + ',' + p[1] + ' l18,-5 M' + (p[0] + 6) + ',' + (p[1] + 5) + ' l-14,-4" stroke="' + (ej ? '#8a96bc' : '#c8aa6a') + '" stroke-width="2" stroke-linecap="round"/>'; });
  if (ej) {   /* a Csillagméz-teremben a vissza-ajtó (a kerek lépajtó belülről) jobbra, mögötte a meleg pince fénye */
    s += lpKerekAjto(true);
  } else {
    s += lpAjtoBal(mod) + lpFulke();
  }
  s += lpAgy(ej ? 520 : 640, 468, ej);
  return s;
}
function lpHatter(v) { return lpBg(v && v.ns === "este" ? 1 : 0); }
function lpEjHatter(v) { return lpBg(2); }

/* a 8 holmi helye a nappali tónál: hátul (y≈352) Méhkas-lámpás · Gyökérhinta · Borostyán-kristály a lép két oldalán, elöl (y≈488) a többi.
   (A lép elé, a fekhelyre, a bejáratra és a jobb hátsó fülke elé nem állhat holmi.) */
var LP_NAP_T = [
  zgHolmiTargy(LP_HOLMI, 0, 310, 352, [220, 392], [[0, 0, 1.05]]),
  zgHolmiTargy(LP_HOLMI, 1, 820, 352, [730, 392], [[0, 0, 1.05]]),
  zgHolmiTargy(LP_HOLMI, 2, 925, 352, [1015, 392], [[0, 0, 1.05]]),
  zgHolmiTargy(LP_HOLMI, 3, 290, 488, [385, 394], [[0, 0, 1.1]]),
  zgHolmiTargy(LP_HOLMI, 4, 420, 488, [520, 394], [[0, 0, 1.15]], "zg-boros"),   /* borostyán lámpás-gomba */
  zgHolmiTargy(LP_HOLMI, 5, 800, 488, [700, 394], [[0, 0, 1.1]]),
  zgHolmiTargy(LP_HOLMI, 6, 930, 488, [830, 394], [[0, 0, 1.1]]),
  zgHolmiTargy(LP_HOLMI, 7, 1060, 488, [970, 394], [[0, 0, 1.1]], "zg-boros")    /* szalmaszínű függőágy */
];
/* a Csillagméz-teremben ugyanaz a 8 holmi más színben, méretben, helyen, tükörben; 1–2 holmi több példányban */
var LP_EJ_T = [
  zgHolmiTargy(LP_HOLMI, 0, 330, 356, [425, 392], [[-40, 0, .65], [0, 5, .58], [40, -1, .65, 1]], "zg-kek"),   /* három kis méhkas-lámpás */
  zgHolmiTargy(LP_HOLMI, 1, 140, 492, [235, 394], [[0, 0, 1, 1]], "zg-csill"),                                  /* tükrözött gyökérhinta */
  zgHolmiTargy(LP_HOLMI, 2, 880, 356, [790, 392], [[-30, 0, .8], [34, 3, .7, 1]], "zg-ezust"),                  /* két borostyán(kék)-kristály */
  zgHolmiTargy(LP_HOLMI, 3, 280, 492, [385, 394], [[0, 0, 1.1, 1]], "zg-kek"),                                  /* kék mézcsurgató kerék */
  zgHolmiTargy(LP_HOLMI, 4, 720, 492, [620, 394], [[0, 0, 1.15]], "zg-csill"),                                  /* csillagfényű lámpás-gomba */
  zgHolmiTargy(LP_HOLMI, 5, 215, 356, [310, 392], [[0, 0, 1]], "zg-ezust"),                                     /* ezüst hordó-pad */
  zgHolmiTargy(LP_HOLMI, 6, 850, 492, [760, 394], [[0, 0, 1.1]], "zg-kek"),                                     /* kék csupor-itató */
  zgHolmiTargy(LP_HOLMI, 7, 985, 492, [905, 394], [[0, 0, 1.05, 1]], "zg-csill")                                /* csillagfényű függőágy */
];

BELSO.pince = lpSzoba({
  nev: "Lépes-pince", feliratY: 46,   /* a felirat a lép fölött (a kép közepén a lépet takarná) */
  fal: "#6b4f62", padlo: "#9a7e62",
  hideg: ["#3a2a4a", 0.18], meleg: ["#ffd88a", 0.12],   /* a mézzel a pince melegebb lesz (folyamatos) */
  hatter: lpHatter,
  ajto: [178, 392], kint: [80, 384],   /* a nyitott ajtón egyenesen be (lépcső nincs) */
  lampa: [600, 210], feny: { x: 600, y: 210, r: 320, sk: 0.25 },
  fekhely: { x: 640, y: 468 },
  darabTargyak: LP_NAP_T,
  /* a 8. holmi után a jobb hátsó fülkében kinyílik a kerek, lépmintás ajtó: mögötte kék-ezüst éjszaka csillagokkal */
  ajto2: { x: 1060, y: 300, felirat: "Kinyílt a lépajtó!", rajz: function () { return lpKerekAjto(false); } },
  szobak: [lpSzoba({
    nev: "Csillagméz-terem", feliratY: 46,
    fal: "#2f3c78", padlo: "#48548e",
    hideg: ["#0e1430", 0.25], meleg: ["#e0e8ff", 0.08],
    hatter: lpEjHatter,
    ajto: [1030, 392], kint: [1104, 380],   /* a vissza-ajtó a kerek lépajtó belülről (jobbra): mögötte a meleg pince fénye */
    lampa: [600, 210], feny: { x: 600, y: 210, r: 320, sk: 0.25 },
    ej: true,
    fekhely: { x: 520, y: 468 },
    darabTargyak: LP_EJ_T
  })]
});
blSzobak("pince");
