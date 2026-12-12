/* ============ 6h5) 🪟 SOKABLAKOS HÁZ (volt Számcsalád; bent a Lámpásház, 12-12) — a ház képe és játékmenete (Pálya-recept C kör 1. menet, 2026-10-25) ============
   Az első receptes pálya: a sora a receptek.js-ben, a kép a jelenet-motoron (jelenet.js), a keretek (ablak, kavics, kosár, tábla)
   a közös keret.js-ből, a feladat a szamkor100.js-ből (szamCsalad, csaladBol, csaladKosarak, csaladAblakEll).
   Terv: terv/palya-recept-terv.html 6. + 8. pont · terv/eletszeru-100-as-palyak-terv.html 4. pont · rajz: terv/palyahely-rajzterv.html 6. pont
   (✅ jóváhagyva; a kavics felvesz–letesz koppintással, nem húzással). Könyv: OH 2. o. 85. o. (két kosár), 31. o. (kakukktojás).
   MIT TANÍT? Előbb az egész: a 13 az egész, a 8 és az 5 a része — ugyanaz a három szám összeadásban és kivonásban (8 + 5, 5 + 8, 13 − 5, 13 − 8).
   MIT CSINÁL A GYEREK A KÉPEN? A háznak 4 ablaka van (+, +, −, −), mindegyikben 3 kavics-hely. Koppint egy kavicsra a kupacban (a kupacból
   mindig jön új), aztán egy helyre: oda kerül. Jó ablakban meleg fény gyullad. 1 ház = 4 ablak = 1 állomás (egy ablak = egy feladat).
   Állomások: Család 20-ig · Család 100-ig · Kakukktojás (4 kavics: előbb a kosárba teszi, amelyik nem lakik itt) · Két kosár (egy-egy
   kavicsot ő választ, az egészet a táblára írja, utána az ablakok) · Odú-küszöb (halványítás: az ablakban két kavics ül, a hiányzót a táblára írja).
   HIBÁNÁL a megoldást nem írjuk ki: 1. hiba → az ablak sötét marad, a kavicsok kigurulnak, és az egész kavics felfénylik („Melyik az egész?”)
   · 2. hibától → lépésenként: az egész és egy rész a helyére ül, a hang elmondja, az utolsót a gyerek teszi be (beírásnál: a lépések szóban).
   🔒 Kiskapu: csak a 3 kavics fér be; az 5 − 13 nem gyullad fel (kigurul); ami már világít, nem ad újra jutalmat (és nem vehető ki);
   ugyanaz az ablak-alak kétszer nem gyullad fel; a kakukktojás félretevéséért nem jár semmi (a rossz választás a pult naplójába kerül,
   a tény-motorba nem — mint a Rokon-létra „melyik segít?” választása). */

/* az ösvény sátrai (a pálya-kép a vásártér: vasar.js vasarJelenetSVG) — a ház mustár teteje (piac.js PIAC_HAZ_TETO.csalad) */
VS_SZIN.csalad1 = { teto: "#f5c96a", csik: "#fff", sotet: "#c9862a", cimer: "🏡" };
VS_SZIN.csalad2 = { teto: "#f2a96b", csik: "#fff", sotet: "#b8693a", cimer: "🏡" };
VS_SZIN.csalad3 = { teto: "#d9cbe6", csik: "#fff", sotet: "#7a5ea8", cimer: "🥚" };
VS_SZIN.csalad4 = { teto: "#a7d99a", csik: "#fff", sotet: "#5e9a52", cimer: "🧺" };

var CS_JEL = ["+", "+", "−", "−"];
/* a két elrendezés: laptop (széles) és 📱 telefon, álló (a 4 ablak egymás alatt, a kavics ujjnyi: ≥ 44 px) */
var CS_KEP = {
  teljes: { vb: "0 0 800 430", ablak: [[165, 158], [445, 158], [165, 272], [445, 272]], am: 1, km: 1, ajto: [305, 352, 1], uni: [62, 416, .3], fold: 356,
            kupac: function (i, db) { return [710, (db > 3 ? 132 : 150) + i * 58]; }, kosar: [710, 392, 84], tabla: [710, 112, 112, 70], beirTabla: [710, 214, 112, 70],
            kk: { x: [668, 752], y: [226, 280, 334], m: .95, kosarY: 408, kosarW: 66 } },
  keskeny: { vb: "0 0 400 820", ablak: [[200, 150], [200, 272], [200, 394], [200, 516]], am: 1.25, km: 1.3, ajto: [200, 640, 1.15], uni: [352, 656, .26], fold: 640,
            kupac: function (i, db) { return db > 3 ? [50 + i * 70, 724] : [70 + i * 80, 724]; }, kosar: [345, 772, 76], tabla: [318, 716, 120, 80], beirTabla: [200, 728, 150, 86],
            kk: { x: [48, 112, 176], y: [688, 772], m: 1.15, sor: true } }
};
function csK() { return CS_KEP[JL && JL.keskeny ? "keskeny" : "teljes"]; }
function csAz(n) { return (/^[aeiouáéíóöőúüű]/i.test(szo(n)) ? "az " : "a ") + szo(n); }
function csNaplo(p, op, q) { return sk100Naplo(p, op === "+" ? "+" : "-", q, "c"); }

/* ═════════════════ FELADAT (GEN.csalad) ═════════════════
   cfg: max (20 | 100) · kakukk · kosar (Két kosár) · beir (Odú-küszöb: a hiányzó a táblára). Egy ház állomásonként (J.jl), egy ablak = egy feladat. */
GEN.csalad = function (cfg) {
  var st = jlAllapot();
  if (!st.ab) {   /* új ház */
    st.ab = [[null, null, null], [null, null, null], [null, null, null], [null, null, null]]; st.kesz = [false, false, false, false];
    if (cfg.kosar) { st.kosar = csaladKosarak(); st.kosar.va = st.kosar.vb = null; st.cs = null; }
    else st.cs = szamCsalad({ max: cfg.max || 20, kakukk: !!cfg.kakukk });
    st.kakukkKi = !st.cs || st.cs.kakukk == null;
    st.beir = !!cfg.beir;
    if (st.beir) {   /* 🔒 ablakonként SAJÁT család: egy közös családnál a válasz kiolvasható volna a szomszéd ablakból */
      st.csaladok = [];
      while (st.csaladok.length < 4) {
        var uj = szamCsalad({ max: Math.random() < .25 ? 20 : cfg.max || 100 });
        if (!st.csaladok.some(function (c) { return c.z === uj.z || c.x === uj.x; })) st.csaladok.push(uj);
      }
      st.cs = st.csaladok[0];
      st.csaladok.forEach(function (c, i) { var w = c.ablakok[i]; st.ab[i] = [w[0], w[2], w[3]]; st.ab[i][CS_HIANY[i]] = null; });
    }
  }
  var x = {};
  if (!st.cs) {   /* 🧺🧺 Két kosár: előbb a pár és az egész */
    var K = st.kosar, a = K.a[K.va == null ? 0 : K.va], b = K.b[K.vb == null ? 0 : K.vb];
    x.mod = "kosar";
    return csFeladat(x, a + b, csNaplo(a, "+", b), "Válassz egyet mindkét kosárból! Bármelyik jó.", "Válassz egy kavicsot mindkét kosárból, amelyik tetszik! Bármelyik jó.");   /* a producer élő megnézése (10-25): nincs „jó számhármas”, ezt ki kell mondani */
  }
  if (st.beir) {   /* ✍️ Odú-küszöb: ablakonként a hiányzó szám a táblára */
    x.mod = "beir"; x.ablak = st.kesz.indexOf(false);
    var w = csBeirSzamol(st, x.ablak);
    return csFeladat(x, w.c, csNaplo(w.a, w.op, w.b), "Melyik szám hiányzik?", csBeirMondat(st, x.ablak));
  }
  x.mod = "rak";
  var cs = st.cs, sotet = st.kesz.filter(function (k) { return !k; }).length;
  return csFeladat(x, cs.z, cs.naplo, csRakKerdes(st), !st.kakukkKi ? "Az egyik kavics nem ebbe a családba való. Tedd a kosárba!" :
    sotet === 4 ? "Rakd ki a családot mind a négy ablakba!" : csRakKerdes(st));
};
function csRakKerdes(st) {
  var sotet = st.kesz.filter(function (k) { return !k; }).length;
  return !st.kakukkKi ? "Melyik kavics nem lakik itt?" : sotet === 4 ? "Rakd ki a családot az ablakokba!" : sotet === 1 ? "Még egy ablak sötét." : "Még " + sotet + " ablak sötét.";
}
function csFeladat(x, helyes, naplo, kerdes, felolvas) {
  return { csalad: "jelenet", jelenet: "csalad", cs: x, kartyaHTML: '<span class="bk-kerdes">' + kiiras(kerdes) + '</span>', szoveg: kerdes, felolvas: felolvas,
    helyes: helyes, keplet: kerdes, tipp: "", naplo: naplo };
}
function csFelirat(szoveg) { JL.f.szoveg = JL.f.keplet = szoveg; $("buborek-feladat").innerHTML = '<span class="bk-kerdes">' + kiiras(szoveg) + '</span>'; }

/* ✍️ Odú-küszöb: melyik hely hiányzik az ablakban — felváltva rész és egész (8 + ? = 13 · 5 + 8 = ? · ? − 8 = 5 · 13 − ? = 8) */
var CS_HIANY = [1, 2, 0, 1];
/* a hiányzó szám kiszámolása (a · op · b = c): ebből jön a napló (tény-motor) és a 2. hiba utáni lépések */
function csBeirSzamol(st, i) {
  var t = (st.csaladok ? st.csaladok[i] : st.cs).ablakok[i], p = t[0], q = t[2], r = t[3], h = CS_HIANY[i], plusz = t[1] === "+";
  if (h === 2) return { a: p, op: plusz ? "+" : "-", b: q, c: r };
  if (h === 0) return { a: r, op: "+", b: q, c: p };          /* ? − 8 = 5 → 5 + 8 */
  return plusz ? { a: r, op: "-", b: p, c: q } : { a: p, op: "-", b: r, c: q };   /* 8 + ? = 13 → 13 − 8 · 13 − ? = 8 → 13 − 8 */
}
function csBeirMondat(st, i) {
  var a = st.ab[i], t = function (v) { return v == null ? "mennyi" : szo(v); };
  var s = t(a[0]) + (CS_JEL[i] === "+" ? " meg " : " mínusz ") + t(a[1]) + ", az " + t(a[2]) + "?";
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* ═════════════════ A KÉP (JELENETEK.csalad) ═════════════════ */
JELENETEK.csalad = {
  kep: function (JL) {
    var K = csK(), x = JL.f.cs, T = JL.csFel ? null : x.mod === "kosar" ? K.tabla : x.mod === "beir" ? K.beirTabla : null;   /* a család fölszállt: a tábla (és a Kész) eltűnik */
    return { vb: K.vb, tabla: T, uni: K.uni };
  },
  tablaAll: function (JL) { var k = JL.st.kosar; return JL.f.cs.mod === "kosar" && (k.va == null || k.vb == null) ? "var" : ""; },
  tablaVarMondat: function () { return "Előbb válassz egy kavicsot mindkét kosárból! Bármelyik jó."; },
  rajz: function (JL) { return csHazRajz(JL) + csAblakokRajz(JL) + csKupacRajz(JL); },
  felvesz: function (JL, id) {
    var st = JL.st, p = id.split("-");
    if (JL.f.cs.mod !== "rak") return null;
    if (p[0] === "k") return +p[1];   /* a kupacból mindig jön új */
    var i = +p[1], j = +p[2], n = st.ab[i][j];
    if (st.kesz[i] || n == null) return null;   /* 🔒 ami világít, az nem vehető ki */
    st.ab[i][j] = null;
    return n;
  },
  letesz: function (JL, id, n, hova) {
    var st = JL.st, p = id.split("-"), ho = p[0] === "w" ? [+p[1], +p[2]] : null;
    if (hova === "kosar" && !st.kakukkKi) { if (ho) st.ab[ho[0]][ho[1]] = n; csKakukk(n); return; }
    if (hova && hova.charAt(0) === "a") {
      var c = hova.split("-").slice(1).map(Number);
      if (!st.kakukkKi) { jlRajz(); jlSzol("Előbb a kosárba: melyik kavics nem lakik itt?"); return; }
      if (!st.kesz[c[0]]) {
        var regi = st.ab[c[0]][c[1]];
        st.ab[c[0]][c[1]] = n;
        if (ho && regi != null && (ho[0] !== c[0] || ho[1] !== c[1])) st.ab[ho[0]][ho[1]] = regi;   /* két kő helyet cserél */
        hangGomb();
        jlRajz(); csAblakNez(c[0]); return;
      }
    }
    if (ho) st.ab[ho[0]][ho[1]] = n;   /* nincs kör a közelben: vissza oda, ahonnan jött */
    jlRajz();
  },
  katt: function (JL, t) {
    var v = t.closest ? t.closest(".cs-valaszt") : null, K = JL.st.kosar;
    if (!v || JL.f.cs.mod !== "kosar") return;
    hangGomb();
    if (v.getAttribute("data-k") === "a") K.va = +v.getAttribute("data-i"); else K.vb = +v.getAttribute("data-i");
    JL.rossz = null;
    if (K.va == null || K.vb == null) {   /* az első választás megnyugtat: nem lehet rosszul választani */
      jlRajz();
      if (!K.szolt) { K.szolt = true; mondd("Jó választás! Most a másik kosárból."); }
      return;
    }
    var a = K.a[K.va], b = K.b[K.vb], f = JL.f;
    f.helyes = a + b; f.naplo = csNaplo(a, "+", b);
    csFelirat("Mennyi " + a + " + " + b + "?");
    jlRajz(); mondd("Mennyi " + szo(a) + " meg " + szo(b) + "?");
  },
  bekuld: function (JL, v) {
    var f = JL.f, x = f.cs, st = JL.st;
    if (v === f.helyes) {
      if (x.mod === "kosar") { var K = st.kosar; st.cs = csaladBol(K.a[K.va], K.b[K.vb], 100, null); st.kakukkKi = true; jlJo(K.a[K.va] + " + " + K.b[K.vb] + " = " + v); return; }
      var i = x.ablak; st.ab[i][CS_HIANY[i]] = v; st.kesz[i] = true;
      jlJo(csAblakSzoveg(st.ab[i], i), null, st.kesz.every(Boolean) ? csUnnep : null);
      return;
    }
    JL.rossz = String(v);
    jlRossz(String(v));
    var w = x.mod === "kosar" ? { ugras: sk100Ugras(st.kosar.a[st.kosar.va], "+", st.kosar.b[st.kosar.vb]), op: "+" } : csBeirSzamol(st, x.ablak);
    if (x.mod !== "kosar") w = { ugras: sk100Ugras(w.a, w.op, w.b), op: w.op };
    jlRajz();
    if (JL.seg >= 2) jlSzol(rlLepesMondat(w), true);
    else jlSzol(x.mod === "kosar" ? "Előbb a tízeseket add össze, aztán az egyeseket!" : CS_HIANY[x.ablak] === 2 || CS_HIANY[x.ablak] === 0 ? "Az egész hiányzik: a két rész együtt." : "Egy rész hiányzik: mennyi kell még az egészhez?", true);
    jlFokusz();
  },
  gepi: function (JL) {   /* a gépi próba (kiskapu-őr) helyes bevitele */
    var st = JL.st, x = JL.f.cs, sel = [];
    var kup = function (n) { return '#jl-svg .jl-fog[data-fog="k-' + n + '"]'; }, hely = function (i, j) { return '#jl-svg .jl-hely[data-hely="a-' + i + '-' + j + '"]'; };
    if (x.mod === "kosar") {
      if (st.kosar.va == null || st.kosar.vb == null) return { katt: ['#jl-svg .cs-valaszt[data-k="a"][data-i="0"]', '#jl-svg .cs-valaszt[data-k="b"][data-i="0"]'] };
      return { gepel: JL.f.helyes };
    }
    if (x.mod === "beir") return { gepel: JL.f.helyes };
    if (!st.kakukkKi) sel.push(kup(st.cs.kakukk), '#jl-svg .jl-hely[data-hely="kosar"]');
    var i = st.kesz.indexOf(false), h = csJoHarmas(st, i);
    h.forEach(function (n, j) { sel.push(kup(n), hely(i, j)); });
    return { katt: sel };
  }
};
function csAblakSzoveg(a, i) { return a[0] + " " + CS_JEL[i] + " " + a[1] + " = " + a[2]; }
/* a még nem világító ablak-alakok közül az első, ami ebbe az ablakba illik (a 2. hiba utáni lépésekhez és a gépi próbához) */
function csJoHarmas(st, i) {
  var c = st.cs, jel = CS_JEL[i] === "+" ? [[c.x, c.y, c.z], [c.y, c.x, c.z]] : [[c.z, c.x, c.y], [c.z, c.y, c.x]];
  return jel.filter(function (h) { return !st.kesz.some(function (k, j) { return k && CS_JEL[j] === CS_JEL[i] && st.ab[j][0] === h[0] && st.ab[j][1] === h[1]; }); })[0] || jel[0];
}

/* ═════════════════ RAJZ: 🪟 A LÁMPÁSHÁZ (a Sokablakos ház belseje, 12-12) ═════════════════
   Rajzterv: Matekos\allomasok-kanyargo-utca-ket-haz-rajzterv.html 2. pont (✅ mind A). Kettévágott tündérház alkonyatkor: a 4 ablak
   helyén 4 szoba (Tea +, Könyv +, Háló −, Muzsika −), középen csigalépcső, fönt a padlás 5 csillag-hellyel és a kerek tetőablakkal.
   A kavics-helyek ugyanott, ahol eddig az ablakban (a kezelés nem változott). Jó családnál a szoba meleg fényt kap, és ami benne van,
   megmozdul. CÉL: az állomás végén a család 3 holdköve a csigalépcsőn fölszáll a padlásra, és csillag-háromszögként ott marad (5).
   VÉGE: „Koppints a tetőablakra!” → kinyílik, a csillagok kiszállnak az égre, mind a 4 szoba felgyúl (felirat nélkül).
   MARADANDÓ (taLakas): végigjátszásonként egy szoba kicsit életre kel (CSL_LEPES, 8); 8 után Csillagpadlás: ugyanez éjjel,
   kék-ezüst fényben, a bútorok tükrözve és más színben (variált, nem új rajz). */
var CSL_KO = ["#9fd4f5", "#f5c3dc", "#c9b8f0", "#ffe08a", "#a9e6c4"];
var CSL_LEPES = ["Teaszoba: tűz a kandallóban", "Könyvszoba: olvasólámpa", "Hálószoba: felhőpaplan", "Muzsikaszoba: hárfa",
  "Teaszoba: gőzölgő kanna, két csésze", "Könyvszoba: magától lapozó könyv", "Hálószoba: lebbenő függöny, csillagos takaró", "Muzsikaszoba: a hárfa magától pendül"];
/* a padlás (a ház teteje), a csillag-helyek, a tetőablak, a csigalépcső — a két elrendezésben */
CS_KEP.teljes.lp = { w: 800, h: 430, haz: [18, 102, 592, 356], teto: "M0 106L305 6L610 106Z", padlas: "M58 102L305 22L552 102Z",
  hely: [[150, 88], [228, 70], [305, 58], [382, 70], [460, 88]], ablak: [305, 46, 14], lepcso: [292, 104, 26, 252], indul: [305, 330] };
CS_KEP.keskeny.lp = { w: 400, h: 820, haz: [12, 90, 388, 640], teto: "M-6 94L200 6L406 94Z", padlas: "M34 90L200 22L366 90Z",
  hely: [[86, 80], [143, 64], [200, 54], [257, 64], [314, 80]], ablak: [200, 40, 13], lepcso: null, indul: [200, 600] };

function cslLakott() { return taLakas("szamcsalad").lakott; }
function cslHaz(JL) {
  var K = csK(), P0 = K.lp, ej = cslLakott() >= 8, s = TA_DEFS + TA_CSS, H = P0.haz, i;
  s += '<defs><linearGradient id="csl-eg" x1="0" y1="0" x2="0" y2="1">' + (ej
      ? '<stop offset="0" stop-color="#0f1a3d"/><stop offset=".7" stop-color="#26407a"/><stop offset="1" stop-color="#4a6aa8"/>'
      : '<stop offset="0" stop-color="#3d2f6b"/><stop offset=".6" stop-color="#9a78b0"/><stop offset="1" stop-color="#f3c6a5"/>') + '</linearGradient>' +
    '<linearGradient id="csl-fal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + (ej ? '#6d7fb8' : '#9a80bf') + '"/><stop offset="1" stop-color="' + (ej ? '#4d5d96' : '#7a62a3') + '"/></linearGradient></defs>';
  s += '<rect width="' + P0.w + '" height="' + P0.h + '" fill="url(#csl-eg)"/>';
  for (i = 0; i < (ej ? 40 : 22); i++) s += '<circle cx="' + ((i * 137) % P0.w) + '" cy="' + ((i * 53) % (ej ? 200 : 90) + 6) + '" r="' + (i % 3 ? 1.1 : 1.9) + '" fill="#fff" opacity="' + (i % 2 ? .5 : .85) + '"' + (i % 5 ? '' : ' class="ta-ragyog"') + '/>';
  /* a föld: moha, apró fénypöttyök */
  s += JL.keskeny ? '<path d="M0 640Q200 626 400 640V820H0Z" fill="' + (ej ? '#3f6a6a' : '#5e8a6a') + '"/>' : '<path d="M0 356Q400 336 800 356V430H0Z" fill="' + (ej ? '#3f6a6a' : '#5e8a6a') + '"/>';
  if (!JL.keskeny) s += '<ellipse cx="710" cy="372" rx="78" ry="14" fill="#7fae6a" opacity=".7"/>';   /* a holdkő-kupac mohája */
  /* a ház teste: kettévágott tündérház (a vágás vastag, puha körvonal) */
  s += '<g filter="url(#lt-firka)"><path d="M' + H[0] + ' ' + H[3] + 'V' + H[1] + 'H' + H[2] + 'V' + H[3] + 'Z" fill="url(#csl-fal)" stroke="#3d3060" stroke-width="4" stroke-linejoin="round"/>' +
       '<path d="' + P0.teto + '" fill="' + (ej ? '#8a9ad0' : '#d98a9a') + '" stroke="#3d3060" stroke-width="4" stroke-linejoin="round"/>' +
       '<path d="' + P0.padlas + '" fill="' + (ej ? '#2a3466' : '#4a3d70') + '"/></g>';
  /* a padlás gerendái */
  s += '<path d="' + P0.padlas.replace(/Z$/, '') + '" fill="none" stroke="#6b5a92" stroke-width="2" opacity=".6"/>';
  /* csigalépcső (széles képen, a két szobasor között) */
  if (P0.lepcso) {
    var L0 = P0.lepcso;
    s += '<rect x="' + L0[0] + '" y="' + L0[1] + '" width="' + L0[2] + '" height="' + L0[3] + '" rx="6" fill="#5a4a82"/>';
    for (i = 0; i < 10; i++) s += '<path d="M' + (L0[0] + (i % 2 ? 3 : L0[2] - 3)) + ' ' + (L0[1] + L0[3] - 8 - i * 24) + 'l' + (i % 2 ? L0[2] - 6 : -(L0[2] - 6)) + ' -9" stroke="#e8d7a8" stroke-width="4" stroke-linecap="round"/>';
  }
  /* a bejárat: kerek ajtó, fölötte kis lámpás */
  var A = K.ajto;
  s += '<g class="cs-ajto" transform="translate(' + A[0] + ' ' + A[1] + ') scale(' + A[2] + ')"><path d="M-20 0V-30Q0 -54 20 -30V0Z" fill="#3d3060"/>' +
       '<path d="M-15 0V-28Q0 -46 15 -28V0Z" fill="' + (ej ? '#9fb4e8' : '#ffd58a') + '" opacity=".55"/>' + taFenyfolt(0, -58, 9, "#ffe08a", .7) + '<circle cx="0" cy="-58" r="4" fill="#fff3b0"/></g>';
  s += cslPadlas(JL);
  return s;
}
/* a padlás csillag-helyei: a már otthon lévő családok csillag-háromszögként; a többi hely nem látszik (a cél ne mutassa, mennyi van hátra) */
function cslPadlas(JL) {
  var P0 = csK().lp, n = JL.csNyit ? 0 : Math.min(5, Math.max(0, J.allomasIdx - 1) + (JL.csFel ? 1 : 0)), s = '<g class="csl-padlas">';
  P0.hely.forEach(function (h, j) {
    if (j < n) s += '<g class="csl-csillag" data-i="' + j + '">' + cslCsillagHarom(h[0], h[1], CSL_KO[j], JL.keskeny ? .7 : .85) + '</g>';
    else if (j === n && !JL.csNyit) s += '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="8" fill="none" stroke="#fff3c4" stroke-dasharray="2 3" opacity=".45"/>';   /* csak a soron következő hely dereng */
  });
  s += taTetoablak(P0.ablak[0], P0.ablak[1], P0.ablak[2], !!JL.csNyit, !!JL.csMind, cslLakott() >= 8 ? '#9fb4e8' : '#f6d6e8');
  if (JL.csNyit) P0.hely.forEach(function (h, j) {   /* kiszálltak: fönt az égen ragyognak */
    s += '<g class="bl-be" opacity=".95">' + cslCsillagHarom(P0.ablak[0] - 120 + j * 60, 18 + (j % 2) * 12, CSL_KO[j], .5) + '</g>';
  });
  return s + '</g>';
}
function cslCsillagHarom(x, y, szin, m) {
  var p = [[x, y - 12 * m], [x - 12 * m, y + 8 * m], [x + 12 * m, y + 8 * m]], s = '';
  s += '<path d="M' + p[0] + 'L' + p[1] + 'L' + p[2] + 'Z" fill="none" stroke="' + szin + '" stroke-width="1.4" opacity=".75"/>';
  s += '<circle cx="' + x + '" cy="' + y + '" r="' + (16 * m) + '" fill="' + szin + '" opacity=".25" filter="url(#ta-elmos)"/>';
  p.forEach(function (q, i) { s += '<circle cx="' + pcF(q[0]) + '" cy="' + pcF(q[1]) + '" r="' + pcF((i ? 4.2 : 5.6) * m) + '" fill="' + szin + '" stroke="#fff" stroke-width="1.2" class="ta-ragyog"/>'; });
  return s;
}
/* egy holdkő (a felszálló család), szám nélkül */
function cslHoldko(x, y, r, szin) {
  return '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 1.9) + '" fill="' + szin + '" opacity=".35" filter="url(#ta-elmos)"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + (r * .8) + '" fill="' + szin + '" stroke="#5a4d73" stroke-width="1.5"/>' +
    '<ellipse cx="' + (x - r * .35) + '" cy="' + (y - r * .3) + '" rx="' + (r * .3) + '" ry="' + (r * .18) + '" fill="#fff" opacity=".85"/>';
}

/* ── egy szoba bútora (a szoba saját koordinátáiban: −128…128 × −46…42; a bútor a felső sávban, y −44…−8, a kavics-helyek alatta).
   lepes: 0 · 1 · 2 (a maradandó: CSL_LEPES) · eg: a szoba világít (a mozgás csak ilyenkor) ── */
function cslButor(fajta, lepes, eg) {
  var s = '', f = eg ? 1 : .6, F = pcF;
  if (fajta === 0) {   /* ☕ Teaszoba: kandalló balra, kis asztal jobbra */
    s += '<path d="M-118 -8V-40H-80V-8" fill="#b98a6a" stroke="#5a3f3a" stroke-width="2" opacity="' + f + '"/><path d="M-110 -8V-28Q-99 -36 -88 -28V-8Z" fill="#3d2a3a" opacity="' + f + '"/>';
    if (lepes >= 1) s += '<path d="M-106 -9Q-104 -24 -99 -16Q-97 -28 -92 -9Z" fill="#ff9a4a"' + (eg ? ' class="ta-ragyog"' : ' opacity=".6"') + '/><path d="M-102 -9Q-100 -18 -97 -12Q-95 -18 -94 -9Z" fill="#ffe08a"/>';
    s += '<path d="M72 -8V-22M112 -8V-22" stroke="#6b4f3a" stroke-width="3" opacity="' + f + '"/><ellipse cx="92" cy="-23" rx="26" ry="5" fill="#d9b48a" stroke="#6b4f3a" stroke-width="1.5" opacity="' + f + '"/>';
    s += '<path d="M84 -26Q86 -40 96 -40Q104 -40 104 -26Z" fill="#f5c3dc" stroke="#6b4f3a" stroke-width="1.5" opacity="' + f + '"/><path d="M104 -34q7 1 6 7" fill="none" stroke="#6b4f3a" stroke-width="1.5" opacity="' + f + '"/>';
    if (lepes >= 2) {
      s += '<path d="M70 -27h9v-5h-9zM112 -27h-9v-5h9z" fill="#9fd4f5" stroke="#6b4f3a" stroke-width="1.2" opacity="' + f + '"/>';
      if (eg) s += '<g class="ta-lebeg"><path d="M93 -44q4 -5 0 -10q-4 -5 0 -10" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".85"/></g>';
    }
  } else if (fajta === 1) {   /* 📚 Könyvszoba: polc balra, olvasóállvány jobbra */
    s += '<path d="M-120 -10H-52M-120 -30H-52" stroke="#6b4f3a" stroke-width="3" opacity="' + f + '"/>';
    for (var i = 0; i < 7; i++) s += '<rect x="' + (-118 + i * 9) + '" y="' + (-29 + (i % 2) * 3 - 16) + '" width="7" height="' + (16 - (i % 2) * 3) + '" fill="' + CSL_KO[i % 5] + '" stroke="#5a4d73" stroke-width=".8" opacity="' + f + '"/>';
    for (var j = 0; j < 5; j++) s += '<rect x="' + (-114 + j * 12) + '" y="' + (-24 + (j % 2) * 3) + '" width="9" height="' + (14 - (j % 2) * 3) + '" fill="' + CSL_KO[(j + 2) % 5] + '" stroke="#5a4d73" stroke-width=".8" opacity="' + f + '"/>';
    if (lepes >= 1) s += taFenyfolt(-40, -36, eg ? 12 : 7, "#ffe08a", eg ? .8 : .4) + '<path d="M-44 -10V-30M-50 -30H-30L-36 -40H-44Z" fill="#f5c3dc" stroke="#6b4f3a" stroke-width="1.5" opacity="' + f + '"/>';
    s += '<path d="M96 -8L88 -22M96 -8L104 -22" stroke="#6b4f3a" stroke-width="2.5" opacity="' + f + '"/>';
    if (lepes >= 2) {
      s += '<path d="M80 -24L96 -30L112 -24L96 -22Z" fill="#fffaf2" stroke="#6b4f3a" stroke-width="1.4" opacity="' + f + '"/>';
      if (eg) s += '<path d="M96 -30Q104 -44 112 -26" fill="#fff3c4" stroke="#6b4f3a" stroke-width="1"><animateTransform attributeName="transform" type="rotate" values="0 96 -27;-150 96 -27;-150 96 -27;0 96 -27" keyTimes="0;.35;.8;1" dur="3.2s" repeatCount="indefinite"/></path>';
    } else s += '<rect x="84" y="-32" width="24" height="9" rx="2" fill="' + CSL_KO[0] + '" stroke="#6b4f3a" stroke-width="1.4" opacity="' + f + '"/>';
  } else if (fajta === 2) {   /* 🛏️ Hálószoba: ágy balra, kis ablak függönnyel jobbra */
    s += '<path d="M-120 -8V-36H-112V-22H-48V-8" fill="#c9b8f0" stroke="#5a4d73" stroke-width="2" opacity="' + f + '"/><ellipse cx="-102" cy="-26" rx="9" ry="5" fill="#fff" opacity="' + (f * .9) + '"/>';
    if (lepes >= 1) s += '<path d="M-96 -22Q-90 -34 -80 -26Q-72 -36 -62 -26Q-52 -30 -50 -22Z" fill="#fff" stroke="#c9b8f0" stroke-width="1.5" opacity="' + (eg ? .95 : .55) + '"/>';
    if (lepes >= 2) s += '<path d="M-92 -22h34" stroke="#ffe08a" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round" opacity="' + f + '"/>';
    s += '<rect x="72" y="-42" width="34" height="28" rx="14" fill="' + (eg ? '#3d4a8a' : '#2e2a50') + '" stroke="#5a4d73" stroke-width="2"/>' + (eg ? zgCsillag(89, -30, 4, "#fff3b0") : '');
    if (lepes >= 2) s += '<path d="M70 -44Q78 -30 72 -12" fill="none" stroke="#f5c3dc" stroke-width="6" stroke-linecap="round" opacity="' + f + '">' + (eg && !nyugiMod() ? '<animate attributeName="d" values="M70 -44Q78 -30 72 -12;M70 -44Q86 -30 78 -12;M70 -44Q78 -30 72 -12" dur="2.6s" repeatCount="indefinite"/>' : '') + '</path>';
  } else {   /* 🎵 Muzsikaszoba: kotta-állvány balra, a hárfa jobbra (az 1. lépéstől) */
    s += '<path d="M-96 -8V-28M-108 -28H-84L-88 -40H-104Z" fill="#fffaf2" stroke="#6b4f3a" stroke-width="2" opacity="' + f + '"/><path d="M-102 -34h12M-102 -31h10" stroke="#5a4d73" stroke-width="1" opacity="' + f + '"/>';
    if (lepes >= 1) {
      s += '<path d="M84 -8V-44Q100 -48 112 -30Q104 -18 112 -8Z" fill="none" stroke="#c9953a" stroke-width="3.5" stroke-linejoin="round" opacity="' + f + '"/>';
      for (var h = 0; h < 5; h++) s += '<path d="M' + (88 + h * 4) + ' ' + (-43 + h * 2) + 'V-9" stroke="#e8d7a8" stroke-width="1" opacity="' + f + '"/>';
    }
    if (lepes >= 2 && eg) s += '<g class="ta-lebeg"><text x="64" y="-30" font-size="14" fill="#fff3b0">♪</text><text x="118" y="-38" font-size="12" fill="#fff3b0" style="animation-delay:-1.2s" class="ta-lebeg">♫</text></g>';
  }
  return s;
}
/* egy szoba: a fülke + a bútor + a három kavics-hely (a kfAblak helyeivel azonos jelölés: a kezelés nem változott).
   all: "" · "jo" (meleg fény, mozog) · "csalad" (halvány fény: a kakukk-tippnél) · "most" (ezt kérdezzük) */
function cslSzoba(i, x, y, m, tart, all, helyAttr, kavicsAttr, lepes, ej, lukt) {
  var F = pcF, eg = all === "jo", s = '<g class="csl-szoba" transform="translate(' + F(x) + ' ' + F(y) + ') scale(' + m + ')">';
  if (eg) s += '<ellipse rx="150" ry="62" fill="url(#lt-gHalo)" opacity=".5" pointer-events="none"/>';
  s += '<rect x="-128" y="-46" width="256" height="88" rx="16" fill="' + (eg ? (ej ? '#dfe8ff' : '#ffe9b8') : all === "csalad" ? (ej ? '#7d8cc0' : '#8f7cb0') : (ej ? '#3b4778' : '#5e4f7a')) + '" stroke="' + (all === "most" ? "#e0417a" : "#3d3060") + '" stroke-width="' + (all === "most" ? 4 : 2.6) + '"/>';
  if (eg) s += '<rect x="-128" y="-46" width="256" height="88" rx="16" fill="url(#ta-mez)" opacity=".55" class="ta-ragyog" pointer-events="none"/>';
  s += '<path d="M-124 -8H124" stroke="' + (eg ? '#d9b48a' : '#4a3d68') + '" stroke-width="2" opacity=".7"/>';   /* a polc-vonal: fönt a bútor, lent a kövek */
  var b = cslButor(ej ? (i + 2) % 4 : i, lepes, eg);   /* 🌙 Csillagpadlás: a bútorok szobát cserélnek */
  if (ej) b = '<g transform="scale(-1 1)" filter="url(#ta-kek)">' + b + '</g>';   /* 🌙 Csillagpadlás: tükrözve, más színben */
  s += '<g' + (lukt ? ' class="ta-lukt"' : '') + '>' + b + '</g>';
  [-76, 0, 78].forEach(function (hx, j) {
    var v = tart[j];
    s += '<g' + (helyAttr ? helyAttr(j) : '') + ' transform="translate(' + hx + ' 14)"><path d="M-24 0Q-25 -18 0 -19Q25 -19 24 0Q25 18 0 19Q-24 19 -24 0Z" fill="#fff" fill-opacity="' + (v === "?" ? .9 : eg ? .5 : .28) + '" stroke="' + (v === "?" ? "#e0417a" : "#fff3c4") + '" stroke-width="' + (v === "?" ? 2.6 : 1.6) + '"' + (v === "?" ? '' : ' stroke-dasharray="4 3"') + '/>' +
      (v === "?" ? '<text y="8" text-anchor="middle" font-size="22" ' + KF_FR + ' fill="#e0417a">?</text>' : '') + '</g>';
    if (typeof v === "number") s += kfKavics(hx, 14, v, 1, kavicsAttr ? kavicsAttr(j) : '');
  });
  s += '<text x="-38" y="23" text-anchor="middle" font-size="26" ' + KF_FR + ' fill="' + (eg ? '#4a3b7a' : '#fff3c4') + '">' + CS_JEL[i] + '</text><text x="39" y="23" text-anchor="middle" font-size="26" ' + KF_FR + ' fill="' + (eg ? '#4a3b7a' : '#fff3c4') + '">=</text>';
  return s + '</g>';
}
function csHazRajz(JL) { return cslHaz(JL); }
function csAblakokRajz(JL) {
  var K = csK(), st = JL.st, x = JL.f.cs, s = '', n = cslLakott(), ej = n >= 8;
  var uj = JL.csMind && !ej ? n : -1, nLat = uj >= 0 ? n + 1 : n;   /* a pálya végén a most járó lépés is látszik, és lüktet */
  st.ab.forEach(function (a, i) {
    var rak = x.mod === "rak" && !st.kesz[i] && !JL.lezart;
    var tart = a.map(function (v) { return v == null && st.beir && !st.kesz[i] ? "?" : v; });
    var all = st.kesz[i] || JL.csMind ? "jo" : st.csaladFeny ? "csalad" : x.mod === "beir" && i === x.ablak ? "most" : "";
    if (x.mod === "kosar" || (x.mod === "beir" && i > x.ablak && !st.kesz[i])) tart = [null, null, null];   /* ami még nem soros, az üres */
    if (JL.csFel || JL.csMind) tart = [null, null, null];   /* a család fölszállt: a szobák kiürülnek */
    var lepes = ej ? 2 : (nLat > i ? 1 : 0) + (nLat > 4 + i ? 1 : 0);
    s += cslSzoba(i, K.ablak[i][0], K.ablak[i][1], K.am, tart, all,
      function (j) { return rak ? ' class="jl-hely" data-hely="a-' + i + '-' + j + '"' : ''; },
      function (j) { return rak ? ' class="jl-fog" data-fog="w-' + i + '-' + j + '" data-m="' + K.am + '"' : ''; }, lepes, ej, uj >= 0 && uj % 4 === i);
  });
  if (JL.csGyuru) { var P0 = K.lp; s += taGyuru(P0.ablak[0], P0.ablak[1], P0.ablak[2] + 22); }
  return s;
}
function csKupacRajz(JL) {
  var K = csK(), st = JL.st, x = JL.f.cs, s = '', cs = st.cs;
  if (x.mod === "kosar") {   /* 🧺🧺 két kosár, mindegyikben három kavics: egyet-egyet választ (koppintás: kiemelődik) */
    var kk = K.kk;
    ["a", "b"].forEach(function (k, ki) {
      var sor = st.kosar[k], val = st.kosar[k === "a" ? "va" : "vb"];
      if (kk.sor) s += kfKosar(kk.x[2] + 46, kk.y[ki] + 28, 60, '');
      else s += kfKosar(kk.x[ki], kk.kosarY, kk.kosarW, '');
      sor.forEach(function (n, i) {
        var p = kk.sor ? [kk.x[i], kk.y[ki]] : [kk.x[ki], kk.y[i]];
        s += kfKavics(p[0], p[1], n, kk.m, ' class="cs-valaszt" data-k="' + k + '" data-i="' + i + '"', val === i ? "fenyes" : val != null ? "halvany" : "");
      });
    });
    return s;
  }
  if (x.mod === "beir" || !cs) return s;
  var lista = st.kakukkKi ? cs.kavicsok.filter(function (n) { return n !== cs.kakukk; }) : cs.kavicsok;
  lista.forEach(function (n, i) {
    var p = K.kupac(i, lista.length);
    s += kfKavics(p[0], p[1], n, K.km, JL.lezart ? '' : ' class="jl-fog" data-fog="k-' + n + '" data-m="' + K.km + '"', JL.seg >= 1 && st.kakukkKi && n === cs.z ? "fenyes" : "");
  });
  if (cs.kakukk != null) {   /* 🥚 a kakukktojás kosara: ide teszi, amelyik nem lakik itt */
    s += kfKosar(K.kosar[0], K.kosar[1], K.kosar[2], st.kakukkKi ? '' : 'nem lakik itt', st.kakukkKi ? '' : ' class="jl-hely" data-hely="kosar"');
    if (st.kakukkKi) s += kfKavics(K.kosar[0], K.kosar[1] - 30, cs.kakukk, K.km * .8, '', '');
  }
  return s;
}

/* ═════════════════ JÁTÉKMENET ═════════════════ */
/* 🥚 a kosárba tett kavics: a kakukk → kint van (nem jár érte semmi); családtag → hiba a pult naplójában (a tény-motorba nem kerül),
   és a kép felel: a család ablakai halványan kigyúlnak, a kavics visszamegy */
function csKakukk(n) {
  var st = JL.st, cs = st.cs, f = JL.f;
  if (n === cs.kakukk) {
    st.kakukkKi = true; J.probak = 0; JL.seg = 0;
    hangCsilla(); csFelirat(csRakKerdes(st)); jlRajz();
    jlSzol("Igen, " + csAz(n) + " nem lakik itt! Most jöhetnek az ablakok.");
    return;
  }
  rosszValaszKonyvel({ naplo: { tipus: "kakukk", kerdes: "kakukk: " + cs.kavicsok.join(", "), forma: "c" } }, "kosárba: " + n);
  st.csaladFeny = true; jlRajz();
  jlSzol(csAz(n).charAt(0).toUpperCase() + csAz(n).slice(1) + " ide tartozik, a családhoz. Keresd azt, amelyik nem!", true);
  setTimeout(function () { if (JL && JL.f === f) { st.csaladFeny = false; jlRajz(); } }, window.__UC_GYORS ? 0 : 1400);
  ment();
}
/* egy tele ablak: jó → kigyúl (egy ablak = egy feladat) · ugyanaz az alak, ami már világít → kigurul, nem hiba · rossz → hiba-lépcső */
function csAblakNez(i) {
  var st = JL.st, a = st.ab[i];
  if (a.some(function (v) { return v == null; })) return;
  var keszek = [];
  st.kesz.forEach(function (k, j) { if (k && CS_JEL[j] === CS_JEL[i]) keszek.push([st.ab[j][0], CS_JEL[j], st.ab[j][1], st.ab[j][2]]); });
  var e = csaladAblakEll(st.cs, a[0], CS_JEL[i] === "+" ? "+" : "-", a[1], a[2], keszek.map(function (w) { return [w[0], w[1] === "+" ? "+" : "-", w[2], w[3]]; }));
  if (e.jo) {
    st.kesz[i] = true; hangCsilla();
    jlJo(csAblakSzoveg(a, i), csNaplo(a[0], CS_JEL[i], a[1]), st.kesz.every(Boolean) ? csUnnep : null);
    return;
  }
  if (e.ok === "megvan") { csKigurul(i, "Ez már világít egy másik ablakban. Fordítsd meg!"); return; }
  var c = st.cs, w = CS_JEL[i] === "+" ? csNaplo(c.x, "+", c.y) : csNaplo(c.z, "−", c.x);
  jlRossz(csAblakSzoveg(a, i), w);
  if (JL.seg >= 2) { csKigurul(i, "", function () { csLepesenkent(i); }); return; }
  csKigurul(i, "Ez így nem igaz. Melyik az egész?");
}
/* a kavicsok megrázkódnak, és kigurulnak (az ablak sötét marad) */
function csKigurul(i, mondat, utana) {
  var f = JL.f;
  [].forEach.call(JL.svg.querySelectorAll('.jl-fog[data-fog^="w-' + i + '-"] .kf-ic'), function (x) {
    if (x.animate && !lkCsokkent()) x.animate([{ transform: "translateX(0)" }, { transform: "translateX(6px)" }, { transform: "translateX(-6px)" }, { transform: "translateX(0)" }], { duration: 260, iterations: 2 });
  });
  JL.lezart = true;
  if (mondat) jlSzol(mondat, true);
  setTimeout(function () {
    if (!JL || JL.f !== f) return;
    JL.lezart = false; JL.st.ab[i] = [null, null, null];
    if (utana) utana(); else jlRajz();
  }, lkCsokkent() ? 0 : 620);
}
/* 2. hibától: az egész és egy rész a helyére ül; a hang elmondja; az utolsót a gyerek teszi be */
function csLepesenkent(i) {
  var st = JL.st, h = csJoHarmas(st, i), egesz = st.cs.z;
  if (CS_JEL[i] === "+") { st.ab[i] = [h[0], null, h[2]]; }
  else { st.ab[i] = [h[0], h[1], null]; }
  jlRajz();
  var resz = CS_JEL[i] === "+" ? h[0] : h[1], mondat = "Az egész " + csAz(egesz) + ". Bent van " + csAz(resz) + " is. Melyik kavics hiányzik még?";
  jlSzol(mondat, true);
}
/* a ház kész (mind a 4 szoba világít): a család 3 holdköve a csigalépcsőn fölszáll a padlásra, és ott csillag-háromszög lesz.
   Az utolsó állomáson utána a pálya vége: „Koppints a tetőablakra!” (cslVege). A kerülővel lezárt állomás csillaga is megjelenik
   (a padlás a J.allomasIdx-ből rajzol), csak a repülés marad el. */
function csUnnep(tovabb) {
  var L = JL, f = L.f, P0 = csK().lp, k = Math.min(4, Math.max(0, J.allomasIdx - 1)), cel = P0.hely[k];
  hangCsilla(); csFelirat("\u00a0");   /* a régi kérdés („Még egy ablak sötét.”) ne maradjon kint */
  var g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.innerHTML = cslHoldko(-14, 6, 9, CSL_KO[k]) + cslHoldko(14, 6, 9, CSL_KO[(k + 1) % 5]) + cslHoldko(0, -12, 11, CSL_KO[(k + 2) % 5]);
  g.setAttribute("pointer-events", "none");
  L.svg.appendChild(g);
  var tov = function () { if (JL === L && JL.f === f) tovabb(); };
  var utana = function () {
    if (JL !== L) return;
    L.csFel = true; jlRajz();
    if (taUtolso()) cslVege(L, tov); else setTimeout(tov, taVar_ms(700));
  };
  var fent = P0.lepcso ? [P0.indul[0], P0.lepcso[1] + 6] : null;   /* széles képen előbb föl a lépcsőn, aztán a padlásra */
  taRepit(g, P0.indul, fent || cel, fent ? 900 : 1300, fent ? 0 : 40, function () {
    if (!fent) { utana(); return; }
    taRepit(g, fent, cel, 700, 26, utana);
  });
}
/* 🪟 a pálya vége: koppintás a tetőablakra → kinyílik, a csillagok kiszállnak, mind a 4 szoba felgyúl, és ami most járt, lüktet.
   Felirat nélkül (csak a „Koppints…” kérés), 1,5 mp múlva tovább. A 8. lépés után: „Kinyílt a Csillagpadlás!” */
function cslVege(L, tov) {
  var P0 = csK().lp, n = cslLakott();
  csFelirat("Koppints a tetőablakra!"); mondd("Koppints a tetőablakra!");
  L.csGyuru = true; jlRajz();
  taVar(P0.ablak[0], P0.ablak[1], P0.ablak[2] + 34, function () {
    if (JL !== L) return;
    L.csGyuru = false; hangCsilla(); csFelirat("\u00a0");
    [].forEach.call(L.svg.querySelectorAll(".csl-csillag"), function (c) {   /* a csillag-háromszögek kiszállnak az ablakon */
      if (c.animate && !lkCsokkent() && !window.__UC_GYORS) c.animate([{ transform: "translate(0px,0px)", opacity: 1 }, { transform: "translate(0px,-90px)", opacity: 0 }], { duration: 900, fill: "forwards" });
    });
    setTimeout(function () {
      if (JL !== L) return;
      L.csNyit = true; L.csMind = true; jlRajz();
      csFelirat("\u00a0");
      setTimeout(function () {
        if (JL !== L) return;
        if (n === 7) { csFelirat("Kinyílt a Csillagpadlás!"); mondd("Kinyílt a Csillagpadlás!"); setTimeout(tov, taVar_ms(1800)); return; }
        tov();
      }, taVar_ms(1500));
    }, taVar_ms(700));
  });
}
