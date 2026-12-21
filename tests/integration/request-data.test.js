import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getRequest } from "@/lib/getRequest";
import { getRequestView } from "@/lib/getRequestView";
import { getStatuses } from "@/lib/getStatuses";

describe("request data flow", () => {
  it("собирает view-model из фасадов JSON и считает сумму по позициям", async () => {
    const request = await getRequest();
    const statuses = await getStatuses();
    const view = getRequestView({ request, statuses });

    expect(request.id).toBe("demo-request");
    expect(request.number).toBe("ЗК-2026-0148");
    expect(view.buyer.inn).not.toBe(view.payer.inn);
    expect(view.totals.preliminaryTotal).toBe(131786);
    expect(view.items).toHaveLength(10);
    expect(view.progress.currentStage?.id).toBe("matching_suppliers");
    expect(view.invoice.canDownload).toBe(false);
  });

  it("возвращает копию заявки, а не исходный JSON-модуль", async () => {
    const first = await getRequest();
    const second = await getRequest();

    first.number = "изменено";

    expect(second.number).toBe("ЗК-2026-0148");
  });

  it("кладёт PDF-счёт в public по URL заявки", async () => {
    const request = await getRequest();
    const pdf = await readFile(
      path.join(process.cwd(), "public", "invoices", "invoice.pdf"),
    );

    expect(request.invoice.fileUrl).toBe("/invoices/invoice.pdf");
    expect(pdf.subarray(0, 5).toString("latin1")).toBe("%PDF-");
    expect(pdf.subarray(-16).toString("latin1")).toMatch(/%%EOF/);
  });
});
