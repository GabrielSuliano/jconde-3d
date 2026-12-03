import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { linkWhatsAppProduto } from '../../utils/whatsapp.js'
import BotaoOrcamento from '../ui/BotaoOrcamento.jsx'

/**
 * Visualização ampliada usando <dialog> nativo:
 * foco preso no modal, Esc para fechar e retorno do foco ao elemento de origem.
 */
export default function ModalProjeto({ projetos, indice, aoMudar, aoFechar }) {
  const dialogo = useRef(null)
  const toqueInicio = useRef(null)
  const aberto = indice !== null
  const projeto = aberto ? projetos[indice] : null

  useEffect(() => {
    const d = dialogo.current
    if (aberto && !d.open) {
      d.showModal()
      document.documentElement.style.overflow = 'hidden'
    } else if (!aberto && d.open) {
      d.close()
    }
  }, [aberto])

  const navegar = (passo) => aoMudar((indice + passo + projetos.length) % projetos.length)

  const aoTeclar = (e) => {
    if (e.key === 'ArrowRight') navegar(1)
    if (e.key === 'ArrowLeft') navegar(-1)
  }

  const aoFecharDialogo = () => {
    document.documentElement.style.overflow = ''
    aoFechar()
  }

  // Clique no fundo escurecido fecha o modal
  const aoClicar = (e) => {
    if (e.target === dialogo.current) dialogo.current.close()
  }

  const aoTocar = (e) => (toqueInicio.current = e.touches[0].clientX)
  const aoSoltar = (e) => {
    if (toqueInicio.current === null) return
    const dx = e.changedTouches[0].clientX - toqueInicio.current
    if (Math.abs(dx) > 50) navegar(dx < 0 ? 1 : -1)
    toqueInicio.current = null
  }

  return (
    <dialog
      ref={dialogo}
      className="modal"
      aria-labelledby="modal-titulo"
      onClose={aoFecharDialogo}
      onClick={aoClicar}
      onKeyDown={aoTeclar}
    >
      {projeto && (
        <div className="modal__caixa">
          <button type="button" className="modal__fechar" onClick={() => dialogo.current.close()} aria-label="Fechar visualização">
            <X size={22} aria-hidden="true" />
          </button>

          <figure className="modal__figura" onTouchStart={aoTocar} onTouchEnd={aoSoltar}>
            <img
              key={projeto.slug}
              src={projeto.imagem}
              alt={projeto.alt}
              width={projeto.largura}
              height={projeto.altura}
              decoding="async"
            />
            <button type="button" className="modal__nav modal__nav--ant" onClick={() => navegar(-1)} aria-label="Projeto anterior">
              <ChevronLeft size={24} aria-hidden="true" />
            </button>
            <button type="button" className="modal__nav modal__nav--prox" onClick={() => navegar(1)} aria-label="Próximo projeto">
              <ChevronRight size={24} aria-hidden="true" />
            </button>
          </figure>

          <div className="modal__info">
            <p className="modal__contador" aria-live="polite">
              {projeto.categoria} · {indice + 1}/{projetos.length}
            </p>
            <h2 id="modal-titulo">{projeto.nome}</h2>
            <p className="modal__descricao">{projeto.descricao}</p>
            <BotaoOrcamento href={linkWhatsAppProduto(projeto.nome)} origem="modal_portfolio">
              Solicitar orçamento desta peça
            </BotaoOrcamento>
          </div>
        </div>
      )}
    </dialog>
  )
}
