export function ScreenCenter({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex h-dvh items-center justify-center overflow-hidden">
      <div className="flex h-full min-h-0 max-h-200 w-full max-w-135 flex-col">
        {children}
      </div>
    </main>
  )
}
