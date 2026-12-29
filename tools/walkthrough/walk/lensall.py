# lensall.py key : the lens each photo was taken with, from its own straight lines (turn and lens together)
import sys,cv2,math,numpy as np
from scipy.optimize import least_squares
from square import *
from concurrent.futures import ProcessPoolExecutor
def one(a):
    key,p=a;cv2.setNumThreads(1);H=House(key,path=f'{key}.json');im=cv2.imread('@REPO@/photos/@SITE@/'+key+'/'+p+'.webp');c=H.cam(p).size(im.shape[1]);q=check(c,im)
    if not q: return p,None
    L,ln=segs(im);h,t,r=map(math.radians,q[1]);A=np.eye(3)
    def E(v): n=rays(np.array(L,float),c.w,c.ht,c.fl*math.exp(v[3]),c.cy/c.ht+v[4]);return n@R3(h+v[0],t+v[1],r+v[2])@A.T
    v=np.zeros(5)
    for tol in (2.5,1.8,1.3,1.):
        e=np.degrees(np.arcsin(np.clip(np.abs(E(v)),0,1)));k=e.argmin(1);s=np.sort(e,1);ok=(s[:,0]<tol)&(s[:,1]>5)
        if ok.sum()<8: return p,None
        i=np.where(ok)[0];f=lambda v:np.r_[np.degrees(E(v)[i,k[i]])*np.sqrt(ln[i]/.05),v[4]/.004,v[3]/.15];v=least_squares(f,v,loss='soft_l1',f_scale=.3).x
    e=np.degrees(np.arcsin(np.clip(np.abs(E(v)),0,1)));k=e.argmin(1);s=np.sort(e,1);ok=(s[:,0]<1.)&(s[:,1]>5);J=least_squares(f,v,loss='soft_l1',f_scale=.3).jac;C=np.linalg.pinv(J.T@J);sd=float(np.sqrt(max(C[3,3],0)))*.35
    return p,(c.fl/c.w*math.exp(v[3]) if c.w>=c.ht else c.fl/c.ht*math.exp(v[3]),sd,math.degrees(h+v[0])%360,math.degrees(t+v[1]),math.degrees(r+v[2]),float(np.average(s[ok,0],weights=ln[ok])),[int((ok&(k==j)).sum()) for j in range(3)])
if __name__=='__main__':
    key=sys.argv[1];H=House(key,path=f'{key}.json')
    with ProcessPoolExecutor(4) as X: R=list(X.map(one,[(key,p) for p in H.cams]))
    V=[(p,*r) for p,r in R if r]
    print(key,'now',round(float(np.median([c['l'] for c in H.H['cams']])),4))
    for p,l,sd,h,t,r,e,n in V: print(p,'lens',round(l,3),'±',round(sd,3),'turn',round(h,1),round(t,2),round(r,2),'miss',round(e,2),n)
    g=[(l,1/max(sd,.003)**2) for _,l,sd,*_ in V if sd<.03];l=np.array(g);print('weighted lens',round(float((l[:,0]*l[:,1]).sum()/l[:,1].sum()),4),'median',round(float(np.median(l[:,0])),4))
