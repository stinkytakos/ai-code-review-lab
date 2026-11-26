import { test } from "node:test";
import assert from "node:assert/strict";
import { subtotal, applyCoupon, withTax, paginate } from "../src/pricing.js";

test("subtotal multiplies price by quantity", () => {
  assert.equal(subtotal([{ price: 1000, qty: 2 }, { price: 250, qty: 1 }]), 2250);
});

test("coupon never takes the amount below zero", () => {
  assert.equal(applyCoupon(500, 200), 300);
  assert.equal(applyCoupon(500, 900), 0);
});

test("tax is added and rounded to the cent", () => {
  assert.equal(withTax(1000, 0.12), 1120);
});

test("paginate returns exactly one page", () => {
  const list = [1, 2, 3, 4, 5];
  assert.deepEqual(paginate(list, 1, 2), [1, 2]);
  assert.deepEqual(paginate(list, 2, 2), [3, 4]);
  assert.deepEqual(paginate(list, 3, 2), [5]);
});
