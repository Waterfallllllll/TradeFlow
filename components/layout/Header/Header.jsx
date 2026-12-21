import styles from "./Header.module.scss";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <p className={styles.brand}>Личный кабинет</p>
        <p className={styles.caption}>Заявка клиента</p>
      </div>
    </header>
  );
}
