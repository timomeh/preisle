import { Outlet, createRootRoute } from '@tanstack/react-router'
import '@fontsource/geist-pixel'
import '../styles.css'

export const Route = createRootRoute({ component: RootComponent })

function RootComponent() {
  return <Outlet />
}
