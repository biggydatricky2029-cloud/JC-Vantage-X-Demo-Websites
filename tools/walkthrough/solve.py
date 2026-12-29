# Rooms without a floor plan. Each photo gets marks: a corner on the floor (u,v,X,Y), an upright edge (u,None,X,Y), or a floor point somewhere along a wall ('x' or 'y',u,v,wall).
# Wall names are unknown distances in feet. Everything is solved together, so photos of the same room have to agree.
import json,math,os,sys,numpy as np
from scipy.optimize import least_squares
from PIL import Image
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../photos/pine-and-paul/')
def solve(d,rooms,F=.452,Z=4.1):
    out={}
    for R,(fix,guess,H,ph) in rooms.items():
        V=list(guess);n=len(V);C=list(ph);sz={c:Image.open(f'{P}{d}/{c}.webp').size for c in C};x0=[guess[v] for v in V]
        for c in C: h,cx,cy,_=ph[c][:4];o=ph[c][4] if len(ph[c])>4 else {};x0+=[cx,cy,o.get('z',Z),h,o.get('hy',.497)]
        def val(p,a): return a if isinstance(a,(int,float)) else fix[a] if a in fix else p[V.index(a)]
        def res(p,raw=False):
            r=[];each={}
            for k,c in enumerate(C):
                X,Y,z,h,hy=p[n+5*k:n+5*k+5];w0,h0=sz[c];m=max(w0,h0);w,hh=1200*w0/m,1200*h0/m;opt=ph[c][4] if len(ph[c])>4 else {};f=opt.get('f',F)*1200;a=math.radians(h);s,co=math.sin(a),math.cos(a);cy=hy*hh;e=[]
                for q in ph[c][3]:
                    if q[0] in ('x','y'):
                        _,u,v,wall=q;dx,dz=(u-w/2)/f,(cy-v)/f;t=-z/dz if abs(dz)>1e-6 else 1e3;px,py=X+t*(s+co*dx),Y+t*(-co+s*dx);D=t;g=(px if q[0]=='x' else py)-val(p,wall);e.append(g*f/max(D,1)*.55/6)
                    else:
                        u,v,wx,wy=q[:4];vx,vy=val(p,wx)-X,val(p,wy)-Y;D=max(vx*s-vy*co,.3);e.append((w/2+f*(vx*co+vy*s)/D-u)/6)
                        if v is not None: e.append((cy+f*(z-(q[4] if len(q)>4 else 0))/D-v)/6)
                each[c]=[round(g*6,1) for g in e];r+=e;r+=[(z-opt.get('z',Z))/.10,(h-ph[c][0])/.35,(hy-opt.get('hy',.497))/.006]
            r+=[(p[i]-guess[v])/9 for i,v in enumerate(V)]
            return each if raw else r
        s=least_squares(res,x0,loss='soft_l1',max_nfev=4000);p=s.x;dims={v:round(float(p[i]),2) for i,v in enumerate(V)};E=res(p,True);print(R,dims,'| off by',{c:max(abs(g) for g in e) for c,e in E.items()})
        out[R]={'dims':{**fix,**dims},'H':H,'cams':{c:[round(float(q),3) for q in p[n+5*k:n+5*k+5]]+[ph[c][4].get('f',F) if len(ph[c])>4 else F] for k,c in enumerate(C)},'err':E}
    return out
