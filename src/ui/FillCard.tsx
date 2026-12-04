export function FillCard({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="
        flex min-h-0 min-w-0 flex-1 flex-col h-full
        overflow-hidden
        rounded-md bg-white shadow-md dark:bg-stone-800"
    >
      {children}
    </div>
  )
}
