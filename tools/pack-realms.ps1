# Pack existing transparent artwork only. No interpolation between poses.
param([string[]]$Sheets)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$refs=if($PSVersionTable.PSEdition -eq 'Core'){@('System.Drawing.Common','System.Drawing.Primitives','System.Runtime.InteropServices','System.Private.Windows.Core','System.Private.Windows.GdiPlus','System.Console')}else{@('System.Drawing')}
Add-Type -ReferencedAssemblies $refs -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
public static class RealmPack {
 public static void Pack(string src,string dst,bool actor){
  using(var image=new Bitmap(src))
  using(var atlas=new Bitmap(512,512))
  using(var g=Graphics.FromImage(atlas)){
   var bits=image.LockBits(new Rectangle(0,0,image.Width,image.Height),ImageLockMode.ReadOnly,PixelFormat.Format32bppArgb);
   var pixels=new byte[bits.Stride*image.Height];
   Marshal.Copy(bits.Scan0,pixels,0,pixels.Length);
   int stride=bits.Stride;
   image.UnlockBits(bits);
   Rectangle[] boxes=new Rectangle[16];
   double size=1;
   for(int i=0;i<16;i++){
    int sx=image.Width*(i%4)/4,sy=image.Height*(i/4)/4,w=image.Width/4,h=image.Height/4;
    int l=w,r=0,t=h,b=0;
    int[] rows=new int[h],cols=new int[w];
    for(int y=0;y<h;y++)for(int x=0;x<w;x++){
     if(pixels[(sy+y)*stride+(sx+x)*4+3]>(actor?100:25)){rows[y]++;cols[x]++;}
    }
    for(int y=0;y<h;y++)if(rows[y]>4){t=Math.Min(t,y);b=y;}
    for(int x=0;x<w;x++)if(cols[x]>4){l=Math.Min(l,x);r=x;}
    if(r<=l||b<=t)throw new Exception(src+" empty cell "+i);
    var rect=new Rectangle(sx+l,sy+t,r-l+1,b-t+1);
    if(!actor)rect=new Rectangle(sx,sy,w,h);
    boxes[i]=rect;
    size=Math.Min(size,Math.Min(118.0/rect.Width,(actor?106.0:118.0)/rect.Height));
   }
   // One scale per source sheet. Keep the ground baseline for every pose.
   if(actor){
    int[] heights=Array.ConvertAll(boxes,x=>x.Height);Array.Sort(heights);
    size=Math.Min(size,95.0/heights[8]);
    Console.WriteLine(System.IO.Path.GetFileName(src)+" "+heights[0]+"/"+heights[8]+"/"+heights[15]+" -> "+Math.Round(size*heights[8]));
   }
   g.InterpolationMode=InterpolationMode.HighQualityBicubic;
   g.PixelOffsetMode=PixelOffsetMode.HighQuality;
   for(int i=0;i<16;i++){
    Rectangle rect=boxes[i];
    int w=(int)Math.Round(rect.Width*size),h=(int)Math.Round(rect.Height*size);
    var target=new Rectangle(i%4*128+64-w/2,i/4*128+(actor?112-h:64-h/2),w,h);
    g.DrawImage(image,target,rect,GraphicsUnit.Pixel);
   }
   atlas.Save(dst,ImageFormat.Png);
  }
 }
}
'@
if(!$Sheets){$Sheets=(Get-ChildItem "$PSScriptRoot/../assets/source/van-*.png" | Where-Object BaseName -Match '^van-(rank[0-3][a-z]|arts[0-9]+)$').BaseName}
foreach($sheet in $Sheets){
 [RealmPack]::Pack("$PSScriptRoot/../assets/source/$sheet.png","$PSScriptRoot/../assets/sprites/$sheet.png",$sheet.StartsWith('van-rank'))
}
