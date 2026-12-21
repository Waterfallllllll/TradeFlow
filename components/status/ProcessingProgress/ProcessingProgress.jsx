import styles from "./ProcessingProgress.module.scss";

function StepMarker({ state, index }) {
  if (state === "done") {
    return (
      <span className={`${styles.marker} ${styles.markerDone}`} aria-hidden="true">
        <svg viewBox="0 0 16 16" width="14" height="14" focusable="false">
          <path
            d="M3.5 8.2 6.4 11l6.1-6.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }

  return (
    <span
      className={`${styles.marker} ${
        state === "current" ? styles.markerCurrent : styles.markerPending
      }`}
      aria-hidden="true"
    >
      {index + 1}
    </span>
  );
}

export default function ProcessingProgress({ progress }) {
  const steps = progress?.steps ?? [];
  const currentStep = steps.find((step) => step.state === "current") ?? null;

  return (
    <section className={styles.section} aria-labelledby="processing-heading">
      <h2 id="processing-heading" className={styles.heading}>
        Обработка заявки
      </h2>

      <article className={styles.card}>
        {currentStep ? (
          <div className={styles.current}>
            <p className={styles.currentKicker}>Сейчас</p>
            <p className={styles.currentTitle}>{currentStep.title}</p>
            <p className={styles.currentSummary}>{currentStep.currentSummary}</p>
            {currentStep.buyerAction ? (
              <p className={styles.buyerAction}>{currentStep.buyerAction}</p>
            ) : null}
            <p className={styles.nextStage}>
              {progress.nextStageTitle
                ? `Следующий этап: ${progress.nextStageTitle}`
                : "Следующих этапов обработки нет."}
            </p>
          </div>
        ) : (
          <p className={styles.fallback}>Этап обработки уточняется.</p>
        )}

        <ol className={styles.list}>
          {steps.map((step, index) => (
            <li
              key={step.id}
              className={`${styles.step} ${styles[step.state]}`}
              aria-current={step.state === "current" ? "step" : undefined}
            >
              <StepMarker state={step.state} index={index} />
              <div className={styles.stepBody}>
                <div className={styles.stepHeader}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <span className={`${styles.chip} ${styles[`chip_${step.state}`]}`}>
                    {step.stateLabel}
                  </span>
                </div>
                <p className={styles.stepDescription}>{step.description}</p>
                <p className={styles.stepNext}>
                  {step.nextStageTitle
                    ? `Далее: ${step.nextStageTitle}`
                    : "Это последний этап обработки."}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </article>
    </section>
  );
}
