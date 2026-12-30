static float samples[1800],medianMs,p95Ms,p99Ms;
static int capturing,countFrames,slowFrames;
static int orderMs(const void *a,const void *b){
 float x=*(const float*)a,y=*(const float*)b;return (x>y)-(x<y);
}
static void exportTimes(void){
 if(!countFrames)return;
 capturing=0;
 float sorted[1800];slowFrames=0;
 for(int i=0;i<countFrames;i++){sorted[i]=samples[i];if(sorted[i]>25)slowFrames++;}
 qsort(sorted,countFrames,sizeof(float),orderMs);
 medianMs=sorted[countFrames/2];p95Ms=sorted[(countFrames-1)*95/100];p99Ms=sorted[(countFrames-1)*99/100];
 FILE *f=_wfopen(L"..\\frames.csv",L"wb");if(!f)return;
 fprintf(f,"frame,interval_ms\n");
 for(int i=0;i<countFrames;i++)fprintf(f,"%d,%.4f\n",i+1,samples[i]);
 fclose(f);
}
