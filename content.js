// Spoken language and phonics are separate strands.
window.retryPrompt = 'Have another go. You can listen again.';
window.course = [
 {id:'greetings', title:'Meet the Heroes', topic:'Greetings', scene:'Academy Gate', tint:'#684dda', verb:'Deliver a greeting', mechanic:'Deliver message cards to heroes based on the social situation.', words:['hello','goodbye','good morning','my name is','thank you','see you'], pool:['hello','goodbye','good morning','thank you','see you'], tasks:[
 ['Hello. Give AIM a hello card.','hello','AIM arrives at the academy.'],
 ['Give MIRA a goodbye card.','goodbye','MIRA is leaving the academy.'],
 ['Say good morning to DAN.','good morning','The sun is rising over the academy.'],
 ['BOLT gives you a map. Say thank you.','thank you','BOLT hands you the map.'],
 ['You will meet AIM again tomorrow. Say see you.','see you','AIM waves at the end of the day.'],
 ['Greet your new teammate at the door.','hello','The academy gates open for your new teammate.']],
 model:'Hello! My name is AIM.', phonics:['s','a'], decode:[], home:'Sambut ahli keluarga dengan “Hello”. Minta anak ucap “Goodbye” ketika beredar.', transfer:'A new friend comes to your home. Greet them.'},
 {id:'robot', title:'Build a Robot', topic:'My Body', scene:'BOLT Robotics Lab', tint:'#25b8c8', verb:'Install a part', mechanic:'Select or drag body parts into the assembly bay.', words:['head','hand','leg','arm','foot','shoulder'], pool:['head','hand','leg','arm','foot','shoulder'], tasks:[
 ['Attach the head.','head','BOLT needs a part to look around.'],
 ['Attach the hand.','hand','BOLT needs to pick up a tool.'],
 ['Attach the leg.','leg','BOLT needs a part to walk.'],
 ['Attach the arm.','arm','BOLT needs to reach up.'],
 ['Attach the foot.','foot','BOLT needs a part to stand on.'],
 ['Attach the shoulder.','shoulder','BOLT needs a joint between its body and arm.']],
 model:'This is my hand. I can wave.', phonics:['t'], decode:['at','sat'], home:'Minta anak tunjuk bahagian badan sendiri dengan arahan “Touch your head” dan “Show me your hand”.', transfer:'Point to the same body part on a toy and name it.'},
 {id:'training', title:'Superhero Training', topic:'Actions', scene:'Sky Training Deck', tint:'#e17d57', verb:'Do the action', mechanic:'Control a hero and perform actions to advance along the course.', words:['walk','jump','stop','clap','turn','run'], pool:['walk','jump','stop','clap','turn','run'], tasks:[
 ['Walk towards the gate.','walk','The gate is ahead.'],
 ['Jump over the beam.','jump','A low beam blocks the path.'],
 ['Stop at the line.','stop','Wait for the gate to open.'],
 ['Clap your hands.','clap','Your teammate has finished training.'],
 ['Turn to face the other way.','turn','A teammate is behind you.'],
 ['Run to the finish.','run','The finish line is clear.']],
 model:'I can jump. Can you jump?', phonics:['p'], decode:['pat','tap','sap'], home:'Beri arahan “Jump”, “Walk” atau “Stop” secara rawak. Tukar peranan supaya anak pula beri arahan.', transfer:'Give someone a new action instruction to follow.'},
 {id:'rainbow', title:'Rainbow Rescue', topic:'Colours', scene:'Rainbow Observatory', tint:'#d963a8', verb:'Restore a light', mechanic:'Move coloured crystals into a lantern to light the bridge.', words:['red','blue','yellow','green','pink','purple'], pool:['red','blue','yellow','green','pink','purple'], tasks:[
 ['Put the red crystal in the lantern.','red','A lantern on the bridge has gone out.'],
 ['Put the blue crystal in the lantern.','blue','The next section is dark.'],
 ['Put the yellow crystal in the lantern.','yellow','Light the way to the tower.'],
 ['Put the green crystal in the lantern.','green','Light the arch near the tower.'],
 ['Put the pink crystal in the lantern.','pink','Light the tower steps.'],
 ['Put the purple crystal in the lantern.','purple','Light the final lantern.']],
 model:'I can see a blue light.', phonics:['i'], decode:['sit','tip','pit'], home:'Minta anak cari satu benda biru dan satu benda merah berdekatan. Galakkan ayat “I can see a blue …”.', transfer:'Describe the colour of a real object you choose.'},
 {id:'treasure', title:'Treasure Hunt', topic:'Numbers', scene:'Treasure Cavern', tint:'#e5aa4b', verb:'Count into the chest', mechanic:'Gather individual gems, then close the chest when the quantity matches.', words:['one','two','three','four','five','six'], pool:['one','two','three','four','five','six'], tasks:[
 ['Put two gems in the chest.','two','The first chest needs a small delivery.'],
 ['Put one gem in the chest.','one','A second chest opens.'],
 ['Put three gems in the chest.','three','A chest glows beside the wall.'],
 ['Put four gems in the chest.','four','Deliver gems to the deep cavern.'],
 ['Put five gems in the chest.','five','Fill another chest for BOLT.'],
 ['Put six gems in the chest.','six','Stock the final treasure chest.']],
 model:'I have two gems. Let’s count them.', phonics:['n'], decode:['pin','pan','tin','ant'], home:'Guna pembilang sebenar. Minta “Give me two spoons”, kemudian tukar jumlah dan objek.', transfer:'Ask for a different number of a real object. Count aloud.'}
];
window.course.push(
 {id:'shapes',title:'Shape Kingdom',topic:'Shapes',scene:'Castle Workshop',tint:'#60bd8f',verb:'Build the castle',mechanic:'Fit shape blocks into the castle. Tap a block or drag it to the blueprint.',words:['circle','square','triangle','rectangle','oval','diamond'],pool:['circle','square','triangle','rectangle','oval','diamond'],tasks:[
 ['Put the square in the wall.','square','Start building the castle wall.'],
 ['Put the triangle on the roof.','triangle','The roof needs its top piece.'],
 ['Put the circle above the door.','circle','Give the castle a round window.'],
 ['Put the rectangle in the doorway.','rectangle','Add a door for the castle.'],
 ['Put the oval on the left tower.','oval','Light up the tower with a window.'],
 ['Put the diamond on the flag.','diamond','Finish the flag above the castle.']],
 model:'This is a square. This is a triangle.',phonics:[],decode:['sat','pin','tap','ant'],home:'Bina sebuah rumah daripada bentuk kertas. Minta anak sebut bentuk dulu, kemudian tunjuk tempatnya.',transfer:'Find a circle and a rectangle at home. Name each shape.'},
 {id:'challenge',circuit:true,title:'Hero Challenge I',topic:'Revision',scene:'Hero Academy Review',tint:'#e7b35f',verb:'Complete the review circuit',mechanic:'Help the team again in six short challenges using words you have already met.',words:[],pool:[],tasks:[
 ['AIM is leaving. Give AIM a goodbye card.','goodbye','The team is going home.',0],
 ['BOLT wants to look around. Put on the head.','head','The robot is almost ready.',1],
 ['Jump over the low beam.','jump','The beam is across your path.',2],
 ['Light the bridge with the blue crystal.','blue','A lantern needs a crystal.',3],
 ['Count two gems into the chest.','two','Pack the gems for the team.',4],
 ['Use the triangle to finish the castle roof.','triangle','The roof needs its final piece.',5]],
 model:'Let’s help the heroes again.',phonics:[],decode:['pan','sit','pat','tin'],home:'Ulang tiga arahan daripada misi lepas sambil bermain. Tukar urutan supaya anak perlu mendengar setiap arahan.',transfer:'Show someone one thing you can do. Say it in English.'}
);

window.course.forEach(mission=>{
 mission.assessmentNotes = 'Independent first response after a prompt; errors and visual help are logged separately.';
 mission.mapping = 'Draft Pre-A1 descriptor alignment and broad KPM communication/literacy alignment.';
 mission.prerequisites = 'Follow a modelled one-step prompt. Adult may model controls before assessment.';
 mission.accessibility = 'Keyboard and touch controls, text version, colour names for assistive technology, reduced motion.';
 mission.exposure = mission.id==='robot'?['attach','wave']:mission.id==='rainbow'?['crystal','lantern']:mission.id==='treasure'?['gem','chest']:mission.id==='training'?['gate','beam']:['teammate','academy'];
 mission.instructions = mission.tasks.map(task=>task[0]);
 mission.dialogue = [mission.model,mission.transfer];
 mission.hintProgression = ['Independent response','Replay prompt','Show illustration or cue','Model with an adult','Fresh recheck'];
 mission.ageVariants = [4,5,6,7].map(age=>({id:mission.id+'-'+age,age,levels:['Foundation','Developing','Advanced'],coreCount:age-1}));
});

window.reviewPrompts = mission => {
 return {
    greetings:{hello:'A new friend arrives. Give them a hello card.',goodbye:'You are leaving the club. Say goodbye.', 'good morning':'You meet DAN before breakfast. Say good morning.','thank you':'MIRA helps you find your bag. Say thank you.','see you':'You will meet your friend again soon. Say see you.'},
    robot:{head:'Find BOLT’s head and install it.',hand:'Install the hand so BOLT can wave.',leg:'Install the leg so BOLT can walk.',arm:'Find an arm to help BOLT reach.',foot:'Give BOLT a foot to stand on.',shoulder:'Add the shoulder joint.'},
    training:{walk:'Walk back to the academy.',jump:'Jump over a puddle.',stop:'Stop near the closed door.',clap:'Clap for your teammate.',turn:'Turn towards the sound.',run:'Run to the safe finish line.'},
    rainbow:Object.fromEntries(mission.pool.map(color=>[color,'For the tower light, find a '+color+' crystal.'])),
    treasure:Object.fromEntries(mission.pool.map(n=>[n,'Count '+n+' gems for MIRA’s chest.'])),
    shapes:Object.fromEntries(mission.pool.map(shape=>[shape,'Choose the '+shape+' block for the castle.'])),
    challenge:{},
    family:Object.fromEntries(mission.pool.map(word=>[word,"A basket is ready. Give it to "+word+"."])),
    house:Object.fromEntries(mission.pool.map(word=>[word,"Find the "+word+" on the house map."])),
    toys:Object.fromEntries(mission.pool.map(word=>[word,"Find the "+word+" for this delivery."])),
    safari:Object.fromEntries(mission.pool.map(word=>[word,"Show the ranger the "+word+"."])),
    fruit:Object.fromEntries(mission.pool.map(word=>[word,"Pick one "+word+" for the basket."])),
    chef:Object.fromEntries(mission.pool.map(word=>[word,"Serve the "+word+" on the tray."])),
    "village-challenge":{},
    fashion:Object.fromEntries(mission.pool.map(word=>[word,["trousers","trainers","socks"].includes(word)?"Add the "+word+" to the hero kit.":"Find the "+word+" for the hero kit."])),
    feelings:Object.fromEntries(mission.pool.map(word=>[word,"This time I feel "+word+". Choose that feeling."])),
    transport:Object.fromEntries(mission.pool.map(word=>[word,"Find the "+word+" for the next trip."])),
    school:Object.fromEntries(mission.pool.map(word=>[word,"Find the "+word+" for the classroom."])),
    routine:Object.fromEntries(mission.pool.map(word=>[word,"I "+word+". Add this action to the timeline."])),
    "city-challenge":{},
    kitten:Object.fromEntries(mission.pool.map(word=>[word,"Check "+word+" the crate for the kitten."])),
    monster:Object.fromEntries(mission.pool.map(word=>[word,"Build a monster with a "+word+" body."])),
    picnic:{"likes":"I like pears. Put the pear on my picnic mat.","does not like":"I do not like bread. Set the bread aside."},
    detective:Object.fromEntries(mission.tasks.map(([q,k])=>[k,q])),
    shopping:Object.fromEntries(mission.pool.map(word=>[word,"Add "+word+" to the trolley."])),
    cafe:Object.fromEntries(mission.tasks.map(([q,k])=>[k,q])),
    story:Object.fromEntries(mission.tasks.map(([q,k])=>[k,q])),
    quest:{},final:{},
    weather:Object.fromEntries(mission.pool.map(word=>[word,"Send the "+word+" forecast to the display."]))
   }[mission.id];
};

// Age-specific Fruit Farm pilot. The other missions continue using the shared route.
window.fruitRoutes = {
 4: {
  focus:'Listen and point',
  model:'This is an apple. Touch a picture to hear its name.',
  transfer:'Look at a real fruit. Point to it when someone says its name.',
  rounds:[
   {prompt:'Pick an apple.',items:['apple']},
   {prompt:'Find the banana.',items:['banana']},
   {prompt:'Pick an orange.',items:['orange']}
  ]
 },
 5: {
  focus:'Listen and count',
  model:'Here is one pear. Here are two apples.',
  transfer:'Say “two apples” or name another fruit and its number.',
  rounds:[
   {prompt:'Put two apples in the basket.',items:['apple','apple']},
   {prompt:'Put one banana in the basket.',items:['banana']},
   {prompt:'Put three oranges in the basket.',items:['orange','orange','orange']},
   {prompt:'Put two pears in the basket.',items:['pear','pear']}
  ]
 },
 6: {
  focus:'Follow two-part instructions',
  model:'First I picked two apples. Then I added one pear.',
  transfer:'Tell someone what you picked. Try “I picked two apples and one pear”.',
  rounds:[
   {prompt:'Pick two apples, then add one pear.',items:['apple','apple','pear']},
   {prompt:'First pick a banana, then add two oranges.',items:['banana','orange','orange']},
   {prompt:'Pick one mango, then add one plum.',items:['mango','plum']},
   {prompt:'Pick two pears, then add one apple.',items:['pear','pear','apple']}
  ]
 },
 7: {
  focus:'Listen to a customer and update the order',
  model:'I would like an apple and a banana, please. Actually, could I have a pear instead of the banana?',
  transfer:'Take an order from someone. Ask what has changed, then say “Here you are”.',
  rounds:[
   {prompt:'I would like one apple and one banana, please.',items:['apple','banana'],
    change:'Could I have a pear instead of the banana, please?',changedItems:['apple','pear'],swap:{out:'banana',in:'pear'}},
   {prompt:'I would like two oranges and a plum, please.',items:['orange','orange','plum'],
    change:'Actually, please take out one orange and add a mango.',changedItems:['orange','plum','mango']},
   {prompt:'Could I have two pears and one apple, please?',items:['pear','pear','apple'],
    change:'I only need one pear, please. Keep the apple.',changedItems:['pear','apple']}
  ]
 }
};

window.fruitFoundation = {
 4: {
  ...window.fruitRoutes[4], breakAfter:3, bonus:true,
  rounds:[
   ...window.fruitRoutes[4].rounds,
   {prompt:'Find the yellow banana.',items:['banana']},
   {prompt:'Give BOLT a pear.',items:['pear']}
  ]
 },
 5: {
  ...window.fruitRoutes[5],
  rounds:[...window.fruitRoutes[5].rounds,
   {prompt:'Pick three plums for the basket.',items:['plum','plum','plum']}
  ]
 },
 6: {
  ...window.fruitRoutes[6], breakAfter:4,
  rounds:[
   {prompt:'Pick two apples for the basket.',items:['apple','apple']},
   window.fruitRoutes[6].rounds[0],
   {prompt:'Put two plums in the basket.',items:['plum','plum']},
   window.fruitRoutes[6].rounds[1],
   window.fruitRoutes[6].rounds[2],
   {prompt:'Pick three oranges for the basket.',items:['orange','orange','orange']},
   window.fruitRoutes[6].rounds[3]
  ]
 },
 7: {
  ...window.fruitRoutes[7], breakAfter:4,
  rounds:[
   {prompt:'Could I have a mango, please?',items:['mango']},
   {prompt:'I would like two plums, please.',items:['plum','plum']},
   {prompt:'Could I have one orange and one pear, please?',items:['orange','pear']},
   window.fruitRoutes[7].rounds[0],
   {prompt:'One banana for my snack, please.',items:['banana']},
   {prompt:'Could I have two pears, please?',items:['pear','pear']},
   window.fruitRoutes[7].rounds[1]
  ]
 }
};


// Prompts are aligned with the existing task slots so the scene, answer and
// progress evidence stay linked even when an older learner hears a new clue.
const missionClues = {
 greetings:[
  'You meet a new teammate at the gate. Greet them.',
  'MIRA is going home and you are staying here. What do you say as she leaves?',
  'DAN arrives just after breakfast. Give him a greeting for this time of day.',
  'BOLT found your missing map and brought it back. What do you say?',
  'You and AIM have made plans to meet tomorrow. What do you say before you go?',
  'A new member comes through the gate. You want to introduce yourself. Which greeting should you start with?'
 ],
 robot:[
  'Fit the part that holds BOLT’s eyes.',
  'BOLT needs to grip a tool. Fit the part with fingers.',
  'Fit the part that bends at the knee.',
  'Fit the part that bends at the elbow.',
  'Fit the part that goes inside a shoe.',
  'Fit the joint where an arm meets the body.'
 ],
 training:[
  'The floor is slippery. Move towards the gate slowly, one step at a time.',
  'A beam blocks the floor. Get over it without touching it.',
  'The gate is closed. Stay at the line.',
  'Your teammate has finished. Make a sound by bringing your palms together.',
  'A voice calls from behind you. Face the other way.',
  'The finish line is clear. Move faster than a walk.'
 ],
 rainbow:[
  'Repair the lantern with a crystal the colour of a ripe strawberry.',
  'Choose the crystal the colour of a clear sky.',
  'Choose the crystal the colour of a ripe banana.',
  'Find a crystal the colour of fresh grass.',
  'Choose the crystal the colour of flamingo feathers.',
  'Find the crystal the colour of lavender flowers.'
 ],
 treasure:[
  'Put one gem in for AIM and one for MIRA. How many go in the chest altogether?',
  'You had two gems, but you gave one away. Put what is left in the chest.',
  'BOLT has two gems and finds one more. Put all his gems in the chest.',
  'Two heroes each bring two gems. Put them all in the chest.',
  'You find three gems by the door and two by the wall. Put them together.',
  'There are three gems on each side of the cave. Put all of them in the chest.'
 ],
 shapes:[
  'Build the wall with a shape that has four equal straight sides and four right angles.',
  'Finish the roof with a piece with three straight sides.',
  'Pick a window shaped like a wheel, with no corners.',
  'Choose a door with four right angles and two longer sides.',
  'Pick a rounded window shaped like an egg.',
  'Pick the badge shaped like the diamond on a playing card.'
 ],
 challenge:[
  'AIM is heading home. What do you say before he goes?',
  'BOLT cannot see the map yet. Fit the part with his eyes.',
  'The beam is in your way. Get over it without touching it.',
  'Light the bridge with the crystal the colour of a clear sky.',
  'Pack one gem for each of the two heroes.',
  'Finish the roof with the block that has three straight sides.'
 ],
 family:[
  'Give the first picnic basket to your mother.',
  'Take the next picnic basket to your father.',
  'You have a sibling called Maya. Give her a basket. Which family role is hers?',
  'You have a sibling called Ben. Give him a basket. Which family role is his?',
  'Take a basket to your mother’s mother.',
  'Take the last basket to your father’s father.'
 ],
 house:[
  'You want to cook lunch. Which room has the cooker?',
  'You need somewhere to sleep. Which room should you open?',
  'Your hands are muddy. Find the room where you can wash them.',
  'Find the room where everyone can sit on the sofa and watch a film.',
  'Dinner is ready. Find the room with the big table for meals.',
  'Take the watering can outside to where the flowers grow.'
 ],
 toys:[
  'Pack the toy you can kick across the grass.',
  'Pack the toy baby to put in its little bed.',
  'Find the toy that rolls along a track.',
  'Pack the toy that flies in the wind at the end of a string.',
  'Find the soft toy that looks like a bear.',
  'Pack the instrument you tap to make a beat.'
 ],
 safari:[
  'Guide the big cat with a mane to the clearing.',
  'Help the animal that looks like a horse with black and white stripes.',
  'Guide the animal that drinks with its long trunk.',
  'Help the animal that uses its long neck to reach leaves high up.',
  'Find the animal that swings between branches and has hands like ours.',
  'Help the large animal with a horn on its nose.'
 ],
 chef:[
  'I would like a slice of bread, please.',
  'I would like some cheese first, and a glass of milk with it.',
  'Could I have some milk and a slice of bread, please?',
  'I am thirsty. Could I have a glass of water, please?',
  'Could I have some rice and a bowl of soup, please?',
  'I would like a bowl of soup and a glass of water, please.'
 ],
 'village-challenge':[
  'Take a basket to your father at the picnic.',
  'Your hands are sticky. Find the room where you can wash them.',
  'The customer wants a toy that runs on tracks. Pack it.',
  'Help the animal with a long trunk cross the path.',
  'Could I have two apples for the kitchen, please?',
  'I would like bread and a glass of milk, please.'
 ],
 fashion:[
  'Pack the top with short sleeves that goes over your head.',
  'Pack the clothes with two long legs that you wear below your waist.',
  'The sun is bright. Pack something you can wear on your head.',
  'The hero is going for a run. Pack the shoes made for running.',
  'It is chilly outside. Pack the outer layer that zips up over your shirt.',
  'Pack what you put on your feet before you put on your shoes.'
 ],
 feelings:[
  'You see your best friend at the gate and cannot stop smiling. How might you feel?',
  'Your favourite toy breaks and you feel like crying. Which feeling fits?',
  'Someone has knocked down your tower on purpose. Which feeling might make you frown and want to shout?',
  'You hear a strange noise in a dark room. Which feeling makes you want to hide?',
  'After a long day you yawn and want to rest. How do you feel?',
  'You open a box and a toy pops out when you least expect it. How might you feel?'
 ],
 weather:[
  'There is bright sunshine and no cloud in the sky. What forecast fits?',
  'Water is falling from the clouds. Which forecast fits?',
  'Grey clouds cover the sky, but no drops are falling. What forecast fits?',
  'The trees are bending and your hat blows away. What forecast fits?',
  'You see lightning and hear thunder. What forecast fits?',
  'A thick mist makes it hard to see across the road. What forecast fits?'
 ],
 transport:[
  'A group is waiting at a roadside stop. Which vehicle can take the whole group along its route?',
  'Send the vehicle that runs on railway tracks.',
  'Find the vehicle with pedals and two wheels.',
  'The family needs a small vehicle with four wheels for a road trip.',
  'Which vehicle will carry you across the river?',
  'Choose the vehicle with wings that takes passengers through the sky.'
 ],
 school:[
  'Find something to write with that makes marks you can rub out.',
  'Choose something with printed pages that you can read.',
  'Find the thing you carry on your back to bring your books to school.',
  'Find something that helps you draw a straight line.',
  'Find something that removes a pencil mark.',
  'Choose the tool that cuts paper.'
 ],
 routine:[
  'The alarm rings and your eyes open. What do you do first?',
  'You put toothpaste on the brush. What do you do next?',
  'You are still in your pyjamas. What do you do to put on your school clothes?',
  'You sit down in the morning to eat your first meal. What are you doing?',
  'You have eaten breakfast, and your classroom is waiting. Where do you go?',
  'It is late and you are ready to sleep. What do you do?'
 ],
 'city-challenge':[
  'Pack the shoes the hero can wear for running.',
  'Someone broke your model on purpose. Choose the feeling that makes you want to shout.',
  'Clouds cover the sky, but it is dry. What forecast fits?',
  'Several passengers wait at a roadside stop. Send the vehicle that takes them along its route.',
  'Find what you can open and read during quiet time.',
  'It is late and you need to sleep. What do you do?'
 ],
 kitten:[
  'The kitten crawled inside the crate. Choose where to look.',
  'The kitten climbed onto the top of the crate. Choose where to look.',
  'The kitten slid below the crate. Choose where to look.',
  'The kitten is at the side of the crate. Choose where to look.',
  'Walk around to the back of the crate. Choose where to look.',
  'The kitten is right by the face of the crate, between you and the crate. Choose where to look.'
 ],
 monster:[
  'Make a monster that takes up much more space than the little one.',
  'A monster must fit in a tiny box. Choose its size.',
  'Pick a monster that can reach the top shelf without climbing.',
  'Choose a monster that is low enough to walk below the beam without bending.',
  'Give the monster a body shaped like a ball.',
  'Choose a monster that can stretch from one side of a bench to the other.'
 ],
 picnic:[
  'Apples are my favourite. Does the apple go on my plate or off to the side?',
  'I would rather leave the banana. Does it go on my plate or off to the side?',
  'I would love some bread. Does it go on my plate or off to the side?',
  'I will pass on the cheese. Does it go on my plate or off to the side?',
  'I am happy to have the pear. Does it go on my plate or off to the side?',
  'I would rather skip the orange. Does it go on my plate or off to the side?'
 ],
 detective:[
  'You want to know the name of the thing inside a box. Which question word starts that question?',
  'You lost a key and want to know its location. Which question word would you use?',
  'Someone left a note. You want to know the person who wrote it. How would your question begin?',
  'You can pick only one of two doors. Which question word asks someone to choose between them?',
  'You need to find out the day the party starts. Which question word asks about time?',
  'You need to know the number of guests. Which question phrase would you use?'
 ],
 shopping:[
  'Could you buy bread and milk for breakfast, please?',
  'We need one apple for each of two lunchboxes. Buy enough for both.',
  'Please bring a banana for the snack and water to drink.',
  'We need some rice to go with dinner. Could you get it, please?',
  'We are out of milk. Could you buy some for the cereal, please?',
  'Please pick up water for the walk and bread for the sandwiches.'
 ],
 cafe:[
  'You walk into the café and meet the person at the counter. How do you greet them?',
  'The server offers you a glass of water and you would like one. What do you say?',
  'Someone offers you more milk, but your glass is still full. What do you say?',
  'The guest asks for the drink you are holding. What can you say as you hand it over?',
  'The server brings you a menu without being asked. What can you say?',
  'You have finished eating and it is time to leave. What can you say?'
 ],
 story:[
  'Think back to the start of the story. Who carried the bag?',
  'You are helping find the lost bag. Which one belongs to MIRA?',
  'Think about what happened before lunch. Where did MIRA take her bag?',
  'Which animal did MIRA meet on her outing?',
  'Think back to lunchtime. What had MIRA brought to eat?',
  'Where did MIRA go at the end of her outing?'
 ],
 quest:[
  'The kitten is hidden at the back of the crate. Use the matching position to find it.',
  'Your teeth are clean, but you are still in your pyjamas. Get ready for school.',
  'The path ends at a river. Choose the vehicle that can carry you across.',
  'We need bread for sandwiches and milk to drink. Could you get both, please?',
  'A friend has helped you by giving you a map. How can you show you are grateful?',
  'Remember where MIRA saw the duck in the story. Choose that place.'
 ]
};

const pictureCues = {
 robot: 'Find the ', rainbow: 'Find the ', shapes: 'Find the ', family: 'Find ',
 house: 'Find the ', toys: 'Find the ', safari: 'Find the ', fashion: 'Find the ',
 feelings: 'Show me ', weather: 'Find ', transport: 'Find the ', school: 'Find the '
};

// One new application of familiar vocabulary completes the seven-round
// Foundation route without introducing an unpractised answer.
const foundationFinalRounds = {
 greetings:['MIRA brings you a pencil when you cannot find yours. What do you say?','thank you'],
 robot:['BOLT needs to bend its elbow to wave. Fit the part with the elbow.','arm'],
 training:['You hear a call from the gate behind you. Turn to face it.','turn'],
 rainbow:['Set the lantern to the colour of a lemon.','yellow'],
 treasure:['Put three gems in for AIM and one more for BOLT. How many go into the chest?','four'],
 shapes:['Choose the shape of a coin to make another castle window.','circle'],
 challenge:['Someone gives you a map to find your way home. What do you say?','thank you',0],
 family:['Grandma is carrying the picnic blanket. Bring her a basket.','grandma'],
 house:['Someone is waiting outside with a watering can. Open the garden.','garden'],
 toys:['The kite will fly if the wind picks up. Pack it for the park.','kite'],
 safari:['The giraffe has finished eating. Help the tallest animal cross the path.','giraffe'],
 chef:['Could I have soup to eat and water to drink, please?','soup',null,['soup','water']],
 'village-challenge':['Find the room where you can sit on a sofa.','living room',8],
 fashion:['Pack the socks that go inside your trainers.','socks'],
 feelings:['You thought the box was empty, then a toy popped out. How do you feel?','surprised'],
 weather:['Leaves are blowing across the road. Choose the forecast that explains it.','windy'],
 transport:['Find the vehicle you can pedal to the park.','bicycle'],
 school:['You drew a line in the wrong place. What can remove the pencil mark?','rubber'],
 routine:['You have put on your school clothes. Now it is time to eat your morning meal.','have breakfast'],
 'city-challenge':['You need to measure the length of your book. Find the tool that can help.','ruler',18],
 kitten:['The kitten is inside the crate this time. Choose its position.','in'],
 monster:['Make a monster with a body as round as a ball.','round'],
 picnic:['I do not like bananas. Set the banana aside for later.','does not like'],
 detective:['Someone tells you the party is on Friday. Which question word would you use to ask for that information?','when'],
 shopping:['Could you buy rice for dinner and milk for breakfast, please?','rice',null,['rice','milk']],
 cafe:['Your customer asks for the menu. What can you say as you give it to them?','here you are'],
 story:['What did MIRA bring to eat on her trip?','bread'],
 quest:['We need a vehicle that moves on railway tracks. Get it ready.','train',17],
 final:['A lantern needs a crystal the colour of a ripe banana. Choose the colour.','yellow',3]
};

window.foundationRoundCount = {4:5,5:5,6:7,7:7};
window.foundationBreakAfter = function(mission,age){
 if(age===4&&!mission.assessment)return 3;
 if(age>=6)return 4;
};

window.missionAgeFocus = {4:'Listen and choose',5:'Listen and act',6:'Follow a two-part instruction',7:'Listen for clues'};
window.missionRounds = function(mission, age, level){
 const count = mission.circuit || mission.assessment ? mission.tasks.length :
  Math.max(3,Math.min(mission.tasks.length,age-1+level-1));
 let tasks = mission.tasks.slice(0, age===6 && count%2===1 && count<mission.tasks.length ? count+1 : count);
 if(level===0&&foundationFinalRounds[mission.id]){
  const [cue,target,engine,order]=foundationFinalRounds[mission.id];
  tasks=[...mission.tasks,[cue,target,'Listen, then make your choice.',engine,order]].slice(0,window.foundationRoundCount[age]);
 }
 return tasks.map((task,slot)=>{
  if(mission.assessment)return {task,slot,review:false};
  const [prompt,word,context,index,order] = task;
  const engine = index == null ? mission : window.course[index];
  const first = slot-slot%2;
  const pair = age===6 && tasks[first+1];
  const follow = age===7 && missionClues[mission.id]?.[slot];
  const cue = age===4 && pictureCues[engine.id];
  const pictorial = age===4 && !['greetings','training','detective','cafe','story'].includes(engine.id);
  const basket = ['fruit','chef','shopping'].includes(engine.id);
  const simpleOrder = age===4 && basket;
  const initialItems = simpleOrder ? [word] : order;
  const initialList = Array.isArray(order) ? order : [];
  const revisionRound=level!==0||mission.circuit||slot===3||slot===6;
  const replacement = age===7 && basket && initialList.length && revisionRound
   ? engine.pool.find(option=>!initialList.includes(option))
   : undefined;
  const removed = initialList.at(-1);
  const swap = replacement&&level===0 ? {out:removed,in:replacement} : undefined;
  const change = swap ? 'Please replace '+(initialList.filter(item=>item===removed).length>1?'one '+removed:'the '+removed)+' with '+replacement+'.' :
   replacement ? 'Actually, take out '+(initialList.filter(item=>item===removed).length>1?'one '+removed:'the '+removed)+' and add '+replacement+', please.' : undefined;
  const changedItems = change ? [...initialList.slice(0,-1),replacement] : undefined;
  const instruction = pair ? tasks[first][0]+' Next. '+tasks[first+1][0] :
   follow || (simpleOrder ? 'Put the '+word+' in the '+(engine.id==='chef'?'tray':engine.id==='shopping'?'trolley':'basket')+'.' : cue ? cue+word+'.' : prompt);
  return {
   task:[instruction,word,pair ? (slot%2===0?'Do the first part now.':'Now do the second part.') : follow?'Use the spoken clue to make your choice.':context,index,initialItems],
   slot,review:false,pictorial,paired:!!pair,stepPrompt:pair ? prompt : undefined,change,changedItems,swap,
   sequence:age===6 && Array.isArray(order) && order.length>1
  };
 });
};
