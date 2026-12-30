// Portable distribution: resources are materialized in a fresh per-process
// directory. Only the pinned Node runtime is launched. No shell or network.
#include <io.h>
#include <fcntl.h>
#include <mmsystem.h>
#include "files.h"
static HANDLE child,control;
static wchar_t work[512],root[512];
static void releaseGame(void){
 if(control){CloseHandle(control);control=NULL;}
 if(child){WaitForSingleObject(child,5000);CloseHandle(child);child=NULL;}
 if(!work[0])return;
 for(int i=0;resources[i];i++)DeleteFileW(resources[i]);
 RemoveDirectoryW(L"Lighting");RemoveDirectoryW(L"shaders");
 SetCurrentDirectoryW(root);RemoveDirectoryW(work);work[0]=0;
}
static void unpack(void){
 wchar_t exe[1024],base[400];DWORD n=GetModuleFileNameW(NULL,exe,1024);
 if(!n||n>=1024)fail("Game path too long");
 n=GetEnvironmentVariableW(L"LOCALAPPDATA",base,400);
 if(!n||n>=400)fail("LocalAppData unavailable");
 swprintf(root,512,L"%ls\\Voyage02",base);
 CreateDirectoryW(root,NULL);SetEnvironmentVariableW(L"VOYAGE_DATA",root);
 swprintf(work,512,L"%ls\\session-%lu-%llu",root,GetCurrentProcessId(),GetTickCount64());
 if(!CreateDirectoryW(work,NULL)||!SetCurrentDirectoryW(work))fail("Cannot create Voyage session");
 atexit(releaseGame);
 CreateDirectoryW(L"Lighting",NULL);CreateDirectoryW(L"shaders",NULL);
 FILE *f=_wfopen(exe,L"rb");if(!f)fail("Could not open game");
 _fseeki64(f,-8,SEEK_END);U tail[2];
 if(fread(tail,4,2,f)!=2||tail[1]!=0x56593230)fail("Incomplete game download");
 _fseeki64(f,tail[0],SEEK_SET);
 static char block[65536];
 for(int i=0;resources[i];i++){
  U left;if(fread(&left,4,1,f)!=1||left>120000000)fail("Bad embedded file");
  FILE *out=_wfopen(resources[i],L"wb");if(!out)fail("Cannot write game data");
  while(left){
   U len=left>sizeof block?sizeof block:left;
   if(fread(block,1,len,f)!=len||fwrite(block,1,len,out)!=len)fail("Incomplete game data");
   left-=len;
  }
  if(fclose(out))fail("Cannot save session");
 }
 fclose(f);
 CopyFileW(L"Notices.txt",L"..\\Notices.txt",FALSE);
}
static void launch(void){
 SECURITY_ATTRIBUTES sa={sizeof sa,NULL,TRUE};
 HANDLE in,out,reader;
 if(!CreatePipe(&in,&control,&sa,8192)||!CreatePipe(&reader,&out,&sa,1048576))fail("Cannot create local simulation channels");
 SetHandleInformation(reader,HANDLE_FLAG_INHERIT,0);SetHandleInformation(control,HANDLE_FLAG_INHERIT,0);
 STARTUPINFOW si={0};si.cb=sizeof si;si.dwFlags=STARTF_USESTDHANDLES;
 si.hStdInput=in;si.hStdOutput=out;
 si.hStdError=CreateFileW(L"..\\simulation.log",GENERIC_WRITE,FILE_SHARE_READ|FILE_SHARE_WRITE,&sa,CREATE_ALWAYS,FILE_ATTRIBUTE_NORMAL,NULL);
 PROCESS_INFORMATION pi={0};wchar_t cmd[]=L"node.exe simulation.cjs";
 SetEnvironmentVariableW(L"NODE_OPTIONS",NULL);SetEnvironmentVariableW(L"NODE_PATH",NULL);
 if(!CreateProcessW(L".\\node.exe",cmd,NULL,NULL,TRUE,CREATE_NO_WINDOW,NULL,NULL,&si,&pi))fail("Unable to launch bundled Node runtime");
 child=pi.hProcess;CloseHandle(pi.hThread);CloseHandle(in);CloseHandle(out);CloseHandle(si.hStdError);
 input=_fdopen(_open_osfhandle((intptr_t)reader,_O_RDONLY|_O_BINARY),"rb");
 if(!input)fail("Cannot open simulation stream");
}
static int wheel,guide,muted;
#include "controls.h"
static unsigned char latched[256];
static int held(int key){if(key==VK_LBUTTON&&ignoreClick)return 0;if(guide)return latched[key];if(routeKey==key)return 1;if(cover||(statusData[4]==1&&tabPage==4)||(statusData[4]&&key==VK_LBUTTON))return 0;return latched[key]||(key!=VK_F7&&!!(GetAsyncKeyState(key)&0x8000));}
static void updateGame(HWND w,float dt,int width,int height){
 POINT p,q;center(w,&p);GetCursorPos(&q);
 if(guide||cover||statusData[4]||routeKey||ignoreClick){q=p;}else SetCursorPos(p.x,p.y);
 XINPUT_GAMEPAD state=pad;
 if(guide||cover||ignorePad||(statusData[4]==1&&tabPage==4))memset(&state,0,sizeof state);
 if(!(pad.wButtons&4096))ignorePad=0;
 char msg[4096];int n=snprintf(msg,sizeof msg,"{\"w\":%d,\"h\":%d,\"dx\":%ld,\"dy\":%ld,\"dt\":%.6f,\"wheel\":%d,\"action\":\"%s\",\"history\":%d,\"mute\":%d,\"pad\":[%u,%d,%d,%d,%d,%u,%u],\"keys\":[",width,height,q.x-p.x,q.y-p.y,dt,wheel,actionName,historyIndex,muted,state.wButtons,state.sThumbLX,state.sThumbLY,state.sThumbRX,state.sThumbRY,state.bLeftTrigger,state.bRightTrigger);
 if(!(GetAsyncKeyState(VK_LBUTTON)&0x8000))ignoreClick=0;
 wheel=0;int first=1;
 #define ADD(code) do{n+=snprintf(msg+n,sizeof(msg)-n,"%s\"%s\"",first?"":",",code);first=0;}while(0)
 for(int k='0';k<='9';k++)if(held(k)){char name[]="Digit0";name[5]=k;ADD(name);}
 for(int k='A';k<='Z';k++)if(held(k)&&!strchr("HIMOP",k)){char name[]="KeyA";name[3]=k;ADD(name);}
 static const struct{int key;const char*code;} binds[]={
 {VK_LBUTTON,"Mouse0"},{VK_RBUTTON,"Mouse2"},{VK_SHIFT,"ShiftLeft"},{VK_CONTROL,"ControlLeft"},{VK_SPACE,"Space"},{VK_LEFT,"ArrowLeft"},{VK_RIGHT,"ArrowRight"},{VK_UP,"ArrowUp"},{VK_DOWN,"ArrowDown"},{VK_F2,"F2"},{VK_F6,"F6"},{VK_F7,"F7"},{VK_HOME,"Home"},{VK_END,"End"},{VK_OEM_PLUS,"Equal"},{VK_OEM_MINUS,"Minus"},{VK_OEM_PERIOD,"Period"},{VK_OEM_COMMA,"Comma"},{VK_OEM_4,"BracketLeft"},{VK_OEM_6,"BracketRight"},{VK_OEM_2,"Slash"},{VK_TAB,"Tab"},{VK_RETURN,"Enter"},{VK_OEM_3,"Backquote"}};
 for(U j=0;j<sizeof binds/sizeof *binds;j++)if(held(binds[j].key))ADD(binds[j].code);
 memset(latched,0,sizeof latched);
 memcpy(msg+n,"]}\n",3);DWORD written;
 if(!WriteFile(control,msg,n+3,&written,NULL)||written!=n+3)fail("Lost simulation channel");
 int wasPanel=statusData[4]!=0;liveUpdate();
 routeKey=0;actionName[0]=0;
 if(seedPending){snprintf(seedEdit,25,"%.24s",detail[21]);seedPending=0;}
 if(!statusData[4]&&!cover){tabPage=0;if(wasPanel)centerMouse(w);}
}
