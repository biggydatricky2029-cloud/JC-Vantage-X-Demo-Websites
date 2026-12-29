# plan2d.py cams.json out.jpg z x0 x1 y0 y1 scale photos : one level (a floor, a counter top) from every photo at once, seen from straight above. Each photo separately in a grid, with feet
import sys,json,math,cv2,numpy as np
from aim import R3
src,out,z,x0,x1,y0,y1,k,P=sys.argv[1:10];z,x0,x1,y0,y1,k=map(float,(z,x0,x1,y0,y1,k));C={c['p']:c for c in json.load(open(src))['cams']};X,Y=np.meshgrid(np.arange(x0,x1,1/k),np.arange(y0,y1,1/k));o=[]
for p in P.split(','):
    c=C[p];im=cv2.imread(f'full/{p}.jpg');h,w=im.shape[:2];R=R3(*map(math.radians,(c['h'],c['t'],c['r2'])));d=np.stack([X-c['x'],Y-c['y'],np.full(X.shape,z-c['z'])],-1)@R.T;q=np.maximum(d[...,2],.01);u=(c['cx']*w+c['l']*w*d[...,0]/q).astype(np.float32);v=(c['cy']*h+c['l']*w*d[...,1]/q).astype(np.float32);a=cv2.remap(im,u,v,cv2.INTER_LINEAR);a[(d[...,2]<.4)|(u<0)|(v<0)|(u>w-1)|(v>h-1)]=0
    for g in range(math.ceil(x0),math.ceil(x1)): i=int((g-x0)*k);cv2.line(a,(i,0),(i,a.shape[0]),(255,0,255),1);cv2.putText(a,str(g),(i+2,12),0,.38,(0,0,255),1)
    for g in range(math.ceil(y0),math.ceil(y1)): i=int((g-y0)*k);cv2.line(a,(0,i),(a.shape[1],i),(255,0,255),1);cv2.putText(a,str(g),(2,i-2),0,.38,(0,0,255),1)
    i=(int((c['x']-x0)*k),int((c['y']-y0)*k));cv2.circle(a,i,6,(0,200,255),-1);cv2.putText(a,p,(a.shape[1]-44,30),0,.9,(0,200,0),2);o.append(cv2.copyMakeBorder(a,0,5,0,5,cv2.BORDER_CONSTANT,value=(255,255,255)))
n=int(sys.argv[10]) if len(sys.argv)>10 else 3
while len(o)%n: o.append(np.full_like(o[0],255))
cv2.imwrite(out,np.vstack([np.hstack(o[i:i+n]) for i in range(0,len(o),n)]),[1,86]);print(cv2.imread(out).shape)
