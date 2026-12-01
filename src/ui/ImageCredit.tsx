import { useId, useRef } from 'react'

import type { ImageCredit as ImageCreditData } from '#/lib/puzzles'

import { RaisedButton } from './RaisedButton'

export function ImageCredit({ credit }: { credit: ImageCreditData }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  return (
    <>
      <button
        type="button"
        className="min-h-6 cursor-pointer text-orange-700 underline underline-offset-2 dark:text-orange-300"
        onClick={() => dialog.current?.showModal()}
      >
        Bildnachweis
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
          Bildnachweis
        </h1>
        <div className="mt-4 space-y-3 break-words text-sm">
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
