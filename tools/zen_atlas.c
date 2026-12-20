// clang tools/zen_atlas.c -framework CoreFoundation -framework CoreGraphics -framework ImageIO -o /tmp/zen_atlas && /tmp/zen_atlas
#define main legacyGardenMain
#include "garden_atlas.c"
#undef main
static void pack(const char *name,int cols,int side,const int *edges){
 char pathbuf[128];sprintf(pathbuf,"assets/source/%s.png",name);
 CFURLRef url=path(pathbuf);
 CGImageSourceRef src=CGImageSourceCreateWithURL(url,NULL);
 CGImageRef im=CGImageSourceCreateImageAtIndex(src,0,NULL);
 int w=CGImageGetWidth(im),h=CGImageGetHeight(im),n=fmax(w,h);
 CGContextRef image=canvas(n),out=canvas(cols*side);
 CGContextDrawImage(image,CGRectMake(0,n-h,w,h),im);
 unsigned char *pixels=CGBitmapContextGetData(image);
 for(int y=0;y<h;y++)for(int x=0;x<w;x++){
  unsigned char *p=pixels+4*(y*n+x);
  if(p[3]<9)memset(p,0,4);
 }
 CGContextSetInterpolationQuality(out,kCGInterpolationHigh);
 CGImageRef sheet=CGBitmapContextCreateImage(image);
 for(int j=0;j<cols*cols;j++){
  int r=j/cols,c=j%cols,x=w*c/cols,y=edges[r],dx=w*(c+1)/cols-x,dy=edges[r+1]-y;
  double scale=(side-4.)*cols/w;
  if(cols==3){
   // Anchor the head independently from the width of the outstretched sleeve.
   int inset[]={4,3,5,0,1,0,0,4,4};
   x+=inset[j];dx-=inset[j]+3;
  }
  // The extended fingers in poses 5 and 6 reach across a nominal cell boundary.
  // Transfer only their narrow band, leaving the neighbouring sleeve intact.
  if(cols==3&&r==1){
   int reach[]={0,11,19};
   int left=reach[c],right=c<2?reach[c+1]:0;
   int origin=c*418;
   int bands[]={y,538,588,y+dy};
   for(int k=0;k<3;k++){
    int py=bands[k],bh=bands[k+1]-py;
    int l=origin,u=origin+418;
    if(py>=538&&py<588){l-=left;u-=right;}
    CGImageRef row=CGImageCreateWithImageInRect(sheet,CGRectMake(l,py,u-l,bh));
    CGContextDrawImage(out,CGRectMake(origin+19+(l-origin)*.95,1254-py-bh,(u-l)*.95,bh),row);
    CGImageRelease(row);
   }
   continue;
  }
  CGImageRef tile=CGImageCreateWithImageInRect(sheet,CGRectMake(x,y,dx,dy));
  CGContextDrawImage(out,CGRectMake((c+.5)*side-dx*scale/2,(cols-r-.5)*side-dy*scale/2,dx*scale,dy*scale),tile);
  CGImageRelease(tile);
 }
 sprintf(pathbuf,"assets/sprites/%s.png",name);
 CGImageRef result=CGBitmapContextCreateImage(out);writePNG(result,pathbuf);
 CGImageRelease(result);CGImageRelease(sheet);CGContextRelease(out);CGContextRelease(image);CGImageRelease(im);CFRelease(src);CFRelease(url);
}
int main(){
 pack("pond",4,192,(int[]){0,349,587,905,1230});
 pack("seal",3,418,(int[]){0,418,836,1254});
 return 0;
}
