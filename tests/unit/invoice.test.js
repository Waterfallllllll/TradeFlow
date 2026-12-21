import { describe, expect, it } from "vitest";
import request from "@/data/request.json";
import { getInvoiceView } from "@/lib/invoice";

describe("getInvoiceView", () => {
  it("запрещает скачивание, пока счёт не выставлен", () => {
    const view = getInvoiceView(request.invoice, "invoice_not_issued");

    expect(view.canDownload).toBe(false);
    expect(view.fileUrl).toBe("");
    expect(view.reason).toBe(
      "Счёт появится, когда коммерческое предложение будет подготовлено.",
    );
  });

  it("разрешает скачивание при ожидании оплаты и после оплаты", () => {
    const awaiting = getInvoiceView(request.invoice, "awaiting_payment");
    const paid = getInvoiceView(request.invoice, "paid");

    expect(awaiting.canDownload).toBe(true);
    expect(awaiting.fileUrl).toBe("/invoices/invoice.pdf");
    expect(awaiting.fileName).toBe("invoice.pdf");
    expect(paid.canDownload).toBe(true);
    expect(paid.fileUrl).toBe("/invoices/invoice.pdf");
  });

  it("не открывает скачивание без файла", () => {
    const view = getInvoiceView({ fileName: "invoice.pdf" }, "awaiting_payment");

    expect(view.canDownload).toBe(false);
    expect(view.reason).toBe(
      "Файл счёта сейчас недоступен. Повторите попытку позже.",
    );
  });
});
