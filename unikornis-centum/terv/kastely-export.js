/* a kastely-export.py futtatja a kastely-rajz.js + kastely-kint.js után: a rétegek és a helyek fájljai */
var STILUS = '.csillan{animation:csillan 2.6s ease-in-out infinite}@keyframes csillan{0%,100%{transform:scale(.55);opacity:.4}50%{transform:scale(1.1);opacity:1}}.lukt{animation:lukt 3.2s ease-in-out infinite}@keyframes lukt{0%,100%{opacity:.55}50%{opacity:1}}.forog{animation:forog 60s linear infinite}@keyframes forog{to{transform:rotate(360deg)}}.leng{animation:leng 4s ease-in-out infinite}@keyframes leng{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}.lobog{animation:lobog 2.2s ease-in-out infinite}@keyframes lobog{0%,100%{transform:skewY(0)}50%{transform:skewY(7deg)}}.pihe{animation:pihe 8s ease-in-out infinite}@keyframes pihe{0%{transform:translate(0,0);opacity:0}20%,75%{opacity:.9}100%{transform:translate(8px,-40px);opacity:0}}@media (prefers-reduced-motion:reduce){*{animation:none!important}}';
var DEF = {
  kzFirka: '<filter id="kzFirka" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="1" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter>',
  kzLagy: '<filter id="kzLagy" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16"/></filter>',
  kzFeny: '<radialGradient id="kzFeny"><stop offset="0" stop-color="#fff6cf" stop-opacity=".95"/><stop offset=".5" stop-color="#ffe9a8" stop-opacity=".42"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>',
  kzHasad: '<linearGradient id="kzHasad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe39a"/><stop offset=".55" stop-color="#fff5cf"/><stop offset="1" stop-color="#ffd27a"/></linearGradient>',
  kzSugar: '<linearGradient id="kzSugar" gradientUnits="userSpaceOnUse" x1="0" y1="-120" x2="0" y2="-250"><stop offset="0" stop-color="#ffe08a" stop-opacity=".95"/><stop offset="1" stop-color="#fff3c4" stop-opacity=".25"/></linearGradient>',
  kzEg: '<linearGradient id="kzEg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="900"><stop offset="0" stop-color="#a9cdee"/><stop offset=".4" stop-color="#dcebf8"/><stop offset=".62" stop-color="#fdf1dc"/></linearGradient>',
  kzRet1: '<linearGradient id="kzRet1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3ecbd"/><stop offset="1" stop-color="#a9d795"/></linearGradient>',
  kzRet2: '<linearGradient id="kzRet2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c6e8ae"/><stop offset="1" stop-color="#93cb80"/></linearGradient>',
  kzRet3: '<linearGradient id="kzRet3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe5a6"/><stop offset="1" stop-color="#8cc97c"/></linearGradient>',
  kzPajzs: '<clipPath id="kzPajzs"><path d="' + PAJZS + '"/></clipPath>' };
var KI = [];
function kivitel(nev, vb, rajz) {
  GR = {}; var s = rajz(), d = '<style>' + STILUS + '</style>', k;
  for (k in DEF) if (s.indexOf('#' + k + ')') >= 0) d += DEF[k];
  for (k in GR) d += GR[k];
  s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb.join(' ') + '" width="' + vb[2] + '" height="' + vb[3] + '">\n<!-- Thinking horses · ' + nev + ' · terv/kastely-export.py (2026-12-18) -->\n<defs>' + d + '</defs>\n' + s + '\n</svg>\n';
  KI.push(nev + '|' + btoa(unescape(encodeURIComponent(s))));
}
/* ── a hasadék a térképen: a piros zászló a csúcson marad ── */
var ZASZLO = '<g filter="url(#kzFirka)"><path d="M1250,76 L1250,46" stroke="#5a4a7a" stroke-width="2.4"/></g><path d="M1251,46 Q1262,50 1274,47 Q1268,54 1274,60 Q1262,58 1251,60 Z" fill="#e8736f" stroke="#5a4a7a" stroke-width="1.5"><animate attributeName="d" values="M1251,46 Q1262,50 1274,47 Q1268,54 1274,60 Q1262,58 1251,60 Z;M1251,46 Q1262,43 1274,49 Q1270,55 1274,62 Q1262,64 1251,60 Z;M1251,46 Q1262,50 1274,47 Q1268,54 1274,60 Q1262,58 1251,60 Z" dur="2.2s" repeatCount="indefinite"/></path>';
var TVB = [1186, 30, 112, 240];
kivitel('vilag/fejtoro-kesz.svg', TVB, function () { return hasadekTerkep() + ZASZLO; });
kivitel('vilag/fejtoro-viragos.svg', TVB, function () { return hasadekTerkep() + ZASZLO + viragok(9, 1196, 1222, 240, 256, 3).replace(/scale\([\d.]+\)/g, 'scale(.42)') + viragok(7, 1262, 1288, 240, 256, 21).replace(/scale\([\d.]+\)/g, 'scale(.42)'); });
kivitel('vilag/fejtoro-epul.svg', TVB, function () { return '<g opacity=".75">' + hasadekTerkep().replace(/<ellipse class="lukt"[^>]*>/, '').replace('url(#kzHasad)', '#a79ac6').replace(/<path d="M1226,240[^>]*>/, '').replace(/<g fill="#fff3b8">.*?<\/g>/, '') + '</g>' + ZASZLO; });   /* alszik: nem jön ki belőle fény */

/* ── a völgy rétegei: a rajz a széleken túl is folytatódik (kifestve) ── */
var VVB = [-560, -160, 2720, 1220];
kivitel('volgy/eg.svg', VVB, function () { return '<rect x="-560" y="-160" width="2720" height="1220" fill="url(#kzEg)"/><circle cx="1010" cy="150" r="230" fill="url(#kzFeny)"/>'; });
kivitel('volgy/tavoli.svg', VVB, function () {
  return T('M-560 380 C-420 300 -330 290 -240 250 C-160 320 -80 400 -10 470 C120 380 200 330 290 250 C350 300 400 330 470 380 C560 300 640 250 720 170 C800 250 880 310 960 372 C1060 300 1130 260 1200 210 C1300 300 1420 380 1610 430 C1760 360 1860 300 1960 230 C2040 300 2100 340 2160 360 V700 H-560Z', '#dcd8f2', 1) +
    T('M720 170 C748 198 774 222 800 246 C780 244 768 262 752 250 C740 268 728 252 712 262 C700 250 686 256 668 226 C688 204 704 188 720 170Z M1200 210 C1222 230 1244 250 1264 268 C1244 264 1230 280 1214 268 C1200 280 1186 268 1160 240 C1174 230 1188 220 1200 210Z M290 250 C312 268 330 282 346 292 C322 292 310 306 294 294 C280 304 268 296 250 290 C266 274 278 262 290 250Z', '#ffffff', .9);
});
kivitel('volgy/kozep.svg', VVB, function () {
  var s = '<path d="M-560 560 H-10 C260 500 520 470 800 486 C1100 470 1360 510 1610 548 H2160 V910 H-560Z" fill="url(#kzRet1)"/>' + F('M60 548 C300 498 560 478 800 492 C1080 478 1330 510 1560 544', 3, .5), i;
  for (i = 0; i < 9; i++) s += fa([250, 318, 396, 1130, 1196, 1262, 1330, 560, 500][i], [536, 524, 520, 512, 520, 526, 536, 506, 512][i], [.8, .95, .75, .8, .95, .75, .9, .6, .7][i], i % 2 ? '#8cc6a0' : '#7fbf8a');
  s += '<path d="M470 700 C560 590 680 566 820 564 C970 566 1090 596 1170 706 C980 760 660 760 470 700Z" fill="url(#kzRet2)" stroke="' + K('#a4d491') + '" stroke-width="1.6" stroke-opacity=".35"/>' + F('M540 650 C610 600 700 580 800 576', 3, .6);
  s += '<path d="M-560 742 H-10 C200 690 420 700 640 722 C900 742 1260 690 1610 730 H2160 V1060 H-560Z" fill="url(#kzRet3)"/>';
  var ut = [['M150 806 C300 800 470 806 600 790 C740 770 800 720 818 634', 52], ['M330 800 C366 786 388 766 396 738', 40]];
  ut.forEach(function (u) { s += L(u[0], '#b98a6a', u[1] + 5, 1); }); ut.forEach(function (u) { s += L(u[0], '#f3dfb8', u[1], 1) + L(u[0], '#fff6dc', u[1] * .35, .55); });
  s += '<path d="M2160 -160 H1610 V120 C1540 150 1500 210 1512 280 C1470 330 1470 420 1440 480 C1400 560 1420 660 1370 740 C1440 790 1540 780 1610 800 H2160Z" fill="' + G(SZI) + '" stroke="' + K(SZI) + '" stroke-width="2.4" stroke-opacity=".6"/>' + F('M1586 148 C1536 180 1514 226 1524 284 C1486 340 1484 420 1456 484', 3.4);
  s += '<g filter="url(#kzLagy)"><path d="M1120 640 C1180 560 1300 590 1360 540 C1440 500 1530 520 1640 470 H2200 V760 H1640 C1480 800 1240 790 1160 750 C1100 730 1090 670 1120 640Z" fill="#ffffff" opacity=".93"/><path d="M1240 560 C1330 500 1400 520 1470 450 C1530 420 1580 430 1640 400 H2200 V640 H1260Z" fill="#ffffff" opacity=".8"/></g>';
  s += '<path d="M-560 -160 H-40 C-30 -60 -30 20 -10 60 C70 90 110 160 100 240 C150 300 170 380 168 460 C210 540 236 640 250 752 C256 800 220 826 150 834 H-560Z" fill="' + G(SZI) + '" stroke="' + K(SZI) + '" stroke-width="2.6"/>' + F('M10 84 C70 110 96 170 88 246 C134 308 154 384 152 466 C190 540 214 630 230 736', 4) + L('M30 200 C50 250 40 300 62 340 M120 470 C130 520 150 560 152 600 M22 420 C34 460 26 500 40 540 M-150 180 C-120 260 -140 330 -110 400 M-330 300 C-300 380 -320 460 -290 540', K(SZI), 2, .35);
  s += '<ellipse class="lukt" cx="112" cy="690" rx="100" ry="170" fill="url(#kzFeny)"/>' + L('M100 530 L92 500 L100 474 M72 640 L44 622 L34 590 M136 664 L160 648 L166 620 M148 742 L180 734 L194 748', K(SZI), 2.4, .5) + T('M58 828 L70 780 L54 740 L72 700 L60 660 L84 622 L80 584 L98 552 L100 528 L114 562 L124 590 L118 622 L140 664 L130 702 L154 742 L138 786 L158 828 C134 836 82 836 58 828Z', '#75649f') + '<path d="M76 826 L86 780 L70 740 L88 700 L76 662 L98 626 L94 590 L104 564 L112 592 L106 626 L126 666 L116 704 L138 744 L124 786 L142 826 C120 834 96 834 76 826Z" fill="url(#kzHasad)" stroke="#8a6a3a" stroke-width="2"/>';
  s += P('M4 846 C6 812 44 808 54 838 C50 850 10 852 4 846Z', SZI, 2) + P('M166 846 C172 820 204 822 208 844 C198 852 172 852 166 846Z', SZI, 2);
  return s + viragok(26, 480, 1330, 780, 880, 5) + viragok(8, 190, 330, 850, 890, 40) + viragok(26, -520, 2100, 910, 1040, 77);
});
/* a mozgó réteg a lapba épül be (hely.js helyMozgoBetolt): csak SMIL, saját azonosítók. Alul a felhők, felül a lepkék és a köd lehelete */
function smil(t, v, s, k) { return '<animateTransform attributeName="transform" type="' + t + '" values="' + v + '" dur="' + s + 's" begin="-' + (k || 0) + 's" repeatCount="indefinite"/>'; }
kivitel('volgy/mozgo.svg', VVB, function () {
  var s = '<g id="vm-also">', i;
  for (i = 0; i < 4; i++) s += '<g>' + smil('translate', '0 0;34 0;0 0', 26, i * 9) + '<path transform="translate(' + [380, 900, 1330, -220][i] + ',' + [120, 96, 150, 90][i] + ') scale(' + [1, .8, 1.1, 1][i] + ')" d="M-70 14 C-92 12 -90 -12 -66 -12 C-62 -34 -30 -38 -18 -22 C-4 -44 34 -38 38 -14 C62 -22 82 -2 68 12 C50 20 -50 20 -70 14Z" fill="#ffffff" opacity=".88"/></g>';
  s += '</g><g id="vm-felso">';
  [[560, 690, '#f6a5c0', 0], [1010, 760, '#9fd4f5', 3], [700, 820, '#fce49a', 5]].forEach(function (q) {
    s += '<g>' + smil('translate', '0 0;40 -30;-26 -46;0 0', 9, q[3]) + '<g transform="translate(' + q[0] + ',' + q[1] + ')"><g>' + smil('scale', '1 1;.45 1;1 1', 1, q[3]) + P('M0 0 C-4 -14 -18 -14 -16 -4 C-18 6 -6 8 0 0Z M0 0 C4 -14 18 -14 16 -4 C18 6 6 8 0 0Z', q[2], 1.3) + '</g>' + L('M0 -5 V6', '#4a2f5a', 2.2, 1) + '</g></g>';
  });
  return s + '<g opacity=".5">' + smil('translate', '0 0;34 0;0 0', 22, 4) + '<path filter="url(#kzLagy)" d="M1180 700 C1240 650 1330 660 1400 630 C1480 600 1540 610 1620 590 V700 C1480 740 1260 750 1180 700Z" fill="#ffffff"/></g></g>';
});
/* ── a két épület ── */
var KV = [530, 120, 580, 560], BV = [240, 440, 320, 330];
function kastelyKep(mod) {
  return '<g transform="translate(820,632) scale(.89)">' + kastely() +
    (mod === 'kopar' ? P('M-50 4 V-76 C-50 -112 -22 -130 -1 -143 V4Z', FA, 2.2) + P('M50 4 V-76 C50 -112 22 -130 1 -143 V4Z', FA, 2.2) + L('M-49 -84 H-3 M-49 -20 H-3 M49 -84 H3 M49 -20 H3', '#5a4a5a', 4, .75) + L('M-25 -112 V2 M25 -112 V2', K(FA), 1.4, .45) + P(El(-9, -48, 4.5, 5.5), ARANY, 1.5) + P(El(9, -48, 4.5, 5.5), ARANY, 1.5) : '') + '</g>' +
    (mod === 'viragos' ? viragok(12, 590, 745, 640, 664, 12) + viragok(12, 895, 1060, 640, 664, 31) : '');
}
['kopar', 'berendezett', 'viragos'].forEach(function (m) { kivitel('volgy/kastely-' + m + '.svg', KV, function () { return kastelyKep(m); }); });
kivitel('volgy/zrinyi-kesz.svg', BV, function () { return '<g transform="translate(398,742) scale(.92)">' + bastya() + '</g>'; });
kivitel('volgy/zrinyi-epul.svg', BV, function () { return '<g transform="translate(398,742) scale(.92)">' + bastya().replace(/class="lukt"/g, 'opacity="0"') + '</g>'; });
kivitel('volgy/zrinyi-viragos.svg', BV, function () { return '<g transform="translate(398,742) scale(.92)">' + bastya() + '</g>' + viragok(8, 282, 356, 742, 762, 8) + viragok(8, 440, 516, 742, 762, 19); });
