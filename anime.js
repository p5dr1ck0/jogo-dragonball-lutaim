// Anatomical anime rig: tapered muscles, layered clothing and six-head adult proportions.
function drawAnimeWarrior(c,f,scale=1){
 const name=f.data[0],hair=f.data[2],pal=warriorPalette(name,f.data[1]),s=scale*(f.size||1),preview=!!f.preview;
 const moving=Math.abs(f.vx||0)>30,air=!preview&&(f.flying||f.y<464),punch=f.punch>0,guard=f.block,casting=f.cast>0,charging=f.charge;
 const phase=(f.combo||1)%3,run=Math.sin(t*14),lean=f.hurt>0?-9:casting?7:punch?8:moving?10:1;
 c.save();c.translate(f.x,f.y);c.scale(s*f.dir,s);
 function path(pts,fill,stroke='#202335',width=1.3){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=f.flash>0?'#fff':fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.lineJoin='round';c.stroke()}}
 function line(pts,color,width=1.2){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke()}
 function ellipse(x,y,rx,ry,color){c.fillStyle=f.flash>0?'#fff':color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()}
 function shade(color,amount=-.25){let v=parseInt(color.slice(1),16);return '#'+[v>>16,v>>8&255,v&255].map(n=>Math.max(0,Math.min(255,Math.round(n*(1+amount)))).toString(16).padStart(2,'0')).join('')}
 function segment(a,b,w1,w2,color,detail=false){const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len;
 const p=(v,w,k)=>[v[0]+nx*w*k,v[1]+ny*w*k];path([p(a,w1,.5),p(b,w2,.5),p(b,w2,-.5),p(a,w1,-.5)],color);
 const mid=[a[0]+dx*.48,a[1]+dy*.48];path([p(a,w1,.05),p(mid,(w1+w2)/2,.5),p(b,w2,.5),p(b,w2,.02)],shade(color,-.23),null);
 ellipse(a[0],a[1],w1*.45,w1*.45,color);if(detail)line([p(a,w1,-.23),p(mid,w1,-.3),p(b,w2,-.18)],shade(color,-.35),.8);
 }
 function limb(chain,upperWidth,lowerWidth,color){segment(chain[0],chain[1],upperWidth,lowerWidth+2,color,true);segment(chain[1],chain[2],lowerWidth+2,lowerWidth,color,true)}
 const ac=({gold:'#ffe352',silver:'#d9f3ff',blue:'#45d9ff',red:'#f9525b',green:'#91f064',purple:'#bf7cfa',pink:'#fa9ed5'})[hair]||'#b7ecff';
 if(charging||/Super Saiyajin|Instinto|Beast|Ultra Ego/.test(name)){c.save();c.globalCompositeOperation='screen';const g=c.createRadialGradient(0,-110,25,0,-110,145);g.addColorStop(0,ac+'44');g.addColorStop(.7,ac+'16');g.addColorStop(1,ac+'00');c.fillStyle=g;c.fillRect(-145,-270,290,300);c.strokeStyle=ac+(charging?'cc':'55');c.lineWidth=2;c.beginPath();for(let i=0;i<24;i++){const a=Math.PI+i*Math.PI/23,r=1+Math.sin(t*14+i*11)*.08;const x=Math.cos(a)*52*r,y=-83+Math.sin(a)*155*r;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.restore()}
 c.save();c.translate(lean,-81);drawHair(c,name,hair,t,'back');c.restore();
 let backFoot=[-23,-5],frontFoot=[25,-5];if(moving){backFoot=[-run*34,-5-Math.max(0,run)*24];frontFoot=[run*34,-5-Math.max(0,-run)*24]}if(air){backFoot=[-33,-30];frontFoot=[30,-23]}if(punch&&phase===0)frontFoot=[92,-108];
 const target={backFoot,frontFoot,lean:[lean],bob:[preview?0:Math.sin(t*4)*.6]},pose=settlePose(f,target);
 const backLeg=jointChain([-8,-88],pose.backFoot,43,43,1),frontLeg=jointChain([8,-88],pose.frontFoot,43,43,-1);
 for(const leg of [backLeg,frontLeg]){limb(leg,27,18,pal.pants);const ankle=leg[2],bootTop=[ankle[0],ankle[1]-17];segment(bootTop,ankle,19,20,pal.boots);path([[ankle[0]-9,ankle[1]-4],[ankle[0]+9,ankle[1]-5],[ankle[0]+15,ankle[1]+2],[ankle[0]-9,ankle[1]+3]],pal.boots);line([[ankle[0]-8,ankle[1]-14],[ankle[0]+8,ankle[1]-14]],'#d3b16a',2);line([[leg[1][0]-6,leg[1][1]-8],[leg[1][0]+4,leg[1][1]-3],[leg[1][0]-3,leg[1][1]+4]],shade(pal.pants,-.4),1)}
 c.save();c.translate(pose.lean[0],pose.bob[0]);
 if(/Piccolo/.test(name))path([[-26,-148],[-51,-60],[-21,-72],[20,-142]],'#dddde5');
 segment([-1,-153],[0,-139],12,15,pal.skin);path([[-24,-144],[-13,-151],[13,-151],[25,-142],[18,-107],[15,-88],[-16,-88],[-20,-114]],pal.shirt);
 path([[-24,-144],[-15,-142],[-10,-111],[-15,-89],[-20,-113]],shade(pal.shirt,-.3),null);
 const gi=/Goku|Gohan|Goten|Yamcha|Vegetto/.test(name);if(gi){path([[-15,-148],[0,-128],[15,-148],[11,-125],[-3,-111]],'#173e8b');path([[-24,-142],[-16,-149],[4,-123],[-7,-112]],pal.shirt);line([[-15,-139],[1,-120],[-6,-103]],shade(pal.shirt,-.38));line([[12,-126],[4,-112],[14,-109]],shade(pal.shirt,-.3))}
 if(/Vegeta|Raditz|Nappa|Bardock/.test(name)){path([[-25,-144],[-15,-152],[-10,-139],[12,-139],[17,-152],[26,-144],[21,-119],[18,-102],[-18,-102],[-21,-124]],'#ede6cf');path([[-16,-129],[16,-129],[16,-103],[-16,-103]],/Vegeta/.test(name)?'#d4b16d':'#8f6847');for(let i=0;i<4;i++)line([[-15,-125+i*6],[15,-125+i*6]],'#705d4b',.9)}
 if(/Broly|Gogeta|Gotenks/.test(name)){path([[-20,-142],[-10,-150],[11,-150],[21,-141],[16,-102],[-16,-102]],pal.skin);line([[-15,-135],[-3,-130],[0,-123],[3,-130],[15,-135]],shade(pal.skin,-.4));line([[0,-124],[0,-105]],shade(pal.skin,-.35));for(const y of [-120,-110])line([[-10,y],[-2,y+2],[2,y+2],[10,y]],shade(pal.skin,-.3));if(!/Broly/.test(name)){segment([-20,-145],[-19,-122],12,9,'#29283b');segment([20,-145],[19,-122],12,9,'#29283b');line([[-22,-144],[-19,-130]],'#e8b742',5);line([[22,-144],[19,-130]],'#e8b742',5)}}
 if(/Saiyajin 4/.test(name)){path([[-23,-143],[-10,-148],[-8,-123],[0,-115],[8,-123],[11,-148],[24,-142],[17,-106],[9,-102],[0,-110],[-10,-102],[-17,-106]],'#a9375c');for(let i=0;i<5;i++)line([[-19+i*3,-139],[-15+i*3,-128]],'#db6374',1)}
 path([[-18,-99],[18,-99],[18,-88],[-18,-88]],pal.belt);path([[11,-93],[25,-94],[35,-69],[24,-73]],pal.belt);line([[-17,-95],[12,-95]],shade(pal.belt,.25));
 let rear=[-20,-112],front=[33,-119];if(guard){rear=[8,-155];front=[29,-161]}else if(charging){rear=[-35,-92];front=[38,-92]}else if(casting){rear=[51,-134];front=[66,-137]}else if(punch){rear=[-31,-148];front=phase===2?[55,-137]:[80,-139]}else if(air||moving){rear=[-58,-127];front=[46,-121]}else if(f.hurt>0){rear=[-48,-150];front=[49,-109]}
 f.animeArms??={rear:[...rear],front:[...front],time:t};const amount=1-Math.exp(-Math.max(0,Math.min(.05,t-f.animeArms.time))*30);f.animeArms.time=t;for(let i=0;i<2;i++){f.animeArms.rear[i]+=(rear[i]-f.animeArms.rear[i])*amount;f.animeArms.front[i]+=(front[i]-f.animeArms.front[i])*amount}
 const rearArm=jointChain([-22,-141],f.animeArms.rear,31,29,1),frontArm=jointChain([22,-141],f.animeArms.front,32,30,1);
 for(const arm of [rearArm,frontArm]){limb(arm,20,12,pal.skin);if(gi)segment(arm[0],[arm[0][0]+(arm[1][0]-arm[0][0])*.3,arm[0][1]+(arm[1][1]-arm[0][1])*.3],23,22,pal.shirt);const hand=arm[2],wrist=[hand[0]+(arm[1][0]-hand[0])*.22,hand[1]+(arm[1][1]-hand[1])*.22];segment(wrist,hand,14,13,/Vegeta/.test(name)?'#ece8dd':pal.belt);ellipse(hand[0]+3,hand[1],7,7,/Vegeta/.test(name)?'#eee9df':pal.skin);line([[hand[0]+1,hand[1]-3],[hand[0]+5,hand[1]-2]],shade(pal.skin,-.4),.8)}
 // Jaw, cheek, ears and eyes sit on a distinct neck; hair is a separate layer.
 c.save();c.translate(0,-81);path([[-11,-92],[-4,-99],[8,-98],[14,-89],[13,-77],[6,-67],[-2,-69],[-10,-79]],pal.skin);path([[10,-93],[13,-85],[11,-76],[5,-69],[0,-72],[6,-82]],shade(pal.skin,-.22),null);ellipse(-11,-82,3,5,pal.skin);line([[-12,-84],[-10,-81],[-12,-79]],shade(pal.skin,-.4),.8);
 drawHair(c,name,hair,t,'front');
 if(/Piccolo/.test(name)){path([[-11,-86],[-25,-95],[-19,-81],[-11,-79]],pal.skin);line([[-20,-90],[-16,-84]],shade(pal.skin,-.4),.8)}
 if(/Freeza|Cooler/.test(name)){ellipse(0,-93,10,6,pal.belt);line([[-8,-79],[-4,-76]],'#995da8',1.5)}
 path([[0,-86],[9,-85],[8,-80],[2,-80]],'#fff','#363043',.7);ellipse(6,-83,1.4,2,/Saiyajin|Instinto/.test(name)?'#399f9b':'#252735');line([[-1,-88],[10,-86]],'#2c2633',1.6);line([[11,-82],[14,-77],[11,-77]],shade(pal.skin,-.45),.8);line([[5,-73],[10,-73]],'#6c453e',.8);
 if(/Raditz/.test(name)){path([[-6,-89],[11,-89],[11,-80],[-6,-80]],'#70c99199','#c2e2ba',.8);path([[-12,-89],[-6,-89],[-6,-79],[-12,-79]],'#dad6ca')}
 if(/Kuririn/.test(name)){for(let i=0;i<6;i++)ellipse(-4+(i%2)*5,-94+Math.floor(i/2)*3,1,1,'#9d705b')}
 if(/Tenshinhan/.test(name)){ellipse(1,-92,3.5,2.5,'#fff');ellipse(2,-92,1,1.7,'#252a30')}
 if(/Mr. Satan/.test(name)){path([[1,-76],[5,-79],[8,-78],[12,-75],[8,-75],[5,-77]],'#26202c');line([[-3,-69],[2,-66],[7,-68]],'#312532',2)}
 if(/Mestre Kame/.test(name)){path([[-8,-78],[-3,-67],[1,-60],[8,-65],[14,-76],[6,-72]],'#e9e5da');path([[-8,-87],[1,-87],[1,-80],[-7,-80]],'#263b50');path([[3,-87],[12,-87],[12,-80],[4,-80]],'#263b50');line([[0,-84],[4,-84]],'#343346',1.5)}
 if(/Majin/.test(name)){c.fillStyle='#171d26';c.font='bold 7px serif';c.fillText('M',-3,-91)}c.restore();
 if(/Goku|Yamcha|Goten/.test(name)){ellipse(12,-129,6,6,'#eee6cd');c.fillStyle='#24324b';c.font='8px serif';c.fillText('亀',8,-126)}
 if(/Freeza|Cooler|Saiyajin 4/.test(name)){c.strokeStyle=pal.belt;c.lineWidth=7;c.beginPath();c.moveTo(-17,-90);c.bezierCurveTo(-83,-44,-75,-163,-106,-108);c.stroke()}
 if(/Trunks do Futuro/.test(name)){line([[-29,-172],[18,-88]],'#a1a6ba',5);line([[-34,-180],[-25,-163]],'#6e4636',6)}
 if(guard){c.strokeStyle='#b9f0ff77';c.lineWidth=2;c.beginPath();c.ellipse(22,-124,45,82,0,-1.5,1.5);c.stroke()}
 c.restore();c.restore();
}
