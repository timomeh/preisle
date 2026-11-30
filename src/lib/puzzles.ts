export async function fetchPuzzles() {
  const now = new Date()
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Berlin',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
  const tomorrow = new Date(`${today}T00:00:00Z`)
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1)
  const tomorrowDate = tomorrow.toISOString().slice(0, 10)
  // Berlin's daylight-saving transitions happen after midnight.
  const offset = new Intl.DateTimeFormat('en', {
    timeZone: 'Europe/Berlin',
    timeZoneName: 'shortOffset',
  })
    .formatToParts(new Date(`${tomorrowDate}T00:00:00Z`))
    .find((part) => part.type === 'timeZoneName')?.value
  const hours = Number(offset?.replace('GMT', '') || '0')
  const next = tomorrow.getTime() - hours * 60 * 60 * 1000
  const todayOffset = new Intl.DateTimeFormat('en', {
    timeZone: 'Europe/Berlin',
    timeZoneName: 'shortOffset',
  })
    .formatToParts(new Date(`${today}T00:00:00Z`))
    .find((part) => part.type === 'timeZoneName')?.value
  const todayHours = Number(todayOffset?.replace('GMT', '') || '0')
  const current =
    new Date(`${today}T00:00:00Z`).getTime() - todayHours * 60 * 60 * 1000

  return {
    puzzles: [current, next],
  }
}

export async function fetchPuzzle(puzzleId: number) {
  return {
    id: puzzleId,
    rounds: [
      {
        short: 'Vollmilch',
        name: 'Frische Vollmilch 3,5 %, 1 Liter',
        store: 'LIDL',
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
