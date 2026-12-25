/* ============================================================
   PLAY SCREENS
   The two screens a student works through: an assessment and a simulated day.
   They share one rule: a single thing on screen at a time. No tabs, no footer,
   no pictures. Just a way out, how far along you are, and the question or the
   scene.

   Loaded after landing.js and dashboard.js (shares their frame and buttons) and
   before app.js, whose router calls the render*() functions here and supplies
   state, QUIZZES, the scene helpers and the actions at call time.
   Styles live in play.css, scoped under .pl.
   ============================================================ */

const PL_HOLD = 380; // ms a pick stays lit before the next step, so a tap never feels lost

let _plLast = null;     // the step on screen, so entrances play on arrival and never on a redraw
let _plPct = 0;         // where the progress bar last stood, so it moves on from there
let _plHeld = false;    // true between a pick and the next step

/* ---------- shell ---------- */
// `step` names what's on screen. When it changes, the new step fades in and takes focus.
function plShell(step, bar, main) {
  return `
  <div class="eb db pl" data-db="${state.screen}" data-step="${esc(step)}">
    ${DB_FIELD}
    <div class="db-frame">
      ${bar}
      ${main}
    </div>
  </div>`;
}

function plBar(leave, pct, name, count = "") {
  return `
    <header class="pl-bar">
      ${leave}
      <div class="pl-track" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}"><i style="width:${pct.toFixed(1)}%"></i></div>
      <p class="pl-where"><span class="pl-name">${esc(name)}</span>${count ? `<span>${count}</span>` : ""}</p>
    </header>`;
}

// Five circles, bigger at the ends, each with its own word.
function plScale(labels, chosen, attrs) {
  return `<div class="pl-scale" role="group" aria-label="Your answer">${labels.map((label, i) =>
    `<button class="pl-pick" ${attrs(i)} aria-pressed="${chosen === i}"><i></i><span>${esc(label)}</span></button>`).join("")}</div>`;
}

/* ---------- an assessment ---------- */
function renderQuiz() {
  const quiz = QUIZZES.find(q => q.key === state.currentQuiz);
  if (!quiz) { state.screen = "dashboard"; return renderDashboard(); }
  const asks = quizAsks(quiz), at = asks.indexOf(state.currentQuizIdx), total = asks.length;
  const item = quiz.items[state.currentQuizIdx], answer = state.quizAnswers[quiz.key]?.[state.currentQuizIdx];
  const options = quiz.binary
    ? `<div class="pl-choices" role="group" aria-label="Your answer">${item.opts.map(o =>
        `<button class="pl-pick pl-choice" data-action="quiz-answer" data-value="${esc(o.tag)}" aria-pressed="${answer === o.tag}"><span>${esc(o.label)}</span></button>`).join("")}</div>`
    : plScale(quiz.scale, answer, (i) => `data-action="quiz-answer" data-value="${i}"`);
  const canSkipOn = answer !== undefined && at < total - 1;
  return plShell(`quiz ${quiz.key} ${at}`,
    plBar(`<button class="pl-leave" ${dbGo("dashboard")}>Save and exit</button>`, (at + 1) / total * 100, DB_QUIZ[quiz.key].short, `${at + 1} of ${total}`), `
      <main class="pl-main pl-quiz">
        <h1 class="pl-q" tabindex="-1" data-pl-focus><span>${esc(item.q)}</span></h1>
        ${options}
        <div class="pl-foot">
          <button class="eb-textbtn" data-action="quiz-nav" data-dir="prev" ${at ? "" : "hidden"}>Back</button>
          <button class="eb-textbtn" data-action="quiz-nav" data-dir="next" ${canSkipOn ? "" : "hidden"}>Next</button>
        </div>
      </main>`);
}

/* ---------- a simulated day ---------- */
const plMins = (m) => m < 60 ? `${m} min` : `${Math.floor(m / 60)} hr${m % 60 ? ` ${m % 60} min` : ""}`;

// "7:45 AM (Wed)" reads "Wed 7:45 AM", with the student's own drift on the clock.
function plTime(scene, drift) {
  const at = parseClock(scene.time), day = /\(([^)]+)\)/.exec(scene.time);
  if (at === null) return scene.time.replace(" · ", ", ");
  return `${day ? `${day[1][0].toUpperCase()}${day[1].slice(1)} ` : ""}${formatClock(at + drift)}`;
}

// How far through the day they are, this scene included. Paths differ in length,
// so count the road actually left: from here to the end, taking the first option
// each time.
function plDayDone(s) {
  if (s.ended) return 100;
  const flags = { ...s.flags };
  let key = s.sceneKey, left = 0;
  while (left < 40) {
    const scene = getScene(s.script, key, s.seed, { ...s, flags });
    if (!scene?.choices?.length) break;
    left++;
    const choice = scene.choices[0];
    if (choice.sets) Object.assign(flags, choice.sets);
    key = isBranchingScript(s.script) ? resolveNextKey(scene, choice, flags, buildSceneCtx(scene, s)) : key + 1;
  }
  return (s.log.length + 1) / (s.log.length + left + 1) * 100;
}

// The brief, then every scene so far with the call they made. Closed until asked for.
function plSoFar(s) {
  if (s.ended) return "";
  return `
    <details class="db-fold pl-sofar"><summary>${s.log.length ? "Your day so far" : "Your brief"}</summary>
      <p>${esc(plBrief(s.script))}</p>
      ${s.log.length ? `<ol>${s.log.map(e => `<li><b>${esc(e.actualTime || e.time)}</b><p>${esc(e.scene)}</p>${e.choice ? `<p class="pl-did">You chose: ${esc(e.choice)}</p>` : ""}</li>`).join("")}</ol>` : ""}
    </details>`;
}
const plBrief = (script) => (script.intro || "").replace(/\s*No right answers — just pick how you'd naturally work\.$/, "");

// A day opens on its brief and nothing else. The first scene waits until they're ready.
function plBriefing(career, s) {
  return plShell(`sim ${career.id} ${s.seed} brief`, `
    <header class="pl-bar">
      <button class="pl-leave" data-action="sim-leave">Leave</button>
      <p class="pl-where"><span class="pl-name">${esc(career.label)}</span></p>
    </header>`, `
      <main class="pl-main pl-briefing">
        <div class="pl-col">
          <h1 class="eb-sr" tabindex="-1" data-pl-focus>Your brief</h1>
          <p class="pl-text">${esc(plBrief(s.script))}</p>
          ${dbBtn("I'm ready", `data-action="sim-begin"`)}
        </div>
      </main>`);
}

function renderSim() {
  const career = state.currentCareer, s = state.sim;
  if (!career) { state.screen = "careers"; return renderCareers(); }
  if (!s.begun) return plBriefing(career, s);
  const last = s.log[s.log.length - 1];
  const scene = s.ended ? last : s.current;
  const clock = s.ended ? null : simClockState();
  const timed = !s.ended && sceneHasTimeStakes(scene);
  const drift = clock && clock.status !== "on"
    ? `<span class="pl-drift ${clock.status}">${plMins(Math.abs(Math.round(clock.drift)))} ${clock.status}</span>` : "";
  const next = s.ended
    ? `<div class="pl-foot">${dbBtn("See your verdict", dbGo("verdict"))}</div>`
    : `<div class="pl-choices" role="group" aria-label="What do you do?">${scene.choices.map((c, i) => {
        const mins = timed ? choiceMins(scene, c, i) : null;
        return `<button class="pl-pick pl-choice" data-action="sim-choose" data-idx="${i}"><span>${esc(choiceText(c))}</span>${mins === null ? "" : `<em>${mins ? plMins(mins) : "No time"}</em>`}</button>`;
      }).join("")}</div>
      <div class="pl-foot">${s.log.length ? `<button class="eb-textbtn" data-action="sim-back">Back</button>` : ""}${plSoFar(s)}</div>`;
  return plShell(`sim ${career.id} ${s.seed} ${s.log.length} ${s.ended}`,
    plBar(s.ended ? "" : `<button class="pl-leave" data-action="sim-leave">Leave</button>`, plDayDone(s), career.label), `
      <main class="pl-main pl-scene">
        <div class="pl-col">
          <div class="pl-time"><h1 tabindex="-1" data-pl-focus>${esc(plTime(scene, s.drift))}</h1>${drift}</div>
          <p class="pl-text">${esc(s.ended ? last.scene : resolveSceneText(scene, s))}</p>
          ${next}
        </div>
      </main>`);
}

// A day only counts once it's finished, so ask before throwing one away.
function plLeaveDay() {
  if (!state.sim.log.length) { go("careers"); return; }
  const el = document.createElement("dialog");
  el.className = "pl-ask";
  el.setAttribute("aria-labelledby", "pl-ask-title");
  el.innerHTML = `
    <h2 class="eb-h2" id="pl-ask-title">Leave this day?</h2>
    <p>It isn't saved until you finish. Next time you'd start again from the morning.</p>
    <form method="dialog" class="db-actions"><button class="eb-cta">Keep going</button><button type="button" class="eb-textbtn" ${dbGo("careers")}>Leave anyway</button></form>`;
  document.querySelector(".pl").append(el);
  el.addEventListener("click", (e) => { if (e.target === el) el.close(); });
  el.addEventListener("close", () => el.remove());
  el.showModal();
}

/* ---------- behaviour ---------- */
// Called by the router right after the markup lands in #app (before paint).
function mountPlay() {
  const root = document.querySelector(".pl");
  if (!root) { _plLast = null; _plPct = 0; return; }
  if (_plLast === root.dataset.step) return;
  _plLast = root.dataset.step;
  root.classList.add("pl-enter");
  const bar = root.querySelector(".pl-track i"); // a brief has none
  if (bar) {
    const to = bar.style.width;
    bar.style.width = `${_plPct}%`;
    void bar.offsetWidth; // start from where it was, then move
    bar.style.width = to;
    _plPct = parseFloat(to);
  } else _plPct = 0;
  root.querySelector("[data-pl-focus]").focus({ preventScroll: true });
}

// Lights up the pick, then moves on, unless they've left the step by then.
function plPick(btn, then) {
  if (_plHeld) return;
  _plHeld = true;
  const step = _plLast;
  btn.parentElement.classList.add("held");
  btn.parentElement.querySelectorAll(".pl-pick").forEach(b => b.setAttribute("aria-pressed", b === btn));
  setTimeout(() => { _plHeld = false; if (_plLast === step) then(); }, PL_HOLD);
}
