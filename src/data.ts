import { CaseStudy, ServicePackage, FAQItem } from "./types";

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "estetica",
    clientName: "Estética & Clínicas Médicas",
    segment: "Nicho de Alta Rentabilidade",
    platform: "Meta Ads",
    investment: "R$ 1.500,00",
    revenue: "R$ 12.450,00",
    roas: 8.3,
    highlightMetric: "+80 leads/mês",
    metricLabel: "Agendamentos de ticket qualificado no WhatsApp",
    challenge: "Gerar contatos interessados em procedimentos médicos e estéticos de maior ticket (lipo sem cortes, toxina e bioestimuladores) evitando curiosos sem verba.",
    strategy: "Campanhas com criativos humanizados demonstrando o antes/depois clínico e explicação técnica dos médicos, associadas a filtros demográficos de alto poder aquisitivo local.",
    imageUrl: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "seguros",
    clientName: "Seguros em Geral & Corretoras",
    segment: "Nicho de Alta Intencionalidade",
    platform: "Google Ads",
    investment: "R$ 2.000,00",
    revenue: "R$ 15.600,00",
    roas: 7.8,
    highlightMetric: "7.8x ROI",
    metricLabel: "Cotações de apólices e convênios qualificadas",
    challenge: "Diferenciar-se ante os grandes marketplaces de seguros e atrair leads empresariais interessados em frotas e planos de saúde corporativos.",
    strategy: "Palavras-chave exatas de alta intenção comercial no Google Search combinadas com criativos direcionando para landing pages objetivas de simulação rápida em 3 etapas.",
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "servicos",
    clientName: "Serviços em Geral & Liberais",
    segment: "Nicho de Demanda de Demanda Direta",
    platform: "Ambos",
    investment: "R$ 1.200,00",
    revenue: "R$ 9.120,00",
    roas: 7.6,
    highlightMetric: "+70 clientes/mês",
    metricLabel: "Fechamentos de contratos e consultas",
    challenge: "Superar a guerra de preços de orçamentos e capturar clientes qualificados que valorizam a especialidade técnica do profissional.",
    strategy: "Anúncios locais baseados em provas sociais robustas (vídeos de clientes satisfeitos) veiculados no feed do Instagram, junto a campanhas rápidas no Google Mapas para pesquisas de bairros nobres.",
    imageUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "imobiliaria",
    clientName: "Imobiliárias & Corretores de Imóveis",
    segment: "Nicho de Ticket Elevado",
    platform: "Meta Ads",
    investment: "R$ 4.000,00",
    revenue: "R$ 34.000,00",
    roas: 8.5,
    highlightMetric: "8.5x ROI",
    metricLabel: "Visitas reais agendadas em decorados",
    challenge: "Mapear apenas leads com renda real compatível com lançamentos residenciais de médio e alto padrão na região metropolitana.",
    strategy: "Vídeos em alta definição de tours guiados nos imóveis integrados a formulários nativos de pré-qualificação financeira automática, enviando leads prontos para os corretores.",
    imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "solar",
    clientName: "Energia Solar & Instaladoras",
    segment: "Nicho de Alta Escala",
    platform: "Ambos",
    investment: "R$ 2.500,00",
    revenue: "R$ 21.250,00",
    roas: 8.5,
    highlightMetric: "+60 reuniões/mês",
    metricLabel: "Visitas técnicas de orçamento fechadas",
    challenge: "Explicar o retorno sobre o investimento (payback) do sistema de forma didática sem assustar com a complexidade técnica solar.",
    strategy: "Cálculos matemáticos visuais no Instagram de contas de luz zeradas combinados com buscas intencionais de 'instalar energia solar preço' no Google Maps local.",
    imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "arquitetura",
    clientName: "Arquitetura & Interiores de Alto Padrão",
    segment: "Nicho de Prestígio Estético",
    platform: "Meta Ads",
    investment: "R$ 3.000,00",
    revenue: "R$ 27.600,00",
    roas: 9.2,
    highlightMetric: "9.2x ROI",
    metricLabel: "Contratos de projetos imobiliários fechados",
    challenge: "Destacar-se visualmente e alcançar exclusivamente donos de lotes em condomínios fechados ou apartamentos novos de luxo.",
    strategy: "Anúncios estéticos no formato Reels mostrando transições rápidas de ambientes 3D para fotos reais de obras acabadas, hiper-segmentados pelas coordenadas dos condomínios nobres paulistas.",
    imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=600"
  }
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "meta-ads",
    title: "Vendas Avançadas Meta Ads",
    subtitle: "Instagram & Facebook Ads",
    description: "Estruturação completa de funis de vendas visuais e atrativos para gerar mensagens no WhatsApp ou leads no seu formulário corporativo todos os dias.",
    recommendedFor: "Clinicas, corretores, seguradoras, prestadores de serviços e negócios locais que dependem de mensagens e fluxo diário.",
    iconName: "Target",
    badge: "Mais Popular",
    features: [
      "Configuração e verificação do Gerenciador de Negócios (BM)",
      "Instalação do Pixel e integração com as novas APIs de Conversão",
      "Definição de públicos qualificados e semelhantes (Lookalike)",
      "Criação e orientação de roteiros/criativos que vendem",
      "Otimização diária de orçamento (CBO/ABO)",
      "Acompanhamento analítico e relatórios mensais intuitivos"
    ]
  },
  {
    id: "google-ads",
    title: "Domínio Google Ads",
    subtitle: "Rede de Pesquisa & Youtube",
    description: "Apareça no exato momento em que o seu cliente ideal digita o que você vende. Otimize sua verba capturando público com interesse real de compra imediata.",
    recommendedFor: "Serviços sob demanda urgente, clínicas, seguradoras, assistência técnica e energia solar.",
    iconName: "Search",
    features: [
      "Análise profunda de palavras-chave mais rentáveis para seu setor",
      "Estruturação de grupos de anúncios e copies de alta conversão",
      "Exclusão de termos de busca lixo para evitar cliques inúteis",
      "Configuração de Extensões de Anúncios (Chamada, Sitelink)",
      "Integração do Google Tag Manager para mapear conversões exatas",
      "Otimização de lances automáticos por IA (Max Conversões/ROAS)"
    ]
  },
  {
    id: "full-funnel",
    title: "Assessoria Tráfego Global + Funis",
    subtitle: "Meta Ads + Google Ads + Landing Pages",
    description: "A solução premium e definitiva. Desenvolvemos sua página de conversão estratégica, conectamos as fontes de anúncios e criamos campanhas multi-canais integradas.",
    recommendedFor: "Empresas consolidadas que querem dominar a internet, acelerar vendas de alto ticket e blindar a concorrência.",
    iconName: "Zap",
    badge: "Completo",
    features: [
      "Integração total Meta Ads + Google Ads + Youtube",
      "Copywriting profissional e design para 1 Landing Page de alta conversão",
      "Mapeamento do comportamento do lead com ferramentas de mapa de calor",
      "Criação de esteiras de remarketing inteligente cruzado",
      "Análise competitiva de mercado e monitoramento de concorrentes",
      "Reunião quinzenal estratégica de alinhamento individual"
    ]
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    question: "Qual o investimento mínimo recomendado em anúncios?",
    answer: "Trabalhamos com investimento recomendado de no mínimo R$ 20,00 por dia (aproximadamente R$ 600,00 mensais). Esse patamar de entrada é fundamental para que as campanhas comprem dados suficientes no leilão do Meta Ads ou Google Ads, gerando fluxo diário de mensagens reais no seu WhatsApp e conversões com retorno viável."
  },
  {
    question: "Quanto tempo demora para os resultados começarem a aparecer?",
    answer: "No Google Ads Search, o resultado de contatos intencionais pode ocorrer nas primeiras 48 horas após a ativação. No Meta Ads, geralmente a primeira semana é de calibração automática da IA das plataformas, com os primeiros contatos qualificados estabilizando a partir do 4º ou 5º dia de veiculação ativa."
  },
  {
    question: "Eu preciso ter um site para anunciar?",
    answer: "Não necessariamente para começar. Podemos estruturar ótimas campanhas direcionando leads direto para o seu WhatsApp comercial. Contudo, para crescer e anunciar no Google Ads with máximo retorno possível, ter uma única Landing Page profissional (página de vendas direta) aumenta em até 5x a taxa de conversão final."
  },
  {
    question: "O tráfego pago garante vendas sozinhas?",
    answer: "O tráfego pago garante que pessoas extremamente interessadas cliquem e chamem a sua empresa. A conversão de venda final e negociação ocorre em seu atendimento (comercial/WhatsApp), por isso trabalhamos em conjunto, auxiliando com scripts e feedbacks rápidos sobre a qualidade das negociações."
  },
  {
    question: "Qual a diferença de contratar um gestor de tráfego profissional?",
    answer: "Anunciar apertando o botão 'Impulsionar' do Instagram queima o seu dinheiro. Um gestor profissional cria estratégias de funil, seleciona públicos ocultos, analisa dados de CPA, faz testes A/B de criativos, configura APIs de conversão (evitando perda de dados pós-iOS 14) e foca puramente em Retorno Sobre o Investimento (ROI)."
  }
];
