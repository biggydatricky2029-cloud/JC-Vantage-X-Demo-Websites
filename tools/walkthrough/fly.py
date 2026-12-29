# The four development pictures as places to glide through. One unit is ten feet. Buildings, bridges and trees are boxes that catch the picture.
import json,math,os,numpy as np,cv2
HERE=os.path.dirname(os.path.abspath(__file__))+'/';ART=HERE+'../../photos/pine-and-paul/fly/';OUT=HERE+'../../custom/pine-and-paul/homes/'
from PIL import Image
r2=lambda v:round(float(v),2)
def scene(name,cy,z,items,ground,F=900,lens=.75,out=None):
    m=Image.open(ART+name+'.webp').convert('RGB');s=1200/max(m.size);a=np.asarray(m.resize((round(m.width*s),round(m.height*s)))).astype(float);H,W=a.shape[:2];cx=W/2;box=[]
    def col(u0,u1,v0,v1):
        u0,u1=sorted((max(0,min(W-2,u0)),max(1,min(W-1,u1))));v0,v1=sorted((max(0,min(H-2,v0)),max(1,min(H-1,v1))));c=a[int(v0):int(v1)+1,int(u0):int(u1)+1].reshape(-1,3).mean(0)*.86;return '#%02x%02x%02x'%tuple(int(x) for x in c)
    gnd=lambda u,v:((u-cx)/F*(z*F/(v-cy)),z*F/(v-cy))
    for q in items:
        if q[0]=='f':
            _,u0,u1,vb,vt,dep,*k=q;t=z*F/(vb-cy);x0,x1=(u0-cx)/F*t,(u1-cx)/F*t;h=z-(vt-cy)/F*t;box.append({'f':0,'x':r2((x0+x1)/2),'y':r2(-t-dep/2),'w':r2(x1-x0),'d':dep,'h':r2(h),'c':col(u0,u1,vt,vb)})
        else:
            _,u1,vb,u2,vt,ang,wide,d=q;A=math.radians(ang);x,t=gnd(u1,vb);k=(u2-cx)/F;S=(k*t-x)/(math.sin(A)-k*math.cos(A));D=(math.sin(A),-math.cos(A));N=(math.cos(A),math.sin(A));h=z-(vt-cy)/F*t;box.append({'f':0,'x':r2(x+D[0]*S/2+N[0]*d*wide/2),'y':r2(-t+D[1]*S/2+N[1]*d*wide/2),'w':wide,'d':r2(S),'h':r2(h),'a':ang,'c':col(min(u1,u2),max(u1,u2),vt,vb)})
    # What's behind the buildings and trees: the picture with them painted out
    w=640;k=w/1200;p=cv2.cvtColor(np.asarray(m.resize((w,round(H*k)),Image.LANCZOS)),cv2.COLOR_RGB2BGR);M=np.zeros(p.shape[:2],np.uint8);sky=np.zeros_like(M)
    for q in items:
        if q[0]=='f': _,u0,u1,vb,vt=q[:5];R=[(u0,vt),(u1,vt),(u1,vb),(u0,vb)]
        else: _,u1,vb,u2,vt,ang=q[:6];g=lambda v:cy+(v-cy)*(1 if True else 0);vp=cx+math.tan(math.radians(ang))*F;n=(vp-u2)/(vp-u1);R=[(u1,vt),(u2,cy+(vt-cy)*n),(u2,cy+(vb-cy)*n),(u1,vb)]
        cv2.fillPoly(M,[np.array([(u*k,v*k) for u,v in R],np.int32)],255)
    M=cv2.dilate(M,np.ones((7,7),np.uint8));hz=round(cy*k)
    # Above the horizon only sky and far hills fill in; below it, only the ground
    up=M.copy();up[hz:]=0;dn=M.copy();dn[:hz]=0;top=p.copy();top[hz+3:]=p[hz-6:hz-5];b=cv2.inpaint(top,up,9,cv2.INPAINT_TELEA);low=p.copy();low[:hz]=p[hz+14:hz+15];g=cv2.inpaint(low,dn,9,cv2.INPAINT_TELEA);o=np.vstack([b[:hz],g[hz:]]);s2=cv2.GaussianBlur(o,(0,0),7);al=cv2.GaussianBlur(M,(0,0),3)[...,None]/255.;o=(s2*al+o*(1-al)).astype(np.uint8);Image.fromarray(cv2.cvtColor(o,cv2.COLOR_BGR2RGB)).save(ART+name+'-back.webp',quality=78)
    J={'floors':[{'z':0,'h':90,'f':[],'c':[],'g':[]}],'floor':[[0,-150,-138,150,14,ground,0,1]],'rooms':{},'box':box,'far':[[150,-138,-150,-138],[-150,-138,-150,14],[150,14,150,-138]],'cams':[{'p':name,'r':'','f':0,'x':0,'y':0,'z':z,'h':0,'l':lens,'cy':round(cy/H,4),'w':m.width,'ht':m.height}],'fill':1,'tall':150}
    json.dump(J,open(OUT+name+'.json','w'),separators=(',',':'));print(name,len(box),'shapes')
f=lambda *a:('f',*a);s=lambda *a:('s',*a)
scene('district',455,4.8,[f(715,855,495,430,6),f(655,715,508,425,7),f(490,655,520,385,8),f(167,490,526,285,9),f(-70,92,532,290,9),f(945,1290,532,335,10),f(850,1100,582,503,5),f(600,765,652,553,1.6),f(1085,1290,772,545,4),s(65,1060,340,790,7.8,9,-1),s(1200,1205,1090,800,12.6,6,1),f(812,855,858,675,.5),f(395,470,868,740,.5),f(560,640,760,600,.6),f(470,650,1170,950,.8),f(780,905,1125,880,.8)],'#6f665e')
scene('northline',475,5.1,[f(455,600,522,395,6),f(550,652,516,455,5),f(262,550,542,445,7),f(605,905,528,340,10),f(940,1150,518,385,9),f(525,700,577,518,5),f(1060,1290,612,550,5),f(865,1060,608,535,5),f(840,965,657,608,2.5),f(620,860,706,636,1.6),f(-200,262,800,388,12),s(0,1276,415,1055,34,15,-1),f(968,1018,968,740,.4),f(1135,1165,770,655,.35),f(590,760,900,745,.6),f(780,960,1112,900,.7),f(640,820,1260,1010,.7)],'#7d8067')
scene('bell',592,2.6,[f(457,617,642,475,8),f(617,672,637,535,8),f(175,500,738,585,5),f(-110,175,772,560,7),f(800,905,762,572,9),f(90,240,765,125,.4),s(1015,892,905,515,10.9,7,1),f(630,910,907,845,.3),f(1062,1210,905,735,.4),f(905,1010,982,890,.4),f(580,730,1135,900,.5)],'#4f4a3e')
scene('dogs',265,7.7,[f(890,1030,331,287,5),f(1030,1290,336,275,7),f(315,460,366,308,5),f(400,535,393,325,5),f(755,918,386,313,7),f(537,740,416,310,7),f(925,1165,456,358,7),f(1025,1290,546,435,7),f(140,500,498,432,.3),f(660,720,512,440,.8),f(840,920,560,470,.8),f(0,145,747,560,1.2),f(240,400,747,555,1.2),f(405,540,832,610,1.2),f(540,700,862,665,1.2),f(640,830,955,705,1.1),f(120,345,962,755,1),f(880,1040,965,790,1)],'#66705a')
