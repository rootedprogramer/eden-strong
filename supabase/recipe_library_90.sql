-- Eden Strong High-Protein Recipe Library, Volume 1: 90 recipes for the recipe book.
-- Calories and protein are per serving (estimates). Safe to run again: a recipe is only
-- added if one with the same name isn't there yet.

drop table if exists lib90;
create temporary table lib90 (category text, sort_order int, title text, calories int, protein numeric, servings text, ingredients text, directions text);
insert into lib90 values
  ($q$Breakfasts$q$, 501, $q$Fluffy Greek Yogurt Protein Pancakes$q$, 370, 31, $q$1 serving$q$, $q$1/2 cup plain nonfat Greek yogurt
1 large egg
1/4 cup liquid egg whites
1/3 cup all-purpose flour
1/2 tsp baking powder
1/2 tsp vanilla
1/2 cup berries$q$, $q$Whisk yogurt, egg, whites and vanilla. Fold in flour and baking powder.
Rest batter 3 minutes; cook 2-tbsp pancakes in a lightly greased skillet over medium-low heat, 2-3 minutes per side.
Serve with berries.$q$),
  ($q$Breakfasts$q$, 502, $q$Cottage Cheese Scramble Toast$q$, 355, 33, $q$1 serving$q$, $q$2 eggs
1/2 cup low-fat cottage cheese
1 slice whole-wheat toast
1 cup spinach
pepper$q$, $q$Wilt spinach in a nonstick pan.
Add beaten eggs and gently scramble; fold in cottage cheese just before serving.
Serve alongside toast.$q$),
  ($q$Breakfasts$q$, 503, $q$Turkey Sausage Breakfast Burrito$q$, 405, 34, $q$1 serving$q$, $q$1 high-fiber tortilla
2 oz cooked turkey sausage
1 egg
1/4 cup egg whites
2 tbsp salsa
1/4 cup peppers$q$, $q$Brown sausage and peppers; add beaten egg and whites until cooked.
Roll mixture with salsa in warm tortilla; toast seam side down.$q$),
  ($q$Breakfasts$q$, 504, $q$Blueberry Overnight Protein Oats$q$, 430, 36, $q$1 serving$q$, $q$1/2 cup rolled oats
3/4 cup skim milk
1/2 cup nonfat Greek yogurt
1/2 scoop vanilla protein powder
1/2 cup blueberries
cinnamon$q$, $q$Mix oats, milk, yogurt and powder in a jar.
Stir in berries and cinnamon; refrigerate overnight.$q$),
  ($q$Breakfasts$q$, 505, $q$Savory Egg White Breakfast Sandwich$q$, 375, 36, $q$1 serving$q$, $q$1 whole-wheat English muffin
1 egg
1/2 cup liquid egg whites
1 slice reduced-fat cheddar
1 oz sliced turkey
tomato slices$q$, $q$Cook egg and whites as a round patty until set.
Toast muffin; layer with turkey, cheese, egg and tomato.$q$),
  ($q$Breakfasts$q$, 506, $q$Strawberry Cheesecake Yogurt Bowl$q$, 360, 39, $q$1 serving$q$, $q$1 cup nonfat Greek yogurt
1/2 cup cottage cheese
3/4 cup strawberries
2 tbsp graham cracker crumbs
vanilla
lemon zest$q$, $q$Blend cottage cheese with yogurt, vanilla and zest.
Spoon into bowl and top with berries and crumbs.$q$),
  ($q$Breakfasts$q$, 507, $q$Cinnamon Protein French Toast$q$, 345, 25, $q$1 serving$q$, $q$2 slices whole-wheat bread
1 egg
1/3 cup egg whites
2 tbsp skim milk
cinnamon
vanilla
1/2 cup berries$q$, $q$Whisk egg, whites, milk and spices.
Soak bread briefly and cook in lightly greased skillet 2-3 minutes each side; add berries.$q$),
  ($q$Breakfasts$q$, 508, $q$Spinach Feta Breakfast Egg Muffins$q$, 220, 22, $q$Makes 3 servings$q$, $q$6 eggs
1 cup egg whites
1 cup chopped spinach
1/2 cup feta
1/2 cup diced pepper
black pepper$q$, $q$Whisk eggs and whites; stir in vegetables and feta.
Portion into greased muffin tin; bake at 350 F about 18-22 minutes until set.
Makes 6 muffins; serving is 2 muffins.$q$),
  ($q$Breakfasts$q$, 509, $q$Peanut Butter Banana Protein Smoothie Bowl$q$, 400, 35, $q$1 serving$q$, $q$3/4 cup nonfat Greek yogurt
1/2 frozen banana
1/2 scoop vanilla protein powder
1 tbsp peanut butter
1/4 cup skim milk
1 tbsp granola$q$, $q$Blend yogurt, banana, protein and milk until thick.
Spoon into bowl; swirl in peanut butter and sprinkle granola.$q$),
  ($q$Breakfasts$q$, 510, $q$Smoked Salmon Cottage Cheese Bagel$q$, 355, 35, $q$1 serving$q$, $q$1 whole-wheat thin bagel
1/2 cup low-fat cottage cheese
2 oz smoked salmon
cucumber
lemon
dill$q$, $q$Toast bagel.
Spread cottage cheese on each half; top with salmon, cucumber, lemon and dill.$q$),
  ($q$Lunches$q$, 511, $q$Creamy Garlic Chicken Rice Bowl$q$, 420, 45, $q$1 serving$q$, $q$4 oz cooked chicken breast
1/2 cup cooked brown rice
1 cup broccoli
1/4 cup nonfat Greek yogurt
1 tsp lemon juice
1 minced garlic clove
1 tsp olive oil$q$, $q$Cook broccoli until crisp-tender and warm rice.
Toss yogurt, lemon and garlic into a sauce.
Plate chicken, rice and broccoli; drizzle with sauce and oil.$q$),
  ($q$Lunches$q$, 512, $q$Buffalo Chicken Ranch Wrap$q$, 385, 46, $q$1 serving$q$, $q$1 high-fiber tortilla
4 oz cooked chicken breast
2 tbsp buffalo sauce
2 tbsp Greek yogurt
1 cup shredded lettuce
1/4 cup carrot
1 tbsp ranch seasoning$q$, $q$Toss chicken with buffalo sauce.
Mix yogurt with ranch seasoning; fill tortilla with chicken, vegetables and sauce; roll.$q$),
  ($q$Lunches$q$, 513, $q$Turkey Taco Crunch Salad$q$, 455, 40, $q$1 serving$q$, $q$4 oz cooked 93% lean ground turkey
2 cups romaine
1/3 cup black beans
1/4 cup salsa
1/4 cup Greek yogurt
1/4 avocado
1 tbsp crushed tortilla chips$q$, $q$Brown turkey with taco spices.
Layer lettuce, beans and turkey; top with salsa, yogurt, avocado and chips.$q$),
  ($q$Lunches$q$, 514, $q$Salmon Cucumber Rice Bowl$q$, 495, 36, $q$1 serving$q$, $q$4 oz cooked salmon
1/2 cup cooked rice
1 cup cucumber
1/4 cup shelled edamame
1 tbsp low-sodium soy sauce
1 tsp sesame seeds$q$, $q$Cook salmon to a safe temperature and flake into pieces.
Assemble warm rice with cucumber and edamame; add salmon, soy sauce and sesame.$q$),
  ($q$Lunches$q$, 515, $q$Chicken Caesar Pasta Salad$q$, 475, 51, $q$1 serving$q$, $q$4 oz cooked chicken breast
3/4 cup cooked chickpea pasta
1 cup romaine
2 tbsp light Caesar dressing
1 tbsp Parmesan
lemon$q$, $q$Cook pasta and cool slightly.
Toss with chicken, romaine, dressing, Parmesan and lemon.$q$),
  ($q$Lunches$q$, 516, $q$Mediterranean Tuna Pita$q$, 345, 35, $q$1 serving$q$, $q$1 pouch tuna in water (2.6 oz)
1 whole-wheat pita
1/4 cup plain Greek yogurt
1/4 cup chopped cucumber
1 tbsp diced red onion
1 tbsp feta
lemon$q$, $q$Mix drained tuna with yogurt, cucumber, onion and lemon.
Stuff pita; sprinkle with feta.$q$),
  ($q$Lunches$q$, 517, $q$BBQ Chicken Sweet Potato Bowl$q$, 480, 43, $q$1 serving$q$, $q$4 oz cooked chicken breast
1 medium sweet potato
1 cup cabbage slaw
2 tbsp BBQ sauce
2 tbsp Greek yogurt
1 tsp olive oil$q$, $q$Roast diced sweet potato tossed with oil at 425 F until tender, about 20 minutes.
Warm chicken with BBQ sauce; serve over potato with slaw and yogurt.$q$),
  ($q$Lunches$q$, 518, $q$Egg Salad Protein Lettuce Wraps$q$, 370, 30, $q$1 serving$q$, $q$2 hard-boiled eggs
1/2 cup low-fat cottage cheese
1 tsp Dijon mustard
1 tbsp pickle relish
4 large lettuce leaves
1 slice whole-wheat toast$q$, $q$Mash eggs with cottage cheese, mustard and relish.
Scoop into lettuce leaves; serve with toast.$q$),
  ($q$Lunches$q$, 519, $q$Southwest Shrimp Quinoa Bowl$q$, 470, 42, $q$1 serving$q$, $q$5 oz peeled shrimp
1/2 cup cooked quinoa
1/3 cup corn
1/3 cup black beans
1/2 cup peppers
lime
1 tsp olive oil$q$, $q$Sauté shrimp and peppers in oil until shrimp are opaque and cooked through.
Toss quinoa, corn and beans with lime; add shrimp.$q$),
  ($q$Lunches$q$, 520, $q$Turkey Hummus Veggie Sandwich$q$, 425, 39, $q$1 serving$q$, $q$2 slices whole-grain bread
4 oz sliced roast turkey
2 tbsp hummus
1 slice reduced-fat cheese
tomato
cucumber
spinach$q$, $q$Spread hummus on bread.
Layer turkey, cheese and vegetables; slice and serve.$q$),
  ($q$Dinners$q$, 521, $q$Sticky Honey Garlic Chicken$q$, 330, 38, $q$Makes 2 servings$q$, $q$12 oz raw boneless skinless chicken breast
2 tbsp honey
2 tbsp low-sodium soy sauce
2 minced garlic cloves
1 tsp cornstarch
1 tsp olive oil
2 cups green beans$q$, $q$Cut chicken into bite-size pieces and brown in oil.
Whisk honey, soy, garlic, cornstarch and splash of water; simmer with chicken until glossy and chicken reaches 165 F.
Serve with steamed green beans.$q$),
  ($q$Dinners$q$, 522, $q$Creamy Cajun Chicken Pasta$q$, 520, 49, $q$Makes 2 servings$q$, $q$10 oz raw chicken breast
4 oz dry protein pasta
1/2 cup plain Greek yogurt
1/4 cup Parmesan
1 cup bell pepper
2 tsp Cajun seasoning
1 tsp olive oil$q$, $q$Cook pasta. Season and cook chicken to 165 F; sauté peppers.
Off the heat, stir yogurt, Parmesan and a splash of pasta water into pan to make sauce; toss with chicken and pasta.$q$),
  ($q$Dinners$q$, 523, $q$Chicken Parmesan Stuffed Peppers$q$, 365, 46, $q$Makes 2 servings$q$, $q$10 oz raw chicken breast
2 bell peppers
1 cup marinara
1/2 cup part-skim mozzarella
1/4 cup Parmesan
Italian seasoning$q$, $q$Bake halved peppers cut side up at 400 F for 12 minutes.
Cook diced seasoned chicken to 165 F; mix with marinara; fill peppers and top with cheese.
Bake 10-15 minutes until bubbling.$q$),
  ($q$Dinners$q$, 524, $q$Sheet-Pan Lemon Herb Chicken$q$, 445, 42, $q$Makes 2 servings$q$, $q$12 oz raw chicken breast
12 oz baby potatoes
2 cups broccoli
2 tsp olive oil
lemon juice and zest
garlic
rosemary$q$, $q$Toss halved potatoes in half the oil; roast at 425 F for 12 minutes.
Add chicken and broccoli with remaining oil, lemon and herbs; roast until chicken reaches 165 F and potatoes are tender.$q$),
  ($q$Dinners$q$, 525, $q$Turkey Taco Stuffed Sweet Potatoes$q$, 485, 39, $q$Makes 2 servings$q$, $q$10 oz raw 93% lean ground turkey
2 medium sweet potatoes
1/2 cup black beans
1/2 cup salsa
1/4 cup shredded cheddar
taco spice$q$, $q$Microwave or roast potatoes until soft.
Brown turkey to 165 F with taco seasoning; stir in beans and salsa.
Split potatoes and stuff with turkey mixture; top with cheese.$q$),
  ($q$Dinners$q$, 526, $q$Greek Chicken Tzatziki Bowls$q$, 450, 46, $q$Makes 2 servings$q$, $q$12 oz raw chicken breast
1 cup cooked brown rice
1 cup cucumber
1 cup chopped tomato
1/2 cup nonfat Greek yogurt
lemon
dill
garlic
1 tsp olive oil$q$, $q$Season and cook chicken to 165 F.
Mix yogurt, diced cucumber, lemon, dill and garlic as tzatziki.
Divide rice, chicken and vegetables; finish with sauce.$q$),
  ($q$Dinners$q$, 527, $q$Buffalo Turkey Meatballs$q$, 340, 37, $q$Makes 3 servings$q$, $q$1 lb 93% lean ground turkey
1 egg
1/3 cup oats
1/3 cup buffalo sauce
1 tsp garlic powder
1/2 cup Greek yogurt$q$, $q$Mix turkey, egg, oats and garlic; form 15 small meatballs.
Bake at 400 F about 18-22 minutes to 165 F; toss with buffalo sauce.
Serve 5 meatballs with Greek yogurt for dipping.$q$),
  ($q$Dinners$q$, 528, $q$Light Chicken Alfredo Broccoli Bake$q$, 485, 56, $q$Makes 3 servings$q$, $q$1 lb raw chicken breast
6 oz dry chickpea pasta
3 cups broccoli
3/4 cup blended low-fat cottage cheese
1/2 cup Parmesan
1/2 cup milk
garlic powder$q$, $q$Cook pasta and steam broccoli. Cook diced chicken to 165 F.
Blend cottage cheese, milk and garlic; combine everything with Parmesan in baking dish.
Bake at 375 F about 15 minutes until hot.$q$),
  ($q$Dinners$q$, 529, $q$Teriyaki Turkey Rice Skillet$q$, 460, 35, $q$Makes 3 servings$q$, $q$1 lb 93% lean ground turkey
1 1/2 cups cooked rice
3 cups frozen stir-fry vegetables
1/3 cup reduced-sodium teriyaki sauce
2 tsp sesame oil$q$, $q$Brown turkey in large skillet to 165 F.
Add vegetables and cook until tender; stir in rice and teriyaki until hot.
Drizzle sesame oil over portions.$q$),
  ($q$Dinners$q$, 530, $q$Pesto Chicken Caprese Skillet$q$, 420, 46, $q$Makes 2 servings$q$, $q$12 oz raw chicken breast
1 cup cherry tomatoes
2 oz part-skim mozzarella
2 tbsp basil pesto
1 cup spinach
balsamic vinegar$q$, $q$Sear seasoned chicken and cook to 165 F.
Wilt spinach with tomatoes; spoon pesto over chicken and top with mozzarella.
Cover until cheese melts; finish with a splash of balsamic.$q$),
  ($q$Dinners$q$, 531, $q$Sticky Honey Garlic Salmon$q$, 325, 30, $q$Makes 4 servings$q$, $q$4 salmon fillets (5 oz raw each)
3 tbsp honey
3 tbsp low-sodium soy sauce
4 minced garlic cloves
1 tbsp lemon juice
1 tsp olive oil$q$, $q$Whisk honey, soy, garlic and lemon.
Sear salmon in a lightly oiled pan, then lower heat; add glaze and simmer gently.
Cook fish to 145 F, spooning sauce over fillets.$q$),
  ($q$Dinners$q$, 532, $q$Cajun Shrimp & Cheesy Grits$q$, 475, 44, $q$Makes 2 servings$q$, $q$12 oz peeled shrimp
1/2 cup dry quick grits
1/3 cup reduced-fat cheddar
1/2 cup skim milk
1 cup peppers
1 tsp olive oil
Cajun seasoning$q$, $q$Simmer grits in water and milk; stir in cheese.
Sauté peppers and seasoned shrimp in oil until cooked through.
Spoon shrimp and vegetables over grits.$q$),
  ($q$Dinners$q$, 533, $q$Lemon Parmesan Cod$q$, 275, 40, $q$Makes 2 servings$q$, $q$12 oz cod fillets
1/4 cup grated Parmesan
1 tbsp lemon juice
1 tsp olive oil
1 tsp paprika
2 cups asparagus$q$, $q$Place cod and asparagus on lined pan; coat lightly with oil, lemon, paprika and Parmesan.
Bake at 400 F until cod reaches 145 F and asparagus is tender.$q$),
  ($q$Dinners$q$, 534, $q$Chili Lime Salmon Rice Bowls$q$, 525, 37, $q$Makes 2 servings$q$, $q$10 oz raw salmon
1 cup cooked rice
1 cup shredded cabbage
1 mango (diced)
1 lime
chili powder
1 tsp olive oil$q$, $q$Rub salmon with lime, chili and oil; bake until 145 F.
Divide rice and cabbage into bowls; top with salmon and mango.$q$),
  ($q$Dinners$q$, 535, $q$Garlic Butter Shrimp Pasta$q$, 480, 42, $q$Makes 2 servings$q$, $q$12 oz peeled shrimp
4 oz dry whole-grain pasta
1 tbsp butter
2 minced garlic cloves
1 cup cherry tomatoes
2 cups spinach
lemon$q$, $q$Cook pasta.
Melt butter and cook garlic, shrimp and tomatoes until shrimp are cooked through; wilt spinach.
Toss with pasta and lemon.$q$),
  ($q$Dinners$q$, 536, $q$Mediterranean Baked Tilapia$q$, 310, 40, $q$Makes 2 servings$q$, $q$12 oz tilapia
1 cup tomatoes
1/4 cup olives
1/4 cup feta
1 tsp olive oil
lemon
oregano$q$, $q$Layer fish in baking dish with tomatoes, olives, feta, oil and oregano.
Bake at 400 F until fish reaches 145 F; squeeze lemon over top.$q$),
  ($q$Dinners$q$, 537, $q$Tuna White Bean Skillet$q$, 355, 43, $q$Makes 2 servings$q$, $q$2 cans tuna in water (5 oz each), drained
1 can white beans, drained
2 cups spinach
1 cup diced tomatoes
2 garlic cloves
1 tsp olive oil$q$, $q$Warm oil and garlic; add tomatoes and beans, then wilt spinach.
Gently stir in drained tuna until hot; season with pepper and lemon.$q$),
  ($q$Dinners$q$, 538, $q$Shrimp Fajita Bowls$q$, 450, 44, $q$Makes 2 servings$q$, $q$12 oz shrimp
2 bell peppers
1 onion
1 cup cooked rice
1/2 cup Greek yogurt
fajita spices
2 tsp olive oil$q$, $q$Sauté peppers and onion in oil; add shrimp and seasonings until shrimp cook through.
Divide over rice; finish with yogurt and lime.$q$),
  ($q$Dinners$q$, 539, $q$Greek Yogurt Salmon Cakes$q$, 285, 29, $q$Makes 3 servings$q$, $q$2 cans salmon (6 oz each), drained
1 egg
1/3 cup panko
1/4 cup Greek yogurt
1 tsp Dijon
lemon
1 tsp olive oil$q$, $q$Mix salmon, egg, panko, yogurt, mustard and lemon.
Form 6 cakes and brown in lightly oiled pan until heated through and set; 2 cakes per serving.$q$),
  ($q$Dinners$q$, 540, $q$Sesame Ginger Salmon Noodles$q$, 535, 38, $q$Makes 2 servings$q$, $q$10 oz salmon
4 oz dry soba noodles
2 cups broccoli
1 tbsp soy sauce
1 tsp sesame oil
grated ginger
1 tsp honey$q$, $q$Cook noodles and broccoli.
Bake salmon to 145 F; whisk soy, oil, ginger and honey.
Toss noodles in sauce and top with salmon and broccoli.$q$),
  ($q$Dinners$q$, 541, $q$Cheeseburger Protein Bowl$q$, 535, 41, $q$Makes 2 servings$q$, $q$10 oz raw 93% lean ground beef
12 oz diced potatoes
2 cups lettuce
1 tomato
2 tbsp diced pickles
1/4 cup shredded cheddar
1/4 cup Greek yogurt
mustard$q$, $q$Roast potatoes at 425 F until browned.
Cook beef to 160 F and season with salt and pepper.
Layer lettuce, potatoes, beef, tomato and cheese; drizzle with yogurt-mustard sauce.$q$),
  ($q$Dinners$q$, 542, $q$High-Protein Beef Chili$q$, 475, 42, $q$Makes 4 servings$q$, $q$1 lb 93% lean ground beef
2 cans kidney beans, drained
1 can crushed tomatoes (28 oz)
1 onion
1 bell pepper
2 tbsp chili powder
1 cup Greek yogurt for topping$q$, $q$Brown beef to 160 F with onion and pepper.
Add beans, tomatoes and chili powder; simmer 25 minutes.
Divide among bowls and top each with 1/4 cup yogurt.$q$),
  ($q$Dinners$q$, 543, $q$Korean-Inspired Beef Rice Bowl$q$, 485, 38, $q$Makes 3 servings$q$, $q$1 lb 93% lean ground beef
1 1/2 cups cooked rice
2 cups broccoli
3 tbsp reduced-sodium soy sauce
1 tbsp honey
garlic
ginger
1 tsp sesame oil$q$, $q$Brown beef to 160 F; add garlic and ginger.
Stir in soy, honey and steamed broccoli; serve over rice with sesame oil.$q$),
  ($q$Dinners$q$, 544, $q$Pork Tenderloin & Apple Skillet$q$, 340, 39, $q$Makes 3 servings$q$, $q$1 lb pork tenderloin
2 apples
1 red onion
1 tbsp Dijon mustard
2 tsp olive oil
1 tsp rosemary
1/2 cup low-sodium broth$q$, $q$Sear pork in oil; add apples, onion, broth, Dijon and rosemary.
Simmer until pork reaches 145 F; rest 3 minutes before slicing.$q$),
  ($q$Dinners$q$, 545, $q$Turkey Beef Blend Lasagna Bowls$q$, 535, 50, $q$Makes 3 servings$q$, $q$8 oz 93% lean ground beef
8 oz 93% lean ground turkey
3 cups marinara
1 cup low-fat cottage cheese
1 cup part-skim mozzarella
3 oz dry lasagna noodles$q$, $q$Cook and break noodles.
Brown beef to 160 F and turkey to 165 F; simmer with marinara.
Layer in bowls with cottage cheese and noodles, top with mozzarella and warm to melt.$q$),
  ($q$Dinners$q$, 546, $q$Steak Fajita Stuffed Peppers$q$, 495, 42, $q$Makes 2 servings$q$, $q$10 oz lean sirloin steak
2 bell peppers
1 onion
1 cup cooked rice
1/4 cup shredded cheddar
fajita seasoning
1 tsp oil$q$, $q$Roast pepper halves at 400 F for 10 minutes.
Quickly sauté sliced steak and onion in oil; mix with cooked rice and fajita spices.
Fill peppers, add cheese and bake until tender and steak is cooked to preferred safe doneness.$q$),
  ($q$Dinners$q$, 547, $q$Slow-Cooker Salsa Verde Pork$q$, 330, 43, $q$Makes 4 servings$q$, $q$1 1/2 lb pork loin
1 jar salsa verde (16 oz)
1 onion
1 tsp cumin
4 cups shredded cabbage
1 cup Greek yogurt$q$, $q$Put pork, onion, cumin and salsa in slow cooker; cook on low until pork reaches safe temperature and is tender (often 4-6 hours, depending on size).
Shred and serve over cabbage with Greek yogurt.$q$),
  ($q$Dinners$q$, 548, $q$Loaded Beef & Bean Baked Potato$q$, 555, 40, $q$Makes 2 servings$q$, $q$8 oz 93% lean ground beef
2 medium baking potatoes
1/2 cup black beans
1/4 cup shredded cheddar
1/4 cup Greek yogurt
salsa$q$, $q$Bake or microwave potatoes until tender.
Brown beef to 160 F; warm with beans and salsa.
Split potatoes and fill with beef mixture, cheddar and yogurt.$q$),
  ($q$Dinners$q$, 549, $q$Protein Mac & Cheese with Beef$q$, 600, 53, $q$Makes 3 servings$q$, $q$8 oz dry chickpea macaroni
12 oz 93% lean ground beef
1 cup blended cottage cheese
1/2 cup cheddar
1/2 cup milk
1 cup steamed broccoli$q$, $q$Cook macaroni; brown beef to 160 F.
Warm milk with blended cottage cheese and cheddar gently, without boiling; fold in pasta, beef and broccoli.$q$),
  ($q$Dinners$q$, 550, $q$Turkey Shepherd’s Pie$q$, 400, 33, $q$Makes 4 servings$q$, $q$1 lb 93% lean ground turkey
1 lb potatoes
1 cup peas
1 cup carrots
1 onion
1/2 cup low-sodium broth
1/2 cup Greek yogurt$q$, $q$Boil potatoes, mash with yogurt.
Brown turkey to 165 F with onion; mix with vegetables and broth.
Layer filling and potatoes in baking dish; bake 20 minutes at 400 F.$q$),
  ($q$Dinners$q$, 551, $q$Crispy Tofu Peanut Rice Bowls$q$, 560, 29, $q$Makes 2 servings$q$, $q$14 oz extra-firm tofu, pressed
1 cup cooked rice
2 cups broccoli
2 tbsp peanut butter
1 tbsp soy sauce
lime juice
1 tsp oil$q$, $q$Cube tofu and brown in oil until crisp; steam broccoli.
Whisk peanut butter, soy, lime and warm water.
Serve tofu and broccoli over rice with sauce.$q$),
  ($q$Dinners$q$, 552, $q$Black Bean Cottage Cheese Quesadillas$q$, 470, 34, $q$Makes 2 servings$q$, $q$2 high-fiber tortillas
1 cup black beans
1 cup low-fat cottage cheese
1/2 cup shredded cheddar
1/2 cup salsa
cilantro$q$, $q$Mash beans and cottage cheese lightly with salsa.
Spread into tortillas, add cheese and toast in nonstick skillet until golden and hot.$q$),
  ($q$Dinners$q$, 553, $q$Lentil & Edamame Power Salad$q$, 490, 31, $q$Makes 2 servings$q$, $q$1 cup cooked lentils
1 cup shelled edamame
2 cups spinach
1 cucumber
1/2 cup feta
1 tbsp olive oil
lemon juice$q$, $q$Combine lentils, edamame and chopped vegetables.
Toss with feta, oil and lemon; chill or serve immediately.$q$),
  ($q$Dinners$q$, 554, $q$Creamy Cottage Cheese Tomato Pasta$q$, 495, 40, $q$Makes 2 servings$q$, $q$5 oz dry high-protein pasta
1 cup low-fat cottage cheese
1 cup tomato sauce
2 cups spinach
basil
garlic$q$, $q$Cook pasta.
Blend cottage cheese with tomato sauce and garlic; warm gently, stirring until smooth.
Add spinach and pasta, finish with basil.$q$),
  ($q$Dinners$q$, 555, $q$Egg & Edamame Fried Rice$q$, 485, 31, $q$Makes 2 servings$q$, $q$1 cup cooked rice (chilled)
1 cup shelled edamame
2 eggs
1/2 cup egg whites
1 cup mixed vegetables
2 tbsp low-sodium soy sauce
1 tsp sesame oil$q$, $q$Scramble eggs and whites in nonstick skillet; set aside.
Stir-fry vegetables, edamame and rice in oil; add soy and eggs and heat through.$q$),
  ($q$Dinners$q$, 556, $q$Chickpea Spinach Shakshuka$q$, 430, 27, $q$Makes 2 servings$q$, $q$4 eggs
1 cup chickpeas
2 cups crushed tomatoes
2 cups spinach
1/2 onion
paprika
cumin
1/4 cup feta$q$, $q$Simmer onion, tomatoes, spices and chickpeas for 10 minutes; wilt spinach.
Make wells, add eggs, cover and cook until eggs reach desired safe doneness; sprinkle feta.$q$),
  ($q$Dinners$q$, 557, $q$Tempeh Taco Bowls$q$, 565, 31, $q$Makes 2 servings$q$, $q$8 oz tempeh
1 cup cooked rice
1 cup black beans
2 cups lettuce
1/2 cup salsa
1/4 avocado
taco spice$q$, $q$Crumble tempeh and brown in a pan with taco seasoning and a splash of water.
Divide rice, beans and lettuce; add tempeh, salsa and avocado.$q$),
  ($q$Dinners$q$, 558, $q$Greek Yogurt Lentil Curry$q$, 405, 25, $q$Makes 3 servings$q$, $q$1 1/2 cups cooked lentils
1 can diced tomatoes
1 cup Greek yogurt
1 onion
2 cups spinach
curry powder
1 tsp oil
1 cup cooked rice$q$, $q$Cook onion in oil; add tomatoes, curry powder and lentils; simmer 15 minutes.
Remove from heat, stir in yogurt and spinach until wilted; divide over rice.$q$),
  ($q$Dinners$q$, 559, $q$Cottage Cheese Baked Ziti$q$, 480, 43, $q$Makes 3 servings$q$, $q$6 oz dry protein penne
1 1/2 cups low-fat cottage cheese
2 cups marinara
1 cup part-skim mozzarella
2 cups zucchini$q$, $q$Cook pasta until just shy of tender.
Combine with cottage cheese, marinara and chopped zucchini in baking dish; top with mozzarella.
Bake at 375 F for 20 minutes until hot.$q$),
  ($q$Dinners$q$, 560, $q$Tofu Scramble Breakfast Tacos$q$, 390, 25, $q$Makes 2 servings$q$, $q$12 oz firm tofu
4 small corn tortillas
1/2 cup black beans
1 cup spinach
1/4 cup salsa
turmeric
cumin
1 tsp oil$q$, $q$Crumble tofu; sauté with oil, turmeric and cumin.
Add spinach and beans and warm through; divide into tortillas and top with salsa.$q$),
  ($q$Snacks$q$, 561, $q$Cottage Cheese Ranch Veggie Dip$q$, 175, 16, $q$Makes 2 servings$q$, $q$1 cup low-fat cottage cheese
1 tsp ranch seasoning
1 tsp lemon juice
2 cups sliced carrots and cucumbers$q$, $q$Blend cottage cheese, seasoning and lemon until smooth.
Divide into two bowls and serve with crunchy vegetables.$q$),
  ($q$Snacks$q$, 562, $q$Turkey Cheese Roll-Ups$q$, 240, 32, $q$1 serving$q$, $q$4 oz deli turkey
1 oz reduced-fat cheddar
1 cup cucumber slices
mustard$q$, $q$Place cheese strips on turkey slices and roll tight.
Serve with cucumber and mustard.$q$),
  ($q$Snacks$q$, 563, $q$Greek Yogurt Berry Parfait$q$, 230, 21, $q$1 serving$q$, $q$3/4 cup nonfat Greek yogurt
1/2 cup berries
2 tbsp high-protein granola
cinnamon$q$, $q$Layer yogurt, berries and granola in a glass.
Sprinkle cinnamon over top.$q$),
  ($q$Snacks$q$, 564, $q$Crispy Roasted Edamame$q$, 220, 19, $q$Makes 2 servings$q$, $q$2 cups shelled edamame, thawed and patted dry
2 tsp olive oil
garlic powder
smoked paprika
salt$q$, $q$Toss edamame with oil and spices.
Roast at 425 F about 20-25 minutes, stirring halfway, until browned.$q$),
  ($q$Snacks$q$, 565, $q$Tuna Cucumber Boats$q$, 150, 23, $q$1 serving$q$, $q$1 tuna pouch (2.6 oz)
2 tbsp plain Greek yogurt
1 tsp Dijon
1 cucumber
black pepper$q$, $q$Mix tuna with yogurt and Dijon.
Halve cucumber lengthwise, scoop a little center and fill with tuna mixture.$q$),
  ($q$Snacks$q$, 566, $q$Hard-Boiled Egg Protein Box$q$, 290, 26, $q$1 serving$q$, $q$2 hard-boiled eggs
1/2 cup low-fat cottage cheese
1 cup grape tomatoes
black pepper$q$, $q$Boil and chill eggs; peel and halve.
Pack with cottage cheese and tomatoes.$q$),
  ($q$Snacks$q$, 567, $q$Chicken Mini Quesadilla$q$, 280, 29, $q$1 serving$q$, $q$1 small whole-wheat tortilla
2 oz cooked chicken breast
1/4 cup shredded reduced-fat cheese
2 tbsp salsa$q$, $q$Spread chicken and cheese on half the tortilla; fold.
Toast both sides until cheese melts; serve with salsa.$q$),
  ($q$Snacks$q$, 568, $q$Peanut Butter Protein Apple$q$, 260, 19, $q$1 serving$q$, $q$1 small apple
1/2 cup plain nonfat Greek yogurt
1 tbsp peanut butter
cinnamon$q$, $q$Stir peanut butter into yogurt until creamy.
Slice apple and use mixture as dip.$q$),
  ($q$Snacks$q$, 569, $q$Savory Cottage Cheese Toast$q$, 210, 19, $q$1 serving$q$, $q$1 slice whole-grain toast
1/2 cup cottage cheese
1 small tomato
everything bagel seasoning$q$, $q$Toast bread; spread cottage cheese.
Add tomato and seasoning.$q$),
  ($q$Snacks$q$, 570, $q$Mini Shrimp Cocktail Cups$q$, 135, 25, $q$Makes 2 servings$q$, $q$8 oz cooked chilled shrimp
1/4 cup cocktail sauce
1 cup cucumber
lemon$q$, $q$Divide chilled shrimp and cucumber between cups.
Top each with cocktail sauce and lemon.$q$),
  ($q$Desserts$q$, 571, $q$Chocolate Greek Yogurt Mousse$q$, 190, 18, $q$Makes 2 servings$q$, $q$1 1/2 cups nonfat Greek yogurt
2 tbsp unsweetened cocoa
2 tbsp maple syrup
1 tsp vanilla
pinch salt$q$, $q$Whisk yogurt, cocoa, maple syrup and vanilla until completely smooth.
Chill 20 minutes for thicker texture.$q$),
  ($q$Desserts$q$, 572, $q$Protein Chocolate Chip Cookie Dough Dip$q$, 300, 20, $q$Makes 2 servings$q$, $q$1 cup low-fat cottage cheese
2 tbsp peanut butter
1 tbsp maple syrup
1/4 cup oat flour
1 tbsp mini chocolate chips
vanilla$q$, $q$Blend cottage cheese, peanut butter, maple and vanilla.
Fold in heat-treated oat flour and chocolate chips; chill. Do not use raw wheat flour.$q$),
  ($q$Desserts$q$, 573, $q$Strawberry Frozen Yogurt Bark$q$, 155, 12, $q$Makes 4 servings$q$, $q$2 cups Greek yogurt
1 cup chopped strawberries
2 tbsp honey
2 tbsp mini chocolate chips$q$, $q$Spread yogurt mixed with honey on parchment-lined tray.
Scatter strawberries and chips; freeze solid, break into 4 portions.$q$),
  ($q$Desserts$q$, 574, $q$Vanilla Protein Pudding$q$, 195, 23, $q$Makes 2 servings$q$, $q$1 cup low-fat cottage cheese
1/2 cup nonfat Greek yogurt
1 tbsp maple syrup
1 tsp vanilla
cinnamon$q$, $q$Blend all ingredients until silky; refrigerate at least 20 minutes.$q$),
  ($q$Desserts$q$, 575, $q$Brownie Batter Yogurt Bowl$q$, 295, 34, $q$1 serving$q$, $q$3/4 cup nonfat Greek yogurt
1/2 scoop chocolate protein powder
1 tbsp cocoa powder
1 tsp maple syrup
1 tbsp mini chocolate chips$q$, $q$Mix yogurt, powder, cocoa and maple until smooth.
Sprinkle chips on top; add milk a teaspoon at a time if too thick.$q$),
  ($q$Desserts$q$, 576, $q$Blueberry Cheesecake Jars$q$, 190, 20, $q$Makes 2 servings$q$, $q$1 cup nonfat Greek yogurt
1/2 cup cottage cheese
1 cup blueberries
2 tbsp graham crumbs
2 tsp honey
lemon zest$q$, $q$Blend yogurt, cottage cheese, honey and zest.
Divide into jars, layer with blueberries and crumbs; chill.$q$),
  ($q$Desserts$q$, 577, $q$Cinnamon Roll Protein Mug Cake$q$, 310, 27, $q$1 serving$q$, $q$1/3 cup oat flour
1/2 scoop vanilla protein powder
1/4 cup milk
2 tbsp Greek yogurt
1/4 tsp baking powder
cinnamon
1 tsp brown sugar$q$, $q$Mix ingredients in microwave-safe mug, reserving sugar and some cinnamon for a swirl.
Microwave in 20-second intervals until center is set; do not overcook.$q$),
  ($q$Desserts$q$, 578, $q$Chocolate Peanut Butter Frozen Bites$q$, 95, 6, $q$Makes 6 servings$q$, $q$1 cup Greek yogurt
1/4 cup peanut butter
2 tbsp cocoa
2 tbsp honey
pinch salt$q$, $q$Stir ingredients smooth.
Spoon 12 small mounds on parchment, freeze until firm; serving is 2 bites.$q$),
  ($q$Desserts$q$, 579, $q$Peach Cobbler Protein Yogurt$q$, 300, 25, $q$1 serving$q$, $q$1 cup nonfat Greek yogurt
1 small peach (diced)
2 tbsp oats
cinnamon
2 tsp honey$q$, $q$Microwave diced peach with cinnamon 30-45 seconds.
Spoon over yogurt and top with oats and honey.$q$),
  ($q$Desserts$q$, 580, $q$Banana Cottage Cheese Ice Cream$q$, 215, 15, $q$Makes 2 servings$q$, $q$1 frozen banana
1 cup low-fat cottage cheese
1 tbsp cocoa or peanut butter
1 tsp vanilla$q$, $q$Blend frozen banana, cottage cheese and flavoring until smooth.
Serve soft or freeze 20-30 minutes for firmer scoops.$q$),
  ($q$Smoothies$q$, 581, $q$Berry Vanilla Recovery Shake$q$, 340, 42, $q$1 serving$q$, $q$1 cup skim milk
3/4 cup Greek yogurt
1 cup frozen mixed berries
1/2 scoop vanilla protein powder$q$, $q$Blend all ingredients until smooth; adjust thickness with water or ice.$q$),
  ($q$Smoothies$q$, 582, $q$Mocha Breakfast Protein Shake$q$, 310, 34, $q$1 serving$q$, $q$1 cup skim milk
1 shot cooled espresso or decaf
1 scoop chocolate protein powder
1/2 banana
ice$q$, $q$Blend milk, coffee, protein, banana and ice.
Use decaf if avoiding caffeine.$q$),
  ($q$Smoothies$q$, 583, $q$Peanut Butter Oat Power Smoothie$q$, 395, 30, $q$1 serving$q$, $q$1 cup skim milk
1/2 cup Greek yogurt
1/4 cup oats
1 tbsp peanut butter
1/2 banana
cinnamon$q$, $q$Blend all ingredients well; let sit 2 minutes so oats soften.$q$),
  ($q$Smoothies$q$, 584, $q$Tropical Mango Protein Smoothie$q$, 315, 35, $q$1 serving$q$, $q$3/4 cup Greek yogurt
1/2 cup skim milk
1 cup frozen mango
1/2 scoop vanilla protein powder
lime juice$q$, $q$Blend until creamy; add ice to desired texture.$q$),
  ($q$Smoothies$q$, 585, $q$Chocolate Cherry Protein Shake$q$, 325, 27, $q$1 serving$q$, $q$1 cup skim milk
1/2 cup cottage cheese
3/4 cup frozen cherries
1 tbsp cocoa
1 tsp honey$q$, $q$Blend milk, cottage cheese, cherries, cocoa and honey until smooth.$q$),
  ($q$Smoothies$q$, 586, $q$Peach Cobbler Breakfast Smoothie$q$, 360, 37, $q$1 serving$q$, $q$3/4 cup Greek yogurt
1/2 cup milk
1 peach
1/4 cup oats
1/2 scoop vanilla protein powder
cinnamon$q$, $q$Blend all ingredients until smooth; add ice as needed.$q$),
  ($q$Smoothies$q$, 587, $q$Green Apple Ginger Protein Smoothie$q$, 240, 26, $q$1 serving$q$, $q$1 cup Greek yogurt
1/2 green apple
1 cup spinach
1/2 cup milk
1 tsp grated ginger
ice$q$, $q$Blend until spinach is fully incorporated and smooth.$q$),
  ($q$Smoothies$q$, 588, $q$Strawberry Chocolate Protein Milkshake$q$, 345, 45, $q$1 serving$q$, $q$1 cup skim milk
1/2 cup Greek yogurt
1 scoop chocolate protein powder
3/4 cup frozen strawberries$q$, $q$Blend to thick milkshake consistency; add water if needed.$q$),
  ($q$Smoothies$q$, 589, $q$Cinnamon Date Protein Shake$q$, 365, 39, $q$1 serving$q$, $q$1 cup skim milk
3/4 cup Greek yogurt
2 pitted dates
1/2 scoop vanilla protein powder
cinnamon
ice$q$, $q$Blend thoroughly until dates are fully broken down.$q$),
  ($q$Smoothies$q$, 590, $q$Pumpkin Pie Protein Smoothie$q$, 315, 37, $q$1 serving$q$, $q$3/4 cup Greek yogurt
1/2 cup pumpkin puree
1 cup milk
1/2 scoop vanilla protein powder
pumpkin spice
ice$q$, $q$Blend everything until creamy; sweeten to taste if needed.$q$);

insert into recipes (category, sort_order, title, calories, protein, servings, ingredients, directions)
select l.category, l.sort_order, l.title, l.calories, l.protein, l.servings, l.ingredients, l.directions
from lib90 l
where not exists (select 1 from recipes r where lower(r.title) = lower(l.title) and r.edition is null);
