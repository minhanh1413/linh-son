// clang tools/idle_motion.c -framework CoreGraphics -framework ImageIO -framework CoreFoundation -o /tmp/slice && /tmp/slice
#define main gardenMain
#include "garden_atlas.c"
#undef main
enum {cell=209,W=cell*6,N=216};
static CGContextRef sheet[5];
static void load(int i,const char *name){
 CFURLRef url=path(name);
 CGImageSourceRef src=CGImageSourceCreateWithURL(url,NULL);
 CGImageRef im=CGImageSourceCreateImageAtIndex(src,0,NULL);
 assert(CGImageGetWidth(im)==W&&CGImageGetHeight(im)==W);
 sheet[i]=canvas(W);CGContextDrawImage(sheet[i],CGRectMake(0,0,W,W),im);
 unsigned char *d=CGBitmapContextGetData(sheet[i]);
 for(int k=0;k<W*W;k++,d+=4){
  int spill=fmax(0,fmin(d[0],d[2])-d[1]-6);
  if(spill>208){memset(d,0,4);continue;}
  int sub=fmin(255,spill*1.14);
  d[0]=fmax(0,d[0]-sub);d[2]=fmax(0,d[2]-sub);d[3]=255-sub;
  d[1]=fmin(d[1],d[3]);
 }
 CGImageRelease(im);CFRelease(src);CFRelease(url);
}
static void packRows(const char *name,int rows,const int *map){
 CGColorSpaceRef rgb=CGColorSpaceCreateDeviceRGB();
 CGContextRef out=CGBitmapContextCreate(NULL,N*6,N*rows,8,4*N*6,rgb,kCGImageAlphaPremultipliedLast);
 unsigned char *dst=CGBitmapContextGetData(out);
 for(int j=0;j<rows;j++)for(int i=0;i<6;i++){
  int id=map[j]/6,r=map[j]%6;
  unsigned char *src=CGBitmapContextGetData(sheet[id]);
  int top=r*cell,bot=top+cell,left=i*cell,right=left+cell;
  // Keep extended sword tips and airborne paper in their own cell.
  int dx=0;
  if((id==0&&r==3)||(id==2&&(r==0||r==2))){
   if(i==3){right+=13;dx=-11;}
   if(i==4)left+=13;
  }
  if(id==0&&i==3){if(r==1)bot-=7;if(r==2)top-=7;}
  if(id==1&&(i==3||i==4)){if(r==4)bot-=2;if(r==5)top-=2;}
  int floorY=0;
  for(int y=top;y<bot;y++){
   int count=0;
   for(int x=left;x<right;x++)count+=src[(y*W+x)*4+3]>120;
   if(count>=4)floorY=y;
  }
  assert(floorY);
  int dy=id<3&&j!=15&&j!=0&&j!=4&&j!=7?fmin(8,fmax(-5,195-(floorY-r*cell))):0;
  for(int y=top;y<bot;y++)for(int x=left;x<right;x++){
   int u=x-i*cell+3+dx,v=y-r*cell+7+dy;
   if(u<1||u>=N-1||v<1||v>=N-1)continue;
   if(src[4*(y*W+x)+3])memcpy(dst+4*((j*N+v)*N*6+i*N+u),src+4*(y*W+x),4);
  }
 }
 CGImageRef im=CGBitmapContextCreateImage(out);writePNG(im,name);
 CGImageRelease(im);CGContextRelease(out);CGColorSpaceRelease(rgb);
}
int main(void){
 load(0,"assets/source/chibi-base.png");load(1,"assets/source/chibi-a.png");load(2,"assets/source/chibi-b.png");
 load(3,"assets/source/idle-charms.png");load(4,"assets/source/idle-qi.png");
 packRows("assets/sprites/idle-adept.png",16,(int[]){2,3,4,5,6,7,8,9,10,11,12,13,14,15,0,1});
 packRows("assets/sprites/idle-charms.png",6,(int[]){18,19,20,21,22,23});
 packRows("assets/sprites/idle-qi.png",6,(int[]){24,25,26,27,28,29});
}
