/**
 * Categorias de serviço. O campo "icone" usa nomes do Lucide (https://lucide.dev/icons).
 * Para incluir um ícone novo, importe-o também em src/components/Servicos/Servicos.jsx.
 */
export const servicos = [
  {
    id: 'pecas-personalizadas',
    icone: 'Box',
    titulo: 'Peças personalizadas',
    descricao: 'Objetos sob medida a partir da sua ideia, foto de referência ou arquivo 3D.',
  },
  {
    id: 'prototipos',
    icone: 'Settings',
    titulo: 'Protótipos e projetos',
    descricao: 'Modelos para validar forma, encaixe e função antes da produção final.',
  },
  {
    id: 'presentes',
    icone: 'Gift',
    titulo: 'Presentes criativos',
    descricao: 'Lembranças com nome, tema ou data especial para surpreender de verdade.',
  },
  {
    id: 'decoracao',
    icone: 'House',
    titulo: 'Decoração e utilidades',
    descricao: 'Luminárias, organizadores e suportes que unem estética e uso diário.',
  },
]

/** Faixa de diferenciais logo abaixo do hero. Ajuste conforme os serviços realmente prestados. */
export const diferenciais = [
  { icone: 'Target', titulo: 'Precisão', subtitulo: 'e acabamento' },
  { icone: 'Layers', titulo: 'Personalização', subtitulo: 'total' },
  { icone: 'Zap', titulo: 'Produção', subtitulo: 'sob demanda' },
  { icone: 'ShieldCheck', titulo: 'Qualidade', subtitulo: 'e durabilidade' },
]

export const etapas = [
  {
    icone: 'MessageCircleMore',
    titulo: 'Envie sua ideia',
    descricao: 'Compartilhe sua necessidade, uma referência ou o modelo que você já tem.',
  },
  {
    icone: 'Box',
    titulo: 'Analisamos seu projeto',
    descricao: 'Avaliamos possibilidades, material, orçamento e prazo.',
  },
  {
    icone: 'PackageCheck',
    titulo: 'Produzimos sua peça',
    descricao: 'Após a aprovação, a peça é produzida conforme as condições combinadas.',
  },
]
