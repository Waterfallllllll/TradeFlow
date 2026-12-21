import styles from "./ItemRow.module.scss";

export default function ItemRow({ item }) {
  const requested = {
    label: "Запрошено",
    name: item.requestedName,
    pendingStatus: null,
  };
  const offered = {
    label: "Предлагаем",
    name: item.offeredName,
    nameClassName: item.isPending ? styles.pendingOffer : "",
    pendingStatus: item.pendingStatus,
  };

  return (
    <tr className={`${styles.row} ${item.isPending ? styles.pending : ""}`}>
      <td className={styles.names}>
        <NamePair content={requested} mirror={offered} />
        <NamePair content={offered} mirror={requested} />
      </td>
      <td className={styles.meta} data-label="Количество">
        <span className={styles.metaValue}>{item.quantityLabel}</span>
      </td>
      <td className={styles.meta} data-label="Цена">
        <span className={styles.metaValue}>{item.unitPriceLabel}</span>
      </td>
      <td className={`${styles.meta} ${styles.total}`} data-label="Сумма">
        <span className={styles.metaValue}>{item.lineTotalLabel}</span>
      </td>
      <td className={styles.meta} data-label="Срок отгрузки">
        <span className={styles.metaValue}>{item.shipByLabel}</span>
      </td>
    </tr>
  );
}

function NamePair({ content, mirror }) {
  return (
    <div className={styles.pair}>
      <div className={styles.slot}>
        <PairText content={content} />
      </div>
      <div className={styles.mirror} aria-hidden="true">
        <PairText content={mirror} />
      </div>
    </div>
  );
}

function PairText({ content }) {
  return (
    <>
      <p className={styles.label}>{content.label}</p>
      <p className={`${styles.name} ${content.nameClassName ?? ""}`}>{content.name}</p>
      {content.pendingStatus ? (
        <p className={styles.pendingStatus}>{content.pendingStatus}</p>
      ) : null}
    </>
  );
}
