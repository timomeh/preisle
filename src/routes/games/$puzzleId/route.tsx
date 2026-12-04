import { createFileRoute, notFound, Outlet } from '@tanstack/react-router'
import { Lock, Search } from 'pixelarticons/react'

import { GameLockedError } from '#/lib/errors'
import { fetchPuzzle } from '#/lib/puzzles'
import {
  ErrorIcon,
  ErrorMenuLink,
  ErrorScreen,
  UnexpectedErrorScreen,
} from '#/screens/ErrorScreen'

export const Route = createFileRoute('/games/$puzzleId')({
  component: RouteComponent,
  beforeLoad: async ({ params, context }) => {
    const parsedPuzzleId = Number(params.puzzleId)
    if (!context.puzzles.includes(parsedPuzzleId)) {
      throw notFound()
    }

    if (parsedPuzzleId > Date.now()) {
      throw new GameLockedError()
    }

    const res = await fetchPuzzle(parsedPuzzleId)
    return {
      puzzle: res,
      puzzleId: parsedPuzzleId,
    }
  },
  errorComponent: GameErrorComponent,
  notFoundComponent: NotFoundComponent,
})

function RouteComponent() {
  return <Outlet />
}

function GameErrorComponent({
  error,
  reset,
}: {
  error: unknown
  reset: () => void
}) {
  if (error instanceof GameLockedError) {
    return (
      <ErrorScreen>
        <ErrorIcon>
          <Lock aria-hidden="true" />
        </ErrorIcon>
        <h1 className="text-[clamp(24px,4vw,36px)] font-bold text-orange-700 dark:text-orange-300">
          NOCH GESCHLOSSEN
        </h1>
        <p>
          Dieses Preisle ist noch nicht verfügbar. Schau später wieder vorbei!
        </p>
        <ErrorMenuLink />
      </ErrorScreen>
    )
  }

  return <UnexpectedErrorScreen error={error} reset={reset} />
}

function NotFoundComponent() {
  return (
    <ErrorScreen>
      <ErrorIcon>
        <Search aria-hidden="true" />
      </ErrorIcon>
      <h1 className="text-[clamp(24px,4vw,36px)] font-bold text-orange-700 dark:text-orange-300">
        PREISLE NICHT GEFUNDEN
      </h1>
      <p>Dieses Preisle gibt es nicht. Vielleicht stimmt die Adresse nicht?</p>
      <ErrorMenuLink />
    </ErrorScreen>
  )
}
