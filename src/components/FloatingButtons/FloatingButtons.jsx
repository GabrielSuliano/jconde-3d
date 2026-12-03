import { useEffect, useState } from 'react'
import { site } from '../../config/site.js'
import { linkWhatsApp } from '../../utils/whatsapp.js'
import { registrarEvento } from '../../utils/analytics.js'
import { IconeInstagram, IconeWhatsApp } from '../ui/IconesMarca.jsx'
import './FloatingButtons.css'

export default function FloatingButtons() {
  // Aparecem depois que o visitante passa do botão principal do topo
  const [visivel, setVisivel] = useState(false)
  useEffect(() => {
    const aoRolar = () => setVisivel(window.scrollY > window.innerHeight * 0.45)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  return (
    <div className={`flutuantes ${visivel ? 'flutuantes--visiveis' : ''}`} role="complementary" aria-label="Contato rápido">
      <a
        className="flutuante flutuante--whatsapp"
        href={linkWhatsApp()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar no WhatsApp (abre em nova aba)"
        onClick={() => registrarEvento('clique_whatsapp', { origem: 'flutuante' })}
      >
        <IconeWhatsApp className="flutuante__icone" />
        <span className="flutuante__dica" aria-hidden="true">
          WhatsApp
        </span>
      </a>
      <a
        className="flutuante flutuante--instagram"
        href={site.contato.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Instagram @${site.contato.instagramUsuario} (abre em nova aba)`}
        onClick={() => registrarEvento('clique_instagram', { origem: 'flutuante' })}
      >
        <IconeInstagram className="flutuante__icone" />
        <span className="flutuante__dica" aria-hidden="true">
          @{site.contato.instagramUsuario}
        </span>
      </a>
    </div>
  )
}
