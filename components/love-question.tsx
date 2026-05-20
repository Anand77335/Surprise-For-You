"use client"

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'

interface LoveQuestionProps {
  onYesClick: () => void
}

export function LoveQuestion({ onYesClick }: LoveQuestionProps) {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [showTeaseText, setShowTeaseText] = useState(false)
  const [teaseCount, setTeaseCount] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  const teaseTexts = [
    "Nice try! 😏",
    "You can&apos;t escape from love! 💕",
    "I knew you&apos;d say yes! 😘",
    "Love always wins! ❤️",
    "Stop running away! 🏃‍♀️💨",
  ]

  const moveNoButton = () => {
    if (!containerRef.current) return

    const container = containerRef.current.getBoundingClientRect()
    const maxX = container.width - 120
    const maxY = 100

    const newX = Math.random() * maxX - maxX / 2
    const newY = Math.random() * maxY - 50

    setNoButtonPosition({ x: newX, y: newY })
    setShowTeaseText(true)
    setTeaseCount(prev => (prev + 1) % teaseTexts.length)

    setTimeout(() => setShowTeaseText(false), 1500)
  }

  const handleYesClick = () => {
    // Fire confetti
    const duration = 3000
    const animationEnd = Date.now() + duration
    const colors = ['#ff69b4', '#ff1493', '#ff6b9d', '#ffd700', '#ff85a2']

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      })
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      })

      if (Date.now() < animationEnd) {
        requestAnimationFrame(frame)
      }
    }
    frame()

    // Heart explosion
    confetti({
      particleCount: 100,
      spread: 100,
      origin: { y: 0.6 },
      colors: colors,
      shapes: ['circle'],
      scalar: 1.5
    })

    setTimeout(onYesClick, 1500)
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-4 relative">
      {/* Floating love quotes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {['Love', 'Forever', 'Always', 'Together', 'Soulmate'].map((word, i) => (
          <motion.span
            key={word}
            className="absolute text-rose-500/10 text-6xl md:text-8xl font-bold"
            style={{
              left: `${20 + i * 15}%`,
              top: `${10 + (i % 3) * 30}%`,
              fontFamily: 'var(--font-dancing)'
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              delay: i * 0.5
            }}
          >
            {word}
          </motion.span>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center z-20 relative"
        ref={containerRef}
      >
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", duration: 1, delay: 0.3 }}
          className="mb-8"
        >
          <span className="text-8xl animate-heartbeat inline-block">❤️</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-4xl md:text-6xl font-bold gradient-text mb-6"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Do You Love Me?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="text-xl md:text-2xl text-rose-200/70 mb-4"
          style={{ fontFamily: 'var(--font-dancing)' }}
        >
          If yes, you will get the surprise...
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9 }}
          className="text-lg text-rose-300/50 mb-12"
        >
          If no, you will not get that surprise 😌
        </motion.p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 relative">
          {/* YES Button */}
          <motion.button
            onClick={handleYesClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative px-12 py-4 text-xl font-bold rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 text-white shadow-lg animate-pulse-glow overflow-hidden group"
          >
            <span className="relative z-10">YES 💖</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-pink-400 via-rose-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.button>

          {/* NO Button */}
          <motion.button
            animate={{ x: noButtonPosition.x, y: noButtonPosition.y }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onMouseEnter={moveNoButton}
            onTouchStart={moveNoButton}
            className="px-12 py-4 text-xl font-bold rounded-full bg-gray-700/50 text-gray-400 border border-gray-600 hover:border-rose-500/30 transition-colors cursor-not-allowed"
          >
            NO 💔
          </motion.button>
        </div>

        {/* Tease text */}
        <AnimatePresence>
          {showTeaseText && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-8 text-xl text-rose-400"
              style={{ fontFamily: 'var(--font-dancing)' }}
              dangerouslySetInnerHTML={{ __html: teaseTexts[teaseCount] }}
            />
          )}
        </AnimatePresence>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2 }}
          className="mt-12 text-rose-400/60 text-lg italic"
        >
          {"You can't escape 😏❤️"}
        </motion.p>
      </motion.div>
    </section>
  )
}
