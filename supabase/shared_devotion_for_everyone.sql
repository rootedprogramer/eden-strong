-- Day 2 of the shared devotions (the ones Fidoryn and Everlasting Love read)
-- quoted Proverbs 31 and named Eden Strong. Eden Strong has its own devotional,
-- so this swaps the shared day 2 for a verse that fits every brand.
-- Safe to run more than once.
update daily_devotions
set scripture_ref = 'Psalm 18:32',
    scripture_text = 'It is God that girdeth me with strength, and maketh my way perfect.',
    reflection = 'Strength here isn''t a body type or a personal record. It''s something God straps on you, like a belt, before the day asks anything of you. And notice what comes with it: a way made sure. Not strength for its own sake, but strength that lets you walk steady and unafraid into what''s ahead.',
    prompt = 'What would it look like to let God "gird" you with strength today, before you need it?'
where day_number = 2
  and edition is null
  and scripture_ref = 'Proverbs 31:25';
