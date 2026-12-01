declare global {
  interface Window {
    umami?: {
      track: (
        event: string,
        data?: Record<string, string | number>,
      ) => void | Promise<unknown>
    }
  }
}

export function track(event: string, data?: Record<string, string | number>) {
  try {
    if (typeof window !== 'undefined' && window.umami) {
      void Promise.resolve(window.umami.track(event, data)).catch(() => {})
    }
  } catch {
    // Analytics must not interrupt the game.
  }
}
