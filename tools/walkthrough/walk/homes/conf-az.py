# 103 Paul Azinger: what each floor is made of, where its close-up texture comes from, and the view outside
NAMES=['tile','wood','carpet']
MAT=lambda r:{'#3a2620':'wood','#7d614c':'tile','#b5a894':'carpet','#77594a':'deck'}.get(r[5],'')
ENV=dict(p='04',u=(13,46),hi=8.2,lo=-2.6)
DETAIL={'tile':dict(p='10',x=15.148,y=46.222,grid=(1.686,1.686),n=2,even=.5),'wood':dict(p='20',box=(26.0,10.45,29.376,13.75),loop=(0,.5),even=.35),'carpet':dict(p='25',box=(26.05,33.05,28.3,34.9),loop=(.4,.4),even=.2)}
