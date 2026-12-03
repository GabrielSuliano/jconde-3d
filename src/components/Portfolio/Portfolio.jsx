import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import { projetos } from '../../data/projetos.js'
import { linkWhatsAppProduto } from '../../utils/whatsapp.js'
import { registrarEvento } from '../../utils/analytics.js'
import ModalProjeto from './ModalProjeto.jsx'
import './Portfolio.css'

export default function Portfolio() {
  const trilho = useRef(null)
  const [pagina, setPagina] = useState(0)
  const [totalPaginas, setTotalPaginas] = useState(1)
  const [aberto, setAberto] = useState(null) // índice do projeto no modal

  const medir = useCallback(() => {
    const el = trilho.current
    if (!el) return
    const paginas = Math.max(1, Math.ceil((el.scrollWidth - 4) / el.clientWidth))
    const noFim = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    setTotalPaginas(paginas)
    setPagina(noFim ? paginas - 1 : Math.round(el.scrollLeft / el.clientWidth))
  }, [])

  useEffect(() => {
    const el = trilho.current
    medir()
    let quadro = 0
    const aoRolar = () => {
      cancelAnimationFrame(quadro)
      quadro = requestAnimationFrame(medir)
    }
    el.addEventListener('scroll', aoRolar, { passive: true })
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', aoRolar)
      ro.disconnect()
      cancelAnimationFrame(quadro)
    }
  }, [medir])

  const irPara = (p) => {
    const el = trilho.current
    const alvo = Math.max(0, Math.min(p, totalPaginas - 1))
    el.scrollTo({ left: alvo * el.clientWidth, behavior: 'smooth' })
    registrarEvento('portfolio_interacao', { acao: 'navegar' })
  }

  const abrir = (i) => {
    setAberto(i)
    registrarEvento('portfolio_interacao', { acao: 'ampliar', item: projetos[i].slug })
  }

  return (
    <section id="projetos" className="secao secao--escura portfolio" aria-labelledby="portfolio-titulo" data-rolagem>
      <div className="container">
        <header className="portfolio__cabecalho revelar">
          <p className="eyebrow">Projetos</p>
          <h2 id="portfolio-titulo">
            Veja alguns dos nossos <span className="destaque">trabalhos</span>
          </h2>
          <div className="portfolio__setas">
            <button
              type="button"
              className="btn-seta"
              onClick={() => irPara(pagina - 1)}
              disabled={pagina === 0}
              aria-label="Projetos anteriores"
              aria-controls="portfolio-trilho"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn-seta"
              onClick={() => irPara(pagina + 1)}
              disabled={pagina >= totalPaginas - 1}
              aria-label="Próximos projetos"
              aria-controls="portfolio-trilho"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </header>
      </div>

      <div className="container portfolio__janela revelar">
        <ul
          id="portfolio-trilho"
          ref={trilho}
          className="portfolio__trilho"
          aria-roledescription="carrossel"
          aria-label="Galeria de projetos"
          tabIndex={-1}
        >
          {projetos.map((p, i) => (
            <li
              key={p.slug}
              className="projeto"
              style={{ '--i': Math.min(i, 6) }}
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${projetos.length}`}
            >
              <button type="button" className="projeto__imagem" onClick={() => abrir(i)}>
                <img
                  src={p.miniatura}
                  alt={p.alt}
                  width="640"
                  height="800"
                  loading="lazy"
                  decoding="async"
                />
                <span className="projeto__zoom" aria-hidden="true">
                  <ZoomIn size={20} />
                </span>
                <span className="sr-only">Ampliar foto: {p.nome}</span>
              </button>
              <div className="projeto__info">
                <p className="projeto__categoria">{p.categoria}</p>
                <h3 className="projeto__nome">{p.nome}</h3>
                <a
                  className="projeto__orcamento"
                  href={linkWhatsAppProduto(p.nome)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => registrarEvento('solicitar_orcamento', { origem: 'portfolio', item: p.slug })}
                >
                  Orçar esta peça <ArrowRight size={15} aria-hidden="true" />
                  <span className="sr-only"> — {p.nome}, pelo WhatsApp (abre em nova aba)</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {totalPaginas > 1 && (
        <div className="indicadores portfolio__indicadores" role="group" aria-label="Páginas da galeria">
          {Array.from({ length: totalPaginas }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Página ${i + 1} de ${totalPaginas}`}
              aria-current={i === pagina ? 'true' : undefined}
              onClick={() => irPara(i)}
            />
          ))}
        </div>
      )}

      <ModalProjeto
        projetos={projetos}
        indice={aberto}
        aoMudar={setAberto}
        aoFechar={() => setAberto(null)}
      />
    </section>
  )
}
