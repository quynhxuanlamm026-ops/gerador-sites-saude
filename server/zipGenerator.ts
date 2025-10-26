import archiver from 'archiver';
import { CNPJData } from './cnpjScraper';
import { generatePrivacyPolicy, generateTermsOfUse } from './legalGenerator';
import { generateRandomTheme, generateUniqueId } from './randomizer';
import { generateContentVariation } from './contentVariations';
import { generateUniqueHTML } from './templateGenerator';
import { generateUniqueContent } from './aiContentGenerator';
import { generateAdditionalPages } from './additionalPagesGenerator';
import { getHealthImages, generateGalleryHTML, generateContactFormHTML, generateFakeChatHTML } from './unsplashIntegration';

export async function generateSiteZip(cnpjData: CNPJData, whatsapp?: string): Promise<Buffer> {
  const theme = generateRandomTheme();
  const content = generateContentVariation();
  const uniqueId = generateUniqueId();
  
  console.log('Gerando conteúdo único com IA...');
  const uniqueContent = await generateUniqueContent(cnpjData);
  
  // Criar arquivo em memória
  const archive = archiver('zip', {
    zlib: { level: 9 }
  });
  
  const chunks: Buffer[] = [];
  
  archive.on('data', (chunk) => {
    chunks.push(chunk);
  });
  
  const archivePromise = new Promise<Buffer>((resolve, reject) => {
    archive.on('end', () => {
      resolve(Buffer.concat(chunks));
    });
    archive.on('error', reject);
  });
  
  // Gerar HTML único usando templates variados
  const indexHtml = generateUniqueHTML(cnpjData, theme, content, uniqueContent, whatsapp);
  
  // Adicionar index.html ao ZIP
  archive.append(indexHtml, { name: `site-${uniqueId}/index.html` });
  
  // Gerar e adicionar páginas legais
  const privacyHtml = generatePrivacyPolicy(cnpjData, { primaryColor: theme.primaryColor, fontFamily: theme.fontFamily });
  const termsHtml = generateTermsOfUse(cnpjData, { primaryColor: theme.primaryColor, fontFamily: theme.fontFamily });
  
  archive.append(privacyHtml, { name: `site-${uniqueId}/privacidade.html` });
  archive.append(termsHtml, { name: `site-${uniqueId}/termos.html` });
  
  // Gerar e adicionar páginas adicionais (blog, sobre, contato, etc)
  console.log('Gerando páginas adicionais...');
  const additionalPages = generateAdditionalPages(cnpjData, theme, uniqueContent, whatsapp);
  additionalPages.forEach(page => {
    archive.append(page.content, { name: `site-${uniqueId}/${page.filename}` });
  });
  
  // Finalizar o arquivo
  await archive.finalize();
  
  return archivePromise;
}

