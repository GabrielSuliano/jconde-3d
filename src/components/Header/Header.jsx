import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navegacao, site } from '../../config/site.js'
import BotaoOrcamento from '../ui/BotaoOrcamento.jsx'
import './Header.css'

export default function Header() {
  const [rolado, setRolado] = useState(false)
  const [aberto, setAberto] = useState(false)
  const [ativo, setAtivo] = useState('inicio')
  const botaoMenu = useRef(null)

  // Fundo sólido após sair do topo
  useEffect(() => {
    const aoRolar = () => setRolado(window.scrollY > 24)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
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
    <header className={`header ${rolado || aberto ? 'header--solido' : ''}`}>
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
