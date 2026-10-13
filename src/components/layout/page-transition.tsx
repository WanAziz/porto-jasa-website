
import { useEffect, useRef, useState } from 'react'
import { useLocation } from '@tanstack/react-router'
import CellField from '../ui/cell-field'

type Phase = 'idle' | 'cover' | 'reveal'

export function PageTransition() {
  const pathname = useLocation({
    select: (location) => location.pathname,
  })

  const previousPath = useRef(pathname)
  const [phase, setPhase] = useState<Phase>('idle')

  useEffect(() => {
    // Tidak menampilkan overlay ketika pertama kali halaman dibuka.
    if (previousPath.current === pathname) return

    previousPath.current = pathname

    // Hormati preferensi pengurangan gerakan pengguna.
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setPhase('idle')
      return
    }

    setPhase('cover')

    // Overlay menutup halaman, lalu membuka halaman tujuan.
    const revealTimer = window.setTimeout(() => {
      setPhase('reveal')
    }, 420)

    const finishTimer = window.setTimeout(() => {
      setPhase('idle')
    }, 840)

    return () => {
      window.clearTimeout(revealTimer)
      window.clearTimeout(finishTimer)
    }
  }, [pathname])

  return (
    <div
      aria-hidden="true"
      className={[
        'pointer-events-none fixed inset-0 z-[100] overflow-hidden',
        'bg-background transition-opacity duration-[400ms] ease-in-out',
        phase === 'cover'
          ? 'visible opacity-100'
          : phase === 'reveal'
            ? 'visible opacity-0'
            : 'invisible opacity-0',
      ].join(' ')}
    >
      {phase !== 'idle' && (
        <CellField
          background=""
          colorA="var(--color-accent)"
          colorB="var(--color-foreground-secondary)"
          cells={14}
          count={8}
          size={10}
          edge={13}
          speed={10}
          followPointer={false}
          strength={12}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            opacity: 0.9,
          }}
        />
      )}
    </div>
  )
}