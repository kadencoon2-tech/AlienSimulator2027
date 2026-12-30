#include "voyage.c"
void start(void){init();}
U probe(int w,int h,unsigned char *pixels,float time,int view){
 cam=home;
 if(view==1)cam=(Camera){{-49,1.46,4.05},3.14159,-.13};
 if(view==2)cam=(Camera){{-52,10,-13},.55,-.37};
 U n=frame(w,h,time);glReadPixels(0,0,w,h,GL_RGBA,GL_UNSIGNED_BYTE,pixels);return n;
}
