# Looks at every photo once and remembers it, so asking for outlines is quick afterwards
import sys,os,time,cv2,numpy as np,torch
from transformers import SamModel,SamProcessor
key,src=sys.argv[1:3];only=sys.argv[3].split(',') if len(sys.argv)>3 else None;torch.set_num_threads(4);N='facebook/sam-vit-base';m=SamModel.from_pretrained(N,local_files_only=True).eval();pr=SamProcessor.from_pretrained(N,local_files_only=True);os.makedirs(f'emb/{key}',exist_ok=True)
for f in sorted(os.listdir(src)):
    p=f[:-5]
    if not f.endswith('.webp') or f.endswith('-s.webp') or not p.isdigit() or only and p not in only or os.path.exists(f'emb/{key}/{p}.npz'): continue
    a=cv2.cvtColor(cv2.imread(f'{src}/{f}'),cv2.COLOR_BGR2RGB);k=1024/max(a.shape[:2]);a=cv2.resize(a,None,fx=k,fy=k,interpolation=cv2.INTER_AREA);x=pr(a,return_tensors='pt')
    with torch.inference_mode(): e=m.get_image_embeddings(x['pixel_values'])
    np.savez(f'emb/{key}/{p}.npz',e=e.numpy().astype(np.float16),o=x['original_sizes'].numpy(),r=x['reshaped_input_sizes'].numpy());print(p,end=' ',flush=True)
