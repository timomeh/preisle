type GuessDirection = 'none' | 'higher' | 'lower'
type GuessBand = 'exact' | 'win' | 'close' | 'far'

export function Guess({
  num,
  price,
  band,
  direction,
}: {
  num: number
  price?: string
  band?: GuessBand
  direction?: GuessDirection
}) {
  const hint = band ? hints[band][direction ?? 'none'] : ''

  return (
    <div className="flex min-h-0 min-w-0 items-center gap-2 px-1 py-1 leading-tight sm:px-2">
      <span className="sr-only">Versuch {num}: </span>
      <span className="whitespace-nowrap text-[clamp(13px,1.4vw,17px)]">{price ?? '–'}</span>
      {hint && (
        <span
          data-band={band}
          className="
            whitespace-nowrap rounded-sm px-1 text-[clamp(9px,0.8vw,11px)]

            data-[band=far]:bg-red-100 data-[band=far]:text-red-700
            dark:data-[band=far]:bg-red-950 dark:data-[band=far]:text-red-300
            data-[band=close]:bg-amber-100 data-[band=close]:text-amber-800
            dark:data-[band=close]:bg-amber-950 dark:data-[band=close]:text-amber-300
            data-[band=win]:bg-lime-100 data-[band=win]:text-lime-800
            dark:data-[band=win]:bg-lime-950 dark:data-[band=win]:text-lime-300
            data-[band=exact]:bg-orange-100 data-[band=exact]:text-orange-800
            dark:data-[band=exact]:bg-orange-950 dark:data-[band=exact]:text-orange-300
          "
        >
          {hint}
        </span>
      )}
    </div>
  )
}

const hints: Record<GuessBand, Record<GuessDirection, string>> = {
  far: { higher: '↑ MEHR', lower: '↓ WENIGER', none: '' },
  close: { higher: '↑ ETWAS MEHR', lower: '↓ ETWAS WENIGER', none: '' },
  win: { higher: '✓ TREFFER', lower: '✓ TREFFER', none: '✓ TREFFER' },
  exact: { higher: '★ PUNKTGENAU', lower: '★ PUNKTGENAU', none: '★ PUNKTGENAU' },
}
