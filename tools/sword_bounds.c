#include <CoreGraphics/CoreGraphics.h>
#include <ImageIO/ImageIO.h>
#include <stdio.h>
#include <string.h>
int main(int argc,char**argv){for(int a=1;a<argc;a++){
CFURLRef url=CFURLCreateFromFileSystemRepresentation(NULL,(UInt8*)argv[a],strlen(argv[a]),false);
CGImageSourceRef src=CGImageSourceCreateWithURL(url,NULL);
CGImageRef im=CGImageSourceCreateImageAtIndex(src,0,NULL);
int W=1920,H=1536;
CGContextRef c=CGBitmapContextCreate(NULL,W,H,8,W,NULL,kCGImageAlphaOnly);
CGContextDrawImage(c,CGRectMake(0,0,W,H),im);
unsigned char *p=CGBitmapContextGetData(c);
for(int i=0;i<80;i++){int top=192,bottom=0;
for(int y=0;y<192;y++){int n=0;for(int x=0;x<192;x++)n+=p[(i/10*192+y)*W+i%10*192+x]>90;
if(n>3){if(y<top)top=y;bottom=y;}}
printf("%d %d\n",top,bottom);}
CGContextRelease(c);CGImageRelease(im);CFRelease(src);CFRelease(url);}}
