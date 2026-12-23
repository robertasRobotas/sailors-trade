// Tier editing rules, ported from the Shopify app's Discount Tiers page
// (app/components/DiscountTiersPage/DiscountTiersPage.tsx). Keep the two in step.

export type Tier = { minCartAmount: number; discountPercentage: number };
export type EditableTier = { id: string; amount: string; percent: string };

/** Widgets are drawn for at most this many tiers. */
export const MAX_TIERS = 7;
/** Discounts from this size get a "check for typos" note. */
const BIG_DISCOUNT = 50;

export const money = (v: number) =>
  "$" + v.toLocaleString("en-US", Math.round(v * 100) % 100 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : { maximumFractionDigits: 0 });

/** A typed value as a number, or NaN when it is empty or not a number. */
const num = (v: string) => {
  const x = v.trim().replace(",", ".");
  return x === "" ? NaN : Number(x);
};

/** Keep digits and one decimal mark with at most 2 decimals. */
export const cleanInput = (v: string, maxWhole: number) => {
  const m = /^(\d*)(?:([.,])(\d*))?/.exec(v.replace(/[^0-9.,]/g, ""));
  const whole = (m?.[1] ?? "").slice(0, maxWhole);
  return m?.[2] === undefined ? whole : `${whole}${m[2]}${(m[3] ?? "").slice(0, 2)}`;
};

/** Check every row: totals must be unique, and a higher total must give a bigger discount. */
export function checkTiers(tiers: EditableTier[]) {
  const amounts = tiers.map((t) => num(t.amount));
  return tiers.map((tier, i) => {
    const a = amounts[i];
    const p = num(tier.percent);
    let below = -1;
    amounts.forEach((x, j) => {
      if (j !== i && x > 0 && x < a && (below < 0 || x > amounts[below])) below = j;
    });
    const belowPercent = below < 0 ? NaN : num(tiers[below].percent);
    let amountError = "";
    let percentError = "";
    if (Number.isNaN(a) || a <= 0) amountError = "Enter the cart total for this tier.";
    else if (amounts.some((x, j) => j < i && x === a)) amountError = `Another tier already starts at ${money(a)}.`;
    if (Number.isNaN(p) || p <= 0) percentError = "Enter the discount for this tier.";
    else if (p > 100) percentError = "The discount can’t be more than 100%.";
    else if (!amountError && !Number.isNaN(belowPercent) && p <= belowPercent)
      percentError = `Must be more than the ${money(amounts[below])} tier (${belowPercent}%).`;
    const error = amountError || percentError;
    return {
      tier,
      a,
      p,
      amountError,
      percentError,
      error,
      warning: !error && p >= BIG_DISCOUNT ? `${p}% off is a big discount. Check it’s not a typo.` : "",
    };
  });
}

/**
 * The tiers to show, lowest cart total first. While a row is half typed (40 on the way
 * to 400), leave out as few rows as possible so the discount still grows with the total.
 */
export function validTiers(tiers: EditableTier[]): Tier[] {
  const rows = tiers
    .map((t) => ({ minCartAmount: num(t.amount), discountPercentage: num(t.percent) }))
    .filter((t) => t.minCartAmount > 0 && t.discountPercentage > 0 && t.discountPercentage <= 100)
    .sort((x, y) => x.minCartAmount - y.minCartAmount);
  // best[i] is the longest list of growing tiers that ends with row i.
  const best: Tier[][] = [];
  rows.forEach((row, i) => {
    let before: Tier[] = [];
    for (let k = 0; k < i; k++) {
      const grows = rows[k].minCartAmount < row.minCartAmount && rows[k].discountPercentage < row.discountPercentage;
      if (grows && best[k].length > before.length) before = best[k];
    }
    best.push([...before, row]);
  });
  return best.reduce<Tier[]>((a, b) => (b.length > a.length ? b : a), []);
}

/** The next tier to add: 100 more and 1% more than the highest. Null when no more fit. */
export function nextTier(tiers: EditableTier[]): Omit<EditableTier, "id"> | null {
  const valid = validTiers(tiers);
  const maxPercent = Math.max(0, ...valid.map((t) => t.discountPercentage));
  if (tiers.length >= MAX_TIERS || maxPercent >= 100) return null;
  const maxAmount = Math.max(0, ...valid.map((t) => t.minCartAmount));
  return { amount: String(maxAmount + 100), percent: String(Math.min(100, maxPercent + 1)) };
}
