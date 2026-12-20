// clang tools/travel_atlas.c -framework CoreFoundation -framework CoreGraphics -framework ImageIO -o /tmp/travel_atlas && /tmp/travel_atlas
// Reuse the CoreGraphics canvas and PNG helpers. All poses retain a single scale per sheet.
#define main legacyGardenMain
#include "garden_atlas.c"
#undef main
static void pack(const char *input, const char *output,int size,int feet){
 char file[150];snprintf(file,sizeof file,"assets/source/%s.png",input);
 CFURLRef url=path(file);
 CGImageSourceRef src=CGImageSourceCreateWithURL(url,NULL);
 assert(src);
 CGImageRef sheet=CGImageSourceCreateImageAtIndex(src,0,NULL);
 int w=CGImageGetWidth(sheet),h=CGImageGetHeight(sheet),n=fmax(w,h);
 CGContextRef image=canvas(n),out=canvas(4*size);
 CGContextDrawImage(image,CGRectMake(0,n-h,w,h),sheet);
 unsigned char *pixels=CGBitmapContextGetData(image);
 CGContextSetInterpolationQuality(out,kCGInterpolationHigh);
 double scale=(size-10.)*4/n;
 for(int j=0;j<16;j++){
  int c=j%4,r=j/4,l=n,u=0,t=n,b=0;
  for(int y=r*h/4;y<(r+1)*h/4;y++)for(int x=c*w/4;x<(c+1)*w/4;x++){
   if(pixels[(y*n+x)*4+3]<60)continue;
   l=fmin(l,x);u=fmax(u,x);t=fmin(t,y);b=fmax(b,y);
  }
  assert(l<u&&t<b);
  int dx=u-l+1,dy=b-t+1;
  CGImageRef tile=CGImageCreateWithImageInRect(sheet,CGRectMake(l,t,dx,dy));
  CGContextDrawImage(out,CGRectMake((c+.5)*size-dx*scale/2,feet?(3-r)*size+5:(3.5-r)*size-dy*scale/2,dx*scale,dy*scale),tile);
  CGImageRelease(tile);
 }
 snprintf(file,sizeof file,"assets/sprites/%s.png",output);
 CGImageRef result=CGBitmapContextCreateImage(out);writePNG(result,file);
 CGImageRelease(result);CGContextRelease(out);CGContextRelease(image);CGImageRelease(sheet);CFRelease(src);CFRelease(url);
}
int main(){
 pack("work","work",128,1);
 pack("flight-clean","flight",128,0);
 pack("ride","ride",192,0);
 pack("terrain","terrain",192,0);
 pack("aura","aura",256,0);
 pack("craft","craft",192,0);
 return 0;
}
