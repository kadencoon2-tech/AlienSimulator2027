static int cover=1,choice,tabPage,historyIndex,routeKey,ignorePad,ignoreClick;
static char seedEdit[25],nextSeed[25],actionName[16];
static void centerMouse(HWND w){POINT p;center(w,&p);SetCursorPos(p.x,p.y);}
static void selectPage(int n){
 tabPage=(n+5)%5;
 if(tabPage==4){historyIndex=0;seedEdit[0]=0;}
}
static void slideSeed(int dir){
 int n=(int)gauges[11];if(!n)return;
 historyIndex=(historyIndex+dir+n)%n;
 // The packet starts at the requested history index on the following tick.
}
static int seedPending;
static void enterSeed(void){
 if(!seedEdit[0])return;
 if(!strcmp(seedEdit,detail[0])){routeKey=VK_TAB;return;}
 snprintf(nextSeed,sizeof nextSeed,"%.24s",seedEdit);quit=1;
}
static void launchChoice(void){
 if(choice==4){guide=1;return;}
 cover=0;ignorePad=ignoreClick=1;
 if(choice==1)strcpy(actionName,"quick");
 if(choice==2)strcpy(actionName,"beach");
 if(choice==3){selectPage(4);routeKey=VK_TAB;}
}
static int menuKey(int k){
 if(guide)return 0;
 if(cover){
  if(k==VK_F3||k==VK_F7)return 1;
  if(k==VK_UP)choice=(choice+4)%5;
  if(k==VK_DOWN)choice=(choice+1)%5;
  if(k==VK_RETURN||k==VK_SPACE)launchChoice();
  if(k==VK_ESCAPE)quit=1;
  if(k=='H')guide=1;
  return 1;
 }
 if(statusData[4]==2&&k==VK_ESCAPE){routeKey='E';return 1;}
 if(statusData[4]!=1)return 0;
 if(k==VK_ESCAPE||k==VK_TAB){routeKey=VK_TAB;return 1;}
 if(k==VK_LEFT||k==VK_RIGHT){selectPage(tabPage+(k==VK_LEFT?-1:1));return 1;}
 if(tabPage==4){
  int n=strlen(seedEdit);
  if(k==VK_RETURN)enterSeed();
  else if(k==VK_UP||k==VK_DOWN){slideSeed(k==VK_UP?-1:1);seedPending=1;}
  else if(k==VK_F5)snprintf(seedEdit,25,"TIDE-%06lu",GetTickCount()%1000000);
  else if(k==VK_BACK&&n)seedEdit[n-1]=0;
  else if(n<24&&((k>='A'&&k<='Z')||(k>='0'&&k<='9')||k==VK_OEM_MINUS)){
   seedEdit[n]=k==VK_OEM_MINUS?'-':k;seedEdit[n+1]=0;
  }
  return 1;
 }
 if(k=='6'||k=='7'){strcpy(actionName,k=='6'?"spot0":"spot1");return 1;}
 return 0;
}
static void menuClick(int x,int y){
 if(guide){guide=0;ignoreClick=1;return;}
 if(cover){if(x>=48&&x<=418&&y>=296&&y<586){choice=(y-296)/58;launchChoice();}return;}
 if(statusData[4]==2){routeKey='E';return;}
 if(y>=79&&y<127&&x>=45&&x<1245){selectPage((x-45)/240);return;}
 if(tabPage==4&&x<640&&y>354&&y<420){enterSeed();return;}
 if(tabPage==4&&x>640&&y>=183&&y<583){
  int i=(y-183)/50;if(i<gauges[11])snprintf(seedEdit,25,"%.24s",detail[21+i]);
 }
 if(tabPage==1&&x<565&&y>=390&&y<567)routeKey="QWE"[(y-390)/59];
 if(tabPage==2)routeKey='5';
 if(tabPage==3&&x>660)strcpy(actionName,y<335?"spot0":"spot1");
 if(tabPage==0&&outputW&&outputH){
  float k=fminf(outputW*.72f,outputH*.64f)/135.f;
  for(int i=0;i<6;i++){
   float dx=(x/1280.f-.5f)*outputW-(16+statusData[8+2*i])*k;
   float dy=(y/720.f-.47f)*outputH-(15-statusData[9+2*i])*k;
   if(hypotf(dx,dy)<22){if(i<4)routeKey=i==3?'1':'2'+i;else strcpy(actionName,i==4?"spot0":"spot1");}
  }
 }
}
static void menuPad(WORD edge){
 if(guide)return;
 if(cover){
  if(edge&1)menuKey(VK_UP);
  if(edge&2)menuKey(VK_DOWN);
  if(edge&4096)launchChoice();
 }else if(statusData[4]==1){
  if(edge&32768)selectPage(tabPage+1);
  if(tabPage==4){
   if(edge&3){slideSeed(edge&1?-1:1);seedPending=1;}
   if(edge&16384)menuKey(VK_F5);
   if(edge&4096)enterSeed();
   if(edge&8192)routeKey=VK_TAB;
  }
 }
}
