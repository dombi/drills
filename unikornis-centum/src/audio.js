/* ============ 5) HANG ============ */
var AC = null;
function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { /* csendes: hang vagy rezgés nélkül is játszható */ } } return AC; }
function beep(freq, hossz, tipus, kesl, vol) {
  if (!mentes.hang) return;
  var c = ac(); if (!c) return;
  var o = c.createOscillator(), g = c.createGain();
  o.type = tipus || "sine"; o.frequency.value = freq;
  var t0 = c.currentTime + (kesl || 0);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol || 0.22, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + hossz);
  o.connect(g); g.connect(c.destination);
  o.start(t0); o.stop(t0 + hossz + 0.03);
}
function hangJo() { beep(660, 0.13, "sine", 0); beep(880, 0.13, "sine", 0.1); beep(1174, 0.2, "sine", 0.2); }
function hangCsilla() { beep(1600, 0.09, "triangle", 0, 0.16); beep(2100, 0.09, "triangle", 0.07, 0.12); }
function hangHiba() { beep(200, 0.14, "sine", 0, 0.14); }
function hangAllomas() { beep(523, 0.12, "triangle", 0); beep(659, 0.12, "triangle", 0.11); beep(784, 0.12, "triangle", 0.22); beep(1046, 0.26, "triangle", 0.33); }
function hangVege() { [523, 587, 659, 784, 880, 1046, 1318].forEach(function (f, i) { beep(f, 0.16, "triangle", i * 0.11, 0.18); }); }
function hangGomb() { beep(420, 0.05, "sine", 0, 0.06); }
/* 🐈‍⬛ Nyávogás (Bogyó rétje): a CC0 felvétel (KERT_HANGOK.miau, BigSoundBank s0494), halkan, tompítva; kicsi = Cici (magasabbra hangolva).
   Ha a felvétel még nincs dekódolva (vagy hiányzik), a tartalék: rövid, puha szintetizált „mi-a-u” — fűrészfog-alaphang két formánsszűrőn át.
   A felirat („Miau!”) mindig ott van, hang nélkül is érthető. */
var MIAU_VOL = 0.45, MIAU_RATE = { bogyo: 1.0, cici: 1.32 };
function hangMiau(kicsi) {
  if (!mentes.hang) return;
  var c = ac(); if (!c) return;
  if (c.state === "suspended") { try { c.resume(); } catch (e) { /* csendes: hang vagy rezgés nélkül is játszható */ } }
  if (KERT_BUF.miau) {
    var src = c.createBufferSource(), g0 = c.createGain(), hp = c.createBiquadFilter(), lp = c.createBiquadFilter(), m0 = c.currentTime;
    src.buffer = KERT_BUF.miau; src.playbackRate.value = kicsi ? MIAU_RATE.cici : MIAU_RATE.bogyo;
    hp.type = "highpass"; hp.frequency.value = 200; lp.type = "lowpass"; lp.frequency.value = 5200;
    g0.gain.setValueAtTime(0.0001, m0); g0.gain.exponentialRampToValueAtTime(MIAU_VOL, m0 + 0.04);
    src.connect(hp); hp.connect(lp); lp.connect(g0); g0.connect(c.destination); src.start(m0);
    return;
  }
  kertHangokBetolt();   /* legközelebbre már a felvétel szóljon */
  var k = kicsi ? 1.4 : 1, H = kicsi ? 0.42 : 0.62, t0 = c.currentTime + 0.02, t1 = t0 + H;
  var o = c.createOscillator(), v = c.createOscillator(), vg = c.createGain(), g = c.createGain();
  o.type = "sawtooth";
  o.frequency.setValueAtTime(480 * k, t0);
  o.frequency.linearRampToValueAtTime(720 * k, t0 + H * 0.4);
  o.frequency.exponentialRampToValueAtTime(400 * k, t1);
  v.frequency.value = 7; vg.gain.value = 9 * k; v.connect(vg); vg.connect(o.frequency);   /* enyhe remegés */
  var form = function (a, b, cc, q, hang) {   /* formáns: i → a → u */
    var f = c.createBiquadFilter(), fg = c.createGain();
    f.type = "bandpass"; f.Q.value = q;
    f.frequency.setValueAtTime(a * k, t0); f.frequency.linearRampToValueAtTime(b * k, t0 + H * 0.45); f.frequency.linearRampToValueAtTime(cc * k, t1);
    fg.gain.value = hang; o.connect(f); f.connect(fg); fg.connect(g);
  };
  form(320, 820, 380, 5, 1); form(2300, 1300, 800, 7, 0.6);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(0.5, t0 + 0.07);
  g.gain.setValueAtTime(0.5, t1 - 0.16);
  g.gain.exponentialRampToValueAtTime(0.0001, t1);
  g.connect(c.destination);
  o.start(t0); v.start(t0); o.stop(t1 + 0.03); v.stop(t1 + 0.03);
}

/* ── KERTI HANGKLIPEK (terv/kert-hang-kor-terv.md, 2026-09-19). CC0 minták base64-ben a
   kert-hangok.js-ben (KERT_HANGOK). Első kertbe lépésnél dekódoljuk (kertNyit → kertHangokBetolt,
   ekkor az AudioContext már fel van oldva a koppintással). Ha a fájl hiányzik vagy a dekódolás
   elbukik, csend marad — a játék nem áll meg. */
var KERT_BUF = {};                 /* dekódolt AudioBuffer-ek: lepes, nyih0, nyih1, … */
var KERT_BUF_INDULT = false;
var KERT_LEPES_RATE = { seta: 1.05, uget: 1.35 };   /* a felvétel ~1 lépés/mp; ügetésnél szaporább (× a járás tempója) */
var KERT_LEPES_VOL = 0.45;         /* halk háttér-ropogás (a beep-ek ~0.22-es szinusza alá) */
var KERT_NYIH_VOL = 0.4;           /* halk, kedves — producer 2026-09-19: a 0.9 túl hangos volt */
var KERT_NYIH_RATE = 1.18;         /* kicsit magasabbra hangolva → kisebb, rajzfilmesebb állat */
var KERT_NYIH_HP = 260, KERT_NYIH_LP = 2600;   /* Hz: a mély mellkasi moraj ki, a fényes él le → tompított, puha hang */
var KERT_NYIH_LEHUL = 2500;        /* ms — bökdösésre se torlódjon */
function kertHangokBetolt() {
  if (KERT_BUF_INDULT || typeof KERT_HANGOK === "undefined") return;
  var c = ac(); if (!c) return;
  KERT_BUF_INDULT = true;
  function dek(kulcs, b64) {
    try {
      var bin = atob(b64), n = bin.length, u8 = new Uint8Array(n);
      for (var i = 0; i < n; i++) u8[i] = bin.charCodeAt(i);
      var pr = c.decodeAudioData(u8.buffer, function (buf) { KERT_BUF[kulcs] = buf; }, function () {});
      if (pr && pr.catch) pr.catch(function (e) { elnyelt("hang:kert", e); });
    } catch (e) { elnyelt("hang:kert", e); }
  }
  dek("lepes", KERT_HANGOK.lepes);
  if (KERT_HANGOK.miau) dek("miau", KERT_HANGOK.miau);   /* 🐈‍⬛ Bogyó rétje */
  (KERT_HANGOK.nyih || []).forEach(function (b, i) { dek("nyih" + i, b); });
}
function kertAudioKesz() { var c = AC; if (!c) return null; if (c.state === "suspended") { try { c.resume(); } catch (e) { /* csendes: hang vagy rezgés nélkül is játszható */ } } return c; }
/* Fűropogás-loop: be=true indít (ha még nem szól), be=false leállít (fade-out). A járással (uniJar/uniAll)
   együtt kapcsolják a séta-függvények; ut = a közös út-terv (séta/ügetés + tempó). Véletlen pozícióból indul, hogy két séta ne szóljon egyformán. */
var KERT_LEPES = null;             /* {src, g} amíg szól */
function kertLepesHang(be, ut) {
  if (be) {
    if (KERT_LEPES || !mentes.hang) return;
    var c = kertAudioKesz(); if (!c || !KERT_BUF.lepes) { kertHangokBetolt(); return; }
    var src = c.createBufferSource(), g = c.createGain();
    src.buffer = KERT_BUF.lepes; src.loop = true; src.playbackRate.value = (ut && ut.mod === "uget" ? KERT_LEPES_RATE.uget * ut.tempo : KERT_LEPES_RATE.seta);
    var t0 = c.currentTime;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(KERT_LEPES_VOL, t0 + 0.08);
    src.connect(g); g.connect(c.destination);
    src.start(t0, Math.random() * src.buffer.duration);
    KERT_LEPES = { src: src, g: g };
  } else {
    var L = KERT_LEPES; KERT_LEPES = null;
    if (!L || !AC) return;
    var t1 = AC.currentTime;
    try {
      L.g.gain.cancelScheduledValues(t1);
      L.g.gain.setValueAtTime(Math.max(0.0001, L.g.gain.value), t1);
      L.g.gain.exponentialRampToValueAtTime(0.0001, t1 + 0.15);
      L.src.stop(t1 + 0.18);
    } catch (e) { /* csendes: hang vagy rezgés nélkül is játszható */ }
  }
}
/* Szuszogás alvás közben (unikornis pózok 8. lépés): egy egészen halk, puha kifújás — szűrt zaj, nem felvétel.
   A lélegzéssel egy ütemben hívja a uniElalszik (renderer.js). */
var SZUSZ_VOL = 0.05, SZUSZ_HOSSZ = 1.5;
var SZUSZ_ZAJ = null;
function hangSzuszog() {
  if (!mentes.hang) return;
  var c = ac(); if (!c || c.state !== "running") return;
  if (!SZUSZ_ZAJ) {
    SZUSZ_ZAJ = c.createBuffer(1, Math.round(c.sampleRate * SZUSZ_HOSSZ), c.sampleRate);
    var d = SZUSZ_ZAJ.getChannelData(0), u = 0;
    for (var i = 0; i < d.length; i++) { u = u * 0.92 + (Math.random() * 2 - 1) * 0.08; d[i] = u * 4; }   /* lágy, „barnás” zaj */
  }
  var src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t0 = c.currentTime;
  src.buffer = SZUSZ_ZAJ;
  f.type = "bandpass"; f.Q.value = 0.8;
  f.frequency.setValueAtTime(700, t0); f.frequency.exponentialRampToValueAtTime(380, t0 + SZUSZ_HOSSZ);   /* „hhhh” → lefelé hal */
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(SZUSZ_VOL, t0 + 0.35);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + SZUSZ_HOSSZ);
  src.connect(f); f.connect(g); g.connect(c.destination);
  src.start(t0); src.stop(t0 + SZUSZ_HOSSZ + 0.05);
}
/* Nyihogás: a klipek közül váltogat (soha nem ugyanaz kétszer egymás után), lehűlési idővel. */
var KERT_NYIH_UTOLSO = 0, KERT_NYIH_IDX = -1;
function kertNyihog() {
  if (!mentes.hang) return;
  var most = performance.now();
  if (most - KERT_NYIH_UTOLSO < KERT_NYIH_LEHUL) return;
  var c = kertAudioKesz(); if (!c) { kertHangokBetolt(); return; }
  var db = 0; while (KERT_BUF["nyih" + db]) db++;
  if (!db) { kertHangokBetolt(); return; }
  var i = db > 1 ? (KERT_NYIH_IDX + 1 + Math.floor(Math.random() * (db - 1))) % db : 0;
  KERT_NYIH_IDX = i; KERT_NYIH_UTOLSO = most;
  var src = c.createBufferSource(), g = c.createGain();
  var hp = c.createBiquadFilter(), lp = c.createBiquadFilter();
  hp.type = "highpass"; hp.frequency.value = KERT_NYIH_HP;
  lp.type = "lowpass"; lp.frequency.value = KERT_NYIH_LP; lp.Q.value = 0.5;
  src.buffer = KERT_BUF["nyih" + i]; src.playbackRate.value = KERT_NYIH_RATE;
  var t0 = c.currentTime;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(KERT_NYIH_VOL, t0 + 0.06);   /* lágy indítás, ne „csattanjon" */
  src.connect(hp); hp.connect(lp); lp.connect(g); g.connect(c.destination); src.start(t0);
}

var huHang = null;
function hangokBetolt() { try { var vs = speechSynthesis.getVoices(); huHang = vs.filter(function (v) { return /hu(-|_)?/i.test(v.lang); })[0] || null; } catch (e) { /* csendes: hang vagy rezgés nélkül is játszható */ } }
if (window.speechSynthesis) { hangokBetolt(); speechSynthesis.onvoiceschanged = hangokBetolt; }
/* kiejtés-javítás CSAK a gépi beszédben (a képernyőn marad az eredeti szó). A Windows-hang (Szabolcs)
   a „deciliter”-t elcsúsztatja; a producer a próbalapon (Matekos\deci-kiejtes-proba.html) az „E”-t választotta. */
var KIEJTES = [[/([Dd])eciliter/g, "$1eci-líter"],   /* 2026-09-27; a ragos alakokra is: deciliterrel, decilitert… */
  [/([Dd])eci(?![-lm])/g, "$1e-ci"],
  [/\bSamu/g, "Sa-mu"],
  [/Thinking horses/g, "Szinking horszisz"],               /* 2026-11-23: a játék és a táj neve (Világkép 1. kör) — a Szabolcs-hang magyarul olvasná */
  [/([Mm])atricá/g, "$1a-tri-cá"]];                     /* 2026-10-17: „matricát” ne „matrikát” legyen (próbalap H); a sima „matrica” jól szól, az marad */                                 /* 2026-10-17: „Szamu” helyett; a ragos alakokra is (Samut, Samunak…); a producer a próbalapon a B-t választotta */                    /* a magában álló „deci” is („Hány centi egy deci?”) → de-ci; a deciméter és a deci-líter marad */
/* Mondatvégi szám (2026-10-17): a Szabolcs-hang a „…összesen 100.” végét „századik”-nak olvassa (a pont miatt
   sorszámnak hiszi). Ha a szám+pont után a szöveg vége vagy nagybetűs új mondat jön, a számot betűvel adjuk át
   („száz.”) — így nincs mit félreolvasni. A valódi sorszám marad: „a 3. polcon” (kisbetű jön utána), a névelő
   utáni („a 32. Zrínyi”), és a szöveg/sor elején álló felsorolás-szám is („1. Mit kérdeznek?”). Tizedes tört, „2024/3.”, „M12.” érintetlen. */
var SZAM_EGY = ["", "egy", "kettő", "három", "négy", "öt", "hat", "hét", "nyolc", "kilenc"];
var SZAM_TIZ = ["", "tíz", "húsz", "harminc", "negyven", "ötven", "hatvan", "hetven", "nyolcvan", "kilencven"];
function szamHarom(m, eloTag) {   /* 0–999 betűvel; eloTag: „ezer” elé kerül (ott „két”, nem „kettő”) */
  var h = Math.floor(m / 100), t = Math.floor(m % 100 / 10), o = m % 10, s = "";
  if (h) s += (h === 1 ? "" : h === 2 ? "két" : SZAM_EGY[h]) + "száz";
  if (t === 1) s += o ? "tizen" : "tíz"; else if (t === 2) s += o ? "huszon" : "húsz"; else s += SZAM_TIZ[t];
  return s + (o === 2 && eloTag ? "két" : SZAM_EGY[o]);
}
function szamSzoval(n) {
  if (n === 0) return "nulla";
  var e = Math.floor(n / 1000), m = n % 1000;
  if (!e) return szamHarom(m, false);
  return (e === 1 ? "" : szamHarom(e, true)) + "ezer" + (m ? (n > 2000 ? "-" : "") + szamHarom(m, false) : "");
}
function mondatvegiSzam(s) {
  return s.replace(/(\d{1,3}(?:[  ]\d{3})+|\d+)\.(?=\s*$|\s+[^a-záéíóöőúüű0-9\s]|["”»)’])/g, function (egesz, szam, hol, teljes) {
    var elotte = teljes.slice(0, hol);
    if (/[\d,.\/:A-Za-zÁÉÍÓÖŐÚÜŰáéíóöőúüű]$/.test(elotte)) return egesz;   /* 2,5. · 2024/3. · M12. */
    if (/(^|[^A-Za-zÁÉÍÓÖŐÚÜŰáéíóöőúüű])[Aa]z? $/.test(elotte)) return egesz;   /* „a 32. Zrínyi” — névelő után sorszám */
    if (/(^|\n)\s*$/.test(elotte) && !/^\s*$/.test(teljes.slice(hol + egesz.length))) return egesz;   /* „1. Mit kérdeznek?” felsorolás */
    var n = parseInt(szam.replace(/[  ]/g, ""), 10);
    return n < 1000000 ? szamSzoval(n) + "." : egesz;
  });
}
/* Számjegyes melléknév (2026-12-19): a Szabolcs-hang a „2-es”-t „kettőes”-nek olvassa → a beszéd a kiírt szót kapja: 2-es → kettes,
   0-ás / 0-s → nullás, 12-esből → tizenkettesből, 100-as → százas. 1000 fölött, tizedes törtnél és „M12-es”-nél marad az eredeti. */
var SZAM_MN = ["nullás", "egyes", "kettes", "hármas", "négyes", "ötös", "hatos", "hetes", "nyolcas", "kilences"];
var SZAM_MNT = ["", "tízes", "húszas", "harmincas", "negyvenes", "ötvenes", "hatvanas", "hetvenes", "nyolcvanas", "kilencvenes"];
function szamMelleknev(n) {
  if (n < 10) return SZAM_MN[n];
  if (n % 10) return szamHarom(n - n % 10 + 1, false).slice(0, -3) + SZAM_MN[n % 10];   /* „tizenegy” − „egy” + „kettes” */
  if (n % 100) return (n > 100 ? szamHarom(n - n % 100, false) : "") + SZAM_MNT[n % 100 / 10];
  return szamHarom(n, false) + "as";
}
function szamosMelleknev(s) {
  return s.replace(/(\d+)[-‑–](?:[eaoöá]s|s(?![a-záéíóöőúüű]))(?!z)/g, function (egesz, szam, hol, teljes) {
    var elotte = teljes.slice(0, hol), n = parseInt(szam, 10);
    if (szam.length > 3 || (szam.length > 1 && szam.charAt(0) === "0") || /[\d,.\/:A-Za-zÁÉÍÓÖŐÚÜŰáéíóöőúüű]$/.test(elotte) || (szam.length === 3 && /\d[  ]$/.test(elotte))) return egesz;
    return szamMelleknev(n);
  });
}
function kiejtesJavit(s) { s = String(s == null ? "" : s); KIEJTES.forEach(function (k) { s = s.replace(k[0], k[1]); }); return mondatvegiSzam(szamosMelleknev(s)); }
function mondd(szoveg, kesz) {
  szoveg = kiejtesJavit(szoveg);
  bagolyAnimal(true);
  var lefutott = false, orzo = null, fig = null;
  function befejez() {
    if (lefutott) return;
    lefutott = true;
    if (orzo) clearTimeout(orzo);
    if (fig) clearInterval(fig);
    bagolyAnimal(false);
    if (kesz) kesz();
  }
  if (!window.speechSynthesis || !mentes.hang) { setTimeout(befejez, 350); return; }
  try {
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(szoveg);
    u.lang = "hu-HU"; u.rate = 0.95; u.pitch = 1.0;
    if (huHang) u.voice = huHang;
    u.onend = befejez;
    u.onerror = befejez;
    speechSynthesis.speak(u);
    /* A Chrome sokszor nem süti el az onend-et (főleg cancel() után, vagy háttérfülnél),
       ilyenkor a callback nélkül a játék végleg megállna. Ezért magát a speechSynthesis-t
       figyeljük: ha elindult a beszéd, megvárjuk míg elhallgat; ha ~1,5 mp alatt el sem
       indult (a bug egyik formája), továbblépünk; és van egy 12 mp-es végső határ is. */
    var kezdet = Date.now(), beszeltMar = false;
    fig = setInterval(function () {
      var telt = Date.now() - kezdet;
      if (speechSynthesis.speaking) beszeltMar = true;
      var elhallgatott = beszeltMar && !speechSynthesis.speaking && !speechSynthesis.pending;
      var elSemIndult = !beszeltMar && telt > 1500;
      if (elhallgatott || elSemIndult || telt > 12000) befejez();
    }, 200);
  } catch (e) { befejez(); }
}
function bagolyAnimal(be) { var b = document.querySelector(".bagoly-figura"); if (b) b.classList.toggle("beszel", be); }

