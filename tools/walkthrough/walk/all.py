# all.py key : everything the browser needs for one home, from its list of furniture
import sys,json,os,time
from fit import *
from kinds import *
import make
t=time.time();key=sys.argv[1];H=House(key);G={};exec(open(f'spec-{key}.py').read(),{**globals()},G);R=json.load(open(f'fit-{key}.json'));things=[]
for nm,fx in G.get('FIX',{}).items():
    for i,v in fx.items(): R[nm][i]=v
WS=[(H.Q[i,0,:2],H.Q[i,1,:2],H.F[i]) for i in range(len(H.K)) if H.K[i]==WALL and H.Q[i,0,2]<.1 and H.Q[i,3,2]>5]
def inside(B,f):
    # nothing pokes through a wall: each side stops just short of the first one it would cross
    def hit(o,d,far):
        t=far
        for a,b,g in WS:
            if g!=f: continue
            e=b-a;den=d[0]*e[1]-d[1]*e[0]
            if abs(den)<1e-9: continue
            w=a-o;s=(w[0]*e[1]-w[1]*e[0])/den;u=(w[0]*d[1]-w[1]*d[0])/den
            if .02<s<t and -.01<=u<=1.01: t=s
        return t
    c0=np.mean([b[:2] for b in B],0);o=[]
    for x,y,w,d,z,h,a in B:
        if abs(a)>1: o.append([x,y,w,d,z,h,a]);continue
        e=[]
        # from the middle of the piece, so a part that has slipped right through still comes back
        for ax,s,half in((0,-1,x-w/2),(0,1,x+w/2),(1,-1,y-d/2),(1,1,y+d/2)):
            v=np.zeros(2);v[ax]=s;L=[]
            for k in(-.55,0,.55): p=c0.copy();p[1-ax]=np.clip((y+k*d/2) if ax==0 else (x+k*w/2),c0[1-ax]-3,c0[1-ax]+3);far=(half-p[ax])*s;L.append(p[ax]+s*(min(far,hit(p,v,far+.01)-.04) if far>0 else far))
            e.append(sorted(L)[1])
        x0,x1,y0,y1=e
        o.append([(x0+x1)/2,(y0+y1)/2,max(.06,x1-x0),max(.06,y1-y0),z,h,a])
    return o
for nm,f,fn,x0,st,v in G['T']:
    M={}
    for p,k in v.items(): kw=dict(box=k) if isinstance(k,tuple) else {a:b for a,b in k.items() if a!='look'};M[p]=out(key,p,**kw)[0]
    things.append((nm,inside(fn(*R[nm]),f),M))
# the same cloth in two photos, brought to one color: (photo, where to measure, where to apply, the other photo, where to measure there), all in percent
TN=[]
def tone_(p,b): im=cv2.imread(f'@REPO@/photos/@SITE@/{key}/{p}.webp').astype(np.float32);h,w=im.shape[:2];return np.median(np.log(np.maximum(im[int(h*b[1]/100):int(h*b[3]/100),int(w*b[0]/100):int(w*b[2]/100)].reshape(-1,3),6)),0)
for p,m1,ap,p2,m2 in G.get('SAME',[]):
    X,Y=np.meshgrid((np.arange(48)+.5)/.48,(np.arange(32)+.5)/.32);g=((X>ap[0])&(X<ap[2])&(Y>ap[1])&(Y<ap[3])).astype(np.float32);d=(tone_(p2,m2)-tone_(p,m1))*.8;print('same cloth',p,p2,d.round(2));TN.append((p,d,g))
np.savez_compressed(f'tones-{key}.npz',p=np.array([t[0] for t in TN]),d=np.array([t[1] for t in TN]),g=np.array([t[2] for t in TN]))
make.THIN|=G.get('THIN',set());make.SKIP=G.get('HULLSKIP',{});drop=set(json.load(open(f'drop-{key}.json')));T,cover=make.meshes(H,key,things,list(H.cams),drop);np.savez_compressed(f'cover-{key}.npz',**cover);print(round(time.time()-t,1),'s')

# the furniture as measured, for finding a way round it and for the model seen from above
J=H.H;HL=json.load(open(f'hull-{key}.json'));C={}
for *b,f,cs,nm,mc in HL: C[nm]=mc
keep=[b for i,b in enumerate(J['box']) if i not in drop and not b.get('new')];new=[]
for nm,B,mm in things:
    f=H.cams[next(iter(mm))]['f'];mc=C.get(nm,[140,150,158])
    for x,y,w,d,z,h,a in B: new.append({'f':f,'x':round(x,2),'y':round(y,2),'w':round(w,2),'d':round(d,2),'h':round(h,2),**({'z':round(z,2)} if z>.2 else {}),**({'a':round(a,1)} if a else {}),'c':'#%02x%02x%02x'%tuple(int(v) for v in mc[::-1]),'new':1,**({'thin':1} if nm in make.THIN else {})})
J2=dict(J);J2['box']=keep+new;json.dump(J2,open(f'{key}.site.json','w'),separators=(',',':'));print('model',len(keep),'fixed',len(new),'loose',os.path.getsize(f'{key}.site.json')//1024,'KB')
