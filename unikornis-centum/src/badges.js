/* ============ 10c) JELVÉNYEK · GYŰJTEMÉNY-KÖNYV · TALÁLT TÁRGY ============ */
/* Additív: saját mentés-ág (P().jelvenyek / streakRekord / dropUres), saját DOM
   (#odu-lap + .jelveny-* / .gyujt-* / #talalt-buborek). A pálya-motorba csak
   hívások kerültek (ertekel / felmondSiker / keruloUt / palyaVege). */

/* — sorozat (elsőre jó válaszok egymás után) — a legjobbat a profil őrzi — */
function streakLep(elsore) {
  if (elsore) {
    J.streak = (J.streak || 0) + 1;
    if (J.streak > (P().streakRekord || 0)) P().streakRekord = J.streak;
  } else J.streak = 0;
}

/* — jelvények (nem vásárolható, feloldás) — 4 család (spec-jelvenyek-es-kristaly.html) — */
function palyakKeszek(p, idk) { return idk.every(function (id) { return p.palyak[id] && p.palyak[id].kesz; }); }
function jsz(p, k) { return (p.jelvSzam && p.jelvSzam[k]) || 0; }
/* mérés-pályák (nem rejtett) a szűrő szerint: van-e köztük, és mind kész-e (Matekos/meres-jelvenyek-terv.html) */
function meresKeszek(p, szuro) {
  var l = PALYAK.filter(function (x) { return x.meres && !palyaRejtve(x) && (!szuro || szuro(x)); });
  return l.length > 0 && l.every(function (x) { return p.palyak[x.id] && p.palyak[x.id].kesz; });
}
function meresKesz(p, liga, osztaly) {
  return PALYAK.some(function (x) { return x.meres && x.muhely === liga && (osztaly == null || x.osztaly === osztaly) && p.palyak[x.id] && p.palyak[x.id].kesz; });
}
var MERES_LIGAK = ["szabo", "bajital", "pekseg"];
var MERES_SZIN = { szabo: "#f4a6c8", bajital: "#8fd3e0", pekseg: "#f5c97f" };
var JELV_CSALAD = { A: "🌲 Ösvény (haladás)", B: "✨ Mesteri tudás", C: "💪 Kitartás", D: "🏡 Gyűjtő / berendező", E: "🏰 Matekász-kastély", F: "🎯 Célbadobó" };
var JELVENYEK = [
  /* A · Ösvény (haladás) */
  { id: "elso-bontas", csalad: "A", nev: "Első bontás mestere", felt: "Az 1. pálya kész", szin: "#f6a5c0",
    teljesul: function (p) { return palyakKeszek(p, ["bontas-felmondas"]); } },
  { id: "tizes-barat", csalad: "A", nev: "Tízes barát", felt: "A 2. és 3. pálya kész", szin: "#a7d99a",
    teljesul: function (p) { return palyakKeszek(p, ["oszkiv-10", "oszkiv-20"]); } },
  { id: "szazas-felfedezo", csalad: "A", nev: "Százas felfedező", felt: "A 4–6. pálya kész", szin: "#9ec9f0",
    teljesul: function (p) { return palyakKeszek(p, ["tizesek", "aprok", "lepegeto"]); } },
  { id: "atlepo-bajnok", csalad: "A", nev: "Átlépő bajnok", felt: "A 7. és 9. pálya kész", szin: "#c9a8e6",
    teljesul: function (p) { return palyakKeszek(p, ["atlepo", "erdo-szive"]); } },
  { id: "szorzo-vandor", csalad: "A", nev: "Szorzó-vándor", felt: "A Szorzós liget összes pályája kész", szin: "#7fd0c4",
    teljesul: function (p) { var l = PALYAK.filter(function (x) { return x.regio === "szorzo" && !x.bujocska && !palyaRejtve(x); });   /* a bújócska-pályáknak saját jelvényük lesz */ return l.length > 0 && l.every(function (x) { return p.palyak[x.id] && p.palyak[x.id].kesz; }); } },
  { id: "erdo-ura", csalad: "A", nev: "Az erdő ura", felt: "Az Összeadó liget mind a 9 pályája kész", szin: "#ffd24d",
    teljesul: function (p) { return PALYAK.every(function (x) { return (x.regio || "osszeado") !== "osszeado" || x.bujocska || palyaRejtve(x) || (p.palyak[x.id] && p.palyak[x.id].kesz); }); } },
  { id: "bujocska-bajnok", csalad: "A", ikon: "level", nev: "Bújócska-bajnok", felt: "Mindhárom bújócska-pálya kész", szin: "#ffe3a3",   /* 🌿 Mi bújt el? 4. kör (2026-10-07) */
    teljesul: function (p) { var l = PALYAK.filter(function (x) { return x.bujocska && !palyaRejtve(x); }); return l.length > 0 && l.every(function (x) { return p.palyak[x.id] && p.palyak[x.id].kesz; }); } },
  { id: "ejfeli-kapu", csalad: "A", titkos: true, nev: "Éjféli kapu", felt: "Fedezd fel a rejtett kaput", szin: "#b39ddb",
    teljesul: function (p) { return !!(p.kapu && p.kapu.nyitvaEddig > 0); } },
  /* A · 📏 Mérés (meres:true → alcím; ikon a csillag helyett; arany = mester-gyűrű) */
  { id: "m-szaboinas", csalad: "A", meres: true, ikon: "szabo", nev: "Szabóinas", felt: "Az Első öltések pálya kész", szin: MERES_SZIN.szabo,
    teljesul: function (p) { return palyakKeszek(p, ["meres-szabo-1"]); } },
  { id: "m-bajitalinas", csalad: "A", meres: true, ikon: "bajital", nev: "Bájitalinas", felt: "A Liter és deci pálya kész", szin: MERES_SZIN.bajital,
    teljesul: function (p) { return palyakKeszek(p, ["meres-bajital-1"]); } },
  { id: "m-pekinas", csalad: "A", meres: true, ikon: "pekseg", nev: "Pékinas", felt: "A Kiló és deka pálya kész", szin: MERES_SZIN.pekseg,
    teljesul: function (p) { return palyakKeszek(p, ["meres-pekseg-1"]); } },
  { id: "m-mesterszabo", csalad: "A", meres: true, ikon: "szabo", arany: true, nev: "Mesterszabó", felt: "A Szabóműhely mind a 4 pályája kész", szin: MERES_SZIN.szabo,
    teljesul: function (p) { return meresKeszek(p, function (x) { return x.muhely === "szabo"; }); } },
  { id: "m-bajitalmester", csalad: "A", meres: true, ikon: "bajital", arany: true, nev: "Bájitalmester", felt: "A Bájitalkonyha mind a 4 pályája kész", szin: MERES_SZIN.bajital,
    teljesul: function (p) { return meresKeszek(p, function (x) { return x.muhely === "bajital"; }); } },
  { id: "m-pekmester", csalad: "A", meres: true, ikon: "pekseg", arany: true, nev: "Pékmester", felt: "A Mézes pékség mind a 4 pályája kész", szin: MERES_SZIN.pekseg,
    teljesul: function (p) { return meresKeszek(p, function (x) { return x.muhely === "pekseg"; }); } },
  { id: "m-vandor", csalad: "A", meres: true, ikon: "harom", nev: "Három műhely vándora", felt: "Mindhárom mérés-ligetben kész 1 pálya", szin: "#c9a8e6",
    teljesul: function (p) { return MERES_LIGAK.every(function (l) { return meresKesz(p, l); }); } },
  { id: "m-szintmester", csalad: "A", meres: true, ikon: "harom", nev: "Szintmester", felt: "Egy osztály pályája mindhárom mérés-ligetben kész", szin: "#9ec9f0",
    teljesul: function (p) { return [1, 3, 4, 5].some(function (o) { return MERES_LIGAK.every(function (l) { return meresKesz(p, l, o); }); }); } },
  { id: "m-nagymester", csalad: "A", meres: true, ikon: "harom", arany: true, nev: "Mérőmester nagymester", felt: "Mind a 12 mérés-pálya kész", szin: "#ffd24d",
    teljesul: function (p) { return meresKeszek(p); } },
  /* B · Mesteri tudás */
  { id: "hibatlan-allomas", csalad: "B", nev: "Hibátlan állomás", felt: "Egy állomás minden feladata elsőre jó", szin: "#ffe08a",
    teljesul: function (p) { return jsz(p, "hibatlanAllomas") >= 1; } },
  { id: "bontas-mester", csalad: "B", nev: "Bontás-mester", felt: "10 hibátlan felmondás", szin: "#f4a6c8",
    teljesul: function (p) { return jsz(p, "felmondasOk") >= 10; } },
  { id: "fejszamolo", csalad: "B", nev: "Fejszámoló", felt: "20 feladat csak beszéddel megoldva", szin: "#9ec9f0",
    teljesul: function (p) { return jsz(p, "beszedFeladat") >= 20; } },
  { id: "kitarto", csalad: "B", nev: "Kitartó", felt: "5 elsőre jó válasz egymás után", szin: "#f7c59f",
    teljesul: function (p) { return (p.streakRekord || 0) >= 5; } },
  { id: "m-atvalto", csalad: "B", meres: true, ikon: "lepcso", nev: "Átváltó", felt: "20 jó átváltás", szin: "#b9a6f2",
    teljesul: function (p) { return jsz(p, "meresAtvalt") >= 20; } },
  { id: "m-szemmertekes", csalad: "B", meres: true, ikon: "szem", nev: "Szemmértékes", felt: "10 jó becslés", szin: "#a7d99a",
    teljesul: function (p) { return jsz(p, "meresBecsles") >= 10; } },
  { id: "m-potlo", csalad: "B", meres: true, ikon: "kirako", nev: "Pótló", felt: "10 jó „Mennyi hiányzik?”", szin: "#f7c59f",
    teljesul: function (p) { return jsz(p, "meresKieg") >= 10; } },
  { id: "m-rendrako", csalad: "B", meres: true, ikon: "oszlop", nev: "Rendrakó", felt: "5 sorba rendezés hiba nélkül", szin: "#9ec9f0",
    teljesul: function (p) { return jsz(p, "meresSorba") >= 5; } },
  { id: "m-kakukk", csalad: "B", meres: true, ikon: "tojas", nev: "Kakukktojás-vadász", felt: "5 megtalált kakukktojás", szin: "#fce49a",
    teljesul: function (p) { return jsz(p, "meresKakukk") >= 5; } },
  { id: "m-fejtoro", csalad: "B", meres: true, ikon: "tekercs", nev: "Fejtörő-szabó", felt: "5 szöveges feladat elsőre jól", szin: "#f6a5c0",
    teljesul: function (p) { return jsz(p, "meresSzoveg") >= 5; } },
  /* C · Kitartás */
  { id: "nem-adom-fel", csalad: "C", nev: "Nem adom fel", felt: "Oldj meg egy feladatot 3+ próbálkozás után", szin: "#ffb3a7",
    teljesul: function (p) { return jsz(p, "kuzdottGyozelem") >= 1; } },
  { id: "visszatero", csalad: "C", nev: "Visszatérő", felt: "Játssz 3 különböző napon", szin: "#c3b0e0",
    teljesul: function (p) { return Object.keys(p.napok || {}).length >= 3; } },
  { id: "kerulo-felfedezo", csalad: "C", nev: "Kerülő-felfedező", felt: "5 talált tárgy a kerülőn", szin: "#a7d99a",
    teljesul: function (p) { return jsz(p, "keruloTargy") >= 5; } },
  { id: "m-tanultam", csalad: "C", meres: true, ikon: "korte", nev: "Tanultam belőle", felt: "Magyarázó mozgókép után a következő elsőre jó", szin: "#ffe08a",
    teljesul: function (p) { return jsz(p, "mkTanult") >= 1; } },
  { id: "m-huseges", csalad: "C", meres: true, ikon: "naptar", nev: "Hűséges inas", felt: "3 különböző napon mérés-pálya", szin: "#c3b0e0",
    teljesul: function (p) { return Object.keys(p.meresNapok || {}).length >= 3; } },
  /* D · Gyűjtő / berendező */
  { id: "elso-vasarlas", csalad: "D", nev: "Első vásárlás", felt: "Vegyél valamit a boltban", szin: "#ffd24d",
    teljesul: function (p) { return jsz(p, "vettMar") >= 1; } },
  { id: "gyujto", csalad: "D", nev: "Gyűjtő", felt: "10 különböző holmi megvan", szin: "#fce49a",
    teljesul: function (p) { return Object.keys(p.oltozet.van || {}).length >= 10; } },
  { id: "otthonteremto", csalad: "D", nev: "Otthonteremtő", felt: "10 dísz az odúban", szin: "#f6a5c0",
    teljesul: function (p) { var d = p.odu.disz || {}, n = 0, k; for (k in d) if (d[k]) n++; n += Object.keys(p.odu.vitrin || {}).length; return n >= 10; } },
  /* E · Matekász-kastély — teremenként három jelvény, MINDIG arany, három méretben: kicsi · közepes · nagy (a producer, 2026-12-18; a „-fa” azonosító
     a régi névből maradt, a mentésekben ez van). A közepeshez és a nagyhoz minden lépcső kell (MK_LEP_OSSZ): */
  { id: "mk-zaszlo-fa", csalad: "E", palya: "zaszlofal", ikon: "zaszlo", nev: "Zászlóbontó", felt: "Elsőre igaz volt: Nincs több!", szin: "#f3bf45", meret: 0.72,
    teljesul: function (p) { return !!((p.visszater || {}).zaszlofal || {}).elso; } },
  { id: "mk-zaszlo-kozepes", csalad: "E", palya: "zaszlofal", ikon: "zaszlo", nev: "Zászlómester", felt: "Mindenféle zászlófalat kiraktál.", szin: "#f3bf45", meret: 0.88,
    teljesul: function (p) { return mkLepcsok(p, function (l) { return l.napok.length >= 1; }); } },
  { id: "mk-zaszlo-nagy", csalad: "E", palya: "zaszlofal", ikon: "zaszlo", nev: "A Zászlóterem őre", felt: "Sok napon át biztosan ment.", szin: "#f3bf45", meret: 1.08, arany: true,
    teljesul: function (p) { return mkLepcsok(p, function (l, t, i) { return vtAllapot(t, i) === "stabil"; }); } },
  /* 💃 Bálterem: a közepeshez és a nagyhoz mind a 7 lépcső kell (MV_LEP_OSSZ); 2026-12-21 óta mind nyitva */
  { id: "mk-bal-kicsi", csalad: "E", palya: "balterem", ikon: "legyezo", nev: "Ködoszlató", felt: "Egy ágból kitaláltad az egészet.", szin: "#f3bf45", meret: 0.72,
    teljesul: function (p) { return !!((p.visszater || {}).balterem || {}).elso; } },
  { id: "mk-bal-kozepes", csalad: "E", palya: "balterem", ikon: "legyezo", nev: "Bálmester", felt: "Mindenféle számolást kipróbáltál.", szin: "#f3bf45", meret: 0.88,
    teljesul: function (p) { return mkLepcsok(p, function (l) { return l.napok.length >= 1; }, "balterem", MV_LEP_OSSZ); } },
  { id: "mk-bal-nagy", csalad: "E", palya: "balterem", ikon: "legyezo", nev: "A Bálterem őre", felt: "Sok napon át biztosan ment.", szin: "#f3bf45", meret: 1.08, arany: true,
    teljesul: function (p) { return mkLepcsok(p, function (l, t, i) { return vtAllapot(t, i) === "stabil"; }, "balterem", MV_LEP_OSSZ); } },
  /* 🖼️ Képcsarnok: a közepeshez és a nagyhoz mind a 9 lépcső kell (ELETKOR.OSSZ) */
  { id: "mk-kep-kicsi", csalad: "E", palya: "kepcsarnok", ikon: "tortagyertya", nev: "Évlapozó", felt: "Segítség nélkül kiszámoltad, ki hány éves.", szin: "#f3bf45", meret: 0.72,
    teljesul: function (p) { return !!((p.visszater || {}).kepcsarnok || {}).elso; } },
  { id: "mk-kep-kozepes", csalad: "E", palya: "kepcsarnok", ikon: "tortagyertya", nev: "Udvari krónikás", felt: "Mindenféle életkoros feladatot megoldottál.", szin: "#f3bf45", meret: 0.88,
    teljesul: function (p) { return mkLepcsok(p, function (l) { return l.napok.length >= 1; }, "kepcsarnok", ELETKOR.OSSZ); } },
  { id: "mk-kep-nagy", csalad: "E", palya: "kepcsarnok", ikon: "tortagyertya", nev: "A Képcsarnok őre", felt: "Sok napon át biztosan ment.", szin: "#f3bf45", meret: 1.08, arany: true,
    teljesul: function (p) { return mkLepcsok(p, function (l, t, i) { return vtAllapot(t, i) === "stabil"; }, "kepcsarnok", ELETKOR.OSSZ); } },
  /* 💰 Kincstár: a közepeshez és a nagyhoz mind a 15 lépcső kell (SZAMJEGY.OSSZ), ezért amíg nincs kész mind, nem szerezhető meg */
  { id: "mk-kincs-kicsi", csalad: "E", palya: "kincstar", ikon: "kincserme", nev: "Éremgyűjtő", felt: "Segítség nélkül megoldottál egy feladatot a Kincstárban.", szin: "#f3bf45", meret: 0.72,
    teljesul: function (p) { return !!((p.visszater || {}).kincstar || {}).elso; } },
  { id: "mk-kincs-kozepes", csalad: "E", palya: "kincstar", ikon: "kincserme", nev: "Kincstárnok", felt: "Mindenféle feladatot megoldottál a Kincstárban.", szin: "#f3bf45", meret: 0.88, kell: function () { return SZAMJEGY.lepMax() >= SZAMJEGY.OSSZ; },
    teljesul: function (p) { return mkLepcsok(p, function (l) { return l.napok.length >= 1; }, "kincstar", SZAMJEGY.OSSZ); } },
  { id: "mk-kincs-nagy", csalad: "E", palya: "kincstar", ikon: "kincserme", nev: "A Kincstár őre", felt: "Sok napon át biztosan ment.", szin: "#f3bf45", meret: 1.08, arany: true, kell: function () { return SZAMJEGY.lepMax() >= SZAMJEGY.OSSZ; },
    teljesul: function (p) { return mkLepcsok(p, function (l, t, i) { return vtAllapot(t, i) === "stabil"; }, "kincstar", SZAMJEGY.OSSZ); } },
  /* F · Célbadobó — a kastélyéhoz hasonló három fokozat (kicsi · közepes · nagy). A közepeshez az 1–9. lépcső mindegyikén kell egy
     segítség nélküli kiszálló, a nagyhoz mind a 13 lépcsőnek biztosnak kell lennie. Amíg egy lépcső nincs nyitva a gyerekeknek, a jelvénye nem látszik (kell) */
  { id: "cb-kicsi", csalad: "F", palya: "kiszallo", ikon: "darts", nev: "Első kiszálló", felt: "Segítség nélkül eltaláltad a jó duplát.", szin: "#f3bf45", meret: 0.72,
    teljesul: function (p) { return !!((p.visszater || {}).kiszallo || {}).elso; } },
  { id: "cb-kozepes", csalad: "F", palya: "kiszallo", ikon: "darts", nev: "Kétnyilas mester", felt: "Egy és két nyíllal is mindenféle számból kiszálltál.", szin: "#f3bf45", meret: 0.88,
    kell: function () { return KISZALLO.lepMax() >= 9; }, teljesul: function (p) { return mkLepcsok(p, function (l) { return l.napok.length >= 1; }, "kiszallo", 9); } },
  { id: "cb-nagy", csalad: "F", palya: "kiszallo", ikon: "darts", nev: "A Célbadobó bajnoka", felt: "Sok napon át biztosan ment.", szin: "#f3bf45", meret: 1.08, arany: true,
    kell: function () { return KISZALLO.lepMax() >= 13; }, teljesul: function (p) { return mkLepcsok(p, function (l, t, i) { return vtAllapot(t, i) === "stabil"; }, "kiszallo", 13); } }
];
/* a terem (alap: Zászlóterem) minden lépcsőjére igaz-e jo(l, t, i); csak olvas, a mentésbe nem ír */
function mkLepcsok(p, jo, terem, db) {
  var t = (p.visszater || {})[terem || "zaszlofal"]; if (!t || !t.l) return false;
  for (var i = 1; i <= (db || MK_LEP_OSSZ); i++) if (!t.l[i] || !Array.isArray(t.l[i].napok) || !jo(t.l[i], t, i)) return false;
  return true;
}
function jelvenyEllenoriz() {
  var p = P(), ujak = [];
  JELVENYEK.forEach(function (j) {
    if (!p.jelvenyek[j.id] && j.teljesul(p)) { p.jelvenyek[j.id] = 1; ujak.push(j); }
  });
  if (ujak.length) {
    ment();
    if (J && J.jelvVar) ujak.forEach(function (j) { J.jelvVar.push(j); });   /* 🧩 a jelenet közben nem szólunk közbe: a híre utána jön (eloreSzol, engine-logic.js) */
    else jelvenySzol(ujak);
  }
  return ujak;
}
function jelvenySzol(ujak) {
    if (ujak.length > 3) setTimeout(function () { hangCsilla(); bagolyMondat("🏅 " + ujak.length + " új jelvényt kaptál! Nézd meg a Jelvényfalon."); }, 400);   /* pl. visszamenőleges mérés-jelvények: egy mondat */
    else ujak.forEach(function (j, i) { setTimeout(function () { jelvenyUnnepel(j); }, 400 + i * 1700); });
}
function jelvenyUnnepel(j) {
  hangCsilla();
  bagolyMondat("🏅 Új jelvény: " + j.nev + "!");
}
function jelvenyMedalSVG(j, van, rejt) {
  var szin = van ? j.szin : "#c9bfe0";
  var kozep = rejt
    ? '<text x="30" y="33" font-size="21" font-weight="800" fill="#9a86c0" text-anchor="middle">?</text>'
    : j.ikon ? jelvIkon(j.ikon, 30, 26, 1.05, van)
    : csillagSVG(30, 26, 9, van ? "#fff6d8" : "#efeaf6");
  var m = j.meret ? 60 / j.meret : 60;   /* 🏰 a méret jelzi a fokozatot (kicsi · közepes · nagy) */
  return '<svg viewBox="' + (30 - m / 2).toFixed(1) + ' ' + (30 - m / 2).toFixed(1) + ' ' + m.toFixed(1) + ' ' + m.toFixed(1) + '" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">' +
    '<path d="M22 40 L14 58 L24 52 L30 60 L36 52 L46 58 L38 40 Z" fill="' + (van ? "#f6a5c0" : "#d8cfe8") + '"/>' +
    '<circle cx="30" cy="26" r="20" fill="' + (rejt ? "#d8cfe8" : szin) + '" stroke="#6a4a8a" stroke-width="2.5"/>' +
    (j.arany && !rejt ? '<circle cx="30" cy="26" r="21" fill="none" stroke="' + (van ? "#e0a800" : "#bdb2d4") + '" stroke-width="4"/>' : '') +
    '<circle cx="30" cy="26" r="14" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.7"/>' +
    kozep +
    '</svg>';
}
/* mérés-jelvények közép-ikonja (a zárt jelvényen halvány) */
function jelvIkon(n, x, y, s, van) {
  var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"' + (van ? '' : ' opacity="0.45"') + '>', e = '</g>';
  switch (n) {
    case "szabo": return g + '<rect x="-7" y="-9" width="14" height="3" rx="1" fill="#8a5f3a"/><rect x="-7" y="6" width="14" height="3" rx="1" fill="#8a5f3a"/><rect x="-5" y="-6" width="10" height="12" fill="#e2589b"/><path d="M-5 -3 H5 M-5 0 H5 M-5 3 H5" stroke="#fff" stroke-width="1" opacity=".7"/>' + e;
    case "bajital": return g + '<path d="M-3 -9 H3 V-3 L7 7 Q7 9 5 9 H-5 Q-7 9 -7 7 L-3 -3 Z" fill="#fff" stroke="#3a7a8a" stroke-width="1.5"/><path d="M-5.2 3 H5.2 L6.5 7 Q6.5 8.3 5 8.3 H-5 Q-6.5 8.3 -6.5 7 Z" fill="#7a5cd6"/>' + e;
    case "pekseg": return g + '<path d="M-4 -8 Q0 -5 4 -8 L3 -5 Q8 -2 8 4 Q8 9 0 9 Q-8 9 -8 4 Q-8 -2 -3 -5 Z" fill="#e8c890" stroke="#8a5f3a" stroke-width="1.5"/><path d="M-4 -5.5 H4" stroke="#8a5f3a" stroke-width="1.5"/>' + e;
    case "harom": return g + jelvIkon("szabo", -9, 4, 0.6, true) + jelvIkon("bajital", 0, -5, 0.6, true) + jelvIkon("pekseg", 9, 4, 0.6, true) + e;
    case "lepcso": return g + '<path d="M-9 8 H-3 V2 H3 V-4 H9 V8 Z" fill="#fff" stroke="#6a4a8a" stroke-width="1.5"/>' + e;
    case "szem": return g + '<path d="M-10 0 Q0 -9 10 0 Q0 9 -10 0 Z" fill="#fff" stroke="#6a4a8a" stroke-width="1.5"/><circle r="3.6" fill="#3aa6d8"/><circle r="1.5" fill="#23203d"/>' + e;
    case "kirako": return g + '<path d="M-8 -8 H-2 Q-2 -11 1 -11 Q4 -11 4 -8 H8 V-2 Q11 -2 11 1 Q11 4 8 4 V8 H-8 Z" fill="#fff" stroke="#6a4a8a" stroke-width="1.5"/>' + e;
    case "oszlop": return g + '<rect x="-9" y="3" width="5" height="6" fill="#fff" stroke="#6a4a8a"/><rect x="-2.5" y="-2" width="5" height="11" fill="#fff" stroke="#6a4a8a"/><rect x="4" y="-8" width="5" height="17" fill="#fff" stroke="#6a4a8a"/>' + e;
    case "tojas": return g + '<ellipse cy="1" rx="7" ry="9" fill="#fff" stroke="#6a4a8a" stroke-width="1.5"/><circle cx="-2" cy="-2" r="1.3" fill="#c9a8e6"/><circle cx="3" cy="3" r="1.6" fill="#c9a8e6"/>' + e;
    case "tekercs": return g + '<rect x="-8" y="-7" width="16" height="14" rx="2" fill="#fff" stroke="#6a4a8a" stroke-width="1.5"/><path d="M-5 -3 H5 M-5 0 H5 M-5 3 H2" stroke="#6a4a8a" stroke-width="1.2"/>' + e;
    case "korte": return g + '<path d="M0 -10 Q8 -10 8 -2 Q8 3 3 6 V8 H-3 V6 Q-8 3 -8 -2 Q-8 -10 0 -10 Z" fill="#fff6c0" stroke="#c77d12" stroke-width="1.5"/><rect x="-3" y="8" width="6" height="2.5" fill="#8a7a6a"/>' + e;
    case "level": return g + '<circle cx="-3.5" cy="-6" r="2.6" fill="#cbc1da" stroke="#6a4a8a" stroke-width="1"/><circle cx="3.5" cy="-6" r="2.6" fill="#cbc1da" stroke="#6a4a8a" stroke-width="1"/><path d="M-9 9 C-11 0 -1 -7 10 -6 C11 3 3 11 -9 9 Z" fill="#9ed686" stroke="#4f8f42" stroke-width="1.5" stroke-linejoin="round"/><path d="M-8 8 Q1 3 9 -5" fill="none" stroke="#4f8f42" stroke-width="1.2" stroke-linecap="round"/>' + e;   /* 🌿 Cincin a levél mögött */
    case "tortagyertya": return g + '<path d="M-9 1 H9 V9 C6 11.4 -6 11.4 -9 9Z" fill="#f190ae" stroke="#6a4a8a" stroke-width="1.4" stroke-linejoin="round"/><path d="M-9 1 C-9 -1.6 9 -1.6 9 1 V4.4 C7.4 6.4 5.6 3 3.6 5.2 C1.8 7 -0.4 3.4 -2.4 5.4 C-4.6 7.2 -7.2 3.4 -9 5Z" fill="#fff8f0" stroke="#6a4a8a" stroke-width="1.2" stroke-linejoin="round"/><path d="M-1.5 0 V-8 H1.5 V0Z" fill="#ffcf45" stroke="#6a4a8a" stroke-width="1.1"/><path d="M0 -14.5 C2.8 -11.6 2.2 -8.8 0 -8.8 C-2.2 -8.8 -2.8 -11.6 0 -14.5Z" fill="#f7a654" stroke="#6a4a8a" stroke-width=".9"/>' + e;   /* 🖼️ Képcsarnok */
    case "kincserme": return g + '<circle cy="1.6" r="10" fill="#c98a24" stroke="#6a4a8a" stroke-width="1.4"/><circle r="10" fill="#ffcb45" stroke="#6a4a8a" stroke-width="1.5"/><circle r="7.2" fill="#ffe08a" stroke="#c48a22" stroke-width="1"/><path d="M-4.4 3.6 L-5.4 -2.8 L-2.4 -.5 L0 -4.9 L2.4 -.5 L5.4 -2.8 L4.4 3.6 C1.6 4.6 -1.6 4.6 -4.4 3.6Z" fill="#b87716"/>' + e;   /* 💰 Kincstár */
    case "legyezo": return g + [-64, -32, 0, 32, 64].map(function (a, i) { return '<path transform="rotate(' + a + ' 0 8)" d="M0 8 L-4.6 -8 Q0 -13 4.6 -8Z" fill="' + (i % 2 ? "#fdf3ee" : "#f29ab8") + '" stroke="#6a4a8a" stroke-width="1" stroke-linejoin="round"/>'; }).join("") + '<circle cy="8" r="2.6" fill="#b79ae0" stroke="#6a4a8a" stroke-width="1"/></g>';
    case "zaszlo": return g + '<path d="M-7 -10 V10" stroke="#6a4a8a" stroke-width="2" stroke-linecap="round"/><path d="M-6 -9 H9 V-4 H-6Z" fill="#6fa8e0"/><path d="M-6 -4 H9 V1 H-6Z" fill="#ec7a7a"/><path d="M-6 1 H9 V6 H-6Z" fill="#fff"/><path d="M-6 -9 H9 V6 H-6Z" fill="none" stroke="#6a4a8a" stroke-width="1.5"/>' + e;   /* 🚩 Zászlóterem */
    case "darts": return g + '<circle r="10" fill="#fdf3ee" stroke="#6a4a8a" stroke-width="1.5"/><circle r="7.2" fill="none" stroke="#f29ab8" stroke-width="2.4"/><circle r="3.4" fill="#8fd3c0"/><circle r="1.5" fill="#e2589b"/><path d="M1 -1 L8 -8" stroke="#6a4a8a" stroke-width="1.8" stroke-linecap="round"/><path d="M6.6 -9.4 L10.6 -11.4 L11.4 -10.6 L9.4 -6.6Z" fill="#ffcf45" stroke="#6a4a8a" stroke-width="1" stroke-linejoin="round"/>' + e;   /* 🎯 Célbadobó */
    case "naptar": return g + '<rect x="-8" y="-7" width="16" height="15" rx="2" fill="#fff" stroke="#6a4a8a" stroke-width="1.5"/><rect x="-8" y="-7" width="16" height="4" fill="#e2589b"/><path d="M-4 1 l2 2 l4 -4" stroke="#2e9e6a" stroke-width="2" fill="none"/>' + e;
  }
  return "";
}
/* egy még rejtett pálya jelvénye nem látszik, amíg nincs meg; a kell: amíg ez nem igaz, még nem szerezhető meg */
function jelvLatszik(j) { return !j.palya || !!P().jelvenyek[j.id] || (!palyaRejtve(palyaKeres(j.palya)) && (!j.kell || j.kell())); }
function renderJelveny() {
  $("odu-lap-cim").textContent = "🏅 Jelvények";
  var host = $("odu-lap-tartalom"); host.innerHTML = "";
  var p = P();
  var JV = JELVENYEK.filter(jelvLatszik), megvan = JV.filter(function (j) { return p.jelvenyek[j.id]; }).length;
  host.appendChild(el("div", "jelveny-osszeg", megvan + " / " + JV.length + " jelvény megvan"));
  ["A", "B", "C", "D", "E", "F"].forEach(function (cs) {
    var lista = JV.filter(function (j) { return j.csalad === cs; });
    if (!lista.length) return;
    host.appendChild(el("div", "jelveny-csalad-fej", JELV_CSALAD[cs] || ""));
    var racs = el("div", "jelveny-racs"), alcimVolt = false;
    lista.forEach(function (j) {
      if (j.meres && !alcimVolt) {               /* a mérés-jelvények a régiek után, saját alcím alatt */
        alcimVolt = true;
        if (racs.children.length) host.appendChild(racs);
        host.appendChild(el("div", "jelveny-alcim", "📏 Mérés"));
        racs = el("div", "jelveny-racs");
      }
      var van = !!p.jelvenyek[j.id];
      var rejt = j.titkos && !van;                 /* titkos jelvény zárva: rejtve marad */
      var k = el("div", "jelveny-kartya" + (van ? " van" : " zar"));
      k.innerHTML = '<div class="med">' + jelvenyMedalSVG(j, van, rejt) + '</div>' +
        '<div class="jnev">' + kiiras(rejt ? "Titkos jelvény" : j.nev) + '</div>' +
        '<div class="jfelt">' + (van ? "✓ megvan" : kiiras(rejt ? "rejtett feltétel" : j.felt)) + '</div>';
      racs.appendChild(k);
    });
    host.appendChild(racs);
  });
}

/* — talált tárgy: helyes válaszért / felmondásért / kerülőn eshet egy holmi is — */
function dropProbal(esely) {
  var p = P();
  var kell = (p.dropUres >= 12);                        /* pity: 12 „csak ✨" után garantált tárgy */
  if (!kell && Math.random() >= esely) { p.dropUres++; ment(); return null; }
  var lehet = [];
  RUHA_HELY.forEach(function (h) {
    (RUHAK[h.kulcs] || []).forEach(function (t, rang) {
      if (!p.oltozet.van[t.id] && !t.emlek && !t.nincsDrop) { var suly = [3, 2, 1][rang] || 1; for (var s = 0; s < suly; s++) lehet.push({ t: t, rang: rang, kulcs: h.kulcs }); }
    });
  });
  if (!lehet.length) { p.csillampor += 5; p.dropUres = 0; ment(); return { vigasz: true }; }
  var vald = lehet[veletlen(0, lehet.length - 1)];
  p.oltozet.van[vald.t.id] = 1;
  p.dropUres = 0; ment();
  return { talalt: vald.t, rang: vald.rang, kulcs: vald.kulcs };   /* rang: 0 alap · 1 különleges · 2 ritka */
}

/* ══════════════════════════════════════════════════════════════════════════
   TALÁLT-TÁRGY ÜNNEPI PILLANAT  (rajz-spec: Matekos/spec-targy-talalas-atadas.html)
   Producer-döntés (2026-09-13): gyakori (alap/különleges) → halk, nem modális
   toast + felszikrázó tárgy; RITKA (rang 2) → nagy, elugorható kártya arany
   kerettel + „RITKA" szalaggal + erősebb hanggal. Torlódás-védelem: sor (queue),
   egyszerre csak EGY pillanat. Additív: saját DOM (#talalat-defs, #talalat-reteg)
   + saját CSS (.talalat-* / .tk-* / .tp-*), a meglévő #talalt-buborek a toast.
   ══════════════════════════════════════════════════════════════════════════ */
var TALALAT_DEFS =
  '<svg id="talalat-defs" width="0" height="0" aria-hidden="true" style="position:absolute">' +
  '<defs>' +
    '<filter id="tk-ragyog" x="-120%" y="-120%" width="340%" height="340%"><feGaussianBlur stdDeviation="2.3"/></filter>' +
  '</defs></svg>';

function talalatDefsBiztos() {
  if (!$("talalat-defs")) document.body.insertAdjacentHTML("beforeend", TALALAT_DEFS);
  if (!$("talalat-reteg")) {
    var jt = document.querySelector(".jatekter"); if (!jt) return;
    var r = el("div", "talalat-reteg"); r.id = "talalat-reteg"; r.hidden = true;
    r.addEventListener("pointerdown", function () { if (talalatKartya._zar) talalatKartya._zar(); });
    jt.appendChild(r);
  }
}

/* egy szikra SVG-je 0,0 körül (a csillagszilánk-nyelvből) */
function talalatSzikra(arany) {
  if (arany) return '<circle r="9" fill="#ffd24d" opacity="0.55" filter="url(#tk-ragyog)"/>' +
    '<path d="M0 -8 L2.2 -2.2 L8 0 L2.2 2.2 L0 8 L-2.2 2.2 L-8 0 L-2.2 -2.2 Z" fill="#ffe07a" stroke="#f2b026" stroke-width="0.7" stroke-linejoin="round"/>' +
    '<path d="M0 -4 L1 -1 L4 0 L1 1 L0 4 L-1 1 L-4 0 L-1 -1 Z" fill="#fff6d8"/><circle r="1.4" fill="#fff"/>';
  return '<circle r="6" fill="#cfe0f2" opacity="0.28" filter="url(#tk-ragyog)"/>' +
    '<path d="M0 -6.5 L1.7 -1.7 L6.5 0 L1.7 1.7 L0 6.5 L-1.7 1.7 L-6.5 0 L-1.7 -1.7 Z" fill="#d9e6f4" stroke="#a9bdd6" stroke-width="0.6" stroke-linejoin="round"/><circle r="1.1" fill="#fff"/>';
}

/* szikra-kitörés: db szikra a közép körüli ellipszisen, késleltetve pislognak */
function talalatSzikraReteg(w, h, db, arany) {
  var cx = w / 2, cy = h / 2, s = '<svg class="talalat-szikrak" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="xMidYMid meet">';
  for (var i = 0; i < db; i++) {
    var ang = (i / db) * Math.PI * 2 + (i % 2 ? 0.5 : 0);
    var x = cx + Math.cos(ang) * (w * 0.40) * (0.75 + Math.random() * 0.25);
    var y = cy + Math.sin(ang) * (h * 0.40) * (0.75 + Math.random() * 0.25);
    var sk = (0.6 + Math.random() * 0.7).toFixed(2);
    s += '<g class="tk-szikra" style="animation-delay:' + (i * 60) + 'ms" transform="translate(' + x.toFixed(0) + ',' + y.toFixed(0) + ')">' +
      '<g transform="scale(' + sk + ')">' + talalatSzikra(arany) + '</g></g>';
  }
  return s + '</svg>';
}

/* erősebb csengés a ritka találáshoz */
function hangCsillaNagy() {
  beep(1319, 0.10, "triangle", 0, 0.16);
  beep(1760, 0.10, "triangle", 0.09, 0.15);
  beep(2093, 0.12, "triangle", 0.18, 0.14);
  beep(2637, 0.16, "triangle", 0.28, 0.12);
}

/* RITKA: nagy, elugorható kártya (modális fátyollal) */
function talalatKartya(m, kesz) {
  talalatDefsBiztos();
  var reteg = $("talalat-reteg"); if (!reteg) { if (kesz) kesz(); return; }
  var kep = boltThumb({ fajta: "ruha", kulcs: m.kulcs }, m.t);
  reteg.innerHTML =
    '<div class="talalat-fatyol"></div>' +
    talalatSzikraReteg(300, 300, 9, true) +
    '<div class="talalat-kartya ritka">' +
      '<div class="tk-szalag">✦ RITKA</div>' +
      '<div class="tk-fejlec">✨ Találtál egy díszt!</div>' +
      '<div class="tk-kep"><span class="tk-glow"></span>' + kep + '</div>' +
      '<div class="tk-nev">' + kiiras(m.nev) + '</div>' +
      '<div class="tk-sor">Új dísz az odúba! 🔊</div>' +
    '</div>';
  reteg.hidden = false;
  reteg.classList.remove("zaro"); void reteg.offsetWidth; reteg.classList.add("mutat");
  hangCsillaNagy(); mondd(m.nev);
  var zarva = false, t1;
  function zar() {
    if (zarva) return; zarva = true; talalatKartya._zar = null; clearTimeout(t1);
    reteg.classList.remove("mutat"); reteg.classList.add("zaro");
    setTimeout(function () { reteg.hidden = true; reteg.classList.remove("zaro"); reteg.innerHTML = ""; if (kesz) kesz(); }, 260);
  }
  talalatKartya._zar = zar;
  t1 = setTimeout(zar, 1900);
}

/* GYAKORI: halk toast (fenti csík) + felszikrázó, felröppenő tárgy — nem modális */
function talalatToast(m, kesz) {
  talalatDefsBiztos();
  var jt = document.querySelector(".jatekter");
  var kep = boltThumb({ fajta: "ruha", kulcs: m.kulcs }, m.t);
  if (jt) {
    var pukk = el("div", "talalat-pukk");
    pukk.innerHTML = talalatSzikraReteg(160, 160, m.kozepes ? 6 : 4, true) + '<div class="tp-kep">' + kep + '</div>';
    jt.appendChild(pukk);
    requestAnimationFrame(function () { pukk.classList.add("repul"); });
    setTimeout(function () { pukk.remove(); }, 780);
  }
  var e = $("talalt-buborek");
  if (e) {
    e.innerHTML = '<span class="tb-kep">' + kep + '</span><span class="tb-txt">✨ Új holmi: <b>' + kiiras(m.nev) + '</b></span>';
    e.hidden = false;
    clearTimeout(talalatToast._t);
    talalatToast._t = setTimeout(function () { e.hidden = true; e.innerHTML = ""; }, 2400);
  }
  hangCsilla(); mondd(m.nev);
  setTimeout(function () { if (kesz) kesz(); }, 700);
}

/* sor: egyszerre csak egy pillanat (torlódás-védelem, ~15% drop miatt fontos) */
var talalatSor = [], talalatFut = false;
function talalatKovetkezo() {
  if (!talalatSor.length) { talalatFut = false; return; }
  talalatFut = true;
  var m = talalatSor.shift();
  var op = $("kepernyo-jatek").classList.contains("op-mod");   /* 📖 olvasópulton nincs felugró kártya: a bagoly buborékában szól (opBagsor) */
  (m.ritka && !op ? talalatKartya : talalatToast)(m, function () { setTimeout(talalatKovetkezo, 180); });
}
function dropUnnepel(res) {
  if (!res) return;
  if (res.vigasz) { hangCsilla(); bagolyMondat("Minden holmid megvan! +5 ✨"); return; }
  if (!res.talalt) return;
  var rang = (typeof res.rang === "number") ? res.rang : 0;
  talalatSor.push({
    t: res.talalt, nev: res.talalt.nev,
    kulcs: res.kulcs || (res.talalt.id || "").split("-")[0],
    ritka: rang >= 2, kozepes: rang === 1
  });
  if (!talalatFut) talalatKovetkezo();
}

/* — gyűjtemény-könyv: minden bolti tétel, megvan / hiányzik — */
function gyujtBirt(cs, t) {
  if (cs.fajta === "ruha") return !!P().oltozet.van[t.id];
  return !!(P().odu.van[cs.kulcs] && P().odu.van[cs.kulcs][t.id]);
}
function renderGyujtemeny() {
  $("odu-lap-cim").textContent = "📖 Gyűjtemény";
  var host = $("odu-lap-tartalom"); host.innerHTML = "";
  var szakaszok = [
    { cim: "👗 Holmik", csoportok: RUHA_HELY.map(function (h) {
        return { fajta: "ruha", kulcs: h.kulcs, nev: h.nev, tetelek: RUHAK[h.kulcs] || [] }; }) },
    { cim: "🌦 Időjárás", csoportok: [
        { fajta: "ido", kulcs: "napszak", nev: "Napszak", tetelek: ODU_KAT.napszak },
        { fajta: "ido", kulcs: "ido", nev: "Időjárás", tetelek: ODU_KAT.ido }
      ] }
  ];
  var ossz = 0, van = 0;
  szakaszok.forEach(function (sz) { sz.csoportok.forEach(function (cs) { cs.tetelek.forEach(function (t) { ossz++; if (gyujtBirt(cs, t)) van++; }); }); });
  host.appendChild(el("div", "jelveny-osszeg", van + " / " + ossz + " tétel megvan"));
  szakaszok.forEach(function (sz) {
    var blk = el("div", "gyujt-szakasz");
    blk.appendChild(el("div", "gyujt-szakasz-cim", sz.cim));
    var racs = el("div", "gyujt-racs");
    sz.csoportok.forEach(function (cs) {
      cs.tetelek.forEach(function (t) {
        var aktiv = boltAktiv(cs, t);
        var birt = gyujtBirt(cs, t) || aktiv;        /* az aktív alap-tétel is birtokolt */
        var allap = aktiv ? (cs.fajta === "ruha" ? "✓ rajta" : "✓ kint")
          : birt ? (cs.fajta === "ruha" ? "koppints: felveszed" : "koppints: kirakod")
          : (t.ar ? ("✨" + t.ar) : "alap");
        var k = el("div", "gyujt-kartya " + (birt ? "van" : "nincs") + (aktiv ? " rajta" : "") + (birt ? " kattint" : ""));
        k.innerHTML = '<div class="gkep">' + boltThumb(cs, t) + '</div>' +
          '<div class="gnev">' + kiiras(t.nev) + '</div>' +
          '<div class="gallap">' + allap + '</div>';
        if (birt) k.addEventListener("click", function () {
          if (cs.fajta === "ruha") {
            if (aktiv) { oduRuhaVisel(cs.kulcs, null); mondd("Levéve"); }
            else { oduRuhaVisel(cs.kulcs, t.id); mondd("Felvéve"); }
          } else if (!aktiv) { oduBeallit(cs.kulcs, t.id); mondd("Kirakva"); }
          else { hangGomb(); }
          renderGyujtemeny();
        });
        racs.appendChild(k);
      });
    });
    blk.appendChild(racs);
    host.appendChild(blk);
  });
}

/* ── 🧺 A SZEKRÉNY (Térkép mint központ, 3. kör): csak a MÁR MEGVETT holmik, ár nélkül; koppintásra felveszed / leveszed,
   kirakod / elpakolod. A bolt csoportjaiból épül (boltCsoportok + boltBirt + boltAktiv, kert.js), a Kert fül nélkül
   (a kerti tárgyak a kert fészerében várnak). Vásárolni az utcai Csillagboltban lehet — innen nincs gomb oda. ── */
var SZEKRENY_SZAK = { holmik: "👗 Holmik", butorok: "🛋️ Bútorok", diszek: "🎀 Díszek", ido: "🌦 Időjárás", kristaly: "💎 Kristályok" };
function renderSzekreny() {
  $("odu-lap-cim").textContent = "🧺 Szekrény";
  var host = $("odu-lap-tartalom"); host.innerHTML = "";
  host.appendChild(el("div", "jelveny-osszeg", "Ezek a te holmijaid. Koppints rájuk!"));
  var regiFul = ODU_FUL;   /* a boltCsoportok az aktív bolt-fület nézi: fülenként átállítjuk, a végén vissza */
  BOLT_FULEK.forEach(function (f) {
    if (!SZEKRENY_SZAK[f.id]) return;
    ODU_FUL = f.id;
    var racs = el("div", "gyujt-racs"), db = 0;
    boltCsoportok().forEach(function (cs) {
      cs.tetelek.forEach(function (t) {
        var aktiv = boltAktiv(cs, t);
        if (!boltBirt(cs, t) && !aktiv) return;   /* ami még nincs meg, az nincs a szekrényben */
        db++;
        var allap = cs.fajta === "vitrin" ? "a vitrinben"
          : aktiv ? (cs.fajta === "ruha" ? "✓ rajtad · leveszed" : cs.fajta === "kinezet" ? "✓ rajtad" : cs.fajta === "disz" ? "✓ kint · elpakolod" : "✓ kint")
          : (cs.fajta === "ruha" || cs.fajta === "kinezet" ? "koppints: felveszed" : "koppints: kirakod");
        var k = el("div", "gyujt-kartya van" + (aktiv ? " rajta" : "") + " kattint");
        k.innerHTML = '<div class="gkep">' + boltThumb(cs, t) + '</div><div class="gnev">' + kiiras(t.nev) + '</div><div class="gallap">' + allap + '</div>';
        k.addEventListener("click", function () {
          if (cs.fajta === "ruha") { oduRuhaVisel(cs.kulcs, aktiv ? null : t.id); mondd(aktiv ? "Levéve" : "Felvéve"); }
          else if (cs.fajta === "vitrin") { hangGomb(); mondd("Ez a Kincsvitrinben ragyog!"); }
          else if (cs.fajta === "disz" && aktiv) { oduDiszBeallit(cs.kulcs, "nincs"); mondd("Elpakolva"); }
          else if (aktiv) hangGomb();
          else {
            if (cs.fajta === "butor") oduButorBeallit(cs.kulcs, t.id);
            else if (cs.fajta === "disz") oduDiszBeallit(cs.kulcs, t.id);
            else if (cs.fajta === "kinezet") oduKinezetBeallit(cs.kulcs, t.id, false);
            else oduBeallit(cs.kulcs, t.id);
            mondd(cs.fajta === "kinezet" ? "Felvéve" : "Kirakva");
          }
          renderSzekreny();
        });
        racs.appendChild(k);
      });
    });
    var blk = el("div", "gyujt-szakasz");
    blk.appendChild(el("div", "gyujt-szakasz-cim", SZEKRENY_SZAK[f.id]));
    if (db) blk.appendChild(racs);
    else {
      var hol = f.id === "holmik" ? "a Szabóságban" : "a Boltban";   /* 🧵 a holmik a Szabóságban (2026-12-05) */
      var ures = el("div", "szekreny-ures kattint", "Még üres. Ezt " + hol + " veheted meg, az utcán!");
      ures.addEventListener("click", function () { hangGomb(); mondd("Ezt " + hol + " veheted meg, az utcán!"); });
      blk.appendChild(ures);
    }
    host.appendChild(blk);
  });
  ODU_FUL = regiFul;
}

