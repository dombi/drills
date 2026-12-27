/* ============ 6c) 💬 BUBORÉK + 🐾 ODAVISZ — közös modul (Kert-ajándék kódkör, 2026-12-06; terv/kert-ajandek-tervlap.html) ============
   BUBORÉK: képregény-buborék egy pont fölött, farokkal a pont felé (A1). Koppintásig marad (a felolvasás nem lépteti tovább),
   néma módban is olvasható; a mondatot hanggal ki is mondja. Egy gazdában egyszerre egy buborék.
     buborek(host, { pont: [clientX, clientY] | elem: DOM/SVG-elem (a teteje fölé),
                     szoveg, kep: SVG-belső (a tárgy rajza a buborékban), kepVb: a rajz viewBox-a, kepSrc: kép fájlból a rajz helyett,
                     indul: true (▶ jel: a koppintásra azonnal indul valami, pl. a pálya — szol.js),
                     helyek: [{ nev, src, fn }] (koppintható helyek kis képpel → fn), koppint: fn (a buborékra koppintva, utána bezár),
                     nema: true (nem mondja ki), osztaly })
     buborekZar(host) — a gazda buborékja eltűnik (pl. a színtérre koppintáskor).
   A jutalom-leltár többi helye is ezt kapja: új helyen csak egy hívás.
   ODAVISZ (szabály: „Koppintásra odavisz”): ha a játék egy helyet vagy pályát mutat, koppintásra oda is visz —
     odavisz(helyId, honnan) a térkép-központon át: kinyílik a világkép, az unikornis odasétál, és belép (hely.js vilagKoppint).
     odaviszPalyaHely(palyaId) — melyik világkép-helyen van egy pálya. A kert-tábla és a kissárkány-küldetés ezt hívja. */

function bubVed(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function bubPont(o) {
  if (o.pont) return o.pont;
  var r = o.elem && o.elem.getBoundingClientRect ? o.elem.getBoundingClientRect() : null;
  return r ? [r.left + r.width / 2, r.top] : null;
}
function buborekZar(host) {
  var b = host && host.querySelector(":scope > .kbub");
  if (!b) return;
  b.classList.remove("lat");
  b.classList.add("megy");
  setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 220);
}
function buborek(host, o) {
  if (!host) return null;
  var p = bubPont(o); if (!p) return null;
  var regi = host.querySelector(":scope > .kbub"); if (regi) regi.parentNode.removeChild(regi);
  if (getComputedStyle(host).position === "static") host.style.position = "relative";
  var b = document.createElement("div");
  b.className = "kbub" + (o.osztaly ? " " + o.osztaly : "");
  b.setAttribute("role", "status");
  var s = '<div class="kbub-belso">';
  if (o.kepSrc) s += '<img class="kbub-kep" src="' + bubVed(o.kepSrc) + '" alt="">';
  else if (o.kep) s += '<svg class="kbub-kep" viewBox="' + (o.kepVb || "-20 -26 40 32") + '" aria-hidden="true">' + o.kep + '</svg>';
  s += '<span class="kbub-szoveg">' + bubVed(o.szoveg) + '</span>' +
    (o.indul ? '<svg class="kbub-indul" viewBox="-20 -20 40 40" role="img" aria-label="Indulás"><circle r="19" fill="#7a5cc9"/><path d="M-6 -9L10 0L-6 9Z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>' : '') + '</div>';
  if (o.helyek && o.helyek.length) {
    s += '<div class="kbub-helyek">';
    o.helyek.forEach(function (h, i) { s += '<button type="button" class="kbub-hely" data-i="' + i + '">' + (h.src ? '<img src="' + bubVed(h.src) + '" alt="">' : '') + '<span>' + bubVed(h.nev) + '</span></button>'; });
    s += '</div>';
  }
  b.innerHTML = s;
  var img = o.kepSrc && b.querySelector("img.kbub-kep"); if (img) img.addEventListener("error", function () { img.remove(); });   /* nincs net és nincs a gépen: marad a mondat */
  host.appendChild(b);
  /* hely: a pont fölé; ha fent nincs elég hely, alá (a farok felfelé mutat) */
  var hr = host.getBoundingClientRect(), W = host.clientWidth, bw = b.offsetWidth, bh = b.offsetHeight;
  var px = p[0] - hr.left, py = p[1] - hr.top, lent = py - bh - 16 < 4;
  var l = Math.max(bw / 2 + 6, Math.min(W - bw / 2 - 6, px));
  b.style.left = l + "px";
  b.style.top = (lent ? py + 14 : py - 12) + "px";
  b.style.setProperty("--nyil", Math.max(20, Math.min(bw - 20, px - l + bw / 2)) + "px");
  if (lent) b.classList.add("lent");
  void b.offsetWidth; b.classList.add("lat");
  b.addEventListener("click", function (e) {
    e.stopPropagation();
    var hb = e.target.closest && e.target.closest(".kbub-hely");
    buborekZar(host);
    if (hb) { hangGomb(); var h = o.helyek[+hb.getAttribute("data-i")]; if (h && h.fn) h.fn(); return; }
    if (o.koppint) o.koppint();
  });
  if (!o.nema) { try { if (mentes.hang) mondd(String(o.szoveg).replace(/[\u{1F300}-\u{1FAFF}☀-➿]/gu, "")); } catch (e) { elnyelt("hang:mondat", e); } }
  return b;
}

/* ── ODAVISZ ── */
var ODAVISZ_CEL = null;   /* a világkép következő rajzolásakor ide sétál az unikornis (renderVilag → odaviszFolytat) */
function odavisz(helyId, honnan) {
  if (!helyId || !helyKeres(HELYEK.vilag, helyId)) return false;
  try { speechSynthesis.cancel(); } catch (e) { /* csendes: nincs mit elhallgattatni */ }
  ODAVISZ_CEL = helyId;
  TERKEP_HOL = null;   /* a világkép nyíljon (ne egy közelkép), az unikornis onnan indul, ahonnan jött */
  terkepNyit(honnan || null);
  return true;
}
/* a renderVilag hívja a kép elkészülte után: igaz, ha elindult a séta (ilyenkor a bemutatások várnak) */
function odaviszFolytat(M) {
  var id = ODAVISZ_CEL; ODAVISZ_CEL = null;
  if (!id) return false;
  setTimeout(function () { if (VILAG_M === M && M.svg.isConnected) vilagKoppint(id); }, nyugiMod() || window.__UC_GYORS ? 150 : 700);
  return true;
}
/* a pálya háza a világképen: a hely, amelyiknek a pálya-listájában (közelkép, tárgy-nézet) benne van, különben a ligete */
function odaviszPalyaHely(paId) {
  var pa = palyaKeres(paId); if (!pa) return null;
  var H = HELYEK.vilag, ki = null;
  H.helyek.forEach(function (h) {
    if (ki) return;
    var l = (h.cel && h.cel.palyak) || h.palyak;
    if (l && l.indexOf(paId) >= 0) ki = h.id;
  });
  return ki || helyRegiobol(palyaLiget(pa)) || null;
}
/* a hely kis képe (a buborék hely-gombjaihoz): a kész ház rajza */
function odaviszHelyKep(h) { return h && h.kep && HELYEK.vilag.kep.mappa ? helyFajl(HELYEK.vilag, h.kep + "-kesz") : ""; }
