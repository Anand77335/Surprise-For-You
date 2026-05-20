"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import confetti from 'canvas-confetti'

interface CurtainRevealProps {
  isOpen: boolean
  onComplete: () => void
}

export function CurtainReveal({ isOpen, onComplete }: CurtainRevealProps) {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    if (isOpen) {
      // Fireworks effect
      const duration = 4000
      const animationEnd = Date.now() + duration
      const colors = ['#ff69b4', '#ff1493', '#ffd700', '#ff6b9d', '#ffffff']

      const fireFireworks = () => {
        confetti({
          particleCount: 30,
          startVelocity: 30,
          spread: 360,
          origin: {
            x: Math.random(),
            y: Math.random() - 0.2
          },
          colors: colors,
          shapes: ['circle', 'square'],
          gravity: 0.8,
          scalar: 1.2,
          drift: 0
        })

        if (Date.now() < animationEnd) {
          requestAnimationFrame(fireFireworks)
        }
      }

      setTimeout(() => {
        fireFireworks()
        setShowContent(true)
      }, 1500)

      setTimeout(onComplete, 4000)
    }
  }, [isOpen, onComplete])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50">
      {/* Curtains */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: '-100%' }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-rose-900 via-pink-800 to-rose-700 z-50"
        style={{
          boxShadow: 'inset -20px 0 40px rgba(0,0,0,0.3)'
        }}
      >
        <div className="absolute inset-0 opacity-30">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-rose-400/30 to-transparent"
              style={{ left: `${i * 5}%` }}
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ x: 0 }}
        animate={{ x: '100%' }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-rose-900 via-pink-800 to-rose-700 z-50"
        style={{
          boxShadow: 'inset 20px 0 40px rgba(0,0,0,0.3)'
        }}
      >
        <div className="absolute inset-0 opacity-30">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-rose-400/30 to-transparent"
              style={{ left: `${i * 5}%` }}
            />
          ))}
        </div>
      </motion.div>

      {/* Content revealed */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-background via-background to-rose-950/20"
          >
            <div className="text-center px-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ duration: 1, delay: 0.3 }}
                className="text-8xl mb-8"
              >
                🎂
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-4xl md:text-6xl lg:text-7xl font-bold gradient-text mb-6"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                Happiest Birthday
                <br />
                <span className="text-3xl md:text-5xl">To The Most Beautiful Soul</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="flex justify-center gap-4 text-4xl"
              >
                {['🎉', '🎊', '✨', '💖', '🎁'].map((emoji, i) => (
                  <motion.span
                    key={i}
                    animate={{ 
                      y: [0, -15, 0],
                      rotate: [0, 10, -10, 0]
                    }}
                    transition={{
                      duration: 2,
                      delay: i * 0.2,
                      repeat: Infinity
                    }}
                  >
                    {emoji}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
