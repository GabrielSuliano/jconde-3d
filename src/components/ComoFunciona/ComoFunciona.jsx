import { ArrowRight } from 'lucide-react'
import { etapas } from '../../data/servicos.js'
import { atraso } from '../../hooks/useRevelar.js'
import Icone from '../ui/Icone.jsx'
import './ComoFunciona.css'

export default function ComoFunciona() {
  return (
    <section className="como-funciona" aria-labelledby="como-titulo" data-rolagem>
      <div className="container como-funciona__grid">
        <h2 id="como-titulo" className="revelar">
          Como <span className="destaque">funciona?</span>
        </h2>

        <ol className="etapas">
          <li className="etapas__linha" aria-hidden="true" />
          {etapas.map((e, i) => (
            <li key={e.titulo} className="etapa revelar" style={{ ...atraso(i, 140), '--i': i }}>
              <div className="etapa__topo">
                <span className="etapa__numero" aria-hidden="true">
                  {i + 1}
                </span>
                <Icone nome={e.icone} size={30} strokeWidth={1.6} className="etapa__icone desenhar" />
              </div>
              <h3>
                <span className="sr-only">Etapa {i + 1}: </span>
                {e.titulo}
              </h3>
              <p>{e.descricao}</p>
              {i < etapas.length - 1 && <ArrowRight className="etapa__seta" size={26} strokeWidth={1.6} aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
