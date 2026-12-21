import styles from "./PaymentStatus.module.scss";

export default function PaymentStatus({ payment }) {
  const tone = payment?.tone ?? "unissued";

  return (
    <section className={styles.section} aria-labelledby="payment-heading">
      <h2 id="payment-heading" className={styles.heading}>
        Оплата
      </h2>

      <article className={styles.card}>
        <div className={styles.header}>
          <p className={styles.kicker}>Статус оплаты</p>
          <p className={`${styles.chip} ${styles[tone]}`}>
            {payment?.title ?? "Статус оплаты уточняется"}
          </p>
        </div>

        {payment?.description ? (
          <p className={styles.description}>{payment.description}</p>
        ) : null}

        <p className={styles.note}>
          {payment?.independenceNote ??
            "Оплата учитывается отдельно от обработки заявки. Оплаченный счёт не означает, что подбор товаров завершён."}
        </p>
      </article>
    </section>
  );
}
