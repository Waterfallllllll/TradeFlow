import ItemRow from "@/components/items/ItemRow/ItemRow";
import styles from "./ItemList.module.scss";

export default function ItemList({ items }) {
  const rows = Array.isArray(items) ? items : [];

  return (
    <section className={styles.section} aria-labelledby="items-heading">
      <h2 id="items-heading" className={styles.heading}>
        Товарные позиции
      </h2>

      {rows.length === 0 ? (
        <p className={styles.empty}>Позиции заявки пока не указаны.</p>
      ) : (
        <div className={styles.wrapper}>
          <table className={styles.table}>
            <caption className={styles.caption}>
              Связка запрошенных товаров и предложений поставщиков
            </caption>
            <thead className={styles.head}>
              <tr>
                <th scope="col">Запрошено и предлагаем</th>
                <th scope="col">Количество</th>
                <th scope="col">Цена</th>
                <th scope="col">Сумма</th>
                <th scope="col">Срок отгрузки</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((item) => (
                <ItemRow key={item.id} item={item} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
