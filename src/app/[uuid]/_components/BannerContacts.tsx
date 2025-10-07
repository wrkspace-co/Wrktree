import useSettings from '@/@hooks/useSettings'
import React from 'react'
import BannerContactsItem from './BannerContactsItem'

export default function BannerContacts() {
  const settings = useSettings()

  return (
    <div className="flex items-stretch justify-center gap-x-3 w-3/4 mt-10">
      {settings.contacts.map((contact) => (
        <BannerContactsItem key={contact.type} contact={contact} />
      ))}
    </div>
  )
}
