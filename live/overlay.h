// Compatibility-profile HUD. Glyph masks come from the local desktop font.
static GLuint glyphs;
static int lineHeight;
static void makeFont(HDC dc){
 lineHeight=GetSystemMetrics(SM_CYSCREEN)>1440?28:18;
 HFONT f=CreateFontA(-lineHeight,0,0,0,600,0,0,0,ANSI_CHARSET,OUT_DEFAULT_PRECIS,CLIP_DEFAULT_PRECIS,ANTIALIASED_QUALITY,DEFAULT_PITCH,"Segoe UI");
 HGDIOBJ old=SelectObject(dc,f);glyphs=glGenLists(128);
 wglUseFontBitmapsA(dc,32,95,glyphs+32);SelectObject(dc,old);DeleteObject(f);
}
static void label(int x,int y,const char*str,int accent){
 glColor3f(.01,.025,.04);glRasterPos2i(x+1,y+2);glCallLists(strlen(str),GL_UNSIGNED_BYTE,str);
 glColor3f(accent?.39:1,1,.94);glRasterPos2i(x,y);glCallLists(strlen(str),GL_UNSIGNED_BYTE,str);
}
#include "map.h"
static void overlay(void){
 int renderWidth=width,renderHeight=height;
 int width=outputW,height=outputH;
 glUseProgram(0);glMatrixMode(GL_PROJECTION);glLoadIdentity();glOrtho(0,width,height,0,-1,1);
 glMatrixMode(GL_MODELVIEW);glLoadIdentity();glListBase(glyphs);
 glEnable(GL_BLEND);glBlendFunc(GL_SRC_ALPHA,GL_ONE_MINUS_SRC_ALPHA);
 int l=lineHeight+7;
 if(guide){
  glColor4f(.01,.03,.05,.87);glRecti(0,0,width,height);
  const char*list[]={"VOYAGE    /    ALIEN SIMULATOR    0.3","MARINER POINT     +     ORBIT-51","",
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
  "H   Resume       F11   Fullscreen       Esc   Exit"};
  for(U i=0;i<sizeof list/sizeof *list;i++)label(width/10,height/6+i*l,list[i],i==0||i==12);
 }else{
  if(statusData[4]==1)chart(width,height);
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
