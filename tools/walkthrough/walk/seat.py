# seat.py key marks.txt plan.json photo [names to leave out] : one camera alone, from corners whose places are known. Tries every heading and a wide range of lenses.
import sys,json,math,cv2,numpy as np
from scipy.optimize import least_squares
from aim import R3
key,mf,pl,p=sys.argv[1:5];skip=set(sys.argv[5].split(',')) if len(sys.argv)>5 else set();J=json.load(open(pl));V=J['plan'];HTp=1066;W=1600;P=[]
for l in open(mf):
    if l[0]=='#' or not l.strip(): continue
    n,x,y,z,*o=l.split()
    for q in o:
        a,b=q.split(':')
        if a==p and n not in skip and all(v=='0' or d+v in V for d,v in zip('xyz',(x,y,z))): P.append((n,[0. if v=='0' else V[d+v] for d,v in zip('xyz',(x,y,z))],*map(float,b.split(','))))
X=np.array([q[1] for q in P]);U=np.array([q[2:] for q in P]);A=json.load(open('angles.json'))[p]
def px(v): R=R3(*np.radians(v[3:6]));d=(X-v[:3])@R.T;w=np.maximum(d[:,2],.05);f=v[6]*W;return np.c_[W/2+f*d[:,0]/w,v[7]*HTp+f*d[:,1]/w]
S0=np.array([40,40,1.2,400,1.2,1.,1.,.02]);best=[]
for h in range(0,360,12):
    for f in (.36,.46,.6):
        v0=np.array([X[:,0].mean()-8*math.sin(math.radians(h)),X[:,1].mean()+8*math.cos(math.radians(h)),4.3,h,A['t'],A['r2'],f,.488]);g=lambda v:np.r_[2*np.arctan((px(v)-U).ravel()/6)*3,(v-v0)/S0]
        o=least_squares(g,v0,x_scale=[3,3,.3,8,.5,.5,.05,.02],max_nfev=60);e=np.hypot(*(px(o.x)-U).T);best.append((round(float(np.median(e)),1),int((e<8).sum()),o.x,e))
best.sort(key=lambda b:(-b[1],b[0]));print(p,'lines said turn',round(A['h'],1),'lens',round(A['l'],3))
for m,n,v,e in best[:3]: print(f'{n}/{len(P)} fit, median {m}px','at',v[:3].round(2),'turn',round(v[3]%360,2),'tilt',v[4:6].round(2),'lens',round(v[6],3),'mid',round(v[7],3),{q[0]:int(r) for q,r in zip(P,e) if r>4})
