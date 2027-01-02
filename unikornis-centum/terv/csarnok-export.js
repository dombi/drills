/* a csarnok-export.py futtatja a kastely-export.js után: az ELŐCSARNOK rétegei és ajtói (kepek/csarnok/). A jóváhagyott csarnok() rajzból:
   a mozgó elemek külön réteg (elo), az emeleti padló és a korlát az unikornis ELŐTT van (elol), az ajtók külön fájlok, jelvény szerint. */
KI.length = 0;
DEF.kzNap2 = '<linearGradient id="kzNap2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c8" stop-opacity=".6"/><stop offset=".6" stop-color="#fff3c8" stop-opacity="0"/></linearGradient>';
var CVB = [-40, -20, 1680, 920], ELO = [], KORLAT = [], CS = {};
['csCsillar', 'csLobogo', 'csFacska', 'csCsobogo', 'lampas'].forEach(function (n) { CS[n] = eval(n); });
csCsillar = function () { ELO.push(CS.csCsillar.apply(null, arguments)); return ''; };
csLobogo = function (x) { if (x !== 1170) ELO.push(CS.csLobogo.apply(null, arguments)); return ''; };
csFacska = function () { ELO.push(CS.csFacska.apply(null, arguments)); return ''; };
csCsobogo = function () { ELO.push(CS.csCsobogo.apply(null, arguments)); return ''; };
lampas = function () { ELO.push(CS.lampas.apply(null, arguments)); return ''; };
var regiKorlat = csKorlat, regiAblak = csAblak, regiPad = csPad;
csPad = function (x) { return x === 1170 ? '' : regiPad.apply(null, arguments); };   /* itt a Kincstár ajtaja áll; amíg zárva van, a lobogó és a pad a kincs-pad.svg-ből jön */
csKorlat = function () { KORLAT.push(regiKorlat.apply(null, arguments)); return ''; };
csAblak = function (x, y, m) { return x === 1270 || x === 330 ? '' : regiAblak(x, y, m); };   /* itt a Bálterem és a Képcsarnok ajtaja áll */
/* a boltívek ismétlődő rajza után: a lassú elemek (osztály) a kész háttérben állnak, így a nagy kép egyszer rajzolódik ki */
kivitel('csarnok/hatter.svg', CVB, function () { ELO = []; KORLAT = []; var s = csarnok({}); return s.replace(/<circle class="pihe"[^>]*>/g, function (p) { ELO.push(p); return ''; }).replace(/ class="(lukt|uszik|leng|csillan|lang)"( style="[^"]*")?/g, ''); });
kivitel('csarnok/elo.svg', CVB, function () { ELO = []; csarnok({}).replace(/<circle class="pihe"[^>]*>/g, function (p) { ELO.push(p); return ''; }); return ELO.join(''); });
kivitel('csarnok/elol.svg', CVB, function () {
  KORLAT = []; csarnok({});   /* a színátmenetek fájlonként gyűlnek, ezért minden fájl maga rajzoltatja ki a darabjait */
  var padlo = '<rect x="-40" y="418" width="1700" height="34" fill="#5a3a58" opacity=".13"/>' + P('M-40 396 H1660 V420 H-40Z', '#e8d8d2', 2.4) + F('M-30 401 H1640', 2.4) + P('M-40 420 H1660 V428 H-40Z', ARANY, 1.8);
  return '<clipPath id="kzKorlat"><path d="M-60 300 H692 V470 H-60Z M908 300 H1680 V470 H908Z' + [430, 1170]/* a földszinti ajtók jele fölé ér */.map(function (x) { return ' M' + (x - 52) + ' 404 V476 H' + (x + 52) + ' V404Z'; }).join('') + '" clip-rule="evenodd"/></clipPath><g clip-path="url(#kzKorlat)">' + padlo + '</g>' + KORLAT.join('');
});
/* ajtók: egy fájl = egy állapot (nyitva, vagy a legjobb jelvény mérete); a földszinten fény ömlik a padlóra */
kivitel('csarnok/kepek-ablak.svg', [TEREM.kepek.x - 130, TEREM.kepek.y - 300, 260, 400], function () { return regiAblak(330, 356, .84); });   /* amíg a Képcsarnok zárva van, a helyén a régi ablak látszik */
kivitel('csarnok/kincs-pad.svg', [TEREM.kincs.x - 130, TEREM.kincs.y - 300, 260, 400], function () { return CS.csLobogo(1170, 452, .82, '#b79ae0') + regiPad(1170, 712, .98); });
['zaszlo', 'bal', 'kepek', 'kincs'].forEach(function (k) {
  var t = TEREM[k];
  ['nyitva', 'kicsi', 'kozepes', 'nagy'].forEach(function (a) {
    kivitel('csarnok/' + k + '-' + a + '.svg', [t.x - 130, t.y - 300, 260, 400], function () {
      return '<g transform="translate(' + t.x + ',' + t.y + ') scale(' + t.s + ')">' + csAjto(t.c, t.b, JEL[t.j](), a === 'nyitva' ? {} : { jv: a }) + '</g>' +
        (t.y > 500 ? '<path class="lukt" d="M' + (t.x - 60) + ' 708 H' + (t.x + 60) + ' L' + (t.x + 104) + ' 780 H' + (t.x - 104) + 'Z" fill="#fff3c8" opacity=".5"/>' : '');
    });
  });
});
