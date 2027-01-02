# A Kincstár stílusmintájának építője: python utca-rajzok/kastely-kin-epit.py
# Közös fejléc (stílus, defs): kastely-lap.html · rajz: kastely-rajz.js, kastely-bal.js, kastely-kep.js, kastely-kep-targyak.js, kastely-bal-targyak.js (arnyek), kastely-kin.js · törzs: kastely-kin-lap.html
import os, re
H = os.path.dirname(os.path.abspath(__file__)); M = os.path.dirname(H)
def be(n): return open(os.path.join(H, n), encoding='utf-8').read()
lap = be('kastely-lap.html')
stilus = re.search(r'<style>(.*?)</style>', lap, re.S).group(1)
defs = re.search(r'<defs id="kozos">(.*?)</defs>', lap, re.S).group(1)
defs = re.sub(r'<g id="kz(Taj|HegyUj|Uni)">.*?</g>\n', '', defs, flags=re.S)
arny = re.search(r'^function arnyek\(.*$', be('kastely-bal-targyak.js'), re.M).group(0)
rr = '\n'.join(re.search(r'^function %s\(.*$' % n, be('kastely-kep-targyak.js'), re.M).group(0) for n in ('rr', 'gomb'))
t = be('kastely-kin-lap.html').replace('/*STILUS*/', stilus).replace('<!--DEFS-->', defs)
t = t.replace('/*RAJZ*/', '\n'.join([be('kastely-rajz.js'), be('kastely-bal.js'), be('kastely-kep.js'), arny, rr, be('kastely-kin.js'), be('kastely-kin-hang.js')]))
open(os.path.join(M, 'kastely-kincstar-stilusminta.html'), 'w', encoding='utf-8', newline='\n').write(t)
print('kesz', len(t))
