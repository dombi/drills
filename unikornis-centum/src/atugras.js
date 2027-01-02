/* ============ 9b) ⏭️ „TOVÁBB MEGOLDÁS NÉLKÜL” — a producer próba-gombja (csak MRZS, Csillámharmat) ============
   A producer döntése (2026-12-27): a gomb a tesztelésre való, ezért az átugrott feladat MINDENHOL elsőre jó megoldásnak számít:
   lépcső a kastély termeiben, csillám, pötty, rekord, sorozat, jelvény, kocka-nap, szerszámos láda, Mesterpróba, tégla.
   Nem kiskapu: a gyerekeknél a gomb nem látszik (tovabbMehetE), és a függvény sem fut le.
   MENET: atugrasRend(f) rendbe teszi a feladatot (a félbehagyott segítség és kérdés-lánc nem számít), aztán ugyanaz az ertekel fut,
   mint a jó válasznál; az f.atugrott miatt ott nincs ünneplés és várakozás, rögtön jön a következő feladat.
   ÚJ KÉP (jelenet.js), ami a mentésbe vagy az állomás állapotába a saját jó-válasz ágában ír: egy sor az ATUGRAS_KEP-be. */
function tovabbMehetE() {
  return mentes.leny === "csillamharmat" && FELHO.aktiv && /^MRZS/.test(FELHO.kod || "");
}
/* a kastély termei: a lépcső-könyvelés (visszater.js), mint a termek „Igaz!” ágában */
function atugrasTerem(kulcs, m, jatek, max) {
  var t = vtTar(kulcs); if (!J[jatek]) { J[jatek] = true; t.jatek++; }
  vtKonyvel(t, { lep: m.lep, kicsi: m.kicsi, elsore: true, vezetett: false }, max);
  delete t.testver;
}
var ATUGRAS_KEP = {
  zaszlofal: function (f) { atugrasTerem("zaszlofal", f.zf.fal, "zfVolt", MK_LEP_MAX); J.zfKicsi = 0; },
  balterem: function (f) { atugrasTerem("balterem", f.ka.m, "kaJatek", mvLepMax()); },
  kepcsarnok: function (f) { atugrasTerem("kepcsarnok", f.torta.m, "tortaJatek", ELETKOR.lepMax()); },
  kincstar: function (f) { atugrasTerem("kincstar", f.kin.m, "kinJatek", SZAMJEGY.lepMax()); },
  kiszallo: function (f) {   /* 🎯 mint a dobas.js igaz ága */
    var t = vtTar("kiszallo"); if (!J.kiJatek) { J.kiJatek = true; t.jatek++; }
    vtKonyvel(t, { lep: f.ki.m.lep, elsore: true, vezetett: false, sor: KISZALLO.SORBAN, varj: true }, KISZALLO.lepMax());
    delete t.testver; (J.kiVolt || (J.kiVolt = [])).push(f.ki.m.r);
  },
  ketarcu: function (f) {   /* 💎 mint a kcValasz jó ága */
    var a = kcAll(), x = f.kc;
    a.lat[x.szo] = (a.lat[x.szo] || 0) + 1; a.vissza = a.vissza.filter(function (v) { return v.szo !== x.szo; });
    if (++a.sor >= 3 && a.fok < KC_FOK_MAX) { a.fok++; a.sor = 0; }
  },
  csalad: function (f, L) {   /* 🪟 a ház: a soros ablak kigyúl, hogy az állomás végére mind világítson */
    var st = L.st, K = st.kosar, i;
    if (f.cs.mod === "kosar") { K.va = K.va || 0; K.vb = K.vb || 0; st.cs = csaladBol(K.a[K.va], K.b[K.vb], 100, null); st.kakukkKi = true; return; }
    i = f.cs.mod === "beir" ? f.cs.ablak : st.kesz.indexOf(false); if (i < 0) return;
    if (f.cs.mod === "beir") st.ab[i][CS_HIANY[i]] = f.helyes; else { st.kakukkKi = true; st.ab[i] = csJoHarmas(st, i).slice(); }
    st.kesz[i] = true;
  },
  letra: function (f, L) { if (f.rl.forma === "letra") L.st.kesz[f.rl.fok] = true; }
};
/* a feladat, amit jónak könyvelünk: lánc, lift vagy végigvezetés közben is a pötty fő feladata, tiszta lappal */
function atugrasRend(f) {
  var L = f.polc ? (f.polcN || f).polcL : f.csalad === "dobogo" && J.sz ? J.sz.L : null, N = f.polc ? f.polcN || f : f.szerep === "kicsi" && f.nagy ? f.nagy : f;
  J.probak = 0; J.lancKov = null; J.pottyHibas = false; J.ekHibas = false;
  if (J.polc) J.polc.kicsiHiba = 0;
  if (L && !L.kesz) { L.rossz = 0; L.elso = true; L.seg = 0; L.lift = L.bent = L.vegig = false; }
  N.lanc = null; N.vezet = N.vegigVolt = false; N.atugrott = true;
  J.feladat = N;
  return N;
}
function tovabbMegoldasNelkul() {
  var f = J && J.feladat, L = JL && JL.f === f ? JL : null;
  if (!f || f.tovabbMent || !tovabbMehetE()) return;
  hangGomb(); figyelStop();
  if (J.palya.vasar) vsTovabbRejt();
  f.atugrott = true;
  if (f.csalad === "felmondas") {
    $("bontas-lepes").hidden = true;
    if (J.joVolt !== f) { J.probak = 0; felmondSiker(); }
    $("bontas-kesz-gomb").hidden = true; allomasKesz(); return;
  }
  if (J.joVolt === f) { kovetkezoFeladat(f); return; }        /* már jó volt: csak a várakozás marad el */
  if (L && L.joMost) { ertekel(f.helyes); return; }           /* a kép már könyvelte, csak az ünneplése fut még */
  f = atugrasRend(f);
  if (L && ATUGRAS_KEP[f.jelenet]) ATUGRAS_KEP[f.jelenet](f, L); else if (/^racs-/.test(f.jelenet || "")) J.rcGyujt = (J.rcGyujt || 0) + 1;
  if (f.csalad === "dobogo") szJo(f); else ertekel(f.helyes);
}
