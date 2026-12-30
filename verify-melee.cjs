const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const gradient={addColorStop(){}};const context=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(o,k)=>o[k]??(()=>{})});
const nodes={},element=()=>({style:{},dataset:{},classList:{add(){},remove(){}},innerHTML:'',append(){},addEventListener(){},getContext:()=>context,querySelector:()=>element()});
const box={document:{querySelector:key=>nodes[key]??=element(),querySelectorAll:()=>[],createElement:()=>element()},localStorage:{getItem:()=>0,setItem(){}},window:{addEventListener(){}},requestAnimationFrame(){},console,assert,drawIllustratedPortrait:()=>false};
vm.createContext(box);for(const file of ['fighters.js','techniques.js','melee.js','motion.js','powers.js','arena.js','warriors.js','anime.js'])vm.runInContext(fs.readFileSync(file,'utf8'),box,{filename:file});
vm.runInContext(fs.readFileSync('game.js','utf8').replace('if(!drawIllustratedFighter(c,f,scale))',''),box,{filename:'game.js'});
vm.runInContext(`
const data=roster.find(r=>r[0]==='Goku');playing=true;selected=0;
function scene(distance=80){p=fighter(data,300,1);e=fighter(data,300+distance,-1)}
scene();assert(attack(p,e,false,'punch'));assert.equal(p.meleeAction.kind,'punch');assert.equal(attack(p,e,false,'kick'),false);tickMelee(p,.04);assert.equal(e.hp,100);assert(meleeExtension(p)<.01);tickMelee(p,.08);assert.equal(e.hp,91);assert(meleeExtension(p)>.9);for(let i=0;i<20;i++)tickMelee(p,.02);assert.equal(e.hp,91);assert.equal(p.meleeAction,null);assert.equal(p.punch,0);
scene();assert(attack(p,e,false,'kick'));assert.equal(p.meleeAction.kind,'kick');tickMelee(p,.15);assert.equal(e.hp,88);for(let i=0;i<25;i++)tickMelee(p,.02);assert.equal(e.hp,88);
scene(500);attack(p,e,false,'punch');for(let i=0;i<25;i++)tickMelee(p,.02);assert.equal(e.hp,100);
scene(-80);attack(p,e,false,'kick');for(let i=0;i<25;i++)tickMelee(p,.02);assert.equal(e.hp,100);
scene();e.y=180;attack(p,e,false,'punch');for(let i=0;i<25;i++)tickMelee(p,.02);assert.equal(e.hp,100);
scene();attack(p,e,false,'punch');p.stunned=1;tickMelee(p,.15);assert.equal(p.meleeAction,null);assert.equal(e.hp,100);
scene();attack(p,e,false,'punch');p.block=true;tickMelee(p,.15);assert.equal(p.meleeAction,null);assert.equal(e.hp,100);
scene(150);attack(p,e,false,'punch');tickMelee(p,.15);assert.equal(e.hp,100);scene(150);attack(p,e,false,'kick');tickMelee(p,.16);assert.equal(e.hp,88);
console.log('PASS: explicit punch/kick, preparation/contact/recovery, one hit per strike, no distant/backward/vertical phantom hits, interruption and kick reach.');
`,box);
