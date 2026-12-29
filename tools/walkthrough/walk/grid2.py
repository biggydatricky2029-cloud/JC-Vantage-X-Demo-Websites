# grid2.py key cams.json out.jpg photos… : lines and a percent grid, two to a row, for reading positions
import sys,subprocess,os
from PIL import Image,ImageDraw,ImageFont
key,src,out,*P=sys.argv[1:];W='@WORK@/';subprocess.run([sys.executable,W+'lines.py',key,W+'_g.jpg','1',*P],env={**os.environ,'SRC':src},cwd=W,stderr=subprocess.DEVNULL)
a=Image.open(W+'_g.jpg');n=len(P);h=a.height//n;o=[a.crop((0,i*h,1900,(i+1)*h)).resize((948,round(h*948/1900)),Image.LANCZOS) for i in range(n)];H=o[0].height;O=Image.new('RGB',(1900,-(-n//2)*(H+4)));f=ImageFont.load_default(14)
for i,b in enumerate(o):
    d=ImageDraw.Draw(b,'RGBA')
    for k in range(1,20): d.line([(948*k/20,0),(948*k/20,H)],fill=(255,0,255,60 if k%2 else 110));d.line([(0,H*k/20),(948,H*k/20)],fill=(255,0,255,60 if k%2 else 110));k%2 or (d.text((948*k/20+2,1),str(k*5),fill=(255,0,200),font=f),d.text((2,H*k/20+1),str(k*5),fill=(255,0,200),font=f))
    O.paste(b,(i%2*952,i//2*(H+4)))
O.save(out,quality=88);print(O.size)
