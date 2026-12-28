/* ============ 3i7) 🎂 ÉLETKOR, 6. ÉS 7. LÉPCSŐ — nagy számok (a különbség levonása) és „hány év múlva?” (csak számol; 3. kód-kör, 2026-12-28) ============
   Tervlap: terv/kastely-kepcsarnok-segitseg-tervlap.html 2., 4–5. pont és terv/kastely-kepcsarnok-tervlap.html 5. pont (✅). A minták az eletkor.js LEPCSO-jában állnak. Kifelé: ELETKOR_NAGY.
     ⑥ nagy: [két szereplő, korok, kié a kérdés] · harom: a három testvér · mese: ["alma"], [a kisebb, a nagyobb], melyik a kérdés (nem életkor: kg, cm, dió, arany)
        Fő gondolat, EGY út (a producer döntése, 12-28): levonom, amennyivel az egyik idősebb, a maradékot egyformán elosztom, és onnan számolok tovább.
        A mondatokban „vond le” áll (nem „vedd le”, „visszakapja”: évet nem lehet visszaadni), a végén a MOSTANI feladat lényege, nem hétköznapi példa (a producer, 12-28).
     ⑦ mikor: [kik, korok, n] hány év múlva (−n: hány éve) lesznek együtt ennyi évesek · utoler: a három gyerek együtt mikor annyi idős, mint a felnőtt
        Fő gondolat: megnézem, mennyi hiányzik, és egy év mennyit hoz.
   Egy lépés a végigvezetésben (mint az eletkor-egyutt.js-ben): { elozo, sor, e, sz, hint | tov: csak tovább | vege } + jo: zöld lesz a sora · f: szakasz (a kicsi példa sorai eltűnnek) ·
     ki, most: a kicsi példa szereplői · sav: mit mutat a rajz a táblázat fölött (kepcsarnok-nagy.js) */
var ELETKOR_NAGY = (function () {
function nev(k, elol) { return ELETKOR.nev(k, elol); }
function nagy(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function bol(n) { return n + "-" + (ekRagVeg(n, "nal") === "nál" ? "ból" : "ből"); }   /* 76-ból, 97-ből */
function osszeg(a) { return a.reduce(function (x, y) { return x + y; }, 0); }

/* ═════ a négy mese: ugyanaz a gondolat, nem életkorral ═════  S: együtt · d: a többlet · i: 0 = a kisebb, 1 = a nagyobb */
var MESE = {
  alma: { fej: ["Könnyebb láda", "Nehezebb láda"], rovid: ["Könnyebb", "Nehezebb"], egys: "kg", mennyi: "hány kg?", mennyivel: "nehezebb?",
    sorok: function (S, d, i) { return ["Két láda alma együtt " + S + " kg. Az egyik " + d + " kg-mal nehezebb, mint a másik.", "Hány kg a " + ["könnyebb", "nehezebb"][i] + " láda?"]; },
    sok: function (S) { return "A két láda együtt csak " + S + " kg. Írj kisebbet!"; }, tobb: ["Ennyivel nehezebb az egyik. De hány kg a könnyebb láda?", "Ennyivel nehezebb. De hány kg a nehezebb láda?"],
    fordit: "Így a könnyebb láda lenne a nehezebb!", egyenlo: function (d) { return "Így egyforma nehezek lennének. De az egyik " + d + " kg-mal nehezebb!"; }, igy: function (k) { return "Így csak " + k + " kg-mal lenne nehezebb."; }, igySok: function (k) { return "Így " + k + " kg-mal lenne nehezebb."; },
    sor: "ennyivel nehezebb", vedd: function (d) { return "Az egyik láda " + d + " kg-mal nehezebb."; }, oszd: ["Így egyforma nehezek lennének.", "Hány kg jut egy ládába?"], masik: function (k, d) { return "A könnyebb láda " + k + " kg. A másik " + d + " kg-mal nehezebb. Hány kg a másik láda?"; }, le: "amennyivel az egyik láda nehezebb" },
  szalag: { fej: ["Piros szalag", "Kék szalag"], rovid: ["Piros", "Kék"], egys: "cm", mennyi: "hány cm?", mennyivel: "hosszabb?",
    sorok: function (S, d, i) { return ["Egy piros és egy kék szalag együtt " + S + " cm. A kék " + d + " cm-rel hosszabb, mint a piros.", "Hány cm a " + ["piros", "kék"][i] + " szalag?"]; },
    sok: function (S) { return "A két szalag együtt csak " + S + " cm. Írj kisebbet!"; }, tobb: ["Ennyivel hosszabb a kék. De hány cm a piros?", "Ennyivel hosszabb. De hány cm a kék szalag?"],
    fordit: "Így a piros lenne a hosszabb. De a kék a hosszabb!", egyenlo: function (d) { return "Így egyforma hosszúak lennének. De a kék " + d + " cm-rel hosszabb!"; }, igy: function (k) { return "Így a kék csak " + k + " cm-rel lenne hosszabb."; }, igySok: function (k) { return "Így a kék " + k + " cm-rel lenne hosszabb."; },
    sor: "ennyivel hosszabb", vedd: function (d) { return "A kék " + d + " cm-rel hosszabb."; }, oszd: ["Így egyforma hosszúak lennének.", "Hány cm egy szalag?"], masik: function (k, d) { return "A piros szalag " + k + " cm. A kék " + d + " cm-rel hosszabb. Hány cm a kék szalag?"; }, le: "amennyivel a kék hosszabb" },
  dio: { fej: ["Kék zsák", "Piros zsák"], rovid: ["Kék", "Piros"], egys: "dió", mennyi: "hány dió?", mennyivel: "több?",
    sorok: function (S, d, i) { return ["Két zsákban összesen " + S + " dió van. A pirosban " + ekRag(d, "val") + " több, mint a kékben.", "Hány dió van a " + ["kék", "piros"][i] + " zsákban?"]; },
    sok: function (S) { return "A két zsákban csak " + S + " dió van. Írj kisebbet!"; }, tobb: ["Ennyivel több van a pirosban. De mennyi van a kékben?", "Ennyivel van több benne. De mennyi van a piros zsákban?"],
    fordit: "Így a kékben lenne több. De a pirosban van több!", egyenlo: function (d) { return "Így ugyanannyi lenne bennük. De a pirosban " + ekRag(d, "val") + " több van!"; }, igy: function (k) { return "Így a pirosban csak " + ekRag(k, "val") + " lenne több."; }, igySok: function (k) { return "Így a pirosban " + ekRag(k, "val") + " lenne több."; },
    sor: "ennyivel több", vedd: function (d) { return "A piros zsákban " + ekRag(d, "val") + " több van."; }, oszd: ["Így ugyanannyi lenne a két zsákban.", "Hány dió jut egy zsákba?"], masik: function (k, d) { return "A kék zsákban " + k + " dió van. A pirosban " + ekRag(d, "val") + " több. Hány dió van a piros zsákban?"; }, le: "amennyivel a pirosban több van" },
  persely: { fej: ["Róza perselye", "Vince perselye"], rovid: ["Róza", "Vince"], egys: "arany", mennyi: "hány arany?", mennyivel: "több?", kik: ["roza", "vince"],
    sorok: function (S, d, i) { return ["Róza és Vince perselyében összesen " + S + " arany van. Vincéében " + ekRag(d, "val") + " több, mint Rózáéban.", "Hány arany van " + ["Róza", "Vince"][i] + " perselyében?"]; },
    sok: function (S) { return "A két perselyben csak " + S + " arany van. Írj kisebbet!"; }, tobb: ["Ennyivel több van Vincéében. De mennyi van Rózáéban?", "Ennyivel van több benne. De mennyi van Vince perselyében?"],
    fordit: "Így Rózának lenne több. De Vincének van több!", egyenlo: function (d) { return "Így ugyanannyi aranyuk lenne. De Vincének " + ekRag(d, "val") + " több van!"; }, igy: function (k) { return "Így Vincének csak " + ekRag(k, "val") + " lenne több."; }, igySok: function (k) { return "Így Vincének " + ekRag(k, "val") + " lenne több."; },
    sor: "ennyivel több", vedd: function (d) { return "Vince perselyében " + ekRag(d, "val") + " több van."; }, oszd: ["Így ugyanannyi lenne a két perselyben.", "Hány arany jut egy perselybe?"], masik: function (k, d) { return "Rózának " + k + " aranya van. Vincének " + ekRag(d, "val") + " több. Hány aranya van Vincének?"; }, le: "amennyivel Vincének több van" }
};

function feladat(f, a) {
  var K = f.most, S = osszeg(K), n = Math.abs(a), A = f.ki[0], B = f.ki[1];
  f.ossz = S;
  if (f.gon === 6) {
    f.nagy = true; f.szalag = false; f.kie = a; f.e = K[a]; f.kul = K[1] - K[0];
    if (f.fajta === "mese") { f.mese = MESE[A]; f.mi = A; f.ki = [A + "1", A + "2"]; f.egyseg = f.mese.egys; f.sorok = f.mese.sorok(S, f.kul, a); }
    else if (f.fajta === "harom") f.sorok = ["A három testvér együtt " + S + " éves. Vince " + (K[1] - K[0]) + ", Hanna " + (K[2] - K[0]) + " évvel idősebb Rózánál.", "Hány éves " + nev(f.ki[a]) + "?"];
    else f.sorok = [nev(A, 1) + " és " + nev(B) + " együtt " + S + " évesek. " + nev(B, 1) + " " + f.kul + " évvel idősebb, mint " + nev(A) + ".", "Hány éves " + nev(f.ki[a]) + "?"];
    return;
  }
  f.hany = true; f.cel = a; f.e = n; f.kie = -1; f.egyseg = a > 0 ? "év múlva" : "évvel ezelőtt";
  if (f.fajta === "utoler") {
    f.szalag = true; f.gyerek = S - K[3]; f.ossz = f.gyerek; f.hiany = K[3] - f.gyerek; f.kell = K[3]; f.hoz = 2;
    f.sorok = ["Róza " + K[0] + ", Vince " + K[1] + ", Hanna " + K[2] + ", " + nev(f.ki[3]) + " " + K[3] + " éves.", "Hány év múlva lesz a három gyerek együtt annyi idős, mint " + nev(f.ki[3]) + "?"];
  } else {
    f.kell = S + f.ki.length * a; f.hiany = Math.abs(f.kell - S); f.hoz = f.ki.length;
    f.sorok = [f.ki.length > 2 ? "A három testvér együtt " + S + " éves." : nev(A, 1) + " " + K[0] + ", " + nev(B) + " " + K[1] + " éves.", (a > 0 ? "Hány év múlva lesznek" : "Hány évvel ezelőtt voltak") + " együtt " + f.kell + " évesek?"];
  }
}

/* ═════ 1. tévedés: egy kérdés vagy egy tény a gyerek saját számáról (feltételesen: „Így … lenne”) ═════ */
function sug(f, v) { return f.nagy ? sugNagy(f, v) : sugHany(f, v); }
/* a táblázat sorába való-e a szám (a különbség és a „még együtt” nem próba, hanem félúton megállt gondolat) */
function sorba(f, v) { return v <= f.ossz && v !== felut(f) && v !== f.kul && (f.fajta !== "harom" || v >= f.most[f.kie] - f.most[0]); }
function felut(f) { return f.ossz - osszeg(f.most.map(function (k) { return k - f.most[0]; })); }
function sugNagy(f, v) {
  var M = f.mese, S = f.ossz, d = f.kul, i = f.kie, A, B, k = (S - 2 * v) * (i ? -1 : 1);
  if (v > S) return M ? M.sok(S) : "Együtt csak " + S + " évesek. Írj kisebbet!";
  if (v === felut(f)) return "Ennyi marad a levonás után. De ez még " + (M ? "a kettő" : f.ki.length > 2 ? "hármuk kora" : "kettejük kora") + " együtt!";
  if (f.fajta === "harom") {
    if (v < f.most[i] - f.most[0]) return "Így Róza még meg sem született volna. Írj nagyobb számot!";
    var egy = 3 * (v - f.most[i] + f.most[0]) + S - felut(f);
    return "Így együtt " + (egy < S ? "csak " : "") + egy + " évesek lennének. " + S + " kell. Próbálj másikat!";
  }
  if (M) return v === d ? M.tobb[i] : k < 0 ? M.fordit : k === 0 ? M.egyenlo(d) : (k < d ? M.igy(k) : M.igySok(k)) + " " + d + " kell. Próbálj másikat!";
  A = nev(f.ki[0]); B = nev(f.ki[1]);
  if (v === d) return "Ennyivel idősebb " + B + ". De hány éves " + nev(f.ki[i]) + "?";
  return ELETKOR_EGYUTT.sugOszt(f, v);
}
function sugHany(f, v) {
  var elore = f.cel > 0, N = f.ki.length;
  if (!elore && v > f.most[0]) return "Ennyi évvel ezelőtt " + nev(f.ki[0]) + " még meg sem született.";
  if (f.fajta === "utoler") {
    if (v === f.hiany) return "Ennyi hiányzik most. De közben " + nev(f.ki[3]) + " is öregszik!";
    return v + " év múlva a gyerekek együtt " + (f.gyerek + 3 * v) + ", " + nev(f.ki[3]) + " " + (f.most[3] + v) + " éves. Ez ugyanannyi?";
  }
  if (v === f.hiany) return elore ? "Ennyi hiányzik összesen. De egy év alatt " + (N > 2 ? "mind a hárman" : "mindketten") + " öregszenek!" : "Ennyivel volt kevesebb összesen. De egy évvel korábban " + (N > 2 ? "mind a hárman" : "mindketten") + " fiatalabbak voltak!";
  return v + (elore ? " év múlva" : " évvel ezelőtt") + " együtt " + (f.ossz + (elore ? 1 : -1) * N * v) + " évesek " + (elore ? "lesznek" : "voltak") + ". " + f.kell + " kell.";
}
/* ⑦: a gyerek válasza melyik évet jelenti (a kép odaáll); null: a kérdés másról szól */
function tippEv(f, v) { return f.nagy || v === f.hiany || f.cel < 0 && v > f.most[0] ? null : f.cel > 0 ? v : -v; }

/* ═════ végigvezetés ═════  kicsiben: látta-e már a kis számos előzményt */
function lepesek(f, latta) { return f.nagy ? lepNagy(f, latta) : lepHany(f); }
function lepNagy(f, latta) {
  var M = f.mese, S = f.ossz, h = f.ki.length > 2, kis = f.most[0], d = f.kul, R = felut(f), N = f.ki.length, L = [], utolso = h ? 2 : 1, tobbi = h ? ["", d, f.most[2] - kis] : ["", d], B = f.ki[utolso], dB = f.most[utolso] - kis;
  /* kicsiben, egyszer: a próbálgatással megtalálható jó sorból látja, hogy a levonás után egyformák */
  if (!latta) {
    var K = { ki: ["luca", "aron"], most: [4, 7], f: 1 };
    L.push({ f: 1, ki: K.ki, most: K.most, elozo: ["most", 4, 7], sor: ["3 év nélkül", 4, "?"], jo: 1, e: 4, sav: ["4", 2, "együtt|11"], sz: "Nézzük kicsiben! Luca 4, Áron 7 éves, együtt 11. Áron 3 évvel idősebb. Vond le ezt a 3-at a 7-ből! Mennyi marad?", hint: "7 mínusz 3 mennyi?" });
    L.push({ f: 1, ki: K.ki, most: K.most, tov: 1, sav: ["4", 0, "együtt|8"], sz: "4 és 4: egyformák lettek! A nagy számokkal is így kezdünk." });
  }
  L.push({ elozo: [M ? M.sor : "ennyivel idősebb"].concat(tobbi), sor: ["marad", "?"], e: R, sav: ["?", 2, "együtt|" + S], hint: h ? "Vond le előbb " + ekA(d) + "-" + ekRagVeg(d, "t") + ", aztán " + ekA(dB) + "-" + ekRagVeg(dB, "t") + "!" : S + " mínusz " + d + " mennyi?",
    sz: (M ? M.vedd(d) : h ? nev(f.ki[1], 1) + " " + d + ", " + nev(B) + " " + dB + " évvel idősebb Rózánál." : nev(B, 1) + " " + d + " évvel idősebb.") + " Vond le " + (h ? "mind a kettőt " : "ezt " + ekA(d) + "-" + ekRagVeg(d, "t") + " ") + ekA(S) + "-" + bol(S).split("-")[1] + "! Mennyi marad?" });
  L.push({ sor: h ? ["egyformán", "?", "", ""] : ["egyformán", "?", ""], tele: h ? ["egyformán", kis, kis, kis] : ["egyformán", kis, kis], e: kis, sav: ["?", 0, (M ? "marad|" : "együtt|") + R], hint: ekA(R, 1) + " " + (h ? "harmada" : "fele") + " mennyi?",
    sz: (M ? M.oszd[0] : "Így " + (h ? "mind a hárman " : "") + "egyidősek lennének.") + " Oszd el " + ekA(R) + "-" + ekRagVeg(R, "t") + " egyformán" + (h ? " három részre" : "") + "! " + (M ? M.oszd[1] : "Mennyi jut egynek?") });
  L.push({ sor: h ? ["hány éves?", kis, f.most[1], "?"] : [M ? M.mennyi : "hány éves?", kis, "?"], jo: 1, e: f.most[utolso], sav: [String(kis), 2, ""], hint: kis + " meg " + dB + " mennyi?", sz: M ? M.masik(kis, d) : nev(f.ki[0], 1) + " " + kis + " éves. " + nev(B, 1) + " " + dB + " évvel idősebb. Hány éves " + nev(B) + "?" });
  L.push({ vege: 1, sav: [String(kis), 1, "együtt|" + S], sz: "Igaz! Előbb levontad" + (M ? ", " + M.le : " azoknak az éveknek a számát, amennyivel " + (h ? nev(f.ki[1]) + " és " : "") + nev(B) + " idősebb") + ", így " + (h ? "három" : "két") + " egyforma rész maradt. " + f.most.join(" meg ") + " tényleg " + S + "." });
  return L;
}
function lepHany(f) {
  var L = [], elore = f.cel > 0, N = f.ki.length, S = f.ossz, u = f.fajta === "utoler", K = f.most, F = u ? nev(f.ki[3]) : "", szoveges = !u && N > 2, meg = elore ? "hiányzik" : "ennyivel kevesebb";
  var kik = u ? "a gyerekek együtt" : "most együtt";
  if (!szoveges) L.push({ sor: [kik, "?"], e: S, sav: 1, sz: u ? "Hány éves most a három gyerek együtt?" : "Hány évesek most együtt?", hint: K.slice(0, u ? 3 : N).join(" meg ") + " mennyi?" });
  L.push({ elozo: szoveges ? [kik, S] : null, sor: [meg, "?"], e: f.hiany, sav: 2, hint: elore ? S + "-" + (ekRagVeg(S, "nal") === "nál" ? "tól " : "től ") + f.kell + "-ig mennyi hiányzik?" : bol(S) + " mennyit kell elvenni, hogy " + f.kell + " legyen?",
    sz: u ? "A gyerekek együtt " + S + ", " + F + " " + K[3] + " éves. Mennyi hiányzik a gyerekeknek?" : elore ? "Most együtt " + S + " évesek, és " + f.kell + " kell. Mennyi hiányzik?" : "Most együtt " + S + " évesek, akkor " + f.kell + " évesek voltak. Mennyivel volt kevesebb?" });
  L.push(u ? { sor: ["egy év alatt behoznak", "?"], e: 2, sav: 3, sz: "Egy év alatt a gyerekek kora együtt 3 évvel nő, " + F + " kora csak 1 évvel. Mennyit hoznak be egy év alatt?", hint: "3-ból 1 le. Mennyi marad?" }
    : { sor: [elore ? "egy év ennyit hoz" : "egy év ennyit vesz el", "?"], e: N, sav: 3, sz: elore ? "Egy év alatt mennyivel nő a közös koruk?" : "Egy évvel korábban mennyivel volt kevesebb a közös koruk?", hint: (N > 2 ? "Mind a hárman" : "Mindketten") + (elore ? " egy évvel idősebbek lesznek." : " egy évvel fiatalabbak voltak.") });
  L.push({ sor: [elore ? "hány év múlva?" : "hány éve?", "?"], jo: 1, e: f.e, sav: 4, sz: u ? "Egy év alatt 2-t hoznak be. Hány év alatt hozzák be " + ekA(f.hiany) + "-" + ekRagVeg(f.hiany, "t") + "?" : "Egy év " + ekRag(f.hoz, "t") + (elore ? " hoz. Hány év hozza meg " : " vesz el. Hány év veszi el ") + ekA(f.hiany) + "-" + ekRagVeg(f.hiany, "t") + "?", hint: ekA(f.hiany, 1) + "-" + (ekRagVeg(f.hiany, "nal") === "nál" ? "ban" : "ben") + " hányszor van meg a " + f.hoz + "?" });
  L.push({ vege: 1, sav: 5, sz: u ? "Igaz! A futó is így ér utol valakit: megnézi, mennyi a lemaradása, és egy perc alatt mennyit hoz be." : "Igaz! A perselynél is így számolhatsz: megnézed, mennyi hiányzik, és egy hét mennyit hoz." });
  return L;
}
/* felolvasáshoz: a mértékegység szóval */
function hang(s) { return String(s).replace(/ kg-mal/g, " kilogrammal").replace(/ kg-ot/g, " kilogrammot").replace(/ kg(?![-a-z])/g, " kilogramm").replace(/ cm-rel/g, " centiméterrel").replace(/ cm-t/g, " centimétert").replace(/ cm(?![-a-z])/g, " centiméter"); }
return { hang: hang, MESE: MESE, feladat: feladat, sug: sug, sorba: sorba, tippEv: tippEv, lepesek: lepesek };
})();
