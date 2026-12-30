#version 330 core
in vec3 P,N,base,localPos;in vec2 photoUV;
flat in int mat;
uniform sampler2D depthMap,normalMap;
#ifdef VOY_HANDLES
layout(bindless_sampler) uniform samplerCube probes[2];
layout(bindless_sampler) uniform sampler2D integralTex;
#define radianceMap probes[0]
#define irradianceMap probes[1]
#define brdfLUT integralTex
#else
uniform sampler2D brdfLUT;
uniform samplerCube radianceMap,irradianceMap;
#endif
uniform float night,haze,quality;
uniform vec3 anchor,pan;
uniform int numLights,clustered;
uniform usampler3D grid;
uniform vec3 forward,screen;
uniform vec4 points[48];
uniform vec3 sun,eye;
uniform float seconds;
out vec4 result;
uniform int customSky;
uniform sampler2D panorama;
vec3 environment(vec3 d,float mip){
 vec2 st=vec2(.5+atan(d.x,d.z)*.15915494,.5-asin(clamp(d.y,-1.,1.))*.31830989);
 return textureLod(panorama,st,mip).rgb;
}
float hash(vec3 p){
 p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
}
// Two texel-snapped directional cascades. Compare in atlas coordinates.
vec3 projectSun(vec3 p,float span,float layer){
 vec3 t=normalize(cross(sun,vec3(0,1,0))),u=cross(t,sun);
 vec2 center=round(vec2(dot(anchor,t),dot(anchor,u))*1024./span);
 vec2 st=.5+.5*(vec2(dot(p,t),dot(p,u))/span-center/1024.);
 return vec3((st.x+layer)*.5,st.y,.5-dot(p-anchor,sun)/200.);
}
float visibility(float nl){
 vec3 a=projectSun(P,12.,0.),b=projectSun(P,56.,1.);
 bool nearField=max(abs(a.x*2.-.5),abs(a.y-.5))<.47;
 vec3 s=nearField?a:b;
 vec2 stepUV=vec2(1./4096.,1./2048.);
 vec3 dx=dFdx(s),dy=dFdy(s);
 float det=dx.x*dy.y-dy.x*dx.y;
 vec2 slope=abs(det)>1e-10?vec2(dy.y*dx.z-dx.y*dy.z,dx.x*dy.z-dy.x*dx.z)/det:vec2(0);
 slope=clamp(slope,vec2(-3),vec2(3));
 if(!nearField&&max(abs(b.x*2.-1.5),abs(b.y-.5))>.49)return 1.;
 s.z-=(nearField?.000065:.00022)*(1.+2.*(1.-nl));
 float gap=0.,count=0.;
 if(quality>.5)for(int i=0;i<8;i++){
  vec2 off=vec2(cos(float(i)*2.4),sin(float(i)*2.4))*stepUV*3.;
  float d=s.z+dot(slope,off)-texture(depthMap,s.xy+off).r;
  if(d>0.){gap+=d;count++;}
 }
 float radius=1.+min(3.,gap/max(1.,count)*190.);
 float lit=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec2 off=vec2(i,j)*stepUV*radius;
  lit+=step(s.z+dot(slope,off),texture(depthMap,s.xy+off).r);
 }
 return lit/9.;
}
float G(float x,float k){return x/(x*(1.-k)+k);}
vec3 cook(vec3 a,vec3 n,vec3 v,vec3 l,float m,float r){
 vec3 h=normalize(v+l);
 float nl=max(dot(n,l),0.),nv=max(dot(n,v),.001),nh=max(dot(n,h),0.);
 float alpha=r*r,k=(r+1.)*(r+1.)*.125,b=nh*nh*(alpha*alpha-1.)+1.;
 float D=alpha*alpha/(3.14159*b*b);
 vec3 f0=mix(vec3(.04),a,m);
 vec3 F=f0+(1.-f0)*pow(clamp(1.-dot(h,v),0.,1.),5.);
 return nl*((1.-F)*(1.-m)*a/3.14159+D*G(nv,k)*G(nl,k)*F/max(.0001,4.*nv*nl));
}
void main(){
 vec3 v=normalize(eye-P),n=normalize(N);
 if(dot(n,v)<0.)n=-n;
 vec3 a=base;
 // A miniature paper-cut family keepsake drawn directly on the brass frame.
 if(mat==10){
  vec2 p=photoUV;
  a=mix(vec3(.93,.47,.23),vec3(.12,.36,.51),p.y);
  if(distance(p,vec2(.73,.72))<.14)a=vec3(1,.83,.42);
  if(p.y<.34+.015*sin(12.*p.x))a=vec3(.035,.27,.29);
  if(p.y<.18+.04*cos(p.x*6.))a=vec3(.48,.29,.12);
  for(int i=0;i<3;i++){
   vec2 d=p-vec2(.28+.22*float(i),i==1?.39:i==0?.63:.57);
   if(length(d)<.068||(d.y<-.06&&p.y>.09&&abs(d.x)<.072-.07*d.y))a=vec3(.043,.028,.052);
  }
  if(min(min(p.x,1.-p.x),min(p.y,1.-p.y))<.034)a=vec3(.94,.85,.61);
 }
 float r=.72,m=0.;
 if(mat==16){r=.24;a=mix(a,vec3(.29,.36,.35),.6);}
 if(mat==17||mat==21||mat==25){r=.16;m=.66;}
 if(mat==31)r=.36;
 if(mat==8){
  n=normalize(vec3(.05*sin(P.x*6.+seconds),1,.09*cos(P.z*3.-seconds)));
  r=.14;a=vec3(.016,.094,.125);
 }
 float grain=hash(floor(P*185.))-.5;
 float fade=1.-smoothstep(1.,7.,distance(eye,P));
 a*=1.+grain*.14*fade;
 if(mat>=30)a*=1.+.09*fade*sin(P.y*460.)*cos((P.x+P.z)*340.);
 vec3 T=normalize(cross(abs(n.y)<.95?vec3(0,1,0):vec3(1,0,0),n)),B=cross(n,T);
 vec2 mapUV=vec2(dot(localPos,T),dot(localPos,B))*(mat>=30?2.6:1.1);
 vec3 bump=texture(normalMap,mapUV).xyz*2.-1.;
 n=normalize(n+(T*bump.x+B*bump.y)*fade*(mat>=30?.48:mat==16?.16:.09));
 float nl=max(dot(n,sun),0.),nv=max(.001,dot(n,v));
 vec3 f0=mix(vec3(.04),a,m);
 vec3 env=.065+.68*texture(irradianceMap,n).rgb;
 vec3 refl=reflect(-v,n);
 vec3 radiance=textureLod(radianceMap,refl,r*8.).rgb;
 if(mat==21||mat==17){
  vec3 axis=normalize(cross(n,vec3(.01,1.,.02)))*.14;
  radiance=.5*radiance+.25*(textureLod(radianceMap,refl+axis,r*8.).rgb+textureLod(radianceMap,refl-axis,r*8.).rgb);
 }
 if(customSky!=0){
  env=.05+.68*environment(n,7.);
  radiance=environment(refl,8.*r);
 }
 vec2 lut=texture(brdfLUT,vec2(nv,r)).rg;
 vec3 c=a*env*(1.-m)*(1.-f0)+cook(a,n,v,sun,m,r)*visibility(nl)*vec3(4.8,3.42,2.14);
 c+=radiance*(f0*lut.x+lut.y);
 if(mat==16||mat==13)c+=a*vec3(.45,.22,.15)*pow(max(dot(v,-sun),0.),3.)*(1.-nl);
 c*=mix(vec3(1),vec3(.09,.16,.32),night);
 uint mask=0xffffffffu;
 if(clustered!=0){
  ivec2 cell=ivec2(gl_FragCoord.xy/screen.xy*vec2(16,9));
  int slice=int(clamp(log(max(.04,dot(P-eye,forward))/.04)*24./log(5000.),0.,23.));
  mask=texelFetch(grid,ivec3(cell,slice),0).r;
 }
 for(int i=0;i<numLights;i++){
  if((mask&(1u<<i))==0u)continue;
  vec4 l=points[2*i],power=points[2*i+1];vec3 d=l.xyz-P;
  float q=dot(d,d);
  if(q<l.w*l.w){
   float weight=max(0.,1.-q/(l.w*l.w));
   c+=power.rgb*power.w*weight*weight*(a*.05+2.4*cook(a,n,v,normalize(d),m,r))/(1.+q);
  }
 }
 if(mat==6||mat==27||mat==29)c+=a*3.;
 float fog=1.-exp(-(.0038+.012*pan.z)*haze*length(P-eye));
 vec3 air=mix(vec3(.79,.77,.72),vec3(.024,.049,.095),night);
 if(quality>.5&&fog>.01){
  float shafts=0.;
  for(int i=1;i<=6;i++){
   vec3 sc=projectSun(mix(eye,P,float(i)/7.),56.,1.);
   if(sc.x>.5&&sc.x<1.&&sc.y>0.&&sc.y<1.)shafts+=step(sc.z,texture(depthMap,sc.xy).r);
  }
  air+=vec3(.14,.10,.06)*shafts*pow(max(0.,dot(-v,sun)),4.)*(1.-night);
 }
 result=vec4(mix(c,air,fog),(mat==6||mat==27||mat==29)?1.-fog:0.);
}
