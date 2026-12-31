import { forwardRef } from "react";
import styles from "./styles.module.css";

export const Chip = forwardRef<SVGSVGElement>(function Chip(_, ref) {
  return (
    <svg
      ref={ref}
      className={styles.chip}
      viewBox="0 0 480 480"
      role="img"
      aria-label="Um chip de computador nascendo no mar como se fosse o sol"
    >
      <path
        d="M150 100V48M195 100V16M240 100V40M285 100V16M330 100V48M100 150H48M100 195H16M100 240H40M100 285H16M380 150h52M380 195h84M380 240h60M380 285h84"
        stroke="#10151b"
        strokeWidth="16"
        strokeLinecap="square"
      />
      <rect x="92" y="92" width="296" height="320" rx="16" fill="#10151b" />
      <path d="M108 108h264v10H118v280h-10z" fill="#3c4753" />
      <rect x="150" y="150" width="180" height="180" fill="#fff" />
      <path d="M330 150v180H150z" fill="#dfe1e3" />
      <circle cx="240" cy="240" r="46" fill="#8455e0" />
      <path d="M272.5 207.5a46 46 0 0 1-65 65z" fill="#6238b5" />
      <circle cx="126" cy="136" r="7" fill="#fff" />
    </svg>
  );
});

export function BackSea() {
  return (
    <svg className={styles.sea} height="150" aria-hidden="true">
      <defs>
        <pattern
          id="mar-fundo"
          width="160"
          height="150"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 34Q40 2 80 34T160 34V150H0z" fill="#868c93" />
          <path
            d="M-160 60Q-120 28 -80 60T0 60T80 60T160 60T240 60T320 60"
            fill="none"
            stroke="#fff"
            strokeWidth="5"
          />
        </pattern>
      </defs>
      <rect width="100%" height="150" fill="url(#mar-fundo)" />
    </svg>
  );
}

export function Boat() {
  return (
    <svg className={styles.boat} viewBox="0 0 150 110" aria-hidden="true">
      <path d="M75 6L112 66H38z" fill="#fff" />
      <path d="M75 6L112 66H75z" fill="#d5dbe3" />
      <path d="M4 56l34 10h74l34-10-26 46H30z" fill="#fff" />
      <path d="M146 56l-34 10H75l-8 36h53z" fill="#d5dbe3" />
    </svg>
  );
}

export function FrontSea() {
  return (
    <svg
      className={`${styles.sea} ${styles.front}`}
      height="92"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="mar-frente"
          width="160"
          height="92"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 30Q40 0 80 30T160 30V92H0z" fill="#10151b" />
          <path
            d="M-160 56Q-120 26 -80 56T0 56T80 56T160 56T240 56T320 56"
            fill="none"
            stroke="#868c93"
            strokeWidth="5"
          />
        </pattern>
      </defs>
      <rect width="100%" height="92" fill="url(#mar-frente)" />
    </svg>
  );
}
