# 1501 Ridge Harbor: great room, kitchen, dining nook and main bedroom, measured from twelve listing photos (first.py, marks, tie.py, flat.py, flatrule.py)
import sys,json,math,os;sys.path.insert(0,'@REPO@/tools/walkthrough')
import mk;from mk import bx
W='@WORK@/';mk.SITE='@SITE@';mk.P=W+'plan-out/'
os.makedirs(mk.P+'custom/@SITE@/homes',exist_ok=True);os.path.exists(mk.P+'photos') or os.symlink('@REPO@/photos',mk.P+'photos')
OAK,NAVY,LAV,WOOD,WHITE='#8a6147','#1f3458','#c9cfdd','#b98a5c','#e9e9e8';H=14.95
EX,SY,WX=3.75,23.05,-19.82 # fireplace wall, patio wall, navy wall
G={'h':H,'sill':OAK,'rooms':{
 'living':('Living room',[(WX,6.86,EX,19.08),(-10.75,19.0,EX,SY)],OAK,'open'),
 'dining':('Dining nook',[(-11.0,0,0,6.61)],OAK,'open'),
 'kitchen':('Kitchen',[(-22.2,-.85,-11.35,6.61)],OAK,'open'),
 'niche':('',[(-22.2,6.5,-20.08,9.0)],OAK,'open'),
 'bed':('Main bedroom',[(-23.57,19.45,-11.03,31.3)],OAK,'open'),'bath':('',[(-23.6,16.9,-21.4,19.02)],OAK,'open')},
 'poly':[[(-13.2,19.0),(-10.7,19.0),(-10.7,21.72)],[(WX+.05,12.0),(-22.2,14.72),(-20.35,16.55),(-20.4,19.08),(WX+.05,19.08)],[(-22.2,14.78),(WX,12.0),(-22.0,9.85),(-24.4,12.55)],
  # the doorway on the diagonal
  [(-11.32,21.0),(-12.86,19.36),(-13.4,19.86),(-11.72,21.65)]],
 'minus':[[(-12.95,19.45),(-10.95,21.9),(-10.95,23),(-10.6,24),(-11.02,24),(-11.02,21.9),(-13.4,19.5)]],
 'open':[((-22.2,6.6,0,6.87),8.0),((-20.09,6.8,WX+.01,9.0),8.0),((-11.5,1.29,-10.8,6.61),H),((-23.38,18.95,-21.48,19.5),6.72)],
 'win':[((-6.95,23.03,-1.5,23.56),.06,6.55)],
 'ext':[]}
Q=[]
def part(*a,**k): bx(Q,0,*a,**k)
def lean(x0,y0,x1,y1,z,h,c,th=.1,pic=1,**k): # a thin upright piece from one point to another
    L=math.hypot(x1-x0,y1-y0);cx,cy=(x0+x1)/2,(y0+y1)/2;bx(Q,0,cx-L/2,cx+L/2,cy-th/2,cy+th/2,z,h,c,a=round(math.degrees(math.atan2(y1-y0,x1-x0)),2),pic=pic,**k)
# fireplace: stone below, cedar above, navy sides, hearth and mantel
part(1.74,EX,11.86,18.08,4.2,H-4.2,NAVY);part(1.66,1.74,11.83,18.1,4.24,H-4.24,WOOD,pic=1);part(1.42,EX,11.83,18.07,0,4.2,'#d8d4cc',s='stone',fr='L');part(-.16,1.42,11.95,17.93,0,.57,'#cfcac0',s='stone',fr='L');part(.74,1.6,13.0,16.92,3.85,.4,'#c79a63',pic=1)
# cabinets and shelves either side of it
for y0,y1,s0,s1 in ((6.86,11.83,6.86,11.86),(18.1,SY,18.08,SY)):
    part(1.76,EX,y0,y1,0,3.04,'#c08f5e',s='plank',fr='L');part(1.66,EX,y0,y1,3.04,.17,WHITE,s='slab',t='white');part(2.68,EX,s0,s1,5.88,.31,'#b58a5f',pic=1);part(2.68,EX,s0,s1,4.64,.28,'#b58a5f',pic=1)
# kitchen: the run under the window, the corner, the range and microwave, uppers, fridge and the panel beside it
CAB='#f0f0ef'
part(-22.2,-13.86,-.85,1.2,0,2.86,CAB,s='flat',fr='B');part(-22.2,-13.86,-.85,1.27,2.86,.12,CAB,s='slab',t='white');part(-22.2,-20.1,1.2,5.46,0,2.86,CAB,s='flat',fr='R');part(-22.2,-20.03,1.27,5.46,2.86,.12,CAB,s='slab',t='white')
part(-13.84,-11.36,-.85,1.32,0,2.98,'#26282b',s='range',fr='B');part(-13.84,-11.36,-.85,-.62,2.98,.98,'#26282b',s='guard',fr='B')
part(-13.84,-11.36,-.85,.46,4.1,1.44,'#f1f1f0',s='micro',fr='B');part(-13.84,-11.36,-.85,.2,5.56,1.5,CAB,s='flatup',fr='B');part(-15.06,-13.84,-.85,.2,4.42,2.64,CAB,s='flatup',fr='B')
part(-21.2,-18.42,-.85,.2,4.42,2.64,CAB,s='flatup',fr='B');part(-22.2,-21.15,-.85,5.46,4.42,2.64,CAB,s='flatup',fr='R')
part(-22.2,-19.86,5.46,5.82,0,8.0,NAVY);part(-22.2,-19.98,5.95,8.93,0,5.8,'#eef0f1',s='fridge',fr='R');part(-22.2,-21.05,5.84,9.0,6.0,1.5,CAB,s='flatup',fr='R')
# the pier between kitchen and nook is left standing by the rooms; the bar runs along the wall side, then turns at 45 degrees
PINE,KNEE='#c98f55','#efefee'
part(-14.04,-11.8,4.3,7.0,0,2.86,CAB,s='flat',fr='L');lean(-12.43,6.58,-15.88,10.03,0,2.86,CAB,th=2.37,pic=0,s='flat',fr='B');part(-16.75,-15.2,9.3,11.46,0,2.86,CAB)
part(-14.1,-12.0,4.26,7.0,2.86,.12,KNEE,s='slab',t='white');lean(-12.43,6.58,-15.88,10.03,2.86,.12,KNEE,th=2.42,pic=0,s='slab',t='white');part(-16.8,-15.2,9.2,11.4,2.86,.12,KNEE,s='slab',t='white')
# the pine-faced side, a little higher, with the bar top on it
part(-12.15,-11.66,4.33,7.62,0,3.4,PINE,pic=1,s='pine',fr='R');lean(-11.84,7.6,-15.86,11.4,0,3.4,PINE,th=.42,s='pine',fr='T');lean(-15.72,11.52,-16.86,11.62,0,3.4,PINE,th=.3,s='pine',fr='T')
part(-12.2,-10.62,4.22,7.6,3.4,.18,WHITE,s='slab',t='white',own=1);lean(-10.95,7.36,-15.75,12.05,3.4,.18,WHITE,th=1.5,pic=0,s='slab',t='white',own=1);part(-16.92,-15.2,11.2,12.62,3.4,.178,WHITE,s='slab',t='white',own=1)
# cedar post at the stairs, ridge beam, the header over the stairs, and the one over the bedroom door
part(-19.97,-19.79,11.76,11.99,0,13.2,'#b27a4a',pic=1);part(-22.5,1.7,14.72,15.12,13.72,.95,'#a86f45',pic=1)
lean(-19.9,12.0,-22.17,14.75,8.0,H-8,'#d9d7d5',th=.12);lean(-11.0,21.44,-13.05,19.3,6.72,H-6.72,NAVY,th=.12)
lean(-11.31,21.74,-13.4,19.56,6.72,H-6.72,'#c5cddb',th=.1,pic=0,own=1)
# white casing round the bedroom door, on both sides
TR='#ecedf0'
def casing(ax,ay,bx_,by,nx,ny,h=6.7,w=.2):
    L=math.hypot(bx_-ax,by-ay);u=((bx_-ax)/L,(by-ay)/L)
    for s0,s1 in ((-w,0),(L,L+w)): lean(ax+u[0]*s0+nx,ay+u[1]*s0+ny,ax+u[0]*s1+nx,ay+u[1]*s1+ny,0,h,TR,th=.07,pic=0,own=1)
    lean(ax-u[0]*w+nx,ay-u[1]*w+ny,bx_+u[0]*w+nx,by+u[1]*w+ny,h,w,TR,th=.07,pic=0,own=1)
casing(-11.12,21.3,-12.76,19.5,.02,-.02);casing(-11.42,21.62,-13.12,19.74,-.03,.03)
# the bathroom door, standing open into the bedroom
lean(-23.32,19.58,-23.36,21.5,0,6.7,'#d79a5f',th=.12)
# bedroom beam
part(-17.7,-17.3,19.46,31.29,10.3,.62,'#a4714c',pic=1)
# the patio doors' dark frame, the rod and its curtains
BR_='#2e2925'
for x0,x1,z,h in ((-6.95,-1.5,6.45,.12),(-6.95,-1.5,.04,.1),(-6.95,-6.83,.1,6.4),(-1.62,-1.5,.1,6.4),(-4.33,-4.19,.1,6.4)): part(x0,x1,22.98,23.06,z,h,BR_)
part(-9.75,1.2,22.72,22.78,6.98,.07,BR_)
part(-.75,1.18,22.62,22.92,.06,7.06,'#c9d3ec',s='drape',fr='T');part(-9.66,-7.62,22.62,22.92,.06,7.06,'#c9d3ec',s='drape',fr='T');part(-1.6,-1.15,22.66,22.9,.06,7.0,'#e9e7e3',s='sheer',fr='T');part(-7.55,-6.8,22.66,22.9,.06,7.0,'#e9e7e3',s='sheer',fr='T')
part(-9.95,-9.12,.05,.32,.06,7.1,'#c9d3ec',s='drape',fr='B');part(-1.68,-.62,.05,.32,.06,7.1,'#c9d3ec',s='drape',fr='B')
# the bedroom's sheer curtains and their rod
part(-13.45,-12.5,30.98,31.2,.25,6.72,'#23467e',s='sheer',fr='T');part(-21.75,-20.25,30.98,31.2,.25,6.72,'#23467e',s='sheer',fr='T');part(-22.5,-12.2,31.03,31.09,6.98,.06,'#26262a')
# the closet door at the end of the hall
part(-20.42,-20.31,16.95,18.88,0,6.62,'#b4906c',own=1)
for y0,y1,z,h in ((16.74,16.95,0,6.62),(18.88,19.06,0,6.62),(16.74,19.06,6.62,.22)): part(-20.42,-20.29,y0,y1,z,h,TR,own=1)
# rugs, so what the furniture hid of them is still rug
part(-9.76,-1.52,9.42,19.86,0,.04,'#c4c9cf',pic=1);part(-22.2,-13.4,22.6,30.65,0,.04,'#8b8f97',pic=1)
S=[]
def lv(x0,y0,x1,y1,z): S.append({'f':0,'p':[[x0,y1,z],[x1,y1,z],[x1,y0,z],[x0,y0,z]]})
# ceilings: 8 feet over kitchen and nook; the great room rises 7 in 12 to a ridge; the bedroom 6 in 12 the other way
lv(-22.3,-.95,.1,6.7,8.0);lv(-22.3,6.5,WX-.02,9.1,8.0);lv(-24.8,9.6,-19.86,14.9,8.02);E8,RY,RZ=10.02,14.94,14.72;k=(RZ-E8)/(RY-6.86)
S+=[{'f':0,'p':[[-23,RY,RZ],[EX+.1,RY,RZ],[EX+.1,6.76,E8-.1*k],[-23,6.76,E8-.1*k]]},{'f':0,'p':[[-23,SY+.1,E8-.1*k],[EX+.1,SY+.1,E8-.1*k],[EX+.1,RY,RZ],[-23,RY,RZ]]}]
BR,BZ,BE=-17.4,10.96,7.87;kb=(BZ-BE)/(BR+23.6)
S+=[{'f':0,'p':[[-23.7,31.5,BE-.1*kb],[BR,31.5,BZ],[BR,19.4,BZ],[-23.7,19.4,BE-.1*kb]]},{'f':0,'p':[[BR,31.5,BZ],[-10.95,31.5,BE-.1*kb],[-10.95,19.4,BE-.1*kb],[BR,19.4,BZ]]}]
A={c['p']:c for c in json.load(open(W+'main-harbor.json'))['cams']+json.load(open(W+'bed-harbor.json'))['cams']}
R={'05':'dining','07':'dining','12':'dining','13':'kitchen','14':'kitchen','11':'living','06':'living','08':'living','09':'living','10':'living','15':'bed','16':'bed'}
CAM={p:(r,0,(0,0,4.4,0,.5,.404),(0,0,0)) for p,r in R.items()};mk.build('1501 Ridge Harbor','harbor',[G],CAM,box=Q,slabs=S);J=json.load(open(mk.P+'custom/@SITE@/homes/harbor.json'))
for c in J['cams']: c.update({q:round(A[c['p']][q],5) for q in('x','y','z','h','t','r2','cx','cy','l')})
J['floor']+=[[0,-13.4,18.9,-10.6,21.9,OAK,0,0],[0,-24.6,9.6,WX+.02,19.12,OAK,0,0]]
J['doors']=[{'f':0,'a':[-13.03,19.66],'b':[-11.35,21.54],'h':6.7,'s':1,'c':'#d2a36c','new':1},{'f':0,'a':[-23.53,22.42],'b':[-23.53,24.44],'h':6.7,'s':1,'c':'#dca268','new':1,'shut':1}]
json.dump(J,open(W+'harbor.json','w'),separators=(',',':'));print(len(Q),'pieces',len(J['cams']),'cameras',len(J['floor']),'floors')
