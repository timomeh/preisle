import { createFileRoute, useRouter } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { useStore } from 'zustand'

import { track } from '#/lib/analytics'
import { formatEuros } from '#/lib/format'
import { fetchPuzzle, fetchPuzzles } from '#/lib/puzzles'
import { evaluateGuess } from '#/lib/score'
import { gameStore } from '#/lib/store'
import { BasketItem } from '#/ui/BasketItem'
import { GameExplanation } from '#/ui/GameExplanation'
import { Guess } from '#/ui/Guess'
import { ImageCredit } from '#/ui/ImageCredit'
import { Numpad } from '#/ui/Numpad'
import { PriceOutput } from '#/ui/PriceOutput'
import { RaisedButton } from '#/ui/RaisedButton'
import { StoreBadge } from '#/ui/StoreBadge'

export const Route = createFileRoute('/')({
  component: Puzzle,
  pendingComponent: LoadingScreen,
  loader: async () => {
    const { currentGameId, games } = gameStore.getState()
    const puzzles = await fetchPuzzles()
    const lastGame = Object.values(games).sort(
      (a, b) => b.startedAt - a.startedAt,
    )[0]
    const latestId = puzzles.puzzles
      .filter((id) => id <= Date.now())
      .sort((a, b) => b - a)[0]
    const puzzleId = currentGameId ?? lastGame?.puzzleId ?? latestId
    const puzzle = puzzleId === undefined ? null : await fetchPuzzle(puzzleId)
    return { puzzle, puzzles }
  },
})

function LoadingScreen() {
  return (
    <main className="flex h-dvh items-center justify-center overflow-hidden">
      <div className="flex h-full min-h-0 max-h-200 w-full max-w-135 flex-col gap-2">
        <div className="h-[15%] max-h-28 min-h-0 shrink-0"></div>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2 overflow-hidden rounded-md bg-white p-2 shadow-md dark:bg-stone-800 sm:p-3">
          Momentle, lade Daten...
        </div>
        <div className="shrink-0 pb-1 text-center text-xs text-stone-500 dark:text-stone-400">
          by Timo Mämecke
        </div>
      </div>
    </main>
  )
}

function Puzzle() {
  const { puzzle, puzzles } = Route.useLoaderData()
  const game = useStore(gameStore, (state) => puzzle && state.games[puzzle.id])
  const router = useRouter()
  const [now, setNow] = useState(Date.now)
  const nextId = puzzles.puzzles
    .filter((id) => id > now)
    .sort((a, b) => a - b)[0]

  useEffect(() => {
    if (puzzle) return
    const clock = setInterval(() => setNow(Date.now()), 1000)
    const interval = setInterval(() => void router.invalidate(), 60000)
    return () => {
      clearInterval(clock)
      clearInterval(interval)
    }
  }, [puzzle, router])

  useEffect(() => {
    if (!puzzle && puzzles.puzzles.some((id) => id <= now))
      void router.invalidate()
  }, [puzzle, puzzles, now, router])

  return (
    <main className="flex h-dvh items-center justify-center overflow-hidden">
      <div className="flex h-full min-h-0 max-h-200 w-full max-w-135 flex-col gap-2">
        <div className="h-[15%] max-h-28 min-h-0 shrink-0">
          {puzzle && <Rounds />}
        </div>
        <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2 overflow-hidden rounded-md bg-white p-2 shadow-md dark:bg-stone-800 sm:p-3">
          {!puzzle ? (
            <div className="flex flex-1 items-center justify-center p-4 text-center">
              {nextId === undefined
                ? 'Noch kein Spiel verfügbar. Schau bald wieder vorbei!'
                : `Nächstes Spiel in ${formatCountdown(Math.ceil((nextId - now) / 1000))}`}
            </div>
          ) : game ? (
            <Game />
          ) : (
            <Start />
          )}
        </div>
        <div className="shrink-0 pb-1 text-center text-xs text-stone-500 dark:text-stone-400">
          by Timo Mämecke
        </div>
      </div>
    </main>
  )
}

function Game() {
  const { puzzle: loadedPuzzle } = Route.useLoaderData()
  const puzzle = loadedPuzzle!
  const game = useStore(gameStore, (state) => state.games[puzzle.id])

  if (!game) {
    // this sound never happen
    return <Start />
  }

  if (game.completedAt) {
    return <Summary />
  }

  return (
    <>
      <ProductDisplay />
      <PriceEntry />
    </>
  )
}

function Start() {
  const { puzzle: loadedPuzzle } = Route.useLoaderData()
  const puzzle = loadedPuzzle!
  const startGame = useStore(gameStore, (state) => state.startGame)

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto p-4">
      <div className="my-auto flex w-full flex-col items-center gap-4 text-center sm:gap-5">
        <div>
          <h1 className="text-[clamp(28px,4vw,40px)] font-bold text-orange-700 dark:text-orange-300">
            PREISLE
          </h1>
        </div>
        <GameExplanation />
        <div className="h-20 w-full shrink-0 text-[clamp(18px,2vw,26px)]">
          <RaisedButton
            color="highlight"
            onClick={() => {
              startGame(puzzle.id)
              track('game_started', { puzzle_id: puzzle.id })
            }}
          >
            Start!
          </RaisedButton>
        </div>
      </div>
    </div>
  )
}

function Summary() {
  const { puzzle: loadedPuzzle, puzzles } = Route.useLoaderData()
  const puzzle = loadedPuzzle!
  const router = useRouter()
  const game = useStore(gameStore, (state) => state.games[puzzle.id])
  const games = useStore(gameStore, (state) => state.games)
  const startGame = useStore(gameStore, (state) => state.startGame)
  const [now, setNow] = useState(Date.now)
  const [shareMessage, setShareMessage] = useState('')
  const explanationDialog = useRef<HTMLDialogElement>(null)
  const nextId = puzzles.puzzles
    .filter((id) => id > puzzle.id && id <= now && !games[id])
    .sort((a, b) => b - a)[0]
  const nextAvailableAt = puzzles.puzzles
    .filter((id) => id > now && !games[id])
    .sort((a, b) => a - b)[0]
  const remaining =
    nextAvailableAt === undefined
      ? null
      : Math.max(0, Math.ceil((nextAvailableAt - now) / 1000))

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => void router.invalidate(), 60000)
    return () => clearInterval(interval)
  }, [router])

  if (!game) return null

  async function share() {
    const date = new Date(puzzle.id).toLocaleDateString('de-DE', {
      timeZone: 'Europe/Berlin',
    })

    const guesses = game!.rounds
      .map((round) =>
        round.guesses
          .map(({ evaluation }) => {
            if (evaluation.band === 'exact') return '❇️'
            if (evaluation.band === 'win') return '✅'
            if (evaluation.band === 'close') {
              return evaluation.direction === 'lower' ? '↘️' : '↗️'
            }
            return evaluation.direction === 'lower' ? '⬇️' : '⬆️'
          })
          .join(''),
      )
      .join('\n')

    const text = `Preisle ${date}\nMeine Abweichung: ${formatEuros(game!.total)}\n\n${guesses}\n\nKassier mit auf preisle.timo.wtf`
    try {
      if (navigator.share) {
        await navigator.share({ text })
        track('result_shared', { method: 'share' })
      } else {
        await navigator.clipboard.writeText(text)
        track('result_shared', { method: 'clipboard' })
        setShareMessage('Ergebnis kopiert!')
      }
    } catch {
      setShareMessage('Teilen nicht möglich.')
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 overflow-y-auto p-4 text-center">
      <h1 className="text-[clamp(24px,3vw,36px)] font-bold text-orange-700 dark:text-orange-300">
        EINKAUF ERLEDIGT!
      </h1>
      <p>Deine gesamte Abweichung</p>
      <p className="text-[clamp(32px,5vw,48px)] font-bold">
        {formatEuros(game.total)}
      </p>
      <p className="text-[clamp(12px,1.2vw,16px)]">
        {game.total === 0
          ? 'Punktgenau kassiert! Kundschaft und Marktleitung sind begeistert.'
          : 'Trotz kaputtem PC die Kasse gemeistert! Je näher an 0€, desto zufriedener sind Kundschaft und Marktleitung.'}
      </p>
      <div className="h-16 w-full shrink-0 text-[clamp(16px,2vw,22px)]">
        <RaisedButton color="secondary" onClick={() => void share()}>
          ERGEBNIS TEILEN
        </RaisedButton>
      </div>
      {shareMessage && <output>{shareMessage}</output>}
      {nextId !== undefined ? (
        <div className="h-16 w-full shrink-0 text-[clamp(16px,2vw,22px)]">
          <RaisedButton
            color="highlight"
            onClick={() => {
              startGame(nextId)
              track('game_started', { puzzle_id: nextId })
              void router.invalidate()
            }}
          >
            NÄCHSTES SPIEL
          </RaisedButton>
        </div>
      ) : remaining !== null ? (
        <p>
          Nächstes Spiel in{' '}
          <span className="whitespace-nowrap">
            {formatCountdown(remaining)}
          </span>
        </p>
      ) : (
        <p>Das nächste Spiel ist noch nicht angekündigt.</p>
      )}
      <button
        type="button"
        className="min-h-8 cursor-pointer text-sm text-orange-700 underline underline-offset-2 dark:text-orange-300"
        onClick={() => {
          explanationDialog.current?.showModal()
          track('rules_opened')
        }}
      >
        So funktioniert's
      </button>
      <dialog
        ref={explanationDialog}
        aria-labelledby="explanation-title"
        className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-md bg-white p-4 text-stone-800 shadow-md backdrop:bg-black/50 dark:bg-stone-800 dark:text-stone-100 sm:p-6"
      >
        <h2
          id="explanation-title"
          className="text-xl font-bold text-orange-700 dark:text-orange-300"
        >
          So funktioniert's
        </h2>
        <div className="mt-4 flex flex-col gap-4">
          <GameExplanation />
        </div>
        <form method="dialog" className="mt-5 h-12">
          <RaisedButton type="submit" color="regular" autoFocus>
            SCHLIESSEN
          </RaisedButton>
        </form>
      </dialog>
    </div>
  )
}

function formatCountdown(remaining: number) {
  return [
    Math.floor(remaining / 3600),
    Math.floor(remaining / 60) % 60,
    remaining % 60,
  ]
    .map((part) => String(part).padStart(2, '0'))
    .join(':')
}

function ProductDisplay() {
  const { puzzle: loadedPuzzle } = Route.useLoaderData()
  const puzzle = loadedPuzzle!
  const round = useStore(gameStore, (state) =>
    state.games[state.currentGameId ?? -1]?.rounds.at(-1),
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
        <div className="relative flex min-h-0 min-w-0 flex-1 items-center justify-center bg-white dark:bg-stone-200">
          <div className="absolute top-1 left-1">
            <StoreBadge store={article.store} />
          </div>
          {article.discounted && (
            <span className="absolute right-1 bottom-2 -rotate-6 bg-red-600 py-1 pr-2 pl-4 text-[clamp(10px,1vw,13px)] font-bold leading-tight text-white [clip-path:polygon(0_50%,10px_0,100%_0,100%_100%,10px_100%)]">
              <span className="absolute top-1/2 left-1.5 h-1 w-1 -translate-y-1/2 rounded-full bg-white" />
              IM ANGEBOT!
            </span>
          )}
          <img
            className="h-full w-full object-contain p-2 sm:p-3"
            src={article.image}
            alt={article.name}
          />
          {article.imageLabel && (
            <span className="absolute bottom-2 left-1 max-w-[50%] rounded-sm bg-stone-800 px-2 py-1 text-[clamp(14px,1.5vw,18px)] font-bold leading-tight break-words text-white">
              {article.imageLabel}
            </span>
          )}
        </div>
        <Guesses />
      </div>
      <div className="shrink-0 pt-2 text-[clamp(18px,2vw,24px)] font-bold leading-tight">
        {article.name}
      </div>
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-2 text-[clamp(10px,1vw,13px)] text-stone-500 dark:text-stone-400">
        <span>
          Preisstand:{' '}
          {new Date(article.checkedAt).toLocaleDateString('de-DE', {
            timeZone: 'Europe/Berlin',
          })}
        </span>
        {article.imageCredit && <ImageCredit credit={article.imageCredit} />}
      </div>
    </section>
  )
}

function Guesses() {
  const { puzzle: loadedPuzzle } = Route.useLoaderData()
  const puzzle = loadedPuzzle!
  const round = useStore(gameStore, (state) =>
    state.games[state.currentGameId ?? -1]?.rounds.at(-1),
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

  const { puzzle: loadedPuzzle } = Route.useLoaderData()
  const puzzle = loadedPuzzle!
  const round = useStore(gameStore, (state) =>
    state.games[state.currentGameId ?? -1]?.rounds.at(-1),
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
    addGuess(guessed, article.price, evaluation)
    const completedRound = gameStore.getState().games[puzzle.id]?.rounds.at(-1)
    if (completedRound?.completedAt) {
      track('round_completed', {
        puzzle_id: puzzle.id,
        round: completedRound.index + 1,
        attempts: completedRound.guesses.length,
        outcome:
          evaluation.band === 'exact' || evaluation.band === 'win'
            ? evaluation.band
            : 'max_attempts',
      })
    }
  }

  function handleNext() {
    setDigits('')
    nextRound()
  }

  function handleEnd() {
    setDigits('')
    endGame()
    const completedGame = gameStore.getState().games[puzzle.id]
    if (completedGame) {
      track('game_completed', {
        puzzle_id: puzzle.id,
        total_difference_cents: completedGame.total,
      })
    }
  }

  if (round.completedAt) {
    const lastGuess = round.guesses.at(-1)
    const band = lastGuess?.evaluation.band
    const close = band === 'exact' || band === 'win' || band === 'close'

    return (
      <section className="grid min-h-0 flex-3 grid-rows-[minmax(0,1fr)_minmax(0,4fr)_minmax(0,1fr)] gap-1 sm:gap-2">
        <PriceOutput
          value={formatEuros(article.price)}
          variant={band === 'win' || band === 'exact' ? 'success' : 'error'}
        />
        <div className="min-h-0 flex flex-col items-center justify-center text-center">
          <p className="text-[clamp(20px,2.5vw,28px)] font-bold">
            Abweichung: {formatEuros(round.subtotal)}
          </p>
          <p className="text-[clamp(14px,1.5vw,18px)] text-orange-700 dark:text-orange-300">
            {band === 'exact'
              ? 'PUNKTGENAU! ALLE SIND ZUFRIEDEN!'
              : lastGuess && lastGuess.price > article.price
                ? close
                  ? 'KNAPP DRÜBER – DIE MARKTLEITUNG IST ZUFRIEDEN!'
                  : 'ZU TEUER – DIE KUNDSCHAFT IST VERÄRGERT!'
                : close
                  ? 'KNAPP DRUNTER – DIE KUNDSCHAFT IST ZUFRIEDEN!'
                  : 'ZU GÜNSTIG – DIE MARKTLEITUNG IST VERÄRGERT!'}
          </p>
        </div>
        <div className="min-h-0 text-[clamp(18px,2vw,26px)]">
          <RaisedButton
            color="highlight"
            onClick={() => (round.index === 4 ? handleEnd() : handleNext())}
          >
            {round.index === 4 ? 'SPIEL BEENDEN' : 'NÄCHSTER ARTIKEL'}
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
  const { puzzle: loadedPuzzle } = Route.useLoaderData()
  const puzzle = loadedPuzzle!
  const rounds =
    useStore(gameStore, (state) => state.games[puzzle.id]?.rounds) ?? []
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
          score={rounds[4]?.subtotal}
        />
      </div>
    </aside>
  )
}
