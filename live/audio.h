// Event-driven stereo synthesis. One queue of 10 ms buffers, no sample assets.
typedef struct {float phase,from,to,gain,pan,filter;int age,length,noise;} Voice;
static HWAVEOUT output;
static WAVEHDR audioBlocks[8];
static short pcm[8][960];
static Voice voices[48];
static U nextVoice,randomState=253;
static void audioStart(void){
 WAVEFORMATEX fmt={WAVE_FORMAT_PCM,2,48000,192000,4,16,0};
 if(waveOutOpen(&output,WAVE_MAPPER,&fmt,0,0,CALLBACK_NULL)!=MMSYSERR_NOERROR){output=NULL;return;}
 for(int i=0;i<8;i++){
  WAVEHDR *h=&audioBlocks[i];h->lpData=(char*)pcm[i];h->dwBufferLength=sizeof pcm[i];
  waveOutPrepareHeader(output,h,sizeof *h);
 }
}
static void audioStep(void){
 if(!output)return;
 for(U i=0;i<cueCount&&!muted;i++){
  float *q=cues[i];
  Voice v={0,q[0],q[1],fminf(.5f,q[3]),fmaxf(-1,fminf(1,q[5])),0,-(int)(48000*fminf(1,q[6])),(int)(48000*fminf(2,q[2])),q[4]>0};
  voices[nextVoice++%48]=v;
 }
 for(int i=0;i<8;i++){
  WAVEHDR *h=&audioBlocks[i];if(h->dwFlags&WHDR_INQUEUE)continue;
  float mix[960]={0};
  for(int j=0;j<48;j++){
   Voice *v=&voices[j];
   if(muted)v->age=v->length;
   for(int k=0;k<480&&v->age<v->length;k++,v->age++){
    if(v->age<0)continue;
    float t=(float)v->age/v->length,f=v->from+(v->to-v->from)*t;
    v->phase+=.0001308997f*f;
    float s;
    if(v->noise){
     randomState=1664525u*randomState+1013904223u;
     v->filter+=fminf(1,f*.00013f)*((int32_t)randomState/2147483648.f-v->filter);s=v->filter;
    }else s=sinf(v->phase);
    s*=v->gain*(1-t)*(1-t)*fminf(1,v->age*.009f);
    mix[2*k]+=s*(1-v->pan);mix[2*k+1]+=s*(1+v->pan);
   }
  }
  for(int j=0;j<960;j++)pcm[i][j]=(short)(30000*mix[j]/(1+fabsf(mix[j])));
  waveOutWrite(output,h,sizeof *h);
 }
}
static void audioStop(void){
 if(!output)return;waveOutReset(output);
 for(int i=0;i<8;i++)waveOutUnprepareHeader(output,&audioBlocks[i],sizeof(WAVEHDR));
 waveOutClose(output);
}
