import { Link } from '@tanstack/react-router'

import type { PuzzleRound } from '#/lib/puzzles'
import type { Round } from '#/lib/store'

import { BasketItem } from '#/ui/BasketItem'
import { ProductInfo } from '#/ui/ProductInfo'
import { BasketTopBar } from '#/ui/TopBar'

export function GameTopBar({
  rounds,
  userRounds,
  puzzleId,
  currentRoundIndex,
  hasResultLink,
  hasMenuLink,
  hasTransition = true,
}: {
  rounds: PuzzleRound[]
  userRounds: Round[]
  puzzleId: number
  currentRoundIndex?: number
  hasResultLink?: boolean
  hasMenuLink?: boolean
  hasTransition?: boolean
}) {
  return (
    <BasketTopBar
      renderMenu={() => (
        <div className="flex items-center gap-3">
          {hasResultLink && (
            <Link
              to="/games/$puzzleId/result"
              params={{
                puzzleId: String(puzzleId),
              }}
              className="rounded-sm border border-white text-xs font-bold text-white h-5 px-1 leading-none flex items-center justify-center"
            >
              ERGEBNIS
            </Link>
          )}
          {hasMenuLink && (
            <Link
              to="/menu"
              className="rounded-sm border border-white text-xs font-bold text-white h-5 px-1 leading-none flex items-center justify-center"
            >
              MENÜ
            </Link>
          )}
        </div>
      )}
    >
      {rounds.map((round, i) => {
        const playedRound = userRounds[i]

        return (
          <div key={i} className="relative h-full min-w-0">
            <Link
              disabled={!playedRound}
              to="/games/$puzzleId/rounds/$roundIndex"
              params={{
                puzzleId: String(puzzleId),
                roundIndex: String(i),
              }}
              className="block h-full min-w-0"
              viewTransition={
                hasTransition
                  ? {
                      types:
                        i >= (currentRoundIndex ?? 5)
                          ? ['slide-left']
                          : ['slide-right'],
                    }
                  : undefined
              }
            >
              <BasketItem
                number={i + 1}
                status={
                  playedRound?.completedAt
                    ? 'completed'
                    : playedRound
                      ? 'current'
                      : 'pending'
                }
                name={round.short}
                score={playedRound?.subtotal}
                selected={currentRoundIndex === i}
              />
            </Link>
            {currentRoundIndex === i && (
              <ProductInfo
                credit={round.imageCredit}
                imageSource={round.imageSource}
                checkedAt={round.checkedAt}
              />
            )}
          </div>
        )
      })}
    </BasketTopBar>
  )
}
