export type GuessDirection = 'none' | 'higher' | 'lower'
export type GuessBand = 'exact' | 'win' | 'close' | 'far'

export function evaluateTotal(cents: number) {
  if (cents === 0) return 'perfect'
  return cents <= 100 ? 'within' : 'outside'
}

export type Evaluation = {
  direction: GuessDirection
  band: GuessBand
}

export function evaluateGuess(guessed: number, actual: number): Evaluation {
  if (guessed === actual) {
    return { direction: 'none', band: 'exact' }
  }

  // Prices are in cents. Compare integer values so fractional-cent limits
  // never round up to include a guess outside the percentage band.
  const difference = Math.abs(guessed - actual)
  if (difference <= 15 && difference * 100 <= actual * 3) {
    return { direction: 'none', band: 'win' }
  }

  return {
    direction: guessed > actual ? 'lower' : 'higher',
    band: difference <= 100 && difference * 5 <= actual ? 'close' : 'far',
  }
}
