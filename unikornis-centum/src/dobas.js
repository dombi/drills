/* ============ 6j5d4) 🎯 DOBÁS — a Dupla kiszálló képe és menete (GEN.kiszallo + JELENETEK.kiszallo; 1. kód-kör, 2026-12-29 · 2. kód-kör: két nyíl, 3. kód-kör: előre bemondott dobások, 2027-01-01) ============
   Terv: terv/dupla-kiszallo-tervlap.html · kép: terv/celbadobo-stilusminta.html, -rajzterv.html (✅ mind). A számolás: kiszallo.js, a rajz: celbadobo-rajz.js (CB.dobas…),
   a hang: dobo-hang.js, a mini liget (a kész tárgyak): celbadobo.js.
   MIT CSINÁL A GYEREK: a kissárkány dob egy beállítót, a krétatáblán ott a maradék (a 4. lépcsőtől csak a kezdő szám és a dobás, a maradékot ő számolja ki); a gyerek a dupla gyűrűben rákoppint arra a számra, amelyiknek a duplája
   ennyi, és az unikornis szarva oda repíti a nyilat (a válasz maga a dobás; beírni csak a végigvezetés számoló kérdéseinél kell, 12-29). A krétatábla a darts-tábla JOBB oldalán lóg, minden adat ott van (pala()); az, hogy mennyit ér egy dobás, csak a bemutatóban áll össze (x.er). Pont 0 = kiszálló. Kevesebb: marad valami, onnan dob tovább. Több: „Besokallt!”,
   a dobás előtti szám áll vissza. Segítség: a 2. nem talált nyíl után egy kérdés, a 3. után (vagy a „Segíts!” második koppintására) közös végigvezetés,
   utána hasonló feladat egyedül. (A „Kipottyant a nyíl, mit dobott?” feladat 2027-01-01-jén kikerült: nem darts-szabály.)
   KÉT NYÍL (6–9. lépcső): x.db nyila van, x.nyil maradt; x.kor a kör eleji szám (x.kor0: amiből a táblán álló dobások indultak, x.elott: ugyanez a sárkány dobásánál), x.dobott a kör dobásai. Az első után a táblán a kör eleji szám és a dobás áll, a maradékot ő
   számolja ki. Ha elfogytak a nyilak (vagy a 6–7-en olyan szám maradt, amiből egy nyíllal nem lehet kiszállni), új kör jön onnan, ahol tart; besokallásnál a kör eleji szám áll vissza.
   A 8. lépcsőtől a gyűrűt is ő választja, a gyűrűkön ott a nevük. 🐝 A méhecske a 20-as szeleten ül: oda nem repül nyíl.
   ELŐRE BEMONDVA (10–13. lépcső): x.el a bemondott dobások helyei (null: még üres). A gyerek sorban a mezőkre koppint, a nevük a krétatáblára kerül egymás alá, kis nyíl rajzzal; semmi nem repül, amíg az utolsó
   nincs meg (vagy a terv ki nem ért nullára), akkor egymás után elrepülnek (elRepul). Ha nem jött ki, a terv ott marad: arra a sorra koppint, ahonnan újratervezné (onnantól kiürül). A 13.-on „Nem lehet” gomb is van.
   A kép két réteg: a mozdulatlan háttér egyszer képpé alakul (HAT), az élő réteget (nyilak, krétatábla, felirat) a db…-függvények írják, a kép többi része
   közben nem rajzolódik újra. Az állapot az L.f.ki-ben van: a jlRajz bármikor újra felépíti belőle a képet. */
(function () {
var PALYA = "kiszallo", HAZ = "celbadobo", KI = KISZALLO, KZ = KASTELY_KOZOS, KERDES = "Szállj ki! Melyik számnak a dupláját dobod? Koppints rá!", PARSZOR = 3;   /* az ismétlődő mondatok az első ennyi alkalommal hangzanak el (a producer, 12-29) */
var NS = "http://www.w3.org/2000/svg", H = CB.H, R = CB.R, TR = CB.TR;
["#f3a08f", "#a9d8c4", "#cdb8f0", "#ffdf8c"].forEach(function (c, i) { VS_SZIN[PALYA + (i + 1)] = { teto: c, csik: "#fff", sotet: "#6a4f7c", cimer: "🎯" }; });
function saj(s) { return CB.sajat(s, "jl-"); }   /* a színátmenetek a képen saját néven: a térkép és a szoba ugyanezeket az azonosítókat hordozza */

/* ═════════════════ A FELADAT ═════════════════ */
GEN.kiszallo = function () {
  var t = vtTar(PALYA), all = J.allomasIdx || 1, lep = darabLep(), T = t.testver && t.testver.r && t.testver.lep <= KI.lepMax() ? t.testver : null;
  var m = T || KI.uj(lep, J.kiVolt || [], lep === 3 && !(t.bem && t.bem.b) ? 50 : 0, J.kiMeh !== all);
  if (m.meh) J.kiMeh = all;   /* egy darabon belül legfeljebb egyszer jön a méhecske */
  var db = KI.nyilDb(m.lep), x = { m: m, r: m.r, kor: m.r, db: db, nyil: db, dobott: [], fazis: "indul", elott: m.kezd, kor0: m.r, mar: null, a: "", w: "", d: "", be: "", uz: "", rossz: 0, segFok: 0, ir: m.ir, ny: [], vez: null, bem: null, er: null, kesz: false };
  if (KI.LEP[m.lep].elore) x.el = ures(db);
  var cim = nemE(x) ? "Ki lehet szállni három nyíllal?" : "Szállj ki!";
  return { csalad: "jelenet", jelenet: PALYA, ki: x, kartyaHTML: '<span class="bk-kerdes">' + cim + '</span>', szoveg: cim, felolvas: x.el ? cim : KERDES, helyes: db > 1 ? m.r : m.r / 2, joKiir: "Igaz!", keplet: db > 1 ? String(m.r) : m.r + " → dupla " + m.r / 2, tipp: "",
    naplo: { tipus: PALYA, kerdes: "lépcső " + m.lep + ": " + m.kezd + " − " + KI.nev(m.d) + ", marad " + m.r + (m.meh ? ", méhecske a 20-ason" : "") + (m.nem ? ", nem lehet kiszállni" : ""), forma: "j" } };
};
function ures(n) { var l = []; while (l.length < n) l.push(null); return l; }
function nemE(x) { return !!KI.LEP[x.m.lep].nem && !x.lehet; }   /* 13. lépcső: „Nem lehet” is lehet a válasz (amíg ki nem derült, hogy lehet) */
/* a mostani darab lépcsője: új lépcső csak új darabnál, egyszerre egy (az is léphet, aki a három egymás utáni jót még akkor szerezte meg, amikor a következő lépcső zárva volt); játékonként legfeljebb egy darab jön régi lépcsőről */
function darabLep() {
  var t = vtTar(PALYA), max = KI.lepMax(), regi = +palyaFelulir(PALYA).regi || 0, terv = J.kiTerv || (J.kiTerv = vtTerv(t, 5, regi, regi >= 2 ? 2 : 1)), all = J.allomasIdx || 1;
  if (!J.kiLep || J.kiLep.all !== all) { if (t.sor >= KI.SORBAN && t.lep < max) t.var = true; vtLepjen(t); var rg = terv[Math.max(0, all - 1)] || 0; J.kiLep = { all: all, lep: rg && rg < t.lep ? rg : t.lep }; }
  return Math.min(KZ.probaLep() || J.kiLep.lep, max);
}
TA_DARAB[PALYA] = function () { return KI.darab(darabLep()); };   /* egy nyílnál 4, kettőnél 3, háromnál 2 feladat egy darabért (engine-logic.js kovAllomas) */

/* ═════════════════ A HÁTTÉR (egyszer kép készül belőle) ═════════════════ */
var KERET = { laptop: [-700, -420, 3000, 1820, 1.15], telefon: [-300, -300, 990, 1460, 2] };   /* a kép a látható részen túl is folytatódik; az utolsó: hányszoros felbontás */
var HAT = {};
function hatter(nez) {
  var h = HAT[nez], K = KERET[nez]; if (h) return h;
  h = HAT[nez] = { nyers: CB.dobasHat(nez, K), el: null };
  setTimeout(function () {
    try {
      var u = URL.createObjectURL(new Blob(['<svg xmlns="http://www.w3.org/2000/svg" width="' + K[2] * K[4] + '" height="' + K[3] * K[4] + '" viewBox="' + K.slice(0, 4).join(" ") + '"><defs>' + CB.defs() + "</defs>" + h.nyers + "</svg>"], { type: "image/svg+xml" })), k = new Image();
      k.onload = function () {
        var c = document.createElement("canvas"); c.width = K[2] * K[4]; c.height = K[3] * K[4]; c.getContext("2d").drawImage(k, 0, 0); URL.revokeObjectURL(u);
        c.toBlob(function (b) {
          if (!b) { elnyelt("dobas:hatter", new Error("a dobás háttere nem lett kép: " + nez)); return; }   /* marad a rajzolt háttér: szép, csak lassabb */
          var e = document.createElementNS(NS, "image"), cim = URL.createObjectURL(b), p = new Image();
          e.setAttribute("x", K[0]); e.setAttribute("y", K[1]); e.setAttribute("width", K[2]); e.setAttribute("height", K[3]); e.setAttribute("href", cim);
          p.onload = function () { h.el = e; if (JL && JL.db && JL.db.nez === nez) hatTesz(JL); }; p.src = cim;
        }, "image/webp", .92);
      };
      k.onerror = function () { URL.revokeObjectURL(u); elnyelt("dobas:hatter", new Error("a dobás hátterének rajza hibás: " + nez)); };
      k.src = u;
    } catch (e) { elnyelt("dobas:hatter", e); }
  }, 0);
  return h;
}
function hatTesz(L) { var g = q(L, "hat"), h = hatter(L.db.nez); if (!g) return; if (h.el) { g.textContent = ""; g.appendChild(h.el); } else g.innerHTML = saj(h.nyers); }   /* ugyanaz az elem költözik át: nem villan */

/* ═════════════════ AZ ÉLŐ RÉTEG ═════════════════ */
function q(L, n) { return L.svg.querySelector("#dob-" + n); }
function ird(L, n, s) { var g = q(L, n); if (g) g.innerHTML = saj(s); defs(L); }
var DEFDB = -1;
function defs(L) { var d = CB.defs(), g = q(L, "defs"); if (g && g._h !== d.length) { g._h = d.length; g.innerHTML = saj(d); } }   /* új szín született rajzolás közben */
function szoveg(cls, x, y, f, t, horg) { return '<text class="' + cls + '" x="' + R(x) + '" y="' + R(y) + '" font-size="' + R(f) + '"' + (horg ? ' style="text-anchor:' + horg + '"' : "") + ">" + t + "</text>"; }
function fer(t, f, w) { return Math.min(f, w / (String(t).length * .53)); }   /* ekkora betűvel fér ki */

/* a krétatábla: EGY tábla, minden adattal (a producer, 2027-01-01: „abban legyen minden adat, hogy hol álltam, mit dobott a sárkány vagy az unikornis… bal oldalt a krétatábla ne legyen”).
   Laptopon a jobb oldalon, felülről lefelé; telefonon a kép tetején, balról jobbra: honnan indult · „Dobások:” (a kis nyíl színe mutatja, ki dobta: a lángos a sárkányé, a lila az unikornisé) · mennyi maradt
   (x.mar; null: azt most a gyerek számolja ki) · mi a teendő (x.d, egy vagy két sor). Több nyílnál a kör saját dobásai. Besokallásnál ami nem számít, át van húzva (x.sok). Hogy egy dobás mennyit ér, nincs kiírva.
   Az előre bemondott dobásoknál (x.el) a terv sorai állnak itt, jel és részeredmény nélkül; egy sorra koppintva onnantól kiürül, és ha a terv tele van, de nem jött ki, a sorok lüktetnek.
   A végigvezetésnél: x.a a szám vagy a művelet, x.w a négyzet előtti szó */
function erNev(d) { return d[0] === "D" && d[1] === 25 ? "bull" : KI.GYN[d[0]] + " " + d[1]; }
function tervE(x) { return !!x.el && x.fazis !== "indul" && x.fazis !== "sark"; }
function uniE(d) { return d[0] === "u"; }
function sorai(x) {   /* vissza: [{ ki, d: [gyűrű, szám] vagy null (még üres hely), nem: áthúzva }] */
  if (tervE(x)) return x.el.filter(function (d) { return d || x.fazis === "jon"; }).map(function (d) { return { ki: "u", d: d }; });
  var l = elozm(x) || x.db > 1 && x.ny.some(uniE) ? x.ny.filter(uniE) : x.ny;
  return l.map(function (d, i) { return { ki: d[0], d: [d[1], d[2]], nem: !!x.sok && uniE(d) && (x.db > 1 || i === l.length - 1) }; });
}
/* több nyílnál a gyerek köre a sárkány dobása után indul: amíg a sárkány nyila a táblában áll, legfelül kicsiben ott van, honnan és mit dobott („140 · szimpla 19”), alatta pedig, hol áll most a gyerek */
function elozm(x) { var s = x.db > 1 && !x.vez && x.fazis !== "sark" && x.fazis !== "indul" && x.ny.filter(function (d) { return !uniE(d); })[0]; return s ? { n: String(x.elott), d: [s[1], s[2]] } : null; }
function honnan(x) { return tervE(x) ? x.m.r : elozm(x) && !x.dobott.length && !x.ny.some(uniE) ? x.r : x.db > 1 && x.ny.some(uniE) ? x.kor0 : x.ny.length || x.fazis === "indul" || x.fazis === "sark" ? x.elott : x.r; }
/* a végigvezetésnél az adatok helyén csak a mostani részcél áll (igaz), vagy minden adat kint van (hamis: amikor már maga a kiszálló dobás jön) */
function csakCel(x) { var S = x.vez && !x.el && x.vez.L[x.vez.i]; return !!S && (!x.ny.length || x.fazis === "jon" && !!(S.cel || S.paros)); }
function felSzam(X, y, cimke, n, f1, f2) { var a = cimke.length * f1 * .5, b = String(n).length * f2 * .56, k = X + (a - b) / 2; return szoveg("cb-kreta halk", k - 5, y + 1, f1, cimke, "end") + szoveg("cb-kreta", k + 5, y, f2, n, "start"); }
function vonal(d, t, o) { return '<path d="' + d + '" fill="none" stroke="#fdf8ec" stroke-width="' + t + '" stroke-linecap="round" opacity="' + o + '"/>'; }
function pala(L) {
  var x = L.f.ki, t = L.db.t, s = "", b = x.bem; if (!q(L, "pala")) return;
  if (b) {
    if (!t) s = szoveg("cb-kreta", 149, x.er ? 38 : 140, fer(b.s1, x.er ? 28 : 40, 256), b.s1);
    else if (!x.er) s = szoveg("cb-kreta", 183, 43, fer(b.s1, 29, 330), b.s1);
    else sorokra(b.s1, b.s1.length > 7 ? 2 : 1).forEach(function (r, i, l) { s += szoveg("cb-kreta", 78, 43 + (i - (l.length - 1) / 2) * 27, fer(r, 23, 118), r); });
  } else s = x.w ? szamol(x, t) : t ? adatTel(x) : adatLap(x);
  ird(L, "pala", s); ered(L);
}
function szamol(x, t) {   /* a végigvezetés számoló kérdése: a művelet és a négyzet, amibe ír */
  var D = t ? { x: 282, y: 22, w: 58, h: 42 } : { x: 171, y: 98, w: 92, h: 62 }, f = fer(x.w, t ? 25 : 37, t ? 96 : 128), bal = 270 - x.w.length * f * .53 - 10;
  return (t ? szoveg("cb-kreta", 14 + (bal - 14) / 2, 43, fer(x.a, 27, bal - 18), x.a) + szoveg("cb-kreta", 270, 43, f, x.w, "end") : szoveg("cb-kreta", 149, 58, fer(x.a, 46, 258), x.a) + szoveg("cb-kreta", 158, 130, f, x.w, "end")) +
    '<rect x="' + D.x + '" y="' + D.y + '" width="' + D.w + '" height="' + D.h + '" rx="9" fill="#fffaf0" stroke="#f3bf45" stroke-width="' + (t ? 3 : 4) + '"/>' +
    (x.be !== "" ? szoveg("cb-uz", D.x + D.w / 2, D.y + D.h / 2 + 1, t ? 27 : 39, x.be) : x.fazis === "jon" ? '<rect class="cb-kurzor" x="' + (D.x + D.w / 2 - 1.5) + '" y="' + R(D.y + D.h * .2) + '" width="3" height="' + R(D.h * .6) + '" fill="#6a55b8"/>' : "");
}
function adatLap(x) {
  var d = x.d || [], l = sorai(x), n = l.length, mar = n && x.mar !== null && !(tervE(x) && x.fazis === "jon"), vez = !!x.vez && !!x.el, e = elozm(x), s, fel = e ? 105 : 90;
  if (csakCel(x)) return szoveg("cb-kreta", 149, 96, fer(x.a, 54, 258), x.a) + d.map(function (r, i) { return szoveg("cb-kreta", 149, 186 + i * 44, fer(r, 34, 258), r); }).join("");
  s = vez && x.cel ? szoveg("cb-kreta", 149, 43, 48, x.a) : felSzam(149, e ? 61 : 43, n && !(tervE(x) && x.fazis === "jon") ? "Itt álltál:" : "Itt állsz:", vez ? x.a : honnan(x), e ? 23 : 24, e ? 41 : 48);
  if (e) { var nv = erNev(e.d), w1 = e.n.length * 11.5, x0 = 149 - (w1 + 44 + nv.length * 10.6) / 2; s += '<g class="cb-elozm">' + szoveg("cb-kreta halk", x0, 27, 20, e.n, "start") + H(x0 + w1 + 21, 20, 128, .24, CB.nyil("s")) + szoveg("cb-kreta halk", x0 + w1 + 40, 27, 20, nv, "start") + "</g>"; }
  if (n) { var m = Math.min(e ? 30 : 34, (192 - fel) / n); s += szoveg("cb-kreta halk", 149, e ? 94 : 79, e ? 18 : 20, "Dobások:") + l.map(function (r, i) { return sor(x, r, i, { x: 24, w: 250, ikon: 62, sz: 80, y: fel + (i + .5) * m, m: m, f: Math.min(29, m * .85), k: .32, v: 138, vv: 3 }); }).join("") + vonal("M26 197H272", 2, .4); }
  if (x.kesz) return s + (x.m.nem ? szoveg("cb-kreta", 149, 218, 32, d[0]) + szoveg("cb-kreta", 149, 256, 32, d[1]) : felSzam(149, 237, "Maradt:", x.mar, 28, 54));
  if (mar) return s + felSzam(149, d.length ? 221 : 237, "Maradt:", x.mar, d.length ? 23 : 28, d.length ? 42 : 54) + (d.length ? szoveg("cb-kreta", 149, 258, 30, d[0]) : "");
  return s + (x.fazis === "jon" && nemE(x) && !vez ? szoveg("cb-kreta", 149, 217, fer(d[0], 27, 250), d[0]) : d.length > 1 ? szoveg("cb-kreta", 149, 222, fer(d[0], 34, 256), d[0]) + szoveg("cb-kreta", 149, 257, fer(d[1], 24, 256), d[1]) : d.length ? szoveg("cb-kreta", 149, n ? 236 : 168, fer(d[0], n ? 40 : 46, 256), d[0]) : "");
}
function adatTel(x) {
  var d = x.d || [], l = sorai(x), n = l.length, mar = n && x.mar !== null && !(tervE(x) && x.fazis === "jon"), vez = !!x.vez && !!x.el, e = elozm(x), s, J, y0;
  J = d.length > 1 ? [d[0]].concat(sorokra(d[1], d[1].length > 9 ? 2 : 1)) : d.length && nemE(x) ? sorokra(d[0], 2) : d;
  if (csakCel(x)) return szoveg("cb-kreta", 126, 43, fer(x.a, 32, 204), x.a) + d.map(function (r, i) { return szoveg("cb-kreta", 290, 43 + (i - (d.length - 1) / 2) * 22, fer(r, 18, 92), r); }).join("");
  s = vez && x.cel ? szoveg("cb-kreta", 52, 43, 33, x.a) : (e ? '<g class="cb-elozm">' + szoveg("cb-kreta halk", 53, 19, fer(e.n + " · " + erNev(e.d), 11, 87), e.n + " · " + erNev(e.d)) + "</g>" : "") + szoveg("cb-kreta halk", 52, e ? 35 : 23, e ? 12 : 13, n && !(tervE(x) && x.fazis === "jon") ? "Itt álltál" : "Itt állsz") + szoveg("cb-kreta", 52, e ? 57 : 50, e ? 27 : 33, vez ? x.a : honnan(x));
  if (n) {
    var fej = n < 3, hely = fej ? 40 : 57, m = Math.min(20, hely / n); y0 = fej ? 29 + (hely - m * n) / 2 : 14 + (hely - m * n) / 2;
    s += vonal("M96 17V67M246 17V67", 1.4, .35) + (fej ? szoveg("cb-kreta halk", 171, 21, 13, "Dobások:") : "") + l.map(function (r, i) { return sor(x, r, i, { x: 98, w: 146, ikon: 117, sz: 126, y: y0 + (i + .5) * m, m: m, f: Math.min(19, m * .92), k: .18, v: 90, vv: 1.8 }); }).join("");
  }
  if (x.kesz && !x.m.nem || mar && !J.length) return s + szoveg("cb-kreta halk", 293, 23, 13, "Maradt") + szoveg("cb-kreta", 293, 50, 33, x.mar);
  if (mar) return s + felSzam(293, 29, "Maradt:", x.mar, x.mar > 99 ? 11.5 : 13, x.mar > 99 ? 20 : 24) + szoveg("cb-kreta", 293, 58, fer(J[0], 18, 84), J[0]);
  return s + J.map(function (r, i) { return szoveg("cb-kreta", n ? 293 : 222, 43 + (i - (J.length - 1) / 2) * (n ? 18 : 27), fer(r, n ? J.length > 2 ? 16 : 19 : J.length > 1 ? 23 : 28, n ? 84 : 200), r); }).join("");
}
function sor(x, r, i, P) {   /* egy dobás sora: kis nyíl és a neve */
  var terv = tervE(x), jon = x.fazis === "jon", kov = terv ? x.el.indexOf(null) : -1, nev = r.d ? erNev(r.d) : "", y = P.y, h = nev.length * P.f * .54;
  return '<g' + (terv && r.d && jon ? ' class="cb-sor' + (kov < 0 ? " cb-sor-var" : "") + '" data-i="' + i + '" role="button" aria-label="' + nev + ', újratervezem"' : "") + '><rect x="' + P.x + '" y="' + R(y - P.m / 2) + '" width="' + P.w + '" height="' + R(P.m) + '" fill="transparent"/>' +
    '<g opacity="' + (!r.d ? .45 : r.nem ? .5 : 1) + '">' + H(P.ikon, y - P.f * .34, 128, P.k, CB.nyil(r.ki)) + "</g>" +
    (r.d ? szoveg("cb-kreta", P.sz, y, P.f, nev, "start") + (r.nem ? vonal("M" + (P.sz - 4) + " " + R(y + 1) + "h" + R(h + 8), P.vv, .95) : "") : '<path d="M' + P.sz + " " + R(y + P.f * .3) + "h" + P.v + '" fill="none" stroke="#fdf8ec" stroke-width="' + P.vv + '" stroke-dasharray="' + P.vv * 3 + " " + P.vv * 3 + '" stroke-linecap="round" opacity="' + (i === kov ? .9 : .38) + '"' + (i === kov ? ' class="cb-sor-var"' : "") + "/>") + "</g>";
}
/* a felirat-szalag: akkora betűvel, hogy elférjen (laptopon 1–2, telefonon 1–3 sor) */
function sorokra(t, db) {   /* egyforma hosszú sorok; ha lehet, mondatvégen vagy vesszőnél törik */
  if (db < 2) return [t]; var sz = t.split(" "), leg = null, i, e, h, l, k;
  for (i = 1; i <= sz.length - db + 1; i++) { e = sz.slice(0, i).join(" "); l = [e].concat(sorokra(sz.slice(i).join(" "), db - 1)); h = Math.max.apply(null, l.map(function (x) { return x.length; })); k = h - (/[.!?…]$/.test(e) ? 9 : /[,:]$/.test(e) ? 4 : 0); if (!leg || k < leg.k) leg = { k: k, l: l }; }
  return leg ? leg.l : [t];
}
function uzRajz(L) {
  q(L, "szalag").style.display = L.f.ki.uz ? "" : "none";   /* nincs mondat: nincs üres szalag */
  var t = L.db.t, sz = L.f.ki.uz, W = t ? 322 : 680, M = t ? [[1, 19, 0], [2, 16.5, 21], [3, 14, 16.5]] : [[1, 36, 0], [2, 29, 33]], i, l, m;
  for (i = 0; i < M.length; i++) { m = M[i]; l = sorokra(sz, m[0]); if (Math.max.apply(null, l.map(function (x) { return x.length; })) * m[1] * .5 <= W) break; }
  var f = Math.min(m[1], W / (Math.max.apply(null, l.map(function (x) { return x.length; })) * .5));
  ird(L, "uz", l.map(function (x, j) { return szoveg("cb-uz", 0, (j - (l.length - 1) / 2) * m[2] - 1, f, x); }).join(""));
}
/* mondta-e már párszor (gyerekenként és unikornisonként számolja) */
function eleget(mi) { var t = vtTar(PALYA), m = t.mond && typeof t.mond === "object" ? t.mond : (t.mond = {}); if (m[mi] >= PARSZOR) return true; m[mi] = (m[mi] || 0) + 1; return false; }
/* az első PARSZOR alkalommal kimondja az egészet; utána csendben marad, és csak a rövid felirat látszik (ha az üres, a szalag sincs kint). A „Halld újra” ilyenkor is az egészet mondja */
function ritkul(L, mi, t, rovid) { if (!eleget(mi)) { mondat(L, t); return true; } mondat(L, rovid, true); L.f.felolvas = t; return false; }
function mondat(L, t, csendben) { var x = L.f.ki; x.uz = t; L.f.felolvas = t; uzRajz(L); if (!csendben) mondd(t); }

/* gombok: Kész (a beírt számhoz) · Segíts! · a bemutató újra · Tovább · 🎵 */
var GOMB = { laptop: { dob: [1297, 340, 176, 56, 27], nem: [1297, 364, 176, 42, 23], seg: [305, 300, 150, 44, 22], bem: [305, 358, 170, 40, 19], tov: [800, 738, 230, 64, 31], zene: [1420, 74] }, telefon: { dob: [337, 122, 90, 36, 18], nem: [333, 122, 104, 34, 17], seg: [52, 122, 86, 34, 17], bem: [332, 478, 104, 30, 14.5], tov: [195, 478, 150, 36, 19], zene: [34, 476] } };
function gomb(L, k, sz, fo) {   /* laptopon a „Kész” és a „Nem lehet” a krétatáblán áll, a számok alatt */
  var G = GOMB[L.db.nez][k], w = G[2] / 2, h = G[3] / 2;
  return H(G[0], G[1], 0, 1, '<g class="ka-gomb" data-t="' + k + '" role="button" aria-label="' + sz + '"><rect x="' + -w + '" y="' + (-h + 4) + '" width="' + G[2] + '" height="' + G[3] + '" rx="' + h * .62 + '" fill="#4a2f4c" opacity=".2"/><rect class="' + (fo ? "cb-gomb-fo" : "") + '" x="' + -w + '" y="' + -h + '" width="' + G[2] + '" height="' + G[3] + '" rx="' + h * .62 + '" fill="' + (fo ? CB.G("#e0708f") : CB.G("#fff6e2")) + '" stroke="#8a4a62" stroke-width="' + (L.db.t ? 1.8 : 2.6) + '"/>' + CB.F("M" + (-w + h * .6) + " " + (-h + 5) + "H" + (w - h * .9), L.db.t ? 1.4 : 2.2, .7) + '<text class="cb-gszo" y="1" font-size="' + G[4] + '" fill="' + (fo ? "#ffffff" : "#5a3350") + '">' + sz + "</text></g>");
}
function gombok(L) {
  var x = L.f.ki, s = "", b = x.bem, Z = GOMB[L.db.nez].zene, van = DOBOHANG.zene.van();
  if (b) { if (!b.fut && b.tov) s += gomb(L, "tov", b.tov, 1); }
  else if (irE(x)) s += gomb(L, "dob", "Kész", 1);
  else if (x.fazis === "jon" && !x.vez) { if (nemE(x)) s += gomb(L, "nem", "Nem lehet", 0); s += gomb(L, "seg", "Segíts!", 0); if (x.segFok) s += gomb(L, "bem", KI.BEM_NEV[KI.bemKinal(x.m)], 0); }
  s += H(Z[0], Z[1], 0, L.db.t ? .62 : 1, '<g class="ka-gomb" data-t="zene" role="button" aria-label="' + (van ? "Zene kikapcsolása" : "Zene bekapcsolása") + '"><circle r="30" fill="transparent"/>' + CB.P(CB.E(0, 0, 24), "#fff6e2", 2.6, "#8a4a62") + '<g' + (van ? "" : ' opacity=".38"') + '><path d="M-5 9V-10L10 -14V5" fill="none" stroke="#5a3350" stroke-width="3.4" stroke-linejoin="round"/><ellipse cx="-8.6" cy="9.6" rx="5" ry="4" fill="#5a3350"/><ellipse cx="6.4" cy="5.6" rx="5" ry="4" fill="#5a3350"/></g>' + (van ? "" : '<path d="M-13 -13L13 13" stroke="#d2496b" stroke-width="4.4" stroke-linecap="round"/>') + "</g>");
  ird(L, "gomb", s); lec(L);
  var be = $("jl-beiras"); if (be) be.hidden = !irE(x);
}
/* a nyíltartó léc: a még hátralévő nyilak (a soron lévő a szarvnál lebeg vagy repül); csak ahol több nyíl van */
function lec(L) {
  var x = L.f.ki, g = q(L, "lec"), n = x.nyil - (x.leb === "u" || x.fazis === "repul" ? 1 : 0), i, s = ""; if (!g) return;
  g.style.display = x.bem || L.db.t && (irE(x) || x.fazis === "jon" && nemE(x)) ? "none" : "";   /* telefonon a Kész és a „Nem lehet” gomb ugyanott áll */
  for (i = 0; i < n; i++) s += H((i - (n - 1) / 2) * 46, 36, 90, .76, CB.nyil("u"));
  ird(L, "tarto", s);
}
/* a gyerek jön (fazis: "jon"): dob, vagyis a táblára koppint; vagy a végigvezetés számoló kérdésére számot ír */
function irE(x) { return x.fazis === "jon" && !x.bem && !!x.vez && !x.vez.L[x.vez.i].dob; }
function dobE(x) { return x.fazis === "jon" && !x.bem && !irE(x); }

/* a tábla: gyűrűk, mezők, nyilak, kiugró számok */
function gyuruk(gy, st, cls) { return CB.GYURU[gy].map(function (g) { return '<circle r="' + g[0] + '" stroke-width="' + g[1] + '" fill="none" ' + st + (cls ? ' class="' + cls + '"' : "") + ' pointer-events="none"/>'; }).join(""); }
function perem(gy) { return CB.GYURU[gy].map(function (g) { return [g[0] - g[1] / 2, g[0] + g[1] / 2].map(function (r) { return '<circle r="' + r + '" fill="none" stroke="#fff3b0" stroke-width="5" pointer-events="none"/><circle r="' + r + '" fill="none" stroke="#e0a021" stroke-width="2" pointer-events="none"/>'; }).join(""); }).join(""); }
function alak(d, cls) { return '<g pointer-events="none"' + (cls ? ' class="' + cls + '"' : "") + '><path d="' + d + '" fill="#fffbd6" opacity=".5" fill-rule="evenodd"/><path d="' + d + '" fill="none" stroke="#fff3b0" stroke-width="8" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="#e0a021" stroke-width="3" stroke-linejoin="round"/></g>'; }
function jelol(L, mi) {   /* mi: null · { gy, bull } villogó gyűrű (és a közép) · { mezo: [gyűrű, szám] } · "szelet" · "bull" */
  L.f.ki.jel = mi; ird(L, "hiv", !mi ? "" : mi.gy ? gyuruk(mi.gy, 'stroke="#fffbd6"', "cb-hiv") + perem(mi.gy) + (mi.bull ? alak(CB.mezoD("D", 25), "cb-lukt") : "") : mi === "szelet" ? alak(CB.cikk(TR.kozep, TR.d1, CB.SOR.indexOf(7)), "cb-lukt") : mi === "bull" ? alak(CB.mezoD("D", 25), "cb-lukt") : alak(CB.mezoD(mi.mezo[0], mi.mezo[1])));
}
/* a gyűrűk neve, rajtuk (két nyílnál, mert ott a gyerek választ gyűrűt): a 12-es és az 5-ös szelet határán, egymás alatt (ha méhecske ül a 20-ason, eggyel arrébb, hogy ne takarja) */
var NEV = { S: "szimpla 1×", D: "dupla 2×", T: "tripla 3×" }, GYR = { S: (TR.t1 + TR.d0) / 2, D: (TR.d0 + TR.d1) / 2, T: (TR.t0 + TR.t1) / 2 };
function nevek(L) {
  var x = L.f.ki, on = x.db > 1 && !x.bem;
  ird(L, "cim", (on ? ["S", "D", "T"].map(function (y) { return '<text class="cb-gynev" transform="rotate(' + (x.m.meh ? -45 : -27) + ') translate(0 ' + -GYR[y] + ')" font-size="' + (y === "T" ? 15.5 : 17) + '">' + NEV[y] + "</text>"; }).join("") : "") + (x.m.meh && !x.bem ? mehKep() : ""));
}
/* 🐝 a méhecske a 20-as szeleten ül: az egész szelet foglalt */
function mehKep() {
  var i = CB.SOR.indexOf(20), d = CB.cikk(TR.kozep, TR.d1, i);
  return '<path d="' + d + '" fill="#ffcf4d" opacity=".72" pointer-events="none"/><path d="' + d + '" fill="none" stroke="#a8641c" stroke-width="3.4" stroke-linejoin="round" pointer-events="none"/><g id="dob-meh" pointer-events="none" transform="translate(0 -116)"><g class="cb-leleg">' + CBK.meh() + "</g></g>";
}
function mehZug(L) {   /* foglalt mezőre koppintott: nem repül nyíl, nem hiba */
  var g = q(L, "meh"), b = g && g.firstChild; DOBOHANG.szol("zug");
  if (b && !lkCsokkent()) b.animate([0, -9, 9, -6, 6, 0].map(function (k) { return { transform: "translateX(" + k + "px) rotate(" + k + "deg)" }; }), { duration: 460 });
  ritkul(L, "mehre", "Ezen a szeleten méhecske ül. Keress másik mezőt!", "Ez foglalt!");
}
/* láthatatlan, koppintható mezők (a tábla rajza a háttérképen van). mi: null ·
   "D" · "T" · "B": csak az a gyűrű (vagy a közép), ujjnyi ráhagyással: a dupla gyűrűnél a szám is a mezőhöz tartozik ·
   "SDT" (két nyíl): mindhárom gyűrű közül választhat; egérrel látszik, hova menne a nyíl */
var ZONA = { D: [128, TR.perem], T: [73, 124] }, VALASZT = {
  SDT: { S: [[42, 79], [118, TR.d0]], T: [[79, 118]], D: [[TR.d0, TR.perem]], k: [["S", 42], ["D", 23]] } };
function valasztZona(mi) {
  var V = VALASZT[mi], s = ""; "STD".split("").forEach(function (g) { (V[g] || []).forEach(function (z) { CB.SOR.forEach(function (n, i) { s += zona(g, n, CB.cikk(z[0], z[1], i)); }); }); });
  return s + V.k.map(function (k) { return zona(k[0], 25, CB.E(0, 0, k[1])); }).join("");
}
function zona(gy, n, d) { return '<g class="cb-cel"><path class="cb-mezo cb-zona" data-gy="' + gy + '" data-n="' + n + '" d="' + d + '"/><path class="cb-feny" d="' + CB.mezoD(gy, n) + '"/></g>'; }
function koppCel(gy, bull) { return (gy === "B" ? "" : CB.SOR.map(function (n, i) { return zona(gy, n, CB.cikk(ZONA[gy][0], ZONA[gy][1], i)); }).join("")) + (bull || gy === "B" ? zona("D", 25, CB.E(0, 0, 44)) : ""); }
function koppMezok(L, mi) {
  var tabla = '<circle class="cb-tabla" r="' + TR.keret + '"/>';
  if (VALASZT[mi]) { ird(L, "kopp", tabla + valasztZona(mi)); return; }
  ird(L, "kopp", mi ? tabla + koppCel(mi, dobE(L.f.ki) && L.f.ki.m.lep > 2) : tabla);
}
function szogE(d) { return d[3] === "s" ? 142 : 38; }   /* honnan jött: balról vagy jobbról */
function nyilak(L) {   /* x.ny: [a nyíl fajtája, gyűrű, szám, honnan]; ha ott már áll nyíl, a következő mellé kerül */
  pala(L); var hol = {}; ird(L, "nyil", L.f.ki.ny.map(function (d) {
    var gy = d[1], n = d[2], k = gy + n, i = hol[k] || 0, p = CB.hova(gy, n), h = [0, 1, -1][i % 3] * (n === 25 ? 9 : 12), l = Math.sqrt(p[0] * p[0] + p[1] * p[1]) || 1; hol[k] = i + 1;
    p = n === 25 && gy === "D" ? [h, 0] : [p[0] - p[1] / l * h, p[1] + p[0] / l * h];
    return '<g transform="translate(' + R(p[0]) + " " + R(p[1]) + ") rotate(" + (szogE(d) + [0, -15, 15][i % 3]) + ') scale(.86)"><path d="M4 6L92 10L96 -4L10 2Z" transform="translate(5 9)" fill="#3b2a56" opacity=".2"/>' + CB.nyil(d[0]) + "</g>";
  }).join(""));
}
function erme(x, y, r, t) { return '<g class="cb-erme" style="transform:translate(' + R(x) + "px," + R(y) + 'px)">' + CB.P(CB.E(0, 0, r), "#ffd45e", 2.6) + CB.P(CB.E(0, 0, r - 6), "#fff6da", 1.6, "#c98f2a") + '<text font-size="' + R(r * (String(t).length > 2 ? .74 : .92)) + '" y="1">' + t + "</text></g>"; }
/* a bemutatóban a dobás értéke a krétatáblán áll össze: x.er: { d: [gyűrű, szám], fok: 0 a neve · 1 a számok · 2 az összeg } */
var ER = { laptop: { x: 1297, y: 152, w: 258, ny: 36, sor: 94, r: [40, 38, 33], koz: [0, 54, 88] }, telefon: { x: 260, y: 10, w: 204, ny: 27, sor: 59, r: [15, 15, 15], koz: [0, 26, 50] } };
function erHely(E, k) { return (k === 1 ? [0] : k === 2 ? [-1, 1] : [-1, 0, 1]).map(function (i) { return [E.x + i * E.koz[k - 1], E.y + E.sor]; }); }
function ered(L) {
  var x = L.f.ki, e = x.er, t = L.db.t, E = ER[L.db.nez], s = "", k, v, w; if (!q(L, "ered")) return;
  if (!x.bem || !e) { ird(L, "ered", ""); return; }
  k = KI.szorzo(e.d[0]); v = KI.ertek(e.d); s = szoveg("cb-kreta", E.x, E.y + E.ny, fer(erNev(e.d), t ? 25 : 36, E.w), erNev(e.d));
  if (t && e.fok === 2 && k > 1) { w = new Array(k + 1).join(" + " + e.d[1]).slice(3) + " = " + v; s += szoveg("cb-kreta", E.x, E.y + E.sor, fer(w, 24, E.w), w); }
  if (e.fok && !(t && e.fok === 2 && k > 1)) {
    var P0 = erHely(E, k); s += P0.map(function (p) { return erme(p[0], p[1], E.r[k - 1], e.d[1]); }).join("");
    s += P0.slice(1).map(function (p, i) { return '<g class="cb-plusz">' + szoveg("cb-kreta", (p[0] + P0[i][0]) / 2, p[1], t ? 17 : 32, "+") + "</g>"; }).join("");
    if (e.fok === 2 && k > 1) s += '<g class="cb-ossz">' + szoveg("cb-kreta", E.x - 64, E.y + 186, 40, "=") + erme(E.x, E.y + 186, 37, v) + CB.csill(E.x + 62, E.y + 168, 10, 0, "#ffd45e") + CB.csill(E.x + 78, E.y + 200, 7, 1.2, "#ffd45e") + "</g>";
  }
  ird(L, "ered", s);
}
function pontok(n) {   /* n pont két egyforma sorban, a tábla közepén (a dupla gyűrűt nem takarja); tíz fölött a tíz fele, egy köz, aztán a többi fele */
  var f = n / 2, koz = f > 5 ? 16 : 0, d = Math.min(34, (238 - koz) / f), w = (f * d + koz) / 2 + 14, i, s = CB.P("M" + -w + " -48H" + w + "V48H" + -w + "Z", "#fff6e2", 2.4, "#8a4a62");
  for (i = 0; i < n; i++) s += CB.P(CB.E((i % f + .5) * d - (f * d + koz) / 2 + (i % f > 4 ? koz : 0), i < f ? -21 : 21, d * .4), i < f ? "#ee8296" : "#5fbf9f", 1.8);
  return s;
}
function ermek(L) { var x = L.f.ki; ird(L, "ugro", x.pont ? pontok(x.pont) : ""); }
/* a mezőből annyi szám ugrik ki, ahányszor számít, és a tábla jobb oldalán összeáll */
function ugrik(L, d, utana) {
  var x = L.f.ki, N = CB.DOB[L.db.nez], db = KI.szorzo(d[0]), p = CB.hova(d[0], d[1]), x0 = N.t[0] + p[0] * N.t[2], y0 = N.t[1] + p[1] * N.t[2], hova = erHely(ER[L.db.nez], db), fel = L.db.t ? 24 : 70;
  x.er.fok = 1; pala(L); var u = q(L, "ered");
  if (!lkCsokkent()) {
    [].forEach.call(u.querySelectorAll(".cb-erme"), function (e, i) { var h = hova[i]; e.animate([{ transform: "translate(" + R(x0) + "px," + R(y0) + "px) scale(.3)" }, { transform: "translate(" + R((x0 + h[0]) / 2) + "px," + R(Math.min(y0, h[1]) - fel) + "px) scale(1.15)", offset: .55 }, { transform: "translate(" + R(h[0]) + "px," + R(h[1]) + "px)" }], { duration: 640, delay: i * 170, fill: "backwards", easing: "ease-in-out" }); });
    [].forEach.call(u.querySelectorAll(".cb-plusz"), function (e) { e.animate([{ opacity: 0 }, { opacity: 0, offset: .85 }, { opacity: 1 }], { duration: 640 + (db - 1) * 170 }); });
  }
  varj(L, 1050 + db * 170, function () {
    x.er.fok = 2; pala(L); var o = q(L, "ered").querySelector(".cb-ossz"); if (o && !lkCsokkent()) o.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220 });
    utana();
  });
}
/* a szarvvarázzsal lebegő nyíl (sárkány nélkül a lángos is) */
function lebeg(L, ki) {
  L.f.ki.leb = ki; var u = CB.DOB[L.db.nez].uni, e = L.db.t ? [141, 155] : [98, 176], k = u[2];
  ird(L, "leb", ki ? H(u[0] - e[0] * k, u[1] - e[1] * k, 0, 1, CB.feny(46 * k, 12 * k, 62 * k, .95, "cb-lukt") + '<g class="cb-leleg">' + H(0, 0, 14, k * .66, CB.nyil(ki)) + "</g>" + CB.csill(14 * k, -12 * k, 6 * k, 0, "#fff6b8") + CB.csill(64 * k, 34 * k, 5 * k, 1.2, "#ffffff") + CB.csill(78 * k, -4 * k, 4 * k, .6, "#fff6b8")) : "");
  lec(L);
}
/* a kissárkány: a játék saját rajza, a nyíl a mancsában; ha nincs itthon, a kosara áll a ládán */
function sarkany(L) {
  var g = q(L, "sark"), S = CB.DOB[L.db.nez].sark, sp = L.f.ki.sp || ["celoz", true]; L.db.fig = null; if (!g) return;
  if (!saItthon()) { g.innerHTML = saj(H(S[0], S[1], 0, S[2] * .98, CBK.kosar())); defs(L); return; }
  var F = L.db.fig = new KolyokFig(g, { x: S[0], y: S[1], s: S[2], dir: 1, poz: sp[0] });
  if (F.r.kar) { var n = document.createElementNS(NS, "g"); n.setAttribute("class", "cb-kezben"); n.innerHTML = saj(F.varazs ? H(524, 423, 203, 2.5, CB.nyil("s")) : H(50, -25, 206, .55, CB.nyil("s"))); F.r.kar.insertBefore(n, F.r.kar.firstChild); defs(L); }
  sarkPoz(L, sp[0], sp[1]);
}
function sarkPoz(L, nev, nyillal) { var F = L.db.fig; L.f.ki.sp = [nev, nyillal]; if (!F) return; F.alap = nev; F.poz(nev); var n = F.g.querySelector(".cb-kezben"); if (n) n.style.display = nyillal ? "" : "none"; }

/* egy nyíl repülése: ki = a nyíl fajtája ("s" lángos, "u" csillagos), d = [gyűrű, szám] */
function repit(L, ki, d, utana) {
  var N = CB.DOB[L.db.nez], t = L.db.t, honnan = ki === "s" && L.db.fig ? "s" : "u", p = CB.hova(d[0], d[1]), a = honnan === "s" ? N.sark : N.uni, m = N.t[2] * .86;
  var x0 = honnan === "s" ? a[0] + 57.6 * a[2] : a[0] - (t ? 141 : 98) * a[2], y0 = honnan === "s" ? a[1] - 63.4 * a[2] : a[1] - (t ? 155 : 176) * a[2];
  var x1 = N.t[0] + p[0] * N.t[2], y1 = N.t[1] + p[1] * N.t[2];
  var be = function () { L.f.ki.mar = null; L.f.ki.ny.push([ki, d[0], d[1], honnan]); nyilak(L); DOBOHANG.szol(d[1] === 25 && d[0] === "D" ? "bull" : d[0]); if (honnan === "s") sarkPoz(L, "orul", false); utana(); };
  lebeg(L, null); DOBOHANG.szol("repul", ki); if (honnan === "s") sarkPoz(L, "dob", false);
  if (lkCsokkent()) { varj(L, 60, be); return; }
  var e = document.createElementNS(NS, "g"), w = honnan === "s" ? 142 : 38, kf = [], i, u, g = q(L, "repul"), kesz = false; e.innerHTML = saj(CB.nyil(ki)); g.appendChild(e); defs(L);
  for (i = 0; i <= 12; i++) { u = i / 12; kf.push({ transform: "translate(" + R(x0 + (x1 - x0) * u) + "px," + R(y0 + (y1 - y0) * u - Math.sin(Math.PI * u) * (t ? 26 : 70)) + "px) rotate(" + w + "deg) scale(" + (m * (1.45 - .45 * u)).toFixed(3) + ")" }); }
  var jegy = L.db.jegy, veg = function () { if (kesz) return; kesz = true; e.remove(); if (JL === L && L.db && jegy === L.db.jegy) be(); };   /* közben új kép indult: a régi nyíl nem csapódik be */
  e.animate(kf, { duration: 620, easing: "cubic-bezier(.45,.05,.75,.9)", fill: "forwards" }).onfinish = veg; setTimeout(veg, 1400);   /* biztosíték: háttérben lévő lapon nem fut az animáció */
}
/* ms múlva, ha még ugyanaz a kép és ugyanaz a jelenet van kint */
function varj(L, ms, fn) { var f = L.f, jegy = L.db.jegy; setTimeout(function () { if (JL === L && L.f === f && L.db && L.db.jegy === jegy) fn(); }, window.__UC_GYORS ? 0 : lkCsokkent() ? Math.min(ms, 400) : ms); }

/* az egész élő kép az állapotból. A jegy nem változik: ha épp repül egy nyíl (és a gyerek kinyitotta a füzetet), az új képen is beáll */
function felepit(L) {
  var x = L.f.ki; L.db = { nez: L.keskeny ? "telefon" : "laptop", t: !!L.keskeny, fig: null, jegy: L.db ? L.db.jegy : 1 };
  if (!q(L, "hat")) return;
  hatTesz(L); sarkany(L); pala(L); uzRajz(L); nyilak(L); ermek(L); jelol(L, x.jel || null); nevek(L); koppMezok(L, x.bem ? x.bem.te : dobE(x) ? hova(x) : null); lebeg(L, x.leb || null); gombok(L);
  var be = $("jl-beiras"); if (be && !L.dbIr && be.value !== x.be) be.value = x.be;
}

/* ═════════════════ A MENET ═════════════════ */
function sarkNev(L) { if (!L.db.fig) return "az unikornis"; return lenyTar().nev || "a kissárkány"; }
function indul(L) {   /* az első alkalommal előbb a bemutató; utána a beállító dobás */
  var x = L.f.ki, t = vtTar(PALYA), b = KI.bemutatoja(x.m.lep);
  DOBOHANG.zene.kezd(); DOBOHANG.zene.szint(0);
  if (b && !(t.bem && t.bem[b])) { bemutat(L, b); return; }
  beallit(L);
}
function beallit(L) {
  var x = L.f.ki, m = x.m, nev = sarkNev(L); x.fazis = "sark"; x.mar = null; x.w = x.d = ""; pala(L); gombok(L); jelol(L, null); koppMezok(L, null);
  if (L.db.fig) sarkPoz(L, "celoz", true); else lebeg(L, "s");
  var szol = ritkul(L, "be", KI.nagy(nev) + " dob egy beállítót…", "");   /* aki már tudja, mi jön, annál rögtön repül a nyíl */
  varj(L, szol ? 1300 : 450, function () { repit(L, "s", m.d, function () {
    if (x.db > 1) { x.mar = m.r; pala(L); }   /* innen indul a gyerek köre */
    varj(L, x.db > 1 ? 1300 : 450, function () { dobjon(L); });
  }); });
}
function hova(x) { return x.db > 1 ? "SDT" : "D"; }   /* melyik gyűrűkbe mehet most a nyíl: két nyílnál bármelyikbe (a producer, 2027-01-01) */
function egyE(x) { return x.db > 1 && KI.egyNyil(x.r, x.m.meh); }   /* két nyíl, de innen már egy is elég */
function dobjon(L, szo) {   /* a gyerek jön: a dupla gyűrűben arra a számra koppint, amelyiknek a duplája kell */
  var x = L.f.ki; if (x.el) { elJon(L, szo); return; } x.fazis = "jon"; x.be = x.w = ""; x.pont = 0;
  x.mar = x.ir ? null : x.r;
  ermek(L); celoz(L); gombok(L); lebeg(L, "u"); sarkPoz(L, "var", false);
  if (szo) mondat(L, szo); else if (szo !== null && x.db > 1) tobbSzo(L); else if (szo !== null) ritkul(L, x.ir ? "ir" : "ki", x.ir ? "Számold ki, mennyi maradt, és szállj ki!" : KERDES, "");   /* null: a szalagon marad, ami ott van */
}
function tobbSzo(L) {   /* két nyíl: mit kell most csinálni (párszor kimondja, utána a tábla és a gyűrű mutatja) */
  var x = L.f.ki;
  if (x.dobott.length) ritkul(L, "ket", "Számold ki, mennyi maradt, és dobj tovább!", "");
  else if (x.m.meh && !x.mehSzolt) { x.mehSzolt = true; ritkul(L, "meh", "Méhecske ül a 20-as szeleten, oda most nem dobhatsz. Szállj ki két nyíllal!", "A 20-as foglalt!"); }
  else if (egyE(x)) ritkul(L, "ki", KERDES, "");
  else ritkul(L, "kb", "Két nyilad van. Az első bárhova mehet, az utolsó a duplába!", "");
}
function celoz(L) {
  var x = L.f.ki, h = hova(x), S = x.vez && x.vez.L[x.vez.i];
  if (x.el) {
    if (S && S.paros) x.a = String(x.r);
    x.d = !S ? nemE(x) ? ["Ki lehet szállni?"] : ["Szállj ki!", "Mondd be előre!"] : S.nagy ? ["Dobj nagyot!", "tripla gyűrű"] : S.paros ? ["Milyen számot", "dobj?"] : S.cel || S.gy !== "D" ? ["Ennyit dobj!", KI.GYN[S.gy] + " gyűrű"] : ["Szállj ki!"];
    pala(L); jelol(L, S ? { gy: S.gy, bull: S.gy === "D" } : null); koppMezok(L, h); return;
  }
  x.d = ["Szállj ki!"];
  if (S && S.gy && (S.gy !== "D" || S.cel)) x.d = S.paros ? ["Milyen számot", "dobj?"] : ["Ennyit dobj!", KI.GYN[S.gy] + " gyűrű"];
  else if (S && x.ny.length) { x.mar = x.r; if (x.a !== String(x.r)) x.d = [x.a]; }   /* a maradékot már kiszámolta: minden adat kint van, alul a „10 + 3” segít */
  pala(L); jelol(L, S && S.gy ? { gy: S.gy, bull: S.gy === "D" } : h === "D" || x.m.lep < 8 && egyE(x) ? { gy: "D", bull: x.m.lep > 2 } : null); koppMezok(L, h);   /* 6–7. lépcső: ha már egy nyíl is elég, a dupla gyűrű villog */
}
function mezoUrit() { var be = $("jl-beiras"); if (be) be.value = ""; }

/* a koppintás maga a dobás: a nyíl abba a mezőbe repül, ahova koppintott */
function dobKopp(L, gy, n) {
  var x = L.f.ki;
  if (x.m.meh && n === 20) { mehZug(L); return; }
  if (x.vez && !vezJo(L, gy, n)) return;
  if (x.el) { bemond(L, [gy, n]); return; }
  repulj(L, [gy, n], KI.dob(x.r, gy, n));
}
function jonMeg(x, r) { return KI.LEP[x.m.lep].gy.length > 1 || KI.egyNyil(r, x.m.meh); }   /* két nyíl: az első után dob-e tovább, vagy új kör jön (6–7. lépcső: ha innen egy nyíllal nem lehet kiszállni) */
function repulj(L, d, e) {
  var x = L.f.ki; x.fazis = "repul"; x.d = ""; if (!x.dobott.length) x.kor0 = x.kor; pala(L); gombok(L); jelol(L, null); koppMezok(L, null); x.pont = 0; ermek(L);
  repit(L, "u", d, function () { varj(L, 600, function () { if (x.db > 1) tobb(L, d, e); else talalt(L, d[1], e); }); });
}
/* két nyíl: mi lett a dobásból */
function tobb(L, d, e) {
  var x = L.f.ki, m = x.m, vez = !!x.vez, t = L.db.t, sz, kulcs, rovid, szol;
  x.nyil--; DOBOHANG.zene.szint(Math.min(2, x.dobott.length + 1));
  if (e.f === "ki") { x.dobott.push(d); x.r = 0; igaz(L); return; }
  if (e.f === "marad") {
    x.r = e.marad; x.dobott.push(d); x.vez = null;
    if (x.nyil > 0 && jonMeg(x, x.r)) {   /* jön a következő nyíl; a maradékot ő számolja ki */
      x.ir = true; x.segFok = 0;
      varj(L, t ? 1100 : 300, function () { if (vez) tovabbVezet(L); else dobjon(L); }); return;
    }
  }
  /* új kör: besokallt, elfogyott a nyíl, vagy olyan szám maradt, amiből egy nyíllal nem lehet kiszállni */
  x.rossz++; x.ir = false; x.vez = null; jlRossz(KI.nev(d), L.f.naplo); x.d = ""; x.sok = e.f === "sok";
  if (x.sok) { DOBOHANG.szol("sok"); x.r = x.kor; kulcs = e.marad < 0 ? "sok" : e.marad ? "egy" : "nulla"; sz = KI.sokMondat(e); rovid = "Besokallt!"; }
  else {
    x.kor = x.r; rovid = "Új nyilakat kapsz!";
    if (x.nyil > 0) { kulcs = x.r % 2 ? "ptlan" : "nagy"; sz = (x.r % 2 ? "Páratlan szám maradt, abból nem lehet duplával kiszállni." : m.meh && x.r === 40 ? "A 20-ason most méhecske ül." : "Ez még sok egy duplához.") + " " + rovid; }
    else { kulcs = "fogy"; sz = "Elfogyott a nyíl. " + rovid; }
  }
  x.dobott = []; x.nyil = x.db; x.mar = x.r; DOBOHANG.zene.szint(0); pala(L); sarkPoz(L, "mancs", false);
  szol = ritkul(L, kulcs, sz, rovid);
  varj(L, szol ? 3400 : 1700, function () {
    x.ny = []; x.sok = false; x.fazis = "ujkor"; nyilak(L); lec(L);   /* a régi nyilakat kiszedi a táblából */
    if (KI.eler(m.lep, x.r, x.db, m.meh, true)) ujKor(L); else sarkSegit(L);
  });
}
function ujKor(L) { var x = L.f.ki; x.segFok = 0; dobjon(L, x.rossz > 2 ? "Nézzük együtt!" : x.rossz > 1 ? KI.kerdes2(x.m, x.r, null) : null); if (x.rossz > 2) vezet(L); }
function sarkSegit(L) {   /* még messze van, két nyíl is kevés: a sárkány dob egyet */
  var x = L.f.ki, d = KI.segitoDobas(x.m.lep, x.r, x.m.meh); x.fazis = "sark"; x.elott = x.r; x.mar = null; pala(L);
  if (L.db.fig) sarkPoz(L, "celoz", true); else lebeg(L, "s");
  mondat(L, "Ez még messze van. " + KI.nagy(sarkNev(L)) + " segít egy dobással!");
  varj(L, 2200, function () { repit(L, "s", d, function () {
    var volt = x.r; x.r = x.kor = x.mar = volt - KI.ertek(d); pala(L);
    varj(L, 1400, function () { mondat(L, "Új nyilakat kapsz!", true); ujKor(L); });
  }); });
}
/* a végigvezetés az első nyíl után: ami terv szerint ment, ott rögtön a kiszálló jön, különben előbb a maradék */
function tovabbVezet(L) {
  var x = L.f.ki, c = x.cel; x.cel = 0; dobjon(L, null);
  if (c && c === x.r) { x.ir = false; x.vez = { L: [KI.kiLep(x.r, x.r + " maradt, ahogy terveztük. ")], i: -1, hiba: 0 }; vezLep(L); } else vezet(L);
}
function talalt(L, v, e) {
  var x = L.f.ki, k; DOBOHANG.zene.szint(1);
  if (e.f === "ki") { x.r = 0; igaz(L); return; }
  x.rossz++; x.ir = false; jlRossz("dupla " + v, L.f.naplo); x.d = "";
  if (e.f === "sok") { DOBOHANG.szol("sok"); DOBOHANG.zene.szint(0); x.r = x.kor; x.sok = true; }
  else { x.r = x.kor = e.marad; x.sok = false; }
  x.mar = x.r; pala(L); sarkPoz(L, "mancs", false);
  k = x.rossz; var szol = x.sok ? ritkul(L, e.marad < 0 ? "sok" : "egy", KI.sokMondat(e), "Besokallt!") : ritkul(L, "ujra", "Ennyi maradt. Dobj újra!", "Dobj újra!");
  varj(L, x.sok ? szol ? 3000 : 1700 : k > 1 ? szol ? 1500 : 1100 : 0, function () { ujra(L, k > 1 ? KI.kerdes(x.r) : x.sok ? "" : null); });
}
function ujra(L, sz) { var x = L.f.ki; if (x.sok) { x.ny.pop(); x.sok = false; nyilak(L); } dobjon(L, x.rossz > 2 ? "Nézzük együtt!" : sz); if (x.rossz > 2) vezet(L); }

/* ── előre bemondott dobások (10–13. lépcső) ── */
function elJon(L, szo) {
  var x = L.f.ki, h = x.db > 2; x.fazis = "jon"; x.be = x.w = ""; x.pont = 0; x.r = x.m.r; x.mar = null;
  ermek(L); celoz(L); gombok(L); lebeg(L, "u"); sarkPoz(L, "var", false);
  if (szo) mondat(L, szo); else if (szo === null) return;
  else if (x.m.meh && !x.mehSzolt) { x.mehSzolt = true; ritkul(L, "meh" + x.db, "Méhecske ül a 20-as szeleten, oda most nem dobhatsz. Előre mondd be " + (h ? "mind a három" : "mindkét") + " dobásodat!", "A 20-as foglalt!"); }
  else if (nemE(x)) ritkul(L, "nem", "Ki lehet szállni három nyíllal? Ha igen, mondd be a dobásaidat! Ha nem, koppints a „Nem lehet” gombra!", "");
  else ritkul(L, "el" + x.db, (h ? "Három" : "Két") + " nyilad van. Előre mondd be " + (h ? "mind a három" : "mindkét") + " dobásodat! Koppints sorban a mezőkre!", "");
}
var HONNAN = "Koppints a krétatáblán arra a dobásra, ahonnan újraterveznéd!";
function bemond(L, d) {   /* a koppintott mező a terv következő helyére kerül; ha a terv kiért (vagy tele van), repülnek a nyilak */
  var x = L.f.ki, i = x.el.indexOf(null), vez = !!x.vez, e;
  if (i < 0) { ritkul(L, "honnan", HONNAN, "Honnan terveznéd újra?"); return; }
  x.el[i] = d; x.vez = null; x.segFok = 0; hangGomb(); e = KI.elNez(x.m.r, x.el);
  if (e.f === "ki" || i === x.el.length - 1) { elRepul(L, e); return; }
  if (vez) { vezet(L); return; }
  x.uz = ""; uzRajz(L); celoz(L); gombok(L); villan(L, d);
}
function villan(L, d) {   /* a bemondott mező egy pillanatra felfénylik: tudja, hova koppintott */
  if (lkCsokkent()) return; ird(L, "ugro", alak(CB.mezoD(d[0], d[1]))); var g = q(L, "ugro").firstChild;
  if (g) g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 750, easing: "ease-in", fill: "forwards" });
}
function sorKopp(L, i) {   /* a krétatáblán egy bemondott dobásra koppintott: onnantól újratervezi */
  var x = L.f.ki; if (!x.el || x.fazis !== "jon" || x.vez || !x.el[i]) return;
  for (; i < x.el.length; i++) x.el[i] = null;
  hangGomb(); x.segFok = 0; x.uz = ""; uzRajz(L); celoz(L); gombok(L);
}
function elRepul(L, e) {   /* e: hova visz a terv. A nyilak sorban elrepülnek, besokallásnál a többi már nem */
  var x = L.f.ki, i = 0; x.fazis = "repul"; x.d = ""; x.uz = ""; uzRajz(L); pala(L); gombok(L); jelol(L, null); koppMezok(L, null); x.pont = 0; ermek(L);
  (function kov() {
    repit(L, "u", x.el[i], function () {
      x.nyil--; i++; lec(L); DOBOHANG.zene.szint(Math.min(2, i));
      varj(L, i < e.db ? 300 : 700, function () {
        if (i < e.db) { lebeg(L, "u"); varj(L, 260, kov); } else if (e.f === "ki") { x.r = 0; igaz(L); } else elNem(L, e);
      });
    });
  })();
}
function elNem(L, e) {   /* nem jött ki: a nyilak kikerülnek a táblából, a terv ott marad */
  var x = L.f.ki, s = KI.elMondat(e, nemE(x)), szol; x.rossz++; jlRossz(x.el.slice(0, e.db).map(KI.nev).join(", "), L.f.naplo);
  if (e.f === "sok") DOBOHANG.szol("sok"); sarkPoz(L, "mancs", false); szol = ritkul(L, s.k, s.t, s.r);
  varj(L, szol ? 3600 : 1700, function () {
    x.ny = []; x.nyil = x.db; x.segFok = 0; DOBOHANG.zene.szint(0); nyilak(L);
    elJon(L, x.rossz > 2 ? "Nézzük együtt!" : x.rossz > 1 ? KI.elKerdes(x.m, x.el) : null);
    if (x.rossz > 2) vezet(L); else if (x.rossz < 2) ritkul(L, "honnan", HONNAN, "Honnan terveznéd újra?");
  });
}
function nemLehet(L) {
  var x = L.f.ki; if (x.fazis !== "jon" || x.vez || !nemE(x)) return; hangGomb();
  if (x.m.nem) { x.el = ures(x.db); igaz(L); return; }
  x.rossz++; x.lehet = true; jlRossz("nem lehet", L.f.naplo); sarkPoz(L, "mancs", false); celoz(L); gombok(L); ritkul(L, "lehet", "De, lehet! Keresd meg, hogyan!", "De, lehet!");
}
function elVezet(L) {   /* a terv jó elejét megtartja, és onnan vezet a következő dobásig; a 13.-on előbb végignézik a kiszállókat, és a gyerek dönt */
  var x = L.f.ki, m = x.m, V, l, r, d, tud; x.vezetve = true; L.f.vezet = true; J.allomasHibatlan = false;
  if (KI.LEP[m.lep].nem && !x.vanVolt) { x.vanVolt = true; x.el = ures(x.db); x.allit = KI.elAllit(m, m.r); V = KI.vanLepesek(m.r); x.vez = { L: V.l, i: -1, hiba: 0, veg: V.veg }; vezLep(L); return; }
  if (m.nem) { mondat(L, "Egyik kiszállóval sem jön ki. Ilyenkor koppints a „Nem lehet” gombra!"); return; }
  l = KI.elTart(m, x.el); r = KI.elNez(m.r, l).marad; d = l[l.length - 1]; tud = !!x.cel && x.cel === r; x.cel = 0;
  x.el = l.concat(ures(x.db - l.length)); x.r = r; x.allit = x.allit || KI.elAllit(m, r);
  x.vez = { L: KI.elLepesek(m, r, x.db - l.length, d && !tud ? { kezd: r + KI.ertek(d), d: d } : null, tud), i: -1, hiba: 0 }; vezLep(L);
}

/* ── segítség ── */
function segits(L) {
  var x = L.f.ki; hangGomb(); L.f.vezet = true; J.allomasHibatlan = false;   /* „Segíts!” után sem számít elsőre jónak */
  if (x.fazis !== "jon" || x.vez) return;
  if (x.segFok++) { vezet(L); return; }
  mondat(L, x.el ? KI.elKerdes(x.m, x.el) : x.db > 1 ? KI.kerdes2(x.m, x.r, elozo(x)) : x.ir ? KI.elsoKerdes(x.m) : KI.kerdes(x.r)); gombok(L);
}
function elozo(x) { return x.dobott.length ? { kezd: x.kor, d: x.dobott[0] } : null; }   /* a kör első dobása */
function vezet(L) {
  if (L.f.ki.el) { elVezet(L); return; }
  var x = L.f.ki, l = x.db > 1 ? KI.lepesek2(x.m, x.r, elozo(x)) : KI.lepesek(x.m, x.r, x.ir); L.f.vezet = true; J.allomasHibatlan = false;
  if (!l) { mondat(L, KI.kerdes2(x.m, x.r, elozo(x))); return; }   /* innen egy nyíllal nem lehet kiszállni: dob egyet, és új kör jön */
  if (x.db > 1 && !x.dobott.length) x.allit = KI.allitas(x.m.lep, x.r, x.m.meh) || x.allit;
  x.vez = { L: l, i: -1, hiba: 0 }; vezLep(L);
}
function vezLep(L) {   /* számoló kérdés: beírja (S.c a négyzet előtt); az utolsó lépés maga a dobás (S.dob) */
  var x = L.f.ki, V = x.vez, S; V.i++; V.hiba = 0; S = V.L[V.i]; if (!S) { x.vez = null; x.segFok = 1; elJon(L, V.veg); return; } x.a = S.a; x.w = S.dob ? "" : S.c; x.d = x.be = ""; x.pont = S.dob && S.pont || 0; mezoUrit(); ermek(L);
  if (S.dob) { x.cel = S.cel || 0; celoz(L); if (S.e === 25) jelol(L, "bull"); } else { pala(L); jelol(L, null); koppMezok(L, null); }
  gombok(L); mondat(L, S.t); if (!S.dob) jlFokusz();
}
function vezJo(L, gy, n) {   /* a végigvezetés utolsó lépése: itt csak a jó mezőre repül a nyíl (az első nyílnál bármelyik mező jó, ami annyit ér: 14 = dupla 7) */
  var x = L.f.ki, V = x.vez, S = V.L[V.i], g = S.gy || "D", v = KI.ertek([gy, n]), m = x.r - v; if (S.nagy ? m > 1 && KI.eler(x.m.lep, m, x.el.length - x.el.indexOf(null) - 1, x.m.meh, true) : S.paros ? v % 2 && m > 1 : S.cel ? m === S.cel : gy === g && n === S.e) { x.ir = false; return true; }
  hangHiba(); V.hiba++;
  mondat(L, V.hiba > 1 ? S.h[1] : S.paros ? (m < 2 ? "Az túl sok. Kisebb páratlan számot keress!" : x.r + " − " + v + " = " + m + ", az is páratlan. Milyen számmal lenne páros?") : n === S.e ? "A szám jó, de most a " + KI.GYN[g] + " gyűrűbe dobd!" : S.h[0]);
  if (V.hiba > 1) jelol(L, { mezo: [g, S.e] });
  return false;
}
function vezKesz(L) {
  var x = L.f.ki, V, S, v = parseInt(x.be, 10); if (!irE(x)) return; V = x.vez; S = V.L[V.i];
  if (x.be === "") { mondat(L, "Írd be a számot!"); return; }
  if (v === S.e) { hangCsilla(); vezLep(L); return; }
  x.be = ""; mezoUrit(); hangHiba(); V.hiba++; if (V.hiba > 1 && S.pont) { x.pont = S.pont; ermek(L); } pala(L);
  mondat(L, V.hiba > 2 ? "Ez " + S.e + ". Írd be a négyzetbe!" : S.h[V.hiba - 1]);
}

/* ── kiszálló ── */
function igaz(L) {
  var f = L.f, x = f.ki, t = vtTar(PALYA), max = KI.lepMax();
  if (!J.kiJatek) { J.kiJatek = true; t.jatek++; }
  vtKonyvel(t, { lep: x.m.lep, elsore: !x.rossz, vezetett: !!f.vezet, sor: KI.SORBAN, varj: true }, max);
  if (x.vez || x.vezetve) t.testver = KI.testver(x.m); else delete t.testver;   /* a végigvezetés után egy ugyanolyan, egyedül */
  (J.kiVolt || (J.kiVolt = [])).push(x.m.r); ment();
  x.kesz = true; x.fazis = "kesz"; x.sp = ["orul", false]; x.mar = 0; x.w = x.d = x.be = ""; x.vezetve = x.vezetve || !!x.vez; x.vez = null; if (x.m.nem) { x.mar = null; x.d = ["Nem lehet", "kiszállni."]; } x.leb = null; x.uz = f.felolvas = "Igaz!" + (x.allit ? " " + x.allit : ""); var szol = x.allit || !eleget("igaz");   /* a végigvezetés végén mindig elhangzik, mi volt a lényeg */
  DOBOHANG.szol("veg"); DOBOHANG.zene.szint(3); if (szol) mondd(x.uz);
  var allVege = taModE() && taAllomasVege();   /* a jó válasz pillanatában kell eldönteni (az értékelés lépteti a számlálót) */
  jlJo("Igaz!", null, function (tovabb) {
    var ki = function () { DOBOHANG.zene.all(); tovabb(); };
    var veg = allVege ? function () { L.allKesz = true; if (taUtolso()) bhVege(L, ki); else bhAllomas(L, tovabb); } : tovabb;
    KZ.varj(f, x.allit ? 4600 : 2400, veg);
  });
}

/* ── 🎬 bemutató: magától az első alkalommal, utána a „Segíts!” alól bármikor; mindig koppintásra megy tovább ── */
function bemutat(L, k) {
  var x = L.f.ki; x.bem = { k: k, i: -1, fut: false, tov: "", te: null, s1: "", volt: x.fazis, ny: x.ny }; x.ny = []; nyilak(L); lebeg(L, null); nevek(L); L.db.jegy++; bemLep(L);
}
function bemLep(L) {
  var x = L.f.ki, b = x.bem, S; b.i++; S = KI.BEMUT[b.k][b.i]; x.er = null;
  if (!S) { bemVege(L); return; }
  b.te = S.te || null; b.fut = !!S.dob; b.tov = S.dob || S.te ? "" : S.gomb || "Tovább"; b.s1 = S.jel || b.s1;
  if (S.te) { x.ny = []; nyilak(L); lebeg(L, "u"); sarkPoz(L, "var", false); }
  jelol(L, S.villog ? { gy: S.villog } : S.rajz || null); koppMezok(L, S.te || null); pala(L); gombok(L); mondat(L, S.t);
  if (S.dob) { if (L.db.fig) sarkPoz(L, "celoz", true); else lebeg(L, "s"); varj(L, 1300, function () { osszeall(L, "s", S.dob, S); }); }
}
function osszeall(L, ki, d, S) {   /* a nyíl beáll, a szám annyiszor ugrik ki a mezőből, ahányszor számít, és összeadódik */
  var x = L.f.ki, b = x.bem; b.fut = true; x.er = { d: d, bem: true, fok: 0, u: 1 }; pala(L); gombok(L);
  repit(L, ki, d, function () {
    jelol(L, { mezo: d });
    ugrik(L, d, function () { b.fut = false; b.tov = S.gomb || "Tovább"; gombok(L); mondat(L, S.utan); if (S.te) lebeg(L, "u"); });
  });
}
function bemKopp(L, gy, n) {
  var b = L.f.ki.bem, S = KI.BEMUT[b.k][b.i]; if (!S || !S.te || b.fut) return;
  if (!KI.bemJo(S.te, gy, n)) { mondat(L, KI.bemNem(S.te)); return; }
  L.f.ki.ny = []; nyilak(L); osszeall(L, "u", [gy, n], S);
}
function bemVege(L) {
  var x = L.f.ki, b = x.bem, t = vtTar(PALYA); if (!t.bem || typeof t.bem !== "object") t.bem = {}; t.bem[b.k] = 1; ment();
  x.ny = b.ny; x.bem = null; nyilak(L); nevek(L); jelol(L, null);
  if (b.volt === "jon") dobjon(L); else beallit(L);
}

function jegy(x) { return x.db > 2 ? 3 : 2; }   /* három nyílnál száz fölött is maradhat */
function nyom(L, t) {
  var x = L.f.ki;
  if (t === "zene") { hangGomb(); DOBOHANG.zene.valt(); gombok(L); return; }
  if (t === "tov") { if (x.bem && !x.bem.fut && x.bem.tov) { hangGomb(); bemLep(L); } return; }
  if (t === "seg") { segits(L); return; }
  if (t === "nem") { nemLehet(L); return; }
  if (t === "bem") { if (x.fazis === "jon" && !x.vez) { hangGomb(); bemutat(L, KI.bemKinal(x.m)); } return; }
  if (t === "dob") { vezKesz(L); return; }
  if (!irE(x)) return;
  if (t === "torol") x.be = x.be.slice(0, -1); else if (x.be.length < jegy(x)) x.be = x.be === "0" ? t : x.be + t; else return;
  hangGomb(); pala(L); var be = $("jl-beiras"); if (be.value !== x.be) be.value = x.be;
}
/* 🔄 elforgatott tablet: a kép rögtön a másik elrendezésre vált; ha épp repül egy nyíl, előbb megvárja (a következő feladat magától jól rajzolódik) */
var FORD = 0;
function fordul() {
  clearTimeout(FORD); FORD = setTimeout(function () {
    var L = JL, x = L && L.def === JELENETEK.kiszallo && L.db && L.f.ki, p = $("jl-panel"); if (!x || x.kesz || L.allKesz || !p || jlKeskenyE(p.clientWidth, L.def) === L.keskeny) return;
    if (x.fazis === "jon" && !(x.bem && x.bem.fut) || x.bem && !x.bem.fut) { L.ux = null; jlRajz(); } else fordul();   /* ux: az unikornis is az új helyére áll */
  }, 250);
}
window.addEventListener("resize", fordul);
JELENETEK.kiszallo = {
  allo: true,
  kep: function (L) {
    var t = L.keskeny, nez = t ? "telefon" : "laptop", N = CB.DOB[nez], U = N.uni; if (L.db && L.db.nez !== nez) L.ux = null;   /* másik elrendezés (elforgatva, vagy kinyílt a füzet): az unikornis is az új helyére áll */
    return { vb: "0 0 " + N.w + " " + N.h, tabla: null, uni: [U[0], U[1], U[2], -1], mezo: L.f.ki.kesz ? null : t ? [323, 53, 58, 42, "numeric"] : [1365, 241, 92, 62, "numeric"] };
  },
  jegyek: function (L) { return L && L.f && L.f.ki ? jegy(L.f.ki) : 2; },
  indit: function (L) { hatter(jlKeskenyE($("jl-panel").clientWidth, this) ? "telefon" : "laptop"); var kezd = function () { if (JL !== L) return; jlRajz(); indul(L); }; if (!bhBelep(L, HAZ, kezd)) setTimeout(kezd, 0); return true; },
  beir: function (L, be, ir) {   /* 📱 a telefon billentyűzete */
    var x = L.f.ki; if (!irE(x)) { be.value = ""; return; }
    x.be = be.value.replace(/[^0-9]/g, "").slice(0, jegy(x)); if (!ir && be.value !== x.be) be.value = x.be; hangGomb(); pala(L);
  },
  rajz: function (L) { return bhRajz(L, '<defs id="dob-defs"></defs><g id="dob-hat"></g>' + saj(CB.dobasElo(L.keskeny ? "telefon" : "laptop", "dob", { lec: L.f.ki.db > 1 })), HAZ); },
  utan: function (L) { felepit(L); },
  katt: function (L, t) {
    var x = L.f.ki, g = t.closest && t.closest(".ka-gomb"), z = t.closest && t.closest(".cb-mezo"), so = t.closest && t.closest(".cb-sor");
    if (so) { sorKopp(L, +so.getAttribute("data-i")); return; }
    if (g) { nyom(L, g.getAttribute("data-t")); return; }
    if (z) { var gy = z.getAttribute("data-gy"), n = +z.getAttribute("data-n"); if (x.bem) bemKopp(L, gy, n); else if (dobE(x)) dobKopp(L, gy, n); return; }
    if (!(t.closest && t.closest(".cb-tabla"))) return;   /* a táblára, de nem a gyűrűre koppintott */
    if (x.bem && x.bem.te) bemKopp(L, "", 0); else if (dobE(x) && hova(x) !== "D") mondat(L, hova(x) === "S" ? "A szimplába dobj! Az a két széles sáv." : "Koppints egy mezőre!"); else if (dobE(x)) ritkul(L, "gyuru", "A dupla gyűrűbe dobj! Az a villogó sáv a tábla szélén.", "A dupla gyűrűbe dobj!"); else if (irE(x)) mondat(L, "Ezt a számot írd be a krétatáblára!");
  },
  bill: function (L, d) {
    var x = L.f.ki; if (x.kesz) return false;
    if (x.bem) { if (d === "Enter") nyom(L, "tov"); return true; }
    if (!irE(x)) return true;
    nyom(L, d === "Backspace" ? "torol" : d === "Enter" ? "dob" : d); return true;
  },
  gepi: function (L) {
    var x = L.f.ki, g = function (t) { return '#jl-svg .ka-gomb[data-t="' + t + '"]'; }, mz = function (d) { return '#jl-svg .cb-mezo[data-gy="' + d[0] + '"][data-n="' + d[1] + '"]'; };
    if (x.bem) { var S = KI.BEMUT[x.bem.k][x.bem.i]; return { katt: x.bem.fut ? [] : S && S.te && !x.bem.tov ? [mz(S.te === "B" ? ["D", 25] : [S.te, 7])] : [g("tov")] }; }
    if (dobE(x) && x.el && !x.vez) {   /* előre bemondva: a rossz helytől kiüríti a tervet, aztán a következő jó dobás */
      if (x.m.nem) return { katt: [g("nem")], rossz: mz(["T", 20]) };
      var c = KI.elTart(x.m, x.el).length; return { katt: [x.el[c] ? '#jl-svg .cb-sor[data-i="' + c + '"]' : mz(KI.elKov(x.m, x.el))], rossz: nemE(x) ? g("nem") : mz(["S", 1]) };
    }
    if (dobE(x) && x.db > 1) { var S2 = x.vez && x.vez.L[x.vez.i]; return { katt: [mz(S2 ? [S2.gy, S2.e] : KI.kovDobas(x.m.lep, x.r, x.m.meh))], rossz: mz(["S", x.r % 2 ? 2 : 1]) }; }
    if (dobE(x)) return { katt: [mz(["D", x.r / 2])], rossz: mz(["D", x.r === 2 ? 2 : 1]) };
    if (!irE(x)) return { katt: [] };
    var e = x.vez.L[x.vez.i].e; return { gepel: e, sor: "Backspace Backspace " + String(e).split("").join(" ") };
  }
};
})();
