#include <CoreGraphics/CoreGraphics.h>
#include <ImageIO/ImageIO.h>
#include <stdio.h>
#include <math.h>
#define B 0x4001
CGContextRef ctx(int w,int h){return CGBitmapContextCreate(NULL,w,h,8,w*4,CGColorSpaceCreateDeviceRGB(),B);}
CFURLRef url(char *s){return CFURLCreateFromFileSystemRepresentation(0,(UInt8*)s,strlen(s),0);}
void save(CGContextRef c,char *s){CGImageDestinationRef d=CGImageDestinationCreateWithURL(url(s),CFSTR("public.png"),1,0);CGImageDestinationAddImage(d,CGBitmapContextCreateImage(c),NULL);CGImageDestinationFinalize(d);}
static CGContextRef c;
static void ink(int col,double a,double w){
 double r=(col>>16)/255.,g=(col>>8&255)/255.,b=(col&255)/255.;
 CGContextSetRGBStrokeColor(c,r,g,b,a);CGContextSetRGBFillColor(c,r,g,b,a);CGContextSetLineWidth(c,w);
}
static void ring(double r){CGContextStrokeEllipseInRect(c,CGRectMake(-r,-r,2*r,2*r));}
static void line(double x,double y,double X,double Y){CGContextMoveToPoint(c,x,y);CGContextAddLineToPoint(c,X,Y);CGContextStrokePath(c);}
static void star(double x,double y,double r){
 for(int i=0;i<8;i++){double a=i*M_PI/4,d=i%2?r*.25:r;
 if(i)CGContextAddLineToPoint(c,x+d*cos(a),y+d*sin(a));else CGContextMoveToPoint(c,x+d*cos(a),y+d*sin(a));}
 CGContextClosePath(c);CGContextFillPath(c);
}
static void frame(int row,double t){
 int dark=0x183b39,light=0xfff6bb,red=0xd53522,teal=0x37efd6;
 double k=sin(.2+2.72*t);
 if(row==6){ink(light,k,1);star(14+20*t,22,19*k);star(-27,5,9*k);return;}
 if(row==5){for(int i=-1;i<=1;i++){
 double x=i*26,y=62*t-29-abs(i)*14;
 for(int j=0;j<2;j++){ink(j?0x99ff99:dark,k,j?5:9);line(x-7,y,x+7,y);line(x,y-7,x,y+7);}
 }return;}
 if(row==2){
 for(int j=0;j<3;j++){ink(j==0?dark:j==1?0xffad29:light,.95,13-5*j);
 CGPoint pts[]={{16,49},{-13,2},{11,4},{-17,-43}};
 CGContextAddLines(c,pts,4);CGContextStrokePath(c);}
 }
 if(row==3||row==7){
 double r=row==3?43+3*k:23+t*30;
 ink(0x098b83,.13,1);CGContextFillEllipseInRect(c,CGRectMake(-r,-r,2*r,2*r));
 ink(dark,.88,5);ring(r);ink(teal,1,2.6);ring(r);
 if(row==7){ink(light,k,1);star(0,0,38*k);return;}
 CGContextRotateCTM(c,.78*t);
 for(int i=0;i<6;i++){ink(light,.96,3);line(0,r,11,r-9);line(0,r,-11,r-9);CGContextRotateCTM(c,M_PI/3);}
 return;
 }
 if(row==0){
 ink(red,.13+.14*t,1);CGContextFillEllipseInRect(c,CGRectMake(-52,-52,104,104));
 ink(0x641d1a,.95,5);ring(52);ink(0xff843e,1,2);ring(52);
 ink(red,1,4);ring(48-39*t);
 ink(0x751428,1,10);line(0,17,0,-4);line(0,-16,0,-16.5);
 ink(light,1,5);line(0,17,0,-4);line(0,-16,0,-16.5);return;
 }
 int col=row==1?0xff5c26:row==4?teal:0xffce53;
 double r=9+44*sqrt(t);
 ink(row==1?0x761f13:dark,k,5);ring(r);ink(col,k,2);ring(r);
 CGContextRotateCTM(c,t*.39);
 for(int i=0;i<12;i++){
 ink(i%2?light:col,k,3);
 if(row==4)star(0,r,4+4*k);else line(0,r-13*k,0,r+6);
 CGContextRotateCTM(c,M_PI/6);}
}
int main(){
 c=ctx(1024,1024);CGContextSetLineCap(c,kCGLineCapRound);
 for(int i=0;i<64;i++){
 CGContextSaveGState(c);CGContextTranslateCTM(c,64+128*(i%8),960-128*(i/8));
 frame(i/8,(i%8)/7.);CGContextRestoreGState(c);}
 save(c,"assets/sprites/seals.png");
}
