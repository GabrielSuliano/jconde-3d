/**
 * Portfólio de projetos.
 * - Para adicionar: coloque as imagens em public/images/projetos/ (versão completa + "-thumb")
 *   e inclua um novo objeto abaixo.
 * - Para ocultar sem apagar: ativo: false.
 * - marcaTerceiros: true indica peças com logotipos ou personagens de outras marcas.
 *   Avalie com a empresa se essas peças devem ser divulgadas publicamente.
 */
const base = '/images/projetos/'

const projeto = (slug, dados) => ({
  slug,
  imagem: `${base}${slug}.webp`,
  miniatura: `${base}${slug}-thumb.webp`,
  ativo: true,
  marcaTerceiros: false,
  ...dados,
})

export const projetos = [
  projeto('suporte-headset-controle', {
    nome: 'Suporte para headset e controle',
    categoria: 'Suportes',
    descricao: 'Base única para organizar headset e controle no setup, com detalhes em cores personalizadas.',
    alt: 'Suporte impresso em 3D segurando um headset preto e um controle branco',
    largura: 1254,
    altura: 1254,
    marcaTerceiros: true,
  }),
  projeto('luminaria-fe', {
    nome: 'Luminária decorativa religiosa',
    categoria: 'Luminárias',
    descricao: 'Luminária em camadas vazadas com miniaturas e letreiro personalizado.',
    alt: 'Luminária branca iluminada em formato de anjo com miniaturas religiosas',
    largura: 1254,
    altura: 1254,
  }),
  projeto('caneca-personalizada', {
    nome: 'Caneca personalizada com nome',
    categoria: 'Peças personalizadas',
    descricao: 'Caneca impressa em 3D com nome gravado e acessórios combinando.',
    alt: 'Caneca rosa impressa em 3D com nome gravado em relevo',
    largura: 1053,
    altura: 1400,
    marcaTerceiros: true,
  }),
  projeto('presepio-amor', {
    nome: 'Presépio Amor',
    categoria: 'Decoração',
    descricao: 'Letreiro "Amor" com a Sagrada Família integrada, em acabamento pintado à mão.',
    alt: 'Presépio decorativo com a palavra Amor e a Sagrada Família',
    largura: 1280,
    altura: 853,
  }),
  projeto('microfone-personalizado', {
    nome: 'Microfone personalizado',
    categoria: 'Peças personalizadas',
    descricao: 'Miniatura de microfone com cubo de identificação para marcas, eventos e criadores.',
    alt: 'Mão segurando uma miniatura de microfone com cubo branco personalizado',
    largura: 1050,
    altura: 1400,
  }),
  projeto('vasos-natalinos', {
    nome: 'Vasos natalinos',
    categoria: 'Decoração',
    descricao: 'Coleção de vasos temáticos de Natal produzidos em cores sólidas.',
    alt: 'Vasos natalinos de Papai Noel e boneco de neve ao lado de uma impressora 3D',
    largura: 1280,
    altura: 960,
  }),
  projeto('chaveiro-kettlebell-rosa', {
    nome: 'Chaveiro kettlebell rosa',
    categoria: 'Chaveiros',
    descricao: 'Chaveiro em formato de kettlebell com logotipo personalizado — ideal para academias e studios.',
    alt: 'Chaveiro rosa em formato de kettlebell com logotipo',
    largura: 1050,
    altura: 1400,
  }),
  projeto('cenario-feliz-natal', {
    nome: 'Cenário Feliz Natal',
    categoria: 'Decoração',
    descricao: 'Cenário natalino com Papai Noel, rena, árvore e letreiro iluminado.',
    alt: 'Cenário natalino impresso em 3D com Papai Noel, trenó, rena e árvore',
    largura: 1254,
    altura: 1254,
  }),
  projeto('suporte-controles-gamer', {
    nome: 'Suporte para controles gamer',
    categoria: 'Organizadores',
    descricao: 'Organizador vertical para dois controles, compatível com diferentes consoles.',
    alt: 'Suporte vertical para dois controles de videogame',
    largura: 1066,
    altura: 1279,
    marcaTerceiros: true,
  }),
  projeto('presepio-para-colorir', {
    nome: 'Presépio para colorir',
    categoria: 'Presentes criativos',
    descricao: 'Kit de presépio para pintar, pensado para escolas, lembrancinhas e atividades em família.',
    alt: 'Kit de presépio impresso em 3D para colorir com canetas coloridas',
    largura: 1254,
    altura: 1254,
  }),
  projeto('chaveiro-kettlebell-preto', {
    nome: 'Chaveiro kettlebell preto',
    categoria: 'Chaveiros',
    descricao: 'Versão em preto do chaveiro kettlebell, com logotipo em contraste.',
    alt: 'Chaveiro preto em formato de kettlebell pendurado em corrente',
    largura: 1050,
    altura: 1400,
  }),
  projeto('peca-personalizada-automotiva', {
    nome: 'Peça automotiva personalizada',
    categoria: 'Peças personalizadas',
    descricao: 'Peça de acabamento sob medida com emblema aplicado.',
    alt: 'Peça preta impressa em 3D com emblema circular aplicado',
    largura: 1199,
    altura: 1312,
    marcaTerceiros: true,
  }),
].filter((p) => p.ativo)
