"use client"

import { useEffect, useState } from "react"
import { CheckCircle, Star, Zap } from "lucide-react"

interface SuccessAnimationProps {
  show: boolean
  onComplete?: () => void
}

export default function SuccessAnimation({ show, onComplete }: SuccessAnimationProps) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([])

  useEffect(() => {
    if (show) {
      const newParticles = Array.from({ length: 12 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 0.5,
      }))
      setParticles(newParticles)

      const timer = setTimeout(() => {
        onComplete?.()
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [show, onComplete])

  if (!show) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
      {/* Main success icon */}
      <div className="success-burst">
        <CheckCircle className="w-24 h-24 text-green-500" />
      </div>

      {/* Particle explosion */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute particle-explosion"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDelay: `${particle.delay}s`,
          }}
        >
          {particle.id % 3 === 0 && <Star className="w-4 h-4 text-yellow-400" />}
          {particle.id % 3 === 1 && <Zap className="w-4 h-4 text-blue-400" />}
          {particle.id % 3 === 2 && <div className="w-2 h-2 bg-purple-400 rounded-full" />}
        </div>
      ))}

      {/* Wave pulses */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-32 h-32 border-4 border-green-400/30 rounded-full wave-pulse" />
        <div
          className="absolute w-32 h-32 border-4 border-blue-400/30 rounded-full wave-pulse"
          style={{ animationDelay: "0.3s" }}
        />
        <div
          className="absolute w-32 h-32 border-4 border-purple-400/30 rounded-full wave-pulse"
          style={{ animationDelay: "0.6s" }}
        />
      </div>
    </div>
  )
}
