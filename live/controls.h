#include <xinput.h>
#include "menus.h"
static XINPUT_GAMEPAD pad;
static int connected,stats;
static float fps=60;
static void pollController(void){
 static DWORD retry=0;static int slot=0;DWORD now=GetTickCount();
 if(!connected&&(LONG)(now-retry)<0)return;
 WORD previous=pad.wButtons;
 XINPUT_STATE state={0};
 if(XInputGetState(slot,&state)!=ERROR_SUCCESS){
  connected=0;memset(&pad,0,sizeof pad);slot=(slot+1)%4;retry=now+250;return;
 }
 connected=1;pad=state.Gamepad;
 if(pad.wButtons&~previous&XINPUT_GAMEPAD_START)guide=!guide;else menuPad(pad.wButtons&~previous);
}
static void pauseSound(int paused){
 static int before=0;
 if(before==paused||!control)return;
 DWORD n;const char *cmd=paused?"pause\n":"resume\n";
 WriteFile(control,cmd,strlen(cmd),&n,NULL);before=paused;
}
