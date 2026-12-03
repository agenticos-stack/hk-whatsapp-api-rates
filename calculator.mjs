export const FREE_SERVICE_QUOTA = 1000;
export const HK_SERVICE_RATE_USD = 0.026;
export const HK_UTILITY_RATE_USD = 0.026;
export const HK_MARKETING_RATE_USD = 0.0732;
export const USD_TO_HKD = 7.8;
export const AGENTICOS_BASIC_USD = 19.99;

const round2 = (n) => Math.round(n * 100) / 100;

function clampInt(value, min, max, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, Math.round(num)));
}

/**
 * Pure calculator for October 1, 2026 Meta Hong Kong (+852) WABA costs
 * compared across SleekFlow, Wati, and AgenticOS Basic (built-in Official FavCRM WABA).
 *
 * @param {{
 *   seats?: number,
 *   serviceReplies?: number,
 *   utilityTemplates?: number,
 *   marketingTemplates?: number,
 *   billing?: "monthly" | "annual" | string,
 * }} [rawInput]
 */
export function calculateWabaMonthlyCosts(rawInput = {}) {
  const seats = clampInt(rawInput.seats, 1, 50, 5);
  const serviceReplies = clampInt(rawInput.serviceReplies, 0, 50000, 2500);
  const utilityTemplates = clampInt(rawInput.utilityTemplates, 0, 20000, 500);
  const marketingTemplates = clampInt(rawInput.marketingTemplates, 0, 20000, 150);
  const billing = rawInput.billing === "annual" ? "annual" : "monthly";

  const paidServiceCount = Math.max(0, serviceReplies - FREE_SERVICE_QUOTA);
  const serviceUsd = round2(paidServiceCount * HK_SERVICE_RATE_USD);
  const utilityUsd = round2(utilityTemplates * HK_UTILITY_RATE_USD);
  const marketingUsd = round2(marketingTemplates * HK_MARKETING_RATE_USD);
  const metaTotalUsd = round2(serviceUsd + utilityUsd + marketingUsd);

  let sleekflowPlan = "Essential";
  let sleekflowSoftwareUsd = billing === "annual" ? 49 : 69;
  if (seats > 3 && seats <= 10) {
    sleekflowPlan = "Pro";
    sleekflowSoftwareUsd = billing === "annual" ? 109 : 139;
  } else if (seats > 10) {
    sleekflowPlan = "Pro + extra seats";
    sleekflowSoftwareUsd = (billing === "annual" ? 109 : 139) + (seats - 10) * 25;
  }
  const sleekflowTotalUsd = round2(sleekflowSoftwareUsd + metaTotalUsd);

  let watiPlan = "Growth";
  let watiSoftwareUsd = billing === "annual" ? 49 : 69;
  if (seats > 3 && seats <= 5) {
    watiPlan = "Pro";
    watiSoftwareUsd = billing === "annual" ? 99 : 149;
  } else if (seats > 5) {
    watiPlan = "Pro + extra users";
    watiSoftwareUsd = (billing === "annual" ? 99 : 149) + (seats - 5) * 24;
  }
  const watiTotalUsd = round2(watiSoftwareUsd + metaTotalUsd);

  const agenticosSoftwareUsd = AGENTICOS_BASIC_USD;
  const agenticosTotalUsd = round2(agenticosSoftwareUsd + metaTotalUsd);

  const annualSavingsVsSleekFlowUsd = round2(
    Math.max(0, (sleekflowTotalUsd - agenticosTotalUsd) * 12),
  );
  const annualSavingsVsWatiUsd = round2(
    Math.max(0, (watiTotalUsd - agenticosTotalUsd) * 12),
  );

  const freeAppMaySuffice =
    seats <= 2 &&
    serviceReplies <= FREE_SERVICE_QUOTA &&
    utilityTemplates === 0 &&
    marketingTemplates === 0;

  return {
    inputs: { seats, serviceReplies, utilityTemplates, marketingTemplates, billing },
    meta: {
      paidServiceCount,
      serviceUsd,
      utilityUsd,
      marketingUsd,
      totalUsd: metaTotalUsd,
    },
    sleekflow: {
      plan: sleekflowPlan,
      softwareUsd: sleekflowSoftwareUsd,
      totalUsd: sleekflowTotalUsd,
    },
    wati: {
      plan: watiPlan,
      softwareUsd: watiSoftwareUsd,
      totalUsd: watiTotalUsd,
      hasWalletSpreadNote: true,
    },
    agenticos: {
      plan: "Basic",
      softwareUsd: agenticosSoftwareUsd,
      totalUsd: agenticosTotalUsd,
    },
    annualSavingsVsSleekFlowUsd,
    annualSavingsVsWatiUsd,
    freeAppMaySuffice,
  };
}

/**
 * Format a USD baseline amount into either USD or HKD string.
 * @param {number} usdAmount
 * @param {"HKD" | "USD" | string} [currency]
 */
export function formatCurrency(usdAmount, currency = "HKD") {
  const safeUsd = Number.isFinite(usdAmount) ? Math.max(0, usdAmount) : 0;
  if (currency === "USD") {
    return `US$${safeUsd.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  const hkd = Math.round(safeUsd * USD_TO_HKD);
  return `HK$${hkd.toLocaleString("en-US")}`;
}
