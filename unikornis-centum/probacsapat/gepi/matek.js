/* 🤖 Gépi próba — ③ Matek-őr (a böngészőben fut; a gepi_proba.py tölti be, a MATEK_N helyére a minta-szám kerül).
   Minden pályát elindít (UC.palyaInditas — így a pult nehézsége is érvényes), aztán a pálya állomásairól
   a játékkal azonos módon sorsol (GEN[tipus], állomásonként új kerultMar), és mindegyik feladatot ellenőrzi:
     • a helyes válasz tényleg helyes (a kiírt képletből / a megoldás-sorból újraszámolva; mértékegység-váltás is);
     • a számok a pálya határain belül; nincs negatív, NaN, üres feladat;
     • nincs két egyforma feladat egymás után;
     • hang = kép: a képernyőn látható minden szám (≤ 100) elhangzik a felolvasásban.
   Vissza: { hibak: [{suly, kulcs, szoveg, pelda}], szovegek: [{hol, s}] (a szöveg-őrnek), stat,
            tipusok: {pályaId: pályatípus-kulcs} (a ② méret- és ⑤ kiskapu-őrnek) }.
   A TIPUS_KULCS függvényt a gepi_proba.py fűzi elé (tipus.js). */
(async function () {
  var N = MATEK_N;
  var hibak = [], szovegek = {}, stat = {}, tipusok = {};
  function hiba(suly, kulcs, szoveg, pelda) { hibak.push({ suly: suly, kulcs: kulcs, szoveg: szoveg, pelda: pelda || "" }); }
  function pihen(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  async function varj(f, ms) { var t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (f()) return true; } catch (e) {} await pihen(30); } return false; }

  /* a kártya látható szövege (a rajzok nélkül) */
  var tpl = document.createElement("template");
  function lathato(f) {   /* a „Mi bújt el?” elbújt száma (.buj) és a gombok nem látható szöveg */
    if (!f.kartyaHTML) return String(f.szoveg || "");
    tpl.innerHTML = f.kartyaHTML;
    [].forEach.call(tpl.content.querySelectorAll("svg, style, script, [hidden], .buj, button, .op-betu"), function (e) { e.remove(); });
    [].forEach.call(tpl.content.querySelectorAll("div, p, li, br"), function (e) { e.after(" "); });
    return (tpl.content.textContent || "").replace(/\s+/g, " ").trim();
  }
  function htmlTelen(s) { tpl.innerHTML = String(s || ""); return (tpl.content.textContent || "").replace(/\s+/g, " ").trim(); }
  /* „27 350” → 27350 (ezres tagolás); a lépés-sorszám („1. Hány…”) nem feladat-szám */
  function egybe(s) { var r = String(s), e; do { e = r; r = r.replace(/(\d) (\d{3})(?!\d)/g, "$1$2"); } while (r !== e); return r; }
  function szamok(s) { return (egybe(s).replace(/(^|\s)\d+\.\s(?=[A-ZÁÉÍÓÖŐÚÜŰ])/g, " ").match(/\d+/g) || []).map(Number); }

  /* ── a felolvasásban elhangzó számok 0–100: számjegy vagy számnév, ragozva is (tízzel, ötször, néggyel, hússzal, hetet) ── */
  var EGYES = ["egy", "kettő", "két", "három", "négy", "öt", "hat", "hét", "nyolc", "kilenc"];
  var VALTOZAT = [];   /* [n, tő] — a szó ezzel a tővel kezdődik */
  for (var n0 = 0; n0 <= 100; n0++) {
    var w = UC.szo(n0).toLowerCase(), tovek = [w];
    if (/kettő$/.test(w)) tovek.push(w.replace(/kettő$/, "két"), w.replace(/kettő$/, "kett"));
    if (/gy$/.test(w)) tovek.push(w.replace(/gy$/, "ggy"));
    if (/sz$/.test(w)) tovek.push(w.replace(/sz$/, "ssz"), w.replace(/úsz$/, "usz"));
    if (/hét$/.test(w)) tovek.push(w.replace(/hét$/, "het"));
    if (/tíz$/.test(w)) tovek.push(w.replace(/tíz$/, "tiz"));
    if (/három$/.test(w)) tovek.push(w.replace(/három$/, "hárm"));
    tovek.forEach(function (t) { VALTOZAT.push([n0, t]); });
  }
  function hangSzamok(s) {
    var ki = {};
    egybe(s).toLowerCase().split(/[^a-záéíóöőúüű0-9]+/).forEach(function (tok) {
      if (!tok) return;
      if (/^\d+$/.test(tok)) { ki[+tok] = 1; return; }
      VALTOZAT.forEach(function (v) {
        if (tok.indexOf(v[1]) !== 0) return;
        var mar = tok.slice(v[1].length);
        if (EGYES.some(function (e) { return mar.indexOf(e) === 0; })) return;   /* „harmincnégy” nem 30 */
        ki[v[0]] = 1;
      });
    });
    return ki;
  }

  /* ── számolás: „5 + 3 = 8, 6 · 8 = 48”, „440 : 6 = 73, maradék 2”, „50 + 2 + 1 = 53 dkg” ── */
  function kiertekel(kif) {   /* csak számok és + − - · × ÷ : ( ) */
    var t = kif.replace(/−/g, "-").replace(/[·×]/g, "*").replace(/[÷:]/g, "/");
    if (!/^[\d\s+\-*/()]+$/.test(t)) return null;
    try { return Function('"use strict"; return (' + t + ");")(); } catch (e) { return null; }
  }
  var EGYENLET = /((?:\(?\d+\)?\s*[+−\-·×÷:]\s*)+\(?\d+\)?)\s*=\s*(\d+)(\s*,?\s*maradék\s*(\d+))?/g;
  function egyenletek(s) {   /* [{kif, ert, jo}] */
    var ki = [], m; EGYENLET.lastIndex = 0;
    while ((m = EGYENLET.exec(String(s)))) {
      var v = kiertekel(m[1]), ert = +m[2], jo;
      if (m[4] != null) {   /* maradékos: a = b · q + r, r < b */
        var p = m[1].split(/[÷:]/);
        var a = kiertekel(p[0]), b = kiertekel(p[1]), r = +m[4];
        jo = a != null && b != null && p.length === 2 && a === b * ert + r && r < b;
      } else jo = v != null && Math.abs(v - ert) < 1e-9;
      ki.push({ kif: m[0], ert: ert, jo: jo });
    }
    return ki;
  }
  /* mértékegységek: „27 dm = 2 m 7 dm”, „3 t 1 q = 31 q” — a két oldal ugyanannyi */
  var EGYSEG = { mm: [1, "h"], cm: [10, "h"], dm: [100, "h"], m: [1000, "h"], km: [1000000, "h"],
                 ml: [1, "u"], cl: [10, "u"], dl: [100, "u"], l: [1000, "u"], hl: [100000, "u"],
                 g: [1, "t"], dkg: [10, "t"], kg: [1000, "t"], q: [100000, "t"], t: [1000000, "t"],
                 mp: [1, "i"], perc: [60, "i"], óra: [3600, "i"], nap: [86400, "i"] };
  /* „2 m 7 dm” → 2700 (alapegységben); a mennyiségek közti műveleti jelek maradnak: „5 l − 49 dl” → „5000 − 4900” */
  function alapra(s) {
    var fajta = null, rossz = false;
    var ki = egybe(s).replace(/(?:\d+\s*[a-zó]+\s*)+/g, function (csop) {
      var re = /(\d+)\s*([a-zó]+)/g, m, ossz = 0;
      while ((m = re.exec(csop))) {
        var e = EGYSEG[m[2]]; if (!e || (fajta && fajta !== e[1])) { rossz = true; return csop; }
        fajta = e[1]; ossz += +m[1] * e[0];
      }
      return " " + ossz + " ";
    });
    return rossz || !fajta ? null : ki;
  }
  function valtasJo(megoldas) {   /* null = nem mértékegységes sor; true/false = jó-e */
    var p = htmlTelen(megoldas).split("=");
    if (p.length !== 2) return null;
    var a = alapra(p[0]), b = alapra(p[1]);
    if (a == null || b == null) return null;
    var va = kiertekel(a), vb = kiertekel(b);
    if (va == null || vb == null) return null;
    return Math.abs(va - vb) < 1e-9;
  }

  /* ── egy feladat ellenőrzése ── */
  function ellenoriz(f, cfg, pid, hol, lancban) {
    var pelda = pid + " · " + hol + " · " + (f && (f.keplet || f.szoveg || "")).toString().slice(0, 80);
    if (!f || typeof f !== "object") { hiba("piros", "matek:ures:" + pid, "Üres feladat — " + pid, pid + " · " + hol); return null; }
    var lat = lathato(f), fel = String(f.felolvas || "");
    [["kép", lat], ["hang", fel], ["tipp", f.tipp], ["megoldás", f.megoldas]].forEach(function (x) {
      if (x[1]) szovegek[x[1]] = szovegek[x[1]] || (pid + " · " + x[0]);   /* a „hang” és a „tipp” elhangzik */
    });
    if (!lat && !fel) hiba("piros", "matek:ures:" + pid, "Üres feladat (nincs se kép, se felolvasás) — " + pid, pelda);
    /* helyes válasz */
    var h = f.helyes;
    if (f.csalad === "felmondas") h = f.N;
    else if (f.csalad === "maradekos") {
      var mm = /^(\d+) ÷ (\d+)$/.exec(f.keplet || ""), hh = f.helyes || {};
      if (!mm || +mm[1] !== +mm[2] * hh.h + hh.m || hh.m >= +mm[2] || hh.m < 0)
        hiba("piros", "matek:maradekos:" + pid, "Rossz maradékos osztás — " + pid, pelda + " → " + JSON.stringify(hh));
      return f;
    }
    if (f.csalad === "dobogo") {   /* sorba rakás: a megoldás minden szereplőt tartalmaz */
      if (!f.megoldas || (f.nevek || []).some(function (n) { return String(f.megoldas).indexOf(n) < 0; }))
        hiba("piros", "matek:dobogo:" + pid, "A sorba rakás megoldásából hiányzik szereplő — " + pid, pelda + " → " + f.megoldas);
      return f;
    }
    if (f.csalad === "koppint" && f.kopp) {   /* mérés: koppintós kártya — a „jó” kártya tényleg jó-e */
      var o = f.kopp, ert = function (k) { var e = EGYSEG[k.u]; return e ? k.n * e[0] : null; };
      if (o.tipus === "osszeh") {
        var v0 = ert(o.kartyak[0]), v1 = ert(o.kartyak[1]);
        var varJo = v0 == null || v1 == null ? o.jo : (v0 === v1 ? "=" : (v0 > v1 ? 0 : 1));
        if (varJo !== o.jo) hiba("piros", "matek:osszeh:" + pid, "Rossz összehasonlítás (melyik több?) — " + pid, pelda + " → jó: " + o.jo + ", a gép szerint " + varJo);
      } else if (o.tipus === "sorba") {
        var vs = (o.rend || []).map(function (i) { return ert(o.kartyak[i]); });
        if (vs.every(function (x) { return x != null; }) && vs.some(function (x, i) { return i && x < vs[i - 1]; }) &&
            vs.some(function (x, i) { return i && x > vs[i - 1]; }))
          hiba("piros", "matek:sorba:" + pid, "Rossz sorrend a sorba rakásban — " + pid, pelda + " → " + vs.join(", "));
      } else if (o.opciok && !(o.jo >= 0 && o.jo < o.opciok.length)) {
        hiba("piros", "matek:kopp:" + pid, "A koppintós feladatnak nincs jó kártyája — " + pid, pelda + " → jo=" + o.jo);
      }
      return f;
    }
    if (f.csalad === "jelenet" && f.jelenet === "szamzar" && typeof h === "string" && h) {
      /* 🔒 Számzár-bódé: a nem-szám „helyes” a lakat-forma neve (valogat, rel, sor, nezet, igen, par, „310/300/100” alaprajz…);
         a jó megoldás a forma saját adataiban van — a végigjátszás meg is oldja. Itt csak, ami gépiesen ellenőrizhető. */
      var x = f.szz || {};
      if (x.forma === "relacio") (x.sorok || []).forEach(function (s) {
        var j = s.a < s.b ? 1 : s.a === s.b ? 2 : 3;
        if (s.jo !== j) hiba("piros", "matek:relacio:" + pid, "Rossz relációs jel — " + pid, pelda + " → " + s.bal + " ? " + s.jobb + " (jó: " + s.jo + ", a gép szerint " + j + ")");
      });
      if (x.forma === "valogat" && !(x.lakatok || []).some(function (l) { return l.jo; }))
        hiba("piros", "matek:valogat:" + pid, "A válogatásban egyik lakat sem jó — " + pid, pelda);
      return f;
    }
    if (f.csalad === "jelenet" && f.jelenet === "ketarcu") {
      /* 💎 Kétarcú kristály (magyar): a helyes válasz szöveg; három különböző lap, köztük pontosan egy a jó */
      var kc = f.kc || {}, kl = (kc.lapok || []).map(function (s) { return String(s).replace(/\*/g, ""); });
      if (typeof h !== "string" || !h || kl.length !== 3 || kl.filter(function (s) { return s === h; }).length !== 1 || kl[0] === kl[1] || kl[1] === kl[2] || kl[0] === kl[2] || /undefined|NaN|\*/.test(kl.join(" ") + fel))
        hiba("piros", "matek:ketarcu:" + pid, "Rossz kristálylapok — " + pid, pelda + " → " + JSON.stringify([h, kl]));
      return f;
    }
    if (f.csalad === "jelenet" && f.jelenet === "zaszlofal") {
      /* 🚩 Zászlófal: a megoldásokat itt másképp számoljuk (minden betűsor végigpróbálva), nem a játék motorjával */
      var zf = f.zf || {}, zw = zf.fal || {}, zs = zw.szin || [], zn = zw.csik, zj = [], zk, zi, zo, za, zb, zF = zw.felt;
      if (zw.fajta === "valaszt") (zw.sor ? zw.alak.slice(0, 1) : zw.alak).forEach(function (a) { zs.forEach(function (c) { (zw.jel || [""]).forEach(function (j) { zj.push(a + c + j); }); }); });
      else if (zw.fajta === "par") { for (zk = 0; zk < zs.length; zk++) for (zi = zk + 1; zi < zs.length; zi++) zj.push(zs[zk] + zs[zi]); }
      else if (zw.fajta === "lada") { for (zk = 0; zk < Math.pow(10, zn); zk++) { zo = ("0000" + zk).slice(-zn); if (zo.split("").every(function (c, i) { return !i || c <= zo.charAt(i - 1); }) && zo.split("").reduce(function (a, c) { return a + +c; }, 0) === zw.kendo) zj.push(zo); } }
      else if (zw.tekercs) { for (zk = 0; zk < Math.pow(zs.length, zn); zk++) { for (zo = "", zi = 0, za = zk; zi < zn; zi++) { zo += zs[za % zs.length]; za = Math.floor(za / zs.length); } if (zo.split("").sort().join("") === zw.tekercs.slice().sort().join("")) zj.push(zo); } }
      else for (zk = 0; zk < Math.pow(zs.length, zn); zk++) {
        for (zo = "", zi = 0, za = zk; zi < zn; zi++) { zo += zs[za % zs.length]; za = Math.floor(za / zs.length); }
        if (zo.split("").some(function (c, i) { return zo.indexOf(c) !== i; })) continue;
        za = zF ? zo.indexOf(zF.a) : 0; zb = zF && zF.b ? zo.indexOf(zF.b) : 0;
        if (zF && (zF.t === "felul" ? za !== 0 : zF.t === "nemalul" ? za === zn - 1 : Math.abs(za - zb) !== 1)) continue;
        zj.push(zo);
      }
      if (!zj.length || zj.length > (zw.tekercs && zs.length > 2 ? 12 : 8) || (zw.sor && zw.alak.length * zj.length !== 12) || zj.slice().sort().join() !== (zf.mind || []).slice().sort().join() || (zs.indexOf("p") >= 0 && zs.indexOf("z") >= 0) || /undefined|NaN/.test(fel))
        hiba("piros", "matek:zaszlofal:" + pid, "Rossz zászlófal — " + pid, pelda + " → várt: " + zj.join(",") + " · a játéké: " + (zf.mind || []).join(","));
      return f;
    }
    if (f.csalad === "jelenet" && f.jelenet === "kiszallo") {
      /* 🎯 Dupla kiszálló: a kezdő számból a sárkány dobását pontonként veszi le, és a maradék duplázós párját próbálgatással keresi */
      var dm = (f.ki || {}).m || {}, dd = dm.d || [], dr = dm.kezd, di, dv = null;
      for (di = 0; di < (dd[0] === "T" ? 3 : dd[0] === "D" ? 2 : 1); di++) for (var dj = 0; dj < dd[1]; dj++) dr--;
      for (di = 1; di <= 25; di++) if ((di <= 20 || di === 25) && di + di === dr) dv = di;
      if (dm.lep > 10) {   /* három nyíl, előre bemondva: végigpróbálja az összes mezőt. A 11–12. lépcsőn mindig lehet, a 13.-on pontosan akkor nem, amikor a játék is azt mondja (dm.nem) */
        var dt = [], du = {}, dq, dw = false; for (di = 1; di <= 25; di++) for (dq = 1; dq <= 3; dq++) { if ((di > 20 && di < 25) || (di === 25 && dq === 3) || (dm.meh && di === 20)) continue; dt.push(di * dq); if (dq === 2) du[di * dq] = 1; }
        dt.forEach(function (a) { dt.forEach(function (b) { if (du[dr - a - b]) dw = true; if (du[dr - a]) dw = true; }); });
        dv = (dw === !dm.nem && (dm.lep === 13 || !dm.nem) && dr >= [61, 111, 157][dm.lep - 11] && dr <= [110, 170, 170][dm.lep - 11] && !(dm.meh && dd[1] === 20)) ? dr : null;
      } else if (dm.lep > 5) {   /* két nyíl: végigpróbálja az összes mezőt; ezekkel a gyűrűkkel biztosan meg kell lennie: 6–7. szimpla, 8. dupla is, 9. tripla is (dobni bármelyikbe lehet), 10. szimpla; a méhecske 20-asa kimarad */
        dv = null;
        for (var dk = 1; dk <= (dm.lep === 9 ? 3 : dm.lep === 8 ? 2 : 1); dk++) for (di = 1; di <= 25; di++) for (var dl = 1; dl <= 25; dl++) {
          if ((di > 20 && di < 25) || (dl > 20 && dl < 25) || (di === 25 && dk === 3) || (dm.meh && (di === 20 || dl === 20))) continue;
          if (dk * di + dl + dl === dr) dv = dr;
        }
        if (dr <= 40 && dr % 2 === 0) dv = null;   /* ehhez egy nyíl is elég lenne */
        if (dm.meh && dd[1] === 20) dv = null;
      }
      if (dr !== dm.r || dv === null || dv !== h || !(dd[1] >= 1 && dd[1] <= 20) || !/^[SDT]$/.test(dd[0]))
        hiba("piros", "matek:kiszallo:" + pid, "Rossz kiszálló — " + pid, pelda + " → " + dm.kezd + " − " + dd.join("") + " = " + dr + ", a duplája: " + dv + " · a játéké: " + h);
      return f;
    }
    if (f.csalad === "jelenet" && f.jelenet === "kincstar") {
      /* 💰 Kincstár: csak a gyereknek szóló SZÖVEGBŐL számol, a számokat egyenként leírva (a játék saját adatait nem használja) */
      var nt = fel, nr, nv = null, ni, nn = 0, nl = [], nk = ((f.kin || {}).m || {}).m || [], nVeg = function (r) { var q = []; for (var i = +r[1]; i <= +r[2]; i++) q.push(i); return q; };
      if (nk[0] === "asztal") {   /* elszórt kártyák: a számok a képen állnak, a három kérdés ugyanarról az asztalról szól; a négy szám (hány szám, hány számjegy, hány keresett, hány kártyán van) mind más legyen */
        var nt3 = f.kin.m.kerd, nj = String(nk[1]), nsz = nk.slice(2).map(String), nbe = nsz.join("").split(""), nvj = [nsz.length, nbe.length, nbe.filter(function (q) { return q === nj; }).length], nkk = nsz.filter(function (q) { return q.indexOf(nj) >= 0; }).length;
        var nq = nt3.map(function (q) { var r = /^Hány (\d)-[a-zöő]+ számjegy van rajtuk\?$/.exec(q); return r ? (r[1] === nj ? 2 : -1) : q === "Hány számjegy van rajtuk?" ? 1 : q === "Hány szám van az asztalon?" ? 0 : -1; });
        if (nq.join() !== "0,1,2" || nt3.indexOf(nt) < 0 || nvj.join() !== f.kin.m.r.join() || nvj[2] !== h) hiba("piros", "matek:kincstar:" + pid, "Rossz válasz a Kincstárban — " + pid, pelda + " [" + nsz.join(", ") + "] → " + nvj.join(", ") + " · a játéké: " + f.kin.m.r.join(", ") + " / " + h);
        if ([nvj[0], nvj[1], nvj[2], nkk].some(function (q, i, t) { return t.indexOf(q) !== i; }) || nsz.some(function (q, i) { return nsz.indexOf(q) !== i; })) hiba("piros", "matek:kincstar:egyezik", "Két különböző kérdésnek ugyanaz a válasza — " + pid, pelda + " [" + nsz.join(", ") + "]");
        return f;
      }
      if ((nr = /(\d+)-t[óő]l (\d+)-ig/.exec(nt))) nl = nVeg(nr);
      else if ((nr = /[Nn]agyobb (\d+)-n[áé]l, (?:de )?kisebb (\d+)-n[áé]l/.exec(nt))) nl = nVeg(nr).filter(function (q) { return q > +nr[1] && q < +nr[2]; });
      if ((nr = /Hány (\d)-[a-zöő]+ számjegye?t?/.exec(nt))) nv = nl.join("").split("").filter(function (q) { return q === nr[1]; }).length;
      else if (/Hány számjegy/.test(nt)) nv = nl.join("").length;
      else if ((nr = /(\d+) számjegy/.exec(nt)) && /Hány oldalas/.test(nt)) { for (ni = 0; nn < +nr[1]; ) nn += String(++ni).length; nv = nn === +nr[1] ? ni : "nem jön ki egész oldal"; }
      else if (/Hány (?:egész )?szám/.test(nt)) nv = nl.length;
      if (nv !== h) hiba("piros", "matek:kincstar:" + pid, "Rossz válasz a Kincstárban — " + pid, pelda + " → " + nv + " · a játéké: " + h);
      return f;
    }
    if (f.csalad === "jelenet" && f.jelenet === "kepcsarnok") {
      /* 🖼️ Képcsarnok: csak a gyereknek szóló SZÖVEGBŐL számol (a játék saját adatait nem használja), évenként lépkedve */
      var kt = fel, km = (f.torta || {}).m || {}, kn = {}, kv = null, kr, ks, kSzul = /született\?/.test(kt);
      var kNev = function (s) { return s.replace(/^(A|a) /, "a ").toLowerCase(); }, kLep = function (tol, d) { var i = Math.abs(d), e = tol; while (i-- > 0) e += d > 0 ? 1 : -1; return e; }, kSzam = { egy: 1, "két": 2, "három": 3, "négy": 4, "öt": 5, hat: 6 };
      if ((kr = /^(.+?) (\d+), (.+?) (\d+) éves\./.exec(kt))) { kn[kNev(kr[1])] = +kr[2]; kn[kNev(kr[3])] = +kr[4]; }
      else if ((kr = /^(.+?) (\d+) éves\./.exec(kt))) kn[kNev(kr[1])] = +kr[2];
      if ((ks = /Hány éves lesz (\d+) év múlva\?/.exec(kt))) kv = kLep(+kr[2], +ks[1]);
      else if ((ks = /Hány éves volt (\d+) évvel ezelőtt\?/.exec(kt))) kv = kLep(+kr[2], -ks[1]);
      else if ((ks = /(\d+) év múlva (\d+) éves lesz\. Hány éves most\?/.exec(kt))) kv = kLep(+ks[2], -ks[1]);
      else if ((ks = /(\d+) évvel ezelőtt (\d+) éves volt\. Hány éves most\?/.exec(kt))) kv = kLep(+ks[2], +ks[1]);
      else if ((ks = /Hány éves (?:lesz|volt) (.+?), amikor (.+?) (\d+) éves (lesz|volt)\?/.exec(kt))) { kv = kLep(kn[kNev(ks[1])], +ks[3] - kn[kNev(ks[2])]); if ((ks[4] === "lesz") !== (+ks[3] > kn[kNev(ks[2])])) kv = "rossz igeidő"; }
      else if ((ks = /Hány éves volt (.+?), amikor (.+?) született\?/.exec(kt))) kv = kLep(kn[kNev(ks[1])], -kn[kNev(ks[2])]);
      else if ((ks = /„(.+?) év múlva utolérlek!” – mondja (.+?)\. Hány éves lesz akkor (.+?)\?/.exec(kt))) { kv = kLep(kn[kNev(ks[3])], kSzam[ks[1].toLowerCase()]); if (kLep(kn[kNev(ks[2])], kSzam[ks[1].toLowerCase()]) !== kn[kNev(ks[3])]) kv = "Vince nem éri el a másik mostani korát"; }
      /* ⑤ az élő példa: „Luca anyukája 29 éves volt, amikor Luca született. Hány éves lesz, amikor Luca is 29 éves?” */
      if (kv === null && (ks = /^(.+?) (\d+) éves volt, amikor (.+?) született\. Hány éves lesz, amikor (.+?) is (\d+) éves\?$/.exec(kt))) { kv = ks[3] === ks[4] ? kLep(+ks[2], +ks[5]) : "nem ugyanarról szól"; kn = {}; kn[kNev(ks[3])] = 0; kn[kNev(ks[1])] = +ks[2]; }
      /* ③–⑥, ⑧: együtt · ennyivel idősebb · kétszer … ötször annyi. Évenként lépkedve, illetve minden kort végigpróbálva keresi a választ */
      if (kv === null) {
        if (/Írj egy lehetőséget!$/.test(kt)) kt = km.sorok[0].indexOf(kt.split(". ")[0] + ".") === 0 ? km.sorok.join(" ") : "a nyitott kérdés más összegről szól";   /* előbb több lehetséges pár, aztán ez a kérdés jön */
        var kP = /^(A három testvér|(.+?) és (.+?))(?: \d+ (?:év múlva|évvel ezelőtt))? együtt (\d+) éves(?:ek)?[ .]/.exec(kt), kDb = kP && !kP[2] ? 3 : 2, kEgy = function (S, d) { while (d) { S += d > 0 ? kDb : -kDb; d += d > 0 ? -1 : 1; } return S; };
        var kHany = { "kétszer": 2, "háromszor": 3, "négyszer": 4, "ötször": 5 }, kSz = "(kétszer|háromszor|négyszer|ötször) annyi idős", ki, kKul = null, kIr;
        if (kP && (ks = /Hány évesek (lesznek|voltak) együtt (\d+) (év múlva|évvel ezelőtt)\?$/.exec(kt))) kv = (ks[1] === "lesznek") === (ks[3] === "év múlva") ? kEgy(+kP[4], ks[3] === "év múlva" ? +ks[2] : -ks[2]) : "rossz igeidő";
        else if (kP && (ks = / (\d+) (év múlva|évvel ezelőtt) együtt \d+ éves(?:ek)? (lesz|lesznek|volt|voltak)\. Hány évesek most együtt\?$/.exec(kt))) kv = /^lesz/.test(ks[3]) === (ks[2] === "év múlva") ? kEgy(+kP[4], ks[2] === "év múlva" ? -ks[1] : +ks[1]) : "rossz igeidő";
        else if (kP && (ks = /Vince (\d+), Hanna (\d+) évvel idősebb Rózánál\. Hány éves (.+?)\?$/.exec(kt))) kKul = { "róza": 0, vince: +ks[1], hanna: +ks[2] };
        else if (kP && (ks = /(?:Kiderült: |\. )([^.]+?) (\d+) évvel idősebb, mint (.+?)\. Hány éves (.+?)\?$/.exec(kt))) { kKul = {}; kKul[kNev(ks[3])] = 0; kKul[kNev(ks[1])] = +ks[2]; ks[3] = ks[4]; }
        else if ((ks = new RegExp("^(.+?) (\\d+) éves\\. Hány év múlva lesz " + kSz + ", mint most\\?$").exec(kt))) { for (ki = 1; ki < 100; ki++) if (+ks[2] + ki === +ks[2] * kHany[ks[3]]) kv = ki; }
        else if ((ks = new RegExp("Hány (év múlva lesz|évvel ezelőtt volt) (.+?) " + kSz + ", mint (.+?)\\?$").exec(kt))) { kIr = /múlva/.test(ks[1]) ? 1 : -1; for (ki = 1; ki < 100; ki++) if (kn[kNev(ks[4])] + kIr * ki > 0 && kn[kNev(ks[2])] + kIr * ki === (kn[kNev(ks[4])] + kIr * ki) * kHany[ks[3]]) kv = ki; }
        else if ((ks = new RegExp("Hány éves lesz (.+?), amikor (.+?) " + kSz + " lesz, mint ő\\?$").exec(kt))) { for (ki = 1; ki < 100; ki++) if (kn[kNev(ks[2])] + ki === (kn[kNev(ks[1])] + ki) * kHany[ks[3]]) kv = kn[kNev(ks[1])] + ki; }
        if (kKul) { var kKik = Object.keys(kKul); for (ki = 0; ki < 100; ki++) if (kKik.reduce(function (s, k) { return s + ki + kKul[k]; }, 0) === +kP[4]) kv = kKul[kNev(ks[3])] === undefined ? "ismeretlen szereplő" : ki + kKul[kNev(ks[3])]; if (kKik.length !== kDb) kv = "nem ugyanazokról szól"; kn = kKul; }
        /* ⑥ a mesék (ládák, szalagok, zsákok, perselyek): minden elosztást kipróbál. kM = [összesen, ennyivel több, a többről kérdez-e] */
        var kM = null, kSzer = { "Rózáéban": "Róza", "Vincéében": "Vince" };
        if ((ks = /^Két láda alma együtt (\d+) kg\. Az egyik (\d+) kg-mal nehezebb, mint a másik\. Hány kg a (könnyebb|nehezebb) láda\?$/.exec(kt))) kM = [+ks[1], +ks[2], ks[3] === "nehezebb"];
        else if ((ks = /^Egy (?:piros és egy kék|kék és egy piros) szalag együtt (\d+) cm\. A (piros|kék) (\d+) cm-rel hosszabb, mint a (piros|kék)\. Hány cm a (piros|kék) szalag\?$/.exec(kt)) && ks[2] !== ks[4]) kM = [+ks[1], +ks[3], ks[5] === ks[2]];
        else if ((ks = /^Két zsákban összesen (\d+) dió van\. A (piros|kék)ban (\d+)-\S+ több, mint a (piros|kék)ben\. Hány dió van a (piros|kék) zsákban\?$/.exec(kt)) && ks[2] !== ks[4]) kM = [+ks[1], +ks[3], ks[5] === ks[2]];
        else if ((ks = /^(.+?) és (.+?) perselyében összesen (\d+) arany van\. (\S+) (\d+)-\S+ több, mint (\S+)\. Hány arany van (.+?) perselyében\?$/.exec(kt)) && kSzer[ks[4]] && kSzer[ks[6]] && ks[4] !== ks[6]) kM = [+ks[3], +ks[5], kSzer[ks[4]] === ks[7]];
        if (kM) for (ki = 1; ki < 100; ki++) if (ki + ki + kM[1] === kM[0]) kv = kM[2] ? ki + kM[1] : ki;
        /* ⑦ hány év múlva (hány évvel ezelőtt) együtt ennyi: évenként lépked, amíg ki nem jön */
        var kMa = kP ? +kP[4] : Object.keys(kn).reduce(function (s, k) { return s + kn[k]; }, 0);
        if ((ks = /Hány (év múlva lesznek|évvel ezelőtt voltak) együtt (\d+) évesek\?$/.exec(kt))) { kIr = /múlva/.test(ks[1]) ? 1 : -1; for (ki = 1; ki < 40; ki++) if (kEgy(kMa, kIr * ki) === +ks[2]) kv = ki; }
        /* ⑦ utolérés: a három gyerek együtt és a felnőtt, évről évre */
        else if ((ks = /^(.+?) (\d+), (.+?) (\d+), (.+?) (\d+), (.+?) (\d+) éves\. Hány év múlva lesz a három gyerek együtt annyi idős, mint (.+?)\?$/.exec(kt))) {
          kn = {}; [1, 3, 5, 7].forEach(function (i) { kn[kNev(ks[i])] = +ks[i + 1]; });
          for (ki = 1; ki < 40; ki++) if (+ks[2] + +ks[4] + +ks[6] + 3 * ki === +ks[8] + ki) kv = kNev(ks[7]) === kNev(ks[9]) ? ki : "nem arról kérdez, akiről szólt";
        }
        /* ⑨ ugyanazok a számok, két kérdés: a különbség marad, az összeg nő */
        else if (!kP && (ks = /\. (\d+) év múlva mennyivel lesz idősebb (.+?), mint (.+?)\?$/.exec(kt))) kv = kLep(kn[kNev(ks[2])], +ks[1]) - kLep(kn[kNev(ks[3])], +ks[1]);
        else if (!kP && (ks = /\. Hány évesek lesznek együtt (\d+) év múlva\?$/.exec(kt))) kv = kEgy(kMa, +ks[1]);
      }
      /* a királyi családban a korkülönbség állandó (Rózához képest) */
      var kKor = { "róza": 0, vince: 2, hanna: 6, "a királynő": 30, "a király": 36 }, kk = Object.keys(kn);
      if (kk.length > 1 && kk.some(function (k) { return kKor[kk[0]] !== undefined && kKor[k] !== undefined && kn[k] - kn[kk[0]] !== kKor[k] - kKor[kk[0]]; })) kv = "más a korkülönbség a családban";
      if (kv !== h || km.e !== h || !(h > 0) || /undefined|NaN/.test(kt))
        hiba("piros", "matek:kepcsarnok:" + pid, "Rossz életkoros feladat — " + pid, pelda + " → várt: " + kv + " · a játéké: " + h);
      return f;
    }
    if (f.csalad === "jelenet" && f.jelenet === "balterem") {
      /* 💃 Bálterem: az összes lehetőséget egyenként végigjárjuk (nem szorzunk, és a játék „hányan gondoltak rá” jelét sem kérdezzük) */
      var bm = (f.ka || {}).m || {}, bs = bm.sz || [], bn = bs.length, bd = 0, bf = bm.fajta, bv = {};
      var ertek = function (j) { var q = bs[j]; return function (i) { return q.v ? q.v[i] : i; }; };
      var egyforma = /^(kez|foci|sakk|kendo|atlo|orseg|gomboc)$/.test(bf);   /* a két hely felcserélhető */
      if (bm.eset) {   /* ⑥–⑦: minden számot, tornyot, kézfogást egyenként megnézünk */
        var bp = bm.m, bi, bj, bk, bt;
        if (bf === "lepcso") { for (bi = 10; bi < 100; bi++) { bt = String(bi); if (+bt[0] > +bt[1] && +bt[0] <= bp[1]) bd++; } }
        else if (bf === "otos") { for (bi = 10; bi < 100; bi++) { bt = String(bi); if (bt.indexOf("5") >= 0 && (bp[1] > 9 || bt.split("").every(function (c) { return +c >= 1 && +c <= bp[1]; }))) bd++; } }
        else if (bf === "otoszt") { for (bi = 1; bi < 1000; bi++) if (bi % 5 === 0 && String(bi).split("").every(function (c) { return bp[1].indexOf(c) >= 0; })) bd++; }
        else if (bf === "legalabb") { for (bi = 0; bi < bp[1]; bi++) for (bj = 0; bj < bp[1]; bj++) for (bk = 0; bk < bp[1]; bk++) if (bi !== bj || bj !== bk) bd++; }
        else if (bf === "csoport") { for (bi = 0; bi < bp[1] * bp[2]; bi++) for (bj = bi + 1; bj < bp[1] * bp[2]; bj++) if (Math.floor(bi / bp[2]) === Math.floor(bj / bp[2])) bd++; }
        else if (bf === "csik") { for (bi = 0; bi < 256; bi++) { bt = [bi & 3, bi >> 2 & 3, bi >> 4 & 3, bi >> 6].map(function (c) { return [bm.cs.ket, bm.cs.masik, bm.cs.egy, "-"][c]; }).sort().join(""); if (bt === [bm.cs.ket, bm.cs.ket, bm.cs.masik, bm.cs.egy].sort().join("")) bd++; } }
        else if (bf === "csapat") { for (bi = 0; bi < bp[1]; bi++) for (bj = bi + 1; bj < bp[1]; bj++) for (bk = bj + 1; bk < bp[1]; bk++) bd++; }
        if (bd !== h || bm.e !== h || UC.mvErtek(bm.jelek) !== h || !UC.mvJoMuvelet(bm, bm.jelek) || /undefined|NaN/.test(fel))
          hiba("piros", "matek:balterem:" + pid, "Rossz báltermi feladat — " + pid, pelda + " → várt: " + bd + " · a játéké: " + h + " · a művelete: " + bm.jelek.join(" "));
        return f;
      }
      (function jar(i, volt) { if (i === bn) {
        var ki = volt.map(function (q, j) { return ertek(j)(q); }), szam = ki.join("");
        if (bf === "nullas" && ki[0] === "0" || bf === "paros" && +szam % 2 || bf === "paratlan" && !(+szam % 2)) return;
        if (bf === "atlo" && (Math.abs(volt[0] - volt[1]) === 1 || Math.abs(volt[0] - volt[1]) === bs[0].n - 1)) return;
        bv[egyforma ? volt.slice().sort().join() : volt.join()] = 1; return; } for (var q = 0; q < bs[i].n; q++) if (!bm.kies || bf === "gomboc" || volt.indexOf(q) < 0) jar(i + 1, volt.concat(q)); })(0, []);
      bd = Object.keys(bv).length;
      if (!bn || bd !== h || bm.e !== h || /undefined|NaN/.test(fel))
        hiba("piros", "matek:balterem:" + pid, "Rossz báltermi feladat — " + pid, pelda + " → várt: " + bd + " · a játéké: " + h);
      return f;
    }
    if (h == null || typeof h !== "number" || isNaN(h)) {
      hiba("piros", "matek:helyes:" + pid, "Nincs (vagy nem szám) a helyes válasz — " + pid, pelda + " → " + JSON.stringify(h));
      return f;
    }
    if (h < 0) hiba("piros", "matek:negativ:" + pid, "Negatív a helyes válasz — " + pid, pelda + " → " + h);
    if (h !== Math.round(h)) hiba("sarga", "matek:tort:" + pid, "Nem egész a helyes válasz — " + pid, pelda + " → " + h);
    if (/NaN|undefined|Infinity/.test(lat + fel)) hiba("piros", "matek:nan:" + pid, "„NaN / undefined” a feladatban — " + pid, pelda + " → " + (lat + " | " + fel).slice(0, 160));
    /* 1) tiszta képlet: „24 + 9”, „50 + 2 + 1 = ?” */
    var kep = String(f.keplet || "").replace(/=\s*\?\s*$/, "").trim();
    if (f.hianyzo) {
      var q = f.hianyzo, v = kiertekel(q.a + q.op + q.b);
      if (v !== q.c || h !== (q.hol === "a" ? q.a : q.b))
        hiba("piros", "matek:hianyzo:" + pid, "Rossz „Mi bújt el?” feladat — " + pid, pelda + " → " + JSON.stringify(q) + " helyes=" + h);
    } else if (/^[\d\s+−\-·×÷:()]+$/.test(kep) && /[+−\-·×÷:]/.test(kep)) {
      var e = kiertekel(kep);
      if (e !== h) hiba("piros", "matek:keplet:" + pid, "Rossz helyes válasz — " + pid, pelda + " → a gép szerint " + e + ", a játék szerint " + h);
    }
    /* 2) megoldás-sor: minden egyenlet jó, és az utolsó eredménye a helyes válasz */
    var mo = htmlTelen(f.megoldas);
    if (mo && mo.indexOf("=") >= 0) {
      var eq = egyenletek(egybe(mo));
      eq.forEach(function (x) { if (!x.jo) hiba("piros", "matek:megoldas:" + pid, "Rossz számolás a megoldás-sorban — " + pid, pelda + " → " + x.kif); });
      var vj = valtasJo(mo);
      if (vj === false) hiba("piros", "matek:valtas:" + pid, "Rossz mértékegység-számolás a megoldásban — " + pid, pelda + " → " + mo);
      if (szamok(mo).indexOf(h) < 0)
        hiba("sarga", "matek:megoldas-nincs:" + pid, "A megoldás-sorban nem szerepel a helyes válasz — " + pid, pelda + " → " + mo + " / helyes " + h);
    }
    /* 3) határok (az alapműveletes pályák beállításai) */
    var nk = /^\s*(\d+)\s*([+−×÷])\s*(\d+)\s*$/.exec(String((f.naplo || {}).kerdes || "").replace("×", " × ").replace("÷", " ÷ "));
    if (nk && !f.meres && !f.vs) {
      var a = +nk[1], op = nk[2], b = +nk[3], c = kiertekel(a + op + b);
      if (c > 100 || c < 0) hiba("piros", "matek:100:" + pid, "100 fölötti vagy negatív eredmény — " + pid, pelda + " → " + a + op + b + "=" + c);
      if ((cfg.tipus === "osszeadas" || cfg.tipus === "kivonas") && cfg.a_min != null) {
        var kiv = op === "−", amin = cfg.a_min, amax = cfg.a_max, bmin = cfg.b_min, bmax = cfg.b_max;
        var kint = a < amin || a > amax || b < bmin || b > (kiv ? Math.min(bmax, a) : bmax) || (!kiv && cfg.eredmeny_max && c > cfg.eredmeny_max);
        if (kint) hiba("sarga", "matek:hatar:" + pid, "A feladat kilóg a pálya beállításaiból — " + pid,
                       pelda + " → " + a + op + b + " (a " + amin + "–" + amax + ", b " + bmin + "–" + bmax + (cfg.eredmeny_max ? ", max " + cfg.eredmeny_max : "") + ")");
        if (cfg.atlepes === "kell" || cfg.atlepes === "nincs") {
          var at = op === "+" ? (a % 10) + (b % 10) >= 10 : (a % 10) - (b % 10) < 0;
          if (at !== (cfg.atlepes === "kell")) hiba("sarga", "matek:atlepes:" + pid, "Az átlépés nem a pálya szerint — " + pid, pelda + " → " + a + op + b + " (atlepes: " + cfg.atlepes + ")");
        }
      }
    }
    /* 4) hang = kép: minden látható szám (≤ 100) elhangzik */
    if (fel && lat && !lancban) {   /* a lánc 2. kérdése szándékosan visszautal („És az hány milliméter?”) */
      var hang = hangSzamok(fel), kepSz = szamok(lat).filter(function (n) { return n <= 100; });
      var hiany = kepSz.filter(function (n) { return !hang[n]; });
      if (hiany.length) hiba("sarga", "matek:hang-kep:" + pid, "Hang ≠ kép: a képen lévő szám nem hangzik el — " + pid,
                             pelda + " → hiányzik: " + hiany.join(", ") + " · kép: „" + lat.slice(0, 120) + "” · hang: „" + fel.slice(0, 120) + "”");
    }
    return f;
  }

  if (document.querySelector("#kepernyo-nyito.aktiv")) UC.terkepNyit();   /* a legelőről (a választó) egyenesen a térképre */
  await pihen(300);
  if (UC.mvMind) UC.mvMind().forEach(function (m) {   /* 💃 a Bálterem minden mintája, a még zárt lépcsőké is */
    ellenoriz({ csalad: "jelenet", jelenet: "balterem", ka: { m: m }, helyes: m.e, felolvas: m.sorok.join(" ") }, {}, "balterem", m.minta);
  });
  if (UC.eletkorMind) UC.eletkorMind().forEach(function (m) {   /* 🖼️ a Képcsarnok minden mintája és testvére */
    ellenoriz({ csalad: "jelenet", jelenet: "kepcsarnok", torta: { m: m }, helyes: m.e, felolvas: m.sorok.join(" ") }, {}, "kepcsarnok", m.m.join("-"));
  });
  if (UC.SZAMJEGY) Object.keys(UC.SZAMJEGY.LEPCSO).forEach(function (l) {   /* 💰 a Kincstár minden mintája és testvére, hosszú és rövid szöveggel */
    var L = UC.SZAMJEGY.LEPCSO[l]; L.kicsi.concat(L.rendes).forEach(function (par) {
      par.forEach(function (M) {
        var m = UC.SZAMJEGY.feladat(+l, false, M); if (!UC.SZAMJEGY.testver(+l, M)) hiba("piros", "matek:kincstar:testver", "Nincs testvérfeladata", M.join(" "));
        (m.kerd ? m.kerd.slice(0, 1).map(function (q) { return [q]; }) : [m.hosszu, m.rovid]).forEach(function (s) { ellenoriz({ csalad: "jelenet", jelenet: "kincstar", kin: { m: m }, helyes: m.e, felolvas: s.join(" ").replace(/-ig (Hány)/, "-ig. $1") }, {}, "kincstar", M.join("-")); });
      });
    });
  });
  if (UC.SZAMJEGY) Object.keys(UC.SZAMJEGY.KESOBB).forEach(function (k) {   /* a későbbi lépcsőre félretett feladatok is maradjanak jók */
    UC.SZAMJEGY.KESOBB[k].forEach(function (par) { par.forEach(function (M) {
      var m = UC.SZAMJEGY.feladat(1, false, M); [m.hosszu, m.rovid].forEach(function (s) { ellenoriz({ csalad: "jelenet", jelenet: "kincstar", kin: { m: m }, helyes: m.e, felolvas: s.join(" ").replace(/-ig (Hány)/, "-ig. $1") }, {}, "kincstar", M.join("-")); });
    }); });
  });
  var palyak = UC.PALYAK.filter(function (p) { return !p.hamarosan; });
  for (var pi = 0; pi < palyak.length; pi++) {
    var pa = palyak[pi], pid = pa.id, db = 0, dupla = 0;
    console.info("GEPI-HOL", "matek-őr · " + pid);
    try { UC.palyaInditas(pid); } catch (e) { hiba("piros", "matek:indul:" + pid, "Nem indul a pálya — " + pid, e.message); continue; }
    if (!UC.J || UC.J.palya.id !== pid) { hiba("sarga", "matek:zarva:" + pid, "A pálya nem indult el (zárva?) — " + pid, ""); continue; }
    /* az „Induljunk!” után az első feladat megjelenik-e (és az időzítő lefusson, mielőtt a következőt indítjuk) */
    if (!(await varj(function () { return UC.J.feladat && document.querySelector("#kepernyo-jatek.aktiv"); }, 8000)))
      hiba("piros", "matek:elso:" + pid, "A pálya nem jut el az első feladatig — " + pid, "8 mp után sincs feladat");
    await pihen(150);
    tipusok[pid] = TIPUS_KULCS(pa, UC.J.feladat);   /* a ② méret- és ⑤ kiskapu-őr pályatípusonként egy képviselőt néz */
    blokkSzovegek(document.getElementById("kepernyo-jatek")).forEach(function (kt) {   /* blokk.js (elé fűzve) */
      szovegek[kt] = szovegek[kt] || (pid + " · képernyő");
    });
    var all = UC.J.allomasok, kor = 0;
    while (db < N && kor < 200) {
      kor++;
      for (var i = 1; i < all.length && db < N; i++) {
        var a = all[i], ker = {}, elozo = null, eff = a;
        if (a.szorzo_keszlet) { eff = {}; for (var k in a) eff[k] = a[k]; eff.szorzo = a.szorzo_keszlet[Math.floor(Math.random() * a.szorzo_keszlet.length)]; }
        var darab = (a.tipus === "szambontas" || a.tipus === "szorzotabla-felmondas") ? 1 : (a.darab || 5);
        for (var j = 0; j < darab && db < N; j++) {
          var f;
          UC.J.allomasIdx = i; UC.J.feladatKesz = j;   /* mint a játékban: a generátor az állomást és a sorszámot is nézi (pl. vásár-stand sora) */
          try { f = UC.GEN[a.tipus](eff, ker); }
          catch (e) { hiba("piros", "matek:kivetel:" + pid, "A feladat-generátor hibát dob — " + pid, i + ". állomás: " + e.message); db++; continue; }
          var lanc = [f]; (f && f.lanc || []).forEach(function (x) { lanc.push(x); });
          lanc.forEach(function (g, gi) { ellenoriz(g, eff, pid, a.nev + (gi ? " (lánc " + gi + ")" : ""), gi > 0); });
          db++;
          var sig = f && (String(f.kartyaHTML || f.keplet || "") + "|" + String(f.felolvas || f.szoveg || "") + "|" + JSON.stringify(f.helyes));
          if (elozo && sig === elozo && f.csalad !== "felmondas" && f.csalad !== "jelenet") { dupla++;
            hiba("sarga", "matek:dupla:" + pid, "Ugyanaz a feladat kétszer egymás után — " + pid, a.nev + ": " + String(f.keplet || f.szoveg).slice(0, 80)); }
          elozo = sig;
        }
      }
    }
    stat[pid] = db;
  }
  /* a végén vissza a térképre, a következő őr tiszta lappal kezdjen */
  if (document.getElementById("jatek-haza")) document.getElementById("jatek-haza").click();
  await pihen(300);
  console.info("GEPI-HOL", "matek-őr · vége");
  return { hibak: hibak, szovegek: Object.keys(szovegek).map(function (s) { var h = szovegek[s];
    return { hol: h, s: s, hang: / · (hang|tipp)$/.test(h) }; }), stat: stat, tipusok: tipusok };
})()
