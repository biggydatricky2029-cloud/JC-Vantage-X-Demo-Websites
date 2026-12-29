# sheet.py out-prefix stops… : the look-around rows, six stops to a sheet
import sys
from PIL import Image,ImageDraw,ImageFont
o,*S=sys.argv[1:];F=[Image.open(f'rd{s}.jpg') for s in S];h=F[0].height
for k in range(0,len(S),7):
    P=list(zip(S,F))[k:k+7];O=Image.new('RGB',(1920,h*len(P)))
    for i,(s,f) in enumerate(P): O.paste(f,(0,i*h));ImageDraw.Draw(O).text((8,i*h+4),s,fill=(230,0,0),font=ImageFont.load_default(26))
    O.save(f'{o}{k//7+1}.jpg',quality=86)
