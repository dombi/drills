/* ============ 6k2d) 🌿 BOKROS KERT (Kanyargó utca, szazas-bujocska) — a kapun belül alkonyi, sövénnyel zárt varázskert ============
   Rajzterv: Matekos\allomasok-kanyargo-utca-bokros-kert-rajzterv-2.html (mind A, producer 12-11). Szabályok: kulso-marad-belso-fantasy,
   nyolc-utan-uj-ajto-variacio. A kertben NINCS cica (Bogyó és Cici a rétjükön élnek); a főszereplő Cincin, FANTASY rajzzal (az utcán a régi marad).
   • Cincin bújik, a gyerek a hunyó (1A): a feladatok ugrásai a „százig számolás”. 1–2 kész darab: kilóg a farka · 3–4: a fülei ·
     Odú-küszöb után: kukucskál → „Megvan! Koppints rá!” → „Megvagy, Cincin!” → a bokorhoz szalad → „Cincin bogyót lakmároz.”
     Rossz válasznál nem mozdul, csak a fülhegye rezzen. Rejtekhely (2A): az első játékban a varázsbokor alja, utána a legutóbb épült holmi.
   • A varázsbokor a cél: éretlen zöld → a letett darabokkal érik az aznapi fajta színére → a végén világít („…száz!”).
     Bogyófajta belépésenként (5A): holdbogyó · csillagribizli · mézmálna · ködszeder, körbe (lakas.bokroskert.faj); kis tábla a bokor mellett.
   • Darabos mód: játékonként 1 kert-holmi 5 darabból, örökre marad (Lámpás-gomba · Rózsaív · Kút · Csillagitató · Pad · Tündérház ·
     Virágszekér · Hinta). A 8. után kinyílik a holdkapu (3A) → Holdkert: ugyanaz a 8 holmi más színben, méretben, tükörben, helyen.
   • A közös motorhoz (belso.js) itt kellett: H.vegeVar (a lefekvés után vár a ház saját jelenetére), a 2. szobába átbújás után is
     jön a ház bevezetője, az ajto2 felirata, és a teli előző szobában nem marad ki holmi.
   A rajzok a rajztervről, átnevezve (bk-/BK_ előtag, ütközés ellen). A játék game.js-ébe injektálva fut (belso.js után). */
function bkForg(a,b,x,y,dur,kezd){if(nyugiMod())return "";return '<animateTransform attributeName="transform" type="rotate" values="'+a+' '+x+' '+y+';'+b+' '+x+' '+y+';'+a+' '+x+' '+y+'" dur="'+dur+'s" begin="'+(kezd||0)+'s" repeatCount="indefinite"/>';}
function bkOssze(c,reszek){
  var o='',f='',v='';
  reszek.forEach(function(r){
    var a=r.anim||'';
    o+='<g>'+a+'<path d="'+r.d+'" fill="'+c.kont+'" stroke="'+c.kont+'" stroke-width="6" stroke-linejoin="round"/></g>';
    f+='<g>'+a+'<path d="'+r.d+'" fill="'+(r.fill||c.test)+'"/>'+(r.nofeny?'':'<path d="'+r.d+'" fill="url(#bk-feny)"/>')+'</g>';
    if(r.vonal) v+='<g>'+a+'<path d="'+r.vonal+'" fill="none" stroke="'+c.belso+'" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>';
  });
  return o+f+v;
}
/* fej: középpont (50,55); fülek + fej egy körvonal; mandulaszem fénypöttyel, rózsaszín orr, száj, bajusz */
function bkOko(cx,cy,w,h,c){
  return '<path d="M'+(cx-w)+','+cy+' C'+(cx-w*.6)+','+(cy-h)+' '+(cx+w*.6)+','+(cy-h)+' '+(cx+w)+','+cy+' C'+(cx+w*.6)+','+(cy+h*.85)+' '+(cx-w*.6)+','+(cy+h*.85)+' '+(cx-w)+','+cy+' Z" fill="'+c.szem+'" stroke="'+c.kont+'" stroke-width="1.6"/>'+
    '<ellipse cx="'+cx+'" cy="'+(cy+.3)+'" rx="'+(w*.3)+'" ry="'+(h*.78)+'" fill="#1f1a26"/>'+
    '<circle cx="'+(cx+w*.32)+'" cy="'+(cy-h*.32)+'" r="'+(w*.24)+'" fill="#fff"/><circle cx="'+(cx-w*.35)+'" cy="'+(cy+h*.3)+'" r="'+(w*.1)+'" fill="#fff" opacity=".8"/>'+
    '<path d="M'+(cx-w-1)+','+(cy+.5)+' C'+(cx-w*.6)+','+(cy-h-.6)+' '+(cx+w*.6)+','+(cy-h-.6)+' '+(cx+w+1)+','+(cy+.5)+'" fill="none" stroke="'+c.kont+'" stroke-width="2.6" stroke-linecap="round"/>';
}
/* ══ Cincin, FANTASY (rajzolt varázsalak-stílus, Bogyó+Cici rajzolójával: összenőtt vastag körvonal, fény-átmenet, mandulaszem) ══
   Varázs-jegyek: holdsarló a homlokán, levélköpeny harmatcsepp-csattal, szivárványos fül-belső csillagpöttyökkel, világító farokvég. */
var BK_CIN={test:"#cbc1da",kont:"#5a4e72",has:"#f4eefa",tav:"#b2a6c8",szem:"#9ec9ff",ful:"#f4bfd2",csuk:"#5a4e72",belso:"#8d80a8",bajusz:"#8d80a8",perem:"#fff",orr:"#f2a0b8"};
function bkTukor(d){return d.replace(/(-?\d+\.?\d*),(-?\d+\.?\d*)/g,function(m,x,y){return (200-parseFloat(x))+','+y;});}
var BK_CIN_FULB="M58,42 C50,28 60,14 76,16 C90,18 94,32 88,44 C82,54 64,54 58,42 Z", BK_CIN_FULBB="M64,40 C59,30 66,22 76,23 C85,25 87,33 83,41 C79,47 68,47 64,40 Z";
var BK_CIN_FEJ="M72,70 C70,52 84,42 100,42 C116,42 130,52 128,70 C128,80 118,88 100,88 C82,88 72,80 72,70 Z";
var BK_CIN_FAROK="M116,144 C138,152 160,144 166,126 C170,112 166,102 174,94 C178,98 175,106 173,114 C170,134 158,152 116,150 Z";
function bkCinFulek(anim){
  var a=anim?bkForg(-7,7,74,44,1.1,0):'', b=anim?bkForg(7,-7,126,44,1.1,.25):'';
  var csill=function(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="1.3" fill="#fff"/>';};
  return bkOssze(BK_CIN,[{d:BK_CIN_FULB,anim:a},{d:bkTukor(BK_CIN_FULB),anim:b}])+
    '<g>'+a+'<path d="'+BK_CIN_FULBB+'" fill="url(#bk-cinful)"/>'+csill(72,30)+csill(78,36)+'</g>'+
    '<g>'+b+'<path d="'+bkTukor(BK_CIN_FULBB)+'" fill="url(#bk-cinful)"/>'+csill(128,30)+csill(122,36)+'</g>';
}
function bkCinArc(nyitva){
  var s=bkOssze(BK_CIN,[{d:BK_CIN_FEJ}])+'<ellipse cx="100" cy="72" rx="20" ry="13" fill="url(#bk-pofa)"/>';
  s+='<path d="M96,50 a5.5,5.5 0 1 0 8,6 a4.2,4.2 0 1 1 -8,-6 z" fill="#fff3b8" stroke="#e6c96a" stroke-width=".8"/>';  /* holdsarló */
  if(nyitva) s+=bkOko(89,66,6.6,7,BK_CIN)+bkOko(111,66,6.6,7,BK_CIN);
  else s+='<path d="M83,67 C86,71 92,71 95,67 M105,67 C108,71 114,71 117,67" fill="none" stroke="'+BK_CIN.csuk+'" stroke-width="2.4" stroke-linecap="round"/>';
  s+='<ellipse cx="100" cy="77" rx="3.6" ry="2.8" fill="'+BK_CIN.orr+'" stroke="'+BK_CIN.kont+'" stroke-width="1"/>'+
    '<path d="M100,79.5 C100,82 98,83 96,82.4 M100,79.5 C100,82 102,83 104,82.4" fill="none" stroke="'+BK_CIN.kont+'" stroke-width="1.3" stroke-linecap="round"/>'+
    '<path d="M93,77 L74,73 M93,79 L75,81 M107,77 L126,73 M107,79 L125,81" stroke="'+BK_CIN.bajusz+'" stroke-width="1" stroke-linecap="round" opacity=".85"/>'+
    '<circle cx="82" cy="75" r="3.4" fill="#f6b4c8" opacity=".45"/><circle cx="118" cy="75" r="3.4" fill="#f6b4c8" opacity=".45"/>';
  return s;
}
function bkCinFarokvege(x,y){return '<circle class="bk-ragyog" cx="'+x+'" cy="'+y+'" r="9" fill="url(#bk-cinfeny)"/><path d="M'+x+','+(y-4)+' l1.2,2.8 l2.8,1.2 l-2.8,1.2 l-1.2,2.8 l-1.2,-2.8 l-2.8,-1.2 l2.8,-1.2 z" fill="#fffbe0"/>';}
/* teljes alak; poz: "all" | "integet" | "bogyo" */
function bkCincin(x,y,s,poz){
  var o='<g transform="translate('+x+' '+y+') scale('+(s*.4)+') translate(-100 -150)">';
  o+=bkOssze(BK_CIN,[bkFR(BK_CIN_FAROK,bkForg(-4,5,118,146,1.6))])+'<g>'+bkForg(-4,5,118,146,1.6)+bkCinFarokvege(175,94)+'</g>';
  /* levélköpeny a vállakon */
  var kop="M68,98 C52,112 54,136 68,148 L78,142 C72,126 74,110 82,100 Z";
  o+='<path d="'+kop+'" fill="#7fb98a" stroke="#3f6a4a" stroke-width="2.4" stroke-linejoin="round"/><path d="'+bkTukor(kop)+'" fill="#7fb98a" stroke="#3f6a4a" stroke-width="2.4" stroke-linejoin="round"/>'+
    '<path d="M70,104 C64,118 64,132 70,142 M130,104 C136,118 136,132 130,142" stroke="#a8d8a8" stroke-width="1.4" fill="none"/>';
  var test="M70,140 C64,116 74,92 100,90 C126,92 136,116 130,140 C128,151 72,151 70,140 Z";
  var lab="M78,151 C76,143 94,141 96,150 Z";
  var karB="M78,102 C68,110 68,124 76,130 C82,128 84,116 86,108 Z";
  var karJ = poz==="integet" ? "M120,104 C134,98 148,88 150,76 C151,69 144,66 140,70 C134,80 124,92 114,104 Z" : bkTukor(karB);
  var kartart = poz==="bogyo";
  if(kartart){ karB="M78,102 C70,110 76,122 92,122 C96,118 92,112 86,108 Z"; karJ=bkTukor(karB); }
  var karJanim = poz==="integet" ? bkForg(-10,10,118,104,.7) : '';
  o+=bkOssze(BK_CIN,[{d:lab,vonal:"M84,150 l.6,-3 M89,150 l.6,-3"},{d:bkTukor(lab),vonal:"M116,150 l-.6,-3 M111,150 l-.6,-3"},{d:test}]);
  o+='<path d="M84,138 C80,122 88,106 100,106 C112,106 120,122 116,138 C114,146 86,146 84,138 Z" fill="'+BK_CIN.has+'"/>';
  o+='<circle class="bk-ragyog" cx="100" cy="97" r="7" fill="#bfe8ff" opacity=".5" filter="url(#bk-elmos)"/><circle cx="100" cy="97" r="3.6" fill="#bfe8ff" stroke="#5a8ab0" stroke-width="1"/><circle cx="99" cy="95.8" r="1.1" fill="#fff"/>';
  if(kartart) o+=bkBogyo(100,118,bkFaj(),1,9);
  o+=bkOssze(BK_CIN,[{d:karB},{d:karJ,anim:karJanim}]);
  o+=bkCinFulek(poz==="integet")+bkCinArc(1);
  return o+'</g>';
}
/* régi név megtartva: (x = közép, y = talp, w = szélesség) */
/* rejtőzés-részletek ugyanazzal a rajzzal */
function bkCinFarok(x,y,s,tuk){s=s||1;return '<g transform="translate('+x+' '+y+') scale('+(tuk?-s:s)*.4+' '+s*.4+') translate(-116 -147)">'+'<g>'+bkForg(-6,8,116,147,1.3)+bkOssze(BK_CIN,[bkFR(BK_CIN_FAROK)])+bkCinFarokvege(175,94)+'</g></g>';}
function bkCinFul(x,y,s){s=s||1;return '<g transform="translate('+x+' '+y+') scale('+s*.4+') translate(-100 -34)">'+bkCinFulek(1)+'</g>';}
function bkCinKukucs(x,y,s){s=s||1;var mancs="M80,92 C80,84 94,84 94,92 C94,96 80,96 80,92 Z";return '<g transform="translate('+x+' '+y+') scale('+s*.4+') translate(-100 -66)">'+bkCinFulek(0)+bkCinArc(1)+bkOssze(BK_CIN,[{d:mancs,vonal:"M85,92 v-3 M89,92 v-3"},{d:bkTukor(mancs),vonal:"M115,92 v-3 M111,92 v-3"}])+'</g>';}
var BK_FAJ={
  hold:{n:"Holdbogyó",sz:"#a9b8ee",k:"#5a6aa8",f:"#eef3ff",le:"kerek, ezüstkék; a fényén kis holdsarló csillan"},
  csillag:{n:"Csillagribizli",sz:"#f2c13c",k:"#a8741a",f:"#fff3b0",le:"aranysárga, a tetején kis csillag-csésze"},
  mez:{n:"Mézmálna",sz:"#f08a3a",k:"#a4501c",f:"#ffd9a0",le:"borostyán málna, mintha méz csorogna rajta"},
  kod:{n:"Ködszeder",sz:"#8a74c0",k:"#4e3c7c",f:"#e2d8ff",le:"lila szeder, világításkor halvány köd lebeg körülötte"}
};
function bkBogyo(x,y,fk,all,r){
  r=r||5; var f=BK_FAJ[fk], s='';
  if(all===0) return '<circle cx="'+x+'" cy="'+y+'" r="'+(r*.75)+'" fill="#a9cf72" stroke="#5f8a3c" stroke-width="1"/><circle cx="'+(x-r*.25)+'" cy="'+(y-r*.25)+'" r="'+(r*.22)+'" fill="#e4f5c8"/>';
  if(all===2) s+='<circle class="bk-ragyog" cx="'+x+'" cy="'+y+'" r="'+(r*2.3)+'" fill="'+f.f+'" opacity=".6" filter="url(#bk-elmos)"/>';
  if(fk==="mez"||fk==="kod"){
    var p=[[0,-.45],[-.45,-.1],[.45,-.1],[-.25,.35],[.25,.35],[0,.05]];
    p.forEach(function(q){s+='<circle cx="'+(x+q[0]*r)+'" cy="'+(y+q[1]*r)+'" r="'+(r*.42)+'" fill="'+f.sz+'" stroke="'+f.k+'" stroke-width=".8"/>';});
    s+='<circle cx="'+(x-r*.3)+'" cy="'+(y-r*.4)+'" r="'+(r*.15)+'" fill="#fff" opacity=".9"/>';
    if(fk==="mez") s+='<path d="M'+(x+r*.3)+','+(y+r*.5)+' q1,3 0,5" stroke="#f6b860" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
    if(fk==="kod"&&all===2) s+='<path d="M'+(x-r*1.6)+','+(y+r*.9)+' q'+r*.8+',-3 '+r*1.6+',0 t'+r*1.6+',0" stroke="#e9e2ff" stroke-width="2" fill="none" opacity=".8" stroke-linecap="round"/>';
  } else {
    s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f.sz+'" stroke="'+f.k+'" stroke-width="1"/>';
    if(fk==="hold") s+='<path d="M'+(x-r*.55)+','+(y-r*.1)+' a'+(r*.55)+','+(r*.55)+' 0 1 0 '+(r*.5)+',-'+(r*.5)+' a'+(r*.4)+','+(r*.4)+' 0 1 1 -'+(r*.5)+','+(r*.5)+' z" fill="#fff" opacity=".85"/>';
    else { s+='<circle cx="'+(x-r*.35)+'" cy="'+(y-r*.3)+'" r="'+(r*.22)+'" fill="#fff" opacity=".9"/>';
      var cs='';for(var i=0;i<5;i++){var a=-Math.PI/2+i*2*Math.PI/5;cs+=(i?'L':'M')+(x+Math.cos(a)*r*.55).toFixed(1)+','+(y-r*.95+Math.sin(a)*r*.35).toFixed(1)+' L'+(x).toFixed(1)+','+(y-r*.95).toFixed(1)+' ';}
      s+='<path d="'+cs+'" stroke="'+f.k+'" stroke-width="1.2" fill="none"/>'; }
  }
  if(all===2) s+='<path d="M'+(x+r*1.2)+','+(y-r*1.4)+' l1.2,2.6 l2.6,1.2 l-2.6,1.2 l-1.2,2.6 l-1.2,-2.6 l-2.6,-1.2 l2.6,-1.2 z" fill="#fffbe0"/>';
  return s;
}
var BK_BP=[[-62,-62],[-40,-92],[-14,-112],[16,-104],[44,-86],[66,-60],[-30,-58],[2,-76],[30,-50],[-52,-34],[56,-30],[-8,-40],[20,-24],[-28,-22],[40,-110],[-70,-88]];
function bkBokor(x,y,s,all,fk,erett){
  var o='<g transform="translate('+x+' '+y+') scale('+s+')">';
  if(all===2) o+='<ellipse class="bk-ragyog" cx="0" cy="-60" rx="120" ry="95" fill="url(#bk-halo)"/>';
  o+='<ellipse cx="0" cy="2" rx="88" ry="10" fill="#2c4a3a" opacity=".35"/>';
  var k=[[-60,-40,40],[60,-40,40],[-30,-82,46],[28,-84,46],[0,-110,36],[0,-44,52],[-74,-70,28],[74,-68,28]];
  k.forEach(function(c){o+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+(c[2]+3)+'" fill="#24432f"/>';});
  k.forEach(function(c){o+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+c[2]+'" fill="#3c6a48"/><circle cx="'+(c[0]-c[2]*.25)+'" cy="'+(c[1]-c[2]*.3)+'" r="'+(c[2]*.6)+'" fill="#4f8558" opacity=".8"/>';});
  for(var i=0;i<26;i++){var a=i*2.4,rr=30+(i*17)%60;o+='<path d="M'+(Math.cos(a)*rr).toFixed(0)+','+(-70+Math.sin(a)*rr*.7).toFixed(0)+' q4,-5 8,-2" stroke="#6fa776" stroke-width="2" fill="none" stroke-linecap="round"/>';}
  BK_BP.forEach(function(p,i){var a2=all===1?(i<erett?1:0):all;o+=bkBogyo(p[0],p[1],fk,a2,7);});
  return o+'</g>';
}

/* ── a 8 kert-holmi, mindegyik 5 darab (100×100-as keret, talaj y=92) ── */
var BK_VK='stroke-width="2" stroke-linejoin="round"';
var BK_HOLMI=[
 {n:"Lámpás-gomba",buj:"Cincin a kis ajtón kukucskál ki",d:[
  '<path d="M38,92 C40,74 40,62 42,54 L58,54 C60,62 60,74 62,92 Z" fill="#efe2c8" stroke="#8a7458" '+BK_VK+'/>',
  '<path d="M18,56 C18,30 34,16 50,16 C66,16 82,30 82,56 C70,61 30,61 18,56 Z" fill="#c95b6e" stroke="#7a2f40" '+BK_VK+'/>',
  '<circle cx="34" cy="38" r="5" fill="#fff3f0"/><circle cx="52" cy="26" r="4" fill="#fff3f0"/><circle cx="67" cy="41" r="5" fill="#fff3f0"/><circle cx="48" cy="46" r="3" fill="#fff3f0"/>',
  '<path d="M45,92 L45,79 Q50,72 55,79 L55,92 Z" fill="#7a5638" stroke="#4e3522" stroke-width="1.5"/><circle cx="50" cy="66" r="4" fill="#5a4a6a" stroke="#8a7458" stroke-width="1.5"/>',
  '<circle class="bk-ragyog" cx="50" cy="66" r="11" fill="#ffe9a8" opacity=".6" filter="url(#bk-elmos)"/><circle cx="50" cy="66" r="4" fill="#ffe08a"/><ellipse cx="50" cy="58" rx="20" ry="3" fill="#ffe9a8" opacity=".5"/>']},
 {n:"Rózsaív",buj:"a rózsák közül lóg ki a farka",d:[
  '<rect x="18" y="32" width="8" height="60" fill="#e8dccb" stroke="#8a7a68" '+BK_VK+'/>',
  '<rect x="74" y="32" width="8" height="60" fill="#e8dccb" stroke="#8a7a68" '+BK_VK+'/>',
  '<path d="M18,34 C18,2 82,2 82,34 L74,34 C74,14 26,14 26,34 Z" fill="#e8dccb" stroke="#8a7a68" '+BK_VK+'/>',
  '<path d="M22,90 C16,70 28,60 20,44 C16,30 30,14 50,10 C70,14 84,30 80,44 C72,60 84,70 78,90" fill="none" stroke="#4f8558" stroke-width="3"/><circle cx="22" cy="60" r="4" fill="#e86a8a"/><circle cx="30" cy="20" r="4" fill="#e86a8a"/><circle cx="62" cy="12" r="4" fill="#f5a0b8"/><circle cx="80" cy="50" r="4" fill="#e86a8a"/><circle cx="78" cy="76" r="4" fill="#f5a0b8"/>',
  '<path d="M50,10 V24" stroke="#6a5a48" stroke-width="1.5"/><circle class="bk-ragyog" cx="50" cy="29" r="9" fill="#ffe9a8" opacity=".6" filter="url(#bk-elmos)"/><rect x="46" y="24" width="8" height="10" rx="2" fill="#ffe08a" stroke="#8a6a30" stroke-width="1.5"/>']},
 {n:"Kút",buj:"a vödörből néz ki",d:[
  '<path d="M20,92 L20,70 Q50,62 80,70 L80,92 Q50,98 20,92 Z" fill="#b8b0c4" stroke="#6a6280" '+BK_VK+'/><ellipse cx="50" cy="70" rx="30" ry="7" fill="#8a82a0" stroke="#6a6280" stroke-width="2"/><path d="M30,80 h10 M52,84 h12 M38,90 h8" stroke="#8a82a0" stroke-width="1.5"/>',
  '<rect x="22" y="30" width="5" height="40" fill="#a8784e" stroke="#6e4a2e" stroke-width="1.5"/><rect x="73" y="30" width="5" height="40" fill="#a8784e" stroke="#6e4a2e" stroke-width="1.5"/>',
  '<path d="M12,36 L50,12 L88,36 Z" fill="#9c5a48" stroke="#5e3226" '+BK_VK+'/><path d="M26,30 L50,16 M40,34 L56,22" stroke="#b8735e" stroke-width="1.5"/>',
  '<path d="M24,40 H76" stroke="#6e4a2e" stroke-width="2.5"/><path d="M50,40 V54" stroke="#8a7a68" stroke-width="1.5"/><path d="M43,54 L57,54 L55,64 L45,64 Z" fill="#a8784e" stroke="#6e4a2e" stroke-width="1.5"/>',
  '<ellipse cx="50" cy="70" rx="24" ry="4" fill="#9fd0ff"/><path d="M36,69 l1,-2 l1,2 l2,1 l-2,1 l-1,2 l-1,-2 l-2,-1 z M62,70 l1,-2 l1,2 l2,1 l-2,1 l-1,2 l-1,-2 l-2,-1 z" fill="#fff"/>']},
 {n:"Csillagitató",buj:"a tál mögül bújik elő",d:[
  '<path d="M32,92 L37,84 L63,84 L68,92 Z" fill="#cfc8d8" stroke="#6a6280" '+BK_VK+'/>',
  '<path d="M43,84 C45,72 45,64 43,56 L57,56 C55,64 55,72 57,84 Z" fill="#dcd6e4" stroke="#6a6280" '+BK_VK+'/>',
  '<path d="M20,50 C24,64 76,64 80,50 Z" fill="#dcd6e4" stroke="#6a6280" '+BK_VK+'/><ellipse cx="50" cy="50" rx="30" ry="5" fill="#cfc8d8" stroke="#6a6280" stroke-width="2"/>',
  '<ellipse cx="50" cy="50" rx="25" ry="3.5" fill="#a8d4f0"/><path d="M50,46.5 l1.2,2.2 l2.4,.4 l-1.8,1.6 l.5,2.4 l-2.3,-1.2 l-2.3,1.2 l.5,-2.4 l-1.8,-1.6 l2.4,-.4 z" fill="#fff6c0"/>',
  '<g class="bk-lebeg"><ellipse cx="72" cy="40" rx="8" ry="6" fill="#7fb0e8" stroke="#3e6a9a" stroke-width="1.5"/><circle cx="66" cy="34" r="4.5" fill="#7fb0e8" stroke="#3e6a9a" stroke-width="1.5"/><path d="M62,34 l-4,1 l4,1.2 z" fill="#f0b040"/><circle cx="65.5" cy="33" r="1" fill="#222"/><path d="M78,38 l7,-4 l-2,6 z" fill="#5f90c8"/></g>']},
 {n:"Pad",buj:"a párna alól dugja ki az orrát",d:[
  '<rect x="22" y="66" width="6" height="26" fill="#8e6440" stroke="#5a3e26" stroke-width="1.5"/><rect x="72" y="66" width="6" height="26" fill="#8e6440" stroke="#5a3e26" stroke-width="1.5"/>',
  '<rect x="14" y="61" width="72" height="8" rx="2" fill="#b98a5c" stroke="#6e4a2e" '+BK_VK+'/>',
  '<rect x="16" y="34" width="68" height="20" rx="5" fill="#b98a5c" stroke="#6e4a2e" '+BK_VK+'/><path d="M20,44 H80" stroke="#8e6440" stroke-width="1.5"/><path d="M24,54 V61 M76,54 V61" stroke="#6e4a2e" stroke-width="3"/>',
  '<path d="M16,40 C26,30 34,46 44,36 C52,28 60,44 70,34 C76,30 82,36 84,40" fill="none" stroke="#4f8558" stroke-width="2.5"/><path d="M30,36 q3,-5 6,-1 M56,36 q3,-5 6,-1" fill="#7fb87a" stroke="#4f8558" stroke-width="1"/>',
  '<rect x="30" y="54" width="40" height="9" rx="4.5" fill="#b7a0d8" stroke="#6a4a8a" '+BK_VK+'/><path d="M70,58 l5,5 M70,58 l3,7" stroke="#e8b84a" stroke-width="1.5"/>']},
 {n:"Tündérház",buj:"az ablakban jelenik meg",d:[
  '<rect x="26" y="52" width="48" height="40" fill="#f0d9b5" stroke="#8a6a48" '+BK_VK+'/>',
  '<path d="M18,56 L50,24 L82,56 Z" fill="#6d8fc4" stroke="#3e5a8a" '+BK_VK+'/><path d="M30,48 h40 M38,40 h24" stroke="#5a7ab0" stroke-width="1.5"/>',
  '<path d="M44,92 L44,75 Q50,68 56,75 L56,92 Z" fill="#a0603e" stroke="#5e3226" stroke-width="1.5"/><circle cx="53.5" cy="84" r="1.2" fill="#f0c04a"/>',
  '<circle class="bk-ragyog" cx="35" cy="66" r="8" fill="#ffe9a8" opacity=".6" filter="url(#bk-elmos)"/><circle cx="35" cy="66" r="5" fill="#ffe08a" stroke="#8a6a48" stroke-width="1.5"/><circle cx="65" cy="66" r="5" fill="#ffe08a" stroke="#8a6a48" stroke-width="1.5"/>',
  '<rect x="63" y="28" width="7" height="16" fill="#b8735e" stroke="#5e3226" stroke-width="1.5"/><path class="bk-lebeg" d="M67,24 c-4,-4 4,-6 0,-10 c-4,-4 4,-6 1,-10" fill="none" stroke="#e8e2f0" stroke-width="2" stroke-linecap="round"/>']},
 {n:"Virágszekér",buj:"a virágok közt ül",d:[
  '<circle cx="30" cy="82" r="10" fill="#d8b888" stroke="#6e4a2e" stroke-width="2"/><circle cx="70" cy="82" r="10" fill="#d8b888" stroke="#6e4a2e" stroke-width="2"/><path d="M20,82 h20 M30,72 v20 M60,82 h20 M70,72 v20" stroke="#6e4a2e" stroke-width="1.2"/>',
  '<rect x="14" y="52" width="70" height="22" rx="3" fill="#7fa8c8" stroke="#3e6a8a" '+BK_VK+'/><path d="M14,63 h70" stroke="#5f8aaa" stroke-width="1.5"/>',
  '<path d="M84,66 L98,82" stroke="#6e4a2e" stroke-width="3" stroke-linecap="round"/>',
  '<path d="M20,52 q4,-12 8,0 q4,-14 10,0 q5,-12 10,0 q4,-14 10,0 q4,-12 10,0 q4,-10 8,0" fill="#5f9a5f" stroke="#3e6a3e" stroke-width="1.5"/><circle cx="26" cy="44" r="4" fill="#f5a0b8"/><circle cx="40" cy="40" r="4" fill="#f0c04a"/><circle cx="54" cy="44" r="4" fill="#b7a0d8"/><circle cx="68" cy="40" r="4" fill="#f5a0b8"/><circle cx="78" cy="45" r="3.5" fill="#fff"/>',
  '<path d="M16,52 V20" stroke="#6e4a2e" stroke-width="2"/><circle class="bk-ragyog" cx="16" cy="24" r="9" fill="#ffe9a8" opacity=".6" filter="url(#bk-elmos)"/><ellipse cx="16" cy="25" rx="6" ry="7" fill="#f6a05a" stroke="#a4501c" stroke-width="1.5"/>']},
 {n:"Hinta",buj:"az ülés alatt kuporog",d:[
  '<path d="M18,92 L24,14 M82,92 L76,14" stroke="#8e6440" stroke-width="6" stroke-linecap="round"/>',
  '<rect x="14" y="9" width="72" height="8" rx="3" fill="#b98a5c" stroke="#6e4a2e" '+BK_VK+'/>',
  '<path d="M38,17 V66 M62,17 V66" stroke="#c8b898" stroke-width="2"/>',
  '<rect x="32" y="64" width="36" height="6" rx="2" fill="#b98a5c" stroke="#6e4a2e" '+BK_VK+'/>',
  '<path d="M16,17 q8,10 17,0 q8,10 17,0 q8,10 17,0 q8,10 17,0" fill="none" stroke="#4f8558" stroke-width="2"/><circle cx="24" cy="21" r="3" fill="#f5a0b8"/><circle cx="41" cy="21" r="3" fill="#f0c04a"/><circle cx="58" cy="21" r="3" fill="#b7a0d8"/><circle cx="75" cy="21" r="3" fill="#f5a0b8"/>']}
];

function bkFR(d, anim) { return { d: d, anim: anim }; }

/* ═════ A KERT A KÖZÖS BELSŐ-MOTORBAN ═════ */
var BK_DEFS = '<defs><filter id="bk-elmos" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<radialGradient id="bk-halo" cx=".5" cy=".55" r=".5"><stop offset="0" stop-color="#fff4c8" stop-opacity=".7"/><stop offset="1" stop-color="#fff4c8" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="bk-feny" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a2140" stop-opacity=".18"/></linearGradient>' +
  '<radialGradient id="bk-pofa" cx=".5" cy=".35" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="bk-cinful" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd0e0"/><stop offset=".5" stop-color="#e6c8ff"/><stop offset="1" stop-color="#bfe4ff"/></linearGradient>' +
  '<radialGradient id="bk-cinfeny" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbd0" stop-opacity=".95"/><stop offset="1" stop-color="#fff4a0" stop-opacity="0"/></radialGradient>' +
  '<filter id="bk-lila"><feColorMatrix type="matrix" values=".45 .25 .3 0 .22  .3 .4 .3 0 .16  .3 .25 .55 0 .3  0 0 0 1 0"/></filter>' +
  '<filter id="bk-kek"><feColorMatrix type="hueRotate" values="190"/></filter><filter id="bk-ezust"><feColorMatrix type="saturate" values=".25"/></filter><filter id="bk-viola"><feColorMatrix type="matrix" values=".75 .15 .25 0 .08  .15 .45 .15 0 .02  .35 .25 .85 0 .12  0 0 0 1 0"/></filter>' +
  '<linearGradient id="bk-eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3e3470"/><stop offset=".55" stop-color="#9a78b8"/><stop offset="1" stop-color="#f4c3a6"/></linearGradient>' +
  '<linearGradient id="bk-eg-este" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241e52"/><stop offset=".6" stop-color="#5e4c94"/><stop offset="1" stop-color="#c79ab4"/></linearGradient>' +
  '<linearGradient id="bk-gyep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f8c6c"/><stop offset="1" stop-color="#46705a"/></linearGradient>' +
  '<linearGradient id="bk-holdeg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141c48"/><stop offset="1" stop-color="#3c4f8a"/></linearGradient>' +
  '<linearGradient id="bk-holdgyep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3e5f7a"/><stop offset="1" stop-color="#2c4660"/></linearGradient></defs>';
var BK_CSS = '<style>.bk-ragyog{animation:bkRag 2.6s ease-in-out infinite}@keyframes bkRag{0%,100%{opacity:.45}50%{opacity:.9}}' +
  '.bk-lebeg{animation:bkLeb 3s ease-in-out infinite}@keyframes bkLeb{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}' +
  '.bk-szj{animation:bkSzj 3.4s ease-in-out infinite}@keyframes bkSzj{0%,100%{opacity:.2;transform:translate(0,0)}50%{opacity:1;transform:translate(7px,-9px)}}' +
  '.bk-rezzen{animation:bkRez .55s ease-in-out;transform-box:fill-box;transform-origin:50% 100%}@keyframes bkRez{0%,100%{transform:rotate(0)}30%{transform:rotate(-9deg)}65%{transform:rotate(7deg)}}' +
  '.bk-lukt{animation:bkLukt 1.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes bkLukt{0%,100%{opacity:.95;transform:scale(1)}50%{opacity:.3;transform:scale(1.3)}}' +
  '@media (prefers-reduced-motion:reduce){.bk-ragyog,.bk-lebeg,.bk-szj,.bk-lukt,.bk-rezzen{animation:none}}</style>';
/* háttér-segédek (a rajzterv kert-képéről) */
function bkCsillagok(n, x0, x1, y0, y1) { var s = '', m = 7; for (var i = 0; i < n; i++) { m = (m * 9301 + 49297) % 233280; var x = x0 + (m / 233280) * (x1 - x0); m = (m * 9301 + 49297) % 233280; var y = y0 + (m / 233280) * (y1 - y0);
  s += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (i % 3 ? 1.4 : 2.2) + '" fill="#fff" opacity="' + (i % 2 ? .55 : .9) + '"/>'; } return s; }
function bkPupok(x0, x1, y, r, szin) { var s = ''; for (var x = x0; x <= x1; x += r * 1.3) { var dy = ((x * 7) % 11) - 5; s += '<circle cx="' + x.toFixed(0) + '" cy="' + (y + dy) + '" r="' + r + '" fill="' + szin + '"/>'; } return s; }
function bkLampas(x, y, c) { return '<path d="M' + x + ',' + (y - 20) + ' V' + (y - 8) + '" stroke="#3a2a1a" stroke-width="2"/><circle class="bk-ragyog" cx="' + x + '" cy="' + y + '" r="18" fill="' + (c || "#ffe9a8") + '" opacity=".6" filter="url(#bk-elmos)"/><rect x="' + (x - 6) + '" y="' + (y - 9) + '" width="12" height="16" rx="3" fill="' + (c ? "#cfe0ff" : "#ffe08a") + '" stroke="#7a5a2a" stroke-width="2"/>'; }
function bkGomba(x, y) { return '<circle class="bk-ragyog" cx="' + x + '" cy="' + (y - 9) + '" r="15" fill="#c8f0ff" opacity=".5" filter="url(#bk-elmos)"/><rect x="' + (x - 3) + '" y="' + (y - 9) + '" width="6" height="10" fill="#e8f4f8"/><path d="M' + (x - 10) + ',' + (y - 7) + ' q10,-15 20,0 z" fill="#9ee0f0" stroke="#4a9ab0" stroke-width="1.5"/>'; }
function bkSzentjanos(p) { var s = ''; p.forEach(function (q, i) { s += '<circle class="bk-szj" style="animation-delay:-' + (i * .45).toFixed(2) + 's" cx="' + q[0] + '" cy="' + q[1] + '" r="3.2" fill="#f8ffb0"/>'; }); return s; }
function bkMoha(x, y, c) {   /* a fekhely: mohapárna */
  return '<ellipse cx="' + x + '" cy="' + (y + 4) + '" rx="86" ry="14" fill="#1c3028" opacity=".25"/><ellipse cx="' + x + '" cy="' + y + '" rx="80" ry="22" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.5"/>' +
    '<path d="M' + (x - 68) + ' ' + (y - 4) + ' q10 -12 20 -3 q10 -13 22 -2 q11 -12 22 -1 q12 -12 22 0 q11 -10 20 4" stroke="' + c[2] + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<circle cx="' + (x - 34) + '" cy="' + (y - 10) + '" r="4" fill="#f5a0b8"/><circle cx="' + (x + 28) + '" cy="' + (y - 12) + '" r="3.5" fill="#fff6d8"/>';
}

/* ── a bogyófajta belépésenként (5A): holdbogyó → csillagribizli → mézmálna → ködszeder → … ── */
var BK_FAJ_SOR = ["hold", "csillag", "mez", "kod"];
function bkFaj() {
  if (typeof J !== "undefined" && J && J.bkFaj) return J.bkFaj;
  var L = blLakas("bokroskert"); L.faj = L.faj == null ? 0 : (L.faj + 1) % 4;
  var f = BK_FAJ_SOR[L.faj];
  if (typeof J !== "undefined" && J) J.bkFaj = f;
  return f;
}

/* ── a holmi a darabos motor szemével. peld = példányok [dx, dy, méret, tükör]: a Holdkertben egy holmi lehet 3 gomba vagy 2 rózsaív.
   x, y = talp-közép; all = hol áll mellette az unikornis; szuro = szín (bk-kek / bk-ezust / bk-viola). ── */
function bkHolmiTargy(i, x, y, all, peld, szuro) {
  var H0 = BK_HOLMI[i], bal = 1e9, jobb = -1e9, fent = 0;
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
      return m === "korv" ? '<g opacity=".38">' + s + '</g>' : m === "lila" ? '<g filter="url(#bk-lila)">' + s + '</g>' : s;
    };
  });
  return o;
}
function bkAprosagok(T) {   /* a kész holmik a motor aprósága-soraként (örökre maradnak) */
  return T.map(function (o) {
    return { nev: o.nev, x: o.x + o.ox, y: o.y + o.oy, rajz: function () { return '<g transform="translate(' + o.x + ',' + o.y + ')">' + o.d.map(function (f) { return f("kesz"); }).join('') + '</g>'; } };
  });
}

/* ── a futó kert állapota ── */
var BK = null;   /* { vilagit, var: {…} (a vége-jelenet várakozása) } */
/* Cincin rejtekhelye (2A): az első játékban a varázsbokor alja, utána a legutóbb épült holmi (ha mind kész: a legutóbb újraépült) */
function bkRejtek(H) {
  var L = blLakas("bokroskert"), n = blAproSzam(H, L), N = H.darabTargyak.length;
  if (n === 0) return { x: H.bokor[0] - 92 * H.bokor[2], y: H.bokor[1] - 2, tuk: true };   /* a bokor bal tövénél: a farka kifelé (balra) lóg */
  var idx = n >= N ? (blDarabIdx(H, L) + N - 1) % N : n - 1, o = H.darabTargyak[idx];
  return { x: o.x + o.ox + o.w / 2 - 10, y: o.y - 2 };
}
var BK_CS = 1.2;   /* Cincin mérete (állva ~65 egység: kisebb a varázsalaknál, de a gyerek messziről is észreveszi) */
var BK_CR = 1.5;   /* a bújó részletek (farok, fül, kukucs) mérete: ezt kell megtalálni, legyen jól látható */
/* a cél-réteg: a varázsbokor + a kis fajta-tábla + Cincin bújó részletei (a holmik MÖGÖTT: így bújik) */
function bkCelSVG(H) {
  var f = bkFaj(), b = H.bokor, elo = J && J.blAt === "var", r = bkRejtek(H), sx = r.tuk ? -1 : 1;
  BK = { vilagit: false, megvan: false };   /* minden rajzolásnál tiszta lap (a cél-állapot a rajz után jön) */
  var tabla = '<g transform="translate(' + (b[0] + 128 * b[2]) + ',' + (b[1] + 2) + ')"><path d="M-2 0 V-34" stroke="#6e4a2e" stroke-width="4"/><rect x="-20" y="-58" width="40" height="28" rx="5" fill="#c99a6a" stroke="#6e4a2e" stroke-width="2.5"/>' + bkBogyo(0, -44, f, 1, 8) + '</g>';
  return '<g id="bk-cel" pointer-events="none"><g id="bk-bokor">' + bkBokor(b[0], b[1], b[2], 0, f) + '</g>' + tabla + '</g>' +
    (elo ? '' : '<g id="bk-cin" transform="translate(' + r.x.toFixed(0) + ',' + r.y.toFixed(0) + ')">' +
      '<g id="bk-cin-farok" style="display:none">' + bkCinFarok(6 * sx, 0, BK_CR, r.tuk) + '</g>' +
      '<g id="bk-cin-ful" style="display:none">' + bkCinFul(-8 * sx, -30, BK_CR) + '</g>' +
      '<g id="bk-cin-kuk" style="display:none">' + bkCinKukucs(-6 * sx, -24, BK_CR) +
        '<circle id="bk-cin-lukt" class="bk-lukt" cx="' + (-6 * sx) + '" cy="-30" r="42" fill="none" stroke="#fff4c8" stroke-width="5" style="display:none"/>' +
        '<rect x="-70" y="-90" width="140" height="110" fill="transparent" pointer-events="all"/></g></g>');
}
/* mennyi látszik Cincinből: 1–2 kész darab = farok · 3–4 = + fülek · 5 (Odú-küszöb után) = kukucskál */
function bkCinMutat(d) {
  var fa = blEl("bk-cin-farok"), fu = blEl("bk-cin-ful"), ku = blEl("bk-cin-kuk"); if (!fa) return;
  var v = BK && BK.megvan;
  fa.style.display = d >= 1 && !v ? "" : "none";
  fu.style.display = d >= 3 && d < 5 && !v ? "" : "none";
  ku.style.display = d >= 5 && !v ? "" : "none";
}
/* 0 … 1: a bokor bogyói érnek (az aznapi fajta színére), Cincin egyre jobban kilátszik — folyamatos, a letett darabokkal */
function bkCelAllit(H, f) {
  var b = blEl("bk-bokor"), n = BL && BL.n ? BL.n : 5;
  if (b) b.innerHTML = bkBokor(H.bokor[0], H.bokor[1], H.bokor[2], BK && BK.vilagit ? 2 : 1, bkFaj(), Math.round(16 * f));
  bkCinMutat(Math.round(f * n));
}
/* rossz válasznál Cincin nem mozdul, csak a fülhegye / a farka rezzen (nincs csúfolás) */
function bkRossz() {
  var c = blEl("bk-cin"); if (!c) return;
  c.classList.remove("bk-rezzen"); void c.getBBox(); c.classList.add("bk-rezzen");
  setTimeout(function () { c.classList.remove("bk-rezzen"); }, 600);
}
/* a felső réteg (a tárgyak előtt, az unikornis mögött): az egész Cincin (integet / szalad / bogyót eszik) + a kert felirata */
function bkFelsoSVG() {
  return '<g pointer-events="none"><g id="bk-cin-egesz" style="display:none"></g>' +
    '<g id="bk-felirat" style="display:none"><rect id="bk-felirat-r" x="400" y="150" width="400" height="50" rx="24" fill="#fffaf2" stroke="#c9a8e6" stroke-width="3"/>' +
    '<text id="bk-felirat-t" x="600" y="184" font-size="26" font-family="Fredoka,sans-serif" fill="#6a4a8a" text-anchor="middle"></text></g></g>';
}
function bkFelirat(szoveg) {
  var g = blEl("bk-felirat"), r = blEl("bk-felirat-r"), t = blEl("bk-felirat-t"); if (!g) return;
  if (!szoveg) { g.style.display = "none"; return; }
  var w = Math.max(220, szoveg.length * 14 + 50);
  t.textContent = szoveg; r.setAttribute("x", (600 - w / 2).toFixed(0)); r.setAttribute("width", w.toFixed(0));
  g.style.display = ""; g.classList.remove("bl-be"); void g.getBBox(); g.classList.add("bl-be");
}
/* az egész Cincin egy pózban, egy ponton (dir: 1 jobbra néz, −1 tükrözve) */
function bkCinEgesz(poz, p, dir) {
  var e = blEl("bk-cin-egesz"); if (!e) return null;
  e.innerHTML = '<g transform="scale(' + (dir || 1) + ',1)">' + bkCincin(0, 0, BK_CS, poz) + '</g>';
  e.setAttribute("transform", "translate(" + p[0].toFixed(1) + "," + p[1].toFixed(1) + ")");
  e.style.display = "";
  return e;
}
/* futás a → b (kis szökdeléssel); gyors módban azonnal */
function bkSzalad(e, a, b, ms, kesz) {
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
/* koppintásra (vagy Enterre) vár; talal: a koppintás célja (null = bárhol); mellé: rossz helyre koppintott */
function bkVarKopp(talal, tovabb, melle) {
  var svg = blSvg(), kesz = false;
  var le = function () { kesz = true; if (svg) svg.removeEventListener("click", kopp); document.removeEventListener("keydown", bill); };
  var vege = function () { if (kesz) return; le(); tovabb(); };
  var kopp = function (e) { if (!talal || talal(e)) { hangGomb(); vege(); } else if (melle) melle(); };
  var bill = function (e) { if ((e.key === "Enter" || e.code === "NumpadEnter") && !e.repeat) { e.preventDefault(); vege(); } };
  if (window.__UC_GYORS) setTimeout(vege, 0);
  else setTimeout(function () { if (kesz) return; if (svg) svg.addEventListener("click", kopp); document.addEventListener("keydown", bill); }, 600);
  return le;
}
/* a koppintás a kép koordinátáiban közel van-e p-hez (a holmi takarhatja Cincint: nem az elemet nézzük, hanem a helyet) */
function bkKozel(e, p, r) {
  var svg = blSvg(); if (!svg || !svg.getScreenCTM) return true;
  var m = svg.getScreenCTM(); if (!m) return true;
  var q = svg.createSVGPoint(); q.x = e.clientX; q.y = e.clientY; q = q.matrixTransform(m.inverse());
  return Math.abs(q.x - p[0]) < r && Math.abs(q.y - p[1]) < r;
}

/* 1A. A PÁLYA ELEJÉN (H.bevezet, az „Induljunk!” előtt): Cincin integet, beszalad a mai rejtekhelyére; „Cincin elbújt. Számolj százig!”
   (olvasható ideig, vagy koppintásig). A kártya ezután nem mondja még egyszer, hogy elbújt (J.cincinVolt). */
function bkBevezet(H, k) {
  if (!BK) BK = {};
  if (J) J.cincinVolt = true;
  var r = bkRejtek(H), gy = window.__UC_GYORS, start = [H.fekhely.x - 70, 420];
  var szoveg = function () {
    bkFelirat("Cincin elbújt. Számolj százig!"); mondd("Cincin elbújt. Számolj százig!");
    var mehet = false, le = null, ido = setTimeout(function () { if (le) le(); tov(); }, gy ? 0 : 3200);   /* olvasható idő, vagy koppintás */
    var tov = function () { if (mehet) return; mehet = true; clearTimeout(ido); bkFelirat(null); k(); };
    le = bkVarKopp(null, tov);
  };
  if (gy || nyugiMod()) { szoveg(); return; }
  var e = bkCinEgesz("integet", start, r.x < start[0] ? -1 : 1); hangCsilla();
  setTimeout(function () {
    if (!e || !e.isConnected) return;
    e.innerHTML = '<g>' + bkCincin(0, 0, BK_CS, "all") + '</g>';
    bkSzalad(e, start, [r.x - 6, r.y + 2], 1100, function () { e.style.display = "none"; szoveg(); });
  }, 1500);
}
/* PÁLYA VÉGE (H.vege, a lefekvés elején): „…száz!” — a bokor minden bogyója világít, körülötte derengés */
function bkVege(H) {
  if (!BK) BK = {};
  BK.vilagit = true;
  var b = blEl("bk-bokor"); if (b) { b.innerHTML = bkBokor(H.bokor[0], H.bokor[1], H.bokor[2], 2, bkFaj()); b.classList.add("bl-be"); }
  bkFelirat("…száz!"); hangCsilla();
}
/* a lefekvés után, az új holmi megmaradása ELŐTT (H.vegeVar): „Megvan! Koppints rá!” → „Megvagy, Cincin!” → a bokorhoz szalad →
   „Cincin bogyót lakmároz.” (koppintásig) → k */
function bkVegeVar(H, k) {
  if (!BK) BK = {};
  var r = bkRejtek(H), lu = blEl("bk-cin-lukt");
  if (!blEl("bk-cin")) { k(); return; }
  bkCinMutat(5);
  if (lu) lu.style.display = "";
  bkFelirat("Megvan! Koppints rá!"); mondd("Megvan! Koppints rá!");
  bkVarKopp(function (e) { return bkKozel(e, [r.x, r.y - 30], 80); }, function () {
    BK.megvan = true; bkCinMutat(5); hangCsilla();
    var e = bkCinEgesz("integet", [r.x - 6, r.y + 2], -1);
    bkFelirat("Megvagy, Cincin!"); mondd("Megvagy, Cincin!");
    setTimeout(function () {
      if (!e || !e.isConnected) { k(); return; }
      e.innerHTML = '<g>' + bkCincin(0, 0, BK_CS, "all") + '</g>';
      var hova = [H.bokor[0] + (r.x < H.bokor[0] ? -20 : 20), H.bokor[1] + 16];   /* a bokor elé, középre */
      bkSzalad(e, [r.x - 6, r.y + 2], hova, 1300, function () {
        if (!e.isConnected) return;
        e.innerHTML = '<g>' + bkCincin(0, 0, BK_CS, "bogyo") + '</g>';
        bkFelirat("Cincin bogyót lakmároz."); mondd("Cincin bogyót lakmároz.");
        bkVarKopp(null, function () { bkFelirat(null); k(); });
      });
    }, blGyors() ? 0 : 1700);
  }, function () { bkRossz(); });   /* máshová koppintott: Cincin fülhegye rezzen („itt vagyok”) */
}

/* egy kert-szoba összerakása: a közös horgok a szoba saját adataival */
function bkSzoba(o) {
  var H = o;
  H.szabad = true; H.ablakok = []; H.targyak = []; H.darabos = true;
  H.aprosagok = bkAprosagok(H.darabTargyak);
  H.cel = function () { return bkCelSVG(H); };
  H.celAllit = function (f) { bkCelAllit(H, f); };
  H.vege = function () { bkVege(H); };
  H.vegeVar = function (k) { bkVegeVar(H, k); };
  H.rossz = bkRossz;
  H.felso = bkFelsoSVG;
  H.bevezet = function (k) { bkBevezet(H, k); };
  return H;
}

/* ═════ 1. A KERT (alkonyi, sövénnyel zárt varázskert; balra a kapu az utcára) ═════ */
function bkHatter(v) {
  var este = v && v.ns === "este", s = BK_CSS + BK_DEFS;
  s += '<rect width="1200" height="560" fill="url(#' + (este ? "bk-eg-este" : "bk-eg") + ')"/>' + bkCsillagok(este ? 70 : 40, 0, 1200, 0, 230);
  s += '<path d="M1030,52 a38,38 0 1 0 32,60 a30,30 0 1 1 -32,-60 z" fill="#fff6d8"/>';
  /* öreg fa jobbra, a sövény mögött magasodik */
  s += '<path d="M1098,356 C1104,300 1102,250 1092,214 L1142,214 C1134,250 1134,300 1142,356 Z" fill="#6e4a3a" stroke="#3e2a20" stroke-width="2.5"/><path d="M1104,240 c8,14 8,40 2,66 M1124,252 c6,18 2,40 -2,58" stroke="#4e3428" stroke-width="2.5" fill="none"/>';
  s += '<circle cx="1084" cy="188" r="62" fill="#2f5a3e"/><circle cx="1150" cy="176" r="58" fill="#356446"/><circle cx="1118" cy="132" r="58" fill="#3c6a48"/><circle cx="1100" cy="118" r="28" fill="#4f8558" opacity=".7"/>';
  /* hátsó sövény */
  s += '<path d="M150,252 H1200 V340 H150 Z" fill="#2f5240"/>' + bkPupok(170, 1200, 250, 30, "#2f5240") + bkPupok(180, 1200, 264, 19, "#3d6a50");
  /* a kapu-ív az utcára (bal szél): a nyílásban az utca egy darabja */
  s += '<path d="M28,340 V250 C28,184 142,184 142,250 V340 Z" fill="#c9a6c8"/><path d="M32,340 L32,300 L138,300 L138,340 Z" fill="#b89a86"/>' +
    '<rect x="50" y="270" width="30" height="30" fill="#e8d4b0" stroke="#8a6a48" stroke-width="2"/><path d="M44,272 L65,252 L86,272 Z" fill="#b8735e"/>';
  s += '<path d="M0,340 V250 C0,160 170,160 170,250 V340 H142 V250 C142,184 28,184 28,250 V340 Z" fill="#2a4a39"/>' + bkPupok(4, 166, 174, 14, "#3d6a50") +
    '<circle cx="40" cy="200" r="5" fill="#f5a0b8"/><circle cx="85" cy="178" r="5" fill="#fff"/><circle cx="130" cy="198" r="5" fill="#f5a0b8"/>';
  /* gyep + jobb oldali bokrok */
  s += '<path d="M0,334 Q600,316 1200,334 V560 H0 Z" fill="url(#bk-gyep)"/><path d="M1200,320 V560 H1150 C1160,470 1178,380 1192,320 Z" fill="#284636"/>';
  /* moha-ösvény a kaputól a kert közepéig */
  [[110, 352, 22], [160, 366, 23], [214, 378, 24], [272, 390, 25], [334, 400, 26], [398, 410, 27], [464, 418, 28], [532, 424, 28]].forEach(function (p) {
    s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + (p[2] * .36).toFixed(1) + '" fill="#a89cb8" stroke="#6e6480" stroke-width="2"/>'; });
  /* sövény-lámpások, világító gombák a tövében */
  [[250, 266], [384, 258], [860, 262], [990, 266]].forEach(function (p) { s += bkLampas(p[0], p[1]); });
  [[186, 348], [636, 344], [1000, 348], [1168, 380], [20, 392], [58, 520], [1150, 530]].forEach(function (p) { s += bkGomba(p[0], p[1]); });
  s += bkMoha(640, 468, ["#7fae7a", "#3f6a4a", "#5f9a62"]);   /* a fekhely */
  s += bkSzentjanos(este ? [[120, 300], [330, 240], [470, 290], [640, 230], [800, 300], [940, 240], [1080, 300], [260, 470], [760, 520], [1000, 440]] : [[140, 300], [420, 260], [800, 290], [980, 250], [300, 500], [900, 520]]);
  return s;
}
/* a 8 holmi helye a kertben: hátul a sövény előtt (Lámpás-gomba · Rózsaív · Kút · Hinta), elöl a gyepen (Csillagitató · Pad · Tündérház · Virágszekér) */
var BK_KERT_T = [
  bkHolmiTargy(0, 292, 352, [180, 392], [[0, 0, .95]]),
  bkHolmiTargy(1, 440, 352, [330, 392], [[0, 0, 1.1]]),
  bkHolmiTargy(2, 922, 352, [820, 392], [[0, 0, 1]]),
  bkHolmiTargy(3, 190, 482, [300, 392], [[0, 0, 1]]),
  bkHolmiTargy(4, 420, 490, [530, 392], [[0, 0, 1.15]]),
  bkHolmiTargy(5, 1052, 472, [940, 392], [[0, 0, 1.1]]),
  bkHolmiTargy(6, 852, 494, [960, 392], [[0, 0, 1.1]]),
  bkHolmiTargy(7, 1036, 352, [1130, 394], [[0, 0, 1]])
];

/* ═════ 2. A HOLDKERT (3A: a 8. holmi után a hátsó sövényben kinyílik a holdkapu; előtte semmi sem jelzi) ═════
   Éjszakai, kékes-ezüst; ugyanaz a 8 holmi más színben, méretben, tükörben, más helyen, másképp rendezve (nem új rajz).
   Jobbra a visszakapu: onnan jön be az unikornis (kint), és arra megy a hosszú úton. */
function bkHoldHatter(v) {
  var s = BK_CSS + BK_DEFS;
  s += '<rect width="1200" height="560" fill="url(#bk-holdeg)"/>' + bkCsillagok(90, 0, 1200, 0, 240);
  s += '<circle class="bk-ragyog" cx="170" cy="96" r="70" fill="#cfdcff" opacity=".35" filter="url(#bk-elmos)"/><circle cx="170" cy="96" r="46" fill="#eef3ff"/><circle cx="156" cy="86" r="8" fill="#dfe6fa"/><circle cx="184" cy="110" r="6" fill="#dfe6fa"/>';
  s += '<path d="M0,252 H1200 V340 H0 Z" fill="#1f3a40"/>' + bkPupok(0, 1200, 250, 30, "#1f3a40") + bkPupok(10, 1200, 264, 19, "#2c4c52");
  /* a visszakapu jobbra: nyitott holdkapu, mögötte az első kert alkonya */
  s += '<path d="M1060,340 V266 A44,44 0 0 1 1148,266 V340 Z" fill="url(#bk-eg)"/><circle class="bk-ragyog" cx="1104" cy="290" r="48" fill="#cfdcff" opacity=".35" filter="url(#bk-elmos)"/>' +
    '<path d="M1060,340 V266 A44,44 0 0 1 1148,266 V340" fill="none" stroke="#cfdcff" stroke-width="5"/><path d="M1112,238 a14,14 0 1 0 12,22 a11,11 0 1 1 -12,-22 z" fill="#eef3ff"/>';
  s += '<path d="M0,334 Q600,318 1200,334 V560 H0 Z" fill="url(#bk-holdgyep)"/>';
  [[60, 352, 20], [150, 380, 24], [270, 402, 26], [400, 418, 28], [540, 426, 28], [960, 400, 26], [1060, 378, 24]].forEach(function (p) {
    s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + p[2] + '" ry="' + (p[2] * .36).toFixed(1) + '" fill="#9aa8c8" stroke="#5e6a90" stroke-width="2"/>'; });
  [[330, 262], [700, 258], [860, 266]].forEach(function (p) { s += bkLampas(p[0], p[1], "#cfe0ff"); });
  [[40, 380], [470, 344], [980, 344], [1180, 390], [620, 540]].forEach(function (p) { s += bkGomba(p[0], p[1]); });
  s += bkMoha(760, 470, ["#8fa8c8", "#4a5e88", "#b8c8e8"]);   /* ezüst moha a fekhely */
  s += bkSzentjanos([[110, 300], [300, 250], [520, 290], [660, 240], [840, 300], [1000, 250], [240, 480], [900, 520], [1120, 450]]);
  return s;
}
var BK_HOLD_T = [
  bkHolmiTargy(0, 196, 356, [310, 392], [[-34, 6, .55], [12, 0, .8], [52, 10, .45]], "bk-kek"),   /* kék lámpás-gombák hármasban */
  bkHolmiTargy(1, 330, 486, [450, 392], [[-26, -8, .82], [22, 6, .95]]),                          /* két rózsaív egymás után = alagút */
  bkHolmiTargy(2, 902, 354, [800, 392], [[0, 0, .7]], "bk-ezust"),                                /* ezüst kút, kisebb */
  bkHolmiTargy(3, 1000, 484, [890, 392], [[0, 0, 1.25]], "bk-viola"),                             /* nagy, lila csillagitató */
  bkHolmiTargy(4, 160, 494, [270, 392], [[0, 0, 1.3, 1]], "bk-viola"),                            /* nagyobb, tükrözött, lila pad */
  bkHolmiTargy(5, 720, 354, [620, 392], [[0, 0, .8]], "bk-kek"),                                  /* kisebb, kék tündérház */
  bkHolmiTargy(6, 560, 496, [660, 392], [[0, 0, 1, 1]], "bk-ezust"),                              /* tükrözött, ezüst virágszekér */
  bkHolmiTargy(7, 1112, 486, [1010, 392], [[0, 0, 1.2]], "bk-kek")                                /* nagyobb, kék hinta */
];

BELSO.bokroskert = bkSzoba({
  nev: "Bokros kert",
  fal: "#4a3d7a", padlo: "#46705a",
  hideg: ["#1e1840", 0.22], meleg: ["#ffcf80", 0.08],   /* a kert a bogyók érésével világosodik (folyamatos, nem megszámolható) */
  hatter: bkHatter,
  ajto: [178, 392], kint: [70, 384],   /* a kapu-ívből jön; a hosszú úton arra ki, az utcára */
  lampa: [720, 290], feny: { x: 720, y: 300, r: 300, sk: 0.25 },
  bokor: [720, 362, 1.1],
  fekhely: { x: 640, y: 466 },
  darabTargyak: BK_KERT_T,
  /* 3A: a 8. holmi után a hátsó sövényben (eddig sűrű bokor) kinyílik a holdkapu */
  ajto2: { x: 556, y: 296, felirat: "Kinyílt a holdkapu!", rajz: function () {
    return '<circle class="bk-ragyog" cx="556" cy="300" r="56" fill="#cfdcff" opacity=".45" filter="url(#bk-elmos)"/>' +
      '<path d="M514,342 V282 A42,42 0 0 1 598,282 V342 Z" fill="url(#bk-holdeg)"/><path d="M514,342 V282 A42,42 0 0 1 598,282 V342" fill="none" stroke="#cfdcff" stroke-width="5"/>' +
      '<path d="M566,262 a14,14 0 1 0 12,22 a11,11 0 1 1 -12,-22 z" fill="#eef3ff"/>' + bkCsillagok(6, 524, 590, 290, 336) +
      '<path d="M514,296 c-12,-8 -22,4 -32,-4 M598,296 c12,-8 22,4 32,-4 M514,322 c-14,2 -20,12 -34,8 M598,322 c14,2 20,12 34,8" stroke="#3d6a50" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<path d="M500,342 L470,372 L642,372 L612,342 Z" fill="#cfdcff" opacity=".22"/>'; } },
  szobak: [bkSzoba({
    nev: "Holdkert",
    fal: "#1c2552", padlo: "#2c4660",
    hideg: ["#0e1430", 0.25], meleg: ["#cfdcff", 0.08],
    hatter: bkHoldHatter,
    ajto: [1030, 392], kint: [1104, 380],
    lampa: [470, 290], feny: { x: 470, y: 300, r: 300, sk: 0.25 },
    bokor: [470, 362, 1.0],
    fekhely: { x: 760, y: 468 },
    darabTargyak: BK_HOLD_T
  })]
});
blSzobak("bokroskert");
