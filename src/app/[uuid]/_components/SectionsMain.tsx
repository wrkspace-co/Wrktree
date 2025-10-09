import SectionType from '@/@consts/SectionType'
import useSettings from '@/@hooks/useSettings'
import React from 'react'
import SliderMain from './SliderMain'
import ListMain from './ListMain'

export default function SectionsMain() {
  const settings = useSettings()

  return (
    <div className="flex flex-col gap-y-12 w-full overflow-hidden">
      {settings.sections.map((section) => (
        <section
          key={section.id}
          className="flex flex-col gap-y-3 w-full overflow-hidden"
        >
          <span className="px-3">
            {section.title}
          </span>
          {section.type === SectionType.SLIDER && (
            <SliderMain section={section} />
          )}
          {section.type === SectionType.LIST && (
            <ListMain section={section} />
          )}
          {section.type === SectionType.VIDEO && (
            <></>
          )}
        </section>
      ))}
    </div>
  )
}
