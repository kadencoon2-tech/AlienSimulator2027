// OpenGL 4.3 path. Depth prepass -> maximum depth pyramid -> indirect draws.
// Cluster IDs are 16 x 9 screen cells with 24 logarithmic depth slices.
static U reduceZ,cullGPU,clusterGPU,pyramid,grid,raw,compact,indirect;
static int side,levels,accelerated;
static U compute(const char *name){
 U p=glCreateProgram(),stage=shader(GL_COMPUTE_SHADER,name);
 glAttachShader(p,stage);glLinkProgram(p);glDeleteShader(stage);
 int ok;glGetProgramiv(p,GL_LINK_STATUS,&ok);
 if(!ok)fail(name);
 return p;
}
static void setupGPU(void){
 int major=0,minor=0;
 glGetIntegerv(GL_MAJOR_VERSION,&major);glGetIntegerv(GL_MINOR_VERSION,&minor);
 accelerated=(10*major+minor>=43)&&!getenv("VOYAGE_GL33");
 glActiveTexture(GL_TEXTURE5);glGenTextures(1,&grid);glBindTexture(GL_TEXTURE_3D,grid);
 glTexParameteri(GL_TEXTURE_3D,GL_TEXTURE_MIN_FILTER,GL_NEAREST);
 glTexParameteri(GL_TEXTURE_3D,GL_TEXTURE_MAG_FILTER,GL_NEAREST);
 glTexImage3D(GL_TEXTURE_3D,0,GL_R32UI,16,9,24,0,GL_RED_INTEGER,GL_UNSIGNED_INT,NULL);
 glActiveTexture(GL_TEXTURE0);
 if(!accelerated)return;
 reduceZ=compute("shaders/depth.comp");cullGPU=compute("shaders/visibility.comp");clusterGPU=compute("shaders/cluster.comp");
 glGenBuffers(1,&raw);glGenBuffers(1,&compact);glGenBuffers(1,&indirect);
 glGenTextures(1,&pyramid);
}
static void clusterLights(void){
 use(clusterGPU);glUniform4fv(glGetUniformLocation(clusterGPU,"points[0]"),lightCount*2,pointData);
 glBindImageTexture(1,grid,0,GL_TRUE,0,GL_WRITE_ONLY,GL_R32UI);
 glDispatchCompute(4,3,6);glMemoryBarrier(GL_TEXTURE_FETCH_BARRIER_BIT);
}
static void reduceDepth(void){
 int target=1;while(target*4<width||target*4<height)target*=2;
 if(side!=target){
  side=target;levels=0;glBindTexture(GL_TEXTURE_2D,pyramid);
  glTexParameteri(GL_TEXTURE_2D,GL_TEXTURE_MIN_FILTER,GL_NEAREST_MIPMAP_NEAREST);
  glTexParameteri(GL_TEXTURE_2D,GL_TEXTURE_MAG_FILTER,GL_NEAREST);
  for(int n=side;n;n/=2)glTexImage2D(GL_TEXTURE_2D,levels++,GL_R32F,n,n,0,GL_RED,GL_FLOAT,NULL);
  glTexParameteri(GL_TEXTURE_2D,GL_TEXTURE_MAX_LEVEL,levels-1);
 }
 glUseProgram(reduceZ);
 for(int i=0;i<levels;i++){
  U tiles=((side>>i)+7)/8;
  glBindTexture(GL_TEXTURE_2D,i?pyramid:zTex);
  glUniform1i(glGetUniformLocation(reduceZ,"level"),i-1);
  glBindImageTexture(0,pyramid,i,GL_FALSE,0,GL_WRITE_ONLY,GL_R32F);
  glDispatchCompute(tiles,tiles,1);glMemoryBarrier(GL_TEXTURE_FETCH_BARRIER_BIT|GL_SHADER_IMAGE_ACCESS_BARRIER_BIT);
 }
}
static void indirectWorld(void){
 U cmd[256][5]={0},offset=0;
 for(U i=0;i<fpStart;i++)cmd[(U)scene[i].shape][4]++;
 for(U i=0;i<groups;i++){
  U size=cmd[i][4];cmd[i][0]=parts[i].count;cmd[i][2]=parts[i].first;cmd[i][4]=offset;offset+=size;
 }
 glBindBuffer(GL_SHADER_STORAGE_BUFFER,raw);glBufferData(GL_SHADER_STORAGE_BUFFER,fpStart*80,scene,GL_STREAM_DRAW);
 glBindBufferBase(GL_SHADER_STORAGE_BUFFER,0,raw);
 glBindBuffer(GL_SHADER_STORAGE_BUFFER,compact);glBufferData(GL_SHADER_STORAGE_BUFFER,fpStart*80,NULL,GL_STREAM_DRAW);
 glBindBufferBase(GL_SHADER_STORAGE_BUFFER,1,compact);
 glBindBuffer(GL_DRAW_INDIRECT_BUFFER,indirect);glBufferData(GL_DRAW_INDIRECT_BUFFER,groups*20,cmd,GL_STREAM_DRAW);
 glBindBufferBase(GL_SHADER_STORAGE_BUFFER,2,indirect);
 glBindTexture(GL_TEXTURE_2D,pyramid);use(cullGPU);
 glUniform1i(glGetUniformLocation(cullGPU,"objects"),fpStart);
 glUniform3f(glGetUniformLocation(cullGPU,"viewport"),width,height,levels-1);
 glDispatchCompute((fpStart+63)/64,1,1);
 glMemoryBarrier(GL_VERTEX_ATTRIB_ARRAY_BARRIER_BIT|GL_COMMAND_BARRIER_BIT);
 glBindBuffer(GL_ARRAY_BUFFER,compact);
 attrib(2,3,80,0);attrib(3,3,80,12);attrib(4,4,80,24);
 for(int j=0;j<3;j++)attrib(5+j,3,80,40+12*j);
 glBindTexture(GL_TEXTURE_2D,mapTex);use(shade);
 glMultiDrawElementsIndirect(GL_TRIANGLES,GL_UNSIGNED_INT,NULL,groups,0);
 glBindBuffer(GL_DRAW_INDIRECT_BUFFER,0);
}
