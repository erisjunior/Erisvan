import { Card } from "./card";
import { cards } from "./data";
import styles from "./styles.module.css";

export function Cards() {
  return (
    <section className={styles.section} id="cartas">
      <div className="container">
        <h2>Toque para virar</h2>
        <div className={styles.grid}>
          {cards.map(({ art, ...card }) => (
            <Card key={card.name} {...card}>
              {art}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
