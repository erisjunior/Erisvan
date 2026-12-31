import Image from "next/image";
import { ReactNode } from "react";
import { BranchesArt, SlimeArt } from "./art";
import regionalPhoto from "./foto-regional.jpg";

export type CardData = {
  name: string;
  subtitle: string;
  text: string;
  facts: [label: string, value: string][];
  link: { label: string; href: string };
  art: ReactNode;
};

/** Para criar uma carta nova, copie um item desta lista. */
export const cards: CardData[] = [
  {
    name: "Jogos",
    subtitle: "Meu jogo está a caminho",
    text: "Um idle de criaturas: seu time de slimes luta sozinho, absorve os inimigos e vira algo novo.",
    facts: [
      ["Gênero", "Idle de criaturas"],
      ["Plataforma", "PC"],
      ["Situação", "Em desenvolvimento"],
    ],
    link: { label: "Ver o canal", href: "https://www.youtube.com/@erisvamos" },
    art: <SlimeArt />,
  },
  {
    name: "One Piece",
    subtitle: "Top 8 no Regional de São Paulo",
    text: "Também criei o LigaMenos10, um site só para trocar cartas de One Piece, sem dinheiro no meio.",
    facts: [
      ["Regional de São Paulo", "Top 8"],
      ["Líder", "Xebec"],
    ],
    link: { label: "Abrir o LigaMenos10", href: "https://ligamenos10.com" },
    art: (
      <Image
        src={regionalPhoto}
        alt="Antônio sorrindo de boné, com um leque de cartas de One Piece nas mãos"
        sizes="(max-width: 860px) 310px, 400px"
      />
    ),
  },
  {
    name: "Dev",
    subtitle: "Código no GitHub",
    text: "Meus repositórios públicos, para ler, copiar ou mandar um pull request.",
    facts: [
      ["Onde", "GitHub"],
      ["Usuário", "erisjunior"],
    ],
    link: { label: "Abrir o GitHub", href: "https://github.com/erisjunior" },
    art: <BranchesArt />,
  },
];
