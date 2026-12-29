# A house from measured rooms instead of a floor plan. Rooms are rectangles in feet; walls fill the space between them.
import json,math,os,sys,numpy as np,mapbox_earcut as ec
from shapely.geometry import box as BX,Polygon,MultiPolygon
from shapely.geometry.polygon import orient
from shapely.ops import unary_union
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__))+'/';P=HERE+'../../';SITE='pine-and-paul'
r2=lambda v:round(float(v),2)
def ring(q):
    q=[tuple(p) for p in q[:-1]];o=[]
    for i in range(len(q)):
        a,b,c=q[i-1],q[i],q[(i+1)%len(q)]
        if abs((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]))>1e-4: o.append(b)
    return o
def build(name,num,FL,CAM,**X):
    fl=[];floor=[];rooms={};T=.5
    for k,f in enumerate(FL):
        R=f['rooms'];rects=[q for v in R.values() for q in v[1]];op=f.get('open',[]);wn=f.get('win',[]);ex=f.get('ext',[])
        inside=unary_union([BX(*q) for q in rects]+[BX(*q[0]) for q in op]+[Polygon(q) for q in f.get('poly',[])]).difference(unary_union([Polygon(q) for q in f.get('minus',[])]));solid=inside.buffer(T,join_style=2).difference(inside)
        solid=solid.difference(unary_union([BX(*q[0]) for q in [*wn,*ex]])) if wn or ex else solid
        if f.get('cut'): solid=solid.difference(unary_union([BX(*q) for q in f['cut']]))
        F=[];caps=[];glass=[];flats=[];H=f['h']
        for g in (solid.geoms if isinstance(solid,MultiPolygon) else [solid]):
            if g.area<.02: continue
            g=orient(g,1.0);v=[];rr=[]
            for q in [g.exterior,*g.interiors]:
                p=ring(list(q.coords));n=len(p)
                if n<3: continue
                turn=[(p[i][0]-p[i-1][0])*(p[(i+1)%n][1]-p[i][1])-(p[i][1]-p[i-1][1])*(p[(i+1)%n][0]-p[i][0]) for i in range(n)]
                for i in range(n): a,b=p[i],p[(i+1)%n];F.append([r2(a[0]),r2(a[1]),r2(b[0]),r2(b[1]),0,H,(1 if turn[i]<0 else 0)+(2 if turn[(i+1)%n]<0 else 0)])
                v+=p;rr.append(len(v))
            caps+=[r2(c) for i in ec.triangulate_float64(np.array(v,float),np.array(rr,np.uint32)) for c in v[i]]
        def block(q,z0,z1):
            x1,y1,x2,y2=q;c=[(x1,y1),(x2,y1),(x2,y2),(x1,y2)]
            for i in range(4): F.append([*c[i],*c[(i+1)%4],r2(z0),r2(z1),0])
        for q,lo,hi in [*[(q,0,h) for q,h in op],*[(w[0],w[1],w[2]) for w in wn],*[(w[0],0,w[1]) for w in ex]]:
            if hi<H-.05: block(q,hi,H);flats.append([*q,r2(hi),-1]);caps+=[q[0],q[1],q[2],q[1],q[2],q[3],q[0],q[1],q[2],q[3],q[0],q[3]]
            if lo>0: block(q,0,lo);flats.append([*q,r2(lo),1])
        for w in wn:
            x1,y1,x2,y2=w[0];lo,hi=w[1:3]
            if x2-x1>y2-y1: m=r2((y1+y2)/2);glass.append([x1,m,x2,m,lo,hi])
            else: m=r2((x1+x2)/2);glass.append([m,y1,m,y2,lo,hi])
        for g in X.get('edge',[]) if k==0 and len(FL)>1 else []: x1,y1,x2,y2=g;F+=[[x2,y1,x1,y1,H,FL[1]['z'],0],[x1,y1,x1,y2,H,FL[1]['z'],0],[x1,y2,x2,y2,H,FL[1]['z'],0],[x2,y2,x2,y1,H,FL[1]['z'],0]]
        fl.append({'z':f.get('z',0),'h':H,'f':F,'c':caps,'g':glass,'b':flats})
        for key,v in R.items():
            for q in v[1]: floor.append([k,*q,v[2],0,0 if len(v)<4 else 2 if v[3]=='well' else 1])
            if v[0]: q=v[1][0];rooms[key]=[v[0],k,*q]
        for q,h in op: floor.append([k,*q,f.get('sill','#a08a72'),0,0])
        for w in ex: floor.append([k,*w[0],f.get('sill','#a08a72'),0,0])
    cams=[]
    for n,(room,k,c,(ox,oy,rot)) in CAM.items():
        x,y,z,h,hy,l=c;gx,gy={0:(x,y),90:(-y,x),180:(-x,-y),270:(y,-x)}[rot];m=Image.open(f'{P}photos/{SITE}/{num}/{n}.webp').size;cams.append({'p':n,'r':room,'f':k,'x':r2(ox+gx),'y':r2(oy+gy),'z':r2(z),'h':r2((h+rot)%360),'l':l,'cy':round(hy,4),'w':m[0],'ht':m[1]})
    D={'floors':fl,'floor':floor,'cams':cams,'rooms':rooms,**{a:b for a,b in X.items() if a not in ('edge',)}};out=f'{P}custom/{SITE}/homes/{num}.json';json.dump(D,open(out,'w'),separators=(',',':'));print(name,os.path.getsize(out)//1024,'KB',[len(f['f']) for f in fl],'faces',len(cams),'photos')
def bx(L,f,x1,x2,y1,y2,z,h,c,**k): L.append({'f':f,'x':r2((x1+x2)/2),'y':r2((y1+y2)/2),'w':r2(x2-x1),'d':r2(y2-y1),'h':h,'c':c,**({'z':z} if z else {}),**k})
