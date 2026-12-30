// Techniques from the animated series/films, with manga-only forms explicitly marked.
// Names can differ between Portuguese dubs. Damage, timers and costs are game adaptations.
const technique=(name,type,cost,damage,color='#7fdcff',origin='Dragon Ball Z',extra={})=>({id:name,name,type,cost,damage,color,origin,...extra});
function characterTechniques(name){
 const b=(n,c='#7fdcff',d=26,o='Dragon Ball Z',x={})=>technique(n,'beam',30,d,c,o,x);
 const o=(n,c='#ffdc6b',d=22,origin='Dragon Ball Z',x={})=>technique(n,'orb',25,d,c,origin,x);
 const r=(n,d=20,origin='Dragon Ball Z',x={})=>technique(n,'rush',15,d,'#ffe2a6',origin,x);
 const n=(name,c='#d1b1ff',d=34,origin='Dragon Ball Z',x={})=>technique(name,'nova',50,d,c,origin,x);
 const s=(name,type,cost,color,origin='Dragon Ball Z',x={})=>technique(name,type,cost,0,color,origin,x);
 const heal=()=>s('Regeneração','heal',40,'#96ef9e','Dragon Ball Z',{cooldown:15});
 const flash=()=>s('Taiyoken','flash',20,'#fff5ba','Dragon Ball',{duration:2});
 const after=()=>s('Zanzoken — Imagem Residual','dodge',20,'#a1e6ff','Dragon Ball',{duration:4});
 const ki=()=>technique('Disparos de Ki','barrage',15,18,'#ffdb70');
 const sword=()=>technique('Golpe de Espada','sword',20,28,'#cbf3ff');
 const ss=/Super Saiyajin|Blue|Majin/.test(name),gt=/Saiyajin 4/.test(name);let a=[];
 if(/^Goku Black/.test(name)){
 a=[b('Kamehameha Negro','#e578db',28,'Dragon Ball Super'),technique('Lâmina de Ki','sword',25,26,'#ed8ae6','Dragon Ball Super'),s('Teletransporte','teleport',15,'#eeadfa','Dragon Ball Super'),ki()];
 if(/Rosé/.test(name))a.push(technique('Foice de Ki','sword',40,38,'#fa8de9','Dragon Ball Super'),s('Fenda Espacial','clone',45,'#d989ef','Dragon Ball Super'));
 }else if(/^Goku/.test(name)){
 a=[b('Kamehameha'),b('Super Kamehameha','#75d9ff',33),b('Kamehameha Curvo','#9eeaff',26,'Dragon Ball',{homing:true}),technique('Kamehameha pelos Pés','propel',25,22,'#8ee6ff','Dragon Ball'),s('Teletransporte','teleport',15,'#e1f5ff'),technique('Kamehameha com Teletransporte','warpbeam',45,38,'#79dcff'),flash(),after(),ki()];
 if(name==='Goku')a.push(s('Kaioken','boost',25,'#ff575e','Dragon Ball Z',{duration:8}),technique('Genki Dama','orb',75,52,'#a6edff','Dragon Ball Z',{big:true,cooldown:15}),s('Mafuba','seal',45,'#89edb0','Dragon Ball Super',{duration:4}));
 if(/Saiyajin 3|Saiyajin 4/.test(name))a.push(technique('Punho do Dragão','dragon',55,42,'#ffcf55',gt?'Dragon Ball GT':'Filme: O Ataque do Dragão'));
 if(gt)a.push(b('Kamehameha ×10','#ee7057',43,'Dragon Ball GT'));
 if(/God$/.test(name))a.push(s('God Bind','bind',30,'#ff8b6c','Filme: Dragon Ball Super: Broly',{duration:3}));
 if(/Blue/.test(name))a.push(b('Kamehameha Divino','#4acfff',39,'Dragon Ball Super'));
 if(/Kaioken/.test(name))a.push(s('Kaioken ×20','boost',35,'#ff5a65','Dragon Ball Super',{duration:8}));
 if(/Instinto/.test(name))a.push(s('Esquiva do Instinto Superior','dodge',30,'#d8f2ff','Dragon Ball Super',{duration:6}),technique('Kamehameha Deslizante','warpbeam',50,41,'#c5f0ff','Dragon Ball Super'));
 }else if(/^Baby Vegeta/.test(name)){
 a=[b('Galick Ho Reverso','#e4536a',32,'Dragon Ball GT'),technique('Revenge Death Ball','orb',70,48,'#8a263e','Dragon Ball GT',{big:true}),ki()];
 }else if(/^Vegeta/.test(name)){
 a=[b('Galick Ho','#bb85ed'),o('Big Bang Attack','#6dcfff',29),b('Final Flash','#ffe15b',38),technique('Rajada Contínua de Ki','barrage',25,27,'#ffdb6b'),n('Onda Explosiva','#ffe59b',27)];
 if(/Majin|Saiyajin 2|Blue/.test(name))a.push(n('Explosão Final','#fff1a5',52,'Dragon Ball Z',{healthCost:25,cooldown:18}));
 if(gt)a.push(b('Final Shine Attack','#b7f4a4',43,'Dragon Ball GT'));
 if(/God/.test(name))a.push(s('Imobilização de Ki','bind',30,'#f58779','Filme: Dragon Ball Super: Broly'));
 if(/Ultra Ego/.test(name))a.push(n('Hakai','#b56de8',46,'Dragon Ball Super — mangá'),s('Ultra Ego','boost',35,'#b878eb','Dragon Ball Super — mangá',{duration:8}));
 }else if(/^Gohan/.test(name)){
 a=[b('Masenko','#ffe174',26),b('Kamehameha'),ki(),after()];
 if(/Criança/.test(name))a.push(r('Investida Furiosa',25));else a.push(b('Super Kamehameha','#a4e7ff',35));
 if(/Criança.*Saiyajin 2/.test(name))a.push(b('Kamehameha Pai e Filho','#b6edff',46));
 if(/Beast/.test(name))a.push(b('Makankosappo','#ddb0ff',47,'Filme: Dragon Ball Super: Super Hero',{effect:'spiral'}));
 }else if(/^Gotenks/.test(name)){
 a=[technique('Super Fantasmas Kamikaze','ghost',40,32,'#e4ffff'),technique('Donuts Galácticos','ring',25,19,'#ffdc57',{},{duration:2}),technique('Mísseis Contínuos de Morrer','barrage',25,27,'#ffeb88'),r('Super Soco',22),r('Chutes Contínuos',24)];
 if(/Saiyajin 3/.test(name))a.push(b('Super Kamehameha','#8ce5ff',37),technique('Ultra Buu Buu Volleyball','volley',40,34,'#fff0a1'));
 }else if(/^Goten/.test(name)){
 a=[b('Kamehameha'),ki(),r('Chutes de Goten',20),r('Socos de Goten',18)];
 }else if(/^Trunks do Futuro/.test(name)){
 a=[sword(),technique('Corte Relâmpago de Espada','sword',30,32,'#bceeff'),o('Burning Attack','#ffce6a',27),b('Buster Cannon','#8fcaff',29),b('Finish Buster','#ffd977',31),ki()];
 if(/Saiyajin/.test(name))a.push(b('Heat Dome Attack','#ffd58a',39));
 if(/Rage/.test(name))a.push(technique('Espada da Esperança','sword',65,51,'#a4eaff','Dragon Ball Super',{big:true,cooldown:15}));
 }else if(/^Trunks Criança/.test(name)){
 a=[b('Double Buster','#f4d36e'),ki(),r('Ataque Surpresa',20)];
 }else if(/^Piccolo/.test(name)){
 a=[b('Makankosappo','#dcb0ff',34,'Dragon Ball Z',{effect:'spiral'}),technique('Granada Infernal','barrage',40,35,'#eced9a'),b('Masenko','#ffe27c'),n('Chobakuretsumaha','#b8ef98',35),b('Raio pela Boca','#f1c8ff',28),b('Raios pelos Olhos','#e9b8ff',19),technique('Braços Elásticos','grapple',20,20,'#94dd8d'),s('Gigantificação','giant',35,'#aad68d','Dragon Ball',{duration:7}),heal(),after(),s('Mafuba Reverso','guard',25,'#8df0b5','Dragon Ball')];
 }else if(/^Kuririn/.test(name)){
 a=[technique('Kienzan','disc',25,29,'#fff075'),technique('Kienzan Múltiplo','discs',45,37,'#fff075','Dragon Ball Super'),flash(),s('Taiyoken ×100','flash',35,'#fff9d0','Dragon Ball Super',{duration:3}),b('Kamehameha'),technique('Disparo de Ki Disperso','barrage',25,27,'#ffef99'),after()];
 }else if(/^Tenshinhan/.test(name)){
 a=[b('Dodonpa','#ffdf71'),flash(),b('Kikoho','#ffe5a1',36,'Dragon Ball',{effect:'triangle',healthCost:4}),b('Shin Kikoho','#ffeda8',48,'Dragon Ball Z',{effect:'triangle',healthCost:12}),r('Haikyu-Ken',25,'Dragon Ball'),s('Shishin no Ken — Quatro Corpos','clone',35,'#c8e5ff','Dragon Ball'),s('Shiyo-Ken — Quatro Braços','boost',25,'#e4d7b8','Dragon Ball'),b('Raio do Terceiro Olho','#fff0a6',20,'Dragon Ball'),s('Mafuba','seal',45,'#99e6ad','Dragon Ball')];
 }else if(/^Chaoz/.test(name)){
 a=[b('Dodonpa','#ffe88f',22,'Dragon Ball'),s('Telecinese','bind',25,'#d8ebff','Dragon Ball'),n('Autodestruição','#fff0c9',52,'Dragon Ball Z',{healthCost:65,cooldown:20})];
 }else if(/^Yamcha/.test(name)){
 a=[r('Rogafufuken — Punho do Lobo',25,'Dragon Ball'),r('Shin Rogafufuken',31,'Dragon Ball'),technique('Sokidan','homing',30,29,'#a0dfff','Dragon Ball'),b('Kamehameha'),after()];
 }else if(/^Mestre Kame/.test(name)){
 a=[b('Kamehameha'),b('Kamehameha Poder Máximo','#b1e8ff',38,'Dragon Ball'),s('Mafuba','seal',45,'#a8e6ac','Dragon Ball'),s('Bankoku Bikkuri Sho','bind',30,'#ffffae','Dragon Ball'),r('Suiken — Estilo Bêbado',22,'Dragon Ball'),after(),s('Hipnose','bind',25,'#dcbbee','Dragon Ball'),r('Jan-Ken',19,'Dragon Ball')];
 }else if(/^Freeza/.test(name)){
 a=[b('Raio da Morte','#f3a1da',27),technique('Raios da Morte Contínuos','barrage',35,33,'#f890d6'),technique('Bola da Morte','orb',65,46,'#fa9b51','Dragon Ball Z',{big:true}),technique('Discos da Morte','discs',40,36,'#ee8be3'),s('Telecinese','bind',25,'#dcb9f2'),r('Golpe de Cauda',23),n('Onda Explosiva','#e2a5ed',32)];
 }else if(/^Cooler/.test(name)){
 a=[b('Raio da Morte','#e394db',28,'Filme: Uma Vingança para Freeza'),technique('Supernova','orb',70,49,'#ffa44d','Filme: Uma Vingança para Freeza',{big:true}),r('Investida de Cooler',28,'Filme: Uma Vingança para Freeza'),ki()];
 }else if(/^Cell Max/.test(name)){
 a=[b('Raio pela Boca','#eaa1ff',35,'Filme: Dragon Ball Super: Super Hero'),technique('Raios pelas Costas','barrage',35,35,'#d2a4ff','Filme: Dragon Ball Super: Super Hero'),r('Golpe de Cauda',29,'Filme: Dragon Ball Super: Super Hero'),n('Esfera de Energia Gigante','#d9adff',43,'Filme: Dragon Ball Super: Super Hero')];
 }else if(/^Cell/.test(name)){
 a=[b('Kamehameha'),b('Kamehameha do Sistema Solar','#b7dfff',47),flash(),heal(),s('Barreira de Energia','guard',25,'#bbefbc'),s('Teletransporte','teleport',20,'#d9eeff'),s('Telecinese','bind',25,'#b7d5ed'),technique('Cell Juniors','summon',40,30,'#9bc9ff'),n('Autodestruição','#ffffcf',58,'Dragon Ball Z',{healthCost:75,cooldown:20})];
 }else if(/Boo/.test(name)){
 a=[heal(),b('Kamehameha','#f59fdf',29),technique('Bola de Destruição','orb',65,46,'#f1a4e8','Dragon Ball Z',{big:true}),technique('Absorção','drain',40,26,'#f7a1cf'),technique('Braços Elásticos','grapple',20,22,'#ffa2cb'),n('Explosão de Ki','#efb6ed',35)];
 if(!/^Kid/.test(name))a.push(s('Raio de Chocolate','candy',35,'#ffb1e7','Dragon Ball Z',{duration:3}),s('Cura','heal',35,'#ffbadd'));
 }else if(/^Broly Z/.test(name)){
 a=[o('Eraser Cannon','#abf76a',29,'Filme: O Poder Invencível'),technique('Gigantic Meteor','orb',70,49,'#8ef56b','Filme: O Poder Invencível',{big:true}),s('Barreira de Ki','guard',25,'#a8f591','Filme: O Poder Invencível'),r('Investida de Broly',30,'Filme: O Poder Invencível')];
 }else if(/^Broly Super/.test(name)){
 a=[o('Rajada de Energia de Broly','#9af16e',29,'Filme: Dragon Ball Super: Broly'),b('Raio pela Boca','#a9ff72',36,'Filme: Dragon Ball Super: Broly'),r('Golpes de Broly',29,'Filme: Dragon Ball Super: Broly'),technique('Esfera de Energia Gigante','orb',65,47,'#87f36b','Filme: Dragon Ball Super: Broly',{big:true})];
 }else if(/^Kale/.test(name)){
 a=[b('Raio pela Boca','#9aec76',31,'Dragon Ball Super'),o('Esfera de Ki','#9aea6b',26,'Dragon Ball Super'),r('Investida de Kale',27,'Dragon Ball Super'),ki()];
 }else if(/^Gogeta/.test(name)){
 a=[b('Kamehameha'),r('Combinação de Gogeta',27,'Filmes'),ki()];
 if(gt)a.push(b('Big Bang Kamehameha','#8de3ff',49,'Dragon Ball GT'),s('Clones de Gogeta','clone',30,'#bce9ff','Dragon Ball GT'));
 else a.push(technique('Stardust Breaker — Soul Punisher','orb',55,43,'#ffc8ef','Filmes'),b('Kamehameha Poder Máximo','#78d9ff',44,'Filme: Dragon Ball Super: Broly'));
 if(/Blue/.test(name))a.push(technique('Stardust Fall','barrage',40,37,'#c0f1ff','Filme: Dragon Ball Super: Broly'));
 }else if(/^Vegetto/.test(name)){
 a=[b('Kamehameha'),technique('Espada de Ki','sword',30,31,'#ffe98b'),r('Combinação de Chutes',28),ki()];
 if(/Blue/.test(name))a.push(b('Final Kamehameha','#85ddff',49,'Dragon Ball Super'));else a.push(b('Banshee Blast','#fbeab2',32));
 }else if(/^Kefla/.test(name)){
 a=[b('Gigantic Burst','#b8fa77',43,'Dragon Ball Super'),technique('Rajada de Raios de Ki','barrage',35,33,'#ed7989','Dragon Ball Super'),r('Combinação de Kefla',29,'Dragon Ball Super')];
 }else if(/^Caulifla/.test(name)){
 a=[o('Crush Cannon','#f57486',27,'Dragon Ball Super'),r('Combinação de Caulifla',25,'Dragon Ball Super'),ki()];
 }else if(/^Cabba/.test(name)){
 a=[b('Galick Cannon','#ffe26b',28,'Dragon Ball Super'),r('Combinação de Cabba',23,'Dragon Ball Super'),ki()];
 }else if(/^Bardock/.test(name)){
 a=[o('Final Spirit Cannon','#8bdfff',32,'Especial: O Pai de Goku'),r('Combinação de Bardock',25,'Especial: O Pai de Goku'),ki()];
 }else if(/^Raditz/.test(name)){
 a=[b('Double Sunday','#ba8def',30),o('Saturday Crush','#e8a0f2',26),r('Combinação de Raditz',23),ki()];
 }else if(/^Nappa/.test(name)){
 a=[b('Break Cannon','#ffe9a7',33),n('Explosão de Dois Dedos','#ffd6a2',37),r('Golpe de Nappa',27),ki()];
 }else if(/^Super 17/.test(name)){
 a=[b('Hell Storm','#d3a7ff',36,'Dragon Ball GT'),technique('Flash Bomber','barrage',40,36,'#efc7ff','Dragon Ball GT'),s('Absorção de Energia','absorb',20,'#a4eddb','Dragon Ball GT',{duration:6}),n('Electro Eclipse Bomb','#8a84d5',44,'Dragon Ball GT')];
 }else if(/^Androide 16/.test(name)){
 a=[b('Hell Flash','#ffd394',41),r('Hell Dunk',32),technique('Punho Foguete','homing',25,27,'#ffd28e'),n('Autodestruição','#fff0bb',58,'Dragon Ball Z',{healthCost:85,cooldown:20})];
 }else if(/^Androide 17/.test(name)){
 a=[b('Power Blitz','#94dcf8'),s('Barreira de Energia','guard',25,'#9adcc9'),technique('Barreira Explosiva','nova',45,34,'#a3e4d4','Dragon Ball Super'),ki()];
 }else if(/^Androide 18/.test(name)){
 a=[b('Power Blitz','#ffd695'),technique('Kienzan','disc',30,29,'#ffec97'),r('Combinação de Chutes',25),ki()];
 }else if(/^Hit/.test(name)){
 a=[technique('Salto Temporal','timeskip',30,29,'#c29be5','Dragon Ball Super'),s('Prisão do Tempo','bind',40,'#c7a8f0','Dragon Ball Super',{duration:3}),technique('Golpe de Assassinato','timeskip',45,37,'#d4b5ee','Dragon Ball Super')];
 }else if(/^Jiren/.test(name)){
 a=[o('Power Impact','#ff945e',33,'Dragon Ball Super'),b('Raio de Energia','#ffb995',35,'Dragon Ball Super'),s('Pressão de Ki','guard',25,'#ffd9b4','Dragon Ball Super'),r('Combinação de Jiren',31,'Dragon Ball Super')];
 }else if(/^Bills|^Champa/.test(name)){
 a=[o('Esfera da Destruição','#be80ec',35,'Dragon Ball Super'),n('Hakai','#bc83e9',49,'Dragon Ball Super'),s('Barreira de Ki','guard',25,'#c89bee','Dragon Ball Super'),r('Golpe de Destruidor',30,'Dragon Ball Super')];
 }else if(/^Toppo/.test(name)){
 a=[technique('Justice Flash','barrage',30,30,'#ffdf99','Dragon Ball Super'),technique('Justice Tornado','rush',30,29,'#f6e4b7','Dragon Ball Super'),n('Hakai','#b780e9',46,'Dragon Ball Super')];
 }else if(/^Zamasu/.test(name)){
 a=[technique('Lâmina Divina','sword',25,28,'#e4a5ff','Dragon Ball Super'),b('Relâmpago Absoluto','#d2a0f4',36,'Dragon Ball Super'),s('Regeneração','heal',45,'#d7b2fa','Dragon Ball Super',{cooldown:15}),ki()];
 if(/Fundido/.test(name))a.push(technique('Lâminas do Julgamento','barrage',40,37,'#e8c1ff','Dragon Ball Super'));
 }else if(/^Omega/.test(name)){
 a=[technique('Bola de Energia Negativa','orb',70,49,'#c76484','Dragon Ball GT',{big:true}),technique('Espinhos do Dragão','barrage',35,32,'#e6c7dd','Dragon Ball GT'),b('Raio de Energia Negativa','#d98cb2',34,'Dragon Ball GT')];
 }else if(/^Janemba/.test(name)){
 a=[technique('Espada Dimensional','sword',30,33,'#ed91ba','Filme: Uma Nova Fusão'),s('Teletransporte Dimensional','teleport',20,'#cc9aea','Filme: Uma Nova Fusão'),technique('Chuva de Energia','barrage',35,32,'#dd9deb','Filme: Uma Nova Fusão')];
 }else if(/^Dabura/.test(name)){
 a=[s('Cuspe Petrificante','stone',30,'#c0c2c5','Dragon Ball Z',{duration:3}),b('Sopro de Fogo','#ff9a65'),o('Bola de Fogo','#ffbd6e'),technique('Espada Demoníaca','sword',25,29,'#fac9d0'),r('Lança Demoníaca',28),after()];
 }else if(/^Dyspo/.test(name)){
 a=[s('Modo de Velocidade da Luz','boost',30,'#ffeabb','Dragon Ball Super',{duration:7}),r('Justice Kick',29,'Dragon Ball Super'),after()];
 }else if(/^Gamma/.test(name)){
 a=[b('Disparo da Pistola','#89dfff',28,'Filme: Dragon Ball Super: Super Hero'),r('Combinação Heroica',26,'Filme: Dragon Ball Super: Super Hero')];
 if(/2/.test(name))a.push(technique('Investida Final de Gamma 2','rush',70,55,'#d7faff','Filme: Dragon Ball Super: Super Hero',{healthCost:65,cooldown:20}));
 }else if(/^Whis|^Vados/.test(name)){
 a=[r('Golpe do Cajado',27,'Dragon Ball Super'),s('Barreira Angelical','guard',25,'#beeeff','Dragon Ball Super'),s('Esquiva Angelical','dodge',30,'#ddf5ff','Dragon Ball Super'),s('Deslocamento Instantâneo','teleport',20,'#d5edff','Dragon Ball Super')];
 if(/^Whis/.test(name))a.push(s('Reversão do Tempo','rewind',60,'#d2f6ff','Dragon Ball Super',{cooldown:20}));
 }else if(/^Grande Sacerdote/.test(name)){
 a=[s('Barreira Angelical','guard',25,'#d4f7ff','Dragon Ball Super'),s('Telecinese','bind',30,'#d4f7ff','Dragon Ball Super')];
 }else if(/^Zen-Oh/.test(name)){
 a=[technique('Apagamento','erase',100,80,'#ffffff','Dragon Ball Super',{cooldown:20})];
 }else if(/^Pan/.test(name)){
 a=[r('Socos da Pan',16,'Filme: Dragon Ball Super: Super Hero'),r('Chute da Pan',22,'Filme: Dragon Ball Super: Super Hero'),s('Voo da Pan','flight',0,'#ffe4b6','Filme: Dragon Ball Super: Super Hero')];a[0].cost=0;a[1].cost=0;
 }else if(/^Uub/.test(name)){
 a=[b('Onda de Ki','#e1d6ff',27,'Dragon Ball GT'),r('Combinação de Uub',25,'Dragon Ball GT')];
 }else if(/^Mr\. Satan/.test(name)){
 a=[r('Dynamite Kick',21),r('Socos do Mr. Satan',17),s('Provocação','boost',0,'#ffe6b4','Dragon Ball Z',{duration:5})];a.forEach(m=>m.cost=0);
 }else if(/^Videl/.test(name)){
 a=[r('Combinação da Videl',19),r('Chute Voador',22),r('Joelhada',20)];a.forEach(m=>m.cost=0);
 }else if(/^Chi-Chi/.test(name)){
 a=[r('Combinação de Artes Marciais',21,'Dragon Ball'),r('Chute da Chi-Chi',22,'Dragon Ball'),r('Golpe de Palma',19,'Dragon Ball')];a.forEach(m=>m.cost=0);
 }else{
 a=[r('Socos',18,'Combate corporal'),r('Chutes',20,'Combate corporal')];a.forEach(m=>m.cost=0);
 }
 return a.map(m=>({...m,origin:typeof m.origin==='string'?m.origin:'Dragon Ball Z',cooldown:m.cooldown??(m.type==='heal'?15:m.damage>=40?8:2)}));
}
