let profileMenuOpen=false,profileStore={active:'principal',items:[]};
function safeProgress(value){return Math.min(1000000,Math.max(0,Math.floor(Number(value)||0)))}
try{const saved=JSON.parse(localStorage.getItem('lutaim-profiles'));if(saved&&Array.isArray(saved.items)&&saved.items.length){const ids=new Set();profileStore.items=saved.items.filter(p=>p&&typeof p.id==='string'&&!ids.has(p.id)&&ids.add(p.id)&&typeof p.name==='string'&&p.name.trim()).slice(0,30).map(p=>({id:p.id,name:p.name.trim().slice(0,24),wins:safeProgress(p.wins),fighter:safeProgress(p.fighter),map:safeProgress(p.map)}));profileStore.active=saved.active}}catch{}
if(!profileStore.items.length)profileStore.items=[{id:'principal',name:'Jogador 1',wins:safeProgress(wins),fighter:0,map:selectedMap}];
if(!profileStore.items.some(p=>p.id===profileStore.active))profileStore.active=profileStore.items[0].id;
function persistProfiles(){try{localStorage.setItem('lutaim-profiles',JSON.stringify(profileStore))}catch{}}
function saveCurrentProfile(){const profile=profileStore.items.find(p=>p.id===profileStore.active);if(!profile)return;profile.wins=safeProgress(wins);profile.fighter=selected;profile.map=selectedMap;persistProfiles()}
function applyProfile(){
 const profile=profileStore.items.find(p=>p.id===profileStore.active);wins=profile.wins;selected=Math.min(profile.fighter,roster.length-1,Math.floor(wins/5));selectedMap=Math.min(profile.map,MAPS.length-1);arenaBackdrop=undefined;updateMapLabel();
 playing=false;keys={};shots=[];sparks=[];battleFX=[];combo=comboLife=shake=0;powerCD=powerPage=0;powerFX=[];ai=.8;
 p=fighter(roster[selected],270,1);e=fighter(guests[0],830,-1);cards();powerButtons();hud();
 document.getElementById('profile-button').textContent='👤 '+profile.name;
 document.getElementById('overlay').style.display='flex';document.getElementById('otag').textContent='PERFIL: '+profile.name;document.getElementById('otitle').textContent='Sua próxima luta espera.';document.getElementById('odesc').textContent='Escolha seu lutador e entre na arena.';document.getElementById('start').innerHTML='COMEÇAR LUTA <span>→</span>';document.getElementById('status').textContent='PRONTO PARA LUTAR';persistProfiles();
}
function chooseProfile(id){if(!profileStore.items.some(p=>p.id===id))return;if(id!==profileStore.active){saveCurrentProfile();profileStore.active=id;applyProfile()}closeProfiles()}
function renderProfiles(){
 const list=document.getElementById('profile-list');list.replaceChildren();
 for(const profile of profileStore.items){const button=document.createElement('button');button.type='button';button.className='profile-card';button.setAttribute('aria-pressed',String(profile.id===profileStore.active));const name=document.createElement('strong');name.textContent='👤 '+profile.name;const progress=document.createElement('span');progress.textContent=profile.wins+' vitórias · '+Math.min(roster.length,Math.floor(profile.wins/5)+1)+' lutadores liberados'+(profile.id===profileStore.active?' · ATUAL':'');button.append(name,progress);button.onclick=()=>chooseProfile(profile.id);list.append(button)}
}
function openProfiles(){saveCurrentProfile();renderProfiles();document.getElementById('profile-error').textContent='';keys={};profileMenuOpen=true;document.getElementById('profile-picker').showModal()}
function closeProfiles(){document.getElementById('profile-picker').close();profileMenuOpen=false;keys={}}
function createProfile(event){
 event.preventDefault();const input=document.getElementById('profile-name'),name=input.value.trim().replace(/\s+/g,' ').slice(0,24),error=document.getElementById('profile-error');
 if(!name){error.textContent='Digite um nome para o perfil.';input.focus();return}
 if(profileStore.items.some(p=>p.name.toLocaleLowerCase('pt-BR')===name.toLocaleLowerCase('pt-BR'))){error.textContent='Já existe um perfil com esse nome.';input.focus();return}
 if(profileStore.items.length>=30){error.textContent='Você já tem 30 perfis.';return}
 saveCurrentProfile();const id='p-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);profileStore.items.push({id,name,wins:0,fighter:0,map:0});profileStore.active=id;input.value='';applyProfile();closeProfiles();
}
const profileDialog=document.getElementById('profile-picker');profileDialog.addEventListener('close',()=>{profileMenuOpen=false;keys={}});profileDialog.addEventListener('cancel',()=>{profileMenuOpen=false;keys={}});applyProfile();
