#!/usr/bin/env python3
"""build.py — src/ modulok összefűzése IIFE-be → game.js.

Használat: python build.py
A game.js a build után is egyetlen fájl marad (a böngésző azt tölti).
A forráskód a src/ alatt él.

A SORREND KÖTÖTT: az eredeti game.js szekció-sorrendjét tükrözi.
A var-inicializálások és a load-time kód (pl. SZOTAR IIFE, speechSynthesis
onvoiceschanged, 11. szekció betolt()) egymásra épülnek — ne rendezd át!
"""
import os, sys

SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), "src")
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "game.js")

MODULES = [
    "hibajelzo.js",       # 0) 🐞 hibajelző: az elnyelt és el nem kapott hibák a pultra (elnyelt, elnyeltFelho) — elsőként, hogy a betöltés hibáit is lássa

    # ── Adatok ──
    "constants.js",       # 1) PALYAK, LENYEK, paletta, ikon SVG-k
    "receptek.js",
    "helyek.js", 
    "dolgozatok.js",      # 1d) 📝 Dolgozat-gyakorló receptjei: DOLGOZAT() → RECEPT, a Számzár-bódé a Posta-kertben (Postafa közelkép) (a kép: szamzar.js)
            # 1c) 🐴 hely-táblák: a világkép (Thinking horses) 13 helye + a közelképek (csak adat; hely.js olvassa)        # 1b) 🧱 pálya-receptek: RECEPT() → a PALYAK-ba (az új pályák egy rövid adatsorból; első: 🏡 Számcsalád)

    # ── Segédek ──
    "helpers.js",         # 2) $, el, veletlen, szo(), szamokKinyer()

    # ── Motor (1/2) ──
    "engine-gen.js",      # 3) feladatgenerátor
    "teny.js",            # 3b) 🌸 tény-motor: tény-kulcsok, rejtett óra, doboz-szabály, választó, kert-összegzés
    "bujocska.js",        # 3d) 🌿 Mi bújt el?: a bújócska-pályák generátora (GEN.hianyzo) — a feladat-alak a feladatHianyzo (engine-gen.js)
    "bolt.js",            # 3h) 🏪 Tüske néni boltja: tallér-modell, ① Fizesd ki ② Visszajáró ③ 🦊 Róka blokkja — feladatgyártó + ellenőrző, kép nélkül (P().roka)
    "szamkor100.js",      # 3i) 🪜🏡⚙️ a 100-as kör új pályái: Rokon-létra, „melyik segít?”, Számcsalád (+ kakukktojás), Varázsgép — kép nélkül
    "villam.js",          # 3e) ⚡ Villámkör: halmazok + kinyílás, a kör sorrendje (első 3 villám), rekord + árnyék, P().villam, villamAllapot
    "szerszam.js",        # 3f) 🧰 szerszám-létrák közös alapja: 🛗 lift, 🧰 láda (5-ből 4), napló, pult-beállítás (P().szerszam)
    "mester-valtozat.js", # 3f2) 🏅 Mesterpróba-változatok közös szabálya: eredeti / számváltozat, visszatérés-számláló, melyik jön vissza (P().mv)
    "tegla.js",           # 3b9) 🧱 tégla: egy végigvitt pálya = egy tégla a Paripantiszhoz, napi határ (P().teglaOssz, P().paripantisz) — közös a pulttal
    "csoda.js",           # 3b10) 🏛️ a csapat közös téglái: groups/{gid}/epitok figyelése, a saját szám közzététele, ki épít (Paripantisz közös tere)
    "gondozas.js",        # 3c) 🌱 gondozás: gyakorlós nap, igény, napi meglepetés, érés — a visszatérés közös alapja
    "tudas.js",           # 3c2) 📒 tudás-napló: pályánként a tiszta napok, „megy-e már” (láthatatlan; P().tud)
    "visszater.js",       # 3c3) 🔁 visszatérés: friss / ingadozik / stabil lépcsőnként, a játék terve (láthatatlan; P().visszater)
    "nyitas.js",          # 3c2b) 🚪 újonc-menet: mi mikor ébred (osztály, gyakorlós nap, napi 1 új dolog), „ébren vagyok?” — P().uj
    "megf-naplo.js",      # 3c4) 🔍 megfigyelő napló: napi összesítő (indít, végigvisz, kilép, idő, pálya után hová megy; P().mf) — a pult jellemzéséhez
    "megfigyeles.js",     # 3c5) 🔍 megfigyelés: a gyerek-jellemzés mondatai (🧭 😊 🌳🌿🌱) a napi naplóból + tudás-naplóból + tény-motorból — közös a pulttal (tiszta függvények)
    "kuldetes.js",        # 3c3) 🐉 sárkány-küldetés motor: összeállítás (10 hely), pályavég, felrakás, kérés (P().kuld)

    # ── Perzisztencia ──
    "mentes.js",          # 4) localStorage mentés/betöltés, jutalom-motor

    # ── Hang ──
    "audio.js",           # 5a) AudioContext, beep, TTS (mondd), kert-hangok
    "hangkeszlet.js",     # 5a1b) 🎵 közös hangmotor (HANGKESZLET.uj): hangszerek, mesterhang, zene-ütemező; egy világ csak a dallamát és a hangjait adja
    "dobo-hang.js",       # 5a2) 🎯 a Célbadobó hangjai és halk háttérzenéje (DOBOHANG; saját némító)
    "kincstar-hang.js",   # 5a3) 💰 a Kincstár hangjai és zenéje (KINHANG; saját némító)
    "speech.js",          # 5b) SpeechRecognition, felmondás-logika
    "buborek.js",         # 5c) 💬 közös buborék (koppintásig marad, a tárgy rajzával) + 🐾 odavisz (a térképen át egy helyre) — Kert-ajándék

    # ── Grafika ──
    "renderer.js",        # 6) SVG: unikornis, jelenet, tárgyak, díszek
    "fantasy-holmik.js",  # 6+b) 🦄 a varázsalak holmijai (rajz) + varázsöltöző az utcán + kölcsönadás a tükörnél
    "becenev.js",         # 6+c) 🏷️ becenév: egy név unikornisonként (uniNev), névtábla + névadó lap az odúban, a régi két név átvezetése
    "fantasy.js",         # 6+) 🦄 varázsalak: az új unikornis-test (oldal, szemből, hátulról, pózok, járás) + a varázstükör az odúban (P().alak)
    "osveny.js",          # 6-) a pálya-kép közös váza (út, Cél-odú, pipák) + az unikornis útja rajta (séta, kerülő, odúba)
    "figurak.js",         # 6a) 🎨 az állandó szereplők rajza (FIGURA.e → SVG fej-érem), 3 arc: vidám / gondol / ujjong
    "bagoly.js",          # 6a2) 🦉 a négy bagoly (kabala, könyvtáros, bankár, boltos) egy közös rajzolóval
    "lakok.js",           # 6a3) 🦔🦊 lakók: Tüske néni + Róka Juli egész alakban — csontváz (kéz-célpont + könyök), pózok átmenettel, élet a házban
    "szarv-varazs.js",    # 6a4) ✨ szarvvarázs: a tárgy ívben lebeg a szarvtól (szikra-nyom) + a gyerek unikornisa a pult mögött (uniPult, pózok)
    "meres.js",           # 6b) mérés-ligetek: mértékegység-motor, generátorok, műhely-jelenet, liget-hátterek
    "meres-mozgo.js",     # 6c) mérés-mozgóképek: bájital / szabó / pékség / lépcső + csoportos (rossz válasz után)
    "konyvtar.js",        # 6d) 📚 Bagolykönyvtár: Zrínyi építőkocka-pályák (sablonok, csapdák, végigvezetés, liget, jelenet)
    "konyvtar-mester.js", # 6e) 🏅 Mesterpróba-kapu + 🏰 Kockavár (a Fejtörő-motorral), stabil-küszöb
    "konyvtar-mozgo.js",  # 6f) 📚 a 2 polc bemutató-mozgóképe (🔎 nagyító · ✋ lépcső): ≤ 15 mp, zárókép = névtábla + célmondat
    "olvasopult.js",      # 6n) 📖 olvasópult: a hosszú szöveg nyitott könyve (bal: szöveg + kérdés, jobb: rajz), lapozás, 3 betűméret, kiemelő felolvasás
    "olvaso-ellenor.js",  # 6n2) 🔎/✋ olvasó-ellenőr: „Mire felelsz?” kérdés-keret + „Ez már a válasz?” köztes-szám tábla, konkrét tippek (közös modul)
    "nyomozotabla.js",    # 6o0) 📋 Nyomozótábla: pipás ✓/✗ tábla (közös modul; a ✓ a gazda állásából jön, a ✗ a tábláé, 🦉 kihúzás, R3)
    "dobogo.js",          # 6o) 🏆 dobogó: koppintós sorba rakás (verseny / sor / polc / ház / táblázat, kétsoros is)
    "rakodas.js",         # 6o2) 🐪 rakodás: a dobogó testvére — csomagok a tevék hátára, a szabály dönt (egyforma teher), kosár-tipp után látszik a súly
    "szerszam-kotott.js", # 3g) 📌 KOTOTT tartalom: 4 mese-keret, szereplő-rajzok, sablon-generátor egyértelműség-próbával, 4 Mesterpróba + testvérek
    "szerszam-palya.js",  # 6p) 🧰 szerszám-pálya: GEN.szerszam, jó/rossz, 🛗 lift, végigvezetés, pálya vége (mester-szalag, láda)
    "polc-mesek.js",      # 6r) 📚 olvasó-polc mesék: 🔎 hat keret (gyűjtés, udvar, hét, bolt, házsor, csere) + ✋ hat keret (kosár, szalag, életkor, vásár, padló, kannák)
    "olvaso-polc.js",     # 6s) 📚 olvasó-polc motor: 20 pötty sorrendje, formák, 🛗 lift, végigvezetés, 🏅 Mesterpróba beírással, folytatás
    "kosar.js",           # 6s2) 🧺 közös kosár: szereplők + kupacok + kosár a jobb lapon; ① kosárba ② egyforma kupac + cél-golyók ③ átrepül (a válaszra mozdul)
    "szerszam-egesz.js",  # 6s3) 🧺 „Előbb az egész” tartalom: 📖 🪜🪜🎯 lánc, 📜 a/b (közös persely), 🛗 kicsi lépcsőfokokkal — az olvasó-polc motorján
    "szerszam-egesz-gomb.js", # 6s5) 🧺 3. kör: 🔮 Kristálygömb — kerítés, 3 teve, 2×2 teve (néha 2 megoldás), két sor csere (generált)
    "szerszam-egesz-mester.js", # 6s4) 🧺 2. kör: 📜 (c) 🐪 rakodás + 🏅 3 Mesterpróba (kerítés, bűvös tábla, tevék) + testvérek + ábra-mozgókép
    "szerszam-polc.js",   # 6q) 🧰 szerszám-szekrény a Holdfény-szárnyban: polc + 3 tárgy + névtábla-fény + láda-pillanat
    "konyvtar-terem.js",  # 6t) 📚 a Bagolykönyvtár terme: olvasó-polc · ablak + 🏰 Kockavár + olvasópult · szekrény + láda · ✨ Csillagtorony-ajtó · 🏅 Mesterpróba-kapu
    "konyvtar-fuzet.js",  # 6g) 📓 végigvezetés-füzet: több lépéses pöttynél a lépések beíródnak (csendes írás + ceruza-sercegés)
    "vasar.js",           # 6h) 🧺 Tündérvásár: szöveges ×/÷ (sablonok, részeredmény, csapdák, végigvezetés, füzet + Tovább, sátrak)
    "vasar-mozgo.js",     # 6i) 🧺 a 3 vásár-mozgókép (🏷️ árcédula · 🔀 több vagy -szor · 📦 az utolsó doboz)
    "bolt-kep.js",        # 6h2) 🏪 Tüske néni boltja: a bolt képe és játékmenete (① Fizesd ki ② Visszajáró ③ 🦊 Róka blokkja), GEN.bolt, tallér-rajz
    "felvesz.js",         # 6h3b) 🪨 felvesz – letesz: a közös számolás (fvPont, fvLegkozelebbi) — a jelenet-motor és a 📸 album is ezt használja
    "jelenet.js",         # 6h4) 🎬 jelenet-motor: a kép-panel közös váza (tábla + beírás, billentyűzet, 🪨 felvesz–letesz, unikornis, jó/rossz) — JELENETEK
    "tetoablak.js",       # 6h2b) 🪟 tetőablakos házak közös része (Sokablakos ház + Égig érő létra): a jel, a végigjátszás-számláló, koppintás a tetőablakra (12-12)
    "csalad.js",          # 6h5) 🏡 Számcsalád: a ház képe és menete (4 ablak, kavicsok, kakukktojás, két kosár, beírás), GEN.csalad
    "babhaz.js",          # 6h5b) 🏠 Lámpásház: babház-műhely, ráközelítés a matekra, 8 babház-rész × 5 darab (12-12)
    "letra.js",           # 6h3) 🪜 Rokon-létra: a létra képe és játékmenete (egy fok = egy tízes; alap · távoli rokon · magától · hiányzók · felmászik), GEN.letra
    "gyokerszoba.js",     # 6h3b) 🌳 Égig érő létra: gyökérszoba, ráközelítés az odúra, 8 ág-emelet × 5 darab (12-13; a váz a babhaz.js-é)
    "masodik8.js",        # 6h5c) 🚂 kisvasút (Csillagpadlás) + 🎈 felhő-léghajó (Felhőpadlás): a két ház második 8 része (12-13)
    "zsib.js",            # 6h6) 🦊 Zsivány zsibvására: a nehezebb bolt (szekér-stand, ≈ becslés a könyv szabálya szerint, maszatos ár, elég lesz?, ravasz blokk), GEN.zsib
    "fizess.js",          # 6h7) 💰 Fizess pontosan: üres a kassza — korlátos erszényből pontosan, vagy bizonyítsd, hogy nem lehet (Zsivány standján, 2. kártya), GEN.fizess
    "fizess-mozgo.js",    # 6h8) 💰 a ④ „Biztos, lehet, lehetetlen” mozgóképe: bemutató (egyszer) + rossz tál után a feladat számaival
    "leny.js",            # 6k) 🐣 a kis lény: varázstojás → fióka (rajzoló, odú-fészek, kikelés, névadás) — visszahívás 3. kör
    "leny-kiser.js",      # 6k2) 🐉 kölyök az ösvényen: a megtalált kölyök kíséri az unikornist (osveny.js hívja) + pult-kapcsoló
    "belso.js",           # 6k2b) 🍄 a ház belseje: a pálya képe a ház szobájában (16a; a pályán belso: "…")
    "cica-holmi.js",      # 6k2c) 🐈‍⬛ Bogyó rétje: 8 cica-holmi + virágoskert a darabos motorban (12-11)
    "zug.js",             # 6k2d0) 🏡 közös zug-motor (Kanyargó utca szabadtéri zugjai, a Bokros kertből kiemelve, 12-11)
    "bokros-kert.js",     # 6k2d) 🌿 Bokros kert: Cincin bújik, varázsbokor, 8 kert-holmi, holdkapu → Holdkert (12-11)
    "fenykeve.js",        # 6k2e) 🪵 Fénykéve-tisztás (Favágó-udvar, tizesek): 5 fénykéve, kissárkány gyújt, 8 holmi, Csillagtisztás (12-11)
    "kortefa.js",         # 6k2f) 🍐 Körtefa korona (aprok): lámpás-körték, Pirka a mókus, 8 holmi, Holdkorona (12-12)
    "kodto.js",           # 6k2g) 🌈 Ködtó (lepegeto): szivárvány-ív épül, a varázsalak átsétál rajta, 8 holmi, Csillagtó (12-12)
    "tunderlegelo.js",    # 6k2h) 🌸 Tündérlegelő (atlepo): kosár telik → polcra, a virágkapu kivirágzik, a varázsalak belép rajta, 8 holmi, Holdlegelő (12-12)
    "lepespince.js",      # 6k2i) 🍯 Lépes-pince (erdo-melye, kulcs: pince): a lép soronként megtelik, a varázsalak megérinti, 8 holmi, Csillagméz-terem (12-12; a belso.js UTÁN töltődik, felülírja a régi pincét)
    "sarkany-holmi.js",   # 6k3) 🐉 sárkány-holmi: 12 holmi × 10 részlet, kívánság-tábla, odú-réteg (ágy, kupac, felrakás), kérés
    "sarkany-varazs.js",  # 6k3b) 🐉✨ a kissárkány varázsalakja: választható külső a varázstükörnél (rajz + átváltozás + színválasztás; P().leny2.forma, .vszin)
    "sarkany-varazs-ruha.js",  # 6k3b2) 🐉👕 a varázsalak ruhái: a 8 megszerezhető ruha + a 6 saját tárgy rajza minden pózban (SA_HOLMI; P().kuld.rajtaV)
    "kolyok-mozdul.js",   # 6k4) 🐉 kölyök-mozdulatok: a kölyök egész alakban (KolyokFig — pózok, bolti mancs, séta, pislogás); először a boltban
    "terkep.js",          # 6j) 🗺️ közös térkép-modul (helyek, utak, útkereső, séta) + a festett ligettérkép + az unikornis a liget-belsőben
    "piac.js",            # 6j2) 🏪 Piactér: a hely a nagy térképen + a kis falutérkép (bolt-ház állapotai, épülő utca, Dallam-tér helye)
    "hely.js",            # 6j0) 🐴 hely-keret: teljes képernyős táj, „cover” + zóna, ráközelítés, szabad séta, sarok-gombok (renderVilag)
    "barlang.js",         # 6j0b) 🔮 Visszhang-barlang: mikor nyílik (HELY_KAPU, ?barlangproba) + a lemenetel (HELY_ATMENET.lemenet)
    "hely-tolas.js",      # 6j0b2) 📱 oldalra nézés álló telefonon: nyilak + húzás, a kép az unikornissal megy (minden táj és közelkép)
    "volgy.js",           # 6j0c) 🏔️ Fejtörő-völgy: a hasadék-átmenet (HELY_ATMENET.hasadek) + a kastély zárása (probara, ?kastelyproba)
    "palyahely.js",       # 6j3) 🛖 pálya-hely: palyaJelek (a pálya jelei EGY helyen) + a hely-készlet (cégér, bódé…) — a liget csak megnevezi (LIGET_HELY)
    "szol.js",            # 6j3b) 🦄 az unikornis szól: újdonság + ajánlás a térképen, buborékban (mondatok, osztály-tábla, választás; P().szol)
    "irasbeli-gen.js",    # 6j4b) ✍️ írásbeli műveletek: a mondóka-gyártó (irGyart → a füzetlap: kiosztás, célok, tankönyvi lépések + tálca-mozdulatok)
    "fuzet.js",           # 6j4c) 📓 a közös füzet-modul: kockás lap, ceruza (jegy · pont · vessző · vonal), radír, ellenőrzés, gép ír, ?fuzetproba
    "sajat-fuzet.js",     # 6j4c2) 📓 a saját füzet: mindenhol elővehető szabad firkalap (fzLap o.szabad), BILL_GAZDA, mérés-jel — sosem válaszhely
    "garas.js",           # 6j4d) 🐾 Garas, a nyest (képregényes, 7 póz) + a torony kívülről — rajzterv: terv/irasbeli-haz-rajzterv.html
    "keret.js",           # 6j4) 🪧 tárgy-keret: a feladat egy tárgyon a képben (🪜 fok, 🖍️ tábla, ↷ ugrás) — közös készlet, a pálya csak megnevezi
    "irasbeli.js",        # 6j4e) ✍️ Garas tornya: ✖️ írásbeli szorzás (GEN.irszor, JELENETEK.irszor, csigalépcső-kép, a torony a Piactéren)
    "szalag.js",          # 6j4h) 🎀 Szalagműhely: az egyenlet előszobája (szlFeladat, a hód mester, a ház, a mérőléc), GEN.szalag, JELENETEK.szalag
    "racs.js",            # 6j4i) 🔔 rács-modul: a Dallam-tér megértető pályáinak közös rácsa (racsPalya → GEN + JELENETEK racs-<bőr>); 1. bőr: Csengős lugas
    "csengokert.js",      # 6j4i2) 🔔 Csengőkert: a Csengős lugas mini világa (8 kert-rész × 5 darab, ráközelítés a nagy lugasra; a váz a babhaz.js-é, 12-13)
    "szavak-ketarcu.js",  # 6j4j) 💎 Kétarcú kristály szókészlete (csak adat; ellenőrzés: terv/ketarcu-szokeszlet-build.py)
    "ketarcu-terem.js",   # 6j4k) 💎 Kétarcú terem: a Kétarcú kristály mini világa a Visszhang-barlangban (8 tárgy × 5 darab, kz-rajzkészlet; a váz a babhaz.js-é)
    "magyar-ketarcu.js",  # 6j4l) 💎 Kétarcú kristály: az első magyar pálya (F1 arc, F2 szó, F3 hiány; 1–2. fok), GEN.ketarcu, JELENETEK.ketarcu
    "kastely-rajz.js",    # 6j5a) 🏰 a Matekász-kastély rajzkészlete (ZT_RAJZ: terem, címerpajzs, zászlófal, hasadék-kockák)
    "kastely-targyak.js", # 6j5a2) 🏰 a Zászlóterem 2–8. tárgya (ZT_TARGYAK: üvegablak, kandalló, páncél, trónszék, asztal, falikárpit, toronyajtó)
    "mindet.js",          # 6j5b) 🚩 „mindet kirakom” motor: megoldások, csoportok, lyuk, lépcső-adatok (csak számol)
    "kastely-terem.js",   # 6j5a3) 🏰 a kastély termeinek közös váza: kastelyTerem(C) → BH_HAZ-leíró (mozgó kép, körülnézés, egész terem)
    "zaszloterem.js",     # 6j5c) 🏰 Zászlóterem: a mini világ (BH_HAZ.zaszloterem, mozgó kép, 1. tárgy: címerpajzs)
    "balterem-rajz.js",   # 6j5a4) 💃 Bálterem-rajzkészlet (BT_RAJZ): terem, csillár, kottaállvány, a feladatok tárgyai
    "balterem-targyak.js", # 6j5a5) 💃 a Bálterem 2–7. tárgya (BT_TARGYAK: tükörfal, hárfa, rózsalugas, maszkos állvány, szökőkút, bársonyfüggöny)
    "balterem-kert.js",   # 6j5a6) 💃 a Bálterem 8. tárgya (kertajtó) és a 2. rész: kerti bál este (BT_KERT)
    "balterem.js",        # 6j5c2) 💃 Bálterem: a mini világ (BH_HAZ.balterem, két rész × 8 tárgy)
    "kastely-diszek.js",  # 6j5a7) 🏵️ a kastély termeinek közös díszei (KASTELY_DISZ) és képernyő-apróságai (KASTELY_KOZOS)
    "kepcsarnok-rajz.js", # 6j5a8) 🖼️ Képcsarnok-rajzkészlet (KPC_RAJZ): a királyi család, torták, gyertyák, szalag, selyemfal
    "kepcsarnok-nagy.js", # 6j5a8b) 🖼️ Képcsarnok ⑥ és ⑧ rajzai: „együtt” szalag, számgyertya, a mesék tárgyai, a táblázat fölötti szalagok (KPC_NAGY)
    "kepcsarnok-targyak.js", # 6j5a9) 🖼️ a Képcsarnok tárgyai és fala (KPC_TARGYAK; a fal egyszer rajzolódik, utána kép)
    "kepcsarnok-este.js", # 6j5a10) 🌙 a Képcsarnok 2. része: az esti születésnapi díszterem tárgyai és fala (KPC_ESTE)
    "kincstar-rajz.js",   # 6j5a11) 💰 Kincstár-rajzkészlet (KIN_RAJZ): kőfal, ablak, oszlop, padló, érme, ékkő, számolóasztal, számkártyák
    "kincstar-targyak.js", # 6j5a12) 💰 a Kincstár tárgyai és fala (KIN_TARGYAK; a fal egyszer rajzolódik, utána kép)
    "kepcsarnok.js",      # 6j5c3) 🖼️ Képcsarnok: a mini világ (BH_HAZ.kepcsarnok)
    "kincstar.js",        # 6j5c5) 💰 Kincstár: a mini világ (BH_HAZ.kincstar)
    "szamjegy.js",        # 3i8) 💰 számjegyes feladatok: minták, hibák oka, végigvezetés (SZAMJEGY; csak számol)
    "eletkor-nagy.js",    # 3i7) 🎂 életkor ⑥ és ⑧: nagy számok (a többlet levétele), más mesével is; hány év múlva (ELETKOR_NAGY; csak számol)
    "eletkor-egyutt.js",  # 3i6) 🎂 életkor ③–⑤: együtt, a különbség levétele, kétszer annyi (ELETKOR_EGYUTT; csak számol)
    "eletkor.js",         # 3i5) 🎂 életkoros feladatok: minták, hibák oka, végigvezetés lépései (ELETKOR; csak számol)
    "muvelet.js",         # 3i3) ✍️ számolós feladatok: tényezők, elbírálás, testvérfeladat (csak számol)
    "muvelet-eset.js",    # 3i4) ✍️ a ⑥–⑦ lépcső feladatai: nem egyforma ágak, kivonás, csoportok, hármas csapat (csak számol)
    "zaszlofal.js",       # 6j5d) 🚩 a zászlófal képe és menete (GEN.zaszlofal, JELENETEK.zaszlofal)
    "vegigvezetes-szov.js", # 6j5d1) 🪜 végigvezetés: a ③–⑤ lépcső mondatai (számkártyák, párok, csíkok)
    "vegigvezetes.js",    # 6j5d2) 🪜 végigvezetés: a „hányféle?” feladatok lépésről lépésre, oszlopos táblával (mondatok, menet, kép)
    "vegigvezetes-eset.js", # 6j5d3) 🪜 végigvezetés: a ⑥–⑦ lépcső esetei (lépésenkénti kérdések és képek)
    "kottaallvany.js",    # 6j5e) 🎼 Bálterem: a számolós képernyő és menete (GEN.balterem, JELENETEK.balterem)
    "celbadobo-rajz.js",  # 6j5g1) 🎯 Célbadobó-rajzkészlet (CB): dartstábla, nyilak, bódé, a mini liget és a dobás képe (a tervlapok is ebből épülnek)
    "celbadobo-targyak.js", # 6j5g2) 🎯 a Célbadobó 1–8. tárgya és udvara (CBT)
    "celbadobo-este.js",  # 6j5g2b) 🌙 a Célbadobó 9–16. tárgya és tere: az esti búcsú (CBE)
    "celbadobo-kint.js",  # 6j5g3) 🎯 a Célbadobó kívülről: a bódé a kész tárgyak szerint, a kapu a Nagyfa téren (CBK)
    "celbadobo.js",       # 6j5c4) 🎯 Célbadobó: a mini világ (BH_HAZ.celbadobo, CELBADOBO)
    "kiszallo.js",        # 6j5d1) 🎯 Dupla kiszálló: lépcsők, minták, elbírálás, segítség, bemutató (KISZALLO; csak számol és mond)
    "dobas.js",           # 6j5d4) 🎯 Dupla kiszálló: a dobás képe és menete (GEN.kiszallo, JELENETEK.kiszallo)
    "tortaasztal.js",     # 6j5f) 🎂 Képcsarnok: a tortás képernyő és menete (GEN.kepcsarnok, JELENETEK.kepcsarnok)
    "szamasztal.js",      # 6j5h) 💰 Kincstár: a számkártyás képernyő és menete (GEN.kincstar, JELENETEK.kincstar)
    "josda.js",          # 6j4g) 🔭 Jósda: kerekítés + becslés (kerekit, kerekEll, Tiki a teknős, a ház, a Lámpás-ösvény), GEN.josda, JELENETEK.josda
    "josda-emelet.js", 
    "szamzar.js",         # 6m) 🔐 Számzár: a Dolgozat-gyakorló képe + feladatai (tárcsák, kar, lakatok; formák: alak talany sorba valogat szomszed kerekit muvelet)
    "terzar.js",          # 6m2) 📐 Térzár: térgeometriás formák a Számzárban (alaprajz-zár, kockaszám, hiány, nézet, lap–él–csúcs, élpár, szög, háló) — Lili Alakzatok
      # 6j4g2) 🔭 Jósda · 1. emelet (1000-ig): kerekítés tízesre/százasra, ≈ cetli, fény-sáv, jóslat összeadás előtt, Elég lesz?, szorzat, csillagok, 🦊 pecsét
    "album-elemek.js",    # 6j5) 📸 album-elemek: a Fotóalbum rajzkészlete (keretek, hátterek, borító-vásznak, díszek, gép, film, könyv)
    "het.js",             # 6m) 📅 heti kártya: patkó-pecsétek, az ösvény végén és az odú falán, füzet — visszahívás 5. kör
    "kaland.js",          # 6l) 🗺️ kalandtérkép: a kissárkány nyomában (12 táj, felhőfújás, nyomok, képeslap-album, bagoly) — visszahívás 4. kör

    # ── Képernyők ──
    "ui.js",              # 7) mutat(), renderFomenu
    "nyitokep.js",        # 7b) 🚪 nyitókép (közös gépen az alvó gyerekek + fatábla) + az újonc első perce (választás, név-felhők, osztály-lufik)
    "legelo.js",          # 7c) 🦄 Belépő legelő: a választó (mind az öt unikornis a réten; nyitókép, 🦄 Váltás, az első perc ①)

    # ── Motor (2/2) ──
    "engine-logic.js",    # 8) játékmenet: pontok, állomások, kapu

    # ── Szülői nézet ──
    "parent.js",          # 9) szülői statisztika-oldal

    # ── Események ──
    "atugras.js",         # 9b) ⏭️ „tovább megoldás nélkül” (csak MRZS): az átugrott feladat mindenhol elsőre jónak számít
    "events.js",          # 10) kattintások, gombok, kézmentes hang

    # ── Helyszínek ──
    "odu.js",             # 10b) odú + bolt (napszak, időjárás, bútorok, díszek, ruhák, kristályok)
    "odu-eg.js",          # 10b1) 🌌 odú-ég: tetőablak + nyitott ég + csillagkép-motor (EG_KEPEK, ?egproba)
    "odu-elet.js",        # 10b2) élet az odúban: élénk szoba (A), élő polc (B), kis élet (F)
    "kert-tajkep.js",     # 10c2) 🌿 a patakparti C2 kert képe (fekvő/álló), hal + szitakötő — a Tény-kert is erre épül
    "teny-kert.js",       # 10c3) 🌷 Tény-kert: virág-modul (12 forma), tövek a spirálon, belesétálás + ráközelítés, közeli kép, hír
    "paripantisz-rajz.js", # 10d1) 🏛️ Paripantisz: a rajz (kapu + 4 épület, 8 lépésben), az első belépéskor készül el
    "paripantisz.js",     # 10d2) 🏛️ Paripantisz: bejárat, belépés, téglázás, hidak, felhő (kapu: PP_NYITVA / MRZS / ?paripantiszproba), odú-makett
    "paripantisz-ter.js", # 10d3) 🏛️ Paripantisz közös tere: a csapat csodája, 15 téglahely, „mi épült azóta”, kőtábla
    "kert.js",            # 10d) kert/udvar (séta, trükkök, berendezés, ételek)
    "probafulke.js",      # 10e0) Próbafülke: a fodrászat és a Szabóság közös elemei (szekrény, levevő, buborék, vásárló-ablak, próba)
    "szalon.js",          # 10e) fodrászat/szépségszalon + utca-hub
    "egi-ruhak.js",       # 10e1) égi koronák + köpenyek (rajz, szemből/hátulról, polc, szett-csillogás)
    "karacsony.js",       # 10e3) 🎁 karácsonyi ajándékdoboz: ünnepi külső fel–le a két fodrászatban + a kissárkány szól
    "karacsony-sarkany.js",   # 10e4) 🎁🐉 a kissárkány karácsonyi külseje és doboza az odúban
    "szabosag.js",        # 10e2) 🧵 Szabóság: holmik próbája és vétele (Próbafülke), az utcán a fodrász mellett
    "foto.js",            # 10g) 📸 fotógép: Bolt „Fotó” fül, 📷 gomb a helyeken, kereső, pillanatkép + matrica, film, képtár (IndexedDB + felhő)
    "album.js",           # 10g2) 📸 Fotóalbum: borító + lapok, tálca 7 füllel, felvesz–letesz, gombsor, felirat, PNG-letöltés
    "bank.js",            # 10f) 🏦 Tündérbank: ✨→💧 váltás (VALUTAK/VALTASOK tábla, pályás nyitás)

    # ── Gyűjtemény ──
    "badges.js",          # 10c) jelvények, gyűjtemény-könyv, talált tárgyak

    # ── Felhő (backend 1. fázis — csak ?felho kapcsolóval él) ──
    "firebase-config.js", # 12) Firebase config, FELHO állapot, kapcsoló
    "auth.js",            # 12b) belépés kóddal, belépő képernyő
    "db.js",              # 12c) Firestore betöltés, első feltöltés, élő figyelés
    "sync.js",            # 12d) delta-küldés + 3-utas összefésülés
    "hatizsak.js",        # 12d2) 📴 közös gép net nélkül: hátizsák gyerekenként, net nélküli belépés, csendes visszalépés
    "lakat.js",           # 12d3) 🔒 titkos kód: a lakat a legelő tábláján (beállítás, belépéskor, pult-levétel)
    "analytics.js",       # 12e) eseménynapló (events)
    "config.js",          # 12f) producer-felülírások + csoportok (4. fázis)
    "tunemenykert.js",    # 12g) Égi Tüneménykert: RTDB jelenlét + közös tér (5. fázis)
    "fejtoro.js",         # 12h) Fejtörő-hegy: versenyfeladat-állomások (Zrínyi, felhőből)

    # ── Indítás ──
    "main.js",            # 11) betolt(), esemenyek(), nyitoIndul(), window.UC
]

HEADER = '/* AmbitusNumerorum: Unicornis Centum — MVP-A. Vanilla JS, függőség nélkül, file:// alól fut. */\n'
GENERATED = '/* ⚠️ GENERÁLT FÁJL — NE SZERKESZD! Forrás: src/ · Build: python build.py */\n'

def osszerak():
    """A game.js tartalma a src/ modulokból (a gépi próba verzió-őre is ezt hívja, fájlírás nélkül)."""
    parts = [HEADER, GENERATED, '\n(function () {\n"use strict";\n\n']
    for mod in MODULES:
        path = os.path.join(SRC, mod)
        if not os.path.isfile(path):
            print(f"HIBA: {path} nem található!", file=sys.stderr)
            sys.exit(1)
        with open(path, "r", encoding="utf-8") as f:
            parts.append(f.read())
        if not parts[-1].endswith("\n"):
            parts.append("\n")
    parts.append("\n})();\n")
    return "".join(parts)

def build():
    tartalom = osszerak()
    with open(OUT, "w", encoding="utf-8", newline="\n") as f:
        f.write(tartalom)
    total = tartalom.count("\n")
    print(f"✓ game.js built — {len(MODULES)} modul, {total} sor")

if __name__ == "__main__":
    build()
