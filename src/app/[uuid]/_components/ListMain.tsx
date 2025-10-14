import { Section } from '@/@types/Settings'
import React, { useMemo } from 'react'
import ListMainItem from './ListMainItem'

interface Props {
  section: Section
}

export default function ListMain(props: Props) {
  const { section } = props

  const links = useMemo(() => {
    return section.links?.filter(link => link.active) ?? []
  }, [section.links]) 

  return (
    <div className="flex flex-col gap-y-3 px-3">
      {links.map((link) => (
        <ListMainItem key={link.id} link={link} />
      ))}
    </div>
  )
}
