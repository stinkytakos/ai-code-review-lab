import { test } from "node:test";
import assert from "node:assert/strict";
import { subtotal, applyCoupon, withTax, paginate, total } from "../src/pricing.js";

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

test("coupon is taken off before tax", () => {
  // $100 subtotal, $10 coupon, 12% tax -> (100 - 10) * 1.12 = $100.80
  assert.equal(total([{ price: 10000, qty: 1 }], 1000, 0.12), 10080);
});
