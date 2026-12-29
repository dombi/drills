/* ═══════════════ 🎁🐉 A KISSÁRKÁNY KARÁCSONYI KÜLSEJE: „CSILINGMANÓ” (képterv 2026-12-20) ═══════════════
   Négy egydarabos ruha (fej, nyak, láb, hát + farok) a sarkany-holmi.js recept-formájában. Csak a SH_HOLMI_BY-ban vannak:
   nem kérhetők, nem kerülnek a ládába. A doboz az odúban áll, a fel/le a kuldRajta-n át RÁTÉT: a gyerek ruháihoz nem nyúl. */
var KS = { zold: "#23a566", szold: "#14693f", piros: "#e5304a", sotet: "#8f1a31", prem: "#fffaf0" };
function ksPrem(a, c, b, n, r) { return karPrem(karIv(a, c, b, n), r); }
function ksSapka(p) {
  var kv = shSk(p.d, 2.4);
  return '<path d="M-20 -22C-22 -46 -20 -60 -41 -57C-30 -77 16 -74 25 -24Q2 -15 -20 -22Z" fill="' + KS.zold + '"' + shSk(KS.szold, 2.2) + "/>" +
    '<path d="M-19 -36Q0 -30 22 -38L24 -31Q2 -23 -20 -29Z" fill="' + KS.piros + '"/><path d="M-21 -52Q-4 -48 15 -54L18 -48Q-2 -41 -20 -45Z" fill="' + KS.piros + '"/>' +
    '<path d="M-27 -62C-14 -68 0 -66 8 -58" fill="none" stroke="#8fe0b4" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>' +
    '<g transform="translate(0 -6)"><path d="M-7 -23C-10 -34 -5 -40 -1 -42C0 -36 1 -30 1 -24Z" fill="' + p.szarv + '"' + kv + '/><path d="M7 -25C6 -36 11 -41 16 -42C16 -36 14 -30 13 -24Z" fill="' + p.szarv + '"' + kv + "/></g>" +
    ksPrem([-21, -20], [2, -14], [26, -22], 9, 4.2) + karCsengo(-42, -53, .85);
}
function ksSalIv(q) {   /* nyalókacsíkos sál egy másodfokú íven */
  var s = '<path d="M' + q[0].join(" ") + "Q" + q[1].join(" ") + " " + q[2].join(" ") + '" fill="none"' + shSk(KS.sotet, 12) + "/>";
  for (var i = 0; i < 8; i++) s += '<path d="' + shQResz(q[0], q[1], q[2], i / 8, (i + 1) / 8) + '" fill="none" stroke="' + (i % 2 ? KS.prem : KS.piros) + '" stroke-width="8.4"/>';
  return s;
}
function ksCsizma(x, szem) {
  var d = (szem ? shCsizmaSzem(x, false) : shCsizmaOldal(x)).slice(0, 2).join("").replace("#6a4f9e", KS.sotet).replace("#8fc8f0", KS.piros).replace(/#3f6f9e/g, KS.sotet);
  var orr = szem ? (x < 0 ? -1 : 1) : 1, ox = szem ? x + orr * 5 : x + 7;
  return '<path d="M' + shF(ox) + " -2.6q" + shF(6.4 * orr) + " .6 " + shF(5.4 * orr) + ' -6.2" fill="none"' + shSk(KS.sotet, 5) + '/><path d="M' + shF(ox) + " -2.6q" + shF(6.4 * orr) + " .6 " + shF(5.4 * orr) + ' -6.2" fill="none"' + shSk(KS.piros, 2.4) + "/>" + d +
    '<circle cx="' + shF(ox + 5.4 * orr) + '" cy="-9.4" r="2.5" fill="#ffd24d" stroke="#a8741a" stroke-width="1.1"/>' + ksPrem([x - 7.5, -12], [x, -11], [x + 7.5, -12], 4, 2.7);
}
function ksPuttony(x, y) {   /* ajándékos puttony: nyalókabot, mackó, csillag kandikál ki; talppont (x,y) = az alja közepe */
  return '<g transform="translate(' + x + " " + y + ')"><path d="M8 -20V-36q0 -7 -6.500 -7t-6.500 6" fill="none"' + shSk(KS.sotet, 5.4) + '/><path d="M8 -20V-36q0 -7 -6.500 -7t-6.500 6" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M8 -20V-36q0 -7 -6.500 -7t-6.500 6" fill="none" stroke="' + KS.piros + '" stroke-width="3.200" stroke-dasharray="3.4 3.4"/>' +
    '<g stroke="#7c4a24" stroke-width="1.5"><circle cx="-12" cy="-33" r="3" fill="#c98b52"/><circle cx="-3" cy="-33" r="3" fill="#c98b52"/><circle cx="-7.500" cy="-27" r="7" fill="#d79a62"/></g><ellipse cx="-7.500" cy="-24.500" rx="3.200" ry="2.400" fill="#f3d9b4"/><circle cx="-10" cy="-28.500" r="1" fill="#2c1b10"/><circle cx="-5" cy="-28.500" r="1" fill="#2c1b10"/><circle cx="-7.500" cy="-25.500" r=".9" fill="#2c1b10"/>' +
    '<path d="M-14 -22Q-18 -4 -11 -1Q0 2 11 -1Q18 -4 14 -22Z" fill="' + KS.zold + '"' + shSk(KS.szold, 2) + '/><path d="M-15 -12Q0 -8 15 -12" fill="none" stroke="#ffd24d" stroke-width="2.4"/>' + shCsillag(0, -10.500, 5.200, "#fff6c0").replace("/>", ' stroke="#a8741a" stroke-width="1"/>') +
    ksPrem([-14, -22], [0, -19], [14, -22], 7, 3) + "</g>";
}
function ksFarok(P, mx, my, f) {
  return karEgok(P, 4, 2.7) + '<g transform="translate(' + mx + " " + my + ") rotate(" + f + ')"><path d="M0 0C-4 -8 -13 -7 -11 -1C-13 5 -4 6 0 0C4 -8 13 -7 11 -1C13 5 4 6 0 0Z" fill="' + KS.piros + '"' + shSk(KS.sotet, 1.6) + '/><circle r="2.6" fill="#ffd24d" stroke="#a8741a" stroke-width="1"/></g>';
}
var KS_SZETT = ["ks-hat", "ks-lab", "ks-nyak", "ks-fej"];
[{ id: "ks-fej", hely: "fej", r: [["f", ksSapka, ""]] },
 { id: "ks-nyak", hely: "nyak", r: [["e", ksSalIv([[-5, -37], [11, -24], [29, -38]]) + karCsengo(12, -24, .8), ""]] },
 { id: "ks-lab", hely: "lab", r: LENY_HORGONY.oldal.lab.map(function (q) { return ["e", ksCsizma(q[0]), ""]; }) },
 { id: "ks-hat", hely: "hat", r: [["e", ksFarok([[-22, -14], [-40, -2], [-56, -16], [-49, -34]], -36, -8, 8) + '<path d="M-8 -50Q2 -48 6 -36" fill="none"' + shSk(KS.szold, 3.4) + "/>" + ksPuttony(-17, -36), ""]] }
].forEach(function (h) { h.tip = "ruha"; h.nev = ""; h.kulon = true; SH_HOLMI_BY[h.id] = h; });
function ksSapkaNezet(hatul) {
  return [[0, "fej", '<g transform="translate(0 -6)"><g' + (hatul ? ' transform="scale(-1 1)"' : "") + '><path d="M-23 -15C-24 -46 -4 -74 36 -54C22 -52 24 -36 23 -15Q0 -9 -23 -15Z" fill="' + KS.zold + '"' + shSk(KS.szold, 2.2) + '/><path d="M-22 -30Q0 -24 23 -30V-23Q0 -17 -23 -23Z" fill="' + KS.piros + '"/><path d="M-16 -45Q4 -38 25 -44L23.500 -37Q2 -32 -19 -38Z" fill="' + KS.piros + '"/>' + karCsengo(37, -50, .85) + "</g>" + ksPrem([-24, -14], [0, -8], [24, -14], 9, 4.200) + "</g>", 1],
    [0, "fej", function (p, R) { return lnNzSzarvak(p, R, -15); }]];
}
SH_NEZET["ks-fej"] = { elol: ksSapkaNezet(false), hatul: ksSapkaNezet(true) };
SH_NEZET["ks-nyak"] = { elol: [[0, "nyak", ksSalIv([[-19, -41], [0, -29], [19, -41]]) + karCsengo(0, -27, .85)]], hatul: [[0, "nyak", ksSalIv([[-20, -39], [0, -44], [20, -39]])]] };
SH_NEZET["ks-lab"] = {}; ["elol", "hatul"].forEach(function (n) { SH_NEZET["ks-lab"][n] = LENY_HORGONY[n].lab.map(function (q, k) { return [k, n === "elol" ? "elol" : "hatso", ksCsizma(q[0], true)]; }); });
SH_NEZET["ks-hat"] = {
  elol: [[0, "test", ksFarok([[10, -8], [28, -4], [42, -18], [38, -33]], 30, -8, -10) + '<path d="M-14 -46Q-12 -34 -14 -24M14 -46Q12 -34 14 -24" fill="none"' + shSk(KS.szold, 3.4) + "/>"]],
  hatul: [[0, "nyak", ksFarok([[6, -12], [12, -8], [27, -7], [32, -19]], 20, -8, -4)], [0, "elol", ksPuttony(0, -20)]]
};
function ksDoboz(nyitva) { return karDoboz(true, nyitva) + '<g transform="translate(12 -8)"><path d="M-9 -5H6L10 0L6 5H-9Z" fill="#fffaf0" stroke="#222" stroke-width="1.2"/>' + shMancs(-1, 0, 4, "#6a4f9e") + "</g>"; }

/* ── FEL ÉS LE ── mentés (lovanként): P().karacsony.sarkany = { hozva: 1 (a ló már odavitte), be: 1 (most rajta van),
   le: { hely: 1 } (ezen a helyen a gyerek azóta mást adott rá a ládából) } ── */
function ksTar() { var t = karTar(); if (!t.sarkany || typeof t.sarkany !== "object") t.sarkany = {}; return t.sarkany; }
/* a varázsalakhoz (sarkany-varazs.js) nincs karácsonyi rajz: azon nem látszik, a régi alakon visszajön (a mentés nem változik) */
function ksBe() { var p = typeof P === "function" && P(), k = p && p.karacsony && p.karacsony.sarkany; return !!(k && k.be); }
function ksRajta() { return ksBe() && saForma() !== "varazs"; }
function ksTakarja(hely) { return ksBe() && !(ksTar().le || {})[hely]; }
function ksTakar(hely) { return ksRajta() && ksTakarja(hely); }
function ksLeHely(hely) { if (ksRajta()) { var t = ksTar(); if (!t.le) t.le = {}; t.le[hely] = 1; } }
/* a kuldRajta hívja: a saját ruhák helyett a karácsonyi; amit a gyerek azóta ráadott, előrébb való.
   A készülő ruha (fog) csak a felrakás jelenetében látszik (KS_EPUL), utána visszajön a karácsonyi */
function ksRatet(l, fog) {   /* csak a régi alaknak (a tükör a varázsalak mellett is mutatja a régit, ezért ksBe) */
  if (!ksBe()) return l;
  fog = KS_EPUL && fog || {};
  l = l.filter(function (t) { return fog[t.h.hely] || !ksTakarja(t.h.hely); });
  KS_SZETT.forEach(function (id) { var h = SH_HOLMI_BY[id]; if (!fog[h.hely] && ksTakarja(h.hely)) l.push({ h: h, n: KULD_RESZ }); });
  return l.sort(function (x, y) { return SH_RUHA_REND.indexOf(x.h.hely) - SH_RUHA_REND.indexOf(y.h.hely); });
}

/* ── A DOBOZ AZ ODÚBAN ── a karácsonyfa alatt vár; koppintásra a ló a hátán odaviszi, és ott is marad ── */
var KS_HELY = { fa: [58, 474], nala: [48, 545], meret: 1.1, hat: 384 };   /* hat: a ló hátának magassága */
function ksDobozBelso(nyitva) { return '<g transform="scale(' + KS_HELY.meret + ')">' + ksDoboz(nyitva) + '<rect x="-30" y="-58" width="62" height="64" fill="transparent"/></g>'; }
function ksOduSVG() {   /* a lenyOduBelso hívja, ha a kissárkány itthon van */
  if (!KARACSONY_KINT && !ksRajta()) return "";
  var q = ksTar().hozva ? KS_HELY.nala : KS_HELY.fa;
  return '<g id="ks-doboz" style="transform:translate(' + q[0] + "px," + q[1] + 'px)" role="button" aria-label="A kissárkány karácsonyi doboza">' + ksDobozBelso(ksRajta()) + "</g>";
}
function ksOduKot(svg) {
  var d = svg.querySelector("#ks-doboz"); if (!d) return;
  d.addEventListener("click", function () {
    if (_shFut || _lnFut || KS_VAR) return;
    if (SH_ALSZIK) { SH_ALSZIK = false; lenyOduFrissit(); }   /* az ágyában aludt: felkel hozzá */
    if (saForma() === "varazs") { hangGomb(); saMondja("Ez a régi alakomra való!"); return; }
    if (ksTar().hozva) { ksValt(); return; }
    hangGomb();
    if (ODU_FEKSZIK) { KS_VAR = true; oduFelkel(false, function () { KS_VAR = false; if (oduAktiv()) ksViszi(); }); setTimeout(function () { KS_VAR = false; }, 6000); }
    else ksViszi();
  });
}
var KS_VAR = false;   /* a ló épp felkel */
/* a kölyök újrarajzolása a helyén (nem ugrik vissza a kezdőhelyére) */
function ksUjrarajz() {
  var flip = document.querySelector("#odu-szoba #ln-fioka-flip"), r = flip && flip.querySelector("#ln-fioka-hop > g"); if (!r) return null;
  lenyNezetMutat(flip, null);
  r.innerHTML = shKolyokRajz(lenyPal(), { epul: 1 });
  return flip;
}
/* a felrakás jelenete (sarkany-holmi.js kuldFelrakJelenet) ruhánál: közben a készülő ruha látszik a karácsonyi helyén */
var KS_EPUL = false, _ksEpulIdo = 0;
function ksEpul(be) {
  clearTimeout(_ksEpulIdo); if (!ksRajta()) { KS_EPUL = false; return; }
  if (be) { KS_EPUL = true; ksUjrarajz(); return; }
  _ksEpulIdo = setTimeout(function () { KS_EPUL = false; ksUjrarajz(); }, 2600);
}
/* fel vagy le, a kölyök ott marad, ahol épp áll */
function ksValt() {
  var t = ksTar(), be = !t.be, d = document.querySelector("#odu-szoba #ks-doboz");
  if (be) { t.be = 1; t.le = {}; hangCsilla(); hangJo(); } else { delete t.be; delete t.le; hangGomb(); }
  ment();
  var flip = ksUjrarajz();
  if (flip) {
    _shFut = true; lenyPorog(flip, 1200, function () { _shFut = false; });
  }
  if (!d) return;
  d.innerHTML = ksDobozBelso(be);
  if (be) d.insertAdjacentHTML("beforeend", shSzikra(0, -40, 34));
}
/* A LÓ ODAVISZI: a fához megy, a doboz a hátára ugrik, a sárkányhoz fordul vele, leteszi, és kinyílik */
function ksViszi() {
  var d = document.querySelector("#odu-szoba #ks-doboz"), mozgo = $("odu-uni-mozgo"), kesz = false, mp = nyugiMod() ? 0 : .6;
  if (!d || !mozgo) return;
  _shFut = true;
  function tol(x, y, t) { d.style.transition = t ? "transform " + t + "s cubic-bezier(.3,-.5,.5,1.2)" : "none"; d.style.transform = "translate(" + shF(x) + "px," + shF(y) + "px)"; }
  function el() { return d.isConnected && oduAktiv(); }
  function vege() {   /* egyszer fut le, akkor is, ha a ló közben máshová indult */
    if (kesz || !el()) return; kesz = true;
    ksTar().hozva = 1; _shFut = false;
    ksValt();
    var h = kuldKolyokHol(), g = document.querySelector("#odu-szoba #leny-odu");
    if (h && g) shBuborek(g, h[0] + 56, h[1] - 100, "Nekem hoztad? Köszönöm!", 1, lnIdo);
    mondd((lenyTar().nev || "A kissárkány") + ": Nekem hoztad? Köszönöm!");
    lnIdo(2600, oduUniHaza);
  }
  function letesz() {
    if (kesz || !el()) return;
    var x = ODU_UNI.x;
    document.querySelector("#odu-szoba #leny-odu").appendChild(d); tol(x, KS_HELY.hat, 0); void d.getBBox(); d.getBoundingClientRect();
    tol(KS_HELY.nala[0], KS_HELY.nala[1], mp);
    lnIdo(mp * 1000 + 200, vege);
  }
  oduUniSetal(150, function () {
    if (kesz || !el()) return;
    tol(150, KS_HELY.hat, mp);
    lnIdo(mp * 1000 + 150, function () {
      if (kesz || !el()) return;
      mozgo.appendChild(d); tol(ODU_UNI_RAJZ, KS_HELY.hat, 0);   /* innentől a lóval együtt mozog */
      hangCsilla();
      oduUniSetal(250, function () { lnIdo(250, letesz); });
    });
  });
  lnIdo(9000, function () { if (!kesz && el()) { document.querySelector("#odu-szoba #leny-odu").appendChild(d); tol(KS_HELY.nala[0], KS_HELY.nala[1], 0); vege(); } });
}
