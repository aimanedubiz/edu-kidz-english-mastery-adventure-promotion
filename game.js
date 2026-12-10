'use strict';
const $=id=>document.getElementById(id);
const view=$('view'), key='ek-english-adventure-promo-v1';
const days=[1,2,4,7,14], DAY=86400000;
const levels=['Foundation','Developing','Advanced'];
const feedbackDuration=900;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const createProfile=age=>({id:Date.now().toString(36)+Math.random().toString(36).slice(2),age,level:0,records:[],observations:[],completed:{},seconds:0});
let saved={version:1,active:null,profiles:[]};
try{const stored=restoreProfileScores(JSON.parse(localStorage.getItem(key)));if(valid(stored))saved=stored}catch{}
let profile,game,run,animation,storageError=false;
const homeArt=new Image();
homeArt.onload=()=>{const canvas=$('hero-art');if(canvas)drawHome(canvas)};
homeArt.src='assets/academy.webp';
function restoreProfileScores(data){
 // Earlier builds wrote a score after each mission. Keep the rest of a
 // profile when that legacy score cannot be a Day 30 result.
 if(Array.isArray(data?.profiles)){
  for(const entry of data.profiles){
   const score=entry?.finalAssessment;
   if(score&&(!entry.completed?.final||
    (score.format===undefined&&Number.isInteger(score.total)&&score.total>=3&&score.total<course.at(-1).tasks.length))){
    delete entry.finalAssessment;
   }
  }
 }
 return data;
}
function validCheckpoints(checkpoints,age){
 if(checkpoints===undefined)return true;
 return checkpoints!==null&&typeof checkpoints==='object'&&!Array.isArray(checkpoints)&&
  Object.entries(checkpoints).every(([id,point])=>{
   const mission=course.find(m=>m.id===id);
   if(!mission||!point)return false;
   const expected=window.foundationBreakAfter(mission,age);
   return expected!==undefined&&(point.next===expected||(id==='fruit'&&age===7&&point.next===5))&&
    Number.isInteger(point.score)&&point.score>=0&&point.score<=point.next;
  });
}
function valid(data){
 return data?.version===1&&Array.isArray(data.profiles)&&data.profiles.length<=30&&data.profiles.every(p=>
 typeof p.id==='string'&&/^[a-z0-9]+$/.test(p.id)&&[4,5,6,7].includes(p.age)&&levels[p.level]&&
 validCheckpoints(p.foundationCheckpoints,p.age)&&
 (p.fruitCheckpoint===undefined||p.fruitCheckpoint===window.fruitFoundation[p.age]?.breakAfter||(p.age===7&&p.fruitCheckpoint===5))&&
 Number.isFinite(p.seconds)&&p.seconds>=0&&p.completed&&typeof p.completed==='object'&&
 (p.finalAssessment===undefined||(Number.isInteger(p.finalAssessment.correct)&&p.finalAssessment.correct>=0&&(p.finalAssessment.format==='foundation'?p.finalAssessment.total===window.foundationRoundCount[p.age]:
   p.finalAssessment.format===undefined&&p.finalAssessment.total===course.at(-1).tasks.length)&&p.finalAssessment.correct<=p.finalAssessment.total))&&
 course.every(m=>!Object.hasOwn(p.completed,m.id)||p.completed[m.id]===true)&&
 Array.isArray(p.records)&&p.records.every(r=>course.some(m=>m.id===r.m&&m.pool.includes(r.word))&&Number.isFinite(r.at)&&
 typeof r.independent==='boolean'&&typeof r.review==='boolean'&&typeof r.context==='string'&&typeof r.channel==='string')&&
 Array.isArray(p.observations)&&p.observations.every(o=>course.some(m=>m.id===o.m)&&['speaking','writing','phonics'].includes(o.skill)&&Number.isFinite(o.at)))&&
 new Set(data.profiles.map(p=>p.id)).size===data.profiles.length&&
 (data.active===null||data.profiles.some(p=>p.id===data.active));
}
function sync(){profile=saved.profiles.find(p=>p.id===saved.active)}
function save(){
 try{localStorage.setItem(key,JSON.stringify(saved));storageError=false}
 catch{storageError=true}
 if($('store-warning'))$('store-warning').hidden=!storageError;
}
function button(text,listener,className=''){
 const el=document.createElement('button');
 el.textContent=text;el.onclick=listener;el.className=className;
 return el;
}
function shuffle(items){
 const copy=[...items];
 for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
 return copy;
}
function screen(html){
 if(game?.feedbackTimer)advance(game,false);
 if(animation)cancelAnimationFrame(animation);
 animation=null;
 if(run&&profile){profile.seconds+=Math.min(1200,Math.round((Date.now()-run.started)/1000));save();run=null}
 game=null;
 stopVoice();
 view.innerHTML=html+'<p id="store-warning" role="status" lang="ms" '+(storageError?'':'hidden')+'>Simpanan peranti gagal. Eksport rekod sebelum menutup halaman.</p>';
 view.scrollIntoView({block:'nearest'});
}
function drawHome(canvas){
 art.stage(canvas,0,{},0);
 if(homeArt?.complete&&homeArt.naturalWidth){
  const c=canvas.getContext('2d');c.setTransform(1,0,0,1,0,0);
  const h=canvas.width/homeArt.naturalWidth*homeArt.naturalHeight;
  c.drawImage(homeArt,0,(canvas.height-h)/2,canvas.width,h);
 }
}
const lockedMissions=[
  ["My Family","Family Adventure","family.webp"],
  ["My House","Mystery House","house.webp"],
  ["Toys","Toy Factory","toys.webp"],
  ["Animals","Safari Rescue","safari.webp"],
  ["Fruits","Fruit Farm","fruit.webp"],
  ["Food & Drinks","Little Chef","chef.webp"],
  ["Revision","Hero Challenge II","village-festival.webp"],
  ["Clothes","Fashion Adventure","fashion.webp"],
  ["Feelings","Emotion Island","emotion.webp"],
  ["Weather","Weather Station","weather.webp"],
  ["Transport","City Explorer","transport.webp"],
  ["School","School Mystery","school.webp"],
  ["Daily Routines","A Hero’s Day","routine.webp"],
  ["Revision","Hero Challenge III","city-review.webp"],
  ["Positions","Rescue the Kitten","kitten.webp"],
  ["Describing Things","Monster Creator","monster.webp"],
  ["Likes & Dislikes","Picnic Party","picnic.webp"],
  ["Asking Questions","Little Detective","detective.webp"],
  ["Shopping","Supermarket Mission","market.webp"],
  ["Conversations","Hero Café","cafe.webp"],
  ["Storytelling","Magical Storybook","story.webp"],
  ["Language Application","English Adventure Quest","quest.webp"],
  ["Final Assessment","Ultimate English Hero","champion.webp"]
];
const lockedWorlds=[
 ['Wonder Village',7,14],
 ['Adventure City',14,21],
 ['Mystery Island',21,28],
 ['Hero Championship',28,30]
];
function openPromoUnlock(index){
 const mission=lockedMissions[index-course.length];
 const world=lockedWorlds.find(([,start,end])=>index>=start&&index<end);
 if(!mission||!world)return;
 const dialog=$('promo-unlock');
 dialog.querySelector('.promo-unlock-banner p').textContent='Day '+(index+1)+' · '+world[0];
 const title=document.createElement('strong');
 title.textContent=mission[1];
 $('promo-unlock-details').replaceChildren('Teruskan ke ',title,' dan terokai semua 30 misi dalam versi penuh.');
 if(!dialog.open)dialog.showModal();
}
function appendLockedMissions(container,withArt=false){
 for(const [world,start,end] of lockedWorlds){
  const section=document.createElement('section');
  section.className='section';
  const heading=document.createElement('h2');
  heading.textContent=world+' · Day '+(start+1)+'–'+end;
  section.append(heading);
  const cards=document.createElement('div');
  cards.className='cards';
  for(let index=start;index<end;index++){
   const [topic,title,image]=lockedMissions[index-course.length];
   const card=button('',()=>openPromoUnlock(index),withArt?'card':'option');
   card.dataset.lockedDay=index+1;
   if(withArt){
    const thumbnail=document.createElement('img');
    thumbnail.src='assets/'+image;
    thumbnail.alt='';
    thumbnail.loading='lazy';
    thumbnail.width=480;
    thumbnail.height=293;
    thumbnail.style.cssText='display:block;width:100%;height:auto;aspect-ratio:480/293;object-fit:cover;border-bottom:1px solid #4f496a';
    card.append(thumbnail);
   }
   const copy=document.createElement('span');
   const label=document.createElement('small');
   label.textContent='Day '+(index+1)+' · '+topic;
   const name=document.createElement('strong');
   name.textContent=title;
   const lock=document.createElement('small');
   lock.lang='ms';
   lock.textContent='🔒 Versi penuh';
   lock.style.cssText='display:block;margin-top:.3em;color:#ffcf52';
   copy.append(label,name,lock);
   card.append(copy);
   cards.append(card);
  }
  section.append(cards);
  container.append(section);
 }
}
function home(){
 screen('<section class="hero"><canvas id="hero-art" width="1000" height="488" aria-hidden="true"></canvas><div><p class="eyebrow">Hero Academy · Versi Promosi</p><h1>English Mastery<br>Adventure</h1><p>7 Days of Fun English Learning</p><p class="muted">Main Day 1–7 secara percuma dan intai Day 8–30 dalam versi penuh. Untuk umur 4–7 tahun.</p><button id="begin" class="primary">Enter Hero Academy</button></div></section><section class="section"><div class="row"><h2>Hero Academy missions</h2><span class="muted" id="current"></span></div><div class="cards" id="cards"></div></section>');
 drawHome($('hero-art'));
 appendLockedMissions(view,true);
 $('current').textContent=profile?'Age '+profile.age+' · '+levels[profile.level]:'';
 const nextIndex=course.findIndex(m=>!profile?.completed[m.id]);
 if(nextIndex<0)$('begin').textContent='Open Hero Passport';
 $('begin').onclick=()=>profile?(nextIndex<0?passport():launch(nextIndex)):setup(0);
 course.forEach((mission,i)=>{
  const b=button('',()=>profile?launch(i):setup(i),'card');
  b.innerHTML='<canvas width="480" height="293" aria-hidden="true"></canvas><span><small>Day '+(i+1)+' · '+mission.topic+'</small><strong>'+mission.title+'</strong></span>';
  b.firstChild.dataset.scene=i;drawCard(b.firstChild);
  $('cards').append(b);
 });
}
function drawCard(canvas){
 const i=Number(canvas.dataset.scene);
 art.stage(canvas,i,i===25?{basket:['bread','milk','apple']}:i===23?{installed:['likes'],picnicFood:'apple'}:([1,3,5,7,8,9,10].includes(i)||i>=14)?{installed:course[i].pool}:i===4?{count:4}:i===11?{basket:['apple','banana','orange','pear']}:i===12?{basket:['bread','cheese','milk']}:{});
}
window.addEventListener('edu-art-ready',()=>{
 for(const canvas of view.querySelectorAll('.card canvas[data-scene]'))drawCard(canvas);
 for(const canvas of view.querySelectorAll('.option canvas[data-part]'))art.icon(canvas,canvas.dataset.part,Number(canvas.dataset.engine));
 repaint();
});
function setup(index){
 screen('<section class="panel"><p class="eyebrow">Hero profile</p><h1>Choose your age</h1><p lang="ms">Gunakan umur untuk memilih kandungan. Cuba tiga tugasan pendek bersama penjaga bagi cadangan aras awal.</p><div class="row" lang="ms"><button id="test-voice">Uji suara</button><button id="test-voice-slow">Uji suara perlahan</button><span id="voice-status" class="muted" role="status"></span></div><label>Age <select id="age"><option>4</option><option>5</option><option>6</option><option>7</option></select></label><p><button id="place" class="primary">Try placement</button> <button id="skip">Start at Foundation</button></p></section>');
 wireVoiceTest();
 const start=doPlacement=>{
  if(saved.profiles.length>=30){$('store-warning').textContent='Had 30 profil dicapai. Pilih profil sedia ada di halaman Ibu Bapa.';$('store-warning').hidden=false;return}
  const p=createProfile(Number($('age').value));saved.profiles.push(p);saved.active=p.id;sync();save();
  if(doPlacement)placement(index);else launch(index);
 };
 $('place').onclick=()=>start(true);$('skip').onclick=()=>start(false);
}
const checks=[
 ['Touch your nose.','Anak menyentuh hidung sendiri.'],
 ['Pick up a pencil and give it to me.','Anak mengambil pensel dan memberikannya kepada penjaga.'],
 ['Show me something red, then tell me what it is.','Anak tunjuk benda merah dan menamakannya dalam English.']
];
function placement(index){
 screen('<section class="panel" lang="ms"><h1>Penempatan awal</h1><p>Sediakan pensel dan sebuah benda merah. Baca arahan sekali. Tanda tugasan yang anak buat sendiri. Cadangan ini boleh ditukar kemudian.</p><form id="placement"></form></section>');
 checks.forEach(([prompt,criterion],i)=>{
  const label=document.createElement('label');label.style.display='block';
  const box=document.createElement('input');box.type='checkbox';box.name='done';box.value=i;
  label.append(box,' '+prompt+' — '+criterion);$('placement').append(label);
 });
 $('placement').append(button('Simpan cadangan aras',event=>{
  event.preventDefault();const count=$('placement').querySelectorAll(':checked').length;
  profile.level=count===3?2:count>=2?1:0;save();launch(index);
 },'primary'));
}
function fruitRoute(){
 return (profile.level===0?window.fruitFoundation:window.fruitRoutes)[profile.age];
}
function baseTasks(index){
 const mission=course[index];
 if(mission.id==='fruit'){
  return fruitRoute().rounds.map((round,slot)=>({
   task:[round.prompt,round.items[0],'Follow the spoken instruction.',null,round.items],
   slot,review:false,single:profile.age===4,sequence:profile.age===6,change:round.change,changedItems:round.changedItems,swap:round.swap
  }));
 }
 return window.missionRounds(mission,profile.age,profile.level);
}
function scheduledReview(mission){
 const records=profile.records.filter(r=>r.m===mission.id);
 for(const word of mission.pool){
  const list=records.filter(r=>r.word===word);
  if(!list.length)continue;
  const last=list.filter(r=>r.review).at(-1)||list[0];
  const level=Math.min(days.length-1,list.filter(r=>r.review&&r.independent).length);
  const delay=last.independent?days[level]:1;
  if(Date.now()-last.at>=delay*DAY){
   const prompt=reviewPrompts(mission)[word];const original=mission.tasks.findIndex(t=>t[1]===word);
   return {task:[prompt,word,'Try this quick review.',null,mission.id==='fruit'?1:(mission.id==='chef'||mission.id==='shopping')?[word]:undefined],slot:original,review:true,single:mission.id==='fruit'&&profile.age===4};
  }
 }
 return null;
}
function mechanicIndex(g){return g.phase==='play'?(g.items[g.step].task[3]??g.index):g.index}
function paintMission(canvas,ms){
 const index=mechanicIndex(game);
 if(game.m.circuit&&game.phase==='play'){
  const target=game.items[game.step].task[1];
  art.stage(canvas,index,{count:game.count,basket:game.basket,targets:[target],step:game.awaiting&&index===2?1:0,motion:game.motion,installed:game.awaiting?[target]:[],spark:game.spark},ms);
 }else art.stage(canvas,index,game,ms);
}
function launch(index){
 if(index>=course.length){openPromoUnlock(index);return}
 const m=course[index], items=baseTasks(index);
 const fruit=m.id==='fruit'?fruitRoute():null;
 const breakAfter=profile.level===0?window.foundationBreakAfter(m,profile.age):undefined;
 const legacyFruit=m.id==='fruit'&&profile.fruitCheckpoint?{next:profile.fruitCheckpoint,score:0}:null;
 const resume=breakAfter===undefined?null:(profile.foundationCheckpoints?.[m.id]||legacyFruit);
 const review=resume?null:scheduledReview(m);
 const step=resume?.next||0;
 const completedTasks=items.slice(0,step).map(item=>item.task[1]);
 if(review)items.unshift(review);
 screen('<div class="row toolbar"><div><p class="eyebrow">Day '+(index+1)+' · '+m.topic+'</p><h1 class="game-title">'+m.title+'</h1></div><button id="map">Mission map</button></div><div class="game"><div class="stage" id="stage"><canvas id="scene" width="800" height="488" aria-label="'+m.scene+'" role="img"></canvas><span class="stage-label">'+m.scene+'</span></div><section class="panel" id="controls"></section></div>');
 $('stage').closest('.game').dataset.world=index>=21?'island':index>=14?'city':index>=7?'village':'academy';
 game={index,m,hadStamp:!!profile.completed[m.id],fruitRoute:fruit,breakAfter,bonus:breakAfter!==undefined&&profile.age===4,score:resume?.score||0,targets:items.map(item=>item.task[1]),items,step,count:0,basket:[],face:completedTasks.filter(word=>word==='turn').length%2?-1:1,installed:completedTasks,errors:0,help:0,phase:resume?'checkpoint':review?'play':'intro',order:[],message:''};
 run={started:Date.now()};$('map').onclick=home;
 let lastPaint=-100;
 const onFrame=ms=>{
  if(!game||!$('scene'))return;
  if(ms-lastPaint>=32){
   paintMission($('scene'),reduce.matches?0:ms);
   lastPaint=ms;
  }
  if(!reduce.matches)animation=requestAnimationFrame(onFrame);
 };
 animation=requestAnimationFrame(onFrame);
 if(index===7||index===8){
  $('scene').onclick=event=>{
   const bounds=$('scene').getBoundingClientRect();
   const word=art.pickMap(index,(event.clientX-bounds.left)*800/bounds.width,(event.clientY-bounds.top)*488/bounds.height);
   if(game?.phase==='play'&&word)choose(word);
  };
 }
 if([1,3,5,6,7].includes(index)){
  $('stage').ondragover=e=>e.preventDefault();
  $('stage').ondrop=e=>{e.preventDefault();const value=e.dataTransfer.getData('text/plain');if(game?.phase==='play'&&!game.awaiting&&[1,3,5,7].includes(mechanicIndex(game))&&game.order.includes(value))choose(value)};
 }
 controls();
 if(review)speak(review.task[0]);
}
const slowVoiceRate=0.75;
let voicePlayer;
let voiceRequest=0;
function stopVoice(){
 voiceRequest++;
 if(!voicePlayer)return;
 voicePlayer.onended=null;
 voicePlayer.onerror=null;
 voicePlayer.pause();
}
function wireVoiceTest(){
 $('test-voice').onclick=()=>speak(course[0].model,{testing:true});
 $('test-voice-slow').onclick=()=>speak(course[0].model,{testing:true,rate:slowVoiceRate});
}
function prepareAudio(source,rate){
 // One media element retains playback permission from the player's first tap.
 voicePlayer??=new Audio();
 voicePlayer.src=source;
 voicePlayer.playbackRate=rate;
 voicePlayer.preservesPitch=true;
 return voicePlayer;
}
function speak(text,{testing=false,rate=1}={}){
 const status=$('voice-status');
 const file=window.voiceClips?.[text];
 stopVoice();
 const request=voiceRequest;
 const announce=message=>{
  if(request===voiceRequest&&status?.isConnected)status.textContent=message;
 };
 if(!file){
  announce(testing?'Fail suara tidak tersedia.':'Audio unavailable. Read the on-screen instruction.');
  return;
 }
 const player=prepareAudio('assets/voice/'+file+'?mix=2',rate);
 announce(testing?'Memuatkan contoh suara…':'Loading English audio…');
 player.onended=()=>announce(testing?'Contoh selesai. Jika senyap, semak kelantangan media dan sambungan Bluetooth.':'');
 const mediaError=testing?'Contoh gagal dimuatkan. Semak sambungan dan tekan Uji suara semula.':
  'Audio could not load. Check your connection and tap the listening button to retry.';
 player.onerror=()=>announce(mediaError);
 player.play().then(()=>{
  announce(testing?(rate===1?'Contoh suara sedang dimainkan…':'Contoh suara perlahan sedang dimainkan…'):
   (rate===1?'Playing English audio…':'Playing English audio slowly…'));
 }).catch(error=>{
  if(error?.name==='NotAllowedError'){
   announce(testing?'Tekan Uji suara sekali lagi untuk benarkan audio.':'Tap the listening button to play this instruction.');
  }else if(error?.name!=='AbortError'){
   announce(mediaError);
  }
 });
}

function audioButtons(prompt,normalId='audio'){
 const slow=$('audio-slow');
 let selected=prompt;
 const play=(text,label='Listen slowly')=>{
  selected=text;
  slow.textContent=label;
  speak(text);
 };
 $(normalId).onclick=()=>play(prompt);
 slow.onclick=()=>speak(selected,{rate:slowVoiceRate});
 return play;
}
function repaint(){
 if(reduce.matches&&game&&$('scene'))paintMission($('scene'),0);
}
function addOptionArt(option,word,index){
 const icon=document.createElement('canvas');
 icon.width=128;icon.height=108;
 icon.dataset.part=word;icon.dataset.engine=index;
 icon.setAttribute('aria-hidden','true');
 art.icon(icon,word,index);option.append(icon);
}
function controls(focus=false){
 repaint();
 const g=game,m=g.m,el=$('controls');
 if(g.phase==='intro'){
  const rounds=baseTasks(g.index);
  const words=[...new Set(rounds.flatMap(({task,changedItems})=>
   g.fruitRoute?[...task[4],...(changedItems||[])]:[task[1]]))];
  const model=g.fruitRoute?.model||m.model;
  el.innerHTML='<p class="eyebrow">'+(m.assessment?'Final Assessment':'Age '+profile.age+' · '+(g.fruitRoute?.focus||window.missionAgeFocus[profile.age]))+'</p><h2>'+m.scene+'</h2><p>'+m.mechanic+'</p><p><strong>'+model+'</strong></p><div class="row"><button id="audio">Listen</button><button id="audio-slow">Listen slowly</button></div><span id="voice-status" role="status" class="muted"></span><div class="options" id="options"></div><p id="word" role="status" class="muted">Tap to explore each word.</p><button id="play" class="primary">Start mission</button>';
  const playPreview=audioButtons(model);
  for(const word of words){
   const b=button('',()=>{$('word').textContent=word;playPreview(word,'Hear word slowly')},'option');
   const index=rounds.find(({task})=>task[1]===word)?.task[3]??g.index;
   if(index!==4)addOptionArt(b,word,index);
   const label=document.createElement('span');label.textContent=word;b.append(label);
   $('options').append(b);
  }
  $('play').onclick=()=>{g.phase='play';controls(true);speak(g.items[g.step].task[0])};return;
 }
 if(g.phase==='done'){finish(el);return}
 if(g.phase==='checkpoint'){
  el.innerHTML='<p class="eyebrow">'+g.items[g.step].slot+' / '+(g.items.at(-1).slot+1)+' challenges complete</p><h2 tabindex="-1" id="prompt">'+(g.bonus?'Ready for a bonus?':'Time for a break?')+'</h2><p class="muted">'+(g.bonus?'Two bonus challenges are ready.':'You can carry on now or return to this mission later.')+'</p><div class="row"><button id="resume-mission" class="primary">'+(g.bonus?'Play two bonus challenges':'Continue mission')+'</button><button id="pause-mission">'+(g.bonus?'Finish mission':'Save and exit')+'</button></div>';
  $('resume-mission').onclick=()=>{g.phase='play';controls(true);speak(g.items[g.step].task[0])};
  $('pause-mission').onclick=()=>{
   if(!g.bonus){home();return}
   clearCheckpoint(g);
   g.phase='done';save();controls(true);
  };
  $('prompt').focus({preventScroll:true});
  return;
 }
 if(g.awaiting){
  const item=g.items[g.step];
  const number=item.review?'Memory Booster':'Challenge '+(item.slot+1)+' / '+(g.items.at(-1).slot+1);
  el.innerHTML='<p class="eyebrow">'+number+'</p><div class="success-feedback"><span class="success-badge" aria-hidden="true">✓<span class="success-star">★</span></span><h2 tabindex="-1" id="prompt">'+g.feedbackTitle+'</h2></div>';
  if(g.manualContinue){
   const next=button('Continue challenge',()=>advance(g),'primary');
   next.id='continue-challenge';
   el.append(next);
  }
  $('prompt').focus({preventScroll:true});
  return;
 }
 const item=g.items[g.step],[originalPrompt,answer,context]=item.task;
 const prompt=g.changedOrder?item.change:originalPrompt;
 const phaseLabel=g.changedOrder?'Order changed':item.paired?'Part '+(item.slot%2+1)+' of 2':'';
 const changedContext=item.swap?'Tap the replacement item, then check your order.':'Check what to take out and what to add.';
 const contextMarkup=phaseLabel?'<p class="mission-step">'+phaseLabel+'<span>'+(g.changedOrder?changedContext:context)+'</span></p>':'<p class="muted">'+context+'</p>';
 const taskNumber=(item.slot+1)+' / '+(g.items.at(-1).slot+1);
 const engine=mechanicIndex(g), training=course[engine], canMove=engine===2, orderTask=[11,12,25].includes(engine)&&!item.single;
 $('scene').setAttribute('aria-label',training.scene);
 $('stage').querySelector('.stage-label').textContent=training.scene;
 el.innerHTML='<p class="eyebrow">'+(item.review?'Memory Booster':(g.m.assessment?'Final Assessment · ':'Adventure Mission · ')+taskNumber)+'</p><h2 tabindex="-1" id="prompt">'+prompt+'</h2>'+contextMarkup+'<div class="row"><button id="audio">'+(item.paired&&!g.changedOrder?'Hear both parts':'Listen')+'</button><button id="audio-slow">Listen slowly</button>'+(item.stepPrompt&&!g.changedOrder?'<button id="audio-step">Hear this part</button>':'')+(g.m.assessment?'':'<button id="hint">Hint</button>')+(training.id==='story'?'<button id="story-replay">Hear the story</button>':'')+'</div><p id="voice-status" class="muted" role="status"></p><div class="options" id="options"></div><p id="message" class="status" role="status">'+g.message+'</p>';
 const playPrompt=audioButtons(prompt);
 if($('audio-step'))$('audio-step').onclick=()=>{g.heardPart=true;playPrompt(item.stepPrompt,'Hear this part slowly')};
 if($('story-replay'))$('story-replay').onclick=()=>playPrompt(training.model,'Hear the story slowly');
 if($('hint'))$('hint').onclick=()=>{
  g.help=Math.min(g.help+1,3);
  if(g.help===1){playPrompt(prompt);$('message').textContent='Hear it again, or ask an adult to read.'}
  if(g.help===2){$('message').textContent=g.changedOrder?'Listen again and check what changed.':engine===4?'Count aloud as you add gems.':'Look for: '+answer+'.';el.querySelector('[data-answer="true"]')?.classList.add('guided')}
  if(g.help===3){$('message').textContent='Try with an adult. '+(engine===4?'Count to '+answer+' together.':'Model the action or point to '+answer+'.')}
 };
 if(engine===4){
  const amount=$('options');amount.innerHTML='<button id="add" aria-label="Add one gem">+ Gem</button><button id="remove" aria-label="Remove one gem">− Gem</button><button id="close">Close chest</button>';
  const update=()=>{$('add').disabled=g.count===6;$('remove').disabled=g.count===0;$('message').textContent=g.count+' in chest';repaint()};
  $('add').onclick=()=>{g.count++;update()};$('remove').onclick=()=>{g.count--;update()};
  $('close').onclick=()=>choose(training.pool[g.count-1]||'empty');update();if(g.message)$('message').textContent=g.message;
 }else{
  const limit=g.m.assessment?Math.max(3,profile.level+3):profile.age===4?3:profile.age===7?6:Math.max(4,profile.level+3);
  const order=g.changedOrder?item.changedItems:item.task[4];
  const required=Array.isArray(order)?[...new Set(order)]:[answer];
  const distractors=shuffle(training.pool.filter(word=>!required.includes(word))).slice(0,Math.max(0,limit-required.length));
  g.order=shuffle([...required,...distractors]);
  g.order.forEach(word=>{
   const b=button('',()=>orderTask?pickItem(word):choose(word),'option');
   b.setAttribute('aria-label',word);b.dataset.answer=String(word===answer);
   if(canMove){addOptionArt(b,word,engine);if(!item.pictorial){const label=document.createElement('span');label.textContent=word;b.append(label)}}
   if(!canMove){
    addOptionArt(b,word,engine);
    if(!item.single&&!item.pictorial&&(engine===0||engine>=7)){const label=document.createElement('span');label.textContent=word;b.append(label)}
    if([1,3,5,7].includes(engine)){b.draggable=true;b.ondragstart=e=>e.dataTransfer.setData('text/plain',word)}
   }
   $('options').append(b);
  });
  if(canMove){
   const legend=document.createElement('p');legend.className='muted';legend.textContent='Keyboard: → walk · ↑ jump · ↓ stop · C clap · ← turn · R run';el.append(legend);
  }
 }
 if(orderTask){
  const chef=engine===12, shopping=engine===25;
  const row=document.createElement('div');row.className='row';
  row.append(button(chef||shopping?'Remove last item':'Remove last fruit',()=>{g.basket.pop();trayStatus()}),
   button(chef?'Serve order':shopping?'Check out':'Check basket',()=>checkOrder(g,item),'primary'));
  $('options').after(row);
  if(item.change){
   const basketItems=document.createElement('div');basketItems.id='basket-items';basketItems.className='row';row.after(basketItems);
  }
  trayStatus();
 }
 if(focus)$('prompt').focus({preventScroll:true});
}
function trayStatus(feedback=''){
 const index=mechanicIndex(game);
 const container=index===12?'tray':index===25?'trolley':'basket';
 const basketItems=$('basket-items');
 if(basketItems){
  basketItems.replaceChildren(...game.basket.map((word,index)=>button('Remove '+word,()=>{game.basket.splice(index,1);trayStatus()})));
 }
 $('message').textContent=feedback+(game.basket.length?'In the '+container+': '+game.basket.join(', ')+'.':'The '+container+' is empty.');
 repaint();
}
function pickItem(word){
 const swap=game.changedOrder&&game.items[game.step].swap;
 if(swap&&word===swap.in){
  const oldIndex=game.basket.indexOf(swap.out);
  if(oldIndex!==-1){
   game.basket[oldIndex]=word;
   trayStatus('Swapped '+swap.out+' for '+word+'. ');
   return;
  }
 }
 if(game.basket.length>=6){$('message').textContent='No more space. Remove the last item first.';return}
 game.basket.push(word);trayStatus();
}
function encourageRetry(g,message){
 g.errors++;
 g.message=message;
 $('message').textContent=message;
 speak(window.retryPrompt);
}
function checkOrder(g,item){
 const [,target,,,initialOrder]=item.task;
 const order=g.changedOrder?item.changedItems:initialOrder;
 const expected=Array.isArray(order)?order:Array(order).fill(target);
 const requested=[...expected].sort(), actual=[...g.basket].sort();
 if(actual.length!==requested.length||actual.some((word,i)=>word!==requested[i])){
  const hint=actual.some(word=>!expected.includes(word))?'Check which items you picked.':
   actual.length!==requested.length?'Check how many items you picked.':'Check the order. You may have picked an item twice.';
  encourageRetry(g,hint);
  return;
 }
 if(item.change&&!g.changedOrder){
  g.changedOrder=true;controls(true);
  $('message').textContent='The customer has changed the order.';
  speak(item.change);return;
 }
 if(item.sequence&&g.basket.some((word,i)=>word!==expected[i])){
  encourageRetry(g,'The items are right. Check what comes first, then try again.');return;
 }
 choose(target);
}
function choose(word){
 const g=game;if(!g||g.phase!=='play'||g.awaiting)return;
 const item=g.items[g.step],[,answer]=item.task,engine=mechanicIndex(g);
 if(g.m.assessment){
  if(answer===word)g.score++;
  advance(g);return;
 }
 if(answer!==word){
  encourageRetry(g,engine===4?'Count the gems again. You can add or take away.':window.retryPrompt);return;
 }
 profile.records.push({m:course[engine].id,word,at:Date.now(),independent:g.errors===0&&g.help===0&&!g.heardPart,review:item.review,context:g.m.circuit?g.m.id+'-'+item.slot:item.review?'alternate-'+item.slot:'age-'+profile.age+'-mission-'+item.slot,channel:'multimodal'});
 const limit=2400;if(profile.records.length>limit)profile.records.splice(0,profile.records.length-limit);
 if(engine===2){g.motion=reduce.matches?null:{key:word,at:performance.now()};if(word==='turn')g.face*=-1}
 if(engine===11&&item.single)g.fruitPicked=word;
 if(engine===23)g.picnicFood=(course[engine].tasks[item.slot]?.[0]||item.task[0]).match(/the (apple|banana|bread|cheese|pear|orange) (?:on|aside)/)?.[1];
 g.installed.push(word);
 if(!reduce.matches)g.spark=performance.now();
 if(engine===0)g.motion={key:word,at:performance.now()};
 g.awaiting=true;
 g.manualContinue=g.m.circuit&&g.step+1<g.items.length;
 g.feedbackTitle=[11,12,25].includes(engine)&&!item.single?'Order complete!':'Good work, hero!';
 stopVoice();
 save();
 controls(true);
 // A blocked decorative cue should leave the visual feedback and play flow intact.
 prepareAudio('assets/sound/correct-answer.mp3',1).play().catch(()=>{});
 if(!g.manualContinue){
  g.feedbackTimer=setTimeout(()=>{if(game===g)advance(g)},feedbackDuration);
 }
}
function clearCheckpoint(g){
 if(g.breakAfter===undefined)return;
 if(profile.foundationCheckpoints)delete profile.foundationCheckpoints[g.m.id];
 if(g.m.id==='fruit')delete profile.fruitCheckpoint;
}
function advance(g,render=true){
 clearTimeout(g.feedbackTimer);
 g.feedbackTimer=null;
 g.awaiting=false;g.motion=g.m.circuit?null:g.motion;
 g.step++;g.errors=0;g.help=0;g.heardPart=false;g.count=0;g.basket=[];g.changedOrder=false;g.message='';
 const completedItem=g.items[g.step-1];
 if(g.step>=g.items.length){
  g.phase='done';profile.completed[g.m.id]=true;
  clearCheckpoint(g);
  if(g.m.assessment)profile.finalAssessment={correct:g.score,total:g.items.length,...(profile.level===0?{format:'foundation'}:{})};
 }else if(g.breakAfter!==undefined&&!completedItem.review&&completedItem.slot+1===g.breakAfter){
  profile.foundationCheckpoints??={};
  profile.foundationCheckpoints[g.m.id]={next:g.breakAfter,score:g.score};
  if(g.bonus)profile.completed[g.m.id]=true;
  g.phase='checkpoint';
 }
 save();
 if(!render)return;
 stopVoice();
 controls(true);
 if(g.phase==='play'&&!(g.items[g.step].paired&&g.items[g.step].slot%2))speak(g.items[g.step].task[0]);
}
function playFanfare(){
 stopVoice();
 const request=voiceRequest;
 const player=prepareAudio('assets/sound/mission-complete.mp3',1);
 const status=$('celebration-status');
 status.textContent='';
 const unavailable=()=>{
  if(voiceRequest===request&&status.isConnected)status.textContent='Tap Hear fanfare again to try the sound.';
 };
 player.onerror=unavailable;
 player.play().catch(error=>{if(error?.name!=='AbortError')unavailable()});
}
function finish(el){
 const g=game, m=g.m, transfer=g.fruitRoute?.transfer||m.transfer;
 const stampCount=course.filter(mission=>profile.completed[mission.id]).length;
 const stampLabel=g.hadStamp?'Stamp in your Hero Passport':'Mission stamp earned!';
 const celebration='<section class="mission-celebration"><div class="stamp-art" aria-hidden="true"><canvas id="earned-stamp" width="480" height="293"></canvas><span>★</span><i></i><i></i><i></i></div><p class="eyebrow">Mission complete</p><h2 tabindex="-1" id="prompt">'+stampLabel+'</h2><p>'+m.title+' · '+stampCount+' / '+course.length+' mission stamps</p><button id="replay-fanfare">Hear fanfare again</button><p id="celebration-status" class="muted" role="status"></p></section>';
 const speakingGuide=['Say a word from the mission with an adult. Point to it if you can.',
  'Try a short English phrase with a word from the mission.',
  'Say a full sentence about what you did.',
  'Say your own English sentence. An adult can ask a follow-up question.'][profile.age-4];
 const actions='<div class="row"><button id="next" class="primary">'+(game.index===course.length-1?'🔒 Lihat Day 8':'Next mission')+'</button><button id="replay">Play again</button></div>';
 el.innerHTML=celebration+actions+'<details open><summary>Phonics Power · adult-led</summary><p>Say the sound without adding an extra vowel. Adult script and teaching notes are in the preview pack.</p><p><strong>'+(m.phonics.length?m.phonics.join(' · '):m.id==='city-challenge'?'Review e · u · r · h · b · f':m.id==='village-challenge'?'Review m · d · g · o · c · k':'Review s · a · t · p · i · n')+'</strong></p><p>'+ (m.decode.length?'Blend only after teaching the sounds: '+m.decode.join(', ')+'.':'Listen to the adult model each sound and match it to its letter.')+'</p></details><details><summary>Speak & Create</summary><p>'+transfer+'</p><div class="row"><button id="transfer-audio">Listen to the speaking task</button><button id="audio-slow">Listen slowly</button></div><p id="voice-status" role="status" class="muted"></p><p>'+speakingGuide+'</p></details><details><summary>Real-world Mission</summary><p lang="ms">'+m.home+'</p></details>';
 if(m.assessment){
  const outcome=document.createElement('p');outcome.textContent=game.score+' out of '+game.items.length+' first answers correct.';
  $('prompt').after(outcome);
 }
 $('earned-stamp').dataset.scene=g.index;
 drawCard($('earned-stamp'));
 $('replay-fanfare').onclick=playFanfare;
 if(!g.celebrated){g.celebrated=true;playFanfare()}
 audioButtons(transfer,'transfer-audio');
 $('next').onclick=()=>launch(game.index+1);$('replay').onclick=()=>launch(game.index);$('prompt').focus({preventScroll:true});
}
function wordState(m,word){
 const list=profile.records.filter(r=>r.m===m&&r.word===word);
 if(!list.length)return 'Not Introduced';
 const independent=list.filter(r=>r.independent);
 const contexts=new Set(independent.map(r=>r.context));
 if(independent.some(r=>r.review&&r.at-list[0].at>=14*DAY)&&contexts.size>=2)return 'Retained';
 if(contexts.size>=2)return 'Applied';
 return independent.length>=2?'Understood':'Learning';
}
function passport(){
 screen('<section class="panel"><p class="eyebrow">Hero Academy</p><h1>Hero Passport</h1><p class="muted">Collect mission stamps as you explore.</p><div class="cards" id="cards"></div></section>');
 for(const [i,m] of course.entries()){
  const b=button(m.title+' · '+(profile?.completed[m.id]?'Stamp earned':'Explore'),()=>profile?launch(i):setup(i),'option');
  $('cards').append(b);
 }
 appendLockedMissions(view);
}
function dashboard(){
 screen('<div lang="ms"><h1>Ruang Ibu Bapa</h1><div class="columns"><section class="panel"><h2>Profil peranti</h2><div class="row"><button id="test-voice">Uji suara</button><button id="test-voice-slow">Uji suara perlahan</button><span id="voice-status" class="muted" role="status"></span></div><div class="row" id="profiles"></div><br><div class="row"><button id="add-profile">Tambah profil</button><button id="export">Eksport rekod</button></div><details><summary>Import rekod</summary><p>Fail sandaran akan menggantikan profil pada peranti ini selepas anda mengesahkan.</p><label>Pilih fail sandaran<input type="file" id="import-file" accept=".json,application/json"></label><button id="import">Semak dan import</button></details><p id="notice" role="status"></p><p class="muted">Gunakan bersama penjaga. Profil hanya menyimpan umur, aras dan aktiviti pada pelayar ini.</p></section><section class="panel" id="progress"></section></div><section class="panel section" id="learning"></section></div>');
 wireVoiceTest();
 $('add-profile').onclick=()=>setup(0);
 $('export').onclick=()=>{
  const url=URL.createObjectURL(new Blob([JSON.stringify(saved)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='edukidz-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 };
 $('import').onclick=async()=>{
  const file=$('import-file').files[0], notice=$('notice');
  if(!file||file.size>20000000){notice.textContent='Pilih fail sandaran yang sah.';return}
  try{
   const candidate=restoreProfileScores(JSON.parse(await file.text()));if(!valid(candidate))throw Error('format');
   if(!confirm('Gantikan semua rekod peranti dengan fail ini?'))return;
   saved=candidate;sync();save();dashboard();$('notice').textContent='Rekod diimport.';
  }catch{notice.textContent='Format rekod tidak sah.'}
 };
 saved.profiles.forEach((p,i)=>{
  const b=button('Profil '+(i+1)+' · Umur '+p.age,()=>{saved.active=p.id;sync();save();dashboard()});
  b.setAttribute('aria-pressed',String(p===profile));$('profiles').append(b);
 });
 if(!profile){$('progress').innerHTML='<h2>Kemajuan permainan</h2><p>Tambah profil untuk menyimpan kemajuan.</p>';$('learning').hidden=true;return}
 const completed=course.filter(m=>profile.completed[m.id]).length;
 $('progress').innerHTML='<h2>Kemajuan permainan</h2><p>'+completed+' / '+course.length+' misi selesai · '+Math.round(profile.seconds/60)+' minit sesi misi</p><label>Aras <select id="level"></select></label> <button id="replace-level">Penempatan semula</button>';
 levels.forEach((level,i)=>$('level').add(new Option(level,i,false,profile.level===i)));
 $('level').onchange=()=>{profile.level=Number($('level').value);save()};$('replace-level').onclick=()=>placement(0);
 if(profile.finalAssessment){
  const finalScore=document.createElement('p');const {correct,total}=profile.finalAssessment;
  finalScore.textContent='Hari 30 · Jawapan pertama betul pada percubaan terakhir '+correct+' / '+total;
  $('progress').append(finalScore);
 }
 const independent=profile.records.filter(r=>r.independent).length;
 $('learning').innerHTML='<h2>Bukti pembelajaran</h2><p>'+independent+' respons pertama secara bebas daripada '+profile.records.length+' tugasan selesai. Arahan boleh dibaca atau dimainkan melalui audio British English, jadi keputusan ini ialah bukti penerimaan multimodal.</p><p>Status <em>Understood</em> memerlukan dua respons bebas yang betul. <em>Applied</em> memerlukan konteks kedua dan <em>Retained</em> turut memerlukan respons bebas selepas sekurang-kurangnya 14 hari.</p><div id="words"></div><details><summary>Catatan pemerhatian penjaga</summary><p>Gunakan selepas anak membuat tugasan sendiri. Catatan ini disimpan berasingan daripada respons permainan.</p><div class="row"><label>Misi <select id="ob-mission"></select></label><label>Kemahiran <select id="ob-skill"><option value="speaking">Pertuturan</option><option value="writing">Penulisan</option><option value="phonics">Fonik / bacaan</option></select></label><button id="observe">Rekod pemerhatian</button></div><p id="ob-count" role="status"></p></details>';
 const showObservations=()=>{
  const count=skill=>profile.observations.filter(o=>o.skill===skill).length;
  $('ob-count').textContent='Pertuturan: '+count('speaking')+' · Penulisan: '+count('writing')+' · Fonik / bacaan: '+count('phonics');
 };
 course.forEach(m=>{
  $('ob-mission').add(new Option(m.title,m.id));
  const d=document.createElement('details');d.innerHTML='<summary>'+m.title+(scheduledReview(m)?' · Ulang kaji tersedia':'')+'</summary><ul class="wordlist">'+m.pool.map(word=>'<li>'+word+' — '+wordState(m.id,word)+'</li>').join('')+'</ul><p>'+m.home+'</p>';$('words').append(d);
 });
 $('observe').onclick=()=>{profile.observations.push({m:$('ob-mission').value,skill:$('ob-skill').value,at:Date.now()});save();showObservations()};
 showObservations();
}
document.addEventListener('keydown',event=>{
 if(!game||game.phase!=='play'||game.awaiting||mechanicIndex(game)!==2||event.altKey||event.ctrlKey||event.metaKey||event.repeat)return;
 const action={ArrowRight:'walk',ArrowUp:'jump',ArrowDown:'stop',c:'clap',ArrowLeft:'turn',r:'run'}[event.key];
 if(action){event.preventDefault();choose(action)}
});
$('home').onclick=home;$('passport').onclick=passport;$('parents').onclick=dashboard;
window.addEventListener('pagehide',()=>{
 if(run&&profile){profile.seconds+=Math.min(1200,Math.round((Date.now()-run.started)/1000));run.started=Date.now();save()}
});
sync();home();
