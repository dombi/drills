/* ============ 3i6) 🎂 ÉLETKOR, 3–5. LÉPCSŐ — együtt hány évesek, a különbség levétele, kétszer annyi idős (csak számol; 2. kód-kör, 2026-12-27) ============
   Tervlap: terv/kastely-kepcsarnok-tervlap.html 5. pont (✅). A minták az eletkor.js LEPCSO-jában állnak, a közös belépő is az (ELETKOR.feladat / sug / lepesek);
   ez a fájl a három új gondolat szövegét, hibáit és végigvezetését adja. Kifelé: ELETKOR_EGYUTT.
     ③ egyutt: [kik, korok, n] n év múlva (−n: n éve) · egyuttmost: a jövőbeli vagy a régi összegből a mostani
        Fő gondolat: egy év alatt annyival nő, ahányan vannak. A képen az új gyertyák zöldek.
     ④ parok: előbb több lehetséges pár, aztán kiderül a különbség · oszt: [kik, korok, kié a kérdés]
        Fő gondolat: ha leveszem a különbséget, egyforma részek maradnak. A képen a gyertyák előbb a sínen állnak, a korok nem látszanak.
     ⑤ dupla: kétszer annyi, „mint most” · tobbszor: [kik, korok, hányszor annyi] hány év múlva / hány éve · kora: hány éves lesz akkor a kisebb
        Fő gondolat: kétszer annyinál a kisebb éppen annyi éves, amennyi a különbség.
   Egy lépés a végigvezetésben: { l: lapozni kell (cel: meddig) · keres: lapoz, és maga mondja meg, hogy ott van-e · e: ezt a számot várja · kul: a piros gyertyákat számolja ·
     egys: a négyzet alatti szó · hint: ha téved · oszt: hol állnak a gyertyák (0: a sínen, 1: a piros már a tortán, 2: mind a tortán) · mutat: két tévedés után ez az állás · resz: két tévedés után a részek számmal is látszanak · vege } */
var ELETKOR_EGYUTT = (function () {
var SZOR = ["", "egyszer", "kétszer", "háromszor", "négyszer", "ötször"], SZOROS = ["", "", "kétszerese", "háromszorosa", "négyszerese"];
function nev(k, elol) { return ELETKOR.nev(k, elol); }
function nagy(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function ossz(f, t) { return f.most.reduce(function (a, b) { return a + b; }, 0) + f.ki.length * t; }
function kul(f, i) { return f.most[i] - f.most[0]; }
function kulossz(f) { return f.most.reduce(function (a, b) { return a + b - f.most[0]; }, 0); }
function testverek(f) { return f.ki.every(function (k) { return k === "roza" || k === "vince" || k === "hanna"; }); }
/* „Vince 2, Hanna 6 évvel idősebb Rózánál.” · „Hanna 4 évvel idősebb, mint Vince.” */
function kulonbseg(f) { return f.ki.length > 2 ? nev(f.ki[1], 1) + " " + kul(f, 1) + ", " + nev(f.ki[2]) + " " + kul(f, 2) + " évvel idősebb Rózánál." : nev(f.ki[1], 1) + " " + kul(f, 1) + " évvel idősebb, mint " + nev(f.ki[0]) + "."; }

function feladat(f, a) {
  var k0 = f.most[0], k1 = f.most[1], n, h = f.ki.length > 2, kik = h ? "A három testvér" : nagy(nev(f.ki[0])) + " és " + (f.ki[1] ? nev(f.ki[1]) : ""), ek = h ? "éves" : "évesek";
  if (f.fajta === "egyutt" || f.fajta === "egyuttmost") {
    n = Math.abs(a); f.egyutt = true; f.egyseg = "évesek"; f.kie = -1;
    if (f.fajta === "egyutt") { f.cel = a; f.sorok = [kik + " együtt " + ossz(f, 0) + " " + ek + ".", a > 0 ? "Hány évesek lesznek együtt " + n + " év múlva?" : "Hány évesek voltak együtt " + n + " évvel ezelőtt?"]; }
    else { f.t0 = a; f.sorok = [kik + " " + n + (a > 0 ? " év múlva" : " évvel ezelőtt") + " együtt " + ossz(f, a) + " " + ek + " " + (a > 0 ? (h ? "lesz" : "lesznek") : h ? "volt" : "voltak") + ".", "Hány évesek most együtt?"]; }
    f.e = ossz(f, f.cel);
  } else if (f.fajta === "oszt" || f.fajta === "parok") {
    f.oszt = true; f.kie = a; f.e = f.most[a];
    f.sorok = [kik + " együtt " + ossz(f, 0) + " " + ek + ". " + (f.fajta === "parok" ? "Kiderült: " + kulonbseg(f) : kulonbseg(f)), "Hány éves " + nev(f.ki[a]) + "?"];
    if (f.fajta === "parok") f.nyitott = [kik + " együtt " + ossz(f, 0) + " " + ek + ".", "Hány éves lehet " + nev(f.ki[0]) + "? Írj egy lehetőséget!"];
  } else if (f.fajta === "dupla") {
    f.cel = k0 * (a - 1); f.e = f.cel; f.szor = a; f.egyseg = "év múlva";
    f.sorok = [nev(f.ki[0], 1) + " " + k0 + " éves.", "Hány év múlva lesz " + SZOR[a] + " annyi idős, mint most?"];
  } else {
    f.cel = (k1 - k0) / (a - 1) - k0; f.szor = a; n = Math.abs(f.cel);
    var ket = nev(f.ki[0], 1) + " " + k0 + ", " + nev(f.ki[1]) + " " + k1 + " éves.", B = nev(f.ki[1]), A = nev(f.ki[0]);
    if (f.fajta === "kora") { f.kie = 0; f.e = k0 + f.cel; f.sorok = [ket, "Hány éves lesz " + A + ", amikor " + B + " " + SZOR[a] + " annyi idős lesz, mint ő?"]; }
    else { f.kie = -1; f.e = n; f.egyseg = f.cel > 0 ? "év múlva" : "évvel ezelőtt"; f.sorok = [ket, (f.cel > 0 ? "Hány év múlva lesz " : "Hány évvel ezelőtt volt ") + B + " " + SZOR[a] + " annyi idős, mint " + A + "?"]; }
  }
}

/* ═════ 1. tévedés: egy kérdés a gyerek saját válaszához ═════ */
function sug(f, v) { return f.egyutt ? sugEgyutt(f, v) : f.oszt ? sugOszt(f, v) : sugSzor(f, v); }
function sugEgyutt(f, v) {
  var N = f.ki.length, d = f.cel - f.t0, n = Math.abs(d), S0 = ossz(f, f.t0), elore = d > 0, mi = f.szalag ? "rovátka" : "gyertya";
  if (v === S0 - d * N) return f.cel === 0 ? (elore ? "Azóta idősebbek lettek, vagy fiatalabbak?" : "Most idősebbek, vagy fiatalabbak, mint akkor lesznek?") : elore ? "Akkor idősebbek lesznek, vagy fiatalabbak?" : "Akkor idősebbek voltak, vagy fiatalabbak?";
  if (v === S0) return n + (elore ? " év alatt ki lesz idősebb?" : " évvel korábban ki fiatalabb?");
  if (v === S0 + d) return elore ? "Ez csak " + n + " évvel több. Csak egyikük öregszik?" : "Ez csak " + n + " évvel kevesebb. Csak egyikük fiatalabb?";
  if (v === N * n) return elore ? "Ennyi új " + mi + " jön. De hány évesek együtt?" : "Ennyi " + mi + " tűnik el. De hány évesek együtt?";
  return elore ? "Egy év alatt hány új " + mi + " jön? Lapozz egyet!" : "Egy év alatt hány " + mi + " tűnik el? Lapozz vissza egyet!";
}
/* a gyerek tippjéből kirakott korok: a legkisebb kora, ha a kérdezett ennyi idős lenne */
function tippKis(f, v) { return v - kul(f, f.kie); }
function masik(f, v) { return f.most.indexOf(v) >= 0 && f.most.indexOf(v) !== f.kie; }   /* a másik szereplő korát írta be */
function tippJo(f, v) { var a = tippKis(f, v); return a >= 0 && v <= ossz(f, 0) && (f.szalag || a <= 20); }
function sugOszt(f, v) {
  var K = nev(f.ki[f.kie]), a = tippKis(f, v), S = ossz(f, 0), i, m = [];
  if (masik(f, v)) return "Ennyi éves " + nev(f.ki[f.most.indexOf(v)]) + ". És " + K + "?";
  if (v > S) return "Együtt csak " + S + " évesek. Egyikük sem lehet ennyi!";
  if (a > 20 && !f.szalag) return "Ez túl sok: együtt csak " + S + " évesek.";
  if (a < 0) return "Ha " + K + " " + v + " éves, akkor " + nev(f.ki[0]) + " még meg sem született.";
  for (i = 0; i < f.ki.length; i++) if (i !== f.kie) m.push(nev(f.ki[i]) + " " + (a + kul(f, i)));
  return "Ha " + K + " " + v + " éves, akkor " + m.join(", ") + ". Ez együtt " + (a * f.ki.length + kulossz(f)) + ". Sok vagy kevés?";
}
function sugSzor(f, v) {
  var A = nev(f.ki[0]), B = f.ki[1] ? nev(f.ki[1]) : "", kis = f.most[0], elore = f.cel > 0, sz = SZOR[f.szor], akkor = elore ? " lesz akkor " : " volt akkor ";
  if (f.fajta === "dupla") return v === kis + f.cel ? "Ennyi éves lesz akkor " + A + ". De hány év múlva?" : v + " év múlva " + A + " " + (kis + v) + " éves lesz. Ez " + sz + " annyi, mint a " + kis + "?";
  if (f.fajta === "kora") {
    if (v === Math.abs(f.cel)) return "Ennyi év múlva lesz. De hány éves lesz akkor " + A + "?";
    if (v === f.most[1] + f.cel) return "Ennyi éves lesz akkor " + B + ". És " + A + "?";
    return "Amikor " + A + " " + v + " éves, " + B + " " + (v + f.kul) + ". Ez " + sz + " annyi?";
  }
  if (v === kis + f.cel) return "Ennyi éves" + akkor + A + ". De hány " + (elore ? "év múlva?" : "évvel ezelőtt?");
  if (v === f.most[1] + f.cel) return "Ennyi éves" + akkor + B + ". De hány " + (elore ? "év múlva?" : "évvel ezelőtt?");
  if (!elore && v > kis) return "Ennyi évvel ezelőtt " + A + " még meg sem született.";
  if (!elore && v === kis) return v + " évvel ezelőtt született " + A + ", " + B + " pedig " + (f.most[1] - v) + " éves volt. Ez " + sz + " annyi?";
  return v + (elore ? " év múlva " : " évvel ezelőtt ") + A + " " + (elore ? kis + v : kis - v) + ", " + B + " " + (elore ? f.most[1] + v : f.most[1] - v) + " éves" + (elore ? " lesz" : " volt") + ". Ez " + sz + " annyi?";
}

/* ═════ végigvezetés ═════ */
function lepesek(f) { return f.egyutt ? lepEgyutt(f) : f.oszt ? lepOszt(f) : lepSzor(f); }
function lepEgyutt(f) {
  var N = f.ki.length, d = f.cel - f.t0, n = Math.abs(d), elore = d > 0, S0 = ossz(f, f.t0), mi = f.szalag ? "rovátka" : "gyertya", hol = (f.szalag ? "szalag" : "tort") + (elore ? (f.szalag ? "on" : "án") : f.szalag ? "ról" : "áról"), L = [];
  L.push({ l: 1, cel: f.t0 + (elore ? 1 : -1), sz: elore ? "Lapozz egy évet előre! Figyeld, hány új " + mi + " jön!" : "Lapozz egy évet vissza! Figyeld, hány " + mi + " tűnik el!" });
  L.push({ e: N, egys: mi, sz: elore ? "Hány új " + mi + " jött egy év alatt?" : "Hány " + mi + " tűnt el egy év alatt?", hint: elore ? "Nézd végig mindegyiket! Az új " + mi + " zöld." : "Nézd végig mindegyiket! Ami eltűnt, az halvány." });
  if (n > 1) {
    L.push({ l: 1, sz: "Lapozz tovább: összesen " + n + " évet " + (elore ? "előre!" : "vissza!") });
    L.push({ e: N * n, egys: mi, sz: elore ? "Hány új " + mi + " jött összesen?" : "Hány " + mi + " tűnt el összesen?", hint: "Egy " + hol + " " + n + (elore ? " új van. És " + (N > 2 ? "hármon" : "kettőn") : " tűnt el. És " + (N > 2 ? "háromról" : "kettőről")) + " összesen?" });
  }
  L.push({ e: f.e, sz: (f.t0 ? "Akkor" : "Most") + " együtt " + S0 + " évesek" + (f.t0 ? (f.t0 > 0 ? " lesznek" : " voltak") : "") + ". " + (elore ? "Jött " + N * n + " új " : "Eltűnt " + N * n + " ") + mi + ". Hány évesek " + (f.cel === 0 ? "most" : elore ? "lesznek" : "voltak") + " együtt?", hint: elore ? "A " + S0 + " és a " + N * n + " együtt mennyi?" : "Mennyi marad a " + S0 + " évből?" });
  L.push({ vege: 1, sz: N > 2 ? "Add össze otthon három ember korát! Jövőre hárommal több lesz, mert mindenki egy évvel idősebb lesz." : "Add össze a korodat egy barátodéval! Jövőre kettővel több lesz, mert mindketten egy évvel idősebbek lesztek." });
  return L;
}
function lepOszt(f) {
  var N = f.ki.length, D = kulossz(f), S = ossz(f, 0), K = nev(f.ki[f.kie]), sz = f.szalag, L = [];
  L.push({ oszt: 1, e: S - D, egys: sz ? "év" : "gyertya", sz: (N > 2 ? nev(f.ki[1], 1) + " " + kul(f, 1) + ", " + nev(f.ki[2]) + " " + kul(f, 2) + " évvel idősebb: ez a piros az övék." : nev(f.ki[1], 1) + " " + kul(f, 1) + " évvel idősebb: ez a piros az övé.") + " Mennyi sárga marad?", hint: "Összesen " + S + ". Ebből " + D + " a piros. Mennyi a sárga?" });
  L.push({ oszt: 1, mutat: 2, e: f.most[0], egys: sz ? "év" : "gyertya", sz: "Ezt a " + (S - D) + " sárgát egyformán osztjuk el. Mennyi jut egyiküknek?", hint: N > 2 ? "Három egyforma részre osztjuk." : "Két egyforma részre osztjuk." });
  if (f.kie) L.push({ oszt: 2, resz: 1, e: f.e, sz: "Hány éves " + K + "? A piros is az övé.", hint: "A sárga és a piros együtt mennyi?" });
  L.push({ vege: 1, oszt: 2, sz: "Matricákat is így oszthattok el: aki többet kap, előbb megkapja a többletet, a többin egyformán osztoztok." });
  return L;
}
function lepSzor(f) {
  var A = nev(f.ki[0]), elore = f.cel > 0, n = Math.abs(f.cel), sz = SZOR[f.szor], m = f.szor - 1, L = [];
  if (f.fajta === "dupla") {
    L.push({ keres: 1, sz: "Lapozz előre, amíg ugyanannyi zöld gyertya lesz, mint sárga!" });
    L.push({ e: f.e, egys: "év", sz: "Hány év telt el?", hint: "Egy zöld gyertya egy év. Számold meg!" });
    L.push({ vege: 1, sz: "Ha most 10 éves vagy, 10 év múlva leszel kétszer ennyi idős." });
    return L;
  }
  var B = nev(f.ki[1]), BN = nev(f.ki[1], 1), resz = f.szalag ? "a piros részt" : "a piros gyertyákat";
  L.push({ e: f.kul, kul: 1, sz: BN + " mennyivel idősebb, mint " + A + "? Nézd " + resz + "!" });
  L.push({ keres: 1, sz: "Lapozz " + (elore ? "előre" : "vissza") + ", amíg " + (m === 1 ? B + " " + (f.szalag ? "szalagján" : "tortáján") + " ugyanannyi sárga lesz, mint piros!" : "a piros éppen " + SZOR[m] + " annyi lesz, mint a sárga!") });
  L.push(f.fajta === "kora" ? { e: f.e, egys: "éves", sz: "Itt " + B + " " + sz + " annyi idős. Hány éves ekkor " + A + "?", hint: "Számold meg a sárga gyertyákat!" }
    : { e: f.e, egys: "év", sz: "Itt " + B + " " + sz + " annyi idős. Hány évet lapoztál?", hint: nev(f.ki[0], 1) + " most " + f.most[0] + " éves, itt " + (f.most[0] + f.cel) + ". Hány év a kettő között?" });
  L.push({ vege: 1, sz: f.szor === 2 ? "Ha a " + (testverek(f) ? "testvéred" : "barátod") + " 3 évvel idősebb nálad, pont akkor volt kétszer annyi idős, mint te, amikor te 3 éves voltál." : "Egy felnőtt csak egyetlen évben lehet pont " + sz + " annyi idős, mint te." });
  return L;
}
/* a „keres” lépésnél: itt még nem jó, mert… */
function megNem(f, t) {
  var a = f.most[0] + t, m = f.szor - 1;
  if (f.fajta === "dupla") return "Itt " + f.most[0] + " sárga és " + Math.max(0, t) + " zöld gyertya van. Lapozz még!";
  return m === 1 ? "Itt a sárga " + a + ", a piros " + f.kul + ". Lapozz még!" : "Itt a sárga " + a + ", ennek a " + SZOROS[m] + " " + m * a + ". De a piros " + f.kul + ". Lapozz még!";
}
return { feladat: feladat, sug: sug, lepesek: lepesek, megNem: megNem, ossz: ossz, kul: kul, kulossz: kulossz, tippKis: tippKis, tippJo: tippJo, masik: masik };
})();
