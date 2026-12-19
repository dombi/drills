/* 💃 Bálterem — feladatképek a RENDEZÉSI ELV szerint (2026-12-19). A kastely-bal-targyak.js után töltődik.
   Alapgondolat: bajnoki tábla. Sor = kitől indulunk, oszlop = kivel. Soronként haladva semmi nem marad ki; ami kétszer szerepel, az az átló két oldalán áll. */
function lapka(W, H) { return balfal(W, H) + '<rect width="' + W + '" height="' + H + '" fill="#fffaf4" opacity=".5"/>' + keretlec(10, 10, W - 10, H - 10, 18); }
function cella(x, y, w, h, c, o) { return '<rect x="' + R(x - w / 2 + 3) + '" y="' + R(y - h / 2 + 3) + '" width="' + R(w - 6) + '" height="' + R(h - 6) + '" rx="10" fill="' + c + '" fill-opacity="' + (o || 1) + '" stroke="#b9a8d8" stroke-width="1.6"/>'; }
/* fej(i) = a sor eleje, ofej(j) = az oszlop teteje, jel(i, j) = a mező rajza, all(i, j) = '' | 'ures' | 'fel' | 'kod' | 'halv' | 'nincs' */
function tabla(o) {
  var s = lapka(900, o.H || 480), i, j, x, y, all;
  for (j = 0; j < o.m; j++) s += Fo(o.x + j * o.w, o.y - o.h / 2 - 8, 0, 1, o.ofej(j));
  for (i = 0; i < o.n; i++) {
    y = o.y + i * o.h; s += Fo(o.fx, y, 0, 1, o.fej(i));
    for (j = 0; j < o.m; j++) {
      x = o.x + j * o.w; all = o.all(i, j);
      if (all === 'nincs') continue;
      if (all === 'ures') { s += cella(x, y, o.w, o.h, '#d9d0ea', .55); continue; }
      if (all === 'fel') s += '<rect class="lukt" x="' + R(x - o.w / 2 - 2) + '" y="' + R(y - o.h / 2 - 2) + '" width="' + R(o.w + 4) + '" height="' + R(o.h + 4) + '" rx="14" fill="#ffd95e"/>';
      if (all === 'kod') continue;
      s += '<g' + (all === 'halv' ? ' opacity=".2"' : '') + '>' + cella(x, y, o.w, o.h, '#fffdf8') + Fo(x, y, 0, 1, o.jel(i, j)) + '</g>';
    }
  }
  return s;
}

/* ── a mező rajzai: balra a sor, jobbra az oszlop színe ── */
function gyalog(x, c) { return Fo(x, 22, 0, .9, P('M-15 0 C-15 -8 -9 -8 -8 -14 C-5 -22 -6 -28 -6 -32 C-14 -38 -12 -54 0 -54 C12 -54 14 -38 6 -32 C6 -28 5 -22 8 -14 C9 -8 15 -8 15 0Z', c, 1.9) + F('M-6 -44 C-5 -48 -3 -49 0 -50', 2)); }
function mez(x, c) { return Fo(x, 0, 0, .86, P('M-9 -20 C-4 -15 4 -15 9 -20 L24 -11 L18 2 L12 -1 V21 H-12 V-1 L-18 2 L-24 -11Z', c, 1.9) + F('M-8 -10 V14', 2)); }
function labda(s) { var b = P(El(0, 0, 12, 12), '#fffdf8', 1.8, '#5a4a6e') + T('M0 -5.5 L5.3 -1.7 L3.2 4.4 H-3.2 L-5.3 -1.7Z', '#5a4a6e'), i; for (i = 0; i < 5; i++) b += '<g transform="rotate(' + i * 72 + ')">' + L('M0 -5.5 V-11', '#5a4a6e', 1.5, 1) + '</g>'; return Fo(0, 0, 0, s, b); }
var TEMAK = {
  kez: { r: 1, jel: function (a, b) { return Fo(0, 0, 0, .92, fog(a, b)); } },
  sakk: { r: 1, jel: function (a, b) { for (var s = '', i = 0; i < 10; i++) s += '<rect x="' + (-45 + (i % 5) * 18) + '" y="' + (9 + Math.floor(i / 5) * 9) + '" width="18" height="9" fill="' + (i % 2 ? '#fff4e2' : '#b98a6a') + '" stroke="#7d5438" stroke-width=".8"/>'; return s + gyalog(-24, a) + gyalog(24, b); } },
  foci: { r: 1, jel: function (a, b) { return mez(-34, a) + mez(34, b) + labda(.95); } },
  vonal: { r: 1, jel: function (a, b) { return L('M-34 12 L34 -12', '#5a4a86', 5, 1) + P(El(-34, 12, 10, 10), a, 2) + P(El(34, -12, 10, 10), b, 2); } },
  szia: { r: 0, jel: function (a) { return P('M-34 -26 H34 C46 -26 46 12 34 12 H-14 L-32 28 L-28 12 H-34 C-46 12 -46 -26 -34 -26Z', mix(a, '#ffffff', .55), 2, K(a)) + '<text x="0" y="1" text-anchor="middle" font-size="24" font-weight="700" font-family="Fredoka,Segoe UI,sans-serif" fill="#4a3a6e">Szia!</text>'; } },
  ajandek: { r: 0, jel: function (a, b) { return Fo(-18, 4, 0, 1.2, ajandek(a)) + P('M10 0 H26 V-8 L40 5 L26 18 V10 H10Z', b, 1.7); } },
  vissza: { r: 0, jel: function (a, b) { return P('M-52 24 V0 L-34 -14 L-16 0 V24Z', a, 1.8) + P('M-40 24 V10 H-28 V24Z', '#fff4e2', 1.3) + labda(.8) + mez(34, b); } }
};
/* n: 1 = egy vendég sora, a többi ködben · 2 = mindenki sora · 3 = egy mező és a párja · 4 = a két fél egybeesik (vagy kettő marad) */
function bajnok(n, tema) {
  var t = TEMAK[tema || 'kez'], o = { n: 4, m: 4, x: 300, y: 138, w: 150, h: 92, fx: 130, H: 500 };
  o.fej = function (i) { return Fo(0, 38, 0, .6, bab(KENDO[i], n === 1 && !i)); }; o.ofej = function (j) { return Fo(0, 2, 0, .42, bab(KENDO[j])); };
  o.jel = function (i, j) { return t.jel(KENDO[i], KENDO[j]); };
  o.all = function (i, j) { return n === 1 && i ? 'nincs' : i === j ? (n === 4 && t.r ? 'nincs' : 'ures') : n === 3 ? (i + j === 1 ? 'fel' : 'halv') : n === 4 && t.r && i > j ? 'nincs' : ''; };
  var s = tabla(o);
  if (n === 1) { s += kod(535, 322, 700, 280, 9, true); for (var i = 1; i < 4; i++) s += Fo(o.fx, o.y + i * o.h, 0, 1, o.fej(i)); }
  return s;
}

/* ── pontok között vonalak: k pont már végzett; minden vonal annak a pontnak a színe, ahonnan húztuk ── */
function pontok(k) {
  var s = lapka(900, 470), q = [], i, j, m;
  for (i = 0; i < 5; i++) { var a = (-90 + i * 72) * Math.PI / 180; q.push([R(285 + 170 * Math.cos(a)), R(245 + 170 * Math.sin(a))]); }
  for (i = 0; i < k; i++) for (j = i + 1; j < 5; j++) { var d = 'M' + q[i].join(' ') + ' L' + q[j].join(' '); s += L(d, K(KENDO[i]), 10, 1) + L(d, KENDO[i], 6.5, 1); }
  for (i = 0; i < 5; i++) s += (i === k - 1 ? '<circle class="lukt" cx="' + q[i][0] + '" cy="' + q[i][1] + '" r="44" fill="url(#kzFeny)"/>' : '') + P(El(q[i][0], q[i][1], 19, 19), KENDO[i], 2.4) + F('M' + (q[i][0] - 11) + ' ' + (q[i][1] - 3) + ' C' + (q[i][0] - 9) + ' ' + (q[i][1] - 10) + ' ' + (q[i][0] - 4) + ' ' + (q[i][1] - 12) + ' ' + q[i][0] + ' ' + (q[i][1] - 12), 2.4);
  /* jobbra ugyanaz sorban: melyik pontból hány új vonal indult */
  for (i = 0; i < k; i++) { s += P(El(560, 95 + i * 72, 15, 15), KENDO[i], 2); for (j = i + 1, m = 0; j < 5; j++, m++) s += Fo(630 + m * 64, 95 + i * 72, 0, .6, TEMAK.vonal.jel(KENDO[i], KENDO[j])); if (i === 4) s += L('M600 383 H640', '#b9a8d8', 4, .7); }
  return s;
}

/* ── futók: aki beért, kilép a sorból ── n: 0–3 = ennyien értek be */
function verseny(n) {
  var s = lapka(900, 400), i, hely = [[620, 250, 110], [510, 280, 80], [730, 300, 60]], f = ['1.', '2.', '3.'];
  for (i = 2; i >= 0; i--) { var h = hely[i]; s += P('M' + (h[0] - 54) + ' 360 V' + h[1] + ' H' + (h[0] + 54) + ' V360Z', i ? BAL.krem : mix(ARANY, '#ffffff', .25), 2.3) + F('M' + (h[0] - 48) + ' ' + (h[1] + 6) + ' H' + (h[0] + 46), 2.4) + '<text x="' + h[0] + '" y="' + (h[1] + 46) + '" text-anchor="middle" font-size="30" font-weight="700" font-family="Fredoka,Segoe UI,sans-serif" fill="#4a3a6e">' + f[i] + '</text>'; if (i < n) s += Fo(h[0], h[1] - 2, 0, .9, bab(KENDO[i])); else if (i === n) s += '<ellipse class="lukt" cx="' + h[0] + '" cy="' + (h[1] - 3) + '" rx="44" ry="12" fill="#ffd95e"/>'; }
  for (i = 0; i < 5; i++) { var x = 70 + i * 82; s += i < n ? '<ellipse cx="' + x + '" cy="352" rx="28" ry="7" fill="none" stroke="#b9a8d8" stroke-width="2.4" stroke-dasharray="6 6"/>' : Fo(x, 350, 0, .9, bab(KENDO[i])); }
  return s;
}

/* ── számlépcső: k oszlop kirakva, a többi ködben ── */
function szamlepcso(k) {
  var s = lapka(900, 450), t, j, x;
  for (t = 1; t < 10; t++) { x = t * 92 - 10; if (t <= k) for (j = 0; j < t; j++) s += Fo(x, 80 + j * 37 + 30, 0, .6, szkartya(j)); s += Fo(x, 52, 0, .8, szkartya(t)); }
  if (k < 9) { var a = k * 92 + 36; s += kod((a + 874) / 2 + 12, 245, 890 - a, 300, 23, true); }
  return s;
}

/* ── táncpárok: a sor és az oszlop más csoport, ezért nincs tükörpár ── k sor kész */
function tanctabla(k) {
  var s = tabla({ n: 4, m: 5, x: 270, y: 150, w: 128, h: 88, fx: 120, H: 500, fej: function (i) { return Fo(0, 38, 0, .56, diszBab(i, 0)); }, ofej: function (j) { return Fo(0, 2, 0, .46, diszBab(j, 1)); },
    jel: function (i, j) { return Fo(-21, 34, 0, .46, diszBab(i, 0)) + Fo(21, 34, 0, .46, diszBab(j, 1)); }, all: function (i) { return i < k ? '' : 'kod'; } });
  if (k < 4) { s += kod(535, 150 + (k + 3) * 44, 700, (4 - k) * 88 + 20, 15, true); for (var i = k; i < 4; i++) s += Fo(120, 150 + i * 88, 0, 1, Fo(0, 38, 0, .56, diszBab(i, 0))); }
  return s;
}

/* ── a kényes hely előre: 0, 1, 2, 3-ból háromjegyű, minden szám más ── n = ennyi hely van betöltve (a 2, aztán a 0, aztán az 1) */
function kenyes(n) {
  var s = lapka(900, 400), i, rak = [2, 0, 1], x;
  for (i = 0; i < 3; i++) { x = 330 + i * 120; s += (i === n ? '<rect class="lukt" x="' + (x - 52) + '" y="42" width="104" height="122" rx="18" fill="#ffd95e"/>' : '') + '<rect x="' + (x - 44) + '" y="50" width="88" height="106" rx="14" fill="#fffdf8" stroke="#8a7ab0" stroke-width="2.4"/>' + (i < n ? Fo(x, 103, 0, 1.5, szkartya(rak[i])) : ''); }
  for (i = 0; i < 4; i++) { var h = rak.indexOf(i), volt = h >= 0 && h < n, tilt = n === 0 && i === 0; x = 270 + i * 120; if (volt) { s += '<rect x="' + (x - 36) + '" y="240" width="72" height="80" rx="12" fill="none" stroke="#b9a8d8" stroke-width="2.4" stroke-dasharray="7 7"/>'; continue; } s += '<g' + (tilt ? ' opacity=".38"' : '') + '>' + Fo(x, 280, 0, 1.3, szkartya(i)) + '</g>' + (tilt ? L('M' + (x - 30) + ' 314 L' + (x + 30) + ' 246', '#d0566a', 6, .9) : ''); }
  return s;
}

/* ── két gombóc: ugyanaz a tábla, de az átló is él: csoki–csoki egyszer van ── n: 1 = minden sor · 2 = egy mező és a párja · 3 = egybeesik */
var IZ = ['#a8704a', '#f3a8c0', '#f6df9a'];
function gomboc(x, y, c) { return Fo(x, y, 0, 1, P('M-19 8 C-22 -22 22 -22 19 8 C16 14 11 8 7 13 C3 17 -3 8 -8 13 C-12 16 -17 13 -19 8Z', c, 2) + F('M-12 -4 C-10 -10 -6 -13 0 -13', 2.4)); }
function fagyi(n) {
  return tabla({ n: 3, m: 3, x: 350, y: 150, w: 170, h: 108, fx: 170, H: 470, fej: function (i) { return Fo(0, 0, 0, 1.4, gomboc(0, 4, IZ[i])); }, ofej: function (j) { return gomboc(0, -22, IZ[j]); },
    jel: function (i, j) { return P('M-46 12 H46 C42 34 20 38 0 38 C-20 38 -42 34 -46 12Z', '#cfe0f6', 2) + gomboc(-19, 4, IZ[i]) + gomboc(19, 4, IZ[j]) + F('M-36 18 C-32 26 -24 30 -16 32', 2); },
    all: function (i, j) { return n === 2 ? (i + j === 1 ? 'fel' : 'halv') : n === 3 && i > j ? 'nincs' : ''; } });
}

/* ── kivonás: a kétjegyű számok, amikben van 5-ös ── n: 1 = mind · 2 = ami nem kell, elhalványul */
function szaztabla(n) {
  var s = lapka(900, 470), t, e, k;
  for (t = 1; t < 10; t++) for (e = 0; e < 10; e++) { k = t === 5 || e === 5; s += '<g' + (n === 2 && !k ? ' opacity=".16"' : '') + '><rect x="' + (44 + e * 82) + '" y="' + (30 + (t - 1) * 46) + '" width="74" height="40" rx="9" fill="' + (n === 2 && k ? '#ffe9a0' : '#fffdf8') + '" stroke="#8a7ab0" stroke-width="1.8"/><text x="' + (81 + e * 82) + '" y="' + (59 + (t - 1) * 46) + '" text-anchor="middle" font-size="25" font-weight="600" font-family="Fredoka,Segoe UI,sans-serif" fill="#4a3a6e">' + t + e + '</text></g>'; }
  return s;
}
