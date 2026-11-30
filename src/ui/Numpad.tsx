import { useEffect } from 'react'
import { RaisedButton } from './RaisedButton'

export function Numpad({
  onDigit,
  onClear,
  onBack,
}: {
  onDigit: (num: number) => void
  onClear: () => void
  onBack: () => void
}) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
      ) {
        return
      }

      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable ||
          event.target.closest(
            'input, textarea, select, [contenteditable]:not([contenteditable="false"])',
          ))
      ) {
        return
      }

      if (/^[0-9]$/.test(event.key)) {
        event.preventDefault()
        onDigit(Number(event.key))
      } else if (event.key === 'Backspace') {
        event.preventDefault()
        onBack()
      } else if (
        event.key === 'Delete' ||
        event.key === 'Escape' ||
        event.key.toLowerCase() === 'c'
      ) {
        event.preventDefault()
        onClear()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onDigit, onClear, onBack])

  return (
    <div
      className="grid h-full min-h-0 grid-cols-3 grid-rows-4 gap-1 text-[clamp(16px,4vh,38px)] sm:gap-2"
      aria-label="Ziffernblock"
    >
      <RaisedButton color="regular" onClick={() => onDigit(7)}>
        7
      </RaisedButton>
      <RaisedButton color="regular" onClick={() => onDigit(8)}>
        8
      </RaisedButton>
      <RaisedButton color="regular" onClick={() => onDigit(9)}>
        9
      </RaisedButton>
      <RaisedButton color="regular" onClick={() => onDigit(4)}>
        4
      </RaisedButton>
      <RaisedButton color="regular" onClick={() => onDigit(5)}>
        5
      </RaisedButton>
      <RaisedButton color="regular" onClick={() => onDigit(6)}>
        6
      </RaisedButton>
      <RaisedButton color="regular" onClick={() => onDigit(1)}>
        1
      </RaisedButton>
      <RaisedButton color="regular" onClick={() => onDigit(2)}>
        2
      </RaisedButton>
      <RaisedButton color="regular" onClick={() => onDigit(3)}>
        3
      </RaisedButton>
      <RaisedButton
        color="secondary"
        onClick={() => onClear()}
        aria-label="Eingabe löschen"
      >
        C
      </RaisedButton>
      <RaisedButton color="regular" onClick={() => onDigit(0)}>
        0
      </RaisedButton>
      <RaisedButton
        color="secondary"
        onClick={() => onBack()}
        aria-label="Letzte Ziffer löschen"
      >
        ⌫
      </RaisedButton>
    </div>
  )
}
