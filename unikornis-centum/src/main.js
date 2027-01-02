/* ============ 11) INDÍTÁS ============ */
receptBekot();   /* 🧱 a receptes pályák háza + ellenőrzés (receptek.js) */
betolt();
felhoIndit(); hibaKuld();   /* 🐞 a betöltés közben jött hibák (hibajelzo.js) */   /* felhő (1. fázis): csak ?felho kapcsolóval él */
document.querySelector(".jatekter").insertAdjacentHTML("beforeend", bagolyRajz("kabala"));
esemenyek();
nyitoIndul();   /* 🚪 nyitókép: az unikornis alszik, a gyerek felébreszti (az újonc az első perccel kezd) — nyitokep.js */
if (FZ_PROBA) fzProbaNyit();   /* 🧪 ?fuzetproba: a közös füzet próbalapja a játék fölött (fuzet.js) */
document.addEventListener("pointerdown", function egyszer() {
  var c = ac(); if (c && c.state === "suspended") c.resume();
  document.removeEventListener("pointerdown", egyszer);
});

/* fejlesztői teszt-fogantyú (éles használatot nem zavar) */
window.UC = {
  ppNyit: ppNyit, ppZar: ppZar, ppNyitva: ppNyitva, ppEpit: ppEpit, ppTar: ppTar, get PP_M() { return PP_M; },   /* 🏛️ PARIPANTISZ */
  uniNev: uniNev, nevSzep: nevSzep, nevAtvezet: nevAtvezet, nevLapNyit: nevLapNyit, nevAd: nevAd, csodaNev: csodaNev,   /* 🏷️ becenev.js */
  terNyit: terNyit, terBetesz: terBetesz, csodaOssz: csodaOssz, csodaAll: csodaAll, csodaReszt: csodaReszt, csodaProba: csodaProba, csodaNott: csodaNott, csodaCsapat: csodaCsapat, csodaKozol: csodaKozol, csodaNev: csodaNev, get CSODA() { return CSODA; }, CSODAK: CSODAK,   /* 🏛️ KÖZÖS TÉR */
  teglaPalyaVege: teglaPalyaVege, teglaVan: teglaVan, teglaSzerez: teglaSzerez, teglaBetesz: teglaBetesz, teglaHatar: teglaHatar, teglaBeallOsszevon: teglaBeallOsszevon, teglaNormal: teglaNormal,   /* 🧱 TÉGLA */
  fotoTar: fotoTar, fotoGepVesz: fotoGepVesz, fotoGombTesz: fotoGombTesz, fotoKereso: fotoKereso, fotoKattan: fotoKattan, fotoLefotoz: fotoLefotoz, fotoPalyaVege: fotoPalyaVege, fotoKepKer: fotoKepKer,
  albumNyit: albumNyit, albumZar: albumZar, albumFelvesz: albumFelvesz, albumGomb: albumGomb, albumLetolt: albumLetolt, get ALB() { return ALB; }, get FOTO_KERESO() { return FOTO_KERESO; },   /* 📸 fotógép + album */
  villamHalmazok: villamHalmazok, villamNyitva: villamNyitva, villamTudott: villamTudott, villamKorEpit: villamKorEpit, villamKov: villamKov, villamRossz: villamRossz,
  villamFeladat: villamFeladat, villamArnyek: villamArnyek, villamKorZar: villamKorZar, villamAllapot: villamAllapot, villamTar: villamTar, villamBeall: villamBeall,   /* ⚡ VILLÁMKÖR (2. kör) */
  tenyKulcs: tenyKulcs, tenyJegyez: tenyJegyez, tenyLepcso: tenyLepcso, tenyEsedekes: tenyEsedekes, tenyValaszt: tenyValaszt,   /* 🌸 TÉNY-MOTOR */
  gyakNap: gyakNap, gyakLep: gyakLep, gyakPalyaVege: gyakPalyaVege, igeny: igeny, meglepetesSor: meglepetesSor, erik: erik,   /* 🌱 GONDOZÁS */
  visszaHir: visszaHir, VISSZA_HIR: VISSZA_HIR, napiHatar: napiHatar, napiMarad: napiMarad, visszaTar: visszaTar, hetAzon: hetAzon, hetPecset: hetPecset, visszaAllapot: visszaAllapot,   /* 💌 VISSZAHÍVÁS (2. kör) */
  lenyTar: lenyTar, lenyPalyaVege: lenyPalyaVege, lenyHirek: lenyHirek, lenyRajz: lenyRajz, lenyPal: lenyPal, lenyOduMod: lenyOduMod, lenyKikeles: lenyKikeles, LENY_NAP: LENY_NAP, KISER: KISER, lenyKiserVan: lenyKiserVan,   /* 🐣 VISSZAHÍVÁS (3. kör): tojás + fióka */
  lenyElroppenes: lenyElroppenes, kalandNyit: kalandNyit, kalandZar: kalandZar, kalandAlbum: kalandAlbum, kalandTar: kalandTar, kalandFelhoJar: kalandFelhoJar, KALAND_TAJ: KALAND_TAJ, get KT() { return KT; }, ktFelhoKatt: ktFelhoKatt, ktHelyKatt: ktHelyKatt, lenyTerkepJel: lenyTerkepJel, lenyKertKopp: lenyKertKopp, lenyKertErkezik: lenyKertErkezik, lenyKertJel: lenyKertJel, hetVegeMutat: hetVegeMutat, hetNagy: hetNagy, hetFuzet: hetFuzet, hetPecset: hetPecset, hetDb: hetDb, get HET_UJ() { return HET_UJ; },   /* 🗺️ kalandtérkép (4. kör) */
  megfTar: megfTar, megfEsemeny: megfEsemeny, megfKepernyo: megfKepernyo, MEGF: MEGF,   /* 🔍 megfigyelő napló (megf-naplo.js) */
  megfigyeles: megfigyeles, megfigyelesJatek: megfigyelesJatek, MEGFIGY: MEGFIGY,   /* 🔍 a jellemzés mondatai (megfigyeles.js) */
  tudasPalyaVege: tudasPalyaVege, tudasMegy: tudasMegy, tudasNapok: tudasNapok, TUDAS: TUDAS, kuldTar: kuldTar, kuldVan: kuldVan, kuldFajtak: kuldFajtak, kuldOsszeallit: kuldOsszeallit, kuldGepiLiget: kuldGepiLiget, kuldUjHelyek: kuldUjHelyek, KULD_LIGET: KULD_LIGET,
  kuldPalyaVege: kuldPalyaVege, kuldKeresOpciok: kuldKeresOpciok, kuldValaszt: kuldValaszt, kuldCsere: kuldCsere, kuldCsereOpciok: kuldCsereOpciok, kuldCsereMutat: kuldCsereMutat, kuldFelrak: kuldFelrak, kuldPecsetes: kuldPecsetes, kuldHirek: kuldHirek, kuldKeresMutat: kuldKeresMutat,
  kuldFelrakJelenet: kuldFelrakJelenet, kuldTablaNagy: kuldTablaNagy, kuldAgyKopp: kuldAgyKopp, kuldKertPalya: kuldKertPalya, kuldLigetJel: kuldLigetJel, kuldKiserDarab: kuldKiserDarab, SH_HOLMI: SH_HOLMI, get SH_ALSZIK() { return SH_ALSZIK; },   /* 🐉 SÁRKÁNY-KÜLDETÉS (1. kör) */
  kuldRuhaValt: kuldRuhaValt, kuldRajta: kuldRajta, kuldOltozo: kuldOltozo, kuldKeszJelenet: kuldKeszJelenet, lenyOduFrissit: lenyOduFrissit, get SH_LADA_NYIT() { return SH_LADA_NYIT; },   /* 👕 (3. kör) */
  saForma: saForma, saPal: saPal, saSarkany: saSarkany, saTest: saTest, saElerheto: saElerheto, saAtvaltozik: saAtvaltozik, saSzinLap: saSzinLap, saRuhaDarab: saRuhaDarab, SA_HOLMI: SA_HOLMI, SA_HOLMI_BY: SA_HOLMI_BY, lenyRegiPal: lenyRegiPal, lenyRepul: lenyRepul, KolyokFig: KolyokFig,   /* 🐉✨ a sárkány varázsalakja */
  lenyNezetRajz: lenyNezetRajz, LENY_HORGONY: LENY_HORGONY, LENY_FORDUL: LENY_FORDUL, lenyFordul: lenyFordul, lenyFelenk: lenyFelenk, lenyPorog: lenyPorog, lenyNezetMutat: lenyNezetMutat, shKolyokRajz: shKolyokRajz, SH_HOLMI_BY: SH_HOLMI_BY, KULD_RESZ: KULD_RESZ,   /* 🐉 kissárkány teste (3. kör): póz-próbapad */
  tenyKertTar: tenyKertTar, tenyKertHajt: tenyKertHajt, tenyKertNyit: tenyKertNyit, tenyViragFazis: tenyViragFazis,   /* 🌷 Tamagocsi-kert */
  tenyKertTovek: tenyKertTovek, tenyKertBelep: tenyKertBelep, tenyKertTavol: tenyKertTavol, tenyKertBesetal: tenyKertBesetal, tenyKertHirek: tenyKertHirek,
  buborek: buborek, buborekZar: buborekZar, odavisz: odavisz, odaviszPalyaHely: odaviszPalyaHely, erkezoTar: erkezoTar, erkezoBe: erkezoBe, erkezoHelyere: erkezoHelyere,   /* 🎁 Kert-ajándék */
  tvkTablaHelyek: tvkTablaHelyek, tvkTablaBub: tvkTablaBub, tvRitkaLocsol: tvRitkaLocsol, tenyKertMeglepKlikk: tenyKertMeglepKlikk, P: P,
  tenyKertErkezik: tenyKertErkezik, tenyKertMeglepetes: tenyKertMeglepetes, tenyKertVar: tenyKertVar, tvkLocsol: tvkLocsol, TVK: TVK,   /* 🌷 gondozás (5. kör) */
  tenyKertRitkaAjandek: tenyKertRitkaAjandek, tenyKertRitkaErik: tenyKertRitkaErik, RITKA_VIRAGOK: RITKA_VIRAGOK, ritkaRajz: ritkaRajz, tvRitkaUltet: tvRitkaUltet,   /* 🌰 ritka mag (6. kör) */
  tenyKertPultSVG: tenyKertPultSVG, TVK: TVK, tvkSzagol: tvkSzagol, tvkKozelZar: tvkKozelZar, tvkMasikAgy: tvkMasikAgy, viragKinezet: viragKinezet, VIRAG_FORMAK: VIRAG_FORMAK,   /* 🌷 Tény-kert (4. kör) */
  tenyKertAllapot: tenyKertAllapot, tenyMind: tenyMind, tenyNap: tenyNap, tenyOraMs: tenyOraMs, TO: TO, tenyBeall: tenyBeall, tenyOsszevon: tenyOsszevon, tenyTabla: tenyTabla,
  tenyPalya: tenyPalya, tenyTablakAktiv: tenyTablakAktiv, tenyHalmaz: tenyHalmaz, tenyKorEpit: tenyKorEpit, tenyFeladat: tenyFeladat, tenyKeretben: tenyKeretben, tenyNehez: tenyNehez,
  tovabbMehetE: tovabbMehetE, irOsztas: irOsztas, irSzorzas: irSzorzas, irOszSzamok: irOszSzamok, irOszInfo: irOszInfo, irOszHibakeres: irOszHibakeres, irTovabbLink: irTovabbLink,   /* ✍️ Garas tornya (gépi próba) */
  szkGeneral: szkGeneral, szkDob: szkDob, szkMegoldasDb: szkMegoldasDb, szkIgaz: szkIgaz, SZK_MESTER: SZK_MESTER, SZK_TART: SZK_TART, szkMesterValt: szkMesterValt, szkValtJo: szkValtJo, szKesz: szKesz,   /* 🧰 SZERSZÁM-LÉTRÁK (2. kör: 📌 KOTOTT) */
  dobAllas: function () { return DOB && dobAllas(); }, dobogoTesz: dobogoTesz, get DOB() { return DOB; }, get NT() { return NT; }, szMutat: szMutat, ntElohiv: ntElohiv, opLapol: opLapol, opBetuAllit: opBetuAllit, get OP() { return OP; },
  SZERSZAMOK: SZERSZAMOK, szerszamTar: szerszamTar, szerszamT: szerszamT, szerszamBeall: szerszamBeall, szerszamOsszevon: szerszamOsszevon, szerszamLatszik: szerszamLatszik,   /* 🧰 SZERSZÁM-LÉTRÁK (1. kör) */
  szerszamFeny: szerszamFeny, szerszamLadaban: szerszamLadaban, szerszamOnalloDb: szerszamOnalloDb, szerszamMesterKov: szerszamMesterKov, szerszamFeladatFriss: szerszamFeladatFriss,
  szerszamKicsiJegyez: szerszamKicsiJegyez, szerszamOsszegzes: szerszamOsszegzes, liftUj: liftUj, liftRossz: liftRossz, liftJo: liftJo, liftSegitseg: liftSegitseg, liftKer: liftKer,
  liftKicsi: liftKicsi, liftVegig: liftVegig, liftNagyKesz: liftNagyKesz, liftMondat: liftMondat, LIFT_TILOS: LIFT_TILOS,
  meresSzamok: meresSzamok, meresLathato: meresLathato, mSzamSzo: mSzamSzo, MR: MR, mkLejatszik: mkLejatszik, mkBemutatoValaszt: mkBemutatoValaszt, mkHibaValaszt: mkHibaValaszt, mkBezar: mkBezar, MKJ: MKJ, MK_KIEG: MK_KIEG, MK_KUL: MK_KUL, mkKulAdat: mkKulAdat, mkKiegDarabok: mkKiegDarabok, FPM_BLN: FPM_BLN, fpmBemutatoAdat: fpmBemutatoAdat, fpmHibaAdat: fpmHibaAdat, fpmElottKell: fpmElottKell,   /* MÉRÉS-LIGETEK */
  EK_GEN: EK_GEN, ekPalyaVege: ekPalyaVege, ekLakat: ekLakat, ekKiejt: ekKiejt, SZARNYAK: SZARNYAK,   /* 📚 BAGOLYKÖNYVTÁR */
  mvAll: mvAll, mvValaszt: mvValaszt, mvVan: mvVan, segMesterValt: segMesterValt, szkMester: szkMester, mvEsedekes: mvEsedekes, mvJatekVege: mvJatekVege, mvKiallt: mvKiallt, polcMesterD: polcMesterD, mvMeghivas: mvMeghivas, mvVarJel: mvVarJel, bktVarNagy: bktVarNagy, szerszamBeall: szerszamBeall,   /* 🏅 MESTERPRÓBA-VÁLTOZATOK */
  PM_KERET: PM_KERET, pmKesz: pmKesz, POLC_MESTER: POLC_MESTER, POLC_REND: POLC_REND, polcPotty: polcPotty, polcMesterFeladat: polcMesterFeladat, polcAllapot: polcAllapot, szerszamTar: szerszamTar, ekKockaLista: ekKockaLista, FT: FT, bktTerem: bktTerem, bktVarNagy: bktVarNagy, bktMesterKapu: bktMesterKapu,   /* 📚 OLVASÓ-POLC */
  VS_GEN: VS_GEN, VSM: VSM, vsPalyaVege: vsPalyaVege, vsTovabbNyom: vsTovabbNyom, FIGURA: FIGURA, figuraSVG: figuraSVG, figArc: figArc,   /* 🧺 TÜNDÉRVÁSÁR */
  ekAllapot: ekAllapot, ekMesterAllapot: ekMesterAllapot, ekMesterKatt: ekMesterKatt, ekKockaLista: ekKockaLista, ekKockavarNagySVG: ekKockavarNagySVG,
  ekStabil: ekStabil, EK_MOZGO: EK_MOZGO, EK_KOCKA_DEF: EK_KOCKA_DEF, ekElottKell: ekElottKell, ekValaszMondat: ekValaszMondat, felulirSzamol: felulirSzamol,   /* 🏅 MESTERPRÓBA (5b) */
  get TK() { return TK; }, tkKapu: tkKapu, tkBelep: tkBelep, tkKilep: tkKilep, tkNap: tkNap, tkNev: tkNev, tkDiszekJott: tkDiszekJott,   /* ÉGI TÜNEMÉNYKERT */
  get FELHO() { return FELHO; }, ment: ment, felhoKilep: felhoKilep, hatizsakOlvas: hatizsakOlvas, felhoCsendesBelep: felhoCsendesBelep,   /* 📴 offline 3. kör */
  tkGesztusIndit: tkGesztusIndit, tkGesztusJott: tkGesztusJott, tkPacsiIndit: tkPacsiIndit, tkMasikJott: tkMasikJott, tkGesztussor: tkGesztussor,
  tkDiszLerak: tkDiszLerak, tkTalcaValt: tkTalcaValt, tkDiszKintSajat: tkDiszKintSajat, tkDiszZsak: tkDiszZsak, tkValtozott: tkValtozott, tkVisszaJott: tkVisszaJott,
  get J() { return J; }, get mentes() { return mentes; },
  get JL() { return JL; }, taLakas: taLakas, taLakott: taLakott, taFel: taFel, TA_HAZ: TA_HAZ, bhVege: bhVege, zgKozelit: zgKozelit, jlRajz: jlRajz,   /* 🪟 tetőablakos házak (tetoablak.js, 12-12) */
  BELSO: BELSO, blLakas: blLakas, blSzobaIdx: blSzobaIdx, blToldalek: blToldalek, belsoElore: belsoElore, get BL() { return BL; },   /* 🍄 16a ház belseje: próba-fogantyúk (belso.js) */
  ertekel: ertekel, felmondErtekel: felmondErtekel, bontasFelmondOk: bontasFelmondOk,
  bontasEloFogyaszt: bontasEloFogyaszt, szorzoEloFogyaszt: szorzoEloFogyaszt, palyaInditas: palyaInditas,
  kovAllomas: kovAllomas, ujFeladat: ujFeladat, bontasLepesNyit: bontasLepesNyit, felmondHangVissza: felmondHangVissza,
  kapuAllapot: kapuAllapot, kapuNyitva: kapuNyitva, kapuKulcsTeljesult: kapuKulcsTeljesult,
  kapuKulcsok: kapuKulcsok, palyaZarva: palyaZarva, palyaElfogyott: palyaElfogyott, palyaVege: palyaVege,
  KISZALLO: KISZALLO, DOBOHANG: DOBOHANG, KINHANG: KINHANG, SZAMJEGY: SZAMJEGY, eletkorMind: ELETKOR.mind, mvMind: mvMind, mvJoMuvelet: mvJoMuvelet, mvErtek: mvErtek, GEN: GEN, szamokKinyer: szamokKinyer, szo: szo,
  oduNyit: oduNyit, egNyit: egNyit, egZar: egZar, egFelnez: egFelnez, egAtkoltozes: egAtkoltozes, egAllapot: egAllapot, egHozasIndul: egHozasIndul, egVanUj: egVanUj, get EG_NYITVA() { return EG_NYITVA; },   /* 🌌 odú-ég */
  ODU_KAT: ODU_KAT, unikornisSVG: unikornisSVG, LENYEK: LENYEK,
  ufUnikornisSVG: ufUnikornisSVG, ufNezetArt: ufNezetArt, fantasyNyitva: fantasyNyitva, ufTukorNyit: ufTukorNyit, ufAtvaltozik: ufAtvaltozik, UF_POZ: UF_POZ, fantasyRek: fantasyRek, fantasySzabaly: fantasySzabaly, fantasySzept: fantasySzept, ufAjandekJelenet: ufAjandekJelenet, ufLoValaszt: ufLoValaszt, fantasyOduNyit: fantasyOduNyit, ufKin: ufKin, ufUtcaFodraszKoppint: ufUtcaFodraszKoppint, ufUtcaLatszik: ufUtcaLatszik, szalonSzem: szalonSzem,   /* 🦄 varázsalak (fantasy.js) */
  ufOlt: ufOlt, UF_HOLMIK: UF_HOLMIK, ufKolcson: ufKolcson, ufKolcsonLap: ufKolcsonLap, ufKolcsonAd: ufKolcsonAd, ufKolcsonVissza: ufKolcsonVissza, ufUtcaOltozoKoppint: ufUtcaOltozoKoppint, szabKoppint: szabKoppint,   /* 🎁 4. kör (fantasy-holmik.js) */
  oduVesz: function (kat, id) { var t = null; ODU_KAT[kat].forEach(function (x) { if (x.id === id) t = x; }); if (t) oduVesz(kat, t); },
  oduBeallit: oduBeallit, RUHAK: RUHAK,
  oduRuhaVesz: function (kulcs, id) { var t = null; (RUHAK[kulcs] || []).forEach(function (x) { if (x.id === id) t = x; }); if (t) oduRuhaVesz({ kulcs: kulcs }, t); },
  oduRuhaVisel: oduRuhaVisel,
  anchorViz: anchorViz, ANCHOR_ZONAK: ANCHOR_ZONAK,
  get FB() { return FB; },
  bontasEloStart: bontasEloStart, bontasEloBotlas: bontasEloBotlas, bontasEloVege: bontasEloVege,
  bontasEloChunk: bontasEloChunk,
  JELVENYEK: JELVENYEK, jelvenyEllenoriz: jelvenyEllenoriz, dropProbal: dropProbal, dropUnnepel: dropUnnepel,
  renderJelveny: renderJelveny, renderGyujtemeny: renderGyujtemeny,
  jutalom: jutalom, palyaBecsultErtek: palyaBecsultErtek, renderFomenu: renderFomenu, ligetbeLep: ligetbeLep,
  PALYAK: PALYAK,
  ODU_BUTOR: ODU_BUTOR,
  oduButorVesz: function (hely, id) { var t = null; (ODU_BUTOR[hely] || []).forEach(function (x) { if (x.id === id) t = x; }); if (t) oduButorVesz(hely, t); },
  oduButorBeallit: oduButorBeallit, oduSVG: function () { return oduSVG(mentes.leny, P().odu); },
  DISZ_TARGY: DISZ_TARGY, DISZ_ZONA: DISZ_ZONA,
  oduDiszVesz: function (id) {
    if (id === "extrafuzer") { oduDiszVesz("mennyezet", { id: id, ar: 30 }); return; }
    var d = DISZ_TARGY[id]; if (d) oduDiszVesz(d.hova, { id: id, ar: d.ar });
  },
  oduDiszBeallit: oduDiszBeallit,
  SORENY_SZIN: SORENY_SZIN, SZEM_SZIN: SZEM_SZIN,
  oduKinezetVesz: oduKinezetVesz, oduKinezetBeallit: oduKinezetBeallit,
  KRISTALY: KRISTALY, oduPanelNyit: oduPanelNyit,
  oduVitrinVesz: function (id) { var t = null; KRISTALY.forEach(function (x) { if (x.id === id) t = x; }); if (t) oduVitrinVesz(t); },
  KERT_BOLT: KERT_BOLT, kertNyit: kertNyit, renderKert: renderKert, kertSetal: kertSetal,
  kertTrukkJatszik: kertTrukkJatszik, kertTrukkGomb: kertTrukkGomb, kertUl: kertUl, kertAll: kertAll,
  OSV: OSV, OSV_KERULO: OSV_KERULO, osvenyAllomasra: osvenyAllomasra, osvenyKerulo: osvenyKerulo, osvenyOduba: osvenyOduba, osvenyOrom: osvenyOrom, keruloUt: keruloUt,
  uniPorog: uniPorog, uniFordul: uniFordul, uniNezoAdat: uniNezoAdat, UNI_FORDUL: UNI_FORDUL, forgatoSzinek: forgatoSzinek, unikornisNezetArt: unikornisNezetArt, UNI_SZIN: UNI_SZIN,
  kertAgyKoppint: kertAgyKoppint,
  dz: { DOLGOZATOK: DOLGOZATOK, hol: dzHol, steg: dzStegKioszt, kor: dzLakatKor, utan: dzPostaKertUtan, kozel: renderKozelkep, L: fomenuLigetek, HELYEK: HELYEK, kikoto: function () { return DZ_KIKOTO; } },   /* 🛶 Posta-kert (dolgozatok.js) — próbához */
  szol: { SZOL: SZOL, UJ: SZOL_UJ, PALYA: SZOL_PALYA, HELY: SZOL_HELY, GYUJT: SZOL_GYUJT, OSZTALY: SZOL_OSZTALY, KIHAGY: SZOL_KIHAGY, tar: szolTar, osztaly: szolOsztaly, valaszt: szolValaszt, haz: szolHaz, hazPalya: szolHazPalya, kell: szolPalyaKell, ujE: szolUjE, napi: szolNapi, vege: szolPalyaVege, mutat: szolMutat, erkezik: szolErkezik, konyvtar: szolKonyvtar },   /* 🦄 az unikornis szól (szol.js) */
  VISSZA: VISSZA, visszaUgrik: visszaUgrik, terkepNyit: terkepNyit, terkepHol: function () { return TERKEP_HOL; }, terkepAll: function () { return LIGET_M && LIGET_M.all; }, vilagM: function () { return VILAG_M; }, helySetalPont: helySetalPont, helyUtvonal: helyUtvonal, vilagKoppint: vilagKoppint, BEMUTATAS: BEMUTATAS, bemutat: bemutat,   /* TÉRKÉP MINT KÖZPONT */
  renderSzekreny: renderSzekreny, utcaBoltNyit: utcaBoltNyit, renderUtca: renderUtca,   /* 3. kör: Szekrény + Bolt az utcán */
  szabosagNyit: szabosagNyit, KAR_SZETT: KAR_SZETT, karKoppint: karKoppint, egiSzett: egiSzett, NEZET_DISZ: NEZET_DISZ, EGI_RUHA: EGI_RUHA, szalonSVG: szalonSVG,           /* 🧵 SZABÓSÁG */
  utcaNyit: utcaNyit, szalonNyit: szalonNyit, szalonKefe: szalonKefe, szalonTegely: szalonTegely, szalonFestekVesz: szalonFestekVesz, szalonFest: szalonFest, FESTEKEK: FESTEKEK, szalonLakk: szalonLakk, szalonLakkoz: szalonLakkoz, LAKKOK: LAKKOK, szalonSzor: szalonSzor, szalonSzorFest: szalonSzorFest, SZORFESTEKEK: SZORFESTEKEK, jelKozel: jelKozel,           /* FODRÁSZAT */
  bankNyit: bankNyit, bankValtoKoppint: bankValtoKoppint, bankValt: bankValt, bankAllapot: bankAllapot, bankZarva: bankZarva, bankPalyaKesz: bankPalyaKesz, bankPalyaNyit: bankPalyaNyit,
  bankOsszevon: bankOsszevon, VALTASOK: VALTASOK, VALUTAK: VALUTAK, FELULIR: FELULIR, utcaMod: utcaMod,   /* 🏦 TÜNDÉRBANK */
  frizuraGondorArt: frizuraGondorArt,
  kertNyihog: kertNyihog, kertLepesHang: kertLepesHang,           /* kerti hangok (teszt/diagnosztika) */
  kertHangBufferek: function () { return KERT_BUF; }, kertLepesSzol: function () { return !!KERT_LEPES; },
  oduKertVesz: function (id) { var t = null; KERT_BOLT.forEach(function (x) { if (x.id === id) t = x; }); if (t) oduKertVesz(t); },
  napiKiemeltId: napiKiemeltId, napiKiemeltTeljesitve: napiKiemeltTeljesitve,
  /* producer-felülírások (4. fázis) — teszthez felhő nélkül is beállítható */
  get FELULIR() { return FELULIR; }, felulirOsszevon: felulirOsszevon,
  nyitasMenet: nyitasMenet, nyitasNap: nyitasNap, nyitasLiget: nyitasLiget, nyitasFrissit: nyitasFrissit, nyitasPalyaAlszik: nyitasPalyaAlszik, nyitasPalyaVilagit: nyitasPalyaVilagit,
  nyitasIndit: nyitasIndit, nyitasRovidElso: nyitasRovidElso, nyitasBoltFulek: nyitasBoltFulek, NYITAS_ELSO_LIGET: NYITAS_ELSO_LIGET,
  NYITO: NYITO, EP: function () { return EP; }, nyitoIndul: nyitoIndul, nyitoRajzol: nyitoRajzol, legeloNyit: legeloNyit, legeloBelepo: legeloBelepo, legeloFelho: legeloFelho, LEGELO: LEGELO, FELHO: FELHO, nyitoFrissit: nyitoFrissit, elsoPercKell: elsoPercKell, elsoPercIndit: elsoPercIndit, epNevTisztit: epNevTisztit, boltFulek: boltFulek, boltCsoportok: boltCsoportok, belepoMutat: belepoMutat,   /* 🚪 nyitókép + első perc (nyitokep.js) */
  nyitasEbren: nyitasEbren, nyitasHely: nyitasHely, nyitasHarmatRejtett: nyitasHarmatRejtett, nyitasSarkanyNap: nyitasSarkanyNap, nyitasBemutatKell: nyitasBemutatKell, nyitasEsemeny: nyitasEsemeny, nyitasPultAllapot: nyitasPultAllapot, NYITAS_OSZTALY: NYITAS_OSZTALY, NYITAS_NAPOK: NYITAS_NAPOK,   /* 🚪 ÚJONC-MENET (nyitas.js) */
  ligetOsszegzo: ligetOsszegzo, fomenuLigetek: fomenuLigetek,
  /* 🏪 Piactér 2. kör (láthatatlan közös alap): a gépi próba ⑩ piac-őre ezekkel gyárt és ellenőriz */
  TALLER: TALLER, boltBeall: boltBeall, tallerOsszeg: tallerOsszeg, tallerLegkevesebb: tallerLegkevesebb, tallerUgyanaz: tallerUgyanaz, tallerBevalt: tallerBevalt, tallerFelvalt: tallerFelvalt,
  boltFizet: boltFizet, boltFizetEll: boltFizetEll, VISSZA_FOK: VISSZA_FOK, boltVissza: boltVissza, boltVisszaEll: boltVisszaEll,
  ROKA_HIBA: ROKA_HIBA, rokaBlokk: rokaBlokk, rokaSor: rokaSor, rokaPecsetEll: rokaPecsetEll, rokaJegyez: rokaJegyez, kerekTizes: kerekTizes,
  rokonLetra: rokonLetra, rokonSegit: rokonSegit, szamCsalad: szamCsalad, csaladokSzama: csaladokSzama, csaladAblakEll: csaladAblakEll, varazsGep: varazsGep,
  HE_SZIN: HE_SZIN, heHely: heHely,
  /* 🏪 Piactér 3. kör: a bolt képe, a Piactér, a lakók (a gépi próba és a böngészős teszt ezekkel hajt) */
  bk: function () { return BK; }, bkKatt: bkKatt, bkGombKatt: bkGombKatt, bkTarca: bkTarca, bkAllomasok: bkAllomasok, piacHazLepes: piacHazLepes,
  Lako: Lako, LAKOK: function () { return LAKOK; }, uniPult: uniPult, szarvVarazs: szarvVarazs, tallerBelso: tallerBelso,
  NYITAS_PALYA_UTAN: NYITAS_PALYA_UTAN,
  /* 🪜 Pálya-hely B kör: a Rokon-létra képe és gyártója (a gépi próba és a böngészős teszt ezekkel hajt) */
  jl: function () { return JL; }, JELENETEK: JELENETEK, RECEPTEK: RECEPTEK, csaladKosarak: csaladKosarak, csaladBol: csaladBol,   /* 🎬 jelenet-motor + 🏡 Számcsalád */
  becslesEll: becslesEll, becslesOsszeg: becslesOsszeg, zsArak: zsArak, zsMaszat: zsMaszat, zsEleg: zsEleg, zsValassz: zsValassz, zsBlokk: zsBlokk, ZS_TRUKK: ZS_TRUKK, zsApro: zsApro, zsKasszaAd: zsKasszaAd, zsFizetesek: zsFizetesek, rokaHibaz: rokaHibaz,   /* 🦊 Zsivány zsibvására (zsib.js) */
  fpEgyforma: fpEgyforma, fpPontos: fpPontos, fpJok: fpJok, fpLehet: fpLehet, fpOkIgaz: fpOkIgaz, fpEnnyi: fpEnnyi, fpBln: fpBln, fpAllitErt: fpAllitErt, FP_OKOK: FP_OKOK, PC_TARGY: PC_TARGY,   /* 💰 Fizess pontosan (fizess.js) + a stand közelképe, a tárgy a bejárat (piac.js) */
  rokonLetraMenet: rokonLetraMenet, rokonSajatEll: rokonSajatEll, PIAC_HAZAK: PIAC_HAZAK,
  felulirBeallit: function (egyeni, csoportok, egyeniP, csoportP, egyeniOrak, csoportOrak) { FELULIR.egyeni = egyeni || {}; FELULIR.csoportok = csoportok || {}; FELULIR.egyeniP = egyeniP || {}; FELULIR.csoportP = csoportP || {}; FELULIR.egyeniOrak = egyeniOrak == null ? null : egyeniOrak; FELULIR.csoportOrak = csoportOrak || {}; felulirSzamol(); },
  egyeniPalyak: egyeniPalyak, palyaKeres: palyaKeres, palyaInditas: palyaInditas,
  palyaRejtve: palyaRejtve, palyaAjanlott: palyaAjanlott, palyaSzorzo: palyaSzorzo,
  nehezsegAlkalmaz: nehezsegAlkalmaz,
  /* Fejtörő-hegy — teszthez felhő nélkül is: UC.fejtoroBetoltHelyi(json) */
  get FT() { return FT; }, get FTJ() { return FTJ; }, fejtoroBetoltHelyi: fejtoroBetoltHelyi, fejtoroInditas: fejtoroInditas,
  fejtoroPalyak: fejtoroPalyak, ftValasz: ftValasz, ftSegit: ftSegit, ftMa: ftMa,
  palyaAllomasok: function (id) { var pa = palyaKeres(id); return nehezsegAlkalmaz(pa, pa.allomasok.map(function (a) { var o = {}, k; for (k in pa.alap) o[k] = pa.alap[k]; for (k in a) o[k] = a[k]; return o; })); }
};

