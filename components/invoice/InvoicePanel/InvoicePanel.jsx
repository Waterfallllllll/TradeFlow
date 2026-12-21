import styles from "./InvoicePanel.module.scss";

export default function InvoicePanel({ invoice, payment }) {
  const canDownload = Boolean(invoice?.canDownload);
  const actionLabel = invoice?.actionLabel ?? "Скачать счёт";
  const reason = invoice?.reason ?? "";
  const reasonId = "invoice-unavailable-reason";
  const tone = payment?.tone ?? "unissued";
  const statusTitle = payment?.title ?? "Статус оплаты уточняется";
  const invoiceDescription = invoice?.description ?? "";
  const paymentDescription = payment?.description ?? "";
  const showPaymentDescription =
    Boolean(paymentDescription) && paymentDescription !== invoiceDescription;

  return (
    <section className={styles.section} aria-labelledby="invoice-heading">
      <h2 id="invoice-heading" className={styles.heading}>
        Счёт
      </h2>

      <article className={styles.card}>
        <div className={styles.header}>
          <p className={styles.kicker}>Статус оплаты</p>
          <p className={`${styles.chip} ${styles[tone]}`}>{statusTitle}</p>
        </div>
        {showPaymentDescription ? (
          <p className={styles.statusDescription}>{paymentDescription}</p>
        ) : null}
        <p className={styles.description}>{invoiceDescription}</p>

        <div className={styles.actions}>
          {canDownload ? (
            <a
              className={styles.download}
              href={invoice.fileUrl}
              download={invoice.fileName}
            >
              {actionLabel}
            </a>
          ) : (
            <button
              className={styles.downloadDisabled}
              type="button"
              disabled
              aria-describedby={reason ? reasonId : undefined}
            >
              {actionLabel}
            </button>
          )}
        </div>

        {canDownload || !reason ? null : (
          <p id={reasonId} className={styles.reason}>
            {reason}
          </p>
        )}
      </article>
    </section>
  );
}
