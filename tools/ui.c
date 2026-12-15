#include <CoreGraphics/CoreGraphics.h>
#include <ImageIO/ImageIO.h>
#include <string.h>
#include <math.h>
static CGColorSpaceRef rgb;
static CGContextRef c;
static CFURLRef url(char*s){return CFURLCreateFromFileSystemRepresentation(0,(UInt8*)s,strlen(s),0);}
static CGImageRef load(char*s){return CGImageSourceCreateImageAtIndex(CGImageSourceCreateWithURL(url(s),0),0,0);}
static void sheet(int w,int h){c=CGBitmapContextCreate(NULL,w,h,8,w*4,rgb,0x4001);CGContextSetInterpolationQuality(c,kCGInterpolationHigh);}
static void save(char*s){CGImageDestinationRef d=CGImageDestinationCreateWithURL(url(s),CFSTR("public.png"),1,0);CGImageDestinationAddImage(d,CGBitmapContextCreateImage(c),NULL);CGImageDestinationFinalize(d);CFRelease(d);CGContextRelease(c);}
static void ink(int col,double a,double w){
 double r=(col>>16)/255.,g=(col>>8&255)/255.,b=(col&255)/255.;
 CGContextSetRGBStrokeColor(c,r,g,b,a);CGContextSetRGBFillColor(c,r,g,b,a);CGContextSetLineWidth(c,w);
}
static void cell(CGImageRef im,int i,int cols,double x,double y,double size){
 CGImageRef part=CGImageCreateWithImageInRect(im,CGRectMake(i%cols*128,i/cols*128,128,128));
 CGContextDrawImage(c,CGRectMake(x-size/2,y-size/2,size,size),part);CGImageRelease(part);
}
static void line(double x,double y,double a,double b){CGContextMoveToPoint(c,x,y);CGContextAddLineToPoint(c,a,b);CGContextStrokePath(c);}
static void shine(double x,double y,double t){
 ink(0xfffbed,.97,2);
 for(int i=0;i<8;i++){double a=i*M_PI/4,d=i%2?t*.23:t;
 if(i)CGContextAddLineToPoint(c,x+cos(a)*d,y+sin(a)*d);else CGContextMoveToPoint(c,x+cos(a)*d,y+sin(a)*d);}
 CGContextClosePath(c);CGContextFillPath(c);
}
static void frame(int w,int h,int col,int base){
 ink(base,1,2);CGContextFillRect(c,CGRectMake(0,0,w,h));ink(0x182d29,1,4);CGContextStrokeRect(c,CGRectMake(2,2,w-4,h-4));
 ink(col,1,2);CGContextStrokeRect(c,CGRectMake(6,6,w-12,h-12));
 for(int i=0;i<4;i++){
  CGContextSaveGState(c);CGContextTranslateCTM(c,i&1?w:0,i&2?h:0);CGContextScaleCTM(c,i&1?-1:1,i&2?-1:1);
  ink(col,1,3);line(0,26,26,0);line(8,28,28,8);
  CGContextFillEllipseInRect(c,CGRectMake(10,10,6,6));
  CGContextRestoreGState(c);
 }
}
int main(){
 rgb=CGColorSpaceCreateDeviceRGB();
 CGImageRef im=load("assets/sprites/ink.png"),jade=load("assets/sprites/jade.png"),qi=load("assets/sprites/icon-12.png");
 sheet(768,512);for(int i=0;i<24;i++)cell(im,i,6,i%6*128+64,448-i/6*128,128);save("assets/sprites/ui_skills.png");
 sheet(512,256);for(int i=0;i<8;i++)cell(im,i+24,6,i%4*128+64,192-i/4*128,128);save("assets/sprites/ui_artifacts.png");
 sheet(1024,512);
 for(int i=0;i<8;i++)for(int j=0;j<4;j++){
  double x=i*128+64,y=448-j*128,t=i/7.;
  if(j==1)CGContextDrawImage(c,CGRectMake(x-60,y-60,120,120),qi);
  else cell(jade,30+(j==2?1:j),6,x,y,120);
  shine(x-25+53*t,y+10+15*t,sin(M_PI*t)*23);
 }save("assets/sprites/ui_resources.png");
 sheet(1024,128);for(int i=0;i<8;i++){
  cell(im,i>2?33:32,6,64+i*128,64,(i==2?104:116));
  if(i>=3){shine(64+i*128,93,30*sin((i-2)*M_PI/6));shine(34+i*128,92,11);}
 }save("assets/sprites/ui_rewards.png");
 int palette[]={0xfffdf3,0x86ce97,0x7bb9ea,0xc891e6,0xf8b168};
 sheet(640,128);for(int i=0;i<5;i++){frame(128,128,palette[i],0x274439);ink(0xf6f5e9,1,1);CGContextFillRect(c,CGRectMake(15,15,98,98));CGContextTranslateCTM(c,128,0);}save("assets/sprites/ui_rarity.png");
 int bases[]={0x24483e,0x406957,0x112f2b,0x606862};
 sheet(1024,96);for(int i=0;i<4;i++){frame(256,96,0xc0d6b8,bases[i]);CGContextTranslateCTM(c,256,0);}save("assets/sprites/ui_buttons.png");
 sheet(128,128);frame(128,128,0x77a286,0xf7f6e9);save("assets/sprites/ui_panels.png");
 int ids[]={7,22,21,19,28,24,15,35};
 sheet(1024,128);for(int i=0;i<8;i++)cell(im,ids[i],6,i*128+64,64,128);save("assets/sprites/ui_status.png");
}
