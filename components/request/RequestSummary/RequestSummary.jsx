import styles from "./RequestSummary.module.scss";

export default function RequestSummary({
  number,
  receivedAtLabel,
  stageTitle,
  matchedCountLabel,
  preliminaryTotalLabel,
  isPreliminary,
  isDemo,
}) {
  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <div>
          <p className={styles.kicker}>Заявка</p>
          <h1 className={styles.title}>{number}</h1>
        </div>
        {isDemo ? <p className={styles.demo}>Демонстрационные данные</p> : null}
      </header>

      <dl className={styles.meta}>
        <div className={styles.metaItem}>
          <dt>Дата поступления</dt>
          <dd>{receivedAtLabel}</dd>
        </div>
        <div className={styles.metaItem}>
          <dt>Этап обработки</dt>
          <dd>
            <span className={styles.stage}>{stageTitle}</span>
          </dd>
        </div>
        <div className={styles.metaItem}>
          <dt>Подобрано</dt>
          <dd>{matchedCountLabel}</dd>
        </div>
      </dl>

      <p className={styles.totalLabel}>
        {isPreliminary ? "Предварительная сумма" : "Сумма предложения"}
      </p>
      <p className={styles.total}>{preliminaryTotalLabel}</p>
      {isPreliminary ? (
        <p className={styles.note}>
          Итог предварительный: стоимость может измениться после подбора
          оставшейся позиции.
        </p>
      ) : null}
    </article>
  );
}
