"use client";

import { ReactNode, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { CardData } from "./data";
import styles from "./styles.module.css";

// O React 18 não conhece `inert`, mas repassa o atributo se ele for texto.
const inertWhen = (inert: boolean) => (inert ? { inert: "" } : {});

type CardProps = Omit<CardData, "art"> & { children: ReactNode };

export function Card({
  name,
  subtitle,
  text,
  facts,
  links,
  children,
}: CardProps) {
  const [flipped, setFlipped] = useState(false);
  const frontRef = useRef<HTMLButtonElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);

  function flip(next: boolean) {
    // O lado novo precisa sair do `inert` antes de receber o foco.
    flushSync(() => setFlipped(next));
    (next ? linkRef : frontRef).current?.focus({ preventScroll: true });
  }

  return (
    <article className={`${styles.card} ${flipped ? styles.flipped : ""}`}>
      <div className={styles.inner}>
        <button
          type="button"
          ref={frontRef}
          className={styles.front}
          aria-label={`Virar a carta ${name}`}
          onClick={() => flip(true)}
          {...inertWhen(flipped)}
        >
          <span className={styles.box}>
            <span className={styles.art}>{children}</span>
            <span className={styles.name}>
              <b>{name}</b>
              <i>{subtitle}</i>
            </span>
          </span>
        </button>
        <div className={styles.back} {...inertWhen(!flipped)}>
          <h3>{name}</h3>
          <dl>
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p>{text}</p>
          <div className={styles.actions}>
            {links.map(({ label, href }, i) => (
              <a key={href} ref={i === 0 ? linkRef : undefined} href={href}>
                {label}
              </a>
            ))}
            <button type="button" onClick={() => flip(false)}>
              Desvirar
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
