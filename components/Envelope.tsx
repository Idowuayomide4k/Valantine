'use client'

import { motion } from 'framer-motion'

export default function Envelope({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={onOpen}
      className="cursor-pointer text-center"
    >
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="text-7xl"
      >
        💌
      </motion.div>

      <p className="mt-4 text-lg opacity-80">
        Click the letter...
      </p>
    </motion.div>
  )
}
