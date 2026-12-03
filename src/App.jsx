import { useEffect } from 'react'
import { site } from './config/site.js'
import { useRevelar } from './hooks/useRevelar.js'
import { useRolagem } from './hooks/useRolagem.js'
import { iniciarAnalytics } from './utils/analytics.js'
import Header from './components/Header/Header.jsx'
import Hero from './components/Hero/Hero.jsx'
import Diferenciais from './components/Diferenciais/Diferenciais.jsx'
import Servicos from './components/Servicos/Servicos.jsx'
import Portfolio from './components/Portfolio/Portfolio.jsx'
import Video from './components/Video/Video.jsx'
import Depoimentos from './components/Depoimentos/Depoimentos.jsx'
import ComoFunciona from './components/ComoFunciona/ComoFunciona.jsx'
import Contato from './components/Contato/Contato.jsx'
import Footer from './components/Footer/Footer.jsx'
import FloatingButtons from './components/FloatingButtons/FloatingButtons.jsx'
import './App.css'
import './styles/rolagem.css'

export default function App() {
  useRevelar()
  useRolagem()
  useEffect(() => iniciarAnalytics(), [])

  const exibirDepoimentos = site.depoimentos.exibir

  return (
    <>
      <a href="#conteudo" className="pular-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Diferenciais />
        <Servicos />
        <Portfolio />
        <section
          className={`secao secao--clara processo ${exibirDepoimentos ? '' : 'processo--sem-depoimentos'}`}
          aria-labelledby="video-titulo"
          data-rolagem
        >
          <div className="container processo__grid">
            <Video />
            {exibirDepoimentos && <Depoimentos />}
          </div>
        </section>
        <ComoFunciona />
        <Contato />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  )
}
