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

export function SlimeArt() {
  return (
    <Art>
      <path d="M0 226H300V300H0z" fill="#b3b7bb" />
      <g transform="translate(29 38) scale(.8)">
        <ellipse cx="128" cy="252" rx="112" ry="12" fill="#868c93" />
        <path
          d="M28 250C12 150 62 92 126 92s118 58 100 158c-30 8-168 8-198 0z"
          fill="#8455e0"
          stroke="#10151b"
          strokeWidth="7"
        />
        <path
          d="M190 116c32 34 40 82 33 130-14 4-36 5-60 6 34-34 44-84 27-136z"
          fill="#6238b5"
        />
        <path
          d="M62 156c6-20 18-32 34-38"
          fill="none"
          stroke="#fff"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <rect x="92" y="168" width="15" height="28" rx="7" fill="#10151b" />
        <rect x="146" y="168" width="15" height="28" rx="7" fill="#10151b" />
        <path
          d="M112 212h30"
          stroke="#10151b"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M206 264c-6-46 14-70 42-70s48 24 42 70c-16 4-68 4-84 0z"
          fill="#fff"
          stroke="#10151b"
          strokeWidth="6"
        />
        <path d="M222 200l-10-24 24 14zM274 200l10-24-24 14z" fill="#10151b" />
        <rect x="232" y="222" width="9" height="16" rx="4" fill="#10151b" />
        <rect x="256" y="222" width="9" height="16" rx="4" fill="#10151b" />
        <path d="M232 252l5-10 5 10zM255 252l5-10 5 10z" fill="#10151b" />
      </g>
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
