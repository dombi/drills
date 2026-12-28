/* ============ 6j4k) 💎 KÉTARCÚ TEREM — a Kétarcú kristály mini világa (Barlangvilág, Visszhang-barlang, 1. kód-kör, 2026-12-15) ============
   Rajzterv: terv/ketarcu-kristaly-rajzterv.html (✅ mind a 4 pont) — a rajz-függvények onnan jönnek, változatlan formákkal.
   A VÁZ a Lámpásházé (babhaz.js, BH_HAZ.ketarcu): teljes képernyős réteg, állomás végén „Tedd a helyére!” (egy koppintás), a pálya
   végén „Kész a …!”. A feladat nem ablakban van: a kristálylapok a teremben lebegnek, a csillár alatt (style.css .ta-ketarcu).
   MARADANDÓ: végigjátszásonként EGY tárgy (8), tárgyanként 5 darab (állomásonként egy):
     ① csillár ② forrás ③ kristályfa ④ kristályhíd ⑤ lámpássor ⑥ visszhang-orgona ⑦ tükörtó ⑧ kristálykapu
   A 2–8. tárgy a rajzterv 6. pontjának hely-vázlata 5 darabra bontva; a szebb rajzuk külön körben jöhet (csak kzDarabok változik).
   A 8. után: „Kinyílt a kristálykapu!” (a járat kivilágosodik). Kész tárgyra koppintva egy pillanatra felvillan egy megtalált szó (D2).
   Lakó nincs; mozog a terem (kristályfények, pihék, forgó kristályok). Azonosítók: ta-kz-… (a réteg bhv-ta-kz-…-re írja át). */

TA_HAZ.ketarcu = "ketarcu";
var KZ_OL = "#5a4a72";
var KZ_SZIN = { lila: ["#f3ecff", "#b79cf0", "#7a5fc0"], kek: ["#e8f5ff", "#8fc4f2", "#5687c2"], rozsa: ["#fff0f7", "#f2a7cf", "#c46b9b"], turkiz: ["#e6fcf8", "#8de0d6", "#4a9f96"], arany: ["#fffae6", "#f6d98a", "#c89c45"] };
var KZ_PAR = [["lila", "rozsa"], ["kek", "turkiz"], ["rozsa", "arany"], ["turkiz", "lila"], ["arany", "kek"]];
var KZ_NEV = ["a kristálycsillár", "a kristályforrás", "a kristályfa", "a kristályhíd", "a lámpássor", "a visszhang-orgona", "a tükörtó", "a kristálykapu"];

/* a terem két elrendezése: laptop (800 × 480) és 📱 telefon, álló (360 × 680). resz: a 8 tárgy helye [x, y, nagyság] az építés sorrendjében ·
   keret: ide kerül a feladat-kép (a csillár alatt) · lebeg: „Tedd a helyére!” [x, y, legnagyobb méret] */
var KZ_ELR = {
  teljes: { w: 800, h: 480, uni: [64, 462, .34], fekszik: [300, 466], keret: [121, 192, 557, 227],
            resz: [[400, 38, .81], [172, 446, 1], [600, 402, 1], [400, 352, 1], [584, 440, 1], [140, 330, .9], [400, 364, 1], [716, 354, 1]] },
  keskeny: { w: 360, h: 680, uni: [112, 666, .3], fekszik: [196, 668], keret: [16, 199, 328, 408],
             resz: [[180, 62, .72], [70, 610, .72], [280, 560, .8], [180, 500, .74], [250, 630, .62], [72, 470, .6], [180, 510, .74], [306, 470, .62]] } };
var KZ_LEBEG = { teljes: [214, 200, 130], keskeny: [84, 230, 110] };
var KZ_RAJZREND = [7, 5, 6, 3, 2, 1, 4, 0];   /* hátulról előre */
function kzElr(L) { return KZ_ELR[L && L.bhKesk ? "keskeny" : "teljes"]; }
function kzLakott() { return taLakas("ketarcu").lakott; }
var KZ_DEFS = (function () {
  var d = "", n;
  for (n in KZ_SZIN) {
    var v = KZ_SZIN[n][0], k = KZ_SZIN[n][1], s = KZ_SZIN[n][2];
    d += `<linearGradient id="ta-kz-k-${n}" x1="0" y1="0" x2=".45" y2="1"><stop offset="0" stop-color="${v}"/><stop offset=".5" stop-color="${k}"/><stop offset="1" stop-color="${s}"/></linearGradient>` +
      `<linearGradient id="ta-kz-l-${n}" x1="0" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="${v}"/><stop offset="1" stop-color="${k}"/></linearGradient>` +
      `<linearGradient id="ta-kz-m-${n}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${v}"/><stop offset=".4" stop-color="${k}"/><stop offset="1" stop-color="${k}"/></linearGradient>` +
      `<radialGradient id="ta-kz-g-${n}"><stop offset="0" stop-color="${k}" stop-opacity=".85"/><stop offset=".55" stop-color="${k}" stop-opacity=".3"/><stop offset="1" stop-color="${k}" stop-opacity="0"/></radialGradient>`;
  }
  return "<defs>" + d + `<linearGradient id="ta-kz-ko" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#f6f0fb"/><stop offset=".5" stop-color="#ddd0ea"/><stop offset="1" stop-color="#b6a3cc"/></linearGradient>
 <linearGradient id="ta-kz-ko2" x1="0" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="#e2d6ee"/><stop offset=".6" stop-color="#c8b7dc"/><stop offset="1" stop-color="#a58fbf"/></linearGradient>
 <linearGradient id="ta-kz-boltozat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9a5d0"/><stop offset="1" stop-color="#d9cbe8"/></linearGradient>
 <radialGradient id="ta-kz-fal" cx=".5" cy=".55" r=".75"><stop offset="0" stop-color="#fffaff"/><stop offset=".45" stop-color="#efe5f8"/><stop offset="1" stop-color="#cdbce0"/></radialGradient>
 <linearGradient id="ta-kz-padlo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe6f6"/><stop offset="1" stop-color="#d3c3e3"/></linearGradient>
 <radialGradient id="ta-kz-sotet" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#3d3258"/><stop offset=".65" stop-color="#5b4c7d"/><stop offset="1" stop-color="#7b6a9b"/></radialGradient>
 <radialGradient id="ta-kz-vilagos" cx=".5" cy=".72" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#f4eafc"/><stop offset="1" stop-color="#d6c3ec"/></radialGradient>
 <linearGradient id="ta-kz-fatyol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".42"/></linearGradient>
 <linearGradient id="ta-kz-tocsa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf6ff"/><stop offset="1" stop-color="#9ccbef"/></linearGradient>
 <linearGradient id="ta-kz-test" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f3eef9"/><stop offset="1" stop-color="#d6cbe6"/></linearGradient>
 <linearGradient id="ta-kz-arany" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6cf"/><stop offset=".5" stop-color="#f0cf7a"/><stop offset="1" stop-color="#c29640"/></linearGradient>
 <linearGradient id="ta-kz-gomb" x1="0" y1=".1" x2="1" y2=".3"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="${KZ_OL}" stop-opacity="0"/><stop offset="1" stop-color="${KZ_OL}" stop-opacity=".38"/></linearGradient>
 <radialGradient id="ta-kz-csfeny"><stop offset="0" stop-color="#fffbe9" stop-opacity=".95"/><stop offset=".4" stop-color="#f6eaff" stop-opacity=".6"/><stop offset="1" stop-color="#f6eaff" stop-opacity="0"/></radialGradient>
 <linearGradient id="ta-kz-bor" x1="0" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="#fff4ec"/><stop offset="1" stop-color="#f3cdb5"/></linearGradient>
 <linearGradient id="ta-kz-falbal" gradientUnits="userSpaceOnUse" x1="-260" y1="0" x2="40" y2="0"><stop offset="0" stop-color="#b39fcb"/><stop offset="1" stop-color="#ddd0ea"/></linearGradient>
 <linearGradient id="ta-kz-faljobb" x1="0" y1="0" x2=".25" y2="0"><stop offset="0" stop-color="#ddd0ea"/><stop offset="1" stop-color="#b39fcb"/></linearGradient>` + "</defs>";
})();

/* ═════════════════ RAJZ-KÉSZLET (a rajztervből) ═════════════════ */
function kzKristaly(x,y,h,w,sz,dol=0,cls=""){var t=-h,s=-h*.72,a=w/2,r=w*.1,sw=Math.min(2.4,Math.max(1.1,w*.07));
 return `<g transform="translate(${x} ${y}) rotate(${dol})" class="${cls}">
 <path d="M${-a} 0 L${-a} ${s} Q${-a*.4} ${t*.93} 0 ${t} Q${a*.4} ${t*.93} ${a} ${s} L${a} 0 Q0 ${w*.2} ${-a} 0Z" fill="url(#ta-kz-k-${sz})" stroke="${KZ_OL}" stroke-width="${sw}" stroke-linejoin="round"/>
 <path d="M${r} ${w*.1} L${r} ${s} L0 ${t} Q${a*.4} ${t*.93} ${a} ${s} L${a} 0 Q${a*.5} ${w*.14} ${r} ${w*.1}Z" fill="${KZ_SZIN[sz][2]}" opacity=".26"/>
 <path d="M${r} ${w*.1} L${r} ${s} L0 ${t}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="${Math.max(.8,w*.05)}" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M${-a+w*.13} ${-h*.12} L${-a+w*.13} ${s} Q${-a*.35} ${t*.9} ${-w*.05} ${t*.96}" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="${Math.max(1,w*.08)}" stroke-linecap="round"/></g>`;}
function kzFenyfolt(x,y,r,sz,cls="kz-lukt",kes=0){return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.8}" fill="url(#ta-kz-g-${sz})" class="${cls}" style="animation-delay:${kes}s"/>`;}
function kzCseppkoFent(x,y,h,W){var w=W*1.5;return `<path d="M${x-w} ${y} C${x-w} ${y+h*.22} ${x-w*.6} ${y+h*.26} ${x-w*.55} ${y+h*.46} C${x-w*.5} ${y+h*.66} ${x-w*.22} ${y+h*.74} ${x-w*.2} ${y+h*.9} C${x-w*.18} ${y+h*1.03} ${x+w*.18} ${y+h*1.03} ${x+w*.2} ${y+h*.9} C${x+w*.22} ${y+h*.72} ${x+w*.46} ${y+h*.64} ${x+w*.5} ${y+h*.44} C${x+w*.55} ${y+h*.24} ${x+w} ${y+h*.2} ${x+w} ${y}Z" fill="url(#ta-kz-ko)" stroke="${KZ_OL}" stroke-width="1.6" stroke-linejoin="round"/>
 <path d="M${x-w*.7} ${y+h*.08} C${x-w*.62} ${y+h*.3} ${x-w*.4} ${y+h*.4} ${x-w*.36} ${y+h*.56}" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="${Math.max(1,W*.2)}" stroke-linecap="round"/>`;}
function kzCseppkoLent(x,y,h,W){var w=W*1.4;return `<path d="M${x-w} ${y} C${x-w} ${y-h*.2} ${x-w*.6} ${y-h*.3} ${x-w*.52} ${y-h*.5} C${x-w*.46} ${y-h*.7} ${x-w*.3} ${y-h} ${x} ${y-h} C${x+w*.3} ${y-h} ${x+w*.44} ${y-h*.68} ${x+w*.5} ${y-h*.48} C${x+w*.58} ${y-h*.28} ${x+w} ${y-h*.2} ${x+w} ${y} Q${x} ${y+w*.25} ${x-w} ${y}Z" fill="url(#ta-kz-ko)" stroke="${KZ_OL}" stroke-width="1.6" stroke-linejoin="round"/>
 <path d="M${x-w*.72} ${y-h*.1} C${x-w*.6} ${y-h*.3} ${x-w*.38} ${y-h*.45} ${x-w*.32} ${y-h*.66} C${x-w*.26} ${y-h*.84} ${x-w*.14} ${y-h*.94} ${x} ${y-h*.95}" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="${Math.max(1,W*.2)}" stroke-linecap="round"/>`;}
function kzTocsa(x,y,w,kes=0,gy=true){return `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w*.3}" fill="url(#ta-kz-tocsa)" stroke="${KZ_OL}" stroke-width="1.4"/>
 <path d="M${x-w*.6} ${y-w*.1} Q${x-w*.2} ${y-w*.2} ${x+w*.2} ${y-w*.17}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>`;}
function kzCsillan(x,y,s,kes=0,szin="#fff"){return `<path d="M${x} ${y-s} Q${x+s*.18} ${y-s*.18} ${x+s} ${y} Q${x+s*.18} ${y+s*.18} ${x} ${y+s} Q${x-s*.18} ${y+s*.18} ${x-s} ${y} Q${x-s*.18} ${y-s*.18} ${x} ${y-s}Z" fill="${szin}" class="kz-csillan" style="animation-delay:${kes}s"/>`;}
function kzPihe(x,y,r=2.2,kes=0){return `<g class="kz-pihe" style="animation-delay:${kes}s"><circle cx="${x}" cy="${y}" r="${r*2.6}" fill="#fff" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fffef4"/></g>`;}
function kzKoGorgeteg(x,y,w){return `<path d="M${x-w} ${y} Q${x-w*.9} ${y-w*.75} ${x-w*.1} ${y-w*.8} Q${x+w*.8} ${y-w*.7} ${x+w} ${y} Q${x} ${y+w*.2} ${x-w} ${y}Z" fill="url(#ta-kz-ko2)" stroke="${KZ_OL}" stroke-width="1.4"/><path d="M${x-w*.6} ${y-w*.35} Q${x-w*.4} ${y-w*.68} ${x} ${y-w*.7}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.4" stroke-linecap="round"/>`;}
function kzJarat(x,y,w,h,allapot="sotet",sz="rozsa",kes=0){var a=w/2,R=1.2;
 var ivK=(s)=>`M${x-a*s} ${y} C${x-a*s} ${y-h*s*.78} ${x-a*s*.55} ${y-h*s} ${x} ${y-h*s} C${x+a*s*.55} ${y-h*s} ${x+a*s} ${y-h*s*.78} ${x+a*s} ${y}`;
 var o=`<path d="${ivK(R)} Q${x} ${y+h*.12} ${x-a*R} ${y}Z" fill="url(#ta-kz-ko2)" stroke="${KZ_OL}" stroke-width="1.8" stroke-linejoin="round"/>`;
 o+=`<path d="${ivK(1)} Q${x} ${y+h*.06} ${x-a} ${y}Z" fill="url(#ta-kz-${allapot})" stroke="${KZ_OL}" stroke-width="1.4"/>`;
 if(allapot==="sotet"){o+=`<path d="${ivK(1)} Z" fill="url(#ta-kz-fatyol)"/>`+kzCsillan(x-a*.3,y-h*.42,h*.06,kes);}
 if(allapot==="vilagos"){o+=kzFenyfolt(x,y-h*.4,a*1.05,sz,"kz-lukt",kes);}
 return o;}
function kzKetarcuTest(h,w,A,B){var t=-h,s=-h*.7,a=w/2,sw=Math.min(2.6,Math.max(1.2,w*.07));
 var kont=`M${-a} 0 L${-a} ${s} Q${-a*.4} ${t*.93} 0 ${t} Q${a*.4} ${t*.93} ${a} ${s} L${a} 0 Q0 ${w*.2} ${-a} 0Z`;
 return `<path d="${kont}" fill="url(#ta-kz-k-${A})" stroke="${KZ_OL}" stroke-width="${sw}" stroke-linejoin="round"/>
 <path d="M${a*.34} ${w*.12} L${a*.34} ${s} L0 ${t} Q${a*.4} ${t*.93} ${a} ${s} L${a} 0 Q${a*.6} ${w*.16} ${a*.34} ${w*.12}Z" fill="url(#ta-kz-k-${B})" stroke="${KZ_OL}" stroke-width="${sw*.6}" stroke-linejoin="round"/>
 <path d="M${-a} ${s} L${a*.34} ${s} L${a} ${s}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="${Math.max(.8,w*.04)}"/>
 <path d="M${-a+w*.14} ${-h*.1} L${-a+w*.14} ${s} Q${-a*.35} ${t*.9} ${-w*.05} ${t*.96}" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="${Math.max(1,w*.08)}" stroke-linecap="round"/>
 <path d="M${a*.5} ${-h*.15} L${a*.5} ${s*.95}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="${Math.max(.8,w*.05)}" stroke-linecap="round"/>`;}
function kzKetarcu(x,y,h,w,A,B,fordul=false){
 if(!fordul) return `<g transform="translate(${x} ${y})">${kzKetarcuTest(h,w,A,B)}</g>`;
 return `<g transform="translate(${x} ${y})"><g class="kz-fordit"><g class="kz-arcA">${kzKetarcuTest(h,w,A,B)}</g><g class="kz-arcB">${kzKetarcuTest(h,w,B,A)}</g></g></g>`;}
/* függő, csiszolt kristály valódi testtel (a producer, 12-28: „testetlen”; előtte lapos rajz volt, amely forgáskor papírként csíkká lapult).
   A körvonal áll, a LAPOK fordulnak körbe rajta: n lap (fele az A, fele a B arc), az élek hosszúsági körök (szög: 0 = szemben, ±90 = a széle),
   a derékvonal elöl lejjebb ível (d), alatta árnyék. forog: SMIL-mozgás (Safariban is megy; a CSS-ben nincs animálható `d`);
   csökkentett mozgásnál egy szép állásban áll. kes: hány mp-cel jár előrébb. */
var KZ_FORDUL = 14;   /* egy teljes fordulat, mp */
function kzFuggo(x, y, h, w, A, B, forog, kes, n) {
  n = n || 4;
  var m = h * .36, a = w / 2, d = h * .075, lep = 360 / n, sw = Math.min(2.2, Math.max(1, w * .08)), F = function (v) { return Math.round(v * 100) / 100; };
  var pt = function (al) { al = Math.max(-90, Math.min(90, al)) * Math.PI / 180; var s = Math.sin(al) * a; return { s: s, y: m + d * Math.cos(al) }; };
  var le = function (p) { return "Q" + F(p.s * .75) + " " + F(m * .45) + " " + F(p.s) + " " + F(p.y) + "Q" + F(p.s * .6) + " " + F(h * .72) + " 0 " + F(h); };
  var fel = function (p) { return "Q" + F(p.s * .6) + " " + F(h * .72) + " " + F(p.s) + " " + F(p.y) + "Q" + F(p.s * .75) + " " + F(m * .45) + " 0 0"; };
  var lap = function (k, t) { var e = (k * lep + t + 90) % 360 - 180; return "M0 0" + le(pt(e)) + fel(pt(e + lep)) + "Z"; };
  var elek = function (t) { for (var j = 0, E = []; j < n / 2; j++) E.push(pt(-90 + j * lep + t % lep)); return E; };
  var derek = function (t) { return "M" + F(-a) + " " + F(m) + elek(t).map(function (p) { return "L" + F(p.s) + " " + F(p.y); }).join("") + "L" + F(a) + " " + F(m); };
  var el = function (t) { return elek(t).map(function (p) { return "M0 0" + le(p); }).join("") + derek(t); };
  var also = function (t) { return derek(t) + "Q" + F(a * .6) + " " + F(h * .72) + " 0 " + F(h) + "Q" + F(-a * .6) + " " + F(h * .72) + " " + F(-a) + " " + F(m) + "Z"; };
  var mozog = forog && !lkCsokkent(), ut = function (f, attr, meddig) {   /* meddig: ennyi fok után ismétlődik */
    var V = []; if (mozog) for (var t = 0; t <= meddig; t += 30) V.push(f(t % 360));
    if (mozog && meddig < 360) V[V.length - 1] = f(meddig - .01);
    return '<path d="' + f(mozog ? 0 : 28) + '" ' + attr + (mozog ? '><animate attributeName="d" values="' + V.join(";") + '" dur="' + F(KZ_FORDUL * meddig / 360) + 's" begin="-' + F(kes || 0) + 's" repeatCount="indefinite"/></path>' : "/>");
  };
  var kont = "M0 0" + le({ s: a, y: m }) + fel({ s: -a, y: m }) + "Z", s = '<path d="' + kont + '" fill="url(#ta-kz-k-' + A + ')"/>';
  for (var k = 0; k < n; k++) s += ut(lap.bind(null, k), 'fill="url(#ta-kz-' + ((k % (n / 2)) % 2 ? "m" : "k") + "-" + (k < n / 2 ? A : B) + ')"', 360);
  s += ut(also, 'fill="' + KZ_OL + '" opacity=".2"', lep) + ut(el, 'fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="' + F(Math.max(.6, w * .035)) + '" stroke-linejoin="round"', lep);
  return '<g transform="translate(' + F(x) + " " + F(y) + ')">' + s +
    '<path d="' + kont + '" fill="url(#ta-kz-gomb)" stroke="' + KZ_OL + '" stroke-width="' + F(sw) + '" stroke-linejoin="round"/>' +
    '<path d="M' + F(-a * .66) + " " + F(m * .95) + "Q" + F(-a * .55) + " " + F(m * .5) + " " + F(-a * .12) + " " + F(h * .07) + '" fill="none" stroke="#fff" stroke-opacity=".95" stroke-width="' + F(Math.max(.9, w * .085)) + '" stroke-linecap="round"/>' +
    '<path d="M' + F(a * .62) + " " + F(m * 1.35) + "Q" + F(a * .42) + " " + F(h * .68) + " " + F(a * .1) + " " + F(h * .88) + '" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="' + F(Math.max(.6, w * .05)) + '" stroke-linecap="round"/>' +
    '<circle r="' + F(Math.max(1.5, w * .1)) + '" fill="url(#ta-kz-arany)" stroke="' + KZ_OL + '" stroke-width="' + F(sw * .7) + '"/></g>';
}
function kzLapAlak(w,h){var a=w/2,b=h/2,c=Math.min(h*.38,26);
 return `M${-a} 0 Q${-a+2} ${-b*.4} ${-a+c} ${-b} L${a-c} ${-b} Q${a-2} ${-b*.4} ${a} 0 Q${a-2} ${b*.4} ${a-c} ${b} L${-a+c} ${b} Q${-a+2} ${b*.4} ${-a} 0Z`;}
function kzLapTest(w,h,sz){var a=w/2,b=h/2,c=Math.min(h*.38,26);
 return `<path d="${kzLapAlak(w,h)}" fill="url(#ta-kz-l-${sz})" stroke="${KZ_OL}" stroke-width="2" stroke-linejoin="round"/>
 <path d="M${a-c} ${-b} Q${a-2} ${-b*.4} ${a} 0 Q${a-2} ${b*.4} ${a-c} ${b} L${a-c-6} ${b-5} Q${a-10} ${b*.35} ${a-8} 0 Q${a-10} ${-b*.35} ${a-c-6} ${-b+5}Z" fill="${KZ_SZIN[sz][1]}" opacity=".55"/>
 <path d="M${-a+c+4} ${-b+4} L${a-c-8} ${-b+4}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".95"/>
 <path d="M${-a+6} -2 Q${-a+8} ${-b*.35} ${-a+c} ${-b+5}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/>`;}
function kzLanc(){var o="";for(var i=0;i<5;i++){var y=4+i*8;o+=i%2?`<ellipse cx="0" cy="${y}" rx="1.6" ry="4.6" fill="url(#ta-kz-arany)" stroke="${KZ_OL}" stroke-width="1"/>`:`<ellipse cx="0" cy="${y}" rx="3.4" ry="4.6" fill="none" stroke="${KZ_OL}" stroke-width="3.2"/><ellipse cx="0" cy="${y}" rx="3.4" ry="4.6" fill="none" stroke="url(#ta-kz-arany)" stroke-width="1.8"/>`;}
 return o+`<path d="M0 40 L-60 58 M0 40 L60 58 M0 40 L0 72" stroke="${KZ_OL}" stroke-width="1.2" opacity=".7"/><circle cx="0" cy="40" r="3.2" fill="url(#ta-kz-arany)" stroke="${KZ_OL}" stroke-width="1"/>`;}
function kzGyuru(y,R,r=.24){return `<ellipse cx="0" cy="${y}" rx="${R}" ry="${R*r}" fill="none" stroke="${KZ_OL}" stroke-width="8"/><ellipse cx="0" cy="${y}" rx="${R}" ry="${R*r}" fill="none" stroke="url(#ta-kz-arany)" stroke-width="5"/>
 <path d="M${-R*.8} ${y+R*r*.62} Q0 ${y+R*r*1.12} ${R*.8} ${y+R*r*.62}" fill="none" stroke="#fffbe6" stroke-width="1.6" stroke-linecap="round"/>`;}
function kzKoszoru(y,R,n,h,w,r=.24,eltol=0){var hatul="",elol="";
 for(var i=0;i<n;i++){var t=(i/n)*Math.PI*2+eltol,x=R*Math.cos(t),yy=y+R*r*Math.sin(t),p=KZ_PAR[i%KZ_PAR.length];
  var k=kzFuggo(x,yy+2,h*(Math.sin(t)>0?1:.85),w*(Math.sin(t)>0?1:.85),p[0],p[1],Math.sin(t)>0,i*2.3);   /* a hátsók állnak: félig takarva vannak, és így tableten is könnyű */
  var fog=`<path d="M${x} ${yy-1} L${x} ${yy+3}" stroke="${KZ_OL}" stroke-width="1.2"/>`;
  if(Math.sin(t)>0) elol+=fog+k; else hatul+=`<g opacity=".78">${fog+k}</g>`;}
 return {hatul,elol};}
function kzCsElem(n){/* n = 1..5 egy elem rajza */
 if(n===1) return kzLanc()+kzGyuru(58,62);
 if(n===2){var k=kzKoszoru(58,62,8,30,13);return k.hatul+kzGyuru(58,62)+k.elol;}
 if(n===3){var k=kzKoszoru(122,100,10,36,15,.22,.3);
  return `<path d="M0 72 L0 112" stroke="${KZ_OL}" stroke-width="5"/><path d="M0 72 L0 112" stroke="url(#ta-kz-arany)" stroke-width="3"/>
  <path d="M0 92 C-30 88 -70 92 -96 118 M0 92 C30 88 70 92 96 118 M0 98 C-18 104 -36 118 -40 140 M0 98 C18 104 36 118 40 140" fill="none" stroke="${KZ_OL}" stroke-width="5" stroke-linecap="round"/>
  <path d="M0 92 C-30 88 -70 92 -96 118 M0 92 C30 88 70 92 96 118 M0 98 C-18 104 -36 118 -40 140 M0 98 C18 104 36 118 40 140" fill="none" stroke="url(#ta-kz-arany)" stroke-width="3" stroke-linecap="round"/>`+
  k.hatul+kzGyuru(122,100,.22)+k.elol;}
 if(n===4) return `<circle cx="0" cy="112" r="7" fill="url(#ta-kz-k-lila)" stroke="${KZ_OL}" stroke-width="1.4"/><circle cx="-2" cy="110" r="2" fill="#fff" opacity=".9"/>`+kzFuggo(0,116,70,34,"lila","rozsa",true,0,6);
 if(n===5) return "";}
function kzIK(n){var S=`stroke="${KZ_OL}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"`,F=`fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".85"`;
 var D={
 fulA:`<path d="M2 -24 C-14 -24 -20 -10 -18 2 C-16 12 -8 12 -6 20 C-4 27 8 27 10 18 C11 10 18 6 18 -6 C18 -18 12 -24 2 -24Z" fill="url(#ta-kz-bor)" ${S}/><path d="M6 -14 C-4 -16 -8 -6 -4 0 C0 4 4 0 2 -4" fill="none" ${S}/><path d="M-12 -8 C-12 -16 -6 -20 0 -20" ${F}/>`,
 fulB:`<path d="M-16 -16 H10 V14 C10 22 -16 22 -16 14Z" fill="url(#ta-kz-k-kek)" ${S}/><path d="M10 -8 C26 -10 26 12 10 10" fill="none" stroke="${KZ_OL}" stroke-width="8" stroke-linecap="round"/><path d="M10 -8 C26 -10 26 12 10 10" fill="none" stroke="${KZ_SZIN.rozsa[1]}" stroke-width="4.4" stroke-linecap="round"/><path d="M-11 -10 V10" ${F}/><ellipse cx="-3" cy="-16" rx="13" ry="3" fill="#fff" ${S}/>`,
 egerA:`<path d="M-22 12 C-24 -2 -10 -12 4 -10 C14 -9 20 -2 22 6 C23 12 18 14 12 14 H-18 C-21 14 -22 13 -22 12Z" fill="url(#ta-kz-ko2)" ${S}/><path d="M2 -10 C-2 -20 10 -24 12 -14" fill="url(#ta-kz-k-rozsa)" ${S}/><circle cx="14" cy="2" r="2" fill="${KZ_OL}"/><path d="M-22 10 C-30 8 -30 -4 -24 -6" fill="none" ${S}/><path d="M-12 -2 C-8 -6 -2 -8 4 -7" ${F}/>`,
 egerB:`<path d="M-12 -4 C-12 -18 12 -18 12 -4 V10 C12 24 -12 24 -12 10Z" fill="url(#ta-kz-k-kek)" ${S}/><path d="M-12 -2 H12 M0 -16 V-2" fill="none" ${S}/><path d="M0 -16 C0 -26 -10 -24 -14 -28" fill="none" ${S}/><path d="M-8 2 V12" ${F}/>`,
 nyelvA:`<circle r="22" fill="url(#ta-kz-bor)" ${S}/><circle cx="-8" cy="-6" r="2.4" fill="${KZ_OL}"/><circle cx="8" cy="-6" r="2.4" fill="${KZ_OL}"/><path d="M-10 4 Q0 12 10 4" fill="none" ${S}/><path d="M-5 7 C-5 18 5 18 5 7Z" fill="#f29bbd" ${S}/><path d="M-14 -14 Q-8 -20 0 -20" ${F}/>`,
 nyelvB:`<path d="M-24 14 C-24 4 -14 2 -6 0 L-2 -16 C2 -22 12 -20 12 -12 L14 0 C22 2 26 8 26 14Z" fill="url(#ta-kz-k-kek)" ${S}/><path d="M-2 -16 C0 -24 12 -24 12 -12 L10 -4 L0 -4Z" fill="url(#ta-kz-k-rozsa)" ${S}/><path d="M-24 14 H26" ${S}/><path d="M-18 8 Q-10 4 -4 4" ${F}/>`,
 tollA:`<path d="M-16 20 C-10 4 4 -16 18 -24 C16 -10 6 8 -8 16 Z" fill="url(#ta-kz-k-kek)" ${S}/><path d="M-20 24 C-6 4 6 -12 16 -22" fill="none" ${S}/><path d="M-4 6 L-10 2 M2 -2 L-2 -8 M8 -10 L6 -16" fill="none" stroke="${KZ_OL}" stroke-width="1.4" opacity=".6"/>`,
 tollB:`<path d="M-18 22 L-12 8 L12 -16 L18 -10 L-6 14Z" fill="url(#ta-kz-k-lila)" ${S}/><path d="M12 -16 L18 -22 C22 -20 24 -18 24 -16 L18 -10Z" fill="url(#ta-kz-arany)" ${S}/><path d="M-18 22 L-12 8 L-6 14Z" fill="url(#ta-kz-arany)" ${S}/><path d="M-6 6 L10 -10" ${F}/>`,
 levelA:`<path d="M-20 18 C-24 -6 -4 -22 20 -22 C22 0 6 20 -20 18Z" fill="url(#ta-kz-k-turkiz)" ${S}/><path d="M-20 18 C-6 4 6 -8 14 -16" fill="none" ${S}/><path d="M-12 4 C-12 -6 -4 -14 6 -16" ${F}/>`,
 levelB:`<rect x="-22" y="-14" width="44" height="30" rx="4" fill="#fff" ${S}/><path d="M-22 -12 L0 4 L22 -12" fill="none" ${S}/><path d="M-22 14 L-6 0 M22 14 L6 0" fill="none" stroke="${KZ_OL}" stroke-width="1.4" opacity=".5"/><circle cx="14" cy="8" r="4" fill="url(#ta-kz-k-rozsa)" stroke="${KZ_OL}" stroke-width="1.2"/>`,
 korteA:`<path d="M0 -14 C-8 -14 -8 -4 -10 2 C-18 6 -20 22 0 22 C20 22 18 6 10 2 C8 -4 8 -14 0 -14Z" fill="url(#ta-kz-k-arany)" ${S}/><path d="M0 -14 C0 -20 2 -22 4 -24" fill="none" ${S}/><path d="M3 -20 C10 -26 16 -22 16 -20 C10 -16 6 -18 3 -20Z" fill="url(#ta-kz-k-turkiz)" ${S}/><path d="M-12 10 C-12 4 -8 0 -5 -2" ${F}/>`,
 korteB:`<path d="M-7 8 C-7 2 -18 -2 -18 -12 C-18 -24 18 -24 18 -12 C18 -2 7 2 7 8Z" fill="#fffbe6" ${S}/><rect x="-8" y="8" width="16" height="12" rx="2" fill="url(#ta-kz-ko2)" ${S}/><path d="M-8 12 H8 M-8 16 H8" stroke="${KZ_OL}" stroke-width="1.3"/><path d="M-4 0 L-2 -8 L2 -4 L4 -10" fill="none" stroke="#e0a63a" stroke-width="2"/><path d="M-12 -14 Q-10 -20 -4 -20" ${F}/>`,
 koronaA:`<path d="M-20 14 L-22 -10 L-10 2 L0 -16 L10 2 L22 -10 L20 14Z" fill="url(#ta-kz-arany)" ${S}/><circle cx="0" cy="6" r="3.4" fill="url(#ta-kz-k-rozsa)" stroke="${KZ_OL}" stroke-width="1.2"/><circle cx="-12" cy="8" r="2.6" fill="url(#ta-kz-k-kek)" stroke="${KZ_OL}" stroke-width="1"/><circle cx="12" cy="8" r="2.6" fill="url(#ta-kz-k-kek)" stroke="${KZ_OL}" stroke-width="1"/><path d="M-16 10 H16" ${F}/>`,
 koronaB:`<path d="M-3 24 L-2 4 L2 4 L3 24Z" fill="#d9b89a" ${S}/><path d="M0 6 C-14 8 -24 0 -22 -10 C-20 -20 -10 -24 0 -24 C10 -24 20 -20 22 -10 C24 0 14 8 0 6Z" fill="url(#ta-kz-k-turkiz)" ${S}/><path d="M-14 -12 C-12 -18 -6 -20 0 -20" ${F}/>`,
 varA:`<path d="M-22 20 V-8 H-16 V-14 H-12 V-8 H-6 V-2 H6 V-8 H12 V-14 H16 V-8 H22 V20Z" fill="url(#ta-kz-ko)" ${S}/><path d="M-4 20 V10 C-4 4 4 4 4 10 V20" fill="url(#ta-kz-k-lila)" ${S}/><path d="M-14 -14 V-24 L-6 -21 L-14 -18" fill="url(#ta-kz-k-rozsa)" ${S}/>`,
 varB:`<path d="M-14 -22 H14 M-14 22 H14" ${S} fill="none" stroke-width="3"/><path d="M-11 -20 C-11 -6 -2 -4 -2 0 C-2 4 -11 6 -11 20 H11 C11 6 2 4 2 0 C2 -4 11 -6 11 -20Z" fill="#f7f3ff" ${S}/><path d="M-8 20 C-6 12 6 12 8 20Z M-6 -14 H6 C4 -8 -4 -8 -6 -14Z" fill="url(#ta-kz-arany)"/><path d="M0 0 V12" stroke="#e0b860" stroke-width="1.6"/>`,
 egA:`<circle r="22" fill="url(#ta-kz-tocsa)" ${S}/><circle cx="8" cy="-8" r="6" fill="url(#ta-kz-arany)" stroke="${KZ_OL}" stroke-width="1.2"/><path d="M-16 8 C-18 2 -10 -2 -6 2 C-4 -4 6 -4 6 2 C12 0 14 8 10 10 H-14 C-17 10 -17 9 -16 8Z" fill="#fff" ${S}/>`,
 egB:`<path d="M0 22 C-14 22 -18 10 -14 0 C-12 -6 -6 -8 -6 -16 C2 -12 4 -6 4 -2 C6 -6 8 -8 8 -12 C16 -4 18 6 14 14 C11 20 6 22 0 22Z" fill="url(#ta-kz-k-arany)" ${S}/><path d="M0 22 C-6 22 -8 16 -6 10 C-4 6 0 4 0 0 C6 6 8 12 6 16 C5 20 3 22 0 22Z" fill="url(#ta-kz-k-rozsa)" stroke="${KZ_OL}" stroke-width="1.2"/>`,
 szemA:`<path d="M-24 0 C-14 -14 14 -14 24 0 C14 14 -14 14 -24 0Z" fill="#fff" ${S}/><circle r="9" fill="url(#ta-kz-k-kek)" stroke="${KZ_OL}" stroke-width="1.6"/><circle r="4" fill="${KZ_OL}"/><circle cx="3" cy="-3" r="2" fill="#fff"/>`,
 szemB:`<path d="M0 -22 C2 -26 6 -26 8 -24" fill="none" ${S}/>`+[[-8,-12],[8,-12],[0,-12],[-4,-2],[4,-2],[-12,-2],[12,-2],[-6,8],[6,8],[0,17]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i===9?7:6}" fill="url(#ta-kz-k-${i===9?"rozsa":"turkiz"})" stroke="${KZ_OL}" stroke-width="${i===9?2:1.4}"/>`).join("")+`<circle cx="-2" cy="15" r="2" fill="#fff"/>`};
 return D[n];}

/* ═════════════════ A 8 TÁRGY: 5-5 darab, a tárgy saját koordinátáiban (z: a rajzolás sorrendje, ha nem az építésé) ═════════════════ */
function kzLampas(x, y, kes) {
  return kzFenyfolt(x, y - 46, 24, "arany", "kz-lukt", kes) + `<path d="M${x} ${y} V${y - 34}" stroke="${KZ_OL}" stroke-width="5.5" stroke-linecap="round"/><path d="M${x} ${y - 1} V${y - 34}" stroke="url(#ta-kz-arany)" stroke-width="3" stroke-linecap="round"/>` +
    kzKristaly(x, y - 32, 24, 13, "arany") + `<ellipse cx="${x}" cy="${y}" rx="8" ry="3" fill="url(#ta-kz-ko2)" stroke="${KZ_OL}" stroke-width="1.3"/>`;
}
function kzSip(dx, h) {
  return `<path d="M${dx - 8} -12 V${-h} Q${dx} ${-h - 10} ${dx + 8} ${-h} V-12Z" fill="url(#ta-kz-ko)" stroke="${KZ_OL}" stroke-width="1.6"/><ellipse cx="${dx}" cy="${-h + 16}" rx="5" ry="3" fill="${KZ_OL}" opacity=".5"/><path d="M${dx - 5} ${-h + 4} V-20" stroke="#fff" stroke-width="1.6" opacity=".8"/>`;
}
function kzDarabok(i, nyit) {
  var o, j;
  if (i === 0) {
    o = [1, 2, 3, 4].map(function (n) { return kzCsElem(n); });
    o.push(`<ellipse cx="0" cy="110" rx="150" ry="120" fill="url(#ta-kz-csfeny)" class="kz-lukt"/>` + kzCsillan(-70, 60, 8, 0, "#fff6cf") + kzCsillan(84, 110, 9, 1.1, "#fff6cf") + kzCsillan(-30, 160, 7, 2.2, "#fff6cf") + kzCsillan(40, 30, 7, .6, "#fff6cf") + kzCsillan(0, 200, 8, 1.6, "#fff6cf"));
    o.z = [4, 0, 2, 1, 3]; return o;
  }
  if (i === 1) return [   /* ② forrás: medence · cseppkő · víz · vízsugár · kristályok */
    `<path d="M-52 -20 Q-50 8 0 10 Q50 8 52 -20Z" fill="url(#ta-kz-ko)" stroke="${KZ_OL}" stroke-width="1.8"/><ellipse cy="-20" rx="52" ry="15" fill="url(#ta-kz-ko2)" stroke="${KZ_OL}" stroke-width="1.6"/>`,
    kzCseppkoLent(18, -26, 74, 14), kzTocsa(0, -20, 45),
    `<path d="M6 -84 C-8 -70 -14 -46 -12 -20" fill="none" stroke="#8fc4ee" stroke-width="9" stroke-linecap="round"/><path d="M6 -84 C-8 -70 -14 -46 -12 -20" fill="none" stroke="url(#ta-kz-tocsa)" stroke-width="6" stroke-linecap="round"/><path d="M5 -82 C-9 -68 -14 -46 -12 -24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" class="kz-lukt"/><ellipse cx="-12" cy="-19" rx="12" ry="4" fill="none" stroke="#fff" stroke-width="1.6" class="kz-lukt"/>`,
    kzKristaly(-46, -12, 30, 12, "turkiz", -16) + kzKristaly(46, -12, 26, 11, "kek", 16) + kzKristaly(-34, -6, 18, 8, "rozsa", -6) + kzKristaly(35, -5, 17, 8, "lila", 6)];
  if (i === 2) {   /* ③ kristályfa: törzs · ágak · bal lomb · jobb lomb · csúcskristály */
    var ag = "M0 -70 C-20 -80 -36 -96 -44 -118 M2 -90 C20 -100 34 -112 42 -132", lomb = function (L) { return L.map(function (p, n) { return `<g transform="translate(${p[0]} ${p[1]}) rotate(${p[2]})">${kzKetarcuTest(30, 13, KZ_PAR[(n + p[3]) % 5][0], KZ_PAR[(n + p[3]) % 5][1])}</g>`; }).join(""); };
    return [`<path d="M-12 0 C-8 -40 -6 -80 -2 -120 L4 -120 C6 -80 10 -40 14 0Z" fill="url(#ta-kz-ko2)" stroke="${KZ_OL}" stroke-width="1.8"/><path d="M-5 -8 C-2 -40 -1 -70 0 -100" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>`,
      `<path d="${ag}" fill="none" stroke="${KZ_OL}" stroke-width="8" stroke-linecap="round"/><path d="${ag}" fill="none" stroke="url(#ta-kz-ko)" stroke-width="4.6" stroke-linecap="round"/>`,
      lomb([[-44, -116, -30, 0], [-34, -98, -65, 0], [-22, -84, 25, 0], [-46, -112, 12, 0], [-14, -104, -40, 0]]),
      lomb([[42, -130, 30, 1], [32, -112, 62, 1], [18, -100, -20, 1], [44, -124, -10, 1], [14, -122, 22, 1]]),
      kzFenyfolt(1, -142, 34, "arany") + kzKetarcu(1, -118, 46, 20, "arany", "lila")];
  }
  if (i === 3) {   /* ④ híd: ív · oszlopok · korlát · lámpakristályok · kétarcú kristály a közepén */
    var osz = "", lam = "", p = [];
    for (j = 0; j <= 6; j++) { var t = j / 6, xx = -98 + 196 * t, yy = -4 - Math.sin(Math.PI * t) * 36; p.push([xx, yy]); osz += `<path d="M${xx} ${yy} V${yy - 15}" stroke="${KZ_OL}" stroke-width="4.6" stroke-linecap="round"/><path d="M${xx} ${yy} V${yy - 15}" stroke="url(#ta-kz-arany)" stroke-width="2.4"/>`; }
    [0, 1, 5, 6].forEach(function (n) { lam += kzFenyfolt(p[n][0], p[n][1] - 24, 14, "kek", "kz-lukt", n * .4) + kzKristaly(p[n][0], p[n][1] - 14, 18, 8, "kek"); });
    var kor = "M-98 -19 C-58 -59 58 -59 98 -19";
    return [`<path d="M-108 0 C-68 -46 68 -46 108 0 L94 0 C58 -30 -58 -30 -94 0Z" fill="url(#ta-kz-ko)" stroke="${KZ_OL}" stroke-width="1.8" stroke-linejoin="round"/><path d="M-92 -10 C-54 -38 20 -42 60 -28" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/>`,
      osz, `<path d="${kor}" fill="none" stroke="${KZ_OL}" stroke-width="5"/><path d="${kor}" fill="none" stroke="url(#ta-kz-arany)" stroke-width="2.8"/><path d="M-60 -41 C-30 -50 10 -51 40 -46" fill="none" stroke="#fffbe6" stroke-width="1.2"/>`,
      lam, kzFenyfolt(0, -66, 26, "rozsa") + kzKetarcu(0, -48, 34, 15, "lila", "rozsa")];
  }
  if (i === 4) return [[-124, 18], [-36, 0], [36, -20], [84, -42], [116, -64]].map(function (q, n) { return kzLampas(q[0], q[1], n * .4); });
  if (i === 5) return [   /* ⑥ visszhang-orgona: talp · magas sípok · bal sípok · jobb sípok · hang + kristályok */
    `<path d="M-60 0 Q0 12 60 0 L54 -16 Q0 -6 -54 -16Z" fill="url(#ta-kz-ko2)" stroke="${KZ_OL}" stroke-width="1.6"/>`,
    kzSip(-4, 124) + kzSip(14, 104), kzSip(-40, 70) + kzSip(-22, 100), kzSip(32, 84) + kzSip(50, 60),
    kzKristaly(-52, 4, 26, 11, "lila", -14) + kzKristaly(56, 4, 24, 10, "rozsa", 14) + `<path d="M66 -62 q8 -10 0 -20 M76 -58 q13 -14 0 -28" fill="none" stroke="${KZ_SZIN.lila[1]}" stroke-width="3" stroke-linecap="round" class="kz-lukt"/>`];
  if (i === 6) return [   /* ⑦ tükörtó: meder és víz · tükörkép · bal part · jobb part · kristályrózsa */
    `<ellipse rx="190" ry="34" fill="url(#ta-kz-tocsa)" stroke="${KZ_OL}" stroke-width="1.6"/><path d="M-140 -8 Q-60 -18 20 -14" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/>`,
    `<g opacity=".5" class="kz-lukt"><g transform="translate(0 -14) scale(1 -1)">${[-40, -20, 0, 20, 40].map(function (x, n) { return kzFuggo(x, -(34 - Math.abs(x) * .3), 26, 11, KZ_PAR[n][0], KZ_PAR[n][1]); }).join("")}</g><ellipse cy="4" rx="70" ry="14" fill="url(#ta-kz-csfeny)"/></g>`,
    [[-180, 10], [-150, 22], [-112, 30], [-166, -8]].map(function (q, n) { return kzKristaly(q[0], q[1], 26 - n * 2, 11, KZ_PAR[n][0], (n - 2) * 8); }).join(""),
    [[180, 10], [150, 22], [112, 30], [166, -8]].map(function (q, n) { return kzKristaly(q[0], q[1], 26 - n * 2, 11, KZ_PAR[4 - n][0], (2 - n) * 8); }).join(""),
    kzFenyfolt(62, 8, 26, "rozsa") + [[-34, 12], [34, 12], [-18, 18], [18, 18], [0, 22]].map(function (q) { return kzKristaly(62, 16, q[1], 9, "rozsa", q[0] * 1.8); }).join("")];
  return [   /* ⑧ kristálykapu: kőív · fény (8 után nyitva) · bal · jobb kétarcú kristály · korona */
    kzJarat(0, -2, 80, 104, nyit ? "vilagos" : "sotet", "lila"),
    nyit ? kzFenyfolt(0, -44, 46, "arany") + kzCsillan(-12, -56, 9, 0) + kzCsillan(14, -34, 7, 1) : `<path d="M0 -92 C-20 -88 -30 -66 -30 -2 H30 C30 -66 20 -88 0 -92Z" fill="url(#ta-kz-l-lila)" stroke="${KZ_OL}" stroke-width="1.4" opacity=".8"/><path d="M0 -92 V-2" stroke="${KZ_OL}" stroke-width="1.3" opacity=".6"/><circle cx="-6" cy="-40" r="3" fill="url(#ta-kz-arany)" stroke="${KZ_OL}"/><circle cx="6" cy="-40" r="3" fill="url(#ta-kz-arany)" stroke="${KZ_OL}"/>`,
    kzKetarcu(-54, 2, 46, 18, "lila", "rozsa"), kzKetarcu(54, 2, 42, 17, "kek", "turkiz"),
    kzKristaly(-26, -114, 22, 10, "rozsa", -30) + kzKristaly(26, -114, 22, 10, "kek", 30) + kzKristaly(0, -122, 30, 13, "arany")];
}

/* ═════════════════ A TEREM (a képen túl is: a réteg kitölti a képernyőt) ═════════════════ */
function kzHatter(E, to) {
  var W = E.w, H = E.h, fy = H * .72, X = 1400;
  var o = `<rect x="${-X}" y="${-X}" width="${W + 2 * X}" height="${H + 2 * X}" fill="#d9cbe8"/><rect x="-40" width="${W + 80}" height="${H}" fill="url(#ta-kz-fal)"/>
 <path d="M${-X} ${fy} H0 C${W * .2} ${fy - H * .03} ${W * .4} ${fy + H * .01} ${W * .6} ${fy - H * .01} C${W * .8} ${fy - H * .03} ${W * .9} ${fy} ${W} ${fy - H * .02} H${W + X} V${H} H${-X}Z" fill="url(#ta-kz-padlo)"/><rect x="${-X}" y="${H - 1}" width="${W + 2 * X}" height="${X}" fill="#d3c3e3"/>
 <path d="M${-X} ${H * .12} H0 C${W * .05} ${H * .3} ${W * .04} ${H * .55} ${W * .05} ${H * .7} C${W * .05} ${H * .82} ${W * .03} ${H * .9} 0 ${H} V${H + X} H${-X}Z" fill="url(#ta-kz-falbal)" stroke="${KZ_OL}" stroke-width="1.8"/>
 <path d="M${W + X} ${H * .12} H${W} C${W * .95} ${H * .3} ${W * .96} ${H * .55} ${W * .95} ${H * .7} C${W * .95} ${H * .82} ${W * .97} ${H * .9} ${W} ${H} V${H + X} H${W + X}Z" fill="url(#ta-kz-faljobb)" stroke="${KZ_OL}" stroke-width="1.8"/>`;
  o += kzFenyfolt(W * .2, H * .45, W * .16, "rozsa") + kzFenyfolt(W * .8, H * .42, W * .16, "kek", "kz-lukt", 1.6);
  if (to) o += `<ellipse cx="${W / 2}" cy="${fy + H * .035}" rx="${W * .24}" ry="${H * .04}" fill="url(#ta-kz-tocsa)" stroke="${KZ_OL}" stroke-width="1.4"/><path d="M${W * .32} ${fy + H * .025} Q${W * .4} ${fy + H * .012} ${W * .48} ${fy + H * .016}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/>`;
  o += `<path d="M${-X} ${-X} H${W + X} V${H * .13} H${W} C${W * .9} ${H * .13} ${W * .82} ${H * .09} ${W * .7} ${H * .12} C${W * .6} ${H * .15} ${W * .55} ${H * .1} ${W * .45} ${H * .12} C${W * .35} ${H * .14} ${W * .25} ${H * .09} ${W * .15} ${H * .12} C${W * .08} ${H * .14} ${W * .04} ${H * .1} 0 ${H * .13} H${-X}Z" fill="#c3b1d8" stroke="${KZ_OL}" stroke-width="2"/>`;
  [[.12, .07, 8], [.27, .05, 6], [.73, .06, 7], [.88, .08, 8]].forEach(function (c) { o += kzCseppkoFent(W * c[0], H * .1, H * c[1], c[2]); });
  [-60, -130, -230].forEach(function (x, i) { o += kzCseppkoFent(x, H * .125, 40 + i * 9, 8) + kzCseppkoFent(W - x, H * .125, 46 - i * 6, 8) + kzCseppkoLent(x - 14, H + 6, 46 + i * 10, 11) + kzCseppkoLent(W - x + 14, H + 8, 60 - i * 8, 11) + kzKristaly(x + 12, H * .62 + i * 22, 26, 11, KZ_PAR[i][0], -12) + kzKristaly(W - x - 12, H * .6 + i * 24, 26, 11, KZ_PAR[i + 1][0], 12); });
  return o + kzCseppkoLent(W * .08, fy + H * .08, H * .08, 10) + kzCseppkoLent(W * .93, fy + H * .1, H * .07, 9) + kzKristaly(W * .12, fy + H * .08, H * .06, 9, "lila", -12) + kzKristaly(W * .89, fy + H * .1, H * .05, 8, "kek", 14) + kzKoGorgeteg(W * .2, H * .97, 14) + kzKoGorgeteg(W * .8, H * .98, 12);
}
function kzDarabSzam(L) { return Math.min(5, Math.max(0, J.allomasIdx - 1) + (L.ckAll && L.bhUj ? 1 : 0)); }   /* az új darab csak az állomás végén jelenik meg */
function kzSzoba(L) {
  var E = kzElr(L), lak = kzLakott(), tele = lak >= 8, s = TA_DEFS + TA_CSS + BH_CSS + KZ_DEFS;
  var d = tele ? 0 : (L.bhVege ? 5 : kzDarabSzam(L)), hely = !!L.bhHelyre && !tele && d > 0, uj = !!L.bhUj && !tele, nyit = tele || !!L.bhNyit;
  s += kzHatter(E, lak < 6 || (lak === 6 && !d));
  KZ_RAJZREND.forEach(function (ri) {
    var db = ri < lak ? 5 : (ri === lak ? d : 0); if (!db) return;
    var D = kzDarabok(ri, nyit), R = E.resz[ri], b = "";
    (D.z || [0, 1, 2, 3, 4]).forEach(function (j) {
      if (j >= db) return;
      var friss = ri === lak && j === db - 1;
      b += friss && hely ? `<g class="bh-hely" opacity=".25">${D[j]}</g>` : friss && uj ? `<g class="bh-uj">${D[j]}</g>` : D[j];
    });
    if (ri === 0) b = `<g class="kz-leng">${b}</g>`;
    s += `<g class="kz-targy" transform="translate(${R[0]} ${R[1]}) scale(${R[2]})"${db === 5 && !hely ? ' data-kesz="1"' : ""}>${b}</g>`;
  });
  [[.29, .4, 0], [.75, .33, 1.6], [.85, .55, 3], [.16, .55, 4.4], [.5, .62, 5.2]].forEach(function (q) { s += kzPihe(E.w * q[0], E.h * q[1], 2.2, q[2]); });
  if (hely) s += `<g class="bh-lebego"><circle r="70" fill="url(#bh-feny)" class="ta-ragyog"/><g class="bh-lebeg"><g class="bh-lebego-in">${kzDarabok(lak, nyit)[d - 1]}</g></g></g>`;
  s += `<g class="bh-uni" transform="translate(${E.uni[0]} ${E.uni[1]})" pointer-events="none"><g class="bh-uni-irany">${unikornisSVG("bh-uni", LENYEK[mentes.leny], E.uni[2], P().oltozet)}</g></g>`;
  return s;
}
BH_HAZ.ketarcu = {
  lakott: kzLakott, elr: kzElr, szoba: kzSzoba, keret: function (L) { return kzElr(L).keret; },
  hova: function (L) { return kzElr(L).resz[Math.min(7, kzLakott())]; },
  lebeg: KZ_LEBEG, lebegX: 1.6, nev: KZ_NEV, nyit: "Kinyílt a kristálykapu!", kulcs: function (L) { return !!L.ckAll; }, fejFlip: false };

/* 💎 D2: a kész tárgyon nincs felirat; koppintásra egy pillanatra felvillan egy szó, amelyet a gyerek már megtalált */
function kzVillan(ev) {
  if (!JL || JL.bhHaz !== "ketarcu" || JL.bhHelyre || JL.bhVege || !ev.target.closest || !ev.target.closest(".kz-targy[data-kesz]")) return;
  var T = Object.keys((P().ketarcu || {}).lat || {}); if (!T.length) return;
  var sz = T[veletlen(0, T.length - 1)], L = JL;
  bhFelirat(sz); hangCsilla();
  clearTimeout(kzVillan.t); kzVillan.t = setTimeout(function () { var f = $("bh-felirat"); if (JL === L && f && f.textContent === sz) bhFelirat(""); }, 1400);
}
document.addEventListener("click", kzVillan);
