import PromotionType from '@/@consts/PromotionType'
import useSettings from '@/@hooks/useSettings'
import React from 'react'

export default function BannerMainCTABadge() {
  const settings = useSettings()
  const promotion = settings?.main_cta?.promotion

  if (!promotion?.active) {
    return <></>
  }

  if (promotion.type === PromotionType.PERCENTAGE) {
    return (
      <span className="absolute right-0 top-0 -translate-y-1/2 translate-x-1/3 rounded-md bg-violet-600 px-2 text-xs uppercase text-white">
        -{promotion.value}% off
      </span>
    )
  }

  if (promotion.type === PromotionType.AMOUNT) {
    const formattedAmount = new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: 'EUR',
    }).format(promotion.value)

    return (
      <span className="absolute right-0 top-0 -translate-y-1/2 translate-x-1/3 rounded-md bg-violet-600 px-2 text-xs uppercase text-white">
        -{formattedAmount} off
      </span>
    )
  }
}
