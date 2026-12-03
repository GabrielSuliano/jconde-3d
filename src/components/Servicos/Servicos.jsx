import { ArrowRight } from 'lucide-react'
import { servicos } from '../../data/servicos.js'
import { atraso } from '../../hooks/useRevelar.js'
import { linkWhatsAppServico } from '../../utils/whatsapp.js'
import { registrarEvento } from '../../utils/analytics.js'
import Icone from '../ui/Icone.jsx'
import './Servicos.css'

export default function Servicos() {
  return (
    <section id="servicos" className="secao secao--clara servicos" aria-labelledby="servicos-titulo" data-rolagem>
      <div className="container servicos__grid">
        <header className="servicos__cabecalho revelar">
          <p className="eyebrow">Nossos serviços</p>
          <h2 id="servicos-titulo">
            Soluções em <span className="destaque">impressão 3D</span>
          </h2>
          <p>
            Atendemos projetos pessoais, profissionais e corporativos com foco em funcionalidade, criatividade e
            qualidade.
          </p>
        </header>

        <ul className="servicos__lista">
          {servicos.map((s, i) => (
            <li key={s.id} className="revelar revelar--escala" style={{ ...atraso(i, 110), '--i': i }}>
              <article className="servico">
                <Icone nome={s.icone} size={40} strokeWidth={1.5} className="servico__icone desenhar" />
                <h3>{s.titulo}</h3>
                <p>{s.descricao}</p>
                <a
                  href={linkWhatsAppServico(s.titulo.toLowerCase())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="servico__link"
                  onClick={() => registrarEvento('solicitar_orcamento', { origem: 'servico', item: s.id })}
                >
                  Solicitar orçamento
                  <ArrowRight size={16} aria-hidden="true" />
                  <span className="sr-only"> de {s.titulo} pelo WhatsApp (abre em nova aba)</span>
                </a>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
