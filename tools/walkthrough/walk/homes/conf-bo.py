# 17017 Borromeo
NAMES=['tile','tile2','wood']
def MAT(r):
    if r[5]=='#b9a88f': return 'tile2' if r[0]==1 or r[1]<-.4 else 'tile'
    return 'wood' if r[0]==1 else 'tile'
DETAIL={'tile':dict(p='05',x=6.03,y=8.98,grid=(1.487,1.487),n=2),'tile2':dict(p='09',x=-7.78,y=5.43,grid=(1.,.985),n=2),'wood':dict(p='17',box=(18.2,13.65,22.3,16.05),loop=(.5,.5),even=.3)}
ENV=dict(p='22',u=(3,24),hi=9,lo=-1.5,cy=.56)
BOOST={'wood':.9}
TINT=.07
# the far side of the stairs was only glimpsed, so it stays plain
BLANK=[(0,-5,13.2,30.3,30.7,0,30),(1,2.9,13.3,30.3,30.7,0,30),(0,11.2,13.3,26.9,31,0,30)]
PANELS=6
GRANITE=1
