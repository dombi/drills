# A Képcsarnok stílusmintájának építője: %LOCALAPPDATA%\Python\bin\python.exe utca-rajzok/kastely-kep-epit.py
# Közös fejléc (stílus, defs): kastely-lap.html · rajz: kastely-rajz.js, kastely-bal.js · törzs: kastely-kep-lap.html
import os, re
H = os.path.dirname(os.path.abspath(__file__)); M = os.path.dirname(H)
def be(n): return open(os.path.join(H, n), encoding='utf-8').read()
lap = be('kastely-lap.html')
stilus = re.search(r'<style>(.*?)</style>', lap, re.S).group(1)
defs = re.search(r'<defs id="kozos">(.*?)</defs>', lap, re.S).group(1)
defs = re.sub(r'<g id="kz(Taj|HegyUj)">.*?</g>\n', '', defs, flags=re.S).replace('<!--UNI-->', be('kastely-uni.txt'))
t = be('kastely-kep-lap.html').replace('/*STILUS*/', stilus).replace('<!--DEFS-->', defs)
t = t.replace('/*RAJZ*/', be('kastely-rajz.js') + be('kastely-bal.js') + be('kastely-kep.js'))
open(os.path.join(M, 'kastely-kepcsarnok-stilusminta.html'), 'w', encoding='utf-8', newline='\n').write(t)
print('kesz', len(t))
