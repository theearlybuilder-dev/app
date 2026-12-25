/* ============================================================
   SCORING A DAY
   Works out how well someone's picks in a day fit the job, and writes what the
   result page says about them.

   No option in a day is right or wrong. Each one says what picking it shows
   about a person, next to the option in app.js: `shows: "+honest -safe"`. Each
   job says below what it wants. A pick that shows what the job wants moves the
   score up, and a pick that shows the opposite moves it down.

   How a score is made:
   1. Picture everybody, from "this job doesn't suit them at all" to "made for
      it". Most people are somewhere in the middle.
   2. For each pick, work out how likely each of those people was to make it,
      given the other options on offer. Whoever fits all the picks best is most
      likely who we're looking at.
   3. The score is how many people in 100 the job suits less than them, as a best
      guess. 50 is an ordinary person. A few picks can't prove much, so nobody
      gets 0 or 100.
   Nothing else counts, not the clock and not the quiz, and nothing is stretched.

   The lines at 40, 60 and 80 come from 27,000 made-up people whose real fit was
   known. At 60 and up, and below 40, the verdict is at least twice as likely to
   be right as wrong. In between, one day can't tell, so the page says so. From 80
   the job is at least twice as likely as not to suit them better than it suits
   three people in four.

   Loaded before app.js, which supplies the days.
   ============================================================ */

const SCORE_VERSION = 2; // saved on every verdict. The ones without it come from the old scoring, which can't be compared with this one
const SCORE_FITS = [
  { from: 80, cls: "strong", label: "Really good fit", headline: "You picked like someone who belongs in this job." },
  { from: 60, cls: "strong", label: "Good fit", headline: "This job suits you." },
  { from: 40, cls: "mixed", label: "In the middle", headline: "This one could go either way." },
  { from: 0, cls: "not", label: "Not your fit", headline: "This job isn't you, and that's good to know." },
];
const SCORE_NUDGE = 0.2;  // most people lean a little towards the option that sounds kind, careful or honest
const SCORE_CLEAR = 0.15; // how far a pick has to lean before it counts as fitting the job, or as leaning away from it

/* ---------- what a pick can show ----------
   `want` finishes "This job wants people who ...". `did` finishes "You ...".
   Some jobs want the opposite, and `notWant` and `notDid` are the words for that.
   `even` marks the two where neither side sounds nicer than the other. */
const SCORE_SHOWS = {
  careful: { want: "check the small things", did: "checked the small things" },
  safe: { want: "play it safe", did: "played it safe", notWant: "take chances", notDid: "took chances", even: true },
  honest: { want: "tell the truth when it's awkward", did: "told the truth when it was awkward" },
  warm: { want: "look after people", did: "looked after people" },
  leads: { want: "take charge", did: "took charge" },
  digs: { want: "keep asking why", did: "kept asking why" },
  original: { want: "come up with new ideas", did: "came up with new ideas", notWant: "stick to what's proven", notDid: "went with what's proven" },
  driven: { want: "put the work first", did: "put the work first" },
  together: { want: "work as a team", did: "worked as a team" },
  calm: { want: "stay calm under pressure", did: "stayed calm under pressure" },
  flexible: { want: "change the plan when things change", did: "changed the plan when things changed", notWant: "stick to the plan", notDid: "stuck to the plan", even: true },
  business: { want: "go after the win", did: "went after the win", notWant: "don't chase the win", notDid: "let the win go" },
  hands: { want: "get hands-on", did: "got hands-on" },
};
const SCORE_KEYS = Object.keys(SCORE_SHOWS);

/* ---------- what each job wants ----------
   One number per quality, in the order above. They come from the US Labor
   Department's ratings of real jobs (O*NET): half what the job needs, half how
   much more it needs it than other jobs do. Below zero means it wants the
   opposite. Every row has the same overall size, so no job is easier to score
   well in than another. */
const SCORE_WANTS = {
  ib:         "44 3 49 10 24 23 1 32 20 31 -10 44 0",
  quant:      "54 27 38 0 -2 49 13 31 0 24 -22 18 0",
  consult:    "41 3 39 14 28 36 16 31 31 23 -18 38 0",
  founder:    "6 -9 41 15 44 13 15 36 25 36 8 49 0",
  pm:         "30 15 32 12 42 20 7 33 36 30 -4 47 0",
  marketing:  "11 -29 20 14 40 13 23 30 30 22 4 62 0",
  swe:        "52 12 29 0 19 52 31 34 12 7 -14 -7 27",
  aero:       "47 27 31 0 23 39 24 28 2 12 -1 3 50",
  robot:      "44 25 27 0 15 40 21 29 0 4 1 -7 59",
  ml:         "40 0 28 0 17 63 36 36 2 6 7 3 26",
  econ:       "42 11 36 2 23 65 18 28 1 16 -3 26 0",
  astro:      "35 -1 30 6 22 56 31 33 19 8 8 -5 41",
  quantum:    "39 2 33 0 10 60 30 30 0 4 -8 -7 42",
  marinebio:  "29 2 33 10 14 55 20 28 28 15 11 1 49",
  forensic:   "45 30 49 0 5 34 -1 21 2 37 -11 -9 39",
  climate:    "48 12 30 0 11 52 22 31 2 19 8 6 44",
  designer:   "48 -25 16 6 29 36 48 31 27 13 11 15 9",
  architect:  "46 13 25 10 27 25 40 28 25 17 -7 21 43",
  gamedesign: "20 -40 13 5 30 28 59 28 28 12 19 23 10",
  fashion:    "25 -40 13 6 23 4 59 24 24 11 27 23 32",
  doctor:     "37 21 39 44 23 30 1 23 36 34 5 0 17",
  law:        "35 21 48 15 32 25 6 31 17 35 -8 39 0",
  journalist: "22 -40 43 16 22 27 36 29 23 30 20 23 0",
  director:   "18 -32 13 16 39 10 43 28 34 29 19 40 0",
  teacher:    "15 -14 33 58 23 11 16 28 43 35 13 8 8",
  chef:       "36 1 24 10 40 0 19 24 32 36 -3 41 39",
  pilot:      "40 35 25 3 36 9 -14 26 15 48 -24 17 29",
};

/* ---------- the score ---------- */
const SCORE_PEOPLE = Array.from({ length: 81 }, (_, i) => (i - 40) / 10); // from -4, doesn't suit them at all, to 4, made for it
const scoreCommon = (f) => Math.exp(-f * f / 2);                           // how many people are like that
// How many people in 100 the job suits less than someone at f.
function scoreBelow(f) {
  const t = 1 / (1 + 0.2316419 * Math.abs(f));
  const rest = 39.89423 * scoreCommon(f) * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return f > 0 ? 100 - rest : rest;
}

// "+honest --safe" as numbers, in the order of SCORE_KEYS. Two signs mean it shows a lot of it.
function scoreMarks(shows = "") {
  const marks = SCORE_KEYS.map(() => 0);
  for (const [, sign, key] of shows.matchAll(/(\++|-+)(\w+)/g)) marks[SCORE_KEYS.indexOf(key)] = sign[0] === "+" ? sign.length : -sign.length;
  return marks;
}
const scoreWant = (id) => (SCORE_WANTS[id] || "").split(" ").map(n => Number(n) / 100);

// How far each option in a scene leans towards the job, and how likely an
// ordinary person is to pick it. `usual` is what that person shows on average.
function scoreScene(want, choices) {
  const options = choices.map(c => {
    const marks = scoreMarks(c.shows), nice = marks.reduce((sum, m, k) => sum + (SCORE_SHOWS[SCORE_KEYS[k]].even ? 0 : m), 0);
    return { marks, lean: marks.reduce((sum, m, k) => sum + m * (want[k] || 0), 0), chance: (c.odds || 1) * Math.exp(SCORE_NUDGE * nice) };
  });
  const total = options.reduce((sum, o) => sum + o.chance, 0);
  options.forEach(o => { o.chance /= total; });
  const usual = SCORE_KEYS.map((_, k) => options.reduce((sum, o) => sum + o.chance * o.marks[k], 0));
  return { options, usual, middle: options.reduce((sum, o) => sum + o.chance * o.lean, 0) };
}

// The score for a finished day, and every pick that had a real choice in it.
// `lean` is how far the pick leaned towards the job, next to an ordinary person.
function scoreDay(id, log) {
  const want = scoreWant(id);
  const picks = log.filter(e => e.choices?.length > 1).map(e => {
    const scene = scoreScene(want, e.choices), mine = scene.options[e.pick];
    return { ...scene, entry: e, mine, lean: mine.lean - scene.middle };
  });
  let sum = 0, total = 0;
  for (const f of SCORE_PEOPLE) {
    const likely = picks.reduce((soFar, p) => soFar * p.mine.chance * Math.exp(f * p.mine.lean) / p.options.reduce((s, o) => s + o.chance * Math.exp(f * o.lean), 0), scoreCommon(f));
    sum += likely * scoreBelow(f);
    total += likely;
  }
  return { score: Math.round(sum / total), want, picks };
}

const scoreFit = (score) => SCORE_FITS.find(f => score >= f.from);
const scoreLeans = (lean) => lean > SCORE_CLEAR ? "good" : lean < -SCORE_CLEAR ? "bad" : "neutral";
// Was this day scored the way days are scored now?
const scoreIsNew = (day) => day.verdict.v === SCORE_VERSION;

/* ---------- what the result page says ---------- */
// The words for one quality, on the side asked for. Null if no job ever wants that side.
function scoreWords(k, side) {
  const s = SCORE_SHOWS[SCORE_KEYS[k]];
  if (side >= 0) return s;
  return s.notWant ? { want: s.notWant, did: s.notDid } : null;
}
// The quality with the most of something, as long as there are words for it.
const scoreTop = (amounts, want) => amounts.map((amount, k) => ({ k, amount, words: scoreWords(k, want[k]) }))
  .filter(x => x.words && x.amount > 0.05).sort((a, b) => b.amount - a.amount);
const scoreSaid = (text) => text.trim().replace(/^'([^']*(?:'\w[^']*)*)'$/, "$1"); // a spoken option is already in quotes

// One or two sentences on what the picks had in common.
function scoreSummary(score, want, picks) {
  const shown = SCORE_KEYS.map((_, k) => picks.reduce((sum, p) => sum + p.mine.marks[k] - p.usual[k], 0));
  // Only say they did something if a pick of theirs shows it. Never picking the bold option isn't the same as playing it safe.
  const theirs = (s, k) => picks.some(p => p.mine.marks[k] * s > 0);
  const gave = scoreTop(shown.map((s, k) => theirs(s, k) ? s * want[k] : 0), want), missed = scoreTop(shown.map((s, k) => -s * want[k]), want);
  const did = gave.slice(0, 2).map(x => x.words.did).join(" and "), wants = missed.slice(0, 2).map(x => x.words.want).join(" and ");
  // What they showed that this job isn't after.
  const instead = shown.map((s, k) => ({ k, s, words: scoreWords(k, s) })).filter(x => x.words && theirs(x.s, x.k) && Math.abs(x.s) > 0.5 && x.s * want[x.k] < 0.1)
    .sort((a, b) => Math.abs(b.s) - Math.abs(a.s)).slice(0, 2).map(x => x.words.did).join(" and ");
  if (score >= 60 && did) return `You ${did}. This job needs a lot of that.`;
  if (score >= 40 && did && wants) return `You ${gave[0].words.did}, and this job needs that. It also wants people who ${missed[0].words.want}, and your picks leaned the other way.`;
  if (score < 40 && wants) return `This job wants people who ${wants}. ${instead ? `You ${instead} instead.` : "Your picks mostly went the other way."}`;
  return score >= 60 ? "Your picks kept landing on what this job needs." : score < 40 ? "Your picks mostly went the other way." : "Your picks didn't lean much either way.";
}

// What the job wants most, and how often the picks showed it when they could have.
function scoreWanted(want, picks) {
  return want.map((size, k) => {
    const shows = (o) => o.marks[k] * size > 0;
    const chances = picks.filter(p => p.options.some(shows) && !p.options.every(shows));
    return { size: Math.abs(size), words: scoreWords(k, size), did: chances.filter(p => shows(p.mine)).length, of: chances.length };
  }).filter(x => x.words && x.of > 1).sort((a, b) => b.size - a.size).slice(0, 5)
    .map(({ words, did, of }) => ({ want: words.want, did, of }));
}

// The picks that moved the score most, up to two each way, and why each one did.
function scoreMoments(want, picks) {
  const sorted = picks.slice().sort((a, b) => b.lean - a.lean), given = [];
  // The biggest reason, or the next one if it was given already and this one is nearly as big.
  const reason = (amounts) => {
    const all = scoreTop(amounts, want), pick = all.find(x => !given.includes(x.k) && x.amount > all[0].amount / 2) || all[0];
    if (pick) given.push(pick.k);
    return pick?.words.want;
  };
  const moment = (p, kind, text) => ({ kind, time: p.entry.actualTime || p.entry.time, choice: scoreSaid(p.entry.choice), text });
  const fits = sorted.filter(p => p.lean > SCORE_CLEAR).slice(0, 2).map(p => {
    const why = reason(want.map((w, k) => p.mine.marks[k] * w > 0 ? w * (p.mine.marks[k] - p.usual[k]) : 0));
    return moment(p, "good", why ? `This job wants people who ${why}, and that's what you did.` : "The other options were further from what this job wants.");
  });
  const away = sorted.reverse().filter(p => p.lean < -SCORE_CLEAR).slice(0, 2).map((p, i) => {
    const best = p.options.reduce((a, b) => b.lean > a.lean ? b : a), why = reason(want.map((w, k) => w * (best.marks[k] - p.mine.marks[k])));
    const fair = p.entry.choices[p.entry.pick].odds < 1 ? "" : i ? "Nothing wrong with that, but this" : "Plenty of good people would do the same, but this";
    return moment(p, "bad", `${fair || "This"} job wants people who ${why}. The stronger call was “${scoreSaid(choiceText(p.entry.choices[p.options.indexOf(best)]))}”`);
  });
  return { fits, away };
}

// How the day compares with what their answers said, if they've answered enough.
function scoreAnswers(id, score) {
  const fit = matchFit(id);
  if (fit === null) return null;
  const yes = fit >= MATCH_LOOK, no = fit < MATCH_FAINT;
  if (yes && score >= 60) return `Your answers put this job at ${fit}, and your picks agree.`;
  if (yes && score < 40) return `Your answers put this job at ${fit}, but your picks say otherwise. Try a day in something close to it.`;
  if (no && score >= 60) return `Your answers only put this job at ${fit}, but your picks fit it. The day showed something the questions missed.`;
  if (no && score < 40) return `Your answers put this job at ${fit} too. That's two signs pointing away from it.`;
  return `Your answers put this job at ${fit}. Together that isn't a clear yes or a clear no yet.`;
}

const SCORE_HOW = "There are no right options in a day. Each one shows something about you, like how careful you are or how you treat people. We compare your picks with what we'd expect most people to pick, and with what this job wants, using the US Labor Department's ratings of real jobs. 50 means your picks leaned neither way. The clock and your answers to the assessments don't change it. It's one day, so if it surprises you, try a similar job and see if it says the same.";

// What gets saved with the day. The page adds the job's own facts from CAREER_INSIGHTS.
function scoreVerdict(career, log) {
  const { score, want, picks } = scoreDay(career.id, log), count = (kind) => picks.filter(p => scoreLeans(p.lean) === kind).length;
  return {
    v: SCORE_VERSION,
    score,
    read: scoreSummary(score, want, picks),
    tally: { good: count("good"), neutral: count("neutral"), bad: count("bad"), total: picks.length },
    wanted: scoreWanted(want, picks),
    moments: scoreMoments(want, picks),
    answers: scoreAnswers(career.id, score),
    // Enough to score the day again if the scoring ever changes. Accounts are kept in Firestore, which refuses a list inside a list.
    picks: log.filter(e => e.choice !== null).map(e => ({ at: e.key, chose: e.choice })),
  };
}
