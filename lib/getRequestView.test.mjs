import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";
import { getRequestView } from "./getRequestView.js";

const request = JSON.parse(
  await readFile(new URL("../data/request.json", import.meta.url), "utf8"),
);
const statuses = JSON.parse(
  await readFile(new URL("../data/statuses.json", import.meta.url), "utf8"),
);

describe("getRequestView", () => {
  it("собирает учебную заявку с суммой 131786 и недоступным счётом", () => {
    const view = getRequestView({ request, statuses });

    assert.equal(view.number, "ДЕМО-2026-001");
    assert.equal(view.matchedCountLabel, "9 из 10 позиций");
    assert.equal(view.preliminaryTotalLabel, "131\u00a0786\u00a0₽");
    assert.equal(view.totals.preliminaryTotal, 131786);
    assert.equal(view.isPreliminary, true);
    assert.equal(view.invoice.canDownload, false);
    assert.equal(
      view.invoice.reason,
      "Счёт появится, когда коммерческое предложение будет подготовлено.",
    );
    assert.equal(view.payment.title, "Счёт не выставлен");
    assert.equal(view.items.length, 10);
    assert.equal(view.items.at(-1).isPending, true);
  });

  it("открывает скачивание счёта по статусу оплаты и не меняет этап обработки", () => {
    const view = getRequestView({
      request,
      statuses,
      processingStage: "matching_suppliers",
      paymentStatus: "awaiting_payment",
    });

    assert.equal(view.stageTitle, "Подбираем товары у поставщиков");
    assert.equal(view.payment.title, "Ожидает оплаты");
    assert.equal(view.invoice.canDownload, true);
    assert.equal(view.invoice.fileUrl, "/invoices/invoice.pdf");
    assert.equal(view.totals.preliminaryTotal, 131786);
  });
});
