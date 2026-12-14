export type EventCategoryId =
  | 'casamentos'
  | 'ensaios'
  | 'natal'
  | 'aniversarios'
  | 'corporativo';

export interface PortfolioPhoto {
  id: string;
  categoryId: EventCategoryId;
  categoryLabel: string;
  title: string;
  location: string;
  year: string;
  cameraNote: string;
  imageUrl: string;
  featured?: boolean;
}

export interface EventCategoryInfo {
  id: EventCategoryId;
  indexLabel: string;
  label: string;
  shortLabel: string;
  tagline: string;
  description: string;
  proposalApproach: string;
  coverImage: string;
  referenceImages: {
    url: string;
    caption: string;
  }[];
}

/**
 * Helper para imagens hospedadas no Google Drive.
 * Basta passar o ID do arquivo compartilhado como "Qualquer pessoa com o link".
 * Exemplo: driveImageUrl('1AbCdEfGhIjKlMnOpQrStUvWxYz')
 * Retorna: https://lh3.googleusercontent.com/d/1AbCdEfGhIjKlMnOpQrStUvWxYz
 */
export function driveImageUrl(driveFileId: string): string {
  return `https://lh3.googleusercontent.com/d/${driveFileId.trim()}`;
}

/**
 * URL pública da planilha do Google Sheets exportada como CSV.
 *
 * Como configurar no Google Sheets:
 * 1. Crie uma planilha com as colunas:
 *    slug | cliente | categoria | data | local | titulo_pacote | itens_inclusos | valor | condicoes_pagamento | observacoes
 * 2. Vá em Arquivo > Compartilhar > Publicar na Web.
 * 3. Selecione a aba desejada e escolha o formato "Valores separados por vírgula (.csv)".
 * 4. Cole o link gerado na constante abaixo.
 *
 * Enquanto estiver vazia (''), o site utiliza automaticamente os dados de exemplo (mock fallback),
 * permitindo testar imediatamente a rota /proposta/exemplo-cliente.
 */
export const GOOGLE_SHEETS_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ349ebkpJKPOiA4uVFkLFmZxJ5MdnYbqC6kv9hr7z5U8GFxMyUpfi47tJIW1ZBJo2Wxzj2at7_gY0R/pub?gid=0&single=true&output=csv';

export const STUDIO_INFO = {
  brandName: 'Mariana Oliveira',
  fullName: 'Mariana Oliveira Fotografia',
  city: 'Feira de Santana - BA',
  coverageArea: 'Feira de Santana - BA, Salvador e Destinos',
  whatsappNumber: '5511999999999', // Substituir pelo número real com DDI + DDD (somente dígitos)
  whatsappDisplay: '(11) 99999-9999',
  instagramHandle: '@marianaoliveirafoto',
  instagramUrl: 'https://instagram.com',
  email: 'contato@marianaoliveirafotografia.com.br',
  photographerPortrait: '/assets/aistudio/foto_mariana_teste_f100e657.webp',
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encoded}`;
}

/**
 * Placeholders e URLs das imagens do portfólio.
 * Substitua qualquer `imageUrl` ou `coverImage` por `driveImageUrl('ID_DO_GOOGLE_DRIVE')`
 * ou por URLs WebP leves hospedadas em CDN.
 */
export const EVENT_CATEGORIES: EventCategoryInfo[] = [
  {
    id: 'casamentos',
    indexLabel: '01.',
    label: 'Casamentos',
    shortLabel: 'Casamentos',
    tagline: 'Documental, sensível e atemporal',
    description:
      'Cobertura completa do making of à pista de dança, preservando olhares espontâneos, a atmosfera do lugar e a emoção genuína sem interferir no ritmo natural do dia.',
    proposalApproach:
      'Nos casamentos, trabalhamos com discrição e olhar documental. Priorizamos a luz natural e registramos desde os preparativos até a celebração com direção leve nos retratos do casal.',
    coverImage: '/src/assets/images/hero_wedding_light_1797256867608.jpg',
    // Exemplo com Google Drive: driveImageUrl('SEU_ID_CASAMENTO_1')
    referenceImages: [
      {
        url: '/src/assets/images/hero_wedding_light_1797256867608.jpg',
        caption: 'Luz dourada e movimento natural após a cerimônia',
      },
      {
        url: '/src/assets/images/category_ensaios_lifestyle_1797256867698.jpg',
        caption: 'Retratos íntimos do casal sem poses engessadas',
      },
    ],
  },
  {
    id: 'ensaios',
    indexLabel: '02.',
    label: 'Ensaios',
    shortLabel: 'Ensaios',
    tagline: 'Casais, famílias, gestantes e retratos',
    description:
      'Sessões ao ar livre ou em casa, conduzidas com leveza para que você se reconheça em cada quadro. Ideal para marcar fases da família, pré-wedding ou retratos autorais.',
    proposalApproach:
      'Cada ensaio é planejado de acordo com o horário da melhor luz e com orientações prévias de paleta de roupas para garantir harmonia visual e naturalidade.',
    coverImage: '/src/assets/images/category_ensaios_lifestyle_1797256867698.jpg',
    // Exemplo com Google Drive: driveImageUrl('SEU_ID_ENSAIO_1')
    referenceImages: [
      {
        url: '/src/assets/images/category_ensaios_lifestyle_1797256867698.jpg',
        caption: 'Ensaio externo ao pôr do sol com estética orgânica',
      },
      {
        url: '/src/assets/images/portrait_mariana_photographer_1797256868163.jpg',
        caption: 'Retratos em luz de janela e ambientes acolhedores',
      },
    ],
  },
  {
    id: 'natal',
    indexLabel: '03.',
    label: 'Campanhas Sazonais / Natal',
    shortLabel: 'Natal & Sazonais',
    tagline: 'Memórias afetivas em edições limitadas',
    description:
      'Cenários minimalistas com elementos naturais, iluminação acolhedora e direção afetuosa para famílias, crianças e marcas em datas especiais como Natal, Dia das Mães e Páscoa.',
    proposalApproach:
      'Nossas campanhas sazonais unem cenografia orgânica e tempo respeitoso para as crianças, entregando imagens prontas para cartões, presentes e álbuns de fim de ano.',
    coverImage: '/src/assets/images/category_natal_campanha_1797256867715.jpg',
    // Exemplo com Google Drive: driveImageUrl('SEU_ID_NATAL_1')
    referenceImages: [
      {
        url: '/src/assets/images/category_natal_campanha_1797256867715.jpg',
        caption: 'Sessão de Natal com luz natural e paleta atemporal',
      },
      {
        url: '/src/assets/images/category_ensaios_lifestyle_1797256867698.jpg',
        caption: 'Conexão espontânea entre pais e filhos',
      },
    ],
  },
  {
    id: 'aniversarios',
    indexLabel: '04.',
    label: 'Aniversários',
    shortLabel: 'Aniversários',
    tagline: 'Celebrações íntimas e festas em família',
    description:
      'Do primeiro ano aos encontros em casa ou ao ar livre, registramos os detalhes preparados com carinho, abraços apertados e a alegria compartilhada à mesa.',
    proposalApproach:
      'Acompanhamos o evento com atenção aos detalhes da mesa, interações entre gerações e o momento dos parabéns, mantendo cores fiéis e edição quente.',
    coverImage: '/src/assets/images/category_aniversarios_celebracao_1797256868336.jpg',
    // Exemplo com Google Drive: driveImageUrl('SEU_ID_ANIVERSARIO_1')
    referenceImages: [
      {
        url: '/src/assets/images/category_aniversarios_celebracao_1797256868336.jpg',
        caption: 'Celebração noturna sob luzes quentes e atmosfera acolhedora',
      },
      {
        url: '/src/assets/images/category_natal_campanha_1797256867715.jpg',
        caption: 'Registros afetivos em família com foco em expressões reais',
      },
    ],
  },
  {
    id: 'corporativo',
    indexLabel: '05.',
    label: 'Eventos Corporativos',
    shortLabel: 'Corporativo',
    tagline: 'Congressos, marcas e posicionamento',
    description:
      'Cobertura editorial para conferências, lançamentos, jantares executivos e retratos de liderança, com entrega ágil de prévias para imprensa e redes sociais.',
    proposalApproach:
      'Em eventos corporativos, equilibramos registros institucionais de palco e marca com retratos espontâneos de networking, garantindo entrega rápida para comunicação.',
    coverImage: '/src/assets/images/category_corporativo_evento_1797256868930.jpg',
    // Exemplo com Google Drive: driveImageUrl('SEU_ID_CORPORATIVO_1')
    referenceImages: [
      {
        url: '/src/assets/images/category_corporativo_evento_1797256868930.jpg',
        caption: 'Palestras, plateia e arquitetura em eventos empresariais',
      },
      {
        url: '/src/assets/images/portrait_mariana_photographer_1797256868163.jpg',
        caption: 'Retratos executivos e bastidores com estética editorial',
      },
    ],
  },
];

export const PORTFOLIO_PHOTOS: PortfolioPhoto[] = [
  {
    id: 'casamento-campo-dourado',
    categoryId: 'casamentos',
    categoryLabel: 'Casamentos',
    title: 'Cerimônia ao Entardecer na Fazenda',
    location: 'Feira de Santana, BA',
    year: '2026',
    cameraNote: '35mm · f/1.8 · Luz Natural',
    imageUrl: '/src/assets/images/hero_wedding_light_1797256867608.jpg',
    featured: true,
  },
  {
    id: 'ensaio-campo-silencio',
    categoryId: 'ensaios',
    categoryLabel: 'Ensaios',
    title: 'Ensaio Pré-Wedding em Luz Dourada',
    location: 'Feira de Santana, BA',
    year: '2026',
    cameraNote: '50mm · f/1.4 · Fim de Tarde',
    imageUrl: '/src/assets/images/category_ensaios_lifestyle_1797256867698.jpg',
  },
  {
    id: 'natal-minimalista-familia',
    categoryId: 'natal',
    categoryLabel: 'Campanhas Sazonais / Natal',
    title: 'Edição Limitada de Natal em Estúdio',
    location: 'Santa Mônica, Feira de Santana - BA',
    year: '2025',
    cameraNote: '35mm · f/2.0 · Luz de Janela',
    imageUrl: '/src/assets/images/category_natal_campanha_1797256867715.jpg',
  },
  {
    id: 'aniversario-mesa-jardim',
    categoryId: 'aniversarios',
    categoryLabel: 'Aniversários',
    title: 'Jantar de Celebração no Jardim',
    location: 'SIM, Feira de Santana - BA',
    year: '2026',
    cameraNote: '35mm · f/1.4 · Luz Ambiente',
    imageUrl: '/src/assets/images/category_aniversarios_celebracao_1797256868336.jpg',
  },
  {
    id: 'corporativo-forum-lideranca',
    categoryId: 'corporativo',
    categoryLabel: 'Eventos Corporativos',
    title: 'Fórum Anual de Liderança & Inovação',
    location: 'Kalilândia, Feira de Santana - BA',
    year: '2026',
    cameraNote: '24-70mm · f/2.8 · Editorial',
    imageUrl: '/src/assets/images/category_corporativo_evento_1797256868930.jpg',
  },
  {
    id: 'estudio-retrato-autoral',
    categoryId: 'ensaios',
    categoryLabel: 'Ensaios',
    title: 'Bastidores & Retratos Autorais no Estúdio',
    location: 'Feira de Santana, BA',
    year: '2026',
    cameraNote: '50mm · f/1.8 · Linho & Luz Natural',
    imageUrl: '/src/assets/images/portrait_mariana_photographer_1797256868163.jpg',
  },
];
