/* ============ 10e3) 🎁 KARÁCSONYI AJÁNDÉKDOBOZ (terv/karacsonyi-ajandekdoboz-tervlap.html, jóváhagyva 2026-12-19) ============
   Egy doboz mindkét fodrászatban: egy koppintás = az ünnepi külső felkerül, még egy = lekerül, akárhányszor.
   Sima unikornis: „Csengőszó”; varázsalak: „Hókristály”. Nem áru: nincs a polcokon, a ruhatárban (van) és a naplóban.
   Adat (lovanként, alakonként): P().karacsony = { szolt: 1, regi | fantasy: { kin: {szor, frizura, lakk, festek}, olt: {hely: id} } }
     — a fel nem vett dobozé hiányzik; ami benne van, az az ELŐZŐ külső. Levételkor részenként csak az áll vissza, ami még az
     ünnepi: amit a gyerek közben maga cserélt, az marad. A szárny, a szárnyfesték és a szemszín érintetlen.
   KARACSONY_KINT = 0: a doboz eltűnik mindenkinél, akin nincs rajta (akin rajta van, még le tudja venni). */
var KARACSONY_KINT = 1;

/* ── a rajzok (a jóváhagyott képterv, változatlanul) ── */
var KAR = { piros:"#e5304a", sotet:"#a81c36", zold:"#23a566", arany:"#ffd24d", prem:"#fffaf0", k:"#222" };
var KAR_EGO = ["#ffd24d","#ff5fa8","#3fc3ff","#7be06a","#ff8a3c","#b07bff"];
function karF(n){ return +(+n).toFixed(1); }
/* színes égősor egy harmadfokú görbe mentén */
function karEgok(p, n, r, drot){
  var d="M"+p[0]+" C"+p[1]+" "+p[2]+" "+p[3], s='<path d="'+d+'" fill="none" stroke="'+(drot||"#1d6b45")+'" stroke-width="2"/>';
  for(var i=0;i<n;i++){ var t=(i+.5)/n, q=salPt(p,t), c=KAR_EGO[i%6];
    s+='<g transform="translate('+karF(q[0])+' '+karF(q[1])+')"><circle class="kar-feny" style="animation-delay:'+(i%3)*.45+'s" cy="'+karF(r*1.1)+'" r="'+karF(r*2)+'" fill="'+c+'" opacity=".38"/>'+
       '<rect x="-1.6" y="-1.6" width="3.2" height="3.2" fill="#1d6b45"/><path d="M0 '+karF(r*2.5)+' C'+karF(-r*1.35)+' '+karF(r*1.3)+' '+karF(-r)+' 1 0 1 C'+karF(r)+' 1 '+karF(r*1.35)+' '+karF(r*1.3)+' 0 '+karF(r*2.5)+' Z" fill="'+c+'" stroke="#222" stroke-width="1"/><circle cx="'+karF(-r*.3)+'" cy="'+karF(r)+'" r="'+karF(r*.28)+'" fill="#fff"/></g>'; }
  return s;
}
/* prémszegély pontok mentén (egybefüggő körvonallal) */
function karPrem(pts, r){
  function kor(R,f){ return '<g fill="'+f+'" stroke="none">'+pts.map(function(q,i){ return '<circle cx="'+karF(q[0])+'" cy="'+karF(q[1])+'" r="'+karF(R*(i%2?1:.9))+'"/>'; }).join("")+'</g>'; }
  return kor(r+1.5,"#222")+kor(r,KAR.prem)+'<g fill="none" stroke="#dccdbd" stroke-width="1" stroke-linecap="round">'+pts.map(function(q,i){ return i%2?'<path d="M'+karF(q[0]-r*.4)+' '+karF(q[1]+r*.35)+' q'+karF(r*.4)+' '+karF(r*.3)+' '+karF(r*.8)+' 0"/>':""; }).join("")+'</g>';
}
function karIv(a,c,b,n){ var o=[]; for(var i=0;i<=n;i++){ var t=i/n,u=1-t; o.push([u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]]); } return o; }
function karCsengo(x,y,s){ return '<g transform="translate('+x+' '+y+') scale('+s+')"><circle r="7" fill="#ffd24d" stroke="#222" stroke-width="1.6"/><path d="M-6.4 1.2 H6.4" stroke="#a8741a" stroke-width="1.6"/><path d="M0 2.4 V6" stroke="#222" stroke-width="2" stroke-linecap="round"/><circle cx="-2.4" cy="-2.8" r="1.7" fill="#fff8cf"/></g>'; }
function karPehely(x,y,r,c,w){ var s=""; for(var i=0;i<6;i++){ s+='<path transform="rotate('+i*60+')" d="M0 0 V'+karF(-r)+' M0 '+karF(-r*.6)+' l'+karF(-r*.3)+' '+karF(-r*.28)+' M0 '+karF(-r*.6)+' l'+karF(r*.3)+' '+karF(-r*.28)+'"/>'; } return '<g transform="translate('+x+' '+y+')" fill="none" stroke="'+c+'" stroke-width="'+(w||1.6)+'" stroke-linecap="round">'+s+'</g>'; }

/* ── CSENGŐSZÓ (sima unikornis) ── */
function karSapka(tukor){   /* mikulássapka: a fejtetőn ül, a szarv előtte kinő */
  return '<g stroke="#222" stroke-width="1.6" stroke-linejoin="round">'+
    '<path d="M254 86 C250 62 250 44 262 34 C250 32 238 36 231 50 C228 57 227 64 228 70 C233 62 240 59 245 61 C247 70 249 78 251 88 Z" fill="'+KAR.piros+'"/>'+
    '<path d="M252 86 C248 62 250 44 262 34 C268 44 270 56 273 66 C286 63 297 67 305 76 Q280 70 252 86 Z" fill="'+KAR.piros+'"/></g>'+
    '<path d="M257 76 C254 62 256 50 261 43" fill="none" stroke="#ff8d9c" stroke-width="3" stroke-linecap="round"/>'+
    karPrem(karIv([252,88],[276,68],[311,76],9),5.6)+
    '<circle cx="230" cy="74" r="8.5" fill="'+KAR.prem+'" stroke="#222" stroke-width="1.6"/><path d="M226 76 q3 3 7 1" fill="none" stroke="#dccdbd" stroke-width="1.2"/>';
}
EGI_RUHA["kar-fej"]=karSapka();
/* a szarv a sapka elé kerül: a lyukon kinő (az alaprajz szarva fölé rajzolva) */
EGI_RUHA["kar-hat"]='<g stroke="#222" stroke-width="1.6" stroke-linejoin="round"><path d="M100 121 C112 110 140 103.5 172 103.5 C196 103.5 214 106.5 231 114 L218 160 L202 196 Q152 212 104 200 Z" fill="'+KAR.piros+'"/></g>'+
  '<path d="M103 186 Q152 199 206 184" fill="none" stroke="'+KAR.zold+'" stroke-width="7"/><path d="M103 181 Q152 194 207 179" fill="none" stroke="'+KAR.arany+'" stroke-width="2"/>'+
  karPehely(122,134,9,"#fff",2)+karPehely(192,170,8,"#fff",1.8)+karPehely(140,172,6,"#ffe9ee",1.5)+csillagSVG(160,128,6,KAR.arany)+csillagSVG(206,132,5,KAR.arany)+
  karEgok([[99,138],[128,172],[176,168],[226,134]],9,3.6)+
  karPrem(karIv([204,197],[152,214],[102,201],13),5.6);
EGI_RUHA["kar-nyak"]="";
var KAR_SAL=[KAR.piros,KAR.prem,KAR.zold,KAR.prem];
NYAK_ALATT["kar-nyak"]={
  oldal: salCsik([[258,192],[254,206],[250,220],[240,238]],7.5,KAR_SAL,5,{rojt:4})+salCsik([[212,132],[226,172],[252,190],[282,178]],10.5,KAR_SAL,9)+salCsik([[266,192],[270,208],[268,222],[262,236]],7.5,KAR_SAL,5,{rojt:4,eltol:2})+salCsomo(263,190,9,8,KAR.piros)+karCsengo(263,201,.95),
  elol: salCsik([[166,150],[158,166],[160,180],[150,198]],6.5,KAR_SAL,5,{rojt:4})+salCsik([[144,120],[152,160],[228,160],[236,120]],10,KAR_SAL,9)+salCsik([[174,152],[176,168],[172,184],[176,200]],6.5,KAR_SAL,5,{rojt:4,eltol:2})+salCsomo(169,149,9,8,KAR.piros)+karCsengo(190,158,1.1),
  hatul: salCsik([[144,118],[152,156],[228,156],[236,118]],10,KAR_SAL,9)
};
function karCsere(s,t){ Object.keys(t).forEach(function(k){ s=s.split(k).join(t[k]); }); return s; }
var KAR_MASNI={"#ee8fb5":"#1f9459","#f6a5c0":KAR.piros,"#e57aa6":KAR.sotet,"#e88bb4":KAR.arany,"#c9679a":"#a8741a"};
EGI_RUHA["kar-farok"]=karCsere(FAROK_DISZ["farok-a"],KAR_MASNI)+karCsengo(63,202,1.15);
function karLabSVG(L) {   /* csengős bokapánt (a renderer.js labDiszSVG hívja) */
  var y=L[2][1]-PATA_MAG-11, z=labSzel(L,y+4), x1=z[0]-2.5, x2=z[1]+2.5, cx=(x1+x2)/2;
  return '<rect x="'+karF(x1)+'" y="'+karF(y)+'" width="'+karF(x2-x1)+'" height="9" rx="3.5" fill="'+KAR.piros+'"/><path d="M'+karF(x1+2)+' '+karF(y)+' H'+karF(x2-2)+'" stroke="'+KAR.prem+'" stroke-width="3.6" stroke-linecap="round"/>'+karCsengo(karF(cx),karF(y+9),.62);
}

(function(){
  var H={"#f9c9dc":KAR.piros,"#d9c4f0":KAR.prem,"#e79bbb":KAR.arany,'fill="#fff"':'fill="'+KAR.arany+'"'};
  var sap='<g stroke="#222" stroke-width="1.6" stroke-linejoin="round"><path d="M156 68 C158 44 172 30 196 26 C222 22 240 36 240 58 C234 52 228 50 222 52 L226 68 Q190 46 156 68 Z" fill="'+KAR.piros+'"/></g>'+karPrem(karIv([153,72],[190,40],[227,72],10),5.8)+'<circle cx="240" cy="62" r="8.5" fill="'+KAR.prem+'" stroke="#222" stroke-width="1.6"/>';
  NEZET_DISZ.elol["kar-fej"]={veg:sap}; NEZET_DISZ.hatul["kar-fej"]={veg:sap};
  NEZET_DISZ.elol["kar-hat"]={test:karCsere(NEZET_DISZ.elol["hat-a"].test,H)};
  NEZET_DISZ.hatul["kar-hat"]={test:karCsere(NEZET_DISZ.hatul["hat-a"].test,H)+karEgok([[120,158],[150,192],[230,192],[260,158]],9,3.8)};
  NEZET_DISZ.hatul["kar-farok"]={farok:'<g transform="translate(127 54)">'+EGI_RUHA["kar-farok"]+'</g>'}; NEZET_DISZ.elol["kar-farok"]={};
  ["elol","hatul"].forEach(function(nz){ function par(p){ return NEZET_LABAK[p].map(function(L){ return labDiszSVG("kar-lab",L); }).join(""); }
    NEZET_DISZ[nz]["kar-lab"]={labH:'<g stroke="#222" stroke-width="1.5" opacity=".7">'+par("hatso")+'</g>',labE:'<g stroke="#222" stroke-width="1.5">'+par("elso")+'</g>'}; });
})();

/* ── HÓKRISTÁLY (varázsalak) ── */
/* csak a dobozban élő színek: a polcokra nem kerülnek (nincsenek a FESTEKEK / SZORFESTEKEK sorában) */
FESTEK_BY["kar-piros"]={id:"kar-piros",nev:"",em:"",ar:0,csik:["#ff9aa6",.7],fenyp:"#ffe9b0",minta:function(p){return festekCsillagMinta(p,"#e0263f","#ffd24d","#f04458");}};
FESTEK_BY["kar-fenyo"]={id:"kar-fenyo",nev:"",em:"",ar:0,csik:["#7fe0a0",.6],fenyp:"#d8ffe2",minta:function(p){return '<pattern id="'+p+'" patternUnits="userSpaceOnUse" width="30" height="30"><rect width="30" height="30" fill="#178a50"/><path d="M0 8 L8 0 M0 23 L23 0 M7 30 L30 7 M22 30 L30 22" stroke="#2fb56f" stroke-width="3"/></pattern>';}};
SZOR_BY["kar-ho"]={id:"kar-ho",nev:"",em:"",ar:0,test:"#fff8ee",has:"#ffffff",illik:[]};
function karKristaly(x,y,r){   /* fehér hókristály: sötét körvonal + fehér ágak, arany közép */
  return karPehely(x,y,r,"#222",karF(r*.2+2.6))+karPehely(x,y,r,"#fff",karF(r*.2+.5))+'<circle cx="'+x+'" cy="'+y+'" r="'+karF(r*.17)+'" fill="#ffd24d" stroke="#222" stroke-width=".8"/>';
}
function karGomb(x,y,r,c){ return '<g transform="translate('+x+' '+y+')"><path d="M0 '+karF(-r-5)+' V'+karF(-r)+'" stroke="#222" stroke-width="1.2"/><circle r="'+r+'" fill="'+c+'" stroke="#222" stroke-width="1.4"/><rect x="-2" y="'+karF(-r-2)+'" width="4" height="3" fill="#ffd24d" stroke="#222" stroke-width=".8"/><path d="M'+karF(-r*.8)+' '+karF(r*.2)+' Q0 '+karF(r*.7)+' '+karF(r*.8)+' '+karF(r*.2)+'" fill="none" stroke="#fff" stroke-width="1.2" opacity=".85"/><circle cx="'+karF(-r*.35)+'" cy="'+karF(-r*.35)+'" r="'+karF(r*.24)+'" fill="#fff"/></g>'; }
function karFenyo(pts){   /* fenyőfüzér pontok mentén */
  var t="",v=""; pts.forEach(function(q){ [-70,-35,0,35,70,110,180,250].forEach(function(f){ var a=f*Math.PI/180, x=karF(q[0]+Math.sin(a)*7.5), y=karF(q[1]-Math.cos(a)*7.5); t+="M"+karF(q[0])+" "+karF(q[1])+"L"+x+" "+y; }); });
  return '<g fill="none" stroke-linecap="round"><path d="'+t+'" stroke="#222" stroke-width="5"/><path d="'+t+'" stroke="#1f9a58" stroke-width="2.8"/></g>';
}
/* a varázsalak Mikulássapkája: a karimája a fenyőkoszorú */
var KAR_VSAPKA='<g stroke="#222" stroke-width="2" stroke-linejoin="round"><path d="M258 64 C250 42 252 22 266 10 C248 8 230 16 222 32 C219 38 218 44 219 50 C226 42 234 39 241 41 C246 50 250 58 254 68 Z" fill="#e5304a"/><path d="M258 64 C250 42 252 22 266 10 C280 18 290 32 296 48 Q274 50 258 64 Z" fill="#e5304a"/></g><path d="M262 52 C257 38 259 26 266 18" fill="none" stroke="#ff8d9c" stroke-width="3" stroke-linecap="round"/><circle cx="219" cy="54" r="8" fill="#fffaf0" stroke="#222" stroke-width="1.8"/>';
var KAR_VSAPKA_NZ='<g stroke="#222" stroke-width="2" stroke-linejoin="round"><path d="M165 58 C166 34 180 18 202 16 C226 15 240 30 239 50 C233 44 226 42 219 44 L216 58 Q190 40 165 58 Z" fill="#e5304a"/></g><path d="M175 42 C179 32 187 26 197 24" fill="none" stroke="#ff8d9c" stroke-width="3" stroke-linecap="round"/><circle cx="239" cy="55" r="8" fill="#fffaf0" stroke="#222" stroke-width="1.8"/>';
function karSor(pts,r){ var C=["#e5304a","#ffd24d","#3fb6ff","#ff6fb5"]; return pts.map(function(q,i){ return karGomb(karF(q[0]),karF(q[1]),r,C[i%4]); }).join(""); }
var KAR_GRAD='<linearGradient id="UFXkar" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#23b36c"/><stop offset="1" stop-color="#0d7a48"/></linearGradient>';
var KAR_KOPENY_D="M134 102 C148 100 158 107 168 112 C182 118 198 121 218 114 L226 178 Q176 206 122 190 Z";
/* a varázsalak öt holmija, nézetenként; a fantasy.js és a fantasy-holmik.js a karUf-fal kéri a helyére */
var KAR_UF={
  hat:{ OLDAL:'<g class="fh-hat">'+karSor([[136,206],[158,210],[180,208],[202,201]],5.4)+KAR_GRAD+'<path d="'+KAR_KOPENY_D+'" fill="url(#UFXkar)" stroke="#222" stroke-width="2.4"/>'+
      '<path d="M126 176 Q176 192 224 165" fill="none" stroke="#e5304a" stroke-width="7"/><path d="M127 170.5 Q176 186 223 159 M125 181 Q176 197 225 171" fill="none" stroke="#ffd24d" stroke-width="1.8"/>'+
      karKristaly(160,146,17)+ufhCsillag(138,122,5)+ufhCsillag(188,134,5)+ufhCsillag(142,164,3.6)+ufhCsillag(207,132,4)+ufhCsillag(190,160,4)+
      karPrem(karIv([226,179],[176,207],[121,191],13),5.4)+'</g>',
    ELOL:'<g class="fh-hat">'+KAR_GRAD+ufhTukor('<path d="M153 138 C142 140 134 152 131 186 L154 190 L157 166 Z" fill="url(#UFXkar)" stroke="#222" stroke-width="2"/>'+ufhCsillag(144,162,4)+karPrem([[131,188],[137,191],[143,192],[149,192],[154,191]],4.2))+'</g>',
    HATUL:'<g class="fh-hat">'+KAR_GRAD+karSor([[136,206],[158,212],[222,212],[244,206]],5.4)+'<path d="M140 122 Q190 100 240 122 C254 138 258 160 260 186 Q190 212 120 186 C122 160 126 138 140 122 Z" fill="url(#UFXkar)" stroke="#222" stroke-width="2.4"/>'+karKristaly(148,158,14)+karKristaly(232,158,14)+ufhCsillag(152,132,4.4)+ufhCsillag(228,132,4.4)+karPrem(karIv([120,187],[190,213],[260,187],15),5.4)+'</g>' },
  fej:{ OLDAL:'<g class="fh-fej">'+KAR_VSAPKA+karFenyo(karIv([264,64],[280,52],[304,47],6))+'<circle cx="271" cy="57" r="3" fill="#ffd24d" stroke="#222" stroke-width="1"/><circle cx="303" cy="44" r="3" fill="#3fb6ff" stroke="#222" stroke-width="1"/>'+karKristaly(286,52,11)+'</g>',
    ELOL:'<g class="fh-fej">'+KAR_VSAPKA_NZ+karFenyo(karIv([166,58],[190,42],[214,58],7))+'<circle cx="177" cy="50" r="3" fill="#ffd24d" stroke="#222" stroke-width="1"/><circle cx="203" cy="50" r="3" fill="#3fb6ff" stroke="#222" stroke-width="1"/>'+karKristaly(167,57,9)+karKristaly(213,57,9)+ufhCsillag(190,50,6)+'</g>',
    HATUL:KAR_VSAPKA_NZ+karFenyo(karIv([168,54],[190,42],[212,54],7))+karKristaly(190,49,9) },
  nyak:{ OLDAL:'<g class="fh-nyak">'+salCsik([[229,98],[240,122],[254,124],[267,112]],4.6,["#e5304a"],1)+karCsengo(259,124,1.5)+'</g>', ELOL:'<g class="fh-nyak">'+salCsik([[156,118],[172,160],[208,160],[224,118]],4.6,["#e5304a"],1)+karCsengo(190,157,1.6)+'</g>', HATUL:salCsik([[163,104],[176,120],[204,120],[217,104]],4.6,["#e5304a"],1) },
  farok:{ OLDAL:'<g class="fh-farok">'+karEgok([[66,168],[34,196],[66,222],[38,254]],7,3.6,"#ffe9a0")+karGomb(40,206,5,"#e5304a")+karGomb(62,236,5,"#3fb6ff")+karGomb(30,240,5,"#ffd24d")+'<g transform="translate(72 160)">'+csillagSVG(0,0,15,"#222")+csillagSVG(0,0,12.5,KAR.arany)+'</g></g>',
    HATUL:'<g class="fh-farok">'+karEgok([[190,146],[166,182],[214,214],[184,256]],8,3.6,"#ffe9a0")+karGomb(178,204,5,"#e5304a")+karGomb(203,226,5,"#3fb6ff")+csillagSVG(190,140,15,"#222")+csillagSVG(190,140,12.5,KAR.arany)+'</g>' }
};
/* viselt-e, és ha igen, a rajza; a lábé a csillagszalag piros párja */
function karUf(on, hely, nezet) { return on["kar-ff-" + hely] ? KAR_UF[hely][nezet] : ""; }
function karUfLab(on, szalag) { return on["kar-ff-lab"] ? karCsere(szalag(), { "#a9d6f7": "#e5304a", "1.3": "2.4" }) : ""; }
var KAR_HOLMI = {}; ["fej", "nyak", "hat", "lab", "farok"].forEach(function (h) { KAR_HOLMI["kar-ff-" + h] = { id: "kar-ff-" + h, hely: h, nev: "", ar: 0 }; });

/* a két szett tartalma */
var KAR_SZETT={
  regi:{ nev:"Csengőszó", kinezet:{szor:"menta",frizura:"gondor",festek:{soreny:"nyaloka",farok:"szivarvany",tincs:"nyaloka"},lakk:["arany","nyaloka","tengerkek","szivarvany"]}, olt:{fej:"kar-fej",nyak:"kar-nyak",hat:"kar-hat",lab:"kar-lab",farok:"kar-farok"} },
  fantasy:{ nev:"Hókristály", kinezet:{szor:"kar-ho",frizura:"gondor",festek:{soreny:"kar-piros",farok:"kar-fenyo",tincs:"kar-piros",boka:"holdezust"},lakk:["eper","zold","eper","zold"]}, olt:{fej:"kar-ff-fej",nyak:"kar-ff-nyak",hat:"kar-ff-hat",lab:"kar-ff-lab",farok:"kar-ff-farok"} }
};
/* 🎁 a doboz; talppont (0,0), 44 széles */
function karDoboz(varazs, nyitva){
  var a=varazs?"#1f9a58":KAR.piros, b=varazs?"#0d6a3e":KAR.sotet, sz=KAR.arany, m=varazs?KAR.piros:KAR.zold;
  var masni='<path d="M0 -38 C-6 -52 -20 -50 -17 -41 C-15 -36 -6 -36 0 -38 C6 -52 20 -50 17 -41 C15 -36 6 -36 0 -38 Z" fill="'+m+'" stroke="#222" stroke-width="1.5" stroke-linejoin="round"/><circle cy="-39" r="3.4" fill="'+sz+'" stroke="#222" stroke-width="1.2"/>';
  var teto='<rect x="-23" y="-38" width="46" height="11" rx="2.5" fill="'+a+'" stroke="#222" stroke-width="1.8"/><rect x="-5" y="-38" width="10" height="11" fill="'+sz+'" stroke="#222" stroke-width="1"/>'+masni;
  var test='<rect x="-20" y="-28" width="40" height="28" rx="2.5" fill="'+a+'" stroke="#222" stroke-width="1.8"/><path d="M13 -27 H19 V-1 H13 Z" fill="'+b+'" opacity=".5"/><rect x="-5" y="-28" width="10" height="28" fill="'+sz+'" stroke="#222" stroke-width="1"/>'+(varazs?csillagSVG(-12,-13,3.6,"#fff")+csillagSVG(13,-16,3,"#fff"):'<g fill="#fff"><circle cx="-13" cy="-18" r="2"/><circle cx="-11" cy="-8" r="2"/><circle cx="13" cy="-19" r="2"/><circle cx="11" cy="-9" r="2"/></g>');
  return '<ellipse cx="0" cy="0" rx="25" ry="4" fill="#3c3c28" opacity=".2"/>'+(nyitva?'<path d="M-18 -28 L-28 -62 H28 L18 -28 Z" fill="'+sz+'" opacity=".28"/><g transform="translate(-21 -32) rotate(-38) translate(21 32)">'+teto+'</g><ellipse cx="0" cy="-28" rx="20" ry="4" fill="#3a2270"/>'+test+csillagSVG(-9,-42,4,"#fff6a8")+csillagSVG(8,-50,3.4,"#ffb3dc")+csillagSVG(1,-35,3,"#bff1ff"):'<g class="kar-ring">'+test+teto+'</g>');
}

/* ── FEL ÉS LE ── */
function karAlak() { return SZALON_F ? "fantasy" : "regi"; }
function karTar() { var p = P(); if (!p.karacsony || typeof p.karacsony !== "object") p.karacsony = {}; return p.karacsony; }
function karRajta(alak) { return !!karTar()[alak]; }
function karDobozVan(alak) { return !!KARACSONY_KINT || karRajta(alak); }
function karUnnepi(id) { return /^kar-/.test(id || ""); }
var KAR_KIN = ["szor", "frizura"], KAR_FESTEK = ["soreny", "farok", "tincs", "boka"], KAR_HELYEK = ["fej", "nyak", "hat", "lab", "farok"];
function karFel(alak, kin, olt) {
  var sz = KAR_SZETT[alak], e = { kin: { festek: {}, lakk: [] }, olt: {} };
  if (!kin.festek) kin.festek = {};
  if (!Array.isArray(kin.lakk)) kin.lakk = [null, null, null, null];
  KAR_KIN.forEach(function (k) { e.kin[k] = kin[k] || null; kin[k] = sz.kinezet[k]; });
  KAR_FESTEK.forEach(function (k) { if (!sz.kinezet.festek[k]) return; e.kin.festek[k] = kin.festek[k] || null; kin.festek[k] = sz.kinezet.festek[k]; });
  sz.kinezet.lakk.forEach(function (l, i) { e.kin.lakk[i] = kin.lakk[i] || null; kin.lakk[i] = l; });
  KAR_HELYEK.forEach(function (h) { e.olt[h] = olt[h] || null; olt[h] = sz.olt[h]; });
  karTar()[alak] = e;
}
function karLe(alak, kin, olt) {
  var sz = KAR_SZETT[alak], e = karTar()[alak], ek = e.kin || {}, ef = ek.festek || {}, el = ek.lakk || [], eo = e.olt || {};
  KAR_KIN.forEach(function (k) { if (kin[k] !== sz.kinezet[k]) return; if (ek[k] || k === "szor") kin[k] = ek[k] || null; else delete kin[k]; });   /* a sosem állított frizura a ló saját alapja marad */
  KAR_FESTEK.forEach(function (k) { if (sz.kinezet.festek[k] && kin.festek && kin.festek[k] === sz.kinezet.festek[k]) kin.festek[k] = ef[k] || null; });
  sz.kinezet.lakk.forEach(function (l, i) { if (kin.lakk && kin.lakk[i] === l) kin.lakk[i] = el[i] || null; });
  KAR_HELYEK.forEach(function (h) { if (olt[h] === sz.olt[h]) olt[h] = eo[h] && olt.van && olt.van[eo[h]] ? eo[h] : null; });   /* a közben kölcsönadott holmi nem jön vissza */
  delete karTar()[alak];
}
/* koppintás a dobozra */
var KAR_PUKK = false;
function karKoppint() {
  if (SZALON_ZAR) return;
  var alak = karAlak(), kin = szalonKin(), olt = SZALON_F ? ufOlt() : P().oltozet, le = karRajta(alak);
  szalonProbaVege(); SZALON_DLG = null; SZALON_ECSET = null; SZALON_LAKK = null; SZALON_SZOR = null;   /* üres kézzel, hogy a következő koppintás ne fessen */
  if (le) { karLe(alak, kin, olt); hangGomb(); } else { karFel(alak, kin, olt); hangCsilla(); hangJo(); }
  karTar().szolt = 1;   /* már megtalálta: a kissárkánynak nem kell szólnia */
  ment(); KAR_PUKK = true;
  szalonMond(le ? "Visszatettem a dobozba. Bármikor felveheted!" : SZALON_F ? "Kész a karácsonyi varázslat!" : "Csupa csengő és fény vagy!");
  renderSzalon(); KAR_PUKK = false;
}
/* a doboz a fodrászat képében, a csillagos szőnyeg szélén (a szalonSVG hívja) */
function karSzalonSVG() {
  var alak = karAlak(); if (!karDobozVan(alak)) return "";
  var s = '<g id="kar-doboz" role="button" aria-label="Karácsonyi ajándékdoboz" transform="translate(280,236) scale(.8)"><rect x="-30" y="-58" width="62" height="64" fill="transparent"/>' + karDoboz(SZALON_F, karRajta(alak)) + '</g>';
  if (KAR_PUKK) s += '<g transform="translate(208,160)" pointer-events="none"><g class="kar-pukk">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) {
    var a = i * Math.PI / 5; return csillagSVG(Math.cos(a) * 80, Math.sin(a) * 62, 7, KAR_EGO[i % 6]); }).join("") + '</g></g>';
  return s;
}

/* ── A KISSÁRKÁNY SZÓL (lovanként egyszer, ha otthon van az odúban, és a doboz elérhető) ── */
function karHol() {   /* melyik fodrászat vár: a ház id-je az utcán, vagy "" */
  if (!KARACSONY_KINT) return "";
  var t = karTar(); if (t.szolt || t.regi || t.fantasy) return "";
  if (nyitasHely("utca")) return "";
  if (ufAlak(P()) === "fantasy") return ufUtcaLatszik() ? "utca-vfodrasz" : "";
  return P().szalon.nyitva && nyitasHely("fodrasz") !== "alszik" ? "utca-fodrasz" : "";
}
var KAR_HIV = false;   /* a buborékra koppintott: az utcán a fodrászat felragyog */
function karSarkanySzol() {   /* az odú-belépés hívja (leny.js): igaz, ha most ő beszél */
  if (!karHol() || !document.querySelector("#odu-szoba #ln-fioka-poz")) return false;
  lnJelenetkor(1100, function () {
    var f = document.querySelector("#odu-szoba #ln-fioka-poz"); if (_lnFut || !f || !karHol()) return;
    karTar().szolt = 1; ment();
    lenyTusszent(f);
    buborek($("odu-szoba"), { elem: f, szoveg: "Egy ajándék vár a fodrászatban!", kep: karDoboz(ufAlak(P()) === "fantasy", false), kepVb: "-28 -54 56 60",
      koppint: function () { KAR_HIV = odavisz("utca", "odu"); } });
  });
  return true;
}
function karUtcaHiv() {   /* a renderUtca hívja */
  if (!KAR_HIV) return; KAR_HIV = false;
  var h = $(ufAlak(P()) === "fantasy" ? "utca-vfodrasz" : "utca-fodrasz"); if (h) h.classList.add("bemutat-ragyog");
}

/* ── 🎄 KARÁCSONYFA AZ ODÚBAN (képterv jóváhagyva 2026-12-20) ── az ágy bal oldalán, minden lónál, magától; a dobozzal együtt tűnik el.
   Talppont (0,0), kb. 118 széles, 225 magas. Koppintásra felragyog (a cél-réteg: odu.js ODU_CELOK „fa”). */
var KAR_FA_HELY = [-14, 456];
function karFa() {
  var s='<ellipse cx="0" cy="0" rx="50" ry="8" fill="#3b2f66" opacity=".18"/>';
  /* fa vödör piros masnival */
  s+='<rect x="-7" y="-44" width="14" height="20" fill="#8a5a3a" stroke="#222" stroke-width="2"/>'+
     '<path d="M-24 -28 H24 L19 0 H-19 Z" fill="#c98a55" stroke="#222" stroke-width="2.2" stroke-linejoin="round"/><path d="M-12 -27 L-10 -1 M0 -27 V-1 M12 -27 L10 -1" stroke="#9c6238" stroke-width="1.4"/><path d="M-23 -20 H23 L22 -13 H-22 Z" fill="#e5304a" stroke="#222" stroke-width="1.2"/>'+
     '<path d="M0 -16 C-5 -25 -16 -23 -14 -16 C-13 -11 -5 -12 0 -16 C5 -25 16 -23 14 -16 C13 -11 5 -12 0 -16 Z" fill="#ffd24d" stroke="#222" stroke-width="1.4"/>';
  /* négy ágszint, alulról felfelé */
  var SZ=[[-34,58,62,"#12804a"],[-76,49,58,"#178f53"],[-116,39,54,"#1c9d5c"],[-152,28,48,"#23ab66"]];
  SZ.forEach(function(q){ var y=q[0],w=q[1],h=q[2],n=5,d="M0 "+(y-h),i,x0=w,x1;
    d+=" Q"+w*.28+" "+(y-h*.42)+" "+w+" "+(y-4);
    for(i=1;i<=n;i++){ x1=w-2*w*i/n; d+=" Q"+((x0+x1)/2)+" "+(y+13)+" "+x1+" "+(y+(i===n?-4:1)); x0=x1; }
    d+=" Q"+(-w*.28)+" "+(y-h*.42)+" 0 "+(y-h)+" Z";
    s+='<path d="'+d+'" fill="'+q[3]+'" stroke="#222" stroke-width="2.4" stroke-linejoin="round"/>'+
       '<path d="M'+(-w*.5)+' '+(y-9)+' q7 5 13 -1 M'+(-w*.1)+' '+(y-14)+' q7 5 13 -1 M'+(w*.34)+' '+(y-9)+' q6 5 12 -1" fill="none" stroke="#5fd495" stroke-width="2" stroke-linecap="round"/>'+
       '<g fill="#fff" stroke="#cfe6f5" stroke-width=".8"><path d="M'+(-w)+' '+(y-4)+' q6 -8 15 -11 q2 7 -3 12 q-6 5 -12 -1 Z"/><path d="M'+w+' '+(y-4)+' q-6 -8 -15 -11 q-2 7 3 12 q6 5 12 -1 Z"/></g>'; });
  /* égősorok */
  s+=karEgok([[-45,-46],[-20,-28],[22,-28],[46,-52]],7,3)+karEgok([[-38,-88],[-16,-70],[18,-70],[40,-94]],6,3)+karEgok([[-29,-128],[-12,-113],[14,-113],[30,-132]],5,2.8);
  /* gömbök, hókristályok, mézeskalács, csengő, pálcika */
  s+=karGomb(-30,-62,7,"#e5304a")+karGomb(31,-70,7,"#3fb6ff")+karGomb(2,-52,7,"#ff6fb5")+karGomb(-18,-102,6.2,"#ffd24d")+karGomb(20,-108,6.2,"#b07bff")+karGomb(-9,-146,5.6,"#3fb6ff")+karGomb(11,-158,5.4,"#e5304a")+
     karKristaly(3,-90,9)+karCsengo(0,-124,.95)+
     '<g transform="translate(-13 -38) scale(.8)"><path d="M0 -13 a5.5 5.5 0 1 1 .1 0 M-3 -3 L-11 -6 M3 -3 L11 -6 M-2 6 L-6 14 M2 6 L6 14 M0 -4 V7" stroke="#222" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M-3 -3 L-11 -6 M3 -3 L11 -6 M-2 6 L-6 14 M2 6 L6 14 M0 -4 V7" stroke="#c9803f" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="-14" r="7.5" fill="#c9803f" stroke="#222" stroke-width="1.6"/><circle cx="-2.6" cy="-15" r="1" fill="#fff"/><circle cx="2.6" cy="-15" r="1" fill="#fff"/><path d="M-3 -11.5 q3 2.6 6 0" stroke="#fff" stroke-width="1.3" fill="none"/><circle cx="0" cy="-2" r="1.2" fill="#fff"/><circle cx="0" cy="3" r="1.2" fill="#fff"/></g>'+
     '<g transform="translate(24 -38)" fill="none" stroke-linecap="round"><path d="M0 10 V-6 C0 -14 -10 -14 -10 -6" stroke="#222" stroke-width="7"/><path d="M0 10 V-6 C0 -14 -10 -14 -10 -6" stroke="#fff" stroke-width="4.4"/><path d="M0 10 V-6 C0 -14 -10 -14 -10 -6" stroke="#e5304a" stroke-width="4.4" stroke-dasharray="4 5" stroke-linecap="butt"/></g>';
  /* csúcs: ragyogó csillag */
  s+='<circle class="kar-feny" cx="0" cy="-206" r="26" fill="#ffe98a" opacity=".4"/>'+csillagSVG(0,-206,19,"#222")+csillagSVG(0,-206,16,"#ffd24d")+'<circle cx="-4" cy="-210" r="2.4" fill="#fffbe0"/>';
  return s;
}
function karFaOduSVG() { return KARACSONY_KINT ? '<g id="odu-t-fa" class="odu-targy"><g transform="translate(' + KAR_FA_HELY[0] + ',' + KAR_FA_HELY[1] + ')"><g id="kar-fa">' + karFa() + '</g></g></g>' : ""; }
var _karFaIdo = 0;
function karFaRagyog() {
  var g = $("kar-fa"); if (!g) return;
  var regi = g.querySelector(".kar-fa-cs"); if (regi) regi.parentNode.removeChild(regi);
  g.classList.remove("ragyog"); void g.getBoundingClientRect(); g.classList.add("ragyog");
  var cs = document.createElementNS("http://www.w3.org/2000/svg", "g");
  cs.setAttribute("class", "kar-fa-cs"); cs.setAttribute("pointer-events", "none");
  cs.innerHTML = [[-46, -60], [44, -78], [-34, -112], [36, -130], [-22, -164], [24, -176], [-52, -24], [54, -30]].map(function (q, i) {
    return '<g transform="translate(' + q[0] + ' ' + q[1] + ')"><g class="kar-fa-szikra" style="animation-delay:' + i * .09 + 's">' + csillagSVG(0, 0, 8, KAR_EGO[i % 6]) + '</g></g>'; }).join("");
  g.appendChild(cs);
  hangCsillaNagy();
  clearTimeout(_karFaIdo); _karFaIdo = setTimeout(function () { g.classList.remove("ragyog"); if (cs.parentNode) cs.parentNode.removeChild(cs); }, 2600);
}
