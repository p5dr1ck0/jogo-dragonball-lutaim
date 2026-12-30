let battleFX=[],shake=0,combo=0,comboLife=0;
function drawHudPortrait(id,f){const canvas=document.querySelector('#'+id);if(canvas.dataset.name===f.data[0])return;canvas.dataset.name=f.data[0];const c=canvas.getContext('2d');c.clearRect(0,0,80,80);const g=c.createLinearGradient(0,0,80,80);g.addColorStop(0,f.data[1]);g.addColorStop(1,'#131c32');c.fillStyle=g;c.fillRect(0,0,80,80);if(typeof illustratedFrame==='function'&&illustratedFrame(f,true)?.guest&&drawIllustratedPortrait(c,{...f,dir:id==='portrait-enemy'?-1:1}))return;if(typeof drawGuestFighter==='function'&&GUEST_STYLES[f.data[0]]){c.save();c.beginPath();c.rect(0,0,80,80);c.clip();drawGuestFighter(c,{...f,preview:true,x:40,y:265,size:1,dir:id==='portrait-enemy'?-1:1},1.22);c.restore();return}if(drawIllustratedPortrait(c,{...f,dir:id==='portrait-enemy'?-1:1}))return;c.save();c.beginPath();c.rect(0,0,80,80);c.clip();const portrait={...f,preview:true,visualPose:null,armPose:null,animeArms:null,x:40,y:189,size:1,flash:0,charge:false,punch:0,hurt:0,vx:0,dir:id==='portrait-enemy'?-1:1};drawF(c,portrait,.92);c.restore()}
async function fullArena(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.querySelector('.arena').requestFullscreen()}catch{document.querySelector('.arena').classList.toggle('expanded')}}
function polygon(c,points,fill,stroke){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke()}}
// Render the detailed environment once so combat keeps its full frame budget.
let arenaBackdrop;
function drawArena(c){
 if(!arenaBackdrop){
  arenaBackdrop=document.createElement('canvas');arenaBackdrop.width=1100;arenaBackdrop.height=600;
  if(typeof selectedMap!=='undefined'&&selectedMap>0)paintLandscape(arenaBackdrop.getContext('2d'),selectedMap);else paintArena(arenaBackdrop.getContext('2d'));
 }
 c.drawImage(arenaBackdrop,0,0);
}
function paintArena(c){
 let seed=74219;
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const gradient=(x,y,x2,y2,stops)=>{const g=c.createLinearGradient(x,y,x2,y2);stops.forEach(([at,color])=>g.addColorStop(at,color));return g};
 c.fillStyle=gradient(0,0,0,600,[[0,'#253b44'],[.48,'#779399'],[1,'#272b29']]);c.fillRect(0,0,1100,600);
 // Distant daylight and receding rock walls seen through the cavern mouth.
 const daylight=c.createRadialGradient(690,180,10,690,180,460);daylight.addColorStop(0,'#d2e2d8');daylight.addColorStop(.45,'#8faeac');daylight.addColorStop(1,'#354b54');c.fillStyle=daylight;c.fillRect(0,0,1100,410);
 for(let layer=0;layer<4;layer++){
  const points=[[0,390]];
  for(let x=0;x<=1150;x+=45)points.push([x,235+layer*31+Math.sin(x*.009+layer*2)*30+random()*35]);
  points.push([1100,420]);polygon(c,points,['#718b8e','#5c7578','#465d60','#35494c'][layer]);
 }
 c.fillStyle=gradient(0,330,0,600,[[0,'#66706a'],[.18,'#555a50'],[1,'#292e2b']]);c.fillRect(0,360,1100,240);
 // Irregular limestone blocks: lit upper edges and dark mineral seams.
 function rock(points,light,dark){
  const ys=points.map(p=>p[1]);
  polygon(c,points,gradient(0,Math.min(...ys),180,Math.max(...ys),[[0,light],[1,dark]]));
  c.beginPath();points.slice(0,3).forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle='rgba(188,191,164,.16)';c.lineWidth=1.3;c.stroke();
 }
 for(let row=0;row<5;row++)for(let col=0;col<10;col++){
  const x=col*130-70+(row%2)*55,y=row*48-42;
  const edge=105+Math.abs(x-600)*.17;
  if(y>edge)continue;
  rock([[x,y],[x+65,y-13-random()*18],[x+136,y+4],[x+116,y+50+random()*25],[x+48,y+65],[x-13,y+38]],['#55594d','#4b5148','#626354'][row%3],'#202a28');
 }
 for(const side of [-1,1]){
  c.save();if(side===1){c.translate(1100,0);c.scale(-1,1)}
  for(let row=0;row<7;row++){
   const y=row*59-30,w=170-row*12+random()*37;
   rock([[-25,y],[w*.6,y-18],[w,y+13],[w-18,y+62],[w*.4,y+84],[-25,y+65]],row%2?'#545b50':'#63685a','#202c2b');
   rock([[0,y+22],[w*.4,y+11],[w*.62,y+61],[w*.33,y+93],[0,y+82]],'#3e4941','#182423');
  }
  c.restore();
 }
 // Fine mineral flecks follow perspective and stay fixed between frames.
 for(let i=0;i<12500;i++){
  const x=random()*1100,y=random()*600;
  const floor=y>370,scale=floor?.4+(y-370)/180:.6;
  c.fillStyle=random()>.5?'rgba(211,210,178,.055)':'rgba(5,14,13,.09)';c.fillRect(x,y,scale*(.5+random()*2.4),scale*.7);
 }
 // Broken stone slabs and hairline fissures in the fighting surface.
 for(let i=0;i<48;i++){
  let x=random()*1100,y=382+random()*218;const scale=(y-340)/220;
  c.beginPath();c.moveTo(x,y);
  for(let j=0;j<4;j++){x+=(random()-.45)*75*scale;y+=random()*12*scale;c.lineTo(x,y)}
  c.strokeStyle='rgba(13,23,22,.36)';c.lineWidth=.5+scale;c.stroke();
  c.save();c.translate(0,1.2);c.strokeStyle='rgba(184,187,157,.12)';c.lineWidth=.6;c.stroke();c.restore();
 }
 for(let i=0;i<85;i++){
  const x=random()*1100,y=365+random()*235,s=(y-330)/50;
  c.fillStyle='rgba(7,18,17,.22)';c.beginPath();c.ellipse(x+2,y+2,s*2.5,s*.7,0,0,Math.PI*2);c.fill();
  rock([[x-s*2,y],[x-s,y-s],[x+s,y-s*.7],[x+s*2,y],[x,y+s*.5]],'#858778','#3b443d');
 }
 // Broad soft light connects the cave entrance to the ground.
 c.save();c.globalCompositeOperation='screen';
 c.fillStyle=gradient(720,110,410,600,[[0,'rgba(218,229,206,.12)'],[1,'rgba(218,229,206,0)']]);
 polygon(c,[[600,120],[760,155],[590,600],[160,600]],c.fillStyle);c.restore();
 const shade=c.createRadialGradient(560,320,150,550,300,650);shade.addColorStop(0,'rgba(5,15,18,0)');shade.addColorStop(1,'rgba(3,12,15,.65)');c.fillStyle=shade;c.fillRect(0,0,1100,600);
}

function impact(target,damage){
 shake=Math.min(13,damage*.35);battleFX.push({type:'impact',x:target.x,y:target.y-115*target.size,life:.3,max:.3});battleFX.push({type:'number',x:target.x,y:target.y-215*target.size,life:.8,max:.8,text:Math.ceil(target.block||target.shield>0?damage*.18:damage)});
 if(target===e){combo=comboLife>0?combo+1:1;comboLife=1.7}else comboLife=0;
}
function tickBattle(dt){shake=Math.max(0,shake-dt*45);comboLife=Math.max(0,comboLife-dt);battleFX.forEach(f=>f.life-=dt);battleFX=battleFX.filter(f=>f.life>0)}
function drawBattle(c){
 for(const f of battleFX){c.save();c.translate(f.x,f.y);let a=f.life/f.max;c.globalAlpha=Math.min(1,a*3);
 if(f.type==='impact'&&typeof drawAnimeImpact==='function'&&drawAnimeImpact(c,f)){}else if(f.type==='impact'){c.rotate((1-a)*.6);let points=[];for(let i=0;i<24;i++){const r=(i%2?12:46)*(1.3-a*.5);points.push([Math.cos(i*Math.PI/12)*r,Math.sin(i*Math.PI/12)*r])}polygon(c,points,'#ffe76f');c.scale(.55,.55);polygon(c,points,'#fffef1');c.strokeStyle='#fff9be';c.lineWidth=3;for(let i=0;i<8;i++){let angle=i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(angle)*65,Math.sin(angle)*65);c.lineTo(Math.cos(angle)*105,Math.sin(angle)*105);c.stroke()}}
 else{c.translate(0,-(1-a)*45);c.font='italic 900 25px Arial';c.textAlign='center';c.lineWidth=4;c.strokeStyle='#291b29';c.strokeText(f.text,0,0);c.fillStyle='#ffeb9d';c.fillText(f.text,0,0)}c.restore()}
 if(comboLife>0&&combo>1){c.save();c.translate(65,165);c.rotate(-.08);c.font='italic 900 38px Arial';c.lineWidth=5;c.strokeStyle='#182039';c.strokeText(combo+' HITS!',0,0);c.fillStyle='#ffd86a';c.fillText(combo+' HITS!',0,0);c.restore()}
}
function drawProjectile(c,s){if(typeof drawAnimeProjectile==='function'&&drawAnimeProjectile(c,s))return;
 c.save();c.translate(s.x,s.y);c.scale(s.dir,1);c.shadowColor=s.color;c.shadowBlur=22;
 if(s.kind==='summon'){c.filter='hue-rotate(120deg)';drawF(c,{data:['Cell','#86b8ff','green'],x:0,y:35,size:1,dir:1,preview:true},.32)}
 else if(s.kind==='ghost'){c.fillStyle='#ddffff';c.beginPath();c.moveTo(-15,19);c.bezierCurveTo(-35,-32,30,-38,17,17);c.lineTo(7,12);c.lineTo(0,22);c.lineTo(-7,14);c.closePath();c.fill();c.shadowBlur=0;c.fillStyle='#223353';c.fillRect(-6,-7,4,6);c.fillRect(4,-7,4,6)}
 else if(s.kind==='disc'||s.kind==='ring'){c.strokeStyle=s.color;c.lineWidth=5;c.beginPath();c.ellipse(0,0,34,8,Math.sin(t*9)*.1,0,7);c.stroke();c.strokeStyle='#fff';c.lineWidth=2;c.stroke()}
 else{const r=s.big?40:13;c.fillStyle=s.color;polygon(c,[[-r*4,-r*.3],[-r,-r],[r,-r*.8],[r*1.4,0],[r,r*.8],[-r,r]],s.color);c.beginPath();c.arc(0,0,r,0,7);c.fill();c.fillStyle='#f4ffff';c.beginPath();c.ellipse(r*.2,0,r*.7,r*.6,0,0,7);c.fill()}
 c.restore();
}
function renderScene(){
 ctx.save();if(shake>0)ctx.translate(Math.sin(t*121)*shake,Math.cos(t*97)*shake*.6);drawArena(ctx);
 for(const f of [p,e]){
 const shadowScale=Math.max(.35,1-(465-f.y)/400);ctx.fillStyle='rgba(12,20,36,'+(shadowScale*.4)+')';ctx.beginPath();ctx.ellipse(f.x,473,34*f.size*shadowScale,6*f.size*shadowScale,0,0,7);ctx.fill();
 if(Math.abs(f.vx||0)>40||f.punch>0){for(let i=3;i>0;i--){ctx.save();ctx.globalAlpha=.055*(4-i);ctx.translate(-f.dir*i*12,0);drawF(ctx,f);ctx.restore()}ctx.strokeStyle='#e6f3ff55';ctx.lineWidth=2;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(f.x-f.dir*60,f.y-25-i*18);ctx.lineTo(f.x-f.dir*(90+i*11),f.y-25-i*18);ctx.stroke()}}
 drawF(ctx,f);if(typeof drawTechniqueCharge==='function')drawTechniqueCharge(ctx,f);
 }
 for(const s of shots)drawProjectile(ctx,s);for(const s of sparks){ctx.fillStyle='#ffe5a0';ctx.globalAlpha=Math.min(1,s.life*4);ctx.fillRect(s.x,s.y,5,2)}ctx.globalAlpha=1;drawPowers(ctx);drawBattle(ctx);ctx.restore();
}
