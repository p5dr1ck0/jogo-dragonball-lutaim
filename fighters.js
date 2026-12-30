// Character silhouettes stay consistent in portraits, combat and hit detection.
function look(name){
 let size=/^Pan$/.test(name)?.55:/Criança|Goten(?!ks)|Gotenks|Pan|Chaoz|Zen-Oh/.test(name)?.67:/Kuririn|Cabba/.test(name)?.84:/Broly|Toppo|Nappa|Cell Max|Omega/.test(name)?1.24:/Piccolo|Super 17|Tenshinhan/.test(name)?1.1:1;
 let style='goku';
 for(const [pattern,value] of [[/Vegeta/,'vegeta'],[/Gohan/,'gohan'],[/Gotenks/,'gotenks'],[/Trunks|Androide 17|Androide 18/,'curtain'],[/Raditz/,'raditz'],[/Yamcha/,'yamcha'],[/Broly|Kale/,'wild'],[/Caulifla|Kefla/,'fan'],[/Videl/,'pigtails'],[/Chi-Chi/,'bun'],[/Pan/,'bob'],[/Mr. Satan/,'curly'],[/Bardock/,'bardock'],[/Cabba/,'short'],[/Whis|Vados|Sacerdote/,'crest'],[/Zamasu/,'swept'],[/Androide 16/,'mohawk'],[/Piccolo|Cell|Boo|Bills|Champa|Dyspo|Gamma|Omega|Janemba/,'alien']])if(pattern.test(name)){style=value;break}
 if(/Super Saiyajin|Blue|Ultra Ego/.test(name))style=/Vegeta/.test(name)?'vegeta':/Trunks/.test(name)?'trunks-up':/Gohan/.test(name)?'gohan-up':/Gotenks/.test(name)?'gotenks':'super';
 if(/Saiyajin 2/.test(name))style=/Gohan/.test(name)?'gohan2':style+'2';
 if(/Saiyajin 3/.test(name))style='ss3';if(/Saiyajin 4/.test(name))style='ss4';if(/Beast/.test(name))style='beast';return {size,style};
}
const hairShapes={
 goku:[[-13,-78],[-29,-89],[-17,-94],[-35,-103],[-15,-102],[-20,-119],[-3,-109],[2,-126],[11,-108],[29,-115],[21,-98],[35,-99],[17,-83],[8,-94],[3,-87],[-4,-96]],
 bardock:[[-13,-78],[-32,-89],[-19,-95],[-36,-111],[-14,-106],[-11,-126],[0,-111],[13,-130],[17,-109],[36,-112],[25,-95],[17,-82],[4,-96]],
 vegeta:[[-13,-77],[-17,-101],[-15,-125],[-7,-116],[0,-143],[8,-121],[17,-132],[19,-105],[14,-77],[7,-93],[0,-88],[-5,-96]],
 gohan:[[-13,-78],[-18,-98],[-11,-114],[-7,-106],[0,-122],[9,-107],[20,-111],[16,-93],[20,-87],[10,-85],[4,-96],[-2,-87]],
 'gohan-up':[[-13,-78],[-19,-102],[-10,-124],[-3,-112],[4,-137],[11,-116],[23,-125],[19,-101],[14,-83],[5,-94],[0,-85]],
 gohan2:[[-13,-78],[-21,-101],[-13,-130],[-5,-114],[5,-152],[12,-121],[26,-135],[20,-102],[13,-83],[4,-103],[1,-81]],
 beast:[[-13,-78],[-27,-112],[-24,-143],[-10,-128],[-5,-176],[6,-149],[17,-168],[20,-132],[35,-145],[25,-107],[15,-82],[5,-108],[0,-83]],
 curtain:[[-14,-72],[-18,-91],[-12,-105],[1,-108],[16,-102],[21,-73],[10,-77],[6,-98],[0,-101],[-4,-81]],
 'trunks-up':[[-13,-79],[-21,-106],[-18,-131],[-8,-115],[-2,-143],[7,-120],[20,-137],[22,-108],[15,-80],[6,-103],[1,-86]],
 gotenks:[[-14,-80],[-29,-108],[-15,-104],[-17,-132],[-5,-118],[2,-145],[11,-121],[24,-136],[22,-107],[34,-111],[15,-80],[1,-93]],
 ss3:[[-13,-79],[-33,-68],[-52,-15],[-40,-28],[-44,8],[-25,-13],[-26,17],[-9,-7],[-3,-27],[13,-46],[20,-85],[26,-111],[12,-106],[4,-132],[-5,-115],[-20,-120]],
 ss4:[[-14,-78],[-33,-80],[-23,-94],[-39,-109],[-18,-105],[-23,-126],[-3,-115],[5,-135],[15,-116],[33,-124],[24,-102],[38,-96],[23,-88],[28,-68],[14,-76],[6,-94]],
 raditz:[[-14,-78],[-26,-92],[-38,-65],[-54,-3],[-42,-14],[-45,17],[-26,-9],[-15,4],[-10,-35],[18,-65],[26,-102],[16,-121],[4,-111],[-7,-128]],
 yamcha:[[-13,-76],[-25,-81],[-21,-94],[-29,-104],[-15,-103],[-7,-117],[4,-107],[18,-111],[24,-96],[18,-82],[22,-55],[8,-64],[4,-93],[-2,-83]],
 wild:[[-14,-78],[-30,-69],[-24,-91],[-38,-105],[-21,-105],[-25,-127],[-8,-117],[0,-139],[12,-119],[30,-133],[24,-110],[41,-109],[28,-92],[31,-71],[17,-79],[7,-94]],
 fan:[[-14,-78],[-37,-87],[-23,-98],[-45,-116],[-22,-112],[-24,-137],[-7,-122],[0,-144],[12,-121],[32,-136],[24,-111],[44,-113],[28,-94],[17,-81],[4,-93]],
 short:[[-13,-79],[-18,-101],[-9,-98],[-6,-115],[1,-106],[10,-118],[15,-102],[23,-105],[15,-81],[4,-92]],
 super:[[-14,-79],[-26,-102],[-15,-100],[-22,-126],[-7,-116],[-5,-144],[5,-126],[17,-145],[18,-119],[32,-130],[25,-104],[16,-81],[6,-102],[1,-88]],
 crest:[[-13,-82],[-13,-109],[-7,-139],[0,-158],[8,-139],[15,-105],[13,-83],[4,-99]],
 swept:[[-13,-80],[-20,-100],[-33,-111],[-20,-110],[-28,-128],[-5,-120],[1,-133],[18,-114],[20,-95],[13,-84],[3,-97]],
 bob:[[-15,-70],[-20,-94],[-11,-106],[8,-108],[20,-95],[21,-71],[10,-77],[6,-96],[-2,-94],[-8,-76]],
 mohawk:[[-8,-89],[-8,-118],[0,-131],[9,-119],[11,-88]]
};
function drawHair(c,name,hair,time,layer='front'){
 const {style}=look(name);let hc=({gold:'#ffe35b',silver:'#e2f4ff',green:'#82ef65',blue:'#30c8ff',red:'#f34350',purple:'#ad53ed',pink:'#ff88c8',black:'#121725'})[hair]||'#111725';
 if(/Trunks/.test(name)&&!/Saiyajin/.test(name))hc='#b5a0e2';if(/Androide 18/.test(name))hc='#efd591';if(/Androide 16/.test(name))hc='#e38d3a';
 function shape(pts,color){c.save();if(layer==='front'&&style!=='alien'){
 // Protect the entire face, even when a hair polygon overlaps it.
 c.beginPath();c.rect(-200,-220,400,440);c.ellipse(2,-80,12,13,-.15,0,Math.PI*2);c.clip('evenodd');
 }let g=c.createLinearGradient(-25,-140,24,-68);g.addColorStop(0,color);g.addColorStop(.55,color);g.addColorStop(1,color);c.fillStyle=g;c.strokeStyle='#070d18';c.lineWidth=.8;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fill();c.stroke();c.save();c.clip();c.strokeStyle=hair==='black'?'#59668233':'#ffffff44';c.lineWidth=1.4;for(let i=1;i<pts.length-2;i+=2){c.beginPath();c.moveTo(pts[i][0],pts[i][1]+4);c.lineTo(pts[i][0]*.35,-92);c.stroke()}c.restore();c.restore()}
 const trailing={
 raditz:[[-13,-103],[-35,-107],[-49,-85],[-70,-22],[-57,-33],[-63,9],[-45,-10],[-40,18],[-25,-8],[-21,-37],[-8,-71]],
 ss3:[[-13,-106],[-32,-101],[-48,-74],[-65,-12],[-51,-27],[-57,12],[-38,-10],[-32,18],[-18,-13],[-16,-44],[-5,-78]],
 ss4:[[-14,-103],[-35,-96],[-40,-72],[-34,-51],[-21,-62],[-17,-81]],
 yamcha:[[-11,-99],[-28,-90],[-35,-55],[-22,-65],[-19,-51],[-7,-76]],
 wild:[[-12,-109],[-35,-98],[-42,-67],[-28,-73],[-21,-58],[-9,-80]],
 curtain:[[-12,-101],[-21,-94],[-23,-66],[-13,-71],[-9,-84]],
 bob:[[-13,-99],[-23,-90],[-22,-63],[-12,-68],[-6,-84]]
 };
 if(layer==='back'){if(trailing[style]){c.save();c.translate(Math.sin(time*5)*1.5-3,0);shape(trailing[style],hc);c.restore()}return}
 if(style==='alien'){if(/Piccolo/.test(name)){c.strokeStyle='#82d66c';c.lineWidth=3;for(const x of [-9,9]){c.beginPath();c.moveTo(x,-91);c.quadraticCurveTo(x*2,-115,x*2+8,-104);c.stroke()}}else if(/Cell/.test(name))shape([[-14,-78],[-23,-136],[-6,-118],[7,-118],[23,-136],[14,-78]],'#6fba50');else if(/Bills|Champa|Dyspo/.test(name))shape([[-14,-86],[-18,-137],[-4,-101],[8,-102],[23,-136],[14,-82]],'#a481cf');else if(/Boo/.test(name))shape([[-7,-91],[-9,-121],[-29,-125],[-24,-132],[2,-125],[9,-91]],'#f18dbd');else if(/Gamma/.test(name))shape([[-12,-81],[-14,-104],[0,-114],[16,-96],[13,-80]],'#c1c9cf');else if(/Janemba|Omega/.test(name))shape([[-14,-80],[-27,-114],[-7,-100],[5,-101],[23,-119],[14,-79]],hc);return}
 if(hair==='bald')return;
 if(style==='curly'){c.fillStyle='#181522';for(let i=0;i<9;i++){c.beginPath();c.arc(-16+i*4,-92-Math.sin(i/8*Math.PI)*12,7,0,7);c.fill()}return}
 if(style==='pigtails'||style==='bun'){shape(hairShapes.bob,hc);c.fillStyle=hc;for(const x of style==='bun'?[-6]:[-22,22]){c.beginPath();c.ellipse(x,style==='bun'?-113:-83,8,style==='bun'?9:18,0,0,7);c.fill()}return}
 const crowns={
 raditz:[[-14,-86],[-22,-103],[-32,-118],[-13,-111],[-16,-132],[-1,-117],[9,-137],[15,-116],[29,-121],[21,-103],[13,-92],[4,-103],[-3,-95]],
 ss3:[[-14,-88],[-24,-109],[-14,-107],[-18,-128],[-4,-117],[4,-140],[12,-119],[25,-130],[20,-107],[14,-93],[4,-103],[-4,-96]]
 };
 let pts=crowns[style]||hairShapes[style]||hairShapes[style.replace(/2$/,'')]||hairShapes.goku;
 if(style.endsWith('2')&&style!=='gohan2')pts=pts.map(([x,y])=>[x,y<-100?y-9:y]);
 shape(pts,hc);
 if(/Bardock/.test(name)){c.fillStyle='#bc3646';c.fillRect(-14,-91,29,5)}
 if(/Pan/.test(name)){c.fillStyle='#ec643b';c.beginPath();c.ellipse(0,-101,20,8,0,0,7);c.fill()}
}
function drawFace(c,name,skin){
 c.save();
 // A clear side-facing silhouette with bright anime eyes and a visible jaw.
 c.fillStyle=skin;c.beginPath();c.moveTo(6,-91);c.lineTo(13,-87);c.lineTo(16,-79);c.lineTo(12,-78);c.lineTo(11,-72);c.lineTo(4,-69);c.lineTo(-3,-74);c.closePath();c.fill();
 c.fillStyle='#f7fbff';c.beginPath();c.moveTo(1,-86);c.lineTo(12,-83);c.lineTo(8,-79);c.lineTo(2,-80);c.closePath();c.fill();c.fillStyle=/Saiyajin|Instinto/.test(name)?'#63e9e4':'#151c2c';c.fillRect(8,-83,2,3);
 c.strokeStyle='#070b14';c.lineWidth=2;c.beginPath();c.moveTo(0,-88);c.lineTo(12,-84);c.stroke();c.strokeStyle='#b4bfd3';c.lineWidth=1;c.beginPath();c.moveTo(7,-74);c.lineTo(11,-74);c.stroke();
 if(/Raditz/.test(name)){c.fillStyle='#79db8588';c.strokeStyle='#bbffc9';c.lineWidth=1;c.fillRect(2,-88,13,9);c.strokeRect(2,-88,13,9);c.fillStyle='#e7e4d8';c.fillRect(-4,-88,5,8)}
 if(/Mr. Satan/.test(name)){c.strokeStyle='#080b13';c.lineWidth=3;c.beginPath();c.moveTo(4,-76);c.lineTo(7,-78);c.lineTo(13,-76);c.stroke()}
 c.restore();
}
function drawDetails(c,name,color,time){
 c.save();c.lineWidth=1.2;c.strokeStyle='#060c2080';for(let i=0;i<3;i++){c.beginPath();c.moveTo(-9,-58+i*6);c.lineTo(7,-54+i*6);c.stroke()}
 if(/Goku|Goten|Yamcha/.test(name)){c.fillStyle='#eee6cd';c.beginPath();c.arc(8,-56,5,0,7);c.fill();c.fillStyle='#1c2635';c.font='bold 7px sans-serif';c.fillText('亀',4,-53)}
 if(/Trunks do Futuro/.test(name)){c.strokeStyle='#cbd4de';c.lineWidth=4;c.beginPath();c.moveTo(-21,-103);c.lineTo(14,-31);c.stroke();c.strokeStyle='#674733';c.lineWidth=6;c.beginPath();c.moveTo(-25,-110);c.lineTo(-18,-94);c.stroke()}
 if(/Majin/.test(name)){c.fillStyle='#111';c.font='bold 8px serif';c.fillText('M',-3,-90)}
 if(/Raditz|Nappa|Bardock/.test(name)){
 c.fillStyle=/Bardock/.test(name)?'#406953':'#8e6847';c.strokeStyle='#151925';c.lineWidth=2;
 for(const x of [-15,8]){c.beginPath();c.moveTo(x,-70);c.lineTo(x+12,-67);c.lineTo(x+13,-57);c.lineTo(x,-59);c.closePath();c.fill();c.stroke()}
 c.fillRect(-8,-57,17,15);c.strokeRect(-8,-57,17,15);c.strokeStyle='#e6c492';c.lineWidth=1;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-7,-53+i*4);c.lineTo(8,-53+i*4);c.stroke()}
 }
 if(/Saiyajin 4/.test(name)){c.strokeStyle='#b83b65';c.lineWidth=11;c.beginPath();c.moveTo(-8,-61);c.lineTo(-8,-44);c.moveTo(8,-61);c.lineTo(8,-44);c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(-10,-38);c.bezierCurveTo(-58,-23,-50,-7,-33,-20);c.stroke()}
 if(/Saiyajin 2|Beast|Blue Evolution|Ultra Ego/.test(name)){c.strokeStyle='#b9e8ff';c.shadowColor='#70baff';c.shadowBlur=12;c.lineWidth=1.5;for(let j=0;j<2;j++){let x=j?-28:30;c.beginPath();c.moveTo(x,-122);c.lineTo(x+Math.sin(time*22+j)*9,-98);c.lineTo(x-5,-85);c.lineTo(x+8,-61);c.stroke()}}
 c.restore();
}

