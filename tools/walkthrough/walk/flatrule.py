# flatrule.py cams.json folder scale "photos plane" … : one plane from several photos, stacked, with a ruler in feet
import sys
A=sys.argv[1:];sys.argv=['flat.py',A[0],'x',A[1],','.join(sorted({p for s in A[3:] for p in s.split()[0].split(',')}))];src=open('flat.py').read().split("sift=cv2")[0];exec(src);k=float(A[2]);o=[]
for s in A[3:]:
    ph,pl=s.split(' ',1);X=grid(pl,k);ax,*r=pl.split();a0,a1,b0,b1=map(float,r)
    for p in ph.split(','):
        im,m,ok=flat(p,X);im=cv2.cvtColor(im,cv2.COLOR_GRAY2BGR);H_,W_=im.shape[:2]
        for u in np.arange(np.ceil(a0*2)/2,a1,.5):
            x=int((u-a0)*k);cv2.line(im,(x,0),(x,H_ if u==int(u) else 10),(255,0,255) if u==int(u) else (0,0,255),1)
            if u==int(u): cv2.putText(im,str(int(u)),(x+2,20),0,.42,(0,0,255),1)
        for v in np.arange(np.ceil(b0*2)/2,b1,.5):
            y=int((b1-v)*k) if ax[0]!='z' else int((v-b0)*k);cv2.line(im,(0,y),(W_ if v==int(v) else 10,y),(255,0,255) if v==int(v) else (0,0,255),1)
            if v==int(v): cv2.putText(im,str(int(v)),(12,y+4),0,.42,(0,0,255),1)
        cv2.putText(im,p,(W_-60,36),0,1,(0,170,0),2);o.append(im)
w=max(x.shape[1] for x in o);cv2.imwrite(__import__('os').environ.get('OUT','fr.jpg'),np.vstack([cv2.copyMakeBorder(x,0,6,0,w-x.shape[1],cv2.BORDER_CONSTANT,value=(255,255,255)) for x in o]),[1,88]);print('done')
