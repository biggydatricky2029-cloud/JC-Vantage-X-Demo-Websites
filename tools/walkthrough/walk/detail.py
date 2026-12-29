# detail.py key : a close-up texture for each floor, lined up with the real tiles and planks, from the settings in conf-key.py
import sys,cv2,numpy as np
sys.argv=[sys.argv[0],sys.argv[1],'x'] if len(sys.argv)<3 else sys.argv
from above import top
from shade import conf
import above,os
if os.path.exists(f'{sys.argv[1]}.json'): above.H=above.House(sys.argv[1],path=f'{sys.argv[1]}.json')
F=128;key=sys.argv[1]
def even(m,s): m=m.astype(np.float32)+1;b=cv2.GaussianBlur(m,(0,0),s*F,borderType=cv2.BORDER_REFLECT);r=m/b;return r/r.mean((0,1))
def loop(r,o,ax):
    # fade one end into the other, so it repeats without a seam
    if o<5: return r
    r=np.moveaxis(r,ax,0);n=len(r)-o;w=np.linspace(0,1,o).reshape(-1,*[1]*(r.ndim-1));w=w*w*(3-2*w);a=r[:n].copy();k=np.sqrt(w**2+(1-w)**2)**.6;a[:o]=((r[:o]-1)*w+(r[n:n+o]-1)*(1-w))/k+1;return np.moveaxis(a,0,ax)
o=[]
for k,d in conf(key)['DETAIL'].items():
    if 'grid' in d: gx,gy=d['grid'];n=d.get('n',2);x,y=d['x'],d['y'];b=(x,y,n*gx,n*gy);r=even(top(d['p'],x,y,x+n*gx,y+n*gy,F),d.get('even',.5))
    else: x0,y0,x1,y1=d['box'];lx,ly=d.get('loop',(.4,.4));r=loop(loop(even(top(d['p'],x0,y0,x1,y1,F),d.get('even',.3)),int(ly*F),0),int(lx*F),1);b=(x0,y0,r.shape[1]/F,r.shape[0]/F)
    np.save(f'd-{key}-{k}.npy',r.astype(np.float32));np.save(f'd-{key}-{k}-b.npy',np.array(b));v=np.clip(np.tile(r,(2,2,1))*140,0,255).astype(np.uint8);o.append(cv2.resize(v,(round(v.shape[1]*420/v.shape[0]),420),interpolation=3));print(k,r.shape,[round(float(q),2) for q in b],float(r.min().round(2)),float(r.max().round(2)))
cv2.imwrite('detail.jpg',np.hstack(o))
