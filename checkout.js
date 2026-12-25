/* ============================================================
   CHECKOUT
   One sheet of paper to choose on, one receipt that fills in as you go.
   Every pack shows its price. Choosing one sets how many slots the receipt
   has, and picking one day too many simply moves the order up a pack.

   Loaded after dashboard.js (shares its pictures, coins and dial) and before
   app.js, whose router calls renderCheckout() and mountCheckout() and supplies
   prices, entitlements and state at call time. payments.js talks to Razorpay.
   Styles live in checkout.css, scoped under .ck.
   ============================================================ */

// The packs in lib/pricing.js: sims_3 to sims_6, then sims_all.
const CK_MIN = 3, CK_MAX = 6;
const CK_COUNT = ["no", "one", "two", "three", "four", "five", "six"];
const CK_NTH = ["", "first", "second", "third", "fourth", "fifth", "sixth"];
const CK_X = dbIcon(`<path d="M7 7l10 10M17 7 7 17"/>`);

let _ckAdded = null;    // the day just picked, so only its row on the receipt moves
let _ckCodeCall = 0;    // newest coupon check, so a slow answer can't replace a newer one
let _ckCleanup = null;

/* ---------- opening it ---------- */
function openReportBuy() { ckOpen({ kind: "report" }); }
function openSimBuy(career) {
  const locked = ckLocked().length;
  if (!locked) { state.screen = "careers"; render(); return; }
  ckOpen({ kind: "sims", plan: locked < CK_MIN ? "all" : "pick", came: career?.id || null, picked: career ? [career.id] : [] });
}
function ckOpen(order) {
  if (!state.pricing) loadPricing();
  state.checkout = {
    kind: "sims", plan: "pick", came: null, picked: [], report: false,
    pack: CK_MIN,  // the size being bought
    asked: CK_MIN, // the size they chose; pack drops back to it when extra picks go
    code: "", codeOpen: false, coupon: null, checking: false,
    busy: false, error: null, done: null, ...order,
  };
  state.screen = "checkout";
  render();
}

// Days still to buy, grouped by field so the coin colours sit together.
function ckLocked() {
  if (state.entitlements?.allSims) return [];
  const owned = ownedSims();
  return dbReady().filter(c => !owned.has(c.id)).sort((a, b) => CAREER_GROUPS.indexOf(a.group) - CAREER_GROUPS.indexOf(b.group));
}

// Everything the page shows about the order, worked out in one place.
function ckOrder() {
  const co = state.checkout, sims = co.kind === "sims", locked = ckLocked(), n = locked.length;
  const all = sims && co.plan === "all", most = Math.min(CK_MAX, n);
  const pack = Math.max(CK_MIN, Math.min(most, co.pack)), few = sims && !all;
  const product = !sims ? "report" : all ? "sims_all" : `sims_${pack}`;
  const report = sims && co.report && !reportOwned();
  const minor = priceMinor(product);
  const full = fmtMoneyMinor(minor == null ? null : minor + (report ? priceMinor("report") : 0));
  const coupon = co.coupon?.valid ? co.coupon : null;
  return {
    co, sims, locked, n, all, most, pack, product, report, coupon, full,
    count: all ? n : pack,
    missing: few ? Math.max(0, pack - co.picked.length) : 0,
    extra: few ? Math.max(0, co.picked.length - pack) : 0, // they chose a smaller pack than they'd filled
    total: coupon ? coupon.display : full,
    free: !!coupon?.free,
  };
}
const ckDays = (n) => `${n} day${n === 1 ? "" : "s"}`;
const ckAll = (n) => n < CK_MIN ? `your last ${n === 1 ? "day" : "two days"}` : `all ${n} days`;

/* ---------- the sheet ---------- */
function renderCheckout() {
  const co = state.checkout;
  if (!co) { state.screen = "careers"; return renderDesk(renderCareers()); }
  if (co.kind === "sims" && !co.done) { // what they own can land after the page opens
    const locked = new Set(ckLocked().map(c => c.id));
    co.picked = co.picked.filter(id => locked.has(id));
  }
  const o = ckOrder();
  return `
  <div class="eb db ck" data-db="checkout">
    ${DB_FIELD}
    <div class="ck-grid">
      <main class="ck-sheet">
        <header class="ck-bar">
          <button class="db-back" data-action="checkout-back">${LP_CHEV}${co.kind === "report" ? "Compass" : "Careers"}</button>
          <span class="eb-word">The Early Builder</span>
        </header>
        ${co.done ? ckDone(co.done) : o.sims ? ckChoose(o) : ckReport(o)}
      </main>
      <aside class="ck-side" aria-label="Your order">
        <div class="ck-bill"><div class="ck-edge"><div class="ck-paper">${ckBill(o)}</div></div></div>
        ${co.done ? "" : `
        <ul class="ck-fine">
          <li>You pay once, through Razorpay. There's no subscription.</li>
          <li>Under 18? Get a parent or guardian's OK first.</li>
          <li>If something you paid for breaks, we fix it or refund you. Otherwise sales are final. <button ${dbGo("refunds")}>Refund policy</button></li>
        </ul>`}
      </aside>
    </div>
    ${co.done ? "" : `<div class="ck-dock">${ckDock(o)}</div>`}
  </div>`;
}

function ckChoose(o) {
  const { co, n } = o;
  const price = (id) => esc(priceDisplay(id));
  const each = (minor) => minor == null ? "…" : fmtMoneyMinor(minor);
  const option = (value, days, count, on) => {
    const id = `sims_${value}`, minor = priceMinor(id);
    return `
      <label class="ck-pack">
        <input class="eb-sr" type="radio" name="ck-plan" value="${value}" ${on ? "checked" : ""}>
        <span>${days}</span> <b>${price(id)}</b> <span class="ck-each">${each(minor == null ? null : minor / count)} each</span>
        <span class="ck-tick">${DB_CHECK}</span>
      </label>`;
  };
  const packs = Array.from({ length: Math.max(0, o.most - CK_MIN + 1) }, (_, i) => CK_MIN + i);
  const long = packs.some(k => priceDisplay(`sims_${k}`).length > 4); // $2.99 needs more room than ₹74
  return `
    <div class="ck-head">
      <div>
        <h1 class="eb-h1">Unlock more days</h1>
        <p class="eb-lede">${n > CK_MAX ? `Pick the ones you want, or take all ${n}.` : n >= CK_MIN ? "Pick the ones you want." : `You're down to ${ckAll(n)}.`} You pay once and they're yours for good.</p>
      </div>
    </div>
    ${packs.length > 1 ? `
    <fieldset class="ck-plans${n > CK_MAX ? "" : " few"}">
      <legend class="eb-sr">How many days do you want?</legend>
      <div class="ck-plan${long ? " long" : ""}" style="--c:${packs.length}"><span class="ck-plan-tag">Pick a few</span>${packs.map(k => option(k, ckDays(k), k, !o.all && k === o.pack)).join("")}
      </div>
      ${n > CK_MAX ? `<div class="ck-plan solo"><span class="ck-plan-tag sun">Take them all</span>${option("all", `All ${n} days`, n, o.all)}
      </div>` : ""}
    </fieldset>` : ""}
    ${reportOwned() ? "" : `<section class="ck-comp${o.report ? " on" : ""}" aria-labelledby="ck-comp-h">${ckCompass(o)}</section>`}
    <section class="ck-pick" aria-labelledby="ck-pick-h">
      <div class="ck-pick-head">${ckPickHead(o)}</div>
      <ul class="ck-coins">${o.locked.map(c => `
        <li><button data-ck="pick" data-id="${c.id}" aria-pressed="${o.all || co.picked.includes(c.id)}" ${o.all ? "disabled" : ""}>
          <span class="ck-coin">${dbCoin(c.id)}<span class="ck-tick">${DB_CHECK}</span></span>${esc(c.label)}</button></li>`).join("")}
      </ul>
    </section>`;
}

// The report sells itself on what it tells you. "Compass" alone means nothing to someone new.
function ckCompass(o) {
  return `
    <span class="ck-plan-tag">Compass report</span>
    <div class="ck-comp-copy">
      <h2 id="ck-comp-h">Not sure which careers fit you?</h2>
      <p>Answer five short assessments, about 15 minutes in all. Your report shows your best matches out of ${CAREERS.length} careers, the ones to avoid, and what to do in the next six months.</p>
      <div class="ck-comp-act">${o.report
        ? `<span class="ck-in"><span class="ck-tick">${DB_CHECK}</span>In your order</span><button class="eb-textbtn" data-ck="report" data-k="rep-card">Take it off</button>`
        : `<button class="eb-cta eb-cta-sm" data-ck="report" data-k="rep-card">Add it for ${esc(priceDisplay("report"))}</button><button class="eb-textbtn" data-ck="only-report">Buy only the report</button>`}</div>
    </div>
    <figure class="ck-sample"><figcaption>Example report</figcaption>
      <ul>${LP_FITS.map(([id, s]) => `<li>${dbCoin(id)}<span>${esc(lpCareer(id).label)}<small>${dbFitWord(s)}</small></span><b class="${dbFitCls(s)}">${s}</b></li>`).join("")}</ul>
    </figure>`;
}

// The heading over the coins doubles as the running instruction.
function ckPickHead(o) {
  const { co, n } = o, k = co.picked.length;
  let title = "Which days?", text = "", swap = "";
  if (o.all) {
    title = `You get ${ckAll(n)}`;
  } else if (o.missing) {
    text = k ? `Pick ${CK_COUNT[o.missing]} more.` : `Pick any ${CK_COUNT[o.pack]}.`;
  } else if (o.extra) {
    text = `You've picked ${CK_COUNT[k]}. Take ${CK_COUNT[o.extra]} off to pay for ${CK_COUNT[o.pack]}.`;
  } else if (k < o.most) {
    const more = o.coupon ? "" : ` for ${fmtMoneyMinor(priceMinor(`sims_${k + 1}`) - priceMinor(`sims_${k}`))} more`;
    text = `That's ${CK_COUNT[k]}. Add a ${CK_NTH[k + 1]}${more}, or pay when you're ready.`;
  } else if (k < n) {
    const more = o.coupon ? "" : ` for ${fmtMoneyMinor(priceMinor("sims_all") - priceMinor("sims_6"))} more`;
    text = `Six is the most you can pick one by one.`;
    swap = `<button class="eb-textbtn" data-ck="all" data-k="all">Take all ${n}${more}</button>`;
  } else {
    text = "That's every day you had left.";
  }
  return `<h2 id="ck-pick-h" tabindex="-1">${title}</h2><p aria-live="polite">${text}</p>${swap}`;
}

function ckReport(o) {
  const p = dbProgress(), started = p.quizzes.some(q => q.done);
  const step = (title, text, art) => `<li><div><h2>${title}</h2><p>${text}</p></div><div class="ck-step-art" aria-hidden="true">${art}</div></li>`;
  return `
    <div class="ck-head">
      <div>
        <h1 class="eb-h1">Unlock the Compass</h1>
        <p class="eb-lede">It works out which careers fit you, and why. You pay once and it's yours for good.</p>
      </div>
    </div>
    <ol class="ck-steps">
      ${step(p.done === 5 ? "Your five assessments are done" : p.done ? `Finish your last ${CK_COUNT[5 - p.done]} assessment${p.done === 4 ? "" : "s"}` : "Answer five short assessments",
        p.done === 5 ? "Nothing left to answer. Your report can be built straight away." : started ? "Carry on where you stopped. Your answers are saved." : "About 15 minutes in all. Stop whenever you like, your answers are saved.",
        `<span class="ck-row">${p.quizzes.map(q => dbQuizCoin(q.key)).join("")}</span>`)}
      ${step(`See ${CAREERS.length} careers ranked for you`, "Your best matches, the ones to avoid, and the reasons behind both.",
        `<span class="ck-row">${["director", "doctor", "robot", "founder"].map(id => dbCoin(id)).join("")}</span>`)}
      ${step("Follow your six-month plan", "Things you can actually do next, based on what fits you.", dbDial())}
    </ol>
    ${ckLocked().length ? `<p class="ck-swap">Want to live more days too? <button class="eb-textbtn" data-ck="add-days">Add days to this order</button></p>` : ""}`;
}

/* ---------- the receipt ---------- */
function ckBill(o) {
  const { co } = o;
  if (co.done) return ckPaidBill(co.done);
  const item = (art, label, end = "", cls = "") => `<li class="${cls}">${art}<span>${label}</span>${end}</li>`;
  const label = (id) => esc(CAREERS.find(c => c.id === id).label);
  const items = !o.sims ? item(dbDial(), "Compass report")
    : o.all ? item(`<span class="ck-row">${o.locked.filter((_, i) => i % Math.ceil(o.n / 4) === 0).slice(0, 4).map(c => dbCoin(c.id)).join("")}</span>`, o.n < CK_MIN ? o.locked.map(c => esc(c.label)).join(" and ") : `All ${o.n} days`, o.report ? `<b>${esc(priceDisplay("sims_all"))}</b>` : "")
    : co.picked.map(id => item(dbCoin(id), label(id), `<button data-ck="drop" data-id="${id}" data-k="drop-${id}" aria-label="Remove ${label(id)}">${CK_X}</button>`, id === _ckAdded ? "new" : "")).join("")
      + Array.from({ length: o.missing }, () => item(`<i></i>`, "Pick a day", "", "empty")).join("");
  // The two prices only need spelling out once there are two of them.
  const days = o.report && !o.all ? `<p class="ck-line ck-days"><span>${ckDays(o.count)}</span><b>${esc(priceDisplay(o.product))}</b></p>` : "";
  const code = o.coupon ? `<p class="ck-line"><span>Code ${esc(o.coupon.code)}, ${esc(o.coupon.label.toLowerCase())}</span><button class="eb-textbtn" data-ck="code-clear" data-k="code-clear">Remove</button></p>` : "";
  const pay = !state.pricing ? "Getting the price" : co.busy ? (o.free ? "Unlocking" : "Opening Razorpay") : o.free ? "Unlock for free" : `Pay ${esc(o.total)}`;
  return `
    <h2 tabindex="-1">Your order</h2>
    <ul class="ck-items">${items}</ul>
    ${days}
    ${!o.sims || reportOwned() ? "" : o.report
      ? `<ul class="ck-items ck-rep">${item(dbDial(), "Compass report", `<b>${esc(priceDisplay("report"))}</b><button data-ck="report" data-k="rep-row" aria-label="Remove Compass report">${CK_X}</button>`, _ckAdded === "report" ? "new" : "")}</ul>`
      : `<div class="ck-add">${dbDial()}<p><b>Compass report</b>Find your best fit</p><button class="db-chip" data-ck="report" data-k="rep-row" aria-label="Add the Compass report for ${esc(priceDisplay("report"))}">Add ${esc(priceDisplay("report"))}</button></div>`}
    ${code}
    <p class="ck-total${co.checking ? " wait" : ""}" aria-live="polite"><span>Total</span><span>${o.coupon ? `<s><span class="eb-sr">Was </span>${esc(o.full)}</s> ` : ""}<b>${esc(o.total)}</b></span></p>
    ${co.error ? `<p class="db-error" role="alert">${esc(co.error)}</p>` : ""}
    ${o.missing || o.extra
      ? `<button class="eb-cta ck-pay todo" data-ck="show-days" data-k="pay">${o.extra ? `Take ${CK_COUNT[o.extra]} day${o.extra === 1 ? "" : "s"} off` : `Pick ${CK_COUNT[o.missing]} ${co.picked.length ? "more " : ""}day${o.missing === 1 ? "" : "s"}`}</button>`
      : `<button class="eb-cta ck-pay" data-ck="pay" data-k="pay" ${co.busy || co.checking || !state.pricing ? "disabled" : ""}>${pay}${co.busy || !state.pricing ? "" : `<i>${LP_CHEV}</i>`}</button>`}
    ${o.coupon ? "" : co.codeOpen ? `
    <form class="ck-code" data-ck-code>
      <label class="eb-sr" for="ck-code">Coupon code</label>
      <input id="ck-code" data-k="code" placeholder="Coupon code" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(co.code)}">
      <button class="db-chip" data-k="code-go" ${co.checking ? "disabled" : ""}>${co.checking ? "Checking" : "Apply"}</button>
      ${co.coupon ? `<p role="alert">That code doesn't work. Check the spelling, or it may have expired.</p>` : ""}
    </form>` : `<button class="eb-textbtn ck-code-open" data-ck="code-open" data-k="code-open">Have a coupon code?</button>`}`;
}

// Phones: what's in the order, always under the thumb until the receipt is on screen.
function ckDock(o) {
  return `<p><b>${esc(o.total)}</b><span>${!o.sims ? "Compass report" : o.missing || o.extra ? `${o.co.picked.length} of ${o.pack} days picked` : `${ckDays(o.count)}${o.report ? " and the report" : ""}`}</span></p>
    <button class="eb-cta eb-cta-sm" data-ck="show-bill" data-k="bill">See your order</button>`;
}

/* ---------- paid ---------- */
function ckDone(d) {
  const p = dbProgress(), first = CAREERS.find(c => c.id === (d.ids.includes(d.came) ? d.came : d.ids[0]));
  if (!first) {
    return `
      <div class="ck-head ck-yes"><div><h1 class="eb-h1">Your Compass is unlocked</h1>
        <p class="eb-lede">${p.done === 5 ? "All five assessments are in, so your report is ready to build." : "Five short assessments, then your report. Start with whichever you like."}</p></div></div>
      ${p.done === 5 ? `<div class="db-actions">${dbBtn("Build my report", dbGo("report"))}</div>` : dbAssessments(p)}`;
  }
  const show = [first.id, ...d.ids.filter(id => id !== first.id)].slice(0, 5);
  return `
    <div class="ck-head ck-yes"><div><h1 class="eb-h1">${d.report ? "It's all unlocked" : d.all ? "Every day is unlocked" : "Your days are unlocked"}</h1>
      <p class="eb-lede">Start a day now, or find them under Careers whenever you like.${d.report ? " Your Compass is open too." : ""}</p></div></div>
    <ul class="db-fan">${show.map((id, i) => {
      const k = i - (show.length - 1) / 2;
      return `<li style="--k:${k};--a:${Math.abs(k)};--i:${i}"><button class="eb-pol db-pol" data-action="open-career" data-career-id="${id}">${dbPic(id)}<span class="eb-pol-cap"><span>${esc(CAREERS.find(c => c.id === id).label)}</span><span>You clock in at ${esc(dbStart(id))}</span></span></button></li>`;
    }).join("")}</ul>
    <div class="db-actions">${dbBtn(`Start your ${esc(first.label)} day`, `data-action="start-sim" data-career-id="${first.id}"`)}${d.report ? dbText("Open the Compass", dbGo("report")) : dbText("See all careers", dbGo("careers"))}</div>`;
}
function ckPaidBill(d) {
  const row = (art, label) => `<li>${art}<span>${label}</span></li>`;
  const rows = (d.ids.length ? row(`<span class="ck-row">${d.ids.slice(0, 4).map(id => dbCoin(id)).join("")}</span>`, ckDays(d.ids.length)) : "") + (d.report ? row(dbDial(), "Compass report") : "");
  return `
    <img class="ck-paid" src="${LP_IMG}clay-tick.webp" width="260" height="260" alt="">
    <h2>${d.free ? "All yours, free" : "Paid"}</h2>
    <ul class="ck-items">${rows}</ul>
    <p class="ck-total"><span>Total</span><span><b>${esc(d.total)}</b></span></p>`;
}

/* ---------- behaviour ---------- */
// Redraws only the parts that change, so the page never jumps while someone is choosing.
function ckUpdate() {
  const root = document.querySelector(".ck"), co = state.checkout;
  if (!root || !co) return;
  const o = ckOrder(), held = document.activeElement?.dataset?.k;
  root.querySelector(".ck-paper").innerHTML = ckBill(o);
  root.querySelector(".ck-dock").innerHTML = ckDock(o);
  const head = root.querySelector(".ck-pick-head");
  if (head) {
    // Swap the words, not the live region, or screen readers miss the change.
    const next = document.createElement("div");
    next.innerHTML = ckPickHead(o);
    head.querySelector("h2").textContent = next.querySelector("h2").textContent;
    head.querySelector("p").textContent = next.querySelector("p").textContent;
    head.querySelector("button")?.remove();
    if (next.querySelector("button")) head.append(next.querySelector("button"));
  }
  const comp = root.querySelector(".ck-comp");
  if (comp && comp.classList.contains("on") !== !!o.report) {
    comp.classList.toggle("on", !!o.report);
    comp.innerHTML = ckCompass(o);
  }
  root.querySelectorAll('[name="ck-plan"]').forEach(r => { r.checked = r.value === (o.all ? "all" : String(o.pack)); });
  root.querySelectorAll('[data-ck="pick"]').forEach(b => {
    b.setAttribute("aria-pressed", o.all || co.picked.includes(b.dataset.id));
    b.disabled = o.all;
  });
  _ckAdded = null;
  if (held && !root.contains(document.activeElement)) {
    (root.querySelector(`[data-k="${held}"]:not(:disabled)`) || root.querySelector(".ck-paper h2")).focus({ preventScroll: true });
  }
}

// The price moved, so a code has to be checked against the new one.
function ckChanged() {
  const co = state.checkout;
  co.error = null;
  if (co.coupon?.valid) ckCheckCode(co.coupon.code); else ckUpdate();
}

async function ckCheckCode(code) {
  const co = state.checkout, call = ++_ckCodeCall;
  code = code.trim();
  co.error = null;
  if (!code) { co.coupon = null; co.checking = false; ckUpdate(); return; }
  co.checking = true;
  ckUpdate();
  const o = ckOrder();
  let coupon = null, error = null;
  try {
    const r = await fetch(`/api/coupon?code=${encodeURIComponent(code)}&productId=${o.product}${o.report ? "&includeReport=1" : ""}`);
    if (!r.ok) throw new Error(r.status);
    const d = await r.json();
    coupon = d.valid ? d : { valid: false, code };
  } catch (e) {
    error = "We couldn't check that code just now. Try it again in a moment.";
  }
  if (call !== _ckCodeCall) return;
  co.checking = false;
  co.coupon = coupon;
  co.error = error;
  co.code = code;
  if (!coupon?.valid) co.codeOpen = true;
  if (state.checkout === co) ckUpdate();
}

function ckPay() {
  const o = ckOrder(), { co } = o;
  if (co.busy || co.checking || o.missing || o.extra || !state.pricing) return;
  if (!window.CareerSimPay) { co.error = "Checkout is still loading. Try again in a second."; ckUpdate(); return; }
  const simIds = o.sims && !o.all ? co.picked.slice() : undefined;
  const bought = { ids: !o.sims ? [] : simIds || o.locked.map(c => c.id), all: o.all, report: !o.sims || o.report, total: o.total, free: o.free, came: co.came };
  co.busy = true;
  co.error = null;
  ckUpdate();
  // A free code skips Razorpay. The server checks it and grants the unlock.
  const flow = o.free ? window.CareerSimPay.redeemFree : window.CareerSimPay.start;
  flow(o.product, {
    simIds, coupon: o.coupon?.code, includeReport: o.report,
    onSuccess: async () => {
      co.busy = false;
      co.done = bought;
      ckGrant(bought);
      if (state.checkout === co && state.screen === "checkout") render();
      await refreshEntitlements();
      ckGrant(bought); // paid for, even if the server's copy is a moment behind
    },
    onError: (err) => { co.busy = false; co.error = err?.message || "The payment didn't go through. Try again."; if (state.checkout === co) ckUpdate(); },
    onDismiss: () => { co.busy = false; if (state.checkout === co) ckUpdate(); },
  });
}
function ckGrant(d) {
  const e = state.entitlements || {};
  state.entitlements = { report: !!e.report || d.report, allSims: !!e.allSims || d.all, sims: [...new Set([...(e.sims || []), ...(d.all ? [] : d.ids)])] };
}

function ckScrollTo(el, focus) {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  focus?.focus({ preventScroll: true });
  el.scrollIntoView({ behavior: calm ? "instant" : "smooth", block: "start" });
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".ck button[data-ck]"), co = state.checkout;
  if (!btn || !co) return;
  const act = btn.dataset.ck, id = btn.dataset.id, root = btn.closest(".ck");
  if (act === "show-bill") return ckScrollTo(root.querySelector(".ck-side"), root.querySelector(".ck-paper h2"));
  if (act === "show-days") return ckScrollTo(root.querySelector(".ck-pick"), root.querySelector("#ck-pick-h"));
  if (co.busy) return; // the order is with Razorpay now
  if (act === "pay") return ckPay();
  if (act === "pick" || act === "drop") {
    if (co.picked.includes(id)) {
      co.picked = co.picked.filter(x => x !== id);
      if (co.pack > co.asked) co.pack = Math.max(co.asked, co.picked.length);
    }
    else if (co.picked.length < ckOrder().most) {
      co.picked = [...co.picked, id];
      co.pack = Math.max(co.pack, co.picked.length);
      _ckAdded = id;
    }
    else { // full: point at the line that says so
      const head = root.querySelector(".ck-pick-head");
      head.classList.remove("nudge");
      void head.offsetWidth;
      head.classList.add("nudge");
      return;
    }
    ckChanged();
  }
  else if (act === "all") { co.plan = "all"; ckChanged(); }
  else if (act === "report") { co.report = !co.report; if (co.report) _ckAdded = "report"; ckChanged(); }
  else if (act === "code-open") { co.codeOpen = true; ckUpdate(); root.querySelector("#ck-code").focus(); }
  else if (act === "code-clear") { _ckCodeCall++; Object.assign(co, { coupon: null, checking: false, code: "", codeOpen: false }); ckUpdate(); }
  else if (act === "only-report") ckOpen({ kind: "report", came: co.came, picked: co.picked, plan: co.plan, pack: co.pack, asked: co.asked });
  else if (act === "add-days") ckOpen({ kind: "sims", report: true, came: co.came, picked: co.picked, plan: ckLocked().length < CK_MIN ? "all" : co.plan, pack: co.pack, asked: co.asked });
});
document.addEventListener("change", (e) => {
  const co = state.checkout;
  if (!co || !e.target.closest(".ck")) return;
  if (co.busy) { ckUpdate(); return; }
  if (e.target.name === "ck-plan") {
    const v = e.target.value;
    co.plan = v === "all" ? "all" : "pick";
    if (v !== "all") co.pack = co.asked = Number(v);
    ckChanged();
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "ck-code" && state.checkout) state.checkout.code = e.target.value;
});
document.addEventListener("submit", (e) => {
  if (!e.target.matches("[data-ck-code]")) return;
  e.preventDefault();
  if (state.checkout && !state.checkout.busy) ckCheckCode(state.checkout.code);
});

// Called by the router right after any markup lands in #app (before paint).
function mountCheckout() {
  if (_ckCleanup) { _ckCleanup(); _ckCleanup = null; }
  const root = document.querySelector(".ck");
  if (!root) return;
  // A receipt taller than the window sticks by its foot, so Pay stays in reach.
  const side = root.querySelector(".ck-side"), size = new ResizeObserver(() => side.style.setProperty("--side-h", `${side.offsetHeight}px`));
  size.observe(side);
  const dock = root.querySelector(".ck-dock");
  const seen = new IntersectionObserver(([x]) => dock?.classList.toggle("off", x.isIntersecting || x.boundingClientRect.top < 0), { rootMargin: "0px 0px -120px 0px" });
  seen.observe(side);
  _ckCleanup = () => { size.disconnect(); seen.disconnect(); };
}
