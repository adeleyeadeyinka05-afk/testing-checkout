const { total, formatCurrency } = require("./cart");

const [price, qty, discount, currency = "USD"] = process.argv.slice(2);
console.log(formatCurrency(total([[Number(price), Number(qty)]], Number(discount), 0.05), currency));
