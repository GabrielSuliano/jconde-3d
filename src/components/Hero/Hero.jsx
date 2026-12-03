import { Fragment, useEffect, useRef } from 'react'
import { site } from '../../config/site.js'
import BotaoOrcamento from '../ui/BotaoOrcamento.jsx'
import './Hero.css'

/** Divide o texto em palavras para a entrada escalonada do título. */
function Palavras({ texto, inicio = 0 }) {
  const palavras = texto.split(' ')
  return palavras.map((p, i) => (
    <Fragment key={i}>
      <span className="hero__palavra" style={{ '--d': `${(inicio + i) * 70}ms` }}>
        <span>{p}</span>
      </span>
      {i < palavras.length - 1 && ' '}
    </Fragment>
  ))
}

export default function Hero() {
  const { hero } = site
  const midia = useRef(null)

  // Parallax suave da foto ao rolar (desativado com movimento reduzido)
  useEffect(() => {
    const el = midia.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let quadro = 0
    const aoRolar = () => {
      cancelAnimationFrame(quadro)
      quadro = requestAnimationFrame(() => {
        const y = window.scrollY
        if (y < window.innerHeight * 1.2) el.style.setProperty('--parallax', `${y * 0.18}px`)
      })
    }
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => {
      window.removeEventListener('scroll', aoRolar)
      cancelAnimationFrame(quadro)
    }
  }, [])

  const palavrasLinha1 = hero.tituloLinha1.split(' ').length

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-titulo" data-rolagem>
      <div className="hero__midia" ref={midia}>
        {/* A foto é "impressa" camada por camada, de baixo para cima */}
        <div className="hero__impressao">
          <img
            src={hero.imagem.src}
            alt={hero.imagem.alt}
            width={hero.imagem.largura}
            height={hero.imagem.altura}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <span className="hero__camada" aria-hidden="true" />
        <span className="hero__brilho" aria-hidden="true" />
      </div>

      <div className="container hero__conteudo">
        <p className="eyebrow hero__anim" style={{ '--d': '0ms' }}>
          {hero.sobretitulo}
        </p>
        <h1 id="hero-titulo" className="hero__titulo">
          <span className="hero__linha">
            <Palavras texto={hero.tituloLinha1} inicio={1} />
          </span>
          <span className="hero__linha destaque">
            <Palavras texto={hero.tituloDestaque} inicio={palavrasLinha1 + 1} />
          </span>
        </h1>
        <p className="hero__texto hero__anim" style={{ '--d': '520ms' }}>
          {hero.texto}
        </p>
        <div className="hero__anim" style={{ '--d': '640ms' }}>
          <BotaoOrcamento origem="hero" tamanho="grande" className="btn--brilho">
            {hero.botao}
          </BotaoOrcamento>
        </div>
      </div>

      <a href="#servicos" className="hero__rolar hero__anim" style={{ '--d': '1400ms' }} aria-label="Rolar para os serviços">
        <span aria-hidden="true" />
      </a>
    </section>
  )
}
