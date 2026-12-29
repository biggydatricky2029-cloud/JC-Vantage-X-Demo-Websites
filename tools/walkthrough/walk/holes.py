# holes.py key : from every indoor stop and all along the walks, any line of sight that gets outdoors without passing a window is a gap in the model
import sys,json,math,collections
from geo import *
key=sys.argv[1];H=House(key,path=f'{key}.site.json');UP=np.array([f['z'] for f in H.H['floors']]);Q=H.Q.copy();Q[...,2]+=UP[H.F][:,None];two=(H.K==GLASS)|(H.K==DOOR);PO=H.H.get('porch');use=json.load(open(f'use-{key}.json'));L=json.load(open(f'legs-{key}.json'))
P=[(c['x'],c['y'],c['z']+UP[c['f']],c['f'],'at '+p) for p,c in H.cams.items()]
for g in L:
    a,b=g['leg'].split('>');h={k:v for k,v in use.get(g['leg'],{}).items() if k not in('use','see','all')};t=next((t for t in g['T'] if t['hint']==h),g['T'][0])
    for q in t['P'][1:-1:2]: P.append((q[0],q[1],q[2],int(q[2]>UP[-1]) if len(UP)>1 else 0,g['leg']))
out=collections.defaultdict(list);W=480
for x,y,z,f,nm in P:
    if PO and PO[0]<x<PO[2] and PO[1]<y<PO[3]+.3: continue
    for yaw in (0,90,180,270):
        for pit in (0,):
            c=Cam(x,y,z,math.radians(yaw),pit,.5,W,W);Z,I=paint(Q,H.N,two,c.E,c.R,c.fl,W,W,c.cx,c.cy);K=np.where(I>=0,H.K[np.maximum(I,0)],OUT);bad=(K==OUT)
            if not bad.any(): continue
            n,lab,st,ce=__import__('cv2').connectedComponentsWithStats(bad.astype(np.uint8),connectivity=8)
            for j in range(1,n):
                if st[j,4]<6: continue
                u,v=ce[j];r=np.array([(u-c.cx)/c.fl,(v-c.cy)/c.fl,1.])@c.R
                # where that line leaves the house: the last point still over one of its floors
                last=None
                for t in np.arange(.3,60,.1):
                    p=c.E+r*t
                    if any(q[0]==0 and q[1]-.3<=p[0]<=q[3]+.3 and q[2]-.3<=p[1]<=q[4]+.3 for q in H.H['floor'] if not(PO and q[5]=='#77594a')): last=p
                    else:
                        if last is not None: break
                top=UP[f]+H.H['floors'][f]['h']
                if r[2]>.05 and abs(np.hypot(*(r[:2]*(top-z)/r[2])))<40:
                    p=c.E+r*(top-z)/r[2]
                    if last is not None and last[2]>top-.2: out[('CEILING',*(p[:2]*2).round()/2)].append((nm,int(st[j,4]),(int(st[j,2]),int(st[j,3]))));continue
                if last is not None: out[tuple((last*2).round()/2)].append((nm,int(st[j,4]),(int(st[j,2]),int(st[j,3]))))
for k,v in sorted(out.items(),key=lambda t:-sum(q[1] for q in t[1]))[:30]: print('gap near',[q if isinstance(q,str) else float(q) for q in k],'seen',len(v),'times, biggest',max(v,key=lambda q:q[1]))
print(len(out),'gaps from',len(P),'places')
