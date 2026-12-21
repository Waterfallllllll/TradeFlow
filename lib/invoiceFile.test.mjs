import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";

const request = JSON.parse(
  await readFile(new URL("../data/request.json", import.meta.url), "utf8"),
);

describe("public invoice PDF", () => {
  it("лежит в public по URL заявки и является корректным PDF", async () => {
    const fileUrl = request.invoice?.fileUrl ?? "";

    assert.equal(fileUrl, "/invoices/invoice.pdf");
    assert.equal(request.invoice?.fileName, "invoice.pdf");

    const pdf = await readFile(new URL(`../public${fileUrl}`, import.meta.url));
    const header = pdf.subarray(0, 5).toString("latin1");
    const trailer = pdf.subarray(-16).toString("latin1");

    assert.equal(header, "%PDF-");
    assert.match(trailer, /%%EOF/);
    assert.ok(pdf.length > 1000);
  });
});
