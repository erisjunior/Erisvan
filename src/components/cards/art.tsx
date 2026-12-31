import { ReactNode } from "react";

function Art({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 300 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

type HalfProps = { hood: string; fold: string; background: string };

function RunnerHalf({ hood, fold, background }: HalfProps) {
  return (
    <>
      <path d="M0 0H300V300H0z" fill={background} />
      <g stroke="#10151b" strokeWidth="7" strokeLinejoin="round">
        <path d="M28 310C34 262 82 236 150 236s116 26 122 74z" fill={hood} />
        <path
          d="M150 36C84 36 42 92 40 160c-1 44 40 76 110 104 70-28 111-60 110-104C258 92 216 36 150 36z"
          fill={hood}
        />
      </g>
      <path
        d="M150 48C92 48 54 98 52 158c0 12 4 23 12 33C62 122 98 72 150 72s88 50 86 119c8-10 12-21 12-33C246 98 208 48 150 48z"
        fill={fold}
      />
      <path
        d="M150 76c-50 0-82 40-82 90 0 36 34 62 82 84 48-22 82-48 82-84 0-50-32-90-82-90z"
        fill="#10151b"
      />
      <path
        d="M82 176c0-26 8-44 22-54l20 14 22-26 12 24 22-16c22 12 38 30 38 58z"
        fill="#dfe1e3"
      />
      <path
        d="M94 138l40 13M206 138l-40 13"
        stroke="#10151b"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path d="M100 150l34 10v16h-28zM200 150l-34 10v16h28z" fill="#10151b" />
      <path d="M108 157l9 3v11h-7zM192 157l-9 3v11h7z" fill="#fff" />
      <path
        d="M100 192l50 32 50-32"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  );
}

/** Pegador e fugitivo dividindo o mesmo rosto, como no ícone do jogo. */
export function RunnerArt() {
  return (
    <Art>
      <defs>
        <clipPath id="pegador">
          <path d="M0 0H188L112 300H0z" />
        </clipPath>
        <clipPath id="fugitivo">
          <path d="M188 0H300V300H112z" />
        </clipPath>
      </defs>
      <g clipPath="url(#pegador)">
        <RunnerHalf hood="#8455e0" fold="#6238b5" background="#cfd1d3" />
      </g>
      <g clipPath="url(#fugitivo)">
        <RunnerHalf hood="#fff" fold="#dfe1e3" background="#868c93" />
      </g>
      <path d="M190.5-10L109.5 310" stroke="#fff" strokeWidth="9" />
    </Art>
  );
}

export function BranchesArt() {
  return (
    <Art>
      <g fill="none" strokeWidth="14">
        <path d="M80 320V-10" stroke="#10151b" />
        <path
          d="M80 240C80 190 160 210 160 160V110C160 70 80 90 80 40"
          stroke="#fff"
        />
        <path d="M160 160C160 120 236 140 236 90V-10" stroke="#8455e0" />
      </g>
      <g stroke="#10151b" strokeWidth="7" fill="#fff">
        <circle cx="80" cy="240" r="19" />
        <circle cx="80" cy="140" r="19" />
        <circle cx="80" cy="42" r="19" />
        <circle cx="160" cy="150" r="19" />
        <circle cx="236" cy="78" r="19" fill="#8455e0" />
      </g>
    </Art>
  );
}
