# 103 Paul Azinger: what each floor is made of, where its close-up texture comes from, and the view outside
NAMES=['tile','wood','carpet']
MAT=lambda r:{'#3a2620':'wood','#7d614c':'tile','#b5a894':'carpet','#77594a':'deck'}.get(r[5],'')
ENV=dict(p='04',u=(13,46),hi=8.2,lo=-2.6)
DETAIL={'tile':dict(draw='tiles',gx=1.686,gy=1.686,x=15.2,y=46.17,grout=.66,wide=.03,var=.03,marks=.035),'wood':dict(draw='boards',w=.4275,n=10,long=8.,at=13.626,along='y',seam=.42,var=.06,grain=.07,hue=.008),'carpet':dict(keep=1)}
GRANITE=1
