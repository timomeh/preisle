import { useEffect } from 'react'

import { RaisedRegularButton, RaisedSecondaryButton } from './RaisedButton'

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
    <>
      {[7, 8, 9, 4, 5, 6, 1, 2, 3].map((digit) => (
        <button
          key={digit}
          type="button"
          className="h-full w-full cursor-pointer"
          onClick={() => onDigit(digit)}
        >
          <RaisedRegularButton>{digit}</RaisedRegularButton>
        </button>
      ))}
      <button
        type="button"
        className="h-full w-full cursor-pointer"
        onClick={() => onClear()}
        aria-label="Eingabe löschen"
      >
        <RaisedSecondaryButton>C</RaisedSecondaryButton>
      </button>
      <button
        type="button"
        className="h-full w-full cursor-pointer"
        onClick={() => onDigit(0)}
      >
        <RaisedRegularButton>0</RaisedRegularButton>
      </button>
      <button
        type="button"
        className="h-full w-full cursor-pointer"
        onClick={() => onBack()}
        aria-label="Letzte Ziffer löschen"
      >
        <RaisedSecondaryButton>⌫</RaisedSecondaryButton>
      </button>
    </>
  )
}
