# Writes a home for stroll.js: its surfaces, the light and color map, the floor textures, and how each photo compares in brightness
import sys,json
from shade import *
key=sys.argv[1];S=Show(key).fill();H=S.H;UP=[f['z'] for f in H.H['floors']];M={'':0,'deck':4,**{n:i+1 for i,n in enumerate(S.conf['NAMES'])}};q=[];n=lambda v:int(round(float(v)*100))
SWS=[]
def SW(c):
    # a little square of one color at the foot of the map
    k=tuple(int(v) for v in c)
    if k not in SWS: SWS.append(k)
    i=SWS.index(k);return (2+(i%200)*5,S.img.shape[0]+2+(i//200)*5,2,2)
GL=set(np.load(f'atlas-{key}.npz')['glass'].tolist())
OWN=set(np.load(f'atlas-{key}.npz')['own'].tolist());PLAIN=set(np.load(f'atlas-{key}.npz')['plain'].tolist())
# built-ins drawn where no photo came close: s is what it is, fr the side its doors are on (L R T B, before any turning)
FACE={'lower':(1,2,3),'upper':(4,2,0),'island':(1,6,3),'panel':(6,6,3),'vanity':(1,2,3),'fridge':(7,8,8),'range':(9,8,10),'micro':(11,8,8),'dish':(12,8,8),'tile':(13,13,13),'stonetile':(18,18,18),'steel':(8,8,8),'guard':(15,8,8),'mirror':(16,8,8),'fridge2':(17,8,8),'stone':(0,0,3),'slab':(14,14,3),'sheer':(19,19,19),'flat':(21,0,0),'flatup':(22,0,0),'plank':(23,0,0),'pine':(24,24,0),'drape':(20,20,20)}
def style(i):
    b=H.H['box'][H.M[i]['i']];s=FACE.get(b.get('s'))
    if not s: return 0
    if H.N[i][2]>.5: return 0 if b.get('t')=='white' else 5 if s[2]==3 and S.conf.get('GRANITE') else s[2]
    if H.N[i][2]<-.5: return 0
    a=np.radians(b.get('a',0));u=np.array([np.cos(a),np.sin(a)]);v=np.array([-np.sin(a),np.cos(a)]);g=H.N[i][:2];d={'L':-u,'R':u,'T':-v,'B':v}[b.get('fr','L')];return s[0] if g@d>.9 else s[1]
KIND={WALL:0,FLOOR:1,CEIL:2,EDGE:0,GLASS:3,STEP:0,DOOR:4,BOX:5,OUT:6}
WL=[i for i in range(len(H.K)) if H.K[i]==WALL];ends={}
for i in WL:
    b=0
    for e,bit in ((0,2),(1,4)):
        c=H.Q[i,e,:2];hit=False
        for j in WL:
            if j==i or H.F[j]!=H.F[i] or abs(H.N[i]@H.N[j])>.94 or min(H.Q[i,2,2],H.Q[j,2,2])-max(H.Q[i,0,2],H.Q[j,0,2])<.4: continue
            a0,a1=H.Q[j,0,:2],H.Q[j,1,:2];d=a1-a0;t=np.clip(((c-a0)@d)/(d@d),0,1)
            if np.hypot(*(a0+d*t-c))<.12: hit=True;break
        b|=bit*hit
    ends[i]=b
light=lambda c:sum(int(c[j:j+2],16) for j in(1,3,5))>540
for i in range(len(H.K)):
    k=H.K[i]
    p=H.Q[i].copy();p[:,2]+=UP[H.F[i]];a=S.A[i] if k!=OUT else (0,0,0,0);base=(1 if H.Q[i,0,2]<.05 else 0)|ends[i] if k==WALL else int(k==GLASS and i in GL) if k==GLASS else int(H.M[i]['i'] in OWN) if k==BOX else 0 if k!=DOOR else int(i in PLAIN and light(H.H['doors'][H.M[i]['i']].get('c','#eeebe5')))
    g=[[n(v) for v in p[j]] for j in(0,1,3)];q+=[*g[0],*(g[1][j]-g[0][j] for j in range(3)),*(g[2][j]-g[0][j] for j in range(3)),*map(int,a),KIND[k],style(i) if k==BOX else M[S.mat[i]],int(H.F[i]),base]
import os
if os.path.exists(f'hull-{key}.json'):
    # solid insides for the loose furniture: [x, y, w, d, z, h, angle, floor, [b, g, r] of its top and sides]
    from shape import blocks
    PT=np.load(f'hull-{key}.npz');sx=sy=0;sh=0;PL=[]
    def put(i):
        global sx,sy,sh
        g=PT[str(i)];h,w=g.shape[:2]
        if sx+w+2>1024: sx=0;sy+=sh+2;sh=0
        r=(sx+1,S.img.shape[0]+sy+1,w,h);PL.append((r,g));sx+=w+2;sh=max(sh,h);return r
    for *b,f,cs,_nm,_mc in json.load(open(f'hull-{key}.json')):
        g=.14;b=[b[0],b[1],max(.1,b[2]-2*g),max(.1,b[3]-2*g),b[4]+.05,max(.1,b[5]-g-.05),b[6]];Q,N=blocks([b])
        for i in range(6):
            if i==5 and b[4]<.6: continue
            p=Q[i].copy();p[:,2]+=UP[f];q+=[*map(n,p[0]),*map(n,p[1]-p[0]),*map(n,p[3]-p[0]),*(put(cs[i]) if i<5 else put(cs[0])),7,0,f,0]
im=np.clip(S.img,0,255).astype(np.uint8);im=np.vstack([im,np.zeros((sy+sh+3,im.shape[1],3),np.uint8)])
for (x,y,w,h),g in PL: im[y-1:y+h+1,x-1:x+w+1]=cv2.copyMakeBorder(g,1,1,1,1,cv2.BORDER_REPLICATE)
for i,c in enumerate(SWS): x=2+(i%200)*5;y=S.img.shape[0]+2+(i//200)*5;im[y-2:y+3,x-2:x+3]=c
cv2.imwrite(f'bake/{key}/light.png',im)
from PIL import Image
Image.open(f'bake/{key}/light.png').save(f'bake/{key}/light.webp',quality=90,method=6)
W=512;L=[];
for k in S.conf['NAMES']:
    # no glints or stains that would repeat on every tile, and planks you can tell apart
    T,B=S.det[k];r=cv2.resize(T,(W,W),interpolation=cv2.INTER_AREA);g_=r.mean(-1,keepdims=True);r=np.where(cv2.dilate((g_[...,0]>1.16).astype(np.uint8),np.ones((9,9)))[...,None]>0,np.roll(r,W//2,0),r) if k.startswith('tile') else r;g_=r.mean(-1,keepdims=True);t_=1+(np.clip(g_,.7,1.1)-1)*(S.conf.get('BOOST',{}).get(k,2. if k.startswith('wood') else 1.));r=r/np.maximum(g_,.05)*t_;r=r/r.mean((0,1));v=np.clip(r*128,0,255).astype(np.uint8);L.append(v)
L+=[np.full((W,W,3),128,np.uint8)]*(3-len(L));cv2.imwrite(f'bake/{key}/floor.png',np.vstack(L));Image.open(f'bake/{key}/floor.png').save(f'bake/{key}/floor.webp',quality=82,method=6)
gm=np.load(f'atlas-{key}.npz')['gm'];import gzip as gz_;open(f'bake/{key}/tint.bin','wb').write(gz_.compress(np.clip(np.round(gm*128),0,255).astype(np.uint8)[...,::-1].tobytes(),9))
LG=json.load(open(f'use-{key}.json')) if os.path.exists(f'use-{key}.json') else {}
def veil(S):
    # VEIL={'10':[(outline in percent, how far away)]}: that part of the photo isn't laid on what is behind it (a chandelier's thin arms on the ceiling)
    o={}
    for p,L in S.conf['VEIL'].items():
        c=S.H.cam(p);t=[]
        for g,d in L:
            q=np.array([((u/100*c.w-c.cx)/c.fl*d,(v/100*c.ht-c.cy)/c.fl*d,d) for u,v in g])@c.R+c.E;q[:,2]+=UP[c.f]
            for i in range(1,len(q)-1): t+=[*q[0],*q[i],*q[i+1]]
        o[p]=[round(float(v),2) for v in t]
    return o
J={**({'porch':H.H['porch']} if H.H.get('porch') else {}),**({'panels':S.conf['PANELS']} if S.conf.get('PANELS') else {}),**({'white':S.conf['WHITE']} if S.conf.get('WHITE') else {}),**({'veil':veil(S)} if S.conf.get('VEIL') else {}),'legs':{k:{a:b for a,b in v.items() if a!='all'} for k,v in LG.items()},'tint':[gm.shape[2],gm.shape[1],gm.shape[0]],'order':list(H.cams),'light':[im.shape[1],im.shape[0]],'floors':[[round(float(x),3) for x in S.det[k][1]] for k in S.conf['NAMES']],'gain':{p:[round(float(v),3) for v in g] for p,g in S.gain.items()},'q':q};json.dump(J,open(f'bake/{key}/walk.json','w'),separators=(',',':'))
import os,gzip;print({f:os.path.getsize(f'bake/{key}/{f}')//1024 for f in os.listdir(f'bake/{key}')},'KB; packed',len(gzip.compress(open(f'bake/{key}/walk.json','rb').read()))//1024,'KB',len(q)//18,'surfaces')
