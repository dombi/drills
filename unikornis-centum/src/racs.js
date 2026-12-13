/* ============ 6j4i) 🔔 RÁCS-MODUL — a Dallam-tér megértető pályáinak közös rácsa (1. kódkör, 2026-12-13) ============
   Terv: terv/dallam-ter-tervlap.html 1. pont (✅ mind A, 2026-12-13). Egy rajzolt rács (sor × oszlop, legfeljebb 10 × 10) a
   jelenet-motoron (jelenet.js): a tábla, a beírás, a Kész gomb, az unikornis, a hiba-lépcső a motoré; a rács maga EGY GYÁR:
     racsPalya(bor, { kep, hatter, darab, cel, ... }) → GEN["racs-<bor>"] + JELENETEK["racs-<bor>"] (a recept alap.tipus-a).
   A darabok „bőre” pályánként más (csengő a lugason, később csillámkő, galamb, mézeskalács, szék); új bőr = egy rajz-függvény.
   Mozdulatok (mind koppintás, húzás nincs): 🔄 forgatás (a kerékre) · ✂️ vágás (sorközre / oszlopközre: szalag kerül oda, a két rész
   két színben csillog, mindkettő mellett a saját szorzata). A többi mozdulat (tükör, sor jön/megy, takarás, kirakás) a következő
   kódkörben jön, ugyanebbe a gyárba (x.forma szerint ágazik).
   Mondat: nyitott mondat négyzetekkel (Varga), soronként egy lépés (5 × 6 = □ → 2 × 6 = □ → 7 × 6 = □). Egyszerre egy négyzet vár
   (oda ül a motor táblája), a többi halványan; jó válasznál a négyzetben a szám + ✓, és a rész csengői megszólalnak. Jó válasznál
   nincs magyarázat ([[jo-valasznal-ne-magyarazz]]): a mozgás a magyarázat.
   Hiba-lépcső: 1. hiba → a kérdezett rész lüktet, a sorai végén a „lépcső” első két foka (6, 12, …) · 2. hibától → a lépcső az
   utolsó fok előtt áll meg („?”), a felirat lépésenként mondja (a választ nem).
   Kiskapu ellen: a mozdulat magában nem hoz jutalmat, csak a négyzet helyes kitöltése (gépi próba: gepi()).
   Megmarad és változik: a pálya alatt minden kész rács egy kis csengőt akaszt a lugas ívére (J.rcGyujt), a végén az egész lugas
   egyszerre szól; a rácsok mérete egy pályán belül nem ismétlődik (J.rcVolt). */

/* az ösvény sátrai (a recept stand-jai: racs-lugas1…4) */
VS_SZIN["racs-lugas1"] = { teto: "#fce49a", csik: "#fff", sotet: "#c9953a", cimer: "🔄" };
VS_SZIN["racs-lugas2"] = { teto: "#f6c4d2", csik: "#fff", sotet: "#b5607e", cimer: "🎀" };
VS_SZIN["racs-lugas3"] = { teto: "#cfe6f2", csik: "#fff", sotet: "#5f84b0", cimer: "✂️" };
VS_SZIN["racs-lugas4"] = { teto: "#d9cbe6", csik: "#fff", sotet: "#7a5ea8", cimer: "🔔" };

/* ═════════════════ ELRENDEZÉS (laptop + 📱 telefon, álló) ═════════════════
   g: a rács helye [x, y, w, h] · oszlop: a lugas két oszlopa · ivY / ivTeto: az ív két vége és a teteje · padlo: a fű széle ·
   t: a mondat-tábla (x = a szöveg jobb széle, y = az első sor, sor = sorköz, w × h = egy négyzet) · uni: az unikornis */
var RC_KEP = {
  teljes: { vb: "0 0 800 430", W: 800, H: 430, g: [146, 100, 336, 280], oszlop: [86, 530], ivY: 82, ivTeto: 24, padlo: 394,
            t: { x: 650, y: 128, sor: 62, w: 62, h: 42, jobb: true }, uni: [752, 418, .22, -1] },
  keskeny: { vb: "0 0 400 680", W: 400, H: 680, g: [74, 104, 292, 286], oszlop: [36, 372], ivY: 84, ivTeto: 30, padlo: 404,
             t: { x: 200, y: 458, sor: 58, w: 60, h: 40, jobb: false }, uni: [354, 664, .2, -1] }
};
function rcK() { return RC_KEP[JL && JL.keskeny ? "keskeny" : "teljes"]; }
var RC_SZIN = ["#f6c64f", "#9fd4f5"];   /* a vágás két része: arany a szalag fölött / balra, égkék alatta / jobbra */
var RC_FR = ' font-family="Fredoka,sans-serif" font-weight="600"';
function rcVar(f, ms, fn) { setTimeout(function () { if (JL && JL.f === f) fn(); }, lkCsokkent() || window.__UC_GYORS ? 0 : ms); }
function rcCsend() { return lkCsokkent() || window.__UC_GYORS; }

/* a rács mérete a képen (forgatás után a sor és az oszlop helyet cserél) */
function rcGeo(x, K) {
  var r = x.forg ? x.c : x.r, c = x.forg ? x.r : x.c, G = K.g;
  var cs = Math.min(G[2] / c, G[3] / r, 46), w = cs * c, h = cs * r, x0 = G[0] + (G[2] - w) / 2, y0 = G[1] + (G[3] - h) / 2;
  return { r: r, c: c, cs: cs, x0: x0, y0: y0, x1: x0 + w, y1: y0 + h };
}
/* melyik részben van a (sor, oszlop) cella: 0 | 1 | null (nincs vágás) */
function rcResz(v, i, j) { return !v ? null : v.t === "s" ? (i < v.k ? 0 : 1) : (j < v.k ? 0 : 1); }
/* a rész sorai: { sorok: [sorindex…], egy: egy sorban hány darab, x1: a sorok jobb vége } — a lépcsőhöz és a kiemeléshez */
function rcReszSorok(x, g, p) {
  var v = x.vag, sorok = [], i, a = 0, b = g.r, egy = g.c, x1 = g.x1, x0 = g.x0;
  if (v && (p === 0 || p === 1)) {
    if (v.t === "s") { if (p === 0) b = v.k; else a = v.k; }
    else { egy = p === 0 ? v.k : g.c - v.k; if (p === 0) x1 = g.x0 + v.k * g.cs; else x0 = g.x0 + v.k * g.cs; }
  }
  for (i = a; i < b; i++) sorok.push(i);
  return { sorok: sorok, egy: egy, x0: x0, x1: x1 };
}
/* a rész szorzata szövegben (sor × oszlop) */
function rcReszSzoveg(x, v, p) {
  if (v.t === "s") return (p === 0 ? v.k : x.r - v.k) + " × " + x.c;
  return x.r + " × " + (p === 0 ? v.k : x.c - v.k);
}
function rcReszErtek(x, v, p) { return v.t === "s" ? (p === 0 ? v.k : x.r - v.k) * x.c : x.r * (p === 0 ? v.k : x.c - v.k); }

/* ═════════════════ A MONDAT (lépések) ═════════════════ */
function rcLepesek(x) {
  var v = x.vag;
  if (x.forma === "forgat") { x.lepesek = [{ bal: x.r + " × " + x.c + " = " + x.c + " ×", v: x.r, resz: "sor" }]; return; }
  if (x.forma === "kuszob") { x.lepesek = [{ bal: x.r + " × " + x.c + " =", v: x.r * x.c, resz: "egesz" }]; return; }
  if (!v) {   /* még nincs vágás: a mondat alakja látszik, a számai nem */
    x.lepesek = [{ bal: "? × " + x.c + " =", v: null, resz: 0 }, { bal: "? × " + x.c + " =", v: null, resz: 1 }, { bal: x.r + " × " + x.c + " =", v: x.r * x.c, resz: "egesz" }];
    return;
  }
  x.lepesek = [{ bal: rcReszSzoveg(x, v, 0) + " =", v: rcReszErtek(x, v, 0), resz: 0 }, { bal: rcReszSzoveg(x, v, 1) + " =", v: rcReszErtek(x, v, 1), resz: 1 },
               { bal: x.r + " × " + x.c + " =", v: x.r * x.c, resz: "egesz" }];
}
/* a mondat-tábla helye: a leghosszabb sorhoz igazodik (laptopon a lugas jobb oszlopán túl, telefonon a rács alatt, középen) */
function rcTablaGeo(x, K) {
  var T = K.t, maxW = 0;
  x.lepesek.forEach(function (l) { maxW = Math.max(maxW, l.bal.length * 10.6); });
  var tx = T.jobb ? Math.max(T.x, K.oszlop[1] + 26 + maxW) : Math.round(K.W / 2 + (maxW - 14 - T.w) / 2);
  return { x: tx, y: T.y, sor: T.sor, w: T.w, h: T.h, maxW: maxW, dx: 12 + T.w / 2 };
}

/* ═════════════════ FELIRAT (hang nélkül is érthető: a felirat mondja ki a mozdulatot) ═════════════════ */
function rcUtasitas(x) {
  var i = x.kesz.length, l = x.lepesek[i], v = x.vag;
  if (x.fazis === "forgat") return "Fordítsd el a lugast! Koppints a kerékre!";
  if (x.fazis === "vag") return x.forma === "mas" ? "Van más vágás is? Köss szalagot két másik sor közé!" : "Köss szalagot két sor közé! Koppints oda, ahol kettévágnád.";
  if (x.fazis === "kesz" || !l) return "";
  if (l.resz === "sor") return "Hány csengő lóg egy sorban? Írd a négyzetbe!";
  if (x.forma === "kuszob") return "Hány csengő lóg a lugason? Ha segít, köss szalagot!";
  if (l.resz === 0) return v.t === "s" ? "Hány csengő lóg a szalag fölött?" : "Hány csengő lóg a szalagtól balra?";
  if (l.resz === 1) return v.t === "s" ? "És a szalag alatt?" : "És a szalagtól jobbra?";
  return "Hány csengő lóg az egész lugason?";
}
function rcFelirat(u) {
  if (!JL) return;
  JL.f.szoveg = JL.f.keplet = u;
  var b = $("buborek-feladat"); if (b) b.innerHTML = '<span class="bk-kerdes">' + kiiras(u) + '</span>';
}
function rcHibaMondat(x, l) {
  var seg = x.seg || 1, R = l.resz;
  if (R === "sor") return seg >= 2 ? "Hm. Kövesd a számokat a felső sorban!" : "Hm. Számold meg a fényes sort!";
  if (R === "egesz" && x.vag && x.kesz.length >= 2) return seg >= 2 ? "Hm. Add össze: " + x.kesz[0] + " + " + x.kesz[1] + "." : "Hm. A két rész együtt az egész lugas.";
  var S = rcReszSorok(x, rcGeo(x, rcK()), R === "egesz" ? null : R);
  if (seg >= 2) return "Hm. Minden sorban " + S.egy + " csengő. Kövesd a számokat a sorok végén!";
  return "Hm. Nézd a fényes részt: hány sor, és egy sorban hány csengő?";
}
function rcNaplo(x) { return { tipus: "racs", kerdes: x.forma + " " + x.r + "×" + x.c + (x.vag ? " " + x.vag.t + x.vag.k : ""), forma: "j" }; }
function rcKiir(x) { return x.forma === "forgat" ? x.r + " × " + x.c + " = " + x.c + " × " + x.r : x.r + " × " + x.c + " = " + (x.r * x.c); }

/* ═════════════════ A FELADAT (a gyár GEN-je) ═════════════════
   cfg.forma: forgat (3 × 8 = 8 × □) · vag5 (a szalag az 5. sor után) · vag (a gyerek vág) · mas (van más vágás? az előző halványan) ·
   kuszob (Odú-küszöb: csak a végeredmény; a vágás a gyerek eszköze, sor- vagy oszlopközre) */
/* a vágott (sor-)szám változatos, 4–8: a lényeg, hogy lássa, a rács többféleképp szeletelhető (producer, 12-13);
   a 9-es nem ide való — azt a Galambdúc adja: 10 sor − 1 sor. Az ötösnél vágáshoz legalább 6 sor kell. */
function rcMeret(forma) {
  if (forma === "forgat") return [veletlen(2, 4), veletlen(6, 9)];
  if (forma === "vag5") return [veletlen(6, 8), veletlen(3, 9)];
  if (forma === "kuszob") return [veletlen(4, 8), veletlen(6, 9)];
  return [veletlen(4, 8), veletlen(3, 9)];
}
function rcGen(bor) {
  return function (cfg) {
    var forma = cfg.forma || "vag", volt = J.rcVolt || (J.rcVolt = {}), m, n = 0;
    do { m = rcMeret(forma); } while ((volt[m[0] + "x" + m[1]] || volt[m[1] + "x" + m[0]]) && ++n < 40);   /* 3 × 8 és 8 × 3 egynek számít */
    volt[m[0] + "x" + m[1]] = 1;
    var x = { bor: bor, forma: forma, r: m[0], c: m[1], forg: false, vag: null, elozo: null, kesz: [], lepesek: [], fazis: "ir", seg: 0, jel: null, cseng: null };
    if (forma === "forgat") x.fazis = "forgat";
    if (forma === "vag5") x.vag = { t: "s", k: 5 };
    if (forma === "vag" || forma === "mas") x.fazis = "vag";
    if (forma === "mas") x.elozo = { t: "s", k: veletlen(2, x.r - 2) };
    rcLepesek(x);
    var u = rcUtasitas(x), helyes = x.lepesek[x.lepesek.length - 1].v;
    return { csalad: "jelenet", jelenet: "racs-" + bor, rc: x, kartyaHTML: '<span class="bk-kerdes">' + kiiras(u) + '</span>', szoveg: u, felolvas: u,
             helyes: helyes, keplet: u, tipp: "", naplo: rcNaplo(x) };
  };
}

/* ═════════════════ RAJZ-SEGÉDEK ═════════════════ */
/* 🔔 egy csengő: (cx, cy) a közepe, k a nagysága (k = 1: kb. 26 × 30), anim: a lengés (animateTransform) a belső <g>-n */
function rcCsengo(cx, cy, k, szin, anim) {
  var F = pcF;
  return '<g transform="translate(' + F(cx) + ' ' + F(cy) + ') scale(' + F(k) + ')"><g>' + (anim || '') +
    '<circle cy="-12" r="2.6" fill="none" stroke="#5a4a7a" stroke-width="1.6"/>' +
    '<path d="M-10 7Q-10 -9 0 -10Q10 -9 10 7Q11 10 13.5 10.5H-13.5Q-11 10 -10 7Z" fill="' + szin + '" stroke="#5a4a7a" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M-5.5 4Q-6.5 -4 -1.5 -6.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".75"/>' +
    '<circle cy="13" r="2.8" fill="#c99a2e" stroke="#5a4a7a" stroke-width="1.2"/></g></g>';
}
function rcLeng(kes, ism) {
  if (rcCsend()) return '';
  return '<animateTransform attributeName="transform" type="rotate" values="0 0 -12;17 0 -12;-14 0 -12;9 0 -12;-5 0 -12;0 0 -12" dur=".95s" begin="' + pcF(kes) + 's" repeatCount="' + (ism || 2) + '"/>';
}
/* 🎵 hangjegyek szállnak fel (x, y) fölött */
function rcHangjegyek(x, y, n) {
  if (rcCsend()) return '';
  var s = '', F = pcF;
  for (var i = 0; i < n; i++) {
    var dx = (i - (n - 1) / 2) * 26, kes = i * .22;
    s += '<g opacity="0"><animate attributeName="opacity" values="0;1;1;0" dur="1.6s" begin="' + F(kes) + 's" fill="freeze"/>' +
      '<animateTransform attributeName="transform" type="translate" values="' + F(x + dx) + ' ' + F(y) + ';' + F(x + dx + (i % 2 ? 8 : -8)) + ' ' + F(y - 70) + '" dur="1.6s" begin="' + F(kes) + 's" fill="freeze"/>' +
      '<path d="M0 0v-15l9 -3v15" fill="none" stroke="#8a4fd0" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="-2.5" cy="0" rx="4" ry="3" fill="#8a4fd0"/><ellipse cx="6.5" cy="-3" rx="4" ry="3" fill="#8a4fd0"/></g>';
  }
  return s;
}
function rcLukt(min, max, dur) { return rcCsend() ? '' : ltAnim("opacity", min + ";" + max + ";" + min, dur || "1.3s"); }
/* 🎀 szalag a sorközben: (x0 → x1) vízszintesen y-nál, bal végén masni; fugg: függőleges (x0 = a köz x-e, y0 → y1) */
function rcSzalag(a, b, y, halvany) {
  var F = pcF, m = (a + b) / 2, s = '<g' + (halvany ? ' opacity=".38"' : '') + ' stroke-linecap="round" stroke-linejoin="round">';
  s += '<path d="M' + F(a - 14) + ' ' + F(y) + 'Q' + F((a + m) / 2) + ' ' + F(y - 5) + ' ' + F(m) + ' ' + F(y) + 'T' + F(b + 14) + ' ' + F(y) + '" fill="none" stroke="#c0567f" stroke-width="8"/>' +
       '<path d="M' + F(a - 14) + ' ' + F(y) + 'Q' + F((a + m) / 2) + ' ' + F(y - 5) + ' ' + F(m) + ' ' + F(y) + 'T' + F(b + 14) + ' ' + F(y) + '" fill="none" stroke="#f17ea6" stroke-width="5"' + (halvany ? ' stroke-dasharray="7 6"' : '') + '/>';
  if (!halvany) s += '<path d="M' + F(a - 16) + ' ' + F(y) + 'q-16 -14 -20 0q4 14 20 0q16 -14 20 0q-4 14 -20 0Z" fill="#f17ea6" stroke="#c0567f" stroke-width="2"/>' +
       '<path d="M' + F(a - 18) + ' ' + F(y + 2) + 'l-8 18M' + F(a - 14) + ' ' + F(y + 2) + 'l6 17" stroke="#f17ea6" stroke-width="4" fill="none"/><circle cx="' + F(a - 16) + '" cy="' + F(y) + '" r="4" fill="#c0567f"/>';
  return s + '</g>';
}
function rcSzalagFugg(xk, a, b, halvany) {   /* a vízszintes szalag elforgatva: a masni fent */
  return '<g transform="translate(' + pcF(xk) + ' ' + pcF(a) + ') rotate(90)">' + rcSzalag(0, b - a, 0, halvany) + '</g>';
}
/* 🏷️ kis cédula a rész mellett (pl. „5 × 6”) */
function rcCimke(x, y, szoveg, anchor, halvany) {
  var F = pcF, w = szoveg.length * 10 + 16, x0 = anchor === "end" ? x - w : anchor === "middle" ? x - w / 2 : x;
  return '<g' + (halvany ? ' opacity=".45"' : '') + '><path d="' + phLap(x0, y - 15, x0 + w, y + 13, 6) + '" fill="#fffaf0" stroke="#8a6a52" stroke-width="1.8"/>' +
    '<text x="' + F(x0 + w / 2) + '" y="' + F(y + 6) + '" text-anchor="middle" font-size="18"' + RC_FR + ' fill="#4a3b7a">' + kiiras(szoveg) + '</text></g>';
}

/* ═════════════════ 🔔 A LUGAS BŐRE: háttér + a darab rajza ═════════════════ */
function rcLugasHatter(JL, K) {
  var F = pcF, W = K.W, H = K.H, L = K.oszlop[0], R = K.oszlop[1], iy = K.ivY, it = K.ivTeto, P = K.padlo, s = '';
  s += '<defs><linearGradient id="rc-eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe2fb"/><stop offset=".7" stop-color="#fde9da"/><stop offset="1" stop-color="#fff3e2"/></linearGradient>' +
       '<radialGradient id="rc-fenyfolt" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c8" stop-opacity=".9"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient></defs>';
  s += '<rect width="' + W + '" height="' + H + '" fill="url(#rc-eg)"/>';
  s += '<ellipse cx="' + F((L + R) / 2) + '" cy="' + F(it + 120) + '" rx="' + F((R - L) * .7) + '" ry="190" fill="url(#rc-fenyfolt)"/>';
  /* távoli dombok + a fű */
  s += '<path d="M0 ' + F(P - 86) + 'Q' + F(W * .15) + ' ' + F(P - 130) + ' ' + F(W * .33) + ' ' + F(P - 100) + 'Q' + F(W * .55) + ' ' + F(P - 140) + ' ' + F(W * .72) + ' ' + F(P - 104) + 'Q' + F(W * .88) + ' ' + F(P - 126) + ' ' + W + ' ' + F(P - 96) + 'V' + H + 'H0Z" fill="#ded2f0"/>';
  s += '<path d="M0 ' + F(P - 40) + 'Q' + F(W * .25) + ' ' + F(P - 70) + ' ' + F(W * .5) + ' ' + F(P - 46) + 'T' + W + ' ' + F(P - 50) + 'V' + H + 'H0Z" fill="#cfe7c2"/>';
  s += '<g filter="url(#lt-firka)"><path d="M0 ' + F(P) + 'Q' + F(W * .3) + ' ' + F(P - 9) + ' ' + F(W * .55) + ' ' + F(P) + 'T' + W + ' ' + F(P - 4) + 'V' + H + 'H0Z" fill="#bfe0a8" stroke="#7fb36e" stroke-width="2"/></g>';
  var vir = [[.06, 14, "#f6a5c0"], [.2, 24, "#fce49a"], [.42, 18, "#c9a8e6"], [.64, 26, "#f6a5c0"], [.84, 12, "#fce49a"], [.95, 22, "#c9a8e6"]];
  vir.forEach(function (v) { var vx = W * v[0], vy = P + v[1]; s += '<path d="M' + F(vx) + ' ' + F(vy + 8) + 'v-8" stroke="#7fb36e" stroke-width="2"/><circle cx="' + F(vx) + '" cy="' + F(vy - 2) + '" r="4.5" fill="' + v[2] + '" stroke="#8a6a7e" stroke-width="1"/>'; });
  /* szentjánosbogarak (mozognak: a gyerekek kinevetik a mozdulatlan képet) */
  [[.12, .18, 0], [.9, .26, .8], [.5, .08, 1.6], [.3, .5, 2.2], [.95, .62, 1.1]].forEach(function (b) {
    var bx = W * b[0], by = H * b[1];
    s += '<circle cx="' + F(bx) + '" cy="' + F(by) + '" r="3" fill="#fff6a8">' + (rcCsend() ? '' : '<animate attributeName="opacity" values=".2;1;.2" dur="2.4s" begin="' + b[2] + 's" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;6 -8;0 0" dur="5s" begin="' + b[2] + 's" repeatCount="indefinite"/>') + '</circle>';
  });
  /* a lugas: két oszlop + az ív, indák, lila fürtök */
  s += '<g filter="url(#lt-firka)" stroke="#5a4a7a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">';
  s += '<ellipse cx="' + F((L + R) / 2) + '" cy="' + F(P + 6) + '" rx="' + F((R - L) / 2 + 30) + '" ry="10" fill="#3c2a50" opacity=".1" stroke="none"/>';
  [L, R].forEach(function (ox) {
    s += '<path d="M' + F(ox - 9) + ' ' + F(P + 6) + 'V' + F(iy) + 'H' + F(ox + 9) + 'V' + F(P + 6) + 'Z" fill="#c99a6a"/>' +
         '<path d="M' + F(ox - 3) + ' ' + F(P) + 'V' + F(iy + 6) + '" stroke="#e2bd8f" stroke-width="3" fill="none"/>' +
         '<path d="M' + F(ox) + ' ' + F(P + 4) + 'C' + F(ox + 18) + ' ' + F(P - 40) + ' ' + F(ox - 18) + ' ' + F(P - 80) + ' ' + F(ox) + ' ' + F(P - 120) + 'S' + F(ox + 16) + ' ' + F(P - 200) + ' ' + F(ox) + ' ' + F(iy + 30) + '" stroke="#6f9e5a" stroke-width="3" fill="none"/>';
    [P - 30, P - 96, P - 160, P - 230].forEach(function (ly, i) { if (ly > iy + 20) s += '<ellipse cx="' + F(ox + (i % 2 ? 10 : -10)) + '" cy="' + F(ly) + '" rx="8" ry="4.5" transform="rotate(' + (i % 2 ? -30 : 30) + ' ' + F(ox + (i % 2 ? 10 : -10)) + ' ' + F(ly) + ')" fill="#9cc98a" stroke-width="1.4"/>'; });
  });
  var ivd = 'M' + F(L - 16) + ' ' + F(iy + 4) + 'Q' + F((L + R) / 2) + ' ' + F(2 * it - iy) + ' ' + F(R + 16) + ' ' + F(iy + 4);
  s += '<path d="' + ivd + '" fill="none" stroke="#5a4a7a" stroke-width="15"/><path d="' + ivd + '" fill="none" stroke="#c99a6a" stroke-width="10"/>';
  /* lombfüzér az íven + lila fürtök (lengenek) */
  for (var i = 0; i <= 12; i++) {
    var p = rcIvPont(K, i / 12);
    s += '<circle cx="' + F(p[0]) + '" cy="' + F(p[1] - 4) + '" r="' + (9 + (i % 3) * 2) + '" fill="' + (i % 2 ? "#9cc98a" : "#a7d99a") + '" stroke-width="1.6"/>';
  }
  [.14, .36, .64, .86].forEach(function (t, i) {
    var p = rcIvPont(K, t);
    s += '<g transform="translate(' + F(p[0]) + ' ' + F(p[1] + 4) + ')"><g>' + (rcCsend() ? '' : '<animateTransform attributeName="transform" type="rotate" values="-4 0 0;4 0 0;-4 0 0" dur="' + (3 + i * .4) + 's" repeatCount="indefinite"/>') +
      '<path d="M-9 0Q-11 18 0 34Q11 18 9 0Z" fill="#c9a8e6" stroke-width="1.6"/><circle cx="-3" cy="8" r="3" fill="#e2cdf5" stroke="none"/><circle cx="3" cy="16" r="3" fill="#e2cdf5" stroke="none"/><circle cx="0" cy="25" r="2.6" fill="#e2cdf5" stroke="none"/></g></g>';
  });
  return s + '</g>';
}
/* pont az íven (t: 0 = bal vége, 1 = jobb vége) */
function rcIvPont(K, t) {
  var L = K.oszlop[0] - 16, R = K.oszlop[1] + 16, y = K.ivY + 4, cx = (L + R) / 2, cy = 2 * K.ivTeto - K.ivY, u = 1 - t;
  return [u * u * L + 2 * u * t * cx + t * t * R, u * u * y + 2 * u * t * cy + t * t * y];
}
/* a pálya cél-tárgya: minden kész rács egy kis csengőt akaszt az ívre (csak a meglévők látszanak) */
function rcGyujtRajz(JL, x, K) {
  var n = Math.min(20, J && J.rcGyujt || 0), s = '', szin = ["#f6c64f", "#9fd4f5", "#f6a5c0", "#c9a8e6", "#a7d99a"];
  for (var i = 0; i < n; i++) {
    var p = rcIvPont(K, .1 + .8 * i / 19), uj = i === n - 1 && x.fazis === "kesz" && !rcCsend();
    s += '<g' + (uj ? ' opacity="0"><animate attributeName="opacity" values="0;1" dur=".6s" begin=".2s" fill="freeze"/>' : '>') +
      '<path d="M' + pcF(p[0]) + ' ' + pcF(p[1] + 2) + 'v9" stroke="#5a4a7a" stroke-width="1.4"/>' +
      rcCsengo(p[0], p[1] + 22, .62, szin[i % szin.length], x.vege ? rcLeng(i * .07, 3) : uj ? rcLeng(.3, 2) : '') + '</g>';
  }
  if (x.vege) { var t = rcIvPont(K, .5); s += rcHangjegyek(t[0], t[1] - 10, 5); }
  return s;
}

/* ═════════════════ A RÁCS ═════════════════ */
function rcRacsRajz(JL, x, K) {
  var g = rcGeo(x, K), F = pcF, cs = g.cs, s = '', i, j, v = x.vag;
  var L = K.oszlop[0], R = K.oszlop[1], kk = cs / 36;
  /* kiemelés (hiba után): a kérdezett rész lüktet */
  if (x.jel != null && x.jel !== "egesz-ossz") {
    if (x.jel === "sor") s += '<rect x="' + F(g.x0 - 6) + '" y="' + F(g.y0 - 2) + '" width="' + F(g.x1 - g.x0 + 12) + '" height="' + F(cs + 4) + '" rx="12" fill="#fff3a8" opacity=".7">' + rcLukt(.35, .8) + '</rect>';
    else {
      var S = rcReszSorok(x, g, x.jel === "egesz" ? null : x.jel);
      if (S.sorok.length) s += '<rect x="' + F(S.x0 - 6) + '" y="' + F(g.y0 + S.sorok[0] * cs - 2) + '" width="' + F(S.x1 - S.x0 + 12) + '" height="' + F(S.sorok.length * cs + 4) + '" rx="12" fill="#fff3a8" opacity=".7">' + rcLukt(.35, .8) + '</rect>';
    }
  }
  /* rudak (soronként egy, oszloptól oszlopig) — a forgó csoporton kívül: forgáskor elhalványulnak */
  s += '<g class="rc-rudak">';
  for (i = 0; i < g.r; i++) { var ry0 = g.y0 + i * cs + cs * .1; s += '<path d="M' + F(L + 9) + ' ' + F(ry0) + 'Q' + F((L + R) / 2) + ' ' + F(ry0 + 3) + ' ' + F(R - 9) + ' ' + F(ry0) + '" stroke="#8a6a4a" stroke-width="' + F(Math.max(2.2, cs * .08)) + '" fill="none" stroke-linecap="round"/>'; }
  s += '</g><g class="rc-racs-g">';
  /* a csengők */
  for (i = 0; i < g.r; i++) {
    var ry = g.y0 + i * cs + cs * .1;
    for (j = 0; j < g.c; j++) {
      var cx = g.x0 + (j + .5) * cs, cy = g.y0 + (i + .5) * cs + cs * .06, p = rcResz(v, i, j);
      var szin = p == null ? RC_SZIN[0] : RC_SZIN[p];
      var leng = (x.cseng === "egesz" || x.cseng === "sor" || x.vege || (x.cseng != null && x.cseng === p)) ? rcLeng(j * .08 + (x.cseng === "sor" ? 0 : i * .03), x.vege ? 3 : 2) : '';
      s += '<path d="M' + F(cx) + ' ' + F(ry) + 'V' + F(cy - 14 * kk) + '" stroke="#7a6a8a" stroke-width="1.2"/>' + rcCsengo(cx, cy, kk, szin, leng);
    }
  }
  s += '</g>';
  /* hangjegyek a megszólaló rész fölött */
  if (x.cseng != null) {
    var Sx = rcReszSorok(x, g, x.cseng === 0 || x.cseng === 1 ? x.cseng : null);
    s += rcHangjegyek((Sx.x0 + Sx.x1) / 2, g.y0 + (Sx.sorok[0] || 0) * cs, 3);
  }
  /* az előző vágás (Van más vágás?) halványan, a két rész cédulájával */
  if (x.elozo) s += rcVagasRajz(x, g, x.elozo, true, !!v);   /* az új szalag után a régi cédulái eltűnnek (ne keveredjenek) */
  if (v) s += rcVagasRajz(x, g, v, false);
  /* a lépcső: a kérdezett rész sorainak végén a futó összeg */
  if (x.jel != null) s += rcLepcso(x, g);
  /* a forgató kerék (a rács jobb alsó sarkán) */
  if (x.forma === "forgat" && !x.forg) s += rcKerek(g.x1 + 24, g.y1 + 8, x.fazis === "forgat");
  /* koppintható sorközök (vágás) */
  if (rcVaghat(x)) s += rcKozok(x, g);
  return s;
}
function rcVagasRajz(x, g, v, halvany, cimkeNelkul) {
  var s = '', cs = g.cs;
  if (v.t === "s") {
    var y = g.y0 + v.k * cs;
    s += rcSzalag(g.x0, g.x1, y, halvany);
    if (cimkeNelkul) return s;
    var kx = Math.max(g.x0 - 20, 4 + (rcReszSzoveg(x, v, 0).length * 10 + 16));
    s += rcCimke(kx, g.y0 + v.k * cs / 2, rcReszSzoveg(x, v, 0), "end", halvany) + rcCimke(kx, y + (g.r - v.k) * cs / 2, rcReszSzoveg(x, v, 1), "end", halvany);
  } else {
    var xk = g.x0 + v.k * cs;
    s += rcSzalagFugg(xk, g.y0, g.y1, halvany);
    s += rcCimke(g.x0 + v.k * cs / 2, g.y1 + 24, rcReszSzoveg(x, v, 0), "middle", halvany) + rcCimke(xk + (g.c - v.k) * cs / 2, g.y1 + 24, rcReszSzoveg(x, v, 1), "middle", halvany);
  }
  return s;
}
function rcLepcso(x, g) {
  var F = pcF, cs = g.cs, s = '', seg = x.seg || 1;
  if (x.jel === "sor") {   /* forgatás: az első sor csengőit számolja (1., 2., …; 2. hibától az utolsó előtt „?”) */
    if (seg < 2) return '';
    for (var j = 0; j < g.c; j++) {   /* a felső sor fölött, a rúd felett (nem takarja a csengőket) */
      var nx = g.x0 + (j + .5) * cs, ny = g.y0 - 10;
      s += '<circle cx="' + F(nx) + '" cy="' + F(ny - 5) + '" r="10" fill="#fffaf0" stroke="#c9a8e6" stroke-width="1.4"/><text x="' + F(nx) + '" y="' + F(ny) + '" text-anchor="middle" font-size="15"' + RC_FR + ' fill="#8a4fd0">' + (j === g.c - 1 ? "?" : j + 1) + '</text>';
    }
    return s;
  }
  if (x.jel === "egesz-ossz") return '';
  var S = rcReszSorok(x, g, x.jel === "egesz" ? null : x.jel), n = S.sorok.length;
  S.sorok.forEach(function (sor, k) {
    var mutat = seg >= 2 ? true : k < 2, sz = seg >= 2 && k === n - 1 ? "?" : k < 2 || seg >= 2 ? String((k + 1) * S.egy) : "";
    if (!mutat && k === 2) sz = "…";
    if (!sz) return;
    var tx = S.x1 + 6, ty = g.y0 + sor * cs + cs * .42;
    s += '<g><path d="' + phLap(tx - 2, ty - 13, tx + sz.length * 9 + 8, ty + 6, 4) + '" fill="#fffaf0" stroke="#c9a8e6" stroke-width="1.4"/>' +
         '<text x="' + F(tx + 3) + '" y="' + F(ty + 1) + '" font-size="15"' + RC_FR + ' fill="#8a4fd0">' + sz + '</text></g>';
  });
  return s;
}
function rcKerek(cx, cy, hiv) {
  var F = pcF, s = '<g class="rc-forgat" style="cursor:pointer" transform="translate(' + F(cx) + ' ' + F(cy) + ')">';
  s += '<circle r="30" fill="#fff" fill-opacity="0"/>';
  if (hiv) s += '<circle r="27" fill="none" stroke="#f17ea6" stroke-width="3.5">' + rcLukt(.25, 1, "1.1s") + '</circle>';
  s += '<g filter="url(#lt-firka)"><circle r="19" fill="#c99a6a" stroke="#5a4a7a" stroke-width="2.4"/><circle r="5" fill="#8a6a4a" stroke="#5a4a7a" stroke-width="1.6"/>';
  for (var a = 0; a < 6; a++) s += '<path d="M0 0L' + F(16 * Math.cos(a * Math.PI / 3)) + ' ' + F(16 * Math.sin(a * Math.PI / 3)) + '" stroke="#5a4a7a" stroke-width="2"/>';
  s += '</g><path d="M-14 -28A26 26 0 0 1 24 -12" fill="none" stroke="#8a4fd0" stroke-width="3.2" stroke-linecap="round"/><path d="M24 -12l1 -11l-9 6Z" fill="#8a4fd0"/>';
  return s + '</g>';
}
function rcVaghat(x) {
  if (JL && JL.lezart) return false;
  if (x.fazis === "vag") return true;
  if (x.forma === "kuszob" && x.fazis === "ir") return true;
  return (x.forma === "vag" || x.forma === "mas") && x.fazis === "ir" && x.kesz.length === 0;   /* az első négyzet előtt még átköthető */
}
function rcKozok(x, g) {
  var F = pcF, cs = g.cs, s = '', hiv = x.fazis === "vag", k;
  for (k = 1; k < g.r; k++) {
    var y = g.y0 + k * cs;
    if (hiv) s += '<path d="M' + F(g.x0 - 4) + ' ' + F(y) + 'H' + F(g.x1 + 4) + '" stroke="#f17ea6" stroke-width="2.4" stroke-dasharray="3 7" stroke-linecap="round" pointer-events="none">' + rcLukt(.2, .9, "1.4s") + '</path>';
    s += '<rect class="rc-koz" data-t="s" data-k="' + k + '" x="' + F(g.x0 - 12) + '" y="' + F(y - cs * .32) + '" width="' + F(g.x1 - g.x0 + 24) + '" height="' + F(cs * .64) + '" fill="#fff" fill-opacity="0" style="cursor:pointer"/>';
  }
  if (x.forma === "kuszob") for (k = 1; k < g.c; k++) {   /* a küszöbön oszlopközre is köthet */
    var xx = g.x0 + k * cs;
    s += '<rect class="rc-koz" data-t="o" data-k="' + k + '" x="' + F(xx - cs * .22) + '" y="' + F(g.y0 + cs * .15) + '" width="' + F(cs * .44) + '" height="' + F(g.y1 - g.y0 - cs * .3) + '" fill="#fff" fill-opacity="0" style="cursor:pointer"/>';
  }
  return s;
}

/* ═════════════════ A MONDAT-TÁBLA ═════════════════ */
function rcMondatRajz(JL, x, K) {
  var F = pcF, T = rcTablaGeo(x, K), n = x.lepesek.length, s = '';
  var bx0 = T.x - T.maxW - 18, bx1 = T.x + 12 + T.w + 36, by0 = T.y - 40, by1 = T.y + (n - 1) * T.sor + 36;
  /* a tábla két lábon áll a fűben */
  s += '<g filter="url(#lt-firka)"><path d="M' + F(bx0 + 22) + ' ' + F(by1) + 'V' + F(K.padlo + 4) + 'M' + F(bx1 - 22) + ' ' + F(by1) + 'V' + F(K.padlo + 4) + '" stroke="#8a5a3a" stroke-width="7" stroke-linecap="round"/>' +
       '<path d="' + phLap(bx0, by0, bx1, by1, 10) + '" fill="#c99a6a" stroke="#8a5a3a" stroke-width="2.6"/>' +
       '<path d="' + phLap(bx0 + 8, by0 + 8, bx1 - 8, by1 - 8, 7) + '" fill="#fbf1e2" stroke="#e3cfae" stroke-width="1.6"/></g>';
  x.lepesek.forEach(function (l, i) {
    var y = T.y + i * T.sor, kesz = i < x.kesz.length, most = i === x.kesz.length && x.fazis !== "kesz", bx = T.x + T.dx;
    var halv = !kesz && !most;
    s += '<g' + (halv ? ' opacity=".42"' : '') + '><text x="' + F(T.x) + '" y="' + F(y + 9) + '" text-anchor="end" font-size="26"' + RC_FR + ' fill="#4a3b7a">' + kiiras(l.bal) + '</text>';
    if (kesz) s += '<path d="' + phLap(bx - T.w / 2, y - T.h / 2, bx + T.w / 2, y + T.h / 2, 6) + '" fill="#e6f6df" stroke="#7fb36e" stroke-width="2"/>' +
                   '<text x="' + F(bx) + '" y="' + F(y + 9) + '" text-anchor="middle" font-size="26"' + RC_FR + ' fill="#4a3b7a">' + x.kesz[i] + '</text>' +
                   '<path d="M' + F(bx + T.w / 2 + 9) + ' ' + F(y) + 'l6 7l12 -15" fill="none" stroke="#3f9a4a" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>';
    else if (!most) s += '<path d="' + phLap(bx - T.w / 2, y - T.h / 2, bx + T.w / 2, y + T.h / 2, 6) + '" fill="#fffaf0" stroke="#c9b49a" stroke-width="1.6"/>' +
                   '<text x="' + F(bx) + '" y="' + F(y + 9) + '" text-anchor="middle" font-size="24"' + RC_FR + ' fill="#9a8fb0">?</text>';
    s += '</g>';
  });
  return s;
}

/* ═════════════════ MOZDULATOK ═════════════════ */
function rcForgat(JL, x) {
  var f = JL.f;
  hangGomb(); JL.lezart = true; x.fazis = "forog";
  var g = JL.svg.querySelector(".rc-racs-g"), kesz = function () { x.forg = true; x.fazis = "ir"; JL.lezart = false; var u = rcUtasitas(x); rcFelirat(u); mondd(u); jlRajz(); jlFokusz(); };
  if (g && !rcCsend()) {
    g.style.transformBox = "fill-box"; g.style.transformOrigin = "center"; g.style.transition = "transform .8s ease-in-out";
    void g.getBoundingClientRect();
    g.style.transform = "rotate(90deg)";
    var rd = JL.svg.querySelector(".rc-rudak"); if (rd) { rd.style.transition = "opacity .35s"; rd.style.opacity = "0"; }
  }
  rcVar(f, 850, kesz);
}
function rcVag(JL, x, t, k) {
  if (!rcVaghat(x)) return;
  var v = { t: t, k: k };
  if (x.elozo && x.elozo.t === t && x.elozo.k === k) { hangGomb(); var m = "Itt már van szalag. Keress másik helyet!"; rcFelirat(m); mondd(m); return; }
  hangGomb();
  if (x.forma === "kuszob" && x.vag && x.vag.t === t && x.vag.k === k) x.vag = null;   /* a küszöbön a szalag le is vehető */
  else x.vag = v;
  if (x.forma !== "kuszob") { rcLepesek(x); x.fazis = "ir"; }
  x.jel = null; x.seg = 0;
  var u = rcUtasitas(x); rcFelirat(u); mondd(u);
  jlRajz(); jlFokusz();
}
/* a pálya utolsó feladata ez? (az Odú-küszöb utolsó négyzete) — ekkor az egész lugas egyszerre szól */
function rcPalyaVege() {
  var A = J && J.allomasok, o = A && A[J.allomasIdx];
  return !!(o && o.cel && J.feladatKesz >= J.feladatDb - 1);
}
function rcBekuld(JL, v) {
  var x = JL.f.rc, f = JL.f, i = x.kesz.length, l = x.lepesek[i];
  if (x.fazis !== "ir" || !l || l.v == null) return;
  if (v === l.v) {
    x.kesz.push(v); x.jel = null; x.seg = 0; JL.rossz = null; x.cseng = l.resz;
    var vj = $("visszajelzes"); if (vj) { vj.className = "visszajelzes"; vj.textContent = ""; }   /* a hiba-mondat nem marad ott a jó válasz után */
    hangCsilla();
    if (x.kesz.length === x.lepesek.length) {   /* kész a mondat: a motor értékel (✨, pötty, következő) */
      x.fazis = "kesz"; J.rcGyujt = (J.rcGyujt || 0) + 1; x.vege = rcPalyaVege();
      /* 🔔 a bőr mini világa (csengokert.js): az állomás végén kihúzódik, és épül egy darab (a jó válasz pillanatában kell eldönteni) */
      var zar = RC_BOR[x.bor].zar, allVege = !!zar && taModE() && taAllomasVege();
      jlJo(rcKiir(x), null, function (tovabb) { if (x.vege) setTimeout(hangCsilla, rcCsend() ? 0 : 900); rcVar(f, x.vege ? 2800 : 1500, allVege ? function () { zar(JL, tovabb); } : tovabb); });
      return;
    }
    JL.lezart = true; jlRajz();
    rcVar(f, 1100, function () { x.cseng = null; JL.lezart = false; var u = rcUtasitas(x); rcFelirat(u); mondd(u); jlRajz(); jlFokusz(); });
    return;
  }
  JL.rossz = String(v); JL.lezart = true;
  jlRossz(String(v), rcNaplo(x));
  x.seg = JL.seg || 1;
  x.jel = l.resz === "egesz" && x.vag && x.kesz.length >= 2 ? "egesz-ossz" : l.resz;
  jlRajz();
  jlSzol(rcHibaMondat(x, l), true);
  rcVar(f, 1500, function () { JL.rossz = null; JL.lezart = false; jlRajz(); jlFokusz(); });
}

/* ═════════════════ A GYÁR: racsPalya(bor) → GEN + JELENETEK ═════════════════ */
var RC_BOR = { lugas: { hatter: rcLugasHatter, gyujt: rcGyujtRajz } };
function racsPalya(bor) {
  var B = RC_BOR[bor], nev = "racs-" + bor;
  GEN[nev] = rcGen(bor);
  JELENETEK[nev] = {
    kep: function (JL) {
      var K = rcK(), x = JL.f.rc, T = rcTablaGeo(x, K), i = x.kesz.length;
      var kint = JL.bhNezet && JL.bhNezet !== "matek";   /* 🔔 a kertben (csengokert.js) a tábla eltűnik */
      return { vb: K.vb, tabla: kint || x.fazis === "kesz" || i >= x.lepesek.length ? null : [T.x + T.dx, T.y + i * T.sor, T.w, T.h], uni: K.uni };
    },
    /* 🔔 a pálya elején (és minden állomás után) előbb a bőr mini világa, aztán ráközelít a lugasra (csengokert.js + babhaz.js váza) */
    indit: function (JL) { return B.vilag ? bhBelep(JL, B.vilag) : false; },
    utan: function (JL) { if (JL.uni) JL.uni.style.display = JL.bhNezet && JL.bhNezet !== "matek" ? "none" : ""; },   /* a kertben a varázsalak a kert saját rajza */
    tablaAll: function (JL) { var x = JL.f.rc; return x.fazis === "ir" && x.lepesek[x.kesz.length] && x.lepesek[x.kesz.length].v != null ? "" : "var"; },
    tablaVarMondat: function (JL) { return rcUtasitas(JL.f.rc); },
    rajz: function (JL) {
      var K = rcK(), x = JL.f.rc;
      var m = B.hatter(JL, K) + B.gyujt(JL, x, K) + rcRacsRajz(JL, x, K) + rcMondatRajz(JL, x, K);
      return B.vilag ? bhRajz(JL, m, B.vilag) : m;
    },
    katt: function (JL, t) {
      var x = JL.f.rc, e;
      if (x.fazis === "forgat" && t.closest(".rc-forgat")) { rcForgat(JL, x); return; }
      if ((e = t.closest(".rc-koz"))) { rcVag(JL, x, e.getAttribute("data-t"), +e.getAttribute("data-k")); return; }
    },
    bekuld: rcBekuld,
    gepi: function (JL) {   /* a gépi próba (kiskapu-őr) helyes bevitele */
      var x = JL.f.rc;
      if (x.fazis === "forgat") return { katt: ['#jl-svg .rc-forgat'] };
      if (x.fazis === "vag") { var k = x.elozo && x.elozo.k === 1 ? 2 : 1; return { katt: ['#jl-svg .rc-koz[data-t="s"][data-k="' + k + '"]'] }; }
      if (x.fazis === "ir") return { gepel: x.lepesek[x.kesz.length].v };
      return { katt: [] };
    }
  };
}
racsPalya("lugas");
