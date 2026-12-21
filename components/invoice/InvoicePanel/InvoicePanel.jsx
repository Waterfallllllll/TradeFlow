import styles from "./InvoicePanel.module.scss";

const UNAVAILABLE_REASON =
  "Счёт появится, когда коммерческое предложение будет подготовлено.";

export default function InvoicePanel({ invoice }) {
  const canDownload = Boolean(invoice?.canDownload && invoice?.fileUrl);
  const actionLabel = invoice?.actionLabel ?? "Скачать счёт";
  const reason = invoice?.reason || UNAVAILABLE_REASON;
  const reasonId = "invoice-unavailable-reason";

  return (
    <section className={styles.section} aria-labelledby="invoice-heading">
      <h2 id="invoice-heading" className={styles.heading}>
        Счёт
      </h2>

      <article className={styles.card}>
        <p className={styles.kicker}>PDF-счёт</p>
        <p className={styles.description}>
          {invoice?.description ?? "Счёт по этой заявке ещё не сформирован."}
        </p>

        <div className={styles.actions}>
          {canDownload ? (
            <a
              className={styles.download}
              href={invoice.fileUrl}
              download={invoice.fileName || "invoice.pdf"}
            >
              {actionLabel}
            </a>
          ) : (
            <button
              className={styles.downloadDisabled}
              type="button"
              disabled
              aria-describedby={reasonId}
            >
              {actionLabel}
            </button>
          )}
        </div>

        {canDownload ? null : (
          <p id={reasonId} className={styles.reason}>
            {reason}
          </p>
        )}
      </article>
    </section>
  );
}
