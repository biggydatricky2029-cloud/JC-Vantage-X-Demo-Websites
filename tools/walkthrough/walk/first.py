# first.py folder rough.txt out.json : cameras from nothing. rough.txt has a line for each photo: its name and roughly which way it looks (0 is up the plan, 90 right), to the nearest 20 degrees or so.
# 1. each photo's straight lines give its exact angle and lens. 2. SIFT finds spots every pair shares. 3. with the angles known, where each camera stood follows from those spots, all at once.
import sys,json,math,cv2,itertools,numpy as np
from concurrent.futures import ProcessPoolExecutor,ThreadPoolExecutor
from scipy.optimize import least_squares
from aim import aim,R3
D,rough,out=sys.argv[1:4];W=1600;R0={l.split()[0]:float(l.split()[1]) for l in open(rough) if l.strip() and l[0]!='#'};K=list(R0)
def angle(a):
    p,h0,lens=a;cv2.setNumThreads(1);im=cv2.imread(f'{D}/{p}.webp');best=None
    for l in lens:
        for dh in (0,-9,9,-18,18):
            q=aim(im,h0+dh,0,0,l,start=7.,sl=.05,sc=.006)
            if not q: continue
            n=q['n'];s=q['miss']+.25*max(0,3-sorted(n)[0])-.0016*min(sum(n),120)+.002*abs(((q['h']-h0+180)%360)-180)
            if best is None or s<best[0]: best=(s,q)
    return p,best[1] if best else None
if __name__=='__main__':
    with ProcessPoolExecutor(4) as X: A=dict(X.map(angle,[(p,R0[p],(.42,.47,.52)) for p in K]))
    for p,q in A.items(): print(p,'turn',round(q['h'],2),'tilt',round(q['t'],2),'roll',round(q['r2'],2),'mid',round(q['cx'],3),round(q['cy'],3),'lens',round(q['l'],4),'±',round(q['sure'][5],3),'miss',round(q['miss'],2),q['n']) if q else print(p,'too few lines')
    json.dump({p:{k:(v if not hasattr(v,'item') else v.item()) for k,v in q.items()} for p,q in A.items() if q},open('angles.json','w'))
    g=[(q['l'],1/max(q['sure'][5],.004)**2) for q in A.values() if q and min(q['n'])>=4];print('lens',round(sum(a*b for a,b in g)/sum(b for _,b in g),4))
