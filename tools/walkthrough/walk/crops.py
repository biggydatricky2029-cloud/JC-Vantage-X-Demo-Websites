# crops.py key out.jpg "photo u0 v0 u1 v1" … : pieces of photos enlarged with a percent ruler
import sys,cv2,numpy as np
key,out,*A=sys.argv[1:];D='@REPO@/photos/@SITE@/'+key+'/' if '/' not in key else key;o=[]
for s in A:
    p,*b=s.split();u0,v0,u1,v1=map(float,b);im=cv2.imread(D+p+'.webp');h,w=im.shape[:2];c=im[int(v0*h/100):int(v1*h/100),int(u0*w/100):int(u1*w/100)];k=946/c.shape[1];c=cv2.resize(c,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC);H,W=c.shape[:2]
    st=1 if u1-u0<=30 else 2
    for u in np.arange(np.ceil(u0),u1,st):
        x=int((u-u0)/(u1-u0)*W);cv2.line(c,(x,0),(x,H if u%5==0 else 14),(255,0,255) if u%5==0 else (0,0,255),1);cv2.putText(c,str(int(u)),(x+2,26),0,.42,(0,0,255),1)
    for v in np.arange(np.ceil(v0),v1,st):
        y=int((v-v0)/(v1-v0)*H);cv2.line(c,(0,y),(W if v%5==0 else 14,y),(255,0,255) if v%5==0 else (0,0,255),1);cv2.putText(c,str(int(v)),(16,y+4),0,.42,(0,0,255),1)
    cv2.putText(c,p,(W-60,40),0,1.,(0,160,0),2);o.append(c)
R=[]
for i in range(0,len(o),2):
    q=o[i:i+2];h=max(x.shape[0] for x in q);R.append(np.hstack([cv2.copyMakeBorder(x,0,h-x.shape[0],0,6,cv2.BORDER_CONSTANT,value=(255,255,255)) for x in q]+([np.full((h,952,3),255,np.uint8)] if len(q)<2 else [])))
cv2.imwrite(out,np.vstack(R),[1,86]);print(np.vstack(R).shape)
