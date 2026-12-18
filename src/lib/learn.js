// Learn: short, practical lessons to scroll instead of social media.
// Each card is one small thing someone can learn in a minute and try today.
// Add cards here; each needs an id, a hobby id from HOBBIES, a title, a body,
// and optional steps and tryIt. A hobby or card with `for` shows only in those
// brands ('women', 'men', 'together'); without it, it shows everywhere.

export const HOBBIES = [
  { id: 'word', title: 'Scripture memory', tone: 'rose' },
  { id: 'scratch', title: 'From-scratch kitchen', tone: 'gold' },
  { id: 'grill', title: 'Grilling and smoking', tone: 'gold', for: ['men', 'together'] },
  { id: 'wood', title: 'Woodworking', tone: 'olive', for: ['men', 'together'] },
  { id: 'fish', title: 'Fishing', tone: 'sage', for: ['men', 'together'] },
  { id: 'car', title: 'Car care', tone: 'ink', for: ['men', 'together'] },
  { id: 'fix', title: 'Home repair', tone: 'rose', for: ['men', 'together'] },
  { id: 'bread', title: 'Sourdough and baking', tone: 'gold', for: ['women', 'together'] },
  { id: 'garden', title: 'Gardening', tone: 'olive' },
  { id: 'paint', title: 'Watercolor', tone: 'rose', for: ['women', 'together'] },
  { id: 'crochet', title: 'Crochet', tone: 'sage', for: ['women'] },
  { id: 'journal', title: 'Journaling and lettering', menTitle: 'Journaling', tone: 'ink' },
  { id: 'photo', title: 'Phone photography', tone: 'olive' },
  { id: 'home', title: 'Home and organizing', tone: 'sage', for: ['women', 'together'] },
  { id: 'herbs', title: 'Herbs and tea', tone: 'gold', for: ['women', 'together'] },
];

export const CARDS = [
  // From-scratch kitchen (from The From-Scratch Kitchen guide)
  { id: 'scratch-1', hobby: 'scratch', title: 'Less fear, more homemade',
    body: 'The goal isn\'t to be afraid of food. It\'s to lean less on ultra-processed convenience foods and get confident in the kitchen. Homemade desserts are still desserts, and frozen vegetables and canned beans can be nutritious and useful.' },
  { id: 'scratch-2', hobby: 'scratch', title: 'What one study found about ultra-processed food',
    body: 'In a 2019 NIH study, 20 adults ate about 508 more calories a day on an ultra-processed diet and gained about two pounds in two weeks. On the unprocessed diet they lost about two pounds. The diets offered were matched on key nutrients. It was a small, short study.' },
  { id: 'scratch-3', hobby: 'scratch', title: 'The bigger picture',
    body: 'A 2024 review covering nearly 10 million people linked eating more ultra-processed food with heart disease, type 2 diabetes, obesity and mental health outcomes. Most of that evidence is observational, so it shows a link, not proof that every product causes disease.' },
  { id: 'scratch-4', hobby: 'scratch', title: 'Processed meat and sugar',
    body: 'The WHO classes processed meat (bacon, hot dogs, salami, cured deli meat) as a cause of colorectal cancer. Eating 50 g a day raised the relative risk about 18%. High sugar intake is linked to metabolic and heart problems, and sugary drinks are a good first thing to cut back.' },
  { id: 'scratch-5', hobby: 'scratch', title: 'What deserves attention',
    body: 'Not every ingredient is a worry. These are the ones with real evidence behind them.',
    steps: ['Added sugar: limit frequent sugary foods and drinks.', 'Sodium: compare labels and season to taste.', 'Artificial trans fats: largely phased out in the US.', 'Processed meats: a real risk when eaten regularly.', 'Synthetic dyes: may affect activity and attention in some children.', 'Some emulsifiers: early research on gut bacteria; more is needed.'] },
  { id: 'scratch-6', hobby: 'scratch', title: 'What you don\'t need to cut out',
    body: 'The evidence doesn\'t support avoiding seed oils, gluten, pasteurized milk or GMOs just because their names sound like chemicals. Swapping saturated fat for unsaturated fat can even help heart health.' },
  { id: 'scratch-7', hobby: 'scratch', title: 'Breakfast swaps',
    body: 'Start with what your family already buys most.',
    steps: ['Pop-Tarts → brown sugar cinnamon pastries', 'Frozen waffles → homemade freezer waffles', 'Sugary cereal → cinnamon honey oat clusters', 'Instant oatmeal packets → homemade oatmeal mixes', 'Flavored yogurt → plain Greek yogurt with fruit compote', 'Breakfast sausage → seasoned ground turkey patties', 'Pancake mix → homemade dry pancake mix', 'Coffee creamer → milk, cream and vanilla'] },
  { id: 'scratch-8', hobby: 'scratch', title: 'Kids\' snack swaps',
    body: 'Homemade versions of the lunchbox favorites.',
    steps: ['Goldfish → homemade cheddar crackers', 'Cheez-Its → baked cheese squares', 'Fruit Roll-Ups → homemade fruit leather', 'Gummy snacks → fruit juice and gelatin gummies', 'Snack cakes → homemade snack cakes', 'Granola bars → oat and chocolate chip bars', 'Uncrustables → freezer PB&J sandwiches', 'Lunchables → meat, cheese and cracker boxes', 'Potato chips → oven-baked potato crisps'] },
  { id: 'scratch-9', hobby: 'scratch', title: 'Bread and pantry swaps',
    body: 'Staples you can make once and use all week.',
    steps: ['Sandwich bread → honey wheat bread', 'Hamburger buns → soft brioche buns', 'Tortillas → homemade flour tortillas', 'English muffins → homemade English muffins', 'Pizza crust → homemade yeast dough', 'Pasta sauce → slow-simmered tomato sauce', 'Ranch → Greek yogurt and herb ranch', 'Taco seasoning → homemade spice blend', 'Chicken stock → homemade broth', 'Jam → homemade fruit preserves'] },
  { id: 'scratch-10', hobby: 'scratch', title: 'Dinner and comfort food swaps',
    body: 'Freezer-friendly favorites, made at home.',
    steps: ['Chicken nuggets → crispy breaded chicken bites', 'Boxed mac and cheese → homemade cheddar sauce', 'Frozen pizza → homemade freezer pizzas', 'Hamburger Helper → one-pot cheesy beef pasta', 'Condensed soup → homemade cream soup base', 'Frozen fries → crispy oven-baked potatoes', 'Bottled Alfredo → Parmesan cream sauce', 'Frozen pot pies → individual homemade pot pies'] },
  { id: 'scratch-11', hobby: 'scratch', title: 'Dessert swaps',
    body: 'Still dessert, just homemade.',
    steps: ['Oreos → chocolate sandwich cookies', 'Ice cream → homemade vanilla ice cream', 'Reese\'s cups → chocolate peanut butter cups', 'Cosmic brownies → fudgy chocolate brownies', 'Cinnamon rolls → homemade buttery cinnamon rolls', 'Pudding cups → stovetop chocolate pudding', 'Cookie dough → freezer cookie dough (bake before eating)', 'Chocolate syrup → homemade cocoa syrup'] },
  { id: 'scratch-12', hobby: 'scratch', title: 'Make it last',
    body: 'Compare cost per serving and labels, batch-prep when you can, and freeze portions. Homemade isn\'t automatically healthier: ingredients, portions and how often still matter. Homemade snacks and sauces keep for less time than store-bought, and canning needs scientifically tested recipes, like the ones from the National Center for Home Food Preservation.' },
  { id: 'scratch-13', hobby: 'scratch', title: 'Six-week challenge: the bakery',
    body: 'Week 1 of the six-week kitchen challenge. Make one a day, or one a weekend.',
    steps: ['Sandwich bread', 'Pop-Tarts', 'Cinnamon swirl brioche', 'Freezer pancakes', 'Homemade brownies'] },
  { id: 'scratch-14', hobby: 'scratch', title: 'Six-week challenge: the snack cupboard',
    body: 'Week 2 of the six-week kitchen challenge.',
    steps: ['Cheddar crackers', 'Fruit leather', 'Granola bars', 'Homemade gummies', 'Freezer PB&J sandwiches'] },
  { id: 'scratch-15', hobby: 'scratch', title: 'Six-week challenge: the pantry',
    body: 'Week 3 of the six-week kitchen challenge.',
    steps: ['Taco seasoning', 'Pancake mix', 'Chicken broth', 'Pasta sauce', 'Ranch dressing'] },
  { id: 'scratch-16', hobby: 'scratch', title: 'Six-week challenge: the freezer',
    body: 'Week 4 of the six-week kitchen challenge.',
    steps: ['Chicken nuggets', 'Breakfast sausage patties', 'Individual pizzas', 'French fries', 'Homemade pot pies'] },
  { id: 'scratch-17', hobby: 'scratch', title: 'Six-week challenge: the dairy corner',
    body: 'Week 5 of the six-week kitchen challenge.',
    steps: ['Coffee creamer', 'Whipped butter', 'Ice cream', 'Yogurt', 'Chocolate pudding'] },
  { id: 'scratch-18', hobby: 'scratch', title: 'Six-week challenge: the farmhouse pantry',
    body: 'Week 6 of the six-week kitchen challenge. Use tested recipes for anything you can.',
    steps: ['Strawberry jam', 'Apple butter', 'Pickles', 'Canned tomatoes', 'Homemade applesauce'],
    tryIt: 'Thirty recipes in six weeks. Pick a start date and count them off.' },

  // Grilling and smoking
  { id: 'grill-1', hobby: 'grill', title: 'Build a two-zone fire',
    body: 'Put all the coals on one side of the grill, or light the burners on only one side. Sear over the hot side, then slide the meat to the cool side and close the lid to finish without burning it.',
    steps: ['Pile lit coals on one half of the grate, or light one side of a gas grill.', 'Let the grill heat with the lid closed for 10 to 15 minutes.', 'Sear the meat on the hot side for a few minutes per side.', 'Move it to the cool side, close the lid, and cook to temperature.'] },
  { id: 'grill-2', hobby: 'grill', title: 'Cook to temperature, not time',
    body: 'An instant-read thermometer takes the guessing out of grilling. USDA safe minimums: chicken 165°F, ground beef 160°F, and pork chops or steaks 145°F followed by a 3-minute rest.',
    tryIt: 'Check the thickest part of the meat, not touching the bone.' },
  { id: 'grill-3', hobby: 'grill', title: 'Let it rest',
    body: 'Give steaks, chops and roasts 5 to 10 minutes on a board before you cut. The juices settle back into the meat instead of running out onto the plate.' },
  { id: 'grill-4', hobby: 'grill', title: 'Low and slow for a pork shoulder',
    body: 'Smoke a pork shoulder at 225 to 250°F and plan on about 1.5 to 2 hours per pound. It is ready to pull around 195 to 203°F, when a probe slides in like it\'s going into soft butter.',
    tryIt: 'Wrap it in foil or butcher paper and rest it for an hour before pulling.' },
  { id: 'grill-5', hobby: 'grill', title: 'Clean the grates while they\'re hot',
    body: 'Preheat the grill, then brush the grates. Stuck-on bits come off far easier hot, and clean grates give you better sear marks and less sticking.' },

  // Woodworking
  { id: 'wood-1', hobby: 'wood', title: 'Cut on the waste side of the line',
    body: 'A saw blade removes about an eighth of an inch of wood. Cut right on your line and the board comes out short. Keep the blade on the side of the line you\'re throwing away.',
    tryIt: 'Mark an X on the waste side of every cut so you never mix them up.' },
  { id: 'wood-2', hobby: 'wood', title: 'A starter tool kit',
    body: 'You can build a lot with a tape measure, a speed square, a cordless drill, a circular saw or handsaw, a couple of clamps, and safety glasses and hearing protection. Buy more tools when a project asks for them.' },
  { id: 'wood-3', hobby: 'wood', title: 'Drill a pilot hole first',
    body: 'Screws near the end of a board often split it. Drill a pilot hole about the size of the screw\'s solid center first, and the screw goes in straight without cracking the wood.' },
  { id: 'wood-4', hobby: 'wood', title: 'Sand through the grits',
    body: 'Start rough and work finer: 80, then 120, then 180 or 220. Sand with the grain, and don\'t skip more than one grit, or the scratches from the coarse paper will show through the finish.' },
  { id: 'wood-5', hobby: 'wood', title: 'Glue and clamp',
    body: 'A good wood glue joint is stronger than the wood around it. Spread a thin, even coat, clamp it snug but not crushing, and wipe off the squeeze-out with a damp rag. Leave it clamped about 30 minutes and let it cure a full day.' },

  // Fishing
  { id: 'fish-1', hobby: 'fish', title: 'Get your license first',
    body: 'Most adults need a fishing license, even at a public pond. In Alabama it takes a few minutes to buy online from Outdoor Alabama, and the money goes back into the lakes and rivers.' },
  { id: 'fish-2', hobby: 'fish', title: 'Learn one knot: the improved clinch',
    body: 'This knot ties your line to a hook or lure and holds in almost any situation. Wet it before you pull it tight so the line doesn\'t weaken from the heat.',
    steps: ['Pass the line through the eye of the hook.', 'Wrap the loose end around the line 5 to 7 times.', 'Push the end through the small loop by the eye.', 'Then pass it through the big loop you just made.', 'Wet it, pull it snug, and trim the tag end.'] },
  { id: 'fish-3', hobby: 'fish', title: 'Start simple',
    body: 'A spinning rod and reel combo with 6 to 8 pound line will catch most pond fish. A worm under a bobber near cover is still one of the best ways to catch bream and catfish.' },
  { id: 'fish-4', hobby: 'fish', title: 'Fish early and late',
    body: 'Fish feed most at dawn and dusk, when the water is cooler and the light is low. On hot afternoons, look for shade: docks, fallen trees and deeper water.',
    tryIt: 'Plan one trip for the first hour after sunrise this week.' },

  // Car care
  { id: 'car-1', hobby: 'car', title: 'Check your oil',
    body: 'Park on level ground and let the engine sit a few minutes. Pull the dipstick, wipe it, push it all the way back in, and pull it again. The oil should sit between the two marks.',
    tryIt: 'Check it next time you fill up with gas.' },
  { id: 'car-2', hobby: 'car', title: 'The right tire pressure is on your door',
    body: 'The number on the tire\'s sidewall is its maximum, not what it should be. The right pressure is on a sticker inside the driver\'s door frame. Check the tires cold, before you\'ve driven far.' },
  { id: 'car-3', hobby: 'car', title: 'The penny tread test',
    body: 'Put a penny into the tread with Lincoln\'s head upside down. If you can see the top of his head, the tread is worn to about 2/32 of an inch and it\'s time for new tires.' },
  { id: 'car-4', hobby: 'car', title: 'Jump-start in the right order',
    body: 'The order of the cables matters, so a spark doesn\'t happen near the battery.',
    steps: ['Red to the dead battery\'s positive (+).', 'Red to the good battery\'s positive (+).', 'Black to the good battery\'s negative (−).', 'Black to bare, unpainted metal on the dead car, away from the battery.', 'Start the good car, wait a few minutes, then start the dead one.'] },

  // Home repair
  { id: 'fix-1', hobby: 'fix', title: 'Find a stud without a stud finder',
    body: 'Wall studs are usually 16 inches apart. Outlets and switches are mounted to the side of one, and a strong magnet will stick to the drywall screws running up a stud.',
    tryIt: 'Slide a magnet slowly across a wall until it grabs a screw.' },
  { id: 'fix-2', hobby: 'fix', title: 'Fix a running toilet',
    body: 'A toilet that keeps running usually has a worn flapper, the rubber seal at the bottom of the tank. Turn off the valve behind the toilet, flush to empty it, and swap in a new flapper. It costs a few dollars.' },
  { id: 'fix-3', hobby: 'fix', title: 'Patch a nail hole',
    body: 'Press a little spackle into the hole with a putty knife, scrape it flat, and let it dry. Sand it smooth, then touch it up with paint. Nobody will know it was there.' },
  { id: 'fix-4', hobby: 'fix', title: 'Know your shutoffs',
    body: 'Find your home\'s main water shutoff and your breaker panel before you ever need them. In a burst pipe, the minutes you spend looking are the costly part.',
    tryIt: 'Walk your house tonight and label the main water valve and each breaker.' },

  // Sourdough and baking
  { id: 'bread-1', hobby: 'bread', title: 'A starter is just flour, water and time',
    body: 'Wild yeast and bacteria already live on flour. Feed them every day and in about a week they make a bubbly starter that can raise bread.',
    steps: ['Stir 50 g whole wheat flour with 50 g lukewarm water in a clean jar.', 'Cover loosely and leave it somewhere warm.', 'Each day, discard half and feed it 50 g flour and 50 g water.', 'It is ready when it doubles within 4 to 8 hours of a feeding.'],
    tryIt: 'Start a jar tonight and put a rubber band at its level so you can see it rise.' },
  { id: 'bread-2', hobby: 'bread', title: 'The float test',
    body: 'Not sure your starter is ready? Drop a spoonful into a glass of water. If it floats, it is full of gas and ready to bake with.',
    tryIt: 'Test your starter at its peak, then again a few hours later, and see the difference.' },
  { id: 'bread-3', hobby: 'bread', title: 'Weigh, don\'t scoop',
    body: 'A scooped cup of flour can weigh anywhere from 120 to 160 grams. A $15 kitchen scale is the single biggest step toward bread that turns out the same every time.',
    tryIt: 'Scoop a cup of flour and weigh it. Then spoon a cup in gently and weigh that.' },
  { id: 'bread-4', hobby: 'bread', title: 'Stretch and fold instead of kneading',
    body: 'Wet doughs build strength with gentle folds. Every 30 minutes, lift one side of the dough, fold it over the middle, turn the bowl, and repeat four times.',
    steps: ['Wet your hand so the dough doesn\'t stick.', 'Lift the far edge and fold it to the near edge.', 'Turn the bowl a quarter and repeat, four folds in all.', 'Do three or four rounds, 30 minutes apart.'] },
  { id: 'bread-5', hobby: 'bread', title: 'Banana bread is the gateway bake',
    body: 'The browner the banana, the sweeter and more flavorful the bread. Bananas with black spots, or even fully black skins, are perfect.',
    tryIt: 'Freeze overripe bananas in their skins. Thaw them and they are ready to mash.' },

  // Gardening
  { id: 'garden-1', hobby: 'garden', title: 'Start with herbs on a windowsill',
    body: 'Basil, mint, chives and parsley grow happily in pots. Give them the sunniest window you have, at least six hours of light, and water when the top inch of soil is dry.',
    tryIt: 'Push a finger into the soil up to the first knuckle. Dry? Water it. Damp? Wait.' },
  { id: 'garden-2', hobby: 'garden', title: 'Pinch basil to make it bushy',
    body: 'Snip basil just above a pair of leaves and two new stems grow from that spot. Keep pinching and one stem becomes a full plant. Pinch off flowers too, so the leaves stay sweet.' },
  { id: 'garden-3', hobby: 'garden', title: 'Regrow green onions in water',
    body: 'Keep the white root ends from store-bought green onions. Stand them in a glass with an inch of water on a sunny sill and they regrow in about a week.',
    tryIt: 'Change the water every couple of days and snip the greens as you need them.' },
  { id: 'garden-4', hobby: 'garden', title: 'Know your growing zone',
    body: 'Your USDA hardiness zone tells you which plants survive your winters and when your last frost usually comes. Most of central Alabama is zone 7b or 8a.',
    tryIt: 'Look up your zip code\'s zone and its average last frost date before you plant.' },
  { id: 'garden-5', hobby: 'garden', title: 'Water deeply, less often',
    body: 'A long soak once or twice a week sends roots down deep, where the soil stays cool. A little water every day keeps roots shallow and thirsty. Water in the morning so leaves dry by night.' },

  // Watercolor
  { id: 'paint-1', hobby: 'paint', title: 'Three tubes are enough to start',
    body: 'With one warm yellow, one red and one blue you can mix nearly every color. Fewer paints also teach you to mix, which is most of what watercolor is.' },
  { id: 'paint-2', hobby: 'paint', title: 'The paper matters more than the paint',
    body: 'Thin paper buckles and pills when wet. Look for 100% cotton, 140 lb (300 gsm) paper. Even a small pad of it makes student paints look far better.' },
  { id: 'paint-3', hobby: 'paint', title: 'Wet-on-wet blooms',
    body: 'Brush clean water onto the paper, then touch in color. It spreads into soft, cloudy shapes you can\'t get any other way, perfect for skies and backgrounds.',
    steps: ['Wet a small square with clean water.', 'While it shines, touch the tip of a loaded brush to the middle.', 'Drop a second color in beside it and let them mingle.', 'Don\'t touch it again until it\'s dry.'],
    tryIt: 'Paint three wet-on-wet squares: one sunset, one sea, one field of flowers.' },
  { id: 'paint-4', hobby: 'paint', title: 'Paint light to dark',
    body: 'Watercolor is see-through, so you can\'t paint light over dark. Lay down your palest washes first, let them dry, then build darker layers on top.' },

  // Crochet
  { id: 'crochet-1', hobby: 'crochet', title: 'Your first tools',
    body: 'Start with a 5 mm (H-8) hook and smooth, light-colored worsted weight yarn. Light yarn makes stitches easy to see. Avoid fuzzy or dark yarn until you know your stitches.' },
  { id: 'crochet-2', hobby: 'crochet', title: 'Every project starts with a chain',
    body: 'A chain is a row of loops pulled through each other. Make a slipknot, put it on your hook, wrap the yarn over, and pull it through the loop. That\'s one chain.',
    steps: ['Make a slipknot and slide it onto the hook.', 'Wrap the yarn over the hook from back to front.', 'Pull the hook back through the loop on it.', 'Repeat until you have 15 chains.'],
    tryIt: 'Make a chain long enough to tie around your wrist as a bracelet.' },
  { id: 'crochet-3', hobby: 'crochet', title: 'Single crochet builds everything',
    body: 'Insert the hook, yarn over, pull up a loop (two loops on the hook), yarn over, pull through both. Rows of it make a dishcloth, and rounds of it make a beanie.' },
  { id: 'crochet-4', hobby: 'crochet', title: 'Count your stitches every row',
    body: 'Edges that slope or grow mean a stitch was skipped or added at the end of a row. Counting each row takes ten seconds and saves pulling out an hour of work.',
    tryIt: 'Put a stitch marker or a bobby pin in the first stitch of every row.' },

  // Journaling and lettering
  { id: 'journal-1', hobby: 'journal', title: 'Three lines a day',
    body: 'A journal doesn\'t need pages. Write three lines each night: one thing you\'re thankful for, one thing that was hard, and one prayer for tomorrow.',
    tryIt: 'Leave a pen in your notebook by your bed tonight.' },
  { id: 'journal-2', hobby: 'journal', for: ['women', 'together'], title: 'Faux calligraphy with any pen',
    body: 'Write a word in cursive. Then go back and draw a second line next to every downstroke, the strokes your pen pulled down, and fill in the gap. It looks like brush lettering.',
    steps: ['Write the word slowly in cursive.', 'Find every stroke where your pen moved downward.', 'Draw a parallel line beside each one.', 'Fill in the space between the lines.'] },
  { id: 'journal-3', hobby: 'journal', title: 'A prayer list that shows answers',
    body: 'Draw a line down a page. Write requests on the left with the date. When God answers, write what happened on the right. Over a year it becomes a record of His faithfulness.' },
  { id: 'journal-4', hobby: 'journal', for: ['women', 'together'], title: 'Slow down your letters',
    body: 'Beautiful handwriting is mostly slower handwriting. Keep letters the same height, the same slant, and evenly spaced. Practice one alphabet a day for a week.' },

  // Phone photography
  { id: 'photo-1', hobby: 'photo', title: 'Turn on the grid',
    body: 'Your camera settings have a grid option. Put your subject on one of the lines or where two lines cross, not dead center, and the picture feels more balanced.',
    tryIt: 'Turn on the grid in your camera settings and take one off-center photo today.' },
  { id: 'photo-2', hobby: 'photo', title: 'Wipe your lens',
    body: 'A phone lens picks up fingerprints all day, and that is why so many photos look hazy. Wiping it on a soft shirt before you shoot is the quickest upgrade there is.' },
  { id: 'photo-3', hobby: 'photo', title: 'Find window light',
    body: 'Soft light from a window flatters food, faces and flowers. Put your subject beside the window, not in front of it, and turn off the room\'s lamps so the colors stay true.' },
  { id: 'photo-4', hobby: 'photo', title: 'Tap to focus, slide to brighten',
    body: 'Tap your subject on the screen to focus on it. Then drag the little sun up or down to brighten or darken before you take the picture.' },
  { id: 'photo-5', hobby: 'photo', title: 'Golden hour',
    body: 'The hour after sunrise and the hour before sunset give warm, low light and long shadows. The same backyard looks completely different at 7 pm than at noon.',
    tryIt: 'Take the same photo at noon and again just before sunset, then compare.' },

  // Home and organizing
  { id: 'home-1', hobby: 'home', title: 'The one-minute rule',
    body: 'If something takes less than a minute, like hanging a coat or rinsing a cup, do it now. Small things done right away never pile up into a weekend project.' },
  { id: 'home-2', hobby: 'home', title: 'Reset one surface a day',
    body: 'Pick one spot, like the kitchen counter, the entry table or the nightstand, and clear it completely before bed. A cleared surface changes how a whole room feels in the morning.',
    tryIt: 'Choose your one surface tonight and set a timer for five minutes.' },
  { id: 'home-3', hobby: 'home', title: 'Store things where you use them',
    body: 'Keep the scissors where you open packages and the lunch boxes where you pack lunches. Things you put away where they\'re used actually get put away.' },
  { id: 'home-4', hobby: 'home', title: 'Give away one bag a week',
    body: 'Keep a donation bag in a closet. When something no longer fits your life, it goes in the bag. When the bag is full, it goes in the car.' },

  // Herbs and tea
  { id: 'herbs-1', hobby: 'herbs', title: 'Fresh mint tea',
    body: 'Bruise a small handful of fresh mint leaves, pour hot water over them, and steep for five to seven minutes. Add honey and lemon if you like.',
    tryIt: 'Try it with mint from your windowsill pot.' },
  { id: 'herbs-2', hobby: 'herbs', title: 'Dry herbs in bundles',
    body: 'Tie small bunches of rosemary, thyme or oregano with string and hang them upside down somewhere dry and out of the sun. In one to two weeks they crumble, ready for a jar.' },
  { id: 'herbs-3', hobby: 'herbs', title: 'Steep times change the taste',
    body: 'Green tea turns bitter if it steeps too long or too hot: about 2 to 3 minutes in water around 175°F, a few minutes after it boils. Herbal teas like chamomile can steep 5 minutes or more.' },
  { id: 'herbs-4', hobby: 'herbs', title: 'Freeze herbs in olive oil',
    body: 'Chop fresh herbs into an ice cube tray, cover with olive oil, and freeze. Drop a cube straight into a pan for soups, eggs and roasted vegetables.' },

  // Scripture memory
  { id: 'word-1', hobby: 'word', title: 'First letters',
    body: 'Write only the first letter of each word of a verse: "T L i m s; I s n w" for "The Lord is my shepherd; I shall not want." Read it from the letters until you can say it without them.',
    tryIt: 'Write Psalm 23:1 in first letters on a sticky note for your mirror.' },
  { id: 'word-2', hobby: 'word', title: 'One verse a week',
    body: 'Pick one verse on Sunday. Read it out loud each morning and each night. By Saturday most people can say it by heart, and that is 52 verses in a year.' },
  { id: 'word-3', hobby: 'word', title: 'Pair it with a habit',
    body: 'Say your verse every time you do something you already do daily: brushing your teeth, starting the car, or filling your water bottle.' },
  { id: 'word-4', hobby: 'word', title: 'Pray it back',
    body: 'Turn the verse into a prayer in your own words. "Be still, and know that I am God" becomes "Lord, help me be still today and remember You are God." Praying it helps it stick.' },
];

const fits = (item, editionId) => !item.for || !editionId || item.for.includes(editionId);

// The hobbies for a brand, with any men's name swapped in
export function hobbiesFor(editionId) {
  return HOBBIES.filter((h) => fits(h, editionId)).map((h) => (editionId === 'men' && h.menTitle ? { ...h, title: h.menTitle } : h));
}

// The cards for a brand: its hobbies only, minus any card marked for other brands
export function cardsFor(editionId) {
  const ids = new Set(hobbiesFor(editionId).map((h) => h.id));
  return CARDS.filter((c) => ids.has(c.hobby) && fits(c, editionId));
}

// The same shuffle all day, a new one tomorrow
export function todaysOrder(cards) {
  const d = new Date();
  let seed = d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate();
  const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const out = [...cards];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
