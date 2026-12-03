/**
 * Configuração central do site da JConde 3D.
 * Todas as informações comerciais, links e textos editáveis ficam aqui.
 * Itens marcados com "PENDENTE" ainda precisam ser confirmados com a empresa.
 */

export const site = {
  nome: 'JConde 3D',
  slogan: 'Impressão 3D personalizada',
  descricaoCurta:
    'Peças exclusivas, protótipos funcionais e soluções sob medida em impressão 3D.',
  descricaoRodape:
    'Estúdio de impressão 3D dedicado a peças personalizadas, protótipos, presentes e utilidades produzidos sob medida.',

  // PENDENTE: definir domínio final. Usado em canonical, Open Graph e sitemap.
  url: '',

  logo: {
    // Versão original (fundo branco) — usada em compartilhamentos e dados estruturados
    src: 'images/logo/logo_256.webp',
    srcGrande: 'images/logo/logo_512.webp',
    // Versões para fundo escuro, sem disco branco
    marca: 'images/logo/logo-escura-marca-160.webp',
    marca2x: 'images/logo/logo-escura-marca-320.webp',
    completa: 'images/logo/logo-escura-280.webp',
    completa2x: 'images/logo/logo-escura-560.webp',
    alt: 'Logomarca JConde 3D',
  },

  contato: {
    // Número no formato internacional, apenas dígitos (55 + DDD + número).
    whatsapp: '5511971166458',
    whatsappExibicao: '(11) 97116-6458',
    instagramUsuario: 'jconde3d',
    instagramUrl: 'https://www.instagram.com/jconde3d/',
    // PENDENTE: preencher apenas com dados confirmados pela empresa.
    email: '',
    cidade: '',
    regiaoAtendida: '',
  },

  mensagensWhatsApp: {
    padrao:
      'Olá! Conheci a JConde 3D pelo site e gostaria de solicitar um orçamento para impressão 3D personalizada.',
    produto: (nome) =>
      `Olá! Conheci a JConde 3D pelo site e gostaria de solicitar um orçamento para o produto ${nome}.`,
    servico: (nome) =>
      `Olá! Conheci a JConde 3D pelo site e tenho interesse no serviço de ${nome}. Gostaria de solicitar um orçamento.`,
  },

  navegacao: [
    { id: 'inicio', rotulo: 'Início' },
    { id: 'servicos', rotulo: 'Serviços' },
    { id: 'projetos', rotulo: 'Projetos' },
    { id: 'depoimentos', rotulo: 'Depoimentos' },
    { id: 'contato', rotulo: 'Contato' },
  ],

  hero: {
    sobretitulo: 'Impressão 3D personalizada',
    tituloLinha1: 'Da ideia ao',
    tituloDestaque: 'objeto real',
    texto:
      'Peças exclusivas, protótipos funcionais e soluções sob medida para transformar suas ideias em realidade.',
    botao: 'Solicitar orçamento',
    imagem: {
      src: 'images/hero/impressora-3d-hero.webp',
      alt: 'Impressora 3D produzindo um vaso rosa em camadas',
      largura: 1208,
      altura: 778,
      // A imagem atual vem do protótipo aprovado. Substituir por foto real da empresa.
      ilustrativa: true,
    },
  },

  video: {
    titulo: 'Veja como suas ideias',
    tituloDestaque: 'ganham forma',
    texto:
      'Acompanhe um pouco da rotina de produção: do fatiamento do modelo à peça finalizada na mesa da impressora.',
    // tipo: 'mp4' | 'youtube'
    tipo: 'mp4',
    src: 'videos/jconde-3d-processo.mp4',
    youtubeId: '', // ex.: 'dQw4w9WgXcQ' quando tipo = 'youtube'
    capa: 'videos/jconde-3d-processo-capa.webp',
    proporcao: '9 / 16', // '16 / 9' para vídeos horizontais
    descricao: 'Vídeo do processo de impressão 3D da JConde 3D',
  },

  depoimentos: {
    // Defina como false para ocultar a seção até existirem avaliações reais.
    exibir: true,
  },

  cta: {
    titulo: 'Vamos transformar sua ideia',
    tituloDestaque: 'em realidade?',
    texto:
      'Conte o que você precisa — uma referência, uma foto ou um arquivo 3D já ajudam. Respondemos com as possibilidades, o material indicado e o orçamento.',
    botao: 'Solicitar orçamento pelo WhatsApp',
  },

  analytics: {
    // Google Analytics 4: permanece desativado até a definição da política de privacidade.
    ativo: false,
    measurementId: '', // ex.: 'G-XXXXXXXXXX'
  },

  creditoDesenvolvimento: {
    nome: 'Plantel Labs',
    url: '',
  },
}

/** Itens de menu visíveis (oculta "Depoimentos" quando a seção estiver desativada). */
export const navegacao = site.navegacao.filter((item) => item.id !== 'depoimentos' || site.depoimentos.exibir)
