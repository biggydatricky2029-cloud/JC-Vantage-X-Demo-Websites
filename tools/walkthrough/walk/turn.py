# turn.py key in.json out.json [lens] [folder] : gives every camera the angle and the center its own straight lines ask for (aim.py), then slides it so that what it sees stays where it was
import sys,cv2,json,math,numpy as np
from scipy.optimize import least_squares
from concurrent.futures import ProcessPoolExecutor
from geo import *
from aim import aim,R3
key,src,out=sys.argv[1:4];FL=json.loads(sys.argv[4]) if len(sys.argv)>4 else None;LEN=(lambda p:None) if FL is None else (lambda p:FL) if isinstance(FL,float) else (lambda p:FL.get(p,FL.get('')));D=sys.argv[5] if len(sys.argv)>5 else '@REPO@/photos/@SITE@/'+key+'/'
def one(p):
    cv2.setNumThreads(1);H=House(key,path=src);c0=dict(H.cams[p]);im=cv2.imread(D+p+'.webp');l=LEN(p) or c0['l'];q=None
    # the middle of the lens stays in the middle of the photo, unless the lines clearly say the photo was cropped to one side
    A=[aim(im,c0['h'],t0,c0.get('r2',0),l,.5,.5,sc=.0015,sy=.02) for t0 in (c0.get('t',0),2.*(c0.get('t',0)<1))];A=[a for a in A if a];B=aim(im,c0['h'],c0.get('t',0),c0.get('r2',0),l,.5,.5,sc=.03,sy=.02);q=min(A,key=lambda a:a['cost']) if A else None
    if q and B and B['cost']<.82*q['cost'] and sum(B['n'])>.97*sum(q['n']) and abs(B['cx']-.5)<.05: q=B
    if q and (abs((q['h']-c0['h']+180)%360-180)>9 or min(sorted(q['n'])[1:])<8): q=None
    if not q: return p,None,'left as it was'
    c=H.cam(p).size(1200);Z,I=see(H,c);ok=(I>=0)&(Z<40);ys,xs=np.where(ok);g=np.random.default_rng(1).choice(len(ys),min(900,len(ys)),replace=False);ys,xs=ys[g],xs[g];X=c.E+c.rays()[ys,xs]*Z[ys,xs][:,None];R=R3(math.radians(q['h']),math.radians(q['t']),math.radians(q['r2']));fl=l*max(c.w,c.ht)
    def res(v): d=(X-c.E-v)@R.T;z=np.maximum(d[:,2],.3);return np.r_[(q['cx']*c.w+fl*d[:,0]/z-xs-.5)/8,(q['cy']*c.ht+fl*d[:,1]/z-ys-.5)/8,v*np.array([1,1,4.])]
    v=least_squares(res,np.zeros(3),loss='soft_l1').x;r=res(v)[:-3].reshape(2,-1);up=dict(l=l,h=round(q['h'],3),t=round(q['t'],3),r2=round(q['r2'],3),cx=round(q['cx'],5),cy=round(q['cy'],5),x=round(c0['x']+float(v[0]),3),y=round(c0['y']+float(v[1]),3),z=round(c0['z']+float(v[2]),3),sure=[round(float(s),3) for s in q['sure'][:5]])
    return p,up,f"turned {(q['h']-c0['h']+180)%360-180:+.2f} center {q['cx']:.3f} {q['cy']:.3f} tilt {q['t']:.2f} roll {q['r2']:.2f} sure {q['sure'][0]:.2f} slid {v.round(2)} spots now {np.median(np.hypot(*r))*8:.1f} px away"
if __name__=='__main__':
    J=json.load(open(src))
    with ProcessPoolExecutor(4) as P: R={p:(u,s) for p,u,s in P.map(one,[c['p'] for c in J['cams']])}
    for c in J['cams']:
        u,s=R[c['p']];print(c['p'],s)
        if u: c.update(u)
        elif LEN(c['p']): c['l']=LEN(c['p'])
    json.dump(J,open(out,'w'),separators=(',',':'))
