/* ============================================================
   LANDING PAGE
   Markup + behaviour for the signed-out home screen only. Loaded before
   app.js, which calls renderLanding() / mountLanding() from its router and
   supplies CAREERS, SIM_READY, SIM_SCRIPTS, state and esc() at call time.
   Styles live in landing.css, scoped under .eb.
   ============================================================ */

const LP_IMG = "assets/landing/";

// Hero stickers. `moment` is a real beat from that career's simulation.
const LP_STICKERS = [
  { id: "chef",     img: "chef",     moment: "9:00 AM. The sea bass isn't fresh." },
  { id: "astro",    img: "astro",    moment: "7:00 PM. The telescope opens." },
  { id: "robot",    img: "robot",    moment: "9:50 AM. The sensor is reading short." },
  { id: "pilot",    img: "pilot",    moment: "7:45 AM. A warning light blinks once." },
];

const LP_FAQ = [
  ["What happens in a simulation?", "You get dropped into one working day, hour by hour. Things go wrong, you pick what to do, and the clock keeps moving. It takes about five minutes, and you get a verdict at the end."],
  ["Is it free?", "Your first simulation is free, verdict included. More simulations and the Compass (five assessments plus your full report) are one-time purchases, priced for your country."],
  ["What if I have no idea what I want?", "Then you're who this is for. Pick whatever sounds least boring and live the day. A bad day tells you as much as a good one."],
  ["What does a low score mean?", "That the job asks for things you don't lean towards. It isn't a grade. Finding that out here costs you five minutes instead of a degree."],
  ["Can I show it to my parents?", "Yes. The Compass is one report you can hand to your parents or bring to a school counselor."],
  ["Is this career advice?", "No. It's a mirror, not a magic wand. A whole day squeezed into five minutes leaves things out, so use it to ask better questions and talk to people who do the job."],
];

// Example scores for a made-up student, here and wherever the report is for sale.
const LP_FITS = [["director", 88], ["chef", 71], ["ib", 27]];

let _lpPick = null;       // which option the visitor chose in the playable scene
let _lpIntroDone = false; // the hero entrance plays once per page load
let _lpCleanup = null;

const lpCareer = (id) => CAREERS.find(c => c.id === id) || { id, label: id, plain: "" };
const LP_CHEV = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6.5 15 12l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// Overlapping discs that leave a scalloped star between them.
function lpScallops(cls, discs) {
  return `<svg class="eb-scallops ${cls}" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${discs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</svg>`;
}

// Hand-drawn note with an arrow; both draw themselves in on scroll.
function lpNote(cls, text, path, head, box) {
  return `<div class="eb-note ${cls}" data-see><span>${text}</span><svg viewBox="${box}" aria-hidden="true"><path pathLength="1" d="${path}"/><path pathLength="1" class="eb-note-head" d="${head}"/></svg></div>`;
}

function lpCta(label, screen, cls = "") {
  return `<button class="eb-cta ${cls}" data-action="go" data-screen="${screen}">${label}</button>`;
}

// The playable scene is the last clear sky from the real Astrophysicist simulation.
function lpSceneCard() {
  const scenes = SIM_SCRIPTS.astro.scenes;
  const s = scenes.s9_solo, next = scenes.s10;
  if (_lpPick === null) {
    return `
      <div class="eb-scene-top"><b>Astrophysicist</b><span>${s.time}</span></div>
      <p class="eb-scene-text">${esc(s.scene)}</p>
      <div class="eb-scene-opts">
        ${s.choices.map((c, i) => `<button class="eb-opt" data-lp-pick="${i}">${esc(c.text)}</button>`).join("")}
      </div>`;
  }
  // Read the same way the verdict reads it.
  const pick = s.choices[_lpPick], read = scoreScene(scoreWant("astro"), s.choices);
  const [tag, cls] = { good: ["Fits the job", "good"], neutral: ["In between", "mid"], bad: ["Leans away", "bad"] }[scoreLeans(read.options[_lpPick].lean - read.middle)];
  return `
    <div class="eb-scene-top"><b>Astrophysicist</b><span>${next.time}</span></div>
    <div class="eb-scene-pick"><p>${esc(pick.text)}</p><span class="eb-tag ${cls}">${tag}</span><span class="eb-scene-min">${pick.mins} minutes on the clock</span></div>
    <p class="eb-scene-text">${esc(next.scene)}</p>
    <div class="eb-scene-end">
      ${lpCta("Live the whole day", state.user ? "careers" : "login", "eb-cta-sm")}
      <button class="eb-textbtn" data-lp-pick="reset">Change your call</button>
    </div>`;
}

// One clay piece in a "how it works" row: file, its pixel size, and its height on desktop.
const lpClay = ([file, w, h, size]) => `<img src="${LP_IMG}${file}.webp" width="${w}" height="${h}" style="--h:${size}" alt="" loading="lazy">`;

// A score in 3D clay digits. One strip of 0 to 9 per colour, green for a good fit down to red.
const lpScore = (n, tone, attrs = "") => `<span class="eb-digits ${tone}" ${attrs}><span class="eb-sr">${n}</span>${[...String(n)].map(d => `<i style="--d:${d}" aria-hidden="true"></i>`).join("")}</span>`;
// The bottom of a polaroid that carries a score: words on the left, number on the right, nothing on top of either.
const lpScoreCap = (title, word, digits) => `<span class="eb-pol-cap eb-cap-score"><span class="eb-cap-text"><b>${title}</b><small>${word}</small></span>${digits}</span>`;

function renderLanding() {
  const screen = state.user ? "dashboard" : "login";
  const cta = state.user ? "Open your dashboard" : "Live your first day free";
  const ready = CAREERS.filter(c => SIM_READY.has(c.id));
  const n = ready.length, soon = CAREERS.length - n;
  const nav = [["How it works", "how"], ["Careers", "careers"], ["Compass", "compass"]];
  const links = nav.map(([l, t]) => `<button data-action="scroll" data-target="${t}">${l}</button>`).join("")
    + (state.user ? "" : `<button data-action="go" data-screen="login" data-mode="signin">Sign in</button>`);
  const go = `<button class="eb-go" data-action="go" data-screen="${screen}">${state.user ? "Dashboard" : "Get started"}<i>${LP_CHEV}</i></button>`;
  const traits = [["Logic", 58], ["Writing", 82], ["Speaking", 66], ["Creativity", 96], ["Focus", 44], ["Leadership", 84], ["Empathy", 91], ["Hands-on", 70]];

  return `
  <div class="eb">
    <div class="eb-dock" data-dock><button class="eb-word" data-action="scroll" data-target="top" aria-label="The Early Builder, back to top">The Early Builder</button><nav>${links}</nav>${go}</div>

    <div class="eb-open" id="top" data-open>
    <header class="eb-stage">
      ${lpScallops("on-teal", [[250,60,210],[620,-60,260],[980,20,190],[1330,-20,250],[-30,330,200],[1480,330,190],[60,880,240],[470,960,210],[860,930,230],[1250,900,220],[1500,700,170]])}
      <div class="eb-frame">
        ${lpScallops("on-paper", [[205,185,232],[170,600,212],[470,930,205],[890,985,190],[1235,735,218],[1245,330,190],[985,-35,215],[600,-90,205],[-40,890,180],[1440,960,200]])}
        <div class="eb-bar">
          <button class="eb-word" data-action="home" aria-label="The Early Builder">The Early Builder</button>
          <div class="eb-bar-right"><nav class="eb-nav">${links}</nav>${go}
            <button class="eb-burger" data-lp-menu aria-expanded="false" aria-label="Menu"><i></i><i></i></button></div>
          <nav class="eb-menu">${links}</nav>
        </div>
        <div class="eb-hero">
          <h1 class="eb-h1" data-type="Figure out what|to actually do|with your life">Figure out what to actually do with your life</h1>
          <p class="eb-lede">Take real assessments, live real careers, and get one honest report on what fits.</p>
          <button class="eb-cta eb-cta-roll" data-action="go" data-screen="${screen}" aria-label="${cta}"><span class="eb-roll" aria-hidden="true"><span>${cta}</span><span>${cta}</span></span><i>${LP_CHEV}</i></button>
        </div>
      </div>
      <div class="eb-stickers">
        ${LP_STICKERS.map((s, i) => `
          <button class="eb-pol eb-pol-${i + 1}" data-action="go" data-screen="${screen}" aria-label="${esc(lpCareer(s.id).label)}. ${esc(s.moment)}">
            <img src="${LP_IMG}${s.img}.webp" width="640" height="544" alt="" draggable="false">
            <span class="eb-pol-cap"><span>${esc(lpCareer(s.id).label)}</span><span>${esc(s.moment)}</span></span>
          </button>`).join("")}
      </div>
    </header>
    </div>

    <section class="eb-live">
      ${lpScallops("on-teal", [[-40,250,230],[330,-40,210],[210,640,250],[520,420,190],[700,60,200],[900,360,240],[640,820,210],[1130,40,210],[1400,240,220],[1130,700,230],[1460,680,200],[330,960,170]])}
      <div class="eb-wrap eb-live-grid">
        <div class="eb-live-copy">
          <h2 class="eb-h2" data-type="Live the job|before you|choose it">Live the job before you choose it</h2>
          <p>Every simulation is one full day. Budgets, deadlines, tradeoffs, and nobody telling you the right answer.</p>
          ${lpCta(cta, screen)}
          ${lpNote("eb-note-play", "you have the<br>controls. your call", "M12 6 C 8 60, 60 92, 150 74", "M128 56 L152 74 L132 96", "0 0 164 104")}
        </div>
        <div class="eb-seat">
          <img src="${LP_IMG}telescope.webp" width="1200" height="1680" alt="A telescope on a hill at night, pointed up at a big striped planet with colorful rings, while clouds roll in underneath">
          <div class="eb-scene" data-scene aria-live="polite">${lpSceneCard()}</div>
        </div>
      </div>
    </section>

    <section class="eb-sheet eb-score">
      <div class="eb-wrap eb-center">
        <h2 class="eb-h2" data-type="Every choice quietly|builds your fit score">Every choice quietly builds your fit score</h2>
        <p class="eb-sub">No trivia, no "pick your favorite color." You're scored on what you do under pressure: how honest you are, how you treat people, and how much risk you'll take.</p>
      </div>
      <div class="eb-ribbon" data-ribbon role="img" aria-label="A tangle of doubts goes into a compass and comes out as a clear direction">
        <svg viewBox="0 0 1440 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <path id="eb-in" d="M-120 330 C 60 420, 300 420, 372 262 C 420 150, 330 62, 238 92 C 140 126, 160 286, 330 330 C 470 366, 600 300, 720 262"/>
            <path id="eb-out" d="M720 262 C 860 218, 960 330, 1110 296 C 1260 262, 1330 130, 1580 96"/>
          </defs>
          <text class="eb-in-t"><textPath href="#eb-in" data-flow="in">${"maybe medicine? my dad says law. my cousin makes loads in finance. I like drawing but is that a job? what if I pick wrong? ".repeat(3)}</textPath></text>
          <use href="#eb-out" class="eb-out-band"/>
          <text class="eb-out-t" dy="8"><textPath href="#eb-out" data-flow="out">${"You stay calm when the plan breaks. You'd rather lead than follow. You notice people first. ".repeat(4)}</textPath></text>
          <g data-dial transform="translate(720 262)">
            <circle class="eb-dial-shadow" r="66" cy="7"/><circle class="eb-dial" r="66"/>
            ${Array.from({ length: 24 }, (_, i) => `<path class="eb-tick" d="M0 ${i % 6 ? -56 : -58} V ${i % 6 ? -51 : -46}" transform="rotate(${i * 15})"/>`).join("")}
            <g data-needle transform="rotate(64)"><path class="eb-needle-n" d="M0 -42 L9 0 H-9Z"/><path class="eb-needle-s" d="M0 42 L9 0 H-9Z"/><circle class="eb-needle-c" r="5"/></g>
          </g>
        </svg>
      </div>

      <div class="eb-wrap eb-how" id="how">
        <h2 class="eb-h2" data-type="From “I don't know”|to a real answer">From “I don't know” to a real answer</h2>
        <ol class="eb-steps">
          <li><span class="eb-num">1</span><div><h3>Pick a career</h3><p>Anything that sounds interesting. No commitment, and you can try as many as you like.</p></div>
            <div class="eb-step-art eb-stack">${["founder", "doctor", "director", "robot", "law"].map(id => `<img src="${LP_IMG}medal-${id}.webp" width="280" height="280" alt="" loading="lazy">`).join("")}</div></li>
          <li><span class="eb-num">2</span><div><h3>Live a day in it</h3><p>Real decisions against a running clock. It takes about five minutes.</p></div>
            <div class="eb-step-art eb-stack eb-clay">${[["step-sun", 362, 360, 122], ["step-clock", 306, 390, 138]].map(lpClay).join("")}</div></li>
          <li><span class="eb-num">3</span><div><h3>Get one honest verdict</h3><p>A fit score, the reasons behind it, and what the job is actually like.</p></div>
            <div class="eb-step-art eb-stack eb-clay">${[["medal-director", 280, 280, 112], ["step-gauge", 405, 260, 96], ["step-88", 511, 310, 108]].map(lpClay).join("")}</div></li>
        </ol>
      </div>
    </section>

    <section class="eb-sheet eb-lib" id="careers">
      <div class="eb-wrap">
        <div class="eb-lib-head">
          <h2 class="eb-h2" data-type="${n} careers,|one honest day each">${n} careers, one honest day each</h2>
          <p class="eb-lib-sub">Pick one and live the day. ${soon} more are being built.</p>
        </div>
        <ul class="eb-list" data-lib-list>
          ${ready.map((c, i) => `<li class="eb-row${i >= 8 ? " off" : ""}" data-lib-row><button data-plain="${esc(c.plain)}" data-action="go" data-screen="${screen}"><img src="${LP_IMG}medal-${c.id}.webp" width="280" height="280" alt="" loading="lazy"><span class="eb-row-label">${esc(c.label)}</span><span class="eb-row-plain">${esc(c.plain)}</span><i class="eb-row-chev">${LP_CHEV}</i></button></li>`).join("")}
        </ul>
        ${ready.length > 8 ? `<button class="eb-lib-more" data-lib-more aria-expanded="false">Show all ${n} careers<i>${LP_CHEV}</i></button>` : ""}
      </div>
    </section>

    <section class="eb-sheet eb-compass" id="compass">
      <div class="eb-wrap eb-compass-head" id="tests">
        <h2 class="eb-h2" data-type="Everything you've|done, in one place">Everything you've done, in one place</h2>
        <p>The Compass pulls five short assessments and every day you've lived into a single report. Interests, strengths, struggles, values and work style, about 15 minutes in all.</p>
      </div>
      <div class="eb-track-view" data-track-view tabindex="0" role="group" aria-label="An example Compass">
        <div class="eb-track" data-track>
          <img class="eb-t eb-t1" src="${LP_IMG}robot.webp" width="640" height="544" alt="" loading="lazy">
          <div class="eb-ui eb-u1"><b>${esc(INTERESTS_QUIZ.title)}</b><p>${esc(INTERESTS_QUIZ.items[4].q)}</p><div class="eb-scale"><i></i><i></i><i></i><i></i><i class="on"></i></div><div class="eb-scale-l"><span>${INTERESTS_QUIZ.scale[0]}</span><span>${INTERESTS_QUIZ.scale[4]}</span></div></div>
          <img class="eb-t eb-t2" src="${LP_IMG}chef.webp" width="640" height="544" alt="" loading="lazy">
          <div class="eb-t eb-t3"><img src="${LP_IMG}coins.webp" width="1000" height="1240" alt="" loading="lazy"></div>
          <div class="eb-ui eb-u2"><b>Career fit</b><p>From the days you've lived</p>${LP_FITS.map(([id, s]) => `<div class="eb-fit"><img src="${LP_IMG}medal-${id}.webp" width="280" height="280" alt="" loading="lazy"><span>${esc(lpCareer(id).label)}<small>${scoreFit(s).label}</small></span><b>${s}</b></div>`).join("")}</div>
          <img class="eb-t eb-t4" src="${LP_IMG}game.webp" width="640" height="544" alt="" loading="lazy">
          <div class="eb-ui eb-u3"><b>Your strengths</b><p>Creativity leads, then empathy</p><div class="eb-bars">${traits.map(([l, v]) => `<span title="${l} ${v}"><i style="height:${v}%"></i></span>`).join("")}</div></div>
          <img class="eb-t eb-t5" src="${LP_IMG}swe.webp" width="640" height="544" alt="" loading="lazy">
          <img class="eb-t eb-t6" src="${LP_IMG}rocket.webp" width="640" height="544" alt="" loading="lazy">
        </div>
      </div>
    </section>

    <section class="eb-sheet eb-verdict">
      ${lpScallops("on-teal", [[120,120,230],[520,-40,220],[930,40,210],[1340,90,240],[40,560,220],[430,860,240],[860,900,230],[1290,820,250],[1480,480,170]])}
      <div class="eb-wrap eb-verdict-grid">
        <div class="eb-verdict-art">
          <div class="eb-pol eb-pol-v"><img src="${LP_IMG}doctor.webp" width="640" height="544" alt="" loading="lazy">${lpScoreCap("Doctor", scoreFit(34).label, lpScore(34, scoreFit(34).cls, "data-see"))}</div>
        </div>
        <div class="eb-verdict-copy">
          <h2 class="eb-h2" data-type="The verdict|you can't get|from a quiz">The verdict you can't get from a quiz</h2>
          <p>Say you're set on medicine. You live the day, and the ward round, the missed lunch and the four new patients all wear you down. That isn't a bad result. You found out in five minutes, before years of tuition.</p>
          ${lpCta(cta, screen)}
        </div>
      </div>
    </section>

    <section class="eb-sheet eb-end">
      <div class="eb-wrap">
        <h2 class="eb-h2 eb-center" data-type="Good questions">Good questions</h2>
        <div class="eb-faq">
          ${LP_FAQ.map(([q, a], i) => `<div class="eb-qa${i === 0 ? " on" : ""}"><button data-lp-faq="${i}" aria-expanded="${i === 0}" aria-controls="eb-a${i}">${q}</button><div class="eb-a" id="eb-a${i}"><p class="eb-a-a">${a}</p></div></div>`).join("")}
        </div>
      </div>
      <div class="eb-final">
        <h2 class="eb-h2 eb-big" data-type="Stop guessing.|Start living the day.">Stop guessing. Start living the day.</h2>
        ${lpCta(cta, screen)}
        ${lpNote("eb-note-end", "five minutes,<br>that's it", "M124 92 C 122 44, 78 14, 14 24", "M38 4 L12 24 L36 46", "0 0 134 96")}
      </div>
    </section>

    <footer class="eb-foot">
      <div class="eb-foot-top">
        <div><p>The honest career compass for students who haven't figured it out yet, which is all of them.</p>
          <p class="eb-foot-legal">© 2026 The Early Builder. Built for students, not recruiters.</p></div>
        <nav aria-label="Footer">
          <button data-action="scroll" data-target="how">How it works</button>
          <button data-action="scroll" data-target="careers">Careers</button>
          <button data-action="scroll" data-target="compass">Compass</button>
          <button data-action="mailto-team">Contact</button>
          <button data-action="mailto-suggest">Suggest a career</button>
          <button data-action="go" data-screen="privacy">Privacy</button>
          <button data-action="go" data-screen="terms">Terms</button>
          <button data-action="go" data-screen="refunds">Refunds</button>
          <button data-action="go" data-screen="disclaimer">Disclaimer</button>
        </nav>
      </div>
      <div class="eb-foot-word" data-word aria-hidden="true"><span>The Early Builder</span><span>The Early Builder</span></div>
    </footer>
  </div>`;
}

// Splits a [data-type] headline into letters that arrive one by one once it gets
// the "in" class. The real text stays for assistive tech.
function lpType(h) {
  const text = h.textContent;
  let k = 0;
  const word = (w) => `<span class="eb-w">${[...w].map(ch => `<span class="eb-l" style="--i:${k++}">${esc(ch)}</span>`).join("")}</span>`;
  const lines = h.dataset.type.split("|").map(l => `<span class="eb-line">${l.split(" ").map(word).join(" ")}</span>`).join(" ");
  h.innerHTML = `<span class="eb-sr">${esc(text)}</span><span aria-hidden="true">${lines}</span>`;
}

// Called by the router right after the markup lands in #app (before paint).
function mountLanding() {
  unmountLanding();
  const root = document.querySelector(".eb");
  if (!root) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wide = matchMedia("(min-width: 861px)");
  const off = new AbortController(), on = { signal: off.signal };
  const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
  let raf = 0, alive = true;

  $$("[data-type]").forEach(lpType);
  const seen = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
  }), { threshold: 0.35 });
  $$("[data-type],[data-see]").forEach(el => calm ? el.classList.add("in") : seen.observe(el));

  // The entrance plays once; later re-renders (auth resolving) stay put.
  // The timer guarantees the hero is showing even if a slow device drops the animation.
  if (!calm) root.classList.add(_lpIntroDone ? "eb-still" : "eb-intro");
  _lpIntroDone = true;
  const settle = setTimeout(() => root.classList.replace("eb-intro", "eb-still"), 2400);

  root.addEventListener("click", (e) => {
    const pick = e.target.closest("[data-lp-pick]");
    if (pick) {
      _lpPick = pick.dataset.lpPick === "reset" ? null : +pick.dataset.lpPick;
      const card = $("[data-scene]");
      card.innerHTML = lpSceneCard();
      card.classList.remove("swap");
      void card.offsetWidth; // restart the swap animation
      card.classList.add("swap");
      card.querySelector("button")?.focus({ preventScroll: true });
      return;
    }
    const q = e.target.closest("[data-lp-faq]");
    if (q) {
      const open = wide.matches || q.getAttribute("aria-expanded") !== "true";
      $$(".eb-qa").forEach(el => {
        const me = open && el.contains(q);
        el.classList.toggle("on", me);
        el.firstElementChild.setAttribute("aria-expanded", me);
      });
      return;
    }
    const more = e.target.closest("[data-lib-more]");
    if (more) {
      const list = $("[data-lib-list]");
      const open = list.classList.toggle("open");
      more.setAttribute("aria-expanded", open);
      more.firstChild.textContent = open ? "Show fewer careers" : `Show all ${$$("[data-lib-row]").length} careers`;
      return;
    }
    const bar = $(".eb-bar"), burger = $("[data-lp-menu]");
    const show = burger.contains(e.target) && !bar.classList.contains("open");
    bar.classList.toggle("open", show);
    burger.setAttribute("aria-expanded", show);
  }, on);

  // Stickers can be picked up and moved. A drag never counts as a click.
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let z = 10;
    $$(".eb-stickers .eb-pol").forEach(p => {
      let x = 0, y = 0, sx = 0, sy = 0, down = false, moved = false;
      p.addEventListener("pointerdown", (e) => {
        if (e.button) return;
        down = true; moved = false; sx = e.clientX - x; sy = e.clientY - y;
        p.style.zIndex = ++z;
      }, on);
      addEventListener("pointermove", (e) => {
        if (!down) return;
        const nx = e.clientX - sx, ny = e.clientY - sy;
        if (!moved && Math.hypot(nx - x, ny - y) < 5) return;
        moved = true; x = nx; y = ny;
        p.classList.add("held");
        p.style.setProperty("--dx", `${x}px`);
        p.style.setProperty("--dy", `${y}px`);
      }, on);
      const drop = () => { down = false; p.classList.remove("held"); };
      addEventListener("pointerup", drop, on);
      addEventListener("pointercancel", drop, on);
      p.addEventListener("click", (e) => {
        if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
      }, on);
    });
  }

  // Scroll-linked pieces: the hero opening up, docked nav, the collage drift,
  // the footer wordmark.
  const dock = $("[data-dock]"), stage = $(".eb-stage"), view = $("[data-track-view]");
  const track = $("[data-track]"), word = $("[data-word]");
  const open = $("[data-open]"), frame = $(".eb-frame");
  const clamp = (v) => Math.max(0, Math.min(1, v));
  // The hero stays pinned while its paper grows from the frame to the full screen.
  // CSS does the drawing; it needs the gap on each side and how far along we are.
  const grow = () => {
    const w = stage.offsetWidth, h = stage.offsetHeight, x = frame.offsetLeft, y = frame.offsetTop;
    const room = (open.offsetHeight - h) * 0.88; // the rest is a short hold at full size
    const past = (parseFloat(getComputedStyle(stage).top) || 0) - open.getBoundingClientRect().top;
    const vars = { "--stage-h": `${h}px`, "--gap-t": `${y}px`, "--gap-l": `${x}px`, "--gap-r": `${w - x - frame.offsetWidth}px`, "--gap-b": `${h - y - frame.offsetHeight}px`, "--grow": room > 0 ? clamp(past / room).toFixed(4) : 0 };
    for (const k in vars) stage.style.setProperty(k, vars[k]);
  };
  const paint = () => {
    raf = 0;
    if (!calm) grow();
    const vh = innerHeight, r = view.getBoundingClientRect(), w = word.getBoundingClientRect();
    // Docked nav steps aside at the very end, where the closing button takes over.
    dock.classList.toggle("on", stage.getBoundingClientRect().bottom < vh * 0.35 && w.top > vh * 0.95);
    if (!calm && wide.matches) {
      const p = clamp((vh - r.top) / (vh + r.height));
      track.style.transform = `translate3d(${-p * Math.max(0, track.offsetWidth - r.width)}px,0,0)`;
    } else track.style.transform = "";
    word.style.setProperty("--fill", calm ? 1 : clamp((vh - w.top) / Math.min(w.height * 0.8, vh * 0.8)));
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(paint); };
  addEventListener("scroll", ask, { passive: true, signal: off.signal });
  addEventListener("resize", ask, on);
  paint();

  // Ribbon: doubts drift into the compass, a direction comes out the other side.
  const flows = $$("[data-flow]"), needle = $("[data-needle]");
  const lens = new Map();
  const narrow = matchMedia("(max-width: 560px)");
  const wideRoute = { box: $("[data-ribbon] svg").getAttribute("viewBox"), a: $("#eb-in").getAttribute("d"), b: $("#eb-out").getAttribute("d"), dial: $("[data-dial]").getAttribute("transform") };
  const slimRoute = { box: "0 0 375 372", a: "M-150 66 C 0 120, 170 176, 246 112 C 306 58, 214 -14, 172 48 C 132 112, 10 150, 112 256", b: "M112 256 C 196 262, 204 336, 290 324 C 356 314, 372 270, 520 262", dial: "translate(112 256) scale(.72)" };
  const route = () => {
    const r = narrow.matches ? slimRoute : wideRoute;
    $("[data-ribbon] svg").setAttribute("viewBox", r.box);
    $("#eb-in").setAttribute("d", r.a);
    $("#eb-out").setAttribute("d", r.b);
    $("[data-dial]").setAttribute("transform", r.dial);
    lens.clear();
  };
  route();
  narrow.addEventListener("change", route, on);
  let ribbonOn = false, ribbonRaf = 0, t0 = 0;
  const setFlow = (t) => flows.forEach(f => {
    if (!lens.get(f)) lens.set(f, f.getComputedTextLength() / (f.dataset.flow === "in" ? 3 : 4));
    const len = lens.get(f) || 1;
    f.setAttribute("startOffset", ((t * 34) % len) - len);
  });
  const spin = (now) => {
    if (!alive || !ribbonOn) { ribbonRaf = 0; return; }
    t0 ||= now;
    const t = (now - t0) / 1000, wobble = Math.exp(-(t % 7) * 0.55);
    setFlow(t);
    needle.setAttribute("transform", `rotate(${64 + 120 * wobble * Math.sin(t * 3.4) + 2 * Math.sin(t * 1.1)})`);
    ribbonRaf = requestAnimationFrame(spin);
  };
  const vis = new IntersectionObserver(([e]) => {
    ribbonOn = e.isIntersecting;
    if (ribbonOn && !calm && !ribbonRaf) ribbonRaf = requestAnimationFrame(spin);
  });
  vis.observe($("[data-ribbon]"));
  setFlow(0);
  document.fonts?.ready.then(() => { if (alive) { lens.clear(); setFlow(0); ask(); } });

  _lpCleanup = () => {
    alive = false;
    clearTimeout(settle);
    off.abort(); seen.disconnect(); vis.disconnect();
    cancelAnimationFrame(raf); cancelAnimationFrame(ribbonRaf);
  };
}

function unmountLanding() {
  if (_lpCleanup) { _lpCleanup(); _lpCleanup = null; }
}
