import { RaisedHighlightedButton, RaisedSecondaryButton } from './RaisedButton'

type ButtonProps = { children: React.ReactNode }

export function ColoredButton({
  color,
  children,
}: ButtonProps & { color: 'light-lime' | 'lime' | 'red' | 'amber' }) {
  if (color === 'light-lime') {
    return <LightLimeButton>{children}</LightLimeButton>
  } else if (color === 'lime') {
    return <RaisedHighlightedButton>{children}</RaisedHighlightedButton>
  } else if (color === 'red') {
    return <RedButton>{children}</RedButton>
  } else {
    return <RaisedSecondaryButton>{children}</RaisedSecondaryButton>
  }
}

const raisedStyles = `
  flex h-full min-h-0 w-full items-center justify-center rounded-sm border leading-none select-none
  inset-shadow-[0_-3px_0] inset-shadow-black/20 shadow-[0_2px_0] shadow-black/15
  in-[a]:active:translate-y-0.5 in-[a]:active:inset-shadow-[0_-1px_0] in-[a]:active:shadow-none in-[a]:active:brightness-95
  in-[button]:active:translate-y-0.5 in-[button]:active:inset-shadow-[0_-1px_0] in-[button]:active:shadow-none in-[button]:active:brightness-95
`

function LightLimeButton({ children }: ButtonProps) {
  return (
    <div
      className={`${raisedStyles} border-lime-500 border-b-lime-700 bg-lime-300 text-lime-950`}
    >
      {children}
    </div>
  )
}

function RedButton({ children }: ButtonProps) {
  return (
    <div
      className={`${raisedStyles} border-red-500 border-b-red-700 bg-red-400 text-red-950`}
    >
      {children}
    </div>
  )
}
