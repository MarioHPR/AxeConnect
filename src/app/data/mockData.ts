export interface ChecklistItem {
  id: string;
  name: string;
  category: string;
  claimedBy?: {
    userId: string;
    userName: string;
  };
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category: string;
  image: string;
  terreiroId: string;
  checklist?: ChecklistItem[];
}

export interface Tip {
  id: string;
  title: string;
  category: string;
  content: string;
  excerpt: string;
  image: string;
  date: string;
  terreiroId: string;
}

export const events: Event[] = [
  {
    id: "1",
    title: "Festa de Iemanjá",
    date: "2026-05-02",
    time: "06:00",
    location: "Praia de Copacabana, Rio de Janeiro",
    description: "Celebração anual em homenagem à Rainha do Mar. Venha participar desta linda festa com oferendas, cantos e celebrações.",
    category: "Celebração",
    image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800&h=600&fit=crop",
    terreiroId: "1",
    checklist: [
      { id: "1-f1", name: "Maçã", category: "Frutas" },
      { id: "1-f2", name: "Pera", category: "Frutas" },
      { id: "1-f3", name: "Uva", category: "Frutas" },
      { id: "1-f4", name: "Melão", category: "Frutas" },
      { id: "1-d1", name: "Bolo de milho", category: "Doces" },
      { id: "1-d2", name: "Bolo de chocolate", category: "Doces" },
      { id: "1-d3", name: "Balas", category: "Doces" },
      { id: "1-b1", name: "Água mineral", category: "Bebidas" },
      { id: "1-b2", name: "Suco natural", category: "Bebidas" },
      { id: "1-o1", name: "Flores brancas", category: "Oferendas" },
      { id: "1-o2", name: "Velas brancas", category: "Oferendas" },
    ]
  },
  {
    id: "2",
    title: "Toque de Oxalá",
    date: "2026-04-25",
    time: "19:00",
    location: "Terreiro Axé Ilê Obá, Salvador",
    description: "Cerimônia dedicada a Oxalá, o Orixá da criação e da paz. Uma noite de espiritualidade e conexão.",
    category: "Nação",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop",
    terreiroId: "1",
    checklist: [
      { id: "2-f1", name: "Canjica branca", category: "Alimentos" },
      { id: "2-f2", name: "Inhame", category: "Alimentos" },
      { id: "2-f3", name: "Acaçá", category: "Alimentos" },
      { id: "2-o1", name: "Flores brancas", category: "Oferendas" },
      { id: "2-o2", name: "Velas brancas", category: "Oferendas" },
      { id: "2-o3", name: "Incenso", category: "Oferendas" },
      { id: "2-b1", name: "Água", category: "Bebidas" },
    ]
  },
  {
    id: "3",
    title: "Roda de Conversa: Ancestralidade",
    date: "2026-04-20",
    time: "15:00",
    location: "Centro Cultural, São Paulo",
    description: "Diálogo sobre a importância da ancestralidade nas religiões de matriz africana e sua preservação.",
    category: "Quimbanda",
    image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=800&h=600&fit=crop",
    terreiroId: "1",
    checklist: [
      { id: "3-b1", name: "Café", category: "Bebidas" },
      { id: "3-b2", name: "Chá", category: "Bebidas" },
      { id: "3-b3", name: "Sucos", category: "Bebidas" },
      { id: "3-l1", name: "Pão", category: "Lanches" },
      { id: "3-l2", name: "Biscoitos", category: "Lanches" },
      { id: "3-l3", name: "Bolo", category: "Lanches" },
    ]
  },
  {
    id: "4",
    title: "Festa de Xangô",
    date: "2026-05-15",
    time: "18:00",
    location: "Terreiro Ilê Asé, Recife",
    description: "Celebração ao Orixá da justiça e do trovão. Noite de tambores e danças sagradas.",
    category: "Nação",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop",
    terreiroId: "2"
  },
  {
    id: "5",
    title: "Oficina de Ervas Sagradas",
    date: "2026-04-28",
    time: "10:00",
    location: "Casa de Cultura Afro, Belo Horizonte",
    description: "Aprenda sobre as ervas utilizadas nos rituais e suas propriedades espirituais e medicinais.",
    category: "Quimbanda",
    image: "https://images.unsplash.com/photo-1466781783364-36c955e42a7f?w=800&h=600&fit=crop",
    terreiroId: "1",
    checklist: [
      { id: "5-e1", name: "Manjericão", category: "Ervas" },
      { id: "5-e2", name: "Arruda", category: "Ervas" },
      { id: "5-e3", name: "Alecrim", category: "Ervas" },
      { id: "5-e4", name: "Guiné", category: "Ervas" },
      { id: "5-e5", name: "Hortelã", category: "Ervas" },
      { id: "5-m1", name: "Tesoura de poda", category: "Materiais" },
      { id: "5-m2", name: "Sacos para ervas", category: "Materiais" },
      { id: "5-m3", name: "Caderno e caneta", category: "Materiais" },
    ]
  },
  {
    id: "6",
    title: "Cerimônia de Oxóssi",
    date: "2026-05-08",
    time: "17:00",
    location: "Terreiro Oxóssi, Fortaleza",
    description: "Homenagem ao Orixá da caça e da fartura. Celebração com cantos e oferendas na mata.",
    category: "Nação",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop",
    terreiroId: "4"
  }
];

export const tips: Tip[] = [
  {
    id: "1",
    title: "Como preparar um altar para Oxalá",
    category: "Rituais",
    excerpt: "Aprenda o passo a passo para montar um altar respeitoso e adequado para Oxalá, o pai de todos os Orixás.",
    content: "Oxalá é o Orixá da criação, da paz e da sabedoria. Seu altar deve ser montado com muito respeito e cuidado. Utilize apenas elementos brancos: toalhas, flores, velas. As oferendas tradicionais incluem canjica branca, inhame e água. O altar deve estar sempre limpo e em local elevado. Acenda velas brancas em sua homenagem e mantenha flores frescas. A sexta-feira é o dia dedicado a Oxalá.",
    image: "https://images.unsplash.com/photo-1515169067868-5387ec356754?w=800&h=600&fit=crop",
    date: "2026-04-10",
    terreiroId: "1"
  },
  {
    id: "2",
    title: "O significado das cores dos Orixás",
    category: "Conhecimento",
    excerpt: "Entenda a importância das cores na identificação e culto aos Orixás nas religiões de matriz africana.",
    content: "Cada Orixá possui cores específicas que representam suas características e energias. Oxalá: branco (pureza e paz). Iemanjá: azul e branco (mar e maternidade). Xangô: vermelho e branco (justiça e poder). Oxóssi: verde (matas e caça). Ogum: azul escuro (guerra e trabalho). Oxum: amarelo dourado (amor e beleza). Iansã: vermelho e amarelo (ventos e tempestades). Essas cores são utilizadas nas vestimentas, oferendas e decorações dos rituais.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
    date: "2026-04-08",
    terreiroId: "1"
  },
  {
    id: "3",
    title: "Banhos de ervas: benefícios e preparação",
    category: "Rituais",
    excerpt: "Descubra como preparar banhos de ervas para limpeza espiritual e proteção.",
    content: "Os banhos de ervas são fundamentais para a limpeza energética e espiritual. Para preparar: escolha 7 tipos de ervas relacionadas ao Orixá ou propósito desejado. Ferva água e despeje sobre as ervas em uma bacia. Deixe esfriar até temperatura agradável. Após o banho higiênico, jogue o banho do pescoço para baixo. Mentalize energias positivas. Alguns exemplos: manjericão e arruda (proteção), alecrim (limpeza), rosa branca (paz), hortelã (prosperidade). Realize preferencialmente na lua crescente ou cheia.",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&h=600&fit=crop",
    date: "2026-04-05",
    terreiroId: "1"
  },
  {
    id: "4",
    title: "Compreendendo o jogo de búzios",
    category: "Conhecimento",
    excerpt: "Uma introdução ao sistema oracular das religiões de matriz africana.",
    content: "O jogo de búzios é um sistema divinatório ancestral utilizado para consultar os Orixás. São 16 búzios (ou 21) que são lançados sobre uma esteira. A forma como caem revela mensagens dos Orixás. Cada combinação representa um Odu (caminho ou destino). Apenas pessoas iniciadas e preparadas podem fazer a leitura correta. O jogo revela orientações sobre saúde, amor, trabalho, questões espirituais e caminhos a seguir. É importante procurar um babalorixá ou ialorixá experiente para consultas sérias.",
    image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&h=600&fit=crop",
    date: "2026-04-03",
    terreiroId: "2"
  },
  {
    id: "5",
    title: "Oferendas tradicionais aos Orixás",
    category: "Rituais",
    excerpt: "Conheça as oferendas adequadas para cada Orixá e como realizá-las com respeito.",
    content: "Cada Orixá possui preferências específicas de oferendas. Oxalá: canjica branca, inhame, caracóis. Iemanjá: melão, flores brancas, perfumes. Xangô: quiabos, amalá (quiabo com camarão seco). Oxóssi: frutas da mata, milho. Ogum: feijão preto, inhame. Oxum: mel, champanhe, ouro. Iansã: acarajé, frutas vermelhas. As oferendas devem ser preparadas com dedicação e entregues em locais apropriados: mar para Iemanjá, cachoeira para Oxum, mata para Oxóssi, pedreira para Xangô. Sempre acompanhe com velas e orações.",
    image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=800&h=600&fit=crop",
    date: "2026-04-01",
    terreiroId: "1"
  },
  {
    id: "6",
    title: "A importância da ancestralidade",
    category: "Conhecimento",
    excerpt: "Entenda o papel fundamental dos ancestrais nas religiões de matriz africana.",
    content: "Os ancestrais (Egun ou Egungum) são a base das religiões de matriz africana. Eles representam a continuidade entre os vivos e os que partiram. Cultuar os ancestrais é honrar a história, a tradição e a sabedoria dos mais velhos. Nas casas de candomblé e umbanda, os ancestrais são reverenciados antes de qualquer cerimônia. Eles são os guardiões da tradição oral, dos conhecimentos sagrados e da identidade cultural. Manter viva a memória ancestral é preservar a própria essência dessas religiões milenares.",
    image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?w=800&h=600&fit=crop",
    date: "2026-03-30",
    terreiroId: "1"
  }
];

// Funções para filtrar por terreiro
export function getEventsByTerreiro(terreiroId: string): Event[] {
  return events.filter(event => event.terreiroId === terreiroId);
}

export function getTipsByTerreiro(terreiroId: string): Tip[] {
  return tips.filter(tip => tip.terreiroId === terreiroId);
}
