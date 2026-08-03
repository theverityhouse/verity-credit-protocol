import { describe, expect, it } from "vitest";
import { accountAgeInsights, parseAgeMonths, parseAmount, utilizationScenario } from "../lib/insights";
import type { Account } from "../lib/types";

const accounts: Account[] = [
  { id: "1", name: "Everyday card", kind: "Revolving", balance: "$2,500", creditLimit: "10,000", age: "8 years", certainty: "Known" },
  { id: "2", name: "Second card", kind: "Revolving", balance: "500", creditLimit: "2,000", age: "2 years 6 months", certainty: "Estimated" },
];

describe("advanced educational calculations", () => {
  it("parses plain currency inputs but rejects descriptive values", () => {
    expect(parseAmount("$1,250.50")).toBe(1250.5);
    expect(parseAmount("about $1,250")).toBeNull();
  });
  it("caps payment at the included revolving balance", () => {
    const result = utilizationScenario(accounts, "4000");
    expect(result.currentUtilization).toBe(25);
    expect(result.projectedUtilization).toBe(0);
    expect(result.payment).toBe(3000);
  });
  it("excludes incomplete revolving accounts instead of assuming values", () => {
    const result = utilizationScenario([...accounts, { ...accounts[0], id: "3", creditLimit: "" }], "1000");
    expect(result.includedAccounts).toBe(2);
    expect(result.excludedAccounts).toBe(1);
    expect(result.projectedUtilization).toBeCloseTo(16.67, 1);
  });
  it("derives account-age context from approximate text", () => {
    expect(parseAgeMonths("2 years 6 months")).toBe(30);
    expect(accountAgeInsights(accounts)[0]).toContain("Everyday card");
  });
});
