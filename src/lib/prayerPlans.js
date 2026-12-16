// Prayer plans. Original writing; scripture is KJV (public domain).
// Written for Eden Strong; MEN below swaps the steps that speak to women
// so Fidoryn reads as written for men.
// Each step: title, the verse it prays through, a short reflection, and prompts.

export const PRAYER_PLANS = [
  {
    id: 'lords-prayer',
    title: 'The Lord’s Prayer',
    script: 'Our Father',
    ref: 'Matthew 6:9–13',
    intro: 'When the disciples asked Jesus to teach them to pray, He gave them this. Not just words to recite, but a path to walk. Take each line slowly and make it your own.',
    steps: [
      { title: 'Come as His daughter', verse: 'Our Father which art in heaven.', ref: 'Matthew 6:9', reflect: 'Jesus starts with a relationship, not a request. You are not approaching a distant ruler. You are a daughter coming home to a Father who is glad to see you.', prompts: ['Tell Him plainly how you are coming to Him today.', 'Thank Him for one way He has fathered you well.', 'Ask Him to quiet everything else for these few minutes.'] },
      { title: 'Worship His name', verse: 'Hallowed be thy name.', ref: 'Matthew 6:9', reflect: 'Before you ask for anything, look up. His names tell you who He is: your Provider, your Peace, your Healer, the God who sees you.', prompts: ['Thank Him for one way He has provided this week.', 'Tell Him which of His names you need most today.', 'Worship Him for who He is, not only what He gives.'] },
      { title: 'Surrender to His will', verse: 'Thy kingdom come. Thy will be done in earth, as it is in heaven.', ref: 'Matthew 6:10', reflect: 'This is the bravest line in the prayer. You are inviting His plans to win over yours, in your home, your body, your work, and your calendar.', prompts: ['Name one plan you are holding tightly, and open your hands.', 'Ask for His will in your family and your day.', 'Pray for His kingdom to come in your church and city.'] },
      { title: 'Trust Him for today', verse: 'Give us this day our daily bread.', ref: 'Matthew 6:11', reflect: 'Daily bread means enough for today. God invites you to bring Him your real, ordinary needs, and to trust Him one day at a time.', prompts: ['Bring Him today’s needs: money, energy, wisdom, rest.', 'Ask Him to nourish your body and your soul today.', 'Thank Him for provision you might have overlooked.'] },
      { title: 'Forgive and be forgiven', verse: 'And forgive us our debts, as we forgive our debtors.', ref: 'Matthew 6:12', reflect: 'Grace flows in and grace flows out. Receive His forgiveness fully, then ask Him for the strength to release the people who owe you.', prompts: ['Confess anything weighing on your heart.', 'Receive His forgiveness. You do not have to earn it.', 'Name anyone you need to release, and hand the debt to God.'] },
      { title: 'Ask for His protection', verse: 'And lead us not into temptation, but deliver us from evil.', ref: 'Matthew 6:13', reflect: 'You do not have to fight alone. Ask God to guard your steps, your mind, and your home, and to lead you away from what would harm you.', prompts: ['Name the temptations you face most often.', 'Ask Him to protect your children and your household.', 'Pray for wisdom to see the way of escape He provides.'] },
      { title: 'End in praise', verse: 'For thine is the kingdom, and the power, and the glory, for ever. Amen.', ref: 'Matthew 6:13', reflect: 'The prayer ends where it began: with God. Whatever you have brought Him, He is able, and He is good.', prompts: ['Praise Him for His power over what you prayed about.', 'Thank Him for listening to you today.', 'Close with your own “Amen,” meaning “so be it.”'] },
    ],
  },
  {
    id: 'praying-scripture',
    title: 'Praying Scripture',
    script: 'His promises',
    ref: 'For every season',
    intro: 'When you pray God’s own words back to Him, you stand on His promises instead of your worries. Choose the prayer that fits your season today, or pray through them all.',
    steps: [
      { title: 'When you doubt your worth', verse: 'I will praise thee; for I am fearfully and wonderfully made: marvellous are thy works; and that my soul knoweth right well.', ref: 'Psalm 139:14', reflect: 'God formed you with intention. Your worth was settled before you accomplished anything, and it does not change with the mirror or the scale.', prompts: ['Thank Him for one thing about how He made you.', 'Ask Him to help your soul “know right well” that you are His work.', 'Replace one critical thought with this verse.'] },
      { title: 'When you need strength', verse: 'Strength and honour are her clothing; and she shall rejoice in time to come.', ref: 'Proverbs 31:25', reflect: 'Strength is something God clothes you in. You can face what is ahead with peace, even joy, because He goes before you.', prompts: ['Tell Him where you feel weak right now.', 'Ask Him to clothe you with strength for today.', 'Pray for the ability to laugh at the days to come.'] },
      { title: 'When you are weary', verse: 'He giveth power to the faint; and to them that have no might he increaseth strength.', ref: 'Isaiah 40:29', reflect: 'Being tired is not failure. God promises power to the faint, not just to the strong. Come to Him empty and let Him fill you.', prompts: ['Be honest about how tired you are.', 'Ask Him for renewed strength in body and spirit.', 'Ask what you can set down so you can rest.'] },
      { title: 'When you are anxious', verse: 'Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.', ref: 'Philippians 4:6', reflect: 'Every worry is an invitation to pray. Name each one, thank Him for His faithfulness, and let His peace guard your heart and mind.', prompts: ['Name each worry, one at a time.', 'Thank Him for a way He has been faithful before.', 'Ask for the peace that passes understanding.'] },
      { title: 'For your motherhood', verse: 'He shall feed his flock like a shepherd: he shall gather the lambs with his arm, and carry them in his bosom, and shall gently lead those that are with young.', ref: 'Isaiah 40:11', reflect: 'God is especially gentle with mothers. He carries your little ones and leads you tenderly, in pregnancy, the newborn days, and every season after.', prompts: ['Lift each of your children to Him by name.', 'Ask Him to lead you gently in your motherhood.', 'Give Him the guilt or fear you carry as a mom.'] },
      { title: 'For your body', verse: 'What? know ye not that your body is the temple of the Holy Ghost which is in you, which ye have of God, and ye are not your own?', ref: '1 Corinthians 6:19', reflect: 'Your body is a dwelling place for God’s Spirit. Caring for it is worship, not vanity. Rest, nourishment, and movement can all honor Him.', prompts: ['Thank Him for what your body did for you today.', 'Ask for wisdom in how you eat, move, and rest.', 'Dedicate your workouts and meals to Him.'] },
    ],
  },
  {
    id: 'armor-of-god',
    title: 'The Armor of God',
    script: 'Stand firm',
    ref: 'Ephesians 6:13–18',
    intro: 'God gives you everything you need to stand. Pray on each piece of His armor, one at a time, before you step into your day.',
    steps: [
      { title: 'The belt of truth', verse: 'Stand therefore, having your loins girt about with truth.', ref: 'Ephesians 6:14', reflect: 'Truth holds everything else together. When lies come, about God, about you, about your future, His truth keeps you steady.', prompts: ['Ask Him to expose any lie you have believed.', 'Declare one truth from His Word over yourself.', 'Pray to be a woman of truth in your words.'] },
      { title: 'The breastplate of righteousness', verse: 'And having on the breastplate of righteousness.', ref: 'Ephesians 6:14', reflect: 'Your heart is guarded by His righteousness, not your performance. You stand because of what Jesus did.', prompts: ['Thank Him that you are made right through Jesus.', 'Ask Him to guard your heart today.', 'Pray for help choosing what is right in small things.'] },
      { title: 'Shoes of peace', verse: 'And your feet shod with the preparation of the gospel of peace.', ref: 'Ephesians 6:15', reflect: 'Wherever you walk today, you can carry His peace into it: your kitchen, your gym, your workplace, your hard conversations.', prompts: ['Ask Him to bring peace wherever you go today.', 'Pray for a relationship that needs peace.', 'Ask for a chance to share His good news.'] },
      { title: 'The shield of faith', verse: 'Above all, taking the shield of faith, wherewith ye shall be able to quench all the fiery darts of the wicked.', ref: 'Ephesians 6:16', reflect: 'Fear, discouragement, and accusation will come. Faith lifts the shield and says, “God is still who He says He is.”', prompts: ['Name the “fiery darts” you have been facing.', 'Tell God you choose to trust Him with each one.', 'Ask Him to increase your faith.'] },
      { title: 'The helmet of salvation', verse: 'And take the helmet of salvation.', ref: 'Ephesians 6:17', reflect: 'Your mind is guarded by the certainty that you belong to Him. Nothing can undo what Jesus has done for you.', prompts: ['Thank Him for saving you.', 'Ask Him to guard your thoughts today.', 'Bring any anxious thought under His truth.'] },
      { title: 'The sword of the Spirit', verse: 'And the sword of the Spirit, which is the word of God.', ref: 'Ephesians 6:17', reflect: 'Jesus answered temptation with Scripture. God’s Word is not only a shield but a sword. Speak it.', prompts: ['Choose one verse to carry with you today.', 'Speak it out loud over your situation.', 'Ask Him for a hunger for His Word.'] },
      { title: 'Praying always', verse: 'Praying always with all prayer and supplication in the Spirit.', ref: 'Ephesians 6:18', reflect: 'The armor is worn in prayer. Stay in conversation with God all day long, and remember the sisters standing beside you.', prompts: ['Invite Him into every part of your day.', 'Pray for a friend who is in a battle right now.', 'Ask Him to make you faithful in prayer.'] },
    ],
  },
  {
    id: 'jabez',
    title: 'The Prayer of Jabez',
    script: 'Bless me indeed',
    ref: '1 Chronicles 4:10',
    intro: 'Jabez asked boldly, and God answered. This short prayer teaches you to ask God for more of His blessing, more of His purpose, and more of His presence.',
    steps: [
      { title: 'Bless me indeed', verse: 'Oh that thou wouldest bless me indeed.', ref: '1 Chronicles 4:10', reflect: 'It is not selfish to ask God to bless you. He is a generous Father who loves to give good gifts to His children.', prompts: ['Ask Him to bless you in the ways He knows you need.', 'Thank Him for blessings already in your life.', 'Ask Him to make you a blessing to others.'] },
      { title: 'Enlarge my coast', verse: 'And enlarge my coast.', ref: '1 Chronicles 4:10', reflect: 'Ask God to widen your influence: more people to love, serve, and point to Him, in your home, your work, and your community.', prompts: ['Ask Him to expand your influence for His glory.', 'Pray over a dream He has placed in your heart.', 'Ask for open doors, and courage to walk through them.'] },
      { title: 'Thine hand be with me', verse: 'And that thine hand might be with me.', ref: '1 Chronicles 4:10', reflect: 'A bigger life needs a closer God. Ask for His hand to guide you, steady you, and give you strength for what He calls you to.', prompts: ['Ask for His presence in what you face this week.', 'Tell Him where you feel unqualified.', 'Thank Him that you do not do this alone.'] },
      { title: 'Keep me from evil', verse: 'And that thou wouldest keep me from evil, that it may not grieve me!', ref: '1 Chronicles 4:10', reflect: 'Jabez ended by asking for protection. God granted his request, and He hears yours too.', prompts: ['Ask Him to protect you and your family from harm.', 'Ask Him to keep you from choices that would grieve you.', 'Thank Him, like Jabez, for hearing you.'] },
    ],
  },
  {
    id: 'family',
    title: 'Praying for Your Family',
    script: 'As for me and my house',
    ref: 'Joshua 24:15',
    intro: 'Your prayers are one of the greatest gifts you can give the people you love. Cover your home, your husband, and your children with God’s Word.',
    steps: [
      { title: 'Your home', verse: 'Except the LORD build the house, they labour in vain that build it.', ref: 'Psalm 127:1', reflect: 'You cannot hold your home together on your own. Invite God to be its builder, its foundation, and its peace.', prompts: ['Invite God to be the center of your home.', 'Ask for peace and kindness within your walls.', 'Pray over the rhythms of your household.'] },
      { title: 'Your husband', verse: 'Watch ye, stand fast in the faith, quit you like men, be strong.', ref: '1 Corinthians 16:13', reflect: 'Pray for your husband, or for the husband God may bring, to stand firm, lead with love, and grow strong in faith.', prompts: ['Pray for his relationship with God.', 'Ask for wisdom, strength, and protection over him.', 'Ask God to grow love and unity between you.'] },
      { title: 'Your children', verse: 'And all thy children shall be taught of the LORD; and great shall be the peace of thy children.', ref: 'Isaiah 54:13', reflect: 'You are not raising them alone. God Himself promises to teach your children and give them peace.', prompts: ['Lift each child to God by name.', 'Ask Him to draw their hearts to Him early.', 'Pray for their friendships, health, and future.'] },
      { title: 'Serving together', verse: 'But as for me and my house, we will serve the LORD.', ref: 'Joshua 24:15', reflect: 'Make the choice Joshua made. Ask God to make your family a light to the people around you.', prompts: ['Choose again to serve the Lord with your household.', 'Ask Him how your family can serve others.', 'Pray for faith to be passed down for generations.'] },
      { title: 'Your extended family', verse: 'Believe on the Lord Jesus Christ, and thou shalt be saved, and thy house.', ref: 'Acts 16:31', reflect: 'Pray for parents, siblings, and relatives, especially any who do not yet know Jesus. God’s heart is for whole families.', prompts: ['Name family members who need Jesus.', 'Pray for healing in strained relationships.', 'Thank God for the family He has given you.'] },
    ],
  },
  {
    id: 'need-jesus',
    title: 'Praying for Those Who Need Jesus',
    script: 'Not willing that any should perish',
    ref: '2 Peter 3:9',
    intro: 'God longs for every person to know Him. Join His heart by praying for the people in your life who do not yet know Jesus.',
    steps: [
      { title: 'God’s heart for them', verse: 'The Lord is not slack concerning his promise… but is longsuffering to us-ward, not willing that any should perish, but that all should come to repentance.', ref: '2 Peter 3:9', reflect: 'God wants them to know Him even more than you do. Pray from that confidence, not from fear.', prompts: ['Write down the names of people you are praying for.', 'Thank God for His patience with them, and with you.', 'Ask Him to give you His love for each one.'] },
      { title: 'Draw them to Jesus', verse: 'No man can come to me, except the Father which hath sent me draw him.', ref: 'John 6:44', reflect: 'Salvation is God’s work. Ask the Father to draw each person to Jesus in His way and His timing.', prompts: ['Ask the Father to draw each person by name.', 'Pray for moments when they sense God near.', 'Surrender the timing to Him.'] },
      { title: 'Open their eyes', verse: 'To open their eyes, and to turn them from darkness to light.', ref: 'Acts 26:18', reflect: 'Ask God to open their eyes to His truth and His love, and to remove whatever is keeping them from seeing Jesus clearly.', prompts: ['Ask God to open their eyes and soften their hearts.', 'Pray against anything blinding them to the truth.', 'Pray for healing from hurts that keep them away.'] },
      { title: 'Send someone', verse: 'Pray ye therefore the Lord of the harvest, that he will send forth labourers into his harvest.', ref: 'Matthew 9:38', reflect: 'Ask God to place believers in their path: coworkers, neighbors, friends, and maybe you.', prompts: ['Ask God to send believers into their lives.', 'Ask if He wants to use you, and how.', 'Pray for courage and the right words.'] },
      { title: 'Be ready', verse: 'Be ready always to give an answer to every man that asketh you a reason of the hope that is in you with meekness and fear.', ref: '1 Peter 3:15', reflect: 'Your story of what God has done is one of the most powerful things you can share. Ask Him to prepare you for the conversation.', prompts: ['Thank God for your own story of faith.', 'Ask for gentleness and boldness together.', 'Pray for an open door this week.'] },
    ],
  },
];

// Fidoryn's versions of the steps that are written to women.
// Keyed by plan id, then step number (0 = first step).
const MEN = {
  'lords-prayer': {
    0: { title: 'Come as His son', reflect: 'Jesus starts with a relationship, not a request. You are not approaching a distant ruler. You are a son coming home to a Father who is glad to see you.' },
  },
  'praying-scripture': {
    1: {
      verse: 'It is God that girdeth me with strength, and maketh my way perfect.', ref: 'Psalm 18:32',
      reflect: 'Strength is something God straps on you. You can face what is ahead with a steady heart, because He goes before you and makes your way sure.',
      prompts: ['Tell Him where you feel weak right now.', 'Ask Him to gird you with strength for today.', 'Thank Him for a time He carried you through.'],
    },
    4: {
      title: 'For your fatherhood', verse: 'Like as a father pitieth his children, so the LORD pitieth them that fear him.', ref: 'Psalm 103:13',
      reflect: 'God shows you what a father is: patient, present, and kind. Let Him father you, so you can lead your children, or the young men watching you, the same way.',
      prompts: ['Lift each of your children to Him by name.', 'Ask for patience and presence with them this week.', 'Give Him the pressure or regret you carry as a father.'],
    },
  },
  'armor-of-god': {
    0: { prompts: ['Ask Him to expose any lie you have believed.', 'Declare one truth from His Word over yourself.', 'Pray to be a man of truth in your words.'] },
    6: { reflect: 'The armor is worn in prayer. Stay in conversation with God all day long, and remember the brothers standing beside you.' },
  },
  family: {
    intro: 'Your prayers are one of the greatest gifts you can give the people you love. Cover your home, your wife, and your children with God’s Word.',
    0: { reflect: 'You cannot hold your home together on your own strength. Invite God to be its builder, its foundation, and its peace, and ask Him to help you lead it well.' },
    1: {
      title: 'Your wife', verse: 'Husbands, love your wives, even as Christ also loved the church, and gave himself for it.', ref: 'Ephesians 5:25',
      reflect: 'Pray for your wife, or for the wife God may bring, and ask Him to make you a husband who loves the way Christ loves: first, fully, and sacrificially.',
      prompts: ['Pray for her relationship with God.', 'Ask for wisdom, patience, and protection over her.', 'Ask God to grow love and unity between you.'],
    },
  },
};

function forMen(plan) {
  const edits = MEN[plan.id];
  if (!edits) return plan;
  return {
    ...plan,
    intro: edits.intro || plan.intro,
    steps: plan.steps.map((step, i) => (edits[i] ? { ...step, ...edits[i] } : step)),
  };
}

// The plans as written for a brand ('women', 'men' or 'together')
export function plansFor(editionId) {
  return editionId === 'men' ? PRAYER_PLANS.map(forMen) : PRAYER_PLANS;
}

export const planOf = (id, editionId) => plansFor(editionId).find((p) => p.id === id);
