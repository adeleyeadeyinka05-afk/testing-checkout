const { formatCurrency, parseAmount } = require("./cart");

test("formats other currencies", () => {
  expect(formatCurrency(84, "EUR")).toBe("€84.00");
  expect(formatCurrency(1234.5)).toBe("$1,234.50");
});

test("parses a formatted amount", () => {
  expect(parseAmount("$1,234.50")).toBe(1234.5);
});
