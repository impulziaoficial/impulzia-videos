import sys,glob
from PIL import Image
pre=sys.argv[1]; fs=sorted(glob.glob(f'prev/{pre}-*.png')); fs=[f for f in fs if 'sheet' not in f]
ims=[Image.open(f).resize((270,480)) for f in fs]
W=Image.new('RGB',(270*5,480*((len(ims)+4)//5)),'white')
for i,im in enumerate(ims): W.paste(im,(270*(i%5),480*(i//5)))
W.save(f'prev/{pre}-sheet.png')
