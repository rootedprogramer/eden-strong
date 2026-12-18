-- The High-Protein Weeks: six 7-day menus (1,600 / 1,800 / 1,900 / 2,000 / 2,200 / 2,400 calories)
-- from Lex's meal plan book, with its 29 recipes and the simple add-ons the bigger weeks use.
-- Shows for Eden Strong and Everlasting Love (For her). Run AFTER meal_plan_library.sql.
-- The add-ons use the category Add-ons, so they show inside the plans but not in the recipe book.
-- Safe to run again: recipes are only added if a recipe with the same name isn't there yet,
-- and the six plans are rebuilt in place.

drop table if exists hpw_recipes;
create temporary table hpw_recipes (category text, sort_order int, title text, calories int, protein numeric, servings text, ingredients text, directions text);
insert into hpw_recipes values
  ($q$Breakfasts$q$, 301, $q$Cheesy eggs & toast$q$, 350, 31, '1 serving', $q$2 eggs
1/2 cup low-fat cottage cheese
1 slice whole-wheat toast
1/2 cup strawberries
nonstick spray
salt and pepper$q$, $q$Scramble eggs over medium-low heat in a sprayed skillet; season. Serve with cottage cheese, toasted bread, and strawberries.$q$),
  ($q$Lunches$q$, 302, $q$Garlic chicken rice bowl$q$, 400, 43, '1 serving', $q$4 oz cooked chicken breast
1/2 cup cooked rice
1 cup broccoli
2 tbsp plain nonfat Greek yogurt
1 tsp lemon juice
1 minced garlic clove
salt, pepper, parsley$q$, $q$Season and cook chicken to 165°F; slice. Steam broccoli. Stir yogurt, lemon, garlic and herbs into a sauce. Layer rice, chicken and broccoli; drizzle sauce.$q$),
  ($q$Dinners$q$, 303, $q$Loaded turkey taco bowl$q$, 450, 35, '1 serving', $q$4 oz cooked 93% lean ground turkey
150 g potatoes
1 cup shredded lettuce
2 tbsp salsa
1/2 oz cheddar
taco spices
1 tsp olive oil$q$, $q$Dice potatoes and toss with oil and spices; roast at 425°F for 20–25 min until tender. Brown turkey thoroughly to 165°F with taco spices. Assemble with lettuce, salsa and cheese.$q$),
  ($q$Snacks$q$, 304, $q$Chocolate yogurt bowl$q$, 300, 21, '1 serving', $q$3/4 cup plain nonfat Greek yogurt
1 tbsp mini chocolate chips
1/2 banana
1/2 cup berries
1 tbsp crushed granola$q$, $q$Spoon yogurt into bowl; top with fruit, chocolate chips and granola.$q$),
  ($q$Breakfasts$q$, 305, $q$Greek yogurt protein pancakes$q$, 390, 32, '1 serving', $q$1/2 cup nonfat plain Greek yogurt
1 egg
1/3 cup flour
1/4 cup egg whites
1/2 tsp baking powder
1/2 tsp vanilla
cinnamon
1/2 cup berries
nonstick spray$q$, $q$Mix wet ingredients; fold in dry ingredients just until combined. Rest 3–5 min. Cook 4–5 small pancakes on a lightly sprayed skillet at medium-low, 2–3 min per side. Top with berries.$q$),
  ($q$Lunches$q$, 306, $q$Buffalo chicken wrap$q$, 410, 43, '1 serving', $q$4 oz cooked chicken breast
1 medium high-fiber tortilla
1 cup shredded lettuce
1 tbsp buffalo sauce
2 tbsp nonfat Greek yogurt
1 tbsp shredded cheddar$q$, $q$Mix shredded chicken with buffalo sauce. Spread yogurt on tortilla; add chicken, greens and cheese. Roll tightly; toast seam-side down if desired.$q$),
  ($q$Dinners$q$, 307, $q$Honey garlic salmon$q$, 310, 30, '1 serving', $q$5 oz raw salmon
2 1/4 tsp honey
2 1/4 tsp reduced-sodium soy sauce
1 garlic clove
1 tsp lemon juice
1/4 tsp olive oil
black pepper$q$, $q$Sear seasoned salmon in oil over medium heat, 4–5 min first side and 2–4 min second side. Reduce heat; add honey, soy, garlic and lemon. Spoon glaze over fish until it reaches 145°F. Serve with vegetables or sides listed in the menu.$q$),
  ($q$Dinners$q$, 308, $q$Salmon plate sides$q$, 200, 5, '1 serving', $q$150 g potatoes
1 cup asparagus
1 tsp olive oil
lemon
salt, pepper$q$, $q$Cut potatoes small, toss with 1/2 tsp oil and roast at 425°F for 20–25 min. Add asparagus tossed with remaining oil for final 10–12 min; finish with lemon.$q$),
  ($q$Snacks$q$, 309, $q$Strawberry cottage cheese cup$q$, 180, 20, '1 serving', $q$3/4 cup low-fat cottage cheese
1/2 cup strawberries
1 tsp honey
cinnamon$q$, $q$Combine and serve chilled.$q$),
  ($q$Breakfasts$q$, 310, $q$Egg & turkey breakfast burrito$q$, 390, 37, '1 serving', $q$1 egg
1/2 cup egg whites
2 oz cooked lean turkey
1 medium tortilla
2 tbsp salsa
1/4 cup peppers/onions$q$, $q$Sauté vegetables, scramble in egg and whites until set, then add cooked turkey. Wrap with salsa; toast lightly.$q$),
  ($q$Lunches$q$, 311, $q$Chicken Caesar pasta salad$q$, 440, 44, '1 serving', $q$4 oz cooked chicken breast
3/4 cup cooked pasta
2 cups romaine
1 tbsp Parmesan
2 tbsp Greek yogurt
lemon juice, mustard, garlic and black pepper$q$, $q$Cook pasta and cool. Whisk yogurt, lemon, a little mustard, garlic and pepper for dressing. Toss with romaine, chicken and Parmesan.$q$),
  ($q$Dinners$q$, 312, $q$Cheeseburger bowl$q$, 490, 36, '1 serving', $q$4 oz cooked 93% lean ground beef
150 g diced potatoes
1 cup lettuce
pickle slices
tomato
1/2 oz cheddar
1 tbsp Greek yogurt
1 tsp mustard
1 tsp ketchup$q$, $q$Roast diced potatoes at 425°F until tender. Brown beef to 160°F. Mix yogurt, mustard and ketchup; layer with lettuce, pickles, tomato and cheese.$q$),
  ($q$Snacks$q$, 313, $q$Apple cinnamon yogurt$q$, 210, 19, '1 serving', $q$3/4 cup nonfat Greek yogurt
1/2 apple, chopped
2 tbsp granola
cinnamon$q$, $q$Stir cinnamon into yogurt, add apple and granola.$q$),
  ($q$Breakfasts$q$, 314, $q$Protein French toast$q$, 410, 30, '1 serving', $q$2 slices whole-wheat bread
1 egg
1/3 cup egg whites
1/4 cup Greek yogurt
cinnamon
vanilla
1/2 cup berries
nonstick spray$q$, $q$Whisk egg, whites, vanilla and cinnamon. Dip bread and pan-cook over medium heat until set and golden on both sides. Top with yogurt and berries.$q$),
  ($q$Lunches$q$, 315, $q$Turkey taco leftovers$q$, 450, 35, '1 serving', $q$1 portion Loaded turkey taco bowl, prepared according to recipe$q$, $q$Reheat turkey and potatoes to 165°F and assemble with fresh cold toppings.$q$),
  ($q$Dinners$q$, 316, $q$Creamy Cajun chicken pasta$q$, 490, 43, '1 serving', $q$4 oz cooked chicken breast
3/4 cup cooked pasta
1 cup peppers/spinach
2 tbsp low-fat cream cheese
2 tbsp milk
Cajun seasoning
1 tsp olive oil$q$, $q$Cook pasta. Sauté peppers and spinach in oil; add diced cooked chicken, milk, cream cheese and Cajun seasoning. Toss until creamy and hot.$q$),
  ($q$Snacks$q$, 317, $q$Chocolate cottage cheese pudding$q$, 220, 20, '1 serving', $q$3/4 cup low-fat cottage cheese
1 tsp cocoa powder
1 tsp maple syrup
1/2 banana$q$, $q$Blend cottage cheese, cocoa and syrup smooth. Top with sliced banana.$q$),
  ($q$Breakfasts$q$, 318, $q$Eggs, grits & fruit$q$, 410, 22, '1 serving', $q$2 eggs
1/4 cup dry grits
1/2 oz cheddar
1/2 cup strawberries
salt, pepper$q$, $q$Cook grits according to package directions; stir in cheddar. Scramble or fry eggs with nonstick spray. Serve with strawberries.$q$),
  ($q$Lunches$q$, 319, $q$Salmon rice bowl$q$, 460, 35, '1 serving', $q$5 oz raw salmon
1/2 cup cooked rice
1 cup cucumber/carrot
1 tbsp Greek yogurt
1 tsp soy sauce
lemon
1/2 tsp oil$q$, $q$Cook salmon to 145°F; flake. Layer over warm rice and vegetables. Combine yogurt, soy and lemon for drizzle.$q$),
  ($q$Dinners$q$, 320, $q$Garlic shrimp & rice$q$, 430, 38, '1 serving', $q$5 oz peeled shrimp
3/4 cup cooked rice
1.5 cups mixed vegetables
2 garlic cloves
1 tsp olive oil
lemon
paprika$q$, $q$Sauté garlic in oil for 30 sec; add shrimp and cook until opaque and 145°F. Add vegetables until tender. Serve over rice with lemon.$q$),
  ($q$Snacks$q$, 321, $q$Greek yogurt berry parfait$q$, 280, 25, '1 serving', $q$1 cup plain nonfat Greek yogurt
1/2 cup berries
1/4 cup granola$q$, $q$Layer and eat immediately for crunch.$q$),
  ($q$Breakfasts$q$, 322, $q$Breakfast quesadilla$q$, 420, 30, '1 serving', $q$1 tortilla
1 egg
1/3 cup egg whites
1/2 oz cheddar
1/4 cup peppers
2 tbsp salsa$q$, $q$Scramble eggs and peppers until fully cooked. Fill tortilla with eggs and cheese; fold and toast in dry skillet until browned. Serve salsa alongside.$q$),
  ($q$Lunches$q$, 323, $q$Chicken ranch wrap$q$, 430, 43, '1 serving', $q$4 oz cooked chicken breast
1 medium tortilla
1 cup romaine
1/4 cup tomato
2 tbsp nonfat Greek yogurt
ranch seasoning
1/2 oz cheddar$q$, $q$Mix yogurt with ranch seasoning. Layer chicken, greens, tomato, sauce and cheese; wrap.$q$),
  ($q$Dinners$q$, 324, $q$BBQ chicken loaded potato$q$, 490, 45, '1 serving', $q$1 medium baked potato (about 200 g)
4 oz cooked chicken breast
2 tbsp BBQ sauce
1/2 oz cheddar
1 cup steamed broccoli$q$, $q$Bake potato at 425°F until soft (about 45–60 min). Heat shredded chicken with BBQ sauce to 165°F. Split potato and top with chicken, cheese and broccoli.$q$),
  ($q$Snacks$q$, 325, $q$Peanut butter banana yogurt$q$, 270, 23, '1 serving', $q$3/4 cup nonfat Greek yogurt
1 tbsp peanut butter
1/2 banana
cinnamon$q$, $q$Swirl peanut butter into yogurt; top with banana and cinnamon.$q$),
  ($q$Breakfasts$q$, 326, $q$Protein waffles & berries$q$, 430, 30, '1 serving', $q$1/2 cup oat flour
1 egg
1/3 cup egg whites
1/3 cup plain nonfat Greek yogurt
1/2 tsp baking powder
vanilla
1/2 cup berries$q$, $q$Whisk all ingredients except berries; cook in a sprayed waffle iron until set and lightly browned. Serve with berries.$q$),
  ($q$Lunches$q$, 327, $q$Turkey burger bowl$q$, 450, 35, '1 serving', $q$4 oz cooked 93% lean turkey patty
150 g potatoes
mixed greens
tomato
pickles
1 tbsp mustard-yogurt sauce
1 tsp oil$q$, $q$Roast potato wedges in oil at 425°F. Cook turkey patty to 165°F. Slice over greens; top with tomato, pickles and sauce.$q$),
  ($q$Dinners$q$, 328, $q$Creamy chicken & broccoli skillet$q$, 500, 49, '1 serving', $q$5 oz cooked chicken breast
1.5 cups broccoli
1/2 cup cooked rice
2 tbsp light cream cheese
1/4 cup milk
garlic
1 tsp olive oil$q$, $q$Sauté broccoli in oil until tender-crisp. Add chicken, cream cheese, milk and garlic; stir over low heat until creamy and steaming. Serve over rice.$q$),
  ($q$Snacks$q$, 329, $q$Chocolate berry yogurt$q$, 240, 25, '1 serving', $q$1 cup nonfat Greek yogurt
1 tbsp mini chocolate chips
1/2 cup berries
1 tsp honey$q$, $q$Mix and serve chilled.$q$),
  ('Add-ons', 400, $q$¾ cup nonfat Greek yogurt$q$, 100, 17, '1 serving', $q$¾ cup nonfat Greek yogurt$q$, $q$Chill and serve with cinnamon or berries.$q$),
  ('Add-ons', 401, $q$1 medium banana$q$, 105, 1, '1 serving', $q$1 medium banana$q$, $q$Slice over breakfast or eat as a snack.$q$),
  ('Add-ons', 402, $q$½ cup cooked rice$q$, 105, 2, '1 serving', $q$½ cup cooked rice$q$, $q$Reheat and serve with the lunch or dinner bowl.$q$),
  ('Add-ons', 403, $q$1 tbsp peanut butter$q$, 95, 4, '1 serving', $q$1 tbsp peanut butter$q$, $q$Spread onto toast or banana.$q$),
  ('Add-ons', 404, $q$1 slice whole-wheat toast$q$, 80, 4, '1 serving', $q$1 slice whole-wheat toast$q$, $q$Toast; serve with breakfast.$q$),
  ('Add-ons', 405, $q$½ cup low-fat cottage cheese$q$, 90, 12, '1 serving', $q$½ cup low-fat cottage cheese$q$, $q$Serve chilled with fruit or season savory.$q$),
  ('Add-ons', 406, $q$1 medium apple$q$, 95, 0, '1 serving', $q$1 medium apple$q$, $q$Wash and slice.$q$),
  ('Add-ons', 407, $q$1 oz mixed nuts$q$, 165, 6, '1 serving', $q$1 oz mixed nuts$q$, $q$Portion into a small container.$q$),
  ('Add-ons', 408, $q$½ cup dry oats$q$, 150, 5, '1 serving', $q$½ cup dry oats$q$, $q$Cook with water or milk and cinnamon.$q$),
  ('Add-ons', 409, $q$150 g roasted potatoes$q$, 115, 3, '1 serving', $q$150 g roasted potatoes$q$, $q$Toss with seasoning and roast at 425°F until soft; count any oil separately.$q$),
  ('Add-ons', 410, $q$1 tbsp olive oil$q$, 120, 0, '1 serving', $q$1 tbsp olive oil$q$, $q$Toss with vegetables or drizzle over roasted sides.$q$),
  ('Add-ons', 411, $q$¼ cup granola$q$, 130, 3, '1 serving', $q$¼ cup granola$q$, $q$Sprinkle over yogurt.$q$),
  ('Add-ons', 412, $q$1 cup 1% milk$q$, 100, 8, '1 serving', $q$1 cup 1% milk$q$, $q$Drink alongside breakfast or blend in a smoothie.$q$),
  ('Add-ons', 413, $q$½ medium avocado$q$, 120, 2, '1 serving', $q$½ medium avocado$q$, $q$Dice and add to a savory bowl.$q$),
  ('Add-ons', 414, $q$½ cup berries$q$, 35, 0, '1 serving', $q$½ cup berries$q$, $q$Wash and serve fresh or frozen.$q$),
  ('Add-ons', 415, $q$1 oz cheddar$q$, 115, 7, '1 serving', $q$1 oz cheddar$q$, $q$Add to eggs, wraps, or bowls.$q$),
  ('Add-ons', 416, $q$1 tbsp honey$q$, 64, 0, '1 serving', $q$1 tbsp honey$q$, $q$Drizzle onto yogurt or pancakes.$q$),
  ('Add-ons', 417, $q$1 large egg$q$, 70, 6, '1 serving', $q$1 large egg$q$, $q$Cook fully; serve alongside breakfast.$q$),
  ('Add-ons', 418, $q$½ cup egg whites$q$, 65, 13, '1 serving', $q$½ cup egg whites$q$, $q$Scramble until set; add to breakfast.$q$),
  ('Add-ons', 419, $q$1 cup raw carrots$q$, 45, 1, '1 serving', $q$1 cup raw carrots$q$, $q$Wash, peel and slice into sticks.$q$),
  ('Add-ons', 420, $q$½ cup steamed vegetables$q$, 25, 1, '1 serving', $q$½ cup steamed vegetables$q$, $q$Steam any non-starchy vegetables until tender.$q$),
  ('Add-ons', 421, $q$1 oz almonds$q$, 165, 6, '1 serving', $q$1 oz almonds$q$, $q$Portion into a small container.$q$),
  ('Add-ons', 422, $q$½ oz walnuts$q$, 105, 2, '1 serving', $q$½ oz walnuts$q$, $q$Portion into a small container.$q$);

insert into recipes (category, sort_order, title, calories, protein, servings, ingredients, directions)
select h.category, h.sort_order, h.title, h.calories, h.protein, h.servings, h.ingredients, h.directions
from hpw_recipes h
where not exists (select 1 from recipes r where lower(r.title) = lower(h.title) and r.edition is null);

insert into meal_plans (plan_key, title, description, is_library, calories, protein_min, protein_max, audience, editions, sort_order) values
  ('hpw-1600', $q$The High-Protein Weeks: 1,600 calories$q$, $q$From The High-Protein Weeks. Breakfast, lunch, dinner and a sweet snack every day, about 1,600 calories and 120-141g protein.$q$, true, 1600, 120, 141, 'her', array['women','together'], 10),
  ('hpw-1800', $q$The High-Protein Weeks: 1,800 calories$q$, $q$From The High-Protein Weeks. Breakfast, lunch, dinner and a sweet snack every day, about 1,800 calories and 126-145g protein.$q$, true, 1800, 126, 145, 'her', array['women','together'], 11),
  ('hpw-1900', $q$The High-Protein Weeks: 1,900 calories$q$, $q$From The High-Protein Weeks. Breakfast, lunch, dinner and a sweet snack every day, about 1,900 calories and 147-163g protein.$q$, true, 1900, 147, 163, 'her', array['women','together'], 12),
  ('hpw-2000', $q$The High-Protein Weeks: 2,000 calories$q$, $q$From The High-Protein Weeks. Breakfast, lunch, dinner and a sweet snack every day, about 2,000 calories and 132-182g protein.$q$, true, 2000, 132, 182, 'her', array['women','together'], 13),
  ('hpw-2200', $q$The High-Protein Weeks: 2,200 calories$q$, $q$From The High-Protein Weeks. Breakfast, lunch, dinner and a sweet snack every day, about 2,200 calories and 142-185g protein.$q$, true, 2200, 142, 185, 'her', array['women','together'], 14),
  ('hpw-2400', $q$The High-Protein Weeks: 2,400 calories$q$, $q$From The High-Protein Weeks. Breakfast, lunch, dinner and a sweet snack every day, about 2,400 calories and 148-179g protein.$q$, true, 2400, 148, 179, 'her', array['women','together'], 15)
on conflict (plan_key) do update set
  title = excluded.title, description = excluded.description, is_library = true,
  calories = excluded.calories, protein_min = excluded.protein_min, protein_max = excluded.protein_max,
  audience = excluded.audience, editions = excluded.editions, sort_order = excluded.sort_order;

delete from meal_plan_items where plan_id in (select id from meal_plans where plan_key like 'hpw-%');

drop table if exists hpw_items;
create temporary table hpw_items (plan_key text, day_number int, meal text, title text, sort_order int);
insert into hpw_items values
  ('hpw-1600', 1, 'Breakfast', $q$Cheesy eggs & toast$q$, 0),
  ('hpw-1600', 1, 'Lunch', $q$Garlic chicken rice bowl$q$, 1),
  ('hpw-1600', 1, 'Dinner', $q$Loaded turkey taco bowl$q$, 2),
  ('hpw-1600', 1, 'Snack', $q$Chocolate yogurt bowl$q$, 3),
  ('hpw-1600', 1, 'Snack', $q$1 medium apple$q$, 4),
  ('hpw-1600', 2, 'Breakfast', $q$Greek yogurt protein pancakes$q$, 0),
  ('hpw-1600', 2, 'Lunch', $q$Buffalo chicken wrap$q$, 1),
  ('hpw-1600', 2, 'Dinner', $q$Honey garlic salmon$q$, 2),
  ('hpw-1600', 2, 'Dinner', $q$Salmon plate sides$q$, 3),
  ('hpw-1600', 2, 'Snack', $q$Strawberry cottage cheese cup$q$, 4),
  ('hpw-1600', 2, 'Snack', $q$½ cup berries$q$, 5),
  ('hpw-1600', 3, 'Breakfast', $q$Egg & turkey breakfast burrito$q$, 0),
  ('hpw-1600', 3, 'Lunch', $q$Chicken Caesar pasta salad$q$, 1),
  ('hpw-1600', 3, 'Dinner', $q$Cheeseburger bowl$q$, 2),
  ('hpw-1600', 3, 'Snack', $q$Apple cinnamon yogurt$q$, 3),
  ('hpw-1600', 3, 'Snack', $q$1 cup raw carrots$q$, 4),
  ('hpw-1600', 4, 'Breakfast', $q$Protein French toast$q$, 0),
  ('hpw-1600', 4, 'Lunch', $q$Turkey taco leftovers$q$, 1),
  ('hpw-1600', 4, 'Dinner', $q$Creamy Cajun chicken pasta$q$, 2),
  ('hpw-1600', 4, 'Dinner', $q$½ cup steamed vegetables$q$, 3),
  ('hpw-1600', 4, 'Snack', $q$Chocolate cottage cheese pudding$q$, 4),
  ('hpw-1600', 5, 'Breakfast', $q$Eggs, grits & fruit$q$, 0),
  ('hpw-1600', 5, 'Lunch', $q$Salmon rice bowl$q$, 1),
  ('hpw-1600', 5, 'Dinner', $q$Garlic shrimp & rice$q$, 2),
  ('hpw-1600', 5, 'Snack', $q$Greek yogurt berry parfait$q$, 3),
  ('hpw-1600', 6, 'Breakfast', $q$Breakfast quesadilla$q$, 0),
  ('hpw-1600', 6, 'Lunch', $q$Chicken ranch wrap$q$, 1),
  ('hpw-1600', 6, 'Dinner', $q$BBQ chicken loaded potato$q$, 2),
  ('hpw-1600', 6, 'Snack', $q$Peanut butter banana yogurt$q$, 3),
  ('hpw-1600', 7, 'Breakfast', $q$Protein waffles & berries$q$, 0),
  ('hpw-1600', 7, 'Lunch', $q$Turkey burger bowl$q$, 1),
  ('hpw-1600', 7, 'Dinner', $q$Creamy chicken & broccoli skillet$q$, 2),
  ('hpw-1600', 7, 'Snack', $q$Chocolate berry yogurt$q$, 3),
  ('hpw-1800', 1, 'Breakfast', $q$Cheesy eggs & toast$q$, 0),
  ('hpw-1800', 1, 'Lunch', $q$Garlic chicken rice bowl$q$, 1),
  ('hpw-1800', 1, 'Dinner', $q$Loaded turkey taco bowl$q$, 2),
  ('hpw-1800', 1, 'Snack', $q$Chocolate yogurt bowl$q$, 3),
  ('hpw-1800', 1, 'Snack', $q$1 medium banana$q$, 4),
  ('hpw-1800', 1, 'Snack', $q$1 tbsp peanut butter$q$, 5),
  ('hpw-1800', 1, 'Snack', $q$1 medium apple$q$, 6),
  ('hpw-1800', 2, 'Breakfast', $q$Greek yogurt protein pancakes$q$, 0),
  ('hpw-1800', 2, 'Breakfast', $q$1 slice whole-wheat toast$q$, 1),
  ('hpw-1800', 2, 'Breakfast', $q$1 tbsp peanut butter$q$, 2),
  ('hpw-1800', 2, 'Breakfast', $q$1 medium banana$q$, 3),
  ('hpw-1800', 2, 'Lunch', $q$Buffalo chicken wrap$q$, 4),
  ('hpw-1800', 2, 'Dinner', $q$Honey garlic salmon$q$, 5),
  ('hpw-1800', 2, 'Dinner', $q$Salmon plate sides$q$, 6),
  ('hpw-1800', 2, 'Snack', $q$Strawberry cottage cheese cup$q$, 7),
  ('hpw-1800', 2, 'Snack', $q$½ cup berries$q$, 8),
  ('hpw-1800', 3, 'Breakfast', $q$Egg & turkey breakfast burrito$q$, 0),
  ('hpw-1800', 3, 'Lunch', $q$Chicken Caesar pasta salad$q$, 1),
  ('hpw-1800', 3, 'Dinner', $q$Cheeseburger bowl$q$, 2),
  ('hpw-1800', 3, 'Snack', $q$Apple cinnamon yogurt$q$, 3),
  ('hpw-1800', 3, 'Snack', $q$1 medium banana$q$, 4),
  ('hpw-1800', 3, 'Snack', $q$1 oz mixed nuts$q$, 5),
  ('hpw-1800', 4, 'Breakfast', $q$Protein French toast$q$, 0),
  ('hpw-1800', 4, 'Breakfast', $q$1 slice whole-wheat toast$q$, 1),
  ('hpw-1800', 4, 'Breakfast', $q$1 tbsp peanut butter$q$, 2),
  ('hpw-1800', 4, 'Lunch', $q$Turkey taco leftovers$q$, 3),
  ('hpw-1800', 4, 'Dinner', $q$Creamy Cajun chicken pasta$q$, 4),
  ('hpw-1800', 4, 'Snack', $q$Chocolate cottage cheese pudding$q$, 5),
  ('hpw-1800', 5, 'Breakfast', $q$Eggs, grits & fruit$q$, 0),
  ('hpw-1800', 5, 'Lunch', $q$Salmon rice bowl$q$, 1),
  ('hpw-1800', 5, 'Dinner', $q$Garlic shrimp & rice$q$, 2),
  ('hpw-1800', 5, 'Snack', $q$Greek yogurt berry parfait$q$, 3),
  ('hpw-1800', 5, 'Snack', $q$1 oz almonds$q$, 4),
  ('hpw-1800', 5, 'Snack', $q$½ cup berries$q$, 5),
  ('hpw-1800', 6, 'Breakfast', $q$Breakfast quesadilla$q$, 0),
  ('hpw-1800', 6, 'Lunch', $q$Chicken ranch wrap$q$, 1),
  ('hpw-1800', 6, 'Lunch', $q$½ cup cooked rice$q$, 2),
  ('hpw-1800', 6, 'Dinner', $q$BBQ chicken loaded potato$q$, 3),
  ('hpw-1800', 6, 'Snack', $q$Peanut butter banana yogurt$q$, 4),
  ('hpw-1800', 6, 'Snack', $q$½ oz walnuts$q$, 5),
  ('hpw-1800', 7, 'Breakfast', $q$Protein waffles & berries$q$, 0),
  ('hpw-1800', 7, 'Lunch', $q$Turkey burger bowl$q$, 1),
  ('hpw-1800', 7, 'Dinner', $q$Creamy chicken & broccoli skillet$q$, 2),
  ('hpw-1800', 7, 'Snack', $q$Chocolate berry yogurt$q$, 3),
  ('hpw-1800', 7, 'Snack', $q$1 tbsp peanut butter$q$, 4),
  ('hpw-1800', 7, 'Snack', $q$1 medium banana$q$, 5),
  ('hpw-1900', 1, 'Breakfast', $q$Cheesy eggs & toast$q$, 0),
  ('hpw-1900', 1, 'Breakfast', $q$1 large egg$q$, 1),
  ('hpw-1900', 1, 'Lunch', $q$Garlic chicken rice bowl$q$, 2),
  ('hpw-1900', 1, 'Lunch', $q$1 oz cheddar$q$, 3),
  ('hpw-1900', 1, 'Dinner', $q$Loaded turkey taco bowl$q$, 4),
  ('hpw-1900', 1, 'Dinner', $q$150 g roasted potatoes$q$, 5),
  ('hpw-1900', 1, 'Snack', $q$Chocolate yogurt bowl$q$, 6),
  ('hpw-1900', 1, 'Snack', $q$¾ cup nonfat Greek yogurt$q$, 7),
  ('hpw-1900', 2, 'Breakfast', $q$Greek yogurt protein pancakes$q$, 0),
  ('hpw-1900', 2, 'Breakfast', $q$1 cup 1% milk$q$, 1),
  ('hpw-1900', 2, 'Lunch', $q$Buffalo chicken wrap$q$, 2),
  ('hpw-1900', 2, 'Dinner', $q$Honey garlic salmon$q$, 3),
  ('hpw-1900', 2, 'Dinner', $q$Salmon plate sides$q$, 4),
  ('hpw-1900', 2, 'Dinner', $q$150 g roasted potatoes$q$, 5),
  ('hpw-1900', 2, 'Snack', $q$Strawberry cottage cheese cup$q$, 6),
  ('hpw-1900', 2, 'Snack', $q$¾ cup nonfat Greek yogurt$q$, 7),
  ('hpw-1900', 2, 'Snack', $q$1 medium apple$q$, 8),
  ('hpw-1900', 3, 'Breakfast', $q$Egg & turkey breakfast burrito$q$, 0),
  ('hpw-1900', 3, 'Breakfast', $q$1 slice whole-wheat toast$q$, 1),
  ('hpw-1900', 3, 'Breakfast', $q$½ cup egg whites$q$, 2),
  ('hpw-1900', 3, 'Lunch', $q$Chicken Caesar pasta salad$q$, 3),
  ('hpw-1900', 3, 'Dinner', $q$Cheeseburger bowl$q$, 4),
  ('hpw-1900', 3, 'Snack', $q$Apple cinnamon yogurt$q$, 5),
  ('hpw-1900', 3, 'Snack', $q$¼ cup granola$q$, 6),
  ('hpw-1900', 3, 'Snack', $q$1 tbsp peanut butter$q$, 7),
  ('hpw-1900', 4, 'Breakfast', $q$Protein French toast$q$, 0),
  ('hpw-1900', 4, 'Breakfast', $q$½ cup dry oats$q$, 1),
  ('hpw-1900', 4, 'Breakfast', $q$½ cup egg whites$q$, 2),
  ('hpw-1900', 4, 'Lunch', $q$Turkey taco leftovers$q$, 3),
  ('hpw-1900', 4, 'Dinner', $q$Creamy Cajun chicken pasta$q$, 4),
  ('hpw-1900', 4, 'Dinner', $q$150 g roasted potatoes$q$, 5),
  ('hpw-1900', 4, 'Snack', $q$Chocolate cottage cheese pudding$q$, 6),
  ('hpw-1900', 5, 'Breakfast', $q$Eggs, grits & fruit$q$, 0),
  ('hpw-1900', 5, 'Breakfast', $q$½ cup dry oats$q$, 1),
  ('hpw-1900', 5, 'Breakfast', $q$1 large egg$q$, 2),
  ('hpw-1900', 5, 'Lunch', $q$Salmon rice bowl$q$, 3),
  ('hpw-1900', 5, 'Dinner', $q$Garlic shrimp & rice$q$, 4),
  ('hpw-1900', 5, 'Snack', $q$Greek yogurt berry parfait$q$, 5),
  ('hpw-1900', 5, 'Snack', $q$¾ cup nonfat Greek yogurt$q$, 6),
  ('hpw-1900', 6, 'Breakfast', $q$Breakfast quesadilla$q$, 0),
  ('hpw-1900', 6, 'Breakfast', $q$½ cup berries$q$, 1),
  ('hpw-1900', 6, 'Lunch', $q$Chicken ranch wrap$q$, 2),
  ('hpw-1900', 6, 'Dinner', $q$BBQ chicken loaded potato$q$, 3),
  ('hpw-1900', 6, 'Snack', $q$Peanut butter banana yogurt$q$, 4),
  ('hpw-1900', 6, 'Snack', $q$½ cup low-fat cottage cheese$q$, 5),
  ('hpw-1900', 6, 'Snack', $q$1 oz mixed nuts$q$, 6),
  ('hpw-1900', 7, 'Breakfast', $q$Protein waffles & berries$q$, 0),
  ('hpw-1900', 7, 'Breakfast', $q$½ cup dry oats$q$, 1),
  ('hpw-1900', 7, 'Lunch', $q$Turkey burger bowl$q$, 2),
  ('hpw-1900', 7, 'Dinner', $q$Creamy chicken & broccoli skillet$q$, 3),
  ('hpw-1900', 7, 'Snack', $q$Chocolate berry yogurt$q$, 4),
  ('hpw-1900', 7, 'Snack', $q$¼ cup granola$q$, 5),
  ('hpw-2000', 1, 'Breakfast', $q$Cheesy eggs & toast$q$, 0),
  ('hpw-2000', 1, 'Breakfast', $q$1 slice whole-wheat toast$q$, 1),
  ('hpw-2000', 1, 'Breakfast', $q$½ cup egg whites$q$, 2),
  ('hpw-2000', 1, 'Lunch', $q$Garlic chicken rice bowl$q$, 3),
  ('hpw-2000', 1, 'Dinner', $q$Loaded turkey taco bowl$q$, 4),
  ('hpw-2000', 1, 'Snack', $q$Chocolate yogurt bowl$q$, 5),
  ('hpw-2000', 1, 'Snack', $q$¾ cup nonfat Greek yogurt$q$, 6),
  ('hpw-2000', 1, 'Snack', $q$1 oz mixed nuts$q$, 7),
  ('hpw-2000', 1, 'Snack', $q$½ cup low-fat cottage cheese$q$, 8),
  ('hpw-2000', 2, 'Breakfast', $q$Greek yogurt protein pancakes$q$, 0),
  ('hpw-2000', 2, 'Breakfast', $q$1 cup 1% milk$q$, 1),
  ('hpw-2000', 2, 'Breakfast', $q$½ cup egg whites$q$, 2),
  ('hpw-2000', 2, 'Lunch', $q$Buffalo chicken wrap$q$, 3),
  ('hpw-2000', 2, 'Lunch', $q$1 oz cheddar$q$, 4),
  ('hpw-2000', 2, 'Dinner', $q$Honey garlic salmon$q$, 5),
  ('hpw-2000', 2, 'Dinner', $q$Salmon plate sides$q$, 6),
  ('hpw-2000', 2, 'Snack', $q$Strawberry cottage cheese cup$q$, 7),
  ('hpw-2000', 2, 'Snack', $q$¼ cup granola$q$, 8),
  ('hpw-2000', 2, 'Snack', $q$¾ cup nonfat Greek yogurt$q$, 9),
  ('hpw-2000', 3, 'Breakfast', $q$Egg & turkey breakfast burrito$q$, 0),
  ('hpw-2000', 3, 'Breakfast', $q$½ cup dry oats$q$, 1),
  ('hpw-2000', 3, 'Lunch', $q$Chicken Caesar pasta salad$q$, 2),
  ('hpw-2000', 3, 'Lunch', $q$½ cup cooked rice$q$, 3),
  ('hpw-2000', 3, 'Dinner', $q$Cheeseburger bowl$q$, 4),
  ('hpw-2000', 3, 'Dinner', $q$150 g roasted potatoes$q$, 5),
  ('hpw-2000', 3, 'Snack', $q$Apple cinnamon yogurt$q$, 6),
  ('hpw-2000', 3, 'Snack', $q$¾ cup nonfat Greek yogurt$q$, 7),
  ('hpw-2000', 4, 'Breakfast', $q$Protein French toast$q$, 0),
  ('hpw-2000', 4, 'Breakfast', $q$1 large egg$q$, 1),
  ('hpw-2000', 4, 'Lunch', $q$Turkey taco leftovers$q$, 2),
  ('hpw-2000', 4, 'Dinner', $q$Creamy Cajun chicken pasta$q$, 3),
  ('hpw-2000', 4, 'Snack', $q$Chocolate cottage cheese pudding$q$, 4),
  ('hpw-2000', 4, 'Snack', $q$¾ cup nonfat Greek yogurt$q$, 5),
  ('hpw-2000', 4, 'Snack', $q$1 medium apple$q$, 6),
  ('hpw-2000', 4, 'Snack', $q$1 oz mixed nuts$q$, 7),
  ('hpw-2000', 5, 'Breakfast', $q$Eggs, grits & fruit$q$, 0),
  ('hpw-2000', 5, 'Breakfast', $q$1 medium banana$q$, 1),
  ('hpw-2000', 5, 'Breakfast', $q$½ cup dry oats$q$, 2),
  ('hpw-2000', 5, 'Lunch', $q$Salmon rice bowl$q$, 3),
  ('hpw-2000', 5, 'Dinner', $q$Garlic shrimp & rice$q$, 4),
  ('hpw-2000', 5, 'Snack', $q$Greek yogurt berry parfait$q$, 5),
  ('hpw-2000', 5, 'Snack', $q$1 oz mixed nuts$q$, 6),
  ('hpw-2000', 6, 'Breakfast', $q$Breakfast quesadilla$q$, 0),
  ('hpw-2000', 6, 'Breakfast', $q$1 slice whole-wheat toast$q$, 1),
  ('hpw-2000', 6, 'Breakfast', $q$1 large egg$q$, 2),
  ('hpw-2000', 6, 'Breakfast', $q$1 cup 1% milk$q$, 3),
  ('hpw-2000', 6, 'Breakfast', $q$½ cup berries$q$, 4),
  ('hpw-2000', 6, 'Lunch', $q$Chicken ranch wrap$q$, 5),
  ('hpw-2000', 6, 'Lunch', $q$½ cup cooked rice$q$, 6),
  ('hpw-2000', 6, 'Dinner', $q$BBQ chicken loaded potato$q$, 7),
  ('hpw-2000', 6, 'Snack', $q$Peanut butter banana yogurt$q$, 8),
  ('hpw-2000', 7, 'Breakfast', $q$Protein waffles & berries$q$, 0),
  ('hpw-2000', 7, 'Breakfast', $q$½ cup dry oats$q$, 1),
  ('hpw-2000', 7, 'Breakfast', $q$1 cup 1% milk$q$, 2),
  ('hpw-2000', 7, 'Lunch', $q$Turkey burger bowl$q$, 3),
  ('hpw-2000', 7, 'Dinner', $q$Creamy chicken & broccoli skillet$q$, 4),
  ('hpw-2000', 7, 'Snack', $q$Chocolate berry yogurt$q$, 5),
  ('hpw-2000', 7, 'Snack', $q$¼ cup granola$q$, 6),
  ('hpw-2200', 1, 'Breakfast', $q$Cheesy eggs & toast$q$, 0),
  ('hpw-2200', 1, 'Breakfast', $q$½ cup dry oats$q$, 1),
  ('hpw-2200', 1, 'Breakfast', $q$½ cup egg whites$q$, 2),
  ('hpw-2200', 1, 'Lunch', $q$Garlic chicken rice bowl$q$, 3),
  ('hpw-2200', 1, 'Lunch', $q$½ cup cooked rice$q$, 4),
  ('hpw-2200', 1, 'Dinner', $q$Loaded turkey taco bowl$q$, 5),
  ('hpw-2200', 1, 'Dinner', $q$150 g roasted potatoes$q$, 6),
  ('hpw-2200', 1, 'Snack', $q$Chocolate yogurt bowl$q$, 7),
  ('hpw-2200', 1, 'Snack', $q$1 oz mixed nuts$q$, 8),
  ('hpw-2200', 1, 'Snack', $q$¾ cup nonfat Greek yogurt$q$, 9),
  ('hpw-2200', 2, 'Breakfast', $q$Greek yogurt protein pancakes$q$, 0),
  ('hpw-2200', 2, 'Breakfast', $q$½ cup egg whites$q$, 1),
  ('hpw-2200', 2, 'Breakfast', $q$½ cup dry oats$q$, 2),
  ('hpw-2200', 2, 'Lunch', $q$Buffalo chicken wrap$q$, 3),
  ('hpw-2200', 2, 'Lunch', $q$1 oz cheddar$q$, 4),
  ('hpw-2200', 2, 'Dinner', $q$Honey garlic salmon$q$, 5),
  ('hpw-2200', 2, 'Dinner', $q$Salmon plate sides$q$, 6),
  ('hpw-2200', 2, 'Dinner', $q$150 g roasted potatoes$q$, 7),
  ('hpw-2200', 2, 'Snack', $q$Strawberry cottage cheese cup$q$, 8),
  ('hpw-2200', 2, 'Snack', $q$¾ cup nonfat Greek yogurt$q$, 9),
  ('hpw-2200', 2, 'Snack', $q$1 oz mixed nuts$q$, 10),
  ('hpw-2200', 3, 'Breakfast', $q$Egg & turkey breakfast burrito$q$, 0),
  ('hpw-2200', 3, 'Breakfast', $q$½ cup berries$q$, 1),
  ('hpw-2200', 3, 'Breakfast', $q$1 medium banana$q$, 2),
  ('hpw-2200', 3, 'Breakfast', $q$1 large egg$q$, 3),
  ('hpw-2200', 3, 'Breakfast', $q$1 cup 1% milk$q$, 4),
  ('hpw-2200', 3, 'Breakfast', $q$1 slice whole-wheat toast$q$, 5),
  ('hpw-2200', 3, 'Lunch', $q$Chicken Caesar pasta salad$q$, 6),
  ('hpw-2200', 3, 'Dinner', $q$Cheeseburger bowl$q$, 7),
  ('hpw-2200', 3, 'Snack', $q$Apple cinnamon yogurt$q$, 8),
  ('hpw-2200', 3, 'Snack', $q$1 tbsp peanut butter$q$, 9),
  ('hpw-2200', 3, 'Snack', $q$1 medium apple$q$, 10),
  ('hpw-2200', 3, 'Snack', $q$½ cup low-fat cottage cheese$q$, 11),
  ('hpw-2200', 4, 'Breakfast', $q$Protein French toast$q$, 0),
  ('hpw-2200', 4, 'Breakfast', $q$1 slice whole-wheat toast$q$, 1),
  ('hpw-2200', 4, 'Breakfast', $q$1 large egg$q$, 2),
  ('hpw-2200', 4, 'Breakfast', $q$½ cup dry oats$q$, 3),
  ('hpw-2200', 4, 'Lunch', $q$Turkey taco leftovers$q$, 4),
  ('hpw-2200', 4, 'Lunch', $q$½ cup cooked rice$q$, 5),
  ('hpw-2200', 4, 'Dinner', $q$Creamy Cajun chicken pasta$q$, 6),
  ('hpw-2200', 4, 'Snack', $q$Chocolate cottage cheese pudding$q$, 7),
  ('hpw-2200', 4, 'Snack', $q$¼ cup granola$q$, 8),
  ('hpw-2200', 4, 'Snack', $q$1 medium apple$q$, 9),
  ('hpw-2200', 5, 'Breakfast', $q$Eggs, grits & fruit$q$, 0),
  ('hpw-2200', 5, 'Breakfast', $q$1 large egg$q$, 1),
  ('hpw-2200', 5, 'Breakfast', $q$½ cup dry oats$q$, 2),
  ('hpw-2200', 5, 'Breakfast', $q$1 slice whole-wheat toast$q$, 3),
  ('hpw-2200', 5, 'Lunch', $q$Salmon rice bowl$q$, 4),
  ('hpw-2200', 5, 'Dinner', $q$Garlic shrimp & rice$q$, 5),
  ('hpw-2200', 5, 'Snack', $q$Greek yogurt berry parfait$q$, 6),
  ('hpw-2200', 5, 'Snack', $q$¼ cup granola$q$, 7),
  ('hpw-2200', 5, 'Snack', $q$1 medium apple$q$, 8),
  ('hpw-2200', 5, 'Snack', $q$1 tbsp peanut butter$q$, 9),
  ('hpw-2200', 6, 'Breakfast', $q$Breakfast quesadilla$q$, 0),
  ('hpw-2200', 6, 'Breakfast', $q$1 large egg$q$, 1),
  ('hpw-2200', 6, 'Breakfast', $q$½ cup dry oats$q$, 2),
  ('hpw-2200', 6, 'Breakfast', $q$1 slice whole-wheat toast$q$, 3),
  ('hpw-2200', 6, 'Breakfast', $q$½ cup egg whites$q$, 4),
  ('hpw-2200', 6, 'Lunch', $q$Chicken ranch wrap$q$, 5),
  ('hpw-2200', 6, 'Lunch', $q$½ medium avocado$q$, 6),
  ('hpw-2200', 6, 'Lunch', $q$½ cup cooked rice$q$, 7),
  ('hpw-2200', 6, 'Dinner', $q$BBQ chicken loaded potato$q$, 8),
  ('hpw-2200', 6, 'Snack', $q$Peanut butter banana yogurt$q$, 9),
  ('hpw-2200', 7, 'Breakfast', $q$Protein waffles & berries$q$, 0),
  ('hpw-2200', 7, 'Breakfast', $q$½ cup egg whites$q$, 1),
  ('hpw-2200', 7, 'Breakfast', $q$1 medium banana$q$, 2),
  ('hpw-2200', 7, 'Breakfast', $q$1 cup 1% milk$q$, 3),
  ('hpw-2200', 7, 'Lunch', $q$Turkey burger bowl$q$, 4),
  ('hpw-2200', 7, 'Lunch', $q$1 oz cheddar$q$, 5),
  ('hpw-2200', 7, 'Dinner', $q$Creamy chicken & broccoli skillet$q$, 6),
  ('hpw-2200', 7, 'Snack', $q$Chocolate berry yogurt$q$, 7),
  ('hpw-2200', 7, 'Snack', $q$1 medium apple$q$, 8),
  ('hpw-2200', 7, 'Snack', $q$¾ cup nonfat Greek yogurt$q$, 9),
  ('hpw-2400', 1, 'Breakfast', $q$Cheesy eggs & toast$q$, 0),
  ('hpw-2400', 1, 'Breakfast', $q$½ cup dry oats$q$, 1),
  ('hpw-2400', 1, 'Breakfast', $q$1 cup 1% milk$q$, 2),
  ('hpw-2400', 1, 'Lunch', $q$Garlic chicken rice bowl$q$, 3),
  ('hpw-2400', 1, 'Lunch', $q$½ medium avocado$q$, 4),
  ('hpw-2400', 1, 'Dinner', $q$Loaded turkey taco bowl$q$, 5),
  ('hpw-2400', 1, 'Dinner', $q$1 tbsp olive oil$q$, 6),
  ('hpw-2400', 1, 'Dinner', $q$150 g roasted potatoes$q$, 7),
  ('hpw-2400', 1, 'Snack', $q$Chocolate yogurt bowl$q$, 8),
  ('hpw-2400', 1, 'Snack', $q$¼ cup granola$q$, 9),
  ('hpw-2400', 1, 'Snack', $q$1 oz mixed nuts$q$, 10),
  ('hpw-2400', 2, 'Breakfast', $q$Greek yogurt protein pancakes$q$, 0),
  ('hpw-2400', 2, 'Breakfast', $q$1 cup 1% milk$q$, 1),
  ('hpw-2400', 2, 'Breakfast', $q$1 large egg$q$, 2),
  ('hpw-2400', 2, 'Lunch', $q$Buffalo chicken wrap$q$, 3),
  ('hpw-2400', 2, 'Lunch', $q$½ medium avocado$q$, 4),
  ('hpw-2400', 2, 'Dinner', $q$Honey garlic salmon$q$, 5),
  ('hpw-2400', 2, 'Dinner', $q$Salmon plate sides$q$, 6),
  ('hpw-2400', 2, 'Dinner', $q$1 tbsp olive oil$q$, 7),
  ('hpw-2400', 2, 'Dinner', $q$150 g roasted potatoes$q$, 8),
  ('hpw-2400', 2, 'Snack', $q$Strawberry cottage cheese cup$q$, 9),
  ('hpw-2400', 2, 'Snack', $q$½ cup low-fat cottage cheese$q$, 10),
  ('hpw-2400', 2, 'Snack', $q$1 oz mixed nuts$q$, 11),
  ('hpw-2400', 2, 'Snack', $q$¼ cup granola$q$, 12),
  ('hpw-2400', 3, 'Breakfast', $q$Egg & turkey breakfast burrito$q$, 0),
  ('hpw-2400', 3, 'Breakfast', $q$1 large egg$q$, 1),
  ('hpw-2400', 3, 'Breakfast', $q$½ cup dry oats$q$, 2),
  ('hpw-2400', 3, 'Breakfast', $q$1 slice whole-wheat toast$q$, 3),
  ('hpw-2400', 3, 'Breakfast', $q$1 medium banana$q$, 4),
  ('hpw-2400', 3, 'Lunch', $q$Chicken Caesar pasta salad$q$, 5),
  ('hpw-2400', 3, 'Dinner', $q$Cheeseburger bowl$q$, 6),
  ('hpw-2400', 3, 'Dinner', $q$150 g roasted potatoes$q$, 7),
  ('hpw-2400', 3, 'Snack', $q$Apple cinnamon yogurt$q$, 8),
  ('hpw-2400', 3, 'Snack', $q$1 oz mixed nuts$q$, 9),
  ('hpw-2400', 3, 'Snack', $q$1 medium apple$q$, 10),
  ('hpw-2400', 3, 'Snack', $q$½ cup low-fat cottage cheese$q$, 11),
  ('hpw-2400', 4, 'Breakfast', $q$Protein French toast$q$, 0),
  ('hpw-2400', 4, 'Breakfast', $q$½ cup dry oats$q$, 1),
  ('hpw-2400', 4, 'Breakfast', $q$1 medium banana$q$, 2),
  ('hpw-2400', 4, 'Lunch', $q$Turkey taco leftovers$q$, 3),
  ('hpw-2400', 4, 'Lunch', $q$½ medium avocado$q$, 4),
  ('hpw-2400', 4, 'Lunch', $q$½ cup cooked rice$q$, 5),
  ('hpw-2400', 4, 'Lunch', $q$1 oz cheddar$q$, 6),
  ('hpw-2400', 4, 'Dinner', $q$Creamy Cajun chicken pasta$q$, 7),
  ('hpw-2400', 4, 'Dinner', $q$150 g roasted potatoes$q$, 8),
  ('hpw-2400', 4, 'Dinner', $q$1 tbsp olive oil$q$, 9),
  ('hpw-2400', 4, 'Snack', $q$Chocolate cottage cheese pudding$q$, 10),
  ('hpw-2400', 5, 'Breakfast', $q$Eggs, grits & fruit$q$, 0),
  ('hpw-2400', 5, 'Breakfast', $q$1 medium banana$q$, 1),
  ('hpw-2400', 5, 'Breakfast', $q$1 cup 1% milk$q$, 2),
  ('hpw-2400', 5, 'Lunch', $q$Salmon rice bowl$q$, 3),
  ('hpw-2400', 5, 'Lunch', $q$1 oz cheddar$q$, 4),
  ('hpw-2400', 5, 'Lunch', $q$½ cup cooked rice$q$, 5),
  ('hpw-2400', 5, 'Dinner', $q$Garlic shrimp & rice$q$, 6),
  ('hpw-2400', 5, 'Snack', $q$Greek yogurt berry parfait$q$, 7),
  ('hpw-2400', 5, 'Snack', $q$1 oz mixed nuts$q$, 8),
  ('hpw-2400', 5, 'Snack', $q$¾ cup nonfat Greek yogurt$q$, 9),
  ('hpw-2400', 5, 'Snack', $q$¼ cup granola$q$, 10),
  ('hpw-2400', 6, 'Breakfast', $q$Breakfast quesadilla$q$, 0),
  ('hpw-2400', 6, 'Breakfast', $q$½ cup dry oats$q$, 1),
  ('hpw-2400', 6, 'Breakfast', $q$½ cup egg whites$q$, 2),
  ('hpw-2400', 6, 'Breakfast', $q$½ cup berries$q$, 3),
  ('hpw-2400', 6, 'Breakfast', $q$1 medium banana$q$, 4),
  ('hpw-2400', 6, 'Breakfast', $q$1 slice whole-wheat toast$q$, 5),
  ('hpw-2400', 6, 'Breakfast', $q$1 large egg$q$, 6),
  ('hpw-2400', 6, 'Lunch', $q$Chicken ranch wrap$q$, 7),
  ('hpw-2400', 6, 'Lunch', $q$½ medium avocado$q$, 8),
  ('hpw-2400', 6, 'Dinner', $q$BBQ chicken loaded potato$q$, 9),
  ('hpw-2400', 6, 'Snack', $q$Peanut butter banana yogurt$q$, 10),
  ('hpw-2400', 6, 'Snack', $q$1 oz mixed nuts$q$, 11),
  ('hpw-2400', 7, 'Breakfast', $q$Protein waffles & berries$q$, 0),
  ('hpw-2400', 7, 'Breakfast', $q$½ cup dry oats$q$, 1),
  ('hpw-2400', 7, 'Lunch', $q$Turkey burger bowl$q$, 2),
  ('hpw-2400', 7, 'Lunch', $q$½ medium avocado$q$, 3),
  ('hpw-2400', 7, 'Lunch', $q$1 oz cheddar$q$, 4),
  ('hpw-2400', 7, 'Dinner', $q$Creamy chicken & broccoli skillet$q$, 5),
  ('hpw-2400', 7, 'Snack', $q$Chocolate berry yogurt$q$, 6),
  ('hpw-2400', 7, 'Snack', $q$¾ cup nonfat Greek yogurt$q$, 7),
  ('hpw-2400', 7, 'Snack', $q$1 oz mixed nuts$q$, 8),
  ('hpw-2400', 7, 'Snack', $q$¼ cup granola$q$, 9);

insert into meal_plan_items (plan_id, day_number, meal, recipe_id, servings, sort_order)
select p.id, i.day_number, i.meal, r.id, 1, i.sort_order
from hpw_items i
join meal_plans p on p.plan_key = i.plan_key
join lateral (select id from recipes where lower(title) = lower(i.title) and edition is null order by id limit 1) r on true;

-- Should come back with no rows
select distinct i.title as missing_recipe from hpw_items i
where not exists (select 1 from recipes r where lower(r.title) = lower(i.title) and r.edition is null);
