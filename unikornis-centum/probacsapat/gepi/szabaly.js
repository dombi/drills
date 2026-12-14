/* 🤖 Gépi próba — ⑪ Szabály-őr, a rajz része (terv/SZABALYOK-mini-vilag.md, D.5 és B. rész).
   A játék belsejében fut (__GEPI_EVAL): egy mini világ (BH_HAZ[haz]) MINDEN építési állapotát kirajzolja egy le nem tett SVG-be
   (laptop és telefon), és megnézi:
     • firka-szűrő: bent tilos (feTurbulence / feDisplacementMap egy filter-ben, amit egy rajzelem használ);
     • fény-átmenet: minden épülő darabon (a „Tedd a helyére!” lebegő darabja) van-e színátmenetes kitöltés vagy vonal.
   A játék állapotát nem változtatja: a lakott-számot és az állomás-számot csak a rajz idejére írja felül, utána visszaállítja.
   Vissza: { hibak: [{suly, kulcs, szoveg, pelda}], stat } */
(function (haz, pid) {
  var D = BH_HAZ[haz], hibak = [], stat = { allapot: 0, darab: 0, atmenetes: 0, firka: 0 };
  if (!D) return { hibak: [{ suly: "piros", kulcs: "szabaly:nincs:" + haz, szoveg: "Nincs ilyen mini világ: " + haz, pelda: pid }], stat: stat };
  var NS = "http://www.w3.org/2000/svg";
  var tarto = document.createElement("div");
  tarto.style.cssText = "position:absolute;left:-9999px;top:0;width:800px;height:820px;visibility:hidden";
  document.body.appendChild(tarto);
  var svg = document.createElementNS(NS, "svg"); tarto.appendChild(svg);
  var regiJ = J; if (!J) J = { allomasIdx: 0 };   /* pályán kívül nincs futó állapot: a rajzhoz kölcsön egy üreset */
  var regiTa = taLakas, regiAll = J.allomasIdx, lak = 0;
  taLakas = function (p) { var o = regiTa(p), u = {}; for (var k in o) u[k] = o[k]; u.lakott = lak; return u; };

  /* egy rajzelem firka-szűrős-e: a filter="url(#x)" (vagy style) egy feTurbulence / feDisplacementMap szűrőre mutat */
  function firkaSzurok(gyoker) {
    var r = {};
    [].forEach.call(gyoker.querySelectorAll("filter"), function (f) { if (f.querySelector("feTurbulence, feDisplacementMap")) r[f.id] = true; });
    return r;
  }
  function hivatkozas(el, attr) {
    var v = el.getAttribute(attr) || ""; var st = el.getAttribute("style") || "";
    var m = st.match(new RegExp(attr + "\\s*:\\s*url\\(['\"]?#([^)'\"]+)")); if (m) return m[1];
    m = v.match(/url\(['"]?#([^)'"]+)/); return m ? m[1] : null;
  }
  function firkasElemek(gyoker, szurok) {
    return [].filter.call(gyoker.querySelectorAll("[filter], [style*='filter']"), function (e) { var id = hivatkozas(e, "filter"); return id && szurok[id]; });
  }
  function atmenetes(gyoker, vilag) {
    var van = false;
    [].forEach.call(gyoker.querySelectorAll("*"), function (e) {
      if (van) return;
      ["fill", "stroke"].forEach(function (a) {
        var id = hivatkozas(e, a); if (!id) return;
        var g = vilag.querySelector("[id='" + id + "']") || document.getElementById(id);
        if (g && /gradient/i.test(g.tagName)) van = true;
      });
    });
    return van;
  }

  var max = bhMax({ bhHaz: haz }), firkaJelzett = {}, laposak = [];
  try {
    [false, true].forEach(function (kesk) {
      var meret = kesk ? "telefon" : "laptop";
      for (var n = 0; n <= max; n++) {          /* n = ennyi rész kész (a max = minden kész: ilyenkor nincs épülő darab) */
        for (var d = 1; d <= (n < max ? 5 : 1); d++) {
          lak = n; J.allomasIdx = d + 1;
          var L = { bhHaz: haz, bhKesk: kesk, bhHelyre: n < max, bhUj: false, csFel: true, rlInda: true, ckAll: true };
          var E = D.elr(L);
          svg.setAttribute("viewBox", "0 0 " + E.w + " " + E.h);
          svg.innerHTML = D.szoba(L);
          stat.allapot++;
          var szurok = firkaSzurok(svg), fk = firkasElemek(svg, szurok);
          if (fk.length && !firkaJelzett[meret]) {
            firkaJelzett[meret] = true; stat.firka += fk.length;
            var minta = fk.slice(0, 3).map(function (e) { return "<" + e.tagName + " filter=" + hivatkozas(e, "filter") + "> " + e.innerHTML.slice(0, 80); }).join(" · ");
            hibak.push({ suly: "piros", kulcs: "szabaly:firka:" + haz,
                         szoveg: "SZABÁLY 6 (B): firka-szűrő a mini világ rajzában — " + haz + " (" + pid + ")",
                         pelda: meret + ", " + n + " kész rész: " + fk.length + " rajzelem használ firka-szűrőt. Pl. " + minta });
          }
          if (n >= max) continue;
          var be = svg.querySelector(".bh-lebego-in");
          if (!be) {
            hibak.push({ suly: "piros", kulcs: "szabaly:lebeg:" + haz + ":" + n,
                         szoveg: "SZABÁLY 2: nincs lebegő darab a „Tedd a helyére!”-hez — " + haz + " (" + pid + ")",
                         pelda: meret + ", " + (n + 1) + ". rész, " + d + ". darab" });
            continue;
          }
          if (kesk) continue;                     /* a darab ugyanaz a két elrendezésben: egyszer számoljuk */
          stat.darab++;
          if (atmenetes(be, svg)) stat.atmenetes++;
          else laposak.push((n + 1) + "/" + d);
        }
      }
    });
  } finally {
    taLakas = regiTa; J.allomasIdx = regiAll; J = regiJ;
    tarto.remove();
  }
  /* a részenkénti mérleg: egy épülő tárgy (rész) lapos, ha egyik darabján sincs fény-átmenet */
  var reszek = {};
  laposak.forEach(function (k) { var r = k.split("/")[0]; reszek[r] = (reszek[r] || 0) + 1; });
  var laposResz = Object.keys(reszek).filter(function (r) { return reszek[r] >= 5; });
  if (laposResz.length)
    hibak.push({ suly: "piros", kulcs: "szabaly:lapos:" + haz,
                 szoveg: "SZABÁLY 6 (B): az épülő tárgyon nincs fény-átmenet — " + haz + " (" + pid + ")",
                 pelda: laposResz.length + " rész mind az 5 darabja lapos (egyszínű kitöltés): " + laposResz.map(function (r) { return r + ". rész"; }).join(", ") });
  else if (laposak.length)
    hibak.push({ suly: "sarga", kulcs: "szabaly:lapos-darab:" + haz,
                 szoveg: "SZABÁLY 6 (B): néhány épülő darab lapos (a tárgy többi darabján van fény-átmenet) — " + haz,
                 pelda: laposak.length + " darab (rész/darab): " + laposak.slice(0, 20).join(", ") });
  return { hibak: hibak, stat: stat };
})(SZ_HAZ, SZ_PID)
