# pxgrid.py key out.jpg photo [x0 y0 x1 y1] [zoom] : a photo (or part of it) with its own pixel numbers along the edges, for reading exact corners
import sys,cv2
key,out,p,*r=sys.argv[1:];im=cv2.imread('@REPO@/photos/@SITE@/'+key+'/'+p+'.webp');x0,y0,x1,y1=map(int,r[:4]) if len(r)>=4 else (0,0,im.shape[1],im.shape[0]);z=float(r[4]) if len(r)>4 else 1.;c=cv2.resize(im[y0:y1,x0:x1],None,fx=z,fy=z,interpolation=cv2.INTER_CUBIC);st=100 if x1-x0>900 else 50 if x1-x0>400 else 20;F=cv2.FONT_HERSHEY_SIMPLEX
for v in range((x0//st+1)*st,x1,st): x=int((v-x0)*z);cv2.line(c,(x,0),(x,c.shape[0]),(0,255,255) if v%(st*2)==0 else (255,255,0),1);cv2.putText(c,str(v),(x+2,14),F,.45,(0,0,0),3);cv2.putText(c,str(v),(x+2,14),F,.45,(0,255,255),1)
for v in range((y0//st+1)*st,y1,st): y=int((v-y0)*z);cv2.line(c,(0,y),(c.shape[1],y),(0,255,255) if v%(st*2)==0 else (255,255,0),1);cv2.putText(c,str(v),(2,y-3),F,.45,(0,0,0),3);cv2.putText(c,str(v),(2,y-3),F,.45,(0,255,255),1)
cv2.putText(c,p,(c.shape[1]-60,c.shape[0]-12),F,1,(0,0,255),3);cv2.imwrite(out,c,[1,88]);print(c.shape)
