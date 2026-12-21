import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";
import { getItemRows } from "./items.js";

const request = JSON.parse(
  await readFile(new URL("../data/request.json", import.meta.url), "utf8"),
);

describe("getItemRows", () => {
  it("связывает запрошенное и предложенное наименование и считает сумму строки", () => {
    const [first] = getItemRows(request.items);

    assert.equal(first.requestedName, "Демонстрационная позиция 1 из заявки клиента");
    assert.equal(first.offeredName, "Демонстрационное предложение поставщика 1");
    assert.equal(first.quantityLabel, "12 шт");
    assert.equal(first.unitPriceLabel, "2\u00a0450\u00a0₽");
    assert.equal(first.lineTotalLabel, "29\u00a0400\u00a0₽");
    assert.equal(first.shipByLabel, "отгрузка до 28 декабря 2026");
    assert.equal(first.isPending, false);
  });

  it("для ожидающей позиции не показывает нулевую цену", () => {
    const pending = getItemRows(request.items).at(-1);

    assert.equal(pending.isPending, true);
    assert.equal(pending.offeredName, "Ищем предложение поставщика");
    assert.equal(pending.unitPriceLabel, "Подбор продолжается");
    assert.equal(pending.lineTotalLabel, "Подбор продолжается");
    assert.equal(pending.shipByLabel, "Срок уточняется");
    assert.doesNotMatch(pending.unitPriceLabel, /0/);
    assert.doesNotMatch(pending.lineTotalLabel, /0/);
  });
});
