const { subtotal, applyDiscount, total } = require("./cart");

describe("cart", () => {
  test("subtotal adds price x quantity", () => {
    expect(subtotal([[10, 2], [5.5, 1]])).toBe(25.5);
  });

  test("applyDiscount takes a percentage off", () => {
    expect(applyDiscount(100, 10)).toBe(90);
  });

  test("discount is applied only once", () => {
    // regression: 20% off 100 must be 80, not 64
    expect(total([[100, 1]], 20)).toBe(80);
  });

  test("total with no discount", () => {
    expect(total([[20, 3]])).toBe(60);
  });

  test("total adds tax", () => {
    expect(total([[100, 1]], 0, 0.05)).toBe(105);
  });
});
