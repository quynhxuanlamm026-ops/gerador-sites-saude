/**
 * Integração com Unsplash API para imagens reais
 * Usa API pública sem necessidade de chave
 */

export interface UnsplashImage {
  url: string;
  alt: string;
}

const healthKeywords = [
  'healthcare',
  'medical',
  'hospital',
  'doctor',
  'health',
  'wellness',
  'medicine',
  'clinic',
  'nurse',
  'care'
];

/**
 * Busca imagens relacionadas a saúde no Unsplash
 */
export async function getHealthImages(count: number = 6): Promise<UnsplashImage[]> {
  try {
    const keyword = healthKeywords[Math.floor(Math.random() * healthKeywords.length)];
    const images: UnsplashImage[] = [];
    
    // Unsplash Source API (não requer autenticação)
    for (let i = 0; i < count; i++) {
      const randomSeed = Math.random().toString(36).substring(7);
      images.push({
        url: `https://source.unsplash.com/800x600/?${keyword}&sig=${randomSeed}`,
        alt: `Imagem relacionada a ${keyword}`
      });
    }
    
    return images;
  } catch (error) {
    console.error('Erro ao buscar imagens:', error);
    // Fallback: retorna placeholders
    return Array.from({ length: count }, (_, i) => ({
      url: `https://via.placeholder.com/800x600/4A90E2/FFFFFF?text=Saúde+${i + 1}`,
      alt: `Imagem de saúde ${i + 1}`
    }));
  }
}

/**
 * Gera HTML para galeria de fotos
 */
export function generateGalleryHTML(images: UnsplashImage[], primaryColor: string): string {
  return `
    <div class="gallery-section" style="padding: 80px 20px; background: #f8f9fa;">
        <div style="max-width: 1200px; margin: 0 auto;">
            <h2 style="text-align: center; font-size: 2.5rem; color: ${primaryColor}; margin-bottom: 50px;">Nossa Estrutura</h2>
            <div class="gallery-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">
                ${images.map(img => `
                <div class="gallery-item" style="border-radius: 10px; overflow: hidden; box-shadow: 0 5px 15px rgba(0,0,0,0.1); transition: 0.3s;">
                    <img src="${img.url}" alt="${img.alt}" style="width: 100%; height: 250px; object-fit: cover; display: block;" loading="lazy">
                </div>
                `).join('')}
            </div>
        </div>
    </div>
  `;
}

/**
 * Gera HTML para formulário de contato funcional
 */
export function generateContactFormHTML(whatsapp: string, primaryColor: string, accentColor: string): string {
  const whatsappLink = `https://wa.me/55${whatsapp.replace(/\D/g, '')}`;
  
  return `
    <div class="contact-form-section" style="padding: 80px 20px; background: white;">
        <div style="max-width: 600px; margin: 0 auto;">
            <h2 style="text-align: center; font-size: 2.5rem; color: ${primaryColor}; margin-bottom: 30px;">Entre em Contato</h2>
            <p style="text-align: center; color: #666; margin-bottom: 40px; font-size: 1.1rem;">Preencha o formulário abaixo e entraremos em contato via WhatsApp</p>
            
            <form id="contactForm" style="background: #f8f9fa; padding: 40px; border-radius: 10px;">
                <div style="margin-bottom: 20px;">
                    <label style="display: block; margin-bottom: 8px; color: #333; font-weight: bold;">Nome Completo *</label>
                    <input type="text" id="name" required style="width: 100%; padding: 15px; border: 2px solid #ddd; border-radius: 5px; font-size: 1rem;">
                </div>
                
                <div style="margin-bottom: 20px;">
                    <label style="display: block; margin-bottom: 8px; color: #333; font-weight: bold;">Telefone *</label>
                    <input type="tel" id="phone" required style="width: 100%; padding: 15px; border: 2px solid #ddd; border-radius: 5px; font-size: 1rem;" placeholder="(00) 00000-0000">
                </div>
                
                <div style="margin-bottom: 20px;">
                    <label style="display: block; margin-bottom: 8px; color: #333; font-weight: bold;">E-mail</label>
                    <input type="email" id="email" style="width: 100%; padding: 15px; border: 2px solid #ddd; border-radius: 5px; font-size: 1rem;">
                </div>
                
                <div style="margin-bottom: 30px;">
                    <label style="display: block; margin-bottom: 8px; color: #333; font-weight: bold;">Mensagem</label>
                    <textarea id="message" rows="4" style="width: 100%; padding: 15px; border: 2px solid #ddd; border-radius: 5px; font-size: 1rem; resize: vertical;"></textarea>
                </div>
                
                <button type="submit" style="width: 100%; background: ${accentColor}; color: white; padding: 18px; border: none; border-radius: 5px; font-size: 1.1rem; font-weight: bold; cursor: pointer; transition: 0.3s;">
                    Enviar Mensagem
                </button>
            </form>
            
            <script>
                document.getElementById('contactForm').addEventListener('submit', function(e) {
                    e.preventDefault();
                    const name = document.getElementById('name').value;
                    const phone = document.getElementById('phone').value;
                    const email = document.getElementById('email').value;
                    const message = document.getElementById('message').value;
                    
                    let text = \`Olá! Meu nome é \${name}.\\n\\n\`;
                    text += \`Telefone: \${phone}\\n\`;
                    if (email) text += \`E-mail: \${email}\\n\`;
                    if (message) text += \`\\nMensagem: \${message}\`;
                    
                    const whatsappUrl = '${whatsappLink}?text=' + encodeURIComponent(text);
                    window.open(whatsappUrl, '_blank');
                });
            </script>
        </div>
    </div>
  `;
}

/**
 * Gera HTML para chat online fake (abre WhatsApp)
 */
export function generateFakeChatHTML(whatsapp: string, primaryColor: string): string {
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
        #chatButton a:hover {
            transform: scale(1.1);
            box-shadow: 0 6px 20px rgba(0,0,0,0.2);
        }
    </style>
  `;
}

