// Draw the route chart from simulation coordinates at display resolution.
static void chart(int w,int h){
 float size=fminf(w*.72f,h*.64f),k=size/135.f;
 float cx=w*.50f+16*k,cy=h*.47f+15*k;
 glColor4f(.006,.022,.035,.92);glRecti(0,0,w,h);
 glColor4f(.045,.15,.17,.85);glRectf(cx-75*k,cy-52*k,cx+41*k,cy+40*k);
 glColor4f(.22,.68,.63,.18);glBegin(GL_LINES);
 for(int i=-70;i<=40;i+=10){glVertex2f(cx+i*k,cy-52*k);glVertex2f(cx+i*k,cy+40*k);}
 for(int i=-50;i<=40;i+=10){glVertex2f(cx-75*k,cy+i*k);glVertex2f(cx+41*k,cy+i*k);}glEnd();
 const char *names[]={"2  Mossbell","3  Ember","4  Tideglass","1  Cottage","Mariner","Wreck"};
 int px=cx+statusData[0]*k,py=cy-statusData[1]*k;
 for(int i=0;i<6;i++){
  int x=cx+statusData[8+i*2]*k,y=cy-statusData[9+i*2]*k;
  int selected=(int)statusData[5]==i||(i==3&&statusData[5]<0);
  if(selected){glColor3f(.99,.73,.31);glBegin(GL_LINES);glVertex2i(px,py);glVertex2i(x,y);glEnd();}
  glColor3f(.47,.95,.8);glRecti(x-3,y-3,x+3,y+3);label(x+7,y-6,names[i],selected);
 }
 float a=statusData[2];glColor3f(1,.86,.36);glBegin(GL_TRIANGLES);
 for(int i=-1;i<=1;i++){float t=a+2.44f*i;glVertex2f(px+11*sinf(t),py-11*cosf(t));}glEnd();
 label(32,120,"ISLAND CHART     /     10 m grid     /     North up",1);
}
