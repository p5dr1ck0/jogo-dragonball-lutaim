const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const gradient={addColorStop(){}};const context=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(o,k)=>o[k]??(()=>{})});
const nodes={},element=()=>({style:{},dataset:{},classList:{add(){},remove(){}},innerHTML:'',append(){},addEventListener(){},getContext:()=>context,querySelector:()=>element()});
const box={document:{querySelector:key=>nodes[key]??=element(),querySelectorAll:()=>[],createElement:()=>element()},localStorage:{getItem:()=>0,setItem(){}},window:{addEventListener(){}},requestAnimationFrame(){},console,assert,drawIllustratedPortrait:()=>false};
vm.createContext(box);for(const file of ['fighters.js','techniques.js','melee.js','motion.js','powers.js','arena.js','warriors.js','anime.js'])vm.runInContext(fs.readFileSync(file,'utf8'),box,{filename:file});
vm.runInContext(fs.readFileSync('game.js','utf8').replace('if(!drawIllustratedFighter(c,f,scale))',''),box,{filename:'game.js'});
vm.runInContext(`
const gokuData=roster.find(r=>r[0]==='Goku');playing=true;
p=fighter(gokuData,300,1);e=fighter(gokuData,700,-1);
tickMotion(p,265,0,.016);assert(p.vx>0&&p.vx<265);const accelerated=p.vx;tickMotion(p,0,0,.004);assert(p.vx>0&&p.vx<accelerated);
for(let i=0;i<60;i++)tickMotion(p,0,0,.016);assert.equal(p.vx,0);
function travel(dt){const f=fighter(gokuData,300,1);for(let i=0;i<Math.round(.48/dt);i++)tickMotion(f,265,0,dt);return f.x}assert(Math.abs(travel(.016)-travel(.008))<3);
p=fighter(gokuData,300,1);assert(dashFighter(p));assert.equal(dashFighter(p),false);for(let i=0;i<10;i++)tickMotion(p,0,0,.016);assert(p.x>380);
p=fighter(gokuData,300,1);e=fighter(gokuData,700,-1);const before=e.x;hit(e,10);assert.equal(e.x,before);tickMotion(e,0,0,.016);assert(e.x>before);
p=fighter(gokuData,300,1);e=fighter(gokuData,700,-1);e.hp=1000;powerCD=0;const hp=e.hp;assert(castPower(0));assert(p.pendingTechnique);assert.equal(e.hp,hp);tickTechniquePreparation(p,.1);assert.equal(e.hp,hp);tickTechniquePreparation(p,.25);assert(e.hp<hp);assert(!p.pendingTechnique);
p=fighter(gokuData,300,1);e=fighter(gokuData,700,-1);powerCD=0;assert(castPower(0));p.stunned=1;tickTechniquePreparation(p,1);assert(!p.pendingTechnique);assert.equal(e.hp,100);
p=fighter(gokuData,300,1);e=fighter(gokuData,700,-1);const rush={...technique('Rush test','rush',0,20),cooldown:2};activateTechnique(p,e,rush);tickTechniquePreparation(p,.2);assert(p.rushAction);assert.equal(p.x,300);tickMotion(p,0,0,.016);assert(p.x>300&&p.x<635);for(let i=0;i<20;i++)tickMotion(p,0,0,.016);assert(!p.rushAction);assert.equal(e.hp,80);for(let i=0;i<10;i++)tickMotion(p,0,0,.016);assert.equal(e.hp,80);
p=fighter(gokuData,300,1);toggleFlight();assert(p.flying);assert.equal(p.y,465);tickMotion(p,0,0,.016);assert(p.y<465&&p.y>460);for(let i=0;i<30;i++)tickMotion(p,0,0,.016);assert(p.y<440);toggleFlight();assert(!p.flying);for(let i=0;i<100;i++)tickMotion(p,0,0,.016);assert.equal(p.y,465);
console.log('PASS: acceleration/braking, frame-rate independence, dash/cooldown, continuous knockback, preparation/release/cancellation, travelling rush with one hit, smooth takeoff and landing.');
`,box);

