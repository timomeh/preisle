import { createFileRoute } from '@tanstack/react-router'

import { MenuScreen } from '#/screens/MenuScreen'

export const Route = createFileRoute('/menu')({
  component: RouteComponent,
})

function RouteComponent() {
  return <MenuScreen />
}
