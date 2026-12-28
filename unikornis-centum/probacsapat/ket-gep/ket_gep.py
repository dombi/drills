"""🧪 Két-gépes mentés-próba (2026-12-28): véletlen lépéssorok egy gyerekkel két gépen, és a végén megvan-e minden téglája.

    python unikornis-centum/probacsapat/ket-gep/ket_gep.py [--regi <commit>] [--db 100]      (≈ fél perc; kilépési kód 1 = tégla veszett el)

Mikor kell: ha a mentés, a belépés vagy a szinkron változik (MOD lent). A mentés-őr egy gépet néz, ez a kettő közti utat.
A játék VALÓDI forrásai futnak (MOD), a felhő utánzat (ket_gep.js): gépenkénti tár, várakozó írások, és az első pillanatkép net mellett is a
gép tárából jön, mint a Firestore-nál. Az óra látszólagos, ezért gyors, és ugyanaz a sorszám mindig ugyanazt a lépéssort adja.
Lépések: végigvitt pálya, félbehagyás, építés, közös tégla, bezárás, net ki-be, kilépés, testvér belépése. „Elavult tár”: a második gép
még a tégla bevezetése előtti állapotot őrzi. A „több” nem hiba: két gépen egyszerre ugyanazt a téglát tették be, ezt elengedjük.
Nem nézi: azt a pillanatot, amikor a lap épp a gép tárába írás közben záródik be (azonnal = 1), és a valódi Firebase-t.
"""
import argparse, http.server, json, os, re, shutil, subprocess, sys, tempfile, threading, time, urllib.parse

ITT = os.path.dirname(os.path.abspath(__file__)); UC = os.path.dirname(os.path.dirname(ITT))
sys.path.insert(0, os.path.join(UC, "probacsapat", "gepi"))
MOD = ["tegla.js", "csoda.js", "megf-naplo.js", "mentes.js", "firebase-config.js", "auth.js", "hatizsak.js", "db.js", "sync.js"]
RAJZ = ["felhoKepernyoFrissit", "belepoMutat", "belepoRejt", "renderFelhoAllapot", "sorenySzinAtir"]   # csak rajzolnak: itt üresek
EDGE = [r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe", r"C:\Program Files\Microsoft\Edge\Application\msedge.exe"]
ALAP = """
var LENYEK = { ragyogas: { nev: "Ragyogás" }, tuz: { nev: "Tűz" } }, LENY_SORREND = ["ragyogas", "tuz"], PP_PROBA = null, LAKAT = {}, FELULIR = { tegla: {} }, FELULIR_KULCS = "uc_felulir", UF_HELYEK = [];
function ppTar() { return P(); } function ppNyitva() { return true; } function ufAlak() { return "regi"; } function uniNev(p, k) { return LENYEK[k].nev; }
function esemenySorKuld() { return { db: 0, palya: 0 }; } function elnyelt(h, e) { HIBAK.push(h + ": " + (e && e.message || e)); } function elnyeltFelho(h, e) { HIBAK.push(h + ": " + (e && (e.message || e.code) || e)); }
function felulirFigyel() { FELHO.db.collection("groups").where("members", "array-contains", FELHO.uid).onSnapshot(function (snap) { csodaCsapat(snap.docs.map(function (d) { return { id: d.id, db: (d.data().members || []).length }; })); }); }
"""
VEGE = "\nbetolt(); felhoIndit();\nreturn function (__k) { return eval(__k); };"


def forras(commit=None):
    ki = []
    for m in MOD:
        if commit: s = subprocess.run(["git", "show", commit + ":unikornis-centum/src/" + m], cwd=UC, capture_output=True, check=True).stdout.decode("utf-8")
        else: s = open(os.path.join(UC, "src", m), encoding="utf-8").read()
        s = s.replace("\r\n", "\n")
        for f in RAJZ: s = re.sub(r"(^|\n)function " + f + r"\(([^)]*)\) \{", lambda k: k.group(1) + "function " + f + "(" + k.group(2) + ") { return;", s)
        ki.append(s)
    s = "\n".join(ki); regi = "var SDK_BETOLTVE = {};"
    if s.count(regi) != 1: raise RuntimeError("az SDK-töltő sora megváltozott (auth.js): igazítsd ide")
    return ALAP + s.replace(regi, 'var SDK_BETOLTVE = { "firebase-app-compat.js": 1, "firebase-auth-compat.js": 1, "firebase-firestore-compat.js": 1 };') + VEGE


def futas(kod, feladatok, mp):
    """Feladatonként egy háttér-Edge (legfeljebb három, hogy a gépet ne terhelje túl); csak a saját folyamatait állítja le."""
    exe = next(e for e in EDGE if os.path.exists(e)); mappa = tempfile.mkdtemp(prefix="uc-ketgep-"); ered, kesz, ps = {}, threading.Event(), []
    with open(os.path.join(mappa, "lap.html"), "w", encoding="utf-8", newline="\n") as f:
        f.write("<!doctype html><meta charset=utf-8><body><script>var KOD = " + json.dumps(kod).replace("</", "<\\/") + ";\n" + open(os.path.join(ITT, "ket_gep.js"), encoding="utf-8").read() + "</script>")

    class H(http.server.SimpleHTTPRequestHandler):
        def __init__(s, *a, **k): super().__init__(*a, directory=mappa, **k)
        def log_message(s, *a): pass
        def do_POST(s):
            d = json.loads(s.rfile.read(int(s.headers["Content-Length"]))); ered[d["i"]] = d["ki"]
            s.send_response(200); s.end_headers()
            if len(ered) == len(feladatok): kesz.set()
    sz = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H); threading.Thread(target=sz.serve_forever, daemon=True).start()
    try:
        for i, f in enumerate(feladatok):
            cim = "http://127.0.0.1:%d/lap.html#%s" % (sz.server_port, urllib.parse.quote(json.dumps({"korok": f, "i": i, "mp": mp})))
            ps.append(subprocess.Popen([exe, "--headless=new", "--user-data-dir=" + os.path.join(mappa, "edge-%d" % i), "--no-first-run", "--no-default-browser-check",
                                        "--mute-audio", "--disable-extensions", "--remote-debugging-port=0", "--edge-skip-compat-layer-relaunch", cim],
                                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL))
        kesz.wait(mp + 25)
    finally:
        for p in ps: subprocess.run(["taskkill", "/F", "/T", "/PID", str(p.pid)], capture_output=True)
        sz.shutdown(); time.sleep(.5); shutil.rmtree(mappa, ignore_errors=True)
    return ered


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--regi"); ap.add_argument("--db", type=int, default=100); a = ap.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")
    kod, F = {"uj": forras()}, [[], [], []]
    if a.regi: kod["regi"] = forras(a.regi)
    for k in kod:
        for i, (nev, o) in enumerate([("egy gép", {"egygep": 1}), ("két gép", {}), ("két gép, elavult tár", {"regi": 1})]):
            F[i].append({"nev": ("a mostani kód" if k == "uj" else a.regi) + ", " + nev, "kod": k, "o": o, "tol": 1, "db": a.db, "azonnal": 1})
    ered = futas(kod, F, 45); baj = len(ered) < 3
    if baj: print("✗ nem minden sorozat futott le")
    for i in sorted(ered):
        for nev, x in ered[i].items():
            rossz = x["kevesebb"] or x["hiba"] or x["jelzett"] or not x["jo"]
            if rossz and nev.startswith("a mostani"): baj = True
            print("%s %s: %s lépéssor, elveszett: %d, több: %d" % ("🔴" if rossz else "✅", nev, x["db"], x["kevesebb"], x["tobb"]))
            for p in (x["pelda"][:1] + x["hiba"][:1] + x["jelzett"][:1]) if rossz else []: print("     ", json.dumps(p, ensure_ascii=False)[:400])
    return 1 if baj else 0


if __name__ == "__main__": sys.exit(main())
