import { areSameParty, getPartyDetailRows } from "@/lib/parties";
import styles from "./Requisites.module.scss";

export default function Requisites({ buyer, payer }) {
  const sameParty = areSameParty(buyer, payer);

  return (
    <section className={styles.section} aria-labelledby="requisites-heading">
      <h2 id="requisites-heading" className={styles.heading}>
        Стороны заявки
      </h2>
      <div className={sameParty ? styles.single : styles.grid}>
        {sameParty ? (
          <PartyCard
            party={buyer}
            roles={["Покупатель", "Плательщик"]}
            tone="buyer"
          />
        ) : (
          <>
            <PartyCard party={buyer} roles={["Покупатель"]} tone="buyer" />
            <PartyCard party={payer} roles={["Плательщик"]} tone="payer" />
          </>
        )}
      </div>
    </section>
  );
}

function PartyCard({ party, roles, tone }) {
  const detailRows = getPartyDetailRows(party?.details);
  const name = party?.name?.trim() || "Название не указано";
  const inn = party?.inn?.trim();

  return (
    <article className={`${styles.card} ${styles[tone]}`}>
      <header className={styles.cardHeader}>
        <div className={styles.roles}>
          {roles.map((role) => (
            <p key={role} className={styles.role}>
              {role}
            </p>
          ))}
        </div>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.inn}>{inn ? `ИНН ${inn}` : "ИНН не указан"}</p>
      </header>

      {detailRows.length > 0 ? (
        <details className={styles.details}>
          <summary className={styles.summary}>
            <span className={styles.showLabel}>Показать реквизиты</span>
            <span className={styles.hideLabel}>Скрыть реквизиты</span>
          </summary>
          <dl className={styles.detailList}>
            {detailRows.map((row) => (
              <div key={row.key} className={styles.detailItem}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </details>
      ) : null}
    </article>
  );
}
