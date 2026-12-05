/* ============ 1d) 📝 DOLGOZATOK — a Dolgozat-gyakorló receptjei (1. kódkör, 2026-12-03) ============
   Terv: terv/dolgozat-gyakorlo-tervlap.html (✅ mind A) · útmutató új dolgozathoz: terv/dolgozat-recept.md · a kép és a feladatok: src/szamzar.js
   EGY DOLGOZAT = EGY DOLGOZAT({…}) sor. A mezők:
     id (egyedi, „dolg-<kinek>-<téma>”), nev (a cégéren és az ösvényen), ikon, regio: "piac" (a pult így sorolja be),
     kinek (a gyerek neve — csak kiírjuk, mindenki játszhatja), tema (rövid leírás: a pult és a felolvasás), nyitva (kezdőnap, ÉÉÉÉ-HH-NN),
     napok (ennyi napig nyitva, alap 10; utána látszik, de zárva — a pult 📝 oszlopa újranyithatja), szamkor (100 → 2 tárcsa, 1000 → 3 …),
     formak (a szamzar.js SZZ_GYART kulcsai, sorrendben: alak · talany · sorba · valogat · szomszed · kerekit · muvelet),
     muv (csak a muvelet formánál: osszead · kivon · vegyes), rejtett: true (csak a pultról nyitható: Látszik = igen),
     🛶 kinézet-kör (12-05): kod (a gazda belépőkódja, pl. "FANNI-17": csak ő kapja a saját tutajos sárkányát, a 9 zászlót és a díjat),
     szin (a dolgozat színe, EGYSZER választva, végleges: rozsa · barack · citrom · menta · eg · levendula · korall · turkiz — két egymás
     utáni dolgozat ne kapjon hasonlót). A tutaj tábláján a `tema` áll nagyban, alatta a `kinek`.
   A DOLGOZAT() állítja össze a pályát (RECEPT) — 2. kör (12-04): a pálya a BÓDÉ BELSEJÉBEN (belso: "bode", szamzar.js BELSO.bode), ösvény nélkül:
   Rajt + 4 LAKAT × 4 zár (a formák sorban, témánként 4 csoportba osztva: 6 formánál 1·1·2·2) + a LÁDA (cél, 4 zár, minden forma vegyesen)
   = 20 feladat (ösvényhossz-szabály) → a jutalom a szokott: ✨ feladatonként, lakatonként, pálya végén; 💧 a pálya végén. */

var DZ_FORMA = {
  alak:     { nev: "Állítsd be a zárat!", darab: 4 },
  talany:   { nev: "Talány", darab: 3 },
  sorba:    { nev: "Lakatok a láncon", darab: 2 },
  valogat:  { nev: "Melyik lakat nyílik?", darab: 2 },
  szomszed: { nev: "Szomszédok", darab: 3 },
  kerekit:  { nev: "Kerekítés", darab: 3 },
  muvelet:  { nev: "Tekerd oda!", darab: 5 },
  /* Fanni 7 új formája (12-04, terv/dolgozat-fanni-7-forma-tervlap.html) */
  szamegyenes: { nev: "Számegyenes" },
  relacio:     { nev: "Melyik nagyobb?" },
  visszakerek: { nev: "Kerekítés visszafelé" },
  kartya:      { nev: "Számkártyák" },
  helyiertek:  { nev: "Hol áll?" },
  valtas:      { nev: "Váltás" },
  /* 📐 térgeometria (src/terzar.js, Lili Alakzatok, 12-04) */
  alaprajz:  { nev: "Alaprajz" },
  kockaszam: { nev: "Hány kocka?" },
  hiany:     { nev: "Mennyi hiányzik?" },
  nezet:     { nev: "Szemből" },
  lec:       { nev: "Lap, él, csúcs" },
  elpar:     { nev: "Élpárok" },
  szog:      { nev: "Szögek" },
  "halo-el": { nev: "Háló" },
  szakasz:     { nev: "Szakaszpárok" },   /* 2. kódkör (12-04) */
  sokszog:     { nev: "Igaz vagy hamis?" },
  racsrajz:    { nev: "Rajzolj!" },
  "halo-hajt": { nev: "Kocka lesz?" }
};
var DOLGOZATOK = [];
/* a formák 4 egymás utáni csoportba (a későbbiek kapják a többletet); 4-nél kevesebb formánál körbe ismétlődnek */
function dzCsoportok(F) {
  var n = F.length, G = [], i = 0;
  if (n < 4) { for (var k = 0; k < 4; k++) G.push([F[k % n]]); return G; }
  for (var c = 0; c < 4; c++) { var db = Math.floor(n / 4) + (c >= 4 - n % 4 ? 1 : 0); G.push(F.slice(i, i + db)); i += db; }
  return G;
}
function DOLGOZAT(r) {
  var all = [{ nev: "Rajt" }];
  /* a recept maga is megadhatja a 4 lakat formáit (lakatok) és a ládáét (lada); sorban: a formák a lista rendjében, nem véletlenül */
  /* zsak: minden lakat a saját készletéből húz (véletlen keverék, ismétlés csak ha a készlet kisebb a 4-nél); lakatNev: a lakatok neve, ha a formák listája túl hosszú */
  (r.lakatok || dzCsoportok(r.formak)).forEach(function (g, j) {
    all.push({ nev: (r.lakatNev && r.lakatNev[j]) || g.map(function (f) { return DZ_FORMA[f].nev; }).join(" · "), forma: "vegyes", formaLista: g, darab: 4, sorban: !!r.sorban, zsak: !!r.zsak });
  });
  all.push({ nev: "A láda", forma: "vegyes", darab: 4, cel: true, halvany: true, formaLista: r.lada, sorban: !!r.sorban, zsak: !!r.zsak });
  var pa = RECEPT({ id: r.id, nev: r.nev, ikon: r.ikon || "🔐", regio: "piac", hely: "dolgozat", palcim: r.tema + (r.kinek ? " · " + r.kinek + " dolgozatára" : ""),
    alap: { tipus: "szamzar" }, darabFix: true, szint: 4, dolgozat: r, belso: "bode", allomasok: all });
  DOLGOZATOK.push(pa);
  return pa;
}
/* KÉT FÉL (felek, 12-04): melyik fél jön most — P().dzFel[id] (a láda kinyitásakor lép: szamzar.js dzBodeVege). A pálya első feladatánál
   eldől (J.dzFel), a lakatok neve is átíródik; a GEN.szamzar innen veszi a lakat formaListáját. */
function dzFelIdx(dz) { var p = typeof P === "function" && P(); return ((p && p.dzFel && p.dzFel[dz.id]) || 0) % dz.felek.length; }
function dzFelLista(dz, cfg) {
  if (!dz || !dz.felek || !J || !J.palya) return null;
  if (J.dzFel == null) {
    J.dzFel = dzFelIdx(dz);
    var F0 = dz.felek[J.dzFel];
    J.palya.allomasok.forEach(function (a, k) { if (k >= 1 && k <= 4) a.nev = F0.lakatNev[k - 1]; });
  }
  var F = dz.felek[J.dzFel];
  return cfg.cel ? F.lada : F.lakatok[Math.max(0, Math.min(3, (J.allomasIdx || 1) - 1))];
}
/* nyitva van-e: a pult 📝 mezője nyer (igen / nem), különben a kezdőnaptól számolt napok */
function dolgozatNyitva(pa) {
  var f = palyaFelulir(pa.id).nyitva;
  if (f === "igen") return true;
  if (f === "nem") return false;
  var d = pa.dolgozat, p = String(d.nyitva).split("-");
  return Date.now() < new Date(+p[0], +p[1] - 1, +p[2] + (d.napok || 10)).getTime();
}
var DZ_ZARVA_MONDAT = "Ez a tutaj most zárva. Ez a gyakorló véget ért.";

/* ══════════ A DOLGOZATOK ══════════ */

/* Fanni dolgozata (3. o., felmérő A2/B2 — Matekos\Spéci pályák anyagai\rendkívüligyakorló.pdf, a 🏠/♡ feladatok) */
/* 12-04: + a könyv-összevetés 7 új formája (terv/dolgozat-fanni-7-forma-tervlap.html, ✅ mind A): 4 lakat = a röpdolgozat 4 témája,
   zsákból húzva; az ismétlés = súly (ami alap és csapdás, az jön többször); a láda = a négy csapda (0 a kártyán, kerekítés-határ, jel, váltás).
   (a szomszed minden 3. feladata kerek szám — szamzar.js) */
DOLGOZAT({ id: "dolg-fanni-1000", nev: "Fanni dolgozatára", ikon: "🔐", regio: "piac", kinek: "Fanni", kod: "FANNI-17", szin: "rozsa", tema: "Számok 1000-ig",
  nyitva: "2026-12-03", napok: 10, szamkor: 1000, zsak: true,
  formak: ["alak", "valtas", "talany", "kartya", "helyiertek", "relacio", "sorba", "szamegyenes", "valogat", "szomszed", "kerekit", "visszakerek"],
  lakatNev: ["Helyi érték", "Melyik nagyobb?", "Szomszédok", "Kerekítés"],
  lakatok: [["alak", "valtas", "talany", "kartya", "helyiertek"], ["relacio", "relacio", "sorba", "szamegyenes", "valogat"],
    ["szomszed", "szomszed", "szamegyenes", "kartya"], ["kerekit", "kerekit", "visszakerek", "visszakerek"]],
  lada: ["kartya", "visszakerek", "relacio", "valtas"] });

/* 🧪 próba-recept (tervlap 11/4.): bizonyítja, hogy egy másik dolgozat kódváltozás nélkül megy. Csak a pultról nyitható (Látszik = igen). */
DOLGOZAT({ id: "dolg-proba-100", nev: "Próba: 100-ig", ikon: "🔐", regio: "piac", kinek: "", szin: "citrom", tema: "Összeadás, kivonás 100-ig",
  nyitva: "2026-12-03", napok: 3650, szamkor: 100, muv: "vegyes", rejtett: true,
  formak: ["muvelet", "alak", "szomszed"],
  /* 12-04: a próba-recept minden új formát egyszer megkap (tervlap 6. pont) — 100-as körben, két tárcsán */
  lakatok: [["muvelet", "alak"], ["szomszed", "szamegyenes"], ["relacio", "kartya"], ["visszakerek", "valtas", "helyiertek"]], sorban: true });

/* Lili dolgozata (5. o., Alakzatok, témazáró 12-15 — OH-MAT05TB 48–82. o., Tudáspróba 82. o.; tervlap: terv/dolgozat-lili-alakzatok-tervlap.html)
   Az első térgeometriás recept (src/terzar.js). 2. kódkör (12-04, terv/dolgozat-lili-alakzatok-2kor.md): + szakasz, sokszog, racsrajz, halo-hajt.
   12-04, Gabi: „legyen a 20/20, és a játék adja” → KÉT FÉL (felek): egy leülés = egy fél (20 feladat), a bódé magától a soron következőt adja
   (a láda kinyitásakor lép tovább; ha félbehagyja, legközelebb ugyanaz jön). A listákban az ISMÉTLÉS = SÚLY, matematikai alapon
   (memória: feladat-sulyozas-matematikai-alapon — alap, ráépül, hibaforrás, felvételi, verseny-csapda/szerszám):
   A) Építmények és hálók: alaprajz 4 · kockaszám 4 · kocka lesz? 4 · háló-él 3 · szemből 3 · hiány 2
   B) Vonalak és szögek:   lap–él–csúcs 4 · rácsrajz 4 · élpár 3 · szakasz 3 · szög 3 · igaz–hamis 3
   forgat: lakatonként hányszor fordítható az építmény (9 = szabadon, 0 = álló kép, mint a felvételin); a láda mindig álló. */
var DZ_LILI_FELEK = [
  { nev: "Építmények és hálók", lakatNev: ["Alaprajz", "Építmények", "Hálók", "Vegyesen"],
    lakatok: [["alaprajz", "alaprajz", "alaprajz", "kockaszam"], ["kockaszam", "kockaszam", "hiany", "nezet"], ["halo-hajt", "halo-hajt", "halo-el", "halo-el"],
      ["halo-hajt", "nezet", "hiany", "halo-el"]],
    lada: ["alaprajz", "kockaszam", "halo-hajt", "nezet"] },
  { nev: "Vonalak és szögek", lakatNev: ["Testek", "Vonalak", "Szögek", "Síkidomok"],
    lakatok: [["lec", "lec", "elpar", "elpar"], ["szakasz", "szakasz", "racsrajz", "elpar"], ["szog", "szog", "sokszog", "racsrajz"],
      ["sokszog", "racsrajz", "lec", "szakasz"]],
    lada: ["lec", "racsrajz", "szog", "sokszog"] }
];
DOLGOZAT({ id: "dolg-lili-alakzatok", nev: "Lili dolgozatára", ikon: "🔐", regio: "piac", kinek: "Lili", kod: "LILI-15", szin: "menta", tema: "Alakzatok",
  nyitva: "2026-12-04", napok: 12, szamkor: 100, zsak: true, forgat: [9, 2, 1, 0],
  formak: ["alaprajz", "kockaszam", "hiany", "nezet", "lec", "elpar", "halo-el", "halo-hajt", "szakasz", "szog", "sokszog", "racsrajz"],
  felek: DZ_LILI_FELEK, lakatNev: DZ_LILI_FELEK[0].lakatNev, lakatok: DZ_LILI_FELEK[0].lakatok, lada: DZ_LILI_FELEK[0].lada });

/* Lili 2. dolgozata (12-05, Gabi): „Alakzatok sjö” — a producer képernyőképein látott feladattípusok, MINDEN változatukkal
   (bizonytalan esetben inkább benne): élpár (metsző · párhuzamos · kitérő), lap–csúcs–él (sorban), szakaszpár (párhuzamos · merőleges ·
   metsző · nincs közös pont), igaz–hamis a sokszögekről, rácsrajz (csak párhuzamos · merőleges — a téglalap a producer kérésére kimarad), kocka lesz? (háló / nem háló),
   (a háló élhosszai 12-05-én a producer kérésére kikerültek). A szögek és az építmények NEM kerültek bele (nem voltak a képeken).
   A változatok a pályán körbejárnak (terzar.js: J.tzElpar, J.tzSzak, J.tzRacs, J.tzLec), így egy leülésben mind sorra kerül.
   20 feladat: lec 3 · élpár 4 · szakasz 4 · rácsrajz 3 · sokszög 3 · kocka lesz? 3. Külön díja (9 kör): a Kristálykocka-medál. */
DOLGOZAT({ id: "dolg-lili-alakzatok-sjo", nev: "Lili dolgozatára", ikon: "🔐", regio: "piac", kinek: "Lili", kod: "LILI-15", szin: "levendula", tema: "Alakzatok sjö",
  nyitva: "2026-12-05", napok: 11, szamkor: 100, zsak: true, dij: "kockamedal", racsFajtak: ["par", "mero"],   /* 12-05, Gabi: téglalap-rajzolás NEM, csak párhuzamos / merőleges */
  formak: ["lec", "elpar", "szakasz", "racsrajz", "sokszog", "halo-hajt"],
  lakatNev: ["Testek", "Élek, szakaszok", "Rajzolj!", "Síkidomok, hálók"],
  lakatok: [["lec", "lec", "lec", "elpar"], ["elpar", "elpar", "szakasz", "szakasz"], ["racsrajz", "racsrajz", "racsrajz", "szakasz"],
    ["sokszog", "sokszog", "halo-hajt", "halo-hajt"]],
  lada: ["szakasz", "sokszog", "halo-hajt", "elpar"] });   /* 12-05, Gabi: a háló-él (téglatest hálója, színes élek cm-ben) NEM kell */

/* ══════════ 🛶 A POSTA-KERT: ÚSZÓ BÓDÉK, KIKÖTŐ, LAKAT-HÍD (kinézet-kör, 12-05) ══════════
   Rajzterv: terv/dolgozat-posta-kert-rajzterv.html (✅ mind a 10 A, a sapkán nincs lakat). A bódé a partról a FOLYÓRA költözött:
   minden dolgozat egy tutaj-bódé a stégnél (4 hely: tutaj-1…4, dzStegKioszt — a postafaKioszt hívja minden megnyitáskor).
     • nyitott: csíkos ponyva a dolgozat színében, ég a lámpás, forog a szélkerék, a krétatáblán NAGYBAN A TÉMA, alatta a gyerek
       neve (a producer, 12-05: „Alakzatok”, alatta „Lili” — bárki játszhatja, amíg nyitva van) → koppintás = a bódé-belső
     • zárt, a helyén: felcsavart ponyva, spaletta, a lapát a falnak dől; akkor evez a kikötőbe, amikor a GAZDÁJA jön ide (egyszer)
     • a kikötőben (hátul, a híd mögött, 3 sor × 6): kicsi; koppintásra kiírja, kié, mi volt, mikor, és a lakatja felcsillan a hídon
   A gazda = a recept `kod` mezője (a belépőkód, pl. FANNI-17). Más gyereknél a bezárt tutaj 3 nap múlva magától a kikötőben van
   (a gazda mentését nem látjuk). Visszahozás csak a pultról (📝 Dolgozat nyitva = igen) → a gazdánál visszaúszik.
   A tutajos: a SAJÁT tutajon a gyerek kissárkánya a saját ruháiban, lapáttal (tojás: kosárban a tojás); MÁS tutaján véletlen
   kissárkány a legújabb holmikban + „új” csillag → koppintásra „Ezt is megszerezheted: …” (csak mutat, kiskapu nincs).
   A lakat: minden láda-nyitás +1 fényfok (max. 5, soha nem fakul) és +1 kör; a gazda tutaján 9 zászló — a 9. körnél Révész-sapka. */
HELY_NEV.dolgozat = "Számzár-bódé";
var DZ_SZIN = { rozsa: "#f4a3bd", barack: "#f7c08f", citrom: "#f3d872", menta: "#9fd6b4", eg: "#9ec9f0", levendula: "#c3a5e0", korall: "#ef9189", turkiz: "#8fd3d0" };
function dzSzin(dz) {   /* a recept `szin` mezője (egyszer választott, végleges); ha nincs: az id-ből, mindig ugyanaz */
  if (dz && DZ_SZIN[dz.szin]) return DZ_SZIN[dz.szin];
  var k = Object.keys(DZ_SZIN), n = String(dz && dz.id || ""), h = 0; for (var i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) % 9973;
  return DZ_SZIN[k[h % k.length]];
}
function dzSotet(c, k) { k = k || .72; var n = parseInt(c.slice(1), 16); return "rgb(" + [n >> 16, (n >> 8) & 255, n & 255].map(function (x) { return Math.round(x * k); }).join(",") + ")"; }
function dzKod() { return String((typeof FELHO !== "undefined" && (FELHO.kod || (FELHO.offline && FELHO.offline.kod))) || "").toUpperCase(); }
function dzSajat(dz) { return !!(dz && dz.kod && dzKod() === String(dz.kod).toUpperCase()); }
function dzLakatAdat(id) { var T = typeof P === "function" && P() && P().lakatok; return (T && T[id]) || null; }
/* a láda kinyitása (szamzar.js dzBodeVege): +1 fok (max. 5), +1 kör; a gazda 9. körénél a díj „vár” (a Posta-kertben adjuk át) */
function dzLakatKor(dz, datum) {
  var p = P(), T = p.lakatok || (p.lakatok = {}), r = T[dz.id];
  if (!r) r = T[dz.id] = { tema: dz.tema || dz.nev || "", kinek: dz.kinek || "", datum: datum, fok: 0, kor: 0 };
  if (r.fok == null) { r.fok = 1; r.kor = 1; }   /* a kinézet-kör előtti lakat: egyszer már kinyílt */
  r.fok = Math.min(5, r.fok + 1); r.kor = (r.kor || 0) + 1; r.szin = dzSzin(dz); r.tema = dz.tema || r.tema;
  if (dzSajat(dz) && r.kor >= 9 && !r.dij) r.dij = "var";
}
/* hol van a tutaj: "nyitott" | "zart" (a stégnél, a gazdára vár) | "kikoto" */
function dzZarIdo(pa) { var p = String(pa.dolgozat.nyitva).split("-"); return new Date(+p[0], +p[1] - 1, +p[2] + (pa.dolgozat.napok || 10)).getTime(); }
function dzHol(pa) {
  if (dolgozatNyitva(pa)) return "nyitott";
  var dz = pa.dolgozat;
  if (!dz.kod) return "kikoto";
  if (dzSajat(dz)) return (P().dzKikoto || {})[dz.id] ? "kikoto" : "zart";
  return Date.now() > dzZarIdo(pa) + 3 * 864e5 ? "kikoto" : "zart";
}
/* a stég 4 helye (a rajzterv összképe; talppont = a tutaj vízvonalának közepe, s = nagyság) */
var DZ_STEG = [{ x: 1230, y: 772, s: .72 }, { x: 1420, y: 820, s: .78 }, { x: 1338, y: 712, s: .6 }, { x: 1488, y: 742, s: .62 }];
DZ_STEG.forEach(function (q, i) {
  var sz = [.719, .953], all = [[.719, .953], [.875, .99], [.80, .968], [.94, .998]][i];
  HELYEK.postafa.helyek.push({ id: "tutaj-" + (i + 1), dz: true, x: q.x / 1600, y: q.y / 900, w: 190 * q.s / 1600, h: 180 * q.s / 900, all: all,
    jel: [q.x / 1600, (q.y - 228 * q.s) / 900], rk: q.s, nincs: true, jsKep: dzTutajHely, cel: { palyak: [] } });
});
HELYEK.postafa.utak.push(["fa", "tutaj-1", [[0.66, 0.90]]], ["tutaj-1", "tutaj-3", []], ["tutaj-3", "tutaj-2", []], ["tutaj-2", "tutaj-4", []]);
HELYEK.postafa.diszlet.forEach(function (d) {
  if (d.id === "hid") { d.mondat = "A Lakat-híd. Arra van a falu!"; d.jsKep = dzHidLakatok; d.koppint = dzHidKoppint; }
});
HELYEK.postafa.diszlet.push({ id: "kikoto", x: 0.84375, y: 0.5833, w: 0.13, h: 0.075, jsKep: dzKikotoRajz, koppint: dzKikotoKoppint });
var DZ_KIKOTO = [];   /* a kikötő tutajai (dzStegKioszt tölti), a bezárás sorrendjében */
function dzStegKioszt() {
  var H = HELYEK.postafa, steg = [];
  DZ_KIKOTO = [];
  DOLGOZATOK.forEach(function (pa) {
    if (palyaRejtve(pa)) return;
    (dzHol(pa) === "kikoto" ? DZ_KIKOTO : steg).push(pa);
  });
  steg.sort(function (a, b) { return (dolgozatNyitva(a) ? 0 : 1) - (dolgozatNyitva(b) ? 0 : 1); });
  DZ_KIKOTO.sort(function (a, b) { return dzZarIdo(a) - dzZarIdo(b); });
  H.helyek.forEach(function (h) {
    if (!h.dz) return;
    var pa = steg[+h.id.slice(6) - 1];
    h.cel.palyak = pa ? [pa.id] : []; h.nincs = !pa;
  });
}
/* ── a rajz (a rajzterv tutaj() függvénye; egység: a 1600-as kép, a hely.js rk-val nagyítja) ── */
function dzAnimKi(s) { return lkCsokkent() ? s.replace(/<animate(Transform)?\b[^>]*\/>/g, "") : s; }
function dzLakatRajz(x, y, s, szin, fok, szalag, id) {
  var g = '<g transform="translate(' + pcF(x) + ' ' + pcF(y) + ') scale(' + s + ')"' + (id ? ' data-dz="' + id + '" class="dz-hidlakat"' : '') + '><g class="dz-lk">';
  if (fok >= 5) g += '<g opacity=".8">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<path d="M0 -15L1.6 -24L0 -30L-1.6 -24Z" fill="#fff1a8" transform="rotate(' + a + ')"/>'; }).join("") + '<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="9s" repeatCount="indefinite"/></g>';
  if (fok >= 4) g += '<circle r="15" fill="#fff6c0" opacity=".55"><animate attributeName="r" values="13;17;13" dur="2.6s" repeatCount="indefinite"/></circle>';
  g += '<path d="M-5 -3V-9Q-5 -15 0 -15Q5 -15 5 -9V-3" fill="none" stroke="#8a8f96" stroke-width="2.4"/>' +
    '<rect x="-8" y="-4" width="16" height="13" rx="3" fill="' + szin + '" stroke="' + dzSotet(szin, .6) + '" stroke-width="1.4"/>' +
    '<circle cy="1.5" r="1.6" fill="' + dzSotet(szin, .45) + '"/><path d="M0 2.5V5.5" stroke="' + dzSotet(szin, .45) + '" stroke-width="1.3"/>';
  if (fok >= 2) g += '<path d="M-5.5 -1.5Q-5.5 -3 -3.5 -3H1" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity="' + (fok >= 3 ? .95 : .6) + '" fill="none"/>';
  if (fok >= 3) g += '<path d="M5 -6l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1z" fill="#fff"><animate attributeName="opacity" values="0;1;0" dur="1.8s" repeatCount="indefinite" begin="' + (Math.abs(x) % 7 / 7).toFixed(2) + 's"/></path>';
  if (szalag) g += '<path d="M-1 9Q-3 14 -7 16M1 9Q3 14 7 16" stroke="' + szalag + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  return g + '</g></g>';
}
function dzLapat(dolt) {
  if (dolt) return '<path d="M0 0V-74" stroke="#8a5e40" stroke-width="3.2" stroke-linecap="round"/><path d="M-5 -74h10" stroke="#8a5e40" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M0 -2Q-7 -10 -6 -24Q0 -30 6 -24Q7 -10 0 -2Z" fill="#d9b081" stroke="#7a5532" stroke-width="1.6"/>';
  return '<path d="M62 -64L108 8" stroke="#8a5e40" stroke-width="3.4" stroke-linecap="round"/><path d="M58 -61L66 -67" stroke="#8a5e40" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M100 -4Q104 -12 112 -8Q120 6 116 18Q108 20 104 12Z" fill="#d9b081" stroke="#7a5532" stroke-width="1.6"/>';
}
function dzFuzer(kor, szin) {   /* 9 zászló a tető két élén: ahány kör kész, annyi lobog a dolgozat színében (szám nincs kiírva) */
  var g = '<path d="M-62 -84L0 -113L62 -84" fill="none" stroke="#7a5532" stroke-width="1"/>';
  for (var i = 0; i < 9; i++) {
    var x = -60 + 120 * (i + .5) / 9, y = x < 0 ? -84 - (x + 62) * 29 / 62 : -84 - (62 - x) * 29 / 62, kesz = i < kor;
    g += '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"><path class="' + (i === 8 ? "dz-zaszlo9" : "") + '" d="M-4 0H4L0 9Z" fill="' + (kesz ? szin : "#fff8ec") + '" stroke="' + (kesz ? dzSotet(szin, .6) : "#cbbfa8") + '" stroke-width="1"' + (kesz ? '' : ' stroke-dasharray="2 1.5"') + '>' +
      (kesz ? '<animateTransform attributeName="transform" type="rotate" values="-8;8;-8" dur="' + (1.4 + (i % 3) * .3) + 's" repeatCount="indefinite"/>' : '') + '</path></g>';
  }
  return g;
}
/* a legújabb ruha helyenként (a kívánság-tábla holmijai; a különdíj nem) — az idegen tutajos ezeket viseli */
function dzUjRuhak() {
  var m = {}; SH_HOLMI.forEach(function (h) { if (h.tip === "ruha" && !h.kulon) m[h.hely] = h; });
  return Object.keys(m).map(function (k) { return m[k]; });
}
function dzMegszerezheto() {   /* az első olyan ruha az idegen sárkányon, ami a gyereknek még nincs (null: már mind megvan) */
  var van = (typeof kuldTar === "function" && kuldTar().holmi.ruha) || [];
  return dzUjRuhak().filter(function (h) { return van.indexOf(h.id) < 0; }).reverse()[0] || null;
}
/* a tutajos: "tojas" | svg | null (még nincs sárkánya) */
function dzTutajos(sajat, pa) {
  try {
    if (sajat) {
      var l = lenyTar();
      if (l.fazis === "tojas") return "tojas";
      if (!l.fazis || l.faj !== "sarkany") return null;
      return shKolyokRajz(lenyPal());
    }
    var k = Object.keys(LENY_PAL), n = pa.id + (typeof tenyNap === "function" ? tenyNap() : ""), h = 0;
    for (var i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) % 9973;
    return shKolyokRajz(LENY_PAL[k[h % k.length]], { lista: dzUjRuhak().map(function (r) { return { h: r, n: KULD_RESZ }; }) });
  } catch (e) { return null; }
}
/* egy tutaj (talppont 0,0). all: nyitott | zart | kikoto; o: { tema, kinek, sk (tutajos), kor (zászlók, csak a gazdánál), faz, uj (az új-csillag pálya-id-je) } */
function dzTutaj(szin, all, o) {
  o = o || {}; var faz = o.faz || 0, nyit = all === "nyitott", g = '', b = '', i;
  g += '<ellipse cx="0" cy="8" rx="92" ry="9" fill="none" stroke="#fff" stroke-width="2" opacity=".55"><animate attributeName="rx" values="88;98;88" dur="3.4s" begin="-' + faz + 's" repeatCount="indefinite"/></ellipse>';
  b += '<path d="M-86 -2L86 -2L76 -16L-76 -16Z" fill="#c99a6a" stroke="#7a5532" stroke-width="2"/>';
  for (i = -60; i <= 60; i += 24) b += '<path d="M' + (i - 3) + ' -15L' + (i - 1) + ' -3" stroke="#a87a4e" stroke-width="1.4"/>';
  b += '<rect x="-86" y="-3" width="172" height="13" rx="5" fill="#b4855a" stroke="#7a5532" stroke-width="2"/>';
  for (i = -76; i <= 76; i += 19) b += '<circle cx="' + i + '" cy="3.5" r="5.2" fill="#d9b081" stroke="#7a5532" stroke-width="1.4"/><circle cx="' + i + '" cy="3.5" r="2" fill="none" stroke="#a87a4e" stroke-width="1"/>';
  b += '<path d="M-50 -15V-84H50V-15Z" fill="#ecd3a6" stroke="#7a5532" stroke-width="2.2"/>';
  for (i = -38; i <= 38; i += 12) b += '<path d="M' + i + ' -82V-17" stroke="#dcbf8e" stroke-width="1.6"/>';
  if (nyit) {
    b += '<rect x="-34" y="-70" width="68" height="34" rx="3" fill="#6b4a35"/>';
    b += '<g transform="translate(0 -52)"><rect x="-17" y="-8" width="34" height="16" rx="4" fill="#e9c46a" stroke="#8a5a1e" stroke-width="1.6"/>' +
      [-9, 0, 9].map(function (dx) { return '<rect x="' + (dx - 3.5) + '" y="-5" width="7" height="10" rx="1.5" fill="#fff6e0"/>'; }).join("") + '</g>';
    b += '<rect x="-40" y="-37" width="80" height="6" rx="2" fill="#a8784a" stroke="#7a5532" stroke-width="1.4"/>';
    var p = '';
    for (i = 0; i < 8; i++) {
      var x0 = -56 + i * 14, xt = -46 + i * 11.5, c = i % 2 ? "#fff6e6" : szin;
      p += '<path d="M' + xt + ' -84L' + (xt + 11.5) + ' -84L' + (x0 + 14) + ' -62L' + x0 + ' -62Z" fill="' + c + '"/>';
      p += '<path d="M' + x0 + ' -62Q' + (x0 + 7) + ' -54 ' + (x0 + 14) + ' -62Z" fill="' + c + '" stroke="' + dzSotet(szin) + '" stroke-width="1.1"/>';
    }
    b += p + '<path d="M-46 -84H46L56 -62H-56Z" fill="none" stroke="' + dzSotet(szin) + '" stroke-width="1.6"/>';
  } else {
    b += '<rect x="-34" y="-70" width="68" height="34" rx="3" fill="#d9b98a" stroke="#8a6a42" stroke-width="1.6"/><path d="M0 -70V-36M-34 -70L0 -36M34 -70L0 -36" stroke="#a8845a" stroke-width="2"/>';
    b += '<rect x="-48" y="-90" width="96" height="11" rx="5.5" fill="' + szin + '" stroke="' + dzSotet(szin) + '" stroke-width="1.6"/>';
    for (i = -40; i <= 40; i += 16) b += '<path d="M' + i + ' -90V-79" stroke="#fff6e6" stroke-width="5" opacity=".8"/>';
    b += '<path d="M-30 -91V-78M30 -91V-78" stroke="#8a6a42" stroke-width="2"/>';
  }
  b += '<path d="M-60 -84L0 -112L60 -84Z" fill="#c98b62" stroke="#7a5532" stroke-width="2.2" stroke-linejoin="round"/><path d="M-48 -88L0 -108L48 -88" fill="none" stroke="#b07550" stroke-width="1.4"/>';
  /* krétatábla az árbócon: NAGYBAN a téma (hosszú témánál két sorban), alatta a gyerek neve (a producer, 12-05: „nem látszik a kiírás” → nagyobb tábla) */
  var tema = o.tema || "", sorok = [tema];
  if (tema.length > 11 && tema.indexOf(" ") > 0) {   /* két sorba tördelve, a lehető legkiegyenlítettebben */
    var sz = tema.split(" "), leg = null;
    for (i = 1; i < sz.length; i++) { var a1 = sz.slice(0, i).join(" "), a2 = sz.slice(i).join(" "), d = Math.max(a1.length, a2.length); if (!leg || d < leg.d) leg = { d: d, s: [a1, a2] }; }
    sorok = leg.s;
  }
  var hossz = Math.max.apply(null, sorok.map(function (t) { return t.length; })), fs = Math.min(24, 136 / Math.max(1, hossz * .56)),
    tw = 150, th = sorok.length * (fs + 2) + (o.kinek ? 21 : 0) + 10, ty = -118 - th;
  var mt = all === "kikoto" ? -130 : ty - 14;   /* az árbóc teteje: rajta a szélkerék, alatta a krétatábla (a zászlók a tető élén szabadon) */
  if (o.kor != null && all !== "kikoto") b += dzFuzer(o.kor, szin);
  b += '<path d="M0 -112V' + (mt + 2) + '" stroke="#7a5532" stroke-width="2.4"/>';
  if (all !== "kikoto") {
    b += '<rect x="' + (-tw / 2) + '" y="' + ty + '" width="' + tw + '" height="' + th + '" rx="5" fill="#4f6b58" stroke="#7a5532" stroke-width="3"/>';
    sorok.forEach(function (t, k) {
      b += '<text x="0" y="' + (ty + 5 + (k + 1) * (fs + 2) - 3).toFixed(1) + '" text-anchor="middle" font-size="' + fs.toFixed(1) + '" fill="#f4f1e6" font-family="Fredoka,sans-serif" font-weight="600">' + kiiras(t) + '</text>';
    });
    if (o.kinek) b += '<text x="0" y="' + (-118 - 8) + '" text-anchor="middle" font-size="18" fill="#d9e6d2" font-family="Fredoka,sans-serif">' + kiiras(o.kinek) + '</text>';
  }
  b += '<g transform="translate(0 ' + mt + ')"><g>' +
    [0, 90, 180, 270].map(function (a, q) { return '<path d="M0 0L10 -3.4L8 2.2Z" transform="rotate(' + a + ')" fill="' + (nyit ? ["#e0417a", "#4f9fd8", "#f3b23a", "#5eb36a"][q] : "#c9bfae") + '"/>'; }).join("") +
    (nyit ? '<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="2.4s" repeatCount="indefinite"/>' : '') + '</g><circle r="2" fill="#7a5532"/></g>';
  b += '<path d="M-50 -80H-64V-70" stroke="#7a5532" stroke-width="2" fill="none"/>';
  if (nyit) b += '<circle cx="-64" cy="-60" r="16" fill="#fff6c0" opacity=".7"><animate attributeName="opacity" values=".45;.85;.55;.85;.45" dur="2.2s" repeatCount="indefinite"/></circle>';
  b += '<path d="M-69 -70H-59L-57 -52H-71Z" fill="' + (nyit ? "#ffe38a" : "#d6d0c4") + '" stroke="#6b5a40" stroke-width="1.6"/><path d="M-70 -72H-58" stroke="#6b5a40" stroke-width="2.4"/>';
  var sk = o.sk;
  if (nyit && sk && sk !== "tojas") {
    b += '<g transform="translate(70 -13) scale(.62)"><g class="dz-sk">' + sk + '</g></g>';
    b += '<g>' + dzLapat() + '<animateTransform attributeName="transform" type="rotate" values="-7 80 -30;7 80 -30;-7 80 -30" dur="2.8s" begin="-' + faz + 's" repeatCount="indefinite"/></g>';
    if (o.uj) b += '<g data-kopp="dz-uj:' + o.uj + '" style="cursor:pointer"><rect x="40" y="-120" width="80" height="110" fill="#fff" fill-opacity=".001"/><g transform="translate(96 -104)"><g><path d="M0 -14L4 -4L14 -4L6 2L9 12L0 6L-9 12L-6 2L-14 -4L-4 -4Z" fill="#ffd24d" stroke="#c79a1a" stroke-width="1.6"/>' +
      '<text y="4" text-anchor="middle" font-size="7" font-weight="700" fill="#7a4a10" font-family="Fredoka,sans-serif">új</text><animateTransform attributeName="transform" type="scale" values="1;1.18;1" dur="1.6s" repeatCount="indefinite"/></g></g></g>';
  } else if (nyit && sk === "tojas") {
    b += '<g transform="translate(70 -14)"><g><path d="M-14 0H14L11 -10H-11Z" fill="#c99a6a" stroke="#7a5532" stroke-width="1.6"/><ellipse cy="-17" rx="9" ry="12" fill="#fff3d2" stroke="#6a4f9e" stroke-width="1.8"/><circle cx="-3" cy="-20" r="2" fill="#f6a5c0"/><circle cx="3" cy="-13" r="1.6" fill="#9ec9f0"/>' +
      '<animateTransform attributeName="transform" type="rotate" values="0;-5;5;0" dur="3s" repeatCount="indefinite"/></g></g><g transform="translate(52 -14) rotate(-14)">' + dzLapat(true) + '</g>';
  } else if (all !== "kikoto") b += '<g transform="translate(52 -14) rotate(-14)">' + dzLapat(true) + '</g>';
  g += '<g><animateTransform attributeName="transform" type="translate" values="0 0;0 3;0 0" dur="3.4s" begin="-' + faz + 's" repeatCount="indefinite"/>' +
    '<g><animateTransform attributeName="transform" type="rotate" values="-1.6;1.6;-1.6" dur="4.6s" begin="-' + (faz * 1.3).toFixed(2) + 's" repeatCount="indefinite"/>' + b + '</g></g>';
  return dzAnimKi(g);
}
/* a stég egy helye (hely.js jsKep): a tutaj + a cölöp a lánccal és a dolgozat lakatjával */
function dzTutajHely(hh) {
  var pa = palyaKeres(hh.cel.palyak[0]); if (!pa) return "";
  var dz = pa.dolgozat, szin = dzSzin(dz), hol = dzHol(pa), sajat = dzSajat(dz), r = dzLakatAdat(dz.id), faz = (+hh.id.slice(6)) * .9;
  var sk = hol === "nyitott" ? dzTutajos(sajat, pa) : null, uj = !sajat && sk && sk !== "tojas" && dzMegszerezheto() ? pa.id : null;
  var s = '<rect x="-102" y="54" width="10" height="66" rx="3" fill="#a8784a" stroke="#6a4a2e" stroke-width="1.8"/><ellipse cx="-97" cy="54" rx="5" ry="2" fill="#c99a6a"/>' +
    '<path d="M-72 4Q-86 40 -97 62" fill="none" stroke="#8a8f96" stroke-width="3" stroke-dasharray="4 2"/>' + dzLakatRajz(-98, 74, 1.1, szin, 1);
  return s + '<g class="dz-tutaj">' + dzTutaj(szin, hol, { tema: dz.tema, kinek: dz.kinek, sk: sk, kor: sajat ? Math.min(9, r && r.kor || 0) : null, faz: faz, uj: uj }) + '</g>';
}
/* ── 🔒 a Lakat-híd: a korláton a gyerek vésett lakatjai (a diszlet talppontja a híd közepe alatt; a híd a kozelkep-export.py p_hid) ── */
var DZ_HID = { x1: -140, y1: 18, x2: 140, y2: -18, my: -70, s: 1.25 };
function dzHidPont(t, fel) {
  var H = DZ_HID, x = (1 - t) * (1 - t) * H.x1 + 2 * (1 - t) * t * 0 + t * t * H.x2, y = (1 - t) * (1 - t) * H.y1 + 2 * (1 - t) * t * H.my + t * t * H.y2;
  return [x, y - fel * H.s];
}
function dzHidLakatok() {
  var T = (typeof P === "function" && P() && P().lakatok) || {}, ids = Object.keys(T); if (!ids.length) return "";
  var s = '', gy = dzGyerekSzin(), n1 = Math.min(ids.length, 10);
  ids.forEach(function (id, i) {
    var l = T[id], pa = palyaKeres(id), felso = i < 10, k = felso ? i : i - 10, n = felso ? n1 : ids.length - 10, t = .12 + (n > 1 ? k * .76 / (n - 1) : .38);
    var q = dzHidPont(t, felso ? 31 : 11);
    s += dzLakatRajz(q[0], q[1], 1.3, pa && pa.dolgozat ? dzSzin(pa.dolgozat) : l.szin || DZ_SZIN.citrom, Math.max(1, Math.min(5, l.fok || 1)), gy, id);
  });
  return '<style>.dz-csillan .dz-lk{animation:dzCsillan 1.4s ease-out 2;transform-box:fill-box;transform-origin:center}@keyframes dzCsillan{0%,100%{transform:scale(1);filter:none}40%{transform:scale(1.8);filter:brightness(1.35) drop-shadow(0 0 4px #fff3b0)}}' +
    '.dz-sk-porog{animation:dzPorog 1s ease-in-out;transform-box:fill-box;transform-origin:center bottom}@keyframes dzPorog{50%{transform:scaleX(-1) translateY(-8px)}}</style>' + dzAnimKi(s);
}
function dzHidCsillan(id) {
  var e = document.querySelector('.hely-diszlet[data-id="hid"] [data-dz="' + id + '"]'); if (!e) return;
  e.classList.remove("dz-csillan"); void e.getBoundingClientRect(); e.classList.add("dz-csillan");
}
function dzHonap(d) { return ["január", "február", "március", "április", "május", "június", "július", "augusztus", "szeptember", "október", "november", "december"][d.getMonth()]; }
function dzLeiras(pa) {   /* „Lili · Alakzatok · december 4–16. · 4 kör” */
  var dz = pa.dolgozat, p = String(dz.nyitva).split("-"), a = new Date(+p[0], +p[1] - 1, +p[2]), b = new Date(dzZarIdo(pa) - 864e5), r = dzLakatAdat(dz.id);
  return [dz.kinek, dz.tema, dzHonap(a) + " " + a.getDate() + "–" + (b.getMonth() !== a.getMonth() ? dzHonap(b) + " " : "") + b.getDate() + ".", r && r.kor ? r.kor + " kör" : ""].filter(Boolean).join(" · ");
}
function dzHidKoppint(M, d, cel) {
  var e = cel && cel.closest && cel.closest("[data-dz]"); if (!e) return false;
  var id = e.getAttribute("data-dz"), pa = palyaKeres(id), l = dzLakatAdat(id);
  dzHidCsillan(id);
  var t = pa ? dzLeiras(pa) : [l && l.kinek, l && l.tema, l && l.datum].filter(Boolean).join(" · ");
  helyNevTabla(M, t); mondd(t);
  return true;
}
/* ── ⚓ a kikötő: 3 sor × 6 (elöl a régebbiek; a 18-on túl a csónakház mögött vannak, a lakatjuk a hídon marad) ── */
function dzKikotoHely(i) {   /* a diszlet talppontjához (1350, 525) mérve; a mólók a kozelkep-export.py p_kikoto-ban */
  var sor = Math.floor(i / 6), k = i % 6, s = [.17, .14, .12][sor];
  return { x: -58 + k * [26, 22, 19][sor] + sor * 8, y: [0, -18, -34][sor], s: s };
}
function dzKikotoRajz() {
  var s = '';
  DZ_KIKOTO.slice(0, 18).forEach(function (pa, i) { var q = dzKikotoHely(i); s = '<g data-dz="' + pa.id + '" transform="translate(' + q.x + ' ' + q.y + ') scale(' + q.s + ')">' + dzTutaj(dzSzin(pa.dolgozat), "kikoto", { faz: i * .7 }) + '</g>' + s; });
  return '<g class="dz-kikoto-belso">' + s + '</g>';
}
function dzKikotoKoppint(M, d, cel) {
  var e = cel && cel.closest && cel.closest("[data-dz]");
  var pa = e ? palyaKeres(e.getAttribute("data-dz")) : DZ_KIKOTO[DZ_KIKOTO.length - 1];
  if (!pa) { mondd("A kikötő. Ide jönnek a régi tutajok."); return true; }
  var t = dzLeiras(pa); helyNevTabla(M, t); mondd(t); dzHidCsillan(pa.id);
  return true;
}
/* ── az idegen tutajos „új” csillaga (hely.js helyKulonKopp) ── */
function helyKulonKopp(M, el) {
  var k = el.getAttribute("data-kopp") || "";
  if (k.indexOf("dz-uj:") !== 0) return false;
  var h = dzMegszerezheto(); if (!h) return false;
  hangGomb(); var t = "Ezt is megszerezheted: " + h.nev + "!"; helyNevTabla(M, t); mondd(t);
  return true;
}
/* ── a Posta-kertbe lépve, csak a gazdánál, egyszer: a kilences díj · a bezárt tutaj átevez a kikötőbe · a pultról újranyitott visszaúszik ── */
function dzPostaKertUtan(M) {
  var sor = [];
  DOLGOZATOK.forEach(function (pa) {
    var dz = pa.dolgozat; if (!dzSajat(dz) || palyaRejtve(pa)) return;
    var r = dzLakatAdat(dz.id), kk = P().dzKikoto || {}, nyit = dolgozatNyitva(pa);
    if (r && r.dij === "var") sor.push(function (tov) { dzDijAtad(M, pa, tov); });
    if (!nyit && !kk[dz.id]) sor.push(function (tov) { dzEvez(M, pa, true, tov); });
    else if (nyit && kk[dz.id]) sor.push(function (tov) { dzEvez(M, pa, false, tov); });
  });
  if (!sor.length) return;
  var i = 0;
  (function kov() { if (i < sor.length && M.svg.isConnected) setTimeout(function () { sor[i++](kov); }, 500); })();
}
function dzHelyEl(M, paId) {
  var h = HELYEK.postafa.helyek.filter(function (x) { return x.dz && x.cel.palyak[0] === paId; })[0];
  return h ? { h: h, el: M.svg.querySelector('.terkep-hely[data-id="' + h.id + '"]') } : null;
}
var DZ_KIKOTO_PONT = [1350, 525];
/* el = true: a stégről a kikötőbe (bezárás után); false: vissza a stégre (a pultról újranyitva). 4–5 mp, koppintással átugorható. */
function dzEvez(M, pa, el, kesz) {
  var dz = pa.dolgozat, kk = P().dzKikoto || (P().dzKikoto = {}), w = HELYEK.postafa.kep.w, h = HELYEK.postafa.kep.h;
  function vege() { if (el) kk[dz.id] = true; else delete kk[dz.id]; ment(); }
  var x = dzHelyEl(M, pa.id);
  if (!x || !x.el || nyugiMod() || lkCsokkent() || window.__UC_GYORS) {
    vege();
    if (el) dzUjraRajz(M);
    kesz(); return;
  }
  var px = x.h.x * w, py = x.h.y * h, ki = DZ_KIKOTO.length, q = dzKikotoHely(Math.min(17, ki));
  var tx = DZ_KIKOTO_PONT[0] + q.x - px, ty = DZ_KIKOTO_PONT[1] + q.y - py, sc = q.s / x.h.rk;
  var e = x.el; e.style.transformBox = "view-box"; e.style.transformOrigin = px.toFixed(1) + "px " + py.toFixed(1) + "px"; e.style.pointerEvents = "none";
  var ut = "translate(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px) scale(" + sc.toFixed(3) + ")", fel = el ? "A tutaj a kikötőbe megy." : "Visszajött a tutaj!";
  var kesz1 = false;
  function zar() {
    if (kesz1) return; kesz1 = true; M.svg.removeEventListener("click", ugrik, true); clearTimeout(tm);
    vege(); e.style.transition = "none";
    if (el) { dzUjraRajz(M); setTimeout(function () { dzHidCsillan(dz.id); }, 100); }
    else { e.style.transform = ""; e.style.pointerEvents = ""; e.style.opacity = ""; helyNevTabla(M, fel); mondd(fel); }
    kesz();
  }
  function ugrik(ev) { ev.stopPropagation(); ev.preventDefault(); zar(); }
  M.svg.addEventListener("click", ugrik, true);
  if (!el) { e.style.transition = "none"; e.style.transform = ut; e.style.opacity = ".3"; void e.getBoundingClientRect(); }
  else { helyNevTabla(M, fel); mondd(fel); }
  requestAnimationFrame(function () {
    e.style.transition = "transform 4.2s ease-in-out, opacity 4.2s ease-in";
    e.style.transform = el ? ut : ""; e.style.opacity = el ? ".85" : "1";
  });
  var tm = setTimeout(zar, 4400);
}
function dzUjraRajz(M) {   /* a közelkép újra (a tutaj a stégről a kikötőbe került; a jelek is), az unikornis ott marad, ahol állt */
  if (VILAG_M === M && M.svg.isConnected) { var U = renderKozelkep(M.host, fomenuLigetek(), "postafa", M.all, true, true); }
}
/* 🏅 a kilences díj: a 9. zászló felhúzódik („9!”), a kissárkány pörög, a fejére száll a Révész-sapka (és bekerül a ruhaládába) */
/* a recept `dij` mezője: melyik különdíj (sarkany-holmi.js, kulon: true); ha nincs, a Révész-sapka */
function dzDijAtad(M, pa, kesz) {
  var r = dzLakatAdat(pa.dolgozat.id), k = kuldTar(), hid = pa.dolgozat.dij || "revesz", h = SH_HOLMI_BY[hid];
  if (k.holmi.ruha.indexOf(hid) < 0) k.holmi.ruha.push(hid);
  k.rajta[h.hely] = hid; r.dij = "kesz"; ment();
  esemeny("dz_dij", { dolgozat: pa.id, holmi: hid });
  var x = dzHelyEl(M, pa.id);
  helyNevTabla(M, "9!"); mondd("Kilenc!");
  var z = x && x.el && x.el.querySelector(".dz-zaszlo9"); if (z) z.style.filter = "drop-shadow(0 0 3px #fff3b0)";
  setTimeout(function () {
    if (x && x.el && dolgozatNyitva(pa)) {   /* a tutajos felveszi a díjat (újrarajzolva), és pörög egyet */
      var g = x.el.querySelector(".hb > g"); if (g) g.innerHTML = dzTutajHely(x.h);
      var sk = x.el.querySelector(".dz-sk"); if (sk && !lkCsokkent()) sk.classList.add("dz-sk-porog");
    }
    hangCsilla(); helyNevTabla(M, h.nev + "!"); mondd(h.nev + "!");
    setTimeout(kesz, 1800);
  }, nyugiMod() || window.__UC_GYORS ? 0 : 1400);
}
