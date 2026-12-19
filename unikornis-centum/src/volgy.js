/* ═════════════════ 6j0c) 🏔️ FEJTÖRŐ-VÖLGY — a hasadék a hegyen, és mögötte a völgy (Matekász-kastély, 1. kód-kör, 2026-12-18) ═════════════════
   Terv: terv/kastely-rendszerterv.md · rajz: terv/kastely-zaszloterem-stilusminta.html (✅), terv/kastely-export.py → kepek/volgy/, kepek/vilag/fejtoro-*.
   A völgy EGY KÖZELKÉP a közös motorban (helyek.js HELYEK["fejtoro-volgy"]). Itt: a kastély zárása (amíg a producer élőben meg nem nézte)
   és HELY_ATMENET.hasadek: ① az unikornis odasétál a fényhez ② a sziklafalak között megy, „Be a hegybe!” ③ kilép a völgybe.
   Első alkalommal kb. 3 mp, utána rövid; koppintásra átugorható; nyugalmas módban csak a mondat. Vissza: „Ki a hegyből!”. */
var KASTELY_PROBA = /[?&]kastelyproba\b/.test(location.search);
/* a próbára váró pálya (recept: probara: true) kinek látszik: a pulton „Látszik = igen”, a producer MRZS-kódja, vagy ?kastelyproba */
function probaraLatszik(pa) { return palyaFelulir(pa.id).enabled === true || kastelyProba(); }
function kastelyProba() { return KASTELY_PROBA || !!(FELHO.aktiv && /^MRZS/.test(FELHO.kod || "")); }   /* a producer nézi (a még meg nem nézett lépcsők is csak neki jönnek: muvelet.js) */

function vgyUni(x, y, m) { return '<g transform="translate(' + x + ' ' + y + ')">' + unikornisSVG("vgy-uni", LENYEK[mentes.leny], m, P().oltozet) + '</g>'; }
function vgyReteg(M) {
  var sv = function (t, cl) { return '<svg class="' + cl + '" viewBox="0 0 420 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" style="position:absolute;inset:0">' + t + '</svg>'; };
  var kep = sv(ZT_RAJZ.atmenet(1) + '<g class="vgy-megy">' + vgyUni(96, 264, .72) + '</g>', "vgy-1") + sv(ZT_RAJZ.atmenet(2) + '<g class="vgy-megy">' + vgyUni(204, 278, .6) + '</g>', "vgy-2");
  var d = el("div", "barlang-atmenet vgy-atmenet");
  d.innerHTML = ('<svg width="0" height="0" style="position:absolute;width:0;height:0">' + ZT_RAJZ.defs() + '</svg>' + kep).replace(/ta-zt-/g, "vgy-");   /* saját azonosítók: a rejtett feladat-kép ugyaninnen rajzol */
  M.host.appendChild(d); return d;
}
HELY_ATMENET.hasadek = {
  be: function (M, h, nyit) {
    var B = P().bemutatva || (P().bemutatva = {}), elso = !B.hasadekBe;
    mondd("Be a hegybe!");
    if (blGyors()) { nyit(); return; }
    if (elso) { B.hasadekBe = 1; ment(); }
    var T = elso ? 1400 : 480, d = vgyReteg(M), k1 = d.querySelector(".vgy-1"), k2 = d.querySelector(".vgy-2"), kesz = false, idk = [];
    d.appendChild(el("div", "bh-felirat vgy-felirat", "Be a hegybe!"));
    function vege() { if (kesz) return; kesz = true; idk.forEach(clearTimeout); if (!blMarad(M)) { if (d.parentNode) d.parentNode.removeChild(d); return; } nyit(); }   /* a host tartalma (az átmenet is) kicserélődik a völgyre */
    d.addEventListener("click", vege);
    d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, fill: "forwards" });
    k2.style.opacity = "0";
    k1.querySelector(".vgy-megy").animate([{ transform: "translate(0px,0px)" }, { transform: "translate(84px,-6px)" }], { duration: T, easing: "ease-in-out", fill: "forwards" });
    idk.push(setTimeout(function () {
      k2.animate([{ opacity: 0 }, { opacity: 1 }], { duration: Math.min(450, T / 2), fill: "forwards" });
      k2.querySelector(".vgy-megy").animate([{ transform: "translate(0px,0px)" }, { transform: "translate(28px,-22px)" }], { duration: T * 1.2, easing: "ease-in-out", fill: "forwards" });
    }, T));
    idk.push(setTimeout(vege, T * 2.2));
  },
  utana: function (M) { var st = M.svg.style; M.host.style.background = "#ffefc0"; setTimeout(function () { M.host.style.background = ""; }, 900);   /* a fényből lép ki */
    st.opacity = "0"; setTimeout(function () { st.transition = "opacity .45s"; st.opacity = "1"; }, 30); },
  fel: function (M, tovabb) {
    mondd("Ki a hegyből!");
    if (blGyors()) { tovabb(); return; }
    var d = vgyReteg(M), kesz = false; d.querySelector(".vgy-2").style.display = "none";
    function vege() { if (kesz) return; kesz = true; tovabb(); }
    d.addEventListener("click", vege);
    d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, fill: "forwards" });
    d.querySelector(".vgy-1 .vgy-megy").style.transform = "translate(40px,-4px)";
    setTimeout(vege, 900);
  }
};
