// Pure pricing helpers. Amounts are in cents to avoid floating-point drift.

export function subtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

// A coupon is a fixed amount off, never below zero.
export function applyCoupon(amount, coupon) {
  return Math.max(0, amount - coupon);
}

export function withTax(amount, rate) {
  return Math.round(amount * (1 + rate));
}

export function total(items, coupon, taxRate) {
  return withTax(applyCoupon(subtotal(items), coupon), taxRate);
}

// page is 1-based.
export function paginate(list, page, size) {
  const start = (page - 1) * size;
  return list.slice(start, start + size);
}
