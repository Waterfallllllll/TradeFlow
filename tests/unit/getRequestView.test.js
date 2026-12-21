import { describe, expect, it } from "vitest";
import request from "@/data/request.json";
import statuses from "@/data/statuses.json";
import { formatMoney } from "@/lib/format";
import { getRequestView } from "@/lib/getRequestView";

describe("getRequestView", () => {
  it("собирает учебную заявку с текущим номером, суммой 131786 и недоступным счётом", () => {
    const view = getRequestView({ request, statuses });

    expect(view.number).toBe("ЗК-2026-0148");
    expect(view.receivedAtLabel).toBe("21 декабря 2026");
    expect(view.stageTitle).toBe("Подбираем товары у поставщиков");
    expect(view.matchedCountLabel).toBe("9 из 10 позиций");
    expect(view.preliminaryTotalLabel).toBe(formatMoney(131786));
    expect(view.totals.preliminaryTotal).toBe(131786);
    expect(view.isPreliminary).toBe(true);
    expect(view.invoice.canDownload).toBe(false);
    expect(view.payment.title).toBe("Счёт не выставлен");
    expect(view.items).toHaveLength(10);
    expect(view.items.at(-1).isPending).toBe(true);
  });

  it("открывает скачивание по статусу оплаты и не меняет этап обработки", () => {
    const view = getRequestView({
      request,
      statuses,
      processingStage: "matching_suppliers",
      paymentStatus: "awaiting_payment",
    });

    expect(view.stageTitle).toBe("Подбираем товары у поставщиков");
    expect(view.payment.title).toBe("Ожидает оплаты");
    expect(view.invoice.canDownload).toBe(true);
    expect(view.invoice.fileUrl).toBe("/invoices/invoice.pdf");
    expect(view.totals.preliminaryTotal).toBe(131786);
  });
});
