import { describe, expect, it } from "vitest";
import request from "@/data/request.json";
import {
  calculateLineTotal,
  calculateRequestTotals,
} from "@/lib/calculations";

describe("calculateRequestTotals", () => {
  it("считает предварительную сумму учебной заявки как 131786", () => {
    const totals = calculateRequestTotals(request.items);

    expect(totals.matchedCount).toBe(9);
    expect(totals.pendingCount).toBe(1);
    expect(totals.totalCount).toBe(10);
    expect(totals.preliminaryTotal).toBe(131786);
    expect(totals.isPreliminary).toBe(true);
  });

  it("не включает ожидающую позицию и позицию без числовой цены", () => {
    const totals = calculateRequestTotals([
      { status: "matched", quantity: 2, unitPrice: 1000 },
      { status: "pending", quantity: 5, unitPrice: 9999 },
      { status: "matched", quantity: 1, unitPrice: null },
    ]);

    expect(totals.matchedCount).toBe(1);
    expect(totals.pendingCount).toBe(1);
    expect(totals.preliminaryTotal).toBe(2000);
  });
});

describe("calculateLineTotal", () => {
  it("считает сумму подобранной строки и возвращает null для ожидающей", () => {
    expect(calculateLineTotal(request.items[0])).toBe(29400);
    expect(calculateLineTotal(request.items.at(-1))).toBeNull();
  });
});
