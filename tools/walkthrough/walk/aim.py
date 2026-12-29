# aim.py key [cams.json] [lens] [folder] : how each photo was really pointed, from its own straight lines: heading, tilt, roll, and where the middle of the lens ended up after cropping. All photos share one lens.
import sys,cv2,json,math,numpy as np
from scipy.optimize import least_squares
from concurrent.futures import ProcessPoolExecutor
from square import segs,R3,rays
def full(S,w,ht,fl,cx,cy):
    a=np.stack([(S[:,0]-w*cx)/fl,(S[:,1]-ht*cy)/fl,np.ones(len(S))],1);b=np.stack([(S[:,2]-w*cx)/fl,(S[:,3]-ht*cy)/fl,np.ones(len(S))],1);n=np.cross(a,b);return n/np.linalg.norm(n,axis=1)[:,None]
def aim(im,h,t,r,l,cx=.5,cy=.5,turn=0.,sl=.012,sc=.02,sy=None,start=5.,axes=(1,1,1)):
    # h,t,r degrees: a rough start. returns the answer, how sure (degrees and parts of the width), the miss and the lines used on each axis
    ht,w=im.shape[:2];M=max(w,ht);L,ln=segs(im);L=np.array(L,float);A=np.array([[math.cos(math.radians(turn)),math.sin(math.radians(turn)),0],[-math.sin(math.radians(turn)),math.cos(math.radians(turn)),0],[0,0,1.]]);wt=np.sqrt(np.minimum(ln,.25)/.05)
    def E(v): return full(L,w,ht,l*M*math.exp(v[5]),cx+v[3],cy+v[4])@R3(math.radians(h+v[0]),math.radians(t+v[1]),math.radians(r+v[2]))@A.T
    v=np.zeros(6);k=ok=None
    for tol in (start,start*.6,2.,1.4,1.,.8):
        e=np.degrees(np.arcsin(np.clip(np.abs(E(v)),0,1)));k=e.argmin(1);s=np.sort(e,1);ok=(s[:,0]<tol)&(s[:,1]>max(4.,tol*2.))&np.array(axes,bool)[k]
        if ok.sum()<8: return None
        i=np.where(ok)[0]
        # every direction counts about the same, however many lines it has
        n=np.array([max((ln[i][k[i]==j]).sum(),.4) for j in range(3)]);bal=np.sqrt(np.median(n)/n)[k[i]].clip(.4,2.)
        f=lambda v:np.r_[np.degrees(np.arcsin(np.clip(E(v)[i,k[i]],-1,1)))*wt[i]*bal,v[3]/sc*1.,v[4]/(sy or sc)*1.,v[5]/sl*1.];o=least_squares(f,v,loss='soft_l1',f_scale=.25);v=o.x
    e=np.degrees(np.arcsin(np.clip(np.abs(E(v)),0,1)));k=e.argmin(1);s=np.sort(e,1);ok=(s[:,0]<.8)&(s[:,1]>4);C=np.linalg.pinv(o.jac.T@o.jac)*.09
    return dict(cost=float(o.cost),h=(h+v[0])%360,t=t+v[1],r2=r+v[2],cx=cx+v[3],cy=cy+v[4],l=l*math.exp(v[5]),sure=np.sqrt(np.diag(C)).round(3).tolist(),miss=float(np.average(s[ok,0],weights=ln[ok])),n=[int((ok&(k==j)).sum()) for j in range(3)])
def job(a):
    key,src,p,l,D=a;cv2.setNumThreads(1);from geo import House;H=House(key,path=src);c=H.cams[p];im=cv2.imread(D+p+'.webp');return p,aim(im,c['h'],c.get('t',0),c.get('r2',0),l,c.get('cx',.5),c['cy'])
if __name__=='__main__':
    key=sys.argv[1];src=sys.argv[2] if len(sys.argv)>2 else f'{key}.json';J=json.load(open(src));l=float(sys.argv[3]) if len(sys.argv)>3 else float(np.median([c['l'] for c in J['cams']]));D=sys.argv[4] if len(sys.argv)>4 else '@REPO@/photos/@SITE@/'+key+'/';B={c['p']:c for c in J['cams']}
    with ProcessPoolExecutor(4) as X: R=dict(X.map(job,[(key,src,p,l,D) for p in B]))
    for p,q in R.items():
        if not q: print(p,'too few lines');continue
        c=B[p];print(p,'turn',round(q['h'],2),f"({(q['h']-c['h']+180)%360-180:+.2f})",'tilt',round(q['t'],2),'roll',round(q['r2'],2),'middle',round(q['cx'],4),round(q['cy'],4),'lens',round(q['l'],4),'sure',q['sure'][0],q['sure'][3],'miss',round(q['miss'],2),q['n'])
    json.dump({p:q for p,q in R.items() if q},open(f'aim-{key}.json','w'))
