/* ============ 6m2) 📐 TÉRZÁR — térgeometriás formák a Számzár-bódéban (Lili Alakzatok, 1. kódkör, 2026-12-04) ============
   Terv: terv/dolgozat-lili-alakzatok-tervlap.html (✅ mind A) · kutatás: Matekos\terlatas-kutatas-alakzatok.md · recept: src/dolgozatok.js
   Ugyanaz a jelenet (JELENETEK.szamzar), a feladaton x.ter = true: a rajz, a koppintás és a gépi próba ide ágazik el.
   FORMÁK (SZZ_GYART kulcsai, a recept „formak” / „lakatok” / „lada” mezőjében):
     alaprajz  — térhatású kiskocka-építmény → a gyerek a 3 × 3-as alaprajz-zár tárcsáira (0–4) tekeri, hány kocka áll egy-egy mezőn
     kockaszam — ugyanaz az építmény → hány kockából áll (a rejtettekkel együtt), kétjegyű zárra
     hiany     — az építmény egy átlátszó 3 × 3 × 3-as (néha 2 × 2 × 2-es) kocka-keretben → hány kiskocka hiányzik, hogy kocka legyen
     nezet     — „rajzold le, amit a szem lát”: négyzetrácson koppintással beszínezi a szemből látott alakot, Kész
     lec       — test (kocka, téglatest, hasáb, gúla): megjelöli a lapokat / csúcsokat / éleket (sorban: lap → csúcs → él), a számot a zárra
     elpar     — téglatest két kiemelt éle: kinyitja az igaz szavak lakatját (nincs közös pontjuk · egy közös pontjuk van · párhuzamosak ·
                 metszők · merőlegesek · kitérők — több is igaz lehet), Kész
     szog      — szög-számlap: a pöttyre koppintva a kar odaugrik („Állíts be tompaszöget!”), vagy a szög áll, és a nevét nyitja ki
     halo-el   — téglatest hálója négyzetrácson: a három színes él hossza cm-ben, három tárcsán; jó → a háló helyén a téglatest
     2. KÓDKÖR (12-04): szakasz · sokszog · racsrajz · halo-hajt — lásd lent, a „2. KÓDKÖR” résznél
   KÉP-SZABÁLYOK (tervlap 3. pont): az építmény mindig EGYÉRTELMŰ — a néző felé nem nő (minden oszlop teteje látszik), nincs lyuk;
   a lap sarkán ★ = ugyanaz a ★ az alaprajz sarkán (így látszik, melyik mező melyik oszlop). Forgatás: ↻ gomb, negyed fordulat,
   a fő nézetre pattan; a recept „forgat” mezője lakatonként mondja meg, hányszor (9 = szabadon, 0 = álló kép, mint a felvételin).
   HIBA (9/4. döntés A): az építmény rétegenként szétnyílik, a rejtett kocka rózsaszínen felvillan; 2. hibától szóbeli tipp is.
   JÓ: „klakk”, és az építmény kockánként felépül (puha „tok”-ok). A háló hajtogatás-animációja a 2. kódkörben jön. */

var TZ_K = { teto: "#e6dcf7", bal: "#c3b2ea", jobb: "#a592d8", vonal: "#4a3c5e", rozsa: "#f59bb0", lap: "#cfe8c4", lapEl: "#7fae73" };
var TZ_JEL = "#e0417a";
var TZ_SZOG_NEV = { hegyes: "hegyesszög", derek: "derékszög", tompa: "tompaszög", egyenes: "egyenesszög", homoru: "homorú szög", teljes: "teljesszög" };
var TZ_SZOG_TARGY = { hegyes: "hegyesszöget", derek: "derékszöget", tompa: "tompaszöget", egyenes: "egyenesszöget", homoru: "homorú szöget", teljes: "teljesszöget" };
var TZ_ELPAR_SZO = [["nincs", "nincs közös pontjuk"], ["egy", "egy közös pontjuk van"], ["par", "párhuzamosak"], ["metsz", "metszők"], ["mero", "merőlegesek"], ["kiter", "kitérők"]];
var TZ_HALO_SZIN = ["#e0417a", "#3f8fd0", "#3f9a52"];

/* ═════════════════ ÉPÍTMÉNY: magasság-térkép (sor r, oszlop c), forgatás, rejtett kockák ═════════════════ */
function tzForgat(G, k) {   /* negyed fordulat az óramutató irányába, k-szor (a ★ sarka: i → i + k) */
  k = ((k % 4) + 4) % 4; var n = G.length;
  for (var q = 0; q < k; q++) { var R = []; for (var r = 0; r < n; r++) { R.push([]); for (var c = 0; c < n; c++) R[r].push(G[n - 1 - c][r]); } G = R; }
  return G;
}
function tzOssz(G) { var s = 0; G.forEach(function (sor) { sor.forEach(function (v) { s += v; }); }); return s; }
function tzVan(G, c, r, z) { return r >= 0 && c >= 0 && r < G.length && c < G.length && z >= 0 && z < G[r][c]; }
/* rejtett kocka: mindhárom látható lapja (felül, jobb-elöl, bal-elöl) egy másik kockához ér */
function tzRejtett(G) {
  var L = []; for (var r = 0; r < G.length; r++) for (var c = 0; c < G.length; c++) for (var z = 0; z < G[r][c]; z++)
    if (tzVan(G, c, r, z + 1) && tzVan(G, c + 1, r, z) && tzVan(G, c, r + 1, z)) L.push(c + "," + r + "," + z);
  return L;
}
/* a NÉZŐ felől egyértelmű építmény (a néző a jobb-alsó sarok felől néz: a magasság arra nem nő) */
function tzEpitmeny(n, maxH, min, max, rejtettKell) {
  for (var t = 0; t < 400; t++) {
    var G = [], r, c;
    for (r = 0; r < n; r++) { G.push([]); for (c = 0; c < n; c++) G[r].push(0); }
    for (r = n - 1; r >= 0; r--) for (c = n - 1; c >= 0; c--) {
      var alap = Math.max(r < n - 1 ? G[r + 1][c] : 0, c < n - 1 ? G[r][c + 1] : 0), pl = Math.random() < .42 ? 0 : Math.random() < .78 ? 1 : 2;
      if (!alap && Math.random() < .3) pl = 0;
      G[r][c] = Math.min(maxH, alap + pl);
    }
    var s = tzOssz(G), nem0 = 0, mx = 0;
    G.forEach(function (sor) { sor.forEach(function (v) { if (v) nem0++; if (v > mx) mx = v; }); });
    if (s < min || s > max || nem0 < Math.min(4, n * n - 1) || mx < 2) continue;
    if (rejtettKell && !tzRejtett(G).length) continue;
    return G;
  }
  return n === 2 ? [[2, 1], [1, 0]] : [[3, 2, 1], [2, 1, 0], [1, 0, 0]];
}
/* a forgatás-keret a receptből: lakatonként (forgat: [9, 2, 1, 0]), a láda mindig álló kép */
function tzForgKeret() {
  var dz = szzRecept(), F = dz.forgat || [], i = (J && J.allomasIdx || 1) - 1;
  return i >= 0 && i < F.length ? F[i] : 0;
}
function tzKonnyu() { return (J && J.allomasIdx || 1) <= 1; }
/* az építmény-feladatok közös váza: B = a nézet (egyértelmű), A = az alaprajz a ★ szerint elforgatva */
function tzEpitX(forma, n, maxH, min, max, rejtettKell, i) {
  var B = tzEpitmeny(n, maxH, min, max, rejtettKell);
  var m = forma === "alaprajz" && (tzKonnyu() || i === 0) ? 3 : veletlen(0, 3), j = (3 - m + 4) % 4;
  return { ter: true, forma: forma, n: n, A: tzForgat(B, 4 - j), m: m, j: j, rot: 0, forg: tzForgKeret(), db: tzOssz(B) };
}
function tzNezet(x) { return tzForgat(x.A, x.j + x.rot); }
function tzIndexek(x) {   /* a nézet minden mezőjéhez: melyik alaprajz-mező (tárcsa) tartozik hozzá */
  var I = []; for (var r = 0; r < x.n; r++) { I.push([]); for (var c = 0; c < x.n; c++) I[r].push(r * x.n + c); }
  return tzForgat(I, x.j + x.rot);
}
function tzSzamTar(cimkek) { return cimkek.map(function (c) { return { v: 0, max: 9, cimke: c }; }); }
function tzTarSzam(x) { var v = 0; x.tar.forEach(function (t) { v = v * 10 + t.v; }); return v; }

/* ═════════════════ A FORMÁK (SZZ_GYART) ═════════════════ */
SZZ_GYART.alaprajz = function (dz, n, i) {
  var k = tzKonnyu(), x = tzEpitX("alaprajz", 3, k ? 3 : 4, k ? 4 : 6, k ? 8 : 12, !k && i % 2 === 1, i);
  x.zar = "racs"; x.tar = []; for (var q = 0; q < 9; q++) x.tar.push({ v: 0, max: 4 });
  x.fokusz = null;   /* fény-kapocs: a kiemelt alaprajz-mező (0–8) — a tárcsa és az oszlop együtt világít */
  x.cel = x.A.map(function (s) { return s.join(""); }).join("/");
  x.kerdes = "Tekerd be az alaprajzot: hány kocka áll egy-egy mezőn? Aztán húzd meg a kart!";
  x.felolvas = "Hány kocka áll egy-egy mezőn? Tekerd be az alaprajzra! A csillag mutatja, melyik sarok melyik. Aztán húzd meg a kart!";
  x.naplo = "alaprajz " + x.cel;
  return x;
};
SZZ_GYART.kockaszam = function (dz, n, i) {
  var x = tzEpitX("kockaszam", 3, 4, 6, 14, true, i);
  x.zar = "szam"; x.tar = tzSzamTar(["t", "e"]); x.zarCimke = "kocka"; x.cel = x.db;
  x.kerdes = "Hány kockából áll? Tekerd be, és húzd meg a kart!";
  x.felolvas = "Hány kockából áll ez az építmény? A bújtatott kockákat is számold! Tekerd be, és húzd meg a kart!";
  x.naplo = "kockaszám " + x.db;
  return x;
};
SZZ_GYART.hiany = function (dz, n, i) {
  var s = Math.random() < .25 ? 2 : 3, x = tzEpitX("hiany", s, s, s === 2 ? 3 : 8, s === 2 ? 6 : 18, false, i);
  x.keret = s; x.zar = "szam"; x.tar = tzSzamTar(["t", "e"]); x.zarCimke = "hiányzik"; x.cel = s * s * s - x.db;
  x.kerdes = "Hány kiskocka hiányzik, hogy nagy kocka legyen belőle?";
  x.felolvas = "Az építmény egy nagy kocka része. Hány kiskocka hiányzik még, hogy kocka legyen belőle? Tekerd be, és húzd meg a kart!";
  x.naplo = "hiány " + s + "x" + s + "x" + s + " − " + x.db;
  return x;
};
SZZ_GYART.nezet = function (dz, n, i) {
  var x = tzEpitX("nezet", 3, 4, 5, 12, false, i);
  x.cellak = {}; x.cel = "nezet";
  x.kerdes = "Rajzold le, amit a szem lát! Koppints a négyzetekre, aztán a Kész lakatra.";
  x.felolvas = "Mit lát a szem, ha szemből nézi az építményt? Rajzold le: koppints a négyzetekre! Aztán a Kész lakatra.";
  x.naplo = "nézet " + tzNezet(x).map(function (s) { return s.join(""); }).join("/");
  return x;
};
SZZ_GYART.lec = function (dz, n, i) {
  var mit = ["lap", "csucs", "el"][(J.tzLec || 0) % 3];   /* a pályán sorban: lap → csúcs → él (a kutatás nehézségi sora) */
  J.tzLec = (J.tzLec || 0) + 1;
  var T = tzTestek(), t = T[veletlen(0, T.length - 1)], g = tzGeo(t);
  var db = mit === "lap" ? g.F.length : mit === "csucs" ? g.V.length : g.E.length, szo = { lap: "lapja", csucs: "csúcsa", el: "éle" }[mit];
  return { ter: true, forma: "lec", test: t.id, mit: mit, jel: [], zar: "szam", tar: tzSzamTar(["t", "e"]), zarCimke: { lap: "lap", csucs: "csúcs", el: "él" }[mit], cel: db,
    kerdes: "Hány " + szo + " van? Koppints mindegyikre, aztán tekerd be!",
    felolvas: "Hány " + szo + " van ennek a testnek? Koppints mindegyikre, hogy ne maradjon ki egy sem! A szaggatott vonal a hátsó él. Aztán tekerd be a számot, és húzd meg a kart!",
    naplo: t.nev + " " + mit + " " + db };
};
SZZ_GYART.elpar = function (dz, n, i) {
  /* 12-05: a fajták körbejárnak a pályán (véletlen kezdéssel) — 3 élpárban mind a három előjön */
  if (J.tzElpar == null) J.tzElpar = veletlen(0, 2);
  var g = tzGeo(tzTestek()[1]), E = g.E, fajta = ["metsz", "par", "kiter"][J.tzElpar++ % 3], a, b, t;
  for (t = 0; t < 200; t++) {
    a = E[veletlen(0, E.length - 1)]; b = E[veletlen(0, E.length - 1)];
    if (a === b) continue;
    var f = tzElViszony(g, a, b);
    if (f === fajta) break;
  }
  var v = tzElViszony(g, a, b), jo = { nincs: v !== "metsz", egy: v === "metsz", par: v === "par", metsz: v === "metsz", mero: v === "metsz", kiter: v === "kiter" };
  return { ter: true, forma: "elpar", test: "teglatest", ek: [a.k, b.k], szavak: TZ_ELPAR_SZO.map(function (w) { return { id: w[0], sz: w[1], jo: jo[w[0]], nyit: false }; }),
    cel: "elpar", helyes: v, kerdes: "Mi igaz a piros és a kék élre? Nyisd ki az igazak lakatját, aztán a Kész lakatot!",
    felolvas: "Nézd meg a piros és a kék élt! Mi igaz rájuk? Nyisd ki az összes igaz lakatot! Több is lehet. Aztán koppints a Kész lakatra!", naplo: "élpár " + v };
};
SZZ_GYART.szog = function (dz, n, i) {
  var nev = ((J.tzSzog = (J.tzSzog || 0) + 1) % 2) === 0, fajtak = ["hegyes", "derek", "tompa", "egyenes", "homoru", "teljes"];
  var cel = fajtak[veletlen(0, 5)], x = { ter: true, forma: "szog", nev: nev, cel: cel, helyes: cel };
  if (nev) {
    x.szog = tzSzogPelda(cel);
    x.szavak = fajtak.map(function (f) { return { id: f, sz: TZ_SZOG_NEV[f], jo: f === cel, nyit: false }; });
    x.kerdes = "Milyen szög ez? Nyisd ki a nevét, aztán a Kész lakatot!";
    x.felolvas = "Milyen szöget zár be a két kar? Nyisd ki a nevének a lakatját, aztán koppints a Kész lakatra!";
  } else {
    do { x.szog = 15 * veletlen(1, 23); } while (tzSzogFajta(x.szog) === cel);
    x.kerdes = "Állíts be " + TZ_SZOG_TARGY[cel] + "! Koppints egy pöttyre, aztán a Kész lakatra.";
    x.felolvas = "Állíts be " + TZ_SZOG_TARGY[cel] + "! Koppints egy pöttyre a körön: a kar odaugrik. Aztán koppints a Kész lakatra!";
  }
  x.naplo = (nev ? "szög neve " : "szög beállítás ") + cel;
  return x;
};
SZZ_GYART["halo-el"] = function (dz, n, i) {
  J.tzHalo = (J.tzHalo || 0) + 1;
  var u = J.tzHalo === 1 ? 1 : veletlen(1, 2), d;   /* az első hálónál 1 cm a négyzet, utána néha 2 cm */
  do { d = [veletlen(2, 4), veletlen(1, 3), veletlen(1, 3)]; } while (d[0] === d[1] || d[1] === d[2] || d[0] === d[2]);
  return { ter: true, forma: "halo-el", d: d, u: u, zar: "cm", tar: [0, 1, 2].map(function (k) { return { v: 0, max: 9, szin: TZ_HALO_SZIN[k] }; }),
    cel: d.map(function (q) { return q * u; }).join("-"),
    kerdes: "Milyen hosszú a három színes él? Egy kis négyzet oldala " + u + " cm. Tekerd be, és húzd meg a kart!",
    felolvas: "Ez egy téglatest hálója. Milyen hosszú a piros, a kék és a zöld él? Egy kis négyzet oldala " + szo(u) + " centiméter. Tekerd be, és húzd meg a kart!",
    naplo: "háló " + d.join("x") + " · " + u + " cm" };
};

/* ═════════════════ TESTEK (lap–él–csúcs, él-párok): csúcsok + lapok, a többit a gép számolja ═════════════════ */
function tzTestek() {
  var ot = [];
  for (var q = 0; q < 5; q++) { var a = -Math.PI / 2 - .25 + q * 2 * Math.PI / 5;   /* egy csúcsa néz előre: a ferde vetítésben egyik lap sem nyomódik össze (12-04) */ ot.push([1.3 + 1.3 * Math.cos(a), 1.3 + 1.3 * Math.sin(a)]); }
  var hasab5V = ot.map(function (p) { return [p[0], p[1], 0]; }).concat(ot.map(function (p) { return [p[0], p[1], 2.2]; }));
  var hasab5F = [[0, 1, 2, 3, 4], [5, 6, 7, 8, 9]];
  for (q = 0; q < 5; q++) hasab5F.push([q, (q + 1) % 5, (q + 1) % 5 + 5, q + 5]);
  return [
    { id: "kocka", nev: "kocka", V: tzDoboz(2, 2, 2).V, F: tzDoboz(2, 2, 2).F },
    { id: "teglatest", nev: "téglatest", V: tzDoboz(3, 1.5, 1.9).V, F: tzDoboz(3, 1.5, 1.9).F },
    { id: "hasab3", nev: "háromszög alapú hasáb", V: [[0, 0, 0], [2.6, 0, 0], [1.3, 0, 2], [0, 2.3, 0], [2.6, 2.3, 0], [1.3, 2.3, 2]],
      F: [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]] },
    { id: "gula4", nev: "négyzet alapú gúla", V: [[0, 0, 0], [2.4, 0, 0], [2.4, 2.4, 0], [0, 2.4, 0], [1.2, 1.2, 2.5]], F: [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]] },
    { id: "gula3", nev: "háromszög alapú gúla", V: [[0, 0, 0], [2.8, 0, 0], [1.1, 2.3, 0], [1.4, .8, 2.5]], F: [[0, 1, 2], [0, 1, 3], [1, 2, 3], [2, 0, 3]] },
    { id: "hasab5", nev: "ötszög alapú hasáb", V: hasab5V, F: hasab5F }
  ];
}
function tzDoboz(a, b, c) {
  return { V: [[0, 0, 0], [a, 0, 0], [a, b, 0], [0, b, 0], [0, 0, c], [a, 0, c], [a, b, c], [0, b, c]],
    F: [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]] };
}
var TZ_OK = .36;   /* ferde vetítés (mint a tankönyvben): a mélység jobbra-fel, félhosszan */
function tzGeo(t) {
  var V = t.V, F = t.F, kp = [0, 0, 0], d = [-TZ_OK, 1, -TZ_OK];
  V.forEach(function (p) { kp[0] += p[0] / V.length; kp[1] += p[1] / V.length; kp[2] += p[2] / V.length; });
  var lapok = F.map(function (f, fi) {
    var n = [0, 0, 0], c = [0, 0, 0];
    f.forEach(function (vi, q) {
      var a = V[vi], b = V[f[(q + 1) % f.length]];
      n[0] += (a[1] - b[1]) * (a[2] + b[2]); n[1] += (a[2] - b[2]) * (a[0] + b[0]); n[2] += (a[0] - b[0]) * (a[1] + b[1]);
      c[0] += a[0] / f.length; c[1] += a[1] / f.length; c[2] += a[2] / f.length;
    });
    if (n[0] * (c[0] - kp[0]) + n[1] * (c[1] - kp[1]) + n[2] * (c[2] - kp[2]) < 0) n = [-n[0], -n[1], -n[2]];
    return { i: fi, v: f, c: c, lat: n[0] * d[0] + n[1] * d[1] + n[2] * d[2] < -1e-6 };
  });
  var Em = {}, E = [];
  lapok.forEach(function (l) {
    l.v.forEach(function (a, q) {
      var b = l.v[(q + 1) % l.v.length], k = Math.min(a, b) + "-" + Math.max(a, b);
      if (!Em[k]) { Em[k] = { k: k, a: Math.min(a, b), b: Math.max(a, b), lat: false }; E.push(Em[k]); }
      if (l.lat) Em[k].lat = true;
    });
  });
  var Vl = V.map(function (p, i) { return { i: i, p: p, lat: lapok.some(function (l) { return l.lat && l.v.indexOf(i) >= 0; }) }; });
  return { t: t, V: Vl, F: lapok, E: E };
}
function tzElViszony(g, a, b) {
  if (a.a === b.a || a.a === b.b || a.b === b.a || a.b === b.b) return "metsz";
  var P = g.t.V, ir = function (e) { var p = P[e.a], q = P[e.b]; return [q[0] - p[0], q[1] - p[1], q[2] - p[2]].map(function (v) { return Math.abs(v) > 1e-6 ? 1 : 0; }).join(""); };
  return ir(a) === ir(b) ? "par" : "kiter";
}
/* a test vetülete egy dobozba illesztve: pont → [x, y] */
function tzVetit(g, box) {
  var raw = g.t.V.map(function (p) { return [p[0] + TZ_OK * p[1], -(p[2] + TZ_OK * p[1])]; });
  var x0 = Math.min.apply(null, raw.map(function (p) { return p[0]; })), x1 = Math.max.apply(null, raw.map(function (p) { return p[0]; }));
  var y0 = Math.min.apply(null, raw.map(function (p) { return p[1]; })), y1 = Math.max.apply(null, raw.map(function (p) { return p[1]; }));
  var s = Math.min(box.w / (x1 - x0), box.h / (y1 - y0), 120), ox = box.x + box.w / 2 - s * (x0 + x1) / 2, oy = box.fel ? box.y - s * y0 : box.y + box.h / 2 - s * (y0 + y1) / 2;   /* fel: a teteje a doboz tetején */
  return function (p) { return [ox + s * (p[0] + TZ_OK * p[1]), oy - s * (p[2] + TZ_OK * p[1])]; };
}

/* ═════════════════ RAJZ ═════════════════ */
var TZ_STILUS = '<style>.tz-ugr{animation:tzUgr .34s cubic-bezier(.3,1.5,.5,1) both}@keyframes tzUgr{from{transform:translateY(-46px);opacity:0}to{transform:none;opacity:1}}' +
  '.tz-villan polygon{animation:tzVillan .45s ease-in-out 6 alternate}@keyframes tzVillan{from{fill:#fff}to{fill:#f59bb0}}' +
  '.tz-nyil{animation:tzNyil .55s ease-out both}@keyframes tzNyil{from{transform:translateY(var(--dy))}to{transform:none}}' +
  '.tz-be{animation:tzBe .9s ease-out both}@keyframes tzBe{from{opacity:0}to{opacity:1}}.tz-ki{animation:tzBe .5s ease-in reverse both}' +
  '.tz-csusz{animation:tzCsusz 1s cubic-bezier(.3,1.2,.5,1) both}@keyframes tzCsusz{from{transform:translate(var(--dx),var(--dy));opacity:0}to{transform:none;opacity:1}}' +
  '.tz-feny{animation:tzFeny 1.3s ease-in-out both}@keyframes tzFeny{0%{opacity:0}30%{opacity:1}100%{opacity:0}}' +
  '@keyframes tzRaful{0%{transform:none;opacity:0}8%{transform:none;opacity:.92}38%,74%{transform:var(--m);opacity:.88}96%{transform:none;opacity:.92}100%{transform:none;opacity:0}}' +
  '@keyframes tzBeKi{0%{opacity:0}8%,90%{opacity:1}100%{opacity:0}}' +
  '.tz-rajzol{stroke-dasharray:100;animation:tzRajzol 1.1s ease-out both}@keyframes tzRajzol{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}' +
  '@keyframes tzKarHuz{0%{transform:rotate(0)}35%{transform:rotate(78deg)}55%{transform:rotate(78deg)}80%{transform:rotate(-8deg)}100%{transform:rotate(0)}}' +
  '@media (prefers-reduced-motion:reduce){.tz-ugr,.tz-villan polygon,.tz-nyil,.tz-be,.tz-ki,.tz-rajzol,.tz-csusz{animation:none}.tz-feny{display:none}}</style>';
function tzRajz(JL, x) {
  var s = '<defs><linearGradient id="szz-gTar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f1830"/><stop offset=".25" stop-color="#4a3c5e"/><stop offset=".75" stop-color="#4a3c5e"/><stop offset="1" stop-color="#1f1830"/></linearGradient></defs>' + TZ_STILUS + szzHatter();
  var f = x.forma;
  if (f === "alaprajz" || f === "kockaszam" || f === "hiany") s += tzEpitSvg(x) + tzZarSvg(x) + tzForgGomb(x) + (f === "alaprajz" ? tzMegmutatSvg(x) : '');
  else if (f === "nezet") s += tzEpitSvg(x) + tzRacsSvg(x) + szzKeszGomb(tzRacsDb(x) > 0);
  else if (f === "lec") s += tzTestSvg(x) + tzZarSvg(x);
  else if (f === "elpar") s += tzTestSvg(x) + tzSzavakSvg(x) + szzKeszGomb(x.szavak.some(function (w) { return w.nyit; }));
  else if (f === "szog") s += tzSzogSvg(x) + (x.nev ? tzSzavakSvg(x) + szzKeszGomb(x.szavak.some(function (w) { return w.nyit; })) : szzKeszGomb(true));
  else if (f === "halo-el") s += tzHaloSvg(x) + tzZarSvg(x);
  else if (f === "szakasz") s += tzSzakaszRajz(x) + tzSzavakSvg(x) + szzKeszGomb(x.szavak.some(function (w) { return w.nyit; }));
  else if (f === "sokszog") s += tzSokszogSvg(x) + szzKeszGomb(x.szavak.some(function (w) { return w.nyit; }));
  else if (f === "racsrajz") s += tzRacsrajzSvg(x) + szzKeszGomb(x.pontok.length >= (x.fajta === "teglalap" ? 4 : 1));
  else if (f === "halo-hajt") s += tzHajtSvg(x) + tzSzavakSvg(x) + szzKeszGomb(x.szavak.some(function (w) { return w.nyit; }));
  x.villan = false;   /* a felvillanás és a szétnyílás mozdulata csak egyszer, a hiba pillanatában */
  return s;
}
function tzPt(p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }
function tzSokszog(pts, fill, extra) { return '<polygon points="' + pts.map(tzPt).join(" ") + '" fill="' + fill + '" stroke="' + TZ_K.vonal + '" stroke-width="2.4" stroke-linejoin="round"' + (extra || "") + '/>'; }

/* --- az építmény (izometrikus): o = { x, y, a } --- */
function tzIso(o, X, Y, Z) { return [o.x + (X - Y) * o.a * .866, o.y + (X + Y) * o.a / 2 - Z * o.a]; }
function tzKockaSvg(o, X, Y, Z, rozsa, feny) {
  var P = function (a, b, c) { return tzIso(o, a, b, c); };
  return tzSokszog([P(X, Y, Z + 1), P(X + 1, Y, Z + 1), P(X + 1, Y + 1, Z + 1), P(X, Y + 1, Z + 1)], feny ? "#fff3b0" : rozsa ? "#fde0e8" : TZ_K.teto) +
    tzSokszog([P(X + 1, Y, Z), P(X + 1, Y + 1, Z), P(X + 1, Y + 1, Z + 1), P(X + 1, Y, Z + 1)], feny ? "#efc248" : rozsa ? "#f7b6c8" : TZ_K.jobb) +
    tzSokszog([P(X, Y + 1, Z), P(X + 1, Y + 1, Z), P(X + 1, Y + 1, Z + 1), P(X, Y + 1, Z + 1)], feny ? "#f7d978" : rozsa ? "#fbcad7" : TZ_K.bal);
}
function tzEpitSvg(x) {
  var V = tzNezet(x), n = x.n, szet = !!x.szet;
  var a = szet ? (n === 2 ? 46 : 34) : n === 2 ? 64 : 52, o = { x: 225, y: 412 - n * a, a: a }, emel = 1.1,
    T = !szet && x.forma !== "nezet" ? tzZarTeteje(x) : null;
  if (T != null) {   /* 12-04, a producer: a számolandó teteje egy vonalban a zár beíró helyével (a tárcsák tetejével) */
    var m = 0; V.forEach(function (so, rr) { so.forEach(function (h, cc) { if (h) m = Math.min(m, (cc + rr) / 2 - h); }); });
    if (x.keret) m = Math.min(m, -x.keret);
    a = Math.min(a, (452 - T) / (n - m)); o = { x: 225, y: T - m * a, a: a };
  }
  x._o = szet ? null : o;   /* a „ráfekvés” bemutatóhoz */
  var s = '<g class="tz-epit">';   /* szétnyílva (emel): a rétegek között egy kocka-magasság rés, minden réteg teteje látszik */
  s += '<rect x="0" y="0" width="440" height="470" fill="#fff" fill-opacity=".001"/>';
  /* a lap (alaprajz-rács) vastagsággal */
  var P = function (X, Y, Z) { return tzIso(o, X, Y, Z); }, d8 = [0, 9];
  var lap = [P(0, 0, 0), P(n, 0, 0), P(n, n, 0), P(0, n, 0)];
  s += '<polygon points="' + [lap[3], lap[2], lap[1], [lap[1][0], lap[1][1] + d8[1]], [lap[2][0], lap[2][1] + d8[1]], [lap[3][0], lap[3][1] + d8[1]]].map(tzPt).join(" ") + '" fill="' + TZ_K.lapEl + '" stroke="' + TZ_K.vonal + '" stroke-width="2.4"/>';
  s += tzSokszog(lap, TZ_K.lap);
  var kap = x.forma === "alaprajz" && !x.nyitva, IX = tzIndexek(x), fk = kap ? x.fokusz : null;   /* fény-kapocs */
  for (var q = 1; q < n; q++) s += '<path d="M' + tzPt(P(q, 0, 0)) + 'L' + tzPt(P(q, n, 0)) + 'M' + tzPt(P(0, q, 0)) + 'L' + tzPt(P(n, q, 0)) + '" stroke="' + TZ_K.lapEl + '" stroke-width="2"/>';
  if (kap) for (var rr = 0; rr < n; rr++) for (var cc = 0; cc < n; cc++) {
    var be = IX[rr][cc] === fk;
    s += '<polygon class="tz-oszlop" data-i="' + IX[rr][cc] + '" points="' + [P(cc, rr, 0), P(cc + 1, rr, 0), P(cc + 1, rr + 1, 0), P(cc, rr + 1, 0)].map(tzPt).join(" ") + '" fill="' + (be ? "#fff3b0" : "#fff") + '" fill-opacity="' + (be ? 1 : .001) + '" stroke="' + (be ? TZ_JEL : "none") + '" stroke-width="3" style="cursor:pointer"/>';
  }
  var vc = (x.m + x.j + x.rot) % 4, sarok = [[0, 0], [n, 0], [n, n], [0, n]][vc], ki = [sarok[0] - n / 2, sarok[1] - n / 2], kh = Math.sqrt(ki[0] * ki[0] + ki[1] * ki[1]);
  var csp = P(sarok[0] + ki[0] / kh * .42, sarok[1] + ki[1] / kh * .42, 0), csillag = dzCsillag(csp[0], csp[1], 15, TZ_JEL, "#8a1f45");
  if (vc === 0) s += csillag;   /* a hátsó sarok: a kockák mögé */
  /* a kockák: rétegenként (alulról), a rétegen belül hátulról előre — a jó válasznál oszloponként, alulról épülnek fel */
  var rejt = {}; tzRejtett(V).forEach(function (k) { rejt[k] = true; });
  var sor = 0, ido = {}, ep = x.nyitva && x.epul && x.forma !== "nezet";
  for (var osz = 0; osz <= 2 * n; osz++) for (var r = 0; r < n; r++) { var c = osz - r; if (c < 0 || c >= n) continue; for (var z = 0; z < V[r][c]; z++) ido[c + "," + r + "," + z] = sor++; }
  var mx = 0; V.forEach(function (so) { so.forEach(function (v) { mx = Math.max(mx, v); }); });
  for (z = 0; z < mx; z++) {
    var dy = szet ? z * emel * a : 0, g = '';
    for (osz = 0; osz <= 2 * n; osz++) for (r = 0; r < n; r++) {
      c = osz - r; if (c < 0 || c >= n || z >= V[r][c]) continue;
      var kk = c + "," + r + "," + z, roz = szet && rejt[kk];
      var k = tzKockaSvg({ x: o.x, y: o.y - dy, a: a }, c, r, z, roz && !x.villan, fk != null && IX[r][c] === fk);
      if (kap) k = '<g class="tz-oszlop" data-i="' + IX[r][c] + '" style="cursor:pointer">' + k + '</g>';
      if (ep) k = '<g class="tz-ugr" style="animation-delay:' + (ido[kk] * .11).toFixed(2) + 's">' + k + '</g>';
      else if (roz && x.villan) k = '<g class="tz-villan">' + k + '</g>';
      g += k;
    }
    s += x.villan && dy ? '<g class="tz-nyil" style="--dy:' + dy.toFixed(0) + 'px">' + g + '</g>' : g;
  }
  if (vc !== 0) s += csillag;
  if (x.keret && !szet) s += tzKeretSvg(o, x.keret);
  if (x.forma === "nezet") s += tzSzemSvg(o, n);
  if (szet) s += '<text x="225" y="458" text-anchor="middle" font-size="17" fill="#6b4416"' + SZZ_FR + '>Koppints rá, és összeáll.</text>';
  return s + '</g>';
}
function tzKeretSvg(o, k) {   /* az átlátszó nagy kocka: a hátsó élek szaggatottak */
  var P = function (X, Y, Z) { return tzPt(tzIso(o, X, Y, Z)); }, s = '', E = [];
  [[0, 0], [k, 0], [k, k], [0, k]].forEach(function (p, i, T) { var q = T[(i + 1) % 4]; E.push([[p[0], p[1], 0], [q[0], q[1], 0]], [[p[0], p[1], k], [q[0], q[1], k]], [[p[0], p[1], 0], [p[0], p[1], k]]); });
  E.forEach(function (e) {
    var hat = (e[0][0] === 0 && e[0][1] === 0 && e[0][2] === 0) || (e[1][0] === 0 && e[1][1] === 0 && e[1][2] === 0);
    s += '<path d="M' + P(e[0][0], e[0][1], e[0][2]) + 'L' + P(e[1][0], e[1][1], e[1][2]) + '" stroke="#3f8fd0" stroke-width="2.6" stroke-linecap="round" fill="none"' + (hat ? ' stroke-dasharray="7 6" opacity=".6"' : ' opacity=".85"') + '/>';
  });
  return '<polygon points="' + [tzIso(o, 0, 0, k), tzIso(o, k, 0, k), tzIso(o, k, k, k), tzIso(o, 0, k, k)].map(tzPt).join(" ") + '" fill="#b9d7ef" opacity=".22"/>' + s;
}
function tzSzemSvg(o, n) {   /* a szem a bal-elülső oldal előtt: onnan nézi */
  var p = tzIso(o, n / 2, n + 1.5, .6), q = tzIso(o, n / 2, n + .35, .6);
  return '<path d="M' + tzPt(p) + 'L' + tzPt(q) + '" stroke="' + TZ_JEL + '" stroke-width="4" stroke-linecap="round" marker-end="url(#tz-nyil)"/>' +
    '<defs><marker id="tz-nyil" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="' + TZ_JEL + '"/></marker></defs>' +
    '<g transform="translate(' + tzPt([p[0] - 26, p[1] + 16]) + ')"><path d="M-24 0Q0 -20 24 0Q0 20 -24 0Z" fill="#fff" stroke="' + TZ_K.vonal + '" stroke-width="2.6"/><circle r="8" fill="#4f7fa8"/><circle r="3.4" fill="' + TZ_K.vonal + '"/></g>';
}
function tzForgGomb(x) {   /* 12-04, a producer: egyértelműbb — kis kocka forgó nyíllal + felirat, hányszor lehet még */
  if (!x.forg || x.nyitva) return '';
  var o = { x: 46, y: 44, a: 17 }, k = tzKockaSvg(o, 0, 0, 0);
  return '<g class="tz-forgat" style="cursor:pointer"><rect x="12" y="12" width="186" height="78" rx="18" fill="#fffdf4" stroke="#a8781f" stroke-width="3.5"/>' +
    '<ellipse cx="46" cy="78" rx="30" ry="9" fill="none" stroke="' + TZ_JEL + '" stroke-width="4" stroke-dasharray="120 40"/><path d="M70 70 L82 77 L68 84 Z" fill="' + TZ_JEL + '"/>' + k +
    '<text x="92" y="46" font-size="21" fill="#6b4416"' + SZZ_FR + '>Forgasd!</text>' +
    '<text x="92" y="72" font-size="16" fill="' + (x.forg < 9 ? TZ_JEL : "#8a7a5a") + '"' + SZZ_FR + '>' + (x.forg < 9 ? "még " + x.forg + "×" : "szabadon") + '</text></g>';
}

/* --- a zár: a test, a kengyel, a tárcsák (rács / szám / cm), a kar --- */
function tzZarSvg(x) {
  var bx = 455, by = 122, bw = 250, bh = 290, nyit = x.nyitva, kt = nyit ? -24 : 0, s = '<g class="szz-zar' + (x.akad ? ' szz-razkod' : '') + '">';
  var fk = x.forma === "alaprajz" && !x.nyitva ? x.fokusz : null;
  var kengyel = 'M520 ' + (by + 6 + kt) + 'V' + (80 + kt) + 'Q520 ' + (30 + kt) + ' 580 ' + (30 + kt) + 'Q640 ' + (30 + kt) + ' 640 ' + (80 + kt) + 'V' + (by + (nyit ? -12 : 6));
  s += '<path d="' + kengyel + '" fill="none" stroke="#9aa3ad" stroke-width="22" stroke-linecap="round"/><path d="' + kengyel + '" fill="none" stroke="#d6dce2" stroke-width="8" stroke-linecap="round"/>';
  s += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="30" fill="#e9c46a" stroke="#8a5a1e" stroke-width="5"/>';
  s += '<rect x="' + (bx + 11) + '" y="' + (by + 11) + '" width="' + (bw - 22) + '" height="' + (bh - 22) + '" rx="22" fill="none" stroke="#f6dc94" stroke-width="3"/>';
  if (x.zar === "racs") {
    var cw = 62, gap = 6, x0 = 580 - (3 * cw + 2 * gap) / 2, y0 = 150, pp = cw + gap;
    /* a tankönyvi alaprajz: zöld lap, rajta a mezők — ugyanaz a zöld, mint a lap az építmény alatt (12-04, Gabi + Gergő: egy sablon) */
    s += '<rect class="tz-mutasd" x="' + (x0 - gap / 2 - 9) + '" y="' + (y0 - gap / 2 - 9) + '" width="' + (3 * pp + 18) + '" height="' + (3 * pp + 18) + '" rx="10" fill="' + TZ_K.lap + '" stroke="' + TZ_K.lapEl + '" stroke-width="3" style="cursor:pointer"/>';
    x.tar.forEach(function (t, i) { s += tzTarcsa(i, x0 + (i % 3) * (cw + gap), y0 + Math.floor(i / 3) * (cw + gap), cw, cw, t.v, 33, i === fk); });
    var sk = [[x0 - 12, y0 - 12], [x0 + 3 * cw + 2 * gap + 12, y0 - 12], [x0 + 3 * cw + 2 * gap + 12, y0 + 3 * cw + 2 * gap + 12], [x0 - 12, y0 + 3 * cw + 2 * gap + 12]][x.m];
    s += dzCsillag(sk[0], sk[1], 14, TZ_JEL, "#8a1f45");
    s += '<text x="580" y="' + (y0 + 3 * cw + 2 * gap + 34) + '" text-anchor="middle" font-size="19" fill="#6b4416"' + SZZ_FR + '>alaprajz</text>';
  } else if (x.zar === "szam") {
    var w = 80, h = 120, xs = 580 - (2 * w + 14) / 2;
    x.tar.forEach(function (t, i) {
      s += '<text x="' + (xs + i * (w + 14) + w / 2) + '" y="168" text-anchor="middle" font-size="22" fill="#6b4416"' + SZZ_FR + '>' + t.cimke + '</text>';
      s += tzTarcsa(i, xs + i * (w + 14), 178, w, h, t.v, 62);
    });
    s += '<text x="580" y="352" text-anchor="middle" font-size="24" fill="#6b4416"' + SZZ_FR + '>' + kiiras(x.zarCimke || "") + '</text>';
  } else if (x.zar === "cm") {
    var w3 = 62, h3 = 108, x3 = 580 - (3 * w3 + 2 * 12) / 2;
    x.tar.forEach(function (t, i) {
      var cx = x3 + i * (w3 + 12);
      s += '<rect x="' + (cx + 8) + '" y="152" width="' + (w3 - 16) + '" height="10" rx="5" fill="' + t.szin + '"/>';
      s += tzTarcsa(i, cx, 176, w3, h3, t.v, 54);
    });
    s += '<text x="580" y="326" text-anchor="middle" font-size="24" fill="#6b4416"' + SZZ_FR + '>cm</text>';
  }
  if (x.zar !== "racs") s += '<g transform="translate(580 ' + (by + bh - 28) + ')"><circle cy="-6" r="7" fill="#6b4416"/><path d="M-4 -4L-6 10H6L4 -4Z" fill="#6b4416"/></g>';
  var kx = bx + bw + 6, el = x.huzIdo ? Date.now() - x.huzIdo : 9999;
  /* a kar lehúzódik és visszarugózik (12-04, a producer: „itt is mozogjon a kar”); a negatív késleltetés miatt az újrarajzolás nem szakítja meg */
  var anim = el < 700 && !lkCsokkent() ? ' style="transform-box:view-box;transform-origin:' + (kx + 14) + 'px ' + (by + 150) + 'px;animation:tzKarHuz .7s ease-out both;animation-delay:-' + el + 'ms"' : '';
  s += '<g class="tz-kar" style="cursor:pointer"><rect x="' + (kx - 4) + '" y="' + (by + 40) + '" width="80" height="210" fill="#fff" fill-opacity=".001"/>';
  s += '<rect x="' + kx + '" y="' + (by + 120) + '" width="20" height="60" rx="8" fill="#b8862e" stroke="#6b4416" stroke-width="3"/>';
  s += '<g' + anim + '><path d="M' + (kx + 14) + ' ' + (by + 150) + 'L' + (kx + 46) + ' ' + (by + 96) + '" stroke="#6b4416" stroke-width="12" stroke-linecap="round"/>';
  s += '<circle class="' + (tzKarHiv(x) && !anim ? "szz-hiv" : "") + '" cx="' + (kx + 48) + '" cy="' + (by + 90) + '" r="20" fill="#e0417a" stroke="#8a1f45" stroke-width="3"/>';
  s += '<circle cx="' + (kx + 42) + '" cy="' + (by + 84) + '" r="6" fill="#fff" opacity=".6"/></g></g>';
  return s + '</g>';
}
function tzZarTeteje(x) { return x.zar === "racs" ? 150 : x.zar === "cm" ? 176 : 178; }   /* a tárcsák felső széle */
function tzKarHiv(x) { return !x.nyitva && x.tar && x.tar.some(function (t) { return t.v; }); }
function tzTarcsa(i, x0, y0, w, h, v, fs, kiemel) {
  var s = '<g class="szz-tar">';
  if (kiemel) s += '<rect x="' + (x0 - 6) + '" y="' + (y0 - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="15" fill="#fff3b0" stroke="' + TZ_JEL + '" stroke-width="3.5"/>';
  s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" rx="12" fill="#3b2f4a" stroke="#6b4416" stroke-width="3.5"/>';
  s += '<rect x="' + (x0 + 5) + '" y="' + (y0 + 5) + '" width="' + (w - 10) + '" height="' + (h - 10) + '" rx="9" fill="url(#szz-gTar)"/>';
  var nyl = h < 80 ? 5 : 9, ny0 = h < 80 ? 6 : 8;
  s += '<path d="M' + (x0 + w / 2 - nyl) + ' ' + (y0 + ny0 + nyl) + 'L' + (x0 + w / 2) + ' ' + (y0 + ny0) + 'L' + (x0 + w / 2 + nyl) + ' ' + (y0 + ny0 + nyl) + 'Z" fill="#ffe9a8" opacity=".75"/>';
  s += '<path d="M' + (x0 + w / 2 - nyl) + ' ' + (y0 + h - ny0 - nyl) + 'L' + (x0 + w / 2) + ' ' + (y0 + h - ny0) + 'L' + (x0 + w / 2 + nyl) + ' ' + (y0 + h - ny0 - nyl) + 'Z" fill="#ffe9a8" opacity=".75"/>';
  s += '<text x="' + (x0 + w / 2) + '" y="' + (y0 + h / 2 + fs * .36) + '" text-anchor="middle" font-size="' + fs + '" fill="#ffe9a8"' + SZZ_FR + '>' + v + '</text>';
  s += '<rect class="tz-fel" data-i="' + i + '" x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + (h / 2) + '" fill="#fff" fill-opacity=".001" style="cursor:pointer"/>';
  s += '<rect class="tz-le" data-i="' + i + '" x="' + x0 + '" y="' + (y0 + h / 2) + '" width="' + w + '" height="' + (h / 2) + '" fill="#fff" fill-opacity=".001" style="cursor:pointer"/>';
  return s + '</g>';
}

/* --- nézet-rajz: négyzetrács (3 oszlop × 4 sor), koppintás be/ki --- */
function tzRacsDb(x) { return Object.keys(x.cellak).filter(function (k) { return x.cellak[k]; }).length; }
function tzSzembol(x) {   /* a szem a bal-elülső (sor = n) oldal felől néz: oszloponként a legmagasabb */
  var V = tzNezet(x), H = [];
  for (var c = 0; c < x.n; c++) { var m = 0; for (var r = 0; r < x.n; r++) m = Math.max(m, V[r][c]); H.push(m); }
  return H;
}
function tzRacsSvg(x) {
  var cw = 46, n = x.n, x0 = 560 - n * cw / 2, y0 = 404 - 4 * cw, s = '', H = x.nyitva ? tzSzembol(x) : null;
  s += '<path d="' + phLap(440, 166, 680, 434, 12) + '" fill="#fffdf4" stroke="#c9ad85" stroke-width="2.5"/>';
  s += '<g transform="translate(486 196)"><path d="M-20 0Q0 -16 20 0Q0 16 -20 0Z" fill="#fff" stroke="' + TZ_K.vonal + '" stroke-width="2.4"/><circle r="6.5" fill="#4f7fa8"/><circle r="2.8" fill="' + TZ_K.vonal + '"/></g>';
  s += '<text x="514" y="203" font-size="20" fill="#6b4416"' + SZZ_FR + '>szemből</text>';
  for (var c = 0; c < n; c++) for (var z = 0; z < 4; z++) {
    var be = !!x.cellak[c + "," + z], rossz = x.rosszCella && x.rosszCella[c + "," + z];
    s += '<rect class="tz-cella" data-c="' + c + '" data-z="' + z + '" x="' + (x0 + c * cw) + '" y="' + (y0 + (3 - z) * cw) + '" width="' + cw + '" height="' + cw + '" fill="' + (be ? (H ? "#9ad08a" : "#a592d8") : "#fff") + '" stroke="' + (rossz ? TZ_JEL : "#b9a98a") + '" stroke-width="' + (rossz ? 3.5 : 2) + '" style="cursor:pointer"/>';
  }
  return s + '<path d="M' + (x0 - 10) + ' 404H' + (x0 + n * cw + 10) + '" stroke="#6b4416" stroke-width="4" stroke-linecap="round"/>';
}

/* --- a test (lap–él–csúcs, él-párok) --- */
function tzTestSvg(x) {
  var t = tzTestek().filter(function (q) { return q.id === x.test; })[0], g = tzGeo(t), box = x.forma === "elpar" ? { x: 40, y: 60, w: 360, h: 280 } : { x: 50, y: tzZarTeteje(x), w: 350, h: 440 - tzZarTeteje(x), fel: true };
  var P = tzVetit(g, box), s = '', mod = x.forma === "lec" ? x.mit : null, jel = x.jel || [], ek = x.ek || [];
  var szam = function (k) { var q = jel.indexOf(k); return q < 0 ? 0 : q + 1; };
  var szinE = function (k) { return ek[0] === k ? "#e0417a" : ek[1] === k ? "#3f8fd0" : null; };
  /* a látható lapok, rajtuk át a hátsó élek (szaggatott, mint a tankönyvben), aztán a látható élek */
  g.F.forEach(function (l) {
    if (!l.lat) return;
    var m = mod === "lap" && szam("f" + l.i);
    s += '<polygon points="' + l.v.map(function (vi) { return tzPt(P(t.V[vi])); }).join(" ") + '" fill="' + (m ? "#fbd3de" : l.c[2] > .01 && l.v.every(function (vi) { return t.V[vi][2] > .01; }) ? TZ_K.teto : TZ_K.bal) + '" fill-opacity=".72" stroke="none"/>';
  });
  g.E.forEach(function (e) { if (!e.lat) s += '<path d="M' + tzPt(P(t.V[e.a])) + 'L' + tzPt(P(t.V[e.b])) + '" stroke="' + (szinE(e.k) || TZ_K.vonal) + '" stroke-width="' + (szinE(e.k) ? 6 : 2.4) + '" stroke-dasharray="8 7" stroke-linecap="round" opacity="' + (szinE(e.k) ? 1 : .75) + '"/>'; });
  g.E.forEach(function (e) { if (e.lat) s += '<path d="M' + tzPt(P(t.V[e.a])) + 'L' + tzPt(P(t.V[e.b])) + '" stroke="' + (szinE(e.k) || TZ_K.vonal) + '" stroke-width="' + (szinE(e.k) ? 7 : 3) + '" stroke-linecap="round"/>'; });
  if (x.forma === "elpar" && x.mutat) s += tzElparMutat(x, g, t, P);
  if (mod && x.mutat && !x.nyitva) s += tzLecMutat(x, g, t, P);   /* alatta: a koppintható pöttyök fölötte maradnak */
  if (!mod) return s;
  var jelvany = function (p, n) { return '<g pointer-events="none"><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="13" fill="' + TZ_JEL + '" stroke="#fff" stroke-width="2"/><text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 5.5).toFixed(1) + '" text-anchor="middle" font-size="15" fill="#fff"' + SZZ_FR + '>' + n + '</text></g>'; };
  if (mod === "lap") g.F.forEach(function (l) {
    var p = P(l.c), k = "f" + l.i, m = szam(k);
    s += '<g class="tz-elem" data-k="' + k + '" style="cursor:pointer"><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="22" fill="#fff" fill-opacity=".001"/>' +
      (m ? '' : '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="9" fill="' + (l.lat ? "#fff" : "none") + '" stroke="' + TZ_K.vonal + '" stroke-width="2.4"' + (l.lat ? '' : ' stroke-dasharray="4 3"') + '/>') + '</g>' + (m ? jelvany(p, m) : '');
  });
  if (mod === "el") g.E.forEach(function (e) {
    var a = P(t.V[e.a]), b = P(t.V[e.b]), k = "e" + e.k, m = szam(k), c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    s += '<g class="tz-elem" data-k="' + k + '" style="cursor:pointer"><path d="M' + tzPt(a) + 'L' + tzPt(b) + '" stroke="#fff" stroke-opacity=".001" stroke-width="22" stroke-linecap="round"/>' +
      (m ? '<path d="M' + tzPt(a) + 'L' + tzPt(b) + '" stroke="' + TZ_JEL + '" stroke-width="6" stroke-linecap="round"' + (e.lat ? '' : ' stroke-dasharray="8 7"') + '/>' : '<circle cx="' + c[0].toFixed(1) + '" cy="' + c[1].toFixed(1) + '" r="6" fill="#fff" stroke="' + TZ_K.vonal + '" stroke-width="2.2"' + (e.lat ? '' : ' stroke-dasharray="3 2"') + '/>') + '</g>' + (m ? jelvany(c, m) : '');   /* a pötty az él közepén: „ide koppints” */
  });
  if (mod === "csucs") g.V.forEach(function (v) {
    var p = P(v.p), k = "v" + v.i, m = szam(k);
    s += '<g class="tz-elem" data-k="' + k + '" style="cursor:pointer"><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="20" fill="#fff" fill-opacity=".001"/>' +
      (m ? '' : '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="7" fill="' + (v.lat ? TZ_K.vonal : "#fff") + '" stroke="' + TZ_K.vonal + '" stroke-width="2.4"/>') + '</g>' + (m ? jelvany(p, m) : '');
  });
  return s;
}

/* ═════ FOGALOM-FILM (12-04, a producer: „azt magyarázza meg az animáció, mi a párhuzamos, mi a merőleges, mi a tompaszög — ahogy a tankönyvben”)
   Hiba után 2–3 lépéses kis film, lépésenként a tankönyvi (OH-MAT05TB 63–74. o.) fél mondat a tábláján, a kép pontosan azt csinálja.
   Magától lép (TZ_LEP ms), a képre koppintva előbbre ugrik; a végén megáll, és súgóként kint marad. Negatív késleltetés: az újrarajzolás nem indítja újra. */
var TZ_LEP = 3400;
function tzFilmLep(x, n) {   /* melyik lépésnél tart a film; a következő lépéshez újrarajzolást időzít */
  var el = Date.now() - x.mutat, k = Math.min(n - 1, Math.floor(el / TZ_LEP));
  if (k < n - 1 && x.filmK !== k + "/" + x.mutat) {
    x.filmK = k + "/" + x.mutat;
    setTimeout(function () { if (typeof JL !== "undefined" && JL.f && JL.f.szz === x && !x.nyitva) jlRajz(); }, (k + 1) * TZ_LEP - el + 30);
  }
  return { k: k, el: el, kesik: function (j) { return ' style="animation-delay:-' + Math.max(0, el - j * TZ_LEP) + 'ms"'; } };
}
function tzFilmUgrik(x, n) {   /* koppintás a képre: a következő lépés most jön */
  var el = Date.now() - x.mutat, k = Math.floor(el / TZ_LEP);
  if (k >= n - 1) return false;
  x.mutat -= (k + 1) * TZ_LEP - el; szzKlikk(); jlRajz(); return true;
}
function tzFilmTabla(sz, kes, cx) {   /* a lépés mondata a kép tetején; „|” = új sor */
  var sorok = sz.split("|"), w = Math.min(404, Math.max.apply(null, sorok.map(function (q) { return q.length; })) * 8.9 + 30), h = 14 + sorok.length * 22;
  cx = Math.max(12 + w / 2, Math.min(416 - w / 2, cx || 214));
  var s = '<g class="tz-be" pointer-events="none"' + kes + '><rect x="' + (cx - w / 2).toFixed(0) + '" y="12" width="' + w.toFixed(0) + '" height="' + h + '" rx="14" fill="#fffdf4" stroke="#a8781f" stroke-width="2.5"/>';
  sorok.forEach(function (q, i) { s += '<text x="' + cx.toFixed(0) + '" y="' + (36 + i * 22) + '" text-anchor="middle" font-size="17" fill="#3b2f4a"' + SZZ_FR + '>' + kiiras(q) + '</text>'; });
  return s + '</g>';
}
function tzVonalzo(K, u1, u2, L, kes, csuszik) {   /* derékszögű vonalzó: a sarka K-ban, a két befogója u1, u2 irányban */
  var p1 = [K[0] + u1[0] * L, K[1] + u1[1] * L], p2 = [K[0] + u2[0] * L, K[1] + u2[1] * L], q = 13;
  var sq = 'M' + tzPt([K[0] + u1[0] * q, K[1] + u1[1] * q]) + 'L' + tzPt([K[0] + (u1[0] + u2[0]) * q, K[1] + (u1[1] + u2[1]) * q]) + 'L' + tzPt([K[0] + u2[0] * q, K[1] + u2[1] * q]);
  var d = csuszik ? '--dx:' + (-(u1[0] + u2[0]) * 70).toFixed(0) + 'px;--dy:' + (-(u1[1] + u2[1]) * 70).toFixed(0) + 'px;' : '';
  return '<g class="' + (csuszik ? 'tz-csusz' : 'tz-be') + '"' + kes.replace('style="', 'style="' + d) + '><polygon points="' + [K, p1, p2].map(tzPt).join(" ") + '" fill="#fff3b0" fill-opacity=".85" stroke="#a8781f" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="' + sq + '" fill="none" stroke="#a8781f" stroke-width="2.5"/></g>';
}

/* --- élpár: a film a két kiemelt élen --- */
var TZ_ELPAR_FILM = {
  par: ["Párhuzamosak: egy síkban vannak,", "és nincs közös pontjuk."],
  metsz: ["Metszők: egy közös pontjuk van.", "Merőlegesek: derékszöget zárnak be."],
  kiter: ["Kitérők: nincsenek egy síkban,", "ezért nincs közös pontjuk."]
};
var TZ_SZO_JELENT = {   /* mit jelent a lakat szava — a tankönyv szerint */
  nincs: "Ez azt jelenti: a két él sehol nem találkozik.", egy: "Ez azt jelenti: a két él egy pontban találkozik.",
  par: "A párhuzamosak egy síkban vannak, és nincs közös pontjuk.", metsz: "A metszőknek egy közös pontjuk van.",
  mero: "A merőlegesek metszők, és derékszöget zárnak be.", kiter: "A kitérők nincsenek egy síkban, és nincs közös pontjuk."
};
function tzElparMutat(x, g, t, P) {
  var F = tzFilmLep(x, 2), V = t.V, v = x.helyes, s = '<defs><clipPath id="tz-klip"><rect x="8" y="8" width="412" height="452"/></clipPath></defs>';
  s += '<rect class="tz-film" x="8" y="8" width="412" height="452" fill="#fff" fill-opacity=".001"' + (F.k < 1 ? ' style="cursor:pointer"' : '') + '/>';
  s += '<g pointer-events="none" clip-path="url(#tz-klip)">';
  var ab = x.ek[0].split("-").map(Number), cd = x.ek[1].split("-").map(Number);
  var pa = P(V[ab[0]]), pb = P(V[ab[1]]), pc = P(V[cd[0]]), pd = P(V[cd[1]]);
  var hossz = function (p, q, k) { var d = [q[0] - p[0], q[1] - p[1]]; return [[p[0] - d[0] * k, p[1] - d[1] * k], [q[0] + d[0] * k, q[1] + d[1] * k]]; };
  var egyenes = function (p, q, szin, j, fut) {   /* a meghosszabbított egyenes + rajta futó pötty */
    var h = hossz(p, q, .6), ut = 'M' + tzPt(h[0]) + 'L' + tzPt(h[1]);
    return '<path class="tz-rajzol"' + F.kesik(j) + ' d="' + ut + '" pathLength="100" stroke="' + szin + '" stroke-width="4" stroke-linecap="round" opacity=".6" fill="none"/>' +
      (fut ? '<circle r="7" fill="' + szin + '" stroke="#fff" stroke-width="2"><animateMotion dur="2.6s" repeatCount="indefinite" path="' + ut + '"/></circle>' : '');
  };
  if (v === "par") {
    var A = V[ab[0]], B = V[ab[1]], C = V[cd[0]], D = V[cd[1]], egyir = (B[0] - A[0]) * (D[0] - C[0]) + (B[1] - A[1]) * (D[1] - C[1]) + (B[2] - A[2]) * (D[2] - C[2]) > 0;
    s += '<polygon class="tz-be"' + F.kesik(0) + ' points="' + [pa, pb, egyir ? pd : pc, egyir ? pc : pd].map(tzPt).join(" ") + '" fill="#9ad08a" opacity=".5" stroke="#3f9a52" stroke-width="2.5"/>';   /* 1. a közös sík */
    if (F.k >= 1) s += egyenes(pa, pb, "#e0417a", 1, true) + egyenes(pc, pd, "#3f8fd0", 1, true);   /* 2. sosem találkoznak */
  }
  if (v === "metsz") {
    var k = ab.filter(function (i) { return cd.indexOf(i) >= 0; })[0], K = P(V[k]), m1 = P(V[ab[0] === k ? ab[1] : ab[0]]), m2 = P(V[cd[0] === k ? cd[1] : cd[0]]);
    var u = function (p) { var d = [p[0] - K[0], p[1] - K[1]], l = Math.sqrt(d[0] * d[0] + d[1] * d[1]) || 1; return [d[0] / l, d[1] / l]; };
    s += egyenes(pa, pb, "#e0417a", 0, false) + egyenes(pc, pd, "#3f8fd0", 0, false);   /* 1. a közös pont */
    if (F.k >= 1) s += tzVonalzo(K, u(m1), u(m2), 62, F.kesik(1), true);   /* 2. a vonalzó sarka beleillik */
    s += '<circle class="szz-hiv" cx="' + K[0].toFixed(1) + '" cy="' + K[1].toFixed(1) + '" r="10" fill="#f2c94c" stroke="#3b2f4a" stroke-width="2.5"/>';
  }
  if (v === "kiter") {   /* 1. a sík ráfekszik a piros élre és a kék egyik végére — a kék él másik vége kilóg belőle */
    var dv = [pb[0] - pa[0], pb[1] - pa[1]];
    s += '<polygon class="tz-be"' + F.kesik(0) + ' points="' + [pa, pb, [pc[0] + dv[0], pc[1] + dv[1]], pc].map(tzPt).join(" ") + '" fill="#9ad08a" opacity=".45" stroke="#3f9a52" stroke-width="2.5" stroke-dasharray="7 5"/>';
    s += '<g class="tz-be"' + F.kesik(0) + '><circle cx="' + pd[0].toFixed(1) + '" cy="' + pd[1].toFixed(1) + '" r="15" fill="#fff" stroke="#c0392b" stroke-width="3"/>' +
      '<path d="M' + (pd[0] - 7).toFixed(1) + ' ' + (pd[1] - 7).toFixed(1) + 'l14 14m0 -14l-14 14" stroke="#c0392b" stroke-width="3.5" stroke-linecap="round"/></g>';
    if (F.k >= 1) s += egyenes(pa, pb, "#e0417a", 1, true) + egyenes(pc, pd, "#3f8fd0", 1, true);   /* 2. sosem találkoznak */
  }
  s += '</g>' + tzFilmTabla(TZ_ELPAR_FILM[v][F.k], F.kesik(F.k), 214);
  return s;
}
var TZ_ELPAR_MAGYAR = {   /* a súgó-sor elejére, ha a gyerek csak kihagyott egy igaz lakatot */
  metsz: "Ennek a két élnek egy közös pontja van, és derékszöget zárnak be.",
  par: "Ez a két él egy síkban van, és nincs közös pontjuk.",
  kiter: "Ez a két él nincs egy síkban, és nincs közös pontjuk."
};


/* --- lap–él–csúcs: a film (TB 54. o.: „A testet határoló síklapok a test lapjai. A síklapok találkozását élnek, az élek találkozását csúcsnak nevezzük.”)
   1. egy példán a meghatározás · 2. mind felvillan egymás után, a hátsók is (a villanás elmúlik: nem marad a képen a megoldás) */
var TZ_LEC_FILM = {
  lap: ["Lap: a testet határoló síklap.", "A hátsók is lapok: szaggatott a szélük."],
  el: ["Él: ahol két lap találkozik.", "Minden él egy szakasz, a hátsók is!"],
  csucs: ["Csúcs: ahol az élek találkoznak.", "Minden csúcs egy pont, a hátsók is!"]
};
function tzLecMutat(x, g, t, P) {
  var F = tzFilmLep(x, 2), V = t.V, mit = x.mit, s = '';
  s += '<rect class="tz-film" x="8" y="8" width="412" height="452" fill="#fff" fill-opacity=".001"' + (F.k < 1 ? ' style="cursor:pointer"' : '') + '/>';
  s += '<g pointer-events="none">';
  var poly = function (l, f, kes, cls) { return '<polygon class="' + cls + '"' + kes + ' points="' + l.v.map(function (vi) { return tzPt(P(V[vi])); }).join(" ") + '" fill="' + f + '" stroke="#a8781f" stroke-width="3" stroke-linejoin="round"/>'; };
  var szakasz = function (e, szin, w, kes, cls) { return '<path class="' + cls + '"' + kes + ' d="M' + tzPt(P(V[e.a])) + 'L' + tzPt(P(V[e.b])) + '" stroke="' + szin + '" stroke-width="' + w + '" stroke-linecap="round"/>'; };
  var pont = function (p, kes, cls) { return '<circle class="' + cls + '"' + kes + ' cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="11" fill="#f2c94c" stroke="#3b2f4a" stroke-width="2.5"/>'; };
  var lepcso = function (j) { return ' style="animation-delay:-' + Math.max(0, F.el - TZ_LEP - j * 300) + 'ms"'; };   /* a 2. lépésben egymás után */
  var latLap = g.F.filter(function (l) { return l.lat; });
  if (mit === "lap") {
    if (F.k < 1) s += poly(latLap[0], "#fff3b0", F.kesik(0), "tz-be");
    else g.F.forEach(function (l, j) { s += poly(l, "#f7d978", lepcso(j), "tz-feny"); });
  }
  if (mit === "el") {
    if (F.k < 1) {   /* egy látható él a két lapjával */
      var e0 = g.E.filter(function (e) { return latLap.filter(function (l) { return l.v.indexOf(e.a) >= 0 && l.v.indexOf(e.b) >= 0; }).length === 2; })[0] || g.E[0];
      latLap.filter(function (l) { return l.v.indexOf(e0.a) >= 0 && l.v.indexOf(e0.b) >= 0; }).forEach(function (l, i) { s += poly(l, i ? "#b9d7ef" : "#f9c6d6", F.kesik(0), "tz-be"); });
      s += szakasz(e0, "#f2c94c", 9, F.kesik(0), "tz-be");
    } else g.E.forEach(function (e, j) { s += szakasz(e, "#f2c94c", 9, lepcso(j), "tz-feny"); });
  }
  if (mit === "csucs") {
    if (F.k < 1) {   /* egy látható csúcs, a belőle induló élekkel */
      var v0 = g.V.filter(function (v) { return v.lat; })[0] || g.V[0];
      g.E.forEach(function (e) { if (e.a === v0.i || e.b === v0.i) s += szakasz(e, "#e0417a", 6, F.kesik(0), "tz-be"); });
      s += pont(P(v0.p), F.kesik(0), "tz-be");
    } else g.V.forEach(function (v, j) { s += pont(P(v.p), lepcso(j), "tz-feny"); });
  }
  return s + '</g>' + tzFilmTabla(TZ_LEC_FILM[mit][F.k], F.kesik(F.k), 225);
}

/* --- szó-lakatok (él-párok, szög neve): koppintás nyit/zár --- */
function tzSzavakSvg(x) {
  var s = '';
  x.szavak.forEach(function (w, j) { s += tzLakatSzo(w, j, 440, 78 + j * 60, 222, 44); });
  return s;
}
/* EGY szó-lakat (a közös sablon, 2. kódkör: a sokszög-állítások is ezt használják): kengyel, test, felirat („|” = új sor), szam = sorszám-jelvény */
function tzLakatSzo(w, j, X, Y, W, H, szam) {
  var nyit = w.nyit, kt = nyit ? -7 : 0, sorok = w.sz.split("|"), s = '<g class="tz-szo" data-j="' + j + '" style="cursor:pointer" transform="translate(' + X + ' ' + Y + ')">';
  s += '<path d="M16 ' + (4 + kt) + 'V' + (-3 + kt) + 'Q16 ' + (-11 + kt) + ' 24 ' + (-11 + kt) + 'Q32 ' + (-11 + kt) + ' 32 ' + (-3 + kt) + 'V' + (nyit ? -2 : 4) + '" fill="none" stroke="#9aa3ad" stroke-width="5" stroke-linecap="round"/>';
  s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="12" fill="' + (nyit ? "#bfe3b4" : "#e9c46a") + '" stroke="' + (w.rossz ? "#c0567f" : "#8a5a1e") + '" stroke-width="3"/>';
  if (szam) s += '<circle cx="22" cy="' + H / 2 + '" r="13" fill="#fffdf4" stroke="#8a5a1e" stroke-width="2"/><text x="22" y="' + (H / 2 + 5.5) + '" text-anchor="middle" font-size="16" fill="#6b4416"' + SZZ_FR + '>' + szam + '</text>';
  var tx = szam ? 38 + (W - 38) / 2 : W / 2 + 10, fs = sorok.length > 1 ? 16 : w.sz.length > 18 ? 17 : 20;
  sorok.forEach(function (q, i) { s += '<text x="' + tx + '" y="' + (H / 2 + fs * .38 + (i - (sorok.length - 1) / 2) * 20).toFixed(1) + '" text-anchor="middle" font-size="' + fs + '" fill="#3b2f4a"' + SZZ_FR + '>' + kiiras(q) + '</text>'; });
  return s + '</g>';
}

/* --- a szög-számlap --- */
function tzSzogFajta(a) { a = ((a % 360) + 360) % 360; return a === 0 ? "teljes" : a < 90 ? "hegyes" : a === 90 ? "derek" : a < 180 ? "tompa" : a === 180 ? "egyenes" : "homoru"; }
function tzSzogPelda(f) { return { hegyes: 15 * veletlen(1, 5), derek: 90, tompa: 15 * veletlen(7, 11), egyenes: 180, homoru: 15 * veletlen(13, 23), teljes: 0 }[f]; }
function tzSzogSvg(x) {
  var C = [x.nev ? 215 : 250, 245], R = 160, r0 = 62, a = ((x.szog % 360) + 360) % 360, s = '';
  var pt = function (deg, rr) { var q = deg * Math.PI / 180; return [C[0] + rr * Math.cos(q), C[1] - rr * Math.sin(q)]; };
  s += '<circle cx="' + C[0] + '" cy="' + C[1] + '" r="' + R + '" fill="#fffdf4" stroke="#c9ad85" stroke-width="3"/>';
  var M = x.mutat ? tzSzogMutat(x, C, R, pt, a) : null;
  if (M) s += M.alatt;
  /* a szögtartomány */
  if (a === 0) s += '<circle cx="' + C[0] + '" cy="' + C[1] + '" r="' + r0 + '" fill="#f6d77a" opacity=".75" stroke="#c79a1a" stroke-width="3"/>';
  else { var e = pt(a, r0); s += '<path d="M' + C[0] + ' ' + C[1] + 'L' + tzPt(pt(0, r0)) + 'A' + r0 + ' ' + r0 + ' 0 ' + (a > 180 ? 1 : 0) + ' 0 ' + tzPt(e) + 'Z" fill="#f6d77a" opacity=".75" stroke="#c79a1a" stroke-width="3"/>'; }
  if (!x.nev) for (var k = 0; k < 24; k++) {
    var p = pt(k * 15, R), on = (k * 15) === a;
    s += '<g class="tz-potty" data-a="' + (k * 15) + '" style="cursor:pointer"><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="19" fill="#fff" fill-opacity=".001"/><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (on ? 10 : 7) + '" fill="' + (on ? TZ_JEL : "#b9a98a") + '"/></g>';
  }
  /* a két kar */
  s += '<path d="M' + C[0] + ' ' + C[1] + 'L' + tzPt(pt(0, R + 12)) + '" stroke="#6b4416" stroke-width="10" stroke-linecap="round"/>';
  s += '<path d="M' + C[0] + ' ' + C[1] + 'L' + tzPt(pt(a, R + 12)) + '" stroke="#4f7fa8" stroke-width="10" stroke-linecap="round"/>';
  s += '<circle cx="' + C[0] + '" cy="' + C[1] + '" r="12" fill="#e9c46a" stroke="#6b4416" stroke-width="3"/>';
  /* 12-04, Gabi: „az egyenesszögre nagyon nehéz kattintani” — a számlap 24 láthatatlan szeletre oszlik: az irányra koppint bárhol (a közepén kívül), a kar oda ugrik */
  if (!x.nev && !x.nyitva) for (var q = 0; q < 24; q++) {
    var a0 = q * 15 - 7.5, a1 = q * 15 + 7.5, ri = 28, ro = R + 26;
    s += '<path class="tz-potty" data-a="' + (q * 15) + '" d="M' + tzPt(pt(a0, ri)) + 'L' + tzPt(pt(a0, ro)) + 'A' + ro + ' ' + ro + ' 0 0 0 ' + tzPt(pt(a1, ro)) + 'L' + tzPt(pt(a1, ri)) + 'A' + ri + ' ' + ri + ' 0 0 1 ' + tzPt(pt(a0, ri)) + 'Z" fill="#fff" fill-opacity=".001" style="cursor:pointer"/>';
  }
  if (x.nyitva) s += '<text x="' + C[0] + '" y="' + (C[1] + R + 42) + '" text-anchor="middle" font-size="24" fill="#3b2f4a"' + SZZ_FR + '>' + TZ_SZOG_NEV[tzSzogFajta(a)] + '</text>';
  return s + (M && !x.nyitva ? M.tabla : '');
}

/* szög: a film (1) a derékszög = a vonalzó sarka, (2) egyenesszög = 2 derékszög, (3) a keresett szögfajta tartománya + a tankönyvi mondata */
var TZ_SZOG_MAGYAR = { hegyes: "kisebb a derékszögnél", derek: "pont akkora, mint a vonalzó sarka", tompa: "nagyobb a derékszögnél, de kisebb az egyenesszögnél",
  egyenes: "2 derékszög, a két szár egy egyenest alkot", homoru: "nagyobb az egyenesszögnél, de kisebb a teljesszögnél", teljes: "4 derékszög, a szár körbefordul" };
var TZ_SZOG_FILM = {
  hegyes: "Hegyesszög: nagyobb a nullszögnél,|kisebb a derékszögnél.", derek: "Derékszög: pont akkora,|mint a vonalzó sarka.",
  tompa: "Tompaszög: nagyobb a derékszögnél,|kisebb az egyenesszögnél.", egyenes: "Egyenesszög: 2 derékszög,|a két szár egy egyenest alkot.",
  homoru: "Homorú szög: nagyobb az egyenesszögnél,|kisebb a teljesszögnél.", teljes: "Teljesszög: 4 derékszög,|a szár körbefordul."
};
var TZ_SZOG_TART = { hegyes: [0, 90, "#bfe3b4"], tompa: [90, 180, "#b9d7ef"], homoru: [180, 359.9, "#e6d9f5"] };
function tzSzogMutat(x, C, R, pt, a) {
  var F = tzFilmLep(x, 3), cel = x.cel, rr = R - 4, s = '';
  s += '<rect class="tz-film" x="8" y="8" width="420" height="452" fill="#fff" fill-opacity=".001"' + (F.k < 2 ? ' style="cursor:pointer"' : '') + '/>';
  s += '<g pointer-events="none">';
  var szelet = function (a0, a1, f, op, kes) { return '<path class="tz-be"' + kes + ' d="M' + C[0] + ' ' + C[1] + 'L' + tzPt(pt(a0, rr)) + 'A' + rr + ' ' + rr + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 0 ' + tzPt(pt(a1, rr)) + 'Z" fill="' + f + '" opacity="' + op + '"/>'; };
  var vonal = function (deg, kes, szin) { return '<path class="tz-rajzol"' + kes + ' pathLength="100" d="M' + C[0] + ' ' + C[1] + 'L' + tzPt(pt(deg, rr)) + '" stroke="' + (szin || "#a8781f") + '" stroke-width="3.5" stroke-dasharray="7 6" fill="none"/>'; };
  var cimke = function (deg, r0, sz, kes, kiem) { var p = pt(deg, r0); return '<text class="tz-be"' + kes + ' x="' + p[0].toFixed(0) + '" y="' + (p[1] + 6).toFixed(0) + '" text-anchor="middle" font-size="' + (kiem ? 20 : 16) + '" fill="' + (kiem ? "#e0417a" : "#6b4416") + '"' + SZZ_FR + '>' + kiiras(sz) + '</text>'; };
  var L = R * .5, kelet = [1, 0], eszak = [0, -1], nyugat = [-1, 0], tt = TZ_SZOG_TART[cel];
  if (F.k >= 2 && tt) s += szelet(tt[0], tt[1], tt[2], .8, F.kesik(2));   /* 3. a tartomány legalul: a vonalzók és a feliratok rajta maradnak */
  /* 1. a derékszög: a vonalzó sarka pont beleillik */
  s += tzVonalzo(C, kelet, eszak, L, F.kesik(0), true) + vonal(90, F.kesik(0)) + cimke(98, R * .86, "derékszög", F.kesik(0), cel === "derek");
  /* 2. egyenesszög = 2 derékszög: a második vonalzó mellé fordul */
  if (F.k >= 1) s += tzVonalzo(C, eszak, nyugat, L, F.kesik(1), true) + vonal(180, F.kesik(1)) + cimke(180, R * .62, "egyenesszög", F.kesik(1), cel === "egyenes");
  /* 3. a keresett szögfajta: a tartománya kiszíneződik */
  if (F.k >= 2) {
    if (tt) s += cimke((tt[0] + tt[1]) / 2, R * (cel === "homoru" ? .6 : .72), TZ_SZOG_NEV[cel], F.kesik(2), true);
    if (cel === "teljes") s += '<circle class="tz-be"' + F.kesik(2) + ' cx="' + C[0] + '" cy="' + C[1] + '" r="' + rr + '" fill="#f6d9e3" fill-opacity=".5" stroke="#e0417a" stroke-width="6" opacity=".8"/>';
    if (cel === "derek" || cel === "egyenes") s += '<path class="tz-be"' + F.kesik(2) + ' d="M' + C[0] + ' ' + C[1] + 'L' + tzPt(pt(cel === "derek" ? 90 : 180, rr)) + '" stroke="#e0417a" stroke-width="6" stroke-linecap="round"/>';
  }
  s += '</g>';
  return { alatt: s, tabla: tzFilmTabla(["Derékszög: pont akkora,|mint a vonalzó sarka.", "Egyenesszög = 2 derékszög:|a két szár egy egyenes.", TZ_SZOG_FILM[cel]][F.k], F.kesik(F.k), C[0]) };
}

/* --- téglatest-háló négyzetrácson (a: hossz, b: szélesség, c: magasság, kis négyzetben) --- */
function tzHaloSvg(x) {
  var a = x.d[0], b = x.d[1], c = x.d[2], W = 2 * a + 2 * b, H = c + 2 * b, g = Math.min(28, 380 / (W + 2), 360 / (H + 2));
  var ox = 225 - (W + 2) * g / 2, oy = 245 - (H + 2) * g / 2, s = '', Q = function (i, j) { return [ox + (i + 1) * g, oy + (j + 1) * g]; };
  var lapok = [[0, b, a, c], [a, b, b, c], [a + b, b, a, c], [2 * a + b, b, b, c], [0, 0, a, b], [0, b + c, a, b]];
  var halo = '<g class="' + (x.nyitva && x.epul ? "tz-ki" : "") + '">';
  for (var i = 0; i <= W + 2; i++) halo += '<path d="M' + (ox + i * g).toFixed(1) + ' ' + oy.toFixed(1) + 'V' + (oy + (H + 2) * g).toFixed(1) + '" stroke="#dccfb4" stroke-width="1.3"/>';
  for (var j = 0; j <= H + 2; j++) halo += '<path d="M' + ox.toFixed(1) + ' ' + (oy + j * g).toFixed(1) + 'H' + (ox + (W + 2) * g).toFixed(1) + '" stroke="#dccfb4" stroke-width="1.3"/>';
  lapok.forEach(function (l) { var p = Q(l[0], l[1]); halo += '<rect x="' + p[0].toFixed(1) + '" y="' + p[1].toFixed(1) + '" width="' + (l[2] * g).toFixed(1) + '" height="' + (l[3] * g).toFixed(1) + '" fill="' + TZ_K.teto + '" fill-opacity=".85" stroke="' + TZ_K.vonal + '" stroke-width="2.4"/>'; });
  var el = function (p, q, sz) { return '<path d="M' + tzPt(Q(p[0], p[1])) + 'L' + tzPt(Q(q[0], q[1])) + '" stroke="' + sz + '" stroke-width="7" stroke-linecap="round"/>'; };
  halo += el([0, 0], [a, 0], TZ_HALO_SZIN[0]) + el([a, b], [a + b, b], TZ_HALO_SZIN[1]) + el([W, b], [W, b + c], TZ_HALO_SZIN[2]);
  halo += '</g>';
  s += '<path d="' + phLap(12, 14, 438, 440, 12) + '" fill="#fffdf4" stroke="#c9ad85" stroke-width="2.5"/>';
  s += '<g transform="translate(28 40)"><rect width="' + g.toFixed(1) + '" height="' + g.toFixed(1) + '" fill="#fff" stroke="#b9a98a" stroke-width="2"/><text x="' + (g + 8).toFixed(1) + '" y="' + (g / 2 + 7).toFixed(1) + '" font-size="18" fill="#6b4416"' + SZZ_FR + '>= ' + x.u + ' cm</text></g>';
  s += halo;
  if (x.nyitva) {   /* a háló helyén a téglatest (a hajtogatás animációja a 2. kódkörben) */
    var t = { V: tzDoboz(a, b, c).V, F: tzDoboz(a, b, c).F }, geo = tzGeo(t), P = tzVetit(geo, { x: 90, y: 110, w: 270, h: 250 }), d = '<g class="' + (x.epul ? "tz-be" : "") + '" style="animation-delay:.35s">';
    geo.E.forEach(function (e) { if (!e.lat) d += '<path d="M' + tzPt(P(t.V[e.a])) + 'L' + tzPt(P(t.V[e.b])) + '" stroke="' + TZ_K.vonal + '" stroke-width="2.2" stroke-dasharray="8 7" opacity=".7"/>'; });
    geo.F.forEach(function (l) { if (l.lat) d += tzSokszog(l.v.map(function (vi) { return P(t.V[vi]); }), TZ_K.teto); });
    var sz = function (i1, i2, k) { var p = P(t.V[i1]), q = P(t.V[i2]); return '<path d="M' + tzPt(p) + 'L' + tzPt(q) + '" stroke="' + TZ_HALO_SZIN[k] + '" stroke-width="7" stroke-linecap="round"/>' +
      '<text x="' + ((p[0] + q[0]) / 2 + (k === 2 ? -12 : k === 1 ? 16 : 0)).toFixed(1) + '" y="' + ((p[1] + q[1]) / 2 + (k === 0 ? 30 : 6)).toFixed(1) + '" text-anchor="' + (k === 2 ? "end" : k ? "start" : "middle") + '" font-size="20" fill="' + TZ_HALO_SZIN[k] + '"' + SZZ_FR + '>' + (x.d[k] * x.u) + ' cm</text>'; };
    d += sz(0, 1, 0) + sz(1, 2, 1) + sz(0, 4, 2);   /* hossz lent, szélesség jobbra hátra, magasság bal elöl */
    s += d + '</g>';
  }
  return s;
}

/* ═════════════════ KOPPINTÁS ═════════════════ */
function tzKatt(JL, x, t) {
  var e;
  if (x.nyitva || x.minta) return;
  if (x.forma === "halo-hajt" && t.closest(".tz-film")) { x.hajtIdo = Date.now(); jlRajz(); return; }   /* a hajtogatás újra */
  if (t.closest(".tz-film")) { tzFilmUgrik(x, x.forma === "szog" ? 3 : 2); return; }   /* fogalom-film: koppintásra a következő lépés */
  if ((e = t.closest(".tz-fel, .tz-le"))) { if (x.forma === "alaprajz") x.fokusz = +e.getAttribute("data-i"); tzLep(x, +e.getAttribute("data-i"), e.classList.contains("tz-fel") ? 1 : -1); return; }
  if (t.closest(".tz-kar")) { tzHuz(JL, x); return; }
  if (t.closest(".tz-forgat")) {
    if (!x.forg) return;
    x.rot++; if (x.forg < 9) x.forg--; x.szet = false; szzKlikk(); jlRajz(); return;
  }
  if ((e = t.closest(".tz-elem"))) {
    var k = e.getAttribute("data-k"), q = x.jel.indexOf(k);
    if (q < 0) x.jel.push(k); else x.jel.splice(q, 1);
    szzKlikk(); jlRajz(); return;
  }
  if ((e = t.closest(".tz-szo"))) {
    var w = x.szavak[+e.getAttribute("data-j")], egy = x.forma === "szog" || x.forma === "halo-hajt";
    if (x.forma === "sokszog") x.mutat = null;   /* a film helyére visszajönnek a kis rajzok */
    if (egy && !w.nyit) x.szavak.forEach(function (o) { o.nyit = false; });
    w.nyit = !w.nyit; x.szavak.forEach(function (o) { o.rossz = false; }); szzKlikk(); jlRajz(); return;
  }
  if ((e = t.closest(".tz-pont"))) { tzPontKatt(x, e.getAttribute("data-p").split(",").map(Number)); return; }
  if ((e = t.closest(".tz-potty"))) { x.szog = +e.getAttribute("data-a"); szzKlikk(); jlRajz(); return; }
  if ((e = t.closest(".tz-cella"))) { var ck = e.getAttribute("data-c") + "," + e.getAttribute("data-z"); x.cellak[ck] = !x.cellak[ck]; x.rosszCella = null; szzKlikk(); jlRajz(); return; }
  if (t.closest(".szz-kesz")) { szzKarLe(t.closest(".szz-kesz")); tzKesz(JL, x); return; }   /* 🕹️ a kar lemegy (szamzar.js) */
  if (x.szet && t.closest(".tz-epit")) { x.szet = false; if (x.forma === "alaprajz") tzMegmutat(x); else jlRajz(); return; }   /* összeáll, és megmutatja: hogyan fekszik rá az alaprajz */
  if (t.closest(".tz-mutasd")) { tzMegmutat(x); return; }
  if ((e = t.closest(".tz-oszlop"))) { x.fokusz = +e.getAttribute("data-i"); szzKlikk(); jlRajz(); return; }   /* az oszlopra koppint: a tárcsája világít */
}
function tzLep(x, i, d) {
  var t = x.tar[i]; if (!t) return;
  t.v = (t.v + d + t.max + 1) % (t.max + 1); x.katt++; x.akad = false;
  szzKlikk(); jlRajz();
}

/* ═════════════════ A KAR + A KÉSZ LAKAT: ellenőrzés ═════════════════ */
function tzTok(n) { for (var i = 0; i < n; i++) beep(420 + (i % 5) * 40, .05, "sine", .12 + i * .11, .1); }
function tzSzssz() { beep(300, .32, "triangle", 0, .035); beep(520, .22, "triangle", .08, .025); }
function tzNyit(JL, x, kiir) {
  x.nyitva = true; x.szet = false; x.huz = false; x.epul = !lkCsokkent() && !window.__UC_GYORS;
  szzKlakk(); dzErtJo(x);
  if (x.forma === "halo-hajt") { x.hajtIdo = Date.now(); x.mutat = null; }   /* jó válasz után: összehajtja (ellenőrzés, nem magyarázat) */
  var db = /^(alaprajz|kockaszam|hiany)$/.test(x.forma) ? x.db : 0, ms = db ? db * 110 + 800 : x.forma === "halo-el" ? 1800 : x.forma === "halo-hajt" ? tzHajtIdo(x) + 400 : 900;
  if (x.epul && db) tzTok(db);
  if (x.forma !== "alaprajz" && x.forma !== "kockaszam" && x.forma !== "hiany") hangCsilla();
  jlJo(kiir, null, function (tovabb) { setTimeout(tovabb, lkCsokkent() || window.__UC_GYORS ? 0 : ms); });
}
function tzHibaEpit(JL, x, cimke, elso, tipp) {   /* építmény-hiba: rétegenként szétnyílik, a rejtett felvillan; 2. hibától a tipp */
  var vanRejtett = tzRejtett(tzNezet(x)).length > 0;
  x.szet = true; x.villan = true; tzSzssz();
  szzRossz(JL, x, cimke, JL.seg >= 1 ? tipp : elso + (vanRejtett ? " A rózsaszín kocka el volt bújva." : ""));
}
function tzHuz(JL, x) {
  if (x.nyitva) return;
  x.huzIdo = Date.now(); jlRajz();
  var v = tzTarSzam(x);
  if (x.forma === "alaprajz") {
    var be = [], A = x.A; x.tar.forEach(function (t, i) { be.push(t.v); });
    var jo = A.every(function (sor, r) { return sor.every(function (h, c) { return be[r * 3 + c] === h; }); });
    if (jo) { tzNyit(JL, x, x.db + " kocka"); return; }
    tzHibaEpit(JL, x, be.join(""), "Még nem nyílik. Nézd meg rétegenként!", "Minden mező egy oszlop: hány kocka áll egymáson? A csillag mutatja, melyik sarok melyik.");
    return;
  }
  if (x.forma === "kockaszam") {
    if (v === x.cel) { tzNyit(JL, x, x.db + " kocka"); return; }
    tzHibaEpit(JL, x, String(v), "Még nem nyílik. Nézd meg rétegenként!", "Nézd meg rétegenként: hány kocka van alul? És a következő sorban?");
    return;
  }
  if (x.forma === "hiany") {
    if (v === x.cel) { tzNyit(JL, x, x.keret * x.keret * x.keret + " − " + x.db + " = " + x.cel); return; }
    tzHibaEpit(JL, x, String(v), "Még nem nyílik. Nézd meg rétegenként!", "A nagy kockában " + szo(x.keret * x.keret * x.keret) + " kiskocka van. Hány van meg belőle?");
    return;
  }
  if (x.forma === "lec") {
    if (v === x.cel) { tzNyit(JL, x, x.cel + " " + x.zarCimke); return; }
    var tipp = { lap: "A hátsó, eltakart lapokat is számold! Ott a pötty szaggatott.", csucs: "A hátsó csúcsokat is: ahol a szaggatott vonalak találkoznak!",
      el: "Számold külön: hány él van lent, hány fent, és hány megy fel?" }[x.mit];
    x.mutat = Date.now();   /* fogalom-film: mi a lap / él / csúcs */
    szzRossz(JL, x, String(v), JL.seg >= 1 ? tipp : "Még nem nyílik. Koppints mindegyikre, hogy ne maradjon ki egy sem!");
    return;
  }
  if (x.forma === "halo-el") {
    var cel = x.d.map(function (q) { return q * x.u; });
    if (x.tar.every(function (t, i) { return t.v === cel[i]; })) { tzNyit(JL, x, cel.join(" cm, ") + " cm"); return; }
    szzRossz(JL, x, x.tar.map(function (t) { return t.v; }).join("-"), JL.seg >= 1 ? "Számold meg a négyzeteket a színes él mentén! Egy négyzet " + szo(x.u) + " centi." : "Még nem nyílik. Számold újra a négyzeteket!");
  }
}
function tzKesz(JL, x) {
  if (x.forma === "nezet") {
    var H = tzSzembol(x), rossz = {}, db = 0;
    for (var c = 0; c < x.n; c++) for (var z = 0; z < 4; z++) { var kell = z < H[c], van = !!x.cellak[c + "," + z]; if (kell !== van) { db++; if (van) rossz[c + "," + z] = true; } }
    if (!tzRacsDb(x)) { mondd("Előbb koppints a négyzetekre!"); return; }
    if (!db) { tzNyit(JL, x, "szemből: " + H.join(", ")); return; }
    x.rosszCella = JL.seg >= 1 ? rossz : null;
    szzRossz(JL, x, H.join(","), JL.seg >= 1 ? "Oszloponként nézd: melyik a legmagasabb a szem felől? A piros négyzet nem látszik." : "Még nem jó. Mit lát a szem? Nézd meg oszloponként!");
    return;
  }
  if (x.forma === "szog" && !x.nev) {
    if (tzSzogFajta(x.szog) === x.cel) { tzNyit(JL, x, TZ_SZOG_NEV[x.cel]); return; }
    var most = tzSzogFajta(x.szog); x.mutat = Date.now();
    szzRossz(JL, x, String(x.szog), "Ez " + TZ_SZOG_NEV[most] + ": " + TZ_SZOG_MAGYAR[most] + ".");
    return;
  }
  if (x.forma === "racsrajz") { tzRacsrajzKesz(JL, x); return; }
  if (!x.szavak.some(function (w) { return w.nyit; })) { mondd(x.forma === "halo-hajt" ? "Előbb nyisd ki a választ!" : "Előbb nyisd ki a jó lakatokat!"); return; }
  if (x.szavak.every(function (w) { return w.nyit === w.jo; })) {
    tzNyit(JL, x, x.szavak.filter(function (w) { return w.jo; }).map(function (w) { return w.sz; }).join(", "));
    return;
  }
  var rossz = x.szavak.filter(function (w) { return w.nyit && !w.jo; })[0], kimaradt = x.szavak.filter(function (w) { return !w.nyit && w.jo; })[0], m;
  var sima = function (q) { return q.replace(/\|/g, " "); };
  if (x.forma === "sokszog") { var hw = rossz || kimaradt; x.filmJ = x.szavak.indexOf(hw); m = (rossz ? "Ez nem igaz: „" : "Ez is igaz: „") + sima(hw.sz) + "”"; }
  else if (x.forma === "halo-hajt") { m = x.H.halo ? "Ebből kocka lesz: mind a hat lap a helyére kerül." : "Ebből nem lesz kocka: két lap egymásra kerül."; x.hajtIdo = Date.now(); }
  else if (x.forma === "szakasz") m = rossz ? "Te ezt is kinyitottad: „" + rossz.sz + "”. " + TZ_SZAK_JELENT[rossz.id] + " Ez a két szakasz nem ilyen."
    : TZ_SZAK_MAGYAR[x.helyes] + " Ez is igaz rájuk: „" + kimaradt.sz + "”.";
  else if (x.forma === "szog") m = "Te ezt nyitottad ki: " + rossz.sz + ". " + (/^[aeiouáéíóöőúüű]/i.test(rossz.sz) ? "Az " : "A ") + rossz.sz + " " + TZ_SZOG_MAGYAR[rossz.id] + ".";
  else m = (rossz ? "Te ezt is kinyitottad: „" + rossz.sz + "”. " + TZ_SZO_JELENT[rossz.id] + " Ez a két él nem ilyen."
    : TZ_ELPAR_MAGYAR[x.helyes] + " Ez is igaz rájuk: „" + kimaradt.sz + "”.");
  x.szavak.forEach(function (w) { w.nyit = false; });
  x.mutat = Date.now();   /* fogalom-film */
  szzRossz(JL, x, x.helyes, m);
}

/* ═════════════════ GÉPI PRÓBA: a helyes bevitel ═════════════════ */
function tzGepi(JL, x) {
  var sel = [], S = '#jl-svg ';
  var tekerj = function (celok) { x.tar.forEach(function (t, i) { var n = (celok[i] - t.v + t.max + 1) % (t.max + 1); for (var q = 0; q < n; q++) sel.push(S + '.tz-fel[data-i="' + i + '"]'); }); };
  if (x.forma === "alaprajz") { var L = []; x.A.forEach(function (s) { s.forEach(function (h) { L.push(h); }); }); tekerj(L); return { katt: sel.concat([S + '.tz-kar']) }; }
  if (/^(kockaszam|hiany|lec)$/.test(x.forma)) { tekerj([Math.floor(x.cel / 10), x.cel % 10]); return { katt: sel.concat([S + '.tz-kar']) }; }
  if (x.forma === "halo-el") { tekerj(x.d.map(function (q) { return q * x.u; })); return { katt: sel.concat([S + '.tz-kar']) }; }
  if (x.forma === "nezet") {
    var H = tzSzembol(x);
    for (var c = 0; c < x.n; c++) for (var z = 0; z < 4; z++) if ((z < H[c]) !== !!x.cellak[c + "," + z]) sel.push(S + '.tz-cella[data-c="' + c + '"][data-z="' + z + '"]');
    return { katt: sel.concat([S + '.szz-kesz']) };
  }
  if (x.forma === "szog" && !x.nev) {
    for (var a = 0; a < 360; a += 15) if (tzSzogFajta(a) === x.cel) { sel.push(S + '.tz-potty[data-a="' + a + '"]'); break; }
    return { katt: sel.concat([S + '.szz-kesz']) };
  }
  if (x.forma === "racsrajz") {
    x.pontok.forEach(function (p) { sel.push(S + '.tz-pont[data-p="' + p.join(",") + '"]'); });
    (x.fajta === "teglalap" ? [[1, 1], [1 + x.a, 1], [1 + x.a, 1 + x.b], [1, 1 + x.b]] : [tzRacsJoB(x)]).forEach(function (p) { sel.push(S + '.tz-pont[data-p="' + p.join(",") + '"]'); });
    return { katt: sel.concat([S + '.szz-kesz']) };
  }
  x.szavak.forEach(function (w, j) { if (w.nyit !== w.jo) sel.push(S + '.tz-szo[data-j="' + j + '"]'); });
  return { katt: sel.concat([S + '.szz-kesz']) };
}

/* ═════════════════ 2. KÓDKÖR (12-04, terv/dolgozat-lili-alakzatok-2kor.md, Gabi: „mind a négy”) ═════════════════
     szakasz   — szakaszpárok négyzetrácson: az élpárok szavai a „kitérők” nélkül (síkban nincs kitérő)
     sokszog   — 4 állítás a tankönyvből (TB 76–81. o.), mindegyik mellett kis rajz: „Nyisd ki az igazakat!”
     racsrajz  — koppintós rajzlap: téglalap a × b cm-ből, vagy párhuzamos / merőleges az A ponton át (az egyetlen új kezelőfelület)
     halo-hajt — kocka lesz-e a 6 négyzetből (Igen / Nem lakat); a hajtogatás CSAK a válasz után: jó → ellenőrzés, hiba → a film
   Közös: hibánál fogalom-film (tzFilmLep / tzFilmTabla / tzVonalzo), jó válasznál nincs magyarázat. */
var TZ_PIROS = "#e0417a", TZ_KEK = "#3f8fd0", TZ_ZOLD = "#3f9a52";
function tzLnko(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function tzKul(p, q) { return [q[0] - p[0], q[1] - p[1]]; }
function tzCross(a, b) { return a[0] * b[1] - a[1] * b[0]; }
function tzDot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
function tzHossz(d) { return Math.sqrt(tzDot(d, d)); }
function tzForog(d) { return [d[1], -d[0]]; }   /* a rácson a lépés negyed fordulata: 3 jobbra, 1 fel → 1 balra, 3 fel */
function tzLepesSzo(di, dj) { var r = []; if (di) r.push(Math.abs(di) + (di > 0 ? " jobbra" : " balra")); if (dj) r.push(Math.abs(dj) + (dj < 0 ? " fel" : " le")); return r.join(", "); }
function tzBent(p, N, M) { return p[0] >= 0 && p[1] >= 0 && p[0] <= N && p[1] <= M; }
/* a szakasz egy lépése (legkisebb egész lépés) és hányszor: balról jobbra (függőlegesnél lentről fel) olvasva, ahogy a tankönyv */
function tzIrany(P, Q) {
  var d = tzKul(P, Q), m = tzLnko(d[0], d[1]);
  d = [d[0] / m, d[1] / m];
  if (d[0] < 0 || (d[0] === 0 && d[1] > 0)) return { P: Q, d: [-d[0], -d[1]], m: m };
  return { P: P, d: d, m: m };
}
function tzOri(a, b, c) { var v = tzCross(tzKul(a, b), tzKul(a, c)); return v > 0 ? 1 : v < 0 ? -1 : 0; }
function tzRajta(a, b, c) { return Math.min(a[0], b[0]) <= c[0] && c[0] <= Math.max(a[0], b[0]) && Math.min(a[1], b[1]) <= c[1] && c[1] <= Math.max(a[1], b[1]); }
function tzMetszik(a, b, c, d) {
  var o1 = tzOri(a, b, c), o2 = tzOri(a, b, d), o3 = tzOri(c, d, a), o4 = tzOri(c, d, b);
  if (o1 !== o2 && o3 !== o4) return true;
  return (!o1 && tzRajta(a, b, c)) || (!o2 && tzRajta(a, b, d)) || (!o3 && tzRajta(c, d, a)) || (!o4 && tzRajta(c, d, b));
}
function tzVetulet(p, a, b) { var d = tzKul(a, b), L = tzDot(d, d), t = L ? Math.max(0, Math.min(1, tzDot(tzKul(a, p), d) / L)) : 0; return [a[0] + t * d[0], a[1] + t * d[1]]; }
function tzTav(p, q) { return tzHossz(tzKul(p, q)); }

/* --- a rács (négyzethálós lap): o = { x, y, g } a bal felső rácspont és a négyzet oldala --- */
function tzRP(o, p) { return [o.x + p[0] * o.g, o.y + p[1] * o.g]; }
function tzRacsLap(o, N, M, x0, y0, x1, y1) {
  var s = '<path d="' + phLap(x0, y0, x1, y1, 12) + '" fill="#fffdf4" stroke="#c9ad85" stroke-width="2.5"/>';
  for (var i = 0; i <= N; i++) s += '<path d="M' + (o.x + i * o.g) + ' ' + o.y + 'V' + (o.y + M * o.g) + '" stroke="#dccfb4" stroke-width="1.3"/>';
  for (var j = 0; j <= M; j++) s += '<path d="M' + o.x + ' ' + (o.y + j * o.g) + 'H' + (o.x + N * o.g) + '" stroke="#dccfb4" stroke-width="1.3"/>';
  return s;
}
function tzSzakSvg(o, a, b, szin) {
  var p = tzRP(o, a), q = tzRP(o, b);
  return '<path d="M' + tzPt(p) + 'L' + tzPt(q) + '" stroke="' + szin + '" stroke-width="7" stroke-linecap="round"/>' +
    [p, q].map(function (r) { return '<circle cx="' + r[0] + '" cy="' + r[1] + '" r="6.5" fill="' + szin + '" stroke="#fff" stroke-width="2"/>'; }).join("");
}
function tzCimkeDoboz(x, y, sz, szin) {
  var w = sz.length * 8.4 + 18;
  return '<rect x="' + (x - w / 2).toFixed(0) + '" y="' + (y - 17).toFixed(0) + '" width="' + w.toFixed(0) + '" height="25" rx="8" fill="#fff" stroke="' + szin + '" stroke-width="2"/>' +
    '<text x="' + x.toFixed(0) + '" y="' + (y + 1).toFixed(0) + '" text-anchor="middle" font-size="15" fill="' + szin + '"' + SZZ_FR + '>' + kiiras(sz) + '</text>';
}
/* a lépések a rácson (fogalom-film): P-ből m-szer a d lépés — előbb vízszintesen, aztán függőlegesen, szaggatott lépcsővel + a felirata */
function tzLepcso(o, P, d, m, szin, kes, cimke) {
  var s = '<g class="tz-be" pointer-events="none"' + kes + '>', p = P;
  for (var q = 0; q < m; q++) {
    var a = tzRP(o, p), b = tzRP(o, [p[0] + d[0], p[1]]), c = tzRP(o, [p[0] + d[0], p[1] + d[1]]);
    s += '<path d="M' + tzPt(a) + 'L' + tzPt(b) + 'L' + tzPt(c) + '" fill="none" stroke="' + szin + '" stroke-width="3.5" stroke-dasharray="6 5" stroke-linejoin="round"/>';
    p = [p[0] + d[0], p[1] + d[1]];
  }
  if (cimke) {
    var a0 = tzRP(o, P), b0 = tzRP(o, [P[0] + d[0], P[1]]), c0 = tzRP(o, [P[0] + d[0], P[1] + d[1]]);
    var lx = d[0] ? (a0[0] + b0[0]) / 2 : a0[0] + 50, ly = d[0] ? a0[1] + (d[1] < 0 ? 26 : -12) : (a0[1] + c0[1]) / 2;
    s += tzCimkeDoboz(lx, ly, tzLepesSzo(d[0], d[1]), szin);
  }
  return s + '</g>';
}
/* a szakasz meghosszabbítva (egyenes), rajta futó pötty: „akárhogy meghosszabbítjuk” — a klip a rács */
function tzEgyenesFut(o, P, Q, szin, kes, klip) {
  var p = tzRP(o, P), q = tzRP(o, Q), d = tzKul(p, q), l = tzHossz(d) || 1, k = 900 / l, a = [p[0] - d[0] * k, p[1] - d[1] * k], b = [q[0] + d[0] * k, q[1] + d[1] * k];
  var ut = 'M' + tzPt(a) + 'L' + tzPt(b);
  return '<g clip-path="url(#' + klip + ')"><path class="tz-be"' + kes + ' d="' + ut + '" stroke="' + szin + '" stroke-width="4" stroke-linecap="round" opacity=".55" fill="none"/>' +
    '<circle r="7" fill="' + szin + '" stroke="#fff" stroke-width="2"><animateMotion dur="5s" repeatCount="indefinite" path="' + ut + '"/></circle></g>';
}
function tzKlip(id, o, N, M) { return '<defs><clipPath id="' + id + '"><rect x="' + o.x + '" y="' + o.y + '" width="' + N * o.g + '" height="' + M * o.g + '"/></clipPath></defs>'; }

/* ═════ 1. SZAKASZ — szakaszpárok négyzetrácson (TB 66–69. o.) ═════ */
var TZ_IRANY = [[1, 0], [0, 1], [1, 1], [1, -1], [2, 1], [1, 2], [2, -1], [1, -2], [3, 1], [1, 3], [3, -1], [1, -3]];
var TZ_SZ = { n: 9, m: 8, o: { x: 24, y: 92, g: 42 } };
var TZ_SZAK_JELENT = {
  nincs: "Ez azt jelenti: a két szakasz sehol nem ér össze.", egy: "Ez azt jelenti: a két szakasz egy pontban találkozik.",
  par: "A párhuzamosak ugyanúgy emelkednek, és nincs közös pontjuk.", metsz: "A metszőknek egy közös pontjuk van.",
  mero: "A merőlegesek metszők, és derékszöget zárnak be."
};
var TZ_SZAK_MAGYAR = {
  par: "Ez a két szakasz ugyanúgy emelkedik, és nincs közös pontjuk.", mero: "Ennek a két szakasznak egy közös pontja van, és derékszöget zárnak be.",
  metsz: "Ennek a két szakasznak egy közös pontja van, de nem zárnak be derékszöget.", nincs: "Ez a két szakasz sehol nem ér össze, és nem is párhuzamosak."
};
var TZ_SZAK_FILM = {
  par: ["Párhuzamosak: ugyanúgy emelkednek.", "És nincs közös pontjuk,|akárhogy meghosszabbítjuk."],
  mero: ["Metszők: egy közös pontjuk van.", "Merőlegesek: a derékszögű vonalzó|sarka pont beleillik."],
  metsz: ["Metszők: egy közös pontjuk van.", "De nem merőlegesek: a vonalzó|sarka nem illik bele."],
  nincs: ["Nincs közös pontjuk:|sehol nem érnek össze.", "És nem párhuzamosak:|nem ugyanúgy emelkednek."]
};
function tzSzakaszPar(fajta) {
  var N = TZ_SZ.n, M = TZ_SZ.m, R = function () { return [veletlen(0, N), veletlen(0, M)]; }, I = function () { return TZ_IRANY[veletlen(0, TZ_IRANY.length - 1)]; };
  var szor = function (d, k) { return [d[0] * k, d[1] * k]; }, plusz = function (p, d) { return [p[0] + d[0], p[1] + d[1]]; };
  var ferde = function (d) { var e; do { e = I(); } while (!tzCross(d, e) || !tzDot(d, e)); return e; };   /* se nem párhuzamos, se nem merőleges */
  for (var t = 0; t < 3000; t++) {
    var A, B, C, D, K = null, d = I(), e;
    if (fajta === "par") {
      A = R(); B = plusz(A, szor(d, veletlen(1, 3))); C = R(); D = plusz(C, szor(d, veletlen(1, 3)));
      if (Math.abs(tzCross(tzKul(A, C), d)) / tzHossz(d) < 1.2) continue;   /* ne essenek egy egyenesbe, és ne tapadjanak össze */
    } else if (fajta === "nincs") {
      e = ferde(d); A = R(); B = plusz(A, szor(d, veletlen(1, 3))); C = R(); D = plusz(C, szor(e, veletlen(1, 3)));
      if (tzMetszik(A, B, C, D) || Math.min(tzTav(A, tzVetulet(A, C, D)), tzTav(B, tzVetulet(B, C, D)), tzTav(C, tzVetulet(C, A, B)), tzTav(D, tzVetulet(D, A, B))) < 1) continue;
    } else {   /* mero / metsz: a K rácspontban találkoznak (L, T vagy X alak) */
      e = fajta === "mero" ? [-d[1], d[0]] : ferde(d); K = R();
      var a1 = veletlen(0, 2), b1 = veletlen(a1 ? 0 : 1, 2), a2 = veletlen(0, 2), b2 = veletlen(a2 ? 0 : 1, 2);
      A = plusz(K, szor(d, -a1)); B = plusz(K, szor(d, b1)); C = plusz(K, szor(e, -a2)); D = plusz(K, szor(e, b2));
    }
    if (![A, B, C, D].every(function (p) { return tzBent(p, N, M); })) continue;
    if (tzTav(A, B) < 2 || tzTav(C, D) < 2) continue;
    return { A: A, B: B, C: C, D: D, K: K };
  }
  return { par: { A: [1, 6], B: [4, 5], C: [2, 3], D: [5, 2], K: null }, mero: { A: [1, 5], B: [7, 3], C: [4, 4], D: [5, 7], K: [4, 4] },
    metsz: { A: [1, 4], B: [6, 4], C: [2, 2], D: [5, 5], K: [4, 4] }, nincs: { A: [1, 1], B: [4, 2], C: [5, 4], D: [6, 7], K: null } }[fajta];
}
SZZ_GYART.szakasz = function (dz, n, i) {
  if (J.tzSzak == null) J.tzSzak = veletlen(0, 3);   /* 12-05: körbejár (véletlen kezdéssel): 4 szakaszpárban mind a négy */
  var fajta = ["par", "mero", "metsz", "nincs"][J.tzSzak++ % 4], S = tzSzakaszPar(fajta);
  var jo = { nincs: fajta === "par" || fajta === "nincs", egy: fajta === "mero" || fajta === "metsz", par: fajta === "par", metsz: fajta === "mero" || fajta === "metsz", mero: fajta === "mero" };
  return { ter: true, forma: "szakasz", S: S, helyes: fajta, cel: "szakasz",
    szavak: TZ_ELPAR_SZO.slice(0, 5).map(function (w) { return { id: w[0], sz: w[1], jo: jo[w[0]], nyit: false }; }),
    kerdes: "Mi igaz a piros és a kék szakaszra? Nyisd ki az igazak lakatját, aztán a Kész lakatot!",
    felolvas: "Nézd meg a piros és a kék szakaszt! Mi igaz rájuk? Nyisd ki az összes igaz lakatot! Több is lehet. Aztán koppints a Kész lakatra!",
    naplo: "szakaszpár " + fajta };
};
function tzSzakaszRajz(x) {
  var o = TZ_SZ.o, S = x.S, s = tzRacsLap(o, TZ_SZ.n, TZ_SZ.m, 12, 76, 416, 444);
  s += tzSzakSvg(o, S.A, S.B, TZ_PIROS) + tzSzakSvg(o, S.C, S.D, TZ_KEK);
  if (x.mutat && !x.nyitva) s += tzSzakaszMutat(x, o);
  return s;
}
function tzSzakaszMutat(x, o) {
  var F = tzFilmLep(x, 2), S = x.S, v = x.helyes, s = tzKlip("tz-klipSz", o, TZ_SZ.n, TZ_SZ.m);
  s += '<rect class="tz-film" x="8" y="8" width="412" height="452" fill="#fff" fill-opacity=".001"' + (F.k < 1 ? ' style="cursor:pointer"' : '') + '/>';
  s += '<g pointer-events="none">';
  var i1 = tzIrany(S.A, S.B), i2 = tzIrany(S.C, S.D);
  var lepcsok = function (j) { return tzLepcso(o, i1.P, i1.d, i1.m, TZ_PIROS, F.kesik(j), true) + tzLepcso(o, i2.P, i2.d, i2.m, TZ_KEK, F.kesik(j), true); };
  if (v === "par") {
    s += lepcsok(0);   /* 1. ugyanaz a lépés */
    if (F.k >= 1) s += tzEgyenesFut(o, S.A, S.B, TZ_PIROS, F.kesik(1), "tz-klipSz") + tzEgyenesFut(o, S.C, S.D, TZ_KEK, F.kesik(1), "tz-klipSz");   /* 2. sosem találkoznak */
  }
  if (v === "nincs") {   /* 1. a rés a két szakasz között · 2. a lépésük más */
    var jel = [[S.A, S.C, S.D], [S.B, S.C, S.D], [S.C, S.A, S.B], [S.D, S.A, S.B]].map(function (q) { var v2 = tzVetulet(q[0], q[1], q[2]); return { p: q[0], q: v2, t: tzTav(q[0], v2) }; })
      .sort(function (a, b) { return a.t - b.t; })[0], p1 = tzRP(o, jel.p), p2 = tzRP(o, jel.q);
    if (F.k < 1) s += '<g class="tz-be"' + F.kesik(0) + '><path d="M' + tzPt(p1) + 'L' + tzPt(p2) + '" stroke="#a8781f" stroke-width="3" stroke-dasharray="3 5" stroke-linecap="round"/>' +
      '<circle cx="' + p1[0] + '" cy="' + p1[1] + '" r="11" fill="none" stroke="#a8781f" stroke-width="3"/><circle cx="' + p2[0].toFixed(1) + '" cy="' + p2[1].toFixed(1) + '" r="11" fill="none" stroke="#a8781f" stroke-width="3"/></g>';
    else s += lepcsok(1);
  }
  if (v === "mero" || v === "metsz") {
    var K = tzRP(o, S.K), u = function (P, Q) { var a = tzRP(o, P), b = tzRP(o, Q), c = tzTav(K, a) > tzTav(K, b) ? a : b, w = tzKul(K, c), l = tzHossz(w); return [w[0] / l, w[1] / l]; };
    var u1 = u(S.A, S.B), u2 = u(S.C, S.D);
    if (v === "metsz") { var r1 = [-u1[1], u1[0]]; u2 = tzDot(r1, u2) > 0 ? r1 : [u1[1], -u1[0]]; }   /* a vonalzó a pirosra illik — a kékre nem */
    if (F.k >= 1) s += tzVonalzo(K, u1, u2, 70, F.kesik(1), true);
    s += '<circle class="szz-hiv" cx="' + K[0] + '" cy="' + K[1] + '" r="10" fill="#f2c94c" stroke="#3b2f4a" stroke-width="2.5"/>';
  }
  return s + '</g>' + tzFilmTabla(TZ_SZAK_FILM[v][F.k], F.kesik(F.k), 214);
}

/* ═════ 2. SOKSZÖG — igaz vagy hamis (TB 76–81. o.); minden állítás mellett egy kis rajz, hibánál a film ═════ */
var TZ_ALLITAS = [
  { id: "negyzet", I: "Minden négyzet|téglalap.", H: "Minden téglalap|négyzet." },
  { id: "hatar", I: "A sokszöget|szakaszok határolják.", H: "A sokszöget görbe|vonal is határolhatja." },
  { id: "kor", I: "A kör nem|sokszög.", H: "A kör is|sokszög." },
  { id: "szemkozti", I: "A téglalap szemközti|oldalai párhuzamosak.", H: "A téglalap szemközti|oldalai merőlegesek." },
  { id: "szomszed", I: "A téglalap szomszédos|oldalai merőlegesek.", H: "A téglalap szomszédos|oldalai párhuzamosak." },
  { id: "derek", I: "A téglalapnak|4 derékszöge van.", H: "A téglalapnak csak|2 derékszöge van." },
  { id: "konvex" }   /* „Ez a sokszög konvex / konkáv.” — a rajztól függ, igaz-e */
];
var TZ_KONVEX = [[.15, .08], [.72, 0], [1, .42], [.82, 1], [.2, .94], [0, .5]];
var TZ_KONKAV = [[0, 0], [.5, .42], [1, 0], [1, .58], [.5, 1], [0, .58]];   /* nyíl-hegy: a két felső csúcsa közti szakasz kimegy */
var TZ_SOKSZOG_FILM = {
  negyzet: ["A négyzetnek 4 derékszöge van,|ezért a négyzet is téglalap.", "De nem minden téglalap négyzet:|ennek nem egyenlő minden oldala."],
  hatar: ["Sokszög: szakaszok határolják.|Minden oldala egy szakasz.", "Ha görbe vonal is határolja,|az már nem sokszög."],
  kor: ["Sokszög: szakaszok határolják.|Minden oldala egy szakasz.", "A kört görbe vonal határolja:|a kör nem sokszög."],
  szemkozti: ["Szemközti oldalak:|egymással szemben vannak.", "Párhuzamosak: nincs közös pontjuk,|akárhogy meghosszabbítjuk."],
  szomszed: ["Szomszédos oldalak:|egy közös csúcsuk van.", "Merőlegesek: a derékszögű vonalzó|sarka pont beleillik."],
  derek: ["A téglalap minden szöge|derékszög.", "Mind a 4 sarokba beleillik|a vonalzó: 4 derékszög."],
  konvex: ["Konvex: bármely két pontját összekötő|szakasz a sokszögben marad.", "Konkáv: van olyan szakasz,|amelyik kimegy belőle."]
};
SZZ_GYART.sokszog = function (dz, n, i) {
  var L, t = 0, jo = function (w) { return w.jo; };
  do {
    L = keverTomb(TZ_ALLITAS.slice()).slice(0, 4).map(function (a) {
      var w = { id: a.id, nyit: false };
      if (a.id === "konvex") { w.alak = Math.random() < .5 ? "konvex" : "konkav"; var mond = Math.random() < .5 ? "konvex" : "konkáv"; w.sz = "Ez a sokszög|" + mond + "."; w.jo = (mond === "konvex") === (w.alak === "konvex"); }
      else { w.jo = Math.random() < .55; w.sz = w.jo ? a.I : a.H; }
      return w;
    });
  } while (++t < 60 && (L.every(jo) || !L.some(jo)));
  return { ter: true, forma: "sokszog", szavak: L, cel: "sokszog", helyes: L.map(function (w) { return w.jo ? "i" : "h"; }).join(""),
    kerdes: "Melyik igaz? Nyisd ki az igazak lakatját, aztán a Kész lakatot!",
    felolvas: "Olvasd el a négy mondatot, és nézd meg mellette a rajzot! Nyisd ki azoknak a lakatját, amelyek igazak. Aztán koppints a Kész lakatra!",
    naplo: "sokszög " + L.map(function (w) { return w.id + (w.jo ? "+" : "-"); }).join(" ") };
};
function tzPoly(P, fill, stroke, w, extra) { return '<polygon points="' + P.map(tzPt).join(" ") + '" fill="' + fill + '" stroke="' + (stroke || TZ_K.vonal) + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round"' + (extra || '') + '/>'; }
function tzTegla(x, y, w, h) { return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
function tzAlak(U, x, y, w, h) { return U.map(function (p) { return [x + p[0] * w, y + p[1] * h]; }); }
function tzOldal(P, i, szin, w, extra) { var a = P[i], b = P[(i + 1) % P.length]; return '<path d="M' + tzPt(a) + 'L' + tzPt(b) + '" stroke="' + szin + '" stroke-width="' + (w || 7) + '" stroke-linecap="round"' + (extra || '') + '/>'; }
function tzSarokJel(P, i, q, extra) {   /* derékszög-jel a P[i] sarokban */
  var A = P[i], B = P[(i + 1) % P.length], C = P[(i + P.length - 1) % P.length], n = function (v) { var l = tzHossz(v); return [v[0] / l * q, v[1] / l * q]; };
  var u = n(tzKul(A, B)), v = n(tzKul(A, C));
  return '<path' + (extra || '') + ' d="M' + tzPt([A[0] + u[0], A[1] + u[1]]) + 'L' + tzPt([A[0] + u[0] + v[0], A[1] + u[1] + v[1]]) + 'L' + tzPt([A[0] + v[0], A[1] + v[1]]) + '" fill="none" stroke="#a8781f" stroke-width="2.5"/>';
}
/* a kis rajz egy állítás mellé: (cx, cy) körül, kb. 170 × 140-ben */
function tzAllKep(w, cx, cy) {
  var T = tzTegla(cx - 62, cy - 36, 124, 72), s = '';
  if (w.id === "negyzet") s = tzPoly(tzTegla(cx - 80, cy - 32, 64, 64), TZ_K.teto) + tzPoly(tzTegla(cx - 2, cy - 24, 86, 48), TZ_K.teto);
  else if (w.id === "hatar") s = tzPoly(tzAlak(TZ_KONVEX, cx - 60, cy - 50, 120, 100), TZ_K.teto);
  else if (w.id === "kor") s = '<circle cx="' + cx + '" cy="' + cy + '" r="52" fill="' + TZ_K.teto + '" stroke="' + TZ_K.vonal + '" stroke-width="3"/>';
  else if (w.id === "szemkozti") s = tzPoly(T, TZ_K.teto) + tzOldal(T, 0, TZ_PIROS) + tzOldal(T, 2, TZ_KEK);
  else if (w.id === "szomszed") s = tzPoly(T, TZ_K.teto) + tzOldal(T, 3, TZ_PIROS) + tzOldal(T, 2, TZ_KEK);
  else if (w.id === "derek") { s = tzPoly(T, TZ_K.teto); for (var k = 0; k < 4; k++) s += tzSarokJel(T, k, 13); }
  else if (w.id === "konvex") s = tzPoly(tzAlak(w.alak === "konvex" ? TZ_KONVEX : TZ_KONKAV, cx - 64, cy - 52, 128, 104), TZ_K.teto);
  return s;
}
function tzSokszogSvg(x) {
  var s = '', H = [[14, 22], [220, 22], [14, 244], [220, 244]];
  if (x.mutat && !x.nyitva && x.szavak[x.filmJ]) s += tzAllMutat(x, x.szavak[x.filmJ]);
  else x.szavak.forEach(function (w, j) {
    var p = H[j];
    s += '<path d="' + phLap(p[0], p[1], p[0] + 200, p[1] + 212, 10) + '" fill="#fffdf4" stroke="' + (w.rossz ? "#c0567f" : "#c9ad85") + '" stroke-width="2.5"/>';
    s += '<circle cx="' + (p[0] + 24) + '" cy="' + (p[1] + 24) + '" r="14" fill="#e9c46a" stroke="#8a5a1e" stroke-width="2"/><text x="' + (p[0] + 24) + '" y="' + (p[1] + 30) + '" text-anchor="middle" font-size="17" fill="#6b4416"' + SZZ_FR + '>' + (j + 1) + '</text>';
    s += tzAllKep(w, p[0] + 100, p[1] + 116);
  });
  x.szavak.forEach(function (w, j) { s += tzLakatSzo(w, j, 430, 30 + j * 104, 236, 74, j + 1); });
  return s;
}
function tzAllMutat(x, w) {
  var F = tzFilmLep(x, 2), k = F.k, kes = F.kesik(k), s = '', id = w.id;
  s += '<rect class="tz-film" x="8" y="8" width="412" height="452" fill="#fff" fill-opacity=".001"' + (k < 1 ? ' style="cursor:pointer"' : '') + '/>';
  s += '<path d="' + phLap(14, 22, 420, 456, 12) + '" fill="#fffdf4" stroke="#c9ad85" stroke-width="2.5" pointer-events="none"/><g pointer-events="none">';
  var T = tzTegla(84, 190, 260, 140), sorban = function (j) { return ' style="animation-delay:-' + Math.max(0, F.el - k * TZ_LEP - j * 450) + 'ms"'; };
  var hatszog = function () { var P = tzAlak(TZ_KONVEX, 74, 150, 280, 240), q = tzPoly(P, TZ_K.teto, "none"); P.forEach(function (_, j) { q += tzOldal(P, j, TZ_PIROS, 6, ' class="tz-rajzol" pathLength="100"' + sorban(j)); }); return q; };
  if (id === "negyzet") {
    if (!k) { var N = tzTegla(129, 180, 170, 170); s += tzPoly(N, TZ_K.teto); for (var j = 0; j < 4; j++) s += tzSarokJel(N, j, 22, ' class="tz-be"' + sorban(j)); }
    else { s += tzPoly(T, TZ_K.teto) + '<g class="tz-be"' + kes + '>' + tzCimkeDoboz(214, 366, "5 cm", TZ_PIROS) + tzCimkeDoboz(372, 266, "2 cm", TZ_KEK) + '</g>'; for (var j2 = 0; j2 < 4; j2++) s += tzSarokJel(T, j2, 18); }
  }
  if (id === "hatar" || id === "kor") {
    if (!k) s += hatszog();
    else if (id === "kor") s += '<circle class="tz-be"' + kes + ' cx="214" cy="290" r="125" fill="' + TZ_K.teto + '" stroke="' + TZ_PIROS + '" stroke-width="6"/>';
    else s += '<path class="tz-be"' + kes + ' d="M90 390L90 200L220 160Q370 170 350 330L300 390Z" fill="' + TZ_K.teto + '" stroke="' + TZ_K.vonal + '" stroke-width="3"/>' +
      '<path class="tz-be"' + kes + ' d="M220 160Q370 170 350 330" fill="none" stroke="' + TZ_PIROS + '" stroke-width="7" stroke-linecap="round"/>';
  }
  if (id === "szemkozti") {
    s += tzPoly(T, TZ_K.teto);
    if (!k) s += '<g class="tz-be"' + kes + '>' + tzOldal(T, 0, TZ_PIROS) + tzOldal(T, 2, TZ_KEK) + '</g>';
    else {
      var o0 = { x: 0, y: 0, g: 1 }, kl = '<defs><clipPath id="tz-klipT"><rect x="20" y="70" width="396" height="380"/></clipPath></defs>';
      s += kl + tzOldal(T, 0, TZ_PIROS) + tzOldal(T, 2, TZ_KEK) + tzEgyenesFut(o0, T[0], T[1], TZ_PIROS, kes, "tz-klipT") + tzEgyenesFut(o0, T[3], T[2], TZ_KEK, kes, "tz-klipT");
    }
  }
  if (id === "szomszed") {
    s += tzPoly(T, TZ_K.teto) + tzOldal(T, 3, TZ_PIROS) + tzOldal(T, 2, TZ_KEK);
    if (k) s += tzVonalzo(T[3], [0, -1], [1, 0], 90, kes, true);
    s += '<circle class="szz-hiv" cx="' + T[3][0] + '" cy="' + T[3][1] + '" r="11" fill="#f2c94c" stroke="#3b2f4a" stroke-width="2.5"/>';
  }
  if (id === "derek") {
    s += tzPoly(T, TZ_K.teto);
    var irany = [[[1, 0], [0, 1]], [[0, 1], [-1, 0]], [[-1, 0], [0, -1]], [[0, -1], [1, 0]]];
    for (var q = 0; q < 4; q++) s += !k ? tzSarokJel(T, q, 22, ' class="tz-be"' + sorban(q)) : tzVonalzo(T[q], irany[q][0], irany[q][1], 62, sorban(q), true);
  }
  if (id === "konvex") {
    var P = !k ? tzAlak(TZ_KONVEX, 74, 150, 280, 240) : tzAlak(TZ_KONKAV, 64, 160, 300, 260), A = !k ? [P[0][0] + 18, P[0][1] + 14] : [64 + 300 * .06, 160 + 260 * .12], B = !k ? [P[3][0] - 10, P[3][1] - 16] : [64 + 300 * .94, 160 + 260 * .12];
    s += tzPoly(P, TZ_K.teto) + '<g class="tz-be"' + kes + '><path d="M' + tzPt(A) + 'L' + tzPt(B) + '" stroke="' + TZ_ZOLD + '" stroke-width="5" stroke-linecap="round"/>';
    if (k) { var x1 = 64 + 300 * .143, x2 = 64 + 300 * .857; s += '<path d="M' + x1.toFixed(1) + ' ' + A[1] + 'L' + x2.toFixed(1) + ' ' + B[1] + '" stroke="' + TZ_PIROS + '" stroke-width="6" stroke-linecap="round"/>'; }
    s += [A, B].map(function (p) { return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="7" fill="' + TZ_ZOLD + '" stroke="#fff" stroke-width="2"/>'; }).join("") + '</g>';
  }
  return s + '</g>' + tzFilmTabla(TZ_SOKSZOG_FILM[id][k], kes, 214);
}

/* ═════ 3. RÁCSRAJZ — koppintós rajzlap (az egyetlen új kezelőfelület): a rácspontokra koppint, a vonal magától húzódik ═════ */
var TZ_RR = { n: 12, m: 8, o: { x: 40, y: 96, g: 42 } };
SZZ_GYART.racsrajz = function (dz, n, i) {
  J.tzRacs = (J.tzRacs || 0) + 1;
  /* 12-05: a recept `racsFajtak` mezője szűkítheti (alap: mind a három). Előbb mind sorra kerül — a téglalap elöl, a többi véletlen
     sorrendben —, utána véletlen. */
  var RF = (dz && dz.racsFajtak) || ["teglalap", "par", "mero"];
  if (J.tzRacs === 1) J.tzRacsSor = RF.filter(function (f) { return f === "teglalap"; }).concat(keverTomb(RF.filter(function (f) { return f !== "teglalap"; })));
  var fajta = J.tzRacs <= RF.length ? J.tzRacsSor[J.tzRacs - 1] : RF[veletlen(0, RF.length - 1)], x = { ter: true, forma: "racsrajz", fajta: fajta, pontok: [], cel: "racsrajz" };
  if (fajta === "teglalap") {
    do { x.a = veletlen(2, 7); x.b = veletlen(1, 5); } while (x.a === x.b);
    x.kerdes = "Rajzolj egy téglalapot: az egyik oldala " + x.a + " cm, a másik " + x.b + " cm! Egy négyzet oldala 1 cm. Koppints a négy sarkára, aztán a Kész lakatra.";
    x.felolvas = "Rajzolj egy téglalapot: az egyik oldala " + szo(x.a) + " centi, a másik " + szo(x.b) + " centi! Egy négyzet oldala egy centi. Koppints a négy sarkára, aztán a Kész lakatra!";
    x.naplo = "rácsrajz téglalap " + x.a + "x" + x.b;
    return x;
  }
  var N = TZ_RR.n, M = TZ_RR.m, P, Q, A, d, t;
  for (t = 0; t < 3000; t++) {
    d = TZ_IRANY[veletlen(0, TZ_IRANY.length - 1)];
    var mm = Math.abs(d[0]) + Math.abs(d[1]) === 1 ? veletlen(2, 4) : veletlen(1, 2), dd = fajta === "par" ? d : tzForog(d);
    P = [veletlen(0, N), veletlen(0, M)]; Q = [P[0] + d[0] * mm, P[1] + d[1] * mm]; A = [veletlen(1, N - 1), veletlen(1, M - 1)];
    if (!tzBent(Q, N, M) || Math.abs(tzCross(tzKul(P, A), d)) / tzHossz(d) < 1.5) continue;
    if (!tzBent([A[0] + dd[0], A[1] + dd[1]], N, M) && !tzBent([A[0] - dd[0], A[1] - dd[1]], N, M)) continue;
    break;
  }
  if (t >= 3000) { P = [1, 6]; Q = [5, 4]; A = [6, 6]; }
  var ir = tzIrany(P, Q);
  x.P = ir.P; x.d = ir.d; x.m = ir.m; x.Q = [ir.P[0] + ir.d[0] * ir.m, ir.P[1] + ir.d[1] * ir.m]; x.A = A;
  x.kerdes = fajta === "par" ? "Rajzolj az A ponton át párhuzamost a piros szakasszal! Koppints egy másik pontra, amerre menjen, aztán a Kész lakatra."
    : "Rajzolj az A ponton át merőlegest a piros szakaszra! Koppints egy másik pontra, amerre menjen, aztán a Kész lakatra.";
  x.felolvas = (fajta === "par" ? "Rajzolj az A ponton át párhuzamost a piros szakasszal!" : "Rajzolj az A ponton át merőlegest a piros szakaszra!") +
    " Az egyenes az A ponton megy át: koppints egy másik pontra, amerre menjen! Aztán a Kész lakatra.";
  x.naplo = "rácsrajz " + fajta + " " + tzLepesSzo(x.d[0], x.d[1]);
  return x;
};
function tzRacsJoB(x) {   /* a gépi próbához: egy jó második pont */
  var d = x.fajta === "par" ? x.d : tzForog(x.d);
  for (var k = 1; k < 9; k++) for (var s = 1; s >= -1; s -= 2) { var B = [x.A[0] + s * k * d[0], x.A[1] + s * k * d[1]]; if (tzBent(B, TZ_RR.n, TZ_RR.m)) return B; }
  return x.A;
}
function tzPontKatt(x, p) {
  var k = -1;
  x.pontok.forEach(function (q, ii) { if (q[0] === p[0] && q[1] === p[1]) k = ii; });
  if (k >= 0) x.pontok.splice(k, 1);   /* visszakoppintás: törli */
  else if (x.fajta !== "teglalap") {
    if (p[0] === x.A[0] && p[1] === x.A[1]) { mondd("Az A pont már megvan. Koppints egy másik pontra!"); return; }
    x.pontok = [p];
  } else if (x.pontok.length >= 4) { mondd("Négy sarka van. Koppints vissza egy sarokra, ha máshová tennéd!"); return; }
  else x.pontok.push(p);
  x.mutat = null;   /* rajzol: a film eltűnik — magának kell megcsinálnia */
  szzKlikk(); jlRajz();
}
/* téglalap-e a 4 pont (bármilyen sorrendben koppintotta), és a × b-s-e */
function tzTeglalapE(P, a, b) {
  var R = { teglalap: false, jo: false, sor: P };
  [[0, 1, 2, 3], [0, 1, 3, 2], [0, 2, 1, 3]].forEach(function (o) {
    if (R.teglalap) return;
    var Q = o.map(function (i) { return P[i]; }), v = [0, 1, 2, 3].map(function (i) { return tzKul(Q[i], Q[(i + 1) % 4]); });
    if (!tzDot(v[0], v[1]) && !tzDot(v[1], v[2]) && v[0][0] === -v[2][0] && v[0][1] === -v[2][1] && tzDot(v[0], v[0]) && tzDot(v[1], v[1])) {
      var L = [tzDot(v[0], v[0]), tzDot(v[1], v[1])].sort(function (p, q) { return p - q; }), C = [a * a, b * b].sort(function (p, q) { return p - q; });
      R = { teglalap: true, jo: L[0] === C[0] && L[1] === C[1], sor: Q };
    }
  });
  return R;
}
function tzRacsrajzKesz(JL, x) {
  var kell = x.fajta === "teglalap" ? 4 : 1;
  if (x.pontok.length < kell) { mondd(kell === 4 ? "Előbb koppints a négy sarokra!" : "Előbb koppints egy pontra!"); return; }
  if (x.fajta === "teglalap") {
    var R = tzTeglalapE(x.pontok, x.a, x.b);
    if (R.jo) { x.pontok = R.sor; tzNyit(JL, x, x.a + " cm × " + x.b + " cm"); return; }
    if (R.teglalap) x.pontok = R.sor;
    x.mutat = Date.now();
    szzRossz(JL, x, x.pontok.map(function (p) { return p.join(","); }).join(" "), JL.seg >= 1 ? "Az egyik oldal " + x.a + " négyzet hosszú, a másik " + x.b + ". Minden sarka derékszög."
      : R.teglalap ? "Ez téglalap, de nem " + x.a + " cm és " + x.b + " cm az oldala. Számold meg a négyzeteket!" : "Ez nem téglalap: nem derékszög minden sarka.");
    return;
  }
  var d = tzKul(x.A, x.pontok[0]), jo = x.fajta === "par" ? !tzCross(d, x.d) : !tzDot(d, x.d);
  if (jo) { tzNyit(JL, x, x.fajta === "par" ? "párhuzamos" : "merőleges"); return; }
  var d2 = x.fajta === "par" ? x.d : tzForog(x.d);
  x.mutat = Date.now();
  szzRossz(JL, x, x.pontok[0].join(","), JL.seg >= 1 ? (x.fajta === "par" ? "Lépj az A-ból ugyanúgy, mint a piros szakasz: " : "A lépés elfordul: ") + tzLepesSzo(d2[0], d2[1]) + "."
    : x.fajta === "par" ? "Ez nem párhuzamos a piros szakasszal." : "Ez nem merőleges a piros szakaszra.");
}
function tzRacsrajzSvg(x) {
  var R = TZ_RR, o = R.o, N = R.n, M = R.m, s = tzRacsLap(o, N, M, 16, 76, 568, 452) + tzKlip("tz-klipR", o, N, M), P = x.pontok;
  s += '<g transform="translate(598 230)"><rect width="' + o.g + '" height="' + o.g + '" fill="#fff" stroke="#b9a98a" stroke-width="2"/><path d="M0 ' + (o.g + 9) + 'H' + o.g + '" stroke="#6b4416" stroke-width="2.5"/>' +
    '<text x="' + (o.g / 2) + '" y="' + (o.g + 32) + '" text-anchor="middle" font-size="18" fill="#6b4416"' + SZZ_FR + '>1 cm</text></g>';
  if (x.fajta === "teglalap") {
    if (P.length > 1) {
      var S = P.map(function (p) { return tzRP(o, p); });
      s += P.length === 4 ? tzPoly(S, x.nyitva ? TZ_K.teto : "#efe8fb", TZ_K.vonal, 4) : '<path d="M' + S.map(tzPt).join("L") + '" fill="none" stroke="' + TZ_K.vonal + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
      if (x.nyitva) for (var q = 0; q < 4; q++) s += tzSarokJel(S, q, 14);
    }
  } else {
    s += tzSzakSvg(o, x.P, x.Q, TZ_PIROS);
    if (P[0]) { var a = tzRP(o, x.A), b = tzRP(o, P[0]), d = tzKul(a, b), l = tzHossz(d) || 1, k = 900 / l;
      if (tzHossz(d)) s += '<path clip-path="url(#tz-klipR)" d="M' + tzPt([a[0] - d[0] * k, a[1] - d[1] * k]) + 'L' + tzPt([a[0] + d[0] * k, a[1] + d[1] * k]) + '" stroke="' + TZ_KEK + '" stroke-width="5" stroke-linecap="round"/>'; }
    var pa = tzRP(o, x.A);
    s += '<circle cx="' + pa[0] + '" cy="' + pa[1] + '" r="8" fill="' + TZ_KEK + '" stroke="#fff" stroke-width="2.5"/><text x="' + (pa[0] - 12) + '" y="' + (pa[1] - 12) + '" text-anchor="end" font-size="22" fill="' + TZ_KEK + '"' + SZZ_FR + '>A</text>';
  }
  P.forEach(function (p) { var c = tzRP(o, p); s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="8" fill="' + TZ_JEL + '" stroke="#fff" stroke-width="2.5"/>'; });
  if (!x.nyitva) for (var i = 0; i <= N; i++) for (var j = 0; j <= M; j++) {
    var c = tzRP(o, [i, j]);
    s += '<circle class="tz-pont" data-p="' + i + "," + j + '" cx="' + c[0] + '" cy="' + c[1] + '" r="17" fill="#fff" fill-opacity=".001" style="cursor:pointer"/>';
  }
  if (x.mutat && !x.nyitva) s += tzRacsMutat(x, o);
  return s;
}
function tzRacsMutat(x, o) {
  var F = tzFilmLep(x, 2), s = '', N = TZ_RR.n, M = TZ_RR.m;
  if (F.k < 1) s += '<rect class="tz-film" x="16" y="8" width="552" height="444" fill="#fff" fill-opacity=".001" style="cursor:pointer"/>';   /* a végén elengedi a rácsot: lehet rajzolni */
  s += '<g pointer-events="none">';
  var tabla;
  if (x.fajta === "teglalap") {
    /* a minta a gyerek rajzának bal felső sarkából indul (jobbra a, lefelé b): a kettő egymáson látszik */
    var a = x.a, b = x.b, S0 = x.pontok.length ? x.pontok.slice().sort(function (p, q) { return p[1] - q[1] || p[0] - q[0]; })[0] : [2, 2];
    var S = [Math.min(Math.max(S0[0], 0), N - a), Math.min(Math.max(S0[1], 0), M - b)];
    var T = [S, [S[0] + a, S[1]], [S[0] + a, S[1] + b], [S[0], S[1] + b]].map(function (p) { return tzRP(o, p); });
    s += tzPoly(T, "#bfe3b4", TZ_ZOLD, 4, ' class="tz-be" fill-opacity=".5" stroke-dasharray="9 6"' + F.kesik(0));
    for (var q = 1; q <= a; q++) { var p = tzRP(o, [S[0] + q - .5, S[1]]); s += '<text class="tz-be"' + F.kesik(0) + ' x="' + p[0] + '" y="' + (p[1] - 7) + '" text-anchor="middle" font-size="16" fill="' + TZ_ZOLD + '"' + SZZ_FR + '>' + q + '</text>'; }
    for (q = 1; q <= b; q++) { var p2 = tzRP(o, [S[0], S[1] + q - .5]); s += '<text class="tz-be"' + F.kesik(0) + ' x="' + (p2[0] - 9) + '" y="' + (p2[1] + 6) + '" text-anchor="end" font-size="16" fill="' + TZ_ZOLD + '"' + SZZ_FR + '>' + q + '</text>'; }
    if (F.k >= 1) for (q = 0; q < 4; q++) s += tzSarokJel(T, q, 16, ' class="tz-be"' + F.kesik(1));
    tabla = ["Egy négyzet oldala 1 cm:|" + a + " jobbra, " + b + " le.", "Téglalap: 4 derékszöge van,|a szemközti oldalai egyenlők."][F.k];
  } else {
    var lab = tzLepesSzo(x.d[0], x.d[1]), d2 = x.fajta === "par" ? x.d : tzForog(x.d);
    if (!tzBent([x.A[0] + d2[0], x.A[1] + d2[1]], N, M)) d2 = [-d2[0], -d2[1]];
    s += tzLepcso(o, x.P, x.d, x.m, TZ_PIROS, F.kesik(0), true);
    if (F.k >= 1) {
      var A = tzRP(o, x.A), B = tzRP(o, [x.A[0] + d2[0], x.A[1] + d2[1]]), dv = tzKul(A, B), kk = 900 / tzHossz(dv);
      s += '<path class="tz-be"' + F.kesik(1) + ' clip-path="url(#tz-klipR)" d="M' + tzPt([A[0] - dv[0] * kk, A[1] - dv[1] * kk]) + 'L' + tzPt([A[0] + dv[0] * kk, A[1] + dv[1] * kk]) + '" stroke="' + TZ_ZOLD + '" stroke-width="4" stroke-dasharray="9 6" opacity=".8"/>';
      s += tzLepcso(o, x.A, d2, 1, TZ_KEK, F.kesik(1), true);
    }
    var lab2 = tzLepesSzo(d2[0], d2[1]);
    tabla = ["A piros szakasz lépése:|" + lab + ".", x.fajta === "par" ? "Párhuzamos: az A-ból is|ugyanígy lépünk: " + lab2 + "." : "Merőleges: a lépés elfordul:|" + lab2 + "."][F.k];
  }
  return s + '</g>' + tzFilmTabla(tabla, F.kesik(F.k), 292);
}

/* ═════ 4. HALO-HAJT — kocka lesz-e a hat négyzetből? (a hajtogatás a válasz UTÁN, tervlap 2. döntés) ═════
   A 11 kockaháló + nem-hálók; a hajtás valódi 3D-ben: minden lap a szülő-lapjához képest 90°-ot fordul a közös él körül, lapról lapra.
   Nehézség (a kutatás szerint): egy hajtással hány lap mozog együtt (a legjobb kiinduló lapból) → a pályán a könnyebbtől a nehezebbig. */
var TZ_HALOK = ["X...|XXXX|X...", "X...|XXXX|.X..", "X...|XXXX|..X.", "X...|XXXX|...X", ".X..|XXXX|.X..", ".X..|XXXX|..X.",
  "XX..|.XXX|.X..", "XX..|.XXX|..X.", "XX..|.XXX|...X", "XX..|.XX.|..XX", "XXX..|..XXX"];
var TZ_NEMHALOK = ["XXXX|XX..", "XXXXX|..X..", "XXX|XXX", "XXXX|X..X", "XXXXX|X....", "XXX.|..X.|..XX", ".XX.|XXXX", "XXXX|.XX.", "XX..|.XX.|.XX.", "XXX|X.X|X..", "XXX.|.XXX"];
function tzHaloCellak(str) { var C = []; str.split("|").forEach(function (sor, r) { sor.split("").forEach(function (ch, c) { if (ch === "X") C.push([c, r]); }); }); return C; }
function tzSzimm(C, k, tukor) {
  var D = C.map(function (p) { var x = tukor ? -p[0] : p[0], y = p[1]; for (var q = 0; q < k; q++) { var t = x; x = -y; y = t; } return [x, y]; });
  var mx = Math.min.apply(null, D.map(function (p) { return p[0]; })), my = Math.min.apply(null, D.map(function (p) { return p[1]; }));
  return D.map(function (p) { return [p[0] - mx, p[1] - my]; });
}
function tzFa(C, gy) {   /* szélességi bejárás a gyökér-lapból: szülő + sorrend */
  var sz = C.map(function () { return -1; }), lat = C.map(function () { return false; }), sor = [gy]; lat[gy] = true;
  for (var q = 0; q < sor.length; q++) { var a = C[sor[q]]; C.forEach(function (b, j) { if (!lat[j] && Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1) { lat[j] = true; sz[j] = sor[q]; sor.push(j); } }); }
  return { sz: sz, sor: sor };
}
function tzRot(q, p, a, t) {   /* Rodrigues: q forgatása a p-n átmenő, a irányú tengely körül t szöggel */
  var v = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], c = Math.cos(t), s = Math.sin(t), ad = a[0] * v[0] + a[1] * v[1] + a[2] * v[2];
  var x = [a[1] * v[2] - a[2] * v[1], a[2] * v[0] - a[0] * v[2], a[0] * v[1] - a[1] * v[0]];
  return [p[0] + v[0] * c + x[0] * s + a[0] * ad * (1 - c), p[1] + v[1] * c + x[1] * s + a[1] * ad * (1 - c), p[2] + v[2] * c + x[2] * s + a[2] * ad * (1 - c)];
}
function tzHajtTerv(C) {
  var best = null;
  C.forEach(function (_, gy) {
    var fa = tzFa(C, gy), db = C.map(function () { return 1; }), n = 0;
    for (var q = fa.sor.length - 1; q > 0; q--) { var j = fa.sor[q]; db[fa.sz[j]] += db[j]; n += db[j]; }
    if (!best || n < best.n) best = { fa: fa, n: n };
  });
  var H = { C: C, fa: best.fa, n: best.n };
  H.zs = C.map(function (c, j) {   /* a zsanér: a közös él, a tengely iránya úgy, hogy a lap felfelé (+z) hajoljon */
    var p = H.fa.sz[j]; if (p < 0) return null;
    var P = C[p], pt, ax;
    if (c[0] === P[0] + 1) { pt = [c[0], c[1], 0]; ax = [0, 1, 0]; } else if (c[0] === P[0] - 1) { pt = [P[0], P[1], 0]; ax = [0, 1, 0]; }
    else if (c[1] === P[1] + 1) { pt = [c[0], c[1], 0]; ax = [1, 0, 0]; } else { pt = [P[0], P[1], 0]; ax = [1, 0, 0]; }
    var v = [c[0] + .5 - pt[0], c[1] + .5 - pt[1]];
    if (ax[0] * v[1] - ax[1] * v[0] < 0) ax = [-ax[0], -ax[1], 0];
    return { p: pt, a: ax };
  });
  var L = tzHajtLapok(H, C.map(function (_, j) { return H.fa.sz[j] < 0 ? 0 : Math.PI / 2; })), K = {};
  L.forEach(function (V) { var m = [0, 1, 2].map(function (d) { return Math.round((V[0][d] + V[1][d] + V[2][d] + V[3][d]) * 2.5); }); K[m.join(",")] = 1; });
  H.halo = Object.keys(K).length === 6;
  return H;
}
function tzHajtLapok(H, ang) {   /* a lapok csúcsai a hajtás-szögeknél: előbb a saját zsanér, aztán a szülőké a gyökérig */
  return H.C.map(function (c, j) {
    var V = [[c[0], c[1], 0], [c[0] + 1, c[1], 0], [c[0] + 1, c[1] + 1, 0], [c[0], c[1] + 1, 0]], g = j;
    while (H.fa.sz[g] >= 0) { var z = H.zs[g], t = ang[g]; if (t) V = V.map(function (q) { return tzRot(q, z.p, z.a, t); }); g = H.fa.sz[g]; }
    return V;
  });
}
var TZ_HALO_SOR = null;
function tzHalokSorban() {
  if (!TZ_HALO_SOR) TZ_HALO_SOR = TZ_HALOK.map(function (s) { return { s: s, n: tzHajtTerv(tzHaloCellak(s)).n }; }).sort(function (a, b) { return a.n - b.n; }).map(function (q) { return q.s; });
  return TZ_HALO_SOR;
}
SZZ_GYART["halo-hajt"] = function (dz, n, i) {
  J.tzHajt = (J.tzHajt || 0) + 1;
  var nem = J.tzHajt > 1 && Math.random() < .42, str;
  if (nem) str = TZ_NEMHALOK[veletlen(0, TZ_NEMHALOK.length - 1)];
  else { var S = tzHalokSorban(), sav = Math.min(2, J.tzHajt - 1), k = S.length; str = S[veletlen(Math.floor(sav * k / 3), Math.ceil((sav + 1) * k / 3) - 1)]; }
  var C = tzSzimm(tzHaloCellak(str), veletlen(0, 3), Math.random() < .5), H = tzHajtTerv(C);
  var w = Math.max.apply(null, C.map(function (p) { return p[0]; })) + 1, h = Math.max.apply(null, C.map(function (p) { return p[1]; })) + 1, g = Math.min(66, 340 / w, 300 / h);
  return { ter: true, forma: "halo-hajt", H: H, o: { x: 214, y: 268, g: g, cx: w / 2, cy: h / 2, w: w, h: h }, cel: "halo-hajt", helyes: H.halo ? "igen" : "nem",
    szavak: [{ id: "igen", sz: "Igen, kocka lesz", jo: H.halo, nyit: false }, { id: "nem", sz: "Nem lesz kocka", jo: !H.halo, nyit: false }],
    kerdes: "Kocka lesz ebből a hat négyzetből, ha összehajtod? Nyisd ki a választ, aztán a Kész lakatot!",
    felolvas: "Nézd meg a hat négyzetet! Ha a vonalak mentén összehajtod, kocka lesz belőle? Gondold végig fejben! Nyisd ki a válasz lakatját, aztán koppints a Kész lakatra!",
    naplo: "háló-hajt " + (H.halo ? "háló" : "nem háló") + " " + str };
};
var TZ_H0 = 700, TZ_HL = 650;
function tzHajtIdo(x) { return TZ_H0 + (x.H.C.length - 1) * TZ_HL; }
function tzSzinKever(a, b, t) {
  var h = function (c, i) { return parseInt(c.substr(1 + 2 * i, 2), 16); };
  return "#" + [0, 1, 2].map(function (i) { var v = Math.round(h(a, i) + (h(b, i) - h(a, i)) * t); return (v < 16 ? "0" : "") + v.toString(16); }).join("");
}
function tzHajtBelso(x, el) {   /* egy képkocka: a kamera előbb megdől (felülnézetből ferdén), aztán lapról lapra hajt */
  var H = x.H, o = x.o, ease = function (u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
  var c = ease(el / TZ_H0), fi = c * 52 * Math.PI / 180, psz = -c * 24 * Math.PI / 180, ang = H.C.map(function () { return 0; });
  H.fa.sor.slice(1).forEach(function (j, k) { ang[j] = ease((el - TZ_H0 - k * TZ_HL) / TZ_HL) * Math.PI / 2; });
  var L = tzHajtLapok(H, ang), cf = Math.cos(fi), sf = Math.sin(fi), cp = Math.cos(psz), sp = Math.sin(psz);
  /* a kamera közben ráközelít a gyökér-lapra: a kész kocka nagyobb, és a kép közepén áll */
  var gy = H.C[H.fa.sor[0]], kx = o.cx + (gy[0] + .5 - o.cx) * c, ky = o.cy + (gy[1] + .5 - o.cy) * c, kz = .5 * c, gg = o.g * (1 + c * (Math.min(1.6, 104 / o.g) - 1));
  var P = function (q) { var X = q[0] - kx, Y = q[1] - ky, Z = q[2] - kz, x1 = X * cp - Y * sp, y1 = X * sp + Y * cp; return [o.x + gg * x1, o.y + gg * (y1 * cf - Z * sf), Z * cf + y1 * sf]; };
  var vege = el >= tzHajtIdo(x), fed = {};
  if (vege && !H.halo) {
    var K = {};
    L.forEach(function (V, j) { var m = [0, 1, 2].map(function (d) { return Math.round((V[0][d] + V[1][d] + V[2][d] + V[3][d]) * 2.5); }).join(","); (K[m] = K[m] || []).push(j); });
    Object.keys(K).forEach(function (m) { if (K[m].length > 1) K[m].forEach(function (j) { fed[j] = true; }); });
  }
  var feny = [-.35, -.5, .79], s = '';
  L.map(function (V, j) { var S = V.map(P); return { j: j, V: V, S: S, m: (S[0][2] + S[1][2] + S[2][2] + S[3][2]) / 4 }; })
    .sort(function (a, b) { return a.m - b.m; })
    .forEach(function (l) {
      var u = [l.V[1][0] - l.V[0][0], l.V[1][1] - l.V[0][1], l.V[1][2] - l.V[0][2]], v = [l.V[3][0] - l.V[0][0], l.V[3][1] - l.V[0][1], l.V[3][2] - l.V[0][2]];
      var nn = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], f = Math.abs(nn[0] * feny[0] + nn[1] * feny[1] + nn[2] * feny[2]);
      s += tzPoly(l.S, fed[l.j] ? TZ_K.rozsa : tzSzinKever(TZ_K.jobb, "#f1ebfb", f), TZ_K.vonal, 2.6);
    });
  if (x.mutat) s += tzFilmTabla(!vege ? "Hajtsuk össze, lapról lapra!" : H.halo ? "Kocka lett: mind a 6 lap|a helyére került." : "Két lap egymásra került:|ebből nem lesz kocka.", ' style="animation-delay:-9999ms"', 214);
  return s;
}
function tzHajtFut(x) {   /* a hajtogatás képkockái: csak a #tz-hajt csoport íródik újra (a jlRajz nem kell hozzá) */
  if (x.hajtFut) return;
  x.hajtFut = true;
  var lep = function () {
    var g = document.getElementById("tz-hajt");
    if (!g || typeof JL === "undefined" || !JL.f || JL.f.szz !== x || !x.hajtIdo) { x.hajtFut = false; return; }
    var el = Date.now() - x.hajtIdo;
    g.innerHTML = tzHajtBelso(x, el);
    if (el < tzHajtIdo(x)) requestAnimationFrame(lep); else x.hajtFut = false;
  };
  requestAnimationFrame(lep);
}
function tzHajtSvg(x) {
  var o = x.o, s = '<path d="' + phLap(14, 22, 420, 456, 12) + '" fill="#fffdf4" stroke="#c9ad85" stroke-width="2.5"/>', el = 0;
  if (x.hajtIdo) el = lkCsokkent() || window.__UC_GYORS ? 1e9 : Date.now() - x.hajtIdo;
  if (!x.hajtIdo) {   /* kérdés közben: a négyzetrács, rajta a hat négyzet (felülről) */
    var x0 = o.x - o.g * o.cx, y0 = o.y - o.g * o.cy, i0 = Math.floor((22 - x0) / o.g), i1 = Math.ceil((420 - x0) / o.g), j0 = Math.floor((24 - y0) / o.g), j1 = Math.ceil((454 - y0) / o.g);
    s += '<defs><clipPath id="tz-klipH"><rect x="20" y="26" width="396" height="426"/></clipPath></defs><g clip-path="url(#tz-klipH)">';
    for (var i = i0; i <= i1; i++) s += '<path d="M' + (x0 + i * o.g).toFixed(1) + ' 22V456" stroke="#dccfb4" stroke-width="1.3"/>';
    for (var j = j0; j <= j1; j++) s += '<path d="M14 ' + (y0 + j * o.g).toFixed(1) + 'H420" stroke="#dccfb4" stroke-width="1.3"/>';
    s += '</g>';
  }
  s += '<defs><clipPath id="tz-klipH2"><rect x="10" y="8" width="414" height="448" rx="10"/></clipPath></defs><g id="tz-hajt" clip-path="url(#tz-klipH2)">' + tzHajtBelso(x, el) + '</g>';
  if (x.mutat && !x.nyitva) s += '<rect class="tz-film" x="14" y="22" width="406" height="434" fill="#fff" fill-opacity=".001" style="cursor:pointer"/>';   /* koppintás: még egyszer */
  if (x.hajtIdo && el < tzHajtIdo(x)) tzHajtFut(x);
  return s;
}

/* ═════════════════ „RÁFEKVÉS” (12-04, Gabi: „legyen, ahogy a tankönyvben van, de egyértelmű legyen, hogy csak megmutattuk, hogy kell nézni”)
   A zár mindig a tankönyvi négyzetes alaprajz. A bemutató: a zár zöld lapja a számokkal és a ★-gal lerepül, és pontosan ráfekszik
   a lapra az építmény alatt (affin leképezés: a mezők középpontjaiból), ott marad egy kicsit, aztán visszaszáll.
   Mikor: az 1. lakat minden alaprajzánál az elején · hiba után, amikor az építmény összeáll · bármikor, ha a zár zöld lapjára koppint. */
var TZ_MUT = 4600;
function tzMegmutat(x) {
  if (x.nyitva || lkCsokkent() || window.__UC_GYORS) { if (typeof JL !== "undefined") jlRajz(); return; }
  x.mutIdo = Date.now();
  setTimeout(function () { if (typeof JL !== "undefined" && JL.f && JL.f.szz === x) jlRajz(); }, 30);
  setTimeout(function () { if (typeof JL !== "undefined" && JL.f && JL.f.szz === x && !x.nyitva) jlRajz(); }, TZ_MUT + 60);
}
function tzMegmutatSvg(x) {
  var el = x.mutIdo ? Date.now() - x.mutIdo : 1e9, o = x._o;
  if (el >= TZ_MUT || !o || x.nyitva) return '';
  var cw = 62, gap = 6, pp = cw + gap, x0 = 580 - (3 * cw + 2 * gap) / 2, y0 = 150, IX = tzIndexek(x), Iso = [];
  for (var R = 0; R < 3; R++) for (var C = 0; C < 3; C++) Iso[IX[R][C]] = tzIso(o, C + .5, R + .5, 0);
  var Sq = function (i) { return [x0 + (i % 3) * pp + cw / 2, y0 + Math.floor(i / 3) * pp + cw / 2]; };
  var S0 = Sq(0), a = (Iso[1][0] - Iso[0][0]) / pp, b = (Iso[1][1] - Iso[0][1]) / pp, c = (Iso[3][0] - Iso[0][0]) / pp, d = (Iso[3][1] - Iso[0][1]) / pp;
  var e = Iso[0][0] - a * S0[0] - c * S0[1], f = Iso[0][1] - b * S0[0] - d * S0[1];
  var M = 'matrix(' + [a, b, c, d, e, f].map(function (v) { return v.toFixed(4); }).join(",") + ')', L = x0 - gap / 2, T = y0 - gap / 2;
  var g = '<rect x="' + L + '" y="' + T + '" width="' + 3 * pp + '" height="' + 3 * pp + '" fill="' + TZ_K.lap + '" stroke="' + TZ_K.lapEl + '" stroke-width="4"/>';
  for (var i = 0; i < 9; i++) {
    var p = Sq(i);
    g += '<rect x="' + (p[0] - pp / 2) + '" y="' + (p[1] - pp / 2) + '" width="' + pp + '" height="' + pp + '" fill="none" stroke="' + TZ_K.lapEl + '" stroke-width="2.5"/>';
    g += '<text x="' + p[0] + '" y="' + (p[1] + 13) + '" text-anchor="middle" font-size="38" fill="#3b2f4a"' + SZZ_FR + '>' + x.tar[i].v + '</text>';
  }
  var sk = [[L, T], [L + 3 * pp, T], [L + 3 * pp, T + 3 * pp], [L, T + 3 * pp]][x.m];
  g += dzCsillag(sk[0], sk[1], 16, TZ_JEL, "#8a1f45");
  var kes = 'animation-delay:-' + el + 'ms';
  return '<g pointer-events="none" style="transform-box:view-box;transform-origin:0 0;--m:' + M + ';animation:tzRaful ' + TZ_MUT + 'ms ease-in-out both;' + kes + '">' + g + '</g>' +
    '<g pointer-events="none" transform="translate(226 0)" style="animation:tzBeKi ' + TZ_MUT + 'ms linear both;' + kes + '">' + tzFilmTabla("Az alaprajz: a lap felülről nézve.|A ★ sarok mindkettőn ugyanott van.", ' style="' + kes + '"', 214) + '</g>';
}

/* ═════════════════ MINTA-TÁRCSA (a pálya első alaprajzánál, 12-04): a zár egy oszlopot magától beteker ═════════════════
   Kigyullad egy elöl álló oszlop, a tárcsája odakattog a számához — hang nélkül is látszik, mit kell csinálni. */
function tzMinta(JL, x) {
  if (x.forma !== "alaprajz" || J.tzMinta) return;
  J.tzMinta = true;
  var IX = tzIndexek(x), V = tzNezet(x), vl = null;
  for (var r = 0; r < x.n; r++) for (var c = 0; c < x.n; c++) if (V[r][c] >= 2 && (!vl || r + c > vl[0] + vl[1])) vl = [r, c];
  if (!vl) return;
  var i = IX[vl[0]][vl[1]], cel = V[vl[0]][vl[1]], f = JL.f;
  x.fokusz = i;
  if (window.__UC_GYORS) { x.tar[i].v = cel; return; }
  x.minta = true;
  var lep = function () {
    if (!JL || JL.f !== f || x.nyitva) return;
    if (x.tar[i].v < cel) { x.tar[i].v++; szzKlikk(); jlRajz(); setTimeout(lep, 420); return; }
    x.minta = false; jlRajz();
    szzFelirat("Nézd: ez az oszlop " + cel + " kocka magas, ezért a tárcsája " + cel + ". Tekerd be a többit is!");
    mondd("Nézd! Ez az oszlop " + szo(cel) + " kocka magas, ezért a tárcsája " + szo(cel) + ". Tekerd be a többit is!");
  };
  setTimeout(lep, 1400 + (x.mutIdo ? TZ_MUT : 0));
}

/* ═════════════════ BEKÖTÉS a Számzár jelenetébe ═════════════════ */
(function () {
  var Z = JELENETEK.szamzar, rajz0 = Z.rajz, katt0 = Z.katt, gepi0 = Z.gepi, indit0 = Z.indit;
  Z.rajz = function (JL) { var x = szzX(JL); return x.ter ? tzRajz(JL, x) : rajz0(JL); };
  Z.katt = function (JL, t) { var x = szzX(JL); if (x.ter) tzKatt(JL, x, t); else katt0(JL, t); };
  Z.gepi = function (JL) { var x = szzX(JL); return x.ter ? tzGepi(JL, x) : gepi0(JL); };
  Z.indit = function (JL) { var x = szzX(JL); if (x.ter) { if (x.forma === "alaprajz" && tzKonnyu()) tzMegmutat(x); tzMinta(JL, x); return false; } return indit0(JL); };
})();
