#include "voyage.c"
static int active,full,quit,mode;
static RECT saved;
static float orbit,tilt,range=2.58f;
static void fullscreen(HWND w){
 full=!full;
 if(full){
  GetWindowRect(w,&saved);
  MONITORINFO m={0};m.cbSize=sizeof m;GetMonitorInfo(MonitorFromWindow(w,MONITOR_DEFAULTTONEAREST),&m);
  RECT r=m.rcMonitor;
  SetWindowLong(w,GWL_STYLE,WS_POPUP|WS_VISIBLE);
  SetWindowPos(w,HWND_TOP,r.left,r.top,r.right-r.left,r.bottom-r.top,SWP_FRAMECHANGED);
 }else{
  SetWindowLong(w,GWL_STYLE,WS_OVERLAPPEDWINDOW|WS_VISIBLE);
  SetWindowPos(w,NULL,saved.left,saved.top,saved.right-saved.left,saved.bottom-saved.top,SWP_FRAMECHANGED|SWP_NOZORDER);
 }
}
static void center(HWND w,POINT *p){
 RECT r;GetClientRect(w,&r);p->x=r.right/2;p->y=r.bottom/2;ClientToScreen(w,p);
}
static LRESULT CALLBACK events(HWND w,UINT m,WPARAM k,LPARAM l){
 switch(m){
 case WM_CLOSE:quit=1;return 0;
 case WM_ACTIVATE:
  active=LOWORD(k)!=WA_INACTIVE;
  if(active){POINT p;center(w,&p);SetCursorPos(p.x,p.y);}
  return 0;
 case WM_SETCURSOR:if(active&&LOWORD(l)==HTCLIENT){SetCursor(NULL);return TRUE;}break;
 case WM_MOUSEWHEEL:range=fminf(8,fmaxf(.85f,range-.2f*GET_WHEEL_DELTA_WPARAM(k)/120.f));return 0;
 case WM_SYSKEYDOWN:case WM_KEYDOWN:
  if(l&(1L<<30))break;
  if(k==VK_F11||(m==WM_SYSKEYDOWN&&k==VK_RETURN)){fullscreen(w);return 0;}
  if(k==VK_ESCAPE)quit=1;
  if(k=='1'){mode=0;cam=home;}
  if(k=='2'){mode=1;orbit=3.141593f;tilt=-.13f;range=1.85f;}
  if(k=='3'){mode=0;cam=(Camera){{-52,10,-13},.55,-.37};}
  if(k=='4'){mode=0;cam=(Camera){{-49,1.41,2.8},0,-.04};}
  if(k=='F')mode=0;
  break;
 }
 return DefWindowProc(w,m,k,l);
}
static int down(int key){return !!(GetAsyncKeyState(key)&0x8000);}
static void move(HWND w,float dt){
 POINT p,q;center(w,&p);GetCursorPos(&q);SetCursorPos(p.x,p.y);
 float dx=(q.x-p.x)*.0021f,dy=(q.y-p.y)*.0021f;
 if(mode){
  orbit+=dx;tilt=fminf(1.42f,fmaxf(-1.42f,tilt-dy));
  cam=(Camera){{-49-range*sinf(orbit)*cosf(tilt),1.18f-range*sinf(tilt),2.45f-range*cosf(orbit)*cosf(tilt)},orbit,tilt};
 }else{
  cam.yaw+=dx;cam.pitch=fminf(1.54f,fmaxf(-1.54f,cam.pitch-dy));
  float d=dt*(down(VK_SHIFT)?13:3.2f),a=down('W')-down('S'),b=down('D')-down('A');
  cam.pos.x+=d*(a*sinf(cam.yaw)+b*cosf(cam.yaw));
  cam.pos.z+=d*(a*cosf(cam.yaw)-b*sinf(cam.yaw));
  cam.pos.y+=d*(down('E')-down('Q'));
 }
}
int WINAPI WinMain(HINSTANCE app,HINSTANCE old,LPSTR args,int show){
 SetProcessDPIAware();
 char path[MAX_PATH];DWORD len=GetModuleFileNameA(NULL,path,MAX_PATH);
 if(!len||len>=MAX_PATH)fail("Install in a shorter path.");
 *strrchr(path,'\\')=0;SetCurrentDirectoryA(path);
 WNDCLASSA wc={0};wc.style=CS_OWNDC;wc.lpfnWndProc=events;wc.hInstance=app;wc.lpszClassName="VoyageNative";
 RegisterClassA(&wc);
 HWND w=CreateWindowA(wc.lpszClassName,"Alien Simulator | Voyage Native",WS_OVERLAPPEDWINDOW,CW_USEDEFAULT,CW_USEDEFAULT,1280,720,NULL,NULL,app,NULL);
 if(!w)fail("Window creation failed");
 HDC dc=GetDC(w);PIXELFORMATDESCRIPTOR pf={0};pf.nSize=sizeof pf;pf.nVersion=1;
 pf.dwFlags=PFD_DRAW_TO_WINDOW|PFD_SUPPORT_OPENGL|PFD_DOUBLEBUFFER;pf.iPixelType=PFD_TYPE_RGBA;pf.cColorBits=32;pf.cDepthBits=24;
 if(!SetPixelFormat(dc,ChoosePixelFormat(dc,&pf),&pf))fail("Pixel format unavailable");
 HGLRC rc=wglCreateContext(dc);if(!rc||!wglMakeCurrent(dc,rc))fail("OpenGL unavailable");
 loadGL();
 typedef BOOL(WINAPI *Sync)(int);
 Sync sync=(Sync)wglGetProcAddress("wglSwapIntervalEXT");if(sync)sync(1);
 init();ShowWindow(w,SW_SHOW);fullscreen(w);
 LARGE_INTEGER freq,last,t;QueryPerformanceFrequency(&freq);QueryPerformanceCounter(&last);
 float clock=0;MSG msg;
 while(!quit){
  while(PeekMessage(&msg,NULL,0,0,PM_REMOVE)){TranslateMessage(&msg);DispatchMessage(&msg);}
  if(!active||IsIconic(w)){Sleep(30);continue;}
  RECT r;GetClientRect(w,&r);if(!r.right||!r.bottom)continue;
  QueryPerformanceCounter(&t);float dt=fminf(.05f,(float)(t.QuadPart-last.QuadPart)/freq.QuadPart);last=t;
  move(w,dt);clock+=dt;frame(r.right,r.bottom,clock);SwapBuffers(dc);
 }
 wglMakeCurrent(NULL,NULL);wglDeleteContext(rc);ReleaseDC(w,dc);DestroyWindow(w);return 0;
}
