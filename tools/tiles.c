#include <CoreGraphics/CoreGraphics.h>
#include <ImageIO/ImageIO.h>
#include <stdio.h>
#include <math.h>
#include <stdlib.h>
#include <string.h>
static CGContextRef ctx(int w,int h){return CGBitmapContextCreate(NULL,w,h,8,w*4,CGColorSpaceCreateDeviceRGB(),0x4001);}
static CFURLRef url(char *s){return CFURLCreateFromFileSystemRepresentation(0,(UInt8*)s,strlen(s),0);}
static void save(CGContextRef c,char *s){CGImageDestinationRef d=CGImageDestinationCreateWithURL(url(s),CFSTR("public.png"),1,0);CGImageDestinationAddImage(d,CGBitmapContextCreateImage(c),NULL);CGImageDestinationFinalize(d);}
static unsigned char *p;static int w,h,*q,n;
void fill(int a){if(a<0||a>=w*h)return;unsigned char *v=p+a*4;if(v[3]&&v[0]>221&&v[1]>221&&v[2]>221){memset(v,0,4);q[n++]=a;}}
int sep(int axis,int lo,int hi,int at,int gap){
 int best=at,score=100000;
 for(int i=at-gap;i<=at+gap;i++){
 int s=abs(i-at);
 for(int j=lo;j<hi;j++)if(p[4*(axis?i*w+j:j*w+i)+3])s+=60;
 if(s<score){score=s;best=i;}
 }return best;
}
int main(int argc,char**v){
 int rows=atoi(v[2]),cols=rows==8?8:6;
 CGImageRef im=CGImageSourceCreateImageAtIndex(CGImageSourceCreateWithURL(url(v[1]),0),0,0);
 w=CGImageGetWidth(im);h=CGImageGetHeight(im);q=malloc(w*h*sizeof(int));
 CGContextRef c=ctx(w,h),out=ctx(128*cols,128*rows);
 CGContextDrawImage(c,CGRectMake(0,0,w,h),im);p=CGBitmapContextGetData(c);
 for(int i=0;i<w*h;i++)if(i<w||i>=w*h-w||i%w==0||i%w==w-1)fill(i);
 for(int i=0;i<n;i++){int a=q[i];fill(a+1);fill(a-1);fill(a+w);fill(a-w);}
 CGImageRef clean=CGBitmapContextCreateImage(c);
 for(int r=0;r<rows;r++){
 int y0=r?sep(1,0,w,h*r/rows,h/rows/3):0,y1=r+1==rows?h:sep(1,0,w,h*(r+1)/rows,h/rows/3);
 int x0=0,x1;CGRect box[8];double scale=1;
 for(int k=0;k<cols;k++){
 x1=k==cols-1?w:sep(0,y0,y1,w*(k+1)/cols,w/(cols*3));
 int l=w,t=h,b=0,u=0;
 for(int j=y0;j<y1;j++)for(int i=x0;i<x1;i++){
 unsigned char *a=p+4*(j*w+i);if(a[3]&&(a[0]<155||a[1]<155||a[2]<155)){l=fmin(l,i);t=fmin(t,j);u=fmax(u,i);b=fmax(b,j);}}
 if(l>u)return 2;
 box[k]=CGRectMake(l,t,u-l+1,b-t+1);scale=fmin(scale,118./fmax(u-l+1,b-t+1));x0=x1;
 }
 for(int k=0;k<cols;k++){
 CGRect a=box[k];double z=rows==6?114./fmax(a.size.width,a.size.height):rows==8?.72:scale;
 double dx=a.size.width*z,dy=a.size.height*z;
 CGContextSetInterpolationQuality(out,kCGInterpolationHigh);
 CGContextDrawImage(out,CGRectMake(128*k+64-dx/2,128*(rows-r-1)+(rows==6?64-dy/2:6),dx,dy),CGImageCreateWithImageInRect(clean,a));
 }}
 save(out,v[3]);
}
