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
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700

        flex h-full min-h-0 w-full cursor-pointer items-center justify-center leading-none

        data-[color=secondary]:border-amber-500 data-[color=secondary]:border-b-amber-700 data-[color=secondary]:bg-amber-300 data-[color=secondary]:text-amber-950
        data-[color=regular]:border-orange-500 data-[color=regular]:border-b-orange-700 data-[color=regular]:bg-orange-400 data-[color=regular]:text-orange-950
        data-[color=highlight]:border-lime-600 data-[color=highlight]:border-b-lime-700 data-[color=highlight]:bg-lime-500 data-[color=highlight]:text-lime-950
      `}
      {...rest}
    />
  )
}
