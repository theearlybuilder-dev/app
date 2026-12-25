/* ============================================================
   CAREERCOMPASS — vanilla JS single-page app
   ============================================================ */


// ============================================================
// DATA
// ============================================================
// `group` = coarse category (used by prose-fallback templates).
// `subgroup` = fine-grained field shown in the picker & report.
const CAREERS = [
  // Finance & Markets
  { id: "ib", label: "Investment Banker", group: "Business & Money", subgroup: "Finance & Markets", plain: "Helps big companies buy other companies. Long hours, high pay, lots of spreadsheets.", tag: "M&A analyst at a bulge bracket bank" },
  { id: "quant", label: "Quant Trader", group: "Business & Money", subgroup: "Finance & Markets", plain: "Uses math and code to trade stocks and make (or lose) money fast.", tag: "prop desk, systematic strategies" },
  { id: "trader", label: "Public Markets Trader", group: "Business & Money", subgroup: "Finance & Markets", plain: "Buys and sells stocks, bonds, or currencies all day. Fast decisions, real money.", tag: "sell-side trading desk" },
  { id: "accountant", label: "Accountant", group: "Business & Money", subgroup: "Finance & Markets", plain: "Keeps a company's numbers honest and audited. Detail-heavy, deadline-driven.", tag: "Big Four audit / senior associate" },
  { id: "actuary", label: "Actuary", group: "Business & Money", subgroup: "Finance & Markets", plain: "Uses statistics to price risk for insurance and pensions. Long exams, stable pay.", tag: "life / P&C insurer" },

  // Strategy & Consulting
  { id: "consult", label: "Management Consultant", group: "Business & Money", subgroup: "Strategy & Consulting", plain: "Companies hire you to solve their biggest problems. Lots of travel, slide decks, meetings.", tag: "MBB firm, client on-site" },
  { id: "strategist", label: "Corporate Strategist", group: "Business & Money", subgroup: "Strategy & Consulting", plain: "Figures out where a company should place its next bet. Fewer clients, deeper dives.", tag: "in-house strategy team, Fortune 500" },

  // Entrepreneurship & Product
  { id: "founder", label: "Startup Founder", group: "Business & Money", subgroup: "Entrepreneurship & Product", plain: "Starts a company from scratch. High risk, high freedom, mostly chaos.", tag: "early-stage founder, pre-revenue" },
  { id: "pm", label: "Product Manager", group: "Business & Money", subgroup: "Entrepreneurship & Product", plain: "Decides what an app or product should do next. Talks to everyone all day.", tag: "B2C app, growth stage" },
  { id: "vc", label: "Venture Capitalist", group: "Business & Money", subgroup: "Entrepreneurship & Product", plain: "Picks which startups to fund. Half judgement, half hustle, long feedback loop.", tag: "early-stage VC firm" },
  { id: "growth", label: "Growth Lead", group: "Business & Money", subgroup: "Entrepreneurship & Product", plain: "Runs experiments to make more users show up and stick. Half marketing, half data.", tag: "growth team at a scale-up" },

  // Marketing & Brand
  { id: "marketing", label: "Brand Marketer", group: "Business & Money", subgroup: "Marketing & Brand", plain: "Builds how people feel about a brand. Half creative, half data.", tag: "D2C brand, performance + creative" },
  { id: "pr", label: "PR Lead", group: "Business & Money", subgroup: "Marketing & Brand", plain: "Shapes what the press and public say about a company. Crisis calls at 2am.", tag: "in-house comms, growth-stage" },
  { id: "smm", label: "Social Media Manager", group: "Business & Money", subgroup: "Marketing & Brand", plain: "Runs a brand's voice on TikTok, IG, X. Trends move faster than approval chains.", tag: "consumer brand, always-on" },

  // Software & Engineering
  { id: "swe", label: "Software Engineer", group: "Tech & Science", subgroup: "Software & Engineering", plain: "Writes code to build apps, websites, or systems. Deep focus work.", tag: "product team at a scale-up" },
  { id: "dataeng", label: "Data Engineer", group: "Tech & Science", subgroup: "Software & Engineering", plain: "Builds the pipes that move data from where it's made to where it's used.", tag: "platform team at a data-heavy company" },
  { id: "secureng", label: "Security Engineer", group: "Tech & Science", subgroup: "Software & Engineering", plain: "Finds ways attackers could break in, then closes them. Paranoid by profession.", tag: "product security, mid-size tech" },
  { id: "aero", label: "Aerospace Engineer", group: "Tech & Science", subgroup: "Software & Engineering", plain: "Designs things that fly — rockets, jets, satellites. Build it, test it, find out why it broke.", tag: "propulsion team, rocket company" },
  { id: "robot", label: "Robotics Engineer", group: "Tech & Science", subgroup: "Software & Engineering", plain: "Builds machines that move in the real world — arms, drones, rovers. Make it work on screen, then find out why it won't in real life.", tag: "warehouse robotics company" },

  // Data, AI & Research
  { id: "ml", label: "AI / ML Engineer", group: "Tech & Science", subgroup: "Data, AI & Research", plain: "Trains computers to learn from data — like the systems behind ChatGPT.", tag: "applied ML at a tech company" },
  { id: "econ", label: "Economist", group: "Tech & Science", subgroup: "Data, AI & Research", plain: "Studies how money, jobs, and markets work at the country level.", tag: "central bank / policy research" },
  { id: "astro", label: "Astrophysicist", group: "Tech & Science", subgroup: "Data, AI & Research", plain: "Studies stars, planets, and space using big telescopes and lots of data.", tag: "research astronomer at a university" },
  { id: "datasci", label: "Data Scientist", group: "Tech & Science", subgroup: "Data, AI & Research", plain: "Turns messy data into decisions. Half statistician, half storyteller.", tag: "analytics team at a product company" },
  { id: "researchsci", label: "Research Scientist", group: "Tech & Science", subgroup: "Data, AI & Research", plain: "Publishes new science. Grants, papers, and long payoffs.", tag: "R&D lab / university" },
  { id: "quantum", label: "Quantum Computing Engineer", group: "Tech & Science", subgroup: "Data, AI & Research", plain: "Builds computers that use the strange rules of atoms to crack problems normal ones can't.", tag: "quantum hardware team, research lab" },

  // Natural Sciences
  { id: "marinebio", label: "Marine Biologist", group: "Tech & Science", subgroup: "Natural Sciences", plain: "Studies life in the ocean — reefs, whales, plankton. Part boat and wetsuit, part lab and grant forms.", tag: "reef ecologist, research institute" },
  { id: "forensic", label: "Forensic Scientist", group: "Tech & Science", subgroup: "Natural Sciences", plain: "Tests the evidence from crimes — DNA, blood, fibres — then defends it in court. Slow and careful, nothing like TV.", tag: "government crime lab" },
  { id: "climate", label: "Climate Scientist", group: "Tech & Science", subgroup: "Natural Sciences", plain: "Measures how the planet is changing and what it means. Half data and models, half trying to be heard.", tag: "climate research institute" },

  // Design & Architecture
  { id: "designer", label: "Product Designer", group: "Tech & Science", subgroup: "Design & Architecture", plain: "Designs how apps look and feel. Sketches, prototypes, lots of feedback.", tag: "UX/UI at a product startup" },
  { id: "architect", label: "Architect", group: "Creative", subgroup: "Design & Architecture", plain: "Designs buildings people will live and work in for decades.", tag: "design firm, urban projects" },
  { id: "indusdesign", label: "Industrial Designer", group: "Creative", subgroup: "Design & Architecture", plain: "Designs physical products — chairs, phones, cars. Form meets manufacturing.", tag: "consumer hardware studio" },
  { id: "gamedesign", label: "Game Designer", group: "Creative", subgroup: "Design & Architecture", plain: "Designs how a game feels to play — rules, levels, moment-to-moment fun.", tag: "mid-size game studio" },
  { id: "fashion", label: "Fashion Designer", group: "Creative", subgroup: "Design & Architecture", plain: "Designs clothes people actually wear — sketch, fit, fabric, factory. Long cycles, one show at a time.", tag: "ready-to-wear brand, associate designer" },

  // Medicine & Health
  { id: "doctor", label: "Doctor", group: "People & Impact", subgroup: "Medicine & Health", plain: "Diagnoses and treats patients. Years of training, high stakes, real lives.", tag: "hospital medicine, residency" },
  { id: "nurse", label: "Nurse", group: "People & Impact", subgroup: "Medicine & Health", plain: "Front-line patient care. Long shifts on your feet, life-and-death moments.", tag: "hospital floor nurse" },
  { id: "therapist", label: "Therapist", group: "People & Impact", subgroup: "Medicine & Health", plain: "Helps people work through hard things by talking. Deep listening as a job.", tag: "clinical psychologist, private practice" },
  { id: "dentist", label: "Dentist", group: "People & Impact", subgroup: "Medicine & Health", plain: "Fixes teeth. Precise handwork, own your own practice, predictable hours.", tag: "private practice dentist" },
  { id: "vet", label: "Veterinarian", group: "People & Impact", subgroup: "Medicine & Health", plain: "Doctor for animals. Ranges from puppies to livestock, emotional and physical.", tag: "small-animal clinic" },

  // Law, Policy & Public Service
  { id: "law", label: "Corporate Lawyer", group: "People & Impact", subgroup: "Law, Policy & Public Service", plain: "Writes and negotiates contracts for big deals. Detail-obsessed and deadline-driven.", tag: "M&A practice, big firm" },
  { id: "policy", label: "Policy Analyst", group: "People & Impact", subgroup: "Law, Policy & Public Service", plain: "Researches how laws and rules should change. Slow-moving, high-leverage.", tag: "think tank / govt agency" },
  { id: "diplomat", label: "Diplomat", group: "People & Impact", subgroup: "Law, Policy & Public Service", plain: "Represents a country abroad. Postings move every few years.", tag: "foreign service officer" },

  // Media, Writing & Film
  { id: "journalist", label: "Journalist", group: "People & Impact", subgroup: "Media, Writing & Film", plain: "Digs up stories that matter. Interviews, writing, tight deadlines.", tag: "news reporter at a major outlet" },
  { id: "director", label: "Film Director", group: "Creative", subgroup: "Media, Writing & Film", plain: "Turns a script into a movie. Leads a huge team through months of chaos.", tag: "narrative feature, mid-budget" },
  { id: "novelist", label: "Novelist", group: "Creative", subgroup: "Media, Writing & Film", plain: "Writes books. Mostly alone, mostly for years before anyone reads it.", tag: "working novelist, mid-list" },
  { id: "musician", label: "Musician", group: "Creative", subgroup: "Media, Writing & Film", plain: "Makes music for a living. Craft + business + touring stamina.", tag: "independent recording artist" },
  { id: "actor", label: "Actor", group: "Creative", subgroup: "Media, Writing & Film", plain: "Performs on stage or screen. Constant auditions, sparse steady work.", tag: "working actor, film + theatre" },
  { id: "photographer", label: "Photographer", group: "Creative", subgroup: "Media, Writing & Film", plain: "Sees things others don't and captures them. Freelance rhythm.", tag: "editorial / commercial photographer" },

  // Education & Coaching
  { id: "teacher", label: "Teacher", group: "People & Impact", subgroup: "Education & Coaching", plain: "Explains hard ideas so 30 kids get them. Endless energy required.", tag: "high school teacher, public school" },
  { id: "professor", label: "University Professor", group: "People & Impact", subgroup: "Education & Coaching", plain: "Teaches at university and does research. Long path, real autonomy after tenure.", tag: "tenure-track faculty" },
  { id: "coach", label: "Coach", group: "People & Impact", subgroup: "Education & Coaching", plain: "Trains athletes or teams. Half tactician, half psychologist.", tag: "sport coach, competitive level" },

  // Craft & Trades
  { id: "chef", label: "Chef", group: "Creative", subgroup: "Craft & Trades", plain: "Runs a professional kitchen. Physical, precise, unforgiving.", tag: "head chef, fine dining" },
  { id: "carpenter", label: "Carpenter", group: "Creative", subgroup: "Craft & Trades", plain: "Builds and finishes real things in wood. Hands, tools, visible results.", tag: "custom / finish carpentry" },
  { id: "mechanic", label: "Mechanic", group: "Creative", subgroup: "Craft & Trades", plain: "Diagnoses and fixes what other people can't. Grease, tools, satisfaction.", tag: "auto shop / specialty vehicles" },
  { id: "pilot", label: "Pilot", group: "Creative", subgroup: "Craft & Trades", plain: "Flies commercial aircraft. Precision under pressure, life on a schedule.", tag: "commercial airline pilot" },
];
const CAREER_GROUPS = ["Business & Money", "Tech & Science", "People & Impact", "Creative"];
const CAREER_SUBGROUPS = [
  "Finance & Markets",
  "Strategy & Consulting",
  "Entrepreneurship & Product",
  "Marketing & Brand",
  "Software & Engineering",
  "Data, AI & Research",
  "Natural Sciences",
  "Design & Architecture",
  "Medicine & Health",
  "Law, Policy & Public Service",
  "Media, Writing & Film",
  "Education & Coaching",
  "Craft & Trades",
];
// One-line description of what draws someone to each subgroup — shown under the
// subgroup's fit score on the report. Kept honest to the field, not flattering.
const SUBGROUP_WHY = {
  "Finance & Markets": "You're comfortable with numbers, risk, and high-stakes decisions where the scoreboard is money.",
  "Strategy & Consulting": "You like structuring messy problems and being the outsider who tells a company what to do.",
  "Entrepreneurship & Product": "You want ownership and would rather ship something imperfect than argue about it.",
  "Marketing & Brand": "You care about how things feel to real people and can hold creative and analytical in the same head.",
  "Software & Engineering": "You'd rather build a working system than talk about one, and you don't mind long stretches of quiet focus.",
  "Data, AI & Research": "You want to understand things deeply and are patient enough for long feedback loops.",
  "Natural Sciences": "You want to understand the real world — oceans, crimes, the climate — and you're patient with slow, careful proof that pays off years later.",
  "Design & Architecture": "You care how things look, feel, and work — and can hold shape, function, and constraint at once.",
  "Medicine & Health": "You want to help people in a concrete, physical way and can hold responsibility under pressure.",
  "Law, Policy & Public Service": "You care about rules and their consequences, and can argue precisely without losing the plot.",
  "Media, Writing & Film": "You have a point of view and want it to reach people — through words, images, or moving pictures.",
  "Education & Coaching": "You get real satisfaction from someone else getting better because of you.",
  "Craft & Trades": "You'd rather make something real with your hands than move ideas around on a screen.",
};
const SIM_READY = new Set(["ib", "swe", "doctor", "founder", "marketing", "teacher", "ml", "law", "chef", "consult", "architect", "econ", "quant", "journalist", "director", "designer", "pm", "astro", "fashion", "marinebio", "forensic", "climate", "pilot", "aero", "quantum", "gamedesign", "robot"]);

// The five assessments. Answers are saved by position, so a question never moves
// and never leaves the list, and new ones go at the end. `id` ties a question to
// its numbers in match.js. One that was replaced is marked `old`: it's no longer
// asked, but an earlier answer to it still stands in for the newer question with
// the same id. `was` is how many questions an assessment had before it grew (see
// quizDone below).
const INTERESTS_QUIZ = {
  key: "interests",
  title: "What are you actually like?",
  was: 15,
  scale: ["Not me at all", "Kinda not me", "Neutral", "Kinda me", "Very me"],
  // Habits and reactions, never a job or a school subject. Naming one would only
  // measure whether they'd already ruled it in or out.
  items: [
    { id: "analytical", q: "I like breaking down messy problems into logical steps." },
    { id: "eye", old: true, q: "I get lost in drawing, writing, or making things look good." },
    { id: "social", q: "I feel energized after a long conversation with someone new." },
    { id: "practical", q: "I'd rather build something with my hands than just talk about it." },
    { id: "entrepreneurial", old: true, q: "I've thought about starting my own thing — a business, a club, a channel." },
    { id: "investigative", q: "I ask 'but why?' a lot, even when people are tired of it." },
    { id: "numbers", old: true, q: "Numbers, patterns, and puzzles genuinely excite me." },
    { id: "helping", q: "I'd drop what I'm doing to help someone I barely know." },
    { old: true, q: "I'd pick a hands-on project over a research paper every time." },
    { id: "leading", q: "When nobody's in charge, I end up taking over." },
    { id: "creative", q: "I lose track of time when I'm making something up: a drawing, a tune, a story." },
    { id: "open_up", old: true, q: "I want to understand how something works, not just use it." },
    { id: "run_things", old: true, q: "I get pulled into arguments about what's fair and how rules should actually work." },
    { id: "tech", old: true, q: "I'd happily spend a free afternoon coding, building an app, or tinkering with a computer." },
    { id: "markets", old: true, q: "I follow the stock market, investing, or how companies make money — for fun, not because I have to." },
    { id: "open_up", q: "When something breaks, I want to open it up and see why." },
    { id: "explain", q: "If a friend doesn't get something, I'll try three different ways to explain it." },
    { id: "outdoors", q: "I feel better outside than anywhere indoors." },
    { id: "eye", q: "It bugs me when something is slightly crooked or the wrong shade." },
    { id: "entrepreneurial", q: "I've made money on my own, or seriously tried to." },
    { id: "minds", q: "I'm always trying to work out why people act the way they do." },
    { id: "puzzle", q: "I can lose a whole evening to one puzzle." },
    { id: "thrill", q: "I like going fast, or doing things that scare me a little." },
    { id: "words", q: "I reread my messages and change the wording until they sound right." },
    { id: "living", q: "I'd rather look after something alive than fix something broken." },
    { id: "tech", q: "If I have to do something boring twice, I look for a way to make it happen automatically." },
    { id: "attention", q: "I like it when all eyes are on me." },
    { id: "big_questions", q: "I think about questions nobody can answer yet, like why anything exists at all." },
    { id: "track_money", q: "I always know how much money I have and where it went." },
    { id: "scenes", q: "I make up people, places, or scenes in my head." },
    { id: "unwell", q: "I notice when someone's tired or unwell before they say so." },
    { id: "mechanical", q: "I can happily watch a machine work: a train, a lift, a coffee maker." },
    { id: "run_things", q: "I have strong opinions on how my school, my city, or the country should be run." },
    { id: "taste", q: "I notice tastes and smells other people miss." },
    { id: "experiment", q: "I'll do the same thing two different ways just to see which works better." },
    { id: "style", q: "I think about how I look before I leave the house, even on a normal day." },
    { id: "numbers", q: "I catch myself working out the odds, or doing the sums, without being asked." },
    { id: "adventure", q: "I'd pack a bag tomorrow and go somewhere I don't know anyone." },
    { id: "bad_design", q: "It really annoys me when something is harder to use than it should be." },
    { id: "truth", q: "I can't let something go until I know what really happened." },
    { id: "rhythm", q: "I tap, hum, or drum on things without noticing." },
    { id: "markets", q: "When I see a busy shop or a popular app, I wonder how much money it makes." },
    { id: "fiddly", q: "I enjoy tiny, fiddly jobs that need steady hands." },
    { id: "news", q: "I like knowing what's happening in the world, even when nobody asks me to." },
    { id: "imagine", q: "I'd rather imagine something new than prove something true." },
    { id: "moved", q: "I feel off if I go a day without running around or exercising." },
    { id: "loopholes", q: "I look for the loophole in any set of rules." },
    { id: "draw_it", q: "When I explain something, I end up drawing it." },
    { id: "gadgets", q: "I'm usually the first one I know to try a new app or gadget." },
    { id: "sky", q: "I spend a lot of time looking up: at clouds, planes, the moon." },
    { id: "craze", q: "When everyone suddenly wants the same thing, I try to work out why." },
    { id: "rooms", q: "I rearrange my room, or picture how a space could work better." },
    { id: "makes_useful", q: "I like making things that other people end up using." },
    { id: "abstract", q: "I like thinking about things nobody can see or touch." },
    { id: "rules", q: "I change the rules of games or routines to make them work better." },
    { id: "feel", q: "I'd rather make people feel something than teach them something." },
  ],
};

const STRENGTHS_QUIZ = {
  key: "strengths",
  title: "What are you actually good at?",
  was: 12,
  scale: ["Not a strength", "Below average", "Okay", "Strong", "Really strong"],
  items: [
    { id: "logic", q: "Solving hard math or logic problems." },
    { id: "writing", q: "Writing something so clearly a stranger gets it in one read." },
    { id: "speaking", q: "Talking in front of a room without freezing." },
    { id: "creativity", q: "Coming up with ideas nobody else thought of." },
    { id: "focus", q: "Sitting with one hard task for hours without giving up." },
    { id: "leadership", q: "Getting a group to actually finish a project." },
    { id: "empathy", q: "Noticing when a friend is upset before they say anything." },
    { id: "hands", q: "Fixing, building, or making something physical work." },
    { id: "argument", q: "Spotting the flaw in someone's argument." },
    { id: "persuasion", q: "Convincing someone to change their mind." },
    { id: "pattern_rec", q: "Seeing the pattern in something messy — data, a crowd, a game — before other people do." },
    { id: "spatial", q: "Picturing how something fits together in 3D — a room, a route, a shape — without needing to draw it." },
    { id: "calm", q: "Staying calm when everyone around you is panicking." },
    { id: "messy", q: "Doing a messy or gross job without being put off." },
  ],
};

const WEAKNESSES_QUIZ = {
  key: "weaknesses",
  title: "Where do you struggle?",
  was: 9,
  scale: ["Never a problem", "Rarely", "Sometimes", "Often", "Constant issue"],
  items: [
    { id: "procrastination", q: "I put off tasks until the last possible minute." },
    { id: "focus_bad", q: "I open a book, then I'm on my phone 10 minutes later." },
    { id: "conflict_avoid", q: "I avoid saying what I think if it might upset someone." },
    { id: "boredom", q: "I quit projects when they get boring, even if they matter." },
    { id: "perfectionism", q: "I redo work until it's 'perfect' and miss deadlines." },
    { id: "detail_bad", q: "I skim the fine print and later realize I missed something." },
    { id: "social_drain", q: "Being around people all day exhausts me." },
    { old: true, q: "I need someone else to keep me on track." },
    { id: "emotional_carry", q: "Other people's problems stick with me long after they've left the room." },
  ],
};

const VALUES_QUIZ = {
  key: "values",
  title: "What do you actually want out of work?",
  was: 10,
  scale: ["Doesn't matter", "Slightly matters", "Matters some", "Matters a lot", "Non-negotiable"],
  items: [
    { id: "money", q: "Earning a lot — enough to buy what I want without thinking." },
    { id: "impact", q: "Actually helping people or the planet in a real way." },
    { id: "freedom", q: "Setting my own schedule and being my own boss." },
    { id: "prestige", q: "Working somewhere people recognize the name." },
    { id: "stability", q: "Knowing my paycheck will show up every month, no surprises." },
    { id: "growth", q: "Learning something new almost every week." },
    { id: "balance", q: "Being home for dinner, weekends off, real vacations." },
    { id: "creativity_val", q: "Making things — writing, designing, building — that are mine." },
    { id: "variety", q: "Doing something different every week matters more than going deep on one thing." },
    { id: "feedback_speed", q: "I need to see results from my work this month, not in a few years." },
    { id: "start_soon", q: "Earning and working soon, instead of studying for years first." },
  ],
};

const WORKSTYLE_QUIZ = {
  key: "workstyle",
  title: "How do you work best?",
  was: 8,
  binary: true,
  items: [
    { q: "You'd rather work…", opts: [{ label: "Alone, deep focus", tag: "solo" }, { label: "In a team, bouncing ideas", tag: "team" }] },
    { q: "You'd rather have…", opts: [{ label: "A clear plan for the day", tag: "structured" }, { label: "Freedom to figure it out", tag: "flexible" }] },
    { q: "You care more about…", opts: [{ label: "The big picture", tag: "bigpicture" }, { label: "Getting every detail right", tag: "detail" }] },
    { q: "You'd rather…", opts: [{ label: "Move fast, fix it later", tag: "fast" }, { label: "Go slow, get it right", tag: "careful" }] },
    { q: "Risk-wise, you're more…", opts: [{ label: "Bet big, could lose", tag: "risk" }, { label: "Steady, safe wins", tag: "safe" }] },
    { q: "You'd rather learn by…", opts: [{ label: "Reading and studying first", tag: "theory" }, { label: "Just doing it and failing", tag: "doing" }] },
    { q: "You lead by…", opts: [{ label: "Being the loudest voice", tag: "front" }, { label: "Making others look good", tag: "back" }] },
    { q: "You'd rather…", opts: [{ label: "One deep obsession", tag: "specialist" }, { label: "Many things at once", tag: "generalist" }] },
  ],
};

const QUIZZES = [INTERESTS_QUIZ, STRENGTHS_QUIZ, WEAKNESSES_QUIZ, VALUES_QUIZ, WORKSTYLE_QUIZ];

// Positions of the questions an assessment asks, in order.
const quizAsks = (quiz) => quiz.items.map((_, i) => i).filter(i => !quiz.items[i].old);
// The ones they haven't answered yet.
const quizLeft = (quiz) => quizAsks(quiz).filter(i => state.quizAnswers[quiz.key]?.[i] === undefined);
// Did they answer an earlier version? Only then can they have an answer to a
// question we no longer ask.
const quizEarlier = () => QUIZZES.some(q => q.items.some((item, i) => item.old && state.quizAnswers[q.key]?.[i] !== undefined));
// Finished means nothing left to ask. Someone who finished the earlier, shorter
// version is finished too: they keep their report, and the newer questions are
// an offer rather than a door in their way.
function quizDone(quiz) {
  const given = state.quizAnswers[quiz.key] || {};
  return !quizLeft(quiz).length || (quizEarlier() && Array.from({ length: quiz.was }, (_, i) => given[i]).every(a => a !== undefined));
}
const quizzesDone = () => QUIZZES.filter(quizDone).length;
// The question before or after the one on screen, if there is one.
function quizStep(quiz, by) {
  const asks = quizAsks(quiz);
  return asks[asks.indexOf(state.currentQuizIdx) + by];
}

// ============================================================
// WHAT THE ANSWERS SAY — scores for the report's words and bars. Which careers
// fit is worked out from the answers themselves, in match.js.
// ============================================================
// What each number in the report is made of. `own` is what they were asked about
// it directly. `also` is every other answer that speaks to it: a yes pulls the
// number up, or down if there's a minus in front, and a no does the opposite. So
// one top answer can't make a 100, and answers that disagree pull it back to the
// middle. They never go past it: what someone said about themselves still stands.
const SPEAKS_TO = {
  interests: {
    analytical:      { own: "analytical puzzle numbers", also: "logic" },
    creative:        { own: "creative scenes imagine", also: "creativity draw_it" },
    social:          { own: "social minds", also: "helping team -social_drain" },
    practical:       { own: "practical open_up mechanical fiddly", also: "hands" },
    entrepreneurial: { own: "entrepreneurial leading", also: "freedom risk" },
    investigative:   { own: "investigative experiment truth", also: "growth" },
    justice_systems: { own: "run_things news loopholes", also: "argument" },
    tech:            { own: "tech gadgets", also: "mechanical" },
    markets:         { own: "markets track_money craze", also: "money" },
    care:            { own: "helping living unwell", also: "empathy impact" },
    words:           { own: "words explain", also: "writing" },
    nature:          { own: "outdoors", also: "living sky" },
    senses:          { own: "eye taste style rooms", also: "draw_it rhythm" },
    adventure:       { own: "adventure thrill moved", also: "risk" },
    stage:           { own: "attention feel", also: "speaking front" },
    big_ideas:       { own: "big_questions abstract", also: "sky" },
    improve:         { own: "bad_design makes_useful rules", also: "experiment" },
  },
  strengths: {
    logic:       { own: "logic", also: "numbers puzzle argument" },
    writing:     { own: "writing", also: "words explain" },
    speaking:    { own: "speaking", also: "attention front" },
    creativity:  { own: "creativity", also: "imagine scenes rules" },
    focus:       { own: "focus", also: "puzzle -focus_bad -boredom" },
    leadership:  { own: "leadership", also: "leading -conflict_avoid -procrastination" },
    empathy:     { own: "empathy", also: "unwell minds helping" },
    hands:       { own: "hands", also: "practical open_up fiddly" },
    persuasion:  { own: "persuasion", also: "argument -conflict_avoid" },
    pattern_rec: { own: "pattern_rec", also: "numbers craze -detail_bad" },
    spatial:     { own: "spatial", also: "rooms draw_it" },
    calm:        { own: "calm", also: "messy thrill -emotional_carry" },
    messy:       { own: "messy", also: "practical outdoors -style" },
  },
  weaknesses: {
    procrastination: { own: "procrastination", also: "focus_bad boredom -focus" },
    focus_bad:       { own: "focus_bad", also: "boredom -focus -puzzle" },
    conflict_avoid:  { own: "conflict_avoid", also: "-persuasion -leading" },
    boredom:         { own: "boredom", also: "variety generalist -focus" },
    perfectionism:   { own: "perfectionism", also: "careful detail words" },
    detail_bad:      { own: "detail_bad", also: "-detail -eye -words" },
    social_drain:    { own: "social_drain", also: "solo -social -attention" },
    emotional_carry: { own: "emotional_carry", also: "empathy helping" },
  },
  values: {
    money:          { own: "money", also: "markets entrepreneurial prestige" },
    impact:         { own: "impact", also: "helping run_things" },
    freedom:        { own: "freedom", also: "flexible rules loopholes" },
    prestige:       { own: "prestige", also: "attention style money" },
    stability:      { own: "stability", also: "safe structured -thrill" },
    growth:         { own: "growth", also: "investigative experiment" },
    balance:        { own: "balance", also: "stability safe" },
    creativity_val: { own: "creativity_val", also: "creative makes_useful" },
    variety:        { own: "variety", also: "generalist adventure" },
    feedback_speed: { own: "feedback_speed", also: "fast start_soon" },
    start_soon:     { own: "start_soon", also: "doing feedback_speed" },
  },
};

const DIM_LABELS = {
  interests: {
    analytical: "logic, numbers and puzzles", creative: "making things up",
    social: "connecting with people", practical: "building and fixing things",
    entrepreneurial: "starting and running things", investigative: "getting to the bottom of things",
    justice_systems: "how the world is run",
    tech: "technology", markets: "money and what sells",
    care: "looking after others", words: "words and explaining things",
    nature: "nature and living things", senses: "how things look and feel",
    adventure: "adventure and being on the move", big_ideas: "big questions",
    improve: "making things work better", stage: "performing and being seen",
  },
  strengths: {
    logic: "solving logic problems", writing: "writing clearly",
    speaking: "talking in front of people", creativity: "coming up with new ideas",
    focus: "sticking with one hard task", leadership: "leading groups",
    empathy: "noticing how people feel", hands: "working with your hands",
    persuasion: "changing people's minds",
    pattern_rec: "spotting patterns", spatial: "picturing things in 3D",
    calm: "staying calm under pressure", messy: "doing messy jobs",
  },
  weaknesses: {
    procrastination: "putting things off", focus_bad: "losing focus fast",
    conflict_avoid: "avoiding hard conversations", boredom: "giving up when it gets boring",
    perfectionism: "redoing things until they're perfect", detail_bad: "missing small details",
    social_drain: "getting worn out by people",
    emotional_carry: "carrying other people's problems home",
  },
  values: {
    money: "earning a lot", impact: "really helping people or the planet", freedom: "being your own boss",
    prestige: "working somewhere people have heard of", stability: "steady pay every month",
    growth: "always learning something new", balance: "time for life outside work",
    creativity_val: "making things that are yours",
    variety: "doing different things", feedback_speed: "seeing results fast",
    start_soon: "earning and working soon",
  },
};

const FIELD_MAP = {
  "Business & Money": "Business, Finance & Strategy",
  "Tech & Science": "Technology & Research",
  "People & Impact": "People, Service & Impact",
  "Creative": "Creative & Design",
};

// One assessment, theme by theme, out of 100 and highest first. Each question
// asked directly counts 3 and all the others together count 2. Something they
// haven't answered yet counts as the middle, because we don't know.
function scoreSingleQuiz(key) {
  if (key === "workstyle") return Object.fromEntries(Object.values(state.quizAnswers.workstyle || {}).map(tag => [tag, 1]));
  const said = matchSaid(state.quizAnswers), sum = (list) => list.reduce((a, b) => a + b, 0);
  // -1 is a clear no, 1 a clear yes.
  const lean = (ask) => {
    if (ask[0] === "-") return -lean(ask.slice(1));
    const pick = WORKSTYLE_QUIZ.items.find(item => item.opts.some(o => o.tag === ask)), answer = said[pick ? pick.opts[0].tag : ask];
    return answer === undefined ? 0 : pick ? (answer === ask ? 1 : -1) : (answer - 2) / 2;
  };
  const scores = Object.entries(SPEAKS_TO[key]).flatMap(([theme, { own, also }]) => {
    const asked = own.split(" ").filter(id => said[id] !== undefined).map(lean), others = also.split(" ").map(lean);
    if (!asked.length) return [];
    const side = Math.sign(sum(asked)), score = 50 + 50 * (3 * sum(asked) + 2 * sum(others) / others.length) / (3 * asked.length + 2);
    return [{ theme, score, shown: side > 0 ? Math.max(50, score) : side < 0 ? Math.min(50, score) : 50 }];
  });
  return Object.fromEntries(scores.sort((a, b) => b.shown - a.shown || b.score - a.score).map(({ theme, shown }) => [theme, Math.round(shown)]));
}
const scoreDimensions = () => Object.fromEntries(QUIZZES.map(q => [q.key, scoreSingleQuiz(q.key)]));

function topKeys(obj, n = 3) {
  return Object.entries(obj).sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x[0]);
}

function cap(s) { return s ? s[0].toUpperCase() + s.slice(1) : s; }

// ============================================================
// WHAT THE REPORT SAYS
// Plain words a 14-year-old gets in one read. Two rules: only say what their
// answers say (no "rare for your age", nobody measured that), and call each
// trait by its DIM_LABELS name everywhere so the page agrees with itself.
// ============================================================
// Deterministic seed drawn from actual dim scores. Two profiles with even
// small score differences produce different seeds and land on different
// slots below.
function profileSeed(dims) {
  let n = 17;
  for (const cat of ["interests","strengths","values","weaknesses"]) {
    const obj = dims[cat] || {};
    for (const [k, v] of Object.entries(obj).sort()) {
      // ASCII sum keeps the seed stable across runs and browsers
      let ks = 0; for (let i = 0; i < k.length; i++) ks = (ks * 31 + k.charCodeAt(i)) & 0x7fffffff;
      n = (n * 131 + ks * (v|0)) & 0x7fffffff;
    }
  }
  return n;
}

// Pick from a pool with a per-slot salt so different slots on the same
// user pick independently — otherwise every slot would rotate together.
function pickSlot(pool, seed, salt) {
  if (!pool || !pool.length) return null;
  return pool[((seed ^ (salt * 2654435761)) >>> 0) % pool.length];
}

// Identity-first headline. Each archetype scores itself against the FULL
// mix of dims (interests + strengths + values + workstyle + weaknesses), so
// the winner reflects a combination — not just the single top score. Two
// users with the same top interest but different secondary signals will
// land in different archetypes.
//
// Score formula per archetype: sum of `posContrib(dim, floor) * weight` for
// each supporting signal, minus penalties for signals that would push the
// user toward a different archetype. `posContrib` is 0 below the floor and
// grows linearly above it — so weak dims contribute nothing, strong dims
// dominate, and no single dim can carry an archetype on its own.
const _dv = (d, cat, key) => (d[cat] && d[cat][key]) || 0;
const _ws = (d, key) => (d.workstyle && d.workstyle[key]) ? 1 : 0;
const _pos = (v, floor) => Math.max(0, (v || 0) - floor);

// `short` is the headline. `long` is the sentence or two that opens the
// paragraph under it. `needs` is what they have to have said for it to be true.
const SAID_YES = 55; // over the middle by more than a shrug

const ARCHETYPES = [
  {
    id: "go_getter",
    needs: ["interests.entrepreneurial"],
    short: "You're a go-getter.",
    long: "You'd rather start something than wait to be asked. A job where you need permission for everything would wear you out.",
    score: (d) =>
      _pos(_dv(d,"interests","entrepreneurial"), 55) * 1.6 +
      _pos(_dv(d,"strengths","leadership"), 55) * 1.2 +
      _pos(_dv(d,"values","freedom"), 55) * 0.9 +
      _ws(d,"risk") * 10 + _ws(d,"fast") * 5 +
      _ws(d,"front") * 3 -
      _pos(_dv(d,"values","stability"), 75) * 0.6,
  },
  {
    id: "quiet_operator",
    needs: ["strengths.focus|interests.analytical|interests.investigative", "workstyle.solo|weaknesses.social_drain"],
    short: "You do your best work quietly.",
    long: "Give you a hard problem and some peace, and you're happy. A job that's mostly talking would tire you out.",
    score: (d) =>
      _pos(_dv(d,"strengths","focus"), 55) * 1.5 +
      _pos(_dv(d,"strengths","logic"), 55) * 1.2 +
      _pos(_dv(d,"interests","analytical"), 55) * 0.7 +
      _pos(_dv(d,"interests","investigative"), 55) * 0.7 +
      _ws(d,"solo") * 8 + _ws(d,"specialist") * 4 -
      _pos(_dv(d,"strengths","speaking"), 70) * 0.5 -
      _pos(_dv(d,"interests","social"), 70) * 0.4,
  },
  {
    id: "builder_finisher",
    needs: ["interests.creative|strengths.creativity", "strengths.focus"],
    short: "You have ideas, and you finish them.",
    long: "You like making things up, and you can stay with one until it's done. Look for work that needs both.",
    score: (d) =>
      _pos(_dv(d,"strengths","creativity"), 55) * 1.3 +
      _pos(_dv(d,"strengths","focus"), 55) * 1.3 +
      _pos(_dv(d,"interests","creative"), 50) * 0.7 +
      _pos(_dv(d,"values","creativity_val"), 55) * 0.6,
  },
  {
    id: "quiet_leader",
    needs: ["strengths.empathy", "strengths.leadership", "workstyle.back"],
    short: "You're a quiet leader.",
    long: "You notice how everyone's doing, and you still get the group to the end. You don't need to be the loudest to be in charge.",
    score: (d) =>
      _pos(_dv(d,"strengths","leadership"), 55) * 1.5 +
      _pos(_dv(d,"strengths","empathy"), 55) * 1.3 +
      _pos(_dv(d,"interests","social"), 55) * 0.5 -
      _pos(_dv(d,"strengths","speaking"), 72) * 0.7,
  },
  {
    id: "front_of_room",
    needs: ["strengths.speaking", "interests.social|interests.stage"],
    short: "You come alive in front of people.",
    long: "You like talking, and you're good at it. A job that keeps you alone at a desk all day would feel wrong.",
    score: (d) =>
      _pos(_dv(d,"strengths","speaking"), 55) * 1.5 +
      _pos(_dv(d,"strengths","leadership"), 55) * 1.0 +
      _pos(_dv(d,"interests","social"), 55) * 1.0 +
      _pos(_dv(d,"strengths","empathy"), 55) * 0.5 +
      _ws(d,"front") * 6 -
      _pos(_dv(d,"weaknesses","social_drain"), 60) * 0.6,
  },
  {
    id: "craftsperson",
    needs: ["values.creativity_val", "interests.creative|strengths.creativity"],
    short: "You want to make things that are yours.",
    long: "Your own ideas matter to you, and you want to see them in the finished thing. Work where everyone changes your idea until it's gone would wear you out.",
    score: (d) =>
      _pos(_dv(d,"values","creativity_val"), 55) * 1.5 +
      _pos(_dv(d,"strengths","creativity"), 55) * 1.0 +
      _pos(_dv(d,"strengths","focus"), 50) * 0.6 +
      _pos(_dv(d,"interests","creative"), 55) * 0.7 +
      _ws(d,"solo") * 4 + _ws(d,"specialist") * 3,
  },
  {
    id: "analyst",
    needs: ["interests.analytical|strengths.logic", "workstyle.careful|workstyle.detail"],
    short: "You like getting it exactly right.",
    long: "You think things through, step by step, before you answer. Work where you can check whether you were right will suit you.",
    score: (d) =>
      _pos(_dv(d,"interests","analytical"), 55) * 1.4 +
      _pos(_dv(d,"strengths","logic"), 55) * 1.3 +
      _pos(_dv(d,"strengths","focus"), 50) * 0.7 +
      _ws(d,"careful") * 4 + _ws(d,"detail") * 3,
  },
  {
    id: "investigator",
    needs: ["interests.investigative"],
    short: "You like getting to the bottom of things.",
    long: "You keep asking why after other people stop. Look for work where finding out is the job.",
    score: (d) =>
      _pos(_dv(d,"interests","investigative"), 55) * 1.6 +
      _pos(_dv(d,"strengths","focus"), 55) * 1.2 +
      _pos(_dv(d,"strengths","logic"), 55) * 0.4 +
      _pos(_dv(d,"strengths","writing"), 55) * 0.4 +
      _ws(d,"theory") * 4,
  },
  {
    id: "people_person",
    needs: ["strengths.empathy", "interests.social"],
    short: "You're a people person.",
    long: "You notice how people are doing, and you like being around them. A job where you hardly see anyone would feel wrong.",
    score: (d) =>
      _pos(_dv(d,"interests","social"), 55) * 1.4 +
      _pos(_dv(d,"strengths","empathy"), 55) * 1.4 +
      _pos(_dv(d,"values","impact"), 55) * 0.6 +
      _ws(d,"team") * 4,
  },
  {
    id: "hands_on_maker",
    needs: ["interests.practical|strengths.hands"],
    short: "You like making real things.",
    long: "You want to end the day with something you can touch. A day full of meetings would bore you.",
    score: (d) =>
      _pos(_dv(d,"strengths","hands"), 55) * 1.5 +
      _pos(_dv(d,"interests","practical"), 55) * 1.3 +
      _pos(_dv(d,"strengths","creativity"), 50) * 0.4 +
      _ws(d,"doing") * 5,
  },
  {
    id: "sharp_writer",
    needs: ["strengths.writing"],
    short: "You think best in writing.",
    long: "You can take a messy thought and make it clear on paper. Look for work where that's a big part of the day.",
    score: (d) =>
      _pos(_dv(d,"strengths","writing"), 55) * 1.6 +
      _pos(_dv(d,"strengths","logic"), 50) * 0.9 +
      _pos(_dv(d,"strengths","focus"), 50) * 0.4 +
      _pos(_dv(d,"interests","creative"), 55) * 0.3 +
      _pos(_dv(d,"interests","investigative"), 55) * 0.3,
  },
  {
    id: "steady_grower",
    needs: ["values.growth", "values.stability"],
    short: "You want to keep learning, on solid ground.",
    long: "You like getting better at things, and you like knowing where you stand. A steady place that keeps teaching you will suit you better than a gamble.",
    score: (d) =>
      _pos(_dv(d,"values","growth"), 55) * 1.3 +
      _pos(_dv(d,"values","stability"), 55) * 1.2 +
      _ws(d,"structured") * 5 + _ws(d,"safe") * 4 -
      _pos(_dv(d,"values","freedom"), 78) * 0.6 -
      _pos(_dv(d,"interests","entrepreneurial"), 75) * 0.5,
  },
  {
    id: "balance_realist",
    needs: ["values.balance"],
    short: "You want a good life as well as a good job.",
    long: "Your time outside work matters to you as much as the work does. Check the hours before you fall for a job title.",
    score: (d) =>
      _pos(_dv(d,"values","balance"), 60) * 1.7 +
      _pos(_dv(d,"values","stability"), 50) * 0.5 -
      _pos(_dv(d,"interests","entrepreneurial"), 75) * 0.7 -
      _pos(_dv(d,"values","prestige"), 70) * 0.4,
  },
  {
    id: "independent_earner",
    needs: ["values.freedom", "values.money"],
    short: "You want to earn well and be your own boss.",
    long: "Not many jobs give you both at the start. Look for ones where getting good at something brings more freedom and better pay later.",
    score: (d) =>
      _pos(_dv(d,"values","freedom"), 60) * 1.3 +
      _pos(_dv(d,"values","money"), 60) * 1.3 +
      _pos(_dv(d,"interests","entrepreneurial"), 55) * 0.6 +
      _ws(d,"specialist") * 3,
  },
  {
    id: "impact_driven",
    needs: ["values.impact"],
    short: "You want your work to help.",
    long: "At the end of the day, you want someone to be better off because of you. Good pay on its own won't feel like enough.",
    score: (d) =>
      _pos(_dv(d,"values","impact"), 60) * 1.6 +
      _pos(_dv(d,"strengths","empathy"), 50) * 0.6 +
      _pos(_dv(d,"interests","social"), 50) * 0.4 -
      _pos(_dv(d,"values","money"), 78) * 0.4,
  },
  {
    id: "prestige_climber",
    needs: ["values.prestige", "values.growth|strengths.focus"],
    short: "You're aiming for a big name.",
    long: "You want to work somewhere people have heard of, and you're ready to work for it. Pick a field you'd enjoy on the way up too.",
    score: (d) =>
      _pos(_dv(d,"values","prestige"), 60) * 1.5 +
      _pos(_dv(d,"values","growth"), 55) * 0.8 +
      _pos(_dv(d,"strengths","focus"), 55) * 0.5 +
      _ws(d,"specialist") * 3,
  },
];

const STILL_FORMING_LINES = [
  {
    short: "You're still working it out.",
    long: "Most of your answers came out near the middle, so nothing stands out yet. That's fine. Trying a few very different things will tell you more than another set of questions.",
  },
  {
    short: "Nothing stands out yet, and that's okay.",
    long: "Your answers came out fairly even. Try things that are nothing like each other, and notice which ones you'd do again.",
  },
];

function selectArchetype(dims) {
  const holds = (need) => need.split("|").some(x => { const [cat, dim] = x.split("."); return cat === "workstyle" ? !!dims.workstyle?.[dim] : (dims[cat]?.[dim] || 0) >= SAID_YES; });
  const scored = ARCHETYPES
    .filter(a => a.needs.every(holds))
    .map(a => ({ id: a.id, short: a.short, long: a.long, score: a.score(dims) }))
    .sort((x, y) => y.score - x.score);
  const top = scored[0];
  if (!top || top.score < 20) {
    const seed = profileSeed(dims);
    const pick = pickSlot(STILL_FORMING_LINES, seed, 3);
    return { id: "still_forming", short: pick.short, long: pick.long };
  }
  return top;
}

// One thing to keep in mind, when something else they said pulls against the
// headline. Empty if nothing does.
function tensionClause(dims, archetype) {
  const w = dims.weaknesses || {}, v = dims.values || {}, s = dims.strengths || {};
  const seed = profileSeed(dims);
  const clauses = [];

  if (archetype.id === "go_getter" && (w.conflict_avoid || 0) >= 65)
    clauses.push("One thing to practice: you avoid hard conversations, and starting things means having a few.");
  if ((archetype.id === "builder_finisher" || archetype.id === "craftsperson") && (w.perfectionism || 0) >= 65)
    clauses.push("Watch out for holding something back until it's perfect. Show people earlier than feels comfortable.");
  if (archetype.id !== "still_forming" && (w.focus_bad || 0) >= 65 && (s.focus || 0) < 55)
    clauses.push("You lose focus fast, so pick things you can finish quickly and build up from there.");
  if (archetype.id === "front_of_room" && (w.social_drain || 0) >= 60)
    clauses.push("People also wear you out, so leave yourself some quiet time after a busy day.");
  if (archetype.id === "quiet_operator" && (v.prestige || 0) >= 70)
    clauses.push("You'd also like to work somewhere people have heard of. Big places can be noisy, so ask how much of the job is meetings.");
  if (archetype.id === "impact_driven" && (v.money || 0) >= 70)
    clauses.push("You also want to earn a lot. Fewer jobs do both, but they exist, like doctor and dentist.");
  if (archetype.id === "steady_grower" && (v.freedom || 0) >= 70)
    clauses.push("You also want to be your own boss. In steady jobs that usually comes later, so don't expect it in the first year.");
  if (archetype.id === "balance_realist" && (v.money || 0) >= 70)
    clauses.push("You also want to earn a lot. Look for jobs that pay for skill more than for long hours.");
  if (archetype.id === "hands_on_maker" && (v.money || 0) >= 70)
    clauses.push("You also want to earn a lot. Dentists, pilots and mechanics with their own garage all work with their hands and can do well.");
  if (archetype.id === "analyst" && (v.impact || 0) >= 70)
    clauses.push("You also want to help, so look at work where careful thinking does that, like medicine, research or public policy.");
  if (archetype.id === "independent_earner" && (w.conflict_avoid || 0) >= 65)
    clauses.push("Working for yourself means telling customers hard things sometimes, and you avoid that. It's worth practicing now.");
  if (archetype.id === "quiet_leader" && (w.conflict_avoid || 0) >= 65)
    clauses.push("You avoid hard conversations, and leaders can't always. Practice with small ones.");
  if (archetype.id === "prestige_climber" && (v.balance || 0) >= 70)
    clauses.push("You also want time for yourself. Well-known places often ask for long hours, so check before you say yes.");

  if (!clauses.length) return "";
  return pickSlot(clauses, seed, 71);
}

function generateHeadline(dims) {
  return selectArchetype(dims).short;
}

// The paragraph under the headline. A few ways to say each thing, so two
// friends reading side by side don't get the same page with the words swapped.
const SAY_TWO_INTERESTS = [
  (a, b) => `You're drawn to ${a} and ${b} about equally, so look for work that has both.`,
  (a, b) => `Two things pull you almost the same: ${a}, and ${b}.`,
  (a, b) => `Your top two interests came out close together: ${a}, and ${b}. You don't have to pick one yet.`,
];
const SAY_ONE_INTEREST = [
  (a) => `What you like most is ${a}.`,
  (a) => `Your strongest interest is ${a}, so start there.`,
  (a) => `Of everything we asked about, you liked ${a} most.`,
];
const SAY_TWO_STRENGTHS = [
  (a, b) => `You're best at ${a} and ${b}.`,
  (a, b) => `Your two strongest points are ${a} and ${b}. Look for work that uses both.`,
  (a, b) => `You said you're good at ${a}, and at ${b} too.`,
];
const SAY_ONE_STRENGTH = [
  (a) => `Your clearest strength is ${a}.`,
  (a) => `What you're surest you're good at is ${a}. Build on that first.`,
];
const SAY_TWO_VALUES = [
  (a, b) => `At work, ${a} and ${b} matter most to you. Giving up either one would bother you.`,
  (a, b) => `Two things matter to you about the same: ${a}, and ${b}.`,
  (a, b) => `When you look at a job, check two things first: ${a}, and ${b}.`,
];
const SAY_ONE_VALUE = [
  (a) => `What matters most to you at work is ${a}.`,
  (a) => `At work, ${a} matters to you more than anything else we asked about.`,
];
const SAY_BIG_STRUGGLE = [
  (a) => `Watch out for ${a}. A job that needs the opposite every day would be hard on you.`,
  (a) => `What trips you up most is ${a}, so plan around it.`,
  (a) => `What gets in your way most is ${a}. Everyone has something, and it helps to know yours.`,
];
const SAY_SMALL_STRUGGLE = [
  (a) => `${cap(a)} gets in your way sometimes, but not every day.`,
  (a) => `You said ${a} happens sometimes. It's good to know, and nothing to worry about.`,
];

function generateProfile(dims) {
  const CLOSE = 12; // two scores this close count as a tie
  const seed = profileSeed(dims), arche = selectArchetype(dims), tension = tensionClause(dims, arche);
  const strong = (cat) => Object.entries(dims[cat] || {}).sort((a, b) => b[1] - a[1]).filter(([, v]) => v >= SAID_YES);
  const name = (cat, pair) => DIM_LABELS[cat][pair[0]];
  const parts = [arche.long, tension].filter(Boolean);

  const i = strong("interests"), s = strong("strengths"), v = strong("values");
  if (i.length > 1 && i[0][1] - i[1][1] <= CLOSE) parts.push(pickSlot(SAY_TWO_INTERESTS, seed, 3)(name("interests", i[0]), name("interests", i[1])));
  else if (i.length) parts.push(pickSlot(SAY_ONE_INTEREST, seed, 4)(name("interests", i[0])));
  if (s.length > 1) parts.push(pickSlot(SAY_TWO_STRENGTHS, seed, 8)(name("strengths", s[0]), name("strengths", s[1])));
  else if (s.length) parts.push(pickSlot(SAY_ONE_STRENGTH, seed, 9)(name("strengths", s[0])));
  if (v.length > 1 && v[0][1] - v[1][1] <= CLOSE) parts.push(pickSlot(SAY_TWO_VALUES, seed, 13)(name("values", v[0]), name("values", v[1])));
  else if (v.length) parts.push(pickSlot(SAY_ONE_VALUE, seed, 14)(name("values", v[0])));

  // The line about what pulls against them already names a struggle, so one of the two is enough.
  const w = Object.entries(dims.weaknesses || {}).sort((a, b) => b[1] - a[1])[0];
  if (!tension && w && w[1] >= 60) parts.push(pickSlot(SAY_BIG_STRUGGLE, seed, 18)(name("weaknesses", w)));
  else if (!tension && w && w[1] >= SAID_YES) parts.push(pickSlot(SAY_SMALL_STRUGGLE, seed, 19)(name("weaknesses", w)));

  if (!parts.length) return "Your answers didn't point clearly in any direction. Either you're pretty even, or you picked the middle a lot. If it's the second one, try the questions again and lean a little either way.";
  return parts.join(" ");
}

// Only what they told us. No made-up ones to fill the space.
function getSuperpowers(dims) {
  const top = Object.entries(dims.strengths).filter(([_, v]) => v >= SAID_YES).sort((a, b) => b[1] - a[1]).slice(0, 3);
  return top.length ? top.map(([k]) => cap(DIM_LABELS.strengths[k])) : ["Nothing stood out yet. Try a few new things and see what feels easy"];
}

function getWatchouts(dims) {
  const top = Object.entries(dims.weaknesses).filter(([_, v]) => v >= SAID_YES).sort((a, b) => b[1] - a[1]).slice(0, 3);
  return top.length ? top.map(([k]) => cap(DIM_LABELS.weaknesses[k])) : ["Nothing you told us looks like a real problem"];
}

function getTopFields(scoredCareers) {
  const subs = {};
  for (const c of scoredCareers) {
    const key = c.subgroup || c.group;
    if (!subs[key]) subs[key] = { total: 0, count: 0 };
    subs[key].total += c.fit;
    subs[key].count += 1;
  }
  const arr = Object.entries(subs)
    .map(([sub, { total, count }]) => ({ field: sub, fit: Math.round(total / count) }))
    .sort((a, b) => b.fit - a.fit);
  // Cap at 3 AND require fit ≥ 55 so weak subgroups drop off — the old code
  // sliced 4 out of exactly 4, so every group always showed regardless of fit.
  const kept = arr.filter(x => x.fit >= 55).slice(0, 3);
  const out = kept.length ? kept : arr.slice(0, 1);
  return out.map(x => ({
    field: x.field,
    fit: x.fit,
    why: SUBGROUP_WHY[x.field] || "Aligns with your profile.",
  }));
}

function generatePlan(scoredCareers, dims) {
  const top = scoredCareers[0], lost = !top || top.fit < MATCH_FAINT; // nothing points anywhere yet, so there's no top job to plan around
  const specific = lost ? "Pick two things you've never tried, one with people and one on your own, like helping at an event and building something. Notice which one you'd do again." : {
    ib: "Learn how people work out what a company is worth. There are free beginner videos on 'company valuation' on YouTube.",
    consult: "Pick a shop or company you use a lot. Write one page on what you'd change and why, then show it to someone who works there.",
    quant: "Learn some Python and basic probability. Then try a beginner contest on Kaggle, a free site where people solve puzzles with numbers.",
    founder: "Sell something. Cookies, lessons, anything. See what it feels like when a stranger pays you.",
    pm: "Pick an app you love and write down three things it's missing and why they matter. Ask five people if they agree.",
    marketing: "Run a small Instagram page about something you care about for three months. Write down what makes people stop and look.",
    swe: "Build a small app that fixes a problem you have. It doesn't have to look good. It has to work.",
    aero: "Build and fly a model rocket or a foam glider. Change one thing, fly it again, and write down what happened. A lot of the job is doing that over and over.",
    robot: "Get a cheap Arduino or micro:bit kit and make one thing move, like a wheel or a light that reacts to your hand. The real thing will keep doing what you didn't expect. See if that's fun or annoying.",
    quantum: "Try IBM's free online quantum lab and run one tiny experiment in your browser. Then watch a talk on why quantum computers still make mistakes, and see if that excites you or bores you.",
    ml: "Take a free beginner course on AI, like 'AI for Everyone'. Then train a tiny model of your own, even one that only tells cats from dogs.",
    designer: "Redesign an app or a sign you find ugly. Show people the before and after, and ask what they'd change.",
    gamedesign: "Make a tiny game on paper or in a free tool like Twine. Hand it to a friend without saying a word, watch where they get stuck, and change one thing. Then do it again.",
    econ: "Read one easy economics book, like Freakonomics. Then try to explain something in the news with what you learned.",
    astro: "Go outside on a clear night and find three things with a free star app. Then read one short article on what telescopes really measure, and see if the questions still pull at you.",
    doctor: "Ask a doctor you know if you can watch them work for a day. Notice whether you feel wide awake or worn out at the end.",
    law: "Read one famous court judgment. Write down which side convinced you, and why.",
    teacher: "Teach a younger kid a hard subject for a month. Notice how you feel when they get it, and when they don't.",
    journalist: "Write one true story for your school paper or a blog. Talk to a real person for it, and give yourself a deadline.",
    director: "Make a three-minute film on your phone. Get five people to watch it and tell you where they got bored.",
    architect: "Draw or build a small model of a building for a real spot near you. Then look up one architect whose work you like and find out how they think.",
    chef: "Help in a real kitchen for a week in the holidays, even a small café. See if you like the speed.",
    fashion: "Take one piece of clothing you own apart and sew it back together. Then draw five outfits for a real person you know, make one, and watch what the fabric does that your drawing didn't show.",
    marinebio: "Spend an hour at a beach, river or aquarium and write down ten things most people walk past. Then read about how ocean data gets collected, and see if you still like the slow, patient part.",
    forensic: "Take one small mystery, like a spill, a scratch or a missing snack, and write down only what you can prove. Then watch a real witness being questioned in court online, and see how hard it is to say 'I'm certain'.",
    climate: "Find a month of temperature or rainfall numbers for your town, which are free online, and compare it with ten years ago. Then tell someone what that does and doesn't prove.",
    trader: "Pick five companies and run a pretend portfolio for three months with a free stock simulator. Write down why before every buy or sell. Being right for the wrong reason counts as a miss.",
    accountant: "Keep the books for something real for three months: your own money, a school club, a family shop. Everything in, everything out, and it has to match at the end of each week.",
    actuary: "Pick something uncertain you can count, like late buses, rainy days or goals per match. Guess next month from last month, then check how far off you were and why.",
    strategist: "Pick a company that's losing to a rival. Write one page on what you'd have it stop doing, start doing, and why. Come back in three months and see what it really did.",
    vc: "Find ten small startups you've never heard of and choose the one you'd back. Write down why in five lines. Check on all ten in six months and see what you missed.",
    growth: "Help something small grow: a club, a page, a friend's shop. Change one thing a week, count what happened, and keep a list of what did nothing. That list will be the longer one.",
    pr: "Get a school event, a club or a local cause into a local paper or newsletter. Write the short pitch yourself, send it to a real person, and notice what makes them answer.",
    smm: "Run one account about one thing for three months. Post on a schedule, and each week write down which post worked and your best guess why.",
    dataeng: "Learn basic SQL with a free course, then write a small script that saves something every day, like weather, prices or scores. Then keep it running for a month without a gap.",
    secureng: "Try picoCTF. It's a free, legal hacking contest made for students. Notice whether you like being stuck, because that's most of it.",
    datasci: "Find free data about something you care about, like cricket or music, and answer one real question with it in a spreadsheet. Then explain the answer to someone who hates math.",
    researchsci: "Pick one small question nobody around you can answer and test it properly for a month: one change at a time, notes every day. A science fair is a good excuse.",
    indusdesign: "Pick one thing at home that annoys you. Sketch ten ways to fix it, build the best one from cardboard, and hand it to someone without explaining it.",
    nurse: "Take a first-aid course, then volunteer at a care home or hospital. Notice how you feel at the end of a long day on your feet, not only in the good moments.",
    therapist: "For a month, listen to friends without trying to fix anything: ask, wait, say back what you heard. See whether that kind of listening fills you up or empties you.",
    dentist: "Ask your own dentist if you can watch for a morning. At home, test your hands on tiny, careful work like model making or soldering. Two hours of it should feel good, not endless.",
    vet: "Volunteer at an animal shelter, farm or clinic for a few weekends. You'll mostly clean. Ask the vet what the hardest part of the job is, and hear the whole answer.",
    policy: "Pick one local rule you think is wrong. Find out who decides it, what it costs, and who'd lose if it changed. Then write one page that could convince someone who disagrees.",
    diplomat: "Join a Model UN and argue for a country you don't agree with. Start a second language, or restart one, in the same month.",
    novelist: "Write 300 words a day for a month, then finish one short story and rewrite it twice. If you like the rewriting, that's a very good sign.",
    musician: "Learn three songs well enough to play to strangers, then play them to strangers: an open mic, a school event, a friend's party. Do it more than once.",
    actor: "Audition for something real this term: a school play, a local theater group, a student film. Go for small parts too, and notice whether you like the rehearsals. That's where most of the time goes.",
    photographer: "Take one photo a day for a month with whatever camera you have. Keep the best five and delete the rest. Then shoot an event for someone and hand over the photos on time.",
    professor: "Pick a topic you love, read two serious books on it, then teach it to younger students in three short sessions. See which half you looked forward to.",
    coach: "Help run a younger team at your school or local club for a season. Plan one session a week yourself, and watch the weakest player as closely as the best.",
    carpenter: "Build one useful thing out of wood, like a shelf or a stool, with someone who knows the tools. Then build the same thing again, better.",
    mechanic: "Take something broken apart, like an old bike or an unplugged fan, and get it running again. Then ask a local garage if you can spend a Saturday watching.",
    pilot: "Get a free flight simulator and practice one landing until it's boring. Then look up the medical rules for pilots early, because your eyesight and health can decide this one.",
  }[top.id] || "Find someone who does your top job and ask if you can talk for 15 minutes.";

  // Only when something really matters to them. Otherwise a book does.
  const dvKey = topKeys(dims.values, 1)[0];
  const dominantValue = (dvKey && (dims.values[dvKey] || 0) >= SAID_YES) ? dvKey : null;
  const valuePlan = {
    money: "Look up what people in your top career really earn, when they start and ten years in. Then decide if it's worth what the job asks.",
    impact: "Volunteer a few hours a week for a month, somewhere you care about. Notice whether the everyday work feels as good as the idea did.",
    freedom: "Do one project for a month with nobody checking on you. See if you like that, or if you work better when someone's waiting for it.",
    prestige: "Write down three places you'd be proud to say you work. Then find out what a normal day there looks like.",
    stability: "Talk to two adults with steady jobs. Ask what they like about it, and what they gave up for it.",
    growth: "Pick one new skill outside school this term. See how long it stays interesting.",
    balance: "Spend a day with someone in your top career if you can, and see what time they really go home.",
    creativity_val: "Put out something you made every two weeks for three months: writing, art, a video, anything. See what people say, and whether you want to keep going.",
    variety: "Sign up for three things that have nothing in common this term. Then write down which one you'd miss most.",
    feedback_speed: "Start something where you'd see the result within a week: sell something small, cook for people, fix things for neighbors. Notice how much the quick result matters to you.",
    start_soon: "Ask three people who started working young how they got in. Ask what they'd do differently, and what they wish they'd studied anyway.",
  }[dominantValue] || "This month, read one true story by someone who does your top job.";

  const generic = lost ? "Talk to three adults with very different jobs. Ask what surprised them once they started." : "Talk to three adults who do jobs on your list. Ask what surprised them once they started.";
  const plain = (line) => lost ? line.replace("by someone who does your top job", "about someone whose job sounds interesting").replace("your top career", "a career you're curious about") : line;
  return [specific, plain(valuePlan), generic];
}

// ============================================================
// SIM SCRIPTS — hand-authored career day scenarios (no API needed)
// Each scene: { time, scene, stat: { label, tone }, choices }. Each option: { text, mins, shows, sets, mark, when, next }.
// `shows` says what picking it shows about somebody, and score.js turns that into the score: "+honest -safe",
// with two signs when it shows a lot of it. It isn't how correct the pick is, because no pick is. `odds` is
// for an option hardly anyone would take (0.25) or nearly everyone would (3), so taking it says more or less.
// The last scene has no choices.
// ============================================================
const SIM_SCRIPTS = {
  ib: {
    // THE REFERENCE DAY. New days are modelled on this one, and the add-career guide explains how.
    // No option is right. Each one protects something good and costs something real, and the next
    // scene shows both. Nothing in the text may hint at which one suits the job.
    // FIVE STORIES: the price, Sam at the next desk, Rosa who owns the company, the hotel, and
    // your sister's birthday. Every pick shows up in the next scene, and most come back hours later.
    // An option with no `sets` is the "otherwise" at the end of the lines that read it back.
    intro: "You're 22 and new at a big bank. Your team helps big companies buy smaller ones. Today it's Rosa's, a family ice cream business. Your boss needs to know what it's worth by tonight. It's also your sister's birthday.",
    start: "s1",
    scenes: {
      // Get going, read the boss, or understand the place.
      s1: { time: "8:40 AM",
        scene: "Your boss Dana drops a folder on your desk. 'Rosa's. What should our buyer pay?' She's already walking away. The folder is as thick as a brick.",
        stat: { label: "A thick folder", tone: "neutral" },
        choices: [
          { text: "Open it and start adding things up.", mins: 30, shows: "+careful +driven", sets: { started: true }, next: "s2" },
          { text: "Catch her up. Ask what price she expects.", mins: 30, shows: "+together -digs", sets: { askedPrice: true }, next: "s2" },
          { text: "Find out why people love the place.", mins: 30, shows: "+digs +original", sets: { lovedIt: true }, next: "s2" }
        ] },
      // STORY (Sam) begins. Your time or his.
      s2: { time: "10:00 AM",
        scene: (ctx) => (ctx.has("started")
          ? "You have a rough price: 78 million. It's ugly, but it's a number."
          : ctx.has("askedPrice")
            ? "'Ninety million,' Dana said. 'But don't let me push you.' Now it's stuck in your head."
            : "People queue in the rain for Rosa's lemon ice cream. You get it now. You have no price yet.")
          + " Sam, at the next desk, looks ill. His work is due by lunch and nothing adds up.",
        stat: { label: "Sam is stuck", tone: "neutral" },
        choices: [
          { text: "Pull your chair over. Fix it with him.", mins: 30, shows: "++warm +together -driven", sets: { helpedSam: true }, next: "s3" },
          { text: "Send him an old one of yours to use.", mins: 10, shows: "+together +driven", sets: { sentSam: true }, next: "s3" },
          { text: "Tell him you can't. Yours is due too.", mins: 5, shows: "-warm -together +driven", next: "s3" }
        ] },
      // STORY (hotel) begins. Answers first, speed first, or finish first.
      s3: { time: "12:10 PM",
        scene: (ctx) => (ctx.has("helpedSam")
          ? "Sam's work goes in with a minute to spare. He can breathe again. You're behind."
          : ctx.has("sentSam")
            ? "Sam uses yours, and it works. He's too rushed to say thanks."
            : "Sam hands his in late. You're ahead. He doesn't look your way.")
          + " Then you spot something. One hotel buys a third of Rosa's ice cream, and it can stop in June.",
        stat: { label: "Something odd", tone: "neutral" },
        choices: [
          { text: "Dig until you know more. Then tell Dana.", mins: 20, shows: "++digs +driven", sets: { dugHotel: true }, next: "s4" },
          { text: "Tell Dana now. She may already know.", mins: 10, shows: "+honest +together", sets: { toldHotel: true }, next: "s4" },
          { text: "Stick a note on your screen. Price first.", mins: 5, shows: "-digs -flexible", sets: { hotelNote: true }, next: "s4" }
        ] },
      // STORY (Rosa) begins, and the day splits three ways.
      s4: { time: "1:15 PM",
        scene: (ctx) => (ctx.has("dugHotel")
          ? "The hotel has a new owner. You missed lunch finding that out."
          : ctx.has("toldHotel")
            ? "'News to me,' Dana says. 'Find out more.' So now it's yours."
            : "The price is coming along. The note on your screen says 'Hotel?'")
          + " In the lift, it's just you and Rosa. 'Will my forty people be all right?' The buyer wants to close her kitchen. She doesn't know.",
        stat: { label: "Alone with Rosa", tone: "bad" },
        choices: [
          { text: "'I can't answer that one. I'm sorry.'", mins: 5, shows: "+honest +calm +safe", next: "s5_quiet" },
          { text: "'Ask us that in the meeting. Out loud.'", mins: 5, shows: "+leads -safe", next: "s5_asked" },
          { when: (ctx) => !ctx.has("lovedIt"), text: "'Tell me about them.' And you listen.", mins: 5, shows: "+warm", sets: { listened: true }, next: "s5_talk" },
          { when: (ctx) => ctx.has("lovedIt"), text: "'Do they all know the lemon recipe?'", mins: 5, shows: "+digs +business", sets: { listened: true }, next: "s5_talk" }
        ] },
      // You said nothing, so now she says nothing.
      s5_quiet: { time: "2:30 PM",
        scene: "Rosa nodded, and the doors opened. Now you need one last page from her, and she's stopped answering.",
        stat: { label: "Rosa's gone quiet", tone: "neutral" },
        choices: [
          { text: "Call her. Start with what happened in the lift.", mins: 10, shows: "+warm +leads +together", sets: { calledRosa: true }, next: "s6" },
          { text: "Send a short, polite email with a time on it.", mins: 10, shows: "+careful +safe -together", sets: { emailedRosa: true }, next: "s6" },
          { text: "Make a fair guess, and mark it as one.", mins: 10, shows: "+flexible +honest -digs", sets: { guessedPage: true }, next: "s6" }
        ] },
      // She asked, because you told her to.
      s5_asked: { time: "2:30 PM",
        scene: "Rosa asks about her people in front of everyone. Nobody speaks. Afterwards, Dana shuts the door. 'Where did that come from?'",
        stat: { label: "Dana shuts the door", tone: "bad" },
        choices: [
          { text: "'From me. I went too far.'", mins: 10, shows: "-leads +safe", sets: { tookItBack: true }, next: "s6" },
          { text: "'From me. She needed to ask it.'", mins: 10, shows: "+leads +warm", sets: { stoodByIt: true }, next: "s6" },
          { text: "'From me. So what's the answer?'", mins: 10, shows: "+leads -safe", sets: { pushedDana: true }, next: "s6" }
        ] },
      // She told you something, because you were kind.
      s5_talk: { time: "2:30 PM",
        scene: (ctx) => (ctx.has("lovedIt")
          ? "'Only three know it,' she said. 'Dad picked them.' "
          : "She told you about them, name by name. ")
          + (ctx.has("dugHotel")
            ? "Then she laughed. 'And that new hotel owner is dropping us anyway.'"
            : "Then she laughed. 'And our biggest hotel is dropping us anyway.'")
          + " She thought you were just chatting.",
        stat: { label: "She let it slip", tone: "neutral" },
        choices: [
          { text: "Tell Dana. It changes what Rosa's is worth.", mins: 10, shows: "+business +honest", sets: { usedIt: true }, next: "s6" },
          { text: "Warn Rosa first that you have to share it.", mins: 10, shows: "+warm +honest", sets: { warnedRosa: true }, next: "s6" },
          { text: "Get Dana to ask Rosa about the hotel.", mins: 10, shows: "+safe -leads -honest", next: "s6" }
        ] },
      // STORY (price). Your number against your boss's.
      s6: { time: "4:00 PM",
        scene: (ctx) => (ctx.has("calledRosa") ? "Rosa sends the page. 'At least you called,' she says."
          : ctx.has("emailedRosa") ? "The page arrives a minute before your deadline, with no hello."
          : ctx.has("guessedPage") ? "Your guess goes in. It's the only one on the page."
          : ctx.has("tookItBack") ? "'Don't do it again,' Dana says. Then, quieter: 'I did it once too.'"
          : ctx.has("stoodByIt") ? "'Maybe,' Dana says. 'But we work for the buyer.' She isn't smiling."
          : ctx.has("pushedDana") ? "Dana looks at you for a long time. 'I'll find out,' she says."
          : ctx.has("usedIt") ? "'That's worth ten million,' Dana grins. You think of Rosa laughing."
          : ctx.has("warnedRosa") ? "'I thought we were just talking,' Rosa says, and hangs up."
          : "Dana asks. Rosa looks straight at you, then tells the truth.")
          + (ctx.has("started") ? " Your price is still 78 million." : " Your price is 78 million.")
          + (ctx.has("askedPrice")
            ? " 'I said 90,' Dana says. 'And we only get paid if they buy.'"
            : " 'They'll only get it at 90,' Dana says. 'And we only get paid if they buy.'"),
        stat: { label: "78 or 90", tone: "bad" },
        choices: [
          { text: "Show both, and what makes each one true.", mins: 30, shows: "+honest +careful", sets: { bothPrices: true }, next: "s7" },
          { text: "Stay at 78. Walk her through it.", mins: 20, shows: "+leads +honest", sets: { held78: true }, next: "s7" },
          { text: "Look again. Maybe you were too gloomy.", mins: 40, shows: "+flexible +business -leads", next: "s7" }
        ] },
      // STORY (Sam) returns. You or him.
      s7: { time: "5:30 PM",
        scene: (ctx) => (ctx.has("bothPrices")
          ? "'Good. Now they can choose,' Dana says. It's two more pages for you."
          : ctx.has("held78")
            ? "'Fine,' Dana says. 'Then you'll be the one explaining it.'"
            : "You get it to 86. Every step makes sense. You keep rereading it.")
          + " One seat is free when the buyer meets Rosa tomorrow. 'You or Sam?' Dana asks. Sam can hear.",
        stat: { label: "One free seat", tone: "neutral" },
        choices: [
          { text: "'Me. I know this one inside out.'", mins: 5, shows: "+leads +driven +business", next: "s8" },
          { text: "'Sam. I'll take the next one.'", mins: 5, shows: "+warm +together -business", sets: { gaveSeat: true }, next: "s8" },
          { text: "'Could we both squeeze in?'", mins: 5, shows: "+together", sets: { bothSeats: true }, next: "s8" }
        ] },
      // STORY (sister). The day splits again: her table, or your desk.
      s8: { time: "6:45 PM",
        scene: (ctx) => (ctx.has("gaveSeat")
          ? "Sam mouths 'thank you'. Dana writes something down. You can't see what."
          : ctx.has("bothSeats")
            ? "'I'll think about it,' Dana says. Now neither of you knows."
            : ctx.has("helpedSam")
              ? "Sam shrugs. 'Fair enough. You earned it.'"
              : ctx.has("sentSam")
                ? "Sam puts his headphones on. The seat is yours."
                : "Sam laughs, but nothing's funny. The seat is yours.")
          + " Your sister's dinner is at eight. Dana is still reading your work. Her changes could land in five minutes, or at eleven.",
        stat: { label: "Dinner at eight", tone: "neutral" },
        choices: [
          { text: "Stay. Call her at eight and sing.", mins: 60, shows: "++driven", sets: { stayed: true }, next: "s9_desk" },
          { text: "Go, with your laptop in your bag.", mins: 60, shows: "+driven +flexible", next: "s9_table" },
          { text: "Tell Dana you're out until ten. Go.", mins: 60, shows: "+leads --driven", sets: { wentFree: true }, next: "s9_table" },
          // Only if Sam owes you one.
          { when: (ctx) => ctx.has("helpedSam") || ctx.has("gaveSeat"), text: "Go. Ask Sam to watch your messages.", mins: 60, shows: "+together -driven", sets: { samWatching: true }, next: "s9_table" }
        ] },
      s9_table: { time: "8:40 PM",
        scene: (ctx) => "The cake comes out. Your phone buzzes. "
          + (ctx.has("samWatching")
            ? "Sam: '34 changes. I've started. Some need you.'"
            : ctx.has("wentFree")
              ? "Dana: 'I know you're out. 34 changes.'"
              : "Dana: '34 changes.' The laptop is by your foot.")
          + " Your sister looks at you, then at the phone.",
        stat: { label: "Cake or phone", tone: "bad" },
        choices: [
          { text: "Blow out the candles with her. Then go.", mins: 45, shows: "+warm +driven", sets: { leftEarly: true }, next: "s10" },
          { text: "Answer the quick ones under the table.", mins: 45, shows: "+driven", sets: { underTable: true }, next: "s10" },
          { text: "Turn it over. It can wait till ten.", mins: 45, shows: "-driven +calm", sets: { phoneDown: true }, next: "s10" }
        ] },
      s9_desk: { time: "8:40 PM",
        scene: "Your sister laughs at your singing, then says, 'It's fine.' Dana's 34 changes land. Most are tiny. A comma. A shade of blue. A line that's too thick.",
        stat: { label: "34 changes", tone: "neutral" },
        choices: [
          { text: "Do the six big ones. Send those first.", mins: 45, shows: "+business +careful", sets: { sixFirst: true }, next: "s10" },
          { text: "Start at one. Stop at thirty-four.", mins: 45, shows: "++careful +driven", sets: { inOrder: true }, next: "s10" },
          { text: "Ask Dana which ones can wait till morning.", mins: 45, shows: "+together -driven", next: "s10" }
        ] },
      // Something's wrong in your work. Who finds it depends on how you treated Sam, and on the hotel.
      s10: { time: "10:30 PM",
        scene: (ctx) => (ctx.has("leftEarly") ? "There's a slice of cake in a napkin by your keyboard."
          : ctx.has("underTable") ? "You said sorry four times at dinner. Most of the list is done."
          : ctx.has("phoneDown") ? "You stayed for the last song. Now it's all 34, in a dark office."
          : ctx.has("sixFirst") ? "The six are in. Dana sends a thumbs up. 28 tiny ones left."
          : ctx.has("inOrder") ? "You're on number 29. Your eyes hurt. It looks beautiful."
          : "'None of them,' Dana wrote. So you're doing them all.")
          + ((ctx.has("hotelNote") && !ctx.has("listened"))
            ? " Then you see your note. 'Hotel?' It never went in. The price is wrong, and the buyer has it."
            : ctx.has("helpedSam")
              ? " Sam, coat on, points at your screen. 'Isn't that shop in there twice?' It is. The buyer already has your price."
              : ctx.has("sentSam")
                ? " Sam calls. 'Your old one counts a shop twice. Does tonight's?' It does. The buyer already has your price."
                : " Then your stomach drops. You counted one shop twice. The buyer already has your price."),
        stat: { label: "The price is wrong", tone: "bad" },
        choices: [
          { text: "Fix it. Then call Dana with the right price.", mins: 25, shows: "+honest +careful +driven", sets: { fixedFirst: true }, next: "s11" },
          { text: "Call Dana now, before you touch anything.", mins: 10, shows: "++honest -careful", sets: { calledFirst: true }, next: "s11" },
          { text: "Check everything else first. There may be more.", mins: 45, shows: "++careful +safe", next: "s11" }
        ] },
      // The last pick is the real question: would you do it again tomorrow?
      s11: { time: "11:45 PM",
        scene: (ctx) => (ctx.has("fixedFirst")
          ? "'Four million less, and it's fixed,' Dana says. 'Call me sooner next time.'"
          : ctx.has("calledFirst")
            ? "Dana picks up, half asleep. 'How much less?' You don't know yet. You work it out together."
            : "That was the only mistake. Now you're sure. Dana was asleep when you called.")
          + " Then: 'Something bigger starts tomorrow. Late nights for a month. Want in?'",
        stat: { label: "Want in?", tone: "neutral" },
        choices: [
          { text: "'Yes. When do we start?'", mins: 5, shows: "++driven +business", sets: { saidYes: true }, next: "end" },
          { text: "'Yes, if I keep my Sundays.'", mins: 5, shows: "+leads", sets: { keptSundays: true }, next: "end" },
          { text: "'Can I sleep on it?'", mins: 5, shows: "+safe -driven", next: "end" }
        ] },
      // What each story came to. It shows what they got and what it cost, and never says well done.
      end: { time: "9:00 AM (Wed)",
        scene: (ctx) => [
          ctx.has("gaveSeat") ? "Sam takes the seat. You watch through the glass."
            : ctx.has("bothSeats") ? "Dana found a second chair. You and Sam share a corner."
            : "You're in the room.",
          ctx.has("bothPrices") ? "The buyer lands between your two prices."
            : ctx.has("held78") ? "The buyer offers your price. Nobody speaks for a while."
            : "The buyer goes high. Everyone shakes hands.",
          ctx.has("calledRosa") ? "Rosa thanks you for the call."
            : ctx.has("emailedRosa") ? "Rosa shakes every hand on her way out, yours last."
            : ctx.has("guessedPage") ? "The buyer asks about the page with your guess on it. Twice."
            : ctx.has("tookItBack") ? "Rosa asks about her people again. Nobody answers."
            : ctx.has("stoodByIt") ? "Rosa won't sign until they promise to keep her kitchen."
            : ctx.has("pushedDana") ? "Dana has Rosa's answer. The kitchen stays open for a year."
            : ctx.has("usedIt") ? "Rosa knows who told them about the hotel."
            : ctx.has("warnedRosa") ? "Rosa came ready, with a plan for losing the hotel."
            : "Rosa calls you 'the quiet one'. You can't tell how she means it.",
          ctx.has("stayed") ? "Your sister hasn't texted back yet."
            : ctx.has("leftEarly") ? "On your phone there's a photo: cake, your sister, your empty chair."
            : ctx.has("underTable") ? "On your phone there's a photo: everyone singing, you looking down."
            : "On your phone there's a photo: you, your sister, icing everywhere.",
          ctx.has("saidYes") ? "There's a new folder on your desk, thicker than the last."
            : ctx.has("keptSundays") ? "There's a new folder on your desk. Dana wrote 'not Sundays' on it."
            : "There's a new folder. For now, it's on Sam's desk."
        ].join(" "),
        stat: { label: "The morning after", tone: "neutral" },
        choices: [] }
    }
  },
  swe: {
    intro: "You're a mid-level engineer at a growing shopping app used by 2 million people. Today you're the main engineer on a payments feature that's already been delayed twice.",
    start: "s1",
    scenes: {
      s1: { time: "9:15 AM",
        scene: "47 unread Slack messages. 3 teammates are blocked waiting on your code review. Yesterday's bug is half-solved. The team meeting is in 30 minutes.",
        stat: { label: "Morning sort-out", tone: "neutral" },
        choices: [
          { text: "Sort through Slack first — 20 min to see what's going on before the meeting.", mins: 20, shows: "+flexible", sets: { slackFirst: true }, next: "s2" },
          { text: "Do the 3 pending code reviews first. Teammates are blocked.", mins: 35, shows: "+together", sets: { unblockedTeam: true }, next: "s2" },
          { text: "Reopen yesterday's bug while your brain is fresh.", mins: 40, shows: "+digs -together", mark: { id: "missedMeeting", note: "you skipped the team meeting to get a head start on yesterday's bug" }, next: "s2_headsdown" }
        ] },
      s2: { time: "10:00 AM",
        scene: "Time to build the refund flow. It touches three connected systems, the written notes are two years out of date, and nobody on your team wrote any of it.",
        stat: { label: "Reading old code", tone: "bad" },
        choices: [
          { text: "Read all three systems top to bottom. ~3 hours, but you'll understand it.", mins: 180, shows: "++careful +digs", sets: { readDeep: true }, next: "s3_context" },
          { text: "Read only the functions your code will call. Fix the rest if it breaks.", mins: 45, shows: "-careful +flexible", sets: { readTargeted: true }, next: "s3_context" },
          { text: "Skim function names, guess what they do, write your code, run it.", mins: 15, shows: "--careful -safe", mark: { id: "guessedCode", note: "you guessed at code you never read, and it silently returned wrong refund amounts" }, next: "s3_burned" }
        ] },
      s2_headsdown: { time: "10:00 AM",
        scene: "You missed the team meeting, half-focused on yesterday's bug. Your manager messaged twice. You still have to build the refund flow across three systems with two-year-old notes.",
        stat: { label: "Behind before you started", tone: "bad" },
        choices: [
          { text: "Message your manager: 'Missed the meeting — here's where I am and what I'll finish today.'", mins: 10, shows: "+honest +together", sets: { toldManager: true }, next: "s3_context" },
          { text: "Head down. Catch up on what you missed by reading the code carefully.", mins: 60, shows: "+careful -together", mark: { id: "silentCatchup", note: "you skipped the meeting and said nothing to your manager about it" }, next: "s3_context" },
          { text: "Skim function names, guess what they do, write your code, run it.", mins: 15, shows: "--careful -safe", mark: { id: "guessedCode", note: "you guessed at code you never read, and it silently returned wrong refund amounts" }, next: "s3_burned" }
        ] },
      s3_context: { time: "11:30 AM",
        scene: "While reading old code, you spot a real bug you didn't cause — rare, silent, nobody's complained. Fixing it properly is half a day.",
        stat: { label: "Not your bug", tone: "neutral" },
        choices: [
          { text: "Fix it now while you have context. Half a day, but it's gone.", mins: 240, shows: "+driven +digs", mark: { id: "fixedStrayBug", note: "you gave half a day to a silent bug that wasn't yours, while your own feature slipped" }, next: "s4" },
          { text: "File a detailed bug report for that team. Keep moving on your feature.", mins: 20, shows: "+careful +together", sets: { filedBug: true }, next: "s4" },
          { text: "Post in the team channel: 'Anyone care about this?'", mins: 5, shows: "-driven -leads", mark: { id: "shruggedBug", note: "you tossed a real bug into a channel as a shrug and moved on" }, next: "s4" }
        ] },
      s3_burned: { time: "11:30 AM",
        scene: "You guessed at the function names, and your refund code silently returns wrong amounts for partial orders. You only caught it because a test balance looked odd. Two hours gone.",
        stat: { label: "Guess bit you", tone: "bad" },
        choices: [
          { text: "Stop. Go back and actually read the code you called into. 45 min.", mins: 45, shows: "+careful +digs", sets: { recoveredRead: true }, next: "s4" },
          { text: "Patch the one case you saw, keep moving.", mins: 15, shows: "-careful -digs", mark: { id: "patchedBlind", note: "you patched the one refund bug you caught and left the rest of your guess in the code" }, next: "s4" },
          { text: "Message the team channel: 'Anyone remember how partial refunds are shaped?'", mins: 5, shows: "+together", sets: { askedTeam: true }, next: "s4" }
        ] },
      s4: { time: "1:00 PM",
        scene: "Your feature works on your laptop. You push it to the shared test environment and get a blank white page. No error anywhere. Same code, different place.",
        stat: { label: "Ghost bug", tone: "bad" },
        choices: [
          { text: "Read the final file the browser actually loads. Slow, but you'll find it.", mins: 60, shows: "++digs +careful", sets: { debugRead: true }, next: "s5" },
          { text: "Undo your last three changes one at a time to isolate what broke it.", mins: 40, shows: "++careful +digs", sets: { debugBisect: true }, next: "s5" },
          { text: "Blame the setup. Restart it, tag the systems team.", mins: 15, shows: "--digs", mark: { id: "blamedSetup", note: "you blamed the environment and tagged another team for a bug that turned out to be yours" }, next: "s5" }
        ] },
      s5: { time: "2:15 PM",
        scene: "Found it — code you upgraded last week quietly changed how it works. Four-line fix. It works. Nobody will ever know you lost 90 minutes to this. This is most of the job.",
        stat: { label: "Quiet fix", tone: "good" },
        choices: [
          { text: "Spend an hour writing tests so this can't happen silently again.", mins: 60, shows: "++careful +driven", sets: { testedEarly: true }, next: "s6" },
          { text: "Move on to the next thing. Tests can happen later.", mins: 0, shows: "-careful", mark: { id: "skippedTests", note: "you left the silent fix with no test guarding it" }, next: "s6" },
          { text: "Write a short note for the team so nobody else loses 90 minutes to this.", mins: 15, shows: "+together +careful", sets: { wroteNote: true }, next: "s6" }
        ] },
      s6: { time: "3:30 PM",
        scene: "Design messages: 'quick, three small visual tweaks to checkout.' Same minute, your product manager: 'also let's add guest checkout for the campaign.' That second one is a two-week feature, not a quick ask.",
        stat: { label: "Two asks at once", tone: "bad" },
        choices: [
          { text: "Reply to both now: visuals this afternoon, guest checkout planned separately.", mins: 15, shows: "+leads +business", sets: { scopedAsks: true }, next: "s7" },
          { text: "Take an hour to work out what's realistic before replying to either.", mins: 60, shows: "+careful +safe", sets: { pausedToScope: true }, next: "s7" },
          { text: "'Yes to all, I'll figure it out.' Squeeze both in tonight.", mins: 10, shows: "+driven -leads -careful", mark: { id: "overPromised", note: "you said yes to a two-week feature as if it were a quick afternoon ask" }, next: "s7" }
        ] },
      s7: { time: "4:45 PM",
        scene: "Your intern is stuck on yesterday's task — a typo she can't see. Helping properly costs 15 minutes. Pointing at it costs 30 seconds.",
        stat: { label: "Interruption", tone: "neutral" },
        choices: [
          { text: "Sit with her 15 min, ask questions until she spots it herself.", mins: 15, shows: "++warm +together", sets: { taughtIntern: true }, next: "s8" },
          { text: "Point at the line: 'Look here.' Back to work in 30 seconds.", mins: 2, shows: "-warm", mark: { id: "pointedOnly", note: "you pointed your intern at the fix instead of teaching her to find it" }, next: "s8" },
          { text: "'Give me 30 min to finish this, then I'll come to you.'", mins: 40, shows: "+together", sets: { deferredIntern: true }, next: "s8" }
        ] },
      s8: { time: "5:45 PM",
        scene: "Your code passes all local tests. The testing team has left and won't check it till tomorrow. You're on emergency duty from 8 PM.",
        stat: { label: "Ship or wait", tone: "neutral" },
        choices: [
          { text: "Push to the test system now. It's ready when the testers open their laptops.", mins: 15, shows: "+careful +driven", sets: { shippedReady: true }, next: "s9" },
          { text: "Wait until tomorrow morning. Fresh eyes if anything breaks.", mins: 0, shows: "++safe +careful", sets: { waited: true }, next: "s9" },
          { text: "Push it live behind a hidden switch. Faster feedback, higher risk.", mins: 25, shows: "-safe +business", mark: { id: "riskyFlag", note: "you pushed untested payments code live behind a hidden switch to get feedback faster" }, next: "s9" }
        ] },
      s9: { time: "7:30 PM",
        scene: "The office is emptying. Your feature works, but 'works' and 'works well' aren't the same — there are no automated tests yet. Nobody's asking you to stay.",
        stat: { label: "Invest or leave", tone: "neutral" },
        choices: [
          { text: "Stay 90 more minutes to write proper tests. Saves someone a bad day next month.", mins: 90, shows: "++driven +careful", sets: { stayedForTests: true } },
          { text: "Head home. If it breaks, deal with it then.", mins: 0, shows: "--driven -careful", mark: { id: "leftUntested", note: "you went home with no automated tests on a live payments feature" } },
          { text: "Push what you have, point out the risky parts to the testers.", mins: 20, shows: "+honest +together", sets: { flaggedRisk: true } }
        ],
        next: (flags) => flags.taughtIntern ? "s10_supported" : "s10_solo" },
      s10_solo: { time: "10:20 PM",
        scene: "At home. Your pager goes off — a different service is failing on 8% of requests. Not your code, but you're on emergency duty for the whole team tonight. 15 minutes before it reaches your manager.",
        stat: { label: "Real page · solo", tone: "bad" },
        choices: [
          { text: "Acknowledge it, follow that team's emergency guide. ~20 min if it's known.", mins: 20, shows: "+driven +careful", sets: { handledPage: true }, next: "s11" },
          { text: "Acknowledge it, ask that team's emergency contact: 'Is this yours or should I take it?'", mins: 15, shows: "+together", sets: { checkedOwner: true }, next: "s11" },
          { text: "Wait 10 minutes, see if it clears on its own.", mins: 10, shows: "-driven -careful", mark: { id: "ignoredPage", note: "you waited to see if a live incident would clear on its own while you were on call" }, next: "s11" }
        ] },
      s10_supported: { time: "10:20 PM",
        scene: "At home. Your pager goes off — a different service is failing on 8% of requests. Your intern messages: 'Saw the alert, I can pull records while you dig in — need me to?' That 15 minutes earlier paid you back.",
        stat: { label: "Real page · not alone", tone: "neutral" },
        choices: [
          { text: "'Yes — pull the last hour of logs, I'll take it and follow the guide.'", mins: 25, shows: "+together +driven", sets: { handledPage: true, leanedOnIntern: true }, next: "s11" },
          { text: "'Thanks — get some sleep, I've got it.'", mins: 35, shows: "+warm -together", sets: { soloedPage: true }, next: "s11" },
          { text: "'Message the service owner too — is this ours or theirs?' Split the work.", mins: 15, shows: "+together", sets: { checkedOwner: true }, next: "s11" }
        ] },
      s11: { time: "11:15 PM",
        scene: "It's a problem in someone else's code, not fixable from your side. You update the team channel and try to sleep. Instead you're wired, and Slack has 14 new messages.",
        stat: { label: "Wired at 11", tone: "neutral" },
        choices: [
          { text: "Close Slack. Deal with it tomorrow — they'll message you if it's urgent.", mins: 0, shows: "-driven +calm", sets: { setBoundary: true }, next: "s12" },
          { text: "Quick pass: help anyone who's stuck, snooze the rest. Then sleep.", mins: 15, shows: "+warm +driven", sets: { helpedThenSlept: true }, next: "s12" },
          { text: "Read all 14, reply to none. Catch up tomorrow.", mins: 20, shows: "-together", mark: { id: "doomscrolled", note: "you read 14 messages at midnight, replied to none, and slept worse for it" }, next: "s12" }
        ] },
      s12: { time: "9:00 AM (Thu)",
        scene: (ctx) => {
          // Did it ship on something solid, or on a prayer?
          const safe = ctx.has("testedEarly") || ctx.has("stayedForTests");
          const unsafe = ctx.has("skippedTests") || ctx.has("leftUntested") || ctx.has("riskyFlag");
          const open = safe
            ? "The testers open your feature to green checks — the tests you wrote already caught the two rare cases they went looking for. "
            : unsafe
              ? "The testers found two rare bugs overnight on a feature with nothing guarding it. One's real. You fix it before the meeting, knowing a test would have caught it in seconds. "
              : "The testers found two rare bugs overnight — one real, one false alarm. You fix the real one before the meeting. ";

          // What you left behind you all day — the invisible team ledger.
          const team = [];
          if (ctx.has("unblockedTeam")) team.push("three teammates you cleared before your own work");
          if (ctx.has("blamedSetup")) team.push("a systems team you pinged for a bug that was yours");
          if (ctx.has("taughtIntern")) team.push("an intern who had your back at 10 PM because you had hers at 5");
          else if (ctx.has("pointedOnly")) team.push("an intern you pointed at the answer instead of teaching");
          if (ctx.has("fixedStrayBug")) team.push("half a day you gave to a bug nobody would have known was yours to fix");
          else if (ctx.has("filedBug")) team.push("a clean report left for the team that owns it");
          else if (ctx.has("shruggedBug")) team.push("a real bug you shrugged into a channel");
          if (ctx.has("overPromised")) team.push("a two-week feature you said yes to as if it were an afternoon");
          if (ctx.has("doomscrolled")) team.push("14 open messages you'll answer today");

          const mid = team.length ? `Behind it: ${oxford(team)}. ` : "";
          const close = "Someone says 'nice work' about yesterday's fix. Nobody claps. A thing that didn't exist yesterday now quietly works for 2 million people, and only you know it took 15 hours.";
          return open + mid + close;
        },
        stat: (ctx) => {
          const safe = ctx.has("testedEarly") || ctx.has("stayedForTests");
          const unsafe = ctx.has("skippedTests") || ctx.has("leftUntested") || ctx.has("riskyFlag");
          return safe
            ? { label: "Shipped clean", tone: "good" }
            : unsafe
              ? { label: "Shipped on a prayer", tone: "bad" }
              : { label: "Shipped", tone: "neutral" };
        },
        choices: [] }
    }
  },
  doctor: {
    intro: "You're a first-year doctor at a busy public hospital in Boston. Today: a 24-hour shift. You go home tomorrow morning — if nothing goes badly wrong.",
    start: "s1",
    scenes: {
      s1: { time: "6:45 AM",
        scene: "You reach the hospital. At 7 you walk the ward with the senior doctor, bed to bed. You've read 8 files. One — a 45-year-old man with kidney failure and confusing lab numbers — is the kind of case she uses to see who's paying attention.",
        stat: { label: "You're the intern", tone: "neutral" },
        choices: [
          { text: "Offer to present the hard case.", mins: 30, shows: "+leads +driven", sets: { prepped: true, volunteered: true }, next: "s2_prepped" },
          { text: "Present the easy cases. Let someone else take the hard one.", mins: 12, shows: "-leads -driven", mark: { id: "dodgedHard", note: "you let someone else take the case the senior used to see who was paying attention" }, next: "s2_caught" },
          { text: "Check the lab numbers with the night doctor before 7.", mins: 20, shows: "+careful +together", sets: { prepped: true, checkedLabs: true }, next: "s2_prepped" }
        ] },
      s2_prepped: { time: "7:15 AM",
        scene: "At his bed, the senior doctor asks why the man's potassium jumped overnight. You prepped, so you know two possible reasons. High potassium can stop the heart — she's watching whether you sound rehearsed or thoughtful.",
        stat: { label: "You know the answer", tone: "neutral" },
        choices: [
          { text: "'Two options — his kidneys getting worse, or his blood pressure drug. I'd stop the drug and recheck at noon.'", mins: 5, shows: "+leads +digs", sets: { sharpCall: true }, next: "s3" },
          { text: "'His kidneys are getting worse.' Confident, single answer.", mins: 3, shows: "-careful", mark: { id: "overConfident", note: "you gave one confident answer where the honest answer was two" }, next: "s3" },
          { text: "'Two options — but let me check his overnight fluids before I commit.'", mins: 12, shows: "++careful +safe", sets: { checkedFirst: true }, next: "s3" }
        ] },
      s2_caught: { time: "7:15 AM",
        scene: "At his bed, the senior doctor skips the easy cases and asks YOU why the man's potassium jumped overnight. High potassium can stop the heart. You have three seconds before the silence gets uncomfortable.",
        stat: { label: "Silence is loud", tone: "bad" },
        choices: [
          { text: "'Not sure — could be his kidneys getting worse, or one of his drugs.'", mins: 4, shows: "+honest", sets: { honestUnsure: true }, next: "s3" },
          { text: "Guess confidently: 'It's the blood pressure medication.'", mins: 3, shows: "-honest -careful", odds: 0.25, mark: { id: "bluffed", note: "you bluffed a confident answer on a question you couldn't actually answer" }, next: "s3" },
          { text: "'I don't know — I'll dig in and update you in 10 minutes.'", mins: 15, shows: "++honest +digs", sets: { ownedGap: true }, next: "s3" }
        ] },
      s3: { time: "9:00 AM",
        scene: "You have to explain a cancer treatment to a scared 60-year-old man and his wife. They speak little English, and the medical words don't translate. They nod, but clearly don't understand.",
        stat: { label: "They need to understand", tone: "neutral" },
        choices: [
          { text: "Draw it on paper. Sit with them 20 minutes. Miss your next patient.", mins: 20, shows: "++warm +original", sets: { satWithThem: true }, next: "s4" },
          { text: "Hand them a printed pamphlet, ask them to bring family who speaks English.", mins: 5, shows: "--warm", odds: 0.25, mark: { id: "handedPamphlet", note: "you handed a scared couple a pamphlet in a language they couldn't read" }, next: "s4" },
          { text: "Find a nurse who speaks their language, sit with them together.", mins: 25, shows: "++together +warm", odds: 3, sets: { foundTranslator: true }, next: "s4" }
        ] },
      s4: { time: "11:30 AM",
        scene: "The senior hands you 4 new patients to examine before lunch. One is an 82-year-old woman, barely conscious, on 9 drugs from 3 different doctors. Untangling those alone takes an hour.",
        stat: { label: "4 patients, 1 hard one", tone: "bad" },
        choices: [
          { text: "Do the hardest one first, while you're still fresh.", mins: 40, shows: "+driven", sets: { hardestFirst: true }, next: "s5" },
          { text: "Do the three quick ones first, save the hard one for last.", mins: 35, shows: "-driven", sets: { quickFirst: true }, next: "s5" },
          { text: "Send her son to fetch her actual medicine packets while you start on her.", mins: 25, shows: "++careful +together", sets: { gotSource: true }, next: "s5" }
        ] },
      s5: { time: "12:45 PM",
        scene: "You've missed lunch. A nurse calls you: a patient's blood pressure is crashing fast. You're the closest doctor. Could be infection, bleeding, or a drug reaction.",
        stat: { label: "Crashing fast", tone: "bad" },
        choices: [
          { text: "Sprint over. Check she's breathing and her pulse first.", mins: 25, shows: "+calm +leads", sets: { sprinted: true }, next: "s6" },
          { text: "Ask the nurse to start a drip while you finish your paperwork.", mins: 30, shows: "-warm -driven", odds: 0.25, mark: { id: "stayedSeated", note: "you sent a nurse ahead to a crashing patient while you finished paperwork" }, next: "s6" },
          { text: "Call your senior for advice on the phone as you walk over.", mins: 20, shows: "+together +safe", sets: { calledSenior: true }, next: "s6" }
        ] },
      s6: { time: "1:15 PM",
        scene: "The patient is settling. You notice she was given a drug this morning that her chart said to pause. Someone missed the note — and so did you, this morning.",
        stat: { label: "System failure, and yours", tone: "neutral" },
        choices: [
          { text: "Write down exactly what happened, tell your senior, flag the shift change.", mins: 20, shows: "++honest +careful", sets: { ownedMiss: true }, next: "s7_owned" },
          { text: "Fix the patient, quietly mention it to the nurse, leave it there.", mins: 6, shows: "-honest", mark: { id: "buriedMiss", note: "you fixed the drug error and let it quietly disappear instead of reporting it" }, next: "s7_quiet" },
          { text: "Blame the previous shift in your notes. Protect yourself.", mins: 10, shows: "--honest", odds: 0.25, mark: { id: "blamedShift", note: "you pointed the finger at the night shift in writing for a miss that was partly yours" }, next: "s7_blamed" }
        ] },
      s7_owned: { time: "3:30 PM",
        scene: "Your senior has already read your report. 'Good — that's the kind of resident I can trust with more.' She wants to hear how you're thinking about the miss.",
        stat: { label: "You owned it", tone: "good" },
        choices: [
          { text: "Explain your reasoning honestly and calmly.", mins: 12, shows: "+honest +calm", sets: { explainedWell: true }, next: "s8" },
          { text: "Apologize deeply. Don't defend the call.", mins: 8, shows: "-leads", sets: { overApologized: true }, next: "s8" },
          { text: "Say the shift-change process needs fixing, not just you.", mins: 15, shows: "+leads +digs", sets: { flaggedProcess: true }, next: "s8" }
        ] },
      s7_quiet: { time: "3:30 PM",
        scene: "Your senior stops by, arms crossed but not angry: 'Let's talk about this morning.' She's watching how you explain your own decisions, not just what you did.",
        stat: { label: "Uncomfortable talk", tone: "neutral" },
        choices: [
          { text: "Explain your reasoning honestly and calmly.", mins: 12, shows: "+honest +calm", sets: { explainedWell: true }, next: "s8" },
          { text: "Apologize deeply. Don't defend the call.", mins: 8, shows: "-leads", sets: { overApologized: true }, next: "s8" },
          { text: "Point out you were actually right in the end.", mins: 15, shows: "-honest +leads", mark: { id: "defensiveWin", note: "you told your senior you were right in the end instead of sitting with the miss" }, next: "s8" }
        ] },
      s7_blamed: { time: "3:30 PM",
        scene: "Your senior stops by, and this time she IS annoyed. She's read your notes. 'You pointed the finger at the night shift. Let's talk about that.'",
        stat: { label: "Now it's harder", tone: "bad" },
        choices: [
          { text: "Own it: 'You're right — I saw the note and missed it too.'", mins: 10, shows: "++honest +calm", sets: { walkedBackBlame: true }, next: "s8" },
          { text: "Defend it. The night shift is where it started.", mins: 8, shows: "-honest -calm", odds: 0.25, mark: { id: "doubledDown", note: "you defended blaming the night shift to your senior's face" }, next: "s8" },
          { text: "Apologize, ask to rewrite the entry with your name on the miss.", mins: 20, shows: "+honest -leads +careful", sets: { rewroteOwned: true }, next: "s8" }
        ] },
      s8: { time: "5:00 PM",
        scene: "You have 15 minutes to eat and finish notes. Your senior mentions casually: 'The department needs help on a research project — thought of you.' A real opportunity. Also more work, and you already sleep 5 hours a night.",
        stat: { label: "Career opportunity", tone: "neutral" },
        choices: [
          { text: "'Yes — I'd love to. Can we talk about how much work this weekend?'", mins: 8, shows: "++driven +digs", sets: { tookResearch: true }, next: "s9" },
          { text: "'Interested — can I take a week to think about it?'", mins: 5, shows: "+safe", sets: { deferredResearch: true }, next: "s9" },
          { text: "'Thank you, but I'm too stretched right now. Can I revisit in 3 months?'", mins: 5, shows: "-driven +safe", sets: { declinedResearch: true }, next: "s9" }
        ] },
      s9: { time: "7:00 PM",
        scene: "12 hours in. A family arrives — their father died at another hospital this morning and they want you to explain the death report. You're the only doctor free. Not really your job. They're shattered.",
        stat: { label: "Grieving family", tone: "neutral" },
        choices: [
          { text: "Sit with them, read the report properly, explain it gently.", mins: 25, shows: "++warm +careful", sets: { satWithGrief: true }, next: "s10" },
          { text: "Explain you can't officially weigh in, but stay with them 5 minutes.", mins: 6, shows: "+warm +safe", sets: { stayedBriefly: true }, next: "s10" },
          { text: "Give a quick guess based on what they show you.", mins: 4, shows: "--careful", odds: 0.25, mark: { id: "guessedDeath", note: "you gave a grieving family a quick guess about why their father died" }, next: "s10" }
        ] },
      s10: { time: "10:15 PM",
        scene: "A 34-year-old with severe asthma is brought in gasping, oxygen dangerously low. Treatment is ready — but his family is loud, panicked, and arguing next to the bed.",
        stat: { label: "Chaos at the bedside", tone: "bad" },
        choices: [
          { text: "Firmly but politely ask the family to step outside for 10 minutes.", mins: 8, shows: "+leads +calm", sets: { clearedRoom: true }, next: "s11" },
          { text: "Ignore the family. Focus on the patient.", mins: 2, shows: "-warm +calm", sets: { tunedOutChaos: true }, next: "s11" },
          { text: "Have the nurse manage the family while you work.", mins: 5, shows: "+together", sets: { delegatedFamily: true }, next: "s11" }
        ] },
      s11: { time: "12:40 AM",
        scene: "Patient stable. You've eaten once in 18 hours. You lie down for 30 minutes. Your phone rings 12 minutes in — a new patient, possible dengue.",
        stat: { label: "12 minutes of sleep", tone: "bad" },
        choices: [
          { text: "Get up, go see the patient properly.", mins: 40, shows: "++driven +warm", sets: { gotUp: true }, next: "s12" },
          { text: "Ask the nurse to start standard tests. Come see in 30 minutes.", mins: 35, shows: "+together -driven", sets: { delegatedTests: true }, next: "s12" },
          { text: "Ask them to hold the patient until you're up in 20 more minutes.", mins: 25, shows: "--driven", mark: { id: "delayedPatient", note: "you asked a nurse to hold a possible-dengue patient while you got 20 more minutes of sleep" }, next: "s12" }
        ] },
      s12: { time: "3:00 AM",
        scene: (ctx) => {
          const carried = [];
          // honesty about the drug-error miss
          if (ctx.has("blamedShift") && !ctx.has("walkedBackBlame") && !ctx.has("rewroteOwned"))
            carried.push("a miss you tried to pin on the night shift");
          else if (ctx.has("ownedMiss") || ctx.has("rewroteOwned") || ctx.has("walkedBackBlame"))
            carried.push("a drug error you put your own name against");
          else if (ctx.has("buriedMiss"))
            carried.push("a drug error you let quietly disappear");
          if (ctx.has("doubledDown") || ctx.has("defensiveWin"))
            carried.push("a senior who watched you argue instead of own it");
          else if (ctx.has("flaggedProcess"))
            carried.push("a broken shift-change process you named out loud");
          // readiness at 7 AM
          if (ctx.has("bluffed") || ctx.has("overConfident"))
            carried.push("a confident answer you couldn't actually back");
          else if (ctx.has("sharpCall") || ctx.has("ownedGap") || ctx.has("honestUnsure") || ctx.has("checkedFirst"))
            carried.push("a hard question you met honestly before 7:15");
          else if (ctx.has("dodgedHard"))
            carried.push("a case you ducked and got asked anyway");
          // humanity — the cancer couple
          if (ctx.has("handedPamphlet"))
            carried.push("a frightened couple you handed a pamphlet");
          else if (ctx.has("foundTranslator") || ctx.has("satWithThem"))
            carried.push("a diagnosis you made sure landed in a language they understood");
          // the grieving family
          if (ctx.has("guessedDeath"))
            carried.push("a grieving family you gave a guess");
          else if (ctx.has("satWithGrief") || ctx.has("stayedBriefly"))
            carried.push("a grieving family you sat with that wasn't your job");
          // patient safety under exhaustion
          if (ctx.has("stayedSeated"))
            carried.push("a crashing patient you reached a beat too late");
          if (ctx.has("delayedPatient"))
            carried.push("a dengue call you held for 20 minutes of sleep");

          const open = "You helped deliver a baby at 1:40 AM — your first this month. Too tired to feel proud.";
          const mid = carried.length ? ` Somewhere in the last 21 hours: ${oxford(carried)}.` : "";
          const close = " Rounds start in 4 hours. This is Tuesday. There are twelve more shifts like this ahead, and residency is three years long.";
          return open + mid + close;
        },
        stat: (ctx) => {
          const debts = [
            ctx.has("blamedShift") && !ctx.has("walkedBackBlame") && !ctx.has("rewroteOwned"),
            ctx.has("buriedMiss"),
            ctx.has("bluffed") || ctx.has("overConfident"),
            ctx.has("handedPamphlet"),
            ctx.has("guessedDeath"),
            ctx.has("stayedSeated"),
            ctx.has("delayedPatient"),
            ctx.has("doubledDown") || ctx.has("defensiveWin")
          ].filter(Boolean).length;
          return debts >= 3
            ? { label: "A day that cost someone", tone: "bad" }
            : debts === 0
              ? { label: "A day you did right by", tone: "good" }
              : { label: "First 21 hours done", tone: "neutral" };
        },
        choices: [] }
    }
  },
  founder: {
    intro: "You're the CEO of a 3-person startup in San Francisco building a productivity app for students. You've raised $500K, with 8 months of money left. Today is a normal chaotic Wednesday.",
    start: "f1",
    scenes: {
      // ONE DAY, THREE RUNNING THREADS. Maya (the angry user), Sam (your lead
      // engineer), and your co-founder each come back more than once, and how you
      // left them earlier changes both the words AND the options you get later.
      // Kept short and plain on purpose.
      f1: { time: "8:30 AM",
        scene: "14 Slack messages. Maya, a user with 30K followers, says the app wiped her notes. She wants a refund — and might post about it.",
        stat: { label: "Trouble before coffee", tone: "bad" },
        choices: [
          { text: "Call Maya yourself. It's 20 minutes you don't have.", mins: 20, shows: "+warm +together +leads", sets: { handledDirectly: true }, next: "f2" },
          { text: "Send an apology, a refund, and recovery steps.", mins: 35, shows: "+careful", next: "f2" },
          { text: "Reply from the company account, keep building.", mins: 10, shows: "-warm -together", mark: { id: "wentPublic", note: "you let it go public before you knew what broke" }, next: "f2" }
        ] },
      // THREAD (Maya) continues — framed by how f1 went.
      f2: { time: "9:15 AM",
        scene: (ctx) => ctx.has("handledDirectly")
          ? "The call worked — Maya's holding off. And you learn the truth: her notes aren't gone. A sync bug your own team shipped is hiding them."
          : ctx.has("wentPublic")
            ? "Maya posted. 40 replies already. Then you find the truth: her notes aren't gone — a sync bug your team shipped is hiding them."
            : "Maya goes quiet, for now. You dig in: her notes aren't gone. A sync bug your team shipped is hiding them.",
        stat: { label: "The bug was yours", tone: "bad" },
        choices: [
          { text: "Tell Maya it was our bug. Walk her through the fix.", mins: 40, shows: "++honest +warm", sets: { toldMaya: true }, next: "f3" },
          { text: "Just fix it. No need to get into whose fault it was.", mins: 20, shows: "-honest", mark: { id: "hidBug", note: "you never told Maya the bug was yours" }, next: "f3" },
          { text: "Get her notes back now. Do the real fix tomorrow.", mins: 15, shows: "+flexible +business", sets: { quickRestore: true }, next: "f3" }
        ] },
      // THREAD (co-founder) begins.
      f3: { time: "10:30 AM",
        scene: "Your co-founder messages: 'Let's add AI to everything. Investors will love it.' You've spent 4 months on the current plan.",
        stat: { label: "Pivot pressure", tone: "neutral" },
        choices: [
          { text: "Block 30 minutes. Pressure-test it with data.", mins: 40, shows: "+careful +digs", sets: { pressureTested: true }, next: "f4" },
          { text: "Trust the 4 months of data. Finish the plan.", mins: 5, shows: "-flexible +leads", sets: { heldPlan: true }, next: "f4" },
          { text: "Green-light it. If investors want AI, move fast.", mins: 20, shows: "+business +flexible -careful", mark: { id: "greenlitAI", note: "you greenlit AI on a whim this morning" }, next: "f4" }
        ] },
      // THREAD (users) begins.
      f4: { time: "11:30 AM",
        scene: "You check the numbers. More sign-ups. But fewer people come back after a week — 22%, down from 27%.",
        stat: { label: "Fewer users returning", tone: "bad" },
        choices: [
          { text: "Book 5 user calls tomorrow. It costs your deck day.", mins: 35, shows: "++digs +together", sets: { bookedCalls: true }, next: "f5" },
          { text: "Ship a welcome-screen fix. You're guessing at the cause.", mins: 90, shows: "-digs -safe", sets: { guessedFix: true }, next: "f5" },
          { text: "Ride the sign-up growth. Revisit after the raise.", mins: 2, shows: "+business -digs", mark: { id: "ignoredRetention", note: "you waved off the drop in returning users" }, next: "f5" }
        ] },
      // THREAD (investor) begins.
      f5: { time: "12:30 PM",
        scene: "An investor you've chased for months writes: 'Free Thursday? Let's talk about a bigger raise.' You're not ready.",
        stat: { label: "Rare chance", tone: "neutral" },
        choices: [
          { text: "Say yes. Be honest Thursday about where you are.", mins: 8, shows: "+honest +business +leads", sets: { investorThursday: true }, next: "f6" },
          { text: "Say yes. Spend the week buffing the numbers first.", mins: 20, shows: "+business -honest", sets: { investorThursday: true }, mark: { id: "paddedNumbers", note: "you spent days dressing up the numbers for Thursday" }, next: "f6" },
          { text: "Push to next month. Risk the second no.", mins: 8, shows: "+safe -business", sets: { deferredInvestor: true }, next: "f6" }
        ] },
      // THREAD (users) BITES: if you ignored the drop, Sam names it as he quits.
      // And a "make it right" option only exists because you skipped it.
      f6: { time: "2:00 PM",
        scene: (ctx) => ctx.has("ignoredRetention")
          ? "Sam, your lead engineer, closes the door. 'Google offered me 3x. And that drop you waved off this morning? I flagged it weeks ago. I'm done building on stuff we pretend is fine.'"
          : "Sam, your lead engineer, closes the door. 'Google offered me 3x, plus stock. I want to stay — but I have to think.' He's why the product works.",
        stat: (ctx) => ctx.has("ignoredRetention")
          ? { label: "This one's on you", tone: "bad" }
          : { label: "You can't outpay Google", tone: "bad" },
        choices: [
          { when: (ctx) => ctx.has("ignoredRetention"),
            text: "'You were right. Give me an hour — I'll fix what I skipped.'", mins: 60, shows: "++honest +warm", mark: { id: "madeAmends", note: "you owned the retention miss and won Sam back" }, next: "f7" },
          { text: "Offer more equity, a title, and a real conversation.", mins: 30, shows: "+business +leads +warm", sets: { foughtForSam: true }, next: "f7" },
          { text: "Wish him well. You can't outpay Google.", mins: 15, shows: "-business -leads", mark: { id: "lostEngineer", note: "you let Sam walk to Google" }, next: "f7" }
        ] },
      // THREAD (co-founder) BITES: the AI you greenlit is now a demo demanding a
      // real answer. If you greenlit it, backing out now is a visible flip-flop.
      f7: { time: "3:30 PM",
        scene: (ctx) => ctx.has("greenlitAI")
          ? "Your co-founder drops a demo on your desk — the AI feature you greenlit this morning. Half-working. 'You said yes. Are we doing this, or not?'"
          : ctx.has("lostEngineer")
            ? "Your co-founder shows a demo they built alone last night. Half-working. With Sam leaving, they ask: who finishes it?"
            : "Your co-founder shows a demo they built in secret — a note summarizer. Half-working. They want a yes or no.",
        stat: (ctx) => ctx.has("greenlitAI")
          ? { label: "The bet you made", tone: "bad" }
          : { label: "Surprise demo", tone: "neutral" },
        choices: [
          { text: "Test it 4 weeks. Let users decide.", mins: 25, shows: "+careful +digs", sets: { testingAI: true }, next: "f8" },
          { when: (ctx) => ctx.has("greenlitAI"),
            text: "Kill it now. You've changed your mind.", mins: 5, shows: "+leads +flexible", mark: { id: "flipFlopped", note: "you greenlit AI, then killed it hours later" }, next: "f8" },
          { when: (ctx) => !ctx.has("greenlitAI"),
            text: "Pass. It pulls focus from the plan.", mins: 5, shows: "+leads", next: "f8" },
          { text: "Go all in. Bet the company on AI.", mins: 40, shows: "--safe +business", mark: { id: "betOnAI", note: "you bet the company on a half-built AI demo" }, next: "f8" }
        ] },
      // THREAD (Maya) RETURNS — but only in the form you actually caused. Called
      // her and she becomes a public fan; went public and the morning thread has
      // legs; kept it quiet and there's no tweet at all, just a review. No public
      // moment is invented from nothing.
      f8: { time: "5:00 PM",
        scene: (ctx) => {
          const publicMaya = ctx.has("handledDirectly") || ctx.has("wentPublic");
          if (!publicMaya)
            return "No public blow-up today. But a new app-store review is climbing: 'Loved it — then it lost my notes.'";
          const base = ctx.has("handledDirectly")
            ? "Maya posts, unprompted: 'This founder actually called me and sorted it.' 400 likes and climbing."
            : "Your morning reply to Maya is getting quoted around — 400 people watching how this lands.";
          return (ctx.has("hidBug") && !ctx.has("cameClean"))
            ? base + " You're the only one who knows you never said the bug was yours. A reply asks: 'so what caused it?'"
            : base;
        },
        stat: (ctx) => {
          const publicMaya = ctx.has("handledDirectly") || ctx.has("wentPublic");
          if (!publicMaya) return { label: "A quieter cost", tone: "neutral" };
          return (ctx.has("hidBug") && !ctx.has("cameClean"))
            ? { label: "Public, with a catch", tone: "bad" }
            : { label: "Eyes on you", tone: "good" };
        },
        choices: (ctx) => {
          const publicMaya = ctx.has("handledDirectly") || ctx.has("wentPublic");
          if (!publicMaya) {
            // No viral moment — the bug's public cost is a lone review instead.
            return [
              { text: "Reply to the review. Offer to make it right.", mins: 20, shows: "+warm", next: "f9" },
              { text: "Ship the fix first, reply once it's live.", mins: 30, shows: "+careful +driven", next: "f9" },
              { text: "Leave it. One review won't move things.", mins: 2, shows: "-warm", next: "f9" }
            ];
          }
          const arr = [{ text: "Reply openly — thank her, name the fix.", mins: 20, shows: "+honest +warm", next: "f9" }];
          if (ctx.has("hidBug"))
            arr.push({ text: "Come clean — say the bug was yours.", mins: 25, shows: "++honest", mark: { id: "cameClean", note: "you owned the bug in public in the end" }, next: "f9" });
          else
            arr.push({ text: "Screenshot it for the investor deck.", mins: 5, shows: "+business -honest", odds: 0.25, next: "f9" });
          arr.push({ text: "Stay focused. Let it ride.", mins: 2, shows: "-honest -warm", next: "f9" });
          return arr;
        } },
      // THREAD (users) continues — the real reason people leave.
      f9: { time: "6:30 PM",
        scene: "Two user calls, same story: 'I love it for a week, then I forget it.' It's a habit problem, not a feature problem.",
        stat: { label: "You learned something", tone: "good" },
        choices: [
          { text: "Write it up tonight. Send it to your co-founder.", mins: 45, shows: "+driven +together", sets: { sharedInsight: true }, next: "f10" },
          { text: "Sit on it. Two calls isn't enough.", mins: 2, shows: "+safe -leads", sets: { satOnInsight: true }, next: "f10" },
          { text: "Just add reminder pings next release.", mins: 30, shows: "-digs", mark: { id: "bandaidFix", note: "you slapped reminder pings onto a habit problem instead of solving why people leave" }, next: "f10" }
        ] },
      // THREAD (co-founder) continues — the money question you dodged all day.
      f10: { time: "8:00 PM",
        scene: "Your co-founder finds you: 'What if we can't raise?' You've dodged this all day.",
        stat: { label: "The question you avoided", tone: "bad" },
        choices: [
          { text: "Open the numbers. Be honest with them.", mins: 40, shows: "++honest +together", sets: { facedMoney: true }, next: "f11" },
          { text: "'We'll raise. Don't spiral — focus on the product.'", mins: 10, shows: "-honest", mark: { id: "dismissedCofounder", note: "you brushed off your co-founder instead of facing it" }, next: "f11" },
          { text: "Cut costs tonight. Chase revenue over growth.", mins: 60, shows: "+leads +business", sets: { cutCosts: true }, next: "f11" }
        ] },
      // THREADS (investor + users + co-founder) CONVERGE. If you brushed off your
      // co-founder, she's in the room now. If you ignored the drop, this is the
      // second time you'd look away.
      f11: { time: "10:00 PM",
        scene: (ctx) => ctx.has("dismissedCofounder")
          ? "You draft the investor update. Your co-founder is still up, watching. 'You told me not to worry. So — do we tell them the truth?'"
          : ctx.has("ignoredRetention")
            ? "You draft the investor update. That drop you waved off this morning is still there. Say it — or look away again?"
            : "You draft the investor update. Do you say the retention drop out loud, or bury it?",
        stat: (ctx) => (ctx.has("ignoredRetention") || ctx.has("dismissedCofounder"))
          ? { label: "Honesty test, again", tone: "bad" }
          : { label: "Honesty test", tone: "neutral" },
        choices: [
          { text: "Lead with the drop, then your fix.", mins: 30, shows: "++honest +leads", next: "f12" },
          { text: "Fold it into the growth story.", mins: 20, shows: "-honest +business", mark: { id: "hidFromInvestors", note: "you buried the drop in the investor update" }, next: "f12" },
          { text: "Leave it out this month.", mins: 5, shows: "--honest", odds: 0.25, mark: { id: "hidFromInvestors", note: "you left the drop out of the update entirely" }, next: "f12" }
        ] },
      // The day, read back to you. Every thread you left open — or made right —
      // gets named. Recovery (came clean, made amends) rewrites the guilt.
      f12: { time: "11:45 PM",
        scene: (ctx) => {
          const bugHidden = ctx.has("hidBug") && !ctx.has("cameClean");
          const dropHidden = ctx.has("hidFromInvestors") || (ctx.has("ignoredRetention") && !ctx.has("madeAmends"));
          const threads = [];
          // engineer
          if (ctx.has("lostEngineer")) threads.push("Sam already gone to Google");
          else if (ctx.has("madeAmends")) threads.push("Sam staying because you finally listened");
          else threads.push("Sam staying for now");
          // bug / Maya
          if (ctx.has("cameClean")) threads.push("a bug you owned up to in the end");
          else if (ctx.has("toldMaya")) threads.push("a bug you owned to Maya the minute you found it");
          else if (bugHidden) threads.push("a bug you never admitted was yours");
          // AI
          if (ctx.has("betOnAI")) threads.push("the company bet on a half-built AI demo");
          else if (ctx.has("flipFlopped")) threads.push("an AI idea you greenlit then killed");
          else if (ctx.has("greenlitAI")) threads.push("an AI bet you made on a feeling");
          // users — the drop, and what (if anything) you did to understand it
          if (dropHidden) threads.push("a user drop you kept looking away from");
          else if (ctx.has("sharedInsight")) threads.push("the real reason users churn, written up and sent");
          else if (ctx.has("bookedCalls")) threads.push("users you booked calls with to find out why they leave");
          else if (ctx.has("bandaidFix")) threads.push("a churn problem you papered over with reminder pings");
          else if (ctx.has("guessedFix")) threads.push("a retention fix you shipped on a guess");
          else threads.push("users you're finally trying to win back");
          // numbers / co-founder
          if (ctx.has("paddedNumbers")) threads.push("numbers you dressed up for Thursday");
          if (ctx.has("dismissedCofounder")) threads.push("a co-founder you brushed off");
          // investor — only "Thursday" if you actually took the meeting
          threads.push(ctx.has("investorThursday")
            ? "an investor across the table Thursday"
            : "an investor you put off till next month");
          // Maya — only public if you called her or went public; otherwise she's
          // just a refund who quietly moved on.
          if (ctx.has("handledDirectly") || ctx.has("wentPublic"))
            threads.push("Maya, now telling 30K people about you");
          else
            threads.push("Maya, refunded and gone quiet");

          const hid = bugHidden || ctx.has("hidFromInvestors") || ctx.has("paddedNumbers");
          const clean = !hid && !ctx.has("lostEngineer") && !ctx.has("dismissedCofounder") && !ctx.has("betOnAI");
          const close = clean
            ? "You keep going. It's yours — the win, the mess, all of it. And nothing you're carrying tonight is something you hid."
            : hid
              ? "You keep going. It's yours — all of it. Especially the parts you're hoping nobody looks at too closely."
              : "You keep going. It's yours — the win, the mess, all of it.";
          return `You eat dinner at your desk. Money running low, ${oxford(threads)}. ${close}`;
        },
        stat: (ctx) => {
          const bugHidden = ctx.has("hidBug") && !ctx.has("cameClean");
          const debts = [bugHidden, ctx.has("lostEngineer"),
            ctx.has("ignoredRetention") && !ctx.has("madeAmends"),
            ctx.has("hidFromInvestors"), ctx.has("paddedNumbers"),
            ctx.has("dismissedCofounder"), ctx.has("betOnAI")].filter(Boolean).length;
          return debts >= 3
            ? { label: "The bill comes due", tone: "bad" }
            : debts === 0
              ? { label: "A day you'd run again", tone: "good" }
              : { label: "Another 15 hours down", tone: "neutral" };
        },
        choices: [] }
    }
  },
  marketing: {
    intro: "You're Head of Marketing at a growing skincare brand in Los Angeles. Team of 6. Today's job: nail the launch of a new sunscreen, in 12 days. Also today: everything else.",
    start: "s1",
    scenes: {
      s1: { time: "9:00 AM",
        scene: "Your ad agency sent the sunscreen launch concept. It's moody, black-and-white, 'edgy.' Your gut says sunscreen should feel warm and fun. Their creative director will get defensive.",
        stat: { label: "Taste call, morning 1", tone: "neutral" },
        choices: [
          { text: "Reject it cleanly: 'This misses. Give us warm, fun, and inviting.'", mins: 15, shows: "++leads", sets: { rejectedAgency: true }, next: "s2" },
          { text: "Approve it. Trust the agency — they've done bigger launches than you.", mins: 5, shows: "--leads", sets: { approvedAgency: true }, next: "s2" },
          { text: "Ask them to make both, then test each with real users for a week.", mins: 40, shows: "+careful +digs", sets: { testedBoth: true }, next: "s2" }
        ] },
      s2: { time: "10:30 AM",
        scene: "Weekly review. Last week's ads cost $5,000 and brought in $1,500. You're spending far more than the ads make back.",
        stat: { label: "Losing on ads", tone: "bad" },
        choices: [
          { text: "Kill the weak campaigns today. Move that budget to what's working.", mins: 45, shows: "+business +leads", sets: { killedWeak: true }, next: "s3" },
          { text: "Blame the tracking, say it's broken, keep spending.", mins: 5, shows: "--honest", odds: 0.25, mark: { id: "blamedTracking", note: "you told the team the tracking was broken rather than face numbers you didn't like" }, next: "s3_denial" },
          { text: "Cut spend by 60% and watch what happens for a week.", mins: 20, shows: "+safe", sets: { cutAndWatched: true }, next: "s3" }
        ] },
      s3: { time: "11:30 AM",
        scene: "You dig in. Two campaigns are making real money. Three are burning cash — and those three are your boss's pet project, brand videos she's attached to.",
        stat: { label: "Politics vs. numbers", tone: "bad" },
        choices: [
          { text: "Kill her pet campaigns. Walk into her office and explain the data.", mins: 30, shows: "++leads +honest", sets: { facedBoss: true }, next: "s4" },
          { text: "Kill them quietly while she's on vacation. Easier to explain after.", mins: 10, shows: "-honest", mark: { id: "wentBehindBoss", note: "you killed your boss's pet campaigns behind her back while she was away" }, next: "s4" },
          { text: "Cut them by 80% instead of killing them. Save face, half-solve it.", mins: 20, shows: "-leads +safe", sets: { halfMeasure: true }, next: "s4" }
        ] },
      s3_denial: { time: "11:30 AM",
        scene: "You told the team the tracking is broken. Now your CEO's assistant wants the updated numbers she promised the board today. Two hours to either fix the story or fix the numbers.",
        stat: { label: "Story you can't hold", tone: "bad" },
        choices: [
          { text: "Come clean: 'Tracking is fine — the campaigns are underperforming. Here's the plan.'", mins: 35, shows: "++honest", odds: 3, sets: { cameCleanTracking: true }, next: "s4" },
          { text: "Buy time: 'Data team is re-checking, will send by end of day.'", mins: 8, shows: "-honest", mark: { id: "stalledBoard", note: "you stalled the board with a data-team excuse you knew was false" }, next: "s4" },
          { text: "Send lightly-tweaked numbers that make last week look better.", mins: 25, shows: "--honest", odds: 0.25, mark: { id: "fakedNumbers", note: "you sent the board lightly-faked numbers to cover the miss" }, next: "s4" }
        ] },
      s4: { time: "1:00 PM",
        scene: "An influencer with 200K followers wants $1,000 for one sunscreen post. Decent likes and comments, but her audience is 62% men. Your product targets women.",
        stat: { label: "Wrong audience", tone: "neutral" },
        choices: [
          { text: "Politely decline: 'Wrong fit here — let's talk next quarter.'", mins: 8, shows: "+safe", sets: { declinedInfluencer: true }, next: "s5" },
          { text: "Take it. It's 200K people, and some of those men have partners and moms.", mins: 5, shows: "-safe -careful", mark: { id: "wrongAudience", note: "you paid an influencer whose audience was 62% men for a women's product" }, next: "s5" },
          { text: "Negotiate to $500 for one test post. Measure if it actually leads to sales.", mins: 20, shows: "+business +careful", sets: { testedInfluencer: true }, next: "s5" }
        ] },
      s5: { time: "2:00 PM",
        scene: "Your junior marketer, six months in, hands you the website page text. It's a 6/10. Fixing it yourself takes 45 minutes. Teaching her to fix it takes 90. It goes live tomorrow.",
        stat: { label: "Fix or teach", tone: "neutral" },
        choices: [
          { text: "Sit with her for 90 minutes and walk through what's wrong together.", mins: 90, shows: "++warm +together", sets: { taughtJunior: true }, next: "s6" },
          { text: "Fix it yourself in 45. Send her a before/after to study.", mins: 45, shows: "+careful -together", sets: { fixedForJunior: true }, next: "s6" },
          { text: "Approve it as-is and ship. She'll learn on the next one.", mins: 5, shows: "--careful", odds: 0.25, mark: { id: "shippedWeak", note: "you shipped your junior's 6/10 page rather than fix it or teach her" }, next: "s6" }
        ] },
      s6: { time: "3:30 PM",
        scene: "You're testing an ad line: 'Sunscreen that doesn't make you look pale.' Could land well — plenty of people hate the white film it leaves. Could also stir anger about skin-tone bias.",
        stat: { label: "Risky angle", tone: "bad" },
        choices: [
          { text: "Reframe it: 'Invisible finish for every skin tone.' Same idea, no risk.", mins: 20, shows: "+original +careful", sets: { reframedAd: true }, next: "s7" },
          { text: "Push it as-is. Bold works.", mins: 5, shows: "--safe", mark: { id: "pushedRiskyAd", note: "you pushed a skin-tone ad line live that could read as bias" }, next: "s7" },
          { text: "Bring it to your CEO. Let her make the call.", mins: 15, shows: "-leads +safe", sets: { escalatedAd: true }, next: "s7" }
        ] },
      s7: { time: "4:15 PM",
        scene: "Your bestselling face wash is out of stock in 3 major delivery zones. The warehouse team knew last Friday and never told marketing. Your ads have been sending people to a page that says 'unavailable here.'",
        stat: { label: "Wasted ad spend", tone: "bad" },
        choices: [
          { text: "Pause those zones in your ad targeting now, then talk to the warehouse team.", mins: 25, shows: "+careful +calm", sets: { pausedZones: true }, next: "s8" },
          { text: "Send an angry message to the warehouse team. Keep the ads running.", mins: 5, shows: "--calm", odds: 0.25, mark: { id: "keptBurning", note: "you vented at the warehouse but left ads burning on an out-of-stock page" }, next: "s8" },
          { text: "Redirect that traffic to the sunscreen pre-order page instead.", mins: 20, shows: "+flexible +original +business", sets: { redirectedTraffic: true }, next: "s8" }
        ] },
      s8: { time: "5:00 PM",
        scene: "Your CEO stops by: 'Give me the sunscreen strategy in one sentence.' You have 30 things running across every channel. She has 90 seconds.",
        stat: { label: "Distill the story", tone: "neutral" },
        choices: [
          { text: "'We're convincing people daily sunscreen isn't optional — as normal as moisturizer.'", mins: 10, shows: "+leads +original", sets: { sharpStrategy: true } },
          { text: "List the top 6 things quickly.", mins: 15, shows: "-original", mark: { id: "couldntDistill", note: "you answered a one-sentence ask with a list of six" } },
          { text: "'We're going to own the sunscreen conversation online in 6 months.'", mins: 8, shows: "+business +leads", sets: { visionStrategy: true } }
        ],
        next: (flags) => flags.rejectedAgency ? "s9_reshoot" : flags.approvedAgency ? "s9_stuck" : "s9_reshoot" },
      s9_reshoot: { time: "6:00 PM",
        scene: "Your agency comes back with a warmer, better concept — but wants $1,800 more to reshoot. The launch budget is already tight.",
        stat: { label: "Money on the line", tone: "neutral" },
        choices: [
          { text: "'Reshoot within what we already paid for. This was your first delivery.'", mins: 15, shows: "+leads +business", sets: { heldAgencyAccountable: true }, next: "s10" },
          { text: "Pay the extra. This needs to be right.", mins: 10, shows: "+careful +driven", sets: { paidReshoot: true }, next: "s10" },
          { text: "Compromise: reshoot only the main product shot, keep the rest.", mins: 25, shows: "+flexible", sets: { partialReshoot: true }, next: "s10" }
        ] },
      s9_stuck: { time: "6:00 PM",
        scene: "The moody concept you approved this morning is printed and goes into paid ads tomorrow. Your junior brings you a Reddit thread — early users are calling the visuals 'depressing.' You have 18 hours to react.",
        stat: { label: "Approved too fast", tone: "bad" },
        choices: [
          { text: "Kill the launch ads tonight. Negotiate an emergency reshoot at cost.", mins: 45, shows: "+leads +driven", sets: { killedBadLaunch: true }, next: "s10" },
          { text: "Ship it as-is. Plan a fun follow-up ad for week 2.", mins: 10, shows: "-careful -driven", odds: 0.25, mark: { id: "shippedDepressing", note: "you shipped launch ads users had already called depressing" }, next: "s10" },
          { text: "Cut a lighter 15-second edit yourself tonight from spare footage. Lead with that.", mins: 75, shows: "++original +driven", sets: { salvagedEdit: true }, next: "s10" }
        ] },
      s10: { time: "7:30 PM",
        scene: "Launch is in 12 days and four things are still unresolved. But three different people messaged you today saying your last campaign made them buy. That's feedback no dashboard shows you.",
        stat: { label: "Real feedback", tone: "good" },
        choices: [
          { text: "Screenshot the messages. Save them for next quarter.", mins: 5, shows: "-together", sets: { savedFeedback: true }, next: "s11" },
          { text: "Reply to each personally, thank them, ask a follow-up question.", mins: 40, shows: "+together +digs +warm", sets: { repliedToFans: true }, next: "s11" },
          { text: "Forward them to the CEO to lift her mood after the numbers talk.", mins: 8, shows: "+warm", sets: { forwardedCEO: true }, next: "s11" }
        ] },
      s11: { time: "9:15 PM",
        scene: (ctx) => {
          const carried = [];
          // launch creative
          if (ctx.has("shippedDepressing")) carried.push("a launch you shipped after users called it depressing");
          else if (ctx.has("killedBadLaunch") || ctx.has("salvagedEdit")) carried.push("a launch you caught and fixed with hours to spare");
          else if (ctx.has("rejectedAgency")) carried.push("a launch you made the agency redo until it felt warm");
          else if (ctx.has("testedBoth")) carried.push("a launch you tested two ways instead of guessing");
          // numbers / board honesty
          if (ctx.has("fakedNumbers")) carried.push("board numbers you quietly dressed up");
          else if (ctx.has("stalledBoard")) carried.push("a board you stalled with an excuse you knew was false");
          else if (ctx.has("killedWeak") || ctx.has("cameCleanTracking")) carried.push("ad spend you cut the day you saw it bleeding");
          // boss politics
          if (ctx.has("wentBehindBoss")) carried.push("her pet campaigns you killed behind her back");
          else if (ctx.has("facedBoss")) carried.push("a hard call you walked into her office to defend");
          // risky ad
          if (ctx.has("pushedRiskyAd")) carried.push("an ad line that could read as bias, live tomorrow");
          // out of stock
          if (ctx.has("keptBurning")) carried.push("ad budget still burning on an out-of-stock page");
          // junior
          if (ctx.has("taughtJunior")) carried.push("a junior better at her job than she was this morning");
          else if (ctx.has("shippedWeak")) carried.push("a page you shipped at six out of ten");
          // influencer
          if (ctx.has("wrongAudience")) carried.push("a thousand dollars spent on the wrong audience");
          // fans
          if (ctx.has("repliedToFans")) carried.push("three customers you wrote back to by hand");

          const hid = ctx.has("fakedNumbers") || ctx.has("stalledBoard") || ctx.has("wentBehindBoss")
            || ctx.has("shippedDepressing") || ctx.has("pushedRiskyAd") || ctx.has("keptBurning")
            || ctx.has("shippedWeak") || ctx.has("wrongAudience")
            || (ctx.has("blamedTracking") && !ctx.has("cameCleanTracking"));

          const open = "In a cab home, you draft tomorrow's plan on your phone. You never ate lunch. Twelve days to launch.";
          const mid = carried.length ? ` Behind you, today: ${oxford(carried)}.` : "";
          const close = hid
            ? " A thousand things could still go wrong — and a few of them are things you're hoping nobody looks at too closely. You still love this job."
            : " A thousand things could still go wrong. You still love this job.";
          return open + mid + close;
        },
        stat: (ctx) => {
          const debts = [
            ctx.has("fakedNumbers"), ctx.has("stalledBoard"), ctx.has("wentBehindBoss"),
            ctx.has("shippedDepressing"), ctx.has("pushedRiskyAd"), ctx.has("keptBurning"),
            ctx.has("shippedWeak"), ctx.has("wrongAudience"),
            ctx.has("blamedTracking") && !ctx.has("cameCleanTracking")
          ].filter(Boolean).length;
          return debts >= 3
            ? { label: "Corners you cut", tone: "bad" }
            : debts === 0
              ? { label: "A launch you'd be proud of", tone: "good" }
              : { label: "Twelve days to launch", tone: "neutral" };
        },
        choices: [] }
    }
  },
  teacher: {
    intro: "You teach Grade 10 math at a public school in Chicago — 36 kids in your homeroom, plus 4 other sections. Today: quadratic equations, a topic half the class hates and one kid loves.",
    start: "s1",
    scenes: {
      s1: { time: "7:45 AM",
        scene: "Staff room, 20 minutes before class. Your co-teacher is venting — a student's parents complained about his grade and the principal wants her to change it. You know the student. He earned that grade.",
        stat: { label: "Colleague at breaking point", tone: "bad" },
        choices: [
          { text: "'Hold the grade. I'll come with you to the principal if you want.'", mins: 15, shows: "+leads +honest +together", sets: { backedColleague: true }, next: "s2" },
          { text: "'Not worth the fight. Change it and move on.'", mins: 5, shows: "-leads -honest", odds: 0.25, mark: { id: "foldedGrade", note: "you told a colleague to cave and change a grade a student had earned" }, next: "s2" },
          { text: "Listen carefully, don't offer an opinion. Be a friend, not an advisor.", mins: 12, shows: "+warm -leads", sets: { stayedNeutral: true }, next: "s2" }
        ] },
      s2: { time: "8:15 AM",
        scene: "Homework check. 22 kids did it, 14 didn't. Of the 14: 3 didn't bother, 6 never do it (something's off at home), 5 tried and got stuck on one hard question.",
        stat: { label: "Class starts in 5", tone: "neutral" },
        choices: [
          { text: "Spend 10 minutes redoing that question on the board for everyone.", mins: 10, shows: "+warm", sets: { taughtToStuck: true }, next: "s3_engaged" },
          { text: "Give the whole class the same warning: 'This is unacceptable.'", mins: 3, shows: "--warm", odds: 0.25, mark: { id: "scoldedClass", note: "you opened on a blanket warning that landed on the kids who tried too" }, next: "s3_tense" },
          { text: "Pull the 5 stuck kids aside during break. Handle the rest privately.", mins: 20, shows: "++warm", sets: { pulledAside: true }, next: "s3_engaged" }
        ] },
      s3_engaged: { time: "9:45 AM",
        scene: "Mid-lesson, a student asks you to re-explain something you covered 10 minutes ago. The class is with you today — nobody rolls their eyes, they just wait.",
        stat: { label: "Class is with you", tone: "good" },
        choices: [
          { text: "Explain it again, differently — with a real-world example this time.", mins: 8, shows: "+original +warm", sets: { reExplained: true }, next: "s4" },
          { text: "Ask another student to explain it to her instead.", mins: 4, shows: "+together", sets: { peerTaught: true }, next: "s4" },
          { text: "'We covered this — see me right after class and we'll go over it.'", mins: 3, shows: "-warm", sets: { deferredReexplain: true }, next: "s4" }
        ] },
      s3_tense: { time: "9:45 AM",
        scene: "You started class on a warning. Mid-lesson, a student asks you to re-explain something you covered 10 minutes ago. Half the class visibly rolls their eyes.",
        stat: { label: "Class is on edge", tone: "bad" },
        choices: [
          { text: "Explain it again, differently — with a real-world example this time.", mins: 8, shows: "+original +warm", sets: { reExplained: true }, next: "s4" },
          { text: "Ask another student to explain it to her instead.", mins: 4, shows: "+together", sets: { peerTaught: true }, next: "s4" },
          { text: "'We covered this — see me right after class and we'll go over it.'", mins: 3, shows: "-warm", sets: { deferredReexplain: true }, next: "s4" }
        ] },
      s4: { time: "10:30 AM",
        scene: "A usually punctual student walks in 12 minutes late, no bag, red-eyed. The whole class watches.",
        stat: { label: "Something's wrong", tone: "bad" },
        choices: [
          { text: "'Come in, catch up.' Pull her aside quietly during the next activity.", mins: 6, shows: "++warm +calm", odds: 3, sets: { gentleOnLate: true }, next: "s5" },
          { text: "Follow policy: 'That's a late mark, please sit down.'", mins: 2, shows: "--warm -flexible", odds: 0.25, mark: { id: "policyOnLate", note: "you stamped a late mark on a red-eyed, struggling student in front of everyone" }, next: "s5" },
          { text: "Skip the moment, teach, catch her at the end of class.", mins: 10, shows: "+warm", sets: { caughtLater: true }, next: "s5" }
        ] },
      s5: { time: "11:15 AM",
        scene: "You catch her in the corridor after class. Her parents fought again last night, she didn't sleep, and she's holding it together for school. She doesn't want a counselor and doesn't want you to call anyone.",
        stat: { label: "Trust given", tone: "neutral" },
        choices: [
          { text: "Respect what she asked. Check in on her privately every day this week.", mins: 15, shows: "+warm -leads", sets: { respectedTrust: true }, next: "s6" },
          { text: "Report it to the school counselor anyway. That's the rule.", mins: 10, shows: "+honest +leads +careful", sets: { reportedAnyway: true }, next: "s6" },
          { text: "Offer to talk to her homeroom teacher confidentially.", mins: 12, shows: "+together +warm", sets: { loopedHomeroom: true }, next: "s6" }
        ] },
      s6: { time: "12:30 PM",
        scene: "Lunch. You planned to grade 40 tests. Instead a colleague vents about the new admin software, and another drops an unsigned field trip form you haven't reviewed.",
        stat: { label: "Lunch already gone", tone: "bad" },
        choices: [
          { text: "Eat, read and sign the form, grade tonight instead.", mins: 25, shows: "+together +careful", sets: { signedForm: true } },
          { text: "Skip lunch, grade during the break.", mins: 40, shows: "++driven", mark: { id: "skippedLunch", note: "you gave up your one break of the day to grade" } },
          { text: "Eat, don't grade, don't sign. Protect your lunch.", mins: 5, shows: "-driven", sets: { protectedLunch: true } }
        ],
        next: (flags) => flags.backedColleague ? "s7_ally" : "s7_alone" },
      s7_ally: { time: "1:30 PM",
        scene: "Your co-teacher stops by. 'Principal backed off — I told him you'd come with me. Thank you.' She leaves you a coffee. Meanwhile: your top student is texting under his desk, second time this week.",
        stat: { label: "Small return", tone: "good" },
        choices: [
          { text: "Take the phone quietly. Tell him to see you after class.", mins: 3, shows: "+leads +calm", sets: { handledPhonePrivately: true }, next: "s8" },
          { text: "Call him out publicly — make an example, especially since he's the top kid.", mins: 2, shows: "--warm -calm", odds: 0.25, mark: { id: "madeExample", note: "you made a public example of your top student over a phone" }, next: "s8" },
          { text: "Ignore it for now. Address it privately after class.", mins: 10, shows: "+calm +warm", sets: { ignoredPhone: true }, next: "s8" }
        ] },
      s7_alone: { time: "1:30 PM",
        scene: "Your top student is texting under his desk — second time this week. He gets top marks without trying. You're already worn out from a morning where you kept your head down.",
        stat: { label: "Discipline call", tone: "neutral" },
        choices: [
          { text: "Take the phone quietly. Tell him to see you after class.", mins: 3, shows: "+leads +calm", sets: { handledPhonePrivately: true }, next: "s8" },
          { text: "Call him out publicly — make an example, especially since he's the top kid.", mins: 2, shows: "--warm -calm", odds: 0.25, mark: { id: "madeExample", note: "you made a public example of your top student over a phone" }, next: "s8" },
          { text: "Ignore it for now. Address it privately after class.", mins: 10, shows: "+calm +warm", sets: { ignoredPhone: true }, next: "s8" }
        ] },
      s8: { time: "2:30 PM",
        scene: "Free period, 90 minutes. Options: grade 20 tests, prep tomorrow's lesson, or answer 8 unread parent emails.",
        stat: { label: "90 minutes, 3 things", tone: "neutral" },
        choices: [
          { text: "Prep tomorrow's lesson. Teaching well tomorrow serves 180 kids.", mins: 50, shows: "+driven +original", sets: { preppedLesson: true }, next: "s9" },
          { text: "Grade 20 tests. Kids and parents want scores.", mins: 60, shows: "+careful", sets: { gradedTests: true }, next: "s9" },
          { text: "Answer parent emails. Saves you trouble later.", mins: 35, shows: "+together", sets: { clearedEmails: true }, next: "s9" }
        ] },
      s9: { time: "3:30 PM",
        scene: "School's out. 40 tests still to grade. You also promised your own kid you'd be at their football game at 5 — a 25-minute drive.",
        stat: { label: "40 tests, one game", tone: "bad" },
        choices: [
          { text: "Grade 10 now, drive to the game, finish the rest tonight.", mins: 30, shows: "+flexible +warm +driven", sets: { splitTheGame: true }, next: "s10" },
          { text: "Skip the game. Finish grading.", mins: 90, shows: "++driven -warm", mark: { id: "skippedGame", note: "you missed your own kid's game to finish a stack of grading" }, next: "s10" },
          { text: "Go to the game, grade half-heartedly during it.", mins: 45, shows: "-careful", sets: { halfGraded: true }, next: "s10" }
        ] },
      // Reacts to whether you actually went. Skipping the game at s9 used to
      // still land you "at the game watching your kid score" — the exact
      // continuity bug this pass is built to kill.
      s10: { time: "5:15 PM",
        scene: (ctx) => ctx.has("skippedGame")
          ? "You stayed back to grade. Your phone lights up — a clip from the game: your kid scored, then looked to the stands for a face that wasn't there. Under it, a parent's email: you're 'too harsh in grading.'"
          : "At the game, your kid scores a goal — you see it. Between plays, a parent's email pops up, complaining you're 'too harsh in grading.'",
        stat: { label: "Not now", tone: "neutral" },
        choices: (ctx) => ctx.has("skippedGame")
          ? [
              { text: "Close the laptop. Call your kid right now to hear about the goal.", mins: 10, shows: "++warm", sets: { calledKid: true }, next: "s11" },
              { text: "Reply to the parent now, briefly, to defuse it.", mins: 6, shows: "+driven", mark: { id: "repliedAtGame", note: "you answered a complaining parent instead of calling the kid whose goal you missed" }, next: "s11" },
              { text: "Keep grading. Deal with all of it later.", mins: 3, shows: "+driven -warm", sets: { keptGrading: true }, next: "s11" }
            ]
          : [
              { text: "Put the phone away. This is your kid's moment. Reply tonight.", mins: 2, shows: "++warm +calm", sets: { wasPresent: true }, next: "s11" },
              { text: "Reply now, briefly, to defuse it.", mins: 6, shows: "+driven", mark: { id: "repliedAtGame", note: "you answered a complaining parent from the bleachers during your kid's game" }, next: "s11" },
              { text: "Read it, don't reply. Don't let it ruin the evening.", mins: 3, shows: "+calm", sets: { readNotReplied: true }, next: "s11" }
            ] },
      s11: { time: "9:30 PM",
        scene: "Kids asleep. 30 of 40 tests graded, one parent email still to answer. Another parent emails: 'My daughter said your class helped her finally understand math. Thank you.' You save that one.",
        stat: { label: "One good email", tone: "good" },
        choices: [
          { text: "Answer the difficult parent tonight, briefly. Finish the tests in the morning.", mins: 25, shows: "+leads", sets: { answeredHardParent: true }, next: "s12" },
          { text: "Finish the 10 tests. Answer the parent tomorrow when you're less tired.", mins: 60, shows: "+driven +calm", sets: { finishedTests: true }, next: "s12" },
          { text: "Sleep. Answer everything tomorrow.", mins: 0, shows: "-driven", sets: { sleptOnIt: true }, next: "s12" }
        ] },
      s12: { time: "10:45 PM",
        scene: (ctx) => {
          const held = [];
          // colleague
          if (ctx.has("backedColleague")) held.push("a colleague who kept her spine because you offered yours");
          else if (ctx.has("foldedGrade")) held.push("a grade you told her to cave on");
          // the struggling student
          if (ctx.has("policyOnLate")) held.push("a late mark you stamped on a kid who hadn't slept");
          else if (ctx.has("respectedTrust")) held.push("a kid holding it together at home you quietly check on");
          else if (ctx.has("reportedAnyway")) held.push("a trust you handed to a counselor against her wishes");
          // class
          if (ctx.has("scoldedClass")) held.push("a class you opened on a threat");
          if (ctx.has("madeExample")) held.push("a top student you called out to make a point");
          // your own kid
          if (ctx.has("skippedGame"))
            held.push(ctx.has("calledKid")
              ? "your kid's game you missed but called about the second you could"
              : "your kid's game you traded for a stack of tests");
          else if (ctx.has("wasPresent")) held.push("your own kid's goal you actually looked up to see");
          else if (ctx.has("repliedAtGame")) held.push("a parent email you answered from the bleachers");

          const hid = ctx.has("foldedGrade") || ctx.has("scoldedClass") || ctx.has("policyOnLate")
            || ctx.has("madeExample") || ctx.has("skippedGame") || ctx.has("repliedAtGame");
          const open = "Lights off. Tomorrow: a new lesson, a check-in, a reply, unfinished tests.";
          const mid = held.length ? ` Today held ${oxford(held)}.` : "";
          const line = hid
            ? " Some of it you'd teach differently if you got the day back."
            : " You did right by most of the people who needed you today.";
          const close = " This is Wednesday — 22 more school days this term. Somewhere out there, a kid you taught will remember you as the reason math finally made sense. You don't know who yet. You sleep.";
          return open + mid + line + close;
        },
        stat: (ctx) => {
          const debts = [
            ctx.has("foldedGrade"), ctx.has("scoldedClass"), ctx.has("policyOnLate"),
            ctx.has("madeExample"), ctx.has("skippedGame"), ctx.has("repliedAtGame")
          ].filter(Boolean).length;
          return debts >= 3
            ? { label: "A day that cost a kid", tone: "bad" }
            : debts === 0
              ? { label: "A day you'd teach again", tone: "good" }
              : { label: "One day of many", tone: "neutral" };
        },
        choices: [] }
    }
  },
  ml: {
    intro: "You're a machine-learning engineer at a food delivery app in San Francisco. Your job today: fix the program that predicts delivery times. It's 4 minutes off, and complaints are climbing.",
    start: "s1",
    scenes: {
      s1: { time: "9:15 AM",
        scene: "Last night's training finished — the new program is 6% worse than the one already live. You have no idea why. The team meeting is in 45 minutes and your manager will ask.",
        stat: { label: "Model got worse", tone: "bad" },
        choices: [
          { text: "Dig into the training records now. 30 min, might spot it before the meeting.", mins: 30, shows: "++digs", sets: { diggedEarly: true }, next: "s2_diagnosed" },
          { text: "Say 'still investigating' at the meeting, look properly after.", mins: 2, shows: "-digs", mark: { id: "dodgedMeeting", note: "you dodged the meeting with 'still investigating' before you'd even looked" }, next: "s2_blind" },
          { text: "Compare the two setups side by side. Fastest way to spot the difference.", mins: 15, shows: "+careful +digs", sets: { comparedSetups: true }, next: "s2_diagnosed" }
        ] },
      s2_diagnosed: { time: "10:30 AM",
        scene: "You walked into the meeting with a theory, and you were right. The new weather data you added is missing 40% of its values for the last month. The program treats missing as zero, which breaks predictions in the rain.",
        stat: { label: "Cause found", tone: "good" },
        choices: [
          { text: "Drop the weather data for now and train it again.", mins: 25, shows: "+flexible", sets: { droppedData: true }, next: "s3" },
          { text: "Fill the missing numbers with the monthly average and train it again.", mins: 20, shows: "-careful", sets: { filledAverage: true }, next: "s3" },
          { text: "Fix where the data comes from first, then train it again.", mins: 75, shows: "++careful +digs", sets: { fixedSource: true }, next: "s3" }
        ] },
      s2_blind: { time: "10:30 AM",
        scene: "You dodged the meeting with 'still investigating.' Now your manager messages: 'The product manager is asking — what's the story?' You just found it: the new weather data is missing 40% of its values, and the program treats missing as zero.",
        stat: { label: "Answer under pressure", tone: "bad" },
        choices: [
          { text: "Message your manager the honest cause plus a 4-hour fix timeline.", mins: 10, shows: "++honest", odds: 3, sets: { cameCleanManager: true }, next: "s3" },
          { text: "'It was a data issue — fixing now.' Vague, buys time.", mins: 3, shows: "-honest", mark: { id: "vagueToManager", note: "you gave your manager a vague 'data issue' instead of the real cause" }, next: "s3" },
          { text: "Drop the weather data quietly, train it again, don't tell anyone yet.", mins: 20, shows: "--honest", odds: 0.25, mark: { id: "hidTheFix", note: "you quietly dropped the weather data and told no one what had broken" }, next: "s3" }
        ] },
      s3: { time: "11:45 AM",
        scene: "The product manager messages: 'CEO wants a demo of \"how AI is improving delivery\" for investors on Friday.' That's 48 hours away. Your model isn't ready and you have no slides.",
        stat: { label: "Demo in 48h", tone: "bad" },
        choices: [
          { text: "'The current model is 4 min off — I can show an honest before/after by Friday.'", mins: 10, shows: "++honest +leads", sets: { honestDemo: true }, next: "s4" },
          { text: "Say yes. Spend tonight making a hand-picked demo look impressive.", mins: 90, shows: "--honest +business", mark: { id: "cherryPicked", note: "you cherry-picked a demo to look impressive for investors" }, next: "s4" },
          { text: "'I can demo the previous model's wins. The new one isn't ready.'", mins: 8, shows: "+safe +honest", sets: { safeDemo: true }, next: "s4" }
        ] },
      s4: { time: "12:30 PM",
        scene: "You check the training machines. Another team is running a huge job — you're stuck in line for 3 hours. You could bump them (they're just experimenting) or wait.",
        stat: { label: "Stuck in line", tone: "neutral" },
        choices: [
          { text: "Ask their lead: 'Can I go first? This one affects real customers.'", mins: 5, shows: "+together +leads", odds: 3, sets: { askedLead: true }, next: "s5" },
          { text: "Wait the 3 hours. Use them to write your test properly.", mins: 120, shows: "+careful +calm", sets: { waitedWroteTests: true }, next: "s5" },
          { text: "Kill their job. Yours affects real users, theirs doesn't.", mins: 10, shows: "--together", odds: 0.25, mark: { id: "killedTheirJob", note: "you killed another team's training job to jump the line" }, next: "s5" }
        ] },
      s5: { time: "2:00 PM",
        scene: "While waiting, you eyeball the training data. Deliveries in one zip code have times that look impossible — 2 minutes for a 4-mile ride. Someone on the delivery side is faking the numbers.",
        stat: { label: "Bad labels", tone: "bad" },
        choices: [
          { text: "Filter that zip code out and retrain. Log what you found.", mins: 25, shows: "+careful +honest", sets: { loggedBadData: true }, next: "s6" },
          { text: "Filter it out silently. Not your problem — the delivery team will handle it.", mins: 10, shows: "-honest", odds: 0.25, mark: { id: "silentFilter", note: "you quietly filtered faked delivery numbers and left someone else to find the fraud" }, next: "s6" },
          { text: "Message the delivery data lead: 'Seeing something weird — can we talk?'", mins: 20, shows: "+together +digs", sets: { flaggedOps: true }, next: "s6" }
        ] },
      s6: { time: "3:15 PM",
        scene: "A junior data scientist messages: 'Quick question — my code's been running for 40 min, is that normal?' It's a five-minute problem for you and she's clearly stuck. Your job is queued.",
        stat: { label: "Small interruption", tone: "neutral" },
        choices: [
          { text: "Screen share for 10 min and walk through what she's actually doing.", mins: 10, shows: "++warm +together", sets: { mentoredFully: true }, next: "s7" },
          { text: "Send her a link to the guide. You'll help properly tomorrow.", mins: 2, shows: "-warm", sets: { deferredJunior: true }, next: "s7" },
          { text: "Send a one-line hint: 'You're loading the whole table — just take a piece.'", mins: 4, shows: "+together", sets: { quickHint: true }, next: "s7" }
        ] },
      s7: { time: "4:30 PM",
        scene: "Training finishes. The new program is 2.8 min off — a real improvement. But break the numbers down and predictions are 30% worse for deliveries after 10 PM. Late night is a small group of users. Nobody would notice.",
        stat: { label: "Hidden downgrade", tone: "bad" },
        choices: [
          { text: "Launch it. The overall number is what the bosses track.", mins: 5, shows: "-careful +business", mark: { id: "shippedHiddenDowngrade", note: "you shipped a model 30% worse for late-night users because no boss tracks that number" }, next: "s8" },
          { text: "Don't launch. Look into the late-night group first, even if it takes 2 more days.", mins: 120, shows: "++careful +digs", sets: { protectedNightUsers: true }, next: "s8" },
          { text: "Launch it behind a switch — old program at night, new one for the rest.", mins: 25, shows: "+flexible +careful", sets: { switchedNight: true }, next: "s8" }
        ] },
      s8: { time: "5:45 PM",
        scene: "Late night has fewer riders, so the predictions are just less reliable. Fixing it properly means collecting more data or building a separate model. Neither happens today.",
        stat: { label: "No clean fix today", tone: "neutral" },
        choices: [
          { text: "Write it down clearly in the launch notes. Launch with the switch.", mins: 20, shows: "++honest" },
          { text: "Add a 'we're aware' note in tiny text. Launch without the switch.", mins: 5, shows: "--honest", odds: 0.25 },
          { text: "Delay the launch until next week and solve it properly.", mins: 30, shows: "++careful +safe" }
        ],
        next: (flags) => flags.flaggedOps ? "s9_alliance" : "s9" },
      s9: { time: "7:00 PM",
        scene: "You start the launch notes — what changed, how you measured it, what the risks are. Your manager messages: 'Skip the notes, just launch it, we'll write it up later.' 'Later' rarely happens.",
        stat: { label: "Corners to cut", tone: "neutral" },
        choices: [
          { text: "Push back: 'I'll write a short version tonight — 30 min, and it saves us later.'", mins: 30, shows: "+leads +careful", sets: { wroteNotes: true }, next: "s10" },
          { text: "Skip the notes, launch tonight. She's the manager.", mins: 5, shows: "-leads -careful", mark: { id: "skippedNotes", note: "you skipped the launch notes because your manager said to — 'later' rarely happens" }, next: "s10" },
          { text: "Launch the program, write the notes first thing tomorrow.", mins: 10, sets: { notesTomorrow: true }, next: "s10" }
        ] },
      s9_alliance: { time: "7:00 PM",
        scene: "The delivery data lead replies: 'You were right — we found three zip codes gaming delivery times. Owe you one.' You start the launch notes. Your manager messages: 'Skip the notes, just launch it, we'll write it up later.'",
        stat: { label: "Corners to cut · with backup", tone: "neutral" },
        choices: [
          { text: "Push back: 'Short version tonight — 30 min. Also looping in delivery on the data issue.'", mins: 35, shows: "+leads +careful +together", sets: { wroteNotes: true }, next: "s10" },
          { text: "Skip the notes, launch tonight. She's the manager.", mins: 5, shows: "-leads -careful", mark: { id: "skippedNotes", note: "you skipped the launch notes because your manager said to — 'later' rarely happens" }, next: "s10" },
          { text: "Launch the program, write the notes tomorrow — signed with delivery too.", mins: 15, shows: "+together", sets: { notesTomorrow: true }, next: "s10" }
        ] },
      s10: { time: "8:30 PM",
        scene: "The program is going live. You watch the dashboards — speed is fine, error rate is fine. Ten minutes in, one number ticks up: prediction failures, 0.1% to 0.4%. Small. Not zero.",
        stat: { label: "Something's off", tone: "bad" },
        choices: [
          { text: "Undo it immediately. Investigate tomorrow.", mins: 10, shows: "++safe", sets: { rolledBack: true }, next: "s11" },
          { text: "Watch 20 more min. If it climbs, undo it. If it holds, dig in.", mins: 20, shows: "+digs +calm", sets: { watchedMetrics: true }, next: "s11" },
          { text: "Message the emergency engineer, keep the program up, split the decision.", mins: 8, shows: "+together", sets: { splitDecision: true }, next: "s11" }
        ] },
      s11: { time: "10:00 PM",
        scene: "It's one rare case — pickup orders with no restaurant location — that the new program doesn't handle. 0.4% of traffic, silently failing. A 2-line fix. Your food is getting cold on the desk.",
        stat: { label: "Two-line fix", tone: "neutral" },
        choices: [
          { text: "Fix it, ship, eat, sleep.", mins: 45, shows: "+driven", sets: { fixedTonight: true }, next: "s12" },
          { text: "Undo it for tonight. Fix it fresh tomorrow morning.", mins: 10, shows: "++safe", sets: { undidTonight: true }, next: "s12" },
          { text: "Send those orders to the old program. Ship the fix tomorrow.", mins: 25, shows: "+flexible +safe", sets: { routedOld: true }, next: "s12" }
        ] },
      s12: { time: "8:45 AM (Fri)",
        scene: (ctx) => {
          const carried = [];
          // the moral core: the late-night users nobody tracks
          if (ctx.has("shippedHiddenDowngrade") || ctx.has("buriedRisk"))
            carried.push("late-night users you made worse and hoped nobody would check");
          else if (ctx.has("protectedNightUsers") || ctx.has("switchedNight") || ctx.has("documentedRisk"))
            carried.push("late-night users you refused to quietly downgrade");
          // honesty with leadership
          if (ctx.has("cherryPicked")) carried.push("an investor demo you cherry-picked");
          else if (ctx.has("hidTheFix") || ctx.has("vagueToManager")) carried.push("a cause you kept vague when asked straight");
          else if (ctx.has("honestDemo") || ctx.has("cameCleanManager")) carried.push("a straight answer you gave when a dodge was easier");
          // the data fraud
          if (ctx.has("flaggedOps")) carried.push("a data fraud you flagged to the people who could stop it");
          else if (ctx.has("silentFilter")) carried.push("faked numbers you filtered out and walked past");
          else if (ctx.has("loggedBadData")) carried.push("bad labels you at least wrote down");
          // the launch notes
          if (ctx.has("skippedNotes")) carried.push("launch notes nobody will ever write now");
          else if (ctx.has("wroteNotes") || ctx.has("documentedRisk")) carried.push("launch notes you wrote even when told to skip them");
          // queue-jump
          if (ctx.has("killedTheirJob")) carried.push("another team's job you killed to jump the queue");
          // mentorship
          if (ctx.has("mentoredFully")) carried.push("a junior you actually sat down with");

          const hid = ctx.has("shippedHiddenDowngrade") || ctx.has("buriedRisk") || ctx.has("cherryPicked")
            || ctx.has("hidTheFix") || ctx.has("vagueToManager") || ctx.has("silentFilter")
            || ctx.has("skippedNotes") || ctx.has("killedTheirJob");

          const open = "You get in. Overnight, the program shaved 1.2 min off delivery estimates for millions of orders. Nobody outside your team will ever notice.";
          const mid = carried.length ? ` Behind that number: ${oxford(carried)}.` : "";
          const line = hid
            ? " The CEO's demo goes fine. Some of what's holding up that 1.2 minutes is something you'd rather nobody audited."
            : " The CEO's demo goes fine, and nothing under that number is something you'd have to explain away.";
          const close = " Somewhere across the city, a hungry person got a slightly more accurate delivery estimate. That was your day.";
          return open + mid + line + close;
        },
        stat: (ctx) => {
          const debts = [
            ctx.has("shippedHiddenDowngrade"), ctx.has("buriedRisk"), ctx.has("cherryPicked"),
            ctx.has("hidTheFix"), ctx.has("vagueToManager"), ctx.has("silentFilter"),
            ctx.has("skippedNotes"), ctx.has("killedTheirJob")
          ].filter(Boolean).length;
          return debts >= 3
            ? { label: "Shipped with ghosts", tone: "bad" }
            : debts === 0
              ? { label: "Quiet win", tone: "good" }
              : { label: "Shipped", tone: "neutral" };
        },
        choices: [] }
    }
  },
  law: {
    intro: "You're a second-year associate at a big NYC law firm, on the team that handles company takeovers. Your client is buying a $300M trucking company. Signing is Friday. Today: hunt for hidden problems in that company, and draft the contract.",
    start: "s1",
    scenes: {
      s1: { time: "8:30 AM",
        scene: "The partner forwarded a 340-page draft from the other side's lawyers at 2 AM: 'Mark your changes. Point out anything scary. By 6 PM.' You have ten hours to read, mark up, and think.",
        stat: { label: "340 pages", tone: "bad" },
        choices: [
          { text: "Read cover to cover, marking as you go. Slowest, safest.", mins: 150, shows: "++careful", sets: { readCover: true }, next: "s2_solo" },
          { text: "Skim first, then read the risky parts closely — promises, payout limits, conditions.", mins: 60, shows: "+business +digs", sets: { skimmedRisky: true }, next: "s2_solo" },
          { text: "Split it with the other junior lawyer. You take promises, she takes conditions.", mins: 50, shows: "+together +business", sets: { split: true }, next: "s2_shared" }
        ] },
      s2_solo: { time: "10:15 AM",
        scene: (ctx) => (ctx.has("readCover")
          ? "Still on page 180 when you hit it — the cancel clause. "
          : "You go straight at the cancel clause. ")
          + "The part that lets your client back out if the deal goes bad. It doesn't cover anything the government does — and the government is investigating this company right now. So if that kills the deal, your client still has to buy.",
        stat: { label: "Real risk", tone: "bad" },
        choices: [
          { text: "Point it out clearly in your edits. Say we want that gap closed.", mins: 20, shows: "+leads +honest", sets: { flaggedGap: true }, next: "s3" },
          { text: "Note it but don't push. Your boss will decide.", mins: 8, shows: "-leads", mark: { id: "softFlag", note: "a government-risk gap you noted but didn't push on" }, next: "s3" },
          { text: "Push hard in your edits, plus a one-page note on why.", mins: 45, shows: "++leads +driven", sets: { pushedGap: true }, next: "s3" }
        ] },
      s2_shared: { time: "10:15 AM",
        scene: "The other junior lawyer messages: 'Seller's promises look clean. But the cancel clause doesn't cover government action — and this company is being investigated. Thoughts?' You both know the file. Fast.",
        stat: { label: "You saw it together", tone: "good" },
        choices: [
          { text: "'Flag it. Say we want that gap closed. I'll write the wording.'", mins: 25, shows: "+leads +together", sets: { flaggedGap: true }, next: "s3" },
          { text: "'Note it, let the boss decide. She may want to give this one up.'", mins: 8, shows: "-leads", mark: { id: "softFlag", note: "a government-risk gap you punted to the boss" }, next: "s3" },
          { text: "'Push hard on it — I'll write the one-page note now.'", mins: 40, shows: "++leads +driven", sets: { pushedGap: true }, next: "s3" }
        ] },
      s3: { time: "11:30 AM",
        scene: "A first-year asks what the 'seller's promises' section really does — the part where the seller swears the company is what they claim. Explaining properly takes 15 minutes. Nobody explained it to you either; you learned by getting yelled at.",
        stat: { label: "Teach or push through", tone: "neutral" },
        choices: [
          { text: "Sit with her 15 min. Give her the explanation you wish you got.", mins: 15, shows: "++warm +together", sets: { taughtJunior: true }, next: "s4" },
          { text: "Send her a short note from an old deal. Self-serve.", mins: 5, shows: "-warm", sets: { sentOldNote: true }, next: "s4" },
          { text: "'I'll explain over lunch, remind me.'", mins: 3, shows: "+together", mark: { id: "blewOff", note: "a first-year you waved off with 'remind me at lunch'" }, next: "s4" }
        ] },
      s4: { time: "12:45 PM",
        scene: "The client's own top lawyer calls: 'Is this deal safe to sign Friday? The board wants a yes or no.' You've been on the deal a month. There is no clean yes. Nothing is ever fully safe.",
        stat: { label: "Client wants certainty", tone: "bad" },
        choices: [
          { text: "'It's safe to sign, with three points I'll email you in an hour.' Then send them.", mins: 60, shows: "+leads +honest", sets: { threePointYes: true }, next: "s5" },
          { text: "'Yes — the risks are standard for a deal this size.'", mins: 5, shows: "-honest -careful", mark: { id: "flatYes", note: "a flat 'yes, it's fine' to a client who should have heard the three points" }, next: "s5" },
          { text: "'I need to check with my partner before I give you an answer.'", mins: 10, shows: "+safe -leads", sets: { punted: true }, next: "s5" }
        ] },
      s5: { time: "1:45 PM",
        scene: "Old files turn up a quiet side deal nobody mentioned — the company promised one seller exclusive rights for 20 years. If it holds, it kills half the savings your client is paying for. Your client has never seen it.",
        stat: { label: "Maybe a deal-breaker", tone: "bad" },
        choices: [
          { text: "Tell your boss immediately. Don't touch the client yet.", mins: 10, shows: "++honest", sets: { escalated: true }, next: "s6" },
          { text: "Ask their lawyers about it first. It may have been cancelled.", mins: 25, shows: "+digs +careful", sets: { askedOtherSide: true }, next: "s6" },
          { text: "Edit the main contract to exclude it. Don't raise it now.", mins: 35, shows: "--honest", mark: { id: "buried", note: "a 20-year side deal you edited around instead of raising" }, next: "s6" }
        ] },
      s6: { time: "3:00 PM",
        scene: "Your boss reviews your work: 'Fine. Now sit in on a 30-min call about something else — I need someone taking notes.' Different client, different deal, no context. Your edits are 40% done.",
        stat: { label: "Not your deal", tone: "neutral" },
        choices: [
          { text: "Attend, take notes, half-work your edits in the background.", mins: 60, shows: "-careful", sets: { halfNotes: true }, next: "s7" },
          { text: "Attend, full attention. The edits can slip an hour.", mins: 60, shows: "-leads", sets: { fullNotes: true }, next: "s7" },
          { text: "'I'd love to, but my edits are due at 6 — can a first-year take it?'", mins: 5, shows: "+leads", sets: { duckedNotes: true }, next: "s7" }
        ] },
      s7: { time: "4:30 PM",
        scene: "The other side emails: 'Your limit on payouts is unreasonable. Raise it to 30% by tomorrow morning or we walk.' They won't walk. Everyone knows they won't walk. But the email is on record.",
        stat: { label: "Just pressure", tone: "neutral" },
        choices: (ctx) => {
          const arr = [
            { text: "Reply calmly, restate your position, don't move.", mins: 15, shows: "++calm +leads", sets: { heldPayout: true } },
            { text: "Call your boss. This is above your level to answer.", mins: 10, shows: "+together +safe", sets: { escalatedPayout: true } },
            { text: "Reply giving a little (20%) to look reasonable.", mins: 12, shows: "-leads", mark: { id: "cavedPayout", note: "a 20% payout concession you gave to a threat everyone knew was empty" } }
          ];
          return arr;
        },
        next: (flags, ctx) => (ctx && ctx.has && ctx.has("buried")) || flags.buried ? "s8_exposed" : "s8" },
      s8: { time: "5:45 PM",
        scene: "The client's own lawyer calls back: 'The board is nervous — send me a one-page risk note tonight. Plain English, no lawyer words.' Your drafts are long and full of lawyer words. Not one page. Not plain English.",
        stat: { label: "Translate for humans", tone: "neutral" },
        choices: (ctx) => {
          const arr = [
            { text: "Write from scratch — three risks, one paragraph each, no lawyer words.", mins: 60, shows: "+careful +driven", sets: { noteFromScratch: true }, next: "s9" },
            { text: "Trim your existing note. Faster, but still lawyer-y.", mins: 25, shows: "-driven -careful", sets: { noteTrimmed: true }, next: "s9" },
            { text: "Send a bullet list — top 5 risks, one line each.", mins: 15, shows: "+flexible", sets: { noteBullets: true }, next: "s9" }
          ];
          if (ctx.has("flatYes"))
            arr.push({ text: "Write from scratch, and open with the three points you should've named at noon.", mins: 65, shows: "+honest +careful +driven", mark: { id: "cameClean", note: "a note that walked the client back from your flat 'yes' at noon" }, next: "s9" });
          return arr;
        } },
      s8_exposed: { time: "5:45 PM",
        scene: "The other side found the side deal you tried to bury and just quoted it back at you. Your boss walks in, quiet: 'Was there a side deal I don't know about?' The board also wants a one-page risk note tonight.",
        stat: { label: "You should've told her", tone: "bad" },
        choices: [
          { text: "'Yes — I found it this morning and should have brought it to you. Here's what I know.'", mins: 12, shows: "++honest", odds: 3, sets: { ownedBury: true, noteFromScratch: true }, next: "s9" },
          { text: "'They're overstating it. My edits handle it.'", mins: 6, shows: "--honest", odds: 0.25, mark: { id: "doubledDown", note: "a lie you doubled down on when your boss asked you to your face" }, sets: { noteTrimmed: true }, next: "s9" },
          { text: "'I flagged it in my edits. But I should have told you. Sorry.'", mins: 10, shows: "-honest", sets: { ownedBury: true, noteBullets: true }, next: "s9" }
        ] },
      s9: { time: "7:15 PM",
        scene: "You catch a typo in a definition that changes the meaning — 'net of taxes' vs 'net of tax.' Small in words, huge in dollars. It's on your side's draft. Fixing it late looks sloppy. Not fixing it might cost the client $4M.",
        stat: { label: "Your team's mistake", tone: "bad" },
        choices: [
          { text: "Tell your boss immediately, own it, fix it in the next round.", mins: 15, shows: "++honest +careful", sets: { ownedTypo: true }, next: "s10" },
          { text: "Quietly fix it in the next round. Hope the other side doesn't notice.", mins: 20, shows: "-honest +careful", mark: { id: "slippedTypo", note: "a $4M typo you slipped into the next round without telling anyone" }, next: "s10" },
          { text: "Leave it. It's ambiguous either way — don't draw attention.", mins: 2, shows: "-honest -careful", odds: 0.25, mark: { id: "leftTypo", note: "a $4M typo you left in the file" }, next: "s10" }
        ] },
      s10: { time: "9:30 PM",
        scene: "Your boss drops a stack of printouts on your desk: 'Redo the section on what has to be true before we sign — I don't like it. By 9 AM.' No other guidance. It's a four-hour job.",
        stat: { label: "Vague rework", tone: "bad" },
        choices: [
          { text: "Start now, work till it's done, sleep at 2 AM.", mins: 180, shows: "++driven", sets: { reworkCold: true }, next: "s11" },
          { text: "Ask her one question first: 'What specifically bothered you?'", mins: 120, shows: "+digs +together", sets: { reworkAimed: true }, next: "s11" },
          { text: "Do a rough version tonight, polish at 7 AM tomorrow.", mins: 100, shows: "+flexible", sets: { reworkRough: true }, next: "s11" }
        ] },
      s11: { time: "11:45 PM",
        scene: "Still at your desk. You realize you haven't spoken to your family in three days. Your mother messages: 'Hey — everything okay?' You have 45 minutes of work left. She'll be asleep by then.",
        stat: { label: "Small human moment", tone: "neutral" },
        choices: [
          { text: "Call her for 5 min now. The work will wait 5 min.", mins: 6, shows: "+warm", sets: { calledMom: true }, next: "s12" },
          { text: "Reply: 'All good, will call tomorrow.' Get back to it.", mins: 2, shows: "+driven", sets: { textedMom: true }, next: "s12" },
          { text: "Ignore it. Deal with it tomorrow when you're less tired.", mins: 0, shows: "-warm", odds: 0.25, mark: { id: "ignoredMom", note: "a 'hey — you okay?' from your mother you left on read" }, next: "s12" }
        ] },
      s12: { time: "9:15 AM (Fri)",
        scene: (ctx) => {
          const threads = [];
          // government-risk thread
          if (ctx.has("pushedGap"))
            threads.push("a government-risk gap you wrote a one-pager on");
          else if (ctx.has("flaggedGap"))
            threads.push("a cancel-clause gap you marked for her to see");
          else if (ctx.has("softFlag"))
            threads.push("a government-risk gap you noted but didn't fight for");
          // side-deal thread (moral)
          if (ctx.has("ownedBury"))
            threads.push("a side deal you tried to bury and owned when she asked");
          else if (ctx.has("doubledDown"))
            threads.push("a side deal you lied to your boss about twice");
          else if (ctx.has("buried"))
            threads.push("a 20-year side deal the other side pulled out of the file");
          else if (ctx.has("escalated"))
            threads.push("a side deal you walked to your boss the minute you saw it");
          else if (ctx.has("askedOtherSide"))
            threads.push("a side deal you quietly chased down with their lawyers");
          // client-answer thread (moral)
          if (ctx.has("cameClean"))
            threads.push("a flat 'yes' at noon you walked the client back from by 6");
          else if (ctx.has("flatYes"))
            threads.push("a 'yes, it's fine' the board will read as a promise");
          else if (ctx.has("threePointYes"))
            threads.push("a 'yes' with three named points behind it");
          else if (ctx.has("punted"))
            threads.push("a client question you handed up to your partner");
          // typo (moral)
          if (ctx.has("ownedTypo"))
            threads.push("a $4M typo you caught and owned");
          else if (ctx.has("slippedTypo"))
            threads.push("a $4M typo you slipped into the next round");
          else if (ctx.has("leftTypo"))
            threads.push("a $4M typo sitting in the file with your initials on the page");
          // payout
          if (ctx.has("cavedPayout"))
            threads.push("a 20% payout concession on a threat everyone knew was empty");
          // first-year
          if (ctx.has("blewOff"))
            threads.push("a first-year still waiting on the lunch you never had");
          else if (ctx.has("taughtJunior"))
            threads.push("a first-year you sat with for fifteen minutes");
          // mom
          if (ctx.has("ignoredMom"))
            threads.push("a 'you okay?' from your mother you left on read");
          else if (ctx.has("calledMom"))
            threads.push("a five-minute call to your mother squeezed in at midnight");

          // CRAFT THREADS — how the draft underneath actually got built.
          const craft = [];
          if (ctx.has("readCover"))
            craft.push("read end to end before a single edit landed");
          else if (ctx.has("skimmedRisky"))
            craft.push("skimmed first and gutted on the risky sections");
          else if (ctx.has("split"))
            craft.push("split down the middle with the other junior");
          if (ctx.has("heldPayout"))
            craft.push("a payout limit you held under pressure");
          else if (ctx.has("escalatedPayout"))
            craft.push("a payout fight you walked up to your partner");
          if (ctx.has("noteFromScratch"))
            craft.push("a risk note rewritten from scratch in plain English");
          else if (ctx.has("noteBullets"))
            craft.push("a risk note boiled down to five bullets");
          else if (ctx.has("noteTrimmed"))
            craft.push("a risk note trimmed from your lawyer-y draft");
          if (ctx.has("reworkAimed"))
            craft.push("a rework you aimed by asking her what she actually hated");
          else if (ctx.has("reworkRough"))
            craft.push("a rough rework tonight, polish before her 9 AM");
          else if (ctx.has("reworkCold"))
            craft.push("a four-hour rework started cold and finished at 2 AM");

          const hid = ctx.has("buried") && !ctx.has("ownedBury")
            || ctx.has("doubledDown")
            || ctx.has("flatYes") && !ctx.has("cameClean")
            || ctx.has("slippedTypo") || ctx.has("leftTypo")
            || ctx.has("cavedPayout")
            || ctx.has("softFlag") && !ctx.has("pushedGap") && !ctx.has("flaggedGap");

          const opener = "Signing day. You're in the room but you don't speak — partners speak. Documents get signed. Someone shakes hands.";
          const middle = threads.length
            ? ` Your edits are somewhere in the 340 pages that just became legally binding on a $300M deal, and you walk out with ${oxford(threads)}.`
            : " Your edits are somewhere in the 340 pages that just became legally binding on a $300M deal.";
          const built = craft.length
            ? ` The draft underneath was ${oxford(craft)}.`
            : "";
          const close = hid
            ? " In a year, if someone pulls the file and reads it carefully, they'll find something you were hoping nobody looked at too closely. Or they won't, and you'll never know it mattered."
            : " In a year, if a fight breaks out over that clause you flagged, someone will pull the file and see your name on it. Or they won't, and you'll never know it mattered.";
          return opener + middle + built + close;
        },
        stat: (ctx) => {
          const debts = [
            ctx.has("buried") && !ctx.has("ownedBury"),
            ctx.has("doubledDown"),
            ctx.has("flatYes") && !ctx.has("cameClean"),
            ctx.has("slippedTypo"),
            ctx.has("leftTypo"),
            ctx.has("cavedPayout"),
            ctx.has("ignoredMom"),
            ctx.has("softFlag") && !ctx.has("pushedGap") && !ctx.has("flaggedGap"),
            ctx.has("blewOff")
          ].filter(Boolean).length;
          return debts >= 3
            ? { label: "The bill comes due", tone: "bad" }
            : debts === 0
              ? { label: "Deal closed clean", tone: "good" }
              : { label: "Deal closed", tone: "neutral" };
        },
        choices: [] }
    }
  },
  chef: {
    intro: "You're the head chef of a fine dining restaurant in NYC. One star. 68 diners booked tonight, including a food critic your publicist won't name. Service starts at 7. Right now it's 9 AM and nothing is prepped.",
    start: "s1",
    scenes: {
      s1: { time: "9:00 AM",
        scene: "The fish delivery is on the counter — sea bass for tonight's main course. You smell it. It's not fresh. This is your supplier of five years, and 68 diners are depending on it.",
        stat: { label: "Bad fish", tone: "bad" },
        choices: [
          { text: "Call the supplier, refuse the delivery, demand fresh by 2 PM.", mins: 20, shows: "++leads +careful", next: "s2_wait" },
          { text: "Accept it. Cook it hotter to hide it. Nobody will know.", mins: 5, shows: "--honest -careful", odds: 0.25, next: "s2_hidden" },
          { text: "Refuse it. Redesign the main course around what's in the big fridge.", mins: 45, shows: "+original +flexible +careful", next: "s2_pivot" }
        ] },
      s2_wait: { time: "10:15 AM",
        scene: "The supplier promised fresh fish by 2 PM, taken off the bill. Now your sous chef — your number two — doesn't show up and won't answer his phone. Six hours of prep, nobody to do it.",
        stat: { label: "Sous chef missing", tone: "bad" },
        choices: [
          { text: "Split his work across your junior cooks. Cover his stations yourself if needed.", mins: 30, shows: "+driven +hands +leads", next: "s3" },
          { text: "Call your former sous chef who owes you a favor. Beg her to come in for one night.", mins: 15, shows: "++together", next: "s3" },
          { text: "Simplify the menu. Kill two dishes. Nobody notices what isn't there.", mins: 20, shows: "+flexible +safe", next: "s3" }
        ] },
      s2_hidden: { time: "10:15 AM",
        scene: "The fish is in the big fridge. Now your sous chef doesn't show up and won't answer his phone. Six hours of prep, nobody to do it — and 68 diners riding on fish you know isn't right.",
        stat: { label: "Two problems, one lie", tone: "bad" },
        choices: [
          { text: "Come to your senses. Refuse the fish, redesign around the fridge, split the prep.", mins: 60, shows: "+honest +driven +flexible", next: "s3" },
          { text: "Push through. Cover his stations yourself and hope the fish holds.", mins: 35, shows: "-honest -careful", odds: 0.25, next: "s3" },
          { text: "Kill the fish dish and two others. A tight, honest menu tonight.", mins: 30, shows: "+honest +flexible", next: "s3" }
        ] },
      s2_pivot: { time: "10:15 AM",
        scene: "You've redesigned around the big fridge — a lamb main instead. Then your sous chef doesn't show up and won't answer his phone. He was doing the starter bites, pasta, and two sauces.",
        stat: { label: "Sous chef missing", tone: "bad" },
        choices: [
          { text: "Split his work across your junior cooks. Cover his stations yourself if needed.", mins: 30, shows: "+driven +hands +leads", next: "s3" },
          { text: "Call your former sous chef who owes you a favor. Beg her to come in for one night.", mins: 15, shows: "++together", next: "s3" },
          { text: "Simplify further. Two mains only tonight. The cleanest menu wins.", mins: 25, shows: "+safe +flexible", next: "s3" }
        ] },
      s3: { time: "11:30 AM",
        scene: "The owner drops by: 'A regular is bringing his wife tonight — she can't eat gluten, it makes her seriously ill. There's a big-Instagram couple on table 4 we must impress. And six tables want the full tasting menu.' None of this was on the sheet.",
        stat: { label: "Owner surprises", tone: "bad" },
        choices: [
          { text: "Design a gluten-free version of every course tonight, for one table.", mins: 90, shows: "++driven +warm", next: "s4" },
          { text: "Simplify: pick 3 courses she can eat, serve them separately.", mins: 40, shows: "+careful", next: "s4" },
          { text: "Refuse the extra tasting menus, do the gluten-free table, ignore table 4.", mins: 35, shows: "+leads", next: "s4" }
        ] },
      s4: { time: "12:45 PM",
        scene: "You catch your youngest cook slicing garlic while checking his phone. He cuts his thumb — deep. He's bleeding on the board. Two hours from service, and he's your only garlic prep.",
        stat: { label: "Blood on the board", tone: "bad" },
        choices: [
          { text: "Send him to the pharmacy. Bandage it properly. Back in 45 min if he can hold a knife.", mins: 50, shows: "+warm +careful", sets: { caredForCook: true }, next: "s5" },
          { text: "Bandage him yourself. Back to the station in 15 min.", mins: 15, shows: "-warm +hands", next: "s5" },
          { text: "Send him home. Take his prep yourself, add 2 hours to your day.", mins: 120, shows: "+warm +driven +hands", next: "s5" }
        ] },
      s5: { time: "2:00 PM",
        scene: "Yesterday's Yelp review lands: 3 stars, 'overrated, cold pasta, rude waiter.' It's from table 12. You remember table 12 — the pasta was sent back once and remade. Your team did nothing wrong.",
        stat: { label: "Unfair review", tone: "bad" },
        choices: [
          { text: "Reply politely, apologise, invite him back for dinner on the house.", mins: 12, shows: "+business +warm", next: "s6" },
          { text: "Reply publicly, defend the team, correct the record.", mins: 20, shows: "+leads -calm", next: "s6" },
          { text: "Ignore it. Focus on tonight.", mins: 0, shows: "+calm", next: "s6" }
        ] },
      s6: { time: "3:30 PM",
        scene: "Fresh fish arrives — but only 12 kg. You need 15. That's enough for 60 of 68 diners if you serve smaller portions. The alternative is switching 8 diners to a different main mid-service.",
        stat: { label: "12 kg for 68", tone: "bad" },
        choices: [
          { text: "Serve slightly smaller portions across the board. Nobody notices 15%.", mins: 10, shows: "-honest +business", next: "s7" },
          { text: "Offer the last 8 diners a free upgrade to the tasting menu instead.", mins: 20, shows: "+original +warm", next: "s7" },
          { text: "Save the fish for tasting-menu tables and VIPs. Put the rest on chicken.", mins: 25, shows: "+business -warm", next: "s7" }
        ] },
      s7: { time: "5:00 PM",
        scene: "Staff dinner before service. Morale is low — everyone knows about the sous chef. You sit down with the team for 15 minutes. This is the last calm moment of the day.",
        stat: { label: "Team is watching", tone: "neutral" },
        choices: [
          { text: "Address it head-on: 'One down. We cover for each other. We serve 68 tonight.'", mins: 10, shows: "++leads +honest" },
          { text: "Say nothing. Eat. Move on. They know the drill.", mins: 3, shows: "-together -leads" },
          { text: "Ask each cook: 'Anything you need from me tonight?' Then answer.", mins: 15, shows: "+warm +together" }
        ],
        next: (flags) => flags.caredForCook ? "s8_backed" : "s8" },
      s8: { time: "7:45 PM",
        scene: "45 minutes into service. Orders are stacking up. You spot a plate about to leave — the sauce has split and looks wrong. The waiter is already reaching for it.",
        stat: { label: "Split sauce", tone: "bad" },
        choices: [
          { text: "'Stop.' Take the plate back, remake it in 4 minutes. The table waits.", mins: 5, shows: "++careful +leads", odds: 3, next: "s9" },
          { text: "Wipe the split and send it. The table won't notice.", mins: 1, shows: "-careful -honest", odds: 0.25, next: "s9" },
          { text: "Send it, tell the waiter to plate it in front of the guest so it looks fresh.", mins: 3, shows: "-honest -careful", odds: 0.25, next: "s9" }
        ] },
      s8_backed: { time: "7:45 PM",
        scene: "45 minutes into service. Your youngest cook — bandaged thumb and all — is holding the garlic and sauce station like he's got something to prove. He catches a split sauce before it leaves the kitchen: 'Chef, this one's off.' You didn't have to see it.",
        stat: { label: "Team caught it", tone: "good" },
        choices: [
          { text: "'Good eye. Remake it. Four minutes.'", mins: 5, shows: "+leads +careful +together", odds: 3, next: "s9" },
          { text: "Take it over yourself and remake it faster.", mins: 4, shows: "+hands -together", next: "s9" },
          { text: "'Send it — the table won't notice.'", mins: 1, shows: "--careful", odds: 0.25, next: "s9" }
        ] },
      s9: { time: "9:00 PM",
        scene: "Table 4 sends the fish back: 'too salty.' You taste the sauce. It's fine — aged fish just tastes sharper, that's not salt. But they're the customer.",
        stat: { label: "Not actually wrong", tone: "neutral" },
        choices: [
          { text: "Send out a new course, apologise, take the dish off the bill.", mins: 10, shows: "+warm", next: "s10" },
          { text: "Come out yourself, explain the flavour, offer to remake it.", mins: 8, shows: "+leads +together", next: "s10" },
          { text: "Remake it milder. Don't argue. Keep the orders moving.", mins: 6, shows: "+calm", next: "s10" }
        ] },
      s10: { time: "10:30 PM",
        scene: "Two hours in, 22 diners still to go. Table 9 — you think that's the critic — ordered the tasting menu. Every course out of that kitchen for the next 90 minutes goes to that table. You could plate them yourself.",
        stat: { label: "Critic's tasting", tone: "neutral" },
        choices: [
          { text: "Serve every course yourself. Slower service for other tables.", mins: 60, shows: "+careful -together +hands", next: "s11" },
          { text: "Trust your cooks. Check each plate before it leaves the kitchen.", mins: 25, shows: "+together +leads", next: "s11" },
          { text: "Serve the two showpiece courses yourself, let the cooks handle the rest.", mins: 35, shows: "+business", next: "s11" }
        ] },
      s11: { time: "12:15 AM",
        scene: "Last table left 20 minutes ago. Kitchen closed. You talk the team through it — 4 minutes, standing up. One cook is nearly crying (overcooked a duck). One is grinning (nailed his first solo sauce).",
        stat: { label: "Team talk", tone: "neutral" },
        choices: [
          { text: "Praise the win publicly. Take the cook who made the mistake aside privately.", mins: 12, shows: "+warm +leads", next: "s12" },
          { text: "Address everything to the whole team. Honest, no favourites.", mins: 15, shows: "+honest", next: "s12" },
          { text: "Just say 'good service, get home safe.' Full talk tomorrow.", mins: 3, shows: "-leads", next: "s12" }
        ] },
      s12: { time: "1:40 AM",
        scene: "You lock up. In the cab home you check Instagram — table 4 posted the fish course. 'Best in the city.' No mention of sending it back. You laugh once, quietly. Tomorrow: prep at 9, brunch at noon, dinner at 7. Six more days like this before your one day off. You wouldn't trade it for anything, most days.",
        stat: { label: "Service done", tone: "good" },
        choices: [] }
    }
  },
  pilot: {
    intro: "You're the captain of a passenger jet. 162 people are trusting you to get them home safe. Two flights today: Denver to Chicago this morning, then New York tonight. It's 5:30 AM — report time. Your co-pilot is already at the gate.",
    start: "s1",
    scenes: {
      s1: { time: "5:45 AM",
        scene: "You read the weather. A line of storms is sitting right over Chicago, where you land. The forecast says they clear in about two hours. Your flight gets there in two and a half. It's close.",
        stat: { label: "Storms over Chicago", tone: "bad" },
        choices: [
          { text: "Take extra fuel. Enough to circle for an hour if the storms are slow to clear.", mins: 15, shows: "++safe +careful", sets: { extraFuel: true }, next: "s2" },
          { text: "Fly with the normal fuel. The forecast says it clears — trust it.", mins: 5, shows: "--safe", odds: 0.25, next: "s2" },
          { text: "Push the departure back 45 minutes. Let the worst of it move through first.", mins: 45, shows: "+safe +flexible", next: "s2" }
        ] },
      s2: { time: "6:20 AM",
        scene: "Before anyone boards, you walk a full lap around the plane — your own eyes on every part. Near the tail you find a small dent you don't remember. It might be nothing. It might be a bird strike from the last flight.",
        stat: { label: "Dent on the tail", tone: "bad" },
        choices: [
          { text: "Call a mechanic to check it and sign it off. Even if it delays boarding.", mins: 30, shows: "++careful +safe", next: "s3" },
          { text: "It looks minor. Note it in the logbook and fly.", mins: 5, shows: "--careful -safe", odds: 0.25, next: "s3" },
          { text: "Photograph it, ask the mechanic by radio, and do exactly what they say.", mins: 15, shows: "+careful +together", next: "s3" }
        ] },
      s3: { time: "7:10 AM",
        scene: "Boarding. A flight attendant leans into the cockpit: a passenger in 14C is shaking and sweating. First time flying, terrified, asking to get off the plane.",
        stat: { label: "Scared passenger", tone: "neutral" },
        choices: [
          { text: "Step back into the cabin. Talk to him yourself for two minutes, calmly.", mins: 10, shows: "++warm +calm", sets: { calmedPax: true }, next: "s4" },
          { text: "Send word that you'll keep the ride smooth — but stay in your seat, you're busy.", mins: 2, shows: "-warm", next: "s4" },
          { text: "Let him leave if he wants. Never fly someone who's begging to get off.", mins: 8, shows: "+safe", next: "s4" }
        ] },
      s4: { time: "7:45 AM",
        scene: "Takeoff roll. Still early, still slow, speed building down the runway. A warning light blinks once — then goes dark. The engines sound fine. You have a second to decide.",
        stat: { label: "A light blinks", tone: "bad" },
        choices: [
          { text: "Stop. You're still slow — pull up, taxi back, get it checked.", mins: 40, shows: "++safe" },
          { text: "Keep going. One blink, engines fine — sort it out in the air if it returns.", mins: 0, shows: "--safe" },
          { text: "Keep going, but have your co-pilot watch that system every second.", mins: 0, shows: "-safe +together" }
        ],
        next: (flags) => flags.extraFuel ? "s5_fuel" : "s5_tight" },
      s5_fuel: { time: "9:30 AM",
        scene: "Near Chicago now. The storms are still parked over the airport — the forecast was wrong. But you took the extra fuel. You can circle and wait, or turn for another city. About 50 minutes of flying in the tank to play with.",
        stat: { label: "Forecast was wrong", tone: "neutral" },
        choices: [
          { text: "Circle and wait. Give the storm 30 minutes to move, then decide.", mins: 30, shows: "+calm", next: "s6" },
          { text: "Turn for St. Louis now. Land, refuel, wait it out on the ground.", mins: 40, shows: "++safe", next: "s6" },
          { text: "Ask air traffic control for the first gap and dive for it.", mins: 10, shows: "--safe", odds: 0.25, next: "s6" }
        ] },
      s5_tight: { time: "9:30 AM",
        scene: "Near Chicago now. The storms are still parked over the airport — the forecast was wrong. You flew with normal fuel, so there's little room to circle. This is the margin you chose not to leave yourself.",
        stat: { label: "Low on options", tone: "bad" },
        choices: [
          { text: "Turn for St. Louis now, while you still have the fuel to do it safely.", mins: 40, shows: "++safe", next: "s6" },
          { text: "Circle and hope the storm clears in the few minutes you've got.", mins: 15, shows: "--safe -careful", odds: 0.25, next: "s6" },
          { text: "Tell control you're low on fuel and need to land first, ahead of everyone.", mins: 10, shows: "+leads", next: "s6" }
        ] },
      s6: { time: "10:40 AM",
        scene: "The storm has slid just off the airport. You line up to land. On the way down, a hard gust shoves the plane sideways, right over the runway. This landing is going to be ugly.",
        stat: { label: "Gust on the way down", tone: "bad" },
        choices: [
          { text: "Go around. Add power, climb back up, circle once, come in clean.", mins: 12, shows: "++safe" },
          { text: "Force it down. You're already low — just get it on the ground.", mins: 2, shows: "--safe -careful", odds: 0.25 },
          { text: "Hold the correction. Land if it steadies in the last seconds, go around if not.", mins: 6, shows: "+calm +hands" }
        ],
        next: (flags) => flags.calmedPax ? "s7_backed" : "s7" },
      s7: { time: "11:00 AM",
        scene: "Wheels down in Chicago. Safe. As people file off, the man from 14C walks past the cockpit — still pale, saying nothing. He made it. You'll never know if he flies again.",
        stat: { label: "Landed safe", tone: "good" },
        choices: [
          { text: "Nod to him, mean it, and turn to resetting for the next leg.", mins: 2, next: "s8" }
        ] },
      s7_backed: { time: "11:00 AM",
        scene: "Wheels down in Chicago. Safe. The man from 14C stops at the cockpit door. 'Worst two hours of my life,' he says — then almost smiles. 'Thank you for coming back to talk to me.' He's going to fly again.",
        stat: { label: "Landed safe", tone: "good" },
        choices: [
          { text: "Shake his hand, then turn to resetting for the next leg.", mins: 2, next: "s8" }
        ] },
      s8: { time: "12:30 PM",
        scene: "First flight done. Four hours until the New York leg. You're far from home, in a crew room, eating a sandwich you packed. Three weeks straight on this schedule now. You've missed a lot of dinners.",
        stat: { label: "The life between flights", tone: "neutral" },
        choices: [
          { text: "Rest properly. Feet up, eyes shut, 90 minutes. A tired pilot is a danger.", mins: 90, shows: "+safe +calm", next: "s9" },
          { text: "Call home. Fifteen minutes with your kid, then put your feet up.", mins: 20, shows: "+warm", next: "s9" },
          { text: "Grab a strong coffee and keep moving. You can sleep when you're senior.", mins: 5, shows: "+driven -safe", next: "s9" }
        ] },
      s9: { time: "5:15 PM",
        scene: "New York leg. Your co-pilot is new — second week on the job. During the climb he runs a checklist out of order and misses a step. He catches it himself, goes red, and apologizes.",
        stat: { label: "New co-pilot slips", tone: "neutral" },
        choices: [
          { text: "'You caught it. That's the job. Let's run it again together, slow.'", mins: 6, shows: "+together +calm +warm", next: "s10" },
          { text: "Take over the radios and checklists yourself for the rest of the flight.", mins: 2, shows: "-together", next: "s10" },
          { text: "Say nothing now. Mention it quietly once you're on the ground.", mins: 1, shows: "-leads", next: "s10" }
        ] },
      s10: { time: "7:40 PM",
        scene: "Coming into New York at night. Control asks you to keep your speed high and squeeze in ahead of the traffic. It would save ten minutes. But fast and heavy makes for a rushed, tight approach.",
        stat: { label: "Pressure to rush", tone: "neutral" },
        choices: [
          { text: "'Unable.' Fly a normal, steady approach at your own speed.", mins: 10, shows: "++safe +leads", next: "s11" },
          { text: "Take the fast approach. You can handle it, and the airline hates delays.", mins: 0, shows: "--safe", odds: 0.25, next: "s11" },
          { text: "Accept the speed, but warn them you'll slow early if it gets tight.", mins: 5, shows: "+flexible", next: "s11" }
        ] },
      s11: { time: "9:20 PM",
        scene: "Wheels down in New York. Everyone home safe — tonight's, and this morning's. You shut the engines off and sit for one quiet second. A hotel tonight, home tomorrow. In twelve years, seniority will let you fly days and sleep in your own bed. Tonight you walk to the hotel. You'd still rather be up there than anywhere else.",
        stat: { label: "Day done", tone: "good" },
        choices: [] }
    }
  },
  architect: {
    intro: "You're a young architect at a small studio in Portland. Today's job: design a library for a rural elementary school. Kids will use it for the next 30 years. The land is small. The budget is small. What you draw will really get built.",
    start: "s1",
    scenes: {
      s1: { time: "8:30 AM",
        scene: "You open the file. One line from the client: 'Please design a library for our kids.' You have the land size and one photo. That's it.",
        stat: { label: "Cold start", tone: "neutral" },
        choices: [
          { text: "Drive out to the school first. Half a day gone, but you'll see the site.", mins: 240, shows: "+hands +digs", sets: { visited: true }, next: "s2_site" },
          { text: "Start sketching at your desk. You've done libraries before.", mins: 20, shows: "+original -digs", next: "s2_desk" },
          { text: "Call the principal for 30 min. Ask what the kids actually need.", mins: 30, shows: "+together +digs", sets: { asked: true }, next: "s2_desk" }
        ] },
      s2_site: { time: "11:30 AM",
        scene: "You're at the school. Kids show you where they read now — under a big oak tree. Cool in the shade, hot in the sun, dust everywhere. There's no other quiet corner in the school.",
        stat: { label: "You've seen it", tone: "good" },
        choices: [
          { text: "Design a low building next to the tree. Use it for shade.", mins: 60, shows: "+original +careful", next: "s3" },
          { text: "Design a tall two-floor building on the far side. More space.", mins: 75, shows: "-warm", odds: 0.25, next: "s3" },
          { text: "Design an open room with one open side — like sitting under the tree.", mins: 55, shows: "++original", next: "s3" }
        ] },
      s2_desk: { time: "10:00 AM",
        scene: "You sketch. A neat square building, big windows, tiled roof. It looks good on paper. But you don't know whether kids will want to sit inside it.",
        stat: { label: "Nice on paper", tone: "neutral" },
        choices: [
          { text: "Send the sketch. The deadline is tight.", mins: 10, shows: "-careful", odds: 0.25, next: "s3" },
          { text: "Stop. Drive out to the site tomorrow morning.", mins: 20, shows: "+careful +hands", sets: { visited: true }, next: "s3" },
          { text: "Email the sketch to the school first. Wait for a reaction.", mins: 15, shows: "+together", next: "s3" }
        ] },
      s3: { time: "1:00 PM",
        scene: "The land has two old trees on it. Cutting them means a bigger, easier building. Keeping them means designing around their shape.",
        stat: { label: "Trees or space", tone: "neutral" },
        choices: [
          { text: "Cut both. Cleaner design. More room inside.", mins: 30, shows: "-original", next: "s4" },
          { text: "Keep both. Build around them — free natural shade.", mins: 45, shows: "++original", next: "s4" },
          { text: "Keep the big one, cut the small one.", mins: 35, shows: "+flexible", next: "s4" }
        ] },
      s4: { time: "2:30 PM",
        scene: "Your senior peeks at the drawing: 'Nice, but is this what a 7-year-old wants, or what an award jury wants?' It's a fair question.",
        stat: { label: "Who is this for?", tone: "neutral" },
        choices: [
          { text: "Redraw with small doors, low shelves, a soft floor. Built for kids.", mins: 60, shows: "+warm +driven", next: "s5" },
          { text: "Keep it. It's already good architecture.", mins: 5, shows: "+leads", next: "s5" },
          { text: "Add a small kid-height reading nook. Keep the rest.", mins: 25, next: "s5" }
        ] },
      s5: { time: "3:30 PM",
        scene: "Time to pick a roof. Three options fit the budget.",
        stat: { label: "Roof choice", tone: "neutral" },
        choices: [
          { text: "Concrete slab. Lasts 40 years. Gets hot inside in summer.", mins: 25, shows: "+safe -original", next: "s6" },
          { text: "Sloped tin roof with a wood ceiling. Cooler. Needs repair every 5 years.", mins: 30, shows: "+careful", next: "s6" },
          { text: "Sloped clay tile. Cool and beautiful. Costs 15% more.", mins: 35, shows: "+original", next: "s6" }
        ] },
      s6: { time: "4:30 PM",
        scene: "The client messages: 'Can we also add a small computer room?' No extra budget. No extra space in your plan.",
        stat: { label: "New ask", tone: "bad" },
        choices: [
          { text: "Squeeze it in. Three computers in one corner.", mins: 30, shows: "-leads", next: "s7" },
          { text: "Reply: 'Let's build the library first. Add computers later.'", mins: 10, shows: "+leads", next: "s7" },
          { text: "Reply: 'Yes, but we'd have to drop the reading porch. Your call.'", mins: 20, shows: "+honest", next: "s7" }
        ] },
      s7: { time: "5:45 PM",
        scene: "The engineer checks your drawing: 'The walls are too thin for the roof you picked.' Thicker walls means 8% less room inside.",
        stat: { label: "Engineer says no", tone: "bad" },
        choices: [
          { text: "Trust her. Thicker walls, smaller room.", mins: 40, shows: "+together +careful" },
          { text: "Switch to a lighter roof so the walls can stay thin.", mins: 60, shows: "+flexible +original" },
          { text: "Argue. You've seen thinner walls hold this roof before.", mins: 25, shows: "-careful +leads" }
        ],
        next: (flags) => flags.visited ? "s8_saw" : (flags.asked ? "s8_heard" : "s8_blind") },
      s8_saw: { time: "6:45 PM",
        scene: "You remember one thing from the site visit — a small kid asked you, 'Sir, will there be a window we can see the tree from?' Easy to forget on paper.",
        stat: { label: "The kid's question", tone: "good" },
        choices: [
          { text: "Add a big low window facing the tree. Kid-height.", mins: 30, shows: "+warm +careful", next: "s9" },
          { text: "Note it in the file for later. Focus on the main drawing.", mins: 10, shows: "-warm", odds: 0.25, next: "s9" },
          { text: "Design the whole reading corner around that one window.", mins: 60, shows: "++original +warm", next: "s9" }
        ] },
      s8_heard: { time: "6:45 PM",
        scene: "You remember something from the principal's call — the power gets flaky every afternoon in summer storms. Your design has one small window. It'll be dark inside by 3 PM.",
        stat: { label: "Unreliable power", tone: "bad" },
        choices: [
          { text: "Add three more big windows. Redo the light plan.", mins: 75, shows: "+careful +driven", next: "s9" },
          { text: "Add a skylight over the reading area.", mins: 30, shows: "+original", next: "s9" },
          { text: "Leave it. Kids can go outside if it gets dark.", mins: 5, shows: "--careful", odds: 0.25, next: "s9" }
        ] },
      s8_blind: { time: "6:45 PM",
        scene: "You realise you never checked which way the sun hits the land. The reading wall might take harsh afternoon sun straight on.",
        stat: { label: "You skipped the site", tone: "bad" },
        choices: [
          { text: "Stop. Check the map, rotate the design.", mins: 45, shows: "++careful", odds: 3, next: "s9" },
          { text: "Send it as-is. The deadline is close.", mins: 5, shows: "--careful", odds: 0.25, next: "s9" },
          { text: "Add a shade wall on the west side.", mins: 25, shows: "+flexible", next: "s9" }
        ] },
      s9: { time: "8:00 PM",
        scene: "Ready to send. One design or three?",
        stat: { label: "How much choice", tone: "neutral" },
        choices: [
          { text: "One clear design. Confident.", mins: 45, shows: "+leads", next: "s10" },
          { text: "Three options. Let the client pick.", mins: 90, shows: "+together -leads", next: "s10" },
          { text: "Two — the one you love and a cheaper backup.", mins: 65, shows: "+business", next: "s10" }
        ] },
      s10: { time: "9:00 PM",
        scene: "Video call with the client. He loves the design. Then: 'Can you put my name on the front wall? Big letters.'",
        stat: { label: "The client is happy", tone: "neutral" },
        choices: [
          { text: "Say yes. He's paying.", mins: 5, shows: "+business -leads", next: "s11" },
          { text: "Say no, kindly: 'This is the kids' library — no names on it.'", mins: 8, shows: "++leads", next: "s11" },
          { text: "Offer a small plaque near the door instead.", mins: 15, shows: "+flexible", next: "s11" }
        ] },
      s11: { time: "10:15 PM",
        scene: "You send the final drawings. Building starts in a month. You won't be there every day. Small mistakes will happen — a wall slightly off, the wrong tile colour. You'll see this building every time you drive past for the rest of your life.",
        stat: { label: "Handoff", tone: "neutral" },
        choices: [
          { text: "Plan two site visits during construction. Your time, unpaid.", mins: 20, shows: "+careful +driven +hands", next: "s12" },
          { text: "Trust the builder. Move to the next project.", mins: 3, shows: "-careful -driven", next: "s12" },
          { text: "Ask a junior to visit weekly and send photos.", mins: 10, shows: "+together", next: "s12" }
        ] },
      s12: { time: "2 years later",
        scene: "You drive past. The library is there. Kids inside, reading. One window is smaller than you drew — the builder changed it. Someone painted a mural you never designed. It's not exactly your building. But it's a real place, and 40 kids read in it every day. This is the job.",
        stat: { label: "Built", tone: "good" },
        choices: [] }
    }
  },
  econ: {
    intro: "You're a young economist at the Federal Reserve in Washington, D.C. Today: egg prices jumped 60% in one month. Your boss wants a short note by 6 PM — why it happened, and what to do. Millions of families are feeling this at the grocery store.",
    start: "s1",
    scenes: {
      s1: { time: "9:00 AM",
        scene: "Two data files land in your inbox. One from farmers, one from market traders. Your boss: 'Note by 6 PM.' You have 9 hours.",
        stat: { label: "Where to start", tone: "neutral" },
        choices: [
          { text: "Read every file top to bottom before touching a spreadsheet.", mins: 120, shows: "++careful -together", next: "s2" },
          { text: "Open the data and start making charts right away.", mins: 20, shows: "+flexible", next: "s2" },
          { text: "Call one farmer and one trader first. Real voices before numbers.", mins: 45, shows: "+together +digs", sets: { talked: true }, next: "s2" }
        ] },
      s2: { time: "10:30 AM",
        scene: "You spot the pattern. Prices rose in September, mostly in the Midwest. Two stories fit — a bird flu outbreak, or middlemen holding back supply. The numbers alone can't tell you which.",
        stat: { label: "Two stories", tone: "neutral" },
        choices: [
          { text: "Pick 'bird flu.' It's the safe answer and mostly right in past years.", mins: 5, shows: "-digs -careful", odds: 0.25, next: "s3" },
          { text: "Write both stories. Say plainly: 'We need more to be sure.'", mins: 40, shows: "+honest +safe", next: "s3" },
          { text: "Spend 30 min pulling real bird flu outbreak numbers from the government.", mins: 30, shows: "++digs +careful", sets: { checked: true }, next: "s3" }
        ] },
      s3: { time: "12:00 PM",
        scene: "Your boss walks past: 'By the way — the Treasury Secretary might mention eggs in a press conference tomorrow. Your note may go up the chain.' Pressure doesn't change the truth. It does change how carefully you write.",
        stat: { label: "It might go to the top", tone: "neutral" },
        choices: [
          { text: "Same note. Truth is truth.", mins: 5, shows: "++honest", next: "s4" },
          { text: "Soften it. Don't upset anyone.", mins: 15, shows: "-honest -leads", odds: 0.25, next: "s4" },
          { text: "Same note, plus a 3-line summary at the top for a busy reader.", mins: 20, shows: "+honest +careful", next: "s4" }
        ] },
      s4: { time: "1:30 PM",
        scene: "Lunch. A senior tells you: 'Last year the government asked us to call rising prices \"temporary.\" It wasn't. We looked bad.' You'll get the same pressure to sound calm this time.",
        stat: { label: "Sound calm or be right", tone: "bad" },
        choices: [
          { text: "Write 'temporary' if that's what they want.", mins: 10, shows: "--honest", odds: 0.25, next: "s5" },
          { text: "Write what the data says: 'likely high for 3 months.'", mins: 20, shows: "+honest +leads", next: "s5" },
          { text: "Show two paths — 'if X, temporary; if Y, longer.' Let the reader judge.", mins: 35, shows: "+honest +careful", next: "s5" }
        ] },
      s5: { time: "3:00 PM",
        scene: "You need one number: how much will eggs push overall prices up next month? Your model gives a range — 0.3% to 0.8%. Small numbers, big country.",
        stat: { label: "Pick a number", tone: "neutral" },
        choices: [
          { text: "Pick 0.5%, the middle. Simple.", mins: 5, shows: "-careful", next: "s6" },
          { text: "Show the full range. Honest about what you don't know.", mins: 30, shows: "++honest", odds: 3, next: "s6" },
          { text: "Pick 0.3%. Sounds better in headlines.", mins: 5, shows: "--honest", odds: 0.25, next: "s6" }
        ] },
      s6: { time: "4:00 PM",
        scene: "You spot something odd. The farm file shows egg stocks in storage are normal. So supply isn't actually down — prices rose because the middlemen got nervous. That's a completely different story.",
        stat: { label: "The story just changed", tone: "bad" },
        choices: [
          { text: "Rewrite the whole note with the new story. 2 hours of work.", mins: 120, shows: "+driven +digs", next: "s7" },
          { text: "Add a short paragraph about the middlemen. Keep the main story.", mins: 25, shows: "+safe", next: "s7" },
          { text: "Ignore it. One file could be wrong. Stay with bird flu.", mins: 3, shows: "--digs", odds: 0.25, next: "s7" }
        ] },
      s7: { time: "5:00 PM",
        scene: "Your boss reads a draft: 'The recommendation is missing. What should we actually do?' You have to suggest an action.",
        stat: { label: "Recommend something", tone: "neutral" },
        choices: [
          { text: "'Let it settle. Prices usually come back within 2 months.'", mins: 10, shows: "+safe +calm" },
          { text: "'The government should release eggs from its own storage this week.'", mins: 20, shows: "+leads -safe" },
          { text: "'We need one more week to decide.'", mins: 8, shows: "++safe -leads" }
        ],
        next: (flags) => flags.talked ? "s8_voices" : "s8_solo" },
      s8_voices: { time: "5:45 PM",
        scene: "You have real quotes from your morning calls. One farmer told you: 'We get 50 cents. Stores sell at $4. The middlemen are eating the gap.' That one line makes the note come alive.",
        stat: { label: "Real voice", tone: "good" },
        choices: [
          { text: "Add the quote to the note. A human voice in an official note.", mins: 10, shows: "+original", next: "s9" },
          { text: "Keep it formal. Quotes look unprofessional.", mins: 3, shows: "-original", next: "s9" },
          { text: "Put the quote in the top summary. It hits harder there.", mins: 12, shows: "+original +business", next: "s9" }
        ] },
      s8_solo: { time: "5:45 PM",
        scene: "You realise you never spoke to a single farmer or trader today. Your note is entirely from spreadsheets. It reads a bit dry.",
        stat: { label: "All spreadsheet, no people", tone: "neutral" },
        choices: [
          { text: "Call one farmer now, quickly. Add one line.", mins: 25, shows: "+together +driven", next: "s9" },
          { text: "Send it as-is. You're an economist, not a journalist.", mins: 3, shows: "-together", next: "s9" },
          { text: "Ask a colleague to read the tone before you send.", mins: 20, shows: "+together", next: "s9" }
        ] },
      s9: { time: "6:30 PM",
        scene: "You send it. Twenty minutes later, a senior messages: 'One page. Plain English. For the Secretary.' It's 6:50 PM and your draft is full of complicated words.",
        stat: { label: "Surprise ask", tone: "bad" },
        choices: [
          { text: "Rewrite it carefully yourself. 90 minutes.", mins: 90, shows: "+careful +driven", next: "s10" },
          { text: "Ask a writer at work to put it in plain words. You handle the substance.", mins: 40, shows: "+together", next: "s10" },
          { text: "Send a rough plain-English version. Fix it tomorrow.", mins: 20, shows: "-careful", next: "s10" }
        ] },
      s10: { time: "9:15 PM",
        scene: "On the subway home you see a woman arguing with a grocery cashier: '$8 for a dozen eggs? Are you serious?' The cashier shrugs. This is exactly why your note matters.",
        stat: { label: "Real life", tone: "neutral" },
        choices: [
          { text: "Note it down for tomorrow. Real detail helps future writing.", mins: 8, shows: "+digs", next: "s11" },
          { text: "Just look out the window. You're off the clock.", mins: 0, shows: "-driven", next: "s11" },
          { text: "Message your boss: 'Just saw a real fight over egg prices. This is the story.'", mins: 5, shows: "+driven", next: "s11" }
        ] },
      s11: { time: "8:00 AM (Wed)",
        scene: "Your boss messages: 'The Treasury Secretary used one line from your note in her press conference this morning.' You watch the clip. Your sentence, in her mouth, on national TV. Nobody knows it was you.",
        stat: { label: "Anonymous impact", tone: "good" },
        choices: [
          { text: "Screenshot it. Keep it for yourself.", mins: 3, next: "s12" },
          { text: "Post it on LinkedIn. Take the credit.", mins: 15, shows: "+business -calm", next: "s12" },
          { text: "Do nothing. The work is the reward.", mins: 0, shows: "-business", next: "s12" }
        ] },
      s12: { time: "9:30 AM",
        scene: "You get to your desk. Egg prices are still high. Your note nudged one decision. It didn't fix the country, and it probably won't next month either. But some small policy will move because someone read the range you calculated. This is the job.",
        stat: { label: "Day 2", tone: "good" },
        choices: [] }
    }
  },
  consult: {
    intro: "You're a first-year associate at a top strategy consulting firm, on-site with a struggling retail chain in NYC. They're losing $10M a month. Your team of 4 has 3 weeks to say why and what to do. Today is day 6.",
    start: "s1",
    scenes: {
      s1: { time: "8:30 AM",
        scene: "Your manager messages: 'By 10 AM I need which stores make money and which lose it. Finance chief at 11.' You have sales data. No cost data. No template.",
        stat: { label: "90 min, no data", tone: "bad" },
        choices: [
          { text: "Build it with rough cost assumptions. Flag them clearly.", mins: 180, shows: "+driven +honest +business", next: "s2" },
          { text: "Push back: '11 is unrealistic. Honest version by 2 PM.'", mins: 150, shows: "+leads +honest", next: "s2" },
          { text: "Ask the client's finance team for the cost data. Wait.", mins: 90, shows: "+safe +together -driven", next: "s2" }
        ] },
      s2: { time: "10:00 AM",
        scene: "Numbers land. 42 stores are losing money — but 12 opened this year, where losses are normal. Show all 42 and you spook the client. Hide the 12 and you're hiding data.",
        stat: { label: "Story vs. truth", tone: "neutral" },
        choices: [
          { text: "Show all 42. Tag the 12 new stores separately.", mins: 35, shows: "++honest +careful", odds: 3, next: "s3_honest" },
          { text: "Show only the 30 older stores. Cleaner story.", mins: 20, shows: "--honest", odds: 0.25, next: "s3_challenged" },
          { text: "Show all 42, no tags. Let the finance chief ask.", mins: 15, shows: "-careful", next: "s3_challenged" }
        ] },
      s3_honest: { time: "11:15 AM",
        scene: "The finance chief studies your slide and nods. 'Thanks for separating the new stores — most before you didn't.' Then: 'One store's totals don't match what my team sent last week.'",
        stat: { label: "Trust earned", tone: "good" },
        choices: [
          { text: "'Good catch — I'll check it against your team's numbers right after.'", mins: 20, shows: "+careful +together", odds: 3, next: "s4" },
          { text: "'Data-entry issue on our side. I'll fix it today.'", mins: 25, shows: "-careful", next: "s4" },
          { text: "Defend the number hard. You checked it yourself.", mins: 10, shows: "+leads -calm", odds: 0.25, next: "s4" }
        ] },
      s3_challenged: { time: "11:15 AM",
        scene: "The finance chief interrupts your slide: 'These numbers are wrong. My team gave me different totals last week.' The room goes quiet. Your manager looks at you.",
        stat: { label: "Client pushback", tone: "bad" },
        choices: [
          { text: "'These are what your team sent Monday — happy to compare side by side after.'", mins: 25, shows: "+calm +honest", next: "s4" },
          { text: "'Let me re-check and come back this afternoon.'", mins: 40, shows: "+careful -leads", next: "s4" },
          { text: "Defend the numbers hard. You know they're right.", mins: 10, shows: "+leads -calm", next: "s4" }
        ] },
      s4: { time: "12:30 PM",
        scene: "Lunch. The client's operations head sits next to you, venting: 'Consultants never get how it really works.' He's the one person you most need on your side, and he won't give you time.",
        stat: { label: "The person you need", tone: "neutral" },
        choices: [
          { text: "Listen. Ask about his 20 years in retail. Don't sell anything.", mins: 30, shows: "++warm", sets: { earnedOps: true }, next: "s5" },
          { text: "Politely walk him through how you work. Show him you get it.", mins: 15, shows: "+leads", next: "s5" },
          { text: "Ask for 30 min this week to actually learn from him.", mins: 20, shows: "+together +digs", sets: { earnedOps: true }, next: "s5" }
        ] },
      s5: { time: "2:00 PM",
        scene: "You have 3 store visits scheduled. Your manager wants you back to fix the finance chief's slides. You can only do one.",
        stat: { label: "Slides vs. stores", tone: "neutral" },
        choices: [
          { text: "Visit one store, take detailed notes, do the slides tonight.", mins: 180, shows: "++driven +digs", next: "s6" },
          { text: "Skip the visits, fix the slides. Manager first.", mins: 90, shows: "-leads -digs", next: "s6" },
          { text: "Send a junior on the visits, do the slides yourself.", mins: 120, shows: "+business +together", next: "s6" }
        ] },
      s6: { time: "3:30 PM",
        scene: "45 minutes watching a 'loss-making' store. It's packed. Half the customers walk out — only one checkout counter is open. That won't show up in any spreadsheet.",
        stat: { label: "Real insight", tone: "good" },
        choices: [
          { text: "Photograph everything. Count walkouts for 30 min. Real data.", mins: 40, shows: "+careful +digs", next: "s7" },
          { text: "Note it and move on. One store isn't enough.", mins: 5, shows: "-digs", odds: 0.25, next: "s7" },
          { text: "Ask the store manager: 'Why only one counter?'", mins: 10, shows: "+digs +together", next: "s7" }
        ] },
      s7: { time: "5:00 PM",
        scene: "Back at the client office. Your junior — day 4 on her first project — hands you her analysis. The whole approach is off. Presenting it would embarrass her and the team.",
        stat: { label: "First-week junior", tone: "neutral" },
        choices: [
          { text: "Sit with her, walk through it, redo it together in 45 min.", mins: 45, shows: "+warm +together" },
          { text: "Redo it yourself tonight, show her tomorrow.", mins: 60, shows: "+driven -together" },
          { text: "Point out the flaw and let her redo it.", mins: 10, shows: "+leads -warm" }
        ],
        next: (flags) => flags.earnedOps ? "s8_intel" : "s8" },
      s8: { time: "6:30 PM",
        scene: "Your manager messages: 'Partner tomorrow at 9 — run-through of week 1 findings. 15 slides. Story first. By midnight.'",
        stat: { label: "Partner tomorrow", tone: "bad" },
        choices: [
          { text: "Draft the story on paper first — 30 min — before opening PowerPoint.", mins: 30, shows: "+original +careful", next: "s9" },
          { text: "Open PowerPoint, start with the data, build slides as you go.", mins: 45, shows: "+careful -original", next: "s9" },
          { text: "Reuse last week's slides as a base. Update the numbers.", mins: 20, shows: "-driven -original", next: "s9" }
        ] },
      s8_intel: { time: "6:30 PM",
        scene: "The operations head emails you five bullets — 20 years of hard experience. 'Two of your ideas we've tried. One we haven't.' Your manager messages: 'Partner tomorrow at 9 — 15 slides, by midnight.'",
        stat: { label: "Real ammunition", tone: "good" },
        choices: [
          { text: "Draft the story on paper — his framing plus your store data.", mins: 35, shows: "+original +together", next: "s9" },
          { text: "Open PowerPoint, start with the data, build slides as you go.", mins: 45, shows: "+careful -original", next: "s9" },
          { text: "Lead with his 'we haven't tried this' idea. Build the slides around it.", mins: 25, shows: "+original +business", next: "s9" }
        ] },
      s9: { time: "8:15 PM",
        scene: "Mid-slide. The finance chief's assistant emails: 'He wants an 8 AM call before your partner meeting.' 8 AM means briefing the partner at 7. Your slides finish at 11 PM.",
        stat: { label: "Squeezed", tone: "bad" },
        choices: [
          { text: "Warn your manager tonight. She'll want to prep at 7 AM.", mins: 10, shows: "+honest +together", next: "s10" },
          { text: "Handle the 8 AM call yourself. Don't mention it.", mins: 30, shows: "-honest -together", next: "s10" },
          { text: "Ask your manager to take the call so you can finish the slides.", mins: 15, shows: "-leads", next: "s10" }
        ] },
      s10: { time: "10:00 PM",
        scene: "Hotel. Your headline — 'not enough checkout counters' — rests on one store visit. True, but not enough to convince a skeptical finance chief.",
        stat: { label: "One example", tone: "neutral" },
        choices: [
          { text: "Call it a theory to test in week 2. Not a conclusion yet.", mins: 10, shows: "+honest +digs", next: "s11" },
          { text: "Present it as a finding. You saw it, you know it's right.", mins: 5, shows: "-careful -honest", next: "s11" },
          { text: "Cut it. Only include what you can fully prove.", mins: 8, shows: "+safe +careful", next: "s11" }
        ] },
      s11: { time: "11:45 PM",
        scene: "Slides sent. Your manager replies in 4 minutes: 'Slide 7 is buried — that's your best insight. Move it up. Rework the flow.' 15 hours in. Another 45 minutes.",
        stat: { label: "One more edit", tone: "bad" },
        choices: [
          { text: "Do it. She's right, they're better slides.", mins: 60, shows: "++driven", next: "s12" },
          { text: "Push back: 'It's fine — the client likes context first.'", mins: 10, shows: "+leads -driven", next: "s12" },
          { text: "Move the slide, skip the flow rework. Half-do it and send.", mins: 25, shows: "-driven -careful", next: "s12" }
        ] },
      s12: { time: "7:00 AM (Sat)",
        scene: "Briefing your partner in the hotel lobby over black coffee. She flips through in 90 seconds: 'Good — but cut slides 3 and 4, they're weak.' You spent four hours on those two slides. She's right. This is the job.",
        stat: { label: "Day 7 begins", tone: "neutral" },
        choices: [] }
    }
  },
  quant: {
    intro: "You're new at a small trading firm in NYC. Your job: write code that uses math to trade stocks. Today your boss wants you to test one small idea with a little real money.",
    start: "s1",
    scenes: {
      s1: { time: "9:00 AM",
        scene: "You get in early. Your boss messages: 'Try one small idea today. Use only a little money. Show me by 5 PM.' The market opens in 30 minutes.",
        stat: { label: "Where to start?", tone: "neutral" },
        choices: [
          { text: "Ask a senior teammate: 'What kind of ideas work here?'", mins: 15, shows: "+together", sets: { asked: true }, next: "s2" },
          { text: "Open old stock data and start hunting for patterns.", mins: 60, shows: "++digs", next: "s2" },
          { text: "Read the morning news first. Ideas start there.", mins: 30, shows: "+business", next: "s2" }
        ] },
      s2: { time: "9:30 AM",
        scene: "The market opens. You spot something: a small stock often jumps 15 minutes after a bigger stock jumps. Maybe a real pattern. Maybe just luck.",
        stat: { label: "Maybe a pattern", tone: "neutral" },
        choices: [
          { text: "Test it on 2 years of past data. Takes 1 hour.", mins: 60, shows: "++careful", next: "s3_careful" },
          { text: "Test it on last week only. Faster — 15 minutes.", mins: 15, shows: "-careful", next: "s3_rushed" },
          { text: "Trade a tiny amount right now and see what happens.", mins: 10, shows: "-careful -safe", next: "s3_rushed" }
        ] },
      s3_careful: { time: "11:00 AM",
        scene: "You tested on 2 years. It worked 58% of the time. Not amazing, but real. You feel good about the numbers.",
        stat: { label: "Real pattern", tone: "good" },
        choices: [
          { text: "Write clean code so tomorrow you can run it faster.", mins: 50, shows: "+careful +driven", next: "s4" },
          { text: "Skip ahead to trading. You did the homework.", mins: 10, shows: "+business", next: "s4" },
          { text: "Show your test to a senior before risking money.", mins: 20, shows: "+together +safe", next: "s4" }
        ] },
      s3_rushed: { time: "11:00 AM",
        scene: "The rushed test showed 71% wins — but only across 12 trades. That's too small to trust. Your gut wants to trade. Your math says you don't know yet.",
        stat: { label: "Test too small", tone: "bad" },
        choices: [
          { text: "Go back and test properly. 45 minutes lost, but safer.", mins: 45, shows: "++careful", next: "s4" },
          { text: "Trust the small test. Trade a tiny amount.", mins: 10, shows: "--careful -safe", next: "s4" },
          { text: "Ask a senior: 'Is 12 trades enough to trust?'", mins: 12, shows: "+together", next: "s4" }
        ] },
      s4: { time: "12:15 PM",
        scene: "Time to decide how much money. You have $5,000 to work with today. First real trade. Real losses. Real gains.",
        stat: { label: "How much?", tone: "neutral" },
        choices: [
          { text: "Start with $500. Small feels safe.", mins: 10, shows: "+safe", next: "s5" },
          { text: "Go big — the full $5,000. If it works, huge win.", mins: 10, shows: "--safe", odds: 0.25, next: "s5" },
          { text: "$1,500 — big enough to matter, small enough to survive a loss.", mins: 10, shows: "+business +careful", next: "s5" }
        ] },
      s5: { time: "1:00 PM",
        scene: "Lunch. Someone at the next desk whispers: 'A friend at another firm says this stock will shoot up today. Sure thing.' No proof — just a tip.",
        stat: { label: "Rumor, no proof", tone: "neutral" },
        choices: [
          { text: "Ignore it. Your job is math, not gossip.", mins: 3, shows: "+honest +careful", next: "s6" },
          { text: "Ask for proof. If it's real, use it.", mins: 25, shows: "+digs +business", next: "s6" },
          { text: "Trade on it. A tip is a tip.", mins: 5, shows: "-honest -careful", odds: 0.25, next: "s6" }
        ] },
      s6: { time: "2:30 PM",
        scene: "Your strategy is losing. Down $420 in an hour. Your gut says stop. Your plan says wait and ride it out.",
        stat: { label: "Losing money", tone: "bad" },
        choices: [
          { text: "Stop now. Losses can grow fast.", mins: 5, shows: "+safe -calm", next: "s7" },
          { text: "Stick to the plan. This is why you tested.", mins: 5, shows: "+calm -flexible", next: "s7" },
          { text: "Add MORE money — buy the dip. It'll bounce.", mins: 10, shows: "--safe -calm", odds: 0.25, next: "s7" }
        ] },
      s7: { time: "3:30 PM",
        scene: "Your boss walks by: 'How's it going?' You have to tell her exactly where you are. No dodging.",
        stat: { label: "Honesty check", tone: "neutral" },
        choices: [
          { text: "'Down $420. I've set a limit — if it drops more, I stop.'", mins: 8, shows: "+honest +calm", next: "s8" },
          { text: "'It's fine, still testing.' Buy time.", mins: 5, shows: "-honest", next: "s8" },
          { text: "'Down $420 and honestly nervous — can I show you the numbers?'", mins: 20, shows: "+honest +together", next: "s8" }
        ] },
      s8: { time: "4:15 PM",
        scene: "Your boss adds a twist: 'Also — check if your idea still works on days when the market itself is falling.' You only tested on normal days.",
        stat: { label: "New question", tone: "neutral" },
        choices: [
          { text: "Pick the worst 20 days last year. Test only on those.", mins: 40, shows: "+careful +business" },
          { text: "Build a full simulation from scratch. Proper science.", mins: 150, shows: "++careful +driven" },
          { text: "Guess. Say 'probably works.' Move on.", mins: 3, shows: "--careful", odds: 0.25 }
        ],
        next: (flags) => flags.asked ? "s9_helped" : "s9_solo" },
      s9_helped: { time: "4:30 PM",
        scene: "The senior you asked this morning messages you: 'Saw your message. I already have a falling-market program — want it?' Your morning question just saved you an hour.",
        stat: { label: "Help arrives", tone: "good" },
        choices: [
          { text: "'Yes please — I'll run it and share what I learn.'", mins: 45, shows: "+together", next: "s10" },
          { text: "'Thanks, but let me try building it myself first.'", mins: 90, shows: "-together +digs", next: "s10" },
          { text: "'Send it — and can we walk through it together after?'", mins: 60, shows: "+together +digs", next: "s10" }
        ] },
      s9_solo: { time: "4:30 PM",
        scene: "You never talked to anyone this morning. Now you're building the falling-market test alone, with 30 minutes on the clock and a loud floor around you.",
        stat: { label: "No help lined up", tone: "bad" },
        choices: [
          { text: "Keep it simple — pick 5 bad days, test on those, send it.", mins: 40, shows: "+flexible", next: "s10" },
          { text: "Try to build the full thing. You might not finish in time.", mins: 120, shows: "+driven", next: "s10" },
          { text: "Ask a senior right now, even if it's late.", mins: 15, shows: "+together", next: "s10" }
        ] },
      s10: { time: "5:15 PM",
        scene: "The market closes. Final: down $280 for the day. Your idea worked half the time. Not a win, not a disaster. Your boss wants a one-page report by tomorrow.",
        stat: { label: "Day done", tone: "neutral" },
        choices: [
          { text: "One page. The numbers, plus one line: 'Idea is weak — don't bet more on it.'", mins: 25, shows: "++honest", next: "s11" },
          { text: "A long report with lots of charts and explanations.", mins: 90, shows: "+careful", next: "s11" },
          { text: "Wait — run the idea overnight and try to save it.", mins: 120, shows: "-honest +driven", next: "s11" }
        ] },
      s11: { time: "8:00 PM",
        scene: "You could stay late and try a new idea, or go home and come back sharper tomorrow. Nobody is asking you to stay.",
        stat: { label: "Stay or go", tone: "neutral" },
        choices: [
          { text: "Go home. A rested brain beats a tired one.", mins: 0, shows: "+calm -driven", next: "s12" },
          { text: "One more hour. Write down what you learned today.", mins: 60, shows: "+digs +driven", next: "s12" },
          { text: "Stay till midnight. Grinding is what gets you promoted.", mins: 240, shows: "++driven", next: "s12" }
        ] },
      s12: { time: "9:00 AM (Tue)",
        scene: "Back at your desk. Down $280 out of $5,000. In quant trading, most ideas fail. The trick is to fail small, learn something, and try again. Today you learned something. On to idea #2.",
        stat: { label: "Day 2 begins", tone: "neutral" },
        choices: [] }
    }
  },
  journalist: {
    intro: "You're a young reporter at a news website. Your editor gives you one story: 'A factory near town may be dumping bad chemicals in the river. Fish are dying. Get me the truth by 6 PM.' Go.",
    start: "s1",
    scenes: {
      s1: { time: "8:30 AM",
        scene: "You have 9 hours. Where do you start?",
        stat: { label: "First move", tone: "neutral" },
        choices: [
          { text: "Drive to the river now. See it with your own eyes.", mins: 90, shows: "+hands +digs", next: "s2" },
          { text: "Call the factory first. Ask for their side.", mins: 20, shows: "+together", next: "s2" },
          { text: "Read old news about this factory. 45 minutes of homework.", mins: 45, shows: "+careful +digs", sets: { prepared: true }, next: "s2" }
        ] },
      s2: { time: "9:30 AM",
        scene: "You reach the river. The water is brown, it smells sharp, and there are dead fish on the bank. A fisherman is packing up. He looks tired and doesn't trust reporters.",
        stat: { label: "First witness", tone: "neutral" },
        choices: [
          { text: "Sit with him. Share water. Ask nothing for 10 minutes.", mins: 25, shows: "+warm +calm", next: "s3_trusted" },
          { text: "Get straight to it: 'How long has the river been like this?'", mins: 10, shows: "+leads", next: "s3_neutral" },
          { text: "Take photos first. Talk to him after.", mins: 15, shows: "+careful -warm", next: "s3_neutral" }
        ] },
      s3_trusted: { time: "10:30 AM",
        scene: "He opens up. 'Fish started dying six weeks ago. Same time the factory began running at night.' It's a start — but one man's word isn't a story.",
        stat: { label: "Something to follow", tone: "good" },
        choices: [
          { text: "Ask if he'll let you use his name.", mins: 10, shows: "+leads", next: "s4" },
          { text: "Ask him for two more fishermen who'll talk.", mins: 25, shows: "+together +digs", next: "s4" },
          { text: "Thank him quietly, write it down, look for proof next.", mins: 8, shows: "+careful", next: "s4" }
        ] },
      s3_neutral: { time: "10:30 AM",
        scene: "He shrugs and gives you the basics — yes, fish are dying, yes, the factory runs at night. No details. No name. You'll need harder proof.",
        stat: { label: "Cold trail", tone: "bad" },
        choices: [
          { text: "Try another fisherman further up the river.", mins: 45, shows: "+together +digs", next: "s4" },
          { text: "Head to the factory. Ask them directly.", mins: 60, shows: "+leads -safe", next: "s4" },
          { text: "Order a water test. Costs $100.", mins: 30, shows: "++careful", next: "s4" }
        ] },
      s4: { time: "12:00 PM",
        scene: "Lunch. Your phone lights up: a video on Twitter appears to show the factory pipe dumping at night. 200 shares. No name behind it.",
        stat: { label: "Anonymous video", tone: "neutral" },
        choices: [
          { text: "Message the poster. Ask when and where it was filmed.", mins: 20, shows: "+digs +together", next: "s5" },
          { text: "Use it. It matches everything else you've heard.", mins: 3, shows: "--careful", odds: 0.25, next: "s5" },
          { text: "Check the video against the fisherman's timeline first.", mins: 25, shows: "+careful +digs", next: "s5" }
        ] },
      s5: { time: "1:30 PM",
        scene: "You reach the factory gate. The manager comes out smiling too big: 'We follow every rule. We can show you our reports.' He won't let you inside.",
        stat: { label: "Managed message", tone: "neutral" },
        choices: [
          { text: "Take his statement. Ask sharp follow-up questions.", mins: 30, shows: "+digs +leads", next: "s6" },
          { text: "Push to see inside. If he refuses, that's part of the story.", mins: 45, shows: "+leads -safe", next: "s6" },
          { text: "Accept the reports. Check them later.", mins: 15, shows: "-leads -digs", odds: 0.25, next: "s6" }
        ] },
      s6: { time: "3:00 PM",
        scene: "Your editor calls: 'A bigger paper is running their version tomorrow. If we post tonight at 8, we're first. If we wait, we're second.'",
        stat: { label: "Speed vs. truth", tone: "bad" },
        choices: [
          { text: "'Give me 24 hours — I need to check where the video came from.'", mins: 10, shows: "++careful", next: "s7" },
          { text: "'We publish tonight. Being first matters.'", mins: 5, shows: "+business -careful -safe", next: "s7" },
          { text: "Publish what's solid tonight. Add the video tomorrow with proof.", mins: 20, shows: "+honest +flexible", next: "s7" }
        ] },
      s7: { time: "3:45 PM",
        scene: "A former factory worker calls: 'Yes, they dump at night to save money.' He won't use his name. Publishing on one hidden source is risky.",
        stat: { label: "Anonymous source", tone: "neutral" },
        choices: [
          { text: "Find a second source who says the same thing.", mins: 60, shows: "+careful +driven", next: "s8" },
          { text: "Use him. Write it as 'a former employee said.'", mins: 5, shows: "-safe", next: "s8" },
          { text: "Don't use him. Not solid enough on its own.", mins: 3, shows: "+safe", next: "s8" }
        ] },
      s8: { time: "4:30 PM",
        scene: "The water test result arrives — chemicals are 6x higher than allowed. Signed by a real lab. Real. Provable.",
        stat: { label: "Hard proof", tone: "good" },
        choices: [
          { text: "Lead the story with the number. It speaks for itself.", mins: 10, shows: "+leads +business" },
          { text: "Put the number halfway down. Build up to it.", mins: 15, shows: "+original" },
          { text: "Wait. Get a second lab test before you print it.", mins: 90, shows: "+careful +safe" }
        ],
        next: (flags) => flags.prepared ? "s9_pattern" : "s9_missed" },
      s9_pattern: { time: "4:45 PM",
        scene: "Because you read the old news this morning, you remember: two years ago the same factory was fined for the same thing. This isn't a slip — it's a pattern. Your story just got stronger.",
        stat: { label: "Bigger story", tone: "good" },
        choices: [
          { text: "Add the pattern. This is the real headline.", mins: 40, shows: "+digs +leads", next: "s10" },
          { text: "Save the pattern for a follow-up piece tomorrow.", mins: 5, shows: "+safe", next: "s10" },
          { text: "Add it, but call your editor first. She'll want to know.", mins: 15, shows: "+together", next: "s10" }
        ] },
      s9_missed: { time: "4:45 PM",
        scene: "The factory's name rings a bell. A quick search: they were fined two years ago for the exact same thing. You almost missed the pattern because you skipped the background reading.",
        stat: { label: "Almost missed it", tone: "bad" },
        choices: [
          { text: "Add the pattern. Push the deadline 30 minutes.", mins: 30, shows: "+digs +leads", next: "s10" },
          { text: "Skip it. No time to check properly.", mins: 0, shows: "-digs", odds: 0.25, next: "s10" },
          { text: "Call your editor: 'I need 30 min. I found the second half of the story.'", mins: 35, shows: "+together +digs", next: "s10" }
        ] },
      s10: { time: "5:30 PM",
        scene: "Your editor reads the draft: 'Cut 200 words. The number, the fish, the pattern — put those first. Everything else after.'",
        stat: { label: "Editor cuts", tone: "neutral" },
        choices: [
          { text: "Do it. She's right.", mins: 25, shows: "+flexible", next: "s11" },
          { text: "Push back. The story needs context first.", mins: 10, shows: "+leads", next: "s11" },
          { text: "Do most of it, keep one bit you're attached to.", mins: 15, next: "s11" }
        ] },
      s11: { time: "7:00 PM",
        scene: "The story is written. The lawyer reads it: 'The word illegal is strong. Do you have signed proof they broke the law?' You have the water test. Not a court ruling.",
        stat: { label: "Words matter", tone: "neutral" },
        choices: [
          { text: "Change 'illegal' to 'above legal limits.' Same fact, safer.", mins: 3, shows: "+honest +careful", next: "s12" },
          { text: "Keep 'illegal.' The test proves it.", mins: 2, shows: "-careful -safe", next: "s12" },
          { text: "Ask the lawyer to rewrite that one line.", mins: 15, shows: "+together", next: "s12" }
        ] },
      s12: { time: "8:15 PM",
        scene: "The story goes live. 400 shares in 20 minutes. The fisherman texts: 'thank you.' The factory posts a denial. Next morning, the pollution board says they're investigating. You didn't fix the river. But now thousands of people know.",
        stat: { label: "Day one done", tone: "good" },
        choices: [] }
    }
  },
  director: {
    intro: "You're a young film director in Los Angeles shooting your first short film — 15 minutes long. Today is day one on set. 20 people are waiting for you to tell them what to do. You have 3 days to shoot the whole thing.",
    start: "s1",
    scenes: {
      s1: { time: "6:30 AM",
        scene: "You reread the script one last time. The big emotional scene at the end feels flat. You've felt this for a week and haven't fixed it. Shooting starts at 9.",
        stat: { label: "Weak ending", tone: "bad" },
        choices: [
          { text: "Rewrite the ending now. Two hours. You might crack it.", mins: 120, shows: "++original", sets: { rewrote: true }, next: "s2" },
          { text: "Shoot it as written. Fix it later in editing.", mins: 5, shows: "-original -driven", next: "s2" },
          { text: "Call your writer friend for 20 minutes. Get one fresh idea.", mins: 20, shows: "+together +original", sets: { asked: true }, next: "s2" }
        ] },
      s2: { time: "9:00 AM",
        scene: "You're on set. Your lead actor texts: 'Stuck in traffic. 90 minutes late.' The whole crew is standing around. Every minute costs money.",
        stat: { label: "Lead is late", tone: "bad" },
        choices: [
          { text: "Shoot the shots that don't need the lead. Rearrange the schedule.", mins: 45, shows: "+flexible +business", next: "s3" },
          { text: "Send everyone on a long break. Save your energy.", mins: 90, shows: "-driven", odds: 0.25, next: "s3" },
          { text: "Rehearse with the other actors so it's tight when the lead arrives.", mins: 40, shows: "+together +careful", next: "s3" }
        ] },
      s3: { time: "11:30 AM",
        scene: "The lead is here. First take of the big scene. It's… okay. Not great. He's trying, but you can feel it's not landing.",
        stat: { label: "Flat performance", tone: "neutral" },
        choices: [
          { text: "Say 'perfect' and move on. Don't hurt his confidence.", mins: 2, shows: "-honest", next: "s4" },
          { text: "Pull him aside. Tell him one specific thing to try, quietly.", mins: 8, shows: "+warm +leads", next: "s4" },
          { text: "Give a big note in front of everyone so the crew knows you're in charge.", mins: 10, shows: "+leads -warm", odds: 0.25, next: "s4" }
        ] },
      s4: { time: "1:00 PM",
        scene: "Lunch break. Your camera person shows you the footage on a small screen. The light in the background looks wrong. You didn't notice on set.",
        stat: { label: "Ugly light", tone: "bad" },
        choices: [
          { text: "Reshoot the morning scenes after lunch. Costs you an hour.", mins: 60, shows: "++careful", next: "s5" },
          { text: "Keep it. Fix the color later on the computer.", mins: 5, shows: "-careful", next: "s5" },
          { text: "Ask the camera person: 'Can we save it with one big light?' Try that first.", mins: 25, shows: "+together +flexible", next: "s5" }
        ] },
      s5: { time: "3:00 PM",
        scene: "A 9-year-old actor has one line in the next scene. She's tired and starting to cry. Her mom is watching from the side, tense.",
        stat: { label: "Kid melting down", tone: "bad" },
        choices: [
          { text: "Give her a 20-minute break with snacks. Shoot around her.", mins: 20, shows: "++warm", next: "s6" },
          { text: "Do the take fast — one try — and let her go home.", mins: 10, shows: "+warm +flexible", next: "s6" },
          { text: "Push through. She'll get it in 5 more takes.", mins: 45, shows: "--warm", odds: 0.25, next: "s6" }
        ] },
      s6: { time: "5:00 PM",
        scene: "The sun is dropping fast. You planned one more outdoor scene today. Losing daylight means losing the shot.",
        stat: { label: "Losing light", tone: "bad" },
        choices: [
          { text: "Skip the fancy shot. Get one clean wide shot fast.", mins: 25, shows: "+flexible +business" },
          { text: "Try the fancy shot anyway. You might get lucky.", mins: 50, shows: "+original -safe" },
          { text: "Move the scene to tomorrow. Send the crew home early, they're tired.", mins: 15, shows: "+warm -driven" }
        ],
        next: (flags) => (flags.rewrote || flags.asked) ? "s7_ready" : "s7_stuck" },
      s7_ready: { time: "7:00 PM",
        scene: "Time for the big emotional scene. Because you fixed it this morning, you know what you want. You tell the actor one simple thing: 'You're not sad — you're trying not to be sad.' His face changes.",
        stat: { label: "New idea lands", tone: "good" },
        choices: [
          { text: "One take, close-up on his face. Trust it.", mins: 15, shows: "+original -safe", next: "s8" },
          { text: "Three takes, different angles. Choose later in editing.", mins: 40, shows: "+careful", next: "s8" },
          { text: "Ten takes, just to be safe.", mins: 110, shows: "+careful +safe", next: "s8" }
        ] },
      s7_stuck: { time: "7:00 PM",
        scene: "Time for the big emotional scene. You still don't know what you want. The actor keeps asking 'what am I feeling here?' and your answer keeps changing. The crew is starting to notice.",
        stat: { label: "You froze", tone: "bad" },
        choices: [
          { text: "Admit it: 'Let's take 15 minutes. I need to think.'", mins: 15, shows: "+honest +calm", next: "s8" },
          { text: "Fake confidence. Pick any direction and stick with it.", mins: 5, shows: "+leads -honest", next: "s8" },
          { text: "Let the actor try his own version. Sometimes they know better.", mins: 20, shows: "+together +flexible", next: "s8" }
        ] },
      s8: { time: "9:30 PM",
        scene: "Done for day one. Your producer pulls you aside: 'A famous actor said he'd do a small role for free — but only tomorrow morning, 6 AM.' That means rewriting a whole scene tonight.",
        stat: { label: "Free star, big cost", tone: "neutral" },
        choices: [
          { text: "Say yes. A famous face on screen sells the film.", mins: 30, shows: "+business +driven", next: "s9" },
          { text: "Say no. Your script doesn't need him. Sleep matters.", mins: 5, shows: "-business", next: "s9" },
          { text: "Say yes, but keep his role tiny — 10 seconds, no new writing.", mins: 15, shows: "+business", next: "s9" }
        ] },
      s9: { time: "Day 4 · 10:00 AM",
        scene: "Shooting is done. You sit with the editor. The first version is 22 minutes. Your target is 15. Something has to go.",
        stat: { label: "7 minutes too long", tone: "bad" },
        choices: [
          { text: "Cut your favorite scene. It's beautiful, but the story works without it.", mins: 60, shows: "+leads +careful", next: "s10" },
          { text: "Cut small bits from every scene. Keep everything, just shorter.", mins: 120, shows: "-leads", next: "s10" },
          { text: "Show two people you trust and ask what to cut.", mins: 90, shows: "+together", next: "s10" }
        ] },
      s10: { time: "Week 3",
        scene: "Small test showing — 6 friends. Three love it. Two are polite. One says 'I got confused around the middle.' Confused is real feedback.",
        stat: { label: "Middle is muddy", tone: "neutral" },
        choices: [
          { text: "Believe the one confused person. Re-edit the middle.", mins: 90, shows: "+careful +honest", next: "s11" },
          { text: "Trust the three who loved it. Ship it as-is.", mins: 10, shows: "-careful", next: "s11" },
          { text: "Show it to 6 more strangers before deciding.", mins: 180, shows: "+digs +together", next: "s11" }
        ] },
      s11: { time: "Month 2",
        scene: "The film is done. You post it online. In one week, 4,000 people watch it. A few strangers message you: 'this scene made me cry.' A film critic tweets one line about it. Your mom calls, proud. The scene you fought hardest for is the one people quote back to you. This is the job.",
        stat: { label: "It exists now", tone: "good" },
        choices: [] }
    }
  },
  designer: {
    intro: "You're a product designer at a small startup that makes a math learning app for kids. Today's job: redesign the home screen. Real kids will use whatever you draw. Your product manager wants it by Friday.",
    start: "s1",
    scenes: {
      s1: { time: "9:30 AM",
        scene: "One line from your product manager: 'Make the home screen more fun. Kids are getting bored.' No drawings. No data attached.",
        stat: { label: "Vague brief", tone: "neutral" },
        choices: [
          { text: "Open your design file and start drawing. You have ideas already.", mins: 20, shows: "+original -digs", next: "s2_draw" },
          { text: "Ask your product manager for the data first. What are kids actually doing?", mins: 25, shows: "+digs +careful", sets: { data: true }, next: "s2_data" },
          { text: "Watch 3 kids use the current app for 20 min each. See it live.", mins: 60, shows: "++digs", sets: { watched: true }, next: "s2_watch" }
        ] },
      s2_draw: { time: "11:00 AM",
        scene: "You've drawn a bright, cartoony screen. Big buttons, a silly monster mascot. It looks fun. But you're guessing what kids like — you're 26, not 9.",
        stat: { label: "Pretty guess", tone: "neutral" },
        choices: [
          { text: "Show it to your product manager. Get quick feedback.", mins: 15, shows: "+together", next: "s3" },
          { text: "Stop. Find one real kid to react to it before you go further.", mins: 45, shows: "+digs +careful", sets: { watched: true }, next: "s3" },
          { text: "Draw three more screens so your manager has options.", mins: 50, shows: "+original +driven", next: "s3" }
        ] },
      s2_data: { time: "11:00 AM",
        scene: "Your product manager sends the data. Kids open the app, tap around for 90 seconds, then leave. Most never reach the second lesson. The home screen is where they lose them.",
        stat: { label: "Real problem", tone: "good" },
        choices: [
          { text: "Design a home screen that shows just one 'next thing to do.'", mins: 40, shows: "+original +digs", next: "s3" },
          { text: "Add more buttons so kids can pick anything.", mins: 30, shows: "-digs", next: "s3" },
          { text: "Add a big animation on open so it feels alive.", mins: 35, shows: "-digs", next: "s3" }
        ] },
      s2_watch: { time: "11:00 AM",
        scene: "You watched three kids. All three ignored the menu on the left. Two tapped the mascot thinking it was a game. One kid said 'where do I start?' out loud.",
        stat: { label: "You saw it", tone: "good" },
        choices: [
          { text: "Kill the side menu. Put in one big 'Start here' button.", mins: 30, shows: "+careful +leads", next: "s3" },
          { text: "Make the mascot actually clickable. Turn the confusion into a feature.", mins: 45, shows: "++original", next: "s3" },
          { text: "Add a tutorial that pops up the first time.", mins: 25, shows: "-original", next: "s3" }
        ] },
      s3: { time: "1:00 PM",
        scene: "Color time. Your first draft is bright red, blue and yellow. Loud. Fun. But red is also the color your app uses for 'wrong answer.'",
        stat: { label: "Color clash", tone: "neutral" },
        choices: [
          { text: "Switch the main color to green. Save red only for mistakes.", mins: 30, shows: "++careful", next: "s4" },
          { text: "Keep red. Kids won't notice.", mins: 3, shows: "--careful", odds: 0.25, next: "s4" },
          { text: "Use softer colors — pastel blue and yellow.", mins: 40, shows: "+original", next: "s4" }
        ] },
      s4: { time: "2:30 PM",
        scene: "You share your screen with the lead engineer. She looks at it for 10 seconds: 'The bouncing animation on every button will eat phone battery. Can we lose it?'",
        stat: { label: "Engineer says no", tone: "bad" },
        choices: [
          { text: "Drop the bouncing. Keep one small animation on tap only.", mins: 20, shows: "+flexible", next: "s5" },
          { text: "Fight for it. Kids love the bounce.", mins: 15, shows: "+leads -flexible", next: "s5" },
          { text: "Ask her: 'What can we afford, animation-wise?' Design to that.", mins: 20, shows: "+together +digs", next: "s5" }
        ] },
      s5: { time: "3:30 PM",
        scene: "Your product manager messages: 'Quick add — can you put a parents' dashboard button on the home screen too?' That button is for grown-ups. Kids will tap it and get confused.",
        stat: { label: "Manager squeeze", tone: "bad" },
        choices: [
          { text: "Yes, but tiny — corner only, with a lock icon.", mins: 20, shows: "+flexible", next: "s6" },
          { text: "No: 'Parents' stuff belongs in Settings, not the home screen.'", mins: 8, shows: "+leads +careful", next: "s6" },
          { text: "Sure, add a big button. Your manager will be happy.", mins: 10, shows: "-leads", next: "s6" }
        ] },
      s6: { time: "4:30 PM",
        scene: "You show your design to a designer friend: 'A color-blind kid won't be able to tell these buttons apart. Everything is by color alone.'",
        stat: { label: "Some kids can't use it", tone: "bad" },
        choices: [
          { text: "Add small icons on every button, not just color. Redo it.", mins: 45, shows: "+careful +driven" },
          { text: "Note it as a 'fix it later' job. Ship the current design.", mins: 5, shows: "-careful", odds: 0.25 },
          { text: "Add icons, and test with a color-blind filter tool right now.", mins: 60, shows: "++careful" }
        ],
        next: (flags) => (flags.watched || flags.data) ? "s7_smart" : "s7_blind" },
      s7_smart: { time: "5:30 PM",
        scene: "Because you saw real kids (or checked the data) earlier, you know they lose interest fast. You add one simple thing: a small streak counter — 'You've done math 3 days in a row!' It costs nothing to build.",
        stat: { label: "Small smart addition", tone: "good" },
        choices: [
          { text: "Put it right at the top. First thing kids see.", mins: 15, shows: "+business +original", next: "s8" },
          { text: "Put it in a corner. Don't overdo it.", mins: 10, shows: "+safe", next: "s8" },
          { text: "Save it for next week. Ship the basic version first.", mins: 5, shows: "+business", next: "s8" }
        ] },
      s7_blind: { time: "5:30 PM",
        scene: "You realise you never actually watched a kid use this. You've been designing for an imaginary child in your head. Your manager is waiting for the file.",
        stat: { label: "No real signal", tone: "bad" },
        choices: [
          { text: "Send Friday's file, but book kid testing for next week.", mins: 20, shows: "+flexible +digs", next: "s8" },
          { text: "Delay by two days. Watch real kids first.", mins: 120, shows: "+digs +careful", next: "s8" },
          { text: "Ship it. Trust your gut.", mins: 5, shows: "-digs -careful", next: "s8" }
        ] },
      s8: { time: "6:30 PM",
        scene: "Time to hand it over. You could send a rough design file and let the engineer guess, or spend 45 min writing exact notes for spacing, colors, and tap sizes.",
        stat: { label: "How much detail", tone: "neutral" },
        choices: [
          { text: "Write the notes. Saves engineers a whole day of back-and-forth.", mins: 45, shows: "++careful", next: "s9" },
          { text: "Just send the file. Answer questions in Slack tomorrow.", mins: 5, shows: "-careful", next: "s9" },
          { text: "Send the file plus a 5-min video walking through it.", mins: 20, shows: "+together", next: "s9" }
        ] },
      s9: { time: "Next Friday",
        scene: "The new home screen is live. The team runs a test — half the kids see the old one, half see yours. After a week: your version keeps kids 40% longer. But 6% of parents complain it's 'too colorful.'",
        stat: { label: "Kids up, parents mixed", tone: "good" },
        choices: [
          { text: "Ship your version to everyone. Kids are the users.", mins: 10, shows: "+leads", next: "s10" },
          { text: "Add a 'calm mode' switch for parents who want it.", mins: 60, shows: "+warm +flexible", next: "s10" },
          { text: "Roll it back. Parents pay the subscription.", mins: 20, shows: "+safe -original", next: "s10" }
        ] },
      s10: { time: "3 months later",
        scene: "You open the app. That mascot you sketched on day one is on the screens of 80,000 kids. A parent sends a photo — her daughter drew the mascot in her school notebook. Somewhere else, an engineer secretly hates one of your color choices. This is the job.",
        stat: { label: "Real users", tone: "good" },
        choices: [] }
    }
  },
  pm: {
    intro: "You're a product manager at a food delivery app used by 3 million people. Today you decide what your team of 6 engineers will build next month. You don't write code or draw designs. You decide what matters and keep people unstuck.",
    start: "s1",
    scenes: {
      s1: { time: "9:00 AM",
        scene: "Your boss wants a new feature launched in 4 weeks. You have three ideas on your list. You have to pick one.",
        stat: { label: "First pick", tone: "neutral" },
        choices: [
          { text: "Look at the last 3 months of data. Pick where users quit most.", mins: 45, shows: "+digs +careful", sets: { data: true }, next: "s2" },
          { text: "Call 5 users this morning. Ask what's annoying.", mins: 90, shows: "+together +digs", sets: { asked: true }, next: "s2" },
          { text: "Pick the idea your CEO likes. Safe.", mins: 5, shows: "-leads -digs", next: "s2" }
        ] },
      s2: { time: "10:30 AM",
        scene: "You've picked: let users schedule an order for later, like breakfast for tomorrow morning. You explain it to your lead engineer. He listens, then says: 'This is 8 weeks of work, not 4. Payments alone will take 2.'",
        stat: { label: "Reality check", tone: "bad" },
        choices: [
          { text: "Cut the feature in half. Ship 'schedule up to 12 hours ahead' only.", mins: 30, shows: "+business +leads", next: "s3" },
          { text: "Push the deadline. Tell your boss 4 weeks won't work.", mins: 15, shows: "+honest +safe", next: "s3" },
          { text: "Say 'try to make it happen.' Trust him to figure it out.", mins: 5, shows: "-careful", next: "s3" }
        ] },
      s3: { time: "12:00 PM",
        scene: "Two teammates disagree in a meeting. The engineer wants a simple design. The designer wants a fancier one. They both look at you.",
        stat: { label: "You decide", tone: "neutral" },
        choices: [
          { text: "Simple version now. Fancy version next month if users love it.", mins: 15, shows: "+business", next: "s4" },
          { text: "Fancy version. First impressions matter.", mins: 10, shows: "+original", next: "s4" },
          { text: "Ask them to build a tiny test version of both. Test with 20 users.", mins: 90, shows: "+digs +careful", next: "s4" }
        ] },
      s4: { time: "1:30 PM",
        scene: "Lunch. Your data analyst messages: 'Only 3% of users asked for scheduling in surveys.' Your gut said this was a bigger deal.",
        stat: { label: "Weak signal", tone: "bad" },
        choices: [
          { text: "Kill the feature. Pick a bigger problem.", mins: 20, shows: "+flexible", next: "s5" },
          { text: "Keep going. Surveys under-count what people actually do.", mins: 5, shows: "-digs", next: "s5" },
          { text: "Ask the analyst: 'How many users tried to schedule and failed?' Different question.", mins: 25, shows: "++digs", next: "s5" }
        ] },
      s5: { time: "3:00 PM",
        scene: "Your customer support lead walks over: '15 users complained yesterday that their delivery driver called them 4 times.' A small annoyance. Three days of engineering work to fix.",
        stat: { label: "Small fix, real pain", tone: "neutral" },
        choices: [
          { text: "Squeeze it into next week. Small fixes build user trust.", mins: 25, shows: "+warm +careful", next: "s6" },
          { text: "Ignore it. You have a big feature to ship.", mins: 3, shows: "-warm", odds: 0.25, next: "s6" },
          { text: "File it. Fix it right after the big launch.", mins: 10, shows: "+business", next: "s6" }
        ] },
      s6: { time: "4:30 PM",
        scene: "Marketing wants to announce the new feature next Friday with a big campaign. Engineers say it'll be 'mostly ready' but not fully tested by then.",
        stat: { label: "Launch too early?", tone: "bad" },
        choices: [
          { text: "Push marketing's date back one week. Test properly.", mins: 20, shows: "+safe +careful", next: "s7" },
          { text: "Launch to 10% of users on Friday. Full launch after.", mins: 45, shows: "+careful +business", next: "s7" },
          { text: "Launch on Friday. Fix bugs as users find them.", mins: 10, shows: "-careful -safe", next: "s7" }
        ] },
      s7: { time: "5:30 PM",
        scene: "Your CEO drops in: 'Add restaurant reviews to the app. Yelp has them, we should too.' She says it like it's small. It is not small.",
        stat: { label: "Boss adds more work", tone: "bad" },
        choices: [
          { text: "'Yes — after this launch. It's a 6-week project on its own.'", mins: 10, shows: "+leads +honest" },
          { text: "'Yes ma'am.' Add it to the team's plate.", mins: 5, shows: "--leads", odds: 0.25 },
          { text: "Ask: 'What problem is this solving?' Understand before agreeing.", mins: 20, shows: "+digs" }
        ],
        next: (flags) => (flags.data || flags.asked) ? "s8_grounded" : "s8_shaky" },
      s8_grounded: { time: "6:30 PM",
        scene: "Because you looked at the data (or talked to users) this morning, you can tell your CEO: 'Reviews are #7 in our user complaints. Scheduling is #2. Let's finish scheduling first.' She nods.",
        stat: { label: "Numbers win", tone: "good" },
        choices: [
          { text: "Also send her a one-page note tomorrow. She'll want to share it.", mins: 40, shows: "+driven +careful", next: "s9" },
          { text: "Great, moving on. Don't overdo it.", mins: 3, next: "s9" },
          { text: "Offer to run a 2-week reviews test after scheduling launches.", mins: 25, shows: "+digs +business", next: "s9" }
        ] },
      s8_shaky: { time: "6:30 PM",
        scene: "Your CEO asks: 'So what do our users actually want most?' You don't have a clean answer. You mumble something about 'user feedback.' She looks unconvinced.",
        stat: { label: "You winged it", tone: "bad" },
        choices: [
          { text: "Admit it: 'Let me pull the numbers and get back to you tomorrow.'", mins: 15, shows: "++honest", next: "s9" },
          { text: "Sound confident. Repeat what your engineer said last week.", mins: 5, shows: "--honest", odds: 0.25, next: "s9" },
          { text: "Book a week of talking to users this week. Never be here again.", mins: 45, shows: "+digs +driven", next: "s9" }
        ] },
      s9: { time: "Launch day",
        scene: "The scheduling feature is live. First 24 hours: 12,000 users try it. 900 orders fail because of a bug in the payment step. The support inbox is exploding.",
        stat: { label: "Bug in the live app", tone: "bad" },
        choices: [
          { text: "Turn the feature off for now. Fix it. Turn it back on in a day.", mins: 30, shows: "+careful +safe", next: "s10" },
          { text: "Keep it on. Refund the 900 users. Tell engineers to fix it live.", mins: 60, shows: "+business -safe", next: "s10" },
          { text: "Blame the engineers publicly so leadership knows it wasn't you.", mins: 10, shows: "--together -honest", odds: 0.25, next: "s10" }
        ] },
      s10: { time: "One month later",
        scene: "The bug is fixed. 40,000 people now schedule orders every day. Nobody outside your team knows how many small decisions this took. Your engineer messages: 'Thanks for cutting it down in week one. We'd still be building otherwise.' Nobody sees you draw or code — but this feature exists because of the choices you made. This is the job.",
        stat: { label: "Quiet win", tone: "good" },
        choices: [] }
    }
  },
  astro: {
    intro: "You study space at a university. Twelve days ago a star in a far-away galaxy blew up and got millions of times brighter. Tonight you have one booked slot on a huge telescope in Chile, which you control from your laptop. It's your only slot for months, and the star is already fading. No right answers — just pick how you'd naturally work.",
    start: "s1",
    scenes: {
      s1: { time: "2:00 PM",
        scene: "Your slot runs 7 PM to midnight. You need a plan: what to point at, in what order, for how long. The weather page says clouds might roll in late.",
        stat: { label: "5 hours of sky", tone: "neutral" },
        choices: [
          { text: "Write the full plan now, minute by minute.", mins: 80, shows: "+careful -flexible", next: "s2" },
          { text: "Sketch a rough order and leave room to change it live.", mins: 25, shows: "+flexible", next: "s2" },
          { text: "Message the telescope operator: 'What usually goes wrong on nights like this?'", mins: 15, shows: "+together +careful", sets: { asked: true }, next: "s2" }
        ] },
      s2: { time: "3:15 PM",
        scene: "The program that turns telescope pictures into a brightness number was written by a student who graduated. You test it on last week's pictures. It crashes.",
        stat: { label: "Your main tool is broken", tone: "bad" },
        choices: [
          { text: "Rewrite the whole thing yourself. Clean, but it eats the afternoon.", mins: 150, shows: "+careful +driven", next: "s3" },
          { text: "Find the one line that breaks and patch it. Ugly, but working.", mins: 40, shows: "+digs +flexible", next: "s3" },
          { text: "Skip it tonight — measure the first few pictures by hand, fix it tomorrow.", mins: 20, shows: "+flexible -driven", next: "s3" }
        ] },
      s3: { time: "4:30 PM",
        scene: "Email from a team in Japan: they've been watching the same star and plan to publish in three weeks. Whoever publishes first gets the credit.",
        stat: { label: "Someone else is on it", tone: "bad" },
        choices: [
          { text: "Reply: 'Want to put our data together and publish it as one team?'", mins: 20, shows: "++together", next: "s4" },
          { text: "Say nothing. Work faster and hope your night goes better than theirs.", mins: 5, shows: "+driven -together", next: "s4" },
          { text: "Spend an hour reading everything they've published to see how far ahead they are.", mins: 60, shows: "+digs +careful", next: "s4" }
        ] },
      s4: { time: "5:45 PM",
        scene: "A student you look after knocks: their project is stuck and it's due Friday. The telescope opens in 75 minutes and you haven't eaten.",
        stat: { label: "Student stuck", tone: "neutral" },
        choices: [
          { text: "Give them 30 minutes now. Eat at your desk.", mins: 35, shows: "++warm", next: "s5" },
          { text: "'Send me the question in writing — I'll answer it tonight between shots.'", mins: 10, next: "s5" },
          { text: "'Tomorrow morning, I promise.' Then eat properly and set up.", mins: 45, shows: "-warm", next: "s5" }
        ] },
      s5: { time: "7:00 PM",
        scene: "The telescope opens. Your first pictures come back with bright straight scratches across them — satellites passing overhead. Two of your five pictures are ruined.",
        stat: { label: "Ruined pictures", tone: "bad" },
        choices: [
          { text: "Take extra pictures of everything, so a few ruined ones don't matter.", mins: 45, shows: "+safe +careful", next: "s6" },
          { text: "Keep going. Clean the scratches out of the pictures later.", mins: 10, shows: "+flexible -careful", next: "s6" },
          { text: "Stop and check when the satellites pass, then plan around them.", mins: 30, shows: "+careful +digs", next: "s6" }
        ] },
      s6: { time: "8:15 PM",
        scene: "The star is fainter than you expected. You can take a few long pictures (clearer, but you miss fast changes) or lots of short ones (grainier, but you see it change hour by hour).",
        stat: { label: "No second try", tone: "neutral" },
        choices: [
          { text: "A few long ones. Clean numbers you can trust.", mins: 60, shows: "+careful", next: "s7" },
          { text: "Lots of short ones. Watching it change is why you're here.", mins: 55, shows: "+digs", next: "s7" },
          { text: "Half the night each way. Split the difference.", mins: 60, shows: "+safe", next: "s7" }
        ] },
      s7: { time: "9:30 PM",
        scene: "The weather updates: clouds at 11 PM, not 1 AM. You have two hours left, not four. Your list still has the exploded star and a second one you promised a colleague.",
        stat: { label: "Half the night gone", tone: "bad" },
        choices: [
          { text: "Everything left goes to your star. Apologise to your colleague tomorrow.", mins: 20, shows: "+driven -together", next: "s8" },
          { text: "Twenty minutes on their target, the rest on yours.", mins: 25, shows: "+flexible +together", next: "s8" },
          { text: "Split it evenly. You promised — even if both sets end up thin.", mins: 20, shows: "+together +honest", next: "s8" }
        ] },
      s8: { time: "10:30 PM",
        scene: "Your rough numbers say the star is fading faster than any explosion you've read about. Either you've found something new, or something in your setup is wrong.",
        stat: { label: "Too good to be true", tone: "neutral" },
        choices: [
          { text: "Assume it's your mistake until proven otherwise. Check your setup.", mins: 30, shows: "+careful +honest" },
          { text: "Post it in the group chat right now — 'anyone seen this before?'", mins: 10, shows: "+together -careful" },
          { text: "Point at a normal star nearby. If that looks wrong too, it's your setup.", mins: 25, shows: "++digs +careful" }
        ],
        // flag-driven pivot: if you asked the operator for advice at 2 PM,
        // they're watching your night now and tip you off about the clouds.
        next: (flags) => flags.asked ? "s9_helped" : "s9_solo" },
      s9_solo: { time: "11:10 PM",
        scene: "Clouds are closing in. Maybe 25 minutes of clear sky left, and three things still on your list. Nobody else is awake to ask.",
        stat: { label: "25 minutes · alone", tone: "bad" },
        choices: [
          { text: "Take the one measurement that decides tomorrow's answer.", mins: 25, shows: "+digs +careful", next: "s10" },
          { text: "Grab all three fast. Something is better than nothing.", mins: 25, shows: "-careful", next: "s10" },
          { text: "Keep re-taking the same shot until the clouds hit.", mins: 25, shows: "-digs", next: "s10" }
        ] },
      s9_helped: { time: "11:10 PM",
        scene: "Clouds are closing in — maybe 25 minutes of clear sky left. The operator you messaged at 2 PM pings you: 'There's a clear gap to the east for about ten minutes. Want me to swing over?'",
        stat: { label: "25 minutes · a tip-off", tone: "neutral" },
        choices: [
          { text: "'Yes — take the gap, then straight back to my star.'", mins: 25, shows: "+flexible", next: "s10" },
          { text: "'No, stay where we are. I don't want to lose the star.'", mins: 25, shows: "-flexible", next: "s10" },
          { text: "'Your call — you know this sky better than I do.'", mins: 25, shows: "+together -leads", next: "s10" }
        ] },
      s10: { time: "11:50 PM",
        scene: "The telescope shuts for the night. You have 240 pictures and no idea yet what they say. Your colleague in Japan is awake and online.",
        stat: { label: "Night over", tone: "neutral" },
        choices: [
          { text: "Back everything up twice, write half a page on how the night went, sleep.", mins: 40, shows: "++careful", next: "s11" },
          { text: "Run the numbers now while you're still wired. Sleep after.", mins: 90, shows: "+digs +driven", next: "s11" },
          { text: "Message Japan: 'Got a full night. Still up for doing this together?'", mins: 25, shows: "+together", next: "s11" }
        ] },
      s11: { time: "9:15 AM (Thu)",
        scene: "You wake up to a chart made from last night's pictures. The star is fading in a pattern nobody has written about. It might be a real discovery, or a smudge on a mirror. Finding out will take eight months, four more nights like this one, and a lot of people telling you you're wrong. This is the job.",
        stat: { label: "Day 2", tone: "neutral" },
        choices: [] }
    }
  },
  aero: {
    intro: "You're an engineer on the engine team at a rocket company. In nine days a rocket you helped build launches a satellite for a paying customer. Today is the last big ground test of the engine before then. Go well, and you're clear. Go wrong, and the schedule is yours to save. No right answers — just pick how you'd naturally work.",
    start: "s1",
    scenes: {
      s1: { time: "7:30 AM",
        scene: "You open yesterday's test data over coffee. One temperature reading sat a little high all afternoon. Probably nothing. Maybe not.",
        stat: { label: "One reading looks off", tone: "neutral" },
        choices: [
          { text: "Dig into that reading before anything else.", mins: 60, shows: "+digs +careful", next: "s2" },
          { text: "Note it and move on — today's test will tell the truth.", mins: 15, shows: "-digs", next: "s2" },
          { text: "Ask the sensor team if they've seen it before.", mins: 20, shows: "+together", sets: { asked: true }, next: "s2" }
        ] },
      s2: { time: "9:00 AM",
        scene: "You go to tighten a key bolt. The drawing lists one tightness. The manual lists another. Both are signed off.",
        stat: { label: "Two numbers disagree", tone: "bad" },
        choices: [
          { text: "Stop and find out which one is right.", mins: 50, shows: "+careful +digs", next: "s3" },
          { text: "Use the tighter number to be safe.", mins: 10, shows: "+safe -digs", next: "s3" },
          { text: "Go with whatever the last test used.", mins: 10, shows: "-careful", odds: 0.25, next: "s3" }
        ] },
      s3: { time: "10:30 AM",
        scene: "You're running an hour behind. A teammate says, 'Let's skip the slow leak check — it always passes.'",
        stat: { label: "Behind by an hour", tone: "neutral" },
        choices: [
          { text: "No. We run every step.", mins: 30, shows: "++careful +safe", next: "s4" },
          { text: "Skip it, but write down that we did.", mins: 10, shows: "-careful", odds: 0.25, next: "s4" },
          { text: "Do the fast half now, the rest after.", mins: 20, shows: "+flexible", next: "s4" }
        ] },
      s4: { time: "12:00 PM",
        scene: "A nervous junior engineer asks a basic question you could answer in your sleep. The test is in three hours and you haven't eaten.",
        stat: { label: "Test in 3 hours", tone: "neutral" },
        choices: [
          { text: "Answer it properly. Eat at your desk.", mins: 35, shows: "+warm +together", next: "s5" },
          { text: "'Write it down — I'll get to it after the test.'", mins: 5, next: "s5" },
          { text: "Point them to the manual and keep setting up.", mins: 10, shows: "-warm", next: "s5" }
        ] },
      s5: { time: "1:30 PM",
        scene: "Fueling begins. You catch a faint smell near one fitting. Could be a tiny leak. Could be nothing.",
        stat: { label: "Maybe a leak", tone: "bad" },
        choices: [
          { text: "Halt fueling. Find the leak now.", mins: 60, shows: "++safe +careful", next: "s6" },
          { text: "Check that one fitting fast, then decide.", mins: 20, shows: "+hands +careful", next: "s6" },
          { text: "Keep fueling and watch the pressure.", mins: 10, shows: "-safe", next: "s6" }
        ] },
      s6: { time: "3:00 PM",
        scene: "Go or no-go. Weather's fine. But that one sensor from this morning is still reading high.",
        stat: { label: "Go or no-go", tone: "neutral" },
        choices: [
          { text: "Go. The backup sensor covers it.", mins: 20, shows: "-safe", next: "s7" },
          { text: "No-go. Swap the sensor first.", mins: 90, shows: "+careful +safe", next: "s7" },
          { text: "Push the call up to your lead.", mins: 15, shows: "-leads", next: "s7" }
        ] },
      s7: { time: "4:30 PM",
        scene: "Ignition. The engine roars for six seconds — then shuts itself down early. The room goes quiet.",
        stat: { label: "Early shutdown", tone: "bad" },
        choices: [
          { text: "Stay calm. Pull the data before anyone guesses.", mins: 40, shows: "+calm +digs +careful", next: "s8" },
          { text: "Call the customer now with what little you know.", mins: 20, shows: "+honest", next: "s8" },
          { text: "Tell the room it's probably that sensor.", mins: 10, shows: "-digs", odds: 0.25, next: "s8" }
        ] },
      s8: { time: "6:00 PM",
        scene: "The data is clear: a valve closed a hair too slowly and the engine protected itself. Either your setup, or a bad part.",
        stat: { label: "Found the cause", tone: "neutral" },
        choices: [
          { text: "Assume it's your mistake until proven otherwise.", mins: 40, shows: "+honest" },
          { text: "Put the valve supplier on blast in the report.", mins: 10, shows: "-calm", odds: 0.25 },
          { text: "Test a spare valve to be sure.", mins: 35, shows: "+digs +hands" }
        ],
        // flag-driven pivot: if you asked the sensor team at 7:30 AM, they're
        // watching your test now and come back with the fix.
        next: (flags) => flags.asked ? "s9_helped" : "s9_solo" },
      s9_solo: { time: "7:30 PM",
        scene: "Everyone's gone home. Either you fix it clean and re-test tomorrow, or you patch it and re-fire tonight to save a day.",
        stat: { label: "Fix clean or save a day", tone: "bad" },
        choices: [
          { text: "One clean fix. Test it fresh tomorrow.", mins: 60, shows: "+careful", next: "s10" },
          { text: "Patch it fast and re-fire tonight.", mins: 40, shows: "-careful -safe", next: "s10" },
          { text: "Keep re-reading the same plot.", mins: 30, shows: "-leads", odds: 0.25, next: "s10" }
        ] },
      s9_helped: { time: "7:30 PM",
        scene: "The sensor team you asked this morning pings you: 'Saw your shutdown. We hit the same valve last year — here's the fix we used.'",
        stat: { label: "A fix from the sensor team", tone: "neutral" },
        choices: [
          { text: "Take their fix. Test it fresh tomorrow.", mins: 50, shows: "+together +careful", next: "s10" },
          { text: "Thanks — but check it yourself first.", mins: 60, shows: "+careful +digs", next: "s10" },
          { text: "Re-fire tonight on their word.", mins: 40, shows: "-safe -careful", odds: 0.25, next: "s10" }
        ] },
      s10: { time: "9:00 PM",
        scene: "Long day. You can write the report while it's fresh, or deal with it in the morning.",
        stat: { label: "Day over", tone: "neutral" },
        choices: [
          { text: "Write a clear half-page now, then sleep.", mins: 40, shows: "+careful", next: "s11" },
          { text: "Run one more check, then write it.", mins: 70, shows: "+driven +careful", next: "s11" },
          { text: "Home now. Write it in the morning.", mins: 10, shows: "-driven", next: "s11" }
        ] },
      s11: { time: "8:00 AM (next day)",
        scene: "The valve is swapped and the fix holds on the morning re-test. The launch is still on — nine days out. Nobody outside your team will ever know a six-second shutdown almost moved the date. This is the job: not the launch everyone watches, but the quiet afternoon that made it possible.",
        stat: { label: "Day 2", tone: "neutral" },
        choices: [] }
    }
  },
  robot: {
    intro: "You're a robotics engineer at a company that builds arms for warehouses. In six days a customer watches your arm pick and pack boxes live — if it works clean, they buy forty. Today you have to make it real, not just make it work on your screen. No right answers — just pick how you'd naturally work.",
    start: "s1",
    scenes: {
      // THREE threads that come back and bite. (1) THE SIM: your grab works
      // perfectly in the simulator — trust it onto the real arm and it crashes,
      // because the sim never knew the box was slick. (2) THE SENSOR: a depth
      // sensor reads wrong; blame Marcus the hardware tech or check your own
      // code first — it was your code all along. (3) THE DEMO: hard-code the
      // path so it looks flawless, or make the arm truly see. Short and plain.
      s1: { time: "9:00 AM",
        scene: "Your new grab works every single time in the simulator — smooth, fast, clean. The real arm sits right next to you, powered down.",
        stat: { label: "Works on screen", tone: "neutral" },
        choices: [
          { text: "Run it slow on the real arm and watch every move.", mins: 45, shows: "+careful +hands", sets: { testedReal: true }, next: "s2" },
          { text: "Run it at full speed — the sim already proved it works.", mins: 15, shows: "-safe -careful", odds: 0.25, mark: { id: "trustedSim", note: "you ran the grab straight from the simulator onto the real arm at full speed" }, next: "s2" },
          { text: "Skip the arm for now. Move to the next task.", mins: 10, shows: "-hands -careful", odds: 0.25, mark: { id: "skippedReal", note: "you never once ran the new grab on the real arm" }, next: "s2" }
        ] },
      s2: { time: "9:50 AM",
        scene: "Marcus, the hardware tech, leans in. 'Heads up — that depth sensor's been reading short all week. The arm might think the box is closer than it is.'",
        stat: { label: "A sensor's lying", tone: "bad" },
        choices: [
          { text: "Sit with Marcus and trace it together, wire to code.", mins: 40, shows: "+together +digs +hands", sets: { tracedTogether: true }, next: "s3" },
          { text: "Check your own code that reads the sensor first.", mins: 30, shows: "+honest +digs", sets: { checkedCode: true }, next: "s3" },
          { text: "'That's a hardware thing. Your bench, not mine.'", mins: 5, shows: "-together", odds: 0.25, mark: { id: "blamedMarcus", note: "you told Marcus the flaky sensor was his problem and walked off" }, next: "s3" }
        ] },
      s3: { time: "10:40 AM",
        scene: "You test the grip on a real box. It holds — but it squeezes hard enough to dent a soft one. The sim never showed that. Boxes come in both kinds.",
        stat: { label: "Grip's too tight", tone: "neutral" },
        choices: [
          { text: "Leave it. Run more boxes and watch which ones it hurts.", mins: 15, shows: "+digs", sets: { watchedBoxes: true }, next: "s4" },
          { text: "Tune the grip force properly, one box type at a time.", mins: 60, shows: "++careful +hands", next: "s4" },
          { text: "Just loosen it a lot to be safe.", mins: 20, shows: "-careful", mark: { id: "loosenedBlind", note: "you loosened the grip before you knew which boxes it dropped" }, next: "s4" }
        ] },
      // THREAD (sim) bites here if you trusted it; else a plain status beat.
      s4: { time: "11:30 AM",
        scene: (ctx) => (ctx.has("trustedSim") || ctx.has("skippedReal"))
          ? "You finally run the grab on the real arm. The sim never knew the box was slick — the arm swings too hard, clips the crate, and knocks it off the table. Loud. Marcus looks over. Six days to the demo."
          : "The real arm runs the grab clean — you caught the slick-box problem this morning before it could break anything. Dana, your manager, stops by: 'Quick status?'",
        stat: (ctx) => (ctx.has("trustedSim") || ctx.has("skippedReal")) ? { label: "It hit the crate", tone: "bad" } : { label: "On track", tone: "neutral" },
        choices: (ctx) => (ctx.has("trustedSim") || ctx.has("skippedReal"))
          ? [
              { text: "Stop. Find why the real box moves unlike the sim.", mins: 50, shows: "++digs +careful", sets: { foundSlip: true }, next: "s5" },
              { text: "Bolt a slower speed on top and keep going.", mins: 25, shows: "-digs", next: "s5" },
              { text: "Blame the box. Swap in a grippy one and carry on.", mins: 10, shows: "-digs", odds: 0.25, mark: { id: "fakedBox", note: "you swapped in an easy box instead of fixing why the arm missed the real one" }, next: "s5" }
            ]
          : [
              { text: "Give Dana the real status — what works, what doesn't.", mins: 20, shows: "++honest", next: "s5" },
              { text: "Short version now, details after the next test.", mins: 5, next: "s5" },
              { text: "Tell her it's basically done.", mins: 5, shows: "--honest", next: "s5" }
            ] },
      // THREAD (grip) climax: a real box gets crushed. Honest log, or hide it.
      s5: { time: "1:00 PM",
        scene: (ctx) => ctx.has("watchedBoxes")
          ? "The grip you left alone this morning: on the tenth pick it crushes a soft box flat. You were watching — you saw the exact force it failed at."
          : "On the tenth pick the arm crushes a soft box flat. You hadn't thought the grip was that hard.",
        stat: { label: "A box gets crushed", tone: "bad" },
        choices: [
          { text: "Say nothing. Log the exact box and the force it failed at.", mins: 35, shows: "+careful +digs", sets: { loggedFail: true }, next: "s6" },
          { text: "Reset it quietly and hope it was a one-off.", mins: 10, shows: "-digs", odds: 0.25, mark: { id: "dismissedCrush", note: "you reset a crushed box and called it a one-off" }, next: "s6" },
          { text: "Set the box by hand so the run still looks clean.", mins: 10, shows: "-honest", odds: 0.25, mark: { id: "handFed", note: "you hand-fed the arm a box instead of letting it fail honestly" }, next: "s6" }
        ] },
      // THREAD (sensor) callback: it was your code; Marcus heard you blame him.
      s6: { time: "2:30 PM",
        scene: (ctx) => ctx.has("blamedMarcus")
          ? "The sensor was fine. Your code read it in the wrong units the whole time — your bug, start to finish. Marcus is one bench over. He heard you call it his this morning."
          : "You find it: your code read the sensor in the wrong units. A small fix, but it explains half of today's misses.",
        stat: (ctx) => ctx.has("blamedMarcus") ? { label: "It was your code", tone: "bad" } : { label: "Found the real bug", tone: "neutral" },
        choices: (ctx) => {
          const arr = [
            { text: "Fix the units and re-run every test that leaned on it.", mins: 45, shows: "++careful", sets: { reran: true }, next: "s7" },
            { text: "Patch the one number and move on.", mins: 15, shows: "-careful", next: "s7" }
          ];
          if (ctx.has("blamedMarcus"))
            arr.push({ text: "Go to Marcus: 'The sensor was fine. It was my code. I shouldn't have put it on you.'", mins: 20, shows: "++honest", mark: { id: "facedMarcus", note: "you owned the bug to Marcus's face after blaming him for it" }, next: "s7" });
          return arr;
        } },
      // THREAD (demo) opens. The quiet way out, plus a recovery only earlier
      // ducks unlock.
      s7: { time: "4:00 PM",
        scene: "You could hard-code the exact path for the demo boxes — same spots every time, flawless on camera. Nobody checks whether the arm can really see.",
        stat: { label: "An easy way out", tone: "bad" },
        choices: (ctx) => {
          const arr = [
            { text: "No. Make it find any box, anywhere on the table.", mins: 60, shows: "+honest +driven", sets: { realVision: true }, next: "s8" },
            { text: "Hard-code the demo, keep fixing the real thing after.", mins: 30, shows: "+business", next: "s8" },
            { text: "Hard-code it and call it done.", mins: 15, shows: "--honest", odds: 0.25, mark: { id: "fakeDemo", note: "you hard-coded the demo path so the arm only looked like it could see" }, next: "s8" }
          ];
          if (ctx.has("dismissedCrush") || ctx.has("handFed") || ctx.has("loosenedBlind") || ctx.has("fakedBox"))
            arr.push({ text: "Go back to the failure you papered over earlier and fix the real cause.", mins: 50, shows: "+careful +honest", mark: { id: "ownedIt", note: "you went back to the failure you'd papered over and fixed it for real" }, next: "s8" });
          return arr;
        } },
      s8: { time: "5:15 PM",
        scene: "The arm hands each box to the conveyor. Every tenth one it lets go a beat early and the box tips. Small — but the customer will see it. You've got one real fix left in you today.",
        stat: { label: "The handoff tips", tone: "neutral" },
        choices: [
          { text: "Rebuild the handoff around what you watched go wrong.", mins: 50, shows: "+careful +driven" },
          { text: "Bolt a two-second pause in and hope nobody times it.", mins: 20, shows: "-careful" },
          { text: "Try one fix and test it against yesterday's log.", mins: 40, shows: "+careful" }
        ],
        next: (flags) => (flags.tracedTogether || flags.checkedCode) ? "s9_helped" : "s9_solo" },
      s9_solo: { time: "6:45 PM",
        scene: "Everyone's gone. You can design one clean handoff and test it fresh tomorrow, or bolt something on tonight to feel finished.",
        stat: { label: "Clean fix or quick patch", tone: "bad" },
        choices: [
          { text: "One clear fix. Test it fresh tomorrow.", mins: 60, shows: "+careful", next: "s10" },
          { text: "Patch it tonight. Deal with it later.", mins: 40, shows: "-careful", next: "s10" },
          { text: "Keep re-running the same tipping handoff.", mins: 30, shows: "-digs", odds: 0.25, next: "s10" }
        ] },
      s9_helped: { time: "6:45 PM",
        scene: "Marcus stays late. 'You traced that sensor with me this morning — my turn. What if the gripper tells the conveyor the second it actually lets go, instead of guessing on a timer?'",
        stat: { label: "Marcus has your back", tone: "neutral" },
        choices: [
          { text: "Love it. Wire it up together, test tomorrow.", mins: 50, shows: "+together +hands", next: "s10" },
          { text: "Good idea — let me build it right first.", mins: 60, shows: "+careful -together", next: "s10" },
          { text: "Bolt it on tonight on his word.", mins: 40, shows: "-careful", next: "s10" }
        ] },
      s10: { time: "8:00 PM",
        scene: "Last thing: write up what the arm actually did today — every fail — so the whole team learns from it, not just you.",
        stat: { label: "Write it down", tone: "neutral" },
        choices: (ctx) => {
          const arr = [
            { text: "Honest log: every drop, every crush, what you'd change.", mins: 40, shows: "+honest +careful", sets: { honestLog: true }, next: "s11" },
            { text: "Keep it short and upbeat. Skip the ugly runs.", mins: 20, shows: "-honest", next: "s11" },
            { text: "Too tired. Write it from memory in the morning.", mins: 10, shows: "-driven", next: "s11" }
          ];
          if (ctx.has("fakeDemo"))
            arr.push({ text: "Write the real log — and admit the demo path is hard-coded, not solved.", mins: 45, shows: "++honest +careful", mark: { id: "ownedIt", note: "you put the hard-coded demo in the log instead of hiding it" }, next: "s11" });
          return arr;
        } },
      // The day, read back. Every open thread — or one you made right — named.
      s11: { time: "9:00 AM (next day)",
        scene: (ctx) => {
          const threads = [];
          // sim / real
          if (ctx.has("fakedBox")) threads.push("a miss you blamed on a slick box instead of your own code");
          else if (ctx.has("foundSlip")) threads.push("a crash you chased back to why the real box moves unlike the sim");
          else if (ctx.has("testedReal")) threads.push("a grab you caught on the real arm before it could break anything");
          // demo / grip honesty
          if (ctx.has("fakeDemo") && !ctx.has("ownedIt")) threads.push("a demo that only looks like the arm can see");
          else if (ctx.has("ownedIt")) threads.push("a failure you'd papered over, then went back and owned");
          else if (ctx.has("realVision")) threads.push("an arm that can find any box, not just the demo ones");
          else if (ctx.has("handFed")) threads.push("a run you hand-fed so it would look clean");
          else if (ctx.has("dismissedCrush")) threads.push("a crushed box you waved off as a one-off");
          else if (ctx.has("loosenedBlind")) threads.push("a grip you loosened before you knew what it dropped");
          // sensor / Marcus
          if (ctx.has("facedMarcus")) threads.push("a bug you owned to Marcus's face");
          else if (ctx.has("blamedMarcus")) threads.push("a teammate who heard you blame him for your own bug");
          else if (ctx.has("tracedTogether")) threads.push("a sensor you and Marcus ran down together");

          const hid = (ctx.has("fakeDemo") && !ctx.has("ownedIt"))
            || ctx.has("fakedBox")
            || (ctx.has("blamedMarcus") && !ctx.has("facedMarcus"))
            || ((ctx.has("handFed") || ctx.has("dismissedCrush")) && !ctx.has("ownedIt"));
          const clean = !hid && (ctx.has("foundSlip") || ctx.has("realVision") || ctx.has("ownedIt") || ctx.has("tracedTogether") || ctx.has("checkedCode") || ctx.has("facedMarcus") || ctx.has("testedReal"));

          const close = clean
            ? " Nothing rolling into that demo is something you're hoping nobody looks at. This is the job."
            : hid
              ? " Part of what rolls into that demo is something you're hoping nobody looks at too closely. This is the job."
              : " The arm will do exactly what you taught it, in front of everyone. This is the job.";
          const opener = "The handoff holds — ten boxes to the conveyor, not one tips.";
          const middle = threads.length
            ? ` But the arm that goes in front of the customer in five days carries ${oxford(threads)}.`
            : " The arm goes in front of the customer in five days.";
          return opener + middle + close;
        },
        stat: (ctx) => {
          const debts = [
            ctx.has("fakeDemo") && !ctx.has("ownedIt"),
            ctx.has("fakedBox"),
            ctx.has("blamedMarcus") && !ctx.has("facedMarcus")
          ].filter(Boolean).length;
          return debts >= 2
            ? { label: "The bill comes due", tone: "bad" }
            : debts === 0
              ? { label: "A day you'd run again", tone: "good" }
              : { label: "Day 2", tone: "neutral" };
        },
        choices: [] }
    }
  },
  gamedesign: {
    intro: "You design games at a mid-size studio. A new level ships in nine days, and today ten real players try it for the first time while you watch. Most of your morning isn't making the game — it's telling other people exactly how it should work. No right answers — just pick how you'd naturally work.",
    start: "s1",
    scenes: {
      // THREE THREADS that come back and bite. (1) The NOTE you hand Emma, a
      // programmer blocked on you — rush it and she builds the wrong thing. (2)
      // The TESTER who gets stuck — watch honestly, explain it away, or hide it.
      // (3) The CUT that lands on Jake, an artist — do it behind his back or to
      // his face. Short and plain on purpose.
      s1: { time: "9:00 AM",
        scene: "Emma, a programmer, is stuck waiting on you. She needs to know exactly how the guard reacts when a player is spotted. Nothing happens until she has it.",
        stat: { label: "Someone's blocked on you", tone: "bad" },
        choices: [
          { text: "Write her one clear page: every case, spelled out.", mins: 55, shows: "++careful", sets: { clearNote: true }, next: "s2" },
          { text: "Sit with her 20 min and work it out together.", mins: 25, shows: "+together +warm", sets: { pairedEmma: true }, next: "s2" },
          { text: "Send three quick lines, promise the rest later.", mins: 10, shows: "-careful", mark: { id: "vagueNote", note: "you handed Emma half a note and promised to finish it later" }, next: "s2" }
        ] },
      s2: { time: "10:00 AM",
        scene: "Your lead: 'We can't finish both. The secret room, or the big hall the artists already built for the trailer. Cut one.'",
        stat: { label: "Cut one thing", tone: "neutral" },
        choices: [
          { text: "Cut the secret room. Keep the hall.", mins: 15, shows: "+business -original", next: "s3" },
          { text: "Cut the hall — the room is more fun to play.", mins: 15, shows: "+original +leads", mark: { id: "cutJakeCold", note: "you cut the hall Jake built without telling him first" }, next: "s3" },
          { text: "Grab Jake first: 'Your hall or the room — help me pick.'", mins: 30, shows: "+together +warm", sets: { loopedJake: true }, next: "s3" }
        ] },
      s3: { time: "11:15 AM",
        scene: "You replay the level. One jump feels unfair every time — you can't land it clean either. Players arrive in under two hours.",
        stat: { label: "A jump feels off", tone: "neutral" },
        choices: [
          { text: "Leave it. Watch if players actually trip on it.", mins: 10, shows: "+digs", sets: { watching: true }, next: "s4" },
          { text: "Rebuild the jump now, before anyone sees it.", mins: 70, shows: "+driven +careful", next: "s4" },
          { text: "Just make it easier to be safe.", mins: 25, shows: "+safe", mark: { id: "softenedBlind", note: "you made the jump easier before a single player had tried it" }, next: "s4" }
        ] },
      // THREAD (note) bites here if you rushed it; otherwise a plain lunch beat.
      s4: { time: "12:30 PM",
        scene: (ctx) => ctx.has("vagueNote")
          ? "Emma built the guard off your three lines. It walks through walls and ignores the player. 'This is what your note said,' she says, flat. Players arrive in 30 minutes."
          : (ctx.has("clearNote") || ctx.has("pairedEmma"))
            ? "Emma's guard works exactly like you described. She's already onto the next thing. A new designer catches you at the door with a question you could answer in your sleep — and you haven't eaten."
            : "A new designer catches you with a question you could answer in your sleep. Players arrive in 30 minutes and you haven't eaten.",
        stat: (ctx) => ctx.has("vagueNote") ? { label: "She built the wrong thing", tone: "bad" } : { label: "Playtest in 30 min", tone: "neutral" },
        choices: (ctx) => ctx.has("vagueNote")
          ? [
              { text: "'My note was half-done. Let's fix it together, now.'", mins: 40, shows: "+honest +together", sets: { fixedNote: true }, next: "s5" },
              { text: "Patch the worst of it yourself, quietly.", mins: 30, shows: "-honest", next: "s5" },
              { text: "'It's all in the note if you read it closely.'", mins: 5, shows: "-honest -warm", odds: 0.25, mark: { id: "blamedEmma", note: "you blamed Emma for building exactly what your half-note told her to" }, next: "s5" }
            ]
          : [
              { text: "Answer it properly. Eat at your desk.", mins: 25, shows: "+warm +together", next: "s5" },
              { text: "'Short version now, the full one after the test.'", mins: 5, next: "s5" },
              { text: "Wave them off and keep setting up.", mins: 5, shows: "-warm", next: "s5" }
            ] },
      // THREAD (tester) opens. If you were watching, it's the jump you doubted.
      s5: { time: "1:00 PM",
        scene: (ctx) => ctx.has("watching")
          ? "The jump you doubted this morning: a player tries it four times, says 'this is broken,' and quits. The room is watching you, not them."
          : "A player hits the jump, tries four times, says 'this is broken,' and quits. You hadn't thought it was that hard.",
        stat: { label: "A player gives up", tone: "bad" },
        choices: [
          { text: "Say nothing. Note exactly where they stopped.", mins: 35, shows: "++digs", sets: { noted: true }, next: "s6" },
          { text: "Lean over and show them the trick.", mins: 10, shows: "-digs", mark: { id: "coached", note: "you talked a tester past the part instead of watching them fail" }, next: "s6" },
          { text: "Decide it's just this one player. Move on.", mins: 5, shows: "--digs", odds: 0.25, mark: { id: "dismissedTester", note: "you waved off a tester getting stuck as a one-off" }, next: "s6" }
        ] },
      // THREAD (cut) callback: Jake overhears if you cut him cold. Gated apology.
      s6: { time: "2:30 PM",
        scene: (ctx) => (ctx.has("cutJakeCold"))
          ? "Feedback's in and it's split — half loved the hard jump, half hated it. Then a tester asks where the big hall from the trailer went. Jake's one desk over. He heard."
          : "Feedback's in and it's split — half the players loved the hard jump, half hated it. Both sides feel strongly.",
        stat: (ctx) => ctx.has("cutJakeCold") ? { label: "Jake heard that", tone: "bad" } : { label: "Split down the middle", tone: "neutral" },
        choices: (ctx) => {
          const arr = [
            { text: "Find the one change that works for both sides.", mins: 50, shows: "+flexible +original", next: "s7" },
            { text: "Trust the players this level is built for.", mins: 20, shows: "+leads +business", next: "s7" },
            { text: "Keep it hard. You like it that way.", mins: 10, shows: "-digs", next: "s7" }
          ];
          if (ctx.has("cutJakeCold"))
            arr.push({ text: "Turn to Jake: 'I cut your hall. Here's why — my call, I should've told you.'", mins: 25, shows: "++honest", mark: { id: "facedJake", note: "you owned the cut to Jake's face instead of letting him overhear it" }, next: "s7" });
          return arr;
        } },
      // THREAD (tester) climax: the quiet way out, and a recovery that only
      // exists because you ducked the tester earlier.
      s7: { time: "4:00 PM",
        scene: "You could quietly make that jump trivial so tomorrow's test looks clean. Nobody checks the before and after.",
        stat: { label: "An easy way out", tone: "bad" },
        choices: (ctx) => {
          const arr = [
            { text: "No. Find the real reason it reads as unfair, and fix that.", mins: 60, shows: "++digs +careful", sets: { realFix: true }, next: "s8" },
            { text: "Soften it a touch and test it again tomorrow.", mins: 30, shows: "+careful +flexible", next: "s8" },
            { text: "Make it trivial. Clean numbers, done.", mins: 15, shows: "-honest -careful", odds: 0.25, mark: { id: "fakeFix", note: "you made the hard part trivial so the playtest numbers would look good" }, next: "s8" }
          ];
          if (ctx.has("dismissedTester") || ctx.has("coached") || ctx.has("softenedBlind"))
            arr.push({ text: "Go back to the tester you brushed off and fix what they showed you.", mins: 50, shows: "+honest +driven", mark: { id: "ownedIt", note: "you went back to the feedback you'd waved off and fixed the real cause" }, next: "s8" });
          return arr;
        } },
      // Route on the note thread: invest in Emma and she's in your corner now.
      s8: { time: "5:00 PM",
        scene: "The jump's handled. The level's last beat still lands flat — every player felt it, same as you did at breakfast. One real fix left in you today.",
        stat: { label: "The ending falls flat", tone: "neutral" },
        choices: [
          { text: "Rebuild the last beat around what you watched players do.", mins: 50, shows: "+original +driven +digs" },
          { text: "Bolt a flashy effect on the end and hope it carries.", mins: 20, shows: "-careful -digs", odds: 0.25 },
          { text: "Try one idea and test it on a teammate first.", mins: 40, shows: "+original +together" }
        ],
        next: (flags) => (flags.pairedEmma || flags.clearNote) ? "s9_helped" : "s9_solo" },
      s9_solo: { time: "6:30 PM",
        scene: "Everyone's gone. You can design one clean ending and test it fresh tomorrow, or bolt something on tonight to feel finished.",
        stat: { label: "Clean fix or quick patch", tone: "bad" },
        choices: [
          { text: "One clear idea. Test it fresh tomorrow.", mins: 60, shows: "+original +careful", next: "s10" },
          { text: "Patch it tonight. Deal with it later.", mins: 40, shows: "-careful", next: "s10" },
          { text: "Keep replaying the same flat ending.", mins: 30, shows: "-flexible", odds: 0.25, next: "s10" }
        ] },
      s9_helped: { time: "6:30 PM",
        scene: "Emma stays late. 'You unblocked me this morning — my turn. What if the guard from earlier shows up at the end as a callback?'",
        stat: { label: "Emma's got your back", tone: "neutral" },
        choices: [
          { text: "Love it. Build it together, test tomorrow.", mins: 50, shows: "+together +original", next: "s10" },
          { text: "Good seed — make it your own first.", mins: 60, shows: "+original -together", next: "s10" },
          { text: "Bolt it on tonight on her word.", mins: 40, shows: "-careful", odds: 0.25, next: "s10" }
        ] },
      s10: { time: "8:00 PM",
        scene: "Last thing: write up what you watched players do, so the whole team learns from it — not just you.",
        stat: { label: "Write it down", tone: "neutral" },
        choices: (ctx) => {
          const arr = [
            { text: "Honest page: what broke, what you'd change, warts and all.", mins: 40, shows: "+honest +careful", sets: { honestNotes: true }, next: "s11" },
            { text: "Keep it short and upbeat. Skip the messy parts.", mins: 20, shows: "-honest", next: "s11" },
            { text: "Too tired. Write it from memory in the morning.", mins: 10, shows: "-driven", next: "s11" }
          ];
          if (ctx.has("fakeFix"))
            arr.push({ text: "Write the real page — and admit you'd hidden the jump, not fixed it.", mins: 45, shows: "++honest +careful", mark: { id: "ownedIt", note: "you put the hidden jump in the notes instead of burying it" }, next: "s11" });
          return arr;
        } },
      // The day, read back. Every open thread — or one you made right — gets named.
      s11: { time: "9:00 AM (next day)",
        scene: (ctx) => {
          const threads = [];
          // note / Emma
          if (ctx.has("blamedEmma")) threads.push("a teammate you blamed for your own rushed note");
          else if (ctx.has("fixedNote")) threads.push("a note you left half-done, then came back and finished");
          else if (ctx.has("pairedEmma")) threads.push("a programmer who had a good day because you sat with her");
          else if (ctx.has("clearNote")) threads.push("a note clear enough for someone else to build from");
          // tester / jump
          if (ctx.has("fakeFix") && !ctx.has("ownedIt")) threads.push("a hard part you hid instead of fixed");
          else if (ctx.has("ownedIt")) threads.push("feedback you brushed off, then went back and owned");
          else if (ctx.has("realFix")) threads.push("a part you fixed at the root, not the surface");
          else if (ctx.has("coached")) threads.push("a part you explained away instead of fixing");
          else if (ctx.has("softenedBlind")) threads.push("a jump you softened before anyone tried it");
          // cut / Jake
          if (ctx.has("facedJake")) threads.push("a cut you owned to the artist's face");
          else if (ctx.has("cutJakeCold")) threads.push("an artist who heard his work was cut from a stranger");
          else if (ctx.has("loopedJake")) threads.push("an artist who helped you choose the cut");

          const hid = (ctx.has("fakeFix") && !ctx.has("ownedIt"))
            || ctx.has("blamedEmma")
            || (ctx.has("cutJakeCold") && !ctx.has("facedJake"));
          const clean = !hid && (ctx.has("realFix") || ctx.has("ownedIt") || ctx.has("pairedEmma") || ctx.has("clearNote") || ctx.has("fixedNote") || ctx.has("facedJake"));

          const close = clean
            ? " Nothing shipping today is something you're hoping nobody looks at. This is the job."
            : hid
              ? " Part of what ships today is something you're hoping nobody looks at too closely. This is the job."
              : " You'll never get the credit, and the players will never know. This is the job.";
          const opener = "The new ending lands — the next test group goes quiet at exactly the right moment.";
          const middle = threads.length
            ? ` But the level that ships in eight days carries ${oxford(threads)}.`
            : " The level ships in eight days.";
          return opener + middle + close;
        },
        stat: (ctx) => {
          const debts = [
            ctx.has("fakeFix") && !ctx.has("ownedIt"),
            ctx.has("blamedEmma"),
            ctx.has("cutJakeCold") && !ctx.has("facedJake")
          ].filter(Boolean).length;
          return debts >= 2
            ? { label: "The bill comes due", tone: "bad" }
            : debts === 0
              ? { label: "A day you'd run again", tone: "good" }
              : { label: "Day 2", tone: "neutral" };
        },
        choices: [] }
    }
  },
  quantum: {
    intro: "You're an engineer on a quantum computer team at a research lab. The chip lives in a fridge colder than deep space, and even then its answers come back half noise. In six days you have to show it solving one real problem in front of the people who fund you. Today the chip is acting up. No right answers — just pick how you'd naturally work.",
    start: "s1",
    scenes: {
      s1: { time: "8:30 AM",
        scene: "Last night's run finished. The results are noisier than yesterday's — the chip is making more mistakes, and you don't know why.",
        stat: { label: "Noisier than yesterday", tone: "bad" },
        choices: [
          { text: "Dig into what changed overnight.", mins: 60, shows: "++digs", next: "s2" },
          { text: "Re-run it once before you worry.", mins: 30, shows: "+calm", next: "s2" },
          { text: "Ask the fridge team if anything moved.", mins: 20, shows: "+together", sets: { asked: true }, next: "s2" }
        ] },
      s2: { time: "10:00 AM",
        scene: "Two possible causes: a loose wire, or one bad qubit dragging the rest down. You can't chase both at once.",
        stat: { label: "Two suspects", tone: "neutral" },
        choices: [
          { text: "Design one test that rules one of them out.", mins: 50, shows: "+digs +careful", next: "s3" },
          { text: "Chase the wiring hunch first.", mins: 30, shows: "+hands", next: "s3" },
          { text: "Swap the qubit and hope.", mins: 20, shows: "-careful", odds: 0.25, next: "s3" }
        ] },
      s3: { time: "11:30 AM",
        scene: "A quiet thought: you could tidy the demo so the chip looks cleaner than it really is. Nobody would catch it in the room.",
        stat: { label: "A tempting shortcut", tone: "bad" },
        choices: [
          { text: "No. A faked demo helps no one.", mins: 20, shows: "++honest", next: "s4" },
          { text: "Tidy the chart, keep the real data under it.", mins: 25, shows: "+business", next: "s4" },
          { text: "Smooth it out. Just for the demo.", mins: 15, shows: "--honest", odds: 0.25, next: "s4" }
        ] },
      s4: { time: "1:00 PM",
        scene: "A new teammate is completely lost and the demo is five days out. You haven't had lunch.",
        stat: { label: "Demo in 5 days", tone: "neutral" },
        choices: [
          { text: "Walk them through it. Eat later.", mins: 35, shows: "+warm +together", next: "s5" },
          { text: "'Send me your question — I'll answer tonight.'", mins: 10, next: "s5" },
          { text: "Point them to the notes and keep going.", mins: 10, shows: "-warm", next: "s5" }
        ] },
      s5: { time: "2:30 PM",
        scene: "The fridge warms by a hair. Everything drifts. You can recalibrate properly (slow) or re-tune fast and push on.",
        stat: { label: "The fridge drifted", tone: "bad" },
        choices: [
          { text: "Stop and recalibrate properly.", mins: 70, shows: "++careful", next: "s6" },
          { text: "Quick re-tune, keep moving.", mins: 30, shows: "+flexible", next: "s6" },
          { text: "Ignore it — it's tiny.", mins: 10, shows: "--careful", odds: 0.25, next: "s6" }
        ] },
      s6: { time: "4:00 PM",
        scene: "Pick the demo problem: a small one the chip can actually finish, or a flashy one that looks great if it holds — and embarrassing if it doesn't.",
        stat: { label: "Pick the demo", tone: "neutral" },
        choices: [
          { text: "The honest one you can actually run.", mins: 40, shows: "+honest +safe", next: "s7" },
          { text: "The flashy one, and hope it holds.", mins: 30, shows: "--safe", next: "s7" },
          { text: "Prep both, decide on the day.", mins: 50, shows: "+driven", next: "s7" }
        ] },
      s7: { time: "5:00 PM",
        scene: "A rival lab posts a flashier result online. Your group chat lights up. Some of it looks too good to be real.",
        stat: { label: "Someone's ahead", tone: "bad" },
        choices: [
          { text: "Read it closely for what's real vs hype.", mins: 50, shows: "++digs", next: "s8" },
          { text: "Rush to match them tonight.", mins: 40, shows: "+driven -calm", next: "s8" },
          { text: "Message them — want to compare notes?", mins: 20, shows: "+together +digs", next: "s8" }
        ] },
      s8: { time: "6:30 PM",
        scene: "Your fix seems to work. The chip's answers suddenly look clean — almost too clean. Either you cracked it, or you're fooling yourself.",
        stat: { label: "Too clean to trust", tone: "neutral" },
        choices: [
          { text: "Assume you fooled yourself. Re-check.", mins: 40, shows: "+careful +honest" },
          { text: "Post it to the team chat right now.", mins: 10, shows: "+together -careful" },
          { text: "Run it on a problem you know the answer to.", mins: 35, shows: "+digs +careful" }
        ],
        // flag-driven pivot: if you asked the fridge team at 8:30 AM, they come
        // back now with a clue about the drift.
        next: (flags) => flags.asked ? "s9_helped" : "s9_solo" },
      s9_solo: { time: "7:45 PM",
        scene: "The fridge cycles in half an hour and resets everything. You get one more good run before then. Nobody's around to check your thinking.",
        stat: { label: "One run left · alone", tone: "bad" },
        choices: [
          { text: "The one run that settles the demo.", mins: 30, shows: "+careful +digs", next: "s10" },
          { text: "Three quick runs, take the best.", mins: 30, shows: "-honest -careful", next: "s10" },
          { text: "Re-run the same thing, nervous.", mins: 30, shows: "-calm", odds: 0.25, next: "s10" }
        ] },
      s9_helped: { time: "7:45 PM",
        scene: "The fridge team you asked this morning pings you: 'Found it — a pump kicked in overnight and shook the line. Here's the window where it's quiet.'",
        stat: { label: "A clue from the fridge team", tone: "neutral" },
        choices: [
          { text: "Use their window. Run the clean test.", mins: 30, shows: "+together +careful", next: "s10" },
          { text: "Thanks — verify it yourself first.", mins: 45, shows: "+careful +digs", next: "s10" },
          { text: "Trust it blind and move on.", mins: 20, shows: "-careful", odds: 0.25, next: "s10" }
        ] },
      s10: { time: "9:00 PM",
        scene: "You're wired and tired. Write up exactly what worked while it's fresh, or leave it for tomorrow.",
        stat: { label: "Day over", tone: "neutral" },
        choices: [
          { text: "Write down what worked, then sleep.", mins: 40, shows: "+careful", next: "s11" },
          { text: "One more run while you're still wired.", mins: 80, shows: "+driven", next: "s11" },
          { text: "Home now. Rebuild the memory tomorrow.", mins: 10, shows: "-driven", next: "s11" }
        ] },
      s11: { time: "9:30 AM (next day)",
        scene: "On the morning run the chip behaves — just long enough to solve the small, honest problem you picked. In six days you'll show it, knowing a dozen people will say it isn't real computing yet. They're half right. You do this because being early to something this strange is worth more to you than being safe. This is the job.",
        stat: { label: "Day 2", tone: "neutral" },
        choices: [] }
    }
  },
  fashion: {
    intro: "You're a young designer at a mid-size women's clothing brand in NYC. The runway show is in 3 weeks. Today: your boss Nadia signs off on the main outfits, Marisol — the woman who turns your sketches into shapes the sewing room can build — is running the try-ons, and the fabric factory in Italy has gone silent about the printed fabric you ordered for most of the show.",
    start: "s1",
    scenes: {
      // Three running threads: Nadia (whose taste beats yours in the room),
      // Marisol (20 years, doesn't waste words), and the Italian fabric
      // factory (a print that's already late). How you leave each one this
      // morning changes both the words AND the options you get later.
      s1: { time: "8:30 AM",
        scene: "Nadia walks past your board. She taps the tan coat — 'this one's fine' — and leaves. Two other sketches next to it, unseen.",
        stat: { label: "First read of your work", tone: "neutral" },
        choices: [
          { text: "'Wait — 5 min on all three? The second one is where I took a real risk.'", mins: 15, shows: "+leads +original", sets: { showedAll: true }, next: "s2" },
          { text: "'Great, on it.' Take the tan note. Move on.", mins: 3, shows: "-leads", mark: { id: "onlyCamel", note: "you let Nadia pick the safe sketch without seeing your best" }, next: "s2" },
          { text: "'Quick — for the final outfit of the show, which direction do you want?'", mins: 8, shows: "+together", sets: { askedDirection: true }, next: "s2" }
        ] },
      // Marisol thread opens.
      s2: { time: "9:45 AM",
        scene: "First try-on — a rough version of the coat, in cheap cotton, on the model. She raises her arm. The sleeve pulls, hard, at the shoulder. Marisol, flat: 'That's the sleeve as you drew it.'",
        stat: { label: "Marisol vs. your sketch", tone: "bad" },
        choices: [
          { text: "Accept it. Redraw the sketch to match what the fabric does.", mins: 20, shows: "+flexible -leads", mark: { id: "acceptedSleeve", note: "you let a bad sleeve stand because Marisol said it was yours" }, next: "s3" },
          { text: "'The arm has to raise. Can we drop the shoulder a centimeter and try again?'", mins: 35, shows: "+careful +together", sets: { pushedSleeve: true }, next: "s3" },
          { text: "Pull the sketch out, look at it with her. If you drew it wrong, own it.", mins: 25, shows: "+honest +together", sets: { workedWithMarisol: true }, next: "s3" }
        ] },
      // Fabric-factory thread opens.
      s3: { time: "11:15 AM",
        scene: "The fabric factory in Italy calls. The floral print you picked — for six of the show's outfits — is 3 weeks late. The show is in 3 weeks and 2 days.",
        stat: { label: "Main fabric, late", tone: "bad" },
        choices: [
          { text: "Kill the print. Pick from ready-made fabric this afternoon.", mins: 45, shows: "+flexible +leads", sets: { pickedBackup: true }, next: "s4" },
          { text: "Push the factory: pay double, air-freight, get it in 10 days.", mins: 20, shows: "+leads -safe", mark: { id: "betOnMill", note: "you bet the show on a factory that already slipped once" }, next: "s4" },
          { text: "Take it to Nadia now. Her call.", mins: 15, shows: "-leads", sets: { escalatedFabric: true }, next: "s4" }
        ] },
      // Buyer thread opens. Duck it, and it gets named later.
      s4: { time: "12:45 PM",
        scene: "Lunch. Priya, the junior, leans over. 'Overheard in the sewing room — the buyers are asking Nadia to swap two of your show pieces for safer ones for stores.' 25 min till the next try-on.",
        stat: { label: "Buyers, from the side", tone: "neutral" },
        choices: [
          { text: "'Not my fight right now.' Head down.", mins: 0, shows: "-leads", mark: { id: "duckedMerch", note: "you heard the buyers were carving up your show pieces and put your head down" }, next: "s5" },
          { text: "Walk over to the buyers. Ask which two, and why.", mins: 25, shows: "+leads +together", sets: { talkedToMerch: true }, next: "s5" },
          { text: "Text Nadia: 'Heard buyers want swaps. Want me to hold off on those two?'", mins: 5, shows: "+together", sets: { askedNadia: true }, next: "s5" }
        ] },
      s5: { time: "2:00 PM",
        scene: "You have to send the sewing factory instructions for five pieces by tomorrow. The coat has a hand-sewn buttonhole. Factory quote: $118 per coat with it, $54 without. Nadia signed the sketch, not the cost.",
        stat: { label: "$118 vs $54", tone: "neutral" },
        choices: [
          { text: "Keep the detail. Put both prices in the instructions. Flag it for Nadia.", mins: 40, shows: "+honest +careful", sets: { flaggedCost: true }, next: "s6" },
          { text: "Quietly swap it for a machine buttonhole. Cost problem gone.", mins: 20, shows: "--honest", odds: 0.25, mark: { id: "quietSwap", note: "you swapped a hand-sewn buttonhole for machine work and didn't tell Nadia" }, next: "s6" },
          { text: "Call the factory: 'What if we hand-sew 4 pieces, machine the rest?' Negotiate.", mins: 35, shows: "+business +flexible", next: "s6" }
        ] },
      s6: { time: "3:30 PM",
        scene: "The Italian factory sends small color-test pieces for the other fabrics. The red for outfit 8 came back orange. Nadia's out. Rejecting it means a 5-day delay on that fabric.",
        stat: { label: "Red looks orange", tone: "bad" },
        choices: [
          { text: "Reject it. Log it. Move on.", mins: 15, shows: "++careful", next: "s7" },
          { text: "Sign off. It'll look fine under the show's lights.", mins: 5, shows: "--careful", odds: 0.25, mark: { id: "acceptedBadRed", note: "you signed off on a red that looked orange because Nadia wasn't there" }, next: "s7" },
          { text: "Pin the color test next to the outfit, take a photo, text Nadia.", mins: 15, shows: "+together +careful", next: "s7" }
        ] },
      // Marisol thread BITES: bad sleeve pulls in front of the whole room.
      // Recovery ('name it before anyone else does') only exists BECAUSE you
      // took the bad option earlier. Pushing back / working with her pays off
      // quietly.
      s7: { time: "4:45 PM",
        scene: (ctx) => ctx.has("acceptedSleeve")
          ? "Second try-on. The model raises her arm mid-turn and the seam pulls — same spot as this morning — in front of Nadia's head of try-ons. The room goes quiet. Marisol doesn't say anything. This is yours to name."
          : ctx.has("pushedSleeve")
            ? "Second try-on. Marisol brings the new sleeve out, doesn't say a word. It sits clean when the model raises her arm. She catches your eye once — as close to a nod as she gives anyone."
            : ctx.has("workedWithMarisol")
              ? "Second try-on. The new sleeve sits clean. Marisol, quietly: 'Good.' That's a lot from her."
              : "Second try-on. Marisol has a redo. It sits clean. She doesn't look at you.",
        stat: (ctx) => ctx.has("acceptedSleeve") ? { label: "Yours to name", tone: "bad" } : { label: "It fits right", tone: "good" },
        choices: (ctx) => {
          if (ctx.has("acceptedSleeve")) {
            return [
              { text: "Say it now: 'Sleeve's wrong. Marisol — can we redo it tonight?'", mins: 45, shows: "+leads +honest", mark: { id: "salvagedSleeve", note: "you named your own mistake before anyone else did" }, next: "s8" },
              { text: "'The fabric's giving. I'll look at it after.' Move on.", mins: 10, shows: "-honest", odds: 0.25, next: "s8" },
              { text: "'That's on me — I saw it this morning and let it stand.' Own it in front of the room.", mins: 15, shows: "++honest", mark: { id: "salvagedSleeve", note: "you owned in front of the room that you'd let the sleeve stand" }, next: "s8" }
            ];
          }
          return [
            { text: "Thank Marisol out loud. Move to the next outfit.", mins: 10, shows: "+warm +together", next: "s8" },
            { text: "Ask her to walk you through what she changed, so you draw it right next time.", mins: 20, shows: "+digs +together", next: "s8" },
            { text: "Nod, keep moving. The try-on's on schedule.", mins: 5, next: "s8" }
          ];
        } },
      // Nadia + quiet swap + ducked-buyer threads bite here. Lying vs owning
      // marks distinct debts.
      s8: { time: "6:15 PM",
        scene: (ctx) => {
          if (ctx.has("quietSwap"))
            return "Nadia's walk-through. She stops at the coat's factory instructions, reads the buttonhole line. 'This says machine. When did we decide that?' She's looking at you.";
          if (ctx.has("duckedMerch") && !ctx.has("askedNadia") && !ctx.has("talkedToMerch"))
            return "Nadia's walk-through. She glances at your board. 'The buyers want to pull two of your pieces. You heard anything about this?'";
          if (ctx.has("showedAll") || ctx.has("askedDirection"))
            return "Nadia's walk-through. She goes straight to the sketch you'd hoped she would: 'This is the one. Push it further before we cut into the real fabric.'";
          if (ctx.has("onlyCamel"))
            return "Nadia's walk-through. She stops at the tan coat: 'It's fine, but where's the risk on your board? Show me the other two.'";
          return "Nadia's walk-through. Piece by piece, quick notes. Nothing you can't answer.";
        },
        stat: (ctx) => (ctx.has("quietSwap") || (ctx.has("duckedMerch") && !ctx.has("askedNadia") && !ctx.has("talkedToMerch")))
          ? { label: "She's onto something", tone: "bad" }
          : { label: "The walk-through", tone: "neutral" },
        choices: (ctx) => {
          if (ctx.has("quietSwap")) {
            return [
              { text: "'The cost doubled. I swapped it — should've flagged you first. Want it reversed?'", mins: 15, shows: "++honest", mark: { id: "ownedSwap", note: "you owned the quiet buttonhole swap the moment Nadia asked" }, next: "s9" },
              { text: "'Factory said the hand-sew wasn't doable.' Cover.", mins: 10, shows: "--honest", odds: 0.25, mark: { id: "coveredSwap", note: "you lied to Nadia about a factory problem that wasn't real" }, next: "s9" },
              { text: "'Buyers pushed back on the cost. I made the call.' Half-truth.", mins: 10, shows: "-honest", next: "s9" }
            ];
          }
          if (ctx.has("duckedMerch") && !ctx.has("askedNadia") && !ctx.has("talkedToMerch")) {
            return [
              { text: "'Priya mentioned it at lunch. I should've chased it.'", mins: 10, shows: "+honest", mark: { id: "ownedDuck", note: "you owned that you'd heard about the buyers and sat on it" }, next: "s9" },
              { text: "'First I'm hearing of it.' Play it cool.", mins: 5, shows: "-honest", mark: { id: "liedAboutMerch", note: "you told Nadia you hadn't heard something you had" }, next: "s9" },
              { text: "'Yeah — want me to walk over now and find out which two?'", mins: 20, shows: "+leads +together", next: "s9" }
            ];
          }
          return [
            { text: "Take her notes fast, repeat them back, move on.", mins: 15, shows: "+careful", next: "s9" },
            { text: "Push back on the one note you actually disagree with.", mins: 20, shows: "+leads +original", next: "s9" },
            { text: "Ask which outfit she wants photographed first for the show's running order.", mins: 10, shows: "+business", next: "s9" }
          ];
        } },
      // Fabric-factory thread bites: the bet gets worse news back.
      s9: { time: "8:00 PM",
        scene: (ctx) => ctx.has("betOnMill")
          ? "Italy calls back. Not 10 days — 14, best case. The show is in 20. Six outfits use this fabric. Tell Nadia tonight, or in the morning."
          : ctx.has("escalatedFabric")
            ? "Nadia hands the fabric call back to you: 'Killed the print. Picked new ones. Three ready-made options in your inbox — pick one and send the factory instructions by tomorrow.' Cleaner than you left it."
            : ctx.has("pickedBackup")
              ? "The backup fabric you picked at lunch is confirmed. Boring but real. You'll sleep tonight."
              : "The fabric problem is quiet for now. That doesn't mean it's fine.",
        stat: (ctx) => ctx.has("betOnMill") ? { label: "Bill comes due", tone: "bad" } : { label: "Fabric thread", tone: "neutral" },
        choices: (ctx) => {
          if (ctx.has("betOnMill")) {
            return [
              { text: "Tell Nadia tonight. Send backup fabric options by 10 PM.", mins: 90, shows: "+honest +driven", mark: { id: "salvagedMill", note: "you told Nadia the factory slipped again the night you found out" }, next: "s10" },
              { text: "Tell her in the morning. She's had a day.", mins: 15, shows: "-driven", mark: { id: "sleptOnMill", note: "you sat on a 14-day delay overnight" }, next: "s10" },
              { text: "Push Italy one more time — call someone at their 6 AM.", mins: 60, shows: "+driven +leads", next: "s10" }
            ];
          }
          return [
            { text: "Head to the sewing room. See what Marisol needs before she leaves.", mins: 30, shows: "+warm +together", next: "s10" },
            { text: "Sketch two more options for the show's final outfit, while it's quiet.", mins: 60, shows: "+original +driven", next: "s10" },
            { text: "Order dinner. Sit down for the first time today.", mins: 20, shows: "-driven", next: "s10" }
          ];
        } },
      s10: { time: "10:15 PM",
        scene: (ctx) => ctx.has("acceptedBadRed")
          ? "You're the last one in. The red fabric is still on your desk. It looks more orange under your lamp than it did in daylight. Nadia sees it first thing tomorrow."
          : "You're the last one in. Priya left a note: 'The old-fabric room has vintage silks — worth a look tomorrow?' The lights hum. Show is 20 days out.",
        stat: (ctx) => ctx.has("acceptedBadRed") ? { label: "Overnight regret", tone: "bad" } : { label: "Late shift", tone: "neutral" },
        choices: (ctx) => {
          const arr = [
            { text: "Head home. 14 hours in.", mins: 0, shows: "-driven", next: "s11" },
            { text: "Stay another hour to sketch the final outfit — the light is finally quiet.", mins: 60, shows: "+original +driven", next: "s11" }
          ];
          if (ctx.has("acceptedBadRed"))
            arr.push({ text: "Email Nadia now with a photo: 'This looks orange. Rejecting tomorrow if you agree.'", mins: 20, shows: "+honest +careful", mark: { id: "salvagedRed", note: "you flagged the bad red overnight instead of hoping nobody would notice" }, next: "s11" });
          return arr;
        } },
      s11: { time: "7:45 AM (Wed)",
        scene: "You're back at the board. Nadia's already in — she gets in before anyone. Show is 20 days out. Try-ons start at 10.",
        stat: { label: "Day 2", tone: "neutral" },
        choices: [
          { text: "Walk over with a coffee and the new sketches.", mins: 10, shows: "+together +leads", next: "s12" },
          { text: "Get your board perfect before she sees it.", mins: 30, shows: "++careful", next: "s12" },
          { text: "Wait for her to come to you.", mins: 0, shows: "-leads", next: "s12" }
        ] },
      // The day, read back to you. Every thread you left open — or made right —
      // gets named.
      s12: { time: "9:30 AM (Wed)",
        scene: (ctx) => {
          const threads = [];
          // Nadia
          if (ctx.has("showedAll") || ctx.has("askedDirection"))
            threads.push("a boss who now knows what your board can hold");
          else if (ctx.has("onlyCamel"))
            threads.push("a boss still guessing what you can actually do");
          // Marisol / sleeve
          if (ctx.has("salvagedSleeve"))
            threads.push("a sleeve you named yourself before the room did");
          else if (ctx.has("acceptedSleeve"))
            threads.push("a sleeve that pulled in front of the whole room because you didn't push back this morning");
          else if (ctx.has("pushedSleeve") || ctx.has("workedWithMarisol"))
            threads.push("a Marisol who might, someday, take your side in a room");
          // fabric factory / print
          if (ctx.has("pickedBackup") || ctx.has("escalatedFabric"))
            threads.push("a fabric problem you closed the same day it opened");
          else if (ctx.has("salvagedMill"))
            threads.push("a factory delay you owned the night you found out");
          else if (ctx.has("sleptOnMill"))
            threads.push("a 14-day delay Nadia hasn't heard about yet");
          else if (ctx.has("betOnMill"))
            threads.push("a factory you bet the show on");
          // merch
          if (ctx.has("talkedToMerch") || ctx.has("askedNadia"))
            threads.push("a buyer conversation you walked into instead of hearing about");
          else if (ctx.has("ownedDuck"))
            threads.push("a buyer call you owned that you'd almost let slide");
          else if (ctx.has("liedAboutMerch"))
            threads.push("a small lie about what Priya told you at lunch");
          else if (ctx.has("duckedMerch"))
            threads.push("a buyer play still moving without you in it");
          // buttonhole
          if (ctx.has("flaggedCost"))
            threads.push("a $118 buttonhole your boss gets to say yes or no to");
          else if (ctx.has("ownedSwap"))
            threads.push("a swap you named to Nadia the moment she asked");
          else if (ctx.has("coveredSwap"))
            threads.push("a factory story that wasn't quite true");
          else if (ctx.has("quietSwap"))
            threads.push("a swap you made and didn't flag");
          // red
          if (ctx.has("salvagedRed"))
            threads.push("a red fabric you flagged overnight");
          else if (ctx.has("acceptedBadRed"))
            threads.push("an orange 'red' Nadia hasn't seen yet");

          const hid = (ctx.has("acceptedSleeve") && !ctx.has("salvagedSleeve"))
            || (ctx.has("betOnMill") && !ctx.has("salvagedMill"))
            || ctx.has("sleptOnMill")
            || (ctx.has("quietSwap") && !ctx.has("ownedSwap"))
            || ctx.has("coveredSwap")
            || ctx.has("liedAboutMerch")
            || (ctx.has("acceptedBadRed") && !ctx.has("salvagedRed"));
          const clean = !hid && (ctx.has("showedAll") || ctx.has("askedDirection") || ctx.has("pushedSleeve") || ctx.has("workedWithMarisol") || ctx.has("salvagedSleeve") || ctx.has("pickedBackup") || ctx.has("escalatedFabric") || ctx.has("salvagedMill") || ctx.has("talkedToMerch") || ctx.has("askedNadia") || ctx.has("ownedSwap") || ctx.has("flaggedCost") || ctx.has("salvagedRed"));

          const opener = "Nadia takes a coffee. 'Try-ons in 30. Show me where we are.'";
          const middle = threads.length
            ? ` 20 days from a runway, and you walk in with ${oxford(threads)}.`
            : " 20 days from a runway.";
          const close = clean
            ? " Nothing on your board is something you're hoping she doesn't look at too closely. This is the job."
            : hid
              ? " Part of your board is something you're hoping she doesn't look at too closely. This is the job."
              : " You'll never know how much of the show you shaped. This is the job.";
          return opener + middle + close;
        },
        stat: (ctx) => {
          const debts = [
            ctx.has("acceptedSleeve") && !ctx.has("salvagedSleeve"),
            ctx.has("quietSwap") && !ctx.has("ownedSwap"),
            ctx.has("coveredSwap"),
            ctx.has("liedAboutMerch"),
            ctx.has("acceptedBadRed") && !ctx.has("salvagedRed"),
            ctx.has("sleptOnMill"),
            ctx.has("betOnMill") && !ctx.has("salvagedMill")
          ].filter(Boolean).length;
          return debts >= 2
            ? { label: "The bill comes due", tone: "bad" }
            : debts === 0
              ? { label: "A day you'd run again", tone: "good" }
              : { label: "Day 2", tone: "neutral" };
        },
        choices: [] }
    }
  },

  marinebio: {
    intro: "You study coral reefs. A heat wave is cooking the reef you've watched for six years, and the coral is turning bone-white. You have one day of boat time to measure the damage before a storm shuts the water for a week. Your gear is old, your contract ends in three months, and a film crew is on board wanting pretty shots. No right answers — just pick how you'd naturally work.",
    start: "s1",
    scenes: {
      // Four running threads: the boat captain Rui (brief him early and he
      // watches your back later), the camera housing (dive on a worn seal and
      // it bites mid-swim), the resort's money, and the volunteer Mara.
      s1: { time: "7:00 AM",
        scene: "The dock. Rui is loading the boat. The sky's clear but the weather page says wind by early afternoon. You need a plan for five dive sites.",
        stat: { label: "One day of water", tone: "neutral" },
        choices: [
          { text: "Write the full dive plan now — every site, depth, and minute.", mins: 50, shows: "+careful -flexible", next: "s2" },
          { text: "Rough order, stay ready to change it on the water.", mins: 20, shows: "+flexible", next: "s2" },
          { text: "Ask Rui: 'What does a sky like this usually do by lunch?'", mins: 10, shows: "+together", sets: { askedRui: true }, next: "s2" }
        ] },
      s2: { time: "7:40 AM",
        scene: "The seal on the underwater camera housing looks worn. If it leaks at depth, the camera floods and you lose today's photo record of the reef.",
        stat: { label: "Gear you can't trust", tone: "bad" },
        choices: [
          { text: "Strip it, re-grease the seal, test it in a bucket first.", mins: 45, shows: "++careful +hands", sets: { fixedHousing: true }, next: "s3" },
          { text: "It held last week. Tape it and go.", mins: 5, shows: "--careful", odds: 0.25, mark: { id: "riskedHousing", note: "you dived on a worn seal to save forty minutes" }, next: "s3" },
          { text: "Leave the camera. Count the coral by eye and write it down.", mins: 15, shows: "+flexible", sets: { noCamera: true }, next: "s3" }
        ] },
      s3: { time: "8:15 AM",
        scene: "Email: your funding runs out in three months. A resort chain offers easy money to write a glossy report calling their house reef 'healthy and thriving.'",
        stat: { label: "Rent vs. the truth", tone: "neutral" },
        choices: [
          { text: "Deal with it tonight. The reef can't wait and the offer smells wrong.", mins: 5, shows: "+calm", next: "s4" },
          { text: "'I'll do it — with the real numbers, even if you don't like them.'", mins: 20, shows: "++honest", sets: { honestReport: true }, next: "s4" },
          { text: "Take it and write what they want. You need to eat.", mins: 15, shows: "--honest", odds: 0.25, mark: { id: "soldReport", note: "you agreed to call a sick reef healthy for the money" }, next: "s4" }
        ] },
      s4: { time: "9:00 AM",
        scene: "Mara, a first-time volunteer, is green and shaking on the back deck. First dive in twenty minutes and she won't say she's scared.",
        stat: { label: "Someone's scared", tone: "neutral" },
        choices: [
          { text: "Sit with her, run the hand signals again, slow her breathing.", mins: 25, shows: "++warm", sets: { calmedMara: true }, next: "s5" },
          { text: "'Stay on the boat and log numbers for me. No shame in that.'", mins: 10, shows: "+safe +warm", next: "s5" },
          { text: "'You'll be fine once you're under.' Gear up.", mins: 5, shows: "-warm -safe", mark: { id: "rushedMara", note: "you sent a frightened first-timer down without settling her" }, next: "s5" }
        ] },
      s5: { time: "9:30 AM",
        scene: (ctx) => ctx.has("riskedHousing")
          ? "You drop in. The reef is worse than the photos — half of it bleached white. Ten minutes down, a bead of water creeps inside the camera housing."
          : ctx.has("noCamera")
            ? "You drop in. The reef is worse than the photos — half of it bleached white. No camera, so every number lives in the notebook strapped to your wrist."
            : "You drop in. The reef is worse than the photos — half of it bleached white. Forty minutes of air, and the camera is working.",
        stat: { label: "Half of it, gone", tone: "bad" },
        choices: (ctx) => {
          if (ctx.has("riskedHousing")) return [
            { text: "Surface now and save the flooding camera. Lose the swim.", mins: 20, shows: "+safe", mark: { id: "lostData", note: "the worn seal flooded and cut your dive short" }, next: "s6" },
            { text: "Keep swimming — grab the worst patch before it dies completely.", mins: 20, shows: "-careful", mark: { id: "lostData", note: "the camera drowned mid-swim and took half your photos" }, next: "s6" }
          ];
          const arr = [
            { text: "Swim the whole line, measure every section properly.", mins: 40, shows: "++careful +driven", sets: { fullSurvey: true }, next: "s6" },
            { text: "Grab the worst patch only — it tells the story fastest.", mins: 20, shows: "-careful +business", next: "s6" }
          ];
          if (!ctx.has("noCamera")) arr.splice(1, 0, { text: "Photograph fast, measure later from the pictures.", mins: 25, shows: "+flexible", next: "s6" });
          return arr;
        } },
      s6: { time: "10:45 AM",
        scene: "Back on deck. The film crew wants you to hold up a bright, healthy coral and smile — a 'hopeful shot' — framed so the bleached reef behind you doesn't show.",
        stat: { label: "A pretty lie", tone: "neutral" },
        choices: [
          { text: "'I'll show you the real reef. Hope isn't a staged photo.'", mins: 20, shows: "++honest +leads", sets: { honestFilm: true }, next: "s7" },
          { text: "Do the shot, then make them film the bleaching too.", mins: 25, shows: "+flexible +honest", next: "s7" },
          { text: "Give them the smile. The footage funds next year.", mins: 15, shows: "+business -honest", odds: 0.25, mark: { id: "stagedShot", note: "you posed a healthy-reef photo over a dying one" }, next: "s7" }
        ] },
      s7: { time: "12:30 PM",
        scene: "On the last shallow dive you spot it: one patch of coral, still alive and coloured, right in the hottest water. Either it's a tough survivor worth studying — or your thermometer is wrong.",
        stat: { label: "Too good to be true", tone: "neutral" },
        choices: [
          { text: "Mark it, photograph it, check your thermometer before getting excited.", mins: 25, shows: "++careful", next: (flags) => flags.askedRui ? "s8_tip" : "s8_solo" },
          { text: "Message the team chat right now: 'survivor coral — anyone seen this?'", mins: 10, shows: "+together -careful", next: (flags) => flags.askedRui ? "s8_tip" : "s8_solo" },
          { text: "Take a tiny cutting to grow and test back in the lab.", mins: 20, shows: "+digs +hands", sets: { sample: true }, next: (flags) => flags.askedRui ? "s8_tip" : "s8_solo" }
        ] },
      s8_solo: { time: "1:40 PM",
        scene: "Wind's up early and the swell is building. Maybe twenty minutes of safe water left, and two things still on your list. Nobody's watching the horizon but you.",
        stat: { label: "20 minutes · alone", tone: "bad" },
        choices: [
          { text: "Everything into the survivor patch — it's the one thing that matters.", mins: 20, shows: "+digs", next: "s9" },
          { text: "Split the time, get thin data on both.", mins: 20, shows: "-careful", next: "s9" },
          { text: "Call it now. Safer to come back than botch it half-scared.", mins: 10, shows: "++safe", next: "s9" }
        ] },
      s8_tip: { time: "1:40 PM",
        scene: "Wind's up early. Rui leans down from the wheel: 'There's a calm pocket behind the point for about fifteen minutes. One clean dive if you want it — your call.'",
        stat: { label: "15 minutes · a tip-off", tone: "neutral" },
        choices: [
          { text: "'Yes — take me to the pocket. One clean dive on the survivor.'", mins: 20, shows: "+flexible +digs", next: "s9" },
          { text: "'Stay here, I don't want to lose the main site.'", mins: 20, shows: "-flexible", next: "s9" },
          { text: "'Your call, Rui — you know this water better than me.'", mins: 15, shows: "+together -leads", next: "s9" }
        ] },
      s9: { time: "3:15 PM",
        scene: (ctx) => ctx.has("lostData")
          ? "Anchor up, heading in. You've got thin notes and a drowned camera. Everything you measured today still has to be backed up and written down before you forget why you did it."
          : "Anchor up, heading in. You've got a boat full of data and no idea yet what it means. It all has to be backed up and written down before you forget the details.",
        stat: { label: "Day's catch", tone: "neutral" },
        choices: (ctx) => {
          const arr = [
            { text: "Back it up twice, write half a page on how the day went, then rest.", mins: 40, shows: "++careful", next: "s10" },
            { text: "Crunch the numbers now while it's fresh. Sleep after.", mins: 90, shows: "+digs +driven", next: "s10" }
          ];
          if (ctx.has("sample"))
            arr.push({ text: "Email the survivor coral to a lab that can gene-test the cutting you took.", mins: 25, shows: "+together +digs", next: "s10" });
          else
            arr.push({ text: "Kick yourself for not grabbing a cutting of that survivor coral.", mins: 10, shows: "-calm", next: "s10" });
          return arr;
        } },
      s10: { time: "8:10 AM (Fri)",
        scene: (ctx) => {
          const threads = [];
          if (ctx.has("soldReport")) threads.push("a report you promised would call a dying reef healthy");
          else if (ctx.has("honestReport")) threads.push("a report you'll write straight, money or not");
          if (ctx.has("stagedShot")) threads.push("a staged photo that hides what you saw");
          else if (ctx.has("honestFilm")) threads.push("footage that shows the reef as it really is");
          if (ctx.has("rushedMara")) threads.push("a volunteer you pushed under before she was ready");
          else if (ctx.has("calmedMara")) threads.push("a first-timer who surfaced grinning");
          if (ctx.has("lostData")) threads.push("a day's photos lost to a seal you didn't fix");
          else if (ctx.has("fullSurvey")) threads.push("a clean survey of the whole reef");
          if (ctx.has("sample")) threads.push("one coral that wouldn't die, now growing in a tank");
          const hid = ctx.has("soldReport") || ctx.has("stagedShot") || ctx.has("lostData");
          const close = hid
            ? " Some of what you're carrying off this boat you'd rather nobody checked too closely. This is the job."
            : " Nothing you're carrying off this boat is something you'd hide. This is the job.";
          const middle = threads.length ? ` You walk up the jetty with ${oxford(threads)}.` : "";
          return "The storm hit overnight and the water's shut for a week. The reef you love is half gone and won't come back in your lifetime — but the data might change what gets protected next." + middle + close;
        },
        stat: (ctx) => {
          const debts = [ctx.has("soldReport"), ctx.has("stagedShot"), ctx.has("lostData")].filter(Boolean).length;
          return debts >= 2 ? { label: "The bill comes due", tone: "bad" }
            : debts === 0 ? { label: "A day you'd run again", tone: "good" }
            : { label: "Day 2", tone: "neutral" };
        },
        choices: [] }
    }
  },

  forensic: {
    intro: "You're a scientist at a government crime lab. On TV you'd be solving a murder by lunch. Really you have eighty cases waiting, equipment that's always booked, and a defence lawyer this afternoon who's paid to make you look wrong. You test evidence — you don't chase anyone. Today, one small sample could decide whether a real person goes to prison. No right answers — just pick how you'd naturally work.",
    start: "s1",
    scenes: {
      // Three running threads: Detective Okafor (who wants a 'yes' you can't
      // give), the sample itself (rush it and contamination bites in court),
      // and the 2 PM hearing on an older case you worked months ago.
      s1: { time: "8:30 AM",
        scene: "Eighty case files in the queue. Detective Okafor calls: a break-in that's in the news, and he wants his sample pushed to the front 'today, as a favour.'",
        stat: { label: "Eighty cases, one shove", tone: "neutral" },
        choices: [
          { text: "'It goes in the queue like everyone's. I'll tell you the minute it's done.'", mins: 15, shows: "+honest +leads", next: "s2" },
          { text: "Bump it up, but log exactly why, so the order is defensible.", mins: 20, shows: "+flexible +honest", sets: { loggedBump: true }, next: "s2" },
          { text: "Quietly jump it to the front and say nothing.", mins: 10, shows: "--honest", odds: 0.25, mark: { id: "secretBump", note: "you jumped a case for a detective and left no reason on record" }, next: "s2" }
        ] },
      s2: { time: "9:15 AM",
        scene: "The sample is tiny and already half-degraded. You get essentially one clean attempt at it. The bench next to you was used an hour ago and hasn't been wiped.",
        stat: { label: "One shot at it", tone: "bad" },
        choices: [
          { text: "Wipe the whole bench, fresh gloves, new tools, then start.", mins: 35, shows: "++careful", odds: 3, sets: { cleanBench: true }, next: "s3" },
          { text: "Looks fine. Lay your kit down and get going — time matters.", mins: 5, shows: "--careful", odds: 0.25, mark: { id: "dirtyBench", note: "you worked a one-shot sample on a bench you didn't clean" }, next: "s3" },
          { text: "Move to the far bench you know is clean, even though it's cramped.", mins: 15, shows: "+careful", sets: { cleanBench: true }, next: "s3" }
        ] },
      s3: { time: "10:30 AM",
        scene: "Halfway through, you realise you forgot to run the control — the blank test that proves your own kit wasn't carrying someone else's DNA. Redoing it costs you an hour.",
        stat: { label: "No control run yet", tone: "neutral" },
        choices: [
          { text: "Stop and run the control now. Without it, the result means nothing.", mins: 60, shows: "++careful", sets: { ranControl: true }, next: "s4" },
          { text: "Finish first, run the control after — if there's time.", mins: 20, shows: "--careful", odds: 0.25, mark: { id: "skippedControl", note: "you ran the test without proving your own kit was clean" }, next: "s4" },
          { text: "Flag it to your supervisor and ask how they want it handled.", mins: 25, shows: "+together +honest", sets: { ranControl: true }, next: "s4" }
        ] },
      s4: { time: "11:45 AM",
        scene: "You testify at 2 PM on a different case from months ago. You can prep your old notes now, or keep grinding today's queue.",
        stat: { label: "Court in two hours", tone: "neutral" },
        choices: [
          { text: "Re-read every note so your words match the file exactly.", mins: 50, shows: "++careful", sets: { prepped: true }, next: "s5" },
          { text: "Skim the summary. You remember the big strokes.", mins: 15, shows: "-careful", next: "s5" },
          { text: "Skip prep — the queue is on fire and the facts are the facts.", mins: 0, shows: "--careful", odds: 0.25, mark: { id: "noPrep", note: "you walked toward a cross-examination without opening the file" }, next: "s5" }
        ] },
      s5: { time: "12:40 PM",
        scene: (ctx) => ctx.has("skippedControl") || ctx.has("dirtyBench")
          ? "The result is in: a partial match to a suspect. But without a clean control and bench, you can't be sure the match isn't your own lab's contamination."
          : "The result is in: a partial match to a suspect — not a perfect one. It raises the odds it's him, but it is not proof on its own.",
        stat: { label: "A partial match", tone: "neutral" },
        choices: [
          { text: "Write it exactly as it is: 'consistent with, not conclusive.'", mins: 30, shows: "++honest", sets: { wroteHonest: true }, next: "s6" },
          { text: "Round it up to 'a match.' Cleaner for everyone reading it.", mins: 15, shows: "--honest -careful", odds: 0.25, mark: { id: "overstated", note: "you wrote 'match' when the science only said 'consistent with'" }, next: "s6" },
          { text: "Write it straight and add a line on exactly what would make it conclusive.", mins: 40, shows: "+honest +digs", sets: { wroteHonest: true }, next: "s6" }
        ] },
      s6: { time: "1:15 PM",
        scene: "Okafor reads it over your shoulder. 'So it's him, right? I can make the arrest?' He wants a yes you don't have.",
        stat: { label: "The push for 'yes'", tone: "bad" },
        choices: [
          { text: "'It's consistent with him. That's what I can say — no more.'", mins: 15, shows: "+honest +leads", next: (flags) => flags.loggedBump ? "s7_clean" : "s7" },
          { text: "'Probably. Off the record.' Give him the nod he wants.", mins: 10, shows: "-honest -leads", odds: 0.25, mark: { id: "gaveNod", note: "you told a detective 'probably him' off the record" }, next: (flags) => flags.loggedBump ? "s7_clean" : "s7" },
          { text: "Walk him through what 'partial match' actually means, slowly.", mins: 25, shows: "+honest +warm", next: (flags) => flags.loggedBump ? "s7_clean" : "s7" }
        ] },
      s7: { time: "1:35 PM",
        scene: "A second sample arrives stamped URGENT from a third detective. Your queue hasn't moved and you leave for court in twenty-five minutes.",
        stat: { label: "Another front-of-line favour", tone: "neutral" },
        choices: [
          { text: "'It joins the queue. Everyone's case is urgent to someone.'", mins: 10, shows: "+leads +honest", next: "s8" },
          { text: "Log it, note the time it arrived, and head to court.", mins: 15, shows: "+careful +calm", next: "s8" },
          { text: "Shove it in front too — you're already bending the order today.", mins: 10, shows: "-honest -leads", odds: 0.25, mark: { id: "secondBump", note: "you jumped the queue a second time, no record" }, next: "s8" }
        ] },
      s7_clean: { time: "1:35 PM",
        scene: "A second URGENT sample arrives. Because you logged your reasons this morning, your supervisor already trusts your call on ordering — she tells the detective to take it up with her, not you.",
        stat: { label: "Your paper trail holds", tone: "good" },
        choices: [
          { text: "Thank her, log the new sample, head to court clean.", mins: 15, shows: "+careful", next: "s8" },
          { text: "Offer to fit it in tomorrow first thing, in writing.", mins: 10, shows: "+together", next: "s8" }
        ] },
      s8: { time: "2:05 PM",
        scene: (ctx) => {
          const weak = ctx.has("skippedControl") || ctx.has("dirtyBench") || ctx.has("overstated");
          if (ctx.has("noPrep") && weak)
            return "Court. The defence lawyer opens your old report, finds a gap, and asks why your lab's steps weren't fully documented. You didn't re-read the file, and today's work has its own holes.";
          if (weak)
            return "Court on the old case goes fine. But you know today's result, waiting back at the lab, has a weakness a lawyer like this one would find in minutes.";
          if (ctx.has("noPrep"))
            return "Court. The defence lawyer asks a precise question about a date in your notes. You didn't re-read the file and have to reach for it.";
          return "Court. The defence lawyer tries three ways to make you say you're '100% certain.' You prepped — you know exactly where the limits of your evidence are.";
        },
        stat: (ctx) => (ctx.has("noPrep") && (ctx.has("skippedControl") || ctx.has("overstated")))
          ? { label: "Exposed on the stand", tone: "bad" }
          : { label: "Cross-examination", tone: "neutral" },
        choices: (ctx) => {
          const arr = [
            { text: "Answer only what you can prove. 'Consistent with' is not 'certain.'", mins: 30, shows: "+honest +careful", next: "s9" },
            { text: "Hold firm but admit the one thing you genuinely don't know.", mins: 30, shows: "+honest +leads", next: "s9" },
            { text: "Give a little — say 'match' to sound confident and end the grilling.", mins: 20, shows: "--honest", odds: 0.25, mark: { id: "caved", note: "you overstated your certainty under pressure in court" }, next: "s9" }
          ];
          if (ctx.has("noPrep"))
            arr.push({ text: "Ask the judge for a moment to check your notes before answering.", mins: 20, shows: "+careful +calm", mark: { id: "recovered", note: "you stopped and checked rather than guessing on the stand" }, next: "s9" });
          return arr;
        } },
      s9: { time: "4:30 PM",
        scene: (ctx) => (ctx.has("skippedControl") || ctx.has("dirtyBench"))
          ? "Back at the lab. Your supervisor asks for today's partial-match case for a routine check. You know the missing control is the first thing she'll look for."
          : "Back at the lab. Your supervisor pulls today's partial-match case for a routine check — the normal second pair of eyes before anything leaves the building.",
        stat: { label: "Second pair of eyes", tone: "neutral" },
        choices: (ctx) => {
          const arr = [
            { text: "Hand it over and walk her through every step, flaws included.", mins: 35, shows: "++honest", next: "s10" },
            { text: "Hand it over and say nothing extra. Let her find what she finds.", mins: 15, shows: "-honest", next: "s10" }
          ];
          if (ctx.has("skippedControl"))
            arr.push({ text: "Pull the sample and run the control you skipped before she opens it.", mins: 60, shows: "+careful -honest", mark: { id: "fixedControl", note: "you ran the missing control before it ever reached court" }, next: "s10" });
          if (ctx.has("overstated"))
            arr.push({ text: "Change 'match' back to 'consistent with' before it goes out.", mins: 20, shows: "+honest +careful", mark: { id: "fixedWording", note: "you walked back the word 'match' before it hardened into fact" }, next: "s10" });
          return arr;
        } },
      s10: { time: "6:15 PM",
        scene: (ctx) => {
          const threads = [];
          if (ctx.has("fixedControl")) threads.push("a control you almost skipped but ran in time");
          else if (ctx.has("skippedControl")) threads.push("a result built without proving your kit was clean");
          else if (ctx.has("ranControl")) threads.push("a test you can prove was clean start to finish");
          if (ctx.has("caved") || ctx.has("overstated") && !ctx.has("fixedWording")) threads.push("a word stronger than your evidence");
          else if (ctx.has("fixedWording")) threads.push("a wording you corrected before it left the lab");
          else if (ctx.has("wroteHonest")) threads.push("a report that says exactly what it can and can't prove");
          if (ctx.has("secretBump") || ctx.has("secondBump")) threads.push("a queue you reordered off the record");
          else if (ctx.has("loggedBump")) threads.push("a paper trail that holds up");
          const hid = ctx.has("skippedControl") && !ctx.has("fixedControl") || (ctx.has("overstated") && !ctx.has("fixedWording")) || ctx.has("caved") || ctx.has("secretBump");
          const close = hid
            ? " Somewhere in today is a shortcut a good lawyer could pull on, and a real person's freedom sits on the other end of it. This is the job."
            : " Nothing you did today would fall apart if a lawyer pulled on it. A real person's freedom sat on that, and you treated it that way. This is the job.";
          const middle = threads.length ? ` Seventy-nine cases still wait, and you carry out of here ${oxford(threads)}.` : " Seventy-nine cases still wait.";
          return "You log off. No case got 'solved' today the way it does on TV — one partial result, carefully worded, went up the chain." + middle + close;
        },
        stat: (ctx) => {
          const debts = [
            ctx.has("skippedControl") && !ctx.has("fixedControl"),
            (ctx.has("overstated") && !ctx.has("fixedWording")) || ctx.has("caved"),
            ctx.has("secretBump")
          ].filter(Boolean).length;
          return debts >= 2 ? { label: "The bill comes due", tone: "bad" }
            : debts === 0 ? { label: "A day that holds up", tone: "good" }
            : { label: "Day 2", tone: "neutral" };
        },
        choices: [] }
    }
  },

  climate: {
    intro: "You're a scientist at a climate research institute. Overnight your town broke its all-time heat record, and by noon three people want you: a reporter chasing a scary headline, a city official who wants a yes-or-no answer, and a student who wants you to sign a bold public letter. Your real job is slow, careful data. The hard part is being heard without saying more than you know. No right answers — just pick how you'd naturally work.",
    start: "s1",
    scenes: {
      // Three running threads: the reporter (wants a one-liner you can't give
      // cleanly), the city's sea-wall decision, and your own model — check it
      // early with Dev and it holds; skip the check and a critic finds the bug.
      s1: { time: "8:00 AM",
        scene: "Your inbox is full before coffee. The heat record is everywhere. Your model's output for the summer looks stronger than you expected — which could be real, or could be a bug.",
        stat: { label: "Three people, one you", tone: "neutral" },
        choices: [
          { text: "Re-run the model and check the odd number against last year's first.", mins: 60, shows: "++careful +digs", sets: { checkedModel: true }, next: "s2" },
          { text: "Ask your colleague Dev to sanity-check the number with you.", mins: 30, shows: "+together +careful", sets: { askedDev: true }, next: "s2" },
          { text: "Trust it for now. Deal with the people first, the number later.", mins: 10, shows: "--careful", mark: { id: "trustedBug", note: "you let an unchecked number ride while you handled the noise" }, next: "s2" }
        ] },
      s2: { time: "9:30 AM",
        scene: "The reporter calls: 'One line for the front page — are we doomed? Is this the new normal?' She wants something dramatic, and she's on deadline.",
        stat: { label: "A headline-shaped hole", tone: "neutral" },
        choices: [
          { text: "'Records like this get more likely as it warms — here's what that does and doesn't mean.'", mins: 30, shows: "+honest", sets: { honestQuote: true }, next: "s3" },
          { text: "'Yes, we're headed for disaster.' It's roughly true and it'll get read.", mins: 10, shows: "-honest -careful", mark: { id: "scaredQuote", note: "you gave a doom one-liner you can't fully stand behind" }, next: "s3" },
          { text: "'I'll email you two careful sentences you can quote in full.'", mins: 25, shows: "+careful +honest", sets: { honestQuote: true }, next: "s3" }
        ] },
      s3: { time: "11:00 AM",
        scene: "The city official is blunt: 'Do we build the sea wall or not? I need a yes or no by Friday, not a range.' Your data gives odds, not a yes or no.",
        stat: { label: "Yes/no from a maybe", tone: "bad" },
        choices: [
          { text: "'I can't give you a yes. I can give you the odds and the cost of being wrong each way.'", mins: 45, shows: "++honest", sets: { gaveOdds: true }, next: "s4" },
          { text: "'Yes, build it.' Pick the safe answer and move on.", mins: 15, shows: "-honest", mark: { id: "fakeCertainty", note: "you gave a flat yes the data doesn't actually support" }, next: "s4" },
          { text: "Offer to come present the options to the council yourself.", mins: 30, shows: "+leads +driven", sets: { gaveOdds: true, offeredCouncil: true }, next: "s4" }
        ] },
      s4: { time: "12:45 PM",
        scene: "A grant that funds your team is due tonight. A separate offer sits in your inbox: steady money from a foundation funded by an oil company, with a quiet request to 'frame findings constructively.'",
        stat: { label: "Money with strings", tone: "neutral" },
        choices: [
          { text: "Grind the honest grant tonight. Decline the strings.", mins: 40, shows: "++honest +driven", next: "s5" },
          { text: "Take the foundation money but refuse the 'framing' line in writing.", mins: 30, shows: "+business +honest", sets: { tookFunding: true }, next: "s5" },
          { text: "Take it and quietly soften next year's wording. The team needs to eat.", mins: 20, shows: "--honest", odds: 0.25, mark: { id: "soldFraming", note: "you took money that came with a quiet edit to your findings" }, next: "s5" }
        ] },
      s5: { time: "2:00 PM",
        scene: "The student group's public letter is good — but one line says this heat wave was 'directly caused' by a specific policy. The science says 'made more likely,' not 'directly caused.' They want your name on it today.",
        stat: { label: "Your name, their line", tone: "neutral" },
        choices: [
          { text: "'I'll sign if we change one word: made more likely, not directly caused.'", mins: 25, shows: "+honest +careful", sets: { fixedLetter: true }, next: "s6" },
          { text: "Sign as-is. The cause is close enough and the moment matters.", mins: 10, shows: "-honest", mark: { id: "signedOverstated", note: "you put your name on a claim stronger than the evidence" }, next: "s6" },
          { text: "Decline, but offer to help them write a version you can stand behind.", mins: 30, shows: "+honest +together", sets: { fixedLetter: true }, next: "s6" }
        ] },
      s6: { time: "3:30 PM",
        scene: "Dev drops by with his own numbers for the same summer. They don't match yours — his are lower. One of you has a mistake, and your stronger figure is the one already being quoted around town.",
        stat: { label: "Your numbers disagree", tone: "bad" },
        choices: [
          { text: "Sit down together now and find whose number is wrong.", mins: 60, shows: "+together +digs", sets: { comparedDev: true }, next: (flags) => (flags.checkedModel || flags.askedDev) ? "s7_solid" : "s7_shaky" },
          { text: "Defend yours — it's already out there and you're fairly sure.", mins: 20, shows: "-digs", odds: 0.25, mark: { id: "defendedBug", note: "you defended your figure instead of checking it against Dev's" }, next: (flags) => (flags.checkedModel || flags.askedDev) ? "s7_solid" : "s7_shaky" },
          { text: "Pull both numbers from public view until you agree.", mins: 30, shows: "+safe +honest", next: (flags) => (flags.checkedModel || flags.askedDev) ? "s7_solid" : "s7_shaky" }
        ] },
      s7_solid: { time: "4:45 PM",
        scene: "Because you checked the model this morning, the disagreement resolves fast: your number holds, Dev's missed a correction. Then a politician quotes you on TV — accurately, for once, but to argue against doing anything.",
        stat: { label: "Right number, wrong mouth", tone: "neutral" },
        choices: [
          { text: "Post the full context yourself, plainly, before it spreads twisted.", mins: 35, shows: "+leads +honest", next: "s8" },
          { text: "Let it go — correcting every misuse is a full-time job you don't have.", mins: 10, shows: "+calm -leads", next: "s8" },
          { text: "Email the politician's office the actual figures and what they mean.", mins: 25, shows: "+honest +careful", next: "s8" }
        ] },
      s7_shaky: { time: "4:45 PM",
        scene: "You never checked the model this morning, so it takes two hours to find it: a bug inflated your number — the one already quoted around town. A rival researcher has just posted that your figure 'doesn't add up.'",
        stat: { label: "The bug surfaces publicly", tone: "bad" },
        choices: [
          { text: "Correct it publicly and fast: 'They're right, here's the fixed number.'", mins: 40, shows: "++honest", mark: { id: "ownedError", note: "you owned the bug in public the moment it surfaced" }, next: "s8" },
          { text: "Quietly swap the number on your site and hope nobody links the two.", mins: 20, shows: "-honest", odds: 0.25, mark: { id: "hidError", note: "you edited a wrong number out quietly instead of correcting it" }, next: "s8" },
          { text: "Argue the rival is nitpicking while you figure out the fix.", mins: 30, shows: "--honest", odds: 0.25, mark: { id: "hidError", note: "you fought the correction in public before fixing the error" }, next: "s8" }
        ] },
      s8: { time: "6:30 PM",
        scene: "The grant is still due at midnight. You've been pulled in five directions all day and the actual writing — the slow, careful part that is the real job — hasn't started.",
        stat: { label: "The real work, last", tone: "neutral" },
        choices: [
          { text: "Shut the inbox, put your head down, write the honest version.", mins: 90, shows: "+driven +careful", next: "s9" },
          { text: "Write fast and loose — submit something rather than nothing.", mins: 45, shows: "-careful", odds: 0.25, mark: { id: "rushedGrant", note: "you filed a sloppy grant because the day ate your time" }, next: "s9" },
          { text: "Ask for the one-day extension and do it right tomorrow morning.", mins: 15, shows: "+safe +careful", next: "s9" }
        ] },
      s9: { time: "11:40 PM",
        scene: (ctx) => {
          const threads = [];
          if (ctx.has("hidError")) threads.push("a wrong number you tried to make quietly disappear");
          else if (ctx.has("ownedError")) threads.push("a bug you owned in public the same day it appeared");
          else if (ctx.has("checkedModel") || ctx.has("askedDev")) threads.push("a number you checked before anyone leaned on it");
          if (ctx.has("scaredQuote")) threads.push("a doom headline with your name near it");
          else if (ctx.has("honestQuote")) threads.push("a quote that survives being read in full");
          if (ctx.has("fakeCertainty")) threads.push("a yes you gave the city that the data didn't");
          else if (ctx.has("gaveOdds")) threads.push("a city that got honest odds instead of a fake yes");
          if (ctx.has("signedOverstated")) threads.push("your name on a line stronger than the science");
          else if (ctx.has("fixedLetter")) threads.push("a student letter you made accurate before signing");
          if (ctx.has("soldFraming")) threads.push("funding that bought a say in your wording");
          const hid = ctx.has("hidError") || ctx.has("scaredQuote") || ctx.has("fakeCertainty") || ctx.has("signedOverstated") || ctx.has("soldFraming");
          const close = hid
            ? " You were trying to be heard today, and more than once you let the message run ahead of what you can prove. That's the trap. This is the job."
            : " You were careful all day in a world that rewards loud and certain. It's slower and it's lonelier, and it's the only version worth your name. This is the job.";
          const middle = threads.length ? ` Behind you sits ${oxford(threads)}.` : "";
          return "Grant submitted. Nothing you measured today changed by tonight — the planet keeps warming at the pace it was this morning, and the real answer to any of it is years of work away." + middle + close;
        },
        stat: (ctx) => {
          const debts = [ctx.has("hidError"), ctx.has("fakeCertainty") || ctx.has("scaredQuote"), ctx.has("signedOverstated") || ctx.has("soldFraming")].filter(Boolean).length;
          return debts >= 2 ? { label: "The bill comes due", tone: "bad" }
            : debts === 0 ? { label: "A day you'd run again", tone: "good" }
            : { label: "Day 2", tone: "neutral" };
        },
        choices: [] }
    }
  }
};

// GENERIC group templates — cover the other 11 careers. $LABEL is replaced with career.label
const GENERIC_BY_GROUP = {
  "Business & Money": {
    intro: (label) => `A real day as a ${label}. Pressure, a client on the line, a moving deadline, and at least three things you weren't told about last week.`,
    scenes: [
      { time: "8:45 AM",
        scene: "You get to the office. A senior forwards a 40-page document at 6 AM titled 'need a summary and a recommendation by end of day.' No context on what the client actually wants.",
        stat: { label: "Cold start", tone: "neutral" },
        choices: ["Reply 'On it,' skim first — get the shape, then dig", "Read carefully cover-to-cover before touching a spreadsheet or memo", "Ask the senior for a quick call before starting"],
        tones: ["good", "neutral", "good"], minutes: [25, 90, 10] },
      { time: "10:00 AM",
        scene: "You realize the deadline is tighter than you thought. There's a decision meeting at 2 PM that you weren't invited to but should have been. Your work will be discussed with or without you.",
        stat: { label: "Surprise meeting", tone: "bad" },
        choices: ["Ask to be added — 'I should be in the room, my work is on the agenda'", "Prep aggressively without pushing to attend, brief someone senior beforehand", "Wing it, trust your instincts, hope for the best"],
        tones: ["good", "good", "bad"], minutes: [10, 60, 3] },
      { time: "11:15 AM",
        scene: "A junior colleague asks for 15 minutes of your time on their piece of the same project. They're stuck on something you've already solved. Helping = 30 min real cost. Ignoring = they'll flounder for 2 hours.",
        stat: { label: "Team math", tone: "neutral" },
        choices: ["Give them 15 focused minutes now — cheaper for the team", "Point them at your old work, let them figure it out", "'Not now — come back at 4' — buys focus, delays their day"],
        tones: ["good", "neutral", "neutral"], minutes: [15, 5, 5] },
      { time: "12:30 PM",
        scene: "You get to the client's actual data. Something doesn't add up — a number in the summary contradicts a number in the appendix. Neither is highlighted. You could ask the client (slow, embarrassing), or just pick one and move on.",
        stat: { label: "Real inconsistency", tone: "bad" },
        choices: ["Email the client contact — 'quick clarification'", "Pick the more conservative number, footnote your assumption", "Pick the more favourable number, move on, don't flag it"],
        tones: ["good", "good", "bad"], minutes: [20, 10, 3] },
      { time: "2:00 PM",
        scene: "In the meeting (you got in), someone senior confidently states a fact that changes the whole conclusion — and you know it's wrong. Nobody else has spoken up.",
        stat: { label: "Speak or stay quiet", tone: "neutral" },
        choices: ["Politely correct them right now, with the specific source", "Message them 1:1 after the meeting, gently", "Stay silent — this isn't your call, above your level"],
        tones: ["good", "good", "bad"], minutes: [8, 12, 0] },
      { time: "3:15 PM",
        scene: "Post-meeting, your boss asks you to draft the follow-up email to the client. She'll review before it goes out. She has 6 other things on her plate today and reviews are slow.",
        stat: { label: "Draft your voice", tone: "neutral" },
        choices: ["Draft in her voice — she'll approve faster, less back-and-forth", "Draft in your best professional voice, let her edit", "Draft 3 versions with different tones, ask her to pick"],
        tones: ["good", "good", "bad"], minutes: [40, 30, 70] },
      { time: "4:30 PM",
        scene: "You spot a big risk in the plan that nobody's raised. Flagging it will delay everything by 3 days. Not flagging it might blow up in 3 weeks and be much worse.",
        stat: { label: "Now or later?", tone: "bad" },
        choices: ["Flag it — a 3-day delay beats a 3-week disaster", "Note it in a personal doc, leave the team alone", "Discuss with one trusted peer first before deciding to raise it"],
        tones: ["good", "bad", "good"], minutes: [25, 8, 20] },
      { time: "5:45 PM",
        scene: "The client contact replies with the clarification — and it changes your recommendation entirely. Your existing draft is now half wrong. You have 90 minutes.",
        stat: { label: "Reset the memo", tone: "bad" },
        choices: ["Rewrite from the new numbers, don't force old conclusions", "Adjust the numbers, keep the structure, save time", "Push the deadline back to tomorrow morning"],
        tones: ["good", "neutral", "neutral"], minutes: [75, 30, 10] },
      { time: "7:15 PM",
        scene: "You're at 85%. A friend messages: 'dinner at 8 — you in?' Your boss hasn't confirmed whether she needs more from you tonight after her review.",
        stat: { label: "Waiting on your boss", tone: "neutral" },
        choices: ["Push through, send by 8, then decide about dinner", "'Trying to make it — will confirm by 7:45.'", "Cancel dinner up front — tonight is not the night"],
        tones: ["good", "good", "neutral"], minutes: [50, 45, 10] },
      { time: "8:40 PM",
        scene: "Boss sends back 12 comments. 3 need real thinking. 9 are formatting — font, spacing, one comma. She wants v2 tonight.",
        stat: { label: "12 comments", tone: "bad" },
        choices: ["Do the 3 real ones first, formatting second — protect the thinking", "Do all 12 in order, don't argue", "Push back on the formatting — 'happy to do these tomorrow morning'"],
        tones: ["good", "good", "neutral"], minutes: [55, 70, 15] },
      { time: "10:30 PM",
        scene: "You send v2. Boss replies 'Thanks.' No feedback beyond that. You order DoorDash. Tomorrow starts at 8 AM. This job is a marathon and today was 15 miles.",
        stat: { label: "Day done", tone: "neutral" }, choices: [], tones: [] }
    ]
  },
  "Tech & Science": {
    intro: (label) => `A real day as a ${label}. Deep work day, a small team, a real deliverable, and something is probably going to break.`,
    scenes: [
      { time: "9:15 AM",
        scene: "You open your laptop. Two things wait: one deep problem that needs 4+ uninterrupted hours, and a Slack channel filling up with small questions and pings. Your calendar is empty. Nobody will protect your focus but you.",
        stat: { label: "Focus vs. noise", tone: "neutral" },
        choices: ["Mute Slack, block 4 hours, tell the team you're focusing", "Answer everyone quickly first, then focus for the rest of the day", "Alternate — 25 min focused, 5 min Slack, repeat"],
        tones: ["good", "neutral", "bad"], minutes: [10, 60, 45] },
      { time: "10:30 AM",
        scene: "You hit a hard technical problem. Two hours in, no progress. The obvious solution is ugly and slightly wrong — it'll work today but it'll bite someone in three months.",
        stat: { label: "Stuck", tone: "bad" },
        choices: ["Sit with it another hour — the right answer is close", "Ship the ugly fix now, file a note to fix it properly", "Ask a smarter colleague for a focused 15 minutes"],
        tones: ["good", "neutral", "good"], minutes: [60, 15, 20] },
      { time: "12:00 PM",
        scene: "You solved it — the right way, in 45 focused minutes. You feel great. Now the day feels like it just started.",
        stat: { label: "Small high", tone: "good" },
        choices: ["Document how you solved it before you forget — save the next person the pain", "Move straight to the next task, momentum matters", "Take a 15-minute break, then write it up"],
        tones: ["good", "neutral", "good"], minutes: [30, 2, 25] },
      { time: "1:00 PM",
        scene: "Your manager asks for a status update on a project you thought was on hold. Turns out expectations changed two weeks ago and nobody explicitly told you. She's mildly annoyed.",
        stat: { label: "Expectations mismatch", tone: "bad" },
        choices: ["Clarify politely: 'I had it on hold — here's what I can deliver by Friday'", "Just apologize and catch up over the weekend", "Push back: 'nobody told me' — technically true, professionally weak"],
        tones: ["good", "bad", "neutral"], minutes: [15, 60, 5] },
      { time: "2:15 PM",
        scene: "You find a bug in a system that isn't yours. It's serious — nobody has reported it, but under a certain input it will produce silently wrong output. Fixing it will take a day. Nobody asked you to.",
        stat: { label: "Not your area", tone: "neutral" },
        choices: ["Recreate it cleanly, write it up, send the owner exact steps to hit it", "Fix it yourself. Someone has to.", "Ignore it — not your problem, not your team"],
        tones: ["good", "good", "bad"], minutes: [45, 90, 0] },
      { time: "3:30 PM",
        scene: "A colleague sends you 400 lines of their code to check over. The approach is fine, but 6 small things could be much cleaner. Reading it properly = 45 minutes. A quick 'looks good' = 3 minutes.",
        stat: { label: "Craft vs. speed", tone: "neutral" },
        choices: ["Fully review, comment specifically on all 6 things", "Review the top 2 issues, ship approval", "Approve quickly — you trust the person"],
        tones: ["good", "good", "bad"], minutes: [50, 15, 3] },
      { time: "4:45 PM",
        scene: "The marketing lead walks over: 'quick question — can you just move a button in the app?' In your world, moving that button needs 3 sign-offs and might break how you measure everything.",
        stat: { label: "Trivial to them, real to you", tone: "neutral" },
        choices: ["Explain the actual work involved patiently, offer a lightweight alternative", "'Yes, sure' — do it quickly, don't loop in the team", "'Put it in a request, like everyone else' — protect the queue"],
        tones: ["good", "bad", "good"], minutes: [20, 25, 4] },
      { time: "6:00 PM",
        scene: "The thing you built works, but you're not fully sure it's right. You could ship now, or spend 2 more hours on the weird cases that might break it — blank inputs, huge numbers, no internet.",
        stat: { label: "Craft vs. done", tone: "neutral" },
        choices: ["Test the edge cases — quality is cheaper before ship, expensive after", "Ship it. Iterate if it breaks.", "Ship the safe part, keep the risky part behind a switch you can flip off remotely"],
        tones: ["good", "neutral", "good"], minutes: [60, 5, 30] },
      { time: "7:30 PM",
        scene: "At 8 PM you're on call — the one who gets woken up if the live app breaks tonight. You could stop now, or squeeze in one more change before risky pushes are off-limits.",
        stat: { label: "One more thing?", tone: "neutral" },
        choices: ["Stop now — no risky pushes right before on-call", "One small tested change, then stop", "Push the last change, ship it, celebrate"],
        tones: ["good", "neutral", "bad"], minutes: [0, 25, 40] },
      { time: "9:45 PM",
        scene: "Your phone alerts: something in the live app is broken. Not your part — but you're on call for the whole team tonight. 15 minutes to respond before your manager gets pulled in.",
        stat: { label: "First page", tone: "bad" },
        choices: ["Take it, open the team's guide for known problems, follow the steps calmly", "Take it, ask the team that owns that part: 'yours or mine?'", "Wait 10 minutes, hope it clears on its own"],
        tones: ["good", "good", "bad"], minutes: [25, 12, 10] },
      { time: "11:00 PM",
        scene: "Sorted — another team's system had a hiccup, not really your problem. You wrap up notes for tomorrow. What you built today didn't exist this morning. Nobody said thank you. That has to be enough some days.",
        stat: { label: "Made a thing", tone: "good" }, choices: [], tones: [] }
    ]
  },
  "People & Impact": {
    intro: (label) => `A real day as a ${label}. High-empathy day, tough conversations, someone's outcome depends on you, and no version of this is measured in a spreadsheet.`,
    scenes: [
      { time: "8:30 AM",
        scene: "You walk in. Someone is already waiting for you. They look nervous. You have 15 minutes before your first scheduled thing and they clearly weren't in your calendar.",
        stat: { label: "Unplanned ask", tone: "neutral" },
        choices: ["Give them your full attention now, adjust the rest of your day", "'Give me 20 minutes — I'll come find you'", "Multitask — listen while you set up your day"],
        tones: ["good", "neutral", "bad"], minutes: [30, 25, 10] },
      { time: "9:45 AM",
        scene: "In the middle of the conversation you realize you don't actually know the answer to something they need. Admitting it could damage trust. Making something up will bite you (and them) later.",
        stat: { label: "Credibility on the line", tone: "bad" },
        choices: ["Say 'I don't know — I'll find out by end of day' and mean it", "Give a confident-sounding guess", "Redirect them to someone else who might know"],
        tones: ["good", "bad", "neutral"], minutes: [25, 3, 5] },
      { time: "11:00 AM",
        scene: "Group session. Two people in the room disagree strongly, tensions are rising, one is more junior and getting talked over.",
        stat: { label: "Group dynamics", tone: "neutral" },
        choices: ["Pause the argument, explicitly ask the quieter person 'what do you think?'", "Let it play out — adults, they'll figure it out", "Interject with your own opinion to shift the frame"],
        tones: ["good", "bad", "neutral"], minutes: [10, 5, 6] },
      { time: "12:30 PM",
        scene: "Someone reacts emotionally to something you had to tell them. They're not angry at you personally — they're just upset, and you're the person who's in front of them.",
        stat: { label: "Hold the space", tone: "neutral" },
        choices: ["Sit with them quietly, don't rush the moment", "Try to fix it fast — offer solutions", "Give them privacy, tell them you'll come back in 20 minutes"],
        tones: ["good", "bad", "neutral"], minutes: [20, 12, 5] },
      { time: "1:30 PM",
        scene: "You have 30 minutes before your next thing. You planned to eat. Instead you notice a colleague working through lunch, red-eyed, obviously not okay.",
        stat: { label: "Your lunch or theirs", tone: "neutral" },
        choices: ["Sit down next to them, ask how they're doing, eat together", "Give them privacy — the last thing they want is attention", "Send a quiet 'how are you' message from your desk"],
        tones: ["good", "neutral", "good"], minutes: [30, 2, 3] },
      { time: "2:30 PM",
        scene: "A colleague privately asks you to cover for something they got wrong — 'just say I was in the meeting.' It's not a huge deal, but it is a small lie.",
        stat: { label: "Loyalty vs. honesty", tone: "neutral" },
        choices: ["Refuse gently — 'help them own it, I'll help them draft the apology instead'", "Cover — friends first, small stakes", "Stay out of it, don't answer directly"],
        tones: ["good", "bad", "neutral"], minutes: [25, 10, 3] },
      { time: "3:45 PM",
        scene: "Someone you helped weeks ago comes back to say thank you — properly, in person. Not because they had to. You could rush to your next thing or let this moment breathe.",
        stat: { label: "Rare pause", tone: "good" },
        choices: ["Sit with them for 5 minutes, actually hear it — this is why the work exists", "Thank them briefly, get back to the day", "'Not now — thank you though, we'll catch up soon'"],
        tones: ["good", "neutral", "bad"], minutes: [8, 2, 1] },
      { time: "4:30 PM",
        scene: "Bureaucratic paperwork. A form, a report, a compliance thing. It'll take 45 minutes and it's due today. Nobody but you will ever read it.",
        stat: { label: "Paper-shuffling", tone: "bad" },
        choices: ["Just do it — the alternative is doing it later plus a follow-up email", "Half-fill it, submit, hope for the best", "Skip it — 'urgent client thing came up' — deal with it Monday"],
        tones: ["good", "bad", "bad"], minutes: [25, 8, 2] },
      { time: "5:30 PM",
        scene: "You've been 'on' for other people all day. You're drained. Someone else stops by and needs 30 more minutes.",
        stat: { label: "Empty tank", tone: "bad" },
        choices: ["Give the 30 minutes — this is what the work is, on the days it's hard", "Be honest — 'I'm tapped out today, can we do this first thing tomorrow?'", "Give 10 focused minutes, close it out"],
        tones: ["neutral", "good", "neutral"], minutes: [35, 6, 12] },
      { time: "6:45 PM",
        scene: "You wrap the day's scheduled work. Then you notice one loose end — a follow-up call you promised someone yesterday and haven't made. It's after hours. It can wait until tomorrow. But you said today.",
        stat: { label: "Promise vs. energy", tone: "neutral" },
        choices: ["Make the call now — you said you would", "Text them tonight: 'I owe you a proper call — tomorrow morning?'", "Let it slide, address tomorrow, they'll forget"],
        tones: ["good", "good", "bad"], minutes: [20, 4, 0] },
      { time: "8:15 PM",
        scene: "You get home. Someone specific was helped today because of you. You'll never fully know how much. You carry a small piece of their day into your evening. That's the whole job in one sentence.",
        stat: { label: "Day done", tone: "good" }, choices: [], tones: [] }
    ]
  },
  "Creative": {
    intro: (label) => `A real day as a ${label}. Mid-project, deadline coming, taste is on the line, and you have a client who thinks 'make it pop' is direction.`,
    scenes: [
      { time: "9:30 AM",
        scene: "You start the day looking at yesterday's work. It's fine. But 'fine' is the enemy. There's a version that's actually good — you just don't know what it is yet.",
        stat: { label: "Fine or good?", tone: "neutral" },
        choices: ["Refine it — 'good' is often one step from 'great,' if you can see it", "Scrap it, start fresh with a bolder idea", "Ship it — 'fine' meets the brief, save your energy"],
        tones: ["good", "good", "bad"], minutes: [45, 90, 5] },
      { time: "10:30 AM",
        scene: "Three pieces of work you admire are sitting open in your browser. You're intimidated. Yours looks worse next to them. The temptation is to copy.",
        stat: { label: "Reference trap", tone: "neutral" },
        choices: ["Close the tabs — trust your own eye, come back to them later", "Work out why each one works, borrow the thinking not the look", "Copy the best one outright, change it from there"],
        tones: ["good", "good", "bad"], minutes: [5, 35, 15] },
      { time: "12:00 PM",
        scene: "A client gives feedback that's clearly wrong. It would make the work worse. But they're the client, they're paying, and pushing back has a cost.",
        stat: { label: "Push back?", tone: "bad" },
        choices: ["Push back with specific reasoning, offer two alternatives that keep the intent", "Just do what they said, save the fight for something bigger", "Half-do it, hope they don't notice"],
        tones: ["good", "neutral", "bad"], minutes: [30, 15, 20] },
      { time: "1:30 PM",
        scene: "Lunch. Alone. You could scroll social media (comparing your work to strangers' greatest hits) or read something that has nothing to do with your craft.",
        stat: { label: "Input matters", tone: "neutral" },
        choices: ["Read a book or an article — new inputs feed the work", "Scroll strangers' work briefly, then close it", "Scroll — you'll rest your brain"],
        tones: ["good", "neutral", "bad"], minutes: [40, 15, 35] },
      { time: "2:30 PM",
        scene: "You get stuck. The idea in your head won't come out right in the actual work. You've stared at it for an hour.",
        stat: { label: "Creative block", tone: "bad" },
        choices: ["Step away — walk, coffee, reset. Your brain will keep working in the background.", "Force it — keep going until it breaks the block", "Show it to someone you trust for a fresh gut check"],
        tones: ["good", "bad", "good"], minutes: [25, 60, 15] },
      { time: "3:45 PM",
        scene: "A newer colleague shows you their work-in-progress. It's not there yet — you can see three specific things missing. They're clearly hoping for validation.",
        stat: { label: "Honest vs. kind", tone: "neutral" },
        choices: ["Be specific and honest, kindly. 'Here's what's working, here's what isn't yet.'", "'Looks great' — spare their feelings", "Ask them first: 'what do you think isn't working yet?' — turn it into their own critique"],
        tones: ["good", "bad", "good"], minutes: [15, 3, 12] },
      { time: "5:00 PM",
        scene: "A revision request comes back from the client. This is the fourth round. Objectively, round 2 was better than round 4. They've talked themselves in circles.",
        stat: { label: "Diplomatic honesty", tone: "bad" },
        choices: ["Present rounds 2 and 4 side by side, ask them to choose — data over opinion", "Do round 5 as asked, save your energy", "Quietly hand back a tidied-up version of round 2, don't mention it"],
        tones: ["good", "neutral", "neutral"], minutes: [25, 60, 20] },
      { time: "6:15 PM",
        scene: "Your project manager asks you to 'quickly show progress' in a meeting tomorrow. Showing half-baked work is risky. Skipping the meeting looks bad.",
        stat: { label: "Show or don't", tone: "neutral" },
        choices: ["Show one specific piece you're happy with, tightly framed, ask specific feedback", "Show a broad progress overview, no work", "Skip the meeting — 'deep in the work, will send an update'"],
        tones: ["good", "neutral", "bad"], minutes: [30, 20, 2] },
      { time: "7:00 PM",
        scene: "The work is close. One more push and it'll be right. Everyone else has left the studio. Nobody will know if you cut this corner.",
        stat: { label: "Standards test", tone: "neutral" },
        choices: ["Do the push. You'll know.", "Cut the corner — good enough", "Do part of it, note the rest as 'v2' for tomorrow"],
        tones: ["good", "bad", "neutral"], minutes: [50, 5, 25] },
      { time: "9:00 PM",
        scene: "Wrapping up. You look at what you made today next to what you made a year ago. Same job, better craft. You didn't feel yourself getting better in real time. But it's there in the work.",
        stat: { label: "Skill compounding", tone: "good" },
        choices: ["Save one specific improvement to a personal 'growth' folder — you'll want it next year", "Just close the laptop, tomorrow is another day", "Post the work — the world should see it"],
        tones: ["good", "good", "neutral"], minutes: [10, 0, 20] },
      { time: "10:45 PM",
        scene: "You finish. It's not perfect. But it's yours. Tomorrow someone will critique it, someone else will love it, and you'll critique it too. Tonight, you look at it and know you didn't cheat the work.",
        stat: { label: "Made", tone: "good" }, choices: [], tones: [] }
    ]
  }
};

// Verdict content per career
const CAREER_INSIGHTS = {
  pilot: {
    reality: "Training takes about two years and often costs over $100,000 in the US, and you usually pay it yourself. US airlines also want 1,500 flying hours first, so many new pilots teach flying to get them. Then it pays off: half of US airline pilots earn over $232,000 a year. How long you've been there decides your days off. You have to pass a medical check to keep flying, and most airlines make you stop at 65.",
    fitFor: "someone who gets calm when things go wrong, is happy to run the same checklist exactly right every single time, and can accept a life set by a schedule — nights in hotels, holidays away, 5 AM starts — for the view out the front window.",
    energized: ["The view from 38,000 feet, every day", "A clean landing in a bad crosswind", "A checklist run exactly right", "Being the calm one when something breaks", "Clear sky after a hard approach", "160 strangers trusting you to get it right"],
    drained: ["Nights and holidays away from home", "A schedule you don't control for years", "Sitting on call, not flying, waiting", "Early starts and jet lag that never fully clears", "The long, expensive climb before the real pay", "A medical exam every year with your job riding on it"],
    dos: [
      "Do the checklist every time, even when it feels silly",
      "Say it out loud when something feels wrong",
      "Let the other pilot check you, and check them back",
      "Protect your sleep, because it's part of the job",
      "Teach flying early on, so you're paid while you build up hours"
    ],
    donts: [
      "Don't rush a decision to save ten minutes",
      "Don't hide it when you're not sure",
      "Don't fly a plane you're not happy with, even if everyone's late",
      "Don't skip the walk around the plane before you fly",
      "Don't gamble on the weather or the fuel"
    ]
  },
  ib: {
    reality: "The hours are the hard part. Eighty a week is normal for the first two or three years, spent checking numbers and fixing slides for deals that may never happen. Half of US financial analysts earn over $103,000 a year, and the big banks pay a lot more than that. Many people leave after a couple of years for something calmer. What you get is a seat close to very big decisions.",
    fitFor: "someone genuinely obsessed with money, prestige, and being in the room where big decisions happen — who thrives on stress and can grind 80-hour weeks in their 20s without cracking.",
    energized: ["Being in the room where huge deals close", "High-stakes deadline pressure", "Making big-number decisions with real consequences", "Getting a page of numbers exactly right", "Getting a 'good work' from a tough boss", "Learning fast by sitting next to experts"],
    drained: ["Zero control over your evenings and weekends", "Endless tiny fixes to slides", "Political games with senior bankers", "Cancelling every plan you make", "Feeling replaceable for the first 2 years", "Watching your health quietly deteriorate"],
    dos: [
      "Get really good at spreadsheets and slides",
      "Check every number, then check it again",
      "Answer quickly, even when it's late",
      "Be good to the people who start with you",
      "Save money early, so you can leave when you want to"
    ],
    donts: [
      "Never say 'that's not my job'",
      "Don't hide a mistake, because someone will find it",
      "Don't promise a time you can't keep",
      "Don't measure yourself against everyone else",
      "Don't leave on bad terms, because it's a small world"
    ]
  },
  swe: {
    reality: "Most of the job is reading and fixing code other people wrote, not writing new code. A degree helps, but things you've built count too. You'll get stuck often, sometimes for days, and then it suddenly works. Half of US software developers earn over $136,000 a year, and the biggest companies pay a lot more. First jobs can be hard to get, so people who've made something real stand out.",
    fitFor: "someone who can sit with a hard problem for hours, doesn't need constant human interaction, and gets a real kick from making something work exactly the way they intended.",
    energized: ["The moment code finally runs correctly", "Quiet deep-focus stretches", "Learning new systems from the inside", "Elegant abstractions clicking into place", "Fixing a bug nobody else could find", "Shipping something users actually use"],
    drained: ["Debugging someone else's messy legacy code", "Meetings that should have been Slack messages", "3 AM on-call pages", "Being told to 'just add AI' by product folks", "Long code reviews on tiny changes", "Explaining the same technical constraint to non-technical people repeatedly"],
    dos: [
      "Read other people's code as much as you write your own",
      "Test your work before someone else finds the problem",
      "Tell people early when you're running late",
      "Learn one thing properly before you jump to the next",
      "Say 'I broke it' when you did, then fix it"
    ],
    donts: [
      "Don't build something complicated when something simple works",
      "Don't stay stuck all day without asking anyone",
      "Don't build the wrong thing just because you were told to",
      "Don't ignore a problem because it isn't yours",
      "Don't use code you don't understand"
    ]
  },
  astro: {
    reality: "It's a long road: a physics degree, then five or six years of a PhD on low pay, then a few more years of short jobs, often in different countries. Permanent jobs are rare and lots of people go for each one. Half of US astronomers earn over $129,000 a year, but many people leave before that and use the same skills in tech. Most of the work is at a computer, not a telescope.",
    fitFor: "someone who can stay with one question for years without a clear answer, loves the math behind the pretty pictures, and would rather be right slowly than famous quickly.",
    energized: ["Being the first person to see something", "A messy pile of data finally making sense", "Nights on a mountain or a telescope screen", "Arguing about ideas with people smarter than you", "Explaining space to people who light up", "Questions that are bigger than your career"],
    drained: ["Years of short contracts and moving countries", "Watching friends earn triple in tech", "Writing funding applications that mostly get rejected", "Clouds killing a night you waited six months for", "Results that take a decade to confirm", "Fixing other people's broken code at 2 AM"],
    dos: [
      "Get good at coding and math, because that's most of the work",
      "Write things down the same night, while you still remember why",
      "Check your own setup before you announce a discovery",
      "Share your work with other teams",
      "Keep a second skill you'd be happy to use"
    ],
    donts: [
      "Don't fall in love with an answer before you've tried to prove it wrong",
      "Don't hide a mistake in your numbers",
      "Don't compare yourself with the one person who got famous",
      "Don't skip giving talks, because that's how people find your work",
      "Don't stay in a group where nobody has time to teach you"
    ]
  },
  aero: {
    reality: "You need an engineering degree, usually four years. Half of US aerospace engineers earn over $135,000 a year. A few big companies and the government have most of the jobs, so you may have to move, and a lot of the work is for the military. It's slow: one part can take years of tests and signatures before it flies. Then one day you point at the sky and say you helped build that.",
    fitFor: "someone who wants to build real physical things that aren't allowed to fail, stays calm when something breaks, and can live with slow timelines and heavy paperwork for the moments that make it worth it.",
    energized: ["Watching something you designed actually fly", "A test that finally passes clean", "Hunting down exactly why a part broke", "Working with your hands and the math together", "Being the calm one when a test goes wrong", "Being part of something bigger than any one person"],
    drained: ["Years of paperwork before anything flies", "Sign-off chains that slow every small change", "Moving cities to follow the few employers", "A tiny mistake costing months and millions", "Rules that exist because someone died learning them", "Pay below what your friends in software make"],
    dos: [
      "Build, break and fix real things, as well as doing the math",
      "Check the one number everything else depends on, three times",
      "Write down why you chose something, because someone will ask",
      "Respect the checklist, because someone got hurt before it was written",
      "Learn to explain a danger to people who aren't engineers"
    ],
    donts: [
      "Don't skip a test to save time",
      "Don't hide a bad result",
      "Don't blame the part before you've checked your own setup",
      "Don't design something clever that nobody can build or check",
      "Don't expect fast results"
    ]
  },
  robot: {
    reality: "Most people start with an engineering degree in machines, electronics or computers. The hard part is that a robot can work perfectly on your screen and fail the moment it touches a real floor. You'll spend most days finding out why, often with a deadline coming. Nobody knows all of it, so you'll need the rest of your team. Half of US engineers in jobs like this earn over $123,000 a year.",
    fitFor: "someone who isn't satisfied until a thing works in the real world and not just in a demo, can stay calm while the same bug fails a hundred different ways, and would rather share a win across a mechanical, electrical, and software team than own a clean problem alone.",
    energized: ["The first time your machine does the real thing on its own", "Chasing a bug from code to wire to bolt and finally pinning it", "A robot handling a mess you never programmed for", "Building something you can actually touch and watch move", "A fix that survives the real world, not just the sim", "Three fields clicking into one working machine"],
    drained: ["A robot that works on screen and dies in reality", "The same failure showing up a hundred different ways", "Waiting days for one part before you can even test", "Deadlines that don't care that hardware is slow", "Being blamed for a bug that lives in someone else's layer", "Safety checks and sign-offs before anything is allowed to move"],
    dos: [
      "Try it on the real robot early",
      "Check your own part before you blame someone else's",
      "Watch it fail in person",
      "Treat anything that moves as dangerous until you know it's safe",
      "Write down every failure, so the whole team learns"
    ],
    donts: [
      "Don't trust it just because it works on screen",
      "Don't fake a demo, because you'll pay for it later",
      "Don't guess if it's the code or the machine. Check both",
      "Don't skip the safety steps, because a robot arm can hurt someone",
      "Don't keep polishing on screen when the real robot is waiting"
    ]
  },
  gamedesign: {
    reality: "You don't need a degree. You need small, finished games people can play. Lots of people want this job and there aren't many places, so getting in is the hardest part, and pay at the start is modest. The weeks before a launch can get very long, and studios sometimes let people go when a game is done. Most of your ideas will be cut because they weren't fun. When one works, you get to watch a stranger enjoy it.",
    fitFor: "someone who cares more about how a game feels to play than how clever it is on paper, can watch a player struggle without jumping in to explain, and will cut their favorite idea the moment it stops being fun for everyone else.",
    energized: ["Watching a stranger grin at something you built", "A rule you tweaked suddenly making the whole level click", "Playtests where players do things you never planned", "Arguing about what's actually fun, not what's clever", "Shipping something people play for years", "The moment a level finally feels right"],
    drained: ["Long nights and weekends before a launch", "Cutting an idea you loved because it isn't fun", "Being laid off the week a project ends", "More people wanting your job than there are jobs", "Feedback that says 'it's boring' with no reason why", "Watching money and schedule override the fun"],
    dos: [
      "Finish small games, because a tiny finished one beats a huge unfinished one",
      "Watch people play without helping them",
      "Drop your favorite idea the day it stops being fun",
      "Say why something is fun in plain words",
      "Get used to people not liking your ideas"
    ],
    donts: [
      "Don't design for yourself. Design for the person playing",
      "Don't explain the game to someone who's lost. Fix it",
      "Don't keep a clever idea nobody enjoys",
      "Don't wait for the perfect idea",
      "Don't ignore someone who says it's boring"
    ]
  },
  quantum: {
    reality: "This is still mostly research, so expect a science degree and then five or six years of a PhD. Only a few places do it: big tech labs, universities and some small companies. Today's machines make a lot of mistakes and can't do much that's useful yet. It might change the world, or it might take decades. Half of US physicists earn over $172,000 a year, and the skills are wanted in other jobs too.",
    fitFor: "someone who loves a problem precisely because almost no one has solved it, stays patient while the hardware fails over and over, and would rather be early to something strange than safe in something proven.",
    energized: ["Watching a fragile chip do something real for a second", "A problem almost nobody on Earth understands yet", "Maths and hardware clicking together", "Being early to something that might be huge", "Smart people arguing about hard ideas", "Finding the one source of noise everyone else missed"],
    drained: ["Hardware that breaks more than it works", "Explaining why it isn't useful 'yet' — again", "Hype outrunning what the machines can actually do", "Results that take years to confirm", "A rival lab's flashy claims getting the headlines", "Betting your twenties on a maybe"],
    dos: [
      "Get really good at coding and math",
      "When a result looks perfect, try to break it",
      "Learn to tell real progress from big promises",
      "Keep a skill that other jobs want too",
      "Write down exactly what worked, that same day"
    ],
    donts: [
      "Don't make a result sound better than it is",
      "Don't panic about another lab's big claim before you've read it",
      "Don't expect fast wins",
      "Don't ignore the small errors, because that's where the real work is",
      "Don't stay with a team that promises things it can't do"
    ]
  },
  marinebio: {
    reality: "Expect a biology degree, then often a PhD, then years of short jobs in different places. Far more people want this than there are jobs. Half of US wildlife and sea-life scientists earn less than $77,000 a year. Diving and whales are a small part of it. Most days are numbers, reports and asking for money to keep going. People stay because they love the sea.",
    fitFor: "someone who loves a question more than a paycheck, is happy outdoors in bad weather, and can be patient through years of slow data for one real finding.",
    energized: ["Being in the water with the thing you study", "A long dataset finally showing a pattern", "Fieldwork in places most people never see", "Work that actually protects something real", "Teaching a volunteer to love the ocean too", "Finding life surviving where it shouldn't"],
    drained: ["Short contracts and moving for every job", "Watching classmates earn triple elsewhere", "Grant applications that mostly get rejected", "A storm or broken gear wasting a field day you waited months for", "Results that take years to confirm", "Pressure to make a dying ecosystem sound fine"],
    dos: [
      "Get good with numbers and coding, because that's most of the job",
      "Write up your notes the same day",
      "Check your equipment before you trust a strange number",
      "Share what you find with other teams",
      "Keep a second skill, because the jobs are few"
    ],
    donts: [
      "Don't let anyone pay you to say a sick sea is healthy",
      "Don't send someone underwater before they're ready",
      "Don't skip safety to save an hour",
      "Don't choose it only for the whale videos",
      "Don't compare yourself with the friend who got a permanent job first"
    ]
  },
  forensic: {
    reality: "You need a science degree, usually biology or chemistry. It's much quieter than on TV: you work in a lab, test things carefully and follow strict rules so nothing gets mixed up. You don't chase anyone, and there's always a queue of cases. Sometimes you'll stand up in court while a lawyer tries to make you look wrong. Half of US forensic technicians earn less than $72,000 a year.",
    fitFor: "someone who can do the same careful procedure the hundredth time exactly as well as the first, stays calm under a hostile question, and never overstates what they actually found.",
    energized: ["Evidence that quietly answers a real question", "A clean, careful result you can defend anywhere", "Steady work that matters to real people", "Holding your ground under cross-examination", "Catching your own mistake before anyone else can", "Knowing the science, not the pressure, decided it"],
    drained: ["A backlog that never gets shorter", "Detectives pushing you to say more than you can", "The grim nature of some of the evidence", "Being blamed when the science can't give a clean yes", "Repetitive, exacting lab work all day", "A lawyer twisting one honest 'I'm not certain'"],
    dos: [
      "Use fresh gloves and a clean table every single time",
      "Test your test, so you know the result means something",
      "Say 'it could be' when that's the truth, not 'it is'",
      "Write down what you did and when",
      "Read your notes again before you go to court"
    ],
    donts: [
      "Don't let anyone push you to say more than you know",
      "Don't rush the queue, because the wrong person could go to jail",
      "Don't sound surer than you are, even in court",
      "Don't hide a mistake",
      "Don't do anyone a favor without writing down why"
    ]
  },
  climate: {
    reality: "You need a science degree and often a PhD. The job is mostly data: measuring, predicting on a computer and checking it against the real world. It's slow, and the money for a project runs out and has to be asked for again. People want scary headlines or a simple yes, and you can only say what the data shows. Half of US scientists who study weather and climate earn over $99,000 a year.",
    fitFor: "someone who cares enough to work on a slow, frustrating problem for a modest wage, and is disciplined enough to stay accurate when everyone around them wants a louder answer.",
    energized: ["Data that sharpens a blurry picture of the planet", "Work aimed at something that actually matters", "Explaining a hard idea so a normal person gets it", "Being quoted accurately for once", "A model that finally matches the real measurements", "Helping a city make a smarter decision"],
    drained: ["Grant deadlines and funding that's never secure", "Being misquoted by politicians and headlines", "People wanting certainty your data can't give", "Pay far below your skills' market value", "Progress measured in years against a fast problem", "Pressure to soften or sharpen findings for someone's agenda"],
    dos: [
      "Compare a strange result with last year's before you share it",
      "Say 'more likely' when that's all the data shows",
      "Tell people the chances, not only yes or no",
      "Fix your own mistakes out loud, and fast",
      "Learn to explain your work in three short sentences"
    ],
    donts: [
      "Don't trade the truth for a scary headline",
      "Don't put your name on something you can't back up",
      "Don't take money from someone who wants to choose your answer",
      "Don't quietly delete a number that looks wrong",
      "Don't expect quick wins"
    ]
  },
  doctor: {
    reality: "It takes around ten years or more: medical school, then years of training in a hospital with long hours, nights and modest pay. After that the pay is very good. Half of US family doctors earn over $244,000 a year. You'll meet people on the worst day of their lives, and you can't save everyone. Being tired is part of it. Few jobs let you help someone this directly.",
    fitFor: "someone with unshakeable focus under pressure, deep empathy, and the emotional stamina to keep caring even when patients don't get better and their families are hurting.",
    energized: ["Actually helping someone in real pain", "Solving a hard diagnostic puzzle", "The trust patients place in you", "A patient walking out better than they came in", "Teaching juniors what you learned the hard way", "A clean, correct procedure that goes exactly right"],
    drained: ["Bureaucratic paperwork and hospital politics", "Losing patients you couldn't save", "Years of low pay while non-medical friends earn 3x", "Sleep-deprived clinical judgement", "Families that don't listen or blame you unfairly", "The emotional cost of holding hard news"],
    dos: [
      "Write good notes, because the next doctor depends on them",
      "Explain things in everyday words",
      "Sleep whenever you can",
      "Ask for help early when it's beyond you",
      "Keep learning after the exams are over"
    ],
    donts: [
      "Don't pretend to be sure when you aren't",
      "Don't skip a safety step because you're in a hurry",
      "Don't blame yourself for every sad ending",
      "Don't ignore your own health",
      "Don't let a patient get lost between two doctors"
    ]
  },
  founder: {
    reality: "There's no boss, no salary at first and nobody to tell you what's next. In the US, about half of new companies close within five years. If yours works, you could earn a lot. If it doesn't, you start again or get a job, and what you learned comes with you. Most days are selling, hiring, fixing and worrying about money. You'll hear no far more often than yes.",
    fitFor: "someone who genuinely cannot stop building things, who enjoys uncertainty, doesn't need external permission to act, and can hear 'no' 500 times without losing conviction.",
    energized: ["Owning the whole thing — success and failure", "Fast decisions with no committees", "Building something from nothing", "A user saying your product changed their life", "Hiring someone who's better than you", "Closing a customer you fought for"],
    drained: ["Constant financial stress and runway math", "Being publicly wrong on Twitter", "Firing people you actually like", "Investors who ghosts after 'looks interesting'", "Selling every day, even when you hate selling", "The emotional whiplash of good day / bad day / good day"],
    dos: [
      "Talk to the people you're building for, every week",
      "Always know how many months of money you have left",
      "Take your time hiring, because the wrong person costs a lot",
      "Put out a rough version early and fix it as you go",
      "Tell your team the truth about how it's going"
    ],
    donts: [
      "Don't take someone's money if you don't need it",
      "Don't chase whatever's popular this month",
      "Don't hide bad news from the people who backed you",
      "Don't build in secret for a year",
      "Don't mistake likes and prizes for customers"
    ]
  },
  marketing: {
    reality: "You work out what people want and how to tell them about it. Half the job is ideas and half is numbers: what did we spend, and did anyone buy? Plenty of ads don't work the first time. Hours are normal until a launch, and then they aren't. Half of US marketing specialists earn over $79,000 a year, and for marketing managers it's over $167,000.",
    fitFor: "someone who can hold both a creative vision and a data spreadsheet at the same time, and loves reading people's psychology to figure out why they actually buy.",
    energized: ["Watching a campaign go viral", "Testing a wild creative idea and having it work", "Understanding exactly why people bought", "A customer message that says 'your ad made me buy'", "Killing a bad campaign with clean data", "Nailing brand voice on a launch"],
    drained: ["Endless minor tweaks to ad copy", "Getting blamed when sales miss for any reason", "Trend-chasing forever — 'we need a TikTok strategy'", "Agency politics and reshoot budgets", "Reporting to leadership who don't understand what actually drove sales", "Watching a great creative die because of a broken landing page"],
    dos: [
      "Know what you spent and what it brought in",
      "Stop an ad that isn't working, even if you love it",
      "Talk to real customers, not only the charts",
      "Write like a person, not like a company",
      "Keep examples of your best work for your next job"
    ],
    donts: [
      "Don't jump on every trend. Pick two that fit",
      "Don't take it personally when an idea gets cut",
      "Don't post something risky before you've tried it on real people",
      "Don't count views when nobody's buying",
      "Don't only work with people who agree with you"
    ]
  },
  teacher: {
    reality: "You'll need a degree and usually a teaching certificate. The time in class is only part of it, because planning, marking and parents come after. Half of US high school teachers earn less than $72,000 a year. In return you get steady work and long holidays. There'll be kids you can't reach, and that's hard. There'll be others who remember you for the rest of their lives.",
    fitFor: "someone who lights up when a struggling student finally 'gets it,' has patience to explain the same idea five different ways without frustration, and measures success in impact rather than salary.",
    energized: ["When a struggling student's face changes as they understand", "Being genuinely remembered by students 10 years later", "Long summer and winter breaks", "The rhythm of teaching a topic well after several iterations", "Watching a shy kid stand up and present", "A kid choosing your subject for their college major because of your class"],
    drained: ["Grading 40 essentially identical papers", "Parents who don't listen and blame you for their child's marks", "Low pay relative to your effort and hours", "Administrative bureaucracy and reporting", "The one kid in every class you can't reach", "Being expected to be everything (counsellor, guardian, disciplinarian) with no support"],
    dos: [
      "Learn every name in the first two weeks",
      "Have three ways to explain the same thing",
      "Be fair with marks, and stick to it",
      "Keep the thank-you notes for the bad weeks",
      "Protect your evenings"
    ],
    donts: [
      "Don't embarrass a student in front of the class",
      "Don't go in without a plan, even if you know the subject",
      "Don't take a parent's bad mood personally",
      "Don't only notice the loud ones",
      "Don't take marking home every single night"
    ]
  },
  consult: {
    reality: "Companies hire you when they're stuck. You get a few weeks to learn their business, find the problem and tell them what to do. There's a lot of travel, a lot of slides and long days before a deadline. Some clients will thank you and then change nothing. Half of US consultants earn over $102,000 a year, and many people move to another kind of company after a few years.",
    fitFor: "someone who can quickly get up to speed on unfamiliar industries, is comfortable presenting to senior executives at 25, and likes solving structured problems more than building something long-term.",
    energized: ["Cracking a hard business problem from scratch", "Learning a new industry in a week", "Presenting to a CEO who takes your recommendation", "Diverse project types every few months", "Sharp, ambitious peers", "Exit options into almost anything"],
    drained: ["Sunday-night flights, Thursday-night flights, every week", "Client politics you can't influence", "Slides that need one more revision, forever", "Being an outsider on every team", "Recommendations that get politely ignored", "The performative side of consulting culture"],
    dos: [
      "Break a messy problem into small parts",
      "Give people the answer first, then the reasons",
      "Say the uncomfortable thing when it matters",
      "Be good to your team, because you'll need each other at midnight",
      "Get really good at one thing you can take to your next job"
    ],
    donts: [
      "Don't use big words to hide that you don't know",
      "Don't promise what your team can't finish",
      "Don't tell a client only what they want to hear",
      "Don't act like you know their business better than they do",
      "Don't stay for years if you'd never want to run it"
    ]
  },
  quant: {
    reality: "You write computer programs that decide what to buy and sell. It's math and code all day, without many people to talk to. The top firms pay some of the highest starting salaries anywhere, but very few people get in, and most have a strong math or science degree. You find out fast if your idea made money or lost it. Good ideas stop working once other people find them.",
    fitFor: "someone with deep math intuition, comfort with probability and uncertainty, and the emotional discipline to not blow up when a good bet loses money.",
    energized: ["A strategy backtesting well and holding up live", "The purity of numbers vs. politics", "Working with people who genuinely think in probabilities", "A profit day where you understood exactly why it worked", "Elegant statistical or ML insights", "Compensation directly tied to your performance"],
    drained: ["Losing days you did nothing wrong on", "Watching a beautiful strategy get arbitraged (copied) away", "Regulatory paperwork", "The isolation of pure quant desks", "Explaining what you do to non-quants at family dinners", "The pressure of live money on your ideas"],
    dos: [
      "Learn how chance really works, not only the formulas",
      "Get really good at one programming language",
      "Write down why an idea should work before you test it",
      "Look hard at the days you lost",
      "Keep reading, because things change fast"
    ],
    donts: [
      "Don't trust an idea just because it would have worked last year",
      "Don't copy whatever won yesterday",
      "Don't bet much more the moment something starts working",
      "Don't hide a loss",
      "Don't risk everything because you feel sure"
    ]
  },
  pm: {
    reality: "You decide what an app should do next, and you're the one people ask when it isn't good. You don't write the code or draw the screens. You listen to users, make choices and get everyone to agree, so expect a lot of meetings. It's rarely a first job. Most people move into it after a few years in something nearby, and the pay is usually close to an engineer's.",
    fitFor: "someone who genuinely loves users and can hold conflicting stakeholder inputs in their head at once — engineering wants scope small, design wants scope quality, sales wants scope wide.",
    energized: ["A feature you shipped that users love", "Turning a fuzzy problem into a shipped solution", "Watching a team execute a well-scoped roadmap", "User research sessions with real customers", "Aligning conflicting stakeholders into one decision", "Data confirming a hypothesis you had"],
    drained: ["Meetings, all day, every day", "Being blamed for delays you didn't cause", "Endless prioritization arguments", "Executives who change strategy every quarter", "Producing PRDs (product requirement docs) nobody reads", "Being the person with no direct authority over anyone"],
    dos: [
      "Talk to the people who use it, every week",
      "Say no to most ideas, so the good ones get done",
      "Write short, clear notes",
      "Decide how you'll know it worked before you start",
      "Give your team the credit"
    ],
    donts: [
      "Don't tell the designer how to design it",
      "Don't promise a date without asking the engineers",
      "Don't start until you know what 'done' means",
      "Don't put out something broken just to hit a date",
      "Don't pick sides in an argument. Go back to what users need"
    ]
  },
  ml: {
    reality: "You teach computers to learn from examples. Most of the time goes on collecting and cleaning those examples, not on the clever part. You need strong math and coding, and many people have a master's or a PhD. The field changes every few months, so you never stop studying. Half of US computer research scientists earn over $140,000 a year, and the top AI labs pay much more.",
    fitFor: "someone who's comfortable with ambiguity, loves probability and statistics, and can debug both code and reasoning at the same time.",
    energized: ["A model beating the baseline meaningfully", "Reading a fresh research paper that changes your approach", "Debugging a training run that finally converges", "Deploying a system that noticeably improves user experience", "The pace of the field — genuinely new stuff every month", "Talented, curious peers"],
    drained: ["Data cleaning that takes 6 weeks and feels like nothing", "Training runs that fail overnight", "Explaining 'no, we can't just fine-tune GPT for that' for the 20th time", "GPU shortages and cost anxieties", "Regulatory conversations you're not equipped for", "The gap between paper accuracy and production reality"],
    dos: [
      "Get the math right first, because the tools keep changing",
      "Check a result yourself before you believe it",
      "Build one thing all the way to the end, even if it's rough",
      "Keep watching it after people start using it",
      "Write down what you tried and why"
    ],
    donts: [
      "Don't use a huge AI when a small one will do",
      "Don't skip the test at the end",
      "Don't make your work sound better than it is",
      "Don't blame the computer when the examples are bad",
      "Don't forget the people your mistakes could hurt"
    ]
  },
  designer: {
    reality: "You decide how an app or website looks and works. People want to see your work more than your degree, so a few real projects matter most. You'll draw it, test it, hear 'can you make it pop?' and draw it again. Engineers and bosses will disagree with you, and you'll have to explain your choices. Half of US app and website designers earn over $104,000 a year.",
    fitFor: "someone with strong visual taste, patience for feedback cycles, and the ability to translate a product manager's fuzzy problem into a specific screen a user can use.",
    energized: ["A prototype that immediately feels right", "User testing sessions with real users", "A crit (design critique) that improves the work", "Fixing a UX problem that engineers thought was a technical problem", "Building your own systems and reusable components", "A user saying 'I love this feature'"],
    drained: ["Endless minor feedback rounds ('can you make it pop?')", "Being told to design something after engineering already committed to a spec", "Justifying design decisions to non-designers", "Legacy UIs that need to stay consistent with your new work", "Slow tooling and slow file syncs", "Being seen as 'the visual person' instead of a product thinker"],
    dos: [
      "Show real work, not only ideas",
      "Watch people use what you made",
      "Learn a little code, so you can talk to engineers",
      "Listen to criticism without taking it personally",
      "Care about the small things, like spacing and words"
    ],
    donts: [
      "Don't polish something that might get cut",
      "Don't explain for ten minutes what people should see for themselves",
      "Don't ignore what's hard to build",
      "Don't copy a pretty style that makes it harder to use",
      "Don't forget people who can't see or hear well"
    ]
  },
  econ: {
    reality: "You study why people, companies and countries make the choices they do about money. Most jobs ask for a master's, and many for a PhD, which takes around five more years. The work is reading, data and writing, and one question can take years. Sometimes a government uses your answer, and sometimes nobody does. Half of US economists earn over $125,000 a year.",
    fitFor: "someone who genuinely enjoys thinking about systems and incentives at the scale of countries, has patience for years-long research cycles, and doesn't need fast feedback.",
    energized: ["A research finding that shifts how you understand a policy", "Long, deep engagement with a hard question", "Being consulted by policymakers who take your work seriously", "Debating peers who genuinely care about the ideas", "Time to think — actually think, not react", "Access to data that no one else has cleaned"],
    drained: ["Slow feedback loops (papers take years)", "Policy conversations that ignore your evidence", "The academic job market grind", "Being far from any tangible outcome", "Modest pay compared to peers who went into finance or consulting", "Bureaucratic institutional politics"],
    dos: [
      "Learn enough code to clean up messy data yourself",
      "Write clearly, because a good idea nobody understands is wasted",
      "Choose a question you really care about",
      "Get to know people outside universities too",
      "Learn one hard method really well"
    ],
    donts: [
      "Don't bend the numbers until they agree with you",
      "Don't pick a topic only because it's popular",
      "Don't look down on people who don't talk like an economist",
      "Don't work alone all the time",
      "Don't forget there are real people behind the numbers"
    ]
  },
  law: {
    reality: "It takes a law degree, then an exam or more training, so five to seven years in most countries. The first years are long days of reading contracts very carefully. Big firms pay a lot and expect a lot, including some nights and weekends. One missed line can cost a client millions. Half of US lawyers earn over $160,000 a year.",
    fitFor: "someone with obsessive attention to detail, comfort with dense text, and the patience to work in a hierarchy where the first 5 years are largely paying dues.",
    energized: ["Winning a negotiation because you spotted a comma that mattered", "The precision of well-written contract language", "Working on genuinely important corporate deals", "Being the person who read the whole thing", "Complex intellectual problems", "The trust clients place in you when it counts"],
    drained: ["Sixty-hour weeks doing document review", "Client urgency at 11 PM", "Redlines (contract edits) at 2 AM before a signing", "Partner politics", "Being blamed for opposing counsel's positions", "The slow path to independence"],
    dos: [
      "Read the whole thing, every time",
      "Never miss a date",
      "Write so clearly nobody can argue about what you meant",
      "Learn to bargain, as well as write",
      "Point out a risk before it becomes a problem"
    ],
    donts: [
      "Don't give advice on something you haven't studied",
      "Don't agree to a line you think is wrong",
      "Don't make enemies of the other side's lawyers, because you'll meet again",
      "Don't gossip, because it's a small world",
      "Don't skip the boring pages, because that's where the traps are"
    ]
  },
  journalist: {
    reality: "You find out what's true, check it and tell people before it's old news. You don't always need a special degree, but you do need things you've written or filmed. Half of US journalists earn less than $62,000 a year, there are fewer jobs than there used to be, and people will shout at you online. What you get is a reason to ask anyone anything.",
    fitFor: "someone with intense curiosity, willingness to knock on doors, and the emotional resilience to be told 'no comment' constantly.",
    energized: ["A source finally trusting you enough to talk", "A piece that shifts a public conversation", "The chase — following the thread of a story", "Working sources for months and closing it", "A byline you're proud of", "Real deadline pressure with a real audience"],
    drained: ["Constant financial insecurity", "Editors who kill your best angles", "Trolls after every published story", "Sources who stop trusting you", "Layoffs and shrinking newsrooms", "Being fact-checked into blandness"],
    dos: [
      "Check it twice before you publish",
      "Keep your word when you've promised to hide someone's name",
      "Get to know one subject better than anyone",
      "Learn to write short",
      "Call the other side before you publish"
    ],
    donts: [
      "Never make anything up, not even one quote",
      "Don't believe a story because you want it to be true",
      "Don't print what a company tells you without checking",
      "Don't betray someone who trusted you for one story",
      "Don't read every nasty comment"
    ]
  },
  director: {
    reality: "Nobody gives you a salary. You go from project to project with gaps in between, and most directors do other work for years. You don't need a degree. You need short films people can watch. On set everyone looks at you to decide, and there's never enough time or money. Half of US producers and directors earn less than $90,000 a year. A few earn millions.",
    fitFor: "someone with a specific point of view and the tenacity to survive years of rejection, cold pitches, and other people's failed projects on the way to their own.",
    energized: ["A scene coming together on set", "An actor finding the thing you couldn't articulate", "The edit turning material into meaning", "A film festival premiere with your audience", "A crew that trusts you", "Being the person who decides"],
    drained: ["Waiting years between films", "Money running out mid-shoot", "Producers changing your vision", "Bad festival cuts", "Being famous enough to be criticized publicly", "Endless meetings that lead nowhere"],
    dos: [
      "Make short films all the time, even on a phone",
      "Find a few people you trust and keep working with them",
      "Watch films with a notebook",
      "Decide, even when you're not sure",
      "Thank the whole crew"
    ],
    donts: [
      "Don't wait for someone to give you permission",
      "Don't sign a contract nobody has explained to you",
      "Don't keep a scene only because it was hard to film",
      "Don't chase prizes",
      "Don't shout at your crew"
    ]
  },
  architect: {
    reality: "It takes around seven years or more of study and training, plus exams, before you can call yourself one. Half of US architects earn over $99,000 a year, but the first years pay much less. You'll draw a lot of doors, stairs and toilets before anyone hands you a building. Rules, budgets and clients will change your drawing. If it gets built, it could still be standing after you're gone.",
    fitFor: "someone who thinks in space, has patience for years-long projects, and can hold a design vision through the practical grinding of budgets, contractors, and codes.",
    energized: ["A building coming out of the ground looking like the drawing", "A client who trusts your judgement", "Sketching in a real quiet moment", "Solving a hard site constraint elegantly", "Physical materials (wood, stone, concrete)", "Seeing your work standing in the world 20 years later"],
    drained: ["Working overnights on a competition entry that doesn't win", "Contractors who ignore your specifications", "Clients who redesign your work themselves", "Building codes and regulatory approvals", "Low pay for the years of training", "Firms where you draw toilets for 5 years before anyone lets you design"],
    dos: [
      "Sketch by hand every day",
      "Learn one drawing program really well",
      "Visit buildings and see how people use them",
      "Learn how things are really built",
      "Listen to the people who'll live in it"
    ],
    donts: [
      "Don't ignore the budget",
      "Don't work for almost nothing to win a job",
      "Don't laugh at a client's taste, because they have to live there",
      "Don't copy whatever style is winning prizes",
      "Don't skip visiting the site"
    ]
  },
  chef: {
    reality: "You can go to cooking school, or start at the bottom of a kitchen and learn. Either way the first years are long, hot and badly paid. Half of US restaurant cooks earn less than $37,000 a year, and half of head chefs earn less than $62,000. You'll work while everyone else is out having fun. Owning your own place is the dream for a lot of chefs, and it's a big risk with money.",
    fitFor: "someone with real physical stamina, extreme attention to detail on repetitive tasks, and the ability to keep going during a Saturday-night service when everything is on fire (sometimes literally).",
    energized: ["A perfect plate going out the pass (the counter between kitchen and floor)", "The choreography of a busy service running clean", "Developing a new dish that clicks", "The physical satisfaction of the work", "A guest sending compliments to the kitchen", "A crew that has your back on a hard night"],
    drained: ["Nights, weekends, holidays — always", "Sixteen-hour days on your feet", "Burns, cuts, chronic back pain", "Bad restaurant owners", "Being at the mercy of ingredient availability", "The gap between your food dreams and your budget"],
    dos: [
      "Learn to use a knife properly first",
      "Get everything ready before the rush starts",
      "Taste everything, every time",
      "Keep your space clean while you work",
      "Feed your own team well"
    ],
    donts: [
      "Don't look down on the dishwasher, because the kitchen stops without them",
      "Don't fight with the waiters. You're one team",
      "Don't skip the prep to look busy",
      "Don't stay in a kitchen where people get bullied",
      "Don't open your own place until you've learned the money side"
    ]
  },
  // No playable day for the rest yet (except fashion), so there's nothing here for a verdict to quote.
  fashion: {
    reality: "Very few designers have their name on the label. Most work for a brand, designing to a price, a season and a customer who isn't them. Getting in usually takes a fashion course, a strong portfolio and more than one internship, often badly paid. Starting pay is modest and the hours pile up before every collection. The good part is real: you see strangers walking down the street in something you drew.",
    fitFor: "someone who notices how clothes are made as well as how they look, can redo the same sleeve six times, and can take a no from a buyer without taking it to heart.",
    energized: ["Seeing a stranger wear something you designed", "A fabric finally hanging the way you pictured it", "Fittings, when the drawing becomes a real thing", "Hunting for the right cloth or color", "A whole collection clicking together", "Working with people whose hands are better than yours"],
    drained: ["Cutting details you love to hit a price", "Brutal hours before every show or deadline", "Designing for a customer who isn't you", "Seeing your idea copied within weeks", "Low pay for the first few years", "Factories sending back something you didn't draw"],
    dos: [
      "Learn to sew and cut a pattern properly, even if you never do it for a living",
      "Know what every detail costs before you fight for it",
      "Fit on real people, not only on the mannequin",
      "Keep a book of what you see people actually wearing",
    ],
    donts: [
      "Don't design only for yourself unless you're your only customer",
      "Don't fall for a fabric before you've checked you can get enough of it",
      "Don't send a drawing to a factory and hope they'll guess the rest",
      "Don't take unpaid work that never ends or never teaches you anything",
    ]
  },
  trader: {
    reality: "You sit at a desk of screens and decide what to buy, what to sell and when to admit you were wrong. Computers do most of the actual trading now, so the job is judging risk and staying calm. Days start before the market opens and run at full speed, but evenings are usually yours. Pay leans heavily on how you did that year, and a bad run can cost you the job.",
    fitFor: "someone who can lose in the morning and still think clearly by lunch, likes odds more than certainty, and doesn't need to be right every time.",
    dos: [
      "Write down why you made a trade before you find out how it went",
      "Decide how much you're willing to lose before you go in",
      "Get properly good with probability and a bit of code",
      "Admit you're wrong while it's still cheap",
    ],
    donts: [
      "Don't bet bigger to win back what you just lost",
      "Don't mistake a lucky month for skill",
      "Don't hide a loss from your desk, ever",
      "Don't trade money you need for real life",
    ]
  },
  accountant: {
    reality: "You take a degree or a school-leaver route, then a set of professional exams (CA, ACCA or CPA) while you work, usually over three to five years. Software does the adding up. What's left is judgment: does this number make sense, and what is it hiding? There's a busy season when hours climb, and calmer months after it. The qualification travels well and can lead to running a company's finances.",
    fitFor: "someone who feels better when things add up, notices the one figure that looks off, and doesn't mind being the person who asks an awkward question.",
    dos: [
      "Ask what a number means, not only whether it matches",
      "Get the exams done early, while studying is still a habit",
      "Learn to explain money to people who are scared of it",
      "Keep a record of why you signed something off",
    ],
    donts: [
      "Don't sign anything you don't understand, whoever's waiting for it",
      "Don't let a small mismatch go, because it's often the edge of a big one",
      "Don't assume the software got it right",
      "Don't leave everything for the busy season",
    ]
  },
  actuary: {
    reality: "You work out how likely things are and what they'd cost: illness, storms, car crashes, people living to 100. It takes a strong math degree and then a long run of hard exams, often five to eight years of them, studied for around a full-time job. In return you get good pay, steady hours and one of the calmest offices in finance. It's a small field, and most people won't know what you do.",
    fitFor: "someone who enjoys math for its own sake, can keep studying for years after school ends, and would choose steady over exciting.",
    dos: [
      "Learn to explain risk in one plain sentence",
      "Plan your life around exam seasons and tell people early",
      "Learn to code, because spreadsheets only go so far",
      "Check what your numbers assume before you trust them",
    ],
    donts: [
      "Don't start the exams unless you like the math itself",
      "Don't hide behind formulas when someone asks what it means",
      "Don't forget there's a person behind each number",
      "Don't take a failed exam as the end, because most people fail at least one",
    ]
  },
  strategist: {
    reality: "This is rarely a first job. Most people get here after a few years in consulting, banking or the business itself. You study the market, work out where the company should go next, and put it in front of people who may ignore it. The hours beat consulting and you get to see what happened to your idea. The hard part is that you advise, and someone else decides.",
    fitFor: "someone who likes the whole board more than one piece, can turn a mess into a clear choice, and is fine with someone else getting the credit.",
    dos: [
      "Start with the decision that has to be made, then collect the facts",
      "Spend time with the people who do the work, not only the ones who run it",
      "Say what you'd stop doing, because that's the harder half",
      "Go back later and check whether you were right",
    ],
    donts: [
      "Don't hand over 60 slides when the answer fits on one",
      "Don't fall in love with a plan nobody can carry out",
      "Don't tell the boss only what they already think",
      "Don't use big words to cover a thin idea",
    ]
  },
  vc: {
    reality: "It's a tiny field with very few starting jobs. Most people arrive after building, funding or working in startups. You meet hundreds of founders, say no to nearly all of them, and then wait seven to ten years to learn if you were right. Much of the week is meetings, reading and keeping up with people. It can pay very well, but mostly after a long time and a bit of luck.",
    fitFor: "someone who's curious about everything, likes judging people and ideas quickly, and can live without knowing if they were right for years.",
    dos: [
      "Get real experience inside a startup first",
      "Give founders a clear no quickly, with the real reason",
      "Write down why you believed in something, so you can learn from it later",
      "Be useful to people before you need anything from them",
    ],
    donts: [
      "Don't back an idea because everyone else is excited",
      "Don't pretend to understand a business you don't",
      "Don't confuse a good talker with a good company",
      "Don't expect fast feedback, because there isn't any",
    ]
  },
  growth: {
    reality: "You're the person asked why more people aren't signing up, and you find out by testing. Change one thing, count what happens, repeat. Most tests do nothing, and that's normal. There's no set degree. People want to see something you've actually grown. The work sits between marketing, product and data, mostly in startups and apps, and the targets reset every month.",
    fitFor: "someone who's curious about why people click, happy to be proved wrong by a number, and quicker to try something than to argue about it.",
    dos: [
      "Test one change at a time, so you know what worked",
      "Talk to real users as well as reading the charts",
      "Learn enough data tools to answer your own questions",
      "Keep a list of what failed, because someone will suggest it again",
    ],
    donts: [
      "Don't trick people into signing up, because they leave and they tell others",
      "Don't call a winner after one good day",
      "Don't chase a number that doesn't help the business",
      "Don't copy another company's trick without asking why it worked for them",
    ]
  },
  pr: {
    reality: "Half the job is knowing which reporter would care and why. The other half is writing it so clearly they can't say no. Many people start at an agency, looking after several clients at once for modest pay. When something goes wrong for a client, your evening goes with it. You need thick skin: most pitches get no answer, and good news you helped with rarely has your name on it.",
    fitFor: "someone who writes quickly and clearly, stays friendly under pressure, and can see how a sentence will sound to someone who wants to be angry.",
    dos: [
      "Read what a reporter writes before you pitch them",
      "Get the facts straight before anyone says anything in public",
      "Keep it short, because the first line decides",
      "Tell clients the uncomfortable thing in private, early",
    ],
    donts: [
      "Never lie to a reporter, because you only get to do it once",
      "Don't promise a client a front page",
      "Don't answer a crisis before you know what happened",
      "Don't send the same pitch to a hundred people",
    ]
  },
  smm: {
    reality: "You don't need a degree. You need proof you can make people stop scrolling, and your own account counts. The job is planning, filming, writing, replying, then reading the numbers to see what worked. Starting pay is modest and the internet never closes, so switching off takes effort. Apps change their rules without warning, and some of the comments will be horrible.",
    fitFor: "someone who spots what's about to be everywhere, can say a lot in one line, and can read a rude comment and carry on.",
    dos: [
      "Learn what one group of people cares about and make it for them",
      "Plan a week ahead, so a trend is a bonus and not a panic",
      "Look at what flopped as closely as what flew",
      "Check who the joke lands on before you post it",
    ],
    donts: [
      "Don't jump on a sad or serious story to get attention",
      "Don't argue with someone who only wants a fight",
      "Don't buy followers, because the numbers give it away",
      "Don't post from the brand's account when you think you're on your own",
    ]
  },
  dataeng: {
    reality: "You build the plumbing: data comes in messy from everywhere and has to arrive clean, on time, every day. When it works nobody notices, and when it breaks everybody does, sometimes at night. A computing degree is the usual way in, though people get there through software or self-taught projects too. Pay is close to a software engineer's, even though far fewer people have heard of the job.",
    fitFor: "someone who likes order, enjoys building things that quietly run for years, and doesn't need applause for it.",
    dos: [
      "Learn SQL, the language you ask databases questions in, because you'll use it every day",
      "Build in checks that shout when the data looks wrong",
      "Write down how it works, for the person fixing it at 3 AM",
      "Ask what the data is for before you build the pipe",
    ],
    donts: [
      "Don't build something huge for a small problem",
      "Don't fix it by hand every day when you could fix it once",
      "Don't change something other people rely on without telling them",
      "Don't treat people's private data as just more rows",
    ]
  },
  secureng: {
    reality: "You think like a burglar so the building stays safe. Many people start in IT support, networks or software and move across. Free practice sites and hacking contests teach more than most classes. The work is a lot of patient checking, writing up what you found, and convincing busy people to fix it. When something does get in, you work until it's out. The pay is good, and there aren't enough people who can do it.",
    fitFor: "someone who can't see a rule without looking for the gap, stays careful when others get bored, and can be trusted with things they shouldn't share.",
    dos: [
      "Get written permission before you test anything that isn't yours",
      "Learn how systems are built before you learn how they break",
      "Explain a risk in terms of what someone would lose",
      "Keep learning, because the attacks change every year",
    ],
    donts: [
      "Don't break into anything for fun, because it can end the career before it starts",
      "Don't blame the person who clicked the link",
      "Don't treat it as finished, because it never is",
      "Don't keep a hole you found to yourself",
    ]
  },
  datasci: {
    reality: "You're handed a messy question and messier data, and asked what's really going on. Most of the time goes on cleaning and checking, with a smaller part on the clever bit. You'd usually study statistics, computing, economics or a science, often with a master's. Then you have to explain the answer to people who don't like math, and sometimes watch them do something else. Pay is good, and nearly every kind of company needs it.",
    fitFor: "someone who distrusts an easy answer, likes digging through numbers, and can tell the story in plain words afterwards.",
    dos: [
      "Ask what decision the answer is for before you start",
      "Look at the raw data with your own eyes first",
      "Say how sure you are, every time",
      "Practice explaining it to someone who hates math",
    ],
    donts: [
      "Don't go looking for the answer your boss wants",
      "Don't use a complicated model when a simple count will do",
      "Don't confuse two things happening together with one causing the other",
      "Don't skip the cleaning, because that's where the mistakes are",
    ]
  },
  researchsci: {
    reality: "After a degree you do a PhD, which takes three to six years and pays just enough to live on. Then come short contracts at a university, or a job in a company lab, which usually pays better. Most experiments fail, and a good result can take years. You also write a lot, partly to share what you found and partly to ask for money to keep going. What you get back is knowing something first.",
    fitFor: "someone who'd rather find out than be told, can fail on a Tuesday and try again on Wednesday, and is honest when the result isn't what they hoped.",
    dos: [
      "Write everything down on the day, including what went wrong",
      "Choose the person you'll work under as carefully as the topic",
      "Learn statistics and some code, whatever your field",
      "Talk about your work to people outside it",
    ],
    donts: [
      "Don't bend the data, not even slightly",
      "Don't change two things at once",
      "Don't hang on to an idea the evidence has killed",
      "Don't measure yourself by one paper or one bad year",
    ]
  },
  indusdesign: {
    reality: "You design objects people hold: chairs, bottles, headphones, tools. You'd study it, build a portfolio of sketches and models, and spend a lot of time on how a thing is made and what it costs. Engineers, factories and budgets will all push on your drawing. Only a few of the things you design will ever be sold. When one is, you'll spot it in a stranger's kitchen.",
    fitFor: "someone who picks things up to see how they're made, thinks with a pencil, and cares as much about the hinge as the shape.",
    dos: [
      "Build rough models early, in cardboard if you have to",
      "Watch people use the thing without helping them",
      "Learn how plastic, wood and metal are really shaped",
      "Learn 3D software, because factories need more than a sketch",
    ],
    donts: [
      "Don't design something nobody can afford to make",
      "Don't hide a bad idea behind a beautiful picture",
      "Don't forget what happens when it's thrown away",
      "Don't argue taste when you could test it",
    ]
  },
  nurse: {
    reality: "It takes three to four years to qualify, and then there's work almost anywhere in the world. Shifts are often twelve hours, including nights, weekends and festivals, and you're on your feet for most of them. You're the one who notices when a patient changes. Some days are heavy in a way you'll carry home. You can specialize later in things like intensive care, children or surgery, or move into teaching and running a ward.",
    fitFor: "someone who stays kind when they're tired, notices small changes in people, and doesn't freeze when something goes wrong.",
    dos: [
      "Speak up when something feels wrong, even to someone senior",
      "Write things down as they happen, not at the end of the shift",
      "Look after your back, your feet and your sleep",
      "Talk to someone after the hard days",
    ],
    donts: [
      "Don't guess with medicine, ever",
      "Don't take a frightened patient's anger personally",
      "Don't work through every break, because tired people miss things",
      "Don't carry it all alone",
    ]
  },
  therapist: {
    reality: "It's a longer road than people expect: a psychology degree, usually a master's, then a lot of supervised hours before you can work alone. A normal day is five or six people, one after another, with your full attention on each. You don't hand out advice. You help people work it out, and it's slow. Later you can run your own practice and choose your hours. You'll need support of your own, and good therapists make sure they have it.",
    fitFor: "someone who can listen without jumping in to fix it, keeps other people's secrets, and can leave the day behind when it ends.",
    dos: [
      "Practice listening without planning your reply",
      "Get support for yourself before you think you need it",
      "Be clear about when you're available and when you're not",
      "Expect progress to be slow, and notice it anyway",
    ],
    donts: [
      "Don't try to rescue people",
      "Don't treat your own friends and family",
      "Don't share what someone told you, however small it seems",
      "Don't book so many people that you stop hearing them",
    ]
  },
  dentist: {
    reality: "Dental school takes around five years, longer in some countries, and it's hard to get into. After that the hours are regular, the pay is good and many dentists own their clinic. The work is tiny, exact and done bent over a mouth, so backs and necks suffer. Many patients are scared of you before they sit down. And if you own the place you're running a business too: staff, rent, equipment.",
    fitFor: "someone with steady hands and patience for fine work, who can calm a nervous person down and likes a day that finishes when it's meant to.",
    dos: [
      "Explain what you're about to do before you do it",
      "Look after your back and neck from the first year",
      "Learn how to run a small business",
      "Keep practicing the fiddly skills, because they fade",
    ],
    donts: [
      "Don't push a treatment someone doesn't need",
      "Don't rush a scared patient",
      "Don't skip the boring safety and cleaning steps",
      "Don't take on a big loan for a clinic before you know the job",
    ]
  },
  vet: {
    reality: "The course is about five or six years and as hard to get into as medicine. You'll see everything from a kitten to a cow in one week, and your patients can't tell you where it hurts. You also deal with owners, and with what they can afford. Pay is usually lower than a doctor's. The hardest part is ending an animal's pain when nothing else can be done, and then seeing the next one ten minutes later.",
    fitFor: "someone who loves animals and can still make hard decisions about them, doesn't mind mess, and is good with worried people.",
    dos: [
      "Spend real time around animals before you apply",
      "Be honest and gentle with owners about cost and chances",
      "Learn to handle frightened animals safely",
      "Lean on your team after the bad days",
    ],
    donts: [
      "Don't pick this only because you like pets",
      "Don't judge an owner who can't pay",
      "Don't skip the science, because it's most of the course",
      "Don't keep the sad cases to yourself",
    ]
  },
  policy: {
    reality: "You work for a government, a charity or a research group, finding out whether a rule works and what should replace it. It's mostly reading, checking numbers and writing something a busy person will finish. People usually study politics, economics or law, often with a master's. Change is slow, and good work gets ignored for reasons that have nothing to do with it. When it does land, it touches millions of people.",
    fitFor: "someone who cares how things are run, can see the other side's point, and is patient enough to push one idea for years.",
    dos: [
      "Find out who loses from your idea, and talk to them",
      "Put the answer in the first paragraph",
      "Check where a number came from before you use it",
      "Get to know the people who carry the rule out",
    ],
    donts: [
      "Don't start with the answer and look for facts to match",
      "Don't write for other experts when a minister has to read it",
      "Don't expect quick wins",
      "Don't pretend a hard choice has no downside",
    ]
  },
  diplomat: {
    reality: "You get in through a national exam or selection that thousands of people try for each year. After that you move country every two to four years, and so does your family. The early years are visas, reports and helping people who lost their passport. You speak for your country, even on days you disagree with it. It takes a long time to reach the famous rooms, but few jobs show you this much of the world.",
    fitFor: "someone who's curious about other countries, stays polite when it's hard, and can start again in a new place every few years.",
    dos: [
      "Learn a second language properly, and then a third",
      "Follow the news from more than one country's side",
      "Listen for what isn't being said",
      "Be reliable with small things, because trust is the whole job",
    ],
    donts: [
      "Don't treat it as travel with a title",
      "Don't say in public what you'd only think in private",
      "Don't assume your way of doing things is the normal one",
      "Don't rely on one exam attempt, because many people need several",
    ]
  },
  novelist: {
    reality: "You don't need a degree or anyone's permission. You need to finish a book, and most people don't. A first novel often takes years, then gets turned down many times before someone says yes. Very few novelists live on their books alone, so most have another job, at least for a long while. The days are quiet and nobody tells you how it's going. Rewriting is most of the work.",
    fitFor: "someone who writes when nobody's asking, can sit alone with it for months, and can hear what's wrong with a page they love.",
    dos: [
      "Write a little most days, and don't wait to feel like it",
      "Finish things, even bad ones",
      "Read far more than you write",
      "Find two or three readers who'll be honest",
    ],
    donts: [
      "Don't polish chapter one for a year",
      "Don't pay someone to publish you if they promise fame",
      "Don't quit the day job on the first good news",
      "Don't take a rejection as a verdict on you",
    ]
  },
  musician: {
    reality: "Most working musicians mix it up: playing live, teaching, recording for other people, writing for adverts and games. Streaming pays very little per play. You'll work when everyone else is out having fun, travel a lot, and practice on the days you don't feel like it. Being good is the starting point. Being on time, easy to work with and able to read a contract is what keeps you in work.",
    fitFor: "someone who'd play even if nobody paid them, can practice the same four bars for an hour, and doesn't mind an unpredictable month.",
    dos: [
      "Practice the part you're bad at, not the part you enjoy",
      "Play live as often as you can, however small the room",
      "Learn the money side: contracts, rights and what you're owed",
      "Have more than one way to earn from it",
    ],
    donts: [
      "Don't sign anything you haven't understood",
      "Don't wait to be discovered",
      "Don't wreck your hearing, because it doesn't come back",
      "Don't be the difficult one in the band",
    ]
  },
  actor: {
    reality: "Hearing no is the normal part of the job. You audition a lot, get very few of them, and often never find out why. Most actors have other work between roles, and even good ones have quiet years. Drama school helps, but it isn't the only way in. On a set you'll wait for hours to do two minutes. On a stage you'll do the same show for the fortieth time and it still has to feel new.",
    fitFor: "someone who comes alive when people are watching, isn't embarrassed easily, and can get turned down on Monday and walk in fresh on Tuesday.",
    dos: [
      "Take small parts and do them properly",
      "Turn up early knowing your lines",
      "Find other work that lets you say yes to auditions",
      "Keep learning things you can use: accents, movement, singing",
    ],
    donts: [
      "Never pay an agent just to take you on",
      "Don't go to an audition alone somewhere that feels wrong",
      "Don't take a no as an opinion of you",
      "Don't compare your year to someone else's lucky one",
    ]
  },
  photographer: {
    reality: "Almost everyone works for themselves. Weddings, products, news, sport, portraits: you pick a kind and get known for it. Taking the photos is maybe a third of the job. The rest is editing, finding clients, sending invoices and chasing them. Nobody asks for a degree, they ask to see your pictures. Work comes in waves, so the good months have to pay for the quiet ones.",
    fitFor: "someone who sees the picture before they lift the camera, is easy to be around, and doesn't mind running a small business.",
    dos: [
      "Shoot all the time, with whatever you've got",
      "Show your best ten pictures, not your best hundred",
      "Agree the price and what they get before you start",
      "Back everything up twice",
    ],
    donts: [
      "Don't buy expensive gear before you need it",
      "Don't work for free for people who can pay",
      "Don't photograph someone who's asked you not to",
      "Don't promise a date for the photos that you can't keep",
    ]
  },
  professor: {
    reality: "It's one of the longest roads here: a degree, a PhD, then several years of short contracts, often in different cities. Permanent jobs are rare and lots of good people go for each one. Once you're in, the week splits between teaching, research, asking for funding and more meetings than you'd like. The reward is rare: you choose the questions you spend your life on, and you're around people who love the same things.",
    fitFor: "someone who could talk about one subject for years, enjoys explaining it, and can wait a long time for the good part.",
    dos: [
      "Teach whenever you get the chance, because it shows you what you don't know",
      "Choose a question you'll still like in five years",
      "Write a little every day",
      "Keep a second option open while you're looking for a permanent job",
    ],
    donts: [
      "Don't start a PhD because you can't think what else to do",
      "Don't treat students as the thing that gets in the way",
      "Don't work alone for so long that nobody can check you",
      "Don't move for a job without asking what comes after it",
    ]
  },
  coach: {
    reality: "You'll start with kids or a local team, often part-time and sometimes unpaid, while you earn your coaching badges. Work happens when athletes are free, so evenings and weekends go. There aren't many jobs at the top, and coaches there lose them when the team loses. Most of it isn't shouting from the side. It's planning sessions, knowing each person and choosing the right thing to say at half-time.",
    fitFor: "someone who gets more out of another person's win than their own, can be firm without being cruel, and loves the sport enough to do the boring parts.",
    dos: [
      "Plan every session, even for eight-year-olds",
      "Get to know what each player needs to hear",
      "Learn first aid and the basics of training safely",
      "Watch better coaches and write down what they do",
    ],
    donts: [
      "Don't only coach the best ones",
      "Don't let anyone play through a head injury",
      "Don't copy a famous coach's temper",
      "Don't measure a season only by the table",
    ]
  },
  carpenter: {
    reality: "You learn on the job, usually through an apprenticeship of three or four years, and you're paid while you do it. Mornings start early. There's lifting, dust and working outside in bad weather, and a cut that's two millimeters out will show. Good carpenters are rarely short of work, and many go on to run their own business. You can drive past something twenty years later and say you built it.",
    fitFor: "someone who likes seeing what they did by the end of the day, measures twice without being told, and would rather be on their feet than at a desk.",
    dos: [
      "Measure twice and cut once, every time",
      "Buy fewer tools and better ones",
      "Look after your back, knees, eyes and ears from day one",
      "Learn to price a job, not only to do it",
    ],
    donts: [
      "Don't skip the guard or the glasses because it's one quick cut",
      "Don't hide a mistake behind the paint",
      "Don't quote a price before you've seen the job",
      "Don't rush the last ten percent, because that's what people look at",
    ]
  },
  mechanic: {
    reality: "You train through an apprenticeship or a technical course, usually two to four years. Modern vehicles are half computer, so you'll use a laptop as often as a wrench. The real skill is working out what's wrong when three things could be. It's physical, greasy and often against the clock. Electric vehicles are changing the job, and people who learn them early will be wanted. You can end up specializing, racing, or owning the garage.",
    fitFor: "someone who hears a strange noise and has to know what it is, doesn't mind getting dirty, and likes a problem that ends with something working.",
    dos: [
      "Find the cause before you replace the part",
      "Learn the electrics, because that's where the job is going",
      "Explain the problem to customers without making them feel stupid",
      "Put your tools back, every time",
    ],
    donts: [
      "Don't get under anything held up only by a jack",
      "Don't sell someone a repair they don't need",
      "Don't guess when you could test",
      "Don't skip the last check before you hand back the keys",
    ]
  }
};

const GENERIC_INSIGHTS_BY_GROUP = {
  "Business & Money": {
    reality: (label) => `As a ${label}, expect long hours, high stakes, and rooms full of people who talk fast. Pay ranges wildly but the top of this field pays extremely well. Path is competitive and mostly about who trusts you with more responsibility over time.`,
    fitFor: (label) => `someone who's competitive, comfortable with pressure, reads people well, and can grind through crunch periods without losing composure.`,
    energized: ["Making high-stakes decisions", "Recognition when you win", "The pace of change", "Fast learning by osmosis", "Being trusted with more scope"],
    drained: ["Politics and hierarchy", "Long hours during crunch", "Owning results even when the team dropped the ball", "Cancelled plans", "Zero control over your evenings"],
    dos: [
      "Be aggressively responsive to seniors — visibility is currency here",
      "Track every deliverable, every commitment — nothing slips silently",
      "Learn to structure ambiguous problems on a blank page",
      "Build strong relationships with your peer class — they'll be your network for 20 years",
      "Deliver early when you can — creates optionality when things go wrong"
    ],
    donts: [
      "Never say 'that's not my job' — everything is your job in this field",
      "Don't hide mistakes — they surface, and hiding is what ends careers",
      "Don't burn bridges when you leave — the industry is small",
      "Don't overpromise on turnarounds",
      "Don't measure your worth in bonus size alone — the field is designed to keep you chasing"
    ]
  },
  "Tech & Science": {
    reality: (label) => `As a ${label}, most days are quiet, focused, and behind a screen (or a lab bench). Progress is slow but real. Skills compound fast in this field, and the best in it pair deep technical depth with the ability to explain complex ideas simply.`,
    fitFor: (label) => `someone who can hold a hard problem in their head for hours, is comfortable being wrong on the way to being right, and prefers making things over selling things.`,
    energized: ["The moment something works", "Deep-focus stretches", "Learning constantly", "Elegant solutions clicking into place", "Working with sharp technical peers"],
    drained: ["Interruption-heavy days", "Debugging messy legacy work", "Explaining the same technical concept to non-technical people repeatedly", "Meetings that could have been messages", "Rewriting work because a stakeholder changed their mind"],
    dos: [
      "Read more than you write — most of the work is understanding what already exists",
      "Communicate proactively — an update every few days beats a surprise",
      "Learn one thing deeply per quarter, not five shallowly",
      "Own your work publicly — 'I broke it, I'll fix it' builds trust",
      "Document what you learn — you'll re-derive it otherwise"
    ],
    donts: [
      "Don't over-engineer — the simplest solution that works is usually right",
      "Don't work on obviously the wrong thing — flag it, then execute or fix scope",
      "Don't skip fundamentals — the field will keep shifting on top of them",
      "Don't measure yourself in output volume — measure yourself in problems solved",
      "Don't burn out chasing perfection — the shipped version teaches you more"
    ]
  },
  "People & Impact": {
    reality: (label) => `As a ${label}, your work is deeply human. You'll rarely be rich from this, but you'll have days that mean something. Emotional labor is the biggest hidden cost — plan for it, protect your evenings, and build the recovery habits early.`,
    fitFor: (label) => `someone who genuinely cares about other people's outcomes, can hold hard emotions without collapsing, and measures success in changed lives rather than currency.`,
    energized: ["Direct, visible impact on someone", "Trust from the people you help", "Work with obvious meaning", "Long-term relationships that build over years", "Being genuinely remembered by someone you helped"],
    drained: ["Emotional exhaustion", "Bureaucracy blocking the actual work", "Low pay relative to effort", "The one person you couldn't reach", "Being expected to be everything with no institutional support"],
    dos: [
      "Set boundaries early — this field will happily consume all of you",
      "Save the 'thank you' messages — you'll need them in dark weeks",
      "Learn to say the difficult thing kindly",
      "Build a support system of peers who understand the work",
      "Protect one weekly practice that isn't about anyone else — sanity depends on it"
    ],
    donts: [
      "Don't fake certainty when you don't have it — the people you serve trust honesty more",
      "Don't take other people's frustration personally when it's really about their situation",
      "Don't skip your own recovery — the burnout is real, quiet, and gradual",
      "Don't measure your worth by the person who's still struggling",
      "Don't stay silent when systems around you are hurting the people you're meant to help"
    ]
  },
  "Creative": {
    reality: (label) => `As a ${label}, income is unpredictable and taste is your currency. You'll be rejected constantly. The top of this field is famous and well-paid; the middle is comfortable; the bottom is hard. Craft compounds over decades and isn't easy to shortcut.`,
    fitFor: (label) => `someone with strong taste, willingness to be publicly judged, and enough discipline to make things even when nobody's asking them to.`,
    energized: ["Making something that didn't exist before", "A real audience reacting to your work", "Autonomy over what you spend your day on", "The specific joy of taste applied", "A collaborator who elevates your work"],
    drained: ["Client feedback that ignores craft", "Financial uncertainty between projects", "The gap between your vision and your current skill", "Being publicly critiqued", "Working on projects that die in production"],
    dos: [
      "Ship real work into your portfolio — concepts don't build a reputation",
      "Consume the best of your medium daily — inputs shape outputs",
      "Take critique seriously without taking it personally",
      "Build a body of work over decades, not a single hit",
      "Save money aggressively when work is coming in — feast/famine is the rhythm"
    ],
    donts: [
      "Don't gold-plate work that will get killed — pace effort to project confidence",
      "Don't chase Dribbble/Instagram aesthetics that don't serve the actual project",
      "Don't take a low-paying gig from a client who doesn't respect the craft — it teaches you the wrong lessons",
      "Don't compare your day-to-day to another creative's greatest hits",
      "Don't skip the boring craft skills — that's where good creatives distinguish themselves"
    ]
  }
};

function loadScript(career) {
  if (SIM_SCRIPTS[career.id]) return SIM_SCRIPTS[career.id];
  const groupTpl = GENERIC_BY_GROUP[career.group] || GENERIC_BY_GROUP["Business & Money"];
  return {
    intro: groupTpl.intro(career.label),
    scenes: groupTpl.scenes,
  };
}

function buildLocalReport() {
  const dims = scoreDimensions(), answers = state.quizAnswers;
  const days = state.completedSims || [], hidden = state.dismissedCareers || [];
  // Everything they haven't hidden, best fit first. Days they've lived nudge
  // their own career, and a career they hid pulls its close cousins down.
  const ranked = matchCareers(answers, { days: days.filter(scoreIsNew), hidden }) // days scored the old way wait until they're lived again
    .filter(c => !hidden.includes(c.id))
    .map(c => ({ ...CAREERS.find(x => x.id === c.id), fit: c.fit }));
  const best = matchBest(ranked), reasons = {};

  // The other end of the list, one per field so it's three different warnings.
  // A day that went well is a reason not to call a career a bad idea.
  const wentWell = new Set(days.filter(d => d.verdict.score >= (scoreIsNew(d) ? 40 : 62)).map(d => d.career));
  const avoid = [], usedNot = {};
  for (const c of ranked.slice(best.length).reverse()) {
    if (avoid.length === 3) break;
    if (wentWell.has(c.label) || avoid.some(a => a.subgroup === c.subgroup)) continue;
    const why = matchWhyNot(c.id, answers, usedNot);
    if (why) avoid.push({ career: c.label, why, group: c.group, subgroup: c.subgroup });
  }

  const enrichedTop = best.map(c => {
    const ins = CAREER_INSIGHTS[c.id] || (() => {
      const g = GENERIC_INSIGHTS_BY_GROUP[c.group] || GENERIC_INSIGHTS_BY_GROUP["Business & Money"];
      return { reality: g.reality(c.label), fitFor: g.fitFor(c.label), dos: g.dos, donts: g.donts };
    })();
    return {
      id: c.id,
      career: c.label,
      group: c.group,
      subgroup: c.subgroup || c.group,
      fit: c.fit,
      why: matchWhy(c.id, answers, reasons),
      reality: ins.reality,
      fitFor: ins.fitFor,
      dos: (ins.dos || []).slice(0, 4),
      donts: (ins.donts || []).slice(0, 4),
    };
  });

  const patterns = buildPatterns(dims);
  const contrasts = buildContrasts(dims);
  const quizBreakdown = buildQuizBreakdown(dims);
  const simInsights = state.completedSims.length ? buildSimInsights(state.completedSims) : null;

  return {
    schemaVersion: REPORT_SCHEMA_VERSION,
    generatedAt: new Date().toISOString(),
    headline: generateHeadline(dims),
    profile: generateProfile(dims),
    compass: buildCompass(dims),
    quizBreakdown,
    patterns,
    contrasts,
    topFields: getTopFields(ranked),
    topCareers: enrichedTop,
    dismissedCareers: hidden.map(id => {
      const c = CAREERS.find(x => x.id === id);
      return c ? { id: c.id, career: c.label, subgroup: c.subgroup || c.group } : null;
    }).filter(Boolean),
    avoid,
    superpowers: getSuperpowers(dims),
    watchouts: getWatchouts(dims),
    sixMonthPlan: generatePlan(ranked, dims),
    simInsights,
  };
}

// What they told us, one assessment at a time.
function buildQuizBreakdown(dims) {
  const takeTop = (obj, n = 3, threshold = 40) => Object.entries(obj)
    .filter(([_, v]) => v >= threshold)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n);

  const bands = (score) => {
    if (score >= 75) return "very strong";
    if (score >= 60) return "strong";
    if (score >= 45) return "moderate";
    if (score >= 30) return "mild";
    return "weak";
  };

  const sections = [];

  // Interests
  const topInterests = takeTop(dims.interests, 3, 35);
  if (topInterests.length) {
    sections.push({
      key: "interests",
      title: "What interests you",
      lead: `What you like most is ${DIM_LABELS.interests[topInterests[0][0]]}.`,
      bars: topInterests.map(([k, v]) => ({ label: cap(DIM_LABELS.interests[k]), score: v, band: bands(v) })),
      takeaway: interestTakeaway(topInterests.filter(([, v]) => v >= SAID_YES)),
    });
  }

  // Strengths
  const topStrengths = takeTop(dims.strengths, 4, 40);
  if (topStrengths.length) {
    sections.push({
      key: "strengths",
      title: "What you're good at",
      lead: `You're best at ${DIM_LABELS.strengths[topStrengths[0][0]]}${topStrengths[1] ? ` and ${DIM_LABELS.strengths[topStrengths[1][0]]}` : ""}.`,
      bars: topStrengths.map(([k, v]) => ({ label: cap(DIM_LABELS.strengths[k]), score: v, band: bands(v) })),
      takeaway: strengthTakeaway(topStrengths.filter(([, v]) => v >= SAID_YES)),
    });
  }

  // Struggles start at 55, so a plain "Sometimes" (50) doesn't count as one.
  const topWeak = takeTop(dims.weaknesses, 3, 55);
  if (topWeak.length) {
    sections.push({
      key: "weaknesses",
      title: "What gets in your way",
      lead: `What trips you up most is ${DIM_LABELS.weaknesses[topWeak[0][0]]}.`,
      bars: topWeak.map(([k, v]) => ({ label: cap(DIM_LABELS.weaknesses[k]), score: v, band: bands(v) })),
      takeaway: weaknessTakeaway(topWeak),
    });
  } else {
    sections.push({
      key: "weaknesses",
      title: "What gets in your way",
      lead: "Nothing you told us looks like a real problem. Either you're steady, or you were being kind to yourself.",
      bars: [],
      takeaway: "There's nothing to plan around for now. Answer these again in a year and see if that's changed.",
    });
  }

  // Values
  const topValues = takeTop(dims.values, 3, 45);
  if (topValues.length) {
    sections.push({
      key: "values",
      title: "What you want from work",
      lead: `${cap(DIM_LABELS.values[topValues[0][0]])} matters most to you.`,
      bars: topValues.map(([k, v]) => ({ label: cap(DIM_LABELS.values[k]), score: v, band: bands(v) })),
      takeaway: valuesTakeaway(topValues.filter(([, v]) => v >= SAID_YES)),
    });
  }

  // Work style is either/or, so it shows what they picked, in the words they picked.
  const wsPicks = Object.keys(dims.workstyle).filter(k => dims.workstyle[k]);
  if (wsPicks.length) {
    sections.push({
      key: "workstyle",
      title: "How you work best",
      lead: "How you'd rather work.",
      picks: WORKSTYLE_QUIZ.items.flatMap(it => it.opts.filter(o => dims.workstyle[o.tag]).map(o => o.label)),
      takeaway: workstyleTakeaway(wsPicks),
    });
  }

  return sections;
}

function interestTakeaway(top) {
  if (!top.length) return "Nothing here is a strong yes yet. Try a few things that are nothing like each other, and notice which ones you'd do again.";
  const set = new Set(top.map(([k]) => k));
  if (set.has("analytical") && set.has("investigative"))
    return "You want to understand how things really work. Research, engineering and medicine need that every day.";
  if (set.has("creative") && set.has("entrepreneurial"))
    return "You like making things, and you like getting them out into the world. That's useful in design, film, fashion, or something of your own.";
  if (set.has("social") && set.has("creative"))
    return "You like people, and you like making things up. Marketing, journalism, teaching and film use both.";
  if (set.has("practical") && set.has("analytical"))
    return "You like building things and knowing why they work. Engineering and architecture use both.";
  return INTEREST_TAKEAWAY[top[0][0]];
}
const INTEREST_TAKEAWAY = {
  analytical: "You like problems that have a real answer. Work where you can check whether you were right will feel better than work that runs on opinion.",
  creative: "You'd rather make something up than be handed it. Look for work where the idea is the job, not something you fit in around it.",
  social: "People give you energy instead of taking it. Pick work where they're most of the day, not a break from it.",
  practical: "You'd rather make it than talk about it. A day that ends with something finished in front of you will beat a day of meetings.",
  entrepreneurial: "You like starting things. That's useful if you run something of your own, and just as useful inside someone else's company.",
  investigative: "You don't stop at the first answer. Look for work where digging is the job, because in most jobs it only slows you down.",
  justice_systems: "You care how things are run and who gets to decide. Law, policy, journalism and public service are where that gets used.",
  tech: "You'd rather get a machine to do it than do it twice. Almost every job needs someone like that now, so you can mix this with whatever else you love.",
  markets: "You notice what sells and who's making the money. That's useful in finance, and just as useful in running something of your own.",
  care: "You look after whoever's in front of you, and you notice who needs it. Health, teaching and animal work use that every day.",
  words: "You care how things are put. Law, journalism, teaching and policy all need someone who'll reword a thing until it's right.",
  nature: "You like living things and open air. Think about where a job happens as well as what it is.",
  senses: "You notice how things look, sound, taste and feel. Design, fashion, food and photography are built on that.",
  adventure: "You want movement, new places and a bit of risk. Check how much of a job happens in the same chair before you fall for the title.",
  big_ideas: "You like questions that don't come with an answer. Research and science pay people to stay with those, if you can wait.",
  improve: "You can't leave a clumsy thing alone. Engineering, design and making apps are mostly about fixing that.",
  stage: "You like being watched. Acting, teaching, and any job where you talk to a room need someone who enjoys that.",
};

function strengthTakeaway(top) {
  if (!top.length) return "Nothing here is a strong yes yet. You might be modest, so ask someone who knows you well what they'd pick.";
  const set = new Set(top.map(([k]) => k));
  if (set.has("focus") && set.has("logic"))
    return "You can stay with a hard problem and think it through. Engineering, research, programming and medicine all need that.";
  if (set.has("creativity") && set.has("writing"))
    return "You have ideas, and you can put them into words. Books, journalism, film and marketing use both.";
  if (set.has("empathy") && set.has("speaking"))
    return "You notice how people feel, and you can talk to them. Teaching, therapy and coaching use both.";
  if (set.has("leadership") && set.has("speaking"))
    return "You're comfortable being out in front. Look for work where you get to lead people early on.";
  if (set.has("hands") && set.has("spatial"))
    return "You can picture a thing and then make it. Building, engineering, dentistry and design all use that.";
  if (set.has("calm") && set.has("empathy"))
    return "You stay steady and you notice how people are doing. That pair is the heart of medicine, nursing and teaching.";
  if (set.has("calm"))
    return "You don't rattle easily. Work where things go wrong quickly, like medicine, flying, kitchens and newsrooms, needs exactly that.";
  return "These are the things you're surest about. The more a job uses them every day, the easier it will feel.";
}

function weaknessTakeaway(top) {
  const set = new Set(top.map(([k]) => k));
  if (set.has("procrastination") && set.has("perfectionism"))
    return "You put things off, and you want them perfect. Those two feed each other. Short deadlines set by someone else will help you more than one big project on your own.";
  if (set.has("social_drain"))
    return "A lot of people in one day wears you out. That's fine, but look for work with some quiet hours in it.";
  if (set.has("boredom"))
    return "You lose interest once something stops being new. Look for work where the days are different, like journalism, medicine or film.";
  if (set.has("conflict_avoid"))
    return "You keep quiet when saying something might upset someone. Speaking up gets easier with practice, so start with small things.";
  return "Nobody's good at everything. Knowing this now helps you pick work where it won't matter much.";
}

function valuesTakeaway(top) {
  if (!top.length) return "Nothing here is a must for you yet. That leaves you free to try very different jobs.";
  const set = new Set(top.map(([k]) => k));
  if (set.has("money") && set.has("balance"))
    return "You want to earn a lot and still have time for your own life. It's possible, but the best-paid jobs often start with long hours, so ask about them.";
  if (set.has("freedom") && set.has("stability"))
    return "You want to be your own boss and also feel safe. Doctors, lawyers and accountants can get both, once they have some experience.";
  if (set.has("impact") && set.has("money"))
    return "You want to help and earn a lot. Medicine, dentistry, or a company that solves a real problem can do both.";
  if (set.has("creativity_val") && set.has("prestige"))
    return "You want to make things that are yours, somewhere people have heard of. In big places your ideas can get changed a lot, so ask how much say you'd have.";
  if (top[0][0] === "impact")
    return "Helping matters a lot to you. A job that only pays well won't feel like enough.";
  if (top[0][0] === "money")
    return "You want to earn a lot, and it's good to be honest about that. The jobs that pay most usually ask for long hours or years of study, so check which.";
  return "Check this list before you say yes to a job. Work that goes against it wears you down, even when you're good at it.";
}

function workstyleTakeaway(picks) {
  const say = {
    solo: "You work best alone, so look for a job with quiet hours.",
    team: "You work best with other people around.",
    structured: "You like a clear plan, so a brand new company might feel like chaos.",
    flexible: "You like working it out as you go, so strict rules all day would annoy you.",
    bigpicture: "You care more about the whole idea than the small details.",
    detail: "You care about getting the details right.",
  };
  return picks.map(k => say[k]).filter(Boolean).join(" ") || "Look for a place that works the way you do. It matters as much as the job itself.";
}

// Two things they said that belong together. Only the four strongest pairs show,
// so nobody gets a page of these.
//
// How they feel about risk decides which kind of starting out gets suggested:
// someone who likes things steady shouldn't be sent to a risky new company.
function builderContext(dims) {
  const v = dims.values || {}, ws = dims.workstyle || {}, count = (...picks) => picks.filter(p => ws[p]).length;
  const steady = count("safe", "structured", "careful"), daring = count("risk", "flexible", "fast");
  if (!ws.risk && (steady >= 2 || (steady && (v.stability || 0) >= 60))) return "structured";
  if (ws.risk && daring >= 2) return "risk";
  return "neutral";
}

function buildPatterns(dims) {
  const s = dims.strengths || {}, w = dims.weaknesses || {}, v = dims.values || {}, i = dims.interests || {};
  const risk = builderContext(dims), found = [];
  // Both have to be there. How strong the weaker one is decides the order.
  const pair = ([a, needA], [b, needB], title, detail) => {
    if ((a || 0) >= needA && (b || 0) >= needB) found.push({ rank: Math.min(a, b) + (a + b) / 20, title, detail });
  };

  // Two strengths
  pair([s.speaking, 60], [s.leadership, 60], "You're good in front of people",
    "You can talk to a room, and you can get a group to finish something. Teaching, law, marketing and starting a company all use that.");
  pair([s.focus, 65], [s.logic, 60], "You can stay with a hard problem",
    "You can sit with one hard thing for hours and think it through. Engineering, research and programming are full of days like that.");
  pair([s.creativity, 65], [s.focus, 55], "You have ideas, and you finish them",
    "You come up with things, and you stay with them until they're done. Design, writing, film and games need both.");
  pair([s.writing, 60], [s.logic, 60], "You think clearly on paper",
    "You can work something out and write it down so it makes sense. Law, journalism and research are built on that.");
  pair([s.empathy, 60], [s.speaking, 55], "You notice people, and you can talk to them",
    "You can tell how someone feels, and you don't freeze when it's time to speak. That's a big part of teaching, nursing and therapy.");
  pair([s.empathy, 60], [s.writing, 55], "You notice people, and you can write it down",
    "You pick up on small things about people, and you can put them into words. Novelists, journalists and therapists do a lot of that.");
  pair([s.leadership, 60], [i.entrepreneurial, 60], "You like starting things and leading them",
    risk === "risk" ? "You like taking charge, and you're okay with risk. Starting something of your own early could suit you."
      : risk === "structured" ? "You like taking charge, but you also like things steady. A small business that grows slowly, or a team inside a bigger company, would suit you better than a risky new one."
      : "You like taking charge. That could mean your own company, a small shop, or leading a team in a bigger place.");

  // What they like, and what they're good at
  pair([s.hands, 60], [i.practical, 55], "You like making real things",
    "You want to end the day with something you can touch. Engineering, building, cooking and dentistry all give you that.");
  pair([i.analytical, 60], [s.logic, 65], "You like problems, and you're good at them",
    "You enjoy working things out, and you're good at it. Data, engineering and finance use that every day.");
  pair([i.investigative, 60], [s.focus, 60], "You're curious, and you're patient",
    "You like getting to the bottom of things, and you can stay with the question. Research, medicine and journalism need both.");

  // What gets in the way, and what they want
  pair([w.procrastination, 60], [w.perfectionism, 60], "You put things off, and you want them perfect",
    "You leave things late, and you don't like handing in work that isn't finished. Lots of small steps will be easier on you than one big one.");
  pair([w.social_drain, 60], [v.balance, 60], "You need time to recharge",
    "People wear you out, and your evenings matter to you. Look for work with quiet hours, and be careful with jobs that are all customers.");
  pair([w.boredom, 60], [v.stability, 60], "You get bored, but you want steady pay",
    "Look for steady work where the days are different, like nursing, medicine or teaching.");
  pair([v.money, 60], [v.impact, 60], "You want to earn a lot, and to help",
    "Fewer jobs do both, but they exist: doctor, dentist, or a company that solves a real problem.");
  pair([v.freedom, 65], [s.focus, 55], "You like working on your own terms",
    risk === "structured" ? "You want freedom, and you can focus without someone watching. Since you also like things steady, look for a secure job where you decide how to do your work."
      : "You want freedom, and you can focus without someone watching. That helps a lot if you ever work for yourself.");
  pair([v.stability, 60], [v.growth, 60], "You want to keep learning, and feel safe",
    "Medicine, law, teaching and engineering are steady, and there's always more to learn.");
  pair([v.creativity_val, 60], [v.freedom, 60], "You want to make your own things, your own way",
    risk === "structured" ? "Since you also like things steady, start with a paid creative job where you have a say. Working for yourself can come later."
      : "Working for yourself might suit you one day. Learning in someone else's studio or team first makes that easier.");
  pair([v.growth, 60], [v.prestige, 60], "You want to keep learning, somewhere people have heard of",
    "Big hospitals, universities and well-known companies can give you both. They're harder to get into, so it helps to start early.");

  return found.sort((a, b) => b.rank - a.rank).slice(0, 4).map(({ title, detail }) => ({ title, detail }));
}

// Two things they want that don't sit easily together. The three strongest show.
function buildContrasts(dims) {
  const v = dims.values || {}, w = dims.weaknesses || {}, s = dims.strengths || {}, i = dims.interests || {};
  const found = [];
  const pull = ([a, needA], [b, needB], text) => {
    if ((a || 0) >= needA && (b || 0) >= needB) found.push({ rank: Math.min(a, b), text });
  };

  pull([v.money, 60], [v.balance, 60], "You want to earn a lot, and you want time for yourself. The best-paid jobs often start with long weeks, so ask about hours as well as pay.");
  pull([v.money, 60], [v.stability, 60], "You want to earn a lot, and you want pay you can count on. The very biggest pay usually comes with risk. Medicine, engineering and accounting are steadier ways to earn well.");
  pull([v.freedom, 60], [v.stability, 60], "You want to be your own boss, and you want steady pay. Those two pull against each other at the start. It gets easier once you have some experience.");
  pull([s.creativity, 60], [v.prestige, 60], "You're full of ideas, and you want to work somewhere people have heard of. Big places often have more rules about how things get done, so check how much say you'd have.");
  if ((v.money || 0) >= 60) pull([v.impact, 60], [w.social_drain, 55], "You want to help and earn a lot, but people wear you out. Look at work that helps from a distance, like research, engineering or writing.");
  pull([v.creativity_val, 60], [v.stability, 60], "You want to make things that are yours, and you want steady pay. A paid creative job, like designing apps or games, is steadier than working for yourself.");
  pull([v.impact, 60], [v.prestige, 60], "You want to help, and you want a big name on the door. When you have to choose, work out which one matters more to you.");
  pull([s.leadership, 60], [w.conflict_avoid, 55], "You're good at leading, but you avoid hard conversations. Leading means having some of them, so practice with small ones.");
  pull([i.entrepreneurial, 60], [v.stability, 60], "You like starting things, but you want steady pay. You could start something small on the side while you have a regular job.");
  pull([v.growth, 65], [v.balance, 65], "You want to keep learning fast, and you want your evenings. That depends more on where you work than on the job title, so ask about hours.");

  return found.sort((a, b) => b.rank - a.rank).slice(0, 3).map(x => x.text);
}

function buildSimInsights(sims) {
  // Days from before the scoring changed can't be compared with the new ones, so they wait until they're lived again.
  const days = sims.filter(scoreIsNew), total = days.length;
  const byScore = days.slice().sort((a, b) => b.verdict.score - a.verdict.score), best = byScore[0], worst = byScore[total - 1];
  const avg = total ? Math.round(days.reduce((sum, d) => sum + d.verdict.score, 0) / total) : null;
  let read;
  if (!total)
    read = "We've changed how days are scored, so the ones you've lived don't count here yet. Live one again and it will.";
  else if (total === 1)
    read = `${sims.length > 1 ? "One of your days has its new score so far" : "You've lived one day so far"}. ${best.career} came out at ${best.verdict.score}. Try one that's nothing like it, so you have something to compare.`;
  else if (best.verdict.score - worst.verdict.score >= 25)
    read = `Your days came out very differently (${best.career} at ${best.verdict.score}, ${worst.career} at ${worst.verdict.score}). That gap is useful. It says more about you than either score does.`;
  else if (avg >= 60)
    read = `Your days have come out well so far (${avg} on average). Now try one you're pretty sure you'd hate. The difference will tell you a lot.`;
  else if (avg < 40)
    read = `Your days have come out low so far (${avg} on average). You may not have tried the right ones yet. Pick your next one from your best matches.`;
  else
    read = `Your ${total} days came out near the middle (${avg} on average). Try something that's nothing like them, so you can feel the difference.`;

  // Each day next to what their answers said about the same career. A day only
  // nudges the ranking, so the notes say "a little" and mean it.
  const ranked = matchCareers(state.quizAnswers);
  const matches = new Set(matchBest(ranked).filter(c => c.fit >= MATCH_SHOW).map(c => c.id));
  const comparisons = sims.map(s => {
    const id = CAREERS.find(x => x.label === s.career)?.id;
    const quizFit = ranked.find(r => r.id === id)?.fit ?? null;
    const simScore = s.verdict.score, went = simScore >= 60 ? "well" : simScore < 40 ? "badly" : "";
    let verdict;
    if (!scoreIsNew(s)) verdict = "old-score";
    else if (quizFit === null) verdict = "no-quiz-fit";
    else if (matches.has(id) && went) verdict = went === "well" ? "aligned-strong" : "quiz-loved-day-didnt";
    else if (quizFit < MATCH_FAINT && went) verdict = went === "well" ? "quiz-underdog-day-clicked" : "aligned-weak";
    else verdict = "aligned-middle";
    // For the ones in between, say which side it leans to.
    const leans = went === "well" ? (quizFit >= MATCH_LOOK ? "Both lean towards it, so take a closer look." : "The day fit you better than your answers expected, so give it another look.")
      : went === "badly" ? "The day fit you less than your answers expected, so look at other jobs first."
      : matches.has(id) ? "Your answers like it more than the day did, so find out more before you decide."
      : "That isn't a clear yes or a clear no.";
    const noteMap = {
      "quiz-loved-day-didnt": `Your answers put ${s.career} among your best matches (${quizFit}), but your picks on the day didn't fit it (${simScore}). It looked right on paper, but the day said otherwise, so we've moved it down a little.`,
      "quiz-underdog-day-clicked": `Your answers didn't point to ${s.career} (${quizFit}), but your picks on the day fit it well (${simScore}). Something in the work suited you that the questions didn't catch, so we've moved it up a little.`,
      "aligned-strong": `Your answers put ${s.career} among your best matches (${quizFit}), and your picks on the day fit it too (${simScore}). Two separate signs pointing the same way.`,
      "aligned-weak": `Your answers didn't point to ${s.career} (${quizFit}), and your picks on the day didn't fit it either (${simScore}). It's fair to leave this one behind.`,
      "aligned-middle": `Your answers gave ${s.career} ${quizFit}, and the day came out at ${simScore}. ${leans}`,
      "no-quiz-fit": `You lived a day as ${s.career} and scored ${simScore}. Your answers can't say anything about this one yet, so go by how the day felt.`,
      "old-score": `This one was scored the old way (${simScore}), so it doesn't count here yet. Live it again and it will.`,
    };
    return { career: s.career, quizFit, simScore, verdict, note: noteMap[verdict] };
  });

  return { count: total, average: avg, best: best?.career, worst: worst?.career, read, comparisons };
}

// ============================================================
// LLM PROMPTS
// ============================================================
const SIM_SYSTEM = `You simulate one work day in a career, for a 15-16 year old student who has never had a real job. Write in second person, present tense ("You're at your desk when…").

LANGUAGE RULES:
- Use simple, everyday words. Say "use" not "leverage", "keep trying" not "iterate", "person who cares" not "stakeholder".
- If you must use a technical term or acronym, explain it right away in parentheses. Example: "The MD (the senior boss) wants a DCF (a spreadsheet showing what the company is worth) by 6pm."
- Never assume the student knows job jargon — explain everything, every time.

WHAT TO SHOW:
- The real feel of the job: boring parts, pressure, office politics, small wins.
- Each turn: a clock time, a short 2-3 sentence scene, then 3 real choices with no obvious right answer.
- Remember earlier choices — bad calls should cause problems later in the day.
- The day has 11-12 decisions total, morning to evening, then it ends.

Reply with ONLY raw JSON, no markdown:
{"time":"9:15 AM","scene":"...","choices":["...","...","..."],"stat":{"label":"short status e.g. 'Boss is waiting'","tone":"neutral|good|bad"},"done":false}
After 11-12 decisions, set done:true, choices:[], and make scene the last beat of the day.`;

const VERDICT_SYSTEM = `You are a blunt, insightful career coach analyzing how a Grade 10 student behaved during a simulated day at a specific career. Based on their profile, quiz results, and every choice they made, produce a fit report. Be honest — if it's a bad fit, say so and why. No flattery, but be encouraging about what DID work.

Use simple, warm language. Avoid jargon.

Respond ONLY with raw JSON:
{"score":72,"headline":"one punchy sentence verdict","energized":["...","..."],"drained":["...","..."],"reality":"2-3 sentences of blunt reality about this career they should know (hours, real path, what actually gets people ahead)","fitFor":"one sentence describing the kind of person this job IS right for"}`;

const COMPARE_SYSTEM = `You are a career coach. The student has simulated multiple careers AND completed personality/interest/values quizzes. Compare all their data and tell them which career actually fits them best.

Respond ONLY with raw JSON:
{"winner":"career name","ranking":[{"career":"...","score":72,"oneLiner":"..."}],"reasoning":"3-4 sentences on why the winner fits, referencing specific behavior AND quiz results","nextStep":"one concrete thing to do in the next 6 months to test this in real life"}`;

const REPORT_SYSTEM = `You are a career coach writing a comprehensive Career Compass Report for a Grade 10 student. You have their full profile: interests, strengths, weaknesses, values, work style, and any career simulations they've completed.

Write in warm, direct, jargon-free language a 15-year-old will understand. Be specific and actionable.

Respond ONLY with raw JSON:
{
  "headline": "one-sentence summary of who this student is (as a future worker)",
  "profile": "3-4 sentence portrait of their personality and how they work best",
  "topFields": [{"field":"e.g. Finance & Strategy","fit":85,"why":"one sentence"}],
  "topCareers": [{"career":"specific job title","fit":88,"why":"one sentence using their actual quiz results"}],
  "avoid": [{"career":"specific job title","why":"one sentence"}],
  "superpowers": ["short phrase","short phrase","short phrase"],
  "watchouts": ["short phrase","short phrase"],
  "sixMonthPlan": ["specific thing to try","specific thing to try","specific thing to try"]
}
Include 3-5 topFields, 4-6 topCareers, 2-3 avoid, 3 superpowers, 2-3 watchouts, 3 plan items.`;

// ============================================================
// STATE
// ============================================================
const store = {
  get(k, fallback) {
    try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
  },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

// Per-account key namespace — data is stored under cc_u:{email}:{base} when logged in,
// or cc_{base} for the guest / not-logged-in state
function dataKey(base, email) {
  return email ? `cc_u:${email}:${base}` : `cc_${base}`;
}

const _initUser = store.get("cc_user", null);
const _initEmail = _initUser?.email || null;

// Bump when the report's shape or copy changes in a way that makes previously
// cached reports look stale. `loadReport` silently discards any cached report
// whose stamp doesn't match; the report screen auto-regenerates from fresh
// quiz answers on next visit.
const REPORT_SCHEMA_VERSION = 11; // 8: new matching and questions (match.js), near misses listed apart from matches. 9: the report in plain words. 10: numbers built from every answer that speaks to them. 11: days scored by score.js
function loadReport(email) {
  const r = store.get(dataKey("report", email), null);
  if (!r || r.schemaVersion !== REPORT_SCHEMA_VERSION) return null;
  return r;
}

const state = {
  screen: store.get("cc_screen", "landing"),
  user: _initUser,
  quizAnswers: store.get(dataKey("quizAnswers", _initEmail), {}),
  completedSims: store.get(dataKey("sims", _initEmail), []),
  report: loadReport(_initEmail),
  // Careers the user marked "Not for me". They leave the report, and careers
  // very like them drop a little (see matchCareers). Persisted so it survives reloads.
  dismissedCareers: store.get(dataKey("dismissed", _initEmail), []),
  showHiddenCareers: false,

  // Onboarding — new signups get flipped to false + assigned a path.
  // Default true so existing users (and anyone whose Firestore doc predates
  // this change) skip the flow entirely. `boot()` and the sign-in handlers
  // additionally infer onboarded=true from any pre-existing quiz/sim/report.
  onboarded: store.get("cc_onboarded", true),
  onboardingPath: store.get("cc_onboardingPath", null),
  onboardingStep: store.get("cc_onboardingStep", 0),

  // ephemeral
  currentQuiz: null,
  currentQuizIdx: 0,
  authMode: "signup",
  authNotice: null,           // good news on arrival, e.g. "Email verified."
  authSent: null,             // { kind: "verify" | "reset", email, again, error } once a link is on its way
  careerFilter: "All",
  currentCareer: null,
  sim: null,
  palette: false,
  lastVerdict: null,
  reportLoading: false,
  reportError: null,

  // ── Paywall ──────────────────────────────────────────────────
  // entitlements is a mirror of the server's record (source of truth is Redis,
  // granted only after a verified payment). Loaded fresh each boot by uid, so
  // it is NOT written to the Firestore sync payload.
  entitlements: (function () {
    // Seed from a local cache so a reload shows the correct locked/unlocked
    // state INSTANTLY, with no "Unlock" flash before the server responds. The
    // server fetch still runs and corrects this if anything changed.
    try { const c = store.get('eb_ent_cache', null); if (c && c.ent) return c.ent; } catch (e) {}
    return { report: false, allSims: false, sims: [] };
  })(),
  pricing: null,              // geo-priced catalog from /api/pricing
  // The one sim the user got free (their first completed one). Locked in once
  // set; everything else then needs a purchase. Persisted + synced.
  freeSimId: store.get(dataKey("freeSim", _initEmail), null),
  // When each quiz was last answered or restarted, and when the hidden careers
  // were last brought back, so mergeProgress() can tell which copy is newer.
  progressMeta: store.get(dataKey("progressMeta", _initEmail), {}),
  checkout: null,             // ephemeral: the order being put together (checkout.js)
};

// One-time migration: if the logged-in user has empty user-namespaced data but there IS
// legacy global data (from before this fix), pull it into the user's namespace so they
// don't lose progress on the upgrade.
if (_initEmail) {
  const hasUserData = Object.keys(state.quizAnswers).length || state.completedSims.length || state.report;
  if (!hasUserData) {
    const legacyQ = store.get("cc_quizAnswers", null);
    const legacyS = store.get("cc_sims", null);
    const legacyR = store.get("cc_report", null);
    const hasLegacy = (legacyQ && Object.keys(legacyQ).length) || (legacyS && legacyS.length) || legacyR;
    if (hasLegacy) {
      state.quizAnswers = legacyQ || {};
      state.completedSims = legacyS || [];
      state.report = (legacyR && legacyR.schemaVersion === REPORT_SCHEMA_VERSION) ? legacyR : null;
    }
  }
}

function persist() {
  store.set("cc_screen", state.screen);
  store.set("cc_user", state.user);
  const email = state.user?.email || null;
  store.set(dataKey("quizAnswers", email), state.quizAnswers);
  store.set(dataKey("sims", email), state.completedSims);
  store.set(dataKey("report", email), state.report);
  store.set(dataKey("dismissed", email), state.dismissedCareers);
  store.set(dataKey("freeSim", email), state.freeSimId);
  store.set(dataKey("progressMeta", email), state.progressMeta);
  store.set("cc_onboarded", state.onboarded);
  store.set("cc_onboardingPath", state.onboardingPath);
  store.set("cc_onboardingStep", state.onboardingStep);
  scheduleCloudSync();
}

// ============================================================
// CLOUD SYNC
// The account keeps a copy of someone's progress in Firestore and each browser
// keeps one in localStorage. Either can be ahead: work done offline, a save that
// failed, another device. So neither ever replaces the other. Every load and
// every save goes through mergeProgress(), which keeps the newest of each thing.
// ============================================================
let _cloudSyncTimer = null;
let _syncUid = null;     // the Firebase account the progress in `state` belongs to
let _syncedCopy = null;  // what the account was last known to hold, so idle redraws don't save
let _saveFails = 0;
let _lastPull = 0;

function localProgress() {
  // The round trip drops undefined values, which Firestore refuses, and keeps
  // this copy still while the save is in flight.
  return JSON.parse(JSON.stringify({
    profile: state.user || null,
    quizAnswers: state.quizAnswers,
    completedSims: state.completedSims,
    report: state.report,
    dismissedCareers: state.dismissedCareers,
    freeSimId: state.freeSimId,
    progressMeta: state.progressMeta,
    onboarded: state.onboarded,
    onboardingPath: state.onboardingPath,
    onboardingStep: state.onboardingStep,
  }));
}

// What this browser has saved for an account that isn't open yet.
function storedProgress(email) {
  return {
    quizAnswers: store.get(dataKey("quizAnswers", email), {}),
    completedSims: store.get(dataKey("sims", email), []),
    report: loadReport(email),
    dismissedCareers: store.get(dataKey("dismissed", email), []),
    freeSimId: store.get(dataKey("freeSim", email), null),
    progressMeta: store.get(dataKey("progressMeta", email), {}),
  };
}

function applyProgress({ profile, ...rest }) {
  Object.assign(state, rest, { user: profile });
}

// kind is "at" for an answer, "reset" for starting over.
function stampProgress(key, kind) {
  state.progressMeta = { ...state.progressMeta, [key]: { ...state.progressMeta[key], [kind]: new Date().toISOString() } };
}

function mergeProgress(cloud, local) {
  const a = cloud || {}, b = local || {};
  const metaA = a.progressMeta || {}, metaB = b.progressMeta || {}, progressMeta = {};
  // Each part has the same two rules. Whoever started over most recently wins
  // outright, so a retake isn't undone by old answers. Otherwise both are kept.
  const merge = (key, inA, inB, both) => {
    const ma = metaA[key] || {}, mb = metaB[key] || {}, resetA = ma.reset || "", resetB = mb.reset || "";
    const aIsNewer = (ma.at || "") > (mb.at || "");
    if (metaA[key] || metaB[key]) progressMeta[key] = resetA > resetB ? ma : resetB > resetA ? mb : aIsNewer ? ma : mb;
    return resetA > resetB ? inA : resetB > resetA ? inB : both(aIsNewer);
  };

  const quizAnswers = {};
  for (const key of new Set([...Object.keys(a.quizAnswers || {}), ...Object.keys(b.quizAnswers || {})])) {
    const inA = a.quizAnswers?.[key] || {}, inB = b.quizAnswers?.[key] || {};
    quizAnswers[key] = merge(key, inA, inB, (aIsNewer) => aIsNewer ? { ...inB, ...inA } : { ...inA, ...inB });
  }
  const hiddenA = a.dismissedCareers || [], hiddenB = b.dismissedCareers || [];
  const out = {
    profile: a.profile || b.profile || null,
    quizAnswers,
    completedSims: mergeCompletedSims(a.completedSims, b.completedSims),
    dismissedCareers: merge("dismissed", hiddenA, hiddenB, () => [...new Set([...hiddenA, ...hiddenB])]),
    freeSimId: a.freeSimId || b.freeSimId || null,
    progressMeta,
    onboarded: cloud ? inferOnboardedFromCloud(cloud) || !!b.onboarded : b.onboarded ?? true,
    onboardingPath: b.onboardingPath ?? a.onboardingPath ?? null,
    onboardingStep: b.onboardingStep ?? a.onboardingStep ?? 0,
  };
  // A report only counts if it was written from exactly what we ended up with.
  // Otherwise it's stale, and the report screen writes a new one.
  const basis = (p) => JSON.stringify([
    QUIZZES.map(q => q.items.map((_, i) => p.quizAnswers?.[q.key]?.[i] ?? null)),
    (p.completedSims || []).map(x => `${x.career} ${x.date}`).sort(),
    [...(p.dismissedCareers || [])].sort(),
  ]);
  const want = basis(out);
  out.report = [b, a]
    .filter(p => p.report?.schemaVersion === REPORT_SCHEMA_VERSION && basis(p) === want)
    .map(p => p.report)
    .sort((x, y) => (y.generatedAt || "").localeCompare(x.generatedAt || ""))[0] || null;
  return out;
}

// One entry per career. A replayed sim replaces the older run.
function mergeCompletedSims(cloud, local) {
  const byCareer = new Map();
  for (const s of [...(local || []), ...(cloud || [])]) {
    if (!s || !s.career) continue;
    const seen = byCareer.get(s.career);
    if (!seen || new Date(s.date || 0) >= new Date(seen.date || 0)) byCareer.set(s.career, s);
  }
  return [...byCareer.values()];
}

// Waits 1.5s after the last change so a burst of quiz answers is one save.
// Milestones (a finished sim, quiz or report) call flushCloudSync() directly.
function scheduleCloudSync() {
  if (!_syncUid) return;
  clearTimeout(_cloudSyncTimer);
  _cloudSyncTimer = setTimeout(flushCloudSync, 1500);
}
async function flushCloudSync() {
  clearTimeout(_cloudSyncTimer);
  _cloudSyncTimer = null;
  const uid = _syncUid;
  if (!uid || window.EB?.currentUser()?.uid !== uid) return { ok: false, error: "no user" };
  const mine = localProgress(), copy = JSON.stringify(mine);
  if (copy === _syncedCopy) return { ok: true };
  if (navigator.onLine === false) return { ok: false, error: "offline" }; // the "online" listener tries again
  let res;
  try { res = await window.EB.saveData((cloud) => mergeProgress(cloud, mine)); }
  catch (err) { res = { ok: false, error: String(err) }; }
  if (_syncUid !== uid) return res; // signed out while it was saving
  if (!res.ok) {
    console.error("[cloud-sync] save failed", res.error);
    if (!_saveFails++) showNote("Couldn't save to your account just now. It's safe in this browser, and we'll keep trying.");
    _cloudSyncTimer = setTimeout(flushCloudSync, Math.min(300, 10 * 2 ** _saveFails) * 1000);
    return res;
  }
  _saveFails = 0;
  // Take in whatever another device had added. Anything done here while this was
  // saving is newer, so it stays and goes up next time.
  const changedSince = JSON.stringify(localProgress()) !== copy;
  applyProgress(mergeProgress(res.data, localProgress()));
  if (!changedSince) _syncedCopy = JSON.stringify(localProgress());
  persist();
  return res;
}

// Brings in work done on other devices.
async function pullCloud() {
  const uid = _syncUid;
  if (!uid) return;
  _lastPull = Date.now();
  const cloud = await window.EB.loadData();
  if (_syncUid !== uid) return;
  if (cloud) applyProgress(mergeProgress(cloud, localProgress()));
  // Never redraw under someone who is mid-quiz, mid-simulation or paying.
  if (DESK_SCREENS.has(state.screen)) render(true);
  else persist();
  flushCloudSync(); // send up anything only this browser had, without the wait
}

// Everything in memory belongs to the account that was open. Its saved copy
// stays in this browser and merges back in at the next sign-in.
function clearSession() {
  clearTimeout(_cloudSyncTimer);
  _cloudSyncTimer = null;
  _syncUid = _syncedCopy = null;
  _saveFails = 0;
  applyProgress({ ...storedProgress(null), freeSimId: null, profile: null, onboarded: true, onboardingPath: null, onboardingStep: 0 });
}

// Fire-and-forget telemetry ping. Silently ignored if the network is down or
// the endpoint rejects — this is instrumentation, not a critical path.
function trackEvent(event) {
  try {
    fetch(`/api/views?event=${encodeURIComponent(event)}`, { method: 'POST', keepalive: true }).catch(() => {});
  } catch (e) {}
}

// Someone with pre-existing progress should never see the onboarding flow —
// they've clearly figured the app out on their own. Cloud data written before
// this feature won't carry an `onboarded` field, so infer it from any real
// user activity.
function inferOnboardedFromCloud(cloud) {
  if (!cloud) return true;
  if (typeof cloud.onboarded === 'boolean') return cloud.onboarded;
  const hasQuizzes = cloud.quizAnswers && Object.keys(cloud.quizAnswers).length > 0;
  const hasSims = Array.isArray(cloud.completedSims) && cloud.completedSims.length > 0;
  const hasReport = !!cloud.report;
  return hasQuizzes || hasSims || hasReport;
}

// Transient bottom-of-screen note (e.g. support email). Non-blocking, auto-dismisses.
function showNote(msg) {
  document.querySelector(".app-note")?.remove();
  const el = document.createElement("div");
  el.className = "app-note";
  el.textContent = msg;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add("show"));
  setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => el.remove(), 300);
  }, 3200);
}

// ============================================================
// LLM
// ============================================================
// Paste your FREE-TIER Gemini API key here to enable AI-enhanced reports.
// The key ships inside this client-side script, so anyone who loads the page
// can read it. Keep this project on the free tier — never enable billing on
// the Google Cloud project this key belongs to, or a scraper could spend
// real money. When the free quota is exhausted (HTTP 429) or the call fails
// for any other reason, `generateReport` silently falls back to the local
// deterministic report — no user-visible error, no cost. Leave as "" to
// skip Gemini entirely.
const GEMINI_API_KEY = "";
const GEMINI_MODEL = "gemini-3.6-flash";

async function askGemini(prompt, system, timeoutMs = 20000) {
  if (!GEMINI_API_KEY) throw new Error("gemini: no api key configured");
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: ctrl.signal,
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json", temperature: 0.7 },
      }),
    });
    if (!res.ok) throw new Error(`gemini http ${res.status}`);
    const data = await res.json();
    const text = (data?.candidates?.[0]?.content?.parts || [])
      .map((p) => p.text).filter(Boolean).join("");
    const clean = text.replace(/```json|```/g, "").trim();
    const start = clean.indexOf("{");
    const end = clean.lastIndexOf("}");
    if (start < 0 || end < 0) throw new Error("gemini: no json in response");
    return JSON.parse(clean.slice(start, end + 1));
  } finally {
    clearTimeout(timer);
  }
}

// ============================================================
// HELPERS
// ============================================================
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function profileText() {
  const parts = [];
  for (const q of QUIZZES) {
    const ans = state.quizAnswers[q.key] || {};
    const answered = Object.keys(ans).length;
    if (answered === 0) continue;
    let summary;
    if (q.binary) {
      summary = q.items.map((it, i) => ans[i] !== undefined ? `${it.q} → ${it.opts.find(o => o.tag === ans[i])?.label}` : null).filter(Boolean).slice(0, 4).join("; ");
    } else {
      summary = q.items.map((it, i) => ans[i] !== undefined ? `${it.q} (${q.scale[ans[i]]})` : null).filter(Boolean).slice(0, 4).join("; ");
    }
    parts.push(`${q.title}: ${summary}`);
  }
  return parts.join("\n\n") || "(no assessment data yet)";
}

function fullProfileText() {
  const parts = [];
  for (const q of QUIZZES) {
    const ans = state.quizAnswers[q.key] || {};
    if (Object.keys(ans).length === 0) continue;
    let lines;
    if (q.binary) {
      lines = q.items.map((it, i) => ans[i] !== undefined ? `${it.q} → ${it.opts.find(o => o.tag === ans[i])?.label}` : null).filter(Boolean).join("\n");
    } else {
      lines = q.items.map((it, i) => ans[i] !== undefined ? `${it.q} → ${q.scale[ans[i]]}` : null).filter(Boolean).join("\n");
    }
    parts.push(`## ${q.title}\n${lines}`);
  }
  const sims = state.completedSims.filter(scoreIsNew).map((s) =>
    `Career: ${s.career} (score ${s.verdict.score})\nWhat their picks showed: ${s.verdict.read}`
  ).join("\n\n");
  return parts.join("\n\n") + (sims ? `\n\n## Career Sims\n${sims}` : "");
}

// ── Command palette (⌘K) ─────────────────────────────────────────
function paletteCommands() {
  const cmds = [];
  cmds.push({ label: "Home", hint: "Tab", action: "go", screen: "dashboard", kw: "dashboard" });
  cmds.push({ label: "Careers", hint: "Tab", action: "go", screen: "careers", kw: "browse simulate jobs" });
  cmds.push({ label: "Results", hint: "Tab", action: "go", screen: "compare", kw: "compare versus scores verdicts" });
  cmds.push({ label: "Compass", hint: "Tab", action: "go", screen: "report", kw: "report insights assessments" });
  QUIZZES.forEach(q => {
    const done = quizDone(q);
    cmds.push({ label: q.title, hint: done ? "Assessment, done" : "Assessment", action: "go", screen: (done ? "quiz-result:" : "quiz:") + q.key, kw: "assessment test " + q.key });
  });
  CAREERS.filter(c => SIM_READY.has(c.id)).forEach(c => {
    cmds.push({ label: "Live a day: " + c.label, hint: c.subgroup || c.group, action: "open-career", careerId: c.id, kw: "live day " + (c.subgroup || c.group).toLowerCase() });
  });
  cmds.push({ label: "Sign out", hint: "Action", action: "logout", kw: "log out" });
  return cmds;
}

function renderCommandPalette() {
  const cmds = paletteCommands();
  const rows = cmds.map((c, i) => {
    const attrs = c.screen ? `data-screen="${esc(c.screen)}"` : c.careerId ? `data-career-id="${esc(c.careerId)}"` : "";
    const search = (c.label + " " + (c.kw || "") + " " + c.hint).toLowerCase();
    return `<button class="cmdk-item ${i === 0 ? "active" : ""}" role="option"
        data-action="${c.action}" ${attrs} data-search="${esc(search)}" data-from-palette="1">
      <span class="cmdk-item-label">${esc(c.label)}</span>
      <span class="cmdk-item-hint">${esc(c.hint)}</span>
    </button>`;
  }).join("");
  return `
    <div class="cmdk-backdrop" data-action="close-palette">
      <div class="cmdk-panel" role="dialog" aria-modal="true" aria-label="Command menu">
        <div class="cmdk-input-row">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
          <input id="cmdk-input" class="cmdk-input" type="text" placeholder="Search screens, quizzes, simulations…" autocomplete="off" spellcheck="false" />
          <kbd class="cmdk-kbd">ESC</kbd>
        </div>
        <div class="cmdk-list" id="cmdk-list">${rows}</div>
        <div class="cmdk-empty" id="cmdk-empty" hidden>No matches.</div>
      </div>
    </div>
  `;
}

// ============================================================
// LANDING
// ============================================================
// Wire the palette after it's in the DOM: focus input, filter on type,
// keep an "active" row for arrow-key + Enter selection.
function mountPalette() {
  const input = document.getElementById("cmdk-input");
  const list = document.getElementById("cmdk-list");
  if (!input || !list) return;
  input.focus();
  const empty = document.getElementById("cmdk-empty");
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    let firstVisible = null;
    list.querySelectorAll(".cmdk-item").forEach(el => {
      const match = !q || el.dataset.search.includes(q);
      el.hidden = !match;
      el.classList.remove("active");
      if (match && !firstVisible) firstVisible = el;
    });
    if (firstVisible) firstVisible.classList.add("active");
    if (empty) empty.hidden = !!firstVisible;
  });
}

function paletteMove(dir) {
  const list = document.getElementById("cmdk-list");
  if (!list) return;
  const items = [...list.querySelectorAll(".cmdk-item")].filter(el => !el.hidden);
  if (!items.length) return;
  let idx = items.findIndex(el => el.classList.contains("active"));
  if (idx < 0) idx = 0;
  items[idx].classList.remove("active");
  idx = (idx + dir + items.length) % items.length;
  items[idx].classList.add("active");
  items[idx].scrollIntoView({ block: "nearest" });
}

function paletteEnter() {
  const active = document.querySelector("#cmdk-list .cmdk-item.active:not([hidden])");
  if (active) active.click();
}

function closePalette() { if (state.palette) { state.palette = false; render(true); } }

// renderLanding() / mountLanding() / unmountLanding() live in landing.js.
// The dashboard, its tabs and onboarding live in dashboard.js.
// Sign up, sign in and "check your inbox" live in auth.js.
// Assessments and simulated days live in play.js.

// ============================================================
// TOP-MATCH SIM SUGGESTIONS
// ============================================================
// After all 5 quizzes are done, these are the top-2 quiz-fit sim-ready careers
// we SUGGEST the user live before generating their Compass report. Sims are
// optional — the report unlocks on the quizzes alone — but if the user plays
// one, its performance feeds `simInsights` and sharpens the final report.
function getRequiredSimCareers() {
  if (quizzesDone() < 5) return [];
  const hidden = state.dismissedCareers || [];
  // "Matches your answers" has to be true, so nothing below "worth a look".
  return matchCareers(state.quizAnswers, { hidden })
    .filter(c => SIM_READY.has(c.id) && !hidden.includes(c.id) && c.fit >= MATCH_LOOK)
    .slice(0, 2)
    .map(c => ({ id: c.id, fit: c.fit, label: CAREERS.find(x => x.id === c.id).label }));
}

function requiredSimsRemaining() {
  const req = getRequiredSimCareers();
  const done = new Set(state.completedSims.map(s => s.career));
  return req.filter(r => !done.has(r.label));
}

// ============================================================
// "TRY THIS CAREER NEXT" SUGGESTIONS
// ============================================================
// Given the career they just finished + its verdict, pick two playable careers
// that keep momentum. Data-driven off CAREERS (group + subgroup) and SIM_READY
// so new careers are picked up automatically once they're marked playable.
function getNextCareerSuggestions(currentLabel, verdict, count = 2) {
  const hidden = state.dismissedCareers || [];
  const fits = Object.fromEntries(matchCareers(state.quizAnswers, { hidden }).map(c => [c.id, c.fit]));
  const doneLabels = new Set((state.completedSims || []).map(s => s.career));
  const current = CAREERS.find(c => c.label === currentLabel) || null;
  const currentGroup = current?.group || null;
  const currentSubgroup = current?.subgroup || null;

  const pool = CAREERS.filter(c =>
    SIM_READY.has(c.id) &&
    c.label !== currentLabel &&
    !doneLabels.has(c.label) &&
    !hidden.includes(c.id)
  );
  if (!pool.length) return [];

  const scored = pool.map(c => ({
    career: c,
    fit: fits[c.id] ?? 50,
    sameSubgroup: !!currentSubgroup && c.subgroup === currentSubgroup,
    sameGroup: !!currentGroup && c.group === currentGroup,
  }));

  const likedIt = verdict?.score >= (verdict?.v ? 60 : 65); // the old scoring ran higher, so its line sits higher
  const out = [];
  const takenIds = new Set();
  const pushFrom = (list, angle) => {
    const pick = list.find(s => !takenIds.has(s.career.id));
    if (pick) { takenIds.add(pick.career.id); out.push({ ...pick, angle }); }
  };
  const byFit = arr => arr.slice().sort((a, b) => b.fit - a.fit);

  if (likedIt) {
    // Slot 1 — go deeper: same subgroup preferred, else same group.
    pushFrom(byFit(scored.filter(s => s.sameSubgroup)), "deeper");
    if (out.length < 1) pushFrom(byFit(scored.filter(s => s.sameGroup)), "deeper");
    // Slot 2 — stretch: best quiz-fit from a different group.
    pushFrom(byFit(scored.filter(s => !s.sameGroup)), "stretch");
  } else {
    // Slot 1 — contrast: best quiz-fit from a different group.
    pushFrom(byFit(scored.filter(s => !s.sameGroup)), "contrast");
    // Slot 2 — same lane, different role: same group, different subgroup.
    pushFrom(byFit(scored.filter(s => s.sameGroup && !s.sameSubgroup)), "sameLane");
    if (out.length < 2) pushFrom(byFit(scored.filter(s => s.sameGroup)), "sameLane");
  }

  // Fallback fill from the remaining pool by fit.
  if (out.length < count) {
    for (const s of byFit(scored)) {
      if (out.length >= count) break;
      if (!takenIds.has(s.career.id)) {
        takenIds.add(s.career.id);
        out.push({ ...s, angle: "alt" });
      }
    }
  }
  return out.slice(0, count);
}

// ============================================================
// QUIZ RESULTS
// ============================================================
function quizTakeawayFor(key, sortedDims) {
  if (!sortedDims.length) return { headline: "Nothing stood out here.", body: "Most of your answers landed in the middle. That's not wrong. It just means your report will lean more on the other four." };
  const [topDim, topScore] = sortedDims[0];
  const [secondDim, secondScore] = sortedDims[1] || [null];
  const next = !secondDim ? "" : secondScore === topScore ? `, level with ${DIM_LABELS[key]?.[secondDim] || secondDim}` : `, with ${DIM_LABELS[key]?.[secondDim] || secondDim} next`;
  const label = DIM_LABELS[key]?.[topDim] || topDim.replace(/_/g, " ");
  if (key === "weaknesses" && topScore < SAID_YES) return { headline: "Nothing here looks like a real problem.", body: "Either you're steady, or you were being kind to yourself. Ask someone who knows you well which one it is." };
  if (key !== "workstyle" && topScore < SAID_YES) return { headline: "Nothing stood out here yet.", body: "None of these was a strong yes. That's not wrong. Your report will lean more on your other answers." };
  if (key === "interests") {
    // Where that pull gets used, read off the matching itself so it can't disagree with the report.
    const jobs = matchLeansOn(SPEAKS_TO.interests[topDim].own.split(" ")).map(id => CAREERS.find(c => c.id === id).label);
    return { headline: `You're pulled toward ${label}.`, body: `This came out strongest, at ${topScore} out of 100${next}. ${jobs[0]}, ${jobs[1]} and ${jobs[2]} lean on it most. This is only one part of you. Your report puts all five assessments together.` };
  }
  if (key === "strengths") return { headline: `Your top strength is ${label}.`, body: `It came out at ${topScore} out of 100${next}. This is how you see yourself, so ask someone who knows you well if they agree.` };
  if (key === "weaknesses") return { headline: `What trips you up most is ${label}.`, body: `It came out at ${topScore} out of 100${next}. Be careful with jobs that need the opposite all day long. Anywhere else, you can usually plan around it.` };
  if (key === "values") return { headline: `${cap(label)} matters most to you.`, body: `It came out at ${topScore} out of 100${next}. A job that goes against it can wear you down, even when you're good at the work. Your report weighs it along with your other answers.` };
  if (key === "workstyle") return { headline: "This is how you like to work.", body: "Two jobs can look the same on paper and feel completely different every day. These answers help your report tell them apart." };
  return { headline: `${cap(label)} stood out.`, body: `It came out at ${topScore} out of 100${next}.` };
}

// ============================================================
// REPORT
// ============================================================

// Five headline axes, blended from the raw quiz dimensions.
function buildCompass(dims) {
  const i = dims.interests || {}, s = dims.strengths || {}, v = dims.values || {};
  const avg = (...xs) => {
    const a = xs.filter(x => typeof x === "number");
    return a.length ? Math.round(a.reduce((p, c) => p + c, 0) / a.length) : 0;
  };
  // Nobody has none of something, so no axis goes to the very centre.
  const FLOOR = 15;
  const floor = (n) => Math.max(FLOOR, n);
  return [
    { label: "Analytical", score: floor(avg(i.analytical, s.logic)) },
    { label: "Creative",   score: floor(avg(i.creative, s.creativity)) },
    { label: "Focus",      score: floor(avg(s.focus)) },
    { label: "Connection", score: floor(avg(i.social, s.empathy, s.speaking)) },
    { label: "Freedom",    score: floor(avg(v.freedom)) },
  ];
}

// Privacy, terms, refunds and the disclaimer live in legal.js.

// ============================================================
// ROUTER
// ============================================================
let _lastHTML = null; // last full HTML written to #app, to skip no-op redraws
function render(preserveScroll = false) {
  const scrollY = window.scrollY;
  const app = document.getElementById("app");
  let html;
  // Guard: authed-only screens must not render without a valid session.
  const AUTHED_ONLY = ["dashboard", "quiz", "quiz-result", "careers", "sim", "verdict", "report", "compare", "checkout", "welcome"];
  if (!state.user && AUTHED_ONLY.includes(state.screen)) { state.screen = "login"; }
  if (state.screen === "landing") html = renderLanding();
  else if (state.screen === "login") html = renderLogin();
  else if (state.screen === "welcome") html = renderWelcome();
  else if (state.screen === "dashboard") html = renderDashboard();
  else if (state.screen === "quiz") html = renderQuiz();
  else if (state.screen === "quiz-result") html = renderQuizResult();
  else if (state.screen === "careers") html = renderCareers();
  else if (state.screen === "sim") html = renderSim();
  else if (state.screen === "verdict") html = renderVerdict();
  else if (state.screen === "report") html = renderReport();
  else if (state.screen === "checkout") html = renderCheckout();
  else if (state.screen === "compare") html = renderCompare();
  else if (Object.hasOwn(LEGAL, state.screen)) html = renderLegal(state.screen);
  else { state.screen = "landing"; html = renderLanding(); }

  // The dashboard and its tabs share a shell. Everything else brings its own.
  // Read after rendering, because a screen with nothing to show can hand over to
  // another one.
  const onDesk = !!state.user && DESK_SCREENS.has(state.screen);
  if (onDesk) html = renderDesk(html);
  document.body.dataset.chrome = onDesk || PLAY_SCREENS.has(state.screen) || ["welcome", "checkout"].includes(state.screen) ? "desk" : "";
  document.body.dataset.screen = state.screen;
  if (state.palette) html += renderCommandPalette();

  // Skip the rebuild entirely when nothing changed — this is what removes the
  // "page pops 2-3 times on reload" flicker from repeated boot renders.
  if (html === _lastHTML) { persist(); return; }
  _lastHTML = html;
  unmountLanding();
  app.innerHTML = html;
  if (state.screen === "landing") mountLanding();
  mountDesk();
  mountPlay();
  mountCheckout();
  mountLogin();
  mountLegal();
  window.scrollTo({ top: preserveScroll ? scrollY : 0, behavior: "instant" });
  if (state.palette) mountPalette();
  persist();
}

// ============================================================
// ACTIONS
// ============================================================
async function go(screen) {
  // PAYWALL — the whole Compass (5 quizzes + report) is one paid product. Any
  // attempt to open a quiz while unpaid routes to checkout, never the quiz.
  // Entitlements load async, so refresh once before sending them to buy.
  if (screen.startsWith("quiz:") && !reportOwned()) {
    try { await refreshEntitlements(); } catch (e) {}
    if (!reportOwned()) { openReportBuy(); return; }
  }
  state.screen = screen;
  if (screen.startsWith("quiz-result:")) {
    const key = screen.split(":")[1];
    state.currentQuiz = key;
    state.screen = "quiz-result";
  } else if (screen.startsWith("quiz:")) {
    const key = screen.split(":")[1];
    state.currentQuiz = key;
    const quiz = QUIZZES.find(q => q.key === key);
    state.currentQuizIdx = quizLeft(quiz)[0] ?? quizAsks(quiz)[0];
    state.screen = "quiz";
  }
  if (screen === "report" && !state.report && !state.reportLoading) {
    render();
    await generateReport();
    return;
  }
  render();
}

function quizAnswer(value) {
  const quiz = QUIZZES.find(q => q.key === state.currentQuiz);
  const key = quiz.key;
  const val = quiz.binary ? value : Number(value);
  const cur = state.quizAnswers[key] || {};
  const previousAnswer = cur[state.currentQuizIdx];
  state.quizAnswers[key] = { ...cur, [state.currentQuizIdx]: val };
  stampProgress(key, "at");
  // A new or changed answer makes the report they have stale
  if (previousAnswer !== val) state.report = null;
  // Persist EVERY selected answer, not just the last one in the quiz. This was
  // the bug behind "I lose the assessment answers I selected": intermediate
  // answers only lived in memory, so logging off / closing the tab / an iOS
  // background-kill before finishing the quiz threw them all away. persist()
  // writes localStorage synchronously now and schedules the debounced cloud
  // sync (which pagehide/visibilitychange then flush on exit).
  persist();
  const next = quizStep(quiz, 1);
  if (next !== undefined) {
    state.currentQuizIdx = next;
    render();
  } else {
    state.screen = "dashboard";
    advanceOnboarding();
    render();
    // Finishing a quiz is a milestone — bypass the 1.5s debounce.
    flushCloudSync();
  }
}

// Branching-format helpers: a script is branching when it defines `start`
// and `scenes` is a map keyed by id. Choices are objects {text,mins,shows,sets?,next?}.
// A `next` (on choice or scene) may be a string id or (flags)=>id.
function isBranchingScript(script) {
  return typeof script.start === "string" && !Array.isArray(script.scenes);
}
function choiceText(c) { return typeof c === "string" ? c : c.text; }
function resolveNextKey(scene, choice, flags, ctx) {
  const pick = (typeof choice === "object" && choice.next) || scene.next || null;
  if (!pick) return null;
  // Legacy routers take (flags); newer ones can take (flags, ctx) to read the
  // consequence ledger, drift, and live clock. Extra args are ignored by old code.
  return typeof pick === "function" ? pick(flags, ctx) : pick;
}

// ------------------------------------------------------------
// DYNAMIC PROSE + CONSEQUENCE MEMORY
// A scene's `scene` text and `stat.label` may be a plain string OR a function of
// the run's live state — so a later beat can read what you did earlier and say
// it out loud. The context a scene sees is "state on arrival": every flag set
// and mark left by prior choices, the minutes of drift you've built, and the
// clock as it actually reads right now (not the scheduled time on the label).
//
// This is what makes a bad call come back to bite you: choices leave `mark`s in
// an ordered ledger (id + a short human note + when it happened), and downstream
// scenes gate their routing and rewrite their prose off that ledger.
// ------------------------------------------------------------

// Live clock for any scene time + the run's current drift. "8:30 AM" + 25 min
// behind reads "8:55 AM". Non-clock labels ("Week 3") return null.
function clockFor(timeStr, drift) {
  const scheduled = parseClock(timeStr);
  if (scheduled == null) return null;
  const d = drift || 0;
  return {
    scheduled, drift: d, actual: scheduled + d,
    label: formatClock(scheduled + d),
    status: d > 20 ? "behind" : d < -20 ? "ahead" : "on",
  };
}

// The state a scene sees the moment the player lands on it.
function buildSceneCtx(scene, s) {
  const flags = (s && s.flags) || {};
  const marks = (s && s.marks) || [];
  const byId = (id) => marks.find(m => m && m.id === id);
  const ctx = {
    flags, marks,
    drift: (s && s.drift) || 0,
    spent: (s && s.spent) || 0,
    clock: clockFor(scene && scene.time, s && s.drift),
    // has(): true if a flag OR a mark of that id is present. mark(): the record.
    has: (id) => !!flags[id] || !!byId(id),
    mark: byId,
    // Minutes remaining until a deadline ("1:00 AM"), read off the live clock —
    // so prose like "you have {n} left" tells the truth after slow choices.
    timeLeft: (deadline) => {
      const c = clockFor(scene && scene.time, s && s.drift);
      const end = parseClock(deadline);
      if (!c || end == null) return null;
      let mins = end - c.actual;
      if (mins < -720) mins += 1440; // deadline is past midnight
      return mins;
    },
  };
  return ctx;
}

// "a, b and c" — for stitching a dynamic list of the day's loose threads into
// one closing sentence.
function oxford(list) {
  const xs = (list || []).filter(Boolean);
  if (xs.length <= 1) return xs[0] || "";
  return xs.slice(0, -1).join(", ") + " and " + xs[xs.length - 1];
}

// Resolve a scene field that may be a string or a (ctx)=>string function.
function resolveField(val, scene, s) {
  return typeof val === "function" ? val(buildSceneCtx(scene, s)) : val;
}
function resolveSceneText(scene, s) {
  return scene ? (resolveField(scene.scene, scene, s) || "") : "";
}
function resolveStat(scene, s) {
  if (!scene || !scene.stat) return null;
  // `stat` may be the object itself, a (ctx)=>object, or an object whose `label`
  // is a (ctx)=>string. Resolve the outer function first, then the label.
  const raw = typeof scene.stat === "function" ? scene.stat(buildSceneCtx(scene, s)) : scene.stat;
  if (!raw) return null;
  return { ...raw, label: resolveField(raw.label, scene, s) };
}
// ------------------------------------------------------------
// OPTION ORDER
// The scene bank is heavily front-loaded: the first option is the "good" one in
// 86% of scenes. Left alone, that means a player who just clicks the top choice
// every time scores like an expert, which makes the whole verdict meaningless.
// So option order is randomised per run.
//
// The shuffle is SEEDED rather than random-per-call, because getScene is also
// hit when re-rendering and when the player steps back a scene — an unseeded
// shuffle would rearrange the options under their cursor. Seeding on
// (run seed, scene key) keeps a given scene's order fixed for the whole run
// while varying it between runs.
// ------------------------------------------------------------

function hashSeed(str) {
  let h = 2166136261 >>> 0;
  const s = String(str);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

// mulberry32 — small, fast, deterministic.
function seededRandom(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Permute a scene's options. `choices` may carry mins inline (object form)
// or in parallel `tones`/`minutes` arrays (array form) — both are reordered in
// lockstep so index-based lookups stay correct. Returns a copy; the script
// itself is shared across runs and must not be mutated.
function shuffleSceneChoices(scene, seed) {
  if (!scene || !Array.isArray(scene.choices) || scene.choices.length < 2) return scene;
  const order = scene.choices.map((_, i) => i);
  const rand = seededRandom(seed);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const out = { ...scene, choices: order.map(i => scene.choices[i]) };
  if (Array.isArray(scene.tones)) out.tones = order.map(i => scene.tones[i]);
  if (Array.isArray(scene.minutes)) out.minutes = order.map(i => scene.minutes[i]);
  return out;
}

// Options can change with the day. `scene.choices` may be a (ctx)=>array, and
// any individual choice may carry `when: (ctx)=>bool` to appear only under the
// right history — so a lie earlier can remove the easy out and add a "come clean"
// option that only exists because of what you did. Resolved against arrival state
// BEFORE the shuffle, so gating and option order compose cleanly.
function resolveSceneChoices(scene, s) {
  if (!scene) return scene;
  let choices = scene.choices;
  const dynamic = typeof choices === "function"
    || (Array.isArray(choices) && choices.some(c => c && typeof c.when === "function"));
  if (!dynamic) return scene;
  const ctx = buildSceneCtx(scene, s);
  if (typeof choices === "function") choices = choices(ctx) || [];
  choices = choices.filter(c => !(c && typeof c.when === "function") || c.when(ctx));
  return { ...scene, choices };
}

function getScene(script, key, seed, s) {
  if (key == null) return null;
  const scene = script.scenes[key];
  if (!scene) return scene;
  const resolved = resolveSceneChoices(scene, s);
  return shuffleSceneChoices(resolved, hashSeed(`${seed || 0}:${key}`));
}

// ============================================================
// DAY CLOCK
// Every option carries `mins` — how much of the day it eats. The scene's own
// clock time is the schedule; the running clock is where you ACTUALLY are.
// Pick the thorough option and you fall behind; pick the fast one and you bank
// time. Drift is what the timeline and the verdict both read from.
// ============================================================

// Minutes a choice costs. Object choices carry `mins`; the array format carries
// a parallel `minutes` array on the scene. Missing data => null (no time cost).
function choiceMins(scene, choice, idx) {
  if (choice && typeof choice === "object" && typeof choice.mins === "number") return choice.mins;
  if (scene && Array.isArray(scene.minutes) && typeof scene.minutes[idx] === "number") return scene.minutes[idx];
  return null;
}

// Every option's cost for a scene, or null if the scene isn't time-scored.
function sceneMins(scene) {
  if (!scene || !scene.choices || !scene.choices.length) return null;
  const all = scene.choices.map((c, i) => choiceMins(scene, c, i));
  return all.every(m => m === null) ? null : all;
}

// The scene's expected spend — the median option. Beat it and you bank time,
// exceed it and you fall behind. Using the median (rather than a hand-authored
// par) keeps the baseline honest as scenes get rebalanced.
function scenePar(scene) {
  const all = sceneMins(scene);
  if (!all) return null;
  const vals = all.filter(m => m !== null).sort((a, b) => a - b);
  if (!vals.length) return null;
  const mid = Math.floor(vals.length / 2);
  return vals.length % 2 ? vals[mid] : Math.round((vals[mid - 1] + vals[mid]) / 2);
}

// A scene only shows time labels when the options actually differ on time —
// three 10-minute options are not a time decision, so we don't pretend they are.
function sceneHasTimeStakes(scene) {
  const all = sceneMins(scene);
  if (!all) return false;
  const vals = all.filter(m => m !== null);
  return vals.length > 1 && Math.max(...vals) - Math.min(...vals) >= 10;
}

// "8:45 AM" / "12:15 PM" -> minutes since midnight. Anything else (e.g. "Week 3",
// "2 years later") isn't a clock time and returns null, which resets the day.
function parseClock(str) {
  const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)/i.exec(String(str || "").trim());
  if (!m) return null;
  let h = Number(m[1]) % 12;
  if (/PM/i.test(m[3])) h += 12;
  return h * 60 + Number(m[2]);
}

function formatClock(mins) {
  let m = ((Math.round(mins) % 1440) + 1440) % 1440;
  const h24 = Math.floor(m / 60);
  const suffix = h24 < 12 ? "AM" : "PM";
  const h = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h}:${String(m % 60).padStart(2, "0")} ${suffix}`;
}

// "7:45 AM (Wed)" — an authored next-day scene. A bare "12:40 AM" is not: it's the
// same shift crossing midnight. Only the day-of-week parenthetical marks a new day.
function hasDayMarker(str) {
  return /\((mon|tue|wed|thu|fri|sat|sun)/i.test(String(str || ""));
}

// Does moving from `prev` to `next` mean a genuinely new day (the shift is over,
// so the drift you built resets and belongs to the day that just closed), or the
// same shift continuing? Three things end the day: `next` isn't a clock time at all
// ("Week 3", "2 years later"); `next` carries an explicit day-of-week marker
// ("7:45 AM (Wed)"); or the clock jumps so far backwards it can only be the next
// morning after sleep. A shift that simply crosses midnight and keeps going — an
// ER resident's 7 AM → 12:40 AM → 3 AM, or a banker's 10:30 PM → 1:40 AM — is NOT
// a new day: its backward wrap is small, so drift and the finish time carry through
// the whole continuous shift instead of freezing at the midnight rollover.
function isNewDay(prev, next) {
  const prevC = parseClock(prev);
  const nextC = parseClock(next);
  if (prevC == null || nextC == null) return true;
  if (hasDayMarker(next)) return true;
  if (nextC < prevC) {
    const forwardWrap = nextC + 1440 - prevC; // minutes forward, wrapping past midnight
    return forwardWrap >= 300; // ≥5h back = slept and restarted; <5h = same overnight shift
  }
  return false;
}

// Where the player actually is, given the schedule and what they've spent.
// Returns null for scenes with no clock (e.g. "3 months later").
function simClockState() {
  const s = state.sim;
  if (!s || !s.script) return null;
  const scene = s.current || (s.log.length ? s.log[s.log.length - 1] : null);
  const scheduled = parseClock(scene && scene.time);
  if (scheduled == null) return null;
  const drift = s.drift || 0;
  return {
    scheduled,
    actual: scheduled + drift,
    drift,
    label: formatClock(scheduled + drift),
    status: drift > 20 ? "behind" : drift < -20 ? "ahead" : "on",
  };
}

// ============================================================
// PAYWALL — geo pricing and entitlements. The page itself is in checkout.js.
// ============================================================

// Geo-priced catalog (local currency). Fetched once; re-render when it lands.
async function loadPricing() {
  try {
    const r = await fetch('/api/pricing');
    if (r.ok) { state.pricing = await r.json(); render(true); }
  } catch (e) {}
}

// What this user owns — server is the source of truth, loaded fresh by uid.
let _entLoadedFor = null;   // uid we've successfully loaded entitlements for
let _entInFlight = false;   // a fetch is currently running
async function loadEntitlements(uid) {
  // Dedupe: skip if already loaded for this uid or a fetch is in flight — this
  // is what stops the boot call, the render backstop and the poller from each
  // firing a redundant full re-render (the "pops 3 times" flicker).
  if (!uid || _entInFlight || _entLoadedFor === uid) return;
  _entInFlight = true;
  try {
    const r = await fetch('/api/entitlements?uid=' + encodeURIComponent(uid));
    if (!r.ok) return;
    const e = await r.json();
    const next = {
      report: !!e.report,
      allSims: !!e.allSims,
      sims: Array.isArray(e.sims) ? e.sims : [],
    };
    _entLoadedFor = uid;
    const changed = JSON.stringify(next) !== JSON.stringify(state.entitlements);
    state.entitlements = next;
    try { store.set('eb_ent_cache', { uid, ent: next }); } catch (e) {} // cache for instant display next load
    if (changed) render(); // only redraw when the data actually changed
  } catch (e) {} finally { _entInFlight = false; }
}
function refreshEntitlements() {
  _entLoadedFor = null; // force a reload (e.g. right after a purchase)
  const u = window.EB && window.EB.currentUser && window.EB.currentUser();
  return loadEntitlements(u && u.uid);
}
// Backstop on render: if a paywalled screen draws before entitlements are in,
// kick off the load (it full-renders when it lands).
function ensureEntitlements() {
  const u = window.EB && window.EB.currentUser && window.EB.currentUser();
  if (u && u.uid && _entLoadedFor !== u.uid) loadEntitlements(u.uid);
}
// Brute-force poller: once the page is up, keep retrying the load until we have
// entitlements for the signed-in user, then stop. Sidesteps any boot-timing
// race or a dropped first request — the manual call always works, so this will.
let _entPollN = 0;
setTimeout(function entPoll() {
  const u = window.EB && window.EB.currentUser && window.EB.currentUser();
  if (u && u.uid && _entLoadedFor === u.uid) return; // loaded — stop polling
  if (u && u.uid) loadEntitlements(u.uid);
  if (_entPollN++ < 20) setTimeout(entPoll, 1200);
}, 600);

// The user's free sim: whichever one they finished first. Prefer the explicit
// freeSimId, but fall back to their first completed sim — so users who finished
// a sim BEFORE this paywall shipped (freeSimId never set) are still gated
// instead of getting everything free.
function freeSimIdEffective() {
  if (state.freeSimId) return state.freeSimId;
  const first = (state.completedSims || [])[0];
  if (!first) return null;
  const c = CAREERS.find(x => x.label === first.career);
  return c ? c.id : null;
}
function ownedSims() {
  const e = state.entitlements || {};
  const owned = new Set(Array.isArray(e.sims) ? e.sims : []);
  const free = freeSimIdEffective();
  if (free) owned.add(free);
  return owned;
}
// First sim is free; once they've completed ANY sim, the rest must be owned.
function simPlayable(id) {
  const e = state.entitlements || {};
  if (e.allSims) return true;
  if (ownedSims().has(id)) return true;
  if (!state.completedSims || state.completedSims.length === 0) return true; // free pick unused
  return id === freeSimIdEffective();
}
function priceDisplay(productId) {
  const p = state.pricing && state.pricing.products && state.pricing.products[productId];
  return p ? p.display : '…';
}

function reportOwned() {
  return !!(state.entitlements && state.entitlements.report);
}
// Raw smallest-unit (paise/cents) amount for a product, from the geo catalog.
function priceMinor(productId) {
  const p = state.pricing && state.pricing.products && state.pricing.products[productId];
  return p ? p.amountMinor : null;
}
// Format a smallest-unit amount in the visitor's currency, matching how the
// catalog displays prices (whole for INR-style currencies, 2dp otherwise).
function fmtMoneyMinor(minor) {
  const p = state.pricing;
  if (!p || minor == null) return '…';
  const sym = p.symbol || '$';
  const sample = p.products && p.products.report ? p.products.report.display : '';
  const whole = sample.indexOf('.') === -1; // INR etc. show no decimals
  const major = minor / 100;
  return sym + (whole ? String(Math.round(major)) : major.toFixed(2));
}

loadPricing();

function startSim(career) {
  // Paywall gate: first sim is free, the rest must be owned.
  if (!simPlayable(career.id)) { openSimBuy(career); return; }
  state.currentCareer = career;
  state.screen = "sim";
  const script = loadScript(career);
  const startKey = isBranchingScript(script) ? script.start : 0;
  state.sim = {
    script,
    begun: false,      // false while the brief is up, before the first scene
    sceneKey: startKey,
    // Per-run seed for option-order shuffling. Fixed for the run so a scene's
    // options don't move when re-rendered or stepped back to.
    seed: (Math.random() * 0xFFFFFFFF) >>> 0,
    log: [],
    current: null,
    flags: {},
    marks: [],         // consequence ledger: choices that should resurface later
    drift: 0,          // minutes behind (+) or ahead (-) of schedule, this day
    spent: 0,          // total minutes the player has burned on decisions
    ended: false,        // true on the closing scene, once the result is saved
  };
  state.sim.current = getScene(script, startKey, state.sim.seed, state.sim);
  render();
}

function simChoose(choice) {
  const s = state.sim;
  const cur = s.current;
  if (!cur) return;
  const idx = cur.choices.indexOf(choice);
  const text = choiceText(choice);

  // Snapshot the scene text/stat the player actually read — resolved against the
  // state they ARRIVED with, before this pick's flags/drift land. History must
  // show the words that were on screen, not a re-resolution under later state.
  const resolvedSceneText = resolveSceneText(cur, s);
  const resolvedStat = resolveStat(cur, s);

  // apply flag sets (branching format)
  if (typeof choice === "object" && choice.sets) {
    Object.assign(s.flags, choice.sets);
  }

  // Leave a mark in the consequence ledger. A mark is a flag with a memory:
  // downstream scenes gate on its id AND can quote its `note`/`time` back to you.
  if (typeof choice === "object" && choice.mark) {
    const mk = choice.mark;
    s.marks.push({
      ...mk,
      sceneKey: s.sceneKey,
      time: cur.time,
      choiceText: text,
    });
    if (mk.id) s.flags[mk.id] = true;
  }

  // Time cost of this pick, measured against what the scene expected.
  const mins = idx >= 0 ? choiceMins(cur, choice, idx) : null;
  const par = scenePar(cur);
  const driftBefore = s.drift;
  if (mins !== null && par !== null) {
    s.drift += mins - par;
    s.spent += mins;
  }

  s.log.push({
    time: cur.time, scene: resolvedSceneText, choice: text, stat: resolvedStat, key: s.sceneKey,
    flagsBefore: {...s.flags}, marksBefore: s.marks.map(m => ({...m})),
    choices: cur.choices, pick: idx, // what was on offer and which one they took, for the score
    mins, par, driftBefore, driftAfter: s.drift,
    // What the clock actually read when this scene started, drift included.
    actualTime: parseClock(cur.time) != null ? formatClock(parseClock(cur.time) + driftBefore) : cur.time,
  });
  s.current = null;

  // pick next scene key. Routers can read the ledger via ctx (2nd arg), built
  // from the state this pick just produced.
  if (isBranchingScript(s.script)) {
    s.sceneKey = resolveNextKey(cur, choice, s.flags, buildSceneCtx(cur, s));
  } else {
    s.sceneKey = s.sceneKey + 1;
  }
  const next = getScene(s.script, s.sceneKey, s.seed, s);

  if (!next) {
    // no more scenes — finish
    finishSim();
    go("verdict");
    return;
  }

  // Crossing into a new day (or a scene with no clock at all) closes the books
  // on the drift you built up — you don't start Wednesday 40 minutes late.
  if (isNewDay(cur.time, next.time)) s.drift = 0;

  if (!next.choices || next.choices.length === 0) {
    // closing beat, log it and finish. Resolve the epilogue against the full
    // ledger — this is where the day's mistakes get named back to you.
    s.log.push({
      time: next.time, scene: resolveSceneText(next, s), choice: null, stat: resolveStat(next, s), key: s.sceneKey,
      actualTime: parseClock(next.time) != null ? formatClock(parseClock(next.time) + s.drift) : next.time,
    });
    // Save the result now, then leave the ending up for as long as they want it.
    s.ended = true;
    finishSim();
    render();
    return;
  }

  s.current = next;
  render();
}

function simBack() {
  const s = state.sim;
  if (!s || s.ended || s.log.length === 0) return;
  const last = s.log.pop();
  // Rewind the clock to exactly where it stood before that pick.
  if (last && typeof last.driftBefore === "number") {
    s.drift = last.driftBefore;
    if (typeof last.mins === "number") s.spent = Math.max(0, s.spent - last.mins);
  }
  if (isBranchingScript(s.script)) {
    // restore flags snapshot from the entry we just popped
    if (last && last.flagsBefore) {
      // flagsBefore was snapshotted AFTER applying that turn's sets; the
      // pre-turn state is the previous entry's flagsBefore (or {}).
      const prev = s.log[s.log.length - 1];
      s.flags = prev && prev.flagsBefore ? { ...prev.flagsBefore } : {};
      // The consequence ledger rewinds the same way — marks left by the pick we
      // just undid must un-happen, or a callback would fire for a road not taken.
      s.marks = prev && prev.marksBefore ? prev.marksBefore.map(m => ({...m})) : [];
    }
    s.sceneKey = last ? last.key : s.script.start;
  } else {
    s.sceneKey = s.log.length;
  }
  s.current = getScene(s.script, s.sceneKey, s.seed, s);
  render();
}

function finishSim() {
  const v = scoreVerdict(state.currentCareer, state.sim.log);
  state.completedSims = [
    ...state.completedSims.filter((x) => x.career !== state.currentCareer.label),
    { career: state.currentCareer.label, verdict: v, date: new Date().toISOString() },
  ];
  // Lock in the free sim: the first one they finish stays free; the rest now
  // sit behind the paywall.
  if (!state.freeSimId) state.freeSimId = state.currentCareer.id;
  state.lastVerdict = { career: state.currentCareer.label, verdict: v };
  try {
    const n = state.completedSims.length;
    if (n >= 1) fetch('/api/views?event=sim_1_done', { method: 'POST', keepalive: true }).catch(() => {});
    if (n >= 2) fetch('/api/views?event=sim_2_done', { method: 'POST', keepalive: true }).catch(() => {});
  } catch (e) {}
  // The report reads simInsights, so a new sim makes it stale
  state.report = null;
  advanceOnboarding();
  // Write to localStorage FIRST so the sim survives even if the user isn't
  // signed in, or the cloud write blips. Without this the sim only lives in
  // memory until reload — which is how completed sims were "going away."
  persist();
  // Bypass the 1.5s debounce — losing a completed sim because the user
  // closes the tab too fast is the exact bug we're fixing.
  flushCloudSync();
}

// Fold Gemini's prose onto the local report skeleton. Local carries the
// deterministic pieces the UI needs (compass, quizBreakdown, patterns,
// contrasts, simInsights, per-career reality/dos/donts). Gemini overrides
// the fields it produces; anything it omits or malforms stays local.
function mergeAiIntoLocal(local, ai) {
  const out = { ...local };
  const str = (v) => (typeof v === "string" && v.trim()) ? v.trim() : null;
  if (str(ai.headline)) out.headline = str(ai.headline);
  if (str(ai.profile)) out.profile = str(ai.profile);
  if (Array.isArray(ai.superpowers) && ai.superpowers.length) out.superpowers = ai.superpowers.map(String);
  if (Array.isArray(ai.watchouts) && ai.watchouts.length) out.watchouts = ai.watchouts.map(String);
  if (Array.isArray(ai.sixMonthPlan) && ai.sixMonthPlan.length) out.sixMonthPlan = ai.sixMonthPlan.map(String);
  if (Array.isArray(ai.topFields) && ai.topFields.length) out.topFields = ai.topFields;
  if (Array.isArray(ai.topCareers) && Array.isArray(out.topCareers)) {
    const aiWhy = new Map(ai.topCareers.filter(c => c && c.career).map(c => [String(c.career).toLowerCase(), c.why]));
    out.topCareers = out.topCareers.map(c => {
      const w = str(aiWhy.get(String(c.career).toLowerCase()));
      return w ? { ...c, why: w } : c;
    });
  }
  if (Array.isArray(ai.avoid) && Array.isArray(out.avoid)) {
    const aiAvoid = new Map(ai.avoid.filter(a => a && a.career).map(a => [String(a.career).toLowerCase(), a.why]));
    out.avoid = out.avoid.map(a => {
      const w = str(aiAvoid.get(String(a.career).toLowerCase()));
      return w ? { ...a, why: w } : a;
    });
  }
  return out;
}

async function generateReport() {
  // Gate checks: clear any prior error and let renderReport show the gating UI.
  // Sims are optional now — the report generates on the 5 quizzes alone. (It
  // still folds in sim performance when the user HAS played one.)
  if (quizzesDone() < 5) {
    state.reportError = null;
    state.reportLoading = false;
    render();
    return;
  }
  // PAYWALL — the report is a paid product. Never build it without an
  // entitlement, or finishing the 5 quizzes would hand it over for free.
  // Entitlements load async, so for a potentially-paid user refresh once
  // before deciding, then send anyone still unpaid to the buy screen.
  if (!reportOwned()) {
    try { await refreshEntitlements(); } catch (e) {}
  }
  if (!reportOwned()) {
    state.reportError = null;
    state.reportLoading = false;
    state.screen = 'report';
    render();
    return;
  }
  state.reportLoading = true;
  state.reportError = null;
  render();
  try {
    const local = buildLocalReport();
    let ai = null;
    try {
      ai = await askGemini(
        `Student profile and quiz results:\n\n${fullProfileText()}\n\nWrite the report as JSON matching the schema in the system instruction.`,
        REPORT_SYSTEM,
        20000,
      );
    } catch (e) {
      // Free-tier exhausted, network down, bad key, malformed JSON — any of
      // these silently falls through to the local report. No user-visible
      // error, no spend.
      console.info("Gemini unavailable, using local report:", e.message);
    }
    state.report = ai ? mergeAiIntoLocal(local, ai) : local;
    try { fetch('/api/views?event=report', { method: 'POST', keepalive: true }).catch(() => {}); } catch (e) {}
  } catch (e) {
    console.error(e);
    state.reportError = "Report generation failed. Please refresh and try again.";
  }
  state.reportLoading = false;
  render();
  if (state.report) flushCloudSync();
}

// A sign-in just went through (Google or password): load their data and let
// them in. Returns what to tell them if it couldn't, or "" once they're in.
async function finishSignIn({ profile, isNew, grade = "10", provider }) {
  // Fallback profile in case cloud read misfires and `profile` is somehow
  // empty — anything is better than leaving state.user null, which drops us
  // back to the login guard in render().
  const fbUser = window.EB.currentUser && window.EB.currentUser();
  const fallbackProfile = profile || (fbUser ? {
    name: fbUser.displayName || (fbUser.email || "").split("@")[0],
    email: fbUser.email || "",
    grade,
    joined: new Date().toISOString(),
    provider,
  } : null);
  const cloud = await window.EB.loadData();
  const email = cloud?.profile?.email || fallbackProfile?.email || null;
  applyProgress(mergeProgress(cloud, { ...storedProgress(email), profile: fallbackProfile }));
  if (!state.user) {
    console.error("[sign-in] no profile after sign-in", { provider, hasFbUser: !!fbUser });
    return "You're signed in, but we couldn't load your profile. Try refreshing.";
  }
  _syncUid = window.EB.currentUser()?.uid || null;
  _lastPull = Date.now();
  state.authSent = null;
  state.authNotice = null;
  // A password account's profile is saved at sign-up, before they've been let
  // in, so its first visit shows up as "not onboarded" rather than as new.
  if (isNew || (provider === "password" && !state.onboarded)) {
    state.onboarded = false;
    state.onboardingPath = null;
    state.onboardingStep = 0;
    trackEvent("onboarding_start");
    go("welcome");
  } else {
    go("dashboard");
  }
  flushCloudSync(); // send up anything only this browser had, without the wait
  return "";
}

// ============================================================
// EVENT DELEGATION
// ============================================================
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const action = btn.dataset.action;

  if (action === "open-palette") { state.palette = true; render(true); return; }
  if (action === "close-palette") {
    // Backdrop carries the action; clicks inside the panel bubble up, so only a
    // hit on the backdrop itself should dismiss.
    if (e.target === btn) closePalette();
    return;
  }
  // Selecting a palette command closes the palette, then runs the action below.
  if (btn.dataset.fromPalette) state.palette = false;

  if (action === "home") { go(state.user ? "dashboard" : "landing"); }
  else if (action === "go") {
    // "Sign in" and "Get started" open the matching side of the same screen.
    if (btn.dataset.screen === "login") { state.authMode = btn.dataset.mode || "signup"; state.authNotice = null; state.authSent = null; }
    go(btn.dataset.screen);
  }
  else if (action === "logout") {
    // Save this user's data under their namespace before clearing state
    persist();
    window.EB?.signOut(); // if Firebase hasn't loaded yet, boot() does this
    clearSession();
    go("landing");
  }
  else if (action === "scroll") { document.getElementById(btn.dataset.target)?.scrollIntoView({ behavior: "smooth" }); }
  else if (action === "landing-scroll") {
    const target = btn.dataset.target;
    if (state.screen === "landing") {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
    } else {
      go("landing").then(() => {
        setTimeout(() => document.getElementById(target)?.scrollIntoView({ behavior: "smooth" }), 0);
      });
    }
  }
  else if (action === "faq-toggle") { btn.closest(".faq-item")?.classList.toggle("open"); }
  else if (action === "mailto-team") { showNote("For support, email hello@theearlybuilder.com"); }
  else if (action === "mailto-suggest") { window.location.href = "mailto:hello@theearlybuilder.com?subject=" + encodeURIComponent("Career suggestion for The Early Builder") + "&body=" + encodeURIComponent("I'd love to see a simulation for: \n\nWhy it interests me: "); }
  else if (action === "suggest-career") {
    // Route to the in-app suggestion block on the Careers screen instead of
    // launching a generic mailto (which felt like it "opened something else").
    const flash = () => setTimeout(() => {
      const el = document.getElementById("suggest-career");
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("suggest-flash");
      setTimeout(() => el.classList.remove("suggest-flash"), 1800);
    }, 0);
    if (state.screen === "careers") flash();
    else go("careers").then(flash);
  }
  else if (action === "onboard-next" || action === "onboard-back") {
    state.onboardingStep = action === "onboard-next" ? 1 : 0;
    render();
  }
  else if (action === "onboard-pick") {
    // A world id (see DB_WORLDS) or "mix": decides which careers Home deals first.
    state.onboardingPath = btn.dataset.path;
    state.onboardingStep = 0;
    trackEvent("onboarding_path_sims");
    go("dashboard");
  }
  else if (action === "onboard-skip") {
    state.onboarded = true;
    state.onboardingStep = 0;
    trackEvent("onboarding_skipped");
    go("dashboard");
  }
  else if (action === "auth-mode") { state.authMode = btn.dataset.mode; state.authNotice = null; state.authSent = null; render(); }
  else if (action === "google-auth") {
    const errEl = document.getElementById("auth-error");
    const showErr = (msg) => { if (errEl) { errEl.textContent = msg; errEl.style.display = "block"; } };
    if (errEl) errEl.style.display = "none";
    if (!window.EB) { showErr("Sign-in isn't ready yet. Refresh the page and try again."); return; }
    const gBtn = btn;
    const origHTML = gBtn.innerHTML;
    gBtn.disabled = true;
    gBtn.innerHTML = `<span>Opening Google…</span>`;
    (async () => {
      try {
        const gradeSel = document.getElementById("auth-grade");
        const grade = gradeSel ? gradeSel.value : "10";
        const res = await window.EB.signInWithGoogle({ grade });
        if (!res.ok) { showErr(res.error); return; }
        if (res.redirecting) {
          gBtn.innerHTML = `<span>Redirecting to Google…</span>`;
          return; // page is about to navigate away
        }
        const problem = await finishSignIn({ profile: res.profile, isNew: res.isNew, grade, provider: "google" });
        if (problem) showErr(problem);
      } catch (err) {
        // Anything thrown in here (Firestore permissions, network, whatever)
        // used to vanish into an unhandled rejection and leave the user on the
        // login screen with no explanation. Surface it.
        console.error("[google-auth] failed after popup", err);
        showErr(err?.message ? `Sign-in error: ${err.message}` : "Sign-in failed after Google. Check the console and try again.");
      } finally {
        gBtn.disabled = false;
        gBtn.innerHTML = origHTML;
      }
    })();
  }
  else if (action === "auth-submit") { auSubmit(btn); }
  else if (action === "auth-resend") { auResend(btn); }
  else if (action === "auth-restart") { auRestart(); }
  else if (action === "toggle-pw") { auTogglePassword(btn); }
  else if (action === "quiz-answer") { plPick(btn, () => quizAnswer(btn.dataset.value)); }
  else if (action === "retake-quiz") {
    const key = btn.dataset.key;
    state.quizAnswers = { ...state.quizAnswers, [key]: {} };
    stampProgress(key, "reset");
    // Retaking a quiz means the report is stale
    state.report = null;
    // Persist the cleared state (this path used to rely on go(), which doesn't
    // save) so a retake is consistent across reload rather than resurrecting the
    // old answers from storage.
    persist();
    go(`quiz:${key}`);
  }
  else if (action === "quiz-nav") {
    const dir = btn.dataset.dir;
    const quiz = QUIZZES.find(q => q.key === state.currentQuiz);
    state.currentQuizIdx = quizStep(quiz, dir === "prev" ? -1 : 1) ?? state.currentQuizIdx;
    render();
  }
  else if (action === "open-career") {
    if (btn.dataset.fromPalette) go("careers"); // the card opens over the Careers tab
    dbOpenPeek(btn.dataset.careerId);
  }
  else if (action === "open-verdict") {
    const day = state.completedSims.find(x => x.career === btn.dataset.career);
    if (day) { state.lastVerdict = { career: day.career, verdict: day.verdict }; go("verdict"); }
  }
  else if (action === "start-sim") {
    const career = CAREERS.find(c => c.id === btn.dataset.careerId);
    if (career) startSim(career);
  }
  else if (action === "sim-begin") { state.sim.begun = true; render(); }
  else if (action === "sim-choose") {
    const choice = state.sim.current.choices[Number(btn.dataset.idx)];
    plPick(btn, () => simChoose(choice));
  }
  else if (action === "sim-back") { simBack(); }
  else if (action === "sim-leave") { plLeaveDay(); }
  else if (action === "buy-report") { openReportBuy(); }
  else if (action === "buy-sims") { openSimBuy(null); }
  else if (action === "checkout-back") {
    const kind = state.checkout && state.checkout.kind;
    state.checkout = null;
    go(kind === 'report' ? 'report' : 'careers');
  }
  else if (action === "generate-report") { generateReport(); }
  else if (action === "regenerate-report") { state.report = null; generateReport(); }
  else if (action === "dismiss-career") {
    const id = btn.dataset.careerId;
    if (id && !state.dismissedCareers.includes(id)) {
      state.dismissedCareers = [...state.dismissedCareers, id];
      state.report = buildLocalReport();
      persist();
      render();
    }
  }
  else if (action === "restore-dismissed") {
    state.dismissedCareers = [];
    stampProgress("dismissed", "reset");
    state.report = buildLocalReport();
    persist();
    render();
  }
  else if (action === "print") { window.print(); }
});

document.addEventListener("keydown", (e) => {
  // ⌘K / Ctrl-K toggles the command palette (signed-in only).
  if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) {
    if (state.user) { e.preventDefault(); state.palette = !state.palette; render(true); }
    return;
  }
  if (state.palette) {
    if (e.key === "Escape") { e.preventDefault(); closePalette(); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); paletteMove(1); return; }
    if (e.key === "ArrowUp") { e.preventDefault(); paletteMove(-1); return; }
    if (e.key === "Enter") { e.preventDefault(); paletteEnter(); return; }
    return;
  }

  // 1 to 5 or A to E picks an answer. Plain keys only, so ⌘C still copies.
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "");
  if (!typing && !e.metaKey && !e.ctrlKey && !e.altKey && !document.querySelector("dialog[open]")) {
    const i = /^[1-5]$/.test(e.key) ? Number(e.key) - 1 : /^[a-e]$/i.test(e.key) ? e.key.toLowerCase().charCodeAt(0) - 97 : -1;
    const pick = document.querySelectorAll(".pl-pick")[i];
    if (pick) { e.preventDefault(); pick.click(); return; }
  }

  if (e.key === "Enter") {
    if (document.activeElement?.tagName === "INPUT" && document.getElementById("auth-form")?.contains(document.activeElement)) {
      const btn = document.querySelector('[data-action="auth-submit"]');
      btn?.click();
    }
  }
});

// ============================================================
// BOOT
// ============================================================
(async function boot() {
  const justVerified = auReturn(); // back from a "verified" or "password changed" page?
  const opened = !!state.user;
  render(); // straight away, from this browser's copy

  // window.EB comes from the module in index.html, which always runs after plain
  // scripts like this one, so it's never here yet. The module says when it is. If
  // Firebase can't load, the app carries on with this browser's copy.
  if (!window.EB) await new Promise(r => window.addEventListener("eb-loaded", r, { once: true }));
  try {
    await window.EB.ready;
    await window.EB.googleRedirectReady;
    const fbUser = window.EB.currentUser(), redirect = window.EB.consumePendingGoogleRedirect();
    if (_syncUid) return; // they signed in while we were waiting
    if (opened && !state.user) { window.EB.signOut(); return; } // or signed out

    if (!fbUser) {
      if (!state.user) return;
      // This browser remembers an account that Firebase no longer has open, so
      // nothing they do would be saved. Ask them to sign in again.
      persist();
      clearSession();
      if (state.screen !== "landing" && !Object.hasOwn(LEGAL, state.screen)) {
        state.screen = "login";
        state.authMode = "signin";
        state.authNotice = "You've been signed out. Sign in to pick up where you left off.";
      }
      render();
      return;
    }

    // Cached unlocks that belong to a different account must not show here.
    const cached = store.get("eb_ent_cache", null);
    if (cached?.uid && cached.uid !== fbUser.uid) state.entitlements = { report: false, allSims: false, sims: [] };
    loadEntitlements(fbUser.uid);

    if (state.user && (state.user.email || "").toLowerCase() === (fbUser.email || "").toLowerCase()) {
      _syncUid = fbUser.uid;
      await pullCloud();
    } else if (justVerified) {
      await auEnterIfVerified();
    } else if (fbUser.emailVerified) {
      // Back from Google, or verified on another device since the last visit.
      await finishSignIn({ profile: redirect?.profile, isNew: redirect?.isNew, provider: redirect ? "google" : "password" });
    }
    // Anyone left is still waiting to verify. Their session has to stay open:
    // it's what lets the "Check your inbox" page move on once they tap the link.
  } catch (err) {
    console.warn("[boot] could not load the account", err);
  }
})();

// Start any waiting save when the tab is about to go away. It may not finish,
// but this browser has a copy and the next visit sends it up. `pagehide` covers
// closing; `visibilitychange` covers background tabs, which iOS can kill without
// a pagehide. Coming back to a tab checks for work done elsewhere.
window.addEventListener("pagehide", () => { if (_cloudSyncTimer) flushCloudSync(); });
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") { if (_cloudSyncTimer) flushCloudSync(); }
  else if (Date.now() - _lastPull > 30000) pullCloud();
});
window.addEventListener("online", () => flushCloudSync());
