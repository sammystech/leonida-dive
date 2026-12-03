// Prompt bank. Each answer: [displayName, % of players we estimate would say it, ...aliases]
// Rarity: >=20 FLOATER, >=8 SCHOOLER, >=2 DEEP DIVER, <2 ABYSSAL. Aliases also catch nicknames/surnames.
window.PACK_LABELS = {
  vi:'🌴 LEONIDA · GTA VI', classics:'📼 CLASSICS · the whole series', online:'💸 ONLINE · Los Santos grind',
  vice:'🕶️ VICE CITY VIBES · Miami & the 80s', wild:'🐊 FLORIDA WILD · beaches, gators, storms', rockstar:'🤠 ROCKSTAR · beyond GTA'
};
window.PROMPTS = [
// ───────── LEONIDA / GTA VI ─────────
 {q:'Name a region of Leonida (GTA VI)', pack:'vi', a:[
  ['Vice City',45,'vc'],['Leonida Keys',18,'the keys','keys'],['Grassrivers',10,'grass rivers'],['Port Gellhorn',8,'gellhorn'],
  ['Ambrosia',6],['Mount Kalaga',5,'kalaga','mount kalaga national park','kalaga national park'],['Vice Beach',3]]},
 {q:'Name a real Florida city Leonida riffs on', pack:'vi', a:[
  ['Miami',60,'miami beach'],['Key West',8],['Orlando',7],['Tampa',6],['Fort Lauderdale',4,'ft lauderdale'],['Daytona',2,'daytona beach'],
  ['Naples',2],['Jacksonville',2,'jax'],['St Petersburg',1,'st pete','saint petersburg'],['Fort Myers',1,'ft myers'],['Homestead',0.5],
  ['Everglades City',0.5],['Hialeah',0.5],['Panama City',0.5,'panama city beach'],['Tallahassee',1],['Sarasota',0.5],['Gainesville',0.5],['Key Largo',1],['Boca Raton',0.5,'boca']]},
 {q:'Name something you\'d see in a GTA VI trailer', pack:'vi', a:[
  ['Lucia',20,'lucia caminos'],['Jason',14,'jason duval'],['Vice City',10],['Alligator',8,'gator'],['Beach',7],['Palm Trees',5,'palm','palm tree'],
  ['Police',5,'cops','police chase'],['Flamingo',4],['Strip Club',3],['Robbery',3,'convenience store robbery','store robbery'],['Neon',3,'neon lights','neon signs'],
  ['Boat',2,'speedboat'],['Social Media',2,'livestream','phone videos','viral video'],['Sunset',2],['Motel',1,'motel room'],['Prison',1,'jail'],
  ['Swamp',1],['Gym',0.5],['Monster Truck',1],['Airboat',1],['Party',1,'pool party'],['Helicopter',1],['Fireworks',0.5],['Mugshot',0.5]]},
 {q:'Name a GTA VI character from the trailers', pack:'vi', a:[
  ['Lucia Caminos',40,'lucia'],['Jason Duval',30,'jason'],['Cal Hampton',6,'cal'],['Boobie Ike',5,'boobie'],['Raul Bautista',3,'raul'],
  ['Dre\'Quan Priest',3,'drequan','dre quan'],['Real Dimez',2],['Brian Heder',2,'brian'],['Bae-Luxe',1,'bae luxe'],['Roxy',1]]},
 {q:'Name a target for a GTA heist', pack:'vi', a:[
  ['Bank',30,'banks'],['Jewelry Store',25,'jewellery store','jewelry','jewellery','jewelers','jewel store'],['Casino',10,'diamond casino'],
  ['Union Depository',10,'depository'],['Armored Truck',8,'armoured truck','armored car','armoured car'],['Pacific Standard',5],['Fleeca',4,'fleeca bank'],
  ['Cayo Perico',3],['Paleto Bay Bank',3,'paleto'],['Humane Labs',2],['Convenience Store',2,'gas station','liquor store'],['Yacht',1],['Museum',1],
  ['Art Gallery',0.5],['Train',1,'freight train'],['Vault',1],['Pawn Shop',0.5],['Nightclub',0.5],['Mansion',0.5]]},
 {q:'Name a place Lucia and Jason might rob', pack:'vi', a:[
  ['Convenience Store',22,'gas station','corner store','24/7','store'],['Bank',20],['Jewelry Store',10,'jewellery store','jewelry'],['Liquor Store',8],
  ['Armored Truck',6,'armoured truck'],['Casino',5],['Pawn Shop',4],['Nightclub',3,'club'],['Motel',2],['ATM',2],['Strip Club',2],['Yacht',1.5],
  ['Mansion',1.5],['Drug Dealer',1,'dealer','stash house'],['Pharmacy',1],['Car Dealership',1,'dealership'],['Airport',0.5],['Cruise Ship',0.5],['Bowling Alley',0.3]]},
 {q:'Name a Florida stereotype GTA VI could parody', pack:'vi', a:[
  ['Florida Man',35],['Alligators',10,'gator','alligator'],['Retirees',6,'old people','retirement','seniors'],['Theme Parks',6,'disney','theme park'],
  ['Hurricanes',6,'hurricane'],['Spring Break',6],['Humidity',3,'heat'],['Swamps',3,'everglades','swamp'],['Strip Malls',2,'strip mall'],
  ['Golf',2,'golf courses'],['Airboat Tours',1.5,'airboat'],['Flamingos',2,'flamingo','lawn flamingo'],['Bath Salts',1],['Pythons',1,'python'],
  ['Crocs',1,'croc shoes'],['Toll Roads',0.5,'tolls'],['Influencers',1,'influencer'],['Snowbirds',1,'snowbird'],['Monster Trucks',0.5],['Gun Shows',0.5]]},
 {q:'Name a vehicle you\'d expect in Leonida', pack:'vi', a:[
  ['Speedboat',12,'boat'],['Convertible',10],['Airboat',8,'swamp boat'],['Jet Ski',8,'jetski','seadoo'],['Pickup Truck',8,'pickup','truck'],
  ['Motorcycle',7,'motorbike'],['Police Car',6,'cop car','cruiser'],['Sports Car',6,'supercar'],['Monster Truck',4],['Golf Cart',3],['Yacht',3],
  ['Muscle Car',3],['Lowrider',2],['Helicopter',2,'heli','chopper'],['Seaplane',1.5,'float plane'],['Tow Truck',1],['Ice Cream Truck',1],
  ['Bus',1],['Ambulance',1],['Limo',1,'limousine'],['Swamp Buggy',0.5],['Dune Buggy',0.5],['Blimp',0.3],['Tank',1]]},
 {q:'Name a crime movie or show Vice City borrows from', pack:'vi', a:[
  ['Scarface',35],['Miami Vice',30],['Bad Boys',8],['Bonnie and Clyde',5,'bonnie clyde','bonnie & clyde'],['Carlito\'s Way',3,'carlitos way'],
  ['Spring Breakers',3],['Dexter',2],['Pain & Gain',2,'pain and gain'],['CSI: Miami',2,'csi miami'],['Burn Notice',1],['Cocaine Cowboys',1],
  ['Natural Born Killers',1],['True Romance',1],['Goodfellas',2],['The Godfather',1,'godfather'],['Breaking Bad',1],['Ozark',0.5],['Heat',1],['Drive',0.5],['Narcos',1]]},

// ───────── CLASSICS ─────────
 {q:'Name a GTA protagonist (any game)', pack:'classics', a:[
  ['Carl Johnson',22,'cj','carl'],['Niko Bellic',20,'niko'],['Trevor Philips',14,'trevor','trevor phillips'],['Michael De Santa',12,'michael','mike','michael townley'],
  ['Franklin Clinton',12,'franklin','frank'],['Tommy Vercetti',10,'tommy'],['Lucia Caminos',4,'lucia'],['Jason Duval',3,'jason'],
  ['Claude',1.5],['Luis Lopez',1,'luis','luis fernando lopez'],['Johnny Klebitz',1,'johnny'],['Toni Cipriani',0.8,'toni'],['Victor Vance',0.6,'vic vance','vic'],['Huang Lee',0.5,'huang']]},
 {q:'Name a city from any GTA game', pack:'classics', a:[
  ['Los Santos',30,'ls'],['Vice City',28,'vc'],['Liberty City',20,'lc'],['San Fierro',6],['Las Venturas',6],['London',1],['Anywhere City',0.5],
  ['Bohan',0.5],['Paleto Bay',1,'paleto'],['Sandy Shores',1.5,'sandy'],['Grapeseed',0.5],['Alderney',0.5],['Blaine County',1,'blaine'],['Port Gellhorn',0.5]]},
 {q:'Name a mainline GTA game', pack:'classics', a:[
  ['GTA V',30,'gta 5','grand theft auto v','five'],['San Andreas',25,'gta sa'],['Vice City',15,'gta vc'],['GTA IV',12,'gta 4'],['GTA III',8,'gta 3'],
  ['GTA VI',6,'gta 6'],['GTA 2',1,'grand theft auto 2'],['GTA 1',1,'grand theft auto','gta1'],['Chinatown Wars',1],['Liberty City Stories',0.5,'lcs'],
  ['Vice City Stories',0.5,'vcs'],['London 1969',0.3],['GTA Advance',0.3],['The Lost and Damned',0.5,'lost and damned'],['The Ballad of Gay Tony',0.5,'ballad of gay tony']]},
 {q:'Name a GTA radio station', pack:'classics', a:[
  ['Non Stop Pop',14,'non stop pop fm','nonstop pop'],['Flash FM',12,'flash'],['V-Rock',10,'vrock'],['Los Santos Rock Radio',10,'ls rock radio'],
  ['Radio X',8],['Fever 105',6,'fever'],['Emotion 98.3',6,'emotion'],['Radio Los Santos',6],['Wave 103',5,'wave'],['K-DST',5,'kdst'],
  ['Vladivostok FM',4,'vladivostok'],['Liberty Rock Radio',3],['Space 103.2',2,'space'],['West Coast Classics',2],['Chatterbox',1.5],
  ['WCTR',1],['The Lab',1],['K-Rose',1.5,'krose'],['Wildstyle',1],['Blonded Los Santos',1,'blonded'],['Rebel Radio',1],['Channel X',1],['Radio Espantoso',0.5,'espantoso']]},
 {q:'Name a GTA side character', pack:'classics', a:[
  ['Lester',18,'lester crest'],['Big Smoke',18,'smoke'],['Lamar',15,'lamar davis'],['Roman',12,'roman bellic'],['Ryder',8],['Sweet',8,'sean johnson'],
  ['Lance Vance',5,'lance'],['Ken Rosenberg',4,'rosenberg'],['Tenpenny',4,'frank tenpenny'],['Ron',3,'ron jakowski'],['Brucie',3,'brucie kibbutz'],
  ['Wade',2,'wade hebert'],['Packie',2,'packie mcreary'],['OG Loc',2],['Little Jacob',2,'jacob'],['Ricardo Diaz',1.5,'diaz'],['Cal Hampton',1,'cal'],
  ['Boobie Ike',1,'boobie'],['Real Dimez',1],['Raul Bautista',0.5,'raul'],['Dre\'Quan Priest',0.5,'drequan'],['Cesar',2,'cesar vialpando'],
  ['Kendl',1],['Catalina',1.5],['Woozie',2,'wu zi mu'],['Jimmy',2,'jimmy de santa'],['Amanda',1,'amanda de santa'],['Tracey',1,'tracey de santa'],
  ['Chop',3],['Dave Norton',0.5,'norton'],['Steve Haines',0.5,'haines'],['Devin Weston',0.5,'devin'],['Martin Madrazo',1,'madrazo'],['Simeon',1,'simeon yetarian']]},
 {q:'Name a vehicle class in GTA', pack:'classics', a:[
  ['Sports Car',20,'sports','supercar'],['Motorcycle',18,'motorbike','bike'],['Boat',12,'speedboat'],['Helicopter',12,'heli','chopper'],['Plane',10,'jet','airplane'],
  ['SUV',6],['Muscle Car',6,'muscle'],['Tank',4],['Bicycle',4,'bmx'],['Truck',4],['Sedan',3],['Jet Ski',2,'seashark'],['Airboat',1.5],
  ['Monster Truck',1],['Submarine',1,'sub'],['Blimp',0.5],['Golf Cart',0.5,'caddy'],['Off-Road',1,'offroad'],['Van',1],['Coupe',1],['Compact',0.5],['Emergency',0.5],['Military',1],['Train',0.5]]},
 {q:'Name a celebrity who voiced a GTA character', pack:'classics', a:[
  ['Ray Liotta',25],['Samuel L. Jackson',20,'samuel l jackson','samuel jackson','sam jackson'],['James Woods',4],['Danny Trejo',3],['Burt Reynolds',4],
  ['Dennis Hopper',2],['Peter Fonda',2],['Gary Busey',1],['Phil Collins',3],['Philip Michael Thomas',2],['Chris Penn',1],['Fairuza Balk',1],
  ['Debbie Harry',1],['Kyle MacLachlan',0.5],['Ice-T',1,'ice t'],['Young Maylay',1],['Ned Luke',2],['Steven Ogg',2],['Shawn Fonteno',2],['Michael Madsen',1],['Lazlow',1]]},
 {q:'Name a GTA cheat effect', pack:'classics', a:[
  ['Max Health',12,'health','full health','health and armor','armor','armour'],['Weapons',12,'all weapons','guns','weapon cheat'],['Lower Wanted Level',10,'wanted level','remove wanted','no police'],
  ['Spawn Tank',8,'tank','rhino'],['Jetpack',8],['Flying Cars',6,'cars fly'],['Moon Gravity',5,'low gravity'],['Infinite Money',5,'money','cash'],
  ['Invincibility',5,'god mode','invincible'],['Explosive Bullets',3,'explosive ammo'],['Slow Motion',3,'slow mo'],['Super Jump',3],['Change Weather',3,'weather'],
  ['Pedestrian Riot',2,'riot'],['Skyfall',2],['Drunk Mode',1.5,'drunk'],['Parachute',2],['Fast Run',1.5,'fast sprint','sprint'],['Spawn Buzzard',1,'buzzard'],
  ['Fat CJ',1,'fat'],['Pink Traffic',0.5],['Black Traffic',0.5],['Beach Party',0.5],['Flaming Bullets',1],['Raise Wanted Level',2]]},
 {q:'Name a GTA weapon', pack:'classics', a:[
  ['Pistol',14,'handgun'],['Rocket Launcher',14,'rpg','bazooka'],['Assault Rifle',10,'ak47','ak-47','ak','m4','carbine rifle'],['Minigun',8],
  ['Baseball Bat',6,'bat'],['Shotgun',6],['Sniper Rifle',5,'sniper'],['Knife',4],['Grenade',4],['Molotov',3,'molotov cocktail'],['SMG',3,'uzi','micro smg'],
  ['Katana',2,'sword'],['Chainsaw',2],['Golf Club',1.5],['Sticky Bomb',2,'c4','sticky bombs'],['Flamethrower',1.5],['Stun Gun',1,'taser'],
  ['Railgun',1],['Brass Knuckles',1,'knuckle dusters'],['Crowbar',1],['Pool Cue',1],['Machete',1],['Combat MG',0.5],['Flare Gun',0.5],['Up-n-Atomizer',0.5,'ray gun'],['Hammer',0.5]]},
 {q:'Name a famous GTA car model', pack:'classics', a:[
  ['Infernus',14],['Banshee',12],['Adder',10],['Zentorno',8],['Sultan',6,'sultan rs'],['Cheetah',6],['Turismo',5,'turismo r'],['Comet',3],
  ['Faggio',4],['Sanchez',3],['Elegy',3],['Kuruma',3],['Bati 801',2,'bati'],['PCJ-600',2,'pcj'],['Voodoo',2],['Sabre',2,'sabre turbo'],
  ['Stinger',1],['Blista',1,'blista compact'],['Hotring',1,'hotring racer'],['Stallion',1],['Phoenix',1],['Deluxo',2],['Oppressor',3,'oppressor mk ii','oppressor mk2'],
  ['T20',1],['Entity XF',1,'entity'],['Greenwood',0.5],['Admiral',0.5],['Landstalker',0.5],['Washington',0.5],['Bobcat',0.5],['Perennial',0.3],['Taxi',1]]},
 {q:'Name something to do in GTA besides missions', pack:'classics', a:[
  ['Drive Around',12,'driving','cruise','cruising'],['Rampage',8,'killing spree','rampages'],['Golf',6],['Tennis',4],['Stunt Jumps',5,'stunts','unique stunt jumps'],
  ['Races',5,'street races','racing'],['Strip Club',4],['Bowling',4],['Darts',3],['Taxi Missions',3,'taxi'],['Vigilante',3,'vigilante missions'],
  ['Ambulance Missions',2,'ambulance','paramedic'],['Firefighter',2,'fire truck missions'],['Gym',3,'working out'],['Haircut',2,'barber'],['Tattoos',2,'tattoo'],
  ['Buy Property',3,'property','real estate'],['Stock Market',2,'stocks','bawsaq','lcn'],['Hunting',2],['Skydiving',2,'parachuting','base jumping'],
  ['Dating',1.5,'dates','girlfriend'],['Yoga',1],['Triathlon',1],['Flight School',1.5,'pilot school'],['Collectibles',2,'hidden packages','spaceship parts','letter scraps'],
  ['Customize Cars',3,'mod cars','los santos customs','tuning'],['Watch TV',1,'tv'],['Arcade Games',0.5,'arcade'],['Pool',0.5,'billiards'],['Trains',0.5,'freight train missions']]},
 {q:'Name a fake GTA food or drink brand', pack:'classics', a:[
  ['Cluckin\' Bell',22,'cluckin bell'],['Burger Shot',20,'burgershot'],['Sprunk',15],['eCola',8,'e cola'],['Well Stacked Pizza',7,'well stacked','pizza stack'],
  ['Up-n-Atom',5,'up n atom','upnatom'],['Pißwasser',4,'pisswasser'],['Bean Machine',4],['Taco Bomb',1.5],['Logger',1,'logger beer'],
  ['Lucky Plucker',0.5],['Pizza This',0.5],['Raine',0.5,'raine water'],['Junk Energy',0.5,'junk'],['Blêuter\'d',0.5,'bleuterd'],['Burger Shot Bleeder',1,'bleeder meal','bleeder']]},
 {q:'Name a GTA shop or business', pack:'classics', a:[
  ['Ammu-Nation',30,'ammunation','ammu nation','gun store'],['Pay \'n\' Spray',15,'pay n spray','paynspray'],['Los Santos Customs',12,'ls customs','lsc'],
  ['24/7',6,'247','twenty four seven'],['Binco',5],['Suburban',4],['Ponsonbys',4],['Rob\'s Liquor',3,'robs liquor'],['Herr Kutz',2,'barber'],
  ['Vanilla Unicorn',3,'strip club'],['LTD Gasoline',2,'ltd'],['Lifeinvader',2],['Bean Machine',2],['Tattoo Parlor',1.5,'tattoo shop','ink inc'],
  ['Didier Sachs',0.5],['Premium Deluxe Motorsport',2,'pdm','simeon dealership'],['Legendary Motorsport',1],['Southern San Andreas Super Autos',0.5,'sssa'],['Pawn Shop',0.5]]},
 {q:'Name a way to lose the cops in GTA', pack:'classics', a:[
  ['Pay \'n\' Spray',40,'pay n spray','respray','paint shop'],['Hide',10,'hiding','hide in an alley'],['Change Car',8,'switch cars','new car'],
  ['Cheat Code',6,'cheat'],['Outrun Them',6,'drive away','outrun','run away'],['Die',4,'wasted','get wasted'],['Get Busted',3,'busted','arrested'],
  ['Swim',2,'go underwater','dive underwater'],['Tunnel',2,'tunnels'],['Change Clothes',2,'clothes'],['Bribe',2,'police bribe','bribe star'],
  ['Lester',2,'call lester'],['Safehouse',1.5,'go home','save game'],['Helicopter',1,'fly away'],['Turn Off Lights',0.5],['Bushes',1,'hide in bushes']]},
 {q:'Name a GTA V heist', pack:'classics', a:[
  ['The Big Score',20,'big score','union depository'],['Jewel Store Job',15,'jewelry store','jewel heist','vangelico'],['Pacific Standard',12,'pacific standard job'],
  ['Paleto Score',10,'paleto bay heist','paleto'],['Fleeca Job',8,'fleeca'],['Cayo Perico',8,'cayo perico heist'],['Diamond Casino',8,'casino heist','diamond casino heist'],
  ['Bureau Raid',5,'fib heist'],['Merryweather Heist',4,'merryweather'],['Prison Break',3],['Humane Labs Raid',3,'humane labs'],['Doomsday Heist',3,'doomsday'],
  ['Series A Funding',2,'series a'],['Contract',1,'the contract'],['Cluckin\' Bell Farm Raid',1,'cluckin bell raid','farm raid']]},
 {q:'Name a famous GTA quote or meme', pack:'classics', a:[
  ['Ah shit, here we go again',30,'here we go again','ah shit','aw shit here we go again'],['All we had to do was follow the damn train',20,'follow the damn train','damn train','the train','train cj'],
  ['Let\'s go bowling',10,'bowling','lets go bowling cousin','hey cousin'],['Big Smoke\'s order',8,'two number 9s','number 9','number nines','big smoke order','2 number 9s'],
  ['Wasted',8],['Mission passed, respect +',4,'mission passed','respect plus','respect'],['You picked the wrong house, fool',5,'wrong house','wrong house fool'],
  ['Grove Street, home',3,'grove street','grove street home'],['Busted',2],['Lamar roasts Franklin',3,'lamar roast','lamar roasting franklin','roast'],
  ['Shut up, Trevor',0.5],['F to pay respects',0.3],['Trevor\'s intro',0.5,'trevor stomp'],['Niko\'s cousin',0.5,'cousin roman'],['Get in the car',0.5]]},

// ───────── GTA ONLINE ─────────
 {q:'Name something from GTA Online', pack:'online', a:[
  ['Oppressor Mk II',18,'oppressor','oppressor mk2','flying bike'],['Heists',12,'heist'],['Shark Cards',10,'shark card'],['Griefers',8,'griefing','griefer'],
  ['Nightclub',5],['Bunker',4],['Cayo Perico',5],['Yacht',3],['CEO',3,'ceo office'],['MC Club',2,'motorcycle club'],['Lester',3],['Lamar',3],
  ['Apartment',2],['Arena War',1.5],['Kosatka',1.5,'submarine'],['Auto Shop',1.5],['Agency',1.5,'the contract'],['Tuners',1,'los santos tuners','car meet'],
  ['Passive Mode',2],['Bad Sport',1.5,'bad sport lobby'],['Orbital Cannon',2],['Facility',1],['Acid Lab',1],['Salvage Yard',0.5],['Hangar',1],['Arcade',1]]},
 {q:'Name a GTA Online business', pack:'online', a:[
  ['Nightclub',22],['Bunker',18],['CEO Warehouse',10,'ceo','special cargo','warehouse','crates'],['Cocaine Lockup',6,'coke lockup','cocaine'],
  ['Meth Lab',5,'meth'],['Weed Farm',4,'weed'],['Counterfeit Cash',3,'counterfeit cash factory','counterfeit'],['Document Forgery',2,'forgery'],
  ['Arcade',4],['Auto Shop',4],['Agency',4],['Acid Lab',4],['Hangar',3,'air freight'],['Vehicle Warehouse',3,'import export','vehicle cargo'],
  ['MC Clubhouse',2,'clubhouse'],['Salvage Yard',2],['Car Wash',1],['Bail Office',1,'bail enforcement'],['Garment Factory',0.5],['Kosatka',1,'submarine']]},
 {q:'Name a GTA Online vehicle', pack:'online', a:[
  ['Oppressor Mk II',30,'oppressor','oppressor mk2'],['Deluxo',10],['Armored Kuruma',8,'kuruma'],['Hydra',6],['Lazer',6,'p-996 lazer','jet'],
  ['Buzzard',6],['Insurgent',4],['Toreador',4],['Rhino',3,'tank'],['Scramjet',3],['Ruiner 2000',3,'ruiner'],['Akula',3],['Vigilante',3,'batmobile'],
  ['Stromberg',3],['Zentorno',3],['Khanjali',2],['Sparrow',2],['Krieger',2],['T20',2],['Itali GTO',1],['Sultan RS',1],['Mammoth Avenger',1,'avenger'],
  ['Thruster',1,'jetpack'],['Imani Tech',0.5],['Raiju',1]]},

// ───────── VICE CITY VIBES ─────────
 {q:'Name an 80s pop or rock artist', pack:'vice', a:[
  ['Michael Jackson',25,'mj','jackson'],['Madonna',18],['Prince',8],['Whitney Houston',6,'whitney'],['Queen',5,'freddie mercury'],['Bon Jovi',5],
  ['Guns N\' Roses',4,'guns n roses','gnr'],['Cyndi Lauper',4],['Bruce Springsteen',4,'springsteen','the boss'],['Def Leppard',3],['Duran Duran',3],
  ['Phil Collins',3],['Wham!',3,'wham','george michael'],['Journey',3],['a-ha',2,'aha'],['Tina Turner',2],['Hall & Oates',2,'hall and oates'],
  ['Toto',2],['Van Halen',2],['The Police',2,'police','sting'],['Bonnie Tyler',1],['Mötley Crüe',1,'motley crue'],['Iron Maiden',1],['Blondie',1],
  ['Tears for Fears',1],['Eurythmics',1],['Billy Idol',1],['Kate Bush',1],['Kim Wilde',0.5],['A Flock of Seagulls',0.5,'flock of seagulls'],
  ['Talking Heads',0.5],['Men at Work',0.5],['Huey Lewis',0.5,'huey lewis and the news'],['Spandau Ballet',0.5],['Culture Club',0.5,'boy george'],['Pat Benatar',0.5],['INXS',0.5]]},
 {q:'Name something that screams 1980s Miami', pack:'vice', a:[
  ['Miami Vice',18],['Neon',14,'neon lights','neon signs'],['Pastel Suits',8,'pastels','pastel','white suit'],['Scarface',8],['Palm Trees',6,'palms'],
  ['Ferrari Testarossa',5,'testarossa','ferrari'],['Art Deco',5,'art deco buildings'],['Speedboats',4,'speedboat','cigarette boat'],['Flamingos',3,'flamingo'],
  ['Synthwave',3,'synth','synthesizers','synthpop'],['Don Johnson',2,'crockett','sonny crockett'],['Hawaiian Shirts',2,'hawaiian shirt'],['Ocean Drive',2],
  ['Boombox',2,'boombox','ghetto blaster'],['Rollerblades',2,'roller skates','rollerskates'],['Mullets',2,'mullet'],['Shoulder Pads',1],['Walkman',1],
  ['Aerobics',1],['Sunglasses',2,'aviators','ray bans','shades'],['Loafers No Socks',0.5,'loafers'],['Cassette Tapes',1,'cassettes'],['Arcades',0.5,'arcade']]},
 {q:'Name a Miami neighborhood or landmark', pack:'vice', a:[
  ['South Beach',25,'sobe'],['Ocean Drive',12],['Little Havana',10],['Miami Beach',8],['Wynwood',6,'wynwood walls'],['Brickell',5],['Key Biscayne',4],
  ['Coconut Grove',3,'the grove'],['Calle Ocho',3,'8th street'],['Coral Gables',3],['Little Haiti',2],['Downtown',2,'downtown miami'],['Biscayne Bay',2],
  ['Star Island',1.5],['Fisher Island',1],['Bayside',1,'bayside marketplace'],['Art Deco District',2,'art deco'],['Design District',1],['Vizcaya',1],['Hialeah',1],
  ['Kaseya Center',0.5,'ftx arena','american airlines arena'],['Hard Rock Stadium',0.5],['Venetian Pool',0.3],['Freedom Tower',0.5]]},
 {q:'Name a Cuban food you\'d find in Little Havana', pack:'vice', a:[
  ['Cuban Sandwich',30,'cubano','cuban sandwich'],['Croquetas',10,'croquettes'],['Empanadas',8,'empanada'],['Ropa Vieja',7],['Cafecito',6,'cuban coffee','cafe cubano','colada','cortadito'],
  ['Pastelitos',5,'pastelito','guava pastry','pastelito de guayaba'],['Plantains',5,'maduros','tostones','platanos'],['Rice and Beans',4,'black beans and rice','moros','congri'],
  ['Picadillo',2],['Flan',3],['Vaca Frita',1.5],['Arroz con Pollo',2],['Yuca',1.5,'yuca con mojo'],['Medianoche',1],['Lechón',1.5,'lechon','roast pork','mojo pork'],
  ['Batido',1,'mamey batido'],['Cuban Bread',1],['Tres Leches',1],['Papa Rellena',0.5],['Frita',0.5,'frita cubana'],['Churros',1]]},
 {q:'Name a celebrity linked to Miami', pack:'vice', a:[
  ['Pitbull',20,'mr worldwide'],['DJ Khaled',15,'khaled'],['Lionel Messi',10,'messi'],['Gloria Estefan',8,'estefan'],['Dwyane Wade',5,'d wade','wade'],
  ['LeBron James',5,'lebron'],['Will Smith',4],['Don Johnson',4],['Flo Rida',4,'flo-rida'],['Jimmy Butler',3],['Rick Ross',3],['Shakira',2],
  ['Jennifer Lopez',2,'jlo','j lo'],['Enrique Iglesias',2,'enrique'],['Dan Marino',2,'marino'],['Ricky Martin',1],['Marc Anthony',1],['Shaq',1,'shaquille oneal'],
  ['Trick Daddy',0.5],['Uncle Luke',0.5,'luther campbell'],['Camila Cabello',1],['Gianni Versace',1,'versace'],['Celia Cruz',0.5]]},

// ───────── FLORIDA WILD ─────────
 {q:'Name an animal you might meet in Leonida', pack:'wild', a:[
  ['Alligator',40,'gator'],['Flamingo',12],['Crocodile',5,'croc'],['Manatee',8],['Pelican',6],['Dolphin',4],['Shark',3],
  ['Iguana',3],['Python',3,'burmese python','snake'],['Panther',3,'florida panther'],['Raccoon',2],['Armadillo',1.5],['Heron',1],['Bear',1,'black bear'],
  ['Opossum',1,'possum'],['Vulture',1],['Deer',1,'key deer'],['Sea Turtle',1,'turtle'],['Crane',0.8,'sandhill crane'],['Bobcat',0.5],['Mosquito',2,'mosquitoes'],
  ['Lizard',1.5,'anole','gecko'],['Frog',0.5,'cane toad','toad'],['Spoonbill',0.5,'roseate spoonbill'],['Egret',0.5],['Otter',0.3],['Wild Boar',0.5,'boar','hog']]},
 {q:'Name something you\'d find on Vice Beach', pack:'wild', a:[
  ['Sand',25],['Shells',15,'seashell','seashells','shell'],['Umbrella',8,'beach umbrella'],['Towel',6,'beach towel'],['Sunscreen',6,'suncream','sunblock'],
  ['Seagull',6,'gull'],['Palm Tree',5,'palm'],['Crab',5],['Jellyfish',4],['Seaweed',3],['Cooler',3],['Lifeguard',3,'lifeguard tower'],
  ['Sandcastle',3],['Flip Flops',2,'sandals'],['Volleyball',1.5],['Metal Detector',1],['Sea Turtle',1],['Bodybuilder',0.5,'muscle beach'],['Jet Ski',1],
  ['Beach Chair',2,'chair','lounge chair'],['Frisbee',1],['Surfboard',1.5],['Bikini',2],['Drone',0.5],['Tourists',2,'tourist'],['Ice Cream Truck',0.5],['Message in a Bottle',0.3]]},
 {q:'Name a Florida theme park or attraction', pack:'wild', a:[
  ['Disney World',35,'disney','walt disney world'],['Universal',20,'universal studios','universal orlando'],['SeaWorld',10,'sea world'],['Busch Gardens',6],
  ['Epcot',5],['Magic Kingdom',5],['Kennedy Space Center',5,'nasa','space center'],['LEGOLAND',3],['Everglades',3,'everglades national park'],['Gatorland',2],
  ['Animal Kingdom',2],['Hollywood Studios',1.5],['Islands of Adventure',1.5],['Volcano Bay',0.5],['Aquatica',0.5],['Daytona Speedway',1,'daytona international speedway'],
  ['Fun Spot',0.5],['Weeki Wachee',0.3,'mermaids'],['Ripley\'s',0.3,'ripleys'],['Epic Universe',2],['Discovery Cove',0.5],['Silver Springs',0.3]]},
 {q:'Name a kind of Florida weather', pack:'wild', a:[
  ['Hurricane',35],['Thunderstorm',15,'rain','storm','storms','afternoon storm'],['Humidity',12,'humid','muggy'],['Heat',10,'hot','heat wave'],['Sunshine',8,'sunny','sun'],
  ['Tropical Storm',5],['Lightning',4],['Tornado',2],['Flood',2,'flooding'],['Waterspout',1],['Fog',0.5],['Hail',0.5],['King Tide',0.3],
  ['Drought',0.5],['Cold Snap',0.5,'frost','freeze','falling iguanas'],['Red Tide',0.5],['Sea Breeze',0.5],['Monsoon',0.5],['Saharan Dust',0.3,'dust']]},
 {q:'Name a sea creature in the Leonida Keys', pack:'wild', a:[
  ['Dolphin',15],['Shark',14,'sharks'],['Sea Turtle',8,'turtle'],['Manatee',6],['Stingray',5,'ray'],['Jellyfish',5],['Lobster',3,'spiny lobster'],
  ['Barracuda',3],['Octopus',3],['Starfish',3,'sea star'],['Coral',2],['Crab',2],['Seahorse',2],['Tarpon',1.5],['Grouper',1.5,'goliath grouper'],
  ['Parrotfish',1.5],['Moray Eel',1.5,'eel','moray'],['Nurse Shark',1],['Hammerhead',1,'hammerhead shark'],['Conch',1],['Sponge',0.5],['Angelfish',0.5],
  ['Snapper',0.5],['Mahi Mahi',1,'dorado'],['Sailfish',0.5],['Lionfish',1],['Manta Ray',1,'manta'],['Bonefish',0.3],['Sea Urchin',0.5,'urchin'],['Clownfish',1,'nemo']]},
 {q:'Name something to pack for a Leonida road trip', pack:'wild', a:[
  ['Snacks',18,'food'],['Sunscreen',10,'sunblock'],['Water',8,'water bottle'],['Phone Charger',7,'charger'],['Sunglasses',7,'shades'],['Music',5,'playlist','aux cord'],
  ['Map',4,'gps'],['Cooler',4],['Camera',3],['Swimsuit',3,'bathing suit','swim trunks'],['Bug Spray',3,'mosquito spray','insect repellent'],['Towel',2],
  ['Cash',2,'money','gas money'],['Pillow',2],['Spare Tire',1.5,'spare'],['First Aid Kit',1],['Hat',1.5,'cap'],['Jerky',0.5,'beef jerky'],
  ['Flip Flops',1],['Umbrella',1],['Toll Pass',0.5,'sunpass','e-zpass'],['Blanket',0.5],['Gum',0.5],['Phone',2]]},
 {q:'Name a Florida sports team', pack:'wild', a:[
  ['Miami Heat',25,'heat'],['Miami Dolphins',20,'dolphins','fins'],['Tampa Bay Buccaneers',12,'bucs','buccaneers'],['Orlando Magic',8,'magic'],
  ['Inter Miami',8,'inter miami cf'],['Jacksonville Jaguars',6,'jaguars','jags'],['Miami Marlins',5,'marlins'],['Tampa Bay Lightning',5,'lightning','bolts'],
  ['Tampa Bay Rays',4,'rays'],['Florida Panthers',4,'panthers'],['Florida Gators',3,'gators','uf'],['Miami Hurricanes',2,'hurricanes','the u','canes'],
  ['FSU Seminoles',2,'seminoles','florida state','noles'],['Orlando City',1.5,'orlando city sc'],['UCF Knights',0.5,'ucf'],['Orlando Pride',0.3]]},

// ───────── ROCKSTAR ─────────
 {q:'Name a Rockstar game that isn\'t GTA', pack:'rockstar', a:[
  ['Red Dead Redemption 2',40,'rdr2','red dead 2'],['Red Dead Redemption',20,'rdr','red dead'],['Bully',12,'canis canem edit'],['Max Payne 3',6],
  ['Max Payne',5],['L.A. Noire',6,'la noire'],['Midnight Club',4],['Manhunt',3],['Red Dead Revolver',1],['The Warriors',1.5,'warriors'],
  ['Table Tennis',0.5,'rockstar table tennis'],['Smuggler\'s Run',0.5,'smugglers run'],['Max Payne 2',1],['Manhunt 2',0.5],['State of Emergency',0.3],
  ['Midnight Club: Los Angeles',1,'midnight club la'],['Beaterator',0.2],['Oni',0.2],['Red Dead Online',2]]},
 {q:'Name a Red Dead Redemption character', pack:'rockstar', a:[
  ['Arthur Morgan',30,'arthur'],['John Marston',25,'john','marston'],['Dutch',15,'dutch van der linde'],['Micah',6,'micah bell'],['Sadie Adler',5,'sadie'],
  ['Abigail',3,'abigail marston'],['Charles Smith',3,'charles'],['Hosea',2,'hosea matthews'],['Javier',2,'javier escuella'],['Bill Williamson',2,'bill'],
  ['Jack Marston',2,'jack'],['Uncle',2],['Lenny',1,'lenny summers'],['Sean',1,'sean macguire'],['Kieran',1,'kieran duffy'],['Bonnie MacFarlane',1,'bonnie'],
  ['Strauss',0.5,'leopold strauss'],['Pearson',0.5,'simon pearson'],['Mary-Beth',0.5,'mary beth'],['Tilly',0.5],['Karen',0.5],['Molly',0.5,'molly oshea'],
  ['Swanson',0.5,'reverend swanson'],['Trelawny',0.5,'josiah trelawny'],['Agent Milton',0.5,'milton'],['Landon Ricketts',0.5,'ricketts'],['Seth',0.5,'seth briars'],['Edgar Ross',1,'ross']]},
];
