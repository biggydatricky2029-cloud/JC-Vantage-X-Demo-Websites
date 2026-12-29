# 8506 Millway: one story, empty. Every room measured from the photos; doors, sills and ceilings all come out at standard heights
import sys,json,math,os;sys.path.insert(0,'@REPO@/tools/walkthrough')
import mk;from mk import bx
W='@WORK@/';mk.SITE='@SITE@';mk.P=W+'plan-out/'
os.makedirs(mk.P+'custom/@SITE@/homes',exist_ok=True);os.path.exists(mk.P+'photos') or os.symlink('@REPO@/photos',mk.P+'photos')
OAK,HEX,MARBLE,GREY='#b79a7c','#9b9a97','#cfc8bd','#8d8784';D=6.72;H=10.75
# the main rooms were solved together to a third of a pixel (joint.py); this moves them so the living room's west wall is x=0
OX,OY=-.37,-.35
G={'h':H,'sill':OAK,'rooms':{
 'living':('Living room',[(-.05,-.35,16.44,15.75)],OAK,'open'),'foyer':('Front hall',[(12.48,15.65,16.44,19.0),(13.72,18.9,16.44,27.75)],OAK,'open'),
 'dining':('Dining room',[(16.68,-.37,25.13,10.15)],HEX,'open'),'kitchen':('Kitchen',[(25.03,-.37,35.17,13.1),(22.43,10.05,25.13,13.1)],HEX,'open'),
 'hall':('Hall',[(-3.55,11.95,-.55,26.15)],OAK,'open'),'primary':('Main bedroom',[(-14.62,-.85,-.65,11.52)],OAK,'open'),
 'bath':('Main bath',[(-14.7,11.95,-7.5,22.95)],MARBLE,'open'),'shower':('',[(-7.6,12.0,-4.3,16.1)],MARBLE,'open'),
 'hallbath':('Hall bath',[(0,16.38,6.0,21.7),(5.95,16.7,11.35,21.7)],GREY,'open'),'bed2':('Bedroom',[(1.0,22.1,13.3,32.7),(0,22.1,1.1,25.75)],OAK,'open'),'bed3':('Bedroom',[(-14.6,23.7,-4.0,32.7),(-7.3,22.4,-4.0,23.8)],OAK,'open')},
 'open':[((16.43,-.35,16.69,10.27),7.97),((17.0,-2.3,25.08,-.36),6.93),((-.56,12.8,-.04,15.7),6.75),((-3.5,11.51,-.85,11.96),D),((-12.05,11.51,-9.75,11.96),D),((-.56,19.75,.01,21.6),D),((-.56,22.5,.01,25.05),D),((-4.01,22.9,-3.54,25.7),D)],
 'win':[((18.43,-2.81,23.5,-2.29),1.95,6.75),((25.65,-.88,27.52,-.36),3.8,6.7),((27.89,-.88,29.74,-.36),3.8,6.7),((30.1,-.88,31.97,-.36),3.8,6.7),((10.1,-.86,15.91,-.34),.04,6.6),
  ((1.6,32.69,6.9,33.21),3.0,6.85),((-9.85,32.69,-4.8,33.21),3.05,6.75),((-15.11,26.9,-14.59,30.3),3.0,6.85),((-15.11,7.96,-14.59,10.72),3.0,6.9),((-15.21,19.95,-14.69,21.5),4.75,6.9)],
 'ext':[((13.76,27.74,16.2,28.25),D)]}
Q=[];CAB,TOP,SS='#e9e9e8','#ecebe8','#8f9194'
def run(x1,x2,y1,y2,s,fr,over,h=2.98,c=CAB,t=TOP):
    bx(Q,0,x1,x2,y1,y2,0,round(h-.1,2),c,s=s,fr=fr);l,r_,a,b=over;bx(Q,0,x1-l,x2+r_,y1-a,y2+b,round(h-.1,2),.1,t,s='slab')
# sink run, range wall, and the run beside the fridge
def lean(x0,y0,x1,y1,z,h,c,th=.1,pic=1,**k): # a thin upright piece from one point to another
    L=math.hypot(x1-x0,y1-y0);cx,cy=(x0+x1)/2,(y0+y1)/2;bx(Q,0,cx-L/2,cx+L/2,cy-th/2,cy+th/2,z,h,c,a=round(math.degrees(math.atan2(y1-y0,x1-x0)),2),pic=pic,**k)
run(25.13,27.37,-.37,1.68,'lower','B',(.3,0,0,.05));bx(Q,0,27.37,29.4,-.37,1.7,0,2.88,SS,s='dish',fr='B');bx(Q,0,27.37,29.4,-.37,1.73,2.88,.1,TOP,s='slab');run(29.4,33.1,-.37,1.68,'lower','B',(0,0,0,.05))
run(33.06,35.17,1.68,5.18,'lower','L',(.05,0,0,0));run(33.06,35.17,7.68,13.1,'lower','L',(.05,0,0,0));run(28.1,33.1,11.06,13.1,'lower','T',(0,0,.05,0))
bx(Q,0,32.97,35.17,5.2,7.66,0,3.03,'#7d8083',s='range',fr='L');bx(Q,0,34.93,35.17,5.2,7.66,3.03,.68,'#8f9194',s='guard',fr='L');bx(Q,0,33.98,35.17,5.18,7.67,4.58,1.45,'#7f8285',s='micro',fr='L')
bx(Q,0,34.22,35.17,-.37,5.17,4.53,3.44,CAB,s='upper',fr='L');bx(Q,0,34.22,35.17,5.17,7.67,6.04,1.93,CAB,s='upper',fr='L');bx(Q,0,34.22,35.17,7.67,11.22,4.53,3.44,CAB,s='upper',fr='L');bx(Q,0,28.14,32.83,11.95,13.1,4.53,3.44,CAB,s='upper',fr='T')
lean(34.22,11.22,32.83,11.95,4.53,3.44,CAB,s='upper',fr='B')
bx(Q,0,25.01,28.1,10.2,13.1,.05,5.82,'#85888b',s='fridge',fr='T');bx(Q,0,25.18,28.14,11.04,13.1,6.04,1.93,CAB,s='upper',fr='T');bx(Q,0,22.75,25.18,11.17,13.1,0,7.97,CAB,s='panel',fr='T')
bx(Q,0,35.11,35.17,-.3,11.9,2.98,1.55,'#e6e4e0',s='tile',fr='L');bx(Q,0,25.13,34.2,-.37,-.31,2.98,.8,'#e6e4e0',s='tile',fr='B')
# the bay's slanted sides
WALL_='#e4e4e2';lean(24.21,-2.3,25.1,-.37,0,6.93,WALL_);lean(17.93,-2.3,17.0,-.37,0,6.93,WALL_)
# fireplace: legs, header, raised hearth and mantel around the tile
W_='#ece4dc'
for x0,x1,z,h in ((2.12,2.89,0,4.93),(6.87,7.66,0,4.93),(2.89,6.87,4.17,.76),(2.89,6.87,0,.88)): bx(Q,0,x0,x1,-.35,.09,z,h,W_,pic=1)
bx(Q,0,1.74,8.03,-.35,.35,4.93,.17,W_,pic=1)
# open doors
for q in ((.0,21.68,1.88,20.2),(.05,22.44,2.67,22.44),(-4.05,22.98,-6.62,23.03),(-.97,11.45,-.97,8.88)): lean(*q,0,6.7,'#dfdedb',th=.1)
# front door, closet door, barn door, linen cabinet
bx(Q,0,13.76,16.2,27.86,27.96,0,6.72,'#6a4327',pic=1);
bx(Q,0,-14.5,-12.05,11.35,11.45,0,6.95,'#ececea',leaf=1);bx(Q,0,-3.5,-.65,26.05,26.15,0,7.2,'#dfe1e0',leaf=1)
# main bath: two vanities, the tub, the toilet
bx(Q,0,-14.7,-13.13,13.6,17.36,.55,1.75,'#4a3530',s='vanity',fr='R',t='white');bx(Q,0,-14.7,-13.03,13.55,17.42,2.3,.3,'#f1f0ee',pic=1);bx(Q,0,-14.7,-13.13,17.92,20.4,.55,1.75,'#4a3530',s='vanity',fr='R',t='white');bx(Q,0,-14.7,-13.03,17.87,20.46,2.3,.3,'#f1f0ee',pic=1)
bx(Q,0,-14.7,-14.65,13.0,19.8,3.35,3.3,'#d9dad8',s='mirror',fr='R')
# the shower's stone tile, where no photo looked
ST='#d3cfc6';bx(Q,0,-4.36,-4.3,12.0,16.1,0,7.9,ST,s='stonetile',fr='L');bx(Q,0,-7.6,-4.36,12.0,12.06,0,7.9,ST,s='stonetile',fr='B');bx(Q,0,-7.6,-4.36,16.04,16.1,0,7.9,ST,s='stonetile',fr='T')
# hall bath: vanity, toilet, tub
bx(Q,0,1.95,5.98,16.38,17.8,0,2.8,'#c9cacb',s='vanity',fr='B',t='white');bx(Q,0,1.87,6.0,16.38,17.88,2.8,.1,'#dcdad6',s='slab',t='white');bx(Q,0,8.7,11.35,16.7,21.7,0,1.85,'#f1f0ee')
# ceilings: the living room rises to a ridge, the rest are flat
S=[];lv=lambda x0,y0,x1,y1,z:S.append({'f':0,'p':[[x0,y1,z],[x1,y1,z],[x1,y0,z],[x0,y0,z]]});E8,RY,RZ=8.0,7.65,10.62;k=(RZ-E8)/(RY+.35)
S+=[{'f':0,'p':[[-.1,RY,RZ],[16.6,RY,RZ],[16.6,-.45,E8-.1*k],[-.1,-.45,E8-.1*k]]},{'f':0,'p':[[-.1,15.8,E8-.05*k],[16.6,15.8,E8-.05*k],[16.6,RY,RZ],[-.1,RY,RZ]]}]
lv(12.4,15.75,16.6,27.85,E8);lv(16.6,-.47,35.3,10.2,7.98);lv(22.35,10.15,35.3,13.2,7.98);lv(-3.6,11.85,-.35,26.25,8.1);lv(-14.7,-.95,-.5,11.62,8.1);lv(-14.8,11.85,-7.4,23.05,8.0);lv(-7.6,11.9,-4.2,16.2,7.9);lv(-.1,16.28,11.45,21.8,8.05);lv(-.1,22.0,13.4,32.8,8.1);lv(-14.7,22.3,-3.9,32.8,8.1)
# cameras
A={c['p']:c for c in json.load(open(W+'main-millway.json'))['cams']};B=json.load(open(W+'west-millway.json'));POS={'03':(-2.55,-.2,4.22),'22':(11.1,23.45,4.22),'23':(-12.8,24.2,4.22),'02':(-10.9,11.62,4.22),'13':(-11.6,17.28,4.22),'19':(.35,19.43,4.22)}
R={'04':'dining','05':'dining','07':'kitchen','06':'living','10':'living','09':'living','08':'living','19':'hallbath','22':'bed2','23':'bed3','03':'primary','02':'bath','13':'bath'}
CAM={p:(r,0,(0,0,4.2,0,.5,.4035),(0,0,0)) for p,r in R.items()};mk.build('8506 Millway','millway',[G],CAM,box=Q,slabs=S);J=json.load(open(mk.P+'custom/@SITE@/homes/millway.json'));FIX=json.load(open(W+'cams-millway.json')) if os.path.exists(W+'cams-millway.json') else {}
for c in J['cams']:
    p=c['p']
    if p in A: c.update({q:A[p][q] for q in('x','y','z','h','t','r2','cx','cy','l')})
    else: b=B[p];x,y,z=POS[p];c.update(x=x,y=y,z=z,h=round(b['h']+(90 if p=='19' else 0),3)%360,t=round(b['t'],3),r2=round(b['r2'],3),cx=round(b['cx'],5),cy=round(b['cy'],5),l=round(b['l'],4))
    c.update(FIX.get(p,{}))
# floors of the openings match the room they belong to
for f in J['floor']:
    q=f[1:5]
    if q[0]==16.43 or q[1]==-2.3: f[5]=HEX
    if q[:2]==[-12.0,11.49]: f[5]=OAK
J['doors']=[{'f':0,'a':[-4.0,-.8],'b':[-1.5,-.8],'h':6.7,'s':1,'c':'#e6e3de','new':1,'shut':1}]
json.dump(J,open(W+'millway.json','w'),separators=(',',':'));print(len(Q),'pieces',len(J['cams']),'cameras')
