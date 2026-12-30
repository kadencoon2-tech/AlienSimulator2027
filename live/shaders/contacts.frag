#version 330 core
uniform sampler2D imageMap,depthTex;
uniform float focal,aspect,quality;
in vec2 uv;
out vec4 result;
vec3 viewPoint(vec2 p){
 float z=.04/(1.0002-texture(depthTex,p).r);
 return vec3((p*2.-1.)*vec2(aspect,1.)/focal,1.)*z;
}
void main(){
 vec2 p=.5+.5*uv,px=1./vec2(textureSize(imageMap,0));
 vec3 v=viewPoint(p),normal=normalize(cross(dFdy(v),dFdx(v)));
 float ao=0.;vec3 glow=vec3(0);
 int taps=quality>.5?16:6;
 for(int i=0;i<taps;i++){
  float r=(float(i)+.5)/float(taps);
  vec2 dir=vec2(cos(float(i)*2.4),sin(float(i)*2.4))*px;
  if(v.z<55.&&v.z>.08){
   vec3 d=viewPoint(p+dir*r*clamp(.22*focal/(v.z*px.y),3.,50.))-v;
   float len=length(d);
   ao+=max(dot(d,normal)/max(.0001,len)-.09,0.)*(1.-smoothstep(.08,.54,len));
  }
  vec4 light=texture(imageMap,p+dir*r*18.);
  glow+=light.a*max(vec3(0),light.rgb-.85)*(1.-r);
 }
 result=vec4(min(glow*.58/float(taps),vec3(1.8)),1.-min(.52,ao*1.65/float(taps)));
}
