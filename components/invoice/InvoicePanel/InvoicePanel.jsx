import styles from "./InvoicePanel.module.scss";

export default function InvoicePanel({ invoice }) {
  const canDownload = Boolean(invoice?.canDownload);
  const actionLabel = invoice?.actionLabel ?? "Скачать счёт";
  const reason = invoice?.reason ?? "";
  const reasonId = "invoice-unavailable-reason";

  return (
    <section className={styles.section} aria-labelledby="invoice-heading">
      <h2 id="invoice-heading" className={styles.heading}>
        Счёт
      </h2>

      <article className={styles.card}>
        <p className={styles.kicker}>PDF-счёт</p>
        <p className={styles.description}>{invoice?.description ?? ""}</p>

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
