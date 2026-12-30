static float samples[1800];
static int capturing,countFrames;
static void exportTimes(void){
 if(!countFrames)return;
 FILE *f=_wfopen(L"..\\frames.csv",L"wb");if(!f)return;
 fprintf(f,"frame,interval_ms\n");
 for(int i=0;i<countFrames;i++)fprintf(f,"%d,%.4f\n",i+1,samples[i]);
 fclose(f);capturing=0;
}
