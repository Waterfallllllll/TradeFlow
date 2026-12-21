import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getPaymentStatusView } from "./payment.js";

const paymentStatuses = [
  {
    id: "invoice_not_issued",
    title: "Счёт не выставлен",
    description: "Счёт по этой заявке ещё не сформирован.",
  },
  {
    id: "awaiting_payment",
    title: "Ожидает оплаты",
    description: "Счёт выставлен и ожидает оплаты.",
  },
  {
    id: "paid",
    title: "Оплачен",
    description: "Счёт оплачен.",
  },
];

describe("getPaymentStatusView", () => {
  it("возвращает учебный статус «Счёт не выставлен»", () => {
    const view = getPaymentStatusView(paymentStatuses, "invoice_not_issued");

    assert.equal(view.title, "Счёт не выставлен");
    assert.equal(view.tone, "unissued");
    assert.equal(view.description, "Счёт по этой заявке ещё не сформирован.");
  });

  it("возвращает статус ожидания оплаты и оплаты независимо от этапа обработки", () => {
    const awaiting = getPaymentStatusView(paymentStatuses, "awaiting_payment");
    const paid = getPaymentStatusView(paymentStatuses, "paid");

    assert.equal(awaiting.title, "Ожидает оплаты");
    assert.equal(awaiting.tone, "awaiting");
    assert.equal(paid.title, "Оплачен");
    assert.equal(paid.tone, "paid");
    assert.match(paid.independenceNote, /подбор товаров завершён/);
  });

  it("при неизвестном статусе не подставляет этап обработки", () => {
    const view = getPaymentStatusView(paymentStatuses, "matching_suppliers");

    assert.equal(view.id, null);
    assert.equal(view.title, "Статус оплаты уточняется");
    assert.equal(view.tone, "unissued");
  });
});
