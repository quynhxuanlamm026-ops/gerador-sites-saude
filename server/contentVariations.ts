/**
 * Variações de conteúdo expandidas (10-15 opções)
 */

export interface ContentVariation {
  heroTitle: string;
  heroSubtitle: string;
  ctaButton: string;
  sectionTitle: string;
  aboutTitle: string;
  metaDescription: string;
  metaKeywords: string;
  services: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
  features: string[];
}

const heroTitles = [
  'Cuide da Sua Saúde com Tranquilidade',
  'Planos de Saúde Personalizados para Você',
  'Proteção e Cuidado para Toda a Família',
  'Encontre o Plano de Saúde Ideal',
  'Sua Saúde Merece o Melhor',
  'Acesso Facilitado aos Melhores Serviços de Saúde',
  'Planos de Saúde com Cobertura Completa',
  'Cuidando de Quem Você Ama',
  'Saúde de Qualidade ao Seu Alcance',
  'Proteção Total para Você e Sua Família',
  'Planos de Saúde Sob Medida',
  'Invista na Sua Saúde Hoje',
  'Bem-Estar e Segurança em Primeiro Lugar',
  'Seu Parceiro em Saúde e Bem-Estar',
  'Planos que Cabem no Seu Bolso'
];

const heroSubtitles = [
  'Oferecemos as melhores opções do mercado com atendimento personalizado',
  'Consultoria especializada para encontrar o plano perfeito',
  'Cobertura nacional, rede credenciada ampla e preços justos',
  'Atendimento humanizado e condições exclusivas',
  'Planos individuais, familiares e empresariais',
  'Sem burocracia, com transparência total',
  'As principais operadoras em um só lugar',
  'Condições especiais e descontos progressivos',
  'Atendimento 24 horas, 7 dias por semana',
  'Mais de 10 anos conectando pessoas à saúde de qualidade',
  'Soluções completas para todas as idades',
  'Compare, escolha e contrate com facilidade',
  'Rede credenciada com os melhores profissionais',
  'Planos aprovados pela ANS',
  'Consultoria gratuita e imparcial'
];

const ctaButtons = [
  'Solicitar Cotação',
  'Fale Conosco',
  'Quero Saber Mais',
  'Consultar Planos',
  'Entre em Contato',
  'Solicitar Atendimento',
  'Receber Proposta',
  'Contratar Agora',
  'Falar com Especialista',
  'Conhecer Planos',
  'Agendar Consulta',
  'Solicitar Orçamento',
  'Tirar Dúvidas',
  'Ver Opções',
  'Começar Agora'
];

const sectionTitles = [
  'Nossos Planos',
  'Soluções em Saúde',
  'Opções Disponíveis',
  'Conheça Nossas Opções',
  'Planos para Cada Necessidade',
  'Escolha Seu Plano',
  'Nossas Soluções',
  'Planos Personalizados',
  'Opções de Cobertura',
  'Serviços Oferecidos',
  'Planos e Coberturas',
  'Nossas Modalidades',
  'Tipos de Planos',
  'Soluções Completas',
  'Planos Disponíveis'
];

const aboutTitles = [
  'Sobre Nós',
  'Quem Somos',
  'Nossa História',
  'Conheça Nossa Empresa',
  'Nossa Missão',
  'Por Que Escolher-nos',
  'Nossa Experiência',
  'Nosso Compromisso',
  'Sobre Nossa Empresa',
  'Nossa Trajetória',
  'Quem Somos Nós',
  'Nossa Proposta',
  'Nossos Valores',
  'Nossa Equipe',
  'Sobre Nossos Serviços'
];

const servicesPool = [
  {
    icon: '👨‍👩‍👧‍👦',
    title: 'Planos Familiares',
    description: 'Cobertura completa para toda a família com descontos progressivos'
  },
  {
    icon: '👤',
    title: 'Planos Individuais',
    description: 'Soluções personalizadas para suas necessidades específicas'
  },
  {
    icon: '🏢',
    title: 'Planos Empresariais',
    description: 'Benefícios corporativos que valorizam seus colaboradores'
  },
  {
    icon: '👴',
    title: 'Planos para Idosos',
    description: 'Cuidado especializado para a terceira idade'
  },
  {
    icon: '🏥',
    title: 'Cobertura Hospitalar',
    description: 'Acesso aos melhores hospitais e clínicas'
  },
  {
    icon: '💊',
    title: 'Cobertura Ambulatorial',
    description: 'Consultas, exames e procedimentos ambulatoriais'
  },
  {
    icon: '🦷',
    title: 'Planos Odontológicos',
    description: 'Cuidados completos para sua saúde bucal'
  },
  {
    icon: '🔬',
    title: 'Exames Laboratoriais',
    description: 'Rede ampla de laboratórios credenciados'
  },
  {
    icon: '💉',
    title: 'Vacinas e Imunização',
    description: 'Proteção e prevenção para toda a família'
  },
  {
    icon: '🚑',
    title: 'Atendimento de Emergência',
    description: 'Suporte 24 horas em situações de urgência'
  },
  {
    icon: '👶',
    title: 'Planos Materno-Infantil',
    description: 'Cuidado especial para mães e bebês'
  },
  {
    icon: '💻',
    title: 'Telemedicina',
    description: 'Consultas online com médicos especializados'
  }
];

const featuresPool = [
  'Cobertura nacional em todo o território brasileiro',
  'Rede credenciada com mais de 10 mil profissionais',
  'Atendimento 24 horas por dia, 7 dias por semana',
  'Sem carência para urgências e emergências',
  'Portabilidade de carências facilitada',
  'Reembolso de despesas médicas',
  'Cobertura para doenças preexistentes',
  'Programas de prevenção e bem-estar',
  'Desconto em farmácias conveniadas',
  'Aplicativo mobile para agendamento',
  'Segunda opinião médica',
  'Cobertura internacional para emergências',
  'Programa de gestantes',
  'Acompanhamento de doenças crônicas',
  'Checkup anual incluso',
  'Cobertura para tratamentos de alta complexidade',
  'Rede credenciada premium',
  'Sem limite de consultas',
  'Cobertura para home care',
  'Programa de medicina preventiva'
];

const metaDescriptions = [
  'Encontre o plano de saúde ideal para você e sua família. Consultoria especializada, melhores operadoras e condições exclusivas.',
  'Planos de saúde individuais, familiares e empresariais com cobertura completa. Atendimento personalizado e preços justos.',
  'Consultoria em planos de saúde com as principais operadoras do mercado. Compare, escolha e contrate com facilidade.',
  'Soluções completas em planos de saúde. Rede credenciada ampla, cobertura nacional e atendimento humanizado.',
  'Planos de saúde aprovados pela ANS. Consultoria gratuita para encontrar a melhor opção para você.',
  'Acesso facilitado aos melhores planos de saúde. Atendimento especializado e condições diferenciadas.',
  'Proteja sua saúde e de quem você ama. Planos personalizados com as melhores operadoras do Brasil.',
  'Planos de saúde com cobertura completa e preços acessíveis. Consultoria especializada sem custo.',
  'Encontre o plano de saúde perfeito. Atendimento personalizado, transparência total e melhores condições.',
  'Soluções em saúde para todas as idades. Planos individuais, familiares e empresariais com cobertura nacional.',
  'Consultoria em planos de saúde. Mais de 10 anos conectando pessoas aos melhores serviços de saúde.',
  'Planos de saúde sob medida para suas necessidades. Compare operadoras e economize.',
  'Sua saúde merece o melhor. Planos com rede credenciada premium e atendimento 24h.',
  'Planos de saúde com cobertura completa. Sem burocracia, com transparência e respeito.',
  'Consultoria gratuita em planos de saúde. Encontre a melhor opção com nossa ajuda especializada.'
];

const metaKeywordsOptions = [
  'plano de saúde, planos de saúde, saúde, convênio médico, seguro saúde, plano familiar',
  'plano de saúde individual, plano empresarial, cobertura médica, rede credenciada',
  'plano de saúde barato, melhor plano de saúde, comparar planos, cotação plano de saúde',
  'plano de saúde completo, cobertura nacional, atendimento 24h, emergência médica',
  'contratar plano de saúde, consultoria planos de saúde, operadora de saúde',
  'plano de saúde ANS, plano aprovado ANS, portabilidade carência',
  'plano de saúde sem carência, cobertura hospitalar, cobertura ambulatorial',
  'plano de saúde para idosos, plano materno infantil, plano odontológico',
  'telemedicina, consulta online, médico online, atendimento remoto',
  'plano de saúde empresarial, benefício corporativo, plano para empresa',
  'melhor preço plano de saúde, desconto plano de saúde, promoção plano de saúde',
  'rede credenciada ampla, hospitais conveniados, clínicas credenciadas',
  'cobertura internacional, reembolso médico, segunda opinião médica',
  'programa de prevenção, checkup anual, medicina preventiva',
  'plano de saúde completo, cobertura total, sem limite de consultas'
];

export function generateContentVariation(): ContentVariation {
  const heroTitle = heroTitles[Math.floor(Math.random() * heroTitles.length)];
  const heroSubtitle = heroSubtitles[Math.floor(Math.random() * heroSubtitles.length)];
  const ctaButton = ctaButtons[Math.floor(Math.random() * ctaButtons.length)];
  const sectionTitle = sectionTitles[Math.floor(Math.random() * sectionTitles.length)];
  const aboutTitle = aboutTitles[Math.floor(Math.random() * aboutTitles.length)];
  const metaDescription = metaDescriptions[Math.floor(Math.random() * metaDescriptions.length)];
  const metaKeywords = metaKeywordsOptions[Math.floor(Math.random() * metaKeywordsOptions.length)];
  
  // Selecionar 3-4 serviços aleatórios
  const shuffledServices = [...servicesPool].sort(() => Math.random() - 0.5);
  const numServices = 3 + Math.floor(Math.random() * 2);
  const services = shuffledServices.slice(0, numServices);
  
  // Selecionar 5-8 features aleatórias
  const shuffledFeatures = [...featuresPool].sort(() => Math.random() - 0.5);
  const numFeatures = 5 + Math.floor(Math.random() * 4);
  const features = shuffledFeatures.slice(0, numFeatures);
  
  return {
    heroTitle,
    heroSubtitle,
    ctaButton,
    sectionTitle,
    aboutTitle,
    metaDescription,
    metaKeywords,
    services,
    features
  };
}

export function generateUniqueClassNames() {
  const randomId = Math.random().toString(36).substring(2, 8);
  return {
    container: `container-${randomId}`,
    hero: `hero-${randomId}`,
    section: `section-${randomId}`,
    card: `card-${randomId}`,
    btn: `btn-${randomId}`,
    footer: `footer-${randomId}`,
    about: `about-${randomId}`,
    services: `services-${randomId}`
  };
}

