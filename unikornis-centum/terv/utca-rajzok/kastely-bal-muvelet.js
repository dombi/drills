/* 💃 Bálterem — a számolós képernyő: kottaállvány, rajta a művelet-sor (2026-12-19). A kastely-bal-elv.js után töltődik. */
function kocka(c) { return P('M-26 -14 L0 -26 L26 -14 V16 L0 28 L-26 16Z', c, 2.2) + T('M-26 -14 L0 -26 L26 -14 L0 -2Z', '#ffffff', .4) + T('M0 -2 L26 -14 V16 L0 28Z', '#4a2f5a', .18) + L('M-26 -14 L0 -2 L26 -14 M0 -2 V28', K(c), 1.6, .7); }
function toronyAg(n) {
  var c = ['#e4636a', '#4f93dc', '#f2bf3f'], ag = '', k = '', s = lapka(900, 470);
  function ut(x, y, u, v) { var d = 'M' + x + ' ' + y + ' C' + x + ' ' + (y + (v - y) * .55) + ' ' + u + ' ' + (y + (v - y) * .45) + ' ' + u + ' ' + v; ag += L(d, '#6a4a2a', 9) + L(d, '#e8b84a', 5.5); }
  c.forEach(function (p, i) {
    var x = 160 + i * 290;
    if (i && n < 3) { k += Fo(x, 78, 0, 1.1, kocka(p)); return; }
    c.forEach(function (q, j) {
      var y = x + (j - 1) * 96; ut(x, 108, y, 205);
      if (!j || n > 1) c.forEach(function (r, m) { ut(y, 250, y + (m - 1) * 29, 338); k += Fo(y + (m - 1) * 29, 354, 0, .5, kocka(r)); });
      k += Fo(y, 226, 0, .85, kocka(q));
    });
    k += Fo(x, 78, 0, 1.1, kocka(p));
  });
  s += ag + k;
  if (n < 2) s += kod(215, 325, 190, 130, 4, true);
  if (n < 3) s += kod(600, 265, 560, 290, 9, true);
  return s;
}
/* a = művelet jelei, e = eredmény (null, amíg nincs egyenlőségjel), jo = kész */
function allvany(a, e, jo) {
  var s = balfal(900, 250) + '<rect width="900" height="250" fill="#fffaf4" opacity=".35"/>' + marvany(900, 250, 340, 450) + P('M-10 240 H910 V252 H-10Z', ARANY, 1.5), x = 0, db = '', m = a.slice();
  s += '<ellipse cx="450" cy="318" rx="150" ry="12" fill="#4a2f6a" opacity=".2"/>' + Fo(450, 0, 0, 1, tuk(P(szalag([6, 262, 18, 300, 60, 284, 104, 314], 8, 5), ARANY, 2) + P(El(106, 315, 8, 8), ARANY, 1.7)) + P('M-9 200 H9 V290 C6 300 -6 300 -9 290Z', ARANY, 2.1) +
    tuk(P(szalag([360, 196, 420, 190, 420, 120, 384, 128], 6, 3), ARANY, 1.8) + P(szalag([360, 40, 420, 46, 420, 112, 388, 106], 6, 3), ARANY, 1.8)) +
    P('M-372 34 C-250 20 -110 22 0 38 C110 22 250 20 372 34 V198 C250 186 110 188 0 204 C-110 188 -250 186 -372 198Z', '#fffaf0', 2.6, '#8a5f3a') + L('M0 40 V202', '#b89ac0', 2, .6) + L('M-340 60 C-220 48 -110 50 0 64 C110 50 220 48 340 60 M-340 176 C-220 164 -110 166 0 180 C110 166 220 164 340 176', '#c9b8e0', 1.6, .8) +
    P('M-388 200 C-250 188 -110 190 0 206 C110 190 250 188 388 200 V216 C250 206 110 208 0 224 C-110 208 -250 206 -388 216Z', ARANY, 2.3) + F('M-376 204 C-250 194 -110 196 -6 211', 2.2) + P('M0 10 C14 20 16 34 0 48 C-16 34 -14 20 0 10Z', ARANY, 1.8) + rozsa(0, 30, .6, '#f09ab0'));
  function szam(t, c) { var w = Math.max(54, String(t).length * 25 + 28); db += '<g transform="translate(' + (x + w / 2) + ',0)">' + P('M' + (-w / 2 + 4) + ' -34 H' + (w / 2 - 4) + ' L' + w / 2 + ' -30 V30 L' + (w / 2 - 4) + ' 34 H' + (-w / 2 + 4) + ' L' + (-w / 2) + ' 30 V-30Z', c || '#fffdf8', 2.2, '#6a5484') + '<text y="15" text-anchor="middle" font-size="42" font-weight="700" font-family="Fredoka,Segoe UI,sans-serif" fill="#4a3a6e">' + t + '</text></g>'; x += w + 8; }
  function jel(t) { db += '<text x="' + (x + 16) + '" y="15" text-anchor="middle" font-size="44" font-weight="700" font-family="Fredoka,Segoe UI,sans-serif" fill="#8a5aa8">' + t + '</text>'; x += 40; }
  function hely() { db += '<rect class="lukt" x="' + x + '" y="-34" width="54" height="68" rx="10" fill="#fff1b8" stroke="#e0a92e" stroke-width="3"/>'; x += 62; }
  m.forEach(function (t) { /\d/.test(t) ? szam(t) : jel(t); });
  if (e === null) { if (!m.length || !/\d/.test(m[m.length - 1])) hely(); } else { jel('='); if (e === '') hely(); else szam(e, jo ? '#ffe08a' : '#fffdf8'); }
  var sc = Math.min(1, 680 / x);
  return s + '<g transform="translate(' + R(450 - (x - 8) * sc / 2) + ',120) scale(' + R(sc * 100) / 100 + ')">' + db + '</g>' + (jo ? Sz(120, 60, 13, 0) + Sz(780, 70, 12, .8) + Sz(740, 176, 10, 1.5) + Sz(170, 180, 10, 2) : '');
}
/* művelet → közös alak: a tagok és a tényezők sorrendje, az 1-es szorzó nem számít (3·2·1 = 2·3) */
function alak(a) {
  var t = [], j = '+', f = [], o = '·';
  function zar() { t.push(j + f.filter(function (q) { return q !== '·1' && q !== ':1'; }).sort().join('')); f = []; }
  a.forEach(function (x) { if (/\d/.test(x)) f.push(o + +x); else if (x === '+' || x === '−') { zar(); j = x; o = '·'; } else o = x; });
  zar(); return t.sort().join(' ');
}
function ertek(a) { var s = 0, j = 1, p = null, o = '·'; a.forEach(function (x) { if (/\d/.test(x)) p = p === null ? +x : o === '·' ? p * +x : p / +x; else if (x === '+' || x === '−') { s += j * p; p = null; j = x === '+' ? 1 : -1; } else o = x; }); return s + j * p; }
var FELADAT = [
  { cim: 'Futók', k: '5 gyerek fut versenyt, és nincs holtverseny. Hányféleképpen lehet meg az első, a második és a harmadik?', jo: ['5·4·3'], e: 60, kep: [[400, function () { return verseny(0); }], [400, function () { return verseny(1); }], [400, function () { return verseny(2); }]], elv: 'Aki beért, kiesik, ezért mindig eggyel kevesebben maradnak.' },
  { cim: 'Torony', k: '3 színből építünk háromszintes tornyot. Egy szín többször is lehet. Hányféle torony van?', jo: ['3·3·3'], e: 27, kep: [[470, function () { return toronyAg(1); }], [470, function () { return toronyAg(2); }], [470, function () { return toronyAg(3); }]], elv: 'Újra választhatom ugyanazt, ezért minden szinten három szín jöhet.' },
  { cim: 'Kézfogás', k: '4 vendég érkezik, és mindenki mindenkivel egyszer kezet fog. Hány kézfogás lesz?', jo: ['4·3:2', '3+2+1'], e: 6, kep: [[500, function () { return bajnok(1, 'kez'); }], [500, function () { return bajnok(3, 'kez'); }], [500, function () { return bajnok(4, 'kez'); }]], elv: 'Mindenki mindenkivel, de így minden kézfogást kétszer számoltam.', elv2: ['3+2+1', 'Sorban haladok, és mindenkinél csak az új kézfogásokat adom hozzá.'] },
  { cim: 'Ajándék', k: '4 vendég érkezik, és mindenki mindenkinek ad egy ajándékot. Hány ajándék lesz?', jo: ['4·3'], e: 12, kep: [[500, function () { return bajnok(1, 'ajandek'); }], [500, function () { return bajnok(3, 'ajandek'); }], [500, function () { return bajnok(2, 'ajandek'); }]], elv: 'Amit a piros ad a kéknek, az nem ugyanaz, mint amit a kék ad a pirosnak.' },
  { cim: 'Számkártyák', k: 'A 0, 1, 2, 3, 4 kártyákból kétjegyű számot rakunk. A tízes nagyobb, mint az egyes. Hány ilyen szám van?', jo: ['1+2+3+4', '5·4:2'], e: 10, kep: [[470, function () { return agSzam(2); }], [470, function () { return agSzam(3); }], [470, function () { return agSzam(4); }]], elv: 'A tízesek szerint haladok, és az ágakat összeadom, mert nem egyformák.', elv2: ['5·4:2', 'Bármelyik két kártyából csak az egyik sorrend jó, ezért felezek.'] },
  { cim: 'Ötösök', k: 'Hány olyan kétjegyű szám van, amiben szerepel az 5-ös?', jo: ['90−72', '9·10−8·9', '90−8·9', '9·10−72', '10+9−1', '10+8', '9+9'], e: 18, kep: [[470, function () { return szaztabla(1); }], [470, function () { return szaztabla(2); }], [470, function () { return szaztabla(2); }]], elv: 'Az összesből elveszem, ami nem kell.', elv2: ['10+9−1|10+8|9+9', 'A tízesek és az egyesek szerint haladok, de az 55-öt csak egyszer számolom.'] }
];
function bont(s) { return s.match(/\d+|[·:+−]/g); }
function elvSzoveg(f, a) { return f.elv2 && f.elv2[0].split('|').some(function (q) { return alak(bont(q)) === alak(a); }) ? f.elv2[1] : f.elv; }
/* mit felel a játék: jo | szamol (jó művelet, rossz eredmény) | hogyan (jó szám, más művelet) | kep */
function biral(f, a, e) { var m = f.jo.some(function (q) { return alak(bont(q)) === alak(a); }); return m ? (+e === f.e ? 'jo' : 'szamol') : +e === f.e ? 'hogyan' : 'kep'; }
