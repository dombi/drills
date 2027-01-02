# Drills — közös műhely (Gergő + Gabi)

Kis böngészős matekjátékok gyerekeknek. Részletek: `README.md`.
Mindketten Claude Code-dal dolgozunk (Gergő: Mac, Gabi: Windows).

## Modellválasztás: tervezés vs. implementálás

- **Tervezés** (rendszerterv, spec, rajzterv, kódolás-prompt, döntések):
  az adott előfizetésen **elérhető legjobb modellel**. Tervezésnél a
  gondolkodás minősége számít, nem a tokenár.
- **Implementálás** (kódolás a kész terv alapján, bugfix, apró módosítás):
  a **legtokenhatékonyabb erős modellel** (Gergőnél: **Opus 4.6 vagy 4.8** — `/model claude-opus-4-6`; Opus 5-öt NEM; nem a legdrágább
  csúcsmodell). Itt a terv már megvan, a végrehajtás legyen olcsó és gyors.
- **Designer-munka ugyanígy:** a *rajzterv* (mi legyen a képen, stílus, színek,
  koncepciórajzok elbírálása) tervezés → csúcsmodell. A jóváhagyott rajzterv
  *kirajzolása* SVG-be/CSS-be már implementálás → tokenhatékony modell.
- **KÖTELEZŐ MEGÁLLÓ a terv jóváhagyása után:** ha a jóváhagyás egy tervező
  (csúcs-) modellen érkezik, Claude NEM kezd kódolni. Megáll, és MINDIG kifejezetten
  kéri a modellváltást: „Terv jóváhagyva. Kódolás előtt válts: `/model claude-opus-4-6` (vagy 4.8)
  (vagy a nálad elérhető tokenhatékony erős modell), aztán írd: mehet.” Csak
  ezután implementál. Ha a producer a váltás nélkül újra azt mondja, hogy mehet,
  az az ő döntése — akkor kódolhat, de ezt egy mondatban rögzítse.
- Fordítva is: ha Claude tervezési feladatot kap egy „implementáló” modellen,
  egy mondatban jelezze, és javasolja a csúcsmodellre váltást, aztán csinálja
  tovább, amit kértek.

## Munkamenet

- A kánon a `dombi/drills` repo, `main` ág. Kód előtt `git fetch`, utána
  commit + push.
- Tervek a játék mappájában, `<jatek>/terv/` alatt (pl. `unikornis-centum/terv/`).
- Unikornis Centum: minden új pálya, tervlap, rajzterv és kódkör előtt olvasd el az általános
  szabályokat: `unikornis-centum/terv/SZABALYOK-mini-vilag.md`.
- A stúdió-skill (`.claude/skills/studio/`) írja le a producer-módú
  játékfejlesztés menetét.

## Vezérelvek

Szempontok, nem kötelező lépések; a többi utasítást nem írják felül. Józan ítélettel, ott, ahol számítanak; kis, ártalmatlan változtatást ne lassítsanak.

1. **Egy adat, egy hivatalos hely.** A többi csak másolat, és abból frissül.
2. **Ami ugyanaz, egy helyről jöjjön.** Új építése előtt nézd meg, van-e már hasonló.
3. **A gyerek gépe nem megbízható és nem tartós.** Megszakadhat a net, betelhet a tárhely, a böngészőben bárki átírhat bármit.
4. **Ami kétszer megtörténhet, meg is fog.** Dupla beküldés, két lap, két gép: ettől se romoljon el semmi.
5. **Minél több részt érint egy változtatás, annál kockázatosabb.** Inkább kisebb lépések, és több ellenőrzés.
6. **A „kész” mellé bizonyíték kell,** lehetőleg lefuttatott teszt. Ami nincs ellenőrizve, arról mondd meg.
7. **Hibát ne nyelj el szó nélkül.** Aminek a sikertelensége számít, az látszódjon.
8. **A régi mentések és változatok sokáig élnek.** Az új kód is boldoguljon velük; a döntéseket írd le, az okukkal együtt.
9. **Visszafordíthatatlan lépés előtt állj meg és kérdezz** (törlés, nullázás, nyilvánossá tétel). Név, belépőkód, jelszó ne kerüljön nyilvános helyre.
10. **Ami ideiglenes, annak legyen lejárata:** dátum vagy feltétel, amikor kikerül.

Ha egy elv az adott munkánál fontossá válik, egy mondatban mondd meg, melyik és mire figyeltél. Ha nem számít, ne említsd.
