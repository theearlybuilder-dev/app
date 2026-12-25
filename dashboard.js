/* ============================================================
   DASHBOARD
   Everything a signed-in student sees around the sims and quizzes:
   onboarding, Home, Careers, Results, Compass, plus the verdict and
   assessment result pages those tabs open. The sims and quizzes themselves
   live in play.js.

   Loaded after landing.js (shares its art, scallops and buttons) and before
   app.js, whose router calls the render*() functions here and supplies
   CAREERS, SIM_READY, QUIZZES, state, esc() and friends at call time.
   Styles live in dashboard.css, scoped under .db.
   ============================================================ */

// Screens that share the tabs and footer.
const DESK_SCREENS = new Set(["dashboard", "careers", "compare", "report", "verdict", "quiz-result"]);
// Screens with nothing around them but a way out (play.js).
const PLAY_SCREENS = new Set(["quiz", "sim"]);

// Four tabs. The screen ids are the original ones so saved sessions keep working.
const DB_TABS = [
  { screen: "dashboard", label: "Home", also: [], icon: `<path d="M4 11.5 12 4.5l8 7V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"/><path d="M9.5 20.5v-6h5v6"/>` },
  { screen: "careers", label: "Careers", also: [], icon: `<rect x="3" y="7" width="12" height="14" rx="2.5" transform="rotate(-8 9 14)"/><path d="m11.5 4.2 7 1.3a2 2 0 0 1 1.6 2.4l-1.9 9.6"/>` },
  { screen: "compare", label: "Results", also: ["verdict"], icon: `<path d="M5 20v-6M12 20V4M19 20v-9"/>` },
  { screen: "report", label: "Compass", also: ["quiz-result"], icon: `<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z"/>` },
];

// Careers with their own scene. Everything else sits its medal on a colour field.
const DB_ART = { astro: "astro", chef: "chef", director: "director", doctor: "doctor", gamedesign: "game", pilot: "pilot", robot: "robot", swe: "swe", aero: "rocket" };

// One world per career group. `coin` matches the medal colour in the art.
const DB_WORLDS = [
  { id: "money", group: "Business & Money", ask: "Deals, startups, big bets", coin: "#eab44c", art: "founder", fields: ["#cdb8ff", "#b4dedd", "#0b4954", "#ffb39f"] },
  { id: "tech", group: "Tech & Science", ask: "Taking things apart to see why", coin: "#78a8ea", art: "robot", fields: ["#ffe3a6", "#d8ffb0", "#ffb39f", "#0b4954", "#cdb8ff"] },
  { id: "people", group: "People & Impact", ask: "Being there when it matters", coin: "#e2705a", art: "doctor", fields: ["#ffe3a6", "#b4dedd", "#cdb8ff"] },
  { id: "making", group: "Creative", ask: "Making something that's yours", coin: "#a6d957", art: "director", fields: ["#cdb8ff", "#0b4954", "#ffb39f"] },
];
const DB_MIX = ["chef", "pilot", "doctor", "gamedesign", "astro", "director", "founder", "robot", "law", "swe", "aero", "journalist", "marinebio", "fashion", "ml"];

const DB_QUIZ = {
  interests:  { short: "Interests",  coin: "#ff9c84", icon: `<path d="M12 19.5S4.5 15 4.5 9.6A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7.5 1.6C19.5 15 12 19.5 12 19.5z"/>` },
  strengths:  { short: "Strengths",  coin: "#d8ffb0", icon: `<path d="M13.5 3.5 5.5 13.5H12l-1.5 7 8-10H12z"/>` },
  weaknesses: { short: "Struggles",  coin: "#ffd66b", icon: `<path d="M4 15.5c2.5-7 5-7 6.5-2s3.500 5 9.500-5.500"/><path d="M15.500 7.500H20v4.500"/>` },
  values:     { short: "Values",     coin: "#b4dedd", icon: `<path d="M7.500 5h9L20.500 10 12 19.500 3.500 10z"/><path d="M3.500 10h17"/>` },
  workstyle:  { short: "Work style", coin: "#cdb8ff", icon: `<path d="M4 8h8M18 8h2M4 16h2M12 16h8"/><circle cx="15" cy="8" r="2.500"/><circle cx="9" cy="16" r="2.500"/>` },
};

// The teal scallops behind every signed-in screen.
const DB_FIELD = lpScallops("on-teal db-field", [[250,60,210],[620,-60,260],[980,20,190],[1330,-20,250],[-30,330,200],[1480,330,190],[60,880,240],[470,960,210],[860,930,230],[1250,900,220],[1500,700,170]]);

let _dbLast = null;      // last desk screen shown, so entrances play on arrival and never on a redraw
let _dbDeal = 0;         // which hand of cards Home is showing
let _dbQuery = "";       // Careers search text
let _dbPeek = null;      // career whose details are open

/* ---------- small helpers ---------- */
const dbIcon = (inner) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const DB_LOCK = dbIcon(`<rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>`);
const DB_CHECK = dbIcon(`<path d="m5.500 12.500 4.500 4.500 8.500-10"/>`);
const dbByLabel = (label) => CAREERS.find(c => c.label === label) || null;
const dbDay = (label) => state.completedSims.find(s => s.career === label) || null;
const dbAn = (label) => (/^(?!Uni)[AEIOU]/.test(label) ? "an " : "a ") + label;
const dbFirstName = () => esc((state.user?.name || "").trim().split(/\s+/)[0] || "there");
const dbReady = () => CAREERS.filter(c => SIM_READY.has(c.id));

// "" until pricing loads, so a button never reads "Unlock for …".
function dbPrice(id) {
  const p = priceDisplay(id);
  return p === "…" ? "" : esc(p);
}
const dbUnlockLabel = () => `Unlock the Compass${dbPrice("report") ? ` for ${dbPrice("report")}` : ""}`;

// A career has to clear the bar in match.js to be called a match. Below it, it's only the nearest thing.
const dbMatchWord = (c) => c.fit >= MATCH_SHOW ? "best match" : "closest match";

// One ruler for every day's score, from score.js. A day from before the scoring changed says so instead.
const dbTier = (day) => scoreIsNew(day) ? scoreFit(day.verdict.score) : { cls: "look", label: "Old score" };
// How well a career fits their answers has its own lines, from match.js.
const dbFitCls = (fit) => fit >= MATCH_SHOW ? "strong" : fit >= MATCH_LOOK ? "mixed" : fit >= MATCH_FAINT ? "look" : "not";
const dbFitWord = (fit) => fit >= MATCH_SHOW ? "Best match" : fit >= MATCH_LOOK ? "Worth a look" : "Not your fit"; // on the example reports
const DB_OLD_SCORE = "We've changed how days are scored, because the old way said too little about whether a job suits you.";

function dbStart(id) {
  const c = CAREERS.find(x => x.id === id);
  const s = c && loadScript(c);
  const first = s && (Array.isArray(s.scenes) ? s.scenes[0] : s.scenes[s.start]);
  return first ? first.time : "";
}

// Career picture: its scene if there is one, else its medal, else its initials.
function dbPic(id, label = "") {
  if (DB_ART[id]) return `<span class="db-pic"><img src="${LP_IMG}${DB_ART[id]}.webp" width="640" height="544" alt="" draggable="false"></span>`;
  const c = CAREERS.find(x => x.id === id);
  const world = DB_WORLDS.find(w => w.group === c?.group) || DB_WORLDS[0];
  const nth = CAREERS.filter(x => x.group === world.group && !DB_ART[x.id]).findIndex(x => x.id === id);
  const field = world.fields[Math.max(0, nth) % world.fields.length];
  return SIM_READY.has(id)
    ? `<span class="db-pic db-pic-medal" style="--field:${field}"><img src="${LP_IMG}medal-${id}.webp" width="280" height="280" alt="" draggable="false"></span>`
    : `<span class="db-pic db-pic-word" style="--field:${field === "#0b4954" ? "#b4dedd" : field}"><b>${esc((label || c?.label || "?").split(/[\s/]+/).map(w => w[0]).join("").slice(0, 2))}</b></span>`;
}
function dbCoin(id, label = "") {
  return SIM_READY.has(id)
    ? `<img class="db-coin" src="${LP_IMG}medal-${id}.webp" width="280" height="280" alt="">`
    : `<span class="db-coin db-coin-word" aria-hidden="true">${esc((label || "?")[0])}</span>`;
}
const dbQuizCoin = (key) => `<span class="db-qcoin" style="--coin:${DB_QUIZ[key].coin}">${dbIcon(DB_QUIZ[key].icon)}</span>`;
const dbBtn = (label, attrs, cls = "") => `<button class="eb-cta ${cls}" ${attrs}>${label}</button>`;
const dbText = (label, attrs) => `<button class="eb-textbtn" ${attrs}>${label}</button>`;
const dbGo = (screen) => `data-action="go" data-screen="${screen}"`;
const dbScore = (day) => lpScore(day.verdict.score, dbTier(day).cls);
const dbDayCap = (day, title = esc(day.career), word = dbTier(day).label) => lpScoreCap(title, word, dbScore(day));
const dbFitCap = (c) => lpScoreCap(esc(c.career), cap(dbMatchWord(c)), lpScore(c.fit, dbFitCls(c.fit)));

// Where the student is. Every screen reads from this one summary.
function dbProgress() {
  const quizzes = QUIZZES.map(q => {
    const total = quizAsks(q).length, left = quizLeft(q).length;
    return { key: q.key, title: q.title, short: DB_QUIZ[q.key].short, done: total - left, total, left, complete: quizDone(q) };
  });
  const done = quizzes.filter(q => q.complete).length;
  // Best fit first. Old scores used a different ruler, so they come after the new ones.
  const days = state.completedSims.slice().sort((a, b) => scoreIsNew(b) - scoreIsNew(a) || b.verdict.score - a.verdict.score);
  const latest = state.completedSims[state.completedSims.length - 1] || null;
  const owned = reportOwned();
  const now = state.report ? 0 : !owned && !days.length ? 1 : done < 5 || !owned ? 2 : 3;
  return { quizzes, done, days, latest, owned, now, next: quizzes.find(q => !q.complete) || null };
}

/* ---------- shell ---------- */
function renderDesk(inner) {
  const u = state.user || {};
  const tabs = DB_TABS.map(t => {
    const on = t.screen === state.screen || t.also.includes(state.screen);
    return `<button class="${on ? "on" : ""}" ${dbGo(t.screen)} ${on ? `aria-current="page"` : ""}>${dbIcon(t.icon)}<span>${t.label}</span></button>`;
  }).join("");
  return `
  <div class="eb db" data-db="${state.screen}">
    ${DB_FIELD}
    <div class="db-frame">
      <header class="db-top">
        <button class="eb-word" data-action="home" aria-label="The Early Builder, home">The Early Builder</button>
        <details class="db-me">
          <summary aria-label="Your account"><span>${esc((u.name || u.email || "?")[0].toUpperCase())}</span></summary>
          <div class="db-menu">
            <p><b>${esc(u.name || "Your account")}</b>${esc(u.email || "")}</p>
            <button data-action="open-palette">Search<kbd>⌘K</kbd></button>
            <button data-action="mailto-team">Get help</button>
            <button data-action="logout">Sign out</button>
          </div>
        </details>
      </header>
      <nav class="db-tabs" aria-label="Main">${tabs}</nav>
      <main class="db-main">${inner}</main>
      <footer class="db-foot">
        <span>© 2026 The Early Builder</span>
        <nav aria-label="Footer">
          <button data-action="mailto-suggest">Suggest a career</button>
          <button ${dbGo("privacy")}>Privacy</button>
          <button ${dbGo("terms")}>Terms</button>
          <button ${dbGo("refunds")}>Refunds</button>
          <button ${dbGo("disclaimer")}>Disclaimer</button>
        </nav>
      </footer>
    </div>
  </div>`;
}

/* ---------- the route: three stops from "I don't know" to an answer ---------- */
function dbDial() {
  return `<svg class="db-dial" viewBox="-74 -74 148 154" aria-hidden="true">
    <circle class="eb-dial-shadow" r="66" cy="7"/><circle class="eb-dial" r="66"/>
    ${Array.from({ length: 24 }, (_, i) => `<path class="eb-tick" d="M0 ${i % 6 ? -56 : -58} V ${i % 6 ? -51 : -46}" transform="rotate(${i * 15})"/>`).join("")}
    <g class="db-needle"><path class="eb-needle-n" d="M0 -42 L9 0 H-9Z"/><path class="eb-needle-s" d="M0 42 L9 0 H-9Z"/><circle class="eb-needle-c" r="5"/></g>
  </svg>`;
}

function dbRoute(p, live = true) {
  const best = p.days[0];
  const stops = [
    { title: "Live a day", done: p.days.length > 0, to: p.days.length ? "compare" : "careers",
      note: best ? (p.days.length === 1 ? `${esc(best.career)}, ${best.verdict.score}` : `${p.days.length} lived${scoreIsNew(best) ? `, best is ${best.verdict.score}` : ""}`) : "Pick a job and make its decisions for one day. The first is free." },
    { title: "Take five assessments", done: p.done === 5, to: "report",
      note: p.done === 5 ? "All five done" : p.done ? `${p.done} of 5 done` : "Short questions about what you like, want and struggle with." },
    { title: "Get your report", done: !!state.report, to: "report",
      note: state.report ? "Ready to read" : p.now === 3 ? "Ready to build" : "What fits you, what doesn't, and what to do next." },
  ];
  const now = live ? p.now : 1;
  const reach = state.report ? 4 : now;
  const segs = ["M-160 20 C -20 10, 50 116, 167 116", "M167 116 C 290 116, 360 186, 500 186", "M500 186 C 640 186, 720 116, 833 116", "M833 116 C 950 116, 1020 150, 1160 20"];
  return `
    <div class="db-route${live ? "" : " still"}">
      <svg class="db-road" viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true">
        ${segs.map(d => `<path class="db-road-bed" d="${d}"/>`).join("")}
        ${segs.map((d, i) => i < reach ? `<path class="db-road-lit" d="${d}"/>` : "").join("")}
      </svg>
      <ol>
        ${stops.map((s, i) => {
          const n = i + 1, here = live && n === now;
          const inner = `
            <span class="db-stop-coin">${n === 3 ? dbDial() : s.done ? DB_CHECK : n}</span>
            <span class="db-stop-text"><b>${s.title}</b><span>${s.note}</span></span>
            ${here ? `<span class="db-here">you're here</span>` : ""}`;
          const cls = `db-stop db-stop-${n}${s.done ? " done" : ""}${here ? " here" : ""}${!live ? " plain" : ""}`;
          return `<li class="${cls}">${live ? `<button ${dbGo(s.to)}>${inner}</button>` : `<div>${inner}</div>`}</li>`;
        }).join("")}
      </ol>
    </div>`;
}

/* ---------- career cards ---------- */
// The order careers are shown in: the world picked in onboarding first, then a mix.
function dbDeck() {
  const ready = dbReady().map(c => c.id);
  const world = DB_WORLDS.find(w => w.id === state.onboardingPath);
  const mine = world ? ready.filter(id => CAREERS.find(c => c.id === id).group === world.group).sort((a, b) => !!DB_ART[b] - !!DB_ART[a]) : [];
  return [...new Set([...mine, ...DB_MIX, ...ready])].filter(id => ready.includes(id));
}
function dbHand(size = 5) {
  const deck = dbDeck();
  return Array.from({ length: size }, (_, i) => deck[(_dbDeal * size + i) % deck.length]).map((id, i) => {
    const c = CAREERS.find(x => x.id === id), k = i - (size - 1) / 2;
    return `<li style="--k:${k};--a:${Math.abs(k)};--i:${i}"><button class="eb-pol db-pol" data-action="open-career" data-career-id="${id}">
      ${dbPic(id)}<span class="eb-pol-cap"><span>${esc(c.label)}</span><span>You clock in at ${esc(dbStart(id))}</span></span></button></li>`;
  }).join("");
}

function dbTile(c, recommended = false, hidden = false) {
  const day = dbDay(c.label), locked = !day && !simPlayable(c.id);
  return `<li data-tile data-group="${esc(c.group)}" data-find="${esc(`${c.label} ${c.plain} ${c.subgroup} ${c.group}`.toLowerCase())}" ${hidden ? "hidden" : ""}>
    <button class="db-tile${day ? " lived" : ""}" data-action="open-career" data-career-id="${c.id}">
      <span class="db-tile-top">${dbPic(c.id)}
        ${locked ? `<span class="db-tile-lock">${DB_LOCK}<span class="eb-sr">Locked</span></span>` : ""}
      </span>
      ${day ? `<span class="db-tile-row"><b>${esc(c.label)}</b><span class="eb-sr">Your score</span>${dbScore(day)}</span>` : `<b>${esc(c.label)}</b>`}<span class="db-tile-plain">${esc(c.plain)}</span>
      ${recommended && !day ? `<span class="db-tile-rec">Matches your answers</span>` : ""}
    </button></li>`;
}
function dbTileHidden(c) {
  if (state.careerFilter !== "All" && c.group !== state.careerFilter) return true;
  return !!_dbQuery && !`${c.label} ${c.plain} ${c.subgroup} ${c.group}`.toLowerCase().includes(_dbQuery);
}

/* ---------- Home ---------- */
function dbHero(p) {
  const split = (title, text, actions, art, cls = "") => `
    <section class="db-hero db-hero-split ${cls}">
      <div class="db-hero-copy"><h1 class="eb-h1">${title}</h1><p class="eb-lede">${text}</p><div class="db-actions">${actions}</div></div>
      <div class="db-hero-art">${art}</div>
    </section>`;
  const polaroid = (id, label, attrs, caption) => `<button class="eb-pol db-pol db-pol-big" ${attrs}>${dbPic(id, label)}${caption}</button>`;

  if (state.report) {
    const top = state.report.topCareers?.[0];
    const c = top && CAREERS.find(x => x.id === top.id);
    const canLive = c && SIM_READY.has(c.id) && !dbDay(c.label);
    return split(
      top ? `Your ${dbMatchWord(top)} is ${esc(top.career)}` : "Your report is ready",
      canLive ? "That's what your answers say. Read why, then live the day and see if it holds up." : "Your report has the reasons, the runners-up, and what to do about it in the next six months.",
      dbBtn("Open your report", dbGo("report")) + (canLive ? dbText(`Live a day as ${esc(dbAn(c.label))}`, `data-action="open-career" data-career-id="${c.id}"`) : dbText("Live another day", dbGo("careers"))),
      top ? polaroid(top.id, top.career, dbGo("report"), dbFitCap(top)) : dbDial());
  }
  if (p.owned && p.done === 5) {
    return split("Your report is ready to build", "All five assessments are in. Put them together with the days you've lived and see what fits.",
      dbBtn("Build my report", dbGo("report")), `<div class="db-hero-dial">${dbDial()}</div>`);
  }
  if (p.owned) {
    const titles = ["Five short assessments, then your report", "One down, four to go", "Two down, three to go", "Three down, two to go", "One assessment left"];
    return split(titles[p.done],
      `Next is “${esc(p.next.title)}” It takes about ${Math.max(2, Math.round(p.next.left / 7))} minutes, and there are no wrong answers.`,
      dbBtn(p.next.done ? "Carry on" : p.done ? "Start the next one" : "Start the first one", dbGo(`quiz:${p.next.key}`)) + (p.days.length ? "" : dbText("Live your free day first", dbGo("careers"))),
      dbAssessments(p, "db-assess-card"));
  }
  if (p.days.length) {
    const s = p.latest, c = dbByLabel(s.career), name = esc(s.career), { label, from } = dbTier(s);
    const title = { 80: `${name} looks like a really good fit`, 60: `${name} looks like a good fit`, 40: `${name} could go either way`, 0: `${name} isn't your fit` }[from] || `You lived a day as ${esc(dbAn(s.career))}`;
    return split(title,
      `That's one day${p.days.length > 1 ? " of the " + p.days.length + " you've lived" : ""}. The Compass finds out why: five short assessments, then one report that ranks ${CAREERS.length} careers for you.`,
      dbBtn(dbUnlockLabel(), `data-action="buy-report"`) + dbText("Live another day", dbGo("careers")),
      polaroid(c?.id, s.career, `data-action="open-verdict" data-career="${name}" aria-label="Read your ${name} verdict. You scored ${s.verdict.score}, ${label.toLowerCase()}"`, dbDayCap(s)));
  }
  return `
    <section class="db-hero db-hero-deal">
      <h1 class="eb-h1">Pick your first day</h1>
      <p class="eb-lede">Tap a career and do the job for one working day. It takes about five minutes, and this one's free.</p>
      <div class="db-table">
        <ul class="db-fan" data-fan>${dbHand()}</ul>
        ${lpNote("db-note-tap", "tap one,<br>you can't pick wrong", "M12 6 C 8 60, 60 92, 150 74", "M128 56 L152 74 L132 96", "0 0 164 104")}
      </div>
      <div class="db-actions db-deal-actions">
        <button class="db-chip" data-deal>Show me five more</button>
        <button class="db-chip" ${dbGo("careers")}>See all ${dbReady().length}</button>
      </div>
    </section>`;
}

function renderDashboard() {
  ensureEntitlements();
  const p = dbProgress();
  const picks = p.days.length || state.report ? dbSuggestions(p, 4) : [];
  return `
    ${dbHero(p)}
    <section class="eb-sheet db-sheet-teal db-route-sheet">
      <div class="db-wrap">
        <h2 class="eb-h2">${state.report ? "You made it to a real answer" : "Three stops to a real answer"}</h2>
        ${dbRoute(p)}
      </div>
    </section>
    ${picks.length ? `
    <section class="eb-sheet db-more">
      <div class="db-wrap">
        <div class="db-head-row"><h2 class="eb-h2">Try one of these next</h2><button class="db-chip" ${dbGo("careers")}>See all ${dbReady().length}</button></div>
        <ul class="db-tiles db-tiles-4">${picks.map(c => dbTile(c)).join("")}</ul>
      </div>
    </section>` : ""}`;
}

// What to live next: quiz matches first, then two picks off the last day lived, then a mix.
function dbSuggestions(p, n) {
  const ids = [...requiredSimsRemaining().map(r => r.id)];
  if (p.latest) ids.push(...getNextCareerSuggestions(p.latest.career, p.latest.verdict, 2).map(s => s.career.id));
  ids.push(...DB_MIX);
  return [...new Set(ids)].map(id => CAREERS.find(c => c.id === id)).filter(c => c && !dbDay(c.label)).slice(0, n);
}

/* ---------- Careers ---------- */
function renderCareers() {
  ensureEntitlements();
  // The old screen filtered by sub-field; anything that isn't a group means "All".
  if (!CAREER_GROUPS.includes(state.careerFilter)) state.careerFilter = "All";
  const ready = dbReady(), soon = CAREERS.filter(c => !SIM_READY.has(c.id));
  const rec = new Set(requiredSimsRemaining().map(r => r.id));
  const order = dbDeck().map(id => CAREERS.find(c => c.id === id)).sort((a, b) => rec.has(b.id) - rec.has(a.id));
  const locked = ready.filter(c => !dbDay(c.label) && !simPlayable(c.id)).length;
  const free = CAREERS.find(c => c.id === freeSimIdEffective());
  const shown = ready.filter(c => !dbTileHidden(c)).length;
  const status = !state.completedSims.length
    ? `<p class="eb-sub">Tap one to see what the day is like. Your first day is free.</p>`
    : locked
      ? `<p class="eb-sub">Your free day went to ${esc(free ? free.label : "your first career")}. ${dbPrice("sims_3") ? `Unlock three more for ${dbPrice("sims_3")}, or all of them for ${dbPrice("sims_all")}.` : "Unlock more whenever you like."}</p>${dbBtn("Unlock more days", `data-action="buy-sims"`, "eb-cta-sm")}`
      : `<p class="eb-sub">Every day is unlocked. Tap one to see what it's like.</p>`;
  return `
    <section class="db-page db-wrap">
      <div class="db-page-head"><h1 class="eb-h1">What do you want to try?</h1>${status}</div>
      <div class="db-filter">
        <label class="db-search">${dbIcon(`<circle cx="10.500" cy="10.500" r="6.500"/><path d="m20 20-4.700-4.700"/>`)}<span class="eb-sr">Search careers</span><input id="db-search" type="search" placeholder="Search ${ready.length} careers" autocomplete="off" value="${esc(_dbQuery)}"></label>
        <div class="db-groups" role="group" aria-label="Filter by field">
          ${["All", ...CAREER_GROUPS].map(g => {
            const w = DB_WORLDS.find(x => x.group === g);
            return `<button class="db-chip" data-group-pick="${esc(g)}" aria-pressed="${state.careerFilter === g}">${w ? `<i style="background:${w.coin}"></i>` : ""}${esc(g)}</button>`;
          }).join("")}
        </div>
      </div>
      <ul class="db-tiles" data-tiles>${order.map(c => dbTile(c, rec.has(c.id), dbTileHidden(c))).join("")}</ul>
      <div class="db-none" data-none ${shown ? "hidden" : ""}><p>Nothing matches that yet.</p>${dbText("Ask us to build it", `data-action="mailto-suggest"`)}</div>
    </section>
    <section class="eb-sheet db-sheet-mist" id="suggest-career">
      <div class="db-wrap db-soon">
        <div><h2 class="eb-h2">${soon.length} more on the way</h2><p class="eb-sub">Want one of these sooner, or one that isn't here? Tell us and it moves up the list.</p>${dbBtn("Suggest a career", `data-action="mailto-suggest"`, "eb-cta-sm")}</div>
        <ul>${soon.map(c => `<li title="${esc(c.plain)}">${esc(c.label)}</li>`).join("")}</ul>
      </div>
    </section>`;
}

// Details for one career. A native dialog, so Esc, focus and the backdrop just work.
function dbOpenPeek(id) {
  const root = document.querySelector(".db"), c = CAREERS.find(x => x.id === id);
  if (!root || !c) return;
  root.querySelector(".db-peek")?.remove();
  const day = dbDay(c.label), playable = simPlayable(c.id), free = !state.completedSims.length;
  const start = `data-action="start-sim" data-career-id="${c.id}"`;
  const actions = day
    ? dbBtn("Read your verdict", `data-action="open-verdict" data-career="${esc(c.label)}"`) + dbText(playable ? "Live it again" : "Unlock to live it again", start)
    : playable ? dbBtn(free ? "Start the day, it's free" : "Start the day", start)
    : dbBtn("Unlock this day", start) + (dbPrice("sims_3") ? `<span class="db-peek-price">Three days for ${dbPrice("sims_3")}</span>` : "");
  const el = document.createElement("dialog");
  el.className = "db-peek";
  el.setAttribute("aria-labelledby", "db-peek-title");
  el.innerHTML = `
    <div class="db-peek-in">
      <form method="dialog"><button class="db-x" aria-label="Close">${dbIcon(`<path d="M6 6l12 12M18 6 6 18"/>`)}</button></form>
      <div class="db-peek-art"><div class="eb-pol db-pol">${dbPic(c.id)}${day ? dbDayCap(day, dbTier(day).label, "Your score") : `<span class="eb-pol-cap"><span>You clock in at ${esc(dbStart(c.id))}</span></span>`}</div></div>
      <div class="db-peek-copy">
        <h2 class="eb-h2" id="db-peek-title">${esc(c.label)}</h2>
        <p class="db-peek-plain">${esc(c.plain)}</p>
        ${playable
          ? `<p class="db-peek-rule">There are no right answers. Pick what you'd really do.</p>` // the day itself opens on the brief
          : `<div class="db-peek-brief"><b>Your day</b><p>${esc(plBrief(loadScript(c)))}</p></div>`}
        <div class="db-actions">${actions}</div>
      </div>
    </div>`;
  root.append(el);
  _dbPeek = id;
  el.addEventListener("click", (e) => { if (e.target === el) el.close(); });
  el.addEventListener("close", () => { _dbPeek = null; el.remove(); });
  el.showModal();
}

/* ---------- Results ---------- */
function dbCompare(days) {
  const [winner, runnerUp] = days, name = winner.career, other = runnerUp.career;
  if (winner.verdict.score < 40) return { read: `None of your days fit you yet. ${name} came closest. Try something very different next.`, next: null };
  // With 20 points between them, the higher one really is the better fit about four times in five. Under 10 it's close to a coin flip.
  const gap = winner.verdict.score - runnerUp.verdict.score;
  const read = gap >= 20
    ? `${name} stands out, ${gap} points ahead of ${other}. Your picks fit it better than any other day you've lived.`
    : gap >= 10
      ? `${name} came out on top, but ${other} isn't far behind. One day each can't settle it.`
      : `${name} and ${other} are too close to call. So trust the other signal: which day did you actually enjoy?`;
  const next = {
    money: `Look up what people in this job earn five and ten years in. Not the top 1%, the middle.`,
    impact: `Volunteer or shadow someone in this job for a week. See if the daily impact matches what you're imagining.`,
    freedom: `Spend one month on a self-directed project close to this job, with no outside deadlines. See if you rise to it.`,
    prestige: `Interview two people who do this job. Ask what the impressive version of it looks like day to day.`,
    stability: `Look up the usual career ladder: years to each level, and ways out. Make sure the middle looks livable.`,
    growth: `Pick one core skill and give it 90 days. See if you stay curious once it stops being new.`,
    balance: `Shadow someone senior. Watch what time they actually leave, and notice their weekends.`,
    creativity_val: `Make one portfolio piece in the next three months and share it. Keep track of the real feedback.`,
  }[topKeys(scoreDimensions().values, 1)[0]] || `Talk to three people who do this job. Ask what they wish they'd known at 15.`;
  return { read, next };
}

function renderCompare() {
  ensureEntitlements();
  const { days } = dbProgress();
  if (!days.length) {
    return `
      <section class="db-page db-wrap db-empty">
        <h1 class="eb-h1">No days lived yet</h1>
        <p class="eb-lede">Live a day in any career and your score lands here, with the reasons behind it. Try one of these.</p>
        <ul class="db-fan">${dbHand(3)}</ul>
        ${dbBtn("See all careers", dbGo("careers"))}
      </section>`;
  }
  const fresh = days.filter(scoreIsNew), old = days.slice(fresh.length); // the new ones come first
  const cmp = fresh.length > 1 ? dbCompare(fresh) : null;
  const rank = (list) => `
      <ol class="db-rank">
        ${list.map((s, i) => {
          const c = dbByLabel(s.career), t = dbTier(s);
          return `<li><button class="${t.cls}" data-action="open-verdict" data-career="${esc(s.career)}" style="--score:${s.verdict.score};--i:${i}">
            <span class="db-rank-fill"></span>
            ${dbCoin(c?.id, s.career)}
            <span class="db-rank-name"><b>${esc(s.career)}</b><span>${t.label}</span></span>
            <span class="db-rank-score">${s.verdict.score}</span></button></li>`;
        }).join("")}
      </ol>`;
  const again = `${DB_OLD_SCORE} Open one and live it again to get your new score.`;
  return `
    <section class="db-page db-wrap">
      <div class="db-page-head"><h1 class="eb-h1">${!fresh.length ? "Your days need a new score" : fresh.length > 1 ? "Your days, ranked" : "Your first day"}</h1>
        <p class="eb-sub">${!fresh.length ? again : fresh.length > 1 ? "Best fit first. Tap any day to read its verdict again." : "Tap it to read the verdict again."}</p></div>
      ${rank(fresh.length ? fresh : old)}
      ${cmp ? `
        <div class="${cmp.next ? "db-two" : ""}">
          <div class="db-panel"><h2>What this tells you</h2><p>${esc(cmp.read)}</p></div>
          ${cmp.next ? `<div class="db-panel lime"><h2>Test ${esc(fresh[0].career)} for real</h2><p>${esc(cmp.next)}</p></div>` : ""}
        </div>
        <div class="db-actions">${dbBtn("Live another day", dbGo("careers"))}</div>` : fresh.length ? `
        <div class="db-panel db-panel-row"><div><h2>One day isn't a pattern</h2><p>Live a second one, ideally something very different, and you'll see them side by side here.</p></div>${dbBtn("Live another day", dbGo("careers"))}</div>` : ""}
      ${fresh.length && old.length ? `<div class="db-page-head db-old"><h2 class="eb-h2">Scored the old way</h2><p class="eb-sub">${again}</p></div>${rank(old)}` : ""}
    </section>`;
}

/* ---------- Verdict for one day ---------- */
function renderVerdict() {
  const lv = state.lastVerdict;
  if (!lv) { state.screen = "compare"; return renderCompare(); }
  const { career, verdict: v } = lv, c = dbByLabel(career), fresh = scoreIsNew(lv), about = CAREER_INSIGHTS[c.id];
  const next = dbSuggestions({ latest: lv }, 4);
  const seg = (n, cls, label) => n ? `<li class="${cls}" style="flex:${n}"><b>${n}</b>${label}</li>` : "";
  const list = (items, mark, most) => `<ul class="db-marks ${mark}">${items.slice(0, most).map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const moment = (m) => `<div><b>${esc(m.time)} <span class="eb-tag ${m.kind}">${m.kind === "good" ? "Fits the job" : "Leans away"}</span></b><p>You chose “${esc(m.choice)}” ${esc(m.text)}</p></div>`;
  // The picks behind the verdict come first: the ones that fit for a good score, the ones that didn't for a low one.
  const moments = fresh ? (v.score >= 40 ? [...v.moments.fits, ...v.moments.away] : [...v.moments.away, ...v.moments.fits]) : [];
  return `
    <section class="db-hero db-hero-split db-verdict">
      <div class="db-hero-copy">
        <h1 class="eb-h1">${fresh ? scoreFit(v.score).headline : "This one needs a new score"}</h1>
        <p class="eb-lede">${fresh ? esc(v.read) : `${DB_OLD_SCORE} Live it again to get your new one.`}</p>
        ${fresh ? `<div class="db-tally"><p>Your ${v.tally.total} decisions</p><ul>${seg(v.tally.good, "good", "fit the job")}${seg(v.tally.neutral, "mid", "in between")}${seg(v.tally.bad, "bad", "leaned away")}</ul></div>`
          : `<div class="db-actions">${dbBtn("Live it again", `data-action="start-sim" data-career-id="${c.id}"`)}</div>`}
      </div>
      <div class="db-hero-art"><div class="eb-pol db-pol db-pol-big">${dbPic(c.id, career)}${dbDayCap(lv)}</div></div>
    </section>
    <section class="db-wrap db-stack">
      ${fresh ? `
      <div class="db-block"><h2 class="eb-h2">Why you got ${v.score}</h2>
        ${v.wanted.length ? `<div class="db-panel db-wanted"><h3>What this job wants most, and how often you picked it</h3>
          <ul class="db-bars">${v.wanted.map(w => `<li><span>${esc(cap(w.want))}</span><span class="db-bar"><i style="width:${w.did / w.of * 100}%"></i></span><b>${w.did} of ${w.of}</b></li>`).join("")}</ul></div>` : ""}
        <div class="db-reasons">${moments.map(moment).join("")}${v.answers ? `<div><b>What your answers said</b><p>${esc(v.answers)}</p></div>` : ""}</div>
        <details class="db-fold"><summary>How the score is worked out</summary><p>${SCORE_HOW}</p></details>
      </div>` : ""}
      <div class="db-two">
        <div class="db-panel lime"><h2>The best parts of this job</h2>${list(about.energized, "plus", 4)}</div>
        <div class="db-panel coral"><h2>The hard parts</h2>${list(about.drained, "minus", 4)}</div>
      </div>
      <div class="db-block"><h2 class="eb-h2">What the job is really like</h2>
        <p class="db-prose">${esc(about.reality)}</p><p class="db-prose"><b>Best fit for:</b> ${esc(about.fitFor)}</p></div>
      <div class="db-block"><h2 class="eb-h2">If you go for it</h2>
        <div class="db-two"><div class="db-panel"><h3>Do</h3>${list(about.dos, "plus", 5)}</div><div class="db-panel"><h3>Don't</h3>${list(about.donts, "minus", 5)}</div></div></div>
    </section>
    <section class="eb-sheet db-sheet-teal db-next">
      <div class="db-wrap">
        <div class="db-head-row"><h2 class="eb-h2">See how another day compares</h2>
          <div class="db-actions">${dbBtn("All your results", dbGo("compare"), "eb-cta-sm")}</div></div>
        ${next.length ? `<ul class="db-tiles db-tiles-4">${next.map(n => dbTile(n)).join("")}</ul>` : ""}
      </div>
    </section>`;
}

/* ---------- Compass: the five assessments, then the report ---------- */
function dbAssessments(p, cls = "") {
  return `<ol class="db-assess ${cls}">
    ${p.quizzes.map(q => {
      const now = p.owned && p.next && q.key === p.next.key;
      const attrs = !p.owned && !q.complete ? `data-action="buy-report"` : dbGo(q.complete ? `quiz-result:${q.key}` : `quiz:${q.key}`);
      const status = q.complete ? "See what it says" : q.done ? `${q.done} of ${q.total} answered` : `${q.total} questions`;
      return `<li><button class="${q.complete ? "done" : ""}${now ? " now" : ""}" ${attrs}>
        ${dbQuizCoin(q.key)}<span><b>${esc(q.title)}</b><span>${status}</span></span>
        <i>${q.complete ? DB_CHECK : !p.owned ? DB_LOCK : LP_CHEV}</i></button></li>`;
    }).join("")}
  </ol>`;
}

function renderReport() {
  ensureEntitlements();
  const p = dbProgress();
  if (state.reportLoading) {
    return `<section class="db-page db-wrap db-empty db-building"><div class="db-hero-dial">${dbDial()}</div><h1 class="eb-h1">Building your report</h1><p class="eb-lede">Reading your answers and the days you've lived.</p></section>`;
  }
  if (state.report) return dbReport(state.report);

  if (!p.owned) {
    const all = p.done === 5;
    return `
      <section class="db-hero db-hero-split db-pitch">
        <div class="db-hero-copy">
          <h1 class="eb-h1">${all ? "Your answers are in" : "Find out what fits you, and why"}</h1>
          <p class="eb-lede">${all ? "Unlock your report to see your best matches, what to avoid, and what to do next." : `Answer five short assessments, about 15 minutes in all. You get one report that ranks ${CAREERS.length} careers for you, names the ones to avoid, and plans your next six months.`}</p>
          <div class="db-actions">${dbBtn(dbUnlockLabel(), `data-action="buy-report"`)}<span class="db-fine">One payment, yours for good</span></div>
        </div>
        <div class="db-hero-art db-sample" role="img" aria-label="An example report">
          <img src="${LP_IMG}coins.webp" width="1000" height="1240" alt="">
          <div class="eb-ui db-sample-fit"><b>Career fit</b><p>Example</p>${LP_FITS.map(([id, s]) => `<div class="eb-fit">${dbCoin(id)}<span>${esc(lpCareer(id).label)}<small>${dbFitWord(s)}</small></span><b>${s}</b></div>`).join("")}</div>
        </div>
      </section>
      <section class="eb-sheet db-sheet-teal"><div class="db-wrap db-split-list"><div><h2 class="eb-h2">The five assessments</h2><p class="eb-sub">Do them in any order. Stop whenever you like, your answers are saved.</p></div>${dbAssessments(p)}</div></section>`;
  }

  if (p.done < 5) {
    const titles = ["Five short assessments, then your report", "Four to go, then your report", "Three to go, then your report", "Two to go, then your report", "Last one, then your report"];
    return `
      <section class="db-page db-wrap db-split-list">
        <div class="db-stick"><h1 class="eb-h1">${titles[p.done]}</h1>
          <p class="eb-lede">Answer honestly, not impressively. You can stop any time and your answers are saved.</p>
          <div class="db-actions">${dbBtn(p.next.done ? "Carry on" : p.done ? "Start the next one" : "Start the first one", dbGo(`quiz:${p.next.key}`))}</div></div>
        ${dbAssessments(p)}
      </section>`;
  }

  const picks = requiredSimsRemaining().map(r => CAREERS.find(c => c.id === r.id));
  return `
    <section class="db-page db-wrap db-empty">
      <div class="db-hero-dial">${dbDial()}</div>
      <h1 class="eb-h1">All five are in</h1>
      <p class="eb-lede">Your report is ready to build.</p>
      ${state.reportError ? `<p class="db-error" role="alert">${esc(state.reportError)}</p>` : ""}
      ${dbBtn("Build my report", `data-action="generate-report"`)}
    </section>
    ${picks.length ? `<section class="eb-sheet db-sheet-mist"><div class="db-wrap"><div class="db-head-row"><div><h2 class="eb-h2">Want it sharper?</h2><p class="eb-sub">Your answers point here. Live a day first and the report counts it.</p></div></div><ul class="db-tiles db-tiles-2">${picks.map(c => dbTile(c, true)).join("")}</ul></div></section>` : ""}`;
}

function dbRadar(axes) {
  const cx = 290, cy = 190, R = 136, N = axes.length;
  const pt = (i, r) => { const a = (-90 + i * 360 / N) * Math.PI / 180; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r].map(n => +n.toFixed(1)); };
  const ring = (f) => `<polygon class="ring" points="${axes.map((_, i) => pt(i, R * f).join()).join(" ")}"/>`;
  return `<svg class="db-radar" viewBox="0 0 580 370" role="img" aria-label="${esc(axes.map(a => `${a.label} ${a.score}`).join(", "))}">
    ${[1, .75, .5, .25].map(ring).join("")}
    ${axes.map((_, i) => `<line x1="${cx}" y1="${cy}" x2="${pt(i, R)[0]}" y2="${pt(i, R)[1]}"/>`).join("")}
    <polygon class="shape" points="${axes.map((a, i) => pt(i, R * a.score / 100).join()).join(" ")}"/>
    ${axes.map((a, i) => { const [x, y] = pt(i, R * a.score / 100); return `<circle cx="${x}" cy="${y}" r="6"/>`; }).join("")}
    ${axes.map((a, i) => { const [x, y] = pt(i, R + 26); return `<text x="${x}" y="${y}" text-anchor="${Math.abs(x - cx) < 8 ? "middle" : x > cx ? "start" : "end"}" dominant-baseline="middle">${esc(a.label)}<tspan dx="6">${a.score}</tspan></text>`; }).join("")}
  </svg>`;
}
const dbBars = (bars) => `<ul class="db-bars">${bars.map(b => `<li><span>${esc(b.label)}</span><span class="db-bar"><i style="width:${Math.max(4, b.score)}%"></i></span><b>${b.score}</b></li>`).join("")}</ul>`;

function dbReport(r) {
  const u = state.user || {}, sim = r.simInsights, best = r.topCareers[0];
  const top = (key) => (r.quizBreakdown || []).find(q => q.key === key)?.bars?.[0];
  const tops = [["Top strength", top("strengths")], ["Top interest", top("interests")], ["Top value", top("values")]];
  const li = (a) => (a || []).map(x => `<li>${esc(x)}</li>`).join("");
  const badge = { "quiz-loved-day-didnt": ["Moved down a little", "mid"], "quiz-underdog-day-clicked": ["Moved up a little", "good"], "aligned-strong": ["Both agree", "good"], "aligned-weak": ["Both say no", "bad"], "old-score": ["Old score", "mid"] };
  // Clear matches and near misses never share a heading. With no clear match, the nearest ones stand on their own.
  const clear = best && best.fit >= MATCH_SHOW, matches = clear ? r.topCareers.filter(c => c.fit >= MATCH_SHOW) : r.topCareers, near = r.topCareers.slice(matches.length);
  const matchTitle = !clear ? "The closest matches" : matches.length > 1 ? `Your ${matches.length} best matches` : "Your best match";
  const news = dbProgress().quizzes.filter(q => q.left), newCount = news.reduce((n, q) => n + q.left, 0);
  const sections = [["db-r-match", !clear ? "Closest matches" : matches.length > 1 ? "Best matches" : "Best match"], near.length && ["db-r-near", "Worth a look"], r.avoid?.length && ["db-r-avoid", "Avoid"], sim && ["db-r-days", "Your days"], ["db-r-why", "The evidence"], (r.patterns?.length || r.contrasts?.length) && ["db-r-pattern", "Patterns"], ["db-r-plan", "Next six months"]].filter(Boolean);
  const made = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  const matchCard = (c, open) => {
    const live = SIM_READY.has(c.id) && !dbDay(c.career);
    return `<li>
      <div class="db-match-pic">${dbPic(c.id, c.career)}</div>
      <div class="db-match-copy">
        <div class="db-match-head"><div><h3>${esc(c.career)}</h3><p class="db-match-field">${esc(c.subgroup || c.group || "")}</p></div><span class="eb-sr">Fit</span>${lpScore(c.fit, dbFitCls(c.fit))}</div>
        <p>${esc(c.why)}</p>
        <details class="db-fold" ${open ? "open" : ""}><summary>What it's really like</summary>
          ${c.reality ? `<p>${esc(c.reality)}</p>` : ""}
          <div class="db-dos">${c.dos?.length ? `<div><b>Do</b><ul class="db-marks plus">${li(c.dos)}</ul></div>` : ""}${c.donts?.length ? `<div><b>Don't</b><ul class="db-marks minus">${li(c.donts)}</ul></div>` : ""}</div></details>
        <div class="db-match-act db-no-print">${live ? `<button class="db-chip solid" data-action="open-career" data-career-id="${esc(c.id)}">Live this day</button>` : ""}<button class="db-chip" data-action="dismiss-career" data-career-id="${esc(c.id)}" title="Hides it and ranks similar careers lower">Not for me</button></div>
      </div></li>`;
  };
  return `
    <article class="db-report">
      <header class="db-wrap db-r-cover">
        <div class="db-r-intro"><h1 class="eb-h1">${esc(r.headline)}</h1>
        <p class="eb-lede">${esc(r.profile)}</p>
        <p class="db-r-for db-print-only">${esc([u.name || u.email, u.grade && `Grade ${u.grade}`, made].filter(Boolean).join(", "))}</p>
        <div class="db-actions db-no-print">${dbBtn("Print or save as PDF", `data-action="print"`, "eb-cta-sm")}${dbText("Rebuild it", `data-action="regenerate-report"`)}</div></div>
        ${best ? `<div class="db-hero-art"><button class="eb-pol db-pol db-pol-big" data-action="scroll" data-target="db-r-match">${dbPic(best.id, best.career)}${dbFitCap(best)}</button></div>` : ""}
        <nav class="db-r-nav db-no-print" aria-label="In this report">${sections.map(([id, l]) => `<button class="db-chip" data-action="scroll" data-target="${id}">${l}</button>`).join("")}</nav>
      </header>

      <section class="db-wrap db-r-snap">
        <div class="db-r-radar">${r.compass?.length ? dbRadar(r.compass) : ""}</div>
        <div class="db-r-tops">
          ${tops.map(([k, b]) => b?.score >= SAID_YES ? `<div><span>${k}</span><b>${esc(b.label)}</b><i>${b.score}</i></div>` : `<div><span>${k}</span><b>Nothing stands out yet</b></div>`).join("")}
        </div>
        <div class="db-two">
          <div class="db-panel lime"><h2>Lean on</h2><ul class="db-marks plus">${li(r.superpowers)}</ul></div>
          <div class="db-panel amber"><h2>Watch for</h2><ul class="db-marks minus">${li(r.watchouts)}</ul></div>
        </div>
      </section>

      <section class="db-wrap db-r-sec" id="db-r-match">
        <h2 class="eb-h2">${matchTitle}</h2>
        <p class="eb-sub">${clear ? `The number shows how well a job fits your answers, out of 100. ${MATCH_SHOW} or more is a clear match.` : best && best.fit < MATCH_FAINT ? "Your answers don't point to any job yet, so all of these scored low. Live a day or two, or answer the questions again and lean a little either way." : "Nothing came out as a clear yes, and that's normal this early. Treat these as places to start looking."}</p>
        ${newCount ? `<div class="db-panel db-panel-row db-no-print"><p>We've added ${newCount} question${newCount > 1 ? "s" : ""} since you answered. Your report works without ${newCount > 1 ? "them" : "it"}, but it gets more accurate with ${newCount > 1 ? "them" : "it"}.</p>${dbBtn(newCount > 1 ? "Answer the new questions" : "Answer the new question", dbGo(`quiz:${news[0].key}`), "eb-cta-sm")}</div>` : ""}
        <ol class="db-matches">${matches.map((c, i) => matchCard(c, !i)).join("")}</ol>
        ${r.dismissedCareers?.length ? `<p class="db-hidden-note db-no-print">You hid ${esc(r.dismissedCareers.map(d => d.career).join(", "))}. ${dbText(r.dismissedCareers.length > 1 ? "Bring them back" : "Bring it back", `data-action="restore-dismissed"`)}</p>` : ""}
      </section>

      ${near.length ? `
      <section class="db-wrap db-r-sec" id="db-r-near"><h2 class="eb-h2">Also worth a look</h2>
        <p class="eb-sub">${near.length > 1 ? "These scored lower, so they aren't clear matches. Look into them" : "This one scored lower, so it isn't a clear match. Look into it"} before you decide.</p>
        <ol class="db-matches">${near.map(c => matchCard(c)).join("")}</ol></section>` : ""}

      ${r.avoid?.length ? `
      <section class="db-wrap db-r-sec" id="db-r-avoid"><h2 class="eb-h2">Careers that would wear you down</h2>
        <ul class="db-lines">${r.avoid.map(a => `<li><h3>${esc(a.career)}</h3><p>${esc(a.why)}</p></li>`).join("")}</ul></section>` : ""}

      ${sim ? `
      <section class="db-wrap db-r-sec" id="db-r-days"><h2 class="eb-h2">What your days added</h2>
        <p class="db-prose">${esc(sim.read)}</p>
        ${sim.comparisons?.length ? `<ul class="db-lines">${sim.comparisons.map(c => { const [w, cls] = badge[c.verdict] || ["In between", "mid"]; return `<li><h3>${esc(c.career)} <span class="eb-tag ${cls}">${w}</span></h3><p>${esc(c.note)}</p></li>`; }).join("")}</ul>` : ""}
      </section>` : ""}

      ${r.quizBreakdown?.length ? `
      <section class="db-wrap db-r-sec" id="db-r-why"><h2 class="eb-h2">What you told us</h2>
        <p class="eb-sub">Each number is out of 100 and counts every answer that speaks to it. Answers that disagree pull it down.</p>
        <div class="db-evidence">${r.quizBreakdown.map(q => `
          <div class="db-panel"><h3>${dbQuizCoin(q.key)}${esc(q.title)}</h3>
            ${q.bars?.length ? dbBars(q.bars) : q.picks?.length ? `<ul class="db-picks">${li(q.picks)}</ul>` : `<p>${esc(q.lead)}</p>`}
            <p>${esc(q.takeaway)}</p>
            <button class="eb-textbtn db-no-print" ${dbGo(`quiz-result:${q.key}`)}>See your answers</button></div>`).join("")}</div>
      </section>` : ""}

      ${r.patterns?.length || r.contrasts?.length ? `
      <section class="db-wrap db-r-sec" id="db-r-pattern"><h2 class="eb-h2">Patterns that kept showing up</h2>
        <ul class="db-lines">${(r.patterns || []).map(x => `<li><h3>${esc(x.title)}</h3><p>${esc(x.detail)}</p></li>`).join("")}</ul>
        ${r.contrasts?.length ? `<div class="db-panel lilac"><h3>Where you pull two ways</h3><ul class="db-marks both">${li(r.contrasts)}</ul></div>` : ""}
      </section>` : ""}

      <section class="eb-sheet db-sheet-teal db-r-plan" id="db-r-plan"><div class="db-wrap">
        <h2 class="eb-h2">Your next six months</h2>
        <ol>${(r.sixMonthPlan || []).map((x, i) => `<li><span class="eb-num">${i + 1}</span><p>${esc(x)}</p></li>`).join("")}</ol>
        <div class="db-actions db-no-print">${dbBtn("Live another day", dbGo("careers"))}</div>
      </div></section>
    </article>`;
}

/* ---------- One assessment's result ---------- */
function renderQuizResult() {
  const key = state.currentQuiz, quiz = QUIZZES.find(q => q.key === key);
  if (!quiz) { state.screen = "report"; return renderReport(); }
  const answers = state.quizAnswers[key] || {};
  if (!quizDone(quiz)) { state.screen = "report"; return renderReport(); }
  const dims = Object.entries(scoreSingleQuiz(key)).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  const take = quizTakeawayFor(key, dims);
  const label = (d) => cap(DIM_LABELS[key]?.[d] || d.replace(/_/g, " "));
  const picks = quiz.binary ? quiz.items.map((it, i) => it.opts.find(o => o.tag === answers[i])?.label).filter(Boolean) : null;
  const given = quiz.items.map((it, i) => [it, answers[i]]).filter(([, a]) => a !== undefined);
  return `
    <section class="db-page db-wrap">
      <button class="db-back" ${dbGo("report")}>${LP_CHEV}Compass</button>
      <div class="db-page-head db-qr-head">${dbQuizCoin(key)}<div><h1 class="eb-h1">${esc(take.headline)}</h1><p class="eb-lede">${esc(take.body)}</p></div></div>
      <div class="db-panel"><h2>${esc(quiz.title)}</h2>${picks ? `<ul class="db-picks">${picks.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : dims.length ? dbBars(dims.map(([d, score]) => ({ label: label(d), score }))) : `<p>Most of your answers landed in the middle, so nothing stood out.</p>`}${!picks && quizzesDone() < QUIZZES.length ? `<p>These numbers can still move. Your answers in the other assessments count towards them too.</p>` : ""}</div>
      <details class="db-fold db-answers"><summary>Your ${given.length} answers</summary>
        <ol>${given.map(([it, a]) => `<li><span>${esc(it.q)}</span><b>${esc(quiz.binary ? it.opts.find(o => o.tag === a)?.label || "" : quiz.scale[a] || "")}</b></li>`).join("")}</ol></details>
      <div class="db-actions">${dbBtn(state.report ? "Back to your report" : "Back to the Compass", dbGo("report"))}${dbText("Retake this one", `data-action="retake-quiz" data-key="${key}"`)}</div>
    </section>`;
}

/* ---------- Onboarding ----------
   Two quick panes for a new account. The first shows the same three stops Home
   uses, so the dashboard is already familiar; the second picks which cards Home
   deals. `onboardingPath` holds that choice, `onboardingStep` the pane. */
function renderWelcome() {
  const step = state.onboardingStep === 1 ? 1 : 0;
  const pane = step === 0 ? `
      <h1 class="eb-h1">Hey ${dbFirstName()}, here's the plan</h1>
      ${dbRoute({ days: [], done: 0, now: 1 }, false)}
      <div class="db-actions">${dbBtn("Sounds good", `data-action="onboard-next"`)}</div>` : `
      <h1 class="eb-h1">What sounds least boring?</h1>
      <p class="eb-lede">You're not signing up for anything. It just decides which careers we show you first.</p>
      <ul class="db-worlds">${DB_WORLDS.map((w, i) => `<li style="--k:${i - 1.5}"><button class="eb-pol db-pol" data-action="onboard-pick" data-path="${w.id}">${dbPic(w.art)}<span class="db-world-cap"><b>${esc(w.group)}</b><span>${w.ask}</span></span></button></li>`).join("")}</ul>
      <div class="db-actions"><button class="db-chip" data-action="onboard-back">Back</button><button class="db-chip" data-action="onboard-pick" data-path="mix">No idea, mix it up</button></div>`;
  return `
  <div class="eb db db-welcome" data-step="${step}">
    ${DB_FIELD}
    <div class="db-frame">
      ${lpScallops("on-paper", [[205,185,232],[170,600,212],[470,930,205],[890,985,190],[1235,735,218],[1245,330,190],[985,-35,215],[600,-90,205],[-40,890,180],[1440,960,200]])}
      <header class="db-top"><span class="eb-word">The Early Builder</span><button class="eb-textbtn" data-action="onboard-skip">Skip</button></header>
      <main class="db-welcome-pane">${pane}</main>
    </div>
  </div>`;
}

// Onboarding is over once they've done something real.
function advanceOnboarding() {
  if (state.onboarded) return;
  if (state.completedSims.length || quizzesDone()) {
    state.onboarded = true;
    trackEvent("onboarding_complete");
    persist();
  }
}

/* ---------- behaviour ---------- */
// Called by the router right after the markup lands in #app (before paint).
function mountDesk() {
  const root = document.querySelector(".db");
  if (!root) { _dbLast = null; return; }
  const here = root.dataset.db || `welcome-${root.dataset.step}`;
  if (_dbLast !== here) { root.classList.add("db-enter"); _dbPeek = null; }
  _dbLast = here;
  const note = root.querySelector(".db-note-tap");
  if (note) requestAnimationFrame(() => note.classList.add("in"));
  if (_dbPeek && !state.palette) dbOpenPeek(_dbPeek); // a background redraw shouldn't close what they're reading
}

function dbApplyFilter() {
  let shown = 0;
  document.querySelectorAll("[data-tiles] [data-tile]").forEach(el => {
    const hide = (state.careerFilter !== "All" && el.dataset.group !== state.careerFilter) || (!!_dbQuery && !el.dataset.find.includes(_dbQuery));
    el.hidden = hide;
    if (!hide) shown++;
  });
  const none = document.querySelector("[data-none]");
  if (none) none.hidden = shown > 0;
  document.querySelectorAll("[data-group-pick]").forEach(b => b.setAttribute("aria-pressed", b.dataset.groupPick === state.careerFilter));
}

// A printed report shouldn't hide anything behind a fold.
addEventListener("beforeprint", () => document.querySelectorAll(".db-report details:not([open])").forEach(d => { d.open = true; d.dataset.shut = ""; }));
addEventListener("afterprint", () => document.querySelectorAll(".db-report details[data-shut]").forEach(d => { d.open = false; delete d.dataset.shut; }));

document.addEventListener("input", (e) => {
  if (e.target.id !== "db-search") return;
  _dbQuery = e.target.value.trim().toLowerCase();
  dbApplyFilter();
});

// Registered before app.js's own click handler, which runs the data-action.
document.addEventListener("click", (e) => {
  document.querySelectorAll(".db-me[open]").forEach(d => { if (!d.contains(e.target) || e.target.closest("[data-action]")) d.open = false; });
  if (e.target.closest(".db-peek [data-action]")) _dbPeek = null;
  const group = e.target.closest("[data-group-pick]");
  if (group) { state.careerFilter = group.dataset.groupPick; dbApplyFilter(); return; }
  if (e.target.closest("[data-deal]")) {
    _dbDeal++;
    const fan = document.querySelector("[data-fan]");
    fan.innerHTML = dbHand();
    fan.scrollLeft = 0;
    fan.classList.remove("deal");
    void fan.offsetWidth; // restart the deal animation
    fan.classList.add("deal");
  }
});
