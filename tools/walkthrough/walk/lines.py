# lines.py key out.jpg cols photos… : the model's edges drawn over each photo, to see how well they line up
import sys,json,cv2,numpy as np,os
from geo import *
key,out,cols,*P=sys.argv[1:];src=os.environ.get('SRC');H=House(key,path=src or None);P=P or list(H.cams);D='@REPO@/photos/@SITE@/'+key+'/';two=(H.K==GLASS)|(H.K==DOOR);o=[];CO={WALL:(0,0,255),FLOOR:(0,200,0),CEIL:(255,140,0),EDGE:(0,0,255),GLASS:(255,255,0),STEP:(200,0,200),DOOR:(0,160,255),BOX:(0,255,255),OUT:(120,120,120)}
for p in P:
    c=H.cam(p);cm=c.size(900 if c.w>c.ht else 600);im=cv2.resize(cv2.imread(D+p+'.webp'),(cm.w,cm.ht),interpolation=cv2.INTER_AREA);k=H.F==c.f;ix=np.where(k)[0];Z,I=paint(H.Q[k],H.N[k],two[k],cm.E,cm.R,cm.fl,cm.w,cm.ht,cm.cx,cm.cy);J=np.where(I>=0,ix[np.maximum(I,0)],-1)
    # where one flat face meets another
    e=np.zeros(J.shape,bool)
    for a,b in((J[:,1:],J[:,:-1]),(J[1:],J[:-1])):
        d=a!=b;n1=H.N[np.maximum(a,0)];n2=H.N[np.maximum(b,0)];same=((n1*n2).sum(-1)>.99)&(H.K[np.maximum(a,0)]==H.K[np.maximum(b,0)]);d&=~same
        if a.shape[1]<J.shape[1]: e[:,1:]|=d
        else: e[1:]|=d
    kd=H.K[np.maximum(J,0)]
    for t,co in CO.items(): im[e&(kd==t)]=co
    cv2.putText(im,p,(8,34),0,1.1,(255,0,255),3);o.append(im)
w=1900//int(cols);R=[cv2.resize(i,(w,int(i.shape[0]*w/i.shape[1])),interpolation=cv2.INTER_AREA) for i in o];rows=[]
for k in range(0,len(R),int(cols)):
    q=R[k:k+int(cols)];h=max(i.shape[0] for i in q);r=np.zeros((h,w*int(cols),3),np.uint8)
    for j,i in enumerate(q): r[:i.shape[0],j*w:j*w+w]=i
    rows.append(r)
cv2.imwrite(out,np.vstack(rows),[1,86])
