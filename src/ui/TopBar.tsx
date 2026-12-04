import { useCanGoBack, useRouter } from '@tanstack/react-router'

import { BasketItem } from './BasketItem'
import { FillCard } from './FillCard'

export function TopBar({ children }: { children: React.ReactNode }) {
  return (
    <aside className="flex h-full min-h-0 flex-col overflow-hidden rounded-md bg-white shadow-md dark:bg-stone-800">
      {children}
    </aside>
  )
}

export function TopBarTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex shrink-0 items-center justify-between bg-orange-600 px-3 py-1 text-[clamp(14px,1.5vw,18px)] text-white">
      {children}
    </div>
  )
}

export function TopBarHorizontalItems({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="grid min-h-0 flex-1 grid-cols-5 divide-x divide-stone-200 dark:divide-stone-700">
      {children}
    </div>
  )
}

export function BlankTopBar({ hasBackButton }: { hasBackButton?: boolean }) {
  const router = useRouter()
  const canGoBack = useCanGoBack()

  return (
    <div className="h-[15%] max-h-24 min-h-20 shrink-0">
      <FillCard>
        <div className="flex shrink-0 items-center justify-between bg-orange-600 px-3 py-1">
          <span className="text-[clamp(14px,1.5vw,18px)] text-white">
            WARENKORB
          </span>
          <div className="flex items-center gap-3">
            {hasBackButton && canGoBack && (
              <button
                onClick={() => router.history.back()}
                className="rounded-sm cursor-pointer border border-white text-xs font-bold text-white h-5 px-1 leading-none flex items-center justify-center"
              >
                ZURÜCK
              </button>
            )}
          </div>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-5 divide-x divide-stone-200 dark:divide-stone-700">
          <BasketItem number={1} status="pending" />
          <BasketItem number={2} status="pending" />
          <BasketItem number={3} status="pending" />
          <BasketItem number={4} status="pending" />
          <BasketItem number={5} status="pending" />
        </div>
      </FillCard>
    </div>
  )
}

export function BasketTopBar({
  children,
  renderMenu,
}: {
  children: React.ReactNode
  renderMenu?: () => React.ReactNode
}) {
  return (
    <div className="h-[15%] max-h-24 min-h-20 shrink-0 select-none">
      <FillCard>
        <div className="flex shrink-0 items-center justify-between bg-orange-600 px-3 py-1">
          <span className="text-[clamp(14px,1.5vw,18px)] text-white">
            WARENKORB
          </span>
          {renderMenu?.()}
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-5 divide-x divide-stone-200 dark:divide-stone-700">
          {children}
        </div>
      </FillCard>
    </div>
  )
}
