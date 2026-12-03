import { useEffect } from 'react'

/**
 * Animações guiadas pela rolagem.
 * Todo elemento com [data-rolagem] recebe duas variáveis CSS, atualizadas a cada quadro:
 *  --e: entrada (0 quando o topo do elemento aparece no rodapé da tela, 1 quando chega a 35% da altura)
 *  --p: travessia (0 quando o elemento começa a entrar, 1 quando termina de sair pelo topo)
 *  --s: saída (0 enquanto o topo do elemento está na tela, 1 quando ele inteiro passou do topo)
 * O CSS usa essas variáveis em transform, clip-path e opacity.
 * Com movimento reduzido nada é calculado e o CSS usa os valores finais (var(--e, 1)).
 */
export function useRolagem() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const elementos = [...document.querySelectorAll('[data-rolagem]')]
    const visiveis = new Set()
    let quadro = 0

    const limitar = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)

    const atualizar = () => {
      quadro = 0
      const vh = window.innerHeight
      visiveis.forEach((el) => {
        const r = el.getBoundingClientRect()
        const entrada = limitar((vh - r.top) / (vh * 0.65))
        const travessia = limitar((vh - r.top) / (vh + r.height))
        el.style.setProperty('--e', entrada.toFixed(4))
        el.style.setProperty('--p', travessia.toFixed(4))
        el.style.setProperty('--s', limitar(-r.top / r.height).toFixed(4))
      })
    }

    const agendar = () => {
      if (!quadro) quadro = requestAnimationFrame(atualizar)
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => (e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target)))
        agendar()
      },
      { rootMargin: '15% 0px 15% 0px' },
    )

    elementos.forEach((el) => {
      // Estado inicial correto antes do primeiro quadro (evita "pulo")
      el.style.setProperty('--e', '0')
      el.style.setProperty('--p', '0')
      observador.observe(el)
    })

    window.addEventListener('scroll', agendar, { passive: true })
    window.addEventListener('resize', agendar)
    agendar()

    return () => {
      observador.disconnect()
      window.removeEventListener('scroll', agendar)
      window.removeEventListener('resize', agendar)
      cancelAnimationFrame(quadro)
    }
  }, [])
}
