param([string]$Path,[int]$Count=16,[int]$Rows=4,[string]$Out,[switch]$Grid,[switch]$Anchors)
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies @([System.Drawing.Bitmap].Assembly.Location,[System.Drawing.Rectangle].Assembly.Location,'System.Collections','System.Runtime','System.Runtime.InteropServices','System.Private.Windows.GdiPlus','System.Private.Windows.Core') -TypeDefinition @'
using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
public class SpriteBox { public int X,Y,W,H,Area; public double Anchor=0.5; }
public static class SpriteMeasure {
 public static void ComputeAnchors(string file,SpriteBox[] boxes){using(var image=new Bitmap(file)){foreach(var box in boxes){double weight=0,weightedX=0;for(int y=box.Y+(int)(box.H*.87);y<box.Y+box.H;y++)for(int x=box.X;x<box.X+box.W;x++){int alpha=image.GetPixel(x,y).A;if(alpha<64)continue;weight+=alpha;weightedX+=(x-box.X)*alpha;}if(weight>0)box.Anchor=Math.Max(.08,Math.Min(.92,weightedX/weight/box.W));}}}
 public static List<SpriteBox> Read(string file) {
 using(var image=new Bitmap(file)) {
 var rect=new Rectangle(0,0,image.Width,image.Height);
 var locked=image.LockBits(rect,ImageLockMode.ReadOnly,PixelFormat.Format32bppArgb);
 var bytes=new byte[locked.Stride*image.Height];Marshal.Copy(locked.Scan0,bytes,0,bytes.Length);image.UnlockBits(locked);
 int w=image.Width,h=image.Height;var visited=new bool[w*h];var queue=new int[w*h];var boxes=new List<SpriteBox>();
 for(int k=0;k<w*h;k++) {
 if(visited[k]||bytes[(k/w)*locked.Stride+(k%w)*4+3]<16)continue;
 int head=0,tail=1;queue[0]=k;visited[k]=true;int left=k%w,right=left,top=k/w,bottom=top;
 while(head<tail){int at=queue[head++],x=at%w,y=at/w;left=Math.Min(left,x);right=Math.Max(right,x);top=Math.Min(top,y);bottom=Math.Max(bottom,y);
 for(int dy=-1;dy<=1;dy++)for(int dx=-1;dx<=1;dx++) {int nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=w||ny>=h)continue;int next=ny*w+nx;if(visited[next])continue;visited[next]=true;if(bytes[ny*locked.Stride+nx*4+3]>=16)queue[tail++]=next;}
 }
 if(tail>150)boxes.Add(new SpriteBox{X=Math.Max(0,left-2),Y=Math.Max(0,top-2),W=Math.Min(w-1,right+2)-Math.Max(0,left-2)+1,H=Math.Min(h-1,bottom+2)-Math.Max(0,top-2)+1,Area=tail});
 }
 return boxes;
 }
 }
 public static List<SpriteBox> ReadGrid(string file,int columns,int rows) {
 using(var image=new Bitmap(file)) {
 var locked=image.LockBits(new Rectangle(0,0,image.Width,image.Height),ImageLockMode.ReadOnly,PixelFormat.Format32bppArgb);
 int stride=locked.Stride,w=image.Width,h=image.Height;var bytes=new byte[stride*h];Marshal.Copy(locked.Scan0,bytes,0,bytes.Length);image.UnlockBits(locked);var boxes=new List<SpriteBox>();
 for(int row=0;row<rows;row++)for(int col=0;col<columns;col++){
 int x0=col*w/columns,x1=(col+1)*w/columns,y0=row*h/rows,y1=(row+1)*h/rows,left=x1,right=x0,top=y1,bottom=y0,area=0;
 for(int y=y0;y<y1;y++)for(int x=x0;x<x1;x++)if(bytes[y*stride+x*4+3]>=16){area++;left=Math.Min(left,x);right=Math.Max(right,x);top=Math.Min(top,y);bottom=Math.Max(bottom,y);}
 if(area>0)boxes.Add(new SpriteBox{X=left,Y=top,W=right-left+1,H=bottom-top+1,Area=area});
 }
 return boxes;
 }
 }
}
'@
$absolute=(Resolve-Path -LiteralPath $Path).Path
$imageInfo=[System.Drawing.Image]::FromFile($absolute)
$width=$imageInfo.Width; $height=$imageInfo.Height; $imageInfo.Dispose()
$boxes=if($Grid){@([SpriteMeasure]::ReadGrid($absolute,($Count/$Rows),$Rows))}else{@([SpriteMeasure]::Read($absolute) | Sort-Object Area -Descending | Select-Object -First $Count)}
if($boxes.Count -ne $Count){throw "Expected $Count sprites, got $($boxes.Count)"}
if($Anchors){[SpriteMeasure]::ComputeAnchors($absolute,[SpriteBox[]]$boxes)}
$ordered=@($boxes | Sort-Object @{Expression={[Math]::Floor(($_.Y+$_.H/2)/($height/$Rows))}},X)
$result=@{width=$width;height=$height;frames=@($ordered | ForEach-Object {@{x=$_.X;y=$_.Y;w=$_.W;h=$_.H;area=$_.Area;anchor=$_.Anchor}})}
$json=$result | ConvertTo-Json -Depth 5
if($Out){Set-Content -LiteralPath $Out -Value $json -Encoding UTF8}else{$json}

