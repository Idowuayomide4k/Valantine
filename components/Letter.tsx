'use client'

import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'

export default function Letter() {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -10 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 120 }}
      className="bg-white text-gray-800 rounded-2xl p-5 sm:p-6 max-w-md mx-4 sm:mx-auto shadow-2xl"
    >
      <h2 className="text-center text-xl font-bold mb-3">💖 Happy Valentine’s Day 💖</h2>

      <TypeAnimation
        sequence={[
          `Today is a reminder to love deeply, laugh loudly, and appreciate the special people who make life beautiful.\n\n May your day be filled with genuine smiles, warm hugs, and moments that make your heart glow.\n\n You deserve all the love today and always. 🌹✨ ❤️`,
          2000,
        ]}
        wrapper="p"
        speed={45}
        style={{ whiteSpace: 'pre-line', fontSize: '1rem' }}
      />
    </motion.div>
  )
}
