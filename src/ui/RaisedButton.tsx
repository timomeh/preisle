export function RaisedButton({
  color,
  ...rest
}: {
  color: 'regular' | 'secondary' | 'highlight'
} & Omit<React.ComponentPropsWithoutRef<'button'>, 'color' | 'className'>) {
  return (
    <button
      type="button"
      data-color={color}
      className={`
        rounded-sm border shadow-[inset_0_-3px_0_#0003,0_2px_0_#0002]
        enabled:active:translate-y-0.5 enabled:active:shadow-[inset_0_-1px_0_#0003] enabled:active:brightness-95

        flex h-full min-h-0 w-full cursor-pointer items-center justify-center leading-none

        data-[color=secondary]:border-amber-500 data-[color=secondary]:border-b-amber-700 data-[color=secondary]:bg-amber-300 data-[color=secondary]:text-amber-950
        data-[color=regular]:border-orange-500 data-[color=regular]:border-b-orange-700 data-[color=regular]:bg-orange-400 data-[color=regular]:text-orange-950
        data-[color=highlight]:border-lime-600 data-[color=highlight]:border-b-lime-700 data-[color=highlight]:bg-lime-500 data-[color=highlight]:text-lime-950
      `}
      {...rest}
    />
  )
}

export function RaisedHighlightedButton({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div
      className={`
        rounded-sm border shadow-[inset_0_-3px_0_#0003,0_2px_0_#0002]
        enabled:active:translate-y-0.5 enabled:active:shadow-[inset_0_-1px_0_#0003] enabled:active:brightness-95
        in-[a]:active:translate-y-0.5 in-[a]:active:shadow-[inset_0_-1px_0_#0003] in-[a]:active:brightness-95
        in-[button]:active:translate-y-0.5 in-[button]:active:shadow-[inset_0_-1px_0_#0003] in-[button]:active:brightness-95

        flex h-full min-h-0 w-full items-center justify-center leading-none
        select-none
        relative [&:has(>svg)]:px-10 [&>svg]:absolute [&>svg]:size-5 [&>svg:first-child]:left-3 [&>svg:last-child]:right-3
        border-lime-600 border-b-lime-700 bg-lime-500 text-lime-950
      `}
    >
      {children}
    </div>
  )
}

export function RaisedRegularButton({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div
      className={`
        rounded-sm border shadow-[inset_0_-3px_0_#0003,0_2px_0_#0002]
        enabled:active:translate-y-0.5 enabled:active:shadow-[inset_0_-1px_0_#0003] enabled:active:brightness-95
        in-[a]:active:translate-y-0.5 in-[a]:active:shadow-[inset_0_-1px_0_#0003] in-[a]:active:brightness-95
        in-[button]:active:translate-y-0.5 in-[button]:active:shadow-[inset_0_-1px_0_#0003] in-[button]:active:brightness-95

        flex h-full min-h-0 w-full items-center justify-center leading-none
        select-none
        relative [&:has(>svg)]:px-10 [&>svg]:absolute [&>svg]:size-5 [&>svg:first-child]:left-3 [&>svg:last-child]:right-3
        border-orange-500 border-b-orange-700 bg-orange-400 text-orange-950
      `}
    >
      {children}
    </div>
  )
}

export function RaisedSecondaryButton({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div
      className={`
        rounded-sm border shadow-[inset_0_-3px_0_#0003,0_2px_0_#0002]
        enabled:active:translate-y-0.5 enabled:active:shadow-[inset_0_-1px_0_#0003] enabled:active:brightness-95
        in-[a]:active:translate-y-0.5 in-[a]:active:shadow-[inset_0_-1px_0_#0003] in-[a]:active:brightness-95
        in-[button]:active:translate-y-0.5 in-[button]:active:shadow-[inset_0_-1px_0_#0003] in-[button]:active:brightness-95

        flex h-full min-h-0 w-full items-center justify-center leading-none
        select-none
        relative [&:has(>svg)]:px-10 [&>svg]:absolute [&>svg]:size-5 [&>svg:first-child]:left-3 [&>svg:last-child]:right-3
        border-amber-500 border-b-amber-700 bg-amber-300 text-amber-950
      `}
    >
      {children}
    </div>
  )
}

export function RaisedMutedButton({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`
        rounded-sm border shadow-[inset_0_-3px_0_#0003,0_2px_0_#0002]
        in-[a]:active:translate-y-0.5 in-[a]:active:shadow-[inset_0_-1px_0_#0003] in-[a]:active:brightness-95

        flex h-full min-h-0 w-full items-center justify-center leading-none
        select-none
        relative [&:has(>svg)]:px-10 [&>svg]:absolute [&>svg]:size-5 [&>svg:first-child]:left-3 [&>svg:last-child]:right-3
        border-[#c4b49e] border-b-[#a9947a] bg-[#e2d5c1] text-[#907e68]
        dark:border-[#553b2b] dark:border-b-[#2f2018] dark:bg-[#493123] dark:text-[#a88b75]
      `}
    >
      {children}
    </div>
  )
}
