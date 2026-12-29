# pts.py cams.json [file] : where a point is, from two or more photos of it: lines like  "bar corner 12:1055,607 07:445,526". One photo and a height works too: "rug corner z=0 06:1193,815"; or a wall: "x=3.75"
import sys,json,math,numpy as np
from scipy.optimize import least_squares
from aim import R3
C={c['p']:c for c in json.load(open(sys.argv[1]))['cams']};S=1600
def ray(p,u,v): c=C[p];h=S*c['ht']/c['w'];d=np.array([(u-c['cx']*S)/(c['l']*S),(v-c['cy']*h)/(c['l']*S),1.])@R3(*map(math.radians,(c['h'],c['t'],c['r2'])));return np.array([c['x'],c['y'],c['z']]),d/np.linalg.norm(d)
def px(p,X): c=C[p];h=S*c['ht']/c['w'];d=R3(*map(math.radians,(c['h'],c['t'],c['r2'])))@(X-[c['x'],c['y'],c['z']]);w=max(d[2],.05);return np.array([c['cx']*S+c['l']*S*d[0]/w,c['cy']*h+c['l']*S*d[1]/w])
for l in (open(sys.argv[2]) if len(sys.argv)>2 else sys.stdin):
    if not l.strip() or l[0]=='#': continue
    T=l.split();N=[];O=[];K=None
    for t in T:
        if ':' in t and t.split(':')[0] in C: p,q=t.split(':');O.append((p,*map(float,q.split(','))))
        elif '=' in t: K=('xyz'.index(t[0]),float(t[2:]))
        else: N.append(t)
    if K:
        r=[]
        for p,u,v in O: E,d=ray(p,u,v);X=E+d*(K[1]-E[K[0]])/d[K[0]];r.append(f'{p} '+' '.join(f'{a:.2f}' for a in X))
        print(' '.join(N),'|',' ; '.join(r));continue
    A=np.zeros((3,3));b=np.zeros(3)
    for p,u,v in O: E,d=ray(p,u,v);M=np.eye(3)-np.outer(d,d);A+=M;b+=M@E
    X=np.linalg.solve(A+1e-9*np.eye(3),b);X=least_squares(lambda X:np.concatenate([px(p,X)-(u,v) for p,u,v in O]),X,loss='soft_l1',f_scale=4).x;print(' '.join(N),'|',X.round(2),'miss',{p:round(float(np.hypot(*(px(p,X)-(u,v)))),1) for p,u,v in O})
