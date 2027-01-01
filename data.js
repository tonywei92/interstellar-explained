// All written content that repeats lives here. Edit freely.
const BEATS=[
 {clip:'dust',bg:'#d8bd8c',fg:'#1d1710',t:'A dying farm',x:"A disease called blight is killing every crop but corn, and dust storms roll over the towns. Cooper used to fly for NASA. Now he farms. His ten-year-old, Murph, says a ghost is pushing books off her shelf.",m:'10',y:0},
 {img:'leave',bg:'#d8bd8c',fg:'#1d1710',t:'Dust points to NASA',x:"Lines of dust on Murph's floor spell out map coordinates. They lead to a hidden NASA base, where Professor Brand asks Cooper to fly through a wormhole and find a new home. Murph begs him not to go. He gives her a watch and promises to come back, but can't say when. She won't say goodbye.",m:'10',y:0},
 {img:'saturn',bg:'#101820',fg:'#e9e2d3',t:'Two years to Saturn',x:"With him are Amelia Brand, the professor's daughter; two scientists, Doyle and Romilly; and two robots, TARS and CASE. They sleep most of the way, then cross the wormhole. Explorers went ahead years ago. Three sent back hopeful signals: Miller, Mann and Edmunds.",m:'about 12',y:2},
 {img:'water',bg:'#173b42',fg:'#eef4f2',t:'The water planet',x:"Miller's world sits so near a black hole, Gargantua, that one hour there is seven years on Earth. Cooper, Amelia and Doyle land in knee-deep sea, under waves as tall as mountains. Doyle is killed, the engines flood, and they're stuck for over three hours.",m:'about 12, and climbing fast',y:2},
 {img:'tape',bg:'#101820',fg:'#e9e2d3',t:'Twenty-three years of messages',x:"For Cooper, it was one bad afternoon. For his children, it was 23 years. He sits down and watches them grow up without him. In the last message, Murph has reached the age he was when he left.",m:'about 35',y:25},
 {img:'ice',bg:'#dfe7e8',fg:'#14232a',t:'Mann lied',x:"The ice planet can't support life. Dr. Mann faked his data so someone would rescue him. On Earth, the dying Professor Brand admits his equation was only half an answer. He never believed the people there could be saved. Mann tries to kill Cooper, and his rigged robot explodes, killing Romilly.",m:'about 35',y:25.5},
 {clip:'dock',bg:'#101820',fg:'#e9e2d3',t:'The impossible docking',x:"Mann steals a Ranger, one of the small ships, botches the docking and blows a hole in the main ship, killing himself. Without that ship, nobody goes anywhere. Cooper matches its wild spin and docks by hand. To reach Edmunds' planet they must swing around the black hole. It costs 51 more years.",m:'in her eighties',y:77},
 {clip:'tess',bg:'#3a2116',fg:'#f2e6d6',t:'Behind the bookshelf',x:"Cooper drops into the black hole so Amelia's ship is light enough to escape. Instead of dying, he lands in a place where every moment of Murph's bedroom is laid out side by side. He is the ghost. He taps the black hole's secrets into her watch.",m:'every age at once',y:77},
 {img:'station',bg:'#2f5a2c',fg:'#f3f0dc',t:'A home near Saturn',x:"Murph, grown up, decoded the watch, and people left Earth. Cooper is found near Saturn, officially 124 years old. The film doesn't explain the last dozen years; presumably the fall cost them. Murph is dying, surrounded by family. Cooper kept his promise. It took 89 years.",m:'nearly 100',y:89},
 {img:'edm',bg:'#d8bd8c',fg:'#1d1710',t:'Somewhere, a second chance',x:"Amelia reached Edmunds' planet. Edmunds is dead, but the air is breathable. She sets up camp, the only human there, with the robot CASE and the frozen embryos that could begin a new human colony. Murph sends her father to find her.",m:'nearly 100',y:89}
];
const LOOP=[
 ['Future humans help the past','People in the far future have learned to shape space and time. They place a wormhole near Saturn and a kind of room inside the black hole. The crew just call them "they".'],
 ['The ghost sends coordinates','From that room, Cooper reaches back and nudges dust on Murph\'s floor. The pattern gives the location of NASA.'],
 ['Cooper finds NASA','The younger Cooper reads the dust, drives to the base and is recruited. He doesn\'t know he sent himself.'],
 ['He falls into the black hole','The mission goes wrong at nearly every step. At the end, Cooper and TARS drop into Gargantua, and TARS records what it\'s like inside.'],
 ['The watch starts ticking','Cooper taps those readings into the second hand of the watch he left Murph. He picks it because he trusts she\'ll come back for it.'],
 ['Murph solves gravity','Adult Murph decodes the watch and finishes the equation. People leave Earth and survive, long enough to become the future humans who start the loop.']
];
const QA=[
 ['Who are "they"?',"Humans from the far future, as Cooper works it out. The film never shows them or proves it."],
 ["Why did he spell out STAY?","He had just arrived, was overwhelmed, and wanted to stop himself leaving. It can't work, because he remembers leaving. Only then does he start helping."],
 ['Why Murph, and why that room?',"The future humans can reach all of time but can't find the one useful moment. Cooper can, because he knows his daughter. That's what the film means by love being a guide."],
 ['Is Amelia old by the end?',"No. She swung around the same black hole, so she skipped those decades too. She and Cooper are still close in age."]
];
// v: bad = real problem, mid = a stretch, ok = the film or its science covers it
const HOLES=[
 {q:'If future humans built the wormhole to save us, who saved them in the first place?',v:'mid',l:'A paradox, not an error',a:'This is a "bootstrap paradox": the loop has no starting point. It\'s consistent, since nothing contradicts itself, but the film offers no first cause. You accept it or you don\'t.'},
 {q:'They need a huge rocket to leave Earth, yet the Ranger, their small landing ship, lifts off from a planet with 30% stronger gravity.',v:'bad',l:'Real hole',a:'The film never explains this. Fans suggest the booster was used to save the Ranger\'s own fuel. Even so, a craft that can leave Miller\'s planet alone could leave Earth alone.'},
 {q:"Why didn't they realise Miller had landed less than two hours earlier?",v:'bad',l:'Real hole',a:'They knew the rate was seven years an hour before going down. So ten years of her signal was under an hour and a half of data. The crew works it out only after landing. Her signal should also have arrived massively slowed down.'},
 {q:"Shouldn't the black hole rip Miller's planet apart?",v:'ok',l:'Explained',a:"Bigger black holes are gentler nearby. Thorne assumed a mass of 100 million Suns and a near-maximum spin. That lets a planet orbit very close, stretched but in one piece."},
 {q:'Where do the giant waves come from if the water is knee-deep?',v:'ok',l:'Explained, off screen',a:"Thorne's suggestion is that the planet rocks back and forth under the black hole's pull, sloshing the ocean around. The water is shallow where they land because it's piled up in the waves."},
 {q:'How could Cooper survive falling into a black hole?',v:'mid',l:'A stretch',a:'Crossing the edge of a hole this large needn\'t tear you apart. Surviving what lies deeper is speculation, and in the film he lives because the future humans catch him.'},
 {q:"Why doesn't the ghost just send a clear message?",v:'ok',l:'Explained',a:"Cooper can only push on things with gravity. He can't talk or write a letter. Books, dust and a watch hand are all he has, so he uses codes."},
 {q:'How does a small ship get down to Miller\'s planet and back up again?',v:'mid',l:'A stretch',a:'That close in, speeds reach a large fraction of light speed, far beyond any rocket. Cooper mentions using a neutron star\'s gravity to brake, which is the right sort of trick, but the film moves on quickly.'},
 {q:"If you can control gravity, grow food on space stations and cross galaxies, why not cure the blight?",v:'mid',l:'A stretch',a:'The film says blight is also eating away at the breathable air, so it is a race against time. Still, sealed farms on Earth sound easier than sealed farms near Saturn.'}
];
const FACTS=[
 ['A church organ','The sound that fills the film is a 1920s pipe organ at Temple Church in London.'],
 ['Real science papers','Code written for the black hole images led to published physics research.'],
 ['Hours per frame','A single IMAX image of the black hole typically took from 30 minutes to several hours to compute.'],
 ['Two planets, one country','The water world and the ice world were both filmed in Iceland.'],
 ['Real Dust Bowl survivors','Most of the older people interviewed at the start are not actors. They come from Ken Burns\' documentary The Dust Bowl.'],
 ['One Oscar, five nominations','It won for visual effects.'],
 ['A Nobel Prize','Science adviser Kip Thorne shared the 2017 physics prize for detecting gravitational waves.'],
 ['Back after ten years','Its 2024 re-release averaged about $27,000 per screen on opening weekend, across just 166 screens.']
];
const QUIZ=[
 ['Who was the ghost in Murph\'s room?',['Professor Brand','Cooper, from the future','An alien'],1,'Cooper, reaching back from inside the black hole.'],
 ['Why is Murph older than her father at the end?',['He was frozen for 80 years','Time ran slower for him near the black hole','She travelled to the future'],1,'The water planet cost 23 years and swinging around the black hole another 51.'],
 ['What was hidden in the watch?',['Readings from inside the black hole','A map to Edmunds\' planet','A goodbye message'],0,'They were the missing piece of the gravity equation.'],
 ['Why did Dr. Mann send good data?',['His instruments broke','He wanted to be rescued','He was testing the crew'],1,'He couldn\'t face dying alone on a dead world.'],
 ['What did the film change about how the black hole looks?',['It made the disk evenly bright','It added the ring','It made the hole dark'],0,'A real disk should look brighter on the side moving towards you.']
];
// Dr. Mann: what he argues (paraphrased), what sits underneath, and whether he has a point
const MANN=[
 ['When he wakes up','He weeps and says how good it is to see another face.','This part is true. His supplies had run out and he went to sleep without setting a date to wake. He expected to die there. His loneliness is real, which is why the crew trusts him.','Honest'],
 ['When he describes his planet','He says it is cold up high but has a surface below with breathable air, maybe even life.','It is a sales pitch. There is no such surface. He also says he had to shut his robot down. In truth the robot held the real data, and he had apparently rigged it to explode if anyone looked.','A lie'],
 ['When he defends Professor Brand','He says people can love those they know deeply, but that care rarely stretches to strangers they will never meet. So the professor lied, to get people working for a species instead of their own children.','He may be right about human nature. But he is also preparing his own excuse. He, too, lied and told himself it served something bigger.','Half true'],
 ['When he talks about survival','He says machines can\'t improvise because they don\'t fear death, and that fear drives our best ideas. He tells Cooper that a dying parent sees their children and fights a little harder.','It sounds like praise, but he says it while leading Cooper to a place to kill him. He is explaining himself: fear of death made him inventive, and made him a murderer.','Half true'],
 ['When he asks not to be judged','After pushing Cooper, he says few people have ever been tested as he was.','He has a point: few people could bear what he faced. But Romilly waited 23 years on the ship, with only a robot for company, and stayed decent. Being tested explains what Mann did. It doesn\'t excuse it.','Half true'],
 ['When he steals the ship','He insists he is doing this to save everyone.','By now he seems to believe it. He ignores every warning because stopping would mean facing what he has done.','Fooling himself']
];
const POEM=[
 ['At the launch','Professor Brand recites it as the crew leaves Earth.','Here it is a battle cry. Humanity is the one dying, and the mission is its refusal to go quietly.'],
 ['At the professor\'s deathbed','He reaches for it again as he confesses to Murph.','Now it turns bitter. The man who told everyone to fight had privately given up on them years before.'],
 ['On the ice','Mann recites it while Cooper suffocates.','It is twisted completely. Mann uses words about resisting death to comfort a man he is killing. And Cooper does what the poem asks: he fights, and lives.']
];
// Why? questions. Groups: people, mission, science, ending
const WHYS=[
 ['people','Why is Murph so angry for so long?',"She was ten, and he left while she was still crying. Then he went silent, and she refused to send him a message for decades. Later she fears he knew all along that the people on Earth would be left to die."],
 ['people','Why does Cooper go if he loves his children?',"He believes staying means watching them starve or suffocate. Going is the only way he can see to save them. He is also a pilot who never stopped wanting to fly, and the film lets both be true."],
 ['people','Why does he give Murph a watch?',"He has a matching one. The plan is to compare them when he returns and see how differently time passed. It becomes the one thing she keeps, which is why he later picks it to carry the message."],
 ['people','Why does Tom refuse to leave the farm?',"Leaving would mean admitting his father isn't coming back and that his son died for nothing. Tom stayed and did what was asked of him. The farm is all he has left."],
 ['people','Why does Murph burn the corn?',"To get Tom out of the house. She needs time in her old bedroom, and she wants his sick family away from the dust."],
 ['people','Why does Amelia argue for love when choosing a planet?',"She loves Edmunds, so Cooper thinks she's biased. She is, and she's also right: his planet was the good one. The film is asking whether feelings can sometimes notice what data misses."],
 ['people','Why does Professor Brand lie to everyone?',"He thought people wouldn't work to save a species if they knew their own families were lost. He kept the hope alive because he needed their help."],
 ['people','Why does Romilly look so old?',"He stayed on the main ship, further from the black hole, where time ran almost normally. Three hours for the others was 23 years for him. He slept through some of it, then stopped, afraid of dreaming his life away."],
 ['mission','Why does the school say the Moon landings were faked?',"The world needs farmers, not engineers. The new textbooks call Apollo propaganda so children won't dream of space. It shows how small people's hopes have become."],
 ['mission','Why is NASA hidden?',"The public wouldn't accept money going to rockets while people go hungry, so it works in secret."],
 ['mission','Why visit the water planet first?',"It was closest and was sending promising signals. They knew about the time cost and planned to be quick. The wreckage and the wave ruined that."],
 ['mission','Why was the signal from the water planet still good?',"Because of slow time, Miller had landed only an hour or two earlier by local clocks. She was probably killed almost at once. Her first message just kept echoing out."],
 ['mission','Why choose Mann over Edmunds?',"Mann was still transmitting and Edmunds had gone quiet. They only had fuel for one. The choice made sense, but it rested on faked data."],
 ['mission','Why did Mann fake his data?',"He was sure his planet would be the one, and it was dead. After years of holding out, he sent a false signal because it was the only way anyone would come."],
 ['mission','Why does Mann try to kill Cooper?',"Cooper plans to fly the ship home. Mann needs it to reach another planet, and once the crew saw the truth about this one, they would know what he had done."],
 ['mission','Why does Mann\'s docking fail?',"TARS had switched off the automatic docking because he didn't trust him. Mann does it by hand, gets a poor seal, and opens the hatch anyway. The escaping air tears the ship apart."],
 ['science','Why is there a wormhole near Saturn?',"Someone put it there. Wormholes don't just appear, which is how the scientists know they're being helped. It is close enough to reach and far enough away not to disturb Earth."],
 ['science','Why is the wormhole round?',"A hole in flat paper is a circle. A hole in three-dimensional space is a ball, and you can enter it from any side."],
 ['science','Why does time slow near the black hole?',"Gravity slows time, and a black hole's gravity is extreme. It is the same effect that makes clocks on satellites tick slightly faster than clocks on the ground."],
 ['science','Why can\'t they just look inside the black hole?',"Light can't get out, so no picture or signal can either. In the film, only someone who falls in can take the reading, and only gravity can carry it back."],
 ['science','Why does solving gravity save people?',"The stations built on Earth are far too heavy to launch. If you could control gravity, you could lift them, along with everyone inside."],
 ['science','Why does the crew spin the ship?',"Spinning pushes everyone towards the outer wall, which feels like weight. Without it, years in space would badly weaken their bones and muscles."],
 ['ending','Why does Cooper let himself fall?',"The ship must lose weight to escape. He drops away so Amelia can make it, and he doesn't tell her first because she'd have refused."],
 ['ending','Why does Murph figure it out and nobody else?',"She never stopped believing the ghost was a person trying to tell her something. When she sees the watch hand twitching, she's the only one who would know who sent it."],
 ['ending','Why doesn\'t Cooper age?',"Barely. He lives through about a year of it. Most of the missing time passed while he was close to the black hole, where decades outside were hours for him."],
 ['ending','Why does Murph send him away at the end?',"She has her own children around her, and she doesn't want him to watch her die. She has forgiven him, and she knows Amelia is alone."],
 ['ending','Why does Cooper feel out of place on the station?',"They've rebuilt his old farmhouse as a museum. Everyone he knew is gone, and he never liked farming. He belongs out there, so he takes a ship."],
 ['ending','Why does he shake Amelia\'s hand in the wormhole?',"On the way out, she felt a hand reach through bent space. Later we learn it was Cooper, passing by after the black hole. It is another small loop closing."],
 ['mission','What is the blight really doing?','It starves people first. Then it takes the air. The blight lives on nitrogen, which makes up most of our air, and as it spreads the oxygen runs down. That is why staying on Earth is not a choice.'],
 ['people','Did TARS choose to fall into the black hole?','He says a robot has to do as it\'s told, so perhaps not. But he goes without complaint and keeps working once he\'s inside. Whether that counts as brave is up to you.']
];
// Characters: image, name, role, what they want, the thing to remember
const CAST=[
 ['cooper','Cooper','The pilot who leaves','To save his children, and, if he\'s honest, to fly again.','He spends the whole film trying to get home. He only helps Murph once he gives up on getting there.'],
 ['murph','Murph','The daughter who stays','An answer. First from her ghost, then from her father, then from gravity.','She saves humanity, not him. He delivers the message, but she is the one who works it out.'],
 ['brand','Amelia Brand','The professor\'s daughter, a scientist','To finish the mission, and to find the man she loves.','She wants to visit the planet of the man she loves. Cooper overrules her, and she turns out to be right.'],
 ['prof','Professor Brand','The man with the plan','For some part of humanity to survive, whatever it costs.','He lets the world believe in a rescue he thinks is impossible. His lie gets the ship built.'],
 ['mann','Dr. Mann','The hero who broke','To not die alone.','The best of them falls the furthest. He shows what fear does when there is nobody left to be good for.'],
 ['romilly','Romilly','The one who waits','To understand the black hole.','He waits 23 years on the ship while the others are gone for hours. He stays kind.'],
 ['doyle','Doyle','The careful one','To get the crew down and back up again.','He lets the others board first, and a giant wave kills him. The film shows early that good people can lose.'],
 ['tars','TARS and CASE','The machines that keep their word','To do the job, with the humour turned up or down.','TARS drops into a black hole and collects the data that saves everyone.'],
 ['tom','Tom','Cooper\'s son, left behind','To keep the farm going, as he was told to.','He sends messages for years while Murph refuses to. When he finally lets his father go, nobody in space can answer.'],
 ['donald','Donald','Murph\'s grandfather','A normal life for the children.','He remembers the old world and doesn\'t trust its big promises. He raises the two children Cooper leaves behind.']
];
// Trivia: statement, true or false, explanation
const TRIVIA=[
 ['Steven Spielberg was going to direct this film.',true,'He was attached from 2006, and hired Jonathan Nolan to write it. Christopher Nolan, his brother, took over years later.'],
 ['TARS was created entirely on a computer.',false,'He was mostly a real puppet on set, worked and voiced by Bill Irwin, who was then erased from the picture.'],
 ['In early drafts, Murph was a boy.',true,'The change turned the film into a story about a father and daughter.'],
 ['The actors stared at green screens and imagined space.',false,'Many views were projected outside the ship\'s windows, so the cast could see what they were reacting to.'],
 ['Scientists had already photographed a black hole when the film came out.',false,'The first real image arrived in 2019, five years later.'],
 ['The film crew grew its own cornfield.',true,'About 500 acres of it, in Alberta, Canada. They sold the crop afterwards.'],
 ['The film\'s black hole is exactly as science predicts.',false,'It is close. The makers left out the lopsided brightness and slowed the spin, so viewers wouldn\'t be confused.'],
 ['The composer knew it was a space film when he started.',false,'Hans Zimmer was given a short text about a parent and child, and wrote the heart of the score from that.'],
 ['A full day on Earth lasts under two seconds on the water planet.',true,'At seven years an hour, it works out to about 1.4 seconds.'],
 ['The film\'s secret working title was a child\'s name.',true,'It was called Flora\'s Letter, after Nolan\'s daughter.'],
 ['The first person interviewed in the film is Murph.',true,'The old woman who talks about her father the farmer is Murph, near the end of her life. You can only know that on a second viewing.'],
 ['The space station at the end is named after Cooper.',false,'He thinks so too, for a moment. It is named after his daughter.'],
 ['Cooper makes TARS less funny at the end.',true,'When he repairs TARS he turns the humour down to 60% and the honesty up to 95%. At the start, the humour was at 100%.'],
 ['In the first script, Cooper never got home.',true,'Jonathan Nolan has said his version ended more bluntly, with the wormhole collapsing as Cooper tried to send the data back.']
];
// Echoes: kind, name, when, short link to the film, explanation, how we know: said (the makers said so), seen (it's in the film), after (it came later), ours (our own comparison)
const KINDS={old:['Ancient and old tales','#d8bd8c'],spirit:['The unseen','#c9a7e0'],scifi:['Science fiction','#8fc1c4'],pop:['Film and pop culture','#ff8a70'],real:['Real history','#9fc98a']};
const ECHOES=[
 ['old','The Odyssey','Greece, around the 8th century BCE','The long way home','Odysseus spends twenty years trying to get back to his wife and a son who grows up without him. Swap the sea for space and the son for a daughter, and you have Cooper. Christopher Nolan went on to film the Odyssey itself.','ours'],
 ['old','Urashima Tarō','Japan, written down by the 8th century','A short visit, and everyone is gone','A fisherman spends a few days in a palace under the sea. He comes home to find that centuries have passed: 300 years in some versions, 700 in others. It is the water planet, more than a thousand years early. In Japan, time slowing down for a traveller is even nicknamed the Urashima effect.','ours'],
 ['old','The snake that eats its tail','Egypt, 14th century BCE','An ending that feeds its own beginning','The ouroboros is a snake swallowing its own tail. One of the oldest we know of is on a golden shrine from Tutankhamun\'s tomb. It stands for time that turns in a circle, which is exactly the shape of this film\'s plot.','ours'],
 ['old','Rip Van Winkle','United States, 1819','Sleeping through your child\'s life','Rip naps in the mountains and wakes twenty years later. His daughter is a grown woman with a child of her own. Cooper gets the same shock from a screen, in 23 years of messages.','ours'],
 ['old','Gargantua the giant','France, 1530s','The black hole\'s name','Gargantua is a giant with an endless appetite in the comic novels of François Rabelais. It is a good name for something that swallows light. The film never explains it, so the link is our guess.','ours'],
 ['spirit','Knocks from the other side','New York State, 1848','A ghost who taps in code','The Fox sisters made séances famous by claiming a ghost answered them in knocks. Forty years later one of them admitted they made the sounds with their joints. Murph\'s ghost also taps out messages. The film\'s twist is that hers is real, and is her father.','ours'],
 ['spirit','Life flashing before your eyes','Popular since the 1970s','Every moment of her room at once','People who nearly die sometimes describe a tunnel, a light and their whole life laid out together. Cooper falls into the dark, and then finds years of Murph\'s childhood side by side. It is someone else\'s life he sees, and that is the point.','ours'],
 ['spirit','The haunted fourth dimension','Germany, 1870s','Ghosts as visitors from a higher dimension','The astronomer Johann Zöllner thought spirits might be beings who live in a fourth dimension and reach into ours. Scientists didn\'t accept it. The film borrows the same picture and swaps the spirits for people from the future.','ours'],
 ['spirit','Meaningful coincidence','Carl Jung, 20th century','Dust that seems to be a message','Jung used the word synchronicity for coincidences that feel as if they mean something. Murph insists the falling books do. Her father says to look for facts. Both turn out to be right.','ours'],
 ['spirit','The overview effect','Named in the 1980s','Seeing home from far away','Some astronauts say that seeing the whole Earth from space changed them, and left them feeling connected to everyone on it. The writer Frank White gave the feeling its name. Cooper feels the reverse: the further he goes, the smaller his world becomes, until it is one bedroom.','ours'],
 ['scifi','2001: A Space Odyssey','1968','The film it salutes','A strange object near a giant planet, a turning ship, a room beyond space and time. Nolan has said openly that he wanted to pay tribute to it. The difference is the robot: this one can be trusted.','said'],
 ['scifi','Contact','Novel 1985, film 1997','The same scientist, the same star','Carl Sagan asked Kip Thorne how his heroine could cross the galaxy, and Thorne suggested a wormhole. Years later Thorne and the producer Lynda Obst dreamed up Interstellar. Matthew McConaughey is in both films.','said'],
 ['scifi','A Wrinkle in Time','1962','A girl, a lost father and a tesseract','A girl crosses the universe to rescue her scientist father, using something called a tesseract. Love is what wins in the end. Interstellar tells it the other way round: the father is lost, and the girl stays home and solves it.','ours'],
 ['scifi','Flatland','1884','How to picture an extra dimension','A square living in a flat world meets a ball from the third dimension and can\'t believe it. It is still the friendliest way into the idea of a tesseract. Four years later, Charles Hinton first used the word tesseract in print.','ours'],
 ['scifi','By His Bootstraps','Robert Heinlein, 1941','The loop with no first step','A man is pushed through time by people who all turn out to be himself. It helped give the bootstrap paradox its name. This film has the same puzzle.','ours'],
 ['scifi','Planet of the Apes','1968','The cost of flying fast','Astronauts travel for months while centuries pass at home. Like Cooper, they find out what the trip really cost only when it is too late to turn back.','ours'],
 ['pop','Star Wars and Close Encounters','1977','The films of a childhood','Nolan names both among the films that fed this one. He wanted to give families the same feeling of looking up in wonder that he had as a boy.','said'],
 ['pop','The Right Stuff','1983','Homework for the crew','Nolan showed the crew this film about America\'s first astronauts before shooting. You can see it in the ships, which look used, cramped and real.','said'],
 ['pop','Mirror','Andrei Tarkovsky, 1975','Wind, fire and a family home','The team studied how this Soviet film shows weather around a family house. The dust storms on the farm owe something to it.','said'],
 ['pop','A robot by a famous architect','Ludwig Mies van der Rohe','Why TARS is a slab','Nolan asked his designer what a robot by Mies van der Rohe, the master of plain steel and glass, would look like. The answer was a simple block that splits into smaller and smaller parts.','said'],
 ['pop','Murphy\'s law','A saying from around 1949','Where Murph\'s name comes from','Most people say it means that whatever can go wrong will. Cooper gives his daughter a kinder reading: anything possible will get its turn, good things included. The whole film sides with him.','seen'],
 ['pop','The books that fall','The shelf in Murph\'s room','Stories behind the story','Look closely and you can find Moby Dick, about a captain who can\'t let go, and The Stand, about the end of the world. We don\'t know how carefully each one was chosen.','seen'],
 ['pop','Crying Cooper','Since 2014','The film\'s second life online','Cooper in tears at the messages became a joke picture for every small disappointment. It is funny because the real scene isn\'t. Ten years on, the film sold out giant screens again.','after'],
 ['real','The Dust Bowl','United States, 1930s','It already happened once','Most of the older people who talk about the dust are not actors. They are real survivors of the 1930s, when drought and ploughing turned American farms into storms of soil. The interviews come from a Ken Burns documentary.','seen'],
 ['real','The Endurance','Antarctica, 1915','A ship built to last','Ernest Shackleton\'s ship Endurance was crushed by ice, yet he brought all the men who were with him home. The film\'s ship has the same name. Its twelve modules sit in a ring, like the hours on a clock.','ours'],
 ['real','The Moon landings','1969 to 1972','A school that stopped looking up','In the film, Murph\'s school teaches that the Moon landings were faked. They were real. The scene shows a world that has given up on exploring and rewritten its past to match.','seen']
];
// Fan theories: the same voting as the plot holes. v: ok = well supported, mid = open, bad = weak
const THEORIES=[
 {q:'"They" are humans from the far future.',v:'ok',l:'Well supported',a:'Cooper works this out inside the tesseract, and nothing in the film argues against it. Still, it is his conclusion. Nobody ever appears to confirm it.'},
 {q:'Cooper dies in the black hole, and the rest is his dying dream.',v:'bad',l:'Weak',a:'Dr. Mann does talk about seeing your children as you die, so the idea has a seed. But we see things Cooper can\'t: Murph reading the watch, and Amelia on her planet. Murph\'s success needs him to have sent the message.'},
 {q:'"They" descend from Amelia\'s colony, not from Earth.',v:'mid',l:'Possible',a:'It would neatly explain how humanity first survived without help: Plan B worked, and its descendants reached back to save everyone else. The film never says it, and never rules it out.'},
 {q:'Love is a real force, like gravity.',v:'mid',l:'Left open',a:'Amelia suggests it. What the film shows is more modest: gravity carries the message, and love is how Cooper knows where to send it. You can read it either way.'}
];
