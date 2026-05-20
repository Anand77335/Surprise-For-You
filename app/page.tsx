"use client"

import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { FloatingParticles } from '@/components/floating-particles'
import { HeroSection } from '@/components/hero-section'
import { LoveQuestion } from '@/components/love-question'
import { CurtainReveal } from '@/components/curtain-reveal'
import { PhotoGallery } from '@/components/photo-gallery'
import { MemoryStory } from '@/components/memory-story'
import { ContinueSection } from '@/components/continue-section'
import { LoveLetter } from '@/components/love-letter'

// Sample memories data - Replace images and stories with your own!
const memories = [
  {
    id: 1,
    image: "/Surprise/Firstdate.jpeg",
    title: "Our First Date",
    date:"",
    story: "This is our first outing.... The moment for so beautiful and unforgettable. We were both so nervous, but as soon as we started talking, it felt like we had known each other forever. That day marked the beginning of our incredible journey together."
  },
  {
    id: 2,
    image: "/Surprise/adorable.jpeg",
    title: "Adorable Moment",
    date: "",
    story: "You are the most beautiful part of my life, and every moment with you feels like a dream come true.Your smile, your love, and your presence make my world brighter every single day ❤️"

  },
  {
    id: 3,
    image: "/Surprise/happiest Moment.jpeg",
    title: "Happiest Moment",
    date: "",
    story: "The happiest moments of my life are the ones spent with you, laughing without reasons and smiling without limits.Every memory with you feels like a beautiful little forever in my heart ❤️"
  },
  {
    id: 4,
    image: "/Surprise/kiss.jpeg",
    title: "The Kiss",
    date: "",
    story: "That kiss was not just a moment, it was the place where my heart found its happiness forever.In that one kiss, I felt love, peace, and a lifetime of emotions with you ❤️"
  },
  {
    id: 5,
    image: "/Surprise/Married couples.jpeg",
    title: "Ethinic wears",
    date: "",
    story: "Every time you wear ethnic outfits, you look like pure elegance wrapped in beauty and grace.Honestly, my eyes forget everything else the moment I see you in them ❤️"
  },
  {
    id: 6,
    image: "/Surprise/crazy.jpeg",
    title: "Our Craziness",
    date: "",
    story: "Our craziness together is my favorite kind of happiness, where even the silliest moments become unforgettable memories.With you, every laugh feels louder, every smile feels brighter, and every moment feels alive ❤️"
  },
]

type Stage = 'landing' | 'curtain' | 'gallery' | 'letter'

export default function BirthdayPage() {
  const [stage, setStage] = useState<Stage>('landing')
  const [selectedMemory, setSelectedMemory] = useState<typeof memories[0] | null>(null)
  const [showCurtain, setShowCurtain] = useState(false)

  const stageOrder: Stage[] = ['landing', 'gallery', 'letter']
  const currentStageIndex = stageOrder.indexOf(stage)
  const prevStage = stageOrder[currentStageIndex - 1] ?? null
  const nextStage = stageOrder[currentStageIndex + 1] ?? null

  const handleLoveYes = () => {
    setShowCurtain(true)
  }

  const handleCurtainComplete = () => {
    setShowCurtain(false)
    setStage('gallery')
  }

  const handleContinueYes = () => {
    setStage('letter')
  }

  return (
    <main className="relative min-h-screen">
      {/* Always visible floating particles */}
      <FloatingParticles />

      {/* Curtain reveal animation */}
      <CurtainReveal isOpen={showCurtain} onComplete={handleCurtainComplete} />

      {/* Landing stage */}
      {stage === 'landing' && (
        <div className="relative">
          <HeroSection />
          <LoveQuestion onYesClick={handleLoveYes} />
        </div>
      )}

      {/* Gallery stage */}
      {stage === 'gallery' && (
        <div className="relative">
          <PhotoGallery memories={memories} onMemoryClick={setSelectedMemory} />

          <section className="max-w-7xl mx-auto mt-10 px-4 py-6 rounded-3xl bg-white/10 backdrop-blur-xl shadow-2xl border border-white/10">
            <h3 className="text-3xl font-semibold text-white mb-4">A special memory video</h3>
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-slate-950 shadow-inner">
              <video
                src="/Surprise/first video.mp4"
                controls
                className="h-full w-full object-cover"
              />
            </div>
          </section>

          <ContinueSection onYesClick={handleContinueYes} />
        </div>
      )}

      {/* Letter stage */}
      {stage === 'letter' && (
        <LoveLetter />
      )}

      {/* Memory story modal */}
      <AnimatePresence>
        {selectedMemory && (
          <MemoryStory memory={selectedMemory} onClose={() => setSelectedMemory(null)} />
        )}
      </AnimatePresence>

      {/* Back / forward arrows on secondary pages */}
      {stage !== 'landing' && (
        <div className="pointer-events-none fixed inset-x-0 bottom-8 z-20 flex items-center justify-between px-6 sm:px-10">
          <button
            type="button"
            onClick={() => prevStage && setStage(prevStage)}
            className="pointer-events-auto inline-flex items-center justify-center rounded-full bg-white/90 px-4 py-2 text-lg font-semibold text-slate-900 shadow-xl shadow-slate-200 transition hover:bg-white dark:bg-slate-900/90 dark:text-white dark:shadow-slate-950"
            title="Back"
          >
            ← Back
          </button>

          <button
            type="button"
            onClick={() => nextStage && setStage(nextStage)}
            disabled={!nextStage}
            className={`pointer-events-auto inline-flex items-center justify-center rounded-full px-4 py-2 text-lg font-semibold transition ${nextStage ? 'bg-white/90 text-slate-900 shadow-xl shadow-slate-200 hover:bg-white dark:bg-slate-900/90 dark:text-white dark:shadow-slate-950' : 'cursor-not-allowed bg-slate-200/70 text-slate-500 dark:bg-slate-800/70 dark:text-slate-400'}`}
            title={nextStage ? 'Forward' : 'No next page'}
          >
            Forward →
          </button>
        </div>
      )}
    </main>
  )
}
