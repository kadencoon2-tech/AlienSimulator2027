#version 330 core
in vec3 P,N,base,shadowCoord;
flat in int mat;
uniform sampler2DShadow depthMap;
uniform vec3 sun,eye;
uniform float seconds;
out vec4 result;
float hash(vec3 p){
 p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
}
float visibility(float nl){
 vec3 s=shadowCoord;
 float edge=max(abs(s.x-.5),abs(s.y-.5));
 if(edge>.5)return 1.;
 s.z-=.00018+.00048*(1.-nl);
 float lit=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)
 lit+=texture(depthMap,s+vec3(i,j,0)/2048.);
 return mix(lit/9.,1.,smoothstep(.43,.5,edge));
}
float G(float x,float k){return x/(x*(1.-k)+k);}
void main(){
 vec3 v=normalize(eye-P),n=normalize(N);
 if(dot(n,v)<0.)n=-n;
 vec3 a=base;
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
 vec3 h=normalize(v+sun);
 float nl=max(dot(n,sun),0.),nv=max(dot(n,v),.001),nh=max(dot(n,h),0.);
 float alpha=r*r,k=(r+1.)*(r+1.)*.125,b=nh*nh*(alpha*alpha-1.)+1.;
 float D=alpha*alpha/(3.14159*b*b);
 vec3 f0=mix(vec3(.04),a,m);
 vec3 F=f0+(1.-f0)*pow(max(1.-dot(h,v),0.),5.);
 vec3 spec=D*G(nv,k)*G(nl,k)*F/max(.0001,4.*nv*nl);
 vec3 env=mix(vec3(.125,.095,.08),vec3(.34,.48,.69),n.y*.5+.5);
 vec3 c=a*env+((1.-F)*(1.-m)*a/3.14159+spec)*nl*visibility(nl)*vec3(4.8,3.42,2.14);
 c+=mix(f0,vec3(1),pow(max(0.,1.-nv),5.))*(1.-r)*mix(vec3(.12,.08,.055),vec3(.7,1.,1.4),smoothstep(-.08,.2,reflect(-v,n).y));
 if(mat==6||mat==27||mat==29)c+=a*3.;
 float fog=1.-exp(-.004*length(P-eye));
 result=vec4(mix(c,vec3(.85,.79,.74),fog),1);
}
