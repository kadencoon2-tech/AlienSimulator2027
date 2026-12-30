#version 330 core
layout(location=0) in vec3 vertex;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 center;
layout(location=3) in vec3 extent;
layout(location=4) in vec4 tint;
layout(location=5) in mat3 basis;
uniform vec3 eye,forward,rightDir,upDir,anchor,sun;
uniform float aspect,seconds,focal,span;
uniform int pass;
out vec3 P,N,base,localPos;out vec2 photoUV;
flat out int mat;
void main(){
 photoUV=vertex.xy+.5;mat=int(tint.w+.5);
 base=pow(tint.rgb/255.,vec3(2.2));
 localPos=basis*(vertex*extent);P=center+localPos;
 N=basis*(normal/max(extent,vec3(.0001)));
 if(mat==13||mat==4)P.x+=.045*sin(P.z+P.x*.4+seconds*1.6)*max(vertex.y+.5,0.);

 vec3 tangent=normalize(cross(sun,vec3(0,1,0))),q=P-anchor;
 vec3 light=vec3(dot(q,tangent)/span,dot(q,cross(tangent,sun))/span,-dot(q,sun)/100.);
 // Quantize the projected world origin to a whole shadow texel.
 vec2 origin=vec2(dot(anchor,tangent),dot(anchor,cross(tangent,sun)));
 light.xy+=origin/span-round(origin*1024./span)/1024.;

 vec3 d=P-eye;
 float z=dot(d,forward);
 gl_Position=pass==1?vec4(light,1):vec4(focal*dot(d,rightDir)/aspect,focal*dot(d,upDir),1.0004*z-.08,z);
}
