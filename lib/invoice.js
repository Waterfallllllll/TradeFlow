const DOWNLOADABLE_PAYMENT_STATUSES = new Set(["awaiting_payment", "paid"]);

const UNAVAILABLE_REASON =
  "Счёт появится, когда коммерческое предложение будет подготовлено.";

const MISSING_FILE_REASON =
  "Файл счёта сейчас недоступен. Повторите попытку позже.";

const AVAILABLE_DESCRIPTION =
  "Счёт сформирован. Файл можно скачать в формате PDF.";

function getInvoiceFile(invoice) {
  const fileUrl = invoice?.fileUrl?.trim() ?? "";
  const fileName = invoice?.fileName?.trim() || "invoice.pdf";

  return { fileUrl, fileName };
}

export function getInvoiceView(invoice, paymentStatus) {
  const { fileUrl, fileName } = getInvoiceFile(invoice);
  const statusAllowsDownload = DOWNLOADABLE_PAYMENT_STATUSES.has(paymentStatus);
  const canDownload = statusAllowsDownload && Boolean(fileUrl);

  if (canDownload) {
    return {
      canDownload: true,
      fileUrl,
      fileName,
      actionLabel: "Скачать счёт",
      description: AVAILABLE_DESCRIPTION,
      reason: "",
    };
  }

  const reason = statusAllowsDownload ? MISSING_FILE_REASON : UNAVAILABLE_REASON;
  const description = statusAllowsDownload
    ? MISSING_FILE_REASON
    : "Счёт по этой заявке ещё не сформирован.";

  return {
    canDownload: false,
    fileUrl: "",
    fileName,
    actionLabel: "Скачать счёт",
    description,
    reason,
  };
}
