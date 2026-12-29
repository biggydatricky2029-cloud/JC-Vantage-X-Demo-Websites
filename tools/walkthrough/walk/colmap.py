# colmap.py key photos… : COLMAP finds what the photos share and where each was taken from, each with its own zoom. Then the room's own straight lines turn the result so the walls run along x and y.
# Writes key.sfm.json (cameras; heights in tripods until scale.py) and key.sfm.npz (every shared spot, in 3D)
import sys,os,json,math,shutil,time,numpy as np,cv2,pycolmap
from scipy.optimize import least_squares
from square import segs,R3
key,*P=sys.argv[1:];D=f'@REPO@/photos/@SITE@/{key}/';W=os.path.abspath(f'sfm-{key}');t0=time.time();shutil.rmtree(W,ignore_errors=True);os.makedirs(W+'/im')
for p in P: cv2.imwrite(f'{W}/im/{p}.png',cv2.imread(D+p+'.webp'))
db=W+'/d.db';r=pycolmap.ImageReaderOptions();r.camera_model='SIMPLE_PINHOLE';r.default_focal_length_factor=float(os.environ.get('LENS',.45))
e=pycolmap.FeatureExtractionOptions();e.num_threads=4;e.sift.max_num_features=int(os.environ.get('SPOTS',6000));e.sift.peak_threshold=.0045;e.sift.edge_threshold=16;e.sift.estimate_affine_shape=False;e.sift.domain_size_pooling=False;e.max_image_size=1600
pycolmap.extract_features(db,W+'/im',camera_mode=pycolmap.CameraMode.PER_IMAGE,reader_options=r,extraction_options=e);print('spots found',round(time.time()-t0),'s',flush=True)
m=pycolmap.FeatureMatchingOptions();m.num_threads=4;m.guided_matching=True;m.sift.max_ratio=.85;g=pycolmap.TwoViewGeometryOptions();g.min_num_inliers=12;g.ransac.max_error=3.
pycolmap.match_exhaustive(db,matching_options=m,verification_options=g)
with pycolmap.Database.open(db) as d:
    n={i.image_id:i.name[:-4] for i in d.read_all_images()};ids,tv=d.read_two_view_geometries();print('pairs',{'-'.join(sorted((n[a],n[b]))):len(v.inlier_matches) for (a,b),v in zip([pycolmap.pair_id_to_image_pair(k) for k in ids] if not isinstance(ids[0],(tuple,list)) else ids,tv) if len(v.inlier_matches)>14},round(time.time()-t0),'s')
o=pycolmap.IncrementalPipelineOptions();o.min_num_matches=12;o.multiple_models=True;o.min_model_size=3;o.mapper.init_min_num_inliers=40;o.mapper.abs_pose_min_num_inliers=14;o.mapper.init_min_tri_angle=6.;o.ba_refine_principal_point=False;o.num_threads=4
os.makedirs(W+'/out');S=pycolmap.incremental_mapping(db,W+'/im',W+'/out',o);print({k:(len(v.reg_image_ids()),v.num_points3D()) for k,v in S.items()},round(time.time()-t0),'s')
S=sorted(S.values(),key=lambda v:-len(v.reg_image_ids()));out={}
for s in S[:1]:
    for i in s.reg_image_ids(): im=s.image(i);c=s.camera(im.camera_id);T=im.cam_from_world() if callable(im.cam_from_world) else im.cam_from_world;out[im.name[:-4]]=(T.rotation.matrix(),-T.rotation.matrix().T@T.translation,c.params)
    X=np.array([q.xyz for q in s.points3D.values()]);er=np.array([q.error for q in s.points3D.values()]);tr=[[(s.image(t.image_id).name[:-4],*s.image(t.image_id).points2D[t.point2D_idx].xy) for t in q.track.elements] for q in s.points3D.values()]
# the walls' own directions, from every photo's straight lines at once
N=[];wt=[]
for p,(R,E,f) in out.items(): L,ln=segs(cv2.imread(f'{W}/im/{p}.png'));L=np.array(L,float);a=np.c_[(L[:,0]-f[1])/f[0],(L[:,1]-f[2])/f[0],np.ones(len(L))];b=np.c_[(L[:,2]-f[1])/f[0],(L[:,3]-f[2])/f[0],np.ones(len(L))];q=np.cross(a,b);q/=np.linalg.norm(q,axis=1,keepdims=True);N.append(q@R);wt.append(np.minimum(ln,.3))
N=np.vstack(N);wt=np.concatenate(wt);up=-np.mean([R[1] for R,_,_ in out.values()],0);up/=np.linalg.norm(up)
def rot(v): return cv2.Rodrigues(np.asarray(v,float))[0]
z=up;x=np.cross([0,1,0.],z) if abs(z[1])<.9 else np.cross([1.,0,0],z);x/=np.linalg.norm(x);B0=np.stack([x,np.cross(z,x),z]);best=None
for a in range(0,90,3):
    B=rot([0,0,math.radians(a)])@B0;v=np.zeros(3)
    for tol in (.12,.06,.03,.015): e_=np.abs(N@(rot(v)@B).T);k=e_.argmin(1);ok=e_.min(1)<tol;v=least_squares(lambda v:(N[ok]@(rot(v)@B).T)[np.arange(ok.sum()),k[ok]]*np.sqrt(wt[ok]),v,loss='soft_l1',f_scale=.004).x
    e_=np.abs(N@(rot(v)@B).T).min(1);sc=(wt*(e_<.008)).sum()
    if best is None or sc>best[0]: best=(sc,rot(v)@B)
B=best[1];print('lines along the walls',round(best[0]/wt.sum(),2));Y=X@B.T;C={}
flip=np.diag([1.,-1.,1.]) # our plans run down the page
for p,(R,E,f) in out.items():
    Q=R@B.T@flip;zz=Q[2];h=math.degrees(math.atan2(zz[0],-zz[1]))%360;t=math.degrees(math.asin(zz[2]));R0=R3(math.radians(h),math.radians(t),0);r=math.degrees(math.atan2(Q[0]@R0[1],Q[0]@R0[0]));im=cv2.imread(f'{W}/im/{p}.png');C[p]=dict(p=p,f=0,w=im.shape[1],ht=im.shape[0],x=float((B@E)[0]),y=-float((B@E)[1]),z=float((B@E)[2]),h=h,t=t,r2=r,cx=f[1]/im.shape[1],cy=f[2]/im.shape[0],l=f[0]/max(im.shape[:2]))
Y[:,1]*=-1;H=np.array([c['z'] for c in C.values()]);print('heights',np.round(H-H.mean(),3))
json.dump({'cams':[{k:(round(v,5) if isinstance(v,float) else v) for k,v in C[p].items()} for p in sorted(C)],'floors':[{'z':0}]},open(f'{key}.sfm.json','w'));np.savez(f'{key}.sfm.npz',X=Y,e=er);json.dump(tr,open(f'{key}.tracks.json','w'))
for p in sorted(C): c=C[p];print(p,'at',*(round(c[k],2) for k in 'xyz'),'turn',round(c['h'],1),'tilt',round(c['t'],2),round(c['r2'],2),'lens',round(c['l'],4))
print('missing',[p for p in P if p not in C],len(X),'spots, off by',np.percentile(er,[50,90]).round(2),'px',round(time.time()-t0),'s')
