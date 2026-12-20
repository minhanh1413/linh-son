// Run from repo root. clang tools/garden_atlas.c -framework CoreFoundation -framework CoreGraphics -framework ImageIO -o /tmp/garden_atlas && /tmp/garden_atlas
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
int main(void){
 CFURLRef url=path("assets/source/garden.png");
 CGImageSourceRef src=CGImageSourceCreateWithURL(url,NULL);
 CGImageRef sheet=CGImageSourceCreateImageAtIndex(src,0,NULL);
 const int n=1254;
 assert(CGImageGetWidth(sheet)==n && CGImageGetHeight(sheet)==n);
 CGContextRef input=canvas(n),out=canvas(512);
 CGContextDrawImage(input,CGRectMake(0,0,n,n),sheet);
 unsigned char *pixels=CGBitmapContextGetData(input);
 // Suppress the translucent paper halo while preserving light ink inside petals.
 for(int i=0;i<n*n;i++){
  unsigned char *p=pixels+4*i;
  int a=p[3],v=fmin(255,fmax(0,(a-183)*5));
  for(int k=0;k<3;k++)p[k]=a?p[k]*v/a:0;
  p[3]=v;
 }
 CGImageRef clean=CGBitmapContextCreateImage(input);
 CGContextSetInterpolationQuality(out,kCGInterpolationHigh);
 for(int j=0;j<16;j++){
  int c=j%4,r=j/4,l=n,t=n,b=0,u=0;
  for(int y=n*r/4;y<n*(r+1)/4;y++)for(int x=n*c/4;x<n*(c+1)/4;x++){
   if(pixels[(y*n+x)*4+3]<90)continue;
   l=fmin(l,x);u=fmax(u,x);t=fmin(t,y);b=fmax(b,y);
  }
  assert(u>l&&b>t);
  int w=u-l+1,h=b-t+1;
  double z=fmin(116./w,(j<13?106.:116.)/h);
  CGImageRef crop=CGImageCreateWithImageInRect(clean,CGRectMake(l,t,w,h));
  CGContextDrawImage(out,CGRectMake(128*c+64-w*z/2,128*(3-r)+(j<13?16:64-h*z/2),w*z,h*z),crop);
  CGImageRelease(crop);
 }
 CGImageRef atlas=CGBitmapContextCreateImage(out);
 writePNG(atlas,"assets/sprites/garden.png");
 for(int j=0;j<16;j++){
  char name[90];snprintf(name,sizeof name,"assets/frames/garden/%02d-%02d.png",1+j/4,1+j%4);
  CGImageRef cell=CGImageCreateWithImageInRect(atlas,CGRectMake(128*(j%4),128*(j/4),128,128));
  writePNG(cell,name);CGImageRelease(cell);
 }
 return 0;
}
