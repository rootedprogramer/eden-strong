-- Eden Strong programs, written originally for Eden Strong:
--   Fearfully Made (gym): 4 strength days + recovery walk + optional Saturday
--   Strength & Dignity (home): 3 full-body days + walk & restore + sweat session
-- Replaces the earlier versions of both programs. Eden Strong only (edition = 'women').
-- Safe to run again.

alter table workout_programs  add column if not exists guide text;
alter table workout_programs  add column if not exists track text;
alter table workout_programs  add column if not exists level_key text;
alter table workout_programs  add column if not exists location text default 'gym';
alter table workout_programs  add column if not exists edition text;
alter table program_days      add column if not exists day_label text;
alter table program_days      add column if not exists rest_note text;
alter table program_exercises add column if not exists note text;
alter table program_exercises add column if not exists section text default 'workout';

delete from workout_programs where title like 'Fearfully Made -%' or title like 'Strength & Dignity -%';

do $$
declare
  prog uuid;
  d uuid;
begin

  insert into workout_programs (title, description, weeks, days_per_week, level, sort_order, track, level_key, location, edition, guide)
  values ($q$Fearfully Made - Gym$q$, $q$I will praise thee; for I am fearfully and wonderfully made (Psalm 139:14). Four strength days in the gym (two lower, two upper), a recovery walk, and an optional sweat session, built to make you stronger week by week for 8 weeks.$q$, 8, 6, 'Experienced', 60, $q$Fearfully Made$q$, 'experienced', 'gym', 'women', $q$How the 8 weeks work
Weeks 1-2: learn the moves. Pick weights where the last 2-3 reps feel challenging but clean.
Weeks 3-6: add a little weight (or one rep) each week when every set felt smooth.
Week 7: your strongest week.
Week 8: lighter week. Use about 70% of your week-7 weights so your body can recover, then start again.

Supersets (A, B, C): do one set of each exercise back to back, rest 60-90 seconds, and repeat.

Rest: 2 minutes after main lifts (the first one or two each day), 60-90 seconds after the rest.

Saturday is optional. Do it if you have the time and energy.$q$) returning id into prog;

  insert into program_days (program_id, day_number, day_label, title) values (prog, 1, 'Monday', $q$Lower Strength: Glutes & Quads$q$) returning id into d;
  insert into program_exercises (program_day_id, name, sets, reps, note, section, superset_group, sort_order) values
    (d, $q$Incline Walk or Bike$q$, 1, $q$5 min$q$, null, 'warmup', null, 1),
    (d, $q$90/90 Breathing$q$, 1, $q$5 breaths$q$, $q$Lie on your back, knees bent. Breathe in and let your ribs and belly widen; breathe out and gently lift your pelvic floor and draw your belly in.$q$, 'mobility', null, 2),
    (d, $q$World's Greatest Stretch$q$, 1, $q$4 each side$q$, null, 'mobility', null, 3),
    (d, $q$Hip Airplane (hold support)$q$, 1, $q$5 each side$q$, null, 'mobility', null, 4),
    (d, $q$Mini-Band Lateral Walk$q$, 2, $q$10 steps each way$q$, null, 'activation', null, 5),
    (d, $q$Glute Bridge$q$, 2, $q$15$q$, null, 'activation', null, 6),
    (d, $q$Barbell Back Squat or Goblet Squat$q$, 4, $q$6-8$q$, $q$Rest 2 minutes. Add weight when all sets feel smooth.$q$, 'workout', null, 7),
    (d, $q$Barbell Hip Thrust$q$, 4, $q$8-10$q$, $q$Pause 1 second at the top.$q$, 'workout', null, 8),
    (d, $q$DB Reverse Lunge$q$, 3, $q$10 each leg$q$, null, 'workout', 'A', 9),
    (d, $q$Cable Pull-Through$q$, 3, $q$12$q$, null, 'workout', 'A', 10),
    (d, $q$Leg Press (feet high)$q$, 3, $q$12$q$, null, 'workout', 'B', 11),
    (d, $q$Seated Hip Abduction Machine$q$, 3, $q$15$q$, null, 'workout', 'B', 12),
    (d, $q$Standing Calf Raise$q$, 3, $q$15$q$, null, 'workout', null, 13),
    (d, $q$Half-Kneeling Hip Flexor Stretch$q$, 1, $q$45 sec each side$q$, null, 'stretch', null, 14),
    (d, $q$Figure-4 Glute Stretch$q$, 1, $q$45 sec each side$q$, null, 'stretch', null, 15),
    (d, $q$Supported Deep Squat Hold$q$, 1, $q$45 sec$q$, null, 'stretch', null, 16);

  insert into program_days (program_id, day_number, day_label, title) values (prog, 2, 'Tuesday', $q$Upper Strength: Back & Shoulders$q$) returning id into d;
  insert into program_exercises (program_day_id, name, sets, reps, note, section, superset_group, sort_order) values
    (d, $q$Rower$q$, 1, $q$5 min$q$, null, 'warmup', null, 1),
    (d, $q$Band Pull-Apart$q$, 2, $q$15$q$, null, 'mobility', null, 2),
    (d, $q$Open Book Rotation$q$, 1, $q$8 each side$q$, null, 'mobility', null, 3),
    (d, $q$Wall Slide$q$, 2, $q$10$q$, null, 'mobility', null, 4),
    (d, $q$Lat Pulldown$q$, 4, $q$8-10$q$, null, 'workout', null, 5),
    (d, $q$Chest-Supported DB Row$q$, 3, $q$10$q$, null, 'workout', null, 6),
    (d, $q$Seated DB Shoulder Press$q$, 3, $q$8-10$q$, null, 'workout', 'A', 7),
    (d, $q$Cable Face Pull$q$, 3, $q$15$q$, null, 'workout', 'A', 8),
    (d, $q$Single-Arm Cable Lateral Raise$q$, 3, $q$12 each arm$q$, null, 'workout', 'B', 9),
    (d, $q$Reverse Pec Deck$q$, 3, $q$15$q$, null, 'workout', 'B', 10),
    (d, $q$Incline Push-Up$q$, 2, $q$As many as you can with good form$q$, null, 'workout', null, 11),
    (d, $q$Dead Bug$q$, 3, $q$8 each side$q$, $q$Keep your low back gently pressed to the floor.$q$, 'workout', null, 12),
    (d, $q$Kneeling Lat Stretch$q$, 1, $q$45 sec$q$, null, 'stretch', null, 13),
    (d, $q$Cross-Body Shoulder Stretch$q$, 1, $q$30 sec each side$q$, null, 'stretch', null, 14),
    (d, $q$Wall Pec Stretch$q$, 1, $q$30 sec each side$q$, null, 'stretch', null, 15);

  insert into program_days (program_id, day_number, day_label, title) values (prog, 3, 'Wednesday', $q$Active Recovery$q$) returning id into d;
  insert into program_exercises (program_day_id, name, sets, reps, note, section, superset_group, sort_order) values
    (d, $q$Outdoor Walk$q$, 1, $q$30-45 min$q$, $q$Conversational pace. Pray, listen to worship, or call a friend.$q$, 'cardio', null, 1),
    (d, $q$Cat to Child Flow$q$, 1, $q$1 min$q$, null, 'stretch', null, 2),
    (d, $q$Low Lunge Reach$q$, 1, $q$30 sec each side$q$, null, 'stretch', null, 3),
    (d, $q$Supine Twist$q$, 1, $q$30 sec each side$q$, null, 'stretch', null, 4),
    (d, $q$Legs Up the Wall$q$, 1, $q$2 min$q$, null, 'stretch', null, 5);

  insert into program_days (program_id, day_number, day_label, title) values (prog, 4, 'Thursday', $q$Lower: Hamstrings & Single-Leg$q$) returning id into d;
  insert into program_exercises (program_day_id, name, sets, reps, note, section, superset_group, sort_order) values
    (d, $q$Stair Climber$q$, 1, $q$5 min$q$, null, 'warmup', null, 1),
    (d, $q$Leg Swings, Front and Side$q$, 1, $q$10 each$q$, null, 'mobility', null, 2),
    (d, $q$Spiderman Lunge with Reach$q$, 1, $q$5 each side$q$, null, 'mobility', null, 3),
    (d, $q$Glute Bridge March$q$, 2, $q$10 each side$q$, null, 'mobility', null, 4),
    (d, $q$Barbell Romanian Deadlift$q$, 4, $q$8$q$, $q$Soft knees, hinge at the hips, keep the bar close.$q$, 'workout', null, 5),
    (d, $q$Bulgarian Split Squat$q$, 3, $q$8 each leg$q$, null, 'workout', null, 6),
    (d, $q$Lying Leg Curl$q$, 3, $q$10-12$q$, null, 'workout', 'A', 7),
    (d, $q$45-Degree Back Extension (glute focus)$q$, 3, $q$12$q$, null, 'workout', 'A', 8),
    (d, $q$DB Step-Up$q$, 3, $q$10 each leg$q$, null, 'workout', 'B', 9),
    (d, $q$Kettlebell Swing$q$, 3, $q$15$q$, null, 'workout', 'B', 10),
    (d, $q$Seated Calf Raise$q$, 3, $q$15$q$, null, 'workout', null, 11),
    (d, $q$Strap Hamstring Stretch$q$, 1, $q$45 sec each side$q$, null, 'stretch', null, 12),
    (d, $q$Happy Baby$q$, 1, $q$45 sec$q$, null, 'stretch', null, 13),
    (d, $q$Butterfly Stretch$q$, 1, $q$45 sec$q$, null, 'stretch', null, 14);

  insert into program_days (program_id, day_number, day_label, title) values (prog, 5, 'Friday', $q$Upper: Chest, Arms & Core$q$) returning id into d;
  insert into program_exercises (program_day_id, name, sets, reps, note, section, superset_group, sort_order) values
    (d, $q$Elliptical$q$, 1, $q$5 min$q$, null, 'warmup', null, 1),
    (d, $q$Scapular Push-Up$q$, 2, $q$10$q$, null, 'mobility', null, 2),
    (d, $q$Quadruped Thoracic Rotation$q$, 1, $q$8 each side$q$, null, 'mobility', null, 3),
    (d, $q$Band External Rotation$q$, 2, $q$12 each arm$q$, null, 'mobility', null, 4),
    (d, $q$DB Bench Press$q$, 4, $q$8-10$q$, null, 'workout', null, 5),
    (d, $q$Seated Cable Row$q$, 3, $q$10$q$, null, 'workout', null, 6),
    (d, $q$Incline DB Fly$q$, 3, $q$12$q$, null, 'workout', 'A', 7),
    (d, $q$EZ-Bar Curl$q$, 3, $q$10$q$, null, 'workout', 'A', 8),
    (d, $q$Rope Overhead Triceps Extension$q$, 3, $q$12$q$, null, 'workout', 'B', 9),
    (d, $q$DB Hammer Curl$q$, 3, $q$12$q$, null, 'workout', 'B', 10),
    (d, $q$Pallof Press$q$, 2, $q$10 each side$q$, null, 'workout', 'C', 11),
    (d, $q$Side Plank$q$, 2, $q$30 sec each side$q$, null, 'workout', 'C', 12),
    (d, $q$Bird Dog$q$, 2, $q$8 each side$q$, null, 'workout', 'C', 13),
    (d, $q$Bike Intervals$q$, 1, $q$10 min$q$, $q$30 seconds hard, 90 seconds easy.$q$, 'cardio', null, 14),
    (d, $q$Child's Pose with Side Reach$q$, 1, $q$30 sec each side$q$, null, 'stretch', null, 15),
    (d, $q$Overhead Triceps Stretch$q$, 1, $q$30 sec each side$q$, null, 'stretch', null, 16),
    (d, $q$Wrist and Forearm Stretch$q$, 1, $q$30 sec$q$, null, 'stretch', null, 17);

  insert into program_days (program_id, day_number, day_label, title) values (prog, 6, 'Saturday', $q$Optional: Sweat & Stretch$q$) returning id into d;
  insert into program_exercises (program_day_id, name, sets, reps, note, section, superset_group, sort_order) values
    (d, $q$Easy Bike or Walk$q$, 1, $q$5 min$q$, null, 'warmup', null, 1),
    (d, $q$KB Goblet Squat$q$, 3, $q$12$q$, null, 'workout', 'A', 2),
    (d, $q$Battle Rope Waves$q$, 3, $q$30 sec$q$, null, 'workout', 'A', 3),
    (d, $q$Walking Lunge$q$, 3, $q$10 each leg$q$, null, 'workout', 'A', 4),
    (d, $q$Mountain Climber$q$, 3, $q$30 sec$q$, null, 'workout', 'A', 5),
    (d, $q$Full-Body Stretch Flow$q$, 1, $q$10 min$q$, $q$Hold each stretch that feels tight for 30-45 seconds.$q$, 'stretch', null, 6);

  insert into workout_programs (title, description, weeks, days_per_week, level, sort_order, track, level_key, location, edition, guide)
  values ($q$Strength & Dignity - Home$q$, $q$Strength and honour are her clothing (Proverbs 31:25). Three full-body dumbbell workouts, a walk-and-restore day, and a sweat session you can do at home, with rest built in. Friendly for busy moms.$q$, 8, 5, 'At home', 61, $q$Strength & Dignity$q$, 'home', 'home', 'women', $q$You need: a few pairs of dumbbells (or one adjustable set), a mini band, and a sturdy bench, step, or couch.

How the 8 weeks work
Weeks 1-2: learn the moves with a weight you can control.
Weeks 3-6: when every set feels smooth, use a heavier dumbbell, add reps, or slow down the lowering part.
Week 8: an easier week so your body can recover, then start again.

Supersets (A, B): do one set of each back to back, rest 60 seconds, and repeat.

Thursday and Sunday are rest days. Rest is part of the plan, not a break from it.

New mom? Wait until your doctor clears you for exercise. If you notice leaking, pelvic heaviness, or your belly doming down the middle during an exercise, scale it back and talk with your doctor or a pelvic floor physical therapist.$q$) returning id into prog;

  insert into program_days (program_id, day_number, day_label, title) values (prog, 1, 'Monday', $q$Full Body A: Lower Focus$q$) returning id into d;
  insert into program_exercises (program_day_id, name, sets, reps, note, section, superset_group, sort_order) values
    (d, $q$March and Arm Swings$q$, 1, $q$3 min$q$, null, 'warmup', null, 1),
    (d, $q$90/90 Breathing$q$, 1, $q$5 breaths$q$, $q$Lie on your back, knees bent. Breathe in and let your ribs and belly widen; breathe out and gently lift your pelvic floor and draw your belly in.$q$, 'mobility', null, 2),
    (d, $q$Bodyweight Squat to Reach$q$, 1, $q$10$q$, null, 'mobility', null, 3),
    (d, $q$Hip Circles$q$, 1, $q$8 each direction$q$, null, 'mobility', null, 4),
    (d, $q$Banded Glute Bridge$q$, 2, $q$15$q$, null, 'activation', null, 5),
    (d, $q$DB Goblet Squat$q$, 4, $q$10$q$, null, 'workout', null, 6),
    (d, $q$DB Hip Thrust (back on couch or bench)$q$, 3, $q$12$q$, $q$Pause 1 second at the top.$q$, 'workout', null, 7),
    (d, $q$DB Reverse Lunge$q$, 3, $q$10 each leg$q$, null, 'workout', 'A', 8),
    (d, $q$Band Pull-Apart$q$, 3, $q$15$q$, null, 'workout', 'A', 9),
    (d, $q$DB Bent-Over Row$q$, 3, $q$10$q$, null, 'workout', 'B', 10),
    (d, $q$Push-Up (hands on a bench if needed)$q$, 3, $q$As many as you can with good form$q$, null, 'workout', 'B', 11),
    (d, $q$Dead Bug$q$, 3, $q$8 each side$q$, null, 'workout', null, 12),
    (d, $q$Figure-4 Glute Stretch$q$, 1, $q$45 sec each side$q$, null, 'stretch', null, 13),
    (d, $q$Child's Pose$q$, 1, $q$45 sec$q$, null, 'stretch', null, 14);

  insert into program_days (program_id, day_number, day_label, title) values (prog, 2, 'Tuesday', $q$Walk & Restore$q$) returning id into d;
  insert into program_exercises (program_day_id, name, sets, reps, note, section, superset_group, sort_order) values
    (d, $q$Brisk Walk$q$, 1, $q$30 min$q$, $q$Outside if you can. Strollers count.$q$, 'cardio', null, 1),
    (d, $q$90/90 Breathing$q$, 1, $q$1 min$q$, $q$Lie on your back, knees bent. Breathe in and let your ribs and belly widen; breathe out and gently lift your pelvic floor and draw your belly in.$q$, 'stretch', null, 2),
    (d, $q$Cat to Child Flow$q$, 1, $q$1 min$q$, null, 'stretch', null, 3),
    (d, $q$Low Lunge Reach$q$, 1, $q$30 sec each side$q$, null, 'stretch', null, 4),
    (d, $q$Supine Twist$q$, 1, $q$30 sec each side$q$, null, 'stretch', null, 5);

  insert into program_days (program_id, day_number, day_label, title) values (prog, 3, 'Wednesday', $q$Full Body B: Upper Focus$q$) returning id into d;
  insert into program_exercises (program_day_id, name, sets, reps, note, section, superset_group, sort_order) values
    (d, $q$Step Jacks$q$, 1, $q$3 min$q$, null, 'warmup', null, 1),
    (d, $q$Wall Slide$q$, 2, $q$10$q$, null, 'mobility', null, 2),
    (d, $q$Open Book Rotation$q$, 1, $q$8 each side$q$, null, 'mobility', null, 3),
    (d, $q$DB Floor Press$q$, 4, $q$10$q$, null, 'workout', null, 4),
    (d, $q$One-Arm DB Row (hand on bench)$q$, 3, $q$10 each arm$q$, null, 'workout', null, 5),
    (d, $q$DB Arnold Press$q$, 3, $q$10$q$, null, 'workout', 'A', 6),
    (d, $q$Band Face Pull$q$, 3, $q$15$q$, null, 'workout', 'A', 7),
    (d, $q$DB Hammer Curl$q$, 3, $q$12$q$, null, 'workout', 'B', 8),
    (d, $q$Bench Dip (knees bent)$q$, 3, $q$10$q$, null, 'workout', 'B', 9),
    (d, $q$DB Romanian Deadlift$q$, 3, $q$12$q$, null, 'workout', null, 10),
    (d, $q$Side Plank (knees down if needed)$q$, 2, $q$30 sec each side$q$, null, 'workout', null, 11),
    (d, $q$Cross-Body Shoulder Stretch$q$, 1, $q$30 sec each side$q$, null, 'stretch', null, 12),
    (d, $q$Overhead Triceps Stretch$q$, 1, $q$30 sec each side$q$, null, 'stretch', null, 13);

  insert into program_days (program_id, day_number, day_label, title) values (prog, 4, 'Friday', $q$Full Body C: Glutes & Core$q$) returning id into d;
  insert into program_exercises (program_day_id, name, sets, reps, note, section, superset_group, sort_order) values
    (d, $q$March in Place with Knee Lifts$q$, 1, $q$3 min$q$, null, 'warmup', null, 1),
    (d, $q$Leg Swings, Front and Side$q$, 1, $q$10 each$q$, null, 'mobility', null, 2),
    (d, $q$Glute Bridge March$q$, 2, $q$10 each side$q$, null, 'mobility', null, 3),
    (d, $q$Mini-Band Lateral Walk$q$, 2, $q$10 steps each way$q$, null, 'activation', null, 4),
    (d, $q$DB Split Squat$q$, 3, $q$10 each leg$q$, null, 'workout', null, 5),
    (d, $q$Single-Leg Glute Bridge$q$, 3, $q$12 each leg$q$, null, 'workout', null, 6),
    (d, $q$DB Step-Up (sturdy step or stair)$q$, 3, $q$10 each leg$q$, null, 'workout', null, 7),
    (d, $q$Side-Lying Hip Abduction$q$, 3, $q$15 each side$q$, null, 'workout', 'A', 8),
    (d, $q$Frog Pump$q$, 3, $q$20$q$, null, 'workout', 'A', 9),
    (d, $q$Bear Hold$q$, 3, $q$20 sec$q$, null, 'workout', 'B', 10),
    (d, $q$Reverse Crunch$q$, 3, $q$12$q$, null, 'workout', 'B', 11),
    (d, $q$Happy Baby$q$, 1, $q$45 sec$q$, null, 'stretch', null, 12),
    (d, $q$Butterfly Stretch$q$, 1, $q$45 sec$q$, null, 'stretch', null, 13);

  insert into program_days (program_id, day_number, day_label, title) values (prog, 5, 'Saturday', $q$Sweat Session$q$) returning id into d;
  insert into program_exercises (program_day_id, name, sets, reps, note, section, superset_group, sort_order) values
    (d, $q$Easy March$q$, 1, $q$3 min$q$, null, 'warmup', null, 1),
    (d, $q$DB Thruster$q$, 4, $q$10$q$, null, 'workout', 'A', 2),
    (d, $q$Mountain Climber$q$, 4, $q$30 sec$q$, null, 'workout', 'A', 3),
    (d, $q$Lateral Step or Skater Hop$q$, 4, $q$16$q$, $q$Step side to side for a low-impact version.$q$, 'workout', 'A', 4),
    (d, $q$Plank Shoulder Tap$q$, 4, $q$20$q$, null, 'workout', 'A', 5),
    (d, $q$Family Walk or Bike Ride$q$, 1, $q$20-30 min$q$, $q$Optional, and the more fun the better.$q$, 'cardio', null, 6),
    (d, $q$Full-Body Stretch Flow$q$, 1, $q$10 min$q$, null, 'stretch', null, 7);

end $$;

select title, days_per_week, location from workout_programs where title like 'Fearfully Made -%' or title like 'Strength & Dignity -%';
