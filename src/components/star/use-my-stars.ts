"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "minhas-estrelas";
const MAX_STARS = 120;

function read(): number[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(saved) ? saved.filter(Number.isInteger) : [];
  } catch {
    return [];
  }
}

/** Números das estrelas que este visitante deu, guardados só no navegador dele. */
export function useMyStars() {
  const [mine, setMine] = useState<number[]>([]);

  useEffect(() => setMine(read()), []);

  const add = useCallback((star: number) => {
    const next = [...read(), star].slice(-MAX_STARS);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Sem localStorage, a estrela fica roxa só até recarregar.
    }
    setMine((current) => [...current, star].slice(-MAX_STARS));
  }, []);

  return { mine, add };
}
