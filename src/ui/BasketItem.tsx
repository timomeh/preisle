import { formatEuros } from '#/lib/format'

export function BasketItem({
  number,
  status,
  name,
  score,
  selected,
  onClick,
}: {
  number: number
  status: 'current' | 'completed' | 'pending'
  name?: string
  score?: number
  selected: boolean
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      disabled={!onClick}
      onClick={onClick}
      aria-current={selected ? 'true' : undefined}
      data-status={status}
      data-selected={selected}
      className="
        flex h-full min-w-0 flex-col justify-center px-1.5 py-1 text-left sm:px-2
        text-stone-400

        data-[status=completed]:text-stone-700 dark:data-[status=completed]:text-stone-200
        data-[status=current]:text-orange-700 dark:data-[status=current]:text-orange-300
        data-[selected=true]:bg-orange-100 dark:data-[selected=true]:bg-stone-700
        enabled:cursor-pointer enabled:hover:bg-orange-50 dark:enabled:hover:bg-stone-700
        focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-orange-600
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
    </button>
  )
}
