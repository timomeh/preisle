import { persist } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import { createStore } from 'zustand/vanilla'

import { track } from './analytics'
import { invariant } from './invariant'
import { evaluateGuess, type Evaluation } from './score'

type PuzzleId = number

type Guess = {
  price: number
  evaluation: Evaluation
}

export type Round = {
  index: number
  startedAt: number | null
  completedAt: number | null
  guesses: Guess[]
  subtotal: number
}

export type Game = {
  puzzleId: PuzzleId
  startedAt: number
  completedAt: number | null
  total: number
  rounds: Round[]
}

type GameStoreState = {
  currentGameId: number | null
  games: { [puzzleId: PuzzleId]: Game }
}

type GameStoreStateActions = {
  startGame: (puzzleId: PuzzleId) => void
  endGame: (puzzleId: PuzzleId) => void
  addGuess: (
    puzzleId: PuzzleId,
    roundIndex: number,
    guess: { guessed: number; actual: number },
  ) => Evaluation | null
  nextRound: (puzzleId: PuzzleId, nextRoundIndex: number) => void
}

type GameStore = GameStoreState & GameStoreStateActions

export const gameStore = createStore<GameStore>()(
  persist(
    immer((set) => ({
      currentGameId: null,
      games: {},

      startGame: (puzzleId) => {
        set((state) => {
          if (!state.games[puzzleId]) {
            state.currentGameId = puzzleId

            track('game_started', {
              puzzle_id: String(puzzleId),
            })
          }

          state.games[puzzleId] ||= {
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

      endGame: (puzzleId) => {
        set((state) => {
          const game = state.games[puzzleId]
          invariant(game, 'game does not exist')

          const rounds = game.rounds
          invariant(rounds.length === 5, 'too few rounds')
          invariant(rounds.at(-1)?.completedAt, 'last round incomplete')

          if (!game.completedAt) {
            game.total = game.rounds.reduce(
              (total, round) => total + round.subtotal,
              0,
            )

            game.completedAt = Date.now()
            state.currentGameId = null

            track('game_completed', {
              puzzle_id: puzzleId,
              total_difference_cents: game.total,
            })
          }
        })
      },

      addGuess: (puzzleId, roundIndex, { guessed, actual }) => {
        let evaluation: Evaluation | null = null

        set((state) => {
          const game = state.games[puzzleId]
          invariant(game, 'game does not exist')

          const round = game.rounds[roundIndex]
          invariant(round, 'round does not exist')
          invariant(round.completedAt === null, 'round is completed')
          invariant(round.guesses.length < 6, 'guesses exhausted')

          evaluation = evaluateGuess(guessed, actual)

          round.guesses.push({
            price: guessed,
            evaluation,
          })
          round.subtotal = Math.abs(guessed - actual)

          // round is over
          if (
            evaluation.band === 'exact' ||
            evaluation.band === 'win' ||
            round.guesses.length >= 6
          ) {
            round.completedAt = Date.now()

            track('round_completed', {
              puzzle_id: puzzleId,
              round: roundIndex + 1,
              attempts: round.guesses.length,
              outcome: evaluation.band,
            })
          }

          state.currentGameId = puzzleId
        })

        return evaluation
      },

      nextRound: (puzzleId: PuzzleId, nextRoundIndex: number) => {
        set((state) => {
          const game = state.games[puzzleId]
          invariant(game, 'game does not exist')

          invariant(nextRoundIndex < 5, 'next round index out of bounds')

          const previousRound = game.rounds[nextRoundIndex - 1]
          invariant(previousRound, 'previous round does not exist')
          invariant(previousRound.completedAt, 'previous round not completed')

          // store in-progress game
          if (!game.rounds[nextRoundIndex]) {
            state.currentGameId = puzzleId
          }

          game.rounds[nextRoundIndex] ||= {
            index: nextRoundIndex,
            subtotal: 0,
            startedAt: Date.now(),
            completedAt: null,
            guesses: [],
          }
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
      migrate: (persisted: any, _version) => {
        // if (version === 1) {
        //   persisted.lastPlayedPuzzleId = persisted.currentGameId
        //   delete persisted.currentGameId
        // }

        return persisted
      },
    },
  ),
)
