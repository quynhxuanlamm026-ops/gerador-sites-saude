export interface RandomizedTheme {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  buttonColor: string;
  gradientStart: string;
  gradientEnd: string;
  fontFamily: string;
  fontLink: string;
}

// Fontes profissionais do Google Fonts
const fontFamilies = [
  "'Roboto', sans-serif",
  "'Open Sans', sans-serif",
  "'Lato', sans-serif",
  "'Montserrat', sans-serif",
  "'Poppins', sans-serif",
  "'Raleway', sans-serif",
  "'Nunito', sans-serif",
  "'Inter', sans-serif",
  "'Work Sans', sans-serif",
  "'Manrope', sans-serif",
  "'Source Sans Pro', sans-serif",
  "'Rubik', sans-serif",
  "'Karla', sans-serif",
  "'DM Sans', sans-serif",
  "'Plus Jakarta Sans', sans-serif"
];

// Links do Google Fonts correspondentes
const fontLinks = [
  '<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">',
  '<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;600;700&display=swap" rel="stylesheet">',
  '<link href="https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&display=swap" rel="stylesheet">',
  '<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700&display=swap" rel="stylesheet">',
  '<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">',
  '<link href="https://fonts.googleapis.com/css2?family=Raleway:wght@300;400;600;700&display=swap" rel="stylesheet">',
  '<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;600;700&display=swap" rel="stylesheet">',
  '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap" rel="stylesheet">',
  '<link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@300;400;600;700&display=swap" rel="stylesheet">',
  '<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;600;700&display=swap" rel="stylesheet">',
  '<link href="https://fonts.googleapis.com/css2?family=Source+Sans+Pro:wght@300;400;600;700&display=swap" rel="stylesheet">',
  '<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@300;400;600;700&display=swap" rel="stylesheet">',
  '<link href="https://fonts.googleapis.com/css2?family=Karla:wght@300;400;600;700&display=swap" rel="stylesheet">',
  '<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;600;700&display=swap" rel="stylesheet">',
  '<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;600;700&display=swap" rel="stylesheet">'
];

/**
 * Converte HSL para HEX
 */
function hslToHex(h: number, s: number, l: number): string {
  l /= 100;
  const a = s * Math.min(l, 1 - l) / 100;
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

/**
 * Gera uma cor primária aleatória (tons profissionais para saúde)
 * Evita cores muito claras ou muito escuras
 */
function generatePrimaryColor(): { h: number; s: number; l: number; hex: string } {
  // Matiz: qualquer cor (0-360)
  const h = Math.floor(Math.random() * 360);
  
  // Saturação: 40-80% (cores vibrantes mas profissionais)
  const s = 40 + Math.floor(Math.random() * 40);
  
  // Luminosidade: 35-55% (cores médias, nem muito claras nem escuras)
  const l = 35 + Math.floor(Math.random() * 20);
  
  return { h, s, l, hex: hslToHex(h, s, l) };
}

/**
 * Gera uma cor secundária que combina com a primária
 * Usa esquema análogo (cores próximas no círculo cromático)
 */
function generateSecondaryColor(primaryH: number, primaryS: number, primaryL: number): string {
  // Variação de matiz: -30 a +30 graus (cores análogas)
  const hVariation = -30 + Math.floor(Math.random() * 60);
  const h = (primaryH + hVariation + 360) % 360;
  
  // Saturação similar
  const s = Math.max(30, Math.min(90, primaryS + (-10 + Math.floor(Math.random() * 20))));
  
  // Luminosidade um pouco mais escura
  const l = Math.max(25, Math.min(50, primaryL - 10 - Math.floor(Math.random() * 10)));
  
  return hslToHex(h, s, l);
}

/**
 * Gera uma cor de destaque (accent) que contrasta com a primária
 * Usa esquema complementar ou triádico
 */
function generateAccentColor(primaryH: number): string {
  // Escolhe entre complementar (180°) ou triádico (120° ou 240°)
  const schemes = [120, 180, 240];
  const scheme = schemes[Math.floor(Math.random() * schemes.length)];
  
  const h = (primaryH + scheme) % 360;
  
  // Saturação alta para destaque
  const s = 60 + Math.floor(Math.random() * 30);
  
  // Luminosidade média-alta para contraste
  const l = 45 + Math.floor(Math.random() * 15);
  
  return hslToHex(h, s, l);
}

/**
 * Gera uma cor para botões (versão mais clara ou saturada do accent)
 */
function generateButtonColor(accentHex: string): string {
  // Extrai HSL do accent
  const r = parseInt(accentHex.slice(1, 3), 16) / 255;
  const g = parseInt(accentHex.slice(3, 5), 16) / 255;
  const b = parseInt(accentHex.slice(5, 7), 16) / 255;
  
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  
  h = Math.round(h * 360);
  s = Math.round(s * 100);
  l = Math.round(l * 100);
  
  // Aumenta luminosidade para hover
  const newL = Math.min(100, l + 10);
  
  return hslToHex(h, s, newL);
}

export function generateRandomTheme(): RandomizedTheme {
  // Gera cor primária aleatória
  const primary = generatePrimaryColor();
  
  // Gera cores que combinam
  const secondaryHex = generateSecondaryColor(primary.h, primary.s, primary.l);
  const accentHex = generateAccentColor(primary.h);
  const buttonHex = generateButtonColor(accentHex);
  
  // Seleciona fonte aleatória
  const fontIndex = Math.floor(Math.random() * fontFamilies.length);
  
  return {
    primaryColor: primary.hex,
    secondaryColor: secondaryHex,
    accentColor: accentHex,
    buttonColor: buttonHex,
    gradientStart: primary.hex,
    gradientEnd: secondaryHex,
    fontFamily: fontFamilies[fontIndex],
    fontLink: fontLinks[fontIndex]
  };
}

// Função para embaralhar array (Fisher-Yates shuffle)
export function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

// Gerar ID único para cada geração (incluindo timestamp e random)
export function generateUniqueId(): string {
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).substring(2, 15);
  const randomPart2 = Math.random().toString(36).substring(2, 15);
  return `${timestamp}${randomPart}${randomPart2}`;
}

