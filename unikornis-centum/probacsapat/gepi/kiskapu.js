/* 🤖 Gépi próba — ⑤ Kiskapu-őr segédei (a böngészőben; a kiskapu.py tölti be minden lap-betöltés után).
   Csak NÉZ (állapot, helyes válasz); a billentyűt és a kattintást a kiskapu.py adja, valódi bemenetként. */
window.__KK = (function () {
  var G = window.__GEPI_EVAL;   /* a játék belseje (motor.py kémlelője): P(), polcZar, lepesErtekek … */
  function lat(sel) {
    var e = document.querySelector(sel);
    return !!(e && e.getClientRects().length && getComputedStyle(e).visibility !== "hidden");
  }
  /* várja-e most a játék a gyerek válaszát (és milyen formában) */
  function valaszKesz() {
    var J = UC.J; if (!J || !J.feladat || !document.querySelector("#kepernyo-jatek.aktiv")) return false;
    var f = J.feladat;
    if (J.joVolt === f || f.vsKesz) return false;
    if (f.csalad === "felmondas") return !!J.lepesAktiv && !!document.querySelector("#felmond-lista .felmond-sor.most .dob-be");
    if (f.csalad === "maradekos") return lat("#mar-h");
    if (f.csalad === "koppint") return !!(J.kopp && !J.kopp.kesz) && lat("#valasz-kartyak [data-i]");
    if (f.csalad === "dobogo") return !!G("DOB && !DOB.zar && DOB.f === J.feladat") && lat('#dobogo-panel [data-g="kesz"]');
    if (f.csalad === "bolt") {   /* 🏪 Tüske néni boltja (bolt-kep.js): a kép vár, ha nincs lezárva, és van mit koppintani */
      var B = UC.bk && UC.bk(); if (!B || B.f !== f || B.lezart || B.mozog || B.fazis === "otthon") return false;
      if (B.fazis === "bevalt") return lat("#bk-svg .bk-kopp");   /* 🔥 beváltás: a keret és a koppintható kölyök / unikornis */
      if (B.forma === "blokk" && B.fazis === "kerek" && !f.bolt.halvany) return lat("#bk-svg .kf-veg");   /* ≈ cetli (zsibvasar-recept-lap 3. kör) */
      return B.forma === "blokk" ? (B.fazis === "javit" || B.fazis === "becs" || B.fazis === "kerek" ? lat('#bk-gombok [data-g="javok"]') : lat("#bk-svg .bk-pecset")) : lat('#bk-gombok [data-g="kesz"]');
    }
    if (f.csalad === "jelenet") {   /* 🎬 receptes pálya képe (jelenet.js): amíg a kép lezár (ünnepel, kigurul), nem vár */
      if (f.ir) { var Fx = irLap(); return !!(Fx && Fx.o.mod === "gyerek" && !Fx.kesz); }   /* ✍️ írásbeli: a füzetlap vár */
      var JLx = UC.jl && UC.jl(); return !!(JLx && JLx.f === f && !JLx.lezart) && lat("#jl-svg");
    }
    if (f.kartyak) return lat("#valasz-kartyak .ek-tk");   /* 📚 olvasó-polc: „Kiről kérdeznek?” kártyák */
    if (f.polc && G("oeKeresFut() && OE.keres && !OE.keres.o.lagy")) return false;   /* a 🔎 kérdés-keret vár (a polcZar-t NEM hívjuk: beszél és keretet nyit) */
    if (document.querySelector("#buborek-feladat .eg-kartya.szabad")) return lat("#buborek-feladat .eg-kartya.szabad");   /* 👆 🧺 csere koppintással */
    if (document.querySelector("#kepernyo-jatek.kv-mod")) return lat("#beiro-mezo");   /* ⬜ 12-06 óta a válasz a kártyán, a „?” helyén (engine-logic.js kv-mod): az alsó beíró doboz rejtve */
    return lat("#beiro-doboz");
  }
  function allapot() {
    var J = UC.J || {}, p = G("P()");
    return { ossz: J.futoOssz || 0, csilla: J.futoCsilla || 0, csp: p.csillampor || 0, harmat: p.tunderharmat || 0,
             kesz: J.feladatKesz || 0, all: J.allomasIdx || 0, aktiv: (document.querySelector(".kepernyo.aktiv") || {}).id,
             csalad: J.feladat && J.feladat.csalad, valaszKesz: valaszKesz(), palya: J.palya && J.palya.id,
             tovabb: lat("#tovabb-megoldas-nelkul") || lat("#tovabb-megoldas-nelkul-f") };
  }
  /* a helyes válasz bevitele:
     {mod:"gepel", sor:"4 2"}                  — számjegyek (a végére a hívó tesz Entert)
     {mod:"felmond", sor:"1 9 1 0 …"}          — a felmondás hátralévő sorai (az utolsó mező magától ellenőriz)
     {mod:"mar", h:"7", m:"2"}                 — maradékos osztás: két mező
     {mod:"katt", sel:[…], rossz:"…"}          — koppintós kártya(k), sorrendben; rossz: egy nem-jó kártya
     {mod:"dobogo", lep:[[szereplő, hely]…], kesz:"…", rossz:[…]} — 🏆 dobogó: két koppintás szereplőnként, aztán „Kész”
     null                                      — ezt a gép nem tudja megválaszolni */
  /* ✍️ írásbeli lap (fuzet.js): a következő kitöltendő kocka a képernyőn {x, y, jegy, radir}; null: nincs több */
  function irLap() { var d = document.getElementById("ir-fuzet-doboz"); return d && d._F && d._F.svg && d._F.svg.getClientRects().length ? d._F : null; }
  function fuzetKov() {
    var F = irLap(); if (!F || F.kesz) return null;
    var hk = F.o.hibakeres && !F.hkMegvan ? F.o.hibakeres : "";
    var c = F.T.celok.filter(function (c) { return c.tip === "szam" && !c.opc && (hk ? c.r + "," + c.c === hk : !G("fzCelJo")(F, c)); })[0];
    if (!c) return null;
    var p = F.svg.createSVGPoint(), r; p.x = G("fzX")(c.c) + 20; p.y = G("fzY")(c.r) + 20;
    r = p.matrixTransform(F.svg.getScreenCTM());
    if (r.y < 70 || r.y > innerHeight - 20) { F.svg.scrollIntoView({ block: r.y < 70 ? "start" : "end" }); r = p.matrixTransform(F.svg.getScreenCTM()); }
    return { x: r.x, y: r.y, jegy: String(c.v), radir: !!hk };
  }
  function jegyek(n) { return String(n).split("").join(" "); }
  function helyes() {
    var J = UC.J, f = J && J.feladat; if (!f) return null;
    if (f.csalad === "felmondas") {
      var d = [];
      for (var i = J.lepesSor, n = G("lepesSorok()"); i < n; i++) G("lepesErtekek(" + i + ")").forEach(function (v) { d.push(jegyek(v)); });
      return { mod: "felmond", sor: d.join(" ") };
    }
    if (f.csalad === "maradekos") return { mod: "mar", h: jegyek(f.helyes.h), m: jegyek(f.helyes.m) };
    if (f.csalad === "koppint") {
      var ek = !!f.ek, o = ek ? f.ek.kopp : f.kopp, sel = function (i) { return '#valasz-kartyak [data-i="' + i + '"]'; };
      var mind = [].map.call(document.querySelectorAll("#valasz-kartyak [data-i]"), function (e) { return e.getAttribute("data-i"); });
      var jo;
      if (ek) jo = String(o.kartyak.map(function (k) { return !!k.jo; }).indexOf(true));
      else if (o.tipus === "sorba") return { mod: "katt", sel: o.rend.map(sel), rossz: null };
      else jo = String(o.jo);
      var rossz = mind.filter(function (x) { return x !== jo; })[0];
      return { mod: "katt", sel: [sel(jo)], rossz: rossz != null ? sel(rossz) : null };
    }
    if (f.csalad === "dobogo") {
      var D = f.dob, lep = [], fel = [];
      D.jo.forEach(function (sor, r) { sor.forEach(function (id, i) {
        lep.push(['.dob-d:not(.bent)[data-r="' + r + '"][data-id="' + id + '"]', '.dob-h[data-r="' + r + '"][data-i="' + i + '"]']);
      }); });
      /* rossz elrendezés: az első sor első két szereplője helyet cserél (a többi jó helyen) */
      var jo0 = D.jo[0], cs = jo0.length > 1 ? [jo0[1], jo0[0]].concat(jo0.slice(2)) : null;
      if (cs) cs.forEach(function (id, i) { fel.push(['.dob-d:not(.bent)[data-r="0"][data-id="' + id + '"]', '.dob-h[data-r="0"][data-i="' + i + '"]']); });
      D.jo.slice(1).forEach(function (sor, r) { sor.forEach(function (id, i) {
        fel.push(['.dob-d:not(.bent)[data-r="' + (r + 1) + '"][data-id="' + id + '"]', '.dob-h[data-r="' + (r + 1) + '"][data-i="' + i + '"]']);
      }); });
      return { mod: "dobogo", lep: lep, kesz: '#dobogo-panel [data-g="kesz"]', ujra: '#dobogo-panel [data-g="ujra"]', rossz: cs ? fel : null };
    }
    if (f.csalad === "bolt") {   /* 🏪 érmék a tárcából / kasszából (a legkevesebb), aztán Kész · a róka blokkja: pecsét, ✗ után a javítás */
      var x = f.bolt, B = UC.bk(), kesz = '#bk-gombok [data-g="kesz"]', es = function (hol, v) { return '#bk-svg .bk-erme[data-hol="' + hol + '"][data-v="' + v + '"]'; };
      var legk = function (n) { var l = []; [50, 20, 10, 5, 2, 1].forEach(function (v) { while (n >= v) { l.push(v); n -= v; } }); return l; };
      var le = function (hol) { return B.ermek.filter(function (e) { return e.hol === hol; }).map(function () { return '#bk-svg .bk-erme[data-hol="' + hol + '"]'; }); };   /* előbb vissza, ami kint maradt */
      if (x.forma === "fizet") {
        var cel = legk(x.ar);
        if (x.lepes === 2 && x.elozo) {   /* „másképp”: az erszényből egy másik összeállítás (mélységi keresés) */
          var W = x.tarca.slice().sort(function (a, b) { return b - a; }), kulcs = x.elozo.slice().sort().join(","), talalt = null;
          (function rek(i, o, l) { if (talalt || o > x.ar) return; if (o === x.ar) { if (l.slice().sort().join(",") !== kulcs) talalt = l.slice(); return; }
            for (var j = i; j < W.length; j++) { if (j > i && W[j] === W[j - 1]) continue; l.push(W[j]); rek(j + 1, o + W[j], l); l.pop(); } })(0, 0, []);
          if (talalt) cel = talalt;
        }
        return { mod: "katt", sel: le("pult").concat(cel.map(function (v) { return es("tarca", v); })).concat([kesz]), rossz: kesz };   /* rossz: üres pult + Kész */
      }
      if (B.fazis === "bevalt") {   /* 🔥 a keret megtöltése (1. fok: tíz egyes, 2. fok: két ötös), aztán koppintás · rossz: koppintás üres kerettel */
        var kt = (B.bevFok === 1 ? [1, 1, 1, 1, 1, 1, 1, 1, 1, 1] : [5, 5]).map(function (v) { return es("kassza", v); });
        return { mod: "katt", sel: le("keret").concat(kt).concat(["#bk-svg .bk-kopp"]), rossz: "#bk-svg .bk-kopp" };
      }
      if (x.forma === "vissza") return { mod: "katt", sel: le("tenyer").concat(legk(x.v.vissza).map(function (v) { return es("kassza", v); })).concat([kesz]), rossz: kesz };
      var ps = function (v) { return '#bk-svg .bk-pecset[data-v="' + v + '"] rect'; };
      if (B.fazis === "javit") return { mod: "gepel", sor: jegyek(x.b.helyes), szam: x.b.helyes, max: 3 };   /* a javítás billentyűzetről */
      if (B.fazis === "kerek") {   /* ≈ tételenként a közelebbi tízes (koppintás; a küszöbön beírás) · rossz: a másik szomszéd */
        var ar = x.b.tetelek[B.bi], jt = UC.kerekTizes(ar), mt = jt === Math.floor(ar / 10) * 10 ? jt + 10 : jt - 10;
        if (x.halvany) return { mod: "gepel", sor: jegyek(jt), szam: jt, max: 3 };
        return { mod: "katt", sel: ['#bk-svg .kf-veg[data-v="' + jt + '"] circle'], rossz: '#bk-svg .kf-veg[data-v="' + mt + '"] circle' };
      }
      if (B.fazis === "becs") { var bs = UC.becslesOsszeg(x.b.tetelek); return { mod: "gepel", sor: jegyek(bs), szam: bs, max: 3 }; }   /* ≈ a kerekítettek összege */
      return { mod: "katt", sel: [ps(x.b.pontos ? "ok" : "x")], rossz: ps(x.b.pontos ? "x" : "ok") };
    }
    if (f.ir) return { mod: "fuzet", lap: f.naplo.kerdes };   /* ✍️ írásbeli szorzás / osztás: kockánként tölti ki a kiskapu.py (fuzetKov) */
    if (f.csalad === "jelenet") {   /* 🎬 a kép mondja meg (JELENETEK[…].gepi): koppintások sorban (+ egy rossz koppintás, ha van), vagy a szám a táblára — 🏡 🪜 */
      var JLg = UC.jl(), g = JLg.def.gepi(JLg);
      return g.katt ? { mod: "katt", sel: g.katt, rossz: g.rossz || null } : { mod: "gepel", sor: g.sor || jegyek(g.gepel), szam: g.gepel, max: JLg.def.jegyek ? JLg.def.jegyek(JLg) || 3 : 3 };
    }
    if (f.kartyak) {
      var jk = String(f.kartyak.map(function (k) { return !!k.jo; }).indexOf(true)), sk = function (i) { return '#valasz-kartyak .ek-tk[data-i="' + i + '"]'; };
      var mk = [].map.call(document.querySelectorAll("#valasz-kartyak .ek-tk"), function (e) { return e.getAttribute("data-i"); }).filter(function (x) { return x !== jk; });
      return { mod: "katt", sel: [sk(jk)], rossz: mk.length ? sk(mk[0]) : null };
    }
    var kk = [].slice.call(document.querySelectorAll("#buborek-feladat .eg-kartya.szabad"));   /* 👆 🧺 csere koppintással: a helyes számú kártya */
    if (kk.length) {
      var ks = function (e) { return '#buborek-feladat .eg-kartya.szabad[data-i="' + e.getAttribute("data-i") + '"][data-j="' + e.getAttribute("data-j") + '"]'; };
      var kj = kk.filter(function (e) { return +e.textContent === f.helyes; })[0], kr = kk.filter(function (e) { return +e.textContent !== f.helyes; })[0];
      if (kj) return { mod: "katt", sel: [ks(kj)], rossz: kr ? ks(kr) : null };
    }
    if (typeof f.helyes !== "number") return null;
    return { mod: "gepel", sor: jegyek(f.helyes), szam: f.helyes, max: G("beirMax()") };
  }
  /* ami a válasz előtt koppintást kér: a 🔎 kérdés-keret (olvasó-polc), a vásár „Tovább ▶” gombja,
     a mozgókép (mérés / könyvtár bemutató, hiba utáni magyarázat) „Tovább” gombja, a kész felmondás gombja */
  function akadaly() {
    var l = ["#mk-reteg .mk-tovabb", "#buborek-feladat .oe-keret", "#vs-tovabb", "#bontas-kesz-gomb", "#ir-fuzet-doboz .ir-at", '#bk-gombok [data-g="vissza"]',   /* 🏪 hibás ✓ után: „Vissza a blokkhoz” */
             '[data-bl="targy"]', "#bh-vilag .bh-lebego-in", "#bh-vilag.bh-varkopp"];   /* ⏸️ a koppintásra váró terem (12-19) */   /* 🍄 a ház-belső „Tedd a helyére!” tárgya · 🏠 a mini világok lebegő darabja (12-13) */
    for (var i = 0; i < l.length; i++) { var e = document.querySelector(l[i]); if (e && !e.hidden && e.getClientRects().length) return l[i]; }
    return null;
  }
  return { allapot: allapot, helyes: helyes, valaszKesz: valaszKesz, akadaly: akadaly, fuzetKov: fuzetKov, fuzetKesz: function () { var F = irLap(); return !F || !!F.kesz; } };
})();
