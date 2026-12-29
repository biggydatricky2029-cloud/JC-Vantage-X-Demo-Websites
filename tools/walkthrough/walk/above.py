# above.py key out.jpg "photo x0 y0 x1 y1" … : pieces of floor seen from straight above, with a grid in feet, and how often their pattern repeats
import sys,cv2,numpy as np
from geo import *
key,out,*A=sys.argv[1:];H=House(key);D='@REPO@/photos/@SITE@/'+key+'/';F=64
def top(p,x0,y0,x1,y1,F=F):
    c=H.cam(p);im=cv2.imread(D+p+'.webp').astype(np.float32);im=cv2.resize(im,(c.w,c.ht)) if im.shape[1]!=c.w else im;X,Y=np.meshgrid(np.arange(x0+.5/F,x1,1/F),np.arange(y0+.5/F,y1,1/F));q=c.px(np.stack([X,Y,np.zeros_like(X)],-1));q[q[...,2]<.2]=-99;return cv2.remap(im,q[...,0].astype(np.float32),q[...,1].astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT)
def beat(g,ax):
    # the spacing of the dark lines across one direction
    v=g.mean(1-ax);v=v-cv2.GaussianBlur(v.reshape(-1,1),(0,0),F*.35)[:,0];v=(v-v.mean())/(v.std()+1e-6);n=len(v);f=np.fft.rfft(v,8*n);a=np.fft.irfft(f*np.conj(f))[:n//2]/n;k=np.arange(len(a))/F;lo=int(.15*F);pk=[i for i in range(lo,len(a)-1) if a[i]>a[i-1] and a[i]>=a[i+1] and a[i]>.12];pk=sorted(pk,key=lambda i:-a[i])[:4];return [(round(float(k[i]),3),round(float(a[i]),2)) for i in pk]
if __name__=='__main__':
    o=[]
    for s in A:
        p,*b=s.split();b=[float(v) for v in b];m=top(p,*b);g=cv2.cvtColor(np.clip(m,0,255).astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32);print(p,b,'across x repeats',beat(g,1),'down y repeats',beat(g,0),'color',np.median(m.reshape(-1,3),0).round()[::-1])
        v=np.clip(m,0,255).astype(np.uint8)
        for t in range(int(np.ceil(b[0])),int(b[2])+1): cv2.putText(v,str(t),(int((t-b[0])*F),12),0,.4,(0,0,255),1);cv2.line(v,(int((t-b[0])*F),0),(int((t-b[0])*F),6),(0,0,255),1)
        for t in range(int(np.ceil(b[1])),int(b[3])+1): cv2.putText(v,str(t),(2,int((t-b[1])*F)+4),0,.4,(0,0,255),1)
        o.append(v)
    h=max(v.shape[0] for v in o);cv2.imwrite(out,np.hstack([cv2.copyMakeBorder(v,0,h-v.shape[0],0,6,cv2.BORDER_CONSTANT,value=(255,255,255)) for v in o]),[1,86])
