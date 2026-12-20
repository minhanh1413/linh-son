#include <unistd.h>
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
// clang tools/relic_frames.c -framework CoreFoundation -framework CoreGraphics -framework ImageIO -lm -o /tmp/relic_frames && /tmp/relic_frames
#include <stdlib.h>
#define PI M_PI
#define T (2*PI)
#define W 0xfffee1
#define G 0xffc024
#define B 0x075449
#define R 0xf43c0a
#define J 0x36ffcb
#define C 0x99ecff
#define V 0xb186ff
#define I 0x222344
static CGContextRef g;
static CGImageRef art[16],pho[16];
static double rnd(){return (double)rand()/RAND_MAX;}
static double cl(double a){return fmax(0,fmin(1,a));}
static void col(int c,double a){
 double r=(c>>16)/255.,b=(c&255)/255.,v=(c>>8&255)/255.;
 CGContextSetRGBFillColor(g,r,v,b,cl(a));CGContextSetRGBStrokeColor(g,r,v,b,cl(a));
}
static void dot(double x,double y,double r,int c,double a){
 col(c,a);CGContextFillEllipseInRect(g,CGRectMake(x-r,y-r,r*2,r*2));
}
static void glow(double x,double y,double r,int c,double a){
 for(int i=12;i>0;i--)dot(x,y,r*i/12.,c,a*(13-i)*.014);
}
static void start(double x,double y){CGContextBeginPath(g);CGContextMoveToPoint(g,x,y);}
static void to(double x,double y){CGContextAddLineToPoint(g,x,y);}
static void ink(double w,int c,double a){
 col(c,a);CGContextSetLineWidth(g,w);CGContextStrokePath(g);
}
static void line(double x,double y,double u,double v,double w,int c,double a){
 start(x,y);to(u,v);ink(w,c,a);
}
static void arc(double x,double y,double rx,double ry,double a,double b,double w,int c,double alpha){
 for(int i=0;i<=64;i++){
  double t=a+(b-a)*i/64,X=x+rx*cos(t),Y=y+ry*sin(t);
  if(!i)start(X,Y);else to(X,Y);
 }
 ink(w,c,alpha);
}
static void stamp(CGImageRef image,double x,double y,double w,double h,double a,double alpha){
 if(alpha<=0||w<=0||h<=0)return;
 CGContextSaveGState(g);CGContextTranslateCTM(g,x,y);CGContextRotateCTM(g,a);CGContextScaleCTM(g,1,-1);
 CGContextSetAlpha(g,cl(alpha));CGContextDrawImage(g,CGRectMake(-w/2,-h/2,w,h),image);CGContextRestoreGState(g);
}
static void sparks(int n,double x,double y,double radius,double p,int c,double yscale,double drop){
 for(int i=0;i<n;i++){
  double a=i*2.39996,d=radius*(.35+.65*rnd()),r=d*(1-pow(1-p,3)),u=x+r*cos(a),v=y+yscale*r*sin(a)+drop*p*p;
  line(u,v,u-(1-p)*cos(a)*11,v-(1-p)*sin(a)*yscale*11,1+rnd()*2,c,(1-p)*.91);dot(u,v,1.2,W,1-p);
 }
}
static void phoenix(int k){
  if(k<16)stamp(pho[k],128,128,248,248,0,1);
  else{
   double z=(k-16)/15.;
   for(int i=0;i<26;i++){
    double b=T*i/26,r=105*(1-pow(1-z,3)),u=128+cos(b)*r,v=135+sin(b)*r*.66;
    stamp(art[11],u,v,22+17*sin(PI*z),56,b+.7+z,1-z);
   }
   arc(128,139,116*z,74*z,0,T,5*(1-z)+.1,G,1-z);
   sparks(53,128,127,119,z,G,1,20);
   glow(128,124,100*(1-z),R,1-z);
  }
}
static CGImageRef readImg(const char *name){
 CFURLRef u=path(name);CGImageSourceRef src=CGImageSourceCreateWithURL(u,NULL);assert(src);
 CGImageRef im=CGImageSourceCreateImageAtIndex(src,0,NULL);CFRelease(src);CFRelease(u);return im;
}
int main(){
 CGImageRef fx=readImg("assets/sprites/relic-fx.png"),bird=readImg("assets/source/relic-phoenix.png");
 int rows[]={0,282,592,907,1254};
 for(int i=0;i<16;i++){
  int x=i%4*313,y=i/4;
  art[i]=CGImageCreateWithImageInRect(fx,CGRectMake(x+8,313*y+8,297,297));
  pho[i]=CGImageCreateWithImageInRect(bird,CGRectMake(x+2,rows[y]+2,309,rows[y+1]-rows[y]-4));
 }
 for(int id=1;id<=14;id++){
  int cols=id==10?8:4,w=id==11?304:id==10?256:224;
  char source[100],dest[100];
  sprintf(source,"assets/source/cast-%d.png",id);
  if(id!=10)assert(!access(source,F_OK));
  CGImageRef raw=id==10?NULL:readImg(source);
  int side=raw?CGImageGetWidth(raw):0;
  int height=raw?CGImageGetHeight(raw):0;
  CGColorSpaceRef rgb=CGColorSpaceCreateDeviceRGB();
  g=CGBitmapContextCreate(NULL,w*cols,w*4,8,4*w*cols,rgb,kCGImageAlphaPremultipliedLast);CGColorSpaceRelease(rgb);
  CGContextTranslateCTM(g,0,w*4);CGContextScaleCTM(g,1,-1);
  CGContextSetLineCap(g,kCGLineCapRound);CGContextSetLineJoin(g,kCGLineJoinRound);
  CGContextSetInterpolationQuality(g,kCGInterpolationHigh);
  for(int k=0;k<cols*4;k++){
   CGContextSaveGState(g);CGContextTranslateCTM(g,k%cols*w,k/cols*w);
   CGContextClipToRect(g,CGRectMake(2,2,w-4,w-4));
   if(id==10)phoenix(k);
   else{
    int row=k/4,col=k%4;
    int x=round(side*col/4.),y=round(height*row/4.);
    CGImageRef cell=CGImageCreateWithImageInRect(raw,CGRectMake(x,y,round(side*(col+1)/4.)-x,round(height*(row+1)/4.)-y));
    stamp(cell,w*.5,w*.5,w-6,w-6,0,1);
    CGImageRelease(cell);
   }
   CGContextRestoreGState(g);
  }
  if(raw){
   // Attenuate semitransparent paper mist and feather gutter pixels before bilinear sampling.
   unsigned char *data=CGBitmapContextGetData(g);
   for(int y=0;y<w*4;y++)for(int x=0;x<w*cols;x++){
    unsigned char *v=data+4*(y*w*cols+x);
    if(!v[3])continue;
    double u=fabs(2*(x%w+.5)/w-1),t=fabs(2*(y%w+.5)/w-1);
    double f=cl((.978-fmax(u,t))/.09)*cl((1.35-hypot(u,t))/.3);
    double a=v[3]/255.,sat=(fmax(v[0],fmax(v[1],v[2]))-fmin(v[0],fmin(v[1],v[2])))/v[3];
    double matte=cl((a-.13)*1.25+sat*2.3);
    if(id==2)matte*=cl((sat-.045)*5.5+pow(a,7));
    if(id==8||id==13)matte*=cl(a*1.6-.26);
    f*=matte;
    for(int j=0;j<4;j++)v[j]=round(v[j]*f);
   }
   CGImageRelease(raw);
  }
  sprintf(dest,"assets/sprites/relic-%02d.png",id);
  CGImageRef im=CGBitmapContextCreateImage(g);writePNG(im,dest);CGImageRelease(im);CGContextRelease(g);
 }
 return 0;
}
