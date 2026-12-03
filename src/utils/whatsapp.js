import { site } from '../config/site.js'

/**
 * Monta um link oficial do WhatsApp (wa.me) com a mensagem codificada.
 * @param {string} [mensagem] Texto da mensagem; usa a mensagem padrão quando omitido.
 */
export function linkWhatsApp(mensagem = site.mensagensWhatsApp.padrao) {
  const numero = site.contato.whatsapp.replace(/\D/g, '')
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`
}

export const linkWhatsAppProduto = (nome) => linkWhatsApp(site.mensagensWhatsApp.produto(nome))

export const linkWhatsAppServico = (nome) => linkWhatsApp(site.mensagensWhatsApp.servico(nome))
