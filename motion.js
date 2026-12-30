// Frame-rate independent acceleration and combat timing, shared by player and opponents.
const approachSpeed=(value,target,amount)=>value<target?Math.min(target,value+amount):Math.max(target,value-amount);
function dashFighter(f){if(!playing||f.stunned>0||f.cd>.2||f.charge||f.block||f.pendingTechnique||(f.dashCooldown||0)>0)return false;f.dashTime=.16;f.dashCooldown=1.2;f.dashDir=f.dir;f.vx=f.dir*620;f.dodge=.12;beep(330);return true}
function tickMotion(f,desiredX,desiredY,dt){
 for(const key of ['dashTime','dashCooldown','takeoff','meleeWindup','swordSwing','cast','hurt','cd','punch','flash'])f[key]=Math.max(0,(f[key]||0)-dt);
 if(f.stunned>0){f.pendingMelee=null;f.rushAction=null;f.meleeAction=null;f.dashTime=0}
 tickMelee(f,dt);
 if(f.pendingMelee&&f.meleeWindup<=0){const {target,damage}=f.pendingMelee;f.pendingMelee=null;f.punch=.18;if(Math.abs(f.x-target.x)<100&&Math.abs((f.y-110*f.size)-(target.y-110*target.size))<85)hit(target,damage)}
 if(f.rushAction){const action=f.rushAction;action.elapsed+=dt;const progress=Math.min(1,action.elapsed/action.duration),ease=1-Math.pow(1-progress,3);const end=Math.max(45,Math.min(1055,action.target.x-f.dir*65));f.x=action.startX+(end-action.startX)*ease;f.y=action.startY+(action.target.y-action.startY)*ease;f.vx=0;f.motionState='dash';f.motionLean=.23;if(progress>=1){if(Math.abs(f.y-action.target.y)<120){hit(action.target,action.damage);if(action.type==='drain')f.hp=Math.min(100,f.hp+15);if(action.type==='volley')action.target.vy=-250}if(action.type==='propel')f.vy=-300;f.rushAction=null;f.punch=.2}return}
 const locked=f.stunned>0||f.pendingTechnique||f.meleeAction||f.cast>.25||f.block||f.charge;
 const target=f.dashTime>0?f.dashDir*620:locked?0:desiredX;
 f.vx=approachSpeed(f.vx||0,target,(f.flying?1550:target===0?2100:1800)*dt);
 f.knockback=approachSpeed(f.knockback||0,0,700*dt);f.x=Math.max(40,Math.min(1060,f.x+(f.vx+f.knockback)*dt));
 if(f.flying){const vertical=f.takeoff>0?-260:desiredY;f.vy=approachSpeed(f.vy||0,locked?0:vertical,1400*dt);f.y=Math.max(Math.max(285,80+210*f.size),Math.min(465,f.y+f.vy*dt));if(f.y>=465&&vertical>0){f.flying=false;f.vy=0}}
 else{f.vy+=830*dt;f.y+=f.vy*dt;if(f.y>=465){f.y=465;f.vy=0}}
 const lean=f.hurt>0?-.12:f.pendingTechnique?-.035:f.dashTime>0?.25:f.flying?.12:Math.abs(f.vx)>30?.095:f.punch>0?.09:0;
 f.motionLean=approachSpeed(f.motionLean||0,lean,2.4*dt);f.motionClock=(f.motionClock||0)+Math.abs(f.vx)*dt*.025;
 f.motionState=f.stunned>0?'stunned':f.hurt>0?'hit':f.pendingTechnique?'prepare':f.cast>.1?'release':f.punch>0?'strike':f.dashTime>0?'dash':f.flying?'fly':Math.abs(f.vx)>30?'move':f.charge?'charge':'idle';
}
function techniqueWindup(m){if(['teleport','dodge','guard','flight'].includes(m.type))return .04;if(['sword','rush','timeskip','grapple','volley'].includes(m.type))return .12;if(m.big||m.type==='erase')return .7;if(m.type==='beam'||m.type==='warpbeam')return m.damage>=38?.48:.3;if(['nova','dragon','seal'].includes(m.type))return .4;return .22}
function tickTechniquePreparation(f,dt){if(!f.pendingTechnique)return;const action=f.pendingTechnique;if(f.stunned>0){f.pendingTechnique=null;return}action.remaining-=dt;if(action.remaining<=0){f.pendingTechnique=null;releaseTechnique(f,action.target,action.move)}}
