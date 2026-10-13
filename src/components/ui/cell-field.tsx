
import { useEffect, useRef, type CSSProperties } from 'react'

type Config = {
  background: string
  colorA: string
  colorB: string
  cells: number
  count: number
  size: number
  edge: number
  speed: number
  followPointer: boolean
  strength: number
}

type Props = Partial<Config> & {
  style?: CSSProperties
}

type Seed = {
  x: number
  y: number
  vx: number
  vy: number
  tint: number
}

const DEFAULTS: Config = {
  background: '',
  colorA: 'var(--color-accent)',
  colorB: 'var(--color-foreground-secondary)',
  cells: 14,
  count: 8,
  size: 10,
  edge: 13,
  speed: 10,
  followPointer: false,
  strength: 12,
}

function clamp(value: number, min: number, max: number, fallback: number) {
  const n = Number.isFinite(value) ? value : fallback
  return Math.max(min, Math.min(max, n))
}

function settingsFor(cfg: Config) {
  return {
    cell: 250 - clamp(cfg.cells, 1, 20, 14) * 9.5,
    spacing: 54 - clamp(cfg.count, 1, 20, 8) * 1.9,
    size: 0.6 + clamp(cfg.size, 1, 20, 10) * 0.14,
    edge: 0.04 + clamp(cfg.edge, 1, 20, 13) * 0.036,
    speed: 6 + clamp(cfg.speed, 0, 20, 10) * 5,
    bias: 0.6 + clamp(cfg.strength, 1, 20, 12) * 0.045,
  }
}

/** Resolves CSS theme variables such as var(--color-accent). */
function resolveColor(value: string, element: HTMLElement) {
  const match = value.trim().match(/^var\((--[\w-]+)\)$/)

  if (!match) return value

  return (
    getComputedStyle(element).getPropertyValue(match[1]).trim() ||
    '#808080'
  )
}

function parseHex(value: string, element: HTMLElement): [number, number, number] {
  const hex = resolveColor(value, element).replace('#', '').trim()

  if (/^[\da-f]{3}$/i.test(hex)) {
    return [
      parseInt(hex[0] + hex[0], 16),
      parseInt(hex[1] + hex[1], 16),
      parseInt(hex[2] + hex[2], 16),
    ]
  }

  if (/^[\da-f]{6}$/i.test(hex)) {
    return [
      parseInt(hex.slice(0, 2), 16),
      parseInt(hex.slice(2, 4), 16),
      parseInt(hex.slice(4, 6), 16),
    ]
  }

  return [128, 128, 128]
}

function mix(
  a: number[],
  b: number[],
  amount: number,
  alpha: number,
) {
  const r = Math.round(a[0] + (b[0] - a[0]) * amount)
  const g = Math.round(a[1] + (b[1] - a[1]) * amount)
  const blue = Math.round(a[2] + (b[2] - a[2]) * amount)

  return `rgba(${r}, ${g}, ${blue}, ${alpha})`
}

class CellScene {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private seeds: Seed[] = []
  private width = 0
  private height = 0
  private dpr = 1
  private frameId = 0
  private lastTime = 0
  private disposed = false
  private tintSequence = 0

  private px = -1
  private py = -1
  private tx = -1
  private ty = -1
  private grip = 0
  private gripTarget = 0

  constructor(
    private container: HTMLElement,
    private cfg: Config,
  ) {
    this.canvas = document.createElement('canvas')

    Object.assign(this.canvas.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
    })

    container.appendChild(this.canvas)

    const ctx = this.canvas.getContext('2d')
    if (!ctx) throw new Error('Canvas 2D is unavailable')

    this.ctx = ctx

    container.addEventListener('pointerenter', this.onEnter)
    container.addEventListener('pointerleave', this.onLeave)
    container.addEventListener('pointercancel', this.onLeave)
    container.addEventListener('pointermove', this.onMove)
  }

  private onEnter = () => {
    this.gripTarget = 1
  }

  private onLeave = () => {
    this.gripTarget = 0
  }

  private onMove = (event: PointerEvent) => {
    const rect = this.container.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    this.tx = event.clientX - rect.left
    this.ty = event.clientY - rect.top

    if (this.px < 0) {
      this.px = this.tx
      this.py = this.ty
    }
  }

  private wanted(settings: ReturnType<typeof settingsFor>) {
    const area = (this.width * this.height) / (settings.cell ** 2)
    return Math.max(2, Math.min(24, Math.round(area)))
  }

  private spawn(settings: ReturnType<typeof settingsFor>) {
    const angle = Math.random() * Math.PI * 2

    this.seeds.push({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      vx: Math.cos(angle) * settings.speed,
      vy: Math.sin(angle) * settings.speed,
      tint: (this.tintSequence++ * 0.6180339887) % 1,
    })
  }

  private build() {
    const settings = settingsFor(this.cfg)
    this.seeds = []

    for (let i = 0; i < this.wanted(settings); i++) {
      this.spawn(settings)
    }
  }

  start() {
    this.lastTime = performance.now()

    const loop = (time: number) => {
      if (this.disposed) return

      this.frameId = requestAnimationFrame(loop)
      this.step(time)
    }

    this.frameId = requestAnimationFrame(loop)
  }

  setSize(width: number, height: number) {
    if (this.disposed || width <= 0 || height <= 0) return

    const first = this.width === 0 || this.height === 0

    if (!first) {
      const sx = width / this.width
      const sy = height / this.height

      for (const seed of this.seeds) {
        seed.x *= sx
        seed.y *= sy
      }
    }

    this.width = width
    this.height = height
    this.dpr = Math.min(window.devicePixelRatio || 1, 2)

    this.canvas.width = Math.round(width * this.dpr)
    this.canvas.height = Math.round(height * this.dpr)
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0)

    if (first || !this.seeds.length) this.build()
  }

  updateConfig(cfg: Config) {
    if (!this.disposed) this.cfg = cfg
  }

  private step(now: number) {
    if (this.disposed || !this.width || !this.height) return

    const dt = Math.min(
      0.05,
      Math.max(0, (now - this.lastTime) / 1000),
    )
    this.lastTime = now

    const settings = settingsFor(this.cfg)
    const ctx = this.ctx
    const wanted = this.wanted(settings)

    if (this.seeds.length < wanted) this.spawn(settings)
    else if (this.seeds.length > wanted) this.seeds.pop()

    if (this.px >= 0) {
      const k = 1 - Math.exp(-dt * 12)
      this.px += (this.tx - this.px) * k
      this.py += (this.ty - this.py) * k
    }

    const targetGrip =
      this.cfg.followPointer && this.px >= 0
        ? this.gripTarget
        : 0

    this.grip +=
      (targetGrip - this.grip) * (1 - Math.exp(-dt * 4))

    for (const seed of this.seeds) {
      const length = Math.hypot(seed.vx, seed.vy) || 1

      seed.x += (seed.vx / length) * settings.speed * dt
      seed.y += (seed.vy / length) * settings.speed * dt

      if (seed.x < 0) {
        seed.x = -seed.x
        seed.vx = Math.abs(seed.vx)
      } else if (seed.x > this.width) {
        seed.x = 2 * this.width - seed.x
        seed.vx = -Math.abs(seed.vx)
      }

      if (seed.y < 0) {
        seed.y = -seed.y
        seed.vy = Math.abs(seed.vy)
      } else if (seed.y > this.height) {
        seed.y = 2 * this.height - seed.y
        seed.vy = -Math.abs(seed.vy)
      }
    }

    ctx.clearRect(0, 0, this.width, this.height)

    if (this.cfg.background) {
      ctx.fillStyle = resolveColor(this.cfg.background, this.container)
      ctx.fillRect(0, 0, this.width, this.height)
    }

    const a = parseHex(this.cfg.colorA, this.container)
    const b = parseHex(this.cfg.colorB, this.container)
    const spacing = Math.max(8, settings.spacing)
    const cols = Math.ceil(this.width / spacing) + 1
    const rows = Math.ceil(this.height / spacing) + 1
    const ox = (this.width - (cols - 1) * spacing) / 2
    const oy = (this.height - (rows - 1) * spacing) / 2
    const cursorLive = this.grip > 0.02 && this.px >= 0

    for (let row = 0; row < rows; row++) {
      const y = oy + row * spacing

      for (let col = 0; col < cols; col++) {
        const x = ox + col * spacing

        let best = Infinity
        let second = Infinity
        let tint = 0

        for (const seed of this.seeds) {
          const dx = x - seed.x
          const dy = y - seed.y
          const distance = dx * dx + dy * dy

          if (distance < best) {
            second = best
            best = distance
            tint = seed.tint
          } else if (distance < second) {
            second = distance
          }
        }

        if (cursorLive) {
          const dx = x - this.px
          const dy = y - this.py
          const distance =
            ((dx * dx + dy * dy) / settings.bias) /
            Math.max(this.grip, 0.02)

          if (distance < best) {
            second = best
            best = distance
            tint = 0.5
          } else if (distance < second) {
            second = distance
          }
        }

        const d1 = Math.sqrt(best)
        const d2 = Math.sqrt(second === Infinity ? best : second)
        const own =
          d1 + d2 > 0.001 ? (d2 - d1) / (d2 + d1) : 1
        const solid = Math.min(1, own / settings.edge)

        ctx.fillStyle = mix(a, b, tint, 0.12 + solid * 0.8)
        ctx.beginPath()
        ctx.arc(
          x,
          y,
          settings.size * (0.45 + solid * 0.75),
          0,
          Math.PI * 2,
        )
        ctx.fill()
      }
    }
  }

  dispose() {
    this.disposed = true
    cancelAnimationFrame(this.frameId)

    this.container.removeEventListener('pointerenter', this.onEnter)
    this.container.removeEventListener('pointerleave', this.onLeave)
    this.container.removeEventListener('pointercancel', this.onLeave)
    this.container.removeEventListener('pointermove', this.onMove)

    this.canvas.remove()
  }
}

export default function CellField(props: Props) {
  const cfg: Config = {
    ...DEFAULTS,
    ...props,
  }

  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<CellScene | null>(null)
  const configRef = useRef(cfg)

  configRef.current = cfg

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let scene: CellScene

    try {
      scene = new CellScene(container, configRef.current)
    } catch {
      return
    }

    sceneRef.current = scene

    const measure = () => {
      scene.setSize(container.clientWidth, container.clientHeight)
    }

    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(container)
    scene.start()

    return () => {
      observer.disconnect()
      scene.dispose()
      sceneRef.current = null
    }
  }, [])

  useEffect(() => {
    sceneRef.current?.updateConfig(configRef.current)
  }, [
    props.background,
    props.colorA,
    props.colorB,
    props.cells,
    props.count,
    props.size,
    props.edge,
    props.speed,
    props.followPointer,
    props.strength,
  ])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minWidth: 0,
        minHeight: 0,
        overflow: 'hidden',
        ...props.style,
      }}
    />
  )
}