// Character-specific techniques, with form restrictions in techniques.js.
const techniqueCache=new Map();
function powersFor(name){if(!techniqueCache.has(name)){const seen=new Set();techniqueCache.set(name,characterTechniques(name).filter(m=>!seen.has(m.id)&&seen.add(m.id)))}return techniqueCache.get(name)}
let powerFX=[],powerCD=0,powerPage=0;
function canFly(name){return !/^(Mr\. Satan|Mestre Kame|Chi-Chi|Naruto|Luffy|Saitama|Sonic)$/.test(name)}
function toggleFlight(){if(!playing||!canFly(p.data[0]))return;p.flying=!p.flying;p.vy=0;if(p.flying)p.takeoff=.3;updateFlightButton()}
function updateFlightButton(){const dash=document.querySelector('#dash');if(dash){dash.disabled=!playing||p.stunned>0||p.cd>.2||!!p.pendingTechnique||(p.dashCooldown||0)>0;dash.textContent=(p.dashCooldown||0)>0?Math.ceil(p.dashCooldown)+'s':'AVANÇO'}const b=document.querySelector('#fly');b.disabled=!playing||!canFly(p.data[0]);b.textContent=p.flying?'POUSAR':'VOAR';b.title=canFly(p.data[0])?'Use ↑ e ↓ para subir e descer':'Este personagem luta no chão'}
function moveReady(f,m){return f.ki>=m.cost&&(f.moveCooldowns?.[m.id]||0)<=0&&f.hp>(m.healthCost||0)}
function castPower(index){if(!playing||powerCD>0||p.cd>0||p.stunned>0)return false;const m=powersFor(p.data[0])[index];if(!m||!moveReady(p,m))return false;activateTechnique(p,e,m);powerCD=.65;return true}
function castEnemyPower(){if(e.cd>0||e.stunned>0)return false;const choices=powersFor(e.data[0]).filter(m=>moveReady(e,m)&&!(m.type==='heal'&&e.hp>65)&&m.type!=='flight');if(!choices.length)return false;const m=choices[Math.floor(Math.random()*choices.length)];activateTechnique(e,p,m);return true}
function activateTechnique(f,target,m){
 const wait=techniqueWindup(m);f.moveCooldowns??={};f.moveCooldowns[m.id]=m.cooldown;f.ki-=m.cost;f.hp-=m.healthCost||0;f.cd=wait+.3;f.charge=false;f.activeMoveType=m.type;f.pendingTechnique={move:m,target,remaining:wait,total:wait};
}
function releaseTechnique(f,target,m){
 f.cast=.5;f.cd=Math.max(f.cd,.3);f.activeMoveType=m.type;
 if(/Espada|Lâmina|Foice/.test(m.name))f.swordSwing=.5;
 document.querySelector('#status').textContent=f.data[0].toUpperCase()+' • '+m.name.toUpperCase();beep(500);
 let y=f.y-125*f.size;const duration=m.duration||3;
 function strike(d){hit(target,d)}
 function teleport(){f.x=Math.max(45,Math.min(1055,target.x-target.dir*65));f.y=target.y;f.dir=f.x<target.x?1:-1}
 function beam(){if(target.absorb>0){target.ki=Math.min(100,target.ki+m.damage);target.hp=Math.min(100,target.hp+5);return}if(Math.abs(y-(target.y-110*target.size))<75&&(target.x-f.x)*f.dir>0)strike(m.damage)}
 if(m.type==='heal'||m.type==='rewind'){f.hp=Math.min(100,f.hp+(m.type==='rewind'?40:30))}
 else if(['flash','bind','seal','stone','candy'].includes(m.type)){target.stunned=duration;target.statusType=m.type;target.cd=Math.max(target.cd,duration);if(target===e)ai=duration}
 else if(m.type==='guard'){f.shield=duration}
 else if(m.type==='dodge'){f.dodge=duration}
 else if(m.type==='absorb'){f.absorb=duration}
 else if(m.type==='boost'){f.powerBoost=duration}
 else if(m.type==='clone'){f.cloneTime=duration;f.dodge=duration}
 else if(m.type==='giant'){f.giantTime=duration;f.size=look(f.data[0]).size*1.25}
 else if(m.type==='flight'){if(canFly(f.data[0])){f.flying=!f.flying;f.vy=0;if(f.flying)f.takeoff=.3}}
 else if(m.type==='teleport'){teleport();f.dodge=.8}
 else if(m.type==='warpbeam'){teleport();y=f.y-125*f.size;beam()}
 else if(m.type==='timeskip'){teleport();target.stunned=.8;strike(m.damage)}
 else if(['rush','sword','dragon','grapple','volley','drain','propel'].includes(m.type)){
 if(m.type==='rush'||m.type==='volley')f.meleeType=/Chute|Kick|Joelhada/.test(m.name)?'kick':'punch';
 if(m.type==='grapple'){if(Math.abs(f.x-target.x)<260&&Math.abs(f.y-target.y)<120)strike(m.damage)}else{f.rushAction={target,damage:m.damage,type:m.type,startX:f.x,startY:f.y,elapsed:0,duration:.22};f.punch=.35}
 }
 else if(m.type==='nova'||m.type==='erase'){if(Math.abs(f.x-target.x)<(m.type==='erase'?1200:430))strike(m.damage)}
 else if(m.type==='beam'){if(m.homing)shots.push({x:f.x+f.dir*35,y,dir:f.dir,owner:f,color:m.color,damage:m.damage,kind:'homing',homing:true});else beam()}
 else{
 const count=['barrage','ghost','discs','summon'].includes(m.type)?m.type==='barrage'?6:3:1;
 for(let i=0;i<count;i++)shots.push({x:f.x+f.dir*(35+i*24),y:y+(i%2)*9,dir:f.dir,owner:f,color:m.color,damage:m.damage/count,kind:m.type==='discs'?'disc':m.type,big:!!m.big,homing:!!m.homing||['homing','ghost','ring','summon'].includes(m.type),stun:m.type==='ring'?1.2:0});
 }
 powerFX.push({type:m.type==='beam'&&m.homing?'curvebeam':m.type,effect:m.effect||(/Dodonpa|Raio da Morte/.test(m.name)?'needle':m.damage>=38?'heavy':undefined),x:f.x,y,dir:f.dir,color:m.color,life:.7,max:.7,name:m.name,actor:f,target});hud();
}
function makePowerButton(m,i){const b=document.createElement('button');b.className='power';b.dataset.move=String(i);const icon={beam:'ϟ',warpbeam:'ϟ',orb:'☄',disc:'⊖',discs:'⊖',rush:'✦',sword:'⚔',dragon:'龍',nova:'☀',heal:'✚',rewind:'↶',flash:'◉',ghost:'♟',ring:'◎',guard:'◈',vortex:'🌀',barrage:'⁙',seal:'封',teleport:'↯',clone:'♟',giant:'↑',dodge:'〰',bind:'◎',boost:'↑',absorb:'◈',flight:'↑',erase:'✧'}[m.type]||'✦';b.innerHTML='<b>'+icon+'</b><span>'+m.name+'</span><small>'+m.cost+' KI</small>';b.title=m.name+' • '+m.origin;b.onclick=()=>castPower(i);return b}
function drawPowerBar(){const root=document.querySelector('#power-buttons');root.innerHTML='';const list=powersFor(p.data[0]),pages=Math.ceil(list.length/4);powerPage=Math.min(powerPage,pages-1);list.slice(powerPage*4,powerPage*4+4).forEach((m,i)=>root.append(makePowerButton(m,powerPage*4+i)));if(pages>1){const next=document.createElement('button');next.className='power-page';next.innerHTML='<b>›</b><span>GOLPES '+(powerPage+1)+'/'+pages+'</span>';next.title='Ver os próximos golpes';next.onclick=()=>{powerPage=(powerPage+1)%pages;drawPowerBar()};root.append(next)}}
function powerButtons(){powerPage=0;drawPowerBar();const root=document.querySelector('#technique-list');if(!root)return;root.innerHTML='';const list=powersFor(p.data[0]);document.querySelector('#technique-name').textContent=p.data[0]+' • '+list.length+' GOLPES';list.forEach((m,i)=>{const button=makePowerButton(m,i);button.classList.add('technique-card');const origin=document.createElement('em');origin.textContent=m.origin;button.append(origin);root.append(button)})}
function tickPowers(dt){
 updateFlightButton();powerCD=Math.max(0,powerCD-dt);
 for(const f of [p,e]){if(playing)tickTechniquePreparation(f,dt);for(const status of ['stunned','shield','dodge','absorb','powerBoost','cloneTime','giantTime'])f[status]=Math.max(0,(f[status]||0)-dt);if(!f.giantTime)f.size=look(f.data[0]).size;if(f.moveCooldowns)for(const key of Object.keys(f.moveCooldowns))f.moveCooldowns[key]=Math.max(0,f.moveCooldowns[key]-dt)}
 if(playing&&canFly(e.data[0])&&p.flying&&e.stunned<=0){e.flying=true}else if(!p.flying)e.flying=false;
 powerFX.forEach(f=>f.life-=dt);powerFX=powerFX.filter(f=>f.life>0);const list=powersFor(p.data[0]);document.querySelectorAll('[data-move]').forEach(b=>{const m=list[Number(b.dataset.move)];if(!m)return;b.disabled=!playing||powerCD>0||p.cd>0||p.stunned>0||!moveReady(p,m);const label=b.querySelector('small');if(label){const cd=p.moveCooldowns?.[m.id]||0;label.textContent=cd>0?Math.ceil(cd)+'s':m.cost+' KI'}});
}
function drawPowers(c){
 for(const f of powerFX){c.save();c.globalAlpha=Math.min(1,f.life*3);c.strokeStyle=f.color;c.fillStyle=f.color;c.shadowColor=f.color;c.shadowBlur=25;
 if(typeof drawAnimePowerEffect==='function'&&drawAnimePowerEffect(c,f)){}else if(f.type==='beam'||f.type==='warpbeam'){
 c.lineCap='round';c.lineWidth=f.effect==='needle'?5:f.effect==='spiral'?12:f.effect==='heavy'?40:28;c.beginPath();c.moveTo(f.x+f.dir*30,f.y);c.lineTo(f.x+f.dir*1200,f.y);c.stroke();c.strokeStyle='#fff';c.lineWidth=f.effect==='needle'?2:f.effect==='spiral'?4:10;c.stroke();
 if(f.effect==='spiral'){c.strokeStyle='#ffde8b';c.lineWidth=2;c.beginPath();for(let x=30;x<1200;x+=4){let y=f.y+Math.sin(x*.09-t*35)*13;x===30?c.moveTo(f.x+f.dir*x,y):c.lineTo(f.x+f.dir*x,y)}c.stroke()}
 if(f.effect==='triangle'){c.strokeStyle='#fff0a5';c.lineWidth=4;c.beginPath();c.moveTo(f.x-23,f.y-22);c.lineTo(f.x+23,f.y-22);c.lineTo(f.x,f.y+20);c.closePath();c.stroke()}
 }else if(f.type==='curvebeam'){c.lineWidth=14;c.beginPath();c.moveTo(f.x,f.y);c.bezierCurveTo(f.x+f.dir*130,f.y-90,f.target.x-f.dir*80,f.target.y-170*f.target.size,f.target.x,f.target.y-110*f.target.size);c.stroke();c.strokeStyle='#fff';c.lineWidth=4;c.stroke()}
 else if(f.type==='flash'||f.type==='erase'){c.globalAlpha=f.life*.55;c.fillRect(0,0,1100,600)}
 else if(f.type==='sword'){c.lineWidth=5;c.beginPath();c.arc(f.x+f.dir*30,f.y,70,-2.6,1-f.life*4);c.stroke()}
 else if(f.type==='dragon'){c.lineWidth=12;c.beginPath();c.moveTo(f.x-f.dir*150,f.y+15);for(let i=0;i<15;i++)c.lineTo(f.x+f.dir*(i*20-150),f.y+Math.sin(i*.7)*25);c.stroke();c.fillStyle='#fff3ad';c.beginPath();c.arc(f.x+f.dir*130,f.y-10,20,0,7);c.fill()}
 else if(f.type==='seal'){c.lineWidth=3;c.beginPath();for(let i=0;i<160;i++){const angle=i*.16,r=i*.4;c.lineTo(f.x+Math.cos(angle)*r,f.y+Math.sin(angle)*r*.6-i*.4)}c.stroke()}
 else{c.lineWidth=3;c.beginPath();c.ellipse(f.x,f.y,45+(1-f.life)*125,f.type==='nova'?110:70,0,0,7);c.stroke()}
 c.shadowBlur=0;c.font='bold 18px Arial';c.textAlign='center';c.fillStyle='white';c.fillText(f.name,550,f.actor===e?150:125);c.restore();
 }
 for(const f of [p,e]){
 if(f.cloneTime>0){for(const dir of [-1,1]){c.save();c.globalAlpha=.3;drawF(c,{...f,x:f.x+dir*70,cloneTime:0,preview:true},.9);c.restore()}}
 if(f.stunned>0){c.save();c.strokeStyle=f.statusType==='stone'?'#aaa':f.statusType==='candy'?'#ffb4e3':'#d4eaff';c.lineWidth=3;c.beginPath();c.ellipse(f.x,f.y-105*f.size,40*f.size,88*f.size,0,0,7);c.stroke();c.restore()}
 if(f.shield>0||f.absorb>0||f.powerBoost>0||f.dodge>0){c.save();c.strokeStyle=f.absorb>0?'#a4f1cf':f.powerBoost>0?'#ffb68b':'#c3ecff';c.globalAlpha=.5;c.lineWidth=2;c.beginPath();c.ellipse(f.x,f.y-105*f.size,50*f.size,110*f.size,0,0,7);c.stroke();c.restore()}
 }
}
