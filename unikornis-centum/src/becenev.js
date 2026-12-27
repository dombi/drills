/* ============ 6+c) 🏷️ BECENÉV — egy unikornisnak EGY neve van, és bármikor átnevezhető (2026-12-27; terv/nevtabla-tervlap.html) ============
   Az egyetlen hivatalos hely: P().becenev (minden alakban ez a neve). Írja: az első perc (nyitokep.js), a névtábla az odúban (itt),
   a „Szülőknek” lap (events.js). Olvasni mindig a uniNev(p, k)-val; amit a TÖBBIEK látnak, az a csodaNev (csoda.js: a gyerek saját nevét kiszűri).
   P().nevRegi = az előző neve: a névadó lapon elöl áll, így egy koppintással visszakapható. */
var NEV_AJANLOTT = ["Holdsugár", "Csillagszél", "Hajnalpír", "Ezüstfény", "Szélvész", "Álomvirág"];   /* utánuk az első perc nevei (EP_NEVEK) */
var NEV_LAPON = 6;
var NEV_HOVA = false;   /* a közös téren a saját névcímkére koppintott: a most nyíló odúban a névtáblához megy (paripantisz-ter.js terNevhez) */

/* nagy kezdőbetű, legfeljebb 16 betű; a név a gyerek gépéről jön, és HTML-be is kerül: a jeleket kiszedjük */
function nevSzep(s) {
  var n = String(s || "").replace(/[<>&"]/g, "").replace(/\s+/g, " ").trim().slice(0, 16).trim();
  return n ? n.charAt(0).toUpperCase() + n.slice(1) : "";
}
/* a k unikornis neve; ha még nem kapott, a fajtája */
function uniNev(p, k) { return nevSzep(p && p.becenev) || (LENYEK[k] || {}).nev || String(k || ""); }
/* 2026-12-27 előtt két külön név volt (becenev + a varázsalaké: alak.nev). Az marad, amelyik eddig látszott; a másik a nevRegi.
   A profilNormal hívja; kétszer futva sem változtat semmin. */
function nevAtvezet(p) {
  if (typeof p.becenev !== "string") p.becenev = "";
  var v = nevSzep(p.alak && p.alak.nev), b = nevSzep(p.becenev);
  if (!v) return;
  if (!b || p.alak.forma === "fantasy") { if (b && b !== v) p.nevRegi = b; p.becenev = v; }
  else if (b !== v) p.nevRegi = v;
  p.alak.nev = "";
}

/* ── a tábla az odú bal falán, az ablak mellett (odu.js: ODU_CELOK „nev”) ── */
var NEV_TABLA = [50, 172, .74];   /* közép x, y (odú-koordináta), méret */
function nevTablaSVG() {
  var n = uniNev(P(), mentes.leny);
  return '<g transform="translate(' + NEV_TABLA[0] + ' ' + NEV_TABLA[1] + ') scale(' + NEV_TABLA[2] + ')"><g class="nevtabla-leng">' +
    '<path d="M-57 -22 L0 -54 L57 -22" fill="none" stroke="#9a7bc4" stroke-width="3.4" stroke-linejoin="round"/>' +
    '<circle cy="-55" r="5.5" fill="#e58bb0" stroke="#a9557c" stroke-width="1.6"/>' +
    '<path d="M-67 -18Q-71 -25 -62 -26 0 -33 62 -26 71 -25 67 -18 62 2 68 22 71 30 61 31 0 37 -61 31 -71 30 -68 22 -62 2 -67 -18Z" transform="translate(2 5)" fill="#5a3f86" opacity=".22"/>' +
    '<path d="M-67 -18Q-71 -25 -62 -26 0 -33 62 -26 71 -25 67 -18 62 2 68 22 71 30 61 31 0 37 -61 31 -71 30 -68 22 -62 2 -67 -18Z" fill="#dcae72" stroke="#8a5a34" stroke-width="2.6"/>' +
    '<path d="M-64 -17Q-68 -23 -60 -24 0 -30 60 -24 67 -23 64 -17 62 -10 62 -6 0 -13 -62 -6 -62 -10 -64 -17Z" fill="#f3d6a4" opacity=".85"/>' +
    '<path d="M-64 14Q0 21 64 14 66 24 65 27 0 33 -65 27 -66 24 -64 14Z" fill="#bd8850" opacity=".5"/>' +
    '<path d="M-57 24Q0 29 57 24M-55 -10q14 3 26 0M31 16q12 -3 22 0" fill="none" stroke="#a8743f" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>' +
    '<text y="11" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="' + Math.min(27, 184 / n.length).toFixed(1) + '" fill="#5b3420">' + htmlVed(n) + '</text>' +
    '<g transform="translate(-62 28)"><path d="M-4 -2q-13 1 -13 9 11 2 13 -9ZM4 -1q12 4 10 12 -10 -1 -10 -12Z" fill="#8fcf8a" stroke="#4f8f5a"/>' +
      '<g fill="#f9a9c6" stroke="#c96a94"><circle cy="-7" r="5"/><circle cx="7" cy="-2" r="5"/><circle cx="4" cy="6" r="5"/><circle cx="-4" cy="6" r="5"/><circle cx="-7" cy="-2" r="5"/></g><circle r="4" fill="#ffe08a" stroke="#d6a640"/></g>' +
    csillagSVG(61, -24, 10, "#ffd95c") + '</g></g>' + oduSzikra(NEV_TABLA[0] + 50, NEV_TABLA[1] - 28, 3, 1.2);
}

/* ── a névadó lap: a mostani alakja, 6 ajánlott név (lapozható), vagy a gyerek ír egyet ── */
function nevAjanlatok() {
  var most = uniNev(P(), mentes.leny), foglalt = LENY_SORREND.map(function (k) { return uniNev(mentes.profilok[k], k); }), l = [P().nevRegi || ""].concat(NEV_AJANLOTT, EP_NEVEK);
  return l.filter(function (n, i) { return n && n !== most && l.indexOf(n) === i && foglalt.indexOf(n) < 0; });
}
function nevLapNyit() {
  if (!oduAktiv()) return;
  ufHivoZar();
  var p = P(), k = mentes.leny, van = !!nevSzep(p.becenev), nevek = nevAjanlatok(), tol = 0;
  $("odu-lap-cim").textContent = "🏷️ Mi legyen a neve?";
  var host = $("odu-lap-tartalom"); host.innerHTML = "";
  var kep = el("div", "uf-nev-kep");   /* látja, kinek ad nevet */
  kep.innerHTML = '<svg viewBox="-100 -142 200 160" xmlns="http://www.w3.org/2000/svg">' + unikornisSVG("nev-uni", LENYEK[k], 1, p.oltozet, p.kinezet || null) + "</svg>";
  host.appendChild(kep);
  var cim = el("div", "uf-tukor-cim"); cim.textContent = (van ? "Most így hívják: " + uniNev(p, k) + ". " : "") + "Válassz, vagy írj egyet!";
  host.appendChild(cim);
  var racs = el("div", "uf-nev-racs"), mezo = document.createElement("input"), sor = el("div", "nev-sor");
  var mas = el("button", "nagy-gomb", "Más neveket kérek"), kesz = el("button", "nagy-gomb kiemelt", "✓ Ez lesz a neve");
  function frissit() {
    var m = mezo.value.trim();
    kesz.disabled = epNevTisztit(m).length < 2;
    Array.prototype.forEach.call(racs.children, function (b) { var v = b.textContent === m; b.classList.toggle("valasztott", v); b.setAttribute("aria-pressed", v); });
  }
  function lapoz() {
    racs.innerHTML = "";
    nevek.slice(tol, tol + NEV_LAPON).forEach(function (n) {
      var b = el("button", "uf-nev-gomb"); b.textContent = n;
      b.onclick = function () { hangGomb(); mezo.value = n; frissit(); mondd(n); };
      racs.appendChild(b);
    });
    frissit();
  }
  mezo.type = "text"; mezo.maxLength = 14; mezo.className = "uf-nev-mezo"; mezo.placeholder = "Vagy írd ide…"; mezo.autocomplete = "off";
  mezo.setAttribute("aria-label", "Az unikornis neve");
  mezo.oninput = frissit;
  mezo.onkeydown = function (e) { e.stopPropagation(); if (e.key === "Enter" && !kesz.disabled) kesz.onclick(); };
  mas.onclick = function () { hangGomb(); tol = tol + NEV_LAPON < nevek.length ? tol + NEV_LAPON : 0; lapoz(); };
  kesz.onclick = function () {
    var n = mezo.value.trim() === p.nevRegi ? p.nevRegi : epNevTisztit(mezo.value);   /* a régi neve betűre ugyanúgy jár vissza */
    if (n.length < 2 || P() !== p) return;
    hangGomb(); mezo.blur();
    nevAd(n);
  };
  lapoz();
  host.appendChild(racs); host.appendChild(mezo);
  sor.appendChild(mas); sor.appendChild(kesz); host.appendChild(sor);
  $("odu-lap").hidden = false; host.scrollTop = 0;
}
function nevAd(n) {
  var p = P(), k = mentes.leny, regi = nevSzep(p.becenev);
  if (regi && regi !== n) p.nevRegi = regi;
  p.becenev = n; ment();
  csodaKozol();   /* a közös téren és a kőtáblán is az új név álljon */
  $("odu-lap").hidden = true;
  var t = document.getElementById("odu-t-nev"), leng;
  if (t) { t.innerHTML = nevTablaSVG(); leng = t.querySelector(".nevtabla-leng"); if (!nyugiMod()) leng.classList.add("most"); }
  var latjak = csodaNev(p, k), mondat = uniNev(p, k) + ". Szép név!";
  if (ppNyitva() && latjak !== uniNev(p, k)) mondat += " A közös téren " + latjak + " néven látják.";   /* a saját nevét adta neki: a többiek a fajtáját látják */
  ufHivo("🏷️ " + mondat, mondat.length > 40 ? 8000 : 4000);
  mondd(mondat);
  oduUniHaza();
}
/* az első átváltozás után: aki még nem kapott nevet, most kap; a többinek marad a neve */
function nevAtvaltozasUtan() { if (!nevSzep(P().becenev)) nevLapNyit(); else if (oduAktiv()) ufHivo("✨ " + uniNev(P(), mentes.leny), 4000); }
/* az odúba lépéskor (oduNyit): ha a közös téri névcímke küldte haza, odasétál a táblához, és kinyílik a lap */
function nevOduNyit() {
  var kerte = NEV_HOVA, leny = mentes.leny; NEV_HOVA = false;
  if (!kerte) return;
  setTimeout(function () {
    var f = document.getElementById("leny-fedo");
    if (oduAktiv() && mentes.leny === leny && $("odu-lap").hidden && !(f && !f.hidden)) oduTargyKoppint("nev");
  }, nyugiMod() || window.__UC_GYORS ? 100 : 900);
}
