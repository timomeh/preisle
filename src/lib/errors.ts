/** The game exists, but can't be played */
export class GameLockedError extends Error {
  constructor() {
    super('Game locked')
    this.name = 'GameLockedError'
  }
}

/** The previous round was not completed */
export class RoundLockedError extends Error {
  constructor() {
    super('Round locked')
    this.name = 'RoundLockedError'
  }
}

/** The game was not yet started, though the puzzle exists */
export class GameUnplayedError extends Error {
  constructor() {
    super('Game unplayed')
    this.name = 'GameUnplayedError'
  }
}

/** The game was started but not yet completed */
export class GameUncompletedError extends Error {
  constructor() {
    super('Game uncompleted')
    this.name = 'GameUncompletedError'
  }
}
