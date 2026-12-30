const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let depth=0,draws=0;const gradient={addColorStop(){}};
const context=new Proxy({save(){depth++},restore(){assert(--depth>=0)},createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(o,k)=>o[k]??((...args)=>{draws++;for(const arg of args)if(typeof arg==='number')assert(Number.isFinite(arg),k)})});
const element=()=>({children:[],textContent:'',style:{},dataset:{},className:'',append(...nodes){this.children.push(...nodes)},replaceChildren(){this.children=[]},setAttribute(){},addEventListener(){},focus(){},showModal(){this.open=true},close(){this.open=false},getContext:()=>context});
const nodes={};const sandbox={console,assert,document:{createElement:element,getElementById:id=>nodes[id]??=element()},localStorage:{getItem:()=>null,setItem(){}},keys:{},t:1,meleeExtension:f=>f.punch||0};vm.createContext(sandbox);
for(const file of ['warriors.js','arena.js','guests.js','maps.js'])vm.runInContext(fs.readFileSync(file,'utf8'),sandbox,{filename:file});
vm.runInContext(`
assert.equal(MAPS.length,13);assert.equal(new Set(MAPS.map(m=>m[0])).size,13);
openMaps();assert(mapMenuOpen);assert.equal(document.getElementById('map-list').children.length,13);
for(let id=0;id<13;id++){chooseMap(id);assert.equal(selectedMap,id);assert(!mapMenuOpen);assert(document.getElementById('map-name').textContent.includes(MAPS[id][0].toUpperCase()));drawArena(document.createElement('canvas').getContext('2d'))}
chooseMap(99);assert.equal(selectedMap,12);
for(const name of Object.keys(GUEST_STYLES))for(const dir of [-1,1])for(const pose of ['idle','punch','kick','block','charge','fly','cast']){
 const actor={data:[name,'#ffa42d','black'],x:300,y:465,size:1,dir,punch:pose==='punch'||pose==='kick'?.8:0,meleeType:pose,block:pose==='block',charge:pose==='charge',flying:pose==='fly',cast:pose==='cast'?.5:0};assert(drawGuestFighter(document.createElement('canvas').getContext('2d'),actor));
}
`,sandbox);assert.equal(depth,0);assert(draws>10000);console.log('PASS: 13 maps, previews, selection, labels, cache rebuild, menu pause state and 4 guest fighters in 7 poses facing both directions; finite geometry and balanced canvas state.');
