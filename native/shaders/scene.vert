#version 330 core
layout(location=0) in vec3 vertex;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 center;
layout(location=3) in vec3 extent;
layout(location=4) in vec4 tint;
layout(location=5) in mat3 basis;
uniform vec3 eye,forward,rightDir,upDir,anchor,sun;
uniform float aspect,seconds;
uniform int pass;
out vec3 P,N,base,shadowCoord;
flat out int mat;
void main(){
 mat=int(tint.w+.5);
 base=pow(tint.rgb/255.,vec3(2.2));
 P=center+basis*(vertex*extent);
 N=basis*(normal/max(extent,vec3(.0001)));
 if(mat==13||mat==4)P.x+=.045*sin(P.z+P.x*.4+seconds*1.6)*max(vertex.y+.5,0.);
 if(mat==16)P+=normalize(N)*.005*sin(seconds*2.)*exp(-35.*pow(abs(P.y-center.y-.12),2.));
 vec3 tangent=normalize(cross(sun,vec3(0,1,0))),q=P-anchor;
 vec3 light=vec3(dot(q,tangent)/32.,dot(q,cross(tangent,sun))/32.,-dot(q,sun)/100.);
 // Quantize the projected world origin to a whole shadow texel.
 vec2 origin=vec2(dot(anchor,tangent),dot(anchor,cross(tangent,sun)));
 light.xy+=(origin-round(origin*32.)/32.)/32.;
 shadowCoord=.5+.5*light;
 vec3 d=P-eye;
 float z=dot(d,forward);
 gl_Position=pass==1?vec4(light,1):vec4(1.46*dot(d,rightDir)/aspect,1.46*dot(d,upDir),1.0004*z-.08,z);
}
