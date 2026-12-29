# 8506 Millway
NAMES=['oak','hex','marble','grey']
MAT=lambda r:{'#b79a7c':'oak','#9b9a97':'hex','#cfc8bd':'marble','#8d8784':'grey'}.get(r[5],'')
DETAIL={'oak':dict(p='10',box=(2.2,5.2,7.8,9.4),loop=(.6,.6),even=.5),'hex':dict(draw='hexes',s=1.443,x=27.33,y=3.45,flat='x',grout=1.12,wide=.03,var=.035,marks=.05),
 'marble':dict(draw='tiles',gx=1.0,gy=2.055,x=-12.68,y=17.42,nx=4,ny=2,grout=.72,wide=.018,var=.03,marks=.05,shift=.5,down=True),'grey':dict(draw='tiles',gx=2.07,gy=1.015,x=6.02,y=19.46,nx=2,ny=4,grout=1.1,wide=.018,var=.03,marks=.03,shift=.5)}
BOOST={'oak':1.,'hex':.9}
TINT=.05
PANELS=6
ENV=dict(p='17',u=(24,80),hi=15,lo=-3.,cy=.51,l=.4035)
WHITE=[.93,.89,.865] # the trim in these photos is a warm white
HIDE={'08':[[(0,0),(1.8,0),(1.8,100),(0,100)]],'22':[[(97.2,12),(100,8),(100,100),(97.2,100)]]}
# photo 04 shows the laundry doors open, photo 22 shows the front bedroom in shadow
BAN={'05':['04'],'06':['04'],'07':['04'],'23':['22']}
BLANK=[(0,-14.8,-14.4,23.6,32.8,0,8.2)]
LIFT=[(0,-3.7,-.5,11.9,26.3,7.5,8.3,1.45)]
# the chandelier's thin arms would stain the ceiling behind it
VEIL={'08':[([(43.6,11),(47,11),(51.6,20),(51.6,33),(47,36),(41,35.6),(38.6,31),(40.5,22)],10.)],'10':[([(45,0),(56,0),(61.3,9),(61.3,19),(57,27.4),(43,27.4),(39.4,20),(43.4,12)],6.)],'09':[([(47.5,11.5),(50,11.5),(54.3,24),(54.3,33),(49,37.4),(43,36.4),(40.6,30),(43,25)],10.)]}
