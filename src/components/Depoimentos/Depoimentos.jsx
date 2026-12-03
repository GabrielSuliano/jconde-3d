import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { depoimentos } from '../../data/depoimentos.js'
import './Depoimentos.css'

const INTERVALO = 7000

export default function Depoimentos() {
  const [atual, setAtual] = useState(0)
  const [pausado, setPausado] = useState(false)
  const toqueInicio = useRef(null)
  const total = depoimentos.length

  const ir = (i) => setAtual((i + total) % total)

  // Avanço automático discreto; pausa com mouse/foco e com movimento reduzido
  useEffect(() => {
    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (pausado || reduzido || total < 2) return
    const id = setTimeout(() => setAtual((a) => (a + 1) % total), INTERVALO)
    return () => clearTimeout(id)
  }, [atual, pausado, total])

  if (!total) return null

  const aoTocar = (e) => (toqueInicio.current = e.touches[0].clientX)
  const aoSoltar = (e) => {
    if (toqueInicio.current === null) return
    const dx = e.changedTouches[0].clientX - toqueInicio.current
    if (Math.abs(dx) > 45) ir(atual + (dx < 0 ? 1 : -1))
    toqueInicio.current = null
  }

  const temExemplo = depoimentos.some((d) => d.exemplo)

  return (
    <div
      id="depoimentos"
      className="depoimentos"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
    >
      <div className="revelar">
        <h2 id="depoimentos-titulo">
          O que dizem <span className="destaque">nossos clientes</span>
        </h2>
        {temExemplo && (
          <p className="depoimentos__aviso">Textos demonstrativos — serão substituídos por avaliações reais.</p>
        )}
      </div>

      <div
        className="depoimentos__carrossel revelar"
        style={{ '--atraso': '120ms' }}
        aria-roledescription="carrossel"
        aria-labelledby="depoimentos-titulo"
      >
        <button type="button" className="btn-seta" onClick={() => ir(atual - 1)} aria-label="Depoimento anterior">
          <ChevronLeft size={20} aria-hidden="true" />
        </button>

        <div className="depoimentos__janela" onTouchStart={aoTocar} onTouchEnd={aoSoltar} aria-live={pausado ? 'polite' : 'off'}>
          {depoimentos.map((d, i) => (
            <figure
              key={i}
              className={`depoimento ${i === atual ? 'depoimento--ativo' : ''}`}
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${total}`}
              aria-hidden={i !== atual}
            >
              <Quote className="depoimento__aspas" size={34} fill="currentColor" strokeWidth={0} aria-hidden="true" />
              <blockquote>
                <p>“{d.texto}”</p>
              </blockquote>
              <div className="depoimento__estrelas" role="img" aria-label={`Avaliação: ${d.nota} de 5 estrelas`}>
                {Array.from({ length: 5 }, (_, k) => (
                  <Star key={k} style={{ '--k': k }} size={18} fill={k < d.nota ? 'currentColor' : 'none'} strokeWidth={1.5} aria-hidden="true" />
                ))}
              </div>
              <figcaption>
                <strong>{d.nome}</strong>
                {d.contexto && <span> · {d.contexto}</span>}
                {d.exemplo && <span className="depoimento__selo">Exemplo</span>}
              </figcaption>
            </figure>
          ))}
        </div>

        <button type="button" className="btn-seta" onClick={() => ir(atual + 1)} aria-label="Próximo depoimento">
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="indicadores depoimentos__indicadores" role="group" aria-label="Escolher depoimento">
        {depoimentos.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Depoimento ${i + 1} de ${total}`}
            aria-current={i === atual ? 'true' : undefined}
            onClick={() => ir(i)}
          />
        ))}
      </div>
    </div>
  )
}
