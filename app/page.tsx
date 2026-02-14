'use client'

import { useState } from 'react'
import Envelope from '@/components/Envelope'
import Letter from '@/components/Letter'

export default function Home() {
  const [open, setOpen] = useState(false)

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-pink-500 to-red-500 text-white overflow-hidden">

      {!open && <Envelope onOpen={() => setOpen(true)} />}
      {open && <Letter />}

    </main>
  )
}
