import { navegacao, site } from '../../config/site.js'
import { linkWhatsApp } from '../../utils/whatsapp.js'
import { registrarEvento } from '../../utils/analytics.js'
import { IconeInstagram, IconeWhatsApp } from '../ui/IconesMarca.jsx'
import './Footer.css'

// Ano atualizado automaticamente a cada carregamento da página
const ANO_ATUAL = new Date().getFullYear()

export default function Footer() {
  const { contato, creditoDesenvolvimento: credito } = site

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__marca">
          <img
            src={site.logo.completa}
            srcSet={`${site.logo.completa} 280w, ${site.logo.completa2x} 560w`}
            sizes="132px"
            alt={site.logo.alt}
            width="280"
            height="280"
            loading="lazy"
          />
          <p>{site.descricaoRodape}</p>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="footer__titulo">Navegação</h2>
          <ul className="footer__lista">
            {navegacao.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`}>{n.rotulo}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer__titulo">Contato</h2>
          <ul className="footer__lista footer__contato">
            <li>
              <a
                href={linkWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => registrarEvento('clique_whatsapp', { origem: 'rodape' })}
              >
                <IconeWhatsApp />
                {contato.whatsappExibicao}
                <span className="sr-only"> no WhatsApp (abre em nova aba)</span>
              </a>
            </li>
            <li>
              <a
                href={contato.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => registrarEvento('clique_instagram', { origem: 'rodape' })}
              >
                <IconeInstagram />@{contato.instagramUsuario}
                <span className="sr-only"> no Instagram (abre em nova aba)</span>
              </a>
            </li>
            {contato.email && (
              <li>
                <a href={`mailto:${contato.email}`}>{contato.email}</a>
              </li>
            )}
            {contato.cidade && <li>{contato.cidade}</li>}
          </ul>
        </div>
      </div>

      <div className="container footer__base">
        <p>
          © {ANO_ATUAL} {site.nome}. Todos os direitos reservados.
        </p>
        <p className="footer__credito">
          Desenvolvido por{' '}
          {credito.url ? (
            <a href={credito.url} target="_blank" rel="noopener noreferrer">
              {credito.nome}
            </a>
          ) : (
            credito.nome
          )}
        </p>
      </div>
    </footer>
  )
}
