import CellField from '#/components/ui/cell-field'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/services')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      <CellField
        background="transparent"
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
    </div>
  )
}
