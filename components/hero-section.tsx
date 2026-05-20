"use client"

import { motion } from 'framer-motion'

export function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 relative">
      {/* Glowing background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-rose-500/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-400/10 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-center z-20 relative"
      >
        {/* Decorative hearts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex justify-center gap-4 mb-8"
        >
          {[...Array(5)].map((_, i) => (
            <motion.span
              key={i}
              className="text-2xl md:text-3xl"
              animate={{ 
                y: [0, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 2,
                delay: i * 0.2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              💕
            </motion.span>
          ))}
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 gradient-text leading-tight"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Happy Birthday
          <br />
          <span className="text-4xl md:text-6xl lg:text-7xl">My Love</span>
          <motion.span 
            className="inline-block ml-4 text-5xl md:text-7xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ❤️
          </motion.span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-xl md:text-2xl lg:text-3xl text-rose-200/80 mb-8 italic"
          style={{ fontFamily: 'var(--font-dancing)' }}
        >
          To the one who makes every day feel like magic ✨
        </motion.p>

        {/* Emotional paragraph */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1.2 }}
          className="max-w-3xl mx-auto glass-card rounded-2xl p-8 md:p-12"
        >
          <p className="text-lg md:text-xl text-rose-100/90 leading-relaxed">
            From the moment you walked into my life, everything changed. 
            You brought colors to my grey days, warmth to my cold nights, 
            and love to every corner of my heart. Today, on your special day, 
            I want you to know that you are the most precious gift life has ever given me.
            <span className="block mt-4 text-rose-300">
              You are my sunshine, my moonlight, and all the stars in between. 💫
            </span>
          </p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-rose-300/60"
          >
            <span className="text-sm tracking-widest uppercase">Scroll to continue</span>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
