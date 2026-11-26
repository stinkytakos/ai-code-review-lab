import _ from "lodash";

// Pure pricing helpers. Amounts are in cents to avoid floating-point drift.

export function subtotal(items) {
  return _.sumBy(items, (item) => item.price * item.qty);
}

// A coupon is a fixed amount off, never below zero.
export function applyCoupon(amount, coupon) {
  return Math.max(0, amount - coupon);
}

export function withTax(amount, rate) {
  return Math.round(amount * (1 + rate));
}

// Business rule: the coupon comes off the pre-tax amount, then tax is added.
export function total(items, coupon, taxRate) {
  return withTax(applyCoupon(subtotal(items), coupon), taxRate);
}

// page is 1-based.
export function paginate(list, page, size) {
  const start = (page - 1) * size;
  return list.slice(start, start + size);
}
