static void loadMap(const char *name,U unit){
 FILE*f=fopen(name,"rb");if(!f)fail(name);
 U h[16];if(fread(h,4,16,f)!=16||h[3]!=0x04030201||h[4]!=GL_HALF_FLOAT||h[9]>1024||h[13]!=(unit==3?1:6)||h[14]>11)fail(name);
 U target=h[13]==6?GL_TEXTURE_CUBE_MAP:GL_TEXTURE_2D,id;
 glActiveTexture(GL_TEXTURE0+unit);glGenTextures(1,&id);glBindTexture(target,id);
 glTexParameteri(target,GL_TEXTURE_WRAP_S,GL_CLAMP_TO_EDGE);glTexParameteri(target,GL_TEXTURE_WRAP_T,GL_CLAMP_TO_EDGE);
 glTexParameteri(target,GL_TEXTURE_MIN_FILTER,h[14]>1?GL_LINEAR_MIPMAP_LINEAR:GL_LINEAR);
 glTexParameteri(target,GL_TEXTURE_MAG_FILTER,GL_LINEAR);
 glTexParameteri(target,GL_TEXTURE_MAX_LEVEL,h[14]-1);
 fseek(f,h[15],SEEK_CUR);
 for(U i=0;i<h[14];i++){
  U n,w=h[9]>>i;if(fread(&n,4,1,f)!=1||n!=w*w*(unit==3?4:8))fail(name);
  for(U j=0;j<h[13];j++){
   void *data=readBlock(f,n,1);
   glTexImage2D(h[13]==6?GL_TEXTURE_CUBE_MAP_POSITIVE_X+j:target,i,h[7],w,w,0,h[6],GL_HALF_FLOAT,data);
   free(data);
  }
 }
 envIDs[unit]=id;fclose(f);glActiveTexture(GL_TEXTURE0);
}
