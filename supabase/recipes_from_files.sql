-- More recipes for the recipe book: the 24 from Eden Strong's "Fuel Your Strength" recipe
-- collection, and five meal-prep recipes (turkey burrito bowls, garlic-herb pork, beef tomato
-- pasta, egg scramble, overnight oats). The meal-prep recipes list protein only.
-- Safe to run again: a recipe is only added if one with the same name isn't there yet.

drop table if exists more_recipes;
create temporary table more_recipes (category text, sort_order int, title text, calories int, protein numeric, servings text, ingredients text, directions text);
insert into more_recipes values
  ($q$Smoothies$q$, 600, $q$Berry Cheesecake Protein Smoothie$q$, 250, 30, $q$1 serving$q$, $q$1 cup unsweetened almond milk (or milk of choice)
¾ cup plain nonfat Greek yogurt
½ cup frozen mixed berries
½ scoop vanilla protein powder
¼ tsp vanilla extract
Ice as needed$q$, $q$Blend everything until creamy, adding ice or a splash of milk to adjust thickness.
Taste and add a little lemon zest for a cheesecake-style flavor.
Eden Strong tip: Use frozen berries for a thick texture without needing extra sweetener.$q$),
  ($q$Smoothies$q$, 601, $q$Chocolate Peanut Butter Banana Smoothie$q$, 300, 30, $q$1 serving$q$, $q$1 cup unsweetened almond milk
1 scoop chocolate protein powder
½ medium banana, frozen
1 tsp peanut butter
1 tsp unsweetened cocoa powder
Ice$q$, $q$Blend until smooth.
Add a pinch of salt to bring out the chocolate-peanut flavor.
Eden Strong tip: Measure the peanut butter—one teaspoon adds flavor while keeping portions predictable.$q$),
  ($q$Smoothies$q$, 602, $q$Peaches & Cream Smoothie$q$, 240, 28, $q$1 serving$q$, $q$¾ cup nonfat Greek yogurt
¾ cup frozen peaches
½ cup unsweetened milk of choice
½ scoop vanilla protein powder
Pinch of cinnamon$q$, $q$Blend until silky.
Add cold water or ice to reach your preferred consistency.
Eden Strong tip: Cinnamon and ripe fruit add sweetness without much added sugar.$q$),
  ($q$Smoothies$q$, 603, $q$Mocha Morning Smoothie$q$, 260, 30, $q$1 serving$q$, $q$1 cup chilled coffee
½ cup nonfat Greek yogurt
1 scoop chocolate protein powder
½ small frozen banana
Ice$q$, $q$Blend all ingredients until frothy.
Use decaf coffee if you prefer to limit caffeine.
Eden Strong tip: Great when you want a coffee-shop flavor at home.$q$),
  ($q$Snacks$q$, 604, $q$Cinnamon Apple Yogurt Dip$q$, 190, 20, $q$1 snack$q$, $q$¾ cup plain nonfat Greek yogurt
½ apple, sliced
Cinnamon
½ tsp honey, optional$q$, $q$Stir cinnamon and optional honey into yogurt.
Dip apple slices into the yogurt.
Eden Strong tip: Add vanilla extract for more dessert-like flavor.$q$),
  ($q$Snacks$q$, 605, $q$Savory Cottage Cheese Crunch Bowl$q$, 200, 24, $q$1 snack$q$, $q$¾ cup low-fat cottage cheese
½ cup chopped cucumber and tomatoes
Black pepper, dill, and lemon juice
A few whole-grain crackers, optional$q$, $q$Top cottage cheese with vegetables and seasonings.
Serve with crackers if you want extra crunch.
Eden Strong tip: Try everything-bagel seasoning or smoked paprika.$q$),
  ($q$Snacks$q$, 606, $q$Turkey & Pickle Roll-Ups$q$, 160, 20, $q$1 snack$q$, $q$3 oz sliced lean turkey
1 light cheese stick or ½ oz reduced-fat cheese
Dill pickle spears
Mustard$q$, $q$Spread a little mustard on turkey slices.
Wrap turkey around cheese and pickle spears.
Eden Strong tip: Choose lower-sodium turkey if you are watching sodium.$q$),
  ($q$Snacks$q$, 607, $q$Chocolate Strawberry Yogurt Bark$q$, 150, 15, $q$1 portion$q$, $q$½ cup plain nonfat Greek yogurt
½ cup sliced strawberries
1 tsp mini chocolate chips
A few drops vanilla extract$q$, $q$Mix vanilla into yogurt and spread on parchment in a thin layer.
Scatter berries and chocolate chips over the top; freeze until firm.
Break into pieces and enjoy promptly.
Eden Strong tip: Freeze in small portions so it is easy to grab.$q$),
  ($q$Breakfasts$q$, 608, $q$Veggie Egg-White Breakfast Scramble$q$, 250, 30, $q$1 serving$q$, $q$1 whole egg
¾ cup liquid egg whites
1 cup spinach, mushrooms, and peppers
Cooking spray
1 slice whole-grain toast, optional; add approx. 80–110 calories$q$, $q$Sauté vegetables in a nonstick pan with cooking spray.
Add egg and egg whites; scramble until fully set.
Season with pepper, garlic powder, and a little cheese if desired.
Eden Strong tip: Keep the yolk for flavor and nutrients, and use egg whites to boost protein.$q$),
  ($q$Breakfasts$q$, 609, $q$Protein Overnight Oats$q$, 330, 30, $q$1 serving$q$, $q$½ cup rolled oats
½ cup nonfat Greek yogurt
½ cup milk of choice
½ scoop vanilla protein powder
½ cup berries
Cinnamon$q$, $q$Stir oats, yogurt, milk, protein powder, and cinnamon in a jar.
Refrigerate at least 4 hours or overnight.
Top with berries before eating.
Eden Strong tip: If the mixture is too thick in the morning, loosen with a splash of milk.$q$),
  ($q$Breakfasts$q$, 610, $q$Breakfast Taco Plate$q$, 300, 28, $q$1 serving$q$, $q$1 small whole-wheat tortilla
1 egg
½ cup egg whites
¼ cup salsa
¼ cup black beans
Cilantro or hot sauce$q$, $q$Scramble egg and egg whites in a nonstick skillet.
Warm tortilla and fill with eggs, beans, and salsa.
Add cilantro or hot sauce.
Eden Strong tip: Black beans add fiber and make the meal more satisfying.$q$),
  ($q$Breakfasts$q$, 611, $q$Lemon Blueberry Protein Pancakes$q$, 320, 30, $q$1 serving$q$, $q$½ cup low-fat cottage cheese
1 egg
⅓ cup rolled oats
½ scoop vanilla protein powder
¼ cup blueberries
Lemon zest$q$, $q$Blend cottage cheese, egg, oats, and protein powder until mostly smooth.
Fold in blueberries and lemon zest.
Cook small pancakes on a lightly greased nonstick skillet over medium-low heat until cooked through.
Eden Strong tip: Cook small pancakes gently; protein-rich batter browns quickly.$q$),
  ($q$Lunches$q$, 612, $q$Chicken Caesar Crunch Wrap$q$, 380, 40, $q$1 serving$q$, $q$4 oz cooked chicken breast, chopped
1 high-fiber tortilla
1 cup chopped romaine
1 tbsp light Caesar dressing
1 tbsp grated Parmesan
Black pepper$q$, $q$Toss romaine with dressing and Parmesan.
Add chicken to tortilla, top with lettuce, fold, and toast seam-side down in a dry skillet if desired.
Eden Strong tip: Add extra lettuce for volume and crunch.$q$),
  ($q$Lunches$q$, 613, $q$Tuna & White Bean Lemon Salad$q$, 330, 35, $q$1 serving$q$, $q$1 can light tuna in water, drained (about 4 oz)
½ cup rinsed cannellini beans
Chopped celery and red onion
Lemon juice
1 tsp olive oil
Parsley, pepper, and Dijon mustard$q$, $q$Mix tuna, beans, celery, and onion.
Dress with lemon, olive oil, Dijon, parsley, and pepper.
Serve over greens or with whole-grain toast.
Eden Strong tip: Beans add fiber and make a small can of tuna more filling.$q$),
  ($q$Lunches$q$, 614, $q$Turkey Taco Protein Bowl$q$, 400, 38, $q$1 serving$q$, $q$4 oz cooked lean ground turkey
½ cup cooked rice
½ cup black beans
½ cup lettuce, tomato, and salsa
2 tbsp plain Greek yogurt
Taco seasoning$q$, $q$Brown turkey with taco seasoning until fully cooked.
Build a bowl with rice, beans, vegetables, and turkey.
Top with salsa and Greek yogurt.
Eden Strong tip: Greek yogurt makes a tangy, protein-rich swap for sour cream.$q$),
  ($q$Lunches$q$, 615, $q$Creamy Tomato Chickpea Chicken Soup$q$, 360, 38, $q$1 serving$q$, $q$4 oz cooked shredded chicken
½ cup chickpeas, rinsed
1 cup low-sodium broth
½ cup crushed tomatoes
¼ cup plain Greek yogurt
Spinach, garlic, Italian seasoning$q$, $q$Simmer broth, tomatoes, garlic, chickpeas, and seasoning for 8–10 minutes.
Stir in chicken and spinach until hot and wilted.
Remove from heat; temper yogurt with a spoonful of hot broth, then stir it in gently.
Eden Strong tip: Do not boil after adding yogurt, which can cause curdling.$q$),
  ($q$Dinners$q$, 616, $q$Garlic-Lime Chicken & Rice Plate$q$, 500, 45, $q$1 serving$q$, $q$5 oz cooked chicken breast
¾ cup cooked rice
1½ cups roasted or steamed vegetables
1 tsp olive oil
Lime juice, garlic, cumin, paprika$q$, $q$Season chicken with garlic, cumin, paprika, and lime; cook to 165°F / 74°C.
Serve with rice and vegetables tossed with measured olive oil.
Finish with fresh lime juice.
Eden Strong tip: Make extra chicken and rice for an easy next-day lunch.$q$),
  ($q$Dinners$q$, 617, $q$Turkey Meatballs with Marinara$q$, 450, 40, $q$1 serving$q$, $q$5 oz lean ground turkey
2 tbsp breadcrumbs
1 tbsp egg white
Garlic, oregano, and pepper
¾ cup marinara
1 cup cooked zucchini noodles or ¾ cup cooked pasta$q$, $q$Mix turkey, breadcrumbs, egg white, and seasonings; form meatballs.
Bake at 400°F / 205°C until the center reaches 165°F / 74°C.
Warm in marinara and serve with zucchini noodles or pasta.
Eden Strong tip: Choose pasta when you need more workout fuel; zucchini noodles keep the meal lighter.$q$),
  ($q$Dinners$q$, 618, $q$Sheet-Pan Salmon & Potatoes$q$, 500, 35, $q$1 serving$q$, $q$5 oz salmon fillet
6 oz baby potatoes, halved
1–2 cups green beans or broccoli
1 tsp olive oil
Lemon, dill, garlic, pepper$q$, $q$Toss potatoes and vegetables with oil and seasonings; roast at 425°F / 220°C until nearly tender.
Add salmon and lemon; roast until salmon reaches 145°F / 63°C or flakes easily.
Serve with fresh dill and lemon.
Eden Strong tip: Salmon provides omega-3 fats; calorie-conscious does not mean fat-free.$q$),
  ($q$Dinners$q$, 619, $q$Lean Beef & Broccoli Stir-Fry$q$, 460, 38, $q$1 serving$q$, $q$5 oz lean sirloin, thinly sliced
2 cups broccoli
½ cup cooked rice
1 tbsp low-sodium soy sauce
Garlic, ginger, rice vinegar
1 tsp cornstarch mixed with 2 tbsp water
Cooking spray or 1 tsp oil$q$, $q$Sear beef in a hot pan until browned; remove briefly.
Stir-fry broccoli with garlic and ginger, adding a splash of water to steam.
Return beef to pan; add soy, vinegar, and cornstarch slurry. Simmer until glossy and beef is cooked to preference.
Serve over rice.
Eden Strong tip: Slice beef thinly across the grain for a more tender result.$q$),
  ($q$Desserts$q$, 620, $q$Chocolate Cheesecake Yogurt Cup$q$, 180, 20, $q$1 serving$q$, $q$¾ cup plain nonfat Greek yogurt
1 tsp cocoa powder
½ tsp vanilla
1–2 tsp powdered sweetener or sweetener of choice
1 tsp mini chocolate chips, optional$q$, $q$Whisk yogurt, cocoa, vanilla, and sweetener until smooth.
Chill for 10 minutes and top with chocolate chips if using.
Eden Strong tip: A little espresso powder intensifies the chocolate flavor.$q$),
  ($q$Desserts$q$, 621, $q$Strawberries & Vanilla Cheesecake Dip$q$, 170, 18, $q$1 serving$q$, $q$½ cup low-fat cottage cheese
¼ cup nonfat Greek yogurt
½ tsp vanilla
Sweetener to taste
1 cup strawberries$q$, $q$Blend cottage cheese, yogurt, vanilla, and sweetener until smooth.
Serve as a dip for sliced strawberries.
Eden Strong tip: Blending makes cottage cheese creamy and cheesecake-like.$q$),
  ($q$Desserts$q$, 622, $q$Frozen Banana Protein Bites$q$, 190, 12, $q$1 serving$q$, $q$½ medium banana, sliced
¼ cup Greek yogurt
1 tsp peanut butter
1 tsp mini chocolate chips$q$, $q$Stir peanut butter into yogurt.
Sandwich a little yogurt mixture between banana slices or spoon it on top.
Sprinkle with chocolate chips and freeze until firm.
Eden Strong tip: Let sit for 2–3 minutes before eating for a softer texture.$q$),
  ($q$Desserts$q$, 623, $q$Apple Cinnamon Protein Crumble for One$q$, 230, 18, $q$1 serving$q$, $q$1 small apple, diced
¼ cup rolled oats
½ scoop vanilla protein powder
1 tbsp powdered peanut butter
Cinnamon
1–2 tbsp water$q$, $q$Place apple and cinnamon in a small oven-safe dish with a splash of water; microwave 1–2 minutes to soften.
Mix oats, protein powder, powdered peanut butter, and enough water to make crumbs.
Scatter topping over apple and bake at 350°F / 175°C for 10–15 minutes, or until golden.
Eden Strong tip: Check that the topping does not dry out; add a teaspoon of water if needed.$q$),
  ($q$Lunches$q$, 624, $q$Turkey Burrito Meal-Prep Bowls$q$, null, 40, $q$Makes 7 bowls$q$, $q$3 lb ground turkey
3 cups dry rice
3 cans black or pinto beans, drained and rinsed
1-2 bags frozen vegetables
Taco seasoning, pepper and garlic
A little oil
Salsa or hot sauce, if you have it$q$, $q$Cook the rice.
Brown the turkey in a large pan until it reaches 165°F; season with taco seasoning, pepper, garlic and a splash of water.
Heat the beans and vegetables.
Divide rice, turkey, beans and vegetables among 7 containers, about 4-5 oz cooked turkey plus ½ cup beans per bowl. Stretch the meat with beans rather than making the bowls mostly rice.$q$),
  ($q$Dinners$q$, 625, $q$Garlic-Herb Pork & Potatoes$q$, null, 35, $q$Makes 4 servings$q$, $q$2 lb pork tenderloin or lean pork loin
About 2 lb potatoes
1 bag frozen vegetables
Oil, garlic, paprika and Italian herbs
Salt and pepper$q$, $q$Cut potatoes into bite-size pieces, toss lightly with oil and seasoning, and roast at 425°F for about 25-35 minutes, turning once.
Season pork with garlic, paprika, herbs, salt and pepper; roast until the thickest part reaches 145°F, then rest at least 3 minutes. Cooking time varies by cut and thickness.
Steam the vegetables and portion into 4 containers.$q$),
  ($q$Dinners$q$, 626, $q$Beef Tomato Pasta$q$, null, 35, $q$Makes 3 servings$q$, $q$1 lb ground beef
1 lb pasta
1 jar tomato sauce
Garlic, pepper and Italian herbs
Frozen vegetables (optional)$q$, $q$Boil the pasta.
Brown the beef until it reaches 160°F; drain excess fat if needed.
Add tomato sauce, herbs, garlic and a little pasta water. Stir through the pasta and vegetables.
Divide into 3 portions.$q$),
  ($q$Breakfasts$q$, 627, $q$Egg & Potato Veggie Scramble$q$, null, 20, $q$1 serving$q$, $q$2 eggs
Diced cooked potato
Frozen vegetables
A little cheese (optional)$q$, $q$Cook the potato and vegetables in a lightly oiled pan until hot.
Add 2 beaten eggs and scramble until set; add a little cheese if you have it.
Pair with milk or Greek yogurt for more protein. To meal prep, make 4 at once.$q$),
  ($q$Breakfasts$q$, 628, $q$Banana Overnight Oats with Greek Yogurt$q$, null, 22, $q$1 serving$q$, $q$½ cup old-fashioned oats
¾ cup milk
½ cup plain Greek yogurt
Sliced banana
1 tbsp peanut butter (optional)$q$, $q$Combine oats, milk, yogurt and banana in a jar.
Refrigerate overnight. Stir in peanut butter if you like.
Eat cold or warm gently.$q$);

insert into recipes (category, sort_order, title, calories, protein, servings, ingredients, directions)
select m.category, m.sort_order, m.title, m.calories, m.protein, m.servings, m.ingredients, m.directions
from more_recipes m
where not exists (select 1 from recipes r where lower(r.title) = lower(m.title) and r.edition is null);
