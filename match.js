/* ============================================================
   MATCHING
   Turns a student's assessment answers into a ranked list of careers. Every fit
   score in the app comes from here: the report, the days we suggest, and the
   quiz side of a verdict.

   How a score is made:
   1. Each answer is compared with the student's own average for that assessment,
      so saying "Very me" to everything gives no career a head start.
   2. Every career has two numbers for every question: what a yes is worth and
      what a no is worth. They're separate because for most jobs a yes says more
      than a no takes away. All the answers add up, so no single one decides.
   3. Careers close to the strongest matches get a small lift, because people who
      suit one usually suit the other.
   4. The total becomes the chance, out of 100, that the career really suits them.
      Checked on 1,000 made-up students it hadn't learned from: careers scored in
      the low 90s suited 92% of the time, in the 50s 53%, and under 10 only 2%.

   The numbers were written career by career, checked against the US Labor
   Department's ratings of real jobs (O*NET), then adjusted on made-up practice
   students. They belong to the exact questions in app.js. If a question changes
   its meaning, or a career is added, its numbers have to be worked out first.

   Loaded before app.js, which supplies QUIZZES, CAREERS and state at call time.
   ============================================================ */

const MATCH_SHOW = 80;                // the score a career needs to be called a match
const MATCH_LOOK = 65;                // the score it needs to be called worth a look
const MATCH_FAINT = 40;  // under this it doesn't point anywhere, and the report says so
const MATCH_FEWEST = 3, MATCH_MOST = 6; // how many the report aims for, and the most it shows
const MATCH_LEAN = 0.35;              // a reason is only quoted if the job leans on it at least this much, next to the job that leans on it most
const MATCH_ENOUGH = 20;              // answers needed before there's anything to go on
const MATCH_EVEN = 0.55;              // every answer sheet is brought to this strength, so bold and mild answerers are read alike
const MATCH_LIFT = 0.4, MATCH_SHARP = 3; // step 3: how big the lift is, and how much it favours the very top
const MATCH_MIDDLE = 2.8, MATCH_STEEP = 1.88; // step 4: the total that means 50 out of 100, and how fast the score moves away from it

/* ---------- what each question says about someone ----------
   `me` finishes "You ..." for a student who said yes. `job` finishes "This job
   leans on ...". For what people want, `job` finishes "It suits people who want
   ...". For struggles, `ok` finishes "You ..." for someone who said it's rarely
   a problem. The work style questions have one line for each side. */
const MATCH_WORDS = {
  // Interests
  analytical: { me: "break messy problems into steps", job: "working through problems step by step" },
  social: { me: "get energy from talking to new people", job: "talking to new people all day" },
  practical: { me: "would rather build something than talk about it", job: "building things by hand" },
  investigative: { me: "keep asking why", job: "asking why until there's an answer" },
  helping: { me: "drop what you're doing to help someone", job: "helping people you barely know" },
  leading: { me: "take over when nobody's in charge", job: "taking charge" },
  creative: { me: "lose track of time making things up", job: "making things up from nothing" },
  open_up: { me: "open things up to see why they broke", job: "taking things apart" },
  explain: { me: "explain things until they click", job: "explaining things to people" },
  outdoors: { me: "feel better outside", job: "being outdoors" },
  eye: { me: "notice when something is slightly crooked or the wrong shade", job: "an eye for how things look" },
  entrepreneurial: { me: "have tried to make money on your own", job: "starting something of your own" },
  minds: { me: "try to work out why people act the way they do", job: "working out why people act the way they do" },
  puzzle: { me: "can lose a whole evening to one puzzle", job: "long, hard puzzles" },
  thrill: { me: "like going fast and being a little scared", job: "keeping your nerve when it gets scary" },
  words: { me: "reword things until they sound right", job: "getting the words exactly right" },
  living: { me: "would rather look after something alive than fix something broken", job: "looking after living things" },
  tech: { me: "find ways to make boring jobs do themselves", job: "making things run automatically" },
  attention: { me: "like having all eyes on you", job: "being watched and listened to" },
  big_questions: { me: "think about questions nobody can answer yet", job: "questions nobody can answer yet" },
  track_money: { me: "always know where your money went", job: "keeping close track of money" },
  scenes: { me: "make up people, places and scenes", job: "making up people, places and scenes" },
  unwell: { me: "notice when someone's tired or unwell", job: "noticing when people are unwell" },
  mechanical: { me: "can happily watch a machine work", job: "machines and how they run" },
  run_things: { me: "have strong opinions on how places should be run", job: "caring how places are run" },
  taste: { me: "notice tastes and smells other people miss", job: "a sharp sense of taste and smell" },
  experiment: { me: "try things two ways to see which works better", job: "testing things again and again" },
  style: { me: "think about how you look", job: "style and how people present themselves" },
  numbers: { me: "work out the odds without being asked", job: "numbers and odds" },
  adventure: { me: "would pack a bag and go somewhere new tomorrow", job: "going to places you don't know" },
  bad_design: { me: "get annoyed when something is harder to use than it should be", job: "making things easier to use" },
  truth: { me: "can't let go until you know what really happened", job: "digging until you know what really happened" },
  rhythm: { me: "tap and hum without noticing", job: "rhythm and sound" },
  markets: { me: "wonder how much money a busy place makes", job: "caring how businesses make their money" },
  fiddly: { me: "enjoy fiddly jobs that need steady hands", job: "small jobs that need steady hands" },
  news: { me: "like knowing what's happening in the world", job: "keeping up with the world" },
  imagine: { me: "would rather imagine something new than prove something true", job: "imagining things that don't exist yet" },
  moved: { me: "feel off if you don't move around every day", job: "being on the move" },
  loopholes: { me: "look for the loophole in any set of rules", job: "picking rules apart" },
  draw_it: { me: "end up drawing things to explain them", job: "drawing and sketching" },
  gadgets: { me: "try new apps and gadgets before anyone else", job: "trying new technology" },
  sky: { me: "spend a lot of time looking up at the sky", job: "curiosity about the sky" },
  craze: { me: "work out why everyone suddenly wants the same thing", job: "working out what people want next" },
  rooms: { me: "picture how a space could work better", job: "picturing how spaces could work" },
  makes_useful: { me: "like making things other people end up using", job: "making things other people use" },
  abstract: { me: "like thinking about things nobody can see or touch", job: "ideas nobody can see or touch" },
  rules: { me: "change rules and routines to make them work better", job: "changing how things are done" },
  feel: { me: "would rather make people feel something than teach them something", job: "making people feel something" },
  // Strengths
  logic: { me: "are good at hard logic problems", job: "hard math and logic" },
  writing: { me: "write clearly", job: "clear writing" },
  speaking: { me: "can talk to a room without freezing", job: "speaking in front of people" },
  creativity: { me: "come up with ideas nobody else thought of", job: "coming up with new ideas" },
  focus: { me: "can stay with one hard task for hours", job: "hours of deep focus" },
  leadership: { me: "get groups to actually finish things", job: "getting a group to finish things" },
  empathy: { me: "notice when a friend is upset", job: "reading how people feel" },
  hands: { me: "are good at fixing and making things", job: "skilled hands" },
  argument: { me: "spot the flaw in an argument", job: "picking arguments apart" },
  persuasion: { me: "can change people's minds", job: "changing people's minds" },
  pattern_rec: { me: "see patterns before other people do", job: "spotting patterns in a mess" },
  spatial: { me: "can picture how things fit together in 3D", job: "picturing things in 3D" },
  calm: { me: "stay calm when everyone else is panicking", job: "staying calm when others panic" },
  messy: { me: "don't mind a messy job", job: "messy jobs" },
  // Struggles
  procrastination: { me: "often put things off", ok: "don't put things off" },
  focus_bad: { me: "lose focus quickly", ok: "don't lose focus easily" },
  conflict_avoid: { me: "avoid saying things that might upset someone", ok: "say what you think, even when it's awkward" },
  boredom: { me: "drop things once they get boring", ok: "finish things even when they get boring" },
  perfectionism: { me: "redo work until it's perfect", ok: "don't get stuck making things perfect" },
  detail_bad: { me: "miss things in the fine print", ok: "don't miss the fine print" },
  social_drain: { me: "get worn out by people", ok: "can be around people all day" },
  emotional_carry: { me: "carry other people's problems home", ok: "don't carry other people's problems home" },
  // What they want
  money: { me: "want to earn a lot", job: "to earn a lot" },
  impact: { me: "want to really help people or the planet", job: "to help people or the planet" },
  freedom: { me: "want to be your own boss", job: "to be their own boss" },
  prestige: { me: "want to work somewhere people recognize", job: "a name people recognize" },
  stability: { me: "want pay you can count on", job: "pay they can count on" },
  growth: { me: "want to keep learning", job: "to keep learning" },
  balance: { me: "want your evenings and weekends", job: "their evenings and weekends" },
  creativity_val: { me: "want to make things that are yours", job: "to make things that are theirs" },
  variety: { me: "want something different every week", job: "something different every week" },
  feedback_speed: { me: "want to see results soon", job: "to see results soon" },
  start_soon: { me: "want to start earning soon", job: "to start earning soon" },
  // Work style
  solo: { me: "like working alone" }, team: { me: "like working in a team" },
  structured: { me: "like a clear plan" }, flexible: { me: "like the freedom to figure it out" },
  bigpicture: { me: "care most about the big picture" }, detail: { me: "care about getting every detail right" },
  fast: { me: "like to move fast" }, careful: { me: "would rather go slow and get it right" },
  risk: { me: "don't mind a big risk" }, safe: { me: "prefer steady, safe wins" },
  theory: { me: "like to study something first" }, doing: { me: "learn by doing" },
  front: { me: "lead from the front" }, back: { me: "would rather make others look good" },
  specialist: { me: "would rather have one deep obsession" }, generalist: { me: "like doing many things at once" },
};

// True links that would sound odd as a reason, so the report never quotes them.
const MATCH_ODD = { ib: ["style"], growth: ["investigative"], swe: ["truth"] };

/* ---------- the numbers ----------
   MATCH_ASKS is the order they're in. For the work style questions it names the
   first side; picking the other side counts the opposite way. */
const MATCH_ASKS = (
  "analytical social practical investigative helping leading creative open_up explain outdoors eye entrepreneurial minds puzzle " +
  "thrill words living tech attention big_questions track_money scenes unwell mechanical run_things taste experiment style " +
  "numbers adventure bad_design truth rhythm markets fiddly news imagine moved loopholes draw_it gadgets sky " +
  "craze rooms makes_useful abstract rules feel logic writing speaking creativity focus leadership empathy hands " +
  "argument persuasion pattern_rec spatial calm messy procrastination focus_bad conflict_avoid boredom perfectionism detail_bad social_drain emotional_carry " +
  "money impact freedom prestige stability growth balance creativity_val variety feedback_speed start_soon solo structured bigpicture " +
  "fast risk theory front specialist"
).split(" ");

// One row per career, in hundredths: where it starts from, what a yes to each question is worth,
// then what a no to each is worth. The either-or questions at the end of the list only have the first.
const MATCH_ROWS = {
  ib:           "12 16 4 -18 -5 -15 15 -12 -6 -3 -14 -3 9 -3 -3 4 -8 -15 -5 0 -11 35 -7 -9 -3 5 2 -10 41 33 1 -5 -9 -8 72 -18 23 -10 -2 2 -15 -6 -19 1 -1 -23 -3 -1 -7 15 -2 8 -10 15 5 -6 -14 -4 18 7 -5 9 -7 -4 -1 -7 4 5 -1 -4 -3 32 -14 -9 24 -5 1 -19 -10 -5 0 -4 -6 8 4 6 -1 -1 5 -7 17 -4 -16 -2 -13 7 -12 -5 -2 -10 -5 7 -2 -7 6 -5 -14 -2 2 -8 26 -10 -5 0 5 1 -5 31 22 3 -1 4 -8 53 -19 22 -10 6 2 -17 -2 -20 9 -1 -15 1 -4 -6 15 -3 1 -9 20 0 -7 -17 6 22 8 -4 7 -5 -5 0 -7 6 1 -3 1 -1 23 -8 -10 18 -1 -1 -23 -13 -3 0 -2",
  quant:        "5 10 -17 -12 -12 -17 -20 -2 -10 -5 -4 -8 -7 -4 48 9 -17 -19 19 -5 10 14 0 -11 -9 -10 -6 -4 -5 75 -4 -9 -6 2 29 -4 -4 3 1 24 -10 -5 -9 -4 -2 -23 37 2 -4 42 -17 -16 -4 16 -6 -6 -13 8 -9 34 -9 5 -6 0 -9 0 6 -1 -1 4 -2 32 -15 -2 6 -6 9 -10 2 -1 14 -3 4 4 1 4 3 4 -1 6 16 -11 -4 7 -16 -11 -7 2 -5 -1 -6 -4 -3 28 5 -13 -15 23 -1 -1 11 1 -8 2 0 -7 8 -1 48 -2 -4 4 -4 23 -4 -3 4 -5 23 -10 -3 0 3 -5 -13 13 2 -13 28 -14 -17 -3 21 -7 -7 -5 1 -6 22 -7 -1 -3 -5 -5 -4 3 -1 -7 4 -1 19 -8 -4 4 -7 4 -8 -2 1 12 -2",
  trader:       "32 1 3 -9 -9 -19 -17 -11 -8 -12 4 -2 25 -3 8 40 -27 -6 -9 8 -7 27 -5 -8 -3 -7 -4 -10 12 57 2 -11 -4 -7 56 -13 5 -10 11 31 -10 -5 -9 7 -1 -23 -1 1 -8 16 -17 -4 -10 6 -4 -3 -3 4 9 26 -3 20 -7 -2 -4 -7 14 -8 0 -2 -6 41 -10 3 7 -15 -2 -12 -9 -6 13 6 4 -5 0 5 18 -9 7 3 4 -3 -3 -9 -17 -7 -9 6 -11 -6 -1 13 2 -1 29 -21 -19 -4 7 -2 25 -7 -9 6 3 -6 -4 -2 41 6 -5 -1 -5 43 -12 11 -5 10 21 -11 3 -13 15 -3 -17 -3 -3 -12 13 -20 -3 -6 0 -1 -2 1 3 9 18 0 17 -5 -3 0 -4 7 -3 2 -4 -5 26 -8 2 6 -11 -5 -5 -5 -2 19 9",
  accountant:   "69 -3 3 4 -20 9 -12 -19 -8 -6 -19 4 7 -13 -9 -27 -3 0 4 -8 -9 66 -15 -9 -8 4 5 -25 0 48 -28 -1 10 3 20 -5 -6 -17 5 -2 -12 -10 -16 -6 4 -18 -10 -5 -15 17 3 -14 -9 9 -4 -8 -4 3 -4 -3 -11 4 -14 4 4 10 -3 -2 1 7 -2 12 -18 -12 -7 39 -12 34 -14 -10 -4 1 -3 12 -16 0 -6 6 -4 -8 4 -5 -2 -6 9 -10 -16 -5 -6 -14 -1 5 -4 -1 -38 -4 -3 -1 -13 -15 27 -17 3 1 1 0 -15 -6 35 -28 -5 7 3 21 4 6 -17 -6 -1 -7 -7 -11 -6 -2 -12 -6 -9 -3 23 -3 -13 -5 12 -3 1 7 -2 -10 5 -1 -3 2 -6 0 7 -7 -3 0 -1 3 19 -7 -10 -2 19 -3 12 -9 -16 -7 0",
  actuary:      "22 21 -19 -13 -16 -5 -14 -18 -13 2 -3 -4 -9 -3 21 -18 -14 -14 0 -17 -12 38 -8 -4 -14 -6 -3 -12 -7 80 -20 -5 -5 5 14 -3 1 -12 -4 0 -5 -14 -7 -6 0 -12 10 0 -8 28 -5 -5 -6 18 2 -5 -10 -6 -8 20 -8 3 -9 3 -7 9 -3 0 -4 8 -1 13 -12 -7 -5 37 -5 23 -8 -9 2 -8 1 7 -4 1 -4 10 0 -4 20 -10 -9 3 -6 -9 -16 -3 -3 -5 -3 -12 -6 19 -35 -7 -3 3 -12 -5 18 -10 -5 -4 0 -4 -9 -4 43 -24 -5 2 -3 22 -3 -2 -10 5 -1 -8 -2 -6 -1 -7 -11 10 -5 -12 24 -6 -10 -3 20 0 -4 -5 -3 -8 12 -1 -5 1 -5 -5 3 -9 4 1 1 0 20 -7 -9 2 19 1 17 -10 -14 2 -6",
  consult:      "57 59 18 -9 4 -15 47 -15 -2 13 -7 -13 -3 9 0 -9 3 -23 -4 -6 3 16 -10 5 -2 13 -9 -1 15 -9 23 15 -12 -6 35 -20 24 -4 -6 -8 -3 0 -15 3 0 9 -4 12 -11 11 13 19 -5 -14 19 -5 -13 3 14 8 -4 2 -4 -5 -5 -3 -2 5 -2 -4 -1 2 -3 -10 28 -3 3 -16 -3 20 -7 -7 -12 15 8 0 -1 8 -3 -10 50 3 -16 0 -2 0 -10 -8 17 -2 -3 1 6 -2 -5 11 -13 6 -1 -3 15 -12 1 -8 8 -6 0 12 0 12 5 8 1 36 -17 16 -6 0 3 -1 4 -6 1 4 0 -1 6 -9 16 12 13 -2 -1 4 -2 -26 10 9 2 -5 0 -13 0 1 5 5 3 4 1 10 12 -1 -9 10 1 7 -16 -5 6 -5 -6",
  strategist:   "56 46 -12 -20 7 -24 22 -7 -7 -7 -2 -1 2 17 16 -6 10 -24 -15 -8 0 2 -6 -7 -9 37 -9 -14 0 2 5 9 -3 -10 42 -13 44 1 6 14 3 -10 -12 11 4 -3 7 20 -7 19 22 4 -9 2 14 -6 -11 20 16 15 6 -3 -6 0 -9 1 1 8 -6 -5 -5 13 7 1 22 1 3 2 -6 6 -15 -3 0 2 17 -7 10 5 -3 -8 41 -5 -17 20 -14 -1 -3 -3 -2 0 0 13 6 10 -7 21 -22 4 -8 0 9 -2 -4 -11 21 -5 -6 -4 16 -2 -2 4 -6 45 -12 21 -3 -2 6 -5 -2 -7 5 4 0 12 9 -7 20 21 3 -2 8 2 -5 -18 20 11 21 -2 -6 -17 -1 -3 0 3 3 -2 3 2 13 3 -1 12 5 9 -3 -7 -2 -7 -1",
  founder:      "132 0 28 16 -11 6 30 17 5 -7 0 12 74 -8 -14 11 -9 5 -1 -7 -12 28 -9 -13 -10 -6 25 25 -6 0 -7 12 -3 -20 42 -4 -14 3 3 10 -4 5 -16 8 -5 33 -13 3 -14 -1 -15 8 15 -14 20 -1 21 -4 31 -3 -12 2 -9 -7 -4 -5 4 2 6 -16 -3 17 0 29 -2 -17 8 -21 0 0 0 17 0 -6 2 11 8 -10 5 -8 7 9 3 -2 1 5 0 4 3 -5 -6 44 2 -1 3 -6 -7 0 1 -1 13 -11 0 7 5 -2 7 3 3 4 8 8 -7 34 -7 -7 7 -6 10 6 2 -12 9 3 18 -15 6 3 2 -6 13 13 -6 13 -1 8 -3 24 1 -2 13 -3 -9 4 3 4 1 -3 1 -1 17 -3 15 4 -13 1 -12 1 1 1 10",
  pm:           "93 38 11 9 -13 14 58 -4 -11 6 -13 9 6 12 -2 -12 -3 -13 28 -9 -13 14 -8 -3 -17 13 -1 11 -2 -9 -10 43 -7 -18 8 -17 -3 2 -12 -7 3 30 -15 10 15 40 -10 28 -18 1 -5 4 7 -19 43 9 -11 -11 9 -5 -3 10 -9 -9 -10 -7 0 10 0 -8 6 -7 3 0 -3 2 8 3 -7 13 11 -2 -23 15 3 9 0 -4 -8 -16 31 11 -3 -6 -1 12 -1 3 3 -8 -1 3 14 0 -9 10 -8 19 -3 -6 6 -12 -9 0 4 -3 5 -1 0 -3 25 -2 -8 8 -8 -4 -3 1 -2 4 13 -12 6 4 23 -6 21 -1 5 0 4 -4 -4 24 8 -7 -14 25 0 0 4 2 -2 1 2 0 -4 3 2 4 8 4 -2 -2 -8 13 0 -9 12 5 2",
  vc:           "24 12 6 -22 6 -15 10 -12 -1 -12 -2 -14 36 6 -6 9 -19 -12 11 -6 2 18 -6 -6 -6 -4 -1 -11 3 5 6 2 -10 -8 77 -19 20 2 -1 0 -8 26 -11 30 0 -7 -4 -2 -4 9 -4 11 -8 -6 2 2 -16 7 31 16 -3 3 -5 -7 0 -2 11 -3 1 0 -5 33 -8 20 17 -8 7 -7 -12 8 -9 -2 6 7 8 0 12 -1 5 -4 2 13 -14 6 -14 5 -9 1 -8 0 -5 22 13 -4 8 -9 -8 6 -1 1 16 -2 -7 -3 2 0 -5 9 6 5 -3 1 -3 57 -16 15 -1 -2 3 -5 23 -2 29 1 -12 9 -1 -4 9 1 15 -4 -9 0 -2 -18 15 26 15 -8 3 -6 0 -1 0 4 -4 0 -4 -7 21 -7 7 12 -16 4 -14 -13 8 -9 -3",
  growth:       "46 12 15 0 -18 0 -13 0 -10 1 -9 -1 45 19 -9 -2 -1 -12 19 4 -8 12 -7 -10 -13 -5 -8 35 5 24 -9 19 -17 -16 39 -15 -15 -3 -1 5 -4 39 -18 47 3 12 -12 -2 -3 7 5 -7 18 -21 -6 -9 -17 -8 42 15 -7 -9 -7 -10 1 -2 12 -11 3 -4 -2 15 -2 5 -9 -4 7 -2 -6 6 20 12 -4 -2 -3 11 6 -8 2 -4 14 2 -8 -10 -10 -16 3 -4 -7 -6 2 24 15 1 0 -10 -12 22 5 -12 19 -5 -11 -4 -5 -4 30 11 29 -3 6 -8 -3 34 -10 0 -3 1 8 1 19 -11 30 1 5 -17 -2 4 13 -3 -1 14 -24 -3 -2 -4 -2 21 14 -4 -8 0 -2 1 5 6 -4 4 -1 -1 10 -7 3 -6 -17 8 -3 -6 5 21 10",
  marketing:    "100 -10 34 -4 -9 -8 4 18 -7 -10 -10 23 39 26 -18 0 27 -10 -3 13 -11 13 -3 -13 -23 -4 3 16 22 5 -13 13 -12 -14 25 -13 -17 1 -2 1 2 25 -16 49 2 11 -6 -3 1 -12 7 13 17 -12 1 2 -21 -16 47 1 -3 -2 -12 -1 6 -3 10 -5 6 -12 -5 6 -9 0 -8 5 0 2 2 10 10 2 -4 -4 1 6 0 -5 -1 -7 2 12 -6 -12 -7 -3 17 -7 -5 -10 13 11 24 -11 2 14 -13 -6 12 -7 10 -3 -2 -13 -2 0 7 13 -15 0 3 -1 -4 30 -6 3 5 -4 1 -7 5 -11 37 0 -1 -14 -1 3 -9 3 9 15 -21 5 10 -3 -3 36 4 2 3 -1 1 7 2 4 -9 8 -4 0 14 -6 1 0 -2 3 -1 4 10 11 8",
  pr:           "87 2 55 -15 -4 2 9 -12 -12 -1 -9 1 14 24 -19 5 33 -1 -7 22 -14 12 -7 -8 -27 16 14 -5 32 -25 9 2 3 -15 1 -21 18 -1 -3 4 -12 1 -12 21 -2 -10 -13 -10 9 -15 8 34 7 -19 -4 4 -14 14 48 -5 -5 8 -4 -4 0 -6 1 2 4 -4 4 6 5 -8 2 -6 1 6 -7 19 1 8 -15 1 1 7 -1 -3 3 -10 5 19 -7 -5 3 -5 2 -10 -3 1 5 5 21 -10 4 30 -2 -1 14 -9 8 1 3 -21 2 3 0 21 -14 4 -2 -2 2 16 -21 13 6 5 6 0 -4 -9 16 1 -7 -18 -4 11 -8 11 5 2 -18 2 12 -6 2 36 -4 -3 8 -8 -1 4 -1 5 -4 -1 3 8 4 -6 -3 1 -1 -2 -4 4 6 2 4",
  smm:          "28 -10 23 -9 -13 -6 -13 29 -8 -9 -3 29 13 -4 -16 2 16 -7 6 36 -17 -6 4 -8 -11 -6 -15 22 23 -5 -3 -1 -16 12 2 -3 7 -1 1 -6 3 42 -8 60 -4 -3 -16 1 19 -12 13 10 28 -10 -5 -3 -8 -7 22 3 -2 -6 -9 6 11 -4 10 0 1 -12 -8 -2 -1 12 -6 -8 -1 1 11 19 28 8 1 -11 -6 13 -1 0 8 -3 -11 25 -9 -15 -3 0 26 -3 -5 -3 14 10 3 -16 11 9 -6 13 40 -12 -5 12 -6 -7 -7 -3 12 23 -17 2 -2 -3 8 8 -8 5 4 3 -4 5 28 -1 31 -5 -3 -15 -1 14 -10 15 10 30 -19 1 7 -5 0 19 0 0 -2 -6 -1 7 -1 8 -9 5 -9 -4 -2 -2 7 1 -22 -1 -5 11 17 19 5",
  swe:          "50 20 -3 -13 -6 2 -6 5 23 0 -7 -14 -5 -4 40 -8 0 -13 88 -20 -10 -6 -2 -15 7 -6 -4 -4 -17 14 -9 16 -15 6 -13 -3 -15 8 -6 11 -8 45 -1 0 -5 40 6 32 2 54 -7 -7 6 17 -2 -2 -10 -3 -10 7 -15 -5 -5 4 6 12 -5 -9 -6 1 -4 9 -2 8 -7 12 16 11 4 -4 0 6 1 1 -6 3 -4 -5 -5 -8 27 -14 3 9 -7 -9 -1 22 -6 -10 -1 -5 1 17 -6 -3 -13 45 -14 2 -6 0 -11 7 -3 -4 11 -17 5 -8 8 -2 5 -3 1 -3 12 -14 6 -3 34 -1 4 0 28 12 15 2 36 1 -1 6 25 3 -2 2 -9 -15 11 0 -7 -2 0 -1 2 -4 -5 -1 3 -6 8 -1 6 -4 2 12 10 1 1 4 3",
  dataeng:      "41 28 -13 -8 -12 9 -6 -21 14 5 -1 -1 -9 -9 12 -21 0 -8 70 -20 -12 27 -7 -11 5 8 -3 -6 -8 23 -21 14 2 0 -13 -7 -4 -11 -12 3 -6 20 -10 -5 2 12 -5 13 -16 23 -6 -7 -5 19 1 -10 -19 -12 -13 21 -9 1 -7 10 3 14 -4 -5 -2 7 -4 12 -1 -5 -11 40 -2 32 -8 -6 0 -1 2 3 -14 -5 -6 -2 -10 -5 20 -13 4 7 -2 -12 -8 12 0 0 -4 -6 -5 13 -22 1 -12 40 -22 0 5 -7 -3 1 0 -3 0 -10 14 -19 3 0 2 6 -3 8 -3 -12 1 -6 16 -5 -5 2 13 8 1 -13 27 -1 -3 -1 27 0 1 8 -10 -12 13 1 -5 0 -1 -3 1 -8 -7 -2 4 -5 11 -5 -7 -3 17 4 21 -6 -9 2 -2",
  secureng:     "3 12 -20 -6 18 -4 -4 -12 36 -10 -6 0 0 5 46 -2 5 -21 59 -15 -10 7 -3 -7 0 -8 -11 -3 -17 -8 -2 11 30 -2 -9 15 -1 -8 -9 63 -2 25 -17 -11 0 6 -1 8 -19 24 -8 -7 0 17 -1 -4 -4 15 -7 18 -6 6 -6 3 -1 -6 0 4 -1 6 -3 13 -5 4 -3 17 9 6 -2 3 4 7 9 -3 -16 -7 -5 -3 -5 4 15 -16 3 23 -3 -4 -9 26 -2 -5 -6 3 -5 28 4 2 -13 29 -15 -1 1 -8 -5 4 -4 -5 4 -8 -3 -9 2 19 1 12 7 2 -7 -7 45 -3 21 -9 -9 1 4 3 0 -21 28 -2 -5 -2 22 -3 -2 1 22 -7 18 -1 10 2 1 -4 -7 -2 0 5 1 -10 12 -1 1 -5 12 11 4 -2 2 8 6",
  aero:         "36 13 -28 26 19 -7 -5 -7 50 -2 4 -7 -7 -14 -5 14 -20 -27 2 -9 25 -12 -4 -12 82 -2 -8 11 -17 22 8 6 -9 -3 -14 -2 -7 15 -6 -6 19 12 59 -12 -6 26 3 -10 -3 17 -4 -6 2 4 -1 -12 8 -11 -8 -7 34 -2 -3 -2 1 1 0 2 2 -5 -1 -1 0 -9 -2 9 12 -12 -4 -5 -5 5 -4 4 -1 -11 -1 -4 5 0 17 -23 18 16 1 -3 -7 26 -2 6 0 -4 -9 10 7 -16 -13 13 -4 5 -7 -7 -8 32 -3 -4 21 -17 23 -1 6 1 -3 -10 4 -8 0 9 0 13 7 21 -13 -4 14 -2 -3 -8 28 -15 -2 3 11 1 -6 16 -4 -7 3 17 -3 -1 1 -1 1 3 0 -2 1 -2 9 2 -5 1 6 6 -4 1 -3 -4 0",
  robot:        "42 10 -14 32 5 -2 -15 -1 58 0 -12 -12 -9 -13 10 -1 -22 -25 48 -3 0 -15 -8 -17 79 -7 -9 23 -18 1 1 1 -4 15 -10 12 -16 7 -4 -7 6 36 7 -3 -6 31 -7 -5 -1 25 -16 -5 7 7 -4 -6 22 -5 -8 -4 24 -4 4 -1 -1 -3 0 -6 1 5 0 0 -2 -6 -8 2 14 -6 3 -2 -4 7 -3 0 -6 1 2 -12 -3 -10 14 -18 35 10 -3 -10 -2 34 -3 -1 -3 -6 -6 8 9 -19 -18 34 -10 0 -6 -10 -7 32 -6 -3 21 -15 8 -2 2 -1 -5 -10 12 -14 3 1 -1 7 23 1 -7 -1 24 -3 -2 -3 20 -17 -11 9 7 2 -2 23 -8 -11 -1 17 -8 10 2 -3 -1 0 0 -3 4 -2 7 0 0 -6 4 17 -6 10 -1 2 10",
  ml:           "7 17 -15 -6 6 -7 -7 -2 5 6 -11 -13 4 0 37 -4 -1 -23 72 -9 24 -6 0 -13 -3 -10 -11 20 -14 40 -8 -2 -7 0 -10 -4 -15 15 -15 -5 -10 29 -6 -1 -4 20 44 7 -2 44 -2 -6 5 18 -4 -1 -12 -1 -11 34 -12 -10 -4 -3 -4 -3 -3 -4 -3 2 -2 11 -3 12 4 -8 21 -9 6 1 3 -5 7 -2 1 4 4 8 1 3 19 -14 -2 14 -5 -3 -4 3 -1 -6 -6 3 -4 21 -2 -3 -21 39 -5 13 -3 5 -9 6 -4 -6 25 -8 31 -5 -2 -2 0 1 3 0 10 -9 -1 -2 25 0 7 -6 10 14 2 -5 28 -3 -3 3 17 -1 -2 -8 -5 -9 19 -1 -5 -7 1 -4 1 -2 1 1 4 1 4 1 6 1 -6 13 -3 5 1 -2 -6",
  econ:         "30 24 -17 -13 22 -3 -19 -10 -10 19 -1 -5 6 -2 3 -13 -2 -12 -7 -7 2 26 -2 -15 -5 36 -8 -4 1 65 -5 1 8 -3 47 -9 46 -2 -4 -13 2 -12 -10 15 5 -13 19 4 -13 24 26 -4 5 0 -4 -7 -8 17 -10 22 -4 -6 -8 2 -5 -3 -2 -8 -5 -3 -5 9 10 -8 2 11 -4 6 -1 -7 -10 -8 3 -1 15 3 3 9 -2 -9 24 -7 -17 28 -6 -12 -8 -6 8 -10 -4 6 2 4 -22 7 -9 1 6 4 9 4 -6 -7 33 -10 0 -11 36 -6 -3 14 -4 30 -9 28 -7 -8 3 -7 -1 -5 3 0 -8 19 -2 -16 25 13 7 2 4 2 -3 -16 23 -8 21 3 -1 -9 4 -2 3 -2 1 -3 3 3 8 9 -3 1 2 3 3 -5 -2 -9 -8",
  astro:        "0 3 -7 -7 25 -2 -9 -7 -1 11 15 -6 -10 -13 9 -7 -11 -12 -5 -1 61 -18 0 -12 15 -7 5 11 -20 34 4 -4 -4 -2 -32 -6 -6 14 -10 -11 -5 6 79 -18 -7 -9 40 -2 -1 31 -2 5 5 19 -2 -3 -5 -4 -4 9 12 -4 6 2 0 5 -2 -11 0 0 4 -16 -8 11 0 -7 12 -1 5 -1 -11 -7 4 1 4 -5 4 4 5 6 8 -11 -6 22 7 -5 0 5 5 14 -5 -11 -7 4 -2 -5 -1 6 -4 34 -14 1 -6 7 -3 -1 4 -8 30 -2 0 5 5 -27 0 3 12 0 -8 -3 2 36 -14 -11 -11 12 -2 4 24 3 4 7 20 1 0 0 -3 0 12 11 -7 8 -2 -2 1 -4 -3 -1 -4 -1 -17 0 9 -1 -6 5 -5 7 0 -12 -7",
  datasci:      "51 28 -3 -16 13 -8 -23 -12 -11 14 11 1 -1 7 17 -13 -11 -1 37 -12 0 9 -7 -11 -15 3 5 36 1 85 -7 -2 11 -9 -8 -12 0 -9 5 -8 0 16 -2 18 -4 -5 8 5 -14 25 1 -7 0 8 -7 -13 -13 4 -13 38 -13 -6 -7 -2 -5 12 0 -6 -7 1 0 6 6 -3 -6 11 14 13 4 -1 2 -3 11 1 -1 5 1 6 -6 -3 28 -3 -9 24 -4 -12 -2 0 9 -2 5 3 1 20 -21 1 -5 18 -1 -5 9 -3 -1 -3 4 -2 24 -12 52 -4 -3 10 4 5 -3 1 -4 -5 0 0 1 -1 11 -4 0 4 1 -15 25 -2 -7 2 4 -2 -3 -7 -2 -9 28 -4 -3 1 -2 -4 3 1 -1 -7 3 2 8 -4 0 -4 6 12 6 1 -3 -4 -4",
  researchsci:  "70 8 -12 0 72 6 -9 -4 -6 12 19 0 -2 -2 1 -7 -18 50 -21 -11 30 -11 -7 4 -16 -4 12 60 -5 9 -1 -12 22 -12 -37 4 -13 -6 -14 -16 1 -6 12 -9 -9 -7 7 -8 -22 11 -2 -3 8 26 -2 -12 0 -3 -2 16 -14 2 19 2 5 -6 -2 8 -1 -8 0 -16 10 4 4 -8 21 -3 -5 -1 -12 -4 6 -5 -3 -7 3 10 -1 2 8 -4 -5 34 4 -10 1 1 5 3 -1 -12 -2 9 -11 0 14 4 -3 11 -12 -3 1 -3 1 -6 24 -16 14 -7 -3 17 3 -30 8 -1 -3 -1 -3 -2 -9 -4 -8 -7 -3 2 -2 -9 18 11 2 6 24 5 1 8 9 -5 11 0 9 7 -12 5 -3 7 -3 -8 -4 0 -6 4 -6 2 0 10 -3 3 -6 -10 -11",
  quantum:      "-5 -1 -17 3 25 -11 -10 -5 17 10 -3 -15 -2 -10 29 -7 -7 -23 3 -2 59 -21 -1 -15 12 -6 -13 8 -14 37 -2 -8 -8 5 -23 -1 -13 12 -10 -4 -6 0 25 -16 -5 -8 58 -8 -2 51 -6 -4 1 26 -5 -6 0 5 -13 3 1 -9 2 2 -1 -5 -4 6 1 3 4 -3 -7 6 4 -15 13 -2 6 -4 -12 -15 9 3 3 -6 3 7 7 12 8 -16 -1 13 -5 -6 -1 13 3 4 -8 2 -1 17 1 0 -11 13 -6 26 -12 1 -10 6 -3 -6 10 -6 39 -3 -2 -1 6 -18 2 -6 7 -4 -2 -2 -1 13 -9 -12 -5 18 0 0 29 1 -7 6 20 -3 -7 2 2 -10 9 2 -9 3 -1 -5 -9 -1 0 1 -2 -2 -10 0 3 5 -8 3 -7 8 -1 -13 -14",
  marinebio:    "20 -1 6 5 39 -4 -10 -11 -6 -6 81 3 -5 -17 -5 8 -12 82 -11 -10 12 -11 -8 -2 -13 -9 -2 23 -16 -7 42 -5 11 -4 -28 1 -4 -6 12 -8 3 -14 18 -11 -7 -6 -3 -1 -7 10 5 -5 3 16 1 -6 11 -9 5 17 -9 -8 27 5 2 -2 0 -5 1 9 -7 -21 13 13 -8 -6 12 4 0 3 -6 -3 0 -3 -1 -1 -1 -4 -4 2 -1 -5 1 25 14 -6 1 0 -2 49 -4 -8 -6 -5 10 -5 47 -7 -4 8 -12 3 2 -2 -7 5 8 -7 -7 22 -6 8 -5 -24 2 0 -1 13 -7 -1 -2 12 -4 -3 -4 9 -7 -2 9 9 -1 4 12 2 2 20 -5 3 19 -1 6 27 1 -2 -1 -4 -5 -6 -4 -4 -19 10 2 -11 -5 1 6 3 0 -12 -4",
  forensic:     "31 3 -19 -4 62 -2 -15 -16 4 -23 -14 16 -16 10 20 -2 -3 7 -3 -14 -10 5 7 8 -15 -9 -5 4 1 -13 -8 -13 63 -7 -10 24 7 -17 -9 22 1 -11 -12 -8 0 -17 -20 -4 -14 11 5 -12 -2 25 -3 -10 7 4 -17 17 -6 16 28 -1 -2 4 2 6 0 -4 -11 -4 -7 -9 5 15 -6 5 -10 2 -3 -4 0 -5 -18 -3 -2 1 0 3 12 -20 3 30 -3 -12 -15 8 -6 -2 -6 -15 3 12 -14 3 9 2 -16 -1 -4 -3 -6 0 3 -7 -3 5 -8 -15 -6 35 -2 -7 14 11 -26 -8 3 -7 -3 -6 -7 -2 -6 -2 -3 -15 15 16 -2 -10 26 -4 -4 14 19 -10 19 -1 15 24 -9 -1 -6 -2 2 9 4 -3 -5 6 -7 4 14 -7 -3 -16 -3 -3 -13",
  climate:      "67 19 -12 9 26 -6 -9 -2 1 -1 89 -5 -9 -26 -3 3 -20 53 -3 -9 10 -5 -6 -17 2 33 4 13 -26 17 21 6 16 4 -27 -12 20 -9 -1 -19 8 -12 48 -12 -1 16 -1 0 -17 10 -4 7 1 3 -2 -15 9 -3 3 12 13 -7 14 4 -5 -6 -7 -13 -5 5 -3 -13 38 -1 -8 -4 6 5 -1 -4 -9 -4 5 -3 8 -2 -3 -3 -7 -1 19 -6 -1 34 13 -12 2 3 5 30 -2 -7 -10 -3 1 -5 24 -2 -6 4 -4 -2 -5 0 8 0 0 -12 11 9 0 14 -2 -24 -8 10 1 12 -3 0 -10 19 -11 -1 -1 1 0 -9 14 6 1 3 12 5 0 8 4 4 19 4 5 2 1 -6 -3 -1 -5 7 0 3 -13 19 2 -10 5 7 5 4 0 -11 -2",
  designer:     "85 -6 -1 -4 -6 -7 -13 60 -5 2 -8 64 7 -6 -10 -8 -1 -1 17 2 0 -4 -10 -16 -15 -8 2 15 36 -15 -8 30 -9 -24 -1 20 -19 10 -10 -14 52 16 -9 17 18 24 -6 13 -6 -9 -7 -9 21 12 -2 4 12 -14 7 -7 14 -7 -4 3 -4 -4 1 13 -8 -4 0 -8 1 -1 -1 -4 2 -2 16 0 3 0 6 -5 -7 -1 2 -3 -4 -7 2 0 4 0 -4 -14 28 -2 -2 -7 37 1 11 -3 -16 3 -8 7 -4 4 1 5 -7 -14 -7 2 13 16 -12 0 23 -7 -1 -12 3 -19 4 -9 -5 23 10 1 -3 14 22 -4 9 12 -2 4 1 17 -3 3 10 13 -12 -4 4 15 -2 -5 5 -1 -6 -3 -1 0 -3 2 0 -2 7 7 -4 9 1 14 4 1 2",
  architect:    "43 -3 -4 23 -2 -12 -2 25 1 -14 8 42 -6 -9 -3 -6 -20 -13 -14 -14 0 -3 -7 -2 -2 16 3 -3 2 17 2 15 -3 -5 -11 0 5 17 -4 -3 51 -16 -3 -8 66 27 0 2 4 2 -10 -3 13 1 4 -7 13 -6 2 -6 75 0 4 -2 -3 6 -4 7 -5 -6 2 -4 4 -2 3 -11 -1 -5 13 -6 -11 -5 -5 3 5 -6 0 1 4 -2 3 -10 13 0 -1 -7 18 1 0 5 31 4 4 2 -9 -6 -12 -9 -5 2 6 1 -6 0 11 4 1 -3 10 6 14 -7 -5 -16 -2 -6 12 -5 -4 33 -14 -1 -2 44 26 5 4 4 8 -8 -6 15 8 -1 0 13 -9 -5 1 42 -1 -6 -4 5 -1 -2 7 -7 -1 1 4 -3 2 9 -4 0 -3 10 2 -10 -10",
  indusdesign:  "70 -13 -12 43 1 -9 -10 35 31 3 -17 42 8 -11 -5 0 -24 -14 -9 -16 -4 -9 -17 -11 21 -7 5 29 15 -2 -4 29 -12 1 -1 35 -10 6 -7 -1 42 5 0 -3 28 52 -6 2 -2 -3 -19 -6 17 5 -2 -6 47 -5 2 -11 36 -11 -9 -4 -3 -4 -6 15 -2 -5 -2 -3 -7 1 -2 -3 -2 -1 19 -6 -5 0 2 -3 -3 -1 9 -5 3 -1 1 -14 25 0 0 -10 24 12 1 -9 23 7 0 0 -7 -9 -4 0 -8 1 1 0 -2 15 0 1 15 3 -4 0 20 -6 -3 -7 14 -14 10 2 0 29 1 -5 -3 14 29 -4 4 5 -5 -9 -4 17 10 -1 -3 28 -7 -5 -3 14 -2 -10 4 5 -3 6 8 4 -2 0 3 -4 0 1 0 3 -4 21 -1 -3 4",
  gamedesign:   "48 10 -9 -3 -8 -12 -3 42 -7 -8 -16 -2 -3 19 37 -1 4 -12 32 6 -10 -12 49 -13 -9 4 -4 18 -24 -5 -9 13 -22 0 -4 20 -12 41 -14 20 22 18 -7 -2 4 27 -1 55 10 15 5 -5 28 14 5 10 -11 -3 -8 7 17 -3 -7 -1 -1 -5 -2 2 -4 10 -4 -4 -6 5 -8 -15 0 -2 18 3 -1 0 -3 -9 -3 -5 1 -7 -7 -4 4 -10 2 0 -4 -5 27 1 -2 -7 1 2 13 19 1 1 -11 24 0 0 -14 29 -8 -4 0 0 20 -4 5 -1 11 -11 0 1 -1 -18 19 -24 5 9 12 -5 8 6 18 6 34 6 22 -3 -8 30 7 5 7 -3 2 -4 11 9 -1 -8 3 -1 1 -5 1 -2 5 2 -2 -1 11 -4 -12 5 3 20 5 7 11",
  fashion:      "52 1 12 11 -13 -5 -11 31 -15 -9 -13 60 6 -7 -7 -5 -7 -1 -25 11 -4 -3 -20 -3 -18 -1 7 4 90 -4 -8 0 -13 -1 6 32 -7 -2 -5 -7 24 -4 -6 23 -1 7 -13 -5 4 -17 -6 -2 22 -6 -1 -9 42 -6 13 -5 10 -7 -7 -3 2 1 0 13 1 2 -2 -2 -1 1 14 -2 -4 -2 18 -1 -1 4 0 -4 -6 2 -4 -7 3 -5 -2 -1 18 -13 1 -8 39 -9 -5 -4 42 6 -3 -13 -2 6 1 -15 -5 -8 2 1 -2 -17 -7 7 0 40 -16 1 1 -16 5 6 19 -2 16 -4 -5 24 -8 -8 5 10 10 -10 -3 14 -8 5 2 28 -2 -1 0 26 -2 0 1 19 -3 -11 2 -4 -2 -6 8 0 -3 1 2 -6 1 5 -9 -4 -5 22 0 -7 4",
  doctor:       "49 22 -2 -6 45 53 5 -5 -2 11 -29 -4 -10 16 2 20 -13 32 -13 -5 4 -12 -10 77 -1 -14 -12 8 0 -13 0 -7 14 0 -23 24 -8 -22 19 -11 -4 -6 -10 -19 0 -9 -5 -2 -5 4 -12 -10 -8 18 6 19 5 -3 -8 7 -2 28 27 -9 -3 -7 2 10 -10 -9 13 1 20 -6 13 1 13 -12 -7 -2 -3 -17 -5 0 -1 -7 -5 7 8 7 7 15 -5 16 32 13 -10 -3 11 1 0 -12 6 8 3 0 33 4 -8 -1 -6 -8 18 -5 2 -1 -3 2 8 -6 -3 17 -2 -10 12 -3 -11 8 -6 0 1 -6 -10 -2 -6 0 -4 -4 14 0 2 -9 22 5 6 3 3 -2 5 -3 19 17 -10 -1 -4 -1 3 -1 -7 0 -4 16 -5 4 7 3 -10 -8 -4 -2 -10",
  nurse:        "82 4 16 -5 6 76 4 -2 -8 10 -21 -6 -18 5 -11 12 -14 23 -22 -15 -6 5 -2 62 -14 -14 2 -8 3 -21 -10 -5 -1 -9 -25 6 -14 -16 23 -15 -12 -20 -24 -10 -3 -8 -15 -7 3 -10 -11 -7 -8 0 2 42 6 -14 -12 3 -9 36 20 -2 7 12 4 -4 -6 -10 12 -6 25 -13 -11 9 -2 9 -7 2 7 2 -14 -1 2 -3 -7 -8 -2 -9 2 10 2 -7 26 -1 -2 -5 5 4 -5 -12 -3 -2 -1 -2 34 -11 4 -12 1 -4 23 -1 -5 1 -2 0 3 0 -3 3 1 -14 1 -5 -10 4 -11 -5 -6 -11 -5 -4 -8 -9 -6 0 3 0 -2 -11 0 8 14 3 -11 0 2 -2 11 18 -12 3 0 -1 -7 -10 -13 -2 -5 14 -6 -10 18 -7 0 -7 0 2 1",
  therapist:    "64 -12 23 -10 6 54 -5 -2 -13 23 -15 -9 -14 64 -7 -14 17 4 -22 -9 11 -18 5 29 -17 -6 -1 -5 -1 -20 -8 -7 8 7 -28 -3 -14 -5 3 -9 -8 -25 -8 0 -2 -7 2 -2 18 -8 0 -5 -1 -3 2 62 -23 -7 -12 13 -7 16 -13 -10 -2 11 -13 -10 -7 -1 17 -11 15 1 -10 6 -10 12 -2 -8 -5 -7 -5 -7 2 -5 -4 1 -8 2 -8 11 -6 0 13 -4 0 -6 10 -6 0 -8 26 -7 -11 8 16 -19 1 0 -11 6 14 -13 -2 -1 -8 3 -10 0 -5 0 2 -17 2 -3 3 -6 -11 -3 -16 -8 6 -4 -9 1 -3 2 -8 -5 11 -1 7 -6 32 -12 -16 6 -1 -2 23 -7 0 -3 4 -11 2 -5 -7 3 -9 19 1 -8 3 -7 9 0 1 -4 -1",
  dentist:      "29 5 -14 19 15 36 -13 -8 0 -4 -39 22 -6 -1 7 -15 -16 24 -10 -5 -10 0 -17 44 -8 -12 3 -3 17 2 -20 -5 0 0 -9 52 -12 -14 -4 -13 3 -3 -18 -13 -3 -18 -8 -6 -16 -1 -13 1 -6 37 -2 11 25 -11 -7 -1 8 23 12 -2 1 2 -4 15 -2 -7 9 8 -4 -5 10 22 -2 16 -11 -11 -2 -7 -2 0 -12 -2 -6 6 -2 -2 5 -1 26 -4 16 -4 -5 -5 -2 -11 20 -8 1 6 -18 -7 24 7 -6 -6 -1 -10 16 1 -12 0 -3 12 8 -22 -6 3 3 4 28 -2 -15 -2 -14 0 1 -13 -9 -3 -5 -2 -6 6 10 3 -3 -11 19 -1 7 26 -9 -9 1 7 14 14 -5 -2 3 -8 4 -7 -9 3 8 1 -7 6 8 -8 10 -8 -18 -4 -10",
  vet:          "32 4 -9 8 22 17 -13 -17 -8 -14 40 -1 1 -1 -1 0 -17 87 -10 -6 4 -7 1 38 -7 -5 1 5 -8 -18 2 0 0 -7 -22 10 -12 -10 13 -4 -6 -15 -7 -19 -5 -4 -8 -5 -8 0 -12 -1 -5 11 1 15 19 -7 1 14 -6 16 39 1 -1 5 -5 2 -5 0 -5 -10 8 -2 1 3 -1 6 -11 4 -2 -9 -1 -2 -2 -2 -4 -4 1 2 4 -7 14 15 27 -6 -5 -1 -5 28 -4 -10 -4 -4 2 -12 45 -6 6 1 -7 -4 18 -1 -6 6 -2 -9 -6 1 -5 4 -3 -11 4 -7 -8 11 -3 -8 -10 -1 -9 -3 -5 -7 -6 -4 -2 1 3 -6 10 2 13 26 -10 -3 8 -4 19 26 -1 -2 4 -1 1 -2 -5 -1 -8 13 -5 -2 9 -1 0 -7 -2 -6 -11",
  law:          "92 15 2 -14 10 1 20 -10 -2 -5 -9 -4 -2 10 20 -6 54 -21 -16 8 -4 7 -5 -3 -17 41 -6 -10 8 -14 11 -2 51 -18 -15 -13 19 -7 -5 44 -16 -25 -13 -24 0 -11 -9 7 -21 7 22 16 -10 -1 6 -6 -15 57 23 -7 -7 16 -11 4 -7 -10 2 5 2 -4 0 4 8 -5 22 11 -4 -3 -13 -1 -10 -7 3 2 -8 -5 -4 9 2 0 16 -2 -7 15 -1 2 -4 -3 2 -9 -4 -3 3 2 0 34 -5 -11 8 -2 1 -8 5 -10 21 -4 -4 8 -2 -4 0 18 -3 6 -15 25 -9 -5 28 -11 -12 -7 -15 2 -8 3 0 -8 4 14 14 -3 5 -6 1 -6 47 17 -4 -8 8 -12 -3 -1 -9 2 1 3 -1 3 7 3 -4 13 4 0 -7 -4 -8 -3 -2",
  policy:       "100 29 5 -1 18 19 19 -10 -9 13 9 -13 -12 4 -8 -19 27 -7 -21 3 -8 10 -13 5 -12 65 1 -10 -14 -4 13 -1 39 -7 -2 -23 47 -10 -9 7 -7 -23 -8 -8 -3 -1 -10 10 -10 -5 26 9 -5 -6 9 1 -16 29 13 -10 3 -7 -14 -3 -7 2 -16 -6 -2 -10 6 -10 49 -11 8 -3 -5 -7 -11 2 -12 -11 0 6 13 -8 -4 3 -5 -6 15 -2 -7 25 9 -1 -7 -11 5 3 -4 6 -4 -4 -16 21 5 -7 0 1 3 -5 -1 -12 37 -2 2 -17 0 -1 -1 25 -5 3 -19 29 -4 -7 -4 -9 -14 -6 -15 0 -3 -5 5 -10 -2 12 -2 -4 10 2 -2 -13 13 12 3 -7 6 -10 -3 3 2 1 5 5 0 9 -4 23 -6 -4 4 2 2 -1 -7 -5 1",
  diplomat:     "62 8 29 -11 -3 10 18 -9 -13 11 -9 -5 1 11 -7 -6 56 -21 -16 4 -2 -6 -25 -9 -19 35 14 -2 2 -31 66 1 13 9 -3 -22 39 -10 -8 5 -17 -21 -2 -19 -1 -6 -4 4 -9 3 18 19 -13 -4 10 2 -7 14 17 -11 -5 32 -12 -8 -3 3 -4 0 7 -4 -2 -10 15 -11 16 3 0 -5 -7 20 -10 -6 0 13 8 -5 -5 11 1 -12 -1 18 -3 0 11 9 -3 -12 6 4 -5 1 20 -11 -5 32 -4 -16 -3 -2 9 -3 4 -17 25 3 -6 5 -13 24 -6 2 -3 4 -12 25 -3 1 -2 -13 -8 -7 -10 4 -7 -1 -1 -3 -1 14 20 -6 -4 3 13 -12 9 14 -8 -5 17 -8 2 1 1 0 1 -5 -1 1 -5 9 -6 7 5 3 -3 -3 11 -9 0",
  journalist:   "110 0 17 -19 32 -7 -19 2 -2 8 6 16 6 13 -1 9 60 -22 -17 4 -9 0 20 -8 -16 28 0 -4 -12 -2 36 -4 64 -12 -17 -18 48 -15 0 8 -8 -11 -2 0 -3 -8 -10 -6 15 -14 48 19 7 -2 -17 -4 -19 29 -4 7 -5 -3 -8 2 3 -7 0 -8 -1 -9 2 -12 16 6 -10 -8 0 -2 6 20 3 2 9 -9 -1 5 1 -4 3 -8 -4 10 -8 21 -4 5 2 -5 4 1 2 6 14 -1 4 35 -5 -14 2 0 -8 7 4 -16 11 -2 4 2 -7 13 0 17 0 -10 -18 20 -1 2 -2 -6 -9 1 10 1 -2 0 5 7 -2 32 10 3 5 1 8 -12 10 1 9 -2 11 -1 2 2 -10 1 -6 -6 -4 5 -3 6 6 1 -8 7 3 11 7 4 2",
  director:     "67 -16 -7 -10 -1 -12 25 41 -4 -5 -1 26 0 20 -9 11 5 -4 12 25 2 -17 61 -8 -12 -1 -18 13 -14 -29 6 -9 -1 9 -16 -2 10 30 -5 -4 1 18 0 5 4 -8 1 8 36 -16 8 17 23 14 25 3 -6 0 1 -7 12 3 -3 -1 -3 -13 -2 0 1 -7 -1 -7 -8 19 0 -14 -7 -14 14 9 5 -5 -4 1 -3 -2 7 -3 4 3 -13 8 -3 0 5 13 36 -7 -4 2 27 2 14 -8 0 -2 -10 4 3 -5 -16 34 -2 -8 -2 -2 7 4 -17 6 -3 -8 0 -11 -6 -10 16 -14 -8 3 5 2 9 4 -2 1 0 31 -9 2 2 20 7 12 15 3 0 9 -4 6 11 4 0 1 -3 -3 9 -3 0 3 -2 1 12 12 -22 4 0 17 11 10 -3",
  novelist:     "53 -9 -19 -15 8 -10 -17 28 -2 1 8 -7 -1 38 -3 -10 82 2 -14 -5 12 -12 53 -8 -7 -3 -5 -9 -22 -30 -4 -5 3 -5 -17 -11 6 31 -17 -3 -8 -19 3 -4 -7 -10 2 8 32 -14 53 -4 28 -2 -5 10 -13 3 -6 -6 -9 -12 -5 9 -3 -2 -6 -4 1 12 4 -11 -3 13 -3 -10 -6 5 19 -5 -8 3 23 -1 0 7 1 8 -4 4 -3 -12 -13 -2 -2 -13 29 -5 0 -5 -3 5 19 -5 -5 38 1 -17 -13 9 -11 33 -2 -8 -5 -1 2 -1 -21 -1 -4 -14 -5 -19 -2 10 21 -14 -1 -8 -7 3 2 -3 -5 6 -4 17 -4 35 4 27 9 1 10 -11 5 -6 2 -3 -8 0 3 -5 -1 -8 -3 -6 2 -2 -5 -2 12 0 -8 2 0 19 -3 -2 4",
  musician:     "41 -15 5 -9 -11 0 -7 30 7 -9 -4 -20 -1 -11 -7 8 1 -11 4 18 0 -21 -2 -3 15 -12 -1 0 -14 -3 4 -16 -17 89 -17 -7 -21 0 -2 -3 -20 7 8 -12 -17 -8 -3 -8 40 -12 -4 7 16 16 -2 1 4 -10 -11 13 -11 1 -6 1 -1 8 -3 4 2 5 -2 -7 -2 18 0 -2 2 -2 20 -2 -3 -2 0 1 1 4 4 -3 3 4 -16 -3 -2 -12 -4 -14 52 4 -2 -2 0 -5 -1 -8 4 -2 -1 8 19 -2 -23 4 3 6 -13 1 -1 -2 -13 3 -10 -11 30 -13 -4 -13 7 -2 -9 -5 -3 3 -9 -7 -4 1 -1 26 -11 -5 8 28 10 -8 10 17 -2 -12 -2 -3 1 1 -1 0 6 -3 3 -4 0 -4 -9 -1 7 1 -8 1 1 22 -4 -2 -1",
  actor:        "27 -11 16 -9 -12 0 -10 22 -7 10 -10 -17 -14 20 -10 21 5 -7 -27 71 -6 -23 48 -2 -10 -4 -12 -2 3 -7 -10 -7 -18 43 -23 -4 -8 14 27 4 -12 -3 -8 -6 -9 -15 -5 2 55 4 -4 30 15 -1 -8 14 -5 9 7 -5 -4 -3 -10 -3 4 -3 4 10 -6 -4 6 -6 1 -4 8 -11 -4 -8 11 12 -1 1 -6 -7 -4 6 8 -6 8 4 -11 17 -4 -8 -2 1 25 -8 0 -2 2 -5 18 -11 9 3 -4 -15 31 3 -21 28 2 -9 0 -3 -4 8 -19 3 -8 -12 11 -18 -5 -7 16 4 -3 -4 0 0 -1 -4 -11 -4 -1 34 -9 2 18 24 1 -6 18 -4 -2 12 -7 -6 2 -6 3 0 3 2 3 -2 -3 3 -8 0 4 7 -9 -6 -2 17 10 3 -1",
  photographer: "48 -23 -4 -11 1 -18 -23 32 -8 -16 41 76 2 7 -23 9 -19 15 -9 -7 3 -23 6 -6 -15 -9 -3 -11 15 -29 44 -10 7 -18 -7 12 0 3 -5 -7 13 9 30 9 9 -21 -14 -7 21 -18 -6 -4 24 -2 -10 -5 1 -5 2 -3 9 -5 5 -3 7 -10 5 3 6 -3 0 -4 5 21 -1 -14 -13 -7 19 11 7 -2 16 0 -6 -1 5 -8 6 -1 -17 -11 -1 -6 1 -11 24 -1 -11 21 35 1 2 -14 5 -4 -2 -7 -5 0 -11 9 -5 -3 -10 0 -1 5 -21 16 -5 -10 2 -13 7 4 6 0 -10 5 3 9 -14 1 -4 -7 -4 24 -13 5 8 21 2 -6 2 18 6 -5 -4 18 -2 1 -1 5 -7 6 4 7 -1 3 -10 -4 18 1 -21 -8 -2 15 1 2 -3",
  teacher:      "133 -3 24 -6 -4 50 5 2 -6 76 -10 -14 -9 4 -5 -18 20 7 -13 16 -2 -7 11 5 -21 0 -6 -7 -17 -8 -8 -7 0 19 -25 -16 -14 -1 18 -22 -5 -22 -11 -21 -10 -3 -10 -5 7 5 11 31 2 -10 11 30 -14 -4 -13 2 -10 3 -7 9 2 10 0 11 1 -10 3 -14 4 -12 -7 11 16 13 -2 1 -12 -2 -14 0 4 1 -4 4 -7 -7 -7 18 0 -4 16 -5 5 -3 33 1 -7 -10 6 -3 -6 9 6 -9 -6 -4 -8 -4 12 -6 -2 3 -3 -7 -4 -3 -5 5 2 -20 -6 0 4 2 -13 0 -19 -3 -5 -2 -5 -2 -2 -2 -2 5 6 3 -3 13 24 -2 -10 11 0 0 15 4 -1 -1 -2 -2 -4 -13 -3 1 -1 12 -8 -11 10 1 8 2 0 -4 1",
  professor:    "82 -8 -2 -19 43 0 -14 1 -2 49 8 -3 -7 14 4 -13 27 7 -19 6 48 -8 2 -6 -10 4 -11 4 -17 1 -5 -10 16 -9 -14 -1 12 5 -18 -6 -3 -27 1 -3 -4 -12 30 3 -12 18 33 20 4 20 -1 7 -5 21 -14 8 -11 -4 1 7 -2 -5 -9 3 1 6 -4 -11 1 1 6 -4 15 1 1 -6 -16 -10 7 1 8 -1 0 23 -5 12 1 6 -11 29 4 -10 11 6 23 -5 -3 -6 5 4 -13 13 -3 -2 -1 20 -6 7 3 -4 9 -8 -9 -3 9 1 -4 20 -3 -18 -4 8 2 -14 -3 0 -13 4 -8 -3 -5 10 -2 -7 20 27 8 8 19 -3 10 -10 17 -10 7 2 4 -4 -1 -3 3 0 -3 -7 -3 -6 -17 13 7 -7 -1 6 -3 8 1 -9 -5",
  coach:        "80 -5 19 4 -20 25 31 -8 -4 43 31 -12 -9 11 -17 24 -21 -10 -22 7 -12 -23 -16 4 -16 -11 -6 -6 -6 -9 -8 -8 -4 13 -14 -17 -14 -5 96 -9 -4 -12 -1 -12 -7 -1 -18 0 3 4 -17 7 -5 -2 22 23 -3 2 2 10 3 17 -8 0 1 -1 -1 3 3 -2 0 -4 1 1 9 -5 6 6 0 4 8 3 -15 5 7 -4 -1 -11 3 5 -7 9 0 -11 13 19 -3 4 20 21 -11 -5 3 -5 21 -13 2 -14 9 -8 -13 -12 10 2 2 -3 -7 -5 -8 -2 -6 -2 8 -4 -13 -9 -1 31 -4 -3 -5 -1 -3 -8 -7 -13 -5 1 6 -16 4 -4 -7 21 10 2 2 7 -3 -2 8 10 4 1 2 -3 2 1 -4 -5 -7 14 -2 -5 8 3 5 2 4 6 1",
  chef:         "53 -8 23 51 0 7 7 6 -4 -6 0 -2 4 -8 -8 2 -14 14 -19 -6 -22 6 -16 -9 -19 -3 89 46 -17 -7 -2 -2 -7 -11 5 2 -20 -8 -7 -3 -7 -17 -4 -10 -3 1 -32 -2 2 -1 -6 -5 5 -2 13 7 25 -6 8 -7 -14 -1 29 -2 -3 -6 3 13 -2 0 -2 -3 -12 3 2 -4 2 8 4 1 6 14 0 -2 -4 -1 0 -9 1 0 -3 -5 32 -8 3 9 15 -3 -3 -4 -4 6 -3 -5 3 -11 1 -19 -3 -17 5 -1 3 -5 -8 28 6 4 -11 0 -2 -8 1 3 7 -9 -3 -5 -3 -6 -14 -4 -6 -6 5 -25 -2 8 -3 4 7 8 2 15 -2 30 4 4 -6 -1 16 22 -2 0 -3 3 -5 -3 -3 -3 -1 -3 3 -6 5 1 0 1 -4 8 13",
  carpenter:    "58 -12 -19 60 -13 -10 -15 2 15 -6 20 11 -13 -8 -12 -1 -19 -14 -33 -17 -12 -6 -11 -13 24 -12 14 -12 -11 -15 -11 1 1 3 -11 21 -21 -10 17 -8 14 -27 -11 -18 26 28 -28 0 -8 -13 -15 -9 -6 9 -2 -12 55 -9 -12 -12 29 -6 13 4 6 -1 8 0 1 1 -11 -5 -18 6 -9 2 -12 12 7 -8 7 17 7 -5 4 2 -8 -17 -6 -6 -2 -17 41 -6 0 -12 1 14 -2 10 7 -8 -7 -6 3 -19 4 -8 -14 -12 3 -9 -4 14 -14 7 -6 2 -6 -3 0 -7 2 -4 5 -21 -14 9 -3 7 -24 -1 -15 9 19 -24 -4 5 -11 -23 -11 -6 3 -3 0 38 -7 -12 -5 9 -1 10 2 2 -5 1 -13 -5 -2 -4 1 -3 2 -11 3 -4 7 -4 -9 -4 16",
  mechanic:     "76 -10 -4 51 -7 -10 -10 -10 61 -8 2 -10 -9 -3 -7 23 -20 -13 -2 -12 -4 -15 -20 -18 74 -11 -5 -13 -25 -8 -3 3 -9 9 -11 13 -19 -19 30 -10 -5 10 2 -11 -7 20 -24 -9 -3 2 -14 -10 -7 0 1 -9 43 -10 -10 -1 8 3 12 -1 9 2 5 -6 2 3 -9 1 -12 -6 -10 5 -11 8 -5 -6 9 21 -8 1 -1 -1 -9 -13 -4 0 4 -12 33 0 -9 -10 -6 33 -6 -7 -6 -2 -5 3 16 -26 -12 -1 -11 -9 1 -21 -5 35 -12 2 0 -20 -5 -4 0 -2 1 -6 6 -18 -10 4 -1 1 0 0 -12 -6 5 -17 -6 2 4 -17 -4 -2 -1 -3 -5 27 1 -12 2 6 -5 15 5 3 -3 5 -2 -1 1 -6 5 -5 -2 -7 14 -5 5 -1 -2 9 22",
  pilot:        "71 4 1 3 -18 -4 -9 -29 22 -12 25 -5 -15 1 -5 58 -5 -26 -3 -1 -3 3 -11 -1 54 -4 -6 -15 -9 -2 56 1 -3 -3 -10 -7 -4 -10 28 -17 -7 -5 61 -20 -11 -11 -11 -15 -16 7 -14 7 -7 11 11 -10 8 -10 6 -1 12 38 0 -1 -5 -2 3 -3 4 6 -7 0 -14 -9 6 5 1 -13 -14 12 -2 2 -7 11 -1 -10 -6 -3 8 2 -4 -6 6 0 1 -4 -15 14 -4 12 -4 -12 -4 1 25 -2 -7 -8 5 -3 -3 -9 1 29 -2 -4 -9 -9 -5 18 0 1 -5 -4 -4 -5 -10 12 -11 -4 -5 29 -20 -6 -3 -7 -10 -11 5 -10 1 -1 14 9 1 9 -5 5 5 13 14 3 0 0 -3 7 -1 0 8 -1 8 -4 -7 9 8 -3 -1 -9 -3 5 4",
};

// How alike two careers are, in hundredths. Each row lists the careers after it in MATCH_ROWS.
const MATCH_NEAR = [
  "140 193 118 86 155 153 82 48 171 72 17 37 2 32 41 26 26 19 40 112 29 50 24 32 1 24 27 0 13 4 16 4 9 1 0 4 1 79 21 17 3 10 0 1 0 0 3 11 12 7 0 1 8", // ib
  "189 90 177 42 97 30 29 56 72 1 0 0 133 93 107 50 51 175 130 75 176 52 132 10 41 41 11 17 9 40 0 16 0 6 6 5 32 18 0 13 1 5 4 1 0 4 36 2 1 3 8 6", // quant
  "77 103 50 108 80 20 124 100 18 19 4 38 34 40 27 17 51 123 30 75 22 37 1 19 33 1 11 4 22 3 6 1 0 2 4 41 23 14 13 5 0 2 1 0 1 11 11 4 1 5 25", // trader
  "200 45 96 24 37 28 52 6 4 0 48 166 48 36 23 47 98 37 96 34 40 9 92 41 4 16 6 14 6 14 19 4 60 5 61 40 5 8 0 1 3 1 0 21 12 4 8 5 7 31", // accountant
  "52 101 12 34 23 59 1 0 0 81 155 64 52 36 106 139 59 177 55 68 12 65 57 3 21 10 25 1 19 6 5 29 3 40 30 1 10 0 3 3 1 0 11 26 1 2 2 6 24", // actuary
  "179 101 173 149 47 57 102 23 39 44 37 26 26 36 108 31 47 41 29 13 48 35 10 16 12 24 1 39 23 40 18 5 126 85 93 49 29 14 0 27 1 37 48 49 12 3 8 15", // consult
  "71 82 113 61 12 30 3 60 58 55 44 39 64 191 52 123 61 53 19 61 62 9 25 17 36 2 33 3 19 14 8 114 120 37 55 8 15 0 5 0 12 74 12 3 5 13 13", // strategist
  "155 177 155 138 81 69 36 9 10 7 16 15 21 2 13 6 5 3 2 5 44 13 25 17 40 7 16 19 4 5 29 9 34 20 37 14 13 23 18 23 5 58 70 22 17 6", // founder
  "90 138 88 84 47 100 62 49 24 40 56 27 24 59 27 32 9 34 28 78 18 17 49 14 40 40 48 19 8 52 43 55 29 35 10 3 24 4 52 28 57 16 5 7 13", // pm
  "127 83 113 52 23 12 17 10 15 23 67 13 23 16 15 10 16 10 19 2 5 10 15 21 17 36 11 5 37 19 42 35 21 12 5 23 4 27 26 39 9 3 8 3", // vc
  "164 57 133 66 52 39 32 33 65 51 33 106 25 43 0 20 26 56 29 25 43 44 10 3 13 0 2 19 12 6 17 25 24 20 17 33 7 11 8 15 9 1 0", // growth
  "178 206 4 1 3 0 1 3 4 0 7 3 0 1 4 1 132 43 54 50 130 11 22 43 5 1 12 11 43 68 112 65 41 85 96 36 9 32 27 21 2 2", // marketing
  "160 0 0 4 0 0 0 17 0 4 1 0 2 5 11 33 9 8 23 36 20 39 68 8 2 79 55 161 134 71 47 33 130 27 66 20 93 23 4 1 5", // pr
  "2 1 1 0 1 2 1 0 4 0 0 2 1 0 113 37 45 44 129 8 14 27 4 1 6 4 30 63 121 59 89 133 128 26 6 23 21 17 1 1", // smm
  "187 190 88 160 207 57 69 158 68 108 26 59 50 36 25 34 127 5 30 5 15 19 17 33 30 1 26 5 15 9 0 3 10 51 4 8 19 39 15", // swe
  "174 63 85 154 60 56 168 57 77 17 90 51 20 19 14 49 1 21 8 8 31 8 40 32 2 15 1 6 3 0 0 13 31 2 2 6 19 28", // dataeng
  "59 110 132 48 52 98 57 80 20 147 41 22 17 19 58 0 29 2 18 14 10 79 42 8 38 2 15 1 2 0 8 47 2 1 9 24 13", // secureng
  "206 71 45 138 69 77 126 35 47 68 15 63 94 23 17 31 14 11 37 27 20 24 0 21 1 9 8 0 9 6 40 6 22 67 172 158", // aero
  "134 37 61 72 59 86 37 48 46 28 42 125 59 22 32 18 12 57 32 20 23 0 21 3 10 16 1 11 8 36 9 29 102 192 103", // robot
  "73 117 199 87 160 20 52 55 23 19 18 65 0 27 0 14 10 9 26 28 1 22 1 12 5 1 0 7 59 0 1 6 18 7", // ml
  "57 162 67 61 23 64 101 6 20 15 20 1 27 0 14 13 11 87 158 44 100 0 14 1 0 1 12 110 0 0 7 16 8", // econ
  "100 160 212 38 53 104 9 19 18 19 0 32 0 18 13 13 25 30 1 31 3 18 5 1 6 11 134 1 2 8 21 37", // astro
  "114 109 30 86 105 18 25 18 41 2 33 3 17 15 13 36 51 6 39 0 10 2 0 0 18 72 9 4 7 16 9", // datasci
  "148 147 165 163 16 22 30 16 4 143 37 38 60 90 41 57 3 53 2 23 4 2 10 24 159 3 15 17 31 23", // researchsci
  "27 52 62 16 20 18 30 1 30 0 16 13 11 26 28 0 29 1 15 6 2 0 10 115 1 1 8 21 25", // quantum
  "64 178 11 17 34 3 15 51 42 26 51 180 16 36 6 41 5 16 8 2 60 23 59 20 27 50 50 49", // marinebio
  "64 16 22 29 19 7 116 39 37 73 48 121 84 14 75 4 24 2 3 5 17 79 5 10 22 31 30", // forensic
  "13 27 21 14 2 48 26 28 23 84 46 132 26 60 2 14 4 1 22 30 93 18 10 24 31 32", // climate
  "150 179 142 165 15 14 30 20 10 7 12 9 32 94 68 44 37 155 22 17 11 34 68 12 3", // designer
  "183 62 106 14 12 4 28 18 12 16 1 19 62 43 38 23 112 2 16 5 43 145 39 12", // architect
  "75 148 22 22 8 68 32 11 13 0 24 62 46 48 25 105 6 21 9 69 188 125 44", // indusdesign
  "35 9 3 25 2 1 24 13 5 37 124 122 54 51 59 10 18 5 16 22 5 1", // gamedesign
  "5 20 6 37 18 1 1 2 17 82 40 56 53 168 7 2 10 63 93 32 11", // fashion
  "197 137 174 149 25 57 29 37 5 16 4 13 4 85 66 59 9 19 27 29", // doctor
  "180 152 159 9 42 46 21 8 9 11 25 9 163 21 114 58 40 33 31", // nurse
  "58 68 28 58 83 80 39 82 15 65 10 191 92 120 9 7 11 7", // therapist
  "131 14 26 14 17 1 6 8 6 17 45 24 29 45 78 67 33", // dentist
  "7 30 10 14 2 7 7 3 20 48 25 37 52 66 67 27", // vet
  "185 120 148 22 23 6 15 1 25 67 24 10 3 9 18", // law
  "153 171 6 26 1 7 4 55 102 23 3 7 16 16", // policy
  "149 21 25 5 36 13 85 45 53 11 0 1 27", // diplomat
  "86 159 22 70 82 61 130 25 10 14 19 18", // journalist
  "174 127 171 169 27 13 32 29 25 2 2", // director
  "97 132 97 50 89 9 27 25 10 6", // novelist
  "156 83 34 6 16 32 35 17 7", // musician
  "52 69 15 43 18 12 1 3", // actor
  "2 6 7 43 70 17 26", // photographer
  "117 165 12 9 10 11", // teacher
  "36 1 13 25 13", // professor
  "45 26 28 48", // coach
  "114 77 19", // chef
  "183 56", // carpenter
  "159", // mechanic
  "", // pilot
];

const MATCH_IDS = Object.keys(MATCH_ROWS);
// Each row unpacked: where it starts, what a yes and a no to each question are
// worth, and `gap`, the total of what a yes adds over a no.
const MATCH_TABLE = MATCH_IDS.map(id => {
  const [start, ...rest] = MATCH_ROWS[id].split(" ").map(n => n / 100), yes = rest.slice(0, MATCH_ASKS.length), nos = rest.slice(MATCH_ASKS.length);
  const no = yes.map((w, i) => nos[i] ?? w); // an either-or question has no "no": the other side counts the opposite way
  return { start, yes, no, gap: yes.map((w, i) => (w - no[i]) / 2) };
});
const MATCH_RATED = MATCH_ROWS[MATCH_IDS[0]].split(" ").length - 1 - MATCH_ASKS.length; // the questions answered 0 to 4. The either-or ones come after them.
const matchNear = (() => {
  const rows = MATCH_NEAR.map(r => r ? r.split(" ").map(n => n / 100) : []);
  return (a, b) => a === b ? 2.5 : a < b ? rows[a][b - a - 1] : rows[b][a - b - 1];
})();

/* ---------- reading the answers ---------- */
// What they said to each question: 0 to 4, or the side they picked. A question
// that replaced an older one shares its name, so an older answer stands in until
// the new one is answered. `nowOnly` leaves those out, for quoting them back.
function matchSaid(answers, nowOnly = false) {
  const said = {};
  for (const quiz of QUIZZES) {
    const given = answers?.[quiz.key] || {};
    quiz.items.forEach((item, i) => {
      if (given[i] === undefined || (nowOnly && item.old)) return;
      if (quiz.binary) said[item.opts[0].tag] = given[i];
      else if (item.id) said[item.id] = given[i];
    });
  }
  return said;
}

// Each answer against their own average for that assessment. 0 is ordinary for
// them, 1 is well above, -1 well below.
function matchRead(said) {
  const read = {};
  for (const quiz of QUIZZES) {
    if (quiz.binary) {
      for (const { opts: [first] } of quiz.items) if (said[first.tag]) read[first.tag] = said[first.tag] === first.tag ? 0.5 : -0.5;
      continue;
    }
    const ids = [...new Set(quiz.items.map(item => item.id))].filter(id => said[id] !== undefined);
    const usual = ids.reduce((sum, id) => sum + said[id], 0) / ids.length;
    for (const id of ids) read[id] = (said[id] - usual) / 2;
  }
  return read;
}

/* ---------- ranking ---------- */
// How well a lived day fit, from -1 to 1. Verdicts with no `v` are from before
// score.js, when an ordinary day came out at 62 and not 50.
const matchDay = (verdict) => Math.max(-1, Math.min(1, verdict.v ? (verdict.score - 50) / 30 : (verdict.score - 62) / 25));

// Every career, best fit first, as { id, fit }. Empty until there are enough
// answers to go on. `days` are the days they've lived and `hidden` the careers
// they said aren't for them. Both only nudge: a day is one sitting, and a "no"
// is about that career, so close cousins drop a little and the rest stay put.
function matchCareers(answers, { days = [], hidden = [] } = {}) {
  const read = matchRead(matchSaid(answers)), x = MATCH_ASKS.map(ask => read[ask]);
  const known = x.filter(v => v !== undefined);
  if (known.length < MATCH_ENOUGH) return [];

  const strength = Math.sqrt(known.reduce((sum, v) => sum + v * v, 0) / known.length);
  const even = Math.min(2, MATCH_EVEN / Math.max(strength, 0.01)); // someone who barely varies isn't blown up into a strong opinion
  // How far their answers usually sit from their own middle. Taken off below, so
  // only an answer that stands out for them earns the extra a yes is worth.
  const rated = x.filter((v, i) => v !== undefined && i < MATCH_RATED), usual = rated.reduce((sum, v) => sum + Math.abs(v), 0) / Math.max(1, rated.length);
  const base = MATCH_TABLE.map(({ start, yes, no, gap }) => {
    let sum = 0, heard = 0, all = 0;
    x.forEach((v, i) => {
      const size = yes[i] ** 2 + no[i] ** 2;
      all += size;
      if (v === undefined) return;
      heard += size;
      sum += (v > 0 ? yes[i] : no[i]) * v - gap[i] * usual;
    });
    return start + sum * even * Math.sqrt(all / Math.max(heard, all * 0.05)); // makes up for questions they haven't answered
  });

  const top = Math.max(...base), pull = base.map(s => Math.exp(MATCH_SHARP * (s - top))), total = pull.reduce((a, b) => a + b, 0);
  const at = (id) => MATCH_IDS.indexOf(id), no = hidden.map(at).filter(i => i >= 0);
  const lived = {};
  for (const day of days) lived[CAREERS.find(c => c.label === day.career)?.id] = matchDay(day.verdict);

  return MATCH_IDS.map((id, i) => {
    let score = base[i] + MATCH_LIFT * pull.reduce((sum, p, j) => sum + p / total * matchNear(j, i), 0);
    if (lived[id] !== undefined) score += 0.32 * lived[id];
    score -= Math.min(0.8, no.reduce((sum, j) => sum + (matchNear(j, i) >= 0.75 ? 0.43 * matchNear(j, i) / 2.5 : 0), 0));
    return { id, score, fit: Math.max(1, Math.min(99, Math.round(100 / (1 + Math.exp(MATCH_STEEP * (MATCH_MIDDLE - score)))))) };
  }).sort((a, b) => b.score - a.score);
}

// One career's fit, or null if there aren't enough answers to say.
const matchFit = (id) => matchCareers(state.quizAnswers).find(c => c.id === id)?.fit ?? null;

// What the report shows, best first. Clear matches, up to six. With fewer than
// three of those, the next ones down join them if they're worth a look, and the
// report keeps the two apart. Places are never filled with weak ones. Only when
// nothing is even worth a look does it show the three nearest, and it says so.
const matchBest = (ranked) => ranked.filter((c, i) => c.fit >= MATCH_SHOW ? i < MATCH_MOST
  : i < MATCH_FEWEST && (c.fit >= MATCH_LOOK || ranked[0].fit < MATCH_LOOK));

/* ---------- saying why ---------- */
// How much each answer moved a career, biggest first, leaving out the ones the
// job has little to do with. `yes` is true for a clear yes, false for a clear no,
// and null for anything in between.
function matchReasons(id, answers) {
  const read = matchRead(matchSaid(answers)), said = matchSaid(answers, true), row = MATCH_TABLE[MATCH_IDS.indexOf(id)];
  const middle = (r, i) => (r.yes[i] + r.no[i]) / 2;
  return MATCH_ASKS.map((ask, i) => {
    if (said[ask] === undefined || MATCH_ODD[id]?.includes(ask)) return null;
    // A small number still counts towards the score, but it's no reason to give.
    const lean = middle(row, i), all = MATCH_TABLE.map(r => middle(r, i)), most = lean > 0 ? Math.max(...all) : Math.min(...all);
    if (lean / most < MATCH_LEAN) return null;
    const quiz = QUIZZES.find(q => q.items.some(item => (item.id || item.opts?.[0].tag) === ask)).key, picked = quiz === "workstyle";
    return {
      quiz, ask: picked ? said[ask] : ask, moved: (read[ask] > 0 ? row.yes[i] : row.no[i]) * read[ask],
      yes: picked || said[ask] >= 3 ? true : said[ask] <= 1 ? false : null,
    };
  }).filter(Boolean).sort((a, b) => Math.abs(b.moved) - Math.abs(a.moved));
}

// "You keep asking why, stay calm when everyone else is panicking, and want to
// keep learning." Only ever repeats what they told us. `used` counts reasons
// already given for other careers, so the same three don't open every card.
function matchWhy(id, answers, used = {}) {
  const good = matchReasons(id, answers)
    .filter(r => r.moved > 0 && (r.quiz === "weaknesses" ? r.yes === false : r.yes))
    .map(r => ({ ...r, moved: r.moved * 0.6 ** (used[r.ask] || 0) }))
    .sort((a, b) => b.moved - a.moved);
  const picks = [];
  for (const r of good) if (picks.length < 3 && picks.filter(p => p.quiz === r.quiz).length < 2) picks.push(r);
  if (picks.length < 2) return "It sits close to your answers overall, without one thing that stands out.";
  for (const r of picks) used[r.ask] = (used[r.ask] || 0) + 1;
  const parts = picks.map(r => MATCH_WORDS[r.ask][r.quiz === "weaknesses" ? "ok" : "me"]);
  return `You ${parts.slice(0, -1).join(", ")}${parts.length > 2 ? "," : ""} and ${parts.at(-1)}.`;
}

// What stands between them and a career they're far from, or "" if nothing they
// said clearly does. `used` works the same way as above.
function matchWhyNot(id, answers, used = {}) {
  const bad = matchReasons(id, answers)
    .filter(r => r.moved < 0 && r.yes !== null && (r.quiz !== "weaknesses" || r.yes))
    .map(r => ({ ...r, moved: r.moved * 0.4 ** (used[r.ask] || 0) }))
    .sort((a, b) => a.moved - b.moved);
  const picks = [];
  for (const r of bad) if (picks.length < 2 && !picks.some(p => p.quiz === r.quiz)) picks.push(r);
  for (const r of picks) used[r.ask] = (used[r.ask] || 0) + 1;
  const kinds = picks.map(({ quiz, yes }) => quiz === "workstyle" || quiz === "weaknesses" ? quiz : (quiz === "values" ? "want" : "do") + (yes ? "+" : "-"));
  const [a, b] = picks.map(p => MATCH_WORDS[p.ask]);
  // Two reasons of the same kind share a sentence.
  if (b && kinds[0] === "do-" && kinds[1] === "do-") return `This job leans on ${a.job}, plus ${b.job}. You said neither of those is you.`;
  if (b && kinds[0] === "do+" && kinds[1] === "do+") return `You ${a.me} and ${b.me}, and this job rarely uses either.`;
  const say = {
    "do+": (w) => `You ${w.me}, and this job rarely uses that.`,
    "do-": (w) => `This job leans on ${w.job}, and you said that isn't you.`,
    "want+": (w) => `You ${w.me}, and this job makes that hard to get.`,
    "want-": (w) => `It suits people who want ${w.job}, and that isn't high on your list.`,
    weaknesses: (w) => `You ${w.me}, and that would cost you here.`,
    workstyle: (w) => `You ${w.me}, and this job is mostly the opposite.`,
  };
  return [a, b].filter(Boolean).map((w, i) => say[kinds[i]](w)).join(" ");
}

// The careers that draw most on a set of questions.
function matchLeansOn(asks, count = 3) {
  const cols = asks.map(ask => MATCH_ASKS.indexOf(ask));
  return MATCH_TABLE.map((row, i) => ({ id: MATCH_IDS[i], pull: cols.reduce((sum, c) => sum + row.yes[c], 0) }))
    .sort((a, b) => b.pull - a.pull).slice(0, count).map(c => c.id);
}
