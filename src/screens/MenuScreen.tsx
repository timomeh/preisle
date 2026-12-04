import { getRouteApi, Link } from '@tanstack/react-router'
import {
  Archive,
  CircleQuestion,
  Calendar2,
  ArrowRight,
} from 'pixelarticons/react'
import { useStore } from 'zustand'

import { gameStore } from '#/lib/store'
import { FillCard } from '#/ui/FillCard'
import {
  RaisedHighlightedButton,
  RaisedRegularButton,
  RaisedSecondaryButton,
} from '#/ui/RaisedButton'
import { BlankTopBar } from '#/ui/TopBar'
import { UpcomingPuzzleButton } from '#/ui/UpcomingPuzzleButton'

const indexRouteApi = getRouteApi('__root__')

export function MenuScreen() {
  const { latestPuzzleId, upcomingPuzzleId } = indexRouteApi.useRouteContext()

  const currentGame = useStore(gameStore, (state) =>
    state.currentGameId ? state.games[state.currentGameId] : null,
  )
  const latestGame = useStore(gameStore, (state) => state.games[latestPuzzleId])

  return (
    <>
      <BlankTopBar hasBackButton />
      <div className="h-2 shrink-0" />
      <FillCard>
        <div className="overflow-y-auto p-2 my-auto flex w-full flex-col items-center gap-2 text-center sm:gap-5">
          <div>
            <h1 className="text-[clamp(28px,4vw,40px)] font-bold text-orange-700 dark:text-orange-300">
              PREISLE
            </h1>
          </div>

          {!!currentGame && currentGame.completedAt === null && (
            <div className="h-16 w-full shrink-0 text-[clamp(18px,2vw,26px)]">
              <Link
                to="/games/$puzzleId/rounds/$roundIndex"
                params={{
                  puzzleId: String(currentGame.puzzleId),
                  roundIndex: String(currentGame.rounds.length - 1),
                }}
              >
                <RaisedRegularButton>
                  <span>WEITERSPIELEN</span>
                  <ArrowRight />
                </RaisedRegularButton>
              </Link>
            </div>
          )}

          {latestPuzzleId !== currentGame?.puzzleId && (
            <div className="h-16 w-full shrink-0 text-[clamp(18px,2vw,26px)]">
              <Link
                to="/games/$puzzleId"
                params={{
                  puzzleId: String(latestPuzzleId),
                }}
              >
                <RaisedHighlightedButton>
                  <Calendar2 />
                  <span
                    data-done={!!latestGame}
                    className="data-[done=true]:line-through"
                  >
                    HEUTIGES PREISLE
                  </span>{' '}
                </RaisedHighlightedButton>
              </Link>
            </div>
          )}

          {!!latestGame &&
            latestGame.completedAt !== null &&
            !!upcomingPuzzleId && (
              <UpcomingPuzzleButton puzzleId={upcomingPuzzleId} reloadOnZero />
            )}

          <div className="h-16 w-full shrink-0 text-[clamp(18px,2vw,26px)]">
            <Link to="/games/archive">
              <RaisedSecondaryButton>
                <Archive />
                ARCHIV
              </RaisedSecondaryButton>
            </Link>
          </div>

          <div className="h-16 w-full shrink-0 text-[clamp(18px,2vw,26px)]">
            <Link to="/rules">
              <RaisedSecondaryButton>
                <CircleQuestion />
                SPIELREGELN
              </RaisedSecondaryButton>
            </Link>
          </div>
        </div>
      </FillCard>
    </>
  )
}
