import { describe, expect, it } from "vitest";
import { calculateCartTotals } from "./calculateTotals.js";

describe("calculateCartTotals", () => {
  it("suma correctamente los items del carrito", () => {
    const totals = calculateCartTotals([
      { quantity: 2, unitPrice: 1000 },
      { quantity: 1.5, unitPrice: 2000 }
    ]);

    expect(totals.subtotal).toBe(5000);
    expect(totals.total).toBe(5000);
  });
});
