import { Close, Download, Share, ZoomIn } from 'pixelarticons/react'
import { useEffect, useRef, useState } from 'react'

import type { Game } from '#/lib/store'

import { track } from '#/lib/analytics'
import { formatEuros } from '#/lib/format'

const titles = [
  [
    'Ein Quantum Cent',
    'Der Preis ist heiß',
    'Der Bon der Ringe',
    'Kasse gut, alles gut',
    'Centastische Punktlandung',
    'Nullkommaninja',
    'Kasse mit Auszeichnung',
    'Kassenlegende',
    'Cent-geniales Genie',
    'Preis-Orakel',
    'Kassenschlager',
    'Punktgenau eingetütet',
    'Der Cent sitzt',
    'Kassenbon mit Krönchen',
    'Präzision im Sonderangebot',
    'Ein Bon für die Ewigkeit',
    'Das Null-Euro-Wunder',
    'Kassenbon in Bestform',
    'Alle Preise im grünen Bereich',
    'Volle Kasse voraus',
    'Centastisch abgerechnet',
    'Albert Einpreis',
    'Marie Curie am Regal',
    'Ludwig van Bonthoven',
    'Taylor Preiswiftle',
    'Sherlock Bon und der letzte Cent',
    'Auf den Cent genau',
    'Kassensturz ohne Sturz',
    'Kleingeld, große Kunst',
    'Null Komma nichts daneben',
    'Der perfekte Kassenmoment',
    'Alles im Bon',
    'Cent für Cent zum Volltreffer',
    'Preisgefühl wie frisch gescannt',
    'Kassenbon auf Wolke sieben',
    'Die Null steht',
    'Einmal alles, bitte punktgenau',
    'Treffer im Einkaufswagen',
    'Die Kasse staunt nicht schlecht',
    'Preiswürdig ohne Ende',
    'Treffsicherheit an Kasse eins',
    'Jeder Cent ein Volltreffer',
    'Alles richtig auf dem Band',
    'Kassiert und abgeräumt',
    'Der Einkauf geht aufs Haus',
    'Kein Cent zu viel',
    'Mit Bravour über das Band',
    'Preise wie aus dem Ärmel geschüttelt',
  ],
  [
    'Better Call Bon',
    'Kassen Bon Jovi',
    'Preis, Preis, Baby',
    'Der Cent der Dinge',
    'Centimeterarbeit',
    'Kassenbonsai',
    'Kassenbon Appétit',
    'Kassenbonanza',
    'Fast wie gescannt',
    'Kasse im Glück',
    'Ein Cent kommt selten allein',
    'Ein Bon für alle Fälle',
    'Der Preis ist fast heiß',
    'Laufband-Legende',
    'Preisprofi',
    'Cent-Spürnase',
    'Regal-Radar',
    'Kassenzauber',
    'Ganz großes Kassentennis',
    'Der goldene Einkaufswagen',
    'Kleingeld-Kunststück',
    'Preisgespür deluxe',
    'Kassenbon mit Köpfchen',
    'Knapp daneben ist auch kassiert',
    'Den richtigen Riecher gehabt',
    'Alles im grünen Kassenbereich',
    'Da lacht die Kasse',
    'Der Preis ist im Sack',
    'Den Cent im Blick',
    'Sherlock Bon',
    'Wolfgang Amadeus Bonzart',
    'Cent für Cent ans Ziel',
    'Preisgefühl mit Sahnehäubchen',
    'Kassenbon mit Rückenwind',
    'Den Cent auf den Kopf getroffen',
    'Kleingeld, große Gefühle',
    'Da klingelt die Kasse',
    'Mit allen Cents gewaschen',
    'Ein gutes Händchen fürs Kleingeld',
    'Die Preise fest im Griff',
    'Abgerechnet wird zum Schluss',
    'Der Bon macht die Musik',
    'Preisgefühl auf Zack',
    'Knapp an der Punktlandung',
    'Gut im Preis, gut im Rennen',
    'Die Kasse klingelt vor Freude',
    'Fast alles im Einkaufswagen',
    'Das Auge kauft mit',
    'Mit Kleingeld zum großen Glück',
    'Den Dreh an der Kasse raus',
    'Nicht von schlechten Preisschildern',
    'Ein gutes Näschen für Angebote',
  ],
  [
    'Schätz mich, wenn du kannst',
    'Denn sie wissen nicht, was es kostet',
    'Kasse ohne Plan',
    'Wetten, das kostet mehr?',
    'Wer wird Centionär?',
    'Bauchgefühl auf Abwegen',
    'Pi mal Einkaufswagen',
    'Kassenbon und Chaos',
    'Jenseits von Gut und Preisschild',
    'Preise, die ich rief',
    'Die Rückkehr des Bauchgefühls',
    'Kasse mit Charakter',
    'Völlig losgelöst vom Preisschild',
    'Nicht mein Preis, nicht mein Problem',
    'Hauptsache kassiert',
    'Preislich gesehen: spannend',
    'Kassensturzflug',
    'Zwischen Bon und Wahnsinn',
    'Kasse kaputt, Stimmung gut',
    'Mut zur Preislücke',
    'Team Bauchgefühl',
    'Kreativ kalkuliert',
    'Regal-Rebellion',
    'Bauchgefühl im Sonderangebot',
    'Preisschilder sind auch nur Zahlen',
    'Kassenbon mit Persönlichkeit',
    'Kassiert mit Schwung',
    'Ein Bon voller Abenteuer',
    'Kreative Preisgestaltung',
    'Gut geschätzt ist halb kassiert',
    'Da liegt der Bon begraben',
    'Die Kasse im Dorf lassen',
    'Auf gut Glück und Kassenbon',
    'Den Preis vor lauter Zahlen nicht sehen',
    'Pablo Preiscasso',
    'Vincent van Bon',
    'Johann Wolfgang von Cent',
    'William Schätzespiel',
    'Bon Dylan',
    'Aus dem Bauch ins Regal',
    'Preisfrage: Was war da los?',
    'Mit Anlauf ins Sonderangebot',
    'Einmal quer durchs Preisregal',
    'Kasse offen, Fragen auch',
    'Über Preise lässt sich streiten',
    'Kleingeld, große Fantasie',
    'Gut gebrüllt, Kassenbon',
    'Nicht alles im grünen Bereich',
    'Das Leben ist kein Preisschild',
    'Auf den Bon gekommen',
    'Der Preis war wohl heißer',
    'Bauchgefühl auf Klassenfahrt',
    'Kassenbon mit Anlauf',
    'Preis mal Fensterkreuz',
    'Kasse zu, Augen auf',
    'Heute wird frei Schnauze kassiert',
    'Nach Gefühl statt Preisschild',
    'Die Kasse nimmt es mit Humor',
    'Ein bisschen Schwund ist immer',
    'Da staunt das Preisschild',
    'Kasse auf, Augen zu',
    'Wer schätzt, gewinnt Erfahrung',
    'Der Einkaufswagen hat gesprochen',
    'Das war wohl nicht im Angebot',
    'Mit Bauchgefühl an die Kasse',
    'Beim Kleingeld hört der Spaß nicht auf',
  ],
]

function resultDetails(game: Game) {
  const date = new Date(game.puzzleId).toLocaleDateString('de-DE', {
    timeZone: 'Europe/Berlin',
  })
  const guesses = game.rounds
    .map((round) =>
      round.guesses
        .map(({ evaluation }) => {
          if (evaluation.band === 'exact') return '❇️'
          if (evaluation.band === 'win') return '✅'
          if (evaluation.band === 'close') {
            return evaluation.direction === 'lower' ? '↘️' : '↗️'
          }
          return evaluation.direction === 'lower' ? '⬇️' : '⬆️'
        })
        .join(''),
    )
    .join('\n')
  const group =
    game.total === 0 ? titles[0] : game.total <= 100 ? titles[1] : titles[2]
  // The persisted start time makes the choice stable for this particular game.
  let hash = 2166136261
  for (const char of `${game.puzzleId}:${game.startedAt}`) {
    hash = Math.imul(hash ^ char.charCodeAt(0), 16777619)
  }
  const title = group[(hash >>> 0) % group.length]
  const text = `Preisle ${date}\nMeine Abweichung: ${formatEuros(game.total)}\n\n${guesses}\n\nKassier mit auf\npreisle.timo.wtf`
  return { date, title, text }
}

function drawReceipt(canvas: HTMLCanvasElement, game: Game) {
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas unavailable')
  const { date, title } = resultDetails(game)
  canvas.width = 1080
  canvas.height = 1920
  ctx.fillStyle = '#1c1917'
  ctx.fillRect(0, 0, 1080, 1920)
  ctx.fillStyle = '#44403c'
  for (let y = 12; y < 1920; y += 24) {
    for (let x = 12; x < 1080; x += 24) {
      ctx.fillRect(x, y, 3, 3)
    }
  }
  ctx.fillStyle = '#292524'
  ctx.fillRect(88, 210, 904, 1500)
  ctx.strokeStyle = '#57534e'
  ctx.lineWidth = 4
  ctx.strokeRect(90, 212, 900, 1496)
  ctx.textAlign = 'center'
  const text = (
    value: string,
    y: number,
    size: number,
    color: string,
    maxWidth = 760,
  ) => {
    ctx.fillStyle = color
    ctx.font = `${size}px "Geist Pixel", monospace`
    ctx.fillText(value, 540, y, maxWidth)
  }
  const line = (y: number) => {
    ctx.strokeStyle = '#78716c'
    ctx.lineWidth = 3
    ctx.setLineDash([8, 12])
    ctx.beginPath()
    ctx.moveTo(160, y)
    ctx.lineTo(920, y)
    ctx.stroke()
    ctx.setLineDash([])
  }
  text('PREISLE', 360, 116, '#fdba74')
  text('KASSENBON', 445, 38, '#a8a29e')
  text(date, 515, 38, '#e7e5e4')
  line(570)
  text('ABWEICHUNG', 635, 32, '#a8a29e')
  text(formatEuros(game.total), 725, 88, '#fafaf9')
  text('AUSZEICHNUNG', 795, 32, '#a8a29e')
  text(title.toUpperCase(), 860, 48, '#bef264')
  line(910)
  const colors = {
    exact: '#bef264',
    win: '#84cc16',
    close: '#fcd34d',
    far: '#a8a29e',
  }
  const rotations = [-0.08, 0.06, -0.04, 0.08, -0.06]
  game.rounds.forEach((round, row) => {
    ctx.save()
    ctx.fillStyle = '#a8a29e'
    ctx.font = '32px "Geist Pixel", monospace'
    ctx.textBaseline = 'middle'
    ctx.fillText(`${row + 1}.`, 240, 970 + row * 100)
    ctx.restore()
    round.guesses.forEach(({ evaluation }, column) => {
      const { band, direction } = evaluation
      const size =
        band === 'exact' || band === 'win' ? 84 : band === 'close' ? 78 : 70
      const symbol =
        band === 'exact'
          ? '★'
          : band === 'win'
            ? '✓'
            : direction === 'lower'
              ? '↓'
              : '↑'
      ctx.save()
      ctx.translate(315 + column * 100, 970 + row * 100)
      ctx.rotate(rotations[(row * 6 + column) % rotations.length])
      ctx.fillStyle = colors[band]
      ctx.fillRect(-size / 2, -size / 2, size, size)
      ctx.fillStyle = '#292524'
      ctx.font = `${band === 'far' ? 52 : 62}px sans-serif`
      ctx.textBaseline = 'middle'
      ctx.fillText(symbol, 0, 2, size - 8)
      ctx.restore()
    })
  })
  line(1440)
  text('KANNST DU NÄHER AN 0 € KOMMEN?', 1510, 32, '#e7e5e4')
  text('preisle.timo.wtf', 1570, 39, '#fdba74')
  // Decorative barcode; it contains no puzzle data.
  ctx.fillStyle = '#a8a29e'
  for (let x = 300; x < 780; x += 12) {
    ctx.fillRect(x, 1630, (x * 7) % 17 < 8 ? 4 : 8, 30)
  }
}

function transitionZoom(
  dialog: HTMLDialogElement,
  preview: HTMLImageElement | null,
  enlarged: HTMLImageElement | null,
  open: boolean,
) {
  const update = () => {
    if (preview)
      preview.style.viewTransitionName = open ? 'none' : 'result-image'
    if (enlarged)
      enlarged.style.viewTransitionName = open ? 'result-image' : 'none'
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }

  if (
    document.startViewTransition &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    document.startViewTransition(update)
  } else {
    update()
  }
}

export function ResultImage({ game }: { game: Game }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const preview = useRef<HTMLImageElement>(null)
  const enlarged = useRef<HTMLImageElement>(null)
  const openedFromHere = useRef(false)
  const [image, setImage] = useState<{ url: string; file: File } | null>(null)
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const { date, title, text } = resultDetails(game)

  useEffect(() => {
    function syncDialog() {
      const element = dialog.current
      if (!element) return
      const shouldOpen = window.location.hash === '#ergebnis' && !!image
      if (shouldOpen === element.open) return
      transitionZoom(element, preview.current, enlarged.current, shouldOpen)
    }
    syncDialog()
    window.addEventListener('hashchange', syncDialog)
    return () => window.removeEventListener('hashchange', syncDialog)
  }, [image])

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 3000)
    return () => window.clearTimeout(timer)
  }, [copied])

  function closeZoom() {
    if (openedFromHere.current) {
      window.history.back()
    } else {
      window.history.replaceState(
        window.history.state,
        '',
        `${window.location.pathname}${window.location.search}`,
      )
      if (dialog.current) {
        transitionZoom(dialog.current, preview.current, enlarged.current, false)
      }
    }
  }

  function openZoom() {
    openedFromHere.current = true
    track('result_shared', { method: 'zoom' })
    window.location.hash = 'ergebnis'
  }

  useEffect(() => {
    let cancelled = false
    let url: string | undefined
    async function generate() {
      try {
        await document.fonts.load('48px "Geist Pixel"')
        const canvas = document.createElement('canvas')
        drawReceipt(canvas, game)
        const blob = await new Promise<Blob>((resolve, reject) =>
          canvas.toBlob(
            (result) =>
              result
                ? resolve(result)
                : reject(new Error('Image generation failed')),
            'image/png',
          ),
        )
        if (cancelled) return
        url = URL.createObjectURL(blob)
        setImage({
          url,
          file: new File([blob], `preisle-${game.puzzleId}.png`, {
            type: 'image/png',
          }),
        })
      } catch {
        if (!cancelled)
          setMessage(
            'Das Bild konnte nicht erstellt werden. Du kannst dein Ergebnis als Text kopieren.',
          )
      }
    }
    void generate()
    return () => {
      cancelled = true
      if (url) URL.revokeObjectURL(url)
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
            ref={preview}
            src={image.url}
            alt={`Preisle ${date}: ${formatEuros(game.total)} Abweichung. ${title}.`}
            className="h-full max-h-full max-w-full rounded-sm object-contain"
            style={{ viewTransitionName: 'result-image' }}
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
      <dialog
        ref={dialog}
        aria-label="Ergebnis vergrößert"
        onCancel={(event) => {
          event.preventDefault()
          closeZoom()
        }}
        className="m-auto h-dvh w-screen max-h-none max-w-none bg-transparent p-0 text-white backdrop:bg-black/80 open:flex open:items-center open:justify-center"
      >
        <button
          type="button"
          aria-label="Vergrößerung schließen"
          tabIndex={-1}
          onClick={closeZoom}
          className="absolute inset-0 h-full w-full cursor-default"
        />
        <div className="relative">
          <div className="flex justify-end">
            <button
              type="button"
              aria-label="Schließen"
              onClick={closeZoom}
              className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-orange-500"
            >
              <Close aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>
          {image ? (
            <button
              type="button"
              aria-label="Vergrößerung schließen"
              onClick={closeZoom}
              className="block cursor-zoom-out"
            >
              <img
                ref={enlarged}
                src={image.url}
                alt={`Preisle ${date}: ${formatEuros(game.total)} Abweichung. ${title}.`}
                className="mx-auto max-h-[calc(100dvh-3rem)] max-w-[96vw] object-contain"
              />
            </button>
          ) : null}
        </div>
      </dialog>
    </div>
  )
}
