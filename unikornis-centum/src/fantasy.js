/* ═══ 🦄 FANTASY UNIKORNIS-FORMA (varázsalak) ═══════════════════════════════════════════════════════
   Terv: terv/fantasy-unikornis-rendszerterv.html (jóváhagyva 2026-12-06) · rajz: terv/fantasy-unikornis-rajzterv.html
   1. kódkör: az új test a játékban (oldalról, szemből, hátulról; minden póz, járás, alvás; sörényszín, festék, szőr,
   patalakk, szemszín) + a varázstükör az odúban. 2. kódkör: megnyílás-szabály (fantasyNyitva), a bagoly hozza a tükröt
   (ufAjandekJelenet), elsőre lóválasztás (ufLoValaszt), névadás (ufNevAdas → P().alak.nev). A pult felülír (be/ki).
   Adat: P().alak = { forma: "regi" | "fantasy", mikor } (lovanként) · P().fKinezet = a varázsalak kinézete (a fodrászat
   a 3. körben tölti; addig üres = a ló saját színei). A régi holmi (P().oltozet) a varázsalakon NEM látszik.
   A rajz a régivel azonos 380×300-as keretben, ugyanazon a talajvonalon áll; az ízületek ugyanazokat az osztályokat
   kapják (uni-comb, uni-terd, uni-test, uni-nyak, uni-fej, uni-farok-iz), de SAJÁT forgáspontokkal és SAJÁT
   szögtáblával (UF_POZ), mert a lábai hosszabbak — a CSS-t ez a fájl készíti (.uni-fantasy előtaggal). ══ */

/* ── KI LÁTJA? (2. kör: a megnyílás-szabály, rendszerterv 5. pont) ──────────────────────────────────────────────
   A pult felülír (egyéni > csoport): „be” = nyitva, „ki” = zárva. Különben a szabály:
     • már játszó gyerek (nem újonc és nincs menet-rekordja, vagy a rekordja FANTASY_ELES előtt született) → most;
     • új gyerek, 1–3. osztály → a kezdés utáni első szept. 1., plusz ahány osztály még hiányzik a 4.-ig;
     • új gyerek, 4. osztálytól vagy osztály nélkül → a 30. gyakorlós nap után.
   A rekord a gyereké, de a felhő csak a profilokat viszi, ezért egy profilban él (mint a P().uj):
   P().fantasy = { nyitva: mikor nyílt meg, latta: 1 (az ajándék-jelenet lement) }. */
var FANTASY_ELES = new Date(2026, 11, 8).getTime();   /* aki eddig regisztrált, az „már játszó” (a producer, 12-06) */
var FANTASY_NAP = 30;
function fantasyRek(letrehoz) {
  if (typeof mentes !== "object" || !mentes || !mentes.profilok) return null;
  var ki = null;
  LENY_SORREND.forEach(function (k) { var p = mentes.profilok[k]; if (!ki && p && p.fantasy && typeof p.fantasy === "object") ki = p.fantasy; });
  if (!ki && letrehoz && mentes.profilok[mentes.leny]) ki = mentes.profilok[mentes.leny].fantasy = {};
  return ki;
}
/* a kezdés utáni első szeptember 1., plusz (3 − osztály) év — a 3.-os a következő tanévkezdéskor kapja */
function fantasySzept(t, o) {
  var d = new Date(t), ev = d.getFullYear() + (d.getMonth() >= 8 ? 1 : 0);
  return new Date(ev + (3 - o), 8, 1).getTime();
}
/* a szabály (pult nélkül): mikor nyílik / nyílt — dátum, vagy null (még nem tudni: játéknapra vár, vagy még nem játszott) */
function fantasySzabaly() {
  var pr = mentes.profilok, t = nyitasRekordKeres(pr);
  if (!t) return nyitasSzuz(pr) ? null : Date.now();                          /* régi játékos: most */
  if (typeof t.r.t === "number" && t.r.t < FANTASY_ELES) return Date.now();   /* az élesítés előtt regisztrált: most */
  var o = nyitasBeall().osztaly || t.r.o;
  if (o >= 1 && o <= 3) return fantasySzept(t.r.t || Date.now(), o);
  var kp = pr[t.k]; if (!kp) return null;
  return nyitasGyakDb(t.r, kp) >= FANTASY_NAP ? Date.now() : null;
}
var _ufNyitvaMemo = { t: 0, v: false };
function fantasyNyitva() {
  if (typeof FELULIR !== "undefined" && FELULIR.nyitas && typeof FELULIR.nyitas.fantasy === "boolean") return FELULIR.nyitas.fantasy;
  var r = fantasyRek(false);
  if (r && typeof r.nyitva === "number") return true;
  if (Date.now() - _ufNyitvaMemo.t < 1500) return _ufNyitvaMemo.v;
  var v = false;
  try {
    if (typeof nyitasMentesKesz !== "function" || nyitasMentesKesz()) {   /* új gépen előbb jöjjön meg a mentés (különben Lili is újonc) */
      var mikor = fantasySzabaly();
      if (mikor != null && mikor <= Date.now()) { fantasyRek(true).nyitva = Date.now(); ment(); v = true; }
    }
  } catch (e) { v = false; elnyelt("palya-vege:nyitas", e); }
  _ufNyitvaMemo = { t: Date.now(), v: v };
  return v;
}
/* a tükör a falon: nyitva, és a bagoly már elhozta (a pult „be”-je után is a jelenettel kezdődik) */
function ufTukorLatszik() { var r = fantasyRek(false); return fantasyNyitva() && !!r && !!r.latta; }
function ufLenyKulcs(c) { if (typeof LENYEK === "object") for (var k in LENYEK) if (LENYEK[k] === c) return k; return null; }
function ufProfil(k) { return k && typeof mentes === "object" && mentes && mentes.profilok ? mentes.profilok[k] || null : null; }
function ufAlak(p) { return p && p.alak && p.alak.forma === "fantasy" ? "fantasy" : "regi"; }
/* a mostani ló varázsalakjának kinézete (a varázsfodrász tölti, szalon.js) — hiányzó részek pótolva */
function ufKin() {
  var p = P(), k = p.fKinezet;
  if (!k || typeof k !== "object") k = p.fKinezet = {};
  if (!k.festek || typeof k.festek !== "object") k.festek = { soreny: null, farok: null, tincs: null, szarny: null };
  if (!Array.isArray(k.lakk)) k.lakk = [null, null, null, null];
  if (k.szor === undefined) k.szor = null;
  if (k.szemSzin === undefined) k.szemSzin = null;
  return k;
}
/* ── 3. kör: a VARÁZSFODRÁSZ az utcán (rendszerterv 7.) — kis lila ház a szökőkút mögött, a teraszon; mellé jön
   majd a 4. körben az öltöztető. Akkor látszik, ha a varázsalak nyitva van, és már átváltozott valamelyik lova. ── */
function ufUtcaLatszik() { return fantasyNyitva() && ufVoltAtvaltozas(); }
/* a ház a régi utca-házak keretében (középvonal x54, talp y432); a kirakatban a mostani ló varázsalakban */
function ufUtcaFodraszRajz() {
  var c = LENYEK[mentes.leny] || {}, kis = ufUnikornisSVG("utca-vf-uni", c.rajz || "korall", .22, P().fKinezet || null, ufOlt());
  return '<rect x="2" y="250" width="104" height="208" fill="transparent"/>' +
    /* torony-tető arany csillaggal */
    '<path d="M10 304 Q30 296 54 252 Q78 296 98 304 Z" fill="#6a3fb0" stroke="#3a2270" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M30 300 Q44 288 54 262" fill="none" stroke="#b896f0" stroke-width="2" stroke-linecap="round" opacity=".7"/>' +
    '<g class="u-pisl" style="animation-duration:2.8s">' + csillagSVG(54, 250, 7, "#ffd24d") + '</g>' +
    '<rect x="14" y="302" width="80" height="130" rx="8" fill="#b58ae6"/>' +
    '<path d="M14 330 Q54 318 94 330" fill="none" stroke="#e7d4ff" stroke-width="2.4" opacity=".8"/>' +
    '<text x="54" y="320" text-anchor="middle" font-size="12" font-weight="800" fill="#fff2a0" font-style="italic">varázs</text>' +
    uCsillam(22, 312, 3.4, "#fff2a0", .2) + uCsillam(88, 340, 3, "#ffd6ec", 1.3) +
    '<circle class="u-feny" style="animation-delay:.9s" cx="54" cy="372" r="40" fill="url(#u-izz)"/>' +
    /* íves kirakat: benne a ló varázsalakja */
    '<path d="M28 398 V356 Q28 334 54 334 Q80 334 80 356 V398 Z" fill="#f3e8ff" stroke="#3a2270" stroke-width="2"/>' +
    '<g transform="translate(55 396)">' + kis + '</g>' +
    '<path d="M28 398 H80" stroke="#3a2270" stroke-width="2"/>' +
    '<rect x="22" y="398" width="64" height="8" rx="3" fill="#8a5fd0"/>';
}
/* először nyílik ki az utcán: csillagok + „Nézd, valami kinyílt az utcán!” (a rekordban: utca = 1) */
function ufUtcaJelenet() {
  var r = fantasyRek(false); if (!r || (r.utca && r.oltozo) || !ufUtcaLatszik()) return false;
  /* 4. kör: aki a varázsfodrászt már látta, annak csak az új öltöző ragyog fel */
  var hazak = r.utca ? ["voltozo"] : ["vfodrasz", "voltozo"];
  var mondat = r.utca ? "Nézd, új ház nyílt az utcán! A varázsöltöző." : "Nézd, valami kinyílt az utcán! A varázsfodrász és a varázsöltöző.";
  r.utca = 1; r.oltozo = 1; ment();
  setTimeout(function () {
    var svg = document.querySelector("#utca-szinter svg");
    if (!svg || !$("kepernyo-utca").classList.contains("aktiv")) return;
    hazak.forEach(function (id) {
      var haz = svg.querySelector("#utca-" + id); if (!haz) return;
      haz.classList.add("bemutat-ragyog"); setTimeout(function () { haz.classList.remove("bemutat-ragyog"); }, 6000);
      var H = (UTCA_ELR[UTCA_ELR_MOST] || UTCA_ELR.szeles).hazak[id], g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("pointer-events", "none");
      g.innerHTML = '<g transform="translate(' + H[0] + ' ' + (H[1] - 90 * H[2]) + ')"><g class="ny-robban">' +
        [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * Math.PI / 4; return csillagSVG(Math.cos(a) * 46, Math.sin(a) * 42, 5, i % 2 ? "#ffd24d" : "#ffffff"); }).join("") + '</g></g>';
      svg.appendChild(g); setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 1200);
    });
    hangCsilla(); mondd(mondat);
  }, 600);
  return true;
}
function ufUtcaFodraszKoppint() {
  hangGomb();
  if (ufAlak(P()) !== "fantasy") { mondd("Ez a varázsalak fodrásza. Az odúban, a tükörnél változhatsz át!"); return; }
  mondd("Varázsfodrász!");
  szalonNyit(true);
}
/* a c lény (LENYEK sora) most varázsalakban van-e (a gyerek saját lovai közül) */
function uniFantasyE(c) { var p = ufProfil(ufLenyKulcs(c)); return !!p && ufAlak(p) === "fantasy" && fantasyNyitva(); }

/* ── RAJZ-ALAPOK (a rajzterv prototípusából; minden id helyén "UFX", példányonként egyedire cserélve) ── */
var UF_K = "#222";
function ufPt(x, y) { return uniK(x) + " " + uniK(y); }
/* egy S-ívű, hullámos tincs: a b tőtől a t csúcsig, w széles, h-val kihajló + egy világos szál */
function ufTincs(bx, by, tx, ty, w, h, fill, szal) {
  var dx = tx - bx, dy = ty - by, l = Math.sqrt(dx * dx + dy * dy), nx = -dy / l, ny = dx / l;
  var q1x = bx + dx * .33 + nx * h, q1y = by + dy * .33 + ny * h, q2x = bx + dx * .68 - nx * h * .5, q2y = by + dy * .68 - ny * h * .5;
  return '<path d="M' + ufPt(bx + nx * w / 2, by + ny * w / 2) + " C" + ufPt(q1x + nx * w * .45, q1y + ny * w * .45) + " " + ufPt(q2x + nx * w * .25, q2y + ny * w * .25) + " " + ufPt(tx, ty) +
    " C" + ufPt(q2x - nx * w * .25, q2y - ny * w * .25) + " " + ufPt(q1x - nx * w * .45, q1y - ny * w * .45) + " " + ufPt(bx - nx * w / 2, by - ny * w / 2) + ' Z" fill="' + fill + '" stroke="' + UF_K + '" stroke-width="2.6"/>' +
    '<path d="M' + ufPt(bx + nx * w * .1, by + ny * w * .1) + " C" + ufPt(q1x + nx * w * .12, q1y + ny * w * .12) + " " + ufPt(q2x + nx * w * .05, q2y + ny * w * .05) + " " + ufPt(tx - dx * .1, ty - dy * .1) + '" fill="none" stroke="' + szal + '" stroke-width="2.6" opacity=".9"/>';
}
/* 💇 FRIZURA a varázsalakon (a producer, 12-06: a varázsfodrászban is legyenek kefék). A sörény, a farok és a homloktincs
   ufHaj-jal készül (a bokaszőr marad ufTincs): UF_FRIZ = "egyenes" (a jóváhagyott omló tincsek) | "gondor" (a tincs
   fürt-lánccá göndörödik, mint a régi göndör buborék-fürtjei) | "tarej" (a sörény rövid, felálló tincsei; farok marad).
   resz: "s" = sörény, "f" = farok, "t" = homloktincs. A fürt is path (nem circle), mert a festék a kis köröket fénypöttynek veszi. */
var UF_FRIZ = "egyenes";
function ufFrizura(kin) { var f = kin && kin.frizura; return f === "gondor" || f === "tarej" ? f : "egyenes"; }
function ufKor(x, y, r) { return "M" + ufPt(x - r, y) + " A" + uniK(r) + " " + uniK(r) + " 0 1 0 " + ufPt(x + r, y) + " A" + uniK(r) + " " + uniK(r) + " 0 1 0 " + ufPt(x - r, y) + " Z"; }
function ufHaj(bx, by, tx, ty, w, h, fill, szal, resz) {
  if (UF_FRIZ === "tarej" && resz !== "f") {   /* felálló, rövid tüske-tincs: a tőből felfelé, kicsit hátra */
    var L = Math.sqrt((tx - bx) * (tx - bx) + (ty - by) * (ty - by)) * (resz === "t" ? .5 : .42);
    return ufTincs(bx, by, bx - L * .3, by - L, w * .8, h * .25, fill, szal);
  }
  if (UF_FRIZ !== "gondor") return ufTincs(bx, by, tx, ty, w, h, fill, szal);
  /* göndör: a tincs S-íve mentén egyre kisebb fürtök (a hegyétől a tőig rajzolva, hogy a tő legyen elöl) */
  var dx = tx - bx, dy = ty - by, l = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / l, ny = dx / l;
  var p1 = [bx + dx * .33 + nx * h, by + dy * .33 + ny * h], p2 = [bx + dx * .68 - nx * h * .5, by + dy * .68 - ny * h * .5], v = [bx + dx * .86, by + dy * .86];
  function pont(t) { var u = 1 - t; return [u * u * u * bx + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * v[0], u * u * u * by + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * v[1]]; }
  var r0 = Math.max(4.5, w * .62), n = Math.max(2, Math.round(l * .86 / (r0 * 1.25))), o = "";
  for (var i = n; i >= 0; i--) {
    var t = i / n, q = pont(t), r = r0 * (1 - t * .45);
    o += '<path d="' + ufKor(q[0], q[1], r) + '" fill="' + fill + '" stroke="' + UF_K + '" stroke-width="2.4"/>' +
      '<path d="M' + ufPt(q[0] - r * .5, q[1] + r * .1) + " A" + uniK(r * .5) + " " + uniK(r * .5) + " 0 1 1 " + ufPt(q[0] + r * .2, q[1] + r * .45) + '" fill="none" stroke="' + szal + '" stroke-width="2" opacity=".9"/>';
  }
  return o;
}
function ufPata(d, sz) { return '<g stroke="' + UF_K + '"><path class="uni-pata" d="' + d + '" fill="' + sz.pata + '" stroke-width="3.2"/></g>'; }   /* a lakkAlkalmaz erre a formára fest */

/* ── A 4 LÁB a játék sorrendjében: 0 = hátsó-távoli (h, a) · 1 = hátsó-közeli (h, b) · 2 = mellső-távoli (e, a) · 3 = mellső-közeli (e, b).
   Rajzolás: 0, 2, 1, 3 (a közeliek a távoliak elé). piv = a felső rész forgáspontja, terd = a térd/csánk. ── */
var UF_LAB = [{ cx: 136, e: false, tavol: true }, { cx: 114, e: false }, { cx: 222, e: true, tavol: true }, { cx: 240, e: true }];
UF_LAB.forEach(function (L) { L.piv = L.e ? [L.cx + 2, 180] : [L.cx - 4, 172]; L.terd = L.e ? [L.cx, 234] : [L.cx - 6, 236]; });
var UF_RAJZ_SOR = [0, 2, 1, 3];
var UF_TALAJ = 290;   /* a pata talpa álló helyzetben */
function ufTalp(i) { var k = UF_LAB[i].terd[0]; return [[k - 5, 289], [k + 5, UF_TALAJ], [k + 14, 289]]; }
/* a láb alsó része: vékony lábszár, hátul kidomborodó csüd, rajta HÁTRAFELÉ lógó bokaszőr-tincsek, ferde pata */
function ufAlso(c, ky, sz, hatso) {
  var t0 = hatso ? 8 : 6.5,
      b = "M" + ufPt(c - t0, ky) + " C" + ufPt(c - (hatso ? 6 : 5.5), ky + 8) + " " + ufPt(c - 4.5, 244) + " " + ufPt(c - 4.5, 254) +
          " C" + ufPt(c - 9, 258) + " " + ufPt(c - 9.5, 268) + " " + ufPt(c - 4, 272) + " L" + ufPt(c - 2, 278),
      jv = " L" + ufPt(c + 10, 277) + " C" + ufPt(c + 7, 268) + " " + ufPt(c + 5, 262) + " " + ufPt(c + 4.5, 256) +
           " C" + ufPt(c + 4.5, 246) + " " + ufPt(c + (hatso ? 4.5 : 8), ky + 5) + " " + ufPt(c + 6.5, ky),
      j = "M" + ufPt(c + 6.5, ky) + " C" + ufPt(c + (hatso ? 4.5 : 8), ky + 5) + " " + ufPt(c + 4.5, 246) + " " + ufPt(c + 4.5, 256) +
          " C" + ufPt(c + 5, 262) + " " + ufPt(c + 7, 268) + " " + ufPt(c + 10, 277);
  var fill = b + jv + " Z";
  return '<path d="' + fill + '" fill="' + sz.lab + '"/><path d="' + fill + '" fill="url(#UFXlab)"/>' +
    '<path d="' + b + " " + j + '" fill="none" stroke="' + UF_K + '" stroke-width="2.6"/>' +
    '<path d="M' + ufPt(c - 1.5, ky + 8) + " L" + ufPt(c - 2, 252) + '" stroke="' + UF_K + '" stroke-width="1.3" opacity=".2"/>' +
    ufPata("M" + ufPt(c - 3, 277) + " L" + ufPt(c + 11, 277) + " L" + ufPt(c + 14, 289) + " Q" + ufPt(c + 5, 291) + " " + ufPt(c - 5, 289) + " Z", sz) +
    ufBoka(c, ufTincs(c - 5, 255, c - 25, 279, 14, 6, sz.lab, "#fff") +
      ufTincs(c - 6, 261, c - 19, 288, 14, 4, sz.lab, "#fff") +
      ufTincs(c - 4, 267, c - 9, 291, 11, -2, sz.lab, "#fff")) +
    (UF_ON["ff-lab"] ? ufhSzalagOldal(c, hatso) : karUfLab(UF_ON, function () { return ufhSzalagOldal(c, hatso); }));   /* a csillagszalag a lábszáron, a bokaszőr fölött */
}
/* 🦄 a bokaszőr festhető (a producer, 12-06): a tincsek egy uf-boka csoportban; c = a láb középvonala (a festék iránya) */
function ufBoka(c, belso) { return '<g class="uf-boka" data-c="' + uniK(c) + '">' + belso + "</g>"; }
function ufBokaFest(art, fid, pfx) {
  var f = FESTEK_BY[fid]; if (!f) return art;
  var p = "fb" + (++FESTEK_SORSZAM) + "-" + String(pfx || "u").replace(/[^A-Za-z0-9_-]/g, ""), defs = "", k = 0;
  art = art.replace(/<g class="uf-boka" data-c="([-\d.]+)">([\s\S]*?)<\/g>/g, function (m, c, inner) {
    var pid = p + "-" + (k++), x = +c;
    defs += festekDef(f, pid, [x - 4, 254, x - 18, 292, 12]);
    return '<g class="uf-boka" data-c="' + c + '">' + festekReszFest(inner, f, pid) + "</g>";
  });
  return '<defs>' + defs + '</defs>' + art;
}
/* egy láb ízületekkel: a közeli lábak külső éle a test körvonalából folytatódik; térd fölött testszín, alatta „harisnya” */
function ufLabSVG(i, sz) {
  var L = UF_LAB[i], cx = L.cx, kx = L.terd[0], ky = L.terd[1], fb, fj, zar, izom;
  if (L.e) {   /* alkar: elöl a mellkasból induló domború izom, hátul a könyök */
    fj = "M" + ufPt(cx + 18, 190) + " C" + ufPt(cx + 17, 204) + " " + ufPt(cx + 10, 220) + " " + ufPt(cx + 7, ky);
    fb = "M" + ufPt(cx - 10, 199) + " C" + ufPt(cx - 8, 212) + " " + ufPt(cx - 7, 226) + " " + ufPt(cx - 7, ky);
    zar = " L" + ufPt(cx + 7, ky) + " C" + ufPt(cx + 10, 220) + " " + ufPt(cx + 17, 204) + " " + ufPt(cx + 18, 190) + " L" + ufPt(cx + 10, 176) + " L" + ufPt(cx - 10, 186) + " Z";
    izom = "M" + ufPt(cx + 8, 198) + " C" + ufPt(cx + 9, 210) + " " + ufPt(cx + 6, 220) + " " + ufPt(cx + 3, 226);
  } else {     /* comb: a far íve fut le a csánkig */
    fb = "M" + ufPt(cx - 26, 178) + " C" + ufPt(cx - 22, 194) + " " + ufPt(cx - 16, 216) + " " + ufPt(cx - 15, ky);
    fj = "M" + ufPt(cx + 22, 188) + " C" + ufPt(cx + 16, 206) + " " + ufPt(cx + 4, 222) + " " + ufPt(cx + 1, ky);
    zar = " L" + ufPt(cx + 1, ky) + " C" + ufPt(cx + 4, 222) + " " + ufPt(cx + 16, 206) + " " + ufPt(cx + 22, 188) + " L" + ufPt(cx + 10, 170) + " L" + ufPt(cx - 20, 170) + " Z";
    izom = "M" + ufPt(cx - 12, 196) + " C" + ufPt(cx - 12, 208) + " " + ufPt(cx - 10, 220) + " " + ufPt(cx - 9, 230);
  }
  var felso = '<path d="' + fb + zar + '" fill="' + sz.test + '"/><path d="' + fb + zar + '" fill="url(#UFXlab)"/>' +
              '<path d="' + fb + " " + fj + '" fill="none" stroke="' + UF_K + '" stroke-width="2.6"/>' +
              '<path d="' + izom + '" fill="none" stroke="' + UF_K + '" stroke-width="1.6" opacity=".22"/>';
  var also = ufAlso(kx, ky, sz, !L.e), arnyA = "", arnyF = "";
  if (L.tavol) {   /* a túlsó lábak kicsit sötétebbek */
    arnyA = '<g opacity=".08" pointer-events="none">' + also.replace(/ class="uni-pata"/g, "").replace(/ class="uf-boka"/g, "").replace(/fill="[^"]+"/g, 'fill="#000"').replace(/stroke="[^"]+"/g, 'stroke="none"') + "</g>";
    arnyF = '<path d="' + fb + zar + '" fill="#000" opacity=".08" pointer-events="none"/>';
  }
  return '<g class="uni-lab uni-lab-' + (i % 2 ? "b" : "a") + " uni-lab-" + (i < 2 ? "h" : "e") + '">' +
    izForgo("uni-comb", L.piv, izForgo("uni-terd", L.terd, also + arnyA) + felso + arnyF) + "</g>";
}
/* A TEST (életszerű ló-anatómia): darabos körvonal — ahol a közeli láb kinő, ott nincs vonal */
var UF_TEST = [
  [1, "C112 108 140 104 160 112"], [1, "C176 118 192 122 204 120"], [1, "C214 118 222 112 228 104"],
  [0, "C238 112 252 116 264 124"],
  [1, "C261 140 268 158 266 172"], [1, "C265 180 262 186 258 190"], [0, "C252 194 242 198 230 199"],
  [1, "C210 202 182 202 162 196"], [1, "C152 193 144 190 136 188"], [0, "C118 190 98 188 88 178"],
  [1, "C83 170 81 164 82 156"], [1, "C84 142 90 132 100 126"]
];
var UF_NYAK = "M216 124 L228 104 C236 92 240 82 246 72 C254 56 266 46 280 44 L296 76 C280 86 268 102 264 124 C262 132 262 140 262 146 L240 150 Z";
var UF_FEJ = "M266 60 C270 44 288 38 302 46 C314 56 326 72 336 88 C342 96 343 104 338 108 C334 112 328 112 324 110 C322 114 316 114 312 110 C304 104 298 100 292 98 C280 98 268 90 266 76 C265 70 265 64 266 60 Z";
function ufTestD() { return "M100 126 " + UF_TEST.map(function (t) { return t[1]; }).join(" ") + " Z"; }
function ufTestVonal() {
  var x = 100, y = 126, d = "";
  UF_TEST.forEach(function (t) {
    var n = t[1].match(/-?[\d.]+/g).map(Number);
    if (t[0]) d += "M" + x + " " + y + " " + t[1] + " ";
    x = n[n.length - 2]; y = n[n.length - 1];
  });
  return d;
}
/* közös defs (oldal + nézetek): lágy elmosás, fény-átmenetek */
var UF_ON = {};   /* 🦄 4. kör: a rajzolás alatt viselt holmik ({ holmiId: 1 }, fantasy-holmik.js) */
var UF_DEFS_KOZOS = UFH_DEFS + '<filter id="UFXlagy" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>' +
  '<linearGradient id="UFXfeny" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>';
var UF_DEFS = '<defs>' + UF_DEFS_KOZOS + '<clipPath id="UFXt"><path d="' + ufTestD() + '"/></clipPath>' +
  '<linearGradient id="UFXlab" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".14"/><stop offset=".55" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".06"/></linearGradient>' +
  '<linearGradient id="UFXnyf" gradientUnits="userSpaceOnUse" x1="0" y1="44" x2="0" y2="150"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient>' +
  '<clipPath id="UFXny"><path d="' + UF_NYAK + '"/></clipPath><clipPath id="UFXfej"><path d="' + UF_FEJ + '"/></clipPath></defs>';
function ufTestSVG(sz) {
  var D = ufTestD();
  return '<path class="uni-szor" d="' + D + '" fill="' + sz.test + '"/><path d="' + D + '" fill="url(#UFXfeny)" pointer-events="none"/>' +
    '<g clip-path="url(#UFXt)" pointer-events="none"><g filter="url(#UFXlagy)">' +
      '<g fill="#000" opacity=".13">' +
        '<path d="M222 116 C238 140 242 170 236 200 C224 182 220 150 212 124 Z"/><ellipse cx="146" cy="164" rx="6" ry="18" transform="rotate(-18 146 164)"/>' +
        '<path d="M82 160 C86 180 100 190 120 190 C104 182 96 172 94 154 Z"/><ellipse cx="196" cy="201" rx="52" ry="8"/>' +
        '<path d="M214 150 C224 166 226 184 222 198 C214 186 210 168 214 150 Z"/><path d="M100 150 C108 162 110 176 106 190 C100 178 98 164 100 150 Z"/>' +
        '<path d="M262 170 C256 178 252 188 248 196 C256 192 262 182 262 170 Z"/><path d="M236 98 C246 106 252 118 254 134 C246 124 240 112 236 98 Z"/>' +
      '</g><g fill="#fff" opacity=".55">' +
        '<ellipse cx="118" cy="140" rx="24" ry="16"/><ellipse cx="238" cy="140" rx="10" ry="22" transform="rotate(-22 238 140)"/><ellipse cx="186" cy="150" rx="30" ry="12"/>' +
        '<ellipse cx="258" cy="168" rx="5" ry="10"/><ellipse cx="230" cy="176" rx="7" ry="12"/><ellipse cx="134" cy="160" rx="9" ry="14"/>' +
      '</g></g>' +
      '<path d="M224 114 C236 138 244 162 250 182 M250 182 C246 190 240 194 234 194 M146 116 C128 126 112 146 106 168 M144 168 C148 178 146 186 140 190" fill="none" stroke="' + UF_K + '" stroke-width="1.8" opacity=".22"/>' +
    '</g>' +
    '<path d="' + ufTestVonal() + '" fill="none" stroke="' + UF_K + '" stroke-width="3"/>';
}
function ufNyakSVG(sz) {
  return '<path class="uni-szor" d="' + UF_NYAK + '" fill="' + sz.test + '"/><path d="' + UF_NYAK + '" fill="url(#UFXnyf)" pointer-events="none"/>' +
    '<g clip-path="url(#UFXny)" pointer-events="none"><g filter="url(#UFXlagy)">' +
      '<path d="M264 128 C252 112 254 94 268 80 C262 100 260 114 264 128 Z" fill="#000" opacity=".13"/>' +
      '<path d="M236 98 C246 106 252 118 254 134 C246 124 240 112 236 98 Z" fill="#000" opacity=".1"/>' +
      '<ellipse cx="252" cy="94" rx="7" ry="20" transform="rotate(32 252 94)" fill="#fff" opacity=".55"/>' +
    '</g></g>' +
    '<path d="M228 104 C236 92 240 82 246 72 C254 56 266 46 280 44 M296 76 C280 86 268 102 264 124 C262 132 262 138 262 142" fill="none" stroke="' + UF_K + '" stroke-width="3"/>' +
    (UF_ON["ff-nyak"] ? UFH_NYAK_OLDAL : karUf(UF_ON, "nyak", "OLDAL"));   /* a gyöngylánc a nyakon, a sörény ALATT */
}
var UF_FAROK = [[26, 206, 20, 26, 0], [20, 240, 22, 30, 1], [38, 262, 22, 26, 0], [58, 276, 20, 20, 1], [76, 262, 16, 12, 0]];
var UF_SORENY = [[278, 46, 236, 74, 22, 14], [264, 54, 214, 92, 24, 16], [252, 68, 198, 112, 24, 16], [244, 84, 194, 136, 24, 14], [236, 100, 196, 158, 22, 12], [224, 112, 200, 172, 18, 10]];
var UF_TEST_PONT = [112, 172];   /* a test billenése a csípő körül (a rajzterv F_POZ test-pontja) */
var UF_NYAK_PONT = [240, 120];   /* a nyak a marnál */
var UF_FEJ_PONT = [278, 60];     /* a fej a tarkónál */
var UF_FAROK_PONT = [94, 136];
/* az oldalrajz; szor = szőrfesték, szem = a szemszín (vagy a ló sajátja). A sörény/farok/homloktincs a ló
   alap-színeivel, „ucg” csoportokban (farok, sörény, homloktincs sorrendben): a sörényszín, a festék és az élő
   animáció ugyanúgy fut rá, mint a régi testen. */
function ufOldalArt(rajz, szor, szem) {
  var sz = szorSzinek(UNI_SZIN[rajz] || UNI_SZIN.korall, szor), s = sz.s, o = [];
  var jel = UNI_JEL[rajz] || UNI_JEL.korall;
  if (szor && jelKozel(rajz, szor)) jel = jelSzegely(jel) + jel;
  o.push(UF_DEFS);
  if (UF_ON["ff-oldal"]) o.push(ufhSzarnyOldal(true));   /* a túlsó szárny mindennek a mögött */
  o.push(izForgo("uni-farok-iz uni-farok", UF_FAROK_PONT, '<g class="ucg">' + UF_FAROK.map(function (t) { return ufHaj(94, 136, t[0], t[1], t[2], t[3], s[t[4] % 2], s[2], "f"); }).join("") + "</g>" +
    (UF_ON["ff-farok"] ? UFH_FAROK_OLDAL : karUf(UF_ON, "farok", "OLDAL"))));   /* a gyöngyfonat a farokkal leng */
  UF_RAJZ_SOR.forEach(function (i) { o.push(ufLabSVG(i, sz)); });
  o.push(ufTestSVG(sz));
  o.push('<g transform="translate(122 150) scale(.82) translate(-120 -176)" stroke="' + UF_K + '" pointer-events="none">' + jel + "</g>");
  /* NYAK-ÍZÜLET (a marnál): a nyak, a sörény és benne a FEJ-ízület (a tarkónál) */
  var sor = "";
  for (var i = UF_SORENY.length - 1; i >= 0; i--) { var m = UF_SORENY[i]; sor += ufHaj(m[0], m[1], m[2], m[3], m[4], m[5], s[i % 2], s[2], "s"); }
  sor += ufHaj(276, 46, 240, 26, 16, -10, s[1], s[2], "s");
  var hl = [288, 45], hr = [300, 48], hc = [322, 3], cs = "";
  for (var k = 1; k <= 5; k++) {
    var a1 = k / 6.4, a2 = a1 + .09;
    cs += "M" + ufPt(hl[0] + (hc[0] - hl[0]) * a1, hl[1] + (hc[1] - hl[1]) * a1) + " L" + ufPt(hr[0] + (hc[0] - hr[0]) * a2, hr[1] + (hc[1] - hr[1]) * a2) + " ";
  }
  var fej = '<path d="M270 54 C267 40 271 28 278 20 C285 30 287 42 283 53 Z" fill="' + sz.test + '" stroke="' + UF_K + '" stroke-width="3"/>' +
    '<path d="M274 48 C273 39 276 32 278 27 C281 35 281 43 279 49 Z" fill="#f4a6c6" opacity=".55"/>' +
    '<path class="uni-szor" d="' + UF_FEJ + '" fill="' + sz.test + '"/>' +
    '<g clip-path="url(#UFXfej)" pointer-events="none"><g filter="url(#UFXlagy)"><g fill="#000" opacity=".15"><ellipse cx="280" cy="92" rx="16" ry="9"/><ellipse cx="318" cy="104" rx="14" ry="6"/></g>' +
      '<g fill="#fff" opacity=".55"><ellipse cx="312" cy="62" rx="20" ry="6" transform="rotate(45 312 62)"/><ellipse cx="282" cy="72" rx="10" ry="9"/></g></g></g>' +
    '<path d="M266 60 C270 44 288 38 302 46 C314 56 326 72 336 88 C342 96 343 104 338 108 C334 112 328 112 324 110 C322 114 316 114 312 110 C304 104 298 100 292 98 C280 98 268 90 266 76" fill="none" stroke="' + UF_K + '" stroke-width="3"/>' +
    '<path d="M286 96 C298 94 302 84 297 76" fill="none" stroke="' + UF_K + '" stroke-width="1.8" opacity=".35"/>' +
    '<path d="M330 92 C336 92 339 98 334 102" fill="none" stroke="' + UF_K + '" stroke-width="2.2"/>' +
    '<path d="M324 110 q5 -2 11 -3 M316 84 C322 90 326 94 330 92" fill="none" stroke="' + UF_K + '" stroke-width="1.5" opacity=".4"/>' +
    '<g class="uni-asit" opacity="0" stroke="' + UF_K + '" stroke-width="2"><ellipse cx="324" cy="111" rx="6" ry="7" fill="#7a2f52"/><ellipse cx="324" cy="115" rx="3.6" ry="2.4" fill="#f48fb1" stroke="none"/></g>' +
    /* nagy mandulaszem pillákkal; alváskor a csukott pár (a közös .uni-alszik osztály váltja) */
    '<g transform="rotate(28 300 66)"><g class="uni-szem">' +
      '<path d="M290 66 Q300 56 311 64 Q302 74 290 66 Z" fill="#fff" stroke="' + UF_K + '" stroke-width="1.8"/>' +
      '<circle cx="301" cy="65.4" r="4.6" fill="' + (szem || sz.szem) + '"/><circle cx="301.4" cy="65.6" r="2.7" fill="#222"/><circle cx="299.6" cy="63.6" r="1.5" fill="#fff"/>' +
      '<path d="M289 66 Q300 54 312 63" fill="none" stroke="' + UF_K + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M291 63 l-4 -4 M295 60 l-2 -5 M300 58.5 l0 -5" stroke="' + UF_K + '" stroke-width="2" stroke-linecap="round"/></g>' +
    '<g class="uni-szem-csuk" display="none"><path d="M290 65 Q300 72 311 64" fill="none" stroke="' + UF_K + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M293 68 l-3 4 M298 70 l-1 5 M303 69.5 l1 5" stroke="' + UF_K + '" stroke-width="2" stroke-linecap="round"/></g></g>' +
    '<g class="ucg">' + ufHaj(284, 42, 300, 64, 12, 6, s[0], s[2], "t") + "</g>" +
    '<path d="M' + ufPt(hl[0], hl[1]) + " L" + ufPt(hr[0], hr[1]) + " L" + ufPt(hc[0], hc[1]) + ' Z" fill="' + sz.szarv + '" stroke="' + UF_K + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="' + cs + '" stroke="' + sz.szarvCs + '" stroke-width="2.6" stroke-linecap="round"/>' +
    (UF_ON["ff-fej"] ? UFH_FEJ_OLDAL : karUf(UF_ON, "fej", "OLDAL")) +
    '<g class="uf-szikra" stroke="none">' + csillagSVG(340, 26, 6, sz.szikra[0]) + csillagSVG(306, 10, 4, sz.szikra[1]) + csillagSVG(348, 52, 3.6, sz.szikra[2]) + "</g>";
  if (UF_ON["ff-hat"]) o.push(UFH_HAT_OLDAL); else if (UF_ON["kar-ff-hat"]) o.push(karUf(UF_ON, "hat", "OLDAL"));   /* 🎁 karacsony.js */
  if (UF_ON["ff-oldal"]) o.push(ufhSzarnyOldal(false));
  o.push(izForgo("uni-nyak", UF_NYAK_PONT, ufNyakSVG(sz) + '<g class="ucg">' + sor + "</g>" + izForgo("uni-fej", UF_FEJ_PONT, fej)));
  return '<g stroke-linejoin="round" stroke-linecap="round">' + o.join("") + "</g>";
}
/* a festék iránya (FESTEK_NEZET mintájára): farok, sörény, homloktincs — oldalról és a két nézetben */
FESTEK_NEZET.foldal = { reszek: ["farok", "soreny", "tincs"], irany: [[94, 136, 40, 278, 26], [278, 44, 198, 172, 30], [284, 42, 300, 64, 8]] };
FESTEK_NEZET.felol = { reszek: ["farok", "soreny", "soreny", "tincs"], irany: [[156, 186, 132, 266, 14], [172, 58, 148, 120, 12], [208, 50, 240, 194, 22], [190, 42, 192, 76, 8]] };
FESTEK_NEZET.fhatul = { reszek: ["soreny", "farok"], irany: [[190, 38, 150, 140, 22], [190, 120, 190, 272, 30]] };
/* a pata-elemek sorrendje → melyik láb (UNI_LABAK-szám): oldalt 0, 2, 1, 3; szemből a túlsó (hátsó) pár elöl, hátulról a mellső */
LAKK_SORREND.foldal = [0, 2, 1, 3]; LAKK_SORREND.felol = [1, 0, 3, 2]; LAKK_SORREND.fhatul = [2, 3, 0, 1];

/* ── A JÁTÉK FELÜLETE: unikornisSVG varázsalakban (renderer.js hívja) ── */
var UF_RAJZ = {}, UF_SORSZAM = 0;
function ufPeldany(art, id) { return art.split("UFX").join("uf" + (++UF_SORSZAM) + String(id || "u").replace(/[^A-Za-z0-9_-]/g, "")); }
function ufUnikornisSVG(id, rajz, s, kinezet, olt) {
  if (!UNI_SZIN[rajz]) rajz = "korall";
  var szor = kinezet && SZOR_BY[kinezet.szor] || null, szem = kinezet && kinezet.szemSzin || "";
  var on = ufhOn(olt), friz = ufFrizura(kinezet), k = rajz + "|" + (szor ? szor.id : "") + "|" + szem + "|" + friz + "|" + ufhKulcs(on);
  UF_FRIZ = friz; UF_ON = on;
  var art = UF_RAJZ[k] || (UF_RAJZ[k] = ufOldalArt(rajz, szor, szem));
  UF_FRIZ = "egyenes"; UF_ON = {};
  if (kinezet && kinezet.sorenySzin) art = kinezetAlkalmaz(art, rajz, { sorenySzin: kinezet.sorenySzin });
  art = festekAlkalmaz(art, kinezet && kinezet.festek, id, "foldal");
  art = szarnyFest(art, kinezet && kinezet.festek && kinezet.festek.szarny, id);   /* 🪽 a Pegazus-szárny */
  art = ufBokaFest(art, kinezet && kinezet.festek && kinezet.festek.boka, id);
  art = lakkAlkalmaz(art, kinezet && kinezet.lakk, id, "foldal");
  art = szorPeldany(art, szor, id, "oldal");
  art = ufPeldany(eloAnimHorgony(art), id);
  UNI_RAJZ_ADAT[id] = { rajz: rajz, kinezet: kinezet || null, oltozet: olt || null, fantasy: true };
  return '<g id="' + id + '" class="uni-fantasy" transform="scale(' + (s || 1) + ')">' +
    '<g transform="scale(0.5) translate(-190,-272)">' + UNI_ARNYEK +
      '<g class="uni-magas"><g class="uni-elo">' + izForgo("uni-test", UF_TEST_PONT, art) + "</g></g>" +
    "</g></g>";
}

/* ── SZEMBŐL / HÁTULRÓL (a fordulás köztes képe) ── */
function ufNzLab(c, sz, felso, also, hatul, sotet) {   /* felül testszín, alatta „harisnya”; a bokaszőr hátul lóg */
  var r = "<g" + (sotet ? ' style="filter:brightness(.86)"' : "") + ">";
  r += '<path d="M' + ufPt(c - 8, also) + " L" + ufPt(c - 6, 262) + " C" + ufPt(c - 8, 266) + " " + ufPt(c - 8, 272) + " " + ufPt(c - 6, 277) + " L" + ufPt(c + 6, 277) +
       " C" + ufPt(c + 8, 272) + " " + ufPt(c + 8, 266) + " " + ufPt(c + 6, 262) + " L" + ufPt(c + 8, also) + ' Z" fill="' + sz.lab + '" stroke="' + UF_K + '" stroke-width="2.6"/>';
  r += ufPata("M" + ufPt(c - 8, 277) + " L" + ufPt(c + 8, 277) + " L" + ufPt(c + 11, 289) + " Q" + ufPt(c, 291) + " " + ufPt(c - 11, 289) + " Z", sz);
  if (hatul) r += ufBoka(c + 4, ufTincs(c - 1, 258, c - 7, 285, 10, 3, sz.lab, "#fff") + ufTincs(c + 1, 258, c + 7, 286, 10, -3, sz.lab, "#fff") + ufTincs(c, 262, c, 289, 8, 1, sz.lab, "#fff"));
  else r += ufBoka(c + 4, ufTincs(c - 5, 260, c - 15, 283, 9, 3, sz.lab, "#fff") + ufTincs(c + 5, 260, c + 15, 283, 9, -3, sz.lab, "#fff"));
  r += '<path d="M' + ufPt(c - 13, felso) + " C" + ufPt(c - 12, also - 18) + " " + ufPt(c - 10, also - 4) + " " + ufPt(c - 8, also + 2) + " L" + ufPt(c + 8, also + 2) +
       " C" + ufPt(c + 10, also - 4) + " " + ufPt(c + 12, also - 18) + " " + ufPt(c + 13, felso) + ' Z" fill="' + sz.test + '" stroke="' + UF_K + '" stroke-width="2.6"/>';
  r += UF_ON["ff-lab"] ? ufhSzalagNezet(c) : karUfLab(UF_ON, function () { return ufhSzalagNezet(c); });
  return r + "</g>";
}
function ufNzSzarv(sz, x, alap, csucs, w) {
  var d = "M" + ufPt(x - w, alap) + " L" + ufPt(x + w, alap) + " L" + ufPt(x, csucs) + " Z", cs = "";
  for (var k = 1; k <= 4; k++) { var y = alap + (csucs - alap) * k / 5.2, ww = w * (1 - k / 5.2); cs += "M" + ufPt(x - ww, y + 2) + " L" + ufPt(x + ww, y - 2) + " "; }
  return '<path d="' + d + '" fill="' + sz.szarv + '" stroke="' + UF_K + '" stroke-width="3" stroke-linejoin="round"/><path d="' + cs + '" stroke="' + sz.szarvCs + '" stroke-width="2.4" stroke-linecap="round"/>';
}
function ufElolArt(sz, s) {
  var o = [], TORZS = "M162 92 C153 116 151 132 153 146 C145 162 145 184 155 198 C167 210 213 210 225 198 C235 184 235 162 227 146 C229 132 227 116 218 92 Z";
  var FEJ = "M170 46 C158 52 156 72 162 86 C168 102 172 116 172 128 C172 142 180 148 190 148 C200 148 208 142 208 128 C208 116 212 102 218 86 C224 72 222 52 210 46 C202 40 178 40 170 46 Z";
  o.push('<defs>' + UF_DEFS_KOZOS + '<clipPath id="UFXnzT"><path d="' + TORZS + '"/></clipPath><clipPath id="UFXnzF"><path d="' + FEJ + '"/></clipPath></defs>');
  o.push('<g class="ucg">' + ufHaj(156, 186, 126, 258, 20, 8, s[0], s[2], "f") + ufHaj(158, 190, 140, 268, 16, -4, s[1], s[2], "f") + "</g>");   /* farok a hátsó láb mögül */
  o.push(ufNzLab(152, sz, 196, 232, true, true), ufNzLab(228, sz, 196, 232, true, true));
  o.push('<ellipse cx="190" cy="174" rx="52" ry="30" fill="' + sz.test + '" stroke="' + UF_K + '" stroke-width="2.6"/><ellipse cx="190" cy="174" rx="52" ry="30" fill="#000" opacity=".12"/>');
  o.push(ufNzLab(170, sz, 188, 230), ufNzLab(210, sz, 188, 230));
  o.push('<path class="uni-szor" d="' + TORZS + '" fill="' + sz.test + '"/><path d="' + TORZS + '" fill="url(#UFXfeny)"/>' +
    '<g clip-path="url(#UFXnzT)"><g filter="url(#UFXlagy)"><g fill="#fff" opacity=".55"><ellipse cx="172" cy="170" rx="12" ry="20"/><ellipse cx="208" cy="170" rx="12" ry="20"/></g>' +
    '<g fill="#000" opacity=".14"><ellipse cx="190" cy="140" rx="30" ry="12"/><ellipse cx="150" cy="176" rx="7" ry="26"/><ellipse cx="230" cy="176" rx="7" ry="26"/></g></g>' +
    '<path d="M190 160 C189 178 190 194 190 208" fill="none" stroke="' + UF_K + '" stroke-width="1.8" opacity=".25"/></g>' +
    '<path d="' + TORZS + '" fill="none" stroke="' + UF_K + '" stroke-width="3"/>');
  o.push('<g class="ucg">' + ufHaj(172, 58, 150, 96, 14, 6, s[1], s[2], "s") + ufHaj(168, 80, 148, 120, 12, 4, s[0], s[2], "s") + "</g>");
  var SR = [[208, 50, 234, 92, 22, -12], [214, 66, 240, 120, 22, -12], [220, 88, 244, 148, 22, -10], [224, 112, 242, 174, 20, -8], [226, 134, 236, 194, 16, -6]], sr = "";
  for (var i = SR.length - 1; i >= 0; i--) { var m = SR[i]; sr += ufHaj(m[0], m[1], m[2], m[3], m[4], m[5], s[i % 2], s[2], "s"); }
  o.push('<g class="ucg">' + sr + "</g>");
  o.push('<path d="M172 50 C165 38 164 26 168 14 C177 22 182 34 181 46 Z" fill="' + sz.test + '" stroke="' + UF_K + '" stroke-width="3"/><path d="M173 44 C170 36 170 29 171 22 C175 28 177 35 177 42 Z" fill="#f4a6c6" opacity=".55"/>',
    '<path d="M208 50 C215 38 216 26 212 14 C203 22 198 34 199 46 Z" fill="' + sz.test + '" stroke="' + UF_K + '" stroke-width="3"/><path d="M207 44 C210 36 210 29 209 22 C205 28 203 35 203 42 Z" fill="#f4a6c6" opacity=".55"/>',
    ufNzSzarv(sz, 190, 44, 0, 7),
    '<path class="uni-szor" d="' + FEJ + '" fill="' + sz.test + '"/>' +
    '<g clip-path="url(#UFXnzF)"><g filter="url(#UFXlagy)"><g fill="#fff" opacity=".55"><ellipse cx="190" cy="78" rx="12" ry="22"/></g><g fill="#000" opacity=".13"><ellipse cx="164" cy="104" rx="6" ry="22"/><ellipse cx="216" cy="104" rx="6" ry="22"/><ellipse cx="190" cy="146" rx="18" ry="6"/></g></g></g>' +
    '<path d="' + FEJ + '" fill="none" stroke="' + UF_K + '" stroke-width="3"/>',
    '<path d="M182 132 C177 136 178 142 183 143 M198 132 C203 136 202 142 197 143" fill="none" stroke="' + UF_K + '" stroke-width="2.2"/>',
    '<path d="M184 148 Q190 151 196 148" fill="none" stroke="' + UF_K + '" stroke-width="1.5" opacity=".4"/>');
  [[1, 170], [-1, 210]].forEach(function (e) {
    o.push('<g transform="translate(' + e[1] + ' 74) scale(' + e[0] + ' 1) rotate(-12)"><path d="M-10 2 Q0 -9 10 -1 Q1 9 -10 2 Z" fill="#fff" stroke="' + UF_K + '" stroke-width="1.8"/>' +
      '<circle cx="1" cy="0.6" r="4.4" fill="' + sz.szem + '"/><circle cx="1.3" cy="0.8" r="2.6" fill="#222"/><circle cx="-0.3" cy="-1.1" r="1.4" fill="#fff"/>' +
      '<path d="M-11 2 Q0 -11 11 -2" fill="none" stroke="' + UF_K + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M-9 -1 l-4 -4 M-5 -4.5 l-2 -5 M0 -6 l0 -5" stroke="' + UF_K + '" stroke-width="2" stroke-linecap="round"/></g>');
  });
  o.push('<g class="ucg">' + ufHaj(190, 42, 182, 76, 12, 5, s[0], s[2], "t") + ufHaj(192, 42, 200, 70, 10, -4, s[1], s[2], "t") + "</g>");
  o.push(csillagSVG(150, 22, 5, sz.szikra[0]), csillagSVG(232, 14, 4, sz.szikra[1]));
  return '<g stroke-linejoin="round" stroke-linecap="round">' + o.join("") + "</g>";
}
function ufHatulArt(sz, s) {
  var o = [], FAR = "M134 150 C130 120 160 106 190 114 C220 106 250 120 246 150 C248 176 242 194 232 208 L216 208 C210 198 202 192 190 190 C178 192 170 198 164 208 L148 208 C138 194 132 176 134 150 Z";
  var NYAK = "M172 66 C166 88 164 108 160 130 L220 130 C216 108 214 88 208 66 Z";
  o.push('<defs>' + UF_DEFS_KOZOS + '<clipPath id="UFXnhF"><path d="' + FAR + '"/></clipPath></defs>');
  o.push(ufNzLab(176, sz, 196, 230, false, true), ufNzLab(204, sz, 196, 230, false, true));   /* mellső pár a hátsók között */
  o.push(ufNzSzarv(sz, 190, 40, 2, 5),
    '<path d="M174 44 C166 32 166 20 170 10 C178 18 182 30 182 40 Z" fill="' + sz.test + '" stroke="' + UF_K + '" stroke-width="3"/>',
    '<path d="M206 44 C214 32 214 20 210 10 C202 18 198 30 198 40 Z" fill="' + sz.test + '" stroke="' + UF_K + '" stroke-width="3"/>',
    '<path class="uni-szor" d="' + NYAK + '" fill="' + sz.test + '" stroke="' + UF_K + '" stroke-width="3"/><path d="' + NYAK + '" fill="url(#UFXfeny)"/>',
    '<path class="uni-szor" d="M170 70 C164 52 172 36 190 34 C208 36 216 52 210 70 C204 80 176 80 170 70 Z" fill="' + sz.test + '" stroke="' + UF_K + '" stroke-width="3"/>');
  var SR = [[190, 40, 160, 80, 20, 10], [188, 60, 154, 104, 22, 12], [186, 82, 150, 126, 22, 12], [182, 104, 152, 140, 18, 8]], sr = "";
  for (var i = SR.length - 1; i >= 0; i--) { var m = SR[i]; sr += ufHaj(m[0], m[1], m[2], m[3], m[4], m[5], s[i % 2], s[2], "s"); }
  o.push('<g class="ucg">' + sr + ufHaj(192, 38, 206, 16, 12, -6, s[1], s[2], "s") + "</g>");
  o.push(ufNzLab(156, sz, 196, 234, true), ufNzLab(224, sz, 196, 234, true));
  o.push('<path class="uni-szor" d="' + FAR + '" fill="' + sz.test + '"/><path d="' + FAR + '" fill="url(#UFXfeny)"/>' +
    '<g clip-path="url(#UFXnhF)"><g filter="url(#UFXlagy)"><g fill="#fff" opacity=".6"><ellipse cx="162" cy="140" rx="17" ry="13"/><ellipse cx="218" cy="140" rx="17" ry="13"/></g>' +
    '<g fill="#000" opacity=".15"><ellipse cx="190" cy="176" rx="10" ry="30"/><ellipse cx="140" cy="178" rx="7" ry="22"/><ellipse cx="240" cy="178" rx="7" ry="22"/></g></g></g>' +
    '<path d="' + FAR + '" fill="none" stroke="' + UF_K + '" stroke-width="3"/>' +
    '<path d="M186 132 C183 160 178 180 172 196 M194 132 C197 160 202 180 208 196" fill="none" stroke="' + UF_K + '" stroke-width="1.8" opacity=".22"/>');
  o.push('<g transform="translate(154 166) scale(.55) translate(-120 -176)" stroke="' + UF_K + '">' + (UNI_JEL[sz.rajz] || UNI_JEL.korall) + "</g>");
  var FR = [[166, 228, 18, 8, 1], [214, 230, 18, -8, 1], [176, 254, 24, 10, 0], [204, 258, 24, -10, 0], [190, 272, 22, 4, 1]];
  o.push('<g class="ucg">' + FR.map(function (t) { return ufHaj(190, 120, t[0], t[1], t[2], t[3], s[t[4]], s[2], "f"); }).join("") + "</g>");
  o.push('<ellipse cx="190" cy="124" rx="9" ry="12" fill="' + sz.test + '" stroke="' + UF_K + '" stroke-width="2.6"/>');
  o.push(csillagSVG(142, 40, 5, sz.szikra[0]), csillagSVG(240, 30, 4, sz.szikra[1]));
  return '<g stroke-linejoin="round" stroke-linecap="round">' + o.join("") + "</g>";
}
/* a nézet a ló színeivel, a sörényszínnel, a szemszínnel, a szőrrel, a festékkel és a lakkal (a régi unikornisNezetArt párja) */
function ufNezetArt(nezet, rajz, kinezet, pfx, olt) {
  var f = forgatoSzinek(rajz, kinezet), a = UNI_SZIN[rajz] || UNI_SZIN.korall;
  var sz = { test: f.test, lab: f.lab, pata: f.pata, szarv: f.szarv, szarvCs: f.szarvCs, szem: f.szem, szikra: a.szikra, rajz: rajz }, s = [f.s1, f.s2, f.s3];
  var hatul = nezet === "hatul", nz = hatul ? "fhatul" : "felol", id = (pfx || "nz") + nezet;
  var on = ufhOn(olt);
  UF_FRIZ = ufFrizura(kinezet); UF_ON = on;
  var art = hatul ? ufHatulArt(sz, s) : ufElolArt(sz, s);
  UF_FRIZ = "egyenes"; UF_ON = {};
  art = ufhNezetTesz(art, nezet, on);   /* a holmik a nézetben (a rajzterv helyein) */
  art = festekAlkalmaz(art, kinezet && kinezet.festek, id, nz);
  art = szarnyFest(art, kinezet && kinezet.festek && kinezet.festek.szarny, id);   /* 🪽 */
  art = ufBokaFest(art, kinezet && kinezet.festek && kinezet.festek.boka, id);
  art = lakkAlkalmaz(art, kinezet && kinezet.lakk, id, nz);
  art = szorPeldany(art, kinezet && SZOR_BY[kinezet.szor], id, "nezet");
  return ufPeldany(art, id);
}

/* ── PÓZOK (a UNI_POZ párja, ugyanazokkal a nevekkel és kiváltó osztályokkal) ──
   l = a 4 láb a játék sorrendjében [felső°, térd/csánk°] (+ = a pata hátrafelé) · test = [x, y, billenés°] a csípő
   (UF_TEST_PONT) körül, vagy "talaj" (+ dolt = billenés): a legalsó pata a földön marad · nyak (a marnál), fej (a
   tarkónál): + = lefelé · farok: + = hátra-fel. Az ül / fekszik / alszik / hajol a jóváhagyott rajzterv pózai. */
var UF_POZ = {
  ul:      { l: [[-24, -24], [-22, -26], [42, 0], [42, 0]], test: [28, 89, -42], nyak: 28, fej: 14, farok: -24 },
  fekszik: { l: [[-85, 165], [-70, 150], [92, -172], [-75, 165]], test: [0, 82, 0], farok: 58 },
  alszik:  { l: [[-85, 165], [-70, 150], [92, -172], [-75, 165]], test: [0, 82, 0], farok: 58, nyak: 40, fej: 30 },
  felnez:  { l: [[-85, 165], [-70, 150], [92, -172], [-75, 165]], test: [0, 82, 0], farok: 54, nyak: -14, fej: -24 },
  nyujt:   { l: [[-6, 4], [-6, 4], [-52, 40], [-58, 44]], test: "talaj", dolt: 12, nyak: -12, fej: -18, farok: -40 },
  guggol:  { l: [[30, -60], [30, -60], [-30, 60], [-30, 60]], test: "talaj", nyak: 4, fej: 4, farok: -10 },
  hajol:   { l: [[0, 0], [0, 0], [-14, 30], [-18, 36]], test: [0, 6, 7], nyak: 46, fej: 26, farok: -6 },
  figyel:  { test: [0, 0, 0], nyak: 6, fej: 8 },
  szarvvar:{ test: [0, -2, 0], nyak: 2, fej: 2 },
  orul:    { test: [0, -4, 0], nyak: -6, fej: -8, farok: -16 },
  tenyer:  { test: [0, 0, 0], nyak: 12, fej: 14 },
  gondol:  { test: [0, 0, 0], nyak: -4, fej: -6 }
};
var UF_NULLA = [[0, 0], [0, 0], [0, 0], [0, 0]];
function ufLabPont(i, q, a) { var L = UF_LAB[i]; return uniForgat(uniForgat(q, a[1], L.terd), a[0], L.piv); }
/* ennyit kell a testnek ereszkednie (dolt fokos billenés mellett), hogy a legalsó pata a földön legyen */
function ufTalajDy(l, dolt) {
  var most = -1e9;
  for (var i = 0; i < 4; i++) ufTalp(i).forEach(function (q) { most = Math.max(most, uniForgat(ufLabPont(i, q, l[i]), dolt, UF_TEST_PONT)[1]); });
  return UF_TALAJ - most;
}
function ufPozAllas(nev, m) {
  var pz = UF_POZ[nev]; if (m == null) m = 1;
  var l = (pz.l || UF_NULLA).map(function (a) { return [a[0] * m, a[1] * m]; }), t;
  if (pz.test === "talaj") { var d = (pz.dolt || 0) * m; t = [0, ufTalajDy(l, d), d]; }
  else t = [pz.test[0] * m, pz.test[1] * m, pz.test[2] * m];
  return { l: l, t: t, ny: (pz.nyak || 0) * m, fe: (pz.fej || 0) * m, fa: (pz.farok || 0) * m };
}
function ufTestTr(t) { return "translate(" + uniK(t[0]) + "px," + uniK(t[1]) + "px) rotate(" + uniK(t[2]) + "deg)"; }
function ufRot(a) { return "rotate(" + uniK(a) + "deg)"; }
/* egy állás minden ízülete: [szelektor-vég, transform] */
function ufReszek(all) {
  var r = [];
  UNI_JARAS_LAB.forEach(function (lab, i) {
    r.push(["c" + i, " .uni-fantasy " + lab + " .uni-comb", ufRot(all.l[i][0])]);
    r.push(["t" + i, " .uni-fantasy " + lab + " .uni-terd", ufRot(all.l[i][1])]);
  });
  r.push(["test", " .uni-fantasy .uni-test", ufTestTr(all.t)], ["nyak", " .uni-fantasy .uni-nyak", ufRot(all.ny)],
         ["fej", " .uni-fantasy .uni-fej", ufRot(all.fe)], ["farok", " .uni-fantasy .uni-farok-iz", ufRot(all.fa)]);
  return r;
}
function ufPozCSS() {
  var css = "";
  function sel(lista, veg) { return lista.map(function (x) { return x + veg; }).join(","); }
  Object.keys(UF_POZ).forEach(function (nev) {
    var kiv = [".uni-poz-" + nev].concat((UNI_POZ[nev] && UNI_POZ[nev].osztaly) || []);
    ufReszek(ufPozAllas(nev, 1)).forEach(function (r) { css += sel(kiv, r[1]) + "{transform:" + r[2] + "}\n"; });
  });
  Object.keys(UNI_MOZDULAT).forEach(function (nev) {
    var md = UNI_MOZDULAT[nev], kiv = [".uni-mozd-" + nev].concat(md.osztaly || []);
    var kockak = md.kulcs.map(function (k) { return [k[0], ufReszek(ufPozAllas(md.poz, k[1]))]; });
    kockak[0][1].forEach(function (r0, j) {
      var an = "uf-m-" + nev + "-" + r0[0];
      css += "@keyframes " + an + "{" + kockak.map(function (k) { return k[0] + "%{transform:" + k[1][j][2] + "}"; }).join("") + "}\n";
      css += sel(kiv, r0[1]) + "{animation:" + an + " " + md.ido + "s ease-in-out 1}\n";
    });
  });
  return css;
}
/* ── JÁRÁS (a UNI_JARAS táblával, a varázsalak csontvázán) ── */
function ufJarasTest(szogek, foldon) {
  var P = UF_TEST_PONT, talp = [], tam = { h: null, e: null };
  for (var i = 0; i < 4; i++) {
    ufTalp(i).forEach(function (q) {
      var u = ufLabPont(i, q, szogek[i]), cs = i < 2 ? "h" : "e";
      talp.push([u[0], u[1], q[1]]);
      if (foldon[i] && (!tam[cs] || u[1] - q[1] > tam[cs][1])) tam[cs] = [u[0], u[1] - q[1]];
    });
  }
  var th = 0;
  if (tam.h && tam.e) th = Math.max(-UNI_JARAS_BILLEN, Math.min(UNI_JARAS_BILLEN, (-tam.e[1] + tam.h[1]) / (tam.e[0] - tam.h[0]) * 180 / Math.PI));
  var mely = -1e9;
  talp.forEach(function (t) { mely = Math.max(mely, uniForgat([t[0], t[1]], th, P)[1] - t[2]); });
  return [0, -mely, th];
}
function ufJarasAllas(md, p) {
  var fz = [0, 1, 2, 3].map(function (i) { return (p + 1 - md.fazis[i]) % 1; });
  var sz = fz.map(function (q, i) { return uniLabFazis(md, i < 2, q); });
  var f = md.fej[0] + md.fej[1] * Math.cos(2 * Math.PI * md.fej[2] * p);
  return { l: sz, t: ufJarasTest(sz, fz.map(function (q) { return q <= md.talaj; })), ny: f / 2, fe: f / 2,
           fa: md.farok[0] + md.farok[1] * Math.sin(2 * Math.PI * md.farok[2] * p) };
}
function ufJarasCSS() {
  var css = "";
  Object.keys(UNI_JARAS).forEach(function (nev) {
    var md = UNI_JARAS[nev], kocka = [];
    for (var k = 0; k <= UNI_JARAS_LEPES; k++) kocka.push(ufReszek(ufJarasAllas(md, k / UNI_JARAS_LEPES)));
    kocka[0].forEach(function (r0, j) {
      var an = "uf-j-" + nev + "-" + r0[0];
      css += "@keyframes " + an + "{" + kocka.map(function (a, k) { return uniK(k * 100 / UNI_JARAS_LEPES) + "%{transform:" + a[j][2] + "}"; }).join("") + "}\n";
      css += ".uni-jar-" + nev + r0[1] + "{animation:" + an + " calc(" + md.ido + "s / var(--jar-tempo, 1)) linear var(--jar-kezd, 0s) infinite}\n";
    });
  });
  return css;
}
/* a pata földön töltött ideje alatt a test ennyit halad (rajz-egység / mp) — a mellső-közeli láb talpából */
function ufJarasSebesseg(nev) {
  var md = UNI_JARAS[nev], q = ufTalp(3)[1];
  var x0 = ufLabPont(3, q, uniLabFazis(md, false, 0))[0], x1 = ufLabPont(3, q, uniLabFazis(md, false, md.talaj))[0];
  return Math.abs(x0 - x1) / (md.talaj * md.ido);
}

/* ── A VARÁZSTÜKÖR AZ ODÚBAN (1. kör: csak a pult kapcsolja be; az ajándék-jelenet a 2. körben jön) ── */
var UF_TUKOR_HELY = [696, 250];   /* 🏠 odú-rendezés (12-06, a producer): a jobb falon, az emlékpolc (odu.js EMLEK_POLC) fölött */
function ufTukorSVG() {
  var s = '<g transform="translate(' + UF_TUKOR_HELY[0] + ' ' + UF_TUKOR_HELY[1] + ') scale(.78)">';
  s += '<ellipse cx="0" cy="0" rx="40" ry="54" fill="#ffe9ad" opacity=".22"/>';
  s += '<path d="M0 -50 C26 -50 34 -26 34 0 C34 30 22 48 0 48 C-22 48 -34 30 -34 0 C-34 -26 -26 -50 0 -50 Z" fill="#d6a640" stroke="#9a6f1e" stroke-width="2.4"/>';
  s += '<path d="M0 -42 C20 -42 26 -22 26 0 C26 24 17 40 0 40 C-17 40 -26 24 -26 0 C-26 -22 -20 -42 0 -42 Z" fill="#cfe6f7"/>';
  s += '<path d="M0 -42 C20 -42 26 -22 26 0 C26 24 17 40 0 40 C-17 40 -26 24 -26 0 C-26 -22 -20 -42 0 -42 Z" fill="#c8a8f0" opacity=".35"/>';
  s += '<path d="M-12 -28 Q-18 -6 -12 14" stroke="#fff" stroke-width="4" fill="none" opacity=".8" stroke-linecap="round"/>';
  s += '<path d="M-4 -32 Q-7 -22 -5 -12" stroke="#fff" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/>';
  s += csillagSVG(0, -56, 7, "#ffd24d") + csillagSVG(-30, 38, 4, "#f6a5c0") + csillagSVG(30, 36, 4, "#9fd8ff");
  s += '<g class="uf-tukor-csillog">' + csillagSVG(10, -18, 4, "#fff") + csillagSVG(-8, 20, 3, "#fff") + "</g>";
  return s + "</g>";
}
var UF_TUKOR_CEL = { id: "tukor", felirat: "Varázstükör", csakFantasy: true, hit: [UF_TUKOR_HELY[0] - 30, UF_TUKOR_HELY[1] - 50, 60, 96], fx: UF_TUKOR_HELY[0], fy: UF_TUKOR_HELY[1] - 56, cx: UF_TUKOR_HELY[0] - 70 };
/* járt-e már varázsalakban valamelyik lova (az első koppintásnál a gyerek választ lovat) */
function ufVoltAtvaltozas() { return LENY_SORREND.some(function (k) { var p = ufProfil(k); return !!(p && p.alak && p.alak.mikor); }); }
function ufNevE(p) { return p && p.alak && p.alak.nev ? String(p.alak.nev) : ""; }
/* a tükör lapja: elsőre a lóválasztás; utána a két alak egymás mellett, a gyerek koppint arra, amelyik legyen */
function ufTukorNyit() {
  ufHivoZar();
  if (!ufVoltAtvaltozas()) { ufLoValaszt(); return; }
  var p = P(), c = LENYEK[mentes.leny], most = ufAlak(p), nev = ufNevE(p);
  $("odu-lap-cim").textContent = "🪞 Varázstükör";
  var host = $("odu-lap-tartalom"); host.innerHTML = "";
  host.appendChild(el("div", "uf-tukor-cim", "Koppints arra, amelyik lenni szeretnél!"));
  var sor = el("div", "uf-tukor-sor");
  [["regi", "Mostani alakom"], ["fantasy", nev ? "✨ " + nev : "Varázsalak"]].forEach(function (a) {
    var b = el("button", "uf-tukor-kartya" + (a[0] === most ? " most" : ""));
    var rajz = a[0] === "fantasy" ? ufUnikornisSVG("uf-tk-" + a[0], c.rajz, 1, p.fKinezet || null, ufOltNorm(p))
                                  : unikornisSVG("uf-tk-" + a[0], c, 1, p.oltozet, p.kinezet || null, "regi");
    b.innerHTML = '<svg viewBox="-100 -142 200 160" xmlns="http://www.w3.org/2000/svg">' + rajz + "</svg>" +
      '<span class="uf-tukor-nev">' + htmlVed(a[1]) + "</span>" + (a[0] === most ? '<span class="uf-tukor-most">✓ Most ilyen vagy</span>' : "");
    b.onclick = function () {
      hangGomb();
      $("odu-lap").hidden = true;
      if (a[0] === ufAlak(P())) { oduUniHaza(); return; }
      ufAtvaltozik(a[0], a[0] === "fantasy" && !ufNevE(P()) ? ufNevAdas : null);
    };
    sor.appendChild(b);
  });
  host.appendChild(sor);
  if (ufKolcsonVanMit()) {   /* 🎁 4. kör: a régi holmi kölcsönadása / visszakérése (fantasy-holmik.js) */
    var kk = el("button", "nagy-gomb uf-kk-nyit", ufAlak(p) === "fantasy" ? "🎁 Kölcsönadod a régi holmidat?" : "🎁 Kölcsönadás");
    kk.onclick = function () { hangGomb(); ufKolcsonLap(); };
    host.appendChild(kk);
  }
  $("odu-lap").hidden = false;
}
/* az első alkalom: „Melyik lovad változzon át?” — mind az öt ló a mostani alakjában; lehet nemet is mondani */
function ufLoValaszt() {
  $("odu-lap-cim").textContent = "🪞 Varázstükör";
  var host = $("odu-lap-tartalom"); host.innerHTML = "";
  host.appendChild(el("div", "uf-tukor-cim", "Melyik lovad változzon át?"));
  var sor = el("div", "uf-tukor-sor");
  LENY_SORREND.forEach(function (k) {
    var p = ufProfil(k), c = LENYEK[k]; if (!p || !c) return;
    var b = el("button", "uf-tukor-kartya kicsi" + (k === mentes.leny ? " most" : ""));
    b.innerHTML = '<svg viewBox="-100 -142 200 160" xmlns="http://www.w3.org/2000/svg">' + unikornisSVG("uf-lv-" + k, c, 1, p.oltozet, p.kinezet || null, "regi") + "</svg>" +
      '<span class="uf-tukor-nev">' + htmlVed(c.nev) + "</span>";
    b.onclick = function () { hangGomb(); $("odu-lap").hidden = true; ufLoAtvaltozik(k); };
    sor.appendChild(b);
  });
  host.appendChild(sor);
  host.appendChild(el("div", "uf-tukor-al", "A többi lovad később is átváltozhat, a saját odújában, ennél a tükörnél."));
  var nem = el("button", "nagy-gomb uf-most-nem", "Most nem");
  nem.onclick = function () { hangGomb(); $("odu-lap").hidden = true; ufHivo("🪞 A tükör itt marad. Bármikor visszajöhetsz.", 4500); };
  host.appendChild(nem);
  $("odu-lap").hidden = false;
}
/* a választott ló átváltozik: ha nem ő van itthon, előbb az ő odúja nyílik */
function ufLoAtvaltozik(k) {
  if (k !== mentes.leny && mentes.profilok[k]) {
    mentes.leny = k; ment();
    oduNyit();
    setTimeout(function () { if (oduAktiv() && mentes.leny === k) ufAtvaltozik("fantasy", ufNevAdas); }, 1300);
    return;
  }
  ufAtvaltozik("fantasy", ufNevAdas);
}
/* névadás: 6 név közül, vagy a gyerek maga ír egyet */
var UF_NEVEK = ["Holdsugár", "Csillagszél", "Hajnalpír", "Ezüstfény", "Szélvész", "Álomvirág"];
function ufNevAdas() {
  if (!oduAktiv()) return;
  $("odu-lap-cim").textContent = "✨ Mi legyen a neve?";
  var host = $("odu-lap-tartalom"); host.innerHTML = "";
  var kep = el("div", "uf-nev-kep"), pk = P();   /* az új alak itt is látszik: tudja, kinek ad nevet */
  kep.innerHTML = '<svg viewBox="-100 -142 200 160" xmlns="http://www.w3.org/2000/svg">' + ufUnikornisSVG("uf-nev-u", LENYEK[mentes.leny].rajz, 1, pk.fKinezet || null, ufOltNorm(pk)) + "</svg>";
  host.appendChild(kep);
  host.appendChild(el("div", "uf-tukor-cim", "Mi legyen a varázsalak neve? Válassz, vagy írj egyet!"));
  var racs = el("div", "uf-nev-racs"), mezo = document.createElement("input"), kesz = el("button", "nagy-gomb kiemelt uf-nev-kesz", "✓ Ez lesz a neve");
  UF_NEVEK.forEach(function (n) {
    var b = el("button", "uf-nev-gomb", n);
    b.onclick = function () { hangGomb(); mezo.value = n; frissit(); Array.prototype.forEach.call(racs.children, function (x) { x.classList.toggle("valasztott", x === b); }); };
    racs.appendChild(b);
  });
  host.appendChild(racs);
  mezo.type = "text"; mezo.maxLength = 16; mezo.className = "uf-nev-mezo"; mezo.placeholder = "Vagy írd ide…"; mezo.setAttribute("aria-label", "A varázsalak neve");
  mezo.oninput = function () { frissit(); Array.prototype.forEach.call(racs.children, function (x) { x.classList.toggle("valasztott", x.textContent === mezo.value.trim()); }); };
  host.appendChild(mezo);
  function frissit() { kesz.disabled = !mezo.value.trim(); }
  kesz.onclick = function () {
    var n = mezo.value.trim().replace(/\s+/g, " ").slice(0, 16); if (!n) return;
    hangGomb();
    var p = P(); if (!p.alak || typeof p.alak !== "object") p.alak = {};
    p.alak.nev = n; ment();
    $("odu-lap").hidden = true;
    ufHivo("✨ " + n, 4000);
    mondd(n + ". Szép név!");
    oduUniHaza();
  };
  frissit();
  host.appendChild(kesz);
  $("odu-lap").hidden = false;
}
/* átváltozás az odúban: szikrafelhő, a régi alak elhalványul, az új kirajzolódik (~2 mp; nyugodt módban csak csere) */
function ufAtvaltozik(forma, kesz) {
  var p = P();
  if (!p.alak || typeof p.alak !== "object") p.alak = {};
  p.alak.forma = forma; if (!p.alak.mikor) p.alak.mikor = Date.now();
  ment();
  var alvo = document.getElementById("odu-uni-alvo"), c = LENYEK[mentes.leny];
  function csere() { if (alvo) alvo.innerHTML = unikornisSVG("odu-uni", c, 1, P().oltozet); }
  function vege() { oduUniHaza(); if (kesz) setTimeout(kesz, 400); }
  if (!alvo || nyugiMod()) { csere(); vege(); return; }
  var szoba = alvo.closest("svg"), fel = document.createElementNS("http://www.w3.org/2000/svg", "g"), x = ODU_UNI.x, s = "";
  for (var i = 0; i < 16; i++) {
    var a = i / 16 * Math.PI * 2, r = 40 + (i % 3) * 22;
    s += '<g class="uf-szikra-repul" style="animation-delay:' + (i % 5) * .12 + 's">' + csillagSVG(x + Math.cos(a) * r, 420 + Math.sin(a) * r * .8, 5 + (i % 3) * 2, ["#ffd24d", "#f6a5c0", "#9fd8ff", "#fff"][i % 4]) + "</g>";
  }
  fel.setAttribute("class", "uf-atvalt-szikra"); fel.setAttribute("pointer-events", "none"); fel.innerHTML = s;
  if (szoba) szoba.appendChild(fel);
  alvo.classList.add("uf-elhalvanyul");
  if (typeof hangSiker === "function") try { hangSiker(); } catch (e) { /* csendes: hang vagy rezgés nélkül is játszható */ }
  setTimeout(function () {
    csere();
    alvo.classList.remove("uf-elhalvanyul"); alvo.classList.add("uf-kirajzol");
    setTimeout(function () { alvo.classList.remove("uf-kirajzol"); if (fel.parentNode) fel.parentNode.removeChild(fel); vege(); }, 1100);
  }, 900);
}

/* ── felirat a szoba alján (hang nélkül is érthető): „Koppints a tükörre!” ── */
var _ufHivoIdo = null;
function ufHivo(szoveg, mp) {
  var d = document.getElementById("uf-hivo");
  if (!d) { d = document.createElement("div"); d.id = "uf-hivo"; d.className = "uf-hivo"; document.body.appendChild(d); }
  d.textContent = szoveg; d.hidden = false;
  clearTimeout(_ufHivoIdo);
  _ufHivoIdo = setTimeout(ufHivoZar, mp || 12000);
}
function ufHivoZar() { clearTimeout(_ufHivoIdo); var d = document.getElementById("uf-hivo"); if (d) d.hidden = true; }

/* ── 🦉 AZ AJÁNDÉK-JELENET: megnyílás után a következő odúba lépéskor a lila bagoly hozza a varázstükröt ──
   Nem jön, ha a sárkánynak most van jelenete (lelet, kikelés, elröppenés, térkép), és az újoncnál a menet napi egy új
   dolga közül való: ha ma már nyílt valami, vagy sárkány-nap van, holnap jön (r.napok[nap] = "fantasy"). */
function ufSarkanyJelenetVar() {
  if (typeof lenyTar !== "function") return false;
  try {
    var l = lenyTar();
    if (typeof lenyElropVar === "function" && lenyElropVar(l)) return true;
    if (l.fazis === "kaland" && typeof kalandTar === "function" && !kalandTar(l).bagoly) return true;
    if (l.fazis === "tojas" && (!l.lelet || (typeof lenyTojasAll === "function" && lenyTojasAll(l).kesz))) return true;
  } catch (e) { elnyelt("odu:jelenet", e); }
  return false;
}
function ufAjandekKell() {
  if (!fantasyNyitva()) return false;
  var r = fantasyRek(false);
  if (r && r.latta) return false;
  if (ufSarkanyJelenetVar()) return false;
  var m = typeof nyitasMenet === "function" ? nyitasMenet() : null;
  if (m) {
    var nap = nyitasNapja(m.r, m.p), foglalt = m.r.napok[nap];
    if (foglalt != null && foglalt !== "fantasy") return false;
    if (nyitasSarkanyNap(m, nap)) return false;
  }
  return true;
}
function fantasyOduNyit() {
  if (!ufAjandekKell()) return;
  var leny = mentes.leny;
  setTimeout(function () {
    var f = document.getElementById("leny-fedo");
    if (!oduAktiv() || mentes.leny !== leny || (f && !f.hidden) || !$("odu-lap").hidden || !ufAjandekKell()) return;
    ufAjandekJelenet();
  }, 1600);
}
function ufTukorKicsi() { return '<g transform="translate(0 50) scale(.62) rotate(-6)"><g transform="translate(' + (-UF_TUKOR_HELY[0]) + ' ' + (-UF_TUKOR_HELY[1]) + ')">' + ufTukorSVG() + "</g></g>"; }
function ufAjandekJelenet() {
  var m = typeof nyitasMenet === "function" ? nyitasMenet() : null;
  if (m) { var nap = nyitasNapja(m.r, m.p); if (m.r.napok[nap] == null) { m.r.napok[nap] = "fantasy"; ment(); } }
  var s = '<svg class="kt-bagoly-kep" viewBox="-80 -80 160 170" xmlns="http://www.w3.org/2000/svg"><g class="kt-bagoly-repul">' +
    '<path d="M-30 -10Q-70 -40 -76 -6Q-56 -10 -34 10Z" fill="#b48fd6" stroke="#8a6fc0" stroke-width="2"/><path d="M30 -10Q70 -40 76 -6Q56 -10 34 10Z" fill="#b48fd6" stroke="#8a6fc0" stroke-width="2"/>' +
    bagolyLilaTest(bagolyPislog("4.5s", "0;.94;.97;1", bagolyPupillak(-12, 6.5))) + ufTukorKicsi() + "</g></svg>";
  var mondat = "Huhú! Hoztam neked egy varázstükröt. Aki belenéz, új alakot kaphat. Felakasztom a falra!";
  var d = lenyFedo('<div class="leny-kartya kt-bagoly-kartya">' + s + '<p class="leny-szoveg">🔊 ' + mondat + "</p>" +
    '<button class="nagy-gomb kiemelt" id="uf-ajandek-ok">🪞 Akaszd fel!</button></div>');
  mondd(mondat);
  d.querySelector("#uf-ajandek-ok").addEventListener("click", function () {
    hangGomb(); lenyFedoZar();
    fantasyRek(true).latta = 1; ment();
    if (!oduAktiv()) return;
    renderOdu();
    var t = document.getElementById("odu-t-tukor");
    if (t) { t.classList.add("bemutat-ragyog"); setTimeout(function () { t.classList.remove("bemutat-ragyog"); }, 8000); }
    ufHivo("🪞 Koppints a tükörre!", 15000);
    mondd("Koppints a tükörre!");
  });
}

/* ── a CSS (egyszer, betöltéskor; a renderer.js uni-poz-css-e UTÁN, hogy a .uni-fantasy szabályok nyerjenek) ── */
(function ufStilus() {
  if (typeof document === "undefined" || document.getElementById("uf-css")) return;
  var st = document.createElement("style"); st.id = "uf-css";
  st.textContent = ufPozCSS() + ufJarasCSS() +
    ".uni-alszik .uni-fantasy .uf-szikra{display:none}\n" +
    ".uf-tukor-csillog{animation:uf-csillog 2.6s ease-in-out infinite}\n@keyframes uf-csillog{0%,100%{opacity:.2}50%{opacity:1}}\n" +
    ".uf-elhalvanyul{transition:opacity .9s ease-in,filter .9s ease-in;opacity:0;filter:brightness(2.2)}\n" +
    ".uf-kirajzol{animation:uf-kirajzol 1.1s ease-out 1}\n@keyframes uf-kirajzol{0%{opacity:0;filter:brightness(2.2)}100%{opacity:1;filter:brightness(1)}}\n" +
    ".uf-szikra-repul{transform-box:fill-box;transform-origin:50% 50%;animation:uf-szikra 1.6s ease-out both}\n" +
    "@keyframes uf-szikra{0%{opacity:0;transform:scale(.2)}30%{opacity:1;transform:scale(1.3)}100%{opacity:0;transform:scale(.6) translateY(-30px)}}\n" +
    ".uf-tukor-cim{text-align:center;font-weight:800;font-size:1.15em;color:#5a3f8a;margin:6px 0 12px}\n" +
    ".uf-tukor-sor{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}\n" +
    ".uf-tukor-kartya{display:flex;flex-direction:column;align-items:center;gap:4px;width:min(44%,260px);padding:10px;border-radius:18px;border:3px solid #d9c8f5;background:#fffaf0;cursor:pointer;font:inherit}\n" +
    ".uf-tukor-kartya svg{width:100%;height:auto}\n.uf-tukor-kartya.most{border-color:#e0a92e;background:#fff3d6}\n" +
    ".uf-tukor-nev{font-weight:800;font-size:1.1em;color:#5a3f8a}\n.uf-tukor-most{font-size:.9em;color:#9a6f1e;font-weight:700}\n" +
    ".uf-tukor-kartya.kicsi{width:min(30%,170px);padding:6px}\n" +
    ".uf-tukor-al{text-align:center;color:#7a6a5e;margin:12px 0 4px;font-size:.95em}\n" +
    ".uf-most-nem{display:block;margin:10px auto 0}\n" +
    ".uf-nev-racs{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:520px;margin:0 auto 12px}\n" +
    ".uf-nev-gomb{padding:12px 8px;border-radius:14px;border:3px solid #d9c8f5;background:#fffaf0;font:inherit;font-weight:800;font-size:1.05em;color:#5a3f8a;cursor:pointer}\n" +
    ".uf-nev-gomb.valasztott{border-color:#e0a92e;background:#fff3d6}\n" +
    ".uf-nev-mezo{display:block;margin:0 auto 12px;width:min(320px,90%);padding:10px 14px;border-radius:12px;border:3px solid #d9c8f5;font:inherit;font-size:1.1em;text-align:center}\n" +
    ".uf-nev-kep{width:min(220px,50%);margin:0 auto}\n.uf-nev-kep svg{width:100%;height:auto}\n" +
    ".uf-nev-kesz{display:block;margin:0 auto}\n.uf-nev-kesz:disabled{opacity:.45;cursor:default}\n" +
    /* 🎁 kölcsönadás (fantasy-holmik.js) */
    ".uf-kk-nyit{display:block;margin:14px auto 0}\n.uf-kk-vissza{margin:0 0 6px}\n" +
    ".uf-kk-sor{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:8px}\n" +
    ".uf-kk-kartya{display:flex;flex-direction:column;align-items:center;gap:2px;width:118px;padding:8px 6px;border-radius:16px;border:3px solid #d9c8f5;background:#fffaf0;cursor:pointer;font:inherit}\n" +
    ".uf-kk-nev{font-weight:800;color:#5a3f8a;font-size:.95em;text-align:center}\n.uf-kk-al{font-size:.85em;color:#7a6a5e}\n" +
    ".uf-kk-gomb{margin-top:4px;padding:4px 10px;border-radius:12px;background:#ffe9ad;font-weight:800;color:#7a5410;font-size:.9em}\n" +
    ".uf-kk-egy{display:flex;flex-direction:column;align-items:center;margin:0 auto 4px}\n.uf-kk-egy .uf-kk-kep{width:86px;height:72px}\n" +
    ".uf-tukor-kartya.uf-kk-tilt{opacity:.5}\n" +
    ".uf-kk-szin{display:flex;align-items:center;justify-content:center;gap:4px;max-width:560px;margin:0 auto}\n.uf-kk-lo{width:40%}\n.uf-kk-lo svg{width:100%;height:auto}\n" +
    ".uf-kk-repul{width:20%;display:flex;justify-content:center;animation:uf-kk-repul 1.4s ease-in-out both}\n.uf-kk-repul.nyugi{animation:none}\n" +
    "@keyframes uf-kk-repul{0%{transform:translateX(-120%) scale(.7);opacity:0}25%{opacity:1}100%{transform:translateX(0) scale(1);opacity:1}}\n" +
    ".uf-hivo{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:55;background:#fffaf0;border:3px solid #a88fce;border-radius:18px;padding:10px 22px;font-weight:800;font-size:clamp(17px,3.6vw,22px);color:#5a3f8a;box-shadow:0 4px 14px rgba(60,40,90,.25);pointer-events:none}\n.uf-hivo[hidden]{display:none}\n" +
    "#odu-t-tukor.bemutat-ragyog{animation:bemutat-ragyog 1.3s ease-in-out 6}\n" +
    "@media (prefers-reduced-motion:reduce){.uf-tukor-csillog,.uf-szikra-repul,.uf-kirajzol{animation:none}.uf-elhalvanyul{transition:none}}\n";
  (document.head || document.documentElement).appendChild(st);
})();
