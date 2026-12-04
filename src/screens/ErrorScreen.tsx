import { Link, useRouter } from '@tanstack/react-router'
import { ArrowLeft, Reload, SquareAlert } from 'pixelarticons/react'
import { useEffect } from 'react'

import { reportError } from '#/lib/analytics'
import { FillCard } from '#/ui/FillCard'
import { RaisedHighlightedButton, RaisedRegularButton } from '#/ui/RaisedButton'
import { BlankTopBar } from '#/ui/TopBar'

export function ErrorScreen({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BlankTopBar />
      <div className="h-2 shrink-0" />
      <FillCard>
        <div className="my-auto flex w-full flex-col items-center gap-4 overflow-y-auto p-4 text-center sm:gap-5 sm:p-6">
          {children}
        </div>
      </FillCard>
    </>
  )
}

export function ErrorIcon({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex size-24 shrink-0 items-center justify-center rounded-md border border-stone-300 bg-stone-100 text-orange-700 shadow-[inset_0_3px_6px_#0002,0_1px_0_#fff] dark:border-stone-600 dark:bg-stone-900 dark:text-orange-300 dark:shadow-[inset_0_3px_6px_#0006,0_1px_0_#ffffff1a] [&>svg]:size-14">
      {children}
    </div>
  )
}

export function ErrorMenuLink() {
  return (
    <Link to="/menu" className="h-12 w-full shrink-0">
      <RaisedRegularButton>
        <ArrowLeft aria-hidden="true" />
        <span>ZUM MENÜ</span>
      </RaisedRegularButton>
    </Link>
  )
}

export function UnexpectedErrorScreen({
  error,
  reset,
}: {
  error: unknown
  reset: () => void
}) {
  const router = useRouter()

  useEffect(() => {
    reportError(error)
  }, [error])

  return (
    <ErrorScreen>
      <ErrorIcon>
        <SquareAlert aria-hidden="true" />
      </ErrorIcon>
      <h1 className="text-[clamp(24px,4vw,36px)] font-bold text-orange-700 dark:text-orange-300 leading-tight">
        OH JE,
        <br />
        DA IST WAS SCHIEFGEGANGEN
      </h1>
      <p>Das hat leider nicht geklappt. Bitte versuche es noch einmal.</p>
      <p className="w-full wrap-break-word text-xs text-stone-500 dark:text-stone-400">
        {error instanceof Error ? error.message : String(error)}
      </p>
      <div className="flex w-full flex-col gap-2">
        <button
          type="button"
          className="h-16 w-full cursor-pointer"
          onClick={() => {
            reset()
            void router.invalidate()
          }}
        >
          <RaisedHighlightedButton>
            <Reload aria-hidden="true" />
            <span>NOCHMAL VERSUCHEN</span>
          </RaisedHighlightedButton>
        </button>
        <ErrorMenuLink />
      </div>
    </ErrorScreen>
  )
}
