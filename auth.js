/* ============================================================
   SIGN UP / SIGN IN
   The landing hero's field, frame and type with a form where the pitch was.
   One card, four states: sign up, sign in, reset password, and "check your
   inbox" for the verification and reset emails.

   Loaded after landing.js and dashboard.js (shares their art and helpers) and
   before app.js, whose router calls renderLogin() / mountLogin() and whose
   click handler calls the au*() actions at the bottom. Accounts themselves
   live in window.EB (index.html). Styles live in auth.css, scoped under .au.
   ============================================================ */

const AU_GRADES = ["6", "7", "8", "9", "10", "11", "12", "College"];
const AU_MIN_PASSWORD = 8;
const AU_GOOGLE = `<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z"/><path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z"/><path fill="#FBBC05" d="M11.69 28.18c-.44-1.32-.69-2.73-.69-4.18s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88l7.35-5.7z"/><path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7C13.42 14.62 18.27 10.75 24 10.75z"/></svg>`;
const AU_RIBBON_REPEAT = 10;

let _auLast = null;    // last state shown, so the entrance plays on arrival and never on a redraw
let _auCleanup = null;
let _auEntering = false;
// What's been typed. Kept out of the markup so a background redraw is still a
// no-op. Never the password.
const _auDraft = { name: "", email: "", grade: "10" };

function renderLogin() {
  const sent = state.authSent;
  const mode = ["signin", "reset"].includes(state.authMode) ? state.authMode : "signup";
  const side = mode === "signup" ? "signup" : "signin";
  const tab = (id, label) => `<button data-action="auth-mode" data-mode="${id}" aria-pressed="${side === id}">${label}</button>`;
  return `
  <div class="eb au" data-au="${sent ? "sent" : mode}">
    ${lpScallops("on-teal au-field", [[250,60,210],[620,-60,260],[980,20,190],[1330,-20,250],[-30,330,200],[1480,330,190],[60,880,240],[470,960,210],[860,930,230],[1250,900,220],[1500,700,170]])}
    <div class="au-frame">
      ${lpScallops("on-paper", [[205,185,232],[170,600,212],[470,930,205],[890,985,190],[1235,735,218],[1245,330,190],[985,-35,215],[600,-90,205],[-40,890,180],[1440,960,200]])}
      <header class="au-bar">
        <button class="eb-word" data-action="home" aria-label="The Early Builder, back to the home page">The Early Builder</button>
        ${sent ? "" : `<div class="au-tabs" data-side="${side}" role="group" aria-label="New here or coming back">${tab("signup", "Sign up")}${tab("signin", "Sign in")}</div>`}
      </header>
      <main class="au-pane">${sent ? auSentPane(sent) : auFormPane(mode)}</main>
      ${sent && !sent.error ? auRibbon(sent.email) : ""}
    </div>
  </div>`;
}

const AU_COPY = {
  signup: { title: "Your first day|starts here", cta: "Create account" },
  signin: { title: "Welcome back", lede: "Pick up right where you left off.", cta: "Sign in" },
  reset: { title: "Pick a new|password", lede: "We'll email you a link to change it.", cta: "Email me a reset link" },
};

function auFormPane(mode) {
  const { title, lede, cta } = AU_COPY[mode], signup = mode === "signup";
  return `
    <h1 class="eb-h1" data-type="${title}">${title.replace("|", " ")}</h1>
    ${lede ? `<p class="eb-lede">${lede}</p>` : ""}
    <div class="au-form">
      <div class="au-msg" role="status" ${state.authNotice ? "" : `style="display:none"`}>${state.authNotice ? esc(state.authNotice) : ""}</div>
      ${mode === "reset" ? "" : `
      <button type="button" class="eb-cta au-google" data-action="google-auth">${AU_GOOGLE}<span>Continue with Google</span></button>
      <div class="au-or"><span>or use your email</span></div>`}
      <form id="auth-form" onsubmit="return false" novalidate>
        ${signup ? `
        <div class="au-row">
          <div><label for="auth-name">Your name</label>
            <input class="au-input" id="auth-name" name="name" placeholder="Alex Rivera" autocomplete="name" maxlength="80" /></div>
          <div class="au-grade"><label for="auth-grade">Grade</label>
            <select class="au-input" id="auth-grade" name="grade">${AU_GRADES.map(g => `<option value="${g}"${g === "10" ? " selected" : ""}>${g}</option>`).join("")}</select>${LP_CHEV}</div>
        </div>` : ""}
        <div><label for="auth-email">Email</label>
          <input class="au-input" id="auth-email" name="email" type="email" inputmode="email" placeholder="you@school.com" autocomplete="email" aria-describedby="auth-error" /></div>
        ${mode === "reset" ? "" : `
        <div class="au-pw"><label for="auth-password">Password</label>
          <input class="au-input" id="auth-password" name="password" type="password" ${signup ? `placeholder="At least ${AU_MIN_PASSWORD} characters" autocomplete="new-password"` : `placeholder="Your password" autocomplete="current-password"`} aria-describedby="auth-error" />
          <button type="button" class="au-show" data-action="toggle-pw" aria-label="Show password">Show</button>
          ${signup ? "" : `<button type="button" class="au-forgot" data-action="auth-mode" data-mode="reset">Forgot password?</button>`}</div>`}
        <div id="auth-error" class="au-msg bad" role="alert" style="display:none"></div>
        <button class="eb-cta" data-action="auth-submit">${cta}</button>
      </form>
      ${mode === "reset"
        ? `<p class="au-fine"><button class="eb-textbtn" data-action="auth-mode" data-mode="signin">Back to sign in</button></p>`
        : `<p class="au-fine">${signup ? "We'll email you a link to confirm it's you. " : ""}Your data is stored securely and only visible to you.</p>`}
    </div>`;
}

function auSentPane({ kind, email, again, error }) {
  const verify = kind === "verify", title = error ? "Confirm your email" : "Check your inbox";
  const say = error ? "We couldn't send a link to" : verify ? (again ? "We sent a new link to" : "We sent a link to") : (again ? "We sent it again to" : "Look for a reset link at");
  return `
    <h1 class="eb-h1" data-type="${title}" tabindex="-1">${title}</h1>
    <p class="au-to" data-au-fit><span>${say}</span> <b>${esc(email)}</b></p>
    <p class="eb-lede">${error ? esc(error) : verify
      ? "Tap it, then come back here and we'll let you straight in. It can take a minute, and it might land in spam."
      : "It only arrives if that email has an account. It can take a minute, and it might land in spam."}</p>
    <div class="au-again">
      <button class="db-chip" data-action="auth-resend">Send it again</button>
      <button class="eb-textbtn" data-action="auth-restart">${verify ? "Use a different email" : "Back to sign in"}</button>
    </div>
    <div id="auth-error" class="au-msg bad" role="alert" style="display:none"></div>`;
}

// The landing page's ribbon, carrying the address the link was sent to.
function auRibbon(email) {
  return `
    <svg class="au-ribbon" viewBox="0 0 1328 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><path id="au-way" d="M-60 214 C 150 330, 330 300, 430 206 C 520 122, 640 96, 760 164 C 900 244, 1080 240, 1400 60"/></defs>
      <use href="#au-way" class="au-ribbon-band"/>
      <text class="au-ribbon-text" dy="8"><textPath href="#au-way" data-au-flow>${`on its way to ${esc(email)}&#160;&#160;&#160;&#160;&#160;`.repeat(AU_RIBBON_REPEAT)}</textPath></text>
    </svg>`;
}

// Keeps "We sent a link to maya@school.com" on one line by easing the type size
// down. When that would get too small to read, the email takes a line of its
// own. The address itself never breaks.
function auFit(el) {
  const [say, email] = el.children, room = el.parentElement.clientWidth - 2 * parseFloat(getComputedStyle(el.parentElement).paddingLeft);
  el.classList.remove("split");
  el.style.fontSize = "";
  const full = parseFloat(getComputedStyle(el).fontSize);
  const whole = email.offsetLeft + email.offsetWidth - say.offsetLeft + 1;
  let size = full * Math.min(1, room / whole);
  if (size < 15) {
    el.classList.add("split");
    size = full * Math.min(1, room / (email.offsetWidth + 1));
  }
  el.style.fontSize = `${Math.floor(size * 10) / 10}px`;
}

// Called by the router right after any markup lands in #app (before paint).
function mountLogin() {
  if (_auCleanup) { _auCleanup(); _auCleanup = null; }
  const root = document.querySelector(".au");
  if (!root) { _auLast = null; return; }
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const off = new AbortController(), on = { signal: off.signal };
  const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
  const here = root.dataset.au, came = _auLast;
  _auLast = here;

  $$("[data-type]").forEach(lpType);
  root.classList.add(came === null ? "au-arrive" : came === here ? "au-still" : "au-swap");
  void root.offsetWidth; // settle the starting pose so the letters have somewhere to come from
  $$("[data-type]").forEach(el => el.classList.add("in"));
  if (came !== null && came !== here) {
    (here === "sent" ? $("h1") : here === "reset" ? $("#auth-email") : $(`.au-tabs [data-mode="${here}"]`))?.focus({ preventScroll: true });
  }

  if (here !== "sent") {
    for (const k in _auDraft) { const el = $(`#auth-${k}`); if (el && _auDraft[k]) el.value = _auDraft[k]; }
    root.addEventListener("input", (e) => {
      if (e.target.name in _auDraft) _auDraft[e.target.name] = e.target.value;
      e.target.removeAttribute("aria-invalid");
    }, on);
  }

  const line = $("[data-au-fit]");
  if (line) {
    const fit = () => auFit(line);
    fit();
    document.fonts?.ready.then(() => { if (!off.signal.aborted) fit(); });
    addEventListener("resize", fit, on);
  }

  let raf = 0;
  const flow = $("[data-au-flow]");
  if (flow) {
    let t0 = 0;
    const drift = (now) => {
      t0 ||= now;
      const len = flow.getComputedTextLength() / AU_RIBBON_REPEAT || 1;
      flow.setAttribute("startOffset", (((now - t0) / 1000 * 40) % len) - len);
      if (!calm) raf = requestAnimationFrame(drift);
    };
    drift(performance.now());
  }

  // Waiting for them to tap the link, here or on another device. Asks less often
  // as time goes on, and straight away when they come back to this tab.
  let timer = 0;
  if (state.authSent?.kind === "verify") {
    let tries = 0, busy = false;
    const look = async () => {
      clearTimeout(timer);
      if (busy || off.signal.aborted) return;
      busy = true;
      if (document.visibilityState === "visible") await auEnterIfVerified();
      busy = false;
      if (!off.signal.aborted) timer = setTimeout(look, Math.min(15000, 3000 + 250 * tries++));
    };
    timer = setTimeout(look, 3000);
    addEventListener("focus", look, on);
    document.addEventListener("visibilitychange", look, on);
  }

  _auCleanup = () => { off.abort(); clearTimeout(timer); cancelAnimationFrame(raf); };
}

/* ---------- actions ---------- */
function auError(msg, fieldId) {
  const box = document.getElementById("auth-error");
  if (!box) return;
  box.textContent = msg;
  box.style.display = msg ? "block" : "none";
  document.querySelectorAll(".au [aria-invalid]").forEach(el => el.removeAttribute("aria-invalid"));
  const field = msg && fieldId && document.getElementById(fieldId);
  if (field) { field.setAttribute("aria-invalid", "true"); field.focus(); }
}

// Runs one request with its button held down. `busy` is what the button says.
async function auBusy(btn, busy, work) {
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = busy;
  try { await work(); }
  catch (err) {
    console.error("[auth]", err);
    auError("That didn't go through. Check your connection and try again.");
  } finally { btn.disabled = false; btn.textContent = label; }
}

function auShowSent(sent) {
  state.authSent = sent;
  state.authNotice = null;
  render();
}

function auSubmit(btn) {
  const mode = AU_COPY[state.authMode] ? state.authMode : "signup";
  const value = (id) => document.getElementById(id)?.value || "";
  const email = value("auth-email").trim(), password = value("auth-password");
  auError("");
  if (!/^\S+@\S+\.\S+$/.test(email)) { auError(email ? "That doesn't look like a full email address." : "Enter your email.", "auth-email"); return; }
  if (mode === "signup" && password.length < AU_MIN_PASSWORD) { auError(`Use at least ${AU_MIN_PASSWORD} characters for your password.`, "auth-password"); return; }
  if (mode === "signin" && !password) { auError("Enter your password.", "auth-password"); return; }
  if (!window.EB) { auError("Sign-in isn't ready yet. Refresh the page and try again."); return; }

  if (mode === "reset") {
    auBusy(btn, "Sending…", async () => {
      const res = await window.EB.resetPassword(email);
      if (res.sent) auShowSent({ kind: "reset", email }); else auError(res.error, "auth-email");
    });
    return;
  }
  const grade = value("auth-grade") || "10";
  auBusy(btn, mode === "signup" ? "Creating account…" : "Signing in…", async () => {
    const res = mode === "signup"
      ? await window.EB.signUp({ email, password, name: value("auth-name").trim(), grade })
      : await window.EB.signInWithPassword({ email, password });
    if (!res.ok) { auError(res.error); return; }
    if (res.needsVerify) { auShowSent({ kind: "verify", email, error: res.sent ? "" : res.error }); return; }
    const problem = await finishSignIn({ profile: res.profile, isNew: res.isNew, grade, provider: "password" });
    if (problem) auError(problem);
  });
}

function auResend(btn) {
  const { kind, email } = state.authSent;
  auError("");
  auBusy(btn, "Sending…", async () => {
    const res = kind === "verify" ? await window.EB.resendVerification() : await window.EB.resetPassword(email);
    if (!state.authSent) return; // they got in, or went back, while it was sending
    if (!res.sent) { auError(res.error); return; }
    auShowSent({ kind, email, again: true });
    document.querySelector('[data-action="auth-resend"]')?.focus({ preventScroll: true });
  });
}

// "Use a different email" also drops the unverified session behind this one.
function auRestart() {
  const verify = state.authSent?.kind === "verify";
  if (verify) window.EB?.signOut();
  state.authMode = verify ? "signup" : "signin";
  auShowSent(null);
}

// Lets them in if the email has been verified by now. Quiet about failures,
// since it runs in the background.
async function auEnterIfVerified() {
  if (_auEntering || !window.EB || state.user) return;
  _auEntering = true;
  try {
    const res = await window.EB.checkVerified();
    if (res.verified && state.screen === "login") await finishSignIn({ profile: res.profile, isNew: res.isNew, provider: "password" });
  } catch (err) { console.warn("[auth] verification check failed", err); }
  finally { _auEntering = false; }
}

// Back from Firebase's "email verified" or "password changed" page. boot()
// calls this before the first render. The same browser still has the session
// and goes straight in; any other one is asked to sign in.
function auReturn() {
  const from = new URLSearchParams(location.search).get("auth");
  if (from !== "verified" && from !== "reset") return;
  history.replaceState({}, document.title, location.origin + location.pathname);
  if (state.user) return;
  state.screen = "login";
  state.authMode = "signin";
  state.authNotice = from === "verified" ? "Email verified. Sign in to get started." : "If you changed your password, sign in with the new one.";
  if (from === "verified") addEventListener("load", async () => { await window.EB?.ready; auEnterIfVerified(); }, { once: true });
}

function auTogglePassword(btn) {
  const input = btn.closest(".au-pw")?.querySelector("input");
  if (!input) return;
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  btn.textContent = show ? "Hide" : "Show";
  btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
}
