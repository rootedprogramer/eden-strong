-- Calorie target: keeps each member's answers (height, weight, activity, goal, pace)
-- so the target screen opens where they left off. Safe to run again.
alter table nutrition_goals add column if not exists target jsonb;
