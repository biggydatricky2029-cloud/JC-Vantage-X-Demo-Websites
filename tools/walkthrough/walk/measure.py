# measuring from one photo: floor points and heights, once lens.py knows how the camera was held
import sys,cv2,math,numpy as np
from lens import *
P='@REPO@/photos/@SITE@/ba/'
class Shot:
    def __init__(s,p,c,H): s.im=cv2.imread(P+p+'.webp');s.ht,s.w=s.im.shape[:2];s.M=max(s.w,s.ht);s.c=c;s.H=H;s.R=rot(math.radians(c['h']),math.radians(c['t']),math.radians(c['r2']));s.fl=c['l']*s.M;s.cx=.5*s.w;s.cy=c.get('cy',.5)*s.ht
    def ray(s,u,v): d=np.array([(u/100*s.w-s.cx)/s.fl,(v/100*s.ht-s.cy)/s.fl,1.])@s.R;return d/np.linalg.norm(d)
    def on(s,u,v,z=0): d=s.ray(u,v);t=(z-s.H)/d[2];return (d*t)[:2]                 # where it meets a level at height z, from the camera
    def tall(s,u,v,xy): d=s.ray(u,v);t=np.hypot(*xy)/np.hypot(*d[:2]);return s.H+d[2]*t  # height of a point above a known floor spot
    def wallx(s,u,v,x): d=s.ray(u,v);t=x/d[0];return (d*t)[1],s.H+d[2]*t               # on the wall at this x: how far along, how high
    def wally(s,u,v,y): d=s.ray(u,v);t=y/d[1];return (d*t)[0],s.H+d[2]*t
if __name__=='__main__':
    f=lambda a:tuple(round(float(v),2) for v in np.atleast_1d(a))
    A=Shot('04',dict(l=.405,h=-28.0,t=-7.8,r2=1.22),5.3);print('LIVING')
    for n,u,v in (('wall base by flowers',20.5,59.2),('left jamb',27.3,57.4),('right jamb',33.2,55.7),('wall end by the TV',36.8,54.5),('hearth left',50.5,52.9),('hearth right',60,51.9),('slider left',61.6,52.4),('dresser foot',20.6,61.6),('TV stand a',37.4,55),('TV stand b',43,55.7),('TV stand c',50,53.4),('sofa front left',64.5,54.5),('table far left',68,62)): print(' ',n,f(A.on(u,v)))
    x=float(np.mean([A.on(20.5,59.2)[0],A.on(33.2,55.7)[0]]));print('left wall x',round(x,2))
    for n,u,v in (('crown near',0,12),('crown far',44,30.4),('opening top left',25,34.3),('opening top right',33,35.5),('opening base left',27.3,57.4),('opening base right',33.2,55.7),('inner door top',28,39),('picture top',10,31.7),('dresser top back',0,49.5),('vent',17,30)): print(' ',n,'along, high',f(A.wallx(u,v,x)))
    print('table top at 2.5:',f(A.on(68,62,2.5)),f(A.on(86,64,2.5)),f(A.on(54,92,2.5)))
    for fl in (.7,.75,.8,.9):
        im=cv2.imread(P+'01.webp');c,i=pose(im,{'y':[(10,82,31,64.5),(0,54.5,31,48),(20,9,36,18)],'x':[(51,23.6,71.5,24),(47,46.2,75,46.2)],'z':[(51,24,50.6,47),(36.5,23.5,36.2,47.5),(93,25,93.5,68)]},h0=180,fix=fl,flat=True);print('KITCHEN lens',fl,{k:round(float(v),3) for k,v in c.items()},i)
        B=Shot('01',c,5.1)
        for n,u,v in (('cabinet toe near',10,82.3),('cabinet toe far',31,64.6),('right wall base',90,62.5),('table leg front left',48,59.3),('table leg front right',74.5,60),('bay wall left',36,55.3),('bay wall right',87,55)): print('   ',n,f(B.on(u,v)),end=';')
        q=B.on(31,64.6);print('\n    counter top',f(B.tall(31.3,48.3,q)),'hutch top',f(B.tall(31.5,28,q)),'table',f(B.tall(46.5,46,B.on(48,59.3))),'planks across',[f(B.on(u,v)) for u,v in ((38.5,83),(44.5,83),(52,87))][:3])
    C=Shot('00',dict(l=.463,h=32.1,t=0,r2=-.3,cy=.41),5.3);print('BATH')
    for n,u,v in (('vanity toe left',2.5,84.2),('vanity toe right',59.5,67.5),('door left base',64.8,69.6),('door right base',83.8,82),('tub base',79,63)): print(' ',n,f(C.on(u,v)))
    q=C.on(59.5,67.5);print('  counter',f(C.tall(60.7,49.8,q)),'door top left',f(C.tall(64.3,20.3,C.on(64.8,69.6))),'door top right',f(C.tall(86.5,11,C.on(83.8,82))),'ceiling corner',f(C.tall(51.3,17,C.on(51.5,69.5))))
