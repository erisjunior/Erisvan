import Image from "next/image";
import { ReactNode } from "react";
import { BranchesArt, RunnerArt } from "./art";
import regionalPhoto from "./foto-regional.jpg";

export type CardData = {
  name: string;
  subtitle: string;
  text: string;
  facts: [label: string, value: string][];
  links: { label: string; href: string }[];
  art: ReactNode;
};

/** Para criar uma carta nova, copie um item desta lista. */
export const cards: CardData[] = [
  {
    name: "Jogos",
    subtitle: "Meu jogo está a caminho",
    text: "Um pega-pega 1 contra 1 em pixel art: pegue embalo, corte no dash e use a arena para escapar.",
    facts: [
      ["Gênero", "Pega-pega arcade"],
      ["Plataforma", "PC e celular"],
      ["Situação", "Em desenvolvimento"],
    ],
    links: [
      { label: "Ver o canal", href: "https://www.youtube.com/@erisvamos" },
    ],
    art: <RunnerArt />,
  },
  {
    name: "One Piece",
    subtitle: "Top 8 no Regional de São Paulo",
    text: "Fiz um guia do Mr.0 Crocodile e o LigaMenos10, site para trocar cartas sem dinheiro no meio.",
    facts: [
      ["Regional de São Paulo", "Top 8"],
      ["Líder", "Xebec"],
    ],
    links: [
      { label: "Ler o guia", href: "/crocodile" },
      { label: "LigaMenos10", href: "https://ligamenos10.com" },
    ],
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
    links: [{ label: "Abrir o GitHub", href: "https://github.com/erisjunior" }],
    art: <BranchesArt />,
  },
];
