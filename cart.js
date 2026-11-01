// Checkout calculations for the demo shop.

function round2(n) {
  return Math.round(n * 100) / 100;
}

// items is an array of [unitPrice, quantity] pairs.
function subtotal(items) {
  return round2(items.reduce((sum, [price, qty]) => sum + price * qty, 0));
}

function applyDiscount(amount, percent) {
  return round2((amount * (100 - percent)) / 100);
}

function total(items, discountPercent = 0, taxRate = 0) {
  const sub = subtotal(items);
  const discounted = applyDiscount(sub, discountPercent);
  return round2(discounted * (1 + taxRate));
}

module.exports = { round2, subtotal, applyDiscount, total };
