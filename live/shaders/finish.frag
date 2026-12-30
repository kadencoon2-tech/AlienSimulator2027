#version 330 core
in vec2 uv;
uniform sampler2D imageMap,depthTex;
uniform vec3 pan;
uniform float quality;
out vec4 result;
float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
// Estimate a tangent to high-contrast edges, then filter along that line.
vec3 smoothEdges(vec2 p){
 vec2 stepUV=1./vec2(textureSize(imageMap,0));
 vec3 center=texture(imageMap,p).rgb;
 float nw=luma(texture(imageMap,p-stepUV).rgb);
 float se=luma(texture(imageMap,p+stepUV).rgb);
 float ne=luma(texture(imageMap,p+stepUV*vec2(1,-1)).rgb);
 float sw=luma(texture(imageMap,p+stepUV*vec2(-1,1)).rgb);
 float lo=min(min(nw,se),min(ne,sw)),hi=max(max(nw,se),max(ne,sw));
 if(hi-lo<max(.028,.11*hi))return center;
 vec2 tangent=vec2(se+sw-ne-nw,nw+sw-ne-se);
 vec2 offset=stepUV*clamp(tangent/(.05+min(abs(tangent.x),abs(tangent.y))),-3.,3.)*.36;
 vec3 filtered=.5*(texture(imageMap,p-offset).rgb+texture(imageMap,p+offset).rgb);
 return mix(center,filtered,.62);
}
void main(){
 vec2 p=.5+.5*uv,px=1./vec2(textureSize(imageMap,0));
 vec3 x=smoothEdges(p);
 if(quality>.5){
  float z=.04/(1.0002-texture(depthTex,p).r);
  float ao=0.;vec3 bright=vec3(0);
  for(int i=0;i<12;i++){
   vec2 dir=vec2(cos(2.4*float(i)),sin(2.4*float(i)))*px;
   float r=(float(i)+1.)/12.;
   float dz=z-.04/(1.0002-texture(depthTex,p+dir*r*clamp(82./z,3.,34.)).r);
   ao+=smoothstep(.02,.13,dz)*(1.-smoothstep(.18,.82,dz));
   bright+=max(vec3(0),texture(imageMap,p+dir*r*14.).rgb-1.3);
  }
  x=x*(1.-ao*.034)+min(bright,vec3(24))*.017;
  vec2 blur=clamp(pan.xy*.13,vec2(-.006),vec2(.006));
  x=.76*x+.12*(texture(imageMap,p+blur).rgb+texture(imageMap,p-blur).rgb);
 }
 x*=.96-.078*dot(uv,uv);
 vec3 c=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
 result=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1);
}
