# landmarks.py key marks.txt out.json [known] : cameras and walls together from corners read by eye. Angles and lenses start from each photo's straight lines (angles.json); H8=8 ft sets the size.
import sys,json,math,os,cv2,numpy as np
from scipy.optimize import least_squares
from aim import R3
key,mf,out=sys.argv[1:4];A=json.load(open('angles.json'));W=1600;L=[];SEE=set()
for l in open(mf):
    if l[0]=='#' or not l.strip(): continue
    n,x,y,z,*o=l.split();o=[(q.split(':')[0],*map(float,q.split(':')[1].split(','))) for q in o];L.append((n,x,y,z,o));SEE|={q[0] for q in o}
K=sorted(p for p in A if p in SEE);HT={p:cv2.imread('@REPO@/photos/@SITE@/'+key+'/'+p+'.webp').shape[0] for p in K};V=[]
for _,x,y,z,_ in L:
    for d,v in (('x',x),('y',y),('z',z)):
        if v!='0' and d+v not in V: V.append(d+v)
iv={v:i for i,v in enumerate(V)};n=len(V);NP=8;FIX={'zH8':8.}
SG=np.array([30,30,.6,2.5,.6,.5,.8,.08]);rob=lambda r,f=2.:np.sign(r)*f*np.sqrt(2*(np.sqrt(1+(r/f)**2)-1))
def pt(z,l): return np.array([z[iv[d+v]] if v!='0' else 0. for d,v in zip('xyz',l[1:4])])
def cam(z,i): q=A[K[i]];v=z[n+i*NP:n+i*NP+NP];return v[:3],R3(*np.radians([q['h']+v[3],q['t']+v[4],q['r2']+v[5]])),q['l']*W*math.exp(v[7]),q['cx']*W,(q['cy']+v[6]/100)*HT[K[i]]
def px(c,X): d=c[1]@(X-c[0]);w=max(d[2],.05) if d[2]>.05 else .05;return np.array([c[3]+c[2]*d[0]/w,c[4]+c[2]*d[1]/w])
EX=[] # extra ties between plan numbers
OB=[(li,K.index(p),u,v) for li,l in enumerate(L) for p,u,v in l[4]];OL=np.array([o[0] for o in OB]);OC=np.array([o[1] for o in OB]);OU=np.array([[o[2],o[3]] for o in OB],float);IX=np.array([[iv.get(d+v,-1) for d,v in zip('xyz',l[1:4])] for l in L]);CX=np.array([A[p]['cx'] for p in K])*W;CY=np.array([A[p]['cy'] for p in K]);HH=np.array([HT[p] for p in K],float);LE=np.array([A[p]['l'] for p in K])*W;B0=np.array([0,0,4.6,0,0,0,0,0])
def res(z,soft=True):
    zz=np.r_[z[:n],0.];X=zz[IX];v=z[n:].reshape(-1,NP);R=np.stack([R3(*np.radians([A[p]['h']+v[i,3],A[p]['t']+v[i,4],A[p]['r2']+v[i,5]])) for i,p in enumerate(K)]);d=np.einsum('nij,nj->ni',R[OC],X[OL]-v[OC,:3]);w=np.maximum(d[:,2],.05);f=(LE*np.exp(v[:,7]))[OC];e=np.clip(np.stack([CX[OC]+f*d[:,0]/w-OU[:,0],((CY+v[:,6]/100)*HH)[OC]+f*d[:,1]/w-OU[:,1]],1)/3.,-150,150).ravel();r=[rob(e) if soft else e,((v-B0)/SG).ravel(),[(z[iv[k]]-a)/.01 for k,a in FIX.items() if k in iv],[z[iv['xxN']],z[iv['yyN']]] if 'xxN' in iv else []]
    if 'yl2' in iv: r.append([(z[iv['yl2']]+z[iv['yl3']]-z[iv['yl1']]-z[iv['yl4']])/.1,(z[iv['zzh']]-z[iv['zz9']])/.6])
    if 'xd1' in iv: g=lambda v:z[iv[v]];k=[g('xxs')-g('yyS'),g('xd1')-g('ye1'),g('xd2')-g('ye2'),g('xxe')-g('yyA')];m=sum(k)/4;r.append([(q-m)/.15 for q in k])
    return np.concatenate(r)
best=None
# a rough first plan: the camera stands somewhere inside, walls around it
rng=np.random.default_rng(4);G=dict(xrl=-9.9,xrm=-5.4,xrr=-.5,yyr=.1,zzr=7.1,xa2=-5.6,yyt=0,zzt=6.8,xb1=-5.1,xxt=.1,yc1=1.3,zzc=6.8,yc2=5.2,zzs=2,xxN=.1,yyN=-.1,zH8=8,yyJ=6.7,xxW=-19.5,zzh=10,yyF=9,yyP=12.1,zzp=13,xkx=-19.5,yk1=5.8,yk2=5.4,xx0=-21.8,yyK=-1,xp2=-10.7,ypS=1.2,xbx=-9.5,yby=4.7,zzb=3.5,xp1=-11.2,xxE=3.9,yl1=7.8,zza=8.2,yl4=21.9,yl2=10.5,yl3=19.2,yyS=23,zz9=10,xxs=-11,xd1=-11.5,ye1=22.5,xd2=-14,ye2=20,zzd=6.95,xxe=-14.3,yyA=19.7,zze=12,xxh=-24,zzw=10,yy3=17);P0={'05':(-9.1,8.5),'06':(.1,21.6),'07':(.4,8.5),'08':(-3.8,22.9),'09':(-9.9,21.8),'10':(-8.9,5.4),'11':(-11.,18.),'12':(-4.9,6.75),'13':(-18.4,17),'14':(-18.8,11.4)}
import glob
if os.path.exists(os.environ.get('FROM','-')):
    q=json.load(open(os.environ['FROM']));G.update(q['plan']);P0.update({c['p']:(c['x'],c['y']) for c in q['cams']})
for tr in range(int(os.environ.get('TRIES',6))):
    z=np.zeros(n+NP*len(K));z[:n]=[G.get(v,0) for v in V]
    for i,p in enumerate(K): z[n+i*NP:n+i*NP+3]=[*P0[p],4.6]
    if tr: z[:n]+=rng.normal(0,1.2,n)*np.array([0 if v=='zH8' or v[0]=='z' else 1 for v in V]);z[n::NP]+=rng.normal(0,2.,len(K));z[n+1::NP]+=rng.normal(0,2.,len(K))
    o=least_squares(res,z,x_scale='jac',max_nfev=70)
    if best is None or o.cost<best.cost: best=o
    print(tr,round(o.cost,1),end='; ',flush=True)
z=best.x;C=[cam(z,i) for i in range(len(K))];print();print({v:round(float(z[iv[v]]),2) for v in V});E={}
for l in L:
    X=pt(z,l)
    for p,u,v in l[4]: e=px(C[K.index(p)],X)-(u,v);E.setdefault(p,[]).append((round(float(np.hypot(*e))),l[0],np.round(e).astype(int).tolist()))
for i,p in enumerate(K): v=z[n+i*NP:n+i*NP+NP];q=A[p];print(p,'at',v[:3].round(2),'turned',v[3:6].round(2),'mid',round(v[6],2),'lens',round(q['l'],3),'→',round(q['l']*math.exp(v[7]),3),'worst',sorted(E[p])[::-1][:4])
json.dump({'cams':[dict(p=p,f=0,w=W,ht=HT[p],x=round(float(C[i][0][0]),4),y=round(float(C[i][0][1]),4),z=round(float(C[i][0][2]),4),h=round(float((A[p]['h']+z[n+i*NP+3])%360),4),t=round(float(A[p]['t']+z[n+i*NP+4]),4),r2=round(float(A[p]['r2']+z[n+i*NP+5]),4),cx=round(A[p]['cx'],4),cy=round(float(C[i][4]/HT[p]),5),l=round(float(C[i][2]/W),5)) for i,p in enumerate(K)],'floors':[{'z':0}],'plan':{v:round(float(z[iv[v]]),3) for v in V}},open(out,'w'))
