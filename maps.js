const MAPS=[
 ['Caverna dos Guerreiros','Pedra, profundidade e luz natural','cave','#899b91','#263a35','#454b40'],
 ['Vale das Montanhas','Picos rochosos e campos verdes','mountain','#a6cfe0','#597a87','#586d43'],
 ['Deserto Dourado','Dunas, rochas e sol quente','desert','#efcf97','#b78c62','#b79155'],
 ['Planeta Namek','Céu verde e árvores alienígenas','namek','#91d1ac','#438f87','#467e70'],
 ['Torneio Mundial','Ringue de pedra e arquibancadas','tournament','#a7d5e6','#588c81','#b3ad91'],
 ['Cidade do Futuro','Arranha-céus e ruas de concreto','city','#8ba4b5','#526879','#535b60'],
 ['Floresta Antiga','Troncos, raízes e luz entre folhas','forest','#97b8a0','#395d48','#414f37'],
 ['Picos de Gelo','Neve, geleiras e montanhas azuis','ice','#c4dfed','#7aabbf','#b7ccd0'],
 ['Vulcão Ardente','Basalto e rios de lava','volcano','#583e43','#403239','#393237'],
 ['Praia das Tartarugas','Mar azul, areia e coqueiros','beach','#a1dce8','#4d9ba7','#c6b78a'],
 ['Templo nas Nuvens','Colunas e plataforma acima do céu','temple','#b3d0e0','#a3b6c7','#b6b3a5'],
 ['Ruínas da Lua','Crateras sob um céu estrelado','moon','#111d35','#525d72','#747880'],
 ['Vale do Pôr do Sol','Cânion com luz dourada','sunset','#d69c84','#835e69','#816750']
];
let selectedMap=0,mapMenuOpen=false;
try{const saved=Number(localStorage.getItem('lutaim-map'));if(Number.isInteger(saved)&&saved>=0&&saved<MAPS.length)selectedMap=saved}catch{}
function paintLandscape(c,id){
 const [name,desc,type,sky,mountain,ground]=MAPS[id];let seed=920+id;
 const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const grad=(y,y2,a,b)=>{const g=c.createLinearGradient(0,y,0,y2);g.addColorStop(0,a);g.addColorStop(1,b);return g};
 c.fillStyle=grad(0,410,sky,type==='moon'?'#374358':'#e0d8bc');c.fillRect(0,0,1100,600);
 if(type==='moon'){c.fillStyle='#d9e6ec';for(let i=0;i<150;i++)c.fillRect(rnd()*1100,rnd()*330,1+rnd(),1+rnd());c.fillStyle='#779cae';c.beginPath();c.arc(820,118,48,0,7);c.fill()}
 else{const sun=c.createRadialGradient(790,110,3,790,110,140);sun.addColorStop(0,'#fff5d8');sun.addColorStop(.12,'#fff0ca');sun.addColorStop(1,'#fff0ca00');c.fillStyle=sun;c.fillRect(640,0,300,260)}
 for(let layer=0;layer<3;layer++){
  c.globalAlpha=.35+layer*.22;const points=[[0,420]];
  for(let x=0;x<=1150;x+=55)points.push([x,200+layer*66+Math.sin(x*.009+id+layer)*40-rnd()*(type==='ice'||type==='mountain'?100:40)]);
  points.push([1100,430]);polygon(c,points,mountain);c.globalAlpha=1;
 }
 if(type==='beach'||type==='namek'){c.fillStyle=grad(275,402,type==='beach'?'#458f9e':'#3e978e','#8cbfb0');c.fillRect(0,290,1100,120);for(let i=0;i<70;i++){c.fillStyle='rgba(226,244,224,.28)';c.fillRect(rnd()*1100,300+rnd()*110,10+rnd()*65,1)}}
 if(type==='city'||type==='tournament')for(let i=0;i<24;i++){
  const x=i*49,h=40+rnd()*160,y=365-h;c.fillStyle=i%2?'#445763':'#596d75';c.fillRect(x,y,42,h);
  c.fillStyle='#b6c2af';for(let wy=y+12;wy<355;wy+=17)for(let wx=x+7;wx<x+38;wx+=12)c.fillRect(wx,wy,4,6);
 }
 if(type==='temple'){c.fillStyle='#e6e4d9';for(let i=0;i<7;i++){const x=70+i*160;c.fillRect(x,130,21,245);c.fillRect(x-6,130,33,10);c.fillRect(x-9,365,39,12)}c.fillRect(50,116,1000,14)}
 if(['forest','namek','beach'].includes(type))for(let i=0;i<12;i++){
  const x=i*105+rnd()*40,y=300+rnd()*65,h=75+rnd()*100;c.strokeStyle=type==='beach'?'#736448':'#4c5943';c.lineWidth=8;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-15,y-h*.5,x+7,y-h);c.stroke();
  c.fillStyle=type==='namek'?'#80af8b':'#39664c';for(let j=0;j<5;j++){c.beginPath();c.ellipse(x+7+(j-2)*13,y-h+(j%2)*9,type==='beach'?50:32,type==='beach'?7:24,(j-2)*.45,0,7);c.fill()}
 }
 c.fillStyle=grad(375,600,ground,type==='ice'?'#dde8e4':type==='moon'?'#414957':'#30382e');c.fillRect(0,375,1100,225);
 if(type==='tournament'||type==='temple'||type==='city'){
  c.strokeStyle='rgba(27,35,36,.35)';c.lineWidth=2;for(let x=-1100;x<2200;x+=160){c.beginPath();c.moveTo(550+(x-550)*.22,375);c.lineTo(x,600);c.stroke()}for(const y of [390,415,452,510,590]){c.beginPath();c.moveTo(0,y);c.lineTo(1100,y);c.stroke()}
 }
 if(type==='volcano'){c.strokeStyle='#fc9a44';c.shadowColor='#ff5d28';c.shadowBlur=15;c.lineWidth=5;for(let i=0;i<5;i++){c.beginPath();c.moveTo(i*270,390);c.bezierCurveTo(i*270+110,450,i*270-85,530,i*270+90,600);c.stroke()}c.shadowBlur=0;polygon(c,[[390,310],[555,135],[715,310]],'#46383a');polygon(c,[[520,169],[555,135],[593,176],[566,172],[551,201],[541,173]],'#ef8752')}
 for(let i=0;i<4200;i++){const x=rnd()*1100,y=378+rnd()*222,s=(y-340)/120;c.fillStyle=i%2?'rgba(245,233,202,.10)':'rgba(10,20,24,.14)';c.fillRect(x,y,s*(1+rnd()*3),s*.45)}
 for(let i=0;i<35;i++){const x=rnd()*1100,y=390+rnd()*210,s=(y-350)/40;c.fillStyle='rgba(10,20,24,.18)';c.beginPath();c.ellipse(x,y,s*2,s*.5,0,0,7);c.fill();if(type==='moon'){c.strokeStyle='#a2a6ac66';c.stroke()}}
 const haze=c.createLinearGradient(0,320,0,420);haze.addColorStop(0,'rgba(203,215,203,.13)');haze.addColorStop(1,'rgba(203,215,203,0)');c.fillStyle=haze;c.fillRect(0,320,1100,100);
}
function updateMapLabel(){document.getElementById('map-name').textContent='● '+MAPS[selectedMap][0].toUpperCase()}
function chooseMap(id){if(!Number.isInteger(id)||id<0||id>=MAPS.length)return;selectedMap=id;arenaBackdrop=undefined;try{localStorage.setItem('lutaim-map',String(id))}catch{}updateMapLabel();if(typeof saveCurrentProfile==='function')saveCurrentProfile();closeMaps()}
function openMaps(){
 const dialog=document.getElementById('map-picker'),list=document.getElementById('map-list');list.replaceChildren();
 MAPS.forEach((map,id)=>{const button=document.createElement('button');button.type='button';button.className='map-card'+(id===selectedMap?' selected':'');button.setAttribute('aria-pressed',String(id===selectedMap));
 const preview=document.createElement('canvas');preview.width=220;preview.height=120;const c=preview.getContext('2d');c.scale(.2,.2);if(id===0)paintArena(c);else paintLandscape(c,id);
 const title=document.createElement('strong');title.textContent=String(id+1).padStart(2,'0')+' · '+map[0];const description=document.createElement('span');description.textContent=id===selectedMap?'✓ SELECIONADO':map[1];button.append(preview,title,description);button.onclick=()=>chooseMap(id);list.append(button)});
 keys={};mapMenuOpen=true;dialog.showModal();list.children[selectedMap].focus();
}
function closeMaps(){document.getElementById('map-picker').close();mapMenuOpen=false;keys={}}
const mapDialog=document.getElementById('map-picker');mapDialog.addEventListener('close',()=>{mapMenuOpen=false;keys={}});mapDialog.addEventListener('cancel',()=>{mapMenuOpen=false;keys={}});updateMapLabel();
