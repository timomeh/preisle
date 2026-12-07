import { useRouter } from '@tanstack/react-router'
import { CircleInfo } from 'pixelarticons/react'

import type { ImageCredit as ImageCreditData } from '#/lib/puzzles'

import { Dialog } from './Dialog'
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
  const router = useRouter()

  return (
    <>
      <button
        type="button"
        aria-label="Informationen zu diesem Artikel"
        title="Artikelinformationen"
        className="absolute top-0 right-0 z-10 flex size-6 cursor-pointer items-center justify-center text-stone-500 focus-visible:outline-2 focus-visible:outline-orange-500 dark:text-stone-400"
        onClick={() => {
          router.navigate({
            hash: 'artikelinfo',
            search: true,
            replace: false,
            resetScroll: false,
          })
        }}
      >
        <CircleInfo aria-hidden="true" className="size-3" />
      </button>
      <Dialog slug="artikelinfo">
        {({ close, id }) => (
          <div className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-md bg-white p-4 text-stone-800 shadow-md dark:bg-stone-800 dark:text-stone-100 sm:p-6">
            <h1
              id={id}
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
                    Die Produktinformationen (Name, Preis, Markt, Angebot,
                    Menge), sowie die Auswahl an den täglichen Produkten, sind
                    von einem Menschen (mir!) aus echten Quellen
                    zusammengetragen.
                  </p>
                  <p>
                    Dieses Produktbild ist KI-generiert. Ja, ich weiß... :/ Ich
                    bin darüber auch nicht super happy. Ich kann ein echtes
                    Produktbild nicht einfach so runterladen, da die Bild-Lizenz
                    beim Händler liegt. Es gibt zwar auch Creative Commons
                    Bilder, allerdings schränkt das die Produktauswahl ein, was
                    das Zusammenstellen von neuen Puzzles sehr viel aufwändiger
                    macht.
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
                close()
              }}
            >
              <button type="submit" className="h-full w-full cursor-pointer">
                <RaisedRegularButton>SCHLIESSEN</RaisedRegularButton>
              </button>
            </form>
          </div>
        )}
      </Dialog>
    </>
  )
}
