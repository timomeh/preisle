import { createFileRoute } from '@tanstack/react-router'
import { useRef, useState } from 'react'
import { useStore } from 'zustand'

import { formatEuros } from '#/lib/format'
import { fetchPuzzle, fetchPuzzles } from '#/lib/puzzles'
import { evaluateGuess } from '#/lib/score'
import { gameStore } from '#/lib/store'
import { BasketItem } from '#/ui/BasketItem'
import { Guess } from '#/ui/Guess'
import { Numpad } from '#/ui/Numpad'
import { PriceOutput } from '#/ui/PriceOutput'
import { RaisedButton } from '#/ui/RaisedButton'

export const Route = createFileRoute('/')({
  component: Puzzle,
  pendingComponent: LoadingScreen,
  loader: async () => {
    const currentGameId = gameStore.getState().currentGameId
    const puzzles = await fetchPuzzles()
    const puzzle = await fetchPuzzle(currentGameId || puzzles.puzzles[0])
    return { puzzle }
  },
})

function LoadingScreen() {
  return (
    <main className="flex h-dvh items-center justify-center overflow-hidden">
      <div className="flex h-full min-h-0 max-h-200 w-full max-w-135 flex-col gap-2">
        <div className="h-[15%] max-h-28 min-h-0 shrink-0">
          <Rounds />
        </div>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2 overflow-hidden rounded-md bg-white p-2 shadow-md dark:bg-stone-800 sm:p-3">
          Loading...
        </div>
      </div>
    </main>
  )
}

function Puzzle() {
  const { puzzle } = Route.useLoaderData()
  const currentGameId = useStore(gameStore, (state) => state.currentGameId)

  return (
    <main className="flex h-dvh items-center justify-center overflow-hidden">
      <div className="flex h-full min-h-0 max-h-200 w-full max-w-135 flex-col gap-2">
        <div className="h-[15%] max-h-28 min-h-0 shrink-0">
          <Rounds />
        </div>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2 overflow-hidden rounded-md bg-white p-2 shadow-md dark:bg-stone-800 sm:p-3">
          {puzzle.id === currentGameId ? <Game /> : <Start />}
        </div>
      </div>
    </main>
  )
}

function Game() {
  const game = useStore(
    gameStore,
    (state) => state.games[state.currentGameId || '-'],
  )

  if (!game) {
    // this sound never happen
    return <Start />
  }

  if (game.completedAt) {
    return <>Summary!</>
  }

  return (
    <>
      <ProductDisplay />
      <PriceEntry />
    </>
  )
}

function Start() {
  const { puzzle } = Route.useLoaderData()
  const startGame = useStore(gameStore, (state) => state.startGame)

  return (
    <div className="flex min-h-0 min-w-0 flex-1 items-center justify-center">
      <div className="h-20 w-full text-[clamp(18px,2vw,26px)]">
        <RaisedButton
          color="highlight"
          onClick={() => {
            startGame(puzzle.id)
          }}
        >
          Start!
        </RaisedButton>
      </div>
    </div>
  )
}

function ProductDisplay() {
  const { puzzle } = Route.useLoaderData()
  const round = useStore(gameStore, (state) =>
    state.games[state.currentGameId || '-']?.rounds.at(-1),
  )

  if (!round) return null

  const article = puzzle.rounds[round.index]
  if (!article) return null

  return (
    <section className="flex min-h-0 min-w-0 flex-2 flex-col">
      <div className="flex shrink-0 justify-between pb-1 text-[clamp(12px,1.2vw,16px)] font-bold text-orange-700 dark:text-orange-300">
        <span>ARTIKEL {round.index + 1}</span>
        <span>{round.index + 1} / 5</span>
      </div>
      <div className="flex min-h-0 flex-1 gap-2 sm:gap-3 border-y border-stone-200 dark:border-stone-700">
        <div className="flex min-h-0 min-w-0 flex-1 items-center justify-center bg-white dark:bg-stone-200">
          <div className="aspect-square h-full max-w-full">
            <img
              className="h-full w-full object-contain"
              src={article.image}
              alt="Packung Vollmilch"
            />
          </div>
        </div>
        <Guesses />
      </div>
      <div className="shrink-0 pt-2 text-[clamp(18px,2vw,24px)] font-bold leading-tight">
        {article.name}
      </div>
    </section>
  )
}

function Guesses() {
  const { puzzle } = Route.useLoaderData()
  const round = useStore(gameStore, (state) =>
    state.games[state.currentGameId || '-']?.rounds.at(-1),
  )

  if (!round) return null

  const article = puzzle.rounds[round.index]
  if (!article) return null

  const guesses = round.guesses

  return (
    <div
      aria-label="Bisherige Versuche"
      className="grid min-h-0 w-max max-w-[55%] min-w-36 shrink-0 grid-rows-6 divide-y divide-stone-200 dark:divide-stone-700"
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
  )
}

function PriceEntry() {
  const [digits, setDigits] = useState('')
  const [errInput, setErrInput] = useState(false)
  const errTimeout = useRef<NodeJS.Timeout>(null)

  const { puzzle } = Route.useLoaderData()
  const round = useStore(gameStore, (state) =>
    state.games[state.currentGameId || '-']?.rounds.at(-1),
  )

  const addGuess = useStore(gameStore, (state) => state.addGuess)
  const nextRound = useStore(gameStore, (state) => state.nextRound)
  const endGame = useStore(gameStore, (state) => state.endGame)

  if (!round) return null

  const article = puzzle.rounds[round.index]
  if (!article) return null

  function handleGuess() {
    if (!round) return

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

    const evaluation = evaluateGuess(guessed, article.price)
    addGuess(guessed, evaluation)
  }

  function handleNext() {
    setDigits('')
    nextRound()
  }

  function handleEnd() {
    setDigits('')
    endGame()
  }

  if (round.completedAt && round.index === 4) {
    const band = round.guesses.at(-1)?.evaluation.band

    return (
      <section className="grid min-h-0 flex-3 grid-rows-[minmax(0,1fr)_minmax(0,4fr)_minmax(0,1fr)] gap-1 sm:gap-2">
        <PriceOutput
          value={formatEuros(article.price)}
          variant={band === 'win' || band === 'exact' ? 'success' : 'error'}
        />
        <div className="min-h-0 text-[clamp(18px,2vw,26px)]">
          <RaisedButton color="highlight" onClick={() => handleEnd()}>
            FERTIG
          </RaisedButton>
        </div>
      </section>
    )
  }

  if (round.completedAt) {
    const band = round.guesses.at(-1)?.evaluation.band

    return (
      <section className="grid min-h-0 flex-3 grid-rows-[minmax(0,1fr)_minmax(0,4fr)_minmax(0,1fr)] gap-1 sm:gap-2">
        <PriceOutput
          value={formatEuros(article.price)}
          variant={band === 'win' || band === 'exact' ? 'success' : 'error'}
        />
        <div className="min-h-0 text-[clamp(18px,2vw,26px)]">
          <RaisedButton color="highlight" onClick={() => handleNext()}>
            WEITER
          </RaisedButton>
        </div>
      </section>
    )
  }

  return (
    <section className="grid min-h-0 flex-3 grid-rows-[minmax(0,1fr)_minmax(0,4fr)_minmax(0,1fr)] gap-1 sm:gap-2">
      <PriceOutput
        value={errInput ? '#ERROR!' : formatEuros(Number(digits || '0'))}
        variant={errInput ? 'error' : undefined}
      />
      <Numpad
        onDigit={(num) =>
          setDigits((current) =>
            (current + String(num)).replace(/^0+/, '').slice(0, 5),
          )
        }
        onClear={() => setDigits('')}
        onBack={() => setDigits((current) => current.slice(0, -1))}
      />
      <div className="min-h-0 text-[clamp(18px,2vw,26px)]">
        <RaisedButton color="highlight" onClick={() => handleGuess()}>
          PREIS PRÜFEN ↵
        </RaisedButton>
      </div>
    </section>
  )
}

function Rounds() {
  const { puzzle } = Route.useLoaderData()
  const rounds =
    useStore(gameStore, (state) => state.games[puzzle.id || '-']?.rounds) ?? []
  const articles = puzzle.rounds

  return (
    <aside className="flex h-full min-h-0 flex-col overflow-hidden rounded-md bg-white shadow-md dark:bg-stone-800">
      <div className="shrink-0 bg-orange-600 px-3 py-1 text-[clamp(14px,1.5vw,18px)] text-white">
        WARENKORB
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-5 divide-x divide-stone-200 dark:divide-stone-700">
        <BasketItem
          number={1}
          status={
            rounds[0]?.completedAt
              ? 'completed'
              : rounds[0]
                ? 'current'
                : 'pending'
          }
          name={articles[0]?.short ?? undefined}
          actual={articles[0]?.price ?? undefined}
          score={rounds[0]?.subtotal}
        />
        <BasketItem
          number={2}
          status={
            rounds[1]?.completedAt
              ? 'completed'
              : rounds[1]
                ? 'current'
                : 'pending'
          }
          name={articles[1]?.short ?? undefined}
          actual={articles[1]?.price ?? undefined}
          score={rounds[1]?.subtotal}
        />
        <BasketItem
          number={3}
          status={
            rounds[2]?.completedAt
              ? 'completed'
              : rounds[2]
                ? 'current'
                : 'pending'
          }
          name={articles[2]?.short ?? undefined}
          actual={articles[2]?.price ?? undefined}
          score={rounds[2]?.subtotal}
        />
        <BasketItem
          number={4}
          status={
            rounds[3]?.completedAt
              ? 'completed'
              : rounds[3]
                ? 'current'
                : 'pending'
          }
          name={articles[3]?.short ?? undefined}
          actual={articles[3]?.price ?? undefined}
          score={rounds[3]?.subtotal}
        />
        <BasketItem
          number={5}
          status={
            rounds[4]?.completedAt
              ? 'completed'
              : rounds[4]
                ? 'current'
                : 'pending'
          }
          name={articles[4]?.short ?? undefined}
          actual={articles[4]?.price ?? undefined}
          score={rounds[4]?.subtotal}
        />
      </div>
    </aside>
  )
}
