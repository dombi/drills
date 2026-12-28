/* ============ 6j5a8) 🖼️ KÉPCSARNOK-RAJZKÉSZLET — a jóváhagyott rajzok (1. kód-kör, 2026-12-27) ============
   Forrás: terv/utca-rajzok/kastely-kep.js (stílusminta ✅, rajzterv ✅), VÁLTOZATLAN formákkal, zárt névtérben. Az eszközöket a ZT_RAJZ.eszkoz, a közös
   díszeket a KASTELY_DISZ adja. Azonosítók: ta-kpc-…, mozgások: zt-… és kpc-… (style.css). A színátmenetek rajzolás közben gyűlnek: defs() a rajz UTÁN.
   ELV: az alsó emelet minden tortán a legkisebb kora (sárga gyertyák), a felső, fehér emelet a korkülönbség (piros-fehér csíkos, fehér szegéllyel): évente csak az alsó kap új gyertyát. */
var KPC_RAJZ = (function (E, D) {
var G = E.G, K = E.K, P = E.P, L = E.L, F = E.F, T = E.T, El = E.El, Sz = E.Sz, Fo = E.Fo, R = E.R, vel = E.vel, mix = E.mix, tincs = E.tincs, ARANY = E.ARANY;
var szalag = D.szalag, iv = D.iv, balLang = D.balLang, damaszt = D.damaszt, pilaszter = D.pilaszter, rozsa = D.rozsa, felho = D.felho;
var GR = {};
var DEFS = '<linearGradient id="ta-kpc-kbFenylo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".5"/><stop offset=".5" stop-color="#ffffff" stop-opacity=".08"/><stop offset="1" stop-color="#7a5a9a" stop-opacity=".18"/></linearGradient><radialGradient id="ta-kpc-kbSelyemF"><stop offset="0" stop-color="#fffdf4" stop-opacity=".95"/><stop offset="1" stop-color="#fffdf4" stop-opacity="0"/></radialGradient><linearGradient id="ta-kpc-kkEg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd0f2"/><stop offset=".6" stop-color="#d6eefa"/><stop offset="1" stop-color="#fdf4dc"/></linearGradient><linearGradient id="ta-kpc-kkFal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2f0e2"/><stop offset=".6" stop-color="#d0e5d5"/><stop offset="1" stop-color="#bfd9c8"/></linearGradient><linearGradient id="ta-kpc-kkMezo" x1="0" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="#fdf0da"/><stop offset="1" stop-color="#f4dcb8"/></linearGradient><linearGradient id="ta-kpc-kkNap" x1=".2" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#fff3c0" stop-opacity=".5"/><stop offset=".8" stop-color="#fff3c0" stop-opacity=".16"/><stop offset="1" stop-color="#fff3c0" stop-opacity="0"/></linearGradient><linearGradient id="ta-kpc-kkVaszon" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#cfe3f0"/><stop offset=".6" stop-color="#f3e6d0"/><stop offset="1" stop-color="#d9c09a"/></linearGradient><radialGradient id="ta-kpc-ktGomb" cx=".34" cy=".28" r=".8"><stop offset="0" stop-color="#8fa4ea" stop-opacity=".9"/><stop offset=".5" stop-color="#5563b8" stop-opacity=".35"/><stop offset="1" stop-color="#2f2a6a" stop-opacity=".55"/></radialGradient><linearGradient id="ta-kpc-ktKup" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b8" stop-opacity=".75"/><stop offset="1" stop-color="#fff3b8" stop-opacity="0"/></linearGradient><linearGradient id="ta-kpc-kzRet2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c6e8ae"/><stop offset="1" stop-color="#93cb80"/></linearGradient><linearGradient id="ta-kpc-ktEstf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3b4d2"/><stop offset=".6" stop-color="#f2c3c6"/><stop offset="1" stop-color="#f7cfb8"/></linearGradient><filter id="ta-kpc-ktMarv" x="-10%" y="-10%" width="120%" height="120%"><feColorMatrix type="matrix" values=".17 .33 .1 0 .43  .17 .32 .1 0 .41  .16 .31 .13 0 .47  0 0 0 1 0"/></filter>';
var KK = { uj: '#86d96f', fal: '#d3e6d6', bor: '#f9d2b6', bk: '#8a4c40', sarga: '#ffcf45', piros: '#e23b3b', roza: '#f190ae', vince: '#74a7e6', hanna: '#7fc9a8', kir: '#b99be6', kiraly: '#cf5a6c', fa: '#dba873' };

/* szimmetrikus alak a jobb feléből: [x0,y0, (c1x,c1y,c2x,c2y,x,y)…] */
function Sy(p) {
  var d = 'M' + p[0] + ' ' + p[1], i, v = [[p[0], p[1]]];
  for (i = 2; i < p.length; i += 2) v.push([p[i], p[i + 1]]);
  for (i = 1; i < v.length; i += 3) d += ' C' + v[i].join(' ') + ' ' + v[i + 1].join(' ') + ' ' + v[i + 2].join(' ');
  if (v[v.length - 1][0]) d += ' L' + -v[v.length - 1][0] + ' ' + v[v.length - 1][1];
  for (i = v.length - 1; i > 0; i -= 3) d += ' C' + -v[i - 1][0] + ' ' + v[i - 1][1] + ' ' + -v[i - 2][0] + ' ' + v[i - 2][1] + ' ' + -v[i - 3][0] + ' ' + v[i - 3][1];
  return d + 'Z';
}
function ket(f) { return f(1) + f(-1); }
var BOR = ['#ffe9d8', '#f9d2b6', '#eeb096', '#8a4c40', '#fbdcc4', ''];   /* fény, alap, árnyék, körvonal, szemhéj, jel */
function Bo(d, w) {                                             /* bőr: meleg árnyék, nem lila */
  GR['ta-kpc-kkbor' + BOR[5]] = '<linearGradient id="ta-kpc-kkbor' + BOR[5] + '" x1=".25" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="' + BOR[0] + '"/><stop offset=".5" stop-color="' + BOR[1] + '"/><stop offset="1" stop-color="' + BOR[2] + '"/></linearGradient>';
  return '<path d="' + d + '" fill="url(#ta-kpc-kkbor' + BOR[5] + ')" stroke="' + BOR[3] + '" stroke-width="' + (w || 2.3) + '" stroke-linejoin="round"/>';
}
function szem(x, y, s, c, o) {
  var e = x < 0 ? -1 : 1;
  return Fo(x, y, 0, s, T('M-9.5 1 C-7 -9 6 -10 9.5 0 C6 8.5 -6 9 -9.5 1Z', '#ffffff') + '<ellipse cx="' + -e * .8 + '" cy="-.4" rx="5.9" ry="7" fill="' + G(c) + '"/>' + T(El(-e * .8, 0, 3, 4), '#2a1f3c') + T(El(-e * .8 - 2, -3.2, 2.2, 2.4), '#ffffff') + T(El(-e * .8 + 2.4, 3, 1.1, 1.2), '#ffffff', .9) +
    '<g transform="scale(' + e + ',1)">' + T('M-10 -1 C-7 -11 6 -13 11.5 -2 C6 -8.5 -5 -8.5 -10 -1Z', '#3a2440') + (o.pilla ? L('M9.5 -4.5 C12 -5.5 13.5 -7.5 14 -9.5 M7 -7.5 C9 -9 10 -11 10 -12.5', '#3a2440', 1.7, 1) : '') + '</g>' +
    '<g class="kpc-pislog" style="animation-delay:-' + o.kes + 's">' + T('M-11 1 C-8 -11 7 -12 11 0 C7 10 -7 10.5 -11 1Z', BOR[4]) + L('M-9.5 2 C-5 7 5 7 9.5 1.5', '#3a2440', 2.2, 1) + '</g>');
}
function arc(o) {                                              /* o: tav, y, s, szem, szemo (szemöldök), pilla, kes, szaj */
  var s = '', y = o.y || 4;
  s += ket(function (e) { return T(El(e * (o.tav + 7), y + 14, 7.5, 4.6), '#f58a8f', .5); });
  s += szem(-o.tav, y, o.s, o.szem, o) + szem(o.tav, y, o.s, o.szem, o);
  s += ket(function (e) { return '<g transform="scale(' + e + ',1)">' + T('M' + (o.tav - 9) + ' ' + (y - 14 + (o.busul || 0)) + ' C' + (o.tav - 3) + ' ' + (y - 20) + ' ' + (o.tav + 6) + ' ' + (y - 20) + ' ' + (o.tav + 11) + ' ' + (y - 14) + ' C' + (o.tav + 5) + ' ' + (y - 17 + (o.vast || 0)) + ' ' + (o.tav - 3) + ' ' + (y - 17 + (o.vast || 0)) + ' ' + (o.tav - 9) + ' ' + (y - 14 + (o.busul || 0)) + 'Z', o.szemo) + '</g>'; });
  s += L('M-2.6 ' + (y + 11.5) + ' C-1 ' + (y + 13.6) + ' 2 ' + (y + 13.6) + ' 3 ' + (y + 11), '#c06a58', 1.9, .95);
  if (o.szaj === 'nevet') s += '<path d="M-9 ' + (y + 18.5) + ' C-4 ' + (y + 20.5) + ' 4 ' + (y + 20.5) + ' 9 ' + (y + 18.5) + ' C8 ' + (y + 28) + ' -8 ' + (y + 28) + ' -9 ' + (y + 18.5) + 'Z" fill="#a83e52" stroke="#7a2f3e" stroke-width="1.6" stroke-linejoin="round"/>' + T('M-7 ' + (y + 19.6) + ' C-3 ' + (y + 21) + ' 3 ' + (y + 21) + ' 7 ' + (y + 19.6) + ' L6.4 ' + (y + 22) + ' C2 ' + (y + 23) + ' -2 ' + (y + 23) + ' -6.4 ' + (y + 22) + 'Z', '#ffffff') + T('M-4 ' + (y + 25) + ' C-1 ' + (y + 23.4) + ' 2 ' + (y + 23.4) + ' 4 ' + (y + 25) + ' C2 ' + (y + 26.3) + ' -2 ' + (y + 26.3) + ' -4 ' + (y + 25) + 'Z', '#f08a94');
  else if (o.szaj === 'felmosoly') s += L('M-6 ' + (y + 21) + ' C-1 ' + (y + 24.5) + ' 6 ' + (y + 23.5) + ' 10 ' + (y + 18), '#8a3a44', 2.3, 1) + L('M10.5 ' + (y + 16.5) + ' C12.5 ' + (y + 17.5) + ' 12.6 ' + (y + 19) + ' 12 ' + (y + 20), '#8a3a44', 1.5, .7);
  else if (o.szaj === 'ajak') s += T('M-9 ' + (y + 20) + ' C-5 ' + (y + 17) + ' -2 ' + (y + 17.5) + ' 0 ' + (y + 18.6) + ' C2 ' + (y + 17.5) + ' 5 ' + (y + 17) + ' 9 ' + (y + 20) + ' C5 ' + (y + 26) + ' -5 ' + (y + 26) + ' -9 ' + (y + 20) + 'Z', '#d9596c') + L('M-9.5 ' + (y + 19.6) + ' C-4 ' + (y + 22) + ' 4 ' + (y + 22) + ' 9.5 ' + (y + 19.6), '#8a2f44', 1.5, .9);
  else s += L('M-8 ' + (y + 19.5) + ' C-3 ' + (y + 24.5) + ' 3 ' + (y + 24.5) + ' 8 ' + (y + 19.5), '#8a3a44', 2.3, 1);
  return s;
}
function ful(x, y) { return ket(function (e) { return '<g transform="scale(' + e + ',1)">' + Bo('M' + (x - 3) + ' ' + (y - 8) + ' C' + (x + 6) + ' ' + (y - 13) + ' ' + (x + 9) + ' ' + (y + 2) + ' ' + (x + 3) + ' ' + (y + 10) + ' C' + x + ' ' + (y + 13) + ' ' + (x - 4) + ' ' + (y + 10) + ' ' + (x - 4) + ' ' + (y + 6) + 'Z', 2) + '</g>'; }); }
var FEJGY = [0, -41, 25, -41, 39, -23, 39, 0, 39, 22, 22, 38, 0, 39], FEJF = [0, -44, 25, -44, 37, -26, 36, 0, 35, 22, 20, 41, 0, 45];
function fej(p) { return Bo(Sy(p), 2.4) + T('M12 -40 C30 -34 39 -18 39 0 C39 20 24 36 4 39 C22 28 31 12 30 -6 C29 -22 22 -34 12 -40Z'.replace(/39/g, p[6]), '#d9776a', .16); }
function korona(w, h, ko, nagy) {
  var a = w, s = P('M' + -a + ' 0 L' + -a * 1.16 + ' ' + -h * .72 + ' C' + -a * .92 + ' ' + -h * .6 + ' ' + -a * .72 + ' ' + -h * .42 + ' ' + -a * .6 + ' ' + -h * .3 + ' L' + -a * .5 + ' ' + -h * .9 + ' C' + -a * .34 + ' ' + -h * .72 + ' ' + -a * .2 + ' ' + -h * .5 + ' ' + -a * .14 + ' ' + -h * .36 + ' L0 ' + -h * 1.12 + ' L' + a * .14 + ' ' + -h * .36 + ' C' + a * .2 + ' ' + -h * .5 + ' ' + a * .34 + ' ' + -h * .72 + ' ' + a * .5 + ' ' + -h * .9 + ' L' + a * .6 + ' ' + -h * .3 + ' C' + a * .72 + ' ' + -h * .42 + ' ' + a * .92 + ' ' + -h * .6 + ' ' + a * 1.16 + ' ' + -h * .72 + ' L' + a + ' 0 C' + a * .5 + ' ' + h * .2 + ' ' + -a * .5 + ' ' + h * .2 + ' ' + -a + ' 0Z', ARANY, 2.1);
  s += T('M' + a * .3 + ' ' + h * .13 + ' L' + a * .5 + ' ' + -h * .8 + ' L' + a * .6 + ' ' + -h * .3 + ' L' + a * 1.1 + ' ' + -h * .66 + ' L' + a + ' 0 C' + a * .8 + ' ' + h * .1 + ' ' + a * .5 + ' ' + h * .13 + ' ' + a * .3 + ' ' + h * .13 + 'Z', '#8a4a1a', .2);
  s += F('M' + -a * 1.02 + ' ' + -h * .54 + ' L' + -a * .88 + ' ' + -h * .08 + ' M' + -a * .46 + ' ' + -h * .7 + ' L' + -a * .4 + ' ' + -h * .2, 1.8, .85) + L('M' + -a + ' ' + -h * .16 + ' C' + -a * .5 + ' ' + h * .03 + ' ' + a * .5 + ' ' + h * .03 + ' ' + a + ' ' + -h * .16, K(ARANY), 1.3, .5);
  [[-1.16, -.76], [-.5, -.95], [0, -1.18], [.5, -.95], [1.16, -.76]].forEach(function (q, i) { s += P(El(R(a * q[0]), R(h * q[1]), nagy ? 3.8 : 2.7, nagy ? 3.8 : 2.7), i % 2 ? '#ffffff' : ko, 1.2, K(ko)) + T(El(R(a * q[0] - 1), R(h * q[1] - 1), 1, 1), '#ffffff'); });
  return s + P('M0 ' + -h * .36 + ' C' + h * .16 + ' ' + -h * .24 + ' ' + h * .15 + ' ' + -h * .06 + ' 0 ' + h * .06 + ' C' + -h * .15 + ' ' + -h * .06 + ' ' + -h * .16 + ' ' + -h * .24 + ' 0 ' + -h * .36 + 'Z', ko, 1.3);
}
function masni(x, y, s, c, r) { return Fo(x, y, r || 0, s, P('M0 0 C-7 -11 -19 -12 -18 -1 C-18 9 -7 8 0 1Z M0 0 C7 -11 19 -12 18 -1 C18 9 7 8 0 1Z', c, 1.8) + F('M-14 -4 C-13 -7 -10 -7 -7 -5 M8 -5 C10 -7 13 -7 14 -5', 1.6) + P(El(0, 0, 4, 4.4), mix(c, '#ffffff', .3), 1.5)); }
function kez(x, y, r, s) { return Fo(x, y, r, s || 1, Bo('M-7 6 C-9 0 -10 -5 -8 -9 C-7 -12 -4 -11 -4 -8 C-5 -14 -4 -19 -1 -19 C2 -19 2 -14 1 -9 C2 -14 5 -18 7 -16 C10 -14 7 -8 6 -5 C8 -8 12 -9 12 -6 C12 -2 8 2 7 6 C4 10 -4 10 -7 6Z', 1.9)); }
function borral(b, f) { var r = BOR, s; BOR = b; s = f(); BOR = r; return s; }
/* ═════ a család: derékig, asztal mögé. (0,0) = a fej közepe, a test kb. y = 230-ig ═════ */
var CSAL = {
  roza: function (o) {
    o = o || {}; var h = o.h || '#d99a4e', r = o.r || KK.roza, s = '';
    if (o.hatul) s += o.hatul(h); else s += ket(function (e) { return '<g transform="scale(' + e + ',1)"><g class="kpc-copf">' + P('M30 -18 C50 -30 72 -14 69 8 C67 21 76 29 71 43 C68 52 57 55 49 49 C53 47 55 43 53 39 C46 42 39 34 42 24 C45 12 36 4 30 -18Z', h, 2.2) + L('M44 -14 C58 -6 58 8 55 20 C54 28 60 34 60 42', K(h), 1.5, .4) + F('M52 -18 C62 -12 64 0 61 9', 2.4, .55) + '</g></g>'; });
    s += Bo('M-9 30 H9 L11 54 H-11Z');
    s += P(Sy([0, 50, 14, 48, 26, 52, 33, 60, 36, 82, 31, 102, 27, 116, 44, 150, 62, 190, 70, 232]), r, 2.5) + T('M14 118 C24 154 30 196 30 232 H70 C62 190 44 150 27 116Z', '#6a2f5a', .15) + L('M-12 122 C-22 160 -28 196 -30 232 M4 122 C6 160 8 196 8 232', K(r), 1.5, .35) + F('M-22 130 C-34 160 -46 192 -52 224', 2.8, .55);
    s += P('M-28 108 C-10 116 10 116 28 108 L30 120 C10 128 -10 128 -30 120Z', ARANY, 1.8) + masni(0, 118, .9, '#fff3f6');
    s += '<g class="kpc-int">' + Bo('M36 74 C48 66 56 52 60 34 L73 39 C70 62 58 82 42 90Z') + kez(68, 32, 14, 1.05) + '</g>' + Bo('M-42 76 C-54 92 -58 112 -52 132 L-39 129 C-42 114 -38 100 -30 88Z');
    s += ket(function (e) { return '<g transform="scale(' + e + ',1)">' + P('M20 54 C34 44 56 54 56 72 C56 84 48 92 40 90 C34 86 24 78 20 54Z', mix(r, '#ffffff', .22), 2.2) + L('M28 60 C36 66 42 76 43 88 M36 55 C44 62 50 72 50 84', K(r), 1.3, .4) + F('M30 55 C38 52 46 55 50 62', 2.2, .7) + '</g>'; });
    s += P(Sy([0, 60, 10, 62, 20, 56, 24, 50, 22, 44, 12, 46, 0, 50]), '#fff6fa', 1.7, '#b0708c');
    s += ful(37, 6) + fej(FEJGY) + arc({ tav: 16, s: 1.12, y: 5, szem: o.sz || '#5f9a4c', szemo: o.h ? h : '#a86c34', pilla: 1, kes: .4, szaj: 'nevet' });
    if (o.elol) return s + o.elol(h);
    s += P('M-40 2 C-48 -34 -26 -54 1 -53 C28 -54 48 -34 40 2 C38 -10 33 -18 26 -23 C20 -14 9 -12 5 -21 C-2 -11 -20 -10 -27 -21 C-34 -16 -38 -8 -40 2Z', h, 2.3) + L('M4 -50 C6 -40 6 -30 5 -21 M-14 -48 C-22 -40 -26 -32 -27 -22 M20 -47 C26 -40 27 -32 26 -23', K(h), 1.4, .4) + F('M-31 -28 C-27 -39 -18 -45 -8 -46', 3.2, .6);
    s += ket(function (e) { return masni(e * 39, -17, .82, '#f7a8c4', e * 24); });
    return s + Fo(1, -48, 0, 1, korona(17, 17, '#f190ae'));
  },
  vince: function (o) {
    o = o || {}; var h = o.h || '#b9643a', c = o.r || KK.vince, s = '';
    s += Bo('M-10 30 H10 L13 56 H-13Z');
    s += P('M-62 232 C-64 180 -56 130 -34 78 C-20 60 20 60 34 78 C56 130 64 180 62 232Z', o.kop || '#c9566a', 2.3) + T('M20 64 C40 120 44 190 40 232 H62 C64 180 56 130 34 78Z', '#4a1f4a', .18);
    s += '<g>' + P('M-36 66 C-52 72 -64 96 -66 116 C-66 126 -52 134 -36 136 L-34 122 C-42 120 -48 116 -47 112 C-44 102 -38 94 -30 90Z', mix(c, '#ffffff', .16), 2.2) + F('M-46 78 C-54 88 -58 100 -59 110', 2.4, .6) + '</g>' + P('M36 66 C52 72 60 96 58 122 L56 150 H42 L43 122 C42 108 38 98 30 90Z', mix(c, '#ffffff', .1), 2.2) + Bo('M42 150 H57 C59 160 57 170 50 170 C43 170 40 160 42 150Z', 2) + P('M40 144 H59 V153 H40Z', '#ffffff', 1.7, '#7a84a8');
    s += P(Sy([0, 56, 14, 54, 30, 58, 38, 66, 40, 92, 35, 116, 34, 134, 40, 150, 44, 164, 46, 178, 30, 184, 14, 186, 0, 182]), c, 2.5) + T('M14 58 C24 100 24 140 20 184 C32 184 40 182 46 178 C44 164 40 150 34 134 C35 116 40 92 38 66 C32 60 24 57 14 58Z', '#2f2a6a', .16) + F('M-31 72 C-34 92 -30 112 -29 128', 2.8, .6);
    s += P('M-46 176 C-50 196 -48 216 -46 232 H46 C48 216 50 196 46 176 C20 188 -20 188 -46 176Z', '#6b7fc4', 2.1) + P('M-36 130 C-14 138 14 138 36 130 L37 142 C14 150 -14 150 -37 142Z', '#8a5a3a', 1.8) + P('M-8 133 H8 V149 H-8Z M-3.5 137.5 H3.5 V144.5 H-3.5Z', ARANY, 1.6);
    for (var i = 0; i < 3; i++) s += L('M-16 ' + (78 + i * 18) + ' C-6 ' + (82 + i * 18) + ' 6 ' + (82 + i * 18) + ' 16 ' + (78 + i * 18), ARANY, 3, 1) + P(El(0, 81 + i * 18, 4, 4), ARANY, 1.5);
    s += P(Sy([0, 62, 8, 70, 18, 70, 26, 62, 24, 54, 14, 48, 0, 52]), '#ffffff', 1.9, '#7a84a8') + L('M0 53 V62', '#7a84a8', 1.5, .7);
    s += ful(37, 6) + fej(FEJGY) + arc({ tav: 16, s: 1.03, y: 4, szem: o.sz || '#4a7fc9', szemo: o.h ? h : '#8a4526', kes: 2.1, szaj: 'felmosoly', vast: 1.4 });
    if (o.elol) return s + o.elol(h);
    [[-23, 13], [-18, 17], [-26, 19], [23, 13], [18, 17], [26, 19]].forEach(function (q) { s += T(El(q[0], q[1] + 1, 1.2, 1.1), '#c4704a', .75); });
    s += P('M-40 6 C-47 -16 -43 -40 -24 -49 C-27 -57 -17 -63 -9 -57 C-4 -68 14 -67 17 -57 C27 -61 34 -53 30 -47 C44 -37 47 -14 40 6 C39 -4 36 -12 31 -17 C26 -13 20 -17 18 -25 C13 -15 1 -13 -5 -23 C-10 -13 -23 -11 -30 -18 C-35 -11 -38 -4 -40 6Z', h, 2.3) + L('M17 -56 C10 -48 12 -34 18 -26 M-9 -56 C-14 -46 -10 -32 -5 -24 M-24 -48 C-32 -40 -34 -28 -30 -19 M30 -46 C35 -38 34 -26 31 -18', K(h), 1.4, .42) + F('M-35 -22 C-34 -32 -28 -40 -20 -43 M0 -56 C4 -59 8 -59 11 -57', 2.8, .55);
    return s + Fo(3, -49, 7, 1, korona(20, 15, '#4f8fe0'));
  },
  hanna: function () {
    var h = '#6d4030', c = KK.hanna, s = '', i;
    s += P('M-36 -20 C-50 10 -48 44 -36 70 C-20 80 20 80 36 70 C48 44 50 10 36 -20Z', mix(h, '#2a1430', .2), 2.2);
    s += Bo('M-9 34 H9 L13 62 C6 72 -6 72 -13 62Z');
    s += P(Sy([0, 74, 10, 72, 22, 62, 32, 64, 40, 78, 36, 104, 30, 128, 46, 156, 66, 194, 74, 232]), c, 2.5) + T('M16 130 C28 160 34 196 34 232 H74 C66 194 46 156 30 128Z', '#1f3a5a', .16) + L('M-13 134 C-24 164 -30 198 -32 232 M4 136 C7 166 9 200 9 232', K(c), 1.5, .35) + F('M-26 140 C-38 166 -50 196 -57 226', 2.8, .55) + T('M12 72 C20 90 22 108 20 128 L30 128 C36 104 40 78 32 64 C26 62 18 66 12 72Z', '#1f3a5a', .14);
    s += Bo('M46 84 C56 104 58 124 46 142 C38 150 26 152 14 152 L13 140 C24 140 32 136 36 128 C40 118 36 104 34 94Z') + Bo('M-46 84 C-56 104 -58 124 -46 142 C-38 150 -26 152 -14 152 L-13 140 C-24 140 -32 136 -36 128 C-40 118 -36 104 -34 94Z');
    s += P('M-30 122 C-10 130 10 130 30 122 L32 133 C10 142 -10 142 -32 133Z', ARANY, 1.8) + P(El(0, 132, 5.5, 6), '#f190ae', 1.5);
    s += ket(function (e) { return '<g transform="scale(' + e + ',1)">' + P('M24 64 C38 58 54 68 55 84 C54 94 46 100 38 98 C32 90 26 80 24 64Z', mix(c, '#ffffff', .25), 2.2) + F('M34 66 C42 66 48 72 50 80', 2.2, .7) + P('M37 93 C44 97 51 94 55 87 L56 93 C52 101 44 104 37 100Z', ARANY, 1.5) + '</g>'; });
    s += Bo('M-15 138 C-8 134 8 134 15 139 C20 144 18 152 12 154 C4 158 -8 158 -14 153 C-19 149 -20 142 -15 138Z', 2) + L('M-4 142 C2 142 6 145 7 150 M-8 147 C-3 147 1 149 2 154', BOR[3], 1.4, .6);
    s += L('M-13 64 C-8 78 8 78 13 64', ARANY, 2, 1) + P('M0 74 C5 78 5 84 0 88 C-5 84 -5 78 0 74Z', '#8fd0e8', 1.3);
    s += fej(FEJF.map(function (v, k) { return k % 2 ? v * .95 : v * 1.02; })) + arc({ tav: 15.5, s: 1.04, y: 4, szem: '#8a5a34', szemo: '#5a3226', pilla: 1, kes: 3.3 });
    /* fonat a jobb vállon */
    for (i = 6; i >= 0; i--) s += Fo(R(41 - Math.sin(i * .5) * 5), 34 + i * 15, i % 2 ? 24 : -24, R(1 - i * .055), P('M0 -13 C12 -12 16 0 9 10 C5 15 -5 15 -9 10 C-16 0 -12 -12 0 -13Z', h, 1.9) + F('M-6 -6 C-3 -9 2 -9 5 -7', 2, .5));
    s += Fo(36, 142, 6, 1, P('M-5 -6 C-9 4 -8 12 0 20 C8 12 9 4 5 -6Z', h, 1.9)) + masni(37, 136, .72, '#ffe08a', 6);
    s += P('M-2 -52 C-34 -54 -48 -26 -41 20 C-38 28 -34 26 -33 18 C-33 0 -26 -20 -2 -36 C20 -24 32 -8 33 14 C34 28 38 34 44 28 C50 -26 34 -54 -2 -52Z', h, 2.3) + L('M-2 -51 V-37 M-18 -47 C-32 -34 -38 -14 -38 8 M14 -48 C32 -36 40 -14 40 10', K(h), 1.4, .45) + F('M-35 -14 C-32 -30 -24 -40 -12 -45', 3.2, .5);
    return s + Fo(-1, -47, 0, 1, korona(22, 19, '#5fc4a0'));
  },
  kiralyno: function (o) {   /* o.elol: aki nem királynő, annak gallér és korona helyett hajdísz */
    o = o || {}; var h = o.h || '#7a3f34', c = o.r || KK.kir, s = '';
    if (!o.elol) s += P('M-46 74 C-60 44 -60 14 -50 0 C-36 14 -30 40 -26 62 H26 C30 40 36 14 50 0 C60 14 60 44 46 74Z', '#fffaf2', 2.2, '#8f7ab0') + L('M-48 14 C-42 32 -38 50 -36 66 M48 14 C42 32 38 50 36 66 M-54 34 C-48 46 -44 58 -42 70 M54 34 C48 46 44 58 42 70', '#a894c8', 1.5, .6);
    s += P('M-34 -34 C-44 -68 -22 -86 0 -86 C22 -86 44 -68 34 -34Z', h, 2.3) + F('M-26 -58 C-20 -70 -10 -76 0 -77', 3, .5) + L('M-10 -84 C-18 -70 -18 -54 -14 -44 M12 -84 C20 -70 20 -54 16 -44', K(h), 1.4, .4);
    s += Bo('M-10 36 H10 C10 52 14 62 34 70 C28 92 10 100 0 102 C-10 100 -28 92 -34 70 C-14 62 -10 52 -10 36Z');
    s += T('M-10 42 C-4 50 6 50 10 41 L10 48 C4 56 -6 54 -10 48Z', '#c0604c', .28);
    s += P(Sy([0, 104, 12, 100, 26, 90, 34, 70, 46, 72, 52, 78, 52, 88, 48, 112, 38, 128, 34, 148, 50, 172, 80, 198, 92, 232]), c, 2.5) + T('M16 150 C34 174 44 204 46 232 H92 C80 198 50 172 34 148 C38 128 48 112 52 88 C50 76 44 72 36 71 C36 100 26 126 16 150Z', '#3a1f6a', .15) + L('M-14 154 C-28 180 -36 206 -38 232 M4 156 C8 184 10 208 10 232', K(c), 1.5, .35) + F('M-32 158 C-50 178 -66 200 -74 224 M-46 82 C-46 98 -40 112 -35 124', 2.8, .55);
    s += ket(function (e) { return '<g transform="scale(' + e + ',1)">' + P('M42 74 C62 78 74 100 72 128 C70 150 52 166 24 170 L20 156 C40 150 50 140 50 124 C50 110 46 100 40 96Z', mix(c, '#ffffff', .14), 2.3) + F('M54 84 C64 94 67 110 64 126', 2.6, .55) + P('M30 150 C36 156 38 164 36 172 L16 176 C16 168 15 160 12 154Z', '#fffaf2', 1.8, '#8f7ab0') + '</g>'; });
    s += P('M-38 66 C-32 90 -14 104 0 106 C14 104 32 90 38 66 L46 72 C42 98 20 114 0 117 C-20 114 -42 98 -46 72Z', ARANY, 1.9) + P('M0 100 C8 106 8 116 0 124 C-8 116 -8 106 0 100Z', '#f190ae', 1.6) + F('M-40 76 C-34 92 -22 102 -10 107', 1.8, .8);
    s += Bo('M-17 160 C-8 155 8 155 17 161 C22 166 20 175 13 177 C4 181 -8 181 -15 176 C-21 172 -22 164 -17 160Z', 2) + L('M-4 164 C3 164 7 168 8 173 M-9 170 C-4 170 1 172 2 177', BOR[3], 1.4, .6);
    s += ket(function (e) { return P('M' + e * 37 + ' 14 C' + (e * 37 + 4.5) + ' 20 ' + (e * 37 + 4.5) + ' 26 ' + e * 37 + ' 29 C' + (e * 37 - 4.5) + ' 26 ' + (e * 37 - 4.5) + ' 20 ' + e * 37 + ' 14Z', '#8fd0e8', 1.3); });
    s += fej(FEJF) + arc({ tav: 15, s: .96, y: 3, szem: o.sz || '#5f9a4c', szemo: o.h || '#5f3026', pilla: 1, kes: 1.2, szaj: 'ajak' });
    s += P('M-38 10 C-46 -26 -34 -52 2 -53 C36 -52 46 -26 38 10 C36 0 35 -10 29 -18 C16 -20 4 -28 -4 -37 C-10 -24 -24 -18 -31 -10 C-35 -4 -36 2 -38 10Z', h, 2.3) + L('M-4 -37 C-2 -44 2 -48 8 -51 M8 -46 C20 -40 30 -30 33 -16 M-14 -46 C-28 -38 -34 -26 -35 -10', K(h), 1.4, .42) + F('M-33 -18 C-30 -32 -22 -41 -13 -45', 3, .5);
    return s + (o.elol ? o.elol() : Fo(0, -50, 0, 1, korona(27, 32, '#b07be6', 1)));
  },
  kiraly: function (o) {
    o = o || {}; var h = o.h || '#8d5636', c = o.r || KK.kiraly, s = '';
    s += P('M-46 60 C-84 74 -100 130 -104 232 H104 C100 130 84 74 46 60Z', c, 2.6) + T('M50 62 C74 110 82 176 80 232 H104 C100 130 84 74 50 62Z', '#3a0f3a', .2) + L('M-70 96 C-80 140 -84 190 -84 232 M66 110 C70 150 70 196 68 232', K(c), 1.6, .4) + F('M-78 88 C-90 120 -95 160 -97 204', 3.2, .5);
    s += P(Sy([0, 60, 18, 58, 34, 62, 44, 72, 48, 120, 50, 180, 50, 232]), o.kab || '#4f63a8', 2.3) + T('M20 60 C30 120 32 180 30 232 H50 C50 180 48 120 44 72Z', '#1f1a4a', .22);
    for (var i = 0; i < 4; i++) s += P(El(0, 122 + i * 26, 5, 5), ARANY, 1.6) + F('M-3 ' + (120 + i * 26) + ' L-1 ' + (118 + i * 26), 1.6);
    s += L('M-14 108 V232 M14 108 V232', ARANY, 3.4, 1) + P('M-50 186 C-20 196 20 196 50 186 L50 202 C20 212 -20 212 -50 202Z', ARANY, 2) + P('M-11 188 H11 V210 H-11Z', mix(ARANY, '#ffffff', .2), 1.8) + P(El(0, 199, 5, 6), '#e4636a', 1.4);
    /* hermelingallér: egy alak, hullámos széllel */
    s += P('M-34 44 C-62 52 -84 72 -88 96 C-84 104 -74 100 -72 98 C-70 110 -58 112 -52 106 C-48 116 -34 116 -30 108 C-24 118 -8 118 0 110 C8 118 24 118 30 108 C34 116 48 116 52 106 C58 112 70 110 72 98 C74 100 84 104 88 96 C84 72 62 52 34 44 C20 62 -20 62 -34 44Z', '#fffaf4', 2.3, '#8a7a96') + T('M40 46 C60 60 70 78 66 106 C70 104 72 100 72 98 C74 100 84 104 88 96 C84 72 62 52 40 46Z', '#6a4a8a', .14);
    [[-66, 82], [-46, 92], [-22, 98], [22, 98], [46, 92], [66, 82], [-52, 68], [52, 68]].forEach(function (q) { s += Fo(q[0], q[1], -q[0] * .5, 1, T('M0 -5 C3 -1 4 4 1 8 L0 5 L-1 8 C-4 4 -3 -1 0 -5Z', '#4a3a5a')); });
    s += P('M-38 -14 C-50 4 -48 26 -38 34 H38 C48 26 50 4 38 -14Z', h, 2.2) + ful(37, 4) + fej(FEJF.map(function (v, k) { return k % 2 ? v : v * 1.04; }));
    /* szakáll: egy alak, a bajusz külön rajta */
    s += P('M-39 2 C-36 12 -30 16 -24 15 C-16 12 -8 14 0 16 C8 14 16 12 24 15 C30 16 36 12 39 2 C44 26 40 48 26 62 C20 60 18 64 14 70 C8 68 4 72 0 78 C-4 72 -8 68 -14 70 C-18 64 -20 60 -26 62 C-40 48 -44 26 -39 2Z', h, 2.3) + L('M-28 26 C-28 40 -24 50 -20 58 M28 26 C28 40 24 50 20 58 M-10 38 C-12 50 -10 60 -9 66 M10 38 C12 50 10 60 9 66', K(h), 1.5, .4) + F('M-35 22 C-36 36 -32 46 -27 52', 3, .45);
    s += arc({ tav: 15, s: .92, y: 0, szem: '#4a7fc9', szemo: h, kes: 4.2, szaj: 'mosoly', vast: 3 });
    s += P('M0 15 C8 9 20 12 25 18 C29 22 34 21 36 17 C36 28 24 32 14 28 C8 26 3 23 0 20 C-3 23 -8 26 -14 28 C-24 32 -36 28 -36 17 C-34 21 -29 22 -25 18 C-20 12 -8 9 0 15Z', mix(h, '#ffffff', .12), 2) + F('M-24 22 C-18 17 -11 14 -5 16', 2, .5) + '<path d="M-7 29 C-3 31 3 31 7 29 C5 35 -5 35 -7 29Z" fill="#c25a62" stroke="#6a2f3a" stroke-width="1.4"/>';
    s += P('M-39 6 C-48 -22 -38 -50 0 -51 C38 -50 48 -22 39 6 C38 -6 36 -16 28 -24 C12 -20 -12 -20 -28 -24 C-36 -16 -38 -6 -39 6Z', h, 2.3) + F('M-34 -20 C-30 -32 -22 -39 -12 -42', 3, .5);
    return s + Fo(0, -44, 0, 1, korona(33, 40, o.ko || '#e4636a', 1));
  }
};
/* vendégek a szomszéd királyságból: ugyanaz a váz, más haj, bőr, ruha */
var BORB = ['#e2b18c', '#c08560', '#965a42', '#54291f', '#c99170', 'b'];

CSAL.luca = function () {
  return borral(BORB, function () { return CSAL.roza({ h: '#3d2a3a', r: '#f0a552', sz: '#7a4a2a',
    hatul: function (h) { return P('M0 -58 C46 -60 66 -26 56 4 C64 22 54 40 40 42 C24 48 -24 48 -40 42 C-54 40 -64 22 -56 4 C-66 -26 -46 -60 0 -58Z', h, 2.3) + F('M-50 -14 C-46 -34 -34 -46 -20 -50 M-52 16 C-52 24 -48 30 -42 33', 2.8, .4); },
    elol: function (h) { return P('M-40 4 C-50 -20 -44 -50 -14 -56 C10 -62 44 -50 47 -20 C48 -10 44 -2 40 4 C38 -4 36 -10 30 -14 C24 -8 16 -10 14 -18 C8 -8 -2 -8 -5 -17 C-10 -8 -20 -8 -24 -16 C-32 -12 -38 -6 -40 4Z', h, 2.3) + F('M-34 -30 C-28 -42 -18 -48 -6 -49 M10 -50 C22 -48 32 -41 37 -31', 2.8, .45) + P('M-43 -24 C-24 -46 24 -46 43 -24 L41 -15 C22 -36 -22 -36 -41 -15Z', '#59b7b0', 1.9) + F('M-30 -31 C-16 -38 6 -40 20 -36', 1.8, .7) + rozsa(30, -30, 1, '#fff1c9'); } }); });
};
CSAL.aron = function () {
  return borral(BORB, function () { return CSAL.vince({ h: '#33222e', r: '#6bb38a', kop: '#e0a13c', sz: '#6d4426',
    elol: function (h) { return P('M-40 6 C-50 -2 -52 -16 -46 -24 C-52 -38 -40 -50 -30 -50 C-26 -62 -10 -66 -2 -58 C8 -68 26 -62 29 -52 C42 -52 52 -38 46 -25 C53 -14 49 0 40 6 C40 -4 37 -11 32 -16 C26 -10 18 -13 15 -20 C9 -12 -2 -12 -6 -20 C-11 -11 -22 -11 -26 -17 C-34 -12 -38 -4 -40 6Z', h, 2.3) + F('M-41 -20 C-42 -34 -34 -42 -26 -43 M-18 -52 C-12 -57 -6 -56 -3 -52 M8 -54 C14 -57 21 -54 23 -48', 2.6, .42) + L('M-30 -34 C-24 -40 -16 -38 -15 -31 M2 -44 C8 -49 16 -45 15 -38 M27 -34 C32 -39 39 -35 38 -29', '#7a5a6e', 1.6, .7) + Fo(0, -52, 0, 1, korona(20, 15, '#e4873c')); } }); });
};
CSAL.anyu = function () {   /* Luca anyukája: a királynő váza, Luca hajszínével, szalagjával és rózsájával */
  return borral(BORB, function () { return CSAL.kiralyno({ h: '#3d2a3a', r: '#e98f6a', sz: '#7a4a2a',
    elol: function () { return P('M-41 -22 C-24 -46 24 -48 42 -22 L41 -13 C22 -37 -22 -36 -41 -13Z', '#59b7b0', 1.9) + F('M-30 -31 C-16 -39 6 -41 20 -36', 1.8, .7) + rozsa(31, -30, 1.05, '#fff1c9'); } }); });
};
CSAL.szomszed = function () { return CSAL.kiraly({ h: '#d9d5de', r: '#4f9a86', kab: '#8a5aa0', ko: '#4fb59a' }); };

function bolcso(x, y, s) {
  var b = '<g class="kpc-ringat">' + P('M-74 78 C-46 96 46 96 74 78 L70 88 C42 106 -42 106 -70 88Z', ARANY, 2) + P('M-46 -62 C-20 -86 34 -80 52 -44 C60 -20 62 2 62 20 H-62 C-64 -14 -62 -42 -46 -62Z', '#fdf0f5', 2.2, '#b0708c') + L('M-34 -62 C-30 -34 -32 -6 -36 18 M2 -76 C10 -44 10 -12 6 18 M36 -64 C46 -36 48 -8 46 18', '#d9a0ba', 1.6, .6) + F('M-50 -36 C-46 -50 -38 -60 -26 -66', 2.8, .9);
  b += P('M-50 4 C-44 -14 44 -14 50 4 L46 26 H-46Z', '#ffffff', 1.8, '#b79ab8') + Fo(0, -20, 0, .74, Bo(Sy(FEJGY), 2.6) + ket(function (e) { return T(El(e * 24, 15, 8, 5), '#f58a8f', .55) + L('M' + e * 10 + ' 5 C' + e * 13 + ' 10 ' + e * 20 + ' 10 ' + e * 24 + ' 5', '#3a2440', 2.6, 1); }) + L('M-2.5 13 C-1 15 2 15 3 13', '#c06a58', 1.9, .9) + L('M-6 22 C-2 26 3 26 7 22', '#8a3a44', 2.3, 1) + P('M-10 -38 C-14 -52 2 -58 6 -48 C10 -46 8 -40 4 -41 C10 -36 0 -28 -10 -38Z', '#d99a4e', 1.9));
  b += P('M-66 16 C-40 6 40 6 66 16 C70 46 58 76 40 84 H-40 C-58 76 -70 46 -66 16Z', KK.roza, 2.4) + T('M34 10 C50 11 60 13 66 16 C70 46 58 76 40 84 H16 C34 66 40 40 34 10Z', '#6a2f5a', .15) + P('M-68 12 C-40 0 40 0 68 12 L66 26 C40 16 -40 16 -66 26Z', '#fff3f6', 1.9, '#b0708c') + F('M-56 36 C-56 52 -50 64 -42 72', 2.8, .55) + masni(0, 48, 1.3, '#fff3f6') + '</g>';
  return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' + b + Fo(0, -78, 0, .8, korona(17, 17, '#f190ae')) + '</g>';
}
var NEV = { luca: 'Luca', aron: 'Áron', szomszed: 'Szomszéd király', anyu: 'Anyukája', roza: 'Róza', vince: 'Vince', hanna: 'Hanna', kiralyno: 'Királynő', kiraly: 'Király' };
function alak(ki, x, y, s, k) { return '<g transform="translate(' + R(x) + ',' + R(y) + ') scale(' + R(s * 100) / 100 + ')"><g class="kpc-lelegz" style="animation-delay:-' + (k || 0) + 's">' + CSAL[ki]() + '</g></g>'; }
function parketta(W, al, H, cx, fh) {   /* fh: a fény csak eddig játszik rajta (ha a padló lejjebb is folytatódik) */
  var yh = al - 260, s = '<rect x="0" y="' + al + '" width="' + W + '" height="' + (H - al) + '" fill="' + G('#e2b47e') + '"/>', i, j, z = function (i) { var q = 1 - i * .066; return q > .12 ? yh + 260 / q : 1e4; }, px = function (j, y) { return R(cx + j * 46 * (y - yh) / 260); };
  for (i = 0; i < 9; i++) { var a = z(i), b = z(i + 1); if (a > H) break; for (j = -30; j < 30; j++) { var e = j % 2 ? 1 : 0, t = (b - a) * .7, t2 = (Math.min(z(i + 2), b + (b - a) * 1.5) - b) * .7; if (px(j + 1, b) < -40 || px(j, b) > W + 40) continue;
    s += '<path d="M' + px(j, a) + ' ' + R(a + (e ? t : 0)) + ' L' + px(j + 1, a) + ' ' + R(a + (e ? 0 : t)) + ' L' + px(j + 1, b) + ' ' + R(b + (e ? 0 : t2)) + ' L' + px(j, b) + ' ' + R(b + (e ? t2 : 0)) + 'Z" fill="' + (e ? ['#eac08d', '#e6ba85', '#edc695'] : ['#d6a26b', '#d19c65', '#daa872'])[(i * 7 + j + 60) % 3] + '" stroke="#a8713f" stroke-width="1" stroke-opacity=".5"/>'; } }
  return s + '<rect x="0" y="' + al + '" width="' + W + '" height="' + ((fh || H) - al) + '" fill="url(#ta-kpc-kbFenylo)" opacity=".75"/>' + (fh ? '<rect x="0" y="' + fh + '" width="' + W + '" height="' + (H - fh) + '" fill="#7a5a9a" opacity=".135"/>' : '') + '<rect x="0" y="' + al + '" width="' + W + '" height="16" fill="#5a3a2a" opacity=".16"/>';
}
function lambi(W, te, al) {                                     /* mézszínű fa falburkolat, emelt táblákkal */
  var s = P('M-10 ' + te + ' H' + (W + 10) + ' V' + al + ' H-10Z', KK.fa, 2), n = Math.round(W / 100), w = W / n, i;
  for (i = 0; i < n; i++) { var a = i * w + 12, b = (i + 1) * w - 12; s += P('M' + a + ' ' + (te + 24) + ' Q' + (a + b) / 2 + ' ' + (te + 14) + ' ' + b + ' ' + (te + 24) + ' V' + (al - 24) + ' H' + a + 'Z', mix(KK.fa, '#ffffff', .22), 1.7) + F('M' + (a + 4) + ' ' + (al - 30) + ' V' + (te + 28) + ' Q' + (a + b) / 2 + ' ' + (te + 19) + ' ' + (b - 6) + ' ' + (te + 27), 1.8, .7); }
  return s + P('M-10 ' + (te - 6) + ' H' + (W + 10) + ' V' + (te + 6) + ' H-10Z', ARANY, 1.7) + F('M0 ' + (te - 3) + ' H' + W, 1.8) + P('M-10 ' + (al - 14) + ' H' + (W + 10) + ' V' + (al + 3) + ' H-10Z', mix(KK.fa, '#7a4a2a', .25), 1.8);
}
function selyemfal(W, al) {
  var s = '<rect x="0" y="0" width="' + W + '" height="' + al + '" fill="url(#ta-kpc-kkFal)"/>', i, j;
  for (j = 0; j * 66 + 10 < al; j++) for (i = -1; i * 78 < W + 40; i++) s += Fo(R(i * 78 + (j % 2) * 39), j * 66 + 24, 0, .9, '<g opacity=".42">' + T('M0 -30 C8 -20 9 -12 0 -4 C-9 -12 -8 -20 0 -30Z M-3 0 C-16 -14 -28 -8 -24 4 C-20 16 -8 14 -3 8 C-10 18 -8 26 0 32 C8 26 10 18 3 8 C8 14 20 16 24 4 C28 -8 16 -14 3 0 C1 2 -1 2 -3 0Z', '#ffffff') + '</g>');
  return s;
}
function ablak(cx, te, al, w, k) {                              /* kertre néző, íves ablak drapériával */
  var id = 'ta-kpc-kkAb' + k, a = cx - w, b = cx + w, d = 'M' + a + ' ' + al + ' V' + (te + w) + ' C' + a + ' ' + (te + w * .42) + ' ' + (cx - w * .56) + ' ' + te + ' ' + cx + ' ' + te + ' C' + (cx + w * .56) + ' ' + te + ' ' + b + ' ' + (te + w * .42) + ' ' + b + ' ' + (te + w) + ' V' + al + 'Z';
  GR[id] = '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath>'; var s = '<path d="' + d + '" fill="url(#ta-kpc-kkEg)"/><g clip-path="url(#' + id + ')"><circle cx="' + (cx + (k ? 40 : -34)) + '" cy="' + (te + 66) + '" r="86" fill="url(#ta-zt-feny)"/><g class="zt-uszik">' + felho(cx - 40, te + 84, .7, .95) + felho(cx + 66, te + 132, .5, .85) + '</g>' +
    T('M' + a + ' ' + (al - 96) + ' C' + (cx - 50) + ' ' + (al - 140) + ' ' + (cx + 10) + ' ' + (al - 82) + ' ' + b + ' ' + (al - 124) + ' V' + al + ' H' + a + 'Z', '#b9dcc4') + '<path d="M' + a + ' ' + (al - 58) + ' C' + (cx - 30) + ' ' + (al - 94) + ' ' + (cx + 40) + ' ' + (al - 40) + ' ' + b + ' ' + (al - 76) + ' V' + al + ' H' + a + 'Z" fill="url(#ta-kpc-kzRet2)"/>';
  [[-.52, -50, 1], [.46, -56, 1.15], [-.02, -34, .7]].forEach(function (q) { s += Fo(R(cx + q[0] * w), al + q[1], 0, q[2], P('M-4 16 L-3 -4 H3 L4 16Z', '#a87a52', 1.3) + P('M0 -58 C12 -50 14 -40 20 -30 C28 -18 22 0 6 0 C2 3 -2 3 -6 0 C-22 0 -28 -18 -20 -30 C-14 -40 -12 -50 0 -58Z', '#84c48c', 1.7) + F('M-12 -28 C-9 -36 -5 -42 -1 -48', 2.2, .5)); });
  for (var i = 0; i < 7; i++) s += Fo(R(a + 14 + i * w * .3), R(al - 10 - (i % 3) * 7), 0, .52, rozsa(0, 0, 1, ['#f4a2b8', '#ffe08a', '#ffffff'][i % 3]));
  s += '</g>' + T('M' + (a + 14) + ' ' + (al - 30) + ' L' + (cx - 24) + ' ' + (te + 30) + ' H' + cx + ' L' + (a + 46) + ' ' + (al - 30) + 'Z', '#ffffff', .26);
  s += P('M' + (cx - 4) + ' ' + te + ' H' + (cx + 4) + ' V' + al + ' H' + (cx - 4) + 'Z', '#fffaf0', 1.5, '#a58a62') + P('M' + a + ' ' + (te + w + 18) + ' H' + b + ' V' + (te + w + 26) + ' H' + a + 'Z M' + a + ' ' + (te + w + 118) + ' H' + b + ' V' + (te + w + 125) + ' H' + a + 'Z', '#fffaf0', 1.4, '#a58a62');
  s += '<path d="' + d + '" fill="none" stroke="' + K(ARANY) + '" stroke-width="15"/><path d="' + d + '" fill="none" stroke="' + G(ARANY) + '" stroke-width="11"/>' + F('M' + (a - 2) + ' ' + (al - 10) + ' V' + (te + w) + ' C' + (a - 2) + ' ' + (te + w * .5) + ' ' + (cx - w * .6) + ' ' + (te + 2) + ' ' + (cx - 8) + ' ' + (te - 1), 2, .75);
  s += P('M' + (a - 20) + ' ' + (al - 5) + ' H' + (b + 20) + ' C' + (b + 18) + ' ' + (al + 6) + ' ' + (b + 12) + ' ' + (al + 10) + ' ' + (b + 6) + ' ' + (al + 12) + ' H' + (a - 6) + ' C' + (a - 12) + ' ' + (al + 10) + ' ' + (a - 18) + ' ' + (al + 6) + ' ' + (a - 20) + ' ' + (al - 5) + 'Z', '#fffaf0', 1.8, '#a58a62');
  [-1, 1].forEach(function (e) { var x = cx + e * (w + 24), q = function (u) { return R(x - e * u); }, c = '#f2a98f'; s += '<g>' + P('M' + q(0) + ' ' + (te - 8) + ' C' + q(40) + ' ' + (te - 4) + ' ' + q(72) + ' ' + (te - 2) + ' ' + q(86) + ' ' + (te - 8) + ' C' + q(84) + ' ' + (te + 70) + ' ' + q(56) + ' ' + (te + 128) + ' ' + q(26) + ' ' + (te + 158) + ' C' + q(40) + ' ' + (te + 200) + ' ' + q(44) + ' ' + (al - 30) + ' ' + q(42) + ' ' + (al + 26) + ' C' + q(30) + ' ' + (al + 32) + ' ' + q(8) + ' ' + (al + 32) + ' ' + q(-6) + ' ' + (al + 26) + ' C' + q(-4) + ' ' + (te + 160) + ' ' + q(-2) + ' ' + (te + 80) + ' ' + q(0) + ' ' + (te - 8) + 'Z', c, 2.2) + L('M' + q(20) + ' ' + (te - 2) + ' C' + q(26) + ' ' + (te + 60) + ' ' + q(22) + ' ' + (te + 110) + ' ' + q(12) + ' ' + (te + 156) + ' M' + q(50) + ' ' + (te) + ' C' + q(52) + ' ' + (te + 60) + ' ' + q(38) + ' ' + (te + 116) + ' ' + q(20) + ' ' + (te + 156) + ' M' + q(10) + ' ' + (te + 176) + ' C' + q(12) + ' ' + (al - 60) + ' ' + q(10) + ' ' + (al - 20) + ' ' + q(8) + ' ' + (al + 24) + ' M' + q(20) + ' ' + (te + 176) + ' C' + q(28) + ' ' + (al - 60) + ' ' + q(28) + ' ' + (al - 20) + ' ' + q(26) + ' ' + (al + 24), K(c), 1.6, .38) + F('M' + q(70) + ' ' + (te + 14) + ' C' + q(66) + ' ' + (te + 66) + ' ' + q(48) + ' ' + (te + 112) + ' ' + q(30) + ' ' + (te + 136), 2.8, .55) + P('M' + q(-6) + ' ' + (te + 154) + ' C' + q(8) + ' ' + (te + 166) + ' ' + q(20) + ' ' + (te + 162) + ' ' + q(30) + ' ' + (te + 152) + ' L' + q(33) + ' ' + (te + 164) + ' C' + q(20) + ' ' + (te + 176) + ' ' + q(6) + ' ' + (te + 178) + ' ' + q(-6) + ' ' + (te + 168) + 'Z', ARANY, 1.8) + '</g>'; });
  return s + P('M' + (a - 36) + ' ' + (te - 16) + ' H' + (b + 36) + ' V' + (te - 6) + ' H' + (a - 36) + 'Z', ARANY, 1.8) + P(El(a - 40, te - 11, 9, 9) + El(b + 40, te - 11, 9, 9), ARANY, 1.8) + F('M' + (a - 30) + ' ' + (te - 13) + ' H' + (b + 30), 1.8);
}
function tobblet(x, y, s, fig, k) {                             /* „ennyivel több”: piros-fehér csíkos gyertya, széles fehér szegéllyel, hogy ruha és haj előtt is elváljon; fig: lüktet */
  var d = 'M-5.6 0 V-25 C-3.4 -28.4 3.4 -28.4 5.6 -25 V0 C3.4 2.6 -3.4 2.6 -5.6 0Z';
  return Fo(R(x), R(y), 0, s, '<path' + (fig ? ' class="kpc-lukt3"' : '') + ' d="' + d + '" fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linejoin="round"/>' + P(d, KK.piros, 1.8, '#8c1420') + L('M-5 -3 L5 -9.5 M-5 -11.5 L5 -18 M-5 -20 L3.6 -25.6', '#ffffff', 3, 1) + L('M0 -27 V-30', '#5a4050', 1.6, 1) + lang('0,-29', '.46,.52', k));
}
function lang(h, m, k) { return '<g transform="translate(' + h + ') scale(' + m + ')"><g class="zt-lang" style="animation-delay:-' + R(k * .31 % 1.3) + 's">' + balLang() + '</g></g>'; }
function gyertya(x, y, s, uj, k, c) {   /* c: a szín, ha nem sárga (zöld = az új gyertya) */
  return Fo(R(x), R(y), 0, s, '<g' + (uj ? ' class="kpc-esik"' : '') + '>' + P('M-5 0 V-24 C-3 -27 3 -27 5 -24 V0 C3 2.4 -3 2.4 -5 0Z', c || KK.sarga, 1.7, c ? '#2f6b26' : '#94620e') + F('M-2 -4 V-20', 2, .8) + L('M0 -26 V-29', '#5a4050', 1.6, 1) + lang('0,-28', '.44,.5', k) + '</g>');
}
function eltunt(x, y, s) { return Fo(R(x), R(y), 0, s, '<path d="M-5 0 V-24 C-3 -27 3 -27 5 -24 V0 C3 2.4 -3 2.4 -5 0Z" fill="#ffffff" fill-opacity=".55" stroke="#a58aa8" stroke-width="1.8" stroke-dasharray="4 3"/>'); }   /* itt állt egy gyertya */
function allo(x, y, s, piros) {   /* egy gyertya a sínen: még nem ég, mert még senkié */
  var d = 'M-5 0 V-24 C-3 -27 3 -27 5 -24 V0Z';
  return Fo(R(x), R(y), 0, s, L('M0 -26 V-31', '#5a4050', 1.7, 1) + (piros ? P(d, KK.piros, 1.8, '#8c1420') + L('M-4.4 -3 L4.4 -9 M-4.4 -11 L4.4 -17 M-4.4 -19 L3.4 -24', '#ffffff', 2.8, 1) : P(d, KK.sarga, 1.7, '#94620e') + F('M-2 -4 V-20', 2, .8)));
}
/* 🕯️ GYERTYASÍN: az „együtt ennyi évesek” gyertyái egy aranysínen, tízesével. n = [sárga, ennyi üres hely marad utána (már a tortákon vannak)]; o: { w: szélesség, sor: hány fér egy sorba, s: gyertya mérete, tav: sorköz } */
function gyertyasin(cx, y, n, o) {
  var S = n[0] + n[1], sorok = Math.ceil(S / o.sor), s = '', i, r;
  for (r = 0; r < sorok; r++) {
    var a = r * o.sor, b = Math.min(S, a + o.sor), db = b - a, k = Math.min(o.koz, o.w / (db + Math.floor((db - 1) / 10) * .8 + 1)), hossz = (db - 1) * k + Math.floor((db - 1) / 10) * k * .8, x0 = cx - hossz / 2, yy = y + r * o.tav;
    s += P('M' + R(x0 - k) + ' ' + (yy - 1) + ' H' + R(x0 + hossz + k) + ' C' + R(x0 + hossz + k + 5) + ' ' + (yy + 2) + ' ' + R(x0 + hossz + k + 5) + ' ' + (yy + 6) + ' ' + R(x0 + hossz + k) + ' ' + (yy + 9) + ' H' + R(x0 - k) + ' C' + R(x0 - k - 5) + ' ' + (yy + 6) + ' ' + R(x0 - k - 5) + ' ' + (yy + 2) + ' ' + R(x0 - k) + ' ' + (yy - 1) + 'Z', ARANY, 1.8) + F('M' + R(x0 - k + 3) + ' ' + (yy + 1.6) + ' H' + R(x0 + hossz), 1.8);
    for (i = 0; i < db; i++) { var x = x0 + (i + Math.floor(i / 10) * .8) * k; s += a + i < n[0] ? allo(x, yy, o.s) : T(El(R(x), yy + 3.4, 3.4 * o.s + .6, 2 * o.s + .4), '#7a4a1a', .55); }
  }
  return s;
}
function emelet(R0, ry, h, c, minta) {
  var i, s, n = Math.max(6, Math.round(R0 / 13)), d, w = 2 * R0 / n;
  s = P('M' + -R0 + ' 0 V' + h + ' C' + -R0 + ' ' + (h + ry * 1.33) + ' ' + R0 + ' ' + (h + ry * 1.33) + ' ' + R0 + ' ' + h + ' V0Z', c, 2.3) + T('M' + R0 * .45 + ' ' + ry * .8 + ' V' + (h + ry * .88) + ' C' + R0 * .8 + ' ' + (h + ry * .7) + ' ' + R0 + ' ' + (h + ry * .4) + ' ' + R0 + ' ' + h + ' V0Z', '#4a2f5a', .13);
  /* habgyöngy alul */
  for (i = 0; i <= n; i++) { var u = -1 + 2 * i / n, yy = h + ry * Math.sqrt(Math.max(0, 1 - u * u)); s += T(El(R(u * R0 * .985), R(yy), R(w * .4), R(w * .34)), '#ffffff') + '<path d="' + El(R(u * R0 * .985), R(yy), R(w * .4), R(w * .34)) + '" fill="none" stroke="#b79ab8" stroke-width="1"/>'; }
  /* lecsorgó máz: egy alak */
  d = 'M' + -R0 + ' 0 C' + -R0 + ' ' + -ry * 1.33 + ' ' + R0 + ' ' + -ry * 1.33 + ' ' + R0 + ' 0';
  for (i = n; i > 0; i--) { var a = -1 + 2 * i / n, b = -1 + 2 * (i - 1) / n, ya = ry * Math.sqrt(Math.max(0, 1 - a * a)), yb = ry * Math.sqrt(Math.max(0, 1 - b * b)), l = h * (i % 2 ? .46 : .28) + 3; d += ' C' + R(a * R0) + ' ' + R(ya + l) + ' ' + R(b * R0 + w * .15) + ' ' + R(yb + l * 1.15) + ' ' + R(b * R0) + ' ' + R(yb + (i > 1 ? 3 : 0)); }
  s += P(d + 'Z', '#fff8f0', 2, mix(c, '#6a3a5a', .55)) + '<ellipse cx="0" cy="0" rx="' + R0 * .93 + '" ry="' + ry * .86 + '" fill="' + mix(c, '#ffffff', .74) + '" opacity=".75"/>' + F('M' + -R0 * .86 + ' ' + -ry * .3 + ' C' + -R0 * .66 + ' ' + -ry * .8 + ' ' + -R0 * .3 + ' ' + -ry * .92 + ' 0 ' + -ry * .93, 2.6, .95);
  return s;
}
function torta(kis, kul, c, o) {
  var R1 = o.R, ry = o.ry, h = o.h, s = '<ellipse cx="0" cy="' + (h + ry + 9) + '" rx="' + R1 * 1.2 + '" ry="' + ry * .5 + '" fill="#4a2f5a" opacity=".16"/>', i, x, r;
  s += P('M' + -R1 * 1.14 + ' ' + h + ' C' + -R1 * 1.14 + ' ' + (h + ry * 1.72) + ' ' + R1 * 1.14 + ' ' + (h + ry * 1.72) + ' ' + R1 * 1.14 + ' ' + h + ' V' + (h + 6) + ' C' + R1 * 1.14 + ' ' + (h + ry * 1.72 + 8) + ' ' + -R1 * 1.14 + ' ' + (h + ry * 1.72 + 8) + ' ' + -R1 * 1.14 + ' ' + (h + 6) + 'Z', ARANY, 2) + P(El(0, h, R1 * 1.14, ry * 1.27), mix(ARANY, '#ffffff', .4), 1.6);
  s += emelet(R1, ry, h, c);
  var tf = -ry * .42, h2 = o.h2, R2 = R1 * .64, r2 = ry * .56;
  if (kul) {
    s += '<g transform="translate(0,' + R(tf - h2) + ')">' + emelet(R2, r2, h2, '#fff1ea') + '</g>';
    var ks = Math.min(R2 * 1.66 / Math.max(5, kul - 1), o.koz * 1.25);   /* egy sorban, elöl: legfeljebb 6 (nagyobb különbségnél szalag van) */
    for (i = 0; i < kul; i++) s += tobblet((i - (kul - 1) / 2) * ks, tf - h2 + r2 * .5, o.gs * 1.2, o.fig, i);
  }
  var alap = o.alap == null ? kis : o.alap, tele = Math.max(kis, alap);   /* alap: ennyi volt a lapozás előtt; ami azóta jött: zöld, ami eltűnt: halvány */
  for (i = 0; i < tele; i++) { r = Math.floor(i / o.sor); var q = i % o.sor; x = (q - (o.sor - 1) / 2) * o.koz + (o.sor > 5 ? (q > 4 ? 5 : -5) : 0) + (r % 2 ? o.koz * .5 : 0) - (tele > o.sor ? o.koz * .25 : 0); var gy = ry * ((o.y0 == null ? .24 : o.y0) + r * o.lep); s += i < kis ? gyertya(x, gy, o.gs, o.uj && i >= kis - 1, i + 3, i >= alap ? KK.uj : '') : eltunt(x, gy, o.gs); }
  return s;
}
function tabla(x, y, t, s) { var w = t.length * 5.6 + 20; return Fo(x, y, 0, s || 1, P('M' + -w + ' 0 C' + (-w + 4) + ' -6 ' + (-w + 4) + ' -12 ' + (-w + 8) + ' -15 H' + (w - 8) + ' C' + (w - 4) + ' -12 ' + (w - 4) + ' -6 ' + w + ' 0 C' + (w - 4) + ' 6 ' + (w - 4) + ' 12 ' + (w - 8) + ' 15 H' + (-w + 8) + ' C' + (-w + 4) + ' 12 ' + (-w + 4) + ' 6 ' + -w + ' 0Z', ARANY, 1.9) + P('M' + (-w + 10) + ' 0 V-10 H' + (w - 10) + ' V10 H' + (-w + 10) + 'Z', '#fffaf0', 1.1, '#b98a34') + '<text x="0" y="6.5" text-anchor="middle" font-size="19" font-weight="700" font-family="Fredoka,Segoe UI,sans-serif" fill="#4a3a6e">' + t + '</text>'); }
function asztal(W, te, H) {                                     /* fehér abrosz, csipkeszegéllyel */
  var s = P('M-10 ' + te + ' H' + (W + 10) + ' V' + (H + 10) + ' H-10Z', '#fdf6f2', 2, '#a58aa8'), i, n = Math.round(W / 44), w = W / n, d;
  s += '<rect x="0" y="' + te + '" width="' + W + '" height="' + (H - te) * .5 + '" fill="#ffffff" opacity=".6"/>';
  d = 'M-10 ' + (H - 30); for (i = 0; i < n; i++) d += ' Q' + R(i * w + w / 2) + ' ' + (H - 4) + ' ' + R((i + 1) * w) + ' ' + (H - 30);
  return s + L(d, '#d9b6d0', 3, .9) + L(d.replace(/ (\d+(\.\d+)?)$/, ' $1'), ARANY, 1.2, .8);
}
var SZIN = { roza: KK.roza, vince: KK.vince, hanna: KK.hanna, kiralyno: KK.kir, kiraly: KK.kiraly, luca: '#f3a86b', aron: '#6cbcc4', szomszed: '#8d9be0', anyu: '#ef9f86' };   /* a torta színe: család + vendégek */
function termet(kor) { return Math.min(1, .7 + kor * .0215); }
function szalagdb(x, y, h, reszek, e) {                        /* reszek = [[hossz, szín, név?, lüktet?]…] ; közös kezdővonal: x */
  var s = '', p = x, i, ossz = reszek.reduce(function (a, r) { return a + r[0]; }, 0), v = x + ossz * e;
  s += '<path d="M' + x + ' ' + (y + h + 3) + ' H' + R(v) + ' V' + (y + h + 9) + ' H' + (x + 4) + 'Z" fill="#4a2f5a" opacity=".14"/>';
  reszek.forEach(function (r) {
    var b = p + r[0] * e; if (b - p < .5) return;
    s += P('M' + R(p) + ' ' + y + ' H' + R(b) + ' V' + (y + h) + ' H' + R(p) + 'Z', r[1], 2) + F('M' + R(p + 4) + ' ' + (y + h * .2) + ' H' + R(b - 4), h * .1, .7);
    for (i = 1; i < r[0]; i++) s += L('M' + R(p + i * e) + ' ' + (y + h * (i % 10 ? .66 : .3)) + ' V' + (y + h - 1.5), K(r[1]), i % 10 ? 1.2 : 2, .6);
    if (r[2]) s += '<text x="' + R((p + b) / 2) + '" y="' + (y + h * .56) + '" text-anchor="middle" font-size="' + h * .42 + '" font-weight="700" font-family="Fredoka,Segoe UI,sans-serif" fill="#33224a">' + r[2] + '</text>';
    if (r[3]) s += '<rect class="kpc-lukt3" x="' + R(p) + '" y="' + y + '" width="' + R(b - p) + '" height="' + h + '" fill="none" stroke="#ffffff" stroke-width="5"/>';
    p = b;
  });
  return s;
}
function erem(k, x, y, r) { var id = 'ta-kpc-kkE' + k + Math.round(r); return '<clipPath id="' + id + '"><path d="' + El(x, y, r, r) + '"/></clipPath>' + P(El(x, y, r + 5, r + 5), ARANY, 2) + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + mix(SZIN[k], '#ffffff', .62) + '"/><g clip-path="url(#' + id + ')">' + alak(k, x, y + r * .24, r / 62, 1) + '</g>' + '<path d="' + El(x, y, r, r) + '" fill="none" stroke="' + K(ARANY) + '" stroke-width="1.8"/>'; }
function defs() { var s = '<defs>' + DEFS, k; for (k in GR) s += GR[k]; return s + '</defs>'; }
return { defs: defs, ARANY: ARANY, NEV: NEV, SZIN: SZIN, KK: KK, alak: alak, bolcso: bolcso, termet: termet, torta: torta, gyertya: gyertya, gyertyasin: gyertyasin, tabla: tabla, asztal: asztal, selyemfal: selyemfal, szalagdb: szalagdb, erem: erem,
  eszkoz: { GR: GR, KK: KK, ket: ket, Bo: Bo, masni: masni, korona: korona, alak: alak, torta: torta, emelet: emelet, ablak: ablak, lambi: lambi, parketta: parketta, selyemfal: selyemfal } };
})(ZT_RAJZ.eszkoz, KASTELY_DISZ);
