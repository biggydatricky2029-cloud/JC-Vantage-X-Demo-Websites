# zoom.py key out.jpg "photo x0 y0 x1 y1" … : close-ups with a ruler in percent of the whole photo
import sys,cv2,numpy as np
key,out=sys.argv[1:3];P=f'@REPO@/photos/@SITE@/{key}/';L=[]
for q in sys.argv[3:]:
    p,x0,y0,x1,y1=q.split();x0,y0,x1,y1=map(float,(x0,y0,x1,y1));a=cv2.imread(P+p+'.webp');H,W=a.shape[:2];c=a[int(y0/100*H):int(y1/100*H),int(x0/100*W):int(x1/100*W)];w=630;k=w/c.shape[1];c=cv2.resize(c,(w,round(c.shape[0]*k)),interpolation=cv2.INTER_CUBIC);h=c.shape[0];st=next(s for s in(.5,1,2,5) if (x1-x0)/s<=16)
    for v in np.arange(np.ceil(x0/st)*st,x1,st): x=int((v-x0)/(x1-x0)*w);cv2.line(c,(x,0),(x,h),(0,200,255),1);cv2.putText(c,f'{v:g}',(x+2,11),0,.38,(0,0,255),1)
    for v in np.arange(np.ceil(y0/st)*st,y1,st): y=int((v-y0)/(y1-y0)*h);cv2.line(c,(0,y),(w,y),(0,200,255),1);cv2.putText(c,f'{v:g}',(2,y-2),0,.38,(0,0,255),1)
    cv2.putText(c,p,(w-46,26),0,.8,(255,0,255),2);L.append(c)
R=[]
for i in range(0,len(L),3): r=L[i:i+3];h=max(x.shape[0] for x in r);R.append(np.hstack([cv2.copyMakeBorder(x,0,h-x.shape[0],0,4,0) for x in r]+[np.zeros((h,634,3),np.uint8)]*(3-len(r))))
cv2.imwrite(out,np.vstack(R),[1,88])
