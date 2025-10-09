import moment from 'moment'
import React from 'react'

export default function FooterMain() {
  return (
    <div className="flex flex-col items-center justify-center w-full mb-3">
      <span>&copy; Wrktree - {moment().format('YYYY')}</span>
      <span>Backed by Wrkspace</span>
    </div>
  )
}
