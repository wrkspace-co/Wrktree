import ContactType from '@/@consts/ContactType'
import { Contact } from '@/@types/Settings'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useMemo } from 'react'

interface Props {
  contact: Contact
}

export default function BannerContactsItem(props: Props) {
  const { contact } = props

  const href = useMemo(() => {
    const hrefs = {
      [ContactType.ADDRESS]: `https://maps.google.com/?q=${contact.value}`,
      [ContactType.EMAIL]: `mailto:${contact.value}`,
      [ContactType.PHONE]: `tel:${contact.value}`,
      [ContactType.WHATSAPP]: `https://wa.me/${contact.value}`
    }

    return hrefs[contact.type]
  }, [contact])

  const icon = useMemo(() => {
    const icons = {
      [ContactType.ADDRESS]: faLocationDot,
      [ContactType.EMAIL]: faEnvelope,
      [ContactType.PHONE]: faPhone,
      [ContactType.WHATSAPP]: faWhatsapp
    }

    return icons[contact.type]
  }, [contact.type])

  return (
    <a
      href={href}
      className="flex items-center justify-center flex-1 max-w-1/4 border border-foreground/[.075] bg-foreground/[.01] rounded-md p-2 aspect-square"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FontAwesomeIcon
        icon={icon}
        className="text-foreground/50 text-2xl"
      />
    </a>                                 
  )
}
