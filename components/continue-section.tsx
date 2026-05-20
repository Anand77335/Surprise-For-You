"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ContinueSectionProps {
  onYesClick: () => void
}

export function ContinueSection({ onYesClick }: ContinueSectionProps) {
  const [noClicked, setNoClicked] = useState(false)
  const [teaseIndex, setTeaseIndex] = useState(0)

  const teaseTexts = [
    "I know you still want more 😌❤️",
    "Your eyes say yes already ❤️",
    "Come on, just click YES! 💕",
    "Love is waiting for you... 💖",
    "One more step to happiness! ✨"
  ]

  const handleNoClick = () => {
    setNoClicked(true)
    setTeaseIndex((prev) => (prev + 1) % teaseTexts.length)
    setTimeout(() => setNoClicked(false), 2000)
  }

  return (
    <section className="min-h-[60vh] flex items-center justify-center px-4 relative">
      {/* Ambient glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/10 rounded-full blur-[150px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center z-20 relative"
      >
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", duration: 1 }}
          className="mb-6"
        >
          <span className="text-6xl">👀</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-3xl md:text-5xl font-bold gradient-text mb-4"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Wanna See More...?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-xl text-rose-200/70 mb-12"
          style={{ fontFamily: 'var(--font-dancing)' }}
        >
          {"There's something special waiting for you ❤️"}
        </motion.p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          {/* YES Button */}
          <motion.button
            onClick={onYesClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative px-12 py-4 text-xl font-bold rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 text-white shadow-lg animate-pulse-glow overflow-hidden group"
          >
            <span className="relative z-10">YES 💖</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-rose-400 to-pink-400"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>

          {/* NO Button */}
          <motion.button
            onClick={handleNoClick}
            whileHover={{ scale: 0.95 }}
            className="px-12 py-4 text-xl font-bold rounded-full bg-gray-700/50 text-gray-400 border border-gray-600 hover:border-rose-500/30 transition-colors relative overflow-hidden"
          >
            NO 💔
            
            {/* Playful decorations */}
            <motion.span
              className="absolute -top-1 -right-1 text-lg"
              animate={{ rotate: [0, 20, -20, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              😏
            </motion.span>
          </motion.button>
        </div>

        {/* Tease text */}
        <AnimatePresence>
          {noClicked && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-8 text-xl text-rose-400"
              style={{ fontFamily: 'var(--font-dancing)' }}
            >
              {teaseTexts[teaseIndex]}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
