/* ============ 6j4i2) 🔔 CSENGŐKERT — a Csengős lugas mini világa (Dallam-tér, 2026-12-13, ✅ mind az 5 pont A) ============
   Rajzterv: Matekos\allomasok-dallam-ter-csengos-lugas-rajzterv.html. Nincs ösvény: az unikornis belép a lugas ívén, és bent egy rejtett
   kert van (nagyobb, mint kintről). A kert közepén a NAGY LUGAS = a matek helye: a kép ráközelít, ott a mostani rács (racs.js, a matek
   változatlan). A VÁZ a Lámpásházé (babhaz.js, BH_HAZ.csengokert): teljes képernyős réteg, ráközelítés, állomás végén kihúzódik →
   „Tedd a helyére!” (egy koppintás) → vissza; a pálya végén „Kész a …!” → a kész rész megszólal, a varázsalak a mohapadra fekszik.
   MARADANDÓ: végigjátszásonként EGY kert-rész (8), részenként 5 darab (állomásonként egy):
     ① csengővirág-ágyás ② csengőfa ③ kőzongora-patak ④ gomba-xilofon ⑤ fűzfa-hárfa ⑥ csengős hinta (a fűzfán) ⑦ csengős kapu-ív ⑧ indalétra a felhőbe.
   A 8. után: „Kinyílt a Felhő-lugas!” (a kis kapu a felhőben nyitva). A Felhő-lugas rajza az első 8 élő próbája után jön (a producer, 12-13);
   addig a kész kert marad, és nem épül benne semmi. Lakó nincs; mozog a kert (lepkék, szentjánosbogarak, lengő csengők, patak, hinta). */

TA_HAZ["csengos-lugas"] = "csengokert";
var CK_K = "#5a4a7a";
var CK_SZ = ["#f6a5c0", "#fce49a", "#a7d99a", "#9fd4f5", "#c9a8e6"];
/* „Kész …!” — a 8 rész neve, az építés sorrendjében */
var CK_NEV = ["a csengővirág-ágyás", "a csengőfa", "a kőzongora-patak", "a gomba-xilofon", "a fűzfa-hárfa", "a csengős hinta", "a csengős kapu", "az indalétra"];
var CK_RESZ = ["p1", "p2", "p3", "p4", "p5", "p6", "p7", "p8"];   /* az építés sorrendje = a rajzterv ①–⑧ */
var CK_RAJZREND = ["p2", "p5", "p6", "p8", "p3", "p7", "p4", "p1"];   /* rajzolás: hátulról előre */
/* a pálya végén a kész rész fölött szálló hangjegyek helye (a rész saját koordinátáiban) */
var CK_JEGY = { p1: [0, -70], p2: [0, -230], p3: [150, -30], p4: [0, -70], p5: [-40, -210], p6: [0, 40], p7: [0, -160], p8: [0, -110] };

/* a kert két elrendezése: laptop (800 × 430) és 📱 telefon, álló (400 × 820).
   sov = a sövény teteje · fu = a fű · elol = az elülső pázsit · be = a bejárati ív [x, y, nagyság] · lug = a nagy lugas [közép, talp, ív teteje, fél-szélesség] ·
   moha = a mohapad · resz = a 8 rész talppontja [x, y, nagyság] · keret = a ráközelítés célja (a matek-kép arányában) · lebeg = „Tedd a helyére!” [x, y, legnagyobb méret] */
var CK_ELR = {
  teljes: { w: 800, h: 430, sov: 212, bump: 64, fu: 300, elol: 372, be: [70, 395, 1], lug: [400, 395, 100, 82], moha: [400, 410, .9],
            resz: { p1: [660, 402, 1], p2: [196, 322, 1], p3: [500, 336, 1], p4: [132, 404, 1], p5: [766, 320, 1], p6: [666, 155, 1], p7: [70, 395, 1], p8: [400, 102, 1] },
            keret: [240, 160, 320, 172], uni: [250, 416, .3], fekszik: [404, 394] },
  keskeny: { w: 400, h: 820, sov: 300, bump: 50, fu: 370, elol: 700, be: [45, 600, .7], lug: [200, 600, 240, 80], moha: [200, 705, .8],
             resz: { p1: [318, 792, .72], p2: [62, 400, .62], p3: [52, 648, 1], p4: [88, 792, .72], p5: [378, 350, .56], p6: [322, 256, .56], p7: [45, 600, .7], p8: [200, 242, 1.1] },
             keret: [105, 225, 190, 324], uni: [170, 810, .3], fekszik: [204, 690] } };
var CK_LEBEG = { teljes: [560, 180, 120], keskeny: [112, 112, 100] };
function ckElr(L) { return CK_ELR[L && L.bhKesk ? "keskeny" : "teljes"]; }
function ckLakott() { return taLakas("csengos-lugas").lakott; }

/* ── rajz-segédek (a rajzterv saját rajza; mozgás csak ha nincs csökkentett mozgás) ── */
function ckMoz() { return !(lkCsokkent() || window.__UC_GYORS); }
function ckTr(x, y, s, b) { return '<g transform="translate(' + pcF(x) + ' ' + pcF(y) + ')' + (s && s !== 1 ? ' scale(' + s + ')' : '') + '">' + b + '</g>'; }
function ckLeng(a, d, b) { return ckMoz() ? '<animateTransform attributeName="transform" type="rotate" values="-' + a + ' 0 0;' + a + ' 0 0;-' + a + ' 0 0" dur="' + d + 's" begin="-' + pcF(b || 0) + 's" repeatCount="indefinite"/>' : ''; }
function ckCsengo(x, y, s, c, d) { return ckTr(x, y, s, '<g>' + (d ? ckLeng(10, d, d * .37) : '') + '<path d="M0 0v5" stroke="' + CK_K + '" stroke-width="1.4"/><path d="M-7 18Q-8 6 0 5Q8 6 7 18Z" fill="' + c + '" stroke="' + CK_K + '" stroke-width="1.6"/><circle cy="20" r="2.4" fill="#fff3b0" stroke="' + CK_K + '" stroke-width="1"/></g>'); }
function ckJegy(x, y, d, c) { return '<text class="ck-hj" x="' + pcF(x) + '" y="' + pcF(y) + '" font-size="16" fill="' + (c || "#7a5ea8") + '" style="animation-delay:' + d + 's">♪</text>'; }
function ckCsill(x, y, r, d) { return '<circle cx="' + pcF(x) + '" cy="' + pcF(y) + '" r="' + r + '" fill="#fff6a8" class="ta-ragyog" style="animation-delay:' + (d || 0) + 's"/>'; }
var CK_CSS = '<style>.ck-hj{animation:ckHj 3s infinite ease-out;opacity:0}@keyframes ckHj{0%{transform:translate(0,0);opacity:0}20%{opacity:1}100%{transform:translate(8px,-34px);opacity:0}}' +
  '.ck-viz{animation:ckViz 1.6s infinite linear}@keyframes ckViz{to{stroke-dashoffset:-24}}' +
  '@media (prefers-reduced-motion:reduce){.ck-hj,.ck-viz{animation:none}.ck-hj{opacity:.8}}</style>';
var CK_DEFS = '<defs><linearGradient id="ck-eg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="430"><stop offset="0" stop-color="#d9e9ff"/><stop offset=".7" stop-color="#fdf2e4"/></linearGradient>' +
  '<linearGradient id="ck-eg-k" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="820"><stop offset="0" stop-color="#d9e9ff"/><stop offset=".55" stop-color="#fdf2e4"/></linearGradient>' +
  '<radialGradient id="ck-felhoG"><stop offset="0" stop-color="#fff6a8" stop-opacity=".8"/><stop offset="1" stop-color="#fff6a8" stop-opacity="0"/></radialGradient>' +
  '<filter id="ck-firka"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.5"/></filter></defs>';

/* ═════════════════ A 8 KERT-RÉSZ, mindegyik 5 darab (állomásonként egy). (0, 0) = a rész talppontja ═════════════════
   ckDarabok(k, nyit) → 5 SVG-szöveg; a darabok egymás után rajzolódnak (a későbbi a korábbi fölé). nyit: a felhő kis kapuja nyitva. */
function ckDarabok(k, nyit) {
  var K = CK_K, SZ = CK_SZ, s, i;
  if (k === "p1") {   /* ① csengővirág-ágyás: keret · szárak · levelek · harangvirág-kelyhek · harmat (+ hangjegyek) */
    var p1 = ['<ellipse cy="4" rx="76" ry="16" fill="#3c2a50" opacity=".1"/><path d="M-70 0Q-72 -18 0 -19Q72 -18 70 0Q70 14 0 15Q-70 14 -70 0Z" fill="#c99a6a" stroke="' + K + '" stroke-width="2.2"/><ellipse cy="-11" rx="62" ry="8" fill="#8a6a4a"/>', '', '', '', ''];
    for (i = -3; i <= 3; i++) {
      var x = i * 17, h = 30 + ((i + 3) % 3) * 11, c = ["#b9a8f0", "#9fd4f5", "#f6a5c0"][(i + 3) % 3];
      p1[1] += '<path d="M' + x + ' -11Q' + (x + 7) + ' ' + pcF(-11 - h / 2) + ' ' + (x + 2) + ' ' + (-11 - h) + '" stroke="#6f9e5a" stroke-width="2.4" fill="none"/>';
      p1[2] += '<ellipse cx="' + (x + 6) + '" cy="' + pcF(-16 - h / 3) + '" rx="7" ry="3" transform="rotate(-30 ' + (x + 6) + ' ' + pcF(-16 - h / 3) + ')" fill="#9cc98a" stroke="' + K + '" stroke-width="1"/>';
      p1[3] += ckTr(x + 2, -11 - h, 1, '<g>' + ckLeng(12, 2.6, i * .4 + 1.3) + '<path d="M0 0Q-9 2 -9 12L-4 9L0 13L4 9L9 12Q9 2 0 0Z" fill="' + c + '" stroke="' + K + '" stroke-width="1.5"/></g>');
    }
    p1[4] = ckCsill(-40, -30, 2.4, .2) + ckCsill(10, -60, 2.4, 1) + ckCsill(46, -36, 2.4, 1.7) + ckJegy(-20, -70, 0) + ckJegy(30, -76, 1.5, "#5f84b0");
    return p1;
  }
  if (k === "p2") {   /* ② csengőfa: törzs · ágak · lomb · arany csengő-termések · rigó */
    var ag = 'M-6 -100Q-30 -120 -52 -138M0 -104Q4 -140 0 -172M6 -100Q30 -120 52 -138', lomb = '', cs = '';
    [[-50, -150, 40, "#9cc98a"], [50, -150, 40, "#9cc98a"], [0, -176, 48, "#a7d99a"], [-24, -126, 32, "#a7d99a"], [26, -124, 32, "#a7d99a"]].forEach(function (c) { lomb += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="' + c[3] + '" stroke="' + K + '" stroke-width="2"/>'; });
    [[-66, -122], [-36, -106], [0, -114], [34, -104], [66, -122], [-22, -168], [26, -172]].forEach(function (p, j) { cs += ckCsengo(p[0], p[1], 1, j % 2 ? "#ffe08a" : "#f6c64f", 2.4 + j * .3); });
    return ['<ellipse cy="3" rx="44" ry="9" fill="#3c2a50" opacity=".1"/><path d="M-20 3Q-26 -4 -34 2M20 3Q26 -4 34 2" stroke="#8a6a4a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-17 3Q-8 -50 -10 -108L10 -108Q8 -50 17 3Z" fill="#b98a5a" stroke="' + K + '" stroke-width="2.2"/><path d="M-3 -20Q0 -50 -2 -90" stroke="#d4a574" stroke-width="3" fill="none"/>',
      '<path d="' + ag + '" stroke="#b98a5a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="' + ag + '" stroke="' + K + '" stroke-width="1" fill="none" opacity=".5"/>',
      lomb, cs,
      ckTr(30, -222, 1, '<ellipse rx="11" ry="8" fill="#8a7aa8" stroke="' + K + '" stroke-width="1.6"/><circle cx="9" cy="-6" r="6" fill="#8a7aa8" stroke="' + K + '" stroke-width="1.6"/><path d="M14 -6l7 2-7 2z" fill="#f6c64f"/><circle cx="10" cy="-7" r="1.3" fill="' + K + '"/><path d="M-10 0l-10 -4 3 6z" fill="#8a7aa8" stroke="' + K + '" stroke-width="1.2"/>') + ckJegy(46, -236, 0) + ckJegy(56, -226, 1.4, "#c97aa0")];
  }
  if (k === "p3") {   /* ③ kőzongora-patak: meder · víz · 5 színes lépőkő · halacska · vízililiom */
    var P = "M0 0C70 -18 130 14 190 -2S270 -22 300 -12", kovek = '';
    [[40, -6], [95, 0], [150, 3], [205, -6], [255, -14]].forEach(function (p, j) { kovek += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="13" ry="6" fill="' + SZ[j] + '" stroke="' + K + '" stroke-width="1.6"/><ellipse cx="' + (p[0] - 3) + '" cy="' + (p[1] - 2) + '" rx="5" ry="1.6" fill="#fff" class="ta-ragyog" style="animation-delay:' + pcF(j * .44) + 's"/>'; });
    var hal = '<path d="M-6 0Q0 -5 6 0Q0 5 -6 0ZM-6 0l-5 -4v8z" fill="#ffb84a" stroke="' + K + '" stroke-width=".8"/>';
    return ['<path d="' + P + '" stroke="' + K + '" stroke-width="32" fill="none" stroke-linecap="round" opacity=".85"/><path d="' + P + '" stroke="#c9a57a" stroke-width="28" fill="none" stroke-linecap="round"/>',
      '<path d="' + P + '" stroke="#9fd4f5" stroke-width="22" fill="none" stroke-linecap="round"/><path d="' + P + '" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="10 14" class="ck-viz" opacity=".8"/>',
      kovek,
      ckMoz() ? '<g><animateMotion path="M120 4Q135 -40 150 4" dur="2.6s" repeatCount="indefinite" rotate="auto"/>' + hal + '</g>' : ckTr(135, 2, 1, hal),
      '<g transform="translate(232 -8)"><ellipse rx="10" ry="4" fill="#7fc46a" stroke="' + K + '" stroke-width="1.2"/><path d="M-4 -2Q0 -12 4 -2Q0 -6 -4 -2Z" fill="#f6c4d2" stroke="' + K + '" stroke-width="1"/></g>' + ckJegy(60, -28, .6, "#5f84b0") + ckJegy(190, -30, 2, "#5f84b0")];
  }
  if (k === "p4") {   /* ④ gomba-xilofon: mohapárna · 5 gomba lépcsőzetesen · kalap-pöttyök · katica-ütő · fűszálak */
    var gomba = '', potty = '';
    for (i = 0; i < 5; i++) {
      var gx = -48 + 24 * i, gh = 14 + 7 * i;
      gomba += '<path d="M' + (gx - 4) + ' -2V' + (-gh) + 'H' + (gx + 4) + 'V-2Z" fill="#fffaf2" stroke="' + K + '" stroke-width="1.6"/><path d="M' + (gx - 14) + ' ' + (-gh + 1) + 'Q' + gx + ' ' + (-gh - 18) + ' ' + (gx + 14) + ' ' + (-gh + 1) + 'Z" fill="' + SZ[i] + '" stroke="' + K + '" stroke-width="1.8"/>';
      potty += '<circle cx="' + (gx - 5) + '" cy="' + (-gh - 5) + '" r="2.2" fill="#fff"/><circle cx="' + (gx + 5) + '" cy="' + (-gh - 7) + '" r="1.8" fill="#fff"/>';
    }
    var katica = '<circle r="5.5" fill="#e85a5a" stroke="' + K + '" stroke-width="1.4"/><path d="M0 -5.5V5.5" stroke="' + K + '" stroke-width="1"/><circle cx="-2" cy="-1" r="1.2" fill="' + K + '"/><circle cx="2.2" cy="2" r="1.2" fill="' + K + '"/>';
    return ['<ellipse cy="2" rx="72" ry="13" fill="#9cc98a" stroke="' + K + '" stroke-width="2"/>', gomba, potty,
      ckMoz() ? '<g><animateMotion path="M-48 -26Q-36 -50 -24 -33Q-12 -58 0 -40Q12 -66 24 -47Q36 -74 48 -54Q36 -74 24 -47Q12 -66 0 -40Q-12 -58 -24 -33Q-36 -50 -48 -26" dur="4.5s" repeatCount="indefinite"/>' + katica + '</g>' : ckTr(-48, -26, 1, katica),
      '<path d="M-66 0l-4 -12M-60 0l2 -14M62 0l4 -12M56 0l-2 -13" stroke="#6f9e5a" stroke-width="2"/>' + ckJegy(-30, -60, 0) + ckJegy(20, -80, 1.5, "#c97aa0")];
  }
  if (k === "p5") {   /* ⑤ fűzfa-hárfa: törzs · nagy ágak · lecsüngő ág-húrok · levelek · szentjánosbogarak */
    var hur = '', lev = '';
    for (i = 0; i < 12; i++) {
      var t = i / 11 * .98, hx = (1 - t) * (1 - t) * -4 + 2 * t * (1 - t) * -60 + t * t * -112, hy = -160 - 80 * t * (1 - t);
      if (i > 8) { hx = (i - 9) * 18 + 10; hy = -178 + (i - 9) * 4; }
      var HL = 100 + (i * 37) % 45, hp = 'M0 0Q4 ' + pcF(HL / 2) + ' 0 ' + HL;
      hur += ckTr(hx, hy, 1, '<g>' + ckLeng(3, 3 + i % 3, i * .5) + '<path d="' + hp + '" stroke="#8fbf7a" stroke-width="2.4" fill="none"/>' + (i % 3 === 0 ? '<path d="' + hp + '" stroke="#ffe08a" stroke-width="2.4" fill="none" class="ta-ragyog" style="animation-delay:' + pcF(i * .3) + 's"/>' : '') + '</g>');
      lev += ckTr(hx, hy, 1, '<g>' + ckLeng(3, 3 + i % 3, i * .5) + '<path d="M0 6Q4 ' + pcF(HL / 2) + ' 0 ' + HL + '" stroke="#6f9e5a" stroke-width="5" fill="none" stroke-dasharray="3 7" opacity=".9"/></g>');
    }
    [[-40, -192, 22], [0, -196, 24], [32, -186, 18]].forEach(function (c) { lev += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="#a7d99a" stroke="' + K + '" stroke-width="1.8"/>'; });
    return ['<path d="M-14 2Q-4 -80 -10 -165L6 -165Q10 -80 16 2Z" fill="#a5764a" stroke="' + K + '" stroke-width="2.2"/><path d="M-2 -20Q2 -80 -2 -140" stroke="#c99a6a" stroke-width="3" fill="none"/>',
      '<path d="M-4 -160Q-60 -200 -112 -160M0 -165Q30 -196 52 -172" stroke="#a5764a" stroke-width="8" fill="none" stroke-linecap="round"/>',
      hur, lev,
      ckCsill(-70, -80, 2.6, 0) + ckCsill(-30, -110, 2.6, .8) + ckCsill(20, -90, 2.6, 1.5) + ckCsill(-90, -50, 2.6, 2)];
  }
  if (k === "p6") {   /* ⑥ csengős hinta (a fűzfa nagy ágán lóg, magától hintázik): kötelek · ülőke · virágfüzér · két kis csengő · párna */
    var fuzer = '', hinta = function (b) { return '<g>' + ckLeng(9, 3.2, 0) + b + '</g>'; };
    for (i = 1; i < 7; i++) fuzer += '<circle cx="' + pcF(-16 - i * .3) + '" cy="' + (i * 17) + '" r="3" fill="' + SZ[i % 5] + '" stroke="' + K + '" stroke-width=".8"/><circle cx="' + pcF(16 + i * .3) + '" cy="' + (i * 17 + 8) + '" r="3" fill="' + SZ[(i + 2) % 5] + '" stroke="' + K + '" stroke-width=".8"/>';
    return [hinta('<path d="M-16 0L-18 128M16 0L18 128" stroke="#c99a6a" stroke-width="2.6"/>'),
      hinta('<rect x="-28" y="124" width="56" height="9" rx="3" fill="#f6c4d2" stroke="' + K + '" stroke-width="1.8"/>'),
      hinta(fuzer),
      hinta(ckCsengo(-17, 70, .8, "#ffe08a", 0) + ckCsengo(17, 92, .8, "#ffe08a", 0)),
      hinta('<ellipse cy="121" rx="16" ry="5" fill="#fffaf2" stroke="' + K + '" stroke-width="1.4"/>')];
  }
  if (k === "p7") {   /* ⑦ csengős kapu-ív (a bejáraton): inda · levelek · virágok · 3 csengő · fénylő kő a csúcson */
    var lv = '', vr = '';
    [[-38, -25], [-30, -60], [-38, -90], [-20, -128], [20, -128], [38, -90], [30, -60], [38, -25]].forEach(function (p, j) { lv += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="8" ry="4" transform="rotate(' + (j % 2 ? 30 : -30) + ' ' + p[0] + ' ' + p[1] + ')" fill="#9cc98a" stroke="' + K + '" stroke-width="1.2"/>'; });
    [[-34, -45], [-36, -112], [0, -142], [36, -112], [34, -45]].forEach(function (p, j) { vr += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + SZ[j] + '" stroke="' + K + '" stroke-width="1.2"/>'; });
    return ['<path d="M-35 0C-28 -30 -42 -60 -35 -100Q-20 -140 0 -142Q20 -140 35 -100C42 -60 28 -30 35 0" stroke="#6f9e5a" stroke-width="3" fill="none"/>', lv, vr,
      ckCsengo(-18, -130, .9, "#f6c64f", 2.3) + ckCsengo(0, -138, .9, "#9fd4f5", 2.7) + ckCsengo(18, -130, .9, "#f6a5c0", 2.5),
      '<circle cy="-152" r="12" fill="#fff3b0" opacity=".5" class="ta-ragyog"/><path d="M0 -160l6 8-6 8-6-8z" fill="#c9a8f5" stroke="' + K + '" stroke-width="1.4"/>'];
  }
  /* ⑧ indalétra a felhőbe (a nagy lugas tetejéből): inda · levél-fokok · felhő · felhő-csengők · kis kapu (8 után nyitva) */
  var fok = '', fel = function (b) { return '<g transform="translate(0 -70)">' + b + '</g>'; };
  [-10, -22, -34, -46].forEach(function (y, j) { fok += '<ellipse cy="' + y + '" rx="9" ry="3" fill="#9cc98a" stroke="' + K + '" stroke-width="1.2" transform="rotate(' + (j % 2 ? 8 : -8) + ' 0 ' + y + ')"/>'; });
  return ['<path d="M-6 0C-16 -12 4 -22 -6 -34S-2 -46 -4 -52M6 0C16 -12 -4 -22 6 -34S2 -46 4 -52" stroke="#6f9e5a" stroke-width="3" fill="none"/>', fok,
    fel('<circle cx="0" cy="0" r="30" fill="url(#ck-felhoG)"/><path d="M-62 10Q-70 -6 -52 -10Q-50 -28 -28 -24Q-18 -40 4 -32Q22 -42 36 -24Q58 -26 58 -8Q72 0 60 12Z" fill="#fff" stroke="' + K + '" stroke-width="2.2"/>'),
    fel(ckCsengo(-40, 10, .7, "#c9a8e6", 2.2) + ckCsengo(40, 10, .7, "#9fd4f5", 2.6) + ckCsengo(-14, 12, .7, "#f6c64f", 2.4) + ckCsengo(16, 12, .7, "#f6a5c0", 2)),
    fel('<path d="M-10 4V-12Q0 -24 10 -12V4Z" fill="' + (nyit ? "#fff3b0" : "#ffe08a") + '" stroke="' + K + '" stroke-width="1.8"/>' + (nyit ? '<circle cy="-6" r="22" fill="#fff6a8" opacity=".45" class="ta-ragyog"/>' : '<circle cx="6" cy="-4" r="1.6" fill="' + K + '"/>'))];
}

/* ═════════════════ A KERT HÁTTERE (a képen túl is: a réteg kitölti a képernyőt) ═════════════════ */
function ckHatter(E, kesk) {
  var W = E.w, H = E.h, K = CK_K, F = pcF, s = '', i, x;
  s += '<rect x="-1200" y="-1200" width="' + (W + 2400) + '" height="1200" fill="#d9e9ff"/><rect x="-1200" y="0" width="' + (W + 2400) + '" height="' + H + '" fill="url(#' + (kesk ? 'ck-eg-k' : 'ck-eg') + ')"/>';
  s += '<circle cx="' + F(W * .1) + '" cy="' + F(H * .08) + '" r="60" fill="#fff6d0" opacity=".7"/>';
  /* hátsó sövény (virágokkal) */
  var p = 'M-1200 ' + H + 'V' + E.sov + 'H' + (-E.bump * 6);
  for (x = -E.bump * 6; x < W + E.bump * 6; x += E.bump) p += 'Q' + F(x + E.bump / 2) + ' ' + F(E.sov - E.bump * .55 - (Math.abs(Math.round(x / E.bump)) % 2) * 8) + ' ' + F(x + E.bump) + ' ' + E.sov;
  p += 'H' + (W + 1200) + 'V' + H + 'Z';
  s += '<g filter="url(#ck-firka)"><path d="' + p + '" fill="#b5d9a4" stroke="' + K + '" stroke-width="2.2"/></g>';
  for (i = 0; i < W / 38; i++) s += '<circle cx="' + F(i * 38 + 14) + '" cy="' + F(E.sov + 10 + (i * 13) % 30) + '" r="3.2" fill="' + CK_SZ[i % 5] + '" opacity=".9"/>';
  /* fű, elülső pázsit (a képen túl is), apró virágok */
  s += '<path d="M-1200 ' + E.fu + 'H0Q' + F(W * .3) + ' ' + (E.fu - 14) + ' ' + F(W * .6) + ' ' + E.fu + 'T' + W + ' ' + (E.fu - 6) + 'H' + (W + 1200) + 'V' + (H + 1200) + 'H-1200Z" fill="#cfe7c2"/>';
  s += '<g filter="url(#ck-firka)"><path d="M-1200 ' + E.elol + 'H0Q' + F(W * .28) + ' ' + (E.elol - 10) + ' ' + F(W * .55) + ' ' + E.elol + 'T' + W + ' ' + (E.elol - 4) + 'H' + (W + 1200) + 'V' + (H + 1200) + 'H-1200Z" fill="#bfe0a8" stroke="#7fb36e" stroke-width="2"/></g>';
  [[.04, 20, "#f6a5c0"], [.33, 26, "#fce49a"], [.47, 14, "#c9a8e6"], [.92, 22, "#f6a5c0"]].forEach(function (v) { var vx = W * v[0], vy = E.elol + v[1]; s += '<path d="M' + F(vx) + ' ' + F(vy + 8) + 'v-8" stroke="#7fb36e" stroke-width="2"/><circle cx="' + F(vx) + '" cy="' + F(vy - 2) + '" r="4.5" fill="' + v[2] + '" stroke="#8a6a7e"/>'; });
  /* a bejárati ív (csupasz; mögötte halványan a tér) */
  var B = E.be;
  s += ckTr(B[0], B[1], B[2], '<path d="M-30 0V-100Q0 -138 30 -100V0Z" fill="#e9e0f5"/><path d="M-20 0V-30h14v-14l8 -8 8 8v44" fill="#d9cbe6"/><g filter="url(#ck-firka)" stroke="' + K + '" stroke-width="2.2"><path d="M-42 2V-104H-28V2ZM28 2V-104H42V2Z" fill="#c99a6a"/><path d="M-46 -104Q0 -166 46 -104" fill="none" stroke-width="14"/><path d="M-46 -104Q0 -166 46 -104" fill="none" stroke="#c99a6a" stroke-width="9"/></g>');
  /* a nagy lugas (a matek helye): két oszlop, ív, lombfüzér, lila fürtök, benne a csengő-rács jelzése */
  var G = E.lug, cx = G[0], al = G[1], te = G[2], f = G[3], pt = te + 44, s2 = '<g filter="url(#ck-firka)" stroke="' + K + '" stroke-width="2.4">';
  s2 += '<ellipse cx="' + cx + '" cy="' + (al + 6) + '" rx="' + (f + 30) + '" ry="9" fill="#3c2a50" opacity=".1" stroke="none"/>';
  [cx - f, cx + f].forEach(function (o) { s2 += '<path d="M' + (o - 9) + ' ' + (al + 4) + 'V' + pt + 'H' + (o + 9) + 'V' + (al + 4) + 'Z" fill="#c99a6a"/><path d="M' + o + ' ' + al + 'C' + (o + 16) + ' ' + (al - 50) + ' ' + (o - 16) + ' ' + (al - 110) + ' ' + o + ' ' + (pt + 30) + '" stroke="#6f9e5a" stroke-width="3" fill="none"/>'; });
  var iv = 'M' + (cx - f - 16) + ' ' + (pt + 4) + 'Q' + cx + ' ' + (2 * te - pt) + ' ' + (cx + f + 16) + ' ' + (pt + 4);
  s2 += '<path d="' + iv + '" fill="none" stroke-width="15"/><path d="' + iv + '" fill="none" stroke="#c99a6a" stroke-width="10"/>';
  for (i = 0; i <= 10; i++) {
    var t = i / 10, u = 1 - t, X = u * u * (cx - f - 16) + 2 * u * t * cx + t * t * (cx + f + 16), Y = u * u * (pt + 4) + 2 * u * t * (2 * te - pt) + t * t * (pt + 4);
    s2 += '<circle cx="' + F(X) + '" cy="' + F(Y - 4) + '" r="' + (9 + i % 3 * 2) + '" fill="' + (i % 2 ? "#9cc98a" : "#a7d99a") + '" stroke-width="1.6"/>';
    if (i === 2 || i === 8) s2 += ckTr(X, Y + 4, 1, '<g>' + ckLeng(4, 3.4, i) + '<path d="M-9 0Q-11 18 0 34Q11 18 9 0Z" fill="#c9a8e6" stroke-width="1.6"/><circle cx="-3" cy="8" r="3" fill="#e2cdf5" stroke="none"/><circle cx="3" cy="16" r="3" fill="#e2cdf5" stroke="none"/></g>');
  }
  s2 += '</g>';
  var r0 = pt + 22, dr = (al - 110 - r0) / 3;
  for (var r = 0; r < 4; r++) { var y = r0 + r * dr; s2 += '<path d="M' + (cx - f + 9) + ' ' + F(y) + 'H' + (cx + f - 9) + '" stroke="' + K + '" stroke-width="1.2" opacity=".6"/>'; for (var c = 0; c < 6; c++) s2 += ckCsengo(cx - f + 28 + c * (2 * f - 56) / 5, y, .75, ["#f6c64f", "#9fd4f5", "#f6a5c0"][r % 3], 0); }
  s += s2;
  /* mohapad a lugas alatt (ide fekszik le a végén) */
  var M = E.moha;
  s += ckTr(M[0], M[1], M[2], '<ellipse cy="4" rx="54" ry="10" fill="#3c2a50" opacity=".1"/><path d="M-50 0Q-52 -22 0 -24Q52 -22 50 0Z" fill="#8fbf7a" stroke="' + K + '" stroke-width="2"/><path d="M-36 -10q8 -6 16 0M4 -14q8 -6 16 0" stroke="#bfe0a8" stroke-width="2.4" fill="none"/>');
  return s;
}
/* lepkék, szentjánosbogarak (mozognak: a mozdulatlan képet a gyerekek kinevetik) — a részek fölött */
function ckEletek(E) {
  var W = E.w, H = E.h, F = pcF, s = '', lepke = function (c) { return '<path d="M0 0q-8 -9 -10 0q2 7 10 0q8 -9 10 0q-2 7 -10 0" fill="' + c + '" stroke="' + CK_K + '" stroke-width="1"/>'; };
  if (ckMoz()) {
    s += '<g><animateMotion path="M' + F(W * .2) + ' ' + F(H * .3) + 'q' + F(W * .15) + ' -40 ' + F(W * .3) + ' 0t' + F(W * .25) + ' 10q-' + F(W * .3) + ' 60 -' + F(W * .55) + ' -10" dur="14s" repeatCount="indefinite"/>' + lepke("#f6a5c0") + '</g>';
    s += '<g><animateMotion path="M' + F(W * .8) + ' ' + F(H * .55) + 'q-' + F(W * .1) + ' -60 -' + F(W * .25) + ' -20t-' + F(W * .2) + ' 30q' + F(W * .25) + ' 40 ' + F(W * .45) + ' -10" dur="17s" repeatCount="indefinite"/>' + lepke("#9fd4f5") + '</g>';
  } else s += ckTr(W * .3, H * .3, 1, lepke("#f6a5c0"));
  [[.14, .42], [.62, .3], [.9, .5], [.36, .62]].forEach(function (b, i) { s += ckCsill(W * b[0], H * b[1], 2.6, i * .6); });
  return s;
}

/* ═════════════════ A KERT (L: a kép, a JL) ═════════════════ */
function ckDarabSzam(L) { return Math.min(5, Math.max(0, J.allomasIdx - 1) + (L.ckAll && L.bhUj ? 1 : 0)); }   /* az új darab csak kihúzódva jelenik meg */
function ckSzoba(L) {
  var E = ckElr(L), lak = ckLakott(), tele = lak >= 8, s = TA_DEFS + TA_CSS + BH_CSS + CK_CSS + CK_DEFS;
  var n = Math.min(8, lak), d = tele ? 0 : (L.bhVege ? 5 : ckDarabSzam(L)), hely = !!L.bhHelyre && !tele && d > 0, uj = !!L.bhUj && !tele, nyit = tele || !!L.bhNyit;
  s += ckHatter(E, !!L.bhKesk);
  CK_RAJZREND.forEach(function (k) {
    var ri = CK_RESZ.indexOf(k), db = ri < n ? 5 : (ri === n ? d : 0); if (!db) return;
    var D = ckDarabok(k, nyit), R = E.resz[k], b = '';
    for (var j = 0; j < db; j++) {
      var t = D[j];
      if (ri === n && j === db - 1 && hely) t = '<g class="bh-hely" opacity=".25">' + t + '</g>';
      else if (ri === n && j === db - 1 && uj) t = '<g class="bh-uj">' + t + '</g>';
      b += t;
    }
    if (ri === n && L.bhVege && !tele) b += rcHangjegyek(CK_JEGY[k][0], CK_JEGY[k][1], 4);   /* a kész rész megszólal */
    s += ckTr(R[0], R[1], R[2], b);
  });
  s += ckEletek(E);
  /* „Tedd a helyére!”: az új darab a lugas mellett lebeg (a helyét a JS teszi a halvány helye alapján: bhHelyre) */
  if (hely) s += '<g class="bh-lebego"><circle r="70" fill="url(#bh-feny)" class="ta-ragyog"/><g class="bh-lebeg"><g class="bh-lebego-in">' + ckDarabok(CK_RESZ[n], nyit)[d - 1] + '</g></g></g>';
  /* a varázsalak (a kert saját rajza: a ráközelítéssel együtt mozog) */
  var U = E.uni;
  s += '<g class="bh-uni" transform="translate(' + U[0] + ' ' + U[1] + ')" pointer-events="none"><g class="bh-uni-irany">' + unikornisSVG("bh-uni", LENYEK[mentes.leny], U[2], P().oltozet) + '</g></g>';
  return s;
}

/* ── a ház leírója a közös vázhoz (babhaz.js BH_HAZ) ── */
BH_HAZ.csengokert = {
  lakott: function () { return ckLakott(); }, elr: ckElr, szoba: ckSzoba,
  keret: function (L) { return ckElr(L).keret; },   /* a nagy lugas közepe, a matek-kép arányában: a kép lugasa a kert lugasára kerül */
  hova: function (L) { var E = ckElr(L); return E.resz[CK_RESZ[Math.min(7, ckLakott())]]; },   /* az épülő rész talppontja */
  lebeg: CK_LEBEG, lebegX: 1.6, nev: CK_NEV, nyit: "Kinyílt a Felhő-lugas!", kulcs: function (L) { return !!L.ckAll; }, fejFlip: false };

/* ── a rács-modul lugas-bőre a kertben (racs.js RC_BOR): a matek a nagy lugason, az állomás végén épül egy darab ── */
RC_BOR.lugas.vilag = "csengokert";
RC_BOR.lugas.zar = function (L, tov) { L.ckAll = true; if (taUtolso()) bhVege(L, tov); else bhAllomas(L, tov); };
