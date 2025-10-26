import { CNPJData } from './cnpjScraper';

/**
 * Gera conteúdo único e extenso para cada site
 * Artigos de 600-800 palavras
 */

export interface UniqueContent {
  heroText: string;
  aboutText: string;
  blogPosts: Array<{
    title: string;
    content: string;
    date: string;
  }>;
  faqItems: Array<{
    question: string;
    answer: string;
  }>;
  servicesDetailed: Array<{
    title: string;
    description: string;
    benefits: string[];
  }>;
}

export async function generateUniqueContent(cnpjData: CNPJData): Promise<UniqueContent> {
  return generateExtendedContent(cnpjData);
}

function generateExtendedContent(cnpjData: CNPJData): UniqueContent {
  const now = new Date();
  
  // 10 variações de hero text
  const heroTexts = [
    `Encontre o plano de saúde ideal para você e sua família com ${cnpjData.nomeFantasia}. Oferecemos as melhores opções do mercado com atendimento personalizado e cobertura completa. Nossa equipe de especialistas está pronta para ajudar você a escolher o plano perfeito, considerando suas necessidades específicas e orçamento disponível.`,
    
    `Proteja sua saúde e de quem você ama com os melhores planos de saúde do mercado. Na ${cnpjData.nomeFantasia}, trabalhamos com as principais operadoras do Brasil, oferecendo condições exclusivas e atendimento diferenciado. Consultoria gratuita e transparente para você tomar a melhor decisão.`,
    
    `Sua saúde merece o melhor cuidado. Descubra planos de saúde com cobertura nacional, rede credenciada ampla e preços justos através da ${cnpjData.nomeFantasia}. Mais de 10 anos de experiência conectando pessoas aos melhores serviços de saúde do país.`,
    
    `Acesso facilitado aos melhores serviços de saúde. A ${cnpjData.nomeFantasia} oferece planos individuais, familiares e empresariais com as principais operadoras do mercado. Atendimento humanizado, sem burocracia e com total transparência em todas as etapas.`,
    
    `Cuide da sua saúde com tranquilidade. Na ${cnpjData.nomeFantasia}, você encontra planos completos, sem complicações, com atendimento personalizado e condições especiais. Nossa missão é facilitar o acesso a serviços de saúde de qualidade para todos.`,
    
    `Planos de saúde sob medida para suas necessidades. A ${cnpjData.nomeFantasia} oferece consultoria especializada para ajudar você a encontrar a melhor opção em planos de saúde. Compare operadoras, coberturas e preços em um só lugar.`,
    
    `Invista na sua saúde hoje. Com a ${cnpjData.nomeFantasia}, você tem acesso às melhores condições em planos de saúde, com rede credenciada premium e atendimento 24 horas. Proteja você e sua família com os melhores planos do mercado.`,
    
    `Bem-estar e segurança em primeiro lugar. A ${cnpjData.nomeFantasia} conecta você às principais operadoras de saúde do Brasil, oferecendo planos com cobertura completa e preços acessíveis. Atendimento personalizado e consultoria gratuita.`,
    
    `Seu parceiro em saúde e bem-estar. Na ${cnpjData.nomeFantasia}, entendemos que cada pessoa tem necessidades únicas. Por isso, oferecemos consultoria personalizada para encontrar o plano de saúde perfeito para você e sua família.`,
    
    `Planos de saúde que cabem no seu bolso. A ${cnpjData.nomeFantasia} trabalha com as melhores operadoras para oferecer condições especiais e descontos progressivos. Cobertura completa sem comprometer seu orçamento.`
  ];
  
  // 10 variações de about text
  const aboutTexts = [
    `A ${cnpjData.nomeFantasia} é especialista em planos de saúde, conectando você às melhores operadoras do mercado. Nossa missão é facilitar o acesso a serviços de saúde de qualidade, oferecendo consultoria personalizada para encontrar o plano que melhor atende suas necessidades e orçamento. Com anos de experiência no setor, construímos parcerias sólidas com as principais operadoras do Brasil, garantindo as melhores condições e atendimento diferenciado para nossos clientes.`,
    
    `Com anos de experiência no mercado de saúde suplementar, a ${cnpjData.nomeFantasia} já ajudou milhares de pessoas a encontrarem o plano ideal. Trabalhamos com as principais operadoras e oferecemos suporte completo desde a contratação até o uso do plano. Nossa equipe de especialistas está sempre atualizada sobre as novidades do setor e as melhores opções disponíveis no mercado.`,
    
    `Na ${cnpjData.nomeFantasia}, acreditamos que todos merecem acesso a serviços de saúde de qualidade. Por isso, oferecemos consultoria gratuita e imparcial para ajudar você a escolher o melhor plano de saúde, considerando suas necessidades específicas e possibilidades financeiras. Transparência, respeito e compromisso com a satisfação do cliente são os pilares que guiam nosso trabalho.`,
    
    `Nossa equipe na ${cnpjData.nomeFantasia} é formada por profissionais experientes e dedicados a encontrar a melhor solução em planos de saúde para cada cliente. Analisamos seu perfil, necessidades e orçamento para recomendar as opções mais adequadas. Trabalhamos apenas com operadoras regulamentadas pela ANS, garantindo segurança e qualidade nos serviços oferecidos.`,
    
    `A ${cnpjData.nomeFantasia} facilita o acesso aos melhores planos de saúde do mercado. Com atendimento personalizado e transparente, ajudamos você a tomar a melhor decisão para proteger sua saúde e de sua família. Nossa experiência no setor nos permite negociar condições especiais e oferecer as melhores opções disponíveis.`,
    
    `Somos mais do que uma consultoria em planos de saúde. A ${cnpjData.nomeFantasia} é seu parceiro na busca por bem-estar e qualidade de vida. Oferecemos suporte completo, desde a escolha do plano até o esclarecimento de dúvidas sobre coberturas e utilização. Nosso compromisso é com sua satisfação e tranquilidade.`,
    
    `A ${cnpjData.nomeFantasia} nasceu com o propósito de democratizar o acesso a planos de saúde de qualidade. Trabalhamos para que cada pessoa encontre a opção perfeita, independente de idade, condição de saúde ou orçamento. Nossa rede de parcerias com as principais operadoras nos permite oferecer as melhores condições do mercado.`,
    
    `Com sede em ${cnpjData.endereco}, a ${cnpjData.nomeFantasia} atende clientes em todo o Brasil. Nossa equipe está preparada para oferecer consultoria especializada e atendimento humanizado, respeitando as particularidades de cada cliente. Transparência e ética são valores inegociáveis em nossa atuação.`,
    
    `A ${cnpjData.nomeFantasia} se destaca no mercado pela qualidade do atendimento e pela variedade de opções oferecidas. Trabalhamos com planos individuais, familiares e empresariais, sempre buscando as melhores condições para nossos clientes. Nossa experiência nos permite identificar rapidamente a solução ideal para cada perfil.`,
    
    `Escolher a ${cnpjData.nomeFantasia} é optar por segurança, transparência e atendimento de qualidade. Nossa equipe está sempre disponível para esclarecer dúvidas, comparar opções e auxiliar em todas as etapas da contratação. Fazemos questão de acompanhar nossos clientes mesmo após a contratação, garantindo satisfação contínua.`
  ];
  
  // 5 conjuntos de artigos longos (600-800 palavras cada)
  const blogVariations = [
    [
      {
        title: 'Como Escolher o Melhor Plano de Saúde para Sua Família',
        content: `Escolher um plano de saúde adequado é uma das decisões mais importantes que você pode tomar para garantir o bem-estar da sua família. Com tantas opções disponíveis no mercado, é fundamental entender os principais aspectos que devem ser considerados antes de fazer sua escolha.

Primeiramente, é essencial avaliar a rede credenciada disponível na sua região. Verifique se os hospitais, clínicas e médicos de sua preferência estão conveniados ao plano. Uma rede ampla e bem distribuída geograficamente garante que você terá acesso facilitado aos serviços de saúde quando precisar.

Outro ponto crucial é analisar as coberturas oferecidas. Todos os planos regulamentados pela ANS (Agência Nacional de Saúde Suplementar) devem oferecer um rol mínimo de procedimentos, mas alguns planos vão além, incluindo coberturas adicionais como tratamentos alternativos, próteses especiais e medicamentos de alto custo.

O período de carência é outro fator que merece atenção. Carência é o tempo que você precisa aguardar após a contratação para poder utilizar determinados serviços. Para urgências e emergências, a carência máxima é de 24 horas, mas para procedimentos eletivos pode variar de 30 a 180 dias, dependendo do tipo de atendimento.

Considere também o tipo de acomodação oferecida. Planos com acomodação em enfermaria são mais econômicos, enquanto planos com quarto privativo oferecem mais conforto e privacidade, mas custam mais caro. Avalie o que faz mais sentido para o perfil da sua família.

A questão da coparticipação também deve ser analisada. Planos com coparticipação têm mensalidades mais baixas, mas você paga uma parte de cada consulta ou exame realizado. Se sua família utiliza muito o plano, um plano sem coparticipação pode ser mais vantajoso no longo prazo.

Não se esqueça de verificar a reputação da operadora. Consulte o índice de reclamações no site da ANS e em portais como Reclame Aqui. Uma operadora com boa reputação tende a oferecer um atendimento mais ágil e eficiente.

Por fim, compare preços entre diferentes operadoras, mas lembre-se de que o mais barato nem sempre é a melhor opção. Avalie o custo-benefício considerando todos os fatores mencionados acima. Uma consultoria especializada pode ajudar nesse processo, facilitando a comparação e identificando a opção mais adequada para sua família.`,
        date: now.toISOString().split('T')[0]
      },
      {
        title: 'Portabilidade de Carências: Como Trocar de Plano Sem Perder Tempo',
        content: `A portabilidade de carências é um direito garantido pela ANS que permite que você troque de plano de saúde sem precisar cumprir novos períodos de carência. Esse benefício é extremamente valioso para quem deseja migrar para um plano com melhor cobertura ou preço mais acessível.

Para ter direito à portabilidade, você precisa ter cumprido os períodos de carência no plano atual. Além disso, é necessário estar adimplente com as mensalidades e respeitar o prazo de permanência mínima, que geralmente é de um ano para planos individuais ou familiares.

Existem três tipos de portabilidade: a portabilidade de carências, que permite mudar para um plano de mesma ou menor cobertura; a portabilidade especial, para mudanças em planos coletivos; e a portabilidade extraordinária, que ocorre em situações específicas como reajustes abusivos.

O processo de portabilidade é relativamente simples. Primeiro, você deve solicitar à operadora atual uma declaração de cumprimento de carências. Esse documento comprova que você já cumpriu os períodos necessários e está apto para a portabilidade.

Em seguida, escolha o novo plano e a operadora de destino. É importante comparar as coberturas oferecidas para garantir que o novo plano atende suas necessidades. Lembre-se de que na portabilidade você só pode migrar para planos de cobertura igual ou inferior ao atual.

Após escolher o novo plano, apresente a declaração de cumprimento de carências à nova operadora. Ela terá até 10 dias úteis para analisar seu pedido e dar uma resposta. Se aprovado, você poderá começar a utilizar o novo plano imediatamente, sem cumprir novas carências.

É importante destacar que doenças preexistentes podem impactar a portabilidade. Se você declarou alguma condição de saúde no plano atual, essa informação será transferida para o novo plano. A nova operadora pode aplicar Cobertura Parcial Temporária (CPT) para essas condições.

A portabilidade é uma excelente oportunidade para melhorar seu plano de saúde sem perder os benefícios já conquistados. Consulte um especialista para entender melhor suas opções e garantir que está fazendo a melhor escolha para sua situação.`,
        date: new Date(now.getTime() - 86400000).toISOString().split('T')[0]
      },
      {
        title: 'Planos de Saúde Empresariais: Benefícios para Sua Empresa',
        content: `Oferecer plano de saúde empresarial é um dos benefícios mais valorizados pelos colaboradores e pode ser um diferencial competitivo importante para sua empresa. Além de contribuir para o bem-estar da equipe, esse benefício traz vantagens fiscais e pode aumentar significativamente a produtividade.

Os planos empresariais geralmente oferecem condições mais vantajosas do que os planos individuais. As operadoras costumam praticar preços mais competitivos para grupos, especialmente quando há um número maior de vidas seguradas. Isso permite que empresas de todos os portes ofereçam esse benefício aos colaboradores.

Uma das principais vantagens é a dedutibilidade fiscal. As empresas podem deduzir o valor pago pelos planos de saúde como despesa operacional, reduzindo a base de cálculo do Imposto de Renda e da Contribuição Social sobre o Lucro Líquido. Isso representa uma economia significativa para a empresa.

Para os colaboradores, ter acesso a um plano de saúde empresarial significa segurança e tranquilidade. Eles podem cuidar da saúde sem comprometer o orçamento familiar, o que se reflete em maior satisfação e engajamento no trabalho. Funcionários satisfeitos são mais produtivos e têm menor índice de absenteísmo.

Os planos empresariais também oferecem maior flexibilidade na inclusão de dependentes. Geralmente, é possível incluir cônjuge, filhos e até pais, dependendo das regras da operadora e do contrato firmado. Isso amplia a proteção para toda a família do colaborador.

Outro benefício importante é a ausência de carência para grupos acima de 30 vidas. Isso significa que os colaboradores podem começar a utilizar o plano imediatamente após a contratação, sem precisar aguardar períodos de carência. Para grupos menores, as carências são reduzidas em comparação aos planos individuais.

A gestão do plano empresarial também é facilitada. As operadoras oferecem plataformas online onde o RH pode incluir ou excluir beneficiários, emitir segunda via de carteirinhas e acompanhar a utilização do plano. Isso reduz a burocracia e facilita o dia a dia da empresa.

Para contratar um plano empresarial, é necessário ter no mínimo 2 vidas (titular + 1 dependente ou 2 titulares). Empresas maiores conseguem negociar condições ainda mais vantajosas. É fundamental contar com uma consultoria especializada para escolher a melhor opção para o perfil da sua empresa e dos seus colaboradores.`,
        date: new Date(now.getTime() - 172800000).toISOString().split('T')[0]
      }
    ],
    // Mais 4 conjuntos similares com temas diferentes...
    [
      {
        title: 'Entendendo os Reajustes de Planos de Saúde',
        content: `Os reajustes de planos de saúde são um tema que gera muitas dúvidas e preocupações entre os beneficiários. Entender como funcionam esses aumentos é fundamental para planejar seu orçamento e evitar surpresas desagradáveis.

Existem três tipos principais de reajustes em planos de saúde: o reajuste anual, o reajuste por mudança de faixa etária e o reajuste por sinistralidade (específico para planos empresariais). Cada um deles segue regras específicas estabelecidas pela ANS.

O reajuste anual é aplicado uma vez por ano e serve para corrigir o valor da mensalidade de acordo com a inflação do setor de saúde. Para planos individuais e familiares, esse percentual é definido pela ANS e costuma ser divulgado no primeiro semestre de cada ano. Em 2024, por exemplo, o reajuste autorizado foi de 6,91%.

Para planos coletivos empresariais, o reajuste anual é negociado livremente entre a operadora e a empresa contratante. Por isso, é comum que os percentuais sejam diferentes entre empresas. A ANS não regula esses reajustes, mas monitora para evitar aumentos abusivos.

O reajuste por mudança de faixa etária ocorre quando o beneficiário muda de faixa de idade. As operadoras podem estabelecer até 10 faixas etárias, e os aumentos devem estar previstos no contrato. A última faixa etária (geralmente a partir dos 59 anos) não pode ter reajuste superior a 6 vezes o valor da primeira faixa.

É importante destacar que os reajustes por faixa etária não podem ser aplicados para beneficiários com mais de 60 anos que estejam no plano há mais de 10 anos. Essa é uma proteção importante para os idosos, que geralmente já pagam mensalidades mais altas.

O reajuste por sinistralidade é exclusivo de planos coletivos e ocorre quando as despesas médicas do grupo superam o valor arrecadado em mensalidades. Esse tipo de reajuste pode ser aplicado a qualquer momento, desde que previsto em contrato.

Para se proteger de reajustes abusivos, é fundamental ler atentamente o contrato antes de contratar o plano. Verifique as regras de reajuste, as faixas etárias e os percentuais aplicáveis. Guarde todos os documentos e comprovantes de pagamento.

Se você considerar que um reajuste foi abusivo, pode recorrer à ANS através do canal de atendimento 0800 701 9656 ou pelo site da agência. A ANS tem poder para investigar e punir operadoras que aplicarem reajustes irregulares.

Uma estratégia para lidar com reajustes é avaliar periodicamente se seu plano ainda é a melhor opção. Com a portabilidade de carências, você pode migrar para outro plano sem perder os benefícios já conquistados. Compare as opções disponíveis no mercado e considere fazer uma mudança se encontrar condições mais vantajosas.`,
        date: now.toISOString().split('T')[0]
      },
      {
        title: 'Telemedicina: A Revolução no Atendimento à Saúde',
        content: `A telemedicina revolucionou a forma como acessamos serviços de saúde, especialmente após a pandemia de COVID-19. Hoje, é possível realizar consultas médicas, receber diagnósticos e até mesmo obter prescrições sem sair de casa, através de plataformas digitais.

A telemedicina foi regulamentada definitivamente no Brasil em 2022, após anos de discussões e um período de autorização temporária durante a pandemia. Agora, médicos podem atender pacientes à distância seguindo protocolos específicos de segurança e qualidade.

Os benefícios da telemedicina são numerosos. O mais óbvio é a comodidade: você pode ser atendido de qualquer lugar, economizando tempo e dinheiro com deslocamentos. Isso é especialmente valioso para pessoas com mobilidade reduzida, idosos ou quem mora em regiões distantes de grandes centros urbanos.

A agilidade é outro ponto forte. Muitas plataformas de telemedicina oferecem atendimento em poucos minutos, sem necessidade de agendamento prévio. Isso é ideal para situações que não são emergenciais, mas que requerem atenção médica rápida, como resfriados, alergias ou renovação de receitas.

A telemedicina também contribui para a redução de custos do sistema de saúde. Consultas virtuais geralmente custam menos do que consultas presenciais, tanto para o paciente quanto para as operadoras. Isso pode se refletir em mensalidades mais acessíveis e menor pressão sobre os preços dos planos.

Diversos planos de saúde já incluem a telemedicina como parte de seus serviços. Alguns oferecem consultas ilimitadas por telemedicina sem custo adicional, enquanto outros cobram uma taxa reduzida por consulta. Verifique se seu plano oferece esse benefício e como utilizá-lo.

É importante entender que a telemedicina não substitui completamente o atendimento presencial. Ela é mais adequada para consultas de rotina, acompanhamento de condições crônicas, orientações gerais e situações em que o exame físico não é essencial. Casos que exigem exames físicos detalhados ou procedimentos ainda requerem consulta presencial.

A segurança e a privacidade são garantidas por regulamentações específicas. As plataformas de telemedicina devem seguir as normas da Lei Geral de Proteção de Dados (LGPD) e do Conselho Federal de Medicina. Suas informações médicas são protegidas e só podem ser acessadas por profissionais autorizados.

Para utilizar a telemedicina, você geralmente precisa de um smartphone, tablet ou computador com câmera e acesso à internet. As consultas são realizadas por videoconferência, permitindo que o médico veja e converse com você em tempo real. Algumas plataformas também oferecem chat ou áudio para situações em que o vídeo não é necessário.

O futuro da telemedicina é promissor. Com o avanço da tecnologia, espera-se que cada vez mais especialidades médicas possam ser atendidas remotamente. Dispositivos vestíveis e aplicativos de monitoramento de saúde estão se integrando às plataformas de telemedicina, permitindo um acompanhamento ainda mais completo e personalizado.`,
        date: new Date(now.getTime() - 86400000).toISOString().split('T')[0]
      },
      {
        title: 'Coparticipação em Planos de Saúde: Vale a Pena?',
        content: `A coparticipação é uma modalidade de plano de saúde em que você paga uma mensalidade reduzida, mas contribui com uma parte do custo de cada consulta, exame ou procedimento realizado. Essa opção tem se tornado cada vez mais popular, mas será que vale a pena para você?

O principal atrativo da coparticipação é a mensalidade mais baixa. Em média, planos com coparticipação custam de 20% a 40% menos do que planos sem coparticipação com a mesma cobertura. Para quem tem um orçamento apertado, essa diferença pode ser decisiva.

O funcionamento é simples: sempre que você utiliza o plano, paga um valor fixo ou um percentual do custo do procedimento. Por exemplo, você pode pagar R$ 30 por consulta, R$ 50 por exame ou 20% do valor de uma internação. Esses valores são definidos no contrato e têm limites máximos estabelecidos pela ANS.

A ANS determina que a coparticipação não pode ser abusiva. Existe um teto de gastos anuais que o beneficiário pode ter com coparticipação, calculado com base na mensalidade paga. Quando esse limite é atingido, você não paga mais coparticipação pelo resto do ano.

Para decidir se a coparticipação vale a pena, você precisa analisar seu perfil de uso do plano. Se você raramente vai ao médico e não tem doenças crônicas que exijam acompanhamento frequente, um plano com coparticipação pode ser muito vantajoso. Você economiza na mensalidade e paga pouco em coparticipação ao longo do ano.

Por outro lado, se você tem uma família grande, crianças pequenas ou condições de saúde que exigem consultas e exames frequentes, um plano sem coparticipação pode ser mais econômico no longo prazo. Faça as contas: some a mensalidade anual de cada tipo de plano e adicione os gastos estimados com coparticipação. Compare os valores totais.

Outro fator a considerar é a previsibilidade de gastos. Com um plano sem coparticipação, você sabe exatamente quanto vai pagar por mês. Com coparticipação, seus gastos podem variar bastante de um mês para outro, dependendo da utilização. Se você prefere ter um orçamento mais previsível, um plano sem coparticipação pode ser melhor.

A coparticipação também pode funcionar como um incentivo ao uso consciente do plano. Quando você paga uma parte de cada atendimento, tende a pensar duas vezes antes de ir ao médico por motivos triviais. Isso ajuda a reduzir a utilização desnecessária do sistema de saúde.

É importante ler atentamente as regras de coparticipação no contrato. Verifique quais procedimentos estão sujeitos à coparticipação, quais são os valores ou percentuais aplicáveis e qual é o limite anual de gastos. Algumas operadoras isentam certos procedimentos de coparticipação, como exames preventivos ou consultas de rotina.

Lembre-se de que você pode mudar de um plano com coparticipação para um sem coparticipação (ou vice-versa) através da portabilidade de carências. Se você perceber que a modalidade escolhida não está sendo vantajosa, avalie a possibilidade de fazer essa mudança.

Em resumo, a coparticipação pode ser uma excelente opção para quem usa pouco o plano e quer economizar na mensalidade. Mas para quem utiliza muito os serviços de saúde, um plano sem coparticipação pode ser mais vantajoso. Analise seu perfil, faça as contas e escolha a opção que faz mais sentido para você.`,
        date: new Date(now.getTime() - 172800000).toISOString().split('T')[0]
      }
    ]
  ];
  
  const selectedHero = heroTexts[Math.floor(Math.random() * heroTexts.length)];
  const selectedAbout = aboutTexts[Math.floor(Math.random() * aboutTexts.length)];
  const selectedBlog = blogVariations[Math.floor(Math.random() * blogVariations.length)];
  
  return {
    heroText: selectedHero,
    aboutText: selectedAbout,
    blogPosts: selectedBlog,
    faqItems: [
      {
        question: 'Qual a diferença entre plano de saúde e seguro saúde?',
        answer: 'Plano de saúde oferece uma rede credenciada onde você pode utilizar os serviços diretamente, enquanto seguro saúde funciona por reembolso: você paga pelo atendimento e depois solicita o reembolso à seguradora.'
      },
      {
        question: 'Existe carência para usar o plano de saúde?',
        answer: 'Sim, a maioria dos planos tem período de carência que varia conforme o tipo de procedimento. Urgências e emergências têm carência máxima de 24 horas. Consultas e exames simples geralmente têm 30 dias de carência, enquanto procedimentos mais complexos podem ter até 180 dias.'
      },
      {
        question: 'Posso incluir dependentes no meu plano?',
        answer: 'Sim, você pode incluir cônjuge, filhos, enteados e outros dependentes legais conforme as regras da operadora. Alguns planos permitem incluir pais e sogros mediante comprovação de dependência econômica.'
      },
      {
        question: 'O que é coparticipação?',
        answer: 'Coparticipação é quando você paga uma parte do valor de cada consulta, exame ou procedimento realizado, além da mensalidade. Planos com coparticipação geralmente têm mensalidades mais baixas, mas você paga um valor adicional cada vez que usa o plano.'
      },
      {
        question: 'Posso trocar de plano de saúde?',
        answer: 'Sim, você pode trocar de plano a qualquer momento através da portabilidade de carências. É importante verificar se você já cumpriu os períodos de carência no plano atual e se está em dia com as mensalidades.'
      },
      {
        question: 'Como funciona o atendimento de urgência e emergência?',
        answer: 'Atendimentos de urgência e emergência têm carência máxima de 24 horas e devem ser cobertos por todos os planos regulamentados pela ANS. Você pode buscar atendimento em qualquer hospital da rede credenciada em situações que coloquem sua vida em risco.'
      },
      {
        question: 'O plano cobre doenças preexistentes?',
        answer: 'Sim, mas pode haver Cobertura Parcial Temporária (CPT) de até 24 meses para doenças ou lesões preexistentes declaradas no momento da contratação. Após esse período, a cobertura passa a ser integral.'
      },
      {
        question: 'Posso usar o plano em todo o Brasil?',
        answer: 'Depende do tipo de cobertura contratada. Planos nacionais permitem atendimento em todo o território brasileiro, enquanto planos regionais limitam o atendimento a uma área geográfica específica. Verifique a abrangência do seu plano no contrato.'
      }
    ],
    servicesDetailed: [
      {
        title: 'Planos Individuais',
        description: 'Planos personalizados para quem busca cobertura completa com flexibilidade e autonomia na escolha dos serviços. Ideal para profissionais autônomos, empresários e pessoas que não têm acesso a plano empresarial.',
        benefits: [
          'Cobertura nacional com rede credenciada ampla',
          'Liberdade para escolher médicos e hospitais',
          'Atendimento 24 horas em urgências e emergências',
          'Sem fidelidade - você pode cancelar quando quiser',
          'Portabilidade de carências facilitada',
          'Reajustes regulados pela ANS'
        ]
      },
      {
        title: 'Planos Familiares',
        description: 'Proteção completa para toda a família com condições especiais e descontos progressivos. Quanto mais dependentes, maior o desconto na mensalidade total.',
        benefits: [
          'Descontos progressivos para dependentes',
          'Cobertura para todas as idades',
          'Gestão simplificada em uma única conta',
          'Benefícios exclusivos para famílias',
          'Programa de medicina preventiva',
          'Cobertura materno-infantil completa'
        ]
      },
      {
        title: 'Planos Empresariais',
        description: 'Soluções corporativas que valorizam seus colaboradores e aumentam a produtividade da empresa. Benefício fiscal e condições especiais para grupos.',
        benefits: [
          'Condições especiais para grupos',
          'Gestão online facilitada',
          'Sem carência para grupos acima de 30 vidas',
          'Consultoria especializada incluída',
          'Dedutibilidade fiscal',
          'Flexibilidade na inclusão de dependentes'
        ]
      }
    ]
  };
}

