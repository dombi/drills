/* ============ 6h5c) 🚂 KISVASÚT (Csillagpadlás) + 🎈 FELHŐ-LÉGHAJÓ (Felhőpadlás) — a Kanyargó utca két házának második 8 része (12-13) ============
   Rajzterv: Matekos\allomasok-kanyargo-utca-kisvasut-leghajo-rajzterv.html (✅ mind a 6 pont A, 12-13). A rajzok (KV / LH, 8 rész × 5 darab)
   onnan valók. A váz ugyanaz (babhaz.js, BH_HAZ): a 9–16. végigjátszásban állomás után kihúzódik, „Tedd a helyére!”, a végén „Kész a …!” →
   lefekvés. A leírók `masodik` mezője mondja meg, hova kerülnek a darabok (hova), hol lebeg az új darab (lebeg), és mi történik egy rész
   elkészültekor (kesz: a vonat utat tesz / a léghajó kört repül). 16 után nem épül semmi (harmadik ajtó: később döntjük el).
   🚂 Útvonal: a babház előtt a munkapadon → fogaskerekűn föl a polcra → polc-állomás → tetősín → vízszintes gerenda a csillag-alagúttal →
   csillagmegálló a tetőablak mellett. Utasok: a 3 baba (a beszállás után eltűnnek a babház ablakaiból). 📱 Telefonon saját útvonal (a babház
   ott keskenyebb és lejjebb áll): a fogaskerekű a bal falnál, a tetősín a polc fölött átlósan, a vonat a babház jobb széle előtt áll.
   🎈 A léghajó a felhőkastély jobb tornyához kötve; telefonon kisebb, és a Felhőpadlás kerek ablaka a bal falra kerül (ott a hely). */

var KVC = { sin: "#dfe6f5", sin2: "#9aa6d6", talp: "#8a6a4a", kont: "#26305e", piros: "#e98fa3", rozsa: "#f5c3dc", kek: "#9fd4f5", lila: "#c9a8f5",
            sarga: "#ffe08a", feny: "#fff3c4", sotet: "#4a5a8e", kerek: "#c96a82", krem: "#fffaf2", fa: "#c9a57a", ezust: "#e8ecff", lilaB: "#c9b8f0", rozsaB: "#f0c8f0" };
var KV_NEV = ["a sín", "a mozdony", "a két kocsi", "a fogaskerekű", "az állomás", "a tetősín", "az alagút", "a kisvasút"];
var LH_NEV = ["a kikötő", "a váz", "a ballon", "a gondola", "a kötélzet", "a kormány", "a szélkerék", "a felhő-léghajó"];
var M8_CSS = '<style>.kv-fuj{animation:kvFuj 2.4s infinite ease-out;transform-box:fill-box}@keyframes kvFuj{0%{transform:translateY(0);opacity:0}25%{opacity:1}100%{transform:translateY(-16px);opacity:0}}' +
  '.kv-vonat:not(.kv-megall) .kv-fuj{display:none}.lh-ring{animation:lhRing 4s infinite ease-in-out}@keyframes lhRing{50%{transform:translateY(-4px)}}' +
  '@media (prefers-reduced-motion:reduce){.kv-fuj,.lh-ring{animation:none}}</style>' +
  '<defs><clipPath id="lh-ballon"><ellipse cx="580" cy="112" rx="72" ry="30"/></clipPath></defs>';

/* ── rajz-segédek (a rajzterv saját rajza) ── */
function kvCsil(x, y, r, cl) { var p = ''; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; p += (i ? 'L' : 'M') + pcF(x + rr * Math.cos(a)) + ' ' + pcF(y + rr * Math.sin(a)); }
  return '<path d="' + p + 'Z" fill="#ffe08a" stroke="#c9953a" stroke-width=".8"' + (cl ? ' class="' + cl + '"' : '') + '/>'; }
function kvLmp(x, y) { var K = KVC; x = pcF(x); y = +y;
  return '<line x1="' + x + '" y1="' + pcF(y - 6) + '" x2="' + x + '" y2="' + pcF(y - 1) + '" stroke="' + K.kont + '"/><circle cx="' + x + '" cy="' + pcF(y + 3) + '" r="8" fill="url(#bh-feny)" class="ta-ragyog"/>' +
    '<rect x="' + pcF(x - 3) + '" y="' + pcF(y - 1) + '" width="6" height="8" rx="2.5" fill="' + K.feny + '" stroke="' + K.kont + '" stroke-width=".9"/>'; }
function kvTalpak(x1, y1, x2, y2) { var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), n = Math.floor(L / 9), ux = dx / L, uy = dy / L, nx = -uy, ny = ux, s = '';
  if (nx < 0 || (nx === 0 && ny < 0)) { nx = -nx; ny = -ny; }
  for (var i = 0; i <= n; i++) { var px = x1 + ux * i * 9, py = y1 + uy * i * 9; s += '<line x1="' + pcF(px - nx) + '" y1="' + pcF(py - ny) + '" x2="' + pcF(px + nx * 5) + '" y2="' + pcF(py + ny * 5) + '" stroke="' + KVC.talp + '" stroke-width="3"/>'; }
  return s; }
function kvSin(d) { return '<path d="' + d + '" fill="none" stroke="' + KVC.sin2 + '" stroke-width="3.6" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + KVC.sin + '" stroke-width="2" stroke-linecap="round"/>'; }
function kvJelzo(x, y) { var K = KVC; x = pcF(x); y = +y;
  return '<line x1="' + x + '" y1="' + pcF(y) + '" x2="' + x + '" y2="' + pcF(y - 16) + '" stroke="' + K.kont + '" stroke-width="2"/><rect x="' + pcF(x - 4) + '" y="' + pcF(y - 26) + '" width="8" height="13" rx="3" fill="' + K.sotet + '" stroke="' + K.kont + '"/>' +
    '<circle cx="' + x + '" cy="' + pcF(y - 22) + '" r="2" fill="#ff8a8a"/><circle cx="' + x + '" cy="' + pcF(y - 17) + '" r="2" fill="#8affb0" class="ta-ragyog"/>'; }
function kvFej(x, y, haj) { return '<circle cx="' + x + '" cy="' + y + '" r="3.2" fill="#f6dcc8" stroke="' + KVC.kont + '" stroke-width=".7"/><path d="M' + (x - 3.3) + ' ' + (y - .5) + 'Q' + x + ' ' + (y - 6) + ' ' + (x + 3.3) + ' ' + (y - .5) + 'Z" fill="' + haj + '"/>'; }
function kvTr(x, y, s) { return x || y ? '<g transform="translate(' + pcF(x) + ' ' + pcF(y) + ')">' + s + '</g>' : s; }

/* ═════════════════ 🚂 A KISVASÚT ═════════════════
   A pálya két elrendezése (a babház-szoba BH_ELR-jéhez): pad — a munkapad sínje (y) · x0, x1 — a sín két vége · fx — a fogaskerekű ·
   ir — a polc felé: −1 balra (laptop), +1 jobbra (telefon) · polc — a polc sínje (y) · polcV — a polc sínjének vége az út felől ·
   tK — a tetősín kanyarja · tA, tB — a tetősín két vége · tV — kanyar a gerendára (telefon) · jel — a tetősín jelzőjének eltolása ·
   ger — a gerenda sínje (y) · gx0, gx1 — a gerenda sínje · ac — az alagút közepe · mx — a csillagmegálló peronja (bal széle) ·
   lampa — a munkapad lámpaoszlopa (x) · dx — a vonat eltolása (telefonon a babház jobb széle elé: a matek-ablakok szabadok) ·
   ut — a vonat útja részenként (a 4. résztől: fogaskerekű, polc, tetősín, gerenda) */
var KV_G = {
  teljes: { pad: 374, x0: 182, x1: 618, fx: 177, ir: -1, polc: 192, tK: 'M28 192Q6 191 10 172', tA: [10, 172], tB: [176, 55.8], tV: '', jel: 2,
            ger: 53, gx0: 176, ac: 400, gx1: 624, mx: 566, lampa: 330, dx: 0,
            ut: ['H200Q177 374 177 356V216Q177 194 156 194', 'H28', 'Q6 191 10 172L176 54', 'H554'] },
  keskeny: { pad: 658, x0: 30, x1: 390, fx: 12, ir: 1, polc: 326, tK: 'M150 326Q182 328 166 302', tA: [166, 302], tB: [18, 104], tV: 'M18 104Q6 80 34 79', jel: 14,
             ger: 79, gx0: 34, ac: 76, gx1: 320, mx: 262, lampa: 100, dx: 76,
             ut: ['H35Q12 658 12 640V350Q12 328 33 328', 'H150', 'Q182 328 166 302L18 104Q6 80 34 79', 'H250'] } };
function kvG(L) { return KV_G[L && L.bhKesk ? "keskeny" : "teljes"]; }
/* „Tedd a helyére!”: hol lebeg az új darab (szabad hely a babház mellett, az út fölött) */
var KV_LEBEG = { teljes: [244, 160, 100], keskeny: [285, 262, 96] };

/* a 8 rész, mindegyik 5 darab, a szoba koordinátáiban (minden darab a saját helyén: a „Tedd a helyére!” ebből számol) */
function kvReszek(G) {
  var K = KVC, P = G.pad, ty = P - 374, f = G.fx, po = G.polc, dx = G.dx, ay = G.ger - 53, i;
  var A = G.tA, B = G.tB, tl = Math.hypot(B[0] - A[0], B[1] - A[1]), u = [(B[0] - A[0]) / tl, (B[1] - A[1]) / tl], nv = [-u[1], u[0]];
  if (nv[1] < 0) nv = [-nv[0], -nv[1]];   /* a sín alatti oldal */
  var tp = function (t) { return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]; };
  var fog = ''; for (var y = po + 26; y < P - 14; y += 8) fog += '<path d="M' + (f - 4) + ' ' + y + 'H' + (f + 3) + '" stroke="' + K.talp + '" stroke-width="2.6"/>';
  var mozd = [
    '<path d="M193 369H222" stroke="' + K.kont + '" stroke-width="1.6"/><circle cx="193" cy="369" r="5" fill="' + K.kerek + '" stroke="' + K.kont + '" stroke-width="1.3"/><circle cx="207" cy="369" r="5" fill="' + K.kerek + '" stroke="' + K.kont + '" stroke-width="1.3"/><circle cx="222" cy="370" r="4" fill="' + K.kerek + '" stroke="' + K.kont + '" stroke-width="1.3"/><circle cx="193" cy="369" r="1.3" fill="' + K.kont + '"/><circle cx="207" cy="369" r="1.3" fill="' + K.kont + '"/>',
    '<rect x="186" y="350" width="26" height="14" rx="7" fill="' + K.piros + '" stroke="' + K.kont + '" stroke-width="1.5"/><path d="M196 351V363M204 351V363" stroke="' + K.sarga + '" stroke-width="1.6"/>',
    '<rect x="210" y="340" width="19" height="24" rx="3" fill="' + K.rozsa + '" stroke="' + K.kont + '" stroke-width="1.5"/><rect x="214" y="344" width="11" height="8" rx="2" fill="' + K.feny + '" stroke="' + K.kont + '" stroke-width=".8"/><rect x="207" y="336" width="25" height="5" rx="2" fill="' + K.sotet + '" stroke="' + K.kont + '"/>',
    '<path d="M190 350V339H198V350Z" fill="' + K.sotet + '" stroke="' + K.kont + '"/><rect x="187" y="334" width="14" height="5" rx="2" fill="' + K.sotet + '" stroke="' + K.kont + '"/>',
    '<circle cx="184" cy="357" r="12" fill="url(#bh-feny)" class="ta-ragyog"/>' + kvCsil(184, 357, 5) ];
  var kocsi = [
    '<rect x="232" y="362" width="34" height="3" rx="1" fill="' + K.sotet + '"/><rect x="270" y="362" width="34" height="3" rx="1" fill="' + K.sotet + '"/><path d="M228 363H232M266 363H270" stroke="' + K.kont + '" stroke-width="1.5"/>' +
      [239, 259, 277, 297].map(function (x) { return '<circle cx="' + x + '" cy="369" r="4.5" fill="#6a7ab0" stroke="' + K.kont + '" stroke-width="1.2"/>'; }).join(''),
    '<rect x="232" y="344" width="34" height="18" rx="4" fill="' + K.kek + '" stroke="' + K.kont + '" stroke-width="1.4"/><rect x="236" y="348" width="11" height="8" rx="2" fill="' + K.feny + '"/><rect x="251" y="348" width="11" height="8" rx="2" fill="' + K.feny + '"/>',
    '<rect x="270" y="344" width="34" height="18" rx="4" fill="' + K.lila + '" stroke="' + K.kont + '" stroke-width="1.4"/><rect x="274" y="348" width="11" height="8" rx="2" fill="' + K.feny + '"/><rect x="289" y="348" width="11" height="8" rx="2" fill="' + K.feny + '"/>',
    '<path d="M229 345Q249 335 269 345Z" fill="' + K.krem + '" stroke="' + K.kont + '" stroke-width="1.2"/><path d="M267 345Q287 335 307 345Z" fill="' + K.krem + '" stroke="' + K.kont + '" stroke-width="1.2"/>',
    kvFej(241, 353, '#8a5a3a') + kvFej(257, 353, '#e8b84a') + kvFej(279, 353, '#4a3d63') ];
  var polcSt = [
    kvTalpak(22, 193, 160, 193) + kvSin('M22 192H160'),
    '<rect x="40" y="168" width="42" height="23" rx="2" fill="' + K.krem + '" stroke="' + K.kont + '" stroke-width="1.4"/><path d="M36 169L61 151L86 169Z" fill="' + K.piros + '" stroke="' + K.kont + '" stroke-width="1.4"/>' +
      '<path d="M55 191V180Q61 174 67 180V191Z" fill="' + K.sotet + '"/><rect x="44" y="174" width="8" height="7" rx="1.5" fill="' + K.feny + '" class="ta-ragyog"/><rect x="70" y="174" width="8" height="7" rx="1.5" fill="' + K.feny + '" class="ta-ragyog"/>',
    '<line x1="98" y1="191" x2="98" y2="172" stroke="' + K.kont + '" stroke-width="2"/><circle cx="98" cy="167" r="7" fill="' + K.krem + '" stroke="' + K.kont + '" stroke-width="1.4"/><path d="M98 167V162M98 167H102" stroke="' + K.kont + '" stroke-width="1.3"/>',
    '<rect x="106" y="183" width="15" height="3" rx="1" fill="' + K.talp + '"/><path d="M108 186V191M119 186V191M106 183V177H121V183" fill="none" stroke="' + K.talp + '" stroke-width="1.8"/>',
    '<line x1="61" y1="151" x2="61" y2="137" stroke="' + K.kont + '" stroke-width="1.5"/><path d="M61 137L73 141L61 145Z" fill="' + K.sarga + '" stroke="' + K.kont + '" stroke-width=".8"/>' ];
  var alag = [
    '<path d="M364 54V40Q364 20 400 20Q436 20 436 40V54Z" fill="#1c2a5e" stroke="' + K.kont + '" stroke-width="1.6"/><path d="M378 54V44Q378 31 400 31Q422 31 422 44V54Z" fill="#0b1433"/>',
    '<g class="ta-ragyog">' + kvCsil(370, 36, 3.5) + kvCsil(386, 24, 3) + kvCsil(400, 21, 4) + kvCsil(414, 24, 3) + kvCsil(430, 36, 3.5) + '</g>',
    kvLmp(354, 40) + kvLmp(446, 40) ];
  var megallo = [
    '<rect x="566" y="44" width="50" height="9" rx="2" fill="' + K.krem + '" stroke="' + K.kont + '" stroke-width="1.3"/><path d="M570 53V44M612 53V44" stroke="' + K.talp + '" stroke-width="1.5"/>',
    '<path d="M570 44V30Q570 16 591 16Q612 16 612 30V44" fill="none" stroke="' + K.sarga + '" stroke-width="2.5"/>' + [[570, 32], [576, 20], [591, 14], [606, 20], [612, 32]].map(function (p) { return kvCsil(p[0], p[1], 3.5, 'ta-ragyog'); }).join(''),
    '<rect x="620" y="41" width="6" height="12" rx="1.5" fill="' + K.piros + '" stroke="' + K.kont + '"/><rect x="616" y="43" width="12" height="4" rx="1.5" fill="' + K.sarga + '" stroke="' + K.kont + '" stroke-width=".8"/>',
    '<line x1="560" y1="53" x2="560" y2="30" stroke="' + K.kont + '" stroke-width="2"/>' + kvLmp(560, 32),
    '<g class="ta-ragyog">' + kvCsil(640, 30, 3) + kvCsil(652, 18, 2.5) + kvCsil(630, 12, 2) + '</g>' ];
  return [
    /* 1 sín a munkapadon: talpfák · sínszál · váltókar · ütközőbak · lámpaoszlop */
    [ kvTalpak(G.x0, P + 1, G.x1, P + 1), kvSin('M' + G.x0 + ' ' + P + 'H' + G.x1),
      '<path d="M' + (G.x0 + 16) + ' ' + P + 'l-6 -12" stroke="' + K.kont + '" stroke-width="2"/><circle cx="' + (G.x0 + 9) + '" cy="' + (P - 13) + '" r="3" fill="#ff8a8a" stroke="' + K.kont + '"/>',
      kvTr(G.x1 - 618, ty, '<rect x="613" y="362" width="6" height="12" rx="1.5" fill="' + K.piros + '" stroke="' + K.kont + '"/><rect x="609" y="364" width="12" height="4" rx="1.5" fill="' + K.sarga + '" stroke="' + K.kont + '" stroke-width=".8"/>'),
      kvTr(G.lampa - 330, ty, '<line x1="330" y1="374" x2="330" y2="348" stroke="' + K.kont + '" stroke-width="2"/><path d="M330 348q8 0 8 6" fill="none" stroke="' + K.kont + '" stroke-width="1.5"/>' + kvLmp(338, 358)) ],
    /* 2 mozdony (balra néz): kerekek · kazán · fülke · kémény · csillag-lámpa */
    mozd.map(function (s) { return kvTr(dx, ty, s); }),
    /* 3 kocsik + utasok: alváz és kerekek · kék kocsi · lila kocsi · tetők · a 3 baba beül */
    kocsi.map(function (s) { return kvTr(dx, ty, s); }),
    /* 4 fogaskerekű: két sínszál · fogasléc · alsó kanyar · felső kanyar · jelzőlámpa */
    [ kvSin('M' + (f - 5) + ' ' + (po + 22) + 'V' + (P - 14)) + kvSin('M' + (f + 4) + ' ' + (po + 22) + 'V' + (P - 14)), fog,
      kvSin('M' + (f - G.ir * 23) + ' ' + P + 'Q' + f + ' ' + P + ' ' + f + ' ' + (P - 18)),
      kvSin('M' + f + ' ' + (po + 24) + 'Q' + f + ' ' + (po + 2) + ' ' + (f + G.ir * 21) + ' ' + (po + 2)),
      kvJelzo(f + 17, po + 108) ],
    /* 5 polc-állomás: sín a polcon · állomásház · óra · pad · zászló */
    polcSt.map(function (s) { return kvTr(0, po - 192, s); }),
    /* 6 tetősín: kanyar föl · sín · tartók · jelzőlámpa · lámpácskák */
    [ kvSin(G.tK),
      kvTalpak(A[0], A[1], B[0], B[1]) + kvSin('M' + A[0] + ' ' + A[1] + 'L' + pcF(B[0]) + ' ' + pcF(B[1])) + (G.tV ? kvSin(G.tV) : ''),
      [.18, .42, .66, .9].map(function (t) { var p = tp(t); return '<path d="M' + pcF(p[0]) + ' ' + pcF(p[1]) + 'l' + pcF(-nv[0] * 8.6) + ' ' + pcF(-nv[1] * 8.6) + '" stroke="' + K.talp + '" stroke-width="2.5"/>'; }).join(''),
      (function () { var p = tp(.52); return kvJelzo(p[0] + nv[0] * G.jel, p[1] + nv[1] * G.jel); })(),
      [.25, .7, .86].map(function (t) { var p = tp(t); return kvLmp(p[0] + nv[0] * 10, p[1] + nv[1] * 10); }).join('') ],
    /* 7 a gerenda sínje + csillag-alagút: sín (bal fele) · sín (jobb fele) · alagút · csillagok · kapulámpák */
    [ kvTalpak(G.gx0, G.ger, G.ac, G.ger) + kvSin('M' + G.gx0 + ' ' + G.ger + 'H' + G.ac),
      kvTalpak(G.ac, G.ger, G.gx1, G.ger) + kvSin('M' + G.ac + ' ' + G.ger + 'H' + G.gx1) ]
      .concat(alag.map(function (s) { return kvTr(G.ac - 400, ay, s); })),
    /* 8 csillagmegálló a tetőablak mellett: peron · csillag-kapu · ütközőbak · lámpás · csillagfüst */
    megallo.map(function (s) { return kvTr(G.mx - 566, ay, s); }) ];
}
/* a vonat helye: p — a vonat közepe a sínen, sz — elforgatás (fok), tk — tükrözve (jobbra néz). A darabok a babház előtti
   helyükön vannak rajzolva (közép: 245 + dx, pad); a transzform innen viszi el. */
function kvVonatTr(G, p, sz, tk) {
  return "translate(" + pcF(p[0]) + " " + pcF(p[1]) + ") rotate(" + sz.toFixed(1) + ") scale(" + (tk ? -1 : 1) + " 1) translate(" + (-245 - G.dx) + " " + (-G.pad) + ")";
}
function kvMegalloTr(G) { return kvVonatTr(G, [G.mx - 65, G.ger], 0, true); }   /* a csillagmegállóban jobbra néz, a csillag-kapu előtt áll (nem takarja) */
/* a vonat útja a kész részek szerint (kesz: hány rész kész); megall: a végén a csillagmegálló */
function kvUt(G, kesz, megall) {
  var d = 'M' + (245 + G.dx) + ' ' + G.pad;
  for (var i = 0; i < 4 && kesz >= 4 + i; i++) d += (i === 3 && megall ? 'H' + (G.mx - 65) : G.ut[i]);
  return d;
}
/* a kisvasút: n kész rész + a soros részből d darab; uj — a legutóbbi darab lüktet; hely — a legutóbbi darab még nincs a helyén;
   megall — a kész vonat a csillagmegállóban */
function kvRajz(L, n, d, uj, hely, megall) {
  var G = kvG(L), R = kvReszek(G), s = '', vonat = '';
  for (var r = 0; r < 8; r++) {
    var db = r < n ? 5 : (r === n ? d : 0); if (!db) break;
    for (var k = 0; k < db; k++) {
      var t = R[r][k];
      if (hely && r === n && k === d - 1) t = '<g class="bh-hely" opacity=".25">' + t + '</g>';
      else if (uj && r === n && k === d - 1) t = '<g class="bh-uj">' + t + '</g>';
      if (r === 1 || r === 2) vonat += t; else s += t;
    }
  }
  var kesz = n + (d >= 5 && !hely ? 1 : 0);
  if (kesz >= 4) s += '<path class="kv-ut" d="' + kvUt(G, kesz, kesz >= 8) + '" fill="none" stroke="none"/>';
  if (vonat) s += '<g class="kv-vonat' + (megall ? ' kv-megall' : '') + '"' + (megall ? ' transform="' + kvMegalloTr(G) + '"' : '') + '>' + vonat +
    '<g class="kv-fuj">' + kvCsil(194 + G.dx, G.pad - 46, 4) + '</g></g>';
  return s;
}
/* 🚂 a vonat utat tesz a kész sínen: el a sín végéig és vissza (~3 mp), vagy (megall) végig a csillagmegállóig, és ott marad.
   Nem kell megvárni: a menet közben megy tovább (a varázsalak lefekszik). */
function kvUtazik(L, megall) {
  var r = L.bhReteg, g = r && r.querySelector(".kv-vonat"), ut = r && r.querySelector(".kv-ut"), G = kvG(L);
  if (!g || !ut || !ut.getTotalLength) return;
  var len = ut.getTotalLength(); if (!(len > 5)) return;
  var volt = false, vege = function () {
    if (volt) return; volt = true;
    if (megall) { L.kvMegall = true; g.setAttribute("transform", kvMegalloTr(G)); g.classList.add("kv-megall"); hangCsilla(); }
    else g.removeAttribute("transform");
  };
  if (window.__UC_GYORS || lkCsokkent() || nyugiMod()) { vege(); return; }
  var ms = megall ? 4200 : 3200, t0 = performance.now(), tk = false;
  var ease = function (t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
  setTimeout(function () { if (g.isConnected) vege(); }, ms + 800);   /* biztosíték (háttérben lévő lapon nem fut az animáció) */
  requestAnimationFrame(function lep(most) {
    if (volt || !g.isConnected || JL !== L) return;
    var t = Math.min(1, (most - t0) / ms), e = megall ? ease(t) : ease(t < .5 ? t * 2 : (1 - t) * 2), s = e * len;
    var p = ut.getPointAtLength(s), a = ut.getPointAtLength(Math.max(0, s - 3)), b = ut.getPointAtLength(Math.min(len, s + 3));
    var tx = b.x - a.x, ty = b.y - a.y, hl = Math.hypot(tx, ty);
    if (hl > .1 && Math.abs(tx) > hl * .3) tk = tx > 0;   /* jobbra menet: tükrözve (különben fejjel lefelé menne) */
    var sz = hl > .1 ? Math.atan2(ty, tx) * 180 / Math.PI : (tk ? 0 : 180);
    sz = tk ? sz : sz - 180; if (sz > 180) sz -= 360; if (sz < -180) sz += 360;
    g.setAttribute("transform", kvVonatTr(G, [p.x, p.y], sz, tk));
    if (t < 1) requestAnimationFrame(lep); else vege();
  });
}

/* ═════════════════ 🎈 A FELHŐ-LÉGHAJÓ ═════════════════ (a rajzterv koordinátáiban = a kis fa koordinátái; laptopon a fa [0, 0, 1]) */
var LH_KO = "#b7c3e6";
function lhReszek() {
  var K = KVC, KO = LH_KO;
  return [
    [ /* 1 kikötő: árboc a toronyból · merevítő · karika · kötél · lámpás */
      '<line x1="430" y1="48" x2="486" y2="48" stroke="' + K.sin + '" stroke-width="3" stroke-linecap="round"/><circle cx="486" cy="48" r="2.5" fill="' + K.sarga + '"/>',
      '<line x1="430" y1="62" x2="470" y2="49" stroke="' + K.sin + '" stroke-width="1.8"/>',
      '<circle cx="488" cy="53" r="4" fill="none" stroke="#c9953a" stroke-width="2"/>',
      '<path d="M488 57Q494 86 506 108" fill="none" stroke="' + KO + '" stroke-width="1.8"/><circle cx="507" cy="110" r="2.5" fill="none" stroke="#c9953a" stroke-width="1.5"/>',
      kvLmp(458, 54) ],
    [ /* 2 váz: gerinc · három borda · körvonal */
      '<line x1="508" y1="112" x2="652" y2="112" stroke="' + KO + '" stroke-width="1.6"/>',
      '<ellipse cx="544" cy="112" rx="4" ry="26" fill="none" stroke="' + KO + '" stroke-width="1.6"/>',
      '<ellipse cx="580" cy="112" rx="4" ry="30" fill="none" stroke="' + KO + '" stroke-width="1.6"/>',
      '<ellipse cx="616" cy="112" rx="4" ry="26" fill="none" stroke="' + KO + '" stroke-width="1.6"/>',
      '<ellipse cx="580" cy="112" rx="72" ry="30" fill="none" stroke="' + KO + '" stroke-width="1.4" stroke-dasharray="4 3"/>' ],
    [ /* 3 ballon: négy csík (ezüst, rózsaszín, ezüst, lila) · fény és szegély */
      '<rect x="507" y="80" width="38" height="64" fill="' + K.ezust + '" clip-path="url(#lh-ballon)"/>',
      '<rect x="544" y="80" width="37" height="64" fill="' + K.rozsaB + '" clip-path="url(#lh-ballon)"/>',
      '<rect x="580" y="80" width="37" height="64" fill="' + K.ezust + '" clip-path="url(#lh-ballon)"/>',
      '<rect x="616" y="80" width="38" height="64" fill="' + K.lilaB + '" clip-path="url(#lh-ballon)"/>',
      '<ellipse cx="580" cy="112" rx="72" ry="30" fill="none" stroke="' + K.kont + '" stroke-width="1.6"/><path d="M544 84Q536 112 544 140M580 82V142M616 84Q624 112 616 140" fill="none" stroke="' + K.kont + '" stroke-width=".8" opacity=".5"/>' +
        '<ellipse cx="556" cy="98" rx="26" ry="6" fill="#fff" opacity=".55"/>' ],
    [ /* 4 gondola: test · korlát · ablakok · orr-csillag · fenék-lámpa */
      '<path d="M546 160H614Q612 180 580 182Q548 180 546 160Z" fill="' + K.fa + '" stroke="' + K.kont + '" stroke-width="1.5"/><path d="M550 168H610" stroke="#a8844e" stroke-width="1.2"/>',
      '<path d="M546 160V154M563 160V154M580 160V154M597 160V154M614 160V154M545 154H615" fill="none" stroke="' + K.sin + '" stroke-width="1.6"/>',
      [562, 580, 598].map(function (x) { return '<circle cx="' + x + '" cy="171" r="3.3" fill="' + K.feny + '" stroke="' + K.kont + '" stroke-width=".8" class="ta-ragyog"/>'; }).join(''),
      kvCsil(542, 165, 5.5),
      kvLmp(580, 186) ],
    [ /* 5 kötélzet: négy kötél · kötéllétra */
      '<line x1="548" y1="139" x2="548" y2="154" stroke="' + KO + '" stroke-width="1.5"/>',
      '<line x1="566" y1="141" x2="564" y2="154" stroke="' + KO + '" stroke-width="1.5"/>',
      '<line x1="594" y1="141" x2="596" y2="154" stroke="' + KO + '" stroke-width="1.5"/>',
      '<line x1="612" y1="139" x2="612" y2="154" stroke="' + KO + '" stroke-width="1.5"/>',
      '<g class="eg-leng"><path d="M600 182V214M608 182V214" stroke="' + KO + '" stroke-width="1.4"/>' + [188, 195, 202, 209].map(function (y) { return '<path d="M600 ' + y + 'H608" stroke="' + K.fa + '" stroke-width="2"/>'; }).join('') + '</g>' ],
    [ /* 6 kormány: felső uszony · alsó uszony · oldaluszony · kormánylapát · csíkok */
      '<path d="M628 90L662 72L668 94Q650 92 634 96Z" fill="' + K.rozsaB + '" stroke="' + K.kont + '" stroke-width="1.3"/>',
      '<path d="M628 134L662 152L668 130Q650 132 634 128Z" fill="' + K.rozsaB + '" stroke="' + K.kont + '" stroke-width="1.3"/>',
      '<path d="M640 112L672 103V121Z" fill="' + K.lilaB + '" stroke="' + K.kont + '" stroke-width="1.3"/>',
      '<rect x="668" y="100" width="6" height="24" rx="2" fill="' + K.fa + '" stroke="' + K.kont + '"/>',
      '<path d="M642 85L662 76M642 139L662 148" stroke="#fff" stroke-width="2" stroke-linecap="round"/>' ],
    [ /* 7 szélkerék: tengely · négy lapát (a kész szélkerék forog) */
      '<line x1="674" y1="112" x2="690" y2="112" stroke="' + K.sin + '" stroke-width="2.5"/><circle cx="690" cy="112" r="3" fill="' + K.sarga + '" stroke="' + K.kont + '"/>',
      '<ellipse cx="690" cy="102" rx="3.5" ry="9" fill="' + K.ezust + '" stroke="' + K.kont + '" stroke-width="1"/>',
      '<ellipse cx="690" cy="102" rx="3.5" ry="9" fill="' + K.rozsaB + '" stroke="' + K.kont + '" stroke-width="1" transform="rotate(90 690 112)"/>',
      '<ellipse cx="690" cy="102" rx="3.5" ry="9" fill="' + K.ezust + '" stroke="' + K.kont + '" stroke-width="1" transform="rotate(180 690 112)"/>',
      '<ellipse cx="690" cy="102" rx="3.5" ry="9" fill="' + K.lilaB + '" stroke="' + K.kont + '" stroke-width="1" transform="rotate(270 690 112)"/>' ],
    [ /* 8 díszek: zászló-füzér · korlát-lámpák · csúcs-csillag · csillagcsóva · farokzászló */
      '<path d="M486 48Q536 56 580 82" fill="none" stroke="' + KO + '" stroke-width="1.2"/>' + [.2, .4, .6, .8].map(function (t, i) { var p = egQp([486, 48], [536, 56], [580, 82], t);
        return '<path d="M' + pcF(p[0] - 3) + ' ' + pcF(p[1]) + 'L' + pcF(p[0] + 1) + ' ' + pcF(p[1] + 8) + 'L' + pcF(p[0] + 4) + ' ' + pcF(p[1] + 1) + 'Z" fill="' + [K.piros, K.sarga, K.kek, K.lila][i] + '"/>'; }).join(''),
      [546, 614].map(function (x) { return '<circle cx="' + x + '" cy="153" r="6" fill="url(#bh-feny)" class="ta-ragyog"/><circle cx="' + x + '" cy="153" r="2" fill="' + K.feny + '"/>'; }).join(''),
      '<circle cx="580" cy="78" r="12" fill="url(#bh-feny)" class="ta-ragyog"/>' + kvCsil(580, 78, 6),
      '<g class="ta-ragyog">' + kvCsil(708, 104, 2.5) + kvCsil(716, 119, 2) + kvCsil(727, 108, 2.5) + '</g>',
      '<line x1="671" y1="100" x2="671" y2="86" stroke="' + K.kont + '" stroke-width="1.3"/><path d="M671 86L683 89L671 93Z" fill="' + K.sarga + '" stroke="' + K.kont + '" stroke-width=".7"/>' ] ];
}
/* a léghajó csoportja a szobában [x, y, nagyság]: laptopon a fa koordinátái; 📱 telefonon kisebb, a kastély tornyához kötve, a korona fölött */
function lhHova(L) { return L && L.bhKesk ? [41.6, 77.8, .48] : [0, 0, 1]; }
/* „Tedd a helyére!”: hol lebeg az új darab (a Felhőpadláson a függőágy balra került: a két gyökér-oszlop között van hely) */
var LH_LEBEG = { teljes: [222, 180, 100], keskeny: [340, 470, 80] };
/* a léghajó: n kész rész + a soros részből d darab. A kikötő áll; a többi a .lh-hajo csoportban (ez repül körbe a végén);
   a kész ballon ring (.lh-ring); a kész szélkerék forog. */
function lhRajz(L, n, d, uj, hely) {
  var R = lhReszek(), H = lhHova(L), all = '', hajo = '', kerek = '';
  for (var r = 0; r < 8; r++) {
    var db = r < n ? 5 : (r === n ? d : 0); if (!db) break;
    for (var k = 0; k < db; k++) {
      var t = R[r][k];
      if (hely && r === n && k === d - 1) t = '<g class="bh-hely" opacity=".25">' + t + '</g>';
      else if (uj && r === n && k === d - 1) t = '<g class="bh-uj">' + t + '</g>';
      if (r === 0) all += t; else if (r === 6 && n > 6 && k > 0) kerek += t; else hajo += t;
    }
  }
  if (kerek) hajo += '<g>' + kerek + '<animateTransform attributeName="transform" type="rotate" from="0 690 112" to="360 690 112" dur="3s" repeatCount="indefinite"/></g>';
  return '<g transform="translate(' + H[0] + ' ' + H[1] + ') scale(' + H[2] + ')">' + all + '<g class="lh-hajo"><g' + (n > 2 ? ' class="lh-ring"' : '') + '>' + hajo + '</g></g></g>';
}
/* 🎈 a kész léghajó eloldódik, egy kört repül a szoba fölött (a tetőablak alatt), és visszaköt a toronyhoz */
function lhRepul(L) {
  var r = L.bhReteg, g = r && r.querySelector(".lh-hajo");
  if (!g || window.__UC_GYORS || lkCsokkent() || nyugiMod()) return;
  var ms = 4600, t0 = performance.now(), volt = false;
  setTimeout(function () { volt = true; g.removeAttribute("transform"); }, ms + 800);   /* biztosíték: visszaköt a toronyhoz */
  requestAnimationFrame(function lep(most) {
    if (volt || !g.isConnected || JL !== L) return;
    var t = Math.min(1, (most - t0) / ms), fi = 2 * Math.PI * (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    var x = 200 * (Math.cos(fi) - 1), y = -24 * Math.sin(fi), vissza = fi > Math.PI;   /* balra ki (az orra elöl), aztán vissza jobbra (megfordul) */
    g.setAttribute("transform", "translate(" + pcF(x) + " " + pcF(y) + ")" + (vissza ? " translate(580 0) scale(-1 1) translate(-580 0)" : ""));
    if (t < 1) requestAnimationFrame(lep); else g.removeAttribute("transform");
  });
}

/* ═════════════════ a két ház leírójának második 8-a (babhaz.js BH_HAZ) ═════════════════ */
BH_HAZ.lampashaz.nev = BH_NEV.concat(KV_NEV);
BH_HAZ.lampashaz.kulcs = function (L) { return !!L.csFel + "|" + !!L.kvMegall; };
BH_HAZ.lampashaz.masodik = { hova: function () { return [0, 0, 1]; }, lebeg: KV_LEBEG, lebegX: 1.6,
  kesz: function (L, m) { if (m >= 3 && m <= 6) kvUtazik(L, false); else if (m === 7) kvUtazik(L, true); } };   /* új sínszakasz: a vonat utat tesz; a végén a csillagmegállóig megy */
BH_HAZ.egigfa.nev = EG_NEV.concat(LH_NEV);
BH_HAZ.egigfa.masodik = { hova: lhHova, lebeg: LH_LEBEG, lebegX: 1.6,
  kesz: function (L, m) { if (m === 7) lhRepul(L); } };
