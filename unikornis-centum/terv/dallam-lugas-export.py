# -*- coding: utf-8 -*-
# 🔔 Csengős lugas a Dallam-téren — a kinti tárgy 3 állapota (kopar / berendezett / viragos), a tér vonalával
# (a kozelkep-export.py mintájára: #5a4a7a körvonal, firka-szűrő, pasztell). Koordináták a 1600×900-as közelkép rendszerében.
# Hely: a Harangjátékos ház mögött jobbra, a pódium fölött (helyek.js HELYEK["dallam-ter"] lugas). Futtatás: py terv/dallam-lugas-export.py
import io, os

MAPPA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "kepek", "dallam-ter")
VB = (1360, 386, 150, 172)          # a kép doboza (x, y, w, h) — a helyek.js doboz-a ebből számolt arány
X0, Y0 = 1432, 548                  # a lugas talppontja
FIRKA = ('<filter id="firka" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" '
         'numOctaves="1" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter>')

def csengo(x, y, k=1.0, c="#f2c14e"):
    return ('<g transform="translate(%g,%g) scale(%g)"><path d="M0,-11 V-7" stroke-width="1.1"/>'
            '<path d="M-6,4 Q-6,-6 0,-7 Q6,-6 6,4 Z" fill="%s" stroke-width="1.6"/>'
            '<circle cx="0" cy="5.5" r="1.8" fill="#c99a2e" stroke="none"/></g>') % (x, y, k, c)

def furt(x, y, h=16):
    return ('<path d="M%g,%g Q%g,%g %g,%g Q%g,%g %g,%g Z" fill="#c9a8e6" stroke-width="1.3"/>'
            '<circle cx="%g" cy="%g" r="1.8" fill="#e2cdf5" stroke="none"/>') % (
        x - 5, y, x - 6, y + h * .6, x, y + h, x + 6, y + h * .6, x + 5, y, x - 1, y + h * .45)

def lugas(all_):
    s = '<g transform="translate(%d,%d) scale(.92)">' % (X0, Y0)
    s += '<ellipse cx="0" cy="3" rx="72" ry="9" fill="#3c2a50" opacity="0.13" stroke="none"/>'
    s += '<g filter="url(#firka)" stroke="#5a4a7a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'
    # két oszlop + az ív
    for ox in (-52, 52):
        s += '<path d="M%d,2 V-136 H%d V2 Z" fill="#c99a6a"/>' % (ox - 5, ox + 5)
        s += '<path d="M%d,-4 V-130" stroke="#e2bd8f" stroke-width="2" fill="none"/>' % (ox - 2)
    s += '<path d="M-64,-134 Q0,-182 64,-134" fill="none" stroke="#5a4a7a" stroke-width="9"/>'
    s += '<path d="M-64,-134 Q0,-182 64,-134" fill="none" stroke="#c99a6a" stroke-width="5.5"/>'
    # rudak (3 sor)
    rudak = (-118, -92, -66)
    if all_ != "kopar":
        for ry in rudak:
            s += '<path d="M-47,%d Q0,%d 47,%d" stroke="#8a6a4a" stroke-width="2.2" fill="none"/>' % (ry, ry + 2, ry)
    # lomb az íven (kopáron csak pár levél)
    pontok = [(-58, -140), (-42, -152), (-22, -160), (0, -162), (22, -160), (42, -152), (58, -140)]
    for i, (lx, ly) in enumerate(pontok):
        if all_ == "kopar" and i % 3:
            continue
        s += '<circle cx="%d" cy="%d" r="%d" fill="%s" stroke-width="1.4"/>' % (lx, ly, 8 + (i % 2) * 2, "#9cc98a" if i % 2 else "#a7d99a")
    # indák az oszlopokon
    if all_ != "kopar":
        for ox, sg in ((-52, 1), (52, -1)):
            s += '<path d="M%d,0 C%d,-30 %d,-60 %d,-90 S%d,-120 %d,-134" stroke="#6f9e5a" stroke-width="2" fill="none"/>' % (
                ox, ox + 10 * sg, ox - 10 * sg, ox, ox + 10 * sg, ox)
            for ly in (-24, -70, -112):
                s += '<ellipse cx="%d" cy="%d" rx="5.5" ry="3" fill="#9cc98a" stroke-width="1"/>' % (ox + 6 * sg, ly)
        for fx in (-30, 30) if all_ == "berendezett" else (-44, -16, 16, 44):
            s += furt(fx, -150)
    # a csengők: 3 sor × 4 (a virágoson mind arany, rajta szalag; a berendezetten két sor)
    if all_ != "kopar":
        sorok = rudak if all_ == "viragos" else rudak[:2]
        for r, ry in enumerate(sorok):
            for j, cx in enumerate((-33, -11, 11, 33)):
                c = "#f2c14e" if (all_ == "viragos" or r == 0) else "#9fd4f5"
                s += csengo(cx, ry + 13, 1.05, c)
    if all_ == "viragos":
        s += '<path d="M-50,-79 Q0,-74 50,-79" stroke="#f17ea6" stroke-width="3.2" fill="none"/>'
        s += '<path d="M-52,-79 q-9,-8 -12,0 q3,8 12,0 Z" fill="#f17ea6" stroke-width="1.2"/>'
        for vx in (-70, -62, 62, 70):
            s += '<path d="M%d,2 v-7" stroke="#6f9e5a" stroke-width="1.6"/><circle cx="%d" cy="-8" r="3.4" fill="%s" stroke-width="1"/>' % (
                vx, vx, "#f6a5c0" if vx < 0 else "#fce49a")
    s += '</g>'
    if all_ == "viragos":   # csillanás + hangjegy (élő)
        for (cx, cy, b) in ((-36, -128, 0), (30, -100, 1.2), (0, -170, .6)):
            s += ('<path d="M%g,%g l2,5 l5,2 l-5,2 l-2,5 l-2,-5 l-5,-2 l5,-2 Z" fill="#fff6c2" stroke="none">'
                  '<animate attributeName="opacity" values=".2;1;.2" dur="2.2s" begin="%gs" repeatCount="indefinite"/></path>') % (cx, cy - 9, b)
    return s + '</g>'

for all_ in ("kopar", "berendezett", "viragos"):
    fej = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="%d %d %d %d" width="%d" height="%d">\n'
           '<!-- Thinking horses · dallam-ter/lugas-%s · terv/dallam-lugas-export.py (2026-12-13); koordináták a 1600×900-as közelkép rendszerében -->\n'
           '<defs>%s</defs>\n') % (VB + (VB[2], VB[3], all_, FIRKA))
    io.open(os.path.join(MAPPA, "lugas-%s.svg" % all_), "w", encoding="utf-8", newline="\n").write(fej + lugas(all_) + "\n</svg>\n")
print("doboz:", [round(VB[0] / 1600, 4), round(VB[1] / 900, 4), round(VB[2] / 1600, 4), round(VB[3] / 900, 4)])
