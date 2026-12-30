#version 330 core
in vec2 uv;
uniform sampler2D imageMap,depthTex,contacts;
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
 vec4 effects=texture(contacts,p);
 x=x*effects.a+effects.rgb;
 if(quality>.5){
  vec2 blur=clamp(pan.xy*.13,vec2(-.006),vec2(.006));
  x=.76*x+.12*(texture(imageMap,p+blur).rgb+texture(imageMap,p-blur).rgb);
 }
 x*=.96-.078*dot(uv,uv);
 vec3 c=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
 c=clamp(c,0.,1.);
 result=vec4(mix(12.92*c,1.055*pow(c,vec3(1./2.4))-.055,step(vec3(.0031308),c)),1);
}
