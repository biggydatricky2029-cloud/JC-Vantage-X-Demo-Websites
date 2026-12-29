# where.py key cams.json photo x=0.5|y=26.4 u… : where an upright line at u percent meets a wall
import sys,json,math
key,src,p,w,*U=sys.argv[1:];c=next(c for c in json.load(open(src))['cams'] if c['p']==p);h=math.radians(c['h']);k=c['l']*max(c['w'],c['ht'])/c['w'];ax,v=w.split('=');v=float(v)
print(p,'stands at',c['x'],c['y'],c['z'],'heading',c['h'])
for u in map(float,U):
    s=(u/100-c.get('cx',.5))/k;dx=math.sin(h)+s*math.cos(h);dy=-math.cos(h)+s*math.sin(h);t=(v-c['x'])/dx if ax=='x' else (v-c['y'])/dy;print(f'  {u}% -> {"y" if ax=="x" else "x"} {(c["y"]+t*dy) if ax=="x" else (c["x"]+t*dx):.2f}',end='')
print()
