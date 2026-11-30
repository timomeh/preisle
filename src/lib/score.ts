export type GuessDirection = 'none' | 'higher' | 'lower'
export type GuessBand = 'exact' | 'win' | 'close' | 'far'

export type Evaluation = {
  direction: GuessDirection
  band: GuessBand
}

export function evaluateGuess(guessed: number, actual: number): Evaluation {
  if (guessed === actual) {
    return { direction: 'none', band: 'exact' }
  }

  const winBand = [actual * 0.95, actual * 1.05] as const
  if (guessed >= winBand[0] && guessed <= winBand[1]) {
    return { direction: 'none', band: 'win' }
  }

  const closeBand = [actual * 0.8, actual * 1.2] as const
  return {
    direction: guessed > actual ? 'lower' : 'higher',
    band: guessed >= closeBand[0] && guessed <= closeBand[1] ? 'close' : 'far',
  }
}
