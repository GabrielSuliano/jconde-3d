import { site } from '../../config/site.js'
import BotaoOrcamento from '../ui/BotaoOrcamento.jsx'
import './Contato.css'

export default function Contato() {
  const { cta } = site
  return (
    <section id="contato" className="contato" aria-labelledby="contato-titulo" data-rolagem>
      <div className="contato__filamento" aria-hidden="true" />
      <p className="contato__faixa" aria-hidden="true">
        <span>Peças personalizadas · Protótipos · Presentes criativos · Decoração · Impressão 3D sob medida · </span>
        <span>Peças personalizadas · Protótipos · Presentes criativos · Decoração · Impressão 3D sob medida · </span>
      </p>
      <div className="container contato__inner">
        <div className="contato__texto revelar">
          <h2 id="contato-titulo">
            {cta.titulo} <span className="destaque">{cta.tituloDestaque}</span>
          </h2>
          <p>{cta.texto}</p>
        </div>
        <div className="contato__acao revelar" style={{ '--atraso': '150ms' }}>
          <BotaoOrcamento origem="cta_final" tamanho="grande">
            {cta.botao}
          </BotaoOrcamento>
          <p className="contato__fone">
            ou chame direto: <strong>{site.contato.whatsappExibicao}</strong>
          </p>
        </div>
      </div>
    </section>
  )
}
