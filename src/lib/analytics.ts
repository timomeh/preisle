declare global {
  interface Window {
    umami?: {
      track: (
        event: string,
        data?: Record<string, string | number>,
      ) => void | Promise<unknown>
      captureException?: (error: unknown) => void | Promise<unknown>
    }
  }
}

export function reportError(error: unknown) {
  if (import.meta.env.DEV || typeof window === 'undefined') return
  window.umami?.captureException?.(error)
}

export function track(event: string, data?: Record<string, string | number>) {
  if (import.meta.env.DEV) return
  try {
    if (typeof window !== 'undefined' && window.umami) {
      void Promise.resolve(window.umami.track(event, data)).catch(() => {})
    }
  } catch {
    // Analytics must not interrupt the game.
  }
}
