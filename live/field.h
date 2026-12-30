// Display-space vector illustrations. The journal uses a 1280 x 720 layout.
static void ink(unsigned c,float a){glColor4f((c>>16)/255.f,((c>>8)&255)/255.f,(c&255)/255.f,a);}
static void tile(float x,float y,float w,float h,unsigned c,float a){ink(c,a);glRectf(x,y,x+w,y+h);}
static void oval(float x,float y,float rx,float ry,unsigned c){
 ink(c,1);glBegin(GL_TRIANGLE_FAN);glVertex2f(x,y);
 for(int i=0;i<=40;i++){float t=i*.157079633f;glVertex2f(x+rx*cosf(t),y+ry*sinf(t));}glEnd();
}
static void tri(float x,float y,float b,float h,unsigned c){
 ink(c,1);glBegin(GL_TRIANGLES);glVertex2f(x-b,y);glVertex2f(x+b,y);glVertex2f(x,y-h);glEnd();
}
static void arc(float x,float y,float r,float part,unsigned c){
 ink(c,1);glBegin(GL_TRIANGLE_STRIP);
 for(int i=0;i<=80;i++){float t=part*.078539816f*i-1.5708f;
 for(float f=r;f<=r+3;f+=3)glVertex2f(x+f*cosf(t),y+f*sinf(t));}glEnd();
}
static void vista(float x,float y,float s){
 glPushMatrix();glTranslatef(x,y,0);glScalef(s,s,1);
 // Dusk over Mariner Point.
 glBegin(GL_QUADS);ink(0x122842,1);glVertex2f(0,0);glVertex2f(560,0);
 ink(0xf09b78,1);glVertex2f(560,311);glVertex2f(0,311);glEnd();
 for(int i=1;i<=50;i++)oval(6+(i*163+i*i*37)%545,6+(i*79+i*i*21)%132,1.2,1.2,0xe6f8dd);
 oval(382,186,68,68,0xffdf9c);
 for(int i=0;i<9;i++)tri(48+57*i,285,47,50+44*sinf(i),0x53637a);
 tile(0,284,560,96,0x277282,1);
 for(int i=0;i<22;i++)tile(349+27*sinf(i*1.42f),286+i*4,57-i,2,0xf7c68a,.72f);
 for(int i=0;i<18;i++){float X=25+i*11,Y=320+23*sinf(i*.23f);tri(X,Y,23,93+53*sinf(i*3.9f),0x11303a);}
 tile(0,349,560,31,0x0a202f,1);
 for(int i=0;i<18;i++)tile(i*31,338+10*sinf(i*2),34,25,0x0a202f,1);
 tile(432,243,15,44,0x162839,1);tri(440,244,16,15,0x132337);tile(435,248,9,7,0xffea98,1);
 float dy=4*sinf(GetTickCount64()*.0016);
 ink(0xaaffdd,.17);glBegin(GL_TRIANGLES);glVertex2f(242,143+dy);glVertex2f(171,327);glVertex2f(312,327);glEnd();
 oval(242,127+dy,44,26,0x80d6cf);oval(242,130+dy,39,24,0x234454);
 oval(242,138+dy,102,16,0x102131);oval(242,134+dy,102,11,0xb5eee0);
 oval(242,132+dy,92,9,0x315669);
 for(int i=-4;i<=4;i++)oval(242+19*i,141+dy-.35*i*i,4,2,0xffe7ac);
 glPopMatrix();
}
static void animal(int i,float x,float y){
 unsigned fur=i==3?0xef988d:i==1?0xcacac4:0xffe9c8;
 oval(x,y+32,49,7,0x102532);
 if(i==2){
  oval(x-9,y+6,32,22,fur);oval(x+13,y-10,17,22,fur);
  for(int k=0;k<3;k++)oval(x+5+8*k,y-31,6,8,0xd45e44);
  oval(x+19,y-13,3,3,0x132832);tri(x+31,y-4,10,8,0xe9a643);
  oval(x-13,y+5,17,10,0xdaae7d);return;
 }
 for(int k=-1;k<=1;k+=2){
  oval(x+k*31,y-14,16,9,fur);
  if(!i)tri(x+k*25,y-19,6,20,0xffd177);
 }
 oval(x,y,32,31,fur);
 if(!i)oval(x-14,y-11,14,16,0x593e34);
 if(i==1){oval(x,y+6,24,25,0x594841);for(int k=-2;k<=2;k++)oval(x+k*12,y-25+2*k*k,12,12,0xf7edda);}
 for(int k=-1;k<=1;k+=2){oval(x+k*14,y-3,5,6,0x162132);oval(x+k*14+1,y-5,2,2,0xf5fffe);}
 oval(x,y+16,17,11,i==1?0x977566:0xd97d74);
 for(int k=-1;k<=1;k+=2)oval(x+k*6,y+16,2,3,0x693938);
}
static void menuText(int x,int y,const char *str,int accent){
 label(x,y,str,accent);
}
static void page(int i,int y,const char *name,int selected){
 tile(48,y-28,370,46,selected?0x1f5558:0x122b39,1);
 if(selected)tile(48,y-28,4,46,0x87f5d8,1);
 char b[90];snprintf(b,sizeof b,"%02d      %s",i+1,name);menuText(69,y,name[0]?b:"",selected);
}
static void pageHistory(int i,const char *name){
 tile(660,183+i*50,503,45,0x113140,1);
 menuText(688,211+i*50,name,i==0);
}
static void book(void){
 glPushMatrix();glScalef(outputW/1280.f,outputH/720.f,1);
 if(cover||tabPage||statusData[4]==2)tile(0,0,1280,720,0x04111c,.98);
 if(cover){
  vista(575,118,1.15);
  oval(74,86,24,26,0x8af4d2);tri(74,96,22,-19,0x8af4d2);
  oval(65,89,7,5,0x071521);oval(83,89,7,5,0x071521);
  menuText(119,94,"V O Y A G E     /     0 4",1);
  headline(50,196,"Alien Simulator");
  menuText(50,243,detail[0],1);
  const char*items[]={"Explore Mariner Point","Try VYRA","Visit the beach","Choose an island","Controls and settings"};
  for(int i=0;i<5;i++)page(i,324+i*58,items[i],choice==i);
  menuText(50,670,"UP / DOWN     Select          ENTER / A     Launch          ESC     Exit",1);
 }else if(statusData[4]==2){
  tile(182,66,916,580,0x28373c,1);tile(182,66,6,580,0xffbb79,1);
  oval(994,155,43,43,0xa54739);tri(994,168,20,35,0xffcf85);
  headline(243,156,"The North Watch");
  const char *letter[]={"DAWN     /     COMMANDER VALE","Visitor,","If the little bird found you, you must be the one who came down in a silver saucer.","I hope the landing was soft. The family in that photograph is missing.","Matty's sail was spotted below the north tower at dawn.","Look for the blue banners in the pines. My guards know you're coming.","Ring the gate bell and we'll bring them home.","With gratitude, Commander Vale","E / A     Fold the letter"};
  for(int i=0;i<9;i++)menuText(245,210+i*47,letter[i],i==0||i==8);
 }else{
  const char *tabs[]={"Routes","Equipment","Earth survey","Sightings","Islands"};
  menuText(48,55,detail[0],1);
  for(int i=0;i<5;i++){int x=45+i*240;tile(x,79,225,48,tabPage==i?0x236463:0x12303e,1);menuText(x+16,109,tabs[i],tabPage==i);}
  if(tabPage==0){
   menuText(48,185,"1   The Third Bell",1);menuText(48,221,"2   Mossbell",0);
   menuText(48,257,"3   Ember",0);menuText(48,293,"4   Tideglass",0);
   menuText(48,329,"5   Earth survey",0);menuText(48,611,lines[2],1);
  }
  if(tabPage==1){
   headline(60,213,"Field equipment");
   menuText(62,263,lines[0],1);menuText(62,298,lines[1],0);
   tile(62,319,498,6,0x22495a,1);tile(62,319,gauges[0]*4.98,6,0x6ce0bc,1);
   menuText(62,364,detail[1],1);
   for(int i=0;i<3;i++){
    tile(62,390+i*59,500,52,0x153140,1);
    menuText(80,423+i*59,i==0?"Q   /   LB":i==1?"W   /   RB":"E   /   X",1);
    menuText(220,423+i*59,detail[4+i],0);
   }
   vista(653,190,1);menuText(63,613,detail[2],0);
  }else if(tabPage==2){
   headline(60,213,"Earth survey");
   const char*names[]={"Bessie","Nimbus","Captain Peep","Truffle"};
   for(int i=0;i<4;i++){
    int x=55+295*i;tile(x,258,278,275,0x143343,1);
    animal(i,x+139,349);menuText(x+23,431,names[i],1);
    menuText(x+23,466,gauges[1+i]?"CATALOGUED":"UNSCANNED",0);
    menuText(x+23,500,detail[7+i],1);
   }
   menuText(60,598,"5 / A     Track wildlife         E     Scan nearby life         Complete all four to unlock the flying cow",1);
  }else if(tabPage==3){
   vista(58,191,1);headline(680,241,"Coastal sightings");
   menuText(682,310,"6    Harbor Lane",1);menuText(682,356,"7    Wreck site",1);
   menuText(682,424,detail[3],0);menuText(682,478,lines[2],0);
  }else if(tabPage==4){
   headline(58,223,"Choose an island");
   tile(58,274,520,72,0x153441,1);
   menuText(78,319,seedEdit[0]?seedEdit:"Type a seed",1);
   menuText(62,395,"ENTER    Save and travel       F5    Random seed",0);
   menuText(62,437,"UP / DOWN    Saved islands       BACKSPACE    Edit",0);
   menuText(62,494,"Each island keeps its own progress.",1);
   for(int i=0;i<8&&i<gauges[11];i++)pageHistory(i,detail[21+i]);
  }
  menuText(48,681,"LEFT / RIGHT   Pages       TAB / B   Return       1 - 5   Routes       Q / W / E   Train",1);
 }
 glPopMatrix();
}
