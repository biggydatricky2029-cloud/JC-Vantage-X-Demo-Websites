# Outlines on demand: out(key, photo, box and/or points in percent) -> a mask the size of the photo at 1024 across
import numpy as np,torch,cv2
from transformers import SamModel,SamProcessor
N='facebook/sam-vit-base';_m=SamModel.from_pretrained(N,local_files_only=True).eval();_p=SamProcessor.from_pretrained(N,local_files_only=True);_e={}
def emb(key,p):
    if (key,p) not in _e: d=np.load(f'emb/{key}/{p}.npz');_e[key,p]=(torch.tensor(d['e'].astype(np.float32)),torch.tensor(d['o']),torch.tensor(d['r']))
    return _e[key,p]
def out(key,p,box=None,pts=(),neg=(),pick=None,again=True,poly=None):
    # poly: an outline given by hand instead, in percent
    e,o,r=emb(key,p);h,w=[int(v) for v in o[0]]
    if poly is not None: m=np.full((h,w),-6.,np.float32);cv2.fillPoly(m,[(np.array(poly,float)/100*[w,h]*16).round().astype(np.int32)],6.,shift=4);return cv2.GaussianBlur(m,(0,0),1.),1.
    k=float(r[0][1])/w;kw={}
    if box is not None: kw['input_boxes']=torch.tensor([[[box[0]/100*w*k,box[1]/100*h*k,box[2]/100*w*k,box[3]/100*h*k]]],dtype=torch.float32)
    P=[*pts,*neg]
    if P: kw['input_points']=torch.tensor([[[[u/100*w*k,v/100*h*k] for u,v in P]]],dtype=torch.float32);kw['input_labels']=torch.tensor([[[1]*len(pts)+[0]*len(neg)]])
    with torch.inference_mode():
        q=_m(image_embeddings=e,multimask_output=True,**kw);s=q.iou_scores[0,0].numpy();j=int(s.argmax()) if pick is None else pick
        if again: q=_m(image_embeddings=e,multimask_output=False,input_masks=q.pred_masks[:,0,j:j+1],**kw);j=0;s=q.iou_scores[0,0].numpy()
        m=torch.nn.functional.interpolate(q.pred_masks[:,0,j:j+1],(1024,1024),mode='bilinear',align_corners=False)[0,0,:int(r[0][0]),:int(r[0][1])];m=torch.nn.functional.interpolate(m[None,None],(h,w),mode='bilinear',align_corners=False)[0,0].numpy()
    return m,float(s[j])
