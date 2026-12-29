# The trees and sky outside, taken from the deck photo and carried right round, for whatever you glimpse through a window or past the railing
import sys,cv2,numpy as np
from geo import *
from shade import conf
key=sys.argv[1];H=House(key);C=conf(key).get('ENV') or {};p=C['p'];u0,u1=C['u'];D_=f'@REPO@/photos/@SITE@/{key}/{p}.webp';a=cv2.imread(D_).astype(np.float32);c=H.cam(p) if p in H.cams else Cam(0,0,5,0,0,C.get('l',.452),a.shape[1],a.shape[0],.5,C.get('cy',.5));W,Ht=2048,252;TOP,BOT=30.,-12.
az=np.linspace(np.degrees(np.arctan((u0/100*c.w-c.cx)/c.fl)),np.degrees(np.arctan((u1/100*c.w-c.cx)/c.fl)),512//2);el=TOP-(np.arange(Ht)+.5)/Ht*(TOP-BOT);A,E=np.meshgrid(np.radians(az),np.radians(el));d=np.stack([np.sin(A)*np.cos(E),-np.sin(E),np.cos(A)*np.cos(E)],-1);u=c.cx+c.fl*d[...,0]/d[...,2];v=c.cy+c.fl*d[...,1]/d[...,2];o=cv2.remap(a,u.astype(np.float32),v.astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
hi,lo=C['hi'],C['lo'] # the band of elevations the railing and roof leave clear
i=np.where(el<=hi)[0][0];j=np.where(el>=lo)[0][-1];sky=np.median(o[i:i+6].reshape(-1,3),0);sky=np.array([max(sky[0],225),max(sky[1],205),max(sky[2],190)]);top=np.array([222,178,120.]);grass=np.array([72,132,104.]);far=np.array([88,138,118.])
for y in range(Ht):
    if y<i+14: k=np.clip((i+14-y)/14,0,1);s=sky*(1-np.clip((el[y]-hi)/22,0,1))+top*np.clip((el[y]-hi)/22,0,1);o[y]=(o[max(y,i)]*(1-k)+s*k)
    if y>j: m_=max(i+10,j-(y-j));o[y]=o[m_]*(1-.35*np.clip((y-j)/40,0,1))
e=np.hstack([o,o[:,::-1]]);e=np.tile(e,(1,int(np.ceil(W/e.shape[1])),1))[:,:W];from PIL import Image;Image.fromarray(np.clip(e,0,255).astype(np.uint8)[...,::-1]).save(f'bake/{key}/out.webp',quality=80,method=6);cv2.imwrite('env.jpg',np.clip(e,0,255).astype(np.uint8))
