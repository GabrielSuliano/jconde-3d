import { useState } from 'react'
import { Play } from 'lucide-react'
import { site } from '../../config/site.js'
import { registrarEvento } from '../../utils/analytics.js'
import './Video.css'

/**
 * Player em modo "fachada": até o visitante clicar, só a imagem de capa é carregada.
 * Suporta MP4 próprio ou vídeo do YouTube (configurado em src/config/site.js).
 */
export default function Video({ compacto = false }) {
  const { video } = site
  const [ativo, setAtivo] = useState(false)

  const iniciar = () => {
    setAtivo(true)
    registrarEvento('video_play', { tipo: video.tipo })
  }

  return (
    <div className={`video ${compacto ? 'video--compacto' : ''}`}>
      <div className="video__texto revelar">
        <p className="eyebrow">Processo</p>
        <h2 id="video-titulo">
          {video.titulo} <span className="destaque">{video.tituloDestaque}</span>
        </h2>
        <p>{video.texto}</p>
      </div>

      <div className="video__moldura revelar revelar--escala" style={{ '--proporcao': video.proporcao, '--atraso': '120ms' }}>
        {!ativo ? (
          <button type="button" className="video__capa" onClick={iniciar}>
            <img src={video.capa} alt="" loading="lazy" decoding="async" width="478" height="850" />
            <span className="video__play" aria-hidden="true">
              <Play size={30} fill="currentColor" />
            </span>
            <span className="sr-only">Reproduzir vídeo: {video.descricao}</span>
          </button>
        ) : video.tipo === 'youtube' && video.youtubeId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.descricao}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video src={video.src} poster={video.capa} controls autoPlay playsInline preload="metadata" aria-label={video.descricao}>
            Seu navegador não suporta vídeo em HTML5.
          </video>
        )}
      </div>
    </div>
  )
}
