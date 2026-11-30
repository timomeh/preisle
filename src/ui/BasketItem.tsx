type BasketItemProps = {
  number: number
} & (
  | { status: 'current'; name: string }
  | { status: 'completed'; name: string; score: number }
  | { status: 'pending' }
)

export function BasketItem(props: BasketItemProps) {
  return (
    <div
      data-status={props.status}
      className="
        flex h-full min-w-0 flex-col gap-0.5 px-1.5 py-1 sm:px-3 sm:py-2
        text-stone-400

        data-[status=current]:bg-orange-100 data-[status=current]:text-orange-700
        dark:data-[status=current]:bg-stone-700 dark:data-[status=current]:text-orange-300
        data-[status=completed]:text-stone-700 dark:data-[status=completed]:text-stone-200
      "
    >
      <div className="flex items-center justify-between gap-1 text-[clamp(11px,1.2vw,15px)]">
        <span>{props.number}.</span>
        {props.status === 'completed' && (
          <span className="whitespace-nowrap rounded-sm bg-orange-100 px-1 text-orange-700 dark:bg-stone-700 dark:text-orange-300">
            {props.score}
          </span>
        )}
        {props.status === 'current' && <span aria-label="Aktueller Artikel">●</span>}
      </div>
      <div className="flex min-h-0 flex-1 items-center">
        <span className="line-clamp-2 text-[clamp(11px,1.2vw,15px)] leading-tight">
          {props.status === 'pending' ? '–' : props.name}
        </span>
      </div>
    </div>
  )
}
