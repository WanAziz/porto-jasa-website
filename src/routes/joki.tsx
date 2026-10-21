import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/joki')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/joki"!</div>
}
