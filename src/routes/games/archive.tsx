import {
  createFileRoute,
  Link,
  useCanGoBack,
  useRouter,
} from '@tanstack/react-router'
import { Check, Clock } from 'pixelarticons/react'
import { useStore } from 'zustand'

import { gameStore } from '#/lib/store'
import { FillCard } from '#/ui/FillCard'
import { RaisedSecondaryButton } from '#/ui/RaisedButton'

export const Route = createFileRoute('/games/archive')({
  component: RouteComponent,
})

function RouteComponent() {
  const router = useRouter()
  const canGoBack = useCanGoBack()

  const { puzzles, latestPuzzleId } = Route.useRouteContext()
  const games = useStore(gameStore, (state) => state.games)

  const months = puzzles
    .filter((puzzleId) => puzzleId <= latestPuzzleId)
    .reduce((months, puzzleId) => {
      const date = new Date(puzzleId)
      const key = `${date.getFullYear()}-${date.getMonth()}`
      const month = months.get(key) ?? { date, days: new Map<number, number>() }
      const day = date.getDate()
      month.days.set(day, Math.max(month.days.get(day) ?? puzzleId, puzzleId))
      months.set(key, month)
      return months
    }, new Map<string, { date: Date; days: Map<number, number> }>())

  const sortedMonths = [...months.values()].sort(
    (a, b) => b.date.getTime() - a.date.getTime(),
  )

  return (
    <>
      <div className="shrink-0">
        <FillCard>
          <div className="flex shrink-0 items-center justify-between bg-orange-600 px-3 py-1">
            <span className="text-[clamp(14px,1.5vw,18px)] text-white">
              ARCHIV
            </span>
            <div className="flex items-center gap-3">
              {canGoBack ? (
                <button
                  onClick={() => router.history.back()}
                  className="rounded-sm cursor-pointer border border-white text-xs font-bold text-white h-5 px-1 leading-none flex items-center justify-center"
                >
                  ZURÜCK
                </button>
              ) : (
                <Link
                  to="/menu"
                  className="rounded-sm cursor-pointer border border-white text-xs font-bold text-white h-5 px-1 leading-none flex items-center justify-center"
                >
                  ZURÜCK
                </Link>
              )}
            </div>
          </div>
        </FillCard>
      </div>
      <div className="h-2 shrink-0" />

      <div className="min-h-0 min-w-0 flex-1 overflow-y-auto">
        {sortedMonths.map(({ date, days }) => {
          const year = date.getFullYear()
          const month = date.getMonth()
          const offset = (new Date(year, month, 1).getDay() + 6) % 7
          const weeks = Math.ceil((offset + Math.max(...days.keys())) / 7)
          return (
            <div className="mb-2" key={`${year}-${month}`}>
              <FillCard>
                <span className="text-sm px-3 py-1">
                  {date
                    .toLocaleDateString('de-DE', {
                      month: 'long',
                      year: 'numeric',
                    })
                    .toUpperCase()}
                </span>
              </FillCard>
              <div className="grid grid-cols-7 gap-1 mt-2">
                {Array.from({ length: weeks * 7 }, (_, index) => {
                  const week = weeks - 1 - Math.floor(index / 7)
                  const day = week * 7 + (6 - (index % 7)) - offset + 1
                  const puzzleId = days.get(day)
                  if (puzzleId === undefined) return <div key={index} />
                  const game = games[puzzleId]
                  const status = game
                    ? game.completedAt !== null
                      ? 'Abgeschlossen'
                      : 'In Bearbeitung'
                    : 'Noch nicht gespielt'
                  return (
                    <Link
                      key={puzzleId}
                      to="/games/$puzzleId"
                      params={{ puzzleId: String(puzzleId) }}
                      className="h-12 focus-visible:outline-2 focus-visible:outline-offset-2"
                      aria-label={`${day}. ${date.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })}: ${status}`}
                    >
                      <RaisedSecondaryButton>
                        <span className="flex flex-col items-center gap-1">
                          <span>{day}</span>
                          {game &&
                            (game.completedAt !== null ? (
                              <Check aria-hidden="true" className="size-3" />
                            ) : (
                              <Clock aria-hidden="true" className="size-3" />
                            ))}
                        </span>
                      </RaisedSecondaryButton>
                    </Link>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
