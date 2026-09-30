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
    category: "Recicláveis",
    tagline: "O destino certo para recicláveis.",
    description:
      "O contêiner verde recebe embalagens e objetos recicláveis. Recicláveis podem ser reaproveitado muitas vezes sem perder qualidade. Mas para isso precisa chegar limpo e separado.",
    accepts: [
      "Papeis",
      "Plásticos",
      "Metais",
      "Embalagens limpas",
    ],
    rejects: [
      "Espelhos e vidros temperados",
      "Lâmpadas (vão para pontos de coleta específicos)",
      "Cerâmicas, porcelanas e louças",
      "Embalagens com resíduo",
    ],
    tip: "Enxágue os recipientes e, se o vidro estiver quebrado, embale em papel grosso ou caixa antes de descartar.",
    videoId: "-u9afpH6RbA",
    color: "#22C55E",
    colorDark: "#15803D",
    glow: "rgba(34,197,94,0.18)",
  },
  {
    slug: "container-verde-escuro",
    label: "Contêiner Verde Escuro",
    category: "Vidro",
    tagline: "Vidro volta a ser vidro, infinitas vezes.",
    description:
      "O contêiner verde escuro recebe embalagens de vidro. O vidro é 100% reciclável e pode ser reaproveitado infinitas vezes sem perder qualidade, mas para isso precisa chegar limpo e separado dos outros materiais.",
    accepts: [
      "Garrafas de bebidas",
      "Potes e frascos de alimentos",
      "Copos de vidro",
      "Frascos de perfumes e cosméticos",
    ],
    rejects: [
      "Espelhos e vidros temperados",
      "Lâmpadas (vão para pontos de coleta específicos)",
      "Cerâmicas, porcelanas e louças",
      "Vidros de janela e de automóveis",
    ],
    tip: "Enxágue os recipientes e, se o vidro estiver quebrado, embale em papel grosso ou caixa antes de descartar.",
    videoId: "GTMn2288Lgo",
    color: "#15803D",
    colorDark: "#14532D",
    glow: "rgba(21,128,61,0.2)",
  },
  {
    slug: "container-amarelo",
    label: "Contêiner Amarelo",
    category: "Metal",
    tagline: "Latas e metais de volta à produção.",
    description:
      "O contêiner amarelo recebe os metais. Latas de alumínio e aço podem ser recicladas diversas vezes, economizando energia e matéria-prima. Descartá-las limpas e amassadas facilita todo o processo.",
    accepts: [
      "Latas de bebidas (alumínio)",
      "Latas de alimentos em conserva",
      "Tampas metálicas de potes e garrafas",
      "Papel-alumínio e marmitas de alumínio limpos",
    ],
    rejects: [
      "Latas de tinta, solventes ou produtos químicos",
      "Aerossóis e latas pressurizadas",
      "Pilhas e baterias",
      "Esponjas de aço",
    ],
    tip: "Amasse as latas para ocupar menos espaço e retire os restos de alimento antes de descartar.",
    videoId: "CkZVIfulsdI",
    color: "#EAB308",
    colorDark: "#A16207",
    glow: "rgba(234,179,8,0.18)",
  },
  {
    slug: "container-vermelho",
    label: "Contêiner Vermelho",
    category: "Plástico",
    tagline: "Plástico separado não vira poluição.",
    description:
      "O contêiner vermelho recebe os plásticos. Quando separados corretamente, garrafas, embalagens e potes plásticos podem virar novos produtos em vez de poluir rios, mares e o solo por centenas de anos.",
    accepts: [
      "Garrafas PET",
      "Embalagens de produtos de limpeza e higiene",
      "Potes, tampas e sacolas plásticas",
      "Copos descartáveis limpos",
    ],
    rejects: [
      "Embalagens metalizadas (salgadinhos, biscoitos)",
      "Isopor sujo de alimentos",
      "Fraldas e absorventes",
      "Embalagens com restos de óleo ou comida",
    ],
    tip: "Enxágue as embalagens e, sempre que possível, amasse as garrafas para economizar espaço.",
    videoId: "9msMTan-Sow",
    color: "#EF4444",
    colorDark: "#B91C1C",
    glow: "rgba(239,68,68,0.18)",
  },
  {
    slug: "container-azul",
    label: "Contêiner Azul",
    category: "Papel",
    tagline: "Papel limpo e seco vira papel de novo.",
    description:
      "O contêiner azul recebe papel e papelão. Reciclar papel reduz o corte de árvores e o consumo de água e energia, mas o material precisa estar limpo e seco para ser reaproveitado.",
    accepts: [
      "Jornais, revistas e folhetos",
      "Caixas de papelão",
      "Folhas de caderno e papel de escritório",
      "Embalagens longa vida (caixas de leite e suco)",
    ],
    rejects: [
      "Papel higiênico, guardanapos e lenços usados",
      "Papéis engordurados (caixas de pizza sujas)",
      "Papel carbono, fotografias e etiquetas adesivas",
      "Papel molhado ou plastificado",
    ],
    tip: "Desmonte as caixas de papelão e mantenha o papel seco. Papel molhado ou sujo não pode ser reciclado.",
    videoId: "HUnCCre7N_A",
    color: "#3B82F6",
    colorDark: "#1D4ED8",
    glow: "rgba(59,130,246,0.18)",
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
