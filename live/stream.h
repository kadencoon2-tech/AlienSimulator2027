// Read exact wire records. Static island rows persist until a zone change.
static float statusData[20];
static U poseBuffer,vertexBytes,uiMode,lightCount,fpStart;
static float gauges[16];
static char detail[29][120];
static char lines[5][120];
static float pointData[24*8],focal=1.46f,night,haze=1,quality=1,motion=1,rain;
static float deltaYaw,deltaPitch;
static FILE *input;
static U cueCount;
static float cues[8][7];
static void receive(void *dst,size_t n){
 if(n&&fread(dst,1,n,input)!=n)fail("Simulation stopped. See Voyage02/simulation.log under LocalAppData.");
}
static void liveUpdate(void){
 U h[8];receive(h,sizeof h);
 if(h[0]!=0x34594f56||h[1]>h[2]||h[2]>65536||h[4]>64||h[5]>24||h[7]>h[2])fail("Bad VOY2 packet");
 total=h[2];lightCount=h[5];uiMode=h[6];fpStart=h[7];
 receive(statusData,sizeof statusData);float a[12];receive(a,sizeof a);
 deltaYaw=cam.yaw-a[3];deltaPitch=cam.pitch-a[4];
 if(fabsf(deltaYaw)+fabsf(deltaPitch)>.23f)deltaYaw=deltaPitch=0;
 memcpy(&cam,a,20);seconds=a[5];focal=a[6];night=a[7];haze=a[8];quality=a[9];motion=a[10];rain=a[11];
 receive(lines,sizeof lines);receive(gauges,sizeof gauges);receive(detail,sizeof detail);receive(pointData,lightCount*32);
 receive(&cueCount,4);if(cueCount>8)fail("Audio bounds");
 receive(cues,28*cueCount);
 glBindBuffer(GL_ARRAY_BUFFER,poseBuffer);
 static unsigned char *buffer;
 if(!buffer)buffer=malloc(vertexBytes);
 if(!buffer)fail("Pose memory");
 for(U i=0;i<h[4];i++){
  U off[2];receive(off,8);
  if(off[0]>vertexBytes||off[1]>vertexBytes-off[0])fail("Bad pose range");
  receive(buffer,off[1]);glBufferSubData(GL_ARRAY_BUFFER,off[0],off[1],buffer);
 }
 U first=h[3]?0:h[1];receive(scene+first,(total-first)*sizeof(Object));
 for(U i=first;i<total;i++)if(!(scene[i].shape>=0&&scene[i].shape<groups))fail("Bad mesh ID");
}
