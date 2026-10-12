"use client"

import * as React from "react"
import { useCallback, useEffect, useRef, useState } from "react"
import { animate } from "motion/react"

type Motion = {
  type?: "spring" | "tween" | "keyframes" | "inertia"
  duration?: number
  ease?: [number, number, number, number]
  delay?: number
  stiffness?: number
  damping?: number
  mass?: number
  bounce?: number
  restSpeed?: number
  restDelta?: number
}

const DEFAULT_TRANSITION: Motion = {
  type: "tween",
  duration: 0.25,
  ease: [0, 0, 0.58, 1],
}

interface GalleryImage {
  src?: string
  link?: string
}

interface Props {
  images?: GalleryImage[]
  background?: string
  cardWidth?: number
  cardHeight?: number
  rounded?: number
  speed?: number
  reach?: number
  fade?: number
  transition?: Motion
  interactive?: boolean
  style?: React.CSSProperties
}

const DEFAULT_CARD_W = 220
const DEFAULT_CARD_H = 280

const SPEED_REF = 40
const ZOOM = 1.6
const ZOOM_FIT = 0.9

type Particle = {
  x: number
  y: number
  dx: number
  dy: number
  z: number
  targetZ: number
  w: number
  h: number
  mult: number
}

function hash01(i: number): number {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return s - Math.floor(s)
}

const LAYOUT: ReadonlyArray<{
  w: number
  h: number
  x: number
  y: number
}> = [
  { w: 220, h: 280, x: 12, y: 10 },
  { w: 260, h: 200, x: 42, y: 35 },
  { w: 200, h: 260, x: 74, y: 8 },
  { w: 240, h: 240, x: 26, y: 62 },
  { w: 220, h: 300, x: 60, y: 74 },
  { w: 180, h: 220, x: 88, y: 48 },
]

const DUMMY_PAIRS: ReadonlyArray<[string, string]> = [
  ["FF7A45", "FFB199"],
  ["4D7CFE", "9BC1FF"],
  ["16C79A", "9BE7C4"],
  ["FFC53D", "FFE9A8"],
  ["B15CFF", "E0B8FF"],
  ["FF4D7E", "FFB3C7"],
]

function dummyImage(
  i: number,
  w = 1200,
  h = 800,
): string {
  const [a, b] = DUMMY_PAIRS[i % DUMMY_PAIRS.length]
  const number = String(i + 1).padStart(2, "0")

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
      width="${w}" height="${h}">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#${a}"/>
          <stop offset="1" stop-color="#${b}"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)"/>
      <text x="50%" y="50%" dy=".35em"
        text-anchor="middle"
        font-family="Inter, Helvetica, Arial, sans-serif"
        font-size="${Math.round(Math.min(w, h) * 0.34)}"
        font-weight="700"
        fill="rgba(255,255,255,0.9)">
        ${number}
      </text>
    </svg>
  `

  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const DEFAULT_IMAGES: GalleryImage[] = LAYOUT.map((slot, i) => ({
  src: dummyImage(i, slot.w * 3, slot.h * 3),
}))

function roundedClip(
  w: number,
  h: number,
  pct: number,
): string {
  const t = Math.max(0, Math.min(100, pct)) / 100
  const short = Math.min(w, h)
  const insetX = (t * (w - short)) / 2
  const insetY = (t * (h - short)) / 2

  return `inset(${insetY}px ${insetX}px round ${(t * short) / 2}px)`
}

export default function FloatingGallery({
  images = DEFAULT_IMAGES,
  background = "var(--color-gallery-background)",
  cardWidth = DEFAULT_CARD_W,
  cardHeight = DEFAULT_CARD_H,
  rounded = 16,
  speed = 50,
  reach = 260,
  fade = 0,
  transition = DEFAULT_TRANSITION,
  interactive = true,
  style,
}: Props) {
  const slotSX = Math.max(1, cardWidth) / DEFAULT_CARD_W
  const slotSY = Math.max(1, cardHeight) / DEFAULT_CARD_H

  const items = images.length ? images : DEFAULT_IMAGES
  const count = items.length

  const rootRef = useRef<HTMLDivElement>(null)
  const partsRef = useRef<Particle[]>([])
  const nodesRef = useRef<Array<HTMLDivElement | null>>([])

  const sizeRef = useRef({ w: 0, h: 0 })
  const pointerRef = useRef({
    x: 0,
    y: 0,
    active: false,
  })

  const [zoomed, setZoomed] = useState<number | null>(null)

  const transitionRef = useRef(transition)
  transitionRef.current = transition

  const zoomAnims = useRef<
    Array<{ stop: () => void } | null>
  >([])

  const zoomedRef = useRef<number | null>(null)
  zoomedRef.current = zoomed

  const cfgRef = useRef({ speed, reach, fade })
  cfgRef.current = { speed, reach, fade }

  /* =========================================
     INITIALIZE GALLERY POSITIONS
  ========================================= */

  const seed = useCallback(() => {
    const { w: W, h: H } = sizeRef.current

    if (!W || !H) return

    partsRef.current = Array.from(
      { length: count },
      (_, i) => {
        const slot = LAYOUT[i % LAYOUT.length]
        const w = slot.w * slotSX
        const h = slot.h * slotSY
        const prev = partsRef.current[i]

        return {
          x: (slot.x / 100) * W - w / 2,
          y: prev
            ? prev.y
            : (slot.y / 100) * H - h / 2,
          dx: prev?.dx ?? 0,
          dy: prev?.dy ?? 0,
          z: prev?.z ?? 0,
          targetZ: prev?.targetZ ?? 0,
          w,
          h,
          mult: 0.65 + hash01(i) * 0.7,
        }
      },
    )
  }, [count, slotSX, slotSY])

  /* =========================================
     OBSERVE CONTAINER SIZE
  ========================================= */

  useEffect(() => {
    const root = rootRef.current

    if (!root) return

    const measure = () => {
      sizeRef.current = {
        w: root.offsetWidth,
        h: root.offsetHeight,
      }

      seed()
    }

    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(root)

    return () => observer.disconnect()
  }, [seed])

  /* =========================================
     FLOATING ANIMATION
  ========================================= */

  useEffect(() => {
    let raf = 0
    let last = performance.now()

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)

      const dt = Math.min(0.05, (now - last) / 1000)
      last = now

      const { w: W, h: H } = sizeRef.current

      if (!W || !H) return

      const cfg = cfgRef.current
      const R = Math.max(1, cfg.reach)

      // Pertahankan gerakan vertikal gallery.
      const drift = (Math.max(0, cfg.speed) / 50) * SPEED_REF

      const fadePx =
        (Math.max(0, Math.min(100, cfg.fade)) / 100) *
        (H / 2)

      const pointer = pointerRef.current
      const zoomIndex = zoomedRef.current

      const smoothing = 1 - Math.exp(-8 * dt)

      for (
        let i = 0;
        i < partsRef.current.length;
        i++
      ) {
        const particle = partsRef.current[i]
        const node = nodesRef.current[i]

        if (!node) continue

        const frozen = zoomIndex === i

        if (!frozen) {
          particle.y += drift * particle.mult * dt

          const span = H + particle.h

          if (particle.y > H) {
            particle.y -= span
          } else if (particle.y < -particle.h) {
            particle.y += span
          }
        }

        let targetX = 0
        let targetY = 0

        // Force tetap nol seperti perilaku awal komponen.
        // Kartu bergerak vertikal tanpa terdorong pointer.
        const force = 0

        if (
          pointer.active &&
          !frozen &&
          force > 0
        ) {
          const cx = particle.x + particle.w / 2
          const cy = particle.y + particle.h / 2

          const vx = cx - pointer.x
          const vy = cy - pointer.y
          const distance = Math.hypot(vx, vy)

          if (distance < R) {
            const inverse =
              distance > 0.001 ? 1 / distance : 0

            const falloff = 1 - distance / R
            const push = force * falloff * falloff

            targetX = vx * inverse * push
            targetY = vy * inverse * push
          }
        }

        particle.dx +=
          (targetX - particle.dx) * smoothing

        particle.dy +=
          (targetY - particle.dy) * smoothing

        /* Zoom animation */
        const targetZ = frozen ? 1 : 0

        if (particle.targetZ !== targetZ) {
          particle.targetZ = targetZ

          zoomAnims.current[i]?.stop()

          const from = particle.z
          const delta = targetZ - from

          zoomAnims.current[i] = animate(0, 1, {
            ...transitionRef.current,

            onUpdate: (value: number) => {
              particle.z = from + delta * value
            },

            onComplete: () => {
              zoomAnims.current[i] = null
            },
          })
        }

        const baseX = particle.x + particle.dx
        const baseY = particle.y + particle.dy
        const z = particle.z

        const px =
          baseX + ((W - particle.w) / 2 - baseX) * z

        const py =
          baseY + ((H - particle.h) / 2 - baseY) * z

        const fit = Math.min(
          ZOOM,
          (W * ZOOM_FIT) / Math.max(1, particle.w),
          (H * ZOOM_FIT) / Math.max(1, particle.h),
        )

        const scale = 1 + (fit - 1) * z

        node.style.transform =
          `translate3d(${px}px, ${py}px, 0) scale(${scale})`

        node.style.zIndex = z > 0.001 ? "999" : "1"

        if (fadePx > 0) {
          const cy = particle.y + particle.h / 2
          const edge = Math.min(cy, H - cy)

          const opacity = Math.max(
            0,
            Math.min(1, edge / fadePx),
          )

          node.style.opacity = String(
            opacity + (1 - opacity) * z,
          )
        } else {
          node.style.opacity = "1"
        }
      }
    }

    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)

      zoomAnims.current.forEach((animation) => {
        animation?.stop()
      })
    }
  }, [])

  /* =========================================
     POINTER EVENTS
  ========================================= */

  const onPointerMove = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    const root = rootRef.current

    if (!root) return

    const rect = root.getBoundingClientRect()

    const scaleX = rect.width
      ? root.offsetWidth / rect.width
      : 1

    const scaleY = rect.height
      ? root.offsetHeight / rect.height
      : 1

    pointerRef.current = {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
      active: true,
    }
  }

  const onPointerLeave = () => {
    pointerRef.current.active = false
  }

  /* =========================================
     RENDER
  ========================================= */

  return (
    <div
      ref={rootRef}
      aria-hidden={!interactive}
      onPointerMove={
        interactive ? onPointerMove : undefined
      }
      onPointerLeave={
        interactive ? onPointerLeave : undefined
      }
      onClick={
        interactive
          ? () => {
              if (zoomed !== null) {
                setZoomed(null)
              }
            }
          : undefined
      }
      style={{
        minWidth: 0,
        minHeight: 0,
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        background,
        isolation: "isolate",
        touchAction: interactive ? "none" : "auto",
        ...style,
      }}
    >
      {items.map((item, i) => {
        const slot = LAYOUT[i % LAYOUT.length]

        const w = slot.w * slotSX
        const h = slot.h * slotSY

        const isZoomed = zoomed === i
        const link = item.link || ""

        const activate = (
          event?: React.SyntheticEvent,
        ) => {
          event?.stopPropagation()

          if (isZoomed && link) {
            window.open(link, "_blank", "noopener,noreferrer")
            return
          }

          if (zoomed !== null) {
            setZoomed(null)
            return
          }

          setZoomed(i)
        }

        return (
          <div
            key={`${item.src ?? "gallery-item"}-${i}`}
            ref={(node) => {
              nodesRef.current[i] = node
            }}
            onClick={
              interactive
                ? (event) => activate(event)
                : undefined
            }
            role={interactive ? "button" : undefined}
            tabIndex={interactive ? 0 : -1}
            aria-pressed={
              interactive ? isZoomed : undefined
            }
            onKeyDown={
              interactive
                ? (event) => {
                    if (
                      event.key === "Enter" ||
                      event.key === " "
                    ) {
                      event.preventDefault()
                      activate(event)
                    }
                  }
                : undefined
            }
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: w,
              height: h,

              clipPath: roundedClip(w, h, rounded),
              cursor: interactive ? "pointer" : "default",
              userSelect: "none",
              pointerEvents: interactive ? "auto" : "none",

              background: "var(--gallery-card-surface)",

              filter: isZoomed
                ? "drop-shadow(var(--gallery-card-drop-shadow-active))"
                : "drop-shadow(var(--gallery-card-drop-shadow))",

              transition: "filter 240ms ease",
              willChange: "transform",
            }}
          >
            {item.src ? (
              <img
                src={item.src}
                alt=""
                draggable={false}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  pointerEvents: "none",
                }}
              />
            ) : null}
          </div>
        )
      })}
    </div>
  )
}

FloatingGallery.displayName = "Floating Gallery"