import styles from "./page.module.scss";

export default function HomePage() {
  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <p className={styles.kicker}>Личный кабинет</p>
        <h1 className={styles.title}>Заявка клиента</h1>
        <p className={styles.lead}>
          Каркас приложения переведён на JavaScript, SCSS и CSS Modules. Дальше
          на этой странице появятся шапка, статусы, позиции и счёт.
        </p>
      </section>
    </main>
  );
}
