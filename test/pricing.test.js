import { test } from "node:test";
import assert from "node:assert/strict";
import { monthlyPrice, priceForSeats } from "../src/pricing.js";

test("monthly price per plan", () => {
  assert.equal(monthlyPrice("solo"), 240);
  assert.equal(monthlyPrice("team"), 680);
});

test("unknown plans throw", () => {
  assert.throws(() => monthlyPrice("enterprise"), /Unknown plan/);
});

test("seats pick the plan", () => {
  assert.equal(priceForSeats(1), 240);
  assert.equal(priceForSeats(2), 680);
  assert.equal(priceForSeats(5), 1360);
});
