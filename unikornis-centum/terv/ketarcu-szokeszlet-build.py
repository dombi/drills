#!/usr/bin/env python3
"""Kétarcú kristály szókészlet: ellenőrzés + átnéző lap.
python terv/ketarcu-szokeszlet-build.py  →  terv/ketarcu-kristaly-szokeszlet.html"""
import html, json, os, re, sys
sys.stdout.reconfigure(encoding="utf-8")
IDE = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(IDE, "..", "src", "szavak-ketarcu.js"), encoding="utf-8").read()
t = t[t.index("var KETARCU_SOROK = ") + 20:]
t = t[:t.index("\n];") + 2]
SZAVAK = json.loads(re.sub(r"/\*.*?\*/", "", t, flags=re.S))
FELRE = "terem szám fogoly verem szeg szél dob szemben szamár".split()
RAJZ = "fül egér nyelv toll levél körte korona vár ég szem".split()
MGH = "aáeéiíoóöőuúüű"
hiba = []
def baj(szo, mi): hiba.append(f"{szo}: {mi}")
def nevelo_jo(mondat, szo):
    m = re.search(r"\b(az?) ___", mondat, re.I)
    return not m or (m.group(1).lower() == "az") == (szo[0] in MGH)
lattam = set()
for s in SZAVAK:
    w, fok, fajta, cs, a1, a2 = s[:6]
    cs3 = s[6] if len(s) > 6 else cs
    if w in lattam: baj(w, "kétszer szerepel")
    lattam.add(w)
    if w in FELRE: baj(w, "a felvételi gyakorlónak félretett szó")
    if fok not in (1, 2) or fajta not in ("rokon", "idegen", ""): baj(w, "fok/fajta")
    if len(set(cs + cs3 + [w])) != len(set(cs + cs3)) + 1 or len(cs) != 2 or len(cs3) != 2: baj(w, "csali")
    vegso = {"a": "á", "e": "é"}.get(w[-1])   # körte → körtét, egér → eger-, tűz → tüz-, ősz → őssz-
    rovid = {"é": "e", "ű": "ü"}.get(w[-2], w[-2])
    to = re.compile("^(" + "|".join([w, w[:-2] + rovid + w[-1]] + ([w[:-1] + vegso] if vegso else []) + (["őssz"] if w == "ősz" else [])) + ")")
    peldak = a1[3:] + a2[3:]
    if len(a1) != 6 or len(a2) != 6 or len(set(peldak)) != 6: baj(w, "nem 3+3 különböző példamondat")
    for i, a in enumerate((a1, a2)):
        jel, seg, f3 = a[:3]
        for x in (jel, seg):
            if re.search(r"\b" + w, x): baj(w, f"a jelentésben benne van a szó: {x}")
            for c in cs:
                if re.search(r"\b" + c + r"\b", x) and (w, c) != ("ég", "tűz"): baj(w, f"a jelentésben benne van a csali: {x}")
        if f3.count("___") != 1: baj(w, "F3: nem egy hiány")
        if re.search(r"\b" + w + r"\b", f3): baj(w, "F3: a szó kint van a mondatban")
        for c in (w, cs3[i]):
            if not nevelo_jo(f3, c): baj(w, f"F3 névelő: {f3} ← {c}")
        for p in a[3:]:
            k = re.findall(r"\*(.+?)\*", p)
            if not k: baj(w, f"nincs kiemelt szó: {p}")
            for x in k:
                if not to.match(x.lower()): baj(w, f"rossz kiemelés: {p}")
            if len(p) > 62: baj(w, f"hosszú ({len(p)}): {p}")
            if p.replace("*", "") == f3.replace("___", w): baj(w, f"F1 és F3 mondata ugyanaz: {p}")
print(len(SZAVAK), "szó ·", sum(s[1] == 1 for s in SZAVAK), "az 1. fokon ·", sum(s[1] == 2 for s in SZAVAK), "a 2. fokon ·", len(hiba), "hiba")
print("\n".join(hiba))

e = html.escape
kiemel = lambda p: re.sub(r"\*(.+?)\*", r"<b>\1</b>", e(p))
def kartya(n, s):
    w, fok, fajta, cs, a1, a2 = s[:6]
    cs3 = s[6] if len(s) > 6 else cs
    def arc(a, o, i):
        f3 = e(a[2]).replace("___", f"<i>{e(w)}</i>")
        f3c = e(a[2]).replace("___", f"<s>{e(cs3[i])}</s>")
        return (f'<div class="arc {o}"><h3>{e(a[0])}</h3><p class="seg">{e(a[1])}</p><ul>'
                + "".join(f"<li>{kiemel(p)}</li>" for p in a[3:])
                + f'</ul><p class="f3">{f3}<br><span>csali: {f3c}</span></p></div>')
    cimke = {"rokon": "rokon jelentések", "idegen": "csak a hangzás közös", "": "nem egyértelmű, F5-be nem kerül"}[fajta]
    return (f'<section><h2><small>{n}.</small> {e(w)} <em>{cimke}{" · van hozzá rajz" if w in RAJZ else ""}</em></h2>'
            f'<div class="ket">{arc(a1, "a", 0)}{arc(a2, "b", 1)}</div>'
            f'<p class="cs">Válaszok a két jelentésnél: <b>{e(w)}</b> · {e(cs[0])} · {e(cs[1])}</p></section>')
CSS = """body{margin:0;background:#fffaf3;color:#4a3f5c;font:17px/1.45 Fredoka,"Segoe UI",sans-serif}main{max-width:900px;margin:auto;padding:24px 16px 60px}
h1{font-size:28px;margin:0 0 8px}.be{background:#fff;border-radius:16px;padding:14px 20px;border:1px solid #eadff2}.be li{margin:4px 0}
.fok{margin:34px 0 10px;font-size:22px}section{background:#fff;border:1px solid #eadff2;border-radius:16px;padding:12px 16px;margin:12px 0;break-inside:avoid}
h2{margin:0 0 8px;font-size:23px}h2 small{color:#a597b5;font-size:15px}h2 em{font-style:normal;font-size:14px;color:#7d6f8f;margin-left:8px}
.ket{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media(max-width:640px){.ket{grid-template-columns:1fr}}
.arc{border-radius:12px;padding:10px 14px}.a{background:#f0e9ff}.b{background:#ffe9f1}h3{margin:0;font-size:17px}.seg{margin:0;color:#75678a;font-size:15px}
ul{margin:8px 0;padding-left:18px}.f3{margin:8px 0 0;padding-top:8px;border-top:1px dashed #cdbfe0;font-size:16px}.f3 i{font-style:normal;font-weight:700;text-decoration:underline}
.f3 span{color:#75678a;font-size:15px}.f3 s{text-decoration:none;font-weight:600}.cs{margin:8px 0 0;font-size:15px}"""
out = f"""<!DOCTYPE html><html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kétarcú kristály: az első 40 szó</title><style>{CSS}</style></head><body><main>
<h1>💎 Kétarcú kristály: az első 40 szó</h1><div class="be"><p>Minden szónak két arca van: lila és rózsaszín. Így lesz belőlük feladat:</p><ul>
<li><b>A másik arc:</b> a nagy lapon az egyik arc egyik mondata áll. A válaszok közül kettő ugyanezt az arcot mutatja, a jó a másikat. Mindkét irányban megy.</li>
<li><b>Két jelentés, egy szó:</b> a lapok félkövér sora a két jelentés, alatta a kis segítő mondat.</li>
<li><b>Közös hiány:</b> a szaggatott vonal alatti két mondat, ugyanaz a szó hiányzik mindkettőből. A csali csak a saját mondatába illik.</li></ul></div>
<h2 class="fok">1. fok: kézzelfogható, rokon jelentések</h2>{"".join(kartya(n, s) for n, s in enumerate(SZAVAK, 1) if s[1] == 1)}
<h2 class="fok">2. fok: főleg olyan szavak, ahol csak a hangzás közös</h2>{"".join(kartya(n, s) for n, s in enumerate(SZAVAK, 1) if s[1] == 2)}
</main></body></html>"""
open(os.path.join(IDE, "ketarcu-kristaly-szokeszlet.html"), "w", encoding="utf-8", newline="\n").write(out)
sys.exit(1 if hiba else 0)
