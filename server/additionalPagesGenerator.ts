import { CNPJData } from './cnpjScraper';
import { RandomizedTheme } from './randomizer';
import { UniqueContent } from './aiContentGenerator';
import { generateFooter, generateHeader } from './footerHelper';
import { getHealthImages, generateGalleryHTML, generateContactFormHTML, generateFakeChatHTML } from './unsplashIntegration';
import { formatPhoneBR } from './phoneHelper';

export interface AdditionalPage {
  filename: string;
  title: string;
  content: string;
}

/**
 * Gera páginas adicionais aleatórias para cada site
 */
export function generateAdditionalPages(
  cnpjData: CNPJData,
  theme: RandomizedTheme,
  uniqueContent: UniqueContent,
  whatsapp?: string
): AdditionalPage[] {
  const pages: AdditionalPage[] = [];
  
  // Sempre gerar algumas páginas essenciais
  const essentialPages = [
    () => generateBlogPage(cnpjData, theme, uniqueContent, whatsapp),
    () => generateAboutPage(cnpjData, theme, uniqueContent, whatsapp),
    () => generateContactPage(cnpjData, theme, whatsapp)
  ];
  
  // Páginas opcionais (escolher 2-3 aleatoriamente)
  const optionalPages = [
    () => generateFAQPage(cnpjData, theme, uniqueContent, whatsapp),
    () => generateServicesPage(cnpjData, theme, uniqueContent, whatsapp),
    () => generateTestimonialsPage(cnpjData, theme, whatsapp)
  ];
  
  // Adicionar páginas essenciais
  essentialPages.forEach(generator => pages.push(generator()));
  
  // Adicionar 2-3 páginas opcionais aleatoriamente
  const shuffled = optionalPages.sort(() => Math.random() - 0.5);
  const numOptional = 2 + Math.floor(Math.random() * 2); // 2 ou 3
  shuffled.slice(0, numOptional).forEach(generator => pages.push(generator()));
  
  return pages;
}

function generateBlogPage(
  data: CNPJData,
  theme: RandomizedTheme,
  content: UniqueContent,
  whatsapp?: string
): AdditionalPage {
  const whatsappLink = whatsapp ? `https://wa.me/55${whatsapp.replace(/\D/g, '')}?text=Olá! Vi o artigo no blog e gostaria de saber mais.` : 'contato.html';
  
  return {
    filename: 'blog.html',
    title: 'Blog',
    content: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Blog - ${data.nomeFantasia}</title>
    ${theme.fontLink}
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: ${theme.fontFamily}; line-height: 1.8; color: #333; }
        .hero { background: linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor}); color: white; padding: 60px 20px; text-align: center; }
        .container { max-width: 1200px; margin: 0 auto; padding: 60px 20px; }
        .blog-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 30px; }
        .blog-card { background: white; border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); overflow: hidden; transition: 0.3s; }
        .blog-card:hover { transform: translateY(-5px); box-shadow: 0 8px 25px rgba(0,0,0,0.15); }
        .blog-card .content { padding: 25px; }
        .blog-card h3 { color: ${theme.primaryColor}; margin-bottom: 15px; font-size: 1.4rem; }
        .blog-card .date { color: #666; font-size: 0.9rem; margin-bottom: 15px; }
        .blog-card p { color: #555; margin-bottom: 20px; }
        .btn { background: ${theme.accentColor}; color: white; padding: 12px 30px; border-radius: 25px; text-decoration: none; display: inline-block; transition: 0.3s; }
        .btn:hover { background: ${theme.buttonColor}; }
    </style>
</head>
<body>
    ${generateHeader(data, theme)}

    <div class="hero">
        <h2>Blog de Saúde</h2>
        <p>Dicas, novidades e informações sobre planos de saúde</p>
    </div>

    <div class="container">
        <div class="blog-grid">
            ${content.blogPosts.map(post => `
            <article class="blog-card">
                <div class="content">
                    <div class="date">📅 ${new Date(post.date).toLocaleDateString('pt-BR')}</div>
                    <h3>${post.title}</h3>
                    <p>${post.content.substring(0, 200)}...</p>
                    <a href="${whatsappLink}" class="btn">Saiba Mais</a>
                </div>
            </article>
            `).join('')}
        </div>
    </div>

    ${generateFooter(data, theme)}
</body>
</html>`
  };
}

function generateAboutPage(
  data: CNPJData,
  theme: RandomizedTheme,
  content: UniqueContent,
  whatsapp?: string
): AdditionalPage {
  const whatsappLink = whatsapp ? `https://wa.me/55${whatsapp.replace(/\D/g, '')}?text=Olá! Gostaria de conhecer melhor os serviços.` : 'contato.html';
  
  return {
    filename: 'sobre.html',
    title: 'Sobre Nós',
    content: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sobre - ${data.nomeFantasia}</title>
    ${theme.fontLink}
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: ${theme.fontFamily}; line-height: 1.8; color: #333; }
        .hero { background: linear-gradient(to right, ${theme.primaryColor}, ${theme.secondaryColor}); color: white; padding: 80px 20px; text-align: center; }
        .container { max-width: 900px; margin: 0 auto; padding: 60px 20px; }
        .content { font-size: 1.1rem; line-height: 2; }
        .content h2 { color: ${theme.primaryColor}; margin: 40px 0 20px; }
        .content p { margin-bottom: 20px; }
        .cta-box { background: ${theme.primaryColor}; color: white; padding: 40px; border-radius: 15px; text-align: center; margin-top: 50px; }
        .btn { background: white; color: ${theme.primaryColor}; padding: 15px 40px; border-radius: 30px; text-decoration: none; display: inline-block; font-weight: bold; margin-top: 20px; }
    </style>
</head>
<body>
    ${generateHeader(data, theme)}

    <div class="hero">
        <h2>Sobre Nós</h2>
        <p>Conheça nossa história e missão</p>
    </div>

    <div class="container">
        <div class="content">
            <p>${content.aboutText}</p>
            
            <h2>Nossa Missão</h2>
            <p>Facilitar o acesso a planos de saúde de qualidade, oferecendo consultoria especializada e atendimento personalizado para cada cliente.</p>
            
            <h2>Nossos Valores</h2>
            <p>Transparência, compromisso com a qualidade e foco total na satisfação do cliente são os pilares que guiam nosso trabalho diariamente.</p>
            
            <h2>Por que Escolher-nos</h2>
            <p>Trabalhamos com as principais operadoras do mercado, oferecendo as melhores condições e um atendimento diferenciado que faz toda a diferença.</p>
        </div>

        <div class="cta-box">
            <h3>Pronto para contratar seu plano?</h3>
            <p>Entre em contato conosco e encontre o plano ideal para você!</p>
            <a href="${whatsappLink}" class="btn">Falar Conosco</a>
        </div>
    </div>

    ${generateFooter(data, theme)}
</body>
</html>`
  };
}

function generateContactPage(
  data: CNPJData,
  theme: RandomizedTheme,
  whatsapp?: string
): AdditionalPage {
  const whatsappLink = whatsapp ? `https://wa.me/55${whatsapp.replace(/\D/g, '')}?text=Olá! Gostaria de saber mais sobre os planos de saúde.` : '#';
  
  return {
    filename: 'contato.html',
    title: 'Contato',
    content: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contato - ${data.nomeFantasia}</title>
    ${theme.fontLink}
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: ${theme.fontFamily}; line-height: 1.8; color: #333; }
        .hero { background: linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor}); color: white; padding: 60px 20px; text-align: center; }
        .container { max-width: 800px; margin: 0 auto; padding: 60px 20px; }
        .contact-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px; margin-bottom: 50px; }
        .contact-card { background: white; padding: 30px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); text-align: center; }
        .contact-card .icon { font-size: 3rem; margin-bottom: 15px; }
        .contact-card h3 { color: ${theme.primaryColor}; margin-bottom: 10px; }
        .whatsapp-btn { background: #25D366; color: white; padding: 20px 40px; border-radius: 50px; text-decoration: none; display: inline-block; font-size: 1.2rem; font-weight: bold; margin-top: 30px; transition: 0.3s; }
        .whatsapp-btn:hover { background: #128C7E; transform: scale(1.05); }
    </style>
</head>
<body>
    ${generateHeader(data, theme)}

    <div class="hero">
        <h2>Entre em Contato</h2>
        <p>Estamos prontos para atender você!</p>
    </div>

    <div class="container">
        <div class="contact-grid">
            <div class="contact-card">
                <div class="icon">📞</div>
                <h3>Telefone</h3>
                <p>${formatPhoneBR(data.telefone)}</p>
            </div>
            <div class="contact-card">
                <div class="icon">📧</div>
                <h3>Email</h3>
                <p>${data.email}</p>
            </div>
            <div class="contact-card">
                <div class="icon">📍</div>
                <h3>Endereço</h3>
                <p>${data.endereco}</p>
            </div>
        </div>

        ${whatsapp ? `
        <div style="text-align: center;">
            <h3 style="color: ${theme.primaryColor}; margin-bottom: 20px;">Fale Conosco pelo WhatsApp</h3>
            <p style="margin-bottom: 20px;">Atendimento rápido e personalizado para tirar todas as suas dúvidas!</p>
            <a href="${whatsappLink}" class="whatsapp-btn">💬 Chamar no WhatsApp</a>
        </div>
        ` : ''}
    </div>

    ${generateFooter(data, theme)}
</body>
</html>`
  };
}

function generateFAQPage(
  data: CNPJData,
  theme: RandomizedTheme,
  content: UniqueContent,
  whatsapp?: string
): AdditionalPage {
  const whatsappLink = whatsapp ? `https://wa.me/55${whatsapp.replace(/\D/g, '')}?text=Olá! Tenho uma dúvida sobre planos de saúde.` : 'contato.html';
  
  return {
    filename: 'faq.html',
    title: 'Perguntas Frequentes',
    content: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FAQ - ${data.nomeFantasia}</title>
    ${theme.fontLink}
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: ${theme.fontFamily}; line-height: 1.8; color: #333; }
        .hero { background: linear-gradient(to right, ${theme.primaryColor}, ${theme.secondaryColor}); color: white; padding: 60px 20px; text-align: center; }
        .container { max-width: 900px; margin: 0 auto; padding: 60px 20px; }
        .faq-item { background: white; padding: 25px; margin-bottom: 20px; border-radius: 10px; box-shadow: 0 3px 10px rgba(0,0,0,0.08); border-left: 4px solid ${theme.accentColor}; }
        .faq-item h3 { color: ${theme.primaryColor}; margin-bottom: 15px; font-size: 1.2rem; }
        .faq-item p { color: #555; }
        .btn { background: ${theme.accentColor}; color: white; padding: 15px 40px; border-radius: 30px; text-decoration: none; display: inline-block; margin-top: 40px; }
    </style>
</head>
<body>
    ${generateHeader(data, theme)}

    <div class="hero">
        <h2>Perguntas Frequentes</h2>
        <p>Tire suas dúvidas sobre planos de saúde</p>
    </div>

    <div class="container">
        ${content.faqItems.map(item => `
        <div class="faq-item">
            <h3>❓ ${item.question}</h3>
            <p>${item.answer}</p>
        </div>
        `).join('')}

        <div style="text-align: center;">
            <p style="font-size: 1.1rem; margin-bottom: 20px;">Não encontrou sua resposta?</p>
            <a href="${whatsappLink}" class="btn">Fale Conosco</a>
        </div>
    </div>

    ${generateFooter(data, theme)}
</body>
</html>`
  };
}

function generateServicesPage(
  data: CNPJData,
  theme: RandomizedTheme,
  content: UniqueContent,
  whatsapp?: string
): AdditionalPage {
  const whatsappLink = whatsapp ? `https://wa.me/55${whatsapp.replace(/\D/g, '')}?text=Olá! Gostaria de solicitar uma cotação.` : 'contato.html';
  
  return {
    filename: 'servicos.html',
    title: 'Nossos Serviços',
    content: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Serviços - ${data.nomeFantasia}</title>
    ${theme.fontLink}
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: ${theme.fontFamily}; line-height: 1.8; color: #333; }
        .hero { background: linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor}); color: white; padding: 60px 20px; text-align: center; }
        .container { max-width: 1200px; margin: 0 auto; padding: 60px 20px; }
        .service-card { background: white; padding: 40px; margin-bottom: 40px; border-radius: 15px; box-shadow: 0 5px 20px rgba(0,0,0,0.1); }
        .service-card h3 { color: ${theme.primaryColor}; font-size: 1.8rem; margin-bottom: 20px; }
        .service-card p { font-size: 1.1rem; margin-bottom: 25px; color: #555; }
        .service-card ul { list-style: none; padding: 0; }
        .service-card ul li { padding: 10px 0; padding-left: 30px; position: relative; }
        .service-card ul li:before { content: "✓"; position: absolute; left: 0; color: ${theme.accentColor}; font-weight: bold; font-size: 1.2rem; }
        .btn { background: ${theme.accentColor}; color: white; padding: 12px 30px; border-radius: 25px; text-decoration: none; display: inline-block; margin-top: 20px; }
    </style>
</head>
<body>
    ${generateHeader(data, theme)}

    <div class="hero">
        <h2>Nossos Serviços</h2>
        <p>Soluções completas em planos de saúde</p>
    </div>

    <div class="container">
        ${content.servicesDetailed.map(service => `
        <div class="service-card">
            <h3>${service.title}</h3>
            <p>${service.description}</p>
            <ul>
                ${service.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
            </ul>
            <a href="${whatsappLink}" class="btn">Solicitar Cotação</a>
        </div>
        `).join('')}
    </div>

    ${generateFooter(data, theme)}
</body>
</html>`
  };
}

function generateTestimonialsPage(
  data: CNPJData,
  theme: RandomizedTheme,
  whatsapp?: string
): AdditionalPage {
  const whatsappLink = whatsapp ? `https://wa.me/55${whatsapp.replace(/\D/g, '')}?text=Olá! Quero contratar um plano de saúde.` : 'contato.html';
  
  // Depoimentos genéricos mas variados
  const testimonials = [
    { name: 'Maria Silva', text: 'Excelente atendimento! Encontrei o plano perfeito para minha família com um preço que cabe no orçamento.' },
    { name: 'João Santos', text: 'Profissionais muito atenciosos e transparentes. Recomendo!' },
    { name: 'Ana Costa', text: 'Processo rápido e sem complicações. Estou muito satisfeita com o plano contratado.' },
    { name: 'Carlos Oliveira', text: 'Ótima consultoria! Me ajudaram a escolher o melhor plano para minhas necessidades.' }
  ];
  
  return {
    filename: 'depoimentos.html',
    title: 'Depoimentos',
    content: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Depoimentos - ${data.nomeFantasia}</title>
    ${theme.fontLink}
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: ${theme.fontFamily}; line-height: 1.8; color: #333; }
        .hero { background: linear-gradient(to right, ${theme.primaryColor}, ${theme.secondaryColor}); color: white; padding: 60px 20px; text-align: center; }
        .container { max-width: 1000px; margin: 0 auto; padding: 60px 20px; }
        .testimonial-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; }
        .testimonial-card { background: white; padding: 30px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); }
        .testimonial-card .stars { color: ${theme.accentColor}; font-size: 1.2rem; margin-bottom: 15px; }
        .testimonial-card p { font-style: italic; color: #555; margin-bottom: 20px; }
        .testimonial-card .author { font-weight: bold; color: ${theme.primaryColor}; }
        .cta { text-align: center; margin-top: 50px; padding: 40px; background: #f8f9fa; border-radius: 15px; }
        .btn { background: ${theme.accentColor}; color: white; padding: 15px 40px; border-radius: 30px; text-decoration: none; display: inline-block; margin-top: 20px; }
    </style>
</head>
<body>
    ${generateHeader(data, theme)}

    <div class="hero">
        <h2>Depoimentos</h2>
        <p>Veja o que nossos clientes dizem sobre nós</p>
    </div>

    <div class="container">
        <div class="testimonial-grid">
            ${testimonials.map(testimonial => `
            <div class="testimonial-card">
                <div class="stars">⭐⭐⭐⭐⭐</div>
                <p>"${testimonial.text}"</p>
                <div class="author">— ${testimonial.name}</div>
            </div>
            `).join('')}
        </div>

        <div class="cta">
            <h3 style="color: ${theme.primaryColor}; margin-bottom: 15px;">Faça Parte dos Nossos Clientes Satisfeitos!</h3>
            <p>Entre em contato e encontre o plano ideal para você.</p>
            <a href="${whatsappLink}" class="btn">Contratar Agora</a>
        </div>
    </div>

    ${generateFooter(data, theme)}
</body>
</html>`
  };
}

