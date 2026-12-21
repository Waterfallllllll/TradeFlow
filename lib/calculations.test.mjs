import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";
import { calculateRequestTotals } from "./calculations.js";

const request = JSON.parse(
  await readFile(new URL("../data/request.json", import.meta.url), "utf8"),
);

describe("calculateRequestTotals", () => {
  it("считает предварительную сумму девяти подобранных позиций как 131786", () => {
    const totals = calculateRequestTotals(request.items);

    assert.equal(totals.matchedCount, 9);
    assert.equal(totals.pendingCount, 1);
    assert.equal(totals.totalCount, 10);
    assert.equal(totals.preliminaryTotal, 131786);
    assert.equal(totals.isPreliminary, true);
  });

  it("не включает ожидающую позицию и позицию без цены", () => {
    const totals = calculateRequestTotals([
      {
        status: "matched",
        quantity: 2,
        unitPrice: 1000,
      },
      {
        status: "pending",
        quantity: 5,
        unitPrice: 9999,
      },
      {
        status: "matched",
        quantity: 1,
        unitPrice: null,
      },
    ]);

    assert.equal(totals.matchedCount, 1);
    assert.equal(totals.pendingCount, 1);
    assert.equal(totals.preliminaryTotal, 2000);
  });
});
