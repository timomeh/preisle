import { formatEuros } from '#/lib/format'

export function BasketItem({
  number,
  status,
  name,
  score,
}: {
  number: number
  status: 'current' | 'completed' | 'pending'
  name?: string
  score?: number
}) {
  return (
    <div
      data-status={status}
      className="
        flex h-full min-w-0 flex-col justify-center px-1.5 py-1 sm:px-2
        text-stone-400

        data-[status=current]:bg-orange-100 data-[status=current]:text-orange-700
        dark:data-[status=current]:bg-stone-700 dark:data-[status=current]:text-orange-300
        data-[status=completed]:text-stone-700 dark:data-[status=completed]:text-stone-200
      "
    >
      <div className="flex items-center justify-between gap-1 text-[clamp(11px,1.8dvh,15px)] leading-tight">
        <span>{number}.</span>
        {status === 'current' && <span aria-label="Aktueller Artikel">●</span>}
      </div>
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-[clamp(11px,1.8dvh,15px)] leading-tight">
          {status === 'pending' ? '–' : name}
        </span>
        {status === 'completed' && score !== undefined && (
          <span className="whitespace-nowrap text-[clamp(11px,1.8dvh,15px)] leading-tight">
            <span className="sr-only">Abweichung: </span>
            {formatEuros(score)}
          </span>
        )}
      </div>
    </div>
  )
}
