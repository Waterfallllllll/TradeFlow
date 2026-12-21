import styles from "./OfferTotal.module.scss";

export default function OfferTotal({
  totalLabel,
  matchedCountLabel,
  pendingCountLabel,
  isPreliminary,
}) {
  return (
    <section className={styles.section} aria-labelledby="total-heading">
      <h2 id="total-heading" className={styles.heading}>
        {isPreliminary ? "Предварительный итог" : "Итог предложения"}
      </h2>

      <article className={styles.card}>
        <dl className={styles.meta}>
          <div className={styles.metaItem}>
            <dt>Подобрано</dt>
            <dd>{matchedCountLabel}</dd>
          </div>
          <div className={`${styles.metaItem} ${isPreliminary ? styles.pending : ""}`}>
            <dt>В подборе</dt>
            <dd>{pendingCountLabel}</dd>
          </div>
        </dl>

        <p className={styles.totalLabel}>
          {isPreliminary ? "Предварительная сумма" : "Сумма предложения"}
        </p>
        <p className={styles.total}>{totalLabel}</p>
        {isPreliminary ? (
          <p className={styles.note}>
            Итог предварительный, потому что одна позиция ещё не обработана.
            После её подбора стоимость предложения может измениться.
          </p>
        ) : null}
      </article>
    </section>
  );
}
