"""Vẽ icon và màn hình chờ cho app (chạy một lần, kết quả đã có sẵn trong project)."""
import math, os
from PIL import Image, ImageDraw
BG=(18,24,38,255); GOLD=(224,180,76,255); GOLD2=(243,210,122,255)
def art(d, W, sc, ox=0, oy=0):
    cx,cy=W/2+ox,W/2+oy; ch=W*sc; cw=ch*0.69
    x0,y0=cx-cw/2-ch*0.05,cy-ch/2
    d.rounded_rectangle([x0,y0,x0+cw,y0+ch],radius=int(cw*0.08),fill=(42,53,85,255),outline=GOLD,width=max(1,int(ch*0.031)))
    m=cw*0.12; d.rectangle([x0+m,y0+ch*0.17,x0+cw-m,y0+ch*0.6],fill=(28,37,64,255))
    sx,sy,r=x0+cw/2,y0+ch*0.385,cw*0.22
    d.polygon([(sx+(r if i%2==0 else r*0.42)*math.sin(i*math.pi/5),sy-(r if i%2==0 else r*0.42)*math.cos(i*math.pi/5)) for i in range(10)],fill=GOLD2)
    for k in range(3): d.rounded_rectangle([x0+m,y0+ch*(0.67+k*0.08),x0+cw-m-(k*cw*0.15),y0+ch*(0.705+k*0.08)],radius=int(ch*0.01),fill=(90,104,140,255))
    mx,my,mr=x0+cw*0.95,y0+ch*0.8,ch*0.15; lw=max(1,int(ch*0.044))
    d.ellipse([mx-mr,my-mr,mx+mr,my+mr],fill=(18,24,38,235),outline=GOLD2,width=lw)
    a=mr*0.72; d.line([mx+a,my+a,mx+a+ch*0.125,my+a+ch*0.125],fill=GOLD2,width=int(lw*1.3))
def icon(size, mode):
    S=4; W=size*S; im=Image.new('RGBA',(W,W),(0,0,0,0)); d=ImageDraw.Draw(im)
    if mode=='rounded': d.rounded_rectangle([0,0,W-1,W-1],radius=int(W*0.22),fill=BG); art(d,W,0.8)
    elif mode=='circle': d.ellipse([0,0,W-1,W-1],fill=BG); art(d,W,0.66)
    elif mode=='full': d.rectangle([0,0,W,W],fill=BG); art(d,W,0.62)
    elif mode=='fg': art(d,W,0.5)
    return im.resize((size,size),Image.LANCZOS)
def splash(w,h):
    S=2; im=Image.new('RGB',(w*S,h*S),(13,18,32)); d=ImageDraw.Draw(im)
    side=min(w,h)*S*0.45; tmp=icon(int(side/S)*S,'rounded')
    im.paste(tmp,(int((w*S-tmp.width)/2),int((h*S-tmp.height)/2)),tmp)
    return im.resize((w,h),Image.LANCZOS)
if __name__=='__main__':
    root=os.path.join(os.path.dirname(__file__),'..')
    web=os.path.join(root,'www','icons'); res=os.path.join(root,'android','app','src','main','res')
    icon(192,'rounded').save(f'{web}/icon-192.png'); icon(512,'rounded').save(f'{web}/icon-512.png'); icon(512,'full').save(f'{web}/maskable-512.png')
    for dens,px in {'mdpi':48,'hdpi':72,'xhdpi':96,'xxhdpi':144,'xxxhdpi':192}.items():
        icon(px,'rounded').save(f'{res}/mipmap-{dens}/ic_launcher.png')
        icon(px,'circle').save(f'{res}/mipmap-{dens}/ic_launcher_round.png')
        icon(int(px*2.25),'fg').save(f'{res}/mipmap-{dens}/ic_launcher_foreground.png')
    for f in os.popen(f'find {res} -name splash.png').read().split():
        w,h=Image.open(f).size; splash(w,h).save(f)
    print('ok')
