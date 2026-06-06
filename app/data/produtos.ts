export type Produto = {
  id: number;
  nome: string;
  preco: number;
  categoria: string;
  descricao: string;
  composicao: string;
  cuidados: string;
  cores: string[];
  fotos: string[];
};

export const produtos: Produto[] = [
  {
    id: 1,
    nome: "Vestido Midi Alfaiataria Amora",
    preco: 389.90,
    categoria: "Vestidos",
    descricao: "Um vestido que redefine elegância. Confeccionado em tecido alfaiataria premium com caimento impecável, o Amora une estrutura e feminilidade em cada detalhe. Ideal para ocasiões especiais ou para quem quer elevar o dia a dia.",
    composicao: "65% Poliéster, 30% Viscose, 5% Elastano",
    cuidados: "Lavar à mão ou na máquina em ciclo delicado. Não usar secadora. Passar a ferro em temperatura baixa.",
    cores: ["#4A3B32", "#D4B8A8", "#7c3aed", "#1a1a1a"],
    fotos: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: 2,
    nome: "Conjunto Linen Soft Glow",
    preco: 452.00,
    categoria: "Conjuntos",
    descricao: "O conjunto perfeito para quem valoriza conforto sem abrir mão do estilo. Tecido linen de alta qualidade com toque suave e respirável, ideal para o clima brasileiro.",
    composicao: "100% Linho Premium",
    cuidados: "Lavar à mão. Secar à sombra. Passar levemente úmido.",
    cores: ["#E8D5C0", "#4A3B32", "#F5F0FF"],
    fotos: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: 3,
    nome: "Blazer Clean Cut Premium",
    preco: 298.90,
    categoria: "Blazers",
    descricao: "Blazer estruturado com corte limpo e moderno. Versátil o suficiente para o trabalho ou para um jantar especial. O acabamento premium garante elegância em qualquer look.",
    composicao: "70% Poliéster, 25% Viscose, 5% Elastano",
    cuidados: "Lavar a seco. Guardar em cabide para manter a forma.",
    cores: ["#1a1a1a", "#4A3B32", "#D4C9BE"],
    fotos: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: 4,
    nome: "Macacão Utilitário Elegance",
    preco: 510.00,
    categoria: "Novidades",
    descricao: "O macacão que todo guarda-roupa precisa. Design utilitário com um toque de sofisticação. Bolsos funcionais, caimento fluido e muito estilo em uma única peça.",
    composicao: "55% Algodão, 40% Poliéster, 5% Elastano",
    cuidados: "Lavar na máquina em ciclo delicado. Não usar alvejante. Passar a ferro.",
    cores: ["#4A3B32", "#7c3aed", "#E8D5C0"],
    fotos: [
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: 5,
    nome: "Saia Plissada Aurora",
    preco: 219.90,
    categoria: "Vestidos",
    descricao: "Leveza e movimento em cada passo. A Saia Plissada Aurora é confeccionada em tecido fluido com plissado perfeito, criando um visual romântico e sofisticado.",
    composicao: "100% Poliéster Acetinado",
    cuidados: "Lavar à mão com água fria. Secar à sombra. Não torcer.",
    cores: ["#F5F0FF", "#E8D5C0", "#D4B8A8"],
    fotos: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: 6,
    nome: "Camisa Oversized Minimal",
    preco: 189.90,
    categoria: "Blazers",
    descricao: "Minimalismo em estado puro. A Camisa Oversized Minimal é a peça coringa para looks descomplicados e chiques.",
    composicao: "100% Algodão Egípcio",
    cuidados: "Lavar na máquina. Passar a ferro em temperatura média.",
    cores: ["#ffffff", "#F5F0FF", "#D4C9BE", "#4A3B32"],
    fotos: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: 7,
    nome: "Vestido Slip Serenity",
    preco: 329.00,
    categoria: "Novidades",
    descricao: "O vestido slip que virou febre entre as fashionistas. Tecido acetinado com brilho sutil, alças finas e caimento perfeito.",
    composicao: "95% Poliéster Acetinado, 5% Elastano",
    cuidados: "Lavar à mão com água fria. Não torcer. Secar à sombra.",
    cores: ["#D4B8A8", "#1a1a1a", "#7c3aed"],
    fotos: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: 8,
    nome: "Conjunto Cropped Lux",
    preco: 374.90,
    categoria: "Conjuntos",
    descricao: "Luxo acessível com muito estilo. O Conjunto Cropped Lux reúne cropped estruturado e calça de corte reto em uma combinação que funciona para qualquer ocasião.",
    composicao: "60% Poliéster, 35% Viscose, 5% Elastano",
    cuidados: "Lavar na máquina em ciclo delicado. Não usar secadora.",
    cores: ["#4A3B32", "#D4B8A8", "#E8D5C0"],
    fotos: [
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop",
    ],
  },
];