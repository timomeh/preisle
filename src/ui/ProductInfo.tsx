import { CircleInfo } from 'pixelarticons/react'
import { useEffect, useId, useRef } from 'react'

import type { ImageCredit as ImageCreditData } from '#/lib/puzzles'

import { RaisedRegularButton } from './RaisedButton'

export function ProductInfo({
  credit,
  imageSource,
  checkedAt,
}: {
  credit?: ImageCreditData | null
  imageSource?: 'genai' | null
  checkedAt: number
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const openedFromHere = useRef(false)
  const titleId = useId()

  useEffect(() => {
    const element = dialog.current
    function syncDialog() {
      const element = dialog.current
      if (!element) return
      if (window.location.hash === '#artikelinfo') {
        if (!element.open) element.showModal()
      } else if (element.open) {
        element.close()
      }
    }
    function closeOnBackdrop(event: MouseEvent) {
      if (!element || event.target !== element) return
      const bounds = element.getBoundingClientRect()
      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      ) {
        closeDialog()
      }
    }
    syncDialog()
    window.addEventListener('hashchange', syncDialog)
    element?.addEventListener('click', closeOnBackdrop)
    return () => {
      window.removeEventListener('hashchange', syncDialog)
      element?.removeEventListener('click', closeOnBackdrop)
    }
  }, [])

  function closeDialog() {
    if (openedFromHere.current) {
      window.history.back()
    } else {
      window.history.replaceState(
        window.history.state,
        '',
        `${window.location.pathname}${window.location.search}`,
      )
      dialog.current?.close()
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label="Informationen zu diesem Artikel"
        title="Artikelinformationen"
        className="absolute top-0 right-0 z-10 flex size-6 cursor-pointer items-center justify-center text-stone-500 focus-visible:outline-2 focus-visible:outline-orange-500 dark:text-stone-400"
        onClick={() => {
          openedFromHere.current = true
          window.location.hash = 'artikelinfo'
        }}
      >
        <CircleInfo aria-hidden="true" className="size-3" />
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onCancel={(event) => {
          event.preventDefault()
          closeDialog()
        }}
        className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-md bg-white p-4 text-stone-800 shadow-md backdrop:bg-black/50 dark:bg-stone-800 dark:text-stone-100 sm:p-6"
      >
        <h1
          id={titleId}
          className="text-xl font-bold text-orange-700 dark:text-orange-300"
        >
          Artikelinformationen
        </h1>
        <div className="mt-4 space-y-3 wrap-break-word text-sm">
          <p>
            Preisstand:{' '}
            {new Date(checkedAt).toLocaleDateString('de-DE', {
              timeZone: 'Europe/Berlin',
            })}
          </p>
          {imageSource === 'genai' && (
            <>
              <p>
                Die Produktinformationen (Name, Preis, Markt, Angebot, Menge),
                sowie die Auswahl an den täglichen Produkten, sind von einem
                Menschen (mir!) aus echten Quellen zusammengetragen.
              </p>
              <p>
                Dieses Produktbild ist KI-generiert. Ja, ich weiß... :/ Ich bin
                darüber auch nicht super happy. Ich kann ein echtes Produktbild
                nicht einfach so runterladen, da die Bild-Lizenz beim Händler
                liegt. Es gibt zwar auch Creative Commons Bilder, allerdings
                schränkt das die Produktauswahl ein, was das Zusammenstellen von
                neuen Puzzles sehr viel aufwändiger macht.
              </p>
            </>
          )}
          {credit && (
            <>
              <p>Bild von {credit.creator}</p>
              <p>
                Lizenz:{' '}
                <a
                  className="text-orange-700 underline dark:text-orange-300"
                  href={credit.licenseUrl}
                >
                  {credit.license}
                </a>
              </p>
              {credit.changes && <p>Änderungen: {credit.changes}</p>}
              <p>
                <a
                  className="text-orange-700 underline dark:text-orange-300"
                  href={credit.source}
                >
                  Bildquelle und Informationen
                </a>
                {' · '}
                <a
                  className="text-orange-700 underline dark:text-orange-300"
                  href={credit.imageUrl}
                >
                  Bilddatei
                </a>
              </p>
            </>
          )}
        </div>
        <form
          className="mt-5 h-12"
          onSubmit={(event) => {
            event.preventDefault()
            closeDialog()
          }}
        >
          <button
            type="submit"
            autoFocus
            className="h-full w-full cursor-pointer"
          >
            <RaisedRegularButton>SCHLIESSEN</RaisedRegularButton>
          </button>
        </form>
      </dialog>
    </>
  )
}
