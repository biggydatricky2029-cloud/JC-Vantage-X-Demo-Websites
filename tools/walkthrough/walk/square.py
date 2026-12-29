# square.py key [photos…] : is each camera turned exactly right? Long straight edges in a photo should run along the room, across it or straight up.
# prints how far each camera's heading, tilt and roll are from what its own lines say (degrees), and how far the lines miss before and after
import sys,cv2,json,math,numpy as np
from scipy.optimize import least_squares
from geo import *
from lens import rays
AX=np.eye(3)
def segs(im):
    ht,w=im.shape[:2];M=max(w,ht);g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY);L=cv2.createLineSegmentDetector(0).detect(g)[0].reshape(-1,4);n=np.hypot(L[:,2]-L[:,0],L[:,3]-L[:,1]);L=L[n>.03*M];return L,np.hypot(L[:,2]-L[:,0],L[:,3]-L[:,1])/M
def R3(h,t,r):
    ch,sh,cp,sp=math.cos(h),math.sin(h),math.cos(t),math.sin(t);R=np.array([[ch,sh,0],[sh*sp,-ch*sp,-cp],[sh*cp,-ch*cp,sp]]);return np.array([[math.cos(r),math.sin(r),0],[-math.sin(r),math.cos(r),0],[0,0,1]])@R
def check(c,im,free=True,turn=0.):
    # c: House camera at the photo's size. turn: the room's own angle, for wings built askew
    L,ln=segs(im);n=rays(np.array(L,float),c.w,c.ht,c.fl,c.cy/c.ht)
    a=math.radians(turn);A=np.array([[math.cos(a),math.sin(a),0],[-math.sin(a),math.cos(a),0],[0,0,1.]])
    f=lambda R:np.degrees(np.arcsin(np.clip(np.abs(n@(R@A.T)),0,1)))
    def run(R0,tol):
        E=f(R0);k=E.argmin(1);s=np.sort(E,1);ok=(s[:,0]<tol)&(s[:,1]>tol*2.2);return k,ok,E
    R=c.R.copy();k,ok,E=run(R,4.5);b=float(np.average(E[ok,k[ok]],weights=ln[ok])) if ok.sum()>4 else 9
    # small turn about each axis of the camera, robustly
    for tol in (4.5,3.,2.,1.5):
        k,ok,E=run(R,tol)
        if ok.sum()<6: return None
        def res(v):
            W=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);Q=(np.eye(3)+W+W@W/2)@R;return np.degrees((n[ok]*((Q@A.T)[:,k[ok]].T)).sum(1))*np.sqrt(ln[ok]/.05)
        v=least_squares(res,np.zeros(3),loss='soft_l1',f_scale=.3).x;W=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);U,_,Vt=np.linalg.svd((np.eye(3)+W+W@W/2)@R);R=U@Vt
    k,ok,E=run(R,1.5);e=float(np.average(E[ok,k[ok]],weights=ln[ok]));cnt=[int((ok&(k==i)).sum()) for i in range(3)]
    ang=lambda R:(math.degrees(math.atan2(R[2,0],-R[2,1]))%360,math.degrees(math.asin(np.clip(R[2,2],-1,1))),math.degrees(math.atan2(-R[0,2],-R[1,2])))
    return ang(c.R),ang(R),b,e,cnt
if __name__=='__main__':
    key=sys.argv[1];H=House(key,path=f'{key}.json');D=(sys.argv[2] if len(sys.argv)>2 and '/' in sys.argv[2] else '@REPO@/photos/@SITE@/'+key+'/');P=[a for a in sys.argv[2:] if '/' not in a] or list(H.cams)
    for p in P:
        im=cv2.imread(D+p+'.webp');c=H.cam(p).size(im.shape[1]);q=check(c,im)
        if not q: print(p,'too few lines');continue
        a,b,e0,e1,n=q;d=[(b[i]-a[i]+180)%360-180 for i in range(3)];print(p,'off by',[round(v,2) for v in d],'miss',round(e0,2),'->',round(e1,2),'lines',n,'  <<<' if max(map(abs,d))>.8 else '')
