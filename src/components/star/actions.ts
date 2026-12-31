"use server";

import { kv } from "@vercel/kv";

/** Soma uma estrela e devolve o número dela, ou null se o banco falhar. */
export const incrementStar = async (): Promise<number | null> => {
  try {
    return await kv.incr("stars");
  } catch (error) {
    console.error("Não foi possível salvar a estrela", error);
    return null;
  }
};
