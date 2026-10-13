import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/coba')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/coba"!</div>
}
