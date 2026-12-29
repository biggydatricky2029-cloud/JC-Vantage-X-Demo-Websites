import sys
from geo import *
H=House(sys.argv[1]);D={p:(H.cam(p).size(240),) for p in H.cams};D={p:(c[0],see(H,c[0])[0]) for p,c in D.items()};L=[]
def share(a,b):
    ca,Za=D[a];cb,Zb=D[b];P=ca.E+ca.rays()*Za[...,None];q=cb.px(P);z=q[...,2];ok=(z>.3)&(q[...,0]>1)&(q[...,0]<cb.w-1)&(q[...,1]>1)&(q[...,1]<cb.ht-1);x=np.where(ok,q[...,0],0).astype(int);y=np.where(ok,q[...,1],0).astype(int);return (ok&(z<Zb[y,x]*1.03+.2)).mean()
K=list(H.cams)
for i,a in enumerate(K):
    for b in K[i+1:]:
        if H.cams[a]['f']==H.cams[b]['f']:
            s=min(share(a,b),share(b,a))
            if s>.05: L.append((round(float(s),2),a+'-'+b))
L.sort(reverse=True);print(L);open('pairs.txt','w').write(','.join(q for _,q in L))
