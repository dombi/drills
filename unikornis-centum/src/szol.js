/* ============ 6j3b) 🦄 AZ UNIKORNIS SZÓL: újdonság + ajánlás (12-27; terv: terv/unikornis-szol-tervlap.html, ✅) ============
   A térképen és a közelképeken (hely.js renderVilag, renderKozelkep) az unikornis EGY mondatot mond a közös buborékban (buborek.js):
     • belépéskor (naponta az első térképnél) egyet: újdonságot, ha van, különben ajánl valamit;
     • pálya után: amíg van nem hallott újdonság, azt; különben 2–4 végigvitt pályánként egy ajánlást. Az MRZS-es átugrott pálya is számít (atugras.js).
   Pálya és nem pálya felváltva; ugyanaz a mondat egy héten belül nem jön újra; ha nincs mit mondani, hallgat. Feladat közben soha.
   Pályánál (▶ jel) egy koppintásra indul a pálya; helynél, jutalomnál a hely nyílik ki.

   ÚJ PÁLYA VAGY HELY ÉLESÍTÉSEKOR (a gépi őr — probacsapat/gepi/szol.py — megáll, ha elmarad):
     1. minden pályának kell egy sor a SZOL_OSZTALY-ban (hányadikosnak való);
     2. minden pályás háznak kell egy mondat a SZOL_PALYA-ban, vagy egy indok a SZOL_KIHAGY-ban;
     3. ha a pálya vagy a hely új: egy sor a SZOL_UJ-ba (kérdezd meg a producert!), vagy egy indok a SZOL_KIHAGY-ban.
   A mondat szabálya: legfeljebb két rövid mondat, ≤ 100 betű; első: mi az és hol, második: mit csinálhat ott a gyerek; a hely a táblája
   nevén; nincs tananyag, osztály, sürgetés. A sor száma (P5, J12…) az azonosítója a mentésben is: törölt sor számát ne oszd ki újra.

   Mentés (gyerekenként, nem unikornisonként; mint a fantasyRek: egy profilban él, mert a felhő csak a profilokat viszi):
   P().szol = { h: { sor: nap } hallott újdonság, j: { hely: nap } ahol az új helyek közül már járt, m: { sor: nap } utoljára mikor hangzott el,
   f: "p" | "h" az utolsó ajánlás fajtája }. A „hány pálya van még hátra” csak a memóriában él. */

var SZOL_UJ_NAP = 28, SZOL_ISMET_NAP = 7, SZOL_KOZ = [2, 4];

/* ── ÚJDONSÁGOK (gyerekenként egyszer; négy hétig új, addig a hely halványan fénylik, amíg a gyerek be nem megy) ──
   nap: a kitétel napja · palya | hely | resz (új rész egy régi pályán): mi az új · kell: ennek a gyereknek szól-e (pályánál magától: látszik, indítható, neki való, még nem járt ott;
   résznél: aki már eljutott odáig, de még nem kezdte el) */
var SZOL_UJ = [
  { id: "U1", nap: "2026-12-26", hely: "paripantisz", sajatFeny: 1, kell: function () { return ppNyitva() && !szolPpJart(); }, nyit: function () { szolOda("paripantisz", ppNyit); },
    szoveg: "A patak forrásánál felbukkant egy régi város, Paripantisz. Építsük fel együtt a tégláidból!" },
  { id: "U2", nap: "2026-12-27", palya: "kepcsarnok",
    szoveg: "A kastélyban kinyílt a Képcsarnok. Találjuk ki, ki hány éves a királyi családban!" },
  { id: "U3", nap: "2026-12-27", hely: "odu", kell: function () { return !nyitasMenet() && !szolBarmelyik(function (p) { return !!(p.bemutatva || {}).nevtabla; }); }, nyit: szolOdu,
    szoveg: "Van már névtáblám az odúban. Koppints rá, ha új nevet adnál nekem!" },
  { id: "U4", nap: "2026-12-28", resz: "kepcsarnok", kell: function () { return szolMasikResz("kepcsarnok"); },
    szoveg: "A Képcsarnok aranyajtaja mögött megnyílt az esti díszterem. Rendezzük be a születésnapra!" },
  { id: "U5", nap: "2026-12-29", hely: "odu", kell: function () { return saUjE(); }, nyit: function () { saTukorhoz(); },   /* 🐉✨ sarkany-varazs.js; amíg meg nem nézte a tükörnél (szolJart) */
    szoveg: "A varázstükörnél már a kissárkányod is átváltozhat. Nézzük meg!" },
  { id: "U6", nap: "2026-12-29", palya: "kiszallo",
    szoveg: "A Nagyfa téren megnyílt a Célbadobó. Dobjunk nyilakat a táblára!" },
  { id: "U7", nap: "2027-01-01", resz: "kiszallo", kell: function () { return szolDartsKesz(P()) && !szolBarmelyik(szolDartsKetnyil); },
    szoveg: "A Célbadobóban már két és három nyíllal is dobhatunk. Próbáljuk ki!" },
  { id: "U8", nap: "2027-01-01", resz: "kiszallo", kell: function () { return szolMasikResz("kiszallo"); },
    szoveg: "A Célbadobó fénykapuja mögött megnyílt az esti búcsú. Építsünk hajóhintát!" },
  { id: "U9", nap: "2027-01-02", palya: "kincstar",
    szoveg: "A kastélyban kinyílt a Kincstár. Építsünk bele egy óriási kincsesládát!" }
];
/* 🎯 megvan-e neki az egynyilas rész (a következő darabnál jön a két nyíl) · dobott-e már két nyíllal */
function szolDartsKesz(p) { var t = (p.visszater || {}).kiszallo; return !!t && (t.lep === 5 && (!!t.var || t.sor >= KISZALLO.SORBAN) || t.lep === 6); }
function szolDartsKetnyil(p) { var t = (p.visszater || {}).kiszallo; return !!t && (t.lep > 6 || !!((t.l || {})[6] || {}).ut); }
function szolLakott(p, pid) { return ((p.lakas || {})[TA_HAZ[pid]] || {}).lakott || 0; }   /* hány tárgyat épített már a pálya termében */
function szolMasikResz(pid) { return szolLakott(P(), pid) === 8 && !szolBarmelyik(function (p) { return szolLakott(p, pid) > 8; }); }   /* most nyílt ki a 2. rész, és még egyik unikornisával sem épített ott */

/* ── PÁLYÁK: ház → mondat (a ház pályái a helyek.js-ből jönnek, itt nincs belőlük másolat) ── */
var SZOL_PALYA = [
  { id: "P1", haz: "tolgy", szoveg: "Az Öreg tölgyben mindig épül valami új. Nézzük meg, mi lesz a következő!" },
  { id: "P2", haz: "kisgomba", szoveg: "A Kis gombaházban felgyullad a gombalámpa, ha berendezzük a szobát. Gyere, segíts!" },
  { id: "P3", haz: "nagygomba", szoveg: "A Nagy gombaházban van egy szép cserépkályha. Fűtsünk be, hogy jó meleg legyen!" },
  { id: "P4", haz: "ret", szoveg: "A Réten Cincin elbújt egy nagy levél mögé. Keressük meg!" },
  { id: "P5", haz: "favago", szoveg: "A Favágó-udvarban fénykévéket gyűjtünk a tábortűzhöz. Gyújtsuk meg együtt!" },
  { id: "P6", haz: "korte", szoveg: "A Körtefán lámpás-körték vannak. Gyújtsuk ki őket Pirkával, a mókussal!" },
  { id: "P7", haz: "letra", szoveg: "Az Égig érő létránál egy kis fát nevelünk. Növesszünk rá új ágakat!" },
  { id: "P8", haz: "csalad", szoveg: "A Sokablakos házban babházat építünk. Tegyünk hozzá egy új részt!" },
  { id: "P9", haz: "kovek", szoveg: "Az Ugróköveknél szivárványhidat építhetünk. Sétáljunk át rajta!" },
  { id: "P10", haz: "kerites", szoveg: "A Kerítés-lépcső mögött holdvirág nő. Szedjük tele a kosarakat!" },
  { id: "P11", haz: "bokroskert", szoveg: "A Bokros kertben Cincin bújócskázik. Te leszel a hunyó!" },
  { id: "P12", haz: "nagyhaz", szoveg: "A pincében van egy hatalmas lép. Töltsük meg arany mézzel!" },
  { id: "P13", haz: "bogyo", szoveg: "Bogyó a rétjén szundít a meleg kövön. Látogassuk meg!" },
  { id: "P14", haz: "kerekhaz", szoveg: "A Kerek házban bűvös számok laknak. Fejtsük meg az egyiknek minden titkát!" },
  { id: "P15", haz: "holdfeny", szoveg: "A Holdfény-háznál számok bújtak a felhők mögé. Találjuk meg őket!" },
  { id: "P16", haz: "kamra", szoveg: "A Répás kamrában osztozkodnak. Nézzük meg, kinek mennyi jut!" },
  { id: "P17", haz: "harangjatek", szoveg: "A Harangjátékos házban kis csengők és nagy harangok szólnak. Játsszunk rajtuk!" },
  { id: "P18", haz: "kut", szoveg: "A Kútnál a béka vizet oszt. Segítsünk, hogy mindenkinek egyforma jusson!" },
  { id: "P19", haz: "harang", szoveg: "A Haranglábnál együtt mondjuk a szorzóverset. Te kezded!" },
  { id: "P20", haz: "lugas", szoveg: "A Csengős lugas mögött titkos kert van. Építsünk bele valami újat!" },
  { id: "P21", haz: "pekseg", szoveg: "A Mézes pékségben készül a tészta. Mérjük ki hozzá a lisztet!" },
  { id: "P22", haz: "bajital", szoveg: "A Bájitalkonyhában új ital készül. Mérjük ki, és keverjük meg!" },
  { id: "P23", haz: "szabo", szoveg: "A Szabóműhelyben ruhát varrnak. Mérjük le az anyagot, nehogy rövid legyen!" },
  { id: "P24", haz: "bolt", szoveg: "Tüske néni boltjában sok a vevő. Segítsünk neki a kasszánál!" },
  { id: "P25", haz: "vasar", szoveg: "A Tündérvásárban kosarakat és dobozokat kell megrakni. Segítsünk az árusoknak!" },
  { id: "P26", haz: "zsib", szoveg: "Zsivány a standján néha ravaszkodik. Gyere, kapjuk rajta!" },
  { id: "P27", haz: "szalag", szoveg: "A Szalagműhelyben a hód mester szalagokat mér. Rakjuk ki, amit mond!" },
  { id: "P28", haz: "deli", szoveg: "A dombon délben is van vásár. Segítsünk az árusoknak!" },
  { id: "P29", haz: "irasbeli", szoveg: "Garas a tornyában számol. Üljünk le mellé, és nyissuk ki a füzetet!" },
  { id: "P30", haz: "josda", szoveg: "A Jósdában csillagkövek keresik a lámpásukat. Vigyük mindet a közelebbihez!" },
  { id: "P31", haz: "konyvtar", szoveg: "A Bagolykönyvtárban rejtélyes mesék várnak. Nyomozzunk egyet!" },
  { id: "P32", haz: "zrinyi", szoveg: "A Zrínyi-bástyában csavaros fejtörők várnak. Fejtsünk meg egyet!" },
  { id: "P33", haz: "zaszloterem", szoveg: "A Zászlóteremben üresek a zászlók. Rakjuk ki az összeset, ahányféle csak lehet!" },
  { id: "P34", haz: "balterem", szoveg: "A Bálteremben bál lesz. Segítsünk berendezni!" },
  { id: "P35", haz: "kepcsarnok", szoveg: "A Képcsarnokban a királyi család tortái állnak. Lapozzuk az éveket!" },
  { id: "P36", haz: "kristalyterem", szoveg: "A Visszhang-barlangban kétarcú szavak csillognak. Találjuk meg mindkét arcukat!" },
  { id: "P37", haz: "celbadobo-bode", szoveg: "A Célbadobóban nyilakat dobálunk a táblára. Építsük ki a bódét a vásárra!" },
  { id: "P38", haz: "kincstar", szoveg: "A Kincstárban kártyák hevernek az asztalon. Segítsünk rendet rakni!" }
];

/* ── HÁNYADIKOSNAK VALÓ egy pálya: [tól, ig] (a fél a februártól) — a gyereknek csak neki való pályát ajánlunk (a producer, 12-27:
   „elsősnek ne ajánlgassa a játék az írásbeli osztást”). A felső határ (tól) mindig szigorú; az alsó alól csak a pult 💖 ajánlása kivétel.
   Csak az ajánlásra hat, a térképen semmit nem rejt el. */
var SZOL_OSZTALY = {
  "bontas-felmondas": [1, 4], "oszkiv-10": [1, 2], "oszkiv-20": [1.5, 3], "bujocska-ret": [1.5, 3],
  "tizesek": [2, 3], "aprok": [2, 4], "rokon-letra": [2, 4], "szamcsalad": [2, 4], "lepegeto": [2, 4],
  "atlepo": [2.5, 5], "szazas-bujocska": [2.5, 5], "erdo-melye": [2.5, 5], "erdo-szive": [2.5, 6],
  "szorzo-dallam": [2.5, 6], "egy-szam": [2.5, 5], "csengos-lugas": [2.5, 4],
  "osztas-100": [3, 6], "holdfeny-bujocska": [3, 6], "mi-maradt": [3, 6], "vegyes-szorzo": [3, 6],
  "meres-szabo-1": [1.5, 3], "meres-szabo-2": [3, 5], "meres-szabo-3": [4, 6], "meres-szabo-4": [5, 6],
  "meres-bajital-1": [1.5, 3], "meres-bajital-2": [3, 5], "meres-bajital-3": [4, 6], "meres-bajital-4": [5, 6],
  "meres-pekseg-1": [1.5, 3], "meres-pekseg-2": [3, 5], "meres-pekseg-3": [4, 6], "meres-pekseg-4": [5, 6],
  "tuske-bolt": [2, 4], "zsibvasar": [2.5, 4], "fizess-pontosan": [2, 4], "szalag-eloszoba": [2, 4],
  "vasar-3": [3, 5], "vasar-3d": [3, 5], "vasar-4": [4, 6],
  "irasbeli-szorzas": [3, 6], "irasbeli-osztas": [4, 6], "josda-eloszoba": [2, 4], "josda-1em": [3, 5],
  "zaszlofal": [5, 6], "balterem": [5, 6], "kepcsarnok": [5, 6], "kincstar": [5, 6], "ketarcu": [3, 6],
  "kiszallo": [2, 6]
};
var SZOL_KONYVTAR_OSZTALY = [3, 5];   /* 📚 a könyvtár minden pályája (3. osztályos mesék) */
var SZOL_FEJTORO_OSZTALY = 5;         /* 🏔️ ha a fejtörő feladatain nincs osztály */

/* amiről szándékosan nem szólunk: a ház vagy a pálya id-je → miért (a gépi őr olvassa) */
var SZOL_KIHAGY = {
  postafa: "a gyereknek készült levelek maguk jelentkeznek (galamb, láda)",
  dolgozat: "a Posta-kert dolgozatai csak annak szólnak, akinek készültek",
  felveteli: "a Doromboló-hegy még ködben alszik"
};

/* ── HELYEK ÉS JUTALMAK · kell: igaz-e most a mondat (csak olyat ígérünk, ami tényleg megtörténik) · nyit: mi nyílik a koppintásra ── */
var SZOL_HELY = [
  { id: "J1", hol: "utca", kell: szolFelhoNyitva, nyit: szolFelho, szoveg: "A felhőkertben találkozhatsz a többiekkel. Integess nekik!" },
  { id: "J2", hol: "utca", kell: szolFelhoNyitva, nyit: szolFelho, szoveg: "A felhőkertben díszeket is ki lehet tenni. Nézzük meg, mit raktak ki a többiek!" },
  { id: "J3", hol: "utca", kell: function () { return szolSzalonNyitva() && szolFrizura() !== "gondor"; }, nyit: szolSzalon,
    szoveg: "A fodrászatban göndör is lehet a sörényem, vagy más színű. Megnézzük?" },
  { id: "J4", hol: "utca", kell: function () { return szolEbren("utca"); }, nyit: function () { szolOda("utca", function () { szabosagNyit(ufAlak(P()) === "fantasy"); }); },
    szoveg: "A Szabóságban bármit felpróbálhatok. Nézzünk körül!" },
  { id: "J5", hol: "utca", kell: function () { return szolTrukk("ugras") && szolHarmat() >= szolTrukkAr("ugras"); }, nyit: function () { szolBolt("kert"); },
    szoveg: "A Csillagboltban trükköket tanulhatok. Vegyük meg az ugrást!" },
  { id: "J6", hol: "utca", kell: function () { return szolBoltFul("butorok"); }, nyit: function () { szolBolt("butorok"); },
    szoveg: "A Csillagboltban bútor is van. Válasszunk valamit az odúba!" },
  { id: "J7", hol: "utca", kell: function () { return szolGepKell() && szolHarmat() >= FOTO_AR; }, nyit: function () { szolBolt("foto"); },
    szoveg: "A Csillagboltban van egy fotógép. Fényképezd le vele az odúnkat!" },
  { id: "J8", hol: "odu", kell: function () { return szolEbren("foto") && !!(P().foto && P().foto.gep); }, nyit: szolOdu,
    szoveg: "Ha végigmész három pályán, új film kerül a fotógépbe." },
  { id: "J9", hol: "paripantisz", kell: function () { return ppNyitva() && teglaVan(ppTar()) === 0; }, nyit: function () { szolOda("paripantisz", ppNyit); },
    szoveg: "Ha végigmész egy pályán, kapsz egy téglát. Abból építünk Paripantiszon!" },
  { id: "J10", hol: "paripantisz", kell: function () { return ppNyitva() && szolPpJart() && teglaVan(ppTar()) > 0 && !csodaAll(csodaOssz()).mind; },
    nyit: function () { szolOda("paripantisz", function () { ppNyit("ter"); }); }, szoveg: "Paripantiszon mindenki egy közös tornyot épít. Tegyél rá te is egy téglát!" },
  { id: "J11", hol: "kert", kell: function () { var K = tenyKertTar(), m = szolEbren("kert") && K.indult && meglepetesVar(K) && tvkMeglepLathato(K); return !!m && m.tip === "kincs"; }, nyit: szolKert,
    szoveg: "A kertben valami csillog a parton. Nézzük meg, mi az!" },
  { id: "J12", hol: "kert", kell: function () { return szolEbren("kert") && szolHarmat() >= TVK_LOCSOL_AR && tvkSzomjasE(); }, nyit: szolKert,
    szoveg: "A kertben szomjasak a virágok. Egy csepp tündérharmatból esőfelhő lesz!" },
  { id: "J13", napi: 1, kell: function (M) { return !!M && M.tabla === "vilag" && !nyitasHarmatRejtett() && !!szolNapi(); },
    szoveg: "Nézd, hol van a kék csepp a térképen! Ott ma több tündérharmatot kapsz." },
  { id: "J14", hol: "odu", kell: function () { return szolEbren("het") && !nyitasHarmatRejtett() && hetNapIndex(tenyNap()) <= 1; }, nyit: szolOdu,
    szoveg: "Ha négy napon játszol a héten, megtelik a heti kártyád. Három csepp tündérharmat jár érte!" },
  { id: "J15", hol: "odu", kell: function () { var a = kuldVan() && kuldAkt(); return !!a && a.tip !== "haz"; }, nyit: szolOdu,   /* a kisház táblája a kertben áll, nem az odúban */
    szoveg: "A kissárkány kíván valamit. Nézzük meg a tábláját az odúban!" }
];
/* ── AMIRE MÉG GYŰJT · gyujt: { van, ar } vagy null; csak akkor szól, ha már legalább a fele megvan; {n} = a hiányzó ── */
var SZOL_GYUJT = [
  { id: "Gy1", hol: "utca", gyujt: function () { return ufAlak(P()) !== "fantasy" && szolEbren("fodrasz") && !P().szalon.nyitva ? { van: P().csillampor || 0, ar: SZALON_BELEPO_AR } : null; }, nyit: szolUtca,
    szoveg: "Már csak {n} csillámpor kell, és bemehetünk a fodrászatba!" },
  { id: "Gy2", hol: "utca", gyujt: function () { var k = szolEbren("felhokert") && tkKapu(); return k && k.zar ? { van: szolHarmat(), ar: TK_FELOLDAS_AR } : null; }, nyit: szolUtca,
    szoveg: "Már csak {n} csepp tündérharmat kell, és kinyílik előtted a felhőkert!" },
  { id: "Gy3", hol: "utca", gyujt: function () { return szolGepKell() ? { van: szolHarmat(), ar: FOTO_AR } : null; }, nyit: function () { szolBolt("foto"); },
    szoveg: "Már csak {n} csepp tündérharmat kell a fotógéphez. Azzal lefényképezheted az odúnkat!" },
  { id: "Gy4", hol: "utca", gyujt: function () { return szolSzalonNyitva() && szolFrizura() !== "gondor" && !szolGondorKefe() ? { van: szolHarmat(), ar: KEFE_AR } : null; }, nyit: szolSzalon,
    szoveg: "Már csak {n} csepp tündérharmat kell a keféhez, és göndör lesz a sörényem!" },
  { id: "Gy5", hol: "utca", gyujt: function () { return szolTrukk("porges") ? { van: szolHarmat(), ar: szolTrukkAr("porges") } : null; }, nyit: function () { szolBolt("kert"); },
    szoveg: "Már csak {n} csepp tündérharmat kell, és megtanulok pörögni!" }
];

/* ═════ FELTÉTELEK ÉS NYITÓK (a sorok hívják) ═════ */
function szolEbren(id) { return nyitasHely("utca") === null && nyitasHely(id) === null; }   /* az újoncnál csak, ami már kinyílt, és látta is */
function szolHarmat() { return nyitasHarmatRejtett() ? 0 : P().tunderharmat || 0; }           /* 💧 a rejtett zsebet nem emlegetjük */
function szolBarmelyik(fn) { return LENY_SORREND.some(function (k) { var p = mentes.profilok[k]; return !!p && fn(p); }); }   /* a gyerek bármelyik unikornisánál */
function szolPpJart() {
  var r = szolTar(); if (r && r.j.paripantisz) return true;
  return szolBarmelyik(function (p) { return !!(p.bemutatva || {}).paripantisz || +(((p.paripantisz || {}).ep || {}).kapu) > 0; });
}
function szolBoltFul(id) { return szolEbren("utca") && boltFulek().some(function (f) { return f.id === id; }); }
function szolTrukkSor(id) { return KERT_BOLT.filter(function (t) { return t.id === id; })[0]; }
function szolTrukkAr(id) { return szolTrukkSor(id).ar; }
function szolTrukk(id) { return szolBoltFul("kert") && !!szolTrukkSor(id) && !((P().kert || {}).trukkok || {})[id]; }   /* megvehető, és még nincs meg */
function szolGepKell() { return szolBoltFul("foto") && !(P().foto && P().foto.gep); }
function szolSzalonNyitva() { return ufAlak(P()) === "fantasy" ? ufUtcaLatszik() : szolEbren("fodrasz") && !!P().szalon.nyitva; }   /* 🦄 a varázsalaknak saját fodrásza van */
function szolFrizura() { return ((ufAlak(P()) === "fantasy" ? P().fKinezet : P().kinezet) || {}).frizura || "egyenes"; }
function szolGondorKefe() {
  if (ufAlak(P()) === "fantasy") return !!((P().fSzalon || {}).kefek || {}).gondor;
  return !!P().szalon.kefek.gondor || (LENYEK[mentes.leny] || {}).frizura === "gondor";
}
function szolFelhoNyitva() { var k = szolEbren("felhokert") && tkKapu(); return !!k && !!k.nyitva; }
function szolOda(hely, fn) { TERKEP_HOL = { leny: mentes.leny, id: hely }; fn(); }   /* a visszaút a térképre a hely mellé visz, mintha maga ment volna be */
function szolOdu() { szolOda("odu", function () { oduNyit("fomenu"); }); }
function szolKert() { szolOda("kert", kertNyit); }
function szolUtca() { szolOda("utca", utcaNyit); }
function szolBolt(ful) { szolUtca(); if (szolBoltFul(ful)) oduPanelNyit(ful); }
function szolSzalon() { szolOda("utca", function () { if (szolSzalonNyitva()) szalonNyit(ufAlak(P()) === "fantasy"); else utcaNyit(); }); }
function szolFelho() { szolOda("utca", function () { if (szolFelhoNyitva()) tkBelep(); else utcaNyit(); }); }   /* közben bezárhatott */

/* ═════ OSZTÁLY ═════ */
function szolTanev(t) { var d = new Date(t); return d.getFullYear() - (d.getMonth() < 8 ? 1 : 0); }
/* a gyerek osztálya: a pult → az első percben választott (+ az azóta eltelt tanévek) → ha egyik sincs: ameddig a végigvitt pályáival eljutott */
function szolOsztaly() {
  var o = nyitasBeall().osztaly, t = nyitasRekordKeres(mentes.profilok);
  if (!o && t && t.r.o) o = t.r.o + (t.r.t ? Math.max(0, szolTanev(Date.now()) - szolTanev(t.r.t)) : 0);
  if (!o) { o = 1; Object.keys(SZOL_OSZTALY).forEach(function (id) { if (Math.floor(SZOL_OSZTALY[id][0]) > o && nyitasPalyaVolt(id)) o = Math.floor(SZOL_OSZTALY[id][0]); }); }
  return Math.min(6, o);
}
function szolNekiValo(tolIg, kivetel) {
  if (!tolIg) return false;   /* nincs sora: inkább ne ajánljuk (a gépi őr szól érte) */
  var o = szolOsztaly(), ho = new Date().getMonth();
  return tolIg[0] <= o + (ho >= 1 && ho <= 7 ? .5 : 0) && (!!kivetel || o <= tolIg[1]);
}

/* ═════ PÁLYÁK ═════ */
function szolHaz(id) {   /* a pályás ház: { tabla, h } */
  var ki = null;
  Object.keys(HELYEK).forEach(function (t) { HELYEK[t].helyek.forEach(function (h) { if (!ki && h.id === id && (h.cel.palyak || h.cel.regio)) ki = { tabla: t, h: h }; }); });
  return ki;
}
function szolMaVolt(id) { var ma = tenyNap(); return SZOL.ma[id] === ma || szolBarmelyik(function (p) { return tudasUtolso(id, p) === ma; }); }
/* 0: most ne · 1: gyakorolni kell (még nem próbálta, vagy még nem megy) · 2: a producer ajánlja a pulton (💖) */
function szolPalyaKell(pa) {
  if (!pa || pa.egyeni || palyaRejtve(pa) || palyaNemIndulMondat(pa, palyaJelek(pa)) || szolMaVolt(pa.id)) return 0;
  var aj = palyaAjanlott(pa);
  if (!szolNekiValo(pa.regio === "konyvtar" ? SZOL_KONYVTAR_OSZTALY : SZOL_OSZTALY[pa.id], aj)) return 0;
  return aj ? 2 : szolBarmelyik(function (p) { return tudasMegy(pa.id, p); }) ? 0 : 1;
}
/* 📚 a polc és a szerszám-létra sorban halad: Mesekönyv, aztán ha az megvolt, Varázstekercs; a többi fok a könyvtáron belül kínálja magát */
function szolKonyvtar() {
  return PALYAK.filter(function (pa) {
    if (pa.regio !== "konyvtar") return false;
    if (pa.fok === "mese") return true;
    return pa.fok === "tekercs" && PALYAK.some(function (e) { return e.regio === "konyvtar" && e.fok === "mese" && e.polc === pa.polc && e.szerszam === pa.szerszam && nyitasPalyaVolt(e.id); });
  });
}
function szolFejtoroOsztaly(p) { return ftPalyaFeladatok(p).reduce(function (m, id) { return Math.max(m, +FT.feladatok[id].osztaly || 0); }, 0) || SZOL_FEJTORO_OSZTALY; }
function szolFejtoro() {
  if (nyitasLiget("fejtoro") === "alszik") return null;
  var all = ftAllapot().palyak, L = fejtoroPalyak().filter(function (p) { return !(all[p.id] || {}).kesz && !szolMaVolt(p.id) && szolNekiValo([szolFejtoroOsztaly(p), 6]); });
  var a = L.filter(palyaAjanlott)[0], p = a || L[0];
  return p ? { palya: p.id, sulyos: !!a, nyit: function () { fejtoroInditas(p.id); } } : null;
}
/* egy ház ajánlható pályája: előbb a 💖, különben a legkönnyebb, ami még kell (a ház pályái nehézség szerint állnak) */
function szolHazPalya(haz) {
  var H = szolHaz(haz); if (!H || H.h.nincs) return null;
  if (H.h.cel.regio === "fejtoro") return szolFejtoro();
  var L = H.h.cel.regio === "konyvtar" ? szolKonyvtar() : (H.h.cel.palyak || []).map(palyaKeres), jo = null, aj = null;
  L.forEach(function (pa) { var k = szolPalyaKell(pa); if (k === 2 && !aj) aj = pa; else if (k === 1 && !jo) jo = pa; });
  var pa = aj || jo;
  return pa ? { palya: pa.id, sulyos: !!aj, nyit: function () { szolIndit(pa.id); } } : null;
}
function szolIndit(id) {   /* a koppintás pillanatában is indítható-e még (közben a pulton elzárhatták) */
  var pa = palyaKeres(id), nem = !pa || palyaRejtve(pa) ? NYITAS_MONDAT.palyaAlszik : palyaNemIndulMondat(pa, palyaJelek(pa));
  if (nem) mondd(nem); else palyaInditas(id);
}
function szolNapi() {   /* a nap pályája: csak ha neki való, és ma még jár érte a 💧 */
  var id = napiKiemeltId(), pa = id && !napiKiemeltTeljesitve() && palyaKeres(id);
  return pa && !palyaNemIndulMondat(pa, palyaJelek(pa)) && szolNekiValo(SZOL_OSZTALY[id]) ? id : null;
}

/* ═════ MENTÉS ÉS ÁLLAPOT ═════ */
var SZOL = { lap: "", be: false, erkezett: false, hatra: 0, ma: {}, most: null };   /* most: a nyitott buborék { it, tabla, leny } */
function szolTar(letrehoz) {
  if (typeof mentes !== "object" || !mentes || !mentes.profilok) return null;
  var r = null;
  LENY_SORREND.forEach(function (k) { var p = mentes.profilok[k]; if (!r && p && p.szol && typeof p.szol === "object") r = p.szol; });
  if (!r) { if (!letrehoz) return null; r = P().szol = {}; }
  ["h", "j", "m"].forEach(function (k) { if (!r[k] || typeof r[k] !== "object" || Array.isArray(r[k])) r[k] = {}; });
  return r;
}
/* új belépés: más gyerek, vagy új nap (a nyitva hagyott lapon is) */
function szolLap() {
  var lap = (FELHO.uid || (FELHO.offline || {}).uid || "gep") + ":" + tenyNap();
  if (SZOL.lap !== lap) { SZOL.lap = lap; SZOL.be = false; SZOL.erkezett = false; SZOL.hatra = 0; SZOL.ma = {}; SZOL.most = null; }
}
/* a pálya vége hívja (engine-logic.js palyaVege, fejtoro.js ftVege): az MRZS-es átugrott is számít */
function szolPalyaVege(id) { szolLap(); SZOL.ma[id] = tenyNap(); SZOL.hatra--; SZOL.erkezett = true; }
/* új hely, ahol már járt: nem szólunk róla, és a fénye kialszik */
function szolJart(mi) { var r = szolTar(true); if (r && !r.j[mi]) { r.j[mi] = tenyNap(); ment(); } }
function szolPalyaIndul(id) { SZOL_UJ.forEach(function (u) { if (u.palya === id) szolJart(id); else if (u.resz === id && u.kell()) szolJart(u.id); }); }
/* a mutat() hívja: a térképről elment → a buborék ügye lezárult */
function szolKepernyo(id) { if (id !== "kepernyo-fomenu") SZOL.most = null; if (id === "kepernyo-paripantisz" && !PP_PROBA) szolJart("paripantisz"); }

/* ═════ VÁLASZTÁS ═════ */
function szolNapja(datum) { var d = datum.split("-"); return tenyNap(new Date(+d[0], d[1] - 1, +d[2], 12).getTime()); }
/* ennek a gyereknek most új-e (a hallottól függetlenül): négy hétig, ha neki szól, és még nem járt ott */
function szolUjE(u) {
  var kor = tenyNap() - szolNapja(u.nap), r = szolTar(); if (kor < 0 || kor >= SZOL_UJ_NAP) return false;
  if (r && r.j[u.palya || u.id]) return false;
  if (!u.palya && !u.resz) return !!u.kell();
  var pa = palyaKeres(u.palya || u.resz); if (!pa || palyaRejtve(pa) || palyaZarva(pa)) return false;
  return u.resz ? !!u.kell() : !nyitasPalyaVolt(pa.id) && szolNekiValo(SZOL_OSZTALY[pa.id]);
}
function szolUjdonsag() {
  var r = szolTar(), u = SZOL_UJ.filter(function (u) { var pa = palyaKeres(u.palya || u.resz); return !(r && r.h[u.id]) && szolUjE(u) && !(pa && palyaNemIndulMondat(pa, palyaJelek(pa))); })[0];
  if (!u) return null;
  var pid = u.palya || u.resz, hol = pid ? (helyPalyaHol(pid) || {}).hely : u.hely;
  return { id: u.id, fajta: "u", szoveg: u.szoveg, haz: hol, indul: !!pid, nyit: pid ? function () { szolIndit(pid); } : u.nyit };
}
function szolFriss(id) { var r = szolTar(); return !!r && typeof r.m[id] === "number" && tenyNap() - r.m[id] < SZOL_ISMET_NAP; }   /* egy héten belül már mondta */
function szolPalyaAjanl(itt) {
  var L = SZOL_PALYA.filter(function (s) { return s.haz !== itt && !szolFriss(s.id); }).map(function (s) {
    var v = szolHazPalya(s.haz); return v && { id: s.id, fajta: "p", szoveg: s.szoveg, haz: s.haz, indul: true, palya: v.palya, sulyos: v.sulyos, nyit: v.nyit };
  }).filter(Boolean);
  var aj = L.filter(function (x) { return x.sulyos; });   /* 💖 a pulton ajánlott elöl */
  return veletlenElem(aj.length ? aj : L) || null;
}
function szolHelyAjanl(M) {
  var L = SZOL_HELY.filter(function (s) { return !szolFriss(s.id) && s.kell(M); }).map(function (s) {
    if (!s.napi) return { id: s.id, fajta: "h", szoveg: s.szoveg, haz: s.hol, nyit: s.nyit };
    var id = szolNapi(); return { id: s.id, fajta: "h", szoveg: s.szoveg, haz: (helyPalyaHol(id) || {}).hely, indul: true, palya: id, ragyog: odaviszPalyaHely(id), nyit: function () { szolIndit(id); } };
  });
  SZOL_GYUJT.forEach(function (s) {
    var g = !szolFriss(s.id) && s.gyujt(); if (!g || g.van >= g.ar || g.van * 2 < g.ar) return;
    L.push({ id: s.id, fajta: "h", szoveg: s.szoveg.replace("{n}", g.ar - g.van), haz: s.hol, nyit: s.nyit });
  });
  return veletlenElem(L) || null;
}
/* mit mondjon most (vagy null: hallgat) */
function szolValaszt(M) {
  var m = nyitasMenet();   /* 🚪 az újoncnál az első napon, és amelyik nap a bevezető mond valamit, hallgat */
  if (m && (nyitasNap() < 2 || m.r.napok[nyitasNap()] != null)) return null;
  var u = szolUjdonsag(); if (u) return u;
  if (SZOL.hatra > 0) return null;
  var r = szolTar(), itt = TERKEP_HOL && TERKEP_HOL.id, helyJon = !!r && r.f === "p";   /* pálya és nem pálya felváltva; ha az egyikből nincs, a másik */
  return helyJon ? szolHelyAjanl(M) || szolPalyaAjanl(itt) : szolPalyaAjanl(itt) || szolHelyAjanl(M);
}
function szolElhangzott(it) {
  var r = szolTar(true), ma = tenyNap();
  if (it.fajta === "u") r.h[it.id] = ma; else { r.m[it.id] = ma; r.f = it.fajta; }
  SZOL.hatra = veletlen(SZOL_KOZ[0], SZOL_KOZ[1]);
  ment();
}

/* ═════ A TÉRKÉPEN ═════ */
function szolLatszik(M) { return VILAG_M === M && M.svg.isConnected && $("kepernyo-fomenu").classList.contains("aktiv"); }
/* a hely.js hívja minden kirajzolás végén. mas: ma itt már más szólt (bevezető, ébredő ház, vers) — egyszerre csak egy beszél */
function szolErkezik(M, mas) {
  try {
    szolLap(); szolFeny(M);
    var most = SZOL.most;
    if (most && most.tabla === M.tabla && most.leny === mentes.leny && !mas) {   /* újrarajzolás (ablakméret, a felhő friss adata) nyitott buborék alatt: visszakerül, némán */
      setTimeout(function () { if (SZOL.most === most && szolLatszik(M)) szolMutat(M, most.it, true); }, 60);
      return;
    }
    SZOL.most = null;
    if (mas) { SZOL.be = true; SZOL.erkezett = false; return; }
    if (!nyitasMentesKesz() || (SZOL.be && !SZOL.erkezett)) return;
    if (!SZOL.be) tkElokeszit();   /* ☁️ a felhőkert nyitva-e: a háttérben megkérdezi, a következő ajánlásig megjön */
    var it = szolValaszt(M);
    M.szolVar = !!it;   /* 📱 ha szólni fog, a kép maradjon az unikornisnál (hely-tolas.js helyTolKovetkezo) */
    setTimeout(function szoljon(ujra) {
      if (!szolLatszik(M) || M.fut || M.huz || SZOL.most || (SZOL.be && !SZOL.erkezett)) { M.szolVar = false; return; }   /* közben elindult valamerre: most ne, a következő térképnél */
      if (M.svg.style.willChange && !(ujra > 7)) { setTimeout(szoljon, 250, (ujra || 0) + 1); return; }   /* lassú gépen még tart a ráközelítés: megvárja */
      SZOL.be = true; SZOL.erkezett = false;
      if (!it) return;
      szolElhangzott(it);
      var x = M.pos[0], ki = M.tol && (x - 70 < M.nezet[0] || x + 70 > M.nezet[0] + M.nezet[2]);   /* 📱 kilóg a képből: előbb odanéz */
      if (!ki) { szolMutat(M, it); return; }
      helyTolOda(M, x);
      setTimeout(function () { if (szolLatszik(M) && !M.fut && !SZOL.most) szolMutat(M, it); }, HELY_TOL_MS + 80);
    }, nyugiMod() ? 700 : 1300);   /* a ráközelítés után */
  } catch (e) { elnyelt("szol:mondat", e); }
}
function szolCsuk(M) { SZOL.most = null; buborekZar(M.host); try { speechSynthesis.cancel(); } catch (e) { /* csendes: nincs mit elhallgattatni */ } }
function szolMutat(M, it, neman) {
  var H = it.haz && (szolHaz(it.haz) || { tabla: "vilag", h: helyKeres(HELYEK.vilag, it.haz) }), o = { elem: M.uni, szoveg: it.szoveg, indul: it.indul, nema: neman };
  if (H && H.h && H.h.jsKep) { o.kep = H.h.jsKep(H.h, {}, "kesz"); o.kepVb = "-105 -170 210 190"; }
  else if (H && H.h && H.h.kep) o.kepSrc = helyFajl(HELYEK[H.tabla], H.h.kep + "-" + helyKepAllapot(H.h, {}, false));
  o.koppint = function () { SZOL.most = null; hangGomb(); it.nyit(); };
  SZOL.most = { it: it, tabla: M.tabla, leny: mentes.leny };
  buborek(M.host, o);
  if (it.ragyog && !neman) { var hb = M.svg.querySelector('.terkep-hely[data-id="' + it.ragyog + '"] .hb'); if (hb) { hb.classList.add("bemutat-ragyog"); setTimeout(function () { hb.classList.remove("bemutat-ragyog"); }, 6500); } }
  if (!M.szolFigyel) { M.szolFigyel = true; M.host.addEventListener("pointerdown", function (e) { if (SZOL.most && !(e.target.closest && e.target.closest(".kbub"))) szolCsuk(M); }); }   /* máshová koppint: eltűnik */
}
window.addEventListener("resize", function () {   /* a kép átméreteződött: a buborék az unikornissal megy */
  var most = SZOL.most, M = VILAG_M; if (!most || !M) return;
  setTimeout(function () { if (SZOL.most === most && VILAG_M === M && szolLatszik(M)) szolMutat(M, most.it, true); }, 200);
});

/* ── az új hely halvány fénye: a térképen a világ-házán, a közelképen a házán (az út minden szintjén), amíg be nem megy ── */
function szolFenyHol(u, tabla) {
  var c = u.palya || u.resz ? helyPalyaHol(u.palya || u.resz) : { tabla: null, hely: u.hely };
  while (c) { if ((c.tabla || "vilag") === tabla) return c.hely; c = c.tabla ? helyGazda(c.tabla) : null; if (c && c.tabla === "vilag") c = { tabla: null, hely: c.hely }; }
  return null;
}
function szolFeny(M) {
  SZOL_UJ.forEach(function (u) {
    if (u.sajatFeny || !szolUjE(u)) return;
    var id = szolFenyHol(u, M.tabla), h = id && helyKeres(M.H, id), j = M.jel[id] || {}, g = h && M.svg.querySelector('.terkep-hely[data-id="' + id + '"]');
    if (!g || !M.halo.lathato[id] || j.ny || g.querySelector(".szol-feny")) return;   /* ködben alszik, vagy már világít */
    var t = document.createElementNS("http://www.w3.org/2000/svg", "g"), w = M.H.kep.w, m = M.H.kep.h;
    t.innerHTML = '<g class="szol-feny" pointer-events="none" transform="translate(' + (h.x * w).toFixed(1) + " " + (h.y * m).toFixed(1) + ") scale(" + (h.rk || M.H.jk) + ')">' + ltNyHalo(HELY_MAGAS) + "</g>";
    var hb = g.querySelector(".hb"); hb.parentNode.insertBefore(t.firstChild, hb);
  });
}
