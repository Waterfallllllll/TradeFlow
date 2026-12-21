import styles from "./DemoPanel.module.scss";

function OptionGroup({
  legend,
  name,
  options,
  value,
  onChange,
}) {
  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.options}>
        {options.map((option) => {
          const inputId = `${name}-${option.id}`;

          return (
            <label key={option.id} className={styles.option} htmlFor={inputId}>
              <input
                id={inputId}
                className={styles.input}
                type="radio"
                name={name}
                value={option.id}
                checked={value === option.id}
                onChange={() => onChange(option.id)}
              />
              <span>{option.title}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function DemoPanel({
  processingStages = [],
  paymentStatuses = [],
  processingStage,
  paymentStatus,
  onProcessingStageChange,
  onPaymentStatusChange,
}) {
  return (
    <aside className={styles.panel} aria-labelledby="demo-panel-heading">
      <p className={styles.label}>Демонстрационный инструмент</p>
      <h2 id="demo-panel-heading" className={styles.heading}>
        Панель проверяющего
      </h2>
      <p className={styles.note}>
        Клиент не видит эти переключатели как часть рабочего процесса кабинета.
        Этап обработки и статус оплаты меняются независимо друг от друга.
      </p>

      <OptionGroup
        legend="Этап обработки"
        name="demo-processing-stage"
        options={processingStages}
        value={processingStage}
        onChange={onProcessingStageChange}
      />
      <OptionGroup
        legend="Статус оплаты"
        name="demo-payment-status"
        options={paymentStatuses}
        value={paymentStatus}
        onChange={onPaymentStatusChange}
      />
    </aside>
  );
}
