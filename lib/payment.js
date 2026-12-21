const PAYMENT_TONES = {
  invoice_not_issued: "unissued",
  awaiting_payment: "awaiting",
  paid: "paid",
};

export function getPaymentStatusView(paymentStatuses = [], statusId) {
  const list = Array.isArray(paymentStatuses) ? paymentStatuses : [];
  const status = list.find((item) => item?.id === statusId) ?? null;

  return {
    id: status?.id ?? null,
    title: status?.title ?? "Статус оплаты уточняется",
    description: status?.description ?? "",
    tone: PAYMENT_TONES[status?.id] ?? "unissued",
    independenceNote:
      "Оплата учитывается отдельно от обработки заявки. Оплаченный счёт не означает, что подбор товаров завершён.",
  };
}
