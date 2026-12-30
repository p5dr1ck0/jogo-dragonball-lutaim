// Physical attacks keep their own timeline: anticipation, extension/contact, recovery.
function startMelee(f,target,kind){
 if(f.cd>0||f.cast>.04||f.hurt>.04||f.charge||f.block||f.stunned>0||f.pendingTechnique||f.meleeAction)return false;
 f.combo=(f.combo||0)+1;kind=kind||((f.combo%3===0)?'kick':'punch');
 const duration=kind==='kick'?.46:.34;
 f.activeMoveType='melee';f.meleeType=kind;f.meleeAction={kind,target,elapsed:0,duration,dir:f.dir,connected:false};f.cd=duration+.06;f.punch=duration;return true;
}
function meleeExtension(f){const action=f.meleeAction;if(!action)return f.punch>0?1:0;const u=action.elapsed/action.duration;const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};return u<.32?smooth((u-.12)/.2):1-smooth((u-.62)/.28)}
function meleeReach(f,kind){
 let reach=(kind==='kick'?148:108)*f.size;
 if(typeof illustratedFrame==='function'){const art=illustratedFrame(f);if(art?.physical){const height=art.goku?GOKU_FRAMES[0].h:art.rect.h,anchor=art.goku?(art.pose===2?.3:.36):(art.rect.anchor??.4);reach=art.rect.w/height*210*(1-anchor)*f.size+((f.motionLean||0)*125+4)*f.size}}
 return reach;
}
function tickMelee(f,dt){
 const action=f.meleeAction;if(!action)return;
 if(f.stunned>0||f.block||f.charge){f.meleeAction=null;f.punch=0;return}
 action.elapsed+=dt;f.punch=Math.max(0,action.duration-action.elapsed);const u=action.elapsed/action.duration;
 if(!action.connected&&u>=.32&&u<=.67){
 const target=action.target,forward=(target.x-f.x)*action.dir,reach=meleeReach(f,action.kind)+23*target.size;
 const strikeY=f.y-(action.kind==='kick'?110:125)*f.size;
 if(forward>=-8&&forward<=reach&&strikeY>=target.y-185*target.size&&strikeY<=target.y-23*target.size){action.connected=true;const damage=(action.kind==='kick'?12:9)+selected*.22;hit(target,damage)}
 }
 if(action.elapsed>=action.duration){f.meleeAction=null;f.punch=0}
}
