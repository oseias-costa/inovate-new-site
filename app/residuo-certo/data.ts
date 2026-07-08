export type ContainerInfo = {
  slug: string;
  label: string;
  category: string;
  tagline: string;
  description: string;
  accepts: string[];
  rejects: string[];
  tip: string;
  videoId: string;
  /** Main container color */
  color: string;
  /** Darker shade (lid, details) */
  colorDark: string;
  /** Soft glow used in backgrounds (rgba) */
  glow: string;
};

export const containers: ContainerInfo[] = [
  {
    slug: "container-verde",
    label: "Contêiner Verde",
    category: "Vidro",
    tagline: "O destino certo para vidros e recicláveis de vidro.",
    description:
      "O contêiner verde recebe embalagens e objetos de vidro. O vidro é 100% reciclável e pode ser reaproveitado infinitas vezes sem perder qualidade — mas, para isso, precisa chegar limpo e separado. Descarte sempre com cuidado para evitar acidentes com estilhaços.",
    accepts: [
      "Garrafas de vidro (bebidas, sucos, azeite)",
      "Potes de conserva e frascos de alimentos",
      "Frascos de perfume e cosméticos",
      "Copos e recipientes de vidro comum",
    ],
    rejects: [
      "Espelhos e vidros temperados",
      "Lâmpadas (vão para pontos de coleta específicos)",
      "Cerâmicas, porcelanas e louças",
      "Vidros de janela e para-brisas",
    ],
    tip: "Enxágue os recipientes e, se o vidro estiver quebrado, embale em papel grosso ou caixa antes de descartar.",
    videoId: "-u9afpH6RbA",
    color: "#22C55E",
    colorDark: "#15803D",
    glow: "rgba(34,197,94,0.18)",
  },
  {
    slug: "container-cinza",
    label: "Contêiner Cinza",
    category: "Rejeitos",
    tagline: "Para o que não pode ser reciclado nem compostado.",
    description:
      "O contêiner cinza é destinado aos rejeitos: resíduos que não têm mais como ser reciclados ou reaproveitados. Separar corretamente o rejeito evita a contaminação dos materiais recicláveis e garante que apenas o mínimo necessário siga para o aterro sanitário.",
    accepts: [
      "Papel higiênico, fraldas e absorventes",
      "Esponjas e panos de limpeza usados",
      "Embalagens muito engorduradas ou sujas",
      "Bitucas de cigarro e resíduos de varrição",
    ],
    rejects: [
      "Plástico, papel, metal e vidro limpos (recicláveis)",
      "Restos de alimentos e resíduos orgânicos",
      "Pilhas, baterias e eletrônicos",
      "Óleo de cozinha usado",
    ],
    tip: "Antes de jogar no cinza, pergunte-se: isso pode ser reciclado ou compostado? Se sim, ele não é rejeito.",
    videoId: "JPNQWfNxzFs",
    color: "#94A3B8",
    colorDark: "#475569",
    glow: "rgba(148,163,184,0.16)",
  },
  {
    slug: "container-marrom",
    label: "Contêiner Marrom",
    category: "Orgânicos",
    tagline: "Restos de alimentos viram adubo, não lixo.",
    description:
      "O contêiner marrom recebe os resíduos orgânicos — restos de comida e materiais naturais que podem ser transformados em compostagem. Quando separados corretamente, esses resíduos deixam de gerar gases poluentes no aterro e voltam para a natureza em forma de adubo.",
    accepts: [
      "Cascas de frutas, legumes e verduras",
      "Restos de comida e alimentos estragados",
      "Borra de café e sachês de chá",
      "Folhas, flores e pequenas podas",
    ],
    rejects: [
      "Óleo de cozinha e gorduras líquidas",
      "Carnes em grande quantidade e ossos grandes",
      "Fraldas e resíduos de banheiro",
      "Embalagens, mesmo as 'biodegradáveis'",
    ],
    tip: "Escorra bem os líquidos e use sacos compostáveis ou embrulhe em papel para reduzir odores no contêiner.",
    videoId: "1dztoxe0gmY",
    color: "#B0713A",
    colorDark: "#7C4A1E",
    glow: "rgba(176,113,58,0.18)",
  },
  {
    slug: "container-laranja",
    label: "Contêiner Laranja",
    category: "Resíduos perigosos",
    tagline: "Cuidado redobrado com o que pode contaminar.",
    description:
      "O contêiner laranja é reservado aos resíduos perigosos: materiais que contêm substâncias tóxicas, inflamáveis ou contaminantes. Um único item descartado errado pode contaminar o solo e a água — por isso, esses resíduos exigem um destino especial e nunca devem ir para o lixo comum.",
    accepts: [
      "Pilhas e baterias",
      "Restos de tintas, solventes e vernizes",
      "Embalagens de produtos químicos",
      "Aerossóis e latas pressurizadas",
    ],
    rejects: [
      "Lixo doméstico comum e recicláveis",
      "Restos de alimentos",
      "Medicamentos (devolva em farmácias)",
      "Eletrônicos grandes (procure ecopontos)",
    ],
    tip: "Mantenha os produtos nas embalagens originais e nunca misture resíduos químicos entre si antes do descarte.",
    videoId: "eOKeDXjiyag",
    color: "#F97316",
    colorDark: "#C2410C",
    glow: "rgba(249,115,22,0.18)",
  },
];

export function getContainer(slug: string) {
  return containers.find((c) => c.slug === slug);
}
