export type PlacedStar = { x: number; y: number; size: number };

const ATTEMPTS = 200;

/** Gerador com semente (mulberry32): o mesmo número sempre dá a mesma sequência. */
function seededRandom(seed: number) {
  let state = Math.imul(seed, 0x9e3779b1);

  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * O banco guarda só a quantidade de estrelas, então o lugar de cada uma sai do
 * número dela. Se ele estiver ocupado, vale o próximo livre da mesma sequência.
 */
export function placeStar(
  star: number,
  isFree: (x: number, y: number) => boolean
): PlacedStar | null {
  const random = seededRandom(star);
  const size = random();

  for (let i = 0; i < ATTEMPTS; i++) {
    const x = 0.02 + random() * 0.96;
    const y = random() * 0.85;
    if (isFree(x, y)) return { x, y, size };
  }

  return null;
}
