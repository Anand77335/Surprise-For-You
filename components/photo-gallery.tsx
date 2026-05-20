"use client"

import { motion } from 'framer-motion'
import Image from 'next/image'

interface Memory {
  id: number
  image: string
  title: string
  date: string
  story: string
}

interface PhotoGalleryProps {
  memories: Memory[]
  onMemoryClick: (memory: Memory) => void
}

export function PhotoGallery({ memories, onMemoryClick }: PhotoGalleryProps) {
  return (
    <section className="min-h-screen py-20 px-4 relative overflow-hidden">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 
          className="text-4xl md:text-6xl font-bold gradient-text mb-4"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Our Beautiful Memories
        </h2>
        <p 
          className="text-xl md:text-2xl text-rose-200/70"
          style={{ fontFamily: 'var(--font-dancing)' }}
        >
          Click on any memory to relive that moment 💕
        </p>
      </motion.div>

      {/* Fairy lights string */}
      <div className="absolute top-24 left-0 right-0 h-2 flex justify-between px-8 pointer-events-none">
        <svg className="w-full h-20" viewBox="0 0 1200 80" preserveAspectRatio="none">
          <path
            d="M0,20 Q300,60 600,20 T1200,20"
            fill="none"
            stroke="rgba(139,69,19,0.6)"
            strokeWidth="2"
          />
          {[...Array(24)].map((_, i) => (
            <motion.circle
              key={i}
              cx={50 + i * 50}
              cy={20 + Math.sin(i * 0.5) * 15}
              r="6"
              fill={i % 3 === 0 ? '#ff69b4' : i % 3 === 1 ? '#ffd700' : '#ff1493'}
              animate={{
                opacity: [0.4, 1, 0.4],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{
                duration: 2,
                delay: i * 0.1,
                repeat: Infinity
              }}
            />
          ))}
        </svg>
      </div>

      {/* Hanging Photos Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-24">
        {memories.map((memory, index) => (
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, duration: 0.6 }}
            className="relative"
          >
            {/* Rope/String */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-[2px] h-12 bg-gradient-to-b from-amber-700/80 to-amber-900/80" />
            
            {/* Clip */}
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-4 bg-amber-600 rounded-sm shadow-lg z-10">
              <div className="absolute inset-x-1 top-1 h-1 bg-amber-800 rounded-full" />
            </div>

            {/* Photo Card */}
            <motion.div
              onClick={() => onMemoryClick(memory)}
              whileHover={{ scale: 1.05, rotate: 0 }}
              className="cursor-pointer animate-swing"
              style={{ 
                transformOrigin: 'top center',
                animationDelay: `${index * 0.3}s`
              }}
            >
              <div className="bg-white p-3 pb-16 rounded-sm shadow-2xl relative group">
                {/* Photo */}
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={memory.image}
                    alt={memory.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    crossOrigin="anonymous"
                  />
                  
                  {/* Sparkle overlay on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                  
                  {/* Floating sparkles */}
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-yellow-300 rounded-full opacity-0 group-hover:opacity-100"
                      style={{
                        left: `${20 + i * 15}%`,
                        top: `${30 + (i % 3) * 20}%`
                      }}
                      animate={{
                        scale: [0, 1, 0],
                        opacity: [0, 1, 0]
                      }}
                      transition={{
                        duration: 1.5,
                        delay: i * 0.2,
                        repeat: Infinity
                      }}
                    />
                  ))}
                </div>

                {/* Caption */}
                <div className="absolute bottom-3 left-3 right-3 text-center">
                  <p 
                    className="text-gray-800 font-medium text-sm truncate"
                    style={{ fontFamily: 'var(--font-dancing)' }}
                  >
                    {memory.title}
                  </p>
                  <p className="text-gray-500 text-xs">{memory.date}</p>
                </div>

                {/* Tape effects */}
                <div className="absolute -top-2 -left-2 w-8 h-3 bg-amber-200/70 rotate-[-20deg] opacity-60" />
                <div className="absolute -top-2 -right-2 w-8 h-3 bg-amber-200/70 rotate-[20deg] opacity-60" />
              </div>
            </motion.div>

            {/* Glow effect */}
            <div className="absolute inset-0 -z-10 bg-pink-500/10 blur-2xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
