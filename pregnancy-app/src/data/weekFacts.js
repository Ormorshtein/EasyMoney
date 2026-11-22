// One entry per completed pregnancy week. Sizes are the familiar "baby is the size of…" comparisons;
// they are approximate and vary between sources.
export const weekFacts = {
  4:  { size: 'Poppy seed',       emoji: '🌱', fact: 'The embryo is implanting in the uterus. The neural tube — which becomes the brain and spinal cord — starts to form.' },
  5:  { size: 'Sesame seed',      emoji: '🌿', fact: 'A tiny heart is forming and will soon start to beat. The embryo is about 2 mm long.' },
  6:  { size: 'Lentil',           emoji: '🫘', fact: 'A flicker of heartbeat may be seen on an early ultrasound. Buds for arms and legs are appearing.' },
  7:  { size: 'Blueberry',        emoji: '🫐', fact: 'The brain is growing quickly, and hands and feet are starting to take shape as little paddles.' },
  8:  { size: 'Grape',            emoji: '🍇', fact: 'Fingers and toes are beginning to separate, and all the major organs have started to form.' },
  9:  { size: 'Cherry',           emoji: '🍒', fact: 'The embryonic tail is gone, tiny muscles are forming, and the baby can start making small movements.' },
  10: { size: 'Strawberry',       emoji: '🍓', fact: 'Your baby officially graduates from embryo to fetus. Fingernails and hair follicles are forming.' },
  11: { size: 'Lime',             emoji: '🍋‍🟩', fact: 'Bones are starting to harden and tooth buds are forming under the gums.' },
  12: { size: 'Plum',             emoji: '🍑', fact: 'Reflexes are developing — the baby can curl its fingers. The NT scan window is now.' },
  13: { size: 'Lemon',            emoji: '🍋', fact: 'Vocal cords are forming, and the risk of miscarriage drops significantly. The first trimester is wrapping up.' },
  14: { size: 'Orange',           emoji: '🍊', fact: 'Welcome to the second trimester! The baby can squint, frown and grimace.' },
  15: { size: 'Apple',            emoji: '🍎', fact: 'The baby is practising breathing movements, and its skeleton keeps getting stronger.' },
  16: { size: 'Avocado',          emoji: '🥑', fact: 'Eyes can make small movements, and some mothers start to feel the first flutters.' },
  17: { size: 'Pear',             emoji: '🍐', fact: 'Fat stores are starting to build up under the skin to keep the baby warm after birth.' },
  18: { size: 'Bell pepper',      emoji: '🫑', fact: 'Ears are in their final position, and the baby may start to hear sounds from outside.' },
  19: { size: 'Mango',            emoji: '🥭', fact: 'A creamy coating called vernix is forming to protect the baby’s skin.' },
  20: { size: 'Banana',           emoji: '🍌', fact: 'Halfway there! This is around the time of the anatomy scan.' },
  21: { size: 'Carrot',           emoji: '🥕', fact: 'Movements are getting stronger and more regular — you may notice a pattern.' },
  22: { size: 'Papaya',           emoji: '🥭', fact: 'Eyebrows and eyelashes are forming, and the baby can feel touch.' },
  23: { size: 'Grapefruit',       emoji: '🍊', fact: 'Blood vessels in the lungs are developing to prepare for breathing.' },
  24: { size: 'Ear of corn',      emoji: '🌽', fact: 'The face is nearly fully formed. Around now the glucose screening test is usually done.' },
  25: { size: 'Broccoli',         emoji: '🥦', fact: 'The baby is gaining weight and its skin is becoming less see-through.' },
  26: { size: 'Lettuce',          emoji: '🥬', fact: 'Eyes are starting to open, and the baby may react to light and sound.' },
  27: { size: 'Cucumber',         emoji: '🥒', fact: 'The baby is sleeping and waking at regular intervals. The second trimester ends this week.' },
  28: { size: 'Eggplant',         emoji: '🍆', fact: 'Welcome to the third trimester! The baby can blink and may have REM sleep.' },
  29: { size: 'Butternut squash', emoji: '🍠', fact: 'Muscles and lungs keep maturing, and kicks can feel strong and frequent.' },
  30: { size: 'Cabbage',          emoji: '🥬', fact: 'The brain is growing fast and the baby is putting on about 200 g a week.' },
  31: { size: 'Large zucchini',   emoji: '🥒', fact: 'All five senses are working, and the baby can turn its head from side to side.' },
  32: { size: 'Pineapple',        emoji: '🍍', fact: 'The baby is practising breathing, sucking and swallowing. Toenails have grown in.' },
  33: { size: 'Coconut',          emoji: '🥥', fact: 'Bones are hardening, but the skull stays soft and flexible to make birth easier.' },
  34: { size: 'Small pumpkin',    emoji: '🎃', fact: 'The central nervous system and lungs are maturing. Many babies are head-down by now.' },
  35: { size: 'Large pineapple',  emoji: '🍍', fact: 'There is less room to move, so kicks may feel more like rolls and stretches.' },
  36: { size: 'Romaine lettuce',  emoji: '🥬', fact: 'The baby is gaining about 30 g a day and getting ready for birth. Time to pack the hospital bag!' },
  37: { size: 'Small watermelon', emoji: '🍉', fact: 'The baby is considered early term. It is practising breathing and gripping.' },
  38: { size: 'Pumpkin',          emoji: '🎃', fact: 'Organs are ready for life outside the womb, and the baby keeps adding fat.' },
  39: { size: 'Watermelon',       emoji: '🍉', fact: 'Full term! The baby is fully developed and just getting a little bigger.' },
  40: { size: 'Big watermelon',   emoji: '🍉', fact: 'Your due date week. The average baby weighs around 3.4 kg — any day now!' },
  41: { size: 'Big watermelon',   emoji: '🍉', fact: 'Past your due date is common. Your team will monitor you and the baby closely.' },
  42: { size: 'Big watermelon',   emoji: '🍉', fact: 'Most babies have arrived by now. Your doctor will talk with you about the next steps.' },
}

const FIRST_WEEK = 4
const LAST_WEEK = 42

export function getWeekFact(week) {
  return weekFacts[Math.min(Math.max(week, FIRST_WEEK), LAST_WEEK)]
}
