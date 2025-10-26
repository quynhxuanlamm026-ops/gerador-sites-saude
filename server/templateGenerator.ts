import { CNPJData } from './cnpjScraper';
import { RandomizedTheme } from './randomizer';
import { ContentVariation, generateUniqueClassNames } from './contentVariations';
import { UniqueContent } from './aiContentGenerator';
import { generateFooter } from './footerHelper';
import { formatPhoneBR } from './phoneHelper';

// Helper para gerar chat WhatsApp flutuante
function generateWhatsAppChat(whatsapp?: string): string {
  if (!whatsapp) return '';
  const whatsappLink = `https://wa.me/55${whatsapp.replace(/\D/g, '')}?text=Olá! Gostaria de conversar com um atendente.`;
  return `
    <div id="chatButton" style="position: fixed; bottom: 30px; right: 30px; z-index: 9999;">
        <a href="${whatsappLink}" target="_blank" style="display: flex; align-items: center; justify-content: center; width: 60px; height: 60px; background: #25D366; border-radius: 50%; box-shadow: 0 4px 12px rgba(0,0,0,0.15); text-decoration: none; transition: 0.3s;">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
        </a>
    </div>
    <style>
        #chatButton a:hover { transform: scale(1.1); box-shadow: 0 6px 20px rgba(0,0,0,0.2); }
    </style>`;
}

/**
 * Gera HTML com estrutura completamente única
 */
export function generateUniqueHTML(
  cnpjData: CNPJData,
  theme: RandomizedTheme,
  content: ContentVariation,
  uniqueContent: UniqueContent,
  whatsapp?: string
): string {
  const classes = generateUniqueClassNames();
  const layoutVariation = Math.floor(Math.random() * 7); // 7 layouts diferentes
  
  // Escolher layout
  switch (layoutVariation) {
    case 0:
      return generateLayout1(cnpjData, theme, content, uniqueContent, classes, whatsapp);
    case 1:
      return generateLayout2(cnpjData, theme, content, uniqueContent, classes, whatsapp);
    case 2:
      return generateLayout3(cnpjData, theme, content, uniqueContent, classes, whatsapp);
    case 3:
      return generateLayout4(cnpjData, theme, content, uniqueContent, classes, whatsapp);
    case 4:
      return generateLayout5(cnpjData, theme, content, uniqueContent, classes, whatsapp);
    case 5:
      return generateLayout6(cnpjData, theme, content, uniqueContent, classes, whatsapp);
    case 6:
      return generateLayout7(cnpjData, theme, content, uniqueContent, classes, whatsapp);
    default:
      return generateLayout1(cnpjData, theme, content, uniqueContent, classes, whatsapp);
  }
}

// Layout 1: Hero no topo, serviços em grid, sobre com imagem
function generateLayout1(
  data: CNPJData,
  theme: RandomizedTheme,
  content: ContentVariation,
  uniqueContent: UniqueContent,
  classes: ReturnType<typeof generateUniqueClassNames>,
  whatsapp?: string
): string {
  const whatsappLink = whatsapp ? `https://wa.me/55${whatsapp.replace(/\D/g, '')}?text=Olá! Gostaria de saber mais sobre os planos de saúde.` : '#';
  
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${content.metaDescription}">
    <meta name="keywords" content="${content.metaKeywords}">
    <title>${data.nomeFantasia} - Planos de Saúde</title>
    ${theme.fontLink}
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: ${theme.fontFamily}; line-height: 1.6; color: #333; }
        .${classes.container} { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
        .${classes.hero} { background: linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor}); color: white; padding: 100px 0; text-align: center; }
        .${classes.hero} h1 { font-size: 3rem; margin-bottom: 20px; }
        .${classes.hero} p { font-size: 1.3rem; margin-bottom: 30px; line-height: 1.8; }
        .${classes.btn} { background: ${theme.accentColor}; color: white; padding: 15px 40px; border: none; border-radius: 50px; font-size: 1.1rem; cursor: pointer; text-decoration: none; display: inline-block; transition: 0.3s; }
        .${classes.btn}:hover { background: ${theme.buttonColor}; transform: translateY(-3px); }
        .${classes.services} { padding: 80px 0; background: #f8f9fa; }
        .${classes.services} h2 { text-align: center; font-size: 2.5rem; color: ${theme.primaryColor}; margin-bottom: 50px; }
        .services-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; }
        .${classes.card} { background: white; padding: 40px; border-radius: 15px; text-align: center; box-shadow: 0 5px 20px rgba(0,0,0,0.1); transition: 0.3s; }
        .${classes.card}:hover { transform: translateY(-10px); box-shadow: 0 10px 30px rgba(0,0,0,0.15); }
        .${classes.card} .icon { font-size: 3rem; margin-bottom: 20px; }
        .${classes.about} { padding: 80px 0; }
        .${classes.footer} { background: #2c3e50; color: white; padding: 50px 0 20px; }
        .${classes.footer} a { color: ${theme.accentColor}; text-decoration: none; }
        nav { background: white; padding: 15px 0; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
        nav a { color: ${theme.primaryColor}; text-decoration: none; margin: 0 15px; font-weight: 500; }
        
        /* Responsividade Mobile */
        @media (max-width: 768px) {
            .${classes.hero} { padding: 60px 20px; }
            .${classes.hero} h1 { font-size: 2rem; }
            .${classes.hero} p { font-size: 1rem; }
            .${classes.services} { padding: 50px 20px; }
            .${classes.services} h2 { font-size: 1.8rem; }
            .${classes.about} { padding: 50px 20px; }
            .${classes.card} { padding: 25px; }
            .${classes.btn} { padding: 12px 30px; font-size: 1rem; }
            .services-grid { grid-template-columns: 1fr; gap: 20px; }
            nav { text-align: center; padding: 10px; }
            nav a { display: block; margin: 10px 0; }
            .${classes.container} { padding: 0 15px; }
        }
        
        /* Tablet */
        @media (min-width: 769px) and (max-width: 1024px) {
            .${classes.hero} h1 { font-size: 2.5rem; }
            .${classes.hero} p { font-size: 1.1rem; }
            .services-grid { grid-template-columns: repeat(2, 1fr); }
        }
    </style>
</head>
<body>
    <nav>
        <div class="${classes.container}" style="display: flex; justify-content: center;">
            <a href="index.html">Início</a>
            <a href="sobre.html">Sobre</a>
            <a href="blog.html">Blog</a>
            <a href="contato.html">Contato</a>
        </div>
    </nav>

    <section class="${classes.hero}">
        <div class="${classes.container}">
            <h1>${content.heroTitle}</h1>
            <p>${uniqueContent.heroText}</p>
            <a href="${whatsappLink}" class="${classes.btn}">${content.ctaButton}</a>
        </div>
    </section>

    <section class="${classes.services}">
        <div class="${classes.container}">
            <h2>${content.sectionTitle}</h2>
            <div class="services-grid">
                ${content.services.map(service => `
                <div class="${classes.card}">
                    <div class="icon">${service.icon}</div>
                    <h3>${service.title}</h3>
                    <p>${service.description}</p>
                </div>
                `).join('')}
            </div>
        </div>
    </section>

    <section class="${classes.about}">
        <div class="${classes.container}">
            <h2 style="color: ${theme.primaryColor}; margin-bottom: 20px;">${content.aboutTitle}</h2>
            <p style="font-size: 1.1rem; margin-bottom: 30px; line-height: 1.8;">${uniqueContent.aboutText}</p>
            <div>
                ${content.features.map(feature => `<p style="margin: 10px 0;">✓ ${feature}</p>`).join('')}
            </div>
            <a href="${whatsappLink}" class="${classes.btn}" style="margin-top: 30px;">Fale Conosco</a>
        </div>
    </section>

    ${generateFooter(data, theme)}
    ${generateWhatsAppChat(whatsapp)}
</body>
</html>`;
}

// Layout 2: Hero com imagem de fundo, cards horizontais
function generateLayout2(
  data: CNPJData,
  theme: RandomizedTheme,
  content: ContentVariation,
  uniqueContent: UniqueContent,
  classes: ReturnType<typeof generateUniqueClassNames>,
  whatsapp?: string
): string {
  const whatsappLink = whatsapp ? `https://wa.me/55${whatsapp.replace(/\D/g, '')}?text=Olá! Tenho interesse nos planos de saúde.` : '#';
  
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${content.metaDescription}">
    <meta name="keywords" content="${content.metaKeywords}">
    <title>${data.nomeFantasia} - Saúde e Bem-estar</title>
    ${theme.fontLink}
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: ${theme.fontFamily}; color: #333; }
        header { background: ${theme.primaryColor}; color: white; padding: 20px 0; }
        header .${classes.container} { max-width: 1200px; margin: 0 auto; padding: 0 20px; display: flex; justify-content: space-between; align-items: center; }
        header h1 { font-size: 1.8rem; }
        header nav a { color: white; text-decoration: none; margin-left: 20px; }
        .${classes.hero} { background: linear-gradient(to right, ${theme.primaryColor}, ${theme.secondaryColor}); color: white; padding: 120px 20px; text-align: center; }
        .${classes.hero} h2 { font-size: 2.8rem; margin-bottom: 25px; }
        .${classes.hero} p { line-height: 1.8; font-size: 1.15rem; }
        .${classes.btn} { background: ${theme.accentColor}; color: white; padding: 18px 45px; border-radius: 30px; text-decoration: none; display: inline-block; font-weight: bold; transition: 0.3s; }
        .${classes.btn}:hover { background: ${theme.buttonColor}; }
        .content-section { max-width: 1200px; margin: 80px auto; padding: 0 20px; }
        .content-section h2 { color: ${theme.primaryColor}; font-size: 2.3rem; margin-bottom: 40px; text-align: center; }
        .${classes.card} { background: #fff; border-left: 5px solid ${theme.accentColor}; padding: 30px; margin-bottom: 25px; box-shadow: 0 3px 15px rgba(0,0,0,0.08); }
        .${classes.card} h3 { color: ${theme.primaryColor}; margin-bottom: 15px; }
        .${classes.footer} { background: #34495e; color: white; padding: 40px 20px; text-align: center; }
        .${classes.footer} a { color: ${theme.accentColor}; }
        
        @media (max-width: 768px) {
            header .${classes.container} { flex-direction: column; text-align: center; }
            header nav a { margin: 10px; display: block; }
            .${classes.hero} { padding: 60px 20px; }
            .${classes.hero} h2 { font-size: 2rem; }
            .${classes.hero} p { font-size: 1rem; }
            .content-section { margin: 50px auto; padding: 0 15px; }
            .content-section h2 { font-size: 1.8rem; }
            .${classes.card} { padding: 20px; }
            .${classes.btn} { padding: 12px 30px; font-size: 1rem; }
        }
        
        @media (min-width: 769px) and (max-width: 1024px) {
            .${classes.hero} h2 { font-size: 2.3rem; }
        }
    </style>
</head>
<body>
    <header>
        <div class="${classes.container}">
            <h1>${data.nomeFantasia}</h1>
            <nav>
                <a href="index.html">Início</a>
                <a href="sobre.html">Sobre</a>
                <a href="blog.html">Blog</a>
                <a href="contato.html">Contato</a>
            </nav>
        </div>
    </header>

    <div class="${classes.hero}">
        <h2>${content.heroTitle}</h2>
        <p style="font-size: 1.2rem; margin-bottom: 35px; max-width: 800px; margin-left: auto; margin-right: auto;">${uniqueContent.heroText}</p>
        <a href="${whatsappLink}" class="${classes.btn}">${content.ctaButton}</a>
    </div>

    <div class="content-section">
        <h2>${content.sectionTitle}</h2>
        ${content.services.map(service => `
        <div class="${classes.card}">
            <h3>${service.icon} ${service.title}</h3>
            <p>${service.description}</p>
        </div>
        `).join('')}
    </div>

    <div class="content-section" style="background: #f8f9fa; padding: 60px 20px; margin: 0;">
        <h2>${content.aboutTitle}</h2>
        <p style="text-align: center; font-size: 1.1rem; max-width: 800px; margin: 0 auto 30px; line-height: 1.8;">${uniqueContent.aboutText}</p>
        <div style="text-align: center;">
            <a href="${whatsappLink}" class="${classes.btn}">Entre em Contato</a>
        </div>
    </div>

    ${generateFooter(data, theme)}
    ${generateWhatsAppChat(whatsapp)}
</body>
</html>`;
}

// Layout 3: Design moderno com seções alternadas
function generateLayout3(
  data: CNPJData,
  theme: RandomizedTheme,
  content: ContentVariation,
  uniqueContent: UniqueContent,
  classes: ReturnType<typeof generateUniqueClassNames>,
  whatsapp?: string
): string {
  const whatsappLink = whatsapp ? `https://wa.me/55${whatsapp.replace(/\D/g, '')}?text=Olá! Quero conhecer os planos disponíveis.` : '#';
  
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${content.metaDescription}">
    <meta name="keywords" content="${content.metaKeywords}">
    <title>${data.nomeFantasia}</title>
    ${theme.fontLink}
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: ${theme.fontFamily}; }
        nav { background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); padding: 20px; position: sticky; top: 0; z-index: 100; }
        nav .${classes.container} { max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; }
        nav h1 { color: ${theme.primaryColor}; font-size: 1.5rem; }
        nav a { color: ${theme.primaryColor}; text-decoration: none; margin-left: 20px; }
        .${classes.hero} { background: ${theme.primaryColor}; color: white; padding: 80px 20px; }
        .${classes.hero} .${classes.container} { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 50px; align-items: center; }
        .${classes.hero} h2 { font-size: 2.5rem; margin-bottom: 20px; }
        .${classes.hero} p { line-height: 1.8; }
        .${classes.btn} { background: ${theme.accentColor}; color: white; padding: 15px 35px; border-radius: 8px; text-decoration: none; display: inline-block; font-weight: 600; }
        .section-alt { padding: 70px 20px; }
        .section-alt:nth-child(even) { background: #f5f7fa; }
        .${classes.container} { max-width: 1200px; margin: 0 auto; }
        .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 25px; margin-top: 40px; }
        .${classes.card} { background: white; padding: 35px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.06); }
        .${classes.card} h3 { color: ${theme.primaryColor}; margin: 15px 0; }
        .${classes.footer} { background: #1a1a2e; color: white; padding: 50px 20px; text-align: center; }
        .${classes.footer} a { color: ${theme.accentColor}; text-decoration: none; }
        
        @media (max-width: 768px) {
            nav .${classes.container} { flex-direction: column; text-align: center; }
            nav a { margin: 10px 0; display: block; }
            .${classes.hero} { padding: 50px 20px; }
            .${classes.hero} .${classes.container} { grid-template-columns: 1fr; gap: 30px; }
            .${classes.hero} h2 { font-size: 2rem; }
            .section-alt { padding: 50px 15px; }
            .grid-3 { grid-template-columns: 1fr; gap: 20px; }
            .${classes.card} { padding: 25px; }
            .${classes.btn} { padding: 12px 30px; font-size: 1rem; }
        }
        
        @media (min-width: 769px) and (max-width: 1024px) {
            .${classes.hero} .${classes.container} { gap: 30px; }
            .grid-3 { grid-template-columns: repeat(2, 1fr); }
        }
    </style>
</head>
<body>
    <nav>
        <div class="${classes.container}">
            <h1>${data.nomeFantasia}</h1>
            <div>
                <a href="index.html">Início</a>
                <a href="sobre.html">Sobre</a>
                <a href="blog.html">Blog</a>
                <a href="contato.html">Contato</a>
            </div>
        </div>
    </nav>

    <section class="${classes.hero}">
        <div class="${classes.container}">
            <div>
                <h2>${content.heroTitle}</h2>
                <p style="font-size: 1.15rem; margin-bottom: 30px;">${uniqueContent.heroText}</p>
                <a href="${whatsappLink}" class="${classes.btn}">${content.ctaButton}</a>
            </div>
            <div style="text-align: center; font-size: 8rem;">🏥</div>
        </div>
    </section>

    <section class="section-alt">
        <div class="${classes.container}">
            <h2 style="color: ${theme.primaryColor}; font-size: 2.2rem; text-align: center; margin-bottom: 20px;">${content.sectionTitle}</h2>
            <div class="grid-3">
                ${content.services.map(service => `
                <div class="${classes.card}">
                    <div style="font-size: 2.5rem;">${service.icon}</div>
                    <h3>${service.title}</h3>
                    <p>${service.description}</p>
                </div>
                `).join('')}
            </div>
        </div>
    </section>

    <section class="section-alt">
        <div class="${classes.container}">
            <h2 style="color: ${theme.primaryColor}; font-size: 2.2rem; margin-bottom: 20px;">${content.aboutTitle}</h2>
            <p style="font-size: 1.1rem; line-height: 1.8; margin-bottom: 30px;">${uniqueContent.aboutText}</p>
            <div style="margin-bottom: 30px;">
                ${content.features.map(f => `<p style="margin: 10px 0;"><span style="color: ${theme.accentColor}; font-weight: bold;">✓</span> ${f}</p>`).join('')}
            </div>
            <a href="${whatsappLink}" class="${classes.btn}">Solicitar Atendimento</a>
        </div>
    </section>

    ${generateFooter(data, theme)}
    ${generateWhatsAppChat(whatsapp)}
</body>
</html>`;
}




// Layout 4: Estilo moderno com cards grandes e imagens
function generateLayout4(
  data: CNPJData,
  theme: RandomizedTheme,
  content: ContentVariation,
  uniqueContent: UniqueContent,
  classes: ReturnType<typeof generateUniqueClassNames>,
  whatsapp?: string
): string {
  const whatsappLink = whatsapp ? `https://wa.me/55${whatsapp.replace(/\D/g, '')}?text=Olá! Gostaria de saber mais sobre os planos de saúde.` : '#';
  
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${content.metaDescription}">
    <meta name="keywords" content="${content.metaKeywords}">
    <title>${data.nomeFantasia} - Planos de Saúde</title>
    ${theme.fontLink}
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: ${theme.fontFamily}; line-height: 1.8; color: #333; }
        .${classes.hero} { background: linear-gradient(135deg, ${theme.primaryColor} 0%, ${theme.secondaryColor} 100%); color: white; padding: 120px 20px; text-align: center; }
        .${classes.hero} h1 { font-size: 3.5rem; margin-bottom: 25px; font-weight: 800; }
        .${classes.hero} p { font-size: 1.3rem; max-width: 700px; margin: 0 auto 40px; opacity: 0.95; }
        .${classes.container} { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
        .${classes.btn} { background: white; color: ${theme.primaryColor}; padding: 18px 45px; border-radius: 50px; text-decoration: none; display: inline-block; font-weight: bold; font-size: 1.1rem; transition: 0.3s; box-shadow: 0 4px 15px rgba(0,0,0,0.2); }
        .${classes.btn}:hover { transform: translateY(-3px); box-shadow: 0 6px 20px rgba(0,0,0,0.3); }
        .cards-section { padding: 100px 20px; background: #f8f9fa; }
        .cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 40px; max-width: 1200px; margin: 0 auto; }
        .big-card { background: white; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.1); transition: 0.3s; }
        .big-card:hover { transform: translateY(-10px); box-shadow: 0 15px 50px rgba(0,0,0,0.15); }
        .big-card .card-header { background: ${theme.primaryColor}; color: white; padding: 40px; text-align: center; font-size: 3rem; }
        .big-card .card-body { padding: 40px; }
        .big-card h3 { color: ${theme.primaryColor}; font-size: 1.8rem; margin-bottom: 20px; }
        .big-card p { color: #666; margin-bottom: 25px; line-height: 1.8; }
        .about-section { padding: 100px 20px; }
        .about-content { max-width: 900px; margin: 0 auto; text-align: center; }
        .about-content h2 { color: ${theme.primaryColor}; font-size: 2.8rem; margin-bottom: 30px; }
        .about-content p { font-size: 1.2rem; line-height: 2; margin-bottom: 40px; color: #555; }
        
        @media (max-width: 768px) {
            .${classes.hero} { padding: 60px 20px; }
            .${classes.hero} h1 { font-size: 2rem; }
            .${classes.hero} p { font-size: 1rem; }
            .cards-section { padding: 50px 15px; }
            .cards-grid { grid-template-columns: 1fr; gap: 25px; }
            .big-card .card-header { padding: 30px; font-size: 2rem; }
            .big-card .card-body { padding: 25px; }
            .big-card h3 { font-size: 1.5rem; }
            .about-section { padding: 50px 15px; }
            .about-content h2 { font-size: 2rem; }
            .about-content p { font-size: 1rem; }
            .${classes.btn} { padding: 12px 30px; font-size: 1rem; }
        }
        
        @media (min-width: 769px) and (max-width: 1024px) {
            .${classes.hero} h1 { font-size: 2.8rem; }
            .cards-grid { grid-template-columns: repeat(2, 1fr); }
        }
    </style>
</head>
<body>
    <div class="${classes.hero}">
        <h1>${content.heroTitle}</h1>
        <p>${content.heroSubtitle}</p>
        <a href="${whatsappLink}" class="${classes.btn}">${content.ctaButton}</a>
    </div>

    <div class="cards-section">
        <div class="cards-grid">
            ${content.services.map(service => `
            <div class="big-card">
                <div class="card-header">${service.icon}</div>
                <div class="card-body">
                    <h3>${service.title}</h3>
                    <p>${service.description}</p>
                    <a href="${whatsappLink}" class="${classes.btn}">Saiba Mais</a>
                </div>
            </div>
            `).join('')}
        </div>
    </div>

    <div class="about-section">
        <div class="about-content">
            <h2>${content.aboutTitle}</h2>
            <p>${uniqueContent.aboutText}</p>
            <a href="${whatsappLink}" class="${classes.btn}">Entre em Contato</a>
        </div>
    </div>

    ${generateFooter(data, theme)}
    ${generateWhatsAppChat(whatsapp)}
</body>
</html>`;
}

// Layout 5: Estilo minimalista com espaçamento amplo
function generateLayout5(
  data: CNPJData,
  theme: RandomizedTheme,
  content: ContentVariation,
  uniqueContent: UniqueContent,
  classes: ReturnType<typeof generateUniqueClassNames>,
  whatsapp?: string
): string {
  const whatsappLink = whatsapp ? `https://wa.me/55${whatsapp.replace(/\D/g, '')}?text=Olá! Gostaria de saber mais sobre os planos de saúde.` : '#';
  
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${content.metaDescription}">
    <meta name="keywords" content="${content.metaKeywords}">
    <title>${data.nomeFantasia} - Planos de Saúde</title>
    ${theme.fontLink}
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: ${theme.fontFamily}; line-height: 2; color: #2c3e50; background: white; }
        .${classes.hero} { min-height: 100vh; display: flex; align-items: center; justify-content: center; text-align: center; padding: 40px 20px; background: linear-gradient(to bottom, ${theme.primaryColor}15, white); }
        .hero-content { max-width: 800px; }
        .${classes.hero} h1 { font-size: 4rem; margin-bottom: 30px; color: ${theme.primaryColor}; font-weight: 300; letter-spacing: -2px; }
        .${classes.hero} p { font-size: 1.4rem; color: #555; margin-bottom: 50px; font-weight: 300; }
        .${classes.btn} { background: ${theme.primaryColor}; color: white; padding: 20px 50px; border-radius: 5px; text-decoration: none; display: inline-block; font-weight: 400; font-size: 1rem; letter-spacing: 2px; text-transform: uppercase; transition: 0.3s; }
        .${classes.btn}:hover { background: ${theme.secondaryColor}; }
        .services-minimal { padding: 150px 20px; }
        .service-item { max-width: 700px; margin: 0 auto 100px; text-align: center; }
        .service-item .icon { font-size: 4rem; margin-bottom: 30px; opacity: 0.8; }
        .service-item h3 { font-size: 2rem; color: ${theme.primaryColor}; margin-bottom: 20px; font-weight: 300; }
        .service-item p { font-size: 1.1rem; color: #666; line-height: 2; }
        .about-minimal { padding: 150px 20px; background: ${theme.primaryColor}10; }
        .about-minimal .content { max-width: 800px; margin: 0 auto; text-align: center; }
        .about-minimal h2 { font-size: 3rem; color: ${theme.primaryColor}; margin-bottom: 40px; font-weight: 300; }
        .about-minimal p { font-size: 1.2rem; color: #555; line-height: 2.2; margin-bottom: 50px; }
        
        @media (max-width: 768px) {
            .${classes.hero} { min-height: 70vh; padding: 40px 15px; }
            .${classes.hero} h1 { font-size: 2.5rem; letter-spacing: -1px; }
            .${classes.hero} p { font-size: 1rem; }
            .${classes.btn} { padding: 15px 35px; font-size: 0.9rem; }
            .services-minimal { padding: 80px 15px; }
            .service-item { margin-bottom: 60px; }
            .service-item .icon { font-size: 3rem; }
            .service-item h3 { font-size: 1.5rem; }
            .service-item p { font-size: 1rem; }
            .about-minimal { padding: 80px 15px; }
            .about-minimal h2 { font-size: 2rem; }
            .about-minimal p { font-size: 1rem; line-height: 1.8; }
        }
        
        @media (min-width: 769px) and (max-width: 1024px) {
            .${classes.hero} h1 { font-size: 3rem; }
            .services-minimal { padding: 100px 20px; }
        }
    </style>
</head>
<body>
    <div class="${classes.hero}">
        <div class="hero-content">
            <h1>${content.heroTitle}</h1>
            <p>${content.heroSubtitle}</p>
            <a href="${whatsappLink}" class="${classes.btn}">${content.ctaButton}</a>
        </div>
    </div>

    <div class="services-minimal">
        ${content.services.map(service => `
        <div class="service-item">
            <div class="icon">${service.icon}</div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        </div>
        `).join('')}
    </div>

    <div class="about-minimal">
        <div class="content">
            <h2>${content.aboutTitle}</h2>
            <p>${uniqueContent.aboutText}</p>
            <a href="${whatsappLink}" class="${classes.btn}">Fale Conosco</a>
        </div>
    </div>

    ${generateFooter(data, theme)}
    ${generateWhatsAppChat(whatsapp)}
</body>
</html>`;
}

// Layout 6: Estilo corporativo com sidebar
function generateLayout6(
  data: CNPJData,
  theme: RandomizedTheme,
  content: ContentVariation,
  uniqueContent: UniqueContent,
  classes: ReturnType<typeof generateUniqueClassNames>,
  whatsapp?: string
): string {
  const whatsappLink = whatsapp ? `https://wa.me/55${whatsapp.replace(/\D/g, '')}?text=Olá! Gostaria de saber mais sobre os planos de saúde.` : '#';
  
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${content.metaDescription}">
    <meta name="keywords" content="${content.metaKeywords}">
    <title>${data.nomeFantasia} - Planos de Saúde</title>
    ${theme.fontLink}
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: ${theme.fontFamily}; line-height: 1.8; color: #333; display: flex; min-height: 100vh; }
        .sidebar { width: 300px; background: ${theme.primaryColor}; color: white; padding: 50px 30px; position: fixed; height: 100vh; overflow-y: auto; }
        .sidebar h1 { font-size: 1.8rem; margin-bottom: 20px; }
        .sidebar p { font-size: 0.95rem; opacity: 0.9; margin-bottom: 40px; }
        .sidebar .${classes.btn} { background: white; color: ${theme.primaryColor}; padding: 15px 30px; border-radius: 5px; text-decoration: none; display: block; text-align: center; font-weight: bold; }
        .main-content { margin-left: 300px; flex: 1; padding: 60px; }
        .${classes.hero} { margin-bottom: 60px; }
        .${classes.hero} h2 { font-size: 3rem; color: ${theme.primaryColor}; margin-bottom: 20px; }
        .${classes.hero} p { font-size: 1.2rem; color: #666; line-height: 2; }
        .services-list { margin-bottom: 60px; }
        .service-row { background: white; padding: 40px; margin-bottom: 30px; border-radius: 10px; border-left: 5px solid ${theme.accentColor}; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }
        .service-row h3 { color: ${theme.primaryColor}; font-size: 1.8rem; margin-bottom: 15px; }
        .service-row p { color: #666; line-height: 1.8; }
        .about-box { background: ${theme.primaryColor}10; padding: 50px; border-radius: 10px; }
        .about-box h2 { color: ${theme.primaryColor}; font-size: 2.5rem; margin-bottom: 25px; }
        .about-box p { font-size: 1.1rem; color: #555; line-height: 2; }
        
        @media (max-width: 768px) {
            body { flex-direction: column; }
            .sidebar { width: 100%; position: relative; height: auto; padding: 30px 20px; }
            .sidebar h1 { font-size: 1.5rem; }
            .main-content { margin-left: 0; padding: 30px 20px; }
            .${classes.hero} h2 { font-size: 2rem; }
            .${classes.hero} p { font-size: 1rem; }
            .service-row { padding: 25px; }
            .service-row h3 { font-size: 1.5rem; }
            .about-box { padding: 30px 20px; }
            .about-box h2 { font-size: 2rem; }
            .about-box p { font-size: 1rem; }
        }
        
        @media (min-width: 769px) and (max-width: 1024px) {
            .sidebar { width: 250px; padding: 40px 20px; }
            .main-content { margin-left: 250px; padding: 50px 40px; }
        }
    </style>
</head>
<body>
    <div class="sidebar">
        <h1>${data.nomeFantasia}</h1>
        <p>${content.heroSubtitle}</p>
        <a href="${whatsappLink}" class="${classes.btn}">${content.ctaButton}</a>
    </div>

    <div class="main-content">
        <div class="${classes.hero}">
            <h2>${content.heroTitle}</h2>
            <p>${uniqueContent.heroText}</p>
        </div>

        <div class="services-list">
            <h2 style="color: ${theme.primaryColor}; font-size: 2.5rem; margin-bottom: 40px;">${content.sectionTitle}</h2>
            ${content.services.map(service => `
            <div class="service-row">
                <h3>${service.icon} ${service.title}</h3>
                <p>${service.description}</p>
            </div>
            `).join('')}
        </div>

        <div class="about-box">
            <h2>${content.aboutTitle}</h2>
            <p>${uniqueContent.aboutText}</p>
        </div>
    </div>

    ${generateFooter(data, theme)}
    ${generateWhatsAppChat(whatsapp)}
</body>
</html>`;
}

// Layout 7: Estilo magazine com colunas
function generateLayout7(
  data: CNPJData,
  theme: RandomizedTheme,
  content: ContentVariation,
  uniqueContent: UniqueContent,
  classes: ReturnType<typeof generateUniqueClassNames>,
  whatsapp?: string
): string {
  const whatsappLink = whatsapp ? `https://wa.me/55${whatsapp.replace(/\D/g, '')}?text=Olá! Gostaria de saber mais sobre os planos de saúde.` : '#';
  
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${content.metaDescription}">
    <meta name="keywords" content="${content.metaKeywords}">
    <title>${data.nomeFantasia} - Planos de Saúde</title>
    ${theme.fontLink}
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: ${theme.fontFamily}; line-height: 1.8; color: #333; background: #f5f5f5; }
        .top-bar { background: ${theme.primaryColor}; color: white; padding: 15px 20px; text-align: center; font-size: 0.9rem; }
        .${classes.hero} { background: white; padding: 80px 20px; text-align: center; border-bottom: 3px solid ${theme.accentColor}; }
        .${classes.hero} h1 { font-size: 3.5rem; color: ${theme.primaryColor}; margin-bottom: 20px; font-weight: 700; }
        .${classes.hero} p { font-size: 1.2rem; color: #666; max-width: 700px; margin: 0 auto 40px; }
        .${classes.btn} { background: ${theme.accentColor}; color: white; padding: 15px 40px; border-radius: 3px; text-decoration: none; display: inline-block; font-weight: bold; transition: 0.3s; }
        .${classes.btn}:hover { background: ${theme.buttonColor}; }
        .magazine-layout { max-width: 1200px; margin: 60px auto; padding: 0 20px; display: grid; grid-template-columns: 2fr 1fr; gap: 40px; }
        .main-column { background: white; padding: 50px; border-radius: 5px; }
        .main-column h2 { color: ${theme.primaryColor}; font-size: 2.5rem; margin-bottom: 30px; border-bottom: 3px solid ${theme.accentColor}; padding-bottom: 15px; }
        .main-column p { font-size: 1.1rem; line-height: 2; color: #555; margin-bottom: 30px; }
        .sidebar-column { }
        .sidebar-box { background: white; padding: 30px; margin-bottom: 30px; border-radius: 5px; border-top: 4px solid ${theme.accentColor}; }
        .sidebar-box h3 { color: ${theme.primaryColor}; font-size: 1.5rem; margin-bottom: 20px; }
        .sidebar-box ul { list-style: none; }
        .sidebar-box ul li { padding: 12px 0; border-bottom: 1px solid #eee; }
        .sidebar-box ul li:last-child { border-bottom: none; }
        
        @media (max-width: 768px) {
            .top-bar { font-size: 0.8rem; padding: 8px; }
            .${classes.hero} { padding: 60px 20px; }
            .${classes.hero} h1 { font-size: 2rem; }
            .${classes.hero} p { font-size: 1rem; }
            .magazine-layout { grid-template-columns: 1fr; gap: 20px; padding: 0 15px; margin: 40px auto; }
            .main-column { padding: 30px 20px; }
            .main-column h2 { font-size: 1.8rem; }
            .main-column p { font-size: 1rem; }
            .sidebar-box { padding: 20px; }
            .sidebar-box h3 { font-size: 1.3rem; }
            .${classes.btn} { padding: 12px 30px; font-size: 0.9rem; }
        }
        
        @media (min-width: 769px) and (max-width: 1024px) {
            .magazine-layout { grid-template-columns: 1fr; }
            .${classes.hero} h1 { font-size: 3rem; }
        }
    </style>
</head>
<body>
    <div class="top-bar">
        ${data.nomeFantasia} | ${formatPhoneBR(data.telefone)} | ${data.email}
    </div>

    <div class="${classes.hero}">
        <h1>${content.heroTitle}</h1>
        <p>${content.heroSubtitle}</p>
        <a href="${whatsappLink}" class="${classes.btn}">${content.ctaButton}</a>
    </div>

    <div class="magazine-layout">
        <div class="main-column">
            <h2>${content.aboutTitle}</h2>
            <p>${uniqueContent.aboutText}</p>
            <p>${uniqueContent.heroText}</p>
            <a href="${whatsappLink}" class="${classes.btn}">Solicitar Atendimento</a>
        </div>

        <div class="sidebar-column">
            ${content.services.map(service => `
            <div class="sidebar-box">
                <h3>${service.icon} ${service.title}</h3>
                <p>${service.description}</p>
                <a href="${whatsappLink}" class="${classes.btn}">Saiba Mais</a>
            </div>
            `).join('')}
        </div>
    </div>

    ${generateFooter(data, theme)}
    ${generateWhatsAppChat(whatsapp)}
</body>
</html>`;
}

