
import {
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'

type Props = {
  children: ReactNode
  minHeight?: string
}

export function DeferredSection({
  children,
  minHeight = '24rem',
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '320px 0px' },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ minHeight: visible ? undefined : minHeight }}
    >
      {visible && (
        <Suspense
          fallback={
            <div
              aria-hidden="true"
              style={{ minHeight }}
            />
          }
        >
          {children}
        </Suspense>
      )}
    </div>
  )
}