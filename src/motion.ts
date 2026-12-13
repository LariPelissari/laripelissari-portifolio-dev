import { useEffect, useRef } from 'react'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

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
 * Baralho: cada item da lista gruda no topo e o seguinte sobe por cima dele.
 * Os cards cobertos encolhem e escurecem aos poucos.
 */
export function useDeck(key: string) {
  const ref = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const list = ref.current
    if (!list || reduced()) return
    const items = Array.from(list.children) as HTMLElement[]
    const cards = items.map((li) => li.firstElementChild as HTMLElement)
    const depth = items.map(() => 0)
    const STEP = 14
    let tops: number[] = []
    let frame = 0

    const layout = () => {
      items.forEach((li, i) => {
        li.style.marginBottom = `${(items.length - 1 - i) * STEP}px`
      })
      // card mais alto que a tela gruda só depois de mostrar o final
      tops = items.map((li, i) => Math.min(88 + i * STEP, window.innerHeight - li.offsetHeight - 12))
      items.forEach((li, i) => { li.style.top = `${tops[i]}px` })
      schedule()
    }

    const update = () => {
      frame = 0
      const rects = items.map((li) => li.getBoundingClientRect())
      // quanto cada card já cobriu o anterior (0 a 1)
      const cover = rects.map((rect, i) => {
        if (i === 0) return 0
        const travel = rects[i - 1].height + STEP
        return Math.min(Math.max((tops[i - 1] + travel - rect.top) / travel, 0), 1)
      })
      let moving = false
      let above = 0
      for (let i = items.length - 1; i >= 0; i--) {
        const gap = above - depth[i]
        depth[i] += gap * 0.09 // aproximação gradual = movimento suave
        if (Math.abs(gap) > 0.002) moving = true
        cards[i].style.transform = `scale(${1 - Math.min(depth[i] * 0.04, 0.2)})`
        cards[i].style.filter = depth[i] > 0.01 ? `brightness(${1 - Math.min(depth[i] * 0.22, 0.55)})` : ''
        above += cover[i]
      }
      if (moving) schedule()
    }

    function schedule() { frame ||= requestAnimationFrame(update) }

    // navegação por teclado: traz o card focado para a frente
    const onFocus = (event: FocusEvent) => {
      const target = event.target as HTMLElement
      if (!target.matches(':focus-visible')) return
      const index = items.findIndex((li) => li.contains(target))
      if (index < 0) return
      let y = list.getBoundingClientRect().top + window.scrollY
      for (let i = 0; i < index; i++) {
        const next = getComputedStyle(items[i + 1])
        y += items[i].offsetHeight + parseFloat(next.marginTop) + parseFloat(items[i].style.marginBottom)
      }
      window.scrollTo({ top: y - tops[index] })
    }

    const resizer = new ResizeObserver(layout)
    items.forEach((li) => resizer.observe(li))
    layout()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', layout)
    list.addEventListener('focusin', onFocus)
    return () => {
      cancelAnimationFrame(frame)
      resizer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', layout)
      list.removeEventListener('focusin', onFocus)
    }
  }, [key])

  return ref
}
