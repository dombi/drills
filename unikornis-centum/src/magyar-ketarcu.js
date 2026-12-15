/* ============ 6j4l) 💎 KÉTARCÚ KRISTÁLY — az első magyar pálya (1. kód-kör: F1–F3, 1–2. fok, 2026-12-15) ============
   Tervlap: terv/ketarcu-kristaly-tervlap.html (✅ D1–D6) · rajzterv: terv/ketarcu-kristaly-rajzterv.html · szavak: szavak-ketarcu.js ·
   a terem és a tárgyak: ketarcu-terem.js (ott a kz-rajzkészlet is).
   Egy szó = kétarcú kristály. Három forma, mind EGY koppintás a három kristálylap egyikére:
     F1 arc   — nagy lap: az egyik arc egyik mondata; „Melyikben mást jelent?” (a két csali ugyanaz az arc, más mondattal)
     F2 szo   — két jelentés (az elején segítő mondattal), köztük a „?” kristály; „Melyik szó jelenti ezt is, azt is?”
     F3 hiany — két mondat közös hiánnyal; „Melyik szó illik mindkét helyre?” (a rag ki van írva)
   Jó válasz: „Igaz!”, a nagy kristály megfordul (nincs magyarázat). 1. hiba: a választott lap megfordul, és megmondja, mi a baj, a jó
   halványan lüktet. 2. hiba: kis képek a lapok sarkában (10 szónál), illetve a jelentés / egy mondat a lapon.
   LEJTŐ (D3): mindenki az 1. fokon kezd; 3 jó egymás után (elsőre) → 2. fok; vissza nem lép; a fok sehol nem látszik. Az 1. fokon F1 és F2
   jön, a 2.-tól F3 is. Az elrontott szó később (legalább 2 feladat múlva) MÁS formában visszajön.
   Mentés: P().ketarcu = { fok, sor, lat: { szó: hányszor találta meg }, vissza: [{ szo, forma }] }. Eredeti felvételi tétel nincs benne. */

VS_SZIN.ketarcu1 = { teto: "#d9cbe6", csik: "#fff", sotet: "#7a5fc0", cimer: "💎" };
VS_SZIN.ketarcu2 = { teto: "#cfe6f2", csik: "#fff", sotet: "#5687c2", cimer: "💎" };
VS_SZIN.ketarcu3 = { teto: "#f6c4d2", csik: "#fff", sotet: "#c46b9b", cimer: "💎" };
VS_SZIN.ketarcu4 = { teto: "#cdeee8", csik: "#fff", sotet: "#4a9f96", cimer: "💎" };

var KC_KERDES = { arc: "Melyikben mást jelent?", szo: "Melyik szó jelenti ezt is, azt is?", hiany: "Melyik szó illik mindkét helyre?" };
var KC_FOK_MAX = 2;   /* a 3–4. fok a 2. kód-körben jön */
var KC_IKON = { "fül": "ful", "egér": "eger", "nyelv": "nyelv", "toll": "toll", "levél": "level", "körte": "korte", "korona": "korona", "vár": "var", "ég": "eg", "szem": "szem" };

function kcAll() {
  var p = P(), a = p.ketarcu; if (!a || typeof a !== "object") a = p.ketarcu = {};
  if (!(a.fok >= 1)) a.fok = 1;
  if (!(a.sor >= 0)) a.sor = 0;
  if (!a.lat || typeof a.lat !== "object") a.lat = {};
  if (!Array.isArray(a.vissza)) a.vissza = [];
  return a;
}
function kcSzo(szo) { return KETARCU_SZAVAK.filter(function (s) { return s.szo === szo; })[0]; }

/* ═════════════════ A FELADAT ═════════════════ */
/* a következő szó: előbb egy régebben elrontott (más formában), aztán a fok legkevesebbszer látott szavai; egy pályán belül nem ismétlődik */
function kcValaszt(forma) {
  var a = kcAll(), volt = J.kcVolt || (J.kcVolt = []), v, i;
  for (i = 0; i < a.vissza.length; i++) {
    v = a.vissza[i];
    if (volt.slice(-2).indexOf(v.szo) < 0 && v.forma !== forma && kcSzo(v.szo)) { volt.push(v.szo); return kcSzo(v.szo); }
  }
  var fr = function (s) { return volt.indexOf(s.szo) < 0; };
  var T = KETARCU_SZAVAK.filter(function (s) { return s.fok === a.fok && fr(s); });
  if (!T.length) T = KETARCU_SZAVAK.filter(function (s) { return s.fok <= a.fok && fr(s); });
  if (!T.length) { J.kcVolt = volt = volt.slice(-3); T = KETARCU_SZAVAK.filter(function (s) { return s.fok <= a.fok && fr(s); }); }
  var min = Math.min.apply(null, T.map(function (s) { return a.lat[s.szo] || 0; }));
  T = T.filter(function (s) { return (a.lat[s.szo] || 0) === min; });
  var s = T[veletlen(0, T.length - 1)]; volt.push(s.szo); return s;
}
GEN.ketarcu = function (cfg) {
  var a = kcAll(), forma = cfg.forma || "vegyes";
  if (forma === "vegyes") { var F = a.fok >= 2 ? ["arc", "szo", "hiany"] : ["arc", "szo"]; F = F.filter(function (f) { return f !== J.kcForma; }); forma = F[veletlen(0, F.length - 1)]; }
  if (forma === "hiany" && a.fok < 2) forma = "szo";
  J.kcForma = forma;
  var s = kcValaszt(forma), A = veletlen(0, 1), x = { szo: s.szo, forma: forma, A: A, tilt: {}, rossz: null, seg: 0, fazis: "ir" }, f;
  if (forma === "arc") {
    var ua = keverTomb([0, 1, 2]), jo = s.arc[1 - A].pelda[veletlen(0, 2)];
    x.fo = s.arc[A].pelda[ua[0]]; x.jo = jo;
    x.lapok = keverTomb([jo, s.arc[A].pelda[ua[1]], s.arc[A].pelda[ua[2]]]);
  } else {
    x.csali = forma === "hiany" ? s.csali3 : s.csali; x.jo = s.szo;
    x.segit = !!cfg.segit;
    x.lapok = keverTomb([s.szo].concat(x.csali));
  }
  var tiszta = function (t) { return t.replace(/\*/g, ""); }, k = KC_KERDES[forma];
  f = forma === "arc" ? k + " " + tiszta(x.fo) : forma === "szo" ? k + " " + s.arc[0].jel + "; " + s.arc[1].jel + "." : k;
  return { csalad: "jelenet", jelenet: "ketarcu", kc: x, kartyaHTML: '<span class="bk-kerdes">' + k + '</span>', szoveg: k, felolvas: f,
           helyes: tiszta(x.jo), joKiir: s.szo, keplet: k + " (" + s.szo + ")", tipp: "", naplo: { tipus: "ketarcu", kerdes: s.szo + " · " + forma, forma: "j" } };
};

/* ═════════════════ SZÖVEG A KRISTÁLYLAPON ═════════════════ */
/* sorokra törve, középre; *kiemelt* szó vastag, színes. A betű a legnagyobb, amivel a szöveg legfeljebb `sor` sorba fér. */
function kcTor(t, w, fs) {
  var S = [], s = "", hossz = function (x) { return x.replace(/\*/g, "").length * fs * .53; };
  t.split(" ").forEach(function (z) { if (s && hossz(s + " " + z) > w) { S.push(s); s = z; } else s = s ? s + " " + z : z; });
  S.push(s); return hossz(S.reduce(function (a, b) { return hossz(a) > hossz(b) ? a : b; })) > w ? S.concat([null, null, null]) : S;   /* egy túl hosszú szó: kisebb betű kell */
}
function kcSzoveg(t, o) {
  var fs = o.fs, S = kcTor(t, o.w, fs), lh, s = "";
  while (fs > 12 && S.length > (o.sor || 2)) { fs--; S = kcTor(t, o.w, fs); }
  lh = fs * 1.22; S = S.filter(function (x) { return x; });
  S.forEach(function (r, i) {
    s += '<text x="0" y="' + pcF((o.y || 0) + (i - (S.length - 1) / 2) * lh + fs * .34) + '" font-size="' + fs + '" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="' + (o.vastag || 500) + '" fill="' + (o.szin || "#3a2f4e") + '">' +
      r.split("*").map(function (d, j) { return j % 2 ? '<tspan font-weight="700" fill="' + (o.kiem || KZ_SZIN.lila[2]) + '">' + d + '</tspan>' : d; }).join("") + '</text>';
  });
  return s;
}
function kcHiany(t, szo) { return t.replace(/(\S*)___([^\s.,:;!?”]*)/, szo ? "$1*" + szo + "$2*" : "$1____$2"); }
function kcFelirat(x, y, t, fs) {
  var w = t.length * fs * .56 + 34;
  return '<g transform="translate(' + x + ' ' + y + ')"><rect x="' + pcF(-w / 2) + '" y="' + pcF(-fs * 1.02) + '" width="' + pcF(w) + '" height="' + pcF(fs * 2.04) + '" rx="' + pcF(fs * 1.02) + '" fill="#fff" opacity=".96" stroke="#c9a8e6" stroke-width="1.6"/>' + kcSzoveg(t, { fs: fs, w: 999, vastag: 600 }) + '</g>';
}
function kcIkon(x, y, n, sz) { return '<g class="kz-be" transform="translate(' + x + ' ' + y + ')"><circle r="21" fill="#fff" stroke="' + KZ_SZIN[sz][1] + '" stroke-width="2.6"/><g transform="scale(.74)">' + kzIK(n) + '</g></g>'; }
/* egy lap; fordul: { sz, t } a másik arca (egyszer megfordul, és úgy marad) */
function kcLap(x, y, w, h, sz, t, o) {
  o = o || {};
  var b = '<g class="kz-lap-a">' + kzLapTest(w, h, sz) + t + '</g>';
  if (o.fordul) b = '<g class="kz-fordit"><g class="kz-arcA">' + kzLapTest(w, h, sz) + t + '</g><g class="kz-arcB">' + kzLapTest(w, h, o.fordul.sz) + o.fordul.t + '</g></g>';
  return '<ellipse cx="' + x + '" cy="' + pcF(y + h / 2 + 9) + '" rx="' + pcF(w * .36) + '" ry="4" fill="' + KZ_OL + '" opacity=".12"/>' +
    '<g transform="translate(' + x + ' ' + y + ')"' + (o.attr || "") + '><g class="' + (o.cls || "") + '">' + b + '</g></g>';
}

/* ═════════════════ A KÉP ═════════════════ */
var KC_ELR = {
  teljes: { vb: "0 0 800 326", fo: [400, 62, 660, 116], foFs: 27, kerdFs: 18, arcH: 88, arcW: 252, lap: [[134, 260], [400, 260], [666, 260]], szoW: 206, szoH: 64,
            jel: [[130, 104], [670, 104]], jelW: 240, jelH: 106, jelFs: 23, kri: [400, 200, 144, 94], kerd: [400, 22], csik: ["M250 104 Q300 102 350 134", "M550 104 Q500 102 450 134"] },
  keskeny: { vb: "0 0 360 448", fo: [180, 78, 350, 146], foFs: 22, kerdFs: 16, arcH: 78, arcW: 346, lap: [[180, 210], [180, 302], [180, 394]], szoW: 300, szoH: 58,
             szoLap: [[180, 268], [180, 338], [180, 408]], jel: [[90, 88], [270, 88]], jelW: 172, jelH: 92, jelFs: 18, kri: [180, 226, 92, 62], kerd: [180, 20], csik: ["M100 138 Q112 176 144 184", "M260 138 Q248 176 216 184"] } };
function kcRajz(JL) {
  var K = KC_ELR[JL.keskeny ? "keskeny" : "teljes"], x = JL.f.kc, S = kcSzo(x.szo), ik = KC_IKON[x.szo], jo = x.fazis === "jo", seg2 = x.seg >= 2 && !jo, s = KZ_DEFS, A = x.A, B = 1 - A;
  var kerd = jo ? "Igaz!" : KC_KERDES[x.forma], arcNev = ["A", "B"], rossz = x.rossz, hibas = rossz != null ? x.lapok[rossz] : null, kozep = K.fo;
  if (jo) s += kzFenyfolt(kozep[0], kozep[1] + 20, kozep[2] * .56, "rozsa");
  if (x.forma === "arc") {
    var fej = function () { return kcSzoveg(kerd, { fs: jo ? K.kerdFs + 6 : K.kerdFs, w: 999, y: -K.fo[3] * .31, szin: jo ? "#8a4fc0" : "#7a6a92", vastag: jo ? 700 : 600 }); };
    var foT = fej() + kcSzoveg(x.fo, { fs: K.foFs, w: K.fo[2] - 56, y: seg2 ? 2 : K.fo[3] * .12 }) + (seg2 ? kcSzoveg(kcHiany(S.arc[A].hiany, x.szo), { fs: K.kerdFs - 1, w: K.fo[2] - 60, y: K.fo[3] * .34, szin: "#6b5f80" }) : "");
    s += kcLap(K.fo[0], K.fo[1], K.fo[2], K.fo[3], "lila", foT, jo ? { fordul: { sz: "rozsa", t: fej() + kcSzoveg(x.jo, { fs: K.foFs, w: K.fo[2] - 56, y: K.fo[3] * .12, kiem: KZ_SZIN.rozsa[2] }) } } : {});
    if (seg2 && ik) s += kcIkon(K.fo[0] + K.fo[2] / 2 - 26, K.fo[1] - K.fo[3] / 2 + 14, ik + arcNev[A], "lila");
  } else if (x.forma === "szo") {
    s += kcFelirat(K.kerd[0], K.kerd[1], kerd, jo ? K.kerdFs + 3 : K.kerdFs);
    [0, 1].forEach(function (i) {
      var R = K.jel[i], sz = i ? "rozsa" : "lila", a = S.arc[i], al = seg2 && !x.segit ? a.segit : seg2 ? kcHiany(a.hiany) : x.segit ? a.segit : "";
      if (hibas && x.csali[i] === hibas) s += kzFenyfolt(R[0], R[1], K.jelW * .72, "arany");
      s += kcLap(R[0], R[1], K.jelW, K.jelH, sz, kcSzoveg(a.jel, { fs: K.jelFs, w: K.jelW - 36, y: al ? -K.jelH * .17 : 0, vastag: 600 }) + (al ? kcSzoveg(al, { fs: JL.keskeny ? 14 : 16, w: K.jelW - 34, y: K.jelH * .23, szin: "#6b5f80" }) : ""));
      s += '<path d="' + K.csik[i] + '" fill="none" stroke="' + KZ_SZIN[sz][1] + '" stroke-width="8" stroke-linecap="round" class="kz-lukt"/><path d="' + K.csik[i] + '" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>';
      if (seg2 && ik) s += kcIkon(R[0] + (i ? 1 : -1) * (K.jelW / 2 - 20), R[1] - K.jelH / 2 + 2, ik + arcNev[i], sz);
    });
    var C = K.kri, felir = function (al, mit) { return '<g transform="translate(' + pcF(-C[3] * .12) + ' ' + pcF(-C[2] * .42) + ')">' + kcSzoveg(mit, { fs: Math.round(C[3] * (mit === "?" ? .5 : .34)), w: C[3] * .84, sor: 1, vastag: 700, szin: KZ_OL }) + '</g>'; };
    s += kzFenyfolt(C[0], C[1] - C[2] * .45, C[3] * .9, jo ? "rozsa" : "lila") + '<ellipse cx="' + C[0] + '" cy="' + C[1] + '" rx="' + pcF(C[3] * .55) + '" ry="7" fill="' + KZ_OL + '" opacity=".14"/><g transform="translate(' + C[0] + ' ' + C[1] + ')">';
    s += jo ? '<g class="kz-fordit"><g class="kz-arcA">' + kzKetarcuTest(C[2], C[3], "lila", "rozsa") + felir(0, x.szo) + '</g><g class="kz-arcB">' + kzKetarcuTest(C[2], C[3], "rozsa", "lila") + felir(1, x.szo) + '</g></g>' : kzKetarcuTest(C[2], C[3], "lila", "rozsa") + felir(0, "?");
    s += '</g>';
  } else {
    var ket = function (k) {
      return [0, 1].map(function (i) {
        var be = jo ? x.szo : hibas && x.csali[i] === hibas ? hibas : null, y = K.fo[3] * (i ? .29 : -.04);
        return kcSzoveg(kcHiany(S.arc[i].hiany, be), { fs: JL.keskeny ? 18 : 24, w: K.fo[2] - (seg2 && ik ? 120 : 52), sor: JL.keskeny ? 2 : 1, y: y, kiem: k });
      }).join("");
    }, fe = kcSzoveg(kerd, { fs: jo ? K.kerdFs + 6 : K.kerdFs, w: 999, y: -K.fo[3] * .34, szin: jo ? "#8a4fc0" : "#7a6a92", vastag: jo ? 700 : 600 });
    s += kcLap(K.fo[0], K.fo[1], K.fo[2], K.fo[3], "lila", fe + ket(KZ_SZIN.lila[2]), jo ? { fordul: { sz: "rozsa", t: fe + ket(KZ_SZIN.rozsa[2]) } } : {});
    if (seg2) [0, 1].forEach(function (i) {
      var px = K.fo[0] + K.fo[2] / 2 - 18, py = K.fo[1] + K.fo[3] * (i ? .29 : -.04);
      if (ik) s += kcIkon(px, py, ik + arcNev[i], i ? "rozsa" : "lila");
    });
  }
  /* a három válaszlap: EGYFORMA kék (a szín nem árul el semmit) */
  var L = x.forma === "arc" ? K.lap : K.szoLap || K.lap, w = x.forma === "arc" ? K.arcW : K.szoW, h = x.forma === "arc" ? K.arcH : K.szoH;
  x.lapok.forEach(function (t, i) {
    var joLap = t === x.jo, o = { attr: ' class="kz-lap' + (x.tilt[i] && rossz !== i ? " kz-halvany" : "") + '" data-i="' + i + '"', cls: "" };
    var tt = kcSzoveg(t, x.forma === "arc" ? { fs: JL.keskeny ? 20 : 21, w: w - 34, kiem: KZ_SZIN.kek[2] } : { fs: JL.keskeny ? 24 : 28, w: w - 40, sor: 1, vastag: 600 });
    if (jo && joLap) s += kzFenyfolt(L[i][0], L[i][1], w * .62, "arany");
    if (joLap && !jo && x.seg >= 1) o.cls = "kz-sejt";
    if (rossz === i) o.fordul = { sz: "lila", t: kcSzoveg(x.forma === "arc" ? "Ez ugyanaz az arc." : "Csak az egyik illik.", { fs: x.forma === "arc" ? 22 : 19, w: w - 30 }) };
    s += kcLap(L[i][0], L[i][1], w, h, "kek", tt, o);
    if (seg2 && ik && x.forma === "arc" && rossz !== i) s += kcIkon(L[i][0] + w / 2 - 22, L[i][1] - h / 2 + 4, ik + arcNev[joLap ? B : A], joLap ? "rozsa" : "lila");
  });
  return s;
}

/* ═════════════════ A MENET ═════════════════ */
/* ms múlva, vagy fél mp után koppintásra / Enterre tovább (minden mondat elolvasható, de nem kell megvárni) */
function kcVar(f, ms, k) {
  var kesz = false, r = $("kepernyo-jatek"), ki = function () { if (kesz) return; kesz = true; r.removeEventListener("click", ki); document.removeEventListener("keydown", bill); clearTimeout(t); if (JL && JL.f === f) k(); };
  var bill = function (e) { if (e.key === "Enter" && !e.repeat) { e.preventDefault(); ki(); } }, t = setTimeout(ki, window.__UC_GYORS ? 0 : ms);
  setTimeout(function () { if (!kesz) { r.addEventListener("click", ki); document.addEventListener("keydown", bill); } }, 500);
}
function kcValasz(JL, i) {
  var f = JL.f, x = f.kc, a = kcAll(), t = x.lapok[i];
  if (x.fazis !== "ir" || x.tilt[i]) return;
  if (t === x.jo) {
    var elsore = !J.probak;
    x.fazis = "jo"; x.rossz = null;
    a.lat[x.szo] = (a.lat[x.szo] || 0) + 1;
    a.vissza = a.vissza.filter(function (v) { return v.szo !== x.szo || v.forma === x.forma; });   /* más formában megoldotta: kész */
    if (elsore) { a.sor++; if (a.sor >= 3 && a.fok < KC_FOK_MAX) { a.fok++; a.sor = 0; } } else a.sor = 0;
    var v = $("visszajelzes"); if (v) { v.className = "visszajelzes"; v.textContent = ""; }
    hangCsilla(); mondd("Igaz!");
    var allVege = taModE() && taAllomasVege();   /* a jó válasz pillanatában kell eldönteni (az értékelés lépteti a számlálót) */
    jlJo(x.szo, null, function (tovabb) {
      kcVar(f, x.forma === "szo" ? 1900 : 2900, allVege ? function () { JL.ckAll = true; if (taUtolso()) bhVege(JL, tovabb); else bhAllomas(JL, tovabb); } : tovabb);
    });
    return;
  }
  x.tilt[i] = true; x.rossz = i; JL.lezart = true;
  if (!a.vissza.some(function (v) { return v.szo === x.szo; })) { a.vissza.push({ szo: x.szo, forma: x.forma }); if (a.vissza.length > 12) a.vissza.shift(); }
  a.sor = 0;
  jlRossz(t.replace(/\*/g, ""), f.naplo);
  x.seg = JL.seg || 1;
  jlRajz();
  jlSzol(x.forma === "arc" ? "Ez ugyanaz az arc." : "Csak az egyik illik.", true);
  kcVar(f, 2300, function () { x.rossz = null; JL.lezart = false; jlRajz(); });
}
JELENETEK.ketarcu = {
  kep: function (JL) { return { vb: KC_ELR[JL.keskeny ? "keskeny" : "teljes"].vb, tabla: null, uni: [60, 360, .3] }; },
  indit: function (JL) { return bhBelep(JL, "ketarcu"); },
  utan: function (JL) { if (JL.uni) JL.uni.style.display = "none"; },   /* a varázsalak a terem saját rajzán áll */
  rajz: function (JL) { return bhRajz(JL, kcRajz(JL), "ketarcu"); },
  katt: function (JL, t) { var l = t.closest && t.closest(".kz-lap"); if (l) kcValasz(JL, +l.getAttribute("data-i")); },
  gepi: function (JL) {
    var x = JL.f.kc; if (x.fazis !== "ir") return { katt: [] };
    var n = x.lapok.indexOf(x.jo), r = [0, 1, 2].filter(function (i) { return i !== n && !x.tilt[i]; })[0];
    return { katt: ['#jl-svg .kz-lap[data-i="' + n + '"]'], rossz: r != null ? '#jl-svg .kz-lap[data-i="' + r + '"]' : null };
  }
};
