/* a celbadobo-export.py futtatja a src/celbadobo-rajz.js után: a CÉLBADOBÓ mini liget rétegei (kepek/celbadobo/). A nyitott bódé nincs benne:
   az élő rajz, a gyerek kész tárgyai szerint (CELBADOBO.bode, helyek.js jsKep). */
var KI = [], VB = [-560, -160, 2720, 1220];
function kivitel(nev, stilus, rajz) {
  var s = rajz(), d = CB.defs();
  s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + VB.join(" ") + '" width="' + VB[2] + '" height="' + VB[3] + '">\n<!-- Thinking horses · celbadobo/' + nev + ' · terv/celbadobo-export.py (2026-12-29) -->\n<defs>' + (stilus ? "<style>" + MOZGAS + "</style>" : "") + d + "</defs>\n" + s + "\n</svg>\n";
  KI.push(nev + "|" + btoa(unescape(encodeURIComponent(s))));
}
var RET = CB.ligetReteg({ ki: 1 }), all = function (s) { return s.replace(/ class="cbt?-[^"]*"/g, ""); };   /* a nagy háttér mozdulatlan, így egyszer rajzolódik ki */
kivitel("hatter.svg", false, function () { return all(RET.hatul + RET.kozep); });
kivitel("elo.svg", true, function () { return RET.elo; });
kivitel("eloter.svg", true, function () { return RET.eloter; });
