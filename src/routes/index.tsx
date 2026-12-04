import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { ArrowRight, ScanBarcode } from 'pixelarticons/react'
import { useStore } from 'zustand'

import { gameStore } from '#/lib/store'
import { MenuScreen } from '#/screens/MenuScreen'
import { FillCard } from '#/ui/FillCard'
import { GameExplanation } from '#/ui/GameExplanation'
import { RaisedHighlightedButton } from '#/ui/RaisedButton'
import { BlankTopBar } from '#/ui/TopBar'

export const Route = createFileRoute('/')({
  component: Index,
  beforeLoad: async () => {
    const { games, currentGameId } = gameStore.getState()

    if (currentGameId) {
      const lastPlayedGame = games[currentGameId]
      if (lastPlayedGame?.completedAt) {
        // When the user left off last time with a completed game,
        // redirect them back into that completed game.
        // - They can view their score again
        // - They can play the next game
        // - They can go to the menu if they want to do something else
        // I think this is what's most natural, to start where you left off.
        throw redirect({
          to: '/games/$puzzleId/result',
          replace: true,
          params: {
            puzzleId: String(lastPlayedGame.puzzleId),
          },
        })
      }
    }
  },
})

function Index() {
  const didPlay = useStore(
    gameStore,
    (state) => Object.keys(state.games).length > 0,
  )
  const isFirstGamePending = useStore(
    gameStore,
    (state) =>
      Object.keys(state.games).length === 1 &&
      Object.values(state.games)[0].completedAt === null,
  )

  if (!didPlay || isFirstGamePending) {
    // The user never played, or didn't finish their first game.
    // Show the intro, so the user can read the rules again.
    // When the user wants to play a different game, for example they already
    // know the rules but are on a new device, they can use the menu.
    return <IntroScreen />
  }

  return <MenuScreen />
}

function IntroScreen() {
  const { latestPuzzleId } = Route.useRouteContext()
  const startGame = useStore(gameStore, (state) => state.startGame)

  return (
    <>
      <BlankTopBar />
      <div className="h-2 shrink-0" />
      <FillCard>
        <div className="overflow-y-auto p-2 my-auto flex w-full flex-col items-center gap-2 text-center">
          <div>
            <h1 className="text-[clamp(28px,4vw,40px)] font-bold text-orange-700 dark:text-orange-300">
              PREISLE
            </h1>
          </div>
          <GameExplanation />
          <div className="h-16 w-full shrink-0 text-[clamp(18px,2vw,26px)]">
            <Link
              to="/games/$puzzleId/rounds/$roundIndex"
              onClick={() => {
                startGame(latestPuzzleId)
              }}
              params={{
                puzzleId: String(latestPuzzleId),
                roundIndex: '0',
              }}
            >
              <RaisedHighlightedButton>
                <ScanBarcode />
                <span>SPIELEN</span>
                <ArrowRight />
              </RaisedHighlightedButton>
            </Link>
          </div>
        </div>
      </FillCard>
    </>
  )
}
