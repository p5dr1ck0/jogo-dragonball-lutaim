// Generated, transparent anime illustrations. Manifest embeds source rectangles so file:// works without fetch.
const illustratedSheets=new Map();
let illustrationRefresh;
function refreshIllustrations(){clearTimeout(illustrationRefresh);illustrationRefresh=setTimeout(()=>{if(typeof cards!=='function')return;for(const id of ['portrait-player','portrait-enemy']){const el=document.getElementById(id);if(el)delete el.dataset.name}cards();hud()},40)}
function loadIllustrationSheet(key,src){const picture=new Image();picture.onload=refreshIllustrations;picture.onerror=()=>console.warn('Não foi possível carregar a arte:',src);picture.src=src;illustratedSheets.set(key,picture)}
function illustratedFrame(f,portrait=false){
 // Reference-based guest sprites share the same combat and portrait renderer.
 if(typeof REFERENCE_GUEST_NAMES!=='undefined'){
  const guest=REFERENCE_GUEST_NAMES.indexOf(f.data[0]),image=illustratedSheets.get('reference-guests');
  if(guest>=0&&image?.complete&&image.naturalWidth){
   const weight=!portrait&&!f.preview?meleeExtension(f):0,pose=weight>.01?(f.meleeType==='kick'?2:1):0;
   return {image,rect:REFERENCE_GUEST_FRAMES[pose*3+guest],goku:false,guest:true,pose,physical:pose>0,poseWeight:weight};
  }
 }
 const index=ART_NAMES.indexOf(f.data[0]);if(index<0)return null;
 const extension=!portrait&&!f.preview&&(f.meleeAction||!['sword','dragon','grapple','drain','propel'].includes(f.activeMoveType))?meleeExtension(f):0;
 if(f.data[0]==='Goku'&&!portrait){const image=illustratedSheets.get('goku');if(image?.complete&&image.naturalWidth){let pose=0;if(!f.preview){if(f.hurt>0)pose=7;else if(f.block)pose=4;else if(f.charge||f.pendingTechnique)pose=5;else if(f.cast>0)pose=3;else if(extension>.01)pose=(f.meleeType==='kick'||(!f.meleeType&&f.combo%3===0))?2:1;else if(f.flying||f.dashTime>0||f.rushAction||Math.abs(f.vx||0)>90)pose=6}return {image,rect:GOKU_FRAMES[pose],goku:true,pose,physical:pose===1||pose===2,poseWeight:extension}}}
 if(extension>.01&&typeof MELEE_FRAMES!=='undefined'){const sourceIndex=f.data[0]==='Trunks do Futuro Super Saiyajin Rage'?index-1:index;const sheet=Math.floor(sourceIndex/16),image=illustratedSheets.get('melee-'+sheet),kick=f.meleeType==='kick'||(!f.meleeType&&f.combo%3===0),rect=MELEE_FRAMES[sheet]?.[(sourceIndex%16)*2+(kick?1:0)];if(image?.complete&&image.naturalWidth&&rect)return {image,rect,goku:false,pose:0,physical:true,poseWeight:extension}}
 if(f.data[0]==='Pan'){const image=illustratedSheets.get('pan');if(image?.complete&&image.naturalWidth)return {image,rect:PAN_FRAME,goku:false,pose:0}}
 if(/^Trunks do Futuro/.test(f.data[0])){const image=illustratedSheets.get('trunks');if(image?.complete&&image.naturalWidth){const at=/Rage/.test(f.data[0])?3:/Saiyajin 2/.test(f.data[0])?2:/Saiyajin/.test(f.data[0])?1:0;return {image,rect:TRUNKS_FRAMES[at],goku:false,trunks:true,pose:0}}}
 const sheet=Math.floor(index/16),image=illustratedSheets.get(sheet),rect=ART_FRAMES[sheet]?.[index%16];return image?.complete&&image.naturalWidth&&rect?{image,rect,goku:false,pose:0}:null;
}
function drawIllustratedFighter(c,f,scale=1){
 const art=illustratedFrame(f);if(!art)return false;
 const {image,rect,goku,pose,trunks,physical,poseWeight}=art,s=scale*(f.size||1),referenceHeight=goku?GOKU_FRAMES[0].h:rect.h,factor=210/referenceHeight;
 const w=rect.w*factor,h=rect.h*factor,anchor=goku?[.5,.36,.3,.5,.5,.5,.52,.5][pose]:physical?(rect.anchor??.4):.5;
 const active=!f.preview,air=active&&(f.flying||f.y<464),attack=active&&f.punch>0;
 c.save();c.translate(f.x,f.y);c.scale(s*f.dir,s);
 const aura=({gold:'#ffde5c',silver:'#d4f1ff',blue:'#37d1ff',red:'#ff6357',green:'#a0ed65',purple:'#b675f0',pink:'#ff93d3'})[f.data[2]]||'#a9dcff';
 if(active&&(f.charge||/Super Saiyajin|Instinto|Beast|Ultra Ego/.test(f.data[0]))){c.save();const gradient=c.createRadialGradient(0,-100,20,0,-100,150);gradient.addColorStop(0,aura+'44');gradient.addColorStop(1,aura+'00');c.fillStyle=gradient;c.fillRect(-150,-260,300,290);c.strokeStyle=aura+(f.charge?'bb':'44');c.lineWidth=2;c.beginPath();for(let i=0;i<22;i++){const a=Math.PI+i*Math.PI/21,rr=1+Math.sin(t*12+i*5)*.07;const x=Math.cos(a)*62*rr,y=-80+Math.sin(a)*166*rr;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.restore()}
 if(active){if(!goku){const lean=f.motionLean||0;c.translate(attack?4:0,air?Math.sin(t*4)*2:0);c.transform(1,0,-lean,1,0,0)}c.scale(1,1+Math.sin(t*4)*.002)}
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';if(f.flash>0)c.filter='brightness(1.8)';
 if(/^Trunks do Futuro/.test(f.data[0])&&!trunks&&!physical)drawFutureSword(c,f,w,h,true);
 if(physical&&poseWeight<.999){const base=illustratedFrame({...f,preview:true},false);if(base){const br=base.rect,bh=210,bw=br.w/br.h*bh;c.save();c.globalAlpha*=1-poseWeight;c.drawImage(base.image,br.x,br.y,br.w,br.h,-bw*.5,-bh,bw,bh);c.restore()}c.save();c.globalAlpha*=poseWeight;c.drawImage(image,rect.x,rect.y,rect.w,rect.h,-w*anchor,-h,w,h);c.restore()}else c.drawImage(image,rect.x,rect.y,rect.w,rect.h,-w*anchor,-h,w,h);
 if(/^Trunks do Futuro/.test(f.data[0])&&!trunks)drawFutureSword(c,f,w,h,false);
 if(trunks&&f.swordSwing>0){c.save();c.translate(w*.2,-h*.5);c.shadowColor='#7fe7ff';c.shadowBlur=18;c.strokeStyle='#d7fbff';c.lineWidth=4;c.beginPath();c.arc(0,0,75,-2.8,1-f.swordSwing*4);c.stroke();c.restore()}
 c.restore();return true;
}
function drawFutureSword(c,f,w,h,back){
 c.save();
 if(back){c.translate(-w*.16,-h*.53);c.rotate(-.45);c.fillStyle='#324b77';c.strokeStyle='#15233c';c.lineWidth=2;c.fillRect(-5,-58,10,100);c.strokeRect(-5,-58,10,100);c.fillStyle='#c5b38a';c.fillRect(-6,-58,12,7);c.restore();return}
 const swinging=(f.swordSwing||0)>0,progress=swinging?1-f.swordSwing/.5:0;
 c.translate(w*.29,-h*.47);c.rotate(swinging?-1.6+progress*2.9:.4);
 c.fillStyle='#6c4232';c.strokeStyle='#181e2a';c.lineWidth=1.2;c.fillRect(-3,2,6,18);c.strokeRect(-3,2,6,18);c.strokeStyle='#c5a16f';for(let i=0;i<4;i++){c.beginPath();c.moveTo(-3,5+i*4);c.lineTo(3,7+i*4);c.stroke()}
 c.fillStyle='#e3c572';c.fillRect(-12,-3,24,5);c.strokeStyle='#604e32';c.strokeRect(-12,-3,24,5);
 c.beginPath();c.moveTo(-5,-5);c.lineTo(-5,-69);c.lineTo(0,-83);c.lineTo(6,-69);c.lineTo(5,-5);c.closePath();c.fillStyle='#d6e9f6';c.fill();c.strokeStyle='#5d758e';c.stroke();c.beginPath();c.moveTo(0,-7);c.lineTo(0,-79);c.lineTo(5,-68);c.lineTo(4,-7);c.closePath();c.fillStyle='#94b2ca';c.fill();
 if(swinging){c.shadowColor='#8feaff';c.shadowBlur=15;c.strokeStyle='#ddfcff';c.lineWidth=4;c.beginPath();c.arc(0,0,77,-2.8,-.3);c.stroke()}
 c.restore();
}
function drawIllustratedPortrait(c,f){const art=illustratedFrame(f,true);if(!art)return false;const {rect,image}=art;
 // Head-and-shoulder crop, separate from the full-body battle sprite.
 const cropH=Math.min(rect.w,rect.h*(f.data[0]==='Pan'?.53:.41)),cropW=Math.min(rect.w,cropH),sx=Math.max(rect.x,rect.x+rect.w*(art.trunks?.35:.5)-cropW*.5);
 c.save();if(f.dir<0){c.translate(80,0);c.scale(-1,1)}c.drawImage(image,sx,rect.y,cropW,cropH,0,0,80,80);c.restore();return true;
}
for(let i=0;i<ART_FRAMES.length;i++)loadIllustrationSheet(i,'assets/characters-'+i+'.png');
loadIllustrationSheet('goku','assets/goku-poses.png');
loadIllustrationSheet('pan','assets/pan-child.png');
loadIllustrationSheet('trunks','assets/trunks-sword.png');

for(let i=0;i<7;i++)loadIllustrationSheet('melee-'+i,'assets/melee-'+i+'.png');

loadIllustrationSheet('reference-guests','assets/reference-guests.png');
