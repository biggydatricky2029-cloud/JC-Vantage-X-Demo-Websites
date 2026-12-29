# tiles.py model.json key photo x0 y0 x1 y1 … : the floor from straight above, to see whether its tiles come out square and the same size in every photo
import sys,json,cv2,numpy as np
A=sys.argv[1:];src,key=A[:2];sys.argv=['above.py',key,'x']
import above;from geo import *
above.H=House(key,path=src);above.D=f'@REPO@/photos/@SITE@/{key}/';o=[]
for i in range(2,len(A),5):
    p=A[i];b=[float(v) for v in A[i+1:i+5]];m=above.top(p,*b);v=np.clip(m,0,255).astype(np.uint8);S=v.shape[1]/(b[2]-b[0])
    for t in range(int(np.ceil(b[0])),int(b[2])+1): cv2.putText(v,str(t),(int((t-b[0])*S),12),0,.45,(0,0,255),1);cv2.line(v,(int((t-b[0])*S),0),(int((t-b[0])*S),6),(0,0,255),1)
    for t in range(int(np.ceil(b[1])),int(b[3])+1): cv2.putText(v,str(t),(2,int((t-b[1])*S)+4),0,.45,(0,0,255),1)
    cv2.putText(v,p,(20,40),0,1,(255,0,255),2);o.append(v)
h=max(v.shape[0] for v in o);cv2.imwrite('tiles.jpg',np.hstack([cv2.copyMakeBorder(v,0,h-v.shape[0],0,6,cv2.BORDER_CONSTANT,value=(255,255,255)) for v in o]),[1,88]);print([v.shape for v in o])
