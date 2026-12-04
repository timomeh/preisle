import { Outlet, createRootRoute } from '@tanstack/react-router'
import '@fontsource/geist-pixel'
import { Search } from 'pixelarticons/react'

import { invariant } from '#/lib/invariant'
import { fetchPuzzles } from '#/lib/puzzles'
import {
  ErrorIcon,
  ErrorMenuLink,
  ErrorScreen,
  UnexpectedErrorScreen,
} from '#/screens/ErrorScreen'

import '../styles.css'
import { ScreenCenter } from '#/ui/ScreenCenter'

export const Route = createRootRoute({
  component: RootComponent,
  pendingComponent: LoadingComponent,
  errorComponent: RootErrorComponent,
  notFoundComponent: NotFoundComponent,
  beforeLoad: async () => {
    const res = await fetchPuzzles()

    const latestPuzzleIndex = res.puzzles.findIndex(
      (puzzleId) => puzzleId <= Date.now(),
    )
    const latestPuzzleId = res.puzzles[latestPuzzleIndex]
    invariant(latestPuzzleId, 'no latest puzzle found')

    const upcomingPuzzleId = res.puzzles[latestPuzzleIndex - 1]

    return {
      puzzles: res.puzzles,
      latestPuzzleId,
      upcomingPuzzleId,
    }
  },
})

function RootComponent() {
  return (
    <ScreenCenter>
      <Outlet />
      <div className="shrink-0 text-center select-none leading-none">
        <span className="bg-stone-200 relative -z-1 dark:bg-stone-900 px-1 leading-none text-xs text-stone-500 dark:text-stone-400">
          von Timo Mämecke
        </span>
      </div>
    </ScreenCenter>
  )
}

function RootErrorComponent({
  error,
  reset,
}: {
  error: unknown
  reset: () => void
}) {
  return (
    <ScreenCenter>
      <UnexpectedErrorScreen error={error} reset={reset} />
    </ScreenCenter>
  )
}

function NotFoundComponent() {
  return (
    <ErrorScreen>
      <ErrorIcon>
        <Search aria-hidden="true" />
      </ErrorIcon>
      <h1 className="text-[clamp(24px,4vw,36px)] font-bold text-orange-700 dark:text-orange-300">
        SEITE NICHT GEFUNDEN
      </h1>
      <p>Diese Seite gibt es nicht. Vielleicht stimmt die Adresse nicht?</p>
      <ErrorMenuLink />
    </ErrorScreen>
  )
}

function LoadingComponent() {
  return (
    <ScreenCenter>
      <div className="flex-1 flex w-full h-full items-center justify-center text-center">
        Momente, lade Daten...
      </div>
    </ScreenCenter>
  )
}
