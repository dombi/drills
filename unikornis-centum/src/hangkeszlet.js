/* ============ 5c2) 🎵 HANGKÉSZLET — a pályák közös hangmotorja (Kincstár 1. kód-kör, 2027-01-02; a dobo-hang.js-ből kiemelve) ============
   Szabály (terv/SZABALYOK-mini-vilag.md, 15. pont): a motort másolni tilos. Egy új világ hangja = HANGKESZLET.uj({…}), és csak a saját hangtábláját és dallamát írja meg.
   Minden hangot a böngésző állít elő. A hangok a játék hang-kapcsolójához kötöttek (mentes.hang); a zenének világonként külön kapcsolója van (P()[mezo] === 0:
   kikapcsolta), és a hanggal együtt hallgat. Felolvasás alatt a zene elhalkul, a világból kilépve vagy a lap elrejtésekor magától elhallgat.
   uj(C): { haz: a világ neve (JL.bhHaz), mester: összhangerő, visszhang: 0 vagy a kőterem visszhangjának ereje, hangok: { név: function (c, ki, t, mi) }, mezo: a zene-kapcsoló
     a mentésben, zene: { utem: function (c, ki, t, hányadik), db: hány ütem a dallam, hossz: egy ütem másodpercben, ero: [hangerő a szint(0…) szerint], alig: felolvasás alatt } }
     → { szol(név, mi, késés), zene: { kezd, all, van, valt, szint, megy }, mer(név vagy "zene", másodperc) }   mer: hangszóró nélkül kiszámolja, és megméri (csúcs, átlag)
   Hangszerek: burok · osz · zajos · hz · penget (lant) · furulya · kurt · csendul (érme). */
var HANGKESZLET = (function () {
function zaj(c) { if (c._zaj) return c._zaj; var b = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return c._zaj = b; }
function burok(c, ki, t, fel, le, v) { var g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + fel); g.gain.exponentialRampToValueAtTime(.0001, t + fel + le); g.connect(ki); return g; }
function osz(c, ki, tip, f, t, d, det) { var o = c.createOscillator(); o.type = tip; o.frequency.setValueAtTime(f, t); if (det) o.detune.value = det; o.connect(ki); o.start(t); o.stop(t + d + .05); return o; }
function zajos(c, ki, t, d, tip, f, q) { var s = c.createBufferSource(), b = c.createBiquadFilter(); s.buffer = zaj(c); s.loop = true; b.type = tip; b.frequency.setValueAtTime(f, t); b.Q.value = q || 1; s.connect(b); b.connect(ki); s.start(t, Math.random() * .5); s.stop(t + d + .05); return b; }
function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
/* pengetett húr (Karplus–Strong), hangonként egyszer kiszámolva */
var HUROK = {};
function hur(c, m) {
  var k = m + "@" + c.sampleRate; if (HUROK[k]) return HUROK[k];
  var f = hz(m), N = Math.max(2, Math.round(c.sampleRate / f - .5)), n = Math.round(c.sampleRate * (m < 55 ? 1.9 : 1.4)), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0), i, e = 0, cs = 0, fog = m > 70 ? .4985 : .4975;
  for (i = 0; i < N; i++) { e = e * .45 + (Math.random() * 2 - 1) * .55; d[i] = e; }
  for (i = N; i < n; i++) d[i] = (d[i - N] + (i > N ? d[i - N - 1] : 0)) * fog;
  for (i = 0; i < n; i++) cs = Math.max(cs, Math.abs(d[i]));
  for (i = 0; i < n; i++) d[i] *= Math.min(1, (n - i) / 2000) / cs;
  return HUROK[k] = { b: b, r: f * (N + .5) / c.sampleRate };
}
function penget(c, ki, m, t, v) { var h = hur(c, m), s = c.createBufferSource(), g = c.createGain(); s.buffer = h.b; s.playbackRate.value = h.r; g.gain.value = v; s.connect(g); g.connect(ki); s.start(t); }
function furulya(c, ki, m, t, d, v) {
  var f = hz(m), g = c.createGain(), l = c.createOscillator(), lg = c.createGain();
  g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .045); g.gain.setValueAtTime(v, t + Math.max(.05, d - .07)); g.gain.linearRampToValueAtTime(.0001, t + d); g.connect(ki);
  l.frequency.value = 5.2; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(d > .5 ? f * .006 : 0, t + Math.min(.4, d)); l.connect(lg); l.start(t); l.stop(t + d + .05);
  [["sine", 1, 1], ["triangle", 1, .35], ["sine", 2, .13], ["sine", 3, .05]].forEach(function (x) { var a = c.createGain(), o; a.gain.value = x[2]; a.connect(g); o = osz(c, a, x[0], f * x[1], t, d); lg.connect(o.frequency); });
  zajos(c, burok(c, ki, t, .01, .07, v * .35), t, .09, "bandpass", f * 2, 1.5);
}
function csendul(c, k, t, f, v, h) { [[1, 1], [1.51, .55], [2.37, .5], [3.31, .28]].forEach(function (x) { osz(c, burok(c, k, t, .002, h / x[0], v * x[1]), "sine", f * x[0], t, h); }); }
function kurt(c, k, m, t, d, v) { [-6, 6].forEach(function (q) { var f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(1500, t + .06); f.connect(burok(c, k, t, .03, d, v)); osz(c, f, "sawtooth", hz(m), t, d, q); }); }

/* mesterhang: hangerő, kérésre a kőterem visszhangja, a végén egy kompresszor, hogy semmi ne csattanjon */
function mester(c, C) {
  var k = c.createDynamicsCompressor(), g = c.createGain(); g.gain.value = C.mester; g.connect(k); k.connect(c.destination);
  if (C.visszhang) {
    var r = c.createConvolver(), rg = c.createGain(), n = Math.round(c.sampleRate * 1.3), b = c.createBuffer(2, n, c.sampleRate), j, i, d;
    for (j = 0; j < 2; j++) { d = b.getChannelData(j); for (i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); }
    r.buffer = b; rg.gain.value = C.visszhang; g.connect(r); r.connect(rg); rg.connect(k);
  }
  return g;
}
function uj(C) {
  var KI = null, Z = { ido: null, kov: 0, i: 0, szint: 0, g: null, ero: 0 }, M = C.zene;
  /* a hang csak futó hangmotorral szól (a böngésző az első koppintásig felfüggeszti): addig a kérés elveszik, nem torlódik */
  function motor() { var c = ac(); if (!c) return null; if (c.state === "suspended") { try { c.resume(); } catch (e) { /* csendes: hang nélkül is játszható */ } } if (!KI) KI = mester(c, C); return c; }
  function szol(nev, mi, kes) { if (!mentes.hang || window.__UC_GYORS) return; var c = motor(); if (!c || !C.hangok[nev]) return; try { C.hangok[nev](c, KI, c.currentTime + .01 + (kes || 0), mi); } catch (e) { elnyelt("hang:" + C.haz, e); } }
  function itt() { return !!JL && JL.bhHaz === C.haz; }
  function van() { var p = P(); return !!mentes.hang && !(p && p[C.mezo] === 0); }
  function figyel() {
    var c = AC; if (!c || !Z.g) return;
    if (!van() || document.hidden || !itt()) { all(); return; }   /* a pályáról bármerre kilép: a zene magától elhallgat */
    if (c.state !== "running") { Z.kov = c.currentTime + .1; return; }
    var ero = window.speechSynthesis && speechSynthesis.speaking ? M.alig : M.ero[Z.szint];
    if (ero !== Z.ero) { Z.g.gain.setTargetAtTime(ero, c.currentTime, ero < Z.ero ? .08 : .4); Z.ero = ero; }
    if (Z.kov < c.currentTime) Z.kov = c.currentTime + .05;   /* a lap aludt: nem pótol */
    while (Z.kov < c.currentTime + .4) { M.utem(c, Z.g, Z.kov, Z.i % M.db); Z.kov += M.hossz; Z.i++; }
  }
  function kezd() {
    if (Z.g || !van() || window.__UC_GYORS) return; var c = motor(); if (!c) return;
    Z.g = c.createGain(); Z.g.gain.value = Z.ero = M.ero[0]; Z.g.connect(KI); Z.kov = c.currentTime + .08; Z.i = 0; Z.szint = 0; Z.ido = setInterval(figyel, 100);
  }
  function all() { clearInterval(Z.ido); Z.ido = null; if (Z.g && AC) { var g = Z.g; Z.g = null; g.gain.setTargetAtTime(.0001, AC.currentTime, .06); setTimeout(function () { g.disconnect(); }, 600); } }
  function valt() { var p = P(); if (!mentes.hang) { mentes.hang = true; delete p[C.mezo]; } else if (p[C.mezo] === 0) delete p[C.mezo]; else p[C.mezo] = 0; ment(); if (van()) kezd(); else all(); return van(); }
  document.addEventListener("visibilitychange", function () { if (document.hidden) all(); else if (itt()) kezd(); });
  /* ellenőrzés hangszóró nélkül */
  function mer(mi, mp) {
    var c = new OfflineAudioContext(1, Math.round(44100 * mp), 44100), g = c.createGain(), i; g.gain.value = C.mester;
    if (mi === "zene") { var z = c.createGain(); z.gain.value = M.ero[M.ero.length - 1]; z.connect(g); for (i = 0; i < Math.ceil(mp / M.hossz); i++) M.utem(c, z, .05 + i * M.hossz, i % M.db); } else C.hangok[mi](c, g, .05);
    g.connect(c.destination);
    return c.startRendering().then(function (b) { var d = b.getChannelData(0), cs = 0, s = 0; for (i = 0; i < d.length; i++) { cs = Math.max(cs, Math.abs(d[i])); s += d[i] * d[i]; } return { csucs: Math.round(cs * 1000) / 1000, atlag: Math.round(Math.sqrt(s / d.length) * 1000) / 1000 }; });
  }
  return { szol: szol, mer: mer, nevek: Object.keys(C.hangok), zene: { kezd: kezd, all: all, van: van, valt: valt, szint: function (n) { Z.szint = Math.max(0, Math.min(M.ero.length - 1, n)); }, megy: function () { return !!Z.g; } } };
}
return { uj: uj, burok: burok, osz: osz, zajos: zajos, hz: hz, penget: penget, furulya: furulya, csendul: csendul, kurt: kurt };
})();
