from PIL import Image, ImageFilter, ImageDraw
import numpy as np
import os; B=os.path.dirname(os.path.abspath(__file__))+'/../'; S=B+'src/'; O=B+'site/img/'
def piece(f,box,scale,feather):
    im=Image.open(S+f).convert('RGB').crop(box)
    im=im.resize((int(im.width*scale),int(im.height*scale)),Image.LANCZOS)
    m=Image.new('L',im.size,0); d=ImageDraw.Draw(m)
    d.rectangle([feather,feather,im.width-feather,im.height-feather],fill=255)
    m=m.filter(ImageFilter.GaussianBlur(feather/2))
    return im,m
def build(W,H,cx,floor,sc,out):
    bg=(236,234,230)
    c=Image.new('RGB',(W,H),bg)
    # duo: pad box generously so feather sits in empty bg
    duo,dm=piece('pack-duo.png',(40,20,860,875),sc,int(50*sc))
    jar,jm=piece('pack-clay-mango.png',(140,170,1040,960),sc*0.55,int(40*sc))
    # floor line in duo crop: 852-20 ; in jar crop: 929-170
    dfloor=(852-20)*sc; jfloor=(929-170)*sc*0.55
    gap=int(-30*sc)
    total=duo.width+gap+jar.width
    x0=int(cx-total/2)
    c.paste(duo,(x0,int(floor-dfloor)),dm)
    c.paste(jar,(x0+duo.width+gap,int(floor-jfloor-8*sc)),jm)
    c.save(out,quality=88)
build(2560,1280,1280,1210,1.32,O+'hero8.jpg')
build(1000,900,500,850,0.72,O+'hero8-m.jpg')
