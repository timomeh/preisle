import { persist } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { createStore } from 'zustand/vanilla'

import type { Evaluation } from './score'

import { invariant } from './invariant'

type PuzzleId = number

type Guess = {
  price: number
  evaluation: Evaluation
}

type Round = {
  index: number
  startedAt: number | null
  completedAt: number | null
  guesses: Guess[]
  subtotal: number
}

type Game = {
  puzzleId: PuzzleId
  startedAt: number
  completedAt: number | null
  total: number
  rounds: Round[]
}

type GameStoreState = {
  currentGameId: PuzzleId | null
  games: { [puzzleId: PuzzleId]: Game }
}

type GameStoreStateActions = {
  startGame: (puzzleId: PuzzleId) => void
  endGame: () => void
  addGuess: (price: number, evaluation: Evaluation) => void
  nextRound: () => void
}

type GameStore = GameStoreState & GameStoreStateActions

export const gameStore = createStore<GameStore>()(
  persist(
    immer((set) => ({
      priceInput: null,
      currentGameId: null,
      games: {},

      startGame: (puzzleId) => {
        set((state) => {
          invariant(!state.games[puzzleId], 'start game: game already exists')

          state.currentGameId = puzzleId

          state.games[puzzleId] = {
            puzzleId: puzzleId,
            startedAt: Date.now(),
            completedAt: null,
            total: 0,
            rounds: [
              {
                index: 0,
                subtotal: 0,
                startedAt: Date.now(),
                completedAt: null,
                guesses: [],
              },
            ],
          }
        })
      },

      endGame: () => {
        set((state) => {
          invariant(state.currentGameId, 'end game: no current game id')

          const currentGame = state.games[state.currentGameId]
          invariant(currentGame, 'end game: game nonexistent')
          invariant(
            currentGame.rounds.length === 5 &&
              currentGame.rounds.at(-1)?.completedAt,
            'end game: game not finished',
          )

          currentGame.total = currentGame.rounds.reduce(
            (total, round) => total + round.subtotal,
            0,
          )
          currentGame.completedAt = Date.now()
          state.currentGameId = null
        })
      },

      addGuess: (price, evaluation) => {
        set((state) => {
          invariant(state.currentGameId, 'add guess: no current game id')

          const currentGame = state.games[state.currentGameId]
          invariant(currentGame, 'add guess: game nonexistent')

          const currentRound = currentGame.rounds.at(-1)
          invariant(currentRound, 'add guess: no current round (?)')
          invariant(
            currentRound.guesses.length < 7,
            'add guess: too many guesses',
          )

          currentRound.guesses.push({
            price,
            evaluation,
          })
          currentRound.subtotal += price

          if (evaluation.band === 'exact') {
            currentRound.subtotal = Math.round(currentRound.subtotal * 0.8)
          }

          // round is over
          if (
            evaluation.band === 'exact' ||
            evaluation.band === 'win' ||
            currentRound.guesses.length >= 6
          ) {
            currentRound.completedAt = Date.now()
          }
        })
      },

      nextRound: () => {
        set((state) => {
          invariant(state.currentGameId, 'next round: no current game id')

          const currentGame = state.games[state.currentGameId]
          invariant(currentGame, 'next round: game nonexistent')

          const lastRound = currentGame.rounds.at(-1)
          invariant(lastRound, 'next round: no last round')
          invariant(
            lastRound.completedAt,
            'next round: last round not completed',
          )
          invariant(
            currentGame.rounds.length < 5,
            'next round: too many rounds',
          )

          currentGame.rounds.push({
            index: lastRound.index + 1,
            subtotal: 0,
            startedAt: Date.now(),
            completedAt: null,
            guesses: [],
          })
        })
      },
    })),
    {
      name: 'preislestore',
      version: 1,
      partialize: (state) => ({
        currentGameId: state.currentGameId,
        games: state.games,
      }),
    },
  ),
)
