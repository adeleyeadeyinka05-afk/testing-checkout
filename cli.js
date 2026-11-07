const { total, formatCurrency } = require("./cart");

const [price, qty, discount] = process.argv.slice(2).map(Number);
console.log(formatCurrency(total([[price, qty]], discount, 0.05)));
