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
for i in range(8):
 w,h=(960,540) if i==6 else (1280,720)
 print(i,g.probe(w,h,buf))
 im=Image.frombytes('RGBA',(w,h),buf.raw[:w*h*4]).convert('RGB').transpose(Image.Transpose.FLIP_TOP_BOTTOM)
 assert max(b-a for a,b in im.getextrema())>80
 im.save('/tmp/live%d.png'%i)
 im.thumbnail((360,208));im.save('/tmp/v%d.jpg'%i)
