window.art=(()=>{
const W=800,H=488;
function loadArt(path){
 const image=new Image();
 image.onload=()=>window.dispatchEvent(new Event('edu-art-ready'));
 image.src='assets/'+path;
 return image;
}
const rooms=['gate','robot','training','rainbow','treasure','castle','academy-hall','family','house','toys','safari','fruit','chef','village-festival','fashion','emotion','weather','transport','school','routine','city-review','kitten','monster','picnic','detective','market','cafe','story','quest','champion'].map(room=>loadArt(room+'.webp'));
const kittenImage=loadArt('characters/kitten.webp');
const monsterImage=loadArt('characters/monster.webp');
const castAtlas=loadArt('characters/cast-atlas.webp');
const castFrames={"aim":[0,0,270,420],"bolt-arm":[300,0,280,420],"bolt-body":[600,0,280,420],"bolt-foot":[900,0,280,420],"bolt-hand":[0,420,280,420],"bolt-head":[300,420,280,420],"bolt-leg":[600,420,280,420],"bolt-shoulder":[900,420,280,420],"dan":[0,840,257,420],"icon-arm":[300,840,111,109],"icon-foot":[600,840,131,83],"icon-hand":[900,840,95,74],"icon-head":[0,1260,160,124],"icon-leg":[300,1260,119,130],"icon-shoulder":[600,1260,78,64],"mira":[900,1260,254,420]};
const props=window.propSheets||{};
const cityFrames=window.citySheets||{};
const routeFrames=window.routeSheets||{};
const routeAtlas=Object.keys(routeFrames).length?loadArt('props/route-atlas.webp'):null;
const cityAtlas=Object.keys(cityFrames).length?loadArt('props/city-atlas.webp'):null;
const propAtlas=Object.keys(props).length?loadArt('props/village-atlas.webp'):null;
function drawProp(c,sheet,word,size=49){
 const frame=props[sheet]?.[word]||cityFrames[sheet]?.[word]||routeFrames[sheet]?.[word];
 const atlas=routeFrames[sheet]?routeAtlas:cityFrames[sheet]?cityAtlas:propAtlas;
 if(!frame||!atlas||!loaded(atlas))return false;
 const [, , width,height]=frame;
 const scale=size/Math.max(width,height);
 const w=width*scale,h=height*scale;
 oval(c,0,h/2-1,w*.37,Math.max(2,h*.065),'#1511246b');
 c.drawImage(atlas,...frame,-w/2,-h/2,w,h);
 return true;
}
const boltPieces=['body','head','shoulder','arm','hand','leg','foot'];
function loaded(image){return image.complete&&image.naturalWidth>0}
function drawFrame(c,name,x,y,w,h){
 if(loaded(castAtlas))c.drawImage(castAtlas,...castFrames[name],x,y,w,h);
}
const palettes=[
 ['#21193d','#6655a1','#262345','#9572dc','#75f3ff'],
 ['#142936','#2d7688','#172d42','#46798a','#84f8db'],
 ['#723b64','#e69a7f','#46254d','#b26a87','#ffdf93'],
 ['#3a225a','#a6659e','#40325e','#c96bb2','#ffc8f3'],
 ['#281b33','#8e593f','#352434','#a7735a','#ffd36c'],
 ['#273e43','#7aab75','#213b39','#527864','#ffe297'],
 ['#241c3a','#b57862','#452549','#a579a6','#ffda85'],
 ['#27443c','#a4a565','#445745','#7f9960','#ffe8a2'],
 ['#40344d','#a9849a','#462f56','#8c6284','#ffd996'],
 ['#372c44','#a27b65','#493347','#845e51','#ffe3a5'],
 ['#513847','#d4a164','#5f4a3d','#99734f','#fff1ab'],
 ['#33485d','#91b881','#425d54','#748c63','#ffe687'],
 ['#41425b','#b69176','#453a55','#927364','#ffe1a1'],
 ['#3d4e54','#af9c74','#51495e','#8a794f','#ffe4a0'],
 ['#44395d','#ba8195','#552f55','#926a89','#ffe1a5'],
 ['#225259','#78b8b5','#37506b','#669a8d','#ffe6ae'],
 ['#1c3858','#6ba8cf','#2c4865','#5596ba','#ffd98b'],
 ['#214761','#6b9fb1','#2b465b','#548ba0','#ffe8a1'],
 ['#394562','#a8928b','#454766','#8c7d83','#ffe5a6'],
 ['#524260','#bd8b9d','#54415f','#9d819e','#ffe192'],
 ['#292d58','#a27b99','#373452','#7c659d','#ffe587'],
 ['#254b51','#679f70','#2c514f','#609282','#ffde99'],
 ['#342b62','#7362b4','#473267','#876eaa','#e4bafa'],
 ['#31566b','#7cbaa4','#3d6c76','#7fae8d','#ffdc94'],
 ...Array.from({length:6},()=>['#2e315a','#8a819f','#473656','#86657a','#ffe6a0'])
];
const colours={red:'#ff5a70',blue:'#5dc8ff',yellow:'#ffda59',green:'#74e28b',pink:'#ff8ed1',purple:'#be93ff'};
function oval(c,x,y,a,b,fill){c.fillStyle=fill;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill()}
function block(c,x,y,w,h,r,fill){c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function shape(c,fill,...p){c.fillStyle=fill;c.beginPath();c.moveTo(...p[0]);for(const v of p.slice(1))c.lineTo(...v);c.closePath();c.fill()}
function grad(c,y,h,...colors){const g=c.createLinearGradient(0,y,0,y+h);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function gem(c,color){oval(c,0,25,20,6,'#14162d72');shape(c,'#12192c',[0,-26],[23,-8],[17,16],[0,27],[-17,16],[-23,-8]);shape(c,grad(c,-23,48,'#ffffff',color,'#28284c'),[0,-23],[20,-7],[15,14],[0,24],[-15,14],[-20,-7]);shape(c,'#ffffff60',[0,-23],[20,-7],[0,0],[-20,-7]);shape(c,'#18214150',[0,0],[20,-7],[15,14],[0,24]);oval(c,-7,-11,3,2,'#ffffffe0')}
const castlePieces={
 square:[400,301,96,'#6ac7c3'], triangle:[400,235,102,'#f29768'],
 circle:[400,283,24,'#ffcf68'], rectangle:[400,336,40,'#8064c8'],
 oval:[269,274,32,'#8ce5d9'], diamond:[487,178,27,'#ffd16c']
};
function castleShape(c,key,x,y,size,colour){
 c.save();c.translate(x,y);c.scale(size/40,size/40);
 const fill=grad(c,-22,44,'#ffffff99',colour,colour);
 if(key==='square')block(c,-19,-19,38,38,4,fill);
 if(key==='rectangle')block(c,-15,-22,30,44,4,fill);
 if(key==='triangle')shape(c,fill,[0,-21],[23,18],[-23,18]);
 if(key==='circle')oval(c,0,0,18,18,fill);
 if(key==='oval')oval(c,0,0,12,20,fill);
 if(key==='diamond')shape(c,fill,[0,-21],[17,0],[0,21],[-17,0]);
 c.restore();
}
function drawCastle(c,state){
 oval(c,400,405,198,19,'#18302380');
 for(const x of [222,486]){
  block(c,x,244,93,132,9,grad(c,244,132,'#8bb19a','#405e56'));
  for(let i=0;i<3;i++)block(c,x+4+i*30,230,24,36,4,grad(c,230,36,'#c2d6b8','#7d9b8d'));
  for(let i=0;i<4;i++){
   block(c,x+5,267+i*23,83,2,1,'#304b4a55');
   block(c,x+24+(i%2)*36,269+i*23,2,20,1,'#304b4a55');
  }
  block(c,x+5,356,83,12,3,'#a6bd9c');

 }
 block(c,377,362,46,13,3,'#59586d');
 block(c,481,162,8,78,3,'#edd485');
 shape(c,'#8669b5',[485,162],[529,161],[519,186],[486,191]);
 for(const [name,[x,y,size,colour]] of Object.entries(castlePieces)){
  c.save();c.globalAlpha=state.installed?.includes(name)||!state.targets||!state.targets.includes(name)?1:.22;
  castleShape(c,name,x,y,size,colour);c.restore();
 }
}
const familyRoles=['mum','dad','sister','brother','grandma','grandad'];
const roomsToExplore=['bedroom','bathroom','dining room','living room','kitchen','garden'];
const portraitColours=['#d87c80','#399ca3','#e5a66b','#8c7fd1','#b16da9','#63a283'];
function portrait(c,key){
 if(drawProp(c,'family',key,53))return;
 const i=familyRoles.indexOf(key), older=i>3, young=i===2||i===3;
 const skin=['#ffcea7','#edb787','#ffd1ab','#f6c498','#ffddbc','#e7b98e'][i];
 const hair=older?'#e4e5eb':['#633a35','#302733','#392735','#593a33'][i];
 oval(c,0,0,25,25,grad(c,-25,50,portraitColours[i],'#272743'));
 oval(c,0,12,16,11,portraitColours[i]);
 oval(c,0,-6,15,16,hair);oval(c,0,-3,12,13,skin);
 shape(c,hair,[-13,-6],[-10,-17],[6,-19],[13,-10],[7,-12],[1,-8],[-3,-12]);
 for(const x of [-5,5])oval(c,x,-3,1.6,2.1,'#2e2435');
 oval(c,0,4,4,1.6,'#a15e59');
 if(older){c.strokeStyle='#52455d';c.lineWidth=1.5;c.strokeRect(-10,-7,8,6);c.strokeRect(2,-7,8,6)}
 if(young){oval(c,-8,3,2,1,'#e79085');oval(c,8,3,2,1,'#e79085')}
}
function roomIcon(c,key){
 const light='#f6e6b5',ink='#554774';
 block(c,-24,-23,48,46,11,'#685c8e');
 if(key==='kitchen'){block(c,-16,-7,32,23,4,light);block(c,-13,0,26,12,3,ink);for (const x of [-9,9])oval(c,x,-10,4,2,light)}
 if(key==='bedroom'){block(c,-17,-4,34,16,4,light);block(c,-17,-13,8,17,3,light);block(c,-7,-4,21,7,3,'#78cbcd')}
 if(key==='bathroom'){block(c,-17,0,34,13,6,'#9ce2e0');block(c,8,-11,5,12,2,light);oval(c,4,-10,6,2,light)}
 if(key==='living room'){block(c,-15,-9,30,18,6,'#d994a7');block(c,-19,0,38,12,5,light)}
 if(key==='dining room'){block(c,-18,-5,36,8,3,light);for(const x of [-13,10])block(c,x,1,3,15,1,light);oval(c,0,-8,10,3,'#90c6d6')}
 if(key==='garden'){block(c,-10,3,20,11,4,'#e1a17b');oval(c,-5,-6,7,10,'#91d5a0');oval(c,6,-8,7,10,'#7cbc91')}
}
function mapPoint(index,i){
 return index===7?[110+i*116,360]:[[217,142],[604,142],[624,302],[410,299],[156,293],[357,421]][i];
}
function pickMap(index,x,y){
 const keys=index===7?familyRoles:roomsToExplore;
 return keys.find((_,i)=>{
  const [cx,cy]=mapPoint(index,i);
  return Math.abs(x-cx)<(index===7?53:68)&&y>cy-42&&y<cy+63;
 });
}
function drawFamily(c,installed){
 familyRoles.forEach((key,i)=>{
  const [x,y]=mapPoint(7,i), delivered=installed.includes(key);
  c.save();c.translate(x,y);c.scale(1.35,1.35);
  if(delivered)oval(c,0,0,29,29,'#ffe49d');
  portrait(c,key);c.restore();
  if(delivered){
   oval(c,x+26,y+28,18,6,'#2d261b60');
   c.strokeStyle='#ffda94';c.lineWidth=3;c.beginPath();c.ellipse(x+27,y+11,10,10,0,Math.PI,Math.PI*2);c.stroke();
   block(c,x+14,y+13,26,15,5,grad(c,y+13,15,'#e8ba78','#936139'));
   for(let j=0;j<4;j++)block(c,x+18+j*5,y+16,1,9,1,'#f7cb83');
  }
  block(c,x-40,y+38,80,25,9,delivered?'#65482e':'#241f38e8');
  c.font='800 14px system-ui';c.fillStyle='#fff3d3';c.textAlign='center';c.fillText(key,x,y+55);
 });
}
function drawHouse(c,installed){
 roomsToExplore.forEach((key,i)=>{
  const [x,y]=mapPoint(8,i), visited=installed.includes(key);
  c.save();c.translate(x,y);c.scale(.95,.95);
  if(visited)oval(c,0,0,34,34,'#ffdf81c0');
  roomIcon(c,key);c.restore();
  block(c,x-64,y+24,128,26,9,visited?'#88632f':'#241f38e8');
  c.font='800 14px system-ui';c.fillStyle='#fff3d3';c.textAlign='center';c.fillText(key,x,y+42);
 });
}
function fruitIcon(c,key){
 if(drawProp(c,'fruits',key,46))return;
 const colours={apple:'#e64e67',banana:'#f8d260',orange:'#f6a64e',pear:'#a4c875',mango:'#ef9e60',plum:'#a15cba'};
 const colour=colours[key];
 if(key==='banana'){
  c.strokeStyle=colour;c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(-17,-8);c.quadraticCurveTo(-5,19,18,8);c.stroke();
  c.strokeStyle='#fff1a0';c.lineWidth=2;c.beginPath();c.moveTo(-17,-6);c.quadraticCurveTo(-5,15,16,8);c.stroke();return;
 }
 oval(c,0,3,key==='mango'?20:18,key==='pear'?18:16,grad(c,-16,34,colour,'#52604c',colour));
 if(key==='pear')oval(c,0,-9,10,13,colour);
 oval(c,-5,-1,5,7,'#ffffff40');block(c,-1,-20,3,9,1,'#694b43');oval(c,7,-16,7,3,'#8bc58b');
}
function toyIcon(c,key){
 if(drawProp(c,'toys',key,52))return;
 if(key==='ball'){oval(c,0,0,20,20,grad(c,-20,40,'#ffdd79','#ee7887','#ac426c'));oval(c,-6,-7,6,4,'#ffffff66');return}
 if(key==='kite'){shape(c,'#6dd7d2',[0,-22],[18,-4],[0,19],[-18,-4]);shape(c,'#a490df',[0,-22],[18,-4],[0,19]);c.strokeStyle='#ffe3a6';c.lineWidth=2;c.beginPath();c.moveTo(0,18);c.quadraticCurveTo(6,23,-5,29);c.stroke();return}
 if(key==='train'){block(c,-23,-6,39,20,4,'#82c5e2');block(c,-18,-17,15,13,3,'#f6cd76');block(c,10,-14,7,10,2,'#dd7797');for(const x of [-14,9])oval(c,x,15,6,6,'#3b3453');return}
 if(key==='drum'){block(c,-19,-8,38,24,4,'#db6d91');oval(c,0,-8,19,6,'#fff1b7');oval(c,0,15,19,4,'#a45d78');for(const x of [-11,0,11])block(c,x,-3,2,14,1,'#f4c970');return}
 if(key==='teddy'){for(const x of [-13,13])oval(c,x,-13,7,7,'#be865a');oval(c,0,10,13,12,'#c88e60');oval(c,0,-6,16,14,'#d8a676');oval(c,0,0,7,5,'#ffdab0')}
 else{oval(c,0,-8,14,15,'#73536b');oval(c,0,-7,11,13,'#ffd5aa');shape(c,'#cf8acc',[0,3],[15,20],[-15,20])}
 for(const x of [-5,5])oval(c,x,-7,1.7,2,'#372846');
}
function animalIcon(c,key){
 if(drawProp(c,'animals',key,63))return;
 const fur={lion:'#e2ab59',zebra:'#f7ecdb',elephant:'#9da8d3',giraffe:'#f3bd68',monkey:'#ad7658',rhino:'#a3b5bc'}[key];
 if(key==='lion')oval(c,0,0,24,23,'#ad683e');
 for(const x of [-16,16])oval(c,x,-10,key==='elephant'?12:7,11,fur);
 oval(c,0,1,17,18,fur);
 if(key==='zebra')for(const x of [-9,0,9])shape(c,'#4f475b',[x-4,-13],[x+3,-16],[x,0]);
 if(key==='monkey')oval(c,0,3,12,12,'#f9c79d');
 if(key==='giraffe'){block(c,-11,-23,4,12,2,'#98705e');block(c,7,-23,4,12,2,'#98705e');oval(c,-9,10,3,4,'#b78250')}
 if(key==='elephant')block(c,-4,6,9,19,4,fur);
 if(key==='rhino')shape(c,'#f6e6c7',[0,-3],[5,9],[-5,9]);
 for(const x of [-6,6])oval(c,x,0,1.8,2.4,'#3a3250');
}
function foodIcon(c,key){
 if(drawProp(c,'foods',key,52))return;
 if(key==='bread'){block(c,-18,-12,36,30,7,'#b47948');oval(c,0,-9,18,13,'#c98d57');block(c,-14,-12,28,26,6,'#f8d9a1');oval(c,0,-9,14,8,'#ffe9b8');return}
 if(key==='cheese'){shape(c,'#ffda75',[-20,12],[-18,-5],[16,-16],[21,10]);for(const [x,y] of [[0,2],[11,-7],[-10,5]])oval(c,x,y,3,2,'#d49c51');return}
 if(key==='milk'||key==='water'){
  shape(c,key==='milk'?'#f6ecd7':'#9ddde7',[-14,-17],[14,-17],[10,17],[-10,17]);
  oval(c,0,-17,14,4,key==='milk'?'#fff9eb':'#daf6ff');block(c,-9,-9,3,20,1,'#ffffff91');return;
 }
 oval(c,0,6,20,13,key==='rice'?'#8ad0bc':'#d58a9c');
 oval(c,0,-1,19,8,key==='rice'?'#fff0d5':'#dd9758');
 for(const x of [-11,0,9])oval(c,x,-2,2.5,1.4,key==='rice'?'#e2cbab':'#f3ce84');
}
function drawKitchen(c,basket){
 oval(c,400,399,202,22,'#21152970');
 block(c,205,353,390,55,18,grad(c,349,61,'#fff0c8','#a98469'));
 block(c,224,354,352,27,10,'#f6dfbd');
 basket.forEach((key,i)=>{
  c.save();c.translate(258+i*56,350);c.scale(1.05,1.05);foodIcon(c,key);c.restore();
 });
}
function drawVillageWork(c,index,state,ms){
 const symbol=index===9?toyIcon:index===10?animalIcon:fruitIcon;
 const items=index===11?(state.fruitPicked?[state.fruitPicked]:state.basket||[]):(state.installed||[]);
 if(index===9){
  block(c,113,358,574,62,20,grad(c,358,62,'#69738a','#33394f'));
  for(let i=0;i<11;i++)oval(c,139+i*51,397,10,9,'#8b93a6');
 }
 if(index===10){oval(c,400,371,296,47,'#87af7135');oval(c,400,395,267,25,'#31473535')}
 if(index===11){
  oval(c,400,425,185,17,'#24213270');
  block(c,214,345,372,76,22,grad(c,341,82,'#efbd79','#8c5947'));
  for(let i=0;i<18;i++)block(c,228+i*20,354,2,55,1,'#e8b87d8a');
  for(let i=0;i<6;i++)block(c,219,356+i*9,362,3,1,'#764d485f');
  block(c,222,343,356,8,4,'#f2c797');

 }
 for(let i=0;i<items.length;i++){
  const move=i===items.length-1&&state.spark&&ms>=state.spark?Math.max(0,1-(ms-state.spark)/540):0;
  const x=(index===11?265:156)+i*(index===11?54:97)+(index===9?145*move:index===10?-95*move:0);
  const y=(index===11?346:362)-Math.sin(ms/600+i)*2;
  c.save();c.translate(x,y);c.scale(index===11?1.15:1.32,index===11?1.15:1.32);
  if(index===9)block(c,-27,-23,54,39,6,'#e8b27abb');
  symbol(c,items[i]);c.restore();
 }
}
const cityTypes=['clothes','feelings','weather'];
function cityIcon(c,index,key,size=55){
 if(drawProp(c,cityTypes[index-14],key,size))return;
 c.save();c.scale(size/55,size/55);
 if(index===14){
  const colour={'T-shirt':'#e279a0',trousers:'#74a3d7',hat:'#f3c067',trainers:'#7acfc4',jacket:'#b19be3',socks:'#93cca4'}[key];
  if(key==='T-shirt'||key==='jacket'){
   shape(c,colour,[-12,-19],[-26,-9],[-20,3],[-13,-1],[-13,21],[13,21],[13,-1],[20,3],[26,-9],[12,-19]);
   if(key==='jacket')block(c,-1,-17,2,34,1,'#eadcff');
  }else if(key==='trousers'){
   shape(c,colour,[-14,-22],[14,-22],[17,23],[5,23],[0,2],[-5,23],[-17,23]);
  }else if(key==='hat'){oval(c,0,10,24,8,colour);block(c,-14,-17,28,27,10,colour)}
  else{for(const x of [-12,12]){block(c,x-5,-15,9,24,3,colour);block(c,x-6,4,17,10,4,colour)}}
 }else if(index===15){
  oval(c,0,0,23,23,grad(c,-22,45,'#ffe2a3','#db9b7f'));
  for(const x of [-8,8])oval(c,x,-5,key==='surprised'?3:2,key==='tired'?1:3,'#503c59');
  c.strokeStyle='#79455b';c.lineWidth=2.8;c.beginPath();
  if(key==='surprised'||key==='scared')c.ellipse(0,9,4,5,0,0,Math.PI*2);
  else{c.moveTo(-8,9);c.quadraticCurveTo(0,key==='happy'?19:2,8,9)}
  c.stroke();
 }else{
  const hue=key==='sunny'?'#ffdf79':key==='stormy'?'#bda9dc':'#b9d7ef';
  if(key==='sunny')oval(c,0,0,21,21,hue);
  else if(key==='windy'||key==='foggy')for(let i=0;i<3;i++)block(c,-20+i*3,-11+i*10,36,4,2,hue);
  else{
   oval(c,-11,-3,12,10,hue);oval(c,0,-8,13,14,hue);oval(c,12,-2,12,9,hue);
   if(key==='rainy')for(const x of [-11,0,11])oval(c,x,14,2,6,'#72cef3');
   if(key==='stormy')shape(c,'#ffe392',[-2,4],[6,4],[2,12],[7,12],[-5,24],[-2,15],[-7,15]);
  }
 }
 c.restore();
}
function drawCity(c,index,installed,ms){
 const recent=installed.at(-1);
 if(index===16){
  block(c,240,193,320,206,27,grad(c,193,206,'#8fbfdc','#28466b'));
  block(c,252,206,296,176,19,grad(c,206,176,'#152743','#305b7a'));
  if(!recent)return;
  if(recent==='rainy'||recent==='stormy'){
   for(let i=0;i<15;i++){const x=269+i*19,y=219+(i*21+ms*.07)%146;block(c,x,y,2,9,1,'#8fdeff8a')}
  }else if(recent==='foggy'||recent==='windy'){
   for(let i=0;i<4;i++)oval(c,398+Math.sin(ms/850+i)*34,251+i*28,112-i*8,10,'#c0e1f342');
  }
  c.save();c.translate(400,277);cityIcon(c,index,recent,94);c.restore();
  c.fillStyle='#fff5d8';c.font='800 21px system-ui';c.textAlign='center';c.fillText(recent,400,355);
  return;
 }
 const isFashion=index===14;
 oval(c,400,403,302,25,'#19264472');
 block(c,98,370,604,39,16,grad(c,370,41,isFashion?'#c9889c':'#f3b671','#634762'));
 installed.forEach((word,i)=>{
  const x=149+i*100,y=348-(Math.sin(ms/700+i)*2);
  if(!isFashion){oval(c,x,y,37,37,'#ffd68b56');oval(c,x,y,31,31,'#ffdf81a0')}
  c.save();c.translate(x,y);cityIcon(c,index,word,isFashion?77:61);c.restore();
 });
}
const routeKinds=['transport','school','routine'];
function routeIcon(c,index,key,size=58){
 if(drawProp(c,routeKinds[index-17],key,size))return;
 oval(c,0,0,23,23,grad(c,-23,46,'#aee6e9','#5b689c'));
 c.fillStyle='#fff5d8';c.font='900 19px system-ui';c.textAlign='center';
 c.fillText(key[0].toUpperCase(),0,7);
}
function drawRoute(c,index,state,ms){
 const items=state.installed||[], transit=index===17, timeline=index===19;
 const y=timeline?365:379;
 oval(c,400,y+46,320,30,'#16203965');
 block(c,82,y-14,636,68,22,grad(c,y-14,68,transit?'#638da4':timeline?'#bd9fc9':'#bb906e','#443d60'));
 block(c,96,y+28,608,3,1,transit?'#f8d885':'#e5c9a2');
 for(let i=0;i<6;i++){
  const x=146+i*102, word=items[i], newest=i===items.length-1;
  const shift=transit&&newest&&state.spark&&ms>=state.spark?Math.max(0,1-(ms-state.spark)/550)*85:0;
  oval(c,x,y+11,37,19,word?'#e4c68b65':'#262a504d');
  if(timeline){
   c.fillStyle='#fff0c8';c.font='700 14px system-ui';c.textAlign='center';c.fillText(String(i+1),x,y+47);
  }
  if(!word)continue;
  c.save();c.translate(x+shift,y-14);routeIcon(c,index,word,74);c.restore();
 }
}
const kittenPlaces={in:[0,3],on:[0,-27],under:[0,29],'next to':[29,8],behind:[-13,-13],'in front of':[0,12]};
function kitten(c,x,y,size){
 if(loaded(kittenImage)){
  const width=size*kittenImage.naturalWidth/kittenImage.naturalHeight;
  c.drawImage(kittenImage,x-width/2,y-size/2,width,size);return;
 }
 oval(c,x,y,size*.31,size*.31,'#e9aa6d');
 shape(c,'#e9aa6d',[x-size*.3,y],[x-size*.31,y-size*.37],[x-size*.02,y-size*.18]);
 shape(c,'#e9aa6d',[x+size*.3,y],[x+size*.31,y-size*.37],[x+size*.02,y-size*.18]);
}
function crate(c,x,y,size,position){
 const [dx,dy]=kittenPlaces[position]||[0,0];
 if(position==='behind')kitten(c,x+dx*size,y+dy*size,31*size);
 for(const leg of [-18,18])block(c,x+(leg-2)*size,y+10*size,4*size,21*size,1*size,'#794d37');
 block(c,x-23*size,y-13*size,46*size,26*size,3*size,grad(c,y-13*size,26*size,'#eab777','#885735'));
 block(c,x-20*size,y-10*size,40*size,20*size,2*size,'#aa7549');
 for(const xShift of [-16,0,16])block(c,x+xShift*size,y-10*size,2*size,20*size,1*size,'#e7b17a');
 if(position==='in'){
  oval(c,x,y-8*size,18*size,6*size,'#5d4030');
  kitten(c,x,y-8*size,21*size);
  block(c,x-20*size,y-3*size,40*size,7*size,2*size,'#c48d5a');
 }else if(position&&position!=='behind')kitten(c,x+dx*size,y+dy*size,28*size);
}
function monsterArt(c,x,y,size,trait){
 const variants={big:[1.24,1.18],small:[.69,.69],tall:[.78,1.27],short:[1.09,.69],round:[1,1],long:[1.45,.77]};
 const [w,h]=variants[trait]||[1,1];
 c.save();c.translate(x,y);c.scale(w*size,h*size);
 oval(c,0,24,34,7,'#2a204659');
 if(loaded(monsterImage)){
  const width=57*monsterImage.naturalWidth/monsterImage.naturalHeight;
  c.drawImage(monsterImage,-width/2,-34,width,57);c.restore();return;
 }
 for(const x of [-19,19])oval(c,x,17,12,11,'#9c75df');
 oval(c,0,-3,29,27,grad(c,-30,56,'#e5bcf0','#ac83df','#7059b7'));
 for(const x of [-17,17]){oval(c,x,-24,8,13,'#f5bd80');oval(c,x,-26,4,7,'#ffe1b0')}
 for(const x of [-10,10]){oval(c,x,-8,6,8,'#fff6e0');oval(c,x+1,-7,2,4,'#463366')}
 oval(c,0,8,8,4,'#62488d');oval(c,-19,4,4,2,'#f4a1bb');oval(c,19,4,4,2,'#f4a1bb');
 c.restore();
}
function picnicIcon(c,key){
 oval(c,0,0,22,22,key==='likes'?'#73cba4':'#e3a67e');
 c.strokeStyle='#283054';c.lineWidth=5;c.lineCap='round';c.beginPath();
 if(key==='likes'){c.moveTo(-10,0);c.lineTo(-3,8);c.lineTo(11,-8)}
 else{c.moveTo(-8,0);c.lineTo(8,0)}
 c.stroke();
}
function drawIsland(c,index,state){
 const recent=state.installed?.at(-1);
 if(index===21){
  oval(c,404,411,192,24,'#1a342c70');crate(c,402,317,3.35,recent);return;
 }
 if(index===22){
  oval(c,400,397,176,33,'#2c214a78');oval(c,400,384,163,12,'#c9a4df96');
  monsterArt(c,400,295,3.6,recent);return;
 }
 for(const [i,label] of ['Picnic mat','Set aside'].entries()){
  const x=143+i*283;
  block(c,x,321,231,90,17,grad(c,321,90,i?'#ce9474':'#89b89e','#584b69'));
  c.fillStyle='#fff7dc';c.font='800 17px system-ui';c.textAlign='center';c.fillText(label,x+115,394);
 }
 const active=state.picnicFood;
 if(active){
  c.save();c.translate(recent==='does not like'?539:258,350);c.scale(1.42,1.42);
  if(active==='bread'||active==='cheese')foodIcon(c,active);else fruitIcon(c,active);
  c.restore();
 }
}
function marketIcon(c,key){
 if(['apple','banana'].includes(key))fruitIcon(c,key);
 else foodIcon(c,key);
}
function islandFinalIcon(c,index,key){
 if(index===25){marketIcon(c,key);return}
 if(index===24){
  c.strokeStyle='#a5e4da';c.lineWidth=4;
  c.beginPath();c.ellipse(-4,-4,15,15,0,0,Math.PI*2);c.moveTo(8,8);c.lineTo(19,20);c.stroke();
  c.fillStyle='#fff5e0';c.font='900 17px system-ui';c.textAlign='center';c.fillText('?',-4,2);return;
 }
 if(index===26){
  block(c,-24,-16,48,29,8,grad(c,-16,29,'#ffe6b2','#cc9b83'));
  shape(c,'#cc9b83',[-10,10],[-14,22],[3,10]);
  for(const x of [-10,0,10])oval(c,x,-2,2.8,2.8,'#494267');return;
 }
 if(index===27){
  if(key==='MIRA'){person(c,'mira',0,20,46,0);return}
  if(key==='bread'){foodIcon(c,key);return}
  if(key==='green bag'){block(c,-16,-15,32,35,8,'#83c9a1');block(c,-11,3,22,12,5,'#519888');return}
  if(key==='pond'){oval(c,0,7,21,12,'#85d6ea');oval(c,-8,6,7,3,'#b7e9eb');return}
  if(key==='duck'){oval(c,0,5,20,12,'#ffda85');oval(c,10,-6,10,10,'#ffe49f');block(c,13,-4,12,6,3,'#eaa05c');return}
  block(c,-15,-6,30,24,4,'#f1c199');shape(c,'#ab81c2',[-20,-3],[0,-22],[20,-3]);block(c,-3,4,8,14,2,'#654970');
 }
}
function drawFinalWorld(c,index,state,ms){
 const items=state.installed||[];
 if(index>=28){
  oval(c,400,426,235,26,'#211c4670');
  person(c,'aim',245,415,204,ms);person(c,'mira',400,423,221,ms);person(c,'dan',555,415,204,ms);
  if(state.phase==='done'){
   for(let i=0;i<6;i++)oval(c,245+i*61,449,10,5,'#ffdb8a');
  }
  return;
 }
 const inMarket=index===25;
 const ink=inMarket?'#537a8c':index===27?'#876397':'#976e89';
 block(c,125,355,550,65,20,grad(c,355,65,ink,'#3c3657'));
 const selected=inMarket?(state.basket||[]):items;
 if(index===27){
  shape(c,'#d2a77c',[226,227],[398,249],[575,226],[579,366],[403,385],[222,362]);
  shape(c,'#fff0c8',[235,235],[398,257],[399,376],[231,353]);
  shape(c,'#f9dfad',[402,257],[567,234],[569,355],[403,376]);
 }
 selected.slice(0,6).forEach((word,i)=>{
  c.save();c.translate(171+i*91,index===27?333:353);
  islandFinalIcon(c,index,word);c.restore();
 });
}
function robotPart(c,name){
 const metal=grad(c,-25,50,'#d8ffff','#56a9c8','#2c4766');
 if(name==='head'){block(c,-22,-19,44,36,13,metal);block(c,-16,-12,32,21,8,'#162541');oval(c,-7,-2,3,4,'#84fff3');oval(c,7,-2,3,4,'#84fff3');return}
 if(name==='hand'){for(let i=0;i<4;i++)block(c,-16+i*9,-19+i%2*4,7,23,3,metal);block(c,-19,-4,39,22,9,metal);return}
 if(name==='foot'){block(c,-14,-16,20,25,5,metal);block(c,-16,0,36,17,7,metal);return}
 if(name==='shoulder'){oval(c,0,0,18,18,metal);oval(c,0,0,8,8,'#364b69');return}
 block(c,name==='leg'?-13:-8,-21,name==='leg'?26:16,42,7,metal);oval(c,0,name==='leg'?1:-14,5,5,'#22365a');
}
function person(c,name,x,y,height,ms=0,action='',t=0,face=1){
 const [, , sourceWidth, sourceHeight]=castFrames[name];
 const airborne=action==='jump'?Math.sin(Math.PI*t)*73:0;
 const walking=action==='walk'||action==='run';
 const bounce=walking?Math.abs(Math.sin(t*Math.PI*3))*7:Math.sin(ms/415+x)*1.65;
 const width=height*sourceWidth/sourceHeight;
 oval(c,x,y,width*.43*(1-airborne/150),9,'#0d132780');
 if(!loaded(castAtlas))return;
 c.save();
 c.translate(x,y-airborne-bounce);
 c.rotate(walking?face*Math.sin(t*Math.PI*3)*.062:action==='clap'?Math.sin(t*Math.PI)*.05:0);
 c.scale(face,1);
 drawFrame(c,name,-width/2,-height,width,height);
 c.restore();
}
function drawBolt(c,installed,targets,ms){
 const [, , sourceWidth,sourceHeight]=castFrames['bolt-body'];
 const height=299, y=423-height;
 const width=height*sourceWidth/sourceHeight;
 const x=(800-width)/2;
 const completed=targets.every(piece=>installed.includes(piece));
 oval(c,400,420,135,17,'#102338a8');
 oval(c,400,416,112,10,completed?'#9afade95':'#80e6fc5c');
 for(const name of boltPieces){
  c.save();c.globalAlpha=name==='body'||installed.includes(name)||!targets.includes(name)?1:.27;
  drawFrame(c,'bolt-'+name,x,y,width,height);c.restore();
 }
 if(completed){
  const shimmer=Math.sin(ms/400)*.22+.38;
  oval(c,400,420,82,2,'rgba(183,255,244,'+shimmer+')');
 }
}
function background(c,index,t){
 const p=palettes[index], image=rooms[index];
 if(image.complete&&image.naturalWidth){
  const sourceHeight=image.naturalWidth*H/W;
  c.drawImage(image,0,(image.naturalHeight-sourceHeight)*.52,image.naturalWidth,sourceHeight,0,0,W,H);
  c.fillStyle=grad(c,240,248,'#0c142100','#11182a61');c.fillRect(0,240,W,248);
  for(let i=0;i<12;i++){
   const y=60+(i*67+Math.sin(t+i)*16)%365,x=(i*163+t*(8+i))%W;
   oval(c,x,y,2+i%3,2+i%3,p[4]+'45');
  }
  return;
 }
 c.fillStyle=grad(c,0,H,p[0],p[1],p[2]);c.fillRect(0,0,W,H);
 const light=c.createRadialGradient(599,116,15,599,116,230);light.addColorStop(0,p[4]+'55');light.addColorStop(1,p[4]+'00');c.fillStyle=light;c.fillRect(0,0,W,H);
 oval(c,609,101,59,59,p[4]+'48');oval(c,604,95,52,52,p[4]+'45');
 for(let i=0;i<35;i++)oval(c,(i*117+31)%W,22+(i*73)%250,1+i%3*.65,1+i%3*.65,p[4]+(Math.sin(i+t*2)>0?'af':'45'));
 for(let i=0;i<8;i++){const x=i*130-90;shape(c,p[2]+'99',[x,342],[x+84,140+(i*31)%130],[x+142,278],[x+225,358])}
 for(let i=0;i<5;i++){
  const x=48+i*177,y=176+i%2*37,w=73+i%3*18,h=177-i%2*37;
  if(index===4){shape(c,p[3],[x,y+123],[x+19,y-18],[x+w,y+132]);shape(c,p[2],[x+19,y-18],[x+35,y+88],[x+w,y+132]);continue}
  if(index===3){c.strokeStyle=p[4]+'75';c.lineWidth=11;c.beginPath();c.ellipse(400,326,310-i*14,174-i*12,0,Math.PI,Math.PI*2);c.stroke();continue}
  block(c,x+13,y-17,w,h+17,25,p[2]);block(c,x,y,w,h,21,grad(c,y,h,p[3],p[2]));
  for(let j=0;j<3;j++)block(c,x+14+j*22,y+31,9,54,4,p[4]+'99');
  block(c,x+16,y+119,w-32,53,8,p[2]);
 }
 shape(c,grad(c,330,150,p[3],p[2]),[0,320],[800,320],[800,488],[0,488]);
 for(let i=0;i<11;i++)shape(c,p[4]+'22',[i*80,320],[i*80+2,320],[400+(i*80-400)*1.65,488],[398+(i*80-400)*1.65,488]);
 for(const y of [327,349,382,432,481]){c.fillStyle=p[4]+'32';c.fillRect(0,y,800,2)}
 for(let i=0;i<9;i++)oval(c,18+i*96,447,13,2,p[4]);
}
function stage(canvas,index,state={},ms=0){
 const c=canvas.getContext('2d');c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
 background(c,index,ms/1000);
 const installed=state.installed||[], step=state.step||0;
 const fade=state.spark?Math.max(0,1-(ms-state.spark)/650):0;
 if(fade>0&&fade<=1){
  c.save();c.globalAlpha=fade;
  for(let i=0;i<14;i++){
   const angle=i*Math.PI/7,distance=34+(1-fade)*124;
   oval(c,400+Math.cos(angle)*distance,322+Math.sin(angle)*distance*.42,2.5,2.5,'#ffeb9d');
  }
  c.restore();
 }
 if(index===0){
  const flight=state.motion?Math.min(1,Math.max(0,(ms-state.motion.at)/520)):1;
  if(flight<1){const x=400+(state.step%3-1)*162*flight,y=433-Math.sin(flight*Math.PI/2)*124;block(c,x-19,y-13,38,26,6,'#ded6ff');shape(c,'#9684cb',[x-19,y-11],[x,y+4],[x+19,y-11])}
  person(c,'aim',210,413,210,ms);
  person(c,'mira',400,417,218,ms);
  person(c,'dan',594,413,210,ms);
  for(const [i,name] of ['AIM','MIRA','DAN'].entries()){
   const x=[210,400,594][i];
   block(c,x-34,417,68,23,10,'#151e38db');
   c.fillStyle='#fff8db';c.font='800 13px system-ui';c.textAlign='center';c.fillText(name,x,433);
  }
  for(let i=0;i<installed.length;i++){oval(c,255+i*57,456,12,5,'#ffda83');oval(c,255+i*57,454,9,5,'#fff0b0')}
 }
 if(index===1)drawBolt(c,installed,state.targets||boltPieces.slice(1),ms);
 if(index===2){
  for(let i=0;i<6;i++){block(c,120+i*105,398,53,10,4,i<step?'#9ff6cf':'#281f46');if(i===1)block(c,184,365,17,39,5,'#ffe29b')}
  const movement=state.motion,t=movement?Math.min(1,(ms-movement.at)/460):0;
  person(c,'aim',94+step*97-(movement?(1-t)*97:0),406,190,ms,movement?.key,t,state.face||1);
 }
 if(index===3){for(let i=0;i<6;i++){const x=145+i*102,y=322-i%2*44;block(c,x-12,y+12,24,92,9,'#43315f');oval(c,x,y,30,22,'#281f47');if(installed[i]){oval(c,x,y,52,43,colours[installed[i]]+'44');c.save();c.translate(x,y);gem(c,colours[installed[i]]);c.restore()}}}
 if(index>=9&&index<=11)drawVillageWork(c,index,state,ms);
 if(index===12)drawKitchen(c,state.basket||[]);
 if(index>=14&&index<=16)drawCity(c,index,installed,ms);
 if(index>=17&&index<=19)drawRoute(c,index,state,ms);
 if(index>=21&&index<=23)drawIsland(c,index,state);
 if(index>=24&&index<=29)drawFinalWorld(c,index,state,ms);
 if(index===7)drawFamily(c,installed);
 if(index===8)drawHouse(c,installed);
 if(index===5)drawCastle(c,state);
 if(index===6||index===13||index===20){
  person(c,'aim',250,410,193,ms);person(c,'mira',400,415,197,ms);person(c,'dan',550,410,193,ms);
  for(let i=0;i<6;i++)oval(c,260+i*56,445,12,6,i<step?'#ffdd78':'#2e2849');
 }
 if(index===4){
  oval(c,400,414,127,19,'#221b33');block(c,304,326,192,78,19,grad(c,325,80,'#f1b461','#b66a44','#65415e'));block(c,326,299,148,48,14,grad(c,290,65,'#d19356','#593850'));
  block(c,312,389,176,12,5,'#6f3d35');block(c,314,333,172,12,5,'#ffdc87');
  for(const x of [326,456]){
   block(c,x,329,17,68,6,grad(c,329,64,'#fff0a6','#b5743e'));
   oval(c,x+8,383,3,3,'#633b41');
  }
  block(c,386,330,29,24,6,'#f8d880');oval(c,400,341,4,5,'#543842');
  for(let i=0;i<(state.count||0);i++){c.save();c.translate(343+i%3*54,366-Math.floor(i/3)*39);c.scale(.69,.69);gem(c,i%2?'#e792ff':'#73e4ff');c.restore()}
 }
}
function icon(canvas,key,index){
 const c=canvas.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);c.translate(canvas.width/2,canvas.height/2);c.scale(canvas.width/82,canvas.height/70);
 if(index===9){toyIcon(c,key);return}
 if(index===10){animalIcon(c,key);return}
 if(index===11){fruitIcon(c,key);return}
 if(index===12){foodIcon(c,key);return}
 if(index>=14&&index<=16){cityIcon(c,index,key);return}
 if(index>=17&&index<=19){routeIcon(c,index,key);return}
 if(index===21){crate(c,0,0,.65,key);return}
 if(index===22){monsterArt(c,0,0,.68,key);return}
 if(index===23){picnicIcon(c,key);return}
 if(index>=24&&index<=27){islandFinalIcon(c,index,key);return}
 if(index===7){portrait(c,key);return}
 if(index===8){roomIcon(c,key);return}
 if(index===1){
  const frame=castFrames['icon-'+key];
  if(frame&&loaded(castAtlas)){
   const [, , sourceWidth,sourceHeight]=frame;
   const fit=Math.min(68/sourceWidth,59/sourceHeight);
   const w=sourceWidth*fit,h=sourceHeight*fit;
   drawFrame(c,'icon-'+key,-w/2,-h/2,w,h);
  }else robotPart(c,key);
  return;
 }if(index===5){castleShape(c,key,0,0,38,castlePieces[key][3]);return}if(index>=3){gem(c,colours[key]||'#7ce6ff');return}
 if(index===0){
  const fills={hello:'#9ae3ff',goodbye:'#c6b8ff','good morning':'#ffd778','thank you':'#ffa5c0','see you':'#aff3cd'};
  const marks={hello:'Hi',goodbye:'Bye','good morning':'☀','thank you':'♥','see you':'2m'};
  block(c,-27,-18,54,36,8,fills[key]);c.fillStyle='#291e42';c.textAlign='center';c.font='900 17px system-ui';c.fillText(marks[key],0,6);return
 }
 c.lineCap='round';c.lineWidth=5;c.strokeStyle='#c9f1ff';c.beginPath();c.moveTo(0,-9);c.lineTo(0,6);c.moveTo(-10,key==='clap'?-12:4);c.lineTo(0,-3);c.lineTo(11,key==='jump'?-17:3);c.moveTo(-12,key==='stop'?22:14);c.lineTo(0,6);c.lineTo(12,key==='jump'?13:22);c.stroke();oval(c,0,-17,6,6,'#ffd987');
}
return {stage,icon,pickMap};
})();
