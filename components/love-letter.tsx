"use client"

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const loveLetter = `My Dearest Love,

I still wonder how someone as beautiful as you became the most important part of my life. Every day with you feels like a blessing I never want to lose.

Your smile has the power to make my worst days feel better, and your voice brings peace to my heart in ways I cannot explain.

From our endless craziness and silly laughter to the quiet moments where we simply look at each other, every second with you has become my favorite memory.

That first kiss, our late-night talks, the way you care for me, and even the little fights we have — everything about us feels special because it is with you.

You are not just the person I love, you are my comfort, my happiness, and the safest place my heart has ever known.

Thank you for believing in me when I didn't believe in myself. Thank you for your patience, your kindness, and your unwavering support. Thank you for being my partner in this beautiful journey called life.

On this special day, I want you to know that my love for you grows deeper with each passing moment. You are not just my partner; you are my best friend, my confidant, my soulmate.

No matter where life takes us, no matter what challenges we face, I just want you beside me forever. With you, I am complete. With you, I am home.`

export function LoveLetter() {
  const [displayedText, setDisplayedText] = useState('')
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index < loveLetter.length) {
        setDisplayedText(loveLetter.slice(0, index + 1))
        index++
      } else {
        setIsComplete(true)
        clearInterval(interval)
      }
    }, 20)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="min-h-screen py-20 px-4 relative overflow-hidden">
      {/* Ambient lighting */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Candle-like glow effects */}
        <motion.div
          className="absolute bottom-20 left-20 w-40 h-40 bg-amber-500/20 rounded-full blur-[80px]"
          animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-40 h-40 bg-amber-500/20 rounded-full blur-[80px]"
          animate={{ opacity: [0.4, 0.7, 0.4], scale: [1.1, 1, 1.1] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-rose-500/5 rounded-full blur-[150px]" />
      </div>

      {/* Floating particles */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-pink-300/40 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
          animate={{
            y: [-30, 30, -30],
            x: [-10, 10, -10],
            opacity: [0.2, 0.6, 0.2]
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            delay: Math.random() * 3,
            repeat: Infinity
          }}
        />
      ))}

      <div className="max-w-4xl mx-auto relative z-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-12"
        >
          <motion.span
            className="text-6xl inline-block"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            💌
          </motion.span>
          <h2 
            className="text-4xl md:text-6xl font-bold gradient-text mt-4"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            A Letter From My Heart
          </h2>
        </motion.div>

        {/* Letter Paper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          {/* Paper background */}
          <div 
            className="relative bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg p-8 md:p-12 shadow-2xl"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(255,182,193,0.1) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255,182,193,0.15) 1px, transparent 1px)
              `,
              backgroundSize: '100% 2rem'
            }}
          >
            {/* Paper texture overlay */}
            <div className="absolute inset-0 opacity-10 rounded-lg" 
              style={{
                backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")'
              }}
            />

            {/* Decorative corner roses */}
            <div className="absolute top-4 left-4 text-2xl opacity-30">🌹</div>
            <div className="absolute top-4 right-4 text-2xl opacity-30">🌹</div>
            <div className="absolute bottom-4 left-4 text-2xl opacity-30">🌹</div>
            <div className="absolute bottom-4 right-4 text-2xl opacity-30">🌹</div>

            {/* Letter content */}
            <div 
              className="relative z-10 text-white-700 text-lg md:text-xl leading-relaxed whitespace-pre-wrap"
              style={{ fontFamily: 'var(--font-dancing)' }}
            >
              {displayedText}
              {!isComplete && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="inline-block w-0.5 h-6 bg-pink-500 ml-1"
                />
              )}
            </div>

            {/* Signature */}
            {isComplete && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="mt-8 text-right"
              >
                <p 
                  className="text-2xl text-pink-600"
                  style={{ fontFamily: 'var(--font-dancing)' }}
                >
                  Forever Yours ❤️<br />
                  Anantha Perumal S 
                </p>
              </motion.div>
            )}
          </div>

          {/* Shadow effect */}
          <div className="absolute -bottom-4 left-4 right-4 h-8 bg-gradient-to-b from-black/10 to-transparent blur-sm rounded-b-lg" />
        </motion.div>

        {/* Final message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isComplete ? 1 : 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <motion.p
            className="text-2xl md:text-3xl text-rose-200/80 mb-4"
            style={{ fontFamily: 'var(--font-dancing)' }}
          >
            No matter where life takes us...
          </motion.p>
          <motion.p
            className="text-2xl md:text-3xl text-rose-200/80 mb-8"
            style={{ fontFamily: 'var(--font-dancing)' }}
          >
            I just want you beside me forever ❤️
          </motion.p>

          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block"
          >
            <h3 
              className="text-4xl md:text-6xl font-bold gradient-text-gold"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              I Love You Endlessly ❤️
            </h3>
          </motion.div>

          {/* Final hearts */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12 flex justify-center gap-4"
          >
            {['💕', '💖', '💗', '💓', '💞'].map((heart, i) => (
              <motion.span
                key={i}
                className="text-4xl"
                animate={{ 
                  y: [0, -20, 0],
                  scale: [1, 1.2, 1]
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.2,
                  repeat: Infinity
                }}
              >
                {heart}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
