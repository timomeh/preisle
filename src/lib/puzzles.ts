export type ImageCredit = {
  creator: string
  source: string
  imageUrl: string
  license: string
  licenseUrl: string
  changes: string | null
}

export type PuzzleRound = {
  short: string
  name: string
  store: string
  location: string
  image: string
  imageLabel?: string | null
  imageSource?: 'genai' | null
  checkedAt: number
  discounted: boolean
  price: number
  imageCredit?: ImageCredit | null
}

export type Puzzle = {
  id: number
  rounds: PuzzleRound[]
}

const api = 'https://preisle-api.timo.wtf'

export async function fetchPuzzles(): Promise<{ puzzles: number[] }> {
  const response = await fetch(`${api}/config.json`)
  if (!response.ok) throw new Error('Failed to fetch puzzles')
  return response.json()
}

export async function fetchPuzzle(puzzleId: number): Promise<Puzzle> {
  const response = await fetch(`${api}/puzzles/${puzzleId}.json`)
  if (!response.ok) throw new Error(`Failed to fetch puzzle ${puzzleId}`)
  return response.json()
}
