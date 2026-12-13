export const WHATSAPP_NUMBER_DISPLAY = "(71) 98231-9255";
export const WHATSAPP_URL =
  "https://wa.me/5571982319255?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento%20da%20Solutec.";
export const INSTAGRAM_HANDLE = "@solutecinteligente";
export const INSTAGRAM_URL = "https://www.instagram.com/solutecinteligente/";
export const SLOGAN = "Sua ideia, nossa tecnologia, mais resultados.";
export const BRAND_SUBTITLE = "Soluções Tecnológicas Inteligentes";

export const NAV_LINKS = [
  { label: "Serviços", href: "#servicos" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Pacotes", href: "#pacotes" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Quem somos", href: "#quem-somos" },
] as const;

export const FUNNEL_STEPS = [
  {
    id: "atrai",
    title: "Atrai",
    description:
      "Tráfego pago e redes sociais levam sua marca até o cliente certo.",
  },
  {
    id: "convence",
    title: "Convence",
    description:
      "Site profissional, vídeos e imagens de drone geram autoridade imediata.",
  },
  {
    id: "fecha",
    title: "Fecha",
    description:
      "O cliente interessado chama direto no WhatsApp da sua empresa.",
  },
] as const;

export const PAIN_POINTS = [
  {
    title: "Curtidas sem conversa",
    description:
      "Engajamento vazio não paga as contas quando falta oferta clara e chamada para ação.",
  },
  {
    title: "Anúncio sem direção",
    description:
      "Impulsionar publicações sem segmentação e estrutura desperdiça verba todos os dias.",
  },
  {
    title: "Sem lugar próprio na internet",
    description:
      "Depender apenas de redes sociais limita sua credibilidade e faz você perder buscas no Google.",
  },
] as const;

export type PortfolioCategory =
  | "Todos"
  | "Sites"
  | "Tráfego & Social"
  | "Vídeos"
  | "Drone"
  | "Fotografia";

export const PORTFOLIO_TABS: PortfolioCategory[] = [
  "Todos",
  "Sites",
  "Tráfego & Social",
  "Vídeos",
  "Drone",
  "Fotografia",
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
    category: "Sites",
    title: "Rui Rezende — Fotógrafo da Caatinga",
    summary:
      "Site institucional e loja de acervo fotográfico, livros e quadros Fine Art com acesso direto ao atendimento.",
    image: "/src/assets/images/site_real_rui.jpg",
    liveUrl: "https://decorateste10.netlify.app/",
    format: "Site Institucional & Acervo",
    scope: [
      "Vitrine editorial para acervo, exposições e publicações",
      "Navegação por categorias com integração à loja e contato",
      "Atendimento direto via WhatsApp integrado à página",
    ],
  },
  {
    id: "site-ramos-personal",
    category: "Sites",
    title: "Team Ramos — Personal Trainer",
    summary:
      "Página de consultoria fitness online apresentando o Método Lapidando Diamantes e atendimento no WhatsApp.",
    image: "/src/assets/images/site_real_ramos.jpg",
    liveUrl: "https://ramosteste.netlify.app/",
    format: "Landing Page de Serviços",
    scope: [
      "Posicionamento visual escuro focado em alta conversão",
      "Apresentação de metodologia, serviços, planos e loja",
      "Botões diretos para início imediato no WhatsApp",
    ],
  },
  {
    id: "site-projeto-selva",
    category: "Sites",
    title: "Projeto Selva Questões",
    summary:
      "Página de lançamento para plataforma de simulados policiais e militares com foco em assinatura.",
    image: "/src/assets/images/site_real_selva.jpg",
    liveUrl: "https://kim-questoes-lancamento.netlify.app/",
    format: "Landing Page de Lançamento",
    scope: [
      "Estrutura objetiva orientada à apresentação de recursos e planos",
      "Seções de dúvidas frequentes e acesso à área do aluno",
      "Chamadas de ação em alto contraste para conversão",
    ],
  },
  {
    id: "site-frequency-rotina",
    category: "Sites",
    title: "Frequency — Rotina Semanal & Foco",
    summary:
      "Aplicação web minimalista com blocos do dia, relógio de foco, hábitos e matriz de consistência.",
    image: "/src/assets/images/site_real_frequency.jpg",
    liveUrl: "https://frequencyt.netlify.app/",
    format: "Aplicação Web Interativa",
    scope: [
      "Painel diário e semanal com cronômetro de foco integrado",
      "Organização de blocos de rotina e histórico visual",
      "Interface escura limpa e responsiva no navegador",
    ],
  },
  {
    id: "site-ler-rapido-pdf",
    category: "Sites",
    title: "Ler Rápido — PDF Speed Reader",
    summary:
      "Ferramenta web prática para leitura dinâmica de arquivos PDF e textos com velocidade configurável.",
    image: "/src/assets/images/site_real_lerrapido.jpg",
    liveUrl: "https://lerrapido.netlify.app/",
    format: "Aplicação Web Utilitária",
    scope: [
      "Upload rápido de PDF ou inserção direta de texto no navegador",
      "Painel de leitura com controle ajustável de ritmo",
      "Interface direta e leve para uso imediato",
    ],
  },
  {
    id: "site-brisas-capricho",
    category: "Sites",
    title: "Capricho's por Brisa Nunes",
    summary:
      "Vitrine digital de moda artesanal em crochê feita à mão com catálogo por categorias e contato direto.",
    image: "/src/assets/images/site_real_brisas.jpg",
    liveUrl: "https://brisacapricho.netlify.app/",
    format: "Catálogo Web & E-commerce",
    scope: [
      "Identidade visual acolhedora alinhada à moda artesanal",
      "Navegação por coleções de vestidos, conjuntos e peças sob encomenda",
      "Botão flutuante integrado para atendimento direto",
    ],
  },
  {
    id: "trafego-captacao-local",
    category: "Tráfego & Social",
    title: "Campanha de Captação Local",
    summary:
      "Estrutura de anúncios segmentados na Bahia direcionando contatos ao WhatsApp.",
    image: "/src/assets/images/portfolio_trafego_1797186022837.jpg",
    format: "Meta Ads + Google Ads",
    scope: [
      "Segmentação por cidade e raio geográfico estratégico",
      "Criativos adaptados para Feed, Reels e Pesquisa",
      "Direcionamento direto para atendimento comercial",
    ],
  },
  {
    id: "social-posicionamento",
    category: "Tráfego & Social",
    title: "Posicionamento Digital & Social Media",
    summary:
      "Organização visual do perfil, linha editorial e publicações com chamada comercial.",
    image: "/src/assets/images/portfolio_social_1797186021535.jpg",
    format: "Gestão de Redes Sociais",
    scope: [
      "Padronização visual de feed, capas de Reels e destaques",
      "Calendário editorial focado nos serviços da empresa",
      "Legendas diretas com convite para contato no WhatsApp",
    ],
  },
  {
    id: "video-comercial-reels",
    category: "Vídeos",
    title: "Vídeo Comercial & Reels",
    summary:
      "Captação estabilizada em gimbal e edição dinâmica para anúncios e redes.",
    image: "/src/assets/images/portfolio_videos_1797186021505.jpg",
    format: "Produção Audiovisual",
    scope: [
      "Roteiro objetivo pensado para prender atenção no início",
      "Captação em câmera com áudio limpo e luz natural",
      "Entregas em formatos 16:9 e 9:16 prontos para publicar",
    ],
  },
  {
    id: "drone-aereo-bahia",
    category: "Drone",
    title: "Captação Aérea de Empreendimento e Área Rural",
    summary:
      "Imagens aéreas em alta definição valorizando fachada, terreno e entorno.",
    image: "/src/assets/images/portfolio_drone_1797186020513.jpg",
    format: "Foto e Vídeo Aéreo",
    scope: [
      "Voos planejados em horários de melhor luz natural",
      "Mapeamento visual de acessos, estrutura e localização",
      "Tratamento de cor para site, apresentações e anúncios",
    ],
  },
  {
    id: "foto-ensaio-comercial",
    category: "Fotografia",
    title: "Ensaio Comercial & Produto",
    summary:
      "Fotografia profissional de espaço, produtos e equipe com iluminação dedicada.",
    image: "/src/assets/images/portfolio_captacao_1797186022287.jpg",
    format: "Fotografia Corporativa",
    scope: [
      "Iluminação controlada em estúdio ou no local da empresa",
      "Retratos naturais da equipe e fotos de ambiente",
      "Acervo pronto para site, catálogo e redes sociais",
    ],
  },
  {
    id: "drone-turismo-litoral",
    category: "Drone",
    title: "Registro Aéreo de Hospitalidade e Turismo",
    summary:
      "Tomadas panorâmicas destacando estrutura, piscinas e proximidade do litoral.",
    image: "/src/assets/images/portfolio_sites_1797186020823.jpg",
    format: "Drone + Vitrine Web",
    scope: [
      "Sequências aéreas integradas à página de apresentação",
      "Fotos panorâmicas de alta resolução para banners",
      "Material leve adaptado para envio rápido no WhatsApp",
    ],
  },
];

export const PACKAGES = [
  {
    name: "Presença digital",
    featured: false,
    items: [
      "Criação ou modernização de site profissional",
      "Organização visual e estratégica do Instagram",
      "Padronização de identidade nas redes",
      "Integração direta com WhatsApp comercial",
    ],
  },
  {
    name: "Vendas todo mês",
    featured: true,
    badge: "Mais pedido",
    items: [
      "Gestão estratégica de tráfego pago",
      "Produção recorrente de vídeos e criativos",
      "Gestão e calendário de social media",
      "Página de conversão otimizada para anúncios",
    ],
  },
  {
    name: "Imagem de impacto",
    featured: false,
    items: [
      "Captação aérea profissional com drone",
      "Produção de vídeo institucional ou promocional",
      "Sessão fotográfica de estrutura, equipe ou produtos",
      "Edição final pronta para site e campanhas",
    ],
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Conversa no WhatsApp",
    description:
      "Entendemos seu negócio, seu público e o objetivo principal da empresa.",
  },
  {
    number: "02",
    title: "Plano sob medida",
    description:
      "Definimos os serviços ideais e enviamos uma proposta clara, sem pacotes engessados.",
  },
  {
    number: "03",
    title: "Produção",
    description:
      "Desenvolvemos seu site, gravamos os materiais e estruturamos suas campanhas.",
  },
  {
    number: "04",
    title: "Publicação e ajustes",
    description:
      "Colocamos tudo no ar e acompanhamos o desempenho para evoluir continuamente.",
  },
] as const;
