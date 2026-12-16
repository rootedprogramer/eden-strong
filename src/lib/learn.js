// Learn: short, practical lessons to scroll instead of social media.
// Each card is one small thing someone can learn in a minute and try today.
// Add cards here; each needs an id, a hobby id from HOBBIES, a title, a body,
// and optional steps and tryIt.

export const HOBBIES = [
  { id: 'bread', title: 'Sourdough and baking', tone: 'gold' },
  { id: 'garden', title: 'Gardening', tone: 'olive' },
  { id: 'paint', title: 'Watercolor', tone: 'rose' },
  { id: 'crochet', title: 'Crochet', tone: 'sage' },
  { id: 'journal', title: 'Journaling and lettering', tone: 'ink' },
  { id: 'photo', title: 'Phone photography', tone: 'olive' },
  { id: 'home', title: 'Home and organizing', tone: 'sage' },
  { id: 'herbs', title: 'Herbs and tea', tone: 'gold' },
  { id: 'word', title: 'Scripture memory', tone: 'rose' },
];

export const CARDS = [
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
    tryIt: 'Paint three wet-on-wet squares: one sunset, one sea, one rose garden.' },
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
  { id: 'journal-2', hobby: 'journal', title: 'Faux calligraphy with any pen',
    body: 'Write a word in cursive. Then go back and draw a second line next to every downstroke, the strokes your pen pulled down, and fill in the gap. It looks like brush lettering.',
    steps: ['Write the word slowly in cursive.', 'Find every stroke where your pen moved downward.', 'Draw a parallel line beside each one.', 'Fill in the space between the lines.'] },
  { id: 'journal-3', hobby: 'journal', title: 'A prayer list that shows answers',
    body: 'Draw a line down a page. Write requests on the left with the date. When God answers, write what happened on the right. Over a year it becomes a record of His faithfulness.' },
  { id: 'journal-4', hobby: 'journal', title: 'Slow down your letters',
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
