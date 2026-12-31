"use client";

import { Sky } from "@/components/sky";
import { incrementStar } from "@/components/star/actions";
import { STAR_PATH } from "@/components/star/shape";
import { useMyStars } from "@/components/star/use-my-stars";
import { useRef, useState } from "react";
import { BackSea, Boat, Chip, FrontSea } from "./scene";
import styles from "./styles.module.css";

function countLabel(count: number) {
  if (count === 0) return "";
  return count === 1
    ? "1 estrela sua no céu"
    : `${count} estrelas suas no céu`;
}

export function Hero({ stars }: { stars: number }) {
  const heroRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<SVGSVGElement>(null);

  const { mine, add } = useMyStars();
  const [total, setTotal] = useState(stars);
  const [latest, setLatest] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);

  async function handleStar() {
    const star = await incrementStar().catch(() => null);

    setFailed(star === null);
    if (star === null) return;

    add(star);
    setLatest(star);
    setTotal((current) => Math.max(current, star));
  }

  return (
    <header className={styles.hero} id="topo" ref={heroRef}>
      <Sky
        total={total}
        mine={mine}
        latest={latest}
        heroRef={heroRef}
        navRef={navRef}
        textRef={textRef}
        chipRef={chipRef}
      />
      <div className={`container ${styles.content}`}>
        <nav className={styles.nav} aria-label="Principal" ref={navRef}>
          <a href="#topo">erisvan</a>
          <a href="#cartas">Cartas</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>
        <div className={styles.text} ref={textRef}>
          <h1>
            Antônio <b>Erisvan</b> Alves Junior
          </h1>
          <p className={styles.intro}>
            Dev, jogador de One Piece TCG e dono de um canal que mistura as duas
            coisas.
          </p>
          <button type="button" className={styles.button} onClick={handleStar}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={STAR_PATH} />
            </svg>
            Dê uma estrela a esse céu
          </button>
          <p className={styles.count} aria-live="polite">
            {failed
              ? "Sua estrela não foi salva. Tente de novo."
              : countLabel(mine.length)}
          </p>
        </div>
      </div>
      <Chip ref={chipRef} />
      <BackSea />
      <Boat />
      <FrontSea />
    </header>
  );
}
