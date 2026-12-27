/* ============ 3i5) 🎂 ÉLETKOR — a Képcsarnok feladatai (csak számol, képet nem rajzol; 1–2. kód-kör, 2026-12-27) ============
   Tervlap: terv/kastely-kepcsarnok-tervlap.html 4–7. pont (✅ mind A); a ④–⑤ segítsége: terv/kastely-kepcsarnok-segitseg-tervlap.html (✅ mind A). Zárt névtér, kifelé: ELETKOR.
   Egy minta: [fajta, [kik], [hány évesek MOST], adat]. A királyi családban a korkülönbség mindig ugyanaz (KOR); a vendégek hoznak másikat.
     ① mulva / eve: n év múlva, n éve · lesz / volt: a jövőbeli vagy a régi korából a mostani (a képen is onnan indul)
     ② amikor: [kié ismert, mennyi] · szul: amikor a kisebb született · utol: „n év múlva utolérlek!”
     ③ egyutt, egyuttmost · ④ parok, oszt · ⑤ szulo, dupla, tobbszor, kora: a szövegük és a végigvezetésük az eletkor-egyutt.js-ben (2. kód-kör)
   Egy feladat: { lep, kicsi, fajta, m, ki, most, t0: melyik évben áll a kép, cel: melyik évet kérdezi, kie: kinek a kora, e, sorok }. Idő: 0 = most, 3 = 3 év múlva, −3 = 3 éve.
   Párban állnak: [feladat, testvére]; a testvér a végigvezetés után jön, más számokkal, kép nélkül. */
var ELETKOR = (function () {
var KOR = { roza: 0, vince: 2, hanna: 6, kiralyno: 30, kiraly: 36 };
var NEV = { roza: "Róza", vince: "Vince", hanna: "Hanna", kiralyno: "a királynő", kiraly: "a király", aron: "Áron", luca: "Luca", szomszed: "a szomszéd király", anyu: "az anyukája" };
var HAROM = ["roza", "vince", "hanna"];
var LEPCSO = [null,
  { kicsi: [[["mulva", ["roza"], [5], 3], ["mulva", ["roza"], [4], 5]]],
    rendes: [
      [["mulva", ["vince"], [8], 6], ["mulva", ["luca"], [7], 5]],
      [["eve", ["hanna"], [12], 5], ["eve", ["aron"], [11], 4]],
      [["lesz", ["vince"], [9], 4], ["lesz", ["roza"], [7], 5]],
      [["volt", ["luca"], [11], 3], ["volt", ["hanna"], [13], 5]]] },
  { kicsi: [[["amikor", ["roza", "vince"], [3, 5], [0, 7]], ["amikor", ["roza", "vince"], [4, 6], [0, 9]]]],
    rendes: [
      [["amikor", ["roza", "hanna"], [4, 10], [1, 15]], ["amikor", ["luca", "aron"], [6, 9], [1, 14]]],
      [["szul", ["roza", "kiralyno"], [10, 40]], ["szul", ["aron", "szomszed"], [9, 37]]],
      [["utol", ["vince", "hanna"], [8, 12], 4], ["utol", ["luca", "aron"], [7, 10], 3]],
      [["amikor", ["vince", "hanna"], [9, 13], [0, 3]], ["amikor", ["luca", "vince"], [8, 11], [0, 5]]],
      [["szul", ["roza", "hanna"], [5, 11]], ["szul", ["luca", "aron"], [6, 9]]]] },
  /* ③ együtt hány évesek */
  { kicsi: [[["egyutt", ["roza", "vince"], [3, 5], 1], ["egyutt", ["luca", "aron"], [3, 6], 1]]],
    rendes: [
      [["egyutt", HAROM, [4, 6, 10], 3], ["egyutt", HAROM, [5, 7, 11], 4]],
      [["egyutt", HAROM, [6, 8, 12], -2], ["egyutt", HAROM, [8, 10, 14], -3]],
      [["egyutt", ["vince", "hanna"], [7, 11], 5], ["egyutt", ["luca", "aron"], [8, 11], 4]],
      [["egyuttmost", HAROM, [5, 7, 11], 2], ["egyuttmost", HAROM, [7, 9, 13], 3]],
      [["egyutt", ["kiralyno", "kiraly"], [32, 38], 5], ["egyutt", ["kiralyno", "kiraly"], [35, 41], 6]],
      [["egyuttmost", ["luca", "aron"], [8, 11], -3], ["egyuttmost", ["vince", "hanna"], [9, 13], -4]]] },
  /* ④ együtt ennyi, ennyivel idősebb: kis számok, itt a próbálgatás teljes értékű megoldás. A nagy számok és a három testvér a ⑥ lépcsőre jönnek (3. kód-kör) */
  { kicsi: [[["parok", ["roza", "vince"], [4, 6], 0], ["parok", ["luca", "aron"], [4, 7], 0]]],
    rendes: [
      [["oszt", ["luca", "aron"], [8, 11], 0], ["oszt", ["vince", "hanna"], [10, 14], 0]],
      [["oszt", ["roza", "hanna"], [5, 11], 1], ["oszt", ["luca", "aron"], [9, 12], 1]],
      [["oszt", ["roza", "hanna"], [3, 9], 0], ["oszt", ["luca", "hanna"], [4, 11], 0]],
      [["oszt", ["aron", "hanna"], [5, 9], 1], ["oszt", ["roza", "vince"], [9, 11], 1]],
      [["oszt", ["roza", "vince"], [7, 9], 0], ["oszt", ["vince", "hanna"], [7, 11], 0]]] },
  /* ⑤ kétszer annyi idős. Az első az élő példa (elso: mindig Lucával kezd). A háromszor, négyszer annyi a ⑦ lépcsőre jön (3. kód-kör) */
  { elso: true, kicsi: [[["szulo", ["luca", "anyu"], [0, 29]], ["szulo", ["roza", "kiralyno"], [0, 30]]]],
    rendes: [
      [["tobbszor", ["roza", "hanna"], [3, 9], 2], ["tobbszor", ["vince", "hanna"], [2, 6], 2]],
      [["tobbszor", ["vince", "hanna"], [9, 13], 2], ["tobbszor", ["luca", "aron"], [7, 10], 2]],
      [["kora", ["roza", "hanna"], [2, 8], 2], ["kora", ["vince", "hanna"], [1, 5], 2]],
      [["dupla", ["roza"], [4], 2], ["dupla", ["vince"], [6], 2]],
      [["tobbszor", ["roza", "kiralyno"], [10, 40], 2], ["tobbszor", ["aron", "szomszed"], [9, 37], 2]]] }
];
var OSSZ = 9;                      /* ennyi lépcső lesz a teremben (a közepes és a nagy jelvényhez mind kell) */
function lepMax() { return LEPCSO.length - 1; }
function nagy(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function nev(k, elol) { return elol ? nagy(NEV[k]) : NEV[k]; }
function feladat(lep, kicsi, m) {
  var f = { lep: lep, kicsi: !!kicsi, fajta: m[0], m: m, ki: m[1], most: m[2], t0: 0, cel: 0, kie: 0 }, a = m[3], A = m[1][0], B = m[1][1], k0 = m[2][0], k1 = m[2][1];
  if (lep > 2) {   /* ③–⑤: eletkor-egyutt.js */
    f.kul = f.ki.length > 1 ? k1 - k0 : 0; f.szalag = Math.max.apply(null, f.most) > 20;
    ELETKOR_EGYUTT.feladat(f, a); return f;
  }
  if (f.fajta === "mulva") { f.cel = a; f.sorok = [nev(A, 1) + " " + k0 + " éves.", "Hány éves lesz " + a + " év múlva?"]; }
  else if (f.fajta === "eve") { f.cel = -a; f.sorok = [nev(A, 1) + " " + k0 + " éves.", "Hány éves volt " + a + " évvel ezelőtt?"]; }
  else if (f.fajta === "lesz") { f.t0 = a; f.sorok = [nev(A, 1) + " " + a + " év múlva " + (k0 + a) + " éves lesz.", "Hány éves most?"]; }
  else if (f.fajta === "volt") { f.t0 = -a; f.sorok = [nev(A, 1) + " " + a + " évvel ezelőtt " + (k0 - a) + " éves volt.", "Hány éves most?"]; }
  else {
    var ket = nev(A, 1) + " " + k0 + ", " + nev(B) + " " + k1 + " éves.";
    if (f.fajta === "amikor") {
      f.cel = a[1] - m[2][a[0]]; f.kie = 1 - a[0]; var v = f.cel > 0 ? "lesz" : "volt";
      f.sorok = [ket, "Hány éves " + v + " " + nev(m[1][f.kie]) + ", amikor " + nev(m[1][a[0]]) + " " + a[1] + " éves " + v + "?"];
    } else if (f.fajta === "szul") { f.cel = -k0; f.kie = 1; f.sorok = [ket, "Hány éves volt " + nev(B) + ", amikor " + nev(A) + " született?"]; }
    else { f.cel = a; f.kie = 1; f.sorok = [ket, "„" + nagy(szamnev(a)) + " év múlva utolérlek!” – mondja " + nev(A) + ".", "Hány éves lesz akkor " + nev(B) + "?"]; }
  }
  f.e = m[2][f.kie] + f.cel;
  f.kul = f.ki.length > 1 ? Math.abs(k1 - k0) : 0;
  f.szalag = Math.max.apply(null, f.most) > 20;   /* sok gyertya helyett szalag */
  return f;
}
function szamnev(n) { return ["nulla", "egy", "két", "három", "négy", "öt", "hat", "hét", "nyolc", "kilenc", "tíz"][n] || String(n); }
function kora(f, i, t) { return f.most[i] + t; }

/* ═════ mi lehet a hiba oka: egy kérdés a saját hibájához ═════ */
function oka(f, v) {
  var n = Math.abs(f.cel - f.t0), tudott = kora(f, f.kie, f.t0);
  if (f.lep === 1) return v === tudott - (f.cel - f.t0) ? "irany" : v === n ? "evek" : v === tudott ? "marad" : "mas";
  var masik = 1 - f.kie;
  if (v === tudott) return "egyik";                 /* csak az egyik öregszik */
  if (v === kora(f, masik, f.cel) && f.fajta !== "szul") return "masik";
  if (v === n && f.fajta !== "szul") return "evek";
  if (f.fajta === "utol") return "utol";
  return "mas";
}
function sug(f, v) {
  if (f.lep > 2) return ELETKOR_EGYUTT.sug(f, v);
  var o = oka(f, v), K = nev(f.ki[f.kie]), KN = nev(f.ki[f.kie], 1), elore = f.cel > f.t0, n = Math.abs(f.cel - f.t0), akkor = f.cel === 0 ? "van most" : elore ? "lesz akkor" : "volt akkor";
  if (o === "irany") return f.cel === 0 ? (elore ? "Azóta idősebb lett, vagy fiatalabb?" : "Most idősebb, vagy fiatalabb, mint akkor lesz?") : elore ? "Akkor idősebb lesz, vagy fiatalabb?" : "Akkor idősebb volt, vagy fiatalabb?";
  if (o === "evek") return "Ennyi év telik el. De hány éves " + (f.cel === 0 ? "most" : elore ? "lesz akkor" : "volt akkor") + " " + K + "?";
  if (o === "marad") return "Közben " + n + " év telik el. Hány gyertya " + akkor + " a tortán?";
  if (o === "masik") return "Ennyi éves " + nev(f.ki[1 - f.kie]) + " " + (elore ? "lesz" : "volt") + ". És " + K + "?";
  /* a fő gondolat a saját válaszán: ennyi lenne köztük a különbség, és most? */
  var kulonb = (v - kora(f, 1 - f.kie, f.cel)) * (f.kie ? 1 : -1), szo = f.kie ? "idősebb" : "fiatalabb";
  if (f.lep > 1 && v > 0 && kulonb > 0) return "Így " + K + " " + kulonb + " évvel " + (elore ? "lenne " : "lett volna ") + szo + ". Most is ennyivel " + szo + "?";
  if (o === "egyik") return "Közben " + K + " is " + (elore ? "öregszik. Hány évet?" : "fiatalabb volt. Hány évvel?");
  if (o === "utol") return "Amíg " + nev(f.ki[0]) + " " + n + " évet öregszik, mennyit öregszik " + K + "?";
  return f.lep === 1 ? "Lapozz a tortán! Egy koppintás egy év." : KN + " mennyivel " + (f.kie ? "idősebb" : "fiatalabb") + ", mint " + nev(f.ki[1 - f.kie]) + "?";
}

/* ═════ végigvezetés: egy kép és néhány rövid kérdés; a számot mindig a gyerek írja be. l: lapozni kell · e: ezt a számot várja · vege: a gondolat egy mondatban ═════ */
function lepesek(f) {
  if (f.lep > 2) return ELETKOR_EGYUTT.lepesek(f);
  var elore = f.cel > f.t0, n = Math.abs(f.cel - f.t0), K = nev(f.ki[f.kie]), I = f.ki.length > 1 ? 1 - f.kie : 0, ismert = nev(f.ki[I]), L = [];
  if (f.lep === 1) {
    L.push({ l: 1, sz: f.cel === 0 ? "Lapozz " + n + " évet " + (elore ? "előre" : "vissza") + ", a mostani évhez!" : "Lapozz " + n + " évet " + (elore ? "előre!" : "vissza!") });
    L.push({ e: f.e, sz: "Hány gyertya van " + (f.cel === 0 ? "most" : "ekkor") + " a tortán?" });
    L.push({ vege: 1, sz: elore ? "Ha telik az idő, minden évben egy gyertyával több lesz." : "Ha visszamegyünk az időben, minden évben egy gyertyával kevesebb." });
    return L;
  }
  /* a fő gondolat: MINDIG ugyanannyival idősebb (fiatalabb). Ezt a gyerek veszi észre: megszámolja most, lapoz, megszámolja ott is, és csak utána jön a kérdezett kor. */
  var szo = f.kie ? "idősebb" : "fiatalabb", KN = nev(f.ki[f.kie], 1), mit = f.szalag ? "a piros részt!" : "a piros gyertyákat!", ik = kora(f, I, f.cel);
  L.push({ e: f.kul, kul: 1, sz: KN + " mennyivel " + szo + ", mint " + ismert + "? Nézd " + mit });
  L.push({ l: 1, sz: (f.fajta === "szul" ? "Lapozz vissza " + ismert + " születéséig!" : f.fajta === "utol" ? "Lapozz " + n + " évet előre!" : "Lapozz " + (elore ? "előre" : "vissza") + ", hogy " + ismert + " " + ik + " éves legyen!") + " Figyeld " + mit });
  L.push({ e: f.kul, kul: 1, sz: "És ekkor mennyivel " + szo + " " + K + "?" });
  L.push({ e: f.e, sz: "Ugyanannyival! " + nev(f.ki[I], 1) + " ekkor " + (ik ? ik + " éves" : "született") + ". Hány éves " + K + "?" });
  L.push({ vege: 1, sz: eletbol(f) });
  return L;
}
/* a fő gondolat a gyerek saját életéből (a producer kérése, 2026-12-27): testvér, egyidős osztálytárs, versenyzők, „amikor te születtél” */
function eletbol(f) {
  var tv = f.ki.every(function (k) { return k === "roza" || k === "vince" || k === "hanna"; });
  if (f.fajta === "szul") return tv ? "Ha " + f.kul + " éves voltál, amikor a testvéred született, mindig " + f.kul + " évvel leszel nagyobb nála." : "Aki " + f.kul + " éves volt, amikor te születtél, az mindig " + f.kul + " évvel idősebb nálad.";
  if (f.fajta === "utol") return "Az egyidős versenyzők együtt lépnek korosztályt. Mindenki egyszerre öregszik, ezért senkit sem lehet utolérni.";
  return tv ? "Ha van testvéred, ő is mindig ugyanannyival nagyobb vagy kisebb nálad: együtt öregedtek." : "Ha az osztálytársad egyidős veled, mindig az is marad: együtt öregedtek.";
}
/* minden minta egyszer, a testvérek is (a gépi próba matek-őrének) */
function mind() {
  var ki = []; LEPCSO.forEach(function (L, lep) { if (L) ["kicsi", "rendes"].forEach(function (k) { L[k].forEach(function (p) { p.forEach(function (m) { ki.push(feladat(lep, k === "kicsi", m)); }); }); }); });
  return ki;
}
/* egy minta testvére: a pár másik tagja */
function testver(lep, m) { var r = null, kulcs = JSON.stringify(m); ["kicsi", "rendes"].forEach(function (k) { LEPCSO[lep][k].forEach(function (p) { if (JSON.stringify(p[0]) === kulcs) r = p[1]; else if (JSON.stringify(p[1]) === kulcs) r = p[0]; }); }); return r; }
return { KOR: KOR, LEPCSO: LEPCSO, OSSZ: OSSZ, lepMax: lepMax, nev: nev, feladat: feladat, kora: kora, sug: sug, oka: oka, lepesek: lepesek, mind: mind, testver: testver };
})();
