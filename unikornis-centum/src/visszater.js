/* ============ 3c3) 🔁 VISSZATÉRÉS — a régi gondolat visszajön, amíg biztos nem lesz (LÁTHATATLAN; 1. kód-kör, 2026-12-18) ============
   Terv: terv/kastely-zaszloterem-tervlap.html 5. pont (✅ D1–D2 A). Közös modul: a Zászlóterem használja először, a többi terem és más
   pálya is használhatja. A tudas.js PÁLYÁNKÉNT mér, ez LÉPCSŐNKÉNT (egy pályán belül). A gyerek ebből semmit nem lát.
   Mentés: P().visszater[kulcs] = { lep: a mostani lépcső, sor: egymás utáni elsőre jó rendes falak, jatek: hány játék volt,
     regi: mikor jött utoljára régi feladat (játék-sorszám), elso: az első segítség nélküli rendes feladat napja,
     l: { lépcső: { napok: [tiszta napok], ing: ingadozik-e, ingNap: [újra tiszta napok], rossz: egymás utáni nem-elsőre, botlas, ut: utoljára látva } } }
   Állapotok: friss (nincs meg 3 különböző tiszta nap) → játékonként 1 régi · ingadozik (végig kellett vezetni, vagy kétszer egymás után
   nem volt elsőre jó) → 2 régi, amíg 2 különböző napon újra tiszta · stabil → legalább minden 2. játékban 1, a legrégebben látott.
   Egy botlás: a következő játékban visszajön. Régi lépcső ingadozásánál nem nyílik új (D2). Visszaesés nincs. */
var VT = { nap: 3, ingNap: 2, sor: 2, regiMax: 2 };   /* a pultról (mátrix, 🏰 Ismétlés): overrides[pálya].regi = 2 → minden játékban 2 régi */

function vtTar(kulcs, p) {
  p = p || P(); if (!p.visszater || typeof p.visszater !== "object") p.visszater = {};
  var t = p.visszater[kulcs]; if (!t || typeof t !== "object") t = p.visszater[kulcs] = {};
  if (!(t.lep >= 1)) t.lep = 1;
  ["sor", "jatek", "regi"].forEach(function (k) { if (typeof t[k] !== "number") t[k] = 0; });
  if (!t.l || typeof t.l !== "object") t.l = {};
  return t;
}
function vtLep(t, i) {
  var l = t.l[i]; if (!l || typeof l !== "object") l = t.l[i] = {};
  if (!Array.isArray(l.napok)) l.napok = [];
  if (!Array.isArray(l.ingNap)) l.ingNap = [];
  if (typeof l.rossz !== "number") l.rossz = 0;
  if (typeof l.ut !== "number") l.ut = 0;   /* 0 = ezt a lépcsőt még nem látta */
  return l;
}
function vtAllapot(t, i) { var l = vtLep(t, i); return l.ing ? "ingadozik" : l.napok.length >= VT.nap ? "stabil" : "friss"; }
/* egy játék terve: db hely; 0 = a mostani lépcső, különben a régi lépcső száma. A régi soha nem elöl van, és kettő nem egymás mellett. */
function vtTerv(t, db, surun, legf) {   /* surun: a pult kérése — ennyi régi jöjjön, ha van miből · legf: legfeljebb ennyi (ha nem VT.regiMax) */
  var terv = [], regi = [], i;
  var csak = function (fn) { var r = []; for (var k = 1; k < t.lep; k++) if (fn(k)) r.push(k); return r.sort(function (a, b) { return vtLep(t, a).ut - vtLep(t, b).ut; }); };
  for (i = 0; i < db; i++) terv.push(0);
  var ing = csak(function (k) { return vtAllapot(t, k) === "ingadozik"; });
  if (ing.length) regi = [ing[0], ing[1] || ing[0]];
  else {
    var bot = csak(function (k) { return vtLep(t, k).botlas; }), fr = csak(function (k) { return vtAllapot(t, k) === "friss"; }), st = csak(function (k) { return vtAllapot(t, k) === "stabil"; });
    if (bot.length) regi.push(bot[0]); else if (fr.length) regi.push(fr[0]);
    if (st.length && t.jatek > t.regi && regi.indexOf(st[0]) < 0) regi.push(st[0]);   /* a legutóbbi játékban nem volt régi: most jön */
  }
  if (surun >= 2 && regi.length === 1) regi.push(csak(function (k) { return k !== regi[0]; })[0] || regi[0]);
  regi = regi.slice(0, Math.min(legf || VT.regiMax, db - 3));   /* legalább 3 a mostani lépcsőről */
  var hely = regi.length === 2 ? [[1, 3], [2, 4], [1, 4]][veletlen(0, 2)] : [veletlen(1, db - 1)];
  regi.forEach(function (l, k) { terv[hely[k]] = l; });
  return terv;
}
/* egy kész feladat: e = { lep, elsore, vezetett, kicsi, semleges, sor: hány egymás utáni jó nyisson újat (ha nem VT.sor), varj: az új lépcső csak vtLepjen-re nyílik }; nap: próbához megadható. Vissza: igaz, ha új lépcső nyílt */
function vtKonyvel(t, e, max, nap) {
  nap = nap == null ? tenyNap() : nap;
  var l = vtLep(t, e.lep), regi = e.lep < t.lep, jo = e.elsore && !e.vezetett;
  l.ut = Math.max(1, t.jatek); if (regi) t.regi = t.jatek;
  if (e.semleges) { if (!regi) t.sor = 0; return false; }   /* segítséget kért, de nem tévedett: nem botlás, de nem is léptet */
  if (jo) {
    l.rossz = 0; l.botlas = false;
    if (!e.kicsi) {
      if (!t.elso) t.elso = nap;
      if (l.napok.indexOf(nap) < 0 && l.napok.length < 30) l.napok.push(nap);
      if (l.ing) { if (l.ingNap.indexOf(nap) < 0) l.ingNap.push(nap); if (l.ingNap.length >= VT.ingNap) { l.ing = false; l.ingNap = []; } }
    }
  } else {
    l.rossz++; l.botlas = true;
    if (e.vezetett || l.rossz >= 2) { l.ing = true; l.ingNap = []; }
  }
  if (regi || e.lep !== t.lep) return false;
  if (!jo) { t.sor = 0; return false; }
  if (e.kicsi) return false;                     /* a kicsi feladat bevezet, nem léptet */
  t.sor++;
  if (t.sor < (e.sor || VT.sor) || t.lep >= max) return false;
  if (e.varj) { t.var = true; return false; }   /* 🎯 a darts: három egymás utáni jó után mindig feljebb; egy régi botlás nem tartja vissza (2027-01-01) */
  for (var i = 1; i < t.lep; i++) if (vtAllapot(t, i) === "ingadozik") return false;
  t.lep++; t.sor = 0; return true;
}
/* 🎯 a varj-os pálya új darabnál kéri a megérdemelt új lépcsőt (egy darab közepén nem változik a feladat); egyszerre egyet */
function vtLepjen(t) { if (!t.var) return false; delete t.var; t.lep++; t.sor = 0; return true; }
