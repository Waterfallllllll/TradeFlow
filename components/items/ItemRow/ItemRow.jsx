import styles from "./ItemRow.module.scss";

export default function ItemRow({ item }) {
  return (
    <tr className={`${styles.row} ${item.isPending ? styles.pending : ""}`}>
      <td className={styles.names}>
        <div className={styles.pair}>
          <p className={styles.label}>Запрошено</p>
          <p className={styles.name}>{item.requestedName}</p>
        </div>
        <div className={styles.pair}>
          <p className={styles.label}>Предлагаем</p>
          <p className={`${styles.name} ${item.isPending ? styles.pendingOffer : ""}`}>
            {item.offeredName}
          </p>
          {item.pendingStatus ? (
            <p className={styles.pendingStatus}>{item.pendingStatus}</p>
          ) : null}
        </div>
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
