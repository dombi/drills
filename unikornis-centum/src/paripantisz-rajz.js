/* ============ 10d1) 🏛️ PARIPANTISZ: A RAJZ — a jóváhagyott rajzterv (terv/paripantisz-szabad-resz-rajzterv.html, 2026-12-26) darabkái ============
   Külön zárt egység: kifelé csak a PP_RAJZ látszik, és a rajz csak az első belépéskor készül el (ppRajz).
   • HELY[k]: egy épület neve, helye (x, y), mérete (s), magassága (m) a 1000 × 640-es képen; f() = az épület 8 lépése egymásra rajzolva,
     mindegyik egy <g class="ep" data-n="1…8">; elo() = ami a kész épületen folyamatosan mozog.
   • CSODA_RAJZ[id]: az unikornisok hét csodája (terv/paripantisz-het-csoda-rajzterv.html ✅), 7 lépésben, ugyanígy; a közös tér képe: ter().
   • Darabkák más épülethez is: szikla, fal, kalap, abl, lampa, futo, korallAg, boltiv, poni.
   • nev(): minden azonosító és osztálynév „pp-” előtagot kap, hogy a játék többi rajzával ne keveredjen (a stílus: style.css „🏛️ Paripantisz”). */
var PP_RAJZ = null;
function ppRajz() { return PP_RAJZ || (PP_RAJZ = ppRajzKeszit()); }
function ppRajzKeszit() {
/* ---------- segédek ---------- */
const K = "#4a3d63";  /* körvonal */
let uid = 0;
/* ---------- pónik ---------- */
function poni(o) {
  const id = "pg" + (uid++), sc = o.sc || 1;
  const L = o.lo, B = o.kabat, H = o.hi;
  const legNear = ["M26,-46 C26,-30 28,-16 28,-5 L35,-5 C35,-16 36,-30 40,-46 Z", "M-40,-48 C-44,-30 -36,-18 -38,-5 L-31,-5 C-29,-18 -28,-32 -22,-46 Z"];
  const legFar = ["M14,-46 C14,-30 16,-16 16,-5 L22,-5 C22,-16 23,-30 27,-44 Z", "M-24,-46 C-28,-30 -24,-18 -26,-5 L-20,-5 C-18,-18 -18,-32 -12,-44 Z"];
  const test = [`<ellipse cx="-4" cy="-52" rx="40" ry="17"/>`, `<ellipse cx="-30" cy="-55" rx="19" ry="18"/>`, `<ellipse cx="26" cy="-56" rx="17" ry="18"/>`,
    `<path d="M18,-62 C26,-78 34,-92 44,-102 L60,-94 C52,-84 46,-70 42,-50 Z"/>`,
    `<path d="M42,-104 C50,-112 62,-108 69,-96 C74,-88 79,-82 76,-77 C72,-72 64,-74 57,-79 C50,-85 44,-93 42,-104 Z"/>`,
    `<path d="M47,-105 C47,-112 49,-117 51,-119 C54,-114 55,-109 55,-104 Z"/>`];
  const farok = `<path d="M-46,-64 C-66,-64 -74,-42 -66,-16 C-64,-10 -58,-12 -58,-18 C-58,-36 -54,-50 -44,-56 Z"/>`;
  const pata = [[16,22],[-26,-20],[28,35],[-38,-31]].map(p => `<path d="M${p[0]-1},-6 H${p[1]+1} V0 H${p[0]-1} Z" fill="${o.pata||"#8a6f86"}"/>`).join("");
  let s = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${H}"/><stop offset=".55" stop-color="${B}"/><stop offset="1" stop-color="${L}"/></linearGradient></defs>`;
  s += `<g transform="translate(${o.x},${o.y}) scale(${o.flip?-sc:sc},${sc})">`;
  s += `<ellipse cx="0" cy="0" rx="46" ry="6" fill="#4a3d63" opacity=".12"/>`;
  /* 1. körvonal-réteg: minden rész vastagon */
  s += `<g fill="${K}" stroke="${K}" stroke-width="5" stroke-linejoin="round">${farok}${legFar.map(d=>`<path d="${d}"/>`).join("")}${test.join("")}${legNear.map(d=>`<path d="${d}"/>`).join("")}</g>`;
  /* 2. kitöltés: egybeolvad */
  s += `<g fill="${o.sorony}">${farok}</g><g fill="${L}">${legFar.map(d=>`<path d="${d}"/>`).join("")}</g>`;
  s += `<g fill="url(#${id})">${test.join("")}${legNear.map(d=>`<path d="${d}"/>`).join("")}</g>${pata}`;
  /* peremfény, izomvonal */
  s += `<path d="M-46,-68 C-24,-72 4,-70 20,-68 M46,-106 C54,-110 62,-106 66,-100" stroke="#fff" stroke-width="2.2" fill="none" opacity=".6" stroke-linecap="round"/>`;
  s += `<path d="M20,-60 C27,-52 30,-46 28,-40 M-38,-64 C-28,-62 -22,-54 -24,-46" stroke="${L}" stroke-width="1.5" fill="none" opacity=".7"/>`;
  /* sörény */
  s += `<path d="M44,-108 C34,-100 24,-86 16,-64 C24,-68 28,-72 32,-78 C32,-72 30,-66 28,-60 C38,-72 44,-86 50,-100 Z" fill="${o.sorony}" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/>`;
  s += `<path d="M48,-108 C53,-104 55,-99 52,-93 C57,-97 59,-104 54,-110 Z" fill="${o.sorony}" stroke="${K}" stroke-width="1.4"/>`;
  /* arc */
  s += o.oreg ? `<path d="M57,-97 q4,-3 8,0" stroke="#2d2440" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M57,-101 q4,-2 8,0" stroke="#fff" stroke-width="1.6" fill="none"/>`
              : `<ellipse cx="61" cy="-97" rx="3.4" ry="4" fill="#2d2440"/><circle cx="62.3" cy="-98.6" r="1.3" fill="#fff"/>`;
  s += `<path d="M72,-82 q1.5,-1.5 3,0" stroke="${K}" stroke-width="1.3" fill="none"/><path d="M69,-76 q3,1.2 5,-1" stroke="${K}" stroke-width="1.3" fill="none"/>`;
  if (o.oreg) s += `<path d="M62,-76 q1,8 6,7 q3,-3 2,-7" fill="#f4f2f7" stroke="${K}" stroke-width="1.2"/>`;
  if (o.szarv) s += `<path d="M50,-112 L57,-142 L59,-110 Z" fill="url(#gArany)" stroke="${K}" stroke-width="1.6"/><path d="M51.5,-118 l6,-2 M53,-126 l5,-2 M54.5,-134 l3.5,-1.5" stroke="${K}" stroke-width="1" opacity=".6"/>`;
  /* holmik */
  if (o.holmi === "koteny") s += `<path d="M24,-72 q12,8 24,-2" stroke="#e86f8a" stroke-width="2.4" fill="none"/><path d="M30,-66 C38,-56 38,-44 33,-36 L16,-38 C18,-48 21,-58 24,-66 Z" fill="#ffd9e2" stroke="${K}" stroke-width="1.6"/><path d="M22,-50 h10" stroke="#e86f8a" stroke-width="1.6"/>`;
  if (o.holmi === "kalap") s += `<ellipse cx="53" cy="-110" rx="12" ry="3.2" fill="#f2d27a" stroke="${K}" stroke-width="1.4"/><path d="M46,-111 C46,-122 60,-122 60,-111 Z" fill="#f2d27a" stroke="${K}" stroke-width="1.4"/><path d="M46.5,-113.5 h13" stroke="#7b5cc4" stroke-width="2.4"/>`;
  if (o.holmi === "kagylo") s += `<path d="M28,-74 Q38,-60 50,-76" stroke="#fff" stroke-width="1.6" fill="none"/><path d="M33,-62 C33,-70 45,-70 45,-62 Z" fill="url(#gKagylo)" stroke="${K}" stroke-width="1.3"/><path d="M39,-62 v-6 M36,-62 l-1.5,-5 M42,-62 l1.5,-5" stroke="${K}" stroke-width=".8"/>`;
  if (o.holmi === "sal") s += `<path d="M24,-76 Q38,-62 52,-80 L50,-72 Q38,-56 24,-68 Z" fill="#9fc7f0" stroke="${K}" stroke-width="1.5"/><path d="M30,-66 l-6,18 l7,-2 l3,-14" fill="#9fc7f0" stroke="${K}" stroke-width="1.4"/>`;
  return s + `</g>`;
}
const V = "#57305f";                       /* meleg szilva körvonal */
let mag = 7; const rnd = () => (mag = (mag * 16807) % 2147483647) / 2147483647;
const mix = (a, b, t) => "#" + [1,3,5].map(i => Math.round(parseInt(a.substr(i,2),16)*(1-t) + parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,"0")).join("");
const lg = (id, st, d = "0 0 0 1") => { const [a,b,c,e] = d.split(" "); return `<linearGradient id="${id}" x1="${a}" y1="${b}" x2="${c}" y2="${e}">${st.map(s => `<stop offset="${s[0]}" stop-color="${s[1]}" stop-opacity="${s[2] ?? 1}"/>`).join("")}</linearGradient>`; };
const rg = (id, st) => `<radialGradient id="${id}">${st.map(s => `<stop offset="${s[0]}" stop-color="${s[1]}" stop-opacity="${s[2] ?? 1}"/>`).join("")}</radialGradient>`;
const DEF = `<defs>
${lg("nEg",[[0,"#4a5ab5"],[.38,"#9a8ddd"],[.72,"#f8b3c4"],[1,"#ffe3b3"]])}
${lg("nViz",[[0,"#ffd9b5"],[.12,"#b9d3cf"],[.42,"#4fa9b9"],[1,"#1d4d80"]])}
${rg("nNap",[[0,"#fffbe0"],[.16,"#fff0b8",.95],[.45,"#ffd49a",.4],[1,"#ffc7a0",0]])}
${rg("nLamp",[[0,"#fff3b0",.95],[.35,"#ffc861",.5],[1,"#ff9d4a",0]])}
${lg("nFal",[[0,"#9a6fb4"],[.28,"#dca0b8"],[.62,"#ffdcc4"],[.9,"#fff1d6"],[1,"#f0b9a4"]],"0 0 1 0")}
${lg("nFalAlj",[[0,"#5a2f6a",.55],[.28,"#5a2f6a",0],[.75,"#5a2f6a",0],[1,"#5a2f6a",.35]])}
${lg("nBord",[[0,"#5b2c68",.0],[.7,"#5b2c68",0],[1,"#5b2c68",.4]])}
${lg("nBent",[[0,"#a4481f"],[.6,"#f39a3d"],[1,"#ffd874"]])}
${lg("nFa",[[0,"#e2a268"],[1,"#8c4f3c"]])}
${lg("nKo",[[0,"#c9a9cf"],[.5,"#8c78b0"],[1,"#3f5c8c"]])}
${lg("nKoF",[[0,"#ffb98f",.75],[1,"#ffb98f",0]],"1 0 0 0")}
${lg("nMoha",[[0,"#c9e08a"],[1,"#5da07d"]])}
${lg("nArany",[[0,"#fff3b8"],[.5,"#f0b84e"],[1,"#a7643a"]])}
${lg("nTavol",[[0,"#c9b2ec"],[1,"#f7c6d2"]])}
${lg("nFelho",[[0,"#fff4e4"],[.55,"#f7c3cf"],[1,"#c9a6dc",0]])}
${lg("nKeve",[[0,"#fff3c4",.5],[1,"#fff3c4",0]])}
${rg("nGyongy",[[0,"#ffffff"],[.5,"#ffe6f2"],[1,"#b79be0"]])}
<filter id="bl3"><feGaussianBlur stdDeviation="3"/></filter><filter id="bl8" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="8"/></filter>
<clipPath id="cViz"><rect x="-700" y="-700" width="1400" height="766"/></clipPath>
<clipPath id="cAjto"><path d="M-46,-4 V-78 C-46,-136 46,-136 46,-78 V-4 Z"/></clipPath></defs>`;
/* DARABKA: kagylókalap — csúcsból szétnyíló, harang-ívű bordák */
function kalap(w, h, y0, n, dol = 0, C = ["#8d559f","#ef93a8","#ffd9bd"], gyongy = true) {
  const ax = dol, ay = y0 - h, P = i => { const u = -1 + 2*i/n; return [w*Math.sin(u*Math.PI/2), y0 + w*.17*Math.cos(u*Math.PI/2)]; };
  const el = p => `${ax + p[0]*.10},${ay + h*.34} ${p[0]*.60},${ay + h*.62} ${p[0]},${p[1]}`;
  const viss = p => `${p[0]*.60},${ay + h*.62} ${ax + p[0]*.10},${ay + h*.34} ${ax},${ay}`;
  let ki = "", be = "";
  for (let i = 0; i < n; i++) { const a = P(i), b = P(i+1), t = (i+.5)/n, mx = (a[0]+b[0])/2, my = (a[1]+b[1])/2 + w*.10;
    const d = `M${ax},${ay} C${el(a)} Q${mx + (a[0]-b[0])*.35},${my} ${mx},${my} Q${mx - (a[0]-b[0])*.35},${my} ${b[0]},${b[1]} C${viss(b)} Z`;
    const c = t < .5 ? mix(C[0], C[1], t*2) : mix(C[1], C[2], (t-.5)*2);
    const kes = (Math.abs(i-(n-1)/2)*.17).toFixed(2);
    ki += `<path class="borda" style="animation-delay:${kes}s" d="${d}" stroke="${V}" stroke-width="7" stroke-linejoin="round" fill="${V}"/>`;
    const fp = [a[0]*.38 + b[0]*.62, (a[1]+b[1])/2];
    be += `<g class="borda" style="animation-delay:${kes}s"><path d="${d}" fill="${c}"/><path d="${d}" fill="url(#nBord)"/><path d="M${ax},${ay} C${el(a)}" stroke="${mix(c, V, .55)}" stroke-width="2" fill="none"/>` +
      `<path d="M${ax + fp[0]*.09},${ay + h*.24} C${ax + fp[0]*.2},${ay + h*.45} ${fp[0]*.68},${ay + h*.68} ${fp[0]*.97},${fp[1]-6}" stroke="${mix(c, "#ffffff", .6)}" stroke-width="${w*.028}" stroke-linecap="round" fill="none" opacity=".75"/></g>`; }
  /* növekedési gyűrűk */
  let gy = ""; for (const f of [.55,.78]) { const q = Array.from({length:n+1}, (_, i) => { const p = P(i); return [ax*(1-f) + p[0]*(f*f*.95), ay + h*f + (p[1]-y0)*f]; });
    gy += `<path d="M${q.map(p => p.map(v => v.toFixed(1)).join(",")).join(" L")}" stroke="#7b3f78" stroke-width="2.2" fill="none" opacity=".28"/>`; }
  return ki + be + `<g class="gyuru">${gy}</g>` + (!gyongy ? "" : `<g class="gyongy"><path d="M${ax-13},${ay+12} Q${ax},${ay-14} ${ax+13},${ay+12} Q${ax},${ay+22} ${ax-13},${ay+12} Z" fill="url(#nArany)" stroke="${V}" stroke-width="2.5"/><circle cx="${ax}" cy="${ay-13}" r="${w*.06+3}" fill="url(#nGyongy)" stroke="${V}" stroke-width="2.5"/></g>`);
}
/* DARABKA: hasas fal kövekkel */
function fal(w, h, dol = 0) {
  const d = `M${-w+dol},${-h} C${-w*1.13+dol*.5},${-h*.6} ${-w*1.1},${-h*.25} ${-w*.96},0 Q0,${w*.16} ${w*.96},0 C${w*1.1},${-h*.25} ${w*1.13+dol*.5},${-h*.6} ${w+dol},${-h} Z`;
  let s = `<path d="${d}" fill="url(#nFal)" stroke="${V}" stroke-width="4" stroke-linejoin="round"/>`;
  for (let i = 0; i < w/5; i++) { const u = -0.85 + rnd()*1.7, x = u*w*1.0, y = -12 - rnd()*(h-40) + w*.1*(1-u*u), b = (16 + rnd()*14)*(1 - Math.abs(u)*.45), m = 9 + rnd()*5;
    s += `<path d="M${x-b/2},${y} q0,${-m} ${b*.3},${-m} h${b*.4} q${b*.3},0 ${b*.3},${m*.8} q0,${m*.5} ${-b*.3},${m*.5} h${-b*.45} q${-b*.25},0 ${-b*.25},${-m*.3}" fill="${rnd() > .5 ? "#fff6e4" : "#a86a94"}" opacity=".28" stroke="#8a4f7c" stroke-width="1.6"/>`; }
  return s + `<path d="${d}" fill="url(#nFalAlj)"/>`;
}
const fenyKor = (x, y, r, d = 0) => `<circle class="fenyek" cx="${x}" cy="${y}" r="${r}" fill="url(#nLamp)" style="mix-blend-mode:screen"/>`;
/* DARABKA: kerek ablak */
function abl(x, y, r) {
  let s = `<circle cx="${x}" cy="${y}" r="${r+7}" fill="url(#nArany)" stroke="${V}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r}" fill="#4a3b78"/><circle class="fenyek" cx="${x}" cy="${y}" r="${r}" fill="url(#nBent)"/>`;
  s += `<path d="M${x},${y+r} V${y-r} M${x},${y+r} L${x-r*.75},${y-r*.6} M${x},${y+r} L${x+r*.75},${y-r*.6}" stroke="#7a4636" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${V}" stroke-width="2.4"/>`;
  const vy = y + r + 12;
  s += `<path d="M${x-r-10},${vy-3} h${2*r+20} l-5,14 h${-2*r-10} Z" fill="url(#nFa)" stroke="${V}" stroke-width="2.6" stroke-linejoin="round"/>`;
  for (let i = 0; i < 9; i++) { const fx = x - r - 6 + i*(2*r+12)/8, fy = vy - 6 - rnd()*9; s += `<path d="M${fx},${vy} q-7,-5 -4,-12 q7,2 4,12" fill="#5fa57a"/><circle cx="${fx}" cy="${fy}" r="${3.6 + rnd()*2.4}" fill="${["#ff8fb0","#ffd46b","#fff","#b99bff"][i%4]}" stroke="#7a3f6c" stroke-width="1"/>`; }
  return s;
}
const lampa = (x, y, m = 1) => `<g transform="translate(${x},${y}) scale(${m})"><g class="ring"><path d="M0,0 v12" stroke="${V}" stroke-width="2.4"/><path d="M-9,14 Q0,4 9,14 L7,32 Q0,37 -7,32 Z" fill="#8a76b8" stroke="${V}" stroke-width="2.4"/><path class="fenyek" d="M-9,14 Q0,4 9,14 L7,32 Q0,37 -7,32 Z" fill="#ffe07d" stroke="${V}" stroke-width="2.4"/><path d="M-11,15 Q0,-3 11,15 Z" fill="url(#nArany)" stroke="${V}" stroke-width="2"/></g>${fenyKor(0,24,44)}</g>`;
function futo(pts, n) {   /* indás levelek */
  let s = `<path d="${pts}" stroke="#4d7d62" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const p = document.createElementNS("http://www.w3.org/2000/svg","path"); p.setAttribute("d", pts); const L = p.getTotalLength();
  for (let i = 0; i < n; i++) { const q = p.getPointAtLength(L*i/n), a = rnd()*360, m = .7 + rnd()*.6; s += `<path transform="translate(${q.x},${q.y}) rotate(${a}) scale(${m})" d="M0,0 C4,-10 14,-10 18,0 C14,8 4,8 0,0 Z" fill="${["#6fb27e","#8fcb86","#4f9575"][i%3]}" stroke="#35614f" stroke-width="1.3"/>`; if (i % 5 === 2) s += `<circle cx="${q.x}" cy="${q.y}" r="4.5" fill="#ffc2d6" stroke="#a04f7c" stroke-width="1.2"/>`; }
  return s;
}
function korallAg(x, y, m, c, c2) { return `<g transform="translate(${x},${y}) scale(${m})"><g class="hinta"><path d="M0,0 C-6,-30 -34,-34 -40,-74 M-22,-38 C-40,-40 -54,-48 -58,-62 M0,0 C-2,-40 4,-60 -4,-104 M0,-52 C14,-62 22,-74 22,-92 M0,0 C10,-26 36,-30 44,-66 M26,-36 C42,-38 54,-44 60,-54" stroke="${c2}" stroke-width="17" stroke-linecap="round" fill="none"/><path d="M0,0 C-6,-30 -34,-34 -40,-74 M-22,-38 C-40,-40 -54,-48 -58,-62 M0,0 C-2,-40 4,-60 -4,-104 M0,-52 C14,-62 22,-74 22,-92 M0,0 C10,-26 36,-30 44,-66 M26,-36 C42,-38 54,-44 60,-54" stroke="${c}" stroke-width="10" stroke-linecap="round" fill="none"/></g></g>`; }
/* szikla lépcsővel */
function szikla() {
  let s = `<path d="M-262,14 C-250,-14 -190,-20 -120,-20 L150,-20 C215,-20 262,-8 270,16 C280,44 262,74 246,104 L-240,104 C-262,70 -276,40 -262,14 Z" fill="url(#nKo)" stroke="${V}" stroke-width="4"/>`;
  const f = [[-262,20,-206,34,-214,100,-250,96],[-206,34,-150,28,-140,100,-214,100],[-150,28,-84,38,-90,100,-140,100],[96,38,160,30,168,100,100,100],[160,30,222,34,214,100,168,100],[222,34,268,20,250,96,214,100]];
  f.forEach((q,i) => s += `<path d="M${q[0]},${q[1]} L${q[2]},${q[3]} L${q[4]},${q[5]} L${q[6]},${q[7]} Z" fill="${mix("#5b5c94","#f0a99c",i/5.5)}" opacity=".6" stroke="#4d3a70" stroke-width="2.2" stroke-linejoin="round"/>`);
  /* moha-perem */
  let m = "M-264,16 C-250,-16 -190,-24 -120,-24 L150,-24 C215,-24 264,-10 270,16 "; for (let x = 270; x > -262; x -= 28) m += `q-7,${12 + rnd()*12} -14,${2} q-7,${9 + rnd()*8} -14,-2 `;
  s += `<path d="${m}Z" fill="url(#nMoha)" stroke="#3e6b5c" stroke-width="3" stroke-linejoin="round"/>`;
  for (let i = 0; i < 26; i++) { const x = -235 + rnd()*470; s += `<path d="M${x},${2+rnd()*8} q-2,-8 -5,-11 M${x},${4} q1,-9 4,-12" stroke="#4f8f6e" stroke-width="2" fill="none" stroke-linecap="round"/>`; }
  /* lépcső */
  for (let i = 0; i < 4; i++) { const w = 58 + i*13, y = 8 + i*17; s += `<path d="M${-w},${y} Q0,${y+9} ${w},${y} L${w+4},${y+15} Q0,${y+25} ${-w-4},${y+15} Z" fill="${mix("#ffe6cf","#7fa0bd",i/3.6)}" stroke="${V}" stroke-width="2.8" stroke-linejoin="round"/><path d="M${-w+6},${y+3} Q0,${y+12} ${w-6},${y+3}" stroke="#fff" stroke-width="2.4" fill="none" opacity=".6"/>`; }
  return s;
}
function kovek() {   /* repülő kövek a vízből a falra */
  let s = ""; for (let i = 0; i < 22; i++) { const x = -120 + rnd()*240, y = -8 - (i/22)*160; s += `<g transform="translate(${x},${y})"><rect class="ko" style="--x:${((rnd()-.5)*420).toFixed(0)}px;--y:${(90-y).toFixed(0)}px;animation-delay:${(i*.07).toFixed(2)}s" x="-15" y="-10" width="30" height="20" rx="8" fill="${mix("#b77fb0","#fff0d8",rnd())}" stroke="${V}" stroke-width="2.6"/></g>`; }
  return s; }
function romok() {   /* ROM: elsüllyedt kagylótető, faltörmelék, hínár */
  const hin = (x, h) => `<path class="hinta" d="M${x},74 q-14,${-h*.35} 0,${-h*.6} t2,${-h*.4}" stroke="#3f7f6d" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  let s = `<ellipse class="ragyog" cx="10" cy="30" rx="250" ry="110" fill="url(#nLamp)" opacity=".5"/>`;
  s += `<path d="M-214,80 L-206,-6 l14,-16 l12,10 l10,-20 l18,8 l6,22 l14,8 L-138,80 Z" fill="${mix("#6d7fa6","#a99cc0",.5)}" stroke="#40395f" stroke-width="4" stroke-linejoin="round"/><path d="M-204,14 h26 v18 h-28 M-172,2 h24 v18 h-22 M-176,38 h30" stroke="#40395f" stroke-width="2.4" fill="none" opacity=".6"/><path d="M-210,-4 q10,12 22,2 q8,16 20,2 q10,16 24,4" stroke="#6fa57c" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  s += `<g transform="translate(34,14) rotate(166)">${kalap(178,190,0,9,18,["#3f5c80","#7da3a0","#d8cfae"],false)}</g>`;
  s += futo("M-128,64 C-96,40 -104,14 -70,18 C-44,20 -40,48 -14,44", 16);
  s += `<path d="M196,80 l6,-52 l12,-8 l10,12 l14,-6 l8,54 Z" fill="#8f86ae" stroke="#40395f" stroke-width="4" stroke-linejoin="round"/>` + hin(-110,96) + hin(-90,66) + hin(178,84) + hin(256,60);
  return `<g class="rom">${s}</g>`;
}
function felhoN(x, y, m, o = 1) { return `<g transform="translate(${x},${y}) scale(${m})" opacity="${o}"><path d="M-130,20 C-150,-10 -110,-34 -88,-20 C-84,-62 -30,-70 -16,-38 C6,-84 74,-66 66,-22 C100,-40 142,-10 124,20 Q0,34 -130,20 Z" fill="url(#nFelho)"/><path d="M-12,-36 C6,-76 68,-62 64,-22 M70,-20 C98,-34 132,-12 124,12" stroke="#fffbe8" stroke-width="4" fill="none" opacity=".85" stroke-linecap="round"/></g>`; }
function tavoliPalota() {
  const t = (x, w, h, k) => `<path d="M${x-w},0 L${x-w*.86},${-h} H${x+w*.86} L${x+w},0 Z M${x-w*1.3},${-h} Q${x-w*.3},${-h-k*.3} ${x},${-h-k} Q${x+w*.3},${-h-k*.3} ${x+w*1.3},${-h} Z"/>`;
  return `<g fill="url(#nTavol)">${t(-70,13,60,36)}${t(-38,17,92,46)}${t(0,24,128,64)}${t(42,16,86,48)}${t(74,12,54,34)}<path d="M-96,0 V-34 Q0,-52 98,-34 V0 Z"/></g><g fill="#ffe9c4" opacity=".75"><path d="M24,0 L20.6,-128 H12 V0 Z M58,0 L55.8,-86 H50 V0 Z M86,0 L84,-54 H79 V0 Z"/></g><path d="M0,-226 l9,17 l-9,17 l-9,-17 Z" fill="#fff" class="ragyog"/><circle cy="-209" r="46" fill="url(#nLamp)" class="ragyog"/>`;
}
/* ================= A HÉT CSODA ================= */
const DEF2 = `<defs>
${lg("gFenyB",[[0,"#fff3b8",.75],[.6,"#ffe9a0",.34],[1,"#ffe9a0",0]],"1 0 0 0")}${lg("gFenyJ",[[0,"#fff3b8",.75],[.6,"#ffe9a0",.34],[1,"#ffe9a0",0]],"0 0 1 0")}
${lg("gKek",[[0,"#6a6bb8"],[.35,"#a9b4ea"],[.7,"#e6ecff"],[1,"#c3b6e6"]],"0 0 1 0")}
${lg("gZold",[[0,"#5f8f9a"],[.35,"#9fcfc0"],[.7,"#eaf6d8"],[1,"#d8cfae"]],"0 0 1 0")}
${lg("gAranyF",[[0,"#a8627a"],[.35,"#e8a878"],[.7,"#ffe6a8"],[1,"#eeb87c"]],"0 0 1 0")}
${lg("gHold",[[0,"#8d86c9"],[.45,"#dcdcfa"],[.8,"#fffdf0"],[1,"#d9c8ee"]],"0 0 1 0")}
${lg("gSip",[[0,"#9a5f58"],[.3,"#f0b560"],[.55,"#fff4c0"],[.8,"#e6a34e"],[1,"#a0605a"]],"0 0 1 0")}
${lg("gEses",[[0,"#ffffff",.95],[.6,"#bff0f6",.85],[1,"#ffffff",.6]])}
${rg("gHoldf",[[0,"#ffffff",.9],[.4,"#cfd4ff",.45],[1,"#aab0ff",0]])}
<clipPath id="sLab"><rect x="-300" y="-176" width="700" height="200"/></clipPath><clipPath id="sTest"><rect x="-300" y="-262" width="700" height="87"/></clipPath><clipPath id="sFej"><rect x="-300" y="-600" width="700" height="339"/></clipPath>
<clipPath id="hAl"><rect x="-300" y="-150" width="600" height="300"/></clipPath><clipPath id="hFel"><rect x="-300" y="-500" width="600" height="351"/></clipPath></defs>`;
const E = (n, x) => `<g class="ep" data-n="${n}">${x}</g>`, KE = (d, x) => `<g class="borda" style="animation-delay:${d}s">${x}</g>`, PO = (d, x) => `<g class="pop" style="animation-delay:${d}s">${x}</g>`, NO = x => `<g class="no">${x}</g>`;
const faL = (w, h, g, y = 0) => `<g transform="translate(0,${y})">${fal(w, h).replace("url(#nFal)", `url(#${g})`)}</g>`;
const alapSz = () => E(1, `<g transform="scale(1.12,1)">${szikla()}</g><ellipse cx="-20" cy="-2" rx="235" ry="17" fill="#39305f" opacity=".3"/>`);
const boltiv = (x, y, w, h) => `<path d="M${x-w},${y} V${y-h+w} A${w},${w} 0 0 1 ${x+w},${y-h+w} V${y} Z" fill="#43376f"/><path class="fenyek" d="M${x-w},${y} V${y-h+w} A${w},${w} 0 0 1 ${x+w},${y-h+w} V${y} Z" fill="url(#nBent)"/><path d="M${x-w},${y} V${y-h+w} A${w},${w} 0 0 1 ${x+w},${y-h+w} V${y}" fill="none" stroke="url(#nArany)" stroke-width="7"/><path d="M${x-w-3.5},${y} V${y-h+w} A${w+3.5},${w+3.5} 0 0 1 ${x+w+3.5},${y-h+w} V${y}" fill="none" stroke="${V}" stroke-width="2.4"/>`;
const gyuruP = (w, y, v = 13) => `<path d="M${-w},${y-v} Q0,${y-v+w*.17} ${w},${y-v} L${w*.96},${y} Q0,${y+w*.17} ${-w*.96},${y} Z" fill="url(#gSip)" stroke="${V}" stroke-width="3" stroke-linejoin="round"/>`;
const csil5 = (x, y, r, f = "#ffe27a") => { let p = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI/2 + i*Math.PI/5, q = i % 2 ? r*.48 : r; p += (i ? "L" : "M") + (x+Math.cos(a)*q).toFixed(1) + "," + (y+Math.sin(a)*q).toFixed(1); } return `<path d="${p}Z" fill="${f}" stroke="${V}" stroke-width="2.4" stroke-linejoin="round"/>`; };
const SZIV = ["#f48fa8","#ffb67d","#ffe07f","#93d9a2","#86bff5","#bd98f0"];
function csTorony() {
  let s = alapSz();
  s += E(7, `<g style="mix-blend-mode:screen"><g class="hinta" style="transform-origin:0 -352px;transform-box:view-box"><path d="M0,-352 L-620,-470 V-250 Z" fill="url(#gFenyB)"/><path d="M0,-352 L620,-440 V-240 Z" fill="url(#gFenyJ)"/></g></g>`);
  s += E(2, NO(faL(98,132,"nFal") ) + PO(1.3, boltiv(0,2,28,78)) + KE(1.2, gyuruP(104,-128)));
  s += E(3, NO(faL(72,112,"gKek",-138)) + KE(1.3, gyuruP(80,-246)));
  s += E(4, NO(faL(50,72,"nFal",-256)) + KE(1.3, gyuruP(62,-322)));
  s += E(5, PO(0, `<g transform="translate(-52,-66) scale(.62)">${abl(0,0,17)}</g>`) + PO(.2, `<g transform="translate(56,-66) scale(.62)">${abl(0,0,17)}</g>`) + PO(.4, `<g transform="translate(0,-196) scale(.85)">${abl(0,0,18)}</g>`) + PO(.6, `<g transform="translate(0,-290) scale(.55)">${abl(0,0,18)}</g>`) + fenyKor(0,-196,60));
  s += E(6, `<path d="M-34,-334 V-374 H34 V-334 Q0,-324 -34,-334 Z" fill="#5a5297" stroke="${V}" stroke-width="3"/><path d="M-12,-330 V-374 M12,-330 V-374" stroke="${V}" stroke-width="2.4"/>` + kalap(58,64,-372,7,0,["#5b55a8","#8f8be0","#e6c6f2"]) );
  s += E(7, `<path d="M-34,-334 V-374 H34 V-334 Q0,-324 -34,-334 Z" fill="#fff0ae" stroke="${V}" stroke-width="3"/>${csil5(0,-352,17)}<circle cy="-350" r="70" fill="url(#nLamp)" class="ragyog"/>`);
  return s;
}
/* ================= SZABAD RÉSZ: kapu + 4 épület ================= */
const DEF3 = `<defs>${lg("gTurk",[[0,"#3f7fa0"],[.35,"#7cc9cf"],[.7,"#dcfbf0"],[1,"#b9d8d8"]],"0 0 1 0")}
${lg("gHullam",[[0,"#2f6fae"],[.45,"#4fb9cf"],[1,"#c4f5ea"]],"0 1 1 0")}
${lg("gTalV",[[0,"#c8fbf6"],[1,"#58bccb"]])}
${rg("gKorF",[[0,"#ffe3ec",.85],[.5,"#ff9fc0",.3],[1,"#ff9fc0",0]])}
${lg("gKagy",[[0,"#ffd9e4"],[1,"#d98bb6"]])}</defs>`;
const pon = o => poni(o).replace(/stroke-width="5" stroke-linejoin/, 'stroke-width="4" stroke-linejoin').replace(new RegExp(K,"g"), V).replace(/url\(#gArany\)/g,"url(#nArany)").replace(/url\(#gKagylo\)/g,"url(#gKagy)");
const sz1 = () => E(1, szikla() + `<ellipse cx="-10" cy="-2" rx="215" ry="16" fill="#39305f" opacity=".28"/>`);
const buborekok = (x, y, n, w) => Array.from({length:n}, () => `<circle class="szall" style="animation-delay:${-rnd()*7}s" cx="${x+(rnd()-.5)*w}" cy="${y-rnd()*30}" r="${3+rnd()*6}" fill="#e9fdff" fill-opacity=".35" stroke="#e9fdff" stroke-width="2"/>`).join("");
/* PATKÓ-KAPU: boltkövekből */
function patkoKo(i0, i1) {
  const p = document.createElementNS("http://www.w3.org/2000/svg","path"); p.setAttribute("d","M-96,-34 C-190,-150 -150,-318 0,-322 C150,-318 190,-150 96,-34");
  const L = p.getTotalLength(), N = 17, el = (u, r) => { const a = p.getPointAtLength(Math.max(0,L*u-1)), b = p.getPointAtLength(Math.min(L,L*u+1)), d = Math.hypot(b.x-a.x,b.y-a.y), q = p.getPointAtLength(L*u); return [(q.x+(b.y-a.y)/d*r).toFixed(1),(q.y-(b.x-a.x)/d*r).toFixed(1)]; };
  let s = "";
  for (let i = i0; i <= i1; i++) { const a = i/N+.003, b = (i+1)/N-.003, m = (a+b)/2, c = mix(i<8?"#9c74b8":"#f4bcae", i<8?"#f4bcae":"#fff0d4", i<8?i/8:(i-8)/8), W = 34;
    const [k1,k2,k3,b1,b2,b3] = [el(a,W),el(m,W+3),el(b,W),el(b,-W),el(m,-W+1),el(a,-W)], h1 = el(a+.008,W-9), h2 = el(b-.008,W-9);
    s += KE(((i<8 ? i-i0 : i1-i)*.13).toFixed(2), `<path d="M${k1} Q${k2} ${k3} L${b1} Q${b2} ${b3} Z" fill="${c}" stroke="${V}" stroke-width="4" stroke-linejoin="round"/><path d="M${h1} L${h2}" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>`); }
  return s;
}
const patkoSzog = () => { const p = document.createElementNS("http://www.w3.org/2000/svg","path"); p.setAttribute("d","M-96,-34 C-190,-150 -150,-318 0,-322 C150,-318 190,-150 96,-34"); const L = p.getTotalLength();
  return [2.5,4.5,6.5,10.5,12.5,14.5].map((i,n) => { const q = p.getPointAtLength(L*i/17); return PO((n*.13).toFixed(2), `<circle cx="${q.x}" cy="${q.y}" r="11" fill="url(#nArany)" stroke="${V}" stroke-width="3"/><circle cx="${q.x-3}" cy="${q.y-3}" r="3" fill="#fff" opacity=".9"/>`); }).join(""); };
function epKapu() {
  let s = sz1();
  s += E(3, patkoKo(0,5)) + E(4, patkoKo(11,16));
  s += E(2, NO([-112,112].map(x => `<path d="M${x-62},2 L${x-54},-52 Q${x},-42 ${x+54},-52 L${x+62},2 Q${x},14 ${x-62},2 Z" fill="${x<0?"#b98cc0":"#ffe6cf"}" stroke="${V}" stroke-width="4" stroke-linejoin="round"/><path d="M${x-48},-41 Q${x},-31 ${x+48},-41" stroke="#fff" stroke-width="4" fill="none" opacity=".5"/>`).join("")));
  s += E(5, patkoKo(6,10) + PO(1, `<g transform="translate(0,-318)">${kalap(50,62,8,7,0)}</g>`));
  s += E(6, patkoSzog());
  s += E(7, PO(0, futo("M-128,-226 C-90,-150 -40,-196 0,-206 C40,-196 90,-150 128,-226", 46)) + PO(.3, futo("M-150,-36 C-190,-90 -186,-130 -176,-170", 16)) + PO(.6, [-206,206].map(x => `<path d="M${x},6 V-176" stroke="${V}" stroke-width="9" stroke-linecap="round"/><path d="M${x},6 V-176" stroke="#f3e2ee" stroke-width="4" stroke-linecap="round"/><path class="ring" d="M${x},-172 q26,-10 50,4 q-15,10 -4,26 q-24,-9 -46,2 Z" fill="${x<0?"#f48fa8":"#9f8bf0"}" stroke="${V}" stroke-width="3"/>`).join("") + lampa(-206,-116,1.2) + lampa(206,-116,1.2)));
  s += E(8, `<circle cy="-150" r="170" fill="url(#nLamp)" opacity=".3"/>` + pon({x:-30,y:12,sc:.95,kabat:"#e9e6ee",hi:"#ffffff",lo:"#bdb5c9",sorony:"#f4f2f7",oreg:true,holmi:"sal"}));
  return s;
}
/* KAGYLÓ-ISTÁLLÓ */
function epIstallo() {
  let s = sz1();
  s += E(3, `<g transform="translate(-196,-12) rotate(-6)"><g class="no">${fal(46,205)}<g transform="translate(-10,-128) scale(.72)">${abl(0,0,17)}</g></g></g>`);
  s += E(4, `<g transform="translate(-196,-12) rotate(-6)">${kalap(76,120,-192,7,-12,["#5b55a8","#8f8be0","#e6c6f2"])}</g>`);
  s += E(2, NO(fal(138,178)) + kovek());
  s += E(7, PO(0, futo("M-128,2 C-142,-40 -112,-70 -128,-110 C-134,-132 -112,-146 -104,-158", 26)));
  let a = ""; for (let i = 0; i < 9; i++) { const f = Math.PI*(1 - i/8); a += `<rect x="-11" y="-9" width="22" height="18" rx="6" transform="translate(${Math.cos(f)*57},${-78-Math.sin(f)*55}) rotate(${90 - f*180/Math.PI})" fill="${mix("#d9a2bd","#fff0d4",i/8)}" stroke="${V}" stroke-width="2.6"/>`; }
  for (const o of [-1,1]) for (let j = 0; j < 4; j++) a += `<rect x="${o*57-11}" y="${-70+j*18}" width="22" height="17" rx="6" fill="${o<0?"#d9a2bd":"#fff0d4"}" stroke="${V}" stroke-width="2.6"/>`;
  s += E(5, PO(0, abl(-86,-84,19)) + PO(.2, abl(92,-84,19)) + PO(.5, a + `<g clip-path="url(#cAjto)"><rect x="-50" y="-140" width="100" height="140" fill="#3b2f63"/><rect class="fenyek" x="-50" y="-140" width="100" height="140" fill="url(#nBent)"/><g class="elet"><ellipse cy="-30" rx="60" ry="20" fill="#ffd36a"/>${pon({x:-46,y:14,sc:.86,kabat:"#f6d2b8",hi:"#fff3e2",lo:"#cf9484",sorony:"#d873a4"})}</g></g><path d="M-46,-4 V-44 Q0,-38 46,-44 V-4 Q0,4 -46,-4 Z" fill="url(#nFa)" stroke="${V}" stroke-width="3.4"/>${[-28,-10,10,28].map(x => `<path d="M${x},-41 V-2" stroke="#6e3a36" stroke-width="2" opacity=".7"/>`).join("")}<path d="M-44,-34 Q0,-28 44,-34" stroke="url(#nArany)" stroke-width="5" fill="none"/><path d="M-46,-78 C-46,-136 46,-136 46,-78" fill="none" stroke="${V}" stroke-width="3"/>`) + fenyKor(-86,-84,62) + fenyKor(92,-84,62) + fenyKor(0,-60,110) + fenyKor(-218,-138,50));
  s += E(6, kalap(196,205,-160,11,20));
  s += E(7, PO(.3, lampa(-128,-128,.9) + lampa(138,-128,.9)) + PO(.6, `<g transform="translate(176,2)"><path d="M-20,-44 Q0,-50 20,-44 Q29,-22 20,2 Q0,9 -20,2 Q-29,-22 -20,-44 Z" fill="url(#nFa)" stroke="${V}" stroke-width="3"/><path d="M-24,-32 Q0,-26 24,-32 M-24,-9 Q0,-3 24,-9" stroke="#5b4b80" stroke-width="4" fill="none"/><ellipse cy="-45" rx="19" ry="6" fill="#7fd6dc" stroke="${V}" stroke-width="2.4"/></g>`));
  s += E(8, `<ellipse cx="0" cy="6" rx="90" ry="16" fill="url(#nLamp)" opacity=".8"/>`);
  return s;
}
/* KORALLKERT */
const korFa = (x, y, m, c, c2, f) => korallAg(x,y,m,c,c2) + `<g transform="translate(${x},${y}) scale(${m})" stroke="${f}" stroke-width="3" stroke-linecap="round" fill="none" opacity=".8"><path d="M-37,-70 L-38,-60 M-6,-100 C-6,-80 -4,-60 -5,-40 M20,-88 L18,-76 M42,-62 C40,-52 34,-44 28,-40"/></g>`;
const gyuruFal = (w, h, y, g) => `<path d="M${-w},${y-h} L${-w*1.02},${y} Q0,${y+w*.24} ${w*1.02},${y} L${w},${y-h} Z" fill="url(#${g})" stroke="${V}" stroke-width="4" stroke-linejoin="round"/>` + Array.from({length:9}, (_, i) => { const u = -.88+i*.22, b = 1-u*u; return `<path d="M${u*w},${y-h*.4+w*.11*b} v${h*.42}" stroke="#8a4f7c" stroke-width="2.4" opacity=".5"/>`; }).join("");
const medusza = (x, y, m, c, d) => `<g transform="translate(${x},${y}) scale(${m})"><g class="lebeg" style="animation-delay:${d}s"><circle cy="4" r="62" fill="url(#gKorF)"/><path d="M-20,8 q-8,18 2,34 M-7,10 q6,20 -2,42 M8,10 q-6,18 3,38 M20,8 q8,16 -2,30" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-30,10 C-34,-34 34,-34 30,10 q-7.5,9 -15,0 q-7.5,9 -15,0 q-7.5,9 -15,0 q-7.5,9 -15,0 Z" fill="${c}" stroke="${V}" stroke-width="3"/><path d="M-16,-12 q8,-9 18,-9" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/></g></g>`;
function epKorall() {
  let s = sz1();
  s += E(2, NO(gyuruFal(206,40,0,"nFal") + `<ellipse cy="-40" rx="206" ry="36" fill="url(#nMoha)" stroke="${V}" stroke-width="4"/>`));
  s += E(3, NO(gyuruFal(118,42,-40,"gTurk") + `<ellipse cy="-82" rx="118" ry="21" fill="#ffe7c2" stroke="${V}" stroke-width="4"/><path d="M-60,-80 q20,-6 40,0 M10,-74 q20,-5 40,0" stroke="#e0b98c" stroke-width="3" fill="none"/>`));
  const iv = "M-104,-78 C-128,-190 -84,-290 6,-292 C92,-290 128,-190 106,-78", ag = "M-112,-150 C-140,-160 -152,-184 -150,-206 M-92,-226 C-120,-240 -126,-262 -118,-284 M-40,-282 C-52,-304 -48,-324 -34,-336 M40,-286 C48,-310 66,-318 80,-318 M92,-236 C118,-246 130,-266 128,-284 M113,-160 C136,-166 150,-184 150,-204";
  s += E(4, NO([["#8a3a62",30,22],["#f58aa6",21,13]].map(q => `<path d="${iv}" stroke="${q[0]}" stroke-width="${q[1]}" fill="none" stroke-linecap="round"/><path d="${ag}" stroke="${q[0]}" stroke-width="${q[2]}" fill="none" stroke-linecap="round"/>`).join("") + `<path d="M-100,-150 C-98,-220 -60,-276 0,-284" stroke="#ffd3dc" stroke-width="5" fill="none" stroke-linecap="round"/>`));
  s += E(5, PO(0, korFa(-160,-34,1.25,"#ff9d6e","#8f3f53","#ffe0bd")) + PO(.3, korFa(-196,-20,.7,"#b99bff","#5d3f93","#efe2ff")) + PO(.5, korFa(-92,-26,.62,"#ffd069","#96602f","#fff3c4")));
  const agy = (x, y, r, c, c2) => `<path d="M${x-r},${y} C${x-r},${y-r*1.35} ${x+r},${y-r*1.35} ${x+r},${y} Q${x},${y+r*.3} ${x-r},${y} Z" fill="${c}" stroke="${V}" stroke-width="3.6"/><path d="M${x-r*.7},${y-r*.1} q${r*.1},${-r*.5} ${r*.4},${-r*.45} t${r*.3},${-r*.3} M${x-r*.2},${y} q${r*.1},${-r*.5} ${r*.4},${-r*.4} t${r*.3},${-r*.2}" stroke="${c2}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  s += E(6, PO(0, korFa(164,-32,1.2,"#a78bf5","#4f3a8a","#e8dcff")) + PO(.3, korFa(200,-18,.65,"#ff9db8","#8f3f63","#ffe3ec")) + PO(.5, agy(104,-14,30,"#8fd9b8","#4f9575")) + PO(.6, agy(-34,0,22,"#ffb67d","#c46a4a")));
  s += E(7, PO(0, `<g transform="translate(0,-84)"><g transform="translate(0,-10)">${kalapF(74,70)}</g><path d="M-76,-6 C-70,34 70,34 76,-6 q-12.6,10 -25.3,0 t-25.3,0 t-25.3,0 t-25.3,0 t-25.3,0 t-25.3,0 Z" fill="url(#gKagy)" stroke="${V}" stroke-width="4" stroke-linejoin="round"/></g>`) + PO(.6, `<circle cy="-104" r="22" fill="url(#nGyongy)" stroke="${V}" stroke-width="3.4"/><circle cx="-7" cy="-111" r="6" fill="#fff"/>`));
  s += E(8, `<circle cy="-104" r="120" fill="url(#gKorF)"/>` + pon({x:52,y:22,sc:.72,flip:true,kabat:"#c9ced8",hi:"#eef0f5",lo:"#9aa1b0",sorony:"#5d5f7a",holmi:"kagylo"}));
  return s;
}
function kalapF(w, h) {   /* nyitott kagylóhéj, felfelé álló legyező */
  let s = "", n = 7; const P = i => { const a = Math.PI*(1.04 - 1.08*i/n); return [Math.cos(a)*w, -Math.sin(a)*h - 6]; };
  for (let i = 0; i < n; i++) { const a = P(i), b = P(i+1), c = mix("#c9709f","#ffe3dc",(i+.5)/n); s += `<path d="M0,8 L${a} Q${(a[0]+b[0])*.58},${(a[1]+b[1])*.6} ${b} Z" fill="${c}" stroke="${V}" stroke-width="3.4" stroke-linejoin="round"/>`; }
  return s;
}
/* GYÖNGY-SZÖKŐKÚT */
const tal = (y, w, m, g) => `<path d="M${-w},${y} C${-w*.9},${y+m*.9} ${-w*.35},${y+m} ${-w*.16},${y+m*1.25} H${w*.16} C${w*.35},${y+m} ${w*.9},${y+m*.9} ${w},${y} Z" fill="url(#${g})" stroke="${V}" stroke-width="4" stroke-linejoin="round"/><path d="M${-w*.8},${y+m*.42} C${-w*.6},${y+m*.72} ${-w*.4},${y+m*.8} ${-w*.24},${y+m*.92}" stroke="#fff" stroke-width="4" fill="none" opacity=".45" stroke-linecap="round"/><ellipse cy="${y}" rx="${w*1.04}" ry="${w*.17}" fill="#fff0dc" stroke="${V}" stroke-width="4"/><ellipse cy="${y}" rx="${w*.9}" ry="${w*.12}" fill="#5a5297"/><ellipse class="fenyek" cy="${y}" rx="${w*.9}" ry="${w*.12}" fill="url(#gTalV)"/>`;
const oszl = (y0, y1, w, g) => `<path d="M${-w*1.3},${y0} C${-w*.7},${(y0+y1)/2} ${-w*.7},${(y0+y1)/2} ${-w},${y1} H${w} C${w*.7},${(y0+y1)/2} ${w*.7},${(y0+y1)/2} ${w*1.3},${y0} Q0,${y0+10} ${-w*1.3},${y0} Z" fill="url(#${g})" stroke="${V}" stroke-width="4" stroke-linejoin="round"/>`;
const csiko = (x, y, m, f) => `<g transform="translate(${x},${y}) scale(${f?-m:m},${m})"><path d="M-14,2 h30 v-14 h-30 Z" fill="#fff0dc" stroke="${V}" stroke-width="3.4" stroke-linejoin="round"/><path d="M2,-92 C20,-98 30,-82 26,-66 C22,-50 10,-46 14,-28 C18,-10 2,-4 -6,-12 C-10,-20 0,-24 2,-18 M2,-92 C-6,-98 -10,-90 -8,-84 L-26,-78 C-28,-72 -24,-69 -8,-72 C-8,-54 -10,-40 -2,-28" fill="url(#gSip)" stroke="${V}" stroke-width="3.6" stroke-linejoin="round"/><path d="M4,-93 l2,-12 l5,10 l7,-7 l1,12" fill="url(#gSip)" stroke="${V}" stroke-width="3" stroke-linejoin="round"/><circle cx="-4" cy="-82" r="3" fill="${V}"/></g>`;
function epKut() {
  let s = sz1();
  s += E(8, `<circle cy="-300" r="190" fill="url(#nLamp)" opacity=".6"/>`);
  s += E(2, NO(gyuruFal(196,44,2,"nFal") + `<ellipse cy="-42" rx="200" ry="38" fill="#fff0dc" stroke="${V}" stroke-width="4"/><ellipse cy="-42" rx="180" ry="30" fill="#5a5297"/><ellipse class="fenyek" cy="-42" rx="180" ry="30" fill="url(#gTalV)"/>`));
  s += E(3, NO(oszl(-34,-134,26,"gKek")) + KE(1.2, `<path d="M-32,-128 q32,10 64,0 v-14 q-32,8 -64,0 Z" fill="url(#gSip)" stroke="${V}" stroke-width="3"/>`));
  s += E(4, KE(0, tal(-178,122,36,"nFal")));
  s += E(5, NO(oszl(-176,-244,16,"gKek")) + KE(1, tal(-268,68,22,"gKek")));
  s += E(6, KE(0, `<g transform="translate(0,-282)">${kalapF(46,48)}</g>`));
  s += E(7, PO(0, `<circle cy="-304" r="25" fill="url(#nGyongy)" stroke="${V}" stroke-width="4"/><circle cx="-8" cy="-312" r="7" fill="#fff"/>`) + PO(.4, csiko(-168,-32,.82,true)) + PO(.6, csiko(168,-32,.82,false)));
  const su = (x0, y0, x1, y1, w) => { const c = `C${x0+(x1-x0)*.5},${y0-46} ${x1},${y0-10} ${x1},${y1}`; return `<path d="M${x0},${y0} ${c}" stroke="#7fd3e6" stroke-width="${w+4}" fill="none" stroke-linecap="round" opacity=".7"/><path d="M${x0},${y0} ${c}" stroke="#f2ffff" stroke-width="${w}" fill="none" stroke-linecap="round" opacity=".9"/><ellipse cx="${x1}" cy="${y1}" rx="${w*2}" ry="${w*.7}" fill="#fff"/>`; };
  s += E(8, su(-10,-322,-52,-270,7) + su(10,-322,52,-270,7) + su(-62,-266,-104,-180,8) + su(62,-266,104,-180,8) + su(-116,-176,-150,-46,9) + su(116,-176,150,-46,9) + pon({x:-8,y:30,sc:.8,kabat:"#f3e3c6",hi:"#fff6e6",lo:"#d2b98e",sorony:"#7fb6e8",holmi:"koteny"}));
  return s;
}
/* HULLÁMFÜRDŐ */
function epFurdo() {
  let s = sz1();
  const to = (x, r) => `<g transform="translate(${x},-10) rotate(${r})">${r<0?1:1}</g>`;
  for (const q of [[-184,-4],[186,4]]) s += E(3, NO(`<g transform="translate(${q[0]},-10) rotate(${q[1]})">${faL(40,176,"nFal")}<g transform="translate(0,-112) scale(.68)">${abl(0,0,17)}</g></g>`) + fenyKor(q[0],-120,50));
  for (const q of [[-184,-4],[186,4]]) s += E(6, `<g transform="translate(${q[0]},-10) rotate(${q[1]})">${kalap(60,86,-166,7,0,["#2f6fae","#58bccb","#d8fbef"])}</g>`);
  s += E(2, NO(faL(150,146,"gTurk")) + kovek());
  s += E(4, [-84,0,84].map((x,i) => PO(i*.22, boltiv(x, 4+(x?0:8), 27, 100))).join("") + [-84,0,84].map(x => fenyKor(x,-40,66)).join(""));
  const hul = "M-190,-134 C-196,-236 -120,-344 14,-342 C112,-340 164,-276 142,-226 C128,-194 84,-196 82,-224 C81,-240 97,-246 106,-236 C106,-270 60,-284 34,-256 C6,-222 78,-168 190,-134 Q0,-92 -190,-134 Z";
  s += E(5, KE(0, `<path d="${hul}" fill="url(#gHullam)" stroke="${V}" stroke-width="5" stroke-linejoin="round"/><path d="M-156,-142 C-156,-226 -90,-306 10,-310 M-112,-134 C-112,-206 -66,-268 2,-278 M-62,-126 C-60,-180 -36,-222 0,-240 M0,-122 C-6,-150 0,-176 14,-190" stroke="#e8fffb" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>`) +
    [[-150,-282,17],[-112,-316,21],[-66,-340,23],[-16,-354,25],[36,-354,25],[84,-336,23],[124,-306,20],[148,-268,17],[150,-232,13]].map((q,i) => PO((.7+i*.09).toFixed(2), `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="#fff" stroke="${V}" stroke-width="3.6"/>`)).join("") + `<g class="gyuru"><path d="M-146,-272 C-90,-346 60,-370 128,-282" stroke="#fff" stroke-width="24" fill="none" stroke-linecap="round"/></g>` + KE(.5, `<path d="M-190,-130 ${"q15.8,16 31.6,0 ".repeat(12)}L190,-148 Q0,-106 -190,-148 Z" fill="#fff" stroke="${V}" stroke-width="3.4" stroke-linejoin="round"/>`));
  s += E(7, NO(`<path d="M-150,12 Q0,58 150,12 L156,-8 Q0,36 -156,-8 Z" fill="url(#nFal)" stroke="${V}" stroke-width="4" stroke-linejoin="round"/><ellipse cy="-6" rx="154" ry="24" fill="#fff0dc" stroke="${V}" stroke-width="4"/><ellipse cy="-6" rx="138" ry="17" fill="url(#gTalV)"/>`) + PO(1, lampa(-128,-128,.95) + lampa(128,-128,.95)));
  const goz = x => `<path class="lebeg" style="animation-delay:${x*.02}s" d="M${x},-52 q-14,-16 0,-32 t0,-32 t0,-26" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".5"/>`;
  s += E(8, `<g clip-path="url(#cMed)">${pon({x:-30,y:26,sc:.95,kabat:"#f2cfc6",hi:"#fff0ea",lo:"#d3a297",sorony:"#e88aa8"})}</g><path d="M-90,-6 q15,-9 30,0 t30,0 t30,0 t30,0 t30,0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>` + [[-52,-14,11],[-34,-20,8],[34,-14,12],[54,-10,8],[-70,-8,8]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="#fff" stroke="#9fd8e6" stroke-width="2"/>`).join("") + goz(-76) + goz(80));
  return s;
}
/* romok: más-más törmelék, a név titok */
function rom5(k) {
  const ko = (d, f = "#8b8db4") => `<path d="${d}" fill="${f}" stroke="#40395f" stroke-width="4" stroke-linejoin="round"/>`, hin = (x, h) => `<path d="M${x},74 q-14,${-h*.35} 0,${-h*.6} t2,${-h*.4}" stroke="#3f7f6d" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  const csonk = (x, h) => ko(`M${x-22},80 L${x-18},${-h} l10,-12 l9,9 l10,-13 l9,10 L${x+24},80 Z`);
  const r = { kapu: ko("M-150,80 C-160,10 -110,-60 -40,-78 L-28,-34 C-70,-20 -98,20 -92,80 Z") + ko("M-28,-82 l34,2 l-6,40 l-24,-4 Z","#a79dc4") + csonk(120,30) + [[-128,20],[-96,-26]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="8" fill="#b9a468" stroke="#40395f" stroke-width="3"/>`).join(""),
    korall: ko("M-190,80 L-176,12 H150 L176,80 Z") + korallAg(-70,14,.95,"#b9b3cf","#5a527a") + korallAg(70,16,.7,"#a9b9c4","#4f5f7a"),
    kut: ko("M-130,80 C-150,20 -96,-38 -20,-46 L96,20 C80,60 40,76 20,80 Z","#a79dc4") + `<ellipse cx="38" cy="-14" rx="72" ry="17" transform="rotate(30 38 -14)" fill="#5a527a" stroke="#40395f" stroke-width="4"/>` + csonk(160,24),
    furdo: csonk(-170,20) + csonk(-84,66) + csonk(6,34) + csonk(92,82) + ko("M130,80 q10,-60 70,-52 q22,20 18,52 Z","#a79dc4") }[k];
  return `<g class="rom">` + (k === "istallo" ? romok().replace('<g class="rom">','<g>').replace(/<ellipse class="ragyog".*?\/>/,"") : r + `<path d="M-150,${k==="korall"?18:40} q16,16 30,2 q12,16 34,0" stroke="#6fa57c" stroke-width="9" fill="none" stroke-linecap="round"/>` + hin(-206,80) + hin(48,60) + hin(200,96)) + `</g>`;
}
const HELY = {
  korall: {n:"Korallkert", x:345, y:322, s:.42, m:345, f:epKorall, l:["Szikla","Virágágyás","Homokos emelet","Korallív","Bal korallfák","Jobb korallfák","Óriáskagyló gyönggyel","Medúzalámpák, csikó"], elo:() => medusza(-170,-250,.95,"#ffc2dc",0) + medusza(176,-270,.85,"#c9b8ff",-1.3) + medusza(0,-196,.7,"#ffe39a",-2.4)},
  furdo: {n:"Hullámfürdő", x:668, y:318, s:.42, m:385, f:epFurdo, l:["Szikla","Türkiz falak","Két torony","Boltívek","Hullámtető","Toronysapkák","Medence, lámpák","Gőz, fény, fürdőző póni"], elo:() => buborekok(0,-20,5,200)},
  istallo: {n:"Kagyló-istálló", x:190, y:455, s:.56, m:395, f:epIstallo, l:["Szikla","Falak","Kis torony","Kék toronysapka","Ajtó, ablakok","Nagy kagylótető","Borostyán, lámpák","Fény, hazajön a kiscsikó"], elo:() => `<circle class="ragyog" cx="0" cy="-60" r="80" fill="url(#nLamp)" opacity=".6"/>`},
  kut: {n:"Gyöngy-szökőkút", x:822, y:455, s:.56, m:345, f:epKut, l:["Szikla","Kerek medence","Oszlop","Nagy tál","Kis oszlop, kis tál","Kagyló","Gyöngy, csikóhal-szobrok","Megindul a víz"], elo:() => `<circle class="ragyog" cy="-304" r="70" fill="url(#nLamp)"/>` + buborekok(0,-40,6,260)},
  kapu: {n:"Patkó-kapu", x:505, y:566, s:.58, m:395, f:epKapu, l:["Szikla","Két talapzat","Bal ív","Jobb ív","Az ív teteje","Arany patkószögek","Virágfüzér, zászlók","Fény, megjön az öreg póni"], elo:() => `<circle class="ragyog" cx="-206" cy="-86" r="50" fill="url(#nLamp)"/><circle class="ragyog" cx="206" cy="-86" r="50" fill="url(#nLamp)"/>`} };
const SOR = ["korall","furdo","istallo","kut","kapu"];
/* íves kőhíd két sziget között */
function hidU(x1, y1, x2, y2, e, w) {
  const mx = (x1+x2)/2, my = (y1+y2)/2 - e*2, Q = t => [(1-t)*(1-t)*x1+2*t*(1-t)*mx+t*t*x2, (1-t)*(1-t)*y1+2*t*(1-t)*my+t*t*y2];
  const d = `M${x1},${y1} Q${mx},${my} ${x2},${y2}`; let s = `<path d="${d} L${x2},${y2+w} Q${mx},${my+w*1.3} ${x1},${y1+w} Z" fill="#b994c4" stroke="${V}" stroke-width="2.4" stroke-linejoin="round"/><path d="${d}" stroke="${V}" stroke-width="${w*.8+4}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#ffe6d2" stroke-width="${w*.8}" fill="none" stroke-linecap="round"/>`;
  for (let i = 0; i <= 6; i++) { const q = Q(i/6); s += `<path d="M${q[0]},${q[1]+w*.3} v${-w*.95}" stroke="${V}" stroke-width="3"/>`; }
  s += `<path d="M${x1},${y1-w*.65} Q${mx},${my-w*.65} ${x2},${y2-w*.65}" stroke="${V}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${x1},${y1-w*.65} Q${mx},${my-w*.65} ${x2},${y2-w*.65}" stroke="#fff6e6" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const q = Q(.5); return s + `<path d="M${q[0]},${q[1]} v-34" stroke="${V}" stroke-width="3.4"/>` + lampa(q[0],q[1]-46,.55);
}
/* hátrafelé futó palánkhíd: elöl széles, hátul keskeny */
function hidV(x1, y1, w1, x2, y2, w2, ki) {
  const n = 9, P = t => { const h = Math.sin(Math.PI*t)*16; return [x1+(x2-x1)*t + Math.sin(Math.PI*t)*ki, y1+(y2-y1)*t - h, w1+(w2-w1)*t]; }, sor = Array.from({length:n+1}, (_, i) => P(i/n));
  const el = o => sor.map(q => `${(q[0]+o*q[2]/2).toFixed(1)},${q[1].toFixed(1)}`), B = el(-1), J = el(1);
  let s = `<path d="M${B.join(" L")} L${J.slice().reverse().join(" L")} Z" transform="translate(0,9)" fill="#7a5a9a" stroke="${V}" stroke-width="3" stroke-linejoin="round"/>`;
  for (let i = n-1; i >= 0; i--) s += `<path d="M${B[i]} L${J[i]} L${J[i+1]} L${B[i+1]} Z" fill="${mix("#fff0d8","#d9a9c0",i/n)}" stroke="${V}" stroke-width="1.8" stroke-linejoin="round"/>`;
  for (const o of [-1,1]) { const f = sor.map(q => [q[0]+o*q[2]/2, q[1], q[2]*.42]); for (const i of [0,3,6,9]) s += `<path d="M${f[i][0]},${f[i][1]} v${-f[i][2]}" stroke="${V}" stroke-width="${(f[i][2]*.24).toFixed(1)}" stroke-linecap="round"/>`; const d = "M" + f.map(q => `${q[0].toFixed(1)},${(q[1]-q[2]).toFixed(1)}`).join(" L"); s += `<path d="${d}" stroke="${V}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#ffe08a" stroke-width="2" fill="none" stroke-linecap="round"/>`; }
  return s;
}
const HIDAK = [["korall","furdo",() => hidU(438,324,576,322,24,15)],["istallo","korall",() => hidV(292,440,46,322,350,24,16)],["kut","furdo",() => hidV(716,440,46,692,346,24,-16)],["istallo","kapu",() => hidV(398,556,50,322,470,32,8)],["kapu","kut",() => hidV(612,556,50,690,470,32,-8)]];
function hatterSz(csoda) {
  let s = `<rect x="-900" y="-700" width="2800" height="702" fill="#4a5ab5"/><rect x="-900" width="2800" height="640" fill="url(#nEg)"/><rect x="-900" y="236" width="2800" height="404" fill="#ffe3b3"/>`;
  for (let i = 0; i < 40; i++) s += `<circle cx="${rnd()*1000}" cy="${rnd()*130}" r="${.7+rnd()*1.5}" fill="#fff" opacity="${.4+rnd()*.6}"/>`;
  s += `<circle cx="800" cy="222" r="300" fill="url(#nNap)"/>` + felhoN(330,70,.7,.6) + felhoN(660,54,.6,.55);
  s += `<path d="M150,240 C230,170 300,214 360,196 C420,182 450,226 500,240 Z" fill="#a996dc" opacity=".45"/><path d="M560,240 C640,196 700,220 760,204 C820,192 860,230 900,240 Z" fill="#d9a7cf" opacity=".5"/>`;
  s += `<rect x="-900" y="238" width="2800" height="402" fill="url(#nViz)"/><rect x="-900" y="638" width="2800" height="700" fill="#1d4d80"/>`;
  for (let i = 0; i < 44; i++) { const t = i/44, y = 242 + t*t*380, w = 12 + t*80*rnd() + 18*t; s += `<path d="M${790-t*120 + (rnd()-.5)*(60+t*260) - w/2},${y} q${w/2},${-3-t*3} ${w},0 q${-w/2},${3+t*3} ${-w},0" fill="#fff0c4" opacity="${.3+rnd()*.5}"/>`; }
  for (let i = 0; i < 46; i++) { const t = rnd(), y = 252 + t*370, w = 16 + t*60; s += `<path d="M${rnd()*960},${y} q${w/2},-5 ${w},0" stroke="#d6fbf5" stroke-width="${1.2+t*2}" fill="none" opacity="${.2+rnd()*.4}" stroke-linecap="round"/>`; }
  /* épülő csoda a főcsatorna végén (a közös tér onnan nézve): koppintásra oda visz */
  s += `<g class="tavcs l${csoda.lepes}${csoda.lepes < 7 ? " ures" : ""}" role="button" tabindex="0" aria-label="Közös tér"><rect x="425" y="96" width="160" height="176" fill="#fff" opacity="0"/><ellipse class="tavfeny" cx="505" cy="252" rx="100" ry="24" fill="url(#nLamp)" opacity=".5"/><g transform="translate(505,238) scale(.27)"><g class="csrom">${romCs()}</g>${lepesig(CSODA_RAJZ[csoda.id](), csoda.lepes)}</g></g><path d="M425,256 ${"q8,-6 16,0 t16,0 ".repeat(5)}" stroke="#f4fffb" stroke-width="2.4" fill="none"/>`;
  return s;
}
/* ================= KÖZÖS TÉR: a főcsatorna vége ================= */
const CSODA_RAJZ = { torony: csTorony };
const lepesig = (s, l) => s.replace(/class="ep" data-n="(\d)"/g, (m, n) => +n <= l ? m.replace("ep", "ep van") : m);
/* a csoda romja: ugyanaz mind a hétnél (a név titok, amíg nem kész) */
function romCs() {
  const ko = (d, f) => `<path d="${d}" fill="${f}" stroke="#40395f" stroke-width="4" stroke-linejoin="round"/>`;
  return `<ellipse class="ragyog" cy="30" rx="270" ry="110" fill="url(#nLamp)" opacity=".5"/>` +
    ko("M-190,80 L-184,-26 l12,-12 l14,10 l12,-20 l16,12 l4,116 Z","#8b8db4") + ko("M-96,80 L-60,18 L34,-16 L56,24 L20,80 Z","#a79dc4") + ko("M92,80 V4 l14,-14 l12,12 l16,-20 l14,16 v82 Z","#8b8db4") + ko("M176,80 l12,-46 l34,-8 l16,54 Z","#a79dc4") +
    `<path d="M-182,-16 q12,16 24,2 q10,18 30,0 M-58,22 Q-10,0 36,-10" stroke="#6fa57c" stroke-width="8" fill="none" stroke-linecap="round"/>` + futo("M-110,64 C-80,30 -50,30 -20,2 C0,-14 20,-12 40,-24", 20) +
    [[-214,80],[74,70],[160,96],[250,60]].map(q => `<path class="hinta" d="M${q[0]},74 q-14,${-q[1]*.35} 0,${-q[1]*.6} t2,${-q[1]*.4}" stroke="#3f7f6d" stroke-width="7" fill="none" stroke-linecap="round"/>`).join("");
}
function terHatter() {
  let s = `<rect x="-900" y="-700" width="2800" height="702" fill="#4a5ab5"/><rect x="-900" width="2800" height="620" fill="url(#nEg)"/>`;
  for (let i = 0; i < 34; i++) s += `<circle cx="${(rnd()*1000).toFixed(0)}" cy="${(rnd()*170).toFixed(0)}" r="${(.7+rnd()*1.5).toFixed(1)}" fill="#fff" opacity="${(.4+rnd()*.6).toFixed(2)}"/>`;
  s += `<circle cx="830" cy="285" r="320" fill="url(#nNap)"/>` + felhoN(130,150,1.1,.7) + felhoN(890,120,.9,.75);
  s += `<path d="M-40,302 C60,210 130,262 190,236 C250,205 300,270 380,302 Z M620,302 C700,250 760,262 820,240 C880,222 960,270 1060,302 Z" fill="#a996dc" opacity=".5"/><rect x="-900" y="300" width="2800" height="340" fill="url(#nViz)"/>`;
  for (let i = 0; i < 30; i++) { const t = i/30, y = 304 + t*t*270, w = 16 + t*80*rnd() + 20*t; s += `<path d="M${(830 + (rnd()-.5)*(60+t*230) - w/2).toFixed(0)},${y.toFixed(0)} q${(w/2).toFixed(0)},${(-3-t*3).toFixed(1)} ${w.toFixed(0)},0 q${(-w/2).toFixed(0)},${(3+t*3).toFixed(1)} ${(-w).toFixed(0)},0" fill="#fff0c4" opacity="${(.3+rnd()*.5).toFixed(2)}"/>`; }
  for (let i = 0; i < 28; i++) { const t = rnd(), y = 318 + t*250, w = 20 + t*60; s += `<path d="M${(rnd()*960).toFixed(0)},${y.toFixed(0)} q${(w/2).toFixed(0)},-5 ${w.toFixed(0)},0" stroke="#d6fbf5" stroke-width="${(1.2+t*2).toFixed(1)}" fill="none" opacity="${(.2+rnd()*.4).toFixed(2)}" stroke-linecap="round"/>`; }
  return s;
}
/* a két szomszéd hely: arany felhő takarja a következő csodákat */
const aranyFelho = (x, y, m) => `<g class="felhohely" role="button" tabindex="0" aria-label="Felhő"><circle class="ragyog" cx="${x}" cy="${y-24*m}" r="${120*m}" fill="url(#nLamp)" opacity=".8"/><g class="lebeg">${(felhoN(x-46*m,y,m*.8,1) + felhoN(x+44*m,y+8*m,m*.72,1)).replace(/nFelho/g,"gFelhoA")}</g></g>`;
/* rakpart: kőperem (rajta a 15 téglahely) és a tér kövezete */
function rakpart() {
  let s = `<rect x="-900" y="586" width="2800" height="900" fill="url(#gTer)"/>`;
  for (let i = -16; i <= 16; i++) s += `<path d="M${500+i*64},598 L${500+i*150},900" stroke="#8f6a9c" stroke-width="2" opacity=".28"/>`;
  [616,650,704,790].forEach(y => { s += `<path d="M-900,${y} H1900" stroke="#8f6a9c" stroke-width="2" opacity=".28"/>`; });
  s += `<rect x="-900" y="585" width="2800" height="13" fill="#fff1d6" stroke="${V}" stroke-width="2.6"/><path d="M-900,601 H1900" stroke="#5b2c68" stroke-width="5" opacity=".18"/>`;
  for (let i = -21; i <= 29; i++) s += `<path d="M${i*62+20},586 v11" stroke="#b98fb5" stroke-width="2"/>`;
  const oszlop = (x, t) => `<path d="M${x},590 V436 q0,-18 ${18*t},-18 h${16*t}" stroke="${V}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M${x},590 V436 q0,-18 ${18*t},-18 h${16*t}" stroke="#e2ae46" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${x-13},592 q13,-20 26,0 Z" fill="url(#nArany)" stroke="${V}" stroke-width="2.6"/>` + lampa(x+34*t, 418, .9);
  return s + oszlop(172, 1) + oszlop(828, -1);
}
const DEF4 = `<defs>${lg("gFelhoA",[[0,"#fffbe6"],[.5,"#ffe7a6"],[.8,"#fbcdb4",.95],[1,"#e9b6d0",0]])}${lg("gTer",[[0,"#f6dccb"],[.12,"#e6bfc6"],[.5,"#a98ac0"],[1,"#7a68ad"]])}</defs>`;
const TETCS = [66,40,150,262,338,346,440,452];   /* meddig ér a csoda az n. lépés után (a tábla és a buborék e fölé kerül) */
const TER = { x: 500, y: 478, s: .95 };
const negyed = (x, t) => `<g transform="translate(${x},252) scale(${t},1)" opacity=".85">${tavoliPalota().replace(/class="ragyog"/g,"")}</g>`;
const nev = s => s.replace(/ id="([^"]+)"/g, ' id="pp-$1"').replace(/url\(#/g, "url(#pp-").replace(/ class="([^"]+)"/g, (m, c) => ' class="' + c.trim().split(/\s+/).map(x => "pp-" + x).join(" ") + '"');
const MAGAS = [100,70,190,250,300,330,350,370];   /* meddig ér az épület az n. tégla után (a buborék e fölé kerül) */
const PART = `<path d="M-900,604 L-20,590 C50,560 150,566 214,590 C250,606 262,624 268,660 V900 H-900 Z" fill="url(#nMoha)" stroke="#3e6b5c" stroke-width="3.4"/><path d="M-900,640 L-20,622 C60,600 160,606 236,640 V900 H-900 Z" fill="#3f7f6d" opacity=".45"/>`;
return {
  SOR: SOR, HIDAK: HIDAK.map(h => [h[0], h[1]]), HELY: HELY,
  teteje: (k, n) => HELY[k].y - HELY[k].s * (n >= 8 ? HELY[k].m : MAGAS[n]),
  defs: () => nev(DEF + DEF2 + DEF3 + DEF4 + `<defs><clipPath id="cMed"><rect x="-200" y="-300" width="400" height="296"/></clipPath></defs>`),
  hatter: csoda => { mag = 7; return nev(hatterSz(csoda) + Array.from({length:9}, (_, i) => `<path class="csill" style="animation-delay:${(-rnd()*3.4).toFixed(2)}s" d="M${(640+rnd()*160).toFixed(0)},${262+i*26} q18,-5 36,0" stroke="#fff6d8" stroke-width="3" fill="none" stroke-linecap="round"/>`).join("")); },
  tavol: () => nev(`${negyed(906,.95)}${negyed(92,-.95)}<g>${felhoN(70,246,1,.98)}${felhoN(158,262,.6,.95)}</g><g class="felhoJ">${felhoN(925,246,1.05,.98)}${felhoN(836,262,.62,.95)}</g>`),
  hidak: () => nev(HIDAK.map(h => `<g class="hid" data-a="${h[0]}" data-b="${h[1]}">${h[2]()}</g>`).join("")),
  rom: k => nev(rom5(k)),
  epulet: k => { mag = 7 + SOR.indexOf(k); return nev(HELY[k].f()); },
  elo: k => nev(HELY[k].elo()),
  keret: k => { mag = 11; const h = HELY[k]; return nev(`<g class="hely" data-k="${k}" role="button" tabindex="0" transform="translate(${h.x},${h.y}) scale(${h.s})"><rect x="-250" y="-260" width="500" height="340" fill="#fff" opacity="0"/><ellipse class="ragyog romf" cy="30" rx="260" ry="110" fill="url(#nLamp)" opacity=".5"/><g class="test" clip-path="url(#cViz)"></g><g class="elo"></g><path d="M-272,66 ${"q11.3,-13 22.6,0 t22.6,0 ".repeat(12)}" stroke="#f4fffb" stroke-width="6" fill="none" stroke-linecap="round"/><g class="csobb" fill="#f4fffb">${Array.from({length:26}, (_, i) => `<circle cx="${-262+i*21}" cy="${(50-rnd()*70).toFixed(0)}" r="${(5+rnd()*12).toFixed(0)}"/>`).join("")}</g></g>`); },
  part: () => nev(PART),
  /* a közös tér: háttér, a csoda (rom + 7 lépés), a két felhő mögötti hely, a rakpart; a téglahelyek, unikornisok: paripantisz-ter.js */
  ter: cs => { mag = 23; return nev(terHatter() + aranyFelho(96,326,.8) + aranyFelho(906,322,.72) +
    `<g class="cshely" role="button" tabindex="0" transform="translate(${TER.x},${TER.y}) scale(${TER.s})"><rect x="-250" y="-440" width="500" height="520" fill="#fff" opacity="0"/><g clip-path="url(#cViz)"><g class="csrom">${romCs()}</g>${CSODA_RAJZ[cs]()}</g><path d="M-298,66 ${"q12.4,-13 24.8,0 t24.8,0 ".repeat(12)}" stroke="#f4fffb" stroke-width="4.5" fill="none" stroke-linecap="round"/>` +
    `<g class="csobb" fill="#f4fffb">${Array.from({length:30}, (_, i) => `<circle cx="${-290+i*20}" cy="${(50-rnd()*70).toFixed(0)}" r="${(4+rnd()*11).toFixed(0)}"/>`).join("")}</g></g><g class="villan"><circle cx="500" cy="280" r="330" fill="url(#nLamp)"/></g>` + rakpart()); },
  terTeto: l => TER.y - TER.s * TETCS[l],
  tavTeto: l => 238 - .27 * TETCS[l],
  terOreg: () => nev(`<g class="oreg" role="button" tabindex="0" aria-label="Öreg póni">${pon({x:206,y:618,sc:.56,flip:true,kabat:"#e9e6ee",hi:"#ffffff",lo:"#bdb5c9",sorony:"#f4f2f7",oreg:true,holmi:"sal"})}<rect x="160" y="530" width="82" height="94" fill="#fff" opacity="0"/></g>`),
  /* az odú polcára: a csoda kicsiben, saját azonosítókkal (a két rajz egyszerre is a lapon lehet) */
  makett: (cs, l) => { mag = 31; return nev(DEF + DEF2 + `<g class="csrom">${romCs()}</g>` + lepesig(CSODA_RAJZ[cs](), l)).replace(/ id="pp-/g, ' id="ppm-').replace(/url\(#pp-/g, "url(#ppm-"); },
  eloter: () => nev(korallAg(18,648,.8,"#6b3f86","#3a2559") + korallAg(958,652,1.2,"#a1476f","#4a2350") + korallAg(884,656,.7,"#7a4a96","#3a2559")),
  oreg: () => nev(`<g class="oreg" role="button" tabindex="0">${pon({x:196,y:626,sc:.68,flip:true,kabat:"#e9e6ee",hi:"#ffffff",lo:"#bdb5c9",sorony:"#f4f2f7",oreg:true,holmi:"sal"})}<rect x="150" y="520" width="80" height="112" fill="#fff" opacity="0"/></g>`)
};
}
