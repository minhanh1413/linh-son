// Run from repo root. clang tools/armory_atlas.c -framework CoreFoundation -framework CoreGraphics -framework ImageIO -o /tmp/armory_atlas && /tmp/armory_atlas
#include <CoreGraphics/CoreGraphics.h>
#include <ImageIO/ImageIO.h>
#include <stdio.h>
#include <string.h>
#include <math.h>
#include <assert.h>
static CFURLRef path(const char *s){
 return CFURLCreateFromFileSystemRepresentation(NULL,(const UInt8*)s,strlen(s),0);
}
static CGContextRef canvas(int n){
 CGColorSpaceRef rgb=CGColorSpaceCreateDeviceRGB();
 CGContextRef c=CGBitmapContextCreate(NULL,n,n,8,4*n,rgb,kCGImageAlphaPremultipliedLast);
 CGColorSpaceRelease(rgb);
 return c;
}
static void writePNG(CGImageRef im,const char *name){
 CFURLRef url=path(name);
 CGImageDestinationRef dst=CGImageDestinationCreateWithURL(url,CFSTR("public.png"),1,NULL);
 CGImageDestinationAddImage(dst,im,NULL);
 assert(CGImageDestinationFinalize(dst));CFRelease(dst);CFRelease(url);
}
static void cut(const char *file,const char *dest,int cols,int rows,int size){
 CFURLRef url=path(file);
 CGImageSourceRef src=CGImageSourceCreateWithURL(url,NULL);
 CGImageRef sheet=CGImageSourceCreateImageAtIndex(src,0,NULL);
 int w=CGImageGetWidth(sheet),h=CGImageGetHeight(sheet),n=w>h?w:h;
 CGContextRef input=canvas(n),out=canvas(cols*size);
 CGContextDrawImage(input,CGRectMake(0,n-h,w,h),sheet);
 unsigned char *pixels=CGBitmapContextGetData(input);
 for(int i=0;i<n*n;i++){
  unsigned char *p=pixels+4*i;
  int v=fmin(p[0],p[2])-p[1];
  if(v<60)continue;
  int a=fmax(0,255-(v-60)*2);
  p[0]=fmax(0,p[0]-255+a);p[1]=fmin(a,p[1]);p[2]=fmax(0,p[2]-255+a);p[3]=a;
 }
 CGImageRef clean=CGBitmapContextCreateImage(input);
 CGContextSetInterpolationQuality(out,kCGInterpolationHigh);
 int ry[]={0,298,563,833,1122};
 for(int r=0;r<rows;r++)for(int c=0;c<cols;c++){
  int l=n,t=n,u=0,b=0;
  for(int y=rows==4?ry[r]:h*r/rows;y<(rows==4?ry[r+1]:h*(r+1)/rows);y++)
  for(int x=w*c/cols;x<w*(c+1)/cols;x++){
   if(pixels[(y*n+x)*4+3]<115)continue;
   l=fmin(l,x);u=fmax(u,x);t=fmin(t,y);b=fmax(b,y);
  }
  assert(u>l&&b>t);
  int dx=u-l+1,dy=b-t+1;
  double z=(size-6.)/fmax(dx,dy);
  CGImageRef crop=CGImageCreateWithImageInRect(clean,CGRectMake(l,t,dx,dy));
  CGContextDrawImage(out,CGRectMake(size*(c+.5)-dx*z/2,size*(cols-r-.5)-dy*z/2,dx*z,dy*z),crop);
  CGImageRelease(crop);
 }
 CGImageRef atlas=CGImageCreateWithImageInRect(CGBitmapContextCreateImage(out),CGRectMake(0,0,cols*size,rows*size));
 writePNG(atlas,dest);
}
int main(void){
 cut("assets/source/swords.png","assets/sprites/swords.png",3,3,192);
 cut("assets/source/relics.png","assets/sprites/relics.png",5,4,128);
}
