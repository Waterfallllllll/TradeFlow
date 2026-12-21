import { describe, expect, it } from "vitest";
import request from "@/data/request.json";
import { formatMoney } from "@/lib/format";
import { getItemRows } from "@/lib/items";

describe("getItemRows", () => {
  it("связывает запрошенное и предложенное наименование текущей учебной заявки", () => {
    const [first] = getItemRows(request.items);

    expect(first.requestedName).toBe("Кабель ВВГнг 3х2,5 мм², бухта 100 м");
    expect(first.offeredName).toBe(
      "Кабель силовой ВВГнг(А)-LS 3х2,5 ГОСТ 31996-2012, бухта 100 м",
    );
    expect(first.quantityLabel).toBe("12 шт");
    expect(first.unitPriceLabel).toBe(formatMoney(2450));
    expect(first.lineTotalLabel).toBe(formatMoney(29400));
    expect(first.isPending).toBe(false);
  });

  it("для ожидающей позиции не показывает нулевую цену", () => {
    const pending = getItemRows(request.items).at(-1);

    expect(pending.isPending).toBe(true);
    expect(pending.requestedName).toBe("Кабель-канал 40х25 мм");
    expect(pending.offeredName).toBe("Ищем предложение поставщика");
    expect(pending.unitPriceLabel).toBe("Подбор продолжается");
    expect(pending.lineTotalLabel).toBe("Подбор продолжается");
    expect(pending.unitPriceLabel).not.toMatch(/0/);
    expect(pending.lineTotalLabel).not.toMatch(/0/);
  });
});
