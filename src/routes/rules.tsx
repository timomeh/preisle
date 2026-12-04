import {
  createFileRoute,
  Link,
  useCanGoBack,
  useRouter,
} from '@tanstack/react-router'
import { ArrowLeft } from 'pixelarticons/react'

import { FillCard } from '#/ui/FillCard'
import { GameExplanation } from '#/ui/GameExplanation'
import { RaisedRegularButton } from '#/ui/RaisedButton'
import { BlankTopBar } from '#/ui/TopBar'

export const Route = createFileRoute('/rules')({
  component: RouteComponent,
})

function RouteComponent() {
  const router = useRouter()
  const canGoBack = useCanGoBack()

  return (
    <>
      <BlankTopBar hasBackButton />
      <div className="h-2 shrink-0" />
      <FillCard>
        <div className="overflow-y-auto p-4 sm:p-6 my-auto flex w-full flex-col items-center gap-4 text-center sm:gap-5">
          <div>
            <h1 className="text-[clamp(28px,4vw,40px)] font-bold text-orange-700 dark:text-orange-300">
              PREISLE
            </h1>
          </div>
          <GameExplanation />
          <div className="h-16 w-full shrink-0 text-[clamp(18px,2vw,26px)]">
            {canGoBack ? (
              <button
                type="button"
                className="w-full h-full cursor-pointer"
                onClick={() => router.history.back()}
              >
                <RaisedRegularButton>
                  <ArrowLeft />
                  ZURÜCK
                </RaisedRegularButton>
              </button>
            ) : (
              <Link to="/menu">
                <RaisedRegularButton>
                  <ArrowLeft />
                  ZURÜCK
                </RaisedRegularButton>
              </Link>
            )}
          </div>
        </div>
      </FillCard>
    </>
  )
}
