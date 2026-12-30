const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let depth=0,draws=[];
const gradient={addColorStop(){}};
const context=new Proxy({
 save(){depth++},restore(){assert(--depth>=0)},createRadialGradient:()=>gradient,createLinearGradient:()=>gradient,
 drawImage(image,sx,sy,sw,sh,dx,dy,dw,dh){if(sw===undefined){assert.equal(image.width,1100);assert.equal(image.height,600);assert(Number.isFinite(sx)&&Number.isFinite(sy));return}assert(sx>=0&&sy>=0&&sw>0&&sh>0);assert(sx+sw<=image.naturalWidth+.001&&sy+sh<=image.naturalHeight+.001);assert(dw>0&&dh>0);draws.push({src:image.src,dw,dh})}
},{get:(object,key)=>object[key]??((...args)=>args.forEach(v=>{if(typeof v==='number')assert(Number.isFinite(v),'Invalid '+key)}))});
const nodes={};
const element=()=>({style:{},dataset:{},classList:{add(){},remove(){}},innerHTML:'',append(){},addEventListener(){},getContext:()=>context,querySelector:()=>element()});
class LocalImage{
 set src(file){this.file=file;assert(fs.existsSync(file));const meta=JSON.parse(fs.readFileSync(file.replace('.png','.json'),'utf8').replace(/^\uFEFF/,''));this.naturalWidth=meta.width;this.naturalHeight=meta.height;this.complete=true}
 get src(){return this.file}
}
const sandbox={Image:LocalImage,document:{getElementById:id=>nodes['#'+id]??=element(),querySelector:key=>nodes[key]??=element(),querySelectorAll:()=>[],createElement:()=>element()},localStorage:{getItem:()=>0,setItem(){}},window:{addEventListener(){}},requestAnimationFrame(){},setTimeout(){return 1},clearTimeout(){},console,assert};
vm.createContext(sandbox);
for(const file of ['fighters.js','techniques.js','melee.js','motion.js','powers.js','arena.js','warriors.js','anime.js','sprite-manifest.js','illustrations.js','anime-effects.js','guests.js','game.js'])vm.runInContext(fs.readFileSync(file,'utf8'),sandbox,{filename:file});
vm.runInContext(`
assert.equal(ART_NAMES.length,112);
assert.equal(REFERENCE_GUEST_FRAMES.length,9);
for(const name of REFERENCE_GUEST_NAMES){
 const actor=fighter([name,'#ffcc66','black'],300,1),target=fighter(roster[18],600,-1);
 assert(illustratedFrame(actor).guest);assert.equal(illustratedFrame(actor).pose,0);
 for(const kind of ['punch','kick']){actor.cd=0;assert(startMelee(actor,target,kind));actor.meleeAction.elapsed=actor.meleeAction.duration*.45;const frame=illustratedFrame(actor);assert(frame.guest&&frame.physical);assert.equal(frame.pose,kind==='kick'?2:1);for(const dir of [-1,1]){actor.dir=dir;drawF(ctx,actor);drawHudPortrait('portrait-enemy',actor)}actor.meleeAction.elapsed=actor.meleeAction.duration;tickMelee(actor,0);assert.equal(illustratedFrame(actor).pose,0)}
 assert(illustratedFrame(actor,true).guest);
}

assert.equal(MELEE_FRAMES.length,7);assert(MELEE_FRAMES.every(frames=>frames.length===32));
for(const r of roster){const actor=fighter(r,200,1),target=fighter(roster[18],600,-1);for(const kind of ['punch','kick']){actor.cd=0;assert(startMelee(actor,target,kind));actor.meleeAction.elapsed=actor.meleeAction.duration*.45;const frame=illustratedFrame(actor);assert(frame.physical,r[0]+' / '+kind);if(r[0]==='Goku')assert.equal(frame.pose,kind==='kick'?2:1);else assert(frame.image.src.includes('melee-'));drawIllustratedFighter(ctx,actor);actor.meleeAction.elapsed=actor.meleeAction.duration;tickMelee(actor,0);assert(!illustratedFrame(actor).physical)}}
assert.equal(EFFECT_FRAMES.length,8);for(let i=0;i<8;i++)assert(effectTexture(ctx,i,0,0,100,100));
for(const effect of ['needle','spiral','heavy',undefined])assert(drawAnimePowerEffect(ctx,{type:'beam',effect,x:300,y:340,dir:1,color:'#8eeaff',name:'Kamehameha',life:.35,max:.7,actor:p,target:e}));
for(const type of ['sword','nova','flash','heal'])assert(drawAnimePowerEffect(ctx,{type,x:300,y:340,dir:1,color:'#8eeaff',name:'Effect',life:.35,max:.7,actor:p,target:e}));
for(const kind of ['disc','ring','orb'])assert(drawAnimeProjectile(ctx,{kind,x:300,y:340,dir:1,color:'#9deaff',big:false}));
assert(drawAnimeImpact(ctx,{life:.15,max:.3}));
for(const r of roster){const f=fighter(r,200,1);assert(illustratedFrame(f),'Missing '+r[0]);for(const dir of [-1,1]){f.dir=dir;assert(drawIllustratedFighter(ctx,f));drawHudPortrait('portrait-player',f)}}
const pan=fighter(roster.find(r=>r[0]==='Pan'),200,1);assert.equal(pan.size,.55);assert(illustratedFrame(pan).image.src.includes('pan-child'));
for(const r of roster.filter(r=>/^Trunks do Futuro/.test(r[0]))){p=fighter(r,200,1);playing=true;p.ki=100;p.cd=0;powerCD=0;assert(illustratedFrame(p).image.src.includes('trunks-sword'));const at=powersFor(r[0]).findIndex(m=>/Espada/.test(m.name));assert(at>=0);castPower(at);tickTechniquePreparation(p,.8);assert(p.swordSwing>0);drawF(ctx,p)}
const goku=fighter(roster.find(r=>r[0]==='Goku'),200,1);for(const pose of ['idle','punch','kick','cast','block','charge','fly','hurt']){goku.punch=pose==='punch'||pose==='kick'?.2:0;goku.combo=pose==='kick'?3:1;goku.cast=pose==='cast'?.2:0;goku.block=pose==='block';goku.charge=pose==='charge';goku.flying=pose==='fly';goku.hurt=pose==='hurt'?.2:0;assert(drawIllustratedFighter(ctx,goku))}
start();e.hp=1000;for(let i=0;i<100;i++){keys.d=i<35;keys.j=i>35;update(.016);render()}finish(true);assert.equal(wins,1);wins=4;finish(true);assert.equal(wins,5);assert(document.querySelector('#odesc').textContent.includes('Novo lutador'));
`,sandbox);
assert.equal(depth,0);
assert(draws.length>230);
console.log('PASS: 112 illustrations and punch/kick mappings, 8 Goku poses, child Pan, Trunks sword forms/attack, image bounds, portraits, combat, and unlock after 5 wins.');
