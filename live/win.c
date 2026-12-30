#include "voyage.c"
static int active,full,quit;
static RECT saved;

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
#include "host.h"
#include "metrics.h"
#include "overlay.h"
#include "audio.h"
static LRESULT CALLBACK events(HWND w,UINT m,WPARAM k,LPARAM l){
 switch(m){
 case WM_CLOSE:quit=1;return 0;
 case WM_ACTIVATE:
  active=LOWORD(k)!=WA_INACTIVE;
  if(active){POINT p;center(w,&p);SetCursorPos(p.x,p.y);}
  return 0;
 case WM_SETCURSOR:if(active&&LOWORD(l)==HTCLIENT){SetCursor((cover||guide||statusData[4])?LoadCursor(NULL,IDC_ARROW):NULL);return TRUE;}break;
 case WM_MOUSEWHEEL:wheel-=GET_WHEEL_DELTA_WPARAM(k);return 0;
 case WM_LBUTTONDOWN:
  if((cover||guide||statusData[4])&&outputW&&outputH){menuClick(LOWORD(l)*1280/outputW,HIWORD(l)*720/outputH);return 0;}
  latched[VK_LBUTTON]=1;return 0;
 case WM_RBUTTONDOWN:latched[VK_RBUTTON]=1;return 0;
 case WM_SYSKEYDOWN:case WM_KEYDOWN:
  if(l&(1L<<30))break;
  if(k==VK_F11||(m==WM_SYSKEYDOWN&&k==VK_RETURN)){fullscreen(w);return 0;}
  if(guide&&k=='T'&&!statusData[4]){guide=0;cover=1;choice=0;memset(latched,0,sizeof latched);return 0;}
  if(menuKey(k)){if(!cover&&!statusData[4])centerMouse(w);return 0;}
  if(guide&&k>='A'&&k<='Z'&&strchr("GLNKB",k)){latched[k]=1;return 0;}
  if(k==VK_ESCAPE){if(guide)guide=0;else quit=1;return 0;}
  if(k=='H'){guide=!guide;memset(latched,0,sizeof latched);return 0;}
  if(k==VK_F7){
   if(MessageBoxW(w,L"Replace this island's progress with Voyage02/import.json?",L"Import matching save",MB_YESNO|MB_DEFBUTTON2)!=IDYES)return 0;
   latched[VK_F7]=1;return 0;
  }
  if(k=='I'){chooseSky(w);return 0;}
  if(k=='O'){customSky=0;return 0;}
  if(k==VK_F8){countFrames=0;capturing=stats=1;return 0;}
  if(k==VK_F9){exportTimes();return 0;}
  if(k==VK_F3){stats=!stats;return 0;}
  if(k=='M'){muted=!muted;return 0;}
  if(k<256&&!guide)latched[k]=1;
  break;
 }
 return DefWindowProc(w,m,k,l);
}
int WINAPI WinMain(HINSTANCE app,HINSTANCE old,LPSTR args,int show){
 SetProcessDPIAware();
 if(!strncmp(args,"--seed=",7))SetEnvironmentVariableA("VOYAGE_SEED",args+7);
 unpack();launch();
 WNDCLASSA wc={0};wc.style=CS_OWNDC;wc.lpfnWndProc=events;wc.hInstance=app;wc.lpszClassName="VoyageNative";
 RegisterClassA(&wc);
 HWND w=CreateWindowA(wc.lpszClassName,"Alien Simulator   /   Voyage 0.4",WS_OVERLAPPEDWINDOW,CW_USEDEFAULT,CW_USEDEFAULT,1280,720,NULL,NULL,app,NULL);
 if(!w)fail("Window creation failed");
 HDC dc=GetDC(w);PIXELFORMATDESCRIPTOR pf={0};pf.nSize=sizeof pf;pf.nVersion=1;
 pf.dwFlags=PFD_DRAW_TO_WINDOW|PFD_SUPPORT_OPENGL|PFD_DOUBLEBUFFER;pf.iPixelType=PFD_TYPE_RGBA;pf.cColorBits=32;pf.cDepthBits=24;
 if(!SetPixelFormat(dc,ChoosePixelFormat(dc,&pf),&pf))fail("Pixel format unavailable");
 HGLRC rc=wglCreateContext(dc);if(!rc||!wglMakeCurrent(dc,rc))fail("OpenGL unavailable");
 loadGL();
 typedef BOOL(WINAPI *Sync)(int);
 Sync sync=(Sync)wglGetProcAddress("wglSwapIntervalEXT");if(sync)sync(1);
 ShowWindow(w,SW_SHOW);fullscreen(w);UpdateWindow(w);
 makeFont(dc);init();audioStart();int ready=0;
 LARGE_INTEGER freq,last,t;QueryPerformanceFrequency(&freq);QueryPerformanceCounter(&last);
 MSG msg;
 while(!quit){
  while(PeekMessage(&msg,NULL,0,0,PM_REMOVE)){TranslateMessage(&msg);DispatchMessage(&msg);}
  if(active)pollController();
  pauseSound(!active||IsIconic(w)||guide);
  if(!active||IsIconic(w)){Sleep(30);continue;}
  RECT r;GetClientRect(w,&r);if(!r.right||!r.bottom)continue;
  QueryPerformanceCounter(&t);float rawTime=(float)(t.QuadPart-last.QuadPart)/freq.QuadPart;float dt=fminf(.0833f,rawTime);last=t;
  if(!ready||(!guide&&!cover)){updateGame(w,dt,r.right,r.bottom);ready=1;audioStep();}
  else if(guide&&!statusData[4]&&(latched['G']||latched['L']||latched['N']||latched['K']||latched['B'])){updateGame(w,0,r.right,r.bottom);}
  else if(ready){Sleep(12);}
  outputW=r.right;outputH=r.bottom;
  static float scale=1,elapsed=0;static int frames=0,stable=0;
  float interval=fminf(.2f,rawTime);
  if(!guide&&!cover&&!statusData[4]){
   if(capturing){samples[countFrames++]=rawTime*1000;if(countFrames==1800)exportTimes();}
   elapsed+=interval;frames++;
   if(elapsed>.8f){
    fps=frames/elapsed;
    if(fps<54&&scale>.76f){scale-=.0625f;stable=0;}
    else if(fps>59&&scale<1){if(++stable>=4){scale+=.0625f;stable=0;}}
    else stable=0;
    frames=0;elapsed=0;
   }
  }
  float ratio=scale*fminf(1.f,1440.f/outputH);
  if(guide||cover||statusData[4]){
   glBindFramebuffer(GL_FRAMEBUFFER,0);glViewport(0,0,outputW,outputH);
   glClearColor(.012,.032,.048,1);glClear(GL_COLOR_BUFFER_BIT);glDisable(GL_DEPTH_TEST);
  }else frame((int)fmaxf(1,roundf(outputW*ratio)),(int)fmaxf(1,roundf(outputH*ratio)),seconds);overlay();SwapBuffers(dc);
 }
 audioStop();wglMakeCurrent(NULL,NULL);wglDeleteContext(rc);ReleaseDC(w,dc);DestroyWindow(w);
 if(nextSeed[0]){
  wchar_t exe[2048],cmd[2180];GetModuleFileNameW(NULL,exe,2048);
  swprintf(cmd,2180,L"\"%ls\" --seed=%hs",exe,nextSeed);
  releaseGame();
  STARTUPINFOW st={0};st.cb=sizeof st;PROCESS_INFORMATION proc={0};
  if(!CreateProcessW(exe,cmd,NULL,NULL,FALSE,0,NULL,NULL,&st,&proc))fail("Cannot reopen island");
  CloseHandle(proc.hProcess);CloseHandle(proc.hThread);
 }
 return 0;
}
