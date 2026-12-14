export const WHATSAPP_NUMBER_DISPLAY = "(71) 98231-9255";
export const WHATSAPP_URL =
  "https://wa.me/5571982319255?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento%20da%20Solutec.";
export const INSTAGRAM_HANDLE = "@solutecinteligente";
export const INSTAGRAM_URL = "https://www.instagram.com/solutecinteligente/";
export const SLOGAN = "Sua ideia, nossa tecnologia, mais resultados.";
export const BRAND_SUBTITLE = "Soluções Tecnológicas Inteligentes";

export const NAV_LINKS = [
  { label: "O que fazemos", href: "#servicos" },
  { label: "Trabalhos", href: "#portfolio" },
  { label: "Pacotes", href: "#pacotes" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Quem somos", href: "#quem-somos" },
] as const;

export const HERO_SLIDES = [
  {
    image: "/src/assets/images/bahia_hero_producao_1797261022990.jpg",
    caption:
      "Produção de vídeo e fotografia na Bahia, mostrando o dia a dia real das empresas.",
    tag: "Vídeos e Fotos",
  },
  {
    image: "/src/assets/images/bahia_hero_comercio_1797261024545.jpg",
    caption:
      "Seu cliente encontra sua loja na internet e chama direto no seu WhatsApp.",
    tag: "Sites e Anúncios",
  },
  {
    image: "/src/assets/images/bahia_hero_agro_drone_1797261022763.jpg",
    caption:
      "Imagens feitas com drone revelando propriedades rurais, pousadas e comércios do alto.",
    tag: "Filmagens com Drone",
  },
] as const;

export const FUNNEL_STEPS = [
  {
    id: "atrai",
    number: "1",
    title: "A gente mostra sua empresa",
    description:
      "Com anúncios na sua cidade e um Instagram bonito, as pessoas certas passam a conhecer o seu trabalho.",
    accentBg: "bg-[#FFF1E6]",
    accentText: "text-[#C2540A]",
    accentBorder: "border-[#FDBA74]",
  },
  {
    id: "convence",
    number: "2",
    title: "O cliente vê e confia",
    description:
      "Um site rápido, fotos reais, vídeos e imagens de drone mostram que sua empresa é séria e de qualidade.",
    accentBg: "bg-[#EFF6FF]",
    accentText: "text-[#1F63E6]",
    accentBorder: "border-[#93C5FD]",
  },
  {
    id: "fecha",
    number: "3",
    title: "Ele chama no seu WhatsApp",
    description:
      "Quem se interessa aperta um botão e já cai direto na sua conversa para pedir orçamento ou comprar.",
    accentBg: "bg-[#ECFDF5]",
    accentText: "text-[#15803D]",
    accentBorder: "border-[#86EFAC]",
  },
] as const;

export const PAIN_POINTS = [
  {
    title: "Muita curtida, pouca venda",
    description:
      "As pessoas até acham a foto bonita, mas ninguém manda mensagem perguntando o preço ou querendo fechar.",
    bg: "bg-[#FFF5F5]",
    border: "border-[#FECDD3]",
    badge: "text-[#E11D48]",
  },
  {
    title: "Dinheiro gasto no botão Impulsionar",
    description:
      "Pagar anúncio sem mostrar para o público certo da sua região só faz você gastar sem ver retorno.",
    bg: "bg-[#FFF8EB]",
    border: "border-[#FDE68A]",
    badge: "text-[#D97706]",
  },
  {
    title: "Quem procura no Google não te acha",
    description:
      "Sem um site próprio e organizado, o cliente pesquisa pelo serviço e acaba ligando para o concorrente.",
    bg: "bg-[#F0F7FF]",
    border: "border-[#BFDBFE]",
    badge: "text-[#1F63E6]",
  },
] as const;

export type PortfolioCategory =
  | "Todos"
  | "Sites que criamos"
  | "Anúncios e Instagram"
  | "Vídeos"
  | "Drone"
  | "Fotos";

export const PORTFOLIO_TABS: PortfolioCategory[] = [
  "Todos",
  "Sites que criamos",
  "Anúncios e Instagram",
  "Vídeos",
  "Drone",
  "Fotos",
];

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategory, "Todos">;
  title: string;
  summary: string;
  image: string;
  liveUrl?: string;
  format: string;
  scope: string[];
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "site-rui-fotografo",
    category: "Sites que criamos",
    title: "Rui Rezende — Fotógrafo",
    summary:
      "Site feito para mostrar o trabalho do fotógrafo, vender livros e quadros e atender pelo WhatsApp.",
    image: "/src/assets/images/site_real_rui.jpg",
    liveUrl: "https://decorateste10.netlify.app/",
    format: "Site de apresentação e loja",
    scope: [
      "Página inicial viva com troca de fotos do sertão da Bahia",
      "Espaço organizado para livros, quadros e exposições",
      "Botão direto para falar com o fotógrafo no WhatsApp",
    ],
  },
  {
    id: "site-ramos-personal",
    category: "Sites que criamos",
    title: "Team Ramos — Personal Trainer",
    summary:
      "Página criada para apresentar o trabalho do treinador e levar novos alunos direto para o WhatsApp.",
    image: "/src/assets/images/site_real_ramos.jpg",
    liveUrl: "https://ramosteste.netlify.app/",
    format: "Site de apresentação pessoal",
    scope: [
      "Explicação simples de como funciona o acompanhamento de treino",
      "Espaço para planos, serviços e produtos",
      "Botão claro para começar a conversa no WhatsApp",
    ],
  },
  {
    id: "site-projeto-selva",
    category: "Sites que criamos",
    title: "Projeto Selva — Simulados",
    summary:
      "Página explicativa feita para mostrar como funciona o sistema de provas e levar o aluno à assinatura.",
    image: "/src/assets/images/site_real_selva.jpg",
    liveUrl: "https://kim-questoes-lancamento.netlify.app/",
    format: "Página de divulgação e vendas",
    scope: [
      "Texto direto explicando os benefícios para quem vai prestar prova",
      "Perguntas frequentes organizadas para tirar dúvidas na hora",
      "Botões bem visíveis para assinatura e acesso do aluno",
    ],
  },
  {
    id: "site-frequency-rotina",
    category: "Sites que criamos",
    title: "Frequency — Rotina Diária",
    summary:
      "Sistema simples na internet para organizar tarefas do dia, horários de estudo e manter o foco.",
    image: "/src/assets/images/site_real_frequency.jpg",
    liveUrl: "https://frequencyt.netlify.app/",
    format: "Sistema na internet",
    scope: [
      "Agenda diária e semanal fácil de usar no computador e celular",
      "Relógio de foco para ajudar na concentração",
      "Visual limpo para acompanhar os hábitos de cada dia",
    ],
  },
  {
    id: "site-ler-rapido-pdf",
    category: "Sites que criamos",
    title: "Ler Rápido — Leitor de Arquivos",
    summary:
      "Ferramenta prática no navegador para abrir documentos e ler textos com conforto e mais agilidade.",
    image: "/src/assets/images/site_real_lerrapido.jpg",
    liveUrl: "https://lerrapido.netlify.app/",
    format: "Ferramenta na internet",
    scope: [
      "Envio rápido de arquivo ou texto direto na tela",
      "Controle simples para ajustar a velocidade da leitura",
      "Funciona direto no navegador sem precisar instalar nada",
    ],
  },
  {
    id: "site-brisas-capricho",
    category: "Sites que criamos",
    title: "Capricho's por Brisa Nunes",
    summary:
      "Loja e vitrine na internet para mostrar roupas artesanais em crochê e receber encomendas.",
    image: "/src/assets/images/site_real_brisas.jpg",
    liveUrl: "https://brisacapricho.netlify.app/",
    format: "Vitrine e catálogo online",
    scope: [
      "Visual acolhedor combinando com peças feitas à mão",
      "Separação por vestidos, conjuntos e pedidos sob encomenda",
      "Botão flutuante para atendimento direto com a loja",
    ],
  },
  {
    id: "anuncios-regiao",
    category: "Anúncios e Instagram",
    title: "Anúncios para atrair clientes na sua cidade",
    summary:
      "Mostramos sua oferta no Instagram e no Google para quem mora perto e precisa do seu serviço.",
    image: "/src/assets/images/bahia_hero_comercio_1797261024545.jpg",
    format: "Anúncios locais",
    scope: [
      "Escolha exata da cidade e região onde você atende",
      "Imagens e vídeos curtos que chamam atenção no celular",
      "Link direto para o cliente conversar no seu WhatsApp",
    ],
  },
  {
    id: "instagram-organizado",
    category: "Anúncios e Instagram",
    title: "Instagram bonito e organizado todo mês",
    summary:
      "Arrumamos seu perfil e criamos postagens claras para o cliente entender o que você vende.",
    image: "/src/assets/images/portfolio_social_1797186021535.jpg",
    format: "Cuidado com o Instagram",
    scope: [
      "Organização da bio, destaques e visual das postagens",
      "Textos simples que explicam seu trabalho sem enrolação",
      "Chamadas claras para pedir orçamento ou visitar a loja",
    ],
  },
  {
    id: "video-empresa",
    category: "Vídeos",
    title: "Vídeos mostrando sua empresa por dentro",
    summary:
      "Gravamos seu espaço, produtos e equipe com imagem limpa e edição dinâmica para redes e anúncios.",
    image: "/src/assets/images/bahia_hero_producao_1797261022990.jpg",
    format: "Gravação e edição de vídeo",
    scope: [
      "Roteiro simples para falar direto com seu cliente",
      "Gravação com áudio limpo e câmera estabilizada",
      "Entrega em vídeo horizontal para o site e vertical para o celular",
    ],
  },
  {
    id: "drone-fazenda-bahia",
    category: "Drone",
    title: "Filmagens com drone de fazendas e áreas rurais",
    summary:
      "Imagens do alto mostrando o tamanho da área, estradas, plantações e estrutura completa.",
    image: "/src/assets/images/bahia_hero_agro_drone_1797261022763.jpg",
    format: "Fotos e vídeos do alto",
    scope: [
      "Voos nos melhores horários de sol para cores vivas",
      "Mostra a propriedade inteira com clareza em poucos segundos",
      "Arquivos prontos para enviar no WhatsApp ou colocar no site",
    ],
  },
  {
    id: "drone-turismo-pousada",
    category: "Drone",
    title: "Imagens aéreas para pousadas e turismo",
    summary:
      "Mostramos sua pousada, piscina e proximidade com a praia ou natureza em ângulos incríveis.",
    image: "/src/assets/images/portfolio_drone_1797186020513.jpg",
    format: "Drone para turismo",
    scope: [
      "Voos suaves revelando o lugar e os arredores",
      "Fotos nítidas para usar no site de reservas e no Instagram",
      "Edição colorida pronta para divulgação de temporada",
    ],
  },
  {
    id: "fotos-profissionais",
    category: "Fotos",
    title: "Fotos reais da equipe, produtos e espaço",
    summary:
      "Sessão fotográfica para trocar imagens improvisadas por fotos que passam confiança imediata.",
    image: "/src/assets/images/portfolio_captacao_1797186022287.jpg",
    format: "Sessão de fotos",
    scope: [
      "Iluminação cuidada para valorizar produtos e ambientes",
      "Retratos naturais da equipe atendendo os clientes",
      "Fotos entregues tratadas para site, catálogo e redes",
    ],
  },
];

export const PACKAGES = [
  {
    name: "Para começar bem",
    subtitle: "Ideal para quem ainda não tem site ou quer organizar a casa.",
    featured: false,
    accent: "#1F63E6",
    items: [
      "Site rápido com botão direto para o WhatsApp",
      "Instagram organizado com visual profissional",
      "Sessão de fotos da sua empresa e equipe",
      "Tudo pronto para quem pesquisa no Google encontrar você",
    ],
  },
  {
    name: "Para vender todo mês",
    subtitle: "Para empresas que querem movimento constante no WhatsApp.",
    featured: true,
    badge: "Mais pedido",
    accent: "#1F63E6",
    items: [
      "Anúncios no Instagram e no Google toda semana",
      "Vídeos curtos gravados e editados pela nossa equipe",
      "Cuidado completo com as postagens do Instagram",
      "Página feita especialmente para gerar novos contatos",
    ],
  },
  {
    name: "Para mostrar sua estrutura",
    subtitle: "Perfeito para fazendas, pousadas, obras e grandes espaços.",
    featured: false,
    accent: "#2E7D5B",
    items: [
      "Filmagens aéreas com drone em alta qualidade",
      "Vídeo de apresentação da sua empresa ou propriedade",
      "Fotos do alto e do chão do espaço e da equipe",
      "Cortes prontos para divulgar no WhatsApp e Instagram",
    ],
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: "1",
    title: "A gente conversa no WhatsApp",
    description:
      "Você conta o que vende, onde atende e o que gostaria de melhorar primeiro.",
    color: "bg-[#1F63E6]",
  },
  {
    number: "2",
    title: "Montamos um plano simples",
    description:
      "Indicamos só os serviços que fazem sentido para você, sem enrolação.",
    color: "bg-[#E07A2F]",
  },
  {
    number: "3",
    title: "Nossa equipe produz tudo",
    description:
      "Criamos o site, gravamos os vídeos, fazemos as fotos e preparamos os anúncios.",
    color: "bg-[#2E7D5B]",
  },
  {
    number: "4",
    title: "Vai para o ar e acompanhamos",
    description:
      "Publicamos tudo e seguimos ajustando para trazer cada vez mais clientes.",
    color: "bg-[#7C3AED]",
  },
] as const;
