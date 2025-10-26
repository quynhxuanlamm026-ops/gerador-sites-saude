import { CNPJData } from './cnpjScraper';

export function generatePrivacyPolicy(data: CNPJData, theme: { primaryColor: string, fontFamily: string }): string {
  const currentDate = new Date().toLocaleDateString('pt-BR');
  
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Política de Privacidade - ${data.nomeFantasia}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: ${theme.fontFamily};
            line-height: 1.8;
            color: #333;
            background-color: #f8f9fa;
            padding: 20px;
        }
        
        .container {
            max-width: 900px;
            margin: 0 auto;
            background-color: white;
            padding: 40px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        h1 {
            color: ${theme.primaryColor};
            margin-bottom: 10px;
            font-size: 2rem;
        }
        
        h2 {
            color: ${theme.primaryColor};
            margin-top: 30px;
            margin-bottom: 15px;
            font-size: 1.5rem;
        }
        
        p {
            margin-bottom: 15px;
            text-align: justify;
        }
        
        .date {
            color: #666;
            font-size: 0.9rem;
            margin-bottom: 30px;
        }
        
        .back-link {
            display: inline-block;
            margin-top: 30px;
            color: ${theme.primaryColor};
            text-decoration: none;
            font-weight: bold;
        }
        
        .back-link:hover {
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Política de Privacidade</h1>
        <p class="date">Última atualização: ${currentDate}</p>
        
        <p>A ${data.razaoSocial}, inscrita no CNPJ sob o nº ${data.cnpj}, com sede em ${data.endereco}, está comprometida em proteger a privacidade e os dados pessoais de seus usuários e clientes.</p>
        
        <h2>1. Informações que Coletamos</h2>
        <p>Coletamos informações que você nos fornece diretamente ao utilizar nossos serviços, incluindo nome, e-mail, telefone, CPF, endereço e informações de saúde necessárias para a contratação e gestão de planos de saúde. Também podemos coletar informações automaticamente sobre o uso de nosso site, como endereço IP, tipo de navegador e páginas visitadas.</p>
        
        <h2>2. Como Usamos suas Informações</h2>
        <p>Utilizamos suas informações pessoais para processar solicitações de cotação e contratação de planos de saúde, fornecer atendimento ao cliente, enviar comunicações sobre nossos serviços, cumprir obrigações legais e regulatórias, e melhorar nossos serviços. Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros para fins de marketing sem seu consentimento explícito.</p>
        
        <h2>3. Compartilhamento de Informações</h2>
        <p>Podemos compartilhar suas informações com operadoras de planos de saúde parceiras para processar sua contratação, prestadores de serviços que nos auxiliam em nossas operações (como processamento de pagamentos e hospedagem de dados), e autoridades governamentais quando exigido por lei. Todos os terceiros com quem compartilhamos informações são obrigados a manter a confidencialidade e segurança de seus dados.</p>
        
        <h2>4. Segurança dos Dados</h2>
        <p>Implementamos medidas de segurança técnicas e organizacionais apropriadas para proteger suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição. Isso inclui criptografia de dados sensíveis, controles de acesso rigorosos e monitoramento contínuo de nossos sistemas.</p>
        
        <h2>5. Seus Direitos</h2>
        <p>De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem o direito de acessar, corrigir, excluir ou limitar o uso de suas informações pessoais. Você também pode solicitar a portabilidade de seus dados ou revogar seu consentimento a qualquer momento. Para exercer esses direitos, entre em contato conosco através dos canais indicados abaixo.</p>
        
        <h2>6. Cookies e Tecnologias Similares</h2>
        <p>Nosso site utiliza cookies e tecnologias similares para melhorar sua experiência de navegação, analisar o tráfego do site e personalizar conteúdo. Você pode configurar seu navegador para recusar cookies, mas isso pode afetar a funcionalidade de nosso site.</p>
        
        <h2>7. Alterações nesta Política</h2>
        <p>Podemos atualizar esta Política de Privacidade periodicamente para refletir mudanças em nossas práticas ou na legislação aplicável. Recomendamos que você revise esta página regularmente para se manter informado sobre como protegemos suas informações.</p>
        
        <h2>8. Contato</h2>
        <p>Se você tiver dúvidas sobre esta Política de Privacidade ou sobre como tratamos seus dados pessoais, entre em contato conosco:</p>
        <p><strong>E-mail:</strong> ${data.email}<br>
        <strong>Telefone:</strong> ${data.telefone}<br>
        <strong>Endereço:</strong> ${data.endereco}</p>
        
        <a href="index.html" class="back-link">← Voltar para o site</a>
    </div>
</body>
</html>`;
}

export function generateTermsOfUse(data: CNPJData, theme: { primaryColor: string, fontFamily: string }): string {
  const currentDate = new Date().toLocaleDateString('pt-BR');
  
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Termos de Uso - ${data.nomeFantasia}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: ${theme.fontFamily};
            line-height: 1.8;
            color: #333;
            background-color: #f8f9fa;
            padding: 20px;
        }
        
        .container {
            max-width: 900px;
            margin: 0 auto;
            background-color: white;
            padding: 40px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        h1 {
            color: ${theme.primaryColor};
            margin-bottom: 10px;
            font-size: 2rem;
        }
        
        h2 {
            color: ${theme.primaryColor};
            margin-top: 30px;
            margin-bottom: 15px;
            font-size: 1.5rem;
        }
        
        p {
            margin-bottom: 15px;
            text-align: justify;
        }
        
        .date {
            color: #666;
            font-size: 0.9rem;
            margin-bottom: 30px;
        }
        
        .back-link {
            display: inline-block;
            margin-top: 30px;
            color: ${theme.primaryColor};
            text-decoration: none;
            font-weight: bold;
        }
        
        .back-link:hover {
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Termos de Uso</h1>
        <p class="date">Última atualização: ${currentDate}</p>
        
        <p>Bem-vindo ao site da ${data.razaoSocial}. Ao acessar e utilizar este site, você concorda em cumprir e estar vinculado aos seguintes termos e condições de uso.</p>
        
        <h2>1. Aceitação dos Termos</h2>
        <p>Ao acessar e usar este site, você aceita e concorda em ficar vinculado aos termos e condições deste acordo. Se você não concordar com qualquer parte destes termos, não deverá usar nosso site. O uso continuado do site após a publicação de alterações a estes termos significará que você aceita essas mudanças.</p>
        
        <h2>2. Uso do Site</h2>
        <p>Este site é fornecido para fins informativos sobre nossos serviços de intermediação de planos de saúde. Você concorda em usar o site apenas para fins legais e de maneira que não infrinja os direitos de terceiros ou restrinja ou iniba o uso e aproveitamento do site por qualquer outra pessoa. Você não deve usar o site para transmitir material ofensivo, difamatório ou ilegal.</p>
        
        <h2>3. Serviços Oferecidos</h2>
        <p>A ${data.razaoSocial} atua como intermediária na comercialização de planos de saúde de operadoras parceiras devidamente autorizadas pela Agência Nacional de Saúde Suplementar (ANS). As informações sobre planos, coberturas e valores são fornecidas pelas operadoras e podem estar sujeitas a alterações. A contratação efetiva do plano de saúde está sujeita à análise e aprovação da operadora escolhida.</p>
        
        <h2>4. Cadastro e Informações</h2>
        <p>Para utilizar determinados serviços do site, você pode precisar fornecer informações pessoais precisas e completas. Você é responsável por manter a confidencialidade de suas credenciais de acesso e por todas as atividades que ocorram sob sua conta. Você concorda em notificar-nos imediatamente sobre qualquer uso não autorizado de sua conta.</p>
        
        <h2>5. Propriedade Intelectual</h2>
        <p>Todo o conteúdo deste site, incluindo textos, gráficos, logos, imagens e software, é propriedade da ${data.razaoSocial} ou de seus fornecedores de conteúdo e está protegido por leis de direitos autorais e propriedade intelectual. Você não pode reproduzir, distribuir, modificar ou criar obras derivadas de qualquer conteúdo sem autorização prévia por escrito.</p>
        
        <h2>6. Links para Sites de Terceiros</h2>
        <p>Este site pode conter links para sites de terceiros que não são controlados pela ${data.razaoSocial}. Não nos responsabilizamos pelo conteúdo, políticas de privacidade ou práticas de sites de terceiros. Recomendamos que você leia os termos e políticas de qualquer site de terceiros que visitar.</p>
        
        <h2>7. Limitação de Responsabilidade</h2>
        <p>A ${data.razaoSocial} não se responsabiliza por quaisquer danos diretos, indiretos, incidentais, consequenciais ou punitivos decorrentes do uso ou incapacidade de usar este site ou os serviços oferecidos. Não garantimos que o site estará sempre disponível, livre de erros ou vírus. As informações fornecidas no site são de caráter geral e não substituem a análise detalhada dos contratos e condições específicas de cada plano de saúde.</p>
        
        <h2>8. Modificações dos Termos</h2>
        <p>Reservamo-nos o direito de modificar estes Termos de Uso a qualquer momento. As alterações entrarão em vigor imediatamente após sua publicação no site. É sua responsabilidade revisar periodicamente estes termos para estar ciente de quaisquer mudanças.</p>
        
        <h2>9. Lei Aplicável</h2>
        <p>Estes Termos de Uso são regidos e interpretados de acordo com as leis da República Federativa do Brasil. Qualquer disputa relacionada a estes termos será submetida à jurisdição exclusiva dos tribunais brasileiros.</p>
        
        <h2>10. Contato</h2>
        <p>Se você tiver dúvidas sobre estes Termos de Uso, entre em contato conosco:</p>
        <p><strong>E-mail:</strong> ${data.email}<br>
        <strong>Telefone:</strong> ${data.telefone}<br>
        <strong>Endereço:</strong> ${data.endereco}<br>
        <strong>CNPJ:</strong> ${data.cnpj}</p>
        
        <a href="index.html" class="back-link">← Voltar para o site</a>
    </div>
</body>
</html>`;
}

