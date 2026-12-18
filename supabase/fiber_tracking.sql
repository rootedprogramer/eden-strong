-- Fiber tracking: a fiber column on logged meals and on nutrition goals.
-- Run after recipe_macros.sql (which adds fiber to recipes).
alter table meal_logs add column if not exists fiber numeric;
alter table nutrition_goals add column if not exists fiber numeric;
alter table recipes add column if not exists fiber numeric;
