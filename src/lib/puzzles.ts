export async function fetchPuzzles() {
  return {
    puzzles: ['2026-11-30'],
  }
}

export async function fetchPuzzle(puzzleId: string) {
  return {
    id: puzzleId,
    rounds: [
      {
        short: 'Vollmilch',
        name: 'Frische Vollmilch 3,5 %, 1 Liter',
        store: 'REWE',
        location: 'Internet',
        image: '/milk.svg',
        checkedAt: Date.now(),
        discounted: false,
        price: 95,
      },
      {
        short: 'Maxi King',
        name: 'Kinder Maxi Kind 3er',
        store: 'REWE',
        location: 'Internet',
        image: '/milk.svg',
        checkedAt: Date.now(),
        discounted: false,
        price: 199,
      },
      {
        short: 'Nutella',
        name: 'Ferrero Nutella 750g Glas',
        store: 'ALDI Nord',
        location: 'Internet',
        image: '/milk.svg',
        checkedAt: Date.now(),
        discounted: true,
        price: 579,
      },
      {
        short: 'Sprudel',
        name: 'San Pellegrino Mineralwasser Sprudel 6x1l (EINWEG)',
        store: 'REWE',
        location: 'Internet',
        image: '/milk.svg',
        checkedAt: Date.now(),
        discounted: false,
        price: 714,
      },
      {
        short: 'Kauknochen',
        name: '8in1 Delights Kauknochen trocken 1 Stück',
        store: 'REWE',
        location: 'Internet',
        image: '/milk.svg',
        checkedAt: Date.now(),
        discounted: false,
        price: 549,
      },
    ],
  }
}
