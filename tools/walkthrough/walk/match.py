# The same spots, found in two photos
import sys,time,cv2,json,numpy as np,torch
from PIL import Image
from transformers import AutoImageProcessor,AutoModelForKeypointMatching
torch.set_num_threads(4);N=sys.argv[4] if len(sys.argv)>4 else 'zju-community/efficientloftr';pr=AutoImageProcessor.from_pretrained(N);m=AutoModelForKeypointMatching.from_pretrained(N).eval();P=sys.argv[1];O=sys.argv[3];R=json.load(open(O)) if __import__('os').path.exists(O) else {}
for q in sys.argv[2].split(','):
    a,b=q.split('-');t=time.time();A,B=[Image.open(f'{P}{x}.webp').convert('RGB') for x in(a,b)]
    with torch.inference_mode(): i=pr([[A,B]],return_tensors='pt');o=m(**i)
    r=pr.post_process_keypoint_matching(o,[[(A.height,A.width),(B.height,B.width)]],threshold=.2)[0];k0,k1,s=r['keypoints0'].numpy(),r['keypoints1'].numpy(),r['matching_scores'].numpy();R[q]=[[round(float(v),1) for v in (*x,*y)]+[round(float(z),2)] for x,y,z in zip(k0,k1,s)];print(q,len(k0),'matches',round(time.time()-t,1),'s',flush=True)
json.dump(R,open(O,'w'))
