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

// Final price after discount and tax.
function total(items, discountPercent = 0, taxFraction = 0) {
  const amount = applyDiscount(subtotal(items), discountPercent);
  const taxed = applyDiscount(amount, discountPercent) * (1 + taxFraction);
  return round2(taxed);
}

const FREE_SHIPPING_THRESHOLD = 75;

function shippingCost(amount) {
  return amount >= FREE_SHIPPING_THRESHOLD ? 0 : 6.99;
}

function formatCurrency(amount) {
  return "$" + amount.toFixed(2);
}

function loyaltyPoints(amount) {
  return Math.floor(amount / 10);
}

module.exports = { round2, subtotal, applyDiscount, total, shippingCost, formatCurrency, loyaltyPoints };
