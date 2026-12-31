"use client";

import { STAR_PATH } from "@/components/star/shape";
import { RefObject, useEffect, useMemo, useState } from "react";
import { PlacedStar, placeStar } from "./place-star";
import styles from "./styles.module.css";

// Limite de estrelas desenhadas, para o céu não pesar se o total crescer muito.
const MAX_DRAWN = 400;
const NAV_HEIGHT = 78;
const SEA_HEIGHT = 170;
const MIN_DISTANCE = 22;

type SkyProps = {
  total: number;
  mine: number[];
  latest: number | null;
  heroRef: RefObject<HTMLElement>;
  navRef: RefObject<HTMLElement>;
  textRef: RefObject<HTMLElement>;
  chipRef: RefObject<SVGSVGElement>;
};

type DrawnStar = PlacedStar & { star: number };

export function Sky({
  total,
  mine,
  latest,
  heroRef,
  navRef,
  textRef,
  chipRef,
}: SkyProps) {
  const [drawn, setDrawn] = useState<DrawnStar[]>([]);
  const mineSet = useMemo(() => new Set(mine), [mine]);

  useEffect(() => {
    const hero = heroRef.current;
    const nav = navRef.current;
    const text = textRef.current;
    const chip = chipRef.current;
    if (!hero || !nav || !text || !chip) return;

    const draw = () => {
      const area = hero.getBoundingClientRect();
      const links = Array.from(nav.children, (link) => ({
        rect: link.getBoundingClientRect(),
        gap: 12,
      }));
      const obstacles = [
        ...links,
        { rect: text.getBoundingClientRect(), gap: 18 },
        { rect: chip.getBoundingClientRect(), gap: 4 },
      ];

      const isFree = (x: number, y: number) => {
        const top = y * area.height;
        if (top <= NAV_HEIGHT || top >= area.height - SEA_HEIGHT) return false;

        const px = area.left + x * area.width;
        const py = area.top + top;
        return obstacles.every(
          ({ rect, gap }) =>
            px < rect.left - gap ||
            px > rect.right + gap ||
            py < rect.top - gap ||
            py > rect.bottom + gap
        );
      };

      const placed: DrawnStar[] = [];
      const hasRoom = (x: number, y: number) =>
        isFree(x, y) &&
        placed.every(
          (other) =>
            Math.hypot(
              (other.x - x) * area.width,
              (other.y - y) * area.height
            ) >= MIN_DISTANCE
        );

      const first = Math.max(1, total - MAX_DRAWN + 1);
      const recent = Array.from(
        { length: Math.max(0, total - first + 1) },
        (_, i) => first + i
      );
      const older = mine.filter((star) => star < first || star > total);

      // Em ordem, para uma estrela nova não tirar as antigas do lugar. Em tela
      // pequena não cabem todas: só as do visitante entram mesmo sem espaço.
      for (const star of [...older, ...recent]) {
        const place =
          placeStar(star, hasRoom) ??
          (mineSet.has(star) ? placeStar(star, isFree) : null);
        if (place) placed.push({ star, ...place });
      }

      setDrawn(placed);
    };

    // O ResizeObserver já dispara uma vez ao começar a observar.
    const observer = new ResizeObserver(draw);
    observer.observe(hero);
    observer.observe(text);
    return () => observer.disconnect();
  }, [total, mine, mineSet, heroRef, navRef, textRef, chipRef]);

  return (
    <div className={styles.sky} aria-hidden="true">
      {drawn.map(({ star, x, y, size }) => {
        const isMine = mineSet.has(star);
        const classes = [
          styles.star,
          isMine && styles.mine,
          star === latest && styles.latest,
        ];

        return (
          <svg
            key={star}
            className={classes.filter(Boolean).join(" ")}
            viewBox="0 0 24 24"
            width={(isMine ? 20 : 8) + size * 14}
            style={{
              left: `${x * 100}%`,
              top: `${y * 100}%`,
              ["--rotation" as string]: `${size * 70}deg`,
            }}
          >
            <path d={STAR_PATH} />
          </svg>
        );
      })}
    </div>
  );
}
