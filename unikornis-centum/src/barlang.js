/* ═════════════════ 6j0b) 🔮 VISSZHANG-BARLANG — a térkép-pontról nyíló külön világ (Barlangvilág, 1. kód-kör, 2026-12-14) ═════════════════
   Terv: terv/barlangvilag-tervlap.html (✅ B1–B8) · rajzterv: terv/barlangvilag-rajzterv.html (✅ 1–3 A) · rajz: terv/barlang-export.py.
   A barlang EGY KÖZELKÉP a közös motorban (helyek.js HELYEK.barlang; séta, helyek, vissza: hely.js). Itt csak két dolog él:
   • HELY_KAPU.barlang — mikor nyílik a térképen (B3): ha a barlang pályái közül legalább egy látszik a gyereknek a pulton
     (a meglévő pult-irányítás: alap < csoport < egyéni — nem új rendszer). Ma még egy pályája sincs → mindenkinek zárva: a gyerek a
     mai visszhangot látja. Fejlesztői próba: ?barlangproba (csak az adott betöltésre, semmit nem ment).
   • HELY_ATMENET.lemenet — a lemenetel (B4, rajzterv 3. pont): ② elsötétül, a szarv fénykore marad · ③ a fénykör a kanyargó
     kristálylépcsőn lefelé indul, felirat: „Le a barlangba!” · ④ lent egymás után kigyúlnak a kristályok. Első alkalommal kb. 4 mp,
     utána kb. 1,5 mp; koppintásra mindig átugorható; nyugalmas módban áttűnés. Vissza: „Fel a napra!” (fordítva, rövid).
   A gyerek SAJÁT unikornisa megy le (renderer.js unikornisSVG); a szarv fénye a fénykör. A jutalmak, a haladás: a közös modulok (B8). */
var BARLANG_PROBA = /[?&]barlangproba\b/.test(location.search);
var BL_NS = "http://www.w3.org/2000/svg";

/* a barlang pályái (minden szint: HELYEK.barlang, később "barlang-2" …) */
function barlangPalyak() {
  var ids = [];
  Object.keys(HELYEK).forEach(function (t) {
    if (t !== "barlang" && t.indexOf("barlang-") !== 0) return;
    HELYEK[t].helyek.forEach(function (h) { ids = ids.concat((h.cel && h.cel.palyak) || []); });
  });
  return ids;
}
HELY_KAPU.barlang = function (L) {
  if (BARLANG_PROBA) return true;
  var ids = barlangPalyak(); if (!ids.length || !L || !L.regiok) return false;
  return Object.keys(L.regiok).some(function (r) { return (L.regiok[r] || []).some(function (rec) { return rec && rec.pa && ids.indexOf(rec.pa.id) >= 0; }); });
};

/* ── a lemenetel rajza (a rajzterv 3. pontja: kristálylépcső, fénykör, mély lila — nem fekete) ── */
var BL_DEFS = '<linearGradient id="bl-ejjel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f2647"/><stop offset="1" stop-color="#40345e"/></linearGradient>' +
  '<radialGradient id="bl-fenykor"><stop offset="0" stop-color="#fffbea" stop-opacity=".95"/><stop offset=".55" stop-color="#f3e7ff" stop-opacity=".6"/><stop offset="1" stop-color="#f3e7ff" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="bl-ko2" x1="0" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="#e2d6ee"/><stop offset=".6" stop-color="#c8b7dc"/><stop offset="1" stop-color="#a58fbf"/></linearGradient>' +
  '<linearGradient id="bl-k-lila" x1="0" y1="0" x2=".45" y2="1"><stop offset="0" stop-color="#f3ecff"/><stop offset=".5" stop-color="#b79cf0"/><stop offset="1" stop-color="#7a5fc0"/></linearGradient>' +
  '<linearGradient id="bl-k-kek" x1="0" y1="0" x2=".45" y2="1"><stop offset="0" stop-color="#e8f5ff"/><stop offset=".5" stop-color="#8fc4f2"/><stop offset="1" stop-color="#5687c2"/></linearGradient>' +
  '<radialGradient id="bl-kigyul"><stop offset="0" stop-color="#fffdf2" stop-opacity=".95"/><stop offset=".4" stop-color="#e9dcff" stop-opacity=".7"/><stop offset="1" stop-color="#b79cf0" stop-opacity="0"/></radialGradient>';
function blF(n) { return (+n).toFixed(1); }
function blKristaly(x, y, h, w, sz, dol) {   /* a rajzterv kristálya (barlang-export.py kristaly) — kicsiben, a lépcső mellé */
  var t = -h, s = -h * .72, a = w / 2;
  return '<g transform="translate(' + blF(x) + ' ' + blF(y) + ') rotate(' + dol + ')"><path d="M' + blF(-a) + ' 0 L' + blF(-a) + ' ' + blF(s) + ' Q' + blF(-a * .4) + ' ' + blF(t * .93) + ' 0 ' + blF(t) +
    ' Q' + blF(a * .4) + ' ' + blF(t * .93) + ' ' + blF(a) + ' ' + blF(s) + ' L' + blF(a) + ' 0 Q0 ' + blF(w * .2) + ' ' + blF(-a) + ' 0Z" fill="url(#bl-k-' + sz + ')" stroke="#5a4a72" stroke-width="1.1" stroke-linejoin="round"/></g>';
}
function blLepcso(x0, y0, n, dx, dy, w0, dw) {   /* kanyargó kristálylépcső fentről lefelé (rajzterv lepcso) */
  var o = "";
  for (var i = 0; i < n; i++) {
    var x = x0 + i * dx + Math.sin(i * .9) * 9, y = y0 + i * dy, w = w0 + i * dw;
    o += '<path d="M' + blF(x - w / 2) + ' ' + blF(y) + ' Q' + blF(x) + ' ' + blF(y - 5) + ' ' + blF(x + w / 2) + ' ' + blF(y) + ' L' + blF(x + w / 2) + ' ' + blF(y + 7) + ' Q' + blF(x) + ' ' + blF(y + 11) + ' ' + blF(x - w / 2) + ' ' + blF(y + 7) + 'Z" fill="url(#bl-ko2)" stroke="#5a4a72" stroke-width="1.2"/>' +
         '<path d="M' + blF(x - w / 2 + 3) + ' ' + blF(y) + ' Q' + blF(x) + ' ' + blF(y - 4) + ' ' + blF(x + w / 2 - 3) + ' ' + blF(y) + '" fill="none" stroke="#fff" stroke-width="1.4" opacity=".85"/>';
    if (i % 3 === 1) o += blKristaly(x + w / 2 + 3, y + 6, 10, 4.5, i % 2 ? "lila" : "kek", 14);
  }
  return o;
}
/* a lépcső fokai (ugyanazok a számok, mint a rajzolásnál): ezeken lépked le a fénykör */
function blLepcsoPont(i) { return [70 + i * 12 + Math.sin(i * .9) * 9, 62 + i * 16]; }
/* a lemenetel képe: mély lila, a lépcső, a fénykörben a gyerek unikornisa (a szarvánál a fény) */
function blKep() {
  var u = 0.36, p0 = blLepcsoPont(0);
  return '<svg viewBox="-40 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs>' + BL_DEFS + '</defs>' +
    '<rect x="-400" y="-300" width="1040" height="770" fill="url(#bl-ejjel)"/>' +
    '<g class="bl-lepcso" opacity="0">' + blLepcso(70, 62, 7, 12, 16, 22, 3.4) + '</g>' +
    '<g class="bl-csillan">' + [[40, 40, 3], [200, 60, 2.5], [180, 140, 2], [26, 120, 2.4]].map(function (c, i) {
      return '<path d="M' + c[0] + ' ' + (c[1] - c[2]) + ' L' + (c[0] + c[2] * .3) + ' ' + (c[1] - c[2] * .3) + ' L' + (c[0] + c[2]) + ' ' + c[1] + ' L' + (c[0] + c[2] * .3) + ' ' + (c[1] + c[2] * .3) +
        ' L' + c[0] + ' ' + (c[1] + c[2]) + ' L' + (c[0] - c[2] * .3) + ' ' + (c[1] + c[2] * .3) + ' L' + (c[0] - c[2]) + ' ' + c[1] + ' L' + (c[0] - c[2] * .3) + ' ' + (c[1] - c[2] * .3) + 'Z" fill="#bba6e6">' +
        '<animate attributeName="opacity" values=".2;1;.2" dur="2.4s" begin="-' + (i * .6) + 's" repeatCount="indefinite"/></path>';
    }).join("") + '</g>' +
    '<g class="bl-menet" transform="translate(' + blF(p0[0]) + ' ' + blF(p0[1] - 4) + ')">' +
      '<circle class="bl-kor" cx="10" cy="-34" r="34" fill="url(#bl-fenykor)"/>' +
      '<g transform="scale(' + u + ')">' + unikornisSVG("bl-uni", LENYEK[mentes.leny], 1, P().oltozet) + '</g>' +
    '</g></svg>';
}
function blGyors() { return nyugiMod() || !!window.__UC_GYORS || (typeof lkCsokkent === "function" && lkCsokkent()); }
function blMarad(M) { return VILAG_M === M && M.svg.isConnected && $("kepernyo-fomenu").classList.contains("aktiv"); }
var BL_ELSO = false;   /* most volt-e az első lemenetel (a ④ ehhez igazodik) */

HELY_ATMENET.lemenet = {
  /* ② + ③: a ráközelítés után (a táj már elhalványult) — a végén nyit() rajzolja a barlangot */
  be: function (M, h, nyit) {
    var B = P().bemutatva || (P().bemutatva = {});
    BL_ELSO = !B.barlangLe;
    if (blGyors()) { mondd("Le a barlangba!"); nyit(); return; }
    if (BL_ELSO) { B.barlangLe = 1; ment(); }
    var T = BL_ELSO ? { sotet: 450, feny: 650, le: 1500 } : { sotet: 150, feny: 150, le: 550 };
    var d = el("div", "barlang-atmenet"); d.innerHTML = blKep(); M.host.appendChild(d);
    var svg = d.querySelector("svg"), lep = svg.querySelector(".bl-lepcso"), men = svg.querySelector(".bl-menet"), kor = svg.querySelector(".bl-kor");
    var idk = [], kesz = false;
    function vege() {
      if (kesz) return; kesz = true; idk.forEach(clearTimeout);
      if (!blMarad(M)) { if (d.parentNode) d.parentNode.removeChild(d); return; }
      nyit();   /* a host tartalma (az átmenet is) kicserélődik a barlang képére */
    }
    d.addEventListener("click", vege);   /* koppintásra mindig átugorható */
    d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: T.sotet, fill: "forwards" });
    kor.style.transformBox = "fill-box"; kor.style.transformOrigin = "50% 50%";
    kor.animate([{ transform: "scale(.1)", opacity: 0 }, { transform: "scale(1.15)", opacity: 1 }, { transform: "scale(1)", opacity: 1 }], { duration: T.sotet + T.feny, easing: "ease-out", fill: "forwards" });
    idk.push(setTimeout(function () {   /* ③ a fénykör lefelé indul a lépcsőn */
      if (kesz) return;
      mondd("Le a barlangba!");
      lep.animate([{ opacity: 0 }, { opacity: 1 }], { duration: Math.min(400, T.le / 3), fill: "forwards" });
      var kf = [];
      for (var i = 0; i <= 6; i++) { var p = blLepcsoPont(i); kf.push({ transform: "translate(" + blF(p[0]) + "px," + blF(p[1] - 4) + "px)" }); }
      men.animate(kf, { duration: T.le, easing: "ease-in-out", fill: "forwards" });
    }, T.sotet + T.feny));
    idk.push(setTimeout(vege, T.sotet + T.feny + T.le + 120));
  },
  /* ④ a kész barlangban: sötétből egymás után kigyúlnak a kristályok */
  utana: function (M) {
    var st = M.svg.style;
    if (blGyors()) { st.opacity = "0"; requestAnimationFrame(function () { st.transition = "opacity .35s"; st.opacity = "1"; }); return; }
    var ido = BL_ELSO ? 1500 : 650;
    st.filter = "brightness(.32) saturate(.7)";
    var g = document.createElementNS(BL_NS, "g"); g.setAttribute("pointer-events", "none"); g.setAttribute("class", "bl-kigyul");
    var pontok = [[150, 100], [235, 500], [120, 440], [800, 560], [660, 590], [940, 585], [800, 640], [1505, 432], [1096, 300], [524, 316]];   /* lépcső, falkristályok, a terem csokra */
    g.innerHTML = '<defs>' + BL_DEFS + '</defs>' + pontok.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="70" fill="url(#bl-kigyul)" opacity="0"/>'; }).join("");
    M.svg.appendChild(g);
    var kesz = false, fedo = el("div", "barlang-atmenet atlatszo");
    function vege() {
      if (kesz) return; kesz = true;
      st.transition = "filter .25s"; st.filter = "";
      if (g.parentNode) g.parentNode.removeChild(g);
      if (fedo.parentNode) fedo.parentNode.removeChild(fedo);
    }
    fedo.addEventListener("click", vege); M.host.appendChild(fedo);
    requestAnimationFrame(function () { st.transition = "filter " + (ido / 1000) + "s ease-out"; st.filter = "brightness(1) saturate(1)"; });
    [].forEach.call(g.querySelectorAll("circle"), function (c, i) {
      c.animate([{ opacity: 0 }, { opacity: .95 }, { opacity: 0 }], { duration: ido * .55, delay: i * ido * .45 / pontok.length, fill: "forwards" });
    });
    setTimeout(vege, ido + 150);
  },
  /* vissza: „Fel a napra!” — a kristályok elhalványulnak, a fénykör fölfelé száll (rövid) */
  fel: function (M, tovabb) {
    mondd("Fel a napra!");
    if (blGyors()) { tovabb(); return; }
    var d = el("div", "barlang-atmenet"); d.innerHTML = blKep(); M.host.appendChild(d);
    var svg = d.querySelector("svg"), men = svg.querySelector(".bl-menet"), lep = svg.querySelector(".bl-lepcso"), kesz = false, idk = [];
    lep.setAttribute("opacity", "1");
    var pa = blLepcsoPont(6), pf = blLepcsoPont(0);
    men.setAttribute("transform", "");
    function vege() { if (kesz) return; kesz = true; idk.forEach(clearTimeout); tovabb(); }
    d.addEventListener("click", vege);
    M.svg.style.transition = "filter .35s"; M.svg.style.filter = "brightness(.35)";
    d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, fill: "forwards" });
    men.animate([{ transform: "translate(" + blF(pa[0]) + "px," + blF(pa[1] - 4) + "px)" }, { transform: "translate(" + blF(pf[0]) + "px," + blF(pf[1] - 40) + "px)", opacity: .2 }],
      { duration: 800, delay: 250, easing: "ease-in", fill: "forwards" });
    idk.push(setTimeout(vege, 1100));
  }
};
