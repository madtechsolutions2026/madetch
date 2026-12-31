"""Block models for the MadTech site. Each shape is a signed distance scene
sampled on a grid; only the surface blocks are kept, with soft shading baked in.
Run: python3 shapes.py OUTDIR"""
import numpy as np, sys, os, json, base64
from scipy.ndimage import gaussian_filter
N=int(os.environ.get('N',15000))
def L(*a): return np.sqrt(sum(x*x for x in a))
class S:
    def __init__(s,X,Y,Z): s.X,s.Y,s.Z=X,Y,Z; s.d=np.full(X.shape,9.); s.c=np.zeros(X.shape,np.uint8)
    def add(s,d,c): m=d<np.minimum(s.d,0.0)+ (s.d>0)*9; m=(d<0); s.c[m]=c; s.d=np.minimum(s.d,d)
    def cut(s,d): s.d=np.maximum(s.d,-d)
    def paint(s,d,c): s.c[(d<0)&(s.d<0)]=c
def loc(s,p,ry=0,rz=0,rx=0):
    x,y,z=s.X-p[0],s.Y-p[1],s.Z-p[2]
    if ry: c,q=np.cos(ry),np.sin(ry); x,z=c*x-q*z,q*x+c*z
    if rz: c,q=np.cos(rz),np.sin(rz); x,y=c*x+q*y,-q*x+c*y
    if rx: c,q=np.cos(rx),np.sin(rx); y,z=c*y+q*z,-q*y+c*z
    return x,y,z
def box(q,h,r=0.):
    a=[np.abs(v)-(b-r) for v,b in zip(q,h)]
    return L(*[np.maximum(v,0) for v in a])+np.minimum(np.maximum(np.maximum(a[0],a[1]),a[2]),0)-r
def cyl(q,r,h,ax='z',e=0.):
    x,y,z=q; a,b,t={'z':(x,y,z),'y':(x,z,y),'x':(y,z,x)}[ax]
    u,v=L(a,b)-(r-e),np.abs(t)-(h-e); return np.minimum(np.maximum(u,v),0)+L(np.maximum(u,0),np.maximum(v,0))-e
def tor(q,R,r,ax='z'):
    x,y,z=q; a,b,t={'z':(x,y,z),'y':(x,z,y),'x':(y,z,x)}[ax]; return L(L(a,b)-R,t)-r
def cap(s,a,b,r):
    a,b=np.array(a,float),np.array(b,float); ab=b-a; p=(s.X-a[0],s.Y-a[1],s.Z-a[2])
    h=np.clip(sum(p[i]*ab[i] for i in range(3))/ab.dot(ab),0,1); return L(*[p[i]-ab[i]*h for i in range(3)])-r
def poly(x,y,pts):  # signed distance to polygon
    pts=np.array(pts,float); d=np.full(x.shape,1e9); sg=np.ones(x.shape); n=len(pts)
    for i in range(n):
        a,b=pts[i],pts[i-1]; e=b-a; wx,wy=x-a[0],y-a[1]; t=np.clip((wx*e[0]+wy*e[1])/(e@e),0,1)
        d=np.minimum(d,(wx-e[0]*t)**2+(wy-e[1]*t)**2)
        c1,c2,c3=y>=a[1],y<b[1],e[0]*wy>e[1]*wx; f=(c1&c2&c3)|(~c1&~c2&~c3); sg=np.where(f,-sg,sg)
    return sg*np.sqrt(d)
def ext(d,z,h): return np.maximum(d,np.abs(z)-h)
W,K,BL,OR,YE,LI,GR,CY,PK,RD,GD,BR,GN,NV,CR,SK=range(16)
PAL=['#f7f7f4','#17181c','#1b45ff','#ff5a26','#ffc52e','#b7a2ff','#9aa0aa','#5fd0f5','#ff86b4','#e0242f','#d9a441','#8a4b2a','#2f9e5b','#101c4a','#f1e4cc','#cfd3da']
def scooter(s):
    for x in(-1.28,1.28):
        s.add(tor(loc(s,(x,-.95,0)),.42,.17),K); s.add(cyl(loc(s,(x,-.95,0)),.3,.1,'z',.03),SK); s.add(cyl(loc(s,(x,-.95,0)),.1,.17),K)
    s.add(ext(poly(s.X,s.Y,[(-1.75,-.38),(-1.55,.22),(-.2,.3),(-.05,-.1),(.05,-.62),(.62,-.66),(.62,-.92),(-.75,-.92),(-.95,-.5)])-.06,s.Z,.36),W)
    s.add(ext(poly(s.X,s.Y,[(-1.7,-.25),(-1.6,.02),(-.45,.06),(-.5,-.2)])-.02,s.Z,.42),OR)
    s.add(box(loc(s,(-.9,.42,0),rz=.03),(.78,.15,.34),.12),K)
    s.add(box(loc(s,(-1.72,.28,0)),(.12,.1,.3),.05),RD)
    s.add(ext(poly(s.X,s.Y,[(.5,-.72),(.78,-.7),(1.12,.62),(.86,.74)])-.07,s.Z,.38),W)
    s.add(ext(poly(s.X,s.Y,[(.86,-.35),(1.05,-.4),(1.24,.45),(1.05,.6)])-.02,s.Z,.24),OR)
    s.add(tor(loc(s,(1.28,-.95,0)),.62,.1)+np.where(s.Y<-.72,9,0),OR)
    s.add(cap(s,(1.28,-.95,.25),(.98,.25,.25),.06),GR); s.add(cap(s,(1.28,-.95,-.25),(.98,.25,-.25),.06),GR)
    s.add(cap(s,(.95,.6,0),(.86,1.05,0),.1),K); s.add(box(loc(s,(.95,1.06,0),rz=-.2),(.26,.2,.34),.12),W)
    s.add(cyl(loc(s,(1.2,1.05,0)),.17,.06,'x',.02),YE); s.add(cap(s,(.8,1.14,-.78),(.8,1.14,.78),.065),K)
    for z in(-1,1):
        s.add(cap(s,(.8,1.14,z*.55),(.8,1.14,z*.82),.09),K); s.add(cap(s,(.85,1.16,z*.48),(.95,1.42,z*.74),.03),K); s.add(box(loc(s,(.95,1.47,z*.82)),(.05,.11,.17),.05),K)
def camera(s):
    s.add(box(loc(s,(0,0,0)),(1.55,.92,.48),.16),K); s.add(box(loc(s,(0,.72,0)),(1.55,.24,.48),.1),SK); s.add(box(loc(s,(0,-.86,0)),(1.55,.1,.48),.06),SK)
    s.add(ext(poly(s.X,s.Y,[(-.62,.9),(-.4,1.32),(.4,1.32),(.62,.9)])-.03,s.Z,.42),SK); s.add(box(loc(s,(0,1.1,.42)),(.24,.13,.05),.03),K)
    s.add(cyl(loc(s,(0,-.08,.65)),.86,.22,'z',.05),SK); s.add(cyl(loc(s,(0,-.08,.95)),.76,.26,'z',.05),K)
    s.add(tor(loc(s,(0,-.08,1.0)),.76,.045),OR); s.add(cyl(loc(s,(0,-.08,1.24)),.68,.08,'z',.03),K); s.cut(cyl(loc(s,(0,-.08,1.4)),.54,.3))
    s.add(L(s.X,s.Y+.08,s.Z-.62)-.6,NV); q=loc(s,(-.2,.14,1.14)); s.paint(L(q[0],q[1],q[2]*.6)-.15,W); q=loc(s,(.16,-.28,1.1)); s.paint(L(q[0],q[1],q[2]*.6)-.22,BL)
    s.add(cyl(loc(s,(-1.1,1.06,0)),.24,.14,'y',.03),K); s.add(cyl(loc(s,(1.0,1.06,0)),.3,.12,'y',.03),K); s.add(cyl(loc(s,(1.0,1.2,0)),.12,.06,'y'),OR)
    s.add(box(loc(s,(-1.05,.45,.5)),(.18,.12,.04),.02),W); s.add(box(loc(s,(1.12,.3,.5)),(.1,.1,.04),.02),RD)
def watch(s):
    w=np.where(s.Y>0,1,1)*(.52-.05*np.clip(np.abs(s.Y)-1,0,2)); zb=-.12-.32*np.clip(np.abs(s.Y)-.9,0,3)**1.5
    s.add(np.maximum(np.maximum(np.abs(s.X)-w,np.abs(s.Z-zb)-.09),np.abs(s.Y)-2.0),BR)
    for sg in(-1,1):
        s.paint(np.maximum(np.abs(np.abs(s.X)-w+.09)-.03,-(s.Z-zb)),CR)
        for sx in(-1,1): s.add(box(loc(s,(sx*.52,sg*.98,-.08)),(.1,.24,.14),.05),GD)
    s.add(cyl(loc(s,(0,0,0)),1.08,.22,'z',.08),GD); s.cut(cyl(loc(s,(0,0,.3)),.95,.17)); s.paint(cyl(loc(s,(0,0,.1)),.95,.1),NV)
    s.add(cyl(loc(s,(1.18,0,0)),.13,.12,'x',.03),GD); s.add(cyl(loc(s,(0,0,.06)),.95,.05),NV)
    for i in range(12):
        a=i*np.pi/6; r=.8; s.add(box(loc(s,(r*np.sin(a),r*np.cos(a),.14),rz=-a),(.035 if i%3 else .05,.09 if i%3 else .13,.05)),GD if i%3 else W)
    s.add(box(loc(s,(-.21,.21,.17),rz=np.pi/4),(.05,.34,.05)),W); s.add(box(loc(s,(.3,.2,.2),rz=-.98),(.04,.42,.05)),W); s.add(box(loc(s,(.1,-.33,.23),rz=.3+np.pi),(.022,.48,.04)),OR); s.add(cyl(loc(s,(0,0,.2)),.09,.1),GD)
def crystal(s):
    def hexp(p,r,h,rz,rx,c1,c2):
        x,y,z=loc(s,p,rz=rz,rx=rx); rr=r*(1-.12*(y/h)); d=np.max([np.abs(x*np.cos(a)+z*np.sin(a)) for a in(0,np.pi/3,2*np.pi/3)],0)
        d=np.maximum(d-rr,np.maximum(d*1.5+y-h,-y)); s.add(d,c1); s.paint(np.maximum(d,np.where((np.floor((np.arctan2(z,x)+np.pi/6)/(np.pi/3))%2)==0,-1,1)),c2); s.paint(np.maximum(d,-(y-h*.86)+0),W)
    hexp((0,-1.1,0),.46,2.7,0,0,LI,PK); hexp((-.55,-1.1,.15),.34,1.95,.34,-.08,LI,BL); hexp((.6,-1.1,.05),.36,2.1,-.32,.05,PK,LI)
    hexp((.2,-1.1,.55),.27,1.35,-.12,-.42,CY,LI); hexp((-.2,-1.1,.6),.22,1.0,.3,-.5,PK,LI); hexp((-1.0,-1.1,-.05),.24,1.15,.72,0,PK,LI); hexp((1.05,-1.1,-.1),.23,1.1,-.8,0,LI,CY); hexp((0,-1.1,-.5),.32,1.9,.1,.35,BL,LI)
    n=.06*np.sin(s.X*9)*np.cos(s.Z*8); s.add(L(s.X/1.7,(s.Y+1.2)/.42,s.Z/1.05)-1+n,K); s.paint(-(s.Y+1.02),SK) if 0 else None
def house(s):
    s.add(box(loc(s,(0,-1.42,0)),(2.15,.08,1.45),.03),GN); s.add(box(loc(s,(-.2,-.72,0)),(1.55,.66,1.0),.02),W)
    s.add(ext(poly(s.X+.2,s.Y,[(-1.8,-.06),(0,1.12),(1.8,-.06)]),s.Z,1.18),OR); s.paint(np.maximum(np.maximum(np.abs(s.X+.2)-1.55,1.0-np.abs(s.Z)) ,poly(s.X+.2,s.Y,[(-1.5,-.02),(0,.93),(1.5,-.02)])),W)
    s.paint(np.maximum(-(s.Z-1.0),poly(s.X+.2,s.Y,[(-1.5,-.02),(0,.93),(1.5,-.02)])),W)
    s.cut(ext(poly(s.X+.2,s.Y,[(-1.4,-.02),(0,.86),(1.4,-.02)]),s.Z-1.2,.18)); s.add(box(loc(s,(.75,.8,-.3)),(.17,.5,.2)),SK)
    s.add(cyl(loc(s,(-.2,.34,1.0)),.2,.06),YE); s.add(tor(loc(s,(-.2,.34,1.04)),.2,.045),K)
    s.add(box(loc(s,(-.2,-.86,1.02)),(.27,.5,.05)),BL); s.add(L(s.X-.0,s.Y+.88,s.Z-1.1)-.045,YE)
    for x in(-1.15,.78):
        s.add(box(loc(s,(x,-.62,1.02)),(.36,.32,.05)),YE); s.add(box(loc(s,(x,-.62,1.07)),(.025,.32,.03)),W); s.add(box(loc(s,(x,-.62,1.07)),(.36,.025,.03)),W); s.add(box(loc(s,(x,-1.0,1.1)),(.42,.05,.1)),OR)
    for z in(-.5,.45): s.add(box(loc(s,(1.36,-.62,z)),(.05,.32,.28)),YE); s.add(box(loc(s,(-1.76,-.62,z)),(.05,.32,.28)),YE)
    s.add(cap(s,(1.75,-1.3,.7),(1.75,-.8,.7),.08),BR); s.add(L(s.X-1.75,s.Y+.45,s.Z-.7)-.42,GN); s.add(box(loc(s,(-.2,-1.33,1.28)),(.27,.03,.2)),SK)
    s.add(L(s.X+1.75,s.Y+1.2,s.Z-1.15)-.24,GN); s.add(L(s.X+1.35,s.Y+1.24,s.Z-1.2)-.18,GN)
def laptop(s):
    s.add(box(loc(s,(0,-1.0,.35)),(1.95,.08,1.25),.06),SK); s.add(box(loc(s,(0,-.92,.05)),(1.7,.03,.62)),K); s.add(box(loc(s,(0,-.92,1.1)),(.5,.025,.3)),GR)
    kx=np.abs((s.X/.2)%1-.5)<.36; kz=np.abs((s.Z/.2)%1-.5)<.36; s.add(np.where(kx&kz,box(loc(s,(0,-.88,.05)),(1.66,.045,.58)),9),W)
    s.add(box(loc(s,(-1.35,-.88,-.45)),(.26,.05,.08)),OR); q=loc(s,(0,.37,-1.13),rx=-.2); s.add(box(q,(1.95,1.3,.07),.05),SK); q=loc(s,(0,.37,-1.05),rx=-.2); s.add(box(q,(1.84,1.18,.05)),K)
def phone(s):
    s.add(box(loc(s,(0,0,0)),(.92,1.75,.14),.13),SK); s.add(box(loc(s,(0,0,.08)),(.86,1.69,.1),.07),K)
    s.add(box(loc(s,(-.4,1.2,-.16)),(.4,.42,.07),.06),SK)
    for p in((-.58,1.38),(-.22,1.02),(-.58,1.02)): s.add(cyl(loc(s,(p[0],p[1],-.25)),.15,.06),K)
    s.add(box(loc(s,(.94,.5,0)),(.04,.24,.05)),OR)
def robot(s):
    s.add(box(loc(s,(0,.85,0)),(1.0,.68,.68),.26),W); s.add(box(loc(s,(0,.85,.6)),(.8,.46,.12),.1),K)
    for x in(-.36,.36): s.add(cyl(loc(s,(x,.9,.74)),.17,.05,'z',.02),CY); s.add(cyl(loc(s,(x*2.95,.85,0)),.24,.12,'x',.05),OR)
    s.add(np.maximum(tor(loc(s,(0,.72,.74)),.18,.05),s.Y-.68),CY); s.add(cap(s,(0,1.5,0),(0,1.85,0),.05),GR); s.add(L(s.X,s.Y-1.93,s.Z)-.14,OR)
    s.add(cyl(loc(s,(0,.1,0)),.28,.14,'y'),GR); s.add(box(loc(s,(0,-.6,0)),(.78,.62,.52),.2),BL); s.add(box(loc(s,(0,-.5,.5)),(.42,.28,.06),.04),W)
    for i,h in enumerate((.1,.17,.24)): s.add(box(loc(s,(-.22+.22*i,-.66+h,.56)),(.07,h,.04)),(OR,YE,BL)[i])
    for x in(-1,1):
        s.add(L(s.X-x*.9,s.Y+.2,s.Z)-.22,OR)
        if x<0: s.add(cap(s,(-.95,-.2,0),(-1.3,-.72,.12),.13),W); s.add(L(s.X+1.33,s.Y+.8,s.Z-.15)-.22,K)
        else: s.add(cap(s,(.95,-.2,0),(1.5,.22,.1),.13),W); s.add(L(s.X-1.56,s.Y-.36,s.Z-.12)-.23,K)
        s.add(cap(s,(x*.36,-1.2,0),(x*.36,-1.5,0),.17),GR); s.add(box(loc(s,(x*.38,-1.68,.12)),(.3,.16,.44),.1),W)
def megaphone(s):
    x,y,z=loc(s,(0,.1,0),rz=.28); r=.3+.95*np.clip((x+.4)/1.7,0,1)**1.35; R=L(y,z)
    d=np.maximum(np.abs(R-r)-.07,np.abs(x-.45)-.85); s.add(d,OR); s.add(np.maximum(R-r+.02,np.abs(x+.0)-.05),YE)
    s.add(tor((x-1.3,y,z),1.24,.1,'x'),W); s.add(cyl((x+.75,y,z),.42,.42,'x',.08),W); s.add(cyl((x+1.24,y,z),.3,.1,'x',.04),K); s.add(cyl((x-1.12,y,z),.26,.2,'x',.12),BL)
    s.add(box(loc(s,(-.55,-.85,0),rz=.2),(.17,.55,.16),.08),K); s.add(box(loc(s,(-.38,-.62,0),rz=.2),(.08,.14,.08),.03),BL)
    for a,c in((.62,BL),(.28,YE),(-.06,BL)): 
        p=(1.75*np.cos(a),.1+1.75*np.sin(a)); q=(2.15*np.cos(a),.1+2.15*np.sin(a)); s.add(cap(s,(*p,0),(*q,0),.075),c)
def bag(s):
    w=1.15+.12*(s.Y+.4); s.add(np.maximum(np.maximum(np.abs(s.X)-w,np.abs(s.Z)-.5-.05*(s.Y+.4)),np.abs(s.Y+.4)-1.15),OR); s.cut(np.maximum(np.maximum(np.abs(s.X)-1.1,np.abs(s.Z)-.42),-(s.Y-.45)))
    s.paint(np.maximum(-(s.Y-.5),-1+0*s.X),W)
    for z in(-.5,.5): s.add(np.maximum(tor(loc(s,(0,.62,z)),.58,.075),-(s.Y-.45)),K)
    A=poly(s.X,s.Y+.35,[(-.75,-.55),(-.42,-.55),(0,.2),(.42,-.55),(.75,-.55),(0,.72)]); s.add(ext(A,s.Z-.5,.09),W)
    s.add(box(loc(s,(1.35,-.95,.75),ry=.4),(.46,.55,.42),.03),YE); s.add(box(loc(s,(1.35,-.95,.75),ry=.4),(.1,.57,.44)),W)
    s.add(cyl(loc(s,(-1.45,-1.15,.75)),.32,.38,'y',.05),BL); s.add(cyl(loc(s,(-1.45,-.7,.75)),.2,.12,'y',.03),W)
def shop(s):
    s.add(box(loc(s,(0,-1.5,.2)),(2.05,.1,1.4),.03),SK); s.add(box(loc(s,(0,-.35,-.25)),(1.7,1.1,.85),.02),CR); s.cut(box(loc(s,(0,-.55,.55)),(1.5,.75,.55)))
    s.add(box(loc(s,(0,-1.34,.1)),(1.5,.08,.5)),BR); s.add(box(loc(s,(0,.72,-.25)),(1.78,.09,.93)),W)
    st=(np.floor((s.X+1.76)/.44)%2)==0; d=np.maximum(np.maximum(np.abs(s.X)-1.76,np.abs(s.Y-(.42-.42*(s.Z-.55)))-.07),np.abs(s.Z-1.0)-.45); s.add(np.where(st,d,9),RD); s.add(np.where(st,9,d),W)
    v=np.abs(((s.X+1.76)/.44)%1-.5)*.44; d2=np.maximum(np.maximum(np.abs(s.X)-1.76,np.abs(s.Z-1.42)-.06),np.maximum(s.Y-.12,-(s.Y+.12-.3*0+np.sqrt(np.maximum(.05-v*v,0))*.5-.05))); s.add(np.where(st,d2,9),RD); s.add(np.where(st,9,d2),W)
    s.add(box(loc(s,(0,1.12,.35)),(1.25,.32,.1),.04),BL)
    for i,x in enumerate((-.78,-.26,.26,.78)): s.add(box(loc(s,(x,1.12,.47)),(.17,.17,.05),.02),W if i!=2 else YE)
    s.add(box(loc(s,(-.55,-1.0,.35)),(.8,.36,.18)),OR); s.add(box(loc(s,(-.55,-.62,.35)),(.86,.05,.22)),W)
    for x,c in((-1.1,YE),(-.75,PK),(-.4,GN),(-.05,CY)): s.add(L(s.X-x,s.Y+.45,s.Z-.35)-.13,c)
    for y in(-.05,-.45):
        s.add(box(loc(s,(.9,y,.05)),(.5,.03,.2)),BR)
        for i,x in enumerate((.55,.8,1.05,1.3)): s.add(box(loc(s,(x,y+.13,.05)),(.08,.1,.1)),(BL,YE,RD,W)[(i+int(y<-.2))%4])
    s.add(cyl(loc(s,(1.75,-1.2,1.1)),.18,.2,'y'),W); s.add(L(s.X-1.75,s.Y+.8,s.Z-1.1)-.3,GN); s.add(box(loc(s,(-1.6,-1.0,1.25),rx=-.2),(.24,.4,.04)),K)
def mark(s):
    z=.34
    def arm(pts,c): s.add(ext(poly(s.X,s.Y,pts)-.02,s.Z,z),c)
    arm([(-1.75,-1.35),(-.95,-1.35),(0,.25),(.95,-1.35),(1.75,-1.35),(0,1.6)],W)
def bubble(s):
    s.add(box(loc(s,(0,.2,0)),(1.75,1.1,.42),.4),W); s.add(ext(poly(s.X,s.Y,[(-1.15,-.6),(-1.35,-1.6),(-.2,-.8)])-.05,s.Z,.3),W)
    for x,c in((-.8,OR),(0,YE),(.8,BL)): s.add(L(s.X-x,s.Y-.2,(s.Z-.42)*.8)-.27,c)
SH=dict(scooter=(scooter,2.2,2.0,1.1),camera=(camera,1.8,1.6,1.5),watch=(watch,1.5,2.2,1.2),crystal=(crystal,2.2,1.9,1.4),house=(house,2.4,1.7,1.7),laptop=(laptop,2.2,2.0,1.9),phone=(phone,1.2,2.0,.6),robot=(robot,2.1,2.2,1.0),megaphone=(megaphone,2.5,2.0,1.6),bag=(bag,2.1,1.9,1.4),shop=(shop,2.3,1.8,1.9),mark=(mark,2.0,1.9,.6),bubble=(bubble,2.0,1.8,.7))
def sample(f,hx,hy,hz,st):
    g=[np.arange(-h,h+st,st,dtype=np.float32) for h in(hx,hy,hz)]; s=S(*np.meshgrid(*g,indexing='ij')); f(s); o=np.pad(s.d<0,1); c=np.pad(s.c,1)
    nb=o[2:,1:-1,1:-1]&o[:-2,1:-1,1:-1]&o[1:-1,2:,1:-1]&o[1:-1,:-2,1:-1]&o[1:-1,1:-1,2:]&o[1:-1,1:-1,:-2]; core=o[1:-1,1:-1,1:-1]; return g,o,s.c,core&~nb
def build(name):
    f,hx,hy,hz=SH[name]; lo,hi=.03,.16
    for _ in range(9):
        st=(lo+hi)/2; n=sample(f,hx,hy,hz,st)[3].sum()
        if n>N: lo=st
        else: hi=st
    g,o,c,m=sample(f,hx,hy,hz,hi); d=gaussian_filter(o.astype(np.float32),2.2)[1:-1,1:-1,1:-1]; e=gaussian_filter(o.astype(np.float32),5.)[1:-1,1:-1,1:-1]
    i=np.argwhere(m); ao=np.clip(1.42-.62*d[m]/.5*.75-.5*e[m]/.5*.35,.3,1); p=np.stack([g[k][i[:,k]] for k in range(3)],1)
    y0=p[:,1].min(); return hi,p,c[m],ao,y0
if __name__=='__main__':
    out=sys.argv[1]; names=sys.argv[2:] or list(SH); os.makedirs(out,exist_ok=True); man={'palette':PAL,'shapes':{}}; blob=b''
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(4) as ex: R=list(ex.map(build,names))
    for n,(st,p,c,ao,y0) in zip(names,R):
        rng=np.random.default_rng(3); o=rng.permutation(len(p)); p,c,ao=p[o],c[o],ao[o]
        q=np.round(p/st).astype(np.int8); a=np.round(ao*255).astype(np.uint8)
        man['shapes'][n]=dict(n=len(p),step=round(float(st),5),off=len(blob),floor=round(float(y0),3)); blob+=q[:,0].tobytes()+q[:,1].tobytes()+q[:,2].tobytes()+c.astype(np.uint8).tobytes()+a.tobytes(); print(n,len(p),round(st,4))
    man['data']=base64.b64encode(blob).decode(); open(f'{out}/blocks.json','w').write(json.dumps(man)); print(len(blob))
