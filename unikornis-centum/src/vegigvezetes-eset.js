/* ============ 6j5d3) 🪜 VÉGIGVEZETÉS: A ⑥–⑦ LÉPCSŐ ESETEI (Bálterem, 3. kód-kör, 2026-12-21) ============
   Terv: kastely-balterem-tervlap.html 4. pont, a képek: kastely-balterem-rajzterv.html 6c (✅). A muvelet-eset.js feladataihoz (m.eset): itt nem egyforma
   oszlopok vannak, hanem egymás utáni kérdések, a végén a művelet. A vegigvezetes.js függvényei ide adják tovább (esIndul, esKoppint, esKesz, esTabla).
   EGY LÉPÉS: { id, ker: a kérdés, v: a várt szám (ha nincs: csak koppintani kell), h: segítség tévedés után, f: a füzetlap sora,
     jo(i, volt): koppintható-e jól, nem(i, volt): miért nem, kell: hány koppintás visz tovább, kov: [a következő koppintás kérdése] }
   ÁLLAPOT (x.vez): fazis: kopp · szam · muv · vege; lepes: hányadik lépés, jel: [amire most koppintott], volt: { id: [koppintások] }, hiba: tévedések ebben
   a lépésben (ettől száll föl a köd, és meg lehet számolni). */
function esLepesek(m, V) {
  var n = m.m[1], s = m.m[2], B = {
    csik: function () {   /* egyszerre egy kérdés, egy nagy zászló; a sávokra koppintva ki is próbálhatja */
      var k = MK_SZIN[m.cs.egy], f = MK_SZIN[m.cs.masik], p = MK_SZIN[m.cs.ket];
      return { l: [
        { id: "egy", ker: "Hány helyre kerülhet a " + k + "? Próbáld ki: koppints a sávokra!", v: n, h: "Számold meg a sávokat a zászlón!", f: "A " + k + " helyei: ", ism: true, jo: function (i) { return i < n; } },
        { id: "masik", ker: "A " + k + " itt marad. Hány helyre kerülhet a " + f + "? Próbáld ki: koppints a többi sávra!", v: n - 1, h: "Számold meg a kész zászlókat!", f: "Mellé a " + f + " helyei: ", kell: 99,
          jo: function (i) { return i !== esCsikHely(V); }, nem: function () { return "Itt már a " + k + " van. Koppints egy másik sávra!"; } }
      ], muv: "Egy oszlopban a " + k + " mindig ugyanott van. Hányféle zászló van összesen? Írd fel a műveletet is!", muvH: "Hány oszlop van, és egy oszlopban hány zászló? Írd fel újra!",
        elv: "A " + k + " " + n + " helyre kerülhet, mellé a " + f + " mindig " + (n - 1) + " helyre. A két " + p + " kitölti a többit. Ezért szorzunk." };
    },
    lepcso: function () {
      var oszl = function (t, kerd) { return { id: "t" + t, ker: kerd, v: t, f: "Ha a tízes " + t + ": ", h: "Az egyes kisebb, mint " + t + ". Számold meg a képen!" }; };
      var L = [{ id: "rak", ker: "Rakj ki egy ilyen számot! Koppints arra, ami a tízesek helyére kerül!", kov: ["", "Mi kerüljön az egyesek helyére? Koppints rá!"], kell: 2, ism: true,
        jo: function (i, v) { return v.length ? i < v[0] : i > 0; }, nem: function (i, v) { return v.length ? "A tízes legyen a nagyobb. Válassz mást!" : "0-val nem kezdődhet szám. Válassz mást!"; } }];
      [1, 2].forEach(function (t) {
        var q = oszl(t, (t === 1 ? "A tízesek szerint haladunk. Most a tízes 1. " : "Most a tízes 2. ") + "Koppints mindenre, ami az egyes lehet! Aztán írd be, hány van!");
        q.jo = function (i) { return i < t; }; q.nem = function () { return "Az egyes legyen kisebb, mint " + t + "."; }; q.kell = 99; L.push(q);
      });
      L.push(oszl(3, "Most a tízes 3. Hány egyes jöhet mellé?"), oszl(n, "És ha a tízes " + n + "? Hány egyes jöhet mellé?"));
      return { l: L, muv: "Minden oszlop eggyel hosszabb. Hány szám van összesen? Írd fel a műveletet is!", muvH: "Az oszlopok nem egyformák. Add össze, hány szám van bennük!",
        elv: "A tízesek szerint haladtunk. Az oszlopok nem egyformák, ezért összeadjuk őket." };
    },
    legalabb: function () {
      return { l: [
        { id: "rak", ker: "Építs egy jó tornyot! Koppints arra, ami alulra kerül!", kov: ["", "Mi kerüljön középre?", "Mi kerüljön felülre?"], kell: 3, ism: true,
          jo: function (i, v) { return v.length < 2 || v[0] !== v[1] || i !== v[0]; }, nem: function () { return "Így egyszínű lenne a torony. Válassz más színt!"; } },
        { id: "mit", ker: "Mit könnyebb megszámolni: ami kell, vagy ami nem kell? Koppints rá!", kell: 1, jo: function (i) { return i === 1; }, nem: function () { return "Ebből nagyon sok van. A másikból kevesebb!"; } },
        { id: "ossz", ker: "Előbb az összes torony jöjjön, az egyszínűek is! Hány torony van így?", v: n * n * n, h: "Alul " + n + " szín lehet, középen " + n + ", felül " + n + ".", f: "Az összes torony: " },
        { id: "egy", ker: "Koppints azokra a tornyokra, amelyek nem kellenek! Aztán írd be, hány van!", v: n, h: "Az egyszínű tornyok nem kellenek. Számold meg őket!", f: "Egyszínű: ", kell: 99,
          jo: function (i) { return i % (n * n + n + 1) === 0; }, nem: function () { return "Ebben a toronyban több szín van, ez kell."; } }
      ], muv: "Hány torony marad? Írd fel a műveletet is!", muvH: "Az összesből vedd el, ami nem kell!", elv: "Az összesből elvettük, ami nem kell." };
    },
    otos: function () {
      return { l: [
        { id: "ossz", ker: "Hány " + (n > 9 ? "" : "ilyen ") + "kétjegyű szám van összesen?", v: m.a * m.b, h: m.a + " sor van, és egy sorban " + m.b + " szám.", f: "Az összes szám: " },
        { id: "sor", ker: "Koppints arra a sorra, ahol minden számban van 5-ös!", kell: 1, jo: function (i) { return i === 5; }, nem: function () { return "Ebben a sorban csak egy számban van 5-ös. Keresd meg, ahol mindegyikben!"; } },
        { id: "oszl", ker: "Most arra az oszlopra koppints, ahol minden számban van 5-ös!", kell: 1, jo: function (i) { return i === 105; }, nem: function () { return "Ebben az oszlopban csak egy számban van 5-ös. Keresd meg, ahol mindegyikben!"; } },
        { id: "nincs", ker: "A többiben nincs 5-ös. Hány ilyen szám van?", v: (m.a - 1) * (m.b - 1), h: (m.a - 1) + " sor maradt, és egy sorban " + (m.b - 1) + " szám.", f: "Nincs benne 5-ös: " }
      ], muv: "Hány számban van 5-ös? Írd fel a műveletet is!", muvH: "Az összesből vedd el, amiben nincs 5-ös!", elv: "Az összesből elvettük, amiben nincs 5-ös." };
    },
    csoport: function () {
      return { l: [
        { id: "nyit", ker: "Elég egyetlen csoportot megszámolni. Koppints az egyikre!", kell: 1, jo: function (i) { return i < n; } },
        { id: "egy", ker: "Itt mindenki mindenkivel kezet fog. Hány kézfogás van ebben a csoportban?", v: m.egy, h: "Egy vonal egy kézfogás. Számold meg a vonalakat!", f: "Egy csoportban: " },
        { id: "mas", ker: "És egy másik csoportban hány kézfogás van?", v: m.egy, h: "Ott is " + s + " gyerek van. Számold meg a vonalakat!", f: "Egy másikban: " }
      ], muv: "Hány kézfogás van az összes csoportban? Írd fel a műveletet is!", muvH: "Hány csoport van, és egy csoportban hány kézfogás? Írd fel újra!", elv: "Minden csoportban ugyanannyi kézfogás van, ezért szorzunk." };
    },
    csapat: function () {
      return { l: [
        { id: "rak", ker: "Rakj ki egy csapatot! Koppints három gyerekre!", kell: 3, jo: function (i) { return i < n; } },
        { id: "egy", ker: "Megkérdezzük a pirosat, hány csapatban lehet benne. Mellé még ketten kellenek. Hányféle csapat ez?", v: m.egy, h: "Itt van minden csapat, amiben a piros benne van. Számold meg őket!", f: "A piros ennyi csapatra gondol: " },
        { id: "mind", ker: "Mindenki ugyanennyi csapatra gondol. Hány gondolat ez összesen?", v: n * m.egy, h: n + " gyerek van, és mindegyik " + m.egy + " csapatra gondol.", f: "Mindenki együtt: " },
        { id: "harom", ker: "Nézd ezt a csapatot! Hányan gondoltak rá?", v: 3, h: "Mindenki rágondolt, aki benne van. Számold meg őket!", f: "Ugyanarra ennyien gondoltak: " }
      ], muv: "Hányféle csapat van valójában? Írd fel a műveletet is!", muvH: "Minden csapatot háromszor számoltunk. Hány marad?", elv: "Minden csapatra hárman gondoltak, ezért osztunk hárommal." };
    },
    otoszt: function () {
      var k = m.k;
      return { l: [
        { id: "veg", ker: "Melyik számjegyre végződhet egy 5-tel osztható szám? Koppints mindre!", kell: 2, jo: function (i) { return n[i] === "0" || n[i] === "5"; }, nem: function () { return "Az 5-tel osztható számok vége 0 vagy 5."; } },
        { id: "j1", ker: "Előbb az egyjegyűek jönnek. A 0 nem kell. Hány ilyen szám van?", v: 1, h: "Csak egyetlen ilyen szám van. Nézd meg a képen!", f: "Egyjegyű: " },
        { id: "j2", ker: "Most a kétjegyűek jönnek. Hány van belőlük?", v: k * 2, h: "A szám elején nem állhat 0, a végén csak 0 vagy 5 állhat. Számold meg őket!", f: "Kétjegyű: " },
        { id: "j3", ker: "És hány háromjegyű van?", v: k * (k + 1) * 2, h: "Elöl " + k + " számjegy lehet, középen " + (k + 1) + ", a végén 2.", f: "Háromjegyű: " }
      ], muv: "Hány szám van összesen? Írd fel a műveletet is!", muvH: "Add össze az egyjegyűeket, a kétjegyűeket és a háromjegyűeket!", elv: "Külön számoltuk az egyjegyűeket, a kétjegyűeket és a háromjegyűeket, és a végén összeadtuk." };
    }
  };
  return B[m.fajta]();
}
function esCsikHely(V) { var v = V && V.volt.egy; return v && v.length ? v[v.length - 1] : 0; }   /* hová tette a gyerek a magányos csíkot (amíg nem tette sehova: legfölül) */
/* ── a menet ── */
function esMost(x) { return esLepesek(x.m, x.vez).l[x.vez.lepes]; }
function esLep(x, i, elol) {   /* az i. lépés, vagy a végén a művelet */
  var V = x.vez, E = esLepesek(x.m, x.vez), q = E.l[i]; V.lepes = i; V.jel = []; V.hiba = 0; V.kopp = !!(q && q.jo); V.fazis = !q ? "muv" : q.v == null ? "kopp" : "szam";
  return vzKerd(x, (elol || "") + (q ? q.ker + (q.v == null || /írd be/i.test(q.ker) ? "" : vzIrd()) : E.muv));
}
function esIndul(x) { x.vez = { eset: true, fuz: [], volt: {}, latott: {}, uj: {} }; return esLep(x, 0, "Nézzük meg együtt! "); }
function esKoppint(x, i) {
  var V = x.vez, q = esMost(x); if (!V.kopp) return null;
  if (!q.ism && V.jel.indexOf(i) >= 0) return "";
  if (!q.jo(i, V.jel)) return q.nem ? q.nem(i, V.jel) : null;
  V.jel.push(i); V.volt[q.id] = V.jel;
  if (V.fazis === "kopp" && V.jel.length >= q.kell) return esLep(x, V.lepes + 1);
  if (q.kov) return q.kov[V.jel.length];
  x.uzen = V.ker; return "";
}
function esKesz(x) {
  var V = x.vez, q = esMost(x), E, b; if (V.fazis === "vege") return { vege: true };
  if (V.fazis === "szam") {
    if (!V.be) return { t: V.ker };
    if (+V.be !== q.v) { V.hiba++; return { nem: true, t: vzKerd(x, q.h) }; }
    V.fuz.push(q.f + q.v); return { t: esLep(x, V.lepes + 1, "Igaz! ") };
  }
  if (V.fazis !== "muv") return { t: V.ker };
  if (!x.e || x.a.length < 3) return { t: "Írd fel a műveletet is, és az eredményt is!" };
  E = esLepesek(x.m, x.vez); b = mvBiral(x.m, x.a, x.e);
  if (b === "jo") { V.fuz.push(x.a.join(" ") + " = " + x.e); V.fazis = "vege"; V.kopp = false; return { t: "Igaz! " + E.elv }; }
  if (b === "szamol") return { nem: true, t: vzKerd(x, "A művelet jó. Számold ki újra!") };
  V.hiba++; return { nem: true, t: vzKerd(x, b === "hogyan" ? "Ennyi! Milyen művelettel jött ki?" : V.hiba > 1 ? "Így írd fel: " + x.m.jelek.join(" ") + " = ?" : E.muvH) };
}
function esKellKopp(x) {   /* a gépi próbának: mire kell még koppintani */
  var q = esMost(x), v = x.vez.jel.slice(), r = [], i;
  for (i = 0; i < 200 && v.length < q.kell; i++) if ((q.ism || v.indexOf(i) < 0) && q.jo(i, v)) { v.push(i); r.push(i); if (q.ism) i = -1; }
  return r;
}

/* ═════════════════ A KÉP ═════════════════ ugyanazon a táblán, mint a többi végigvezetés: laptopon 900 × 460, telefonon 348 × 352 (N: telefon) */
function esEl(mi, i, x, y, s) { return '<g transform="translate(' + pcF(x) + ' ' + pcF(y) + ') scale(' + pcF(s * 100) / 100 + ')">' + BT_RAJZ.elem(mi, i) + '</g>'; }
function esSzam(x, y, w, h, t, szin, halv) {   /* egy szám a kártyáján (közép: x, y) */
  var fs = Math.min(h * .72, w * .56);
  return '<g' + (halv ? ' class="vz-halv"' : '') + '><rect x="' + pcF(x - w / 2 + 1.5) + '" y="' + pcF(y - h / 2 + 1.5) + '" width="' + pcF(w - 3) + '" height="' + pcF(h - 3) + '" rx="' + pcF(Math.min(8, h * .22)) + '" fill="' + (szin || "#fffdf8") + '" stroke="#b9a8d8" stroke-width="1.3"/>' + vzSzoveg(x, y + fs * .36, t, pcF(fs)) + '</g>';
}
function esDoboz(x, y, w, h, most, r) { return '<rect x="' + pcF(x) + '" y="' + pcF(y) + '" width="' + pcF(w) + '" height="' + pcF(h) + '" rx="' + (r || 10) + '" fill="' + (most ? "#fff1c4" : "#f4ecfb") + '" stroke="' + (most ? "#e0a92e" : "#ddcdee") + '" stroke-width="2.2"/>'; }
function esKopp(i, elo, x, y, w, h, b) { return '<g class="vz-v' + (elo ? " vz-elo" : "") + '" data-i="' + i + '"><rect x="' + pcF(x - w / 2) + '" y="' + pcF(y - h / 2) + '" width="' + pcF(w) + '" height="' + pcF(h) + '" fill="#fff" opacity="0"/>' + b + '</g>'; }
function esTorony(a, x, y, h) { var z = h / 176, s = ""; a.forEach(function (c, i) { s += esEl("kocka", c, x, y + (54 - i * 50) * z, z); }); return s; }   /* a[0]: az alsó */
function esGyerek(i, x, y, h) { return esEl("bab", i, x, y, h / 92); }
/* egy lépés képe: 0 = még ködben · 1 = most erről van szó · 2 = kész */
function esHol(x, id) { var L = esLepesek(x.m, x.vez).l, i; for (i = 0; i < L.length; i++) if (L[i].id === id) return i < x.vez.lepes ? 2 : i === x.vez.lepes ? 1 : 0; return 2; }
function esVegen(x) { return x.vez.fazis === "muv" || x.vez.fazis === "vege"; }
var ES_KEP = {
  /* egy nagy zászló rúdon; a kész példányok átrepülnek mellé (📱 alá). A művelethez minden zászló: egy oszlopban a magányos csík ugyanott van */
  csik: function (x, N) {
    var V = x.vez, C = x.m.cs, n = x.m.m[1], Z = ZT_RAJZ, W = N ? 348 : 1275, hely = esCsikHely(V), s = "", i, k;
    var uj = function (q) { V.uj[q] = 1; return !V.latott[q]; };
    var sor = function (a, b) { return mvSor(n).map(function (i) { return i === a ? C.egy : i === b ? C.masik : b == null ? "" : C.ket; }); };   /* b nélkül a többi sáv még üres */
    var el = function (X, Y, m, b, st) { return '<g transform="translate(' + pcF(X) + ' ' + pcF(Y) + ')"><g' + (st || "") + '><g transform="scale(' + m + ')">' + b + '</g></g></g>'; };
    var tobbi = function (a) { return mvSor(n).filter(function (i) { return i !== a; }); };
    if (esVegen(x)) {
      var dx = N ? 86 : 230, dy = N ? 116 : 152, m = N ? .82 : 1.3, x0 = W / 2 - dx * (n - 1) / 2, y0 = N ? 18 : 24;
      for (i = 0; i < n - 1; i++) s += el(W / 2, y0 + dy * i, m, Z.rud(-(dx * (n - 1) / 2) / m - 62, dx * (n - 1) / 2 / m + 62, -12));
      for (k = 0; k < n; k++) {
        var o = tobbi(k).map(function (b, r) { return el(x0 + dx * k, y0 + dy * r, m, Z.zaszlo(sor(k, b), n, "x", 0) + '<rect x="-49" y="' + pcF(102 / n * k - 1) + '" width="98" height="' + pcF(102 / n + 2) + '" rx="5" fill="none" stroke="#e8a800" stroke-width="5"/>'); }).join("");
        s += '<g' + (uj("o" + k) ? ' class="vz-uj" style="animation-delay:' + k * .35 + 's;animation-fill-mode:backwards"' : "") + '>' + o + '</g>';
      }
      return s;
    }
    var ket = V.lepes > 0, M = N ? 1.9 : 3.5, mr = N ? 1.2 : 1.9, X = N ? 190 : ket ? 400 : W / 2, Y = N ? 38 : 76, h = 102 * M / n, L = ket ? V.hiba ? tobbi(hely) : V.jel : [];
    var B = ket && V.jel.length ? V.jel[V.jel.length - 1] : null, ms = N ? .84 : 1.6, sx = N ? 174 : 960, sk = N ? 112 : 190, sy = N ? 256 : 150;
    s += '<rect class="zt-lukt" x="' + pcF(X - 46 * M - 9) + '" y="' + (Y - 9) + '" width="' + pcF(92 * M + 18) + '" height="' + pcF(102 * M + 18) + '" rx="12" fill="#ffd95e"/>';
    s += el(X, Y - 10 * M, mr, Z.rud(-62 * M / mr, 62 * M / mr, 0)) + el(X, Y, M, '<rect x="-46" width="92" height="102" fill="#f4f0fa"/>' + Z.zaszlo(sor(hely, B), n, "x", 0));
    s += el(N ? 48 : X - 46 * M - 110, N ? 196 : 385, N ? .62 : 1.3, Z.vaszon(ket ? C.masik : C.egy));
    for (i = 0; i < n; i++) s += esKopp(i, 1, X, Y + h * (i + .5), 92 * M, h, "");
    if (L.length) {
      s += el(sx, sy, ms, Z.rud(-sk / ms - 56, sk / ms + 56, -12));
      L.forEach(function (b, j) { var cx = sx + sk * (j - 1); s += '<g pointer-events="none">' + el(cx, sy, ms, Z.zaszlo(sor(hely, b), n, "x", 0), uj("z" + b) ? ' class="zt-atrepul" style="--dx:' + pcF(X - cx) + 'px;--dy:' + pcF(Y - sy) + 'px"' : "") + '</g>'; });
    }
    return s;
  },
  /* oszloponként egy tízes, bennük a számok; minden oszlop eggyel hosszabb */
  lepcso: function (x, N) {
    var V = x.vez, n = x.m.m[1], s = "", i, j, rak = esHol(x, "rak") === 1, W = N ? 348 : 900, kw = N ? 340 / (n + 1) : Math.min(62, 600 / (n + 1)), kh = N ? 36 : 62, ky = N ? 24 : 46, kx = N ? 4 : 24;
    var y0 = V.kopp ? N ? rak ? 104 : 52 : 98 : N ? 8 : 12, al = N ? 346 : 452;
    if (V.kopp) for (i = 0; i <= n; i++) { var X = kx + kw * (i + .5), el = V.jel.indexOf(i) >= 0; s += esKopp(i, 1, X, ky, kw, kh + 14, (el ? "" : vzLukt(X, ky + kh * .55, kw * .4, N ? 5 : 8)) + '<g' + (el ? ' opacity=".35"' : '') + '>' + esSzam(X, ky, kw - 2, kh, i, "#fff6da") + '</g>'); }
    if (rak) ["tízes", "egyes"].forEach(function (q, k) {   /* a két hely */
      var hx = N ? 134 + k * 80 : 730 + k * 100, hy = N ? 72 : 42, w = N ? 46 : 70, h = N ? 34 : 60, van = V.jel[k] != null;
      s += (V.jel.length === k ? vzLukt(hx, hy, w * .7, h * .62) : "") + esSzam(hx, hy, w, h, van ? V.jel[k] : "", van ? "#fff6da" : "#efe6f7") + vzSzoveg(N ? hx + (k ? 48 : -48) : hx, N ? hy + 5 : hy + h / 2 + 17, q, N ? 14 : 17);
    });
    var w = Math.min(N ? 80 : 130, (W - 16) / n), x0 = W / 2 - w * n / 2, fh = N ? 24 : 34, sh = Math.min(N ? 34 : 48, (al - y0 - fh - 6) / n);
    for (i = 1; i <= n; i++) {
      var kulon = i < 4 || i === n, hol = esHol(x, kulon ? "t" + i : "t" + n), most = hol === 1 && kulon, L = hol === 2 || most && V.hiba ? mvSor(i) : most && V.kopp ? V.jel : [], cx = x0 + w * (i - .5);
      s += esDoboz(cx - w / 2 + 2, y0, w - 4, al - y0, most, N ? 6 : 10) + vzSzoveg(cx, y0 + fh * .74, i + "_", N ? 17 : 24);
      for (j = 0; j < i; j++) if (L.indexOf(j) >= 0) s += esSzam(cx, y0 + fh + sh * (j + .5), w - (N ? 8 : 18), sh, "" + i + j);
      if (!L.length && !most) s += BT_RAJZ.suruKod(cx, (y0 + fh + al) / 2, w * .95, (al - y0 - fh) * .9);
    }
    return s;
  },
  /* az összes torony; az egyszínűek a gyerek koppintása után halványulnak el */
  legalabb: function (x, N) {
    var V = x.vez, n = x.m.m[1], s = "", i, W = N ? 348 : 900, H = N ? 352 : 460;
    if (esHol(x, "rak") === 1) {
      var kw = N ? 58 : 120, ky = N ? 46 : 210, tx = N ? 160 : 680, th = N ? 220 : 340, ty = N ? 218 : 226, z = th / 176;
      for (i = 0; i < n; i++) { var X = (N ? 174 : 290) + kw * (i - (n - 1) / 2); s += esKopp(i, 1, X, ky, kw, kw * 1.3, vzLukt(X, ky + kw * .42, kw * .36, N ? 6 : 11) + esEl("kocka", i, X, ky, N ? .62 : 1.2)); }
      ["alul", "középen", "felül"].forEach(function (q, i) { var y = ty + (54 - i * 50) * z; s += (V.jel[i] == null ? V.jel.length === i ? vzLukt(tx, y, 34 * z, 20 * z) : "" : esEl("kocka", V.jel[i], tx, y, z)) + vzSzoveg(tx + 40 * z + (N ? 34 : 50), y + 6, q, N ? 15 : 22); });
      return s;
    }
    if (esHol(x, "mit") === 1) {
      [["Ez kell", [[0, 1, 0], [1, 1, 0], n > 2 ? [2, 0, 1] : [1, 0, 1]]], ["Ez nem kell", [[0, 0, 0], [1, 1, 1]].concat(n > 2 ? [[2, 2, 2]] : [])]].forEach(function (q, k) {
        var cx = W * (k ? .74 : .26), w = W * .44;
        s += esKopp(k, 1, cx, H / 2, w, H * .8, '<rect class="zt-lukt" x="' + pcF(cx - w / 2 - 4) + '" y="' + pcF(H * .1 - 4) + '" width="' + pcF(w + 8) + '" height="' + pcF(H * .8 + 8) + '" rx="16" fill="#ffd95e"/>' + esDoboz(cx - w / 2, H * .1, w, H * .8, false, 13) + vzSzoveg(cx, H * .1 + (N ? 32 : 50), q[0], N ? 20 : 32) +
          q[1].map(function (t, j) { return esTorony(t, cx + (j - (q[1].length - 1) / 2) * w * .3, H / 2 + (N ? 22 : 26), N ? 120 : 220); }).join(""));
      });
      return s;
    }
    var o = n === 2 ? N ? 4 : 8 : n === 3 ? 9 : N ? 8 : 16, sor = n * n * n / o, cw = (W - 12) / o, ch = Math.min((H - 12) / sor, cw * 2.6), y0 = (H - ch * sor) / 2, egy = esHol(x, "egy");
    if (esHol(x, "ossz") === 1 && !V.hiba) return mvSor(6).map(function (q) { return BT_RAJZ.suruKod(W * (.18 + .32 * (q % 3)), H * (q < 3 ? .3 : .7), W * .4, H * .5); }).join("");
    for (i = 0; i < n * n * n; i++) {
      var cx = 6 + cw * (i % o + .5), cy = y0 + ch * (Math.floor(i / o) + .5), rossz = i % (n * n + n + 1) === 0;
      s += esKopp(i, egy === 1, cx, cy, cw, ch, (egy === 1 && (V.jel.indexOf(i) >= 0 || V.hiba && rossz) ? '<rect x="' + pcF(cx - cw / 2 + 1) + '" y="' + pcF(cy - ch / 2 + 1) + '" width="' + pcF(cw - 2) + '" height="' + pcF(ch - 2) + '" rx="7" fill="#ffe3ee" stroke="#e0417a" stroke-width="' + (N ? 2 : 3) + '"/>' : "") +
        '<g' + (egy === 2 && rossz ? ' class="vz-halv"' : '') + '>' + esTorony([Math.floor(i / n / n), Math.floor(i / n) % n, i % n], cx, cy, Math.min(ch * .92, cw * 2.3)) + '</g>');
    }
    return s;
  },
  /* számtábla: az 5-ös sor és oszlop arany, a végén a többi elhalványul */
  otos: function (x, N) {
    var m = x.m, a = m.a, b = m.b, W = N ? 348 : 900, H = N ? 352 : 460, bal = N ? 22 : 48, f = N ? 20 : 34, cw = Math.min(N ? 60 : 110, (W - bal - 8) / b), ch = Math.min(N ? 56 : 78, (H - f - 8) / a), x0 = (W - bal - cw * b) / 2 + bal, y0 = (H - f - ch * a) / 2 + f, s = "", r, c;
    var S = esHol(x, "sor"), O = esHol(x, "oszl"), egyes = function (c) { return b > 9 ? c : c + 1; };
    for (r = 1; r <= a; r++) for (c = 0; c < b; c++) { var ar = S === 2 && r === 5 || O === 2 && egyes(c) === 5; s += '<g pointer-events="none">' + esSzam(x0 + cw * (c + .5), y0 + ch * (r - .5), cw, ch, "" + r + egyes(c), ar ? "#ffe08a" : "", esVegen(x) && !ar) + '</g>'; }
    if (S === 1) for (r = 1; r <= a; r++) s += esKopp(r, 1, x0 + cw * b / 2 - bal / 2, y0 + ch * (r - .5), cw * b + bal, ch, vzLukt(x0 - bal * .5, y0 + ch * (r - .5), bal * .28, pcF(ch * .26)));
    if (O === 1) for (c = 0; c < b; c++) s += esKopp(100 + egyes(c), 1, x0 + cw * (c + .5), y0 + ch * a / 2 - f / 2, cw, ch * a + f, vzLukt(x0 + cw * (c + .5), y0 - f * .45, cw * .28, pcF(f * .28)));
    return s;
  },
  /* egy csoport kijön a ködből, a többi ugyanolyan */
  csoport: function (x, N) {
    var m = x.m, V = x.vez, k = m.m[1], g = m.m[2], W = N ? 348 : 900, H = N ? 352 : 460, o = N ? k > 4 ? 3 : 2 : k, sor = Math.ceil(k / o), cw = (W - 12) / o, ch = Math.min((H - 12) / sor, N ? 172 : 330), y0 = (H - ch * sor) / 2, s = "", i, j, l;
    var ny = V.lepes === 0, elso = (V.volt.nyit || [0])[0], mas = elso ? 0 : 1, vege = esVegen(x);
    for (i = 0; i < k; i++) {
      var sr = Math.floor(i / o), db = Math.min(o, k - sr * o), cx = W / 2 + cw * (i % o - (db - 1) / 2), cy = y0 + ch * (sr + .5), R1 = Math.min(cw * .31, ch * .29), P1 = [], van = vege || !ny && i === elso || V.lepes > 1 && i === mas, most = !vege && (V.lepes === 1 && i === elso || V.lepes === 2 && i === mas);
      for (j = 0; j < g; j++) { var sz = (j / g - (g === 4 ? .125 : .25)) * 2 * Math.PI; P1.push([cx + R1 * Math.cos(sz), cy + R1 * 1.05 * Math.sin(sz)]); }
      var b = esDoboz(cx - cw / 2 + 4, cy - ch / 2 + 4, cw - 8, ch - 8, most, N ? 8 : 14);
      if (vege || i === elso && (V.lepes > 1 || V.lepes === 1 && V.hiba) || i === mas && V.lepes === 2 && V.hiba) for (j = 0; j < g; j++) for (l = j + 1; l < g; l++) b += '<path d="M' + P1[j].map(pcF).join(" ") + ' L' + P1[l].map(pcF).join(" ") + '" stroke="#e0417a" stroke-width="' + (N ? 2.2 : 4) + '" stroke-linecap="round"/>';
      P1.forEach(function (p, j) { b += esGyerek(j, p[0], p[1], Math.min(R1 * .85, N ? 44 : 84)); });
      if (!van) b += BT_RAJZ.suruKod(cx, cy, cw * .82, ch * .8);
      s += ny ? esKopp(i, 1, cx, cy, cw, ch, vzLukt(cx, cy, cw * .48, pcF(ch * .47)) + b) : b;
    }
    return s;
  },
  /* a piros csapatai, aztán mindenki, a végén egy csapat, amire hárman gondoltak */
  csapat: function (x, N) {
    var m = x.m, V = x.vez, n = m.m[1], W = N ? 348 : 900, H = N ? 352 : 460, s = "", i, j, kw = N ? 52 : 92, ky = N ? 34 : 62, kh = N ? 48 : 88, rak = V.lepes === 0;
    var kartya = function (cx, cy, w, h, cs) { return '<rect x="' + pcF(cx - w / 2 + 2) + '" y="' + pcF(cy - h / 2 + 2) + '" width="' + pcF(w - 4) + '" height="' + pcF(h - 4) + '" rx="' + (N ? 7 : 12) + '" fill="#fffdf8" stroke="#c9b8e0" stroke-width="1.6"/>' + cs.map(function (q, k) { return q == null ? vzLukt(cx + (k - 1) * w * .29, cy + h * .3, w * .1, N ? 6 : 10) : esGyerek(q, cx + (k - 1) * w * .29, cy, Math.min(h * .82, w * .42)); }).join(""); };
    if (V.lepes < 2) {
      for (i = 0; i < n; i++) { var X = W / 2 + kw * (i - (n - 1) / 2), el = rak && V.jel.indexOf(i) >= 0; s += esKopp(i, rak, X, ky, kw, kh + 16, (rak && !el || !rak && !i ? vzLukt(X, ky + kh * .5, kw * .38, N ? 6 : 10) : "") + (el ? "" : esGyerek(i, X, ky, kh))); }
      if (rak) return s + kartya(W / 2, N ? 210 : 290, N ? 230 : 380, N ? 120 : 190, [0, 1, 2].map(function (j) { return V.jel[j]; }));
      var T = []; for (i = 1; i < n; i++) for (j = i + 1; j < n; j++) T.push([0, i, j]);
      var o = N ? T.length > 4 ? 3 : 2 : Math.min(5, T.length), sor = Math.ceil(T.length / o), y0 = N ? 68 : 124, cw = Math.min(N ? 160 : 176, (W - 12) / o), ch = Math.min(N ? 90 : 150, (H - y0 - 6) / sor);
      if (V.hiba) T.forEach(function (q, k) { var sr = Math.floor(k / o), db = Math.min(o, T.length - sr * o); s += kartya(W / 2 + cw * (k % o - (db - 1) / 2), y0 + ch * (sr + .5), cw, ch, q); });
      else s += [.2, .5, .8].map(function (q) { return BT_RAJZ.suruKod(W * q, (y0 + H) / 2, W * .4, (H - y0) * .85); }).join("");
      return s;
    }
    var ow = (W - 12) / n, oh = N ? 110 : 190, harom = V.lepes > 2;   /* mindenki, alatta: hány csapatra gondol */
    for (i = 0; i < n; i++) { var cx = 6 + ow * (i + .5); s += esDoboz(cx - ow / 2 + 3, 8, ow - 6, oh, harom && i < 3, N ? 7 : 12) + esGyerek(i, cx, N ? 42 : 72, N ? 50 : 100) + vzSzoveg(cx, N ? 104 : 180, m.egy, N ? 22 : 38); }
    if (harom) {
      var cy2 = N ? 236 : 335, w2 = N ? 220 : 360, h2 = N ? 110 : 170;
      s += [0, 1, 2].map(function (i) { return '<path d="M' + pcF(6 + ow * (i + .5)) + ' ' + (oh + 10) + ' L' + pcF(W / 2 + (i - 1) * w2 * .29) + ' ' + (cy2 - h2 / 2 + 6) + '" stroke="#e0a92e" stroke-width="' + (N ? 3 : 5) + '" stroke-dasharray="2 9" stroke-linecap="round"/>'; }).join("");
      s += '<rect class="zt-lukt" x="' + (W / 2 - w2 / 2 - 4) + '" y="' + (cy2 - h2 / 2 - 4) + '" width="' + (w2 + 8) + '" height="' + (h2 + 8) + '" rx="16" fill="#ffd95e"/>' + kartya(W / 2, cy2, w2, h2, [0, 1, 2]);
    }
    return s;
  },
  /* három sáv: egyjegyű, kétjegyű, háromjegyű; a számok tévedés után és a jó válasz után látszanak */
  otoszt: function (x, N) {
    var V = x.vez, C = x.m.m[1].split(""), W = N ? 348 : 900, s = "";
    if (V.lepes === 0) {
      var kw = N ? 62 : 140;
      return C.map(function (c, i) { var X = W / 2 + kw * (i - (C.length - 1) / 2), Y = N ? 160 : 210, el = V.jel.indexOf(i) >= 0; return esKopp(i, 1, X, Y, kw, kw * 1.3, (el ? "" : vzLukt(X, Y + kw * .52, kw * .4, N ? 7 : 13)) + esSzam(X, Y, kw * .86, kw, c, el ? "#ffe08a" : "#fff6da")); }).join("");
    }
    var K = [["5"], [], []], y = N ? 5 : 8, mag = N ? [50, 78, 212] : [74, 100, 272], cim = ["egyjegyű", "kétjegyű", "háromjegyű"];
    C.forEach(function (a) { if (a === "0") return; ["0", "5"].forEach(function (v) { K[1].push(a + v); }); C.forEach(function (b) { ["0", "5"].forEach(function (v) { K[2].push(a + b + v); }); }); });
    K.forEach(function (L, q) {   /* a háromjegyűeknél egy sorban ugyanaz a százas (telefonon két sorban, ha sok) */
      var hol = esHol(x, "j" + (q + 1)), bal = N ? 6 : 180, f = N ? 20 : 4, o = q < 2 ? Math.max(L.length, N ? 6 : 8) : C.length * 2 > 8 && N ? C.length : C.length * 2, sor = Math.ceil(L.length / o), w = Math.min(N ? 54 : 84, (W - bal - 16) / o), h = Math.min(N ? 30 : 60, (mag[q] - f - 10) / sor), ty = y + f + Math.max(0, (mag[q] - 4 - f - h * sor) / 2);
      s += esDoboz(6, y, W - 12, mag[q] - 4, hol === 1, N ? 8 : 12) + (N ? '<text x="14" y="' + (y + 16) + '" font-family="Fredoka,sans-serif" font-weight="600" font-size="14" fill="#4a3a6e">' + cim[q] + '</text>' : vzSzoveg(96, y + mag[q] / 2 + 5, cim[q], 24));
      if (hol === 2 || hol === 1 && V.hiba) L.forEach(function (t, i) { s += esSzam(bal + 4 + w * (i % o + .5), ty + h * (Math.floor(i / o) + .5), w, h, t); });
      else if (!hol) s += [.35, .65].map(function (k) { return BT_RAJZ.suruKod(bal + (W - bal) * k, y + mag[q] / 2, (W - bal) * .5, mag[q] * .8); }).join("");
      y += mag[q];
    });
    return s;
  }
};
function esTabla(x, keskeny) {
  var G = VZ_ELR[keskeny ? "keskeny" : "teljes"]; x.vez.uj = {};
  if (x.m.fal) return ES_KEP[x.m.fajta](x, keskeny);   /* a zászlók a bálterem falán lógnak: nincs tábla és füzetlap */
  return '<rect x="2" y="2" width="' + (G.w - 4) + '" height="' + (G.h - 4) + '" rx="' + G.r + '" fill="#fdf8ff" stroke="#c9a24f" stroke-width="' + (keskeny ? 2 : 3) + '"/>' + ES_KEP[x.m.fajta](x, keskeny);
}
