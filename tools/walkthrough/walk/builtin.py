# builtin.py key : fits the fixed cabinets, counters and appliances to their outlines in the photos (BUILT in spec-key.py) and saves them back into key.json
import sys,json,cv2,numpy as np,os
from fit import *
from kinds import *
from out import out
key=sys.argv[1];want=set(sys.argv[2:]);H=House(key);G={};exec(open(f'spec-{key}.py').read(),{**globals()},G);J=json.load(open(f'{key}.json'));rows={}
for nm,ix,f,x0,st,v in G['BUILT']:
    if want and nm not in want: continue
    v={p:(dict(box=k) if isinstance(k,tuple) else k) for p,k in v.items()};b,B,M=fitted(H,key,nm,lambda x:box(*x),x0,st,{p:{a:c for a,c in k.items() if a!='look'} for p,k in v.items() if not k.get('look')},{p:[] for p in v});b=[float(q) for q in b]
    if ix is None:
        J['box']=[q for q in J['box'] if q.get('nm')!=nm]+[{'f':f,'x':0,'y':0,'w':1,'d':1,'h':1,'c':'#77797c','nm':nm}];ix=-1
    if not G.get('DRY'): o=J['box'][ix];o.update(x=round((b[0]+b[1])/2,3),y=round((b[2]+b[3])/2,3),w=round(b[1]-b[0],3),d=round(b[3]-b[2],3),h=round(b[5]-b[4],3));o.pop('z',None);o.update(z=round(b[4],3)) if b[4]>.05 else 0
    for p in M: rows.setdefault(p,[]).append((nm,box(*b),M[p]))
json.dump(J,open(f'{key}.json','w'),separators=(',',':'))
R=[show(H,key,p,it,820) for p,it in rows.items()];h=min(560,max(r.shape[0] for r in R));R=[cv2.copyMakeBorder(r[:h],0,h-min(h,r.shape[0]),0,4,0) for r in R];R+=[np.zeros_like(R[0])]*(-len(R)%2);cv2.imwrite('built.jpg',np.vstack([np.hstack(R[i:i+2]) for i in range(0,len(R),2)]),[1,84])
