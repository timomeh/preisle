import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, Lock } from 'pixelarticons/react'
import Confetti from 'react-confetti-boom'
import { useStore } from 'zustand'

import { GameUncompletedError, GameUnplayedError } from '#/lib/errors'
import { gameStore } from '#/lib/store'
import {
  ErrorIcon,
  ErrorScreen,
  UnexpectedErrorScreen,
} from '#/screens/ErrorScreen'
import { GameTopBar } from '#/screens/GameTopBar'
import { FillCard } from '#/ui/FillCard'
import { FireworksBackground } from '#/ui/FireworksBackground'
import { GameResult } from '#/ui/GameResult'
import { RaisedHighlightedButton, RaisedRegularButton } from '#/ui/RaisedButton'
import { UpcomingPuzzleButton } from '#/ui/UpcomingPuzzleButton'

// New Year's Eve and New Year's Day puzzles.
const fireworksPuzzleIds = [1798671600000, 1798758000000]

export const Route = createFileRoute('/games/$puzzleId/result')({
  component: RouteComponent,
  errorComponent: ResultErrorComponent,
  beforeLoad: async ({ context }) => {
    const { games } = gameStore.getState()
    const game = games[context.puzzle.id]
    if (!game) {
      throw new GameUnplayedError()
    }

    const gameFinished =
      game.rounds.length === 5 && !!game.rounds[4].completedAt
    if (!gameFinished) {
      throw new GameUncompletedError()
    }
  },
})

function RouteComponent() {
  const { puzzle, latestPuzzleId, upcomingPuzzleId } = Route.useRouteContext()
  const game = useStore(gameStore, (state) => state.games[puzzle.id])
  const didPlayLatestPuzzle = useStore(
    gameStore,
    (state) => !!state.games[latestPuzzleId],
  )

  return (
    <>
      <GameTopBar
        rounds={puzzle.rounds}
        userRounds={game.rounds}
        puzzleId={puzzle.id}
        hasMenuLink
        hasTransition={false}
      />
      <div className="h-2 shrink-0" />
      {fireworksPuzzleIds.includes(puzzle.id) && (
        <FireworksBackground
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50"
          population={0.55}
          fireworkSpeed={{ min: 4.5, max: 5.5 }}
          fireworkSize={{ min: 1, max: 2.5 }}
          particleSpeed={{ min: 1.2, max: 3.8 }}
          particleSize={{ min: 0.6, max: 2 }}
          color={['#f7c95c', '#f4a8c8', '#8fc9fa', '#a4dec0', '#c4b0f4']}
        />
      )}
      {game.total === 0 && <Confetti mode="fall" />}
      {game.total > 0 && game.total < 100 && (
        <Confetti mode="boom" className="z-999" />
      )}
      <FillCard>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-3 overflow-y-auto p-2">
          <GameResult game={game} />
          <div className="mt-auto flex w-full shrink-0 flex-col gap-2">
            {puzzle.id !== latestPuzzleId && !didPlayLatestPuzzle && (
              <Link
                to="/games/$puzzleId"
                params={{ puzzleId: String(latestPuzzleId) }}
                className="h-16 w-full shrink-0 text-[clamp(16px,2vw,22px)]"
              >
                <RaisedHighlightedButton>
                  NEUSTES PREISLE
                </RaisedHighlightedButton>
              </Link>
            )}
            {puzzle.id === latestPuzzleId && !!upcomingPuzzleId && (
              <UpcomingPuzzleButton puzzleId={upcomingPuzzleId} reloadOnZero />
            )}
            <Link to="/menu" className="h-12 w-full shrink-0">
              <RaisedRegularButton>
                <ArrowLeft />
                ZUM MENÜ
              </RaisedRegularButton>
            </Link>
          </div>
        </div>
      </FillCard>
    </>
  )
}

function ResultErrorComponent({
  error,
  reset,
}: {
  error: unknown
  reset: () => void
}) {
  const { puzzleId } = Route.useParams()
  const game = useStore(gameStore, (state) => state.games[Number(puzzleId)])

  if (error instanceof GameUncompletedError) {
    return (
      <ErrorScreen>
        <ErrorIcon>
          <Lock aria-hidden="true" />
        </ErrorIcon>
        <h1 className="text-[clamp(24px,4vw,36px)] font-bold text-orange-700 dark:text-orange-300">
          NICHT SO EILIG
        </h1>
        <p>
          Du hast noch nicht alle Preise von diesem Preisle erraten!
          <br />
          Schließe alle Runden ab, um dein Ergebnis zu sehen.
        </p>
        {game?.rounds.length ? (
          <Link
            to="/games/$puzzleId/rounds/$roundIndex"
            params={{ puzzleId, roundIndex: String(game.rounds.length - 1) }}
            className="h-12 w-full shrink-0"
          >
            <RaisedHighlightedButton>
              <span>WEITERSPIELEN</span>
              <ArrowRight aria-hidden="true" />
            </RaisedHighlightedButton>
          </Link>
        ) : (
          <Link
            to="/games/$puzzleId"
            params={{ puzzleId }}
            className="h-12 w-full shrink-0"
          >
            <RaisedHighlightedButton>
              <span>ZUM PREISLE</span>
              <ArrowRight aria-hidden="true" />
            </RaisedHighlightedButton>
          </Link>
        )}
      </ErrorScreen>
    )
  }

  if (error instanceof GameUnplayedError) {
    return (
      <ErrorScreen>
        <ErrorIcon>
          <Lock aria-hidden="true" />
        </ErrorIcon>
        <h1 className="text-[clamp(24px,4vw,36px)] font-bold text-orange-700 dark:text-orange-300">
          NOCH NICHT GESTARTET
        </h1>
        <p>
          Du hast dieses Preisle noch nicht gespielt. Starte es und mach dich an
          die Arbeit!
        </p>
        <Link
          to="/games/$puzzleId"
          params={{ puzzleId }}
          className="h-12 w-full shrink-0"
        >
          <RaisedHighlightedButton>
            <span>ZUM PREISLE</span>
            <ArrowRight aria-hidden="true" />
          </RaisedHighlightedButton>
        </Link>
      </ErrorScreen>
    )
  }

  return <UnexpectedErrorScreen error={error} reset={reset} />
}
