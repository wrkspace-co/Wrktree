'use client';

import { useLayoutEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import useSettings from '@/@hooks/useSettings'
import BannerMainCTA from '@/app/[uuid]/_components/BannerMainCTA'
import BannerContacts from './BannerContacts'

export default function BannerMain() {
  const {
    banner_url: bannerUrl,
    logo_url: logoUrl,
    photo_url: photoUrl,
    title,
    description
  } = useSettings()

  const displayTitle = title || 'Store'

  const sectionRef = useRef<HTMLDivElement>(null)
  const bannerRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!bannerUrl) return

    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      if (!bannerRef.current || !sectionRef.current) return

      gsap.fromTo(
        bannerRef.current,
        { yPercent: 0 },
        {
          yPercent: 50,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [bannerUrl])

  return (
    <div ref={sectionRef} className="relative overflow-hidden">
      {bannerUrl && (
        <div
          ref={bannerRef}
          className="absolute inset-0 z-[1] h-[120%] will-change-transform"
        >
          <Image
            src={bannerUrl}
            alt={`${displayTitle} banner`}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
      )}
      <div className="relative z-[3] flex flex-col items-center px-3 pt-[100px] mx-auto max-w-[468px]">
        {photoUrl && (
          <Image
            src={photoUrl}
            className="h-[120px] w-[120px] object-cover rounded-full border-2 border-foreground"
            alt={`${displayTitle} logo`}
            width={120}
            height={120}
            priority
          />
        )}
        <div className="flex aspect-video w-[190px] items-center justify-center text-center">
          {logoUrl ? (
            <Image
              src={logoUrl}
              className="h-full w-full object-contain"
              alt={`${displayTitle} logo`}
              width={390}
              height={390}
              priority
            />
          ) : (
            <h1 className="text-4xl">{displayTitle}</h1>
          )}
        </div>
        {description && (
          <span className="text-center text-foreground font-light text-lg mb-5">
            {description}
          </span>
        )}
        <BannerMainCTA />
        <BannerContacts />
      </div>
      <div className="absolute z-[2] inset-0 top-[80px] h-full bg-gradient-to-t from-background from-50% to-transparent" />
    </div>
  )
}
