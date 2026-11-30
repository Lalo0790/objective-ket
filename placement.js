// Placement test: 40 original multiple-choice questions, Pre-A1 → B1, in four parts.
// Each item: q (question), o (3 options), a (index of the only correct option). Optional: sign / note / text (shared reading passage).
const LEO = `My name is Leo and I'm twelve. Last summer my family moved from a big city to a small village near the sea. At first I didn't like it because I missed my friends and there was no cinema. Then I joined the village sailing club. Now I go sailing every Saturday with my new friend Rosa, and in the evenings we often walk along the beach with her dog, Pepper. I still call my old friends every week, and next month two of them are coming to stay with us.`;

export const PARTS = [
  { n:1, title:'Words', level:'Pre-A1', hint:'Elige la palabra o frase correcta.' },
  { n:2, title:'Grammar & everyday English', level:'A1', hint:'Elige la opción que completa bien la frase.' },
  { n:3, title:'Signs, messages & grammar', level:'A2', hint:'Lee con calma. Solo una respuesta es correcta.' },
  { n:4, title:'Reading & harder grammar', level:'A2 – B1', hint:'Lee el texto de Leo y contesta. Después, las últimas frases.' },
];

export const QUESTIONS = [
  // Part 1 · Pre-A1
  { p:1, q:'I drink ___ every morning.', o:['bread','milk','a chair'], a:1 },
  { p:1, q:'Which one is an animal?', o:['a rabbit','a table','a window'], a:0 },
  { p:1, q:'There are seven ___ in a week.', o:['months','hours','days'], a:2 },
  { p:1, q:'She ___ eleven years old.', o:['is','am','are'], a:0 },
  { p:1, q:'This is my sister. ___ name is Ana.', o:['His','Her','Their'], a:1 },
  { p:1, q:'Where do you sleep? In my ___.', o:['kitchen','garden','bedroom'], a:2 },
  { p:1, q:'"___ you like pizza?" "Yes, I do."', o:['Do','Are','Is'], a:0 },
  { p:1, q:'I have two ___.', o:['foot','foots','feet'], a:2 },
  { p:1, q:'The opposite of "big" is ___.', o:['small','tall','long'], a:0 },
  { p:1, q:'On a sunny day the sky is ___.', o:['black','blue','pink'], a:1 },
  // Part 2 · A1
  { p:2, q:'We ___ to school by bus every day.', o:['goes','going','go'], a:2 },
  { p:2, q:'Look! The children ___ in the park.', o:['are playing','play','plays'], a:0 },
  { p:2, q:'There ___ any milk in the fridge.', o:['aren\'t','isn\'t','not'], a:1 },
  { p:2, q:'My birthday is ___ July.', o:['on','at','in'], a:2 },
  { p:2, q:'"Can you help me, please?"', o:['Yes, I am.','Yes, of course.','No, I don\'t.'], a:1 },
  { p:2, q:'Yesterday I ___ my grandmother.', o:['visited','visit','visiting'], a:0 },
  { p:2, q:'You need a ___ to play tennis.', o:['pillow','spoon','racket'], a:2 },
  { p:2, q:'How ___ apples do you want?', o:['much','many','any'], a:1 },
  { p:2, q:'Tom is ___ than his brother.', o:['taller','tall','tallest'], a:0 },
  { p:2, sign:'PLEASE KEEP THIS DOOR CLOSED', q:'What does the sign say?', o:['You must not open this door.','This door is always open.','Shut the door after you go through it.'], a:2 },
  // Part 3 · A2
  { p:3, sign:'SWIMMING POOL\nChildren under 8 must be with an adult', q:'What does the sign say?', o:['Young children can swim here if an adult stays with them.','Children under 8 cannot use the pool.','Only adults can use the pool.'], a:0 },
  { p:3, note:'Mia, football practice is at 5 today, not 4. Bring your water bottle! – Coach Dan', q:'What should Mia do?', o:['Arrive at 4 with a drink.','Arrive one hour later and bring a drink.','Arrive one hour earlier.'], a:1 },
  { p:3, q:'I\'ve lived in this town ___ 2020.', o:['for','since','from'], a:1 },
  { p:3, q:'If it rains tomorrow, we ___ at home.', o:['will stay','would stay','stayed'], a:0 },
  { p:3, q:'She has ___ her keys, so she can\'t open the door.', o:['lose','losing','lost'], a:2 },
  { p:3, q:'The film was so ___ that I fell asleep.', o:['boring','bored','exciting'], a:0 },
  { p:3, q:'You can borrow books from a ___.', o:['bookshop','library','museum'], a:1 },
  { p:3, q:'I\'m not very good ___ maths.', o:['in','on','at'], a:2 },
  { p:3, q:'This is the girl ___ won the race.', o:['who','which','where'], a:0 },
  { p:3, q:'"Would you like to come to my party on Saturday?"', o:['Yes, I would like.','I\'d love to!','I\'m liking it.'], a:1 },
  // Part 4 · A2–B1 (31–35 share the text)
  { p:4, text:LEO, q:'Where does Leo live now?', o:['In a big city.','Near a cinema.','In a village by the sea.'], a:2 },
  { p:4, text:LEO, q:'How did Leo feel when he first arrived?', o:['Unhappy.','Excited.','Angry with Rosa.'], a:0 },
  { p:4, text:LEO, q:'What does Leo do on Saturdays?', o:['He goes to the cinema.','He goes sailing.','He visits his old friends.'], a:1 },
  { p:4, text:LEO, q:'Who is Pepper?', o:['Leo\'s sister.','Leo\'s teacher.','Rosa\'s dog.'], a:2 },
  { p:4, text:LEO, q:'What will happen next month?', o:['Two old friends will visit Leo.','Leo will move back to the city.','Rosa will join the sailing club.'], a:0 },
  { p:4, q:'When I got to the station, the train ___.', o:['already left','had already left','has already left'], a:1 },
  { p:4, q:'My bike ___ last night, so I walked to school.', o:['stole','is stolen','was stolen'], a:2 },
  { p:4, q:'She asked me where ___.', o:['I lived','did I live','do I live'], a:0 },
  { p:4, q:'You ___ wear a uniform at our school. It\'s a rule.', o:['might','have to','don\'t have to'], a:1 },
  { p:4, q:'I wish I ___ more free time.', o:['have','will have','had'], a:2 },
];

export const PLACEMENT_ID = 'placement';
export const LEVELS = [
  { min:0,  code:'Pre-A1', emoji:'🌱', name:'Starter', msg:'Ya conoces muchas palabras básicas. Vamos a construir tu inglés paso a paso, con ejercicios cortos y fáciles al principio.' },
  { min:13, code:'A1',     emoji:'🧱', name:'Builder', msg:'Ya entiendes frases sencillas y preguntas del día a día. Ahora vamos a practicar más gramática y textos cortos.' },
  { min:23, code:'A2',     emoji:'🔑', name:'Key level', msg:'¡Ese es el nivel del examen A2 Key! Entiendes letreros, mensajes y textos cortos. Vamos a entrenar para sacar una gran nota.' },
  { min:33, code:'B1',     emoji:'🚀', name:'Above Key', msg:'¡Wow! Tu inglés ya va más allá del A2 Key. Vamos a practicar el formato del examen y retos un poco más difíciles.' },
];
export const levelFor = score => [...LEVELS].reverse().find(l => score >= l.min);

export function grade(picks){
  const items = QUESTIONS.map((x, i) => ({ n:i+1, part:x.p, q: x.sign ? `[${x.sign.replace(/\n/g,' · ')}] ${x.q}` : x.note ? `[Mensaje] ${x.q}` : x.q, given: picks[i] == null ? '' : x.o[picks[i]], correct: x.o[x.a], ok: picks[i] === x.a }));
  const score = items.filter(i => i.ok).length;
  const parts = PARTS.map(p => ({ part:p.n, level:p.level, ok: items.filter(i => i.part === p.n && i.ok).length, of: items.filter(i => i.part === p.n).length }));
  return { items, score, parts, level: levelFor(score).code };
}
