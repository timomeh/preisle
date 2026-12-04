import { Lock } from 'pixelarticons/react'

import { Countdown } from './Countdown'
import { RaisedMutedButton } from './RaisedButton'

export function UpcomingPuzzleButton({
  puzzleId,
  reloadOnZero,
}: {
  puzzleId: number
  reloadOnZero?: boolean
}) {
  return (
    <div className="h-16 w-full shrink-0 text-[clamp(16px,2vw,22px)]">
      <RaisedMutedButton>
        <Lock />
        <span>
          NÄCHSTES PREISLE IN&nbsp;
          <Countdown to={puzzleId} reloadOnZero={reloadOnZero} />
        </span>
      </RaisedMutedButton>
    </div>
  )
}
