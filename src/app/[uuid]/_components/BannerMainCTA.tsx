import moment from 'moment'
import { useEffect, useMemo, useState } from 'react'

import useSettings from '@/@hooks/useSettings'
import BannerMainCTABadge from './BannerMainCTABadge'
import { useCountdown } from '@/@hooks/useCountdown'

export default function BannerMainCTA() {
  const settings = useSettings()
  const mainCTA = settings?.main_cta
  const timeout = mainCTA?.promotion?.timeout

  const { formatted, start } = useCountdown(timeout?.countdown ?? 0)

  useEffect(() => {
    if (!timeout?.active) return
    start()
  }, [])

  if (!mainCTA?.active) {
    return <></>
  }

  return (
    <div className="flex flex-col items-center gap-y-3 w-full px-4 relative">
      <button
        type="button"
        className="relative w-full rounded-md bg-foreground px-4 py-2 text-background"
      >
        {mainCTA?.label}
        <BannerMainCTABadge />
      </button>
      {timeout?.active && (
        <span>
          LIMITED OFFER {formatted}
        </span>
      )}
    </div>
  )
}
