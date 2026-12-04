import { formatEuros } from '#/lib/format'

export function BasketItem({
  number,
  status,
  name,
  score,
  selected,
}: {
  number: number
  status: 'current' | 'completed' | 'pending'
  name?: string
  score?: number
  selected?: boolean
}) {
  return (
    <div
      data-status={status}
      data-selected={selected}
      className="
        flex h-full min-w-0 flex-col justify-center px-1.5 py-1 text-left
        text-stone-400

        data-[status=completed]:text-stone-700 dark:data-[status=completed]:text-stone-200
        data-[status=current]:text-orange-700 dark:data-[status=current]:text-orange-300
        data-[selected=true]:bg-orange-100 dark:data-[selected=true]:bg-stone-700
        in-[a]:not-in-aria-disabled:hover:bg-orange-50 dark:in-[a]:not-in-aria-disabled:hover:bg-stone-700
      "
    >
      <div className="flex items-center justify-between gap-1 text-[clamp(8px,1.5dvh,12px)] leading-tight">
        <span>{number}.</span>
        {status === 'current' && !selected && (
          <span aria-label="Aktueller Artikel">●</span>
        )}
      </div>
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-[clamp(8px,1.5dvh,12px)] leading-tight">
          {status === 'pending' ? '–' : name}
        </span>
        {status === 'completed' && score !== undefined && (
          <span className="whitespace-nowrap text-[clamp(8px,1.5dvh,12px)] leading-tight">
            {formatEuros(score)}
          </span>
        )}
      </div>
    </div>
  )
}
