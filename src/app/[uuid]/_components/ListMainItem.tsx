import React from 'react'

import { Link } from '@/@types/Settings'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLink } from '@fortawesome/free-solid-svg-icons'

interface Props {
  link: Link
}

const ICONS: Record<string, IconDefinition> = {
  link: faLink
}

export default function ListMainItem(props: Props) {
  const { link } = props

  const icon = link.icon ? ICONS[link.icon] ?? faLink : undefined

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex gap-x-3 items-center border border-foreground/[.075] bg-foreground/[.01] rounded-xl p-2"
    >
      {icon && (
        <div className="flex items-center justify-center h-12 w-12 bg-foreground/[.025] rounded-lg shrink-0">
          <FontAwesomeIcon
            icon={icon}
            className="text-foreground/50 text-xl"
          />
        </div>
      )}
      <div className="flex flex-col flex-1 overflow-hidden">
        <span className="text-md text-foreground leading-tight">{link.label}</span>
        <span className="text-sm text-foreground/75 w-full leading-tight whitespace-nowrap text-ellipsis overflow-hidden">{link.description}</span>
      </div>
    </a>
  )
}
