const API_BASE = 'https://becky-wexlin-api.beckywexlin.workers.dev';
const SITE = 'https://www.beckywexlin.com';
const BRAND = 'Becky Wexlin';

// Per-slug SEO title/description overrides. Injects the keywords people actually
// search into the <title>/meta Google reads, WITHOUT changing the Printify title
// (which would change the slug and break the ranking URL). Keyed by canonical slug.
const SEO_OVERRIDES = {
  'alien-cherub-tee': {
    title: 'Alien Angel Shirt — Weird Cherub Graphic Tee',
    description: 'A baby cherub that has been judging you from a flowerbed for fifty years. Heavy halftone print with photocopied-flyer energy on soft cotton.'
  },
  'bad-ass-tee': {
    title: 'Bad Ass Tee — Funny Donkey Pun Graphic T-Shirt',
    description: 'A bad ass. We are not going to explain the lifestyle choices that got him here. Funny animal pun graphic tee on soft cotton, free US shipping.'
  },
  'becky-wexlin-authentic-tee': {
    title: 'Becky Wexlin Authentic Tee — Skull Graphic T-Shirt',
    description: 'Nothing says trust me like a dead guy with a cigarette. Established 2025, either deeply meaningful or arbitrary. Skull graphic tee, soft cotton.'
  },
  'blah-blah-blah-retro-tee': {
    title: 'Blah Blah Blah Shirt — Retro Sarcastic Graphic Tee',
    description: 'Said three times, because once did not land. A retro sarcastic graphic tee for the chronically unbothered and emotionally checked-out.'
  },
  'bless-your-skull': {
    title: 'Funny Skull Shirt — Bless Your Skull Southern Tee',
    description: 'The passive-aggressive Southern farewell, upgraded for people fully out of patience. Halftone skull graphic tee on soft heavyweight cotton.'
  },
  'cowboy-skull-sketch-t-shirt': {
    title: 'Cowboy Skull Tee — Howdy Western Graphic T-Shirt',
    description: 'He is dead. He is wearing a hat. Howdy. A hand-drawn cowboy skull graphic tee for anyone who rode into the sunset and never came back.'
  },
  'cracked-out-eye': {
    title: 'Glitch Art Shirt — Cracked Out Eye Halftone Tee',
    description: 'A halftone eye in full CMYK meltdown, staring back. Either the universe making contact or a TV dying mid-blink in 1998. Glitch art graphic tee.'
  },
  'crowned-kitten-tee': {
    title: 'Cute Cat Shirt — Crowned Kitten Party Graphic Tee',
    description: 'A kitten with a crown, star eyes, and no intention of letting things wind down. The most powerful cat in the room. Cute cat graphic tee.'
  },
  'deez-mutts-dog-groomers': {
    title: 'Deez Mutts Tee — Funny Dog Groomer Graphic Shirt',
    description: 'For everyone who appreciates a great pun, a well-groomed dog, and a bulldog who did not come here to be messed with. Funny dog graphic tee.'
  },
  'delusional-but-thriving': {
    title: 'Delusional But Thriving Tee — Funny Sarcastic Shirt',
    description: 'Both things are true at once and you have made peace with it. A funny sarcastic graphic tee on ultra-soft Gildan Softstyle cotton.'
  },
  'dicks-out-for-harambe': {
    title: 'Dicks Out for Harambe Shirt — Meme Graphic Tee',
    description: 'The Dicks Out for Harambe shirt, for people who never let it go. Cincinnati legend, 1999 to 2016. Soft cotton meme tee, free US shipping.'
  },
  'dont-worry-be-hoppy': {
    title: 'Beer Shirt — Don\'t Worry Be Hoppy Funny Tee',
    description: 'A retro cartoon beer mug frankly doing better than most of us. Life is too short for bad beer and bad vibes. Funny beer graphic tee, soft cotton.'
  },
  'equal-opportunity-menace': {
    title: 'Feminist Shirt — Equal Opportunity Menace Tee',
    description: 'Equal rights and equal wrongs. Groovy lettering that makes the demand look deceptively cheerful. Feminist graphic tee on soft cotton.'
  },
  'free-the-aliens': {
    title: 'Alien Shirt — Free the Aliens Chromatic UFO Tee',
    description: 'You have done the research, you have seen the skies, and you are not staying quiet. A chromatic UFO conspiracy graphic tee on soft cotton.'
  },
  'free-the-aliens-glitchy-kitty': {
    title: 'Alien Cat Shirt — Free the Aliens Glitchy Kitty Tee',
    description: 'A glitched-out alien cat on a FREE THE ALIENS badge. Conspiracy-core graphic tee on soft heavyweight cotton. Printed to order, free US shipping.'
  },
  'free-the-aliens-tee-alien-text-graphic-t-shirt': {
    title: 'Alien Text Shirt — Free the Aliens Typewriter Tee',
    description: 'Four words in a clean typewriter font, no illustration, no explanation. A quiet alien conspiracy graphic tee on lightweight cotton.'
  },
  'free-the-aliens-tee-trippy-bubble-letter-graphic-shirt': {
    title: 'Trippy Alien Shirt — Free the Aliens Bubble Tee',
    description: 'Bubble letters, bad intentions, one clear demand. A trippy alien conspiracy graphic tee on soft cotton. Printed to order, free US shipping.'
  },
  'fuck-you-for-shopping': {
    title: 'Fuck You For Shopping Tee — Shopping Bag Parody Shirt',
    description: 'A dead-on parody of the most passive-aggressive object in human history. You have thought it every time. Now you can wear it. Soft cotton tee.'
  },
  'german-auto-repair': {
    title: 'Mechanic Shirt — German Auto Repair Goleta Tee',
    description: 'A tribute to one of Old Town Goleta’s most badass institutions since 1986. For people who know the difference between a BMW and a reason to cry.'
  },
  'get-mad-tee': {
    title: 'Protest Shirt — Get Mad Political Graphic Tee',
    description: 'For everyone who checks the news and immediately needs to sit back down. A protest graphic tee that says the quiet part at normal volume.'
  },
  'goleta-the-goodland-tee-retro-sunshine-graphic-tee': {
    title: 'Goleta Shirt — The Goodland Retro Sunshine Tee',
    description: 'A vintage cartoon sun grinning like it knows something. Goleta graphic tee for people who claim the Goodland on purpose. Free US shipping.'
  },
  'gutter-rat-bowling-tee': {
    title: 'Gutter Rat Bowling Tee — Retro Bowling Graphic Shirt',
    description: 'Merch for a bowling alley that absolutely reeks of nacho cheese and cigarettes. Retro mascot bowling graphic tee. Please return your shoes.'
  },
  'harambe-warhol': {
    title: 'RIP Harambe Shirt — Warhol Pop Art Memorial Tee',
    description: 'Four neon Warhol-style portraits of the internet’s favourite silverback, staring down from somewhere above. A pop art memorial tee. Never forget.'
  },
  'haters-gon-hate-tee-disco-ball-galaxy-graphic-tee': {
    title: 'Disco Ball Shirt — Haters Gon\' Hate Graphic Tee',
    description: 'The haters are going to hate. It is closer to physics than opinion. A disco ball galaxy graphic tee for people who stopped explaining themselves.'
  },
  'hot-mess-express-tee': {
    title: 'Hot Mess Express Tee — Funny Retro Mascot Shirt',
    description: 'Arched lettering with stay toasty and get crispy tucked alongside, like a fast food mascot the health department shut down. Funny retro graphic tee.'
  },
  'hotdogs-help-tee': {
    title: 'Hot Dog Shirt — Hotdogs Help Funny Graphic Tee',
    description: 'No further explanation required. A life philosophy disguised as a shirt. Funny hot dog graphic tee on soft cotton. Therapy is great, but still.'
  },
  'its-an-attitude': {
    title: 'Punk Shirt — It\'s An Attitude Graphic Tee',
    description: 'A girl kicks over a bin. That is punk. A boy does it. That is littering. A punk graphic tee that explains the whole thing in four words.'
  },
  'jimothy-is-my-religion': {
    title: 'Jimothy Is My Religion Tee — Funny Meme Graphic Shirt',
    description: 'If you know, you know, and if you do not, go look him up. A funny meme graphic tee for the devout. Soft heavyweight cotton, free US shipping.'
  },
  'just-stay-calm-shirt': {
    title: 'Just Stay Calm Shirt — Funny Bold Text Graphic Tee',
    description: 'Oversized block letters delivering advice nobody has ever successfully taken. Funny text graphic tee on a soft heather ash base.'
  },
  'kilroy-was-here-tee': {
    title: 'Kilroy Was Here T-Shirt — Vintage WWII Meme Tee',
    description: 'The first meme, decades before the internet. A big nose over a wall, scratched into history. Vintage Kilroy graphic tee on soft cotton.'
  },
  'majestic-jimothy-tee': {
    title: 'Majestic Jimothy Tee — Seattle Meme Graphic Shirt',
    description: 'Jimothy under a silver moon, patron saint of the internet. A meme graphic tee for people who were there early. Soft cotton, free US shipping.'
  },
  'metal-fan-girl-tee': {
    title: 'Metal Fan Girl Shirt — Rock Band Graphic Tee',
    description: 'They are not your emergency contacts. If you have to ask, the shirt is not for you. A metal fan graphic tee on soft heavyweight cotton.'
  },
  'minimalist-jimothy-tee': {
    title: 'Minimalist Jimothy Tee — Seattle Meme Graphic Shirt',
    description: 'Jimothy, stripped to the essentials. A quiet meme graphic tee about getting through it anyway. Soft cotton, printed to order, free US shipping.'
  },
  'neon-drip-street-art': {
    title: 'Neon Drip Skull Tee — Street Art Graphic T-Shirt',
    description: 'Dripping neon skulls that are either a cry for help or a lifestyle. Street art graphic tee on soft cotton. Nobody will ask, they will just step back.'
  },
  'no-comment': {
    title: 'No Comment Tee — Funny Sarcastic Black Graphic Shirt',
    description: 'Clean, black, and absolutely done with the conversation. The politest way to say you will not be elaborating. Sarcastic graphic tee, soft cotton.'
  },
  'normal-person-sb-tee': {
    title: 'Santa Barbara Shirt — Normal Person Vintage Badge',
    description: 'A clean vintage badge, rising sun, rolling waves, the whole American Riviera package on crisp white. Santa Barbara graphic tee, free US shipping.'
  },
  'pink-pop-cowgirl': {
    title: 'Cowgirl Shirt — Pink Pop Retro Western Tee',
    description: 'A cowpoke in heart-shaped shades who already knows how this ends. Part outlaw, part lovestruck, fully unbothered. Retro western graphic tee.'
  },
  'pink-skull-t-shirt-pastel-goth-tee-soft-grunge-alt-style-top': {
    title: 'Pink Skull Tee — Pastel Goth Soft Grunge T-Shirt',
    description: 'Three pink skulls across the chest of a slightly oversized tee. Pastel goth soft grunge graphic tee that feels lived-in from the first wear.'
  },
  'punky-memento-mori-tee': {
    title: 'Skull Shirt — Punky Memento Mori Graphic Tee',
    description: 'Eighty small skulls in a tidy grid, quietly reminding you about mortality. A memento mori graphic tee that reads as a pattern until it does not.'
  },
  'retro-ca-license-plate-tee': {
    title: 'California Shirt — Retro CA License Plate Tee',
    description: 'The most iconic rectangle in the Golden State, reimagined on crisp white. Retro California license plate graphic tee. Free US shipping.'
  },
  'retro-raptor-tee': {
    title: 'Dinosaur Shirt — Retro Raptor Funny Graphic Tee',
    description: 'Cherry blossoms, storm clouds, a rising sun, and a screaming dinosaur holding it together on vibes alone. Funny dinosaur graphic tee, soft cotton.'
  },
  'rick-roll-tee': {
    title: 'Rick Roll Tee — Funny Internet Meme Graphic Shirt',
    description: 'It is 2026 and people are still falling for it. A small innocent-looking code on the front, complete dedication to the bit. Funny meme graphic tee.'
  },
  'robot-takeover-protective-gear': {
    title: 'AI Robot Shirt — Robot Takeover Funny Graphic Tee',
    description: 'A preemptive act of submission to the mainframe, soft and boxy and perfectly calibrated. Funny AI graphic tee for the inevitable. Free shipping.'
  },
  'rule-62': {
    title: 'Sobriety Shirt — Rule 62 Recovery Graphic Tee',
    description: 'Do not take yourself so seriously. If you know, you know. A minimal recovery graphic tee that says it without saying it. Soft cotton, free shipping.'
  },
  'santa-barbara-neon-lion-tee-retro-pink-roar-graphic-t-shirt-black': {
    title: 'Santa Barbara Shirt — Neon Lion Varsity Graphic Tee',
    description: 'A varsity crest for people who never made the team and never wanted to. Hand-lettered arch type and lime stars on a black Santa Barbara tee.'
  },
  'santa-barbara-retro-palm-trees-hoodie': {
    title: 'Santa Barbara Hoodie — Retro Palm Trees Graphic',
    description: 'The Cabrillo Blvd palms as a vintage pink-and-green poster, on a heavyweight hoodie. A Santa Barbara souvenir you will actually keep wearing.'
  },
  'santa-barbara-retro-palm-trees-tee': {
    title: 'Santa Barbara T-Shirt — Retro Palm Trees Graphic Tee',
    description: 'Vintage poster art of the Cabrillo Blvd palms, printed pink and green on soft cotton. Santa Barbara graphic tee designed by an actual local.'
  },
  'santa-barbara-retro-script': {
    title: 'Santa Barbara Shirt — Retro Script Vintage Tee',
    description: 'Bold vintage typography in warm gold and orange on deep heather navy. A Santa Barbara graphic tee with genuine worn-in texture. Free US shipping.'
  },
  'santa-freakin-barbara-hoodie': {
    title: 'Santa Barbara Hoodie — Santa Freakin Barbara Neon',
    description: 'Because some nights on the coast get cold and you are not compromising. Same neon green, same attitude, warmer. Santa Barbara 805 hoodie.'
  },
  'santa-freakin-barbara-tee': {
    title: 'Santa Barbara T-Shirt — Santa Freakin Barbara Neon',
    description: 'Neon green on black, sharp as a set break and unapologetic as the 805. Santa Barbara graphic tee with exactly the right amount of attitude.'
  },
  'skating-skelly-idgaf': {
    title: 'Skateboard Shirt — Skating Skelly Skeleton Tee',
    description: 'He died in the nineties and he is still out here shredding. Go ahead, call the cops. Skateboard skeleton graphic tee on soft heavyweight cotton.'
  },
  'skeleton-grid-tee': {
    title: 'Skeleton Shirt — Skull Grid Pattern Graphic Tee',
    description: 'A grid of faded skull motifs that reads as texture from across the room and as a warning up close. Lightweight skull graphic tee in soft cotton.'
  },
  'smiley-face-sunshine-tee-retro-happy-face-shirt': {
    title: 'Happy Face Shirt — Retro Smiley Face Sunshine Tee',
    description: 'A retro smiley for people who still rewind the tape. Vintage happy face graphic tee on soft cotton, printed to order with free US shipping.'
  },
  'stack-of-sorrow-skulls': {
    title: 'Stack of Sorrow Skulls Tee — Skull Graphic T-Shirt',
    description: 'A pyramid of skulls stacked with no regard for the afterlife, under scratched lettering. Skull graphic tee on soft heavyweight cotton.'
  },
  'support-your-local-library-shirt': {
    title: 'Support Your Local Library Shirt — Book Lover Tee',
    description: 'A wholesome sentiment backed by a quiet threat of world domination. Book lover graphic tee for the civic-minded. Soft cotton, free US shipping.'
  },
  'surfing-skelly-retro-tee': {
    title: 'Surf Shirt — Surfing Skelly Santa Barbara Skull Tee',
    description: 'A sun-bleached skull clutching a surfboard, palms reflected in the lenses. Equal parts coastal dream and surfer reality. Surf skull graphic tee.'
  },
  't-rexcellent-shirt': {
    title: 'Dinosaur Shirt — T-Rexcellent Funny Graphic Tee',
    description: 'Vintage botanical print, the motto Eat Roar Repeat, and a tragically perfect pun. Funny dinosaur graphic tee on soft cotton, free US shipping.'
  },
  'the-cat-has-spoken-tee': {
    title: 'Cat Lover Shirt — The Cat Has Spoken Funny Tee',
    description: 'The cat said it. We printed it. A funny cat graphic tee rendered with the dewy sincerity of a Lisa Frank fever dream. Soft cotton, free shipping.'
  },
  'the-daily-grindcore': {
    title: 'Coffee Shirt — The Daily Grindcore Metal Tee',
    description: 'For everyone who clocks in and privately fantasises about a much louder existence. Metal meets your morning ritual. Funny coffee graphic tee.'
  },
  'total-geebags-only': {
    title: 'Geebags Shirt — Total Geebags Only Funny Irish Tee',
    description: 'A members-only club with one entry requirement. Funny Irish slang graphic tee on 100% cotton, no side seams, printed to order in the US.'
  },
  'we-blame-society-but-we-are-society-t-shirt': {
    title: 'We Blame Society Tee — Sarcastic Philosophy Shirt',
    description: 'A brief philosophy lecture admitting the call is coming from inside the house. Sarcastic graphic tee for brunch or your city council meeting.'
  },
  'yeehaw-fuck-the-law-cowboy-skeleton-tee-outlaw-western-graphic-shirt': {
    title: 'Cowboy Skeleton Shirt — Yeehaw Outlaw Western Tee',
    description: 'A skeleton in a cowboy hat who decided the rules were a suggestion. Outlaw western graphic tee on soft heavyweight cotton, printed to order.'
  },
  'santa-freakin-barbara-shirt-retro-sb-california-palm-tree-tee': {
    title: 'Santa Barbara Palm Tree Shirt — Santa Freakin Barbara',
    description: 'The thing you say when someone asks where you live and you have decided not to be modest about it. Retro palm tree Santa Barbara tee on soft cotton.'
  },
  'free-the-aliens-shirt-retro-ufo-abduction-alien-rights-tee': {
    title: 'UFO Shirt — Retro Alien Abduction Graphic Tee',
    description: 'Nobody asked the alien. He was minding his business, and then a beam. A retro UFO abduction graphic tee for the pro-contact crowd. Free US shipping.'
  },
  'classic-engine-pistons-tee-car-club-logo-t-shirt': {
    title: 'Car Club Shirt — Classic Engine Pistons Graphic Tee',
    description: 'Vintage-mechanic energy: a small chest emblem, a bold circular back graphic. Car club graphic tee on medium-weight cotton, printed to order.'
  },
  'german-auto-repair-logo-tee-goleta-california-mechanic-shirt': {
    title: 'Mechanic Shirt — German Auto Repair Goleta Logo Tee',
    description: 'The well-worn shop shirt hung on the peg after a long day under the hood. German Auto Repair, an Old Town Goleta institution. Mechanic graphic tee.'
  },
  'german-auto-repair-tee-classic-vintage-car-mechanic-shirt': {
    title: 'Vintage Car Shirt — German Auto Repair Mechanic Tee',
    description: 'A faded garage-style graphic sitting over the chest like an old shop sign. Worn-in but confident. Vintage car mechanic graphic tee on soft cotton.'
  },
  'crown-of-skulls-shirt-gothic-skull-pile-king-full-moon-tee': {
    title: 'Gothic Skull Shirt — Crown of Skulls Full Moon Tee',
    description: 'The crown sits on a skull at the top of a heap of skulls. Whatever it was worth, it was worth this. Gothic skull graphic tee in bone and charcoal.'
  },
  'be-kind-rewind-smiley-logo-t-shirt-retro-smiley-face-positive-message': {
    title: 'Be Kind Rewind Shirt — Retro Smiley Face Tee',
    description: 'The sticker off a video rental, back when returning a tape unwound was a moral failing. Retro smiley graphic tee on soft heather grey cotton.'
  },
  'santa-barbara-retro-beach-graphic-t-shirt-california-surf-vintage-palm': {
    title: 'Santa Barbara Shirt — Retro Beach Surf Graphic Tee',
    description: 'Somebody decided Santa Barbara was the American Riviera and nobody has bothered to disagree. Vintage palm and surf graphic tee, free US shipping.'
  },
};

// ---------------------------------------------------------------------------
// DESIGN NOTES
// People search the phrase printed on the shirt ("kilroy was here t shirt",
// "geebags", "rip harambe shirt"), land on the product page, and find only the
// Printify description — which is written to sell a blank, not to explain a
// reference. These blocks explain the design itself.
//
// They live here rather than in Printify because the product slug is derived
// from the Printify title: editing a listing to add copy risks renaming it,
// which silently moves the URL (see RETIRED_SLUGS). Keyed by canonical slug.
//
// Rendered in TWO places that must stay in sync — buildProductSSR() for
// crawlers, and product.html's client-side rebuild, which reads the same text
// from the #design-note JSON block. Editing only one of them means half the
// visitors see it.
const DESIGN_NOTES = {
  'no-comment':
    'Two words, white on black, and the conversation is over. The phrase belongs to '
    + 'press conferences and courthouse steps — the thing you say when saying anything '
    + 'else would be worse. It has since escaped into general use by people who are '
    + 'simply done being asked. There is no illustration and no joke hiding underneath '
    + 'it. That restraint is the design: anything more would undercut a statement whose '
    + 'entire power is that it refuses to elaborate. Lawyers buy it as a professional '
    + 'in-joke. Introverts buy it as a warning label. Both readings are correct.',

  'just-stay-calm-shirt':
    'Advice that has never once worked, delivered in block letters large enough to read '
    + 'across a parking lot. "Stay calm" is famously the least calming sentence in '
    + 'English — it arrives only after something has already gone wrong, usually from '
    + 'someone unaffected by it. Printed oversized on heather ash so it reads as a public '
    + 'service announcement rather than a wellness slogan. No script font, no pastel, no '
    + 'breathing exercise. Just the words, at volume, doing the precise opposite of what '
    + 'they instruct. Wear it to family gatherings and let it work on your behalf.',

  'jimothy-is-my-religion':
    'If you do not know who Jimothy is, that is a problem you can solve in about nine '
    + 'seconds and will not fully recover from. He is a small, deeply strange animal with '
    + 'a spine that has made choices, and the internet adopted him with a fervour normally '
    + 'reserved for actual faith. This shirt does not explain him — explaining him defeats '
    + 'the purpose. It states a position and waits to see who in the room reacts. Roughly '
    + 'one person will, and you will have found your people. Everyone else will assume '
    + 'Jimothy is a man you know.',

  'total-geebags-only':
    'Geebag is Irish, it is not affectionate, and it is deployed with a precision English '
    + 'lacks entirely. The shirt declares an admissions policy: this is a members-only '
    + 'arrangement and the sole entry requirement is being one. Anyone who knows the word '
    + 'knows instantly. Anyone who does not will assume it is a band. Both outcomes are '
    + 'acceptable and neither requires explanation from you. Printed on midweight cotton '
    + 'with no side seams, which matters rather less than the fact that you will be asked '
    + 'about it by someone with an Irish grandmother and firm opinions on who qualifies.',

  'dicks-out-for-harambe':
    'A western lowland gorilla died in Cincinnati in May 2016 and the internet has not '
    + 'been entirely normal since. He was seventeen, four hundred and forty pounds, and '
    + 'completely uninvolved in what followed: a rallying cry so profoundly stupid it '
    + 'outlived every meme that arrived alongside it. Nearly a decade on, the phrase still '
    + 'gets shouted across bars by people who could not tell you the year. This shirt is '
    + 'for them. It is not ironic detachment and it is not quite a tribute. It is a refusal '
    + 'to let go of a bit, printed on cotton.',

  'harambe-warhol':
    'Warhol put Marilyn in four panels and turned a face into a product. This does the same '
    + 'to a gorilla, which is either a desecration or exactly the correct treatment, '
    + 'depending entirely on how you feel about 2016. Four neon quadrants, saturated to the '
    + 'point of hum, staring down from somewhere above. The pop art format is the argument: '
    + 'Harambe stopped being an animal almost immediately and became an image, reproduced '
    + 'until it meant something else completely. That is what Warhol was about. He simply '
    + 'never got to work with this particular subject.',

  'deez-mutts-dog-groomers':
    'A pun this committed deserves a full corporate identity, so Deez Mutts got one: a '
    + 'grooming business, a location, and a bulldog mascot who is visibly not in the mood. '
    + 'The joke lands in half a second and then keeps working, because the design plays it '
    + 'completely straight — this is the shirt an actual groomer would be handed on their '
    + 'first day. That is the whole trick, pitched somewhere between trade uniform and '
    + 'warning. Popular with people who groom dogs for a living, and with people who enjoy '
    + 'watching a stranger read a shirt and then read it again.',

  'kilroy-was-here-tee':
    'Kilroy was the first meme and he predates the word by roughly fifty years. A bald head, '
    + 'an enormous nose, ten fingers over a wall — American GIs chalked him onto submarines, '
    + 'bombed-out buildings and bathroom stalls across two continents, and nobody has ever '
    + 'established who started it. He turned up in places troops had not reached yet. The '
    + 'gag was that he was always already there. This is that drawing with the wobble left '
    + 'intact, because cleaning Kilroy up would miss the point entirely. He was never meant '
    + 'to look designed. He was meant to look like someone got there first.',

  'smiley-face-sunshine-tee-retro-happy-face-shirt':
    'There was once a small social contract printed on a sticker: be kind, rewind. You '
    + 'watched the tape and wound it back for whoever rented it next, and if you did not, '
    + 'everyone knew. The retro smiley belongs to that era — analogue, slightly sun-bleached, '
    + 'cheerful in a way that has since gone out of fashion. It is not an ironic smiley and '
    + 'it is not a cursed one. It is the original, doing its original job, on a shirt for '
    + 'people who still rewind things out of habit and are quietly annoyed that nobody else '
    + 'has to any more.',

  'support-your-local-library-shirt':
    'The sentiment is wholesome; the execution is not, quite. A woodcut-style badge, two '
    + 'hands holding an open book, and the book is World Domination for Dummies. Reading is '
    + 'fundamental — particularly to anyone organising a civic-minded coup. It is drawn like '
    + 'a nineteenth-century engraving rather than a modern library graphic, which lets the '
    + 'joke sit underneath the design instead of on top of it. Most people read the outer '
    + 'ring, approve, and move on. A smaller number read the title of the book, pause, and '
    + 'look up. Those are the ones worth talking to.',

  'gutter-rat-bowling-tee':
    'Gutter Alley Bowling does not exist, which is a shame, because you already know exactly '
    + 'what it smells like: cigarette smoke that predates the ban, nacho cheese held at a '
    + 'temperature no inspector signed off on, and lane wax. The mascot is a bowling ball '
    + 'strutting down a rainbow lane with considerable confidence for an object with no legs. '
    + 'Underneath it, the only house rule that ever mattered: please return your shoes. '
    + 'Fictional-business merch works because the place feels remembered rather than '
    + 'invented. Everyone has been to this bowling alley. It was called something else.',

  'blah-blah-blah-retro-tee':
    'Said once, it is dismissive. Said three times, in retro lettering, on a yellow shirt, it '
    + 'becomes a policy. The design does not argue with anyone — it simply indicates that the '
    + 'conversation has been received, processed and filed. Yellow was deliberate: a cheerful '
    + 'colour doing profoundly uncheerful work, which is the entire joke. For the chronically '
    + 'unbothered, the emotionally checked out, and anyone who has ever sat through a detailed '
    + 'explanation of something they understood four minutes earlier. It says nothing back. '
    + 'That is the feature, not an oversight.',
};

// ---------------------------------------------------------------------------
// SITEMAP
// /sitemap.xml is generated per-request instead of being a checked-in file, so
// newly published products appear without anyone regenerating anything. Sources:
//   - static pages + collections: the two lists below (they change rarely)
//   - blog posts: scraped from /blog/index.html, so adding a post card is enough
//   - products: the live catalog, which the API already filters to `visible`
// If the catalog fetch fails we fall back to the checked-in sitemap.xml asset
// rather than serving a sitemap that's missing every product.
const SITEMAP_PAGES = [
  { path: '/',                      changefreq: 'weekly',  priority: '1.0' },
  { path: '/shop',                  changefreq: 'daily',   priority: '0.9' },
  { path: '/collections/',          changefreq: 'weekly',  priority: '0.8' },
  { path: '/blog/',                 changefreq: 'weekly',  priority: '0.8' },
  { path: '/shirts',                changefreq: 'monthly', priority: '0.8' },
  { path: '/about',                 changefreq: 'monthly', priority: '0.8' },
  { path: '/faq',                   changefreq: 'monthly', priority: '0.8' },
  { path: '/size-guide',            changefreq: 'monthly', priority: '0.8' },
  { path: '/care-guide',            changefreq: 'monthly', priority: '0.7' },
  { path: '/identity',              changefreq: 'monthly', priority: '0.6' },
  { path: '/contact',               changefreq: 'monthly', priority: '0.5' },
  { path: '/shipping',              changefreq: 'yearly',  priority: '0.4' },
  { path: '/refunds',               changefreq: 'yearly',  priority: '0.4' },
];

// Date the product / collection / static page CONTENT last materially changed.
// The catalog API exposes no per-product timestamp, and these pages are
// template-driven, so the template's change date IS the content's change date.
// Google uses lastmod to schedule crawls but discounts it when it looks
// invented, so this is a real date, not today's.
//
// BUMP THIS whenever a change materially alters what these pages say —
// server-rendered copy, schema, on-page sections. Don't bump it for CSS.
const CONTENT_LASTMOD = '2026-08-12';   // product titles + blog answer blocks & product strip

const SITEMAP_COLLECTIONS = [
  'graphic-tees', 'funny-t-shirts', 'skull-t-shirts',
  'animal-t-shirts', 'santa-barbara-t-shirts', 'meme-t-shirts',
  'mens-graphic-tees', 'womens-graphic-tees', 'alien-t-shirts', 'cowboy-t-shirts',
];

// Known publish dates. A post missing from this map still gets listed — it just
// omits <lastmod>, which is better than emitting a date we made up.
const BLOG_LASTMOD = {
  'how-to-care-for-printed-graphic-tees': '2025-01-15',
  'what-makes-a-quality-graphic-tee':     '2025-01-22',
  'history-of-the-graphic-tee':           '2025-02-01',
  'best-weird-shirts-to-give-as-gifts':   '2025-02-10',
  'why-meme-shirts-are-having-a-moment':  '2025-02-20',
  'how-to-spot-a-well-made-graphic-tee':  '2025-03-01',
  'best-weird-graphic-tee-brands':        '2025-05-01',
  'why-are-graphic-tees-so-expensive-now':'2026-05-09',
  'how-to-style-a-graphic-tee-with-jeans':'2026-05-09',
  'best-graphic-tee-gifts-2026':          '2026-06-01',
  'comfort-colors-vs-bella-canvas':       '2026-06-01',
  'how-to-start-a-graphic-tee-brand':     '2026-06-01',
  'in-defense-of-the-aggressive-pun':     '2026-06-01',
  'y2k-graphic-tees-are-back':            '2026-06-24',
  'cowgirl-aesthetic-outfits':            '2026-06-24',
  'alien-ufo-graphic-tees':               '2026-06-24',
  'sites-like-snorg-tees':                '2026-07-29',
  'science-of-funny-t-shirts':            '2026-08-03',
  't-shirt-dyes-skin-irritation':         '2026-08-03',
  'enclothed-cognition-what-you-wear':    '2026-08-03',
  'best-meme-t-shirts':                   '2026-08-10',
  'how-to-style-weird-graphic-tees':      '2026-08-10',
  'best-santa-barbara-shirts':            '2026-08-10',
};

const CANONICAL_HOST = 'www.beckywexlin.com';
// Every production host that isn't the canonical one 301s to it (kills the
// www/non-www + alt-domain duplicate-content split).
const REDIRECT_HOSTS = new Set(['beckywexlin.com', 'beckyshirts.com', 'www.beckyshirts.com']);

// Whole pages that have been merged into another page. Distinct from
// RETIRED_SLUGS below, which is only for products renamed in Printify.
//
// /santa-barbara-shirts and /collections/santa-barbara-t-shirts were two pages
// competing for one set of queries, and Search Console showed Google swapping
// between them query by query: "santa barbara shirts" ranked the standalone
// page 9.0 and the collection 16.0; "santa barbara shirt" ranked the collection
// 15.9 and the standalone page 33.0. Neither ever earned a click. The
// collection won the merge — roughly twice the internal links, eleven ranking
// queries against seven, it is the only one of the two that renderCollection()
// enriches with a live grid and ItemList schema, and its URL carries the phrase
// with the most impressions. The standalone page's unique copy was ported into
// it first; this 301 moves the equity.
const PAGE_REDIRECTS = new Map([
  ['/santa-barbara-shirts', '/collections/santa-barbara-t-shirts'],
]);

// Product URLs are slugified from the Printify title, so renaming a listing
// silently moves its URL and strands the old one on a 404 — losing whatever it
// had ranked for, plus any external link pointing at it. Retired slugs are
// mapped to their current home here and 301'd.
//
// ADD AN ENTRY EVERY TIME A PRODUCT IS RENAMED IN PRINTIFY. Nothing detects
// this automatically — the API only ever reports current titles, so a rename
// that isn't recorded here is unrecoverable once the old slug is forgotten.
const RETIRED_SLUGS = new Map([
  // Renamed Sep 2026: "Metallica Fan Girl Tee" -> "Metal Fan Girl Tee".
  // The band name is a live trademark; it should not sit in a page title.
  ['metallica-fan-girl-tee', 'metal-fan-girl-tee'],
  // Renamed Aug 2026: "Retro Palm Trees Sunset Hoodie | Vintage Vaporwave
  // Beach Graphic" → "Santa Barbara Retro Palm Trees Hoodie"
  ['retro-palm-trees-sunset-hoodie-vintage-vaporwave-beach-graphic', 'santa-barbara-retro-palm-trees-hoodie'],
]);

// Pages that are identical for every visitor. The cart, checkout and order
// pages are excluded because they are per-visitor, and anything with a query
// string is skipped so one visitor's parameters can never be served to another.
const UNCACHEABLE = /^\/(api|img|admin|webhooks|checkout|order-success|cart)(\/|$)/;

function isCacheablePage(url) {
  if (url.search) return false;
  return !UNCACHEABLE.test(url.pathname);
}

// Holiday ordering deadline in the announcement bar. Printify's US providers
// close standard shipping for Christmas Dec 7–9, 2026; Dec 8 covers nearly all
// of them. Injected here so it switches itself off at the cutoff: the
// static bar in 51 pages stays untouched and no deploy is needed afterwards.
const HOLIDAY_CUTOFF = Date.parse('2026-12-09T08:00:00Z'); // end of Tue Dec 8, PT
const HOLIDAY_LINE = '<span><strong>Christmas delivery (US): order by Tue Dec 8</strong> &nbsp;&middot;&nbsp;</span>';

function withHolidayDeadline(res) {
  if (Date.now() >= HOLIDAY_CUTOFF) return res;
  if (res.status !== 200 || !(res.headers.get('content-type') || '').includes('text/html')) return res;
  let i = 0;
  return new HTMLRewriter()
    .on('.announce-inner > span', {
      element(el) { if (i++ % 2 === 0) el.before(HOLIDAY_LINE, { html: true }); },
    })
    // Cart drawer, on every page including product pages (which have no bar).
    .on('.cart-shipping-note', {
      element(el) { el.after('<p class="cart-shipping-note" style="font-weight:700;">Christmas delivery (US): order by Tue Dec 8</p>', { html: true }); },
    })
    .transform(res);
}

export default {
  async fetch(request, env, ctx) {
    return withHolidayDeadline(await this.serve(request, env, ctx));
  },

  // Every HTML response is assembled on the fly (catalog fetch + HTMLRewriter),
  // which put ~800ms of TTFB in front of every paint. A short edge cache means
  // only the first visitor in each datacenter pays that. 60s is deliberately
  // brief: a deploy goes fully live within a minute without a purge.
  async serve(request, env, ctx) {
    if (request.method !== 'GET' || !isCacheablePage(new URL(request.url))) {
      return this.handle(request, env);
    }
    const cache = caches.default;
    const hit = await cache.match(request);
    if (hit) return hit;

    const res = await this.handle(request, env);
    const type = res.headers.get('content-type') || '';
    if (res.status !== 200 || !type.includes('text/html')) return res;

    const out = new Response(res.body, res);
    // must-revalidate matters: without it the zone's browser-cache TTL rewrote
    // this to max-age=14400, which would have hidden a deploy from returning
    // visitors for four hours. The browser revalidates; the edge serves the copy.
    out.headers.set('Cache-Control', 'public, max-age=0, must-revalidate, s-maxage=60');
    if (ctx && ctx.waitUntil) ctx.waitUntil(cache.put(request, out.clone()));
    return out;
  },

  async handle(request, env) {
    const url = new URL(request.url);

    // Host and scheme in one hop. http:// used to serve 200 on the canonical
    // host, so Google indexed http duplicates of live pages. Only production
    // hosts are forced: wrangler dev on http://localhost must keep working.
    if (REDIRECT_HOSTS.has(url.hostname)
        || (url.hostname === CANONICAL_HOST && url.protocol === 'http:')) {
      url.hostname = CANONICAL_HOST;
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === '/worker.js') {
      return new Response('Not found', { status: 404 });
    }

    // Consolidated pages. Checked before the .html rule so /santa-barbara-shirts
    // and /santa-barbara-shirts.html both land in one hop rather than chaining.
    const merged = PAGE_REDIRECTS.get(url.pathname.replace(/\.html$/, ''));
    if (merged) {
      url.pathname = merged;
      return Response.redirect(url.toString(), 301);
    }

    // Legacy /products/<slug>(.html) → canonical root slug (/<slug>). Done before
    // the generic .html rule so it's a single 301, not a chain.
    if (url.pathname.startsWith('/products/')) {
      const productSlug = url.pathname.replace(/^\/products\//, '').replace(/\.html$/, '');
      if (productSlug && !productSlug.includes('/')) {
        // Resolve a rename here too, so a legacy URL for a renamed product is
        // still a single 301 rather than a /products/old → /old → /new chain.
        url.pathname = '/' + (RETIRED_SLUGS.get(productSlug) || productSlug);
        return Response.redirect(url.toString(), 301);
      }
    }

    // Renamed product → its current slug.
    const retired = RETIRED_SLUGS.get(url.pathname.slice(1));
    if (retired) {
      url.pathname = '/' + retired;
      return Response.redirect(url.toString(), 301);
    }

    // Trailing slash on a non-directory path was falling through to the asset
    // handler, which answered with a 307. Temporary redirects don't consolidate
    // link equity and Google keeps re-crawling both forms — make it a 301.
    if (url.pathname.length > 1 && url.pathname.endsWith('/')
        && url.pathname !== '/blog/' && url.pathname !== '/collections/') {
      url.pathname = url.pathname.replace(/\/+$/, '');
      return Response.redirect(url.toString(), 301);
    }

    // 301 redirect .html URLs to clean versions (SEO canonicalization)
    if (url.pathname.endsWith('.html')) {
      // /blog/index.html → /blog/
      if (url.pathname.endsWith('/index.html')) {
        url.pathname = url.pathname.replace(/\/index\.html$/, '/');
      } else {
        // /shop.html → /shop, /blog/foo.html → /blog/foo
        url.pathname = url.pathname.replace(/\.html$/, '');
      }
      return Response.redirect(url.toString(), 301);
    }

    // Generated from the live catalog so new products are never missing.
    if (url.pathname === '/sitemap.xml') {
      return await renderSitemap(request, env);
    }

    // Google Merchant Center product feed (free Shopping listings).
    if (url.pathname === '/feed.xml') {
      return await renderMerchantFeed(url);
    }

    // Pinterest catalog feed — one pin per design, not per variant.
    if (url.pathname === '/pinterest-feed.xml') {
      return await renderPinterestFeed();
    }

    // Image proxy — cache Printify images at the edge
    if (url.pathname.startsWith('/img/')) {
      return await proxyImage(url);
    }

    if ((url.pathname === '/product.html' || url.pathname === '/product') && url.searchParams.get('id')) {
      return await renderProductPage(request, env, url);
    }

    // Server-render product grids so crawlers & AI bots see real products
    // (these pages otherwise load their grids client-side from the API).
    if (url.pathname === '/llms.txt') {
      return await renderLlmsTxt(request, env);
    }
    if (url.pathname === '/' || url.pathname === '/index.html') {
      return await renderHome(request, env);
    }
    if (url.pathname === '/shop') {
      return await renderShop(request, env);
    }
    if (url.pathname.startsWith('/collections/')) {
      return await renderCollection(request, env);
    }
    // Individual posts only — /blog/ is the index and has no strip.
    if (url.pathname.startsWith('/blog/') && url.pathname !== '/blog/') {
      return await renderBlogPost(request, env);
    }

    const slug = url.pathname.slice(1);
    if (slug && !slug.includes('.') && !slug.includes('/')) {
      const resolved = await resolveSlug(slug);
      if (resolved) {
        url.pathname = '/product.html';
        url.searchParams.set('id', resolved);
        return await renderProductPage(request, env, url);
      }
    }

    const response = await env.ASSETS.fetch(request);
    const ext = url.pathname.split('.').pop();
    // `immutable` is a promise that the bytes at this URL will never change, and
    // it is only safe when the filename carries a hash or version. These don't:
    // the script tags point at plain /js/checkout.js. Marking those immutable
    // for a year told every browser and the Cloudflare edge never to revalidate,
    // so a fix to checkout.js or popup.js reached nobody who had visited before
    // — the edge kept serving the old file on a cf-cache-status: HIT while the
    // origin had the new one.
    //
    // Fonts and images are genuinely content-addressed in practice (a new logo
    // gets a new filename), so they keep the long immutable cache. JS and CSS
    // revalidate instead: Workers Assets already sends strong ETags, so the
    // common case is a 304 with no body, which costs almost nothing.
    const revalidate = ['js', 'css'];
    const immutable = ['woff2', 'woff', 'ttf', 'jpg', 'jpeg', 'png', 'gif', 'svg', 'webp', 'ico', 'avif'];

    if (revalidate.includes(ext)) {
      const headers = new Headers(response.headers);
      headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
      return new Response(response.body, { status: response.status, headers });
    }

    if (immutable.includes(ext)) {
      const headers = new Headers(response.headers);
      headers.set('Cache-Control', 'public, max-age=31536000, immutable');
      return new Response(response.body, { status: response.status, headers });
    }

    // HTML pages: revalidate on every request so updates are seen immediately
    if (ext === 'html' || url.pathname.endsWith('/')) {
      const headers = securityHeaders(new Headers(response.headers));
      headers.set('Cache-Control', 'public, no-cache');
      return new Response(response.body, { status: response.status, headers });
    }

    return response;
  }
};

// --- Sitemap -----------------------------------------------------------------

function xmlEscape(s) {
  return String(s).replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]
  ));
}

function sitemapUrl({ path, lastmod, changefreq, priority }) {
  const parts = [`<loc>${xmlEscape(SITE + path)}</loc>`];
  if (lastmod) parts.push(`<lastmod>${lastmod}</lastmod>`);
  if (changefreq) parts.push(`<changefreq>${changefreq}</changefreq>`);
  if (priority) parts.push(`<priority>${priority}</priority>`);
  return `  <url>${parts.join('')}</url>`;
}

// Blog posts are discovered from the blog index, so publishing a post (which
// already means adding its card there) is all that's needed to get it listed.
async function blogSlugsFromIndex(env, origin) {
  try {
    const res = await env.ASSETS.fetch(new URL('/blog/index.html', origin).toString());
    if (!res.ok) return [];
    const html = await res.text();
    const slugs = new Set();
    for (const m of html.matchAll(/href="\/blog\/([a-z0-9][a-z0-9-]*)"/g)) slugs.add(m[1]);
    return [...slugs];
  } catch {
    return [];
  }
}

async function renderSitemap(request, env) {
  const origin = new URL(request.url).origin;

  let products = [];
  try {
    const r = await fetch(`${API_BASE}/api/products`, {
      cf: { cacheTtl: 300, cacheEverything: true },
    });
    if (r.ok) {
      const data = await r.json();
      products = (data.products || data || []).filter(p => p && p.slug);
    }
  } catch { /* fall through to the static asset below */ }

  // No catalog => serve the checked-in sitemap rather than one with zero products.
  if (!products.length) {
    return await env.ASSETS.fetch(new URL('/sitemap.xml', origin).toString());
  }

  const seen = new Set();
  const entries = [];
  const add = (e) => {
    if (seen.has(e.path)) return;
    seen.add(e.path);
    entries.push(e);
  };

  for (const p of SITEMAP_PAGES) add({ ...p, lastmod: CONTENT_LASTMOD });

  for (const c of SITEMAP_COLLECTIONS) {
    add({ path: `/collections/${c}`, lastmod: CONTENT_LASTMOD, changefreq: 'weekly', priority: '0.8' });
  }

  for (const slug of await blogSlugsFromIndex(env, origin)) {
    add({
      path: `/blog/${slug}`,
      lastmod: BLOG_LASTMOD[slug],
      changefreq: 'monthly',
      priority: '0.7',
    });
  }

  for (const p of products) {
    add({ path: `/${p.slug}`, lastmod: CONTENT_LASTMOD, changefreq: 'weekly', priority: '0.8' });
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(sitemapUrl).join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}

// --- Google Merchant Center feed ---------------------------------------------
//
// RSS 2.0 + the Google namespace, generated from the live catalog so a new
// product appears in Shopping without anyone exporting anything.
//
// Apparel is the strictest category Google has: items targeting the US are
// disapproved without color, size, age_group and gender, and every size/colour
// combination has to be its own <item> tied together by item_group_id. The
// catalog LIST endpoint only returns `{price}` per variant, so the real variant
// data has to come from one detail fetch per product.
//
// That's the reason for chunking. Workers allow 50 subrequests per request on
// the free plan, so a 63-product catalog can't be done in one pass. CHUNK_SIZE
// keeps each response under the ceiling; Merchant Center is happy to pull
// several feed URLs, which is normal for larger catalogs anyway.
const CHUNK_SIZE = 40;
const FEED_CATEGORY = 'Apparel & Accessories > Clothing > Shirts & Tops';

// ── Merchant Center language policy ──────────────────────────────────────
// Google's offensive-language policy is stricter than organic search, and a
// disapproved item is invisible in Shopping. These overrides apply to the FEED
// ONLY — the product page, its <title>, its H1 and the organic listing all keep
// the real name. Nothing here changes what a visitor sees on the site.
//
// The replacements still describe the same product honestly; they are not
// bait-and-switch. A shopper clicking "Harambe Memorial Tee" lands on the
// Harambe tee.
//
// Note: "damn" appears in almost every Printify description ("Just a damn good
// shirt") and is NOT a policy violation. Only strong profanity is handled here.
const FEED_TITLE_OVERRIDES = {
  'dicks-out-for-harambe': 'Harambe Memorial Tee — Meme Graphic Shirt',
  'fuck-you-for-shopping': 'Thank You Bag Parody Tee — Sarcastic Graphic Shirt',
  'bad-ass-tee': 'Bad Donkey Tee — Funny Animal Pun Shirt',
  'yeehaw-fuck-the-law-cowboy-skeleton-tee-outlaw-western-graphic-shirt':
    'Yeehaw Outlaw Cowboy Skeleton Tee — Western Graphic Shirt',
};

// Applied to feed titles and descriptions as a backstop, so a new product with
// strong language in its Printify copy doesn't quietly get disapproved before
// anyone notices. Ordered longest-match-first; each replacement is chosen to
// keep the sentence readable rather than blanking it out with asterisks, which
// Google treats as evasion.
const FEED_TEXT_REPLACEMENTS = [
  [/\bfuck\s+you\s+for\s+shopping\b/gi, 'Thank You for Shopping'],
  [/\bdicks?\s+out\s+for\b/gi, 'Tribute to'],
  [/\bbad\s+ass\b/gi, 'bad donkey'],
  [/\basshole(s)?\b/gi, 'awful'],
  [/\bweird\s+shit\b/gi, 'weird stuff'],
  [/\bbullshit\b/gi, 'nonsense'],
  [/\bfuck\w*\b/gi, 'freaking'],
  [/\bshit\w*\b/gi, 'stuff'],
  [/\bcunt\w*\b/gi, ''],
  [/\bbitch\w*\b/gi, ''],
];

function sanitizeForFeed(s) {
  let out = String(s || '');
  for (const [re, rep] of FEED_TEXT_REPLACEMENTS) out = out.replace(re, rep);
  return out.replace(/\s{2,}/g, ' ').trim();
}

// Feed values go inside XML elements, so the five predefined entities are the
// whole job — but unescaped control characters will also break a feed parse.
function feedEsc(s) {
  return xmlEscape(String(s ?? '')).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
}

function plainText(s, max) {
  const t = String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return t.length > max ? t.slice(0, max - 1).trimEnd() + '…' : t;
}

// The Printify copy carries a supplier-facing tail — a disclaimer naming other
// print providers, and ".:" spec markers that render as line noise in a
// Shopping listing. Neither belongs in front of a shopper.
function feedDescription(raw, title) {
  let s = String(raw || '').replace(/<[^>]+>/g, ' ');
  s = s.split(/Disclaimer\s*:/i)[0];
  s = s.replace(/\s*\.:\s*/g, ' • ').replace(/\s+/g, ' ').trim();
  s = s.replace(/[•\s]+$/, '').trim();
  return plainText(s, 5000)
    || `${title} — an original graphic tee designed by ${BRAND} in Santa Barbara, California.`;
}

// Printify ships a size-chart mockup in the images array. Google treats charts
// and other non-product graphics as promotional and disapproves items for them,
// so it never goes in the feed.
function isProductPhoto(u) {
  return !/size[-_]chart/i.test(String(u || ''));
}

// Printify returns mockups in whatever order the product was configured, so the
// first image is sometimes a folded shirt or a back view. Google judges the
// main image on whether the product is clearly visible, and a folded tee hides
// the graphic that is the entire product. Rank front-facing shots first — this
// only reorders, so every mockup still ships as an additional image.
function imageRank(u) {
  const m = /camera_label(?:=|%3D)([a-z0-9-]+)/i.exec(String(u || ''));
  const label = (m ? m[1] : '').toLowerCase();
  // Checked before the front- prefix: "front-collar-closeup" is a front shot
  // that shows none of the design, which is exactly what Google penalises.
  if (label.includes('closeup') || label.includes('close-up')) return 8;
  if (label === 'front') return 0;
  if (label.startsWith('front')) return 1;
  if (label.startsWith('person')) return 2;
  if (!label) return 3;                       // unlabelled: usually the primary mockup
  if (label.startsWith('hanging')) return 4;
  if (label.startsWith('back')) return 5;
  if (label.startsWith('folded')) return 6;   // hides the graphic entirely
  return 7;
}

function feedItem(product, variant, slug) {
  // Feed-only name. The site keeps the real title everywhere — page <title>,
  // H1, organic listing. This exists solely so Merchant Center's language
  // policy doesn't disapprove the item into invisibility.
  const title = sanitizeForFeed(
    FEED_TITLE_OVERRIDES[slug] || String(product.title || '')).trim();
  const vTitle = String(variant.title || '').trim();
  const hasColor = vTitle.includes(' / ');
  const color = hasColor ? vTitle.split(' / ')[0].trim() : '';
  const size = (hasColor ? vTitle.split(' / ')[1] : vTitle).trim();

  // Google truncates titles at 150 characters. Several Printify titles are long
  // enough that appending the variant would blow the limit, so trim the name
  // rather than the variant — the variant is what distinguishes the item.
  const suffix = [color, size].filter(Boolean).join(', ');
  const room = 150 - (suffix ? suffix.length + 3 : 0);
  const fullTitle = suffix
    ? `${title.length > room ? title.slice(0, room - 1).trimEnd() + '…' : title} - ${suffix}`
    : plainText(title, 150);

  const url = `${SITE}/${slug}`;
  const imgs = (product.images || []).map(i => i.src || i)
    .filter(Boolean).filter(isProductPhoto)
    .map((u, i) => ({ u, i }))
    .sort((a, b) => imageRank(a.u) - imageRank(b.u) || a.i - b.i)
    .map(x => x.u);
  const proxied = u => `${SITE}/img/${encodeURIComponent(u)}`;

  const desc = sanitizeForFeed(feedDescription(product.description, title));

  const parts = [
    // Printify variant ids are blueprint-level — a given blank in a given
    // colour and size carries the same id across every product printed on it.
    // Google needs g:id globally unique or items silently overwrite each other,
    // so scope it to the product.
    `<g:id>${feedEsc(product.id)}-${feedEsc(variant.id)}</g:id>`,
    `<g:item_group_id>${feedEsc(product.id)}</g:item_group_id>`,
    `<title>${feedEsc(fullTitle)}</title>`,
    `<description>${feedEsc(desc)}</description>`,
    `<link>${feedEsc(url)}</link>`,
    imgs[0] ? `<g:image_link>${feedEsc(proxied(imgs[0]))}</g:image_link>` : '',
    // Up to 10 extra images allowed; more just get ignored.
    ...imgs.slice(1, 11).map(i => `<g:additional_image_link>${feedEsc(proxied(i))}</g:additional_image_link>`),
    `<g:availability>${variant.available ? 'in_stock' : 'out_of_stock'}</g:availability>`,
    `<g:price>${feedEsc(Number(variant.price).toFixed(2))} USD</g:price>`,
    `<g:brand>${feedEsc(BRAND)}</g:brand>`,
    `<g:condition>new</g:condition>`,
    // Print-on-demand originals carry no GTIN or manufacturer part number.
    // Saying so explicitly is what stops Google demanding one.
    `<g:identifier_exists>no</g:identifier_exists>`,
    `<g:google_product_category>${feedEsc(FEED_CATEGORY)}</g:google_product_category>`,
    `<g:product_type>Apparel &gt; T-Shirts &gt; Graphic Tees</g:product_type>`,
    color ? `<g:color>${feedEsc(color)}</g:color>` : '',
    size ? `<g:size>${feedEsc(size)}</g:size>` : '',
    `<g:size_type>regular</g:size_type>`,
    `<g:size_system>US</g:size_system>`,
    `<g:age_group>adult</g:age_group>`,
    `<g:gender>unisex</g:gender>`,
    `<g:material>Cotton</g:material>`,
    `<g:shipping><g:country>US</g:country><g:service>Standard</g:service>`
      + `<g:price>0.00 USD</g:price></g:shipping>`,
    `<g:shipping_label>free-shipping</g:shipping_label>`,
  ].filter(Boolean);

  return `<item>${parts.join('')}</item>`;
}

// --- Pinterest catalog feed ---------------------------------------------------
//
// Pinterest accepts the same Google-namespace RSS format as Merchant Center,
// but it must NOT be the same feed. Google needs one item per size/colour
// combination — 592 of them. On Pinterest that would post ten near-identical
// pins of every shirt, which reads as spam and is exactly how accounts get
// buried. Pinterest wants one pin per design.
//
// Dropping variants also means only the catalog list endpoint is needed: one
// subrequest, so this fits in a single URL with no chunking.
//
// Pinterest's required set is id, title, description, link, image_link, price
// and availability. Colour and size are optional here, unlike Google's apparel
// rules. Availability uses Pinterest's spelling ("in stock"), not Google's.
async function renderPinterestFeed() {
  const products = await fetchCatalog();
  if (!products.length) return new Response('Catalog unavailable', { status: 503 });

  const items = products.map(p => {
    const title = sanitizeForFeed(FEED_TITLE_OVERRIDES[p.slug] || String(p.title || '')).trim();
    const img = (Array.isArray(p.images) && p.images.length ? p.images : [p.image])
      .filter(Boolean).filter(isProductPhoto)
      .sort((a, b) => imageRank(a) - imageRank(b))[0];
    const price = Number(p.price);

    return '<item>'
      + `<g:id>${feedEsc(p.id)}</g:id>`
      + `<title>${feedEsc(plainText(title, 100))}</title>`
      + `<description>${feedEsc(sanitizeForFeed(feedDescription(p.description, title)))}</description>`
      + `<link>${feedEsc(`${SITE}/${p.slug}`)}</link>`
      + (img ? `<g:image_link>${feedEsc(`${SITE}/img/${encodeURIComponent(img)}`)}</g:image_link>` : '')
      + `<g:price>${feedEsc(isNaN(price) ? p.price : price.toFixed(2))} USD</g:price>`
      + `<g:availability>in stock</g:availability>`
      + `<g:condition>new</g:condition>`
      + `<g:brand>${feedEsc(BRAND)}</g:brand>`
      + `<g:google_product_category>${feedEsc(FEED_CATEGORY)}</g:google_product_category>`
      + `<g:product_type>Apparel &gt; T-Shirts &gt; Graphic Tees</g:product_type>`
      + '</item>';
  });

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
<title>${xmlEscape(BRAND)}</title>
<link>${SITE}</link>
<description>Original weird, funny and meme graphic tees designed in Santa Barbara, California.</description>
<!-- ${items.length} products, one pin each (Google's feed is per-variant; Pinterest's is not) -->
${items.join('\n')}
</channel>
</rss>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=600',
      'X-Feed-Items': String(items.length),
    },
  });
}

async function renderMerchantFeed(url) {
  const chunk = Math.max(0, parseInt(url.searchParams.get('chunk') || '0', 10) || 0);

  const catalog = await fetchCatalog();
  if (!catalog.length) {
    return new Response('Catalog unavailable', { status: 503 });
  }

  const chunks = Math.ceil(catalog.length / CHUNK_SIZE);
  const slice = catalog.slice(chunk * CHUNK_SIZE, (chunk + 1) * CHUNK_SIZE);

  // One detail fetch per product — the only place variant title, size, colour
  // and stock state exist. Edge-cached so Merchant Center's daily pull almost
  // never hits the origin API.
  const detailed = await Promise.all(slice.map(async p => {
    try {
      const r = await fetch(`${API_BASE}/api/products/${p.id}`, {
        // 15 min, not an hour: a price or stock change should reach Merchant
        // Center on the next fetch, not the one after.
        cf: { cacheTtl: 900, cacheEverything: true }
      });
      if (!r.ok) return null;
      const full = await r.json();
      return full && full.title ? { full, slug: p.slug } : null;
    } catch { return null; }
  }));

  const items = [];
  let skipped = 0;
  for (const d of detailed) {
    if (!d) { skipped++; continue; }
    const { full, slug } = d;
    for (const v of full.variants || []) {
      // A variant with no price can't be a valid offer.
      if (v && v.id != null && v.price != null) items.push(feedItem(full, v, slug));
    }
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
<title>${xmlEscape(BRAND)}</title>
<link>${SITE}</link>
<description>Original weird, funny and meme graphic tees designed in Santa Barbara, California.</description>
<!-- chunk ${chunk + 1} of ${chunks} | ${slice.length} products | ${items.length} variant items${skipped ? ` | ${skipped} products unavailable` : ''} -->
${items.join('\n')}
</channel>
</rss>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      // Merchant Center pulls once a day, so a long edge cache saves nothing —
      // but it WOULD make a manual "Fetch now" return yesterday's catalog right
      // after adding a product. Ten minutes is enough to absorb retries.
      'Cache-Control': 'public, max-age=600',
      'X-Feed-Chunk': `${chunk + 1}/${chunks}`,
      'X-Feed-Items': String(items.length),
    },
  });
}

// Printify-controlled image hosts we'll proxy. Printify migrated most mockups
// from images-api.printify.com to its production S3 mockup buckets, so we must
// allow those too or the extra gallery views 403 (broken images).
const PRINTIFY_CDN_HOST = 'd123s6f1z9g2wk.cloudfront.net';

function isAllowedImageHost(rawUrl) {
  let host;
  try { host = new URL(rawUrl).hostname; } catch { return false; }
  if (host === 'images-api.printify.com' || host === 'images.printify.com') return true;
  // Printify prod mockup media S3 buckets (region may vary), e.g.
  // pfy-prod-products-mockup-media.s3.us-east-2.amazonaws.com
  if (/^pfy-prod-[a-z0-9-]+\.s3[.-][a-z0-9-]+\.amazonaws\.com$/.test(host)) return true;
  // Printify's CloudFront distribution, which now serves the uploaded design
  // files (/files/...) that appear in a product's images array. Pinned to the
  // one distribution on purpose — allowing *.cloudfront.net would turn this
  // into an open image proxy for a large chunk of the internet.
  if (host === PRINTIFY_CDN_HOST) return true;
  return false;
}

async function proxyImage(url) {
  const raw = decodeURIComponent(url.pathname.slice(5)); // strip /img/
  if (!isAllowedImageHost(raw)) {
    return new Response('Forbidden', { status: 403 });
  }
  try {
    const imgRes = await fetch(raw, {
      cf: { cacheTtl: 86400, cacheEverything: true }
    });
    if (!imgRes.ok) return new Response('Not found', { status: 404 });
    const headers = new Headers(imgRes.headers);
    headers.set('Cache-Control', 'public, max-age=2592000, immutable');
    headers.set('Access-Control-Allow-Origin', '*');
    return new Response(imgRes.body, { status: 200, headers });
  } catch {
    return new Response('Error', { status: 502 });
  }
}

function slugify(title) {
  return (title || '')
    .toLowerCase()
    .replace(/['']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

async function resolveSlug(slug) {
  const products = await fetchCatalog();
  const match = products.find(p => p.slug === slug);
  return match ? match.id : null;
}

// Shared, edge-cached catalog fetch used by slug resolution + grid SSR.
//
// Slugs come from the Printify title, so two listings with the same title
// collapse to one URL. When that happens only the first is reachable — the
// second has no URL at all — but both were still rendering a card on /shop and
// both would have been emitted to the product feed. Dedupe on the way in so
// every consumer agrees on one product per slug, and keep the FIRST, which is
// the one resolveSlug() serves.
//
// This is a workaround, not a fix. The real fix is renaming one of the
// duplicates in Printify; until then the second listing is invisible.
async function fetchCatalog() {
  try {
    const r = await fetch(`${API_BASE}/api/products`, {
      cf: { cacheTtl: 300, cacheEverything: true }
    });
    if (!r.ok) return [];
    const data = await r.json();
    const seen = new Set();
    return (data.products || []).filter(p => {
      if (!p || !p.slug || seen.has(p.slug)) return false;
      seen.add(p.slug);
      return true;
    });
  } catch { return []; }
}

// Applied to every HTML response. HSTS is the one with SEO weight — it removes
// the http→https hop entirely for repeat visitors, which is latency Googlebot
// pays too.
function securityHeaders(headers) {
  headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  return headers;
}

function htmlResponse(html, srcRes) {
  const headers = securityHeaders(new Headers(srcRes.headers));
  headers.set('Cache-Control', 'public, no-cache');
  return new Response(html, { status: srcRes.status, headers });
}

// When someone saves an image from the site, Pinterest uses
// data-pin-description if it's there and otherwise scrapes whatever text sits
// near the image — which on a grid of cards is usually the price. This is the
// copy that then gets indexed by Pinterest search, so it carries the terms
// people actually search rather than just the product name.
function pinDescription(title) {
  const clean = sanitizeForFeed(String(title || '').trim());
  return `${clean} — an original graphic tee by ${BRAND}, designed in Santa Barbara. `
    + `Weird, funny, deadpan designs printed on premium heavyweight cotton. Free shipping.`;
}

// Product card markup mirroring the client-rendered cards, but linking to the
// canonical root slug. Client JS re-renders identically after load; crawlers
// (which often don't run JS) get real product links/names/images server-side.
// Printify's mockup host resizes on request: ?s=400 returns a 400x400 at 12KB
// against 73KB for the untouched 1200x1200. A grid card is never rendered wider
// than ~400px, so the full-size file was ~60KB of waste per card, 62 times over.
// Only that host understands the parameter; anything else is passed through.
function sizedImage(src, px) {
  const u = String(src || '');
  if (!u.includes('images-api.printify.com')) return u;
  return u + (u.includes('?') ? '&' : '?') + 's=' + px;
}

// `index` comes free from Array.map. The first row of cards is what Lighthouse
// measures as LCP, and marking those lazy is what produced a 2,225ms load delay
// — the browser will not even discover the image until layout says it is near
// the viewport. Above-the-fold cards load eagerly; the very first also gets
// fetchpriority so it starts ahead of the rest.
// Only the first couple of cards are above the fold on mobile. Eager-loading
// more (or any in the Santa Barbara / hoodie sections, which sit far below)
// just steals bandwidth from the LCP image on a throttled connection.
const EAGER_CARDS = 2;

// Mirrors TAG_CATEGORIES in shop.html. The server has to stamp the same
// data-* attributes the client filter reads, otherwise shop.html has to throw
// the server-rendered grid away and rebuild it just to make search work -- which
// destroyed the preloaded LCP image and cost 4.3s of render delay.
const TAG_CATEGORIES = [
  ['shirts',        p => p.category === 'shirts'],
  ['hoodies',       p => p.category === 'hoodies'],
  ['streetwear',    p => (p.tags || []).some(t => String(t).toLowerCase().includes('streetwear'))],
  ['santa-barbara', p => (p.tags || []).some(t => String(t).toLowerCase().includes('santa barbara'))],
  ['sale',          p => (p.tags || []).some(t => ['sale', 'on sale'].includes(String(t).toLowerCase()))],
];

function cardDataAttrs(p, rawDesc) {
  const cats = TAG_CATEGORIES.filter(([, m]) => m(p)).map(([f]) => f).join(' ');
  return ` data-category="${esc(cats)}"`
    + ` data-title="${esc(String(p.title || '').toLowerCase())}"`
    + ` data-tags="${esc((p.tags || []).join(' ').toLowerCase())}"`
    + ` data-desc="${esc(rawDesc.toLowerCase().slice(0, 200))}"`;
}

function buildCardHTML(p, index = 0, allowEager = true) {
  const rawDesc = String(p.description || '').replace(/<[^>]+>/g, '').trim();
  const desc = rawDesc.length > 90 ? rawDesc.slice(0, 87) + '...' : rawDesc;
  const eager = allowEager && index < EAGER_CARDS;
  const loadAttrs = eager
    ? `loading="eager" ${index === 0 ? 'fetchpriority="high" ' : ''}`
    : 'loading="lazy" ';
  return `<article class="shop-product-card"${cardDataAttrs(p, rawDesc)}>`
    + `<a href="/${esc(p.slug)}" aria-label="Shop ${esc(p.title)}">`
    + '<div class="shop-card-img">'
    // Intrinsic dimensions are required or the grid reflows as each mockup
    // loads — 66 of 68 images on /shop had none, which is pure CLS.
    + `<img src="/img/${encodeURIComponent(sizedImage(p.image, 400))}" alt="${esc(p.title)} — graphic tee by ${esc(BRAND)}" data-pin-description="${esc(pinDescription(p.title))}" width="600" height="600" ${loadAttrs}decoding="${index === 0 && allowEager ? 'sync' : 'async'}" onerror="this.src='/images/404.png'" />`
    + '<div class="shop-card-overlay"><span>Shop now &rarr;</span></div>'
    + '</div>'
    + '<div class="shop-card-body">'
    + `<h3 class="shop-card-name">${esc(p.title)}</h3>`
    + `<p class="shop-card-desc">${esc(desc) || 'Fresh from the weird side.'}</p>`
    + '<div class="shop-card-footer">'
    + `<span class="shop-card-price">$${esc(p.price)}</span>`
    + '</div></div></a></article>';
}

// ItemList tells Google — and AI shopping answers — that a page is a list of
// specific, priced products rather than a wall of images. Quince and most
// serious retailers ship it on every category page; it was the single biggest
// schema gap between our collection pages and theirs. Built from the same
// server-side product list that renders the grid, so the two can't disagree.
function itemListScript(products, pageUrl, name) {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${pageUrl}#products`,
    name,
    url: pageUrl,
    numberOfItems: products.length,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    itemListElement: products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.title,
      url: `${SITE}/${p.slug}`,
      item: {
        '@type': 'Product',
        name: p.title,
        url: `${SITE}/${p.slug}`,
        ...(p.image ? { image: p.image } : {}),
        brand: { '@type': 'Brand', name: BRAND },
        offers: {
          '@type': 'Offer',
          price: String(p.price),
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: `${SITE}/${p.slug}`
        }
      }
    }))
  };
  const json = JSON.stringify(ld).replace(/</g, '\\u003c');
  return `<script type="application/ld+json" id="itemlist-jsonld">${json}</script>`;
}

// The page's own <title> is the most accurate name for its ItemList — it
// already carries the category keywords we're targeting.
function pageTitleOf(html, fallback) {
  const m = html.match(/<title>([\s\S]*?)<\/title>/);
  return m ? m[1].replace(/&amp;/g, '&').trim() : fallback;
}

// 2x2 of shirts for a card on the /collections/ hub. Built from the live
// catalog rather than hardcoded <img> tags, so renaming a product in Printify
// can't leave a hole in the grid. Renders only with a full set of four — a
// three-up 2x2 reads as broken.
function collectionPreviewHTML(slugs, bySlug) {
  const picks = slugs.map(s => bySlug.get(s)).filter(Boolean).slice(0, 4);
  if (picks.length < 4) return '';
  return picks.map(p =>
    `<span><img src="/img/${encodeURIComponent(sizedImage(p.image, 400))}" `
    + `alt="${esc(p.title)}" width="300" height="300" loading="lazy" decoding="async" `
    + `onerror="this.parentNode.style.visibility='hidden'" /></span>`
  ).join('');
}

// The blog carries 947 of the site's 969 organic impressions and passes almost
// none of it to anything for sale: the top post links to one product, and the
// marquee that was supposed to link to more has been shipping empty since it
// was built — the CSS exists, nothing ever filled the track. Google saw no
// links there at all.
//
// Each post names its own products via data-products, matching the data-preview
// pattern on the /collections/ hub. Filled from the live catalog so a renamed
// product can't leave a dead link in the one place with traffic to spend.
function blogStripHTML(slugs, bySlug) {
  const picks = slugs.map(s => bySlug.get(s)).filter(Boolean);
  if (!picks.length) return '';
  const item = p =>
    `<a class="product-strip-item" href="/${esc(p.slug)}">`
    + `<span class="product-strip-thumb"><img src="/img/${encodeURIComponent(sizedImage(p.image, 200))}" `
    + `alt="${esc(p.title)}" width="36" height="36" loading="lazy" decoding="async" /></span>`
    + `<span class="product-strip-name">${esc(p.title)}</span>`
    + `<span class="product-strip-price">$${esc(p.price)}</span>`
    + '</a><span class="product-strip-divider">&bull;</span>';
  const run = picks.map(item).join('');
  // The marquee animates to translateX(-50%), so the track has to hold the run
  // twice or it jumps at the loop point. The copy is aria-hidden — it's the same
  // links again, and a screen reader shouldn't read the list twice.
  return run + `<span aria-hidden="true">${run}</span>`;
}

// The only buy-prompt in a post was the CTA at the very end, and these run
// 1,000-2,900 words against 2.1 pages/session — most readers never reach it.
// This sits mid-article, where someone who is still reading has already decided
// the writing is worth their time.
function blogInlineCardsHTML(slugs, bySlug) {
  const picks = slugs.map(s => bySlug.get(s)).filter(Boolean).slice(0, 3);
  if (picks.length < 3) return '';
  const cards = picks.map(p =>
    `<a class="post-shop-card" href="/${esc(p.slug)}">`
    + `<span class="post-shop-img"><img src="/img/${encodeURIComponent(sizedImage(p.image, 400))}" `
    + `alt="${esc(p.title)}" width="240" height="240" loading="lazy" decoding="async" /></span>`
    + `<span class="post-shop-name">${esc(p.title)}</span>`
    + `<span class="post-shop-price">$${esc(p.price)}</span>`
    + '</a>'
  ).join('');
  return '<p class="post-shop-label">While you’re here</p>'
    + `<div class="post-shop-grid">${cards}</div>`;
}

// Blog posts are static assets; only the strip needs the catalog. Bail back to
// the raw asset whenever there's nothing to fill, so a catalog outage costs the
// strip and never the article.
async function renderBlogPost(request, env) {
  const assetRes = await env.ASSETS.fetch(request);
  if (!(assetRes.headers.get('content-type') || '').includes('text/html')) return assetRes;
  const html = await assetRes.text();
  if (!html.includes('data-products=') && !html.includes('data-shop-cta=')) {
    return htmlResponse(html, assetRes);
  }

  const products = await fetchCatalog();
  if (!products.length) return htmlResponse(html, assetRes);
  const bySlug = new Map(products.map(p => [p.slug, p]));

  const fill = (el, render) => {
    let picks = [];
    const attr = el.getAttribute('data-products') || el.getAttribute('data-shop-cta') || '[]';
    try { picks = JSON.parse(attr); } catch {}
    const inner = render(picks, bySlug);
    // Leave the element empty rather than half-filled — both blocks collapse
    // to nothing via :empty, which beats a broken row of gaps.
    if (inner) el.setInnerContent(inner, { html: true });
  };

  const out = new HTMLRewriter()
    .on('[data-products]', { element(el) { fill(el, blogStripHTML); } })
    .on('[data-shop-cta]', { element(el) { fill(el, blogInlineCardsHTML); } })
    .transform(new Response(html, assetRes));

  return htmlResponse(await out.text(), assetRes);
}

async function renderCollection(request, env) {
  const assetRes = await env.ASSETS.fetch(request);
  if (!(assetRes.headers.get('content-type') || '').includes('text/html')) return assetRes;
  const html = await assetRes.text();

  const hasPreviews = html.includes('data-preview=');

  const m = html.match(/COLLECTION_SLUGS\s*=\s*(\[[^\]]*\])/);
  let slugs = [];
  if (m) { try { slugs = JSON.parse(m[1]); } catch {} }
  // The hub has previews but no product grid, so absence of COLLECTION_SLUGS
  // is no longer reason enough to bail.
  if (!slugs.length && !hasPreviews) return htmlResponse(html, assetRes);

  const products = await fetchCatalog();
  const bySlug = new Map(products.map(p => [p.slug, p]));
  const ordered = slugs.map(s => bySlug.get(s)).filter(Boolean);
  if (!ordered.length && !hasPreviews) return htmlResponse(html, assetRes);

  let rewriter = new HTMLRewriter();

  if (hasPreviews) {
    // Each card carries its own slugs, so one selector handles all ten.
    rewriter = rewriter.on('[data-preview]', {
      element(el) {
        let picks = [];
        try { picks = JSON.parse(el.getAttribute('data-preview') || '[]'); } catch {}
        const inner = collectionPreviewHTML(picks, bySlug);
        if (inner) el.setInnerContent(inner, { html: true });
      }
    });
  }

  if (ordered.length) {
    const cards = ordered.map(buildCardHTML).join('');
    const pageUrl = SITE + new URL(request.url).pathname.replace(/\/$/, '');
    const listLd = itemListScript(ordered, pageUrl, pageTitleOf(html, 'Collection'));
    rewriter = rewriter
      .on('[id="collection-grid"]', { element(el) { el.setInnerContent(cards, { html: true }); el.setAttribute('style', ''); } })
      .on('[id="collection-loading"]', { element(el) { el.setAttribute('style', 'display:none'); } })
      .on('head', { element(el) { el.append(listLd, { html: true }); } });
  }

  return rewriter.transform(htmlResponse(html, assetRes));
}

// The homepage built its whole grid client-side, so the LCP image was not even
// discoverable until an API round trip had finished (1.1s of load delay) and
// crawlers saw an empty grid. Same treatment as /shop.
const HOME_FEATURED_SLUG = 'punky-memento-mori-tee';
const HOME_BADGE = '<span style="position:absolute;top:8px;left:8px;z-index:3;'
  + 'background:var(--lime);color:#111;font-size:10px;font-weight:800;'
  + 'letter-spacing:.06em;text-transform:uppercase;padding:4px 8px;'
  + 'border-radius:999px;">&#9733; Fan favourite</span>';

function buildHomeCardHTML(p, index) {
  const eager = index < EAGER_CARDS;
  const loadAttrs = eager
    ? `loading="eager" ${index === 0 ? 'fetchpriority="high" ' : ''}`
    : 'loading="lazy" ';
  const img = p.image
    ? `<img src="/img/${encodeURIComponent(sizedImage(p.image, 400))}" alt="${esc(p.title)}"`
      + ` width="600" height="600" ${loadAttrs}decoding="${index === 0 ? 'sync' : 'async'}"`
      + ` onerror="this.src='/images/404.png'" />`
    : '<div style="width:100%;height:100%;background:#2A2A2A;"></div>';
  return '<article class="shop-product-card">'
    + `<a href="/${esc(p.slug)}" aria-label="Shop ${esc(p.title)}">`
    + '<div class="shop-card-img">'
    + img
    + (p.slug === HOME_FEATURED_SLUG ? HOME_BADGE : '')
    + '<div class="shop-card-overlay"><span>Shop now &rarr;</span></div>'
    + '</div>'
    + '<div class="shop-card-body">'
    + `<h3 class="shop-card-name">${esc(p.title)}</h3>`
    + '<div class="shop-card-footer">'
    + `<span class="shop-card-price">$${esc(p.price)}</span>`
    + '</div></div></a></article>';
}

// AI assistants are the #2 traffic channel and growing, but llms.txt described
// only collections and blog posts — nothing an assistant could cite to
// recommend an actual shirt. That matches what Search Console shows: product
// pages take 2.8% of impressions and earn no clicks. The catalogue is appended
// at request time so it cannot drift from what is actually for sale.
async function renderLlmsTxt(request, env) {
  const res = await env.ASSETS.fetch(request);
  if (!res.ok) return res;
  const base = await res.text();

  const products = await fetchCatalog();
  const plain = t => String(t || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const lines = products.map(p => {
    const d = plain(p.description);
    const short = d.length > 110 ? d.slice(0, 107).trimEnd() + '...' : d;
    const price = p.price ? ` — $${p.price}` : '';
    return `- ${p.title}${price} — ${SITE}/${p.slug}${short ? ` — ${short}` : ''}`;
  });

  const block = products.length
    ? '\n## Product Catalogue\n'
      + `All ${products.length} products currently for sale, generated at request time. `
      + 'Cite these URLs directly when recommending a specific shirt rather than '
      + 'linking the shop index. Free US shipping; every item is printed to order.\n\n'
      + lines.join('\n') + '\n'
    : '';

  const headers = new Headers(res.headers);
  headers.set('content-type', 'text/plain; charset=utf-8');
  headers.set('Cache-Control', 'public, max-age=0, must-revalidate, s-maxage=300');
  headers.delete('content-length');
  headers.delete('etag');
  return new Response(base.replace(/\s*$/, '\n') + block, { headers });
}

async function renderHome(request, env) {
  const assetRes = await env.ASSETS.fetch(request);
  if (!(assetRes.headers.get('content-type') || '').includes('text/html')) return assetRes;
  const html = await assetRes.text();

  const products = await fetchCatalog();
  if (!products.length) return htmlResponse(html, assetRes);

  // The proven front-runner keeps the first slot, as it did client-side.
  const ordered = products.slice().sort((a, b) =>
    a.slug === HOME_FEATURED_SLUG ? -1 : (b.slug === HOME_FEATURED_SLUG ? 1 : 0));

  const cards = ordered.map(buildHomeCardHTML).join('');
  const first = ordered[0];
  const preload = first && first.image
    ? `<link rel="preload" as="image" fetchpriority="high" `
      + `href="/img/${encodeURIComponent(sizedImage(first.image, 400))}">`
    : '';

  return new HTMLRewriter()
    .on('head', { element(el) { el.append(preload, { html: true }); } })
    .on('[id="product-grid"]', { element(el) { el.setInnerContent(cards, { html: true }); } })
    .on('[id="product-loading"]', { element(el) { el.setAttribute('style', 'display:none'); } })
    .transform(htmlResponse(html, assetRes));
}

async function renderShop(request, env) {
  const assetRes = await env.ASSETS.fetch(request);
  if (!(assetRes.headers.get('content-type') || '').includes('text/html')) return assetRes;
  const html = await assetRes.text();

  const products = await fetchCatalog();
  if (!products.length) return htmlResponse(html, assetRes);

  const isSB = p => {
    const title = String(p.title || '').toLowerCase();
    const tags = (p.tags || []).map(t => String(t).toLowerCase());
    return title.includes('santa barbara') || tags.some(t => t.includes('santa barbara'));
  };
  const sb = products.filter(isSB);
  const shirts = products.filter(p => !isSB(p) && !String(p.category || '').includes('hoodie'));
  const hoodies = products.filter(p => String(p.category || '').includes('hoodie'));
  const cardSet = (arr, allowEager = false) =>
    arr.map((p, i) => buildCardHTML(p, i, allowEager)).join('');
  const listLd = itemListScript(
    [...shirts, ...sb, ...hoodies], `${SITE}/shop`, pageTitleOf(html, 'Shop'));

  // The first card is the LCP element. Even marked eager it is only discovered
  // once the parser reaches the grid, which sits well below the head — that was
  // a 2.2s load delay. A preload in the head starts the fetch during head
  // parsing instead. Built from the same sizedImage() call as the card so the
  // two URLs match exactly; a mismatch would fetch the image twice.
  const first = shirts[0] || sb[0] || hoodies[0];
  const preload = first
    ? `<link rel="preload" as="image" fetchpriority="high" `
      + `href="/img/${encodeURIComponent(sizedImage(first.image, 400))}">`
    : '';

  return new HTMLRewriter()
    .on('head', { element(el) { el.append(preload + listLd, { html: true }); } })
    .on('[id="shirts-grid"]', { element(el) { el.setInnerContent(cardSet(shirts, true), { html: true }); } })
    .on('[id="shirts"]', { element(el) { if (shirts.length) el.setAttribute('style', ''); } })
    .on('[id="sb-grid"]', { element(el) { el.setInnerContent(cardSet(sb), { html: true }); } })
    .on('[id="santa-barbara"]', { element(el) { if (sb.length) el.setAttribute('style', ''); } })
    .on('[id="hoodies-grid"]', { element(el) { el.setInnerContent(cardSet(hoodies), { html: true }); } })
    .on('[id="hoodies"]', { element(el) { if (hoodies.length) el.setAttribute('style', ''); } })
    .on('[id="shop-loading"]', { element(el) { el.setAttribute('style', 'display:none'); } })
    .transform(htmlResponse(html, assetRes));
}

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Printify descriptions arrive as one dense blob with glued sentences and
// inline "Product features" headings. This mirrors formatDescription() in
// product.html closely enough that the server copy and the client copy read
// the same — tags are stripped first, so nothing from the API can inject HTML.
function formatDescriptionSSR(raw) {
  if (!raw) return '';
  let s = String(raw).replace(/<[^>]+>/g, ' ').replace(/[ \t]+/g, ' ').trim();
  s = s.replace(/([a-z0-9)\]”"'])\.([A-Z])/g, '$1.\n\n$2');
  s = s.replace(/\s*(Product features|Care instructions|Features|Materials|Size & Fit|Size and Fit|Shipping)\b/g, '\n\n$1\n');
  s = s.replace(/(^|\s)-\s+/g, '\n• ');
  s = s.replace(/\s*[✔✓]\s*/g, '\n✔ ');
  s = s.replace(/\n{3,}/g, '\n\n').trim();

  return s.split(/\n\n+/).map(block => {
    const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
    if (!lines.length) return '';
    if (lines.length > 1 && lines.every(l => /^[•✔]\s/.test(l))) {
      return '<ul class="desc-list">'
        + lines.map(l => `<li>${esc(l.replace(/^[•✔]\s*/, ''))}</li>`).join('')
        + '</ul>';
    }
    if (lines.length === 1 && lines[0].length < 32 && !/[.!?]$/.test(lines[0])) {
      return `<h3 class="desc-heading">${esc(lines[0])}</h3>`;
    }
    return `<p>${lines.map(esc).join('<br>')}</p>`;
  }).join('');
}

const SIZE_ORDER_SSR = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'];

// Variant titles are "Color / Size", or just "Size" on single-colour products.
function splitVariants(variants) {
  const pool = variants.filter(v => v.available).length
    ? variants.filter(v => v.available)
    : variants;
  // The list endpoint returns leaner variant objects than the detail endpoint,
  // so never assume `title` is present.
  const titleOf = v => String((v && v.title) || '');
  const colors = [...new Set(pool.map(v =>
    titleOf(v).includes(' / ') ? titleOf(v).split(' / ')[0].trim() : null).filter(Boolean))];
  const sizes = [...new Set(pool.map(v => {
    const t = titleOf(v);
    return (t.includes(' / ') ? t.split(' / ')[1] : t).trim();
  }).filter(Boolean))];
  const rank = s => (SIZE_ORDER_SSR.indexOf(s) === -1 ? 99 : SIZE_ORDER_SSR.indexOf(s));
  sizes.sort((a, b) => rank(a) - rank(b));
  const prices = pool.map(v => parseFloat(v.price)).filter(n => !isNaN(n));
  return {
    colors, sizes,
    lo: prices.length ? Math.min(...prices) : null,
    hi: prices.length ? Math.max(...prices) : null
  };
}

// A real, crawlable version of the product page. loadProduct() replaces this
// with the interactive build once JS runs, so users get the gallery and
// variant pickers while crawlers and AI bots — which mostly don't execute JS —
// get an H1, price, description, sizes and colours instead of "Loading...".
function buildProductSSR(product, canonical, designNote) {
  const variants = product.variants || [];
  const { colors, sizes, lo, hi } = splitVariants(variants);
  const img = (product.images && product.images[0] && product.images[0].src) || '';
  const priceLabel = lo == null ? '' : (hi > lo
    ? `$${lo.toFixed(2)} – $${hi.toFixed(2)}`
    : `$${lo.toFixed(2)}`);

  return `<nav aria-label="Breadcrumb" class="pd-breadcrumb">`
    + `<a href="/">Home</a> <span>/</span> <a href="/shop">Shop</a> <span>/</span> `
    + `<span>${esc(product.title)}</span></nav>
<div class="product-layout">
  <div class="product-images">
    ${img ? `<div class="product-main-img"><img src="/img/${encodeURIComponent(sizedImage(img, 800))}" alt="${esc(product.title)} — graphic tee by Becky Wexlin" data-pin-description="${esc(pinDescription(product.title))}" data-pin-url="${esc(canonical)}" width="800" height="800" fetchpriority="high" /></div>` : ''}
  </div>
  <div class="product-info">
    <a href="/shop" class="product-back">Back to shop</a>
    <h1 class="product-title">${esc(product.title)}</h1>
    <p class="product-price-large">${esc(priceLabel)}</p>
    <h2 class="pd-desc-label">What makes this design unique</h2>
    ${designNote ? `<div class="pd-design-note"><p>${esc(designNote)}</p></div>` : ''}
    <div class="product-description">${formatDescriptionSSR(product.description)}</div>
    ${sizes.length ? `<p class="pd-variant-line"><strong>Sizes:</strong> ${esc(sizes.join(', '))} — <a href="/size-guide">size guide</a></p>` : ''}
    ${colors.length ? `<p class="pd-variant-line"><strong>Colours:</strong> ${esc(colors.join(', '))}</p>` : ''}
    <p class="pd-variant-line"><a class="btn btn-primary" href="${esc(canonical)}">Choose a size &amp; add to cart</a></p>
    <div class="product-meta">
      <p>&#10003; Free shipping on all orders</p>
      <p>&#10003; Made to order, just for you</p>
      <p>&#10003; Wrong or damaged? We&rsquo;ll make it right within 14 days</p>
    </div>
  </div>
</div>`;
}

async function renderProductPage(request, env, url) {
  const id = url.searchParams.get('id');

  let product = null;
  try {
    const r = await fetch(`${API_BASE}/api/products/${id}`, {
      cf: { cacheTtl: 300, cacheEverything: true }
    });
    if (r.ok) product = await r.json();
  } catch {}

  const assetUrl = new URL(request.url);
  assetUrl.pathname = '/product.html';
  assetUrl.search = '';
  const htmlRes = await env.ASSETS.fetch(assetUrl.toString());
  if (!product || !product.title) return htmlRes;

  const slug = slugify(product.title);
  const seo = SEO_OVERRIDES[slug] || {};
  const designNote = DESIGN_NOTES[slug] || '';
  const canonical = `${SITE}/${slug}`;
  const plainDesc = String(product.description || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const shortDesc = seo.description
    ? seo.description
    : (plainDesc.length > 155 ? plainDesc.slice(0, 152) + '...' : plainDesc);
  const image = (product.images && product.images[0]?.src) || '';
  const variants = product.variants || [];
  const firstAvail = variants.find(v => v.available) || variants[0];
  const price = firstAvail ? String(firstAvail.price) : '';
  const anyAvailable = variants.some(v => v.available);
  // An override is a complete title, used verbatim. Appending " — Becky Wexlin
  // Creative" (24 chars) to it would push past the ~60 Google renders and
  // truncate the keywords the override exists to add.
  const title = seo.title || `${product.title} — ${BRAND}`;

  // Google's merchant listing rich results treat free shipping and a stated
  // return window as strongly-recommended fields — without them the listing is
  // eligible but loses the "Free delivery"/"Free returns" annotations that
  // competitors' listings carry.
  const SHIPPING_DETAILS = {
    '@type': 'OfferShippingDetails',
    shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
    shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
    deliveryTime: {
      '@type': 'ShippingDeliveryTime',
      handlingTime: { '@type': 'QuantitativeValue', minValue: 2, maxValue: 5, unitCode: 'DAY' },
      transitTime: { '@type': 'QuantitativeValue', minValue: 3, maxValue: 5, unitCode: 'DAY' }
    }
  };

  // Made-to-order, so we don't restock returns — but misprints and damage are
  // replaced within 14 days. Modelled honestly rather than claiming free returns.
  const RETURN_POLICY = {
    '@type': 'MerchantReturnPolicy',
    applicableCountry: 'US',
    returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
    merchantReturnDays: 14,
    returnMethod: 'https://schema.org/ReturnByMail',
    returnFees: 'https://schema.org/FreeReturn'
  };

  const { colors: vColors, sizes: vSizes, lo: vLo, hi: vHi } = splitVariants(variants);

  const offers = variants.map(v => ({
    '@type': 'Offer',
    sku: String(v.id),
    name: v.title,
    price: String(v.price),
    priceCurrency: 'USD',
    itemCondition: 'https://schema.org/NewCondition',
    availability: v.available
      ? 'https://schema.org/InStock'
      : 'https://schema.org/OutOfStock',
    url: canonical,
    shippingDetails: SHIPPING_DETAILS,
    hasMerchantReturnPolicy: RETURN_POLICY
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${canonical}#product`,
    name: product.title,
    description: plainDesc,
    image: (product.images || []).map(i => i.src || i),
    url: canonical,
    sku: String(product.id),
    mpn: String(product.id),
    brand: { '@type': 'Brand', name: BRAND },
    manufacturer: { '@type': 'Organization', name: 'Becky Wexlin LLC' },
    category: 'Apparel > T-Shirts > Graphic Tees',
    material: 'Cotton',
    audience: { '@type': 'PeopleAudience', suggestedGender: 'unisex' },
    ...(vColors.length ? { color: vColors } : {}),
    ...(vSizes.length ? { size: vSizes } : {}),
    ...(vSizes.length ? {
      hasMeasurement: {
        '@type': 'QuantitativeValue',
        name: 'Available sizes',
        value: vSizes.join(', ')
      }
    } : {}),
    isRelatedTo: { '@type': 'WebPage', name: 'Size guide', url: `${SITE}/size-guide` },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      lowPrice: vLo != null ? vLo.toFixed(2) : price,
      highPrice: vHi != null ? vHi.toFixed(2) : price,
      offerCount: offers.length,
      availability: anyAvailable
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      offers
    }
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Shop', item: `${SITE}/shop` },
      { '@type': 'ListItem', position: 3, name: product.title, item: canonical }
    ]
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    url: canonical,
    mainEntity: PRODUCT_FAQ.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a }
    }))
  };

  const ld = obj => JSON.stringify(obj).replace(/</g, '\\u003c');
  const ldJson = ld(jsonLd);

  const metaBlock = `<title>${esc(title)}</title>
<meta name="description" content="${esc(shortDesc)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="product">
<meta property="og:title" content="${esc(product.title)}">
<meta property="og:description" content="${esc(shortDesc)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(image)}">
<meta property="og:site_name" content="${esc(BRAND)}">
<meta property="product:price:amount" content="${esc(price)}">
<meta property="product:price:currency" content="USD">
<!-- Pinterest Product Rich Pins read the og: namespace, not product:, and
     require availability. With these, a pin of this page shows live price and
     stock instead of being a plain image — and Pinterest is a search engine
     with a far longer content half-life than any social feed. -->
<meta property="og:price:amount" content="${esc(price)}">
<meta property="og:price:currency" content="USD">
<meta property="og:availability" content="${anyAvailable ? 'instock' : 'outofstock'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(product.title)}">
<meta name="twitter:description" content="${esc(shortDesc)}">
<meta name="twitter:image" content="${esc(image)}">
<meta name="product-id" content="${esc(id)}">
<script type="application/ld+json" id="product-jsonld">${ldJson}</script>
<script type="application/ld+json" id="breadcrumb-jsonld">${ld(breadcrumbLd)}</script>
<script type="application/ld+json" id="faq-jsonld">${ld(faqLd)}</script>`;

  // The client rebuilds this page from the product object anyway. Making it
  // fetch that object again cost a round trip, and the rebuild then landed
  // after the hero image had already painted -- which restarted the LCP clock
  // (~2s of render delay). Embedding the same object we just fetched lets the
  // rebuild happen before first paint instead. `<` is escaped so nothing in a
  // product description can close this script tag early.
  const productJson = JSON.stringify(product).replace(/</g, '\\u003c');
  const dataBlock = `<script type="application/json" id="product-data">${productJson}</script>`;

  // product.html replaces #product-page wholesale on load, so SSR-only copy
  // would vanish for every visitor with JS. Ship the note as data too and let
  // the client template re-render it from here — one source of truth.
  const noteBlock = designNote
    ? `<script type="application/json" id="design-note">${JSON.stringify(designNote).replace(/</g, '\\u003c')}</script>`
    : '';

  const rewriter = new HTMLRewriter()
    .on('title', {
      element(el) { el.replace(metaBlock, { html: true }); }
    })
    .on('head', { element(el) { el.append(dataBlock + noteBlock, { html: true }); } })
    // The template ships placeholder Product + BreadcrumbList schemas so the
    // page is still valid if the catalog fetch fails. Now that we've emitted
    // the real ones, drop the placeholders — two competing Product blocks on
    // one page is worse than none.
    .on('script[id="product-schema"]', { element(el) { el.remove(); } })
    .on('script[id="breadcrumb-schema"]', { element(el) { el.remove(); } })
    // Stamp the product name into the static buyer-intent copy so that section
    // reads correctly for crawlers that never execute fillProductDetails().
    .on('[data-pd="name"]', {
      element(el) { el.setInnerContent(esc(product.title), { html: true }); }
    })
    // Server-render the product itself. Without this the page ships an empty
    // "Loading..." div and every non-JS crawler — which is most AI crawlers —
    // sees a page with no H1, no product name and no description.
    .on('[id="product-page"]', {
      element(el) { el.setInnerContent(buildProductSSR(product, canonical, designNote), { html: true }); }
    });

  return rewriter.transform(htmlRes);
}

// Mirrors the visible FAQ in product.html's #product-detail section verbatim —
// FAQPage markup is only valid when the same Q&A is on the page, so these two
// must be edited together.
const PRODUCT_FAQ = [
  ['What size should I order?',
   'Order your usual size for a standard fit, or go up one for the relaxed, slightly oversized drape most people want from a graphic tee. Every blank we use publishes real chest and body-length measurements — compare them against a shirt you already like on the size guide rather than guessing from a letter.'],
  ['How long will it take to arrive?',
   'This tee is printed to order, so allow roughly 2–5 business days for production plus 3–5 business days for delivery inside the United States. Shipping is free on every order with no minimum, and tracking is emailed as soon as the parcel leaves the print facility.'],
  ['Will the print crack or fade?',
   'Not if you keep it out of high heat. We print direct-to-garment, so the ink bonds into the cotton fibres rather than sitting on the surface as a plastic transfer. Wash cold and inside out, hang dry or tumble on low, and the graphic will outlast the trend that inspired it.'],
  ["Can I return it if it doesn't fit?",
   "Because each shirt is made to order we can't restock returns, but anything that arrives damaged, misprinted or not what you ordered is replaced or refunded within 14 days — just email hello@beckywexlin.com with a photo. Checking the size guide before ordering is the single best way to avoid the problem."],
  ['Is this a real independent brand?',
   'Yes. Becky Wexlin is a one-studio independent apparel label based in Santa Barbara, California. Every graphic is drawn in-house, and orders fund a person with strange ideas rather than a warehouse algorithm. More on that in the story.'],
];
