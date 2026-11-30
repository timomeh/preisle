export function PriceOutput({
  value,
  variant,
}: {
  value: string
  variant?: 'success' | 'error'
}) {
  return (
    <div
      data-variant={variant}
      className="
        flex h-full min-h-0 items-center justify-center px-2 py-1 sm:px-3
        rounded-sm shadow-inner
        bg-white dark:bg-stone-900
        border border-stone-400 dark:border-stone-500

        data-[variant=success]:text-lime-500
        data-[variant=error]:text-red-500
      "
    >
      <output
        aria-live="polite"
        className="text-[clamp(26px,5vw,48px)] font-bold leading-none"
      >
        {value}
      </output>
    </div>
  )
}
