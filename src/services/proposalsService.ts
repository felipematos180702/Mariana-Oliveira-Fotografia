import {
  EVENT_CATEGORIES,
  EventCategoryInfo,
  GOOGLE_SHEETS_CSV_URL,
} from '../config/siteConfig';

export interface ProposalData {
  slug: string;
  cliente: string;
  categoria: string;
  data: string;
  local: string;
  tituloPacote: string;
  itensInclusos: string[];
  valor: string;
  condicoesPagamento: string;
  observacoes: string;
  validade?: string;
}

export type ProposalLookupResult =
  | { status: 'found'; proposal: ProposalData; source: 'sheets' | 'mock' }
  | { status: 'not_found'; source: 'sheets' | 'mock' }
  | { status: 'error'; errorMessage: string };

/**
 * Dados de exemplo (Mock Fallback) utilizados automaticamente quando
 * GOOGLE_SHEETS_CSV_URL ainda não estiver preenchida.
 * Permite testar /proposta/exemplo-cliente e variações por categoria imediatamente.
 */
export const MOCK_PROPOSALS: ProposalData[] = [
  {
    slug: 'exemplo-cliente',
    cliente: 'Clara & Henrique Mendes',
    categoria: 'Casamentos',
    data: '18 de Outubro de 2026',
    local: 'Fazenda Vila Rica · Feira de Santana - BA',
    tituloPacote: 'Cobertura Documental Completa · Coleção Raízes',
    itensInclusos: [
      'Cobertura fotográfica contínua de até 10 horas (making of, cerimônia e recepção)',
      'Dois fotógrafos em tempo integral (Mariana Oliveira + segundo fotógrafo sênior)',
      'Ensaio pré-wedding ao pôr do sol com 60 fotos editadas em alta resolução',
      'Prévia exclusiva com 25 fotografias selecionadas entregue em até 72 horas',
      'Galeria online privada protegida por senha por 12 meses para compartilhamento',
      'Entrega mínima de 750 fotografias tratadas individualmente sem marca d’água',
      'Caixa artesanal em linho natural com 30 ampliações fine art 15x21cm',
    ],
    valor: 'R$ 6.800,00',
    condicoesPagamento:
      '30% de sinal na assinatura para reserva exclusiva da data e saldo em até 6x sem juros no PIX programado ou cartão até 15 dias antes do evento.',
    observacoes:
      'Deslocamento em Feira de Santana - BA e região já contemplado neste orçamento. Caso desejem incluir álbum impresso 30x30cm com 60 páginas, podemos adicionar sob demanda após a entrega da galeria.',
    validade: 'Proposta válida por 15 dias corridos.',
  },
  {
    slug: 'natal-familia-souza',
    cliente: 'Família Souza',
    categoria: 'Campanhas Sazonais / Natal',
    data: '22 de Novembro de 2026',
    local: 'Estúdio Luz Natural · Santa Mônica, Feira de Santana - BA',
    tituloPacote: 'Mini Sessão Editorial de Natal · Edição Afeto',
    itensInclusos: [
      'Sessão fotográfica com duração de 45 minutos em cenário minimalista de Natal',
      'Direção acolhedora para casal, crianças e pets de pequeno porte',
      '25 fotografias editadas em alta resolução entregues em galeria digital privada',
      'Entrega garantida em até 7 dias úteis antes das festas de fim de ano',
      'Guia de paleta de cores e figurino enviado após a confirmação da vaga',
    ],
    valor: 'R$ 980,00',
    condicoesPagamento:
      '50% no agendamento via PIX para bloqueio de horário e 50% no dia da sessão.',
    observacoes:
      'Chegar com 10 minutos de antecedência para ambientação das crianças. Fotos extras avulsas disponíveis por R$ 40,00/unidade.',
    validade: 'Vaga pré-reservada por 5 dias.',
  },
  {
    slug: 'corporativo-summit-2026',
    cliente: 'Norte Engenharia & Arquitetura',
    categoria: 'Eventos Corporativos',
    data: '05 de Novembro de 2026',
    local: 'Auditório Empresarial · Kalilândia, Feira de Santana - BA',
    tituloPacote: 'Cobertura Institucional & Palestras · Dia Inteiro',
    itensInclusos: [
      'Cobertura fotográfica de 8 horas (credenciamento, keynotes, painéis e coquetel)',
      'Retratos corporativos espontâneos da diretoria e palestrantes convidados',
      'Envio em tempo real de 15 fotos editadas durante o evento para imprensa e LinkedIn',
      'Galeria completa com mínimo de 350 imagens em alta resolução em até 4 dias úteis',
      'Licença comercial completa de uso institucional e publicitário',
    ],
    valor: 'R$ 4.200,00',
    condicoesPagamento:
      'Faturamento via Nota Fiscal (NF-e) com 50% na aprovação e 50% para 15 dias após a entrega.',
    observacoes:
      'Inclui estacionamento e equipamento backup completo em duas câmeras silenciosas (modo obturador eletrônico para palestras).',
    validade: 'Proposta válida por 10 dias.',
  },
];

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Resolve a categoria textual da planilha para a estrutura rica de portfólio,
 * carregando automaticamente descrição de trabalho e fotos de referência compatíveis.
 */
export function resolveCategoryFromProposal(
  categoriaRaw: string,
): EventCategoryInfo {
  const norm = normalizeText(categoriaRaw);

  if (norm.includes('casament') || norm.includes('wedding') || norm.includes('noiv')) {
    return EVENT_CATEGORIES[0];
  }
  if (norm.includes('natal') || norm.includes('sazonal') || norm.includes('campanha')) {
    return EVENT_CATEGORIES[2];
  }
  if (norm.includes('anivers') || norm.includes('festa') || norm.includes('infantil') || norm.includes('15 anos')) {
    return EVENT_CATEGORIES[3];
  }
  if (norm.includes('corporat') || norm.includes('empres') || norm.includes('congress') || norm.includes('palestra')) {
    return EVENT_CATEGORIES[4];
  }
  if (norm.includes('ensaio') || norm.includes('gestant') || norm.includes('fam') || norm.includes('retrat')) {
    return EVENT_CATEGORIES[1];
  }

  return EVENT_CATEGORIES[0];
}

/**
 * Parser RFC-4180 para CSV exportado do Google Sheets.
 * Suporta vírgulas dentro de aspas, quebras de linha dentro de células e aspas duplicadas.
 */
export function parseCsv(csvInput: string): string[][] {
  const text = csvInput.replace(/^\uFEFF/, ''); // Remove UTF-8 BOM se existir
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        currentField += '"';
        i += 1;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        currentField += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      currentRow.push(currentField.trim());
      currentField = '';
    } else if (char === '\r' && nextChar === '\n') {
      currentRow.push(currentField.trim());
      if (currentRow.some((cell) => cell.length > 0)) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentField = '';
      i += 1;
    } else if (char === '\n' || char === '\r') {
      currentRow.push(currentField.trim());
      if (currentRow.some((cell) => cell.length > 0)) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentField = '';
    } else {
      currentField += char;
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField.trim());
    if (currentRow.some((cell) => cell.length > 0)) {
      rows.push(currentRow);
    }
  }

  return rows;
}

function normalizeHeader(header: string): string {
  return normalizeText(header).replace(/[\s-]+/g, '_');
}

function parseIncludedItems(raw: string): string[] {
  if (!raw.trim()) return [];
  const separator = raw.includes('\n') ? /\n+/ : raw.includes('|') ? /\|+/ : /;+/;
  return raw
    .split(separator)
    .map((item) => item.replace(/^[-•*]\s*/, '').trim())
    .filter(Boolean);
}

function mapCsvRowToProposal(
  headers: string[],
  row: string[],
): ProposalData | null {
  const record: Record<string, string> = {};
  headers.forEach((h, idx) => {
    record[normalizeHeader(h)] = (row[idx] ?? '').trim();
  });

  const slug = record.slug || record.link || record.codigo || '';
  if (!slug) return null;

  return {
    slug,
    cliente: record.cliente || record.nome || record.nome_cliente || 'Cliente',
    categoria: record.categoria || record.tipo_evento || record.evento || 'Ensaios',
    data: record.data || record.data_evento || 'A definir',
    local: record.local || record.cidade || 'A definir',
    tituloPacote:
      record.titulo_pacote || record.pacote || record.titulo || 'Proposta Personalizada',
    itensInclusos: parseIncludedItems(
      record.itens_inclusos || record.itens || record.entregaveis || '',
    ),
    valor: record.valor || record.investimento || 'Sob consulta',
    condicoesPagamento:
      record.condicoes_pagamento ||
      record.pagamento ||
      record.condicoes ||
      'A combinar via WhatsApp.',
    observacoes: record.observacoes || record.notas || '',
    validade: record.validade || undefined,
  };
}

export async function fetchProposalBySlug(
  slugParam: string,
): Promise<ProposalLookupResult> {
  const targetSlug = normalizeText(slugParam);
  const sheetsUrl = GOOGLE_SHEETS_CSV_URL.trim();

  if (!sheetsUrl) {
    const matched = MOCK_PROPOSALS.find(
      (item) => normalizeText(item.slug) === targetSlug,
    );
    if (matched) {
      return { status: 'found', proposal: matched, source: 'mock' };
    }
    return { status: 'not_found', source: 'mock' };
  }

  try {
    const response = await fetch(sheetsUrl, {
      method: 'GET',
      headers: { Accept: 'text/csv,text/plain,*/*' },
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const csvText = await response.text();
    const rows = parseCsv(csvText);

    if (rows.length < 2) {
      return { status: 'not_found', source: 'sheets' };
    }

    const [headers, ...dataRows] = rows;
    for (const row of dataRows) {
      const proposal = mapCsvRowToProposal(headers, row);
      if (proposal && normalizeText(proposal.slug) === targetSlug) {
        return { status: 'found', proposal, source: 'sheets' };
      }
    }

    return { status: 'not_found', source: 'sheets' };
  } catch (err) {
    return {
      status: 'error',
      errorMessage:
        err instanceof Error
          ? err.message
          : 'Não foi possível carregar os dados da proposta no momento.',
    };
  }
}
