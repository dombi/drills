/* ═════════════════ 1c) 🐴 HELY-TÁBLÁK: a világkép (Thinking horses) és a közelképek adatai ═════════════════
   Terv: terv/vilagkep-rendszerterv.html 3. pont (✅ jóváhagyva 2026-11-23). A KÓD CSAK EZT A TÁBLÁT OLVASSA (hely.js):
   rajz-csere = új képfájlok + legfeljebb a koordináták igazítása. Minden szám ARÁNY (0–1) a kép szélességéhez / magasságához.
     helyek[i] = { id, x, y (talppont), w, h (a koppintható téglalap = a ráközelítés célja), all (ide sétál az unikornis),
                   jel (állapotjel-horgony), kep (a rajz), cel (hová visz),
                   palyak (a jel-összegzéshez), telefon (2. elrendezés, később) }
     cel: { kepernyo: "odu" | "kert" | "utca" } · { regio: "osszeado" } · { kozelkep: "kezmuvesek" } · { kod: true } (ködben, nem nyílik)
          · { palyak: ["tuske-bolt"] } (3. kör: a ház = a pálya) · { palyak: [a, b] } (2–4 pálya: a ház TÁRGY-NÉZETE, a tárgy a bejárat;
            a tárgyak rajza és téglalapja ma: PC_TARGY[hely-id], piac.js). Pálya után ebbe a közelképbe, a ház elé tér vissza.
     rk: a ház saját nagysága (a köd és az újonc-fény mérete; az ideiglenes JS-rajzé is), ha eltér a tábla jk-jától
     utak: [A, B, [töréspontok]] — A, B hely-id vagy útkereszteződés (pontok); ezen sétál az unikornis (patakon csak a hídon)
     jarhato: sokszögek — szabad séta: ide koppintva odamegy; máshová koppintva a legközelebbi járható pontig
     diszlet: koppintható apróság, jutalom nélkül (mozdul + mondat) · fájlnál: kep + doboz, reszek: [[fájl, doboz, osztály], …] fölé rajzolva
   2. KÖR (2026-11-23): a rajz FÁJLOKBAN él (kep.mappa): rétegek (eg, tavoli, kozep, eloter, mozgo) + helyenként
   <kep>-epul / -kesz / -viragos (+ felveteli-kod). doboz = a hely képének helye [x, y, w, h] (arány). A helyek még a MAI
   ligetekbe / Piactérre visznek (biztonsági háló). Rajz-csere: új fájlok + kep.v emelése (+ sw.js lista, ha új fájlnév).
   kep.kifestve (px): a rétegfájlok (eg, tavoli, kozep, eloter, mozgo) ennyit fednek; a helyek koordinátái a 0–1 tartományban maradnak. */
var VILAG_NEV = "Thinking horses";   /* a játék és a táj neve (a gyerek ezt látja; kiejtés: KIEJTES, audio.js) */
var HELY_HATAR = { taj: 16, kozelkep: 8, targy: 4 };   /* több hely a táblában = az őrszem (helyOrszem) a konzolba ír · 12-14: taj 14 → 16, TUDATOSAN:
                                                          a 15. a Paripantiszé, a 16. a Visszhang-barlang (terv/barlangvilag-tervlap.html 4. pont) */
var HELYEK = {};
HELYEK.vilag = {
  nev: VILAG_NEV,
  kep: { w: 1600, h: 900, zona: [0.05, 0.05, 0.90, 0.90], hatter: "vilag", mappa: "kepek/vilag/", v: "20261227-1",
         kifestve: [-560, -160, 2720, 1220] },   /* a rajz vektoros: 1600×900 is éles nagyításkor · kifestve: a rétegek a széleken túl is rajzolnak
            (px, [x, y, w, h]; 21:9-től 4:3-ig fed) — a nézet ezen belül marad, így nincs üres sáv (2026-11-24) */
  retegek: ["eg", "tavoli", "kozep"], mozgo: "mozgo", eloter: "eloter",   /* alulról felfelé: rétegek · mozgó (alsó) · díszlet · helyek · mozgó (felső) · unikornis · előtér */
  uni: 0.62, jk: 1.25,   /* az unikornis és a (mai) jelképek mérete a kép egységében */
  pontok: { hid: [0.318, 0.86], tisztas: [0.20, 0.82], kut: [0.47, 0.66] },   /* útkereszteződések (nem koppinthatók) */
  patak: [[0.15, 0.36], [0.19, 0.50], [0.215, 0.62], [0.24, 0.70], [0.30, 0.78], [0.32, 0.88], [0.322, 1.0]],   /* ideiglenes rajzhoz */
  helyek: [
    { id: "odu",           x: 0.11, y: 0.92, w: 0.08, h: 0.15, all: [0.155, 0.935], jel: [0.11, 0.73], kep: "odu", doboz: [0.0575, 0.7222, 0.1050, 0.2200],      cel: { kepernyo: "odu" } },
    { id: "kert",          x: 0.21, y: 0.92, w: 0.09, h: 0.13, all: [0.255, 0.94],  jel: [0.21, 0.84], kep: "kert", doboz: [0.1688, 0.8356, 0.0825, 0.1067],     cel: { kepernyo: "kert" } },
    { id: "postafa",       x: 0.274, y: 0.955, w: 0.085, h: 0.18, all: [0.25, 0.955], jel: [0.27, 0.772], kep: "postafa", doboz: [0.2313, 0.7778, 0.0825, 0.1822], cel: { kozelkep: "postafa" } },   /* 7. kör (2026-11-26): saját közelkép; palyak: postafaKioszt tölti; táj-kép: taj_postafa */
    { id: "erdoszel",      x: 0.10, y: 0.76, w: 0.08, h: 0.16, all: [0.158, 0.78], jel: [0.10, 0.64], kep: "erdoszel", doboz: [0.0550, 0.6356, 0.1075, 0.1178], cel: { kozelkep: "erdoszel" },   /* 5. kör (2026-11-24): saját közelkép; táj-kép: taj_erdoszel */
      palyak: ["bontas-felmondas", "oszkiv-10", "oszkiv-20", "bujocska-ret"] },
    { id: "utca",          x: 0.37, y: 0.78, w: 0.07, h: 0.15, all: [0.41, 0.795], jel: [0.37, 0.665], kep: "utca", doboz: [0.3250, 0.6622, 0.0988, 0.1333],     cel: { kepernyo: "utca" } },
    { id: "ter",           x: 0.514, y: 0.805, w: 0.14, h: 0.18, all: [0.61, 0.82], jel: [0.514, 0.61], kep: "ter", doboz: [0.4375, 0.6222, 0.1537, 0.2022],    cel: { kozelkep: "ter" },   /* táj-kép 2026-11-24: a Nagyfa tér kicsinyített mása (terv/kozelkep-export.py taj_ter) */
      palyak: ["tuske-bolt", "zsibvasar", "fizess-pontosan", "szalag-eloszoba", "vasar-3", "vasar-3d", "kiszallo"] },
    { id: "osszeado-utca", x: 0.70, y: 0.71, w: 0.15, h: 0.26, all: [0.78, 0.725], jel: [0.70, 0.42], kep: "osszeado-utca", doboz: [0.6031, 0.4356, 0.1850, 0.2800], cel: { kozelkep: "osszeado-utca" },   /* 5. kör (2026-11-24): végleges közelkép; táj-kép: taj_osszeado_utca, 11-25 óta 1,7-szeres (alig látszott), a házai magukban is 1,6-szorosak (még mindig elveszett); a megálló a jobb oldalán */
      palyak: ["rokon-letra", "szamcsalad", "tizesek", "aprok", "lepegeto", "atlepo", "szazas-bujocska", "erdo-melye", "erdo-szive"] },
    { id: "dallam-ter",    x: 0.872, y: 0.765, w: 0.13, h: 0.29, all: [0.795, 0.76], jel: [0.866, 0.49], kep: "dallam-ter", doboz: [0.8025, 0.4778, 0.1388, 0.2933], cel: { kozelkep: "dallam-ter" },   /* 6. kör (2026-11-25): saját közelkép; táj-kép: taj_dallam_ter (222×264 px; 11-25: a házak 1,7-szeresek, a harangláb 1,15-szörös — elveszett a tájon) */
      palyak: ["szorzo-dallam", "egy-szam", "osztas-100", "holdfeny-bujocska", "mi-maradt", "vegyes-szorzo", "csengos-lugas"] },
    { id: "kezmuvesek",    x: 0.28, y: 0.655, w: 0.125, h: 0.11, all: [0.348, 0.668], jel: [0.285, 0.545], kep: "kezmuvesek", doboz: [0.2112, 0.5311, 0.1313, 0.1333], cel: { kozelkep: "kezmuvesek" } },   /* táj-kép 2026-11-24: a mini utca kicsinyített mása (terv/kozelkep-export.py taj_kezmuvesek) */
    { id: "domboldal",     x: 0.40, y: 0.50, w: 0.10, h: 0.13, all: [0.485, 0.468], jel: [0.385, 0.35], kep: "domboldal", doboz: [0.3475, 0.3622, 0.1075, 0.1511],  cel: { kozelkep: "domboldal" },   /* táj-kép 2026-11-24: szerpentin, Garas tornya, Jósda, Déli vásár (taj_domboldal) */
      palyak: ["vasar-4", "irasbeli-szorzas", "irasbeli-osztas", "josda-eloszoba", "josda-1em"] },
    { id: "konyvtar",      x: 0.63, y: 0.40, w: 0.06, h: 0.17, all: [0.67, 0.415], jel: [0.63, 0.22], kep: "konyvtar", doboz: [0.5938, 0.2111, 0.0725, 0.2022], cel: { regio: "konyvtar" } },
    { id: "fejtoro",       x: 0.78, y: 0.26, w: 0.12, h: 0.18, all: [0.72, 0.275], jel: [0.735, 0.17], kep: "fejtoro", doboz: [0.74125, 0.03333, 0.07, 0.26667], cel: { kozelkep: "fejtoro-volgy", atmenet: "hasadek" } },   /* 🏔️ 12-18: hasadék a hegyen, mögötte a völgy (volgy.js; terv/kastely-export.py) */
    { id: "felveteli",     x: 0.911, y: 0.286, w: 0.068, h: 0.12, all: [0.8775, 0.27], jel: [0.911, 0.18], kep: "felveteli", doboz: [0.8231, 0.1347, 0.2178, 0.2078], cel: { kod: true } },   /* 12-27: lejjebb és 0,85-szörös, a felső sáv ne takarja (a gerince: tavoli.svg, mozgo.svg; terv/vilagkep-export.py felv_hely) */
    /* 🔮 Visszhang-barlang (Barlangvilág, 1. kód-kör 12-14; terv: terv/barlangvilag-tervlap.html, rajzterv ✅ 1–3 A): a mai barlang-ígéret helyén.
       kapu: amíg zárva (HELY_KAPU.barlang, barlang.js: a barlang egy pályája sem látszik a pulton — B3), a hely NINCS (h.nincs, helyKapuk),
       és a mai díszlet látszik (kapuZar). Nyitva: derengő száj, út a Dallam-tér felől; koppintásra a közös átmenet-horog („lemenet”,
       hely.js HELY_ATMENET — a Paripantisz majd „viz”). Rajz: terv/barlang-export.py (vilag/barlang-epul|kesz|viragos). */
    { id: "barlang",       x: 0.93, y: 0.505, w: 0.08, h: 0.12, all: [0.93, 0.515], jel: [0.93, 0.37], kep: "barlang", doboz: [0.8750, 0.4022, 0.1125, 0.3733], rk: 1.0,
      kapu: "barlang", nincs: true, cel: { kozelkep: "barlang", atmenet: "lemenet" } },
    /* 🏛️ Paripantisz (1. kódkör 12-26; tervlap P1: a patak forrásánál, a 15. hely): JS-rajz (paripantisz.js ppBejaratRajz); zárva a hely nincs (HELY_KAPU.paripantisz) */
    { id: "paripantisz",   x: 0.151, y: 0.338, w: 0.10, h: 0.13, all: [0.196, 0.372], jel: [0.151, 0.20], rk: 1.0, jsKep: function () { return ppBejaratRajz(); },
      kapu: "paripantisz", nincs: true, cel: { kepernyo: "paripantisz" } }
  ],
  utak: [
    ["odu", "kert", [[0.20, 0.955]]], ["kert", "postafa", []], ["odu", "erdoszel", [[0.12, 0.86]]],
    ["erdoszel", "tisztas", [[0.17, 0.80]]], ["kert", "tisztas", [[0.24, 0.87]]], ["postafa", "hid", [[0.29, 0.90]]], ["tisztas", "hid", [[0.27, 0.85]]],
    ["hid", "utca", [[0.36, 0.84]]], ["utca", "ter", [[0.47, 0.83]]], ["utca", "kezmuvesek", [[0.37, 0.70]]],
    ["ter", "kut", [[0.55, 0.72]]], ["kut", "osszeado-utca", [[0.62, 0.70]]], ["osszeado-utca", "dallam-ter", [[0.77, 0.75]]],
    ["kut", "domboldal", [[0.44, 0.58], [0.47, 0.52]]], ["domboldal", "konyvtar", [[0.52, 0.47], [0.60, 0.44]]],
    ["konyvtar", "fejtoro", [[0.69, 0.36], [0.70, 0.30]]], ["fejtoro", "felveteli", [[0.80, 0.25], [0.84, 0.245]]],
    ["kezmuvesek", "paripantisz", [[0.335, 0.60], [0.30, 0.54], [0.25, 0.48], [0.215, 0.42]]],   /* 🏛️ a patak jobb partján fel a forráshoz (csak nyitva) */
    ["dallam-ter", "barlang", [[0.87, 0.79], [0.9375, 0.76], [0.959, 0.70], [0.965, 0.629], [0.949, 0.561]]]   /* 🔮 csak nyitott barlangnál (a zárt hely nem csomópont: helyHalo) */
  ],
  jarhato: [
    [[0.03, 0.70], [0.12, 0.68], [0.20, 0.64], [0.225, 0.71], [0.285, 0.79], [0.302, 0.88], [0.303, 0.99], [0.03, 0.99]],                      /* a hazai part (odú, kert, erdőszél) */
    [[0.30, 0.835], [0.34, 0.835], [0.34, 0.885], [0.30, 0.885]],                                                                              /* a híd */
    [[0.235, 0.63], [0.30, 0.56], [0.40, 0.50], [0.50, 0.56], [0.70, 0.62], [0.97, 0.64], [0.97, 0.99], [0.435, 0.99], [0.435, 0.88], [0.36, 0.868], [0.342, 0.86], [0.322, 0.78], [0.262, 0.71]],   /* a falu (7. kör: a tó nem járható) */
    [[0.36, 0.48], [0.43, 0.42], [0.52, 0.44], [0.60, 0.40], [0.66, 0.36], [0.70, 0.43], [0.60, 0.50], [0.48, 0.55], [0.40, 0.52]]          /* a domboldal */
  ],
  diszlet: [
    { id: "tabla", x: 0.057, y: 0.664, w: 0.065, h: 0.085, elol: true, felirat: [0, -48], mondat: function () { return VILAG_NEV; } },
    { id: "hid", x: 0.32, y: 0.885, w: 0.06, h: 0.07, kep: "hid", doboz: [0.2850, 0.8222, 0.0663, 0.0733], mondat: "A híd. Át a patakon!" },
    { id: "steg", x: 0.36, y: 0.935, w: 0.10, h: 0.07, kep: "steg", doboz: [0.3688, 0.8911, 0.0512, 0.0400], reszek: [["steg-csonak", [0.3550, 0.8800, 0.0437, 0.0667], "hely-csonak"], ["steg-kacsa", [0.3325, 0.9133, 0.0213, 0.0267], "hely-kacsa"]],
      mondat: "Egy csónak a stégnél. Egyszer majd útra kel!" },   /* vízi ígéret-kapu (7. kör: a kis tónál, a zónán belül): ringatózik, de még nem nyílik */
    { id: "barlang", x: 0.93, y: 0.50, w: 0.07, h: 0.09, kep: "barlang", doboz: [0.8862, 0.4067, 0.0875, 0.1022], reszek: [["barlang-kristaly", [0.9175, 0.4667, 0.0250, 0.0356], "hely-kristaly"], ["barlang-hang", [0.8988, 0.4333, 0.0625, 0.0889], "hely-visszhang"]],
      kapuZar: "barlang", mondat: "Hahó! …hahó… …hahó…" },   /* barlang-ígéret (7. kör, telekterv 11-22): kristályok csillannak, koppintásra visszhang; ösvény nem vezet oda.
                                                                🔮 kapuZar: csak amíg a „barlang” hely zárva (nincs) — nyitva a hely képe veszi át */
    { id: "madarak", x: 0.55, y: 0.16, w: 0.12, h: 0.08, mozdul: "rebben", mondat: "Csip-csirip!" }
  ]
};
/* 🧵🧪🧁 Kézművesek — 4. kör (terv: Matekos\vilagkep-4-kor-kezmuvesek.html, ✅ 2026-11-24): mini utca a patak partján.
   Balra a patakon a malom (díszlet), mellette a Mézes pékség, középen hátul (a legmagasabb) a Bájitalkonyha, jobbra a Szabóműhely,
   a szélén üres telek. A ház = a műhely, a TÁRGY a bejárat (PC_TARGY.szabo / bajital / pekseg, piac.js): 4 tárgy a helyén a műhelyben.
   2. kódkör (2026-11-24): a rajz fájlokban (kepek/kezmuvesek/, exportáló: terv/kozelkep-export.py): rétegek + házanként 5 állapot,
   díszlet-fájlok: malom (+ reszek: malom-kerek — a játék forgatja, koppintásra gyorsabban: style.css .hely-malomkerek —, malom-hab),
   kotel, macska; az üres telek a közép rétegben. A 12 tárgy kívülről is látszik (kirakat, párkány, a ház előtt). A patak nem járható. */
HELYEK.kezmuvesek = {
  nev: "Kézművesek", vissza: "vilag",
  kep: { w: 1600, h: 900, zona: [0.05, 0.04, 0.90, 0.93], hatter: "kezmuvesek", mappa: "kepek/kezmuvesek/", v: "20261127-1", kifestve: [-560, -160, 2720, 1220] },
  retegek: ["eg", "tavoli", "kozep"], mozgo: "mozgo", eloter: "eloter",
  uni: 1.0, jk: 2.4,
  pontok: { kapu: [0.705, 0.965], sarok: [0.735, 0.875], kozep: [0.58, 0.79], malomelo: [0.30, 0.735] },
  helyek: [
    { id: "pekseg",  x: 0.409, y: 0.667, w: 0.17, h: 0.27, all: [0.462, 0.745], jel: [0.409, 0.395], kep: "pekseg",  rk: 3.3, doboz: [0.3013, 0.3756, 0.2050, 0.3111],
      cel: { palyak: ["meres-pekseg-1", "meres-pekseg-2", "meres-pekseg-3", "meres-pekseg-4"] } },
    { id: "bajital", x: 0.603, y: 0.578, w: 0.13, h: 0.39, all: [0.648, 0.665], jel: [0.603, 0.175], kep: "bajital", rk: 3.6, doboz: [0.5031, 0.1333, 0.2037, 0.5067],
      cel: { palyak: ["meres-bajital-1", "meres-bajital-2", "meres-bajital-3", "meres-bajital-4"] } },
    { id: "szabo",   x: 0.806, y: 0.711, w: 0.17, h: 0.25, all: [0.752, 0.80], jel: [0.806, 0.455], kep: "szabo",   rk: 3.2, doboz: [0.6987, 0.4356, 0.2387, 0.2956],
      cel: { palyak: ["meres-szabo-1", "meres-szabo-2", "meres-szabo-3", "meres-szabo-4"] } }
  ],
  utak: [["kapu", "sarok", []], ["sarok", "szabo", []], ["sarok", "kozep", [[0.66, 0.835]]], ["kozep", "bajital", [[0.62, 0.72]]],
         ["kozep", "pekseg", [[0.50, 0.762]]], ["pekseg", "malomelo", [[0.37, 0.73]]]],
  jarhato: [[[0.19, 0.74], [0.24, 0.70], [0.33, 0.69], [0.45, 0.70], [0.53, 0.66], [0.60, 0.63], [0.68, 0.62], [0.72, 0.70], [0.74, 0.76],
             [0.86, 0.80], [0.99, 0.83], [0.99, 0.99], [0.10, 0.99], [0.15, 0.83]]],
  diszlet: [
    { id: "malom", x: 0.228, y: 0.756, w: 0.18, h: 0.37, mozdul: "kelepel", kep: "malom", doboz: [0.1250, 0.3778, 0.2188, 0.3778],
      reszek: [["malom-kerek", [0.1363, 0.5644, 0.1025, 0.1822], "hely-malomkerek"], ["malom-hab", [0.1225, 0.6889, 0.1313, 0.0822]]], mondat: "Kelepel a malom. Lisztet őröl a pékségnek!" },
    { id: "telek", x: 0.9375, y: 0.667, w: 0.11, h: 0.145, mondat: "Ez még üres műhely. Egyszer ide is beköltözik valaki!" },
    { id: "kotel", x: 0.80, y: 0.44, w: 0.15, h: 0.09, kep: "kotel", doboz: [0.7188, 0.3333, 0.1750, 0.2556] },   /* csak meglebben */
    { id: "macska", x: 0.435, y: 0.59, w: 0.04, h: 0.045, elol: true, haz: "pekseg", kep: "macska", doboz: [0.4175, 0.5467, 0.0387, 0.0622], mondat: "Miau!" }
  ]
};
/* 🌳 Nagyfa tér — 3. kör (terv: Matekos\vilagkep-3-kor-ter-domboldal.html, ✅ 2026-11-24). 2. kódkör: a rajz fájlokban (kepek/ter/,
   exportáló: terv/kozelkep-export.py). Telkek: hátul bolt + sátor, elöl Zsivány standja + Szalagműhely, a két szélen 2 üres telek (díszlet).
   A ház képe: <kep>-epul / -teto / -ajto / -kesz / -viragos (helyKepAllapot: a ház pályáinak piacHazLepes-e). rk: a köd és a fénykör nagysága. */
HELYEK.ter = {
  nev: "Nagyfa tér", vissza: "vilag",
  kep: { w: 1600, h: 900, zona: [0.05, 0.04, 0.94, 0.93], hatter: "ter", mappa: "kepek/ter/", v: "20261229-1", kifestve: [-560, -160, 2720, 1220] },
  retegek: ["eg", "tavoli", "kozep"], mozgo: "mozgo", eloter: "eloter",
  uni: 1.0, jk: 2.0,
  pontok: { kapu: [0.50, 0.91], fa: [0.50, 0.80] },
  gat: [[[0.7625, 0.625], [0.7625, 0.905]]],   /* a Szalagműhelyen nem megy át: a Célbadobó kapujához elöl, a háza előtt kerül */
  helyek: [
    { id: "bolt",   x: 0.2625, y: 0.585, w: 0.16, h: 0.25, all: [0.36, 0.62], jel: [0.2625, 0.295], kep: "bolt",   rk: 2.2, doboz: [0.1613, 0.2722, 0.1925, 0.3256], cel: { palyak: ["tuske-bolt"] } },
    { id: "vasar",  x: 0.7375, y: 0.585, w: 0.17, h: 0.27, all: [0.63, 0.62], jel: [0.7375, 0.27], kep: "vasar",  rk: 2.4, doboz: [0.6288, 0.3022, 0.2075, 0.2956], cel: { palyak: ["vasar-3", "vasar-3d"] } },
    { id: "zsib",   x: 0.25,   y: 0.90,  w: 0.19, h: 0.21, all: [0.38, 0.92], jel: [0.25, 0.665],  kep: "zsib",   rk: 1.9, doboz: [0.1288, 0.6511, 0.2325, 0.2578], cel: { palyak: ["zsibvasar", "fizess-pontosan"] } },
    { id: "szalag", x: 0.7625, y: 0.90,  w: 0.15, h: 0.24, all: [0.64, 0.92], jel: [0.7625, 0.635], kep: "szalag", rk: 2.1, doboz: [0.6587, 0.6111, 0.1975, 0.2978], cel: { palyak: ["szalag-eloszoba"] } },
    /* 🎯 Célbadobó (2026-12-29): kapu a jobb oldali telken, mögötte mini liget. Zárva (HELY_KAPU.celbadobo, celbadobo.js) a hely nincs, a régi üres telek látszik (kapuZar) */
    { id: "celbadobo", x: 0.905, y: 0.7867, w: 0.15, h: 0.28, all: [0.862, 0.845], jel: [0.905, 0.485], rk: 2.0, jsKep: function () { return CELBADOBO.kapu(); },
      kapu: "celbadobo", nincs: true, cel: { kozelkep: "celbadobo" }, palyak: ["kiszallo"] }
  ],
  utak: [["kapu", "fa", []], ["fa", "bolt", [[0.42, 0.68]]], ["fa", "vasar", [[0.58, 0.68]]], ["kapu", "zsib", [[0.44, 0.94]]], ["kapu", "szalag", [[0.56, 0.94]]], ["szalag", "celbadobo", [[0.73, 0.955], [0.83, 0.93]]]],
  jarhato: [[[0.15, 0.66], [0.22, 0.56], [0.35, 0.48], [0.50, 0.46], [0.65, 0.48], [0.78, 0.56], [0.85, 0.66], [0.93, 0.78], [0.97, 0.98], [0.03, 0.98], [0.07, 0.78]]],
  diszlet: [
    { id: "nagyfa", x: 0.50, y: 0.735, w: 0.20, h: 0.45, kep: "nagyfa", doboz: [0.3250, 0.1556, 0.3500, 0.6000], mondat: "A nagyfa. Alatta jó pihenni!" },
    { id: "telek", x: 0.08, y: 0.73, w: 0.10, h: 0.13, mondat: "Ez még üres telek. Egyszer ide is épül valami!" },
    { id: "telek", x: 0.925, y: 0.77, w: 0.10, h: 0.13, kep: "telek", doboz: [0.8625, 0.68444, 0.1250, 0.09778], kapuZar: "celbadobo", mondat: "Ez még üres telek. Egyszer ide is épül valami!" },
    { id: "domb", x: 0.65, y: 0.42, w: 0.08, h: 0.10, mondat: "Arra visz az út fel a Domboldalra." }
  ]
};
/* 🎯 Célbadobó — a Dupla kiszálló mini ligete a Nagyfa tér kapuja mögött (1. kód-kör, 2026-12-29; rajzterv ✅: terv/celbadobo-rajzterv.html).
   A rétegek: terv/celbadobo-export.py → kepek/celbadobo/. A nyitott bódé élő rajz a gyerek kész tárgyai szerint (CELBADOBO.bode, celbadobo.js); a két zárt sátor
   a későbbi pályák helye. Számláló nincs (csakJelzes): a bódé maga mutatja, hol tart. */
HELYEK.celbadobo = {
  nev: "Célbadobó", vissza: "ter", kodNelkul: true, csakJelzes: true,
  kep: { w: 1600, h: 900, zona: [0.03, 0.04, 0.94, 0.95], hatter: "celbadobo", mappa: "kepek/celbadobo/", v: "20261229-1", kifestve: [-560, -160, 2720, 1220] },
  retegek: ["hatter", "elo"], eloter: "eloter",
  uni: 1.24, jk: 2.2,
  pontok: { kapu: [0.082, 0.872] },
  gat: [[[0.19, 0.78], [0.19, 0.95]]],   /* a bódé bal sarkán a plüssmackó ül: előtte kerül */
  helyek: [
    { id: "celbadobo-bode", x: 0.3225, y: 0.8911, w: 0.34, h: 0.52, all: [0.52, 0.933], jel: [0.3225, 0.33], rk: 3.0, jsKep: function () { return CELBADOBO.bode(); }, cel: { palyak: ["kiszallo"] } }
  ],
  utak: [["kapu", "celbadobo-bode", [[0.15, 0.955], [0.23, 0.972], [0.36, 0.965]]]],
  jarhato: [[[0.02, 0.835], [0.128, 0.825], [0.147, 0.917], [0.325, 0.935], [0.494, 0.917], [0.503, 0.742], [0.644, 0.722], [0.654, 0.902], [0.615, 0.99], [0.12, 0.99], [0.06, 0.93], [0.02, 0.92]]],
  diszlet: [
    { id: "oriaskerek", x: 0.1875, y: 0.47, w: 0.19, h: 0.38, mondat: "Forog az óriáskerék!", csakHa: function () { return CELBADOBO.vanKerek(); },   /* 🎡 a gyerek 15. tárgya a domb mögött */
      jsKep: function (d) { return '<g transform="translate(' + -d.x * 1600 + " " + -d.y * 900 + ')" pointer-events="none">' + CELBADOBO.kerek() + "</g>"; } },
    { id: "kapu", x: 0.076, y: 0.82, w: 0.13, h: 0.32, mondat: "Itt jöttünk be a Nagyfa térről." },
    { id: "korhinta", x: 0.5525, y: 0.69, w: 0.18, h: 0.38, mondat: "Forog a körhinta!" },
    { id: "satorzold", x: 0.76, y: 0.885, w: 0.20, h: 0.38, mondat: "Ez a sátor még zárva van." },
    { id: "satorkek", x: 0.89, y: 0.711, w: 0.15, h: 0.28, mondat: "Ez a sátor még zárva van." }
  ]
};
/* ☀️ Domboldal — 3. kör: szerpentin; lent a Déli vásár, félúton Garas tornya, a tetőn a Jósda; 2 üres telek a kanyarokban.
   2. kódkör: a rajz fájlokban (kepek/domboldal/); az utak a rajzolt szerpentint követik (exportáló: SZERP). */
HELYEK.domboldal = {
  nev: "Domboldal", vissza: "vilag",
  kep: { w: 1600, h: 900, zona: [0.05, 0.04, 0.90, 0.93], hatter: "domboldal", mappa: "kepek/domboldal/", v: "20261127-1", kifestve: [-560, -160, 2720, 1220] },
  retegek: ["eg", "tavoli", "kozep"], mozgo: "mozgo", eloter: "eloter",
  uni: 0.85, jk: 1.6,
  pontok: { kapu: [0.385, 0.94], kanyar: [0.58, 0.83], kanyar2: [0.369, 0.522] },
  helyek: [
    { id: "deli",     x: 0.6875,  y: 0.885, w: 0.24, h: 0.27, all: [0.555, 0.875], jel: [0.6875, 0.565], kep: "deli",     rk: 2.4, doboz: [0.5387, 0.5800, 0.3000, 0.3111], cel: { palyak: ["vasar-4"] } },
    { id: "irasbeli", x: 0.29375, y: 0.635, w: 0.10, h: 0.43, all: [0.366, 0.645], jel: [0.29375, 0.165], kep: "irasbeli", rk: 2.6, doboz: [0.2175, 0.1800, 0.1425, 0.4667], cel: { palyak: ["irasbeli-szorzas", "irasbeli-osztas"] } },
    { id: "josda",    x: 0.825,   y: 0.285, w: 0.13, h: 0.20, all: [0.74, 0.333],  jel: [0.825, 0.075],   kep: "josda",    rk: 1.9, doboz: [0.7362, 0.0667, 0.1675, 0.2333], cel: { palyak: ["josda-eloszoba", "josda-1em"] } }
  ],
  utak: [["kapu", "kanyar", [[0.4375, 0.922], [0.53, 0.867]]], ["kanyar", "deli", []], ["kanyar", "irasbeli", [[0.56, 0.765], [0.50, 0.69], [0.43, 0.655]]],
         ["irasbeli", "kanyar2", [[0.34, 0.58]]], ["kanyar2", "josda", [[0.47, 0.455], [0.60, 0.422], [0.70, 0.385]]]],
  jarhato: [[[0.24, 0.99], [0.14, 0.86], [0.12, 0.70], [0.20, 0.58], [0.33, 0.505], [0.56, 0.405], [0.75, 0.245], [0.86, 0.17], [0.97, 0.16], [0.97, 0.99]]],
  diszlet: [
    { id: "telek", x: 0.125, y: 0.60, w: 0.10, h: 0.12, mondat: "Ez még üres telek. Egyszer ide is épül valami!" },
    { id: "telek", x: 0.575, y: 0.40, w: 0.10, h: 0.12, mondat: "Ez még üres telek. Egyszer ide is épül valami!" },
    { id: "kecske", x: 0.19, y: 0.855, w: 0.06, h: 0.08, kep: "kecske", doboz: [0.1638, 0.7733, 0.0625, 0.0911], mondat: "Mek-mek!" }
  ]
};
/* 🍄 Erdőszél — 5. kör, 1. kódkör (terv: Matekos\vilagkep-5-kor-erdoszel-osszeado-utca.html 5–8. pont, ✅ 2026-11-24, mind A):
   tisztás a fák között. Lent középen érkezik (az Odú felől), az ösvény a villánál ágazik szét. Elöl balra a kis gombaház (Kitti
   bogyót tesz a kosárba, aztán kivesz egyet), balra hátul az öreg tölgy (Mia két kupacba rakja a makkot), jobbra hátul az ér mögött,
   PALLÓN át a nagy gombaház (Brekus átugrik a pallón), elöl jobbra a rét (a nagy levél mögül Cincin kukucskál), hátul középen a
   mohás tisztás = üres telek. Az ér nem járható (patak + pontok.hid: csak a pallón át). A két gombaházat a méretük különbözteti meg.
   lepes: 3 — nem ház, hanem hely: kopar → berendezett → viragos (helyKepAllapot); a ház 5 lépésben, mint a 3–4. körben.
   sorrend: true — rejtett sorrend: mindig csak a következő hely világít (helySorrend, hely.js); szám sehol. Rajz: kepek/erdoszel/
   (terv/kozelkep-export.py erdoszel(); a lakók a figurak.js mai rajza: terv/figurak-alak.json). */
HELYEK.erdoszel = {
  nev: "Erdőszél", vissza: "vilag", sorrend: true,
  kep: { w: 1600, h: 900, zona: [0.05, 0.04, 0.90, 0.93], hatter: "erdoszel", mappa: "kepek/erdoszel/", v: "20261128-1", kifestve: [-560, -160, 2720, 1220] },
  retegek: ["eg", "tavoli", "kozep"], mozgo: "mozgo", eloter: "eloter",
  uni: 0.95, jk: 2.2,
  pontok: { kapu: [0.485, 0.955], villa: [0.489, 0.82], hid: [0.735, 0.642], tisztas: [0.50, 0.625] },
  patak: [[0.756, 0.467], [0.72, 0.531], [0.721, 0.589], [0.735, 0.642], [0.746, 0.696], [0.73, 0.758], [0.719, 0.778], [0.666, 0.793], [0.7725, 0.793],
           [0.7725, 0.7844], [0.8313, 0.7711], [0.9125, 0.7644], [1.0, 0.7511], [1.075, 0.7511]],   /* az ér, a tócsa és a sövény a túlsó part alján: nem járható (csak a pallón át) */
  helyek: [
    { id: "kisgomba",  x: 0.3419, y: 0.889, w: 0.16, h: 0.21, all: [0.4375, 0.906], jel: [0.325, 0.66], kep: "kisgomba",  rk: 2.0, doboz: [0.2575, 0.6889, 0.1675, 0.2178], ajto: [0.31, 0.827], cel: { palyak: ["oszkiv-10"] } },   /* ajto: 🍄 16a belépés (hely.js helyAjtoNezet) */
    { id: "nagygomba", x: 0.8438, y: 0.622, w: 0.17, h: 0.29,  all: [0.781, 0.649], jel: [0.8438, 0.30], kep: "nagygomba", rk: 2.6, doboz: [0.7550, 0.3267, 0.1800, 0.3133], ajto: [0.829, 0.556], cel: { palyak: ["oszkiv-20"] } },
    { id: "ret",       x: 0.8406, y: 0.924, w: 0.235, h: 0.19, all: [0.7125, 0.8956], jel: [0.8406, 0.72], kep: "ret", lepes: 3, rk: 2.0, doboz: [0.7094, 0.7133, 0.2625, 0.2378], ajto: [0.832, 0.82], cel: { palyak: ["bujocska-ret"] } },
    { id: "tolgy",     x: 0.2075, y: 0.717, w: 0.28, h: 0.53, all: [0.325, 0.767], jel: [0.2063, 0.19], kep: "tolgy", lepes: 3, rk: 3.4, doboz: [0.0612, 0.1611, 0.2925, 0.5889], ajto: [0.21, 0.545], cel: { palyak: ["bontas-felmondas"] } }   /* ajto: 🌳 16a a törzs boltíves odúja (hely.js helyAjtoNezet) */
  ],
  utak: [["kapu", "villa", []], ["villa", "kisgomba", [[0.459, 0.878]]], ["villa", "tolgy", [[0.40, 0.795]]], ["villa", "tisztas", [[0.494, 0.70]]],
         ["villa", "hid", [[0.57, 0.765], [0.65, 0.711], [0.705, 0.665]]], ["hid", "nagygomba", [[0.765, 0.638]]], ["villa", "ret", [[0.58, 0.86], [0.66, 0.88]]]],
  jarhato: [
    [[0.019, 0.678], [0.10, 0.622], [0.30, 0.60], [0.4125, 0.556], [0.5875, 0.556], [0.681, 0.556], [0.699, 0.578], [0.705, 0.622], [0.716, 0.662],
     [0.725, 0.70], [0.7125, 0.747], [0.6625, 0.767], [0.656, 0.828], [0.719, 0.836], [0.781, 0.824], [0.825, 0.791], [0.9875, 0.778], [0.9875, 0.985], [0.019, 0.985]],   /* a tisztás (az ér innenső partja) */
    [[0.7325, 0.522], [0.9875, 0.50], [0.9875, 0.722], [0.83, 0.742], [0.764, 0.738], [0.76, 0.693], [0.75, 0.644], [0.739, 0.589]],                                         /* az ér túlsó partja (a nagy gombaház) */
    [[0.7075, 0.622], [0.7638, 0.618], [0.765, 0.667], [0.7088, 0.671]]                                                                                                       /* a palló */
  ],
  diszlet: [
    { id: "telek", x: 0.50, y: 0.606, w: 0.15, h: 0.09, mondat: "Ez a tisztás még üres. Egyszer ide is beköltözik valaki!" },
    { id: "gombak", x: 0.4594, y: 0.587, w: 0.045, h: 0.06, mondat: "Ezek csak gombák. Itt nem lakik senki." },
    { id: "tas", x: 0.153, y: 0.958, w: 0.13, h: 0.075, kep: "tas", doboz: [0.0938, 0.8844, 0.1187, 0.0733], mondat: "Lassan járj, tovább érsz!" },
    { id: "harkaly", x: 0.1875, y: 0.545, w: 0.04, h: 0.07, elol: true, kep: "harkaly", doboz: [0.1750, 0.4822, 0.0275, 0.0600], mondat: "Kop-kop-kop!" }
  ]
};
/* 🏡 Összeadó utca — 5. kör, 2. kódkör (terv: Matekosilagkep-5-kor-erdoszel-osszeado-utca.html 1., 3., 4., 6–8. pont, ✅ 2026-11-24, mind A):
   kanyargó falusi utca fölfelé. Bal lent érkezik (a Nagyfa tér felől), a kanyarban kúttér, fönt a dombocskán a nagy ház. A házak kicsit
   össze-vissza állnak (megdőlnek, a gerinc oldalra csúszik). Vegyes utca: 3 ház (5 állapot) + 5 hely (lepes: 3); díszlet-ház nincs
   (11-25: kivéve, a producer: ne legyenek üres házak; a helyükön fa és bokor). Minden lakó a pálya mozdulatát csinálja, szám és felirat nélkül:
     favago (tizesek): Bence egész rőzsekévéket rak · korte (aprok): Pötyi majszol, a hangyák egyesével hordják a morzsát ·
     letra (rokon-letra): Juli egyforma lépésekkel a létrán · csalad (szamcsalad): az ablakokban sorban kigyullad a fény, Kata + kiskacsák ·
     kovek (lepegeto): Pali nagy, egyforma ugrásokkal a köveken · kerites (atlepo): Samu átmászik a kerítés-lépcsőn, bent a kecske ·
     bokroskert (szazas-bujocska): Cirmi szaglászik, Cincin kikukucskál a levélkupacból ·
     nagyhaz: a pince (erdo-melye; a padlás 12-06 óta nem bejárat, a ház egy pályás → ráközelít az ajtóra); Brumi a ház előtt ·
     bogyo (erdo-szive): Bogyó a padon — koppintásra megnyílik a rétje (BELSO.bogyoret); amíg a pálya alszik/zárva, csak „Miau” (miau).
   Díszlet: kút, tyúk. Nincs üres telek (a 8 ház a felső határ). sorrend: true — rejtett sorrend (helySorrend).
   Az ér nem járható (patak; a kövekhez az utcáról lehet odaállni). A pontok, utak, járható részek a rajzból: terv/kozelkep-export.py
   (utca_tabla() kiírja). A régi Összeadó liget a menetből kikerült (a kódja a 8. hullámig biztonsági háló). */
HELYEK["osszeado-utca"] = {
  nev: "Kanyargó utca", vissza: "vilag", sorrend: true,
  kep: { w: 1600, h: 900, zona: [0.05, 0.04, 0.90, 0.93], hatter: "osszeado-utca", mappa: "kepek/osszeado-utca/", v: "20261212-2", kifestve: [-560, -160, 2720, 1220] },
  retegek: ["eg", "tavoli", "kozep"], mozgo: "mozgo", eloter: "eloter",
  uni: 0.95, jk: 2.2,
  pontok: { kapu: [0.122, 0.976], kanyar: [0.562, 0.824], kutter: [0.619, 0.878], elag: [0.804, 0.634] },
  patak: [[0.524, 0.596], [0.553, 0.618], [0.575, 0.631], [0.594, 0.637], [0.613, 0.638], [0.631, 0.634], [0.650, 0.629], [0.668, 0.624], [0.684, 0.624],
          [0.702, 0.624], [0.723, 0.620], [0.754, 0.620]],   /* az ér a forrástól a tócsa végéig: nem járható */
  gat: [[[0.631, 0.804], [0.663, 0.791], [0.694, 0.778], [0.731, 0.767], [0.769, 0.742], [0.795, 0.718], [0.819, 0.778], [0.831, 0.844], [0.831, 0.98]]],   /* a Kacsáék háza és a fű: a kúttérről a bokros kertbe
                                                                                    és az utcára az utakon át (ne toronyiránt a házon át) */
  helyek: [
    { id: "favago",     x: 0.156,  y: 0.90,  w: 0.20,  h: 0.155, all: [0.209, 0.953], jel: [0.156, 0.74],  kep: "favago", lepes: 3, rk: 2.2, doboz: [0.0500, 0.7111, 0.2162, 0.2178], cel: { palyak: ["tizesek"] } },
    { id: "korte",      x: 0.389,  y: 0.87,  w: 0.15,  h: 0.33,  all: [0.401, 0.924], jel: [0.389, 0.53],  kep: "korte", lepes: 3, rk: 2.6, doboz: [0.2913, 0.5511, 0.1913, 0.3400], cel: { palyak: ["aprok"] } },
    { id: "letra",      x: 0.494,  y: 0.783, w: 0.105, h: 0.30,  all: [0.511, 0.882], jel: [0.49, 0.43],   kep: "letra", rk: 2.6, doboz: [0.4225, 0.4067, 0.1325, 0.3889], cel: { palyak: ["rokon-letra"] } },
    { id: "csalad",     x: 0.745,  y: 0.94,  w: 0.15,  h: 0.23,  all: [0.70, 0.911],  jel: [0.745, 0.68], kep: "csalad", rk: 2.4, doboz: [0.6219, 0.6622, 0.2238, 0.3178], cel: { palyak: ["szamcsalad"] } },
    { id: "kovek",      x: 0.622,  y: 0.66,  w: 0.16,  h: 0.10,  all: [0.623, 0.744], jel: [0.622, 0.56], kep: "kovek", lepes: 3, rk: 1.8, doboz: [0.5219, 0.5300, 0.2000, 0.1356], cel: { palyak: ["lepegeto"] } },
    { id: "kerites",    x: 0.756,  y: 0.575, w: 0.15,  h: 0.13,  all: [0.770, 0.675], jel: [0.756, 0.44], kep: "kerites", lepes: 3, rk: 1.9, doboz: [0.6737, 0.4511, 0.1650, 0.1356], cel: { palyak: ["atlepo"] } },
    { id: "bokroskert", x: 0.8925, y: 0.82,  w: 0.17,  h: 0.15,  all: [0.865, 0.751], jel: [0.8925, 0.64], kep: "bokroskert", lepes: 3, rk: 2.2, doboz: [0.7950, 0.6289, 0.1950, 0.2111], cel: { palyak: ["szazas-bujocska"] } },
    { id: "nagyhaz",    x: 0.875,  y: 0.465, w: 0.14,  h: 0.30,  all: [0.851, 0.513], jel: [0.83, 0.20], kep: "nagyhaz", rk: 2.8, doboz: [0.7662, 0.0822, 0.1925, 0.3867],  ajto: [0.88, 0.42], cel: { palyak: ["erdo-melye"] } },
    { id: "bogyo",      x: 0.5625, y: 0.905, w: 0.05,  h: 0.08,  all: [0.625, 0.905], jel: [0.5625, 0.80], kep: "bogyo", lepes: 3, rk: 1.2, doboz: [0.5375, 0.8178, 0.0475, 0.0778], ajto: [0.556, 0.875],
      miau: "Miau! Bogyó szundít.", cel: { palyak: ["erdo-szive"] } }
  ],
  utak: [["kapu", "favago", [[0.188, 0.958]]], ["favago", "korte", [[0.285, 0.939], [0.350, 0.931]]], ["korte", "letra", [[0.462, 0.908]]],
         ["letra", "kanyar", [[0.547, 0.848]]], ["kanyar", "kovek", [[0.588, 0.782], [0.614, 0.753]]], ["kovek", "kerites", [[0.659, 0.721], [0.694, 0.707], [0.730, 0.698]]],
         ["kerites", "elag", [[0.798, 0.644]]], ["elag", "nagyhaz", [[0.822, 0.592], [0.841, 0.532]]], ["kanyar", "kutter", []], ["kutter", "csalad", []],
         ["elag", "bokroskert", [[0.831, 0.696]]]],
  jarhato: [
    [[-0.156, 1.135], [-0.062, 1.100], [0.032, 1.064], [0.085, 1.043], [0.138, 1.024], [0.191, 1.009], [0.245, 0.996], [0.298, 0.987], [0.351, 0.980], [0.404, 0.972],
     [0.450, 0.959], [0.491, 0.942], [0.527, 0.919], [0.556, 0.890], [0.580, 0.854], [0.595, 0.825], [0.613, 0.801], [0.633, 0.780], [0.655, 0.763], [0.681, 0.750],
     [0.709, 0.741], [0.740, 0.730], [0.768, 0.714], [0.793, 0.692], [0.814, 0.664], [0.830, 0.630], [0.842, 0.591], [0.848, 0.570], [0.855, 0.551], [0.863, 0.535],
     [0.872, 0.521], [0.882, 0.510], [0.893, 0.500], [0.879, 0.443], [0.864, 0.456], [0.851, 0.472], [0.838, 0.491], [0.827, 0.513], [0.818, 0.538], [0.810, 0.565],
     [0.801, 0.592], [0.789, 0.615], [0.773, 0.634], [0.754, 0.649], [0.731, 0.661], [0.704, 0.668], [0.672, 0.677], [0.642, 0.690], [0.614, 0.709], [0.588, 0.733],
     [0.565, 0.762], [0.545, 0.795], [0.529, 0.817], [0.507, 0.837], [0.477, 0.854], [0.441, 0.867], [0.398, 0.877], [0.349, 0.882], [0.294, 0.887], [0.239, 0.895],
     [0.184, 0.907], [0.128, 0.921], [0.073, 0.938], [0.018, 0.958], [-0.044, 0.980], [-0.106, 1.002], [-0.169, 1.025]],                                  /* az utca */
    [[0.748, 0.880], [0.740, 0.903], [0.719, 0.922], [0.687, 0.935], [0.650, 0.940], [0.613, 0.935], [0.581, 0.922], [0.560, 0.903], [0.552, 0.880], [0.560, 0.857],
     [0.581, 0.838], [0.613, 0.825], [0.650, 0.820], [0.687, 0.825], [0.719, 0.838], [0.740, 0.857]],                                                    /* a kúttér (a kanyarnál átfed az utcával) */
    [[0.792, 0.620], [0.818, 0.627], [0.879, 0.742], [0.869, 0.776], [0.850, 0.762], [0.793, 0.656]]                                                       /* a mellékösvény a bokros kerthez */
  ],
  diszlet: [
    { id: "kut", x: 0.63, y: 0.87, w: 0.06, h: 0.15, kep: "kut", doboz: [0.5975, 0.7133, 0.0650, 0.1622], mondat: "Csobb! Friss víz a kútból." },
    { id: "tyuk", x: 0.671, y: 0.902, w: 0.04, h: 0.06, kep: "tyuk", doboz: [0.6550, 0.8511, 0.0350, 0.0533], mondat: "Kot-kot! Magot keresek." }
  ]
};
/* 🔔 Dallam-tér — 6. kör, kódkör (terv: Matekosilagkep-6-kor-dallam-ter.html, ✅ 2026-11-25, mind A): kerek, macskaköves tér a harangláb
   körül. Bal lent érkezik (az Összeadó utca felől), körben ferdén, más-más tetővel a négy ház (5 állapot), elöl a kút, középen a harangláb
   (mindkettő lepes: 3: kopár → berendezett → virágos). Lila tetők, arany harangok. Minden lakó a pálya mozdulatát csinálja, szám és felirat nélkül:
     kerekhaz (egy-szam): Kitti három tálba rak bogyót, mindegyikbe ugyanannyit, aztán a kosárba önti · holdfeny (holdfeny-bujocska): a kis felhő
     mindig egy lámpást takar el, Cincin a felhő-bokor mögül kukucskál · kamra (mi-maradt): Pali körbe osztja a répát három tányérra, egy a kezében
     marad, megrágcsálja · harangjatek (vegyes-szorzo): Bogyó a tornác korlátján egyforma (háromcsengőnyi) ugrásokkal föl-le, a csengő megszólal ·
     kut (osztas-100): Brekus sorban tölt a négy kannába, a víz mind a négyben egyformán nő · harang (szorzo-dallam): Mia ütemre húzza a kötelet,
     a három harang sorban leng, hangjegyek szállnak (Mia minden felmondós pályánál, Cincin minden bújócskánál).
   Díszlet: madarak a harangláb tetején (a haranglábbal együtt mozdul egérre), szélcsengő a fán, üres pódium (az Okos trükkök helye; ház nem lehet).
   sorrend: true — rejtett sorrend (helySorrend); az újonc-menetben a harangláb (Szorzódallam) elsőbbséget kap. A talapzat nem járható (gat).
   Rajz és tábla-számok: terv/kozelkep-export.py dallam_ter() / dallam_tabla(). A régi Szorzós liget a menetből kikerült (8. hullámig háló). */
HELYEK["dallam-ter"] = {
  nev: "Dallam-tér", vissza: "vilag", sorrend: true,
  kep: { w: 1600, h: 900, zona: [0.05, 0.04, 0.90, 0.93], hatter: "dallam-ter", mappa: "kepek/dallam-ter/", v: "20261127-1", kifestve: [-560, -160, 2720, 1220] },
  retegek: ["eg", "tavoli", "kozep"], mozgo: "mozgo", eloter: "eloter",
  uni: 0.95, jk: 2.2,
  pontok: { kapu: [0.150, 0.973], bej: [0.2825, 0.889], rw: [0.359, 0.791], rsw: [0.406, 0.872], rs: [0.500, 0.889], rse: [0.594, 0.872],
            re: [0.6375, 0.791], rne: [0.600, 0.693], rn: [0.500, 0.671], rnw: [0.400, 0.693] },   /* a bejárat és a harangláb körüli gyűrű */
  gat: [[[0.550, 0.731], [0.545, 0.743], [0.531, 0.752], [0.511, 0.757], [0.489, 0.757], [0.469, 0.752], [0.455, 0.743], [0.450, 0.731], [0.455, 0.720],
         [0.469, 0.710], [0.489, 0.705], [0.511, 0.705], [0.531, 0.710], [0.545, 0.720], [0.550, 0.731]]],   /* a harangláb talapzata: körbe kell menni */
  helyek: [
    { id: "kerekhaz",    x: 0.1875, y: 0.80,  w: 0.12,  h: 0.27, all: [0.269, 0.833],  jel: [0.1875, 0.50], kep: "kerekhaz", rk: 2.4, doboz: [0.0762, 0.4889, 0.1806, 0.3689], cel: { palyak: ["egy-szam"] } },
    { id: "holdfeny",    x: 0.366,  y: 0.615, w: 0.10,  h: 0.28, all: [0.383, 0.687],  jel: [0.366, 0.31], kep: "holdfeny", rk: 2.4, doboz: [0.2556, 0.2844, 0.1950, 0.3578], cel: { palyak: ["holdfeny-bujocska"] } },
    { id: "kamra",       x: 0.68,   y: 0.615, w: 0.14,  h: 0.24, all: [0.625, 0.687],  jel: [0.68, 0.36],  kep: "kamra", rk: 2.4, doboz: [0.5337, 0.3378, 0.2263, 0.3200], cel: { palyak: ["mi-maradt"] } },
    { id: "harangjatek", x: 0.8125, y: 0.83,  w: 0.12,  h: 0.27, all: [0.7475, 0.831], jel: [0.8125, 0.54], kep: "harangjatek", rk: 2.4, doboz: [0.7288, 0.5156, 0.1575, 0.3422], cel: { palyak: ["vegyes-szorzo"] } },
    { id: "kut",         x: 0.725,  y: 0.96,  w: 0.15,  h: 0.17, all: [0.631, 0.922],  jel: [0.695, 0.76], kep: "kut", lepes: 3, rk: 2.0, doboz: [0.6550, 0.7444, 0.1650, 0.2400], cel: { palyak: ["osztas-100"] } },
    { id: "harang",      x: 0.50,   y: 0.745, w: 0.12,  h: 0.50, all: [0.545, 0.791],  jel: [0.50, 0.19],  kep: "harang", lepes: 3, rk: 3.0, doboz: [0.4062, 0.2022, 0.1688, 0.5600], cel: { palyak: ["szorzo-dallam"] } },
    /* 🔔 Csengős lugas (2026-12-13, Dallam-tér 1. kódkör; terv: terv/dallam-ter-tervlap.html ①): a Harangjátékos ház mögött jobbra, a pódium
       fölött (a 4:3-as nézetben is látszik). Nem ház: kopar / berendezett / viragos (lepes: 3). Rajz: terv/dallam-lugas-export.py */
    { id: "lugas",       x: 0.895,  y: 0.609, w: 0.07,  h: 0.17, all: [0.89, 0.668],  jel: [0.895, 0.415], kep: "lugas", lepes: 3, rk: 1.8, doboz: [0.8500, 0.4289, 0.0938, 0.1911], cel: { palyak: ["csengos-lugas"] } }
  ],
  utak: [["kapu", "bej", [[0.2225, 0.928]]], ["bej", "kerekhaz", []], ["bej", "rsw", []], ["kerekhaz", "rw", []],
         ["rw", "rsw", []], ["rsw", "rs", []], ["rs", "rse", []], ["rse", "re", []], ["re", "rne", []], ["rne", "rn", []], ["rn", "rnw", []], ["rnw", "rw", []],
         ["rnw", "holdfeny", []], ["rne", "kamra", []], ["re", "harangjatek", []], ["rse", "kut", []], ["rse", "harang", []],
         ["re", "lugas", [[0.79, 0.845], [0.875, 0.76]]]],   /* a lugashoz a Harangjátékos ház előtt, a pódium mellett */
  jarhato: [
    [[0.770, 0.791], [0.763, 0.827], [0.743, 0.861], [0.711, 0.891], [0.668, 0.916], [0.617, 0.935], [0.560, 0.947], [0.500, 0.951], [0.440, 0.947], [0.383, 0.935],
     [0.332, 0.916], [0.289, 0.891], [0.257, 0.861], [0.237, 0.827], [0.230, 0.791], [0.237, 0.756], [0.257, 0.722], [0.289, 0.691], [0.332, 0.666], [0.383, 0.647],
     [0.440, 0.635], [0.500, 0.631], [0.560, 0.635], [0.617, 0.647], [0.668, 0.666], [0.711, 0.691], [0.743, 0.722], [0.763, 0.756]],                     /* a kerek tér */
    [[-0.156, 1.170], [-0.038, 1.122], [0.050, 1.083], [0.108, 1.052], [0.157, 1.021], [0.218, 0.982], [0.292, 0.935], [0.273, 0.843], [0.200, 0.890], [0.139, 0.929],
     [0.092, 0.959], [0.036, 0.989], [-0.051, 1.027], [-0.169, 1.075]]                                                                                     /* a bejárati út */
  ],
  diszlet: [
    { id: "madarak", x: 0.50, y: 0.33, w: 0.07, h: 0.055, elol: true, haz: "harang", kep: "madarak", doboz: [0.4675, 0.2889, 0.0650, 0.0400], mondat: "Csip-csirip! Mi is énekelünk." },
    { id: "szelcsengo", x: 0.1475, y: 0.59, w: 0.04, h: 0.10, kep: "szelcsengo", doboz: [0.1325, 0.4956, 0.0300, 0.0956], mondat: "Csilingel a szél." },
    { id: "podium", x: 0.914, y: 0.72, w: 0.075, h: 0.11, mondat: "Ez a pódium még üres. Egyszer ide is beköltözik valaki!" }
  ]
};
/* 📮 Postafa — 7. kör, kódkör (terv: Matekos\vilagkep-7-kor-postafa-kapuk-kod.html, ✅ 2026-11-26, mind A): öreg fa a patak partján,
   az ágain zsinóron levelek lógnak. A bejáratok száma VÁLTOZIK (postafaKioszt, hely.js — minden megnyitáskor): a 6 levél-hely a pult
   egyéni pályáit kapja létrehozás szerint (posta: "level"; üres hely = nincs: nem rajzolódik), a galambdúc a Neked szóló ösvényt
   (posta: "duc"; ha nincs: „Ma még nem jött levél.”), a levelesláda a fáról lekerült virágos leveleket (posta: "lada", tárgy-nézet:
   PC_TARGY.lada; üresen nincs, csak a zászlaja mozdul). A levél 3 állapota: lepecsetelt / megkezdett / viragos (helyKepAllapot).
   sorrend: "tabla" — rejtett sorrend, de a tábla (= a létrehozás) sorrendjében: mindig csak a következő levél világít.
   Rajz: kepek/postafa/ (terv/kozelkep-export.py postafa(); a tábla-számok onnan: postafa_tabla()). */
HELYEK.postafa = {
  nev: "Postafa", vissza: "vilag", sorrend: "tabla",
  kep: { w: 1600, h: 900, zona: [0.05, 0.04, 0.90, 0.93], hatter: "postafa", mappa: "kepek/postafa/", v: "20261205-6", kifestve: [-560, -160, 2720, 1220] },
  retegek: ["eg", "tavoli", "kozep"], mozgo: "mozgo", eloter: "eloter",
  uni: 0.95, jk: 1.6,
  pontok: { kapu: [0.119, 0.978], fa: [0.30, 0.85] },
  /* 🛶 12-05: a patakból folyó lett — kinézet-kör 2. (12-05): a folyó a kép fele, a fa + levelek + láda + dúc balra, lánchíd, hosszú stég
     (kozelkep-export.py P_*); a partot a járható sokszög adja, a stég kinyúlik a vízre — patak-vonal nincs */
  helyek: [
    { id: "level-1", posta: "level", x: 0.1381, y: 0.622, w: 0.05, h: 0.075, all: [0.1675, 0.856], jel: [0.1381, 0.655], kep: "level", rk: 0.9, doboz: [0.1131, 0.4933, 0.0500, 0.1333], cel: { palyak: [] } },
    { id: "level-2", posta: "level", x: 0.1987, y: 0.561, w: 0.05, h: 0.075, all: [0.21, 0.828],   jel: [0.1987, 0.594], kep: "level", rk: 0.9, doboz: [0.1737, 0.4322, 0.0500, 0.1333], cel: { palyak: [] } },
    { id: "level-3", posta: "level", x: 0.255,  y: 0.639, w: 0.05, h: 0.075, all: [0.255, 0.822],  jel: [0.255, 0.672],  kep: "level", rk: 0.9, doboz: [0.2300, 0.5100, 0.0500, 0.1333], cel: { palyak: [] } },
    { id: "level-4", posta: "level", x: 0.3475, y: 0.639, w: 0.05, h: 0.075, all: [0.3475, 0.822], jel: [0.3475, 0.672], kep: "level", rk: 0.9, doboz: [0.3225, 0.5100, 0.0500, 0.1333], cel: { palyak: [] } },
    { id: "level-5", posta: "level", x: 0.4037, y: 0.561, w: 0.05, h: 0.075, all: [0.39, 0.828],   jel: [0.4037, 0.594], kep: "level", rk: 0.9, doboz: [0.3787, 0.4322, 0.0500, 0.1333], cel: { palyak: [] } },
    { id: "level-6", posta: "level", x: 0.4619, y: 0.622, w: 0.05, h: 0.075, all: [0.439, 0.856],  jel: [0.4619, 0.655], kep: "level", rk: 0.9, doboz: [0.4369, 0.4933, 0.0500, 0.1333], cel: { palyak: [] } },
    { id: "duc",  posta: "duc",  x: 0.1031, y: 0.8667, w: 0.08, h: 0.38, all: [0.152, 0.90], galamb: [0.125, 0.6367], jel: [0.1031, 0.477], kep: "duc", rk: 2.0, doboz: [0.0531, 0.4867, 0.1000, 0.3889], cel: { palyak: [] } },   /* 🛶 12-05: a bal szélen */
    { id: "lada", posta: "lada", x: 0.20,   y: 0.817, w: 0.06, h: 0.15,  all: [0.155, 0.845], jel: [0.158, 0.70], kep: "lada", rk: 1.4, doboz: [0.1688, 0.6667, 0.0688, 0.1556], cel: { palyak: [] } }
  ],
  utak: [["kapu", "fa", [[0.19, 0.93]]], ["fa", "level-3", []], ["fa", "level-4", []], ["fa", "level-2", []], ["fa", "level-5", []], ["fa", "level-1", []], ["fa", "level-6", []],
         ["fa", "lada", []], ["kapu", "duc", []]],
  jarhato: [[[-0.20, 0.80], [0.05, 0.77], [0.13, 0.80], [0.20, 0.83], [0.25, 0.82], [0.30, 0.81], [0.38, 0.80], [0.43, 0.76], [0.455, 0.70], [0.49, 0.71],
             [0.47, 0.84], [0.435, 0.93], [0.43, 0.955], [0.975, 0.985], [0.975, 1.10], [-0.20, 1.10]]],   /* 🛶 a part a folyóig + a híd lába + a stég */
  diszlet: [
    { id: "zaszlo", x: 0.2325, y: 0.775, w: 0.03, h: 0.08, elol: true, kep: "lada-zaszlo", doboz: [0.2200, 0.6967, 0.0250, 0.0778] },   /* a láda zászlaja: csak meglebben */
    { id: "hid", x: 0.7281, y: 0.7111, w: 0.42, h: 0.26, mondat: "A híd. Arra van a falu!" }   /* 🔒⛓️ a Lakat-híd (lánchíd) — a talppont a két torony talppontjának közepe alatt (kozelkep-export.py p_hid) */
  ]
};
/* 🔮 Visszhang-barlang — 1. szint (Barlangvilág, 1. kód-kör 2026-12-14; terv: terv/barlangvilag-tervlap.html, ✅ B1–B8;
   rajzterv: terv/barlangvilag-rajzterv.html 4. pont, ✅ 1–3 A). Világos, pasztell kristálybarlang: bal fent a kristálylépcső (onnan jön le
   az unikornis — kapu: a lépcső alja), középen a Kristályterem (az 1. liget: Felvételi magyar; „Kristályterem” csak munkanév, a mesenevet
   a liget tervlapja adja — B7), körben 7 sötét járat fátyolban (díszlet: csak visszhang; szám, felirat, üres keret nincs), alul az akna (2. szint).
   ÚJ LIGET = 1 bejegyzés a helyek közé (egy sötét járat helyén, a járat-díszlet sora kikerül) + a terem saját rajza (barlang-export.py).
   Szintenként legfeljebb 8 hely (HELY_HATAR.kozelkep); ha betelt, az akna nyílik → HELYEK["barlang-2"] (B5). Lakó nincs; mozog: kristály-
   fények, csepp + tócsagyűrű, pihék (mozgo réteg). kodNelkul: a nem nyitott terem nem kap ködöt — a barlang sötétje a köd (dereng = kopar).
   A jutalmak, a haladás, a pult: a közös modulok (B8) — a terem pályái ugyanolyan pálya-bejegyzések, mint a matekosak. */
HELYEK.barlang = {
  nev: "Visszhang-barlang", vissza: "vilag", sorrend: true, kodNelkul: true,
  kep: { w: 1600, h: 900, zona: [0.05, 0.04, 0.90, 0.93], hatter: "barlang", mappa: "kepek/barlang/", v: "20261214-2", kifestve: [-560, -160, 2720, 1220] },
  retegek: ["eg", "tavoli", "kozep"], mozgo: "mozgo", eloter: "eloter",
  uni: 0.95, jk: 2.2,
  pontok: { kapu: [0.295, 0.80] },   /* a kristálylépcső alja: ide ér le az unikornis (barlang.js) */
  gat: [[[0.572, 0.947], [0.566, 0.964], [0.550, 0.978], [0.527, 0.987], [0.500, 0.990], [0.473, 0.987], [0.450, 0.978], [0.434, 0.964], [0.428, 0.947],
         [0.434, 0.930], [0.450, 0.916], [0.473, 0.907], [0.500, 0.904], [0.527, 0.907], [0.550, 0.916], [0.566, 0.930], [0.572, 0.947]]],   /* az akna: körbe kell menni */
  helyek: [
    { id: "kristalyterem", x: 0.50, y: 0.711, w: 0.34, h: 0.46, all: [0.43, 0.80], jel: [0.50, 0.19], kep: "terem", lepes: 3, rk: 3.0, doboz: [0.2625, 0.2222, 0.4750, 0.6222],
      cel: { palyak: ["ketarcu"] } }   /* 💎 Kétarcú kristály (12-15) */
  ],
  utak: [["kapu", "kristalyterem", [[0.36, 0.815]]]],
  jarhato: [[[-0.10, 0.745], [0.12, 0.74], [0.20, 0.728], [0.33, 0.748], [0.50, 0.745], [0.66, 0.745], [0.80, 0.73], [0.92, 0.745], [1.10, 0.745], [1.10, 1.02], [-0.10, 1.02]]],
  diszlet: [
    { id: "lepcso", x: 0.19, y: 0.70, w: 0.14, h: 0.58, mondat: "Ezen jöttünk le. Fent süt a nap!" },
    { id: "jarat", x: 0.3275, y: 0.378, w: 0.126, h: 0.197, mondat: "Hahó! …hahó… …hahó…" },
    { id: "jarat", x: 0.685,  y: 0.360, w: 0.126, h: 0.197, mondat: "Hahó! …hahó… …hahó…" },
    { id: "jarat", x: 0.89,   y: 0.391, w: 0.105, h: 0.176, mondat: "Hahó! …hahó… …hahó…" },
    { id: "jarat", x: 0.1125, y: 0.662, w: 0.108, h: 0.208, mondat: "Hahó! …hahó… …hahó…" },
    { id: "jarat", x: 0.89,   y: 0.711, w: 0.111, h: 0.213, mondat: "Hahó! …hahó… …hahó…" },
    { id: "jarat", x: 0.22,   y: 0.96,  w: 0.138, h: 0.187, mondat: "Hahó! …hahó… …hahó…" },
    { id: "jarat", x: 0.785,  y: 0.96,  w: 0.138, h: 0.187, mondat: "Hahó! …hahó… …hahó…" },
    { id: "akna", x: 0.50, y: 0.99, w: 0.15, h: 0.09, mondat: "Mély akna. Lent még sötét." }
  ]
};
/* ── 🏔️ FEJTÖRŐ-VÖLGY (Matekász-kastély 1. kód-kör, 2026-12-18; terv: terv/kastely-rendszerterv.md, rajz: terv/kastely-export.py) ──
   A hegy belseje: egy verseny = egy épület. Zrínyi-bástya → a „fejtoro” régi belső VÁLTOZATLANUL; kastélykapu → egyenesen a Zászlóterem
   (a 2. teremnél kap előcsarnokot); jobbra köd: egy későbbi verseny helye. kodNelkul: a zárt kastélynak csukott a kapuja (kopar), nem ködös; kapus: ha bemehet, az első játék előtt is nyitva áll. */
HELYEK["fejtoro-volgy"] = {
  nev: "Fejtörő-völgy", vissza: "vilag", kodNelkul: true,
  kep: { w: 1600, h: 900, zona: [0.05, 0.08, 0.90, 0.90], hatter: "volgy", mappa: "kepek/volgy/", v: "20261218-1", kifestve: [-560, -160, 2720, 1220] },
  retegek: ["eg", "tavoli", "kozep"], mozgo: "mozgo",
  uni: 0.95, jk: 2.2,
  pontok: { kapu: [0.12, 0.925] },   /* a hasadék szája belülről */
  helyek: [
    { id: "zrinyi",  x: 0.249, y: 0.824, w: 0.16, h: 0.30, all: [0.275, 0.895], jel: [0.249, 0.50], kep: "zrinyi", rk: 2.2, doboz: [0.15, 0.48889, 0.20, 0.36667], cel: { regio: "fejtoro" } },
    { id: "kastely", x: 0.5125, y: 0.702, w: 0.26, h: 0.50, all: [0.5125, 0.79], jel: [0.5125, 0.13], kep: "kastely", lepes: 3, kapus: true, rk: 3.0, doboz: [0.33125, 0.13333, 0.3625, 0.62222],
      ajto: [0.5125, 0.64], palyak: ["zaszlofal", "balterem", "kepcsarnok", "kincstar"], miau: "A kapu még zárva van.",
      get cel() { return csarnokNyilik() ? { kozelkep: "kastely-csarnok" } : { palyak: ["zaszlofal"] }; } }   /* a 2. teremtől az előcsarnokba nyílik (lent) */
  ],
  utak: [["kapu", "zrinyi", []], ["zrinyi", "kastely", [[0.375, 0.878], [0.47, 0.83]]]],
  jarhato: [[[-0.05, 0.95], [0.17, 0.89], [0.36, 0.86], [0.45, 0.80], [0.62, 0.80], [0.83, 0.90], [1.10, 0.92], [1.10, 1.03], [-0.05, 1.03]]],
  diszlet: [
    { id: "hasadek", x: 0.07, y: 0.92, w: 0.07, h: 0.33, mondat: "Itt jöttünk be." },
    { id: "kod", x: 0.86, y: 0.86, w: 0.24, h: 0.34, mondat: "Arra még köd van." }
  ]
};
/* ── 🏰 AZ ELŐCSARNOK (2026-12-19; terv: terv/kastely-elocsarnok-terv.html ✅, rajz: terv/csarnok-export.py → kepek/csarnok/) ──
   Közelkép a közelképben: térkép → völgy → kastélykapu → csarnok → terem, és visszafelé is így (hely.js helyGazda). Nem építős mini világ, matek nincs benne.
   Csak a kész teremnek van ajtaja; a többi helyen a csarnok berendezése áll. A következő terem világít (sorrend), az ajtófélfán a legjobb jelvény lóg
   (jelvenyek: kicsi, közepes, nagy; kép: kep-nyitva / -kicsi / -kozepes / -nagy; zarva: amíg a terem nem látszik, ez a kép áll ott, pl. kepek-ablak). Számláló nincs (csakJelzes). elol: az emeleti korlát, az unikornis mögötte jár.
   ÚJ TEREM = egy sor itt + egy sor a csarnok-export.js ajtóinál + a fenti kastély „palyak” listája. A Lovagterem a lépcső tetejére jön (0.5, 0.449). */
function csarnokNyilik() { var pa = palyaKeres("balterem"); return !!pa && !palyaRejtve(pa); }   /* amíg csak egy terem látszik, a kapu egyenesen abba nyílik */
HELYEK["kastely-csarnok"] = {
  nev: "Matekász-kastély", vissza: "fejtoro-volgy", sorrend: true, kodNelkul: true, csakJelzes: true,
  kep: { w: 1600, h: 900, zona: [0.05, 0.04, 0.90, 0.95], hatter: "csarnok", mappa: "kepek/csarnok/", v: "20270102-1", kifestve: [-40, -20, 1680, 920] },
  retegek: ["hatter", "elo"], eloter: "elol",
  uni: 1.1, jk: 2.2,
  pontok: { kapu: [0.46, 0.955] },
  helyek: [
    { id: "zaszloterem", x: 0.26875, y: 0.78, w: 0.15, h: 0.34, all: [0.345, 0.86], jel: [0.26875, 0.44], kep: "zaszlo", jelvenyek: ["mk-zaszlo-fa", "mk-zaszlo-kozepes", "mk-zaszlo-nagy"], rk: 3.0, doboz: [0.1875, 0.44667, 0.1625, 0.44444],
      ajto: [0.26875, 0.68], cel: { palyak: ["zaszlofal"] } },
    { id: "balterem", x: 0.79375, y: 0.444, w: 0.15, h: 0.34, all: [0.70, 0.452], jel: [0.79375, 0.10], kep: "bal", jelvenyek: ["mk-bal-kicsi", "mk-bal-kozepes", "mk-bal-nagy"], rk: 3.0, doboz: [0.7125, 0.11111, 0.1625, 0.44444],
      ajto: [0.79375, 0.34], cel: { palyak: ["balterem"] } },
    { id: "kepcsarnok", x: 0.20625, y: 0.444, w: 0.15, h: 0.34, all: [0.30, 0.452], jel: [0.20625, 0.10], kep: "kepek", zarva: "ablak", miau: "Napos ablak. Jól látszanak a hegyek!", jelvenyek: ["mk-kep-kicsi", "mk-kep-kozepes", "mk-kep-nagy"], rk: 3.0, doboz: [0.125, 0.11111, 0.1625, 0.44444],
      ajto: [0.20625, 0.34], cel: { palyak: ["kepcsarnok"] } },
    { id: "kincstar", x: 0.73125, y: 0.78, w: 0.15, h: 0.34, all: [0.655, 0.86], jel: [0.73125, 0.44], kep: "kincs", zarva: "pad", miau: "Puha, bársonyos pad.", jelvenyek: ["mk-kincs-kicsi", "mk-kincs-kozepes", "mk-kincs-nagy"], rk: 3.0, doboz: [0.65, 0.44667, 0.1625, 0.44444],
      ajto: [0.73125, 0.68], cel: { palyak: ["kincstar"] } }
  ],
  utak: [["kapu", "zaszloterem", []], ["kapu", "balterem", [[0.50, 0.90], [0.50, 0.46], [0.53, 0.452]]], ["zaszloterem", "balterem", [[0.47, 0.91], [0.50, 0.87], [0.50, 0.46], [0.53, 0.452]]],
         ["kapu", "kepcsarnok", [[0.50, 0.90], [0.50, 0.46], [0.47, 0.452]]], ["zaszloterem", "kepcsarnok", [[0.47, 0.91], [0.50, 0.87], [0.50, 0.46], [0.47, 0.452]]], ["balterem", "kepcsarnok", [[0.53, 0.452], [0.47, 0.452]]],
         ["kapu", "kincstar", []], ["zaszloterem", "kincstar", [[0.50, 0.93]]], ["balterem", "kincstar", [[0.53, 0.452], [0.50, 0.46], [0.50, 0.87], [0.53, 0.91]]], ["kepcsarnok", "kincstar", [[0.47, 0.452], [0.50, 0.46], [0.50, 0.87], [0.53, 0.91]]]],
  jarhato: [[[0, 0.82], [0.345, 0.82], [0.355, 0.915], [0.43, 0.90], [0.462, 0.47], [0.02, 0.47], [0.02, 0.447], [0.98, 0.447], [0.98, 0.47], [0.538, 0.47], [0.57, 0.90], [0.645, 0.915], [0.655, 0.82], [1, 0.82], [1, 1.0], [0, 1.0]]],
  diszlet: [
    { id: "csobogo", x: 0.894, y: 0.80, w: 0.14, h: 0.26, mondat: "Csobb, csobb, csobb…" },
    { id: "rozsaablak", x: 0.50, y: 0.25, w: 0.12, h: 0.21, mondat: "Színes ablak. Átsüt rajta a nap!" }
  ]
};
/* a helyek neve (átnevezés = egy sor; a mai LIGET_NEV mintájára) · felveteli: „Doromboló-hegy” (producer, 2026-11-25: lakója majd a pékség macskája) */
var HELY_NEV = {
  odu: "Odú", kert: "Kert", postafa: "Postafa", erdoszel: "Erdőszél", utca: "Utca", ter: "Nagyfa tér", "osszeado-utca": "Kanyargó utca",
  "dallam-ter": "Dallam-tér", kezmuvesek: "Kézművesek", domboldal: "Domboldal", konyvtar: "Bagolykönyvtár", fejtoro: "Fejtörő-hegy",
  felveteli: "Doromboló-hegy", szabo: "Szabóműhely", paripantisz: "Paripantisz", bajital: "Bájitalkonyha", pekseg: "Mézes pékség",
  bolt: "Tüske néni boltja", vasar: "Tündérvásár", zsib: "Zsivány standja", szalag: "Szalagműhely", celbadobo: "Célbadobó", "celbadobo-bode": "Dupla kiszálló", deli: "Déli vásár", irasbeli: "Garas tornya", josda: "Jósda",
  "osszeado-liget": "Összeadó liget", letra: "Égig érő létra", csalad: "Sokablakos ház", nagyhaz: "A pince", favago: "Favágó-udvar", korte: "Körtefa",
  kovek: "Ugrókövek", kerites: "Kerítés-lépcső", bokroskert: "Bokros kert", bogyo: "Bogyó rétje",
  zaszloterem: "Zászlóterem", balterem: "Bálterem", kepcsarnok: "Képcsarnok", kincstar: "Kincstár",
  kisgomba: "Kis gombaház", nagygomba: "Nagy gombaház", ret: "Rét", tolgy: "Öreg tölgy",
  kerekhaz: "Kerek ház", holdfeny: "Holdfény-ház", kamra: "Répás kamra", harangjatek: "Harangjátékos ház", kut: "Kút", harang: "Harangláb", lugas: "Csengős lugas",
  barlang: "Visszhang-barlang", kristalyterem: "Kétarcú terem", zrinyi: "Zrínyi-bástya", kastely: "Matekász-kastély",   /* 🔮 az id marad kristalyterem */
  duc: "Galambdúc", lada: "Levelesláda"   /* a levelek neve: a pálya neve (helyNevOf → postafa) */
};
/* „hol?” alak a közelképekhez (8. hullám: a vers-hívás mondja — nyitas.js nyitasVersHivas) */
var HELY_BEN = { erdoszel: "az Erdőszélen", "osszeado-utca": "a Kanyargó utcában", "dallam-ter": "a Dallam-téren", kezmuvesek: "a Kézműveseknél",
                 domboldal: "a Domboldalon", ter: "a Nagyfa téren", postafa: "a Postafánál", barlang: "a Visszhang-barlangban", "fejtoro-volgy": "a Fejtörő-völgyben", celbadobo: "a Célbadobóban" };
