import { useRouter } from '@tanstack/react-router'
import { Download, Share, ZoomIn } from 'pixelarticons/react'
import { useCallback, useEffect, useState } from 'react'

import type { Game } from '#/lib/store'

import { track } from '#/lib/analytics'
import { formatEuros } from '#/lib/format'
import { generateImage, resultDetails } from '#/lib/share'

import { Dialog } from './Dialog'

export function GameResult({ game }: { game: Game }) {
  const router = useRouter()
  const [image, setImage] = useState<{ url: string; file: File } | null>(null)
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const { date, title, text } = resultDetails(game)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 3000)
    return () => window.clearTimeout(timer)
  }, [copied])

  function openZoom() {
    router.navigate({
      hash: 'ergebnis',
      search: true,
      replace: false,
      resetScroll: false,
    })
  }

  useEffect(() => {
    let cancelled = false
    let generatedUrl: string | undefined

    generateImage(game)
      .then(({ file, url }) => {
        if (!cancelled) {
          generatedUrl = url
          setImage({ url, file })
        }
      })
      .catch(() => {
        if (!cancelled) {
          setMessage(
            'Das Bild konnte nicht erstellt werden. Du kannst dein Ergebnis als Text kopieren.',
          )
        }
      })

    return () => {
      cancelled = true
      if (generatedUrl) URL.revokeObjectURL(generatedUrl)
    }
  }, [game])

  async function shareImage() {
    if (!image) return
    if (!navigator.share || !navigator.canShare?.({ files: [image.file] })) {
      setMessage(
        'Bildteilen wird hier nicht unterstützt. Speichere das Bild und teile es in deiner App.',
      )
      return
    }
    try {
      await navigator.share({ files: [image.file] })
      track('result_shared', { method: 'image' })
    } catch (error) {
      if (!(error instanceof Error && error.name === 'AbortError'))
        setMessage(
          'Bildteilen nicht möglich. Du kannst das Bild stattdessen speichern.',
        )
    }
  }

  async function copyText() {
    try {
      await navigator.clipboard.writeText(text)
      track('result_shared', { method: 'clipboard' })
      setMessage('')
      setCopied(true)
    } catch {
      setMessage(
        'Kopieren nicht möglich. Bitte prüfe die Berechtigungen deines Browsers.',
      )
    }
  }

  const handleZoomOpened = useCallback(() => {
    track('result_shared', { method: 'image' })
  }, [])

  return (
    <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-2">
      {image ? (
        <button
          type="button"
          aria-label="Ergebnis vergrößern"
          onClick={openZoom}
          className="min-h-0 max-h-full max-w-full flex-1 cursor-zoom-in"
        >
          <img
            src={image.url}
            data-dialog-vt="ergebnis"
            alt={`Preisle ${date}: ${formatEuros(game.total)} Abweichung. ${title}.`}
            className="h-full max-h-full max-w-full rounded-sm object-contain m-auto"
          />
        </button>
      ) : (
        <p className="flex-1 content-center text-center">
          {message ? 'Bild nicht verfügbar.' : 'Bild wird erstellt …'}
        </p>
      )}
      <div className="flex shrink-0 flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          aria-label="Bild vergrößern"
          title="Bild vergrößern"
          disabled={!image}
          onClick={openZoom}
          className="flex h-9 w-9 items-center justify-center rounded-sm bg-stone-200 text-stone-800 disabled:opacity-50 dark:bg-stone-700 dark:text-stone-100"
        >
          <ZoomIn aria-hidden="true" className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Bild teilen"
          title="Bild teilen"
          disabled={!image}
          onClick={() => void shareImage()}
          className="flex h-9 w-9 items-center justify-center rounded-sm bg-stone-200 text-stone-800 disabled:opacity-50 dark:bg-stone-700 dark:text-stone-100"
        >
          <Share aria-hidden="true" className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Bild herunterladen"
          title="Bild herunterladen"
          disabled={!image}
          onClick={() => {
            if (!image) return
            const link = document.createElement('a')
            link.href = image.url
            link.download = image.file.name
            link.click()
            track('result_shared', { method: 'download' })
          }}
          className="flex h-9 w-9 items-center justify-center rounded-sm bg-stone-200 text-stone-800 disabled:opacity-50 dark:bg-stone-700 dark:text-stone-100"
        >
          <Download aria-hidden="true" className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => void copyText()}
          className="h-9 rounded-sm bg-stone-200 px-3 text-sm text-stone-800 dark:bg-stone-700 dark:text-stone-100"
        >
          <span aria-live="polite">{copied ? 'Kopiert!' : 'Text teilen'}</span>
        </button>
      </div>
      <output aria-live="polite" className="shrink-0 text-center text-sm">
        {message}
      </output>
      <Dialog slug="ergebnis" onOpened={handleZoomOpened} hasCloseX>
        {({ close, id }) => (
          <>
            <h3 id={id} className="sr-only">
              Ergebnis
            </h3>
            {image ? (
              <button
                type="button"
                aria-label="Vergrößerung schließen"
                onClick={() => close()}
                className="block cursor-zoom-out"
              >
                <img
                  data-dialog-vt
                  src={image.url}
                  alt={`Preisle ${date}: ${formatEuros(game.total)} Abweichung. ${title}.`}
                  className="mx-auto max-h-[calc(100dvh-3rem)] max-w-[96vw] object-contain"
                />
              </button>
            ) : null}
          </>
        )}
      </Dialog>
    </div>
  )
}
