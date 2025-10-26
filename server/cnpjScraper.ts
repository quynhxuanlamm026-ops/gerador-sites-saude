export interface CNPJData {
  razaoSocial: string;
  nomeFantasia: string;
  cnpj: string;
  capitalSocial: string;
  endereco: string;
  telefone: string;
  email: string;
  situacao: string;
}

interface ReceitaWSResponse {
  nome?: string;
  fantasia?: string;
  capital_social?: string;
  logradouro?: string;
  numero?: string;
  complemento?: string;
  bairro?: string;
  municipio?: string;
  uf?: string;
  cep?: string;
  telefone?: string;
  email?: string;
  situacao?: string;
  status?: string;
}

interface BrasilAPIResponse {
  razao_social?: string;
  nome_fantasia?: string;
  capital_social?: number;
  logradouro?: string;
  numero?: string;
  complemento?: string;
  bairro?: string;
  municipio?: string;
  uf?: string;
  cep?: string;
  ddd_telefone_1?: string;
  descricao_situacao_cadastral?: string;
}

/**
 * Tenta buscar dados do CNPJ usando múltiplas APIs com fallback automático
 */
export async function scrapeCNPJBiz(url: string): Promise<CNPJData> {
  // Extrair o CNPJ da URL (aceita tanto cnpj.biz quanto CNPJ direto)
  let cnpjNumero = '';
  
  const cnpjBizMatch = url.match(/cnpj\.biz\/(\d+)/);
  if (cnpjBizMatch) {
    cnpjNumero = cnpjBizMatch[1];
  } else {
    // Tentar extrair CNPJ direto da string (remove tudo que não é número)
    cnpjNumero = url.replace(/\D/g, '');
  }

  if (!cnpjNumero || cnpjNumero.length !== 14) {
    throw new Error('CNPJ inválido. Use o formato: https://cnpj.biz/XXXXXXXXXXXXXXXX ou apenas os 14 dígitos');
  }

  // Tentar APIs em ordem
  const errors: string[] = [];
  
  // 1. Tentar BrasilAPI primeiro (mais confiável e sem limite)
  try {
    return await fetchFromBrasilAPI(cnpjNumero);
  } catch (error) {
    errors.push(`BrasilAPI: ${error instanceof Error ? error.message : 'Erro desconhecido'}`);
  }
  
  // 2. Fallback para ReceitaWS
  try {
    return await fetchFromReceitaWS(cnpjNumero);
  } catch (error) {
    errors.push(`ReceitaWS: ${error instanceof Error ? error.message : 'Erro desconhecido'}`);
  }
  
  // Se todas falharam, lançar erro com detalhes
  throw new Error(`Não foi possível consultar o CNPJ. Erros: ${errors.join(' | ')}`);
}

async function fetchFromBrasilAPI(cnpjNumero: string): Promise<CNPJData> {
  const apiUrl = `https://brasilapi.com.br/api/cnpj/v1/${cnpjNumero}`;
  
  const response = await fetch(apiUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    }
  });

  if (!response.ok) {
    throw new Error(`Status ${response.status}`);
  }

  const data: BrasilAPIResponse = await response.json();

  // Formatar CNPJ
  const cnpjFormatado = cnpjNumero.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
  
  // Formatar capital social
  let capitalSocial = 'R$ 10.000,00';
  if (data.capital_social) {
    capitalSocial = `R$ ${data.capital_social.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  // Montar endereço completo
  let endereco = '';
  if (data.logradouro) {
    const partes = [
      data.logradouro,
      data.numero ? data.numero : 'S/N',
      data.complemento,
      data.bairro,
      `${data.municipio}/${data.uf}`,
      data.cep ? `CEP: ${data.cep}` : ''
    ].filter(Boolean);
    
    endereco = partes.join(' - ');
  } else {
    endereco = 'Endereço não disponível';
  }

  // Telefone
  const telefone = data.ddd_telefone_1 || '(11) 99999-9999';
  const email = 'contato@empresa.com.br';

  const razaoSocial = data.razao_social || 'Empresa';
  const nomeFantasia = data.nome_fantasia && data.nome_fantasia.trim() !== '' ? data.nome_fantasia : razaoSocial;

  return {
    razaoSocial,
    nomeFantasia,
    cnpj: cnpjFormatado,
    capitalSocial,
    endereco,
    telefone,
    email,
    situacao: data.descricao_situacao_cadastral || 'Ativa'
  };
}

async function fetchFromReceitaWS(cnpjNumero: string): Promise<CNPJData> {
  const apiUrl = `https://www.receitaws.com.br/v1/cnpj/${cnpjNumero}`;
  
  const response = await fetch(apiUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    }
  });

  if (!response.ok) {
    throw new Error(`Status ${response.status}`);
  }

  const data: ReceitaWSResponse = await response.json();

  // Verificar se há erro na resposta
  if ('status' in data && data.status === 'ERROR') {
    throw new Error('CNPJ não encontrado');
  }

  // Formatar CNPJ
  const cnpjFormatado = cnpjNumero.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
  
  // Formatar capital social
  let capitalSocial = 'R$ 10.000,00';
  if (data.capital_social) {
    const valor = parseFloat(data.capital_social.replace(/[^\d,]/g, '').replace(',', '.'));
    if (!isNaN(valor)) {
      capitalSocial = `R$ ${valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
  }

  // Montar endereço completo
  let endereco = '';
  if (data.logradouro) {
    const partes = [
      data.logradouro,
      data.numero ? data.numero : 'S/N',
      data.complemento,
      data.bairro,
      `${data.municipio}/${data.uf}`,
      data.cep ? `CEP: ${data.cep}` : ''
    ].filter(Boolean);
    
    endereco = partes.join(' - ');
  } else {
    endereco = 'Endereço não disponível';
  }

  const telefone = data.telefone || '(11) 99999-9999';
  const email = data.email || 'contato@empresa.com.br';

  const razaoSocial = data.nome || 'Empresa';
  const nomeFantasia = data.fantasia && data.fantasia.trim() !== '' ? data.fantasia : razaoSocial;

  return {
    razaoSocial,
    nomeFantasia,
    cnpj: cnpjFormatado,
    capitalSocial,
    endereco,
    telefone,
    email,
    situacao: data.situacao || 'Ativa'
  };
}

