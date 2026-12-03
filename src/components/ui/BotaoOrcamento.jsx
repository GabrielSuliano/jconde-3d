import { ArrowRight } from 'lucide-react'
import { linkWhatsApp } from '../../utils/whatsapp.js'
import { registrarEvento } from '../../utils/analytics.js'
import { IconeWhatsApp } from './IconesMarca.jsx'

/**
 * Botão padrão de "Solicitar orçamento" que abre o WhatsApp com mensagem pré-preenchida.
 * @param {string} origem Identifica a seção do clique (usado apenas no Analytics).
 */
export default function BotaoOrcamento({
  children = 'Solicitar orçamento',
  mensagem,
  href,
  origem = 'geral',
  tamanho,
  className = '',
  ...props
}) {
  const classes = ['btn', tamanho && `btn--${tamanho}`, className].filter(Boolean).join(' ')
  return (
    <a
      className={classes}
      href={href ?? linkWhatsApp(mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => registrarEvento('solicitar_orcamento', { origem })}
      {...props}
    >
      <IconeWhatsApp />
      <span>{children}</span>
      <ArrowRight className="btn__seta" size={18} strokeWidth={2.25} aria-hidden="true" />
      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
    </a>
  )
}
