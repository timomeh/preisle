import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/games/')({
  component: RouteComponent,
  beforeLoad: () => {
    throw redirect({
      to: '/games/archive',
      replace: true,
    })
  },
})

function RouteComponent() {
  return <div />
}
