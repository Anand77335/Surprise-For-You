"use client"

import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
  type: 'heart' | 'sparkle' | 'dot'
  rotation: number
  rotationSpeed: number
}

export function FloatingParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const animationRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Initialize particles
    const createParticle = (): Particle => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 15 + 5,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: -Math.random() * 1 - 0.5,
      opacity: Math.random() * 0.6 + 0.2,
      type: Math.random() > 0.7 ? 'heart' : Math.random() > 0.5 ? 'sparkle' : 'dot',
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
    })

    for (let i = 0; i < 50; i++) {
      particlesRef.current.push(createParticle())
    }

    const drawHeart = (x: number, y: number, size: number, rotation: number, opacity: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.beginPath()
      ctx.moveTo(0, size / 4)
      ctx.bezierCurveTo(-size / 2, -size / 4, -size / 2, -size, 0, -size / 2)
      ctx.bezierCurveTo(size / 2, -size, size / 2, -size / 4, 0, size / 4)
      ctx.fillStyle = `rgba(255, 105, 180, ${opacity})`
      ctx.fill()
      ctx.restore()
    }

    const drawSparkle = (x: number, y: number, size: number, opacity: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.beginPath()
      for (let i = 0; i < 4; i++) {
        ctx.moveTo(0, 0)
        ctx.lineTo(size, 0)
        ctx.rotate(Math.PI / 2)
      }
      ctx.strokeStyle = `rgba(255, 215, 0, ${opacity})`
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.restore()
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particlesRef.current.forEach((particle, index) => {
        particle.x += particle.speedX
        particle.y += particle.speedY
        particle.rotation += particle.rotationSpeed

        if (particle.y < -50) {
          particlesRef.current[index] = {
            ...createParticle(),
            y: canvas.height + 50,
          }
        }

        if (particle.type === 'heart') {
          drawHeart(particle.x, particle.y, particle.size, particle.rotation, particle.opacity)
        } else if (particle.type === 'sparkle') {
          drawSparkle(particle.x, particle.y, particle.size, particle.opacity)
        } else {
          ctx.beginPath()
          ctx.arc(particle.x, particle.y, particle.size / 3, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255, 182, 193, ${particle.opacity})`
          ctx.fill()
        }
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationRef.current)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
      style={{ mixBlendMode: 'screen' }}
    />
  )
}
