/* ============ 10e0) PRÓBAFÜLKE — a fodrászat és a Szabóság közös elemei ============
   Terv: terv/korona-kopeny-rajzterv.html 4. rész (jóváhagyva 2026-12-05, Gergő szabálya: egy mozdulat = egy sablon).
   Ugyanaz a hely, ugyanaz a kinézet, ugyanaz a működés mindkét helyen (a szalonSVG 400×300-as keretében):
     • szekrény (balra, x8 y48 100×214): 2 oszlop × 4 sor, ✓ vagy fehér-kék árcímke, ◀ 1/3 ▶ lapozó
     • polcok a falon (pfPolc): a falipolc fent középen (lapozós) és a kis polc jobbra fent; a pult jobbra (3 hely)
     ⚠️ Az ELRENDEZÉS is közös (a producer, 2026-12-05): minden fajta tárgynak saját bútora van, mindig ugyanott —
        fodrászat: festék = szekrény · lakk = falipolc · szőrfesték = kis polc · kefe = pult;
        Szabóság: hátra valók = szekrény · fejdísz = falipolc · nyak- és farokdísz = kis polc · lábdísz = pult.
     • levevő eszköz (a szekrény előtt a padlón): 🧽 lemosó szivacs vagy 🪝 levevő akasztó — előbb az eszköz, aztán a hely
     • beszédbuborék (jobbra, a fej magasságában), rózsaszín
     • vásárló-ablak (szalon-dlg; „also” = lent, hogy a próba látsszon): kép, név, ár, pénznem; kevés pénznél kedves mondat
     • próba-időzítő: 2 mp „Így néznél ki!”, utána a vásárló-ablak
   Új hely = ezekből épül; a hely saját dolga csak a tételek képe és az, hogy mi történik a koppintásra. */
var PF_PROBA_MS = 2000;
var _pfProbaT = null;

function pfPenzJel(penz) { return penz === "csillampor" ? "✨" : "💧"; }
function pfPenzNev(penz) { return penz === "csillampor" ? "csillámpor" : "tündérharmat"; }
function pfPenzVan(penz) { return penz === "csillampor" ? (P().csillampor || 0) : (P().tunderharmat || 0); }

/* zöld ✓ (megvan) — a tétel jobb felső sarkában */
function pfPipa(x, y, r) {
  r = r || 6;
  return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#3fae6a" stroke="#fff" stroke-width="1.5"/>' +
    '<text x="' + x + '" y="' + (y + r * 0.46) + '" text-anchor="middle" font-size="' + (r * 1.25) + '" font-weight="900" fill="#fff">✓</text>';
}
/* kis fehér-kék árcímke a polcokra (ugyanaz, mint a nagy, kisebben); x, y = a bal felső sarka */
function pfArCimkeKicsi(x, y, ar, penz) {
  var w = String(ar).length > 2 ? 20 : 17;
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="9" rx="4.5" fill="#fff" stroke="#39b7d6" stroke-width="1"/>' +
    '<text x="' + (x + w / 2) + '" y="' + (y + 6.6) + '" text-anchor="middle" font-size="5.6" font-weight="800" fill="#1587b3">' + ar + ' ' + pfPenzJel(penz) + '</text>';
}
/* POLC a falon: háttér, (felvillanás), polcdeszkák, lapozó. o = { x, y, w, h, hatter, deszkak: [[x, y, w, vastag]], villan,
   lap, lapok, lapCls, lapozo: { bal: [x, y], jobb: [x, y], szam: [x, y] } } — a tételeket a hely rajzolja rá */
function pfPolc(o) {
  var s = '<rect x="' + o.x + '" y="' + o.y + '" width="' + o.w + '" height="' + o.h + '" rx="6" fill="' + o.hatter + '" opacity="' + (o.attetszo || .7) + '"/>';
  if (o.villan) s += '<rect class="szalon-villan" x="' + o.x + '" y="' + o.y + '" width="' + o.w + '" height="' + o.h + '" rx="6" fill="none" stroke="#f0a800" stroke-width="3"/>';
  o.deszkak.forEach(function (d) { s += '<rect x="' + d[0] + '" y="' + d[1] + '" width="' + d[2] + '" height="' + d[3] + '" rx="1.5" fill="#b0733f"/>'; });
  if (o.lapok > 1 && o.lapozo) {
    var L = o.lapozo;
    s += '<g class="' + o.lapCls + '" data-d="-1" opacity="' + (o.lap > 0 ? 1 : 0.3) + '"><circle cx="' + L.bal[0] + '" cy="' + L.bal[1] + '" r="11" fill="transparent"/><circle cx="' + L.bal[0] + '" cy="' + L.bal[1] + '" r="7" fill="#ffd9a0"/><text x="' + L.bal[0] + '" y="' + (L.bal[1] + 3) + '" text-anchor="middle" font-size="8" font-weight="900" fill="#7a1818">◀</text></g>';
    s += '<g class="' + o.lapCls + '" data-d="1" opacity="' + (o.lap < o.lapok - 1 ? 1 : 0.3) + '"><circle cx="' + L.jobb[0] + '" cy="' + L.jobb[1] + '" r="11" fill="transparent"/><circle cx="' + L.jobb[0] + '" cy="' + L.jobb[1] + '" r="7" fill="#ffd9a0"/><text x="' + L.jobb[0] + '" y="' + (L.jobb[1] + 3) + '" text-anchor="middle" font-size="8" font-weight="900" fill="#7a1818">▶</text></g>';
    s += '<text x="' + L.szam[0] + '" y="' + L.szam[1] + '" text-anchor="middle" font-size="7.5" font-weight="800" fill="#7a1818">' + (o.lap + 1) + '/' + o.lapok + '</text>';
  }
  return s;
}
/* a fodrászat két falipolca: a nagy fent középen (lapozós) és a kis polc jobbra fent */
function pfFalipolc(villan, lap, lapok, lapCls) {
  return pfPolc({ x: 114, y: 2, w: 184, h: 58, hatter: "#eaf6fb", deszkak: [[132, 31, 148, 4], [132, 56, 148, 4]], villan: villan,
    lap: lap, lapok: lapok, lapCls: lapCls, lapozo: { bal: [122, 31], jobb: [290, 31], szam: [122, 52] } });
}
function pfKisPolc(villan) {
  return pfPolc({ x: 301, y: 2, w: 97, h: 58, hatter: "#fdf0fa", attetszo: .8, deszkak: [[303, 29, 93, 3.5], [303, 56, 93, 3.5]], villan: villan });
}
/* a pult jobbra (a kefék helye): deszka + felirat alatta */
function pfPult(felirat) {
  return '<rect x="292" y="108" width="104" height="7" rx="2" fill="#b06fd0"/>' +
    '<text x="345" y="127" text-anchor="middle" font-size="8.5" font-weight="700" fill="#8a4fd0" font-style="italic">' + felirat + '</text>';
}
/* fehér-kék árcímke (x = közép, y = a címke teteje); szoveg: ha van, az ár helyett ez áll (pl. 🎁) */
function pfArCimke(x, y, ar, penz, szoveg) {
  return '<rect x="' + (x - 15) + '" y="' + y + '" width="30" height="11" rx="5.5" fill="#fff" stroke="#39b7d6" stroke-width="1.2"/>' +
    '<text x="' + x + '" y="' + (y + 8.5) + '" text-anchor="middle" font-size="7.5" font-weight="800" fill="#1587b3">' + (szoveg || (ar + ' ' + pfPenzJel(penz))) + '</text>';
}

/* SZEKRÉNY. o = { cim, tetelek: [{ id, megvan, kezben, ar, penz, kep: function (tx, ty) → svg, cls, attr }],
                    lap, lapok, villan (bool), cls: a tételek osztálya, lapCls: a lapozóé }
   A tétel-közép: tx = 33 + (j % 2) * 50, ty = 82 + ⌊j / 2⌋ * 42 (a festékszekrény rácsa). */
function pfSzekreny(o) {
  var y0 = o.y || 48, h = 262 - y0;   /* o.y: a fodrászatban lejjebb kezdődik (fölötte a szárnyfesték-polc), az alja mindig 262 */
  var s = '<rect x="8" y="' + y0 + '" width="100" height="' + h + '" rx="4" fill="#7a1818" stroke="#5c1010" stroke-width="2"/>';
  s += '<text x="58" y="' + (y0 + 13) + '" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffd9a0" font-style="italic">' + o.cim + '</text>';
  if (o.villan) s += '<rect class="szalon-villan" x="8" y="' + y0 + '" width="100" height="' + h + '" rx="4" fill="none" stroke="#f0a800" stroke-width="3.5"/>';
  o.tetelek.forEach(function (t, j) {
    var tx = 33 + (j % 2) * 50, ty = y0 + 34 + Math.floor(j / 2) * 42;
    s += '<g class="' + o.cls + '" ' + t.attr + '>';
    s += '<rect x="' + (tx - 24) + '" y="' + (ty - 18) + '" width="48" height="42" fill="transparent"/>';   /* koppintó-felület */
    if (t.kezben) s += '<circle cx="' + tx + '" cy="' + ty + '" r="23" fill="url(#szalon-ecset-feny)"/>';
    s += t.kep(tx, ty);
    s += t.megvan ? pfPipa(tx + 14, ty - 12) : pfArCimke(tx, ty + 15, t.ar, t.penz);
    s += '</g>';
  });
  if (o.lapok > 1) {
    s += '<g class="' + o.lapCls + '" data-d="-1" opacity="' + (o.lap > 0 ? 1 : 0.35) + '"><circle cx="24" cy="250" r="12" fill="transparent"/><circle cx="24" cy="250" r="9" fill="#ffd9a0"/><text x="24" y="254" text-anchor="middle" font-size="10" font-weight="900" fill="#7a1818">◀</text></g>';
    s += '<text x="58" y="254" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffd9a0">' + (o.lap + 1) + ' / ' + o.lapok + '</text>';
    s += '<g class="' + o.lapCls + '" data-d="1" opacity="' + (o.lap < o.lapok - 1 ? 1 : 0.35) + '"><circle cx="92" cy="250" r="12" fill="transparent"/><circle cx="92" cy="250" r="9" fill="#ffd9a0"/><text x="92" y="254" text-anchor="middle" font-size="10" font-weight="900" fill="#7a1818">▶</text></g>';
  }
  return s;
}
/* lapozás-segéd: a lap a [0, lapok-1] sávba */
function pfLapok(db, oldal) { return Math.max(1, Math.ceil(db / oldal)); }
function pfLapSzorit(lap, lapok) { return Math.max(0, Math.min(lap, lapok - 1)); }

/* LEVEVŐ ESZKÖZ a szekrény előtt a padlón: fajta "szivacs" (🧽 lemosó) | "akaszto" (🪝 levevő); attr: a koppintás adatai */
function pfLevevo(fajta, kezben, cls, attr) {
  var s = '<g class="' + cls + '" ' + attr + '><rect x="14" y="266" width="74" height="30" fill="transparent"/>' +
    (kezben ? '<circle cx="40" cy="280" r="22" fill="url(#szalon-ecset-feny)"/>' : '');
  if (fajta === "akaszto") s +=
    '<path d="M40 268 q0 -5 4 -5 q4 0 4 4 q0 3 -4 4 l-4 2" fill="none" stroke="#8a6a4a" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M40 273 L24 287 Q22 290 26 290 L54 290 Q58 290 56 287 Z" fill="none" stroke="#b0733f" stroke-width="3" stroke-linejoin="round"/>' +
    '<text x="62" y="284" font-size="8.5" font-weight="800" fill="#5a3a90">levevő</text>';
  else s +=
    '<rect x="23" y="270" width="34" height="20" rx="7" fill="#ffe36b" stroke="#c9a21a" stroke-width="1.5"/>' +
    '<circle cx="33" cy="277" r="2" fill="#e6c23a"/><circle cx="45" cy="283" r="2.4" fill="#e6c23a"/><circle cx="48" cy="275" r="1.5" fill="#e6c23a"/>' +
    '<text x="62" y="284" font-size="8.5" font-weight="800" fill="#5a3a90">lemosó</text>';
  return s + '</g>';
}

/* sortördelés a beszédbuborékhoz (n = kb. ennyi betű fér egy sorba) */
function pfTordel(t, n) {
  var sor = [], most = "";
  String(t).split(" ").forEach(function (w) { if ((most + " " + w).trim().length > n && most) { sor.push(most); most = w; } else most = (most + " " + w).trim(); });
  if (most) sor.push(most);
  return sor;
}
/* BESZÉDBUBORÉK: jobbra, a fejjel egy magasságban (y 136-tól), a csőre balra mutat */
function pfBuborek(szoveg) {
  var sorok = pfTordel(szoveg, 19), bh = Math.max(34, 14 + sorok.length * 12), ty = 136 + (bh - sorok.length * 12) / 2 + 9;
  var s = '<path d="M302 136 h88 a8 8 0 0 1 8 8 v' + (bh - 16) + ' a8 8 0 0 1 -8 8 h-88 a8 8 0 0 1 -8 -8 v-' + (bh - 26) + ' l-8 -4 l8 -4 v-2 a8 8 0 0 1 8 -8 Z" fill="#fff" stroke="#e0417a" stroke-width="1.6"/>';
  sorok.forEach(function (t, k) { s += '<text x="346" y="' + (ty + k * 12) + '" text-anchor="middle" font-size="9.5" font-weight="800" fill="#e0417a">' + t + '</text>'; });
  return s;
}

/* VÁSÁRLÓ-ABLAK. o = { kep: svg-html, nev, ar, penz: "tunderharmat" | "csillampor", also: bool }
   Gombok: #pf-dlg-igen (csak ha van elég) és #pf-dlg-nem — a hely köti be őket (pfDlgKot). */
function pfDlgHTML(o) {
  if (!o) return "";
  var eleg = pfPenzVan(o.penz) >= o.ar;
  var h = '<div class="szalon-dlg' + (o.also ? ' also' : '') + '"><div class="szalon-dlg-kartya">' + o.kep;
  if (eleg) {
    h += '<p>' + o.nev + '<br>Megveszed ' + o.ar + ' ' + pfPenzJel(o.penz) + '-ért?</p>';
    h += '<div class="szalon-dlg-gombok"><button class="kis-gomb" id="pf-dlg-igen">Igen ✓</button> <button class="kis-gomb" id="pf-dlg-nem">Mégse</button></div>';
  } else {
    h += '<p>' + o.nev + '<br>' + pfKevesMondat(o.penz) + '</p>';
    h += '<div class="szalon-dlg-gombok"><button class="kis-gomb" id="pf-dlg-nem">Rendben</button></div>';
  }
  return h + '</div></div>';
}
function pfKevesMondat(penz) {
  return penz === "csillampor" ? "Ehhez még kell egy kis csillámpor. Matekozással gyűjthetsz! ✨"
                               : "Ehhez még kell egy kis tündérharmat. Ügyes kitartással gyűjthetsz! 💧";
}
/* a kimondott kérdés a vásárló-ablakhoz (a felirat ugyanezt mondja) */
function pfDlgMondd(nev, ar, penz) {
  if (pfPenzVan(penz) >= ar) mondd(nev + ". Megveszed " + ar + " " + pfPenzNev(penz) + "ért?");
  else mondd(pfKevesMondat(penz).replace(/ [✨💧]$/, ""));
}
function pfDlgKot(igen, nem) {
  var a = document.getElementById("pf-dlg-igen"); if (a) a.addEventListener("click", igen);
  var b = document.getElementById("pf-dlg-nem"); if (b) b.addEventListener("click", nem);
}

/* PRÓBA-IDŐZÍTŐ: 2 mp múlva fn (ha közben nem állították le) */
function pfProbaIndit(fn) {
  pfProbaVege();
  _pfProbaT = setTimeout(function () { _pfProbaT = null; fn(); }, PF_PROBA_MS);
}
function pfProbaVege() { clearTimeout(_pfProbaT); _pfProbaT = null; }
function pfProbaFelirat() { return '<text x="208" y="238" text-anchor="middle" font-size="9" font-weight="800" fill="#8a4fd0">✨ próba ✨</text>'; }
