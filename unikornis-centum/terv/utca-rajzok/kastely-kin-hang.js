/* 🎵 Kincstár — hangok és zene (minta, 2027-01-02). A kódkörben a közös hangkészletre kerül (SZABALYOK 15. pont); a motor a src/dobo-hang.js mintájára készült.
   Minden hangot a böngésző állít elő. A dallam saját szerzemény: erdei, középkori hangulat (d-dór, 6/8), lant, furulya, kézidob.
     KINHANG.szol(név, késés)  suhog · valik · koppan · erme · zacsko · lada · szeker · jo · veg
     KINHANG.zene.kezd() / all() / szint(0 számolás, 1 jó válasz) / megy()     KINHANG.nema(true): próbához, minden néma */
var KINHANG = (function () {
  var C = null, KI = null, VISSZ = null, NEMA = false, LANT = {};
  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function zaj(c) { if (c._zaj) return c._zaj; var b = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0), i; for (i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return c._zaj = b; }
  function kapcsol(c) {                                          /* mesterhang + kőterem-visszhang */
    var k = c.createDynamicsCompressor(), g = c.createGain(), r = c.createConvolver(), rg = c.createGain(), n = Math.round(c.sampleRate * 1.3), b = c.createBuffer(2, n, c.sampleRate), j, i, d;
    for (j = 0; j < 2; j++) { d = b.getChannelData(j); for (i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); }
    r.buffer = b; rg.gain.value = .1; g.gain.value = NEMA ? 0 : .8; g.connect(k); g.connect(r); r.connect(rg); rg.connect(k); k.connect(c.destination); VISSZ = rg; return g;
  }
  function burok(c, ki, t, fel, le, v) { var g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + fel); g.gain.exponentialRampToValueAtTime(.0001, t + fel + le); g.connect(ki); return g; }
  function osz(c, ki, tip, f, t, d, det) { var o = c.createOscillator(); o.type = tip; o.frequency.setValueAtTime(f, t); if (det) o.detune.value = det; o.connect(ki); o.start(t); o.stop(t + d + .05); return o; }
  function zajos(c, ki, t, d, tip, f, q) { var s = c.createBufferSource(), b = c.createBiquadFilter(); s.buffer = zaj(c); s.loop = true; b.type = tip; b.frequency.setValueAtTime(f, t); b.Q.value = q || 1; s.connect(b); b.connect(ki); s.start(t, Math.random() * .5); s.stop(t + d + .05); return b; }
  /* pengetett húr (Karplus–Strong), hangonként egyszer kiszámolva */
  function hur(c, m) {
    var k = m + '@' + c.sampleRate; if (LANT[k]) return LANT[k];
    var f = hz(m), N = Math.max(2, Math.round(c.sampleRate / f - .5)), n = Math.round(c.sampleRate * (m < 55 ? 1.9 : 1.4)), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0), i, e = 0, cs = 0, fog = m > 70 ? .4985 : .4975;
    for (i = 0; i < N; i++) { e = e * .45 + (Math.random() * 2 - 1) * .55; d[i] = e; }
    for (i = N; i < n; i++) d[i] = (d[i - N] + (i > N ? d[i - N - 1] : 0)) * fog;
    for (i = 0; i < n; i++) cs = Math.max(cs, Math.abs(d[i])); for (i = 0; i < n; i++) d[i] *= Math.min(1, (n - i) / 2000) / cs;
    return LANT[k] = { b: b, r: f * (N + .5) / c.sampleRate };
  }
  function penget(c, ki, m, t, v) { var h = hur(c, m), s = c.createBufferSource(), g = c.createGain(); s.buffer = h.b; s.playbackRate.value = h.r; g.gain.value = v; s.connect(g); g.connect(ki); s.start(t); }
  function furulya(c, ki, m, t, d, v) {
    var f = hz(m), g = c.createGain(), l = c.createOscillator(), lg = c.createGain();
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .045); g.gain.setValueAtTime(v, t + Math.max(.05, d - .07)); g.gain.linearRampToValueAtTime(.0001, t + d); g.connect(ki);
    l.frequency.value = 5.2; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(d > .5 ? f * .006 : 0, t + Math.min(.4, d)); l.connect(lg); l.start(t); l.stop(t + d + .05);
    [['sine', 1, 1], ['triangle', 1, .35], ['sine', 2, .13], ['sine', 3, .05]].forEach(function (x) { var a = c.createGain(), o; a.gain.value = x[2]; a.connect(g); o = osz(c, a, x[0], f * x[1], t, d); lg.connect(o.frequency); });
    zajos(c, burok(c, ki, t, .01, .07, v * .35), t, .09, 'bandpass', f * 2, 1.5);
  }
  function csendul(c, k, t, f, v, h) { [[1, 1], [1.51, .55], [2.37, .5], [3.31, .28]].forEach(function (x) { osz(c, burok(c, k, t, .002, h / x[0], v * x[1]), 'sine', f * x[0], t, h); }); }
  function kurt(c, k, m, t, d, v) { [-6, 6].forEach(function (q) { var f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(1500, t + .06); f.connect(burok(c, k, t, .03, d, v)); osz(c, f, 'sawtooth', hz(m), t, d, q); }); }
  var H = {
    suhog: function (c, k, t) { var v = .85 + Math.random() * .3, b = zajos(c, burok(c, k, t, .07, .13, .75), t, .21, 'bandpass', 900 * v, 1.1); b.frequency.exponentialRampToValueAtTime(4200 * v, t + .11); b.frequency.exponentialRampToValueAtTime(1800 * v, t + .2); zajos(c, burok(c, k, t + .15, .003, .035, .4), t + .15, .05, 'lowpass', 1300); },
    valik: function (c, k, t) { zajos(c, burok(c, k, t, .002, .03, .3), t, .04, 'bandpass', 2600, 2); var b = zajos(c, burok(c, k, t + .03, .03, .09, .22), t + .03, .13, 'bandpass', 1600, 1.2); b.frequency.exponentialRampToValueAtTime(5200, t + .14); penget(c, k, 74, t + .02, .32); penget(c, k, 81, t + .08, .32); },
    koppan: function (c, k, t) { osz(c, burok(c, k, t, .003, .09, .4), 'sine', 170, t, .1).frequency.exponentialRampToValueAtTime(70, t + .08); zajos(c, burok(c, k, t, .002, .03, .2), t, .04, 'lowpass', 1400); },
    erme: function (c, k, t) { csendul(c, k, t, 2350 + Math.random() * 500, .13, .42); },
    zacsko: function (c, k, t) { zajos(c, burok(c, k, t, .006, .09, .8), t, .1, 'lowpass', 700); [0, .035, .06].forEach(function (d) { csendul(c, k, t + d, 2600 + Math.random() * 900, .05, .16); }); },
    lada: function (c, k, t) { osz(c, burok(c, k, t, .003, .16, .6), 'triangle', 150, t, .17).frequency.exponentialRampToValueAtTime(62, t + .13); zajos(c, burok(c, k, t, .002, .05, .3), t, .06, 'bandpass', 900, 1.5); },
    szeker: function (c, k, t) { [0, .16, .34, .55].forEach(function (d, i) { H.lada(c, k, t + d); if (i < 3) csendul(c, k, t + d + .05, 2500 + i * 200, .03, .2); }); },
    jo: function (c, k, t) { [62, 66, 69, 74, 78, 81].forEach(function (m, i) { penget(c, k, m, t + i * .045, .34); }); csendul(c, k, t + .3, hz(98), .05, .7); furulya(c, k, 81, t + .16, .16, .09); furulya(c, k, 86, t + .32, .42, .1); },
    veg: function (c, k, t) { [[62, 0, .16], [69, .18, .16], [74, .36, .3], [69, .72, .14], [74, .88, .14], [78, 1.04, 1]].forEach(function (x) { kurt(c, k, x[0], t + x[1], x[2] + .12, .13); if (x[0] > 62) kurt(c, k, x[0] - 5 - (x[0] === 78 ? 4 : 0), t + x[1], x[2] + .1, .07); }); [62, 66, 69, 74, 78, 81, 86].forEach(function (m, i) { penget(c, k, m, t + 1.06 + i * .04, .3); }); [0, .11, .2, .27].forEach(function (d) { csendul(c, k, t + 1.35 + d, 2400 + d * 2600, .05, .5); }); }
  };
  /* ── a dallam: [hang, hossz nyolcadban], 24 ütem: A · B furulyán, aztán A lanton. Saját szerzemény ── */
  var NY = .205, A = [[[74, 2], [76, 1], [77, 2], [79, 1]], [[81, 3], [77, 2], [74, 1]], [[76, 2], [77, 1], [76, 2], [72, 1]], [[74, 3], [69, 3]], [[74, 2], [76, 1], [77, 2], [81, 1]], [[79, 2], [83, 1], [81, 2], [79, 1]], [[77, 1], [76, 1], [74, 1], [76, 2], [72, 1]], [[74, 5]]],
    B = [[[81, 2], [83, 1], [84, 2], [81, 1]], [[79, 3], [76, 2], [72, 1]], [[77, 2], [79, 1], [81, 2], [77, 1]], [[76, 3], [69, 3]], A[4], A[5], [[77, 1], [76, 1], [74, 1], [76, 1], [74, 1], [72, 1]], [[74, 5]]],
    DAL = A.concat(B, A), AK = { d: [50, 57, 62, 65], C: [48, 55, 60, 64], G: [43, 55, 59, 62], F: [41, 53, 57, 60], a: [45, 52, 57, 60] }, KIS = ['d', 'd', 'C', 'a', 'd', 'G', 'C', 'd', 'F', 'C', 'd', 'a', 'd', 'G', 'C', 'd', 'd', 'd', 'C', 'a', 'd', 'G', 'C', 'd'];
  function utem(c, ki, t, i) {
    var a = AK[KIS[i]], lant = i > 15, p = 0;
    [[0, 0, .34], [1, 1, .17], [2, 2, .2], [3, 3, .25], [4, 2, .17], [5, 1, .17]].forEach(function (x) { penget(c, ki, a[x[1]], t + x[0] * NY, x[2]); });
    DAL[i].forEach(function (x) { var tt = t + p * NY; if (lant) { penget(c, ki, x[0], tt, .4); if (x[1] > 2) penget(c, ki, x[0] - 12, tt + .02, .16); } else furulya(c, ki, x[0], tt, x[1] * NY * .95, .135); p += x[1]; });
    [[0, .5, 105], [3, .26, 118], [5, .15, 130]].forEach(function (x) { osz(c, burok(c, ki, t + x[0] * NY, .004, .16, x[1]), 'sine', x[2], t + x[0] * NY, .18).frequency.exponentialRampToValueAtTime(58, t + x[0] * NY + .12); zajos(c, burok(c, ki, t + x[0] * NY, .002, .03, x[1] * .25), t + x[0] * NY, .04, 'lowpass', 900); });
    if (i % 2) [2, 5].forEach(function (x) { zajos(c, burok(c, ki, t + x * NY, .003, .06, .05), t + x * NY, .07, 'highpass', 6500); });
  }
  var ERO = [.3, .42], ALIG = .09, Z = { g: null, ido: null, kov: 0, i: 0, szint: 0, ero: 0 }, UT = NY * 6;
  function motor() { var AC = window.AudioContext || window.webkitAudioContext; if (!C) { if (!AC) return null; C = new AC(); KI = kapcsol(C); } if (C.state === 'suspended') C.resume(); return C; }
  function szol(nev, kes) { var c = motor(); if (c && H[nev]) H[nev](c, KI, c.currentTime + .01 + (kes || 0)); }
  function figyel() {
    if (!Z.g) return; if (document.hidden) return all(); if (C.state !== 'running') { Z.kov = C.currentTime + .1; return; }
    var e = window.speechSynthesis && speechSynthesis.speaking ? ALIG : ERO[Z.szint]; if (e !== Z.ero) { Z.g.gain.setTargetAtTime(e, C.currentTime, e < Z.ero ? .08 : .35); Z.ero = e; }
    if (Z.kov < C.currentTime) Z.kov = C.currentTime + .05; while (Z.kov < C.currentTime + .4) { utem(C, Z.g, Z.kov, Z.i % DAL.length); Z.kov += UT; Z.i++; }
  }
  function kezd() { if (Z.g) return; var c = motor(); if (!c) return; Z.g = c.createGain(); Z.g.gain.value = Z.ero = ERO[0]; Z.g.connect(KI); Z.kov = c.currentTime + .1; Z.i = 0; Z.szint = 0; Z.ido = setInterval(figyel, 100); }
  function all() { clearInterval(Z.ido); if (Z.g) { var g = Z.g; Z.g = null; g.gain.setTargetAtTime(.0001, C.currentTime, .08); setTimeout(function () { g.disconnect(); }, 700); } }
  /* ellenőrzés hangszóró nélkül: kiszámolja a hangot, és méri (csúcs, átlag) */
  function mer(mi, mp) {
    var c = new OfflineAudioContext(1, Math.round(44100 * mp), 44100), g = c.createGain(), i, n = Math.ceil(mp / UT); g.gain.value = .8;
    if (typeof mi === 'function') mi(c, g, { penget: penget, furulya: furulya, kurt: kurt }); else if (mi === 'zene') { var z = c.createGain(); z.gain.value = ERO[1]; z.connect(g); for (i = 0; i < n; i++) utem(c, z, .05 + i * UT, i % DAL.length); } else H[mi](c, g, .05);
    g.connect(c.destination); return c.startRendering().then(function (b) { var d = b.getChannelData(0), cs = 0, s = 0; for (i = 0; i < d.length; i++) { cs = Math.max(cs, Math.abs(d[i])); s += d[i] * d[i]; } return { csucs: Math.round(cs * 1000) / 1000, atlag: Math.round(Math.sqrt(s / d.length) * 1000) / 1000, adat: d }; });
  }
  return { szol: szol, mer: mer, H: H, DAL: DAL, nema: function (b) { NEMA = b; if (KI) KI.gain.value = b ? 0 : .8; }, nemaE: function () { return NEMA; }, zene: { kezd: kezd, all: all, szint: function (n) { Z.szint = n; }, megy: function () { return !!Z.g; } } };
})();

/* ═════ a kipróbálható minta képe: kártyák a posztón; szoveg = a feladat felirata (1–2 sor), rovid = nagyobb betűvel ═════ */
function jatekkep(a, b, szet, v, szoveg, rovid) {
  var n = b - a + 1, egy = 0, i, w1 = 50, w2 = 78, k = 11, W; for (i = a; i <= b; i++) if (i < 10) egy++;
  W = egy * w1 + (n - egy) * w2 + (n - 1) * k; if (W > 850) { var m = 850 / W; w1 *= m; w2 *= m; k *= m; }
  var s = szamasztal(900, 118, 330);
  s += '<path d="' + rr(rovid ? 290 : 190, 16, rovid ? 320 : 520, 84, 16) + '" fill="#fffaf0" stroke="#a8792a" stroke-width="2.4"/>' + (rovid ? betu(szoveg[0], 450, 52, 28) + betu(szoveg[1], 450, 84, 22, '#5a4a80', 600) : betu(szoveg[0], 450, 50, 23, '#3f3260', 600) + betu(szoveg[1], 450, 82, 23, '#3f3260', 600));
  return s + kartyasor(a, b, { x: 0, W: 900, y: 186, w1: w1, w2: w2, h: 72, k: k, ks: 0, m: Math.min(38, w1 * .72), sorba: 20, szet: szet, v: v, vt: 5 });
}
