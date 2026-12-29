# 9 Wildflower Trail
NAMES=['wood','concrete']
MAT=lambda r:{'#a68a6d':'wood','#a08a72':'wood','#a9a59c':'concrete'}.get(r[5],'')
DETAIL={'wood':dict(p='13',box=(-12.4,30.2,-5.7,37.2),loop=(.5,.7),even=.45),'concrete':dict(p='22',box=(56,22.6,62.4,27.3),loop=(1.2,1.),even=.9)}
BOOST={'wood':1.2,'concrete':.8}
TINT=.05
ENV=dict(p='29',u=(3,37),hi=15,lo=-1.5,cy=.5)
ROUGH=('#a9a59c',)
