"""🔮 Visszhang-barlang — a rajzfájlok gyártója (Barlangvilág, 1. kód-kör, 2026-12-14).

Forrás: a JÓVÁHAGYOTT rajzterv (terv/barlangvilag-rajzterv.html, 1–3 A) rajzoló függvényei, egy az egyben átültetve
(kristály, csokor, cseppkő, tócsa, csepp, csillanás, pihe, kőgörgeteg, járatszáj 3 állapotban, kristálylépcső, akna).
A rajzterv 800×480-as „1. szint” képe a játékban: x2 nagyítás, 40 px-el feljebb (translate(0,-40) scale(2)) → 1600×900.

Kimenet:
  kepek/barlang/  eg, tavoli, kozep, eloter, mozgo (a közelkép rétegei, kifestve: [-560, -160, 2720, 1220])
                  terem-kopar / terem-berendezett / terem-viragos (a Kristályterem = az 1. liget helye; munkanév, B7)
  kepek/vilag/    barlang-epul / barlang-kesz / barlang-viragos (a bejárat a térképen, ha a barlang nyitva)

Szabálylista B (szépen rajzolt): sima ívek, fény-átmenet, peremfény, egybefüggő körvonal; BENT nincs firka-szűrő.
A térképen (KINT) a falu technikája marad: a barlangszáj a mai rajz (firka) + derengés + kristályok + út.
Futtatás (a unikornis-centum mappából):  python terv/barlang-export.py
Rajz-csere után: helyek.js HELYEK.barlang.kep.v (és HELYEK.vilag.kep.v, ha a térkép-kép változott) + sw.js BARLANG_V / VILAG_V.
"""
import math, os

ITT = os.path.dirname(os.path.abspath(__file__))
GYOKER = os.path.dirname(ITT)
OL = "#5a4a72"
SZIN = {"lila": ["#f3ecff", "#b79cf0", "#7a5fc0"], "kek": ["#e8f5ff", "#8fc4f2", "#5687c2"], "rozsa": ["#fff0f7", "#f2a7cf", "#c46b9b"],
        "turkiz": ["#e6fcf8", "#8de0d6", "#4a9f96"], "arany": ["#fffae6", "#f6d98a", "#c89c45"]}
KIFESTVE = (-560, -160, 2720, 1220)
ATVALT = 'transform="translate(0 -40) scale(2)"'   # rajzterv-egység → játék-egység


def f(n):
    s = ("%.1f" % n).rstrip("0").rstrip(".")
    return "0" if s == "-0" else s


def defs():
    d = ""
    for n, (v, k, s) in SZIN.items():
        d += f'<linearGradient id="k-{n}" x1="0" y1="0" x2=".45" y2="1"><stop offset="0" stop-color="{v}"/><stop offset=".5" stop-color="{k}"/><stop offset="1" stop-color="{s}"/></linearGradient>'
        d += f'<radialGradient id="g-{n}"><stop offset="0" stop-color="{k}" stop-opacity=".85"/><stop offset=".55" stop-color="{k}" stop-opacity=".3"/><stop offset="1" stop-color="{k}" stop-opacity="0"/></radialGradient>'
    d += ('<linearGradient id="ko" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#f6f0fb"/><stop offset=".5" stop-color="#ddd0ea"/><stop offset="1" stop-color="#b6a3cc"/></linearGradient>'
          '<linearGradient id="ko2" x1="0" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="#e2d6ee"/><stop offset=".6" stop-color="#c8b7dc"/><stop offset="1" stop-color="#a58fbf"/></linearGradient>'
          '<linearGradient id="boltozat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9a5d0"/><stop offset="1" stop-color="#d9cbe8"/></linearGradient>'
          '<radialGradient id="fal" cx=".5" cy=".55" r=".75"><stop offset="0" stop-color="#fffaff"/><stop offset=".45" stop-color="#efe5f8"/><stop offset="1" stop-color="#cdbce0"/></radialGradient>'
          '<linearGradient id="padlo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe6f6"/><stop offset="1" stop-color="#d3c3e3"/></linearGradient>'
          '<radialGradient id="sotet" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#3d3258"/><stop offset=".65" stop-color="#5b4c7d"/><stop offset="1" stop-color="#7b6a9b"/></radialGradient>'
          '<radialGradient id="dereng" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#fdf6ff"/><stop offset=".5" stop-color="#cdb6ef"/><stop offset="1" stop-color="#9a82c4"/></radialGradient>'
          '<radialGradient id="vilagos" cx=".5" cy=".72" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#f4eafc"/><stop offset="1" stop-color="#d6c3ec"/></radialGradient>'
          '<linearGradient id="fatyol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".42"/></linearGradient>'
          '<radialGradient id="nap"><stop offset="0" stop-color="#fffdf2"/><stop offset=".45" stop-color="#fff3c8" stop-opacity=".9"/><stop offset="1" stop-color="#fff3c8" stop-opacity="0"/></radialGradient>'
          '<linearGradient id="tocsa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf6ff"/><stop offset="1" stop-color="#9ccbef"/></linearGradient>')
    return d


# ── mozgás (SMIL; a rajzterv CSS-animációi helyett — a közelkép mozgó rétegét a játék beágyazza) ──
def lukt(kes=0, dur=3.2):
    return f'<animate attributeName="opacity" values=".45;1;.45" dur="{dur}s" begin="{f(-kes)}s" repeatCount="indefinite"/>'


# ── DARABKÁK (a rajzterv függvényei; mozgo=True: a mozgó rész is benne van) ──
def kristaly(x, y, h, w, sz, dol=0, anim=""):
    t, s, a, r, sw = -h, -h * .72, w / 2, w * .1, min(2.4, max(1.1, w * .07))
    return (f'<g transform="translate({f(x)} {f(y)}) rotate({f(dol)})">{anim}'
            f'<path d="M{f(-a)} 0 L{f(-a)} {f(s)} Q{f(-a*.4)} {f(t*.93)} 0 {f(t)} Q{f(a*.4)} {f(t*.93)} {f(a)} {f(s)} L{f(a)} 0 Q0 {f(w*.2)} {f(-a)} 0Z" fill="url(#k-{sz})" stroke="{OL}" stroke-width="{f(sw)}" stroke-linejoin="round"/>'
            f'<path d="M{f(r)} {f(w*.1)} L{f(r)} {f(s)} L0 {f(t)} Q{f(a*.4)} {f(t*.93)} {f(a)} {f(s)} L{f(a)} 0 Q{f(a*.5)} {f(w*.14)} {f(r)} {f(w*.1)}Z" fill="{SZIN[sz][2]}" opacity=".26"/>'
            f'<path d="M{f(r)} {f(w*.1)} L{f(r)} {f(s)} L0 {f(t)}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="{f(max(.8, w*.05))}" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M{f(-a+w*.13)} {f(-h*.12)} L{f(-a+w*.13)} {f(s)} Q{f(-a*.35)} {f(t*.9)} {f(-w*.05)} {f(t*.96)}" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="{f(max(1, w*.08))}" stroke-linecap="round"/></g>')


# ── ÚJ FORMÁK (a producer, 12-14: „több kristály legyen a falban, több formájú is”) — ugyanaz a stílus: színátmenet, sötét
#    oldallap, fehér peremfény, egybefüggő körvonal. Mind a közös darabka-készletbe való. ──
def hatszog(x, y, h, w, sz, dol=0):
    """hatszögletű oszlop: két látszó oldallap + ferde csúcslapok (tompa csúcs)"""
    a, c, t = w / 2, w * .12, -h
    return (f'<g transform="translate({f(x)} {f(y)}) rotate({f(dol)})">'
            f'<path d="M{f(-a)} 0 L{f(-a)} {f(t*.78)} L{f(-c)} {f(t)} L{f(c)} {f(t)} L{f(a)} {f(t*.78)} L{f(a)} 0 Q0 {f(w*.16)} {f(-a)} 0Z" fill="url(#k-{sz})" stroke="{OL}" stroke-width="{f(min(2.2, max(1.1, w*.07)))}" stroke-linejoin="round"/>'
            f'<path d="M{f(w*.08)} {f(w*.1)} L{f(w*.08)} {f(t*.86)} L{f(c)} {f(t)} L{f(a)} {f(t*.78)} L{f(a)} 0 Q{f(a*.5)} {f(w*.12)} {f(w*.08)} {f(w*.1)}Z" fill="{SZIN[sz][2]}" opacity=".28"/>'
            f'<path d="M{f(-a)} {f(t*.78)} L{f(w*.08)} {f(t*.86)} L{f(a)} {f(t*.78)}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="{f(max(.8, w*.05))}" stroke-linejoin="round"/>'
            f'<path d="M{f(-a+w*.14)} {f(-h*.1)} L{f(-a+w*.14)} {f(t*.74)}" stroke="#fff" stroke-opacity=".9" stroke-width="{f(max(1, w*.08))}" stroke-linecap="round"/></g>')


def ketvegu(x, y, L, w, sz, dol=0):
    """kétvégű (mindkét végén hegyes) kristály, ferdén a falban"""
    l, b = L / 2, w / 2
    return (f'<g transform="translate({f(x)} {f(y)}) rotate({f(dol)})">'
            f'<path d="M{f(-l)} 0 L{f(-l*.62)} {f(-b)} L{f(l*.62)} {f(-b)} L{f(l)} 0 L{f(l*.62)} {f(b)} L{f(-l*.62)} {f(b)}Z" fill="url(#k-{sz})" stroke="{OL}" stroke-width="1.4" stroke-linejoin="round"/>'
            f'<path d="M{f(-l)} 0 L{f(l)} 0 L{f(l*.62)} {f(b)} L{f(-l*.62)} {f(b)}Z" fill="{SZIN[sz][2]}" opacity=".26"/>'
            f'<path d="M{f(-l*.6)} {f(-b*.55)} L{f(l*.5)} {f(-b*.55)}" stroke="#fff" stroke-opacity=".9" stroke-width="{f(max(1, w*.12))}" stroke-linecap="round"/></g>')


def druza(x, y, r, sz):
    """geóda: kettétört kő, a belsejében apró kristálycsúcsok"""
    o = (f'<ellipse cx="{f(x)}" cy="{f(y)}" rx="{f(r*1.25)}" ry="{f(r)}" fill="url(#ko2)" stroke="{OL}" stroke-width="1.6"/>'
         f'<ellipse cx="{f(x)}" cy="{f(y+r*.06)}" rx="{f(r*.95)}" ry="{f(r*.72)}" fill="{SZIN[sz][2]}" stroke="{OL}" stroke-width="1.1"/>')
    for i in range(14):   # a belső peremen körben, befelé mutató csúcsok
        sz_ = sz if i % 3 else "lila"
        ang = i / 14 * 2 * math.pi
        px, py = x + math.cos(ang) * r * .78, y + r * .06 + math.sin(ang) * r * .56
        dol = math.degrees(ang) - 90 + 180
        o += kristaly(px, py, r * (.34 + .12 * (i % 2)), r * .2, sz_, dol)
    o += f'<ellipse cx="{f(x)}" cy="{f(y+r*.06)}" rx="{f(r*.32)}" ry="{f(r*.22)}" fill="{SZIN[sz][0]}" opacity=".8"/>'
    o += f'<path d="M{f(x-r*1.05)} {f(y-r*.35)} Q{f(x-r*.7)} {f(y-r*.95)} {f(x)} {f(y-r*.98)}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.6" stroke-linecap="round"/>'
    return o


def tuk(x, y, h, sz, n=6, nyit=70, dol=0):
    """tűkristály-legyező: vékony, hosszú tűk egy pontból"""
    o = f'<g transform="translate({f(x)} {f(y)}) rotate({f(dol)})">'
    for i in range(n):
        a = -nyit / 2 + nyit * i / (n - 1)
        hh = h * (.7 + .3 * math.sin(i * 1.7 + 1) ** 2)
        o += f'<g transform="rotate({f(a)})">' + kristaly(0, 0, hh, max(2.2, h * .09), sz if i % 2 else ("kek" if sz != "kek" else "turkiz"), 0) + '</g>'
    return o + f'<ellipse cx="0" cy="1" rx="{f(h*.22)}" ry="{f(h*.08)}" fill="url(#ko)" stroke="{OL}" stroke-width="1.2"/></g>'


def lap(x, y, w, h, sz, dol=0):
    """lapos kristálylap (táblás kristály): ferde paralelogramma, csillogó lappal"""
    return (f'<g transform="translate({f(x)} {f(y)}) rotate({f(dol)})">'
            f'<path d="M{f(-w/2)} 0 L{f(-w*.25)} {f(-h)} L{f(w/2)} {f(-h)} L{f(w*.25)} 0Z" fill="url(#k-{sz})" stroke="{OL}" stroke-width="1.4" stroke-linejoin="round"/>'
            f'<path d="M{f(w*.25)} 0 L{f(w/2)} {f(-h)} L{f(w*.56)} {f(-h*.86)} L{f(w*.31)} {f(h*.1)}Z" fill="{SZIN[sz][2]}" stroke="{OL}" stroke-width="1.1" stroke-linejoin="round"/>'
            f'<path d="M{f(-w*.3)} {f(-h*.2)} L{f(-w*.14)} {f(-h*.8)}" stroke="#fff" stroke-opacity=".9" stroke-width="1.6" stroke-linecap="round"/></g>')


def fuggo(x, y, h, w, sz):
    """a boltozatról lelógó kristály (fejjel lefelé)"""
    return kristaly(x, y, h, w, sz, 180)


def fal_kristalyok():
    """a falon, a boltozaton és a padlón elszórt kristályok (rajzterv-egységben) — a járatok, a terem és a lépcső közé.
    12-14 (2. próba): nagyobbak (K) és sűrűbbek, hogy a teljes képen is látsszanak."""
    K = 1.7
    o = ""
    # a boltozatról lógnak (a cseppkövek közé)
    for x, y, h, w, sz in [[292, 60, 22, 8, "lila"], [304, 58, 14, 6, "kek"], [410, 62, 26, 9, "rozsa"], [424, 60, 16, 6, "lila"], [528, 60, 20, 7, "turkiz"],
                           [620, 58, 24, 8, "kek"], [632, 56, 14, 5, "rozsa"], [700, 56, 18, 7, "lila"], [150, 66, 16, 6, "rozsa"], [770, 52, 20, 7, "kek"],
                           [350, 60, 16, 6, "kek"], [560, 58, 14, 5, "lila"], [470, 58, 18, 6, "kek"]]:
        o += fuggo(x, y, h * K, w * K, sz)
    # a falban (a járatok és a terem között)
    o += druza(410, 112, 15 * K, "kek")                 # a terem fölött
    o += hatszog(632, 176, 30 * K, 11 * K, "rozsa", -14) + hatszog(652, 178, 22 * K, 9 * K, "lila", 10) + hatszog(614, 180, 16 * K, 7 * K, "kek", -32)
    o += ketvegu(478, 110, 30 * K, 8 * K, "lila", -24) + ketvegu(336, 114, 26 * K, 7 * K, "rozsa", 20)
    o += tuk(756, 240, 26 * K, "turkiz", 7, 80, -10)    # a jobb fal két járata között
    o += lap(26, 150, 22 * K, 26 * K, "lila", -8) + lap(42, 168, 14 * K, 16 * K, "kek", 12)   # a bal falon
    o += druza(30, 312, 12 * K, "rozsa")                # a bal fal két járata között
    o += hatszog(196, 128, 20 * K, 8 * K, "turkiz", 18) + hatszog(184, 132, 14 * K, 6 * K, "lila", -10)   # a lépcső mellett fent
    o += druza(724, 122, 12 * K, "lila") + ketvegu(560, 118, 22 * K, 6 * K, "kek", 28)
    o += hatszog(248, 252, 22 * K, 8 * K, "kek", -18) + tuk(226, 306, 18 * K, "lila", 5, 70, -20)   # a lépcső és a terem között
    o += ketvegu(782, 304, 22 * K, 6 * K, "rozsa", 60) + lap(598, 300, 16 * K, 18 * K, "lila", 14)
    # a padlón
    o += hatszog(636, 368, 34 * K, 12 * K, "lila", -6) + hatszog(658, 370, 24 * K, 10 * K, "kek", 14) + hatszog(616, 372, 18 * K, 8 * K, "rozsa", -22)
    o += druza(110, 432, 16 * K, "lila") + tuk(476, 420, 20 * K, "rozsa", 5, 64, 0) + lap(704, 432, 22 * K, 18 * K, "turkiz", 6)
    o += hatszog(272, 374, 20 * K, 8 * K, "turkiz", -10) + hatszog(288, 376, 14 * K, 6 * K, "lila", 14)
    o += hatszog(540, 436, 18 * K, 7 * K, "rozsa", 8) + hatszog(552, 438, 12 * K, 5 * K, "kek", 24) + tuk(380, 440, 14 * K, "kek", 5, 70, 0)
    return o


def fal_kristalyok_ki():
    """a kép szélén túl (széles képernyő): mindkét oldalfalon is új formák (játék-egység)"""
    o = ""
    for x, y, s, tukor in [(-120, 200, 1, 1), (-330, 640, 1.2, 1), (-480, 260, .9, 1), (1720, 200, 1, -1), (1930, 640, 1.2, -1), (2080, 260, .9, -1)]:
        o += druza(x, y, 26 * s, "kek" if tukor > 0 else "rozsa")
    o += hatszog(-200, 900, 70, 24, "lila", -10) + hatszog(-170, 904, 48, 18, "rozsa", 14) + hatszog(1800, 900, 70, 24, "kek", 10) + hatszog(1770, 904, 48, 18, "lila", -14)
    o += tuk(-40, 980, 50, "turkiz", 7, 80) + tuk(1640, 980, 50, "rozsa", 7, 80)
    o += lap(-380, 420, 50, 56, "lila", -10) + lap(1980, 420, 50, 56, "turkiz", 10)
    return o


def fenyfolt(x, y, r, sz, kes=0, mozog=True, op=None):
    a = lukt(kes) if mozog else ""
    o = f' opacity="{op}"' if op is not None else ""
    return f'<ellipse cx="{f(x)}" cy="{f(y)}" rx="{f(r)}" ry="{f(r*.8)}" fill="url(#g-{sz})"{o}>{a}</ellipse>'


def csokor(x, y, m, sz=("lila", "kek", "rozsa"), folt=True):
    L = [[-.56, .44, .2, -36, 0], [.56, .48, .2, 34, 1], [-.31, .7, .26, -20, 1], [.3, .76, .27, 17, 2], [0, 1, .34, 0, 0]]
    o = "<g>" + (fenyfolt(x, y - m * .5, m * .95, sz[0], 0, False, ".7") if folt else "")
    o += f'<path d="M{f(x-m*.62)} {f(y+2)} Q{f(x-m*.5)} {f(y-m*.1)} {f(x)} {f(y-m*.08)} Q{f(x+m*.5)} {f(y-m*.1)} {f(x+m*.62)} {f(y+2)} Q{f(x)} {f(y+m*.14)} {f(x-m*.62)} {f(y+2)}Z" fill="url(#ko)" stroke="{OL}" stroke-width="1.6"/>'
    for dx, h, w, d, i in L:
        o += kristaly(x + dx * m, y - m * .02, h * m, w * m, sz[i % len(sz)], d)
    return o + "</g>"


def cseppko_fent(x, y, h, W):
    w = W * 1.5
    return (f'<path d="M{f(x-w)} {f(y)} C{f(x-w)} {f(y+h*.22)} {f(x-w*.6)} {f(y+h*.26)} {f(x-w*.55)} {f(y+h*.46)} C{f(x-w*.5)} {f(y+h*.66)} {f(x-w*.22)} {f(y+h*.74)} {f(x-w*.2)} {f(y+h*.9)} C{f(x-w*.18)} {f(y+h*1.03)} {f(x+w*.18)} {f(y+h*1.03)} {f(x+w*.2)} {f(y+h*.9)} C{f(x+w*.22)} {f(y+h*.72)} {f(x+w*.46)} {f(y+h*.64)} {f(x+w*.5)} {f(y+h*.44)} C{f(x+w*.55)} {f(y+h*.24)} {f(x+w)} {f(y+h*.2)} {f(x+w)} {f(y)}Z" fill="url(#ko)" stroke="{OL}" stroke-width="1.6" stroke-linejoin="round"/>'
            f'<path d="M{f(x-w*.7)} {f(y+h*.08)} C{f(x-w*.62)} {f(y+h*.3)} {f(x-w*.4)} {f(y+h*.4)} {f(x-w*.36)} {f(y+h*.56)} M{f(x-w*.1)} {f(y+h*.74)} C{f(x-w*.12)} {f(y+h*.82)} {f(x-w*.1)} {f(y+h*.88)} {f(x-w*.08)} {f(y+h*.92)}" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="{f(max(1, W*.2))}" stroke-linecap="round"/>'
            f'<path d="M{f(x-w*.56)} {f(y+h*.47)} Q{f(x)} {f(y+h*.56)} {f(x+w*.5)} {f(y+h*.45)}" fill="none" stroke="{OL}" stroke-opacity=".2" stroke-width="1.2"/>')


def cseppko_lent(x, y, h, W):
    w = W * 1.4
    return (f'<path d="M{f(x-w)} {f(y)} C{f(x-w)} {f(y-h*.2)} {f(x-w*.6)} {f(y-h*.3)} {f(x-w*.52)} {f(y-h*.5)} C{f(x-w*.46)} {f(y-h*.7)} {f(x-w*.3)} {f(y-h)} {f(x)} {f(y-h)} C{f(x+w*.3)} {f(y-h)} {f(x+w*.44)} {f(y-h*.68)} {f(x+w*.5)} {f(y-h*.48)} C{f(x+w*.58)} {f(y-h*.28)} {f(x+w)} {f(y-h*.2)} {f(x+w)} {f(y)} Q{f(x)} {f(y+w*.25)} {f(x-w)} {f(y)}Z" fill="url(#ko)" stroke="{OL}" stroke-width="1.6" stroke-linejoin="round"/>'
            f'<path d="M{f(x-w*.72)} {f(y-h*.1)} C{f(x-w*.6)} {f(y-h*.3)} {f(x-w*.38)} {f(y-h*.45)} {f(x-w*.32)} {f(y-h*.66)} C{f(x-w*.26)} {f(y-h*.84)} {f(x-w*.14)} {f(y-h*.94)} {f(x)} {f(y-h*.95)}" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="{f(max(1, W*.2))}" stroke-linecap="round"/>'
            f'<path d="M{f(x-w*.5)} {f(y-h*.5)} Q{f(x)} {f(y-h*.42)} {f(x+w*.5)} {f(y-h*.48)}" fill="none" stroke="{OL}" stroke-opacity=".2" stroke-width="1.2"/>')


def tocsa(x, y, w):
    return (f'<ellipse cx="{f(x)}" cy="{f(y)}" rx="{f(w)}" ry="{f(w*.3)}" fill="url(#tocsa)" stroke="{OL}" stroke-width="1.4"/>'
            f'<path d="M{f(x-w*.6)} {f(y-w*.1)} Q{f(x-w*.2)} {f(y-w*.2)} {f(x+w*.2)} {f(y-w*.17)}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>')


def gyuru(x, y, w, kes=0):   # a tócsán futó gyűrű (mozgó réteg)
    return (f'<ellipse cx="{f(x)}" cy="{f(y)}" rx="{f(w*.35)}" ry="{f(w*.11)}" fill="none" stroke="#fff" stroke-width="1.5" opacity="0">'
            f'<animate attributeName="rx" values="{f(w*.07)};{f(w*.07)};{f(w*.6)}" keyTimes="0;.78;1" dur="3.4s" begin="{f(-kes)}s" repeatCount="indefinite"/>'
            f'<animate attributeName="ry" values="{f(w*.022)};{f(w*.022)};{f(w*.19)}" keyTimes="0;.78;1" dur="3.4s" begin="{f(-kes)}s" repeatCount="indefinite"/>'
            f'<animate attributeName="opacity" values="0;0;.95;0" keyTimes="0;.78;.8;1" dur="3.4s" begin="{f(-kes)}s" repeatCount="indefinite"/></ellipse>')


def csepp(x, yf, h, ya, kes=0):   # a lehulló csepp (mozgó réteg)
    d = ya - (yf + h + 3)
    return (f'<path d="M{f(x)} {f(yf+h+1)} q3 4 0 6 q-3 -2 0 -6Z" fill="#d6ecff" stroke="{OL}" stroke-width=".9" opacity="0">'
            f'<animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 {f(d)};0 {f(d)}" keyTimes="0;.18;.78;1" dur="3.4s" begin="{f(-kes)}s" repeatCount="indefinite" calcMode="spline" keySplines="0 0 1 1;.42 0 1 1;0 0 1 1"/>'
            f'<animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;.18;.24;.78;.79;1" dur="3.4s" begin="{f(-kes)}s" repeatCount="indefinite"/></path>')


def csillan(x, y, s, kes=0, szin="#fff"):
    return (f'<g transform="translate({f(x)} {f(y)})"><path d="M0 {f(-s)} Q{f(s*.18)} {f(-s*.18)} {f(s)} 0 Q{f(s*.18)} {f(s*.18)} 0 {f(s)} Q{f(-s*.18)} {f(s*.18)} {f(-s)} 0 Q{f(-s*.18)} {f(-s*.18)} 0 {f(-s)}Z" fill="{szin}">'
            f'<animateTransform attributeName="transform" type="scale" values=".6;1.1;.6" dur="2.6s" begin="{f(-kes)}s" repeatCount="indefinite"/>'
            f'<animate attributeName="opacity" values=".15;.9;.15" dur="2.6s" begin="{f(-kes)}s" repeatCount="indefinite"/></path></g>')


def pihe(x, y, r=2.2, kes=0):
    return (f'<g opacity="0"><animateTransform attributeName="transform" type="translate" values="0 0;8 -22;-4 -44" dur="7s" begin="{f(-kes)}s" repeatCount="indefinite"/>'
            f'<animate attributeName="opacity" values="0;.9;.9;.8;0" keyTimes="0;.15;.5;.85;1" dur="7s" begin="{f(-kes)}s" repeatCount="indefinite"/>'
            f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(r*2.6)}" fill="#fff" opacity=".25"/><circle cx="{f(x)}" cy="{f(y)}" r="{f(r)}" fill="#fffef4"/></g>')


def ko_gorgeteg(x, y, w):
    return (f'<path d="M{f(x-w)} {f(y)} Q{f(x-w*.9)} {f(y-w*.75)} {f(x-w*.1)} {f(y-w*.8)} Q{f(x+w*.8)} {f(y-w*.7)} {f(x+w)} {f(y)} Q{f(x)} {f(y+w*.2)} {f(x-w)} {f(y)}Z" fill="url(#ko2)" stroke="{OL}" stroke-width="1.4"/>'
            f'<path d="M{f(x-w*.6)} {f(y-w*.35)} Q{f(x-w*.4)} {f(y-w*.68)} {f(x)} {f(y-w*.7)}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.4" stroke-linecap="round"/>')


def jarat(x, y, w, h, allapot="sotet", sz="rozsa"):
    """járatszáj — a statikus rész (a csillanás és a lüktető fény a mozgó rétegben: jarat_mozgo)"""
    a, R = w / 2, 1.2

    def iv(s):
        return f"M{f(x-a*s)} {f(y)} C{f(x-a*s)} {f(y-h*s*.78)} {f(x-a*s*.55)} {f(y-h*s)} {f(x)} {f(y-h*s)} C{f(x+a*s*.55)} {f(y-h*s)} {f(x+a*s)} {f(y-h*s*.78)} {f(x+a*s)} {f(y)}"
    o = f'<path d="{iv(R)} Q{f(x)} {f(y+h*.12)} {f(x-a*R)} {f(y)}Z" fill="url(#ko2)" stroke="{OL}" stroke-width="1.8" stroke-linejoin="round"/>'
    o += f'<path d="M{f(x-a*R*.88)} {f(y-h*.3)} C{f(x-a*R*.86)} {f(y-h*.9)} {f(x-a*.5)} {f(y-h*1.12)} {f(x-a*.05)} {f(y-h*1.14)}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2" stroke-linecap="round"/>'
    o += f'<path d="{iv(1)} Q{f(x)} {f(y+h*.06)} {f(x-a)} {f(y)}Z" fill="url(#{allapot})" stroke="{OL}" stroke-width="1.4"/>'
    if allapot == "sotet":
        o += f'<path d="{iv(1)} Z" fill="url(#fatyol)"/>'
    if allapot == "dereng":
        o += fenyfolt(x, y - h * .35, a * .9, sz, 0, False, ".8") + kristaly(x - a * .35, y - 2, h * .28, h * .1, sz, -14) + kristaly(x + a * .38, y - 2, h * .24, h * .09, sz, 16) + f'<path d="{iv(1)} Z" fill="url(#fatyol)" opacity=".5"/>'
    if allapot == "vilagos":
        o += fenyfolt(x, y - h * .4, a * 1.05, sz, 0, False, ".8") + csokor(x, y - h * .08, h * .5, (sz, "lila", sz))
    o += f'<ellipse cx="{f(x)}" cy="{f(y+1)}" rx="{f(a*1.05)}" ry="{f(h*.07)}" fill="url(#ko)" stroke="{OL}" stroke-width="1.2"/>'
    return o


def jarat_mozgo(x, y, w, h, kes=0):   # a sötét járat két csillanása
    a = w / 2
    return csillan(x - a * .3, y - h * .42, h * .06, kes) + csillan(x + a * .28, y - h * .25, h * .045, kes + 1.3, "#e9dcff")


def lepcso(x0, y0, n=8, dx=13, dy=17, w0=26, dw=3.2):
    o = ""
    for i in range(n):
        x, y, w = x0 + i * dx + math.sin(i * .9) * 9, y0 + i * dy, w0 + i * dw
        o += (f'<path d="M{f(x-w/2)} {f(y)} Q{f(x)} {f(y-5)} {f(x+w/2)} {f(y)} L{f(x+w/2)} {f(y+7)} Q{f(x)} {f(y+11)} {f(x-w/2)} {f(y+7)}Z" fill="url(#ko2)" stroke="{OL}" stroke-width="1.2"/>'
              f'<path d="M{f(x-w/2+3)} {f(y)} Q{f(x)} {f(y-4)} {f(x+w/2-3)} {f(y)}" fill="none" stroke="#fff" stroke-width="1.4" opacity=".85"/>')
        if i % 3 == 1:
            o += kristaly(x + w / 2 + 3, y + 6, 10, 4.5, "lila" if i % 2 else "kek", 14, lukt(i * .7))
    return o


def akna(x, y, w):
    o = (f'<ellipse cx="{f(x)}" cy="{f(y)}" rx="{f(w*1.2)}" ry="{f(w*.42)}" fill="url(#ko2)" stroke="{OL}" stroke-width="1.6"/>'
         f'<ellipse cx="{f(x)}" cy="{f(y+2)}" rx="{f(w)}" ry="{f(w*.3)}" fill="url(#sotet)" stroke="{OL}" stroke-width="1.3"/>'
         f'<ellipse cx="{f(x)}" cy="{f(y+2)}" rx="{f(w)}" ry="{f(w*.3)}" fill="url(#fatyol)"/>')
    for ox, ow in [[-1.1, .22], [-.55, .18], [.6, .2], [1.08, .24]]:
        o += ko_gorgeteg(x + ox * w, y + w * .3, w * ow)
    return o


# ── a kép elrendezése (rajzterv-egységben, mint a „szint” kép) ──
JARATOK = [[262, 190, 84, 74, 0], [548, 182, 84, 74, .6], [712, 196, 70, 66, 1.2], [90, 318, 72, 78, 1.8], [712, 340, 74, 80, .3], [176, 452, 92, 70, 1.1], [628, 452, 92, 70, 2.1]]
LOGO = [[230, 74, 34, 9], [352, 70, 40, 10], [470, 66, 30, 8], [588, 68, 44, 11], [650, 64, 26, 7], [740, 58, 36, 9], [180, 70, 22, 6]]
TEREM = (400, 340, 250, 175)   # a Kristályterem járatszája (x, y, w, h)
AKNA = (400, 446, 48)


def svg_fajl(ut, vb, tartalom, nev, d=""):
    fej = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{f(vb[0])} {f(vb[1])} {f(vb[2])} {f(vb[3])}" width="{f(vb[2])}" height="{f(vb[3])}">\n'
           f'<!-- Thinking horses · {nev} · terv/barlang-export.py (2026-12-14); koordináták a 1600×900-as közelkép rendszerében -->\n')
    with open(ut, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(fej + f"<defs>{d}</defs>\n" + tartalom + "\n</svg>\n")


def boltozat_ki():
    """a boltozat a teljes kifestett szélességben (játék-egység): hullámos alsó perem"""
    pts, x = [], -560
    while x <= 2160:
        y = 100 + 14 * math.sin(x / 61) + 9 * math.sin(x / 23 + 1.3)
        pts.append((x, y))
        x += 40
    d = "M-560 -160 H2160 V" + f(pts[-1][1]) + " " + " ".join(f"L{f(px)} {f(py)}" for px, py in reversed(pts)) + "Z"
    return f'<path d="{d}" fill="url(#boltozat)" stroke="{OL}" stroke-width="3"/>'


def oldalfal(bal):
    """a két oldalfal sziklája a kép szélén túl is (játék-egység); a rajzterv fala x2"""
    if bal:
        d = "M-560 -160 H0 L0 80 C80 160 60 320 80 440 C100 600 60 740 0 820 L-60 900 L-560 1060Z"
        csok = [(-60, 440, 40, ("kek", "lila")), (-260, 300, 56, ("lila", "rozsa")), (-180, 760, 48, ("rozsa", "kek")), (-420, 560, 60, ("kek", "lila"))]
    else:
        d = "M2160 -160 H1600 L1600 80 C1520 180 1540 340 1524 460 C1504 620 1544 760 1600 840 L1660 900 L2160 1060Z"
        csok = [(1660, 430, 40, ("rozsa", "lila")), (1860, 300, 56, ("kek", "lila")), (1780, 760, 48, ("lila", "rozsa")), (2020, 560, 60, ("rozsa", "kek"))]
    o = f'<path d="{d}" fill="url(#ko2)" stroke="{OL}" stroke-width="3" stroke-linejoin="round"/>'
    for x, y, m, sz in csok:
        o += csokor(x, y, m, sz, folt=False)
    return o


def reteg_eg():
    k = KIFESTVE
    return f'<rect x="{k[0]}" y="{k[1]}" width="{k[2]}" height="{k[3]}" fill="url(#fal)"/>'


def reteg_tavoli():
    o = boltozat_ki()
    o += '<path d="M-560 660 C-200 640 0 650 240 652 C660 636 1000 660 1600 640 C1900 636 2050 650 2160 650 V1060 H-560Z" fill="url(#padlo)"/>'
    o += oldalfal(True) + oldalfal(False) + fal_kristalyok_ki()
    g = ""
    g += '<path d="M90 380 C220 366 380 372 520 368" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>'
    g += '<ellipse cx="92" cy="58" rx="70" ry="44" fill="url(#nap)"/><path d="M60 70 C64 40 80 30 96 30 C114 30 128 42 130 70Z" fill="#fffbe9" stroke="' + OL + '" stroke-width="1.8"/>'
    g += f'<path d="M70 80 C90 160 150 260 190 352 L246 352 C220 270 150 170 120 80Z" fill="url(#ko2)" stroke="{OL}" stroke-width="1.6" stroke-linejoin="round" opacity=".95"/>'
    g += lepcso(94, 74, 14, 8.6, 19.6, 28, 2.2)
    for x, y, h, w in LOGO:
        g += cseppko_fent(x, y, h, w)
    g += csokor(60, 240, 20, ("kek", "lila")) + csokor(752, 236, 18, ("rozsa", "lila"))
    return o + f"<g {ATVALT}>{g}</g>"


def reteg_kozep():
    g = ""
    for x, y, w, h, k in JARATOK:
        g += jarat(x, y, w, h, "sotet", "lila")
    for x, y, h, w in [[138, 388, 40, 12], [156, 392, 24, 8], [668, 392, 36, 11], [520, 410, 28, 9], [300, 420, 22, 8]]:
        g += cseppko_lent(x, y, h, w)
    g += ko_gorgeteg(250, 402, 16) + ko_gorgeteg(560, 404, 14) + ko_gorgeteg(740, 420, 18)
    g += kristaly(214, 356, 18, 7, "lila", -10) + kristaly(590, 356, 16, 6, "kek", 12)
    g += fal_kristalyok()   # 12-14: több kristály, több formában (a producer)
    g += akna(*AKNA)
    # a csepp-esések tócsái (a cseppkő a tavoli rétegben lóg, a csepp és a gyűrű a mozgó rétegben)
    g += tocsa(352, 392, 30) + tocsa(588, 372, 26)
    return f"<g {ATVALT}>{g}</g>"


def reteg_eloter():
    o = (f'<path d="M-560 960 C-300 930 -100 948 120 940 C200 936 260 950 300 1000 V1060 H-560Z" fill="url(#ko2)" stroke="{OL}" stroke-width="3"/>'
         f'<path d="M2160 960 C1900 930 1700 948 1480 940 C1400 936 1340 950 1300 1000 V1060 H2160Z" fill="url(#ko2)" stroke="{OL}" stroke-width="3"/>')
    o += cseppko_lent(40, 960, 90, 26) + cseppko_lent(110, 966, 50, 16) + cseppko_lent(1560, 962, 96, 26) + cseppko_lent(1490, 968, 54, 16)
    o += kristaly(170, 952, 46, 17, "lila", -14) + kristaly(1430, 954, 40, 15, "kek", 12)
    return o


def reteg_mozgo():
    also = ""   # a háttér lüktető fényfoltjai (a terem és a járatok alatt)
    also += fenyfolt(170, 250, 120, "rozsa", 0) + fenyfolt(640, 230, 130, "kek", 1.6) + fenyfolt(400, 120, 110, "turkiz", .8)
    also += f'<ellipse cx="400" cy="352" rx="190" ry="36" fill="url(#g-lila)">{lukt(0)}</ellipse>'
    felso = ""
    for x, y, w, h, k in JARATOK:
        felso += jarat_mozgo(x, y, w, h, k)
    felso += csillan(AKNA[0] + AKNA[2] * .3, AKNA[1], AKNA[2] * .07, .8, "#e9dcff")
    for x, y, s, k in [[410, 104, 4, .3], [632, 146, 4, 1.4], [756, 214, 3.5, 2.1], [30, 130, 3.5, .9], [640, 334, 4, 1.8], [110, 422, 3, 2.6], [292, 84, 3, 1.1], [620, 84, 3, 2.4]]:
        felso += csillan(x, y, s, k)
    felso += csepp(352, 70, 40, 392, 0) + gyuru(352, 392, 30, 0) + csepp(588, 68, 44, 372, 1.7) + gyuru(588, 372, 26, 1.7)
    for x, y, k in [[300, 150, 0], [470, 120, 1.5], [520, 260, 3], [260, 300, 4.2], [640, 240, 2.2], [400, 200, 5.1], [150, 250, .8], [700, 140, 3.6], [560, 320, 6]]:
        felso += pihe(x, y, 2, k)
    return (f'<g id="vm-also" pointer-events="none"><g {ATVALT}>{also}</g></g>\n'
            f'<g id="vm-felso" pointer-events="none"><g {ATVALT}>{felso}</g></g>')


def terem(allapot):
    """a Kristályterem (rajzterv-egységben rajzolva, játék-egységre váltva); allapot: kopar (dereng) · berendezett · viragos"""
    x, y, w, h = TEREM
    g = ""
    if allapot == "kopar":
        g += jarat(x, y, w, h, "dereng", "lila") + cseppko_lent(318, 340, 30, 10) + cseppko_lent(488, 338, 22, 8)
    else:
        g += jarat(x, y, w, h, "vilagos", "lila")
        g += fenyfolt(330, 270, 60, "kek", 0, False, ".8") + fenyfolt(470, 262, 60, "rozsa", 0, False, ".8")
        g += kristaly(318, 300, 40, 13, "kek", -8) + kristaly(482, 300, 36, 12, "rozsa", 8) + kristaly(300, 300, 24, 9, "turkiz", -20) + kristaly(498, 300, 22, 8, "lila", 22)
        g += csokor(400, 334, 84, ("lila", "kek", "rozsa"), folt=False) + tocsa(470, 346, 26) + cseppko_lent(318, 340, 30, 10) + cseppko_lent(488, 338, 22, 8)
        g += kristaly(334, 338, 24, 9, "kek", -12) + kristaly(456, 336, 20, 8, "rozsa", 14)
        if allapot == "viragos":   # minden pálya csillagos: arany kristályok a perem két oldalán
            g += csokor(278, 338, 30, ("arany", "rozsa"), folt=False) + csokor(522, 338, 30, ("arany", "kek"), folt=False)
    return f"<g {ATVALT}>{g}</g>"


TEREM_DOBOZ = (420, 200, 760, 560)   # játék-egység: x, y, w, h (helyek.js doboz: osztva 1600-zal / 900-zal)


# ── a térkép: a bejárat (KINT: a falu technikája, firka-szűrővel, mint a mai barlang) ──
VILAG_DOBOZ = (1400, 362, 180, 336)   # a barlangszáj + az út le a Dallam-tér mellé (helyek.js doboz)
FIRKA = '<filter id="firka" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="1" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter>'


def vilag_barlang(allapot):
    nyitva = allapot != "epul"
    o = ""
    if nyitva:   # az út: a barlangszájtól le, a Dallam-tér jobb széle mellett
        ut = "M1488,452 C1500,488 1540,520 1544,566 C1548,612 1530,650 1500,684"
        o += (f'<path d="{ut}" fill="none" stroke="#d9bf94" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" filter="url(#firka)"/>'
              f'<path d="{ut}" fill="none" stroke="#f5e6c6" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>')
        o += (f'<g filter="url(#firka)" stroke="#5a4a7a" stroke-width="1.6" stroke-linejoin="round">'
              '<path d="M1462,452 Q1488,446 1514,452 L1520,462 Q1488,470 1458,462 Z" fill="#cfc6de"/></g>')   # a sziklaperem a száj előtt
    o += ('<g filter="url(#firka)" stroke="#5a4a7a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">'
          '<path d="M1432,450 Q1428,420 1454,398 Q1482,376 1510,390 Q1536,398 1546,428 Q1548,450 1432,450 Z" fill="#cfc6de"/>'
          f'<path d="M1466,450 Q1464,410 1488,406 Q1512,410 1510,450 Z" fill="{"url(#szaj)" if nyitva else "#3c2a50"}"/>'
          '<path d="M1440,424 q10,-6 18,0 M1518,410 q8,-4 14,2 M1532,420 q-6,10 -2,20" stroke="#a79fc0" stroke-width="1.4" fill="none"/>'
          '<path d="M1448,398 l10,-2 l8,2 M1528,400 l-8,-2" stroke="#7fae6a" stroke-width="2" fill="none"/></g>'
          '<path d="M1478.1,394 Q1473.8,397.9 1467.5,401.1 Q1460.1,401.1 1453.1,399.8 Q1448.6,397 1446.6,393.6 Q1449.7,389.8 1455.1,386.7 Q1463.9,386.7 1472.3,387.9 Q1476.5,390.7 1478.1,394 Z" fill="#fff" opacity=".25" stroke="none"/>'
          '<g filter="url(#firka)" stroke="#5a4a7a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"><path d="M1424,450 q4,-8 10,-4 q4,-8 12,-2" fill="#8cc47f"/><path d="M1538,450 q6,-10 14,-4" fill="#9fd19a"/></g>')
    if nyitva:
        o += f'<ellipse cx="1488" cy="436" rx="30" ry="24" fill="url(#szajfeny)">{lukt(0, 2.8)}</ellipse>'
    # a kristályok a száj előtt (a mai barlang-kristaly rajza); nyitva lüktetnek
    kr = [("M1472.8,450 l0.8,-11.2 l2.4,-4.8 l2.4,4.8 l0.8,11.2 Z", "#b9a6f0"), ("M1479.6,450 l1.1,-16.8 l3.3,-7.2 l3.3,7.2 l1.1,16.8 Z", "#9ec9f2"),
          ("M1490.4,450 l0.9,-12.6 l2.7,-5.4 l2.7,5.4 l0.9,12.6 Z", "#c9a8e6"), ("M1498.2,450 l0.7,-8.4 l2.1,-3.6 l2.1,3.6 l0.7,8.4 Z", "#9ec9f2")]
    for i, (p, sz) in enumerate(kr):
        a = lukt(i * .6, 2.6) if nyitva else ""
        o += f'<path d="{p}" fill="{sz}" stroke="#6a5f9a" stroke-width=".9">{a}</path>'
    o += '<path transform="translate(1484,428) scale(0.9)" d="M0,-5 L1.2,-1.2 L5,0 L1.2,1.2 L0,5 L-1.2,1.2 L-5,0 L-1.2,-1.2Z" fill="#fff6c2" stroke="none"/>'
    if allapot == "viragos":
        for x, y, s, k in [(1452, 412, .8, 0), (1530, 418, .7, 1.1), (1500, 388, .6, 2)]:
            o += (f'<path transform="translate({x},{y}) scale({s})" d="M0,-5 L1.2,-1.2 L5,0 L1.2,1.2 L0,5 L-1.2,1.2 L-5,0 L-1.2,-1.2Z" fill="#fff6c2">{lukt(k, 2.2)}</path>')
    d = FIRKA + ('<radialGradient id="szaj" cx=".5" cy=".75" r=".75"><stop offset="0" stop-color="#fdf6ff"/><stop offset=".5" stop-color="#c3aef0"/><stop offset="1" stop-color="#8a72c4"/></radialGradient>'
                 '<radialGradient id="szajfeny"><stop offset="0" stop-color="#e9dcff" stop-opacity=".8"/><stop offset="1" stop-color="#b79cf0" stop-opacity="0"/></radialGradient>' if nyitva else "")
    return o, d


def main():
    mappa = os.path.join(GYOKER, "kepek", "barlang")
    os.makedirs(mappa, exist_ok=True)
    D = defs()
    for nev, fv in [("eg", reteg_eg), ("tavoli", reteg_tavoli), ("kozep", reteg_kozep), ("eloter", reteg_eloter), ("mozgo", reteg_mozgo)]:
        svg_fajl(os.path.join(mappa, nev + ".svg"), KIFESTVE, fv(), "barlang/" + nev, D)
    for a in ["kopar", "berendezett", "viragos"]:
        svg_fajl(os.path.join(mappa, "terem-" + a + ".svg"), TEREM_DOBOZ, terem(a), "barlang/terem-" + a, D)
    for a in ["epul", "kesz", "viragos"]:
        o, d = vilag_barlang(a)
        svg_fajl(os.path.join(GYOKER, "kepek", "vilag", "barlang-" + a + ".svg"), VILAG_DOBOZ, o, "vilag/barlang-" + a, d)
    print("kész: kepek/barlang/ (5 réteg + 3 terem), kepek/vilag/barlang-epul|kesz|viragos")
    print("helyek.js doboz — terem: [%.4f, %.4f, %.4f, %.4f] · térkép: [%.4f, %.4f, %.4f, %.4f]" % (
        TEREM_DOBOZ[0] / 1600, TEREM_DOBOZ[1] / 900, TEREM_DOBOZ[2] / 1600, TEREM_DOBOZ[3] / 900,
        VILAG_DOBOZ[0] / 1600, VILAG_DOBOZ[1] / 900, VILAG_DOBOZ[2] / 1600, VILAG_DOBOZ[3] / 900))


if __name__ == "__main__":
    main()
