/* ============ 6k2e) 🪵 FÉNYKÉVE-TISZTÁS (Kanyargó utca, Favágó-udvar → tizesek) — az első zug a közös zug-motoron (zug.js) ============
   Rajzterv: Matekos\allomasok-kanyargo-utca-4-zug-rajzterv.html, ① (mind A, producer 12-11). Kint az utcán a csacsi-szekér marad;
   a koppintásra nyíló belső fantasy: aranyló délután, nyírfák, a közepén kőkör a tűzrakóval. Lakó nincs, vendég a kissárkány.
   • A cél: állomásonként egy fénykéve áll a tűzrakó köré (a kéve 10 fénypálca, levélszalaggal kötve — a pálya a kerek tízeseké).
     Csak a meglévő kévék látszanak, üres hely nincs (tanulság a körte-sorból: a cél ne mutasson hátralévő darabszámot).
   • A pálya vége: a kévék felragyognak; az unikornis lefekszik, a kissárkány mellé száll. Utána: „Koppints a kissárkányra!” →
     belefúj a tűzrakóba, ég a tábortűz, a szikrák felszállnak és csillag lesz belőlük. (Ha nincs kísérő kölyök: „Koppints a tűzre!”)
   • Rossz válasznál a legutóbbi kéve halkan megrezzen (nincs csúfolás).
   • Darabos mód: játékonként 1 holmi 5 darabból, örökre marad. 4 új (Fénypálca-állvány · Rönk-ülőkör · Tündérsátor · Szélcsengő-ág) +
     4 variált a Bokros kert holmijaiból (Borostyán-gomba · Kéve-szekér · Rönkhinta · Forrás-vályú). A 8. után két nyírfa összehajol →
     Csillagtisztás: éjjel, parázsló tűz, csillagfényű kévék; ugyanaz a 8 holmi más színben, méretben, helyen, tükörben.
   Előtag: fk-/FK_ (ütközés ellen). A játék game.js-ébe injektálva fut (zug.js és bokros-kert.js után). */

/* ── rajz-segédek a rajztervről ── */
function fkKeve(x, y, s, csill, ragyog) {
  var o = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
  o += zgFenyfolt(0, -24, ragyog ? 30 : 20, csill ? '#d8e4ff' : '#fff3a0', ragyog ? .8 : .55);
  /* 10 külön látszó pálca (élőpróba előtti javítás, 12-12: a rajzterv vastagságával a játék méretében összefolyt, pohárnak látszott) */
  for (var i = 0; i < 10; i++) { var a = (i - 4.5); o += '<path d="M' + (a * 1.4) + ',0 Q' + (a * .9) + ',-18 ' + (a * 3.6) + ',-46" stroke="' + (csill ? '#9aa6d8' : '#b8901a') + '" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M' + (a * 1.4) + ',0 Q' + (a * .9) + ',-18 ' + (a * 3.6) + ',-46" stroke="' + (csill ? '#eef2ff' : '#ffe066') + '" stroke-width="1.5" stroke-linecap="round" fill="none"/><circle cx="' + (a * 3.6) + '" cy="-46" r="2.2" fill="#fffbe0" stroke="' + (csill ? '#9aa6d8' : '#e0b030') + '" stroke-width=".6"/>'; }
  return o + '<path d="M-6,-18 Q0,-14 6,-18" stroke="#5a9a4a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M5,-18 q8,-2 9,5" stroke="#5a9a4a" stroke-width="2.4" fill="none"/></g>';
}
/* a tűzrakó: all 0 = kialudt hamu, 1 = ég, 2 = parázs (éjjel) */
function fkTuz(x, y, s, all) {
  var o = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
  if (all === 1) o += zgFenyfolt(0, -20, 48, '#ffb04a', .5); if (all === 2) o += zgFenyfolt(0, -6, 30, '#ff8a4a', .45);
  o += '<path d="M-24,0 L20,-10 M-20,-10 L24,0" stroke="#7a5a3a" stroke-width="7" stroke-linecap="round"/>';
  if (all === 1) o += '<g>' + (nyugiMod() ? '' : '<animateTransform attributeName="transform" type="scale" values="1,1;1.05,.94;1,1" dur=".9s" repeatCount="indefinite"/>') +
    '<path d="M-18,-4 C-22,-26 -6,-30 -4,-52 C6,-36 20,-30 16,-4 Z" fill="#ff9a3a"/><path d="M-10,-4 C-12,-20 0,-24 0,-38 C8,-26 12,-18 8,-4 Z" fill="#ffd84a"/></g>';
  if (all === 2) o += '<ellipse cx="0" cy="-4" rx="16" ry="5" fill="#ff7a3a" class="zg-ragyog"/>';
  if (!all) o += '<ellipse cx="0" cy="-3" rx="14" ry="4" fill="#9a9090"/>';
  for (var i = 0; i < 9; i++) { var a = Math.PI * 2 * i / 9; o += '<ellipse cx="' + (Math.cos(a) * 34).toFixed(1) + '" cy="' + (Math.sin(a) * 10 - 2).toFixed(1) + '" rx="8" ry="5" fill="' + (all === 2 ? '#6a6a8a' : '#b0a8a0') + '" stroke="#6a6060" stroke-width="1.2"/>'; }
  return o + '</g>';
}
function fkNyirfa(x, y, h, ej) {
  var o = '<path d="M' + (x - 7) + ',' + y + ' C' + (x - 5) + ',' + (y - h * .5) + ' ' + (x - 6) + ',' + (y - h * .8) + ' ' + (x - 3) + ',' + (y - h) + ' L' + (x + 3) + ',' + (y - h) + ' C' + (x + 5) + ',' + (y - h * .7) + ' ' + (x + 6) + ',' + (y - h * .4) + ' ' + (x + 8) + ',' + y + ' Z" fill="' + (ej ? '#c8cce0' : '#f4f0e8') + '" stroke="#8a8478" stroke-width="1.2"/>';
  for (var i = 1; i < 7; i++) o += '<path d="M' + (x - 5) + ',' + (y - h * i / 7) + ' l' + (4 + i % 3) + ',-2" stroke="#4a4440" stroke-width="2" stroke-linecap="round"/>';
  return o + '<circle cx="' + x + '" cy="' + (y - h - 10) + '" r="34" fill="' + (ej ? '#3a5a6a' : '#c8d870') + '" opacity=".85"/><circle cx="' + (x - 22) + '" cy="' + (y - h + 10) + '" r="22" fill="' + (ej ? '#2e4e60' : '#b4cc5a') + '" opacity=".85"/><circle cx="' + (x + 24) + '" cy="' + (y - h + 6) + '" r="24" fill="' + (ej ? '#345468' : '#bcd264') + '" opacity=".85"/>';
}
/* nagy nyírfa (a kép szélén): vastagabb törzs, dúsabb korona */
function fkNagyNyir(x, y, h, s, ej) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + fkNyirfa(0, 0, h, ej) + '</g>'; }
/* a fekhely: levélágy, aranyló levelekből */
function fkAgy(x, y, ej) {
  var c = ej ? ['#6a6aa0', '#3e3e70', '#9a9ad0'] : ['#e0a850', '#9a6a2a', '#f4c870'];
  var o = '<ellipse cx="' + x + '" cy="' + (y + 4) + '" rx="86" ry="14" fill="#1c3028" opacity=".25"/><ellipse cx="' + x + '" cy="' + y + '" rx="80" ry="22" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.5"/>';
  [[-56, -6, 20], [-30, -12, -15], [-4, -14, 30], [24, -12, -25], [50, -6, 10], [-42, 4, -30], [10, 2, 15], [40, 6, -10]].forEach(function (p) {
    o += '<path d="M' + (x + p[0]) + ',' + (y + p[1]) + ' c5,-10 15,-10 17,-2 c-3,7 -13,9 -17,2 z" transform="rotate(' + p[2] + ' ' + (x + p[0]) + ' ' + (y + p[1]) + ')" fill="' + c[2] + '" stroke="' + c[1] + '" stroke-width="1"/>'; });
  return o;
}

/* ── a 8 holmi, mindegyik 5 darab (100×100-as keret, talaj y=92) ── */
var FK_VK = 'stroke-width="2" stroke-linejoin="round"';
function fkPalcak(xs, y0, y1) { return xs.map(function (x) { return '<path d="M' + x + ',' + y0 + ' V' + y1 + '" stroke="#ffe066" stroke-width="3" stroke-linecap="round"/><circle cx="' + x + '" cy="' + (y1 - 1) + '" r="2.6" fill="#fffbe0"/>'; }).join(''); }
var FK_HOLMI = [
 {n: "Fénypálca-állvány", d: [
  '<path d="M20,92 L46,22 M80,92 L54,22" stroke="#8a6a3a" stroke-width="5" stroke-linecap="round"/>',
  '<path d="M27,70 H73" stroke="#8a6a3a" stroke-width="4" stroke-linecap="round"/><path d="M44,20 H56" stroke="#6e4a2e" stroke-width="5" stroke-linecap="round"/>',
  fkPalcak([34, 42, 50], 68, 36),
  fkPalcak([58, 66], 68, 36),
  zgFenyfolt(50, 44, 16, '#fff3a0', .5) + '<path d="M50,26 c-6,-2 -8,6 -2,6 M50,26 c6,-2 8,6 2,6" stroke="#5a9a4a" stroke-width="2.4" fill="none"/>' + zgCsillag(74, 30, 4)]},
 {n: "Rönk-ülőkör", d: [
  '<ellipse cx="50" cy="84" rx="42" ry="10" fill="#c8e0a0" stroke="#8aa868" stroke-width="1.5"/>',
  [[26, 80], [74, 80]].map(function (p) { return '<rect x="' + (p[0] - 9) + '" y="' + (p[1] - 14) + '" width="18" height="16" rx="3" fill="#a87a4a" stroke="#6a4a2a" stroke-width="1.8"/><ellipse cx="' + p[0] + '" cy="' + (p[1] - 14) + '" rx="9" ry="4" fill="#e8c890" stroke="#6a4a2a" stroke-width="1.4"/>'; }).join(''),
  [[38, 94], [62, 94]].map(function (p) { return '<rect x="' + (p[0] - 9) + '" y="' + (p[1] - 14) + '" width="18" height="14" rx="3" fill="#a87a4a" stroke="#6a4a2a" stroke-width="1.8"/><ellipse cx="' + p[0] + '" cy="' + (p[1] - 14) + '" rx="9" ry="4" fill="#e8c890" stroke="#6a4a2a" stroke-width="1.4"/>'; }).join(''),
  '<rect x="41" y="62" width="18" height="16" rx="3" fill="#b88a5a" stroke="#6a4a2a" stroke-width="1.8"/><ellipse cx="50" cy="62" rx="9" ry="4" fill="#f0d8a0" stroke="#6a4a2a" stroke-width="1.4"/>',
  zgFenyfolt(50, 50, 12, '#ffe9a8', .6) + '<rect x="45" y="46" width="10" height="13" rx="3" fill="#ffe08a" stroke="#7a5a2a" stroke-width="1.5"/><path d="M50,46 V42" stroke="#7a5a2a" stroke-width="1.5"/>']},
 {n: "Tündérsátor", d: [
  '<ellipse cx="50" cy="91" rx="42" ry="5" fill="#d8c890" stroke="#a8986a" stroke-width="1.2"/>',
  '<path d="M50,16 L88,90 H12 Z" fill="#f4d48a" stroke="#8a6a3a" stroke-width="2.4" stroke-linejoin="round"/>',
  '<path d="M50,16 L40,90 H60 Z" fill="#c86a4a" stroke="#8a4a2a" stroke-width="1.5"/><path d="M44,90 Q50,62 56,90 Z" fill="#5a3a2a"/>',
  '<path d="M50,16 V4" stroke="#8a6a3a" stroke-width="2"/><path d="M50,4 l14,5 l-14,4 Z" fill="#9ad0f0" stroke="#4a8ab0" stroke-width="1"/>',
  zgFenyfolt(50, 80, 10, '#ffe9a8', .7) + [[30, 54], [38, 40], [62, 40], [70, 54], [78, 72], [22, 72]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.6" fill="#fffbe0" stroke="#e6c96a" stroke-width=".8"/>'; }).join('')]},
 {n: "Szélcsengő-ág", d: [
  '<path d="M18,92 C20,70 16,46 20,22" stroke="#7a5a3a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M12,92 h14" stroke="#5a4028" stroke-width="3" stroke-linecap="round"/>',
  '<path d="M18,24 C40,18 62,20 90,14" stroke="#7a5a3a" stroke-width="5" fill="none" stroke-linecap="round"/>',
  [34, 50].map(function (x, i) { return '<g>' + zgForg(-8, 8, x, 20, 1.6, i * .3) + '<path d="M' + x + ',20 V' + (46 + i * 6) + '" stroke="#8a8aa8" stroke-width="1.2"/><rect x="' + (x - 3) + '" y="' + (46 + i * 6) + '" width="6" height="16" rx="3" fill="' + ['#f4a0a8', '#f8d070'][i] + '" stroke="#6a6a8a" stroke-width="1"/></g>'; }).join(''),
  [66, 82].map(function (x, i) { return '<g>' + zgForg(-8, 8, x, 18, 1.6, .6 + i * .3) + '<path d="M' + x + ',18 V' + (58 + i * 6) + '" stroke="#8a8aa8" stroke-width="1.2"/><rect x="' + (x - 3) + '" y="' + (58 + i * 6) + '" width="6" height="16" rx="3" fill="' + ['#a8dca0', '#a8c0f0'][i] + '" stroke="#6a6a8a" stroke-width="1"/></g>'; }).join(''),
  '<path d="M26,22 q4,-9 10,-4 q-4,6 -10,4 z M60,18 q5,-8 10,-2 q-5,5 -10,2 z M86,14 q2,-9 8,-6 q-2,6 -8,6 z" fill="#8ac070" stroke="#4f8558" stroke-width="1"/><path d="M18,40 c8,4 8,12 2,16" stroke="#c86a8a" stroke-width="2.4" fill="none" stroke-linecap="round"/>']},
 /* variáltak (a Bokros kert holmijaiból) */
 {n: "Borostyán-gomba", d: BK_HOLMI[0].d},
 {n: "Kéve-szekér", d: [BK_HOLMI[6].d[0], BK_HOLMI[6].d[1], BK_HOLMI[6].d[2],
  zgFenyfolt(48, 44, 22, '#fff3a0', .5) + [24, 38, 52, 66].map(function (x) { return '<g transform="translate(' + x + ' 54) scale(.55)">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { var a = i - 4.5; return '<path d="M' + (a * 1.6) + ',0 Q' + (a * .3) + ',-18 ' + (a * 3) + ',-46" stroke="#ffe066" stroke-width="3" stroke-linecap="round" fill="none"/>'; }).join('') + '<path d="M-6,-18 Q0,-14 6,-18" stroke="#5a9a4a" stroke-width="5" fill="none"/></g>'; }).join(''),
  BK_HOLMI[6].d[4]]},
 {n: "Rönkhinta", d: [
  '<g transform="translate(14 0)">' + '<path d="M-6,92 C-4,60 -6,36 -2,10 L6,10 C8,36 8,60 10,92 Z" fill="#f4f0e8" stroke="#8a8478" stroke-width="1.5"/><path d="M-3,30 l5,-2 M-3,52 l6,-2 M-3,72 l5,-2" stroke="#4a4440" stroke-width="2.2" stroke-linecap="round"/></g>',
  '<path d="M18,22 C44,16 70,18 94,12" stroke="#d8d2c4" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M18,22 C44,16 70,18 94,12" stroke="#8a8478" stroke-width="1.2" fill="none"/>',
  '<path d="M44,18 V70 M76,15 V70" stroke="#c8b898" stroke-width="2"/>',
  '<rect x="38" y="68" width="44" height="9" rx="4.5" fill="#a87a4a" stroke="#6a4a2a" ' + FK_VK + '/><ellipse cx="38" cy="72.5" rx="3" ry="4.5" fill="#e8c890" stroke="#6a4a2a" stroke-width="1.2"/><ellipse cx="82" cy="72.5" rx="3" ry="4.5" fill="#e8c890" stroke="#6a4a2a" stroke-width="1.2"/>',
  '<circle cx="20" cy="8" r="16" fill="#c8d870" opacity=".9"/><circle cx="46" cy="10" r="12" fill="#b4cc5a" opacity=".9"/><circle cx="74" cy="6" r="13" fill="#bcd264" opacity=".9"/><circle cx="92" cy="10" r="9" fill="#c8d870" opacity=".9"/><circle cx="30" cy="4" r="2.5" fill="#fffbe0"/><circle cx="66" cy="2" r="2.5" fill="#fffbe0"/>']},
 {n: "Forrás-vályú", d: [
  '<path d="M18,92 L22,68 H78 L82,92 Z" fill="#b8b0a8" stroke="#6a6260" ' + FK_VK + '/><path d="M30,80 h10 M54,84 h12" stroke="#8a827a" stroke-width="1.5"/>',
  '<path d="M60,68 V28 Q72,20 84,28 V68 Z" fill="#a8a098" stroke="#6a6260" ' + FK_VK + '/><path d="M60,40 H48" stroke="#7a6a5a" stroke-width="4" stroke-linecap="round"/>',
  '<ellipse cx="50" cy="69" rx="26" ry="4" fill="#9fd0ff" stroke="#6a9ac8" stroke-width="1"/>',
  '<path d="M48,40 C42,46 44,58 44,68" stroke="#bfe4ff" stroke-width="4" fill="none" stroke-linecap="round"/>' + (nyugiMod() ? '' : '<circle cx="44" cy="62" r="2" fill="#fff"><animate attributeName="cy" values="44;68" dur="1s" repeatCount="indefinite"/></circle>'),
  '<path d="M60,30 q6,-8 12,-2 q6,-6 12,0" stroke="#5f9a5f" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="22" cy="66" r="3.5" fill="#f5a0b8"/><circle cx="80" cy="66" r="3.5" fill="#fff"/>' + zgCsillag(38, 64, 3) + zgCsillag(60, 66, 2.5)]}
];

/* ── a futó tisztás állapota ── */
var FK = null;   /* { n: hány kéve áll, vege, eg: a csillagok a szikrákból } */
var FK_KEVE_HELY = [[-88, 8], [88, 8], [-56, -24], [56, -24], [0, -36]];   /* a tűzrakóhoz képest (×H.tuz[2]) */
function fkKevekSVG(H, n, uj) {
  var t = H.tuz, s = '';
  for (var i = 0; i < n; i++) {
    var p = FK_KEVE_HELY[i], x = t[0] + p[0] * t[2], y = t[1] + p[1] * t[2];
    s += '<g' + (i === n - 1 ? ' id="fk-keve-uj"' + (uj ? ' class="bl-be"' : '') : '') + '>' + fkKeve(x, y, 1.45 * t[2], H.ej, FK && FK.vege) + '</g>';
  }
  return s;
}
/* a cél-réteg: a tűzrakó (kőkör) + a kévék + a szikrákból lett csillagok (a holmik MÖGÖTT) */
function fkCelSVG(H) {
  FK = { n: 0, vege: false };
  var t = H.tuz;
  return '<g id="fk-cel" pointer-events="none"><g id="fk-eg"></g><g id="fk-tuz"><g id="fk-tuz-r">' + fkTuz(t[0], t[1], t[2], H.ej ? 2 : 0) + '</g></g><g id="fk-kevek"></g></g>';
}
/* 0 … 1: a letett darabokkal áll a kéve kéve mellé (állomásonként egy) */
function fkCelAllit(H, f) {
  var g = blEl("fk-kevek"); if (!g || !FK) return;
  var n = Math.max(0, Math.min(5, Math.round(f * 5)));
  if (n === FK.n && g.firstChild) return;
  var uj = n > FK.n; FK.n = n;
  g.innerHTML = fkKevekSVG(H, n, uj);
}
function fkRossz() { zgRezzen(FK && FK.n > 0 ? "fk-keve-uj" : "fk-tuz-r"); }
/* PÁLYA VÉGE (a lefekvés elején): a kévék felragyognak */
function fkVege(H) {
  if (!FK) FK = { n: 5 };
  FK.vege = true; FK.n = 5;
  var g = blEl("fk-kevek"); if (g) { g.innerHTML = fkKevekSVG(H, 5, false); g.classList.add("bl-be"); }
  hangCsilla();
}
/* a felső réteg: a lüktető karika (hová koppints) + a lángcsóva */
function fkFelsoSVG() {
  return zgFelsoSVG('<circle id="fk-lukt" class="zg-lukt" cx="0" cy="0" r="58" fill="none" stroke="#fff4c8" stroke-width="5" style="display:none"/><g id="fk-fuj"></g>');
}
/* a tűz meggyullad + a szikrák felszállnak és csillag lesz belőlük (a tisztás egén maradnak, amíg itt vagyunk) */
function fkGyujt(H, kesz) {
  var t = H.tuz, r = blEl("fk-tuz-r"), eg = blEl("fk-eg");
  if (r) { r.innerHTML = fkTuz(t[0], t[1], t[2], 1); r.classList.add("bl-be"); }
  hangCsilla();
  var cel = [[t[0] - 150, 70], [t[0] - 60, 120], [t[0] + 30, 60], [t[0] + 120, 110], [t[0] + 200, 76], [t[0] - 230, 130]];
  var kesz2 = function () {
    if (eg) eg.innerHTML = cel.map(function (c) { return '<g class="zg-ragyog">' + zgCsillag(c[0], c[1], 7, H.ej ? '#e6ecff' : '#fff6b0') + '</g>'; }).join('');
    if (kesz) kesz();
  };
  if (blGyors() || nyugiMod() || !eg) { kesz2(); return; }
  eg.innerHTML = cel.map(function (c, i) { return '<circle data-i="' + i + '" cx="' + t[0] + '" cy="' + (t[1] - 60) + '" r="4" fill="#ffd84a"/>'; }).join('');
  var szik = eg.querySelectorAll("circle"), t0 = performance.now();
  requestAnimationFrame(function lep(most) {
    if (!eg.isConnected) return;
    var u = Math.min(1, (most - t0) / 1700);
    Array.prototype.forEach.call(szik, function (c, i) {
      var v = Math.max(0, Math.min(1, u * 1.3 - i * .05)), x0 = t[0], y0 = t[1] - 60, x = x0 + (cel[i][0] - x0) * v + Math.sin(v * 9 + i) * 12 * (1 - v), y = y0 + (cel[i][1] - y0) * v;
      c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", y.toFixed(1));
    });
    if (u < 1) requestAnimationFrame(lep); else kesz2();
  });
}
/* a lángcsóva a kissárkány szájából a tűzrakóig: kinyúlik, lobog, közben lánggömbök gurulnak benne, aztán visszahúzódik */
function fkFuj(a, b, kesz) {
  var g = blEl("fk-fuj"); if (!g || blGyors() || nyugiMod()) { if (kesz) kesz(); return; }
  var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy), sz = Math.atan2(dy, dx) * 180 / Math.PI;
  var gomb = '';
  for (var i = 0; i < 5; i++) gomb += '<g data-i="' + i + '"><circle r="8" fill="#ffb04a" opacity=".9"/><circle r="4.5" fill="#fff0a0"/></g>';
  g.innerHTML = '<g transform="translate(' + a[0].toFixed(1) + ',' + a[1].toFixed(1) + ') rotate(' + sz.toFixed(1) + ')">' +
    '<path id="fk-cs1" fill="#ff7a2e" opacity=".9"/><path id="fk-cs2" fill="#ffb84a"/><path id="fk-cs3" fill="#fff3b8"/>' + gomb + '</g>';
  var c1 = blEl("fk-cs1"), c2 = blEl("fk-cs2"), c3 = blEl("fk-cs3"), gs = g.querySelectorAll("g[data-i]"), t0 = performance.now(), T = 1300;
  /* egy csóva-réteg: a szájnál keskeny, a végén kiszélesedik, a hegye lekerekített; w = félszélesség a végén */
  var csova = function (h, w, r) {
    if (h < 2) return "";
    return "M0 " + (-r) + "Q" + (h * .55).toFixed(1) + " " + (-w * .7).toFixed(1) + " " + (h * .9).toFixed(1) + " " + (-w).toFixed(1) +
      "Q" + (h + w * .9).toFixed(1) + " 0 " + (h * .9).toFixed(1) + " " + w.toFixed(1) +
      "Q" + (h * .55).toFixed(1) + " " + (w * .7).toFixed(1) + " 0 " + r + "Z";
  };
  requestAnimationFrame(function lep(most) {
    if (!g.isConnected) return;
    var u = Math.min(1, (most - t0) / T);
    var ki = Math.min(1, u / .25), vissza = u > .8 ? (u - .8) / .2 : 0;   /* 0–25%: kinyúlik · 80–100%: a szájtól elszakad és elfogy */
    var h = L * ki * (1 - vissza * .35), lob = 1 + Math.sin(most / 45) * .12 + Math.sin(most / 23) * .06;
    var tov = L * vissza * .7;   /* visszahúzódáskor a csóva eleje a tűz felé csúszik */
    [[c1, 1, 22], [c2, .86, 14], [c3, .66, 7]].forEach(function (c) {
      c[0].setAttribute("d", csova(Math.max(0, h * c[1] - tov), c[2] * lob * (1 - vissza * .5), c[2] * .25));
      c[0].setAttribute("transform", "translate(" + tov.toFixed(1) + ",0)");
    });
    Array.prototype.forEach.call(gs, function (e, i) {
      var v = ((most - t0) / 420 + i / 5) % 1, x = Math.min(h, L) * v + tov;
      e.setAttribute("transform", "translate(" + x.toFixed(1) + "," + (Math.sin(v * 7 + i * 2) * 6).toFixed(1) + ") scale(" + (0.5 + v * .8).toFixed(2) + ")");
      e.setAttribute("opacity", u < .1 || vissza > .7 ? "0" : "1");
    });
    if (u < 1) requestAnimationFrame(lep); else { g.innerHTML = ''; if (kesz) kesz(); }
  });
}
/* a kissárkány felébred (a lefekvéskor összegömbölyödött): újra a röptében rajzolt alakja, lebeg */
function fkKsEbred(ks) {
  var r = ks.el.querySelector("#kiser-rebben"), fl = ks.el.querySelector("#kiser-flip > g");
  if (fl) fl.classList.add("kiser-lebeg");
  if (r && typeof lenyRajz === "function") r.innerHTML = '<g transform="scale(' + KISER.meret + ')">' +
    (lenyKolyokAlak() === "fioka" ? shKolyokRajz(lenyPal(), { cls: "kiser" }) : lenyRajz(lenyKolyokAlak(), lenyPal(), { cls: "kiser" })) + '</g>';
}
/* a kissárkány a tűzrakó mellé repül (onnan, ahol most van), a tűz felé fordul; ha odaért: kesz(száj-pont) */
function fkKsOdarepul(ks, t, kesz) {
  var old = ks.x < t[0] ? -1 : 1, cel = { x: t[0] + old * 205 * t[2] / 1.4, y: t[1] - 58, t0: Infinity, nez: -old };
  fkKsEbred(ks);
  ks.oduba = cel;
  var szaj = function () { return [ks.x - old * 24, ks.y - 30]; };
  if (blGyors() || nyugiMod()) { ks.x = cel.x; ks.y = cel.y; kesz(szaj()); return; }
  var t0 = performance.now();
  (function var1() {
    if (!ks.el.isConnected) return;
    if ((Math.abs(ks.x - cel.x) < 4 && Math.abs(ks.y - cel.y) < 4) || performance.now() - t0 > 3000) { setTimeout(function () { kesz(szaj()); }, 250); return; }
    setTimeout(var1, 60);
  })();
}
/* a lefekvés után, az új holmi megmaradása ELŐTT (H.vegeVar): „Koppints a kissárkányra!” → belefúj → ég a tábortűz, szikrákból csillag → k */
function fkVegeVar(H, k) {
  var t = H.tuz, lu = blEl("fk-lukt");
  if (!blEl("fk-tuz-r")) { k(); return; }
  var ks = (typeof _ks !== "undefined" && _ks && _ks.el && _ks.el.isConnected && _ks.el.getAttribute("opacity") !== "0") ? _ks : null;
  var hol = ks ? [ks.x, ks.y - 26] : [t[0], t[1] - 30];
  if (lu) { lu.setAttribute("cx", hol[0].toFixed(0)); lu.setAttribute("cy", hol[1].toFixed(0)); lu.style.display = ""; }
  var szoveg = ks ? "Koppints a kissárkányra!" : "Koppints a tűzre!";
  zgFelirat(szoveg); mondd(szoveg);
  zgVarKopp(function (e) { return zgKozel(e, hol, 90); }, function () {
    if (lu) lu.style.display = "none";
    zgFelirat(null);
    var gyujt = function () {
      zgFelirat("Ég a tábortűz!");   /* hang nélkül is érthető: a felirat mondja ki, mi történik */
      var tov = function () { zgFelirat(null); k(); };
      fkGyujt(H, function () { setTimeout(function () { var le = zgVarKopp(null, function () { clearTimeout(ido); tov(); }); var ido = setTimeout(function () { le(); tov(); }, 1600); }, blGyors() ? 0 : 400); });
    };
    if (ks) fkKsOdarepul(ks, t, function (szaj) { fkFuj(szaj, [t[0], t[1] - 22], gyujt); }); else gyujt();   /* producer (12-12): odarepül, és a szájából fúj tüzet */
  }, function () { zgRezzen("fk-lukt"); }, true);   /* elkapó fázis: a kissárkány a saját kattintását nem engedi tovább */
}

function fkSzoba(o) {
  return zgSzoba(o, { cel: fkCelSVG, celAllit: fkCelAllit, vege: fkVege, vegeVar: fkVegeVar, rossz: function () { fkRossz(); }, felso: function () { return fkFelsoSVG(); } });
}

/* ═════ 1. A FÉNYKÉVE-TISZTÁS (aranyló délután; balra a nyírfa-kapu az utcára) ═════ */
var FK_DEFS = '<defs>' + zgEg("fk-eg-nap", "#ffe2a8", "#ffd49a") + zgEg("fk-eg-este", "#6a5a9a", "#d89a8a", "#f4c08a") +
  zgEg("fk-ret", "#bcd88a", "#9cc070") + zgEg("fk-eg-ej", "#141c48", "#2e3a78") + zgEg("fk-ret-ej", "#2e5a5a", "#24465a") + '</defs>';
function fkHatter(v) {
  var este = v && v.ns === "este", s = ZG_CSS + ZG_DEFS + FK_DEFS;
  s += '<rect width="1200" height="560" fill="url(#' + (este ? "fk-eg-este" : "fk-eg-nap") + ')"/>';
  s += este ? zgCsillagok(40, 0, 1200, 0, 200, 11) : zgFenyfolt(1010, 90, 90, '#fff6c8', .75) + '<circle cx="1010" cy="90" r="40" fill="#fff3c0"/>';
  /* távoli dombok + a tisztás */
  s += '<path d="M0,280 Q90,232 190,262 T400,254 T610,242 T820,258 T1020,240 T1200,256 V350 H0 Z" fill="#9cba6a"/>';
  s += '<path d="M0,334 Q300,314 600,322 T1200,330 V560 H0 Z" fill="url(#fk-ret)"/>';
  /* nyírfák a hátsó sorban */
  s += fkNagyNyir(300, 300, 120, 1, 0) + fkNagyNyir(560, 290, 100, .9, 0) + fkNagyNyir(960, 300, 130, 1, 0);
  /* a nyírfa-kapu balra (onnan jön az utcáról): két nagy nyírfa, a koronájuk összeér */
  s += fkNagyNyir(30, 380, 240, 1.15, 0) + fkNagyNyir(150, 372, 220, 1.05, 0) +
    '<path d="M36,150 C70,110 120,110 150,150" stroke="#9ab85a" stroke-width="16" fill="none" stroke-linecap="round"/><circle cx="64" cy="128" r="5" fill="#fff"/><circle cx="118" cy="126" r="5" fill="#f5a0b8"/>';
  /* jobb szélen nagy nyírfák */
  s += fkNagyNyir(1110, 390, 250, 1.15, 0) + fkNagyNyir(1176, 360, 190, 1, 0);
  /* kitaposott ösvény a kaputól a kőkörig */
  [[120, 362, 22], [190, 374, 23], [262, 384, 24], [340, 394, 25], [420, 402, 26], [500, 408, 27], [580, 412, 27]].forEach(function (p) {
    s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + (p[2] * .36).toFixed(1) + '" fill="#e2cfa0" stroke="#b09a6a" stroke-width="2"/>'; });
  /* fűcsomók, pitypang */
  [[60, 470], [250, 520], [480, 540], [760, 530], [1000, 520], [1150, 470], [880, 350], [400, 344]].forEach(function (p) {
    s += '<path d="M' + p[0] + ',' + p[1] + ' q-6,-14 -10,-18 M' + p[0] + ',' + p[1] + ' q0,-16 2,-22 M' + p[0] + ',' + p[1] + ' q6,-12 12,-16" stroke="#6a9a4a" stroke-width="3" fill="none" stroke-linecap="round"/>'; });
  s += fkAgy(600, 470, false);   /* a fekhely */
  s += zgSzentjanos(este ? [[180, 260], [420, 230], [640, 270], [820, 230], [1040, 280], [300, 470], [900, 500]] : [[200, 230], [520, 210], [860, 240], [380, 480], [980, 500]], este ? "#f8ffb0" : "#fff6a8");
  return s;
}
/* a 8 holmi helye: hátul a nyírfák előtt (Fénypálca-állvány · Tündérsátor · Kéve-szekér · Rönkhinta), elöl a füvön a többi */
var FK_NAP_T = [
  zgHolmiTargy(FK_HOLMI, 0, 300, 352, [190, 392], [[0, 0, 1]]),
  zgHolmiTargy(FK_HOLMI, 1, 200, 488, [310, 392], [[0, 0, 1.2]]),
  zgHolmiTargy(FK_HOLMI, 2, 440, 352, [330, 392], [[0, 0, 1.15]]),
  zgHolmiTargy(FK_HOLMI, 3, 410, 494, [520, 392], [[0, 0, 1]]),
  zgHolmiTargy(FK_HOLMI, 4, 880, 494, [990, 392], [[0, 0, 1.25]], "zg-boros"),   /* nagy, borostyánszínű lámpás-gomba */
  zgHolmiTargy(FK_HOLMI, 5, 960, 352, [860, 392], [[0, 0, 1.1]]),
  zgHolmiTargy(FK_HOLMI, 6, 1090, 352, [1000, 392], [[0, 0, 1.1]]),
  zgHolmiTargy(FK_HOLMI, 7, 1060, 482, [1140, 394], [[0, 0, 1.1]])
];

/* ═════ 2. A CSILLAGTISZTÁS (a 8. holmi után két nyírfa összehajol; előtte semmi sem jelzi) ═════
   Éjjel, parázsló tűz, csillagfényű kévék; ugyanaz a 8 holmi más színben, méretben, tükörben, más helyen. Jobbra a visszakapu. */
function fkEjHatter(v) {
  var s = ZG_CSS + ZG_DEFS + FK_DEFS;
  s += '<rect width="1200" height="560" fill="url(#fk-eg-ej)"/>' + zgCsillagok(90, 0, 1200, 0, 240, 3);
  s += zgFenyfolt(200, 90, 70, '#fff6d0', .35) + '<circle cx="200" cy="90" r="30" fill="#fff6d0"/>';
  s += '<path d="M0,280 Q90,236 190,262 T400,250 T610,244 T820,258 T1020,238 T1200,256 V350 H0 Z" fill="#24405a"/>';
  s += '<path d="M0,334 Q300,316 600,322 T1200,330 V560 H0 Z" fill="url(#fk-ret-ej)"/>';
  s += fkNagyNyir(280, 300, 110, 1, 1) + fkNagyNyir(820, 296, 120, 1, 1);
  /* a visszakapu jobbra: két összehajló nyírfa, köztük a délutáni tisztás fénye */
  s += '<path d="M1070,350 C1060,280 1080,240 1104,226 C1128,240 1148,280 1138,350 Z" fill="url(#fk-eg-nap)" opacity=".85"/>' + zgFenyfolt(1104, 290, 48, '#ffe6b0', .4) +
    fkNagyNyir(1060, 352, 120, 1, 1) + fkNagyNyir(1150, 352, 120, 1, 1) + '<path d="M1062,236 C1080,196 1128,196 1146,236" stroke="#e8ecff" stroke-width="6" fill="none"/>';
  s += fkNagyNyir(20, 390, 240, 1.1, 1);
  [[60, 360, 20], [150, 380, 24], [260, 398, 26], [380, 410, 27], [960, 400, 26], [1050, 380, 24]].forEach(function (p) {
    s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + (p[2] * .36).toFixed(1) + '" fill="#8a94b8" stroke="#5e6a90" stroke-width="2"/>'; });
  s += fkAgy(480, 470, true);   /* ezüst levélágy a fekhely */
  s += zgSzentjanos([[110, 300], [300, 250], [520, 290], [700, 240], [880, 300], [1000, 250], [240, 480], [900, 520], [1120, 450]], "#c8ff9a");
  return s;
}
var FK_EJ_T = [
  zgHolmiTargy(FK_HOLMI, 0, 180, 356, [290, 392], [[-30, 0, .8], [30, 4, .7]], "zg-csill"),     /* két kisebb fénypálca-állvány, csillagfényű */
  zgHolmiTargy(FK_HOLMI, 1, 1010, 488, [900, 392], [[0, 0, 1]], "zg-ezust"),                    /* ezüst rönk-ülőkör */
  zgHolmiTargy(FK_HOLMI, 2, 960, 352, [860, 392], [[0, 0, .9, 1]], "zg-kek"),                   /* kisebb, tükrözött, kék sátor */
  zgHolmiTargy(FK_HOLMI, 3, 300, 486, [190, 392], [[0, 0, 1.2, 1]], "zg-viola"),                /* nagyobb, tükrözött, lila szélcsengő */
  zgHolmiTargy(FK_HOLMI, 4, 420, 354, [320, 392], [[-34, 6, .55], [12, 0, .8], [52, 10, .45]], "zg-kek"),   /* kék gombák hármasban */
  zgHolmiTargy(FK_HOLMI, 5, 700, 500, [810, 392], [[0, 0, 1, 1]], "zg-ezust"),                  /* tükrözött, ezüst kéve-szekér */
  zgHolmiTargy(FK_HOLMI, 6, 1090, 352, [990, 392], [[0, 0, 1]], "zg-csill"),                    /* csillagfényű rönkhinta */
  zgHolmiTargy(FK_HOLMI, 7, 860, 494, [760, 392], [[0, 0, 1.3]], "zg-viola")                    /* nagyobb, lila forrás-vályú */
];

BELSO.fenykeve = fkSzoba({
  nev: "Fénykéve-tisztás",
  fal: "#c9a86a", padlo: "#9cc070",
  hideg: ["#3a2a40", 0.2], meleg: ["#ffcf80", 0.1],   /* a tisztás a kévékkel aranylóbb lesz (folyamatos) */
  hatter: fkHatter,
  ajto: [178, 392], kint: [80, 384],   /* a nyírfa-kapuból jön; a hosszú úton arra ki, az utcára */
  lampa: [760, 330], feny: { x: 760, y: 340, r: 300, sk: 0.25 },
  tuz: [760, 372, 1.4],
  fekhely: { x: 600, y: 468 },
  darabTargyak: FK_NAP_T,
  /* a 8. holmi után két nyírfa a hátsó sorban összehajol: köztük a csillagos éj */
  ajto2: { x: 560, y: 296, felirat: "Összehajolt a két nyírfa!", rajz: function () {
    return zgFenyfolt(560, 290, 56, '#c8d4ff', .45) +
      '<path d="M522,344 C514,276 534,236 560,222 C586,236 606,276 598,344 Z" fill="url(#fk-eg-ej)"/>' + zgCsillagok(7, 530, 590, 240, 330, 5) +
      fkNyirfa(516, 346, 110, 0) + fkNyirfa(604, 346, 110, 0) +
      '<path d="M518,240 C534,206 586,206 602,240" stroke="#f4f0e8" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M518,240 C534,206 586,206 602,240" stroke="#8a8478" stroke-width="1.2" fill="none"/>' +
      '<path d="M508,344 L478,374 L642,374 L612,344 Z" fill="#c8d4ff" opacity=".22"/>'; } },
  szobak: [fkSzoba({
    nev: "Csillagtisztás",
    fal: "#1c2552", padlo: "#2e5a5a",
    hideg: ["#0e1430", 0.25], meleg: ["#ffb070", 0.08],
    hatter: fkEjHatter,
    ajto: [1030, 392], kint: [1104, 380],
    lampa: [640, 330], feny: { x: 640, y: 340, r: 300, sk: 0.25 },
    tuz: [640, 372, 1.3], ej: true,
    fekhely: { x: 480, y: 468 },
    darabTargyak: FK_EJ_T
  })]
});
blSzobak("fenykeve");
