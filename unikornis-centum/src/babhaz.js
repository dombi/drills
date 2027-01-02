/* ============ 6h5b) 🏠 LÁMPÁSHÁZ — BABHÁZ-MŰHELY (a Sokablakos ház belseje, 12-12, A: ráközelítés a matekra) ============
   Rajzterv: Matekos\allomasok-kanyargo-utca-lampashaz-babhaz-rajzterv.html (2. változat, ✅ mind az 5 pont A, 12-12).
   A zug egy tündér-padlásszoba: munkapadon a nagy babház (a főszereplő), polc babákkal, festékes kisasztal, anyagos kosár, holdágy a
   tetőablak alatt, teleszkóp, szentjános-füzér. A MATEK a babház belseje: a pálya elején (és minden állomás után) a kép ráközelít a babház
   ablakaira, ott a lila Lámpásház-kép (csalad.js, változatlan kezelés). ÁLLOMÁS VÉGE: a család csillagai fölszállnak (mint eddig) →
   kihúzódik a szobába → a soros DARAB a babházra kerül, lüktet, csilingel → ~1,2 mp (vagy koppintás) → vissza a matekra.
   MARADANDÓ: végigjátszásonként 1 babház-RÉSZ (taLakas, 8), részenként 5 darab (állomásonként egy). A pálya végén „Kész a …!” →
   a varázsalak lefekszik a holdágyba, és nézi a tetőablakot. 8. után: a babák beköltöznek, „Kinyílt a Csillagpadlás!” → onnan éjszakai
   szoba (ugyanaz a kép más színben). A második 8 (kisvasút) rajza a babház élő próbája után jön (a producer döntése, 12-12).
   12-13 (a producer, élő megnézés): a szoba TELJES KÉPERNYŐS saját réteg (#bh-vilag) a matek-buborék alatt; ráközelítve is látszik
   körülötte, ami nem takar ki; épüléskor „Tedd a helyére!” (koppintás), időkorlát nélkül. A ráközelítés itt saját (bhMozgat). */

var BH_SZ = {
  nap: { fal: "#cdb5ec", csik: "#bba0e0", teto: "#e98fa3", cserep: "#c96a82", fa: "#b07f52", faV: "#e6c597", ablak: "#ffe9a8", keret: "#fffaf2", fuggony: "#f5b8cf", kont: "#4a3d63", zold: "#7fc46a", uveg: "#cfeefa", fem: "#e8b84a", ajto: "#8a5a3a",
         szFal: "#f6e6f0", szFa: "#dcb58a", szGer: "#b98a5a", szPadlo: "#d4a574", agy: "#f5c3dc" },
  ej:  { fal: "#a9bbec", csik: "#93a8e0", teto: "#6f86c8", cserep: "#4f66a8", fa: "#6a7ab0", faV: "#b7c3e6", ablak: "#fff3c4", keret: "#eef2ff", fuggony: "#c8d4f5", kont: "#26305e", zold: "#6aa8a0", uveg: "#d8e6ff", fem: "#dfe6f5", ajto: "#4a5a8e",
         szFal: "#2f3f78", szFa: "#4f5f96", szGer: "#3c4a80", szPadlo: "#4a5a8e", agy: "#cdd6f5" } };
/* „Kész a …!” — a 8 rész neve, sorban (tető → bejárat → torony → erkély → üvegveranda → kémény + manzárd → kert → fények) */
var BH_NEV = ["a tető", "a bejárat", "a torony", "az erkély", "a veranda", "a kémény", "a kert", "a babház"];
/* a szoba két elrendezése: laptop (800 × 430) és 📱 telefon, álló (400 × 820). bh: a babház talpa [x, y, nagyság] */
var BH_ELR = {
  teljes: { w: 800, h: 430, padlo: 350, bh: [400, 380, .74], polc: [18, 196], asztal: [70, 360], pad: [176, 380, 448], kosar: [520, 422], agy: [700, 396],
            tavcso: [760, 250, .8], ablak: [672, 112, 27], fuzer: [400, 62, 1.38], gerenda: 54, uni: [150, 414, .3], fekszik: [692, 384] },
  keskeny: { w: 400, h: 820, padlo: 640, bh: [200, 664, .68], polc: [16, 330], asztal: null, pad: [10, 664, 380], kosar: [150, 806], agy: [286, 794],
            tavcso: null, ablak: [316, 176, 27], fuzer: [200, 90, .66], gerenda: 80, uni: [60, 806, .3], fekszik: [276, 782] } };
/* a szoba elrendezése a TELJES KÉPERNYŐ alakjától függ (a saját rétegé, nem a matek-képé) */
function bhElr(L) { return BH_ELR[L && L.bhKesk ? "keskeny" : "teljes"]; }
/* „Tedd a helyére!”: hol lebeg az új darab, mielőtt a gyerek a helyére teszi [x, y, legnagyobb méret] — a babház mellett, szabad helyen */
var BH_LEBEG = { teljes: [236, 178, 120], keskeny: [124, 232, 118] };
function bhKeret(L) { var B = bhElr(L).bh, m = B[2]; return [B[0] - 125 * m, B[1] - 230 * m, 250 * m, 222 * m]; }   /* a ráközelítés célja: a babház-test 4 ablaka */
var BH_CSS = '<style>.bh-leng{animation:bhLeng 2.6s infinite ease-in-out;transform-box:fill-box;transform-origin:0 100%}@keyframes bhLeng{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}' +
  '.bh-uj{animation:bhUj 1.1s ease-in-out 4;transform-box:fill-box;transform-origin:center}@keyframes bhUj{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.06);opacity:.75}}' +
  '.bh-lebeg{animation:bhLeb 2.2s ease-in-out infinite}@keyframes bhLeb{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}' +
  '.bh-hely{animation:bhHely 1.6s ease-in-out infinite}@keyframes bhHely{0%,100%{opacity:.18}50%{opacity:.38}}.bh-lebego{cursor:pointer}' +
  '@media (prefers-reduced-motion:reduce){.bh-leng,.bh-uj,.bh-lebeg,.bh-hely{animation:none}}</style>' +
  '<defs><radialGradient id="bh-feny"><stop offset="0" stop-color="#ffd877" stop-opacity=".75"/><stop offset="1" stop-color="#ffd877" stop-opacity="0"/></radialGradient></defs>';

/* ── rajz-segédek (a rajzterv saját rajza) ── */
function bhCserep(x0, x1, y, c) { var s = 'M' + pcF(x0) + ' ' + y, w = 13, x = x0; while (x + w <= x1) { s += 'q' + (w / 2) + ' 9 ' + w + ' 0'; x += w; } return '<path d="' + s + '" fill="none" stroke="' + c.cserep + '" stroke-width="2"/>'; }
function bhCsillag(x, y, r, cl) { var p = ''; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; p += (i ? 'L' : 'M') + pcF(x + rr * Math.cos(a)) + ' ' + pcF(y + rr * Math.sin(a)); } return '<path d="' + p + 'Z" fill="#ffe08a" stroke="#c9953a" stroke-width="1"' + (cl ? ' class="' + cl + '"' : '') + '/>'; }
function bhAblak(x, y, c, eg, baba) {
  var s = '<rect x="' + (x - 34) + '" y="' + (y - 27) + '" width="68" height="54" rx="9" fill="' + c.keret + '" stroke="' + c.kont + '" stroke-width="2.5"/>';
  s += '<rect x="' + (x - 28) + '" y="' + (y - 21) + '" width="56" height="42" rx="5" fill="' + c.ablak + '"' + (eg ? ' class="ta-ragyog"' : ' opacity=".8"') + '/>';
  if (baba) s += '<circle cx="' + (x + 8) + '" cy="' + (y - 4) + '" r="6" fill="#7a5a8a" opacity=".55"/><path d="M' + (x + 1) + ' ' + (y + 21) + 'Q' + (x + 8) + ' ' + y + ' ' + (x + 15) + ' ' + (y + 21) + 'Z" fill="#7a5a8a" opacity=".55"/>';
  s += '<path d="M' + (x - 28) + ' ' + (y - 21) + 'q10 14 2 42h-2zM' + (x + 28) + ' ' + (y - 21) + 'q-10 14 -2 42h2z" fill="' + c.fuggony + '"/>';
  return s + '<path d="M' + x + ' ' + (y - 21) + 'v42M' + (x - 28) + ' ' + y + 'h56" stroke="' + c.keret + '" stroke-width="3"/>';
}
function bhLamp(c, x, y, lanc) {
  return (lanc ? '<path d="M' + x + ' ' + (y - lanc) + 'v' + (lanc - 7) + '" stroke="' + c.kont + '" stroke-width="1.5"/>' : '') + '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#ffd877" opacity=".5" class="ta-ragyog"/>' +
    '<path d="M' + (x - 5) + ' ' + (y - 7) + 'h10l-2 14h-6z" fill="' + c.ablak + '" stroke="' + c.kont + '" stroke-width="1.6"/><path d="M' + (x - 6) + ' ' + (y - 8) + 'h12" stroke="' + c.kont + '" stroke-width="2.5"/>';
}
function bhBaba(x, y, ruha, haj) { return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-9 0L-6 -18H6L9 0Z" fill="' + ruha + '" stroke="#4a3d63" stroke-width="1.4"/><circle cy="-24" r="7" fill="#f6dcc8" stroke="#4a3d63" stroke-width="1.4"/><path d="M-7 -26q7 -10 14 0q-2 -8 -7 -8q-5 0 -7 8z" fill="' + haj + '"/><circle cx="-2.5" cy="-24" r="1" fill="#4a3d63"/><circle cx="2.5" cy="-24" r="1" fill="#4a3d63"/></g>'; }

/* ── a babház 8 része, mindegyik 5 darab (állomásonként egy). (0,0) = a talp közepe; a tető csúcsa y −336 ── */
function bhReszek(c) {
  var K = ' stroke="' + c.kont + '" stroke-width="2.5" stroke-linejoin="round"';
  var tetoBal = '<path d="M-142 -218L0 -336V-218Z" fill="' + c.teto + '"' + K + '/>', tetoJobb = '<path d="M142 -218L0 -336V-218Z" fill="' + c.teto + '"' + K + '/>';
  [-240, -262, -284, -306].forEach(function (y) { var d = (-218 - y) / 118, xb = -142 * (1 - d); tetoBal += bhCserep(xb + 4, -3, y, c); tetoJobb += bhCserep(3, -xb - 4, y, c); });
  var ivBal = 'M-262 0C-272 -300 -140 -422 0 -428', ivJobb = 'M262 0C272 -300 140 -422 0 -428';
  return [
    /* 1 tető: tetőváz · bal tetőfél · jobb tetőfél · gerinc és eresz · kerek csillagos padlásablak */
    [ '<path d="M-142 -218L0 -336L142 -218M0 -336V-218M-71 -277V-218M71 -277V-218" fill="none" stroke="' + c.fa + '" stroke-width="7" stroke-linecap="round"/>',
      tetoBal, tetoJobb,
      '<path d="M-152 -210L0 -344L152 -210" fill="none" stroke="' + c.fa + '" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>',
      '<circle cx="0" cy="-266" r="30" fill="#ffd877" opacity=".4" class="ta-ragyog"/><circle cx="0" cy="-266" r="21" fill="#3d2f6b" stroke="' + c.fa + '" stroke-width="5"/>' + bhCsillag(0, -267, 9, 'ta-ragyog') + '<path d="M0 -287V-245M-21 -266H21" stroke="' + c.fa + '" stroke-width="2"/>' ],
    /* 2 bejárat: kerek ajtó · lépcső · korlát · előtető · ajtólámpás */
    [ '<path d="M-21 -18V-62Q0 -88 21 -62V-18Z" fill="' + c.ajto + '"' + K + '/><path d="M-10 -20V-74M0 -20V-77M10 -20V-74" stroke="#6b4228" stroke-width="1.5"/><circle cx="13" cy="-40" r="2.6" fill="' + c.fem + '"/>',
      '<rect x="-36" y="-6" width="72" height="6" rx="2" fill="' + c.faV + '"' + K + '/><rect x="-30" y="-12" width="60" height="6" rx="2" fill="' + c.faV + '"' + K + '/><rect x="-25" y="-18" width="50" height="6" rx="2" fill="' + c.faV + '"' + K + '/>',
      '<path d="M-36 -6Q-40 -22 -28 -30V-46M36 -6Q40 -22 28 -30V-46" fill="none" stroke="' + c.kont + '" stroke-width="3" stroke-linecap="round"/>',
      '<path d="M-36 -90L0 -110L36 -90Z" fill="' + c.teto + '"' + K + '/>' + bhCserep(-24, 24, -96, c) + '<path d="M-32 -90l8 10M32 -90l-8 10" stroke="' + c.fa + '" stroke-width="3"/>',
      bhLamp(c, 26, -66, 14) ],
    /* 3 torony: alsó fal · felső fal · két íves ablak · kúptető · csúcsgömb csillaggal */
    [ '<rect x="112" y="-160" width="64" height="142" fill="' + c.fal + '"' + K + '/><path d="M112 -125H176M112 -90H176M112 -55H176" stroke="' + c.csik + '" stroke-width="2"/>',
      '<rect x="112" y="-302" width="64" height="142" fill="' + c.fal + '"' + K + '/><rect x="106" y="-166" width="76" height="9" rx="3" fill="' + c.fa + '"' + K + '/><path d="M112 -268H176M112 -233H176M112 -198H176" stroke="' + c.csik + '" stroke-width="2"/>',
      [-110, -238].map(function (y, i) { return '<path d="M130 ' + (y + 22) + 'V' + (y - 6) + 'Q144 ' + (y - 24) + ' 158 ' + (y - 6) + 'V' + (y + 22) + 'Z" fill="' + c.ablak + '" stroke="' + c.kont + '" stroke-width="2.5" class="ta-ragyog" style="animation-delay:-' + i + 's"/><path d="M144 ' + (y - 14) + 'V' + (y + 22) + '" stroke="' + c.keret + '" stroke-width="2.5"/>'; }).join(''),
      '<path d="M102 -302L144 -386L186 -302Z" fill="' + c.teto + '"' + K + '/>' + bhCserep(114, 174, -318, c) + bhCserep(122, 166, -340, c) + bhCserep(131, 157, -360, c),
      '<path d="M144 -386V-396" stroke="' + c.kont + '" stroke-width="2.5"/><circle cx="144" cy="-399" r="6" fill="' + c.fem + '"' + K + '/>' + bhCsillag(144, -416, 8, 'ta-ragyog') ],
    /* 4 erkély (a bal felső ablak előtt): erkélylap tartókkal · korlát · virágláda · virágok · lecsüngő inda */
    [ '<rect x="-112" y="-142" width="96" height="8" rx="3" fill="' + c.fa + '"' + K + '/><path d="M-104 -134l12 14v-14M-24 -134l-12 14v-14" fill="' + c.fa + '"' + K + '/>',
      '<path d="M-112 -168H-16" stroke="' + c.kont + '" stroke-width="3.5" stroke-linecap="round"/><path d="M-108 -142V-168M-98 -142V-168M-88 -142V-168M-78 -142V-168M-68 -142V-168M-58 -142V-168M-48 -142V-168M-38 -142V-168M-28 -142V-168M-20 -142V-168" stroke="' + c.kont + '" stroke-width="2"/>',
      '<rect x="-108" y="-182" width="88" height="14" rx="4" fill="#c97a5a"' + K + '/><path d="M-104 -175h80" stroke="#e6a07e" stroke-width="2"/>',
      '<g class="bh-leng">' + [[-98, '#f5a3c7'], [-84, '#ffe08a'], [-70, '#9fd4f5'], [-56, '#f5a3c7'], [-42, '#c9a8f5'], [-29, '#ffe08a']].map(function (v) { return '<path d="M' + v[0] + ' -182v-8" stroke="#5a9a5a" stroke-width="2"/><circle cx="' + v[0] + '" cy="-193" r="6" fill="' + v[1] + '" stroke="' + c.kont + '" stroke-width="1"/><circle cx="' + v[0] + '" cy="-193" r="2" fill="#fff8c0"/>'; }).join('') + '</g>',
      '<path d="M-100 -168q-6 22 2 44M-62 -168q6 18 -2 34M-30 -168q-6 24 2 50" fill="none" stroke="#5ea85e" stroke-width="2.5"/><circle cx="-98" cy="-128" r="4" fill="#f5a3c7"/><circle cx="-64" cy="-136" r="4" fill="#ffe08a"/><circle cx="-28" cy="-120" r="4" fill="#c9a8f5"/>' ],
    /* 5 üvegveranda (bal oldalt): padló és oszlopok · üvegfal · üvegtető · cserepes növények · lámpa bent */
    [ '<rect x="-196" y="-26" width="84" height="8" fill="' + c.fa + '"' + K + '/><path d="M-192 -26V-118M-152 -26V-122M-116 -26V-126" stroke="' + c.fa + '" stroke-width="5"/>',
      '<path d="M-192 -118L-116 -126V-26H-192Z" fill="' + c.uveg + '" fill-opacity=".55" stroke="' + c.kont + '" stroke-width="2.5"/><path d="M-172 -120V-26M-134 -124V-26M-192 -72H-116" stroke="' + c.keret + '" stroke-width="2.5"/>',
      '<path d="M-202 -116L-112 -150V-124L-196 -114Z" fill="' + c.uveg + '" fill-opacity=".75" stroke="' + c.kont + '" stroke-width="2.5"/><path d="M-172 -127l0 6M-142 -138l0 7" stroke="' + c.keret + '" stroke-width="2"/>',
      '<path d="M-182 -26l3 -14h14l3 14z" fill="#c97a5a"/><path d="M-172 -40q-12 -18 -2 -34q4 16 6 34M-172 -40q10 -24 22 -28q-8 14 -18 28" fill="#6fbf6a"/><path d="M-140 -26l3 -12h12l3 12z" fill="#c97a5a"/><circle cx="-131" cy="-48" r="11" fill="#7fc46a"/><circle cx="-127" cy="-52" r="3" fill="#f5a3c7"/><circle cx="-136" cy="-45" r="2.5" fill="#ffe08a"/>',
      '<ellipse cx="-154" cy="-70" rx="34" ry="40" fill="#ffd877" opacity=".35" class="ta-ragyog"/>' + bhLamp(c, -154, -96, 14) ],
    /* 6 kémény + manzárdablak: kémény · kéménysapka · manzárdablak · füst · csillagfüst */
    [ '<path d="M-90 -263V-312H-62V-284Z" fill="#c97a5a"' + K + '/><path d="M-90 -298H-62M-90 -285H-70" stroke="#a85e44" stroke-width="2"/>',
      '<rect x="-95" y="-320" width="38" height="9" rx="2" fill="' + c.kont + '"/>',
      '<path d="M52 -258V-286H90V-258Z" fill="' + c.fal + '"' + K + '/><path d="M46 -286L71 -308L96 -286Z" fill="' + c.teto + '"' + K + '/><rect x="60" y="-282" width="22" height="20" rx="4" fill="' + c.ablak + '" stroke="' + c.kont + '" stroke-width="2" class="ta-ragyog"/>',
      '<g class="ta-lebeg"><circle cx="-74" cy="-334" r="8" fill="#fff" opacity=".85"/><circle cx="-64" cy="-352" r="10" fill="#fff" opacity=".7"/></g>',
      bhCsillag(-48, -378, 11, 'ta-ragyog') + bhCsillag(-30, -398, 6, 'ta-ragyog') ],
    /* 7 kert (a talp két végén): fű · kis fa · kerítés · kút virágokkal · madárodú a fán */
    [ '<path d="M-262 -18Q-240 -26 -200 -18M200 -18Q240 -26 262 -18" stroke="' + c.zold + '" stroke-width="8" stroke-linecap="round" fill="none"/>',
      '<path d="M-232 -18V-82" stroke="#8a5f3e" stroke-width="9" stroke-linecap="round"/><g class="bh-leng"><circle cx="-232" cy="-112" r="34" fill="#7fc46a"' + K + '/><circle cx="-246" cy="-122" r="5" fill="#f5a3c7"/><circle cx="-218" cy="-106" r="5" fill="#f5a3c7"/><circle cx="-230" cy="-132" r="4" fill="#ffe08a"/></g>',
      '<path d="M190 -18v-24M200 -18v-28M210 -18v-24M220 -18v-28M230 -18v-24M240 -18v-28M250 -18v-24M186 -34H254" stroke="' + c.faV + '" stroke-width="4" stroke-linecap="round"/><path d="M190 -18v-24M200 -18v-28M210 -18v-24M220 -18v-28M230 -18v-24M240 -18v-28M250 -18v-24" stroke="' + c.kont + '" stroke-width="1" opacity=".5"/>',
      '<g transform="translate(222 -46)"><rect x="-14" y="-6" width="28" height="22" rx="4" fill="#b8b0c8"' + K + '/><path d="M-18 -26L0 -40L18 -26Z" fill="' + c.teto + '"' + K + '/><path d="M-12 -26V-6M12 -26V-6" stroke="' + c.fa + '" stroke-width="3"/><circle cx="-22" cy="12" r="5" fill="#f5a3c7"/><circle cx="22" cy="12" r="5" fill="#ffe08a"/></g>',
      '<g transform="translate(-216 -128)"><rect x="-8" y="-6" width="16" height="16" rx="2" fill="#c97a5a"' + K + '/><path d="M-11 -6L0 -15L11 -6Z" fill="' + c.teto + '"/><circle cx="0" cy="2" r="3" fill="' + c.kont + '"/><path d="M10 -18q6 -4 10 0q-4 4 -10 0z" fill="#9fd4f5" stroke="' + c.kont + '" stroke-width="1"/></g>' ],
    /* 8 fények: lámpasor az ereszen · zászló a tornyon · fény-ív bal fele · jobb fele · szikrák */
    [ [[-118, -238], [-90, -261], [-62, -284], [-34, -307], [34, -307], [62, -284], [90, -261], [118, -238]].map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + (p[1] + 14) + '" r="9" fill="#ffd877" opacity=".5" class="ta-ragyog" style="animation-delay:-' + (i * .3).toFixed(1) + 's"/><circle cx="' + p[0] + '" cy="' + (p[1] + 14) + '" r="4" fill="' + ['#ffe08a', '#f5a3c7', '#9fd4f5', '#c9a8f5'][i % 4] + '"/>'; }).join('') + '<path d="M-142 -214Q-71 -258 -10 -322M142 -214Q71 -258 10 -322" fill="none" stroke="' + c.kont + '" stroke-width="1" opacity=".5"/>',
      '<path d="M144 -424V-462" stroke="' + c.kont + '" stroke-width="3"/><path d="M146 -462H184L174 -452L184 -442H146Z" fill="#f5a3c7" stroke="' + c.kont + '" stroke-width="2" class="bh-leng"/>',
      '<path d="' + ivBal + '" fill="none" stroke="#ffe08a" stroke-width="7" opacity=".8" stroke-linecap="round"/>',
      '<path d="' + ivJobb + '" fill="none" stroke="#ffe08a" stroke-width="7" opacity=".8" stroke-linecap="round"/>',
      '<g class="ta-ragyog">' + [[-262, -60], [-250, -200], [-170, -350], [-60, -420], [60, -420], [170, -350], [250, -200], [262, -60]].map(function (p) { return bhCsillag(p[0], p[1], 7); }).join('') + '</g>' ]
  ];
}
/* a babház: n kész rész + a soros részből d darab; uj: a legutóbbi darab lüktet; babak: a babák az ablakokban (8 rész után);
   hely: a legutóbbi darab még NINCS a helyén, csak a halvány helye látszik („Tedd a helyére!”) */
function bhBabhaz(n, d, ej, uj, babak, hely) {
  var c = ej ? BH_SZ.ej : BH_SZ.nap, K = ' stroke="' + c.kont + '" stroke-width="2.5" stroke-linejoin="round"', R = bhReszek(c), s = '', hatul = '', elol = '';
  s += '<rect x="-268" y="-18" width="536" height="18" rx="4" fill="' + c.fa + '"' + K + '/><path d="M-262 -9H262" stroke="' + c.faV + '" stroke-width="2" opacity=".6"/>';
  s += '<rect x="-115" y="-218" width="230" height="200" fill="' + c.fal + '"' + K + '/>';
  [-193, -168, -143, -93, -68, -43].forEach(function (y) { s += '<path d="M-113 ' + y + 'H113" stroke="' + c.csik + '" stroke-width="1.6"/>'; });
  s += '<rect x="-119" y="-122" width="238" height="9" rx="3" fill="' + c.fa + '"' + K + '/>';
  if (n < 1 && d < 2) s += '<rect x="-126" y="-228" width="252" height="10" rx="2" fill="' + c.faV + '"' + K + '/>';   /* a doboz deszkateteje, amíg nincs tető */
  [[-64, -168], [64, -168], [-64, -68], [64, -68]].forEach(function (w) { s += bhAblak(w[0], w[1], c, n >= 8 || babak, babak); });
  for (var r = 0; r < 8; r++) {
    var db = r < n ? 5 : (r === n ? d : 0);
    for (var k = 0; k < db; k++) {
      var t = R[r][k];
      if (hely && r === n && k === d - 1) t = '<g class="bh-hely" opacity=".25">' + t + '</g>';
      else if (uj && r === n && k === d - 1) t = '<g class="bh-uj">' + t + '</g>';
      if (r === 0 || r === 5 || (r === 7 && k > 1)) hatul += t;   /* tető, kémény, fény-ív: a ház-test mögött */
      else elol += t;
    }
  }
  return s + hatul + elol;
}

/* ── a szoba: babház-műhely a padláson (L: a kép, a JL) ── */
function bhSzentjanos(x, y, sx) {
  var s = '<g transform="translate(' + x + ' ' + y + ') scale(' + sx + ' 1)"><path d="M-280 -6Q-210 14 -140 -6Q-70 14 0 -6Q70 14 140 -6Q210 14 280 -6" fill="none" stroke="#6aa86a" stroke-width="2.5"/>';
  [-245, -210, -175, -105, -70, -35, 35, 70, 105, 175, 210, 245].forEach(function (cx, i) {
    s += '<g transform="translate(' + cx + ' ' + (i % 3 === 1 ? 10 : 8) + ')"><circle r="16" fill="url(#bh-feny)"' + (i % 2 ? ' class="ta-ragyog"' : '') + '/><path d="M0 -10Q8 0 0 10Q-8 0 0 -10Z" fill="' + ['#ffe08a', '#f5c3dc', '#9fd4f5', '#c9b8f0', '#a9e6c4'][i % 5] + '" stroke="#c9953a" stroke-width=".8"/></g>';
  });
  return s + '</g>';
}
function bhTavcso(x, y, m) {
  var csi = function (cx, cy, cl) { return '<path transform="translate(' + cx + ' ' + cy + ')" d="M0 -6L1.8 -1.8 6 0 1.8 1.8 0 6 -1.8 1.8 -6 0 -1.8 -1.8Z" fill="#fff3b0" stroke="#e8b84a" stroke-width=".6"' + (cl ? ' class="ta-ragyog"' : '') + '/>'; };
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + m + ')"><circle cx="-40" cy="-20" r="40" fill="url(#bh-feny)" opacity=".6"/>' +
    '<path d="M8 4L-12 50M8 4L8 50M8 4L28 50" stroke="#8a5f3e" stroke-width="4" stroke-linecap="round"/>' +
    '<g transform="rotate(28)"><rect x="-50" y="-9" width="76" height="18" rx="6" fill="#c9953a" stroke="#7a5a2a" stroke-width="2.5"/><rect x="-60" y="-13" width="13" height="26" rx="4" fill="#e8b84a" stroke="#7a5a2a" stroke-width="2.5"/><path d="M-30 -9v18M0 -9v18" stroke="#7a5a2a" stroke-width="2"/><circle cx="-64" cy="0" r="9" fill="#dff3ff" stroke="#7a5a2a" stroke-width="2"/></g>' +
    csi(-66, -40, 1) + csi(-50, -54) + csi(-78, -22, 1) + csi(-70, -62) + '</g>';
}
function bhDarabSzam(L) { return Math.min(5, Math.max(0, J.allomasIdx - 1) + (L.csFel && L.bhUj ? 1 : 0)); }   /* az új darab csak kihúzódva jelenik meg */
function bhSzoba(L) {
  var E = bhElr(L), lak = cslLakott(), ej = lak >= 8, c = ej ? BH_SZ.ej : BH_SZ.nap, W = E.w, s = TA_DEFS + TA_CSS + BH_CSS, i;
  var babak = ej || !!L.bhBabak, n = Math.min(8, lak), d = ej ? 0 : (L.bhVege ? 5 : bhDarabSzam(L));
  /* 🚂 a második 8 (9–16.): a kisvasút a Csillagpadláson (masodik8.js) */
  var m = Math.min(8, Math.max(0, lak - 8)), d2 = !ej || lak >= 16 ? 0 : (L.bhVege ? 5 : bhDarabSzam(L)), hely2 = !!L.bhHelyre && ej && lak < 16 && d2 > 0;
  var ablakBaba = babak && !(ej && (m > 2 || (m === 2 && d2 >= 5 && !hely2)));   /* a babák a vonatban utaznak: az ablakokból eltűnnek */
  /* fal, ferde tető-gerendák, vízszintes gerenda a füzérrel */
  s += '<rect x="-1200" y="-1200" width="' + (W + 2400) + '" height="3000" fill="' + c.szFal + '"/><path d="M0 0H' + (W * .31) + 'L0 ' + (W * .22) + 'Z" fill="' + c.szFa + '"/><path d="M' + W + ' 0H' + (W * .69) + 'L' + W + ' ' + (W * .22) + 'Z" fill="' + c.szFa + '"/>';
  s += '<rect x="-1200" y="' + E.gerenda + '" width="' + (W + 2400) + '" height="12" fill="' + c.szGer + '"/>';
  s += bhSzentjanos(E.fuzer[0], E.fuzer[1] + 8, E.fuzer[2]);
  /* a tetőablak (a közös jel; a Csillagpadláson nyitva, éjjeli ég) */
  s += taTetoablak(E.ablak[0], E.ablak[1], E.ablak[2], ej || !!L.bhNyit, true, ej || L.bhNyit ? '#1c2a5e' : null);
  if (ej || L.bhNyit) s += '<g class="ta-ragyog">' + zgCsillag(E.ablak[0] - 8, E.ablak[1] - 6, 4, "#fff3b0") + zgCsillag(E.ablak[0] + 9, E.ablak[1] + 6, 3, "#fff") + '</g>';
  /* padló */
  s += '<rect x="-1200" y="' + E.padlo + '" width="' + (W + 2400) + '" height="1200" fill="' + c.szPadlo + '"/>';
  for (i = 0; i < 6; i++) s += '<path d="M-1200 ' + (E.padlo + 12 + i * 15) + 'H' + (W + 1200) + '" stroke="' + c.szGer + '" stroke-width="1.4" opacity=".45"/>';
  /* polc a babákkal és apró bútorokkal (a 8. rész után a babák beköltöznek: a polc üres) */
  var P0 = E.polc;
  s += '<g transform="translate(' + P0[0] + ' ' + P0[1] + ')"><rect width="150" height="9" rx="3" fill="' + c.szGer + '"/><path d="M18 9l10 14M132 9l-10 14" stroke="' + c.szGer + '" stroke-width="4"/>';
  if (!babak) s += bhBaba(30, 0, '#f5a3c7', '#8a5a3a') + bhBaba(58, 0, '#9fd4f5', '#e8b84a') + bhBaba(86, 0, '#c9a8f5', '#4a3d63');
  s += '<path d="M108 0v-12h14v12M108 -10h14v-10" fill="none" stroke="#8a5f3e" stroke-width="2.5"/><rect x="128" y="-10" width="18" height="10" rx="2" fill="#f5c3dc" stroke="#8a5f3e" stroke-width="2"/></g>';
  /* festékes kisasztal (laptopon) */
  if (E.asztal) {
    s += '<g transform="translate(' + E.asztal[0] + ' ' + E.asztal[1] + ')"><path d="M-36 0L-32 -46M36 0L32 -46" stroke="#8a5f3e" stroke-width="5" stroke-linecap="round"/><rect x="-42" y="-52" width="84" height="8" rx="3" fill="#a8744a" stroke="#6b4a2a" stroke-width="1.5"/>';
    [[-26, '#c9a8f5'], [-8, '#f5a3c7'], [10, '#a9e6c4']].forEach(function (p) { s += '<rect x="' + (p[0] - 7) + '" y="-66" width="14" height="14" rx="3" fill="#fffaf2" stroke="#6b4a2a" stroke-width="1.3"/><ellipse cx="' + p[0] + '" cy="-66" rx="7" ry="2.5" fill="' + p[1] + '"/>'; });
    s += '<path d="M26 -52l-3 -18h10l-3 18z" fill="#cfeefa" stroke="#6b4a2a" stroke-width="1.3"/><path d="M26 -66l-6 -16M28 -66l2 -18M30 -66l8 -14" stroke="#8a5f3e" stroke-width="2"/><path d="M-30 -10q8 -6 16 0q8 -6 16 0" fill="none" stroke="#c96a82" stroke-width="5"/></g>';
  }
  /* munkapad + anyagos kosár */
  var D = E.pad;
  s += '<path d="M' + (D[0] + 24) + ' ' + (D[1] + 10) + 'l10 40M' + (D[0] + D[2] - 24) + ' ' + (D[1] + 10) + 'l-10 40" stroke="#8a5f3e" stroke-width="8" stroke-linecap="round"/><rect x="' + D[0] + '" y="' + D[1] + '" width="' + D[2] + '" height="12" rx="5" fill="#a8744a" stroke="#6b4a2a" stroke-width="2"/>';
  s += '<g transform="translate(' + E.kosar[0] + ' ' + E.kosar[1] + ')"><path d="M-34 -24H34L28 4H-28Z" fill="#d9a85e" stroke="#8a5f3e" stroke-width="2"/><path d="M-30 -14H30M-28 -4H28" stroke="#b07f3e" stroke-width="1.5"/><rect x="-24" y="-38" width="14" height="16" rx="3" fill="#f5a3c7"/><rect x="-6" y="-42" width="14" height="20" rx="3" fill="#9fd4f5"/><rect x="12" y="-36" width="14" height="14" rx="3" fill="#ffe08a"/></g>';
  /* holdágy (ide fekszik le a végén) + teleszkóp */
  s += '<g transform="translate(' + E.agy[0] + ' ' + E.agy[1] + ')"><path d="M-74 6Q-62 -30 -22 -34Q-48 -14 -42 6Z" fill="#ffe08a" stroke="#c9953a" stroke-width="2.5"/><path d="M-64 6H80Q82 -8 66 -12H-50Q-62 -10 -64 6Z" fill="' + c.agy + '" stroke="#8a6a8a" stroke-width="2"/><ellipse cx="-36" cy="-14" rx="18" ry="8" fill="#fff" stroke="#8a6a8a" stroke-width="1.5"/><path d="M-64 6v20M80 6v20" stroke="#8a5f3e" stroke-width="5" stroke-linecap="round"/></g>';
  if (E.tavcso) s += bhTavcso(E.tavcso[0], E.tavcso[1], E.tavcso[2]);
  /* a babház a munkapadon */
  var B = E.bh;
  var hely = !!L.bhHelyre && !ej && d > 0;
  s += '<g transform="translate(' + B[0] + ' ' + B[1] + ') scale(' + B[2] + ')">' + bhBabhaz(n, d, ej, !!L.bhUj && !ej, ablakBaba, hely) + '</g>';
  /* 🚂 a kisvasút (a második 8), és ha épül: az új darab lebeg */
  if (ej) { s += M8_CSS + kvRajz(L, m, d2, !!L.bhUj && lak < 16, hely2, m >= 8 || !!L.kvMegall);
    if (hely2) s += '<g class="bh-lebego"><circle r="60" fill="url(#bh-feny)" class="ta-ragyog"/><g class="bh-lebeg"><g class="bh-lebego-in">' + kvReszek(kvG(L))[m][d2 - 1] + '</g></g></g>'; }
  /* „Tedd a helyére!”: az új darab a babház mellett lebeg (a helyét a JS teszi a halvány helye alapján: bhHelyre) */
  if (hely) s += '<g class="bh-lebego"><circle r="74" fill="url(#bh-feny)" class="ta-ragyog"/><g class="bh-lebeg"><g class="bh-lebego-in">' + bhReszek(c)[n][d - 1] + '</g></g></g>';
  /* a varázsalak (a szoba saját rajza: a ráközelítéssel együtt mozog) */
  var U = E.uni;
  s += '<g class="bh-uni" transform="translate(' + U[0] + ' ' + U[1] + ')" pointer-events="none"><g class="bh-uni-irany">' + unikornisSVG("bh-uni", LENYEK[mentes.leny], U[2], P().oltozet) + '</g></g>';
  return s;
}

/* ═════════════════ 🏠 A HÁZAK LEÍRÓI (a váz közös: Lámpásház babház-szoba · Égig érő létra gyökérszoba, gyokerszoba.js, 12-13) ═════════════════
   Minden nagy matekos ház egy leíró: lakott() — a végigjátszások (a maradandó rész sorszáma) · elr(L) — az elrendezés (w, h, uni, fekszik) ·
   szoba(L) — a teljes szoba SVG-je · keret(L) — a ráközelítés célja a szoba koordinátáiban · hova(L) — [x, y, nagyság]: a darabok csoportja
   (a darab helye = x + nagyság · a darab saját koordinátája) · lebeg — „Tedd a helyére!”: hol lebeg az új darab · lebegX — legfeljebb ennyiszer
   nagyobb lebegve · nev — „Kész …!” (8) · nyit — a 8. után · kulcs(L) — a szoba-specifikus újrarajzolási jelek · fejFlip — fekvéskor tükrözzük-e ·
   nezelod(L, sz) / haza(L) — körülnézés a nagy teremben, amíg a kép koppintásra vár, és vissza az épülő tárgyhoz (Zászlóterem) ·
   vege8(L) — a 8. rész után (pl. a babák beköltöznek). A L.bhHaz mondja meg, melyik ház (alap: lampashaz). */
var BH_HAZ = {
  lampashaz: { lakott: function () { return cslLakott(); }, elr: bhElr, szoba: function (L) { return bhSzoba(L); }, keret: bhKeret, hova: function (L) { return bhElr(L).bh; },
               lebeg: BH_LEBEG, lebegX: 1.15, nev: BH_NEV, nyit: "Kinyílt a Csillagpadlás!", kulcs: function (L) { return !!L.csFel; }, fejFlip: true,
               vege8: function (L) { L.bhBabak = true; } } };
function bhD(L) { return BH_HAZ[(L && L.bhHaz) || "lampashaz"]; }
function bhMax(L) { var D = bhD(L); return D.max || (D.masodik ? 16 : 8); }   /* max: épülő háznál a kódban kész tárgyak száma (Zászlóterem) */   /* ennyi végigjátszásig épül valami (a második 8: masodik8.js) */

/* ═════════════════ 🖼️ A MINI VILÁG TELJES KÉPERNYŐN (a producer, 12-13) ═════════════════
   A szoba NEM a matek-buborék képén él, hanem a játéktér saját rétegén (#bh-vilag, a buborék alatt), és kitölti a képernyőt.
   Ráközelítéskor a réteg úgy nagyít, hogy a babház ablakai a matek-kép (.jl-kep) mögé kerüljenek; a buborék előtűnik, és ami a
   szobából nem takar ki, az látszik körülötte. Kihúzódáskor a buborék eltűnik, a szoba újra egészben. */
function bhReteg() {
  var r = $("bh-vilag");
  if (!r) {
    var jt = document.querySelector("#kepernyo-jatek .jatekter");
    r = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    r.id = "bh-vilag"; r.setAttribute("class", "bh-vilag"); r.setAttribute("preserveAspectRatio", "xMidYMid meet"); r.setAttribute("aria-hidden", "true");
    jt.insertBefore(r, $("szinpad").nextSibling);
    var f = el("div", "bh-felirat"); f.id = "bh-felirat"; f.hidden = true; jt.appendChild(f);
    window.addEventListener("resize", function () { if (JL && JL.bhReteg && taModE()) { JL.bhReteg._kulcs = ""; bhVilagRajz(JL); if (JL.bhHelyre && JL.bhUjra) JL.bhUjra(); } });
  }
  return r;
}
/* a szoba kirajzolása a rétegre (csak ha változott valami: a matek koppintásai közben nem villan) */
function bhVilagRajz(L) {
  var r = bhReteg(); L.bhReteg = r;
  L.bhKesk = r.clientWidth > 0 && r.clientWidth < r.clientHeight;
  var D = bhD(L), kulcs = [L.bhHaz, L.bhKesk, D.lakott(), J.allomasIdx, D.kulcs(L), !!L.bhUj, !!L.bhVege, !!L.bhBabak, !!L.bhNyit, !!L.bhHelyre].join("|");
  if (r._kulcs !== kulcs) {
    r._kulcs = kulcs;
    var E = D.elr(L);
    r.setAttribute("viewBox", "0 0 " + E.w + " " + E.h);
    /* a közös ta-… azonosítók itt saját nevet kapnak (a matek-kép is használja őket, ne akadjanak össze) */
    r.innerHTML = '<g class="bh-vilag-g">' + D.szoba(L).replace(/id="ta-/g, 'id="bhv-ta-').replace(/#ta-/g, "#bhv-ta-") + '</g>';
  }
  bhAllit(L, L.bhE || 0);
}
/* a buborék (a matek kerete) és a válaszsáv: op = 0 → nincs (a szobában), null → a szokásos */
function bhBub(op) {
  [$("bagoly-buborek"), $("valaszter")].forEach(function (x) { if (!x) return; x.style.opacity = op == null ? "" : String(op); x.style.pointerEvents = op === 0 || (op != null && op < 1) ? "none" : ""; });
}
function bhFelirat(sz) { var f = $("bh-felirat"); if (!f) return; f.textContent = sz || ""; f.hidden = !sz; }
/* kilépés a pályáról (events.js, engine-logic.js palyaVegeElore): a jelenet várakozó lépései (Enter, időzítők) a térképen már ne fussanak */
function bhElhagy() { if (taModE()) { JL = null; bhFelirat(""); } }
/* elhagyva a házat (más pálya): minden vissza a szokásosra (tetoablak.js taMod hívja) */
function bhVilagTorol() { var r = $("bh-vilag"); if (r) { r.innerHTML = ""; r._kulcs = ""; r.classList.remove("bh-varkopp"); } bhBub(null); bhFelirat(""); }
/* a ráközelítés mértani adatai: a réteg „meet” illesztése (o, sc), a babház-ablakok közepe (c) és a matek-kép közepe (T), px-ben */
function bhGeo(L) {
  var D = bhD(L), r = L.bhReteg, E = D.elr(L), w = r.clientWidth, h = r.clientHeight, sc = Math.min(w / E.w, h / E.h) || 1;
  var o = [(w - E.w * sc) / 2, (h - E.h * sc) / 2], K = D.keret(L), c = [o[0] + (K[0] + K[2] / 2) * sc, o[1] + (K[1] + K[3] / 2) * sc];
  var k = document.querySelector("#jl-panel .jl-kep"), kr = k && k.getBoundingClientRect(), b = r.getBoundingClientRect();
  if (!kr || !kr.width) return { o: o, sc: sc, s: 1, c: c, T: c };
  return { o: o, sc: sc, s: Math.max(kr.width / (K[2] * sc), kr.height / (K[3] * sc)), c: c, T: [kr.left - b.left + kr.width / 2, kr.top - b.top + kr.height / 2] };
}
/* e: 0 = a szoba egészben, 1 = ráközelítve (a babház ablakai a matek-kép mögött) */
function bhAllit(L, e, G) {
  var g = L.bhReteg && L.bhReteg.querySelector(".bh-vilag-g"); if (!g) return;
  if (!e) { g.removeAttribute("transform"); return; }
  G = G || bhGeo(L);
  var S = Math.exp(Math.log(G.s) * e), px = G.c[0] + (G.T[0] - G.c[0]) * e, py = G.c[1] + (G.T[1] - G.c[1]) * e;
  var ux = (px - S * G.c[0] + (S - 1) * G.o[0]) / G.sc, uy = (py - S * G.c[1] + (S - 1) * G.o[1]) / G.sc;
  g.setAttribute("transform", "translate(" + pcF(ux) + " " + pcF(uy) + ") scale(" + S.toFixed(4) + ")");
}
/* ráközelít (be) / kihúzódik; közben a buborék előtűnik / eltűnik. Gyors / nyugi módban azonnal. */
function bhMozgat(L, be, ms, kesz) {
  var G = bhGeo(L), volt = false, vege = function () { if (volt) return; volt = true; L.bhE = be ? 1 : 0; bhAllit(L, L.bhE, G); bhBub(be ? null : 0); if (kesz) kesz(); };
  if (window.__UC_GYORS || lkCsokkent() || nyugiMod()) { vege(); return; }
  var t0 = performance.now();
  setTimeout(function () { if (JL === L) vege(); }, ms + 600);   /* biztosíték (háttérben lévő lapon nem fut az animáció) */
  requestAnimationFrame(function lep(most) {
    if (JL !== L || volt) return;
    var t = Math.min(1, (most - t0) / ms), u = be ? t : 1 - t, e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
    L.bhE = e; bhAllit(L, e, G); bhBub(Math.max(0, Math.min(1, (e - .6) / .4)));
    if (t < 1) requestAnimationFrame(lep); else vege();
  });
}

/* ═════════════════ A MENET ═════════════════ */
/* a matek-buborékba csak a matek kerül; a szoba a saját rétegére */
function bhRajz(L, matek, haz) {
  if (haz) L.bhHaz = haz;
  bhVilagRajz(L);
  if ((L.bhNezet || "matek") === "szoba") bhBub(0);
  return matek;
}
/* koppintásra (a szobában bárhol) vagy Enterre, vagy ms múlva tovább */
/* ⏸️ varKopp-os háznál (🏰 Zászlóterem; a producer, 2026-12-19: „nem koppintok és odamegy magától”) a sz feliratú helyeken nincs időzítő: a kép
   a koppintásig marad, hogy a gyerek nyugodtan megnézhesse a termet. A felirat mondja meg, mit tegyen (hang nélkül is). */
function bhVarKopp(L, sz, k) {
  var kesz = false, r = L.bhReteg, D = bhD(L);
  if (D.nezelod) D.nezelod(L, sz);
  var f = function () { if (kesz) return; kesz = true; r.removeEventListener("click", f); document.removeEventListener("keydown", bill); if (JL !== L) return; r.classList.remove("bh-varkopp"); bhFelirat(""); if (D.haza) D.haza(L); k(); };
  var bill = function (e) { if (JL !== L) { f(); return; } if (e.key === "Enter" && !e.repeat) { e.preventDefault(); f(); } };
  bhFelirat(sz); mondd(sz); r.classList.add("bh-varkopp");
  setTimeout(function () { if (!kesz) { r.addEventListener("click", f); document.addEventListener("keydown", bill); } }, 400);   /* a lerakó koppintás (dupla koppintás) még ne vigye tovább */
}
function bhVar(L, ms, k, sz) {
  if (sz && ms && bhD(L).varKopp && !window.__UC_GYORS) { bhVarKopp(L, sz, k); return; }
  var kesz = false, r = L.bhReteg, t = null;
  var f = function () { if (kesz) return; kesz = true; if (r) r.removeEventListener("click", f); document.removeEventListener("keydown", bill); clearTimeout(t); if (JL === L) k(); };
  var bill = function (e) { if (JL !== L) { f(); return; } if (e.key === "Enter" && !e.repeat) { e.preventDefault(); f(); } };
  t = setTimeout(f, taVar_ms(ms));
  setTimeout(function () { if (!kesz) { if (r) r.addEventListener("click", f); document.addEventListener("keydown", bill); } }, 0);
}
/* a feladat eleje: ha nem vagyunk bent a babházban (a pálya eleje, vagy egy állomás után), előbb a szoba, aztán ráközelít */
function bhBelep(L, haz, utana) {
  if (haz) L.bhHaz = haz;
  if (J.bhBent) { L.bhE = 1; return false; }
  var azonnal = !!J.bhAzonnal; J.bhAzonnal = false;
  L.lezart = true; L.bhNezet = "szoba"; L.bhE = 0; jlRajz(); bhBub(0);
  bhVar(L, azonnal ? 0 : 1200, function () {
    L.bhNezet = "anim";
    bhMozgat(L, true, 750, function () {
      if (JL !== L) return;
      L.bhNezet = "matek"; L.lezart = false; J.bhBent = true;
      if (utana) { utana(); return; }   /* a kép maga folytatja (pl. a létra magától kitölt) */
      jlRajz(); mondd(L.f.felolvas); jlFokusz();
    });
  }, J.folytat ? "Koppints, és folytassuk!" : "Koppints, és kezdjük!");   /* 🧩 félkész tárgyhoz jött vissza (tetoablak.js) */
  return true;
}
/* kihúzódik a szobába; ha épül valami: „Tedd a helyére!” (addig nézegetheti, ameddig akarja), utána utana() */
function bhKi(L, utana) {
  L.lezart = true; L.bhNezet = "anim"; L.bhUj = false;
  bhMozgat(L, false, 800, function () {
    if (JL !== L) return;
    L.bhNezet = "szoba";
    if (bhD(L).lakott() >= bhMax(L)) { jlRajz(); utana(); return; }   /* 16 után (még) nem épül semmi */
    bhHelyre(L, utana);
  });
}
/* 🧩 „Tedd a helyére!” — az új darab a babház mellett lebeg, a helye halványan lüktet. EGY koppintás (a darabra vagy a helyére) vagy Enter:
   a darab a helyére röppen, csilingel, lüktet. Nincs időkorlát: a gyerek addig nézi a babházat, ameddig akarja. */
function bhHelyre(L, kesz) {
  L.bhUj = true; L.bhHelyre = true; jlRajz();
  var r = L.bhReteg, hely = r.querySelector(".bh-hely"), leb = r.querySelector(".bh-lebego"), bel = r.querySelector(".bh-lebego-in");
  if (!hely || !leb || !bel) { L.bhHelyre = false; jlRajz(); kesz(); return; }
  var D = bhD(L), M = D.lakott() >= 8 && D.masodik ? D.masodik : D;   /* a második 8 darabjai máshova kerülnek (masodik8.js) */
  var B, P, bb, cx, cy, a, b;
  var mertan = function () {
    B = M.hova(L); P = M.lebeg[L.bhKesk ? "keskeny" : "teljes"]; bb = hely.getBBox(); cx = bb.x + bb.width / 2; cy = bb.y + bb.height / 2;
    a = [P[0], P[1], Math.min(B[2] * M.lebegX, P[2] / Math.max(bb.width, bb.height, 1))]; b = [B[0] + B[2] * cx, B[1] + B[2] * cy, B[2]];
  };
  mertan();
  var tesz = function (p) { leb.setAttribute("transform", "translate(" + pcF(p[0]) + " " + pcF(p[1]) + ")"); bel.setAttribute("transform", "scale(" + p[2].toFixed(4) + ") translate(" + pcF(-cx) + " " + pcF(-cy) + ")"); };
  tesz(a);
  /* átméretezéskor (telefon elforgatása) a réteg újrarajzolódik: az új elemeket kell mozgatni és figyelni (12-15) */
  L.bhUjra = function () { hely = r.querySelector(".bh-hely"); leb = r.querySelector(".bh-lebego"); bel = r.querySelector(".bh-lebego-in"); if (hely && leb && bel) { mertan(); tesz(a); } };
  bhFelirat("Tedd a helyére!"); mondd("Tedd a helyére!");
  var volt = false;
  var lerak = function () {
    if (volt || JL !== L) return; volt = true; if (D.haza) D.haza(L);
    r.removeEventListener("click", kopp); document.removeEventListener("keydown", bill);
    bhFelirat("");
    var lent = false, veg = function () { if (lent || JL !== L) return; lent = true; L.bhHelyre = false; jlRajz(); hangCsilla(); kesz(); };
    setTimeout(veg, 1500);   /* biztosíték: ha az animáció nem fut le (háttérben lévő lap), akkor is a helyére kerül */
    var fenyk = leb.querySelector("circle"); if (fenyk) fenyk.setAttribute("opacity", "0");
    if (window.__UC_GYORS || lkCsokkent() || nyugiMod()) { veg(); return; }
    var t0 = performance.now(), ms = 700;
    requestAnimationFrame(function lep(most) {
      if (lent) return;
      if (!leb.isConnected) { veg(); return; }
      var t = Math.min(1, (most - t0) / ms), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      tesz([a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e - Math.sin(e * Math.PI) * 40, a[2] + (b[2] - a[2]) * e]);
      if (t < 1) requestAnimationFrame(lep); else veg();
    });
  };
  /* a koppintás a darabon vagy a helyén (egy kis ráhagyással: a vékony darabok, pl. a kerítés is könnyen eltalálható) */
  var benne = function (el, e, rh) { var q = el.getBoundingClientRect(); return e.clientX > q.left - rh && e.clientX < q.right + rh && e.clientY > q.top - rh && e.clientY < q.bottom + rh; };
  var kopp = function (e) { if (benne(bel, e, 34) || benne(hely, e, 24)) lerak(); };
  var bill = function (e) { if (JL !== L) { document.removeEventListener("keydown", bill); r.removeEventListener("click", kopp); return; } if (e.key === "Enter" && !e.repeat) { e.preventDefault(); lerak(); } };
  if (window.__UC_GYORS) { setTimeout(lerak, 0); return; }
  setTimeout(function () { if (!volt) { r.addEventListener("click", kopp); document.addEventListener("keydown", bill); } }, 300);
}
/* egy állomás vége (nem az utolsó): kihúzódik, a gyerek a helyére teszi az új darabot → ~1,2 mp vagy koppintás → a következő állomás (ott vissza) */
var BH_TOVABB = "Koppints, ha mehetünk!";
function bhAllomas(L, tov) {
  bhKi(L, function () {
    bhVar(L, 1200, function () { J.bhBent = false; J.bhAzonnal = true; tov(); }, BH_TOVABB);
  });
}
/* 🏠 a pálya vége: kihúzódik, az 5. darabot a helyére teszi → „Kész a …!” → (8.: a babák beköltöznek, „Kinyílt a Csillagpadlás!”) → lefekvés */
function bhVege(L, tov) {
  var D = bhD(L), lak = D.lakott();
  bhKi(L, function () {
    if (lak >= bhMax(L)) { setTimeout(function () { if (JL === L) bhVar(L, 1, function () { bhLefekszik(L, tov); }, BH_TOVABB); }, taVar_ms(600)); return; }
    setTimeout(function () {
      if (JL !== L) return;
      L.bhVege = true; if (lak === 7 && D.vege8) D.vege8(L); if (D.keszHang) D.keszHang(L); jlRajz();   /* keszHang: a hely saját hangja, ha elkészült egy tárgy (Kincstár) */
      var sz = "Kész " + D.nev[lak] + "!"; bhFelirat(sz); mondd(sz);
      if (lak >= 8 && D.masodik && D.masodik.kesz) D.masodik.kesz(L, lak - 8);   /* 🚂 a vonat utat tesz · 🎈 a léghajó kört repül */
      setTimeout(function () {
        if (JL !== L) return;
        if (lak === 7) { L.bhNyit = true; jlRajz(); hangCsilla(); bhFelirat(D.nyit); mondd(D.nyit); setTimeout(function () { if (JL !== L) return; if (D.varKopp) bhVar(L, 1, function () { bhLefekszik(L, tov); }, D.nyit + " " + BH_TOVABB); else bhLefekszik(L, tov); }, taVar_ms(1800)); return; }
        if (D.varKopp) bhVar(L, 1, function () { bhLefekszik(L, tov); }, BH_TOVABB); else bhLefekszik(L, tov);
      }, taVar_ms(1700));
    }, taVar_ms(700));
  });
}
/* a varázsalak a holdágyhoz sétál, lefekszik a tetőablak alá, és nézi (UNI_POZ.felnez), aztán elalszik; utána a jutalomkép */
function bhLefekszik(L, tov) {
  var D = bhD(L), E = D.elr(L), u = L.bhReteg && L.bhReteg.querySelector(".bh-uni");
  bhFelirat("");
  taRepit(u, E.uni, E.fekszik, 1500, 14, function () {
    if (JL !== L || !u) return;
    var ir = u.querySelector(".bh-uni-irany"); if (ir && D.fejFlip) ir.setAttribute("transform", "scale(-1 1)");   /* fejjel a párna felé */
    setTimeout(function () { if (u.isConnected) u.classList.add("felnez-all"); }, taVar_ms(300));
    setTimeout(function () { if (u.isConnected) u.classList.add("uni-alszik"); }, taVar_ms(1600));
    setTimeout(function () { if (JL === L) tov(); }, taVar_ms(3000));
  });
}
