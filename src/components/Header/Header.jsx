import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navegacao, site } from '../../config/site.js'
import BotaoOrcamento from '../ui/BotaoOrcamento.jsx'
import './Header.css'

export default function Header() {
  const [rolado, setRolado] = useState(false)
  const [aberto, setAberto] = useState(false)
  const [ativo, setAtivo] = useState('inicio')
  const [escondido, setEscondido] = useState(false)
  const botaoMenu = useRef(null)
  const cabecalho = useRef(null)

  // Fundo sólido após o topo, barra de progresso e ocultação ao rolar para baixo
  useEffect(() => {
    let ultimoY = window.scrollY
    let quadro = 0
    const aoRolar = () => {
      cancelAnimationFrame(quadro)
      quadro = requestAnimationFrame(() => {
        const y = window.scrollY
        const total = document.documentElement.scrollHeight - window.innerHeight
        cabecalho.current?.style.setProperty('--progresso', total > 0 ? (y / total).toFixed(4) : 0)
        setRolado(y > 24)
        if (Math.abs(y - ultimoY) > 6) {
          setEscondido(y > ultimoY && y > 480)
          ultimoY = y
        }
      })
    }
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => {
      window.removeEventListener('scroll', aoRolar)
      cancelAnimationFrame(quadro)
    }
  }, [])

  // Destaca o link da seção visível
  useEffect(() => {
    const secoes = navegacao.map((n) => document.getElementById(n.id)).filter(Boolean)
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => e.isIntersecting && setAtivo(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    secoes.forEach((s) => observador.observe(s))
    return () => observador.disconnect()
  }, [])

  // Menu mobile: trava a rolagem e fecha com Esc
  useEffect(() => {
    document.body.style.overflow = aberto ? 'hidden' : ''
    if (!aberto) return
    const aoTeclar = (e) => {
      if (e.key === 'Escape') {
        setAberto(false)
        botaoMenu.current?.focus()
      }
    }
    const aoRedimensionar = () => window.innerWidth > 900 && setAberto(false)
    document.addEventListener('keydown', aoTeclar)
    window.addEventListener('resize', aoRedimensionar)
    return () => {
      document.removeEventListener('keydown', aoTeclar)
      window.removeEventListener('resize', aoRedimensionar)
    }
  }, [aberto])

  const fechar = () => setAberto(false)

  return (
    <header
      ref={cabecalho}
      className={`header ${rolado || aberto ? 'header--solido' : ''} ${escondido && !aberto ? 'header--escondido' : ''}`}
      onFocus={() => setEscondido(false)}
    >
      <span className="header__progresso" aria-hidden="true" />
      <div className="container header__inner">
        <a href="#inicio" className="header__marca" onClick={fechar} aria-label={`${site.nome} — voltar ao início`}>
          <img src={site.logo.src} alt="" width="52" height="52" className="header__logo" />
          <span className="header__nome">
            <span className="header__titulo">
              JConde <span className="destaque">3D</span>
            </span>
            <span className="header__slogan">{site.slogan}</span>
          </span>
        </a>

        <nav id="menu-principal" className={`header__nav ${aberto ? 'header__nav--aberto' : ''}`} aria-label="Principal">
          <ul className="header__links">
            {navegacao.map((item, i) => (
              <li key={item.id} style={{ '--i': i }}>
                <a
                  href={`#${item.id}`}
                  onClick={fechar}
                  className={ativo === item.id ? 'ativo' : undefined}
                  aria-current={ativo === item.id ? 'location' : undefined}
                >
                  {item.rotulo}
                </a>
              </li>
            ))}
          </ul>
          <BotaoOrcamento origem="menu_mobile" tamanho="grande" className="header__cta-mobile" onClick={fechar} />
        </nav>

        <BotaoOrcamento origem="header" tamanho="pequeno" className="header__cta" />

        <button
          ref={botaoMenu}
          type="button"
          className="header__toggle"
          aria-expanded={aberto}
          aria-controls="menu-principal"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setAberto((v) => !v)}
        >
          {aberto ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
