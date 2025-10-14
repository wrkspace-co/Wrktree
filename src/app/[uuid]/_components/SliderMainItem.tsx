import { Link } from '@/@types/Settings'
import Image from 'next/image'
import React from 'react'

interface Props {
  link: Link
}

export default function SliderMainItem(props: Props) {
  const { link } = props

  return (
    <a
      href={link.url}
      className="flex w-full aspect-video shadow-2xl overflow-hidden relative"
      target="_blank"
      rel="noopener noreferrer"
    >
      {link.background_image_url && (
        <>
          <Image
            className="w-full h-full object-cover rounded-md"
            src={link.background_image_url}
            alt={link.label}
            width={320}
            height={180}
          />
          <div className="w-full h-full absolute inset-0 z-[1] bg-gradient-to-t from-background to-transparent"></div>
        </>
      )}
      <div className="flex flex-col w-full overflow-hidden absolute bottom-3 left-3 z-[3]">
        <span className="text-lg text-foreground leading-tight">{link.label}</span>
        <span className="text-md text-foreground/75 w-full leading-tight whitespace-nowrap text-ellipsis overflow-hidden">{link.description}</span>
      </div>
    </a>
  )
}
