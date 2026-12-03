import { site } from '../config/site.js'

/**
 * Integração opcional com Google Analytics 4.
 * Nada é carregado nem registrado enquanto `site.analytics.ativo` for false
 * ou não houver measurementId configurado.
 * Os eventos não incluem dados pessoais — apenas a origem do clique e o nome do item.
 */
let iniciado = false

export function iniciarAnalytics() {
  const { ativo, measurementId } = site.analytics
  if (iniciado || !ativo || !measurementId || typeof window === 'undefined') return
  iniciado = true

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  document.head.appendChild(script)

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', measurementId, { anonymize_ip: true })
}

/**
 * Registra um evento. Exemplos de nomes usados no site:
 * clique_whatsapp, clique_instagram, solicitar_orcamento,
 * portfolio_interacao, video_play.
 */
export function registrarEvento(nome, parametros = {}) {
  if (!iniciado || typeof window.gtag !== 'function') return
  window.gtag('event', nome, parametros)
}
