const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const gradient={addColorStop(){}};let depth=0;
const ctx=new Proxy({save(){depth++},restore(){assert(--depth>=0)},createRadialGradient:()=>gradient,createLinearGradient:()=>gradient},{get:(o,k)=>o[k]??((...a)=>a.forEach(v=>{if(typeof v==='number')assert(Number.isFinite(v),'Invalid '+k)}))});
const nodes={},element=()=>({style:{},dataset:{},classList:{add(){},remove(){}},innerHTML:'',append(){},addEventListener(){},getContext:()=>ctx,querySelector:()=>element()});
const box={document:{querySelector:key=>nodes[key]??=element(),querySelectorAll:()=>[],createElement:()=>element()},localStorage:{getItem:()=>0,setItem(){}},window:{addEventListener(){}},requestAnimationFrame(){},console,assert};
vm.createContext(box);
for(const file of ['fighters.js','techniques.js','melee.js','motion.js','powers.js','arena.js','warriors.js','anime.js'])vm.runInContext(fs.readFileSync(file,'utf8'),box,{filename:file});
const game=fs.readFileSync('game.js','utf8').replace('if(!drawIllustratedFighter(c,f,scale))','');
box.drawIllustratedPortrait=()=>false;
vm.runInContext(game,box,{filename:'game.js'});
vm.runInContext(`
const unique=new Set();let assignments=0;
for(const r of roster){const list=powersFor(r[0]);assert(list.length>0,r[0]);assert.equal(new Set(list.map(m=>m.id)).size,list.length);for(let at=0;at<list.length;at++){
const m=list[at];unique.add(m.name);assignments++;assert(m.cost>=0&&m.cost<=100);assert(m.damage>=0&&m.damage<=100);assert.equal(typeof m.origin,'string');assert(m.cooldown>0);
p=fighter(r,300,1);e=fighter(roster[18],480,-1);e.hp=1000;p.ki=100;playing=true;powerCD=0;shots=[];powerFX=[];castPower(at);assert(p.ki>=0&&p.ki<=100);assert(p.moveCooldowns[m.id]>0,r[0]+' / '+m.name);tickTechniquePreparation(p,.8);render();update(.016);assert(Number.isFinite(p.hp)&&Number.isFinite(e.hp));
}}
const names=n=>powersFor(n).map(m=>m.name);
assert(names('Goku Super Saiyajin 4').includes('Kamehameha ×10'));assert(!names('Goku').includes('Kamehameha ×10'));
assert(names('Gohan Beast').includes('Makankosappo'));assert(!names('Gohan').includes('Makankosappo'));
assert(names('Trunks do Futuro Super Saiyajin Rage').includes('Espada da Esperança'));assert(!names('Trunks Criança').some(n=>/Espada/.test(n)));
assert(!powersFor('Pan').some(m=>['beam','orb'].includes(m.type)));assert(powersFor('Mr. Satan').every(m=>m.cost===0));assert(!names('Cell Max').includes('Kamehameha'));
assert(!names('Gogeta').includes('Big Bang Kamehameha'));assert(names('Gogeta Super Saiyajin 4').includes('Big Bang Kamehameha'));
p=fighter(roster[18],300,1);e=fighter(roster[18],700,-1);playing=true;p.hp=50;p.ki=100;activateTechnique(p,e,{...technique('Test heal','heal',40,0),cooldown:15});tickTechniquePreparation(p,.8);assert.equal(p.hp,80);
p=fighter(roster[18],300,1);e=fighter(roster[18],700,-1);p.ki=100;activateTechnique(p,e,{...technique('Test teleport','teleport',15,0),cooldown:2});tickTechniquePreparation(p,.8);assert(Math.abs(p.x-e.x)<100);
p=fighter(roster[18],300,1);e=fighter(roster[18],700,-1);p.ki=100;activateTechnique(p,e,{...technique('Test stun','flash',20,0),cooldown:2});tickTechniquePreparation(p,.8);assert(e.stunned>0);
p=fighter(roster[18],300,1);e=fighter(roster[18],700,-1);p.ki=0;powerCD=0;assert.equal(castPower(0),false);assert.equal(p.ki,0);
console.log('PASS: '+unique.size+' unique techniques, '+assignments+' character/form assignments, all executed and rendered; form gates, no ki attacks for child Pan, costs, healing, teleport and stun.');
`,box);
assert.equal(depth,0);
