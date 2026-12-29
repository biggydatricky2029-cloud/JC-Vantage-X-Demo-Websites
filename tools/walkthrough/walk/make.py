# Builds everything the browser needs for one home: furniture shapes for each photo, the light and color map, and the surfaces
import sys,json,os,cv2,numpy as np,time,importlib
from geo import *
import shade,atlas
from shape import *
PIC={};THIN=set();SKIP={}
ROOT='@REPO@/photos/@SITE@/'
def meshes(H,key,things,pics,drop,w=1024):
    # things: [(name, blocks, {photo: mask})]
    T=House.__new__(House);keep=[i for i in range(len(H.K)) if not(H.K[i]==BOX and H.M[i].get('i') in drop)];T.H=H.H;T.cams=H.cams;T.Q=H.Q[keep];T.K=H.K[keep];T.N=H.N[keep];T.F=H.F[keep];T.M=[H.M[i] for i in keep];U=H.H['floors'];cover={};size={}
    for p in pics:
        c=H.cam(p).size(w);back,_=see(T,c);V=[];F=[];n=0;all_=np.zeros((c.ht,c.w),np.uint8);L=[(nm,B,m[p]) for nm,B,m in things if p in m]
        # nearest first, so an outline that overlaps another belongs to the one in front
        L.sort(key=lambda t:min(np.linalg.norm(np.array(b[:2])-c.E[:2]) for b in t[1]))
        for nm,B,m in L:
            m=m.astype(np.float32);m=cv2.resize(m,(c.w,c.ht),interpolation=cv2.INTER_LINEAR);m=np.where(all_>0,-6.,m);b=(m>0).astype(np.uint8);k,lab,st,_=cv2.connectedComponentsWithStats(b,connectivity=4)
            for j in range(1,k):
                if st[j,4]<90: b[lab==j]=0
            if b.sum()<120: continue
            for r,D in parts(c,b>0,B,back):
                # each part keeps the soft outer edge, and shares its inner edges with the part beside it
                g=np.where(r,1.,-1.).astype(np.float32);g=cv2.GaussianBlur(g,(0,0),.7);o=cv2.GaussianBlur(np.clip(m,-4,4),(0,0),.8);z=np.where(cv2.dilate((~(b>0)).astype(np.uint8),np.ones((5,5)))>0,np.minimum(g*3,o),g*3) if len(B)>1 else o;v,f=mesh(c,z,D)
                if len(v): V.append(v);F.append(f+n);n+=len(v)
            all_|=b
        os.makedirs(f'bake/{key}',exist_ok=True);V=np.vstack(V) if V else np.zeros((0,3));F=np.vstack(F) if F else np.zeros((0,3),int);size[p]=(len(F),save(f'bake/{key}/{p}.bin',V,F,U[c.f]['z'])//1024);cover[p]=cv2.dilate(all_,np.ones((5,5)))>0
        # parts of a photo that must not paint anything (a door frame right beside the lens, a reflection)
        for g in [*shade.conf(key).get('HIDE',{}).get(p,[]),*(q[0] for q in shade.conf(key).get('VEIL',{}).get(p,[]))]: m=np.zeros((c.ht,c.w),np.uint8);cv2.fillPoly(m,[(np.array(g,float)/100*[c.w,c.ht]).astype(np.int32)],1);cover[p]|=m>0
    # a solid inside each piece, wearing whatever the photos saw of it, for the sides no photo saw
    hull=[];pat=[];R8=8
    for nm,B,mm in things:
        if nm in THIN: continue
        A={p:v for p,v in mm.items() if v is not None};f=H.cams[next(iter(A))]['f'];Q,N=blocks(B);cam={}
        for p in A:
            if p not in PIC: PIC[p]=cv2.imread(ROOT+key+'/'+p+'.webp')
            k=H.cam(p).size(800);cam[p]=(k,cv2.resize(PIC[p],(k.w,k.ht),interpolation=cv2.INTER_AREA).astype(np.float32),paint(Q,N,np.zeros(len(Q),bool),k.E,k.R,k.fl,k.w,k.ht,k.cx,k.cy)[1],cv2.erode((cv2.resize(A[p],(k.w,k.ht))>0).astype(np.uint8),np.ones((5,5)))>0)
        mean=[c[1][c[3]].mean(0) for c in cam.values() if c[3].any()];mean=np.mean(mean,0) if mean else np.array([150,155,160.])
        for bi,b in enumerate(B):
            if bi in SKIP.get(nm,[]): continue
            faces=[]
            for i in range(5):
                q=bi*6+i;U=Q[q,1]-Q[q,0];V_=Q[q,3]-Q[q,0];w=int(np.clip(np.ceil(np.linalg.norm(U)*R8),2,64));h=int(np.clip(np.ceil(np.linalg.norm(V_)*R8),2,64));u,v=np.meshgrid((np.arange(w)+.5)/w,(np.arange(h)+.5)/h);P=Q[q,0]+u[...,None]*U+v[...,None]*V_;S=np.zeros((h,w,3));C=np.zeros((h,w))
                for k,a,I,mk in cam.values():
                    e=k.px(P);z=e[...,2];ok=(z>.3)&(e[...,0]>1)&(e[...,1]>1)&(e[...,0]<k.w-1)&(e[...,1]<k.ht-1);x=np.where(ok,e[...,0],0).astype(int);y=np.where(ok,e[...,1],0).astype(int);dv=P-k.E;cs_=np.abs((dv*N[q]).sum(-1))/np.maximum(np.linalg.norm(dv,axis=-1),1e-6);ok&=(I[y,x]==q)&mk[y,x]&(cs_>.24);S[ok]+=a[y,x][ok];C[ok]+=1 # a side seen too much at a slant only gives streaks
                known=C>0
                if known.sum()<4: g=np.tile(mean*(.93 if i<4 else 1.),(h,w,1))
                else:
                    g=np.zeros((h,w,3));g[known]=S[known]/C[known][:,None]
                    if not known.all():
                        d,ix=cv2.distanceTransformWithLabels((~known).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);ys,xs=np.where(known);t=np.zeros((ix.max()+1,3));t[ix[ys,xs]]=g[ys,xs];n=t[ix];far=np.clip(d/12,0,1)[...,None];bl=cv2.GaussianBlur(n,(0,0),2.2);n=bl*(1-far*.6)+np.median(g[known],0)*far*.6;g[~known]=n[~known]
                faces.append(len(pat));pat.append(np.clip(g,0,255).astype(np.uint8))
            hull.append([*[round(float(x),3) for x in b],f,faces,nm,[int(x) for x in mean]])
    json.dump(hull,open(f'hull-{key}.json','w'));np.savez_compressed(f'hull-{key}.npz',**{str(i):x for i,x in enumerate(pat)});print('solids',len(hull),'faces',len(pat))
    print('shapes',{p:f'{a} faces {b} KB' for p,(a,b) in size.items() if a});return T,cover
