import { useEffect } from 'react'

/**
 * Observa todos os elementos com a classe .revelar e adiciona .visivel quando entram na tela.
 * Com prefers-reduced-motion, o CSS já exibe os elementos sem animação.
 */
export function useRevelar() {
  useEffect(() => {
    const elementos = document.querySelectorAll('.revelar')
    if (!('IntersectionObserver' in window)) {
      elementos.forEach((el) => el.classList.add('visivel'))
      return
    }
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('visivel')
            observador.unobserve(entrada.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
    elementos.forEach((el) => observador.observe(el))
    return () => observador.disconnect()
  }, [])
}

/** Atraso escalonado para listas (ex.: cartões entrando um após o outro). */
export const atraso = (indice, passo = 90) => ({ '--atraso': `${indice * passo}ms` })
