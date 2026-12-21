import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";
import { getInvoiceView } from "./invoice.js";

const request = JSON.parse(
  await readFile(new URL("../data/request.json", import.meta.url), "utf8"),
);

describe("getInvoiceView", () => {
  it("запрещает скачивание, пока счёт не выставлен", () => {
    const view = getInvoiceView(request.invoice, "invoice_not_issued");

    assert.equal(view.canDownload, false);
    assert.equal(view.fileUrl, "");
    assert.equal(view.actionLabel, "Скачать счёт");
    assert.equal(
      view.reason,
      "Счёт появится, когда коммерческое предложение будет подготовлено.",
    );
  });

  it("разрешает скачивание при статусах ожидания оплаты и оплаты", () => {
    const awaiting = getInvoiceView(request.invoice, "awaiting_payment");
    const paid = getInvoiceView(request.invoice, "paid");

    assert.equal(awaiting.canDownload, true);
    assert.equal(awaiting.fileUrl, "/invoices/invoice.pdf");
    assert.equal(awaiting.fileName, "invoice.pdf");
    assert.equal(paid.canDownload, true);
    assert.equal(paid.fileUrl, "/invoices/invoice.pdf");
  });

  it("не открывает скачивание без файла, даже если оплата уже ожидается", () => {
    const view = getInvoiceView({ fileName: "invoice.pdf" }, "awaiting_payment");

    assert.equal(view.canDownload, false);
    assert.equal(
      view.reason,
      "Файл счёта сейчас недоступен. Повторите попытку позже.",
    );
  });
});
