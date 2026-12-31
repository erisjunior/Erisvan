import { About } from "@/components/about";
import { Cards } from "@/components/cards";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { kv } from "@vercel/kv";

// O try/catch abaixo esconderia do Next que a página depende do banco,
// e ela viraria estática com a contagem congelada no build.
export const dynamic = "force-dynamic";

async function getStars() {
  try {
    return (await kv.get<number>("stars")) ?? 0;
  } catch (error) {
    console.error("Não foi possível ler as estrelas", error);
    return 0;
  }
}

export default async function Home() {
  const stars = await getStars();

  return (
    <>
      <Hero stars={stars} />
      <main>
        <Cards />
        <About />
      </main>
      <Contact />
    </>
  );
}
