import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { ArrowRight, CircleQuestion } from 'pixelarticons/react'
import { useStore } from 'zustand'

import { gameStore } from '#/lib/store'
import { GameTopBar } from '#/screens/GameTopBar'
import { FillCard } from '#/ui/FillCard'
import { RaisedHighlightedButton, RaisedRegularButton } from '#/ui/RaisedButton'

export const Route = createFileRoute('/games/$puzzleId/')({
  component: RouteComponent,
  beforeLoad: async ({ context }) => {
    const { games } = gameStore.getState()

    if (
      games[context.puzzleId] &&
      games[context.puzzleId]?.completedAt !== null
    ) {
      throw redirect({
        to: '/games/$puzzleId/result',
        replace: true,
        params: {
          puzzleId: String(context.puzzleId),
        },
      })
    }
  },
})

function RouteComponent() {
  const { puzzle } = Route.useRouteContext()
  const game = useStore(gameStore, (state) => state.games[puzzle.id])
  const startGame = useStore(gameStore, (state) => state.startGame)

  return (
    <>
      <GameTopBar
        rounds={puzzle.rounds}
        userRounds={game?.rounds || []}
        puzzleId={puzzle.id}
        hasMenuLink
      />
      <div className="h-2 shrink-0" />
      <FillCard>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto p-2 text-center sm:p-6">
          <div className="flex flex-1 flex-col items-center justify-center gap-4 py-4">
            <div>
              <p className="text-[clamp(14px,1.4vw,18px)] text-stone-500 dark:text-stone-400">
                PREISLE
              </p>
              <h1 className="text-[clamp(24px,3vw,36px)] text-orange-700 dark:text-orange-300">
                {new Date(puzzle.id).toLocaleDateString('de-DE', {
                  timeZone: 'Europe/Berlin',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </h1>
            </div>
            <p className="text-[clamp(14px,1.4vw,18px)]">
              Die Kundschaft wartet schon an der Kasse.
              <br />
              Hast du die Preise im Kopf?
            </p>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-2 text-[clamp(18px,2vw,26px)]">
            <Link to="/rules" className="h-12 w-full">
              <RaisedRegularButton>
                <CircleQuestion />
                SPIELREGELN
              </RaisedRegularButton>
            </Link>
            <Link
              onClick={() => {
                if (!game) startGame(puzzle.id)
              }}
              to="/games/$puzzleId/rounds/$roundIndex"
              params={{
                puzzleId: String(puzzle.id),
                roundIndex: String(game ? game.rounds.length - 1 : 0),
              }}
              className="h-16 w-full"
            >
              <RaisedHighlightedButton>
                <span>{game ? 'WEITERSPIELEN' : 'STARTEN'}</span>
                <ArrowRight />
              </RaisedHighlightedButton>
            </Link>
          </div>
        </div>
      </FillCard>
    </>
  )
}
