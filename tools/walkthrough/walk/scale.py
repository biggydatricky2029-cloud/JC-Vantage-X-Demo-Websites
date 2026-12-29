# scale.py in.json out.json factor x0 y0 04,05,… : stretches where those photos were taken from around one spot (heights too), once a door or a dishwasher tells the true size
import sys,json
a,b,s,x0,y0,P=sys.argv[1:7];s,x0,y0=float(s),float(x0),float(y0);J=json.load(open(a))
for c in J['cams']:
    if c['p'] in P.split(','): c.update(x=round(x0+(c['x']-x0)*s,3),y=round(y0+(c['y']-y0)*s,3),z=round(c['z']*s,3));print(c['p'],c['x'],c['y'],c['z'],c['h'],c['l'],end=' | ')
json.dump(J,open(b,'w'),separators=(',',':'));print()
