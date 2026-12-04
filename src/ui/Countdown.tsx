import { useRouter } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

export function Countdown({
  to,
  reloadOnZero,
}: {
  to: number
  reloadOnZero?: boolean
}) {
  const [now, setNow] = useState(Date.now)
  const router = useRouter()

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(interval)
  }, [])

  const remaining = Math.max(0, Math.ceil((to - now) / 1000))

  const invalidate = router.invalidate
  useEffect(() => {
    if (!reloadOnZero) return
    if (remaining > 0) return

    invalidate()
  }, [reloadOnZero, remaining, invalidate])

  return <span className="tabular-nums">{formatTime(remaining)}</span>
}

function formatTime(remaining: number) {
  return [
    Math.floor(remaining / 3600),
    Math.floor(remaining / 60) % 60,
    remaining % 60,
  ]
    .map((part) => String(part).padStart(2, '0'))
    .join(':')
}
