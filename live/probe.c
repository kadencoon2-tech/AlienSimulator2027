#include "voyage.c"
void start(void){input=fopen("sample.bin","rb");if(!input)fail("sample missing");init();}
U probe(int w,int h,unsigned char *pixels){
 liveUpdate();U n=frame(w,h,seconds);
 glReadPixels(0,0,w,h,GL_RGBA,GL_UNSIGNED_BYTE,pixels);return n;
}
