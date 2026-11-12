const { total, formatCurrency } = require("./cart");

const [price, qty, discount] = process.argv.slice(2).map(Number);
if ([price, qty, discount].some(Number.isNaN)) {
  console.error("Usage: node cli.js <price> <qty> <discountPercent>");
  process.exit(1);
}
console.log(formatCurrency(total([[price, qty]], discount, 0.05)));
