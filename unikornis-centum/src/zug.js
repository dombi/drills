/* ============ 6k2d0) 🏡 KÖZÖS ZUG-MOTOR (Kanyargó utca: a szabadtéri zugok közös váza, a Bokros kertből kiemelve, 12-11) ============
   Rajzterv: Matekos\allomasok-kanyargo-utca-4-zug-rajzterv.html (0. közös váz). A belső-motor (belso.js) darabos módjára épül:
   játékonként 1 holmi 5 darabból (állomásonként egy darab), örökre marad; 8 holmi után új ajtó → a zug éjszakai változata,
   ott ugyanazok a holmik más színben, méretben, helyen, tükörben (szabály: nyolc-utan-uj-ajto-variacio).
   Egy zug így áll össze:
     BELSO.kulcs = zgSzoba({ nev, hatter, ajto, kint, lampa, feny, fekhely, darabTargyak: [zgHolmiTargy(LISTA, i, x, y, all, peld, szuro), …],
                             ajto2: {…}, szobak: [zgSzoba({…})] }, { cel, celAllit, vege, vegeVar, rossz, bevezet, felso });
   A közös: rajz-segédek (zgForg, zgOssze, zgTukor, zgFenyfolt, zgCsillag, zgCsillagok, zgSzentjanos), ZG_DEFS + ZG_CSS (zg- előtag),
   a kép közepén megjelenő felirat (zgFelirat), koppintásra várás (zgVarKopp), a koppintás helye (zgKozel), szökdelő futás (zgSzalad),
   a holmi a darabos motor szemével (zgHolmiTargy, zgAprosagok). A zug saját rajza a saját fájljában (bokros-kert.js, fenykeve.js, …). */
function zgForg(a, b, x, y, dur, kezd) { if (nyugiMod()) return ""; return '<animateTransform attributeName="transform" type="rotate" values="' + a + ' ' + x + ' ' + y + ';' + b + ' ' + x + ' ' + y + ';' + a + ' ' + x + ' ' + y + '" dur="' + dur + 's" begin="' + (kezd || 0) + 's" repeatCount="indefinite"/>'; }
/* összenőtt vastag körvonal (a varázsalak-stílus): c = {kont, test, belso}, reszek = [{d, anim, fill, vonal, nofeny}] */
function zgOssze(c, reszek) {
  var o = '', f = '', v = '';
  reszek.forEach(function (r) {
    var a = r.anim || '';
    o += '<g>' + a + '<path d="' + r.d + '" fill="' + c.kont + '" stroke="' + c.kont + '" stroke-width="6" stroke-linejoin="round"/></g>';
    f += '<g>' + a + '<path d="' + r.d + '" fill="' + (r.fill || c.test) + '"/>' + (r.nofeny ? '' : '<path d="' + r.d + '" fill="url(#zg-feny)"/>') + '</g>';
    if (r.vonal) v += '<g>' + a + '<path d="' + r.vonal + '" fill="none" stroke="' + c.belso + '" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>';
  });
  return o + f + v;
}
function zgTukor(d) { return d.replace(/(-?\d+\.?\d*),(-?\d+\.?\d*)/g, function (m, x, y) { return (200 - parseFloat(x)) + ',' + y; }); }
function zgFenyfolt(x, y, r, c, o) { return '<circle class="zg-ragyog" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" opacity="' + (o || .6) + '" filter="url(#zg-elmos)"/>'; }
function zgCsillag(x, y, r, c) { return '<path d="M' + x + ',' + (y - r) + ' L' + (x + r * .28) + ',' + (y - r * .28) + ' L' + (x + r) + ',' + y + ' L' + (x + r * .28) + ',' + (y + r * .28) + ' L' + x + ',' + (y + r) + ' L' + (x - r * .28) + ',' + (y + r * .28) + ' L' + (x - r) + ',' + y + ' L' + (x - r * .28) + ',' + (y - r * .28) + ' Z" fill="' + (c || '#fffbe0') + '"/>'; }
function zgCsillagok(n, x0, x1, y0, y1, mag) { var s = '', m = mag || 7; for (var i = 0; i < n; i++) { m = (m * 9301 + 49297) % 233280; var x = x0 + (m / 233280) * (x1 - x0); m = (m * 9301 + 49297) % 233280; var y = y0 + (m / 233280) * (y1 - y0);
  s += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (i % 3 ? 1.4 : 2.2) + '" fill="#fff" opacity="' + (i % 2 ? .55 : .9) + '"/>'; } return s; }
function zgSzentjanos(p, szin) { var s = ''; p.forEach(function (q, i) { s += '<circle class="zg-szj" style="animation-delay:-' + (i * .45).toFixed(2) + 's" cx="' + q[0] + '" cy="' + q[1] + '" r="3.2" fill="' + (szin || "#f8ffb0") + '"/>'; }); return s; }
function zgEg(id, c1, c2, c3) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c1 + '"/>' + (c3 ? '<stop offset=".6" stop-color="' + c2 + '"/><stop offset="1" stop-color="' + c3 + '"/>' : '<stop offset="1" stop-color="' + c2 + '"/>') + '</linearGradient>'; }

var ZG_DEFS = '<defs><filter id="zg-elmos" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<linearGradient id="zg-feny" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a2140" stop-opacity=".18"/></linearGradient>' +
  '<filter id="zg-lila"><feColorMatrix type="matrix" values=".45 .25 .3 0 .22  .3 .4 .3 0 .16  .3 .25 .55 0 .3  0 0 0 1 0"/></filter>' +
  /* a holmik szín-változatai (az éjszakai szobában, és a variált holmiknál) */
  '<filter id="zg-kek"><feColorMatrix type="hueRotate" values="190"/></filter><filter id="zg-ezust"><feColorMatrix type="saturate" values=".25"/></filter>' +
  '<filter id="zg-viola"><feColorMatrix type="matrix" values=".75 .15 .25 0 .08  .15 .45 .15 0 .02  .35 .25 .85 0 .12  0 0 0 1 0"/></filter>' +
  '<filter id="zg-boros"><feColorMatrix type="matrix" values=".9 .3 .05 0 .06  .35 .65 .05 0 .02  .1 .15 .35 0 0  0 0 0 1 0"/></filter>' +   /* borostyán */
  '<filter id="zg-csill"><feColorMatrix type="matrix" values=".55 .25 .25 0 .12  .25 .55 .25 0 .14  .3 .3 .7 0 .22  0 0 0 1 0"/></filter></defs>';   /* csillagfény (éjjel) */
var ZG_CSS = '<style>.zg-ragyog{animation:zgRag 2.6s ease-in-out infinite}@keyframes zgRag{0%,100%{opacity:.45}50%{opacity:.9}}' +
  '.zg-lebeg{animation:zgLeb 3s ease-in-out infinite}@keyframes zgLeb{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}' +
  '.zg-szj{animation:zgSzj 3.4s ease-in-out infinite}@keyframes zgSzj{0%,100%{opacity:.2;transform:translate(0,0)}50%{opacity:1;transform:translate(7px,-9px)}}' +
  '.zg-rezzen{animation:zgRez .55s ease-in-out;transform-box:fill-box;transform-origin:50% 100%}@keyframes zgRez{0%,100%{transform:rotate(0)}30%{transform:rotate(-9deg)}65%{transform:rotate(7deg)}}' +
  '.zg-lukt{animation:zgLukt 1.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes zgLukt{0%,100%{opacity:.95;transform:scale(1)}50%{opacity:.3;transform:scale(1.3)}}' +
  '@media (prefers-reduced-motion:reduce){.zg-ragyog,.zg-lebeg,.zg-szj,.zg-lukt,.zg-rezzen{animation:none}}</style>';

/* ── a holmi a darabos motor szemével. lista = a zug holmi-listája ({n, d: [5 darab, 100×100, talaj y=92]});
   peld = példányok [dx, dy, méret, tükör]: az éjszakai szobában egy holmi lehet 3 gomba vagy 2 ív.
   x, y = talp-közép; all = hol áll mellette az unikornis; szuro = szín (zg-kek / zg-ezust / zg-viola / zg-boros / zg-csill, vagy a zug saját szűrője). ── */
function zgHolmiTargy(lista, i, x, y, all, peld, szuro) {
  var H0 = lista[i], bal = 1e9, jobb = -1e9, fent = 0;
  peld.forEach(function (p) { bal = Math.min(bal, p[0] - 40 * p[2]); jobb = Math.max(jobb, p[0] + 40 * p[2]); fent = Math.max(fent, 90 * p[2] - p[1]); });
  var o = { nev: H0.n, x: x, y: y, all: all, i: i, peld: peld, w: Math.round(jobb - bal), h: Math.round(fent), ox: Math.round((bal + jobb) / 2) };
  o.oy = -o.h / 2;
  o.kor = [x, y + 4, Math.round(o.w * .42)];
  var arnyek = '<ellipse cx="' + o.ox + '" cy="2" rx="' + Math.round(o.w * .46) + '" ry="' + Math.max(4, Math.round(o.w * .06)) + '" fill="#1c3028" opacity=".28"/>';
  o.d = H0.d.map(function (str, k) {
    return function (m) {
      var s = peld.map(function (p) { return '<g transform="translate(' + p[0] + ',' + p[1] + ') scale(' + (p[3] ? -p[2] : p[2]) + ',' + p[2] + ') translate(-50,-92)">' + str + '</g>'; }).join('');
      if (k === 0 && m !== "korv") s = arnyek + s;
      if (szuro && m !== "lila") s = '<g filter="url(#' + szuro + ')">' + s + '</g>';
      return m === "korv" ? '<g opacity=".38">' + s + '</g>' : m === "lila" ? '<g filter="url(#zg-lila)">' + s + '</g>' : s;
    };
  });
  return o;
}
function zgAprosagok(T) {   /* a kész holmik a motor aprósága-soraként (örökre maradnak) */
  return T.map(function (o) {
    return { nev: o.nev, x: o.x + o.ox, y: o.y + o.oy, rajz: function () { return '<g transform="translate(' + o.x + ',' + o.y + ')">' + o.d.map(function (f) { return f("kesz"); }).join('') + '</g>'; } };
  });
}

/* ── a felső réteg (a tárgyak előtt, az unikornis mögött): a zug saját figurái (belul) + a felirat a kép tetején ── */
function zgFelsoSVG(belul) {
  return '<g pointer-events="none">' + (belul || '') +
    '<g id="zg-felirat" style="display:none"><rect id="zg-felirat-r" x="400" y="150" width="400" height="50" rx="24" fill="#fffaf2" stroke="#c9a8e6" stroke-width="3"/>' +
    '<text id="zg-felirat-t" x="600" y="184" font-size="26" font-family="Fredoka,sans-serif" fill="#6a4a8a" text-anchor="middle"></text></g></g>';
}
function zgFelirat(szoveg) {
  var g = blEl("zg-felirat"), r = blEl("zg-felirat-r"), t = blEl("zg-felirat-t"); if (!g) return;
  if (!szoveg) { g.style.display = "none"; return; }
  var w = Math.max(220, szoveg.length * 14 + 50), y = (typeof BL !== "undefined" && BL && BL.haz && BL.haz.feliratY) || 150;   /* feliratY: a szoba kérheti máshová (a Lépes-pincében a lép fölé, ne takarja) */
  t.textContent = szoveg; r.setAttribute("x", (600 - w / 2).toFixed(0)); r.setAttribute("width", w.toFixed(0));
  r.setAttribute("y", y); t.setAttribute("y", y + 34);
  g.style.display = ""; g.classList.remove("bl-be"); void g.getBBox(); g.classList.add("bl-be");
}
/* felirat (+ kimondva), tovább olvasható idő után vagy koppintásra (szabály: a továbblépés ne a felolvasásra várjon) */
function zgMondOlvas(szoveg, ms, k) {
  zgFelirat(szoveg); mondd(szoveg);
  var mehet = false, le = null, ido = setTimeout(function () { if (le) le(); tov(); }, window.__UC_GYORS ? 0 : ms);
  var tov = function () { if (mehet) return; mehet = true; clearTimeout(ido); zgFelirat(null); k(); };
  le = zgVarKopp(null, tov);
}
/* koppintásra (vagy Enterre) vár; talal: a koppintás célja (null = bárhol); melle: rossz helyre koppintott;
   elkap: a kép elkapó fázisában figyel (a kissárkány a saját kattintását nem engedi tovább) */
function zgVarKopp(talal, tovabb, melle, elkap) {
  var svg = blSvg(), kesz = false;
  var le = function () { kesz = true; if (svg) svg.removeEventListener("click", kopp, !!elkap); document.removeEventListener("keydown", bill); };
  var vege = function () { if (kesz) return; le(); tovabb(); };
  var kopp = function (e) { if (!talal || talal(e)) { hangGomb(); vege(); } else if (melle) melle(); };
  var bill = function (e) { if ((e.key === "Enter" || e.code === "NumpadEnter") && !e.repeat) { e.preventDefault(); vege(); } };
  if (window.__UC_GYORS) setTimeout(vege, 0);
  else setTimeout(function () { if (kesz) return; if (svg) svg.addEventListener("click", kopp, !!elkap); document.addEventListener("keydown", bill); }, 600);
  return le;
}
/* a koppintás a kép koordinátáiban közel van-e p-hez (egy holmi takarhatja a célt: nem az elemet nézzük, hanem a helyet) */
function zgKozel(e, p, r) {
  var svg = blSvg(); if (!svg || !svg.getScreenCTM) return true;
  var m = svg.getScreenCTM(); if (!m) return true;
  var q = svg.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; q = q.matrixTransform(m.inverse());
  return Math.abs(q.x - p[0]) < r && Math.abs(q.y - p[1]) < r;
}
/* futás a → b (kis szökdeléssel); gyors módban azonnal. e = a figura <g>-je (az első gyereke tükröződik az irányba) */
function zgSzalad(e, a, b, ms, kesz) {
  if (!e) { if (kesz) kesz(); return; }
  var dir = b[0] < a[0] ? -1 : 1, belul = e.firstChild;
  if (belul) belul.setAttribute("transform", "scale(" + dir + ",1)");
  if (blGyors()) { e.setAttribute("transform", "translate(" + b[0] + "," + b[1] + ")"); if (kesz) kesz(); return; }
  var t0 = performance.now();
  requestAnimationFrame(function lep(most) {
    if (!e.isConnected) return;
    var t = Math.min(1, (most - t0) / ms), x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t - Math.abs(Math.sin(t * Math.PI * 4)) * 9;
    e.setAttribute("transform", "translate(" + x.toFixed(1) + "," + y.toFixed(1) + ")");
    if (t < 1) requestAnimationFrame(lep); else if (kesz) kesz();
  });
}
/* egy elem halk rezzenése (rossz válasznál: nincs csúfolás) */
function zgRezzen(id) {
  var c = blEl(id); if (!c) return;
  c.classList.remove("zg-rezzen"); void c.getBBox(); c.classList.add("zg-rezzen");
  setTimeout(function () { c.classList.remove("zg-rezzen"); }, 600);
}

/* ── egy zug-szoba összerakása: a közös darabos váz + a zug saját horgai (h: cel, celAllit, vege, vegeVar, rossz, bevezet, felso) ── */
function zgSzoba(o, h) {
  var H = o;
  H.szabad = true; H.ablakok = []; H.targyak = []; H.darabos = true;
  H.aprosagok = zgAprosagok(H.darabTargyak);
  h = h || {};
  ["cel", "celAllit", "vege", "vegeVar", "rossz", "bevezet", "felso"].forEach(function (k) {
    if (h[k]) H[k] = function (a, b) { return h[k](H, a, b); };
  });
  if (!H.cel) H.cel = function () { return ''; };
  if (!H.felso) H.felso = function () { return zgFelsoSVG(''); };
  return H;
}

/* ── 🔍 RÁKÖZELÍTÉS (közös darab a „nagy matekos” pályákhoz, a producer döntése 12-12: a matek a mini világ egy tárgyán él).
   A szoba-réteget (o.szoba, SVG <g>) úgy nagyítja, hogy o.keret ([x, y, w, h], a szoba koordinátáiban: pl. a babház ablakai)
   kitöltse a képet (o.vb = a viewBox [x, y, w, h]); közben a matek-réteg (o.matek) előtűnik. be: false → visszafelé (kihúzódik,
   a matek elhalványul). Gyors / nyugi módban azonnal a végén. o.kesz mindig lefut. Minta: babhaz.js (Lámpásház). ── */
function zgKozelit(o) {
  var V = o.vb, K = o.keret, vc = [V[0] + V[2] / 2, V[1] + V[3] / 2], kc = [K[0] + K[2] / 2, K[1] + K[3] / 2];
  var S = Math.min(V[2] / K[2], V[3] / K[3]), ms = o.ms || 650;
  var all = function (t) {   /* t: 0 = a szoba egészben, 1 = ráközelítve */
    var e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, s = Math.exp(Math.log(S) * e);
    var cx = vc[0] + (kc[0] - vc[0]) * e, cy = vc[1] + (kc[1] - vc[1]) * e;
    if (o.szoba) o.szoba.setAttribute("transform", "translate(" + pcF(vc[0]) + " " + pcF(vc[1]) + ") scale(" + s.toFixed(4) + ") translate(" + pcF(-cx) + " " + pcF(-cy) + ")");
    if (o.matek) o.matek.setAttribute("opacity", Math.max(0, Math.min(1, (t - .6) / .4)).toFixed(3));
  };
  var vege = function () { all(o.be ? 1 : 0); if (o.kesz) o.kesz(); };
  if (window.__UC_GYORS || lkCsokkent() || nyugiMod()) { vege(); return; }
  var t0 = performance.now(), el = o.szoba || o.matek;
  all(o.be ? 0 : 1);
  requestAnimationFrame(function lep(most) {
    if (el && !el.isConnected) { if (o.kesz) o.kesz(); return; }
    var t = Math.min(1, (most - t0) / ms);
    all(o.be ? t : 1 - t);
    if (t < 1) requestAnimationFrame(lep); else vege();
  });
}
