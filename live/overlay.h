// Compatibility-profile HUD. Glyph masks come from the local desktop font.
static GLuint glyphs,titles;
static int lineHeight;
static void makeFont(HDC dc){
 lineHeight=GetSystemMetrics(SM_CYSCREEN)>1440?28:18;
 HFONT f=CreateFontA(-lineHeight,0,0,0,600,0,0,0,ANSI_CHARSET,OUT_DEFAULT_PRECIS,CLIP_DEFAULT_PRECIS,ANTIALIASED_QUALITY,DEFAULT_PITCH,"Segoe UI");
 HGDIOBJ old=SelectObject(dc,f);glyphs=glGenLists(128);
 wglUseFontBitmapsA(dc,32,95,glyphs+32);SelectObject(dc,old);DeleteObject(f);
 f=CreateFontA(-GetSystemMetrics(SM_CYSCREEN)/14,0,0,0,700,0,0,0,ANSI_CHARSET,OUT_DEFAULT_PRECIS,CLIP_DEFAULT_PRECIS,ANTIALIASED_QUALITY,DEFAULT_PITCH,"Georgia");
 old=SelectObject(dc,f);titles=glGenLists(128);wglUseFontBitmapsA(dc,32,95,titles+32);SelectObject(dc,old);DeleteObject(f);
}
static void label(int x,int y,const char*str,int accent){
 glColor3f(.01,.025,.04);glRasterPos2i(x+1,y+2);glCallLists(strlen(str),GL_UNSIGNED_BYTE,str);
 glColor3f(accent?.39:1,1,.94);glRasterPos2i(x,y);glCallLists(strlen(str),GL_UNSIGNED_BYTE,str);
}
static void headline(int x,int y,const char *t){glListBase(titles);label(x,y,t,0);glListBase(glyphs);}
#include "map.h"
#include "field.h"
static void overlay(void){
 int renderWidth=width,renderHeight=height;
 int width=outputW,height=outputH;
 glUseProgram(0);glMatrixMode(GL_PROJECTION);glLoadIdentity();glOrtho(0,width,height,0,-1,1);
 glMatrixMode(GL_MODELVIEW);glLoadIdentity();glListBase(glyphs);
 glEnable(GL_BLEND);glBlendFunc(GL_SRC_ALPHA,GL_ONE_MINUS_SRC_ALPHA);
 int l=lineHeight+7;
 if(guide){
  l=(height/21<l)?height/21:l;char state[200];
  glColor4f(.01,.03,.05,.87);glRecti(0,0,width,height);
  const char*list[]={"VOYAGE    /    ALIEN SIMULATOR    0.4","FLIGHT MANUAL    /    INPUT AND DISPLAY","",
  "WASD   Move       Shift   Sprint       Space   Jump       Ctrl   Crouch",
  "V   Camera       Y   Orbit alien       Wheel   Zoom       F2   Free camera",
  "F   Equip VYRA       Hold click   Charge       Release   Cast",
  "Right click   Inspect or recall       Click on return   Chain catch",
  "1   Lift       2   Laser       3   Gravity       4   Repair       5   Pulse",
  "Home   Behind couch       E   Pull cushions       End   Front view",
  "X   Saucer / land       Space / Ctrl   Altitude       Shift + click   Lift house",
  "6   Slow / freeze       0   Restore block       7   Beach       8   Street",
  "G   Quality       L   Sky       N   Fog       K   Motion blur       M   Mute",
  "Controller    X  VYRA     Y  View     B  Flight     A  Interact     RT / LT  Use / Recall",
  "LB / RB   Down / Up      D-pad   Tools and reach      View   Map      Start   Guide",
  "I   HDR panorama     O   Reset sky     F3   Stats     F8 / F9   Record / Save frame times",
  "H   Resume       T   Title       F11   Fullscreen       Esc   Close guide"};
  snprintf(state,sizeof state,"%s     /     %s     /     %s     /     %s",quality>.5?"High":"Lite",motion>.5?"Motion blur":"Sharp motion",muted?"Muted":"Sound on",detail[20]);
  for(U i=0;i<sizeof list/sizeof *list;i++)label(width/10,height/6+i*l,list[i],i==0||i==12);
  label(width/10,height/6+15*l,state,1);
  if(countFrames&&!capturing){snprintf(state,sizeof state,"Median %.1f ms      P95 %.1f      P99 %.1f      Over 25 ms   %d / %d",medianMs,p95Ms,p99Ms,slowFrames,countFrames);label(width/10,height/6+16*l,state,0);}
 }else{
  if(cover||statusData[4]){
   if(!cover&&statusData[4]==1&&!tabPage)chart(width,height);
   book();glDisable(GL_BLEND);return;
  }
  if(stats){char meter[120];snprintf(meter,120,"%.0f FPS    %d x %d    %s    %s",fps,renderWidth,renderHeight,accelerated&&quality>.5?"GPU":"INSTANCED",capturing?"REC":connected?"PAD":"MOUSE");label(width/2-144,l+14,meter,1);}
  if(lines[0][0]){
   glColor4f(.01,.026,.045,.61);glRecti(18,16,18+lineHeight*23,25+2*l);
   glColor3f(.29,1,.81);glRecti(18,16,21,25+2*l);
   label(34,14+l,lines[0],1);label(34,14+2*l,lines[1],0);
   label(width-155,14+l,connected?"START   GUIDE":"H    GUIDE",1);
   if(statusData[4]==0){
    float amount=uiMode==2?statusData[6]:statusData[3];
    glColor3f(.1,.23,.25);glRecti(18,27+2*l,18+lineHeight*23,31+2*l);
    glColor3f(.32,.98,.77);glRecti(18,27+2*l,18+lineHeight*23*amount,31+2*l);
   }
   if(connected)label(28,height-4*l,statusData[4]==1?"D-PAD   Route     A   Survey     B   Close":"X   VYRA     B   Saucer     Y   Camera     RT   Use     View   Journal",1);
   label(28,height-3*l,lines[2],1);label(28,height-2*l,lines[3],0);label(28,height-l,lines[4],1);
  }
  if(lines[0][0]){
   if(detail[14][0]){label(width/2-105,l,detail[14],1);tile(width/2-110,l+8,2.2f*gauges[5],4,0xf18b67,1);}
   if(detail[15][0]){tile(width/2-200,75,400,105,0x091c28,.9);for(int i=0;i<3;i++)label(width/2-185,100+i*l,detail[15+i],i==0);}
   if(gauges[6]>0)arc(width/2,height/2,34,gauges[6]*.01f,0x89ffdd);
   label(28,height-5*l,detail[19],1);label(28,height-6*l,detail[18],1);
   if(uiMode==2){
    arc(width/2,height/2,23,gauges[7]*.01f,gauges[8]?0xffed66:0x92ffde);
    if(gauges[9]>=0)arc(gauges[9]*width*.01f,gauges[10]*height*.01f,13,1,0xffdc76);
    for(int i=0;i<3;i++)tile(21+46*i,41+2*l,41,5,i<(int)statusData[7]%3?0xffe787:0x367776,1);
    for(int i=0;i<3;i++)label(24,60+(3+i)*l,detail[11+i],i!=1);
   }
  }
  if(uiMode){
   int x=width/2,y=height/2;
   glColor3f(.45,1,.87);glRecti(x-1,y-1,x+2,y+2);
   glBegin(GL_LINES);
   for(int i=0;i<4;i++){
    float a=i*1.5707963f+(uiMode==2?seconds:0);
    for(int j=4;j<=10;j+=6)glVertex2f(x+j*cosf(a),y+j*sinf(a));
   }glEnd();
  }
 }
 glDisable(GL_BLEND);
}
