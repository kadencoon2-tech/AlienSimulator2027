// Voyage Native. Distances in metres, +Y up, yaw zero toward +Z.
#include <stdio.h>
#include <stdint.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#ifdef _WIN32
#define WIN32_LEAN_AND_MEAN
#include <windows.h>
#include <GL/gl.h>
#include <GL/glext.h>
#include "dispatch.h"
#else
#define GL_GLEXT_PROTOTYPES
#include <GL/glcorearb.h>
#endif
typedef unsigned U;
typedef struct {float x,y,z;} V;
typedef struct {V pos,size;float rgb[3],mat,basis[9],shape;} Object;
typedef struct {U first,count;} Part;
typedef struct {V pos;float yaw,pitch;} Camera;
_Static_assert(sizeof(Object)==80 && sizeof(Camera)==20,"ABI");
static Camera cam,home;
static Object *scene,*visible;
static Part parts[256];
static U total,groups,counts[256],starts[256],instances,shade,shadow,sky,finish;
static U mapFbo,mapTex,hdrFbo,hdrTex,zTex;
static int width,height;
static V forward,rightDir,upDir,anchor;
static float seconds;
static void fail(const char *s){
#ifdef _WIN32
 MessageBoxA(NULL,s,"Voyage Native",MB_ICONERROR);
#endif
 fprintf(stderr,"%s\n",s); exit(1);
}
static void *readBlock(FILE*f,size_t n,size_t stride){
 void *p=calloc(n+1,stride);
 if(!p||fread(p,stride,n,f)!=n)fail("Incomplete scene or shader");
 return p;
}
static U shader(U kind,const char *name){
 FILE*f=fopen(name,"rb");if(!f)fail(name);
 fseek(f,0,SEEK_END);long n=ftell(f);rewind(f);
 if(n<1||n>1000000)fail(name);
 const char *s=readBlock(f,n,1);fclose(f);
 U sh=glCreateShader(kind);glShaderSource(sh,1,&s,NULL);glCompileShader(sh);free((void*)s);
 int ok;glGetShaderiv(sh,GL_COMPILE_STATUS,&ok);
 if(!ok){char msg[4096];glGetShaderInfoLog(sh,sizeof msg,NULL,msg);fail(msg);}
 return sh;
}
static U program(const char*v,const char*f){
 U p=glCreateProgram(),a=shader(GL_VERTEX_SHADER,v),b=shader(GL_FRAGMENT_SHADER,f);
 glAttachShader(p,a);glAttachShader(p,b);glLinkProgram(p);
 glDeleteShader(a);glDeleteShader(b);
 int ok;glGetProgramiv(p,GL_LINK_STATUS,&ok);
 if(!ok){char msg[4096];glGetProgramInfoLog(p,sizeof msg,NULL,msg);fail(msg);}
 return p;
}
static void attrib(U slot,int size,int stride,size_t offset){
 glEnableVertexAttribArray(slot);
 glVertexAttribPointer(slot,size,GL_FLOAT,GL_FALSE,stride,(void*)offset);
 glVertexAttribDivisor(slot,slot>=2);
}
static void loadScene(void){
 FILE*f=fopen("Orbit.voy","rb");if(!f)fail("Place Orbit.voy beside the executable.");
 U h[5];if(fread(h,4,5,f)!=5||h[0]!=0x31594f56||!h[1]||h[1]>3000000||h[2]>9000000||h[3]>256||h[4]>500000)fail("Invalid VOY1 header");
 groups=h[3];total=h[4];
 if(fread(&home,20,1,f)!=1)fail("Camera missing");
 cam=home;
 float *v=readBlock(f,h[1],24);U *indices=readBlock(f,h[2],4);
 for(U i=0;i<h[2];i++)if(indices[i]>=h[1])fail("Invalid vertex");
 if(fread(parts,8,groups,f)!=groups)fail("Missing groups");
 for(U i=0;i<groups;i++)if(parts[i].first>h[2]||parts[i].count>h[2]-parts[i].first)fail("Invalid range");
 scene=readBlock(f,total,80);fclose(f);visible=calloc(total,sizeof(Object));
 if(!visible)fail("Out of memory");
 for(U i=0;i<total;i++)if(!(scene[i].shape>=0&&scene[i].shape<groups))fail("Invalid instance");
 U vao,buf[3];glGenVertexArrays(1,&vao);glBindVertexArray(vao);glGenBuffers(3,buf);
 glBindBuffer(GL_ARRAY_BUFFER,buf[0]);glBufferData(GL_ARRAY_BUFFER,h[1]*24,v,GL_STATIC_DRAW);
 attrib(0,3,24,0);attrib(1,3,24,12);
 glBindBuffer(GL_ELEMENT_ARRAY_BUFFER,buf[1]);glBufferData(GL_ELEMENT_ARRAY_BUFFER,h[2]*4,indices,GL_STATIC_DRAW);
 instances=buf[2];free(v);free(indices);
}
static void texture(U *id,int w,int h,int depth){
 if(!*id)glGenTextures(1,id);
 glBindTexture(GL_TEXTURE_2D,*id);
 glTexImage2D(GL_TEXTURE_2D,0,depth?GL_DEPTH_COMPONENT24:GL_RGBA16F,w,h,0,depth?GL_DEPTH_COMPONENT:GL_RGBA,GL_FLOAT,NULL);
 glTexParameteri(GL_TEXTURE_2D,GL_TEXTURE_MIN_FILTER,GL_LINEAR);
 glTexParameteri(GL_TEXTURE_2D,GL_TEXTURE_MAG_FILTER,GL_LINEAR);
 glTexParameteri(GL_TEXTURE_2D,GL_TEXTURE_WRAP_S,GL_CLAMP_TO_EDGE);
 glTexParameteri(GL_TEXTURE_2D,GL_TEXTURE_WRAP_T,GL_CLAMP_TO_EDGE);
 glFramebufferTexture2D(GL_FRAMEBUFFER,depth?GL_DEPTH_ATTACHMENT:GL_COLOR_ATTACHMENT0,GL_TEXTURE_2D,*id,0);
}
static void check(void){
 if(glCheckFramebufferStatus(GL_FRAMEBUFFER)!=GL_FRAMEBUFFER_COMPLETE)fail("Incomplete render target");
}
static void init(void){
 loadScene();
 shade=program("shaders/scene.vert","shaders/scene.frag");
 shadow=program("shaders/scene.vert","shaders/depth.frag");
 sky=program("shaders/sky.vert","shaders/sky.frag");
 finish=program("shaders/sky.vert","shaders/finish.frag");
 glGenFramebuffers(1,&mapFbo);glGenFramebuffers(1,&hdrFbo);
 glBindFramebuffer(GL_FRAMEBUFFER,mapFbo);glDrawBuffer(GL_NONE);glReadBuffer(GL_NONE);
 texture(&mapTex,2048,2048,1);
 glTexParameteri(GL_TEXTURE_2D,GL_TEXTURE_COMPARE_MODE,GL_COMPARE_REF_TO_TEXTURE);check();
}
static float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static int inside(Object *o,int light){
 V p=o->pos,d={p.x-cam.pos.x,p.y-cam.pos.y,p.z-cam.pos.z};
 float r=.92f*sqrtf(dot(o->size,o->size))+.08f;
 if(light)return dot(d,d)<(80+r)*(80+r)&&o->mat!=8&&o->mat!=6;
 float z=dot(d,forward),t=width/(1.46f*height);
 return z+r>.04f&&z-r<195&&fabsf(dot(d,rightDir))<z*t+r*sqrtf(1+t*t)&&fabsf(dot(d,upDir))<z/1.46f+1.22f*r;
}
static void use(U p){
 glUseProgram(p);
 #define setVec(key,v) glUniform3f(glGetUniformLocation(p,key),v.x,v.y,v.z)
 setVec("eye",cam.pos);setVec("anchor",anchor);setVec("forward",forward);setVec("upDir",upDir);setVec("rightDir",rightDir);
 glUniform3f(glGetUniformLocation(p,"sun"),-.666667f,.666667f,.333333f);
 glUniform1f(glGetUniformLocation(p,"aspect"),(float)width/height);
 glUniform1f(glGetUniformLocation(p,"seconds"),seconds);
 glUniform1i(glGetUniformLocation(p,"pass"),p==shadow);
}
static U draw(int light){
 U cursor[256],n=0;
 memset(counts,0,sizeof counts);
 for(U i=0;i<total;i++)if(inside(scene+i,light))counts[(U)scene[i].shape]++;
 for(U i=0;i<groups;i++){cursor[i]=starts[i]=n;n+=counts[i];}
 for(U i=0;i<total;i++)if(inside(scene+i,light))visible[cursor[(U)scene[i].shape]++]=scene[i];
 glBindBuffer(GL_ARRAY_BUFFER,instances);
 glBufferData(GL_ARRAY_BUFFER,n*80,visible,GL_STREAM_DRAW);
 for(U i=0;i<groups;i++)if(counts[i]){
  size_t b=starts[i]*80;
  attrib(2,3,80,b);attrib(3,3,80,b+12);attrib(4,4,80,b+24);
  for(int j=0;j<3;j++)attrib(5+j,3,80,b+40+12*j);
  glDrawElementsInstanced(GL_TRIANGLES,parts[i].count,GL_UNSIGNED_INT,(void*)(uintptr_t)(parts[i].first*4),counts[i]);
 }
 return n;
}
static U frame(int w,int h,float time){
 seconds=time;
 float c=cosf(cam.yaw),s=sinf(cam.yaw),cp=cosf(cam.pitch),sp=sinf(cam.pitch);
 forward=(V){s*cp,sp,c*cp};rightDir=(V){c,0,-s};upDir=(V){-s*sp,cp,-c*sp};
 anchor=(V){roundf(cam.pos.x/3)*3,roundf(cam.pos.y/3)*3,roundf(cam.pos.z/3)*3};
 if(w!=width||h!=height){
  width=w;height=h;glBindFramebuffer(GL_FRAMEBUFFER,hdrFbo);
  texture(&hdrTex,w,h,0);texture(&zTex,w,h,1);check();
 }
 glBindFramebuffer(GL_FRAMEBUFFER,mapFbo);glViewport(0,0,2048,2048);
 glEnable(GL_DEPTH_TEST);glClear(GL_DEPTH_BUFFER_BIT);use(shadow);draw(1);
 glBindFramebuffer(GL_FRAMEBUFFER,hdrFbo);glViewport(0,0,w,h);
 glClear(GL_DEPTH_BUFFER_BIT);glDisable(GL_DEPTH_TEST);use(sky);glDrawArrays(GL_TRIANGLES,0,3);
 glEnable(GL_DEPTH_TEST);glBindTexture(GL_TEXTURE_2D,mapTex);use(shade);U n=draw(0);
 glBindFramebuffer(GL_FRAMEBUFFER,0);glDisable(GL_DEPTH_TEST);
 glBindTexture(GL_TEXTURE_2D,hdrTex);use(finish);glDrawArrays(GL_TRIANGLES,0,3);
 if(glGetError()!=GL_NO_ERROR)fail("OpenGL error during frame");
 return n;
}
