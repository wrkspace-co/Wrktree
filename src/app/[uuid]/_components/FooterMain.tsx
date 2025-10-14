import moment from 'moment'
import Link from 'next/link'
import React from 'react'

export default function FooterMain() {
  return (
    <div className="flex flex-col items-center justify-center w-full mb-3 font-light mx-auto max-w-[468px]">
      <span>&copy; Wrktree - {moment().format('YYYY')}</span>
      <span>
        Backed by <Link href="https://wrkspace.co" target="_blank">Wrkspace</Link>
      </span>
    </div>
  )
}
