/* ============================================================
   LEGAL PAGES: privacy, terms, refunds, disclaimer.
   Loaded after landing.js and dashboard.js (shares their helpers) and before
   app.js, whose router calls renderLegal() / mountLegal() for any screen named
   in LEGAL. Styles live in legal.css, scoped under .lg.

   These pages describe what the app really does. If you change pricing, sign-in,
   what gets saved, or which outside services are used, change them here too.
   ============================================================ */

// Fill these in and they show up on every legal page. Indian e-commerce rules
// ask a site that takes payments to show its legal name, address, phone and a
// grievance officer. Use the name on the Razorpay account.
const LEGAL_OPERATOR = { name: "", address: "", phone: "", officer: "" };
const LEGAL_EMAIL = "hello@theearlybuilder.com";
const LEGAL_UPDATED = "24 December 2026";

const lgMail = `<a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>`;
const lgLink = (screen, label) => `<button ${dbGo(screen)}>${label}</button>`;
const lgList = (...items) => `<ul>${items.map(i => `<li>${i}</li>`).join("")}</ul>`;
const lgPairs = (...rows) => `<dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
const lgRunBy = () => `The Early Builder is run ${LEGAL_OPERATOR.name ? `by ${esc(LEGAL_OPERATOR.name)}, ` : ""}from India.`;

const LEGAL = {
  /* ---------- privacy ---------- */
  privacy: {
    tab: "Privacy", title: "Privacy policy",
    lede: "What we collect, why we need it, and how to get it back or get it deleted.",
    short: [
      "We save your name, email, grade, answers and results so your account works.",
      "We never sell your data or use it for ads.",
      "Razorpay takes the payments. We never get your full card number or PIN.",
      "Email us to see, fix or delete your data.",
    ],
    sections: () => [
      ["Who we are", `
        <p>${lgRunBy()} We decide how your data is used here, so we're the ones responsible for it. "We" and "us" mean The Early Builder.</p>`],
      ["What we collect", lgPairs(
        ["Your account", "Your name, email address, grade, the date you joined and how you sign in. If you use a password, Google Firebase stores it in scrambled form and we can't read it. If you use Google, Google shares your name, email address and profile photo."],
        ["Your answers", "Your assessment answers, the choices you make in simulations, and the scores, verdicts and report that come out of them."],
        ["Your purchases", "What you bought, the price, any coupon code, and Razorpay's order and payment numbers. Our Razorpay account also shows us how you paid and the contact details you gave at checkout, such as your phone number, your UPI ID or the last digits of your card."],
        ["Feedback and emails", "Anything you type into the optional form after a simulation, and any email you send us."],
        ["Visits", "How many people reach steps like finishing a first simulation. So we don't count you twice, we turn your IP address and browser type into a scrambled code and save that code instead of the address."],
        ["Your country", "Worked out from your IP address when you open the site, so prices show in the right currency."],
      )],
      ["What we don't collect", `
        <p>We don't get your full card number, CVV, PIN or bank password. We don't ask for your home address or a government ID. We don't collect your contacts or your exact location.</p>`],
      ["How we use it", `
        ${lgList(
          "To run your account and save your progress.",
          "To work out your scores, verdicts and report.",
          "To unlock what you bought, handle refunds and stop fraud.",
          "To fix problems and decide what to build next.",
          "To email you about your account, your purchases and changes to these pages, and now and then about The Early Builder. You can tell us to stop the last kind.",
        )}
        <p>Your scores, verdicts and report come from our own scoring rules, which run in your browser. We don't send your answers to an AI company. If that ever changes, we'll update this page and tell you first.</p>
        <p>We rely on your consent to do this, or your parent's or guardian's if you're under 18. For purchases, we also need some of it to give you what you paid for and to follow the law.</p>`],
      ["Who else handles it", `
        <p>These companies run parts of the site for us:</p>
        ${lgPairs(
          ["Google Firebase", "Sign-in, account emails and your saved progress."],
          ["Vercel", "Hosts the site and tells us which country you're visiting from."],
          ["Upstash", "Keeps the list of what you've unlocked, and the scrambled visit codes."],
          ["Razorpay", "Takes payments. We pass it your name, email, account ID and what you're buying."],
          ["Jotform", "Runs the feedback form. The form loads after a simulation even if you skip it, so Jotform can see your IP address."],
          ["Google Fonts", "Supplies our typefaces, so Google can see your IP address."],
        )}
        <p>Some of them store data outside India. We don't give your data to advertisers, recruiters, colleges or coaching companies. We'll share it with the authorities only if the law makes us.</p>`],
      ["Cookies and browser storage", `
        <p>We use your browser's storage to keep you signed in and to save your progress. Signing out doesn't erase that copy, so on a shared computer clear the site's data as well.</p>
        <p>We don't use advertising cookies. Razorpay, Google and Jotform may set their own cookies when their parts of the page load.</p>`],
      ["If you're under 18", `
        <p>In India you're legally a child until you turn 18. A parent or guardian needs to read this page and agree to it before you make an account.</p>
        <p>Parents and guardians can ask to see, correct or delete their child's data, or take back their permission, by emailing ${lgMail}. We may ask them to show us they're the parent or guardian. If a child made an account without permission, tell us and we'll delete it.</p>
        <p>We don't show ads to children or follow them around other websites.</p>`],
      ["How long we keep it", `
        <p>We keep your account and answers for as long as your account is open. Ask us to delete it and we'll remove your personal data within 30 days.</p>
        <p>We keep payment records for as long as Indian tax and accounting law says we must. Visit codes aren't linked to your account, and we keep them so our counts stay right.</p>`],
      ["Your rights", `
        <p>Email ${lgMail} and you can:</p>
        ${lgList(
          "get a copy of your data",
          "correct anything that's wrong",
          "have your data deleted",
          "take back your consent",
          "name someone to act for you if you die or can't do it yourself",
          "complain about how we've handled your data",
        )}
        <p>We'll answer within 30 days. Some of these rights only become law in India in May 2027, under the Digital Personal Data Protection Act, 2023. We follow them now. Once the Data Protection Board of India takes complaints, you can go to it if we don't sort things out.</p>
        <p>If you live somewhere with its own privacy law, such as the EU, the UK or California, you may have more rights. Write to us the same way.</p>`],
      ["Keeping it safe", `
        <p>The site and the companies above use encrypted connections. No website is perfectly safe, so pick a password you don't use anywhere else. If a leak affects your data, we'll tell you and the authorities the law names.</p>`],
      ["Changes to this policy", `
        <p>If we change something that matters, we'll tell you by email or in the app before it takes effect.</p>`],
    ],
  },

  /* ---------- terms ---------- */
  terms: {
    tab: "Terms", title: "Terms of service",
    lede: "The agreement between you and The Early Builder, in plain English.",
    short: [
      "Your first simulation is free, verdict included. More simulations and the Compass are paid.",
      "You pay once. There's no subscription and nothing renews.",
      "Under 18? A parent or guardian has to agree to this and approve any payment.",
      "Indian law applies.",
    ],
    sections: () => [
      ["Who this is between", `
        <p>${lgRunBy()} "We" and "us" mean The Early Builder. By making an account or buying something, you agree to these terms and to our ${lgLink("refunds", "refund policy")}. Our ${lgLink("privacy", "privacy policy")} explains what we do with your data. If you don't agree, please don't use the site.</p>`],
      ["Age and parents", `
        <p>Students of any age can use The Early Builder. If you're under 18, a parent or guardian must read these terms and agree to them for you. The agreement is then between us and them, and they're responsible for how you use the account.</p>`],
      ["Your account", `
        <p>Give us accurate details, keep your password to yourself and don't share your account. If you think someone else has got in, email us. To close your account, email ${lgMail} from the address you signed up with.</p>`],
      ["What you're getting", `
        <p>The Early Builder lets you try careers through short simulations and learn about yourself through assessments. It's guidance, not professional advice. The ${lgLink("disclaimer", "disclaimer")} explains its limits.</p>`],
      ["What's free and what's paid", `
        ${lgPairs(
          ["Free", "The first simulation you finish, with its verdict. You can play that one again whenever you like."],
          ["Paid simulations", "Packs of 3, 4, 5 or 6 that you choose, or all the ones you have left."],
          ["The Compass, paid", "Five assessments and your full report."],
        )}
        <p>The "all" pack covers every simulation that's live on the day you buy. Ones we add later may be included, but we don't promise that.</p>`],
      ["Paying", `
        <p>Prices depend on your country and are shown before you pay. The total at checkout is everything we charge, though your bank may add its own conversion fee. Razorpay handles the payment. Each payment is made once, and nothing renews.</p>
        <p>If you're under 18, a parent or guardian must make the payment or say yes to it first.</p>
        <p>You can use one coupon code per order. Codes can expire, can't be swapped for cash and can't be added after you've paid. If a price is plainly a mistake, we may cancel the order and refund you in full.</p>`],
      ["After you buy", `
        <p>What you buy unlocks in your account straight away. Nothing gets shipped. It doesn't expire, and it stays unlocked for as long as The Early Builder is running. If we ever close, we'll try to tell you early enough to save your report.</p>
        <p>A purchase belongs to your account. You can't resell it or move it to someone else.</p>`],
      ["Refunds", `
        <p>If something you paid for doesn't work, we'll fix it or refund you. Otherwise, sales are final. The ${lgLink("refunds", "refund policy")} has the details.</p>`],
      ["Fair use", `
        <p>Please don't:</p>
        ${lgList(
          "break into other people's accounts",
          "attack the site or try to get around the paywall",
          "copy our content in bulk with bots or scripts",
          "upload anything harmful",
          "use The Early Builder to harass anyone or break the law",
        )}`],
      ["Your answers", `
        <p>Your answers, choices and anything you write belong to you. You let us store and use them to run your account and to improve The Early Builder. When we use them to improve it, we look at totals that don't identify you. We won't publish or sell them.</p>`],
      ["Our work", `
        <p>The simulations, assessments, reports, design and code belong to The Early Builder. You're welcome to use them for yourself and to share your own report. Don't resell them, republish them or use them to build a competing product.</p>`],
      ["How the results are made", `
        <p>Our own scoring rules work out your scores, verdicts and report. Some of the writing on the site was made with the help of AI tools. Either can be wrong, so check anything important.</p>`],
      ["Keeping it running", `
        <p>We work to keep the site up, but we can't promise it will never go down or lose data. Save a copy of anything you care about. We may change or remove features. None of this affects your right to a refund when something you paid for doesn't work.</p>`],
      ["Suspending or closing accounts", `
        <p>We can suspend or close an account that breaks these terms or puts other people at risk. If we close yours when you haven't broken them, we'll help you get a copy of your data and refund anything you bought and hadn't used.</p>`],
      ["What we're responsible for", `
        <p>We provide The Early Builder as it is, without guarantees beyond what these terms and the law give you. As far as the law allows, we're not responsible for indirect losses, such as a college or job decision that didn't work out. The most we'd owe you for any claim is what you paid us in the last 12 months or ₹8,000, whichever is more.</p>
        <p>Nothing here limits a responsibility or a consumer right that the law says can't be limited.</p>`],
      ["Law and disputes", `
        <p>The laws of India apply to these terms. If something goes wrong, email us first, because most problems can be fixed that way. If we can't agree, the courts of India will decide.</p>
        <p>You can also call India's National Consumer Helpline on 1915 or take a complaint to a consumer commission. If you live outside India, you keep any consumer rights your own country says can't be taken away.</p>`],
      ["Changes to these terms", `
        <p>If we change something that matters, we'll tell you at least 14 days before it takes effect. If you signed up before ${LEGAL_UPDATED}, this version starts for you 14 days after we tell you about it.</p>`],
    ],
  },

  /* ---------- refunds ---------- */
  refunds: {
    tab: "Refunds", title: "Refund policy",
    lede: "If something you paid for doesn't work, we fix it or you get your money back.",
    short: [
      "It doesn't work and we can't fix it: you get a refund.",
      "You were charged twice, or paid and nothing unlocked: you get a refund.",
      "You changed your mind or didn't like your verdict: no refund.",
      "Your first simulation is free, so you can try one before you pay.",
    ],
    sections: () => [
      ["When you get a refund", lgList(
        "You paid and it never unlocked.",
        "A simulation, assessment or report you bought won't open, or breaks before you can finish it, and we can't fix it.",
        "You were charged twice or charged the wrong amount. We refund the extra.",
        "What you got isn't what we described when you bought it.",
      )],
      ["When you don't", `
        <p>If everything works, sales are final. That includes when:</p>
        ${lgList(
          "you changed your mind or didn't get round to using it",
          "you don't agree with your score, verdict or report",
          "you picked a simulation you didn't mean to",
          "you forgot to use a coupon code",
        )}`],
      ["How to ask", `
        <p>Email ${lgMail} with the address on your account, what you bought and what went wrong. If you have it, add the payment ID from your Razorpay receipt, which starts with "pay_". A screenshot helps too. We'll reply within 48 hours.</p>`],
      ["What happens next", `
        <p>We try to fix it first. If we can't do that within 7 days of your email, we refund you. If only part of a pack is broken, we refund that part.</p>
        <p>The money goes back the way you paid, through Razorpay. It usually takes 5 to 7 working days to arrive, and some banks take longer. We don't charge a fee. Anything we refund locks again.</p>`],
      ["Cancelling", `
        <p>There's no subscription, so there's nothing to cancel. You can leave checkout at any point before you pay and it costs you nothing.</p>`],
      ["Delivery", `
        <p>Everything we sell is digital, so nothing gets shipped. It unlocks in your account as soon as your payment goes through. If it hasn't, refresh the page. If it's still locked, email us.</p>`],
      ["If you're under 18", `
        <p>A parent or guardian must make the payment or say yes to it first. If your child paid without asking you, email us from your own address.</p>`],
      ["Your legal rights", `
        <p>This policy doesn't take away any right you have under India's Consumer Protection Act, 2019, or under the law where you live. If you're not happy with our answer, you can call the National Consumer Helpline on 1915.</p>`],
    ],
  },

  /* ---------- disclaimer ---------- */
  disclaimer: {
    tab: "Disclaimer", title: "Disclaimer",
    lede: "The Early Builder helps you think about careers. It doesn't pick one for you.",
    short: [
      "Nothing here is professional advice.",
      "A whole day squeezed into about five minutes leaves things out.",
      "Pay figures are rough, and most of them are for the US.",
      "We can't promise you a job, a college place or a happy career.",
    ],
    sections: () => [
      ["Not professional advice", `
        <p>Nothing on The Early Builder is career, legal, financial, medical or psychological advice. We look at one slice of who you are. For big decisions, talk to people who know you and to a qualified professional.</p>`],
      ["Simulations are simplified", `
        <p>A simulation is one working day in about five minutes. We cut the boring middles and turn up the drama, so it can't tell you what ten years in a job feels like. The people in them are made up.</p>`],
      ["Scores aren't grades", `
        <p>A low score means the job asks for things you don't lean towards. It doesn't mean you couldn't do it. Assessments are there to help you reflect. They aren't medical, psychological or admissions tests.</p>`],
      ["Pay and job facts", `
        <p>Salaries, hours and career paths are rough estimates from when we wrote them, and they go out of date. Most pay figures are in US dollars and describe jobs in the US. Pay, training and entrance exams in India and other countries can be very different, so check local sources.</p>`],
      ["Mistakes happen", `
        <p>Some of the writing was made with the help of AI tools, and we get things wrong too. Check anything important. If you spot a mistake, tell us at ${lgMail}.</p>`],
      ["No promises about your future", `
        <p>Using The Early Builder doesn't guarantee you a job, an internship, a college place, an income or happiness in a career. It's a mirror, not a magic wand.</p>`],
      ["Other companies", `
        <p>We mention courses, tools, colleges and employers to give you ideas. That doesn't mean they work with us or approve of us, and we're not responsible for what they do.</p>`],
    ],
  },
};

let _lgLast = null;   // last legal page shown, so the entrance plays on arrival and never on a redraw
let _lgCleanup = null;

function renderLegal(id) {
  const doc = LEGAL[id], sections = doc.sections(), op = LEGAL_OPERATOR;
  const officer = op.officer || op.name;
  const details = [["Run by", op.name], ["Address", op.address], ["Phone", op.phone], ["Grievance officer", officer]].filter(([, v]) => v);
  return `
  <div class="eb lg" data-lg="${id}">
    ${lpScallops("on-teal lg-field", [[250,60,210],[620,-60,260],[980,20,190],[1330,-20,250],[-30,330,200],[1480,330,190],[60,880,240],[470,960,210],[860,930,230],[1250,900,220],[1500,700,170]])}
    <div class="lg-frame">
      <header class="lg-bar">
        <button class="eb-word" data-action="home" aria-label="The Early Builder, home">The Early Builder</button>
        <button class="eb-go" data-action="home">${state.user ? "Dashboard" : "Home"}</button>
      </header>
      <nav class="lg-tabs" aria-label="Legal pages">
        ${Object.entries(LEGAL).map(([k, d]) => `<button class="${k === id ? "on" : ""}" ${dbGo(k)} ${k === id ? `aria-current="page"` : ""}>${d.tab}</button>`).join("")}
      </nav>
      <main>
        <div class="lg-wrap lg-head">
          <div class="lg-head-copy">
            <h1 class="eb-h1" data-type="${doc.title}">${doc.title}</h1>
            <p class="eb-lede">${doc.lede}</p>
            <p class="lg-date">Last updated ${LEGAL_UPDATED}</p>
          </div>
          <section class="lg-short" aria-labelledby="lg-short-h">
            <h2 id="lg-short-h">In short</h2>
            <ul>${doc.short.map(s => `<li>${s}</li>`).join("")}</ul>
          </section>
        </div>
        <div class="lg-wrap lg-cols">
          <details class="lg-toc">
            <summary>Jump to a section${LP_CHEV}</summary>
            <nav aria-label="On this page"><ol>${sections.map(([h], i) => `<li><button data-lg-jump="${i + 1}">${h}</button></li>`).join("")}</ol></nav>
          </details>
          <div class="lg-body">
            ${sections.map(([h, body], i) => `
            <section id="lg-${i + 1}" aria-labelledby="lg-h${i + 1}">
              <span class="lg-num" aria-hidden="true">${i + 1}</span>
              <div><h2 id="lg-h${i + 1}" tabindex="-1">${h}</h2>${body}</div>
            </section>`).join("")}
          </div>
        </div>
        <section class="lg-contact">
          <div class="lg-wrap">
            <div>
              <h2 class="eb-h2">Questions or complaints?</h2>
              <p>Write to us. We reply within 48 hours and settle complaints within a month.</p>
            </div>
            <a class="eb-cta" href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>
            ${details.length ? `<dl>${details.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
          </div>
        </section>
      </main>
      <footer class="db-foot">
        <span>© 2026 The Early Builder</span>
        <nav aria-label="Footer">${Object.entries(LEGAL).map(([k, d]) => `<button ${dbGo(k)}>${d.tab}</button>`).join("")}</nav>
      </footer>
    </div>
  </div>`;
}

// Called by the router right after any markup lands in #app (before paint).
function mountLegal() {
  if (_lgCleanup) { _lgCleanup(); _lgCleanup = null; }
  const root = document.querySelector(".lg");
  if (!root) { _lgLast = null; return; }
  const here = root.dataset.lg, came = _lgLast;
  _lgLast = here;

  root.querySelectorAll("[data-type]").forEach(lpType);
  root.classList.add(came === here ? "lg-still" : "lg-enter");
  void root.offsetWidth; // settle the starting pose so the letters have somewhere to come from
  root.querySelectorAll("[data-type]").forEach(el => el.classList.add("in"));

  // The contents list is always open beside the text, and folds away on small screens.
  const toc = root.querySelector(".lg-toc"), wide = matchMedia("(min-width: 1041px)");
  const fold = () => { toc.open = wide.matches; };
  fold();
  wide.addEventListener("change", fold);

  root.addEventListener("click", (e) => {
    const jump = e.target.closest("[data-lg-jump]");
    if (!jump) return;
    if (!wide.matches) toc.open = false;
    const head = root.querySelector(`#lg-h${jump.dataset.lgJump}`);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    head.focus({ preventScroll: true });
    head.closest("section").scrollIntoView({ behavior: calm ? "instant" : "smooth", block: "start" });
  });

  const mark = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    root.querySelectorAll("[data-lg-jump]").forEach(b => b.toggleAttribute("aria-current", `lg-${b.dataset.lgJump}` === e.target.id));
  }), { rootMargin: "-15% 0px -75% 0px" });
  root.querySelectorAll(".lg-body > section").forEach(s => mark.observe(s));

  _lgCleanup = () => { mark.disconnect(); wide.removeEventListener("change", fold); };
}
