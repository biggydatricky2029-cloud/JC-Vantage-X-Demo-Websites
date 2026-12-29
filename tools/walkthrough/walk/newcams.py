# Puts the solved cameras and ceilings into a copy of the house
import json,sys
key=sys.argv[1];S='@REPO@/custom/@SITE@/homes/';J=json.load(open(S+key+'.json'));B=json.load(open(f'ba-{key}.json'))
for c in J['cams']:
    b=B['cams'][c['p']];c.update(x=round(b['x'],3),y=round(b['y'],3),z=round(b['z'],3),h=round(b['h'],3),l=round(b['l'],5),cy=round(b['cy'],5));c['t']=round(b['t'],3);c['r2']=round(b['r'],3)
J['ceil']={k:round(v,2) for k,v in B['ceil'].items()};json.dump(J,open(f'{key}.json','w'),separators=(',',':'));print('saved')
