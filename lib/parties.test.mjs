import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { areSameParty, getPartyDetailRows } from "./parties.js";

describe("areSameParty", () => {
  it("считает стороны разными, если отличаются ИНН", () => {
    assert.equal(
      areSameParty(
        { name: "Демонстрационный покупатель", inn: "0000000000" },
        { name: "Демонстрационный плательщик", inn: "0000000001" },
      ),
      false,
    );
  });

  it("считает стороны одним юрлицом при одинаковом ИНН", () => {
    assert.equal(
      areSameParty(
        { name: "Демонстрационный покупатель", inn: "0000000000" },
        { name: "Другое написание", inn: "0000000000" },
      ),
      true,
    );
  });
});

describe("getPartyDetailRows", () => {
  it("возвращает только заполненные второстепенные реквизиты", () => {
    assert.deepEqual(
      getPartyDetailRows({
        kpp: "000000000",
        ogrn: " ",
        legalAddress: "Демонстрационный юридический адрес покупателя",
      }),
      [
        { key: "kpp", label: "КПП", value: "000000000" },
        {
          key: "legalAddress",
          label: "Юридический адрес",
          value: "Демонстрационный юридический адрес покупателя",
        },
      ],
    );
  });
});
