import { site } from '../../config/site.js'
import BotaoOrcamento from '../ui/BotaoOrcamento.jsx'
import './Hero.css'

export default function Hero() {
  const { hero } = site
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-titulo">
      <div className="hero__midia">
        <img
          src={hero.imagem.src}
          alt={hero.imagem.alt}
          width={hero.imagem.largura}
          height={hero.imagem.altura}
          fetchPriority="high"
          decoding="async"
        />
        <span className="hero__brilho" aria-hidden="true" />
      </div>

      <div className="container hero__conteudo">
        <p className="eyebrow hero__anim" style={{ '--d': '0ms' }}>
          {hero.sobretitulo}
        </p>
        <h1 id="hero-titulo" className="hero__titulo">
          <span className="hero__anim" style={{ '--d': '90ms' }}>
            {hero.tituloLinha1}
          </span>{' '}
          <span className="hero__anim destaque" style={{ '--d': '180ms' }}>
            {hero.tituloDestaque}
          </span>
        </h1>
        <p className="hero__texto hero__anim" style={{ '--d': '280ms' }}>
          {hero.texto}
        </p>
        <div className="hero__anim" style={{ '--d': '380ms' }}>
          <BotaoOrcamento origem="hero" tamanho="grande">
            {hero.botao}
          </BotaoOrcamento>
        </div>
      </div>
    </section>
  )
}
