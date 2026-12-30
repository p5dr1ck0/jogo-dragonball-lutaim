// Flat, broad-limbed combat silhouettes, with independent head/back-hair layers.
function warriorPalette(name,color){
 const skin=/Piccolo|Cell/.test(name)?'#79bc54':/Boo/.test(name)?'#ee83aa':/Freeza|Cooler/.test(name)?'#ebe1f4':/Bills|Champa|Dyspo/.test(name)?'#ac77bd':/Jiren/.test(name)?'#b1adba':/Zamasu/.test(name)?'#a1c787':/Whis|Vados/.test(name)?'#b2dfef':'#ffe1ab';
 let pants=color,shirt=color,boots='#4037ed',belt='#2142a8';
 if(/Goku|Goten|Yamcha/.test(name)){pants='#ff7915';shirt='#ff7915';belt='#1254c2'}
 if(/Vegeta/.test(name)){pants='#2454d4';shirt='#2454d4';boots='#f4ead2';belt='#e3d6af'}
 if(/Gohan|Piccolo/.test(name)){pants='#7045b9';shirt='#7045b9';belt='#ce3e4e'}
 if(/Trunks/.test(name)){pants='#404052';shirt='#6e88c8';boots='#c9943c';belt='#d59f55'}
 if(/Gotenks|Gogeta/.test(name)){pants='#eee9da';shirt=skin;belt='#2498ba';boots='#282c43'}
 if(/Broly/.test(name)){pants='#e9e1e7';shirt=skin;belt='#71b535';boots='#d3b345'}
 if(/Raditz|Nappa|Bardock/.test(name)){pants='#33313b';shirt='#33313b';boots='#e7debe';belt='#806345'}
 if(/Freeza|Cooler/.test(name)){pants=skin;shirt=skin;boots='#a93bd5';belt='#b34ed1'}
 if(/Dourado/.test(name)){pants='#f4c640';shirt='#f4c640';boots='#9c32cc'}
 if(/Mr. Satan/.test(name)){pants='#eee8d8';shirt='#a63d35';boots='#54422c';belt='#eee1b5'}
 return {skin,pants,shirt,boots,belt};
}
function jointChain(root,tip,upper,lower,bend=1){
 const dx=tip[0]-root[0],dy=tip[1]-root[1],raw=Math.hypot(dx,dy),distance=Math.max(Math.abs(upper-lower)+.05,Math.min(raw,upper+lower-.05));
 const ux=raw?dx/raw:0,uy=raw?dy/raw:1,end=[root[0]+ux*distance,root[1]+uy*distance];
 const along=(upper*upper-lower*lower+distance*distance)/(2*distance),across=Math.sqrt(Math.max(0,upper*upper-along*along));
 return [root,[root[0]+ux*along-uy*across*bend,root[1]+uy*along+ux*across*bend],end];
}
function settlePose(f,target){
 if(!f.visualPose){f.visualPose=target;f.poseTime=t;return target}
 const dt=Math.max(0,Math.min(.05,t-(f.poseTime||0)));f.poseTime=t;
 const amount=1-Math.exp(-dt*24);for(const key of Object.keys(target)){f.visualPose[key]=f.visualPose[key].map((value,i)=>value+(target[key][i]-value)*amount)}return f.visualPose;
}
function drawWarrior(c,f,scale=1){
 const name=f.data[0],hair=f.data[2],pal=warriorPalette(name,f.data[1]),size=(f.size||1)*scale;
 const isMoving=Math.abs(f.vx||0)>30,flying=!f.preview&&(f.flying||f.y<464),hurt=f.hurt>0,attack=f.punch>0,stage=(f.combo||1)%3;
 const casting=(f.cast||0)>0,charge=f.charge,guard=f.block;let bob=Math.sin(t*5)*1.2;
 c.save();c.translate(f.x,f.y);c.scale(size*f.dir,size);
 // Keep feet on the floor. Lean the upper body through the joints instead of rotating the entire fighter.
 const lean=hurt?-8:casting?6:attack?8:isMoving?9:2;
 const auraColor=({gold:'#ffe253',silver:'#cfefff',blue:'#26c7ff',red:'#fa4448',green:'#8bef59',purple:'#b174ed',pink:'#f68acb'})[hair]||'#b1eaff';
 if(charge||/Super Saiyajin|Beast|Instinto|Ultra Ego/.test(name)){
 c.save();c.globalCompositeOperation='screen';let g=c.createRadialGradient(0,-73,14,0,-73,106);g.addColorStop(0,auraColor+'44');g.addColorStop(.65,auraColor+'17');g.addColorStop(1,auraColor+'00');c.fillStyle=g;c.fillRect(-110,-190,220,230);
 c.globalAlpha=charge?.7:.28;c.fillStyle=auraColor;c.beginPath();c.moveTo(-37,5);for(let i=0;i<=18;i++){const a=Math.PI+i*Math.PI/18,r=1+Math.sin(t*17+i*9)*.13;c.lineTo(Math.cos(a)*(i%2?49:40)*r,-53+Math.sin(a)*(i%2?119:94)*r)}c.lineTo(37,5);c.closePath();c.fill();c.restore()}
 c.save();c.translate(0,-14);drawHair(c,name,hair,t,'back');c.restore();
 const ink=f.flash>0?'#ffffff':null;
 function limb(points,color,width){c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=ink||color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke()}
 function patch(points,color){c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=ink||color;c.fill()}
 let backKnee=[-18,-28],backFoot=[-24,-2],frontKnee=[19,-26],frontFoot=[24,-2];
 if(isMoving){const run=Math.sin(t*18);backKnee=[-16-run*13,-26];backFoot=[-29-run*20,-3-Math.max(0,run)*14];frontKnee=[18+run*14,-28];frontFoot=[28+run*22,-3-Math.max(0,-run)*14]}
 if(flying){backKnee=[-19,-34];backFoot=[-30,-15];frontKnee=[21,-31];frontFoot=[34,-15]}
 if(attack&&stage===0){frontKnee=[31,-56];frontFoot=[68,-61];backFoot=[-21,0]}
 const pose=settlePose(f,{backFoot,frontFoot,lean:[lean],bob:[f.preview?0:bob]});backFoot=pose.backFoot;frontFoot=pose.frontFoot;
 const backLeg=jointChain([-6,-49],backFoot,27,29,1),frontLeg=jointChain([5,-49],frontFoot,27,29,-1);backFoot=backLeg[2];frontFoot=frontLeg[2];
 limb(backLeg,pal.pants,13);limb(frontLeg,pal.pants,14);
 limb([[backFoot[0]-2,backFoot[1]-6],[backFoot[0]+4,backFoot[1]]],pal.boots,13);limb([[frontFoot[0]-2,frontFoot[1]-7],[frontFoot[0]+5,frontFoot[1]]],pal.boots,13);
 c.save();c.transform(1,0,-pose.lean[0]/42,1,-pose.lean[0]*49/42,pose.bob[0]);
 if(/Piccolo/.test(name)){patch([[-10,-80],[-42,-30],[-18,-37],[16,-72]],'#ecebdc')}
 limb([[0,-77],[0,-51]],pal.shirt,23);
 patch([[-11,-80],[-1,-69],[9,-80],[4,-66],[-4,-61]],/Goku|Goten|Vegetto/.test(name)?'#174eb8':pal.shirt);
 if(/Vegeta|Raditz|Nappa|Bardock/.test(name)){
 patch([[-13,-79],[-7,-84],[-4,-75],[6,-75],[9,-84],[15,-78],[11,-55],[-11,-55]],'#eee1bf');patch([[-9,-69],[10,-69],[8,-55],[-8,-55]],/Vegeta/.test(name)?'#dbb75b':'#956838');
 for(let i=0;i<3;i++)limb([[-8,-66+i*4],[8,-66+i*4]],'#c7a16a',1);
 }
 if(/Gogeta|Gotenks/.test(name)){limb([[-10,-79],[-12,-63]],'#23243a',8);limb([[10,-79],[12,-63]],'#23243a',8);limb([[-12,-80],[-9,-73]],'#e8b64e',6);limb([[12,-80],[9,-73]],'#e8b64e',6)}
 limb([[-11,-49],[11,-49]],pal.belt,5);
 let rearArm=[[-8,-76],[-25,-59],[-9,-62]],frontArm=[[8,-77],[23,-65],[29,-79]];
 if(guard){rearArm=[[-8,-76],[0,-66],[13,-97]];frontArm=[[8,-77],[23,-79],[20,-101]]}
 else if(charge){rearArm=[[-8,-76],[-23,-65],[-25,-43]];frontArm=[[8,-77],[24,-62],[29,-44]]}
 else if(casting){rearArm=[[-8,-76],[17,-75],[41,-78]];frontArm=[[8,-77],[30,-80],[49,-79]]}
 else if(attack){rearArm=[[-8,-76],[-28,-72],[-22,-94]];frontArm=stage===2?[[8,-77],[31,-63],[48,-82]]:[[8,-77],[34,-81],[65,-84]]}
 else if(isMoving||flying){rearArm=[[-8,-76],[-32,-65],[-48,-78]];frontArm=[[8,-77],[28,-63],[36,-80]]}
 else if(hurt){rearArm=[[-8,-76],[-30,-88],[-39,-73]];frontArm=[[8,-77],[25,-68],[40,-65]]}
 if(!f.armPose){f.armPose={rear:[...rearArm[2]],front:[...frontArm[2]],time:t}}
 const armDelta=Math.max(0,Math.min(.05,t-f.armPose.time)),blend=1-Math.exp(-armDelta*32);f.armPose.time=t;
 for(let i=0;i<2;i++){f.armPose.rear[i]+=(rearArm[2][i]-f.armPose.rear[i])*blend;f.armPose.front[i]+=(frontArm[2][i]-f.armPose.front[i])*blend}
 rearArm=jointChain(rearArm[0],f.armPose.rear,22,21,guard?-1:1);frontArm=jointChain(frontArm[0],f.armPose.front,23,22,guard?-1:1);
 limb(rearArm,pal.skin,12);limb(frontArm,pal.skin,13);
 limb([rearArm[2],[rearArm[2][0]+3,rearArm[2][1]-2]],/Vegeta/.test(name)?'#f2e9d2':pal.belt,11);limb([frontArm[2],[frontArm[2][0]+3,frontArm[2][1]-1]],/Vegeta/.test(name)?'#f2e9d2':pal.belt,12);
 if(!/Vegeta/.test(name)){for(const hand of [rearArm[2],frontArm[2]]){c.fillStyle=ink||pal.skin;c.beginPath();c.arc(hand[0]+4,hand[1]-2,5,0,Math.PI*2);c.fill()}}
 // The head is painted AFTER back hair, and the front hair cannot cover the face.
 c.save();c.translate(0,-14);c.fillStyle=ink||pal.skin;c.beginPath();c.ellipse(1,-82,13,16,-.15,0,Math.PI*2);c.fill();drawHair(c,name,hair,t,'front');drawFace(c,name,pal.skin);c.restore();
 if(/Freeza|Cooler|Saiyajin 4/.test(name)){c.strokeStyle=/Saiyajin 4/.test(name)?'#a74050':pal.belt;c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(-10,-48);c.bezierCurveTo(-65,-15,-75,-110,-96,-70);c.stroke()}
 if(/Goku|Yamcha|Goten/.test(name)){c.fillStyle='#f6e3ad';c.beginPath();c.arc(8,-66,4,0,7);c.fill();c.fillStyle='#1a2850';c.font='6px serif';c.fillText('亀',5,-64)}
 if(guard){c.strokeStyle='#a9f0ff88';c.lineWidth=2;c.beginPath();c.ellipse(15,-73,35,68,0,-1.5,1.5);c.stroke()}
 if(/Saiyajin 2|Beast|Ultra Ego/.test(name)){c.strokeStyle='#d4eaff';c.lineWidth=1.5;for(let j=0;j<2;j++){let x=j?-32:33;c.beginPath();c.moveTo(x,-145);c.lineTo(x+Math.sin(t*22+j)*8,-119);c.lineTo(x-6,-107);c.lineTo(x+7,-79);c.stroke()}}
 c.restore();c.restore();
}
