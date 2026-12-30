// Detailed articulated guest fighters; no external asset loading is required.
const GUEST_STYLES={Naruto:{cloth:'#df812a',dark:'#293039',skin:'#e6b18b',hair:'#e4bb50'},Luffy:{cloth:'#a94139',dark:'#466c8a',skin:'#dbab85',hair:'#282724'},Saitama:{cloth:'#c7a644',dark:'#973c36',skin:'#d9af90',hair:null},Sonic:{cloth:'#376aab',dark:'#a63e3c',skin:'#d6b28a',hair:'#376aab'}};
function drawGuestFighter(c,f,scale=1){
 if(typeof illustratedFrame==='function'&&illustratedFrame(f)?.guest)return drawIllustratedFighter(c,f,scale);
 const name=f.data[0],pal=GUEST_STYLES[name];if(!pal)return false;
 const active=!f.preview,extension=active?meleeExtension(f):0,kick=f.meleeType==='kick',air=active&&(f.flying||f.y<464),run=active?Math.min(1,Math.abs(f.vx||0)/200):0;
 const stride=Math.sin(t*14)*run*15,hand=f.block?[20,-161]:f.charge?[35,-87]:f.cast>0?[65,-141]:[33+extension*(kick?0:57),-140-extension*8];
 c.save();c.translate(f.x,f.y);c.scale(scale*(f.size||1)*f.dir,scale*(f.size||1));if(f.flash>0)c.filter='brightness(1.7)';
 const material=(color,x=-22,y=-160,w=45)=>{const g=c.createLinearGradient(x,y,x+w,y+12);g.addColorStop(0,'#1a232c');g.addColorStop(.25,color);g.addColorStop(.55,color);g.addColorStop(1,'#283039');return g};
 function shape(points,color){polygon(c,points,material(color));c.strokeStyle='#18212b';c.lineWidth=1.1;c.stroke()}
 function segment(a,b,width,color){c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineWidth=width+2;c.lineCap='round';c.strokeStyle='#1b2630';c.stroke();c.lineWidth=width;c.strokeStyle=material(color,Math.min(a[0],b[0])-width/2,a[1],Math.max(width,Math.abs(b[0]-a[0])+width));c.stroke();c.beginPath();c.moveTo(a[0]-width*.18,a[1]);c.lineTo(b[0]-width*.18,b[1]-1);c.lineWidth=1;c.strokeStyle='rgba(255,234,205,.24)';c.stroke()}
 function oval(x,y,rx,ry,color){c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fillStyle=material(color,x-rx,y,rx*2);c.fill();c.strokeStyle='#26313a';c.lineWidth=1;c.stroke()}
 if(name==='Saitama'){shape([[-20,-167],[-34,-156],[-52,-61],[-26,-74],[-10,-55],[17,-73],[12,-157]],'#c4c8c4');segment([-25,-143],[-38,-78],2,'#e3e4da')}
 if(name==='Sonic'){for(let i=0;i<3;i++)shape([[-12,-190+i*18],[-57+i*4,-165+i*20],[-15,-154+i*17]],pal.cloth);shape([[-16,-138],[-43,-109],[-14,-111]],pal.cloth)}
 let back=[-28-stride,-7-(air?20:0)],front=kick&&extension>.01?[28+extension*83,-7-extension*115]:[30+stride,-7-(air?20:0)];
 for(const [root,foot,bend] of [[[-9,-91],back,1],[[9,-91],front,-1]]){const joints=jointChain(root,foot,47,49,bend);segment(joints[0],joints[1],22,name==='Luffy'?pal.dark:pal.cloth);segment(joints[1],joints[2],name==='Sonic'?13:18,name==='Luffy'?pal.skin:pal.cloth);const end=joints[2];segment([end[0]-7,end[1]-5],[end[0]+12,end[1]-2],13,name==='Naruto'?'#303c47':name==='Luffy'?'#685343':pal.dark);if(name==='Sonic')segment([end[0],end[1]-7],[end[0]+3,end[1]-4],5,'#e4e5da')}
 shape([[-19,-163],[5,-168],[23,-154],[18,-100],[9,-88],[-17,-93],[-25,-131]],pal.cloth);
 if(name==='Luffy'){shape([[-7,-161],[8,-163],[10,-103],[-9,-104]],pal.skin);segment([-8,-119],[6,-120],1,'#916551')}
 if(name==='Naruto'){shape([[-21,-160],[2,-165],[2,-124],[-21,-127]],pal.dark);segment([3,-159],[3,-96],2,'#c7c7b7');segment([-17,-111],[-3,-115],1,'#8c572c')}
 if(name==='Sonic')oval(3,-129,13,28,pal.skin);
 if(name==='Saitama'){segment([-16,-99],[16,-99],7,'#554137');oval(1,-98,6,5,'#bdbfb4');segment([2,-160],[2,-130],1,'#e7d8aa')}
 const arms=[[[-17,-153],[-32,-127],[-14,-137]],[[16,-153],[34,-127],hand]];
 for(const [shoulder,elbow,end] of arms){const joints=jointChain(shoulder,end,37,38,1),sleeved=name==='Naruto'||name==='Saitama';segment(joints[0],joints[1],18,sleeved?pal.cloth:pal.skin);segment(joints[1],joints[2],15,sleeved?pal.cloth:pal.skin);oval(joints[2][0]+2,joints[2][1],9,10,name==='Saitama'?pal.dark:name==='Sonic'?'#e2e5df':pal.skin);for(let j=0;j<3;j++)segment([joints[2][0]+j*3-3,joints[2][1]-3],[joints[2][0]+j*3-3,joints[2][1]],.6,'#7d7065')}
 segment([0,-169],[0,-158],14,pal.skin);oval(1,-184,name==='Sonic'?24:16,name==='Sonic'?24:23,name==='Sonic'?pal.cloth:pal.skin);
 if(name==='Sonic'){shape([[-18,-201],[-20,-222],[-3,-207]],pal.cloth);shape([[5,-207],[18,-224],[22,-199]],pal.cloth);oval(12,-178,19,11,pal.skin);oval(29,-182,6,4,'#202731')}
 if(pal.hair&&name!=='Sonic'){const pts=[[-16,-183],[-21,-202],[-13,-199],[-17,-215],[-4,-207],[2,-219],[8,-207],[20,-213],[16,-195],[7,-199],[0,-192]];shape(pts,pal.hair)}
 if(name==='Luffy'){oval(-1,-207,30,6,'#c7ac69');oval(-2,-212,19,10,'#c7ac69');segment([-19,-208],[16,-208],4,'#a44137')}
 if(name==='Naruto'){segment([-16,-198],[15,-198],8,'#39434b');segment([-9,-198],[11,-198],5,'#b9c3c5');c.strokeStyle='#4c5c66';c.lineWidth=1;c.beginPath();c.arc(2,-198,2,0,6);c.stroke();for(const y of [-182,-178])segment([7,y],[15,y-1],.7,'#886345')}
 c.fillStyle='#e4e8db';c.beginPath();c.ellipse(10,-187,name==='Sonic'?9:6,name==='Sonic'?12:3,-.12,0,7);c.fill();c.fillStyle=name==='Sonic'?'#40785e':'#34434b';c.fillRect(12,-190,3,name==='Sonic'?11:5);segment([5,-193],[16,-191],1.8,'#293238');segment([15,-182],[19,-179],1,'#94725c');segment([8,-172],[15,-173],1,'#705349');
 c.restore();return true;
}
