import styles from "./styles.module.css";

export function About() {
  return (
    <section className={styles.section} id="sobre">
      <div className={`container ${styles.columns}`}>
        <h2 lang="en">A dev that’s never gonna be a senior.</h2>
        <div>
          <p>
            Sou o Antônio. Gosto de abrir o editor, começar do zero e deixar a
            câmera ligada enquanto o projeto toma forma.
          </p>
          <p>
            Longe do código, estou montando deck de One Piece TCG ou jogando
            alguma coisa. O canal junta tudo isso.
          </p>
        </div>
      </div>
    </section>
  );
}
