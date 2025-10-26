import { CNPJData } from './cnpjScraper';
import { RandomizedTheme } from './randomizer';
import { formatPhoneBR } from './phoneHelper';

/**
 * Gera rodapé consistente para todas as páginas
 */
export function generateFooter(data: CNPJData, theme: RandomizedTheme): string {
  return `
    <footer style="background: #2c3e50; color: white; padding: 50px 20px; margin-top: 60px;">
        <div style="max-width: 1200px; margin: 0 auto; text-align: center;">
            <h3 style="color: ${theme.accentColor}; margin-bottom: 20px; font-size: 1.5rem;">${data.nomeFantasia}</h3>
            
            <div style="margin: 20px 0; line-height: 1.8;">
                <p><strong>CNPJ:</strong> ${data.cnpj}</p>
                <p><strong>Razão Social:</strong> ${data.razaoSocial}</p>
                <p><strong>Telefone:</strong> ${formatPhoneBR(data.telefone)}</p>
                <p><strong>Email:</strong> ${data.email}</p>
                <p><strong>Endereço:</strong> ${data.endereco}</p>
                ${data.capitalSocial ? `<p><strong>Capital Social:</strong> ${data.capitalSocial}</p>` : ''}
            </div>
            
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.2);">
                <p style="margin-bottom: 10px;">
                    <a href="index.html" style="color: ${theme.accentColor}; text-decoration: none; margin: 0 10px;">Início</a> |
                    <a href="sobre.html" style="color: ${theme.accentColor}; text-decoration: none; margin: 0 10px;">Sobre</a> |
                    <a href="blog.html" style="color: ${theme.accentColor}; text-decoration: none; margin: 0 10px;">Blog</a> |
                    <a href="contato.html" style="color: ${theme.accentColor}; text-decoration: none; margin: 0 10px;">Contato</a>
                </p>
                <p style="margin: 15px 0;">
                    <a href="privacidade.html" style="color: ${theme.accentColor}; text-decoration: none; margin: 0 10px;">Política de Privacidade</a> |
                    <a href="termos.html" style="color: ${theme.accentColor}; text-decoration: none; margin: 0 10px;">Termos de Uso</a>
                </p>
                <p style="margin-top: 20px; opacity: 0.8; font-size: 0.9rem;">
                    © ${new Date().getFullYear()} ${data.nomeFantasia}. Todos os direitos reservados.
                </p>
            </div>
        </div>
    </footer>
  `;
}

/**
 * Gera header/navegação consistente
 */
export function generateHeader(data: CNPJData, theme: RandomizedTheme): string {
  return `
    <header style="background: ${theme.primaryColor}; color: white; padding: 20px 0; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
        <div style="max-width: 1200px; margin: 0 auto; padding: 0 20px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap;">
            <h1 style="font-size: 1.5rem; margin: 0;">${data.nomeFantasia}</h1>
            <nav style="margin-top: 10px;">
                <a href="index.html" style="color: white; text-decoration: none; margin: 0 15px; font-weight: 500;">Início</a>
                <a href="sobre.html" style="color: white; text-decoration: none; margin: 0 15px; font-weight: 500;">Sobre</a>
                <a href="blog.html" style="color: white; text-decoration: none; margin: 0 15px; font-weight: 500;">Blog</a>
                <a href="contato.html" style="color: white; text-decoration: none; margin: 0 15px; font-weight: 500;">Contato</a>
            </nav>
        </div>
    </header>
  `;
}

