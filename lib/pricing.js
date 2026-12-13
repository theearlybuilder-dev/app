// -----------------------------------------------------------------------------
// Pricing engine — single source of truth for what things cost, per country,
// IN THE VISITOR'S OWN CURRENCY.
//
// The browser NEVER sends an amount. It sends a productId (+ which sims), and
// the server computes the price from: the agreed USD base, the country's
// purchasing-power factor, a hard floor, then converts to the local currency.
//
// How a price is built:
//   usd   = max(USD_base * PPP[country], FLOOR_USD)   <- the "real" value
//   local = usd * FX[currency]                        <- shown & charged locally
//
// PPP sets how much value to charge; FX just expresses it in local money. A
// US visitor pays USD, an Indian visitor INR, a German EUR — each a fair local
// amount, never below the floor.
//
// Currency scope: the major 2-decimal currencies Razorpay accepts (verified
// against the live test account). Everything else falls back to USD — a real,
// payable currency everywhere. To add a currency: add an FX rate + symbol and
// map its countries. (Avoid zero-decimal currencies like JPY/KRW here — they
// need special amount handling; they fall back to USD for now.)
//
// GO-LIVE NOTE: test mode accepts every currency. For LIVE non-INR charges,
// International Payments must be enabled on the Razorpay account, else live
// foreign-currency orders fail. INR always works.
// -----------------------------------------------------------------------------

export const BASE_USD = {
  report:   4.99,
  sims_3:   2.99,
  sims_4:   3.49,
  sims_5:   3.99,
  sims_6:   4.49,
  sims_all: 6.99,
};

export const TIER_COUNT = {
  sims_3: 3, sims_4: 4, sims_5: 5, sims_6: 6, sims_all: 'all',
};

export const PRODUCT_LABEL = {
  report:   'Compass report',
  sims_3:   '3 sims', sims_4: '4 sims', sims_5: '5 sims', sims_6: '6 sims',
  sims_all: 'All remaining sims',
};

// A sim id is only ever checked for SHAPE here, never against a hardcoded list.
// The client (app.js SIM_READY) is the single source of truth for which sims
// exist and are offered for sale, so adding a new sim there makes it buyable
// with no change needed in this file. This stays safe because: (a) the per-tier
// COUNT check below stops a buyer claiming more sims than the tier they paid
// for, and (b) a bogus id grants nothing playable — only real sims in CAREERS
// can ever be opened. So the worst a tampered id does is waste the buyer's own
// purchase on a string that unlocks nothing.
const SIM_ID_RE = /^[a-z0-9_]{1,24}$/;

// Purchasing-power factor vs the US (1.0). Unknown country -> default.
const PPP = {
  IN:0.30, PK:0.28, BD:0.28, NP:0.28, LK:0.30,
  US:1.00, CA:0.92, GB:0.95, IE:0.95, AU:0.95, NZ:0.90,
  DE:0.95, FR:0.95, NL:0.95, BE:0.95, AT:0.95, ES:0.75, IT:0.78, PT:0.70,
  PL:0.55, RO:0.50, GR:0.65, SE:0.95, NO:1.00, DK:0.95, FI:0.92, CH:1.10,
  BR:0.45, MX:0.45, AR:0.35, CO:0.40, CL:0.50, PE:0.40,
  ID:0.30, PH:0.30, VN:0.30, TH:0.40, MY:0.45, SG:0.90, HK:0.90,
  JP:0.85, KR:0.80, CN:0.55, TW:0.70,
  TR:0.35, RU:0.45, UA:0.35,
  ZA:0.45, NG:0.20, KE:0.25, EG:0.25, MA:0.35,
  AE:0.85, SA:0.70, QA:0.90, IL:0.85,
};
const PPP_DEFAULT = 0.60;

// Never cheaper than this, anywhere. Kept low because (a) Razorpay has NO fixed
// per-transaction fee, so tiny amounts aren't eaten, and (b) a higher floor
// flattens the cheap sim tiers in low-PPP markets (India etc.) into one price,
// killing the volume discount. Raise it if you want a higher minimum.
const FLOOR_USD = 0.49;

// Supported charge currencies: code -> { fx (USD->code), symbol, round }.
// `round`: 'whole' shows no decimals (INR), 'cents' shows 2.  FX ~ Dec 2026;
// refresh periodically.
const CURRENCIES = {
  USD: { fx: 1,    symbol: '$',    round: 'cents' },
  INR: { fx: 83,   symbol: '₹', round: 'whole' },
  EUR: { fx: 0.92, symbol: '€', round: 'cents' },
  GBP: { fx: 0.79, symbol: '£', round: 'cents' },
  AED: { fx: 3.67, symbol: 'AED ',  round: 'cents' },
  SGD: { fx: 1.34, symbol: 'S$',    round: 'cents' },
  CAD: { fx: 1.37, symbol: 'C$',    round: 'cents' },
  AUD: { fx: 1.52, symbol: 'A$',    round: 'cents' },
};

// Country -> currency code. Anything not listed falls back to USD.
const COUNTRY_CCY = {
  IN:'INR', US:'USD', GB:'GBP', AE:'AED', SG:'SGD', CA:'CAD', AU:'AUD',
  // Eurozone
  AT:'EUR', BE:'EUR', CY:'EUR', DE:'EUR', EE:'EUR', ES:'EUR', FI:'EUR',
  FR:'EUR', GR:'EUR', HR:'EUR', IE:'EUR', IT:'EUR', LT:'EUR', LU:'EUR',
  LV:'EUR', MT:'EUR', NL:'EUR', PT:'EUR', SI:'EUR', SK:'EUR',
};

export function pppFor(country) {
  const c = (country || '').toUpperCase();
  return PPP[c] != null ? PPP[c] : PPP_DEFAULT;
}

export function currencyFor(country) {
  const c = (country || '').toUpperCase();
  const code = COUNTRY_CCY[c] || 'USD';
  return { code, ...CURRENCIES[code] };
}

function formatAmount(cur, major) {
  const n = cur.round === 'whole'
    ? String(Math.round(major))
    : major.toFixed(2);
  return `${cur.symbol}${n}`;
}

// Price for one product in one country, in local currency.
export function priceFor(productId, country) {
  const base = BASE_USD[productId];
  if (base == null) return null;

  const usd = Math.max(base * pppFor(country), FLOOR_USD);
  const cur = currencyFor(country);

  const localFloat = usd * cur.fx;
  const major = cur.round === 'whole'
    ? Math.round(localFloat)
    : Math.round(localFloat * 100) / 100;
  const amountMinor = Math.round(major * 100); // Razorpay smallest-unit amount

  return {
    productId,
    label: PRODUCT_LABEL[productId],
    currency: cur.code,
    symbol: cur.symbol,
    amountMinor,
    display: formatAmount(cur, major),
    usd: Math.round(usd * 100) / 100,
  };
}

// Build a single payable price for a base product plus an optional Compass
// report add-on, so sim + report go through ONE Razorpay order and one charge.
// The report add-on only applies to sim tiers; for the report itself (or when
// off) this returns the plain price with addReport:false.
export function priceForOrder(productId, country, includeReport) {
  const base = priceFor(productId, country);
  if (!base) return null;
  const canAdd = includeReport && TIER_COUNT[productId] != null;
  if (!canAdd) return { ...base, addReport: false };

  const rep = priceFor('report', country);
  const amountMinor = base.amountMinor + rep.amountMinor;
  return {
    productId,
    label: `${base.label} + ${PRODUCT_LABEL.report}`,
    currency: base.currency,
    symbol: base.symbol,
    amountMinor,
    display: displayFromMinor(base.currency, amountMinor),
    usd: Math.round((base.usd + rep.usd) * 100) / 100,
    addReport: true,
    baseDisplay: base.display,
    reportDisplay: rep.display,
  };
}

export function catalog(country) {
  const cur = currencyFor(country);
  const out = {
    country: (country || '').toUpperCase() || null,
    currency: cur.code,
    symbol: cur.symbol,
    products: {},
  };
  Object.keys(BASE_USD).forEach((id) => { out.products[id] = priceFor(id, country); });
  return out;
}

export function validateSimSelection(productId, simIds) {
  const want = TIER_COUNT[productId];
  if (want == null) return { ok: false, error: 'not_a_sim_tier' };
  if (want === 'all') return { ok: true, ids: 'all' };
  if (!Array.isArray(simIds)) return { ok: false, error: 'sim_ids_required' };
  const ids = [...new Set(simIds)];
  if (ids.length !== want) return { ok: false, error: 'wrong_sim_count' };
  for (const id of ids) {
    if (!SIM_ID_RE.test(id)) return { ok: false, error: 'bad_sim_id:' + id };
  }
  return { ok: true, ids };
}

// -----------------------------------------------------------------------------
// Coupons — edit this map to add/remove codes. Two kinds, both validated +
// applied SERVER-SIDE so they can't be faked:
//   type:'pct'  — percent off (works across every currency).
//   type:'free' — unlocks the product for $0. Can't go through Razorpay (min
//                 charge is 1 unit), so the checkout flow detects coupon.free
//                 and grants the unlock via /api/redeem-coupon instead of
//                 opening the payment modal.
// Optional `expires`: a ms-epoch after which the code is dead (UTC).
// -----------------------------------------------------------------------------
export const COUPONS = {
  EARLYBUILDER: { type: 'pct', value: 30, label: '30% off' },
  LAUNCH50:     { type: 'pct', value: 50, label: '50% off' },
  // 1-day launch giveaway: everything free. Expires end of 2026-12-13 UTC.
  ALM3:         { type: 'free', label: 'Free', expires: Date.UTC(2026, 11, 13, 23, 59, 59) },
};

// True once a coupon carrying an `expires` is past it.
function couponExpired(c) {
  return c && c.expires != null && Date.now() > c.expires;
}

// Returns the coupon config if `code` is a currently-valid FREE coupon, else
// null. The redeem endpoint uses this to grant an unlock with no charge, so the
// browser can't fake a free grant without a real, unexpired free code.
export function freeCoupon(code) {
  const c = COUPONS[normalizeCoupon(code)];
  if (!c || c.type !== 'free' || couponExpired(c)) return null;
  return c;
}

export function normalizeCoupon(code) {
  return String(code || '').trim().toUpperCase();
}

export function displayFromMinor(currencyCode, minor) {
  const cur = CURRENCIES[currencyCode] || CURRENCIES.USD;
  const major = minor / 100;
  const n = cur.round === 'whole' ? String(Math.round(major)) : major.toFixed(2);
  return `${cur.symbol}${n}`;
}

// Apply a coupon to a priceFor() result. Returns the price unchanged with
// coupon:null when no code, coupon:{valid:false} for a bad code, or a discounted
// price with coupon:{valid:true,...} for a good one.
export function applyCoupon(price, code) {
  const norm = normalizeCoupon(code);
  if (!norm) return { ...price, coupon: null };
  const c = COUPONS[norm];
  if (!c) return { ...price, coupon: { code: norm, valid: false } };
  if (couponExpired(c)) return { ...price, coupon: { code: norm, valid: false, expired: true } };

  // A free coupon zeroes the price. The actual unlock is granted by
  // /api/redeem-coupon (this never reaches Razorpay); here we just reflect $0
  // and flag `free` so the client takes the redeem path.
  if (c.type === 'free') {
    return {
      ...price,
      amountMinor: 0,
      originalDisplay: price.display,
      display: 'Free',
      coupon: { code: norm, valid: true, label: c.label, free: true },
    };
  }

  let minor = price.amountMinor;
  if (c.type === 'pct') minor = Math.round(minor * (1 - c.value / 100));
  const cur = CURRENCIES[price.currency] || CURRENCIES.USD;
  if (cur.round === 'whole') minor = Math.round(minor / 100) * 100; // keep display == charge
  if (minor < 100) minor = 100; // Razorpay minimum (100 paise / smallest unit)

  return {
    ...price,
    amountMinor: minor,
    originalDisplay: price.display,
    display: displayFromMinor(price.currency, minor),
    coupon: { code: norm, valid: true, label: c.label },
  };
}
