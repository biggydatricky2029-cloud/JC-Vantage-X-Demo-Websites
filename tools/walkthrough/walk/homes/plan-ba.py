# 2017 Balsam: three rooms measured from one photo each, and the hall between them. Writes ba.json
import sys,json,math;sys.path.insert(0,'@REPO@/tools/walkthrough')
import mk;from mk import bx
TILE,WOOD,DARK,BATH='#a87b58','#b39a7f','#6b4a34','#c9b79a'
G={'h':11.5,'sill':TILE,'rooms':{
 'living':('Living and dining',[(0,0,14.57,31)],TILE,'open'),'kitchen':('Kitchen',[(5.0,31.5,14.1,53.1)],WOOD,'open'),'nook':('',[(5.0,53.0,14.1,55.2)],WOOD,'open'),
 'hall':('Hall',[(-4.5,8.6,-.4,17)],TILE,'open'),'hall2':('',[(-14,13.4,-4.4,17)],TILE,'open'),'bath':('Bath',[(-14,3.5,-7.1,13)],DARK,'open'),'tub':('Tub room',[(-6.7,2.5,-.8,8.1)],BATH,'open')},
 'open':[((-.41,9.8,.01,12.1),7.67),((6.6,30.99,11.4,31.51),7.6),((-11.8,12.99,-8.6,13.41),7.2),((-7.11,6.05,-6.69,8.35),7.0)]}
# the bay: straight across, then two slanted sides
G['minus']=[[(0,0),(5.05,0),(0,3.75)],[(5.0,53.0),(7.2,55.21),(5.0,55.21)],[(14.1,53.0),(14.1,55.21),(11.9,55.21)]]
Q=[]
bx(Q,0,12.05,14.1,35.3,47.75,0,3.0,'#ece8e0');bx(Q,0,13.0,14.1,35.0,44.8,4.8,4.4,'#ece8e0');bx(Q,0,13.0,14.1,44.9,47.85,3.0,3.2,'#ece8e0');bx(Q,0,9.25,11.7,35.4,37.9,0,3.0,'#ece8e0')
bx(Q,0,-12.6,-7.1,3.5,5.27,0,2.8,'#3a1c14');bx(Q,0,-3.2,-.8,2.5,8.1,0,1.6,'#eceae6')
Q.append({'f':0,'x':3.35,'y':2.75,'w':5.2,'d':1.5,'h':.95,'c':'#cfc6b6','a':-36.6})
CAM={'04':('living',0,(11.65,21.2,4.3,332.0,.5,.405),(0,0,0)),'01':('kitchen',0,(7.1,34.5,4.6,166.703,.3693,.75),(0,0,0)),'00':('bath',0,(-12.0,10.95,4.25,32.1,.41,.463),(0,0,0))}
S=[];lv=lambda x0,y0,x1,y1,z:S.append({'f':0,'p':[[x0,y1,z],[x1,y1,z],[x1,y0,z],[x0,y0,z]]})
c=lambda x:11.35-.2575*x
S.append({'f':0,'p':[[-.1,31.1,c(-.1)],[14.67,31.1,c(14.67)],[14.67,-.1,c(14.67)],[-.1,-.1,c(-.1)]]});lv(4.9,31.4,14.2,55.3,9.4);lv(-4.6,8.5,-.3,17.1,8.2);lv(-14.1,13.3,-4.3,17.1,8.2);lv(-14.1,3.4,-7.0,13.1,8.8);lv(-6.8,2.4,-.7,8.2,8.0)
mk.P='@WORK@/plan-out/'
import os;os.makedirs(mk.P+'custom/@SITE@/homes',exist_ok=True);os.path.exists(mk.P+'photos') or os.symlink('@REPO@/photos',mk.P+'photos')
mk.build('2017 Balsam','ba',[G],CAM,box=Q,slabs=S)
J=json.load(open(mk.P+'custom/@SITE@/homes/ba.json'))
for k in J['cams']: k.update({'04':dict(t=-7.8,r2=1.22),'01':dict(r2=.198),'00':dict(r2=-.3)}[k['p']])
# floors stop at the slanted walls: normal x, normal y, how far, and only where x is past this
J['trim']=[[-.7087,.7055,33.848,-99],[.7087,.7055,47.384,-99],[-.5962,-.8029,-3.011,-.05]]
json.dump(J,open('@WORK@/ba.json','w'),separators=(',',':'))
