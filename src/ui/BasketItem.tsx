import { formatEuros } from '#/lib/format'

export function BasketItem({
  number,
  status,
  name,
  score,
  actual,
}: {
  number: number
  status: 'current' | 'completed' | 'pending'
  name?: string
  score?: number
  actual?: number
}) {
  return (
    <div
      data-status={status}
      className="
        flex h-full min-w-0 flex-col gap-0.5 px-1.5 py-1 sm:px-3 sm:py-2
        text-stone-400

        data-[status=current]:bg-orange-100 data-[status=current]:text-orange-700
        dark:data-[status=current]:bg-stone-700 dark:data-[status=current]:text-orange-300
        data-[status=completed]:text-stone-700 dark:data-[status=completed]:text-stone-200
      "
    >
      <div className="flex items-center justify-between gap-1 text-[clamp(11px,1.2vw,15px)]">
        <span>{number}.</span>
        {status === 'current' && <span aria-label="Aktueller Artikel">●</span>}
      </div>
      <div className="flex min-h-0 flex-1 flex-col">
        <span className="line-clamp-1 truncate text-[clamp(11px,1.2vw,15px)] leading-tight">
          {status === 'pending' ? '–' : name}
        </span>
        {!!score && (
          <span className="text-[clamp(11px,1.2vw,15px)] leading-tight">
            {formatEuros(score)}
          </span>
        )}
        {status === 'completed' && actual && (
          <span className="text-[clamp(11px,1.2vw,15px)] leading-tight line-through opacity-50">
            {formatEuros(actual)}
          </span>
        )}
      </div>
    </div>
  )
}
