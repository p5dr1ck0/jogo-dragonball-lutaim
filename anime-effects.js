// Illustrated cel-shaded effects, with animation controlled by gameplay time.
const animeEffectsImage=new Image();animeEffectsImage.src='assets/anime-effects.png';
function effectTexture(c,index,x,y,w,h){if(!animeEffectsImage.complete||!animeEffectsImage.naturalWidth)return false;const r=EFFECT_FRAMES[index];c.drawImage(animeEffectsImage,r.x,r.y,r.w,r.h,x,y,w,h);return true}
function effectHue(hex){const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255),max=Math.max(...rgb),min=Math.min(...rgb),delta=max-min;if(delta<.04)return 195;let hue=max===rgb[0]?(rgb[1]-rgb[2])/delta:max===rgb[1]?2+(rgb[2]-rgb[0])/delta:4+(rgb[0]-rgb[1])/delta;return (hue*60+360)%360}
function textureBeam(c,index,length,thickness){
 if(!animeEffectsImage.complete||!animeEffectsImage.naturalWidth)return false;const r=EFFECT_FRAMES[index];
 c.drawImage(animeEffectsImage,r.x+r.w*.22,r.y,r.w*.37,r.h,12,-thickness*.5,Math.max(8,length-80),thickness);
 c.drawImage(animeEffectsImage,r.x+r.w*.6,r.y,r.w*.4,r.h,Math.max(12,length-85),-thickness*.6,100,thickness*1.2);return true;
}
function drawTechniqueCharge(c,f){
 const action=f.pendingTechnique;if(!action||!animeEffectsImage.complete||!animeEffectsImage.naturalWidth)return;
 const m=action.move;if(['rush','sword','timeskip','teleport','guard','dodge','flight','grapple','volley'].includes(m.type))return;
 const progress=Math.max(0,Math.min(1,1-action.remaining/action.total)),big=!!m.big,diameter=(big?32+progress*58:14+progress*28)*f.size;
 const x=f.x+f.dir*(big?6:37)*f.size,y=Math.max(95,f.y-(big?240:126)*f.size);
 c.save();c.translate(x,y);c.rotate(t*1.2);c.filter='hue-rotate('+(effectHue(m.color)-195)+'deg)';effectTexture(c,0,-diameter/2,-diameter/2,diameter,diameter);c.restore();
 c.save();c.strokeStyle=m.color+'aa';c.lineWidth=1;for(let i=0;i<7;i++){const a=t*2+i*Math.PI*2/7,r=30+(1-progress)*40;c.beginPath();c.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);c.lineTo(x+Math.cos(a)*(r-8),y+Math.sin(a)*(r-8));c.stroke()}c.restore();
}
function drawAnimePowerEffect(c,f){
 if(!animeEffectsImage.complete||!animeEffectsImage.naturalWidth)return false;
 const age=Math.max(0,1-f.life/(f.max||.7)),envelope=Math.min(1,age/.12)*Math.min(1,f.life/.18);
 if(['beam','warpbeam'].includes(f.type)){
 const origin=f.x+f.dir*30,length=Math.max(100,Math.min(1100,f.target?Math.abs(f.target.x-origin)+75:1000));
 const thickness=(f.effect==='needle'?10:f.effect==='spiral'?27:f.effect==='heavy'?64:43)*Math.max(.08,envelope);
 const index=f.effect==='spiral'?5:/Final Flash|Kikoho|Masenko|Dodonpa|Galick Cannon/.test(f.name)?2:1;
 c.save();c.shadowBlur=0;c.translate(origin,f.y);c.scale(f.dir,1);if(index===1)c.filter='hue-rotate('+(effectHue(f.color)-195)+'deg)';textureBeam(c,index,length,thickness);c.filter='none';effectTexture(c,index===2?7:0,-22,-thickness*.65,46,thickness*1.3);c.restore();return true;
 }
 if(f.type==='sword'){const x=f.actor?f.actor.x:f.x,y=f.actor?f.actor.y-120*f.actor.size:f.y;c.save();c.translate(x+f.dir*32,y);c.scale(f.dir,1);c.rotate(-.7+age*1.4);c.globalAlpha*=Math.sin(Math.PI*age);effectTexture(c,6,-20,-75,130,145);c.restore();return true}
 if(f.type==='flash'||f.type==='erase'){c.save();c.globalAlpha*=.25;c.fillStyle='#fff7ce';c.fillRect(0,0,1100,600);c.restore();effectTexture(c,7,f.x-100,f.y-100,200,200);return true}
 if(f.type==='nova'){const size=70+age*260;c.save();c.globalAlpha*=1-age;effectTexture(c,7,f.x-size/2,f.y-size/2,size,size);c.restore();return true}
 if(['heal','rewind','boost','guard','absorb'].includes(f.type)){c.save();c.translate(f.x,f.y);c.filter='hue-rotate('+(effectHue(f.color)-195)+'deg)';const size=70+Math.sin(age*Math.PI)*35;effectTexture(c,0,-size/2,-size/2,size,size);c.restore();return true}
 return false;
}
function drawAnimeProjectile(c,s){
 if(!animeEffectsImage.complete||!animeEffectsImage.naturalWidth||['ghost','summon'].includes(s.kind))return false;
 c.save();c.translate(s.x,s.y);c.scale(s.dir,1);
 if(s.kind==='disc'||s.kind==='ring'){c.rotate(Math.sin(t*11)*.1);effectTexture(c,4,-35,-17,70,34)}
 else{const purple=effectHue(s.color)>250&&effectHue(s.color)<340,index=purple?3:0,size=s.big?82:31;c.filter='hue-rotate('+(effectHue(s.color)-(purple?295:195))+'deg)';if(!s.big){c.globalAlpha=.35;effectTexture(c,index,-size*1.6,-size*.3,size*1.8,size*.6);c.globalAlpha=1}effectTexture(c,index,-size/2,-size/2,size,size)}
 c.restore();return true;
}
function drawAnimeImpact(c,f){if(!animeEffectsImage.complete||!animeEffectsImage.naturalWidth)return false;const progress=1-f.life/f.max,size=55+progress*65;c.save();c.rotate(progress*.4);effectTexture(c,7,-size/2,-size/2,size,size);c.restore();return true}
