/* ============ 3i6) 🎂 ÉLETKOR, 3–5. LÉPCSŐ — együtt hány évesek, a különbség levétele, kétszer annyi idős (csak számol; 2. kód-kör, 2026-12-27) ============
   Tervlap: terv/kastely-kepcsarnok-tervlap.html 5. pont (✅). A minták az eletkor.js LEPCSO-jában állnak, a közös belépő is az (ELETKOR.feladat / sug / lepesek);
   ez a fájl a három új gondolat szövegét, hibáit és végigvezetését adja. Kifelé: ELETKOR_EGYUTT.
     ③ egyutt: [kik, korok, n] n év múlva (−n: n éve) · egyuttmost: a jövőbeli vagy a régi összegből a mostani
        Fő gondolat: egy év alatt annyival nő, ahányan vannak. A képen az új gyertyák zöldek.
     ④ parok: előbb több lehetséges pár, aztán kiderül a különbség · oszt: [kik, korok, kié a kérdés]
        Fő gondolat: próbálgatni jó, mert minden sor megmutatja, merre menjek tovább. A TÁBLÁZAT egy sora: a gyerek beírja az egyik kort, a másik magától kijön (sugOszt, sorKul).
        osszeg (⑨): a mostani korokból a jövőbeli összeg
     ⑤ szulo: [kik, [0, hány éves volt, amikor a kisebb született]], az élő példa · dupla: kétszer annyi, „mint most” · tobbszor: [kik, korok, 2] hány év múlva / hány éve · kora: hány éves lesz akkor a kisebb
        Az állítás (SZABALYOK 12.; a producer, 12-29): ahány éves a nagyobbik volt a kisebbik születésekor, az az ELŐNYE, és soha nem változik, mert egyszerre öregszenek.
        Kétszer annyi akkor, amikor a kisebbik is megélt annyi évet, amennyi az előny (két egyforma rész). A „korkülönbség” szó nem hangzik el.
     ⑧ ugyanez háromszor, négyszer, ötször annyival (doboz): a keresett évből indul. A kisebb kora egy doboz, a nagyobbé három ugyanilyen (lepDoboz)
        Az állítás: háromszor annyi akkor, amikor a kisebbik az előny felét élte meg (négyszer: a harmadát, ötször: a negyedét). Piros dobozok: az előny
     szamos: ahol felnőtt is van (a kétszer annyinál is), a feladat képe két torta a mostani koruk számgyertyájával (a szalagon a mostani arány látszott, és félrevitt; a producer, 12-28)
   Egy lépés a végigvezetésben: { l: lapozni kell (cel: meddig) · e: ezt a számot várja · kul: a piros gyertyákat számolja ·
     egys: a négyzet alatti szó · hint: ha téved · vege }; az ⑤ táblázatában t: melyik évet mutatja a szalag · elozo: a már ismert sor · sor: [felirat, a kisebb, a nagyobb]; „?”: ide ír (egy szám: a két oszlop közepén) · szam: a szalag részein a szám is látszik · dob: a ⑧ dobozai: [mi áll bennük, honnan tart a kapocs (1: a pirosak, 0: mind), a felirata, lüktet-e a piros] */
var ELETKOR_EGYUTT = (function () {
var SZOR = ["", "egyszer", "kétszer", "háromszor", "négyszer", "ötször"], RESZ = ["", "egy", "két", "három", "négy", "öt"], NEK = { roza: "Rózának", vince: "Vincének", hanna: "Hannának", luca: "Lucának", aron: "Áronnak" };
function nev(k, elol) { return ELETKOR.nev(k, elol); }
function nagy(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function ossz(f, t) { return f.most.reduce(function (a, b) { return a + b; }, 0) + f.ki.length * t; }
function kul(f, i) { return f.most[i] - f.most[0]; }
/* „Hanna 4 évvel idősebb, mint Vince.” */
function kulonbseg(f) { return nev(f.ki[1], 1) + " " + kul(f, 1) + " évvel idősebb, mint " + nev(f.ki[0]) + "."; }

function feladat(f, a) {
  var k0 = f.most[0], k1 = f.most[1], n, h = f.ki.length > 2, kik = h ? "A három testvér" : nagy(nev(f.ki[0])) + " és " + (f.ki[1] ? nev(f.ki[1]) : ""), ek = h ? "éves" : "évesek";
  if (f.gon === 3) {
    n = Math.abs(a); f.egyutt = true; f.egyseg = "évesek"; f.kie = -1;
    if (f.fajta === "osszeg") { f.cel = a; f.sorok = [nev(f.ki[0], 1) + " " + k0 + ", " + nev(f.ki[1]) + " " + k1 + " éves.", "Hány évesek lesznek együtt " + n + " év múlva?"]; }
    else if (f.fajta === "egyutt") { f.cel = a; f.sorok = [kik + " együtt " + ossz(f, 0) + " " + ek + ".", a > 0 ? "Hány évesek lesznek együtt " + n + " év múlva?" : "Hány évesek voltak együtt " + n + " évvel ezelőtt?"]; }
    else { f.t0 = a; f.sorok = [kik + " " + n + (a > 0 ? " év múlva" : " évvel ezelőtt") + " együtt " + ossz(f, a) + " " + ek + " " + (a > 0 ? (h ? "lesz" : "lesznek") : h ? "volt" : "voltak") + ".", "Hány évesek most együtt?"]; }
    f.e = ossz(f, f.cel);
  } else if (f.fajta === "oszt" || f.fajta === "parok") {
    f.oszt = true; f.kie = a; f.e = f.most[a];
    f.sorok = [kik + " együtt " + ossz(f, 0) + " " + ek + ". " + (f.fajta === "parok" ? "Kiderült: " + kulonbseg(f) : kulonbseg(f)), "Hány éves " + nev(f.ki[a]) + "?"];
    if (f.fajta === "parok") f.nyitott = [kik + " együtt " + ossz(f, 0) + " " + ek + ".", "Hány éves lehet " + nev(f.ki[0]) + "? Írj egy lehetőséget!"];
  } else if (f.fajta === "szulo") {
    f.cel = k1; f.kie = 1; f.e = 2 * k1; f.szor = 2;
    f.sorok = [(f.ki[1] === "anyu" ? nev(f.ki[0], 1) + " anyukája " : nev(f.ki[1], 1) + " ") + k1 + " éves volt, amikor " + nev(f.ki[0]) + " született.", "Hány éves lesz, amikor " + nev(f.ki[0]) + " is " + k1 + " éves?"];
  } else if (f.fajta === "dupla") {
    f.cel = k0 * (a - 1); f.e = f.cel; f.szor = a; f.egyseg = "év múlva";
    f.sorok = [nev(f.ki[0], 1) + " " + k0 + " éves.", "Hány év múlva lesz " + SZOR[a] + " annyi idős, mint most?"];
  } else {
    f.cel = (k1 - k0) / (a - 1) - k0; f.szor = a; n = Math.abs(f.cel);
    f.doboz = a > 2; f.szamos = f.szalag; f.szalag = false;
    var ket = nev(f.ki[0], 1) + " " + k0 + ", " + nev(f.ki[1]) + " " + k1 + " éves.", B = nev(f.ki[1]), A = nev(f.ki[0]);
    if (f.fajta === "kora") { f.kie = 0; f.e = k0 + f.cel; f.sorok = [ket, "Hány éves lesz " + A + ", amikor " + B + " " + SZOR[a] + " annyi idős lesz, mint ő?"]; }
    else { f.kie = -1; f.e = n; f.egyseg = f.cel > 0 ? "év múlva" : "évvel ezelőtt"; f.sorok = [ket, (f.cel > 0 ? "Hány év múlva lesz " : "Hány évvel ezelőtt volt ") + B + " " + SZOR[a] + " annyi idős, mint " + A + "?"]; }
  }
}

/* ═════ 1. tévedés: egy kérdés a gyerek saját válaszához ═════ */
function sug(f, v, merre) { return f.egyutt ? sugEgyutt(f, v) : f.oszt ? sugOszt(f, v, merre) : sugSzor(f, v); }
function sugEgyutt(f, v) {
  var N = f.ki.length, d = f.cel - f.t0, n = Math.abs(d), S0 = ossz(f, f.t0), elore = d > 0, mi = f.szalag ? "rovátka" : "gyertya";
  if (v === S0 - d * N) return f.cel === 0 ? (elore ? "Azóta idősebbek lettek, vagy fiatalabbak?" : "Most idősebbek, vagy fiatalabbak, mint akkor lesznek?") : elore ? "Akkor idősebbek lesznek, vagy fiatalabbak?" : "Akkor idősebbek voltak, vagy fiatalabbak?";
  if (v === S0) return n + (elore ? " év alatt ki lesz idősebb?" : " évvel korábban ki fiatalabb?");
  if (v === S0 + d) return elore ? "Ez csak " + n + " évvel több. Csak egyikük öregszik?" : "Ez csak " + n + " évvel kevesebb. Csak egyikük fiatalabb?";
  if (v === N * n) return elore ? "Ennyi új " + mi + " jön. De hány évesek együtt?" : "Ennyi " + mi + " tűnik el. De hány évesek együtt?";
  return elore ? "Egy év alatt hány új " + mi + " jön? Lapozz egyet!" : "Egy év alatt hány " + mi + " tűnik el? Lapozz vissza egyet!";
}
/* ④ a táblázat egy sora: a gyerek v-t írt a kérdezett oszlopába. k: így mennyivel idősebb a nagyobb. merre: a 2. tévedéstől vagy a „Segíts!” után azt is megmondja, merre próbálkozzon */
function sorKul(f, v) { return (ossz(f, 0) - 2 * v) * (f.kie ? -1 : 1); }
/* a mondat a BEÍRT SZÁMOKRÓL szól, ezért „Így … lenne”: az „Itt Róza az idősebb” a feladat ellentétének hangzott (a producer, 2026-12-27) */
function sugOszt(f, v, merre) {
  var S = ossz(f, 0), k = sorKul(f, v), d = f.kul, A = nev(f.ki[0]), B = nev(f.ki[1]), t;
  if (v > S) return "Együtt csak " + S + " évesek. Írj kisebbet!";
  if (k < 0) t = "Így " + A + " lenne az idősebb. De " + B + " az idősebb" + (merre ? "!" : ", neki kell a nagyobb szám!");
  else if (k === 0) t = "Így egyidősek lennének. De " + B + " " + d + " évvel idősebb!";
  else t = "Így " + B + " " + (k < d ? "csak " : "") + k + " évvel lenne idősebb. " + d + " kell.";
  return t + (merre ? " Írj " + NEK[f.ki[f.kie]] + ((k < d) === !!f.kie ? " nagyobb" : " kisebb") + " számot!" : k < 0 ? "" : " Próbálj másikat!");
}
function sugSzor(f, v) {
  var A = nev(f.ki[0]), B = f.ki[1] ? nev(f.ki[1]) : "", kis = f.most[0], elore = f.cel > 0, sz = SZOR[f.szor], akkor = elore ? " lesz akkor " : " volt akkor ";
  if (f.fajta === "szulo") return v === f.kul ? "Ennyi éves volt, amikor " + A + " született. És amikor " + A + " is " + f.kul + " éves?" : "Amíg " + A + " " + f.kul + " évet öregszik, mennyit öregszik " + B + "?";
  if (f.fajta === "dupla") return v === kis + f.cel ? "Ennyi éves lesz akkor " + A + ". De hány év múlva?" : v + " év múlva " + A + " " + (kis + v) + " éves lesz. Ez " + sz + " annyi, mint " + ekA(kis) + "?";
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

/* ⑤: a gyerek válasza melyik évet jelenti (a kép odaáll, hogy lássa, amit mondott); null: a kérdés másról szól */
function tippEv(f, v) {
  var k = f.most[0];
  if (f.fajta === "szulo" || v === k + f.cel && f.fajta !== "kora" || f.ki[1] && v === f.most[1] + f.cel || f.fajta === "kora" && v === Math.abs(f.cel)) return null;
  return f.fajta === "kora" ? v - k : f.cel > 0 ? v : v > k ? null : -v;
}

/* ═════ végigvezetés ═════ */
function lepesek(f) { return f.egyutt ? lepEgyutt(f) : f.doboz ? lepDoboz(f) : lepSzor(f); }   /* a ④ nem kérdésekkel vezet végig, hanem a táblázattal (tortaasztal.js) */
function lepEgyutt(f) {
  var N = f.ki.length, d = f.cel - f.t0, n = Math.abs(d), elore = d > 0, S0 = ossz(f, f.t0), mi = f.szalag ? "rovátka" : "gyertya", hol = (f.szalag ? "szalag" : "tort") + (elore ? (f.szalag ? "on" : "án") : f.szalag ? "ról" : "áról"), L = [];
  if (f.fajta === "osszeg") L.push({ e: S0, egys: "évesek", sz: "Hány évesek most együtt?", hint: f.most.join(" meg ") + " mennyi?" });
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
/* a végigvezetés záró mondata maga az állítás (SZABALYOK-mini-vilag.md 12.) */
var RESZET = ["", "", "", "felét", "harmadát", "negyedét"];
function allitas(f) {
  var A = nev(f.ki[0]), B = nev(f.ki[1]), igy = f.cel > 0 ? "lesz" : "volt";
  return f.szor > 2 ? "Akkor " + igy + " így, amikor " + A + " megélte " + B + " előnyének a " + RESZET[f.szor] + "."
    : nev(f.ki[1], 1) + " akkor " + igy + " kétszer annyi idős, mint " + A + ", amikor " + A + " is megélt annyi évet, amennyi " + B + " előnye.";
}
/* ⑤: három kérdés egy táblázatban, a születéstől indulva: mennyi az előny → mikor egyforma a két rész (ezt a gyerek mondja ki) → hány év múlva. A sorok maguktól gyűlnek, a szalag a kérdezett évre áll */
function lepSzor(f) {
  var A = nev(f.ki[0]), AN = nev(f.ki[0], 1), k = f.most[0], d = f.kul, elore = f.cel > 0, n = Math.abs(f.cel), L = [], a = f.szor, sz = SZOR[a];
  if (f.fajta === "dupla") {
    L.push({ t: 0, elozo: ["most", k], sor: [sz + " annyi", "?"], e: a * k, sz: AN + " most " + k + " éves. " + nagy(sz) + " " + k + " az mennyi?", hint: k + (a > 2 ? " meg " + k : "") + " meg még " + k + " mennyi?" });
    L.push({ t: f.cel, sor: ["hány év múlva?", "?"], e: f.e, sz: AN + " most " + k + " éves. Hány év múlva lesz " + a * k + "?", hint: "Most " + k + ", akkor " + a * k + ". Hány év telik el közben?" });
    L.push({ vege: 1, szam: 1, t: f.cel, sz: a > 2 ? "Igaz! " + f.e + " év múlva " + A + " " + a * k + " éves lesz. " + ekA(a * k, 1) + " " + sz + " annyi, mint " + ekA(k) + "." : "Igaz! Ha most 10 éves vagy, 10 év múlva leszel kétszer ennyi idős." });
    return L;
  }
  var B = nev(f.ki[1]), BN = nev(f.ki[1], 1), szul = "amikor " + A + " született", akkor = "amikor " + A + " " + d + " éves", ketszer = d + " és " + 2 * d + ": ez kétszer annyi!";
  if (f.fajta === "szulo") {
    L.push({ t: 0, elozo: [szul, 0, d], sor: ["ennyit öregszenek", d, "?"], e: d, sz: BN + " " + d + " év előnnyel indult. Amíg " + A + " " + d + " évet öregszik, hány évet öregszik " + B + "?", hint: "Mindenki egyszerre öregszik. Ha " + A + " " + d + " évet, akkor " + B + " is." });
    L.push({ t: d, sor: [akkor, d, "?"], e: f.e, sz: BN + " " + d + " éves volt, és eltelt " + d + " év. Hány éves lett?", hint: d + " meg még " + d + " mennyi?" });
    L.push({ vege: 1, szam: 1, t: d, sz: "Igaz! " + allitas(f) });
    return L;
  }
  L.push({ t: -k, elozo: ["most", k, f.most[1]], sor: [szul, 0, "?"], e: d, sz: "Hány éves volt " + B + ", amikor " + A + " született?", hint: AN + " most " + k + " éves. " + k + " évvel ezelőtt " + B + " is " + k + " évvel volt fiatalabb." });
  L.push({ t: f.cel, sor: ["két egyforma rész", "?", ""], tele: ["két egyforma rész", d, 2 * d], e: d, sz: BN + " " + d + " év előnnyel indult, és ennyi is marad, mert egyszerre öregszenek. Hány éves " + (elore ? "legyen " : "volt ") + A + ", " + (elore ? "hogy " : "amikor ") + B + " évei két egyforma részből " + (elore ? "álljanak?" : "álltak?"), hint: "A piros rész az előny: " + d + " év. A sárga is ugyanekkora: ezek " + A + " évei. Mennyi az?" });
  if (f.fajta !== "kora") L.push({ t: f.cel, szam: 1, sor: [elore ? "hány év múlva?" : "hány éve?", "?"], e: f.e, sz: ketszer + " " + AN + " most " + k + " éves. " + (elore ? "Hány év múlva lesz " + d + "?" : "Hány évvel ezelőtt volt " + d + "?"), hint: elore ? "Most " + k + ", akkor " + d + ". Hány év telik el közben?" : "Akkor " + d + ", most " + k + ". Hány év telt el közben?" });
  L.push({ vege: 1, szam: 1, t: f.cel, sz: "Igaz! " + allitas(f) });
  return L;
}
/* ⑧: a kép a KERESETT évet rajzolja, a mostani korok csak a táblázatban állnak. A piros dobozok az előny: ennyi éves volt a nagyobbik a kisebbik születésekor */
function lepDoboz(f) {
  var A = nev(f.ki[0]), AN = nev(f.ki[0], 1), B = nev(f.ki[1]), k = f.most[0], k1 = f.most[1], d = f.kul, a = f.szor, r = d / (a - 1), n = Math.abs(f.cel), elore = f.cel > 0, kora = f.fajta === "kora", sz = SZOR[a], T = RESZ[a - 1], lesz = elore ? "lesz" : "volt", L = [];
  var mikor = n + (elore ? " év múlva" : " évvel ezelőtt");
  L.push({ elozo: ["most", k, k1], sor: ["hány dobozzal több?", "?"], e: a - 1, dob: ["?"], sz: "Amikor " + sz + " annyi idős" + (elore ? "" : " volt") + ", " + B + " " + RESZ[a] + " doboz, " + A + " egy ugyanekkora. Hány dobozzal több " + B + "?", hint: "Számold meg a piros dobozokat!" });
  L.push({ sor: ["amikor " + A + " született", 0, "?"], e: d, dob: ["?", 1, "? év", 1], sz: "A piros dobozok: " + B + " előnye. Hány éves volt, amikor " + A + " született?", hint: AN + " most " + k + " éves. " + k + " évvel ezelőtt " + B + " is " + k + " évvel volt fiatalabb." });
  L.push({ sor: ["egy doboz hány év?", "?"], e: r, jo: kora ? 1 : 0, dob: ["?", 1, d + " év", 1], sz: "Az előny mindig " + d + " év marad, mert egyszerre öregszenek. " + nagy(T) + " egyforma dobozba fér. Hány év jut egybe?" + (kora ? " Ennyi éves lesz akkor " + A + "." : ""), hint: "Oszd el " + ekA(d) + "-" + ekRagVeg(d, "t") + " " + T + " egyenlő részre!" });
  if (!kora) L.push({ sor: [elore ? "hány év múlva?" : "hány éve?", "?"], tele: [mikor, r, a * r], e: f.e, jo: 1, dob: [String(r), 1, d + " év"], sz: AN + " egy doboz: ekkor " + r + " éves " + lesz + ". Most " + k + ". " + (elore ? "Hány év múlva lesz " + r + "?" : "Hány évvel ezelőtt volt " + r + "?"), hint: elore ? "Most " + k + ", akkor " + r + ". Hány év telik el közben?" : "Akkor " + r + ", most " + k + ". Hány év telt el közben?" });
  L.push({ vege: 1, dob: [String(r), 0, a * r + " éves"], sz: "Igaz! " + r + " és " + a * r + ": " + sz + " annyi. " + allitas(f) });
  return L;
}
return { feladat: feladat, sug: sug, sugOszt: sugOszt, lepesek: lepesek, ossz: ossz, sorKul: sorKul, tippEv: tippEv };
})();
