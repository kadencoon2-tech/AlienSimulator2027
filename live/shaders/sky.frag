#version 330 core
in vec2 uv;
uniform vec3 forward,rightDir,upDir,sun;
uniform float aspect,focal,night;
uniform samplerCube radianceMap;
out vec4 result;
uniform int customSky;
uniform sampler2D panorama;
vec3 environment(vec3 d,float mip){
 vec2 st=vec2(.5+atan(d.x,d.z)*.15915494,.5-asin(clamp(d.y,-1.,1.))*.31830989);
 return textureLod(panorama,st,mip).rgb;
}
void main(){
 vec3 d=normalize(forward*focal+uv.x*aspect*rightDir+uv.y*upDir);
 float s=max(0.,dot(d,sun));
 vec3 c=mix(vec3(1.05,.85,.69),vec3(.095,.28,.65),sqrt(clamp(d.y*1.45,0.,1.)));
 c=customSky!=0?environment(d,0.):mix(c,textureLod(radianceMap,d,0.).rgb,.69);
 result=vec4(mix(c,vec3(.012,.029,.065),night)+(1.-night)*vec3(1,.65,.3)*(.58*pow(s,16.)+3.*pow(s,700.)+16.*smoothstep(.9998,.9999,s)),0);
}
