// Conventional Radiance RGBE, -Y +X. Decode to linear RGB for mipmapped sampling.
static U panorama;
static int customSky;
static float *decodeSky(FILE*f,int *w,int *h){
 char line[512];int ok=0,blank=0;
 if(!f||!fgets(line,sizeof line,f)||strncmp(line,"#?",2))return NULL;
 for(int i=0;i<64&&fgets(line,sizeof line,f);i++){
  if(!strncmp(line,"FORMAT=32-bit_rle_rgbe",22))ok=1;
  if(line[0]=='\r'||line[0]=='\n'){blank=1;break;}
 }
 if(!blank||!ok||!fgets(line,sizeof line,f)||sscanf(line,"-Y %5d +X %5d",h,w)!=2||*h<8||*h>2048||*w!=*h*2)return NULL;
 unsigned char row[4096*4],head[4];
 float *rgb=malloc((size_t)(*w)*(*h)*3*sizeof(float));if(!rgb)return NULL;
 for(int y=0;y<*h;y++){
  if(fread(head,1,4,f)!=4)goto error;
  if(head[0]==2&&head[1]==2&&head[2]*256+head[3]==*w){
   for(int c=0;c<4;c++)for(int x=0;x<*w;){
    int r=fgetc(f),n=r>128?r-128:r;
    if(n<=0||x+n>*w)goto error;
    int v=r>128?fgetc(f):0;
    for(int j=0;j<n;j++){if(r<=128)v=fgetc(f);if(v<0)goto error;row[4*x+c]=v;x++;}
   }
  }else{memcpy(row,head,4);if(fread(row+4,4,*w-1,f)!=(size_t)*w-1)goto error;}
  for(int x=0;x<*w;x++){
   float e=row[4*x+3]?ldexpf(1,row[4*x+3]-136):0;
   for(int c=0;c<3;c++)rgb[(y*(*w)+x)*3+c]=fminf(65000,row[4*x+c]*e);
  }
 }
 return rgb;
error:free(rgb);return NULL;
}
#ifdef _WIN32
#include <commdlg.h>
static void chooseSky(HWND w){
 wchar_t name[1024]={0};OPENFILENAMEW dialog={0};dialog.lStructSize=sizeof dialog;dialog.hwndOwner=w;
 dialog.lpstrFile=name;dialog.nMaxFile=1024;dialog.lpstrFilter=L"Radiance HDR\0*.hdr\0";
 dialog.Flags=OFN_NOCHANGEDIR|OFN_FILEMUSTEXIST;
 if(!GetOpenFileNameW(&dialog))return;
 FILE *f=_wfopen(name,L"rb");int a,b;float *rgb=decodeSky(f,&a,&b);if(f)fclose(f);
 if(!rgb){MessageBoxW(w,L"Choose a 2:1 Radiance HDR panorama up to 4096 x 2048.",L"Voyage",MB_OK);return;}
 glActiveTexture(GL_TEXTURE8);if(!panorama)glGenTextures(1,&panorama);glBindTexture(GL_TEXTURE_2D,panorama);
 glTexImage2D(GL_TEXTURE_2D,0,GL_RGB16F,a,b,0,GL_RGB,GL_FLOAT,rgb);glGenerateMipmap(GL_TEXTURE_2D);
 glTexParameteri(GL_TEXTURE_2D,GL_TEXTURE_WRAP_T,GL_CLAMP_TO_EDGE);
 glActiveTexture(GL_TEXTURE0);free(rgb);customSky=1;
}
#endif
