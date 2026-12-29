# cloud.py cams.json keys.json "x0 x1 y0 y1 z0 z1 axis" … : where the shared spots inside a box really are, along one axis (peaks of a histogram): the true place of a wall, a cabinet front, a counter
import sys,json,math,numpy as np
from geo import *
from aim import R3
C0={c['p']:c for c in json.load(open(sys.argv[1]))['cams']}
def cam(p): c=C0[p];w,ht=c['w'],c['ht'];return Cam.raw(np.array([c['x'],c['y'],c['z']]),R3(math.radians(c['h']),math.radians(c.get('t',0)),math.radians(c.get('r2',0))),c['l']*max(w,ht),w,ht,c.get('cx',.5)*w,c['cy']*ht,c['f'])
X=[];E=[]
for q,M in json.load(open(sys.argv[2])).items():
    a,b=q.split('-');ca,cb=cam(a),cam(b);M=np.array([m[:4] for m in M],float);da=np.c_[(M[:,0]-ca.cx)/ca.fl,(M[:,1]-ca.cy)/ca.fl,np.ones(len(M))]@ca.R;db=np.c_[(M[:,2]-cb.cx)/cb.fl,(M[:,3]-cb.cy)/cb.fl,np.ones(len(M))]@cb.R;da/=np.linalg.norm(da,axis=1,keepdims=True);db/=np.linalg.norm(db,axis=1,keepdims=True);w=cb.E-ca.E;c=(da*db).sum(1);d=1-c*c;s=((da@w)-c*(db@w))/d;t=(c*(da@w)-(db@w))/d;P=(ca.E+da*s[:,None]+cb.E+db*t[:,None])/2;g=np.linalg.norm(ca.E+da*s[:,None]-cb.E-db*t[:,None],axis=1)/np.maximum(np.minimum(s,t),.5);k=(d>math.sin(math.radians(4))**2)&(g<.0025)&(s>0)&(t>0);X.append(P[k]);E+=[q]*int(k.sum())
X=np.vstack(X);np.save('cloud.npy',X);print(len(X),'solid points')
for s in sys.argv[3:]:
    *b,ax=s.split();b=list(map(float,b));k=(X[:,0]>b[0])&(X[:,0]<b[1])&(X[:,1]>b[2])&(X[:,1]<b[3])&(X[:,2]>b[4])&(X[:,2]<b[5]);v=X[k]['xyz'.index(ax)] if 0 else X[k][:,'xyz'.index(ax)]
    if len(v)<5: print(s,'few',len(v));continue
    h,e=np.histogram(v,np.arange(v.min()-.1,v.max()+.15,.05));h2=np.convolve(h,[1,1,1],'same');pk=[i for i in range(len(h2)) if h2[i]>=max(4,.06*h2.max()) and h2[i]==h2[max(0,i-4):i+5].max()];print(s,len(v),'|',' '.join(f"{np.median(v[(v>e[i]-.08)&(v<e[i+1]+.08)]):.2f}({h2[i]})" for i in pk))
