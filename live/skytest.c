#include "voyage.c"
int main(int argc,char **argv){
 if(argc!=2)return 2;
 FILE*f=fopen(argv[1],"rb");int w,h;float *p=decodeSky(f,&w,&h);
 if(!p)return 1;
 printf("PASS RGBE %d by %d\n",w,h);free(p);fclose(f);return 0;
}
