# A Kincstár rajztervének építője: python utca-rajzok/kastely-kin-rajzterv-epit.py [próbalap útvonala]
# Közös fejléc: kastely-lap.html · defs: kastely-kep-lap.html, kastely-bal-lap.html, kastely-kep-rajzterv-lap.html, kastely-kin-lap.html · törzs: kastely-kin-rajzterv-lap.html
# A rajz saját dobozban fut (KINCS), mert a kastély régebbi rajzaiban is vannak ugyanilyen nevek.
import os, re, sys
H = os.path.dirname(os.path.abspath(__file__)); M = os.path.dirname(H)
def be(n): return open(os.path.join(H, n), encoding='utf-8').read()
lap, bal, kep, kkr, kin = (be('kastely-%s.html' % n) for n in ('lap', 'bal-lap', 'kep-lap', 'kep-rajzterv-lap', 'kin-lap'))
stilus = re.search(r'<style>(.*?)</style>', lap, re.S).group(1) + re.search(r'/\*STILUS\*/(.*?)</style>', kkr, re.S).group(1)
defs = re.search(r'<defs id="kozos">(.*?)</defs>', lap, re.S).group(1)
defs = re.sub(r'<g id="kz(Taj|HegyUj)">.*?</g>\n', '', defs, flags=re.S).replace('<!--UNI-->', be('kastely-uni.txt'))
defs += '<g id="kzUniF"><use href="#kzUni"/></g>' + ''.join(re.search(r'<!--DEFS-->(.*?)</defs>', x, re.S).group(1) for x in (kep, bal, kkr, kin))
latott = set()
def egyszer(m):                                                  # ugyanaz az azonosító csak egyszer maradjon
    if m.group(2) in latott: return ''
    latott.add(m.group(2)); return m.group(0)
defs = re.sub(r'<(linearGradient|radialGradient|filter|clipPath) id="([^"]+)".*?</\1>', egyszer, defs, flags=re.S)
t = be('kastely-kin-rajzterv-lap.html').replace('/*STILUS*/', stilus).replace('<!--DEFS-->', defs)
kozos = ''.join(be('kastely-%s.js' % n) for n in ('rajz', 'kint', 'targyak', 'csarnok', 'bal', 'bal-targyak'))
doboz = 'var KINCS = (function () {\n' + '\n'.join(be('kastely-%s.js' % n) for n in ('kep', 'kep-targyak', 'kin', 'kin-targyak', 'kin-muhely')) + '\nreturn { FALAK: FALAK, KIT: KIT, KIM: KIM, kinTargy: kinTargy, forgoLo: forgoLo, kincsszeles: kincsszeles, muhely: muhely };\n})();\n'
t = t.replace('/*RAJZ*/', kozos + doboz)
ki = sys.argv[1] if len(sys.argv) > 1 else os.path.join(M, 'kastely-kincstar-rajzterv.html')
open(ki, 'w', encoding='utf-8', newline='\n').write(t)
print('kesz', len(t))
