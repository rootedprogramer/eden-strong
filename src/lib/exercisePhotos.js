import { currentBrand } from '../components/Garden';

// Photos of Lex doing each move, kept in /public/exercises/. They're Eden
// Strong only: Fidoryn and Everlasting Love keep their usual thumbnails.
// An exercise uses the first photo whose pattern matches its name, unless the
// exercise_media table already gives it a thumbnail. Add more lines here as new
// photos come in.
const PHOTOS = [
  [/chest[- ]supported/i, null], // different move from the single-arm row photo
  [/goblet squat/i, '/exercises/goblet-squat.jpg'],
  [/^(?!.*(jump|curtsy|lateral|bulgarian|machine)).*(split squat|lunge)/i, '/exercises/dumbbell-lunge.jpg'],
  [/^(?!.*(seated|machine|barbell)).*(shoulder|overhead) press/i, '/exercises/dumbbell-shoulder-press.jpg'],
  [/^(?!.*single)(?:.*\b(rdl|romanian))/i, '/exercises/dumbbell-rdl.jpg'],
  [/^(?!.*(machine|mat|floor|incline|barbell|close))(?=.*(db|dumbbell|alternating|single to double)).*(bench|chest) press|dumbbell bench/i, '/exercises/dumbbell-bench-press.jpg'],
  [/floor press|chest press from (mat|floor)/i, '/exercises/dumbbell-floor-press.jpg'],
  [/hip thrust/i, '/exercises/hip-thrust.jpg'],
  [/bicycle/i, '/exercises/bicycle-crunch.jpg'],
  [/leg press/i, '/exercises/leg-press.jpg'],
  [/leg extension/i, '/exercises/leg-extension.jpg'],
  [/pull[- ]?down/i, '/exercises/lat-pulldown.jpg'],
  [/abduct/i, '/exercises/hip-abduction.jpg'],
  [/chest press/i, '/exercises/chest-press-machine.jpg'],
  [/cable row/i, '/exercises/seated-cable-row.jpg'],
  [/seated row|machine row/i, '/exercises/seated-row-machine.jpg'],
  [/(single|one)[- ]arm.*row|\b(db|dumbbell) row/i, '/exercises/single-arm-dumbbell-row.jpg'],
  [/^(?!.*(single|one[- ]arm|upright|cable|machine|seated|chest))(?=.*(bent[- ]?over|two[- ]arm|double[- ]arm|supinated|db|dumbbell)).*\brow/i, '/exercises/dumbbell-bent-over-row.jpg'],
];

export function photoFor(name) {
  const hit = PHOTOS.find(([pattern]) => pattern.test(name || ''));
  return hit ? hit[1] : null;
}

// Keeps any thumbnail or video from the database, and fills in a photo when there is none.
export function withPhoto(name, media) {
  if (media?.thumbnail_url || currentBrand() !== 'women') return media || null;
  const photo = photoFor(name);
  if (!photo) return media || null;
  return { ...(media || {}), thumbnail_url: photo };
}
