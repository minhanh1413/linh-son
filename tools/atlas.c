#include <CoreGraphics/CoreGraphics.h>
#include <ImageIO/ImageIO.h>
#include <stdio.h>
#include <math.h>
#define B 0x4001
CGContextRef ctx(int w,int h){return CGBitmapContextCreate(NULL,w,h,8,w*4,CGColorSpaceCreateDeviceRGB(),B);}
CFURLRef url(char *s){return CFURLCreateFromFileSystemRepresentation(0,(UInt8*)s,strlen(s),0);}
void save(CGContextRef c,char *s){CGImageDestinationRef d=CGImageDestinationCreateWithURL(url(s),CFSTR("public.png"),1,0);CGImageDestinationAddImage(d,CGBitmapContextCreateImage(c),NULL);CGImageDestinationFinalize(d);}
int threshold=223;int q[300000];unsigned char *p;int w,h,n;
void add(int j){if(j<0||j>=w*h)return;unsigned char *a=p+j*4;if(a[3]&&a[0]>threshold&&a[1]>threshold&&a[2]>threshold){memset(a,0,4);q[n++]=j;}}
CGImageRef src;int X[6][7],Y[7];
CGImageRef get(int i,int m){

int r=i/6,k=i%6;
int *xx=X[r],*yy=Y;w=xx[k+1]-xx[k];h=yy[r+1]-yy[r];
CGContextRef c=ctx(w,h);CGContextDrawImage(c,CGRectMake(0,0,w,h),CGImageCreateWithImageInRect(src,CGRectMake(xx[k],yy[r],w,h)));p=CGBitmapContextGetData(c);n=0;
for(int j=0;j<w*h;j++)if(j<w||j>=w*(h-1)||j%w==0||j%w==w-1)add(j);
for(int t=0;t<n;t++){int j=q[t];add(j+1);add(j-1);add(j+w);add(j-w);}
int l=w,b=0,u=h,a=0;
for(int j=0;j<w*h;j++)if(p[j*4+3]){l=fmin(l,j%w);a=fmax(a,j%w);u=fmin(u,j/w);b=fmax(b,j/w);}
return CGImageCreateWithImageInRect(CGBitmapContextCreateImage(c),CGRectMake(l,u,a-l+1,b-u+1));}
int seq[][16]={
{0,0,1,1,2,2,2,3,4,5,5,2,2,1,1,0},
{6,6,7,7,7,8,8,8,9,9,10,10,10,11,11,11},
{0,12,12,13,13,14,14,15,16,16,16,15,17,17,12,0},
{18,19,19,20,20,21,21,21,22,23,23,23,22,19,19,18},
{24,25,25,26,26,27,27,27,28,28,28,29,29,25,24,24},
{24,25,26,27,27,27,26,26,27,28,28,28,29,29,24,24},
{30,31,32,32,32,31,31,33,33,33,12,12,25,25,30,30},
{30,31,32,32,33,33,33,34,34,34,34,35,35,35,35,35}};
int cut(int *a,int mid,int radius){
 int best=mid;double cost=1e10;
 for(int i=mid-radius;i<=mid+radius;i++){
 double v=a[i]*4+a[i-1]+a[i+1]+abs(i-mid)*.04;
 if(v<cost)best=i,cost=v;
 }return best;
}
int main(int argc,char**argv){
if(!strcmp(argv[2],"jade"))threshold=170;src=CGImageSourceCreateImageAtIndex(CGImageSourceCreateWithURL(url(argv[1]),NULL),0,0);
int W=CGImageGetWidth(src),H=CGImageGetHeight(src),hero=!strcmp(argv[2],"hero")||!strcmp(argv[2],"azure"),fx=!strcmp(argv[2],"magic");
CGContextRef orig=ctx(W,H);CGContextDrawImage(orig,CGRectMake(0,0,W,H),src);
unsigned char *buf=CGBitmapContextGetData(orig);int v[2000]={0};
for(int i=0;i<W*H;i++)if(buf[4*i]<170||buf[4*i+1]<170)v[i/W]++;
Y[6]=H;for(int i=1;i<6;i++)Y[i]=cut(v,H*i/6,47);
for(int r=0;r<6;r++){
int hst[2000]={0};X[r][6]=W;
for(int i=W*Y[r];i<W*Y[r+1];i++)if(buf[4*i]<170||buf[4*i+1]<170)hst[i%W]++;
for(int i=1;i<6;i++)X[r][i]=cut(hst,W*i/6,48);
}
CGImageRef im[36];for(int j=0;j<36;j++)im[j]=get(j,0);
int rows=hero?16:6,cols=hero?16:6;
CGContextRef c=ctx(cols*128,rows*128);CGContextSetInterpolationQuality(c,kCGInterpolationHigh);
for(int r=0;r<rows;r++)for(int f=0;f<cols;f++){
CGImageRef pic=im[hero?seq[r%8][f]:r*6+f];double x=CGImageGetWidth(pic),y=CGImageGetHeight(pic);
double sc=fmin(116/fmax(x,y),hero?.554:fx?(r==1?.72:r==0?.50:.57):.59);
double u=2*M_PI*f/16;
CGContextSaveGState(c);CGContextTranslateCTM(c,f*128+64,(rows-1-r)*128+((fx&&r!=3)?64:8)+(hero?(r%8==1?8*fabs(sin(u)):2*sin(u)):0));
if(hero&&r>=8)CGContextScaleCTM(c,-1,1);
if(hero)CGContextRotateCTM(c,.02*sin(u));
CGContextScaleCTM(c,sc,sc);CGContextDrawImage(c,CGRectMake(-x/2,(fx&&r!=3)?-y/2:0,x,y),pic);CGContextRestoreGState(c);}
char file[256];sprintf(file,"assets/sprites/%s.png",argv[2]);save(c,file);
CGImageRef full=CGBitmapContextCreateImage(c);
for(int i=0;i<rows*cols;i++){
sprintf(file,"assets/frames/%s/%02d-%02d.png",argv[2],1+i/cols,1+i%cols);
CGImageDestinationRef d=CGImageDestinationCreateWithURL(url(file),CFSTR("public.png"),1,NULL);CGImageDestinationAddImage(d,CGImageCreateWithImageInRect(full,CGRectMake((i%cols)*128,(i/cols)*128,128,128)),NULL);CGImageDestinationFinalize(d);CFRelease(d);}
if(hero){CGContextRef white=ctx(2048,2048);CGContextSetRGBFillColor(white,1,1,1,1);CGContextFillRect(white,CGRectMake(0,0,2048,2048));CGContextDrawImage(white,CGRectMake(0,0,2048,2048),full);sprintf(file,"assets/source/%s-16x16.png",argv[2]);save(white,file);}
}
