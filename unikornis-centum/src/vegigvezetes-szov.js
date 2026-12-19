/* ============ 6j5d1) 🪜 VÉGIGVEZETÉS: A ③–⑤ LÉPCSŐ MONDATAI (Bálterem, 2. kód-kör, 2026-12-19) ============
   Ugyanolyan mondat-csomagot adnak, mint a vegigvezetes.js vzSzov-ja (az hívja őket): vzSzamSzov = ③ számkártyák, vzParSzov = ④–⑤ két helyre
   választunk, vzCsikSzov = ④ csíkok két egyformával. A ④ és az ⑤ közös kérdése (a producer, 12-19): „Hányan gondoltak ugyanarra?” Annyival osztok. */
/* ── ③ számkártyák: a kényes helynél kezdünk ── */
var VZ_HELY = { szazas: ["százas", "a százasok helyére", "a százasok helyén", "a százasokat"], tizes: ["tízes", "a tízesek helyére", "a tízesek helyén", "a tízeseket"], egyes: ["egyes", "az egyesek helyére", "az egyesek helyén", "az egyeseket"] };
function vzSzamSzov(m) {
  var k = m.t.length, D = m.sz[0].v, H = (k > 2 ? ["szazas", "tizes", "egyes"] : ["tizes", "egyes"]).map(function (q) { return VZ_HELY[q]; }), G = m.rend.map(function (p) { return H[p]; });   /* H: ahogy a számban állnak · G: a gondolat sorrendjében */
  var nullas = m.fajta === "nullas", mi = m.fajta === "paros" ? "páros" : "páratlan", jo = function (i) { return m.elsok.indexOf(i) >= 0; }, pl = vzPeld(m);
  return {
    hely: H.map(function (q) { return q[0]; }), tag: G.map(function (q) { return q[0]; }),
    rak: H.map(function (q, i) { return i ? "Mi kerüljön " + q[1] + "? Koppints rá!" : "Rakj ki egy ilyen számot! Koppints arra, ami " + q[1] + " kerül!"; }),
    rossz: function (all, i) {   /* a kirakott példa is legyen jó szám */
      if (all.indexOf(i) >= 0) return "";
      if (nullas) return !all.length && D[i] === "0" ? "0-val nem kezdődhet szám. Válassz mást!" : "";
      if (all.length === k - 1) return jo(i) ? "" : "Így nem lenne " + mi + " a szám. Válassz mást!";
      return jo(i) && !m.elsok.some(function (q) { return q !== i && all.indexOf(q) < 0; }) ? "Így a szám végére nem maradna " + mi + " kártya. Válassz mást!" : "";
    },
    foglalt: "Ezt a kártyát már leraktad, és csak egy van belőle.", egy: "Ez egy ilyen szám. Azt keressük, hány ilyen van összesen.",
    kenyes: "Melyik helyre nem kerülhet akármelyik kártya? Koppints a helyre!", kenyesH: nullas ? "Ide bármelyik kártya kerülhet. Hová nem teheted a 0-t?" : "Ide bármelyik kártya kerülhet. Miről látszik, hogy egy szám " + mi + "?",
    elso: "Itt kezdjük! Hány kártya kerülhet " + G[0][1] + "?", elsoH: nullas ? "A 0 nem kerülhet " + G[0][1] + ". Számold meg a többit!" : "Csak " + mi + " szám kerülhet " + G[0][1] + ". Számold meg ezeket!",
    mind: function (s) { return "Most " + vzAz(s) + " van " + G[0][2] + ". Koppints mindenre, ami " + G[1][1] + " kerülhet! Aztán írd be, hány van!"; },
    tilos: function (s) { return vzNagy(vzAz(s)) + " már a helyén van, és csak egy van belőle."; },
    jos: function (s) { return "Most " + vzAz(s) + " van " + G[0][2] + ". Hány kártya kerülhet " + G[1][1] + "?"; },
    josH: function (s, r) { return vzNagy(vzAz(s)) + " már a helyén van. " + vzNagy(vzAz(r)) + " viszont most jöhet. Koppints mindenre, ami " + G[1][1] + " kerülhet!"; },
    ossz: "Hány ilyen szám van összesen?", plusz: G[0][3] + " és egyetlen oszlopot",
    tobb: [0, 0, k > 2 ? "Most " + vzAz(D[pl[0]]) + " és " + vzAz(D[pl[1]]) + " már a helyén van. Hány kártya kerülhet " + G[2][1] + "?" : ""], tobbH: [0, 0, "Két kártyát már leraktál. Hány maradt?"],
    fuz: ["Egy ilyen szám: minden helyen más kártya", "Kártya " + G[0][1] + ": ", "Egy ilyenhez ennyi " + G[1][0] + ": "],
    elv: "A kényes hellyel kezdtük: " + G[0][1] + " " + m.t[0] + " kártya kerülhet. Minden oszlopban ugyanannyi van, ezért szorzunk.",
    sug: { ossze: "Egy számhoz minden helyre kell kártya. Ha az egyik helyen már áll egy kártya, hány jöhet mellé?", nemesik: "Amit már leraktál, újra leteheted?",
           kenyes: nullas ? "Lehet a 0 a szám elején?" : "Melyik kártya állhat a szám végén, ha a szám " + mi + "?", mas: "Melyik helyre nem kerülhet akármelyik kártya? Kezdd ott!" } };
}

/* ── ④–⑤ két helyre választunk: mindenkit megkérdezünk, aztán: hányan gondoltak ugyanarra? ──
   onm: miért nem önmaga · mi: mit rakott ki · nev: a szín neve után · kop: „Koppints mindre, …” · ket: a felezés oka (④), egyre: miért nincs osztás (⑤)
   nemesik, nemoszt, feloszt, egyforma, mas: a kérdések a saját hibájához (vzOka) */
var VZ_PAR = {
  kez: { hely: ["egyik", "másik"], rak: ["Rakj ki egy kézfogást! Koppints az egyik vendégre!", "Kivel fog kezet? Koppints rá!"], onm: "Önmagával senki nem fog kezet.", mi: "kézfogás", nev: " vendég", elso: "Megkérdezünk mindenkit, kivel fogott kezet. Hány vendéget kérdezünk meg?",
    kop: "akivel kezet fogott", jos: "Hány vendéggel fogott kezet?", ossz: "Hány kézfogásra gondoltak összesen?", tag: ["vendég", "kézfogás"], fuz: ["Egy kézfogás: két vendég", "Vendégek: ", "Egy vendég ennyi kézfogásra gondol: ", "Ugyanarra ennyien gondoltak: "],
    ugyan: "Hányan gondoltak ugyanarra a kézfogásra?", ket: "Minden kézfogásra ketten gondoltak", nemesik: "Önmagával is kezet fog valaki?", nemoszt: "A piros kezet fog a kékkel, a kék a pirossal. Ez hány kézfogás?", mas: "Egy vendég hány másikkal fog kezet? És hányan gondolnak ugyanarra a kézfogásra?" },
  foci: { hely: ["egyik", "másik"], rak: ["Rakj ki egy meccset! Koppints az egyik csapatra!", "Kivel játszik? Koppints rá!"], onm: "Önmaga ellen senki nem játszik.", mi: "meccs", nev: " csapat", elso: "Megkérdezünk minden csapatot, kivel játszott. Hány csapatot kérdezünk meg?",
    kop: "akivel játszott", jos: "Hány meccset játszott?", ossz: "Hány meccsre gondoltak összesen?", tag: ["csapat", "meccs"], fuz: ["Egy meccs: két csapat", "Csapatok: ", "Egy csapat ennyi meccsre gondol: ", "Ugyanarra ennyien gondoltak: "],
    ugyan: "Hány csapat gondolt ugyanarra a meccsre?", ket: "Minden meccsre két csapat gondolt", nemesik: "Önmaga ellen is játszik egy csapat?", nemoszt: "A piros játszik a kékkel, a kék a pirossal. Ez hány meccs?", mas: "Egy csapat hány meccset játszik? És hány csapat gondol ugyanarra a meccsre?" },
  sakk: { hely: ["egyik", "másik"], rak: ["Rakj ki egy játszmát! Koppints az egyik játékosra!", "Kivel játszik? Koppints rá!"], onm: "Önmaga ellen senki nem játszik.", mi: "játszma", nev: " játékos", elso: "Megkérdezünk mindenkit, kivel játszott. Hány játékost kérdezünk meg?",
    kop: "akivel játszott", jos: "Hány játszmája volt?", ossz: "Hány játszmára gondoltak összesen?", tag: ["játékos", "játszma"], fuz: ["Egy játszma: két játékos", "Játékosok: ", "Egy játékos ennyi játszmára gondol: ", "Ugyanarra ennyien gondoltak: "],
    ugyan: "Hányan gondoltak ugyanarra a játszmára?", ket: "Minden játszmára ketten gondoltak", nemesik: "Önmaga ellen is játszik valaki?", nemoszt: "A piros játszik a kékkel, a kék a pirossal. Ez hány játszma?", mas: "Egy játékosnak hány játszmája van? És hányan gondolnak ugyanarra a játszmára?" },
  kendo: { hely: ["egyik", "másik"], rak: ["Válassz két kendőt! Koppints az egyikre!", "Melyik legyen a másik? Koppints rá!"], onm: "Ez a kendő már megvan, és csak egy van belőle.", mi: "kendőpár", nev: " kendő", elso: "Minden kendőhöz megkeressük, mi kerülhet mellé. Hány kendő van?",
    kop: "ami mellé kerülhet", jos: "Hány másik kendő kerülhet mellé?", ossz: "Hány kártya lesz a táblán összesen?", tag: ["kendő", "pár"], fuz: ["Egy lehetőség: két kendő", "Kendők: ", "Egy kendő mellé ennyi másik kerülhet: ", "Ugyanaz ennyi kártyán van: "],
    ugyan: "Hány kártyán van ugyanez a két kendő?", ket: "Minden kendőpár két kártyán van rajta", nemesik: "Kiveheted kétszer ugyanazt a kendőt?", nemoszt: "Piros és kék, vagy kék és piros: ez két különböző kendőpár?", mas: "Egy kendő mellé hány másik kerülhet? És hányszor számoltad ugyanazt a kendőpárt?" },
  atlo: { hely: ["egyik", "másik"], rak: ["Húzz meg egy átlót! Koppints az egyik csúcsra!", "Hová húzzuk? Koppints egy nem szomszédos csúcsra!"], onm: "Önmagához és a két szomszédjához nem megy átló.", mi: "átló", nev: " csúcs", elso: "Minden csúcsnál megszámoljuk, hány átló indul onnan. Hány csúcs van?",
    kop: "ahová átló megy", jos: "Hány átló indul innen?", josH: "Önmagához és a két szomszédjához nem megy átló. Koppints mindre, ahová megy!", ossz: "Hány átlót számoltunk így összesen?", tag: ["csúcs", "átló"], fuz: ["Egy átló: két nem szomszédos csúcs", "Csúcsok: ", "Egy csúcsból ennyi átló indul: ", "Ugyanaz az átló ennyi csúcsnál: "],
    ugyan: "Hány csúcsnál számoltuk meg ugyanazt az átlót?", ket: "Minden átlót két csúcsnál számoltunk meg", nemesik: "Önmagához is húzol vonalat? És a szomszédjához?", nemoszt: "Egy átlónak két vége van. Hányszor számoltad meg?", mas: "Egy csúcsból hány átló indul? És hány csúcsnál számolod meg ugyanazt az átlót?" },
  orseg: { hely: ["egyik", "másik"], rak: ["Válassz két őrt! Koppints az egyikre!", "Ki legyen a másik? Koppints rá!"], onm: "Önmagával senki nem lehet párban.", mi: "őrpár", nev: " gyerek", elso: "Megkérdezünk mindenkit, kivel őrködhet. Hány gyereket kérdezünk meg?",
    kop: "akivel őrködhet", jos: "Hány gyerekkel őrködhet?", ossz: "Hány párra gondoltak összesen?", tag: ["gyerek", "pár"], fuz: ["Egy lehetőség: két őr", "Gyerekek: ", "Egy gyerek ennyi párra gondol: ", "Ugyanarra ennyien gondoltak: "],
    ugyan: "Hányan gondoltak ugyanarra a párra?", ket: "Minden párra ketten gondoltak", nemesik: "Lehet valaki önmaga párja?", nemoszt: "A piros őrködik a kékkel, vagy a kék a pirossal. Ez két különböző őrpár?", mas: "Egy gyerek hány másikkal őrködhet? És hányan gondolnak ugyanarra a párra?" },
  ajandek: { hely: ["aki adja", "aki kapja"], rak: ["Rakj ki egy ajándékozást! Koppints arra, aki adja!", "Ki kapja? Koppints rá!"], onm: "Önmagának senki nem ad ajándékot.", mi: "ajándék", nev: " gyerek", elso: "Megkérdezünk mindenkit, kinek ad ajándékot. Hány gyereket kérdezünk meg?",
    kop: "akinek ajándékot ad", jos: "Hány ajándékot ad?", ossz: "Hány ajándékra gondoltak összesen?", tag: ["gyerek", "ajándék"], fuz: ["Egy ajándék: ki adja, és ki kapja", "Gyerekek: ", "Egy gyerek ennyi ajándékot ad: ", "Egy ajándékra ennyien gondoltak: "],
    ugyan: "A piros ad a kéknek, és a kék ad a pirosnak. Egy ilyen ajándékra hányan gondoltak?", ugyanH: "Ez két külön ajándék: az egyiket a piros adja, a másikat a kék. Az egyikre hányan gondoltak?", egyre: "Minden ajándékra csak egy gyerek gondolt: aki adja.", nemesik: "Önmagának is ad valaki ajándékot?", feloszt: "A piros ad a kéknek, és a kék is ad a pirosnak. Hány ajándék ez?", mas: "Egy gyerek hány ajándékot ad?" },
  kapitany: { hely: ["kapitány", "helyettes"], rak: ["Válassz egy kapitányt! Koppints rá!", "Ki legyen a helyettes? Koppints rá!"], onm: "Ő már kapitány, nem lehet a helyettes is.", mi: "lehetőség", nev: " gyerek", elso: "Hányan lehetnek kapitányok?", most: " a kapitány. ",
    kop: "aki helyettes lehet", jos: "Hányan lehetnek helyettesek?", ossz: "Hány kártya lesz a táblán összesen?", tag: ["kapitány", "helyettes"], fuz: ["Egy lehetőség: egy kapitány és egy helyettes", "Kapitányok: ", "Egy kapitányhoz ennyi helyettes: ", "Ugyanaz ennyi kártyán van: "],
    ugyan: "A csillagos fokon a kapitány áll. Hány kártyán a piros a kapitány, és a kék a helyettes?", ugyanH: "A másik kártyán a kék a kapitány. Az egy másik lehetőség. Hány kártyán áll a piros a csillagos fokon?", egyre: "Ha a kapitány és a helyettes helyet cserél, az egy másik lehetőség.", nemesik: "Lehet valaki kapitány és helyettes is?", feloszt: "Ha a kapitány és a helyettes helyet cserél, ugyanaz marad?", mas: "Hányan lehetnek kapitányok? És ha ő már megvan, hányan lehetnek helyettesek?" },
  tanc: { hely: ["lány", "fiú"], rak: ["Rakj ki egy táncpárt! Koppints egy lányra!", "Ki táncol vele? Koppints egy fiúra!"], onm: "", mi: "táncpár", nev: " lány", elso: "Csak a lányokat kérdezzük meg, kivel táncolhatnak. Hány lány van?",
    kop: "akivel táncolhat", jos: "Hány fiúval táncolhat?", josH: "Bármelyik fiúval táncolhat. Koppints mindenkire!", ossz: "Hány párra gondoltak a lányok összesen?", tag: ["lány", "fiú"], fuz: ["Egy táncpár: egy lány és egy fiú", "Lányok: ", "Egy lány ennyi párra gondol: ", "Egy párra ennyien gondoltak: "],
    ugyan: "Nézd ezt a párt! Hány lány gondolt rá?", ugyanH: "Minden párban csak egy lány van. Hány lány gondolt erre a párra?", egyre: "Csak a lányokat kérdeztük, ezért minden párra egy lány gondolt.", feloszt: "Csak a lányokat kérdezed végig. Számolsz így kétszer egy párt?", mas: "Egy lány hány fiúval táncolhat? És hány lány van?" },
  gomboc: { hely: ["egyik", "másik"], rak: ["Kezdjük két különböző ízzel! Koppints az egyikre!", "Mi legyen a másik gombóc? Koppints rá!"], onm: "Most két különböző ízt keresünk. Az egyformák a végén jönnek.", mi: "fagyi", nev: " gombóc", elso: "Minden ízhez megkeressük, mi kerülhet mellé. Hány íz van?",
    kop: "ami mellé kerülhet, de más íz", jos: "Hány másik íz kerülhet mellé?", ossz: "Hány kártya lesz a táblán összesen?", tag: ["íz", "másik íz"], fuz: ["Egy fagyi: két gombóc", "Ízek: ", "Egy íz mellé ennyi másik kerülhet: ", "Ugyanaz ennyi kártyán van: ", "Egyforma gombócok: "],
    ugyan: "Hány kártyán van ugyanez a fagyi?", ket: "Minden ilyen fagyi két kártyán van rajta", egyforma: "És ha mind a két gombóc ugyanolyan?", nemoszt: "Csoki és eper, vagy eper és csoki: ez két különböző fagyi?", mas: "Számold meg előbb a két különböző ízű fagyikat! Utána jöhetnek az egyformák." }
};
function vzParSzov(m) {
  var c = VZ_PAR[m.fajta], n = m.t[0], k = m.t[1], mindre = /bab|gyalog|mez|fiu/.test(m.sz[1].m) ? "mindenkire" : "mindre", most = function (s) { return "Most " + vzAz(s) + (c.most || c.nev + " jön. "); };
  return {
    hely: c.hely, rak: c.rak, foglalt: c.onm + " Válassz mást!", egy: "Ez egy " + c.mi + ". Azt keressük, hány ilyen van összesen.", elso: c.elso, elsoH: "Számold meg a képen, hány van!",
    mind: function (s) { return most(s) + "Koppints " + mindre + ", " + c.kop + "! Aztán írd be, hány van!"; }, tilos: function () { return c.onm; },
    jos: function (s) { return most(s) + c.jos; }, josH: function (s, r) { return c.josH || c.onm + " " + vzNagy(vzAz(r)) + " viszont most jó. Koppints " + mindre + ", " + c.kop + "!"; },
    ossz: c.ossz, plusz: "a fölső sort és egyetlen oszlopot", tag: c.tag, tobb: [], tobbH: [], fuz: c.fuz,
    ugyan: (m.oszt > 1 ? "Nézd a két kiemelt kártyát! " : "") + c.ugyan, ugyanH: c.ugyanH || "Mind a két kiemelt kártya ugyanazt mutatja. Számold meg őket!",
    vegso: c.ket + ". Ami kétszer volt, elhalványult. Hány " + c.mi + (m.plusz ? " van két különböző ízből" : " van valójában") + "? Írd fel a műveletet is!",
    vegsoH: "A táblán " + n * k + " kártya volt, és mindegyik kétszer szerepelt. Hány marad? Írd fel a műveletet is!",
    kulon: "És hány olyan fagyi van, ahol a két gombóc egyforma?", kulonH: "Csoki és csoki az egyik. Melyik ízből lehet még két egyforma?", vegso2: "Hány fagyi van összesen? A műveletben a különbözők és az egyformák is legyenek benne!",
    elv: m.oszt === 1 ? c.egyre + " Ezért nem osztunk kettővel." : c.ket + ", ezért osztunk kettővel." + (m.plusz ? " Az egyformák csak egyszer vannak, azokat külön adjuk hozzá." : ""),
    sug: { ossze: c.mas, nemesik: c.nemesik || c.mas, nemoszt: c.nemoszt, feloszt: c.feloszt, egyforma: c.egyforma, mas: c.mas } };
}

/* ── ④ csíkok, köztük két egyforma: előbb megszámozzuk a kettőt, a végén lekerül róluk a szám ── */
function vzCsikSzov(m) {
  var N = m.sz[0].nev, ket = "a két " + m.ket + " csík";
  return {
    hely: ["1.", "2.", "3.", "4."], foglalt: "Ezt a csíkot már leraktad. Válassz mást!", egy: "Ez egy kirakás. " + vzNagy(ket) + "ot most megszámoztuk. Előbb így számoljuk össze a kirakásokat!",
    rak: ["Rakj ki egy zászlót! Koppints arra, ami legfölülre kerül!", "Mi legyen a második csík? Koppints rá!", "Mi legyen a harmadik csík? Koppints rá!", "Mi legyen legalul? Koppints rá!"],
    elso: "Hány csík kerülhet legfölülre?", elsoH: "Bármelyik csík lehet legfölül. Számold meg őket!",
    mind: function (s) { return "Most " + vzAz(s) + " van legfölül. Koppints mindre, ami alá kerülhet! Aztán írd be, hány van!"; }, tilos: function (s) { return vzNagy(vzAz(s)) + " már a helyén van."; },
    jos: function (s) { return "Most " + vzAz(s) + " van legfölül. Hány csík kerülhet alá?"; }, josH: function (s, r) { return vzNagy(vzAz(s)) + " már a helyén van. " + vzNagy(vzAz(r)) + " viszont most jöhet. Koppints mindre, ami lehet!"; },
    ossz: "Hány kirakás van összesen?", plusz: "a legfölső csíkokat és egyetlen oszlopot", tag: ["első", "második", "harmadik", "negyedik"],
    tobb: [0, 0, "Most " + vzAz(N[0]) + " van legfölül, alatta " + vzAz(N[1]) + ". Hány csík lehet a harmadik?", "Már három csík a helyén van. Hány maradt legalulra?"], tobbH: [0, 0, "Két csíkot már leraktál. Hány maradt?", "Három csíkot már leraktál. Hány maradt?"],
    fuz: ["Egy kirakás: melyik csík hányadik", "Legfölső csíkok: ", "Egy legfölsőhöz ennyi második: ", "Ugyanaz a zászló ennyiszer: "],
    ugyan: "Most levesszük a számokat. " + vzNagy(ket) + " helyet cserélt. Hány kirakásból lesz ugyanez a zászló?", ugyanH: "Nézd a két zászlót! Szám nélkül látszik, hogy " + ket + " helyet cserélt?",
    vegso: "Minden zászlót kétszer számoltunk. Hányféle zászló van valójában? Írd fel a műveletet is!", vegsoH: "24 kirakás volt, és minden zászló kétszer szerepelt. Hány marad? Írd fel a műveletet is!",
    elv: vzNagy(ket) + " egyforma, ezért minden zászlót kétszer számoltunk. Ezért osztunk kettővel.",
    sug: { ossze: "Egy zászlóhoz mind a négy csík kell. Egy legfölsőhöz hány második jöhet?", nemesik: "Amit már leraktál, újra leteheted?", sok: "Hány csíkból áll a zászló?", nemoszt: "Ha " + ket + " helyet cserél, más lesz a zászló?", mas: "Ha " + ket + " különböző lenne, hány kirakás lenne? És így hányszor számolod ugyanazt a zászlót?" } };
}
