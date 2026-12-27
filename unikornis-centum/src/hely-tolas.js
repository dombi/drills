/* ═════════════════ 6j0b2) 📱 OLDALRA NÉZÉS a tájon és a közelképeken (2026-12-19; terv: terv/kastely-elocsarnok-terv.html 5. pont, Telefon) ═════════════════
   Álló telefonon a „cover” nézet (helyNezet, hely.js) a képnek csak egy részét mutatja: ami oldalt van, lemaradna. Itt a nézet oldalra megy:
   • két nyíl a kép szélén (csak ott, amerre még van mit látni; ha arra világít a következő hely, a nyíl is világít) · ujjal húzva is
   • az unikornissal együtt megy (helySetalPont hívja) · belépéskor odanéz, ahol a következő hely világít
   Ahol a zóna egésze kifér (laptop, fekvő telefon), itt semmi nem történik.
   Mozgás közben a kép egyszer rajzolódik ki szélesebben, és CSS-eltolás viszi (mint a helyZoom), így gyenge telefonon is egyenletes. */
var HELY_TOL_MS = 520;
function helyTolHatar(M) {   /* a nézet bal szélének lehetséges helyei: [legkisebb, legnagyobb], vagy null, ha minden látszik */
  var K = M.H.kep, z = K.zona, k = K.kifestve || [0, 0, K.w, K.h], w = M.nezet[2];
  var a = Math.max(k[0], z[0] * K.w), b = Math.min(k[0] + k[2], (z[0] + z[2]) * K.w) - w;
  return b - a < 40 ? null : [a, b];
}
function helyTolX(M, kozep) { var h = M.tol; return Math.max(h[0], Math.min(h[1], kozep - M.nezet[2] / 2)); }
function helyTolAllit(M, x) {   /* azonnal */
  M.nezet = [x, M.nezet[1], M.nezet[2], M.nezet[3]];
  var st = M.svg.style; st.width = ""; st.transform = ""; st.willChange = "";
  helyViewBox(M, M.nezet); helyTolNyilak(M);
}
/* a széles kép: a → b között minden látszik; utána csak a CSS-eltolás változik */
function helyTolSzeles(M, a, b) {
  var bal = Math.min(a, b), w = Math.abs(b - a) + M.nezet[2], k = M.host.clientWidth / M.nezet[2], st = M.svg.style;
  M.svg.setAttribute("viewBox", [bal, M.nezet[1], w, M.nezet[3]].map(function (n) { return n.toFixed(1); }).join(" "));
  st.width = (w * k).toFixed(1) + "px"; st.transformOrigin = "0 0"; st.willChange = "transform";
  return function (x) { st.transform = "translateX(" + ((bal - x) * k).toFixed(1) + "px)"; };
}
function helyTolOda(M, kozep) {
  if (!M.tol || M.huz) return;
  var a = M.nezet[0], b = helyTolX(M, kozep), tok = M.tolTok = {};
  if (Math.abs(b - a) < 4) return;
  if (nyugiMod() || window.__UC_GYORS) { helyTolAllit(M, b); return; }
  var megy = helyTolSzeles(M, a, b), t0 = performance.now(); megy(a);
  requestAnimationFrame(function lep(most) {
    if (M.tolTok !== tok || !M.svg.isConnected) return;
    var t = Math.max(0, Math.min(1, (most - t0) / HELY_TOL_MS)), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    M.nezet[0] = a + (b - a) * e; megy(M.nezet[0]);
    if (t < 1) requestAnimationFrame(lep); else helyTolAllit(M, b);
  });
}
function helyTolAll(M) { if (M.tol && M.tolTok) { M.tolTok = null; helyTolAllit(M, M.nezet[0]); } }   /* ráközelítés előtt: a kép ott marad, ahol tart */
function helyTolNyilak(M) {
  M.host.querySelectorAll(".hely-tol").forEach(function (g) {
    var ir = +g.getAttribute("data-ir"), van = !!M.tol && (ir < 0 ? M.nezet[0] - M.tol[0] > 20 : M.tol[1] - M.nezet[0] > 20), x0 = M.nezet[0], x1 = x0 + M.nezet[2];
    g.style.display = van ? "" : "none";
    g.classList.toggle("hiv", van && M.H.helyek.some(function (h) { var x = h.x * M.H.kep.w; return !h.nincs && (M.jel[h.id] || {}).ny === "vil" && (ir < 0 ? x < x0 : x > x1); }));
  });
}
/* a helyRajzol végén és ablakméret-változáskor; kozep: mire nézzen */
function helyTolBe(M, kozep) {
  M.tolTok = null; M.tol = helyTolHatar(M);
  if (M.tol) helyTolAllit(M, helyTolX(M, kozep == null ? M.pos[0] : kozep)); else { M.svg.style.width = ""; helyTolNyilak(M); }
  if (M.tolKesz) return; M.tolKesz = true;
  [-1, 1].forEach(function (ir) {
    var g = el("button", "hely-tol " + (ir < 0 ? "bal" : "jobb")); g.setAttribute("data-ir", ir); g.setAttribute("aria-label", ir < 0 ? "Nézz balra" : "Nézz jobbra");
    g.innerHTML = '<svg viewBox="-12 -16 24 32"><path d="M-6 -12 L7 0 L-6 12" transform="scale(' + ir + ' 1)" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    g.addEventListener("click", function (e) { e.stopPropagation(); hangGomb(); helyTolOda(M, M.nezet[0] + M.nezet[2] * (ir < 0 ? -.25 : 1.25)); });
    M.host.appendChild(g);
  });
  helyTolNyilak(M);
  /* ujjal (egérrel) húzva: 10 képpont után húzás, alatta koppintás marad */
  var h = null;
  M.svg.addEventListener("pointerdown", function (e) { M.huzott = false; if (M.tol && e.isPrimary) h = { x: e.clientX, n: M.nezet[0], id: e.pointerId }; });
  window.addEventListener("pointermove", mozog); window.addEventListener("pointerup", veg); window.addEventListener("pointercancel", veg);
  function mozog(e) {
    if (!M.svg.isConnected) { le(); return; }
    if (!h || e.pointerId !== h.id || !M.tol) return;
    var d = e.clientX - h.x; if (!M.huz && Math.abs(d) < 10) return;
    if (!M.huz) { M.tolTok = null; M.huz = helyTolSzeles(M, M.tol[0], M.tol[1]); }
    M.nezet[0] = Math.max(M.tol[0], Math.min(M.tol[1], h.n - d * M.nezet[2] / M.host.clientWidth)); M.huz(M.nezet[0]);
  }
  function veg(e) { if (!M.svg.isConnected) { le(); return; } if (!h || e.pointerId !== h.id) return; h = null; if (M.huz) { M.huz = null; M.huzott = true; helyTolAllit(M, M.nezet[0]); setTimeout(function () { M.huzott = false; }, 60); } }
  function le() { window.removeEventListener("pointermove", mozog); window.removeEventListener("pointerup", veg); window.removeEventListener("pointercancel", veg); }
  M.svg.addEventListener("click", function (e) { if (M.huzott) { M.huzott = false; e.stopImmediatePropagation(); } }, true);
}
/* belépés után: ha a következő (világító) hely nem látszik, a kép odanéz */
function helyTolKovetkezo(M) {
  if (!M.tol) return;
  var v = M.H.helyek.filter(function (h) { return !h.nincs && (M.jel[h.id] || {}).ny === "vil"; })[0]; if (!v) return;
  var x = v.x * M.H.kep.w, f = v.w * M.H.kep.w / 2; if (x - f > M.nezet[0] && x + f < M.nezet[0] + M.nezet[2]) return;
  setTimeout(function () { if (VILAG_M === M && M.svg.isConnected && !M.fut && !M.huz && !M.szolVar) helyTolOda(M, x); }, 900);   /* szolVar: az unikornis épp mond valamit, a kép nála marad (szol.js) */
}
