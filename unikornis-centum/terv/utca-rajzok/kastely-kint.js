/* ═════ kint: a hasadék a Fejtörő-hegyen (a térkép 1600×900-as rendszerében; a falu technikája: firka, lila vonal) ═════ */
function hasadekTerkep() {
  var kul = 'M1217,239 L1221,222 L1213,207 L1222,191 L1218,175 L1229,159 L1227,143 L1236,128 L1235,114 L1242,126 L1250,141 L1246,155 L1259,171 L1255,188 L1266,205 L1258,221 L1266,239 Z', bel = 'M1224,239 L1228,222 L1221,207 L1229,191 L1225,176 L1235,160 L1233,145 L1239,131 L1244,143 L1240,156 L1252,172 L1248,189 L1258,205 L1250,221 L1258,239 Z';
  return '<ellipse class="lukt" cx="1241" cy="192" rx="52" ry="76" fill="url(#kzFeny)"/><g filter="url(#kzFirka)" stroke="#5a4a7a" stroke-width="2" stroke-linejoin="round"><path d="' + kul + '" fill="#8f7fbd" stroke="none"/><path d="' + bel + '" fill="url(#kzHasad)" stroke-width="1.6"/>' +
    '<path d="M1235,114 L1232,104 L1235,97 M1227,143 L1218,137 L1214,128 M1259,171 L1269,164 L1272,155 M1213,207 L1204,203 L1200,194 M1266,205 L1275,203 L1281,209" fill="none" stroke-width="1.5" opacity=".7"/>' +
    '<path d="M1204,243 C1206,232 1220,231 1224,241 Z M1256,243 C1260,229 1276,231 1279,243 Z" fill="#c9bfe0"/></g>' +
    '<path d="M1226,240 C1234,236 1250,236 1257,240 L1264,247 H1219Z" fill="#fff0c4" opacity=".9"/><g fill="#fff3b8"><circle class="pihe" cx="1236" cy="200" r="1.7"/><circle class="pihe" style="animation-delay:-3s" cx="1246" cy="184" r="1.4"/><circle class="pihe" style="animation-delay:-5s" cx="1240" cy="222" r="1.5"/></g>';
}

/* ═════ a völgy a hegy belsejében ═════ */
function ablak(x, y, s, k) { return Fo(x, y, 0, s, P('M-7 12 V-4 C-7 -11 -3 -15 0 -18 C3 -15 7 -11 7 -4 V12Z', '#ffd98a', 1.8, '#6a4f7c') + L('M0 -16 V12 M-7 0 H7', '#6a4f7c', 1.2, .6) + '<circle class="lukt" style="animation-delay:-' + (k || 0) + 's" r="17" cy="-3" fill="url(#kzFeny)"/>'); }
function kisZaszlo(x, y, c, s) { return '<g transform="translate(' + x + ',' + y + ') scale(' + (s || 1) + ')">' + L('M0 2 V-34', '#8a6a3a', 3, 1) + P(El(0, -36, 3, 3), ARANY, 1.2) + '<g class="lobog">' + P('M1 -33 C12 -38 20 -29 34 -33 C30 -28 29 -25 33 -18 C20 -15 12 -23 1 -18Z', c, 1.6) + '</g></g>'; }
function csucsTeto(x, y, w, h, c) {
  return P('M' + (x - w) + ' ' + y + ' C' + (x - w * .5) + ' ' + (y - h * .3) + ' ' + (x - w * .16) + ' ' + (y - h * .66) + ' ' + x + ' ' + (y - h) + ' C' + (x + w * .16) + ' ' + (y - h * .66) + ' ' + (x + w * .5) + ' ' + (y - h * .3) + ' ' + (x + w) + ' ' + y + ' C' + (x + w * .4) + ' ' + (y + w * .2) + ' ' + (x - w * .4) + ' ' + (y + w * .2) + ' ' + (x - w) + ' ' + y + 'Z', c, 2.4) +
    L('M' + (x - w * .55) + ' ' + (y - h * .12) + ' C' + (x - w * .2) + ' ' + (y - h * .06) + ' ' + (x + w * .2) + ' ' + (y - h * .06) + ' ' + (x + w * .55) + ' ' + (y - h * .12) + ' M' + (x - w * .33) + ' ' + (y - h * .36) + ' Q' + x + ' ' + (y - h * .3) + ' ' + (x + w * .33) + ' ' + (y - h * .36), K(c), 1.4, .4) + F('M' + (x - w * .68) + ' ' + (y - h * .1) + ' C' + (x - w * .36) + ' ' + (y - h * .34) + ' ' + (x - w * .14) + ' ' + (y - h * .62) + ' ' + (x - 3) + ' ' + (y - h * .88), 2.6);
}
function torony(x, al, w, h, th, c, zc, k) {
  var t = al - h, s = P('M' + (x - w) + ' ' + al + ' C' + (x - w + 4) + ' ' + (al - h * .4) + ' ' + (x - w + 4) + ' ' + (t + 34) + ' ' + (x - w + 3) + ' ' + (t + 26) + ' L' + (x - w - 7) + ' ' + (t + 8) + ' V' + (t - 4) + ' H' + (x + w + 7) + ' V' + (t + 8) + ' L' + (x + w - 3) + ' ' + (t + 26) + ' C' + (x + w - 4) + ' ' + (t + 34) + ' ' + (x + w - 4) + ' ' + (al - h * .4) + ' ' + (x + w) + ' ' + al + 'Z', '#f0e3da', 2.4);
  s += T('M' + (x + w * .35) + ' ' + (t + 2) + ' H' + (x + w + 5) + ' V' + (t + 8) + ' L' + (x + w - 4) + ' ' + (t + 26) + ' L' + (x + w - 2) + ' ' + (al - 2) + ' H' + (x + w * .35) + 'Z', '#8a6ab0', .15) + L('M' + (x - w + 4) + ' ' + (t + 26) + ' H' + (x + w - 4), K(KO), 1.5, .45) + F('M' + (x - w + 10) + ' ' + (t + 40) + ' V' + (al - 18), 3.4);
  for (var i = 0; i < 6; i++) { var kx = x - w * .6 + vel(x + i) * w, ky = t + 50 + vel(x * 2 + i * 5) * (h - 80); s += L('M' + R(kx) + ' ' + R(ky) + ' h12 q3 5 0 9 h-12', '#a58a96', 1.3, .45); }
  return s + ablak(x, t + h * .34, w / 24, k) + (h > 190 ? ablak(x, t + h * .62, w / 27, k + 1) : '') + csucsTeto(x, t, w + 15, th, c) + kisZaszlo(x, t - th + 3, zc, w / 30);
}
function parkany(x0, x1, y, al) {   /* pártázatos várfal */
  var d = 'M' + x0 + ' ' + al + ' V' + y, n = Math.round((x1 - x0) / 34), b = (x1 - x0) / n, i;
  for (i = 0; i < n; i++) d += ' H' + R(x0 + b * i + b * .58) + ' V' + (y + 13) + ' H' + R(x0 + b * (i + 1)) + (i < n - 1 ? ' V' + y : '');
  var s = P(d + ' V' + al + 'Z', '#ecdcd2', 2.4);
  for (i = 0; i < (x1 - x0) / 22; i++) s += L('M' + R(x0 + 10 + vel(i + x0) * (x1 - x0 - 34)) + ' ' + R(y + 30 + vel(i * 3 + x0) * (al - y - 44)) + ' h13 q3 5 0 9 h-13', '#a58a96', 1.3, .42);
  return s + L('M' + x0 + ' ' + (y + 22) + ' H' + x1, K(KO), 1.4, .4) + F('M' + (x0 + 6) + ' ' + (y + 26) + ' H' + (x1 - 6), 2);
}
function kastely() {   /* (0,0) = a kapu talpa */
  var s = '<ellipse cx="0" cy="8" rx="310" ry="26" fill="#4a3a6a" opacity=".15"/>';
  s += torony(-118, -60, 40, 300, 130, KEK, '#f6a5c0', .4) + torony(122, -60, 40, 262, 122, '#d98aa8', '#9fd4f5', 1.4) + torony(2, -80, 60, 350, 168, LILA, '#f6c64f', .9);
  s += parkany(-236, 236, -122, 2) + torony(-240, 6, 44, 190, 112, '#d98aa8', '#9fd4f5', 2) + torony(240, 6, 44, 190, 112, KEK, '#f6a5c0', .2);
  s += P('M-74 4 V-84 C-74 -134 -32 -158 0 -176 C32 -158 74 -134 74 -84 V4Z', '#f5eadf', 2.4) + P('M-50 4 V-76 C-50 -112 -22 -130 0 -144 C22 -130 50 -112 50 -76 V4Z', '#ffd98a', 2.4, '#6a4f7c') + '<ellipse class="lukt" cx="0" cy="-52" rx="72" ry="86" fill="url(#kzFeny)"/>' +
    P('M-50 4 V-76 C-50 -94 -44 -106 -36 -115 L-30 -92 V10Z', FA, 2) + P('M50 4 V-76 C50 -94 44 -106 36 -115 L30 -92 V10Z', FA, 2) + L('M-48 -60 L-31 -56 M-48 -20 L-31 -14 M48 -60 L31 -56 M48 -20 L31 -14', ARANY, 3, 1) + F('M-66 -10 V-84 C-65 -122 -30 -146 -4 -163', 2.6);
  s += '<g transform="translate(0,-196) scale(.2)">' + cimerKep(4) + '</g>';
  [-1, 1].forEach(function (o) { s += '<g transform="translate(' + o * 112 + ',-92)"><g class="leng">' + P('M-17 0 H17 V64 L0 50 L-17 64Z', o < 0 ? KEK : '#d98aa8', 2) + P('M-21 -4 H21 V3 H-21Z', ARANY, 1.5) + T('M0 14 Q0 26 12 26 Q0 26 0 38 Q0 26 -12 26 Q0 26 0 14Z', '#ffffff', .75) + '</g></g>'; });
  return s;
}
function bastya() {   /* Zrínyi: zömök kőbástya, rajta a hegycsúcsról ismert piros zászló; (0,0) = a kapu talpa */
  var s = '<ellipse cx="0" cy="8" rx="150" ry="18" fill="#4a3a6a" opacity=".15"/>', i;
  s += P('M-122 4 C-114 -60 -112 -110 -114 -150 H114 C112 -110 114 -60 122 4 C70 18 -70 18 -122 4Z', '#e3cdb4', 2.6);
  s += P('M-130 -146 V-196 H-100 V-180 H-72 V-198 H-40 V-182 H-16 V-200 H16 V-182 H40 V-198 H72 V-180 H100 V-196 H130 V-146 C80 -130 -80 -130 -130 -146Z', '#ecdabf', 2.6) + T('M40 -140 C80 -138 110 -142 114 -148 C112 -100 114 -50 120 2 C90 12 60 14 44 14Z', '#8a6ab0', .16);
  for (i = 0; i < 20; i++) s += L('M' + R(-104 + vel(i + 60) * 186) + ' ' + R(-124 + vel(i * 7 + 3) * 112) + ' h17 q4 6 0 11 h-17', '#9a7c68', 1.4, .45);
  s += F('M-104 -134 C-102 -90 -104 -50 -110 -12 M-122 -186 V-152', 3.2) + P('M-40 10 V-58 C-40 -84 -18 -98 0 -100 C18 -98 40 -84 40 -58 V10 C20 14 -20 14 -40 10Z', '#c9b29a', 2.2) + P('M-28 10 V-54 C-28 -74 -12 -84 0 -85 C12 -84 28 -74 28 -54 V10Z', FA, 2.2) + L('M-10 -80 V10 M10 -80 V10', K(FA), 1.4, .5) + L('M-27 -50 H27 M-27 -12 H27', '#5a4a5a', 4, .75) + P(El(17, -28, 3.6, 3.6), ARANY, 1.3) + F('M-22 -2 V-52 C-20 -66 -12 -74 -4 -77', 2) + ablak(-74, -92, 1, .5) + ablak(74, -92, 1, 1.5);
  return s + kisZaszlo(0, -198, '#e8736f', 2.1);
}
function fa(x, y, s, c) { return Fo(x, y, 0, s, '<ellipse cx="0" cy="2" rx="24" ry="5" fill="#4a3a6a" opacity=".14"/>' + P('M-6 2 C-4 -12 -4 -22 -5 -34 H5 C4 -22 4 -12 7 2Z', FA, 1.8) + P('M0 -112 C10 -96 16 -90 24 -84 C20 -82 16 -82 14 -82 C22 -70 30 -62 38 -56 C32 -53 26 -53 22 -54 C30 -42 38 -34 46 -28 C20 -18 -20 -18 -46 -28 C-38 -34 -30 -42 -22 -54 C-26 -53 -32 -53 -38 -56 C-30 -62 -22 -70 -14 -82 C-16 -82 -20 -82 -24 -84 C-16 -90 -10 -96 0 -112Z', c || '#7fbf8a', 2) + F('M-4 -96 C-8 -90 -12 -87 -16 -84 M-12 -72 C-18 -64 -22 -60 -28 -57 M-20 -46 C-26 -38 -30 -34 -36 -30', 2)); }
function viragok(n, x0, x1, y0, y1, m) { for (var s = '', i = 0; i < n; i++) { var b = '', c = ['#f6a5c0', '#fce49a', '#c9a8e6', '#ffffff'][i % 4]; for (var j = 0; j < 5; j++) b += '<path transform="rotate(' + j * 72 + ')" d="M0 0 C-4 -2 -4 -7 0 -8 C4 -7 4 -2 0 0Z" fill="' + c + '" stroke="' + mix(c, '#5a3a78', .45) + '" stroke-width=".9"/>'; s += Fo(R(x0 + vel(i + m) * (x1 - x0)), R(y0 + vel(i * 5 + m) * (y1 - y0)), i * 20, .8 + vel(i) * .5, b + T(El(0, 0, 2, 2), '#f2c14e')); } return s; }
function lepke(x, y, c, k) { return '<g class="repul" style="animation-delay:-' + k + 's"><g transform="translate(' + x + ',' + y + ')"><g class="szarny">' + P('M0 0 C-4 -14 -18 -14 -16 -4 C-18 6 -6 8 0 0Z M0 0 C4 -14 18 -14 16 -4 C18 6 6 8 0 0Z', c, 1.3) + '</g>' + L('M0 -5 V6', '#4a2f5a', 2.2, 1) + '</g></g>'; }
function uni(x, y, s) { return '<use href="#kzUni" transform="translate(' + x + ',' + y + ') scale(' + s + ')"/>'; }
function felirat(x, y, t) { var w = t.length * 13 + 44; return '<rect x="' + (x - w / 2) + '" y="' + (y - 27) + '" width="' + w + '" height="42" rx="21" fill="#fffdf8" stroke="#8a6ab0" stroke-width="2.5"/><text x="' + x + '" y="' + (y + 2) + '" text-anchor="middle" font-size="23" font-weight="600" fill="#4a2f5a">' + t + '</text>'; }
var SZI = '#c6b9e2';
function volgy() {   /* 1600 × 900 */
  var s = '<rect width="1600" height="900" fill="url(#kzEg)"/><circle cx="1010" cy="150" r="230" fill="url(#kzFeny)"/>', i;
  s += T('M-10 470 C120 380 200 330 290 250 C350 300 400 330 470 380 C560 300 640 250 720 170 C800 250 880 310 960 372 C1060 300 1130 260 1200 210 C1300 300 1420 380 1610 430 V700 H-10Z', '#dcd8f2', 1) + T('M720 170 C748 198 774 222 800 246 C780 244 768 262 752 250 C740 268 728 252 712 262 C700 250 686 256 668 226 C688 204 704 188 720 170Z M1200 210 C1222 230 1244 250 1264 268 C1244 264 1230 280 1214 268 C1200 280 1186 268 1160 240 C1174 230 1188 220 1200 210Z M290 250 C312 268 330 282 346 292 C322 292 310 306 294 294 C280 304 268 296 250 290 C266 274 278 262 290 250Z', '#ffffff', .9);
  for (i = 0; i < 3; i++) s += '<g class="uszik" style="animation-delay:-' + i * 9 + 's"><path transform="translate(' + [380, 900, 1330][i] + ',' + [120, 96, 150][i] + ') scale(' + [1, .8, 1.1][i] + ')" d="M-70 14 C-92 12 -90 -12 -66 -12 C-62 -34 -30 -38 -18 -22 C-4 -44 34 -38 38 -14 C62 -22 82 -2 68 12 C50 20 -50 20 -70 14Z" fill="#ffffff" opacity=".88"/></g>';
  s += '<path d="M-10 560 C260 500 520 470 800 486 C1100 470 1360 510 1610 548 V910 H-10Z" fill="url(#kzRet1)"/>' + F('M60 548 C300 498 560 478 800 492 C1080 478 1330 510 1560 544', 3, .5);
  for (i = 0; i < 9; i++) s += fa([250, 318, 396, 1130, 1196, 1262, 1330, 560, 500][i], [536, 524, 520, 512, 520, 526, 536, 506, 512][i], [.8, .95, .75, .8, .95, .75, .9, .6, .7][i], i % 2 ? '#8cc6a0' : '#7fbf8a');
  s += '<path d="M470 700 C560 590 680 566 820 564 C970 566 1090 596 1170 706 C980 760 660 760 470 700Z" fill="url(#kzRet2)" stroke="' + K('#a4d491') + '" stroke-width="1.6" stroke-opacity=".35"/>' + F('M540 650 C610 600 700 580 800 576', 3, .6);
  s += '<g transform="translate(820,632) scale(.89)">' + kastely() + '</g>';
  s += '<path d="M-10 742 C200 690 420 700 640 722 C900 742 1260 690 1610 730 V910 H-10Z" fill="url(#kzRet3)"/>';
  var ut = [['M150 806 C300 800 470 806 600 790 C740 770 800 720 818 634', 52], ['M330 800 C366 786 388 766 396 738', 40]];
  ut.forEach(function (u) { s += L(u[0], '#b98a6a', u[1] + 5, 1); }); ut.forEach(function (u) { s += L(u[0], '#f3dfb8', u[1], 1) + L(u[0], '#fff6dc', u[1] * .35, .55); });
  s += '<g transform="translate(398,742) scale(.92)">' + bastya() + '</g>';
  /* jobb oldal: köd, számolható helyek nélkül */
  s += '<path d="M1610 120 C1540 150 1500 210 1512 280 C1470 330 1470 420 1440 480 C1400 560 1420 660 1370 740 C1440 790 1540 780 1610 800Z" fill="' + G(SZI) + '" stroke="' + K(SZI) + '" stroke-width="2.4" stroke-opacity=".6"/>' + F('M1586 148 C1536 180 1514 226 1524 284 C1486 340 1484 420 1456 484', 3.4);
  s += '<g filter="url(#kzLagy)"><path class="uszik" d="M1120 640 C1180 560 1300 590 1360 540 C1440 500 1530 520 1640 470 V760 C1480 800 1240 790 1160 750 C1100 730 1090 670 1120 640Z" fill="#ffffff" opacity=".93"/><path d="M1240 560 C1330 500 1400 520 1470 450 C1530 420 1580 430 1640 400 V640 H1260Z" fill="#ffffff" opacity=".8"/></g>';
  /* bal oldal: sziklafal, rajta a hasadék belülről */
  s += '<path d="M-10 60 C70 90 110 160 100 240 C150 300 170 380 168 460 C210 540 236 640 250 752 C256 800 220 826 150 834 H-10Z" fill="' + G(SZI) + '" stroke="' + K(SZI) + '" stroke-width="2.6"/>' + F('M10 84 C70 110 96 170 88 246 C134 308 154 384 152 466 C190 540 214 630 230 736', 4) + L('M30 200 C50 250 40 300 62 340 M120 470 C130 520 150 560 152 600 M22 420 C34 460 26 500 40 540', K(SZI), 2, .35);
  s += '<ellipse class="lukt" cx="112" cy="690" rx="100" ry="170" fill="url(#kzFeny)"/>' + L('M100 530 L92 500 L100 474 M72 640 L44 622 L34 590 M136 664 L160 648 L166 620 M148 742 L180 734 L194 748', K(SZI), 2.4, .5) + T('M58 828 L70 780 L54 740 L72 700 L60 660 L84 622 L80 584 L98 552 L100 528 L114 562 L124 590 L118 622 L140 664 L130 702 L154 742 L138 786 L158 828 C134 836 82 836 58 828Z', '#75649f') + '<path d="M76 826 L86 780 L70 740 L88 700 L76 662 L98 626 L94 590 L104 564 L112 592 L106 626 L126 666 L116 704 L138 744 L124 786 L142 826 C120 834 96 834 76 826Z" fill="url(#kzHasad)" stroke="#8a6a3a" stroke-width="2"/>';
  s += P('M4 846 C6 812 44 808 54 838 C50 850 10 852 4 846Z', SZI, 2) + P('M166 846 C172 820 204 822 208 844 C198 852 172 852 166 846Z', SZI, 2);
  s += viragok(26, 480, 1330, 780, 880, 5) + viragok(8, 190, 330, 850, 890, 40) + lepke(560, 690, '#f6a5c0', 0) + lepke(1010, 760, '#9fd4f5', 3) + lepke(700, 820, '#fce49a', 5);
  return s + uni(238, 832, 1.12);
}

/* ═════ átmenet: 3 kocka, 420 × 300 ═════ */
function atmenet(n) {
  var s = '', b = '<rect width="420" height="300" fill="';
  if (n === 1) {
    s = b + G('#b3a6d8') + '"/>' + T('M0 0 H150 L96 120 L128 200 L70 300 H0Z', '#ffffff', .16) + T('M330 0 H420 V300 H380 L330 190 L362 100Z', '#5a3a78', .14) + '<ellipse class="lukt" cx="250" cy="160" rx="130" ry="170" fill="url(#kzFeny)"/>' +
      L('M190 112 L160 96 L146 62 M300 108 L334 90 L344 54 M318 196 L354 188 L372 206 M182 190 L150 182 L136 196', '#4f3f78', 2.6, .6) + T('M180 300 L194 246 L176 196 L198 152 L184 112 L222 62 L218 24 L234 -20 H276 L268 34 L302 100 L290 150 L322 200 L302 250 L326 300Z', '#75649f') + '<path d="M204 300 L216 246 L198 198 L218 152 L206 114 L240 64 L236 24 L250 -20 H262 L254 36 L284 104 L272 152 L300 200 L282 250 L302 300Z" fill="url(#kzHasad)" stroke="#8a6a3a" stroke-width="2"/>' +
      '<path d="M0 262 C120 248 300 250 420 264 V300 H0Z" fill="' + G('#d8cbb8') + '"/><path d="M196 300 C210 268 296 268 316 300Z" fill="#fff0c4" opacity=".85"/>' + uni(112, 280, 1.15);
  } else if (n === 2) {
    s = b + 'url(#kzHasad)"/><circle class="lukt" cx="262" cy="130" r="160" fill="url(#kzFeny)"/>' + T('M236 190 V120 L246 104 L256 120 V140 H268 V96 L280 74 L292 96 V140 H302 V124 L311 110 L320 124 V190Z', '#e7a35e', .55) +
      P('M-6 -6 H196 C170 40 206 80 178 128 C206 170 172 220 190 306 H-6Z', '#a596cf', 2.8) + P('M426 -6 H334 C362 50 328 92 352 140 C326 190 360 240 346 306 H426Z', '#a596cf', 2.8) + P('M-6 -6 H104 C80 60 124 110 92 170 C112 220 84 260 96 306 H-6Z', '#8f7fbd', 2.6) + F('M186 4 C164 46 196 84 170 130 C196 172 166 222 182 296', 3, .7) + F('M98 6 C78 64 116 112 86 170', 2.6, .45) +
      '<path d="M96 306 C150 252 300 250 372 306Z" fill="' + G('#e3d2b4') + '"/>' + uni(246, 284, 1.02) + felirat(210, 44, 'Be a hegybe!');
  } else {
    s = '<svg x="0" y="0" width="420" height="300" viewBox="360 60 900 643" preserveAspectRatio="xMidYMid slice"><use href="#kzVolgy"/></svg>' + P('M-6 -6 H70 C50 60 88 120 60 180 C82 220 56 260 66 306 H-6Z', '#8f7fbd', 2.6) + P('M426 -6 H376 C392 60 360 120 384 190 C366 240 386 270 380 306 H426Z', '#8f7fbd', 2.6) + F('M62 6 C44 62 78 122 52 180', 3, .6) + uni(128, 290, .95);
  }
  return s;
}
