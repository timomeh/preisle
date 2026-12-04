import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowRight, Lock, Search } from 'pixelarticons/react'
import { useRef, useState } from 'react'
import Confetti from 'react-confetti-boom'
import { useStore } from 'zustand'

import { GameUnplayedError, RoundLockedError } from '#/lib/errors'
import { formatEuros } from '#/lib/format'
import { gameStore } from '#/lib/store'
import {
  ErrorIcon,
  ErrorMenuLink,
  ErrorScreen,
  UnexpectedErrorScreen,
} from '#/screens/ErrorScreen'
import { GameTopBar } from '#/screens/GameTopBar'
import { FillCard } from '#/ui/FillCard'
import { Guess } from '#/ui/Guess'
import { Numpad } from '#/ui/Numpad'
import { PriceOutput } from '#/ui/PriceOutput'
import { RaisedHighlightedButton } from '#/ui/RaisedButton'
import { StoreBadge } from '#/ui/StoreBadge'

export const Route = createFileRoute('/games/$puzzleId/rounds/$roundIndex')({
  component: RouteComponent,
  remountDeps: ({ params }) => params,
  beforeLoad: async ({ params, context }) => {
    const parsedRoundIndex = Number(params.roundIndex)
    const allowedRoundIndices = context.puzzle.rounds.map((_, i) => i)
    if (!allowedRoundIndices.includes(parsedRoundIndex)) {
      throw notFound()
    }

    const { games } = gameStore.getState()
    const game = games[context.puzzle.id]
    if (!game) {
      throw new GameUnplayedError()
    }

    const unlockedRoundIndex = game.rounds.length - 1
    if (parsedRoundIndex > unlockedRoundIndex) {
      throw new RoundLockedError()
    }

    return { roundIndex: parsedRoundIndex }
  },
  loader: async ({ context }) => {
    const round = context.puzzle.rounds[context.roundIndex]
    if (!round) {
      throw notFound()
    }

    return {
      rounds: context.puzzle.rounds,
      roundIndex: context.roundIndex,
      round,
    }
  },
  errorComponent: RoundErrorComponent,
  notFoundComponent: NotFoundComponent,
})

function RouteComponent() {
  const { puzzle } = Route.useRouteContext()
  const { roundIndex, rounds, round } = Route.useLoaderData()
  const playedRounds = useStore(
    gameStore,
    (state) => state.games[puzzle.id].rounds,
  )
  const isGameCompleted = useStore(
    gameStore,
    (state) => state.games[puzzle.id].completedAt !== null,
  )
  const userRound = playedRounds[roundIndex]
  const guesses = userRound.guesses

  const [digits, setDigits] = useState('')
  const [confetti, setConfetti] = useState(false)
  const [errInput, setErrInput] = useState(false)
  const errTimeout = useRef<NodeJS.Timeout>(null)

  const addGuess = useStore(gameStore, (state) => state.addGuess)
  const nextRound = useStore(gameStore, (state) => state.nextRound)
  const endGame = useStore(gameStore, (state) => state.endGame)

  function handleGuess() {
    const guessed = Number(digits || '0')
    setDigits('')

    if (guessed === 0) {
      if (errTimeout.current) clearTimeout(errTimeout.current)
      setErrInput(true)
      errTimeout.current = setTimeout(() => {
        setErrInput(false)
      }, 1000)
      return
    }

    const evaluation = addGuess(puzzle.id, roundIndex, {
      guessed,
      actual: round.price,
    })

    if (evaluation?.band === 'exact') {
      setConfetti(true)
    }
  }

  const lastGuess = userRound.guesses.at(-1)

  return (
    <>
      <GameTopBar
        rounds={rounds}
        userRounds={playedRounds}
        puzzleId={puzzle.id}
        currentRoundIndex={roundIndex}
        hasResultLink={isGameCompleted}
        hasMenuLink
      />
      <div className="h-2 shrink-0" />
      <FillCard>
        <div className="grid gap-2 grid-rows-[minmax(180px,auto)_80px_1fr] content-start min-h-0 min-w-0 flex-1 overflow-y-auto p-2">
          <div className="flex gap-2">
            <div className="w-[60%] h-full">
              <div className="w-full h-full rounded-sm shadow-inner border border-stone-300 dark:border-stone-500 relative flex items-center justify-center bg-stone-100 dark:bg-stone-200">
                <div className="absolute z-10 top-0 left-1 h-7 w-[80%] [view-transition-name:round-store]">
                  <StoreBadge store={round.store} />
                </div>
                {round.discounted && (
                  <span className="absolute right-0 bottom-2 z-10 [view-transition-name:round-discounted]">
                    <span className="block bg-red-800 pt-px pb-0.5 pl-0.5 [clip-path:polygon(2px_0,100%_0,100%_100%,2px_100%,2px_calc(100%-2px),0_calc(100%-2px),0_2px,2px_2px)]">
                      <span className="block bg-red-600 px-2 py-1 text-center text-[clamp(10px,1vw,13px)] font-bold leading-tight text-white">
                        €€ ANGEBOT!!
                      </span>
                    </span>
                  </span>
                )}
                <img
                  className="absolute inset-0 h-full w-full object-contain [view-transition-name:round-image]"
                  draggable={false}
                  src={round.image}
                  alt=""
                />
                {round.imageLabel && (
                  <span className="absolute bottom-0 h-8 w-[80%] left-0 p-1 [view-transition-name:round-image-label]">
                    <span className="max-w-[50%] rounded-sm bg-stone-800 px-2 py-1 text-[clamp(14px,1.5vw,18px)] font-bold leading-tight wrap-break-word text-white">
                      {round.imageLabel}
                    </span>
                  </span>
                )}
              </div>
            </div>

            <div
              aria-label="Bisherige Versuche"
              className="flex-1 grid my-px select-none grid-rows-6 divide-y divide-stone-200 dark:divide-stone-700 border-y border-stone-200 dark:border-stone-700"
            >
              <Guess
                num={1}
                guessed={guesses[0]?.price}
                evaluation={guesses[0]?.evaluation}
              />
              <Guess
                num={2}
                guessed={guesses[1]?.price}
                evaluation={guesses[1]?.evaluation}
              />
              <Guess
                num={3}
                guessed={guesses[2]?.price}
                evaluation={guesses[2]?.evaluation}
              />
              <Guess
                num={4}
                guessed={guesses[3]?.price}
                evaluation={guesses[3]?.evaluation}
              />
              <Guess
                num={5}
                guessed={guesses[4]?.price}
                evaluation={guesses[4]?.evaluation}
              />
              <Guess
                num={6}
                guessed={guesses[5]?.price}
                evaluation={guesses[5]?.evaluation}
              />
            </div>
          </div>

          <div className="min-h-0 flex flex-col">
            <div className="min-h-0">
              <div className="relative min-h-8.5 -mt-0.75">
                <div
                  className="invisible max-h-11.25 text-[clamp(18px,2vw,24px)] text-balance leading-tight"
                  aria-hidden="true"
                >
                  {round.name}
                </div>

                <div className="absolute @container-size inset-0 flex flex-col justify-center">
                  <div className="relative [@container(height>36px)]:text-[15px] [@container(height>36px)]:-top-1.5 top-0 text-[clamp(18px,2vw,24px)] text-balance leading-tight">
                    {round.name}
                  </div>
                </div>
              </div>
            </div>

            <div className="shrink-0 mt-auto">
              {userRound.completedAt && (
                <PriceOutput
                  value={formatEuros(round.price)}
                  variant={
                    lastGuess?.evaluation.band === 'win' ||
                    lastGuess?.evaluation.band === 'exact'
                      ? 'success'
                      : 'error'
                  }
                />
              )}
              {!userRound.completedAt && (
                <PriceOutput
                  value={
                    errInput ? '#ERROR!' : formatEuros(Number(digits || '0'))
                  }
                  variant={errInput ? 'error' : undefined}
                />
              )}
            </div>
          </div>

          <div className="h-full gap-2 flex flex-col justify-between">
            {!userRound.completedAt && (
              <div
                className="grid h-full min-h-0 grid-cols-3 grid-rows-5 gap-1 sm:gap-2 text-[clamp(16px,4vh,38px)]"
                aria-label="Ziffernblock"
              >
                <Numpad
                  onDigit={(num) =>
                    setDigits((current) =>
                      (current + String(num)).replace(/^0+/, '').slice(0, 5),
                    )
                  }
                  onClear={() => setDigits('')}
                  onBack={() => setDigits((current) => current.slice(0, -1))}
                />
                <button
                  className="h-full col-span-3 cursor-pointer min-h-0 w-full text-[clamp(18px,2vw,26px)]"
                  type="button"
                  onClick={handleGuess}
                >
                  <RaisedHighlightedButton>
                    PREIS PRÜFEN{' '}
                    <span className="inline-block -mt-2 ml-2 font-mono text-2xl">
                      ↵
                    </span>
                  </RaisedHighlightedButton>
                </button>
              </div>
            )}

            {userRound.completedAt && (
              <div className="flex-1 min-h-0 flex flex-col justify-between">
                <div className="flex flex-col flex-1 items-center justify-center">
                  <p className="text-[clamp(14px,1.4vw,18px)] leading-none text-stone-500 dark:text-stone-400">
                    ABWEICHUNG
                  </p>
                  <p className="text-[clamp(36px,4vw,48px)] mb-4">
                    {formatEuros(userRound.subtotal)}
                  </p>
                  <p className="text-center text-[clamp(14px,1.5vw,18px)] text-orange-700 dark:text-orange-300">
                    {lastGuess?.evaluation.band === 'exact' ? (
                      <>
                        PUNKTGENAU! ALLE SIND <br />
                        <span className="motion-safe:animate-blink text-xl dark:text-lime-400 text-lime-600">
                          ZUFRIEDEN!
                        </span>
                      </>
                    ) : lastGuess && lastGuess.price > round.price ? (
                      lastGuess?.evaluation.band === 'far' ? (
                        <>
                          ZU TEUER – DIE KUNDSCHAFT IST <br />
                          <span className="motion-safe:animate-blink text-xl dark:text-red-400 text-red-600">
                            VERÄRGERT!
                          </span>
                        </>
                      ) : (
                        <>
                          KNAPP DRÜBER – DIE MARKTLEITUNG IST <br />
                          <span className="motion-safe:animate-blink text-xl dark:text-lime-400 text-lime-600">
                            ZUFRIEDEN!
                          </span>
                        </>
                      )
                    ) : lastGuess?.evaluation.band === 'far' ? (
                      <>
                        ZU GÜNSTIG – DIE MARKTLEITUNG IST <br />
                        <span className="motion-safe:animate-blink text-xl dark:text-red-400 text-red-600">
                          VERÄRGERT!
                        </span>
                      </>
                    ) : (
                      <>
                        KNAPP DRUNTER – DIE KUNDSCHAFT IST
                        <br />
                        <span className="motion-safe:animate-blink text-xl dark:text-lime-400 text-lime-600">
                          ZUFRIEDEN!
                        </span>
                      </>
                    )}
                  </p>
                </div>

                <div className="h-16">
                  {roundIndex === rounds.length - 1 ? (
                    <Link
                      to="/games/$puzzleId/result"
                      params={{ puzzleId: String(puzzle.id) }}
                      className="text-[clamp(18px,2vw,26px)]"
                      onClick={() => {
                        if (!isGameCompleted) {
                          endGame(puzzle.id)
                        }
                      }}
                    >
                      <RaisedHighlightedButton>
                        <span>
                          {isGameCompleted ? 'ZUM ERGEBNIS' : 'SPIEL BEENDEN'}
                        </span>
                        <ArrowRight />
                      </RaisedHighlightedButton>
                    </Link>
                  ) : (
                    <Link
                      to="/games/$puzzleId/rounds/$roundIndex"
                      params={{
                        puzzleId: String(puzzle.id),
                        roundIndex: String(roundIndex + 1),
                      }}
                      className="text-[clamp(18px,2vw,26px)]"
                      onClick={() => {
                        nextRound(puzzle.id, roundIndex + 1)
                      }}
                      viewTransition={{ types: ['slide-left'] }}
                    >
                      <RaisedHighlightedButton>
                        <span>NÄCHSTER ARTIKEL</span>
                        <ArrowRight />
                      </RaisedHighlightedButton>
                    </Link>
                  )}
                </div>
              </div>
            )}
            {confetti && <Confetti mode="boom" launchSpeed={0.8} />}
          </div>
        </div>
      </FillCard>
    </>
  )
}

function RoundErrorComponent({
  error,
  reset,
}: {
  error: unknown
  reset: () => void
}) {
  const { puzzleId } = Route.useParams()
  const game = useStore(gameStore, (state) => state.games[Number(puzzleId)])

  if (error instanceof RoundLockedError) {
    return (
      <ErrorScreen>
        <ErrorIcon>
          <Lock aria-hidden="true" />
        </ErrorIcon>
        <h1 className="text-[clamp(24px,4vw,36px)] font-bold text-orange-700 dark:text-orange-300">
          RUNDE GESPERRT
        </h1>
        <p>
          Du hast die letzte Runde noch nicht abgeschlossen!
          <br />
          Schließe zuerst die vorherige Runde ab, um hier weiterzuspielen.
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
          Du hast dieses Preisle noch nicht begonnen. Starte es, um loszulegen.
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

function NotFoundComponent() {
  return (
    <ErrorScreen>
      <ErrorIcon>
        <Search aria-hidden="true" />
      </ErrorIcon>
      <h1 className="text-[clamp(24px,4vw,36px)] font-bold text-orange-700 dark:text-orange-300">
        RUNDE NICHT GEFUNDEN
      </h1>
      <p>Diese Runde gibt es nicht. Vielleicht stimmt die Adresse nicht?</p>
      <ErrorMenuLink />
    </ErrorScreen>
  )
}
