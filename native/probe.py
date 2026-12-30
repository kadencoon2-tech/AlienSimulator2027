import os
os.environ['EGL_PLATFORM']='surfaceless'
from ctypes import *
from PIL import Image
e=CDLL('libEGL.so.1')
P,I=c_void_p,c_int
def api(name,r,*args):
 f=getattr(e,'egl'+name);f.argtypes=args;f.restype=r;return f
d=api('GetDisplay',P,P)(None)
assert api('Initialize',I,P,P,P)(d,None,None)
assert api('BindAPI',I,I)(0x30A2)
a=(I*5)(0x3033,1,0x3040,8,0x3038)
cfg=P();n=I()
assert api('ChooseConfig',I,P,P,P,I,P)(d,a,byref(cfg),1,byref(n)) and n.value
w,h=1280,720
s=api('CreatePbufferSurface',P,P,P,P)(d,cfg,(I*5)(0x3057,w,0x3056,h,0x3038))
c=api('CreateContext',P,P,P,P,P)(d,cfg,None,None)
assert api('MakeCurrent',I,P,P,P,P)(d,s,s,c)
g=CDLL('./probe.so');g.start()
buf=create_string_buffer(w*h*4)
for i in range(3):
 print(g.probe(w,h,buf,c_float(1),i))
 im=Image.frombytes('RGBA',(w,h),buf.raw).convert('RGB').transpose(Image.Transpose.FLIP_TOP_BOTTOM)
 assert max(b-a for a,b in im.getextrema())>100
 im.save('/tmp/frame%d.png'%i)
 im.thumbnail((440,250));im.save('/tmp/thumb%d.jpg'%i)
a=g.probe(640,360,buf,c_float(0),0)
before=buf.raw[:640*360*4]
b=g.probe(640,360,buf,c_float(1.75),0)
assert a==b and before!=buf.raw[:640*360*4]
assert g.probe(w,h,buf,c_float(1),0)>0
print('PASS camera presets, frame variation, resize and restore')
