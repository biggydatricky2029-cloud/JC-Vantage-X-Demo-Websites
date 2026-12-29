# 2017 Balsam Way
NAMES=['tile','plank','dark']
MAT=lambda r:{'#a87b58':'tile','#b39a7f':'plank','#6b4a34':'dark'}.get(r[5],'')
DETAIL={'tile':dict(p='04',box=(2.55,13.52,8.35,17.74),loop=(.7,.05),even=.6),'plank':dict(p='01',box=(5.97,41.0,9.68,46.4),loop=(.04,1.),even=.5),'dark':dict(p='00',box=(-12.35,5.8,-8.0,7.2),loop=(.9,.05),even=.4)}
BOOST={'tile':.9,'plank':1.,'dark':1.}
TINT=.03
ENV=dict(p='02',u=(2,30),hi=14,lo=-1.,cy=.55)
ZONES=[('#a87b58',),('#b39a7f',),('#6b4a34',),('#c9b79a',)]
