/* ============ 5d) 🎵 DOBÓ-HANG — a Célbadobó hangjai és halk háttérzenéje (2026-12-29) ============
   Terv: terv/dupla-kiszallo-tervlap.html 6. pont. A motor közös (hangkeszlet.js, 2027-01-02), itt csak a saját hangok és a dallam áll: saját szerzemény
   (8 ütem, d-moll, 144-es tempó). A zene külön kapcsolója: P().dzene === 0. Amit a hang jelez, a képen is látszik: némán ugyanúgy játszható. A teljes dallam
   végig szól (a producer, 12-29), számolás közben valamivel halkabban, minden nyíllal erősebben; felolvasás alatt elhalkul.
     DOBOHANG.szol(név, ki) — repul · S · D · T · bull · jo · sok · veg   ·   DOBOHANG.zene.kezd() / all() / szint(0–3) / valt() / van() */
var DOBOHANG = (function (K) {
var burok = K.burok, osz = K.osz, zajos = K.zajos, hz = K.hz;
var H = {
  repul: function (c, k, t, s) { var a = s === "s" ? .55 : 1, b = zajos(c, burok(c, k, t, .3, .2, .5), t, .5, "bandpass", 700 * a, 2.2); b.frequency.exponentialRampToValueAtTime(2900 * a, t + .34); b.frequency.exponentialRampToValueAtTime(1100 * a, t + .5); },
  koppan: function (c, k, t) { osz(c, burok(c, k, t, .004, .13, .8), "sine", 190, t, .14).frequency.exponentialRampToValueAtTime(55, t + .11); zajos(c, burok(c, k, t, .002, .05, .45), t, .06, "lowpass", 1500); },
  csenget: function (c, k, t, db) { for (var i = 0; i < db; i++) osz(c, burok(c, k, t + .12 + i * .13, .005, .17, .26), "triangle", hz(81 + i * 4), t + .12 + i * .13, .18); },
  S: function (c, k, t) { H.koppan(c, k, t); H.csenget(c, k, t, 1); }, D: function (c, k, t) { H.koppan(c, k, t); H.csenget(c, k, t, 2); }, T: function (c, k, t) { H.koppan(c, k, t); H.csenget(c, k, t, 3); },
  bull: function (c, k, t) { H.koppan(c, k, t); [62, 69, 74, 78, 86].forEach(function (m, i) { osz(c, burok(c, k, t + .05, .008, 1.3 - i * .15, .2), "sine", hz(m), t + .05, 1.4); }); },
  jo: function (c, k, t) { [[74, 0], [81, .1]].forEach(function (x) { osz(c, burok(c, k, t + x[1], .006, .2, .24), "triangle", hz(x[0]), t + x[1], .22); }); },
  zug: function (c, k, t) { [0, .2].forEach(function (d) { var o = osz(c, burok(c, k, t + d, .03, .15, .11), "sawtooth", 196, t + d, .2); o.frequency.linearRampToValueAtTime(232, t + d + .08); o.frequency.linearRampToValueAtTime(190, t + d + .18); }); },   /* 🐝 */
  sok: function (c, k, t) { var o = osz(c, burok(c, k, t, .02, .55, .32), "triangle", 460, t, .6); [330, 390, 230, 270, 120].forEach(function (f, i) { o.frequency.exponentialRampToValueAtTime(f, t + .11 * (i + 1)); }); },
  veg: function (c, k, t) { [[74, 0], [78, .12], [81, .24], [86, .36]].forEach(function (x) { var d = x[0] === 86 ? .8 : .16; [-7, 7].forEach(function (q) { osz(c, burok(c, k, t + x[1], .01, d, .13), "sawtooth", hz(x[0]), t + x[1], d, q); }); }); zajos(c, burok(c, k, t + .36, .01, .8, .12), t + .36, .85, "highpass", 6000); }
};
/* a dallam: [hang, hossz nyolcadban]. Saját szerzemény. */
var TEMPO = 60 / 144, UTEM = TEMPO * 4;
var ALAP = [38, 38, 34, 36, 38, 41, 31, 33];
var DAL = [[[69, 3], [74, 3], [72, 2]], [[69, 4], [65, 2], [67, 2]], [[70, 3], [77, 3], [74, 2]], [[76, 4], [72, 4]], [[77, 3], [76, 1], [74, 2], [69, 2]], [[72, 3], [69, 3], [65, 2]], [[70, 2], [74, 2], [79, 3], [77, 1]], [[76, 4], [73, 4]]];
function utem(c, ki, t, i) {   /* basszus, dob, akkord, dallam */
  var h16 = TEMPO / 4, a = ALAP[i], n, f;
  [0, 2, 3, 4, 6, 7, 8, 10, 11, 12, 14, 15].forEach(function (p) { f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 620; f.connect(burok(c, ki, t + p * h16, .006, h16 * 1.3, .3)); osz(c, f, "sawtooth", hz(a), t + p * h16, h16 * 1.4); });
  [0, 6, 8].forEach(function (p) { osz(c, burok(c, ki, t + p * h16, .004, .15, .6), "sine", 150, t + p * h16, .16).frequency.exponentialRampToValueAtTime(44, t + p * h16 + .11); });
  [4, 12].forEach(function (p) { zajos(c, burok(c, ki, t + p * h16, .003, .13, .3), t + p * h16, .14, "bandpass", 1900, .8); });
  for (n = 0; n < 16; n += 2) zajos(c, burok(c, ki, t + n * h16, .002, .035, n % 4 ? .09 : .05), t + n * h16, .04, "highpass", 7500);
  [0, 6, 12].forEach(function (p) { f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 1500; f.connect(burok(c, ki, t + p * h16, .01, h16 * 3.6, .085)); [12, 19, 24].forEach(function (m) { osz(c, f, "sawtooth", hz(a + m), t + p * h16, h16 * 3.8, m === 19 ? 6 : -6); }); });
  var p8 = 0; DAL[i].forEach(function (x) { var tt = t + p8 * h16 * 2, d = x[1] * h16 * 2; f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 3400; f.connect(burok(c, ki, tt, .012, d * .95, .17)); [-8, 8].forEach(function (q) { osz(c, f, "sawtooth", hz(x[0]), tt, d, q); }); osz(c, f, "square", hz(x[0] - 12), tt, d); p8 += x[1]; });
}
return K.uj({ haz: "celbadobo", mester: .55, visszhang: 0, hangok: H, mezo: "dzene",
  zene: { utem: utem, db: 8, hossz: UTEM, ero: [.1, .11, .12, .13], alig: .035 } });   /* a szint(0–3): számolás … kiszálló */
})(HANGKESZLET);
