import {
  ArrowUpNarrowWide,
  Barcode,
  CheckDouble,
  Coins,
  Sparkle,
} from 'pixelarticons/react'

export function GameExplanation() {
  return (
    <>
      <p className="text-center text-[clamp(14px,1.4vw,18px)]">
        Die Kasse ist ausgefallen und der PC streikt. Jetzt bist du dran: Errate
        die Preise, bevor die Kundschaft bezahlt!
      </p>
      <ul className="w-full divide-y divide-stone-200 rounded-sm bg-stone-100 text-left text-[clamp(13px,1.3vw,17px)] dark:divide-stone-600 dark:bg-stone-700">
        <li className="flex items-center gap-3 px-3 py-2">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-orange-200 text-xl font-bold leading-none text-orange-800 dark:bg-orange-900 dark:text-orange-200"
          >
            <Barcode className="size-4" />
          </span>
          <span>Errate die Preise von 5 Artikeln.</span>
        </li>
        <li className="flex items-center gap-3 px-3 py-2">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-orange-200 text-xl font-bold leading-none text-orange-800 dark:bg-orange-900 dark:text-orange-200"
          >
            <Coins className="size-4" />
          </span>
          <span>Du hast 6 Versuche pro Artikel, dann wird bezahlt.</span>
        </li>
        <li className="flex items-center gap-3 px-3 py-2">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-orange-200 text-xl font-bold leading-none text-orange-800 dark:bg-orange-900 dark:text-orange-200"
          >
            <CheckDouble className="size-4" />
          </span>
          <span>
            Höchstens 3% und maximal 15c daneben? Dann wird sofort bezahlt.
          </span>
        </li>
        <li className="flex items-center gap-3 px-3 py-2">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-orange-200 text-xl font-bold leading-none text-orange-800 dark:bg-orange-900 dark:text-orange-200"
          >
            <ArrowUpNarrowWide className="size-4" />
          </span>
          <span>Bis zu 20% und maximal 1€ daneben? Dann bist du nah dran.</span>
        </li>
        <li className="flex items-center gap-3 px-3 py-2">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-orange-200 text-xl font-bold leading-none text-orange-800 dark:bg-orange-900 dark:text-orange-200"
          >
            <Sparkle className="size-4" />
          </span>
          <span>
            Deine letzten Tipps zählen: Je weniger Abweichung, desto besser.
            Werd nicht gefeuert!
          </span>
        </li>
      </ul>
    </>
  )
}
