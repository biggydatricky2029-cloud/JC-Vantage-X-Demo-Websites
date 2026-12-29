# Writes 103 Paul Azinger as faces, floors, doors and cameras for the browser. Feet; x across, y toward the street, z up.
# azinger-walls.json: the walls traced from the listing's own floor plans. azinger-cameras.json: where each photo was taken, solved from the plan.
import os;HERE=os.path.dirname(os.path.abspath(__file__))+'/';OUT=HERE+'../../custom/pine-and-paul/homes/az.json'
import json,numpy as np,math
import mapbox_earcut as ec
P0=json.load(open(HERE+'azinger-cameras.json'));P0['28']=[1.75,25.5,4.2,math.radians(30.7),.452*1200,.5*799,8.2]
W=json.load(open(HERE+'azinger-walls.json'));A=lambda px,py:(round((px-30)/14.33,2),round((py-320)/14.33,2));B=lambda px,py:(round((px-18)/27.87,2),round((py-22)/27.87+19.26,2))
H1,H2=9.1,8.2;UP=10.3
def clean(p):
    q=[]
    for v in p:
        if not q or math.hypot(v[0]-q[-1][0],v[1]-q[-1][1])>.07: q.append(v)
    if math.hypot(q[0][0]-q[-1][0],q[0][1]-q[-1][1])<=.07: q.pop()
    o=[]
    for i in range(len(q)):
        a,b,c=q[i-1],q[i],q[(i+1)%len(q)];u,v=(b[0]-a[0],b[1]-a[1]),(c[0]-b[0],c[1]-b[1]);s=abs(u[0]*v[1]-u[1]*v[0])/(math.hypot(*u)*math.hypot(*v)+1e-9)
        if s>.03: o.append(b)
    return o
def solid(ws,H):
    # Wall faces, each turned to face its room, with a mark on the ends that meet another wall in a corner; and the tops
    F=[];caps=[];outer=[w for w in ws if not w['hole']];holes=[w for w in ws if w['hole']]
    inside=lambda pt,p:sum((p[i][1]>pt[1])!=(p[i-1][1]>pt[1]) and pt[0]<(p[i-1][0]-p[i][0])*(pt[1]-p[i][1])/(p[i-1][1]-p[i][1])+p[i][0] for i in range(len(p)))%2==1
    for w in ws:
        p=clean(w['p'])
        if len(p)<3: continue
        ar=sum(p[i-1][0]*p[i][1]-p[i][0]*p[i-1][1] for i in range(len(p)))/2
        if (ar>0)==w['hole']: p=p[::-1]   # solids run one way round, and holes the other, so every face points away from the wall
        n=len(p);turn=[0]*n
        for i in range(n):
            a,b,c=p[i-1],p[i],p[(i+1)%n];turn[i]=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0])
        for i in range(n): a,b=p[i],p[(i+1)%n];F.append([*[round(v,2) for v in (*a,*b)],0,H,(1 if turn[i]<0 else 0)+(2 if turn[(i+1)%n]<0 else 0)])
        w['q']=p
    for w in outer:
        if 'q' not in w: continue
        hs=[h['q'] for h in holes if 'q' in h and inside(h['q'][0],w['q'])];v=[*w['q']];r=[len(v)]
        for h in hs: v+=h;r.append(len(v))
        t=ec.triangulate_float64(np.array(v,float),np.array(r,np.uint32));caps+=[round(c,2) for i in t for c in v[i]]
    return F,caps
def block(F,x1,y1,x2,y2,z0,z1):
    # A box: header, sill, step, island
    x1,x2=sorted((x1,x2));y1,y2=sorted((y1,y2));c=[(x1,y1),(x2,y1),(x2,y2),(x1,y2)]
    for i in range(4): F.append([*c[i],*c[(i+1)%4],z0,z1,0])
O=[];G=[]
win=lambda f,a,b,lo,hi:O.append((f,*a,*b,'w',lo,hi));gap=lambda f,a,b,hi:O.append((f,*a,*b,'g',0,hi))
for q in ((30,328,38,384),(78,320,190,327),(376,320,399.5,327),(404.5,320,477,327),(481.5,320,503,327),(30,578,38,648),(30,884,38,970),(68,1163,197,1170),(606,598,613,658),(606,818,613,886)): win(0,A(*q[:2]),A(*q[2:]),2.1,7.9)
win(0,A(247,1163),A(267,1170),.5,8.0);win(0,A(622,1207),A(660,1214),3,6.5)
for q in ((18,231,32,320),(18,558,32,650),(1137,143,1151,225),(1137,294,1151,376),(1137,448,1151,530),(1137,646,1151,736),(157,1124,277,1138),(441,1124,561,1138),(697,1266,785,1280),(910,1266,1000,1280)): win(1,B(*q[:2]),B(*q[2:]),2,6.7)
for q,h in (((268,1163,312,1170),8.05),((247,320,290,327),6.8),((291,627,297,657),6.7),((347,577,352,614),6.7),((510,523,549,529),6.7),((503,528,508,570),6.7),((511,665,549,671),6.7),((378,865,417,871),6.7),((421,872,427,933),6.7),((355,937,398,943),6.7),((231,1047,236,1108),6.9),((236,866,244,996),8.3),((97,543,279,556),8.2),((38,543,82,556),8.2),((291,493,303,537),8.0),((315,874,323,928),8.0),((516,974,552,980),6.7),((564,974,604,980),6.7),((355,1238,597,1245),7.2)): gap(0,A(*q[:2]),A(*q[2:]),h)
for q in ((38,212,114,222),(339,212,415,222),(684,44,692,120),(422,573,432,650),(592,662,601,722),(334,738,345,810),(492,738,502,810),(173,842,183,917),(616,948,692,958),(704,864,713,940),(1018,948,1093,958),(1005,1157,1015,1233)): gap(1,B(*q[:2]),B(*q[2:]),6.7)
# Slanted doorways: header only, as a thin slab along the line
SL=[(0,A(340,490),A(372,523),6.7),(0,A(335,552),A(367,527),6.7),(0,A(75,790),A(101,818),6.7),(1,B(510,829),B(570,889),6.7)]
fl=[]
for k,(ws,H) in enumerate(((W['one'],H1),(W['two'],H2))):
    F,caps=solid(ws,H);glass=[];gaps=[];flats=[]
    for f,x1,y1,x2,y2,t,lo,hi in O:
        if f!=k: continue
        block(F,x1,y1,x2,y2,hi,H);flats.append([x1,y1,x2,y2,round(hi,2),-1]);gaps.append([x1,y1,x2,y2,round(hi,2)])
        if lo>0: block(F,x1,y1,x2,y2,0,lo);flats.append([x1,y1,x2,y2,lo,1])
        if t=='w':
            if abs(x2-x1)>abs(y2-y1): m=round((y1+y2)/2,2);glass.append([x1,m,x2,m,lo,hi])
            else: m=round((x1+x2)/2,2);glass.append([m,y1,m,y2,lo,hi])
        caps+=[x1,y1,x2,y1,x2,y2,x1,y1,x2,y2,x1,y2]
    for f,a,b,hi in SL:
        if f!=k: continue
        L=math.hypot(b[0]-a[0],b[1]-a[1]);nx,ny=-(b[1]-a[1])/L*.17,(b[0]-a[0])/L*.17;c=[(a[0]+nx,a[1]+ny),(b[0]+nx,b[1]+ny),(b[0]-nx,b[1]-ny),(a[0]-nx,a[1]-ny)]
        c=c[::-1]
        for i in range(4): F.append([*[round(v,2) for v in (*c[i],*c[(i+1)%4])],hi,H,0])
        caps+=[round(v,2) for i in (0,1,2,0,2,3) for v in c[i]]
    if k==0:
        # The edge of the floor above, around the stairs and the open hall
        (a1,b1),(a2,b2)=B(432,168),B(686,566);F+=[[a2,b1,a1,b1,H1,UP,0],[a1,b1,a1,b2,H1,UP,0],[a1,b2,a2,b2,H1,UP,0],[a2,b2,a2,b1,H1,UP,0]]
    fl.append({'z':0 if k==0 else UP,'h':H,'f':F,'c':caps,'g':glass,'b':flats})
R=lambda f,q,c,o=0:[f,*(A if f==0 else B)(*q[:2]),*(A if f==0 else B)(*q[2:]),c,0,o]
WOOD,TILE,BATH,RUG,CARP,CONC,DECK='#3a2620','#7d614c','#7a624e','#b9b3aa','#b5a894','#a3a19b','#77594a'
floors=[R(0,*a) for a in (((30,320,337,550),WOOD),((337,320,613,526),WOOD),((30,550,243,852),TILE),((243,550,295,671),TILE),((243,671,318,852),TILE,1),((295,550,428,668),TILE),((337,526,428,550),TILE),((428,526,613,668),BATH),((376,668,613,776),RUG),((318,668,376,824),TILE,1),((376,776,457,824),TILE),((318,824,457,868),TILE),((457,776,613,940),WOOD),((425,868,457,940),WOOD),((318,868,425,940),TILE),((30,852,240,1006),WOOD),((240,852,318,876),TILE,1),((240,876,318,1006),TILE),((30,1006,234,1170),WOOD),((234,1006,323,1170),TILE),((323,940,613,1245),CONC),((613,910,680,1212),CONC),((236,1170,323,1230),CONC),((30,24,613,320),DECK,1))]
floors+=[R(1,q,c) for q,c in (((18,22,297,218),BATH),((297,22,590,163),CARP),((297,163,427,218),CARP),((18,218,427,656),CARP),((590,22,688,163),CARP),((688,22,1151,628),CARP),((427,566,688,656),CARP),((178,656,339,820),BATH),((339,656,498,820),BATH),((498,656,708,820),CARP),((498,820,708,953),CARP),((18,656,178,930),CARP),((178,820,498,930),CARP),((18,930,498,1138),CARP),((498,953,597,1138),CARP),((708,628,1151,953),CARP),((597,953,1151,1280),CARP))]
void=[B(427,163),B(688,566)]
# Doors that are closed in the photos: hinge, latch, height, and which way they swing
D=lambda f,a,b,h,s,c='#eeebe5',**k:{'f':f,'a':(A if f==0 else B)(*a),'b':(A if f==0 else B)(*b),'h':h,'s':s,'c':c,**k}
doors=[D(0,(311.5,1166),(268.5,1166),8.0,1,'#8b5c36'),D(0,(289.5,323.5),(247.5,323.5),6.75,-1,'#dfe3e2'),D(0,(294,657),(294,627),6.7,1,shut=1),D(0,(75,790),(101,818),6.65,-1),D(0,(372,523),(340,490),6.65,1),D(0,(335,552),(367,527),6.65,1),D(0,(549,668),(511,668),6.65,-1),D(1,(415,217),(339,217),6.65,1),D(1,(1010,1157),(1010,1233),6.65,1)]
# photo: room it belongs to
CAM={'08':'foyer','10':'living','11':'living','09':'office','14':'kitchen','15':'kitchen','16':'dining','19':'family','18':'family','17':'family','04':'deck','32':'deck','20':'primary','21':'primary','22':'primarybath','23':'primarybath','12':'bed2','13':'bath2','25':'loft','27':'bed3','26':'closet3','28':'bath3','30':'bed4','31':'bath4','29':'bed5'}
cams=[]
from PIL import Image
for n,r in CAM.items():
    x,y,z,h,f,hy,_=P0[n][:7];m=Image.open(HERE+f'../../photos/pine-and-paul/az/{n}.webp').size;s=1200/max(m);cams.append({'p':n,'r':r,'f':1 if n in ('25','26','27','28','29','30','31') else 0,'x':round(x,2),'y':round(y,2),'z':round(z,2),'h':round(math.degrees(h)%360,2),'l':round(f/1200,4),'cy':round(hy/(m[1]*s),4),'w':m[0],'ht':m[1]})
ROOM={'foyer':('Foyer',0,A(236,1006),A(315,1163)),'office':('Office',0,A(38,1010),A(231,1163)),'living':('Living room',0,A(38,856),A(236,1003)),'kitchen':('Kitchen',0,A(38,671),A(315,850)),'dining':('Dining area',0,A(38,556),A(291,668)),'family':('Family room',0,A(38,328),A(335,543)),'primary':('Primary bedroom',0,A(340,328),A(608,523)),'primarybath':('Primary bath',0,A(430,529),A(608,665)),'closet':('Walk-in closet',0,A(379,671),A(608,774)),'bed2':('Bedroom 2',0,A(458,780),A(608,936)),'bath2':('Bath 2',0,A(377,780),A(453,866)),'deck':('Covered deck',0,A(36,26),A(608,320)),'garage':('Garage',0,A(330,944),A(606,1238)),'loft':('Loft',1,B(692,36),B(1136,628)),'bed3':('Bedroom 3',1,B(32,222),B(422,652)),'closet3':('Closet',1,B(299,36),B(584,212)),'bath3':('Bath 3',1,B(32,36),B(290,212)),'bed4':('Bedroom 4',1,B(32,824),B(592,1123)),'bath4':('Bath 4',1,B(184,660),B(492,816)),'bed5':('Bedroom 5',1,B(600,958),B(1006,1266)),'bed6':('Bedroom 6',1,B(712,636),B(1136,948))}
# Furniture and built-ins: x from, x to, y from, y to, bottom, height, color
Q=[]
def bx(f,x1,x2,y1,y2,z,h,c,**k): Q.append({'f':f,'x':round((x1+x2)/2,2),'y':round((y1+y2)/2,2),'w':round(x2-x1,2),'d':round(y2-y1,2),'h':h,'c':c,**({'z':z} if z else {}),**k})
SOFA='#b7afa4'
bx(0,7.0,11.2,7.3,11.2,0,1.5,SOFA);bx(0,.7,4.9,1,12.6,0,1.45,SOFA);bx(0,.6,1.9,1,12.6,1.45,1.3,SOFA);bx(0,4.9,12.8,1.5,5.4,0,1.45,SOFA);bx(0,1.9,12.8,.8,2.2,0,2.75,SOFA)
bx(0,18.8,21.4,5.16,11.6,0,9.1,'#e3e0dc');bx(0,17.95,18.8,6.4,10.4,0,4.3,'#1f1f22')
bx(0,6.6,12.1,17.9,22.9,2.35,.7,'#dfe3e2',**{'pass':0});bx(0,.56,2.4,18.1,22.7,0,2.9,'#e4e2de')
bx(0,6.9,14.75,26.0,29.0,0,3.0,'#e6e5e2');bx(0,.56,2.6,27.4,32.7,0,3.0,'#e9e8e6');bx(0,.56,1.75,27.4,32.7,4.6,3.1,'#eceae7');bx(0,.56,3.1,24.6,27.4,0,5.9,'#85878c');bx(0,5.0,14.4,34.75,37,0,3.0,'#e9e8e6');bx(0,5.0,14.4,35.85,37,4.6,3.2,'#eceae7')
bx(0,4.6,9.6,44.4,47.5,0,1.5,'#c58f33');bx(0,4.6,9.6,46.3,47.5,1.5,1.2,'#c58f33');bx(0,4.6,10.9,37.75,40.4,0,1.5,'#c58f33');bx(0,4.6,10.9,37.75,38.9,1.5,1.3,'#c58f33');bx(0,.8,2.5,40.7,44.0,0,2.9,'#a97b34');bx(0,1.0,2.1,41.3,43.4,2.9,1.35,'#4b5a4c');bx(0,11.9,14.0,44.4,46.8,0,2.3,'#2f3e5f')
bx(0,3.4,10.6,48.35,51.3,0,1.5,'#8f9a80');bx(0,3.4,10.6,48.35,49.6,1.5,1.3,'#8f9a80');bx(0,5.6,7.2,55.2,57,0,2.5,'#24211f');bx(0,2.6,12.2,56.5,58.6,2.25,.18,'#3b3028')
bx(0,34.2,40.2,3.6,9.9,0,2.2,'#dcd8d0');bx(0,29.8,33.2,4.1,10.2,0,1.45,'#8ea3a6');bx(0,32.2,33.3,4.1,10.2,1.45,1.25,'#8ea3a6')
bx(0,36.4,40.3,19.1,24.1,0,1.95,'#e8e8e6');bx(0,36.4,40.3,18.2,19.1,0,3.7,'#7c6a52');bx(0,28.0,33.4,22.0,24.1,0,2.9,'#2c2624');bx(0,28.0,29.5,17.6,18.9,0,6.7,'#2b2725')
bx(0,30.2,34.6,32.1,33.9,0,6.8,'#a9abae');bx(0,38.2,40.2,37.4,42.9,0,2.6,'#e6e7ea')
bx(1,27.1,36.8,31.5,32.8,0,2.7,'#4a4643');bx(1,27.1,36.8,29.4,31.5,0,1.5,'#4a4643');bx(1,27.0,30.4,26.4,29.4,0,1.5,'#4a4643');bx(1,27.4,36.4,19.9,21.4,0,2.2,'#24211f');bx(1,28.4,34.2,35.4,38.9,0,2.1,'#23262b')
bx(1,.6,7.9,31.3,37.0,0,2.05,'#1c2a41');bx(1,7.9,9.5,32.7,35.6,0,1.5,'#cfc4b4');bx(1,1.3,4.8,38.5,41.5,0,1.45,'#cdbfae');bx(1,11.7,14.5,30.0,35.6,0,2.75,'#1d1b1b')
bx(1,.5,3.5,19.8,21.8,0,2.75,'#2c2624');bx(1,4.2,5.5,19.8,22.0,0,1.45,'#ececea');bx(1,6.2,9.8,20.8,26,0,1.6,'#ececea')
bx(1,.6,8.4,51.5,57.0,0,2.0,'#b99f7d');bx(1,9.8,14.8,56.9,58.7,0,2.4,'#ececea');bx(1,17.2,20.4,51.4,58.4,2.2,.3,'#efefef')
bx(1,28.0,35.3,54.5,60.5,0,2.1,'#3f332c');bx(1,20.9,26.0,60.4,63.2,0,1.5,'#39332f')
bx(1,11.8,17.0,42.2,44.2,0,2.7,'#5a3b28');bx(1,6.1,8.5,42.5,47.5,0,1.5,'#ececea')
bx(1,14.9,20.2,38.5,38.8,0,3.1,'#eceae7');bx(1,19.85,20.2,27.7,38.5,0,3.1,'#eceae7')
# The deck: rail, posts, hot tub, and the shade over it. Beyond it, the yard and the sky
WD='#4b3a31'
for x1,x2,y1,y2 in ((5.4,40.5,-20.8,-20.6),(.3,.5,-20.7,0),(40.4,40.6,-20.7,-8),(40.4,40.6,-3.6,0)): bx(0,x1,x2,y1,y2,2.7,.35,WD)
for x in (.4,21,40.5):
    for y in (-20.65,-11.4,-2.4): bx(0,x-.25,x+.25,y-.25,y+.25,0,9.2,WD)
bx(0,31.2,38.6,-19.6,-12.6,0,3.0,'#2c2826');bx(0,24.2,30.4,-20.2,-17.2,0,2.0,'#2f2b2a')
ST=[[18.9,24.5,19.5,27.7,.6],[19.5,24.5,20.1,27.7,1.2],[20.1,24.5,24.05,27.7,1.8]]+[[20.1,round(27.7+i*.786,2),24.05,round(27.7+(i+1)*.786,2),round(1.8+(i+1)*.607,2)] for i in range(14)]
far=[[100,-95,-60,-95],[-60,-95,-60,30],[100,30,100,-95]]
floors.append([1,void[0][0],void[0][1],void[1][0],void[1][1],CARP,0,2])
json.dump({'box':Q,'steps':[{'f':0,'s':ST,'c':'#b5a894'}],'stairs':[[18.0,26.2,0],[19.4,26.2,.6],[21.9,26.3,1.8],[22.1,28.2,2.2],[22.1,38.2,10.0],[22.1,39.6,10.3]],'far':far,'lawn':[-60,-95,100,0,-2.6],'shade':[.2,-20.8,40.6,0,9.3],'floors':fl,'floor':floors,'void':[*void[0],*void[1]],'doors':doors,'cams':cams,'rooms':{k:[v[0],v[1],*v[2],*v[3]] for k,v in ROOM.items()},'up':UP},open(OUT,'w'),separators=(',',':'))
import os;print(os.path.getsize(OUT)//1024,'KB',[len(f['f']) for f in fl],'faces',[len(f['c'])//6 for f in fl],'top triangles',len(cams),'photos')
