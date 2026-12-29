# 17017 Borromeo
NAMES=['tile','tile2','wood']
def MAT(r):
    if r[0]==1: return 'wood' if not(7.8<r[1]<14.1 and r[4]<26.7) else 'tile2'
    return 'tile2' if r[1]<-.4 else 'tile'
DETAIL={'tile':dict(p='05',x=6.03,y=8.98,grid=(1.487,1.487),n=2),'tile2':dict(p='09',x=-7.78,y=5.43,grid=(1.,.985),n=2),'wood':dict(p='17',box=(17.35,42.2,19.75,46.3),loop=(.5,.5),even=.3)}
ENV=dict(p='22',u=(3,24),hi=9,lo=-1.5,cy=.56)
BOOST={'wood':.9}
TINT=.07
