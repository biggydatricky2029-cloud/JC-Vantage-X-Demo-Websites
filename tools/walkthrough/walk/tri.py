# tri.py model.json : where the same corner, seen in two or more photos, really is. Reads lines "name photo:u,v photo:u,v …" (percent of the photo) from stdin; "z=3" fixes a height
import sys,json,math,numpy as np
from scipy.optimize import least_squares
C={c['p']:c for c in json.load(open(sys.argv[1]))['cams']};UP=[f['z'] for f in json.load(open(sys.argv[1]))['floors']]
def px(p,X):
    c=C[p];h=math.radians(c['h']);t=math.radians(c.get('t') or 0);r=math.radians(c.get('r2') or 0);x=np.array([math.cos(h),math.sin(h),0]);y=np.array([math.sin(h)*math.sin(t),-math.cos(h)*math.sin(t),-math.cos(t)]);z=np.array([math.sin(h)*math.cos(t),-math.cos(h)*math.cos(t),math.sin(t)]);kx=x*math.cos(r)+y*math.sin(r);ky=y*math.cos(r)-x*math.sin(r);d=X-np.array([c['x'],c['y'],c['z']]);w=max(d@z,.05);return np.array([(d@kx)/w*c['l']+c.get('cx',.5),(d@ky)/w*c['l']*max(c['w'],c['ht'])/c['ht']*(c['w']/max(c['w'],c['ht'])) ** 0+c['cy']])*100
def ray(p,u,v):
    c=C[p];h=math.radians(c['h']);t=math.radians(c.get('t') or 0);r=math.radians(c.get('r2') or 0);x=np.array([math.cos(h),math.sin(h),0]);y=np.array([math.sin(h)*math.sin(t),-math.cos(h)*math.sin(t),-math.cos(t)]);z=np.array([math.sin(h)*math.cos(t),-math.cos(h)*math.cos(t),math.sin(t)]);kx=x*math.cos(r)+y*math.sin(r);ky=y*math.cos(r)-x*math.sin(r);a=(u/100-c.get('cx',.5))/c['l'];b=(v/100-c['cy'])*c['ht']/max(c['w'],c['ht'])/c['l'];return np.array([c['x'],c['y'],c['z']]),z+kx*a+ky*b
for L in sys.stdin:
    q=L.split()
    if len(q)<2: continue
    z=next((float(a[2:]) for a in q[1:] if a.startswith('z=')),None);S=[(a.split(':')[0],*map(float,a.split(':')[1].split(','))) for a in q[1:] if ':' in a];R=[ray(*s) for s in S]
    one=[(e+d*((z-e[2])/d[2]))[:2].round(2).tolist() for e,d in R] if z is not None else []
    f=lambda X:np.concatenate([px(p,np.array([*X[:2],z]) if z is not None else X)-(u,v) for p,u,v in S]);e,d=R[0];x0=e+d*8
    if len(S)>1 or z is not None: r=least_squares(f,x0[:2] if z is not None else x0,loss='soft_l1',f_scale=.5);print(q[0],np.round(r.x,2).tolist(),'off by % of photo',np.round(np.abs(r.fun),2).tolist(),one)
