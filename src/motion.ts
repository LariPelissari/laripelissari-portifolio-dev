import { useEffect, useRef } from 'react'


/** Anima todo elemento com data-reveal quando ele entra na tela (e rearma quando sai por baixo). */
export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement
          if (entry.isIntersecting) el.dataset.shown = ''
          else if (entry.boundingClientRect.top > window.innerHeight * 0.88) delete el.dataset.shown
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

/**
 * Baralho: os cards têm a mesma altura e grudam quase no mesmo ponto; cada novo card sobe por cima
 * do anterior, que encolhe e escurece devagar. Se a tela for baixa demais para um card inteiro,
 * ou o movimento reduzido estiver ligado, a lista fica comum.
 */
export function useDeck(key: string) {
  const ref = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const list = ref.current
    if (!list) return
    const items = Array.from(list.children) as HTMLElement[]
    const cards = items.map((li) => li.firstElementChild as HTMLElement)
    const n = items.length
    const TOP = 80 // abaixo da barra de navegação
    let STEP = 10 // quanto cada card coberto aparece acima do seguinte
    const SHOWN = 3 // quantos cards cobertos ficam visíveis
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let pin = items.map(() => TOP + SHOWN * STEP) // todos grudam no mesmo ponto
    const depth = items.map(() => 0)
    let enabled = false
    let frame = 0
    let last = 0
    let height = 0

    const reset = () => {
      cards.forEach((card) => {
        card.style.minHeight = ''
        card.style.transform = ''
        card.style.removeProperty('--dim')
      })
      items.forEach((li) => { li.style.top = ''; li.style.marginBottom = '' })
      list.classList.remove('deck-on')
      depth.fill(0)
    }

    const layout = () => {
      reset()
      enabled = false
      STEP = window.innerWidth < 768 ? 7 : 10 // pilha mais baixa no celular
      pin = items.map(() => TOP + SHOWN * STEP)
      if (motion.matches || n < 2) return
      height = Math.max(...cards.map((card) => card.offsetHeight))
      if (height + pin[0] + 16 > window.innerHeight) return // não cabe: lista comum
      enabled = true
      list.classList.add('deck-on')
      cards.forEach((card) => { card.style.minHeight = `${height}px` })
      items.forEach((li, i) => { li.style.top = `${pin[i]}px` })
      schedule()
    }

    const update = (time: number) => {
      frame = 0
      if (!enabled) return
      const dt = last ? Math.min((time - last) / 1000, 0.05) : 0.016
      last = time
      const ease = 1 - Math.exp(-dt / 0.14) // aproximação gradual, igual em qualquer taxa de quadros
      // quanto cada card já cobriu o anterior (0 a 1)
      const cover = items.map((li, i) => {
        if (i === 0) return 0
        const from = pin[i - 1] + height // tocando a base do card anterior
        const to = pin[i] // encaixado
        return Math.min(Math.max((from - li.getBoundingClientRect().top) / (from - to), 0), 1)
      })
      let moving = false
      let above = 0
      for (let i = n - 1; i >= 0; i--) {
        const gap = above - depth[i]
        depth[i] += gap * ease
        if (Math.abs(gap) > 0.002) moving = true
        // o card coberto sobe um pouco e encolhe, deixando só a borda dos últimos à mostra
        const d = depth[i]
        cards[i].style.transform = d > 0.001 ? `translateY(${-Math.min(d, SHOWN) * STEP}px) scale(${1 - Math.min(d * 0.035, 0.1)})` : ''
        cards[i].style.setProperty('--dim', String(Math.min(depth[i] * 0.22, 0.6)))
        above += cover[i]
      }
      if (moving) schedule()
      else last = 0
    }

    function schedule() { frame ||= requestAnimationFrame(update) }

    // navegação por teclado: leva o card focado até a posição de destaque
    const onFocus = (event: FocusEvent) => {
      const target = event.target as HTMLElement
      if (!enabled || !target.matches(':focus-visible')) return
      const index = items.findIndex((li) => li.contains(target))
      if (index < 0) return
      const gap = parseFloat(getComputedStyle(items[1]).marginTop)
      let y = list.getBoundingClientRect().top + window.scrollY
      for (let k = 0; k < index; k++) y += items[k].offsetHeight + Math.max(parseFloat(items[k].style.marginBottom || '0'), gap) // margens verticais se fundem
      window.scrollTo({ top: y - pin[index] })
    }

    let timer = 0
    const relayout = () => { clearTimeout(timer); timer = window.setTimeout(layout, 120) }

    layout()
    document.fonts?.ready.then(layout)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', relayout)
    list.addEventListener('load', relayout, true) // imagens carregando mudam a altura
    list.addEventListener('focusin', onFocus)
    motion.addEventListener('change', layout)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', relayout)
      list.removeEventListener('load', relayout, true)
      list.removeEventListener('focusin', onFocus)
      motion.removeEventListener('change', layout)
    }
  }, [key])

  return ref
}
