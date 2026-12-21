import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formatDate, formatMatchedCount, formatMoney } from "./format.js";

describe("format", () => {
  it("форматирует сумму как 131 786 ₽", () => {
    assert.equal(formatMoney(131786), "131\u00a0786\u00a0₽");
  });

  it("форматирует дату поступления", () => {
    assert.equal(formatDate("2026-12-21"), "21 декабря 2026");
  });

  it("форматирует число подобранных позиций", () => {
    assert.equal(formatMatchedCount(9, 10), "9 из 10 позиций");
  });
});
