# A Képcsarnok rajztervének építője: python utca-rajzok/kastely-kep-rajzterv-epit.py
# Közös fejléc: kastely-lap.html · defs: kastely-kep-lap.html, kastely-bal-lap.html · törzs: kastely-kep-rajzterv-lap.html
# A kastely-kep.js és a kastely-kep-targyak.js saját dobozban fut (KEPCS), mert néhány neve (ful, kez, ablak) a régi rajzokban is létezik.
import os, re
H = os.path.dirname(os.path.abspath(__file__)); M = os.path.dirname(H)
def be(n): return open(os.path.join(H, n), encoding='utf-8').read()
lap, bal, kep = be('kastely-lap.html'), be('kastely-bal-lap.html'), be('kastely-kep-lap.html')
stilus = re.search(r'<style>(.*?)</style>', lap, re.S).group(1) + re.search(r'/\*STILUS\*/(.*?)</style>', kep, re.S).group(1)
defs = re.search(r'<defs id="kozos">(.*?)</defs>', lap, re.S).group(1)
defs = re.sub(r'<g id="kz(Taj|HegyUj)">.*?</g>\n', '', defs, flags=re.S).replace('<!--UNI-->', be('kastely-uni.txt'))
defs += '<g id="kzUniF"><use href="#kzUni"/></g>' + ''.join(re.search(r'<!--DEFS-->(.*?)</defs>', x, re.S).group(1) for x in (kep, bal))
t = be('kastely-kep-rajzterv-lap.html').replace('/*STILUS*/', stilus).replace('<!--DEFS-->', defs)
kozos = ''.join(be('kastely-%s.js' % n) for n in ('rajz', 'kint', 'targyak', 'csarnok', 'bal', 'bal-targyak'))
doboz = 'var KEPCS = (function () {\n' + be('kastely-kep.js') + be('kastely-kep-targyak.js') + '\nreturn { FALAK: FALAK, KT: KT, DT: DT, targyKep: targyKep, kepszeles: kepszeles, diszterem: diszterem, vendegkep: vendegkep, tortakep: tortakep };\n})();\n'
t = t.replace('/*RAJZ*/', kozos + doboz)
open(os.path.join(M, 'kastely-kepcsarnok-rajzterv.html'), 'w', encoding='utf-8', newline='\n').write(t)
print('kesz', len(t))
