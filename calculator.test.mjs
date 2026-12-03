import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { calculateWabaMonthlyCosts, formatCurrency, USD_TO_HKD } from "./calculator.mjs";

test("free service replies stay $0 up to 1,000 replies/month", () => {
  const res = calculateWabaMonthlyCosts({
    seats: 2,
    serviceReplies: 1000,
    utilityTemplates: 0,
    marketingTemplates: 0,
  });
  assert.equal(res.meta.paidServiceCount, 0);
  assert.equal(res.meta.totalUsd, 0);
  assert.equal(res.freeAppMaySuffice, true);
  assert.equal(res.agenticos.totalUsd, 19.99);
});

test("service overflow + utility + marketing match October 2026 HK rates", () => {
  const res = calculateWabaMonthlyCosts({
    seats: 5,
    serviceReplies: 2500,
    utilityTemplates: 500,
    marketingTemplates: 150,
    billing: "monthly",
  });
  assert.equal(res.meta.paidServiceCount, 1500);
  assert.equal(res.meta.serviceUsd, 39);
  assert.equal(res.meta.utilityUsd, 13);
  assert.equal(res.meta.marketingUsd, 10.98);
  assert.equal(res.meta.totalUsd, 62.98);
  assert.equal(res.sleekflow.plan, "Pro");
  assert.equal(res.sleekflow.softwareUsd, 139);
  assert.equal(res.wati.plan, "Pro");
  assert.equal(res.wati.softwareUsd, 149);
  assert.equal(res.agenticos.totalUsd, 82.97);
});

test("annual billing and extra seat tiers compute cleanly", () => {
  const res = calculateWabaMonthlyCosts({
    seats: 12,
    serviceReplies: 0,
    utilityTemplates: 100,
    marketingTemplates: 0,
    billing: "annual",
  });
  assert.equal(res.sleekflow.plan, "Pro + extra seats");
  assert.equal(res.sleekflow.softwareUsd, 159);
  assert.equal(res.wati.plan, "Pro + extra users");
  assert.equal(res.wati.softwareUsd, 267);
  assert.equal(formatCurrency(10, "HKD"), `HK$${Math.round(10 * USD_TO_HKD)}`);
  assert.equal(formatCurrency(19.99, "USD"), "US$19.99");
});

test("rates-2026-hk.json matches calculator constants", () => {
  const json = JSON.parse(readFileSync(new URL("./rates-2026-hk.json", import.meta.url), "utf8"));
  assert.equal(json.meta.freeServiceQuotaMonthly, 1000);
  assert.equal(json.meta.serviceRateUsd, 0.026);
  assert.equal(json.meta.utilityRateUsd, 0.026);
  assert.equal(json.meta.marketingRateUsd, 0.0732);
});
