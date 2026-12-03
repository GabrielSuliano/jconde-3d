import { diferenciais } from '../../data/servicos.js'
import { atraso } from '../../hooks/useRevelar.js'
import Icone from '../ui/Icone.jsx'
import './Diferenciais.css'

export default function Diferenciais() {
  return (
    <section className="diferenciais" aria-label="Diferenciais" data-rolagem>
      <ul className="container diferenciais__lista">
        {diferenciais.map((d, i) => (
          <li key={d.titulo} className="diferenciais__item revelar" style={{ ...atraso(i, 80), '--i': i }}>
            <Icone nome={d.icone} size={30} strokeWidth={1.75} className="diferenciais__icone desenhar" />
            <p>
              <strong>{d.titulo}</strong> {d.subtitulo}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
