import type { Account } from "./types";

export type UtilizationScenario = {
  includedAccounts: number;
  excludedAccounts: number;
  totalBalance: number;
  totalLimit: number;
  payment: number;
  projectedBalance: number;
  currentUtilization: number | null;
  projectedUtilization: number | null;
};

export function parseAmount(value: unknown): number | null {
  if (typeof value !== "string" && typeof value !== "number") return null;
  const normalized = String(value).replace(/[$,\s]/g, "");
  if (!normalized || !/^\d+(?:\.\d{1,2})?$/.test(normalized)) return null;
  const amount = Number(normalized);
  return Number.isFinite(amount) && amount >= 0 ? amount : null;
}

export function utilizationScenario(accounts: Account[], paymentInput: unknown): UtilizationScenario {
  const revolving = accounts.filter((account) => account.kind === "Revolving");
  const complete = revolving.filter((account) => {
    const balance = parseAmount(account.balance);
    const limit = parseAmount(account.creditLimit);
    return balance !== null && limit !== null && limit > 0;
  });
  const totalBalance = complete.reduce((sum, account) => sum + (parseAmount(account.balance) ?? 0), 0);
  const totalLimit = complete.reduce((sum, account) => sum + (parseAmount(account.creditLimit) ?? 0), 0);
  const requestedPayment = parseAmount(paymentInput) ?? 0;
  const payment = Math.min(requestedPayment, totalBalance);
  const projectedBalance = Math.max(0, totalBalance - payment);
  return {
    includedAccounts: complete.length,
    excludedAccounts: revolving.length - complete.length,
    totalBalance,
    totalLimit,
    payment,
    projectedBalance,
    currentUtilization: totalLimit ? (totalBalance / totalLimit) * 100 : null,
    projectedUtilization: totalLimit ? (projectedBalance / totalLimit) * 100 : null,
  };
}

export function parseAgeMonths(value: unknown): number | null {
  if (typeof value !== "string") return null;
  const input = value.trim().toLowerCase();
  if (!input) return null;
  const years = input.match(/(\d+(?:\.\d+)?)\s*(?:years?|yrs?|y)\b/);
  const months = input.match(/(\d+(?:\.\d+)?)\s*(?:months?|mos?|m)\b/);
  if (!years && !months) return null;
  return Math.round((years ? Number(years[1]) * 12 : 0) + (months ? Number(months[1]) : 0));
}

export function accountAgeInsights(accounts: Account[]): string[] {
  const aged = accounts
    .map((account) => ({ account, months: parseAgeMonths(account.age) }))
    .filter((item): item is { account: Account; months: number } => item.months !== null);
  if (!aged.length) return ["Add an approximate age such as “4 years” to see account-age context."];
  const oldest = aged.reduce((current, item) => item.months > current.months ? item : current);
  const average = aged.reduce((sum, item) => sum + item.months, 0) / aged.length;
  const insights = [
    `${oldest.account.name || oldest.account.kind} is the oldest recorded item at about ${formatAge(oldest.months)}. Consider its history and terms before deciding whether to close it.`,
    `The ${aged.length} item${aged.length === 1 ? "" : "s"} with usable ages average about ${formatAge(average)}. New accounts may reduce average age, while the effect varies by profile and model.`,
  ];
  if (aged.length < accounts.length) insights.push(`${accounts.length - aged.length} recorded item${accounts.length - aged.length === 1 ? " has" : "s have"} no usable age, so this is a partial view.`);
  return insights;
}

function formatAge(months: number): string {
  if (months < 12) return `${Math.round(months)} month${Math.round(months) === 1 ? "" : "s"}`;
  const years = months / 12;
  return `${Number.isInteger(years) ? years : years.toFixed(1)} years`;
}
