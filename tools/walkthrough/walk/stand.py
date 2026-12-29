# stand.py key in.json out.json < marks : where a camera stood, from upright edges read off its photo. Its angle stays. Lines: photo X Y percent-across
import sys,json,math,numpy as np
from scipy.optimize import least_squares
key,src,out=sys.argv[1:4];J=json.load(open(src));C={c['p']:c for c in J['cams']};M={}
BX={}
for l in sys.stdin:
    w=l.split()
    if len(w)==6 and w[1]=='in': BX[w[0]]=tuple(map(float,w[2:]));continue
    if len(w)>=4: M.setdefault(w[0],[]).append(tuple(map(float,w[1:4])))
for p,m in M.items():
    c=C[p];h0=math.radians(c['h']);k=c['l']*max(c['w'],c['ht'])/c['w'];cx=c.get('cx',.5)
    def u(v,X,Y): h=h0+(math.radians(v[2]) if len(v)>2 else 0);dx,dy=X-c['x']-v[0],Y-c['y']-v[1];return 100*(cx+k*(math.cos(h)*dx+math.sin(h)*dy)/max(math.sin(h)*dx-math.cos(h)*dy,.2))
    f=lambda v:np.r_[[u(v,X,Y)-q for X,Y,q in m],np.array(v[:2])*.25,v[2]*4,*([max(0,BX[p][0]-c['x']-v[0])*30,max(0,c['x']+v[0]-BX[p][1])*30,max(0,BX[p][2]-c['y']-v[1])*30,max(0,c['y']+v[1]-BX[p][3])*30] if p in BX else [])];r=least_squares(f,[0,0,0],loss='soft_l1',f_scale=.5);print(p,'moved',r.x.round(2),'was off',[round(u((0,0,0),X,Y)-q,1) for X,Y,q in m],'now',[round(u(r.x,X,Y)-q,1) for X,Y,q in m]);c['x']=round(c['x']+float(r.x[0]),3);c['y']=round(c['y']+float(r.x[1]),3);c['h']=round(c['h']+float(r.x[2]),3)
json.dump(J,open(out,'w'),separators=(',',':'))
