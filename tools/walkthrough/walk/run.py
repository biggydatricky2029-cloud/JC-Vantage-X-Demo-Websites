# run.py spec.py [names…] : fits every piece in a home's list, and draws them over the photos
import sys,json,os
from fit import *
from kinds import *
import make
key=sys.argv[1];H=House(key);G={};exec(open(f'spec-{key}.py').read(),{**globals()},G);want=set(sys.argv[2:]);R=json.load(open(f'fit-{key}.json')) if os.path.exists(f'fit-{key}.json') else {};S0=H.cams;SH={}
def views(v): return {p:(dict(box=k) if isinstance(k,tuple) else k) for p,k in v.items()}
for nm,f,fn,x0,step,v in ([] if os.environ.get('ONLYDRAW') else G['T']):
    if want and nm not in want and not any(p in want for p in v): continue
    fitv={p:k for p,k in views(v).items() if not (isinstance(k,dict) and k.get('look'))};only={p:{a:b for a,b in k.items() if a!='look'} for p,k in views(v).items() if isinstance(k,dict) and k.get('look')}
    ign={p:[out(key,p,**{a:b for a,b in views(w)[p].items() if a!='look'})[0]>0 for n2,_,_,_,_,w in G['T'] if n2 in G.get('FRONT',{}).get(nm,{}).get(p,[])] for p in fitv}
    if step is None: b=np.array(x0,float);print(nm,'as listed')
    else: b,_,_=fitted(H,key,nm,lambda x:fn(*x),x0,step,fitv,ign)
    R[nm]=np.round(b,3).tolist()
json.dump(R,open(os.environ.get('FITTO',f'fit-{key}.json'),'w'))
rows=[]
if os.environ.get('NODRAW'): sys.exit()
for p in dict.fromkeys(p for nm,f,fn,x0,s,v in G['T'] for p in v):
    if want and p not in want and not any(nm in want and p in v for nm,*_,v in G['T']): continue
    it=[(nm,fn(*R[nm]),out(key,p,**{a:b for a,b in views(v)[p].items() if a!='look'})[0]>0) for nm,f,fn,x0,s,v in G['T'] if p in v and nm in R];rows.append(show(H,key,p,it,820))
if rows:
    h=max(r.shape[0] for r in rows);h=min(h,560);rows=[cv2.copyMakeBorder(r[:h],0,h-min(h,r.shape[0]),0,4,0) for r in rows];rows+=[np.zeros_like(rows[0])]*(-len(rows)%2);cv2.imwrite(os.environ.get('RUNJPG','run.jpg'),np.vstack([np.hstack(rows[i:i+2]) for i in range(0,len(rows),2)]),[1,82])
