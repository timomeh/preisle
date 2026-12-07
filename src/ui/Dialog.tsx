import { useLocation, useRouter } from '@tanstack/react-router'
import { Close } from 'pixelarticons/react'
import { useCallback, useEffect, useId, useRef } from 'react'

export function Dialog({
  children,
  slug,
  onOpened,
  onClosed,
  hasCloseX,
}: {
  children: (opts: { close: () => void; id: string }) => React.ReactNode
  slug: string
  onOpened?: () => void
  onClosed?: () => void
  hasCloseX?: boolean
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const id = useId()
  const router = useRouter()
  const viewTransitionName = `${id}-vt`

  const currentHash = useLocation({
    select: (location) => location.hash,
  })

  useEffect(() => {
    const shouldOpen = currentHash === slug && dialog.current?.open === false
    const dialogEl = dialog.current

    function update() {
      setViewTransitionForState(shouldOpen)

      if (shouldOpen) {
        dialog.current?.showModal()
        onOpened?.()
      } else if (dialog.current?.open) {
        dialog.current?.close()
        onClosed?.()
      }
    }

    const hasViewTransition = Boolean(
      dialogEl?.querySelector<HTMLElement>('[data-dialog-vt]'),
    )

    function setViewTransitionForState(opened: boolean) {
      const innerEl = dialogEl?.querySelector<HTMLElement>('[data-dialog-vt]')
      const outerEl = document.querySelector<HTMLElement>(
        `[data-dialog-vt="${slug}"]:not(dialog *)`,
      )

      if (innerEl && outerEl) {
        outerEl.style.viewTransitionName = opened ? 'none' : viewTransitionName
        innerEl.style.viewTransitionName = opened ? viewTransitionName : 'none'
      }
    }

    if (
      document.startViewTransition &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      hasViewTransition
    ) {
      setViewTransitionForState(!shouldOpen)
      document.startViewTransition(update)
    } else {
      update()
    }
  }, [currentHash, slug, onOpened, onClosed, viewTransitionName])

  const close = useCallback(() => {
    if (router.history.canGoBack()) {
      router.history.back()
    } else {
      router.navigate({
        hash: '',
        search: true,
        replace: true,
        resetScroll: false,
      })
    }
  }, [router])

  useEffect(() => {
    const el = dialog.current

    // I thought I could use <dialog closedby="any"> for backdrop dismissal,
    // but apprarently not? dunno

    function handleElClick(event: MouseEvent) {
      if (!el || event.target !== el) return
      const bounds = el.getBoundingClientRect()
      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      ) {
        close()
      }
    }

    el?.addEventListener('click', handleElClick)

    return () => {
      el?.removeEventListener('click', handleElClick)
    }
  }, [close])

  return (
    <dialog
      ref={dialog}
      aria-labelledby={id}
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      className="m-auto backdrop:bg-black/50 max-h-none max-w-none bg-transparent p-0 open:flex-col open:flex open:items-center open:justify-center"
    >
      <div className="flex w-full justify-end shrink-0">
        {hasCloseX && (
          <button
            type="button"
            aria-label="Schließen"
            onClick={() => close()}
            className="block h-10 w-10 p-2 -m-2 cursor-pointer text-white"
          >
            <Close aria-hidden="true" />
          </button>
        )}
      </div>
      {children({ close, id })}
    </dialog>
  )
}
