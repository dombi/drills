/* ============ 6h3) 🪜 ÉGIG ÉRŐ LÉTRA (volt Rokon-létra; bent az üreges fa, 12-12) — a létra képe és játékmenete (Pálya-hely B kör, 2026-10-25) ============
   Terv: terv/palyahely-targykeret-terv.html 8. pont + terv/eletszeru-100-as-palyak-terv.html 4. pont · rajz: terv/palyahely-rajzterv.html 6. pont
   (✅ jóváhagyva; a létra menete a producer döntése, 2026-10-24). A feladatot a szamkor100.js gyártja (rokonLetraMenet, rokonSegit,
   rokonSajatEll), itt csak a kép és a kezelés van; a keretek (fok, tábla, ugrás) a közös keret.js-ből jönnek.
   MIT TANÍT? A 100-as körben nem kell elölről számolni: ha a 7 + 5 = 12 megvan, a 47 + 5 ugyanaz az ugrás, a tízes csak „utazik”,
   még az átlépés is öröklődik (67 + 5 = 72, nem 62). A létra a százas tábla egy oszlopa: egy fok = egy tízes.
   MIT CSINÁL A GYEREK A KÉPEN? A ház oldalán álló létra fokait tölti ki: ① az alap (7 + 5) · ② egy távoli rokon (47 + 5) ·
   ③ a létra magától kitölt néhány fokot, egyenként · ④ 3 hiányzó a távoli fölött, alulról felfelé (⬆️ csak felfelé — a producer,
   2026-10-25) · minden jó fok után az unikornis fellép oda · ⑤ végigvilágít,
   az unikornis felmászik. 5 válasz = 1 állomás (a gyerekek hamar elunják a 9 beírást). A válasz helye a tábla a létra mellett.
   Állomások (constants.js): Összeadás-létra (ugrás képével) · Más alappal (az ugrás csak hibánál) · Kivonás-létra (12 − 5 → 42 − 5)
   · Melyik segít? (3 fokból a rokon, aztán a nagy feladat) · Odú-küszöb (rövid létra · melyik segít · a csúcs: „Válassz te egy rokont!”:
   a gyerek egy üres fokra koppint — az lesz az ő rokona —, a fok kigyullad (39 + 6 = ?), és az eredményt írja a táblára; a producer
   döntése 2026-10-25: a beírós változat nem volt érthető, a gyerek az eredményt írta a fok eleje helyett).
   HIBÁNÁL a megoldást nem írjuk ki: 1. hiba → a fok mellett az ugrás alakja (a kerek tízes látszik, a cél „?”), és az alap fok
   felfénylik · 2. hibától → lépésenként: az első ugrás megérkezik, a második halad, a hang elmondja a lépéseket, a számot a gyerek mondja ki.
   🔒 Kiskapu: a fokok nem ismétlik a választ; a magától kitöltött fokért nem jár semmi; a választásért (melyik segít?) sem, csak a
   nagy feladat beírásáért; a „saját rokon” csak egész tízessel arrébb, a 100-on belül fogadható el.
   A kép a közös jelenet-motoron ül (jelenet.js: JELENETEK.letra — C kör 2. menet, 2026-10-25): a panelt, a táblát, a beírást, a
   billentyűzetet, a jót/rosszat a motor adja; itt csak a létra rajza, a menet és a két választás van. Napló: a tény-motor „r” formája. */

/* az ösvény sátrai (a pálya-kép a vásártér: vasar.js vasarJelenetSVG) — a létra-ház türkize */
VS_SZIN.rl1 = { teto: "#8fd6cf", csik: "#fff", sotet: "#3f8a85", cimer: "🪜" };
VS_SZIN.rl2 = { teto: "#a7d99a", csik: "#fff", sotet: "#5e9a52", cimer: "🪜" };
VS_SZIN.rl3 = { teto: "#c9a8e6", csik: "#fff", sotet: "#7a5ea8", cimer: "🪜" };
VS_SZIN.rl4 = { teto: "#fce49a", csik: "#fff", sotet: "#c9953a", cimer: "💡" };

var RL_FOK_X = 315, RL_UNI_X = 432, RL_UGRAS_X = 472, RL_TABLA = [690, 250, 122, 78];   /* az unikornis a jobb szár mellett mászik, az ugrás ezért jobbrább */
function rlY(i) { return 446 - i * 48; }
/* az állomás állapota a motor jlAllapot()-jában (J.jl): a létra menete, a kész fokok, a magától kitöltés */
function rlAllapot() {
  var st = jlAllapot();
  if (!st.letra) { st.letra = true; st.menet = null; st.kesz = {}; st.kitolt = -1; }
  return st;
}
function rlOpSzo(op) { return op === "-" ? " mínusz " : " meg "; }
/* a választás hibája (rossz kis fok, nem rokon fok) a pult naplójába kerül, de a tény-motorba NEM: a gyerek a nagy feladatot még
   meg sem próbálta (a „rokon” típust a tenyKulcs nem ismeri, így kimarad) */
function rlValasztNaplo(szoveg) { return { naplo: { tipus: "rokon", kerdes: szoveg, forma: "r" } }; }

/* ═════════════════ FELADAT (GEN.letra) ═════════════════
   cfg.forma: "letra" | "segit" | "vegyes" (Odú-küszöb: létra · létra · létra · segít · saját) · cfg.op: "+" | "-" | "vegyes" · cfg.kep: ugrás-kép az első kettőnél */
GEN.letra = function (cfg) {
  var st = rlAllapot(), i = J.feladatKesz, forma = cfg.forma, odu = forma === "vegyes", x, fk, M;
  if (odu) forma = i < 3 ? "letra" : i === 3 ? "segit" : "sajat";
  var op = cfg.op === "vegyes" ? (Math.random() < .5 ? "+" : "-") : cfg.op;
  if (forma === "letra") {
    if (!st.menet) st.menet = rokonLetraMenet({ op: op, hiany: odu ? 1 : 3 });
    M = st.menet; var k = Math.min(i, M.kerdes.length - 1);
    fk = M.fokok[M.kerdes[k]];
    x = { forma: "letra", lep: k, fok: M.kerdes[k], kep: !!cfg.kep && k <= 1, utolso: k === M.kerdes.length - 1 };
    return rlFeladat(x, fk, k === 0 ? "Kezdjük alulról: mennyi " + kfMuv(fk.a, fk.op, fk.b) + "?" : "Mennyi " + kfMuv(fk.a, fk.op, fk.b) + "?",
      (k === 0 ? "Kezdjük alulról! " : "") + "Mennyi " + szo(fk.a) + rlOpSzo(fk.op) + szo(fk.b) + "?");
  }
  if (forma === "segit") {
    var s = rokonSegit(cfg.op === "+" || cfg.op === "-" ? { op: cfg.op } : {});
    x = { forma: "segit", s: s, valasztva: false, kiesett: {} };
    return rlFeladat(x, { a: s.a, b: s.b, op: s.op, c: s.c, ugras: sk100Ugras(s.a, s.op, s.b), naplo: s.naplo },
      "Melyik kis feladat segít?", "Melyik kis feladat segít kiszámolni: " + szo(s.a) + rlOpSzo(s.op) + szo(s.b) + "?");
  }
  /* ✍️ saját rokon: egy új, üres létra, csak az alja van kint; a gyerek egy üres fokra koppint (rlSajatValaszt), a helyes szám a
     választott fokból jön — addig egy mintaérték áll ott (a 3. fok), hogy a feladatnak mindig legyen száma (gépi matek-őr) */
  M = st.sajat = rokonLetraMenet({ op: op, hiany: 0 });
  fk = M.fokok[0];
  x = { forma: "sajat", alap: fk, valasztott: null };
  return rlFeladat(x, { naplo: rlValasztNaplo("rokon: " + kfMuv(fk.a, fk.op, fk.b)).naplo, c: M.fokok[3].c }, "Válassz te egy rokont a létrán!", "Itt a " + szo(fk.a) + rlOpSzo(fk.op) + szo(fk.b) + ". Koppints egy üres fokra: az lesz a te rokonod!");
};
function rlFeladat(x, fk, kerdes, felolvas) {
  if (fk.ugras) { x.a = fk.a; x.b = fk.b; x.op = fk.op; x.c = fk.c; x.ugras = fk.ugras; }
  return { csalad: "jelenet", jelenet: "letra", rl: x, kartyaHTML: '<span class="bk-kerdes">' + kiiras(kerdes) + '</span>', szoveg: kerdes, felolvas: felolvas,
    helyes: fk.c, keplet: kerdes, tipp: "", naplo: fk.naplo };
}

/* ═════════════════ A KÉP (JELENETEK.letra — a váz a jelenet-motoré: panel, tábla, beírás, billentyűzet, jó/rossz) ═════════════════
   📱 keskeny kijelzőn (telefon, álló) a ház fala lemarad: a létra, az ugrás és a tábla nagyobb. Az unikornis a tábla alatt áll
   (nem takarja az ugrást), balra néz; kész létra után a következő feladatnál újra lent (JL.vege). */
JELENETEK.letra = {
  kep: function (L) { return { vb: L.keskeny ? RL_VB.keskeny : RL_VB.teljes, tabla: L.rlVegen ? null : RL_TABLA, uni: [664, 496, .4, -1] }; },   /* a pálya végén a tábla eltűnik */
  /* ③ a távoli rokon után: a létra magától kitölt, egyenként — a kezdést (rajz + felolvasás) a kép maga végzi */
  indit: function (L) {
    var f = L.f, x = f.rl, st = L.st, M = st.menet;
    if (x.forma === "segit") { L.ux = 664; L.uy = 496; }   /* a polcnál nincs létra: az unikornis a tábla alatt */
    else if (x.forma === "sajat") { L.ux = RL_UNI_X; L.uy = rlY(0) - 14; }   /* új létra: az alján áll, a kész alapon */
    if (!(x.forma === "letra" && x.lep >= 2 && st.kitolt < 0 && M.magatol.length)) return false;
    L.lezart = true; st.kitolt = 0;
    (function tolt() {
      if (JL !== L) return;
      jlRajz();
      if (st.kitolt < M.magatol.length) { st.kitolt++; if (!lkCsokkent()) hangCsilla(); setTimeout(tolt, lkCsokkent() ? 0 : 340); }
      else { L.lezart = false; jlRajz(); mondd(f.felolvas); jlFokusz(); }
    })();
    return true;
  },
  /* előbb választ (kis fok / saját fok), a tábla addig pihen */
  tablaAll: function (L) { var x = L.f.rl; return (x.forma === "segit" && !x.valasztva) || (x.forma === "sajat" && x.valasztott == null) ? "var" : ""; },
  tablaVarMondat: function (L) { return L.f.rl.forma === "segit" ? "Előbb koppints a kis feladatra, amelyik segít!" : "Előbb koppints egy üres fokra a létrán!"; },
  rajz: function (L) { return rlHaz(L) + (L.f.rl.forma === "segit" ? rlSegitRajz(L) : rlSzarak() + rlLetraRajz(L)); },
  katt: function (L, t) {
    var x = L.f.rl, k = t.closest ? t.closest(".rl-kartya") : null;
    if (k && x.forma === "segit" && !x.valasztva) { hangGomb(); rlValaszt(+k.getAttribute("data-i"), k); return; }
    var fo = t.closest ? t.closest(".rl-fok") : null;
    if (fo && x.forma === "sajat" && x.valasztott == null) { hangGomb(); rlSajatValaszt(+fo.getAttribute("data-i")); }
  },
  bekuld: function (L, v) {
    var f = L.f, x = f.rl, st = L.st;
    if (v === f.helyes) {
      var fok = x.forma === "letra" ? x.fok : x.forma === "sajat" ? x.valasztott : null;
      var zar = taAllomasVege() ? function (tovabb) { return function () { rlIndaNo(L, tovabb); }; } : function (tovabb) { return tovabb; };   /* 🌿 az állomás végén egy inda felkúszik */
      if (x.forma === "letra") st.kesz[x.fok] = true;
      if (x.forma === "letra" && x.utolso) { L.vege = true; jlJo(null, null, function (tovabb) { rlFelmaszik(L, fok, st.menet.fokok.length, zar(tovabb)); }); return; }
      if (fok != null) jlJo(null, null, function (tovabb) { jlUniSetal(RL_UNI_X, rlY(fok) - 14, zar(tovabb)); });   /* ⬆️ a jó fok mellé fellép (a létra jobb szárán: a fokok felirata látszik) */
      else if (taAllomasVege()) jlJo(null, null, function (tovabb) { zar(tovabb)(); });
      else jlJo();
      return;
    }
    L.rossz = String(v);
    jlRossz(v);
    jlRajz();
    var vj = $("visszajelzes"); vj.className = "visszajelzes rossz";
    if (L.seg >= 2) { vj.textContent = "Lépésenként!"; mondd(rlLepesMondat(x)); }
    else { vj.textContent = "Nézd meg az ugrást!"; mondd("Nézd meg az ugrást, és próbáld újra!"); }
    jlFokusz();
  },
  /* a gépi próba (kiskapu-őr): „melyik segít?”: a rokon kis fok · „válassz te egy rokont”: a 3. fok · különben a szám a táblára */
  gepi: function (L) {
    var f = L.f, x = f.rl, ks = function (i) { return '#jl-svg .rl-kartya[data-i="' + i + '"] rect'; };
    if (x.forma === "segit" && !x.valasztva) return { katt: [ks(x.s.jo)], rossz: ks((x.s.jo + 1) % 3) };
    if (x.forma === "sajat" && x.valasztott == null) return { katt: ['#jl-svg .rl-fok[data-i="3"] rect'] };
    return { gepel: f.helyes };
  }
};

/* ═════════════════ RAJZ: 🪜 AZ ÉGIG ÉRŐ FA (az Égig érő létra belseje, 12-12) ═════════════════
   Rajzterv: Matekos\allomasok-kanyargo-utca-ket-haz-rajzterv.html 3. pont (✅ mind A). Egy óriás, üreges fa belseje; a létra ugyanott,
   inda-szárakkal, a fokok (kfFok) és a tábla nem változtak. Fönt a kerek tetőablak (a kép ezért fölfelé nagyobb: vb y −64-től).
   CÉL: minden állomás végén egy virágzó inda kúszik föl a falon a tetőablakig (5, mind más színű); a következő helyén halvány bimbó.
   VÉGE: „Koppints a tetőablakra!” → a varázsalak a létra tetejére lép, az ablak kinyílik, a felhők szétnyílnak, fény ömlik be.
   MARADANDÓ (taLakas): végigjátszásonként egy új pihenő a fa falán, alulról fölfelé (RL_PIHENO, 8); 8 után Felhőpadlás: ugyanez
   a felhők között, a pihenők tükrözve és más színben (variált). */
var RL_VB = { teljes: "0 -64 800 584", keskeny: "150 -64 630 584" };
var RL_ABLAK = [315, -30, 22];
var RL_VIRAG = ["#f5a3c7", "#ffd76a", "#9fd4f5", "#c9a8e6", "#fffaf2"];
var RL_INDA_X = [112, 196, 500, 566, 252];
var RL_PIHENO_NEV = ["gombapolc", "fészek három fénylő tojással", "függő lámpás", "kerek odúablak", "levél-függőágy", "kéregpolc üvegcsékkel", "szélcsengő", "felhőpárna-erkély"];
var RL_PIHENO_HELY = [[86, 452], [196, 372], [80, 300], [190, 226], [92, 150], [196, 84], [96, 22], [220, -8]];
var RL_CSS = '<style>.rl-no{stroke-dasharray:1;stroke-dashoffset:1;animation:rlNo 1.5s ease-out forwards}@keyframes rlNo{to{stroke-dashoffset:0}}' +
  '.rl-nyil{opacity:0;animation:rlNyil .6s ease-out 1.1s forwards}@keyframes rlNyil{to{opacity:1}}' +
  '.rl-felho{animation:rlFel 7s ease-in-out infinite}@keyframes rlFel{0%,100%{transform:translateX(0)}50%{transform:translateX(14px)}}' +
  '@media (prefers-reduced-motion:reduce){.rl-no{animation:none;stroke-dashoffset:0}.rl-nyil{animation:none;opacity:1}.rl-felho{animation:none}}</style>';
function rlLakott() { return taLakas("rokon-letra").lakott; }
function rlHaz(L) {
  var ej = rlLakott() >= 8, s = TA_DEFS + TA_CSS + RL_CSS, i;
  s += '<defs><linearGradient id="rl-torzs" x1="0" y1="0" x2="1" y2="0">' + (ej
      ? '<stop offset="0" stop-color="#8a8fc0"/><stop offset=".5" stop-color="#b7bde6"/><stop offset="1" stop-color="#8a8fc0"/>'
      : '<stop offset="0" stop-color="#7a4f5e"/><stop offset=".5" stop-color="#a87268"/><stop offset="1" stop-color="#7a4f5e"/>') + '</linearGradient>' +
    '<radialGradient id="rl-gomba" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#bfefff" stop-opacity=".9"/><stop offset="1" stop-color="#bfefff" stop-opacity="0"/></radialGradient></defs>';
  /* kint (a fa körül): sötét kéreg, a Felhőpadláson ég és felhők */
  s += '<rect x="0" y="-64" width="800" height="584" fill="' + (ej ? '#a9c8f0' : '#4a3558') + '"/>';
  if (ej) for (i = 0; i < 6; i++) s += '<g class="rl-felho" style="animation-delay:-' + i + 's"><ellipse cx="' + (60 + i * 140) + '" cy="' + (i % 2 ? 470 : -20) + '" rx="70" ry="22" fill="#fff" opacity=".85"/></g>';
  /* a fa belső fala: ív, kéreg-csíkok */
  s += '<path d="M30 520V70Q30 -62 315 -62Q610 -62 610 70V520Z" fill="url(#rl-torzs)"/>';
  for (i = 0; i < 9; i++) s += '<path d="M' + (66 + i * 62) + ' 500q' + (i % 2 ? 12 : -12) + ' -220 0 -430" fill="none" stroke="' + (ej ? '#7a80b0' : '#5e3a4a') + '" stroke-width="2.4" opacity=".45"/>';
  s += '<path d="M30 520V70Q30 -62 315 -62Q610 -62 610 70V520" fill="none" stroke="' + (ej ? '#5a6090' : '#3d2a45') + '" stroke-width="7"/>';
  /* a padló: moha, gyökerek; fénylő gombák, fényporszemek */
  s += '<path d="M0 478Q400 452 800 478V520H0Z" fill="' + (ej ? '#c8e0f5' : '#6b8a5a') + '"/>';
  if (!ej) s += '<path d="M50 482q40 -22 96 -6M512 480q44 -20 82 -4" stroke="#5e3a4a" stroke-width="7" fill="none" stroke-linecap="round"/>';
  [[580, 472], [640, 476]].forEach(function (g) { s += '<circle cx="' + g[0] + '" cy="' + (g[1] - 6) + '" r="18" fill="url(#rl-gomba)" class="ta-ragyog"/><path d="M' + (g[0] - 9) + ' ' + g[1] + 'q9 -16 18 0z" fill="' + (ej ? '#fffaf2' : '#9fd4f5') + '" stroke="#3d5a7a" stroke-width="1.2"/><path d="M' + g[0] + ' ' + g[1] + 'v8" stroke="#e8d7a8" stroke-width="3"/>'; });
  for (i = 0; i < 12; i++) s += '<circle cx="' + (60 + (i * 97) % 540) + '" cy="' + (40 + (i * 61) % 400) + '" r="' + (i % 3 ? 1.6 : 2.4) + '" fill="#fff3b0" opacity=".7" class="ta-ragyog" style="animation-delay:-' + (i * .4).toFixed(1) + 's"/>';
  /* a tábla mögött: egy kéreg-párkány (a tábla kint áll, a fa törzsén túl) */
  s += '<path d="M636 300q54 -10 112 0" stroke="' + (ej ? '#8a8fc0' : '#6b4a52') + '" stroke-width="8" stroke-linecap="round" fill="none"/>';
  s += rlPihenok(L, ej);
  s += rlIndak(L);
  /* fönt a kerek tetőablak; nyitva: kék ég (este csillagos), a felhők szétnyílnak, fény ömlik be */
  if (L.rlNyit) s += '<path d="M' + (RL_ABLAK[0] - 18) + ' ' + RL_ABLAK[1] + 'L200 470L430 470L' + (RL_ABLAK[0] + 18) + ' ' + RL_ABLAK[1] + 'Z" fill="#fff3b0" opacity=".22" class="rl-nyil" pointer-events="none"/>';
  s += taTetoablak(RL_ABLAK[0], RL_ABLAK[1], RL_ABLAK[2], !!L.rlNyit, !!L.rlNyit, ej ? '#dff0ff' : '#bfe0ff');
  if (L.rlNyit) s += '<g class="rl-nyil"><path d="M' + (RL_ABLAK[0] - 58) + ' -52q18 -10 36 0M' + (RL_ABLAK[0] + 22) + ' -52q18 -10 36 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/></g>';
  if (L.rlGyuru) s += taGyuru(RL_ABLAK[0], RL_ABLAK[1], RL_ABLAK[2] + 22);
  return s;
}
/* a falon az indák: a kész állomásoké virágzik, a soron következő helyén halvány bimbó (a cél ne mutassa, mennyi van hátra) */
function rlIndak(L) {
  var n = Math.min(5, Math.max(0, J.allomasIdx - 1) + (L.rlInda ? 1 : 0)), s = '';
  for (var i = 0; i < 5; i++) {
    var x = RL_INDA_X[i], cx = RL_ABLAK[0] + (x < RL_ABLAK[0] ? -26 : 26);
    var d = 'M' + x + ' 482C' + (x - 40) + ' 390 ' + (x + 40) + ' 300 ' + x + ' 220S' + pcF(x + (RL_ABLAK[0] - x) * .6) + ' 80 ' + cx + ' ' + (RL_ABLAK[1] + 18);
    if (i < n) {
      var uj = L.rlInda && i === n - 1 && L.rlIndaUj;
      s += '<path d="' + d + '" pathLength="1" fill="none" stroke="#5e9a52" stroke-width="5" stroke-linecap="round"' + (uj ? ' class="rl-no"' : '') + '/>';
      s += '<g' + (uj ? ' class="rl-nyil"' : '') + '>';
      [[0, 420], [1, 330], [0, 250], [1, 160], [0, 70]].forEach(function (p, k) {
        var vx = x + (p[0] ? 12 : -12) + (k > 2 ? (RL_ABLAK[0] - x) * (k - 2) * .22 : 0);
        s += '<path d="M' + pcF(vx) + ' ' + p[1] + 'q8 -10 16 0q-8 8 -16 0" fill="#7fc46a"/>';
        s += '<circle cx="' + pcF(vx + (p[0] ? 10 : -6)) + '" cy="' + (p[1] - 8) + '" r="6" fill="' + RL_VIRAG[i] + '" stroke="#5a4d73" stroke-width=".8" class="ta-ragyog"/>';
      });
      s += '</g>';
    } else if (i === n && !L.rlNyit) {
      s += '<path d="M' + x + ' 482q-8 -20 0 -40" fill="none" stroke="#5e9a52" stroke-width="4" opacity=".45"/><circle cx="' + x + '" cy="440" r="6" fill="' + RL_VIRAG[i] + '" opacity=".5" class="ta-ragyog"/>';
    }
  }
  return s;
}
/* 🪺 a pihenők a fa falán, alulról fölfelé (végigjátszásonként egy) */
function rlPihenok(L, ej) {
  var n = rlLakott(), uj = L.rlNyit && n < 8 ? n : -1, db = ej ? 8 : Math.min(8, uj >= 0 ? n + 1 : n), s = '';
  for (var i = 0; i < db; i++) {
    var h = RL_PIHENO_HELY[ej ? 7 - i : i], r = rlPihenoRajz(i);   /* ☁️ Felhőpadlás: fordított sorrendben (más helyen) */
    if (ej) r = '<g transform="scale(-1 1)" filter="url(#ta-kek)">' + r + '</g>';
    s += '<g transform="translate(' + h[0] + ' ' + h[1] + ')"><g' + (i === uj ? ' class="ta-lukt"' : '') + '>' + r + '</g></g>';
  }
  return s;
}
function rlPihenoRajz(i) {   /* egy pihenő a saját helye körül (kb. 70 × 50), alul a fal-tartó */
  var s = '';
  if (i === 0) {   /* gombapolc: három fénylő gomba egy kéregtartón */
    s += '<path d="M-30 6h60" stroke="#6b4a52" stroke-width="6" stroke-linecap="round"/>';
    [[-18, 12], [0, 16], [18, 10]].forEach(function (g) { s += '<circle cx="' + g[0] + '" cy="-8" r="' + (g[1] * .9) + '" fill="url(#rl-gomba)" class="ta-ragyog"/><path d="M' + g[0] + ' 4V-6" stroke="#e8d7a8" stroke-width="3"/><path d="M' + (g[0] - g[1] / 2) + ' -6q' + (g[1] / 2) + ' -' + g[1] + ' ' + g[1] + ' 0z" fill="#9fd4f5" stroke="#3d5a7a" stroke-width="1.2"/>'; });
  } else if (i === 1) {   /* fészek, benne három fénylő tojás */
    s += '<path d="M-28 -4q28 26 56 0" fill="#b98a6a" stroke="#6b4f3a" stroke-width="2"/><path d="M-26 -2q26 8 52 0" fill="none" stroke="#8a6a4a" stroke-width="1.5"/>';
    [-12, 0, 12].forEach(function (x, k) { s += '<ellipse cx="' + x + '" cy="' + (-8 - (k === 1 ? 3 : 0)) + '" rx="7" ry="9" fill="' + ["#fff3c4", "#dff0ff", "#f5d6e8"][k] + '" stroke="#8a6a7e" stroke-width="1" class="ta-ragyog" style="animation-delay:-' + k + 's"/>'; });
  } else if (i === 2) {   /* függő lámpás egy ágcsonkon */
    s += '<path d="M-30 -34h30" stroke="#6b4a52" stroke-width="6" stroke-linecap="round"/><path d="M-4 -34v12" stroke="#3d2a45" stroke-width="1.5"/>';
    s += '<g>' + zgForg(-6, 6, -4, -34, 3.4) + '<circle cx="-4" cy="-8" r="18" fill="#ffd76a" opacity=".35" filter="url(#ta-elmos)"/><path d="M-12 -22h16l-2 22h-12z" fill="#ffe9a8" stroke="#6b4f3a" stroke-width="1.6"/><path d="M-14 -22h20M-12 0h16" stroke="#6b4f3a" stroke-width="2.4"/></g>';
  } else if (i === 3) {   /* kerek odúablak a falon, kilátás a falura */
    s += '<circle cx="0" cy="-10" r="22" fill="#cfe6ff" stroke="#3d2a45" stroke-width="5"/><path d="M-20 -2q20 -8 40 0v6h-40z" fill="#9fd48a"/>' +
      '<path d="M-12 -2v-8l5 -5l5 5v8z" fill="#fff1d6" stroke="#5a4a7a" stroke-width="1"/><path d="M-13 -10l6 -6l6 6" fill="#e8907a"/><path d="M4 -2v-6l4 -4l4 4v6z" fill="#fde9b0" stroke="#5a4a7a" stroke-width="1"/>';
  } else if (i === 4) {   /* levél-függőágy két ág között */
    s += '<path d="M-36 -26v8M36 -26v8" stroke="#6b4a52" stroke-width="6" stroke-linecap="round"/>';
    s += '<g>' + zgForg(-3, 3, 0, -20, 4) + '<path d="M-34 -20Q0 14 34 -20Q0 2 -34 -20Z" fill="#7fc46a" stroke="#3d6a3a" stroke-width="1.6"/><path d="M-26 -14Q0 4 26 -14" fill="none" stroke="#3d6a3a" stroke-width="1"/></g>';
  } else if (i === 5) {   /* kéregpolc apró üvegekkel (szentjánosbogár-fény) */
    s += '<path d="M-32 4h64" stroke="#6b4a52" stroke-width="6" stroke-linecap="round"/>';
    [[-18, "#f8ffb0"], [0, "#bfefff"], [18, "#ffd6ef"]].forEach(function (u, k) { s += '<circle cx="' + u[0] + '" cy="-10" r="9" fill="' + u[1] + '" opacity=".55" filter="url(#ta-elmos)"/><path d="M' + (u[0] - 6) + ' 2v-14q0 -4 4 -4v-4h4v4q4 0 4 4v14z" fill="' + u[1] + '" stroke="#5a4d73" stroke-width="1.2" opacity=".9"/><circle cx="' + u[0] + '" cy="-6" r="2" fill="#fff" class="ta-ragyog" style="animation-delay:-' + k + 's"/>'; });
  } else if (i === 6) {   /* szélcsengő a magasban */
    s += '<path d="M-26 -36h52" stroke="#6b4a52" stroke-width="5" stroke-linecap="round"/><path d="M-18 -34l36 0" stroke="#c9953a" stroke-width="3"/>';
    s += '<g>' + zgForg(-7, 7, 0, -34, 2.8);
    [-14, -5, 5, 14].forEach(function (x, k) { s += '<path d="M' + x + ' -34v' + (10 + k * 4) + '" stroke="#8a6a7e" stroke-width="1"/><rect x="' + (x - 2.5) + '" y="' + (-24 + k * 4) + '" width="5" height="' + (16 - k * 2) + '" rx="2" fill="' + RL_VIRAG[k] + '" stroke="#5a4d73" stroke-width=".8"/>'; });
    s += '</g>';
  } else {   /* felhőpárna-erkély a tetőablak alatt */
    s += '<path d="M-34 4h68" stroke="#6b4a52" stroke-width="5" stroke-linecap="round"/>';
    s += '<g class="ta-lebeg"><path d="M-30 0q-6 -16 10 -16q4 -12 18 -6q10 -10 20 2q14 -2 12 14z" fill="#fff" stroke="#c9b8f0" stroke-width="2"/></g>';
  }
  return s;
}
/* a létra két szára: zöld inda, levelekkel (a fokok a régiek: kfFok) */
function rlSzarak() {
  var s = '<g filter="url(#lt-firka)"><path d="M222 492Q236 270 250 38Q252 4 262 -12M408 492Q394 270 380 38Q378 4 368 -12" stroke="#5e8a3a" stroke-width="9" stroke-linecap="round" fill="none"/></g>';
  for (var i = 0; i < 10; i++) {
    var y = 460 - i * 48, b = 224 + (y < 38 ? 26 : 26 * (492 - y) / 454), j = 406 - (y < 38 ? 26 : 26 * (492 - y) / 454);
    s += '<path d="M' + pcF(b) + ' ' + y + 'q-12 -8 -16 2q10 6 16 -2" fill="#7fc46a"/><path d="M' + pcF(j) + ' ' + (y - 20) + 'q12 -8 16 2q-10 6 -16 -2" fill="#7fc46a"/>';
  }
  return s;
}
function rlFokSzel(i) { return 168 - i * 2; }
function rlRosszLat(L) { return L.rossz != null && !L.beirt; }
/* egy fok állapota a létra-képen */
function rlFokAll(L, i) {
  var x = L.f.rl, st = L.st, M = st.menet, vege = !!L.vege;
  if (x.forma === "sajat") {
    if (i === 0) return [L.seg >= 1 ? "alap" : "kesz", x.alap.c];
    if (i === x.valasztott) return L.joMost ? [L.vege || L.rlVegen ? "fenyes" : "kesz", x.c] : [rlRosszLat(L) ? "rossz" : "kerdez", rlRosszLat(L) ? L.rossz : ""];   /* a jó válasz után a választott fok is kész */
    return ["ures", ""];
  }
  var e = M.fokok[i], kerdezett = i === x.fok && !L.lezart && !vege;
  if (kerdezett) return [rlRosszLat(L) ? "rossz" : "kerdez", rlRosszLat(L) ? L.rossz : ""];
  if (st.kesz[i]) return [vege ? "fenyes" : i === 0 && L.seg >= 1 ? "alap" : "kesz", e.c];
  if (st.kitolt > 0 && M.magatol.slice(0, st.kitolt).indexOf(i) >= 0) return [vege ? "fenyes" : "magatol", e.c];
  return [vege ? "fenyes" : "ures", vege ? e.c : ""];
}
function rlLetraRajz(L) {
  var x = L.f.rl, st = L.st, M = x.forma === "sajat" ? st.sajat : st.menet, s = '', i;
  for (i = 0; i < M.fokok.length; i++) {
    var e = M.fokok[i], all = rlFokAll(L, i), bal;
    if (x.forma === "sajat" && i > 0 && i !== x.valasztott) {   /* üres fok: koppintásra ez lesz a gyerek rokona; amíg nem választott, halkan hív */
      s += '<g class="rl-fok' + (x.valasztott == null ? ' rl-hiv' : '') + '" data-i="' + i + '"><rect x="' + (RL_FOK_X - 90) + '" y="' + (rlY(i) - 22) + '" width="180" height="44" fill="transparent"/>' +
        kfFok(RL_FOK_X, rlY(i), rlFokSzel(i), "…", null, "ures") + '</g>';
      continue;
    }
    bal = kfMuv(e.a, e.op, e.b) + " =";
    s += kfFok(RL_FOK_X, rlY(i), rlFokSzel(i), bal, String(all[1] === "" ? "" : all[1]), all[0]);
  }
  if (L.vege || L.lezart) return s;
  /* az ugrás képe: az első kettőnél (képes állomáson) mindig; különben csak hiba után — a cél sosem látszik */
  var most = x.forma === "sajat" ? x.valasztott : x.fok;
  if (most == null) return s;
  var e2 = M.fokok[most], mod = L.seg >= 2 ? "lepes" : "alak";
  if (x.kep && x.lep === 1 && L.seg < 1) s += '<g opacity=".32">' + kfUgras(M.fokok[0].ugras, M.fokok[0].op, RL_UGRAS_X, rlY(0) + 2, 14, "alak").svg + '</g>';   /* halványan az alapé is */
  if (x.kep || L.seg >= 1) s += kfUgras(e2.ugras, e2.op, RL_UGRAS_X, rlY(most) + 2, 14, mod).svg;
  return s;
}
function rlSegitRajz(L) {
  var x = L.f.rl, s = '';
  /* a nagy feladat egy fokon, alatta a fa polcon három kis fok (a létra-ház tartalék fokai): az egyik a rokona */
  s += '<g filter="url(#lt-firka)"><path d="' + phLap(236, 362, 604, 376, 3) + '" fill="#d9b07a" stroke="#8a6a52" stroke-width="2"/>' +
       '<path d="M262 376L276 404M578 376L564 404" stroke="#8a6a52" stroke-width="5" stroke-linecap="round"/></g>';
  var rossz = x.valasztva && rlRosszLat(L);
  s += kfFok(420, 150, 250, kfMuv(x.a, x.op, x.b) + " =", rossz ? L.rossz : "", x.valasztva ? (rossz ? "rossz" : "kerdez") : "magatol");
  x.s.kartyak.forEach(function (k, i) {   /* a három kis fok: koppintásra választ */
    var cx = 300 + i * 120, jo = x.valasztva && i === x.s.jo, ki = x.kiesett[i] || (x.valasztva && !jo);
    s += '<g class="rl-kartya" data-i="' + i + '"' + (ki ? ' opacity=".3"' : '') + '><rect x="' + (cx - 56) + '" y="314" width="112" height="48" fill="transparent"/>' +
      kfFok(cx, 340, 104, k.szoveg, null, jo ? "alap" : "magatol") + '</g>';
  });
  if (x.valasztva && L.seg >= 1) s += kfUgras(x.ugras, x.op, 312, 220, 14, L.seg >= 2 ? "lepes" : "alak").svg;
  return s;
}

/* ═════════════════ KEZELÉS (a két választás; a beírást, a billentyűzetet és a Kész gombot a motor adja) ═════════════════ */
function rlValaszt(i, g) {
  var x = JL.f.rl;
  if (x.kiesett[i]) return;
  if (i === x.s.jo) { x.valasztva = true; J.probak = 0; jlRajz(); $("visszajelzes").className = "visszajelzes"; $("visszajelzes").textContent = ""; mondd("Ez segít! Mennyi " + szo(x.a) + rlOpSzo(x.op) + szo(x.b) + "?"); jlFokusz(); return; }
  x.kiesett[i] = true;
  rosszValaszKonyvel(rlValasztNaplo("segít: " + x.s.kartyak[i].szoveg), "kártya " + x.s.kartyak[i].szoveg);
  pcRezeg(g); jlRajz();
  var v = $("visszajelzes"); v.className = "visszajelzes rossz"; v.textContent = "Ez nem segít. Nézd meg az egyeseket!";
  mondd("Ez nem segít. Nézd meg az egyeseket!");
  ment();
}
/* 2. hibától: a lépések szóban, a cél nélkül (47 + 5: „Negyvenhét, ötven: ez három lépés. Onnan még kettő. Hová érsz?”) */
function rlLepesMondat(x) {
  var p = x.ugras.pontok, l = x.ugras.lepesek, irany = x.op === "-" ? "vissza " : "";
  if (p.length === 2) return szo(p[0]) + ", és még " + irany + szo(l[0]) + ". Hová érsz?";
  return szo(p[0]) + ", " + szo(p[1]) + ": ez " + szo(l[0]) + " lépés. Onnan még " + irany + szo(l[1]) + ". Hová érsz?";
}
function rlSajatValaszt(i) {   /* ✍️ „Válassz te egy rokont!”: a koppintott fok lesz a gyerek rokona, kigyullad, és jön a számolás */
  var f = JL.f, x = f.rl, fk = JL.st.sajat.fokok[i];
  if (!fk || i < 1) return;
  x.valasztott = i;
  f.helyes = fk.c; f.naplo = fk.naplo; x.a = fk.a; x.b = fk.b; x.op = fk.op; x.c = fk.c; x.ugras = fk.ugras;
  JL.rossz = null; JL.beirt = ""; JL.seg = 0;
  f.szoveg = f.keplet = "Mennyi " + kfMuv(fk.a, fk.op, fk.b) + "?";
  $("buborek-feladat").innerHTML = '<span class="bk-kerdes">' + kiiras(f.szoveg) + '</span>';   /* a felirat is a választott fokot kérdezi */
  hangCsilla(); jlRajz();
  mondd("Mennyi " + szo(fk.a) + rlOpSzo(fk.op) + szo(fk.b) + "?"); jlFokusz();
}
function rlFelmaszik(L, tol, n, kesz) {   /* ⑤ kész a létra: végigvilágít, az unikornis az utolsó jó foktól fokról fokra a tetejéig mászik */
  var i = tol;
  hangCsilla();
  (function lep() {
    if (JL !== L || !L.svg.isConnected) return;
    jlUniAllit(RL_FOK_X + 4, rlY(i) - 14);
    if (++i < n) setTimeout(lep, lkCsokkent() || window.__UC_GYORS ? 0 : 120);
    else setTimeout(kesz, lkCsokkent() || window.__UC_GYORS ? 0 : 450);
  })();
}

/* ═════════════════ 🌿 A CÉL ÉS A PÁLYA VÉGE (az Égig érő fa, 12-12) ═════════════════ */
/* az állomás vége: egy inda a létra mellől felkúszik a tetőablakig, és kivirágzik; az utolsó állomáson utána a pálya vége */
function rlIndaNo(L, tovabb) {
  if (JL !== L) return;
  L.rlInda = true; L.rlIndaUj = true; hangCsilla(); jlRajz(); L.rlIndaUj = false;
  setTimeout(function () {
    if (JL !== L) return;
    if (taUtolso()) rlVege(L, tovabb); else tovabb();
  }, taVar_ms(1700));
}
/* 🪟 „Koppints a tetőablakra!” → a varázsalak a létra tetejére lép, az ablak kinyílik, fény ömlik be, a most járó pihenő lüktet.
   Felirat nélkül, 1,5 mp múlva tovább. A 8. pihenő után: „Kinyílt a Felhőpadlás!” */
function rlVege(L, tovabb) {
  var n = rlLakott(), fel = function (sz) { L.f.szoveg = L.f.keplet = sz; $("buborek-feladat").innerHTML = '<span class="bk-kerdes">' + kiiras(sz) + '</span>'; };
  var top = rlY(9) - 14;
  L.rlVegen = true;   /* a pálya vége: a tábla (és a Kész) eltűnik */
  jlUniSetal(RL_UNI_X, top, function () {   /* félreáll a létra tetején, hogy a tetőablak látsszon */
    if (JL !== L) return;
    fel("Koppints a tetőablakra!"); mondd("Koppints a tetőablakra!");
    L.rlGyuru = true; jlRajz();
    taVar(RL_ABLAK[0], RL_ABLAK[1], RL_ABLAK[2] + 34, function () {
      if (JL !== L) return;
      L.rlGyuru = false; fel("\u00a0"); jlRajz();
      jlUniSetal(RL_ABLAK[0] + 60, top, function () {   /* a létra tetején az ablak mellé lép (a feje az ablaknál): a nyitott ablak látszik */
        if (JL !== L) return;
        L.rlNyit = true; hangCsilla(); jlRajz(); fel("\u00a0");
        setTimeout(function () {
          if (JL !== L) return;
          if (n === 7) { fel("Kinyílt a Felhőpadlás!"); mondd("Kinyílt a Felhőpadlás!"); setTimeout(tovabb, taVar_ms(1800)); return; }
          tovabb();
        }, taVar_ms(1500));
      });
    });
  });
}
