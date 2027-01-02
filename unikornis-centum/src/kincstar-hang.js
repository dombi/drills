/* ============ 5d2) 🎵 KINCSTÁR-HANG — a Kincstár hangjai és zenéje (1. kód-kör, 2027-01-02) ============
   A jóváhagyott hangos minta (terv/kastely-kincstar-stilusminta.html ✅) hangjai és dallama VÁLTOZATLANUL; a motor a közös hangkeszlet.js. Saját szerzemény:
   erdei, középkori hangulat (d-dór, 6/8), lant, furulya, kézidob, kőterem-visszhang. A zene külön kapcsolója: P().kzene === 0.
     KINHANG.szol(név, –, késés) — suhog: kártya érkezik, elmegy · valik: a szám számjegyekre válik · koppan · erme · zacsko · lada: a láda csukódik · szeker ·
     jo: jó válasz · veg: elkészült egy tárgy   ·   KINHANG.zene.kezd() / all() / szint(0 számolás, 1 jó válasz) / valt() / van() */
var KINHANG = (function (K) {
var burok = K.burok, osz = K.osz, zajos = K.zajos, hz = K.hz, penget = K.penget, furulya = K.furulya, csendul = K.csendul, kurt = K.kurt;
var H = {
  suhog: function (c, k, t) { var v = .85 + Math.random() * .3, b = zajos(c, burok(c, k, t, .07, .13, .75), t, .21, "bandpass", 900 * v, 1.1); b.frequency.exponentialRampToValueAtTime(4200 * v, t + .11); b.frequency.exponentialRampToValueAtTime(1800 * v, t + .2); zajos(c, burok(c, k, t + .15, .003, .035, .4), t + .15, .05, "lowpass", 1300); },
  valik: function (c, k, t) { zajos(c, burok(c, k, t, .002, .03, .3), t, .04, "bandpass", 2600, 2); var b = zajos(c, burok(c, k, t + .03, .03, .09, .22), t + .03, .13, "bandpass", 1600, 1.2); b.frequency.exponentialRampToValueAtTime(5200, t + .14); penget(c, k, 74, t + .02, .32); penget(c, k, 81, t + .08, .32); },
  koppan: function (c, k, t) { osz(c, burok(c, k, t, .003, .09, .4), "sine", 170, t, .1).frequency.exponentialRampToValueAtTime(70, t + .08); zajos(c, burok(c, k, t, .002, .03, .2), t, .04, "lowpass", 1400); },
  erme: function (c, k, t) { csendul(c, k, t, 2350 + Math.random() * 500, .13, .42); },
  zacsko: function (c, k, t) { zajos(c, burok(c, k, t, .006, .09, .8), t, .1, "lowpass", 700); [0, .035, .06].forEach(function (d) { csendul(c, k, t + d, 2600 + Math.random() * 900, .05, .16); }); },
  lada: function (c, k, t) { osz(c, burok(c, k, t, .003, .16, .6), "triangle", 150, t, .17).frequency.exponentialRampToValueAtTime(62, t + .13); zajos(c, burok(c, k, t, .002, .05, .3), t, .06, "bandpass", 900, 1.5); },
  szeker: function (c, k, t) { [0, .16, .34, .55].forEach(function (d, i) { H.lada(c, k, t + d); if (i < 3) csendul(c, k, t + d + .05, 2500 + i * 200, .03, .2); }); },
  jo: function (c, k, t) { [62, 66, 69, 74, 78, 81].forEach(function (m, i) { penget(c, k, m, t + i * .045, .34); }); csendul(c, k, t + .3, hz(98), .05, .7); furulya(c, k, 81, t + .16, .16, .09); furulya(c, k, 86, t + .32, .42, .1); },
  veg: function (c, k, t) { [[62, 0, .16], [69, .18, .16], [74, .36, .3], [69, .72, .14], [74, .88, .14], [78, 1.04, 1]].forEach(function (x) { kurt(c, k, x[0], t + x[1], x[2] + .12, .13); if (x[0] > 62) kurt(c, k, x[0] - 5 - (x[0] === 78 ? 4 : 0), t + x[1], x[2] + .1, .07); }); [62, 66, 69, 74, 78, 81, 86].forEach(function (m, i) { penget(c, k, m, t + 1.06 + i * .04, .3); }); [0, .11, .2, .27].forEach(function (d) { csendul(c, k, t + 1.35 + d, 2400 + d * 2600, .05, .5); }); }
};
/* ── a dallam: [hang, hossz nyolcadban], 24 ütem: A · B furulyán, aztán A lanton. Saját szerzemény ── */
var NY = .205, A = [[[74, 2], [76, 1], [77, 2], [79, 1]], [[81, 3], [77, 2], [74, 1]], [[76, 2], [77, 1], [76, 2], [72, 1]], [[74, 3], [69, 3]], [[74, 2], [76, 1], [77, 2], [81, 1]], [[79, 2], [83, 1], [81, 2], [79, 1]], [[77, 1], [76, 1], [74, 1], [76, 2], [72, 1]], [[74, 5]]],
  B = [[[81, 2], [83, 1], [84, 2], [81, 1]], [[79, 3], [76, 2], [72, 1]], [[77, 2], [79, 1], [81, 2], [77, 1]], [[76, 3], [69, 3]], A[4], A[5], [[77, 1], [76, 1], [74, 1], [76, 1], [74, 1], [72, 1]], [[74, 5]]],
  DAL = A.concat(B, A), AK = { d: [50, 57, 62, 65], C: [48, 55, 60, 64], G: [43, 55, 59, 62], F: [41, 53, 57, 60], a: [45, 52, 57, 60] }, KIS = ["d", "d", "C", "a", "d", "G", "C", "d", "F", "C", "d", "a", "d", "G", "C", "d", "d", "d", "C", "a", "d", "G", "C", "d"];
function utem(c, ki, t, i) {
  var a = AK[KIS[i]], lant = i > 15, p = 0;
  [[0, 0, .34], [1, 1, .17], [2, 2, .2], [3, 3, .25], [4, 2, .17], [5, 1, .17]].forEach(function (x) { penget(c, ki, a[x[1]], t + x[0] * NY, x[2]); });
  DAL[i].forEach(function (x) { var tt = t + p * NY; if (lant) { penget(c, ki, x[0], tt, .4); if (x[1] > 2) penget(c, ki, x[0] - 12, tt + .02, .16); } else furulya(c, ki, x[0], tt, x[1] * NY * .95, .135); p += x[1]; });
  [[0, .5, 105], [3, .26, 118], [5, .15, 130]].forEach(function (x) { osz(c, burok(c, ki, t + x[0] * NY, .004, .16, x[1]), "sine", x[2], t + x[0] * NY, .18).frequency.exponentialRampToValueAtTime(58, t + x[0] * NY + .12); zajos(c, burok(c, ki, t + x[0] * NY, .002, .03, x[1] * .25), t + x[0] * NY, .04, "lowpass", 900); });
  if (i % 2) [2, 5].forEach(function (x) { zajos(c, burok(c, ki, t + x * NY, .003, .06, .05), t + x * NY, .07, "highpass", 6500); });
}
return K.uj({ haz: "kincstar", mester: .8, visszhang: .1, hangok: H, mezo: "kzene", zene: { utem: utem, db: DAL.length, hossz: NY * 6, ero: [.3, .42], alig: .09 } });
})(HANGKESZLET);
