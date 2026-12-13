import { useEffect, useRef } from 'react'

// Alfabeto próprio: cada runa é um traçado numa grade de 20 x 20
const RUNES = [
  'M10 2 18 10 10 18 2 10Z M10 8v4',
  'M3 17 10 3l7 14 M6.5 11h7',
  'M4 4h12 M10 4v12 M5 12l5 4 5-4',
  'M10 3a7 7 0 1 0 7 7 M10 10l7-7',
  'M5 4h10 M5 16h10 M15 4 5 16 M10 2v4',
  'M5 3v14 M5 5l10 5-10 5',
  'M3 10h14 M10 3v4 M10 13v4 M5 5l2 2 M13 13l2 2',
  'M4 16 16 4 M4 4l4 4 M12 12l4 4 M14 4h2v2',
  'M4 3h12L4 17h12',
  'M10 2v16 M4 7a6 6 0 0 0 12 0',
]

export interface RuneRainProps {
  speed?: number // 1 = padrão
  opacity?: number // 0 a 1
}

interface Stream { x: number; y: number; v: number; runes: number[] }

export default function RuneRain({ speed = 1, opacity = 0.34 }: RuneRainProps) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const SIZE = 18
    const STEP = 28
    const PAD = 10
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')

    // desenha cada runa (com brilho) uma única vez
    const sprites = RUNES.map((d) => {
      const c = document.createElement('canvas')
      c.width = c.height = (SIZE + PAD * 2) * dpr
      const g = c.getContext('2d')!
      g.scale(dpr, dpr)
      g.translate(PAD, PAD)
      g.scale(SIZE / 20, SIZE / 20)
      g.strokeStyle = '#2CE6D6'
      g.lineWidth = 1.8
      g.lineCap = 'round'
      g.lineJoin = 'round'
      g.shadowColor = '#2CE6D6'
      g.shadowBlur = 8 * dpr
      g.stroke(new Path2D(d))
      return c
    })

    const random = (n: number) => Math.floor(Math.random() * n)
    const makeStream = (x: number, height: number, onScreen: boolean): Stream => {
      const runes = Array.from({ length: 5 + random(7) }, () => random(RUNES.length))
      const y = onScreen ? Math.random() * height : -Math.random() * height * 0.5
      return { x, y, v: 18 + Math.random() * 30, runes }
    }

    let width = 0
    let height = 0
    let streams: Stream[] = []
    let frame = 0
    let last = 0

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      for (const s of streams) {
        s.runes.forEach((rune, i) => {
          const y = s.y - i * STEP // i = 0 é a runa da frente, a mais clara
          if (y < -SIZE * 2 || y > height + SIZE) return
          ctx.globalAlpha = opacity * (1 - i / s.runes.length)
          ctx.drawImage(sprites[rune], s.x - PAD, y - PAD, SIZE + PAD * 2, SIZE + PAD * 2)
        })
      }
    }

    const tick = (time: number) => {
      const dt = last ? Math.min((time - last) / 1000, 0.05) : 0
      last = time
      streams.forEach((s, i) => {
        s.y += s.v * speed * dt
        if (s.y - s.runes.length * STEP > height) streams[i] = makeStream(s.x, height, false)
      })
      draw()
      frame = requestAnimationFrame(tick)
    }

    const start = () => {
      cancelAnimationFrame(frame)
      last = 0
      if (still.matches) draw()
      else frame = requestAnimationFrame(tick)
    }

    const resize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      const widthChanged = w !== width
      width = w
      height = h
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // no celular a barra do navegador muda a altura: mantém as colunas
      if (widthChanged) {
        const gap = w < 640 ? 64 : 76
        streams = Array.from({ length: Math.ceil(w / gap) }, (_, i) => makeStream(i * gap + gap / 3, h, true))
      }
      start()
    }

    resize()
    window.addEventListener('resize', resize)
    still.addEventListener('change', start)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      still.removeEventListener('change', start)
    }
  }, [speed, opacity])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />
}
