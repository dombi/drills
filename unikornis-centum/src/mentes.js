/* ============ 4) MENTÉS ============ */
var KULCS = "unikornis_centum_v1";
var mentes;
function alapOdu() { return { napszak: "este", ido: "tiszta", van: { napszak: { este: 1 }, ido: { tiszta: 1 } }, szint: alapButorSzint(), vanButor: {}, disz: {}, vanDisz: {}, vitrin: {} }; }
function alapButorSzint() { return { fal: 1, szonyeg: 1, ablak: 1, fuggony: 1, agy: 1, fuzer: 1, kalyha: 1, polc: 1, asztal: 1 }; }
function alapOltozet() { return { fej: null, nyak: null, hat: null, lab: null, oldal: null, farok: null, van: {} }; }
function alapKinezet(k) { var a = (k && LENYEK[k]) || {}; return { sorenySzin: 0, szemSzin: null, vanSoreny: { 0: 1 }, vanSzem: { "0": 1 }, frizura: a.frizura || "egyenes", szemForma: a.szemForma || "pillas", festek: { soreny: null, farok: null, tincs: null, szarny: null }, lakk: [null, null, null, null], szor: null }; }
function alapKapu() { return { nyitvaEddig: 0, kulcsKesz: {} }; }   /* kapu (pultról állítható; + kulcsSig, darab: {szakasz, n} — engine-logic.js) */
function alapKert() { return { nyitva: 0, trukkok: {}, keszlet: {}, elemek: [] }; }
function alapBank() { return { nap: "", valtva: {}, jegy: {} }; }   /* 🏦 Tündérbank (bank.js): nap+valtva = aznapi beváltások, jegy = pályával szerzett váltások (megmarad) */
function alapSzalon() { return { nyitva: 0, kefek: {}, festekek: {}, lakkok: {}, szorfestekek: {} }; }   /* Fodrászat: nyitva=megvett szalon-belépő; kefek=megvett kefe-képességek (gondor/egyenes) */   /* Kert/udvar: nyitva=1 (2026-10 óta mindenkinek; régen: megvett kertkapu-kulcs), kulcsVissza=a kulcs árát már visszakapta, attolva=a tárgyak egyszer a C2 kert füves partjára kerültek; trukkok=séta-trükkök (2. fázis); keszlet=fészer (megvett, még le nem tett tárgyak, id→db); elemek=lerakott tárgyak [{tip,x,y}] (berendezés, 3. fázis) */
function alapJelvSzam() { return { felmondasOk: 0, beszedFeladat: 0, kuzdottGyozelem: 0, keruloTargy: 0, hibatlanAllomas: 0, vettMar: 0,
  meresAtvalt: 0, meresBecsles: 0, meresKieg: 0, meresSorba: 0, meresKakukk: 0, meresSzoveg: 0, mkTanult: 0 }; }   /* jelvény-feloldás számlálók (10c) */
function alapProfil(k) { return { csillampor: 0, tunderharmat: 0, becenev: "", palyak: {}, naplo: [], jatekMp: 0, odu: alapOdu(), oltozet: alapOltozet(), jelvenyek: {}, streakRekord: 0, dropUres: 0, sorozat: { hossz: 0, utolsoPalya: null }, kinezet: alapKinezet(k), kapu: alapKapu(), kert: alapKert(), szalon: alapSzalon(), bank: alapBank(), jelvSzam: alapJelvSzam(), napok: {}, meresNapok: {}, napiKiemelt: { datum: "", teljesitve: false }, utolsoLiget: "", tenyek: {}, tenyTipus: {}, tenyKert: { v: {} }, gyak: { db: 0, nap: 0 } }; }
function alapMentes() { var pr = {}; LENY_SORREND.forEach(function (k) { pr[k] = profilNormal(alapProfil(k), k); });   /* friss mentésnél is minden ág meglegyen (bemutatva, szerszám…) — különben a térkép összeomlik */ return { verzio: 1, leny: "ragyogas", hang: true, valaszmod: "beszed", profilok: pr,
  ragyogasNulla20260906: 1 }; }   /* friss mentés: az egyszeri 2026-09-06-i Ragyogás-nullázás NEM rá vonatkozik — e nélkül az első újratöltés lenullázta Ragyogás ✨-át, ruháit, odúját (gépi próba, 2026-10-13) */
function ment() { try { localStorage.setItem(KULCS, JSON.stringify(mentes)); } catch (e) { elnyelt("mentes:gepre", e, { piros: 1, tar: 1 }); } felhoMentJelez(); }   /* felhő: no-op, ha nincs belépve */
/* egy profil hiányzó/régi mezőinek pótlása — a localStorage-ból ÉS a felhőből betöltött adatra is fut;
   k = a lény kulcsa (a kinézet alapja a LENYEK sorából: Vihar taréjjal, Éjfény és Vihar határozott szemmel születik) */
/* 🎨 a régi bolti sörényszín (Csillagbolt, Kinézet fül) sörényfesték lett (a producer, 12-06): ami megvolt, az
   ingyen a festékszekrénybe kerül; ami rajta volt, az a sörényre, a farokra és a tincsre (ahol nincs más festék) */
function sorenySzinAtir(p, rajz) {
  var tab = (typeof SORENY_FESTEK !== "undefined" && SORENY_FESTEK[rajz]) || [], k = p.kinezet, i;
  for (i in (k.vanSoreny || {})) if (+i && tab[+i]) p.szalon.festekek[tab[+i]] = 1;
  var most = tab[k.sorenySzin || 0];
  if (most) ["soreny", "farok", "tincs"].forEach(function (r) { if (!k.festek[r]) k.festek[r] = most; });
  k.sorenySzin = 0;
}
function profilNormal(p, k) {
  var alapL = (k && LENYEK[k]) || {};
  if (typeof p.csillampor !== "number") p.csillampor = 0;
  if (typeof p.tunderharmat !== "number") p.tunderharmat = 0;   /* kitartás-valuta (7.2) — új mentésekhez 0-ról */
  if (p.csillampor < 0) p.csillampor = 0; if (p.tunderharmat < 0) p.tunderharmat = 0;   /* a már mínuszba csúszott pénz (két helyen költött ✨) javítása betöltéskor */
  if (!p.palyak) p.palyak = {}; if (!p.naplo) p.naplo = [];
  if (typeof p.jatekMp !== "number") p.jatekMp = 0;
  if (!p.odu) p.odu = alapOdu();
  if (!p.odu.van) p.odu.van = { napszak: {}, ido: {} };
  if (!p.odu.van.napszak) p.odu.van.napszak = {};
  if (!p.odu.van.ido) p.odu.van.ido = {};
  p.odu.van.napszak.este = 1; p.odu.van.ido.tiszta = 1;   /* az alap mindig birtokolt */
  if (!p.odu.napszak) p.odu.napszak = "este";
  if (!p.odu.ido) p.odu.ido = "tiszta";
  if (!p.odu.szint) p.odu.szint = alapButorSzint();
  else { var asz = alapButorSzint(), hk; for (hk in asz) if (typeof p.odu.szint[hk] !== "number") p.odu.szint[hk] = asz[hk]; }
  if (!p.odu.vanButor) p.odu.vanButor = {};
  if (!p.odu.disz) p.odu.disz = {};
  if (!p.odu.vanDisz) p.odu.vanDisz = {};
  if (!p.odu.vitrin) p.odu.vitrin = {};
  if (!p.oltozet) p.oltozet = alapOltozet();
  if (!p.oltozet.van) p.oltozet.van = {};
  ["fej", "nyak", "hat", "lab", "oldal", "farok"].forEach(function (h) { if (p.oltozet[h] === undefined) p.oltozet[h] = null; });
  if (!p.jelvenyek) p.jelvenyek = {};
  if (!p.jelvSzam) p.jelvSzam = alapJelvSzam();
  else { var ajsz = alapJelvSzam(), jk; for (jk in ajsz) if (typeof p.jelvSzam[jk] !== "number") p.jelvSzam[jk] = ajsz[jk]; }
  if (!p.napok) p.napok = {};
  if (!p.lakas || typeof p.lakas !== "object") p.lakas = {};   /* 🍄 16a gyarapodó szoba (belso.js): házanként { lakott, ns, ido, csillan, benezett, keszlet (🍃 a rét legutóbbi levél-négyese) } */
  for (var lk in p.lakas) if (p.lakas[lk] && typeof p.lakas[lk].benezett !== "boolean") p.lakas[lk].benezett = false;   /* 16a kis ajtó: az első átbújás („Nézzünk be!”) megvolt-e */
  if (!p.meresNapok) p.meresNapok = {};             /* mérés-jelvény: Hűséges inas */
  if (typeof p.utolsoLiget !== "string") p.utolsoLiget = "";   /* ligetválasztó: hol járt utoljára (üres = az odú előtt) */
  if (typeof p.streakRekord !== "number") p.streakRekord = 0;
  if (typeof p.dropUres !== "number") p.dropUres = 0;
  p.sorozat = { hossz: 0, utolsoPalya: null };   /* egy leülés = egy sorozat: minden betöltéskor nullázódik (7.1b) */
  nevAtvezet(p);   /* 🏷️ egy unikornisnak egy neve van (becenev.js) */
  if (!p.kinezet) p.kinezet = alapKinezet(k);
  if (typeof p.kinezet.sorenySzin !== "number") p.kinezet.sorenySzin = 0;
  if (!p.kinezet.vanSoreny) p.kinezet.vanSoreny = { 0: 1 };
  if (!p.kinezet.vanSzem) p.kinezet.vanSzem = { "0": 1 };
  if (!p.kinezet.frizura) p.kinezet.frizura = alapL.frizura || "egyenes";   /* FODRÁSZAT */
  if (!p.kinezet.szemForma) p.kinezet.szemForma = alapL.szemForma || "pillas";   /* Unikornis-fajták */
  if (!p.kinezet.festek || typeof p.kinezet.festek !== "object") p.kinezet.festek = {};   /* FODRÁSZAT 2.: részenkénti festék-id */
  ["soreny", "farok", "tincs", "szarny"].forEach(function (r) { if (typeof p.kinezet.festek[r] !== "string") p.kinezet.festek[r] = null; });
  var lk0 = p.kinezet.lakk;   /* FODRÁSZAT 2.: patalakk, patánként (UNI_LABAK sorrend); tömb vagy {2:"id"} alak is jöhet */
  p.kinezet.lakk = [0, 1, 2, 3].map(function (i) { return lk0 && typeof lk0[i] === "string" ? lk0[i] : null; });
  if (typeof p.kinezet.szor !== "string") p.kinezet.szor = null;   /* FODRÁSZAT 2.: szőrfesték-id (ismeretlen id → saját szín) */
  p.kinezet.vanSoreny[0] = 1; p.kinezet.vanSzem["0"] = 1;
  if (!p.kapu) p.kapu = alapKapu();
  if (!p.fejtoro) p.fejtoro = { palyak: {}, vissza: {} };   /* Fejtörő-hegy: pályánként poz/kesz, visszatérő feladatok (id → {nap, db}) */
  if (!p.fejtoro.palyak) p.fejtoro.palyak = {}; if (!p.fejtoro.vissza) p.fejtoro.vissza = {};
  if (typeof p.kapu.nyitvaEddig !== "number") p.kapu.nyitvaEddig = 0;
  if (!p.kapu.kulcsKesz) p.kapu.kulcsKesz = {};
  if (!p.kert) p.kert = alapKert();
  if (typeof p.kert.nyitva !== "number") p.kert.nyitva = 0;
  if (!p.kert.trukkok) p.kert.trukkok = {};
  if (!p.kert.keszlet) p.kert.keszlet = {};      /* fészer: megvett, még le nem tett tárgyak */
  if (!p.kert.elemek) p.kert.elemek = [];        /* lerakott kerti tárgyak */
  if (!p.kert.attolva) {                         /* C2 kert (2026-10): hátul patak + túlpart, a tárgyak csak a füves partra (y ≥ 70 %) kerülhetnek → a régieket egyszer, a sorrendjüket megtartva lejjebb toljuk */
    p.kert.elemek.forEach(function (o) { if (typeof o.y === "number" && o.y < 70) o.y = Math.round(70 + (Math.max(48, o.y) - 48) * 25 / 47); });
    p.kert.attolva = 1;
  }
  if (!p.szalon) p.szalon = alapSzalon();        /* FODRÁSZAT */
  if (typeof p.szalon.nyitva !== "number") p.szalon.nyitva = 0;
  if (!p.szalon.kefek) p.szalon.kefek = {};
  if (!p.szalon.festekek) p.szalon.festekek = {};   /* FODRÁSZAT 2.: megvett festékek { id: 1 } */
  if (!p.szalon.lakkok) p.szalon.lakkok = {};       /* FODRÁSZAT 2.: megvett patalakkok { id: 1 } */
  if (!p.szalon.szorfestekek) p.szalon.szorfestekek = {};   /* FODRÁSZAT 2.: megvett szőrfestékek { id: 1 } */
  if (!p.szalon.tollfestekek) p.szalon.tollfestekek = {};   /* 🪽 megvett szárnyfestékek { id: 1 } */
  sorenySzinAtir(p, alapL.rajz);
  if (!p.bank || typeof p.bank !== "object") p.bank = alapBank();   /* 🏦 TÜNDÉRBANK */
  if (typeof p.bank.nap !== "string") p.bank.nap = "";
  if (!p.bank.valtva) p.bank.valtva = {};
  if (!p.bank.jegy) p.bank.jegy = {};
  if (typeof p.tkNyitva !== "number") p.tkNyitva = 0;   /* ÉGI TÜNEMÉNYKERT: egyszeri feloldás 💧-ért */
  if (!p.tenyek || typeof p.tenyek !== "object") p.tenyek = {};           /* 🌸 tény-motor (teny.js): kulcs → { d, e, n, h, m, fl, ln } */
  if (!p.tenyTipus || typeof p.tenyTipus !== "object") p.tenyTipus = {};   /* 🌸 a 100-as kör típusai, ugyanilyen sorokkal */
  teglaNormal(p);                                  /* 🧱 Paripantisz (tegla.js): P().teglaOssz, P().paripantisz = { ep, nap } */
  tenyKertTar(p);                                  /* 🌷 Tamagocsi-kert (teny.js): P().tenyKert = { v: kulcs → { a, n, g }, loc, bent, mag, meg, … } */
  villamTar(p);                                    /* ⚡ Villámkör (villam.js): P().villam = { rek, nap, rh, napok, un, korok } */
  szerszamTar(p);                                  /* 🧰 szerszám-létrák (szerszam.js): P().szerszam = { t: sz → { h, l, m, mh }, n: napló, li: lift-napló } */
  gyakTar(p);                                      /* 🌱 gondozas.js: P().gyak = { db: gyakorlós napok, nap: az utolsó } */
  visszaTar(p);
  tudasTar(p); kuldTar(p); megfTar(p); fotoTar(p);   /* 📸 P().foto (foto.js) */   /* 🔍 P().mf: napi megfigyelő napló (megf-naplo.js) */                      /* 📒 tudás-napló (tudas.js) + 🐉 sárkány-küldetés (kuldetes.js): P().tud, P().kuld */                                    /* 💌🦄🥚📅 visszahívás (gondozas.js): P().posta, .uni, .leny2, .het */
  if (!p.napiKiemelt) p.napiKiemelt = { datum: "", teljesitve: false };
  nyitasNormal(p);                                 /* 🚪 újonc-menet (nyitas.js): P().uj, ha ezzel az unikornissal kezdett */
  if (!p.bemutatva || typeof p.bemutatva !== "object") p.bemutatva = {};   /* egyszeri bemutató mondatok (ui.js BEMUTATAS): kulcs → 1, ha már elhangzott */
  return p;
}
/* 🛟 olvashatatlan vagy hibás mentés: mielőtt bármi felülírná, a nyers szöveg félre (a helyreallitas.html mutatja); legfeljebb 2 */
function mentesFelre(nyers) {
  var elo = KULCS + "_hibas_", regi = [], i, k;
  try {
    for (i = 0; i < localStorage.length; i++) { k = localStorage.key(i); if (k && k.indexOf(elo) === 0) regi.push(k); }
    regi.sort();
    if (regi.some(function (x) { return localStorage.getItem(x) === nyers; })) return;
    while (regi.length >= 2) localStorage.removeItem(regi.shift());
    localStorage.setItem(elo + new Date().toISOString().slice(0, 23).replace(/[:.]/g, "-"), nyers);
  } catch (e) { elnyelt("mentes:masolat", e, { piros: 1, tar: 1 }); }
}
function betolt() {
  var nyers = null, m = null;
  try { nyers = localStorage.getItem(KULCS); m = JSON.parse(nyers); }
  catch (e) { elnyelt("mentes:olvashatatlan", e, { piros: 1 }); }
  if (!m || typeof m !== "object" || !m.profilok || typeof m.profilok !== "object") {
    if (nyers && nyers !== "null") { mentesFelre(nyers); if (m) elnyelt("mentes:olvashatatlan", "nincs benne profilok", { piros: 1 }); }
    mentes = alapMentes();
    return;
  }
  mentes = m;
  LENY_SORREND.forEach(function (k) {
    try {
      if (!mentes.profilok[k]) mentes.profilok[k] = alapProfil(k);
      profilNormal(mentes.profilok[k], k);
    } catch (e) {                       /* egy hibás unikornis ne vigye el a többit: csak ő indul újra, a régi félretéve */
      mentesFelre(nyers);
      elnyelt("mentes:hibas-unikornis", e, { piros: 1 });
      mentes.profilok[k] = profilNormal(alapProfil(k), k);
    }
  });
  if (mentes.hang == null) mentes.hang = true;
  if (!mentes.valaszmod) mentes.valaszmod = "beszed";
  if (!mentes.ragyogasNulla20260906) {                 /* egyszeri visszaállítás: Ragyogás pont + megvásárolt eszközök nullázása */
    var rg = mentes.profilok.ragyogas;
    if (rg) { rg.csillampor = 0; rg.oltozet = alapOltozet(); rg.odu = alapOdu(); }
    mentes.ragyogasNulla20260906 = 1;
    ment();
  }
}
function P() { return mentes.profilok[mentes.leny]; }

/* ── NAPI KIEMELT PÁLYA ──────────────────────────────────────────────────────
   Naponta 1 pálya kiemelve: +3 💧 extra tündérharmat a teljesítésért (naponta 1×).
   Determinisztikus random: dátum-alapú seed → mindenkinél ugyanaz, frissítéskor stabil. */
function napiKiemeltId() {
  var d = new Date(), ev = d.getFullYear(), ho = d.getMonth(), nap = d.getDate();
  var napSorsz = Math.floor((d - new Date(ev, 0, 0)) / 86400000);
  var jatszhatoIds = [];
  PALYAK.forEach(function (p) { if (!p.hamarosan && !p.konyvtar && !p.probara && !palyaRejtve(p) && nyitasNapiJelolt(p)) jatszhatoIds.push(p.id); });   /* 🚪 újoncnál csak világító helyről */   /* könyvtár: saját kocka-nap rendszere + lakat → nem napi kiemelt */
  if (!jatszhatoIds.length) return null;
  var idx = ((ev * 367 + napSorsz * 13 + ho * 7) & 0x7FFFFFFF) % jatszhatoIds.length;
  return jatszhatoIds[idx];
}
function napiKiemeltMa() { return new Date().toISOString().slice(0, 10); }
function napiKiemeltTeljesitve() {
  var nk = P().napiKiemelt;
  return nk && nk.datum === napiKiemeltMa() && nk.teljesitve;
}
var NAPI_KIEMELT_HARMAT = 3;

/* ── JUTALOM-MOTOR (rendszerterv 7.1a) — egy helyen számol a régi beégetett 2/5/3/20 helyett.
   feladat = 1+szint (2→9) · tipp után helyes = 1 · felmondás = 42 (egy „produkció") ·
   állomás = 3 (állandó) · pálya vége = 10×(szint+1) (20→90). Hibázás sosem von le. */
function palyaSzint(palya) { return (palya && palya.szint) || 1; }
function jutalom(mit, palya) {
  var p = palya || (J && J.palya) || null, sz = palyaSzint(p), alap = 0;
  switch (mit) {
    case "feladat":   alap = sz >= 5 ? 2 : 1; break;   /* H7.1a: 1 ✨ (1–4. szint) · 2 ✨ (5–8) */
    case "tipp":      alap = 1; break;                 /* nem skálázódik – állandó horgony */
    case "felmondas": alap = 9; break;                 /* bontás / szorzótábla felmondása */
    case "allomas":   alap = 1; break;                 /* állomás kész – állandó horgony */
    case "palyavege": alap = 5 * sz; break;            /* 5 × szint (5 → 40) */
  }
  return Math.round(alap * palyaSzorzo(p));            /* producer extra-jutalma (×1,5 / ×2), alapból ×1 */
}
/* a pálya teljes becsült értéke (a „végig ≈ X ✨" kártya-sorhoz, 7.1d) — szorzó/teljes-ösvény nélkül.
   Az effektív tipus/darab az alap-ból öröklődik, ha az állomás nem írja felül. */
function palyaBecsultErtek(palya) {
  var alap = palya.alap || {}, n = palya.allomasok.length, feladatErtek = 0, allo = 0;
  var fDarab = +palyaFelulir(palya.id).darab;       /* producer feladatszáma (4. fázis) — ugyanúgy, mint a nehezsegAlkalmaz */
  for (var i = 1; i < n; i++) {
    var a = palya.allomasok[i], tip = a.tipus || alap.tipus;
    allo++;
    if (tip === "szambontas" || tip === "szorzotabla-felmondas") feladatErtek += jutalom("felmondas", palya);
    else if (alap.tipus === "vasar") feladatErtek += (fDarab >= 1 && fDarab <= 3 ? Math.min(a.darab, 2) : a.darab) * jutalom("feladat", palya);   /* 🧺 vásár (config.js) */
    else feladatErtek += (fDarab >= 1 && fDarab <= 12 ? fDarab : (a.darab || alap.darab || 5)) * jutalom("feladat", palya);
  }
  return feladatErtek + allo * jutalom("allomas", palya) + jutalom("palyavege", palya);
}

