import { useId, useRef } from 'react'

import type { ImageCredit as ImageCreditData } from '#/lib/puzzles'

import { RaisedButton } from './RaisedButton'

export function ImageCredit({
  credit,
  imageSource,
}: {
  credit?: ImageCreditData | null
  imageSource?: 'genai' | null
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  return (
    <>
      <button
        type="button"
        className="min-h-6 cursor-pointer text-[clamp(9px,0.9vw,11px)] text-stone-500 underline underline-offset-2 dark:text-stone-400"
        onClick={() => dialog.current?.showModal()}
      >
        Bildinformation{imageSource === 'genai' && ' (KI)'}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-md bg-white p-4 text-stone-800 shadow-md backdrop:bg-black/50 dark:bg-stone-800 dark:text-stone-100 sm:p-6"
      >
        <h1
          id={titleId}
          className="text-xl font-bold text-orange-700 dark:text-orange-300"
        >
          Bildinformation
        </h1>
        <div className="mt-4 space-y-3 break-words text-sm">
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
        <form method="dialog" className="mt-5 h-12">
          <RaisedButton type="submit" color="regular" autoFocus>
            SCHLIESSEN
          </RaisedButton>
        </form>
      </dialog>
    </>
  )
}
