import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formatPendingCount } from "./format.js";

describe("formatPendingCount", () => {
  it("форматирует одну позицию в подборе", () => {
    assert.equal(formatPendingCount(1), "1 позиция в подборе");
  });

  it("форматирует несколько позиций в подборе", () => {
    assert.equal(formatPendingCount(2), "2 позиции в подборе");
    assert.equal(formatPendingCount(5), "5 позиций в подборе");
  });

  it("сообщает, если позиций в подборе нет", () => {
    assert.equal(formatPendingCount(0), "Нет позиций в подборе");
  });
});
